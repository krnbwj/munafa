# Quickstart — coupon in under 5 minutes

No LLM keys. No SMS keys. Just a demo coupon and reason traces.

## 1. Clone & install (~1 min)

```bash
git clone https://github.com/krnbwj/munafa.git
cd munafa
pnpm install
```

Requires **Node 20+** and **pnpm 9+**.

## 2. Start the agent in demo mode (~30 s)

```bash
MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev
```

You should see:

```text
Munafa agent listening on :8787 (mode=demo, dryRun=true)
  GET  /v1/demo
```

`MUNAFA_DEMO=1` forces dry-run notifications and a mock LLM. Remorse delay is `0` so the demo returns immediately.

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

Full guide: **[docs/getting-started.md](../getting-started.md)** (&lt; 5 minutes).

Example shape:

```json
{
  "code": "MUNA8F2A",
  "percent": 12,
  "channel": "whatsapp",
  "mode": "demo",
  "traces": ["fraud:risk=…", "engine:…"]
}
```

## 4. (Optional) Inspect offers & traces

```bash
curl -s http://localhost:8787/v1/offers | jq .
curl -s http://localhost:8787/v1/traces | jq .
curl -s http://localhost:8787/.well-known/munafa | jq .
```

## 5. (Optional) Dashboard & landing

```bash
pnpm dev:dashboard   # http://localhost:3001 — live demo fire + traces
pnpm dev:landing     # http://localhost:3000 — munafa.zyuga.ai brand site
```

## 6. Doctor

```bash
MUNAFA_DEMO=1 pnpm --filter @munafa/cli start doctor
```

---

## Track a real cart event (still local)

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

- [Install](./install.md) · [Concepts](./concepts.md) · [Architecture](../architecture/overview.md)
- Shopify bridge: `examples/shopify-app/`
- Master plan: [`docs/MUNAFA_HARNESS_PLAN.md`](../MUNAFA_HARNESS_PLAN.md)
- ⭐ [github.com/krnbwj/munafa](https://github.com/krnbwj/munafa)
