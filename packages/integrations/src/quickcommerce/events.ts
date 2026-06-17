import { newEventId, type CartEvent } from "@munafa/core";
import type { IntegrationAdapter } from "../types.js";

/** Blinkit / Zepto / Instamart-style cart payloads. */
export const quickCommerceAdapter: IntegrationAdapter = {
  id: "quickcommerce",
  normalize(payload: unknown): CartEvent {
    const p = payload as {
      user_id?: string;
      cart_value?: number;
      currency?: string;
      skus?: Array<{ id: string; qty: number; mrp: number }>;
      eta_minutes?: number;
    };
    const items = (p.skus ?? []).map((s) => ({
      sku: s.id,
      qty: s.qty,
      price: s.mrp,
    }));
    return {
      id: newEventId("qc"),
      type: "add_to_cart",
      occurredAt: new Date().toISOString(),
      source: "quickcommerce",
      cart: {
        userId: p.user_id ?? "qc_anon",
        amount: p.cart_value ?? items.reduce((n, i) => n + i.price * i.qty, 0),
        currency: (p.currency ?? "INR").slice(0, 3),
        items: items.length ? items : [{ sku: "qc", qty: 1, price: p.cart_value ?? 0 }],
        metadata: p.eta_minutes != null ? { eta_minutes: p.eta_minutes } : undefined,
      },
    };
  },
};
