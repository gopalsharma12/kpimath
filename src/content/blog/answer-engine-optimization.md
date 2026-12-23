---
title: "Answer engine optimization (AEO): how to do it, with examples"
seoTitle: "Answer Engine Optimization (AEO): How to Do It"
answer: "Answer engine optimization (AEO) is the work of making your page the source an answer is built from, in featured snippets, AI Overviews, AI Mode and chat assistants. For Google it is still SEO: be indexed, answer the question clearly, add something others do not have, and keep facts current. No special file or markup is needed."
description: "What answer engine optimization is, how Google picks the pages it links in AI answers, seven steps to follow, and which popular AEO tips you can skip."
date: 2026-12-23
category: seo-aeo-geo
tags: [aeo, answer engine optimization, ai overviews, featured snippets, seo]
author: gopal
sources:
  - title: "Google Search Central: Optimizing your website for generative AI features on Google Search"
    url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
  - title: "Google Search Central: Attribution and factuality in Search generative AI features"
    url: "https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality"
  - title: "Google Search Central Blog: How to be heard within the AI search conversation (1 December 2026)"
    url: "https://developers.google.com/search/blog/2026/12/the-ai-search-conversation"
  - title: "Google Search Central: Featured snippets and your website"
    url: "https://developers.google.com/search/docs/appearance/featured-snippets"
  - title: "Google Search Central: Control how your content is used for generative AI at Google"
    url: "https://developers.google.com/search/docs/fundamentals/gen-ai-controls"
  - title: "Search Console Help: Generative AI performance report"
    url: "https://support.google.com/webmasters/answer/16984139"
  - title: "Search Console Help: Search generative AI control"
    url: "https://support.google.com/webmasters/answer/16908024"
faq:
  - q: "What is answer engine optimization in simple words?"
    a: "It means writing and maintaining a page so that search engines and AI assistants can use it to answer a question, and link to it. The page still has to be found, trusted and useful, which is why it overlaps heavily with SEO."
  - q: "Is AEO different from SEO?"
    a: "For Google Search, not really. Google says optimizing for generative AI search is still SEO. The difference is where you look for the result: a link inside an answer, not only a position in a list."
  - q: "Do I need schema markup for AEO?"
    a: "Not for Google's AI features. Google says structured data is not required for generative AI search and there is no special markup to add. It is still worth using for rich results such as products and reviews."
  - q: "Does llms.txt help with AI answers?"
    a: "Not in Google Search, which ignores it. Google says having one neither helps nor harms you. Other services may read it, so keeping one is optional."
  - q: "How do I measure AEO?"
    a: "Use the Generative AI performance report in Google Search Console. It shows clicks, impressions and click-through rate from AI Overviews and AI Mode by page, country and device. It does not cover the Gemini app or other companies' assistants."
  - q: "How long does AEO take to work?"
    a: "Nobody can give you an honest number. Google has to crawl the page again first, and even then it does not guarantee that it will index or show it. Record a starting point, change a few pages, and compare the same pages over several weeks."
  - q: "Can I stop Google using my page in AI answers?"
    a: "Yes. A setting in Search Console excludes a whole site from AI Overviews and AI Mode, and Google says it is not a ranking signal for the rest of Search. For a single page or passage, use nosnippet or data-nosnippet, which also remove normal snippets."
draft: true
---

A lot of AEO advice is ordinary SEO with a higher price. Some of it contradicts what Google has published. This guide keeps the parts you can check, shows what a better answer looks like on a real kind of page, and tells you which jobs to cross off your list.

If you only want the difference between the three acronyms, read [SEO vs AEO vs GEO](/blog/seo-vs-aeo-vs-geo/). This page is about doing the work.

## What is answer engine optimization?

Answer engine optimization is the practice of making a page easy to use as the source of a direct answer. The "answer engine" can be a featured snippet, an AI Overview, Google's AI Mode, or an assistant such as ChatGPT or Perplexity.

The aim is different from classic ranking in one way. You are not only trying to be one of the links. You want to be the page the answer leans on, with your link beside it.

## How does Google choose which pages an AI answer links to?

Google [describes the process](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality) in its documentation. In plain words:

1. **It searches.** Google starts from its normal ranked results for the question.
2. **It searches again.** The system may run several related searches at once. Google calls this query fan-out. Its example: a question about a lawn full of weeds can also trigger "best herbicides for lawns" and "remove weeds without chemicals".
3. **It writes from what it found,** using text from those pages.
4. **It links the pages that support the answer,** weighing relevance, quality and a mix of sources.

![Four steps from question to linked source: normal search, related searches, writing the answer from pages, linking the pages that support it](/images/guides/aeo-how-answers-are-built.svg)
*Every step starts from the search index. A page that is not indexed cannot be used.*

Two things follow. If you are nowhere in normal search, AEO tricks will not rescue you. And you can be linked for a question you never targeted, because your page answered one of the related searches well.

## What does a good answer look like?

Here is an invented example. A shop page about delivery times starts like this:

> **Before:** "At our store we know how important it is to receive your order quickly. That is why our dedicated team works around the clock with trusted partners to bring you a smooth delivery experience."

More than thirty words in, you still do not know when the parcel arrives. Now the same page after a rewrite:

> **After:** "Orders placed before 2 pm on a weekday arrive in 2 to 3 working days in the UK. Northern Ireland and the Scottish Highlands take 4 to 5. We do not deliver on Sundays."

The second version can be quoted on its own. It has a number, a condition and an exception. A person skimming the page benefits just as much as a machine, which is the point.

**A quick test:** copy your first two sentences into an empty message and send them to a colleague with no context. If they can tell what question you were answering, the passage works.

## How to do AEO in seven steps

1. **Choose questions you have a right to answer.** Look through customer emails, sales calls and the queries in Search Console. Prefer ones where you know something other sites do not.
2. **Check that the page can be used.** It has to be indexed and allowed to show a snippet. Your site also has to be included in the Search generative AI setting in Search Console, which is on by default.
3. **Answer near the top.** Give the short answer first, then the reasons, the exceptions and the detail.
4. **Add something only you have.** Your own test, a price you paid, a photo, a table you worked out. Google calls this non-commodity content and says it will likely influence your presence in AI answers more than anything else in its guide.
5. **Show where facts come from.** Name the source and the date beside the claim, and say who wrote the page.
6. **Put it in text, then add images or video that help.** Google says one in five AI Mode searches uses voice, images or documents.
7. **Keep it true.** Fix facts when they change. Google advises against changing the date on a page unless the content has really changed.

One page can answer several related questions. You do not need a page for each wording. Google says that making separate pages for every variation, mainly to influence rankings or AI answers, breaks its [scaled content abuse policy](https://developers.google.com/search/docs/essentials/spam-policies).

## What can you skip?

Popular AEO guides often tell you to add schema to everything and split text into small chunks. [Google's own guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) has a section on what you do not need to do. Test yourself on it before you read the table.

<div class="widget" data-widget="sorter" data-a="Worth doing" data-b="Skip it"><h3>Game: worth doing or skip it?</h3><p class="widget-sub">Eight AEO tips you will find online. The answers follow Google's published guidance for Google Search.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="b" data-why="Google Search ignores llms.txt. It neither helps nor harms.">Create an llms.txt file so Google's AI can read the site</li><li data-answer="a" data-why="Only indexed pages that can show a snippet are eligible to be linked.">Check that the page is indexed</li><li data-answer="b" data-why="There is no requirement to break content into tiny pieces. Google can find the relevant part of a longer page.">Split every page into tiny chunks</li><li data-answer="a" data-why="First-hand experience is Google's own example of content that stands out.">Add results from a test you ran yourself</li><li data-answer="b" data-why="Google says seeking inauthentic mentions is not as helpful as it might seem, and its systems block spam.">Pay for mentions of your brand on other sites</li><li data-answer="a" data-why="Google advises checking pages for errors and updating them when facts change.">Update a price that is now wrong</li><li data-answer="b" data-why="Doing this mainly to manipulate answers breaks the scaled content abuse policy.">Publish 50 pages for 50 wordings of one question</li><li data-answer="a" data-why="Search Console reports clicks, impressions and CTR from AI Overviews and AI Mode.">Look at the Generative AI report in Search Console</li></ol></div>

| Common tip | What Google says about Google Search |
| --- | --- |
| Add an llms.txt file | Ignored. No help, no harm |
| Add special schema for AI | Not needed. [Schema markup](/blog/schema-markup/) is still useful for rich results |
| Cut content into chunks | Not required. There is no ideal page length |
| Rewrite in a special "AI style" | Not needed. Synonyms are understood |
| Collect mentions wherever you can | Unhelpful if they are not genuine |

These answers are about Google. Other assistants run their own systems, with their own crawlers. Our guide to [generative engine optimization](/blog/generative-engine-optimization/) covers those.

## How do you measure AEO?

Open Search Console and look for the [Generative AI performance report](https://support.google.com/webmasters/answer/16984139). It shows how often your pages were linked in AI Overviews and AI Mode, how many clicks came from them, and the click-through rate. If the report is missing, your site probably has too few impressions there yet.

Try this routine once a month:

1. Sort pages by impressions, highest first.
2. Mark any page with many impressions and few clicks.
3. Search its main question and read the answer Google shows.
4. Ask what a reader would still need from you after reading it. A tool, a full table, a photo, a worked example? Put that on the page and make it obvious.

A low click-through rate is not always a failure. Some questions end with the answer. The [guide to AI Overview clicks in Search Console](/blog/search-console-ai-overview-ai-mode-clicks/) explains the numbers, and the [CTR calculator](/tools/ctr-calculator/) helps you compare pages.

For other assistants, look at referral traffic in your analytics. It will miss people who read the answer and never click, so treat it as a minimum.

## Can you opt out?

Yes, and since 31 August 2026 the control is available to every site. Pick the narrowest one that does the job:

![Three ways to limit use in AI answers, from one passage to the whole site: data-nosnippet for a passage, nosnippet for a page, and the Search Console setting for a site](/images/guides/aeo-opt-out-controls.svg)
*From one passage to a whole site. Blocking Google-Extended is separate and does not remove you from AI Overviews.*

Think before using the site-wide setting. You disappear from those features completely, links included, and other sites will still answer the question.

## Tick off your page

<div class="widget" data-widget="checklist"><h3>Try it: 8-point AEO check</h3><p class="widget-sub">Open one of your own pages beside this list. Your ticks are not saved.</p><ul class="checklist"><li><label><input type="checkbox"><span>The page is indexed (check with URL Inspection in Search Console).</span></label></li><li><label><input type="checkbox"><span>No nosnippet rule blocks the part I want quoted.</span></label></li><li><label><input type="checkbox"><span>The first two sentences answer the main question by themselves.</span></label></li><li><label><input type="checkbox"><span>It includes a number, condition or exception, not only a general statement.</span></label></li><li><label><input type="checkbox"><span>At least one thing here cannot be found on competing pages.</span></label></li><li><label><input type="checkbox"><span>Facts have a source and a date.</span></label></li><li><label><input type="checkbox"><span>A named author, with a page about them.</span></label></li><li><label><input type="checkbox"><span>I wrote down today's clicks and impressions, so I can compare later.</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

<!-- [OWNER] Optional: 3 to 5 sentences on a page you changed for AI answers and what Search Console showed before and after, even if nothing moved. Delete this comment when filled. -->

## Where to start this week

Take one page that already gets impressions in Search Console. Rewrite its first two sentences, add one thing only you know, correct anything out of date, and note the date. Then leave it for a few weeks. One page done properly will teach you more than a new tool subscription.
