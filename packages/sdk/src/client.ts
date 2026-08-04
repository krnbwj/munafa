import {
  parseCartEvent,
  newEventId,
  type CartSnapshot,
  type CartEvent,
  type DiscountOffer,
} from "@munafa/core";
import { MunafaError } from "./errors.js";
import { withRetry } from "./retry.js";

export interface MunafaClientOptions {
  /** Bearer token for the Munafa agent / cloud API. */
  apiKey: string;
  /** Default: https://api.munafa.zyuga.ai — point at http://localhost:8787 for local agent. */
  baseUrl?: string;
  source?: CartEvent["source"];
  fetchImpl?: typeof fetch;
  /** Retry transient failures (5xx / 429 / network). Default 3. */
  retries?: number;
  /** Request timeout in ms. Default 15_000. */
  timeoutMs?: number;
}

export interface TrackCartEventResult {
  event: CartEvent;
  offer?: DiscountOffer | null;
  decision?: unknown;
  traces?: unknown;
}

/**
 * Drop-in Munafa client for storefronts and OMS backends.
 *
 * @example
 * ```ts
 * import { Munafa } from "@munafa/sdk";
 * const munafa = new Munafa({ apiKey: process.env.MUNAFA_API_KEY! });
 * await munafa.trackCartEvent({
 *   userId: "cust_42",
 *   amount: 1899,
 *   currency: "INR",
 *   items: [{ sku: "TEE-01", qty: 1, price: 1899 }],
 * });
 * ```
 */
export class Munafa {
  private apiKey: string;
  private baseUrl: string;
  private source: CartEvent["source"];
  private fetchImpl: typeof fetch;
  private retries: number;
  private timeoutMs: number;

  constructor(opts: MunafaClientOptions) {
    if (!opts.apiKey) {
      throw new MunafaError("Munafa apiKey is required", { code: "validation_error" });
    }
    this.apiKey = opts.apiKey;
    this.baseUrl = (opts.baseUrl ?? "https://api.munafa.zyuga.ai").replace(/\/$/, "");
    this.source = opts.source ?? "sdk";
    this.fetchImpl = opts.fetchImpl ?? fetch;
    this.retries = opts.retries ?? 3;
    this.timeoutMs = opts.timeoutMs ?? 15_000;
  }

  async trackCartEvent(
    cart: CartSnapshot,
    type: CartEvent["type"] = "add_to_cart",
  ): Promise<TrackCartEventResult> {
    let event: CartEvent;
    try {
      event = parseCartEvent({
        id: newEventId(),
        type,
        occurredAt: new Date().toISOString(),
        cart,
        source: this.source,
      });
    } catch (err) {
      throw new MunafaError(`Invalid cart event: ${(err as Error).message}`, {
        code: "validation_error",
        cause: err,
      });
    }

    return this.request<TrackCartEventResult>("/v1/events", {
      method: "POST",
      body: JSON.stringify(event),
    });
  }

  async getOffers(userId: string): Promise<DiscountOffer[]> {
    const data = await this.request<{ offers: DiscountOffer[] }>(
      `/v1/users/${encodeURIComponent(userId)}/offers`,
      { method: "GET" },
    );
    return data.offers ?? [];
  }

  private async request<T>(path: string, init: { method: string; body?: string }): Promise<T> {
    return withRetry(
      async () => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), this.timeoutMs);
        try {
          const res = await this.fetchImpl(`${this.baseUrl}${path}`, {
            method: init.method,
            headers: {
              "content-type": "application/json",
              authorization: `Bearer ${this.apiKey}`,
              accept: "application/json",
            },
            body: init.body,
            signal: controller.signal,
          });

          if (!res.ok) {
            const text = await res.text().catch(() => "");
            throw MunafaError.fromResponse(res.status, text);
          }

          return (await res.json()) as T;
        } catch (err) {
          if (err instanceof MunafaError) throw err;
          if ((err as Error)?.name === "AbortError") {
            throw new MunafaError(`Munafa request timed out after ${this.timeoutMs}ms`, {
              code: "timeout",
              retryable: true,
              cause: err,
            });
          }
          throw new MunafaError(`Munafa network error: ${(err as Error).message}`, {
            code: "network_error",
            retryable: true,
            cause: err,
          });
        } finally {
          clearTimeout(timer);
        }
      },
      { attempts: this.retries },
    );
  }
}
