export interface FunnelStep { from: number; to: number; ratePct: number; dropPct: number }
export interface FunnelResult { overallPct: number; steps: FunnelStep[]; biggestDrop: number }

/**
 * counts: stage totals from the top of the funnel down (at least 2). Each stage is expected to be <= the one before.
 * Returns the overall rate (last / first), each step's rate and the index of the step that loses the largest share.
 */
export function funnel(counts: number[]): FunnelResult {
  const steps: FunnelStep[] = [];
  for (let i = 1; i < counts.length; i++) {
    const ratePct = counts[i - 1] > 0 ? (counts[i] / counts[i - 1]) * 100 : 0;
    steps.push({ from: i - 1, to: i, ratePct, dropPct: 100 - ratePct });
  }
  let biggestDrop = 0;
  steps.forEach((s, i) => { if (s.dropPct > steps[biggestDrop].dropPct) biggestDrop = i; });
  return { overallPct: (counts[counts.length - 1] / counts[0]) * 100, steps, biggestDrop };
}
