export interface EngagementResult { byFollowersPct: number; byReachPct: number | null; byImpressionsPct: number | null }
/** Engagement rate = engagements / base x 100, for followers, reach or impressions. */
export function engagement(engagements: number, followers: number, reach?: number | null, impressions?: number | null): EngagementResult {
  return {
    byFollowersPct: (engagements / followers) * 100,
    byReachPct: reach ? (engagements / reach) * 100 : null,
    byImpressionsPct: impressions ? (engagements / impressions) * 100 : null,
  };
}

/** Average engagement rate per post against a fixed audience (followers or subscribers): engagements / posts / audience x 100. */
export function ratePerPost(engagements: number, audience: number, posts = 1): number {
  return (engagements / posts / audience) * 100;
}

/** Whole engagements needed to reach a target rate on a base (followers or views). */
export function engagementsNeeded(base: number, targetPct: number): number {
  return Math.ceil((base * targetPct) / 100 - 1e-9);
}
