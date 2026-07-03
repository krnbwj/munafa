import type { CartSnapshot } from "../types/cart.js";

export const cartFixture3: CartSnapshot = {
  userId: "user_3",
  amount: 611,
  currency: "INR",
  items: [{ sku: "SKU-3", qty: 1, price: 611 }],
  orderCount: 3,
  customerTier: "new",
};
