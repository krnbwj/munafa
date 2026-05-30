import type { CartEvent } from "../types/events.js";
import type { DiscountOffer } from "../types/discount.js";

export class MemoryStore {
  private events: CartEvent[] = [];
  private offers = new Map<string, DiscountOffer[]>();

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

  clear() {
    this.events = [];
    this.offers.clear();
  }
}
