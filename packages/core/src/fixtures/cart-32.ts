import type { CartSnapshot } from "../types/cart.js";

export const cartFixture32: CartSnapshot = {
  userId: "user_32",
  amount: 1684,
  currency: "INR",
  items: [{ sku: "SKU-32", qty: 3, price: 1684 }],
  orderCount: 8,
  customerTier: "repeat",
};
