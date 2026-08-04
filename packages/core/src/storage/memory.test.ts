import { describe, it, expect, beforeEach } from "vitest";
import { MemoryStore } from "./memory.js";
import type { DiscountOffer } from "../types/discount.js";

describe("MemoryStore", () => {
  let store: MemoryStore;
  beforeEach(() => {
    store = new MemoryStore();
  });

  it("suppresses session re-fire within TTL", () => {
    store.markSessionOffered("u1:s1", 1000);
    expect(store.shouldSuppressOffer("u1:s1", 5000, 2000)).toBe(true);
    expect(store.shouldSuppressOffer("u1:s1", 5000, 7000)).toBe(false);
    expect(store.shouldSuppressOffer("u1:other", 5000, 2000)).toBe(false);
  });

  it("lists offers per user", () => {
    const offer: DiscountOffer = {
      code: "MUNAFA10",
      percent: 10,
      currency: "INR",
      expiresAt: new Date().toISOString(),
      reason: "test",
      channel: "whatsapp",
      userId: "u1",
    };
    store.saveOffer(offer);
    expect(store.listOffers("u1")).toHaveLength(1);
    expect(store.listRecentOffers(10)[0]?.code).toBe("MUNAFA10");
  });
});
