/** CPM = cost / impressions x 1,000. */
export function cpm(cost: number, impressions: number): number {
  return (cost / impressions) * 1000;
}

/** Cost of a number of impressions at a given CPM. */
export function costFromCpm(cpmValue: number, impressions: number): number {
  return (cpmValue * impressions) / 1000;
}

/** Impressions a budget buys at a given CPM. */
export function impressionsForBudget(budget: number, cpmValue: number): number {
  return (budget / cpmValue) * 1000;
}

/** CPC = CPM / (1,000 x CTR as a fraction). ctrPct is a percentage. */
export function cpcFromCpm(cpmValue: number, ctrPct: number): number {
  return cpmValue / (1000 * (ctrPct / 100));
}
