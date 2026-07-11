export async function channel_preference(input: Record<string, unknown>) {
  return { tool: "channel-preference", ok: true, echo: input };
}
