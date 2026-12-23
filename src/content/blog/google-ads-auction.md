---
title: "How the Google Ads auction works: Ad Rank and what you really pay"
seoTitle: "Google Ads Auction and Ad Rank Explained"
answer: "Every Google search with ads starts an auction. Google gives each ad an Ad Rank from six things, including your bid, the quality of the ad and page, and the search itself. Ads must first pass a minimum, then the highest Ad Rank goes on top. You usually pay just enough to beat the next ad or the minimum, not your full bid."
description: "How the Google Ads auction works: the six parts of Ad Rank, why the top ad can pay less than the second, and how to read impression share."
date: 2026-12-23
tool: cpc-calculator
category: google-ads
tags: [google ads auction, ad rank, cost per click, bidding, impression share]
author: gopal
sources:
  - title: "Google Ads Help: How the Google Ads auction works"
    url: "https://support.google.com/google-ads/answer/6366577"
  - title: "Google Ads Help: About Ad Rank"
    url: "https://support.google.com/google-ads/answer/1722122"
  - title: "Google Ads Help: Actual cost-per-click (CPC)"
    url: "https://support.google.com/google-ads/answer/6297"
  - title: "Google Ads Help: Ad Rank thresholds"
    url: "https://support.google.com/google-ads/answer/7634668"
faq:
  - q: "Does the highest bidder always win?"
    a: "No. The bid is one of six parts of Ad Rank. A better ad and page can beat a higher bid, and can pay less per click as well."
  - q: "Can I see my Ad Rank?"
    a: "No. Google does not show it. You can see its effects: how often you show at the top, and how many impressions you lost because of rank."
  - q: "How often does the auction run?"
    a: "For every search that can show ads. That is why your position and price can change from one minute to the next."
  - q: "Why is my click expensive when nobody else advertises?"
    a: "There is still a minimum, called the Ad Rank threshold. If you are the only one who passes it, you pay the reserve price, which can be high when your ad quality is low."
  - q: "Can my ad show twice on the same page?"
    a: "Yes, but not twice in the same spot. Google runs separate auctions for the different places, so one ad can appear at the top and another lower down."
  - q: "Do my own keywords bid against each other?"
    a: "No. If several of your keywords fit a search, Google chooses one of them before the auction. Only that one competes."
draft: true
---

You bid 5 and pay 3.12. Your neighbour bids less and stands above you. It feels like magic or a mistake. It is neither, and once you have done the sum by hand, your bills make sense.

## What happens in the auction?

Somebody types "leather sofa". In a fraction of a second:

1. Google collects all ads that **could** show for this search, this place and this device.
2. Each ad gets an **Ad Rank**.
3. Ads below the **minimum** are out.
4. The rest are sorted. The highest Ad Rank goes first.
5. Prices are set. You pay only if somebody clicks.

The next search starts from zero. So you do not "have" position 2. You win it again and again, or you do not.

## What goes into Ad Rank?

Google names six parts:

| Part | In plain words | Can you change it? |
| --- | --- | --- |
| Your bid | The most you would pay for a click | Yes |
| Ad and page quality | Will people click, does it fit, is the page useful? | Yes |
| [Assets](/blog/google-ads-assets/) | Extra links, prices, phone number | Yes |
| The search | Place, time, device, exact words | Only by targeting |
| The competition | How close the others are | No |
| Minimums | What an ad needs to show at all | Indirectly, with quality |

Three of the six are in your hands, and only one of them costs money. That is the good news in this article.

One warning. You will often read that Ad Rank is "bid × Quality Score". It is not that simple. The 1 to 10 score in your account is a summary for you, and Google does not use it in the auction. The [Quality Score guide](/blog/quality-score-google-ads/) explains the difference.

## Who shows, and where?

Google's help page has a good example. Five ads have Ad Ranks of 80, 50, 30, 10 and 5. To show **above** the results, an ad needs 40. To show **below** them, it needs 8.

![Five ads with Ad Ranks 80, 50, 30, 10 and 5. The first two pass the minimum of 40 for the top. The next two pass the minimum of 8 for the bottom. The last one does not show](/images/guides/google-ads-auction-thresholds.svg)
*Two lines to cross. The numbers are Google's simplified example.*

There may be room for four ads at the top, but only two appear. The third would need a better ad or a higher bid to get over the line, **even with nobody in the way**.

This explains two everyday puzzles:

- **"There is an empty space at the top and I am at the bottom."** You are under the minimum for the top.
- **"I am the only one and still pay a lot."** You pay the minimum, and it is higher for weak ads.

## What do I really pay?

You pay just enough to keep your place: to beat the ad below you, or the minimum if there is no one.

Google does not publish the formula, so here is a **toy model** to show the idea. Rank is bid × quality points. The points are invented and are not the Quality Score in your account.

<p class="formula">Price in the toy model = rank you must beat ÷ your quality points</p>

Three sofa shops want the top. The minimum is 10.

| Shop | Bid | Quality points | Rank | Must beat | Pays |
| --- | --- | --- | --- | --- | --- |
| Anna | 4.00 | 5 | 20 | 15 | **3.00** |
| Ben | 5.00 | 3 | 15 | 12 | **4.00** |
| Cora | 3.00 | 4 | 12 | 10 | **2.50** |

![Anna bids 4 and pays 3 in first place, Ben bids 5 and pays 4 in second place, Cora bids 3 and pays 2.50 in third](/images/guides/google-ads-auction-who-pays.svg)
*Ben bids the most, pays the most and comes second.*

Now play with it:

- **Ben bids 6.00.** His rank is 18, still below Anna's 20. He stays second and still pays 4.00, because Cora has not moved. But Anna now has to beat 18, so she pays 3.60.
- **Ben improves his ad from 3 to 4 points instead.** With his old bid of 5.00 he has 20 and is level with Anna. He now needs only 12 ÷ 4 = 3.00 to stay ahead of Cora.

The second way costs him an afternoon and saves 1.00 on each click.

In the real auction more happens. When two ranks are close, each ad has a similar chance. When you are far ahead, you win more surely, and Google says you may pay more for that certainty. Your price also depends on advertisers further down.

<div class="widget" data-widget="quiz"><h3>Game: run the auction</h3><p class="widget-sub">Use the toy model: rank = bid × points, and you pay the rank below ÷ your points. The minimum is 6.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>Dan bids 2 with 6 points. Eva bids 5 with 2 points. Who is first?</p><ul><li>Eva, 5 is more than 2</li><li>Dan</li></ul><p class="quiz-why">Dan has 12 and Eva has 10.</p></div><div class="quiz-q" data-correct="1"><p>What does Dan pay for a click?</p><ul><li>1.67</li><li>2.00</li><li>5.00</li></ul><p class="quiz-why">He must beat Eva's 10. 10 ÷ 6 = 1.67, which is less than his bid.</p></div><div class="quiz-q" data-correct="3"><p>There is nobody below Eva. What does she pay?</p><ul><li>Nothing</li><li>5.00</li><li>3.00</li></ul><p class="quiz-why">She has to reach the minimum: 6 ÷ 2 = 3.00. An empty page is not free.</p></div><div class="quiz-q" data-correct="2"><p>Finn bids 1 with 5 points. Does he show?</p><ul><li>Yes, in third place</li><li>No</li></ul><p class="quiz-why">His rank is 5 and the minimum is 6. He needs a bid of at least 1.20.</p></div></div>

## Does this still matter with Smart Bidding?

Yes. With [Smart Bidding](/blog/google-ads-bidding-strategies/) Google sets the bid for each auction, using your target. The auction itself is the same. So a better ad still lowers what you need to bid, and a target that is too strict still leaves you under the minimum. If a campaign suddenly stops showing after you tighten the target, this is usually why.

## How do I see it in my account?

You cannot see Ad Rank. Add these columns and you can see its shadow:

| Column | Question it answers |
| --- | --- |
| Search impr. share | How often did I show, out of all the times I could have? |
| Search lost IS (rank) | How often did I lose because of Ad Rank? |
| Search lost IS (budget) | How often was my money gone? |
| Impr. (Top) % | Of the times I showed, how often above the results? |

The two "lost" columns decide what to do next. If you lose by **budget**, a higher bid makes it worse, because the money is gone sooner. If you lose by **rank**, more budget does nothing.

<div class="widget" data-widget="sorter" data-a="Budget" data-b="Ad or page" data-c="Bid or target"><h3>Game: what would you change first?</h3><p class="widget-sub">Each campaign has one clear problem.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="It earns money and the ads stop early. Give it more, or show in fewer hours.">Lost to budget 45%, lost to rank 5%, sales are profitable</li><li data-answer="b" data-why="A weak ad pays more for each place. Fix it before you pay extra.">Lost to rank 60%, expected click rate below average</li><li data-answer="c" data-why="The ads are fine, and each sale leaves room to pay more.">Lost to rank 50%, good ads, sales cost 20 and could cost 35</li><li data-answer="b" data-why="People arrive and leave. A higher bid would only bring more of them.">Shows at the top, many clicks, landing page below average</li><li data-answer="c" data-why="A strict target leads to low bids, and low bids do not pass the minimum.">Impressions fell by 80% the day after you halved the target cost</li></ol></div>

## Is first place worth it?

Not automatically. The top costs more per click, because the minimum is higher there. Suppose place 1 brings 100 clicks at 3.00 and place 3 brings 60 clicks at 1.80. If 5% buy in both cases:

- Place 1: 5 sales for 300, so 60 each
- Place 3: 3 sales for 108, so 36 each

With 50 profit per sale, place 1 loses 50 and place 3 earns 42. You sell less and keep more. Pay for the position only if the extra sales pay for themselves. The [CPC calculator](/tools/cpc-calculator/) helps with the prices.

<!-- [OWNER] Optional: a case where a better ad or page lowered the click price, with the numbers before and after. Delete this comment when filled. -->

## Next step

Add the two "lost" columns to your campaign table and look at your best campaign. Write down which number is bigger. Now you know if you need money, a better ad or a different bid, and you can stop guessing about the other two.
