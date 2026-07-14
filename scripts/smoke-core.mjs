import { decideDiscount, newEventId } from "../packages/core/dist/index.js";

const decision = decideDiscount({
  event: {
    id: newEventId(),
    type: "add_to_cart",
    occurredAt: new Date().toISOString(),
    source: "sdk",
    cart: {
      userId: "smoke",
      amount: 1200,
      currency: "INR",
      items: [{ sku: "S", qty: 1, price: 1200 }],
    },
  },
  bounds: { minPercent: 5, maxPercent: 20 },
  currency: "INR",
});
console.log(decision.offer?.percent ?? "skipped");
