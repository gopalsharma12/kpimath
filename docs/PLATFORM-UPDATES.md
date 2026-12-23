# Platform updates watch

Weekly check (Mondays) for changes that affect advertisers or search traffic. Publish a guide only when a change is major, confirmed and likely to be searched. Prefer a few substantial guides to many short news posts.

## Sources to check (official first)
- Google Search Status Dashboard: https://status.search.google.com/summary (core, spam, helpful content updates)
- Google Search Central blog: https://developers.google.com/search/blog
- Google Ads Help release notes and the Ads Liaison / Google Ads blog
- Meta Business Help Centre and Meta for Business news
- Microsoft Advertising blog
- Secondary roundups (find leads only, never cite as the only source): jxtgroup weekly roundup, Search Engine Land, Search Engine Roundtable, PPC Land

## Publish rules
1. Category `platform-updates` (ads) or `seo-aeo-geo` (search and AI search).
2. Cite official pages only (platform dashboards, help centres, official blogs). Third-party roundups are for finding leads, never as sources. If no official page can be read, hold the guide.
3. Show "last checked" date in the text and set `updated` when facts change.
4. Real publish date only, never a future date.
5. Owner reviews and edits every guide before it goes live (editorial policy).
6. On go-live add keywords to docs/keywords-used.csv, rebuild the xlsx, run `python3 scripts/check-originality.py` and `npm run verify`.
