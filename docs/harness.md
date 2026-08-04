# Munafa harness

How the agent loop, tools, skills, and workflows fit together — and how to use them without letting an LLM invent discount percents.

![Architecture](./assets/architecture.svg)

## Mental model

```
CartEvent
  → skills (context + vetoes)
  → harness tools (margin, inventory, fraud, channel, collision)
  → decideDiscount (engine bounds — sacred)
  → DiscountMandate (signed)
  → optional LLM copy
  → notifications
  → traces / audit
```

**Working agreement:** discount math lives in `@munafa/core`. LLMs write words, not percents. Bandits (planned) may only pick *inside* engine-approved ranges.

## Packages you touch

| Package | Responsibility |
| --- | --- |
| `@munafa/harness` | Agent loop, tool registry, memory, scheduler |
| `@munafa/core` | `decideDiscount`, bounds, mandate signing, well-known schema |
| `@munafa/skills-runtime` | Skill registry / runner |
| `@munafa/workflows` | Named templates (e.g. remorse-rescue) |
| `@munafa/notifications` | Channel adapters + dry-run |
| `@munafa/llm` | Multi-provider + **mock** for demo |

## Running the agent loop

```bash
MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev
```

The agent (`apps/agent`) wires:

1. Builtin skills from config
2. `createDiscountAgent` with mock or live LLM
3. NotificationDispatcher (dry-run when demo)
4. MemoryStore + audit log + session cooldown / dedupe / rate limit

### Key endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Mode, dryRun, event counts |
| `GET` | `/v1/demo` | Sample cart → decide → mock notify |
| `POST` | `/v1/events` | Ingest a `CartEvent` |
| `POST` | `/v1/offer` | Agentic offer (returns mandate) |
| `GET` | `/.well-known/munafa` | Offer discovery manifest |
| `GET` | `/v1/traces` | Recent audit traces |
| `GET` | `/v1/offers` | Recent offers |

## Tools (builtin)

Registered in `@munafa/harness` and exercised on the default decide path:

| Tool | What it does |
| --- | --- |
| `lookup_customer` | Tier + loyalty boost from order count / CRM memory |
| `check_inventory` | Veto if SKUs unavailable |
| `channel_preference` | Pick WhatsApp / SMS / push / in-app |
| `estimate_margin` | Headroom + safety at a proposed % |
| `score_cart` | Raw score before clamp |
| `coupon_collision` | Reserve unique codes in-process |
| `fraud_signal` | Risk flags: burst, session velocity, churn, redemption anomaly |

Fraud can **block** an offer before a mandate is signed (`risk >= 0.75` or redemption anomaly).

## Skills

Skills live under `skills/*` and are toggled via config / dashboard.

Typical v0.1 set:

| Skill | Job |
| --- | --- |
| `remorse-guard` | High intent + idle cart → single personalized fire |
| `loyalty-tier` | Boost within tier bands |
| `aov-booster` | Nudge toward higher cart value when safe |
| `discount-optimizer` | Prefer efficient % inside bounds |

Authoring guide: [`docs/skills/writing-skills.md`](./skills/writing-skills.md)

Skills propose context and can veto. They **do not** set the final percent — `decideDiscount` does.

## Workflows

`@munafa/workflows` holds named templates (e.g. remorse-rescue). The dashboard surfaces live/draft status; the agent honors skill + channel config.

## Memory & scheduling

- `AgentMemory` — per-user regret risk, last offer, channel preference
- `InMemoryScheduler` — remorse idle window (`MUNAFA_REMORSE_MS`; `0` in demo)
- Session cooldown — suppress re-fire for the same cart session TTL

## Mandates

When an offer is minted, core emits a signed `DiscountMandate`:

```ts
{
  mandate_id: "man_…",
  cart_id: "…",
  user_ref: "u_…",      // hashed, not raw user id
  pct: 12,               // engine-bounded
  expires_at: "…",
  reason_trace: ["…"],
  signature: "…",        // HMAC self-signed in v0.1
  mandate_format: "ap2-compatible"
}
```

MCP clients call the same path via `@munafa/mcp` → `get_discount_mandate`.

## Demo mode checklist

Contributors: keep these green without paid keys.

- [ ] `MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev` starts
- [ ] `GET /v1/demo` returns `decision.offer.code`
- [ ] Notifications are dry-run
- [ ] LLM path uses mock provider when no key

## Related

- [Getting started](./getting-started.md)
- [Integrations](./integrations.md)
- [Master plan §3–4](./MUNAFA_HARNESS_PLAN.md)
