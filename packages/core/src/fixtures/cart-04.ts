import type { CartSnapshot } from "../types/cart.js";

export const cartFixture4: CartSnapshot = {
  userId: "user_4",
  amount: 648,
  currency: "INR",
  items: [{ sku: "SKU-4", qty: 2, price: 648 }],
  orderCount: 4,
  customerTier: "repeat",
};
