import type { CartSnapshot } from "../types/cart.js";

export const cartFixture1: CartSnapshot = {
  userId: "user_1",
  amount: 537,
  currency: "INR",
  items: [{ sku: "SKU-1", qty: 2, price: 537 }],
  orderCount: 1,
  customerTier: "new",
};
