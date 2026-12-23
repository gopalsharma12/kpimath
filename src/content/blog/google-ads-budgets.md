---
title: "Google Ads budgets: daily limits, pacing and limited by budget"
seoTitle: "Google Ads Budgets and Pacing Explained"
answer: "A Google Ads daily budget is an average. For most campaigns Google can spend up to twice that amount on one day, but not more than 30.4 times it in a month. Change the budget mid-month and a new limit starts: what you have spent, plus the new budget for each day left. Raise a budget only while the extra sales still make a profit."
description: "How Google Ads daily budgets really work: the 2x and 30.4 limits, mid-month changes, ad schedules, total budgets and what to do when limited by budget."
date: 2026-12-23
tool: google-ads-budget-calculator
category: google-ads
tags: [google ads budget, budget pacing, limited by budget, daily budget, google ads]
author: gopal
sources:
  - title: "Google Ads Help: About spending limits"
    url: "https://support.google.com/google-ads/answer/10486637"
  - title: "Google Ads Help: How budget changes take effect"
    url: "https://support.google.com/google-ads/answer/10487143"
  - title: "Google Ads Help: About campaign total budgets"
    url: "https://support.google.com/google-ads/answer/10486938"
  - title: "Google Ads Help: About shared budgets"
    url: "https://support.google.com/google-ads/answer/10487241"
  - title: "Google Ads Help: Fix \"Limited by budget\" bid adjustments"
    url: "https://support.google.com/google-ads/answer/2616012"
  - title: "Google: Demand-led budget pacing (13 May 2026)"
    url: "https://business.google.com/us/accelerate/announcements/demand-led-budget-pacing/"
faq:
  - q: "Can Google Ads spend more than my daily budget?"
    a: "Yes, on a single day. For most campaigns the limit is twice your average daily budget. Quieter days make up for it, and the month stays within 30.4 times the daily amount."
  - q: "What happens if Google spends more than the limit?"
    a: "You do not pay the difference. Google separates served cost, which is what the clicks were worth, from billed cost, which is what you pay. The billed cost stops at the limit."
  - q: "Why is my campaign not spending its budget?"
    a: "Usually too few people search for your keywords, or your target is too strict. A Target CPA that is too low keeps you out of auctions. More budget changes nothing in that case."
  - q: "Is limited by budget bad?"
    a: "Not by itself. It means Google could spend more. If each extra sale makes a profit, raise the budget. If sales already cost too much, it is better to leave the limit in place."
  - q: "How often should I change the budget?"
    a: "Rarely. I would wait at least two weeks after a change, so that you can see the result. Remember to reset a mid-month change on the first day of the next month."
  - q: "Can I set one budget for the whole account?"
    a: "You can share one budget between several campaigns. It works for Search, Shopping, Display and Video, but not for Performance Max. The campaign with the most traffic can take most of the money."
draft: true
---

You set 20 a day. On Tuesday Google spends 37. Before you write an angry email: this is allowed, it is normal, and you can work out in advance how far it can go.

If you are still looking for the right amount, start with [what Google Ads costs](/blog/how-much-does-google-ads-cost/). This guide is about what happens after you type the number in.

## What does the daily budget really limit?

It is an **average**, and there are two hard limits behind it:

| Limit | Rule for most campaigns | With 20 a day |
| --- | --- | --- |
| One day | 2 × daily budget | 40 |
| One month | 30.4 × daily budget | 608 |

<p class="formula">Daily budget = what you can spend in a month ÷ 30.4</p>

![Spending on seven days with a daily budget of 20: some days are below 20, two are far above it, none is above 40](/images/guides/google-ads-budgets-week.svg)
*An invented week. The average is 20, the days are not.*

Google does this on purpose. In May 2026 it [announced pacing by demand](https://business.google.com/us/accelerate/announcements/demand-led-budget-pacing/) for all Search campaigns: more on busy days, less on slow ones. So a single day tells you little. **Look at whole weeks.**

There is one exception to the daily limit. Campaigns where you pay per conversion, and Performance Max with pay-per-lead goals, have only the monthly one.

## What if I change it in the middle of the month?

Then the 30.4 rule no longer applies to this month. The new limit is:

<p class="formula">Spent so far + new daily budget × calendar days left (today included)</p>

Say you have a month with 30 days. It is the morning of the 21st, you have spent 420, and you want to end at 700.

1. Left to spend: 700 − 420 = 280.
2. Days left, with today: 10.
3. New daily budget: 280 ÷ 10 = **28**.

Now the part most people forget. On the first of the next month, 28 a day means 28 × 30.4 = **851**, not 700. Put a reminder in your calendar to set it back.

Another trap is changing your mind on the same day. If you type 100 by mistake and correct it to 10 a minute later, the limit for today is still based on the **highest** number: 2 × 100 = 200.

<div class="widget" data-widget="quiz"><h3>Quiz: what is the most you can pay?</h3><p class="widget-sub">A normal Search campaign. Have a calculator ready.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>Budget 15 a day, nothing changed. The most for one day?</p><ul><li>15</li><li>30</li><li>456</li></ul><p class="quiz-why">Twice the daily budget. 456 is the limit for the month.</p></div><div class="quiz-q" data-correct="3"><p>You have spent 300. With 5 days left, today included, you set the budget to 40. The most for this month?</p><ul><li>1,216</li><li>608</li><li>500</li></ul><p class="quiz-why">300 + 40 × 5 = 500. After a change, only the days that are left count.</p></div><div class="quiz-q" data-correct="3"><p>In the morning you go from 10 to 50, and at noon down to 5. The most for today?</p><ul><li>10</li><li>20</li><li>100</li></ul><p class="quiz-why">The highest budget of the day counts: 2 × 50.</p></div></div>

## Does an ad schedule save money?

Since 1 June 2026, hardly. If your ads run only on weekdays, Google still aims for the full 30.4 days of budget and spreads it over the days that are open.

| Ads run on | Days in the month | Average per open day, budget 20 | Month |
| --- | --- | --- | --- |
| Every day | 30 | 20 | about 608 |
| Weekdays | 22 | 28 | about 608 |
| Weekends | 8 | 40 (the daily limit) | 320 at most |

![Average spend per open day with the same budget of 20: 20 with ads every day, about 28 on weekdays only, 40 on weekends only](/images/guides/google-ads-budgets-schedule.svg)
*Same budget, fewer days, more per day. My calculation from Google's rules.*

If you want weekdays only **and** the old total of 22 × 20 = 440, set the budget to 440 ÷ 30.4 = 14.50.

## What does "limited by budget" mean?

Google thinks you could get more clicks with more money. That is a statement about traffic, not about profit. So first look at the cost of a sale and at what a sale earns you.

| Your sales are | Do this |
| --- | --- |
| Profitable, with room to spare | Raise the budget by about 20%, then wait two weeks |
| Profitable, but only just | Leave it. Work on the ad and the page first |
| Losing money | Do not raise it. Lower bids, tighten the target or cut keywords |
| Too few to judge | Leave it until you have about 30 sales |

The steps and the number 30 are my rules of thumb, not Google's.

For manual bids or Maximize clicks, a slightly **lower** bid is worth a try too. Google's own help says so: each click costs less, so the same money buys more of them.

### Judge only the extra sales

This is where good accounts lose money. Suppose a sale earns you 35 before ads:

| | Spend | Sales | Cost per sale |
| --- | --- | --- | --- |
| Before | 1,520 | 76 | 20.00 |
| After | 1,824 | 86 | 21.21 |
| **The extra part** | **304** | **10** | **30.40** |

The average went from 20 to 21, which looks harmless. But the ten new sales cost 30.40 each. You still earn 4.60 on each, so it was right. The next step probably will not be.

<div class="widget" data-widget="sorter" data-a="Raise it" data-b="Leave it" data-c="Fix first"><h3>Game: more budget or not?</h3><p class="widget-sub">All six campaigns say "limited by budget". A sale earns 35 before ads.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="You earn 20 on each sale and there is more demand.">A sale costs 15, 60 sales a month</li><li data-answer="c" data-why="Each sale loses 13. More budget means a bigger loss.">A sale costs 48, 50 sales a month</li><li data-answer="b" data-why="Four sales could be luck. Wait for more.">A sale costs 18, 4 sales so far</li><li data-answer="b" data-why="The average is fine, but the last step already cost more than it earned.">Average 24, but the last 10 sales cost 39 each</li><li data-answer="c" data-why="You cannot judge a budget without knowing what it brings.">300 clicks, conversion tracking is broken</li><li data-answer="a" data-why="A sale costs 17 and you are missing part of the busy season.">A sale costs 17, 90 sales, high season starts</li></ol></div>

A change of August 2026 matters here too. Google altered how campaigns with a target behave when the budget is tight. The [bidding guide](/blog/google-ads-bidding-strategies/) explains it.

## Which kind of budget should I choose?

| Type | Good for | Know this first |
| --- | --- | --- |
| **Average daily budget** | Everything that keeps running | The default |
| **Campaign total budget** | A sale or event with an end date | New campaigns only, 3 to 90 days, no daily limit |
| **Shared budget** | Several small campaigns with the same goal | Not for Performance Max |

With a **total budget** you type 1,000 and an end date, and Google never charges more than that. You cannot switch an existing campaign to it, or back. Demand Gen and YouTube campaigns can run it for up to a year.

A **shared budget** moves unused money to the campaign that needs it. The danger: one big campaign can eat what a small, better one needed. I would share a budget only between campaigns that you would treat the same way.

<!-- [OWNER] Optional: a month where you had to rescue or slow down a budget: what you saw, the change you made, how the month ended. Delete this comment when filled. -->

## A five-minute check for every Monday

<div class="widget" data-widget="checklist"><h3>The budget check</h3><p class="widget-sub">You need the spend so far and a calculator.</p><ul class="checklist"><li><label><input type="checkbox"><span>Spent so far ÷ days gone × days in the month. Is it near my plan?</span></label></li><li><label><input type="checkbox"><span>Is any campaign limited by budget? What does a sale cost there?</span></label></li><li><label><input type="checkbox"><span>Is any campaign spending far less than its budget? Check the target and the keywords</span></label></li><li><label><input type="checkbox"><span>Did I change a budget this month? Is the reminder for the first in my calendar?</span></label></li><li><label><input type="checkbox"><span>Is a holiday or a sale coming that needs its own budget?</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Take your biggest campaign and do the sum for this month: spent so far, plus the daily budget times the days left. If the result surprises you, change the budget today and write down why. The [Google Ads budget calculator](/tools/google-ads-budget-calculator/) works backwards from the number of sales you want.
