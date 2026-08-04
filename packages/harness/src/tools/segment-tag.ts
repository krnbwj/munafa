/** Tag a shopper into a marketing segment from cart + CRM signals. */
export function segmentTag(input: {
  orderCount?: number;
  cartAmount?: number;
  tier?: string;
}): {
  tags: string[];
  primary: string;
} {
  const tags: string[] = [];
  const orderCount = Number(input.orderCount ?? 0);
  const amount = Number(input.cartAmount ?? 0);

  if (input.tier === "vip" || orderCount >= 10) tags.push("vip");
  else if (orderCount >= 2) tags.push("repeat");
  else tags.push("new");

  if (amount >= 5000) tags.push("high_aov");
  if (orderCount === 0) tags.push("first_cart");

  return { tags, primary: tags[0] ?? "new" };
}

export async function segment_tag(input: Record<string, unknown>) {
  return segmentTag({
    orderCount: input.orderCount != null ? Number(input.orderCount) : undefined,
    cartAmount: input.cartAmount != null ? Number(input.cartAmount) : undefined,
    tier: input.tier != null ? String(input.tier) : undefined,
  });
}
