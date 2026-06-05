import { createOpenAiCompatible } from "./http.js";
import type { LlmProviderClient } from "../types.js";

export function createAnthropicProvider(apiKey: string, model = "claude-sonnet-4-20250514"): LlmProviderClient {
  return createOpenAiCompatible({
    id: "anthropic",
    baseUrl: "https://api.anthropic.com/v1/messages",
    apiKey,
    defaultModel: model,
  });
}
