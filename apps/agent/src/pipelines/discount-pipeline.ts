import { defaultConfig, type MunafaConfig } from "@munafa/config";
import { createDiscountAgent, runAgentLoop, AgentMemory } from "@munafa/harness";
import { SkillRegistry } from "@munafa/skills-runtime";
import {
  NotificationDispatcher,
  createSMSChannel,
  createWhatsAppChannel,
  createPushChannel,
  createInAppChannel,
} from "@munafa/notifications";
import { runWorkflow, getTemplate } from "@munafa/workflows";
import type { CartEvent } from "@munafa/core";

export function createDiscountPipeline(config: MunafaConfig = defaultConfig()) {
  const memory = new AgentMemory();
  const skills = new SkillRegistry();
  const notify = new NotificationDispatcher();
  notify.register(createSMSChannel({ dryRun: config.dryRun }));
  notify.register(createWhatsAppChannel({ dryRun: config.dryRun }));
  notify.register(createPushChannel({ dryRun: config.dryRun }));
  notify.register(createInAppChannel({ dryRun: config.dryRun }));

  const agent = createDiscountAgent(config);

  return {
    skills,
    async handle(event: CartEvent) {
      const mem = memory.get(event.cart.userId);
      const skillRes = await skills.runMany(config.skills, { event, memory: mem });
      memory.set(event.cart.userId, skillRes.memoryPatch ?? {});

      const template = getTemplate("remorse-rescue");
      if (template) {
        await runWorkflow(template, event, config, {
          onSkill: async (id) => (await skills.run(id, { event, memory: memory.get(event.cart.userId) })).memoryPatch ?? {},
          onNotify: async (channel, decision) => {
            if (!decision.offer) return;
            await notify.send(channel as any, {
              to: event.cart.userId,
              offer: decision.offer,
            });
          },
        });
      }

      return runAgentLoop(agent, {
        event,
        memory: memory.get(event.cart.userId),
        traces: [...(skillRes.traces ?? [])],
      });
    },
  };
}
