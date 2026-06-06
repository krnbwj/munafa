import { createOpenAiCompatible } from "./http.js";
import type { LlmProviderClient } from "../types.js";

export function createGroqProvider(apiKey: string, model = "llama-3.3-70b-versatile"): LlmProviderClient {
  return createOpenAiCompatible({
    id: "groq",
    baseUrl: "https://api.groq.com/openai/v1/chat/completions",
    apiKey,
    defaultModel: model,
  });
}
