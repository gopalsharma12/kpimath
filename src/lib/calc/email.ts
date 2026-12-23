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

/** Orders needed to cover the cost, counting gross profit when a margin is given. */
export const breakEvenOrders = (cost: number, aov: number, marginPct?: number | null) => cost / (aov * ((marginPct ?? 100) / 100));

export interface RealResult { extraProfit: number; listLoss: number; net: number; roiPct: number }
/** Profit after leaving out orders that would have come anyway and the value of people who unsubscribed. */
export function realEmailProfit(i: { grossProfit: number; cost: number; sent: number; anywayPct: number; unsubPct: number; subscriberValue: number }): RealResult {
  const extraProfit = i.grossProfit * (1 - i.anywayPct / 100);
  const listLoss = i.sent * (i.unsubPct / 100) * i.subscriberValue;
  const net = extraProfit - listLoss - i.cost;
  return { extraProfit, listLoss, net, roiPct: (net / i.cost) * 100 };
}
