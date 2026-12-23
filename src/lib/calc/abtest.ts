import { normCdf, normInv } from './stats.ts';

export interface AbInput { visitorsA: number; conversionsA: number; visitorsB: number; conversionsB: number; confidencePct: number }
export interface AbResult {
  rateA: number; rateB: number; // fractions
  absDiff: number; // B - A, fraction
  relLift: number | null; // (B - A) / A, null when A = 0
  z: number;
  pValue: number; // two-sided
  significant: boolean;
  ciLow: number; ciHigh: number; // CI of B - A, fractions, unpooled
}

/** Two-proportion z-test with pooled proportion (NIST handbook 7.3.3), two-sided. */
export function abTest(i: AbInput): AbResult {
  const pA = i.conversionsA / i.visitorsA, pB = i.conversionsB / i.visitorsB;
  const pooled = (i.conversionsA + i.conversionsB) / (i.visitorsA + i.visitorsB);
  const se = Math.sqrt(pooled * (1 - pooled) * (1 / i.visitorsA + 1 / i.visitorsB));
  const diff = pB - pA;
  const z = se === 0 ? 0 : diff / se;
  const pValue = se === 0 ? 1 : 2 * (1 - normCdf(Math.abs(z)));
  const alpha = 1 - i.confidencePct / 100;
  const seU = Math.sqrt((pA * (1 - pA)) / i.visitorsA + (pB * (1 - pB)) / i.visitorsB);
  const zc = normInv(1 - alpha / 2);
  return { rateA: pA, rateB: pB, absDiff: diff, relLift: pA > 0 ? diff / pA : null, z, pValue, significant: pValue < alpha, ciLow: diff - zc * seU, ciHigh: diff + zc * seU };
}

/** Sample ratio mismatch: chance of a visitor split this uneven if the test really sent half to each version (chi-square, 1 df). */
export function splitPValue(visitorsA: number, visitorsB: number): number {
  return Math.min(1, 2 * (1 - normCdf(Math.abs(visitorsA - visitorsB) / Math.sqrt(visitorsA + visitorsB))));
}

export interface SampleInput { baselinePct: number; relLiftPct: number; confidencePct: number; powerPct: number; dailyVisitors?: number | null; versions?: number }
export interface SampleResult { targetPct: number; perVariant: number; total: number; days: number | null }

/** n per group = 2 (z_{1-a/2} + z_{1-b})^2 pbar (1 - pbar) / (p1 - p2)^2 (Penn State STAT 509, equal groups). Two-sided. `versions` includes the control. */
export function sampleSize(i: SampleInput): SampleResult | null {
  const p1 = i.baselinePct / 100;
  const p2 = p1 * (1 + i.relLiftPct / 100);
  if (!(p2 > 0 && p2 < 1) || p1 === p2) return null;
  const versions = i.versions ?? 2;
  // Bonferroni: share the error rate between the comparisons with the control.
  const alpha = (1 - i.confidencePct / 100) / (versions - 1);
  const beta = 1 - i.powerPct / 100;
  const zs = normInv(1 - alpha / 2) + normInv(1 - beta);
  const pbar = (p1 + p2) / 2;
  const perVariant = Math.ceil((2 * zs * zs * pbar * (1 - pbar)) / ((p1 - p2) * (p1 - p2)));
  const total = perVariant * versions;
  return { targetPct: p2 * 100, perVariant, total, days: i.dailyVisitors ? Math.ceil(total / i.dailyVisitors) : null };
}
