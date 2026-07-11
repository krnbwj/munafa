export async function segment_tag(input: Record<string, unknown>) {
  return { tool: "segment-tag", ok: true, echo: input };
}
