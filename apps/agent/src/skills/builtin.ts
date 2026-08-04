import type { MunafaSkill } from "@munafa/skills-runtime";

/** Builtin skills mirrored from skills/* so the agent works without dynamic imports. */
export const builtinSkills: MunafaSkill[] = [
  {
    manifest: {
      id: "remorse-guard",
      name: "Remorse Guard",
      version: "0.1.0",
      description: "Scores buyer's remorse risk from cart size and item density.",
      triggers: ["add_to_cart", "checkout_abandoned"],
    },
    run(ctx) {
      const amount = ctx.event.cart.amount;
      const items = ctx.event.cart.items.reduce((n, i) => n + i.qty, 0);
      const regretRisk = Math.min(0.95, 0.35 + (amount > 1500 ? 0.25 : 0.1) + items * 0.05);
      return { memoryPatch: { regretRisk }, traces: ["remorse-guard:scored"] };
    },
  },
  {
    manifest: {
      id: "discount-optimizer",
      name: "Discount Optimizer",
      version: "0.1.0",
      description: "Estimates margin headroom before deciding percent.",
      triggers: ["add_to_cart"],
    },
    run(ctx) {
      const amount = ctx.event.cart.amount;
      const marginHeadroom = amount > 3000 ? 0.35 : amount > 1000 ? 0.55 : 0.7;
      return { memoryPatch: { marginHeadroom }, traces: ["discount-optimizer:headroom"] };
    },
  },
  {
    manifest: {
      id: "loyalty-tier",
      name: "Loyalty Tier",
      version: "0.1.0",
      description: "Boosts discount for repeat / VIP shoppers.",
      triggers: ["add_to_cart"],
    },
    run(ctx) {
      const orders = ctx.event.cart.orderCount ?? 0;
      const loyaltyBoost = orders >= 10 ? 5 : orders >= 2 ? 2 : 0;
      return { memoryPatch: { loyaltyBoost }, traces: [`loyalty-tier:orders=${orders}`] };
    },
  },
  {
    manifest: {
      id: "aov-booster",
      name: "AOV Booster",
      version: "0.1.0",
      description: "Nudges carts near free-shipping / AOV thresholds.",
      triggers: ["add_to_cart"],
    },
    run(ctx) {
      const amount = ctx.event.cart.amount;
      const nearThreshold = amount > 800 && amount < 999;
      return {
        memoryPatch: { aovNudge: nearThreshold, loyaltyBoost: nearThreshold ? 1 : 0 },
        traces: [nearThreshold ? "aov-booster:nudge" : "aov-booster:skip"],
      };
    },
  },
  {
    manifest: {
      id: "abandone-cart-rescue",
      name: "Abandon Cart Rescue",
      version: "0.1.0",
      description: "Raises regret risk on abandoned checkouts.",
      triggers: ["checkout_abandoned"],
    },
    run(ctx) {
      const boost = ctx.event.type === "checkout_abandoned" ? 0.2 : 0;
      const regretRisk = Math.min(0.98, Number(ctx.memory.regretRisk ?? 0.55) + boost);
      return { memoryPatch: { regretRisk }, traces: ["abandone-cart-rescue:applied"] };
    },
  },
];

export function registerBuiltinSkills(
  registry: { register(skill: MunafaSkill): void },
  enabledIds?: string[],
) {
  for (const skill of builtinSkills) {
    if (!enabledIds || enabledIds.includes(skill.manifest.id)) {
      registry.register(skill);
    }
  }
}
