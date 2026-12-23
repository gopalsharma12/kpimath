---
title: "Schema markup: what it does and which types still work"
seoTitle: "Schema Markup: Which Types Still Work"
answer: "Schema markup is a small block of code that tells search engines what a page is about, for example a product, its price and its rating. It can earn a richer search result. It does not raise rankings by itself, and Google has stopped showing several types, including FAQ since May 2026 and how-to since 2023."
description: "Schema markup explained with code you can copy: which types Google still shows, which it retired, how to add and test it, and what it does for AI."
date: 2026-12-23
tool: ctr-calculator
category: seo-aeo-geo
tags: [schema markup, structured data, json-ld, rich results, seo]
author: gopal
sources:
  - title: "Google Search Central: Introduction to structured data"
    url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
  - title: "Google Search Central: Structured data that Google Search supports"
    url: "https://developers.google.com/search/docs/appearance/structured-data/search-gallery"
  - title: "Google Search Central: General structured data guidelines"
    url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies"
  - title: "Google Search Central: Latest documentation updates"
    url: "https://developers.google.com/search/updates"
  - title: "Google Search Central Blog: Changes to HowTo and FAQ rich results"
    url: "https://developers.google.com/search/blog/2023/08/howto-faq-changes"
  - title: "Google Search Central: Review snippet structured data"
    url: "https://developers.google.com/search/docs/appearance/structured-data/review-snippet"
  - title: "Ahrefs: 1,885 pages that added schema, and their AI citations"
    url: "https://ahrefs.com/blog/schema-ai-citations/"
faq:
  - q: "Is schema markup a ranking factor?"
    a: "No, not by itself. It makes a page eligible for a richer result, which can bring more clicks. Google also says that a manual action for bad structured data removes the rich result but does not change how the page ranks."
  - q: "Should I remove FAQ schema from my site?"
    a: "There is no need. Google stopped showing FAQ rich results on 7 May 2026, and says unused structured data causes no problems. Do not spend time adding it for Google either."
  - q: "What is the difference between schema markup and structured data?"
    a: "Structured data is the general idea of labelling information for machines. Schema markup is structured data that uses the shared vocabulary from schema.org. In SEO people use both words for the same thing."
  - q: "What is JSON-LD?"
    a: "It is the format Google recommends for schema markup. The code sits in one script block, separate from the visible text, so you can add or change it without touching the design."
  - q: "How do I add schema markup in WordPress or Shopify?"
    a: "Most SEO plugins and many themes add the basics for you. Test a page first, because two plugins that both add product data can send conflicting values."
  - q: "Can I put star ratings about my own company on my site?"
    a: "You can show them to visitors, but Google will not show stars for them. Pages where a business controls the reviews about itself are not eligible for the review stars."
draft: true
---

A person sees "18.00" next to a cake and knows it is the price. A machine sees a number. Schema markup is the label that says: this number is the price, this is the currency, and the cake is in stock.

## What is schema markup?

It is code that describes a page with a shared set of words from [schema.org](https://schema.org/). Visitors do not see it. Search engines read it and may use it to show a **rich result**: a result with a price, a rating, a picture or a date.

![A plain search result next to the same result with price, stock and rating added through product markup](/images/guides/schema-markup-plain-vs-rich.svg)
*The same page, without and with a rich result. Google decides whether to show it.*

Three promises often made about it are not true:

- **"It lifts your ranking."** It makes you eligible for a feature. That is all Google claims.
- **"Valid code gets you the rich result."** Google does not guarantee it, even when the test is green.
- **"More types are better."** Label the main thing on the page and stop there.

Can it bring more clicks? It can. Google's page lists case studies, such as Rotten Tomatoes, which saw a 25% higher click-through rate on pages with structured data than on pages without. Those are success stories chosen by Google, so take them as possible, not typical. To see what a change like that means for you, use the [CTR calculator](/tools/ctr-calculator/).

## Which schema types does Google still show?

This is where most guides are out of date. Google has removed several features since 2023, and FAQ was the big one this year.

![Types Google still shows in 2026, and types it has stopped showing, with the dates](/images/guides/schema-markup-types-2026.svg)
*Status in December 2026, from Google's search gallery and its list of updates.*

| Type | For which page | Shown by Google? |
| --- | --- | --- |
| Product | Shop product pages | Yes: price, stock, rating |
| Local business | Shops, clinics, restaurants | Yes: hours, address, in the business panel |
| Organization | The home page | Yes: logo and company details |
| Breadcrumb | Every page below the home page | Yes, on computers: the path above the title |
| Article | News, blog posts and guides | Yes: title and larger images |
| Recipe, Event, Job posting, Video | Pages about exactly that | Yes |
| Review snippet | Books, films, products, apps, recipes | Yes, within strict rules |
| FAQ | Question lists | **No**, since 7 May 2026 |
| How-to | Step lists | **No**, since September 2023 |
| Practice problem | Exercises | **No**, support ended January 2026 |
| Course info, vehicle listing, special announcement, learning video, estimated salary | Various | **No**, phased out in 2025 |

"Course list" is still supported. "Course info" is the one that went away. They are easy to mix up.

This site still has FAQ markup on its guides, by the way. Google says unused structured data does no harm, so there was no reason to hurry and remove it. I would not add it to a new site just for Google.

<div class="widget" data-widget="sorter" data-a="Still shown" data-b="Retired"><h3>Game: still working or retired?</h3><p class="widget-sub">For Google Search, December 2026.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="b" data-why="Gone since 7 May 2026, for all sites.">Questions that fold open under the result</li><li data-answer="a" data-why="Product markup with an offer can show price and stock.">A price under a shop result</li><li data-answer="b" data-why="Phones lost it in August 2023 and desktops in September 2023.">Numbered how-to steps with pictures</li><li data-answer="a" data-why="Breadcrumb is one of the easiest types to add to a whole site.">The path Home, Cakes, Birthday cakes</li><li data-answer="a" data-why="Job posting feeds Google's job search.">A job advert with the salary</li><li data-answer="b" data-why="It was made for urgent public notices and was phased out in 2025.">A special announcement box</li></ol></div>

## What does the code look like?

Google accepts three formats and recommends **JSON-LD**. You paste one block into the page, in the head or the body. Here is a product, with an invented bakery:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Lemon birthday cake",
  "image": "https://example.com/lemon-cake.jpg",
  "description": "Lemon cake for 10 people.",
  "offers": {
    "@type": "Offer",
    "price": "18.00",
    "priceCurrency": "EUR",
    "availability": "https://schema.org/InStock"
  }
}
</script>
```

Read it line by line and it stops being scary:

- `@context` says which dictionary is used. It is always schema.org.
- `@type` says what the thing is.
- The rest are its properties. `offers` holds a second thing inside the first one.

And here is the breadcrumb for the same page:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Cakes",
      "item": "https://example.com/cakes/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Lemon birthday cake"
    }
  ]
}
</script>
```

The last item needs no address, because it is the page you are on.

## How do I add it, step by step?

1. **See what you already have.** Put your address into Google's [Rich Results Test](https://search.google.com/test/rich-results). Themes and plugins often add markup without telling you.
2. **Choose one main type per page**, plus breadcrumbs.
3. **Look up the required properties** on Google's page for that type. If one required property is missing, the page is not eligible.
4. **Fill it from the page itself.** The price in the code must be the price on the screen, today and after the sale ends.
5. **Test again**, and fix the errors. Warnings are optional.
6. **Put it live on a few pages,** then check them with URL Inspection in Search Console.
7. **Come back after some weeks.** Search Console shows a report for each type it found.

If your shop system fills the block from its database, step 4 looks after itself. Code typed by hand goes stale.

## What can get you into trouble?

Google can take the rich results away when the code misleads people. The rules that sites break most:

- **Marking up something visitors cannot see.** If the code mentions a rating, the page must show it.
- **Stars for yourself.** A company that puts its own customer reviews on its own site cannot get stars for them, even with a widget from another review service.
- **Invented or paid reviews.** Reviews given for a discount or a gift must say so clearly.
- **The wrong type.** Google's example is a woodworking site that labels its instructions as recipes.

The penalty is narrower than people fear. The page can lose its rich result, but its normal ranking is not affected by that action.

<!-- [OWNER] Optional: a page where rich results changed the click-through rate, with dates and numbers from Search Console. Delete this comment when filled. -->

## Does schema markup help with AI answers?

You will read that it is essential for ChatGPT and AI Overviews. The evidence says otherwise.

**Google:** structured data is not required for its AI features, and there is no special markup to add for them.

**A test by Ahrefs, 2026:** they followed 1,885 pages that added JSON-LD and compared them with similar pages that did not.

| Where | Change in citations against similar pages |
| --- | --- |
| ChatGPT | +2.2%, too small to be sure of |
| Google AI Mode | +2.4%, too small to be sure of |
| Google AI Overviews | −4.6%, reason unknown |

All those pages were cited often already, and the test lasted 30 days, so it cannot tell us about new sites. It does show that schema is no shortcut. For what seems to work, see [generative engine optimization](/blog/generative-engine-optimization/).

So use schema for the job it was made for: a clear, honest label that may earn a better looking result.

<div class="widget" data-widget="quiz"><h3>Quiz: would Google accept it?</h3><p class="widget-sub">Four pages with markup.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>A dentist adds 4.9 stars to the home page code, taken from the clinic's own Google reviews.</p><ul><li>Stars will show</li><li>No stars</li></ul><p class="quiz-why">The clinic controls its own page, so these count as reviews about itself.</p></div><div class="quiz-q" data-correct="2"><p>The code says 18.00, the page says 22.00 since last week.</p><ul><li>Fine, it is only code</li><li>Not fine</li></ul><p class="quiz-why">The markup must match what visitors see. Old prices mislead people.</p></div><div class="quiz-q" data-correct="1"><p>A recipe site marks up a recipe, with time, ingredients and real user ratings shown on the page.</p><ul><li>Good</li><li>Risky</li></ul><p class="quiz-why">The right type, visible content and real ratings. This is what it is for.</p></div><div class="quiz-q" data-correct="2"><p>The test is green, but after two months there is still no rich result.</p><ul><li>The code must be broken</li><li>That can happen</li></ul><p class="quiz-why">Valid markup makes a page eligible. Google decides for each search what to show.</p></div></div>

## Next step

Test your home page and one important page today. If breadcrumbs and your main type are there without errors, you are finished with schema for this year. If the page itself is not indexed, go back to [technical SEO](/blog/technical-seo/) first, because no markup can help a page that Google has not stored.
