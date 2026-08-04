# Shopify → Munafa bridge

Forwards Shopify cart webhooks into the Munafa agent.

## Run

```bash
# terminal 1
MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev

# terminal 2
MUNAFA_DEMO=1 node examples/shopify-app/server.mjs
```

## Smoke test

```bash
curl -s http://localhost:9091/webhooks/carts/create \
  -H 'content-type: application/json' \
  -d '{
    "id": 1001,
    "token": "sess_demo",
    "currency": "INR",
    "total_price": "2499.00",
    "customer": { "id": 42, "orders_count": 0 },
    "line_items": [
      { "sku": "TEE-01", "title": "Organic Tee", "quantity": 1, "price": "2499.00" }
    ]
  }' | jq .
```

In demo mode HMAC is optional. Set `SHOPIFY_WEBHOOK_SECRET` for live shops.
