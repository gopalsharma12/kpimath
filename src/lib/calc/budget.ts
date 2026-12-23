export interface BudgetInput {
  revenueGoal: number;
  aov: number;
  /** Share of paid clicks that become orders, in percent. */
  convPct: number;
  /** Average cost per click. */
  cpc: number;
  months?: number | null;
}
export interface BudgetResult {
  orders: number;
  clicks: number;
  budget: number;
  budgetPctOfRevenue: number;
  roas: number;
  cpa: number;
  perMonth: number | null;
}

/** Work backwards: revenue goal / AOV = orders; orders / conversion rate = clicks; clicks x CPC = budget. */
export function planBudget({ revenueGoal, aov, convPct, cpc, months }: BudgetInput): BudgetResult {
  const orders = revenueGoal / aov;
  const clicks = orders / (convPct / 100);
  const budget = clicks * cpc;
  return {
    orders,
    clicks,
    budget,
    budgetPctOfRevenue: (budget / revenueGoal) * 100,
    roas: revenueGoal / budget,
    cpa: budget / orders,
    perMonth: months ? budget / months : null,
  };
}

/** What a fixed ad budget can bring in at the same conversion rate, click cost and order value. */
export function fromAdBudget(budget: number, aov: number, convPct: number, cpc: number): { orders: number; revenue: number } {
  const orders = (budget / cpc) * (convPct / 100);
  return { orders, revenue: orders * aov };
}
