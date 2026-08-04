import { describe, it, expect } from "vitest";
import { createHmac } from "node:crypto";
import {
  shopifyAdapter,
  normalizeShopifyPayload,
  verifyShopifyWebhookHmac,
  shopifyCheckoutWebhookExample,
} from "./webhook.js";

describe("shopifyAdapter", () => {
  it("normalizes checkout", () => {
    const evt = shopifyAdapter.normalize({
      id: 1,
      customer: { id: 99 },
      currency: "INR",
      total_price: "999.00",
      line_items: [{ sku: "A", quantity: 1, price: "999.00" }],
    });
    expect(evt.source).toBe("shopify");
    expect(evt.cart.userId).toBe("99");
    expect(evt.cart.amount).toBe(999);
  });

  it("marks abandoned checkouts", () => {
    const { event, meta } = normalizeShopifyPayload(shopifyCheckoutWebhookExample);
    expect(event.type).toBe("checkout_abandoned");
    expect(meta.abandoned).toBe(true);
    expect(event.cart.orderCount).toBe(3);
    expect(event.cart.items).toHaveLength(2);
  });

  it("verifies webhook HMAC", () => {
    const body = JSON.stringify(shopifyCheckoutWebhookExample);
    const secret = "shpss_test_secret";
    const hmac = createHmac("sha256", secret).update(body).digest("base64");
    expect(verifyShopifyWebhookHmac(body, hmac, secret)).toBe(true);
    expect(verifyShopifyWebhookHmac(body, "bad", secret)).toBe(false);
  });
});
