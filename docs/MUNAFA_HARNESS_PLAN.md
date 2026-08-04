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
- An **agent loop** with tools, memory, and skills (remorse-guard, AOV booster, loyalty tier, fraud-guard, …)
- A **self-hosted dashboard** so MIG & SMB teams own keys, workflows, and audit traces
- A **drop-in SDK** that normalizes Shopify / Woo / custom OMS into one `CartEvent` contract
- An **agentic-commerce surface** — shopping agents and MCP clients can discover offers and receive signed discount mandates (see §12)

**North-star product line:** *“Install Munafa once. Never lose a high-intent cart to silence again.”*

**Strategic framing (2026):** ecommerce checkout is being rebuilt around AI shopping agents (AP2, ACP, UCP, MCP). A discount engine that only talks to human shoppers over SMS/WhatsApp is competing in a shrinking lane. A discount engine that *shopping agents can query and trust* is infrastructure.

---

## 2. Positioning vs OpenClaw / generic agent harnesses

| Dimension | Generic agent harness (OpenClaw-class) | **Munafa** |
| --- | --- | --- |
| Domain | General tools, browser, code, ops | **Commerce cart → discount → notify** |
| Event loop | User prompts / cron / webhooks | **24×7 add-to-cart watch** |
| Decision core | LLM-first | **Engine-first** (LLM for copy, not for margin) |
| Skills | Arbitrary tool plugins | **Commerce skills** (remorse, loyalty, AOV, fraud) |
| Ops surface | Dev console | **Self-hosted merchant dashboard** |
| Integrations | APIs / browsers | **OMS-native** (Shopify, Woo, custom) + **MCP / agent manifests** |
| Success metric | Task completion | **Conversion lift without margin burn** (+ LTV-aware reporting) |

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
    AG[Shopping agents / MCP]
  end

  SDK["@munafa/sdk"]
  MCP["@munafa/mcp"]
  Agent["apps/agent<br/>Cart watcher + pipeline"]
  Harness["@munafa/harness<br/>loop · tools · memory"]
  Skills["skills/* + skills-runtime"]
  LLM["@munafa/llm<br/>router + mock demo"]
  Engine["@munafa/core<br/>decideDiscount"]
  Mandate["DiscountMandate<br/>AP2-compatible shape"]
  Bandit["@munafa/bandit<br/>optional · default off"]
  WF["@munafa/workflows"]
  Notify["@munafa/notifications"]
  Dash["apps/dashboard"]
  Landing["apps/landing"]
  WK["/.well-known/munafa"]

  SF --> SDK
  SH --> Agent
  OMS --> SDK
  AG --> MCP
  AG --> WK
  SDK --> Agent
  MCP --> Engine
  Agent --> Harness
  Agent --> Skills
  Harness --> LLM
  Harness --> Engine
  Engine --> Bandit
  Engine --> Mandate
  Agent --> WF
  WF --> Notify
  Harness --> Notify
  Dash -.-> Agent
  Landing -.-> SDK
  Agent --> WK
```

### Data path (happy path)

1. **Ingest** — SDK `trackCartEvent` or Shopify webhook → normalized `CartEvent` (or MCP / offer endpoint for agents)
2. **Identity** — optional guest stitch: hashed(email) ∨ hashed(phone) ∨ device + first-party cookie (first-match-wins; never required)
3. **Watch** — agent runtime fans out to pipeline (and optional CartWatcher for logs)
4. **Skills** — remorse-guard / loyalty / AOV / **fraud-guard** mutate memory + traces; fraud may **veto** before mandate signing
5. **Decide** — `decideDiscount` applies tier bounds, regret risk, channel hint → optional bandit picks *within* `[min,max]`
6. **Mandate** — emit `DiscountMandate` (signed, AP2-compatible shape) alongside / instead of plain coupon string
7. **Phrase** — LLM (or mock in demo) writes short offer copy
8. **Deliver** — NotificationDispatcher → WhatsApp / SMS / push / in-app (or return mandate to calling agent)
9. **Audit** — traces + decision stored for dashboard / postmortems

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

### 4.5 Fraud / anti-gaming (launch-blocking)

Promoted from stretch to **v0.1 launch scope** — first objection any real commerce team raises:

- **Session/cart velocity** — same `user_ref` / device fingerprint re-triggering remorse-guard across many cart sessions in a short window → veto or demote to lowest tier
- **Email/phone churn** — repeated new-account signals from the same device/network to re-earn “first purchase” discounts
- **Coupon redemption anomalies** — a single code redeemed far more than personalization target implies (leak/scrape) → auto-expire + alert
- Wire as a skill that can **veto** a mandate before it is signed (same pattern as margin / inventory hooks)

### 4.6 Adaptive bandit (optional, post-floor)

Static tier bands are the floor, not the ceiling. Optional `@munafa/bandit` selects *within* engine-approved `[min_pct, max_pct]` via Thompson sampling. Cohort key starts coarse (loyalty × channel × time-since-last-offer). Reward = conversion **and** margin/LTV penalty. **Default off** so demo mode stays deterministic.

---

## 5. Package map (exists vs target maturity)

| Package / app | Role today | Maturity target |
| --- | --- | --- |
| `@munafa/sdk` | Client + retry + errors | **Public npm**, browser + node, signed webhooks helpers |
| `@munafa/harness` | Agent loop, tools, memory, scheduler | **Production loop** with LLM-optional steps + rich tools |
| `@munafa/core` | Types, `decideDiscount`, fixtures, **mandate schema** | Stable contract + stronger scoring / A-B hooks |
| `@munafa/mcp` | Stub MCP tool wrapping `decideDiscount` | Thin public package; any MCP agent can call Munafa |
| `@munafa/bandit` | *(planned)* bounded pct picker | Optional; default off in v0.1 |
| `@munafa/llm` | Multi-provider + prompts | Router with cost tiers + **mock demo** default |
| `@munafa/notifications` | SMS / WA / push / in-app | Real provider adapters + dry-run parity |
| `@munafa/workflows` | Templates e.g. remorse-rescue | Visualizable templates + versioning |
| `@munafa/integrations` | Shopify, Woo, quick commerce, custom OMS | Signed webhooks, idempotency, OMS adapters |
| `@munafa/skills-runtime` | Skill registry / runner | Hot-load OSS skills from `skills/*` |
| `@munafa/cli` | `create-munafa` scaffold | **One-command** Shopify + custom OMS starter |
| `@munafa/config` | Defaults / env | **`brand_id`-namespaced**, multi-currency / tax-aware net pricing |
| `apps/agent` | HTTP runtime + pipeline + `/.well-known/munafa` | Demo mode + live mode documented |
| `apps/dashboard` | Workflows, channels, LLM, tiers | Persist settings, live traces, LTV metrics |
| `apps/landing` | Brand site | Conversion-focused OSS funnel |
| `skills/*` | Remorse, AOV, loyalty, Shopify cart, fraud-guard | Documented skill authoring + examples |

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
- [x] Viral README + landing wow (munafa.zyuga.ai) + &lt;5 min getting-started
- [x] Agentic stub: `/.well-known/munafa` + `DiscountMandate` schema + `@munafa/mcp` demo tool

### Next 2 weeks

- [ ] Persist dashboard settings (tiers, channel keys, skill toggles) → agent API
- [ ] Remorse-rescue workflow polish + decision audit UI polish
- [ ] `create-munafa` one-command scaffold outside monorepo (published packages)
- [ ] Publish `@munafa/sdk` / `@munafa/core` preview to npm
- [ ] Landing CTAs → GitHub + quickstart; example repos linked
- [x] Fraud / inventory / margin tools wired in default agent path
- [ ] **Fraud-guard skill hardened** for public launch (velocity, churn, redemption anomalies) — *promoted from stretch* *(heuristics landed in `fraudSignal`; full skill packaging still open)*
- [x] `@munafa/mcp` stub: one MCP tool wrapping `decideDiscount` against demo mode
- [x] `/.well-known/munafa` manifest schema (static JSON, no signing yet)
- [ ] Load tests on cart ingest → decide → notify path
- [ ] Hot-load `skills/*` (eliminate builtin drift)
- [x] Config: `brand_id` namespace + multi-currency foundations

### Public launch

- [ ] README hero + 60-second GIF of demo coupon fire
- [ ] [munafa.zyuga.ai](https://munafa.zyuga.ai) live with scaffold CTA
- [ ] Tagged `v0.1.0` release + changelog
- [ ] HN / Twitter / Discord launch posts with reproducible demo
- [ ] First production design partner (MIG or SMB D2C)
- [ ] Skill marketplace docs (“write a Munafa skill in 50 lines”)
- [ ] `DiscountMandate` signing (AP2-compatible shape) — even self-signed, not yet FIDO/AP2-certified
- [ ] Guest-checkout identity stitching (email/phone/device fallback)
- [ ] LTV-adjusted metrics visible in dashboard, not just conversion count
- [ ] Landing trust hook: **Best Price Seen** guarantee (proactive flag / merchant honor)

### Post-v0.1 tracks

- [ ] `@munafa/bandit` optional package (Thompson sampling within engine bounds)
- [ ] Full AP2 / UCP protocol certification (defer until a design partner needs it)
- [ ] Skill marketplace **revenue share** for third-party skill authors (flag early so authors know it’s coming)
- [ ] Multi-brand dashboard UI on top of `brand_id` config

---

## 7. Viral OSS strategy

1. **README that converts** — problem → 10-line SDK snippet → demo GIF / curl → architecture diagram → stars CTA  
2. **Landing** — `munafa.zyuga.ai` as brand hero under Zyuga; GitHub as source of truth  
3. **Examples** — `examples/shopify` and `examples/custom-oms` that run with `MUNAFA_DEMO=1`  
4. **One-command scaffold** — `pnpm dlx create-munafa my-store` wires agent + webhook stub  
5. **Skills as content** — each skill is a shareable mini-post (“we cut abandoned carts with remorse-guard”)  
6. **Engine-first trust** — publish the discount bounds math; merchants trust OSS they can audit  
7. **Agentic trust hook** — “Best Price Seen” + signed mandates beat “we send discount SMS”  
8. **Time-to-first-coupon &lt; 5 minutes** — clone → `MUNAFA_DEMO=1` → `curl /v1/demo`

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
| **Discount-trained rate** | % of repeat customers whose purchases correlate with prior discount receipt | Flag “trained to wait” cohorts |
| **Margin-adjusted lift** | Conversion lift minus discount cost, per cohort | Prevent recovered-cart / lost-margin traps |
| **LTV delta** | Change in 90-day spend for discounted vs matched control | Enterprise renewal metric |

Reporting conversion lift alone is what every coupon plugin already does. **LTV-aware reporting** is a defensible reason for a merchant to trust Munafa’s engine.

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
11. [x] Merge agentic-commerce addendum into this plan + ROADMAP (tracks A–H)
12. [x] Viral README + landing polish + getting-started &lt;5 min
13. [x] `DiscountMandate` types + `/.well-known/munafa` + `@munafa/mcp` stub against demo
14. [ ] Harden fraud-guard for launch (velocity / churn / redemption) — *heuristics in; skill packaging TBD*

**Still open:** server-persisted dashboard→agent sync, npm preview publish, skills hot-load, landing deploy, bandit package, identity stitch, LTV dashboard, Best Price Seen.

---

## 10. Non-goals (for v0.1)

- Replacing a full CDP / ESP  
- LLM-decided unlimited discounts  
- Multi-tenant SaaS billing (self-host first; hosted API later)  
- Rebuilding Shopify Admin  
- **Full AP2 / UCP protocol certification** — track the spec, ship compatible shapes, defer formal certification until a design partner needs it  

---

## 11. Working agreements

- **Discount math stays in `@munafa/core`** — LLMs write words, not percents  
- **Demo mode is sacred** — contributors must be able to run without paid keys  
- **Traces over magic** — every offer should explain *why* in `traces[]`  
- **No force-push to `main`** — contribution calendar and history stay append-only  
- **Bandit never widens bounds** — only picks inside engine-approved ranges  
- **Identity is optional** — Munafa never *requires* PII to function  

---

## 12. Agentic commerce layer (addendum tracks A–H)

> Integrated from the 2026-08-04 agentic-commerce addendum. Base sequencing (demo → Shopify webhook → dashboard persistence → public launch) is unchanged; these tracks extend the product so Munafa is callable by shopping agents — not only human shoppers.

### 12.A Offer manifest (`/.well-known/munafa`)

Every merchant running Munafa exposes a signed manifest (static JSON first, signing later) so any agent can discover what offers this store supports:

```json
{
  "munafa_version": "0.1",
  "merchant_id": "acme-d2c",
  "offer_endpoint": "https://acme.com/munafa/v1/offer",
  "mandate_format": "ap2-compatible",
  "supported_channels": ["agent", "sms", "whatsapp", "push", "in-app"],
  "max_discount_pct": 25,
  "currency": "INR",
  "public_key": "..."
}
```

### 12.B Signed discount mandate

Reuse AP2 Intent/Cart/Payment mandate shape rather than inventing a new trust primitive. `decideDiscount` emits (alongside a coupon string):

```ts
interface DiscountMandate {
  mandate_id: string;
  cart_id: string;
  user_ref: string;          // hashed/pseudonymous, not raw user_id
  pct: number;                // bounded by config.discount, never LLM-set
  max_amount?: number;
  expires_at: string;
  reason_trace: string[];
  signature: string;          // signed by merchant's Munafa key
}
```

**Compliance:** finance can prove every agent-applied discount was engine-bounded and audit-traceable.  
**Distribution:** AP2-aware payment rails / ACP-aware shopping agents consume without custom per-vendor glue.

### 12.C MCP tool (`@munafa/mcp`)

Minimal MCP server wrapping `@munafa/core` as one tool: `get_discount_mandate(cart_id, user_ref, item_amount)`. Thin wrapper — no core engine changes required. Stub in next 2 weeks against demo mode.

### 12.D Adaptive bandit — see §4.6

### 12.E Fraud / anti-gaming — see §4.5 (launch-blocking)

### 12.F LTV-aware metrics — see §8

### 12.G Identity resolution (guest checkout)

Match key: `hashed(email) ∨ hashed(phone) ∨ device fingerprint + first-party cookie`, first-match-wins, **no cross-merchant matching**. Falls back to anonymous/session-only personalization when no match.

### 12.H Multi-brand / multi-currency in `@munafa/config`

MIG teams run several storefronts. Scope config as `brand_id`-namespaced with currency and tax-aware net pricing per brand from day one (dashboard multi-brand UI can ship later).

### 12.I Trust hook: “Best Price Seen”

If a user was ever shown a better personalized offer than what they checked out with, Munafa can flag it (or the merchant can honor it). Stronger landing/README claim than “we send discount SMS.”

### 12.J Skill marketplace economics

Third-party skill authors may opt into revenue share when a merchant enables their skill. **Not a launch item** — flagged in ROADMAP as post-v0.1 so early authors know it’s coming.

---

*Last updated: 2026-08-04 · Maintainers: Zyuga / Karan Baweja*  
*Addendum tracks A–H integrated 2026-08-04*
