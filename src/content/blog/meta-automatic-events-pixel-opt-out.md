---
title: "Meta Automatic Events: what the Pixel change means for you"
seoTitle: "Meta Automatic Events and how to opt out"
answer: "Meta is reported to be turning on Automatic Events for some existing Pixels, letting its AI add standard events such as Purchase or Lead from the activity the Pixel already sees. Meta notifies advertisers first, and you can opt out in Events Manager. Check your Pixel settings before the date in your notice."
description: "Meta's Automatic Events for existing Pixels explained: what it does, which accounts are affected, why added events can distort reporting, and how to opt out."
date: 2026-12-23
category: platform-updates
tags: [meta ads, meta pixel, automatic events, tracking, conversions]
author: gopal
sources:
  - title: "Useryze: Meta will turn on automatic events for some existing Pixels unless you opt out"
    url: "https://www.useryze.com/news/meta-automatic-events-existing-pixels-30-day-notice-opt-out-events-manager"
faq:
  - q: "What are Meta Automatic Events?"
    a: "Reports say Meta's AI reviews the activity your Pixel already sends and adds standard events, such as Purchase or Lead, without new code. Added purchase events carry no value or currency."
  - q: "Will Automatic Events change my ad delivery?"
    a: "Reports say it only affects delivery if an ad set or custom conversion uses the added event. It can still change the numbers you see in reporting."
  - q: "How do I opt out?"
    a: "Reports say to open Events Manager, select the Pixel or dataset, open Settings and look for Automatic events, and also check the older option for tracking events automatically without code. Menus differ by account, so follow the notice Meta sent you."
draft: true
---

**Status of this page: unconfirmed.** At the time of writing, the details below come from third-party reports. We could not open Meta's own help page, so check the notice in your own Events Manager before acting. This page is updated when Meta's documentation is confirmed.

## What is reported

Meta is reported to be giving advertisers about 30 days' notice before turning on Automatic Events for some existing Pixels. The feature lets Meta's AI add standard events, such as Purchase or Lead, based on what the Pixel already sees on your site. Reports say it does not change or remove events you set up yourself and that it removes duplicates. The added Purchase events carry no value or currency, which matters if you report revenue or ROAS from Meta.

Notices reportedly arrive by email, and each names the Pixel and date. One third-party report cites 7 January 2027 for its notices, but yours may differ.

## Why it matters

Added events can raise the conversion counts you see without a real change in sales, and valueless Purchase events can pull down your reported ROAS. If you optimise towards the event in a campaign, the data feeding Meta's delivery changes as well. Compare your Meta conversions with your own sales data, for example with the [ROAS calculator](/tools/roas-calculator/), before and after the switch.

## What to do

1. Open Events Manager and list your Pixels and their events.
2. Read the notice Meta sent to each admin, and note the date.
3. Decide per Pixel whether you want automatic events. If your tracking is already accurate, switching them off avoids duplicate or valueless events.
4. Opt out in the Pixel's settings if needed, and look for the older option to track events automatically without code.
5. Record the date in your reporting notes so a later jump or dip is explained.

<!-- [OWNER] Replace the unconfirmed notice above after you check Events Manager and Meta's own help page. Do not publish until verified. -->
