import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { defaultConfig } from "@munafa/config";

export function initProject(dir: string) {
  const root = join(process.cwd(), dir);
  if (existsSync(root)) {
    console.error(`Directory already exists: ${dir}`);
    process.exit(1);
  }
  mkdirSync(join(root, "skills"), { recursive: true });
  mkdirSync(join(root, "workflows"), { recursive: true });

  const cfg = defaultConfig();
  cfg.dryRun = true;
  writeFileSync(join(root, "munafa.config.json"), JSON.stringify(cfg, null, 2));
  writeFileSync(
    join(root, "package.json"),
    JSON.stringify(
      {
        name: dir,
        private: true,
        type: "module",
        scripts: {
          agent: "MUNAFA_DEMO=1 node ./agent.mjs",
          demo: "curl -s http://localhost:8787/v1/demo | jq .",
        },
        dependencies: {
          "@munafa/sdk": "workspace:*",
          "@munafa/harness": "workspace:*",
          "@munafa/core": "workspace:*",
          "@munafa/config": "workspace:*",
          "@munafa/agent": "workspace:*",
        },
      },
      null,
      2,
    ),
  );
  writeFileSync(
    join(root, ".env.example"),
    [
      "MUNAFA_DEMO=1",
      "MUNAFA_DRY_RUN=1",
      "PORT=8787",
      "# MUNAFA_LLM_API_KEY=",
      "# MUNAFA_REMORSE_MS=0",
      "",
    ].join("\n"),
  );
  writeFileSync(
    join(root, "README.md"),
    `# ${dir}

Scaffolded with \`create-munafa\`.

## Quickstart (no API keys)

\`\`\`bash
pnpm install   # or npm i from the munafa monorepo workspace
pnpm agent     # starts agent on :8787 in demo mode
curl -s http://localhost:8787/v1/demo | jq .
\`\`\`

You should see a personalized discount decision + mock WhatsApp/SMS notify in the response traces.

## Wire a storefront

\`\`\`js
import { Munafa } from "@munafa/sdk";
const munafa = new Munafa({ baseUrl: "http://localhost:8787", apiKey: "demo" });
await munafa.trackCart({ userId: "u_1", amount: 1999, currency: "INR", items: [] });
\`\`\`

See the monorepo docs: \`docs/MUNAFA_HARNESS_PLAN.md\`.
`,
  );
  writeFileSync(
    join(root, "agent.mjs"),
    `/**
 * Munafa demo agent — fires personalized coupons from cart events.
 * Run: MUNAFA_DEMO=1 node ./agent.mjs
 *
 * Inside the monorepo this imports the workspace agent entry.
 * Outside, depend on @munafa/agent once published, or run apps/agent directly.
 */
process.env.MUNAFA_DEMO ??= "1";
process.env.MUNAFA_DRY_RUN ??= "1";

async function main() {
  try {
    const mod = await import("@munafa/agent");
    if (typeof mod.startAgentServer === "function") {
      mod.startAgentServer(Number(process.env.PORT ?? 8787));
      return;
    }
  } catch {
    // fall through
  }

  // Monorepo relative fallback
  try {
    const { startAgentServer } = await import("../../apps/agent/src/index.ts");
    startAgentServer(Number(process.env.PORT ?? 8787));
    return;
  } catch (err) {
    console.error("Could not start Munafa agent:", err);
    console.error("From the munafa monorepo root, run: pnpm --filter @munafa/agent dev");
    process.exit(1);
  }
}

main();
`,
  );
  console.log(`Created Munafa project in ./${dir}`);
  console.log(`  cd ${dir} && pnpm agent`);
  console.log(`  curl -s http://localhost:8787/v1/demo`);
}
