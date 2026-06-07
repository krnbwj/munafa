import { createOpenAiCompatible } from "./http.js";
import type { LlmProviderClient } from "../types.js";

export function createOpenRouterProvider(apiKey: string, model = "openrouter/auto"): LlmProviderClient {
  return createOpenAiCompatible({
    id: "openrouter",
    baseUrl: "https://openrouter.ai/api/v1/chat/completions",
    apiKey,
    defaultModel: model,
  });
}
