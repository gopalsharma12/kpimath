---
title: "LTV to CAC ratio benchmarks: what's good and when 3:1 is wrong"
seoTitle: "LTV to CAC ratio benchmark: what is good?"
answer: "A common guideline is an LTV to CAC ratio above 3:1, and David Skok writes that the best SaaS businesses sometimes reach 7 or 8. Treat it as a guideline only: the ratio ignores how fast you earn the money back, so check payback time too."
description: "What is a good LTV to CAC ratio? See the 3:1 guideline, how to calculate it with gross profit, and why two businesses at 3:1 can differ hugely."
date: 2026-12-13
category: unit-economics
tool: customer-lifetime-value-calculator
tags: [ltv to cac ratio, ltv cac, customer lifetime value, cac, google ads]
author: gopal
sources:
  - title: "David Skok, For Entrepreneurs: SaaS Metrics 2.0, a guide to measuring and improving what matters"
    url: "https://www.forentrepreneurs.com/saas-metrics-2/"
  - title: "Google Ads Help: About Target ROAS bidding"
    url: "https://support.google.com/google-ads/answer/6268637"
  - title: "IBM: What is customer lifetime value (CLV)?"
    url: "https://www.ibm.com/think/topics/customer-lifetime-value"
faq:
  - q: "What is a good LTV to CAC ratio?"
    a: "The usual guideline is above 3:1, meaning each customer returns more than three times what it cost to win them. David Skok writes that the best SaaS businesses have a ratio higher than 3, sometimes as high as 7 or 8. He adds that these are only guidelines."
  - q: "How do you calculate the LTV to CAC ratio?"
    a: "Divide customer lifetime value by customer acquisition cost. If a customer is worth 270 in gross profit and cost 75 to win, the ratio is 270 ÷ 75 = 3.6, usually written 3.6:1. Use the same group of customers for both numbers."
  - q: "Should LTV be revenue or gross profit?"
    a: "Use gross profit. Revenue-based LTV ignores what it costs to deliver the product, so it makes customers look more valuable than they are and flatters the ratio. Whichever you choose, use the same definition each time and say which one you used."
  - q: "Is a higher LTV to CAC ratio always better?"
    a: "Not necessarily. A very high ratio can mean you are spending too little on growth, but it can also be a sign of a small or unrepresentative sample. This is the site's view, not a published rule. Check payback time and whether more spend keeps the ratio healthy."
  - q: "Why can a 3:1 ratio still be a problem?"
    a: "The ratio says nothing about timing. Two businesses can both sit at 3:1 while one earns its acquisition cost back in 4 months and the other takes 16. A business with a long payback needs more cash to keep acquiring customers."
  - q: "How long should it take to recover CAC?"
    a: "Skok writes that many of the best SaaS businesses recover CAC in 5 to 7 months, and that profitability looks anemic when recovery stretches beyond 12 months. These figures come from SaaS, so ecommerce and other models may differ."
  - q: "How do I use LTV to CAC with Google Ads?"
    a: "Work out CAC from your Google Ads spend plus other acquisition costs, and compare it with gross-profit LTV for customers who came from Google. If customers repeat-buy, a first-order target ROAS can look poor while LTV to CAC is healthy. Decide which one you are managing to before setting a target."
  - q: "What is the difference between LTV to CAC and ROAS?"
    a: "ROAS compares revenue with ad spend for a campaign, usually on the first order. LTV to CAC compares a customer's lifetime gross profit with the full cost of winning them. Use ROAS to judge campaigns and LTV to CAC to judge whether the whole model works."
draft: false
---

The LTV to CAC ratio is customer lifetime value divided by customer acquisition cost. It answers one question: for each unit of money spent winning a customer, how much do you get back over their lifetime? The usual benchmark is 3:1, and it is useful, but it hides one thing that can sink a business.

## What is a good LTV to CAC ratio?

David Skok's well-known SaaS metrics guide says the best SaaS businesses have an LTV to CAC ratio higher than 3, sometimes as high as 7 or 8. He also stresses that these are only guidelines, because there are situations where it makes sense to break them. His page does not call it a "3:1 rule"; it describes a level the best businesses exceed.

A reasonable way to read the ratio, as the site's own rule of thumb and not a published standard:

| Ratio | What it usually suggests |
| --- | --- |
| Below 1:1 | Each customer returns less than they cost. The model loses money as it grows. |
| 1:1 to 3:1 | Thin. Check whether margins, retention or CAC can be improved before spending more. |
| About 3:1 and above | Healthy by the common guideline, if payback time is also acceptable. |
| Much higher than 3:1 | Strong, but check whether you could grow faster by investing more. |

## How do you calculate it?

<p class="formula">LTV to CAC ratio = customer lifetime value ÷ customer acquisition cost</p>

Both halves need care:

- **LTV** should be gross profit over the customer's lifetime, not revenue. IBM's CLV page gives the basic formula as average purchase value times purchase frequency times lifespan, and notes that fuller versions bring in gross margin. Work yours out with the [CLV calculator](/tools/customer-lifetime-value-calculator/).
- **CAC** should include everything you spend to win customers in the period: marketing, sales and other acquisition costs, divided by the new customers won. The [CAC calculator](/tools/cac-calculator/) does this.

## Worked example

*An illustrative example with round numbers, not a real company.*

A store's customers spend 45 per order, buy 3 times a year and stay 4 years. That is 45 × 3 × 4 = 540 in revenue. At a 50% gross margin, LTV is **270** in gross profit.

| CAC | LTV to CAC ratio | Verdict |
| --- | --- | --- |
| 75 | 270 ÷ 75 = 3.6:1 | Above the 3:1 guideline |
| 90 | 270 ÷ 90 = 3.0:1 | At the guideline |
| 300 | 270 ÷ 300 = 0.9:1 | Customers do not repay their cost |

## When is 3:1 wrong?

**1. When payback is slow.** The ratio ignores time. Take two businesses with the same LTV of 270 and the same CAC of 90, so both are at 3:1:

| Measure | Business A (4-year customer) | Business B (1-year customer) |
| --- | --- | --- |
| Gross profit per year | 67.50 | 270 |
| Gross profit per month | 5.63 | 22.50 |
| Months to recover 90 of CAC | 90 ÷ 5.63 = about 16 | 90 ÷ 22.50 = 4 |

Business A needs to fund customers for more than a year before they pay back. Skok's guide says profitability looks anemic when the time to recover CAC goes past 12 months. If cash is tight, payback matters more than the ratio.

**2. When LTV is a guess.** A 4-year lifespan assumed from little data can make the ratio look good on paper. Newer businesses should use shorter, conservative lifespans and update them as real retention data arrives.

**3. When the LTV is built on revenue.** Revenue-based LTV inflates the ratio by 1 ÷ your margin: at a 50% margin it doubles it. Check which one any benchmark you read uses.

**4. When you are comparing different models.** The guideline comes from SaaS. A shop with a low-margin product, or a marketplace with two-sided costs, may need a different target. Compare against your own history and your own payback needs.

<!-- [OWNER] Add ONE real example from your own work here (2 to 4 sentences): a client or project where the LTV to CAC ratio looked fine but payback or cash flow told a different story, or the reverse. Anonymise if needed. Delete this comment when filled. -->

## How does this connect to Google Ads?

Google Ads bids on conversion value. Google's help page describes target ROAS as the average conversion value you want for each dollar spent, so the number you feed it decides what it optimises for. This is the site's own reasoning from that definition:

- If conversion value is **first-order revenue**, a target ROAS judges campaigns on the first sale only. That is right for one-off buyers, but it can make you cut campaigns that win customers who come back.
- If your customers repeat-buy, work out LTV to CAC for customers from each channel and use it to set how much first-order loss you will accept. A ratio comfortably above 3:1 with acceptable payback gives room for a lower first-order target ROAS.
- Either way, never let the target fall below what your cash can carry: payback time sets that limit.

Read the first-order side in the [ROAS guide](/blog/what-is-a-good-roas-for-meta-ads/) before you decide.

<!-- [OWNER] Add ONE real Google Ads example here (2 to 4 sentences): an account where you set a target ROAS or CPA using LTV rather than first-order value, what the numbers were and what happened. Anonymise the client if needed. Delete this comment when filled. -->

## How do you improve the ratio?

1. **Lower CAC.** Improve conversion on the pages ads send people to, tighten targeting, and stop channels that do not repay. See also [what ROAS to aim for on Meta](/blog/what-is-a-good-roas-for-meta-ads/).
2. **Raise order value or frequency.** Bundles, subscriptions and reorder reminders increase what each customer brings in.
3. **Keep customers longer.** Retention lifts lifespan, the biggest multiplier in LTV.
4. **Improve margin.** Higher gross margin raises LTV without changing revenue.

## Next step

Calculate your own LTV in the [CLV calculator](/tools/customer-lifetime-value-calculator/), then your CAC in the [CAC calculator](/tools/cac-calculator/), and divide. Then work out how many months of gross profit it takes to repay your CAC.
