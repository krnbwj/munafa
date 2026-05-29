import type { CartSnapshot } from "../types/cart.js";

export interface ScoreInput {
  cart: CartSnapshot;
  regretRisk: number; // 0..1
  marginHeadroom: number; // 0..1
  loyaltyBoost: number; // percent points
}

/** Heuristic personalization score → suggested discount percent before LLM polish. */
export function scoreDiscount(input: ScoreInput): number {
  const { cart, regretRisk, marginHeadroom, loyaltyBoost } = input;
  const itemCount = cart.items.reduce((n, i) => n + i.qty, 0);
  const density = Math.min(1, itemCount / 5);
  const base = 6 + regretRisk * 12 + (1 - marginHeadroom) * 4 + density * 2;
  return Math.min(40, base + loyaltyBoost);
}
