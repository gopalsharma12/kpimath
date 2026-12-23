# Page checklist: SEO, AEO and GEO

Every tool page and every blog post meets this list before it is published. Most of it is built into the page templates
(`ToolLayout.astro`, `PostLayout.astro`, `BaseLayout.astro`), so filling in the required fields produces it automatically.
`npm run verify` builds the site, runs `scripts/check-seo.mjs` and runs the calculator tests. Run it before every push.
Errors must be fixed; warnings are advice.

## Both tool pages and posts
- [ ] **Target keyword** comes from the approved keyword map. One main keyword per page, no overlap with another page.
- [ ] **Title** is 60 characters or fewer including the site name (use `seoTitle` for posts with long headlines). Main keyword first.
- [ ] **Meta description** is 70 to 155 characters, accurate, and states the main answer.
- [ ] **One H1**, with the target phrase. Headings below it follow a logical order (H2, then H3).
- [ ] **Answer first.** The first 2 to 3 sentences define the term and give the answer, formula or key number. (Tools: `intro`. Posts: `answer`.)
- [ ] **One clear definition sentence** for each key term, written to stand alone if quoted.
- [ ] **Worked example** whose numbers match the tool's logic.
- [ ] **FAQ** of 5 to 8 real questions. Each answer stands alone in 2 to 4 sentences. Shown on the page and in FAQPage schema.
- [ ] **Sources.** Every number, benchmark and rule has a source link (`sources`). Own method is labelled as the site's own. No invented statistics, quotes, stories or ratings.
- [ ] **Dates.** Visible "Last updated" date; the same date is in the schema (`updated`).
- [ ] **Author.** Byline with name linking to /about/, author box on posts, Person in the schema.
- [ ] **Internal links.** Links to the related tool, 2 to 3 related guides or calculators, in context. Links to tools that are not live yet stay plain text (the `ToolRef` component does this).
- [ ] **Schema matches visible content.** Never mark up something a visitor cannot see.
- [ ] **No ads** until the page has passed review.
- [ ] **Share image.** Run `npm run og` after adding a page, or `npm run og -- --all` after changing a title or formula, and commit the new file in `public/og/`.
- [ ] `npm run verify` shows 0 errors.

## Keyword tracker (standing rule)
- [ ] **Record the keywords.** In the same PR that makes a tool or guide live, add its row to `docs/keywords-used.csv`: type, page, URL, primary keyword, secondary keywords, global volume band, notes, SEO title, meta description, live date, status. A page that is built but not merged is listed with status `Not live (held)`; change it to `Live` when it merges.
- [ ] **Rebuild the spreadsheet.** Run `python3 scripts/keywords-xlsx.py /mnt/project-files/keyword-map/kpimath-keywords-used.xlsx` (needs openpyxl) so the file the owner opens matches the CSV. The CSV is the source of truth.

## Tool pages (built into `ToolLayout`)
- [ ] Schema: WebApplication, HowTo (the visible steps), FAQPage, BreadcrumbList, plus site-wide Organization and WebSite. No fake ratings.
- [ ] 3 to 5 how-to steps, a formula block, a worked example, interpretation of the result in plain English.
- [ ] Privacy note: inputs stay in the browser.
- [ ] Hand-calculated test cases in `tests/calc.test.ts` pass (at least three per tool).
- [ ] Works on a phone with no sideways scrolling. Keyboard and screen reader friendly: labels, error messages tied to fields.

## Blog posts (built into `PostLayout`)
- [ ] Front matter complete: `title`, `seoTitle` if long, `description`, `answer`, `date`, `category`, `tool`, `tags`, `sources`, `faq`.
- [ ] Schema: Article (author, datePublished, dateModified, citation), BreadcrumbList, FAQPage.
- [ ] Question-style H2s where natural; steps as numbered lists; comparisons as tables; formulas in their own line.
- [ ] Every `[OWNER]` slot filled with the owner's own example or data. No invented stories.
- [ ] fact-checker passed; no `[VERIFY]` markers left.
- [ ] Links to the matching tool in context, and the tool links back.

## Site level (automatic)
- Sitemap (`/sitemap-index.xml`), `robots.txt`, `llms.txt` and RSS are generated from the content. After `LAUNCHED = true` in `src/launch.mjs`, submit the sitemap in Google Search Console.
- `llms.txt` lists every live tool and post with its one-line answer. It is a convention, not a ranking factor, and nothing guarantees inclusion in AI answers.
- Review the top pages every quarter: refresh numbers, sources and the updated date.
