/** @typedef {import('@munafa/skills-runtime').SkillContext} SkillContext */
export function run(ctx) {
  if (ctx.event.source !== "shopify") return { traces: ["shopify-cart:skip"] };
  return {
    memoryPatch: { storefront: "shopify", channelHint: ctx.event.cart.channelHint ?? "in_app" },
    traces: ["shopify-cart:enrich"],
  };
}
