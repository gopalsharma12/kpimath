---
title: "Meta ads objectives: how to choose the right one of the six"
seoTitle: "Meta Ads Objectives: Which One to Choose"
answer: "Meta offers six objectives: Awareness, Traffic, Engagement, Leads, App promotion and Sales. Choose the one that names the result you will count at the end of the month. If you want orders, that is Sales, even when Traffic looks cheaper. Then check the performance goal in the ad set, because that setting decides who sees your ad."
description: "The six Meta ads objectives explained with the performance goal behind each, an example of Traffic against Sales, and a game to test your choice."
date: 2026-12-23
tool: conversion-rate-calculator
category: meta-ads
tags: [meta ads objectives, facebook ad objectives, performance goal, meta ads]
author: gopal
sources:
  - title: "Meta for Developers: Ad campaign, objectives and optimization goals"
    url: "https://developers.facebook.com/docs/marketing-api/reference/ad-campaign-group"
  - title: "Meta for Business: How Meta's ads system matches your ad to the right person (October 2026)"
    url: "https://business.meta.com/news/how-metas-ads-system-matches-your-ad-to-the-right-person/"
  - title: "Meta for Developers: Advantage+ campaign experience"
    url: "https://developers.facebook.com/docs/marketing-api/advantage-campaigns"
  - title: "WordStream: Facebook ads benchmarks 2026 (US medians)"
    url: "https://www.wordstream.com/blog/facebook-ads-benchmarks-2026"
  - title: "Jon Loomer: Meta campaign objectives, best practices"
    url: "https://www.jonloomer.com/meta-campaign-objectives-best-practices/"
faq:
  - q: "What are the six Meta ads objectives?"
    a: "Awareness, Traffic, Engagement, Leads, App promotion and Sales. Older names such as Conversions, Reach or Catalog sales are now settings inside these six."
  - q: "Which objective is best for sales?"
    a: "Sales, with the performance goal set to conversions and the event Purchase. It needs a working Pixel. Without one, Meta cannot see who buys."
  - q: "Should I start with Traffic to warm up the Pixel?"
    a: "I would not. Traffic brings people who click, and the Pixel learns about them. If purchases are too rare, use a Sales campaign with an earlier event such as add to cart."
  - q: "Can I change the objective later?"
    a: "Plan as if you cannot. Build a new campaign with the right objective, let it run, and then pause the old one."
  - q: "What is the difference between an objective and a performance goal?"
    a: "The objective sits in the campaign and decides what you may choose. The performance goal sits in the ad set and tells Meta which action to look for. The second one steers the delivery."
  - q: "Is the Leads or the Engagement objective better for WhatsApp messages?"
    a: "Engagement if the conversation itself is the aim. Leads or Sales if the chat should end in a contact or an order and you can report that back."
draft: true
---

You click Create, and before you have said anything about your business, Meta wants a decision. Six tiles, one word each.

Many people pick Traffic. It sounds sensible: visitors first, then sales. It is also the most common reason for a campaign that has excellent numbers and sells nothing.

## What does the objective really do?

It tells Meta whom to look for. Every person on Facebook and Instagram has habits. Some click on everything. Some write comments. Some order things. These are often different people.

![Two campaigns with 500 each. Traffic: 1,000 visits and 4 orders. Sales: 350 visits and 14 orders](/images/guides/meta-objectives-traffic-vs-sales.svg)
*An invented candle shop. Both campaigns did exactly what they were asked to do.*

| | Traffic | Sales |
| --- | --- | --- |
| Spend | 500 | 500 |
| Visits | 1,000 | 350 |
| Cost per visit | **0.50** | 1.43 |
| Orders | 4 | 14 |
| Cost per order | 125 | **36** |

If you only see the third row, you choose Traffic. That cheap clicks are a different product also shows in real data: among US campaigns measured by WordStream up to June 2026, the median click cost 0.60 dollars with Traffic and 1.80 with Leads. **Three times the price, because these clicks are worth more to somebody.**

Meta itself says it in one line: choose the outcome you actually want, "not the closest proxy you can measure".

## Which of the six fits my goal?

Do not ask "What do I want people to do?". Ask "**What will I count at the end of the month?**"

| You count | Objective | Needs |
| --- | --- | --- |
| Orders | Sales | [Meta Pixel](/blog/meta-pixel/) with Purchase |
| Enquiries, appointments | Leads | A form, or a Pixel on the thank-you page |
| Installs, actions in an app | App promotion | App tracking |
| Conversations, video views | Engagement | Somebody who answers |
| Readers of an article | Traffic | A page worth reading |
| People who remember you | Awareness | A large area and patience |

Four of the six are honest choices only in special cases. A magazine that lives from readers may use Traffic. A new drink in 400 supermarkets may use Awareness. A shop with 900 a month may not.

### Three cases that are not obvious

**A restaurant.** It counts guests, and Meta does not see them. If you take bookings online, use Leads or Sales with the booking as the event. If people just walk in, Awareness in a radius of a few kilometres is an honest answer. Then look at the evenings, not at the report.

**A coach with a free webinar.** The sign-up is a lead, so Leads. If you later tell Meta who bought the course, even better.

**A shop with 3 orders a week.** Still Sales. If Meta has too little to learn from, move the event forward to *Initiate checkout* or *Add to cart*. Do not change the objective.

## What is the performance goal, and why does it matter more?

It sits one level lower, in the ad set, and is easy to miss. Under one objective you can order very different things:

![Under the Sales objective you can choose conversions, value, landing page views or link clicks. Only the first two look for buyers](/images/guides/meta-objectives-performance-goal.svg)
*The tile says Sales. With "link clicks" below it, you have ordered clicks after all.*

| Objective | Goal I would choose | Goal that spoils it |
| --- | --- | --- |
| Sales | Conversions, or conversion value | Link clicks |
| Leads | Leads, later conversion leads | Landing page views |
| Traffic | Landing page views | Link clicks |
| Engagement | Conversations, or ThruPlay for video | Impressions |
| Awareness | Reach, with a frequency cap | Impressions |

The names come from Meta's documentation. The judgement in the last two columns is mine.

**Landing page view or link click?** A link click is counted when the finger touches the ad. A landing page view only when the page has loaded. Everyone who taps by mistake or gives up on a slow page falls out in between. If you have to run Traffic, take the second.

**Conversions or value?** With *conversions*, Meta looks for as many orders as possible. With *value*, it prefers people who spend more. That pays off once your baskets are very different, for example 15 to 400, and the Pixel sends the real amounts.

The practitioner Jon Loomer goes one step further and advises choosing the performance goal first and the objective after it. For the same goal, he says, delivery is the same under each objective that offers it. A useful thought: **the tile is the door, the goal is the room.**

<div class="widget" data-widget="quiz"><h3>Game: what would you order?</h3><p class="widget-sub">Five businesses. Choose the objective.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="3"><p>Online shop for running socks, 40 orders a week, Pixel works.</p><ul><li>Traffic</li><li>Engagement</li><li>Sales</li></ul><p class="quiz-why">Orders are counted, and there are enough to learn from.</p></div><div class="quiz-q" data-correct="2"><p>Tax adviser, wants first meetings.</p><ul><li>Awareness</li><li>Leads</li><li>Traffic</li></ul><p class="quiz-why">At the end of the month they count meetings.</p></div><div class="quiz-q" data-correct="1"><p>Local newspaper, earns money from ads on its articles.</p><ul><li>Traffic</li><li>Sales</li><li>Leads</li></ul><p class="quiz-why">Here the visit itself is the product. That is what Traffic is for.</p></div><div class="quiz-q" data-correct="2"><p>New online shop, 2 orders a week. Meta barely gets data.</p><ul><li>Traffic, until it runs</li><li>Sales with "add to cart" as the event</li><li>Awareness</li></ul><p class="quiz-why">People who fill a basket are closer to buyers than people who click.</p></div><div class="quiz-q" data-correct="3"><p>Wedding florist, sells everything through chat.</p><ul><li>Traffic to the website</li><li>Awareness</li><li>Engagement with the goal conversations</li></ul><p class="quiz-why">The conversation is the counter. Later, orders reported from the chat are better still.</p></div></div>

## Does Advantage+ choose for me?

No. Advantage+ exists for Sales, Leads and App promotion. When it is on, Meta takes over three things: audience, placements and how the budget is spread. The goal stays with you.

That makes your choice more important, not less. The more the machine decides by itself, the more it matters that it received the right order.

## What if I picked the wrong one?

It happens, and it is quickly repaired. Do not rebuild the running campaign piece by piece.

1. Create a second campaign with the right objective, the same ads and the same area.
2. Let it run for two weeks with enough money for at least 10 results.
3. Compare the cost of the thing you count. Not clicks, not click rate.
4. Pause the loser.

Be prepared: in the new campaign, the click will look more expensive. This is the moment when many people switch back. Look at the candle shop again before you do.

<div class="widget" data-widget="sorter" data-a="Right order" data-b="Wrong order"><h3>Game: does goal match wish?</h3><p class="widget-sub">Six ad sets. The wish comes first, then the setting.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="b" data-why="The tile says Sales, but the order says clicks.">Wish: orders. Sales, goal link clicks</li><li data-answer="a" data-why="Meta looks for people who hand in the form and turn out to be good contacts.">Wish: good contacts. Leads, goal conversion leads</li><li data-answer="b" data-why="A like is not a booking. Nobody told Meta about bookings.">Wish: bookings. Engagement, goal post reactions</li><li data-answer="a" data-why="Baskets differ a lot, so the amount matters.">Wish: large orders. Sales, goal conversion value</li><li data-answer="a" data-why="Everybody in town sees it, and nobody ten times.">Wish: known in town. Awareness, goal reach with a cap</li><li data-answer="b" data-why="An installed app that nobody opens is not a subscription. Choose the event in the app.">Wish: subscriptions. App promotion, goal installs</li></ol></div>

<!-- [OWNER] Optional: a campaign where you changed the objective and what happened to the cost per click and the cost per result. Delete this comment when filled. -->

## Before you publish

<div class="widget" data-widget="checklist"><h3>Objective check</h3><p class="widget-sub">Takes two minutes.</p><ul class="checklist"><li><label><input type="checkbox"><span>I can say in one word what I count at the end of the month</span></label></li><li><label><input type="checkbox"><span>The objective names exactly this</span></label></li><li><label><input type="checkbox"><span>The performance goal in the ad set matches it</span></label></li><li><label><input type="checkbox"><span>The event arrives in Events Manager</span></label></li><li><label><input type="checkbox"><span>I know what one result may cost</span></label></li><li><label><input type="checkbox"><span>I will not judge by cost per click</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Open your running campaigns and look at the performance goal of each ad set. If you find "link clicks" somewhere and you sell something, you have found today's work. How to build the new campaign is in the [Ads Manager guide](/blog/meta-ads-manager/), and what a sale may cost is worked out by the [break-even ROAS calculator](/tools/break-even-roas-calculator/).
