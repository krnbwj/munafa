# Integrations

Connect Munafa to storefronts, OMS systems, and shopping agents.

## Shopify

Example bridge: [`examples/shopify-app/`](../examples/shopify-app/)

```bash
MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev
# other terminal
MUNAFA_DEMO=1 node examples/shopify-app/server.mjs
```

- Verifies Shopify HMAC (skipped / relaxed in demo when header absent)
- Normalizes webhook payloads → `CartEvent`
- Forwards to the local agent `/v1/events`

Package helpers: `@munafa/integrations` (HMAC verify + CartEvent mapping). See also [`docs/integrations/shopify.md`](./integrations/shopify.md).

## Custom OMS / Woo / quick commerce

```ts
import { Munafa } from "@munafa/sdk";

const munafa = new Munafa({
  apiKey: process.env.MUNAFA_API_KEY!,
  baseUrl: process.env.MUNAFA_AGENT_URL ?? "http://localhost:8787",
});

await munafa.trackCartEvent({
  userId: "cust_42",
  amount: 1899,
  currency: "INR",
  items: [{ sku: "TEE-01", qty: 1, price: 1899 }],
});
```

Adapters in `@munafa/integrations` normalize Woo / quick-commerce / arbitrary OMS payloads into the shared `CartEvent` contract. Docs:

- [WooCommerce](./integrations/woocommerce.md)
- [Quick commerce](./integrations/quick-commerce.md)
- [Custom OMS](./integrations/custom-oms.md)

## Offer discovery (`/.well-known/munafa`)

Every Munafa agent exposes a static discovery document (signing later):

```bash
curl -s http://localhost:8787/.well-known/munafa | jq .
```

```json
{
  "munafa_version": "0.1",
  "merchant_id": "demo",
  "brand_id": "default",
  "offer_endpoint": "http://localhost:8787/v1/offer",
  "mandate_format": "ap2-compatible",
  "supported_channels": ["agent", "sms", "whatsapp", "push", "in-app"],
  "max_discount_pct": 25,
  "currency": "INR"
}
```

## Agentic offer endpoint

```bash
curl -s -X POST http://localhost:8787/v1/offer \
  -H 'content-type: application/json' \
  -d '{"cart_id":"cart_1","user_ref":"shopper_9","item_amount":1899,"currency":"INR"}' \
  | jq '{mandate: .mandate, code: .offer.code}'
```

## MCP (`@munafa/mcp`)

Thin MCP server wrapping `decideDiscount` as one tool:

```text
get_discount_mandate(cart_id, user_ref, item_amount) → DiscountMandate
```

```bash
pnpm --filter @munafa/mcp build
MUNAFA_DEMO=1 node packages/mcp/dist/cli.js
```

Programmatic:

```ts
import { getDiscountMandate } from "@munafa/mcp";

const r = getDiscountMandate({
  cart_id: "cart_1",
  user_ref: "cust_42",
  item_amount: 1899,
});
console.log(r.mandate);
```

## Scaffold

```bash
pnpm --filter @munafa/cli start init my-store
cd my-store
MUNAFA_DEMO=1 node ./agent.mjs
curl -s http://localhost:8787/v1/demo | jq .
```

## Env cheat sheet

| Variable | Purpose |
| --- | --- |
| `MUNAFA_DEMO=1` | Keyless demo: mock LLM, dry-run notify, instant remorse |
| `MUNAFA_DRY_RUN=0` | Force live notify (needs channel credentials) |
| `MUNAFA_LLM_API_KEY` | Live LLM when not in demo |
| `MUNAFA_MANDATE_SECRET` | HMAC secret for mandate signatures |
| `MUNAFA_PUBLIC_URL` | Base URL used in well-known `offer_endpoint` |
| `MUNAFA_PUBLIC_KEY` | Optional public key field on manifest |
| `PORT` | Agent port (default `8787`) |

## Related

- [Getting started](./getting-started.md)
- [Harness](./harness.md)
- [Master plan §12 — agentic commerce](./MUNAFA_HARNESS_PLAN.md)
