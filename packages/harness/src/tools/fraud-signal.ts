/**
 * Lightweight fraud heuristics for cart events (no external bureau).
 * Returns a risk score 0–1 and flags that skills/agents can veto on.
 */
export function fraudSignal(input: {
  userId?: string;
  cartAmount?: number;
  itemCount?: number;
  orderCount?: number;
  /** Burst of events from same user in short window */
  recentEventCount?: number;
}): {
  risk: number;
  flags: string[];
  block: boolean;
} {
  const flags: string[] = [];
  let risk = 0.05;
  const amount = Number(input.cartAmount ?? 0);
  const items = Number(input.itemCount ?? 0);
  const orders = Number(input.orderCount ?? 0);
  const recent = Number(input.recentEventCount ?? 0);

  if (amount > 50_000) {
    risk += 0.25;
    flags.push("high_ticket");
  }
  if (items >= 20) {
    risk += 0.2;
    flags.push("bulk_items");
  }
  if (orders === 0 && amount > 10_000) {
    risk += 0.15;
    flags.push("new_user_high_aov");
  }
  if (recent >= 8) {
    risk += 0.3;
    flags.push("event_burst");
  }
  if (!input.userId || input.userId === "anonymous") {
    risk += 0.1;
    flags.push("anonymous");
  }

  risk = Math.min(0.99, risk);
  return { risk, flags, block: risk >= 0.75 };
}

/** @deprecated use fraudSignal */
export async function fraud_signal(input: Record<string, unknown>) {
  return fraudSignal({
    userId: input.userId as string | undefined,
    cartAmount: Number(input.cartAmount ?? input.amount ?? 0),
    itemCount: Number(input.itemCount ?? 0),
    orderCount: Number(input.orderCount ?? 0),
    recentEventCount: Number(input.recentEventCount ?? 0),
  });
}
