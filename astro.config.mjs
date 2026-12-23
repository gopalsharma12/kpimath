// @ts-check
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { LAUNCHED } from './src/launch.mjs';
import { pageDates } from './scripts/page-dates.mjs';

const dates = pageDates();

/**
 * Give guide diagrams a width and height (from the SVG viewBox), so text does not jump as they load,
 * and load every diagram after the first one lazily.
 * @param {string} html @param {string} root
 */
function sizeGuideImages(html, root) {
  let n = 0;
  return html.replace(/<img src="(\/images\/guides\/[^"]+\.svg)"(?![^>]*\bwidth=)/g, (tag, src) => {
    const box = readFileSync(join(root, src), 'utf8').match(/viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"/);
    if (!box) return tag;
    return `${tag} width="${Math.round(Number(box[1]))}" height="${Math.round(Number(box[2]))}"${n++ ? ' loading="lazy"' : ''} decoding="async"`;
  });
}

/** Guides keep `<!-- [OWNER] ... -->` notes in the source files. Remove them from the published HTML, and size the diagrams. */
const finishGuideHtml = {
  name: 'finish-guide-html',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const f of readdirSync(root, { recursive: true, encoding: 'utf8' })) {
        if (!f.endsWith('.html')) continue;
        const html = readFileSync(join(root, f), 'utf8');
        let clean = html.replace(/<!--\s*\[OWNER\][\s\S]*?-->\s*/g, '');
        clean = sizeGuideImages(clean, root);
        if (clean !== html) writeFileSync(join(root, f), clean);
      }
    },
  },
};

export default defineConfig({
  site: 'https://kpimath.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Until launch, the whole site is noindex, so no sitemap is published.
  integrations: [
    mdx(),
    ...(LAUNCHED
      ? [sitemap({
          filter: (page) => !new URL(page).pathname.startsWith('/embed/'),
          serialize(item) {
            const d = dates.get(new URL(item.url).pathname);
            return d ? { ...item, lastmod: d } : item;
          },
        })]
      : []),
    finishGuideHtml,
  ],
});
