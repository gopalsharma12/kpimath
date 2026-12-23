---
title: "Meta Pixel: what it is, how to set it up and what to check"
seoTitle: "Meta Pixel: What It Is and How to Set It Up"
answer: "The Meta Pixel is a small piece of code on your website that tells Meta what visitors do after they see or click an ad, such as adding to cart or buying. Meta uses it to count sales and to find more buyers. It is free, and Meta recommends running it together with the Conversions API."
description: "Meta Pixel explained in plain English: how it works, which events to send, set-up steps, consent, double-counted sales and what changed in 2026."
date: 2026-12-23
tool: conversion-rate-calculator
category: meta-ads
tags: [meta pixel, facebook pixel, conversions api, conversion tracking, events manager]
author: gopal
sources:
  - title: "Meta for Developers: Get started with the Meta Pixel"
    url: "https://developers.facebook.com/documentation/meta-pixel/get-started"
  - title: "Meta for Developers: Conversion tracking"
    url: "https://developers.facebook.com/documentation/meta-pixel/implementation/conversion-tracking"
  - title: "Meta for Developers: Pixel standard events reference"
    url: "https://developers.facebook.com/documentation/meta-pixel/reference"
  - title: "Meta for Developers: Pixel and GDPR"
    url: "https://developers.facebook.com/documentation/meta-pixel/implementation/gdpr"
  - title: "Meta for Developers: Handling duplicate Pixel and Conversions API events"
    url: "https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events"
  - title: "Meta for Developers: Meta Ads Data Advisor"
    url: "https://developers.facebook.com/documentation/meta-pixel/support/pixel-helper"
  - title: "Meta for Business: Pixel and Conversions API updates (April 2026)"
    url: "https://business.meta.com/news/pixel-conversionsapi-updates/"
  - title: "Jon Loomer: Meta's Automatic Events feature"
    url: "https://www.jonloomer.com/meta-automatic-events-feature/"
  - title: "PPC Land: On-device measurement for the Meta Pixel (November 2026)"
    url: "https://ppc.land/meta-pixel-will-count-more-conversions-from-nov-12-unless-advertisers-opt-out/"
faq:
  - q: "Is the Meta Pixel the same as the Facebook Pixel?"
    a: "Yes. It was renamed when the company became Meta. The code still uses the old name in places, such as fbq and fbevents.js."
  - q: "Does the Meta Pixel cost money?"
    a: "No. The Pixel and the Conversions API are free. You may pay a developer, an app or a server if you choose a set-up that needs one."
  - q: "Where do I find my Pixel ID?"
    a: "Open Events Manager, choose your data source, and look for the long number under its name. Meta also calls the data source a dataset, so do not worry if you see that word."
  - q: "Does the Meta Pixel use cookies?"
    a: "Yes, it relies on cookies to match visitors with Meta accounts. In the EU, the UK and many other places you need a visitor's consent before it runs."
  - q: "Do I need the Pixel if I already have Google Analytics?"
    a: "Yes, if you advertise on Meta for sales. Analytics tells you what happened on your site. The Pixel tells Meta, so its ads system can look for similar buyers."
  - q: "Do I need both the Pixel and the Conversions API?"
    a: "You can start with the Pixel. Meta recommends both, because the server can report sales that the browser misses. If you send the same sale twice, give both copies the same event ID."
  - q: "How do I know if the Pixel is working?"
    a: "Install Meta Ads Data Advisor in Chrome or Edge, open your site and see which events appear. Then place a real test order and look for one Purchase with the right amount in Events Manager."
draft: true
---

Without the Pixel, Meta knows someone clicked. With it, Meta knows whether they bought. That one difference changes who sees your ads next.

You do not need to be a developer to set it up. You do need to be careful, because a Pixel that reports the wrong thing is worse than none.

## How does the Meta Pixel work?

The Pixel is a short script in the top part of your pages. When a page opens, the script runs in the visitor's browser and sends Meta a note: this page, this device, this action. Meta then tries to match the visitor to someone who saw your ad.

Each note is called an **event**. The first one, `PageView`, is sent automatically. The others you switch on.

![Four shop pages and the event each one sends: product page ViewContent, cart AddToCart, checkout InitiateCheckout, thank-you page Purchase](/images/guides/meta-pixel-events.svg)
*For a normal shop, these four do most of the work.*

Meta uses events for three things:

- **Counting.** Sales and leads in [Ads Manager](/blog/meta-ads-manager/).
- **Finding buyers.** A campaign for purchases learns from the purchases you report.
- **Building audiences.** For example, people who left something in the cart.

## Which events should you send?

Meta has 17 standard events. You need few of them. More events do not mean better results.

| Your business | Main event | Useful steps before it |
| --- | --- | --- |
| Online shop | Purchase | ViewContent, AddToCart, InitiateCheckout |
| Services by enquiry | Lead | ViewContent, Contact |
| Appointments | Schedule | ViewContent |
| Subscriptions | Subscribe | StartTrial |
| Courses or events with sign-up | CompleteRegistration | ViewContent |

**Purchase needs a value and a currency.** Meta marks both as required. Without them you will see sales but no return on ad spend.

If nothing fits, you can create a **custom event** with your own name, or a **custom conversion**, which is a rule such as "the address contains /thank-you". Try the standard list first. Also be careful with names. Since September 2025 Meta flags custom conversions that suggest a health condition or someone's finances, and you cannot use flagged ones in new campaigns.

<div class="widget" data-widget="quiz"><h3>Game: name that event</h3><p class="widget-sub">What should the site send?</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>A visitor picks Tuesday at 10:00 for a haircut and confirms.</p><ul><li>Lead</li><li>Schedule</li><li>Purchase</li></ul><p class="quiz-why">Schedule is made for booking a visit. Send Purchase only if they pay at the same time.</p></div><div class="quiz-q" data-correct="3"><p>Someone reaches the page that says "Thanks, order 5521 is on its way".</p><ul><li>PageView only</li><li>InitiateCheckout</li><li>Purchase with value and currency</li></ul><p class="quiz-why">The confirmation page is the safest place, because the payment has gone through.</p></div><div class="quiz-q" data-correct="1"><p>A visitor looks at a pair of boots for four minutes and leaves.</p><ul><li>ViewContent</li><li>AddToWishlist</li><li>Lead</li></ul><p class="quiz-why">They saw a product page. Interest is not a lead until they give you a way to contact them.</p></div><div class="quiz-q" data-correct="2"><p>Someone opens the contact page and reads the address.</p><ul><li>Lead</li><li>PageView, nothing else</li><li>CompleteRegistration</li></ul><p class="quiz-why">Counting this as a lead is a common mistake. Meta would then look for people who like to read contact pages.</p></div><div class="quiz-q" data-correct="1"><p>A customer clicks "Pay now" and the card is declined.</p><ul><li>No Purchase</li><li>Purchase</li><li>Purchase with value 0</li></ul><p class="quiz-why">This is why the Pay button is a risky place to send Purchase. Wait for the confirmation.</p></div></div>

## How do you set it up?

**1. Create it.** In Events Manager, connect a web data source and give it the name of your site. You get an ID, a long number.

**2. Choose one way to install it.**

| Way | Good for | Watch out for |
| --- | --- | --- |
| Shop integration (Shopify, WooCommerce) | Most shops | Remove older copies of the code first |
| Google Tag Manager | Sites that already use it | Someone has to build the triggers |
| Code in the site header | Developers, custom sites | It must be in the `<head>` of every page |

Choose **one**. Two installations of the same Pixel are the most common reason for double sales.

**3. Add your events.** Shop integrations do this for you. Otherwise, a purchase looks like this:

```html
<script>
fbq('track', 'Purchase',
  {value: 48.00, currency: 'GBP'},
  {eventID: 'order-5521'});
</script>
```

The value must come from the real order. A fixed number copied from an example makes every sale look the same.

**4. Handle consent** (see below).

**5. Test it** with the checklist near the end.

Meta's browser extension can help with several steps. It used to be called Pixel Helper and is now **Meta Ads Data Advisor**, for Chrome and Edge. It shows which events fire on a page, and it can also set things up for you. To do that it asks for permission to read and change data on all websites, so consider using a separate browser profile for it.

## What about cookie consent?

The Pixel uses cookies and sends personal data. In the EU and the UK, that means it has to wait until the visitor says yes. Similar rules apply in more and more places. This is general information and not legal advice, so ask someone who knows the law where your customers live.

Meta's code has a pause button for this. The page loads with `fbq('consent', 'revoke')`, and nothing is sent until the banner runs `fbq('consent', 'grant')`. Meta's instructions say that `revoke` has to be called on every page.

To check your own site, open a private window, do **not** accept cookies, and look at the extension. If events are being sent already, your banner is only a decoration.

Expect fewer reported sales after you do this properly. The orders are still there. Meta simply cannot see all of them.

## What is the Conversions API, and do you need it?

The Pixel works in the visitor's browser. Ad blockers, browser rules and closed tabs all get in its way. The **Conversions API** sends the same event from your server or shop system.

Meta recommends using both. It says advertisers who had the Conversions API for web events saw a 17.8% lower cost per result on average than those without it. That is Meta's own comparison, and companies with better tracking may be better at other things too, so do not expect that exact number.

Since April 2026 there is a one-click version, run by Meta, for sites without their own server set-up. If your shop platform offers the connection, use that.

The API is not a way around consent. If a visitor said no in the banner, do not send their data from the server.

### How do you avoid counting a sale twice?

![The browser and the server both send order 5521. With the same event name and ID, Meta keeps one](/images/guides/meta-pixel-deduplication.svg)
*Same name, same ID: one sale. Different IDs: two.*

Two copies of a sale are fine if Meta can tell they are the same. It compares two things:

- the event **name**, for example `Purchase` in both
- the event **ID**, called `eventID` in the browser and `event_id` on the server

The order number makes a good ID. What does not work is a random number made separately in each place.

This only removes a copy from the browser against a copy from the server. If the **browser** sends the same sale twice, because a customer reloads the thank-you page or the Pixel is installed twice, you have to fix it on the site.

## What changed in 2026?

Several new settings can change your numbers without you touching the site. Open **Events Manager > Settings** and check each one.

| Setting | What it does | Source |
| --- | --- | --- |
| Extra page details | AI adds product names, availability and business details to your events. Existing users get 30 days' notice. | Meta, April 2026 |
| Automatic Events | AI adds and manages standard events. Reported to be on by default for Pixels created since 3 August 2026. | Jon Loomer, citing Meta |
| On-device measurement | Matches some purchases on the customer's device from 12 November 2026. Reported not to be active for people in the EU and UK. | PPC Land, quoting a Meta notice |

Meta says the first can be turned off in Events Manager. The other two are reported to have a switch in the same place.

My view: if your events are already correct, leave Automatic Events off, so that a machine does not add a second idea of what a "lead" is. If you have no events at all, it may be better than nothing, but look at what it created.

Write down the date of any change. When sales in the report jump and orders do not, you will know where to look.

<!-- [OWNER] Optional: add a tracking mistake you found in a real account (what was wrong, how you noticed, what the numbers did after the fix). Delete this comment when filled. -->

## How do you check that it works?

<div class="widget" data-widget="checklist"><h3>The ten-minute test</h3><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p><ul class="checklist"><li><label><input type="checkbox"><span>One Pixel ID on the site, not two</span></label></li><li><label><input type="checkbox"><span>Nothing is sent before I accept cookies</span></label></li><li><label><input type="checkbox"><span>A product page sends ViewContent</span></label></li><li><label><input type="checkbox"><span>A real test order sends one Purchase</span></label></li><li><label><input type="checkbox"><span>The amount and currency match the order</span></label></li><li><label><input type="checkbox"><span>Reloading the thank-you page does not send it again</span></label></li><li><label><input type="checkbox"><span>Browser and server copies have the same ID</span></label></li><li><label><input type="checkbox"><span>I reviewed the automatic settings</span></label></li></ul></div>

A week later, compare totals. Take the orders in your shop and the Purchase events in Events Manager for the same days. Events Manager shows purchases from **all** visitors, not only from ads, so the two should be close.

| You see | It usually means |
| --- | --- |
| 100 orders, 80 to 95 events | Normal: consent and blockers |
| 100 orders, 40 events | Something is broken, often one payment method |
| 100 orders, 190 events | Counted twice |
| 100 orders, 100 events, no value | Value or currency missing |

The figures are rough guides of mine, not Meta's limits. A site where many visitors refuse cookies will be lower.

## Next step

When the numbers match, build a Sales campaign in [Meta Ads Manager](/blog/meta-ads-manager/). To see where visitors drop out between the product page and the order, use the [conversion rate calculator](/tools/conversion-rate-calculator/). Using Google as well? The same ideas apply to [Google Ads conversion tracking](/blog/google-ads-conversion-tracking/).
