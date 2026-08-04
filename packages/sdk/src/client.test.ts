import { describe, it, expect, vi } from "vitest";
import { Munafa } from "./client.js";
import { MunafaError, isMunafaError } from "./errors.js";

describe("Munafa client", () => {
  it("posts cart events", async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      json: async () => ({ event: { id: "e" }, offer: null }),
      text: async () => "",
    })) as unknown as typeof fetch;

    const client = new Munafa({ apiKey: "test", fetchImpl, retries: 1 });
    const res = await client.trackCartEvent({
      userId: "u",
      amount: 500,
      currency: "INR",
      items: [{ sku: "x", qty: 1, price: 500 }],
    });
    expect(res.event.id).toBe("e");
    expect(fetchImpl).toHaveBeenCalled();
  });

  it("throws MunafaError on API failure", async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: false,
      status: 401,
      json: async () => ({}),
      text: async () => "unauthorized",
    })) as unknown as typeof fetch;

    const client = new Munafa({ apiKey: "bad", fetchImpl, retries: 1 });
    await expect(
      client.trackCartEvent({
        userId: "u",
        amount: 100,
        currency: "INR",
        items: [{ sku: "x", qty: 1, price: 100 }],
      }),
    ).rejects.toBeInstanceOf(MunafaError);

    try {
      await client.trackCartEvent({
        userId: "u",
        amount: 100,
        currency: "INR",
        items: [{ sku: "x", qty: 1, price: 100 }],
      });
    } catch (err) {
      expect(isMunafaError(err)).toBe(true);
      if (isMunafaError(err)) {
        expect(err.code).toBe("unauthorized");
        expect(err.status).toBe(401);
      }
    }
  });

  it("requires apiKey", () => {
    expect(() => new Munafa({ apiKey: "" })).toThrow(MunafaError);
  });
});
