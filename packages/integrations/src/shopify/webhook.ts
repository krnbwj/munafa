import { createHmac, timingSafeEqual } from "node:crypto";
import { newEventId, type CartEvent } from "@munafa/core";
import type { IntegrationAdapter } from "../types.js";

/** Shopify Admin REST / webhook checkout + cart shapes we accept. */
export interface ShopifyWebhookPayload {
  id?: string | number;
  token?: string;
  email?: string;
  phone?: string;
  created_at?: string;
  updated_at?: string;
  currency?: string;
  presentment_currency?: string;
  total_price?: string | number;
  subtotal_price?: string | number;
  abandoned_checkout_url?: string;
  cart_token?: string;
  customer?: {
    id?: string | number;
    email?: string;
    phone?: string;
    orders_count?: number;
    tags?: string;
  };
  line_items?: Array<{
    id?: number;
    sku?: string;
    title?: string;
    name?: string;
    quantity?: number;
    price?: string | number;
    variant_id?: number;
    product_id?: number;
    vendor?: string;
  }>;
  note_attributes?: Array<{ name?: string; value?: string }>;
}

export interface ShopifyNormalizeResult {
  event: CartEvent;
  meta: {
    shopifyId?: string | number;
    abandoned: boolean;
    cartToken?: string;
  };
}

/**
 * Verify Shopify webhook HMAC-SHA256 (base64) from `X-Shopify-Hmac-Sha256`.
 * Pass the raw request body string/buffer — not a re-serialized JSON object.
 */
export function verifyShopifyWebhookHmac(
  rawBody: string | Buffer,
  hmacHeader: string | undefined,
  secret: string,
): boolean {
  if (!hmacHeader || !secret) return false;
  const digest = createHmac("sha256", secret).update(rawBody).digest("base64");
  try {
    const a = Buffer.from(digest);
    const b = Buffer.from(hmacHeader);
    return a.length === b.length && timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function normalizeShopifyPayload(payload: unknown): ShopifyNormalizeResult {
  const p = payload as ShopifyWebhookPayload;
  const items = (p.line_items ?? []).map((li) => ({
    sku: String(li.sku || li.variant_id || li.title || li.name || "unknown"),
    title: li.title || li.name,
    qty: Number(li.quantity ?? 1),
    price: Number(li.price ?? 0),
    category: li.vendor,
  }));
  const amount = Number(
    p.total_price ?? p.subtotal_price ?? items.reduce((s, i) => s + i.price * i.qty, 0),
  );
  const abandoned = Boolean(p.abandoned_checkout_url);
  const currency = String(p.presentment_currency ?? p.currency ?? "INR").slice(0, 3).toUpperCase();
  const userId = String(
    p.customer?.id ?? p.customer?.email ?? p.email ?? p.phone ?? p.cart_token ?? p.id ?? "anonymous",
  );
  const orderCount = Number(p.customer?.orders_count ?? 0);
  const event: CartEvent = {
    id: newEventId("shopify"),
    type: abandoned ? "checkout_abandoned" : "add_to_cart",
    occurredAt: p.updated_at ?? p.created_at ?? new Date().toISOString(),
    source: "shopify",
    cart: {
      userId,
      sessionId: p.cart_token ?? p.token ? String(p.cart_token ?? p.token) : undefined,
      amount,
      currency,
      orderCount,
      items: items.length ? items : [{ sku: "empty", qty: 1, price: amount }],
      metadata: {
        shopifyId: String(p.id ?? ""),
        ...(abandoned && p.abandoned_checkout_url
          ? { abandonedCheckoutUrl: p.abandoned_checkout_url }
          : {}),
      },
    },
  };
  return {
    event,
    meta: {
      shopifyId: p.id,
      abandoned,
      cartToken: p.cart_token ?? (p.token ? String(p.token) : undefined),
    },
  };
}

/** Normalize Shopify cart/checkout webhooks into Munafa CartEvent. */
export const shopifyAdapter: IntegrationAdapter = {
  id: "shopify",
  normalize(payload: unknown): CartEvent {
    return normalizeShopifyPayload(payload).event;
  },
};

/** Example inbound Shopify checkout webhook body (for docs / fixtures). */
export const shopifyCheckoutWebhookExample: ShopifyWebhookPayload = {
  id: 9876543210,
  token: "abcd1234",
  email: "ria@example.com",
  currency: "INR",
  total_price: "1899.00",
  subtotal_price: "1899.00",
  abandoned_checkout_url: "https://shop.example.com/checkouts/cn/abcd1234",
  cart_token: "cart_abc",
  created_at: "2026-08-04T10:00:00Z",
  updated_at: "2026-08-04T10:05:00Z",
  customer: {
    id: 555001,
    email: "ria@example.com",
    orders_count: 3,
    tags: "repeat",
  },
  line_items: [
    {
      id: 1,
      sku: "TEE-01",
      title: "Organic Tee",
      quantity: 1,
      price: "1299.00",
      variant_id: 1001,
      product_id: 2001,
      vendor: "Munafa Demo",
    },
    {
      id: 2,
      sku: "SOCK-02",
      title: "Merino Socks",
      quantity: 1,
      price: "600.00",
      variant_id: 1002,
      product_id: 2002,
      vendor: "Munafa Demo",
    },
  ],
};
