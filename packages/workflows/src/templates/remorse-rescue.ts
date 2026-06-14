import type { WorkflowTemplate } from "../types.js";

export const remorseRescueTemplate: WorkflowTemplate = {
  id: "remorse-rescue",
  name: "Remorse Rescue",
  description: "Fire a personalized code shortly after add-to-cart to prevent buyer's remorse.",
  trigger: "add_to_cart",
  steps: [
    { id: "score", type: "score", params: {} },
    { id: "decide", type: "decide", params: { skillId: "remorse-guard" } },
    { id: "wait", type: "wait", params: { seconds: 45 } },
    { id: "notify", type: "notify", params: { channel: "whatsapp" } },
  ],
};
