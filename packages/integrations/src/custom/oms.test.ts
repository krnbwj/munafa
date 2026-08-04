import { describe, it, expect } from "vitest";
import {
  customOmsAdapter,
  normalizeCustomOmsPayload,
  customOmsRequestExample,
} from "./oms.js";

describe("customOmsAdapter", () => {
  it("accepts nested OMS shape", () => {
    const { event, acceptedShape } = normalizeCustomOmsPayload(customOmsRequestExample);
    expect(acceptedShape).toBe("oms");
    expect(event.source).toBe("oms");
    expect(event.cart.userId).toBe("cust_42");
    expect(event.cart.amount).toBe(1899);
    expect(event.cart.channelHint).toBe("whatsapp");
    expect(event.cart.items).toHaveLength(2);
  });

  it("accepts flat fallback", () => {
    const evt = customOmsAdapter.normalize({
      userId: "u1",
      amount: 500,
      currency: "INR",
      items: [{ sku: "X", qty: 1, price: 500 }],
    });
    expect(evt.cart.userId).toBe("u1");
    expect(evt.cart.amount).toBe(500);
  });

  it("accepts munafa-native CartEvent", () => {
    const { acceptedShape } = normalizeCustomOmsPayload({
      id: "evt_1",
      type: "add_to_cart",
      occurredAt: new Date().toISOString(),
      source: "oms",
      cart: {
        userId: "native",
        amount: 100,
        currency: "INR",
        items: [{ sku: "A", qty: 1, price: 100 }],
      },
    });
    expect(acceptedShape).toBe("munafa");
  });
});
