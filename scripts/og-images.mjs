/**
 * Draws a 1200x630 share image for every live calculator and guide into public/og/.
 * Run after adding a page or changing its title: `npm run og`
 * Only draws missing images; `npm run og -- --all` redraws every one.
 * Needs Playwright with Chromium, which is not a dependency of this site. If it is missing:
 * `npm i --no-save playwright && npx playwright install chromium`
 * Pages without an image fall back to /og-image.png (see src/lib/og.ts).
 */
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { TOOLS } from '../src/data/tools.ts';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const all = process.argv.includes('--all');
const font = readFileSync('node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2').toString('base64');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Guides whose first formula is not the main one.
const FORMULA = {
  'ltv-calculation': 'order value × orders per year × years',
  'break-even-point-formula': 'fixed costs ÷ contribution margin',
  'how-much-does-google-ads-cost': 'clicks needed × CPC',
};

const pages = TOOLS.filter((t) => t.live).map((t) => ({ out: `tools/${t.slug}`, kind: 'Free calculator', title: t.name, formula: t.formula }));
for (const file of readdirSync('src/content/blog').filter((f) => /\.mdx?$/.test(f) && !f.startsWith('_'))) {
  const text = readFileSync(`src/content/blog/${file}`, 'utf8');
  const front = text.split('---')[1];
  const field = (k) => front.match(new RegExp(`^${k}: *["']?(.*?)["']? *$`, 'm'))?.[1];
  if (field('draft') === 'true') continue;
  const formula = FORMULA[file.replace(/\.mdx?$/, '')] ?? text.match(/class="formula">([^<]+)</)?.[1].trim();
  pages.push({ out: `blog/${field('slug') ?? file.replace(/\.mdx?$/, '')}`, kind: 'Guide', title: field('title'), formula: formula && formula.length <= 60 ? formula : undefined });
}

const html = (p) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:S;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:400 900}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;padding:64px 72px;background:#2340ff;color:#fff;font-family:S;display:flex;flex-direction:column}
.kind{font-size:30px;font-weight:600}
h1{font-size:${p.title.length > 44 ? 66 : 84}px;line-height:1.05;letter-spacing:-.025em;font-weight:800;margin:24px 0 auto;text-wrap:balance}
.f{align-self:flex-start;background:#ffd23f;color:#0d1330;font-weight:700;font-size:${(p.formula ?? '').length > 42 ? 32 : 42}px;padding:18px 28px;border-radius:14px;white-space:nowrap}
.b{font-size:34px;font-weight:800;margin-top:34px}
</style><p class="kind">${p.kind}</p><h1>${esc(p.title)}</h1>${p.formula ? `<p class="f">${p.formula}</p>` : ''}<p class="b">kpimath.com</p>`;

const todo = pages.filter((p) => all || !existsSync(`public/og/${p.out}.png`));
mkdirSync('public/og/tools', { recursive: true });
mkdirSync('public/og/blog', { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const p of todo) {
  await tab.setContent(html(p));
  await tab.evaluate(() => document.fonts.ready);
  const fits = await tab.evaluate(() => document.documentElement.scrollHeight <= 630 && [...document.querySelectorAll('h1,.f')].every((e) => e.getBoundingClientRect().right <= 1128));
  if (!fits) { console.error(`Text does not fit: ${p.out}`); process.exitCode = 1; }
  await tab.screenshot({ path: `public/og/${p.out}.png` });
}
await browser.close();
console.log(`${todo.length} share images drawn, ${pages.length} pages in total.`);
