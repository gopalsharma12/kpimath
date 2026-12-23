---
title: "Technical SEO: what it is and what to check first"
seoTitle: "Technical SEO: What to Check, in Order"
answer: "Technical SEO is the work that lets a search engine find, read and store your pages. Check it in this order: can Google reach the page, is the page allowed in the index, is it the main version, and is it quick and stable on a phone. If an early step fails, later work on that page changes nothing."
description: "Technical SEO in plain words: the four checks in the right order, what Search Console messages mean, and which fixes small sites can skip."
date: 2026-12-23
tool: ctr-calculator
category: seo-aeo-geo
tags: [technical seo, crawling, indexing, core web vitals, search console, robots.txt]
author: gopal
sources:
  - title: "Google Search Central: Google Search technical requirements"
    url: "https://developers.google.com/search/docs/essentials/technical"
  - title: "Google Search Central: Block Search indexing with noindex"
    url: "https://developers.google.com/search/docs/crawling-indexing/block-indexing"
  - title: "Google Search Central: Introduction to robots.txt"
    url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro"
  - title: "Google Search Central: How to specify a canonical URL"
    url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"
  - title: "Google Search Central: Core Web Vitals and Google search results"
    url: "https://developers.google.com/search/docs/appearance/core-web-vitals"
  - title: "Google Search Central: Page experience in Google Search results"
    url: "https://developers.google.com/search/docs/appearance/page-experience"
  - title: "Google: Optimize your crawl budget"
    url: "https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget"
  - title: "Search Console Help: Page indexing report"
    url: "https://support.google.com/webmasters/answer/7440203"
faq:
  - q: "What is the difference between technical SEO and on-page SEO?"
    a: "Technical SEO makes sure a search engine can reach, read and store the page. On-page SEO is about what the page says: the title, the headings, the answer and the links. A page needs both, but the technical part comes first."
  - q: "Is technical SEO hard?"
    a: "The checks are not. You can do most of them in Search Console without code. Some fixes need a developer, such as redirects on the server or a slow theme. On WordPress, Shopify or Wix many basics are already handled."
  - q: "Do I need a perfect PageSpeed score?"
    a: "No. Google says that chasing a perfect score only for SEO may not be the best use of your time. Aim for good Core Web Vitals, then go back to the content."
  - q: "How often should I do a technical SEO audit?"
    a: "For a small site I would look at the Page indexing report once a month and run a full crawl twice a year. Always check after a redesign, a move to a new domain or a change of theme."
  - q: "Do I need an llms.txt file?"
    a: "Not for Google. Google says these files are not needed for Search and neither help nor harm your visibility. Other services may use them, so keep one if it costs you nothing."
  - q: "What does \"Crawled - currently not indexed\" mean?"
    a: "Google read the page and decided not to store it, at least for now. It is common and not always a problem. If the page matters, make it more useful and link to it from your stronger pages."
draft: true
---

Most technical SEO lists have 50 or more points, and they give a missing image description the same weight as a page that Google cannot open. This one is short and in order. Start at the top and stop where something breaks.

## What is technical SEO?

It is everything that happens before Google judges your words. Google needs to find the page, open it, understand it and store it. Only a stored page can appear in results.

![Four gates a page must pass: reached, allowed, main version, good to use](/images/guides/technical-seo-four-gates.svg)
*A page that fails at gate one never gets to gate two.*

Google's own minimum is only three lines long:

1. Googlebot is not blocked.
2. The page works, which means the server answers with the code 200.
3. The page has content that can be indexed.

Meeting all three makes a page **eligible**. Google adds that indexing is still not guaranteed.

## Gate 1: can Google reach the page?

Open [Search Console](https://search.google.com/search-console/about), paste the address into URL Inspection and read the answer. That one test covers most of this section.

If the page is not found or cannot be fetched, look at these causes:

- **No links.** Google finds most pages by following links. It needs a real link, one with an `<a>` tag and an address in it. A button that only runs a script may never be followed.
- **A block in robots.txt.** One leftover line, `Disallow: /`, closes the whole site.
- **An error code.** Pages that answer 404 or 500 are not indexed.
- **A login or a firewall.** Googlebot does not sign in. Some security tools stop bots, including the good ones.

A **sitemap** helps here too. It is a list of the addresses you want indexed, with at most 50,000 in one file. Google ignores the `priority` and `changefreq` values in it. It uses the `lastmod` date only when that date is reliably true, so do not set every page to today.

## Gate 2: is the page allowed in the index?

A page can be open to visitors and still tell Google to stay away. The usual reason is this line in the page's head:

```html
<meta name="robots" content="noindex">
```

Developers add it while a site is being built, and then the site goes live with it. If a new site gets no impressions after some weeks, look for this first.

Here is the trap that catches many people. **Do not block a page in robots.txt and add noindex as well.** If Google cannot open the page, it never sees the noindex, and the address can still show up in results without a description.

| You want to | Use | Not |
| --- | --- | --- |
| Keep a page out of results | `noindex`, and let Google crawl it | robots.txt |
| Keep a page private | A password | robots.txt or `noindex` |
| Stop bots loading endless filter pages | robots.txt | `noindex` |
| Join two similar pages | A canonical link | robots.txt |
| Move a page for good | A 301 redirect | A 302 redirect |

<div class="widget" data-widget="sorter" data-a="robots.txt" data-b="noindex" data-c="Redirect"><h3>Game: which tool for the job?</h3><p class="widget-sub">Six situations, three tools.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="b" data-why="Visitors still need it, so it stays open. Searchers do not, so it stays out of the index.">A thank-you page people see after they order</li><li data-answer="c" data-why="A 301 sends people and signals to the new address.">A guide that moved to a new address</li><li data-answer="a" data-why="Millions of combinations waste the crawler's time and your server's.">A calendar that creates a new page for every day, forever</li><li data-answer="b" data-why="Google must be able to open it to read the noindex.">A thin tag page you do not want in results</li><li data-answer="c" data-why="Pick one version and send the other one there.">The site opens with www and without www</li><li data-answer="a" data-why="For images, robots.txt does keep files out of Google's results. That is different from web pages.">A folder of images you do not want in Google Images</li></ol></div>

## Gate 3: is it the main version?

One page often has several addresses. `/shoes`, `/shoes?color=red` and `/shoes?utm_source=mail` can all show the same thing. Google groups them and picks one, the **canonical** page.

You can tell Google which one you prefer. By strength, the signals are:

1. **A redirect** to the main address. Strong.
2. **A canonical link** in the head of the page. Strong.
3. **Being in the sitemap.** Weak.

They add up, so point all three at the same address. Link to that address inside your site too. The common mistake is a mix: the sitemap says one thing, the canonical link another.

It is not an emergency if you have none of this. Google says a site will likely do fine without a stated preference. Tagged campaign links are the everyday case, and a canonical link on the clean page takes care of them. You can make such links with the [UTM builder](/tools/utm-builder/).

## Gate 4: is it good to use on a phone?

Google uses the mobile version of your pages for indexing and ranking. If text or links are missing on the phone version, they are missing for Google.

Then comes speed, measured with three numbers from real visitors:

| Core Web Vital | In plain words | Good |
| --- | --- | --- |
| LCP | How long until the main picture or text shows | Within 2.5 seconds |
| INP | How long the page takes to react to a tap | Under 200 milliseconds |
| CLS | How much things jump around while loading | Under 0.1, a score and not seconds |

How much does this matter for rankings? Google confirms that its ranking systems use Core Web Vitals. It also says good numbers do not guarantee a top place, and that it will show the most relevant page even if the experience is poor.

So I would treat speed like clean windows in a shop. Dirty ones cost you customers. Very clean ones do not make people buy.

The usual fixes: smaller images, a width and height on every image and ad slot, and fewer scripts from chat tools, pop-ups and old trackers.

## What do Search Console's messages mean?

The Page indexing report lists the reasons why pages are not in the index. Some look alarming and are fine.

![Search Console messages sorted into three groups: usually fine, look into it, and fix it now](/images/guides/technical-seo-search-console-messages.svg)
*If the page should be in Google, the right column comes first.*

| Message | Meaning | What to do |
| --- | --- | --- |
| Page with redirect | The address sends people elsewhere | Nothing, if you planned it |
| Alternate page with canonical tag | A copy that points to the main page | Nothing |
| Not found (404) | The page is gone | Redirect it if there is a good replacement |
| Soft 404 | The page says "not found" or is nearly empty, but the server says 200 | Return a real 404 or add content |
| Discovered - currently not indexed | Google knows the address but has not opened it yet | Link to it from strong pages and wait |
| Crawled - currently not indexed | Google read it and did not store it | Improve it or merge it with a similar page |
| Excluded by noindex | The page asked to be left out | Remove the tag if that was a mistake |

Do not aim for 100%. Google says plainly that you should not expect every address to be indexed, only the main version of each important page.

<!-- [OWNER] Optional: kpimath's own index numbers from Search Console (pages submitted, pages indexed, the messages you saw and what you did). Real numbers from this site would be a strong example here. Delete this comment when filled. -->

## What can a small site ignore?

- **Crawl budget.** Google wrote its guide for sites with over a million pages, or over 10,000 that change daily. If your pages get crawled soon after you publish them, you can skip it.
- **"Toxic" scores and SEO grades in tools.** They are the tool's opinion. Google does not use them.
- **llms.txt for Google.** It has no effect there, good or bad.
- **Speed scores from 90 to 100.** Spend that week on a page people need.
- **The "three clicks from the home page" rule.** It is a handy habit, and I could not find it in Google's documentation. What counts is that each important page has links from related pages.

## A 15-minute check for this week

<div class="widget" data-widget="checklist"><h3>Your first technical check</h3><p class="widget-sub">Free, no code needed.</p><ul class="checklist"><li><label><input type="checkbox"><span>Search Google for site:yourdomain.com. Do your main pages appear?</span></label></li><li><label><input type="checkbox"><span>Test your three most important pages in URL Inspection</span></label></li><li><label><input type="checkbox"><span>Open yourdomain.com/robots.txt and look for "Disallow: /"</span></label></li><li><label><input type="checkbox"><span>Type your address with and without www, and with http. All should end at one address</span></label></li><li><label><input type="checkbox"><span>Read the reasons in the Page indexing report and compare them with the table above</span></label></li><li><label><input type="checkbox"><span>Open the Core Web Vitals report. Note only the pages marked poor</span></label></li><li><label><input type="checkbox"><span>Load your best page on your own phone, on mobile data</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

For a larger site, a crawler such as Screaming Frog finds broken links and missing titles in minutes. The free version covers 500 addresses. See [which SEO tools you need](/blog/seo-tools/).

<div class="widget" data-widget="quiz"><h3>Quiz: find the fault</h3><p class="widget-sub">Three short cases.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>A page is blocked in robots.txt and also has noindex. It still appears in Google, without a description. Why?</p><ul><li>Google ignores noindex</li><li>Google was not allowed to open the page, so it never saw the noindex</li><li>The sitemap is too old</li></ul><p class="quiz-why">Remove the robots.txt rule, let Google crawl the page, and the noindex will work.</p></div><div class="quiz-q" data-correct="3"><p>A shop has a speed score of 97 and no impressions at all. What do you check first?</p><ul><li>Image sizes</li><li>The number of keywords</li><li>Whether the pages are indexed</li></ul><p class="quiz-why">No impressions means Google is not showing the pages. Speed is the last gate, not the first.</p></div><div class="quiz-q" data-correct="1"><p>The report shows 40 addresses as "Page with redirect" after you moved to https. What now?</p><ul><li>Nothing, this is expected</li><li>Remove the redirects</li><li>Request indexing for all 40</li></ul><p class="quiz-why">The old addresses should redirect. Check that the new ones are indexed.</p></div></div>

## Next step

Once pages are found, stored and quick, the technical part is done and the rest is about being useful. Add [schema markup](/blog/schema-markup/) where Google still shows something for it, then work on the answers themselves with the guide to [answer engine optimization](/blog/answer-engine-optimization/). If your pages do appear but few people click, check your [click-through rate](/tools/ctr-calculator/).
