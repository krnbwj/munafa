import { describe, it, expect } from "vitest";
import { shopifyAdapter } from "./webhook.js";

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
  });
});
