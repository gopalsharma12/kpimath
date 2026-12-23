---
title: "Google Merchant Center feed: fields, rules and a worked example"
seoTitle: "Google Merchant Center Feed: Worked Example"
answer: "A Merchant Center feed is a table with one row per product. Each row needs an ID, title, description, link, image, price and availability. New branded products also need the brand, and the barcode number (GTIN) if one exists. Price and stock must match your page. After that, the title and your own labels do most of the work."
description: "Which fields a Google Merchant Center feed needs, a complete example row, how to fix disapproved products, and the image rule that changes in January 2027."
date: 2026-12-23
tool: break-even-roas-calculator
category: google-ads
tags: [google merchant center feed, product feed, product data, google shopping, gtin]
author: gopal
sources:
  - title: "Merchant Center Help: Product data specification"
    url: "https://support.google.com/merchants/answer/7052112"
  - title: "Merchant Center Help: Product data specification update 2026"
    url: "https://support.google.com/merchants/answer/16989427"
  - title: "Merchant Center Help: Title and structured title"
    url: "https://support.google.com/merchants/answer/6324415"
  - title: "Merchant Center Help: GTIN"
    url: "https://support.google.com/merchants/answer/6324461"
  - title: "Merchant Center Help: Image link"
    url: "https://support.google.com/merchants/answer/6324350"
  - title: "Merchant Center Help: Request a review of your issues"
    url: "https://support.google.com/merchants/answer/13585221"
faq:
  - q: "What is a product feed in Google Merchant Center?"
    a: "It is the list of your products with fixed fields such as title, price and image. Google calls it a data source. It can come from your shop system, a file or a spreadsheet."
  - q: "Which attributes are required?"
    a: "ID, title, description, link, image link, availability and price for every product. Brand is required for most new products, and clothing needs colour, size, gender and age group for ads in six countries, including the US, UK and Germany. Shipping cost is required in 21 countries."
  - q: "What if my product has no GTIN?"
    a: "Leave the field empty. Never invent a number. If the product has no GTIN and also no combination of brand and manufacturer number, set identifier_exists to no."
  - q: "How often should I update the feed?"
    a: "As often as your prices and stock change. For most shops that means a connection that updates itself, or at least once a day. A price that differs from the page gets products disapproved."
  - q: "Do I put the price with or without tax?"
    a: "In the US and Canada without tax. In all other countries including VAT or GST, just as the customer sees it."
  - q: "How long does a review take?"
    a: "Google says up to 7 business days for an account review, and up to 2 weeks in some cases. After repeated failed reviews there is a waiting period that nobody can shorten."
draft: true
---

A Shopping ad has no text field. You cannot polish it. What people see is one row of a table that somebody exported from the shop system two years ago and has not opened since.

This guide goes through that row. For the campaign around it, see [Google Shopping ads](/blog/google-shopping-ads/).

## Which fields does Google need?

There are dozens. For a normal product you need these, and Google [checks them](https://support.google.com/merchants/answer/7052112):

| Field | Needed? | The rule people break |
| --- | --- | --- |
| id | Always | Never change it. A new ID is a new product without history |
| title | Always | Up to 150 characters, no prices or offers |
| description | Always | Must match the page |
| link | Always | The exact product, not the category |
| image_link | Always | No text or logo on top |
| price | Always | Same as on the page and at checkout |
| availability | Always | in_stock, out_of_stock, preorder or backorder |
| brand | New products, except books, films and music | Not "N/A" or "no brand" |
| gtin | If one exists | Do not guess |
| shipping | In 21 countries, such as the US, UK and India | Can be set for the whole account |
| color, size, gender, age_group | Clothing | One wording for all sizes |

The clothing fields are required for ads in Brazil, France, Germany, Japan, the UK and the US, and for free listings everywhere.

Watch the **price**. In the US and Canada it is without tax. Everywhere else VAT or GST is included. If you sell in both, you need both versions.

## What does a complete row look like?

An invented lamp from an invented shop. On the left is what the shop system exported, on the right what I would send:

| Field | Exported | Better |
| --- | --- | --- |
| id | 4711 | 4711 |
| title | Luna II | Lumo Table Lamp Luna, Oak and Linen, 45 cm, Dimmable |
| description | Beautiful lamp! | Table lamp with an oak base and a linen shade. 45 cm high, dimmable, E27 bulb not included |
| price | 80 | 80.00 EUR |
| availability | yes | in_stock |
| brand | (empty) | Lumo |
| product_type | Lamps | Home > Lighting > Table Lamps |
| custom_label_0 | (empty) | margin-high |

"Luna II" matches almost no search, because nobody knows the name. The new title says what it is, what it is made of and how big it is. More examples of titles are in the [Shopping guide](/blog/google-shopping-ads/).

![One product row with eight fields, sorted into three groups: what Google needs to show it, what helps it to be found, and what helps you to steer](/images/guides/merchant-center-feed-row.svg)
*Three jobs in one row. Most shops only do the first.*

<div class="widget" data-widget="sorter" data-a="Always" data-b="Depends" data-c="Optional"><h3>Game: required or not?</h3><p class="widget-sub">You sell new, branded kitchen knives in Germany.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="Without it there is no product.">id</li><li data-answer="b" data-why="Send it if the maker gave the knife one. If not, leave it empty.">gtin</li><li data-answer="c" data-why="Only for you, to sort products in the campaign.">custom_label_0</li><li data-answer="a" data-why="And it has to be the same as on the page.">price</li><li data-answer="c" data-why="Google assigns a category itself. You can correct it.">google_product_category</li><li data-answer="b" data-why="Only when the knife is on offer, next to the normal price.">sale_price</li></ol></div>

## Is my barcode number right?

A wrong GTIN gets the product disapproved, and one typing error is enough. You can test any 13-digit number by hand, because the last digit is a check digit. Take [Google's own example](https://support.google.com/merchants/answer/6324461), 3234567890126:

1. Take the first twelve digits. Multiply them in turn by 1 and by 3, and add them up: 3 + 6 + 3 + 12 + 5 + 18 + 7 + 24 + 9 + 0 + 1 + 6 = 94.
2. How much is missing to the next ten? 100 − 94 = **6**.
3. The last digit is 6, so the number is valid.

It can still belong to another product, but typing errors show up. Each colour and size has its own number.

## Why are my products disapproved?

Open **Products**, then **Needs attention**, and work by effect, not from top to bottom:

1. **Problems with the whole account.** They are in a banner at the top. They can stop everything.
2. **Price or stock does not match.** Usually one cause for hundreds of products: the feed runs at night, prices change at noon.
3. **Images.** Text on the picture, a placeholder, or too small.
4. **Barcodes and brand.**
5. **Missing details** such as size or colour.

One fix in the source is better than a hundred corrections by hand. If all prices are wrong, do not edit products. Look at the connection.

![Working order for disapproved products: first the account, then price and stock, then images, then barcodes, then missing details](/images/guides/merchant-center-feed-fix-order.svg)
*My order, from the problem that stops everything to the one that costs a few clicks.*

If a **warning** covers the account, you have 7 or 28 days. Your products stay visible during that time. Fix the cause, then ask for the one early review. If the problem is still there at the end, everything is switched off.

If the account is suspended for **misrepresentation**, the feed is rarely the reason. Google wants to see who you are: address, phone and email on the site, return and shipping rules that work, and the same details in Merchant Center. Do this before you press the button. After two failed attempts a waiting time of one week can start, it can grow with each failure, and Google's support [cannot shorten it](https://support.google.com/merchants/answer/13585221).

## What changes now?

Three points from Google's [update of April 2026](https://support.google.com/merchants/answer/16989427):

- **Images: at least 500 × 500 pixels from 31 January 2027,** for all products. Google has been warning since April. Look for "Image too small for upcoming enforcement". It enlarges some pictures itself and marks them, but your own larger photo is the better answer. Google recommends 1500 × 1500.
- **Product videos.** The new field video_link is optional.
- **Shipping per product:** the daily deadline for orders and a minimum order value can now be set for single products.

And one rule that is easy to miss: **if AI wrote your title or description, it belongs in structured_title or structured_description** and must be marked as such. The normal fields are for text written by people.

## How do labels make a campaign better?

This is where the feed starts to earn money. Google knows the price of your product, but not what is left of it. You can tell your campaign with five free fields, custom_label_0 to custom_label_4.

I would begin with margin:

| Label | Left of 100 in sales | ROAS you need just to break even |
| --- | --- | --- |
| margin-high | 60 | 1.67 |
| margin-mid | 40 | 2.50 |
| margin-low | 20 | 5.00 |

A single target for all of them is wrong for two groups. At 3, you lose money on every product with a low margin, and you hold back the ones that earn the most. With the label you can split them into campaigns with their own target. The [break-even ROAS calculator](/tools/break-even-roas-calculator/) gives you the number for each group.

Other useful labels: season, bestseller, clearance, price range. Give each field one meaning and keep it. The labels are not shown to customers.

<div class="widget" data-widget="quiz"><h3>Quiz: find the mistake</h3><p class="widget-sub">Three rows from three shops.</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>A shop in France sends 100.00 EUR. The page says 120.00 EUR including VAT.</p><ul><li>Correct, tax is added later</li><li>Wrong, it has to be 120.00</li></ul><p class="quiz-why">Outside the US and Canada the tax is part of the price.</p></div><div class="quiz-q" data-correct="3"><p>A handmade bowl has no barcode. What goes into gtin?</p><ul><li>0000000000000</li><li>The number of a similar bowl</li><li>Nothing</li></ul><p class="quiz-why">Empty, and identifier_exists set to no if there is no brand and manufacturer number either.</p></div><div class="quiz-q" data-correct="1"><p>You move to a new shop system. All product IDs change. What happens?</p><ul><li>Google sees new products and starts from zero</li><li>Nothing, the title counts</li></ul><p class="quiz-why">Keep the old IDs, even if they are ugly.</p></div></div>

<!-- [OWNER] Optional: a feed you repaired: what was wrong, how many products it affected, what changed afterwards. Delete this comment when filled. -->

## The feed check

<div class="widget" data-widget="checklist"><h3>Twenty minutes for your ten best products</h3><p class="widget-sub">They bring most of the money, so begin there.</p><ul class="checklist"><li><label><input type="checkbox"><span>Price and stock on the page match the feed, right now</span></label></li><li><label><input type="checkbox"><span>The title says what it is in the first five words</span></label></li><li><label><input type="checkbox"><span>The photo is at least 500 × 500 pixels, better 1500, without text</span></label></li><li><label><input type="checkbox"><span>The barcode is the maker's number for this colour and size</span></label></li><li><label><input type="checkbox"><span>product_type has at least two levels</span></label></li><li><label><input type="checkbox"><span>A margin label is set</span></label></li><li><label><input type="checkbox"><span>No warning left under Needs attention</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Search for one of your products on Google the way a customer would, without the brand name. Then read your title. Would you find it? Rewrite ten titles today and leave the other thousand for later. What the clicks may cost afterwards is in the [bidding guide](/blog/google-ads-bidding-strategies/).
