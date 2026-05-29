import { randomUUID } from "node:crypto";

export function newEventId(prefix = "evt"): string {
  return `${prefix}_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
}

export function newDiscountCode(prefix = "MUNA"): string {
  const body = randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
  return `${prefix}${body}`;
}
