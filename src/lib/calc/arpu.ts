export interface ArpuResult { arpu: number; arppu: number | null; payingSharePct: number | null }
export function arpu(revenue: number, users: number, payingUsers?: number | null): ArpuResult {
  return { arpu: revenue / users, arppu: payingUsers ? revenue / payingUsers : null, payingSharePct: payingUsers != null ? (payingUsers / users) * 100 : null };
}
