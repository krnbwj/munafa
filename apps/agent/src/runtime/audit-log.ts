export interface AuditEntry {
  id: string;
  at: string;
  kind: "pipeline" | "demo" | "skip" | "error";
  userId?: string;
  eventId?: string;
  offerCode?: string | null;
  skipped?: boolean;
  skipReason?: string;
  mode?: string;
  traces: string[];
  notifications?: Array<{ channel: string; ok: boolean }>;
}

export class AuditLog {
  private entries: AuditEntry[] = [];
  private seq = 0;

  append(partial: Omit<AuditEntry, "id" | "at"> & { at?: string }): AuditEntry {
    const entry: AuditEntry = {
      id: `audit_${++this.seq}_${Date.now().toString(36)}`,
      at: partial.at ?? new Date().toISOString(),
      kind: partial.kind,
      userId: partial.userId,
      eventId: partial.eventId,
      offerCode: partial.offerCode,
      skipped: partial.skipped,
      skipReason: partial.skipReason,
      mode: partial.mode,
      traces: partial.traces,
      notifications: partial.notifications,
    };
    this.entries.push(entry);
    if (this.entries.length > 1000) this.entries.shift();
    return entry;
  }

  list(limit = 50): AuditEntry[] {
    return this.entries.slice(-limit).reverse();
  }

  clear() {
    this.entries = [];
  }
}

export function createAuditLog() {
  return new AuditLog();
}
