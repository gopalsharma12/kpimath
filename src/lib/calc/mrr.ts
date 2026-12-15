export interface MrrResult { mrr: number; arr: number; lostPerMonth: number | null; lifetimeMonths: number | null; lifetimeRevenue: number | null }
export function mrr(customers: number, arpa: number, monthlyChurnPct?: number | null): MrrResult {
  const m = customers * arpa;
  const churn = monthlyChurnPct != null && monthlyChurnPct > 0 ? monthlyChurnPct / 100 : null;
  return { mrr: m, arr: m * 12, lostPerMonth: churn ? m * churn : null, lifetimeMonths: churn ? 1 / churn : null, lifetimeRevenue: churn ? arpa / churn : null };
}
