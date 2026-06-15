import { remorseRescueTemplate } from "./remorse-rescue.js";
import { abandonWinbackTemplate } from "./abandon-winback.js";
import { aovLadderTemplate } from "./aov-ladder.js";
import type { WorkflowTemplate } from "../types.js";

export const builtinTemplates: WorkflowTemplate[] = [
  remorseRescueTemplate,
  abandonWinbackTemplate,
  aovLadderTemplate,
];

export function getTemplate(id: string): WorkflowTemplate | undefined {
  return builtinTemplates.find((t) => t.id === id);
}

export * from "./remorse-rescue.js";
export * from "./abandon-winback.js";
export * from "./aov-ladder.js";
