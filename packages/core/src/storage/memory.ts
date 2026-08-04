import type { CartEvent } from "../types/events.js";
import type { DiscountOffer } from "../types/discount.js";

export class MemoryStore {
  private events: CartEvent[] = [];
  private offers = new Map<string, DiscountOffer[]>();
  /** sessionId → last offer epoch ms */
  private sessionCooldown = new Map<string, number>();

  pushEvent(event: CartEvent) {
    this.events.push(event);
  }

  listEvents(userId?: string): CartEvent[] {
    return userId ? this.events.filter((e) => e.cart.userId === userId) : [...this.events];
  }

  saveOffer(offer: DiscountOffer) {
    const list = this.offers.get(offer.userId) ?? [];
    list.push(offer);
    this.offers.set(offer.userId, list);
  }

  listOffers(userId: string): DiscountOffer[] {
    return [...(this.offers.get(userId) ?? [])];
  }

  listRecentOffers(limit = 50): DiscountOffer[] {
    const all: DiscountOffer[] = [];
    for (const list of this.offers.values()) all.push(...list);
    return all.slice(-limit).reverse();
  }

  markSessionOffered(sessionKey: string, at = Date.now()) {
    this.sessionCooldown.set(sessionKey, at);
  }

  /**
   * Suppress re-fire for the same cart session within TTL.
   * sessionKey typically `${userId}:${sessionId ?? "default"}`.
   */
  shouldSuppressOffer(sessionKey: string, ttlMs: number, now = Date.now()): boolean {
    const last = this.sessionCooldown.get(sessionKey);
    if (last == null) return false;
    return now - last < ttlMs;
  }

  clear() {
    this.events = [];
    this.offers.clear();
    this.sessionCooldown.clear();
  }
}
