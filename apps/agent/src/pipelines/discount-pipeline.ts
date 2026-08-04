import { defaultConfig, type MunafaConfig } from "@munafa/config";
import {
  createDiscountAgent,
  runAgentLoop,
  AgentMemory,
  fraudSignal,
  InMemoryScheduler,
} from "@munafa/harness";
import { SkillRegistry } from "@munafa/skills-runtime";
import {
  NotificationDispatcher,
  createSMSChannel,
  createWhatsAppChannel,
  createPushChannel,
  createInAppChannel,
} from "@munafa/notifications";
import { createProvider, createMockProvider, type LlmProviderClient } from "@munafa/llm";
import { MemoryStore, type CartEvent, type DiscountDecision } from "@munafa/core";
import { registerBuiltinSkills } from "../skills/builtin.js";
import { createDedupeStore } from "../runtime/dedupe.js";
import { createRateLimiter } from "../runtime/rate-limit.js";
import { createAuditLog, type AuditEntry } from "../runtime/audit-log.js";

export interface PipelineResult {
  decision: DiscountDecision | null;
  notifications: Array<{ channel: string; ok: boolean; providerId?: string }>;
  traces: string[];
  mode: "demo" | "live";
  deferred?: boolean;
  auditId?: string;
}

interface RemorseJob {
  event: CartEvent;
}

function resolveLlm(config: MunafaConfig): { client: LlmProviderClient; mode: "demo" | "live" } {
  const envKey = process.env[config.llm.apiKeyEnv] || process.env.MUNAFA_LLM_API_KEY;
  const forceDemo = process.env.MUNAFA_DEMO === "1" || config.dryRun;
  if (!envKey || forceDemo) {
    return { client: createMockProvider(), mode: "demo" };
  }
  try {
    return {
      client: createProvider(config.llm.provider, envKey, config.llm.model),
      mode: "live",
    };
  } catch {
    return { client: createMockProvider(), mode: "demo" };
  }
}

/** Remorse idle window — demo/default fires immediately unless MUNAFA_REMORSE_MS is set. */
function remorseDelayMs(): number {
  const raw = process.env.MUNAFA_REMORSE_MS;
  if (raw != null && raw !== "") return Math.max(0, Number(raw));
  // Instant in demo so `GET /v1/demo` returns a coupon without waiting
  if (process.env.MUNAFA_DEMO === "1") return 0;
  return 0;
}

function sessionKey(event: CartEvent): string {
  const sid = event.cart.sessionId ?? event.id;
  return `${event.cart.userId}:${sid}`;
}

export function createDiscountPipeline(config: MunafaConfig = defaultConfig()) {
  const memory = new AgentMemory();
  const store = new MemoryStore();
  const skills = new SkillRegistry();
  registerBuiltinSkills(skills, config.skills);

  const notify = new NotificationDispatcher();
  const dry = config.dryRun || process.env.MUNAFA_DEMO === "1";
  notify.register(createSMSChannel({ dryRun: dry }));
  notify.register(createWhatsAppChannel({ dryRun: dry }));
  notify.register(createPushChannel({ dryRun: dry }));
  notify.register(createInAppChannel({ dryRun: dry }));

  const { client: llm, mode } = resolveLlm(config);
  const agent = createDiscountAgent(config, { llm });
  const dedupe = createDedupeStore();
  const limiter = createRateLimiter();
  const audit = createAuditLog();
  const scheduler = new InMemoryScheduler<RemorseJob>();

  const sessionTtlMs = Number(process.env.MUNAFA_SESSION_TTL_MS ?? 30 * 60_000);

  async function decideAndDeliver(event: CartEvent, traces: string[]): Promise<PipelineResult> {
    const notifications: PipelineResult["notifications"] = [];
    const mem = memory.get(event.cart.userId);

    const fraud = fraudSignal({
      userId: event.cart.userId,
      cartAmount: event.cart.amount,
      itemCount: event.cart.items.reduce((n, i) => n + i.qty, 0),
      orderCount: event.cart.orderCount ?? 0,
    });
    traces.push(`fraud:risk=${fraud.risk}`, ...fraud.flags.map((f) => `fraud:flag:${f}`));
    if (fraud.block) {
      const decision: DiscountDecision = {
        offer: null,
        skipped: true,
        skipReason: `fraud_block:${fraud.flags.join(",")}`,
        confidence: 1,
        traces: [`fraud:block`],
      };
      const entry = audit.append({
        kind: "skip",
        userId: event.cart.userId,
        eventId: event.id,
        skipped: true,
        skipReason: decision.skipReason,
        mode,
        traces,
      });
      return { decision, notifications: [], traces, mode, auditId: entry.id };
    }

    const skillRes = await skills.runMany(config.skills, { event, memory: mem });
    memory.set(event.cart.userId, skillRes.memoryPatch ?? {});
    traces.push(...(skillRes.traces ?? []));

    const agentCtx = {
      event,
      memory: memory.get(event.cart.userId),
      traces: [] as string[],
    };
    const loop = await runAgentLoop(agent, agentCtx);
    traces.push(...agentCtx.traces);

    const decision = loop.decision ?? null;

    if (decision?.offer) {
      const channel = decision.offer.channel;
      const result = await notify.send(channel as "sms" | "whatsapp" | "push" | "in_app", {
        to: event.cart.userId,
        offer: decision.offer,
      });
      notifications.push({
        channel: result.channel,
        ok: result.ok,
        providerId: result.providerId,
      });
      if (dry) {
        console.info(
          `[munafa:notify:${channel}] → ${event.cart.userId} code=${decision.offer.code} ${decision.offer.percent}% (${result.providerId ?? "n/a"})`,
        );
      }
      store.saveOffer(decision.offer);
      store.markSessionOffered(sessionKey(event));
      traces.push(`notify:${channel}:ok=${result.ok}`);
    } else {
      traces.push(`decision:skipped:${decision?.skipReason ?? "no_offer"}`);
    }

    const entry = audit.append({
      kind: "pipeline",
      userId: event.cart.userId,
      eventId: event.id,
      offerCode: decision?.offer?.code ?? null,
      skipped: decision?.skipped,
      skipReason: decision?.skipReason,
      mode,
      traces,
      notifications: notifications.map((n) => ({ channel: n.channel, ok: n.ok })),
    });

    return { decision, notifications, traces, mode, auditId: entry.id };
  }

  async function flushDue() {
    const due = scheduler.due();
    for (const job of due) {
      const traces = [`remorse:due:${job.id}`];
      await decideAndDeliver(job.payload.event, traces);
    }
  }

  // Tick scheduler every second when delays are used
  const tick = setInterval(() => {
    void flushDue();
  }, 1000);
  if (typeof tick.unref === "function") tick.unref();

  return {
    skills,
    mode,
    store,
    audit,
    scheduler,
    async handle(event: CartEvent): Promise<PipelineResult> {
      const traces: string[] = [];
      store.pushEvent(event);

      if (dedupe.isDuplicate(`event:${event.id}`)) {
        traces.push("dedupe:event");
        const entry = audit.append({
          kind: "skip",
          userId: event.cart.userId,
          eventId: event.id,
          skipped: true,
          skipReason: "dedupe_event",
          mode,
          traces,
        });
        return {
          decision: {
            offer: null,
            skipped: true,
            skipReason: "dedupe_event",
            confidence: 1,
            traces,
          },
          notifications: [],
          traces,
          mode,
          auditId: entry.id,
        };
      }

      if (!limiter.allow(`user:${event.cart.userId}`)) {
        traces.push("rate_limit");
        const entry = audit.append({
          kind: "skip",
          userId: event.cart.userId,
          eventId: event.id,
          skipped: true,
          skipReason: "rate_limit",
          mode,
          traces,
        });
        return {
          decision: {
            offer: null,
            skipped: true,
            skipReason: "rate_limit",
            confidence: 1,
            traces,
          },
          notifications: [],
          traces,
          mode,
          auditId: entry.id,
        };
      }

      const sk = sessionKey(event);
      if (store.shouldSuppressOffer(sk, sessionTtlMs)) {
        traces.push(`session_cooldown:${sk}`);
        const entry = audit.append({
          kind: "skip",
          userId: event.cart.userId,
          eventId: event.id,
          skipped: true,
          skipReason: "session_cooldown",
          mode,
          traces,
        });
        return {
          decision: {
            offer: null,
            skipped: true,
            skipReason: "session_cooldown",
            confidence: 1,
            traces,
          },
          notifications: [],
          traces,
          mode,
          auditId: entry.id,
        };
      }

      const delay = remorseDelayMs();
      if (delay > 0) {
        const jobId = `remorse:${event.id}`;
        scheduler.schedule(jobId, delay, { event });
        traces.push(`remorse:scheduled:${delay}ms`);
        const entry = audit.append({
          kind: "pipeline",
          userId: event.cart.userId,
          eventId: event.id,
          mode,
          traces,
        });
        return {
          decision: null,
          notifications: [],
          traces,
          mode,
          deferred: true,
          auditId: entry.id,
        };
      }

      traces.push("remorse:immediate");
      return decideAndDeliver(event, traces);
    },
    listTraces(limit = 50): AuditEntry[] {
      return audit.list(limit);
    },
    listOffers(userId: string) {
      return store.listOffers(userId);
    },
    listRecentOffers(limit = 50) {
      return store.listRecentOffers(limit);
    },
  };
}
