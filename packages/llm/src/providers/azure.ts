import { createOpenAiCompatible } from "./http.js";
import type { LlmProviderClient } from "../types.js";

export function createAzureOpenAIProvider(apiKey: string, model = "gpt-4o"): LlmProviderClient {
  return createOpenAiCompatible({
    id: "azure",
    baseUrl: "https://YOUR_RESOURCE.openai.azure.com",
    apiKey,
    defaultModel: model,
  });
}
