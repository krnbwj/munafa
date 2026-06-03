import { decideDiscount } from "@munafa/core";
import type { MunafaConfig } from "@munafa/config";
import type { MunafaAgent, AgentContext, AgentStepResult } from "./types.js";

export function createDiscountAgent(config: MunafaConfig): MunafaAgent {
  return {
    name: "munafa-discount-agent",
    async handle(ctx: AgentContext): Promise<AgentStepResult> {
      const regretRisk = Number(ctx.memory.regretRisk ?? 0.55);
      const loyaltyBoost = Number(ctx.memory.loyaltyBoost ?? 0);
      const decision = decideDiscount({
        event: ctx.event,
        bounds: config.discount,
        currency: config.discount.currency,
        regretRisk,
        loyaltyBoost,
        channel: ctx.event.cart.channelHint ?? config.defaultChannel,
        skillId: "harness",
        reason: "Munafa personalized offer",
      });
      ctx.traces.push(...decision.traces);
      return { decision, toolCalls: [], done: true };
    },
  };
}
