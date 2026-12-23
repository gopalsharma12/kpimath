---
title: "Meta ads audiences: which settings are fixed and which are hints"
seoTitle: "Meta Ads Audiences: Controls vs Suggestions"
answer: "Most audience settings in Meta ads are now hints. With Advantage+ audience, only location, a minimum age and exclusions are fixed. Interests, lookalikes, age range and gender show Meta where to start, and it may go beyond them. For most accounts one broad audience, a clean list of customers and very different ads work better than five narrow groups."
description: "How Meta ads audiences work today: what is a fixed limit, what is only a suggestion, when custom and lookalike audiences help, and how to test broad."
date: 2026-12-23
tool: cac-calculator
category: meta-ads
tags: [meta ads audience, advantage+ audience, lookalike audience, custom audience]
author: gopal
sources:
  - title: "Meta for Developers: Advantage+ audience"
    url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/reference/targeting-expansion/advantage-audience"
  - title: "Meta for Developers: Targeting automation settings"
    url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/reference/advantage-targeting"
  - title: "Meta for Developers: Lookalike audiences"
    url: "https://developers.facebook.com/docs/marketing-api/audiences/guides/lookalike-audiences"
  - title: "Meta for Developers: Website custom audiences"
    url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences"
  - title: "Meta for Business: Demystifying creative diversification (December 2025)"
    url: "https://business.meta.com/news/demystifying-creative-diversification/"
  - title: "Jon Loomer: Detailed targeting is mostly a suggestion (February 2026)"
    url: "https://www.jonloomer.com/detailed-targeting-suggestion/"
faq:
  - q: "What is the best audience for Meta ads?"
    a: "For most small shops: the whole country or region you deliver to, everyone of legal age, and nothing else. Exclude existing customers if you want new ones. The ad does the sorting."
  - q: "Should I turn off Advantage+ audience?"
    a: "Only with a reason, for example a product that is legal or useful for one group only, or a campaign for existing customers. Test it against broad instead of believing either side."
  - q: "How big should a lookalike source be?"
    a: "Meta needs at least 100 people. More is better if they are your good customers. A list of 5,000 newsletter readers who never bought is a worse source than 400 buyers."
  - q: "Do interests still work on Meta?"
    a: "They work as a hint. For goals such as conversions, clicks and leads, Meta may show the ad to people outside the interests you chose."
  - q: "How do I stop my ads being shown to existing customers?"
    a: "Upload your customer list, or build a list of buyers from the Pixel, and put it under exclusions. An exclusion is a fixed limit, not a suggestion."
  - q: "How long do people stay in a website audience?"
    a: "You choose, up to 180 days for most website audiences. After that they drop out unless they come back."
draft: true
---

For years, setting up an audience was the skill. Women, 28 to 44, interested in yoga and organic food, not interested in bargains. If you could do that, you were an expert.

You can still enter all of it. Only, Meta now treats most of it like a friendly tip. If you do not know that, you will spend a lot of time on settings that hardly decide anything.

## Which audience settings does Meta really obey?

Think of a fence and a signpost. The fence is a limit. The signpost only says: start over there.

![The fence: location, minimum age, exclusions. The signposts inside: interests, lookalikes, age range, gender](/images/guides/meta-audiences-fence-signpost.svg)
*Inside the fence, Meta goes where it expects results. With Advantage+ audience switched on.*

| Setting | Fixed or hint? | Good to know |
| --- | --- | --- |
| Location | **Fixed** | People who live there *or* were there recently |
| Minimum age | **Fixed**, but 25 at most | A higher age is only a hint |
| Exclusions of lists | **Fixed** | The strongest tool you have |
| Age range, gender | Hint | "25 to 35" may still reach a 50-year-old |
| Interests, behaviour | Hint | Also without Advantage+ for most goals |
| Custom and lookalike lists | Hint, unless you change it | Can be made fixed for some goals |

Two rows surprise most people.

**The age.** If you sell something for people over 60, you cannot fence that in with Advantage+ audience. The limit goes up to 25 and the upper end is always 65+. Either switch to the older audience options, or let the ad speak: a person of 30 scrolls past an ad for reading glasses.

**The location.** You cannot separate residents from visitors. A dentist in a holiday resort also pays for tourists. Say it in the ad: "For patients from Lagos and the villages around."

### Why do interests no longer hold?

Meta calls it *expansion*. In its developer documentation there is a list of goals for which interests and lookalikes are expanded, whether you like it or not. It includes website conversions, clicks, landing page views and conversations. In other words, nearly everything a small business uses.

## So who decides who sees my ad?

The ad itself, more than before. Meta says so openly: the focus has moved from narrow groups to very different ads. The system looks at a picture, a text and an early reaction, and from that it learns whom the ad suits.

This makes your ads the audience setting. An invented shop for camping stoves wrote three:

| Ad | Who stops scrolling |
| --- | --- |
| "Coffee at 2,400 metres in four minutes" | Hikers |
| "The gas goes out, the kids are hungry. This one lights in rain" | Families |
| "310 grams. Your tent peg weighs more" | People who weigh their gear |

One audience, everyone in the country. Three doors into it. Without a single interest.

What does not work is one picture with three headlines. Meta puts ads that look alike together and treats them as variations of the same one. Then you have one door with three doorbells.

<div class="widget" data-widget="sorter" data-a="Fence" data-b="Signpost"><h3>Game: fence or signpost?</h3><p class="widget-sub">Advantage+ audience is on. Will Meta keep to it, or is it only a hint?</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="Location stays a limit. Recent visitors count as well, though.">Only Denmark</li><li data-answer="b" data-why="An interest shows where to start. Other people can see the ad.">Interest: camping</li><li data-answer="a" data-why="An excluded list is out.">Exclude all buyers of the last 180 days</li><li data-answer="b" data-why="Gender is one of the hints.">Women</li><li data-answer="a" data-why="A minimum age up to 25 can be fixed.">At least 21 years old</li><li data-answer="b" data-why="This is above 25, so it is no fixed limit.">From 45 years</li><li data-answer="b" data-why="Meta starts with these people and then goes further if it helps.">1% lookalike of my customers</li></ol></div>

## What are custom audiences still good for?

For two jobs, and for these they are better than ever.

**Job 1: leaving people out.** If you do not exclude existing customers, Meta happily finds them. They know you, they buy easily, and they make the report look good.

![Of 40 reported sales at 25 each, 22 come from existing customers. 1,000 divided by 18 new customers is 56](/images/guides/meta-audiences-new-customers.svg)
*Same campaign, two questions. Which one does your report answer?*

The stove shop spends 1,000 and sees 40 sales, so 25 each. A look at the customer list: 22 of them had bought before. That leaves 18 new customers at **56**. Whether that is fine depends on what a new customer brings. The [customer acquisition cost calculator](/tools/cac-calculator/) works it out.

**Job 2: talking to somebody who knows you.** The question before the purchase is different from the first hello. A list of people who opened the checkout in the last 14 days and did not buy is small and valuable. For this job, make sure the list is fixed and not used as a hint.

| Source | How long people stay | Good for |
| --- | --- | --- |
| Website, through the Pixel | Up to 180 days | Baskets left behind, exclusions |
| Your own customer list | As long as you keep it current | Excluding customers, source for lookalikes |
| Instagram, Facebook, video | Up to 365 days | Second contact |

**The list is somebody's data.** In the EU and the UK you need a legal basis, usually consent, before you upload email addresses. They are scrambled on the way, but that does not replace it. And Meta blocks lists that give away health or money problems. If a list is called "Diabetes customers", you may not be able to use it.

## Do lookalikes still make sense?

As a hint, yes. As a separate world with five ad sets, hardly.

What counts is the source. Meta needs at least **100 people**. From website conversions it recommends 200 or more. Take people you would like to have again: bought twice, sent nothing back, paid the full price. If you feed in everybody who ever took part in a prize draw, you get more people who like prize draws.

You no longer choose the country in the lookalike itself. Since the API version of autumn 2026, the places in the ad set decide.

## Broad or narrow: how do I test it?

Arguments do not help here, only money. But test it cleanly:

1. Use the A/B test in Ads Manager, so that nobody ends up in both groups.
2. The same ads, the same goal and the same budget in both.
3. Group A: country and minimum age, nothing else. Group B: your favourite audience.
4. At least two weeks, and at best 50 results per side.
5. Compare the cost per **new** customer.

And if B wins? Then use B. A hint can be a good hint, above all with a new account that has hardly any data yet.

**When I would be narrow from the start:** with a shop that has a catchment area of 5 km. With products that are only allowed for a certain age. With a campaign for existing customers. With housing, jobs and financial products there are extra rules in some countries, which take options away from you.

<div class="widget" data-widget="quiz"><h3>Quiz: set it or leave it?</h3><p class="widget-sub">Four situations from everyday work.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>Six ad sets, six interests, 8 a day each. All have 2 to 3 sales a week.</p><ul><li>Add more interests</li><li>Combine them into one</li><li>Double the number of ad sets</li></ul><p class="quiz-why">The interests hardly keep the groups apart. They only divide what Meta could learn from.</p></div><div class="quiz-q" data-correct="1"><p>You want only new customers. What do you set first?</p><ul><li>Exclude the customer list</li><li>A narrow interest</li><li>A 1% lookalike</li></ul><p class="quiz-why">Only this one is a fence.</p></div><div class="quiz-q" data-correct="3"><p>500 spent, 20 sales, 12 of them from people who had bought before. What did a new customer cost?</p><ul><li>25.00</li><li>41.67</li><li>62.50</li></ul><p class="quiz-why">20 minus 12 leaves 8. 500 ÷ 8 = 62.50.</p></div><div class="quiz-q" data-correct="2"><p>Which source for a lookalike is best?</p><ul><li>8,000 people from a prize draw</li><li>350 customers who bought twice</li><li>60 VIP customers</li></ul><p class="quiz-why">Sixty is below the minimum of 100. The prize draw attracts people who like winning.</p></div></div>

<!-- [OWNER] Optional: a test of broad against interests or lookalikes that you ran, with country, budget and cost per new customer. Delete this comment when filled. -->

## My audience on one page

<div class="widget" data-widget="checklist"><h3>Set up once, then leave it alone</h3><p class="widget-sub">For a shop or service that wants new customers.</p><ul class="checklist"><li><label><input type="checkbox"><span>Location is exactly where I deliver or work</span></label></li><li><label><input type="checkbox"><span>Minimum age set, if the law or the product needs it</span></label></li><li><label><input type="checkbox"><span>Customer list uploaded, with a legal basis</span></label></li><li><label><input type="checkbox"><span>Customers excluded from the campaign for new ones</span></label></li><li><label><input type="checkbox"><span>No ad sets that differ only by interest</span></label></li><li><label><input type="checkbox"><span>At least three ads for three different reasons to buy</span></label></li><li><label><input type="checkbox"><span>I know the cost per new customer, not only per sale</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Take the last 50 orders that Meta claims and mark who had bought from you before. That takes half an hour. If it is more than a third, build the exclusion today. After that, put the time you used to spend on interests into a second, really different ad.
