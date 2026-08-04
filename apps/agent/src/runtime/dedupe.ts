/** Event / session dedupe for the agent ingest path. */
export class DedupeStore {
  private seen = new Map<string, number>();

  /** Returns true if this key was already seen within TTL (should skip). */
  isDuplicate(key: string, ttlMs = 5 * 60_000, now = Date.now()): boolean {
    this.gc(now);
    const prev = this.seen.get(key);
    if (prev != null && now - prev < ttlMs) return true;
    this.seen.set(key, now);
    return false;
  }

  private gc(now: number) {
    if (this.seen.size < 5000) return;
    for (const [k, t] of this.seen) {
      if (now - t > 60 * 60_000) this.seen.delete(k);
    }
  }

  size() {
    return this.seen.size;
  }
}

export function createDedupeStore() {
  return new DedupeStore();
}
