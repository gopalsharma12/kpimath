# kpimath.com

Astro static site for KPI Math: marketing calculators and guides. Hosted on Cloudflare Pages.

## Commands
- `npm install` then `npm run dev` (local preview at http://localhost:4321)
- `npm run build` writes the site to `dist/`

## Cloudflare settings (Workers Builds)
- Config: `wrangler.jsonc` (static assets from `dist`)
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Environment variable: `NODE_VERSION` = `22`

## Switches (src/launch.mjs)
- `LAUNCHED = false`: every page is `noindex` and no sitemap is built. Set to `true` when the first tools and posts are live.
- `ADS_ENABLED = false`: ad slots render nothing. Set to `true` after AdSense approval and put the ad units in `src/components/AdSlot.astro`. Add `public/ads.txt` at application time.

## Adding content
- **Tool:** add `src/pages/tools/<slug>/index.astro` using `ToolLayout`, then set `live: true` for that slug in `src/data/tools.ts`.
- **Post:** copy `src/content/blog/_template.md` to `<slug>.md`, fill the front matter, set `draft: false`.
- Author details (photo, LinkedIn) live in `src/config.ts`.
