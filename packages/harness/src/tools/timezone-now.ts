export async function timezone_now(input: Record<string, unknown>) {
  return { tool: "timezone-now", ok: true, echo: input };
}
