import { describe, it, expect } from "vitest";
import { runAgentLoop } from "./loop.js";
import type { MunafaAgent } from "./types.js";
import type { CartEvent } from "@munafa/core";

describe("runAgentLoop", () => {
  it("stops when done", async () => {
    const agent: MunafaAgent = {
      name: "t",
      async handle() {
        return { toolCalls: [], done: true };
      },
    };
    const event = {
      id: "1",
      type: "add_to_cart",
      occurredAt: new Date().toISOString(),
      source: "sdk",
      cart: { userId: "u", amount: 1, currency: "INR", items: [{ sku: "a", qty: 1, price: 1 }] },
    } as CartEvent;
    const res = await runAgentLoop(agent, { event, memory: {}, traces: [] });
    expect(res.done).toBe(true);
  });
});
