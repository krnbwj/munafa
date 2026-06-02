import type { CartEvent, DiscountDecision } from "@munafa/core";

export interface AgentContext {
  event: CartEvent;
  memory: Record<string, unknown>;
  traces: string[];
}

export interface AgentStepResult {
  decision?: DiscountDecision;
  toolCalls: Array<{ name: string; input: unknown; output: unknown }>;
  done: boolean;
}

export interface MunafaAgent {
  name: string;
  handle(ctx: AgentContext): Promise<AgentStepResult>;
}
