export interface AdsBudgetResult { clicks: number; monthly: number; daily: number; revenue: number | null; roas: number | null; cpa: number }
/** Budget needed for a conversion goal: clicks = conversions / CR; spend = clicks x CPC; daily = monthly / 30.4 (Google's monthly limit factor). */
export function adsBudget(conversions: number, crPct: number, cpc: number, valuePerConversion?: number | null): AdsBudgetResult {
  const clicks = conversions / (crPct / 100);
  const monthly = clicks * cpc;
  const revenue = valuePerConversion != null ? conversions * valuePerConversion : null;
  return { clicks, monthly, daily: monthly / 30.4, revenue, roas: revenue != null && monthly > 0 ? revenue / monthly : null, cpa: monthly / conversions };
}
