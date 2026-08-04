import { describe, it, expect } from "vitest";
import { createDiscountMandate, verifyDiscountMandate, hashUserRef } from "./create.js";

describe("createDiscountMandate", () => {
  it("signs and verifies a mandate", () => {
    const m = createDiscountMandate({
      cartId: "cart_1",
      userRef: "cust_42",
      pct: 12,
      currency: "INR",
      code: "MUNA8F2A",
      expiresAt: "2026-08-04T12:00:00.000Z",
      reasonTrace: ["score:clamped=12", "fraud:risk=0.1"],
      signingSecret: "test-secret",
    });
    expect(m.mandate_format).toBe("ap2-compatible");
    expect(m.user_ref).toMatch(/^u_/);
    expect(m.signature).toHaveLength(64);
    expect(verifyDiscountMandate(m, "test-secret")).toBe(true);
    expect(verifyDiscountMandate(m, "wrong")).toBe(false);
  });

  it("hashes raw user ids", () => {
    expect(hashUserRef("cust_42")).toHaveLength(24);
    expect(hashUserRef("cust_42")).toBe(hashUserRef("cust_42"));
  });
});
