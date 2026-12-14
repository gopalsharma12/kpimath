export interface PaybackInput {
  cac: number;
  /** Revenue per customer per month. */
  monthlyRevenue: number;
  marginPct: number;
  /** Monthly churn in percent (optional). */
  churnPct?: number | null;
}
export interface PaybackResult {
  monthlyProfit: number;
  /** CAC / (monthly revenue x margin). */
  months: number;
  /** Months to payback when customers leave at the given churn rate; null if not given, Infinity if never. */
  monthsWithChurn: number | null;
  /** Lifetime gross profit per customer at that churn (monthly profit / churn), null if no churn given. */
  lifetimeProfit: number | null;
}

/** Returns null when monthly gross profit is zero or negative. */
export function payback({ cac, monthlyRevenue, marginPct, churnPct }: PaybackInput): PaybackResult | null {
  const monthlyProfit = monthlyRevenue * (marginPct / 100);
  if (!(monthlyProfit > 0)) return null;
  const months = cac / monthlyProfit;
  if (churnPct == null || churnPct <= 0) return { monthlyProfit, months, monthsWithChurn: null, lifetimeProfit: null };
  const c = churnPct / 100;
  const lifetimeProfit = monthlyProfit / c;
  let monthsWithChurn: number;
  if (c >= 1) monthsWithChurn = cac <= monthlyProfit ? 1 : Infinity;
  else if (cac >= lifetimeProfit) monthsWithChurn = Infinity;
  else monthsWithChurn = Math.log(1 - (cac * c) / monthlyProfit) / Math.log(1 - c);
  return { monthlyProfit, months, monthsWithChurn, lifetimeProfit };
}
