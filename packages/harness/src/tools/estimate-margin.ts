export async function estimate_margin(input: Record<string, unknown>) {
  return { tool: "estimate-margin", ok: true, echo: input };
}
