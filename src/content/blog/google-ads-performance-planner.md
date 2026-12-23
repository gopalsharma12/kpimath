---
title: "Google Ads Performance Planner: how to read a forecast"
seoTitle: "Google Ads Performance Planner: How to Use It"
answer: "Performance Planner estimates what your existing campaigns would bring with another budget or target. Do not look at the average cost it shows. Divide the extra spend by the extra conversions of each step, and stop where a sale costs more than it earns. Write the forecast down and compare it a month later, so you learn how far you can trust it."
description: "How to use Google Ads Performance Planner: a worked plan with the cost of each extra sale, when a forecast is reliable, and why to check before applying."
date: 2026-12-23
tool: marketing-budget-calculator
category: planning
tags: [google ads performance planner, google ads forecast, ad budget planning, google ads]
author: gopal
sources:
  - title: "Google Ads Help: About Performance Planner"
    url: "https://support.google.com/google-ads/answer/9230124"
  - title: "Google Ads Help: Create and edit a plan with Performance Planner"
    url: "https://support.google.com/google-ads/answer/9230092"
  - title: "Google Ads Help: Viewing your Performance Planner forecasts"
    url: "https://support.google.com/google-ads/answer/12633931"
faq:
  - q: "Where is Performance Planner in Google Ads?"
    a: "Under Tools, then Performance Planner. If your campaigns do not appear there, they are probably too new or have too little data."
  - q: "How accurate is Performance Planner?"
    a: "Google gives no error rate. It says that forecasts are based on the last 7 to 10 days, adjusted for the season. Compare your own forecasts with the results for two or three months, then you know."
  - q: "Can I use it for a new campaign?"
    a: "No, it needs data. A Search campaign needs at least 3 clicks, 10 impressions and 1 conversion. For something new, use the forecast in Keyword Planner."
  - q: "What is the difference between Performance Planner and Keyword Planner?"
    a: "Keyword Planner tells you what people search for and what clicks may cost. Performance Planner uses campaigns that are already running and shows what another budget would do."
  - q: "Does Performance Planner change my campaigns?"
    a: "Not by itself. But there is a button, Apply suggested changes, that puts the new budgets and targets into your live campaigns. You can undo it under Bulk actions."
  - q: "Why does it suggest a budget of zero?"
    a: "Because it expects more conversions if the money goes to other campaigns. Check why the campaign exists before you agree. It may have a job that conversions do not show."
draft: true
---

"What would we get for a thousand more?" Every owner asks this sooner or later, and most of us answer with a feeling.

Performance Planner gives you a number instead. It is a better answer than a feeling, as long as you know which of its numbers to read.

## What is it good for?

It takes campaigns that are already running, replays recent auctions with other bids and budgets, and draws a curve: so much money, so many conversions.

| Your question | Better tool |
| --- | --- |
| What do people search for, and what does a click cost? | [Keyword Planner](/blog/google-keyword-planner/) |
| What if I spend more or less on **existing** campaigns? | **Performance Planner** |
| How should I split 5,000 between four campaigns? | **Performance Planner** |
| Will the new landing page sell more? | An [experiment](/blog/google-ads-experiments/) |
| What budget can my business carry at all? | Your margin, see below |

The last row matters most. The planner knows your clicks. It does not know your profit.

## How do I make a plan?

1. **Tools, Performance Planner, plus.**
2. Choose the campaigns. Take only those with the **same goal**. A plan that mixes newsletter sign-ups and sales compares apples with bicycles.
3. Choose the period and the key metric: conversions, or conversion value if your sales differ.
4. Leave the target empty at first. You want to see the whole curve.
5. Click on the curve and write down three points: today, a bit more, a lot more.

The table under the curve shows "Existing" and "Planned" for each campaign. **Existing** is also a forecast: what happens if you change nothing.

## How do I read the curve?

An invented shop, one month, all numbers from the planner except the last column:

| Plan | Spend | Sales | Average cost | Cost of each **extra** sale |
| --- | --- | --- | --- | --- |
| Today | 3,000 | 120 | 25.00 | |
| A bit more | 3,600 | 135 | 26.67 | 600 ÷ 15 = **40.00** |
| A lot more | 4,500 | 152 | 29.61 | 900 ÷ 17 = **52.94** |

![The forecast curve gets flatter: from 3,000 to 3,600 each extra sale costs 40, from 3,600 to 4,500 each extra sale costs 53. The limit is 45](/images/guides/performance-planner-curve.svg)
*Every step to the right buys fewer sales for the same money.*

Say a sale leaves you 45 before advertising. Look at the average column, and "a lot more" is fine: 29.61 is far below 45. Look at the last column:

- Step one: an extra sale costs 40 and earns 45. **Do it.** That is 15 × 5 = 75 more profit.
- Step two: an extra sale costs 53 and earns 45. **Do not do it.** That is 17 × 45 − 900 = −135.

<p class="formula">Cost of an extra sale = extra spend ÷ extra sales</p>

The planner does not show you this column. It is the reason why two people can look at the same curve and decide the opposite.

<div class="widget" data-widget="quiz"><h3>Quiz: how far would you go?</h3><p class="widget-sub">A lead is worth 30 to you. A calculator helps.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="1"><p>From 1,000 to 1,400, leads go from 60 to 76. Do it?</p><ul><li>Yes</li><li>No</li></ul><p class="quiz-why">400 ÷ 16 = 25 per extra lead. That is below 30.</p></div><div class="quiz-q" data-correct="2"><p>From 1,400 to 2,000, leads go from 76 to 91. Do it?</p><ul><li>Yes, the average is only 22</li><li>No</li></ul><p class="quiz-why">600 ÷ 15 = 40 per extra lead. The good average comes from the first 76.</p></div><div class="quiz-q" data-correct="1"><p>From 1,000 down to 800, leads go from 60 to 56. What does that tell you?</p><ul><li>The last 200 bought leads for 50 each, so saving is an option</li><li>Never lower a budget</li></ul><p class="quiz-why">200 ÷ 4 = 50. The curve works in both directions, and people rarely look left.</p></div></div>

## How far can I trust it?

As far as you have tested it. Google [explains](https://support.google.com/google-ads/answer/9230124) that forecasts use the last 7 to 10 days, adjusted for the season, and are refreshed every day. That tells you when to be careful:

- After an unusual week, such as a sale, a strike or a broken tag
- When you change the page or the price during the period
- With a handful of conversions, where one lucky sale moves everything
- For budgets far away from today's. Nobody has seen your campaign at five times the budget

Do the simple thing hardly anybody does and **check it afterwards**:

| | Forecast | Result | Difference |
| --- | --- | --- | --- |
| Spend | 3,600 | 3,540 | −2% |
| Sales | 135 | 121 | −10% |
| Cost per sale | 26.67 | 29.26 | +10% |

*Invented numbers.*

After three months you know your own error. If the planner is usually 10% too optimistic for you, take 10% off the extra sales before you decide. In our example step one would then bring 13.5 sales for 600, or 44.44 each. That is just below 45, so I would not hurry.

## Why is my campaign missing?

Because it does not meet the conditions. For Search, Shopping and Performance Max it needs all of these:

- At least **3 clicks, 10 impressions and 1 conversion**
- Some spend in the last 17 days
- No change of bid strategy in the last 7 days
- Not part of an experiment

These are the lowest limits for a forecast to appear, not for a good one. I would not plan money with fewer than about 30 conversions a month. Video campaigns are not covered. App and Demand Gen have their own limits.

## Should I press "Apply suggested changes"?

Not straight away. The blue button at the top right writes new budgets and targets into your **live** campaigns. Google lets you untick single campaigns and undo it later under Bulk actions.

Look at three things before you do:

1. **Is one campaign set to zero?** The planner moves money to where conversions are cheapest. That is often your brand campaign, where people would have found you anyway. The campaign that brings **new** customers looks expensive and loses.
2. **Is a target changed too?** A budget is easy to take back. A new target makes the bidding learn again.
3. **Is any step bigger than about 20%?** I would do it in two.

<div class="widget" data-widget="sorter" data-a="Trust it" data-b="Careful"><h3>Game: trust the forecast?</h3><p class="widget-sub">Six plans. Which forecasts have solid ground under them?</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="Many sales, a small step, nothing unusual.">250 sales a month, budget +15%</li><li data-answer="b" data-why="The last ten days were a sale. A normal week looks different.">Made on the Monday after Black Friday, for January</li><li data-answer="b" data-why="Far outside anything the campaign has ever done.">Budget from 20 to 200 a day</li><li data-answer="b" data-why="One sale more or less changes the whole curve.">4 sales in the last month</li><li data-answer="a" data-why="You have checked it, so you know what to deduct.">Three earlier forecasts were 5 to 8% too high, and you subtract that</li><li data-answer="b" data-why="Sign-ups are cheap and will pull the money away from sales.">One plan for newsletter sign-ups and sales together</li></ol></div>

<!-- [OWNER] Optional: a forecast you compared with the result: what was planned, what came, what you learned. Delete this comment when filled. -->

## The planning hour

<div class="widget" data-widget="checklist"><h3>Once a month, before you change a budget</h3><p class="widget-sub">You need the planner, your margin and a spreadsheet.</p><ul class="checklist"><li><label><input type="checkbox"><span>The last ten days were normal, and tracking worked</span></label></li><li><label><input type="checkbox"><span>All campaigns in the plan have the same goal</span></label></li><li><label><input type="checkbox"><span>I wrote down three points of the curve</span></label></li><li><label><input type="checkbox"><span>I worked out the cost of the extra sales for each step</span></label></li><li><label><input type="checkbox"><span>I stop before that cost is higher than what a sale earns</span></label></li><li><label><input type="checkbox"><span>The forecast is saved, and there is a date to compare it</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Make a plan for your biggest campaign, but change nothing. Write down what the planner expects for next month with the **same** budget, and compare on the last day. It costs you five minutes, and you will know whether to believe the next curve. How much you can spend in total is a question for the [marketing budget calculator](/tools/marketing-budget-calculator/), and what a daily budget really allows is in the [budget guide](/blog/google-ads-budgets/).
