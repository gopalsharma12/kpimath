---
title: "Churn rate formula: how to calculate customer churn"
seoTitle: "Churn rate formula with a worked example"
answer: "Churn rate is the number of customers lost in a period divided by the customers at the start of the period, times 100. Recurly's example: 200 lost from a starting 9,000 subscribers is a churn rate of 2.22%."
description: "The churn rate formula with Recurly's worked example, the difference between customer and revenue churn, and what to use as the starting count."
date: 2026-12-23
category: unit-economics
tool: churn-rate-calculator
tags: [churn, churn rate, formula, retention]
author: gopal
sources:
  - title: "Recurly: Churn rate"
    url: "https://recurly.com/glossary/churn-rate/"
faq:
  - q: "What is the churn rate formula?"
    a: "Churn rate equals customers lost divided by customers at the start of the period, times 100. Recurly's example is 200 lost from 9,000 starting subscribers, a 2.22% churn rate."
  - q: "Why use the starting count and not the ending count?"
    a: "New subscribers have not had a full chance to churn, so the starting count is the fair base. Recurly's example ignores the 1,000 new subscribers gained during the month."
  - q: "What is the difference between customer churn and revenue churn?"
    a: "Customer churn counts how many customers left. Revenue churn measures recurring revenue lost relative to starting MRR. They can differ if the customers who leave are on higher-value plans."
  - q: "How is churn related to retention?"
    a: "Retention and churn add up to 100% for the same group of customers. If churn is 2.22%, retention is 97.78%."
  - q: "What period should I use?"
    a: "Churn is usually measured monthly or annually. Keep the same period when you compare, since yearly churn is always larger than monthly churn."
  - q: "How do I turn churn into customer lifetime?"
    a: "A simple estimate is 1 divided by churn. At 2% monthly churn the average customer stays about 50 months. It assumes churn stays constant, so use it as a rough guide."
draft: false
---

Churn rate is the share of customers you lose in a period. Recurly defines it as the share of subscribers who cancel or fail to renew in a given period, usually measured monthly or annually.

<p class="formula">churn rate = customers lost ÷ customers at the start × 100</p>

## Worked example

Recurly's example: a business starts the month with 9,000 subscribers, gains 1,000 during the month, and loses 200. Churn is 200 ÷ 9,000 = <strong>2.22%</strong>. The base is the starting count, not the count after new signups, because new subscribers have not had a full chance to churn. Try your own numbers in the <a href="/tools/churn-rate-calculator/">churn rate calculator</a>.

## Customer churn and revenue churn

Customer churn counts customers. Revenue churn compares the recurring revenue lost with the MRR at the start.

<p class="formula">revenue churn = revenue lost to churn ÷ starting MRR × 100</p>

The two can diverge: a business can lose few customers and still have high revenue churn if those customers were on higher-value plans. Recurly recommends calculating both.

## Churn and retention

For the same group, churn plus retention equals 100%. A 2.22% churn rate means a retention rate of 97.78%. To work from customers at the end of the period, use the <a href="/tools/retention-rate-calculator/">retention rate calculator</a>.

<!-- [OWNER] Add a real churn number from your own product or a client, and what you changed to reduce it. -->

To turn churn into value, see the [LTV calculation guide](/blog/ltv-calculation/).
