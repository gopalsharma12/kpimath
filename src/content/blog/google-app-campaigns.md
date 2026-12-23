---
title: "Google App campaigns: how they work and what a test costs"
seoTitle: "Google App Campaigns: Setup and Real Costs"
answer: "Google App campaigns advertise an Android or iPhone app on Search, Google Play, YouTube, Discover and other apps. You supply text, images, videos, a budget and a target, and Google builds the ads. There are three types: installs, engagement and pre-registration. Google suggests a daily budget of at least 50 times your target cost per install."
description: "How Google App campaigns work: the three types, bids, the 50 times budget rule, what an install is worth to you, assets, tracking and common mistakes."
date: 2026-12-23
tool: cac-calculator
category: google-ads
tags: [app campaigns, google ads, cost per install, mobile apps, app marketing]
author: gopal
sources:
  - title: "Google Ads Help: About App campaigns"
    url: "https://support.google.com/google-ads/answer/6247380"
  - title: "Google Ads Help: About the different types of App campaigns"
    url: "https://support.google.com/google-ads/answer/15997092"
  - title: "Google Ads Help: Best practices for App campaigns"
    url: "https://support.google.com/google-ads/answer/14104492"
  - title: "Google Ads Help: Set up your App campaigns, best practices"
    url: "https://support.google.com/google-ads/answer/6167162"
  - title: "Google Ads Help: Tips for maximizing your App campaign"
    url: "https://support.google.com/google-ads/answer/9176652"
  - title: "Google Ads Help: About App campaign network distribution"
    url: "https://support.google.com/google-ads/answer/15400292"
faq:
  - q: "Do Google App campaigns work for iPhone apps?"
    a: "Yes, install and engagement campaigns can promote apps from the Apple App Store. Pre-registration campaigns are for Android only. Measuring results is harder on iPhone, so plan the tracking with your developer before you start."
  - q: "Can I choose keywords or placements?"
    a: "Not in the way you do in a Search campaign. Google finds the people and places from your assets, bid, location and goal. You can block unwanted sites and apps for the whole account with a placement exclusion list."
  - q: "How long does an App campaign need to learn?"
    a: "Google asks you to avoid big changes until the campaign has 100 conversions. At 10 installs a day, that is about ten days."
  - q: "What is a good cost per install?"
    a: "One that is lower than what an install earns you. A price of 3 is cheap for a banking app and ruinous for a free game with ads. Work out your own limit before you compare it with others."
  - q: "How many installs do I need for an engagement campaign?"
    a: "At least 50,000. Google asks for this minimum, plus deep links, audience lists and in-app tracking. Smaller apps should bring people back with notifications and email first."
  - q: "What happened to Universal App Campaigns?"
    a: "They are the same product under an older name. Google now calls them App campaigns."
draft: true
---

Getting installs is easy. Getting installs from people who open the app twice is not. App campaigns do what you ask for, so if you ask for cheap installs, you get cheap installs. This page is about asking for the right thing, and about what a fair test costs before you spend it.

## How do App campaigns work?

You do not write finished ads. You hand over the parts: lines of text, images, videos and your store page. Google puts them together in different ways and shows them in Google Search, on Google Play, on YouTube, in Discover, and inside other apps and sites.

You decide five things: the goal, the target price, the daily budget, the countries and languages, and the material. Google decides the rest.

That is why two questions matter more than any setting. **What do I tell Google is a success? And what is that success worth?**

## Which of the three types do I need?

| Type | Use it when | What you need |
| --- | --- | --- |
| Installs | You want new users | An app in Google Play or the App Store |
| Engagement | People installed it and drifted away | 50,000 installs, deep links, audience lists |
| Pre-registration | Your Android app is not out yet | Release within 90 days, and countries where it is not available yet |

Almost everyone starts with installs. Inside this type there is a second choice, and it matters more:

![Three goals inside an install campaign: all users is cheapest per install, users likely to act costs more, and a chosen action such as a purchase costs most but is closest to money](/images/guides/app-campaigns-three-goals.svg)
*The further right you go, the fewer results you get and the more each one is worth.*

- **Install volume, all users.** The most installs for the money. Good for a first test and for apps that earn from ads.
- **Install volume, users likely to act.** Still paid per install, but Google looks for people who may also sign up or buy. Google suggests a target at least 20% higher.
- **In-app actions.** You set a price for a sign-up, a trial or a purchase. Google recommends an action that at least 10 different users complete each day. With fewer, the system has too little to learn from.

## What is an install worth?

Work backwards from the money. Take an invented habit app with a yearly plan. After the store's fee, 25 is left per subscriber. In the UK, 5 of 100 people who install it subscribe.

<p class="formula">Most you can pay per install = income per buyer × share of installs that buy</p>

25 × 0.05 = 1.25 per install. At 1.20 there is almost nothing left, but you do not lose money in year one, and renewals come on top.

Now somebody shows you installs for 0.40 in another country, where 1 in 100 subscribes.

| | Country A | Country B |
| --- | --- | --- |
| Spend | 1,800 | 1,800 |
| Price per install | 1.20 | 0.40 |
| Installs | 1,500 | 4,500 |
| Subscribers | 75 | 45 |
| **Cost per subscriber** | **24** | **40** |
| Income after store fee | 1,875 | 1,125 |

![Country B brings three times as many installs, but each subscriber costs 40 there and 24 in country A](/images/guides/app-campaigns-cheap-installs.svg)
*Three times the installs, and a loss.*

If you put both countries in one campaign that counts installs, most of the money goes to country B. The report will look wonderful. So **split countries that behave differently into separate campaigns**, and judge them by buyers. The [CAC calculator](/tools/cac-calculator/) gives the cost per paying customer.

<div class="widget" data-widget="quiz"><h3>Game: which campaign wins?</h3><p class="widget-sub">Look past the cost per install.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>A: 1,000 installs at 0.50, and 5 people buy. B: 200 installs at 2.50, and 20 people buy.</p><ul><li>A, it is five times cheaper</li><li>B</li></ul><p class="quiz-why">Both cost 500. A pays 100 per buyer, B pays 25.</p></div><div class="quiz-q" data-correct="1"><p>Your app is free and earns 0.30 per user from ads. Which goal fits?</p><ul><li>Install volume with a target below 0.30</li><li>Purchases</li></ul><p class="quiz-why">Nobody buys anything in this app, so there is no purchase to count. The install itself, or people coming back, is the value.</p></div><div class="quiz-q" data-correct="3"><p>You want purchases, but only 2 a day happen. What should you ask Google for?</p><ul><li>Purchases, and wait</li><li>All installs</li><li>An earlier step that many buyers take, such as starting a trial</li></ul><p class="quiz-why">Google recommends an action done by at least 10 users a day. A step close to the purchase gives more data and still points at buyers.</p></div></div>

## How much budget does a test need?

Google gives ratios, and they surprise small developers:

| Goal | Daily budget, at least | Example |
| --- | --- | --- |
| Installs | 50 × target cost per install | 1.20 × 50 = 60 a day |
| In-app action | 10 × target cost per action | 24 × 10 = 240 a day |
| Pre-registration | 50 × target | 0.80 × 50 = 40 a day |
| Engagement | 15 × target cost per action | 6 × 15 = 90 a day |

These are recommendations, not limits. You can start with less, but then learning takes longer.

A first test for the habit app: 60 a day for 30 days is 1,800. If you cannot lose that amount, do not start the campaign yet. Improve the store page and ask for reviews first, because both help every later campaign as well.

## What do I need before the start?

<div class="widget" data-widget="checklist"><h3>Ready to launch?</h3><p class="widget-sub">The tracking comes first. Without it, the rest is guessing.</p><ul class="checklist"><li><label><input type="checkbox"><span>Google Analytics for Firebase, or an approved tracking partner, is built into the app</span></label></li><li><label><input type="checkbox"><span>Installs and at least one action inside the app arrive in Google Ads</span></label></li><li><label><input type="checkbox"><span>I installed the app from the store myself and saw the event appear</span></label></li><li><label><input type="checkbox"><span>Auto-tagging is on in the account settings</span></label></li><li><label><input type="checkbox"><span>I know the most I can pay per install, by country</span></label></li><li><label><input type="checkbox"><span>The store page has current screenshots and its first line says what the app does</span></label></li><li><label><input type="checkbox"><span>For iPhone: the developer has set up Apple's privacy prompt and SKAdNetwork</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## What should the ads show?

You can add up to 10 texts, 20 images and 20 videos per ad group. You do not need 50 pieces on day one. You need different **ideas**, not different colours.

- **Text:** each line must make sense alone, because Google mixes them. "Plan your week in 2 minutes" works. "And it is free!" does not.
- **Video:** 10 to 30 seconds, upright, square and wide. Show the real app in the first seconds. If you add no video, Google may make one for you, and you may not like it.
- **Images:** the whole frame, little text, no fake buttons.
- **AI material:** some regions, including the EU and India, require a label on certain AI-made images and videos. Google Ads has a setting for it.

Then make one ad group per idea, for example "lose the paper list" and "build one habit", and see which one brings people who stay.

## What should I do in the first month?

1. **Week 1:** check that events arrive. Do not judge the price per install yet. Google warns that it can look too high at first, because results come in late.
2. **Until 100 conversions:** leave the goal, countries and bids alone.
3. **After that:** change one thing at a time, and by no more than about 20%.
4. **Each week:** add a new idea in place of the weakest one.
5. **Day 30:** compare the cost per buyer with your limit. Not the cost per install.

<!-- [OWNER] Optional: an App campaign you ran: target, real cost per install and how many users stayed or paid. Delete this comment when filled. -->

<div class="widget" data-widget="sorter" data-a="Fine now" data-b="Wait"><h3>Game: change it now or wait?</h3><p class="widget-sub">Your campaign is 5 days old and has 40 installs.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="b" data-why="A new goal starts the learning again.">Switch the goal from installs to purchases</li><li data-answer="a" data-why="Broken tracking teaches Google the wrong thing. Fix it at once.">Repair a sign-up event that is counted twice</li><li data-answer="b" data-why="Forty installs are too few to judge a price, and results arrive late.">Halve the target because installs cost 1.60 and not 1.20</li><li data-answer="a" data-why="A mistake in an ad should not wait for statistics.">Replace a video that shows an old price</li><li data-answer="b" data-why="Large location changes disturb learning too. Start a separate campaign later.">Add six more countries</li></ol></div>

## Which mistakes cost the most?

- **Asking for installs and hoping for buyers.** Google delivers the thing you count.
- **Mixing rich and low-price markets** in one campaign.
- **Two campaigns for the same app, country and language.** They compete with each other.
- **Counting every event.** Google advises one action per campaign, unless the actions are worth the same.
- **Sending traffic to a weak store page.** You pay for the visit, and the page loses the install.

## Next step

Write down two numbers for your main country: what a paying user brings in after fees, and how many of 100 installs pay. Multiply them. If the result is under 0.50, paid installs will be hard, and the better investment is the app itself. For the other campaign types, see the [overview of Google Ads campaigns](/blog/google-ads-campaign-types/).
