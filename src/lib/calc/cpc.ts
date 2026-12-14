export interface CpcResult {
  cpc: number;
  /** Cost per conversion; null when conversions were not given or are 0. */
  cpa: number | null;
  /** Conversion rate in percent (conversions / clicks); null when conversions not given. */
  conversionRatePct: number | null;
}

/** CPC = cost / clicks; CPA = cost / conversions. */
export function cpc(cost: number, clicks: number, conversions?: number | null): CpcResult {
  const hasConv = conversions != null;
  return {
    cpc: cost / clicks,
    cpa: hasConv && conversions > 0 ? cost / conversions : null,
    conversionRatePct: hasConv ? (conversions / clicks) * 100 : null,
  };
}
