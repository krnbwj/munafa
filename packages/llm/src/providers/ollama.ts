import { createOpenAiCompatible } from "./http.js";
import type { LlmProviderClient } from "../types.js";

export function createOllamaProvider(apiKey: string, model = "llama3.2"): LlmProviderClient {
  return createOpenAiCompatible({
    id: "ollama",
    baseUrl: "http://127.0.0.1:11434/api/chat",
    apiKey,
    defaultModel: model,
  });
}
