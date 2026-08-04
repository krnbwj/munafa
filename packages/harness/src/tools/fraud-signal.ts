/**
 * Lightweight fraud heuristics for cart events (no external bureau).
 * Returns a risk score 0–1 and flags that skills/agents can veto on.
 *
 * Launch-blocking signals (addendum §C / plan §4.5):
 * - session/cart velocity
 * - email/phone churn proxies
 * - coupon redemption anomalies
 */
export function fraudSignal(input: {
  userId?: string;
  cartAmount?: number;
  itemCount?: number;
  orderCount?: number;
  /** Burst of events from same user in short window */
  recentEventCount?: number;
  /** Distinct cart sessions from same user_ref / device in window */
  sessionVelocity?: number;
  /** New accounts sharing device / network fingerprint */
  accountChurnCount?: number;
  /** Times a single coupon code has been redeemed */
  couponRedemptionCount?: number;
  /** Expected personalized redemption target for that code */
  couponRedemptionTarget?: number;
  deviceFingerprint?: string;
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
  const sessions = Number(input.sessionVelocity ?? 0);
  const churn = Number(input.accountChurnCount ?? 0);
  const redemptions = Number(input.couponRedemptionCount ?? 0);
  const redemptionTarget = Number(input.couponRedemptionTarget ?? 1);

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
  if (sessions >= 5) {
    risk += 0.35;
    flags.push("session_velocity");
  }
  if (churn >= 3) {
    risk += 0.35;
    flags.push("account_churn");
  }
  if (redemptions > Math.max(1, redemptionTarget) * 3) {
    risk += 0.4;
    flags.push("coupon_redemption_anomaly");
  }
  if (!input.userId || input.userId === "anonymous") {
    risk += 0.1;
    flags.push("anonymous");
  }

  risk = Math.min(0.99, risk);
  // Redemption leak/scrape always vetoes — do not wait for stacked risk
  const forceBlock = flags.includes("coupon_redemption_anomaly");
  return { risk, flags, block: forceBlock || risk >= 0.75 };
}

/** @deprecated use fraudSignal */
export async function fraud_signal(input: Record<string, unknown>) {
  return fraudSignal({
    userId: input.userId as string | undefined,
    cartAmount: Number(input.cartAmount ?? input.amount ?? 0),
    itemCount: Number(input.itemCount ?? 0),
    orderCount: Number(input.orderCount ?? 0),
    recentEventCount: Number(input.recentEventCount ?? 0),
    sessionVelocity: Number(input.sessionVelocity ?? 0),
    accountChurnCount: Number(input.accountChurnCount ?? 0),
    couponRedemptionCount: Number(input.couponRedemptionCount ?? 0),
    couponRedemptionTarget: Number(input.couponRedemptionTarget ?? 1),
    deviceFingerprint: input.deviceFingerprint as string | undefined,
  });
}
