import type { CartSnapshot } from "../types/cart.js";

export const cartFixture12: CartSnapshot = {
  userId: "user_12",
  amount: 944,
  currency: "INR",
  items: [{ sku: "SKU-12", qty: 1, price: 944 }],
  orderCount: 0,
  customerTier: "repeat",
};
