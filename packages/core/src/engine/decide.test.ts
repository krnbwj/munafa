import { describe, it, expect } from "vitest";
import { decideDiscount } from "./decide.js";
import type { CartEvent } from "../types/events.js";

const baseEvent = (type: CartEvent["type"] = "add_to_cart"): CartEvent => ({
  id: "evt_1",
  type,
  occurredAt: new Date().toISOString(),
  source: "sdk",
  cart: {
    userId: "u1",
    amount: 2000,
    currency: "INR",
    items: [{ sku: "A", qty: 1, price: 2000 }],
  },
});

describe("decideDiscount", () => {
  it("skips purchase_completed", () => {
    const d = decideDiscount({
      event: baseEvent("purchase_completed"),
      bounds: { minPercent: 5, maxPercent: 20 },
      currency: "INR",
    });
    expect(d.skipped).toBe(true);
  });

  it("returns offer within bounds", () => {
    const d = decideDiscount({
      event: baseEvent(),
      bounds: { minPercent: 5, maxPercent: 15 },
      currency: "INR",
      regretRisk: 0.8,
      signingSecret: "test",
    });
    expect(d.offer).toBeTruthy();
    expect(d.offer!.percent).toBeGreaterThanOrEqual(5);
    expect(d.offer!.percent).toBeLessThanOrEqual(15);
    expect(d.mandate).toBeTruthy();
    expect(d.mandate!.pct).toBe(d.offer!.percent);
    expect(d.mandate!.signature).toHaveLength(64);
  });
});
