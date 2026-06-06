import { createOpenAiCompatible } from "./http.js";
import type { LlmProviderClient } from "../types.js";

export function createMistralProvider(apiKey: string, model = "mistral-small-latest"): LlmProviderClient {
  return createOpenAiCompatible({
    id: "mistral",
    baseUrl: "https://api.mistral.ai/v1/chat/completions",
    apiKey,
    defaultModel: model,
  });
}
