---
title: "Negative keywords in Google Ads: find wasted searches and block them"
seoTitle: "Negative Keywords in Google Ads: How-To"
answer: "Negative keywords stop your ads from showing for searches you do not want, such as jobs, free or a product you do not sell. You find them in the search terms report. They work more literally than normal keywords: Google catches misspellings, but you must add plurals and synonyms yourself. Block the clearly wrong searches first and wait for data on the rest."
description: "How to read the Google Ads search terms report, pick negative keywords, choose the right match type and know when a search has had enough chances."
date: 2026-12-23
tool: cpc-calculator
category: google-ads
tags: [negative keywords, search terms report, google ads, wasted spend, match types]
author: gopal
sources:
  - title: "Google Ads Help: About negative keywords"
    url: "https://support.google.com/google-ads/answer/2453972"
  - title: "Google Ads Help: About the search terms report"
    url: "https://support.google.com/google-ads/answer/2472708"
  - title: "Google Ads Help: About negative keyword lists"
    url: "https://support.google.com/google-ads/answer/2453983"
  - title: "Google Ads Help: About account-level negative keywords"
    url: "https://support.google.com/google-ads/answer/11396330"
  - title: "Google Ads Help: Negative keywords in Performance Max campaigns"
    url: "https://support.google.com/google-ads/answer/15726455"
faq:
  - q: "How many negative keywords should I have?"
    a: "There is no target. A small local campaign may need 30 to 100. If you block ten new searches every week for months, the real problem is your keywords, which are too wide."
  - q: "Can negative keywords hurt my campaign?"
    a: "Yes. A short word such as \"free\" in broad match also blocks \"sugar free cakes\". Check each new negative against the searches that sold something."
  - q: "Do I need to add misspellings?"
    a: "No. Google handles misspellings and capital letters for negatives. You do need to add singular, plural and synonyms, because negatives do not cover close variants."
  - q: "Why can I not see all search terms?"
    a: "Google leaves out searches that too few people made, to protect privacy. The clicks still count in your totals, so the list never adds up to the full cost."
  - q: "Do negative keywords work in Performance Max?"
    a: "Yes, for Search and Shopping results. You can add them to one campaign or to the whole account. They do not control where the ads show on YouTube or other websites."
  - q: "How often should I check the search terms report?"
    a: "Twice in the first week of a new campaign, then once a week. A quiet account needs it once a month."
draft: true
---

A shop that sells office chairs pays for the search "office chair repair". And for "office chair drawing". And for "the office chair scene". Each click is small. Together they are the holiday you did not take.

This guide shows where to find such searches, which ones to block today, and which ones deserve more time.

## What are negative keywords?

A normal keyword says "show my ad here". A negative keyword says "not here". You add **repair** as a negative, and people who want a repair no longer see an ad for new chairs.

It is one of the few settings that can save money on the first day. It does not make the good searches better. It leaves more money for them.

## Where do I find the wasted searches?

In the **search terms report**: Campaigns, then Insights and reports, then Search terms. It lists what people really typed, next to what it cost you.

Do not confuse the two columns:

- **Keyword:** what you put in. "office chairs"
- **Search term:** what they typed. "office chair repair near me"

Set the dates to the last 30 days, sort by cost and read from the top. The first 20 lines usually hold most of the money.

Here is an invented month for the chair shop, which can pay up to 30 per sale:

| Search term | Cost | Sales | Verdict |
| --- | --- | --- | --- |
| ergonomic office chair | 210 | 9 | Keep. 23 per sale |
| office chair repair | 64 | 0 | **Block.** Not sold here |
| office chair for tall people | 48 | 1 | Wait. 48 per sale, but only one |
| used office chairs | 41 | 0 | **Block.** They sell only new ones |
| office chair | 180 | 3 | Too dear at 60. Check the page or the bid |
| kneeling chair | 22 | 0 | Wait. They sell it |

![Search terms sorted into three groups: clearly wrong searches are blocked now, possible ones wait for data, good ones are kept](/images/guides/negative-keywords-three-piles.svg)
*Three piles. Only one of them is blocked today.*

The two blocked lines cost 105 of 565, so almost a fifth of the budget.

## When has a search had enough chances?

"Office chair repair" is easy. No amount of data will change it. The hard ones are searches that **fit** and have not sold yet.

Beginners block them after 10 or 15 clicks. That is often bad luck and not a bad search. Compare the spend with your limit per sale:

| Spent without a sale | If the search is really worth it, this still happens |
| --- | --- |
| 1 × your limit | about 1 time in 3 |
| 2 × your limit | about 1 time in 7 |
| 3 × your limit | about 1 time in 20 |

![Chance of seeing no sale from a search that is worth keeping: 37 percent after one times the limit, 14 percent after two, 5 percent after three](/images/guides/negative-keywords-enough-data.svg)
*My calculation, for a search that would bring one sale per limit on average.*

So for the chair shop, with a limit of 30: leave "kneeling chair" alone at 22, look again at 60, and block it or lower the bid at 90. That is a rule you can write down, and it stops you from deciding by mood.

## Which match type for negatives?

They have the same names as normal keywords and work differently. Take the negative **running shoes**. Does the ad still show?

| Search | Broad negative | Phrase negative | Exact negative |
| --- | --- | --- | --- |
| running shoes | Blocked | Blocked | Blocked |
| blue running shoes | Blocked | Blocked | Shows |
| shoes running | Blocked | Shows | Shows |
| running shoe | Shows | Shows | Shows |
| blue tennis shoes | Shows | Shows | Shows |

*Based on the examples in Google's help page.*

Look at the fourth line. **The singular gets through.** Negatives do not cover plurals or synonyms, so add both "shoe" and "shoes", and both "job" and "jobs". Misspellings are the exception. Google handles those.

What I would use:

- **One word that is always wrong** (jobs, salary, repair): broad.
- **Two or more words where the order matters** ("free sample"): phrase.
- **One exact search that never works,** while longer ones do: exact.

<div class="widget" data-widget="sorter" data-a="Blocked" data-b="Still shows"><h3>Game: does the ad still show?</h3><p class="widget-sub">You added these negatives: <strong>repair</strong> (broad), <strong>"second hand"</strong> (phrase), <strong>[office chair]</strong> (exact).</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="The word repair is in the search.">chair repair shop</li><li data-answer="b" data-why="Repairs is a plural, and negatives do not cover plurals. Add it too.">office chair repairs</li><li data-answer="b" data-why="Used means the same, but negatives do not know synonyms.">used office chair</li><li data-answer="a" data-why="The two words are there, in this order.">second hand desk chair</li><li data-answer="b" data-why="The exact negative blocks only the search office chair, without extra words.">leather office chair</li><li data-answer="a" data-why="A misspelling of repair. Google covers these for negatives.">office chair repiar</li></ol></div>

## Where do I add them?

| Place | Use it for | Limit |
| --- | --- | --- |
| Whole account | Words that are wrong everywhere: jobs, salary | 1,000 |
| Shared list | Words for several campaigns, by theme | 20 lists, 5,000 each |
| One campaign | "wholesale" in the retail campaign | |
| One ad group | Sending a search to the right group | |

You find the account list under **Admin, Account settings, Negative keywords**. It covers Search and Shopping results in all your campaigns, and Performance Max too.

Start with one shared list called "Always wrong". When you build the next campaign, attach it on the first day.

## A starter list for any business

Read each word and ask: do I sell this? If yes, leave it out.

| Theme | Words |
| --- | --- |
| Work | job, jobs, salary, career, vacancy, internship |
| Learning | course, training, tutorial, pdf, definition, meaning |
| Doing it alone | how to, diy, template, plans |
| Free or old | free, used, second hand, ebay |
| Service | repair, repairs, manual, spare parts |
| Pictures | clipart, drawing, png, logo |

A bakery that sells "sugar free" cakes must not block "free". Use the phrase "for free" there. That is the general lesson: **the shorter the negative, the more it can break.**

<div class="widget" data-widget="quiz"><h3>Quiz: block, wait or fix?</h3><p class="widget-sub">You sell wedding photography. Your limit is 80 per booking.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="1"><p>"wedding photographer salary", 3 clicks, 9 spent</p><ul><li>Block now</li><li>Wait for more data</li></ul><p class="quiz-why">Someone who asks about salaries does not want to book you. You need no statistics for that.</p></div><div class="quiz-q" data-correct="2"><p>"small wedding photographer", 12 clicks, 40 spent, no booking</p><ul><li>Block now</li><li>Wait, it fits and is under your limit</li></ul><p class="quiz-why">40 is half of one limit. Even a good search often looks like this so early.</p></div><div class="quiz-q" data-correct="3"><p>"wedding photographer", 260 spent, 25 visitors reached your contact form, no booking</p><ul><li>Block it</li><li>Add more negatives</li><li>Look at the page and the price</li></ul><p class="quiz-why">People reach the form and stop. A negative keyword would hide the problem, not solve it.</p></div></div>

## Which mistakes should I avoid?

- **Blocking your own keyword.** The negative "cheap" stops your keyword "cheap flights". Google Ads often warns about such conflicts in the recommendations.
- **Pasting a list of 2,000 words** from the internet. You will not know what you blocked.
- **Never looking back.** A search you blocked in the summer may be right when you add a new product. Review the lists twice a year.
- **Only blocking.** The same report shows searches that sell. Add those as keywords, and write an ad for them.

<!-- [OWNER] Optional: the most expensive wrong search you found in an account, and what blocking it saved. Delete this comment when filled. -->

## Fifteen minutes, once a week

<div class="widget" data-widget="checklist"><h3>The weekly check</h3><p class="widget-sub">Same day, same order.</p><ul class="checklist"><li><label><input type="checkbox"><span>Search terms report, last 7 days, sorted by cost</span></label></li><li><label><input type="checkbox"><span>Block the clearly wrong ones, with singular and plural</span></label></li><li><label><input type="checkbox"><span>Write down the doubtful ones with their cost</span></label></li><li><label><input type="checkbox"><span>Look at last week's doubtful ones: are they over 2 or 3 times the limit?</span></label></li><li><label><input type="checkbox"><span>Add one good search as a keyword</span></label></li><li><label><input type="checkbox"><span>Check that no new negative appears in a search that sold</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Open the report now, sort by cost and stop at the first search that makes you laugh. Block it. Then work out what it cost in the last 12 months. If your keywords bring many such searches, the cause is probably the [match type](/blog/google-ads-match-types/).
