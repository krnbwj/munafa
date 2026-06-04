export interface ScheduledJob<T = unknown> {
  id: string;
  runAt: number;
  payload: T;
}

export class InMemoryScheduler<T = unknown> {
  private jobs: ScheduledJob<T>[] = [];

  schedule(id: string, delayMs: number, payload: T) {
    this.jobs.push({ id, runAt: Date.now() + delayMs, payload });
    this.jobs.sort((a, b) => a.runAt - b.runAt);
  }

  due(now = Date.now()): ScheduledJob<T>[] {
    const ready = this.jobs.filter((j) => j.runAt <= now);
    this.jobs = this.jobs.filter((j) => j.runAt > now);
    return ready;
  }

  size() {
    return this.jobs.length;
  }
}
