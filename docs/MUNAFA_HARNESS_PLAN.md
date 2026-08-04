# Munafa Harness Master Plan

> **Munafa** — the OpenClaw-class AI harness for personalized ecommerce discounts.  
> The discount bot every company wishes they had: watches every add-to-cart, understands who the shopper is, and delivers the right coupon before buyer's remorse wins.

**Repo:** [github.com/krnbwj/munafa](https://github.com/krnbwj/munafa)  
**Landing:** [munafa.zyuga.ai](https://munafa.zyuga.ai)  
**License:** Apache-2.0 · Built by [Zyuga](https://zyuga.ai)

---

## 1. Vision

Most ecommerce teams still ship **flat coupon codes** — `SAVE10` burned across SMS blasts, affiliate links, and cart popups. Margin leaks. Power users stack codes. New shoppers never get the nudge that converts curiosity into checkout.

**Munafa** is an open-source **commerce-native agent harness**: a always-on loop that turns cart events into personalized, tier-aware discount offers and delivers them on the channel the customer actually reads (WhatsApp, SMS, push, in-app).

Munafa is not “ChatGPT bolted onto a storefront.” It is:

- A **deterministic discount engine** (percent math, caps, cooldowns) with LLM only for copy / channel phrasing
- An **agent loop** with tools, memory, and skills (remorse-guard, AOV booster, loyalty tier, …)
- A **self-hosted dashboard** so MIG & SMB teams own keys, workflows, and audit traces
- A **drop-in SDK** that normalizes Shopify / Woo / custom OMS into one `CartEvent` contract

**North-star product line:** *“Install Munafa once. Never lose a high-intent cart to silence again.”*

---

## 2. Positioning vs OpenClaw / generic agent harnesses

| Dimension | Generic agent harness (OpenClaw-class) | **Munafa** |
| --- | --- | --- |
| Domain | General tools, browser, code, ops | **Commerce cart → discount → notify** |
| Event loop | User prompts / cron / webhooks | **24×7 add-to-cart watch** |
| Decision core | LLM-first | **Engine-first** (LLM for copy, not for margin) |
| Skills | Arbitrary tool plugins | **Commerce skills** (remorse, loyalty, AOV, fraud) |
| Ops surface | Dev console | **Self-hosted merchant dashboard** |
| Integrations | APIs / browsers | **OMS-native** (Shopify, Woo, custom) |
| Success metric | Task completion | **Conversion lift without margin burn** |

**OpenClaw inspiration we keep:** durable agent loop, tool registry, memory, skill packaging, OSS-first distribution.

**What we refuse to copy:** treating discount percent as an LLM hallucination. Margin is sacred — the harness *proposes*, the engine *bounds*.

---

## 3. Architecture

```mermaid
flowchart LR
  subgraph Sources
    SF[Storefront / App]
    SH[Shopify webhooks]
    OMS[Custom OMS]
  end

  SDK["@munafa/sdk"]
  Agent["apps/agent<br/>Cart watcher + pipeline"]
  Harness["@munafa/harness<br/>loop · tools · memory"]
  Skills["skills/* + skills-runtime"]
  LLM["@munafa/llm<br/>router + mock demo"]
  Engine["@munafa/core<br/>decideDiscount"]
  WF["@munafa/workflows"]
  Notify["@munafa/notifications"]
  Dash["apps/dashboard"]
  Landing["apps/landing"]

  SF --> SDK
  SH --> Agent
  OMS --> SDK
  SDK --> Agent
  Agent --> Harness
  Agent --> Skills
  Harness --> LLM
  Harness --> Engine
  Agent --> WF
  WF --> Notify
  Harness --> Notify
  Dash -.-> Agent
  Landing -.-> SDK
```

### Data path (happy path)

1. **Ingest** — SDK `trackCartEvent` or Shopify webhook → normalized `CartEvent`
2. **Watch** — agent runtime fans out to pipeline (and optional CartWatcher for logs)
3. **Skills** — remorse-guard / loyalty / AOV mutate memory + traces
4. **Decide** — `decideDiscount` applies tier bounds, regret risk, channel hint
5. **Phrase** — LLM (or mock in demo) writes short offer copy
6. **Deliver** — NotificationDispatcher → WhatsApp / SMS / push / in-app
7. **Audit** — traces + decision stored for dashboard / postmortems

---

## 4. Core loops

### 4.1 Add-to-cart watch (24×7)

- Webhook or SDK event lands within seconds
- Idle timer starts; if checkout does not begin in the remorse window (configurable, often 8–12 min), escalate
- Suppress re-fire for the same cart session TTL

### 4.2 Tier-aware % codes

- Loyalty / order-count / AOV bands map to **max percent** and **cooldown**
- Engine never exceeds `config.discount` bounds
- Codes are unique per offer; collision checks via harness tools

### 4.3 Remorse-guard

- High intent + idle cart → single personalized fire
- Memory tracks `regretRisk`, last offer, channel preference
- Skill can veto if fraud / inventory / margin signals trip

### 4.4 Multi-channel delivery

- Priority default for D2C: **WhatsApp → SMS → push → in-app**
- Dry-run / `MUNAFA_DEMO=1` uses mock channels (no SMS keys required)
- Failover when template send fails

---

## 5. Package map (exists vs target maturity)

| Package / app | Role today | Maturity target |
| --- | --- | --- |
| `@munafa/sdk` | Client + retry + errors | **Public npm**, browser + node, signed webhooks helpers |
| `@munafa/harness` | Agent loop, tools, memory, scheduler | **Production loop** with LLM-optional steps + rich tools |
| `@munafa/core` | Types, `decideDiscount`, fixtures | Stable contract + stronger scoring / A-B hooks |
| `@munafa/llm` | Multi-provider + prompts | Router with cost tiers + **mock demo** default |
| `@munafa/notifications` | SMS / WA / push / in-app | Real provider adapters + dry-run parity |
| `@munafa/workflows` | Templates e.g. remorse-rescue | Visualizable templates + versioning |
| `@munafa/integrations` | Shopify, Woo, quick commerce, custom OMS | Signed webhooks, idempotency, OMS adapters |
| `@munafa/skills-runtime` | Skill registry / runner | Hot-load OSS skills from `skills/*` |
| `@munafa/cli` | `create-munafa` scaffold | **One-command** Shopify + custom OMS starter |
| `@munafa/config` | Defaults / env | Dashboard-synced config schema |
| `apps/agent` | HTTP runtime + pipeline | Demo mode + live mode documented |
| `apps/dashboard` | Workflows, channels, LLM, tiers | Persist settings, live traces |
| `apps/landing` | Brand site | Conversion-focused OSS funnel |
| `skills/*` | Remorse, AOV, loyalty, Shopify cart, … | Documented skill authoring + examples |

---

## 6. Build roadmap

### Now (this sprint)

- [x] Monorepo skeleton: SDK, harness, core engine, agent, dashboard, landing
- [x] **Demo mode** that mints a real mock coupon end-to-end without LLM/SMS keys
- [x] Deepen harness agent: optional LLM copy step, richer traces, tool use
- [x] Harden SDK: typed errors, retries, clearer README
- [x] Shopify webhook + custom OMS normalization with tests
- [x] Master plan doc (this file) + README pointer
- [x] Unified pipeline + MemoryStore + audit/traces APIs
- [x] Remorse scheduler + session cooldown + dedupe/rate-limit
- [x] Dashboard live agent overview + traces
- [x] Shopify bridge example + CLI init/doctor

### Next 2 weeks

- [ ] Persist dashboard settings (tiers, channel keys, skill toggles) → agent API
- [ ] Remorse-rescue workflow polish + decision audit UI polish
- [ ] `create-munafa` one-command scaffold outside monorepo (published packages)
- [ ] Publish `@munafa/sdk` / `@munafa/core` preview to npm
- [ ] Landing CTAs → GitHub + quickstart; example repos linked
- [x] Fraud / inventory / margin tools wired in default agent path
- [ ] Load tests on cart ingest → decide → notify path
- [ ] Hot-load `skills/*` (eliminate builtin drift)

### Public launch

- [ ] README hero + 60-second GIF of demo coupon fire
- [ ] [munafa.zyuga.ai](https://munafa.zyuga.ai) live with scaffold CTA
- [ ] Tagged `v0.1.0` release + changelog
- [ ] HN / Twitter / Discord launch posts with reproducible demo
- [ ] First production design partner (MIG or SMB D2C)
- [ ] Skill marketplace docs (“write a Munafa skill in 50 lines”)

---

## 7. Viral OSS strategy

1. **README that converts** — problem → 10-line SDK snippet → demo GIF → architecture diagram → stars CTA  
2. **Landing** — `munafa.zyuga.ai` as brand hero; GitHub as source of truth  
3. **Examples** — `examples/shopify` and `examples/custom-oms` that run with `MUNAFA_DEMO=1`  
4. **One-command scaffold** — `pnpm dlx create-munafa my-store` wires agent + webhook stub  
5. **Skills as content** — each skill is a shareable mini-post (“we cut abandoned carts with remorse-guard”)  
6. **Engine-first trust** — publish the discount bounds math; merchants trust OSS they can audit  

---

## 8. Success metrics

| Metric | Definition | Near-term target |
| --- | --- | --- |
| **Time-to-first-coupon** | Clone → demo coupon in logs | **&lt; 5 minutes** |
| **GitHub stars** | Social proof for OSS | 500 → 2k in launch window |
| **Production integrations** | Live stores on Munafa agent | ≥ 3 design partners |
| **Demo completion rate** | Visitors who run `MUNAFA_DEMO=1` path | Track via docs CTA |
| **Margin safety** | Offers within tier max | 100% engine-enforced |
| **Channel delivery success** | Notify OK rate in dry-run vs live | Instrument in agent traces |

---

## 9. Immediate next engineering tasks

Checklist for the next coding sessions (in priority order):

1. [x] Agent **demo mode**: `GET /v1/demo` fires a sample cart → decision → mock notify
2. [x] `createDiscountAgent` accepts optional LLM client; mock provider when no key
3. [x] Pipeline returns structured `PipelineResult` (decision, notifications, traces, mode)
4. [x] SDK: improve retry / error surface + README quickstart against local agent
5. [x] Shopify webhook HMAC verify + CartEvent mapping tests
6. [x] Custom OMS adapter: normalize arbitrary payloads → `CartEvent`
7. [x] Builtin skills registration in agent pipeline (remorse / loyalty / AOV)
8. [x] Dashboard settings persistence (localStorage) + live traces UI
9. [x] Harness tools exercised in default loop (margin, coupon, inventory, channel, lookup)
10. [x] Update `ROADMAP.md` as tasks land; keep this plan as the north star

**Still open:** server-persisted dashboard→agent sync, npm preview publish, skills hot-load, landing deploy.

---

## 10. Non-goals (for v0.1)

- Replacing a full CDP / ESP  
- LLM-decided unlimited discounts  
- Multi-tenant SaaS billing (self-host first; hosted API later)  
- Rebuilding Shopify Admin  

---

## 11. Working agreements

- **Discount math stays in `@munafa/core`** — LLMs write words, not percents  
- **Demo mode is sacred** — contributors must be able to run without paid keys  
- **Traces over magic** — every offer should explain *why* in `traces[]`  
- **No force-push to `main`** — contribution calendar and history stay append-only  

---

*Last updated: 2026-08-04 · Maintainers: Zyuga / Karan Baweja*
