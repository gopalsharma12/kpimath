---
title: "Google Ads location targeting: places, hours and devices that pay"
seoTitle: "Google Ads Location Targeting: Full Guide"
answer: "Google Ads location targeting decides where your ads can show: a country, a region, a city, a postcode or a circle of at least 1 km. By default Google also includes people who are only interested in the place. A local business that serves people on site should usually switch to Presence, then check the location report to see where clicks came from."
description: "How Google Ads location targeting works: Presence or Interest, radius, exclusions, ad schedules and devices, with a worked plan and a test for weak cities."
date: 2026-12-23
tool: cost-per-lead-calculator
category: google-ads
tags: [google ads location targeting, presence or interest, radius targeting, ad schedule, google ads]
author: gopal
sources:
  - title: "Google Ads Help: About advanced location options"
    url: "https://support.google.com/google-ads/answer/1722038"
  - title: "Google Ads Help: Target ads to geographic locations"
    url: "https://support.google.com/google-ads/answer/1722043"
  - title: "Google Ads Help: About targeting geographic locations"
    url: "https://support.google.com/google-ads/answer/2453995"
  - title: "Google Ads Help: About measuring geographic performance"
    url: "https://support.google.com/google-ads/answer/2453994"
  - title: "Google Ads Help: About bid adjustments"
    url: "https://support.google.com/google-ads/answer/2732132"
  - title: "Google Ads developer blog: Language targeting changes (13 August 2026)"
    url: "https://developers.google.com/ads/blog/posts/2026/08/google-ads-language-targeting-changes"
faq:
  - q: "Why do my ads show outside my target area?"
    a: "The most common reason is the default option, Presence or Interest. Someone far away who searches for your city counts as interested. Google also says that location matching is never 100% accurate."
  - q: "Should I use Presence or Presence or Interest?"
    a: "Use Presence if the customer has to be nearby today, such as for a plumber or a dentist. Keep Presence or Interest if people plan from far away, such as for hotels, universities or property."
  - q: "What is the smallest radius in Google Ads?"
    a: "1 km. But a very small circle may show your ads rarely or not at all, because too few people are inside it. Start wider and exclude what you do not want."
  - q: "Can I exclude a city inside my target region?"
    a: "Yes. Add it as an excluded location. An exclusion works on where people are, not on what they are interested in, so someone outside the city can still see your ad."
  - q: "Can I raise my bid for one city?"
    a: "Only with manual bidding or Maximize clicks. Strategies such as Target CPA and Target ROAS set the bid themselves and ignore the change. Give the city its own campaign if it needs its own budget or target."
  - q: "Where did the language setting go?"
    a: "Google removed it from Search campaigns, starting in September 2026. Search ads are now matched by the language of the ad itself. Performance Max still uses the setting on YouTube, Display, Discover and Gmail."
draft: true
---

A plumber in Leeds pays for a click from London. The person was real, the search was "plumber leeds", and nobody will ever drive there. The plumber did nothing wrong, except to leave one setting as Google delivers it.

It takes two minutes to fix. Then come the harder questions: how big the circle should be, when to switch ads off, and when a city deserves to be dropped.

## Which setting decides who sees the ad?

Not the map. It is a small option below it, folded away under **Location options**:

- **Presence or Interest:** people who are in your area, are often there, **or have shown interest in it**. This is the default, and Google recommends it.
- **Presence:** only people who are in your area or are often there.

![Four people and two settings. Someone at home in Leeds and someone who works there are reached by both. Someone in London searching for a plumber in Leeds is reached only by Presence or Interest. Someone in London searching for a plumber is reached by neither](/images/guides/location-targeting-presence.svg)
*A campaign that targets Leeds. The third person is the one who costs a local business money.*

How does Google notice "interest"? From a place name in the search, from earlier searches, from Google Maps and from places the person has been. So the default is useful for one business and expensive for another:

| The customer | Choose |
| --- | --- |
| Has to be near you today (plumber, dentist, pizza) | Presence |
| Plans from far away (hotel, wedding venue, university) | Presence or Interest |
| Buys for somebody else in your town (flowers, care) | Presence or Interest |
| Orders online, you deliver to a few countries | Presence, if you cannot deliver elsewhere |

Google [says](https://support.google.com/google-ads/answer/1722038) that advertisers in travel, property and education got 5% more conversions after switching from Presence to the default. The figure comes from its own data from 2022, over less than two weeks. Those are exactly the businesses where people plan from far away, so it says little about a plumber.

<div class="widget" data-widget="sorter" data-a="Presence" data-b="Default"><h3>Game: which option would you pick?</h3><p class="widget-sub">Default means Presence or Interest. Think about where the customer is while searching.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="The person is standing in front of the locked door.">A locksmith with a 30-minute promise</li><li data-answer="b" data-why="Almost nobody books a hotel from the town it is in.">A small hotel in Porto</li><li data-answer="b" data-why="Many families search months before they move.">An estate agent for people moving to Valencia</li><li data-answer="a" data-why="Lunch is a decision for the next hour, within walking distance.">A lunch place in an office district</li><li data-answer="b" data-why="Children who live in another city order for a parent.">A flower shop that delivers in Chennai</li><li data-answer="a" data-why="Without this, people abroad see an ad for a parcel you cannot send.">An online shop that ships only within Germany</li></ol></div>

## How do I choose the area?

| Type | Good for | Watch out for |
| --- | --- | --- |
| Country, then exclude a few parts | Online shops, software | One budget for very different regions |
| Regions, cities, postcodes | Businesses that know where customers live | Small areas may not be available everywhere |
| Circle around an address | Shops and services with a driving distance | The circle ignores rivers, borders and traffic |

A circle grows faster than it looks. Twice the radius is **four times** the area:

<p class="formula">Area = 3.14 × radius × radius</p>

10 km around your door is about 314 square kilometres. 20 km is about 1,257. If the budget stays the same, it is now spread over four times as much ground, and your average drive gets longer too.

Too small is a problem as well. [Google allows](https://support.google.com/google-ads/answer/1722043) a radius from 1 km, but warns that tiny areas may show ads only now and then, or never.

**A trick for awkward maps:** target the whole region, then exclude the parts you do not serve. One thing to remember: exclusions work on where people *are*. Someone outside the excluded town can still see your ad.

### A worked plan

A plumber in Leeds has 25 a day. A visit is worth it up to about 30 minutes of driving. This is how I would start:

1. Location: a circle of 12 km around the workshop, not "United Kingdom" with the word Leeds in the keywords.
2. Option: Presence.
3. Exclude the two towns across the ring road where the drive takes 50 minutes.
4. Ads: the area in the headline ("Emergency Plumber in Leeds").
5. After four weeks: open the location report and read on.

## How do I know that a place is weak?

Open the report **When and where ads showed**, then **Matched locations**. It shows where ads really appeared, not just what you targeted. Google counts places of interest there too, so a surprise on this list often means that the default option is still on.

Then comes the mistake. A town has cost 40, brought no leads, and gets cut. But no leads yet does not mean it is worse than the rest. It may simply be too early.

If a lead normally costs you 20, this is the chance that a perfectly **average** town still shows zero:

![Chance that an average town shows no leads yet: 37 percent after spending 20, 14 percent after 40, 5 percent after 60 and 2 percent after 80](/images/guides/location-targeting-zero-leads.svg)
*Lead cost 20. My calculation, assuming that leads arrive by chance (a Poisson distribution).*

So my rule is: **wait until a place has cost three times your normal cost per lead.** Zero leads at that point happens to an average place only about once in twenty. The [cost per lead calculator](/tools/cost-per-lead-calculator/) gives you the normal figure.

With 50 towns in the report, one in twenty still means two or three unlucky ones. Cut the ones where you also have a reason: too far, too rural, the wrong language.

<div class="widget" data-widget="quiz"><h3>Quiz: cut the town or wait?</h3><p class="widget-sub">Your normal cost per lead is 15.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>Town A: spent 18, no leads.</p><ul><li>Cut it</li><li>Wait</li></ul><p class="quiz-why">It has cost little more than one lead. About three in ten average towns would look like this.</p></div><div class="quiz-q" data-correct="1"><p>Town B: spent 70, no leads, 55 minutes away.</p><ul><li>Cut it</li><li>Wait</li></ul><p class="quiz-why">More than four times your normal cost, and there is a plain reason for it.</p></div><div class="quiz-q" data-correct="3"><p>You double the radius from 8 to 16 km. How much bigger is the area?</p><ul><li>2 times</li><li>3 times</li><li>4 times</li></ul><p class="quiz-why">2 × 2 = 4. A budget that was right for 8 km is thin for 16.</p></div></div>

## Should I switch ads off at night?

Only if a night click is worth less to you. Ask what the visitor can do at 2 am. In an online shop they can buy. At a law firm that only takes calls they reach a closed office, unless a form catches them.

| Your business | Ad schedule |
| --- | --- |
| Online shop, booking online | All day |
| Phone only | Opening hours, or add a form and stay on |
| Emergency service, 24 hours | All day, night phone number in the ad |

Do not expect to save money. Since June 2026 Google spends the full monthly budget on the hours that are left. The [budget guide](/blog/google-ads-budgets/) has the sum. The schedule follows the time zone of your account, so check that first if you advertise abroad.

## And phones, computers and tablets?

Compare **cost per conversion** by device, not clicks. A phone often looks weak because people search on it and buy later on a computer.

You have three moves:

- **Fix the page.** If phones cost twice as much per sale, open your own page on a phone first.
- **Exclude a device** with a bid adjustment of −100%. This also works with most automatic strategies.
- **Shift bids** by a percentage. This works with manual bidding.

## Do bid adjustments still do anything?

Less than most articles say. Strategies such as Target CPA, Target ROAS and Maximize conversions choose a bid for each search. [Google's list](https://support.google.com/google-ads/answer/2732132) shows what they ignore:

| Adjustment | Manual CPC | Target CPA, Target ROAS, Maximize conversions |
| --- | --- | --- |
| Location | −90% to +900% | Ignored |
| Hours | −90% to +900% | Ignored, but the schedule itself is respected |
| Device | −100% to +900% | Only −100% (Target CPA: moves the target) |

With manual bids they multiply. A bid of 1.00, plus 20% for a city and minus 50% for Saturday, gives 1.00 × 1.20 × 0.50 = **0.60**.

If a place needs its own budget or target and you bid automatically, give it its own campaign. The guide on [account structure](/blog/google-ads-account-structure/) says when that is worth it.

## What changed with languages?

Search campaigns no longer have a language setting. Google [removed it from late September 2026](https://developers.google.com/ads/blog/posts/2026/08/google-ads-language-targeting-changes) and now matches the language of your **ad** to the searcher. In Performance Max the setting still counts on YouTube, Display, Discover and Gmail.

In practice: write the ad, the keywords and the page in the same language, and keep one language per ad group.

<!-- [OWNER] Optional: a location you cut or added: what the report showed, what you changed, what happened to the cost per lead. Delete this comment when filled. -->

## The location check

<div class="widget" data-widget="checklist"><h3>Once now, then every month</h3><p class="widget-sub">The first three take two minutes per campaign.</p><ul class="checklist"><li><label><input type="checkbox"><span>Location options: Presence or the default, chosen on purpose</span></label></li><li><label><input type="checkbox"><span>No country in the list that I cannot serve</span></label></li><li><label><input type="checkbox"><span>Account time zone fits my opening hours</span></label></li><li><label><input type="checkbox"><span>Matched locations: any place I did not expect?</span></label></li><li><label><input type="checkbox"><span>Places with spend above three times my cost per lead and no leads</span></label></li><li><label><input type="checkbox"><span>Cost per conversion on phones and computers compared</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Open your biggest campaign, unfold **Location options** and read which circle is ticked. If it is the default and your customers have to come to you, change it, and look at the matched locations again in four weeks.
