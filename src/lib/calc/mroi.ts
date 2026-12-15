export interface RoiResult { gain: number; net: number; roiPct: number; ratio: number }
/** Marketing ROI = (gain - cost) / cost. Gain is revenue minus product costs when those are given. */
export function marketingRoi(revenue: number, cost: number, productCosts = 0): RoiResult {
  const gain = revenue - productCosts;
  const net = gain - cost;
  return { gain, net, roiPct: (net / cost) * 100, ratio: gain / cost };
}
