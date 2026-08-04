import type { MunafaConfig } from "./schema.js";

export const defaultConfig = (): MunafaConfig => ({
  projectId: "demo",
  brandId: "default",
  apiBaseUrl: "https://api.munafa.zyuga.ai",
  channels: ["whatsapp", "sms", "push", "in_app"],
  defaultChannel: "whatsapp",
  llm: {
    provider: "openai",
    model: "gpt-4.1-mini",
    apiKeyEnv: "MUNAFA_LLM_API_KEY",
  },
  discount: {
    minPercent: 5,
    maxPercent: 25,
    currency: "INR",
  },
  loyaltyTiers: [
    { id: "new", name: "New", minOrders: 0, boostPercent: 0 },
    { id: "repeat", name: "Repeat", minOrders: 2, boostPercent: 2 },
    { id: "vip", name: "VIP", minOrders: 10, boostPercent: 5 },
  ],
  skills: ["remorse-guard", "discount-optimizer", "loyalty-tier", "aov-booster"],
  dryRun: false,
});
