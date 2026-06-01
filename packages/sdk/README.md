# @munafa/sdk

Drop-in client for D2C storefronts and OMS backends.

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
