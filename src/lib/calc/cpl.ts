export interface CplResult { cpl: number; customers: number | null; costPerCustomer: number | null }
export function cpl(spend: number, leads: number, closeRatePct?: number | null): CplResult {
  const customers = closeRatePct != null ? leads * (closeRatePct / 100) : null;
  return { cpl: spend / leads, customers, costPerCustomer: customers != null && customers > 0 ? spend / customers : null };
}
/** Highest cost per lead that keeps the cost per customer at or below `maxCostPerCustomer`. */
export const maxCpl = (maxCostPerCustomer: number, closeRatePct: number) => maxCostPerCustomer * (closeRatePct / 100);
