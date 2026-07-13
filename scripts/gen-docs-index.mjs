import { readdirSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, acc);
    else if (name.endsWith(".md")) acc.push(p);
  }
  return acc;
}

const files = walk("docs");
writeFileSync("docs/_generated-index.md", files.map((f) => `- ${f}`).join("\n") + "\n");
console.log("Indexed", files.length, "docs");
