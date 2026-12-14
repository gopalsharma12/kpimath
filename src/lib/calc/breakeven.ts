export interface BreakEvenInput {
  /** Average order value (what the customer pays, before ad cost). */
  aov: number;
  /** Product cost (COGS) per order. */
  cogs: number;
  /** Other variable costs per order: shipping, payment fees, packaging. */
  other?: number;
  /** Profit you want to keep, as a percentage of revenue (after ad spend). */
  targetProfitPct?: number | null;
}
export interface BreakEvenResult {
  profitPerOrder: number;
  marginPct: number;
  /** Break-even ROAS = 1 / margin. */
  breakEvenRoas: number;
  /** Highest ad cost per order that does not lose money = profit per order. */
  breakEvenCpa: number;
  /** ROAS needed to keep the target profit, or null when no target given or unreachable. */
  targetRoas: number | null;
  targetReachable: boolean;
}

/** Returns null when the margin is zero or negative (no ROAS can break even). */
export function breakEven({ aov, cogs, other = 0, targetProfitPct }: BreakEvenInput): BreakEvenResult | null {
  const profitPerOrder = aov - cogs - other;
  if (!(profitPerOrder > 0)) return null;
  const margin = profitPerOrder / aov;
  let targetRoas: number | null = null;
  let targetReachable = true;
  if (targetProfitPct != null) {
    const gap = margin - targetProfitPct / 100;
    if (gap > 0) targetRoas = 1 / gap;
    else targetReachable = false;
  }
  return { profitPerOrder, marginPct: margin * 100, breakEvenRoas: 1 / margin, breakEvenCpa: profitPerOrder, targetRoas, targetReachable };
}
