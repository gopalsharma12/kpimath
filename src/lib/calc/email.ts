export interface EmailInput {
  sent: number;
  /** Clicks as a percentage of emails sent. */
  clickPct: number;
  /** Orders as a percentage of clicks. */
  convPct: number;
  aov: number;
  /** Total cost of the campaign or program. */
  cost: number;
  /** Gross margin in percent; when given, a profit-based ROI is also returned. */
  marginPct?: number | null;
}
export interface EmailResult {
  clicks: number;
  orders: number;
  revenue: number;
  /** (revenue - cost) / cost x 100. Null when cost is 0. */
  roiRevenuePct: number | null;
  grossProfit: number | null;
  /** (gross profit - cost) / cost x 100. */
  roiProfitPct: number | null;
  revenuePerEmail: number;
  costPerOrder: number | null;
}

export function emailRoi({ sent, clickPct, convPct, aov, cost, marginPct }: EmailInput): EmailResult {
  const clicks = sent * (clickPct / 100);
  const orders = clicks * (convPct / 100);
  const revenue = orders * aov;
  const grossProfit = marginPct != null ? revenue * (marginPct / 100) : null;
  return {
    clicks,
    orders,
    revenue,
    roiRevenuePct: cost > 0 ? ((revenue - cost) / cost) * 100 : null,
    grossProfit,
    roiProfitPct: grossProfit != null && cost > 0 ? ((grossProfit - cost) / cost) * 100 : null,
    revenuePerEmail: revenue / sent,
    costPerOrder: orders > 0 ? cost / orders : null,
  };
}
