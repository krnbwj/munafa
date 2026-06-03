export class AgentMemory {
  private data = new Map<string, Record<string, unknown>>();

  get(userId: string): Record<string, unknown> {
    return { ...(this.data.get(userId) ?? {}) };
  }

  set(userId: string, patch: Record<string, unknown>) {
    const cur = this.get(userId);
    this.data.set(userId, { ...cur, ...patch });
  }

  clear(userId?: string) {
    if (userId) this.data.delete(userId);
    else this.data.clear();
  }
}
