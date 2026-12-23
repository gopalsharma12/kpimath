// SEO / AEO / GEO checks on the built site. Run with `npm run verify` (build + checks) before every push.
// Errors fail the run (exit 1). Warnings are advice.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://kpimath.com';
const errors = [];
const warns = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warns.push(`${page}: ${msg}`);

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const decode = (s) => s.replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html') && !f.endsWith('404.html') && !f.startsWith(join(DIST, 'embed')));
const embedFiles = files.filter((f) => f.endsWith('.html') && f.startsWith(join(DIST, 'embed')));
const exists = (urlPath) => {
  const clean = decodeURI(urlPath);
  const rel = clean.replace(/^\//, '');
  return existsSync(join(DIST, rel)) && statSync(join(DIST, rel)).isFile() ? true : existsSync(join(DIST, rel, 'index.html'));
};
const titles = new Map();
const descs = new Map();
const launched = existsSync(join(DIST, 'sitemap-index.xml'));

for (const file of htmlFiles) {
  const urlPath = '/' + relative(DIST, file).replace(/index\.html$/, '');
  const page = urlPath;
  const html = readFileSync(file, 'utf8');
  const isTool = /^\/tools\/[^/]+\/$/.test(urlPath);
  const isPost = /^\/blog\/[^/]+\/$/.test(urlPath) && !urlPath.startsWith('/blog/category/');

  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;

  if (!title) err(page, 'missing <title>');
  if (!desc) err(page, 'missing meta description');
  if (canonical !== SITE + urlPath) err(page, `canonical is ${canonical}, expected ${SITE + urlPath}`);
  if (h1s !== 1) err(page, `expected exactly one <h1>, found ${h1s}`);
  if (launched && /noindex/.test(robots)) warn(page, 'noindex while the site is launched');
  if (title.length > 60 && (isTool || isPost)) warn(page, `title is ${title.length} characters (aim for 60 or fewer): "${title}"`);
  if (desc && desc.length < 70) err(page, `meta description is only ${desc.length} characters`);
  if (desc.length > 160) err(page, `meta description is ${desc.length} characters (limit 160)`);
  else if (desc.length > 155) warn(page, `meta description is ${desc.length} characters (aim for 155 or fewer)`);
  if (titles.has(title)) err(page, `duplicate title with ${titles.get(title)}`); else titles.set(title, page);
  if (descs.has(desc)) err(page, `duplicate meta description with ${descs.get(desc)}`); else descs.set(desc, page);

  // JSON-LD
  const types = new Set();
  const ld = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const j = JSON.parse(m[1]);
      for (const node of Array.isArray(j) ? j : [j]) { ld.push(node); types.add(node['@type']); }
    } catch (e) {
      err(page, `invalid JSON-LD: ${e.message}`);
    }
  }
  for (const t of ['Organization', 'WebSite', 'BreadcrumbList']) if (!types.has(t) && urlPath !== '/') {
    if (t !== 'BreadcrumbList') err(page, `missing ${t} schema`);
    else err(page, 'missing BreadcrumbList schema');
  }
  if (isTool) for (const t of ['WebApplication', 'HowTo', 'FAQPage']) if (!types.has(t)) err(page, `tool page missing ${t} schema`);
  if (isPost && !types.has('Article')) err(page, 'post missing Article schema');
  const art = ld.find((n) => n['@type'] === 'Article');
  for (const k of ['datePublished', 'dateModified']) if (art?.[k] && new Date(art[k]) > new Date()) err(page, `${k} is in the future: ${art[k].slice(0, 10)}`);
  if (/<!--\s*\[OWNER\]/.test(html)) err(page, 'internal [OWNER] note is visible in the page source');
  if (isPost && !html.includes('class="answer-box"')) err(page, 'post missing the answer-first summary box');
  if (isTool && !/Last updated/.test(html)) err(page, 'tool page missing visible "Last updated" date');
  if (isTool && !/id="sources-title"/.test(html)) err(page, 'tool page missing Sources section');

  // Schema must match visible content
  const faq = ld.find((n) => n['@type'] === 'FAQPage');
  if (faq) {
    const visible = decode(html);
    for (const q of faq.mainEntity) if (!visible.includes(`<summary>${q.name}</summary>`)) err(page, `FAQ question not visible on page: "${q.name}"`);
    const n = (html.match(/<details>/g) ?? []).length;
    if (n !== faq.mainEntity.length) err(page, `FAQ schema has ${faq.mainEntity.length} questions but page shows ${n}`);
  }
  const howto = ld.find((n) => n['@type'] === 'HowTo');
  if (howto) {
    const visible = decode(html);
    for (const st of howto.step) if (!visible.includes(`<li>${st.text}</li>`)) err(page, `HowTo step not visible on page: "${st.text.slice(0, 50)}"`);
  }
  if (isTool && faq && faq.mainEntity.length < 5) warn(page, `only ${faq.mainEntity.length} FAQs (aim for 5 to 8)`);

  // Share image
  const og = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  if (!og) err(page, 'missing og:image');
  else if (!existsSync(join(DIST, new URL(og).pathname))) err(page, `share image file is missing: ${og}`);
  else if ((isTool || isPost) && og.endsWith('/og-image.png')) warn(page, 'uses the default share image (run `npm run og`)');

  // Images and links
  for (const m of html.matchAll(/<img(?![^>]*\bwidth=)[^>]*src="\/images\/[^>]*>/g)) err(page, `image without width and height: ${m[0].slice(0, 80)}`);
  for (const m of html.matchAll(/<img(?![^>]*\balt=)[^>]*>/g)) err(page, `image without alt text: ${m[0].slice(0, 80)}`);
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const href = m[1];
    if (href.startsWith('/_astro/') || href === '/') continue;
    if (!exists(href)) err(page, `broken internal link: ${href}`);
  }
  for (const m of html.matchAll(/href="(https?:\/\/[^"]+)"/g)) {
    if (m[1].startsWith(SITE)) continue;
    if (!/rel="[^"]*noopener/.test(html.slice(m.index - 60, m.index + m[0].length + 60)) && isTool) warn(page, `external link without rel=noopener: ${m[1]}`);
  }
}

// Embedded calculators: out of search, and free of ads and tracking on other people's sites.
for (const file of embedFiles) {
  const page = '/' + relative(DIST, file).replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  if (!/<meta name="robots" content="noindex"/.test(html)) err(page, 'embed page must be noindex');
  if (/adsbygoogle|googletagmanager|consent-banner|__GA_ID/.test(html)) err(page, 'embed page must not load ads or analytics');
  if (!/id="result"/.test(html)) err(page, 'embed page has no calculator');
}
const toolPages = htmlFiles.filter((f) => /\/tools\/[^/]+\/index\.html$/.test(f)).length;
if (embedFiles.length !== toolPages) err('embed', `${embedFiles.length} embed pages for ${toolPages} tools`);
if (launched && readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8').includes('/embed/')) err('sitemap', 'lists embed pages');

// Site-level files
for (const f of ['robots.txt', 'llms.txt', 'rss.xml', 'favicon.svg', 'favicon.ico', 'favicon-96.png', 'logo.png']) if (!existsSync(join(DIST, f))) err('site', `missing /${f}`);
if (launched && !existsSync(join(DIST, 'sitemap-0.xml'))) err('site', 'missing sitemap-0.xml');
if (existsSync(join(DIST, 'llms.txt')) && launched) {
  const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  for (const f of htmlFiles) {
    const u = '/' + relative(DIST, f).replace(/index\.html$/, '');
    if (/^\/(tools|blog)\/[^/]+\/$/.test(u) && !u.startsWith('/blog/category/') && !llms.includes(SITE + u)) warn('llms.txt', `does not list ${u}`);
  }
}

console.log(`Checked ${htmlFiles.length} pages. ${errors.length} errors, ${warns.length} warnings.`);
for (const w of warns) console.log('  warn  ' + w);
for (const e of errors) console.log('  ERROR ' + e);
process.exit(errors.length ? 1 : 0);
