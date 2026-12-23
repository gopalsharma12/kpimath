---
title: "Google Ads audiences: which type to use and how to read them"
seoTitle: "Google Ads Audiences: Types and How to Use"
answer: "Google Ads audiences are groups of people sorted by what they want to buy, what they like, their life situation or their contact with you. In Search and Shopping, add them as Observation, so nobody is shut out. In Display, Demand Gen and Video, use Targeting. Compare an audience with everyone else only when both have enough sales."
description: "Google Ads audience types compared, what works in Search, Targeting vs Observation, and how to tell a good audience from a lucky one."
date: 2026-12-23
tool: statistical-significance-calculator
category: google-ads
tags: [google ads audiences, audience segments, in-market, observation, targeting]
author: gopal
sources:
  - title: "Google Ads Help: About audience segments"
    url: "https://support.google.com/google-ads/answer/2497941"
  - title: "Google Ads Help: About \"Targeting\" and \"Observation\" settings"
    url: "https://support.google.com/google-ads/answer/7365594"
  - title: "Google Ads Help: About optimized targeting"
    url: "https://support.google.com/google-ads/answer/10537509"
  - title: "Google Ads Help: About custom segments"
    url: "https://support.google.com/google-ads/answer/9805516"
  - title: "Google Ads Help: How to use combined segments"
    url: "https://support.google.com/google-ads/answer/9066030"
  - title: "Google Advertising Policies: Personalized advertising"
    url: "https://support.google.com/adspolicy/answer/143465"
faq:
  - q: "What is the difference between affinity and in-market?"
    a: "Affinity is about habits: this person has liked running for years. In-market is about a purchase: this person is comparing running shoes now. For sales, start with in-market."
  - q: "Can I use custom segments in Search?"
    a: "No. Google lists custom segments and life events as not available in Search campaigns. Your keywords do that job there. You can use affinity, in-market, detailed demographics and your own lists."
  - q: "Does Observation change who sees my ads?"
    a: "Not directly. It only reports how a group performs. If you use Smart Bidding, your own lists in Observation also serve as a signal for the bids."
  - q: "Does Google Ads have lookalike audiences?"
    a: "Yes, in Demand Gen campaigns only. You give Google a starting list and it looks for people who are like them."
  - q: "Do audiences limit Performance Max?"
    a: "No. There they are signals. They tell Google where to start, and it will show ads to other people as well if they buy."
  - q: "Why are my ads shown outside my audience?"
    a: "Probably because of optimized targeting. It is switched on by default and looks for buyers beyond the groups you chose. You can switch it off in the ad group settings."
draft: true
---

Every audience in Google Ads is a guess. Google guesses that somebody wants a car because of what that person does online. Often the guess is good. Your job is to use it without building your whole campaign on it.

## What kinds of audiences are there?

Six kinds matter. The question behind each one is different:

| Kind | The question it answers | Example for a bike shop |
| --- | --- | --- |
| **In-market** | What do they want to buy now? | Bicycles and accessories |
| **Affinity** | What do they like? | Cycling enthusiasts |
| **Custom segment** | Who searches or reads about *this*? | People interested in "gravel bike 54 cm" |
| **Detailed demographics** | What is their situation? | Students, homeowners |
| **Life events** | What is changing for them? | Moving home |
| **Your data** | Do they know us already? | Site visitors, past buyers |

The last one is the strongest, and it has its own guide: [remarketing in Google Ads](/blog/google-ads-remarketing/).

Not every kind works in every campaign:

| | Search | Shopping | Display, Demand Gen, Video |
| --- | --- | --- | --- |
| In-market | Yes | Yes | Yes |
| Affinity | Yes | Yes | Yes |
| Detailed demographics | Yes | Yes | Yes |
| Your data | Yes | Yes | Yes |
| Custom segments | **No** | **No** | Yes |
| Life events | **No** | **No** | Yes |

*From the table in Google's help page, December 2026. Performance Max takes audiences only as hints.*

<div class="widget" data-widget="sorter" data-a="In-market" data-b="Affinity" data-c="Your data"><h3>Game: which audience is it?</h3><p class="widget-sub">You sell running shoes. Where does each person belong?</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="Comparing prices is a sign of a purchase soon.">Compared three shoe shops this week</li><li data-answer="b" data-why="A habit over years. It says nothing about buying today.">Has watched marathon videos for years</li><li data-answer="c" data-why="You know this person from your own site.">Left your shop with a full basket</li><li data-answer="c" data-why="An address that the customer gave you.">Is on your newsletter list</li><li data-answer="a" data-why="Reviews of one product usually come just before buying.">Reads reviews of "best shoes for flat feet"</li><li data-answer="b" data-why="A lifestyle, not a shopping plan.">Follows healthy cooking and yoga</li></ol></div>

## Targeting or Observation?

This one setting decides whether an audience helps you or cuts your campaign to pieces.

![With Targeting only the chosen group sees the ad. With Observation everybody sees it and the group is measured](/images/guides/google-ads-audiences-two-settings.svg)
*The same audience, two very different results.*

- **Targeting:** only these people see the ad.
- **Observation:** everybody your keywords reach sees the ad. You get an extra line in the report for this group.

In **Search and Shopping**, choose Observation. The keyword already tells you what the person wants. If somebody types "buy gravel bike", you want that click whether or not Google thinks they like cycling.

In **Display, Demand Gen and Video** there is no search, so the audience is your main tool. Choose Targeting.

The usual accident: a new campaign, an audience added with the wrong setting, and the clicks drop by 90% overnight. If that happens to you, look here first.

<div class="widget" data-widget="quiz"><h3>Quiz: set it up</h3><p class="widget-sub">Four jobs, one setting each.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>A Search campaign. You want to know if homeowners buy more often.</p><ul><li>Targeting</li><li>Observation</li></ul><p class="quiz-why">You want to learn, not to shut people out.</p></div><div class="quiz-q" data-correct="1"><p>A Demand Gen campaign for people who are moving home.</p><ul><li>Targeting</li><li>Observation</li></ul><p class="quiz-why">Without a search, the audience decides who sees the ad.</p></div><div class="quiz-q" data-correct="1"><p>A Search campaign with the wide keyword "gift", for past buyers only.</p><ul><li>Targeting</li><li>Observation</li></ul><p class="quiz-why">The exception. The keyword is too wide for everybody, but good for people who know you. Put it in its own campaign.</p></div><div class="quiz-q" data-correct="2"><p>Smart Bidding in Search, and you have a list of past visitors.</p><ul><li>Targeting</li><li>Observation</li></ul><p class="quiz-why">Google uses your own lists in Observation as a signal for the bids.</p></div></div>

## Is this audience really better?

After a month the report says: one group buys more often. Before you act, do two checks.

**1. Is the difference bigger than luck?** An invented Search campaign:

| | Clicks | Sales | Conversion rate |
| --- | --- | --- | --- |
| In-market group | 400 | 20 | 5.0% |
| Everybody else | 1,600 | 48 | 3.0% |

Put it into the [significance calculator](/tools/statistical-significance-calculator/): the p-value is 0.048, just under the usual limit of 0.05. With half the clicks and the same rates it would fail. So 5% against 3% is **not** clear with 200 clicks.

**2. How many groups did you look at?** This is the check that people skip. If you test 10 groups that are all perfectly average, the chance that at least one looks like a winner is about 40%.

![Chance that at least one average group looks like a winner: 5 percent with 1 group, 23 percent with 5, 40 percent with 10, 64 percent with 20](/images/guides/google-ads-audiences-false-winners.svg)
*My calculation, for separate groups and the usual 5% limit.*

So add five groups that you have a reason for, not fifty. And if a group wins, wait another month and see if it wins again.

Also remember that people can be in several groups at once. The lines in the report overlap, so they do not add up to your total.

## What do I do with a winner?

It depends on how you bid:

- **Manual bids or Maximize clicks:** raise the bid for this group. Use the numbers: 5% against 3% would justify up to 67% more, so start with 20 or 30%.
- **Target CPA, Target ROAS and similar:** Google says these strategies ignore audience bid adjustments. The adjustment does nothing. Use what you learned in a different way.

For both, the best use is often **the ad**. If homeowners buy more, write a line for homeowners. If one in-market group is strong in Search, use it as Targeting in a Demand Gen campaign and see whether it works there too.

## How do I build a custom segment?

Custom segments are the closest thing to keywords outside Search. You enter keywords, websites or apps, and Google looks for people interested in them.

What I would put in first:

1. **Your best 10 to 20 search terms,** the ones that sold something. You find them in the [search terms report](/blog/negative-keywords-google-ads/).
2. In a second segment, **websites your customers read** before they buy.

Keep them apart. If you mix both in one segment, you will never know which idea worked.

Do not narrow too much. Google will not run a combined segment with 1,000 people or fewer, and every extra "and" makes the group much smaller.

## What about optimized targeting?

It is on by default in the campaigns that support it. Google uses your audience as a starting point, then looks for buyers elsewhere, and it may even stop showing ads to the group you picked.

- **Leave it on** if you only want sales at a good price.
- **Switch it off** if you want to test one audience, or to reach only past customers.

## Are some audiences not allowed?

Yes. If you sell something in a sensitive area, such as health, gambling or debt help, you may not use your own lists, custom segments with sensitive content or lookalikes. Google's ready-made groups are still allowed.

In the United States and Canada, ads for housing, jobs and consumer finance may not be aimed by age, gender, parental status, marital status or ZIP code. And nobody under 18 gets personalised ads anywhere.

<!-- [OWNER] Optional: an audience that surprised you, with the campaign type, the numbers against everybody else, and what you did. Delete this comment when filled. -->

## Set it up in 20 minutes

<div class="widget" data-widget="checklist"><h3>Audiences for one Search campaign</h3><p class="widget-sub">Learn first, act later.</p><ul class="checklist"><li><label><input type="checkbox"><span>Open Campaigns, then Audiences, and edit the audience segments</span></label></li><li><label><input type="checkbox"><span>Choose Observation, and check it twice</span></label></li><li><label><input type="checkbox"><span>Add three in-market groups that fit the product</span></label></li><li><label><input type="checkbox"><span>Add one or two demographic groups you have a reason for</span></label></li><li><label><input type="checkbox"><span>Add your own lists: visitors and past buyers</span></label></li><li><label><input type="checkbox"><span>Write down what you expect, with today's date</span></label></li><li><label><input type="checkbox"><span>Set a reminder for four weeks from now</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Open one running Search campaign and look at the audience setting. If it says Targeting and you did not plan that, you have just found a big problem. If it says Observation, add your three groups and come back in four weeks with the calculator.
