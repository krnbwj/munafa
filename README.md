# Munafa

<p align="center">
  <a href="https://munafa.zyuga.ai"><img src="./docs/assets/landing-hero-banner.jpg" alt="Munafa by Zyuga — personalized discounts before regret sets in" width="100%" /></a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-0e7c6b?style=flat-square" alt="Apache-2.0" /></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%3E%3D20-07131f?style=flat-square" alt="Node 20+" /></a>
  <a href="./docs/getting-started.md"><img src="https://img.shields.io/badge/demo-MUNAFA__DEMO%3D1-12a594?style=flat-square" alt="Demo mode" /></a>
  <a href="https://munafa.zyuga.ai"><img src="https://img.shields.io/badge/site-munafa.zyuga.ai-0b2438?style=flat-square" alt="Landing" /></a>
  <a href="https://github.com/krnbwj/munafa"><img src="https://img.shields.io/github/stars/krnbwj/munafa?style=flat-square&color=0e7c6b" alt="GitHub stars" /></a>
</p>

<p align="center">
  <strong>The open-source AI harness for personalized ecommerce discounts.</strong><br/>
  Engine-first. Margin-safe. Built by <a href="https://zyuga.ai">Zyuga</a>.
</p>

<p align="center">
  <a href="https://github.com/krnbwj/munafa">⭐ Star on GitHub</a> ·
  <a href="https://munafa.zyuga.ai">munafa.zyuga.ai</a> ·
  <a href="./docs/getting-started.md">Quickstart (&lt;5 min)</a> ·
  <a href="./docs/MUNAFA_HARNESS_PLAN.md">Master plan</a>
</p>

---

## What is Munafa?

Munafa is a **commerce-native agent harness**: it watches every add-to-cart, understands who the shopper is, and delivers the **right coupon** on WhatsApp, SMS, push, or in-app — before buyer's remorse wins.

It is **not** “ChatGPT bolted onto a storefront.”

| Flat coupons | Munafa |
| --- | --- |
| One `SAVE10` burned across SMS, affiliates, popups | Personalized % per customer & cart |
| Margin leaks; power users stack codes | **Engine bounds** every percent — LLM never sets the number |
| Abandoned carts after curiosity clicks | 24×7 agent + remorse-guard fires before regret |
| Channel spaghetti | One workflow → WhatsApp / SMS / push / in-app |
| Opaque “AI discounts” finance won't trust | Audit `traces[]` + signed `DiscountMandate` |
| Human shoppers only | Shopping agents via `/.well-known/munafa` + MCP |

**Who it's for:** MIG & SMB D2C teams on Shopify / Woo / custom OMS who refuse to burn margin on blanket codes — and want an OSS harness they can self-host, audit, and extend with skills.

---

## 60-second demo (no API keys)

```bash
git clone https://github.com/krnbwj/munafa.git && cd munafa
pnpm install
MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev
```

```bash
curl -s http://localhost:8787/v1/demo | jq '{
  code: .decision.offer.code,
  pct: .decision.offer.percent,
  channel: .decision.offer.channel,
  mandate: .decision.mandate.mandate_id,
  traces: .traces
}'
```

<p align="center">
  <img src="./docs/assets/agent-demo-terminal.svg" alt="Agent demo: curl /v1/demo returns a mock coupon" width="920" />
</p>

You get a real mock coupon, a signed mandate, and reason traces. Dry-run notify. Zero LLM/SMS keys.

Full walkthrough → [`docs/getting-started.md`](./docs/getting-started.md)

---

## How the harness works

<p align="center">
  <img src="./docs/assets/architecture.svg" alt="Munafa decide loop architecture" width="100%" />
</p>

```mermaid
flowchart LR
  Cart[Cart / Shopify / OMS] --> SDK["@munafa/sdk"]
  Agents[Shopping agents] --> MCP["@munafa/mcp"]
  SDK --> Agent[apps/agent]
  MCP --> Core["@munafa/core"]
  Agent --> Harness["@munafa/harness"]
  Harness --> Skills[skills/*]
  Harness --> Core
  Core --> Mandate[DiscountMandate]
  Agent --> Notify[notifications]
  Agent --> WK["/.well-known/munafa"]
```

### Decide loop (engine-first)

1. **Ingest** — SDK `trackCartEvent` or Shopify webhook → `CartEvent`
2. **Skills** — remorse-guard / loyalty / AOV / fraud mutate memory + traces; fraud may **veto**
3. **Decide** — `decideDiscount` clamps to `config.discount` bounds (LLM never touches %)
4. **Mandate** — emit AP2-compatible signed `DiscountMandate`
5. **Phrase** — optional LLM writes short offer copy
6. **Deliver** — WhatsApp / SMS / push / in-app (or return mandate to calling agent)
7. **Audit** — every offer explains *why* in `traces[]`

Deep dive → [`docs/harness.md`](./docs/harness.md) · Plan → [`docs/MUNAFA_HARNESS_PLAN.md`](./docs/MUNAFA_HARNESS_PLAN.md)

---

## Integrate in 10 lines

```bash
pnpm add @munafa/sdk
```

```ts
import { Munafa } from "@munafa/sdk";

const munafa = new Munafa({
  apiKey: process.env.MUNAFA_API_KEY ?? "demo",
  baseUrl: process.env.MUNAFA_AGENT_URL ?? "http://localhost:8787",
});

await munafa.trackCartEvent({
  userId: "cust_42",
  amount: 1899,
  currency: "INR",
  items: [{ sku: "TEE-01", qty: 1, price: 1899 }],
});
```

---

## End-to-end surfaces

| Surface | Command / path | What you get |
| --- | --- | --- |
| **Agent** | `MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev` | `:8787` — `/v1/demo`, `/v1/events`, `/.well-known/munafa` |
| **Dashboard** | `pnpm dev:dashboard` | `:3001` — live demo fire, traces, channels, skills |
| **Landing** | `pnpm dev:landing` | `:3000` — munafa.zyuga.ai brand site |
| **SDK** | `@munafa/sdk` | Drop-in cart tracking for D2C / OMS |
| **Shopify** | `examples/shopify-app/` | Webhook bridge with HMAC + demo mode |
| **MCP** | `@munafa/mcp` | `get_discount_mandate` for shopping agents |
| **CLI** | `pnpm --filter @munafa/cli start doctor` | Reachability + demo health check |

<p align="center">
  <img src="./docs/assets/dashboard-overview.svg" alt="Munafa operator dashboard overview" width="100%" />
</p>

<p align="center">
  <img src="./docs/assets/landing-hero.svg" alt="Munafa landing hero preview" width="100%" />
</p>

Integrations guide → [`docs/integrations.md`](./docs/integrations.md)

---

## Feature highlights

- **Engine-bounded discounts** — `minPercent` / `maxPercent` / absolute caps; margin tools can demote
- **Demo mode sacred** — `MUNAFA_DEMO=1` runs the full loop without paid keys
- **Commerce skills** — remorse-guard, loyalty-tier, AOV booster, fraud heuristics
- **Multi-channel** — WhatsApp → SMS → push → in-app with dry-run parity
- **Agentic-ready** — `/.well-known/munafa` manifest + MCP tool + signed mandates
- **Self-hosted** — Apache-2.0, bring your own LLM keys when you leave demo mode
- **Auditability** — traces, offers API, dashboard live view

---

## Monorepo map

| Path | Role |
| --- | --- |
| `apps/landing` | Brand site for [munafa.zyuga.ai](https://munafa.zyuga.ai) |
| `apps/dashboard` | Operator console |
| `apps/agent` | Always-on discount agent |
| `packages/core` | Types, `decideDiscount`, mandates, well-known schema |
| `packages/sdk` | Client for storefronts / OMS |
| `packages/harness` | Agent loop, tools, memory, scheduler |
| `packages/mcp` | MCP `get_discount_mandate` |
| `packages/llm` | Multi-provider + mock demo |
| `packages/notifications` | Delivery channels |
| `packages/workflows` | Templates (e.g. remorse-rescue) |
| `packages/integrations` | Shopify, Woo, quick commerce, custom OMS |
| `packages/cli` | `munafa init` / `doctor` |
| `skills/*` | Shareable commerce skills |

---

## Docs

| Doc | Purpose |
| --- | --- |
| [`docs/getting-started.md`](./docs/getting-started.md) | Clone → coupon in &lt;5 minutes |
| [`docs/harness.md`](./docs/harness.md) | Loop, tools, skills, workflows |
| [`docs/integrations.md`](./docs/integrations.md) | Shopify, OMS, MCP, well-known |
| [`docs/MUNAFA_HARNESS_PLAN.md`](./docs/MUNAFA_HARNESS_PLAN.md) | Vision, architecture, roadmap + agentic addendum |
| [`docs/ROADMAP.md`](./docs/ROADMAP.md) | Living checklist |
| [`CONTRIBUTING.md`](./CONTRIBUTING.md) | How to contribute |

---

## Contributing

Demo mode is sacred. PRs must keep `MUNAFA_DEMO=1` / `GET /v1/demo` green.

```bash
pnpm install && pnpm build && pnpm test
```

See [`CONTRIBUTING.md`](./CONTRIBUTING.md).

---

## License

Apache-2.0 · Built by [Zyuga](https://zyuga.ai) for teams who refuse blanket codes.

**If Munafa saves you a cart, [⭐ star the repo](https://github.com/krnbwj/munafa)** — it helps the next merchant find it.
