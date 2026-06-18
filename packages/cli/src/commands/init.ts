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
  writeFileSync(join(root, "munafa.config.json"), JSON.stringify(defaultConfig(), null, 2));
  writeFileSync(
    join(root, "package.json"),
    JSON.stringify(
      {
        name: dir,
        private: true,
        type: "module",
        scripts: { agent: "node ./agent.mjs" },
        dependencies: { "@munafa/sdk": "^0.1.0", "@munafa/harness": "^0.1.0" },
      },
      null,
      2,
    ),
  );
  writeFileSync(
    join(root, "README.md"),
    `# ${dir}\n\nScaffolded with create-munafa.\n\n1. Set MUNAFA_LLM_API_KEY\n2. Edit munafa.config.json\n3. pnpm agent\n`,
  );
  writeFileSync(
    join(root, "agent.mjs"),
    `console.log("Munafa agent placeholder — wire @munafa/harness here");\n`,
  );
  console.log(`Created Munafa project in ./${dir}`);
}
