import type { AgentContext, AgentStepResult, MunafaAgent } from "./types.js";

export interface LoopOptions {
  maxSteps?: number;
  onStep?: (step: number, result: AgentStepResult) => void;
}

export async function runAgentLoop(
  agent: MunafaAgent,
  ctx: AgentContext,
  opts: LoopOptions = {},
): Promise<AgentStepResult> {
  const maxSteps = opts.maxSteps ?? 6;
  let last: AgentStepResult = { toolCalls: [], done: false };

  for (let i = 0; i < maxSteps; i++) {
    last = await agent.handle(ctx);
    opts.onStep?.(i, last);
    ctx.traces.push(`step:${i}:tools=${last.toolCalls.length}`);
    if (last.done || last.decision) break;
  }

  return last;
}
