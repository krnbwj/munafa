import type { WorkflowTemplate, WorkflowRunState } from "../types.js";
import type { CartEvent, DiscountDecision } from "@munafa/core";
import { decideDiscount } from "@munafa/core";
import type { MunafaConfig } from "@munafa/config";

export interface RuntimeHooks {
  onNotify?: (channel: string, decision: DiscountDecision) => Promise<void> | void;
  onSkill?: (skillId: string, event: CartEvent) => Promise<Record<string, unknown>> | Record<string, unknown>;
}

export async function runWorkflow(
  template: WorkflowTemplate,
  event: CartEvent,
  config: MunafaConfig,
  hooks: RuntimeHooks = {},
): Promise<WorkflowRunState> {
  const state: WorkflowRunState = {
    templateId: template.id,
    cursor: 0,
    context: {},
    completed: false,
  };

  for (const step of template.steps) {
    state.cursor += 1;
    if (step.type === "wait") {
      const seconds = Number(step.params.seconds ?? 0);
      state.context.lastWaitSeconds = seconds;
      continue;
    }
    if (step.type === "skill") {
      const skillId = String(step.params.skillId ?? "");
      const out = (await hooks.onSkill?.(skillId, event)) ?? {};
      Object.assign(state.context, out);
      continue;
    }
    if (step.type === "score" || step.type === "decide") {
      const decision = decideDiscount({
        event,
        bounds: config.discount,
        currency: config.discount.currency,
        regretRisk: Number(state.context.regretRisk ?? 0.55),
        loyaltyBoost: Number(state.context.loyaltyBoost ?? 0),
        skillId: String(step.params.skillId ?? template.id),
        channel: (step.params.channel as any) ?? config.defaultChannel,
      });
      state.context.decision = decision;
      continue;
    }
    if (step.type === "notify") {
      const decision = state.context.decision as DiscountDecision | undefined;
      if (decision) await hooks.onNotify?.(String(step.params.channel ?? config.defaultChannel), decision);
    }
  }

  state.completed = true;
  return state;
}
