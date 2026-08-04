# Munafa

**Personalized discount coupons, powered by AI — open source.**

Munafa is the free AI harness + library from [Zyuga](https://zyuga.ai) that watches every add-to-cart, understands who your customer is, and delivers the right discount code through SMS, WhatsApp, push, or in-app — before buyer's remorse wins.

```bash
pnpm add @munafa/sdk
```

```ts
import { Munafa } from "@munafa/sdk";

const munafa = new Munafa({ apiKey: process.env.MUNAFA_API_KEY });

await munafa.trackCartEvent({
  userId: "cust_42",
  amount: 1899,
  currency: "INR",
  items: [{ sku: "TEE-01", qty: 1, price: 1899 }],
});
```

## Why Munafa?

| Problem | Munafa |
| --- | --- |
| Flat coupon codes leak margin | Personalized % per customer & cart |
| Abandoned carts after curiosity clicks | 24×7 agent fires before regret sets in |
| Channel spaghetti | SMS / WhatsApp / push / in-app from one workflow |
| Vendor lock-in | Self-host with `create-munafa`, bring your LLM keys |

## Monorepo

| Path | What |
| --- | --- |
| `apps/landing` | Brand site for [munafa.zyuga.ai](https://munafa.zyuga.ai) |
| `apps/dashboard` | Operator console — workflows, channels, LLM keys, tiers |
| `apps/agent` | Always-on discount agent runner |
| `packages/core` | Cart events, discount engine, types |
| `packages/sdk` | Drop-in client for D2C / OMS |
| `packages/harness` | Agent loop, tools, memory, scheduler |
| `packages/llm` | OpenAI, Anthropic, Gemini, Groq, Mistral, Azure, Ollama, OpenRouter |
| `packages/notifications` | Delivery channels |
| `packages/workflows` | Templates + runtime |
| `packages/integrations` | Shopify, WooCommerce, quick commerce, custom OMS |
| `packages/cli` | `create-munafa` scaffold |
| `skills/*` | Remorse guard, AOV booster, loyalty tier, and more |

## Quick start

```bash
pnpm install
pnpm --filter @munafa/cli start init my-store
pnpm dev:landing   # http://localhost:3000
pnpm dev:dashboard # http://localhost:3001
```

## Product & engineering plan

See **[docs/MUNAFA_HARNESS_PLAN.md](./docs/MUNAFA_HARNESS_PLAN.md)** for vision, architecture, package maturity, roadmap, OSS strategy, and the immediate engineering checklist.

Short living checklist: **[ROADMAP.md](./ROADMAP.md)**.

## GitHub

⭐ **https://github.com/krnbwj/munafa**

Apache-2.0 · Built with care by Zyuga for MIG & SMB ecommerce teams who refuse to burn margin on blanket codes.
