// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { LAUNCHED } from './src/launch.mjs';

export default defineConfig({
  site: 'https://kpimath.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Until launch, the whole site is noindex, so no sitemap is published.
  integrations: [mdx(), ...(LAUNCHED ? [sitemap()] : [])],
});
