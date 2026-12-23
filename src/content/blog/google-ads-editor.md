---
title: "Google Ads Editor: how to use it and the mistakes to avoid"
seoTitle: "Google Ads Editor: How to Use It Safely"
answer: "Google Ads Editor is a free program for Windows and Mac. You download your account, change many campaigns at once on your computer, check the changes and post them back. Nothing goes live until you post. It is best for bulk work such as new ad groups, negative keywords and text changes, not for daily monitoring."
description: "How to use Google Ads Editor: the safe five-step routine, a CSV example, what the colours mean, useful shortcuts and what is new in version 2.14."
date: 2026-12-23
tool: utm-builder
category: google-ads
tags: [google ads editor, bulk edits, google ads, csv import, negative keywords]
author: gopal
sources:
  - title: "Google Ads Editor Help: About Google Ads Editor"
    url: "https://support.google.com/google-ads/editor/answer/2484521"
  - title: "Google Ads Editor Help: 6 steps to using Google Ads Editor"
    url: "https://support.google.com/google-ads/editor/answer/47659"
  - title: "Google Ads Editor Help: Review recent account changes"
    url: "https://support.google.com/google-ads/editor/answer/30582"
  - title: "Google Ads Editor Help: Prepare a CSV file"
    url: "https://support.google.com/google-ads/editor/answer/56368"
  - title: "Google Ads Editor Help: Version 2.14"
    url: "https://support.google.com/google-ads/editor/answer/18835571"
  - title: "Google Ads Editor Help: Quick reference, Windows"
    url: "https://support.google.com/google-ads/editor/answer/54654"
  - title: "Google Ads Developer Blog: Multi-factor authentication (April 2026)"
    url: "https://developers.google.com/ads/blog/posts/2026/04/multi-factor-authentication-requirement"
faq:
  - q: "Is Google Ads Editor free?"
    a: "Yes. It is Google's own program and costs nothing. Download it from Google's Editor page and not from a software portal."
  - q: "Does Google Ads Editor work on Linux, a Chromebook or an iPad?"
    a: "No. Google lists 64-bit Windows 10 or later and macOS 13 or later. On other devices, use the website, which has bulk edits and uploads too."
  - q: "How do I update Google Ads Editor?"
    a: "It checks for updates when it starts and tells you. You can move changes that are not posted yet to the new version."
  - q: "How do I copy a campaign in Google Ads Editor?"
    a: "Select the campaign, copy it with Ctrl+C and paste it with Ctrl+V, in the same account or in another one. On a Mac use Cmd. Then change the name, budget and locations before you post it as paused."
  - q: "Can I use Google Ads Editor and the website at the same time?"
    a: "Yes. Click Get recent changes before you start and again before you post, so that you work on the newest version."
  - q: "Why does Google Ads Editor ask for a second sign-in step?"
    a: "Since April 2026 Google requires 2-step verification for Google Ads Editor and other tools that use the account. If you have not set it up, you are asked to do it when you sign in."
draft: true
---

You want to add the same 40 negative keywords to 12 campaigns. On the website that is an afternoon of clicking. In Google Ads Editor it is a few minutes. You can also break 12 campaigns in the same few minutes, so this guide spends as much time on the safe routine as on the shortcuts.

## What is Google Ads Editor?

It is a program on your computer that holds a copy of your Google Ads account. You change the copy, even offline. When you are happy, you post the changes and they go live.

| Use the Editor for | Use the website for |
| --- | --- |
| Building many ad groups or ads | Looking at results each day |
| The same change in many campaigns | One small change |
| Find and replace in ad text or URLs | Tests and experiments |
| Copying a campaign to a new country | Billing and user access |
| Working offline or preparing a proposal | Setting up conversion tracking |

If you have one campaign with three ad groups, you do not need it yet. The website is enough.

## What is the safe routine?

![Five steps in order: get recent changes, edit, check changes, review, post](/images/guides/google-ads-editor-routine.svg)
*The same five steps, every time.*

1. **Get recent changes.** A colleague, or Google's automatic recommendations, may have changed something since yesterday.
2. **Edit.** Changes stay on your computer.
3. **Check changes.** Red means it cannot be posted. Yellow is a warning. Green has passed the check.
4. **Review.** Filter for changes that are not posted yet and count them. Did you mean to change 12 campaigns or 120?
5. **Post.** Then open the website and look at one of them.

Two habits that cost nothing: post new campaigns as **paused**, and export the account to a file before a big job (Account menu, Export). If something goes wrong, you still have the old values.

### The trap that eats your work

When you get recent changes, Editor asks which campaigns to download. If you have changes that are not posted in a campaign and you do **not** include it, those changes are lost. Editor shows a warning. Read it, because it looks like all the other windows you click away.

The same goes for a full download, which replaces the whole copy. Version 2.14 has a gentler option: it loads the full data in the background and lets you keep your own edits.

## What do the colours and signs mean?

| You see | It means |
| --- | --- |
| **Bold** text or purple | Changed by you, not posted yet |
| Green row | Just downloaded or imported |
| Red row | Your change and a downloaded one disagree |
| Red circle | Error. It will not post |
| Yellow circle | Warning. It can post, but read it |
| + / ∆ / − | New, changed, removed |
| Grey text | Paused or removed |

When a row is red, right-click and choose **Revert** to take the version from the server. Do nothing, and yours wins when you post.

<div class="widget" data-widget="quiz"><h3>Game: post or stop?</h3><p class="widget-sub">You are about to press Post. What do you do?</p><p class="game-score" aria-live="polite"></p><div class="quiz-q" data-correct="2"><p>The box says 480 changes. You remember changing 40 keywords.</p><ul><li>Post</li><li>Stop and filter for unposted changes</li></ul><p class="quiz-why">Something was changed that you did not mean to change. Find it before it is live.</p></div><div class="quiz-q" data-correct="1"><p>Three ads have a yellow circle. You read the notes and they are fine.</p><ul><li>Post</li><li>Stop</li></ul><p class="quiz-why">Yellow is a warning and does not block posting. You read it, which is what it is for.</p></div><div class="quiz-q" data-correct="2"><p>You last downloaded the account on Friday. It is Tuesday, and a colleague works in it too.</p><ul><li>Post</li><li>Get recent changes first</li></ul><p class="quiz-why">Without it you could overwrite the work of two days.</p></div><div class="quiz-q" data-correct="2"><p>A new campaign for Spain is ready. Its status is Enabled and it is Friday, 17:55.</p><ul><li>Post and go home</li><li>Set it to Paused, post, and check it on Monday</li></ul><p class="quiz-why">Nobody will be watching it over the weekend. Paused campaigns spend nothing.</p></div></div>

## Five jobs it does best

### 1. Add negative keywords to many campaigns

Open **Keywords and targeting**, then the negative keywords. Choose **Make multiple changes** and paste a list with the campaign in one column and the keyword in the next. Not sure what to block? The [guide to Search campaigns](/blog/google-search-campaigns/) shows how to find them.

### 2. Change a word in all ads

Select the ads, press Ctrl+H and replace "2026" with "2027". Look at the result before you post: some headlines may now be longer than 30 characters.

### 3. Copy a campaign to a new market

Copy, paste, rename. Then change these before anything else: location, language, budget, final URLs, currency in the text, and the status. The location is the one people forget, and then the Spanish ads run in the UK.

### 4. Add tracking to every link

Select the ads or campaigns and use the advanced URL changes to add the same text to each link. Build the pattern once with the [UTM builder](/tools/utm-builder/), so that all links are spelled the same way.

### 5. Build ad groups from a spreadsheet

Prepare a sheet with one item in each row, save it as CSV and import it. A small example:

```text
Campaign,Ad group,Keyword,Criterion type
UK Boots,Walking boots,walking boots,Phrase
UK Boots,Walking boots,waterproof walking boots,Phrase
UK Boots,Kids boots,kids walking boots,Exact
```

Three rules save trouble:

- **Each row is one thing:** a campaign, a keyword or an ad, not two of them.
- **Save as CSV or Unicode text.** Editor does not read Excel files.
- **Imported rows arrive as proposals.** Look through them, then keep or reject them.

If you are not sure what the columns are called, export a small campaign first and copy its header row.

## Which shortcuts are worth learning?

| What | Windows |
| --- | --- |
| Get recent changes, basic | Ctrl+T |
| Get recent changes, more data | Ctrl+Shift+T |
| Check changes | Ctrl+K |
| Post changes | Ctrl+P |
| Make multiple changes | Ctrl+Shift+B |
| Replace text | Ctrl+H |
| Pause the selected items | Ctrl+Shift+P |
| Undo | Ctrl+Z |

On a Mac, most use Cmd in place of Ctrl. Notice that Ctrl+P posts here and does not print.

Undo works on your computer, before you post. After that, you have to change things back, which is why the export is worth a minute.

## What is new in 2026?

**AI Max is now on in new Search campaigns.** In version 2.14, a new Search campaign made in Editor starts with AI Max, automatic text and final URL expansion switched on. That means Google may match more searches, write text and pick other pages from your site. This can be good, but it should be your decision. Check the setting each time, and read [what AI Max does](/blog/google-ads-ai-max/) first.

![New Search campaign in version 2.14: AI Max, automatic text and final URL expansion are switched on from the start](/images/guides/google-ads-editor-ai-max-default.svg)
*Three switches to check before you post a new Search campaign.*

Also new:

- **Downloads in the background** (2.14). You can go on working while the data loads.
- **Channel reports** (2.13). You can see how the channels performed without the website.
- **AI Max for Shopping** (2.13).
- **2-step verification.** Google began to require it in April 2026.
- **Labels for AI-made images and videos.** Some regions, including the EU and India, show them on the ad itself.

<!-- [OWNER] Optional: the biggest bulk job you did in Editor, how long it took, and a mistake it saved you from or caused. Delete this comment when filled. -->

<div class="widget" data-widget="sorter" data-a="Editor" data-b="Website"><h3>Game: Editor or website?</h3><p class="widget-sub">Pick the quicker and safer place.</p><p class="game-score" aria-live="polite"></p><ol class="sort-list"><li data-answer="a" data-why="One selection, one find and replace.">Change "Summer sale" to "Winter sale" in 90 ads</li><li data-answer="b" data-why="A single number. Opening Editor and syncing takes longer.">Raise one budget by 5</li><li data-answer="a" data-why="Copy, paste, then change location, language and links.">Copy the UK campaign to use it in Ireland</li><li data-answer="b" data-why="Results are easier to read online, and always current.">See how yesterday went</li><li data-answer="a" data-why="You can work on the copy offline and post later.">Write 30 ads on a train without internet</li><li data-answer="b" data-why="Payments and users are not part of Editor.">Add a new payment card</li></ol></div>

## Your first hour

<div class="widget" data-widget="checklist"><h3>Try it without risk</h3><p class="widget-sub">Nothing goes live in the first five steps.</p><ul class="checklist"><li><label><input type="checkbox"><span>Turn on 2-step verification for your Google account</span></label></li><li><label><input type="checkbox"><span>Install Editor from Google's page and add your account</span></label></li><li><label><input type="checkbox"><span>Download one campaign only</span></label></li><li><label><input type="checkbox"><span>Export it to a CSV file and look at the columns</span></label></li><li><label><input type="checkbox"><span>Change one ad, then press Ctrl+Z and see it go back</span></label></li><li><label><input type="checkbox"><span>Add one negative keyword, check it, review it and post it</span></label></li><li><label><input type="checkbox"><span>Find the change on the website</span></label></li></ul><div class="progress"><i></i></div><p class="progress-text" aria-live="polite"></p></div>

## Next step

Think of the last change you made more than ten times by hand. That is your first Editor job. If your campaigns still need a plan before they need speed, start with the [one-page Google Ads plan](/blog/how-to-plan-a-google-ads-campaign/).
