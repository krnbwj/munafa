import { parseCartEvent, newEventId, type CartSnapshot, type CartEvent, type DiscountOffer } from "@munafa/core";

export interface MunafaClientOptions {
  apiKey: string;
  baseUrl?: string;
  source?: CartEvent["source"];
  fetchImpl?: typeof fetch;
}

export class Munafa {
  private apiKey: string;
  private baseUrl: string;
  private source: CartEvent["source"];
  private fetchImpl: typeof fetch;

  constructor(opts: MunafaClientOptions) {
    this.apiKey = opts.apiKey;
    this.baseUrl = (opts.baseUrl ?? "https://api.munafa.zyuga.ai").replace(/\/$/, "");
    this.source = opts.source ?? "sdk";
    this.fetchImpl = opts.fetchImpl ?? fetch;
  }

  async trackCartEvent(
    cart: CartSnapshot,
    type: CartEvent["type"] = "add_to_cart",
  ): Promise<{ event: CartEvent; offer?: DiscountOffer | null }> {
    const event = parseCartEvent({
      id: newEventId(),
      type,
      occurredAt: new Date().toISOString(),
      cart,
      source: this.source,
    });

    const res = await this.fetchImpl(`${this.baseUrl}/v1/events`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(event),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Munafa API ${res.status}: ${text}`);
    }

    return (await res.json()) as { event: CartEvent; offer?: DiscountOffer | null };
  }

  async getOffers(userId: string): Promise<DiscountOffer[]> {
    const res = await this.fetchImpl(`${this.baseUrl}/v1/users/${encodeURIComponent(userId)}/offers`, {
      headers: { authorization: `Bearer ${this.apiKey}` },
    });
    if (!res.ok) throw new Error(`Munafa API ${res.status}`);
    const data = (await res.json()) as { offers: DiscountOffer[] };
    return data.offers;
  }
}
