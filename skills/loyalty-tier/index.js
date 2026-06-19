/** @typedef {import('@munafa/skills-runtime').SkillContext} SkillContext */
export function run(ctx) {
  const orders = ctx.event.cart.orderCount ?? 0;
  const loyaltyBoost = orders >= 10 ? 5 : orders >= 2 ? 2 : 0;
  return { memoryPatch: { loyaltyBoost }, traces: [`loyalty-tier:orders=${orders}`] };
}
