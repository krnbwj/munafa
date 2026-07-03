import type { CartSnapshot } from "../types/cart.js";

export const cartFixture5: CartSnapshot = {
  userId: "user_5",
  amount: 685,
  currency: "INR",
  items: [{ sku: "SKU-5", qty: 3, price: 685 }],
  orderCount: 5,
  customerTier: "vip",
};
