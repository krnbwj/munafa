import type { CartSnapshot } from "./cart.js";

export type CartEventType =
  | "add_to_cart"
  | "update_cart"
  | "remove_from_cart"
  | "checkout_started"
  | "checkout_abandoned"
  | "purchase_completed";

export interface CartEvent {
  id: string;
  type: CartEventType;
  occurredAt: string;
  cart: CartSnapshot;
  source: "sdk" | "shopify" | "woocommerce" | "oms" | "quickcommerce";
}
