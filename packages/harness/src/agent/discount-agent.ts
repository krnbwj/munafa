import { decideDiscount, clampPercent, percentToAbsolute, newDiscountCode } from "@munafa/core";
import type { MunafaConfig } from "@munafa/config";
import type { LlmProviderClient } from "@munafa/llm";
import { buildDiscountPrompt, parseDiscountReply } from "@munafa/llm";
import type { MunafaAgent, AgentContext, AgentStepResult } from "./types.js";
import { ToolRegistry } from "../tools/registry.js";
import { registerBuiltinTools } from "../tools/builtin.js";
import { estimateMargin } from "../tools/estimate-margin.js";
import { couponCollision } from "../tools/coupon-collision.js";

export interface DiscountAgentOptions {
  /** When set, polish the heuristic with an LLM (or mock) suggestion. */
  llm?: LlmProviderClient;
  /** Force heuristic-only even if llm is set. */
  heuristicOnly?: boolean;
  /** Optional shared tool registry; defaults to builtin tools. */
  tools?: ToolRegistry;
}

export function createDiscountAgent(config: MunafaConfig, opts: DiscountAgentOptions = {}): MunafaAgent {
  const tools = opts.tools ?? new ToolRegistry();
  if (!opts.tools) registerBuiltinTools(tools);

  return {
    name: "munafa-discount-agent",
    async handle(ctx: AgentContext): Promise<AgentStepResult> {
      const toolCalls: AgentStepResult["toolCalls"] = [];
      const regretRisk = Number(ctx.memory.regretRisk ?? 0.55);
      const loyaltyBoost = Number(ctx.memory.loyaltyBoost ?? 0);

      // Tool: estimate margin headroom before deciding percent
      const margin = estimateMargin({
        cartAmount: ctx.event.cart.amount,
        cogsRatio: Number(ctx.memory.cogsRatio ?? 0.45),
      });
      toolCalls.push({
        name: "estimate_margin",
        input: { cartAmount: ctx.event.cart.amount },
        output: margin,
      });
      ctx.traces.push(`tool:estimate_margin:headroom=${margin.headroom}`);

      const marginHeadroom = Number(ctx.memory.marginHeadroom ?? margin.headroom);

      // Tool: score_cart via registry (keeps scoring path auditable)
      const scored = await tools.call("score_cart", {
        cart: ctx.event.cart,
        regretRisk,
        marginHeadroom,
        loyaltyBoost,
      });
      toolCalls.push({
        name: "score_cart",
        input: { regretRisk, marginHeadroom, loyaltyBoost },
        output: scored,
      });
      ctx.traces.push(`tool:score_cart:raw=${scored}`);

      const heuristic = decideDiscount({
        event: ctx.event,
        bounds: config.discount,
        currency: config.discount.currency,
        regretRisk,
        loyaltyBoost,
        marginHeadroom,
        channel: ctx.event.cart.channelHint ?? config.defaultChannel,
        skillId: "harness",
        reason: "Munafa personalized offer",
      });
      ctx.traces.push(...heuristic.traces);

      if (heuristic.offer) {
        // Ensure unique code in-process
        let code = heuristic.offer.code;
        let check = couponCollision({ code, reserve: true });
        if (check.collision) {
          code = newDiscountCode();
          check = couponCollision({ code, reserve: true });
        }
        toolCalls.push({ name: "coupon_collision", input: { code }, output: check });
        heuristic.offer = { ...heuristic.offer, code };
        ctx.traces.push(`tool:coupon_collision:ok=${!check.collision}`);

        // Re-check margin safety at proposed percent
        const safety = estimateMargin({
          cartAmount: ctx.event.cart.amount,
          proposedPercent: heuristic.offer.percent,
          cogsRatio: Number(ctx.memory.cogsRatio ?? 0.45),
        });
        if (!safety.safe) {
          const safer = clampPercent(heuristic.offer.percent * 0.7, config.discount);
          heuristic.offer = {
            ...heuristic.offer,
            percent: safer,
            absoluteValue: percentToAbsolute(ctx.event.cart.amount, safer),
            reason: `${heuristic.offer.reason} (margin-guard)`,
          };
          ctx.traces.push(`margin-guard:clamped=${safer}`);
        }
      }

      if (heuristic.skipped || !heuristic.offer || opts.heuristicOnly || !opts.llm) {
        return { decision: heuristic, toolCalls, done: true };
      }

      try {
        const messages = buildDiscountPrompt(ctx.event.cart, {
          minPercent: config.discount.minPercent,
          maxPercent: config.discount.maxPercent,
        });
        const reply = await opts.llm.chat({
          model: config.llm.model,
          messages,
          temperature: 0.3,
          maxTokens: 200,
        });
        const parsed = parseDiscountReply(reply.content, config.discount);
        if (!parsed) {
          ctx.traces.push(`llm:unparsed provider=${reply.provider}`);
          return { decision: heuristic, toolCalls, done: true };
        }

        let percent = clampPercent(parsed.percent, config.discount);
        const safety = estimateMargin({
          cartAmount: ctx.event.cart.amount,
          proposedPercent: percent,
          cogsRatio: Number(ctx.memory.cogsRatio ?? 0.45),
        });
        if (!safety.safe) {
          percent = clampPercent(percent * 0.7, config.discount);
          ctx.traces.push(`llm:margin-guard:clamped=${percent}`);
        }

        let code = newDiscountCode();
        const check = couponCollision({ code, reserve: true });
        toolCalls.push({ name: "coupon_collision", input: { code }, output: check });
        if (check.collision) code = newDiscountCode();

        const offer = {
          ...heuristic.offer,
          code,
          percent,
          absoluteValue: percentToAbsolute(ctx.event.cart.amount, percent),
          reason: parsed.reason,
          skillId: "llm-polish",
        };
        ctx.traces.push(`llm:provider=${reply.provider}`, `llm:percent=${percent}`);
        toolCalls.push({ name: "llm_discount", input: { messages }, output: reply });
        return {
          decision: {
            offer,
            skipped: false,
            confidence: 0.85,
            traces: [...heuristic.traces, `llm:provider=${reply.provider}`],
          },
          toolCalls,
          done: true,
        };
      } catch (err) {
        ctx.traces.push(`llm:error:${(err as Error).message}`);
        return { decision: heuristic, toolCalls, done: true };
      }
    },
  };
}
