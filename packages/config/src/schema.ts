import { z } from "zod";

export const ChannelSchema = z.enum(["sms", "whatsapp", "push", "in_app"]);
export type Channel = z.infer<typeof ChannelSchema>;

export const LlmProviderSchema = z.enum([
  "openai",
  "anthropic",
  "gemini",
  "groq",
  "mistral",
  "azure",
  "ollama",
  "openrouter",
]);
export type LlmProvider = z.infer<typeof LlmProviderSchema>;

export const DiscountBoundsSchema = z.object({
  minPercent: z.number().min(0).max(100).default(5),
  maxPercent: z.number().min(0).max(100).default(25),
  maxAbsolute: z.number().positive().optional(),
  currency: z.string().default("INR"),
});

export const MunafaConfigSchema = z.object({
  projectId: z.string().min(1),
  /** Multi-brand namespace — MIG teams run several storefronts under one company */
  brandId: z.string().min(1).default("default"),
  apiBaseUrl: z.string().url().default("https://api.munafa.zyuga.ai"),
  channels: z.array(ChannelSchema).min(1),
  defaultChannel: ChannelSchema.default("whatsapp"),
  llm: z.object({
    provider: LlmProviderSchema,
    model: z.string().min(1),
    apiKeyEnv: z.string().default("MUNAFA_LLM_API_KEY"),
  }),
  discount: DiscountBoundsSchema.default({}),
  loyaltyTiers: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        minOrders: z.number().int().nonnegative(),
        boostPercent: z.number().min(0).max(20),
      }),
    )
    .default([]),
  skills: z.array(z.string()).default(["remorse-guard", "discount-optimizer"]),
  dryRun: z.boolean().default(false),
});

export type MunafaConfig = z.infer<typeof MunafaConfigSchema>;
