import { existsSync } from "node:fs";

export function doctor() {
  const checks = [
    ["munafa.config.json", existsSync("munafa.config.json")],
    ["MUNAFA_LLM_API_KEY", Boolean(process.env.MUNAFA_LLM_API_KEY)],
    ["MUNAFA_API_KEY", Boolean(process.env.MUNAFA_API_KEY)],
  ] as const;
  for (const [name, ok] of checks) {
    console.log(`${ok ? "✓" : "✗"} ${name}`);
  }
}
