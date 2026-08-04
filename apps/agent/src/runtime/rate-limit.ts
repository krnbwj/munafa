/** Simple sliding-window rate limit per user. */
export class RateLimiter {
  private hits = new Map<string, number[]>();

  /** Returns true if the call is allowed. */
  allow(key: string, limit = 30, windowMs = 60_000, now = Date.now()): boolean {
    const window = (this.hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (window.length >= limit) {
      this.hits.set(key, window);
      return false;
    }
    window.push(now);
    this.hits.set(key, window);
    return true;
  }
}

export function createRateLimiter() {
  return new RateLimiter();
}
