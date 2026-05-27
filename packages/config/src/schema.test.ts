import { describe, it, expect } from "vitest";
import { MunafaConfigSchema } from "./schema.js";
import { defaultConfig } from "./defaults.js";

describe("MunafaConfigSchema", () => {
  it("parses defaults", () => {
    const cfg = MunafaConfigSchema.parse(defaultConfig());
    expect(cfg.discount.minPercent).toBe(5);
    expect(cfg.channels).toContain("whatsapp");
  });

  it("rejects empty projectId", () => {
    expect(() => MunafaConfigSchema.parse({ ...defaultConfig(), projectId: "" })).toThrow();
  });
});
