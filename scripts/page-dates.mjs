// Last-changed dates for the sitemap, read from the same fields the pages show:
// `updated="..."` on tool pages, `updated` or `date` in guide front matter.
import { readdirSync, readFileSync, existsSync } from 'node:fs';

const TOOLS = new URL('../src/pages/tools/', import.meta.url);
const BLOG = new URL('../src/content/blog/', import.meta.url);

/** Map of URL path to ISO date. Pages without a known date are left out. */
export function pageDates() {
  const dates = new Map();
  for (const slug of readdirSync(TOOLS)) {
    const file = new URL(`${slug}/index.astro`, TOOLS);
    const d = existsSync(file) && readFileSync(file, 'utf8').match(/^\s*updated="(\d{4}-\d{2}-\d{2})"/m)?.[1];
    if (d) dates.set(`/tools/${slug}/`, d);
  }
  for (const name of readdirSync(BLOG)) {
    if (name.startsWith('_') || !/\.mdx?$/.test(name)) continue;
    const front = readFileSync(new URL(name, BLOG), 'utf8').split(/^---$/m)[1] ?? '';
    const d = (front.match(/^updated:\s*(\d{4}-\d{2}-\d{2})/m) ?? front.match(/^date:\s*(\d{4}-\d{2}-\d{2})/m))?.[1];
    if (d) dates.set(`/blog/${name.replace(/\.mdx?$/, '')}/`, d);
  }
  return dates;
}
