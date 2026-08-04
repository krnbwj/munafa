/** Current time in a merchant timezone — used for quiet-hours checks. */
export function timezoneNow(input: { timezone?: string; quietHours?: { start: number; end: number } }): {
  iso: string;
  timezone: string;
  hourLocal: number;
  inQuietHours: boolean;
} {
  const timezone = input.timezone ?? "Asia/Kolkata";
  const now = new Date();
  let hourLocal: number;
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour: "numeric",
      hour12: false,
    }).formatToParts(now);
    hourLocal = Number(parts.find((p) => p.type === "hour")?.value ?? now.getUTCHours());
  } catch {
    hourLocal = now.getUTCHours();
  }

  const quiet = input.quietHours ?? { start: 22, end: 8 };
  let inQuietHours = false;
  if (quiet.start > quiet.end) {
    inQuietHours = hourLocal >= quiet.start || hourLocal < quiet.end;
  } else {
    inQuietHours = hourLocal >= quiet.start && hourLocal < quiet.end;
  }

  return { iso: now.toISOString(), timezone, hourLocal, inQuietHours };
}

export async function timezone_now(input: Record<string, unknown>) {
  return timezoneNow({
    timezone: input.timezone != null ? String(input.timezone) : undefined,
    quietHours: input.quietHours as { start: number; end: number } | undefined,
  });
}
