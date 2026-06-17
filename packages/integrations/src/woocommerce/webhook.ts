import { newEventId, type CartEvent } from "@munafa/core";
import type { IntegrationAdapter } from "../types.js";

export const woocommerceAdapter: IntegrationAdapter = {
  id: "woocommerce",
  normalize(payload: unknown): CartEvent {
    const p = payload as {
      customer_id?: number;
      total?: string;
      currency?: string;
      line_items?: Array<{ sku?: string; name?: string; quantity?: number; price?: number }>;
      status?: string;
    };
    const items = (p.line_items ?? []).map((li) => ({
      sku: li.sku || li.name || "woo",
      title: li.name,
      qty: li.quantity ?? 1,
      price: Number(li.price ?? 0),
    }));
    return {
      id: newEventId("woo"),
      type: p.status === "cancelled" ? "checkout_abandoned" : "add_to_cart",
      occurredAt: new Date().toISOString(),
      source: "woocommerce",
      cart: {
        userId: String(p.customer_id ?? "guest"),
        amount: Number(p.total ?? 0),
        currency: (p.currency ?? "INR").slice(0, 3),
        items: items.length ? items : [{ sku: "woo", qty: 1, price: Number(p.total ?? 0) }],
      },
    };
  },
};
