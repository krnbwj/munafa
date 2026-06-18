import type { MunafaSkill, SkillResult, SkillContext } from "./types.js";

export class SkillRegistry {
  private skills = new Map<string, MunafaSkill>();

  register(skill: MunafaSkill) {
    this.skills.set(skill.manifest.id, skill);
  }

  get(id: string) {
    return this.skills.get(id);
  }

  list() {
    return [...this.skills.values()].map((s) => s.manifest);
  }

  async run(id: string, ctx: SkillContext): Promise<SkillResult> {
    const skill = this.skills.get(id);
    if (!skill) return { traces: [`missing-skill:${id}`] };
    return skill.run(ctx);
  }

  async runMany(ids: string[], ctx: SkillContext): Promise<SkillResult> {
    const memoryPatch: Record<string, unknown> = {};
    const traces: string[] = [];
    for (const id of ids) {
      const res = await this.run(id, { ...ctx, memory: { ...ctx.memory, ...memoryPatch } });
      Object.assign(memoryPatch, res.memoryPatch ?? {});
      traces.push(...(res.traces ?? []), `ran:${id}`);
    }
    return { memoryPatch, traces };
  }
}
