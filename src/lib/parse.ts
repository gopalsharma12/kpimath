/**
 * Parse a number typed by a person anywhere in the world.
 * Returns null for blank input and NaN for anything that is not a number.
 * Accepts "12,400", "12400.50", "1,24,000" (Indian grouping), "1.234.567,89", "1,5", "4x", "25%", "$1,200".
 */
export function parseNumber(raw: string): number | null {
  let s = raw.trim().replace(/[\s '’_]/g, '').replace(/[$€£₹¥]/g, '').replace(/[x×%]+$/i, '');
  if (s === '') return null;
  if (!/^[-+]?[\d.,]+$/.test(s)) return NaN;

  const lastDot = s.lastIndexOf('.');
  const lastComma = s.lastIndexOf(',');
  if (lastDot >= 0 && lastComma >= 0) {
    // Both present: whichever comes last is the decimal mark.
    s = lastDot > lastComma ? s.replace(/,/g, '') : s.replace(/\./g, '').replace(',', '.');
  } else if (lastComma >= 0) {
    const commas = (s.match(/,/g) ?? []).length;
    if (commas > 1 || /^[-+]?\d{1,3},\d{3}$/.test(s)) s = s.replace(/,/g, '');
    else s = s.replace(',', '.');
  } else if (lastDot >= 0) {
    const dots = (s.match(/\./g) ?? []).length;
    if (dots > 1) s = s.replace(/\./g, '');
  }
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}
