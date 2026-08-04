/**
 * Resolve preferred notify channel from cart hint, memory, and enabled channels.
 */
export function channelPreference(input: {
  hint?: string | null;
  memoryChannel?: string | null;
  enabled?: Array<"sms" | "whatsapp" | "push" | "in_app">;
}): {
  channel: "sms" | "whatsapp" | "push" | "in_app";
  reason: string;
} {
  const enabled = input.enabled?.length
    ? input.enabled
    : (["whatsapp", "sms", "push", "in_app"] as const);
  const priority = ["whatsapp", "sms", "push", "in_app"] as const;

  const candidates = [input.memoryChannel, input.hint, ...priority].filter(Boolean) as string[];
  for (const c of candidates) {
    if ((enabled as readonly string[]).includes(c)) {
      return {
        channel: c as "sms" | "whatsapp" | "push" | "in_app",
        reason: c === input.memoryChannel ? "memory" : c === input.hint ? "cart_hint" : "default_priority",
      };
    }
  }
  return { channel: "in_app", reason: "fallback" };
}

/** @deprecated registry wrapper */
export async function channel_preference(input: Record<string, unknown>) {
  return channelPreference({
    hint: input.hint != null ? String(input.hint) : null,
    memoryChannel: input.memoryChannel != null ? String(input.memoryChannel) : null,
    enabled: input.enabled as Array<"sms" | "whatsapp" | "push" | "in_app"> | undefined,
  });
}
