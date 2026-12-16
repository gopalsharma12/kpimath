export interface NrrResult { nrrPct: number; grrPct: number; endMrr: number; net: number }
/** NRR = (start + expansion - contraction - churn) / start; GRR leaves out expansion. */
export function nrr(start: number, expansion: number, contraction: number, churned: number): NrrResult {
  const end = start + expansion - contraction - churned;
  return { nrrPct: (end / start) * 100, grrPct: ((start - contraction - churned) / start) * 100, endMrr: end, net: end - start };
}
