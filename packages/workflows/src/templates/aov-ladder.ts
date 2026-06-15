import type { WorkflowTemplate } from "../types.js";

export const aovLadderTemplate: WorkflowTemplate = {
  id: "aov-ladder",
  name: "AOV Ladder",
  description: "Nudge cart value with tiered incentives.",
  trigger: "add_to_cart",
  steps: [
    { id: "skill", type: "skill", params: { skillId: "aov-booster" } },
    { id: "decide", type: "decide", params: {} },
    { id: "notify", type: "notify", params: { channel: "in_app" } },
  ],
};
