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
