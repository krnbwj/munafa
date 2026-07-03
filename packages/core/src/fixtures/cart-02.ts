import type { CartSnapshot } from "../types/cart.js";

export const cartFixture2: CartSnapshot = {
  userId: "user_2",
  amount: 574,
  currency: "INR",
  items: [{ sku: "SKU-2", qty: 3, price: 574 }],
  orderCount: 2,
  customerTier: "repeat",
};
