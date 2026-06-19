/** @typedef {import('@munafa/skills-runtime').SkillContext} SkillContext */
export function run(ctx) {
  const amount = ctx.event.cart.amount;
  const items = ctx.event.cart.items.reduce((n, i) => n + i.qty, 0);
  const regretRisk = Math.min(0.95, 0.35 + (amount > 1500 ? 0.25 : 0.1) + items * 0.05);
  return { memoryPatch: { regretRisk }, traces: ["remorse-guard:scored"] };
}
