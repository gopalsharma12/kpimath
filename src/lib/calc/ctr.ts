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
