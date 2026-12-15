export interface RetentionResult { retained: number; retentionPct: number; lostPct: number; lost: number }
/** Retention rate = (end - new) / start x 100. */
export function retention(start: number, end: number, added: number): RetentionResult | null {
  const retained = end - added;
  if (retained < 0 || retained > start) return null;
  return { retained, retentionPct: (retained / start) * 100, lost: start - retained, lostPct: ((start - retained) / start) * 100 };
}
