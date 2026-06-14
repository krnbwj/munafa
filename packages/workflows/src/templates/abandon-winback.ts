import type { WorkflowTemplate } from "../types.js";

export const abandonWinbackTemplate: WorkflowTemplate = {
  id: "abandon-winback",
  name: "Abandon Winback",
  description: "Recover abandoned checkouts with a tighter TTL coupon.",
  trigger: "checkout_abandoned",
  steps: [
    { id: "skill", type: "skill", params: { skillId: "abandon-cart-rescue" } },
    { id: "decide", type: "decide", params: {} },
    { id: "notify", type: "notify", params: { channel: "sms" } },
  ],
};
