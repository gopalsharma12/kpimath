---
title: "Google Ads for lead generation vs ecommerce: what changes"
seoTitle: "Google Ads: Lead Generation vs Ecommerce"
answer: "In a shop, Google sees the sale and its value on the same day. With leads, it sees a form, and the sale happens weeks later in your own records. So lead campaigns need one extra job: report back which leads became customers. Campaign types, goals, bidding and even the numbers you watch follow from that difference."
description: "What changes between Google Ads for leads and for online shops: goals, bidding, campaign types and tracking, with an example where the cheap leads lose."
date: 2026-12-23
tool: cost-per-lead-calculator
category: google-ads
tags: [google ads for lead generation, google ads for ecommerce, qualified leads, google ads]
author: gopal
sources:
  - title: "Google Ads Help: Best practices for generating high-quality leads"
    url: "https://support.google.com/google-ads/answer/13489421"
  - title: "Google Ads Help: Performance Max best practices for lead generation"
    url: "https://support.google.com/google-ads/answer/13775965"
  - title: "Google Ads Help: About enhanced conversions for leads"
    url: "https://support.google.com/google-ads/answer/11021502"
  - title: "Google Ads Help: About lead form assets"
    url: "https://support.google.com/google-ads/answer/9423234"
  - title: "Google Ads Help: About conversions with cart data"
    url: "https://support.google.com/google-ads/answer/9028254"
  - title: "Google Ads Help: About customer lifecycle goals"
    url: "https://support.google.com/google-ads/answer/12080169"
faq:
  - q: "Which Google Ads campaign type is best for lead generation?"
    a: "I would start with Search, because people type in what they need and you can read every search term. Add Performance Max once Google knows which leads were good ones."
  - q: "Is Google Ads better for ecommerce or for lead generation?"
    a: "It can work for both. A shop is easier to run because every sale is counted with its value. A service business often earns more per customer, but has to do the counting itself."
  - q: "How many conversions does a lead campaign need?"
    a: "Google advises choosing an action that happened at least 15 times in the last 30 days across the account, and ideally within 7 days of the click."
  - q: "Should I use a Google lead form or my own page?"
    a: "The form in the ad brings more leads with less effort, and often weaker ones. Test it next to your page and compare customers, not leads. Collect the data in time: Google keeps it for 60 days."
  - q: "How do I stop fake leads from Google Ads?"
    a: "Add reCAPTCHA or an email confirmation, check phone numbers, and optimize for qualified leads instead of every form. Then a fake entry no longer counts as a success."
  - q: "Can I use Target ROAS for leads?"
    a: "Yes, if leads carry different values and you report those values. If every lead has the same made-up value, Target CPA does the same job with less work."
draft: true
---

A shop sells a lamp for 60. Google Ads records: one sale, 60, today at 14:12.

A solar installer gets a form from the same kind of click. Google Ads records: one lead. Whether it becomes a 9,000 roof or a wrong number, nobody tells Google. Usually nobody tells you either, at least not in the same report.

Nearly every difference between the two kinds of account comes from this gap.

## What is the real difference?

![In a shop, click, order and value are known on day 1. With leads, the form comes on day 1, the talk on day 4, the offer on day 12 and the contract on day 30](/images/guides/leads-vs-shop-timeline.svg)
*Google can only learn from what it sees. With leads, that ends at the form unless you help. The days are an example.*

| | Online shop | Lead generation |
| --- | --- | --- |
| What Google sees | The order and its value | A form or a call |
| When you know the value | At once | Days or months later |
| Goal in the account | Purchase | Qualified lead or converted lead |
| Usual bidding | Target ROAS | Target CPA, later by value |
| Extra campaign type | Shopping, with a product feed | Lead forms, calls |
| Typical leak | Products without margin | Leads that never buy |
| Number to watch | Profit after ad cost | Cost per customer |

*"Usual" is my summary, not a rule from Google.*

## Why is the cheapest lead often the worst one?

Here is the invented solar installer with two campaigns in one month:

| | Campaign A | Campaign B |
| --- | --- | --- |
| Spend | 1,000 | 800 |
| Leads | 40 | 20 |
| Cost per lead | 25 | 40 |
| Customers | 4 | 5 |
| **Cost per customer** | **250** | **160** |

![Campaign A: 25 per lead but 250 per customer. Campaign B: 40 per lead but 160 per customer](/images/guides/leads-vs-shop-campaigns.svg)
*The order turns around. Google only knows the left half.*

If you optimize for leads, Google moves the money to A. It does exactly what you asked for. **It is the question that was wrong.** A shop has the same trap in a smaller form: two products with the same ROAS and very different margins.

You can check your own campaigns with the [cost per lead calculator](/tools/cost-per-lead-calculator/). It also works out the cost per customer.

## Which conversion should a lead campaign use?

Go as deep into your sales process as the numbers allow. Google gives two conditions for the action you bid on: at least **15 conversions in the last 30 days** in the account, and ideally **within 7 days** of the click.

For the installer, that looks like this:

| Step | How many, how fast | Good goal? |
| --- | --- | --- |
| Form sent | 60 a month, same day | Works, but blind to quality |
| Qualified by phone | 27 a month, after 3 days | **Yes** |
| Offer sent | 14 a month, after 12 days | Too few, too late |
| Contract | 9 a month, after 30 days | Too few, too late |

So the goal is "qualified by phone". Google advises against bidding on several steps in one strategy, because one person would then count twice. Keep the others as secondary conversions. You still see them, but they do not steer. How to set this is in the [conversion tracking guide](/blog/google-ads-conversion-tracking/).

**How does Google find out?** Through *enhanced conversions for leads*. The website sends the email address from the form in scrambled form. Later you upload the same address with the note "qualified". Google matches the two. Upload daily if you can. And check your consent text first: customer data leaves your house here, even if it is scrambled.

<div class="widget" data-widget="sorter" data-a="Shop" data-b="Leads" data-c="Both"><h3>Game: whose job is it?</h3><p class="widget-sub">Seven tasks. Does the shop have to do it, the lead business, or both?</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="Merchant Center needs correct prices and stock, or the products disappear.">Keep the product feed up to date</li><li data-answer="b" data-why="Google cannot hear your phone call. You have to tell it.">Report which contacts were worth something</li><li data-answer="c" data-why="Without it, no strategy has anything to learn from.">Check the conversion tracking</li><li data-answer="b" data-why="A fake order needs a payment. A fake form needs two seconds.">Filter fake entries</li><li data-answer="a" data-why="Cart data shows which items were bought, and profit if you add costs to the feed.">Send the items in the basket to Google</li><li data-answer="c" data-why="Clicks that can never buy cost both the same.">Read the search terms</li><li data-answer="b" data-why="A shop answers by itself. A lead cools down while you wait.">Call back within the hour</li></ol></div>

## Which campaigns fit which business?

**For leads I would build in this order:**

1. Search with the clearest searches: "solar installer leeds", not "solar energy".
2. The words your best customers used, read from the search terms.
3. Performance Max, but only once qualified leads come back. Without that signal it finds whoever fills in forms most willingly. The background is in [Performance Max campaigns](/blog/performance-max-campaigns/).

**For a shop:**

1. The product feed, because it decides which searches you appear for. See the [Merchant Center guide](/blog/google-merchant-center-feed/).
2. Shopping or Performance Max with that feed. The [Google Shopping guide](/blog/google-shopping-ads/) compares them.
3. Search for categories and for questions the product picture cannot answer.

### Are lead forms in the ad a good idea?

People can send their details without visiting your site. That is quick, and it is also the catch: a person who has never seen your page often does not remember you on the phone.

If you test it, know the small print. You need a link to a privacy policy. Google keeps the leads for **60 days**, and the download reaches back only **30**. An automatic handover to your customer list is safer than good intentions. There is also a phone check by one-time code.

## How do I put a value on a lead?

A shop gets the value for free. You need one line of maths:

<p class="formula">Value of a lead = share that become customers × profit per customer</p>

The installer turns 1 of 5 qualified leads into a customer and keeps 900 before advertising. A qualified lead is worth 0.20 × 900 = **180**. If battery customers bring 1,500, their leads are worth 300.

Now two leads have two values, and bidding by value makes sense: *Maximize conversion value*, later with a target ROAS. As long as all your leads are worth about the same, stay with Target CPA. The [bidding guide](/blog/google-ads-bidding-strategies/) explains both.

Use profit, not turnover. With turnover you pay for size, not for earnings. For a shop, the [break-even ROAS calculator](/tools/break-even-roas-calculator/) does this step.

## What do both have in common?

More than the two camps like to admit:

- A wrong count ruins everything after it.
- New customers are worth more than people who would have bought anyway. Google has a setting for this, *New Customer Value*, but it needs a purchase goal. For leads there is *New Customer Only*.
- The landing page decides more than the bid.
- After a change, give it time. Google names 1 to 2 weeks for Performance Max, and up to 6 when there are few conversions.

**And if you do both?** A kitchen studio may sell knives online and kitchens by appointment. Use two campaigns with two goals. A knife for 80 and an appointment that may become 14,000 do not belong in one average.

<div class="widget" data-widget="quiz"><h3>Quiz: which campaign wins?</h3><p class="widget-sub">Three short sums from three businesses.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>A law firm: campaign X brings leads at 30, one in ten becomes a client. Campaign Y brings leads at 70, one in three becomes a client. Who is cheaper per client?</p><ul><li>X</li><li>Y</li><li>Both equal</li></ul><p class="quiz-why">X costs 300 per client. Y costs 210.</p></div><div class="quiz-q" data-correct="3"><p>One in four leads buys. Profit per customer is 600. What is a lead worth at most?</p><ul><li>600</li><li>240</li><li>150</li></ul><p class="quiz-why">0.25 × 600 = 150. At that price you earn nothing, so aim lower.</p></div><div class="quiz-q" data-correct="1"><p>Per month: 80 forms, 22 qualified, 6 contracts. Which one do you bid on?</p><ul><li>Qualified leads</li><li>Contracts</li><li>All three together</li></ul><p class="quiz-why">22 is above 15 and says something about quality. Six is too few, and all three would count one person several times.</p></div></div>

<!-- [OWNER] Optional: a lead account where the cheap campaign turned out to be the expensive one, with the real cost per customer. Delete this comment when filled. -->

## Is my account built for leads or for a shop?

<div class="widget" data-widget="checklist"><h3>Check for lead accounts</h3><p class="widget-sub">A shop can skip lines 2 to 5.</p><ul class="checklist"><li><label><input type="checkbox"><span>I know my cost per customer, not only per lead</span></label></li><li><label><input type="checkbox"><span>Someone marks every lead as good or bad</span></label></li><li><label><input type="checkbox"><span>That mark goes back to Google, at best every day</span></label></li><li><label><input type="checkbox"><span>The goal has at least 15 conversions in 30 days</span></label></li><li><label><input type="checkbox"><span>The form is protected against fake entries</span></label></li><li><label><input type="checkbox"><span>Only one step of the sale steers the bidding</span></label></li><li><label><input type="checkbox"><span>Different businesses have separate campaigns</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Take the leads of the last three months and write behind each one: customer, still open, or nothing. Then add the campaign it came from. This takes an afternoon and needs no tool. If the cheapest campaign is also the best one, you may relax. If not, you know what Google should learn next.
