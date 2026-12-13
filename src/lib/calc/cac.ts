export interface CacInput {
  marketing: number;
  sales?: number;
  other?: number;
  customers: number;
}
export interface CacResult {
  total: number;
  /** Blended CAC: all acquisition costs / new customers. */
  cac: number;
  /** Marketing spend only / new customers. */
  marketingOnlyCac: number;
  /** Share of total cost, in percent (0 when total is 0). */
  shares: { marketing: number; sales: number; other: number };
}

export function cac({ marketing, sales = 0, other = 0, customers }: CacInput): CacResult {
  const total = marketing + sales + other;
  const share = (n: number) => (total > 0 ? (n / total) * 100 : 0);
  return {
    total,
    cac: total / customers,
    marketingOnlyCac: marketing / customers,
    shares: { marketing: share(marketing), sales: share(sales), other: share(other) },
  };
}
