import { z } from "zod";
import type { CartEvent } from "../types/events.js";

const CartItemSchema = z.object({
  sku: z.string().min(1),
  title: z.string().optional(),
  qty: z.number().int().positive(),
  price: z.number().nonnegative(),
  category: z.string().optional(),
});

const CartSnapshotSchema = z.object({
  userId: z.string().min(1),
  sessionId: z.string().optional(),
  amount: z.number().nonnegative(),
  currency: z.string().min(3).max(3),
  items: z.array(CartItemSchema).min(1),
  customerTier: z.string().optional(),
  orderCount: z.number().int().nonnegative().optional(),
  locale: z.string().optional(),
  channelHint: z.enum(["sms", "whatsapp", "push", "in_app"]).optional(),
  metadata: z.record(z.union([z.string(), z.number(), z.boolean()])).optional(),
});

export const CartEventSchema = z.object({
  id: z.string().min(1),
  type: z.enum([
    "add_to_cart",
    "update_cart",
    "remove_from_cart",
    "checkout_started",
    "checkout_abandoned",
    "purchase_completed",
  ]),
  occurredAt: z.string().datetime({ offset: true }).or(z.string().min(1)),
  cart: CartSnapshotSchema,
  source: z.enum(["sdk", "shopify", "woocommerce", "oms", "quickcommerce"]),
});

export function parseCartEvent(raw: unknown): CartEvent {
  return CartEventSchema.parse(raw) as CartEvent;
}

export function isActionableEvent(event: CartEvent): boolean {
  return event.type === "add_to_cart" || event.type === "checkout_abandoned";
}
