---
title: "Quality Score in Google Ads: what it tells you and how to use it"
seoTitle: "Google Ads Quality Score: How to Use It"
answer: "Quality Score is a mark from 1 to 10 for a search keyword in Google Ads. It compares your expected click rate, ad relevance and landing page with other advertisers. Google says the score itself is not used in the auction. Treat it as a warning light: look at the weak part, fix that, and judge success by cost per sale."
description: "Google Ads Quality Score explained: what the 1 to 10 means, whether it lowers your costs, which keywords to fix first and what to do for each part."
date: 2026-12-23
tool: ctr-calculator
category: google-ads
tags: [quality score, google ads, ad rank, landing page, ctr]
author: gopal
sources:
  - title: "Google Ads Help: About Quality Score for Search campaigns"
    url: "https://support.google.com/google-ads/answer/6167118"
  - title: "Google Ads Help: 5 ways to use Quality Score"
    url: "https://support.google.com/google-ads/answer/6167130"
  - title: "Google Ads Help: Using Quality Score to guide optimizations"
    url: "https://support.google.com/google-ads/answer/6167123"
  - title: "Google Ads Help: About Ad Rank"
    url: "https://support.google.com/google-ads/answer/1722122"
  - title: "Doctor Ads: Quality Score vs CPC, 5,529 keywords (2026)"
    url: "https://thedoctorads.com/blog/google-ads-quality-score-vs-cpc"
faq:
  - q: "What is a good Quality Score?"
    a: "Google does not name one. In practice 7 or more means nothing is badly wrong. A 4 on a keyword that brings cheap sales is not a problem, and a 10 on one that never sells is not a success."
  - q: "Why does my keyword show a dash instead of a score?"
    a: "There were not enough searches that exactly match the keyword in the last 90 days. This is common for narrow keywords and new accounts. It does not stop your ads."
  - q: "Does changing the match type change Quality Score?"
    a: "No. The score is worked out from exact searches of your keyword, whichever match type you use."
  - q: "Can I see my old Quality Scores?"
    a: "Yes. Add the columns ending in (hist.) to the keyword table and segment by day. They show how the score changed inside the dates you chose."
  - q: "Does a restart or a new account reset a bad Quality Score?"
    a: "Do not count on it. According to Google, ad quality stays the same when you move an unchanged ad group somewhere else. The ad, the keyword or the page has to change."
  - q: "Do Performance Max and Display campaigns have a Quality Score?"
    a: "No keyword score, because the 1 to 10 belongs to keywords in Search campaigns. Performance Max shows Ad Strength instead, which is a different tool: it rates how complete your ad material is."
draft: true
---

A keyword has a Quality Score of 3 and looks like an emergency. It is also your best seller. Do you fix it? Sometimes yes and often no. This page shows how to tell.

## What is Quality Score?

Google gives each search keyword a mark from 1 to 10, if it has enough data. The mark compares you with the others who appeared for the **exact same search** during the last 90 days.

It is built from three parts, and each gets one of three grades: above average, average or below average.

![The three parts of Quality Score: expected click rate, ad relevance and landing page experience, with the question each one asks](/images/guides/quality-score-three-parts.svg)
*The number is the summary. The three grades are the useful bit.*

- **Expected click rate:** how likely people are to click your ad when they see it.
- **Ad relevance:** how closely the ad fits what the person meant.
- **Landing page experience:** how useful and relevant your page is after the click.

You compete against others here, not against a fixed standard. If rivals improve their ads and you change nothing, your grade can fall.

## Does Quality Score affect my position or cost?

This is where most articles go wrong. They print a formula: your bid times your Quality Score equals your rank. Google says something else: "Quality Score is not an input in the ad auction."

So is quality unimportant? No. There are two different things with similar names:

| | Quality Score, 1 to 10 | Ad quality in the auction |
| --- | --- | --- |
| When | A summary of the last 90 days | Worked out fresh for each search |
| Based on | Exact searches of the keyword | This search, place, device, time and more |
| Can you see it? | Yes, in the keyword table | No |
| Changes your rank and price? | No | Yes |

How that second one works is shown step by step in [the Google Ads auction](/blog/google-ads-auction/). The same three ideas are inside both. That is why the score is a hint about the thing that counts, like a car's warning light. Covering the light does not repair the engine.

### Is a 10 really half the price?

You will find tables that promise a big discount per click for a high score. Google does not publish such a table. One recent study looked at the numbers: 5,529 keywords in accounts run by one agency, January to June 2026.

![Cost per click by Quality Score from 1 to 10, compared with the normal price in the same account. All bars from 2 to 10 lie between 0.87 and 1.10 with no clear pattern](/images/guides/quality-score-cost-per-click.svg)
*1.00 is the middle price in the same account. Source: Doctor Ads, 2026.*

Between 2 and 10 there is no steady fall. That does not prove that quality is worthless. Keywords with a high score are often brand names or strong terms with other bids and rivals, so it is not a clean test. And it is one agency's data. But it is a good reason not to promise your boss a 50% discount for a 10.

## How do I find my Quality Score?

1. In Google Ads open **Campaigns**, then **Keywords**.
2. Select the columns icon, then **Modify columns for keywords**.
3. Open the **Quality score** group and tick Quality Score, Exp. CTR, Ad Relevance and Landing Page Exp.
4. Select **Apply**.

Sort by cost, not by score. You will see why in a second.

A dash means too little data. Leave it. Google warns not to add the scores up or average them into one figure for the account, because they are not made for that.

## Which keywords should I fix first?

Never start with the lowest number. Start with the money. Here is an invented account that can pay up to 40 per sale:

| Keyword | Cost a month | Cost per sale | Score | Weak part | What to do |
| --- | --- | --- | --- | --- | --- |
| walking boots | 900 | 62 | 4 | Landing page | **Fix first.** Big spend, too expensive |
| waterproof walking boots | 600 | 24 | 3 | Expected click rate | Works. Try one new ad, carefully |
| kids walking boots | 300 | 55 | 5 | Ad relevance | **Fix second.** Give it its own ad |
| red leather hiking boots size 9 | 6 | no sales | 2 | All three | Ignore or pause |

The lowest score of all is on a keyword that costs 6 a month. An hour spent there is an hour lost.

So ask three questions in this order: does it cost much, is it too expensive per sale, and only then, which part is below average?

<div class="widget" data-widget="sorter" data-a="Fix" data-b="Leave"><h3>Game: fix it or leave it?</h3><p class="widget-sub">You can pay up to 40 per sale.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="b" data-why="It earns well. Changing the ad for the sake of a number could make it worse.">Score 4, 700 a month, 18 per sale</li><li data-answer="a" data-why="Large cost, too expensive, and a clear weak part.">Score 5, 1,200 a month, 71 per sale, page below average</li><li data-answer="b" data-why="A dash means too few exact searches. Nothing is broken.">No score, 90 a month, 25 per sale</li><li data-answer="a" data-why="A high score does not pay bills. People click and do not buy, so look at the offer and the search terms.">Score 9, 800 a month, 95 per sale</li><li data-answer="b" data-why="Three clicks a month cannot tell you anything.">Score 1, 4 a month, no sales</li></ol></div>

## How do I improve each part?

### Expected click rate is below average

People see the ad and choose somebody else.

- Put the thing they searched for in a headline, in normal words.
- Give a reason to choose you: price from, delivery time, guarantee, number in stock.
- Replace "Quality you can trust" with a fact.
- Check what the rivals say. If everybody offers free delivery, that is not a reason any more.

Google adds a useful warning. A more exact ad can bring **fewer** clicks and **more** sales. "Boots from 140" sends bargain hunters away, and that may be what you want. See [what is a good CTR](/blog/what-is-a-good-ctr/) before you chase clicks.

### Ad relevance is below average

One ad is trying to serve different needs. "Kids walking boots" and "mountaineering boots" should not share an ad.

- Split the ad group by need, not by spelling.
- Write each ad for its group. The guide to [responsive search ads](/blog/responsive-search-ads/) has 15 example headlines.
- Remove keywords that you cannot honestly write an ad for.

This is usually the easiest of the three, because it takes an hour and no developer.

### Landing page experience is below average

The page does not deliver what the ad said, or it is hard to use.

- Send people to the matching page. A search for flannel shirts should land on flannel shirts, not on the home page.
- Repeat the offer from the ad at the top.
- Test the page on your phone: can you see the price and the button without looking for them? The [landing page guide](/blog/landing-page-optimization/) shows what to repair first.
- Make it faster and remove pop-ups that cover the text.

Google suggests watching the conversion rate as a stand-in for a good page. It does not change the grade, but it is what you want anyway. The [conversion rate calculator](/tools/conversion-rate-calculator/) helps to compare before and after.

## What does not help?

- **Moving keywords to a new campaign or account.** Same ad and page, same quality.
- **Changing the match type.** The score does not look at it.
- **Bidding more.** That can lift your position, but it does not make the ad better.
- **One keyword per ad group for everything.** It creates hundreds of tiny groups with too little data.
- **Checking every day.** The score looks back 90 days, so a change takes a while to show.

<!-- [OWNER] Optional: a keyword where you raised one component, with the before and after for cost per sale (not only the score). Delete this comment when filled. -->

<div class="widget" data-widget="quiz"><h3>Quiz: what would you do?</h3><p class="widget-sub">Four short situations.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>An agency reports "average Quality Score rose from 5.8 to 6.9". What do you ask?</p><ul><li>How to reach 8</li><li>What happened to the cost per sale</li></ul><p class="quiz-why">Google itself says the score should not be averaged or used as a target.</p></div><div class="quiz-q" data-correct="3"><p>Ad relevance is below average for 12 of 30 keywords in one ad group. Best first step?</p><ul><li>Raise the bids</li><li>Build a new website</li><li>Move the 12 into groups with their own ads</li></ul><p class="quiz-why">They need a different message, so they need a different ad.</p></div><div class="quiz-q" data-correct="1"><p>The score fell from 7 to 6 and you changed nothing. Is that possible?</p><ul><li>Yes, the others may have improved</li><li>No, it must be an error</li></ul><p class="quiz-why">The grades compare you with other advertisers on the same searches.</p></div><div class="quiz-q" data-correct="2"><p>A new "Prices from 140" ad gets fewer clicks but more sales for the same money. Keep it?</p><ul><li>No, the click rate fell</li><li>Yes</li></ul><p class="quiz-why">The ad now tells the wrong people not to click. That is a good ad.</p></div></div>

## Next step

Open your keyword table, sort by cost and look only at the top ten. Mark those above your limit per sale, and write down the weak part of each. That short list is your work for the month. If you do not know your limit, start with the [break-even ROAS calculator](/tools/break-even-roas-calculator/). If most of the list is one campaign, use the diagnosis in [Google Search campaigns](/blog/google-search-campaigns/).
