---
title: "Google Ads bidding strategies: which one to use and when"
seoTitle: "Google Ads Bidding Strategies: Which to Use"
answer: "Choose a Google Ads bidding strategy by what you can measure. With no conversion tracking, use Maximize clicks with a bid limit. With tracking but no firm target, use Maximize conversions. When you know what a sale may cost, use Target CPA. When orders differ in value, use Target ROAS."
description: "Google Ads bidding strategies compared: when to use each one, how to set a target CPA or ROAS, and what the August 2026 change means for limited budgets."
date: 2026-12-23
tool: break-even-roas-calculator
category: google-ads
tags: [google ads bidding strategies, target cpa, target roas, smart bidding, google ads]
author: gopal
sources:
  - title: "Google Ads Help: Determine a bid strategy based on your goals"
    url: "https://support.google.com/google-ads/answer/2472725"
  - title: "Google Ads Help: Changes to target based bid strategies"
    url: "https://support.google.com/google-ads/answer/17061251"
  - title: "Google Ads Help: About Target CPA bidding"
    url: "https://support.google.com/google-ads/answer/6268632"
  - title: "Google Ads Help: About Target ROAS bidding"
    url: "https://support.google.com/google-ads/answer/6268637"
  - title: "Google Ads Help: About Maximize conversions bidding"
    url: "https://support.google.com/google-ads/answer/7381968"
  - title: "Google Ads Help: About Smart Bidding learning"
    url: "https://support.google.com/google-ads/answer/13020501"
  - title: "Google Ads Help: How Smart Bidding strategies are organized for Search"
    url: "https://support.google.com/google-ads/answer/10353027"
faq:
  - q: "What is the best bidding strategy for Google Ads?"
    a: "There is no single best one. For a new campaign without conversion data, Maximize clicks with a maximum bid is a careful start. Once sales are tracked, move to Maximize conversions or Target CPA. Shops with different order values usually suit Target ROAS."
  - q: "How long does the learning status last?"
    a: "Google says it never lasts more than 7 days. Results can take longer to settle, usually one to two conversion cycles, which is the time people take to buy after clicking. Budget, target and ad changes do not trigger the learning status."
  - q: "How many conversions do I need for Target ROAS?"
    a: "For Search and Shopping campaigns, Google lists at least 15 conversions in the past 30 days. Other campaign types have different minimums. To judge the results fairly, Google suggests a period with at least 50 conversions."
  - q: "Can I use Target CPA with no conversion history?"
    a: "Google says you can. You still need working conversion tracking, and results may move around at first. Without history, base your target on what a customer is worth to you, not on a number you hope for."
  - q: "What is the difference between Maximize conversions and Target CPA?"
    a: "Maximize conversions tries to spend the whole budget and get as many conversions as it can, at whatever they cost. Target CPA tries to get as many as possible around an average cost that you set, and may spend less than the budget."
  - q: "Is manual CPC still available?"
    a: "Yes, Google still lists manual CPC. It lets you set bids by ad group or keyword. It can suit very small campaigns or careful tests, but it cannot adjust to each search in the way automated bidding does."
draft: true
---

A bidding strategy is an instruction to a system that takes you literally. Ask for clicks and it will bring clicks, including from people who never buy. Ask for sales at any price and you will get them at any price.

So the question is not which strategy is cleverest. It is which instruction you can give honestly, with the data you have today.

## Which bidding strategy should you choose?

![Decision path: no tracking leads to Maximize clicks; tracking without a target leads to Maximize conversions; a known cost per sale leads to Target CPA; different order values lead to Target ROAS](/images/guides/bidding-strategy-choice.svg)
*Answer from the top and stop at the first "no".*

| Strategy | The instruction you give | Use it when | Main risk |
| --- | --- | --- | --- |
| **Maximize clicks** | Bring as many visits as this budget buys | You have no conversion data yet | Cheap clicks from the wrong people |
| **Manual CPC** | Never bid more than I say | You want tight control of a few keywords | It takes time, and ignores who is searching |
| **Maximize conversions** | Spend it all and get the most sales | You want volume and the budget is your limit | Cost per sale can climb |
| **Target CPA** | Get sales at about this cost each | Every sale is worth roughly the same | A target set too low stops the ads |
| **Maximize conversion value** | Spend it all and get the most revenue | Orders differ in value, no firm target | Return can fall as the budget grows |
| **Target ROAS** | Get this much revenue per 1 spent | Orders differ in value and you know your margin | Too high a target cuts volume |
| **Target impression share** | Show me in this position this often | Protecting your own brand name | You pay for position, not for results |

You may see older names in your account. From June 2026 Google began showing "Maximize conversions with a Target CPA" simply as "Target CPA", and the same for ROAS. [Only the label changed](https://support.google.com/google-ads/answer/10353027).

## What changed in August 2026?

Something important, and many guides have not caught up with it.

Before, a campaign with a small budget and a generous target often did **better** than its target. You might ask for sales at 10 and get them at 5. People got used to this and stopped looking at the target at all.

On 17 August 2026 [Google changed that](https://support.google.com/google-ads/answer/17061251). Campaigns that are limited by budget and use Target CPA or Target ROAS now aim closer to the number you typed in. If your target says 10, the campaign moves towards 10, even if 5 was normal last spring. Google does not change the target for you.

Here is what that does to a budget of 1,000 a month:

| Target CPA | What you were getting | Sales then | If cost moves to the target | Sales now |
| --- | --- | --- | --- | --- |
| 10 | 5 | 200 | 10 | 100 |

*A simplified example. Real campaigns rarely move the full distance.*

**What to do:** open each campaign with the status "Limited by budget". Compare the target with the real cost over the last month, leaving out the most recent days because some sales arrive late. If you liked the real number more, make it your target. The [budgets guide](/blog/google-ads-budgets/) helps you decide if more money is worth it.

This applies to Search, Shopping, Performance Max and Demand Gen. App campaigns and the video reach and video view types keep the old behaviour.

## How do you set a target CPA?

Start from profit, not from what the account did last month.

<p class="formula">Highest CPA = profit per sale before ads</p>

If you keep 60 from a sale, a CPA of 60 leaves you with nothing. Choose what you want to keep, say 25, and your target is 35.

Then compare it with reality. Suppose the campaign now pays 50 per sale. Typing 35 straight away tells the system to avoid most searches, and sales may dry up. Move in steps: 45, wait, 40, wait. Google advises against several target changes within one conversion cycle.

![Steps down from a CPA of 50 to 45, 40 and 35 with a wait between each one](/images/guides/bidding-target-steps.svg)
*Lower the target in steps and check the number of sales after each one.*

## How do you set a target ROAS?

Find your break-even first.

<p class="formula">Break-even ROAS = 1 ÷ profit margin</p>

With a margin of 40%, break-even is 1 ÷ 0.40 = 2.5, which Google Ads writes as 250%. Anything below loses money on the first order. A target of 400% on a 100 order means 25 on ads, and 40 − 25 = 15 left for you.

The [break-even ROAS calculator](/tools/break-even-roas-calculator/) adds fees and refunds. For what other advertisers achieve, see [what is a good ROAS](/blog/what-is-a-good-roas-for-meta-ads/), but use your own margin to decide.

Target ROAS only works if each sale sends its real value. If every order is recorded as 1, the system cannot tell a small order from a large one.

## How long should you wait before judging it?

- The **learning status** lasts up to 7 days. It appears after a new strategy, a change to the campaigns in it, or a big change of goal. Your ads run normally during it.
- **Results** take one to two conversion cycles to settle. If customers usually buy five days after clicking, that is five to ten days.
- **Then** judge over two more cycles or two weeks, whichever is longer.

Changing a budget, a target or an ad does not start the learning status again, whatever you may have read. It can still move your results, so change one thing at a time.

One more trap: do not use the "lost to budget" impression share column with Maximize conversions. That strategy is meant to spend the full budget, so Google says the column does not fit it.

## Game: which strategy fits?

<div class="widget" data-widget="quiz"><h3>Five businesses, five choices</h3><p class="widget-sub">Pick the strategy you would start with.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="1"><p>A new gardener's website. No tracking yet, 10 a day.</p><ul><li>Maximize clicks with a bid limit</li><li>Target ROAS</li><li>Target impression share</li></ul><p class="quiz-why">Without tracking, the system cannot learn from sales. Buy careful clicks and set up tracking this week.</p></div><div class="quiz-q" data-correct="2"><p>A driving school. Every booking is worth the same, and 30 is the most it can pay.</p><ul><li>Maximize conversion value</li><li>Target CPA</li><li>Maximize clicks</li></ul><p class="quiz-why">Equal value and a known limit is exactly what Target CPA is for.</p></div><div class="quiz-q" data-correct="3"><p>A furniture shop. Orders run from 20 to 2,000, and values are tracked.</p><ul><li>Target CPA</li><li>Manual CPC</li><li>Target ROAS</li></ul><p class="quiz-why">With Target CPA, a cushion and a sofa count the same. ROAS lets the bid follow the value.</p></div><div class="quiz-q" data-correct="1"><p>A hotel sees a rival's ad above it when people search for the hotel's own name.</p><ul><li>Target impression share on brand keywords</li><li>Maximize conversion value on everything</li><li>Lower the budget</li></ul><p class="quiz-why">Google itself names brand terms as a use for this one. Set a bid limit so it does not get silly.</p></div><div class="quiz-q" data-correct="2"><p>Target CPA is 40, the real CPA has been 22, and the campaign is limited by budget. It is after August 2026.</p><ul><li>Leave it, 22 is great</li><li>Set the target near 22 if you want to keep that cost</li><li>Raise the target to 60</li></ul><p class="quiz-why">Left alone, the campaign is now steered towards 40. The target has to say what you mean.</p></div></div>

## Three expensive mistakes

1. **Counting easy actions as sales.** If a page view or a button click is a [primary conversion](/blog/google-ads-conversion-tracking/), the system will happily find people who click buttons.
2. **Splitting data into tiny campaigns.** Four campaigns with five sales each give the system less to work with than one with twenty. More on this in the [Search campaigns guide](/blog/google-search-campaigns/).
3. **Reacting to a bad Tuesday.** With 3 sales a day on average, a day with none is not strange. Look at two weeks.

<!-- [OWNER] Optional: 3 to 5 sentences on a bidding change you made: from which strategy to which, the target, what happened to cost and volume. Real numbers only. Delete this comment when filled. -->

## Do this today

Write two numbers next to every campaign: the target in the settings and the real result of the last 30 days. If they are far apart, one of them is wrong. Decide which.
