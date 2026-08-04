import { existsSync } from "node:fs";

export async function doctor() {
  const checks: Array<[string, boolean | string]> = [
    ["munafa.config.json", existsSync("munafa.config.json")],
    ["agent.mjs", existsSync("agent.mjs")],
    ["MUNAFA_DEMO", process.env.MUNAFA_DEMO === "1" ? "on" : "off (set MUNAFA_DEMO=1 for keyless)"],
    ["MUNAFA_LLM_API_KEY", Boolean(process.env.MUNAFA_LLM_API_KEY)],
    ["MUNAFA_API_KEY", Boolean(process.env.MUNAFA_API_KEY)],
  ];

  for (const [name, ok] of checks) {
    if (typeof ok === "string") console.log(`· ${name}: ${ok}`);
    else console.log(`${ok ? "✓" : "✗"} ${name}`);
  }

  const base = process.env.MUNAFA_AGENT_URL ?? "http://localhost:8787";
  try {
    const res = await fetch(`${base}/health`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = (await res.json()) as { ok?: boolean; mode?: string };
    console.log(`✓ agent ${base}/health mode=${body.mode ?? "?"}`);
  } catch {
    console.log(`✗ agent not reachable at ${base} (run: pnpm --filter @munafa/agent dev)`);
  }

  try {
    const res = await fetch(`${base}/v1/demo`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = (await res.json()) as { decision?: { offer?: { code?: string } | null } };
    const code = body.decision?.offer?.code;
    console.log(code ? `✓ demo coupon ${code}` : `· demo ran (no offer — check traces)`);
  } catch {
    console.log(`· demo endpoint skipped (agent offline)`);
  }
}
