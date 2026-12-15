export interface EngagementResult { byFollowersPct: number; byReachPct: number | null; byImpressionsPct: number | null }
/** Engagement rate = engagements / base x 100, for followers, reach or impressions. */
export function engagement(engagements: number, followers: number, reach?: number | null, impressions?: number | null): EngagementResult {
  return {
    byFollowersPct: (engagements / followers) * 100,
    byReachPct: reach ? (engagements / reach) * 100 : null,
    byImpressionsPct: impressions ? (engagements / impressions) * 100 : null,
  };
}
