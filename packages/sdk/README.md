# `@munafa/sdk`

Drop-in client for D2C storefronts and OMS backends. One-liner integrate, typed errors, retries.

## Install

```bash
pnpm add @munafa/sdk
```

## One-liner integrate

```ts
import { Munafa } from "@munafa/sdk";

const munafa = new Munafa({ apiKey: process.env.MUNAFA_API_KEY! });

await munafa.trackCartEvent({
  userId: "cust_42",
  amount: 1899,
  currency: "INR",
  items: [{ sku: "TEE-01", qty: 1, price: 1899 }],
});
```

Point at a local agent during development:

```ts
const munafa = new Munafa({
  apiKey: "demo",
  baseUrl: "http://localhost:8787",
});
```

## Options

| Option | Default | Notes |
| --- | --- | --- |
| `apiKey` | required | Bearer token |
| `baseUrl` | `https://api.munafa.zyuga.ai` | Local agent: `http://localhost:8787` |
| `source` | `"sdk"` | `sdk` \| `shopify` \| `oms` \| … |
| `retries` | `3` | Retries 429 / 5xx / network |
| `timeoutMs` | `15000` | Abort + retry |

## Error handling

```ts
import { Munafa, MunafaError, isMunafaError } from "@munafa/sdk";

try {
  await munafa.trackCartEvent(cart);
} catch (err) {
  if (isMunafaError(err)) {
    console.error(err.code, err.status, err.retryable);
  }
  throw err;
}
```

`MunafaError` codes: `api_error`, `network_error`, `validation_error`, `timeout`, `unauthorized`, `rate_limited`, `unknown`.

## Browser hooks

```ts
import { injectAddToCartHook, emitAddToCart } from "@munafa/sdk";

const off = injectAddToCartHook((detail) => {
  void munafa.trackCartEvent({
    userId: detail.userId,
    amount: detail.amount,
    currency: "INR",
    items: [{ sku: detail.sku, qty: detail.qty, price: detail.amount }],
  });
});

emitAddToCart({ userId: "cust_42", amount: 1899, sku: "TEE-01", qty: 1 });
```

## Local demo (no SMS / LLM keys)

```bash
# terminal 1
MUNAFA_DRY_RUN=1 pnpm dev:agent

# terminal 2
curl -s http://localhost:8787/v1/demo | jq
```

Notifications log to the console as dry-run / mock channels.
