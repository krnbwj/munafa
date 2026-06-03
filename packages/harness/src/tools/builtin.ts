import type { ToolRegistry } from "./registry.js";
import { scoreDiscount, type CartSnapshot } from "@munafa/core";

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

  registry.register("now_iso", () => new Date().toISOString());
}
