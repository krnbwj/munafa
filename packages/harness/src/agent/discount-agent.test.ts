import { describe, it, expect, beforeEach } from "vitest";
import { createDiscountAgent } from "./discount-agent.js";
import { defaultConfig } from "@munafa/config";
import { createMockProvider } from "@munafa/llm";
import type { CartEvent } from "@munafa/core";
import { resetCouponCollisionStore } from "../tools/coupon-collision.js";

function sampleEvent(amount = 1899): CartEvent {
  return {
    id: "evt_test",
    type: "add_to_cart",
    occurredAt: new Date().toISOString(),
    source: "sdk",
    cart: {
      userId: "u1",
      amount,
      currency: "INR",
      orderCount: 0,
      channelHint: "whatsapp",
      items: [{ sku: "TEE-01", qty: 1, price: amount }],
    },
  };
}

describe("createDiscountAgent", () => {
  beforeEach(() => resetCouponCollisionStore());

  it("mints an offer with tool traces (heuristic)", async () => {
    const agent = createDiscountAgent(defaultConfig(), { heuristicOnly: true });
    const traces: string[] = [];
    const res = await agent.handle({
      event: sampleEvent(),
      memory: { regretRisk: 0.7 },
      traces,
    });
    expect(res.done).toBe(true);
    expect(res.decision?.offer?.percent).toBeGreaterThan(0);
    expect(res.toolCalls.some((t) => t.name === "estimate_margin")).toBe(true);
    expect(res.toolCalls.some((t) => t.name === "score_cart")).toBe(true);
    expect(traces.some((t) => t.startsWith("tool:estimate_margin"))).toBe(true);
  });

  it("polishes with mock LLM when provided", async () => {
    const agent = createDiscountAgent(defaultConfig(), {
      llm: createMockProvider({ percent: 12, reason: "Demo polish" }),
    });
    const traces: string[] = [];
    const res = await agent.handle({
      event: sampleEvent(2200),
      memory: { regretRisk: 0.6, marginHeadroom: 0.6 },
      traces,
    });
    expect(res.decision?.offer?.skillId).toBe("llm-polish");
    expect(res.decision?.offer?.reason).toContain("Demo");
    expect(traces.some((t) => t.startsWith("llm:provider=mock"))).toBe(true);
  });
});
