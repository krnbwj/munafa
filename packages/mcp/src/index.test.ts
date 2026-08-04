import { describe, it, expect } from "vitest";
import { getDiscountMandate, MCP_TOOL_NAME, demoManifest } from "./index.js";

describe("getDiscountMandate", () => {
  it("returns a signed mandate within engine bounds", () => {
    const r = getDiscountMandate({
      cart_id: "cart_mcp_1",
      user_ref: "shopper_9",
      item_amount: 1899,
      currency: "INR",
    });
    expect(r.skipped).toBe(false);
    expect(r.mandate).toBeTruthy();
    expect(r.mandate!.pct).toBeGreaterThanOrEqual(5);
    expect(r.mandate!.pct).toBeLessThanOrEqual(25);
    expect(r.mandate!.mandate_format).toBe("ap2-compatible");
    expect(r.offer_code).toBeTruthy();
  });

  it("exposes tool name and demo manifest", () => {
    expect(MCP_TOOL_NAME).toBe("get_discount_mandate");
    const m = demoManifest("http://localhost:8787");
    expect(m.offer_endpoint).toContain("/v1/offer");
    expect(m.merchant_id).toBe("demo");
  });
});
