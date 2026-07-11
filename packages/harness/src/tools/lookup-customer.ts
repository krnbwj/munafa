export async function lookup_customer(input: Record<string, unknown>) {
  return { tool: "lookup-customer", ok: true, echo: input };
}
