import { parseCartEvent, newEventId, type CartEvent } from "@munafa/core";
import type { IntegrationAdapter } from "../types.js";

/** Bring-your-own OMS: accept already-shaped or loosely shaped JSON. */
export const customOmsAdapter: IntegrationAdapter = {
  id: "custom-oms",
  normalize(payload: unknown): CartEvent {
    try {
      return parseCartEvent(payload);
    } catch {
      const p = payload as { userId?: string; amount?: number; items?: CartEvent["cart"]["items"] };
      return {
        id: newEventId("oms"),
        type: "add_to_cart",
        occurredAt: new Date().toISOString(),
        source: "oms",
        cart: {
          userId: p.userId ?? "oms_user",
          amount: p.amount ?? 0,
          currency: "INR",
          items: p.items?.length ? p.items : [{ sku: "oms", qty: 1, price: p.amount ?? 0 }],
        },
      };
    }
  },
};
