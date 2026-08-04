import { parseCartEvent, newEventId, type CartEvent, type CartItem } from "@munafa/core";
import type { IntegrationAdapter } from "../types.js";

/**
 * Bring-your-own OMS cart event.
 * Prefer Munafa-native CartEvent JSON; otherwise send this loose OMS shape.
 */
export interface CustomOmsCartPayload {
  eventId?: string;
  eventType?: "add_to_cart" | "checkout_started" | "checkout_abandoned" | "purchase_completed" | "cart_updated";
  occurredAt?: string;
  user?: {
    id: string;
    email?: string;
    phone?: string;
    orderCount?: number;
    tier?: string;
    locale?: string;
  };
  cart?: {
    currency?: string;
    subtotal?: number;
    total?: number;
    channel?: "sms" | "whatsapp" | "push" | "in_app";
    items?: Array<{
      sku: string;
      name?: string;
      quantity: number;
      unitPrice: number;
      category?: string;
    }>;
  };
  /** Flat fallbacks when nested cart/user omitted */
  userId?: string;
  amount?: number;
  currency?: string;
  items?: CartEvent["cart"]["items"];
}

export interface CustomOmsNormalizeResult {
  event: CartEvent;
  acceptedShape: "munafa" | "oms" | "flat";
}

export function normalizeCustomOmsPayload(payload: unknown): CustomOmsNormalizeResult {
  try {
    return { event: parseCartEvent(payload), acceptedShape: "munafa" };
  } catch {
    /* fall through */
  }

  const p = payload as CustomOmsCartPayload;
  if (p.cart && p.user) {
    const items: CartItem[] = (p.cart.items ?? []).map((li) => ({
      sku: li.sku,
      title: li.name,
      qty: li.quantity,
      price: li.unitPrice,
      category: li.category,
    }));
    const amount = Number(p.cart.total ?? p.cart.subtotal ?? items.reduce((s, i) => s + i.price * i.qty, 0));
    const event: CartEvent = {
      id: p.eventId ?? newEventId("oms"),
      type: p.eventType ?? "add_to_cart",
      occurredAt: p.occurredAt ?? new Date().toISOString(),
      source: "oms",
      cart: {
        userId: p.user.id,
        amount,
        currency: (p.cart.currency ?? "INR").slice(0, 3).toUpperCase(),
        orderCount: p.user.orderCount,
        customerTier: p.user.tier,
        locale: p.user.locale,
        channelHint: p.cart.channel,
        items: items.length ? items : [{ sku: "oms", qty: 1, price: amount }],
        metadata: {
          ...(p.user.email ? { email: p.user.email } : {}),
          ...(p.user.phone ? { phone: p.user.phone } : {}),
        },
      },
    };
    return { event, acceptedShape: "oms" };
  }

  const items = p.items?.length
    ? p.items
    : [{ sku: "oms", qty: 1, price: Number(p.amount ?? 0) }];
  const amount = Number(p.amount ?? items.reduce((s, i) => s + i.price * i.qty, 0));
  return {
    acceptedShape: "flat",
    event: {
      id: p.eventId ?? newEventId("oms"),
      type: p.eventType ?? "add_to_cart",
      occurredAt: p.occurredAt ?? new Date().toISOString(),
      source: "oms",
      cart: {
        userId: p.userId ?? "oms_user",
        amount,
        currency: (p.currency ?? "INR").slice(0, 3).toUpperCase(),
        items,
      },
    },
  };
}

/** Bring-your-own OMS: accept Munafa-shaped, nested OMS, or flat JSON. */
export const customOmsAdapter: IntegrationAdapter = {
  id: "custom-oms",
  normalize(payload: unknown): CartEvent {
    return normalizeCustomOmsPayload(payload).event;
  },
};

/** Example OMS request body. */
export const customOmsRequestExample: CustomOmsCartPayload = {
  eventId: "oms_evt_1001",
  eventType: "add_to_cart",
  occurredAt: "2026-08-04T10:12:00Z",
  user: {
    id: "cust_42",
    email: "aria@example.com",
    phone: "+919876543210",
    orderCount: 2,
    tier: "repeat",
    locale: "en-IN",
  },
  cart: {
    currency: "INR",
    subtotal: 1899,
    total: 1899,
    channel: "whatsapp",
    items: [
      { sku: "TEE-01", name: "Organic Tee", quantity: 1, unitPrice: 1299, category: "apparel" },
      { sku: "SOCK-02", name: "Merino Socks", quantity: 1, unitPrice: 600, category: "apparel" },
    ],
  },
};

/** Example Munafa agent response after OMS normalize + decide. */
export const customOmsResponseExample = {
  event: {
    id: "oms_evt_1001",
    type: "add_to_cart",
    source: "oms",
    cart: {
      userId: "cust_42",
      amount: 1899,
      currency: "INR",
      items: [
        { sku: "TEE-01", qty: 1, price: 1299 },
        { sku: "SOCK-02", qty: 1, price: 600 },
      ],
    },
  },
  offer: {
    code: "MUNA1A2B3C4D",
    percent: 11,
    absoluteValue: 208.89,
    currency: "INR",
    channel: "whatsapp",
    reason: "Curiosity cart — nudge to complete checkout",
  },
  mode: "demo",
  notifications: [{ channel: "whatsapp", ok: true, providerId: "dry-run" }],
};
