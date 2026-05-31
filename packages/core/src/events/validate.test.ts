import { describe, it, expect } from "vitest";
import { parseCartEvent, isActionableEvent } from "./validate.js";

describe("parseCartEvent", () => {
  it("accepts valid payload", () => {
    const evt = parseCartEvent({
      id: "e1",
      type: "add_to_cart",
      occurredAt: "2026-06-01T10:00:00+05:30",
      source: "sdk",
      cart: {
        userId: "u",
        amount: 100,
        currency: "INR",
        items: [{ sku: "x", qty: 1, price: 100 }],
      },
    });
    expect(isActionableEvent(evt)).toBe(true);
  });
});
