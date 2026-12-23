---
title: "AI Max for Google Ads: what it does and moving from DSA"
seoTitle: "Google Ads AI Max: How It Works, DSA Upgrade"
answer: "AI Max is a set of options inside Google Search campaigns, not a new campaign type. It finds extra searches, adjusts ad text and can send people to a different page on your site. New Search campaigns have it switched on by default, and Google will start moving Dynamic Search Ads to it automatically in February 2027."
description: "What AI Max for Google Ads does, which parts to switch on or off, how to test it, and how to prepare Dynamic Search Ads for the February 2027 upgrade."
date: 2026-12-23
tool: statistical-significance-calculator
category: google-ads
tags: [ai max, dynamic search ads, google ads, search campaigns, page feeds]
author: gopal
sources:
  - title: "Google blog: We're upgrading Dynamic Search Ads to AI Max"
    url: "https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/"
  - title: "Google Ads Help: How AI Max for Search campaigns works"
    url: "https://support.google.com/google-ads/answer/15910187"
  - title: "Google Ads Help: Set up AI Max for Search campaigns"
    url: "https://support.google.com/google-ads/answer/15909989"
  - title: "Google Ads Help: About AI Max for Search campaigns"
    url: "https://support.google.com/google-ads/answer/15910366"
  - title: "Google Ads Help: About Dynamic Search Ads"
    url: "https://support.google.com/google-ads/answer/2471185"
  - title: "Google Ads Help: Use a page feed"
    url: "https://support.google.com/google-ads/answer/7166527"
faq:
  - q: "What is AI Max in Google Ads?"
    a: "It is a group of features for Search campaigns: search term matching, text customization and final URL expansion. They widen the searches you can appear for, adapt the ad text and choose a landing page from your site. You can switch parts of it off."
  - q: "Is AI Max the same as Performance Max?"
    a: "No. AI Max works only inside Search campaigns, and you keep your keywords and ad groups. Performance Max is a separate campaign type that also runs on YouTube, Display, Gmail, Maps and Shopping."
  - q: "Is AI Max worth it?"
    a: "It depends on your account. Google reports typical gains of 14% more conversions or value at a similar cost, from its own 2025 data for non-retail advertisers. Treat that as a reason to test, not as a forecast for you."
  - q: "When will Dynamic Search Ads end?"
    a: "Google has said automatic upgrades from Dynamic Search Ads to AI Max will begin in February 2027. The first date was September 2026, and Google moved it after advertisers asked for more time. Check the notices in your account, because dates can change again."
  - q: "How do I turn AI Max off?"
    a: "Open the campaign settings, choose AI Max and switch it off. You can also leave it on and turn off search term matching for one ad group, or text customization and final URL expansion for the campaign."
  - q: "Do I need keywords with AI Max?"
    a: "Keep them. They tell the system what you sell, and an exact match keyword that is identical to the search gets priority. AI Max can also match without keywords by using your ads and pages, which is how it replaces Dynamic Search Ads."
draft: true
---

If you created a Search campaign recently and did not change anything, AI Max is probably on. Google ticks it for new Search campaigns. That is reason enough to know what it does, whether you love automation or not.

There is a second group who should read this now: anyone still running Dynamic Search Ads. Your campaigns will be moved, and it is better to choose the settings yourself.

*Facts checked against Google's pages on 23 December 2026.*

## What is AI Max?

AI Max is an extra layer on a Search campaign. It has three main parts, and you can treat them as three separate decisions.

![The three parts of AI Max: search term matching decides who sees the ad, text customization decides what it says, final URL expansion decides where the click goes](/images/guides/ai-max-three-parts.svg)
*Who sees it, what it says, where they land.*

| Part | What Google may do | Where you switch it |
| --- | --- | --- |
| **Search term matching** | Show your ad for searches beyond your keywords, using broad match, your ads and your pages | Campaign, then each ad group |
| **Text customization** | Write headlines and descriptions from your site and existing ads | Campaign |
| **Final URL expansion** | Send the click to another page on your site that seems to fit better | Campaign, and it needs text customization on |

Google says these features need a conversion-based bidding strategy to work properly. With Maximize clicks, the system would look for more clicks, not better ones. The [bidding guide](/blog/google-ads-bidding-strategies/) explains the choices.

## Should you turn AI Max on?

Google's figure is 14% more conversions or conversion value at a similar cost, for advertisers outside retail. It comes from Google's own data, and it is an average. Some accounts did better, and some must have done worse.

Ask four questions instead:

1. **Is [conversion tracking](/blog/google-ads-conversion-tracking/) right?** If not, stop. More automation on wrong data gives you wrong results faster.
2. **Is the campaign limited by budget?** Google says AI Max will not be effective if it is. You cannot pay for the searches you have now.
3. **Are all your pages safe to send people to?** Think of old offers, job pages and blog posts.
4. **Are there things your ads must never say?** Medical, legal and finance businesses should be slow here.

### Game: leave it on or switch it off?

<div class="widget" data-widget="sorter" data-a="Leave on" data-b="Switch off"><h3>Game: on or off?</h3><p class="widget-sub">Each card names one AI Max part and one business. What would you do on day one?</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="b" data-why="An invented or stretched claim could break the rules of the profession.">Text customization, for a clinic that must approve every medical claim</li><li data-answer="a" data-why="Thousands of good, current pages is where automatic page choice helps most.">Final URL expansion, for a shop with 4,000 well-kept product pages</li><li data-answer="b" data-why="One page was built and tested for this offer. Other pages would spoil the test.">Final URL expansion, while you test a single landing page</li><li data-answer="b" data-why="It cannot tell good searches from bad ones without sales data.">Search term matching, in an account with no conversion tracking</li><li data-answer="a" data-why="Good tracking and spare budget are the two things it needs.">Search term matching, for a profitable campaign that never uses its full budget</li><li data-answer="b" data-why="Your brand ad group has one job. Turn matching off there and keep it elsewhere.">Search term matching, in the ad group for your own brand name</li></ol></div>

## What can you control?

More than most people think, but in different places:

- **URL exclusions** keep pages out. They work for the whole campaign and need final URL expansion on.
- **URL inclusions** name pages you want used. They belong to the ad group.
- **Brand exclusions** stop your ads showing next to brands you name.
- **Text guidelines** list words never to use and things to avoid saying.
- **Negative keywords** still matter. Keep adding them.
- **Locations of interest** reach people searching about a place, by ad group.

Two details that catch people out. If you **pin** headlines, the pins are not respected while final URL expansion is on. And if you switch AI Max off, your URL rules are ignored until you turn it on again.

## How do you test it fairly?

Do not turn it on and compare this month with last month. Seasons, prices and rivals change too. Use Google's experiment for AI Max, which splits the traffic so both versions run in the same weeks.

**An illustrative result:**

| | Without AI Max | With AI Max |
| --- | --- | --- |
| Cost | 2,000 | 2,300 |
| Sales | 50 | 56 |
| Cost per sale | 40.00 | 41.07 |

It looks like a win: 12% more sales at nearly the same cost each. Now look at only the extra part:

<p class="formula">Cost of each extra sale = extra cost ÷ extra sales</p>

300 ÷ 6 = **50**. If you earn 45 on a sale before ads, those six sales lost money, even though the average looks fine. This is the number to check before you say yes.

![Bars comparing 40 cost per sale without AI Max, 41 average with it, and 50 for each extra sale](/images/guides/ai-max-extra-sale-cost.svg)
*The average hides what the additional sales cost.*

And 50 against 56 sales may be chance. Run it until the difference is hard to explain by luck. The [significance calculator](/tools/statistical-significance-calculator/) helps with that.

### Read the search terms before the totals

The search terms report now marks matches that came from AI Max. Filter for them and read 50 lines. Are these people you would welcome in your shop? The report also shows the headline and the page they were given, so you can catch an odd combination early.

## What happens to Dynamic Search Ads?

Dynamic Search Ads read your website and create headlines without keywords. AI Max does the same job with more signals, so Google is folding one into the other.

| Date | What happens |
| --- | --- |
| April 2026 | Upgrade tools begin to appear |
| September 2026 | Automatically created assets and the campaign broad match setting start moving to AI Max |
| **February 2027** | Automatic upgrades of Dynamic Search Ads begin |

*From [Google's announcement](https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/), updated on 11 June 2026.*

In the automatic version, dynamic ad groups become standard ad groups and all three AI Max parts are switched on. Google says your existing URL controls are kept.

### How to prepare a DSA campaign

1. **Export the last 12 months** of search terms and landing pages. This is your record of what worked.
2. **Move the winners.** Any search that brings regular sales deserves its own keyword and ad.
3. **Look at your page rules.** Rules based on page title or page content become read-only after the upgrade. You can delete them but not edit them, so rebuild them as URL rules first.
4. **Run an experiment** if you have time. A campaign made only of dynamic ad groups cannot use the ready-made template, but a custom experiment works.
5. **Upgrade yourself** from the Dynamic Search Ads panel in the campaign settings. Old ads keep running until the new ones pass review.
6. **Watch the first two weeks** of search terms closely.

## What is a page feed, and do you still need one?

A page feed is a simple spreadsheet of the pages you want to advertise. It has two columns: the full page URL (shortened here) and an optional label.

| Page URL | Custom label |
| --- | --- |
| `example.com/sofas/oslo` | HIGH_MARGIN;IN_STOCK |
| `example.com/sofas/bergen` | HIGH_MARGIN |
| `example.com/sale/lamps` | CLEARANCE |

It is useful when only some of your pages deserve money. Google's page describes it for Dynamic Search Ads and Performance Max. A few rules save trouble: no duplicate URLs, no tracking codes in them, no redirects to another domain, and up to 20 labels a page. A new feed can take 2 to 14 days to be read, so do not upload it the night before a sale.

<!-- [OWNER] Optional: you said you have used Dynamic Search Ads. Add 3 to 5 sentences: what site, which pages worked, what surprised you in the search terms. Real numbers only. Delete this comment when filled. -->

## Your next ten minutes

Open every Search campaign, go to Settings and find AI Max. Write down whether each of the three parts is on. If you find one that nobody chose, now you can choose.

Hotels need AI Max for a different reason: their price ads are moving into it. That is explained in [Google hotel ads](/blog/google-hotel-ads/).
