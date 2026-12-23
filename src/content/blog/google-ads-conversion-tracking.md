---
title: "Google Ads conversion tracking: set it up, then test it"
seoTitle: "Google Ads Conversion Tracking: Setup and Test"
answer: "Google Ads conversion tracking records what people do after they click your ad, such as an order, a form or a call. Create a conversion action under Goals, choose whether it loads by page address or by code, set how it is counted and valued, then place a test order before you spend anything."
description: "Set up Google Ads conversion tracking step by step: what to count, which method to use, the four settings that matter, and how to test it before you spend."
date: 2026-12-23
tool: conversion-rate-calculator
category: analytics
tags: [conversion tracking, google ads, google tag manager, ga4, enhanced conversions]
author: gopal
sources:
  - title: "Google Ads Help: About conversion measurement"
    url: "https://support.google.com/google-ads/answer/1722022"
  - title: "Google Ads Help: Set up your web conversions"
    url: "https://support.google.com/google-ads/answer/6095821"
  - title: "Google Ads Help: About primary and secondary conversion actions"
    url: "https://support.google.com/google-ads/answer/11461796"
  - title: "Google Ads Help: About conversion counting options"
    url: "https://support.google.com/google-ads/answer/3438531"
  - title: "Google Ads Help: About conversion windows"
    url: "https://support.google.com/google-ads/answer/3123169"
  - title: "Google Ads Help: Use a transaction ID to minimize duplicate conversions"
    url: "https://support.google.com/google-ads/answer/6386790"
  - title: "Google Ads Help: Troubleshooting conversion tracking status"
    url: "https://support.google.com/google-ads/answer/1722021"
  - title: "Tag Manager Help: Google Ads conversions"
    url: "https://support.google.com/tagmanager/answer/6105160"
faq:
  - q: "How do I know if Google Ads conversion tracking is working?"
    a: "Open Goals, then Summary, and read the Status column. Active means it is recording. Then place a test order with Tag Assistant open and compare one week of conversions with your real orders. A green status only proves that something was recorded, not that it was the right thing."
  - q: "Can I run Google Ads without conversion tracking?"
    a: "You can, with Maximize clicks or manual bids, but you will see clicks and cost with no idea which ones became customers. Bidding strategies that aim for sales have nothing to learn from. Set up tracking first, even for a very small budget."
  - q: "Should I use the Google Ads tag or import from GA4?"
    a: "Pick one of them as primary for each action. The Google Ads tag offers more ad features, including view-through conversions. Importing is quicker if your GA4 events already work. If both are primary for the same sale, the sale can be counted twice."
  - q: "Why does Google Ads show conversions on days without orders?"
    a: "Because it reports a conversion on the day of the ad click, not the day of the sale. Someone who clicks on Monday and buys on Thursday appears under Monday. Recent days therefore look weaker than they are and fill up later."
  - q: "Do I need Google Tag Manager?"
    a: "No. The Google tag can record a page load without extra code. Tag Manager is worth it when you track button clicks, order values or several platforms, because you can change tags without editing the site each time."
  - q: "What does \"Awaiting conversions\" mean?"
    a: "Nothing has been recorded in the last 7 days. The action may be new, the campaigns may be paused, or there may be too few visitors. If you know that sales happened, test the tag."
draft: true
---

Wrong tracking is worse than none. With none, you know that you are guessing. With wrong tracking, the numbers look fine, and automated bidding spends your budget on more of whatever was counted by mistake.

So this guide gives as much room to choosing and testing as it does to the setup screens.

*Steps checked against Google's help pages on 23 December 2026. Menu names move, so look for the closest match.*

## How does conversion tracking work?

![The path of a tracked sale in four steps: ad click, visit, thank-you page and report in Google Ads](/images/guides/conversion-tracking-path.svg)
*The tag on the last page is what tells Google a sale happened.*

Somebody clicks your ad and a cookie remembers the click. Later they reach a page that only buyers see, such as "Thank you for your order". A small piece of code there, the tag, reports back. Google matches the two and credits the campaign, the keyword and the ad.

Two things can break: the tag never fires, or it fires for people who did not buy. The second is harder to notice.

## Which actions should you count?

Google splits conversion actions into two kinds:

- **Primary** actions appear in the "Conversions" column and steer automated bidding.
- **Secondary** actions are there to look at. They appear only in "All conversions". One exception: put a secondary action in a custom goal and it does steer bidding.

I would keep one primary action per campaign, the one closest to money. Everything else is secondary or not tracked at all.

<div class="widget" data-widget="sorter" data-a="Primary" data-b="Secondary" data-c="Skip"><h3>Game: what deserves to be primary?</h3><p class="widget-sub">You sell garden sheds online. How would you label each action?</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="This is the money. Bidding should chase it.">Order completed</li><li data-answer="b" data-why="Useful for seeing where people drop out, but most baskets are never paid for.">Shed added to the basket</li><li data-answer="c" data-why="Nearly every visitor does it, so it says nothing about buying.">Visited the home page</li><li data-answer="b" data-why="Interesting to watch. If it steers bidding, you pay for people who like brochures.">Brochure downloaded</li><li data-answer="a" data-why="For made-to-order sheds, a quote request is how a sale starts, so it can be the main action of that campaign.">Quote requested, in a campaign that sells only made-to-order sheds</li></ol></div>

## Which setup method should you use?

| Method | Good for | Watch out for |
| --- | --- | --- |
| **Page address (URL)** | A form or shop with its own thank-you page | Not meant for order values |
| **Code on the page** | Order values, order numbers, button clicks | Needs someone who can edit the site |
| **Google Tag Manager** | Same as code, plus several platforms in one place | An empty value field is sent as 0 |
| **Import from GA4** | Sites where GA4 events already work | Can count the same sale twice next to a Google Ads tag |
| **Shop or website plugin** | Shopify, WooCommerce and similar | Do not add a second tag by hand |

### The steps, for a page address

1. Open **Goals**, then **Summary**, and choose **Create conversion action**.
2. Under conversions on a website, enter your domain and press **Scan**. Google looks for a tag that is already there.
3. Choose the category that fits, such as Purchase or Submit lead form.
4. Select the option to set it up **automatically without code**, then the event type.
5. Set the match to **URL contains** and type the part that only your thank-you page has, such as `order-confirmed`.
6. Open **Conversion settings** and go through the four choices in the next section.
7. Save, and install the Google tag if the scan did not find one.

Before step 5, open that address yourself without ordering anything. If the page loads for anyone, or is linked from a menu, you will count visitors who never bought.

## What settings matter most?

| Setting | For a shop | For leads |
| --- | --- | --- |
| **Count** | Every | One |
| **Value** | A different value for each order | An average value per lead |
| **Click window** | 30 days, unless people decide slowly | Often longer, up to 90 |
| **Attribution** | Data-driven | Data-driven |

What else differs between the two is in [lead generation vs ecommerce](/blog/google-ads-lead-generation-vs-ecommerce/).

**Count** decides what happens when one click leads to two actions. Two orders are worth more than one. Two copies of the same form are not.

**Value** for a lead takes one line of maths:

<p class="formula">Value of a lead = share of leads who buy × profit per sale</p>

If 1 lead in 5 becomes a customer and a customer earns you 300, a lead is worth 0.20 × 300 = 60. The [cost per lead calculator](/tools/cost-per-lead-calculator/) shows the other side, what each one costs you.

**Window** is how long after the click a sale still counts. The default is 30 days. If your customers take six weeks to decide, those sales disappear from your reports.

**Attribution** is the rule for sharing a sale between several ads. See [attribution models](/blog/attribution-models/) with one sale worked through.

### How do you stop double counting?

A customer reloads the confirmation page, and one order becomes two. The cure is a **transaction ID**: send your own order number with the conversion, and Google ignores the second copy.

It must be a new number each time. If a developer types a fixed value as a test and forgets it, Google may keep only the first order and drop the rest. If you see IDs beginning with `GG_`, your site is not sending its own number, and Google filled the gap with a temporary one.

### Game: how many conversions?

<div class="widget" data-widget="quiz"><h3>You be the counter</h3><p class="widget-sub">What will the "Conversions" column show? The window is 30 days.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>Count is set to Every. One person clicks once, orders on Monday and orders again on Thursday.</p><ul><li>1</li><li>2</li><li>0, the second visit cancels the first</li></ul><p class="quiz-why">Both orders followed the same click and both fall inside the window.</p></div><div class="quiz-q" data-correct="1"><p>Count is set to One. The same person clicks once and sends your quote form three times.</p><ul><li>1</li><li>3</li><li>It depends on the browser</li></ul><p class="quiz-why">One keeps a single conversion per click for that action. That is why it suits leads.</p></div><div class="quiz-q" data-correct="3"><p>A buyer reloads the thank-you page. Count is Every and there is no transaction ID.</p><ul><li>Always 1</li><li>0</li><li>Possibly 2</li></ul><p class="quiz-why">The tag can fire again. With a transaction ID, the copy would be recognised.</p></div><div class="quiz-q" data-correct="1"><p>Someone clicks on 1 March and orders on 10 April.</p><ul><li>0</li><li>1, under 1 March</li><li>1, under 10 April</li></ul><p class="quiz-why">It is 40 days later, outside the 30-day window. A longer window would have counted it under 1 March.</p></div></div>

## How do you track calls and sales that happen later?

**Phone calls.** Google can count calls from the ad itself, and calls to a number on your site, by showing a forwarding number that it can follow. You set how long a call must last to count. The default is 60 seconds. If you take bookings in 30, most of your real customers are missing, so check the lengths in the call details report before you choose.

**Sales closed offline.** If a form today becomes a contract next month, you can upload the result to Google Ads later. Google then learns which clicks bring customers and not only forms. Start this once simple form tracking has worked for a few weeks.

## How do you test it before spending?

1. Open Google's **Tag Assistant** and connect your site.
2. Place a real order with a real card, and refund it afterwards. For a form, send it with the word TEST.
3. Check that the conversion fires **once**, on the last page only, with the right value.
4. Reload the thank-you page. Nothing new should count.
5. Do it again on your phone.
6. After launch, compare one week in Google Ads with your order list.

Then read the **Status** column under Goals, Summary:

| Status | Meaning | Do this |
| --- | --- | --- |
| Active | Conversions are arriving | Still compare with your orders |
| Needs attention | It records, but something is off | Open it and read the alert |
| Misconfigured | It has stopped | Fix the tag today, because bidding is working with missing sales |
| Awaiting conversions | No sales seen for a week | Test it, unless it is brand new |

## Why don't the numbers match your shop?

![A click on Monday and an order on Thursday: Google Ads reports the sale on Monday, your shop reports it on Thursday](/images/guides/conversion-tracking-click-date.svg)
*Same sale, two dates.*

They never match exactly, and that is normal. The usual reasons:

- **The date.** Google Ads reports a sale on the day of the click. Your shop uses the day of the order.
- **The credit.** Google Ads sees only its own clicks. GA4 also sees email, social and search.
- **The column.** "All conversions" includes your secondary actions. Compare the plain "Conversions" column.
- **Consent.** Some visitors refuse cookies, and Google may estimate part of what is missing.

A steady gap is fine. A gap that jumps in one week means something broke.

## What about consent and enhanced conversions?

If you advertise in the European Economic Area, Google asks you to have **consent mode** set up, which passes on each visitor's cookie choice. It is not a cookie banner, and you still need one.

**Enhanced conversions** send customer details that the buyer gave you, such as an email address, in scrambled (hashed) form so Google can match more sales. It can recover conversions that cookies miss. It is still customer data, so mention it in your privacy policy and check the rules where you sell. This is not legal advice.

<!-- [OWNER] Optional: a tracking mistake you found in a real account, what it did to the numbers and how you noticed. Delete this comment when filled. -->

## Before you launch

<div class="widget" data-widget="checklist"><h3>Tracking checklist</h3><p class="widget-sub">Your ticks are not saved.</p><ul class="checklist"><li><label><input type="checkbox"><span>One primary action, the one closest to money.</span></label></li><li><label><input type="checkbox"><span>The thank-you page cannot be reached without buying.</span></label></li><li><label><input type="checkbox"><span>Count is Every for orders or One for leads.</span></label></li><li><label><input type="checkbox"><span>Orders send a value and a unique order number.</span></label></li><li><label><input type="checkbox"><span>A test order counted once, also on a phone.</span></label></li><li><label><input type="checkbox"><span>I have a date to compare the first week with real orders.</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text"></p></div>

When all six are done, you are ready to choose [a bidding strategy](/blog/google-ads-bidding-strategies/). If you have not built the campaign yet, go to [the beginner's guide](/blog/google-ads-for-beginners/). And if you want to know whether your rate is any good, the [conversion rate calculator](/tools/conversion-rate-calculator/) will find the weakest step.

Advertising on Facebook or Instagram too? Google's tag does not report to Meta, so you also need the [Meta Pixel](/blog/meta-pixel/).
