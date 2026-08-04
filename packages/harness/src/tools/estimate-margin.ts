/**
 * Estimate remaining margin headroom (0–1) for a cart before a discount fire.
 * Higher = more room to discount. Uses optional cost basis when provided.
 */
export function estimateMargin(input: {
  cartAmount: number;
  /** Estimated COGS as fraction of cart (default 0.45). */
  cogsRatio?: number;
  /** Soft target margin after discount (default 0.25). */
  targetMargin?: number;
  /** Proposed discount percent (optional). */
  proposedPercent?: number;
}): {
  headroom: number;
  estimatedCogs: number;
  estimatedGrossMargin: number;
  afterDiscountMargin: number;
  safe: boolean;
} {
  const amount = Math.max(0, Number(input.cartAmount) || 0);
  const cogsRatio = clamp01(input.cogsRatio ?? 0.45);
  const targetMargin = clamp01(input.targetMargin ?? 0.25);
  const proposed = Math.max(0, Number(input.proposedPercent ?? 0));

  const estimatedCogs = amount * cogsRatio;
  const estimatedGrossMargin = amount > 0 ? (amount - estimatedCogs) / amount : 0;
  const discounted = amount * (1 - proposed / 100);
  const afterDiscountMargin =
    amount > 0 ? (discounted - estimatedCogs) / Math.max(discounted, 1) : 0;

  // Headroom: how far above target margin we sit after a modest 10% probe
  const probe = amount * 0.9;
  const probeMargin = amount > 0 ? (probe - estimatedCogs) / Math.max(probe, 1) : 0;
  const headroom = clamp01((probeMargin - targetMargin) / Math.max(1 - targetMargin, 0.01));

  return {
    headroom,
    estimatedCogs: round2(estimatedCogs),
    estimatedGrossMargin: round2(estimatedGrossMargin),
    afterDiscountMargin: round2(afterDiscountMargin),
    safe: afterDiscountMargin >= targetMargin || proposed === 0,
  };
}

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}
