---
title: "Meta Ads Manager: how to set up a campaign and read the results"
seoTitle: "Meta Ads Manager: A Beginner's Guide"
answer: "Meta Ads Manager is the free tool for creating, paying for and measuring ads on Facebook, Instagram and Meta's other apps. It has three levels: the campaign holds the goal, the ad set holds the audience, budget and dates, and the ad holds what people see. You pay only for the ads."
description: "Meta Ads Manager explained: campaign, ad set and ad, the six objectives, how the daily budget really behaves, which columns to read and what not to touch."
date: 2026-12-23
tool: roas-calculator
category: meta-ads
tags: [meta ads manager, facebook ads, instagram ads, campaign setup, reporting]
author: gopal
sources:
  - title: "Meta for Developers: Ad campaign structure"
    url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/basic-ad-creation"
  - title: "Meta for Developers: Budgets"
    url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/bidding/overview/budgets"
  - title: "Meta for Business: Simplifying ad measurement (March 2026)"
    url: "https://business.meta.com/news/click-attribution/"
  - title: "Meta for Developers: Learning stage information"
    url: "https://developers.facebook.com/docs/marketing-api/reference/ad-campaign-learning-stage-info"
  - title: "Jon Loomer: Click attribution reporting update (November 2026)"
    url: "https://www.jonloomer.com/qvt/click-attribution-reporting-update/"
  - title: "PPC Land: Learning phase explained"
    url: "https://ppc.land/learning-phase/"
faq:
  - q: "Is Meta Ads Manager free?"
    a: "Yes. Opening an account and building campaigns costs nothing. You pay for the ads that run, plus tax and, in some countries, a location fee."
  - q: "What is the difference between Ads Manager and Meta Business Suite?"
    a: "Business Suite is for daily work on your Page and Instagram account: posts, messages and simple ads. Ads Manager is for campaigns, with every objective, budget and report. They use the same ad account."
  - q: "Is boosting a post the same as using Ads Manager?"
    a: "No. A boost turns one existing post into an ad with a few choices. Ads Manager lets you choose the objective, test several ads and measure sales."
  - q: "Why is my Meta ad not delivering?"
    a: "The usual causes are an ad still in review or rejected, a failed payment, an end date in the past, an audience that is too small, or a cost limit set too low. Check the Delivery column first, because it often names the cause."
  - q: "How long is the learning phase?"
    a: "Until the ad set has collected enough results, usually described as about 50 in the seven days after the last significant change. Large edits start it again."
  - q: "Can I use Ads Manager on my phone?"
    a: "Yes, there is an Ads Manager app for iPhone and Android. It is good for checking results and pausing ads. Build your first campaign on a computer, where you can see all the settings."
draft: true
---

Ads Manager looks harder than it is. Most of the settings can stay as they are. About six decisions really change your result, and this guide spends its time on those.

One warning about screenshots: Meta moves and renames buttons all the time, and two accounts can look different on the same day. Learn what each level is **for** and you will find the button.

## How is Ads Manager organised?

![A campaign holds the goal. Inside it, ad sets hold audience, budget and dates. Inside those, ads hold the picture, text and link](/images/guides/meta-ads-manager-levels.svg)
*Three levels. Every setting lives on one of them.*

| Level | The question it answers | Typical settings |
| --- | --- | --- |
| Campaign | What do I want? | Objective, special ad category, sometimes the budget |
| Ad set | Who, where, when and for how much? | Result to optimise for, audience, placements, budget, dates |
| Ad | What do they see? | Picture or video, text, button, link |

If something is wrong with an ad, ask which level it belongs to. Wrong country? Ad set. Wrong picture? Ad. Built for traffic when you wanted sales? Campaign, and you should start a new one.

<div class="widget" data-widget="sorter" data-a="Campaign" data-b="Ad set" data-c="Ad"><h3>Game: which level is it on?</h3><p class="widget-sub">Where would you go to change each one?</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="b" data-why="Location is part of the audience, and the audience belongs to the ad set.">Show ads in Portugal as well as Spain</li><li data-answer="c" data-why="What people read is always on the ad.">Fix a spelling mistake in the text</li><li data-answer="a" data-why="The objective is the first choice you make, for the whole campaign.">Get leads, not video views</li><li data-answer="b" data-why="Start and end dates are part of the schedule, on the ad set.">Stop on 31 January</li><li data-answer="c" data-why="Each ad has its own link, so two ads can lead to two pages.">Send people to the sale page</li><li data-answer="a" data-why="You declare it for the whole campaign, before anything else.">Say that this is a job advert</li></ol></div>

## Which objective should you choose?

There are six. Choose the one that names what you truly want, because Meta looks for people likely to do exactly that. Ask for traffic and you get people who click a lot. Many of them never buy anything.

| Objective | Choose it when | Be careful |
| --- | --- | --- |
| Awareness | You want many people to remember you | It will not bring orders this week |
| Traffic | A visit is the real goal, such as reading an article | Poor choice for selling |
| Engagement | You want messages, video views or event replies | Likes do not pay bills |
| Leads | You want names, calls or form entries | Easy forms bring weaker leads |
| App promotion | You want installs or actions in an app | Needs app tracking |
| Sales | You want purchases or other valuable actions | Needs a working [Meta Pixel](/blog/meta-pixel/) |

For an online shop, use Sales from the first day, even if results come slowly. For services sold after a phone call, use Leads and tell Meta later which leads were good.

## How do you create your first campaign?

1. **Set up the account.** Create a business portfolio, add your Page and Instagram account, add a payment method, and check the currency and time zone. Those two are awkward to change later.
2. **Install the Pixel** and place a test order. Do this before spending anything.
3. **Create a campaign** and choose the objective.
4. **Declare a special ad category** if you advertise housing, jobs, financial products, or politics and social issues.
5. **Set the ad set.** Pick the result to optimise for (purchases, not page views), the country and the budget.
6. **Leave audience and placements broad** unless you have a reason. A local shop has one: people 300 kilometres away cannot visit.
7. **Add three ads with different ideas.** Not three shades of blue. One shows the product in use, one shows the result, one answers the usual objection.
8. **Name everything** so that you understand it in June. `2027-01 | Sales | UK | Candles` beats `New campaign (3)`.
9. **Read the review page slowly, then publish.** Meta checks ads before they run.

Add tags to your links with the [UTM builder](/tools/utm-builder/), so that Google Analytics can tell you which campaign brought a visitor.

### What does Advantage+ mean?

It is Meta's name for the parts it runs with AI. In a campaign, three switches matter: the audience, the placements, and the campaign budget. If all three are on, Meta decides who sees the ad, where, and how the money moves between ad sets.

For a shop that sells across a country, I would leave them on and spend the saved time on better ads. Be stricter when a wrong person costs you money, as with a delivery area or a licensed product.

Look separately at the changes offered for the **ad itself**: new text, music, cropping, generated backgrounds. Open the preview and turn off anything you would not have approved from a designer.

## How does the daily budget really work?

A daily budget is an average, not a ceiling. Meta may spend more on a good day and less on a quiet one.

![A daily budget of 40 over a week. On some days up to 50 is spent, on others less, and the week averages out](/images/guides/meta-daily-budget-week.svg)
*An invented week with a daily budget of 40 and a 25% margin.*

How much more? Here the sources differ. Meta's developer documentation says up to **25%** above the daily budget. Messages inside Ads Manager have, since late 2023, shown some advertisers **75%**, with a promise not to spend more than seven times the daily budget in a week. Your account shows which one you have when you type in the budget. The weekly figure is the one to plan with.

If you have a fixed amount and an end date, use a **lifetime budget**. Meta will not go above it.

### Campaign budget or ad set budget?

With one ad set it makes no difference. With several, a campaign budget lets Meta move money to the ad set that does best. Ad set budgets are better when each part must get its share, for example two countries with their own targets.

## What is the learning phase?

After you publish, Meta tries your ads on different people, and results jump around. This is the learning phase. The number usually given is about 50 results in the seven days after the last significant change.

That has a practical use. If you can pay 20 for a sale, 50 sales a week needs 1,000 a week. With less money:

- use one ad set, not five
- choose an earlier step, such as "add to cart", only if sales are far too rare
- accept that "Learning limited" is a description, not a fault

**Significant changes** start it again. Changing the audience, the result you optimise for, or the ads does that, and so does a big jump in budget. So collect your changes and make them once a week. The person who fixes the campaign every morning is often the reason it never settles.

## Which columns should you read?

Ads Manager can show hundreds. For a shop, seven are enough:

| Column | What it tells you |
| --- | --- |
| Amount spent | What it cost |
| Purchases | How many sales Meta claims |
| Cost per purchase | Compare it with your limit |
| Purchase ROAS | Sales value for each unit spent |
| [CTR](/tools/ctr-calculator/) (link) | Whether the ad gets people to the site |
| CPM | What it costs to be seen |
| Frequency | How often the same person saw it |

Read them in pairs. A good click rate with no sales points to the page, the price or the wrong visitors. A falling click rate with rising frequency means people have seen enough of that ad.

### Why did the numbers change in 2026?

Because Meta changed what counts as a click. In March 2026 it announced that click-through conversions for website and in-store sales would count only clicks **on a link**. Sales after a like, save, share or other click moved to a second group, now called **engage-through**. A video counts there after 5 seconds, where it used to be 10.

Jon Loomer, who follows these changes closely, showed an Ads Manager notice saying that click results would be reported this way from 5 November 2026. If your click-through sales dropped around then, compare the total of both groups before you change anything.

The usual setting for website sales counts seven days after a click, plus one day after an engagement or a view. To see how much depends on views, compare attribution settings in the report and look at clicks alone.

<!-- [OWNER] Optional: add a tip from your own accounts, such as the column set you save or a setting you always switch off. Delete this comment when filled. -->

## What if an ad does not run?

<div class="widget" data-widget="quiz"><h3>Quiz: find the cause</h3><p class="widget-sub">Five common situations.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>Published an hour ago, no impressions, status "In review".</p><ul><li>Raise the budget</li><li>Wait</li><li>Delete it and start again</li></ul><p class="quiz-why">Review usually takes less than a day but can take longer. Editing the ad can send it back to the start.</p></div><div class="quiz-q" data-correct="3"><p>A 25 daily budget spent 30 on Tuesday.</p><ul><li>Ask for a refund</li><li>Lower the budget to 20</li><li>Nothing, check the week's total</li></ul><p class="quiz-why">The daily figure is an average. Meta may spend more on days with better opportunities.</p></div><div class="quiz-q" data-correct="1"><p>1,200 clicks, a great click rate, no sales. The objective is Traffic.</p><ul><li>Build a Sales campaign</li><li>Write a new headline</li><li>Add more countries</li></ul><p class="quiz-why">The campaign did what you asked. It found people who click.</p></div><div class="quiz-q" data-correct="3"><p>Four ad sets, 10 a day each, all "Learning limited".</p><ul><li>Add a fifth to find a winner</li><li>Edit them daily</li><li>Combine them into one</li></ul><p class="quiz-why">Forty in one place gives the system four times as many results to learn from.</p></div><div class="quiz-q" data-correct="2"><p>Meta reports 50 sales. Your shop received 31 orders in total.</p><ul><li>The shop is wrong</li><li>Meta may count views, or the Pixel fires twice</li><li>Refund 19 people</li></ul><p class="quiz-why">First check for duplicate Purchase events, then compare the report with clicks only.</p></div></div>

If an ad is rejected, read the reason, fix that one thing and send it again. If you think Meta is wrong, ask for a review. Do not open a second account to get around it.

If the site will not load, try a private window first. That rules out extensions and old cookies. Then check Meta's status page.

## A weekly routine that takes fifteen minutes

1. Compare Meta's sales with real orders.
2. Check cost per sale against your limit, using at least seven days.
3. Stop ads that have spent three times your limit without a sale.
4. Add one new idea to replace them.
5. Write down what you changed and why.

Then close the tab until next week.

## Next step

Put last month's spend and revenue into the [ROAS calculator](/tools/roas-calculator/). If you have not spent anything yet, read [why use Meta ads](/blog/why-use-meta-ads/) first, or see [Instagram ads](/blog/instagram-ads/) for sizes and formats. For the two settings that decide most, continue with [Meta ads objectives](/blog/meta-ads-objectives/) and [Meta ads audiences](/blog/meta-ads-audiences/). If something is stuck, start with [Meta ads not working](/blog/meta-ads-not-working/).
