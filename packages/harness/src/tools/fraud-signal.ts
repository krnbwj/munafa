export async function fraud_signal(input: Record<string, unknown>) {
  return { tool: "fraud-signal", ok: true, echo: input };
}
