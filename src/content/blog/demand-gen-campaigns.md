---
title: "Demand Gen campaigns: what they are and when to use one"
seoTitle: "Demand Gen Campaigns: Setup, Budget and Specs"
answer: "A Demand Gen campaign is a Google Ads campaign that shows image, video, carousel and product ads on YouTube, Discover, Gmail, Maps and the Google Display Network. It reaches people before they search. Unlike Performance Max, it lets you choose the channels and audiences. The minimum budget is 5 US dollars a day."
description: "What a Demand Gen campaign is, how it differs from Performance Max, what budget it needs, the asset specs, and how to set one up step by step."
date: 2026-12-23
tool: google-ads-budget-calculator
category: google-ads
tags: [demand gen, google ads, campaign types, youtube ads, performance max]
author: gopal
sources:
  - title: "Google Ads Help: About Demand Gen campaigns"
    url: "https://support.google.com/google-ads/answer/13695777"
  - title: "Google Ads Help: Create a Demand Gen campaign"
    url: "https://support.google.com/google-ads/answer/13695389"
  - title: "Google Ads Help: Demand Gen asset specifications and guidelines"
    url: "https://support.google.com/google-ads/answer/13704860"
  - title: "Google Ads Help: Use Lookalike segments to grow your audience"
    url: "https://support.google.com/google-ads/answer/13541369"
  - title: "Google Ads Help: Create A/B experiments for Demand Gen campaigns"
    url: "https://support.google.com/google-ads/answer/13719071"
  - title: "Google Ads Help: Google Display Ads campaigns have a new home in Demand Gen"
    url: "https://support.google.com/google-ads/answer/17051545"
faq:
  - q: "What is a Demand Gen campaign in Google Ads?"
    a: "It is a campaign type for visual ads on YouTube (including Shorts), Discover, Gmail, Maps and the Google Display Network. You supply images, videos and text, choose audiences and channels, and Google's AI decides which combination to show to whom."
  - q: "What is the difference between Demand Gen and Performance Max?"
    a: "Performance Max runs across all Google channels, including Search and Shopping, and treats your audiences as hints. Demand Gen leaves Search results and Shopping out, and gives you more control over audiences, channels and creative tests."
  - q: "What is the minimum budget for Demand Gen?"
    a: "Google enforces a minimum average daily budget of 5 US dollars or the local equivalent. For target CPA bidding it recommends at least 10 times your target CPA per day, which is usually far more."
  - q: "Do I need video for a Demand Gen campaign?"
    a: "No. Google allows image-only and video-only campaigns, though it says using both usually performs better. Videos must be at least 5 seconds long, and those under 10 seconds cannot run in YouTube in-stream placements."
  - q: "Can Demand Gen run only on the Display Network or only on YouTube Shorts?"
    a: "Yes. Channel controls sit at ad group level, so you can pick the Google Display Network alone, YouTube Shorts alone, or any mix. Which channels are available depends on the ad type, the audience and the campaign settings."
  - q: "How long does a Demand Gen campaign take to learn?"
    a: "Google says a new campaign or bid strategy can show a Learning status for up to 7 days. Leave it alone during that time. For campaigns moved from Display, it suggests bid changes of no more than 15% and a week between changes."
draft: true
---

Search ads wait for someone to want something. Demand Gen goes looking for people who might, if they saw it. That makes it closer to a social media campaign than to a search one, and it will look like a failure if you judge it as if it were Search.

It also matters more than it did a year ago. Google is [moving Display campaigns into Demand Gen](/blog/google-display-ads/), so sooner or later most advertisers who use image ads on Google will be working in here.

## What is a Demand Gen campaign?

A Demand Gen campaign shows visual ads across Google's browsing and watching surfaces: YouTube, YouTube Shorts, Discover, Gmail, Maps (in beta) and the Google Display Network. [Google says](https://support.google.com/google-ads/answer/13695777) it can reach up to 3 billion monthly active users across them.

You control three things that the more automated campaign types mostly keep for themselves:

- **Who** sees the ads, through your own lists, custom segments, interests and lookalikes.
- **Where** they run, channel by channel.
- **What** they see, with creative tests you set up and read yourself.

![Map of a Demand Gen campaign: you choose audience, channels and creative, and the ads run on YouTube, Shorts, Discover, Gmail, Maps and the Display Network](/images/guides/demand-gen-control-map.svg)
*What you decide in Demand Gen, and where the ads can appear.*

## How is Demand Gen different from Performance Max and Search?

| Question | Search | Demand Gen | Performance Max |
| --- | --- | --- | --- |
| Reaches people who are | Searching now | Browsing and watching | All of these |
| Shows in Search results? | Yes | No | Yes |
| Can you choose channels? | Search and partners | Yes, by ad group | Built to use all of them |
| Can you target audiences? | Added to keywords | Yes | Hints only |
| Bids for | Clicks, conversions, value, impression share | Clicks, conversions, value | Conversions, value |
| Main job | Catch demand | Create demand | Maximise results from one goal |

*Based on [Google's comparison](https://support.google.com/google-ads/answer/13695777).*

The practical test is simple. If you want to know *which* audience or video worked, use Demand Gen. If you only care about the total number of sales and have solid conversion tracking, read the [Performance Max guide](/blog/performance-max-campaigns/) first.

## Who should use it, and who should not?

**Good fit:**

- You have photos or video that explain the product in a second or two.
- You already run Search and it has stopped growing, because everyone searching has seen you.
- You have a customer list or site visitors to build audiences from.
- You run ads on Instagram or TikTok and have creative you can reuse.

**Poor fit:**

- You have a tiny budget and need sales this week. Spend it on Search.
- Your conversion tracking is broken or missing.
- Your only image is a logo on a white background.
- You advertise in a sensitive category. Google limits where these ads run and which audiences they can use.

## How much budget does Demand Gen need?

There are two numbers, and they are easy to confuse.

- **The floor:** 5 US dollars a day, or the local equivalent. Below that Google will not publish the campaign.
- **The recommendation:** at least 10 times your target CPA per day, if you bid to a target CPA.

<p class="formula">Recommended daily budget = target CPA × 10</p>

So a target of 20 per lead points to 200 a day, or about 6,080 a month (200 × 30.4). That is a much bigger commitment than the floor suggests.

<div class="widget" data-widget="tenx"><h3>Try it: is my budget big enough?</h3><p class="widget-sub">Uses Google's "10 times target CPA" recommendation and 30.4 days a month. Works in any currency.</p><div class="widget-row"><div><label for="tx-cpa">Target cost per conversion</label><input id="tx-cpa" name="cpa" type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 20"></div><div><label for="tx-day">Daily budget you have</label><input id="tx-day" name="day" type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 60"></div></div><p class="widget-out" aria-live="polite">Enter both numbers to check your budget.</p></div>

### What if you cannot afford 10 times your CPA?

Aim at an earlier step. Google itself suggests optimising for lighter actions such as "add to basket" or a site visit. They happen more often and cost less each, so the same budget gives the system more to learn from.

There is a catch. A campaign trained on basket adds finds people who add to baskets, and not all of them pay. Keep an eye on the real sale as well. To plan from a sales goal instead, use the [Google Ads budget calculator](/tools/google-ads-budget-calculator/).

## What assets do you need?

| Asset | Shape | Recommended size | Limits |
| --- | --- | --- | --- |
| Image | Landscape 1.91:1 | 1200 x 628 | JPG or PNG, 5 MB |
| Image | Square 1:1 | 1200 x 1200 | JPG or PNG, 5 MB |
| Image | Portrait 4:5 | 960 x 1200 | JPG or PNG, 5 MB |
| Image | Vertical 9:16 | 1080 x 1920 | Made for Shorts |
| Logo | Square 1:1 | 1200 x 1200 | JPG or PNG, 150 KB |
| Video | 16:9, 1:1, 4:5 or 9:16 | 1080p | At least 5 seconds |
| Carousel cards | Landscape, square or portrait | As above | 2 to 10 cards |

*From [Google's asset specifications](https://support.google.com/google-ads/answer/13704860), checked on 23 December 2026.*

If you can only make three things, make a square image, a portrait image and a vertical video of 10 seconds or more. At nine seconds, the same video is shut out of YouTube in-stream.

Keep one idea per ad. All the images and videos in an ad share its headlines, so a "free delivery" headline can end up under a picture about something else. A second message needs a second ad.

## How do you set up a Demand Gen campaign?

1. **Check tracking first.** Make sure the Google tag records the action you care about.
2. **Create the campaign.** Choose Sales, Leads, Website traffic, or YouTube reach, views and engagements, then pick the conversion goal.
3. **Set bidding and budget.** Maximize conversions is the simple start if you have no history. Add a target CPA once you know your real cost.
4. **Build ad groups by audience.** Keep past visitors and new people apart. They behave differently and you will want to see both. The [audiences guide](/blog/google-ads-audiences/) compares the types.
5. **Choose channels.** "All Google channels" is the broad option, with the Display Network as an add-on. Pick by hand only when you have a reason, such as vertical video that belongs on Shorts.
6. **Decide on optimized targeting.** It is recommended by Google, and it can go beyond the audience you picked. Turn it off if you are testing that audience.
7. **Add the ads,** then wait. A new campaign can show "Learning" for up to seven days.

Location and language sit at ad group level by default. If you switch them to campaign level, for example to target a radius, you cannot switch back after publishing.

### A change to know about: lookalikes are now suggestions

A lookalike segment finds people who resemble your customers. It used to be a hard limit: choose narrow, balanced or broad and Google stayed within the closest 2.5%, 5% or 10% of people in your target location.

During 2026 that became a suggestion. [Google may now show ads outside the segment](https://support.google.com/google-ads/answer/13541369) if it expects better results. You can ask to opt out through a form on that page. If you are comparing this year's lookalike results with last year's, you are not comparing the same thing.

## How do you know if it is working?

Give each audience its own yardstick:

| Audience | Look at | Why |
| --- | --- | --- |
| Past visitors and customers | Cost per conversion | They know you, so sales should follow |
| New people | Cost per site visit or basket add, then sales over a longer period | Few will buy at first sight |
| Both | Brand searches and total sales | Some people see the ad and come back later by themselves |

For a fair answer about creative, run an experiment. [Google needs at least 50 conversions in each arm](https://support.google.com/google-ads/answer/13719071) to show results when you bid for conversions. At 20 per conversion, two arms cost about 2,000 to test. If that is out of reach, test on a lighter action, or change one big thing and not five small ones. The [sample size calculator](/tools/ab-test-sample-size-calculator/) shows how fast small differences get expensive.

<!-- [OWNER] Optional: you said you have used Demand Gen. Add 3 to 5 sentences: what you sold, which channel or audience worked, what you would do differently. Real numbers only. Delete this comment when filled. -->

## Quick game: which campaign would you choose?

<div class="widget" data-widget="quiz"><h3>Game: pick the campaign</h3><p class="widget-sub">Four short briefs. Choose the best starting point for each.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="1"><p>1. A plumber wants calls from people with a burst pipe today.</p><ul><li>Search</li><li>Demand Gen</li><li>Performance Max</li></ul><p class="quiz-why">The need is urgent and people are typing it into Google. Nobody is browsing Discover with water on the floor.</p></div><div class="quiz-q" data-correct="2"><p>2. A furniture brand has great vertical videos and wants to know which of two audiences responds better.</p><ul><li>Search</li><li>Demand Gen</li><li>Performance Max</li></ul><p class="quiz-why">Demand Gen lets you separate audiences by ad group and choose Shorts for vertical video. Performance Max treats audiences as hints, so the comparison would be muddy.</p></div><div class="quiz-q" data-correct="3"><p>3. A shop with 800 products and reliable sales tracking wants the most sales from one budget, on any channel.</p><ul><li>Search</li><li>Demand Gen</li><li>Performance Max</li></ul><p class="quiz-why">One sales goal, a product feed and no preference about channels is what Performance Max is built for.</p></div><div class="quiz-q" data-correct="2"><p>4. A Display campaign with static banners needs a new home, on the Display Network only.</p><ul><li>Search</li><li>Demand Gen</li><li>Performance Max</li></ul><p class="quiz-why">Display is moving into Demand Gen, and channel controls let you stay on the Display Network alone.</p></div></div>

## The mistake to avoid

Picture a campaign with a budget close to the floor, a target CPA copied from Search, and someone changing the settings every other day. Any one of those is survivable. Together they leave the campaign with too little data to learn from and no steady period to learn in.

So decide three things before launch: what you will count as a result, how much you will spend to find out, and the date you will next touch it.
