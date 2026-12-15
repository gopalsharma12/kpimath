---
title: "CPM vs CPC vs CPA: which bidding model should you use?"
seoTitle: "CPM vs CPC vs CPA: differences and when to use"
answer: "CPM charges per 1,000 impressions, CPC per click and CPA per conversion. Use CPM to reach people, CPC to drive traffic and CPA when you can track conversions reliably. All three connect: CPC = CPM ÷ (1,000 × CTR) and CPA = CPC ÷ conversion rate."
description: "CPM vs CPC vs CPA explained with formulas, a worked example and when to use each in Google Ads. See how the three costs connect."
date: 2026-12-13
category: ad-metrics
tool: cpm-calculator
tags: [cpm, cpc, cpa, google ads, bidding]
author: gopal
sources:
  - title: "Google Ads Help: Bidding"
    url: "https://support.google.com/google-ads/faq/10286469"
  - title: "Google Ads Help: About Target CPA bidding"
    url: "https://support.google.com/google-ads/answer/6268632"
  - title: "Google Ads Help: About Target ROAS bidding"
    url: "https://support.google.com/google-ads/answer/6268637"
faq:
  - q: "What is the difference between CPM, CPC and CPA?"
    a: "They differ in what you are charged or measured on. CPM is the cost of 1,000 impressions, CPC is the cost of one click and CPA is the cost of one conversion. Each is a cost divided by a different result."
  - q: "Which is better, CPC or CPM?"
    a: "Neither is better in general. CPC suits campaigns where you want visits, because you only pay when someone clicks. CPM suits campaigns where being seen is the goal, such as awareness, because you pay for exposure whether or not people click."
  - q: "What does Google Ads charge for with each model?"
    a: "Google says that with CPC bidding you pay only when someone clicks your ad. With CPM bidding you pay based on impressions, and vCPM bidding sets the most you will pay per 1,000 viewable impressions. Target CPA sets bids to get as many conversions as possible at the cost per action you set."
  - q: "How are CPM, CPC and CPA related?"
    a: "CPC equals CPM divided by 1,000 times the click-through rate. CPA equals CPC divided by the conversion rate. With a CPM of 12, a 2% CTR and a 4% conversion rate, CPC is 0.60 and CPA is 15."
  - q: "When should I use a CPA or Target CPA strategy?"
    a: "When conversion tracking is set up and you have enough data. Google says you can start Target CPA with no conversion history, but recommends judging results over the last 30 days including at least 30 conversions. Without reliable tracking, CPA bidding optimises towards bad data."
  - q: "Is a low CPA always good?"
    a: "No. A low CPA only matters against what a conversion is worth. If sales are worth little, a cheap CPA can still lose money. Compare CPA with margin and return on ad spend, or use Target ROAS when conversions have different values."
  - q: "What is a good CPM?"
    a: "There is no single good CPM. It depends on audience, placement, format and season, and a higher CPM is not bad if the clicks and conversions it buys are worth more. Judge CPM by what it leads to further down the funnel."
draft: false
---

CPM, CPC and CPA are three ways to count what advertising costs. CPM measures the cost of being seen, CPC the cost of a visit and CPA the cost of a result. They are not rival metrics: each one is the previous one divided by a rate, so you can move from one to the next.

## What do CPM, CPC and CPA mean?

| Term | Stands for | Formula | What it measures |
| --- | --- | --- | --- |
| CPM | Cost per mille (1,000 impressions) | cost ÷ impressions × 1,000 | Cost of being shown |
| CPC | Cost per click | cost ÷ clicks | Cost of a visit |
| CPA | Cost per acquisition or action | cost ÷ conversions | Cost of a result |

Google Ads uses the same ideas as pricing and bidding models. Its help describes CPC bidding as paying only when someone clicks your ad, CPM as paying based on the number of impressions, and vCPM as the most you will pay for each 1,000 viewable impressions.

## What is the difference between CPC and CPM?

CPC (cost per click) charges you each time someone clicks, so you pay for visits. CPM (cost per 1,000 impressions) charges for exposure whether or not anyone clicks, so you pay for reach. Use the [CPC calculator](/tools/cpc-calculator/) and the [CPM calculator](/tools/cpm-calculator/) to work out each one from your own numbers.

## How do the three connect?

<p class="formula">CPC = CPM ÷ (1,000 × CTR)</p>
<p class="formula">CPA = CPC ÷ conversion rate</p>

*Illustrative numbers.* An ad costs 12 per 1,000 impressions. Two percent of people click, and 4% of clickers convert.

| Step | Calculation | Result |
| --- | --- | --- |
| CPM | given | 12.00 |
| CPC | 12 ÷ (1,000 × 0.02) | 0.60 |
| CPA | 0.60 ÷ 0.04 | 15.00 |

So when someone offers you a low CPM, ask what CTR and conversion rate it will deliver. A cheap impression that nobody clicks is expensive per customer. Equally, a high CPM can be a bargain if the people reached convert well.

## Which should you use?

| Goal | Model that fits | Why |
| --- | --- | --- |
| Awareness and reach | CPM | You pay for exposure, which is what you want. |
| Website visits | CPC | You pay only for visits, which is the outcome you want. |
| Leads or sales, with working tracking | CPA or Target CPA | You manage to the cost of the result. |
| Sales with different values | Target ROAS | It optimises for conversion value, not only count. |

Google describes Target CPA as setting bids to get as many conversions as possible at the cost per action you set, and Target ROAS as getting as much conversion value as possible at your target return on ad spend. Which one is available depends on the campaign type.

## What should you watch out for?

- **Cheap per click is not cheap per customer.** Always carry the number down to cost per sale.
- **CPA needs trustworthy tracking.** Google recommends evaluating Target CPA over the last 30 days with at least 30 conversions. Bad conversion data makes automated bidding optimise the wrong thing.
- **Check the value of a conversion.** A CPA of 15 is good if the customer is worth 100 and bad if the sale is worth 12. Compare it with your [return on ad spend](/tools/roas-calculator/) and your [customer acquisition cost](/tools/cac-calculator/).
- **Platforms define things differently.** CPM on a video platform and a search ad are not comparable.

<!-- [OWNER] Add ONE real Google Ads example here (2 to 4 sentences): a campaign where you moved between bidding approaches (for example manual CPC to Target CPA or Target ROAS), what you saw, and what you would do differently. Anonymise the client if needed. Delete this comment when filled. -->

## Quick decision guide

1. Do you only need people to see the brand? Use CPM and judge reach and frequency.
2. Do you need traffic and have little or no conversion data? Use CPC and build up tracking.
3. Do you have reliable conversion tracking and enough conversions? Move to CPA or ROAS bidding.
4. Whatever you choose, review cost per sale and return on ad spend monthly.
