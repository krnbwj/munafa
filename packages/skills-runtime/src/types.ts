import { z } from "zod";
import type { CartEvent } from "@munafa/core";

export const SkillManifestSchema = z.object({
  id: z.string(),
  name: z.string(),
  version: z.string().default("0.1.0"),
  description: z.string().optional(),
  triggers: z.array(z.string()).default(["add_to_cart"]),
});

export type SkillManifest = z.infer<typeof SkillManifestSchema>;

export interface SkillContext {
  event: CartEvent;
  memory: Record<string, unknown>;
}

export interface SkillResult {
  memoryPatch?: Record<string, unknown>;
  traces?: string[];
}

export interface MunafaSkill {
  manifest: SkillManifest;
  run(ctx: SkillContext): Promise<SkillResult> | SkillResult;
}
