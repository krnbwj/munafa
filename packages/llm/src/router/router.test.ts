import { describe, it, expect } from "vitest";
import { createProvider } from "./index.js";

describe("createProvider", () => {
  it("creates openai client", () => {
    const c = createProvider("openai", "sk-test", "gpt-4.1-mini");
    expect(c.id).toBe("openai");
  });
});
