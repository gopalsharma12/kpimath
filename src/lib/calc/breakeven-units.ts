export interface BepResult { units: number; unitsRounded: number; revenue: number; marginPerUnit: number; marginPct: number }
/** Break-even units = (fixed costs + target profit) / (price - variable cost per unit). Null when price <= variable cost. */
export function breakEvenPoint(fixed: number, price: number, variable: number, targetProfit = 0): BepResult | null {
  const m = price - variable;
  if (m <= 0) return null;
  const units = (fixed + targetProfit) / m;
  const unitsRounded = Math.ceil(units - 1e-9);
  return { units, unitsRounded, revenue: unitsRounded * price, marginPerUnit: m, marginPct: (m / price) * 100 };
}
