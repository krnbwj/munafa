import type { LlmProvider } from "@munafa/config";
import type { LlmProviderClient, ChatRequest, ChatResponse } from "../types.js";
import {
  createOpenAIProvider,
  createAnthropicProvider,
  createGeminiProvider,
  createGroqProvider,
  createMistralProvider,
  createAzureOpenAIProvider,
  createOllamaProvider,
  createOpenRouterProvider,
} from "../providers/index.js";

export function createProvider(provider: LlmProvider, apiKey: string, model: string): LlmProviderClient {
  switch (provider) {
    case "openai":
      return createOpenAIProvider(apiKey, model);
    case "anthropic":
      return createAnthropicProvider(apiKey, model);
    case "gemini":
      return createGeminiProvider(apiKey, model);
    case "groq":
      return createGroqProvider(apiKey, model);
    case "mistral":
      return createMistralProvider(apiKey, model);
    case "azure":
      return createAzureOpenAIProvider(apiKey, model);
    case "ollama":
      return createOllamaProvider(apiKey || "ollama", model);
    case "openrouter":
      return createOpenRouterProvider(apiKey, model);
    default:
      throw new Error(`Unsupported provider: ${provider}`);
  }
}

export class LlmRouter {
  constructor(private client: LlmProviderClient) {}

  chat(req: ChatRequest): Promise<ChatResponse> {
    return this.client.chat(req);
  }
}
