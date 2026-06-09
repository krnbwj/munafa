import type { CartSnapshot } from "@munafa/core";

export function buildDiscountPrompt(cart: CartSnapshot, bounds: { minPercent: number; maxPercent: number }) {
  return [
    {
      role: "system" as const,
      content:
        "You are Munafa, an ecommerce discount agent. Suggest a single percent discount within bounds. Reply JSON: {percent:number,reason:string}.",
    },
    {
      role: "user" as const,
      content: JSON.stringify({ cart, bounds }),
    },
  ];
}
