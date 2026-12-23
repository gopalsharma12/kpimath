/** ROAS = ad revenue / ad spend. All inputs in the same currency. */
export function roas(revenue: number, spend: number): number {
  return revenue / spend;
}

export interface TargetCheck {
  /** Revenue needed at this spend to hit the target ROAS. */
  revenueNeeded: number;
  /** Actual revenue minus revenue needed (negative = shortfall). */
  gap: number;
  /** Highest spend that still reaches the target at this revenue. */
  maxSpend: number;
}

export function targetCheck(revenue: number, spend: number, target: number): TargetCheck {
  const revenueNeeded = spend * target;
  return { revenueNeeded, gap: revenue - revenueNeeded, maxSpend: revenue / target };
}

/** Gross profit left after ad cost, with margin as a percentage of revenue before ads. */
export const profitAfterAds = (revenue: number, spend: number, marginPct: number) => revenue * (marginPct / 100) - spend;

/** Marginal ROAS: extra revenue per extra unit of spend between two periods. Null when spend did not change. */
export function marginalRoas(revenue: number, spend: number, prevRevenue: number, prevSpend: number): number | null {
  return spend === prevSpend ? null : (revenue - prevRevenue) / (spend - prevSpend);
}
