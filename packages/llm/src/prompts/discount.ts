import type { CartSnapshot } from "@munafa/core";

export function buildDiscountPrompt(cart: CartSnapshot, bounds: { minPercent: number; maxPercent: number }) {
  return [
    {
      role: "system" as const,
      content:
        "You are Munafa, an ecommerce discount agent by Zyuga. Suggest a single percent discount within bounds. Reply ONLY valid JSON: {\"percent\":number,\"reason\":string}. No markdown.",
    },
    {
      role: "user" as const,
      content: JSON.stringify({
        cart: {
          userId: cart.userId,
          amount: cart.amount,
          currency: cart.currency,
          itemCount: cart.items.reduce((n, i) => n + i.qty, 0),
          orderCount: cart.orderCount ?? 0,
        },
        bounds,
      }),
    },
  ];
}

export function parseDiscountReply(
  content: string,
  bounds: { minPercent: number; maxPercent: number },
): { percent: number; reason: string } | null {
  const trimmed = content.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return null;
  try {
    const parsed = JSON.parse(jsonMatch[0]) as { percent?: unknown; reason?: unknown };
    const percent = Number(parsed.percent);
    if (!Number.isFinite(percent)) return null;
    const clamped = Math.min(bounds.maxPercent, Math.max(bounds.minPercent, percent));
    return {
      percent: Math.round(clamped * 10) / 10,
      reason: typeof parsed.reason === "string" ? parsed.reason : "Personalized Munafa offer",
    };
  } catch {
    return null;
  }
}
