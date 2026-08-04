import { defaultConfig, type MunafaConfig } from "@munafa/config";
import { createDiscountAgent, runAgentLoop, AgentMemory, fraudSignal } from "@munafa/harness";
import { SkillRegistry } from "@munafa/skills-runtime";
import {
  NotificationDispatcher,
  createSMSChannel,
  createWhatsAppChannel,
  createPushChannel,
  createInAppChannel,
} from "@munafa/notifications";
import { runWorkflow, getTemplate } from "@munafa/workflows";
import { createProvider, createMockProvider, type LlmProviderClient } from "@munafa/llm";
import type { CartEvent, DiscountDecision } from "@munafa/core";
import { registerBuiltinSkills } from "../skills/builtin.js";

export interface PipelineResult {
  decision: DiscountDecision | null;
  workflowId?: string;
  notifications: Array<{ channel: string; ok: boolean; providerId?: string }>;
  traces: string[];
  mode: "demo" | "live";
}

function resolveLlm(config: MunafaConfig): { client: LlmProviderClient; mode: "demo" | "live" } {
  const envKey = process.env[config.llm.apiKeyEnv] || process.env.MUNAFA_LLM_API_KEY;
  const forceDemo = process.env.MUNAFA_DEMO === "1" || config.dryRun;
  if (!envKey || forceDemo) {
    return { client: createMockProvider(), mode: "demo" };
  }
  try {
    return {
      client: createProvider(config.llm.provider, envKey, config.llm.model),
      mode: "live",
    };
  } catch {
    return { client: createMockProvider(), mode: "demo" };
  }
}

export function createDiscountPipeline(config: MunafaConfig = defaultConfig()) {
  const memory = new AgentMemory();
  const skills = new SkillRegistry();
  registerBuiltinSkills(skills, config.skills);

  const notify = new NotificationDispatcher();
  // dryRun / demo → mock console channels (no real SMS keys required)
  const dry = config.dryRun || process.env.MUNAFA_DEMO === "1";
  notify.register(createSMSChannel({ dryRun: dry }));
  notify.register(createWhatsAppChannel({ dryRun: dry }));
  notify.register(createPushChannel({ dryRun: dry }));
  notify.register(createInAppChannel({ dryRun: dry }));

  const { client: llm, mode } = resolveLlm(config);
  const agent = createDiscountAgent(config, { llm });

  return {
    skills,
    mode,
    async handle(event: CartEvent): Promise<PipelineResult> {
      const traces: string[] = [];
      const notifications: PipelineResult["notifications"] = [];
      const mem = memory.get(event.cart.userId);

      const fraud = fraudSignal({
        userId: event.cart.userId,
        cartAmount: event.cart.amount,
        itemCount: event.cart.items.reduce((n, i) => n + i.qty, 0),
        orderCount: event.cart.orderCount ?? 0,
      });
      traces.push(`fraud:risk=${fraud.risk}`, ...(fraud.flags.map((f) => `fraud:flag:${f}`)));
      if (fraud.block) {
        return {
          decision: {
            offer: null,
            skipped: true,
            skipReason: `fraud_block:${fraud.flags.join(",")}`,
            confidence: 1,
            traces: [`fraud:block`],
          },
          notifications: [],
          traces,
          mode,
        };
      }

      const skillRes = await skills.runMany(config.skills, { event, memory: mem });
      memory.set(event.cart.userId, skillRes.memoryPatch ?? {});
      traces.push(...(skillRes.traces ?? []));

      const template = getTemplate("remorse-rescue");
      let workflowDecision: DiscountDecision | undefined;

      if (template) {
        const state = await runWorkflow(template, event, config, {
          onSkill: async (id) =>
            (await skills.run(id, { event, memory: memory.get(event.cart.userId) })).memoryPatch ?? {},
          onNotify: async (channel, decision) => {
            if (!decision.offer) return;
            const result = await notify.send(channel as any, {
              to: event.cart.userId,
              offer: decision.offer,
            });
            notifications.push({
              channel: result.channel,
              ok: result.ok,
              providerId: result.providerId,
            });
            if (dry) {
              console.info(
                `[munafa:notify:${channel}] → ${event.cart.userId} code=${decision.offer.code} ${decision.offer.percent}% (${result.providerId ?? "n/a"})`,
              );
            }
          },
        });
        workflowDecision = state.context.decision as DiscountDecision | undefined;
        traces.push(`workflow:${template.id}:completed`);
      }

      const agentCtx = {
        event,
        memory: memory.get(event.cart.userId),
        traces: [] as string[],
      };
      const loop = await runAgentLoop(agent, agentCtx);
      traces.push(...agentCtx.traces);

      const decision = loop.decision ?? workflowDecision ?? null;
      return {
        decision,
        workflowId: template?.id,
        notifications,
        traces,
        mode,
      };
    },
  };
}
