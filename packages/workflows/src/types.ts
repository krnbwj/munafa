import { z } from "zod";

export const WorkflowStepSchema = z.object({
  id: z.string(),
  type: z.enum(["score", "decide", "notify", "wait", "skill"]),
  params: z.record(z.unknown()).default({}),
});

export const WorkflowTemplateSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  trigger: z.enum(["add_to_cart", "checkout_abandoned", "manual"]),
  steps: z.array(WorkflowStepSchema).min(1),
});

export type WorkflowStep = z.infer<typeof WorkflowStepSchema>;
export type WorkflowTemplate = z.infer<typeof WorkflowTemplateSchema>;

export interface WorkflowRunState {
  templateId: string;
  cursor: number;
  context: Record<string, unknown>;
  completed: boolean;
}
