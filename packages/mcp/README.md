# `@munafa/mcp`

Thin MCP wrapper around `@munafa/core` — one tool, zero custom SDK work for shopping agents.

## Tool

`get_discount_mandate(cart_id, user_ref, item_amount)` → signed `DiscountMandate` (engine-bounded %).

## Run (stdio)

```bash
MUNAFA_DEMO=1 pnpm --filter @munafa/mcp build
MUNAFA_DEMO=1 node packages/mcp/dist/cli.js
```

Then send JSON-RPC lines (MCP `tools/list` / `tools/call`).

## Programmatic

```ts
import { getDiscountMandate } from "@munafa/mcp";

const r = getDiscountMandate({
  cart_id: "cart_1",
  user_ref: "cust_42",
  item_amount: 1899,
});
console.log(r.mandate);
```
