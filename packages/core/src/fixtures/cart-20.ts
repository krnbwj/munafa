import type { CartSnapshot } from "../types/cart.js";

export const cartFixture20: CartSnapshot = {
  userId: "user_20",
  amount: 1240,
  currency: "INR",
  items: [{ sku: "SKU-20", qty: 3, price: 1240 }],
  orderCount: 8,
  customerTier: "vip",
};
