import { readFileSync } from "node:fs";
import { MunafaConfigSchema, type MunafaConfig } from "./schema.js";

export function loadConfigFromJson(raw: unknown): MunafaConfig {
  return MunafaConfigSchema.parse(raw);
}

export function loadConfigFile(path: string): MunafaConfig {
  const raw = JSON.parse(readFileSync(path, "utf8"));
  return loadConfigFromJson(raw);
}

export function resolveApiKey(config: MunafaConfig): string | undefined {
  return process.env[config.llm.apiKeyEnv] ?? process.env.MUNAFA_LLM_API_KEY;
}
