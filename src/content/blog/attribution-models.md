---
title: "Attribution models: who gets the credit for a sale?"
seoTitle: "Attribution Models Explained With Numbers"
answer: "An attribution model is the rule that decides which ad or channel gets credit for a sale. Last click gives everything to the final click. Data-driven shares the credit based on your account's own data. Google Ads now offers only these two. First click, linear, time decay and position-based were removed."
description: "Attribution models with one sale worked through six ways, what Google Ads and GA4 still offer, and how to choose without fooling yourself."
date: 2026-12-23
tool: roas-calculator
category: analytics
tags: [attribution, attribution models, data-driven attribution, last click, ga4, google ads]
author: gopal
sources:
  - title: "Google Ads Help: About attribution models"
    url: "https://support.google.com/google-ads/answer/6259715"
  - title: "Google Ads Help: About data-driven attribution"
    url: "https://support.google.com/google-ads/answer/6394265"
  - title: "Google Ads Help: About conversion windows"
    url: "https://support.google.com/google-ads/answer/3123169"
  - title: "Google Analytics Help: Get started with attribution"
    url: "https://support.google.com/analytics/answer/10596866"
  - title: "Google Analytics Help: Select attribution settings"
    url: "https://support.google.com/analytics/answer/10597962"
  - title: "Meta for Business: Changes to click attribution"
    url: "https://business.meta.com/news/click-attribution"
  - title: "Gordon and others: A comparison of approaches to advertising measurement (Marketing Science, 2019)"
    url: "https://www.kellogg.northwestern.edu/academics-research/research/detail/2019/a-comparison-of-approaches-to-advertising-measurement-evidence-from/"
faq:
  - q: "What is the best attribution model?"
    a: "There is no true one, because each model is a rule and not a measurement. In Google Ads, data-driven is the default and a sensible choice for most accounts. Keep last click in view as a second opinion."
  - q: "How many conversions does data-driven attribution need?"
    a: "There is no minimum any more. Google recommends at least 200 conversions and 2,000 ad interactions within 30 days for good results. With less data it still runs, but it can end up close to last click."
  - q: "Which attribution models does GA4 have?"
    a: "Three: data-driven, paid and organic last click, and Google paid channels last click. First click, linear, time decay and position-based have not been available there since November 2023."
  - q: "What is the difference between last click and last non-direct click?"
    a: "Last non-direct click ignores visits where someone typed your address, and gives the credit to the last channel before that. In GA4 the last click model works like this."
  - q: "Why does GA4 show fewer conversions than Google Ads?"
    a: "They count differently. Google Ads looks only at its own ads and books a sale on the day of the click. GA4 shares the credit with all channels and books it on the day of the sale. Time windows differ as well."
  - q: "What is the difference between attribution and incrementality?"
    a: "Attribution shares out sales that already happened. Incrementality asks how many would not have happened without the ad. Only a test, where some people do not get the ad, can answer that."
draft: true
---

Someone sees your video on YouTube, searches for a product like yours a week later, clicks your ad, and leaves. A week after that they type your brand name, click again and buy. One sale, three ads. Which one worked?

An attribution model is the rule you pick to answer that. The important word is **rule**. No model knows what went on in the buyer's head.

## What are the types of attribution models?

Let us use the case above. The sale is worth 90. The YouTube ad came 14 days before the sale, the general search ad 7 days before, and the brand search ad on the day itself.

![One sale of 90 shared between a YouTube ad, a general search ad and a brand search ad under five attribution models](/images/guides/attribution-models-one-sale.svg)
*The customer did the same thing every time. Only the rule changed.*

| Model | Rule | YouTube | General search | Brand search |
| --- | --- | --- | --- | --- |
| First click | All to the first | 90 | 0 | 0 |
| Last click | All to the last | 0 | 0 | 90 |
| Linear | Equal shares | 30 | 30 | 30 |
| Time decay | More for recent ones, half as much for every 7 days | 12.86 | 25.71 | 51.43 |
| Position-based | 40% first, 40% last, 20% between | 36 | 18 | 36 |
| Data-driven | Worked out from your own data | varies | varies | varies |

Try it with your own path:

<div class="widget" data-widget="credit"><h3>Try it: share out one sale</h3><p class="widget-sub">Three ads, one sale. Change the rule and see who wins.</p><div class="widget-row"><div><label for="cr-m">Model</label><select id="cr-m" name="m"><option value="last">Last click</option><option value="first">First click</option><option value="linear">Linear</option><option value="decay">Time decay (7 days)</option><option value="position">Position-based</option></select></div><div><label for="cr-v">Value of the sale</label><input id="cr-v" name="v" type="number" min="0" step="any" inputmode="decimal" value="90"></div><div><label for="cr-a">First ad: days before the sale</label><input id="cr-a" name="a" type="number" min="0" step="1" inputmode="numeric" value="14"></div><div><label for="cr-b">Second ad: days before the sale</label><input id="cr-b" name="b" type="number" min="0" step="1" inputmode="numeric" value="7"></div><div><label for="cr-c">Last ad: days before the sale</label><input id="cr-c" name="c" type="number" min="0" step="1" inputmode="numeric" value="0"></div></div><p class="widget-out" aria-live="polite">Choose a model to share out the sale.</p></div>

## Which models does Google still offer?

Many guides still tell you to choose between six models in Google Ads. You cannot any more.

| | Google Ads | Google Analytics 4 |
| --- | --- | --- |
| Data-driven | Yes, default for most conversion actions | Yes |
| Last click | Yes | Yes, in two versions |
| First click, linear, time decay, position-based | Removed, conversion actions moved to data-driven | Gone since November 2023 |

The two versions in GA4 are **paid and organic last click**, which looks at all channels, and **Google paid channels last click**, which gives the sale to the last Google ad if there was one.

The old models are still worth knowing. Other tools use them, and they show how much a report depends on its rule.

## How does data-driven attribution work?

It compares people who bought with people who did not, and looks at which ads were on their paths. If paths with a certain ad end in a sale more often, that ad gets more credit.

Google's own help page gives an example. A path with four ads leads to a sale 3% of the time. Without the fourth ad it is 2%. So the fourth ad raised the chance by half, and gets credit for that.

Three things to know before you trust it:

- **It is made for your account.** The same campaign can get different credit in two companies.
- **It wants data.** Google recommends 200 conversions and 2,000 ad interactions in 30 days. Below that it still runs, and may look the same as last click.
- **You cannot check the sum.** You see the result and not the calculation. That is the price for its flexibility.

You will also see decimals such as 0.4 conversions. That is one sale shared between several ads.

## What changes in my reports and bids?

More than most people expect. The model decides what counts in the Conversions column, and automatic bidding aims at that column.

Here is an invented account with 130 sales:

![Cost per sale for three campaigns under last click and data-driven attribution: YouTube falls from 150 to 94, general search from 75 to 58, brand search rises from 6 to 8](/images/guides/attribution-models-cost-per-sale.svg)
*Same ads, same spend, same 130 sales.*

| Campaign | Spend | Sales, last click | Cost per sale | Sales, data-driven | Cost per sale |
| --- | --- | --- | --- | --- | --- |
| General search | 3,000 | 40 | 75.00 | 52 | 57.69 |
| Brand search | 500 | 80 | 6.25 | 62 | 8.06 |
| YouTube | 1,500 | 10 | 150.00 | 16 | 93.75 |
| **Total** | **5,000** | **130** | **38.46** | **130** | **38.46** |

Say you can afford 70 per sale. With last click you would cut general search. With data-driven you would raise its budget. The business did not change at all.

So when you switch, do these things:

1. **Compare first.** In Google Ads open Goals, then Attribution, then Model comparison.
2. **Expect a break in the numbers.** The Conversions column changes only from that day on. The "current model" columns show the past under the new rule.
3. **Adjust the targets.** If a campaign gets 30% more credited sales, the old target CPA is now too loose.
4. **Note the date.** In six months nobody will remember why the graph jumped.

The setting is explained step by step in the guide to [conversion tracking](/blog/google-ads-conversion-tracking/).

## Why do the platforms never agree?

Each one sees part of the path and uses its own time limit, the **window**. Defaults in December 2026:

| Platform | After a click | After a view |
| --- | --- | --- |
| Google Ads | 30 days | 3 days for engaged video views, 1 day for other views |
| Meta | 7 days | 1 day, and 1 day for other engagement such as likes or longer video views |
| GA4 | 90 days for most key events, 30 for first visits | Counts engaged YouTube views, not plain views |

A person who clicks a Meta ad on Monday and a Google ad on Tuesday and buys on Wednesday is a full sale in both accounts. Add the two and you have sold twice as much as your shop has. The guide on [Google Ads and Meta Ads](/blog/google-ads-vs-meta-ads/) shows how to check for it.

One more GA4 surprise: changing the model does not touch every report. Session and first user reports, such as Traffic acquisition, keep their own rule. If you switch and see no change, you may be looking at one of those.

<div class="widget" data-widget="quiz"><h3>Game: guess the model</h3><p class="widget-sub">A path: Instagram ad, newsletter, Google ad, purchase. The sale is worth 100.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>The report says: Google ad 100, the others 0.</p><ul><li>Linear</li><li>Last click</li><li>First click</li></ul><p class="quiz-why">Everything goes to the final click.</p></div><div class="quiz-q" data-correct="3"><p>The report says: Instagram 40, newsletter 20, Google ad 40.</p><ul><li>Time decay</li><li>Data-driven, for certain</li><li>Position-based</li></ul><p class="quiz-why">40, 20 and 40 is the classic position-based split.</p></div><div class="quiz-q" data-correct="1"><p>The report says: Instagram 33.3, newsletter 33.3, Google ad 33.3.</p><ul><li>Linear</li><li>Position-based</li><li>Last click</li></ul><p class="quiz-why">Equal shares for every step.</p></div><div class="quiz-q" data-correct="2"><p>Meta says 100. Google Ads says 100. The shop sold 100. Who is right?</p><ul><li>Meta, it was first</li><li>Only the shop's own number is the total</li><li>Sales were 200</li></ul><p class="quiz-why">Each platform claims the sale under its own rule. Your order list is the only total.</p></div></div>

## Can I trust any of it?

For small decisions, yes. If two ads run in the same campaign with the same rule, comparing them is fair.

For the big question, "would I have sold less without these ads?", no. Attribution shares out sales that happened. It cannot see the ones that would have happened anyway. Brand search is the famous case: many of those people were already on their way to you.

Researchers tested this with 15 large experiments on Facebook, covering 500 million user observations. They compared true tests, where some people got no ad, with clever calculations on ordinary data. The calculations often failed to find the true effect.

So use three layers, from daily to yearly:

| Question | Use |
| --- | --- |
| Which ad or keyword is better? | The platform's own numbers, one model |
| How is the whole business doing? | All sales divided by all ad spend, from your order list |
| Does this channel add anything? | A test: turn it off in some regions and compare |

The middle one takes a minute a month with the [ROAS calculator](/tools/roas-calculator/). Use total revenue and total ad spend. No model can bend that number.

<!-- [OWNER] Optional: a time when switching from last click to data-driven changed a decision in an account you ran, with the before and after numbers. Delete this comment when filled. -->

## Which model should I choose?

- **Google Ads with steady sales:** data-driven. It is the default, and automatic bidding gets a fuller picture.
- **Very few sales a month:** data-driven or last click will look alike. Choose one and stay with it.
- **One campaign, short decision, one click to buy:** last click is enough. There is nothing to share out.
- **You report to a boss or a client:** name the model on the first page of the report. Changing it later without saying so is how trust is lost.

Whatever you choose, use the same model for everything you compare. Many attribution arguments are just two people using two rules.

## Next step

Open Model comparison in Google Ads and put last click next to data-driven for the last three months. Look for a campaign that you would cut under one and keep under the other. That is the one to test. Then check what your sales can pay for with the [break-even ROAS calculator](/tools/break-even-roas-calculator/).
