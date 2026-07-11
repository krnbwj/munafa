export async function check_inventory(input: Record<string, unknown>) {
  return { tool: "check-inventory", ok: true, echo: input };
}
