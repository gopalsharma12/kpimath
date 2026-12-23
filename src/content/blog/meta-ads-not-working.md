---
title: "Meta ads not working? Find the broken part in four numbers"
seoTitle: "Meta Ads Not Working? How to Find the Cause"
answer: "First find out what kind of problem you have: the ad is not shown, is shown but not clicked, is clicked but nobody buys, or it used to work and stopped. Then compare four numbers with a good period: cost per thousand views, click rate, conversion rate and number of sales. The one that moved most shows you where to repair."
description: "Meta ads not working? Diagnose it with four numbers, see which part of the cost per sale changed, and know when it is only chance and not a fault."
date: 2026-12-23
tool: cpm-calculator
category: meta-ads
tags: [meta ads not working, facebook ads not delivering, creative fatigue, meta ads]
author: gopal
sources:
  - title: "Meta for Business: How Meta's ads system matches your ad to the right person (October 2026)"
    url: "https://business.meta.com/news/how-metas-ads-system-matches-your-ad-to-the-right-person/"
  - title: "Meta for Business: Demystifying creative diversification (December 2025)"
    url: "https://business.meta.com/news/demystifying-creative-diversification/"
  - title: "Meta for Business: Simplifying ad measurement (March 2026)"
    url: "https://business.meta.com/news/click-attribution/"
  - title: "Meta for Developers: Custom audience restrictions"
    url: "https://developers.facebook.com/docs/marketing-api/audiences/overview"
  - title: "Jon Loomer: Is the learning phase changing?"
    url: "https://www.jonloomer.com/qvt/is-the-learning-phase-changing/"
faq:
  - q: "Why are my Meta ads not spending?"
    a: "Usually the ad is still in review, a payment failed, the audience is tiny, or a cost limit is lower than what a result really costs. The Delivery column names the first two directly."
  - q: "Why did my Meta ads suddenly stop working?"
    a: "Look for a date. Compare the days before and after and ask what changed on it: the website, the price, the tracking, your own edits. If nothing did, it may be chance or a tired ad."
  - q: "How long should I wait before I change anything?"
    a: "Until you have at least 10, better 20 results, or have spent three times what a sale may cost without a single one. Before that you are reacting to luck."
  - q: "What does learning limited mean?"
    a: "The ad set gets too few results to settle, usually fewer than about 50 a week. It is not a fault and not a penalty. Fewer ad sets help more than more edits."
  - q: "Does duplicating the ad set help?"
    a: "Sometimes the copy does better for a few days, often by chance. It does not repair a weak offer, a broken Pixel or a slow page."
  - q: "How do I know if an ad is worn out?"
    a: "The same people see it more and more often, and the click rate falls while the price per view stays about the same. Then you need a new idea, not a new headline."
draft: true
---

"Meta ads are not working" can mean four completely different things. The cure for one makes the others worse. Somebody whose Pixel is broken builds new videos. Somebody whose video is worn out rebuilds the website.

So before you touch anything: find the broken part. That takes ten minutes and a calculator.

## Which of the four problems do I have?

![Not shown: check review, payment, limits. Not clicked: the ad. Clicked but no sale: page, price, tracking. Used to work: compare two periods](/images/guides/meta-not-working-four-doors.svg)
*Start from the left. The first "no" is your door.*

| What you see | Where to look | Where not to look |
| --- | --- | --- |
| Hardly any spend | Review, payment, cost limit | The ad picture |
| Views, but no clicks | The ad and the offer | The website |
| Clicks, but no sales | Page, price, tracking, objective | The audience |
| Was good, now bad | What changed, and when | Everything at once |

If the website of Ads Manager itself does not load, it is not your campaign. Try a private window, then look at Meta's status page.

## Why is my ad not being shown?

Go through this list from top to bottom. It is sorted by how fast you can check it.

1. **Delivery column.** "In review", "Rejected" or "Payment failed" stand there in plain words.
2. **Dates and limits.** An end date in the past. An account limit that was reached in spring and forgotten.
3. **A blocked audience.** Meta stops lists that suggest illness or money trouble. A campaign with such a list no longer runs properly.
4. **A cost limit that is too low.** You allow 15 per sale, but it really costs 28. Meta then rather shows nothing. Remove the limit for a week and see what a sale costs.
5. **An audience that is too small.** Three thousand people in one town are soon used up.

Money rarely fixes this. If point 4 is the cause, a bigger budget changes nothing, because the brake is somewhere else.

## Why does nobody click?

Then the ad does not say quickly enough why somebody should stop. You do not need a table for that, just a test: show it to somebody for two seconds and take the phone away. Ask what is for sale. If they do not know, you know.

The usual answer is "test more versions", and then come five headlines over the same photo. This does little. Meta groups ads that look alike and treats them as one. What helps is a **different reason to buy**. How that looks is shown in the guide to [Meta ads audiences](/blog/meta-ads-audiences/).

## Why do people click and not buy?

There are four suspects. Ask them in this order:

**1. Is the sale counted at all?** Buy something yourself. Does the purchase appear in Events Manager, once and with the right amount? If your shop has orders and Meta has none, there is nothing wrong with the ads. The [Meta Pixel guide](/blog/meta-pixel/) shows how to check.

**2. Did you order clicks?** With the objective Traffic, Meta finds people who click. More on that in [Meta ads objectives](/blog/meta-ads-objectives/).

**3. Does the page keep the promise?** The ad shows the green jacket for 79. The click leads to 212 jackets. Open the ad on your phone, tap it, and buy. Count how often you had to think.

**4. Is it the offer?** Delivery 12, arrives in nine days, no returns. No campaign can repair that. By the way, Meta also asks buyers afterwards. Late parcels and surprise fees lower the quality of your ads and so raise your price.

## It used to work. What happened?

Now it gets interesting, because now you have a comparison. A sale consists of three parts:

<p class="formula">Cost per sale = CPM ÷ 1,000 ÷ click rate ÷ conversion rate</p>

An invented shop for lunch boxes paid 30 per sale in October and 51 in November. The owner wants to replace all the ads. Let us look first:

![Price per thousand views 5% up, click rate 4% worse, conversion rate 36% worse. The page is the cause, not the ad](/images/guides/meta-not-working-which-part.svg)
*Two parts hardly moved. One fell off a cliff.*

| | October | November |
| --- | --- | --- |
| Cost per 1,000 views | 10.00 | 10.50 |
| Click rate | 1.20% | 1.15% |
| Conversion rate | 2.8% | **1.8%** |
| Cost per sale | 30 | 51 |

If only the first two had changed, a sale would cost about 33. The rest comes from the conversion rate. So something happened *after* the click. In this case, a new plugin had moved the "Buy" button below the reviews. New ads would have cost two weeks and changed nothing.

Put your own numbers into the [CPM calculator](/tools/cpm-calculator/) and the [conversion rate calculator](/tools/conversion-rate-calculator/).

| What moved | Most likely | First step |
| --- | --- | --- |
| CPM up, rest the same | Season, more competition | Compare with last year, wait |
| Click rate down | Worn-out ad | A new idea |
| Conversion rate down | Page, price, stock, tracking | Buy from yourself |
| All a little worse | Often chance | Next section |

*One trap in 2026:* since the spring, Meta only counts sales after a click on the *link* as click sales. Likes and saves moved into another column. If you compare with a period before that, part of the drop may only be the new way of counting.

<div class="widget" data-widget="quiz"><h3>Game: detective</h3><p class="widget-sub">Four accounts, before and after. Who did it?</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="1"><p>CPM 8 and 8. Click rate 1.6% and 0.8%. Conversion rate 3% and 3%.</p><ul><li>The ad</li><li>The website</li><li>The season</li></ul><p class="quiz-why">Half as many people click, and those who do buy as before.</p></div><div class="quiz-q" data-correct="3"><p>CPM 9 in October, 17 in the last week of November. Everything else the same.</p><ul><li>The ad</li><li>The Pixel</li><li>The season</li></ul><p class="quiz-why">Around Black Friday everybody wants the same views. That passes.</p></div><div class="quiz-q" data-correct="2"><p>Clicks as always. Since Tuesday, zero sales in Meta. The shop has its usual 14 orders a day.</p><ul><li>The offer</li><li>The tracking</li><li>The audience</li></ul><p class="quiz-why">People still buy. Only the message about it is missing.</p></div><div class="quiz-q" data-correct="2"><p>CPM 10, click rate 1%, conversion rate 2%. What does a sale cost?</p><ul><li>5</li><li>50</li><li>500</li></ul><p class="quiz-why">1,000 views cost 10 and bring 10 clicks, so 1 per click. 50 clicks make one sale.</p></div></div>

## Is it broken at all, or just chance?

This is the question nobody likes. If you have about 10 sales a week, then a week with 5 and a week with 16 are both still normal, without anything having changed.

![With 10 sales a week on average, weeks between 4 and 17 are normal. With 50, weeks between 37 and 64](/images/guides/meta-not-working-chance.svg)
*Range in which about 19 of 20 weeks fall, calculated. The fewer sales, the wilder it looks.*

So a week with 6 after a week with 13 is no proof of anything. Look at four weeks together. Small accounts are often "repaired" to death: every Monday a change, every Monday a new learning phase, and in the end nobody knows what worked.

I would act at once if something is technically broken, or if three times the allowed cost per sale is gone without a single sale. For everything else, I would wait for 20 sales.

## What should I not do?

- **Change everything at once.** Then you will never know what it was.
- **Double the budget** so that Meta "learns faster". A broken page sells no better with more visitors.
- **Copy the campaign ten times.** One copy will be ahead by chance. A week later it is not.
- **Open a new account** after a rejection. This can cost you the old one as well.

<div class="widget" data-widget="sorter" data-a="Act today" data-b="Wait and watch"><h3>Game: act or wait?</h3><p class="widget-sub">Your sale may cost 40. You usually have about 10 a week.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="b" data-why="With an average of 10, that is well within the normal range.">7 sales this week, 12 last week</li><li data-answer="a" data-why="That is technical. Every day of waiting costs data.">The purchase event has been missing since yesterday</li><li data-answer="b" data-why="One day says nothing. Not even close.">Yesterday: 30 spent, no sale</li><li data-answer="a" data-why="More than three times the limit, and nothing. Something is wrong.">130 spent since Monday, 90 clicks, no sale</li><li data-answer="b" data-why="A label, not a fault. As long as the cost is right, let it run.">Status "Learning limited", a sale costs 34</li><li data-answer="a" data-why="You pay for visitors who cannot buy.">The bestseller is out of stock, and the ad is running</li></ol></div>

<!-- [OWNER] Optional: an account that "stopped working" and what the cause was in the end, with the numbers before and after. Delete this comment when filled. -->

## The ten-minute check

<div class="widget" data-widget="checklist"><h3>In this order</h3><p class="widget-sub">Stop at the first line you cannot tick. That is the place.</p><ul class="checklist"><li><label><input type="checkbox"><span>Delivery column shows no warning, payment is fine</span></label></li><li><label><input type="checkbox"><span>I bought something myself and Meta saw it once</span></label></li><li><label><input type="checkbox"><span>Objective and performance goal are what I really want</span></label></li><li><label><input type="checkbox"><span>Product in stock, price and delivery as in the ad</span></label></li><li><label><input type="checkbox"><span>I compared CPM, click rate and conversion rate with a good month</span></label></li><li><label><input type="checkbox"><span>I looked at more than 20 sales, not at one week</span></label></li><li><label><input type="checkbox"><span>I am changing one thing, and I wrote down the date</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Write the three numbers of your best month next to those of the last four weeks. Work out for each how many percent it has moved. The biggest one gets your afternoon. The other two get left alone.
