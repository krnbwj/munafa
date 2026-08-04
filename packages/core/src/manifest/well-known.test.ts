import { describe, it, expect } from "vitest";
import { buildMunafaManifest } from "./well-known.js";

describe("buildMunafaManifest", () => {
  it("builds a discoverable offer manifest", () => {
    const m = buildMunafaManifest({
      merchantId: "acme-d2c",
      brandId: "acme-in",
      offerEndpoint: "https://acme.com/munafa/v1/offer",
      maxDiscountPct: 25,
      currency: "INR",
    });
    expect(m.munafa_version).toBe("0.1");
    expect(m.mandate_format).toBe("ap2-compatible");
    expect(m.supported_channels).toContain("agent");
    expect(m.max_discount_pct).toBe(25);
    expect(m.brand_id).toBe("acme-in");
  });
});
