import { describe, it, expect, beforeEach } from "vitest";
import { estimateMargin } from "./estimate-margin.js";
import { couponCollision, resetCouponCollisionStore } from "./coupon-collision.js";
import { fraudSignal } from "./fraud-signal.js";
import { checkInventory } from "./check-inventory.js";
import { ToolRegistry } from "./registry.js";
import { registerBuiltinTools } from "./builtin.js";

describe("estimateMargin", () => {
  it("returns headroom between 0 and 1", () => {
    const r = estimateMargin({ cartAmount: 2000, cogsRatio: 0.4 });
    expect(r.headroom).toBeGreaterThanOrEqual(0);
    expect(r.headroom).toBeLessThanOrEqual(1);
    expect(r.estimatedCogs).toBe(800);
  });

  it("flags unsafe high discounts", () => {
    const r = estimateMargin({ cartAmount: 1000, cogsRatio: 0.6, proposedPercent: 40, targetMargin: 0.25 });
    expect(r.safe).toBe(false);
  });
});

describe("couponCollision", () => {
  beforeEach(() => resetCouponCollisionStore());

  it("reserves unique codes", () => {
    expect(couponCollision({ code: "SAVE10" }).collision).toBe(false);
    expect(couponCollision({ code: "SAVE10" }).collision).toBe(true);
  });
});

describe("fraudSignal", () => {
  it("raises risk for event bursts", () => {
    const r = fraudSignal({ userId: "u", cartAmount: 500, recentEventCount: 12 });
    expect(r.flags).toContain("event_burst");
    expect(r.risk).toBeGreaterThan(0.3);
  });

  it("blocks stacked high-risk signals", () => {
    const r = fraudSignal({
      userId: "anonymous",
      cartAmount: 60_000,
      itemCount: 25,
      orderCount: 0,
      recentEventCount: 10,
    });
    expect(r.block).toBe(true);
  });

  it("flags session velocity and coupon redemption anomalies", () => {
    const velocity = fraudSignal({ userId: "u", sessionVelocity: 6 });
    expect(velocity.flags).toContain("session_velocity");

    const redeem = fraudSignal({
      userId: "u",
      couponRedemptionCount: 12,
      couponRedemptionTarget: 1,
    });
    expect(redeem.flags).toContain("coupon_redemption_anomaly");
    expect(redeem.block).toBe(true);
  });

  it("flags account churn proxies", () => {
    const r = fraudSignal({ userId: "u_new", accountChurnCount: 4, orderCount: 0 });
    expect(r.flags).toContain("account_churn");
  });
});

describe("checkInventory", () => {
  it("reports unavailable SKUs", () => {
    const r = checkInventory({ skus: ["A", "B"], stock: { A: 0, B: 3 } });
    expect(r.ok).toBe(false);
    expect(r.unavailable).toEqual(["A"]);
  });
});

describe("registerBuiltinTools", () => {
  it("registers core commerce tools", () => {
    const reg = new ToolRegistry();
    registerBuiltinTools(reg);
    expect(reg.list()).toEqual(
      expect.arrayContaining([
        "score_cart",
        "estimate_margin",
        "coupon_collision",
        "fraud_signal",
        "lookup_customer",
        "channel_preference",
        "check_inventory",
      ]),
    );
  });
});

describe("lookupCustomer / channelPreference", () => {
  it("tiers by order count", async () => {
    const { lookupCustomer } = await import("./lookup-customer.js");
    expect(lookupCustomer({ userId: "u", orderCount: 12 }).tier).toBe("vip");
    expect(lookupCustomer({ userId: "u", orderCount: 0 }).tier).toBe("new");
  });

  it("picks channel from hint", async () => {
    const { channelPreference } = await import("./channel-preference.js");
    expect(channelPreference({ hint: "sms" }).channel).toBe("sms");
  });
});
