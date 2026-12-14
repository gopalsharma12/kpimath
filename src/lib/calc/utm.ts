export interface UtmParams {
  source: string;
  medium: string;
  campaign: string;
  id?: string;
  term?: string;
  content?: string;
}
export interface UtmResult { url: string | null; warnings: string[]; error?: string }

/** Lowercase, trim, and turn runs of spaces into hyphens. */
export function tidyValue(v: string): string {
  return v.trim().toLowerCase().replace(/\s+/g, '-');
}

const KEYS: [keyof UtmParams, string][] = [
  ['id', 'utm_id'], ['source', 'utm_source'], ['medium', 'utm_medium'], ['campaign', 'utm_campaign'], ['term', 'utm_term'], ['content', 'utm_content'],
];

/**
 * Add UTM parameters to a URL. Existing non-UTM parameters and the #fragment are kept;
 * existing utm_* parameters are replaced. Needs source, medium and campaign.
 */
export function buildUtmUrl(rawUrl: string, params: UtmParams, tidy = true): UtmResult {
  const warnings: string[] = [];
  const text = rawUrl.trim();
  if (!text) return { url: null, warnings, error: 'Enter the page URL.' };
  let u: URL;
  try {
    u = new URL(text);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Error('scheme');
  } catch {
    return { url: null, warnings, error: 'Enter a full URL that starts with https://, for example https://example.com/page.' };
  }
  const clean = (v: string | undefined) => {
    const t = (v ?? '').trim();
    if (!t) return '';
    if (tidy) return tidyValue(t);
    if (t !== t.toLowerCase()) warnings.push(`"${t}" has capital letters. Analytics treats Google and google as different values, so pick one style.`);
    if (/\s/.test(t)) warnings.push(`"${t}" contains spaces, which get encoded as %20. Hyphens are easier to read and report on.`);
    return t;
  };
  const values: Record<string, string> = {};
  for (const [k] of KEYS) values[k] = clean(params[k]);
  const missing = (['source', 'medium', 'campaign'] as const).filter((k) => !values[k]);
  if (missing.length) return { url: null, warnings, error: `Enter ${missing.map((m) => `utm_${m}`).join(', ')} to build the link.` };
  const replaced = [...u.searchParams.keys()].filter((k) => k.startsWith('utm_'));
  if (replaced.length) warnings.push('The URL already had UTM parameters, which were replaced.');
  for (const k of replaced) u.searchParams.delete(k);
  for (const [k, name] of KEYS) if (values[k]) u.searchParams.append(name, values[k]);
  if (u.hostname && /(^|\.)localhost$/.test(u.hostname)) warnings.push('This is a localhost address, which visitors cannot open.');
  const out = u.href.replace(/\+/g, '%20');
  return { url: out, warnings };
}
