/** @typedef {import('@munafa/skills-runtime').SkillContext} SkillContext */
export function run(ctx) {
  const amount = ctx.event.cart.amount;
  const marginHeadroom = amount > 3000 ? 0.35 : amount > 1000 ? 0.55 : 0.7;
  return { memoryPatch: { marginHeadroom }, traces: ["discount-optimizer:headroom"] };
}
