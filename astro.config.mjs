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

/** Guides keep `<!-- [OWNER] ... -->` notes in the source files. Remove them from the published HTML. */
const stripOwnerNotes = {
  name: 'strip-owner-notes',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const f of readdirSync(root, { recursive: true, encoding: 'utf8' })) {
        if (!f.endsWith('.html')) continue;
        const html = readFileSync(join(root, f), 'utf8');
        const clean = html.replace(/<!--\s*\[OWNER\][\s\S]*?-->\s*/g, '');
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
          serialize(item) {
            const d = dates.get(new URL(item.url).pathname);
            return d ? { ...item, lastmod: d } : item;
          },
        })]
      : []),
    stripOwnerNotes,
  ],
});
