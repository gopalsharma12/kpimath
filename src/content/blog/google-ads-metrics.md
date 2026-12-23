---
title: "Google Ads metrics explained: what to check, and in which order"
seoTitle: "Google Ads Metrics Explained With Examples"
answer: "Start at the end. Look at what a sale costs (cost per conversion) or what you get back (conversion value divided by cost). Only if that is bad, go one step back: is the click too expensive, or do too few visitors buy? Click-through rate and impression share help you find the cause. They do not tell you if the campaign pays."
description: "The Google Ads metrics that matter, how they connect, and how to find what went wrong. With formulas, one worked campaign and a game to practise on."
date: 2026-12-23
tool: roas-calculator
category: ad-metrics
tags: [google ads metrics, cost per conversion, conversion rate, impression share, roas]
author: gopal
sources:
  - title: "Google Ads Help: Use data to optimize your Search campaigns"
    url: "https://support.google.com/google-ads/answer/9451527"
  - title: "Google Ads Help: Understand your conversion tracking data"
    url: "https://support.google.com/google-ads/answer/6270625"
  - title: "Google Ads Help: About impression share"
    url: "https://support.google.com/google-ads/answer/2497703"
  - title: "Google Ads Help: Get impression share data"
    url: "https://support.google.com/google-ads/answer/7103314"
  - title: "Google Ads Help: About top and absolute top metrics"
    url: "https://support.google.com/google-ads/answer/7501826"
faq:
  - q: "What is the most important metric in Google Ads?"
    a: "Conversion value divided by cost if your sales have different values, and cost per conversion if they are all worth about the same. Both only make sense if you know what a sale earns you."
  - q: "What is a good conversion rate in Google Ads?"
    a: "The one that makes a sale affordable. At 1.50 per click and a limit of 30 per sale you need 5%. At 0.60 per click, 2% is enough. An average from another industry cannot tell you that."
  - q: "What is the difference between conversions and all conversions?"
    a: "The Conversions column counts the primary actions that bidding works towards. All conversions adds the secondary ones and others, such as people who saw an ad but did not click. Judge campaigns by the first column."
  - q: "Why does Google Ads show different numbers from Google Analytics?"
    a: "They divide the credit differently, and Google Ads books a sale on the day of the click, not the day of the sale. Google says that gaps of up to 20% are to be expected."
  - q: "Why do I have half a conversion?"
    a: "When several clicks led to one sale, each gets a share of it. Two clicks may get 0.5 each. The total is still one sale."
  - q: "How often should I check my metrics?"
    a: "Look at spend and tracking every few days, and at results once a week. Do not judge the last few days, because some of their sales have not happened yet."
draft: true
---

Google Ads can show you dozens of columns. Most people switch on twenty of them, look at the greenest one and feel better.

You need about six. More important, they hang together like a chain, so when something breaks you can walk back link by link until you find it.

## Which metrics matter?

Here is one invented campaign for an online shop, one month:

| Metric | In plain words | Here |
| --- | --- | --- |
| Impressions | How often the ad showed | 20,000 |
| CTR | Clicks ÷ impressions | 5% |
| Avg. CPC | Cost ÷ clicks | 1.50 |
| Conv. rate | Conversions ÷ clicks | 4% |
| Cost / conv. | Cost ÷ conversions: the price of a sale | 37.50 |
| Conv. value / cost | Value ÷ cost: what comes back per 1 spent | 3.2 |

It had 1,000 clicks for 1,500, and 40 sales worth 4,800.

The last one is your [ROAS](/tools/roas-calculator/). Google shows it as "Conv. value / cost".

## Why should I read them from right to left?

Because only the end tells you whether to be happy. Everything before it is an explanation.

![A chain from impressions to clicks to sales to value. Click-through rate, cost per click, conversion rate and value per sale sit between the links. Read it from the end back to the start](/images/guides/google-ads-metrics-chain.svg)
*The campaign from the table. The question comes at the end, the cause is somewhere before it.*

Two short formulas hold the chain together:

<p class="formula">Cost per sale = CPC ÷ conversion rate</p>

<p class="formula">ROAS = value per sale × conversion rate ÷ CPC</p>

Test them with the table: 1.50 ÷ 0.04 = 37.50. And 120 × 0.04 ÷ 1.50 = 3.2.

Do you see what is missing? **CTR is in neither of them.** A better CTR can lower your CPC, because [Quality Score](/blog/quality-score-google-ads/) rewards it. But on its own it only brings more visitors at the same price. An ad that promises "free" gets a lovely CTR and no sales.

## My cost per sale went up. What now?

Say it went from 30 to 37.50. That is 25% more. Compare the two links behind it:

| | Last month | This month | Change |
| --- | --- | --- | --- |
| CPC | 1.20 | 1.35 | +12.5% |
| Conversion rate | 4.0% | 3.6% | −10% |
| **Cost per sale** | **30.00** | **37.50** | **+25%** |

Neither change looks dramatic. Together they are: 1.125 ÷ 0.90 = 1.25. Many people would have looked at one column, called it normal and moved on.

Now you know where to dig:

- **CPC went up:** new competitors, a lower Quality Score, a higher target, or different searches. The [auction guide](/blog/google-ads-auction/) explains the levers.
- **Conversion rate went down:** the page changed, something is sold out, other searches are getting through, or tracking is broken.
- **Value per sale went down:** people buy cheaper products. The ads may be fine.

<div class="widget" data-widget="sorter" data-a="Ad" data-b="Page" data-c="Auction"><h3>Game: where is the problem?</h3><p class="widget-sub">One change per campaign. Where would you look first?</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="People see it and do not click. The text does not fit what they want.">CTR fell from 6% to 3%, the position is the same</li><li data-answer="b" data-why="The same visitors at the same price buy less. Something changed after the click.">Conversion rate halved, same searches, same CPC</li><li data-answer="c" data-why="Your ad and page did not change, but the price did.">CPC rose by 30%, CTR and conversion rate are stable</li><li data-answer="b" data-why="Phones load the page and leave. Open it on a phone yourself.">Phones: 1% conversion rate, computers: 5%</li><li data-answer="a" data-why="The ad brings people who expect something else.">CTR doubled after a new headline, sales did not move</li><li data-answer="c" data-why="Your rank is too low to appear in these searches.">Lost 55% of impressions to rank</li></ol></div>

## Is my result good?

Not compared with a benchmark. Compared with your own margin.

Suppose the average order is 120 and 45 of it is left after the product, delivery and fees:

- **Limit per sale:** 45. You pay 37.50, so each sale leaves 7.50.
- **ROAS you need:** 120 ÷ 45 = 2.67. You have 3.2.

So this campaign makes money. A shop with 30 left per order would lose 7.50 on every sale with the very same numbers. Work out your own limit with the [break-even ROAS calculator](/tools/break-even-roas-calculator/).

## What does impression share add?

It answers a different question: how much more is out there?

| Metric | Example | Meaning |
| --- | --- | --- |
| Search impr. share | 40% | You appeared in 40 of 100 auctions you could have won |
| Lost to budget | 10% | The money ran out |
| Lost to rank | 50% | Bid or quality was too low |

The three add up to 100. In this example more budget would win you little. Rank is the bottleneck.

Google [estimates](https://support.google.com/google-ads/answer/2497703) the total, and it only counts auctions where you had a realistic chance. So 100% is not a goal. If a sale costs too much, a bigger share only buys you more of the loss.

## Why does last week always look bad?

This one leads to more wrong decisions than any other. Google books a sale on the day of the **click**. Someone clicks on Monday, thinks about it, and buys nine days later: that sale appears on Monday, afterwards.

![Cost per sale of the same week, seen later and later: 43 right after the week ends, 33 a week later and 30 after four weeks](/images/guides/google-ads-metrics-late-sales.svg)
*An invented week with a spend of 300. First 7 sales are known, then 9, in the end 10.*

Nothing got better in those weeks. The sales just arrived. If you had paused the campaign on the first Monday, you would have stopped a good one.

Add the column **Conversions (by conv. time)** if you want to see sales on the day they happened. For decisions I leave out the last seven days, or longer if your customers think longer.

## Which other numbers can fool you?

- **Averages across campaigns.** Brand searches at 5 per sale and new customers at 60 give a friendly 20. Look at them separately.
- **All conversions.** It includes secondary actions and people who only saw an ad. It is always at least as high, so check which column you are quoting.
- **A page view counted as a conversion.** If your conversion rate is above 30%, look at what is counted before you celebrate. The [conversion tracking guide](/blog/google-ads-conversion-tracking/) shows how to check.
- **Small numbers.** 3 sales from 60 clicks is 5%. One sale less is 3.3%. Wait before you call it a trend.
- **Ad position.** Google shows how often you were at the top, but [advises against](https://support.google.com/google-ads/answer/7501826) steering bids by "Impr. (Top) %". It can fall when you bid more.

<div class="widget" data-widget="quiz"><h3>Quiz: do the sum</h3><p class="widget-sub">Two formulas are enough.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>CPC 0.80, conversion rate 2%. What does a sale cost?</p><ul><li>16</li><li>40</li><li>1.60</li></ul><p class="quiz-why">0.80 ÷ 0.02 = 40.</p></div><div class="quiz-q" data-correct="1"><p>A sale may cost 25 at most, a click costs 1.00. Which conversion rate do you need?</p><ul><li>4%</li><li>2.5%</li><li>25%</li></ul><p class="quiz-why">1.00 ÷ 25 = 0.04.</p></div><div class="quiz-q" data-correct="3"><p>CPC goes up by 10%, conversion rate goes up by 10%. What happens to the cost per sale?</p><ul><li>+20%</li><li>+10%</li><li>Nothing</li></ul><p class="quiz-why">1.10 ÷ 1.10 = 1. You pay more for better visitors, and it cancels out.</p></div></div>

## What should I look at, and when?

| When | Look at | Ask |
| --- | --- | --- |
| Every few days | Cost, conversions above zero | Is anything broken? |
| Every week | Cost per sale or ROAS, search terms | Which campaign needs work? |
| Every month | The whole chain, impression share | Where is the next step? |
| Never alone | CTR, impressions, position | What does it explain? |

Save the six columns as your own set, and use the same one every time. The benefit is not speed. You start to notice when something is unusual.

<!-- [OWNER] Optional: a time when one metric looked great and the account was losing money, or the other way round. Delete this comment when filled. -->

## The weekly read

<div class="widget" data-widget="checklist"><h3>Five questions, in this order</h3><p class="widget-sub">Set the dates to four weeks and leave out the last seven days.</p><ul class="checklist"><li><label><input type="checkbox"><span>Is the cost per sale (or ROAS) on the right side of my limit?</span></label></li><li><label><input type="checkbox"><span>If not: did the CPC or the conversion rate move?</span></label></li><li><label><input type="checkbox"><span>Are there at least 30 sales, so that it means something?</span></label></li><li><label><input type="checkbox"><span>Is it the same on phones and computers?</span></label></li><li><label><input type="checkbox"><span>If all is well: do I lose impressions to budget or to rank?</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

The 30 is my rule of thumb, not a law.

## Next step

Write your limit per sale on a piece of paper and stick it to the screen. Then open last month and find the first campaign above it. Is it the click or the page? For the basics behind the terms, see the guides on [CTR](/blog/ctr-formula/) and on [CPM, CPC and CPA](/blog/cpm-vs-cpc-vs-cpa/).
