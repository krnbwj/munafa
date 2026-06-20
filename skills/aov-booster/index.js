/** @typedef {import('@munafa/skills-runtime').SkillContext} SkillContext */
export function run(ctx) {
  const amount = ctx.event.cart.amount;
  const nearThreshold = amount > 800 && amount < 999;
  return {
    memoryPatch: { aovNudge: nearThreshold, loyaltyBoost: nearThreshold ? 1 : 0 },
    traces: [nearThreshold ? "aov-booster:nudge" : "aov-booster:skip"],
  };
}
