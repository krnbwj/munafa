# Getting started — coupon in under 5 minutes

No LLM keys. No SMS keys. A real mock coupon and reason traces.

## Prerequisites

- Node.js **20+**
- pnpm **9+** (`corepack enable && corepack prepare pnpm@9.15.0 --activate`)

## 1. Clone & install (~1 min)

```bash
git clone https://github.com/krnbwj/munafa.git
cd munafa
pnpm install
```

## 2. Start the agent in demo mode (~30 s)

```bash
MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev
```

Expected:

```text
Munafa agent listening on :8787 (mode=demo, dryRun=true)
  GET  /.well-known/munafa
  GET  /v1/demo
```

`MUNAFA_DEMO=1` forces dry-run notifications, a mock LLM, and immediate remorse delay so the demo returns instantly.

## 3. Fire a demo cart (~10 s)

```bash
curl -s http://localhost:8787/v1/demo | jq '{
  code: .decision.offer.code,
  percent: .decision.offer.percent,
  channel: .decision.offer.channel,
  mandate_id: .decision.mandate.mandate_id,
  mode: .mode,
  traces: .traces
}'
```

![Agent demo terminal](./assets/agent-demo-terminal.svg)

## 4. Optional: dashboard, landing, manifest

```bash
pnpm dev:dashboard   # http://localhost:3001 — Fire demo + traces
pnpm dev:landing     # http://localhost:3000 — brand site
curl -s http://localhost:8787/.well-known/munafa | jq .
```

![Dashboard overview](./assets/dashboard-overview.svg)

## 5. Doctor

```bash
MUNAFA_DEMO=1 pnpm --filter @munafa/cli start doctor
```

## Track a cart event (still local)

```bash
curl -s -X POST http://localhost:8787/v1/events \
  -H 'content-type: application/json' \
  -d '{
    "id": "evt_local_1",
    "type": "add_to_cart",
    "occurredAt": "2026-08-04T10:00:00.000Z",
    "source": "sdk",
    "cart": {
      "userId": "cust_42",
      "amount": 1899,
      "currency": "INR",
      "orderCount": 0,
      "channelHint": "whatsapp",
      "items": [{ "sku": "TEE-01", "qty": 1, "price": 1899 }]
    }
  }' | jq '.offer'
```

Or with the SDK:

```ts
import { Munafa } from "@munafa/sdk";

const munafa = new Munafa({
  apiKey: "demo",
  baseUrl: "http://localhost:8787",
});

await munafa.trackCartEvent({
  userId: "cust_42",
  amount: 1899,
  currency: "INR",
  items: [{ sku: "TEE-01", qty: 1, price: 1899 }],
});
```

## Next

- [Harness deep dive](./harness.md) — tools, skills, workflows, decide loop
- [Integrations](./integrations.md) — Shopify, OMS, MCP, well-known
- [Master plan](./MUNAFA_HARNESS_PLAN.md)
- [Install / scaffold](./getting-started/install.md)
- ⭐ [github.com/krnbwj/munafa](https://github.com/krnbwj/munafa)
