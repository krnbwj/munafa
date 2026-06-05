import { createOpenAiCompatible } from "./http.js";
import type { LlmProviderClient } from "../types.js";

export function createOpenAIProvider(apiKey: string, model = "gpt-4.1-mini"): LlmProviderClient {
  return createOpenAiCompatible({
    id: "openai",
    baseUrl: "https://api.openai.com/v1/chat/completions",
    apiKey,
    defaultModel: model,
  });
}
