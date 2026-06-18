import { readFileSync } from "node:fs";
import { SkillManifestSchema, type SkillManifest } from "./types.js";

export function loadManifest(path: string): SkillManifest {
  const raw = JSON.parse(readFileSync(path, "utf8"));
  return SkillManifestSchema.parse(raw);
}
