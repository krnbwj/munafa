/**
 * Customer lookup — uses cart payload + optional CRM memory fields.
 * Without a live CRM, derives tier from orderCount / amount heuristics.
 */
export function lookupCustomer(input: {
  userId: string;
  orderCount?: number;
  cartAmount?: number;
  crm?: {
    tier?: string;
    email?: string;
    phone?: string;
    ltv?: number;
  };
}): {
  userId: string;
  tier: "new" | "repeat" | "vip" | string;
  orderCount: number;
  loyaltyBoost: number;
  email?: string;
  phone?: string;
  ltv?: number;
  source: "crm" | "heuristic";
} {
  const orderCount = Number(input.orderCount ?? 0);
  if (input.crm?.tier) {
    const boost = input.crm.tier === "vip" ? 0.08 : input.crm.tier === "repeat" ? 0.03 : 0;
    return {
      userId: input.userId,
      tier: input.crm.tier,
      orderCount,
      loyaltyBoost: boost,
      email: input.crm.email,
      phone: input.crm.phone,
      ltv: input.crm.ltv,
      source: "crm",
    };
  }

  let tier: "new" | "repeat" | "vip" = "new";
  let loyaltyBoost = 0;
  if (orderCount >= 10 || (input.crm?.ltv ?? 0) > 50_000) {
    tier = "vip";
    loyaltyBoost = 0.08;
  } else if (orderCount >= 2) {
    tier = "repeat";
    loyaltyBoost = 0.03;
  } else if ((input.cartAmount ?? 0) > 5000) {
    // high first-cart AOV → soft boost, still "new"
    loyaltyBoost = 0.01;
  }

  return {
    userId: input.userId,
    tier,
    orderCount,
    loyaltyBoost,
    email: input.crm?.email,
    phone: input.crm?.phone,
    ltv: input.crm?.ltv,
    source: "heuristic",
  };
}

/** @deprecated registry wrapper */
export async function lookup_customer(input: Record<string, unknown>) {
  return lookupCustomer({
    userId: String(input.userId ?? "unknown"),
    orderCount: input.orderCount != null ? Number(input.orderCount) : undefined,
    cartAmount: input.cartAmount != null ? Number(input.cartAmount) : undefined,
    crm: input.crm as
      | { tier?: string; email?: string; phone?: string; ltv?: number; orderCount?: number }
      | undefined,
  });
}
