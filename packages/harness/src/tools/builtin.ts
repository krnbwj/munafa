import type { ToolRegistry } from "./registry.js";
import { scoreDiscount, type CartSnapshot } from "@munafa/core";
import { estimateMargin } from "./estimate-margin.js";
import { couponCollision } from "./coupon-collision.js";
import { lookup_customer } from "./lookup-customer.js";
import { check_inventory } from "./check-inventory.js";
import { fraud_signal } from "./fraud-signal.js";
import { channel_preference } from "./channel-preference.js";
import { timezone_now } from "./timezone-now.js";
import { segment_tag } from "./segment-tag.js";

export function registerBuiltinTools(registry: ToolRegistry) {
  registry.register("score_cart", (input) => {
    const { cart, regretRisk, marginHeadroom, loyaltyBoost } = input as {
      cart: CartSnapshot;
      regretRisk?: number;
      marginHeadroom?: number;
      loyaltyBoost?: number;
    };
    return scoreDiscount({
      cart,
      regretRisk: regretRisk ?? 0.5,
      marginHeadroom: marginHeadroom ?? 0.5,
      loyaltyBoost: loyaltyBoost ?? 0,
    });
  });

  registry.register("estimate_margin", (input) =>
    estimateMargin(input as Parameters<typeof estimateMargin>[0]),
  );

  registry.register("coupon_collision", (input) =>
    couponCollision(input as Parameters<typeof couponCollision>[0]),
  );

  registry.register("lookup_customer", (input) => lookup_customer(input as Record<string, unknown>));
  registry.register("check_inventory", (input) => check_inventory(input as Record<string, unknown>));
  registry.register("fraud_signal", (input) => fraud_signal(input as Record<string, unknown>));
  registry.register("channel_preference", (input) =>
    channel_preference(input as Record<string, unknown>),
  );
  registry.register("timezone_now", (input) => timezone_now(input as Record<string, unknown>));
  registry.register("segment_tag", (input) => segment_tag(input as Record<string, unknown>));
  registry.register("now_iso", () => new Date().toISOString());
}

export { estimateMargin } from "./estimate-margin.js";
export { couponCollision, resetCouponCollisionStore } from "./coupon-collision.js";
export { fraudSignal } from "./fraud-signal.js";
export { checkInventory } from "./check-inventory.js";
export { lookupCustomer } from "./lookup-customer.js";
export { channelPreference } from "./channel-preference.js";
export { timezoneNow } from "./timezone-now.js";
export { segmentTag } from "./segment-tag.js";