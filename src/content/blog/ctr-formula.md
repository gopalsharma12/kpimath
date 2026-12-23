---
title: "CTR formula: how to calculate click-through rate"
seoTitle: "CTR formula: how to calculate CTR"
answer: "CTR, click-through rate, equals clicks divided by impressions, times 100. Google gives the example of 5 clicks on 100 impressions, which is a 5% CTR."
description: "The CTR formula with worked examples: clicks ÷ impressions × 100, how to average CTR across campaigns, and how many impressions you need."
date: 2026-12-23
category: ad-metrics
tool: ctr-calculator
tags: [ctr, click-through rate, formula]
author: gopal
sources:
  - title: "Google Ads Help: About clickthrough rate (CTR)"
    url: "https://support.google.com/google-ads/answer/2615875"
  - title: "NIST Engineering Statistics Handbook: Confidence intervals for a proportion"
    url: "https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm"
faq:
  - q: "What is the formula for CTR?"
    a: "CTR equals clicks divided by impressions. Multiply by 100 to show it as a percentage. Google's help page gives 5 clicks on 100 impressions as a 5% CTR."
  - q: "What is an impression?"
    a: "An impression is one time your ad or listing is shown. CTR compares how many of those showings led to a click."
  - q: "Can CTR be over 100%?"
    a: "Not in a normal calculation, because a click needs an impression first. If you see a number above 100%, check that clicks and impressions come from the same report, dates and campaign."
  - q: "What is a good CTR?"
    a: "It depends on the ad type, network and keywords, and Google does not publish a target. See the guide on what is a good CTR for 2026 search benchmarks."
  - q: "How do I find clicks and impressions?"
    a: "Both are columns in your ads platform's campaign report. Use the same date range and level, such as campaign or ad group, for both."
  - q: "How do I calculate CTR in a spreadsheet?"
    a: "Put clicks in one cell and impressions in another, and divide them. Format the result cell as a percentage so 0.05 shows as 5%."
  - q: "How do I calculate the average CTR of several campaigns?"
    a: "Add up all the clicks, add up all the impressions, then divide the two totals. Averaging the CTR percentages is wrong, because a small campaign would count as much as a large one."
draft: false
---

CTR, or click-through rate, is clicks divided by impressions. Google's help page defines it as how often people who see your ad or free product listing end up clicking it.

<p class="formula">CTR = clicks ÷ impressions × 100</p>

## Worked example

Google's own example: an ad that gets 5 clicks on 100 impressions has a CTR of 5 ÷ 100 = 5%. With example numbers of 1,200 clicks on 40,000 impressions, CTR is 1,200 ÷ 40,000 = 3%.

Try your own numbers in the <a href="/tools/ctr-calculator/">CTR calculator</a>, which also shows the clicks needed to reach a target CTR.

## Solve for clicks or impressions

The same formula can be turned around.

<p class="formula">clicks = CTR × impressions</p>
<p class="formula">impressions = clicks ÷ CTR</p>

To reach a 4% CTR on 40,000 impressions you need 0.04 × 40,000 = 1,600 clicks.

## How to average CTR the right way

Do not average the percentages. Add up the clicks, add up the impressions, then divide once. Averaging percentages gives a tiny campaign the same weight as a large one.

| Campaign | Impressions | Clicks | CTR |
| --- | --- | --- | --- |
| Brand search | 2,000 | 400 | 20% |
| Generic search | 50,000 | 1,500 | 3% |
| Total | 52,000 | 1,900 | 3.65% |

The simple average of 20% and 3% is 11.5%, more than three times the real figure of 1,900 ÷ 52,000 = 3.65%. In a spreadsheet, that means `=SUM(clicks)/SUM(impressions)`, never `=AVERAGE(ctr)`.

The same table shows why an account's CTR can fall when nothing got worse. If generic search grows while brand stays flat, the total drops, even though both campaigns still have the CTR they had before.

## How many impressions before you trust a CTR?

A CTR from a small sample is a rough estimate. This table shows the range the true CTR probably sits in when you measure 5%, using a 95% Wilson interval, a standard method for percentages.

| Impressions | Clicks | Measured CTR | Likely range |
| --- | --- | --- | --- |
| 100 | 5 | 5% | 2.2% to 11.2% |
| 1,000 | 50 | 5% | 3.8% to 6.5% |
| 10,000 | 500 | 5% | 4.6% to 5.4% |
| 100,000 | 5,000 | 5% | 4.9% to 5.1% |

At 100 impressions, an ad on 5% and an ad on 9% could be equally good. To compare two ads properly, put both into the [statistical significance calculator](/tools/statistical-significance-calculator/).

## Where CTR can mislead

- It ignores what happens after the click. A high CTR with a low conversion rate buys expensive clicks that do not turn into customers.
- Compare like with like. Search, display and video ads behave very differently.
- Brand searches lift the total. People who type your name were already looking for you, so report brand and generic CTR separately.

### How I improve CTR

To improve CTR, I start with the ad copy and the keywords. I rewrite the headlines, and I target keywords where demand is high. I also review the audience data to check that the audiences added to the campaign are relevant, because an audience that does not fit brings impressions but few clicks.
