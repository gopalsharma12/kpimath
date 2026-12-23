---
title: "Landing page optimization: fix the leak before the button colour"
seoTitle: "Landing Page Optimization: What to Fix First"
answer: "Find the place where most visitors leave, and repair that first. Check in this order: does the page load on a phone, does the first line repeat the promise of the ad, is there proof, and is the form short enough? Only then test details. With under a few thousand visitors a month, large changes tell you something and small ones do not."
description: "Landing page optimization in the right order: find the biggest leak, see a before and after, learn how many visitors a test needs, and play two games."
date: 2026-12-23
tool: conversion-rate-calculator
category: ad-metrics
tags: [landing page optimization, landing page best practices, conversion rate, cro]
author: gopal
sources:
  - title: "Google Ads Help: Landing page (definition)"
    url: "https://support.google.com/google-ads/answer/14086?hl=en"
  - title: "Google Ads Help: Destination requirements"
    url: "https://support.google.com/adspolicy/answer/6368661?hl=en"
  - title: "Google Search Central: Core Web Vitals"
    url: "https://developers.google.com/search/docs/appearance/core-web-vitals"
  - title: "Google Search Central: Avoid intrusive interstitials and dialogs"
    url: "https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials"
  - title: "Unbounce: Conversion Benchmark Report, methodology"
    url: "https://unbounce.com/conversion-benchmark-report/methodology/"
  - title: "Search Engine Journal: Mobile landing page conversion gap (October 2025)"
    url: "https://searchenginejournal.com/new-report-reveals-an-8-mobile-landing-page-conversion-gap/557513"
faq:
  - q: "What is a good conversion rate for a landing page?"
    a: "Unbounce found a median of 6.6% on pages built with its tool, from 3.8% to 12.3% depending on the industry. A purchase of 900 will be far below that, a free newsletter above. Compare yourself with last month."
  - q: "Do I need a landing page, or is my homepage enough?"
    a: "The homepage answers \"Who are you?\". Somebody who clicked an ad has one particular question. If your business does only one thing, the homepage can be the landing page. Otherwise build one page per offer."
  - q: "How long should a landing page be?"
    a: "As long as the doubts. A free checklist needs one screen. A kitchen for 14,000 needs photos, prices, steps and reviews. Everything important goes first in both cases."
  - q: "How many fields should a form have?"
    a: "Only what you need for the next step. Every extra question loses people. An extra question that filters out unsuitable contacts can still be worth it."
  - q: "Should I remove the menu from a landing page?"
    a: "It is worth a test. Fewer exits help with one clear action. Keep a way to your imprint, privacy page and contact, because visitors and ad platforms look for them."
  - q: "How often should I change my landing page?"
    a: "Until the big leaks are closed, one change every two to four weeks. After that, only when you have a reason: a new question from customers, a new offer, a drop in the numbers."
draft: true
---

Search for advice on landing pages and you will find a green button that beat a red one by 21%. That is a fun story. It rarely helps somebody whose form does not open on an iPhone.

So here is another order: first find out **where** people leave. Then repair the biggest hole. Button colours come last, if at all.

## What is landing page optimization?

A landing page is the page people reach after clicking an ad or a link. Optimizing it means that more of them do what you built it for, without paying for more visitors.

What that brings can be calculated. A moving company buys 800 clicks a month at 1.50:

| | Before | After |
| --- | --- | --- |
| Clicks | 800 | 800 |
| Cost | 1,200 | 1,200 |
| Requests | 20 (2.5%) | 36 (4.5%) |
| Cost per request | **60** | **33** |

The numbers are invented, the effect is not: the page works on every single click, while a cheaper bid only works on the price. Try your own numbers in the [conversion rate calculator](/tools/conversion-rate-calculator/).

## Where do visitors leave?

![Of 1,000 clicks, 860 see the page, 420 read on, 90 start the form and 25 send it](/images/guides/landing-page-leak.svg)
*The moving company before the change, worked out for 1,000 clicks. Four steps, four different repairs.*

| Step | Lost | Where you see it |
| --- | --- | --- |
| Click to page | 140 (14%) | Clicks in the ad account against visits in Analytics |
| Page to reading | 440 (51%) | Scroll depth |
| Reading to form | 330 (79%) | An event when somebody touches the first field |
| Form to sent | 65 (72%) | Form started against form sent |

The largest percentage is not automatically the place to start. That many readers do not start a form is normal. But **72% of the people who had already begun to type** and then gave up? They wanted something from you. This is where I would look first.

You do not have such numbers? Then do the cheap test: give your phone to three people who do not know the page and ask them to request a quote. Say nothing. Watch.

## Which repairs help at which step?

### 1. They click, but the page never appears

A photo of 6 MB, a slow server, a cookie banner over everything. Google calls it good if the largest part of the page is visible within **2.5 seconds**. Measure it with PageSpeed Insights, on *mobile*, not on your office computer.

Also check whether the page can be reached at all. Google Ads rejects ads whose page shows an error, sits behind something its checking program cannot open, or sends people on to another domain.

### 2. They see it, and leave at once

Then the page does not answer "Am I in the right place?". The ad said "Moving within Lyon from 390". The page says "Your partner for logistics solutions".

![Left: Your partner for logistics, menu, stock photo, ten fields. Right: Moving within Lyon from 390, a review, three fields, button Get my price](/images/guides/landing-page-before-after.svg)
*The same company. The right side repeats what the ad promised.*

- **The headline takes up the ad**, best with the same words and the same price.
- **One sentence below** says what is included.
- **A real photo.** Your truck, your people. Everybody has seen the smiling couple with the box.
- **No window in front of it.** A newsletter pop-up in the third second asks for something before you have given anything. Google advises small banners instead of full-screen overlays.

### 3. They read, but do not begin

They have a doubt, and the page does not answer it. You do not have to guess it. It is in your emails. With the movers, it was always the same three:

| Question from emails | Now on the page |
| --- | --- |
| "Is that the final price?" | "Fixed price after a video call. No extras on the day" |
| "What if something breaks?" | "Insured up to 40,000. Last year: 3 claims in 412 moves" |
| "Do you have time on the 30th?" | A calendar with free days |

Such an answer beats every "trusted by thousands". Of course, the numbers must be true. Do not invent reviews either. Apart from being illegal in many countries, people notice.

### 4. They begin, and give up

Ten fields, among them "Fax" and "How did you hear about us?". Ask for each field: **what do we do with it tomorrow?** If the answer is "nothing", it goes.

- The number keypad should open for a phone number.
- An error message belongs next to the field, and what was typed must stay.
- The button says what happens: "Get my price", not "Submit".
- Below it: when will you call, and what will you not do?

One exception: if you get too many unsuitable requests, *one more* question can be right. How to work that out is shown with two forms in [Meta ads for B2B](/blog/meta-ads-b2b-b2c-d2c/).

<div class="widget" data-widget="sorter" data-a="Speed" data-b="Promise or proof" data-c="Form"><h3>Game: which hole is it?</h3><p class="widget-sub">Seven observations. Where do you have to repair?</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="They clicked but never arrived. The page is too slow or broken.">1,000 clicks, but only 610 visits in Analytics</li><li data-answer="c" data-why="They wanted to and could not or did not dare to finish.">200 people start to type, 30 send</li><li data-answer="b" data-why="The first screen does not pick up what the ad said.">Most leave without scrolling, though the page is fast</li><li data-answer="b" data-why="An unanswered doubt. Put the answer where they stop.">People read to the end and then look for "reviews" in the menu</li><li data-answer="c" data-why="One wrong character and everything is gone. Nobody types it twice.">After an error, the form is empty again</li><li data-answer="a" data-why="On a good connection you do not notice this. Your visitors do.">In the office it opens at once, on the train it takes nine seconds</li><li data-answer="b" data-why="The ad promises one thing, the page shows everything.">Ad for a children's bed, click leads to "All furniture"</li></ol></div>

## What is a good conversion rate?

Unbounce, a maker of landing page software, looked at 41,000 pages with 57 million conversions, from July 2023 to July 2024. The median was **6.6%**. On computers, pages did about 8% better than on phones, although 83% of the visits came from phones.

Pages in simple language, readable for a 5th to 7th grader, reached 11%. That does not prove that simple words are the reason. But it is free to try.

Do not take 6.6% as a goal. A download and a removal for 2,000 are both called "conversion". What matters is whether a request costs less than it brings.

## Do I have to run A/B tests?

Not at first. A test needs far more visitors than most people think.

Suppose your page is at 2.5%, and you hope for 3.5%. To notice this difference reliably, you need about **4,600 visitors per version**, so 9,200 altogether. With 800 clicks a month, that takes almost a year. For a green button that brings perhaps 0.1 points, you would need the rest of your life.

| Visitors a month | What I would do |
| --- | --- |
| Under 2,000 | Repair obvious mistakes, watch people, compare months |
| 2,000 to 10,000 | Test only big differences: offer, headline, form |
| More | Test regularly, details as well |

Work out your own number with the [sample size calculator](/tools/ab-test-sample-size-calculator/). And if you compare months instead of testing, keep in mind that December is not June.

<div class="widget" data-widget="quiz"><h3>Quiz: what comes first?</h3><p class="widget-sub">Four pages, one decision each.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="1"><p>500 visits a month, 6 orders. What do you do?</p><ul><li>Watch three people buy on their phones</li><li>A/B test of two button colours</li><li>Buy more visitors first</li></ul><p class="quiz-why">Three people find the big problems in an hour. A test would run for years.</p></div><div class="quiz-q" data-correct="3"><p>900 spent, 3% of 600 visitors send a request. What does one cost?</p><ul><li>30</li><li>45</li><li>50</li></ul><p class="quiz-why">3% of 600 is 18. 900 ÷ 18 = 50.</p></div><div class="quiz-q" data-correct="2"><p>The ad says "Tax return for freelancers, 149". What is the best headline?</p><ul><li>Welcome to Meyer and Partners</li><li>Your freelance tax return for 149, done in 10 days</li><li>Tax. Simple. Smart.</li></ul><p class="quiz-why">Same words, same price, and one new piece of information.</p></div><div class="quiz-q" data-correct="2"><p>Version B leads after two days with 9 against 5 conversions. Stop the test?</p><ul><li>Yes, B wins</li><li>No, let it run to the planned size</li><li>Yes, but keep A</li></ul><p class="quiz-why">With so few, chance decides. Whoever stops at the first lead often picks the wrong one.</p></div></div>

<!-- [OWNER] Optional: a landing page you changed, with the leak you found, the change, and conversion rate and cost per lead before and after. Delete this comment when filled. -->

## The check before the next campaign

<div class="widget" data-widget="checklist"><h3>On your phone, with mobile data</h3><p class="widget-sub">Click your own link, not the ad, or you pay for it.</p><ul class="checklist"><li><label><input type="checkbox"><span>I see the main part in under three seconds</span></label></li><li><label><input type="checkbox"><span>The first line repeats what the ad promises</span></label></li><li><label><input type="checkbox"><span>Price or price range is visible, or it says why not</span></label></li><li><label><input type="checkbox"><span>The three most common doubts are answered</span></label></li><li><label><input type="checkbox"><span>One main action, and the button says what happens</span></label></li><li><label><input type="checkbox"><span>No field that nobody needs tomorrow</span></label></li><li><label><input type="checkbox"><span>I sent a test request and it arrived</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Send yourself a request, today, on your phone. More pages than you would think fail right there: the email ends up in spam, or the thank-you page is missing. After that, set up two events, *form started* and *form sent*. From then on, you know where the hole is. If your visitors come from Google Ads, the guide to [Quality Score](/blog/quality-score-google-ads/) shows how Google rates the page.
