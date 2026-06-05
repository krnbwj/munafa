import type { ChatRequest, ChatResponse, LlmProviderClient } from "../types.js";

export interface OpenAiCompatibleOptions {
  id: string;
  baseUrl: string;
  apiKey: string;
  defaultModel: string;
  headers?: Record<string, string>;
}

/** OpenAI-compatible chat completions helper used by several providers. */
export function createOpenAiCompatible(opts: OpenAiCompatibleOptions): LlmProviderClient {
  return {
    id: opts.id,
    async chat(req: ChatRequest): Promise<ChatResponse> {
      const model = req.model || opts.defaultModel;
      const res = await fetch(opts.baseUrl, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${opts.apiKey}`,
          ...opts.headers,
        },
        body: JSON.stringify({
          model,
          messages: req.messages,
          temperature: req.temperature ?? 0.4,
          max_tokens: req.maxTokens ?? 512,
        }),
      });
      if (!res.ok) throw new Error(`${opts.id} error ${res.status}: ${await res.text()}`);
      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
        usage?: { prompt_tokens?: number; completion_tokens?: number };
      };
      return {
        content: data.choices?.[0]?.message?.content ?? "",
        provider: opts.id,
        model,
        usage: {
          promptTokens: data.usage?.prompt_tokens,
          completionTokens: data.usage?.completion_tokens,
        },
      };
    },
  };
}
