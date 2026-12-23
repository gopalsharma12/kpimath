/** CTR (%) = clicks / impressions x 100. Impressions must be > 0. */
export function ctr(clicks: number, impressions: number): number {
  return (clicks / impressions) * 100;
}

export interface CtrTarget {
  /** Clicks needed at this many impressions to reach the target CTR. */
  clicksNeeded: number;
  /** Actual clicks minus clicks needed (negative = shortfall). */
  gap: number;
  /** Impressions at which the current clicks would equal the target CTR. */
  impressionsAtTarget: number;
}

export function ctrTarget(clicks: number, impressions: number, targetPct: number): CtrTarget {
  const clicksNeeded = (impressions * targetPct) / 100;
  return { clicksNeeded, gap: clicks - clicksNeeded, impressionsAtTarget: clicks / (targetPct / 100) };
}

/** 95% Wilson score interval for a CTR, in percent. */
export function ctrRange(clicks: number, impressions: number): { low: number; high: number } {
  const z = 1.959964, p = clicks / impressions, z2 = z * z / impressions;
  const mid = (p + z2 / 2) / (1 + z2);
  const half = (z * Math.sqrt((p * (1 - p)) / impressions + z2 / (4 * impressions))) / (1 + z2);
  return { low: Math.max(0, mid - half) * 100, high: Math.min(1, mid + half) * 100 };
}
