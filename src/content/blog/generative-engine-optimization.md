---
title: "Generative engine optimization (GEO): what the evidence supports"
seoTitle: "Generative Engine Optimization (GEO) Guide"
answer: "Generative engine optimization (GEO) means making it more likely that AI tools such as ChatGPT, Claude, Perplexity and Copilot find, use and name your site. Let their search crawlers in, put checkable facts and sources on the page, earn real mentions elsewhere, and measure with many repeated questions, not one."
description: "Generative engine optimization explained with evidence: what the GEO study found, which AI crawlers to allow, a six-step plan and how to measure it fairly."
date: 2026-12-23
tool: ab-test-sample-size-calculator
category: seo-aeo-geo
tags: [geo, generative engine optimization, chatgpt, perplexity, ai search]
author: gopal
sources:
  - title: "Aggarwal et al.: GEO: Generative Engine Optimization (KDD 2024)"
    url: "https://arxiv.org/abs/2311.09735"
  - title: "OpenAI: Overview of OpenAI crawlers"
    url: "https://developers.openai.com/api/docs/bots"
  - title: "Anthropic: Block or limit Anthropic's bots"
    url: "https://support.claude.com/en/articles/8896518"
  - title: "Perplexity: Perplexity crawlers"
    url: "https://docs.perplexity.ai/guides/bots"
  - title: "SparkToro: AIs are highly inconsistent when recommending brands (January 2026)"
    url: "https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/"
  - title: "Bing Webmaster Blog: Introducing AI Performance"
    url: "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview"
  - title: "Google Search Central: AI optimization guide"
    url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
faq:
  - q: "What is generative engine optimization in simple words?"
    a: "It is the work of helping AI tools find your pages and use them as a source when they write an answer. The name comes from a research paper first published in 2023."
  - q: "Is GEO different from SEO?"
    a: "Partly. For Google's AI answers, Google says it is still SEO. For tools such as ChatGPT or Claude, you also need to allow their own crawlers, and you measure by asking questions many times, not by checking a rank."
  - q: "Does GEO really work?"
    a: "In the original study, adding quotations, statistics and sources raised visibility in AI answers by about 27% to 41% on average. That was a test set-up with an older model, so treat it as a direction and not a forecast."
  - q: "How do I get my website mentioned by ChatGPT?"
    a: "Allow OAI-SearchBot in robots.txt, answer specific questions with facts that can be checked, and be mentioned on other sites people trust. OpenAI does not publish a ranking formula, and nobody can guarantee a mention."
  - q: "Do I need an llms.txt file for GEO?"
    a: "Google Search ignores it. Other services may use it, but I have not found an official statement from a major AI search tool that it improves visibility. It is a low priority."
  - q: "How long does GEO take?"
    a: "A change to robots.txt takes about a day to be noticed by OpenAI and Perplexity. Content changes and mentions take longer, and results move around so much that I would compare months, not days."
draft: true
---

Ask an AI tool to recommend a brand, then ask again. You will probably get a different list. That one fact should make you careful about anyone who promises to put you "at number one in ChatGPT".

GEO is still worth understanding. There is real research behind the name, there are a few settings you can check today, and a lot of the rest is decoration.

This page is about AI tools beyond Google. For Google's own AI answers, read [answer engine optimization](/blog/answer-engine-optimization/). For the difference between the names, read [SEO vs AEO vs GEO](/blog/seo-vs-aeo-vs-geo/).

## Where do AI answers come from?

An AI tool can mention you for two reasons.

**It remembers you.** The model read about you during training. You cannot change this quickly, and you cannot check it properly.

**It looked you up.** The tool searched the web while writing, opened some pages and used them. This is the part you can influence now, and the part that gives you a link.

![Two routes into an AI answer: from training, which is slow and gives no link, and from a live search, which is quick and gives a link](/images/guides/geo-two-routes.svg)
*Work on the lower route first. It is the one you can test.*

The two also explain a common confusion. Blocking a training crawler does not remove you from search answers, because a different crawler does that job.

## Which AI crawlers should you allow?

Each company runs separate robots for separate purposes. These descriptions come from their own documentation.

| Company | Search (allow if you want to be cited) | Training (your choice) | Visits when a user asks |
| --- | --- | --- | --- |
| OpenAI | OAI-SearchBot | GPTBot | ChatGPT-User |
| Anthropic | Claude-SearchBot | ClaudeBot | Claude-User |
| Perplexity | PerplexityBot | Not used for training | Perplexity-User |

OpenAI is clear about the result of blocking its search robot: such sites "will not be shown in ChatGPT search answers", though a plain navigation link can still appear. Anthropic says that blocking Claude-SearchBot may reduce how visible and how accurate your site is in results.

The robots that visit because a user asked follow different rules. OpenAI says robots.txt may not apply to ChatGPT-User, and Perplexity says its user robot generally ignores it. Anthropic says its robots respect robots.txt.

**Check two places.** First open `yoursite.com/robots.txt`. Then look at your firewall or hosting settings, because a security service can block AI robots without a word in robots.txt. That second one surprises a lot of site owners.

<div class="widget" data-widget="quiz"><h3>Quiz: allow or block?</h3><p class="widget-sub">Pick the setting that does what the owner wants.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>"Cite me in ChatGPT, but do not train on my articles."</p><ul><li>Block everything from OpenAI</li><li>Allow OAI-SearchBot, block GPTBot</li><li>Allow GPTBot, block OAI-SearchBot</li></ul><p class="quiz-why">OpenAI treats the two separately, so you can refuse training and stay in search.</p></div><div class="quiz-q" data-correct="3"><p>robots.txt allows everyone, but no AI tool ever cites the site.</p><ul><li>Add an llms.txt file</li><li>Allow GPTBot twice</li><li>Check if the firewall blocks AI robots</li></ul><p class="quiz-why">A robot that receives an error page cannot read anything, whatever robots.txt says.</p></div><div class="quiz-q" data-correct="1"><p>"I want to stay out of Claude's search results."</p><ul><li>Block Claude-SearchBot and Claude-User</li><li>Block ClaudeBot only</li><li>Delete the sitemap</li></ul><p class="quiz-why">ClaudeBot is the training robot. Search and user visits have their own names.</p></div></div>

## What did the GEO study find?

The name comes from a paper by Aggarwal and colleagues, presented at the KDD conference in 2024. They took web pages, changed them in nine ways, and measured how much of an AI answer came from each page.

![Change in visibility: quotations plus 41 percent, statistics plus 31, fluency plus 28, sources plus 27, technical terms plus 18, simpler text plus 14, authoritative tone plus 10, unique words plus 6, keyword stuffing minus 8](/images/guides/geo-study-results.svg)
*Change against the unedited page, worked out from the paper's main results table.*

Three things stand out.

1. **Evidence won.** Quotations, statistics and named sources were among the best changes.
2. **Repeating keywords backfired.** It was the only method that did worse than doing nothing.
3. **Sounding sure of yourself did little.** A confident tone without facts gave a small gain that the authors did not count as significant.

There is a fourth finding that most articles leave out. The gains depended on where the page already ranked. When every page added sources, the page in fifth place gained about 115%, and the page in **first place lost about 30%**. If you are already the top result, copying these tricks may do nothing for you. If you are the smaller site, better evidence is one of the few ways to be heard beside the big ones.

### How far can you trust it?

Not too far. The main tests used GPT-3.5, a model from several years ago, with a fixed set of pages. A second test on Perplexity gave smaller gains, in a similar order. The paper also found that the best method changed with the subject.

My reading: add quotations and numbers because they help readers and are easy to check. Do not sprinkle them in to reach a quota.

## How to do GEO in six steps

1. **Open the door.** Allow the search robots above, and make sure the main text is in the page itself and not only loaded by scripts.
2. **List real questions.** Take them from sales calls, support emails and reviews. "Which accounting app works offline?" is better than "best accounting software", because fewer pages answer it well.
3. **Answer with something checkable.** A price, a limit, a date, a measurement. Name the source next to it.
4. **Say who you are in the same way everywhere.** Business name, what you do, where, and for whom. If your site, your Bing Places entry and your LinkedIn page disagree, a machine cannot know which is right.
5. **Be worth mentioning elsewhere.** A comparison by an independent reviewer, a trade association list, an answer you gave on a forum under your own name. Google warns that fake mentions are less useful than they seem, and I see no reason to expect other tools to welcome them.
6. **Correct mistakes at the source.** If an AI tool says you closed in 2023, look for the old page it read. Often it is a directory you forgot about.

Here is step 3 on an invented page for a bike rental shop:

| Before | After |
| --- | --- |
| "We offer competitive prices and a wide selection of quality bikes for all ages." | "City bikes cost 14 a day and e-bikes 32. Children's bikes start at 20-inch wheels, for ages 6 and up. Prices checked December 2026." |
| Nothing to quote | Three facts, one date |

<!-- [OWNER] Optional: ask an AI tool about your own site or a client's, and write 3 to 5 sentences on what it got right, what it got wrong and which source it used. Delete this comment when filled. -->

## How do you measure GEO fairly?

This is the part where money gets wasted.

In a study published in January 2026, SparkToro asked volunteers to run the same 12 questions again and again, 2,961 times in total, in ChatGPT, Claude and Google's AI. In ChatGPT and Google's AI, the chance of getting the same list of brands twice was **below 1 in 100**. Claude repeated itself only slightly more often. The same list in the same order came up about once in a thousand tries.

So a "position in ChatGPT" is close to meaningless. What did hold up was **how often** a brand appeared over many tries.

<p class="formula">AI visibility = answers that mention you / answers checked x 100</p>

The number of answers decides what you can say. Suppose the true figure is 40%:

![With 5 checks the result can be 43 points off, with 20 checks 21 points, with 60 checks 12 points and with 100 checks 10 points](/images/guides/geo-measurement-error.svg)
*Usual margin of error (95%) around a visibility of 40%.*

With five checks, a result of 20% one month and 60% the next can be pure chance. SparkToro suggests 60 to 100 runs for each question. The logic is the same as in an A/B test, and the [sample size calculator](/tools/ab-test-sample-size-calculator/) shows how quickly the need grows when you want to see small changes.

### A free way to start

1. Choose five questions a customer would ask. Do not put your name in them.
2. Ask each one 20 times over a week, in a new chat, in one tool. Ask friends to help, because your own history can influence the answers.
3. Note only two things: were you mentioned, and was your site linked?
4. Repeat after three months with the same questions.

Add what the platforms give you. **Bing Webmaster Tools** has an AI Performance report with the number of citations in Copilot and Bing's AI summaries, by page. It does not show where in the answer you were. **Search Console** has a report for [Google's AI answers](/blog/search-console-ai-overview-ai-mode-clicks/). Your analytics will show visits from ChatGPT or Perplexity, but not the people who read the answer and never clicked.

If that becomes too much work by hand, compare the paid trackers in our guide to [AEO and GEO tools](/blog/aeo-geo-tools/).

## Which GEO advice should make you suspicious?

<div class="widget" data-widget="sorter" data-a="Reasonable" data-b="Suspicious"><h3>Game: the sales call</h3><p class="widget-sub">An agency calls you. Which lines would you believe?</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="b" data-why="Answers change with almost every try, so nobody can hold a position there.">"We guarantee first place in ChatGPT."</li><li data-answer="a" data-why="It is the basic check, and it takes five minutes.">"We will first check whether the search robots can read your site."</li><li data-answer="b" data-why="One try can show anything. Ask how many times they ran the question.">"Look, we asked it once and you were missing."</li><li data-answer="a" data-why="Frequency over many runs is the measure that held up in the SparkToro study.">"We report how often you appear in 100 answers."</li><li data-answer="b" data-why="Google calls this scaled content abuse, and it helps nobody.">"We will publish 300 pages, one for every question."</li><li data-answer="a" data-why="Honest, and it matches what the platforms say about themselves.">"The tools do not publish their formula, so this is a test."</li></ol></div>

## Is GEO worth it for a small site?

Do steps 1 to 4 in any case. They take a day or two and help ordinary visitors as well. Steps 5 and 6 are normal public relations and housekeeping.

I would not pay for a monthly GEO service until you can see AI tools sending visitors who buy something. Look at your analytics first. If the answer is eleven visits a month, your time is better spent on the page those eleven people landed on.

## Next step

Open your robots.txt now and look for the names in the crawler table. Then write down five customer questions and ask the first one ten times. You will learn more from the ten different answers than from most articles about GEO.
