---
title: "Google Ads experiments: how to run a test you can trust"
seoTitle: "Google Ads Experiments: A Test You Can Trust"
answer: "A Google Ads experiment splits one campaign into two halves that run at the same time, so you see what a change really does. Test one thing, let it run for at least four to six weeks, and decide by one number chosen in advance. With few sales you can only prove big differences, so test bold changes and leave the small ones."
description: "How to set up a Google Ads experiment, how many conversions you need, why auto-apply can pick a false winner, and what to test in a small account."
date: 2026-12-23
tool: ab-test-sample-size-calculator
category: experimentation
tags: [google ads experiments, google ads ab testing, custom experiment, statistical significance, google ads]
author: gopal
sources:
  - title: "Google Ads Help: About custom experiments"
    url: "https://support.google.com/google-ads/answer/10683687"
  - title: "Google Ads Help: Set up a custom experiment"
    url: "https://support.google.com/google-ads/answer/6261395"
  - title: "Google Ads Help: Experiments FAQs"
    url: "https://support.google.com/google-ads/answer/13826584"
  - title: "Google Ads Help: Monitor your experiments"
    url: "https://support.google.com/google-ads/answer/6318747"
  - title: "Google Ads Help: Build better experiments with Campaign Guidance"
    url: "https://support.google.com/google-ads/answer/15911255"
  - title: "Google Ads Help: Create A/B experiments for Demand Gen campaigns"
    url: "https://support.google.com/google-ads/answer/13719071"
  - title: "Google Ads Help: About ad variations"
    url: "https://support.google.com/google-ads/answer/7438541"
faq:
  - q: "How long should a Google Ads experiment run?"
    a: "At least four to six weeks, says Google, and longer if your customers take weeks to decide. The first seven days are left out of some results because the new version is still warming up."
  - q: "How many conversions do I need?"
    a: "It depends on the size of the effect. To prove a 20% improvement you need roughly 430 conversions in each half. For a 50% improvement about 80 are enough."
  - q: "Can I test ads and bidding at the same time?"
    a: "Not in the same test. If the result is better, you will not know why. Run one test after the other. Google also advises against several experiments at once."
  - q: "Does an experiment cost extra?"
    a: "No. It shares the budget of the original campaign. The real cost is that half of your money goes to a version that may turn out worse."
  - q: "What is auto-apply in experiments?"
    a: "If the new version wins, Google copies the change to your campaign when the test ends. It is on by default. You can switch it off, or allow it only when the result is statistically significant."
  - q: "Can I test Performance Max or Shopping?"
    a: "Performance Max has its own experiment types, for example against a Shopping campaign. Ordinary custom experiments do not work for App and Shopping campaigns."
draft: true
---

You change the bid strategy on 1 November. In December sales are up by 30%. Well done, or Christmas?

You cannot know. That is the whole reason for experiments: both versions run in the same weeks, with the same weather, the same rivals and the same holidays. What is left is the change.

## What does an experiment do?

Google makes a copy of your campaign, you change **one** thing in the copy, and each version gets a share of the traffic and the budget.

![Comparing before and after mixes the change with the season. An experiment runs both versions in the same weeks](/images/guides/google-ads-experiments-split.svg)
*Before and after tells you that something changed. A split tells you what did it.*

There are several kinds:

| You want to test | Use |
| --- | --- |
| Bidding, keywords, landing page, audiences | **Custom experiment** |
| One phrase in the ads of many campaigns | **Ad variations** |
| AI Max on or off in a Search campaign | **AI Max experiment** (one campaign, split inside) |
| Performance Max against Shopping, or as an addition | **Performance Max experiment** |
| Which video works better | **Video or Demand Gen experiment** |

## Do I have enough conversions?

This is the question most guides skip. Google's own [help page](https://support.google.com/google-ads/answer/10683687) mentions more than 100 conversions **a day** for reliable results. Few businesses have that. So what can you prove with fewer?

![Conversions needed in each half: 1,650 for an improvement of 10 percent, 430 for 20 percent, 200 for 30 percent, 80 for 50 percent](/images/guides/google-ads-experiments-conversions.svg)
*My calculation: 95% confidence and an 80% chance to notice the effect if it is real.*

Now count backwards. A campaign with 80 sales a month has 40 per half:

- To prove 10% more sales: 1,650 ÷ 40 = **41 months**.
- To prove 20%: 430 ÷ 40 = **11 months**.
- To prove 50%: 80 ÷ 40 = **2 months**.

The lesson is not "do not test". It is **test big things.** "Buy now" against "Buy today" will not double your sales. A new landing page or a different offer might. For your own numbers use the [sample size calculator](/tools/ab-test-sample-size-calculator/).

If you still have too few sales, count an earlier step, such as started checkouts or calls. It has to be a step that really leads to sales, or you will optimise for the wrong thing.

For some tests Google shows an **Experiment Power** score during setup. Below 50% is low, from 80% is high. If yours is low, a longer test or a bigger campaign helps more than hope.

<div class="widget" data-widget="sorter" data-a="Test it" data-b="Just do it" data-c="Skip it"><h3>Game: worth a test?</h3><p class="widget-sub">Your campaign has 90 sales a month. Six ideas from a meeting.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="A big change that could go wrong. This is what experiments are for.">Switch from Maximize clicks to Target CPA</li><li data-answer="b" data-why="Nobody needs proof that a broken link is bad.">Repair a link that leads to an error page</li><li data-answer="c" data-why="The effect is far too small for 90 sales. You would test for years.">A comma more in the second description</li><li data-answer="a" data-why="A completely different page can change the conversion rate a lot.">Send clicks to a new landing page</li><li data-answer="b" data-why="The searches have nothing to do with your offer. No test needed.">Exclude "free" and "jobs" as search terms</li><li data-answer="a" data-why="More reach, but other searches. Half of the traffic stays safe.">Add broad match to your best campaign</li></ol></div>

## How do I set it up?

1. **Write the sentence first.** "If I send clicks to the new page, cost per lead falls from 40 to about 28." If you cannot name a number, you are not ready.
2. **Check the campaign.** It must be active, with its own budget, not a shared one, and without a portfolio bid strategy. Expanded text ads from the old days have to go, even paused ones.
3. **Campaigns, Experiments, the A/B experiments tab, plus.** Choose A/B test, then Custom experiment.
4. **Change one thing** in the copy.
5. **Split 50/50.** You cannot change the split later, and an uneven one takes longer.
6. **Choose the success metric.** For most people that is cost per conversion or conversion value.
7. **Look at the auto-apply box** (see below).
8. **Start in a few days,** not today. The new ads have to be reviewed first.

Then hands off. A change in the original does not reach the copy unless sync is switched on, and every change makes the result harder to read.

Do not worry if one half gets more impressions. The split decides who may enter an auction, not who wins it.

## Why should I be careful with auto-apply?

Because "better" and "proven" are different things. Auto-apply is [switched on by default](https://support.google.com/google-ads/answer/13826584) in new experiments, and in the setup you choose what counts as a win:

- **Directional results:** the numbers point in the right direction.
- **Statistical significance:** chance is an unlikely explanation.

How strong does the direction have to be? Google's pages do not agree. The FAQ for Shopping and Performance Max only says that the new version needs more conversions, without naming a margin. The page for Demand Gen calls 70% and 80% confidence "directional".

So I worked out what each rule does with a change that has **no effect at all**:

| Rule for a win | Useless changes that would be applied |
| --- | --- |
| Simply more sales | 48 of 100 |
| 70% confidence | 15 of 100 |
| 80% confidence | 10 of 100 |
| 95% confidence | 2 to 3 of 100 |

*My calculation. The first row is a simulation with about 50 sales in each half, repeated 40,000 times.*

For a small change that you could easily take back, 80% is fine with me. For a new bid strategy or a page that everybody will see, I would ask for **95%**, or switch auto-apply off and decide myself. One more detail: if you end a test by hand, nothing is applied automatically.

## How do I read the result?

You see something like **+12% [−4%, +28%]**. The first number is the best guess. The brackets are the range in which the truth probably lies.

| Result | What it says | What I would do |
| --- | --- | --- |
| +12% [+5%, +19%] | Better, and even the worst case is positive | Apply it |
| +12% [−4%, +28%] | Probably better, not proven | Continue for some weeks |
| −1% [−3%, +1%] | No real difference | Keep the simpler version |
| −15% [−24%, −6%] | Worse | End it and be glad you tested |

A blue asterisk marks a significant result. You can check your own numbers with the [significance calculator](/tools/statistical-significance-calculator/).

And do not stop on a good day. If you look every morning and end the test the first time it looks good, you will collect lucky moments. Set the end date before you start.

<div class="widget" data-widget="quiz"><h3>Quiz: read the result</h3><p class="widget-sub">Three tests, three decisions.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>After 9 days: +35% [−20%, +90%]. What now?</p><ul><li>Apply it, 35% is a lot</li><li>Wait</li><li>Stop it, it failed</li></ul><p class="quiz-why">The range goes from much worse to nearly double. This says nothing yet.</p></div><div class="quiz-q" data-correct="3"><p>You tested a new page and a new bid strategy together: +20%, significant. What did you learn?</p><ul><li>The page is better</li><li>The bidding is better</li><li>The two together are better</li></ul><p class="quiz-why">One of them could even be harmful, and the other hides it.</p></div><div class="quiz-q" data-correct="1"><p>You have 30 sales a month. What can you test?</p><ul><li>Something that could change sales by half or more</li><li>A new word in the headline</li><li>Nothing</li></ul><p class="quiz-why">15 per half and month. For 50% you need about 80 per half, which is five months. For less, much longer.</p></div></div>

## What would I test first?

In this order, because the first ones can move the most:

1. **The landing page** or the offer on it
2. **The bid strategy,** when you have at least 30 sales a month
3. **Broad match or AI Max,** see the [match type guide](/blog/google-ads-match-types/) and the [AI Max guide](/blog/google-ads-ai-max/)
4. **The promise in the ad:** price against speed, not word against word

Ideas number five to fifty can wait.

<!-- [OWNER] Optional: an experiment you ran: the question, how long, the result, and whether it held up afterwards. Delete this comment when filled. -->

## Before you press Start

<div class="widget" data-widget="checklist"><h3>The test plan</h3><p class="widget-sub">Two minutes now can save six wasted weeks.</p><ul class="checklist"><li><label><input type="checkbox"><span>I have written down what I expect, with a number</span></label></li><li><label><input type="checkbox"><span>Only one thing is different</span></label></li><li><label><input type="checkbox"><span>I have worked out how many sales I need, and how long that takes</span></label></li><li><label><input type="checkbox"><span>One success metric, chosen before the start</span></label></li><li><label><input type="checkbox"><span>End date set, at least four weeks away</span></label></li><li><label><input type="checkbox"><span>Auto-apply is off, or needs statistical significance</span></label></li><li><label><input type="checkbox"><span>Everybody with access knows: do not touch this campaign</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Take the change you have been arguing about the longest. Count last month's sales, divide by two, and look at the chart: could a test settle it in three months? If yes, set it up this week. If not, decide with common sense and move on.
