export interface Currency { code: string; name: string; locale: string }

export const CURRENCIES: Currency[] = [
  { code: 'USD', name: 'US dollar', locale: 'en-US' },
  { code: 'EUR', name: 'Euro', locale: 'en-IE' },
  { code: 'GBP', name: 'British pound', locale: 'en-GB' },
  { code: 'INR', name: 'Indian rupee', locale: 'en-IN' },
  { code: 'AUD', name: 'Australian dollar', locale: 'en-AU' },
  { code: 'CAD', name: 'Canadian dollar', locale: 'en-CA' },
  { code: 'SGD', name: 'Singapore dollar', locale: 'en-SG' },
  { code: 'AED', name: 'UAE dirham', locale: 'en-AE' },
  { code: 'NZD', name: 'New Zealand dollar', locale: 'en-NZ' },
  { code: 'ZAR', name: 'South African rand', locale: 'en-ZA' },
  { code: 'JPY', name: 'Japanese yen', locale: 'en-US' },
  { code: 'NONE', name: 'No currency symbol', locale: 'en-US' },
];

const find = (code: string) => CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];

/** Use a true minus sign, and never show a negative zero ("-0.00"). */
const tidyMinus = (s: string) => (/[1-9]/.test(s) ? s.replace('-', '\u2212') : s.replace('-', ''));

/** Amounts under 0.10 keep up to 4 decimals, so a cost of 0.012 is not shown as 0.01. */
export function formatMoney(n: number, code: string): string {
  const c = find(code);
  const small = n !== 0 && Math.abs(n) < 0.1;
  if (c.code === 'NONE') {
    return tidyMinus(new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: small ? 4 : 2 }).format(n));
  }
  return tidyMinus(new Intl.NumberFormat(c.locale, { style: 'currency', currency: c.code, ...(small ? { maximumFractionDigits: 4 } : {}) }).format(n));
}

/** Fixed decimals by default (4.00); pass fixed=false to drop trailing zeros (2.5). */
export function formatNumber(n: number, digits = 2, fixed = true): string {
  return tidyMinus(new Intl.NumberFormat('en-US', {
    minimumFractionDigits: fixed ? digits : 0,
    maximumFractionDigits: digits,
  }).format(n));
}

export function currencySymbol(code: string): string {
  const c = find(code);
  if (c.code === 'NONE') return '';
  const part = new Intl.NumberFormat(c.locale, { style: 'currency', currency: c.code, currencyDisplay: 'narrowSymbol' })
    .formatToParts(0)
    .find((p) => p.type === 'currency');
  return part?.value ?? c.code;
}
