import type { CartSnapshot } from "../types/cart.js";

export const cartFixture10: CartSnapshot = {
  userId: "user_10",
  amount: 870,
  currency: "INR",
  items: [{ sku: "SKU-10", qty: 2, price: 870 }],
  orderCount: 10,
  customerTier: "vip",
};
