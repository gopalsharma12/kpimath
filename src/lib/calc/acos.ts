/** ACOS = ad spend / ad sales; ROAS = 1 / ACOS. */
export const acosToRoas = (acosPct: number) => 100 / acosPct;
export const roasToAcos = (roas: number) => 100 / roas;
/** Total ACOS (TACOS): ad spend as a percentage of all sales, not only the sales ads brought in. */
export const tacos = (adSpend: number, totalSales: number) => (adSpend / totalSales) * 100;
