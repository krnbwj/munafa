import { newEventId, type CartEvent } from "@munafa/core";
import type { IntegrationAdapter } from "../types.js";

interface ShopifyLineItem {
  sku?: string;
  title?: string;
  quantity?: number;
  price?: string;
}

/** Normalize Shopify cart/checkout webhooks into Munafa CartEvent. */
export const shopifyAdapter: IntegrationAdapter = {
  id: "shopify",
  normalize(payload: unknown): CartEvent {
    const p = payload as {
      id?: string | number;
      email?: string;
      customer?: { id?: string | number };
      currency?: string;
      total_price?: string;
      line_items?: ShopifyLineItem[];
      abandoned_checkout_url?: string;
    };
    const items = (p.line_items ?? []).map((li) => ({
      sku: li.sku || li.title || "unknown",
      title: li.title,
      qty: li.quantity ?? 1,
      price: Number(li.price ?? 0),
    }));
    const amount = Number(p.total_price ?? items.reduce((s, i) => s + i.price * i.qty, 0));
    return {
      id: newEventId("shopify"),
      type: p.abandoned_checkout_url ? "checkout_abandoned" : "add_to_cart",
      occurredAt: new Date().toISOString(),
      source: "shopify",
      cart: {
        userId: String(p.customer?.id ?? p.email ?? p.id ?? "anonymous"),
        amount,
        currency: (p.currency ?? "INR").slice(0, 3),
        items: items.length ? items : [{ sku: "empty", qty: 1, price: amount }],
      },
    };
  },
};
