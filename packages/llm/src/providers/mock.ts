import type { ChatRequest, ChatResponse, LlmProviderClient } from "../types.js";

export interface MockLlmOptions {
  /** Override percent suggestion (else derived from cart amount). */
  percent?: number;
  reason?: string;
}

/**
 * Local demo LLM — no API keys. Returns JSON {percent, reason} shaped like a real discount chat.
 */
export function createMockProvider(opts: MockLlmOptions = {}): LlmProviderClient {
  return {
    id: "mock",
    async chat(req: ChatRequest): Promise<ChatResponse> {
      const user = req.messages.find((m) => m.role === "user")?.content ?? "{}";
      let amount = 1000;
      try {
        const parsed = JSON.parse(user) as { cart?: { amount?: number } };
        amount = Number(parsed.cart?.amount ?? amount);
      } catch {
        /* ignore */
      }
      const percent =
        opts.percent ??
        Math.min(22, Math.max(7, Math.round((amount > 2000 ? 14 : amount > 800 ? 11 : 8) * 10) / 10));
      const reason =
        opts.reason ??
        (amount > 2000
          ? "High-intent cart — modest rescue offer"
          : "Curiosity cart — nudge to complete checkout");
      return {
        content: JSON.stringify({ percent, reason }),
        provider: "mock",
        model: req.model || "mock-discount-v1",
      };
    },
  };
}
