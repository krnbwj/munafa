import { describe, it, expect, vi } from "vitest";
import { Munafa } from "./client.js";

describe("Munafa client", () => {
  it("posts cart events", async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      json: async () => ({ event: { id: "e" }, offer: null }),
    })) as unknown as typeof fetch;

    const client = new Munafa({ apiKey: "test", fetchImpl });
    const res = await client.trackCartEvent({
      userId: "u",
      amount: 500,
      currency: "INR",
      items: [{ sku: "x", qty: 1, price: 500 }],
    });
    expect(res.event.id).toBe("e");
    expect(fetchImpl).toHaveBeenCalled();
  });
});
