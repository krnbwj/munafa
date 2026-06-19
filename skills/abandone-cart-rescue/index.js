/** @typedef {import('@munafa/skills-runtime').SkillContext} SkillContext */
export function run(ctx) {
  const patch = { regretRisk: 0.85, preferredChannel: "sms" };
  return { memoryPatch: patch, traces: ["abandon-cart-rescue:escalate"] };
}
