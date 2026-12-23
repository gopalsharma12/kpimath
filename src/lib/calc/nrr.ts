export interface NrrResult { nrrPct: number; grrPct: number; endMrr: number; net: number }
/** NRR = (start + expansion - contraction - churn) / start; GRR leaves out expansion. */
export function nrr(start: number, expansion: number, contraction: number, churned: number): NrrResult {
  const end = start + expansion - contraction - churned;
  return { nrrPct: (end / start) * 100, grrPct: ((start - contraction - churned) / start) * 100, endMrr: end, net: end - start };
}
/** Yearly NRR or GRR (%) when the same rate repeats for every period of `months` months. */
export const annualised = (pct: number, months: number) => Math.pow(pct / 100, 12 / months) * 100;
/** Expansion needed to reach `targetPct` NRR with the same losses. Never below 0. */
export const expansionNeeded = (start: number, contraction: number, churned: number, targetPct: number) =>
  Math.max(0, start * (targetPct / 100) - start + contraction + churned);
