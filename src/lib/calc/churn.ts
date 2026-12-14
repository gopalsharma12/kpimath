export interface ChurnInput {
  start: number;
  lost: number;
  /** New customers added during the period (optional). */
  added?: number | null;
  /** Length of the period in months (default 1). */
  periodMonths?: number;
}
export interface ChurnResult {
  churnPct: number;
  retentionPct: number;
  /** Customers at the end, when new customers were given. */
  end: number | null;
  /** Average lifetime in the period's own units (1 / churn); null at 0% churn. */
  lifetimePeriods: number | null;
  monthlyChurnPct: number;
  annualChurnPct: number;
}

export function churn({ start, lost, added, periodMonths = 1 }: ChurnInput): ChurnResult {
  const c = lost / start;
  const monthly = 1 - Math.pow(1 - c, 1 / periodMonths);
  return {
    churnPct: c * 100,
    retentionPct: (1 - c) * 100,
    end: added != null ? start - lost + added : null,
    lifetimePeriods: c > 0 ? 1 / c : null,
    monthlyChurnPct: monthly * 100,
    annualChurnPct: (1 - Math.pow(1 - monthly, 12)) * 100,
  };
}
