---
title: "Google Ads remarketing: lists, Customer Match and real results"
seoTitle: "Google Ads Remarketing and Customer Match"
answer: "Remarketing in Google Ads shows ads to people who visited your site, used your app or gave you their contact details. A list needs at least 100 active people. Start with visitors who nearly bought, leave out recent buyers, and match the list length to how long people take to decide. The reported sales look better than they are, so test them."
description: "Set up Google Ads remarketing: which lists to build, how long to keep people, the 2026 Customer Match rules, and how to see if it brings extra sales."
date: 2026-12-23
tool: break-even-roas-calculator
category: google-ads
tags: [remarketing, retargeting, customer match, google ads, incrementality]
author: gopal
sources:
  - title: "Google Ads Help: How your data segments work"
    url: "https://support.google.com/google-ads/answer/2472738"
  - title: "Google Ads Help: Customer Match policy"
    url: "https://support.google.com/google-ads/answer/6299717"
  - title: "Google Ads Help: About Customer Match"
    url: "https://support.google.com/google-ads/answer/6379332"
  - title: "Google Ads Help: Use frequency capping"
    url: "https://support.google.com/google-ads/answer/6034106"
  - title: "Google Advertising Policies: Personalized advertising"
    url: "https://support.google.com/adspolicy/answer/143465"
  - title: "Johnson, Lewis and Nubbemeyer: Ghost Ads (2016 working paper, PDF)"
    url: "https://conference.nber.org/conf_papers/f84173.pdf"
  - title: "Sahni, Narayanan and Kalyanam: Effects of Retargeted Advertising (2019)"
    url: "https://www.gsb.stanford.edu/faculty-research/publications/experimental-investigation-effects-retargeted-advertising-role"
faq:
  - q: "What is the difference between remarketing and retargeting?"
    a: "In practice none. Google used the word remarketing and now calls it \"your data\" in the account. Meta and most other platforms say retargeting."
  - q: "How big must a remarketing list be?"
    a: "At least 100 active people in the last 30 days, for Search, Display and YouTube. Many articles still say 1,000 for Search. That was the old rule."
  - q: "How long can people stay on a list?"
    a: "Up to 540 days. The default is 30. If somebody visits again, the clock starts again."
  - q: "Do I need consent for remarketing?"
    a: "In the EEA, the UK and Switzerland, yes. Google asks for valid consent before you use a visitor's data for personal ads. Ask a lawyer about the rules in your own country."
  - q: "Can I upload an email list I bought?"
    a: "No. Google allows only data that people gave to you directly, for example with an order or a newsletter sign-up."
  - q: "How often should people see the ad?"
    a: "You can set a limit in Display and Video campaigns. Demand Gen has no such setting. I would start with about three a day at most, then look at whether the cost per sale changes."
draft: true
---

Most people who visit a shop leave without buying. Remarketing brings the ad to them again. In the reports it is nearly always the best campaign in the account. Part of that is real and part of it is an illusion, so this guide covers both: how to set it up, and how to find out what it adds.

## What is remarketing?

You keep a list of people who had contact with you, and you show them ads later. In Google Ads the menu calls it **your data**. There are two ways onto a list:

| Way | How people get on it | Good for |
| --- | --- | --- |
| **Website or app visitors** | The Google tag notices the visit | People who looked and left |
| **Customer Match** | You upload emails or phone numbers | Customers and newsletter readers |

If the Google tag is not on your site yet, do that first. The [conversion tracking guide](/blog/google-ads-conversion-tracking/) shows how.

## Which lists should I build?

One list called "All visitors" is a waste. Somebody who read your blog for ten seconds is not the same as somebody who stopped at the payment page.

![Four lists from wide to narrow: all visitors, product page, basket, buyers, with a suggested message for each](/images/guides/google-ads-remarketing-lists.svg)
*The closer to buying, the smaller the list and the stronger the message.*

| List | Keep people for | What to say |
| --- | --- | --- |
| Basket or form started, not finished | 7 days | Answer the last doubt: delivery, returns, price |
| Product or service page | 30 days | Show what they looked at, with a reason to choose you |
| All other visitors | 30 days | Only if there is money left |
| Buyers | 180 days or more | **Leave them out,** or show something that goes with the purchase |

The days are my suggestion for a shop where people decide within a month. Google's advice is to match them to your own sales cycle: a few days for cinema tickets, months for a car. The maximum is 540 days.

**The size.** A list works with 100 active people. Active means that Google recognised them in the last 30 days, so 100 visits are not enough. Under about 1,000 visitors a month I would build the lists now, let them fill, and spend the money on [Search](/blog/google-search-campaigns/).

<div class="widget" data-widget="sorter" data-a="Show the ad" data-b="Leave out"><h3>Game: who should see it?</h3><p class="widget-sub">You sell mattresses. People take about three weeks to decide.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="This is your best list.">Put a mattress in the basket two days ago</li><li data-answer="b" data-why="Nobody needs a second mattress next week.">Bought a mattress last week</li><li data-answer="a" data-why="In the middle of the decision.">Read the size guide and two product pages last week</li><li data-answer="b" data-why="They looked for a job, not for a bed.">Visited only the careers page</li><li data-answer="b" data-why="Three weeks to decide, and this was five months ago.">Looked at one product five months ago</li><li data-answer="a" data-why="A buyer, but for something that goes with it. A good use for the buyers list.">Bought a mattress last month, and you now have a topper to sell</li></ol></div>

## Where can I show the ads?

| Campaign | How the list is used |
| --- | --- |
| **Search** | As Observation, or in its own campaign with wider keywords |
| **Demand Gen** | As Targeting, on YouTube, Gmail, Discover and partner sites |
| **Display** | As Targeting, but [Display is moving into Demand Gen](/blog/google-display-ads/) |
| **Video** | As Targeting, for people who know you |
| **Performance Max** | Only as a hint |

If you are new to this, I would begin with Demand Gen for the basket list. For an own Search campaign, use keywords that are too wide for strangers. "Gift for dad" is expensive nonsense for everybody, and a good bet for last year's buyers.

In Demand Gen, **switch off optimized targeting** in this ad group. Otherwise the ads also go to strangers, and your remarketing numbers become a mix. The [audiences guide](/blog/google-ads-audiences/) has more on that setting.

## What are the Customer Match rules?

You upload a file with emails, phone numbers or addresses. Google compares it with its own accounts. What you may do then depends on your account:

| | Any account in good standing | 90 days of history **and** more than 50,000 USD spent in total |
| --- | --- | --- |
| Observation | Yes | Yes |
| Leave people out | Yes | Yes |
| Targeting only these people | **No** | Yes |
| Manual bid adjustments | **No** | Yes |

So a small account cannot run ads *only* to its customer list. It can do something else that is useful from the first day: **leave out existing customers** in a campaign for new ones.

Four more rules to know:

- The file needs at least 100 people, and the list needs 100 who were added or updated in the last 540 days.
- The people must have given their data **to you**. No bought lists.
- Your privacy policy must say that you share data with service providers.
- With Smart Bidding, Google uses all your lists automatically. You can switch that off.

In the EEA, the UK and Switzerland, Customer Match lists no longer work on partner websites. They work on Google's own services.

**Not allowed at all:** remarketing for sensitive subjects such as health, debt, religion or gambling. This surprises many clinics. Check it before you pay somebody to set it up.

## Does remarketing really bring extra sales?

Here is the uncomfortable part. Somebody fills a basket, goes to lunch, sees your ad and comes back to pay. The report counts a sale. Would that person have come back without the ad?

Researchers tested this with an online sports shop on Google's Display Network. People who had looked at products were split by chance: some could see the ads, the others could not. The group with ads made **12% more purchases**.

![Of 112 purchases in the group with ads, about 100 would have happened anyway and 12 were extra](/images/guides/google-ads-remarketing-extra-sales.svg)
*Based on the Ghost Ads experiment of 2014, one shop, two weeks.*

So the ads worked. But for every 112 purchases in that group, about 100 would have come anyway. It was one shop and it is some years old, so do not copy the number. Copy the question.

A second experiment found 14.6% more people returning to a website within four weeks, and a third of the first week's effect came on the **first day**. That is a good argument for short lists.

What does it mean for your money? Say the report shows 40 sales for 400, so 10 per sale. A sale earns you 35 before ads:

| If this share is really extra | Extra sales | Real cost per extra sale | Worth it? |
| --- | --- | --- | --- |
| 100% | 40 | 10 | Yes |
| 50% | 20 | 20 | Yes |
| 25% | 10 | 40 | No |
| 10% | 4 | 100 | No |

<p class="formula">Share you need = reported cost per sale ÷ profit per sale before ads</p>

Here 10 ÷ 35 = 29%. If fewer than 29 of 100 reported sales are extra, you lose money on a campaign that looks brilliant.

### How can I test it myself?

Choose two groups of regions with similar sales. Run remarketing in one group only, for four weeks. Then compare the **total** sales of the shop in both groups, not the sales in Google Ads. It is rough, but it answers the right question. With fewer than about 100 sales per group the result will be mostly noise.

<div class="widget" data-widget="quiz"><h3>Quiz: real or illusion?</h3><p class="widget-sub">Profit per sale before ads is 50.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>Remarketing reports a cost per sale of 5. How many of the sales must be extra?</p><ul><li>At least half</li><li>At least 10%</li><li>All of them</li></ul><p class="quiz-why">5 ÷ 50 = 10%. Cheap remarketing can carry a lot of illusion.</p></div><div class="quiz-q" data-correct="3"><p>You double the budget. Reported sales double. Sales in the shop stay the same. What happened?</p><ul><li>The tracking is broken</li><li>The ads work twice as well</li><li>The ads claim sales that would have come anyway</li></ul><p class="quiz-why">The total did not move, so you paid for sales you already had.</p></div><div class="quiz-q" data-correct="1"><p>Which list is most likely to bring extra sales?</p><ul><li>People who looked at a product and seem undecided</li><li>People who are typing your brand name right now</li></ul><p class="quiz-why">Those who are already on their way back need no ad.</p></div></div>

## Mistakes that cost money

- **Buyers still see the ad.** It is annoying and it costs you. Exclude them on the first day.
- **The ad knows too much.** "Still thinking about your divorce?" is against the rules and creepy as well. Talk about the product, not the person.
- **The same picture for three months.** On a small list, people see it dozens of times.
- **All the money goes here.** Remarketing needs new visitors. If you stop bringing them, the lists dry up within weeks.

<!-- [OWNER] Optional: a remarketing campaign you ran: which list, how long, what the report said, and whether total sales moved. Delete this comment when filled. -->

## Set it up

<div class="widget" data-widget="checklist"><h3>First remarketing campaign</h3><p class="widget-sub">In this order.</p><ul class="checklist"><li><label><input type="checkbox"><span>Google tag on every page, with consent where it is needed</span></label></li><li><label><input type="checkbox"><span>My product is not in a sensitive category</span></label></li><li><label><input type="checkbox"><span>Four lists built: basket, product pages, all visitors, buyers</span></label></li><li><label><input type="checkbox"><span>The basket list has more than 100 active people</span></label></li><li><label><input type="checkbox"><span>Buyers are excluded</span></label></li><li><label><input type="checkbox"><span>Optimized targeting is off for this ad group</span></label></li><li><label><input type="checkbox"><span>I wrote down the shop's total sales before the start</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Build the four lists today, even if you will not advertise for months. They fill only from the moment they exist. While you wait, work out your profit per sale with the [break-even ROAS calculator](/tools/break-even-roas-calculator/), because you will need it to judge the result.
