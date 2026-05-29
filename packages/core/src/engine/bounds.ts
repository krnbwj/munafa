export interface Bounds {
  minPercent: number;
  maxPercent: number;
  maxAbsolute?: number;
}

export function clampPercent(value: number, bounds: Bounds): number {
  const capped = Math.min(bounds.maxPercent, Math.max(bounds.minPercent, value));
  return Math.round(capped * 10) / 10;
}

export function percentToAbsolute(amount: number, percent: number): number {
  return Math.round(((amount * percent) / 100) * 100) / 100;
}

export function respectAbsoluteCap(amount: number, percent: number, maxAbsolute?: number): number {
  if (!maxAbsolute) return percent;
  const abs = percentToAbsolute(amount, percent);
  if (abs <= maxAbsolute) return percent;
  return clampPercent((maxAbsolute / amount) * 100, { minPercent: 0, maxPercent: 100 });
}
