export interface ClvInput {
  /** Average order value. */
  aov: number;
  /** Purchases per customer per year. */
  frequency: number;
  /** Expected customer lifespan in years. Takes priority over churn. */
  lifespanYears?: number | null;
  /** Annual churn rate in percent (0 < churn <= 100). Lifespan = 100 / churn. */
  annualChurnPct?: number | null;
  /** Gross margin in percent (0 < margin <= 100). */
  marginPct?: number | null;
}
export interface ClvResult {
  lifespanYears: number;
  lifespanFromChurn: boolean;
  annualRevenue: number;
  revenueClv: number;
  /** Present only when a margin was given. */
  profitClv: number | null;
}

/** Simple (undiscounted) CLV = AOV x purchases per year x lifespan, optionally x gross margin. */
export function clv(i: ClvInput): ClvResult | null {
  let lifespanYears: number;
  let fromChurn = false;
  if (i.lifespanYears != null && i.lifespanYears > 0) {
    lifespanYears = i.lifespanYears;
  } else if (i.annualChurnPct != null && i.annualChurnPct > 0) {
    lifespanYears = 100 / i.annualChurnPct;
    fromChurn = true;
  } else {
    return null;
  }
  const annualRevenue = i.aov * i.frequency;
  const revenueClv = annualRevenue * lifespanYears;
  const profitClv = i.marginPct != null ? (revenueClv * i.marginPct) / 100 : null;
  return { lifespanYears, lifespanFromChurn: fromChurn, annualRevenue, revenueClv, profitClv };
}
