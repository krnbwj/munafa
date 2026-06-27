# Quickstart

1. Create an API key in the dashboard (self-host or Zyuga cloud).
2. Track cart events with `@munafa/sdk`.
3. Enable `remorse-guard` + `discount-optimizer` skills.
4. Connect WhatsApp or SMS.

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
