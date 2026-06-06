import { createOpenAiCompatible } from "./http.js";
import type { LlmProviderClient } from "../types.js";

export function createGeminiProvider(apiKey: string, model = "gemini-2.5-flash"): LlmProviderClient {
  return createOpenAiCompatible({
    id: "gemini",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta",
    apiKey,
    defaultModel: model,
  });
}
