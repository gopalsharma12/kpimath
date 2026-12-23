---
title: "LTV calculation: how to calculate customer lifetime value"
seoTitle: "LTV calculation: how to calculate LTV"
answer: "Customer lifetime value (LTV or CLV) is average purchase value times purchase frequency times average customer lifespan, which IBM gives as the basic formula. Multiply by gross margin to see the profit a customer is worth."
description: "How to do the LTV calculation: the basic formula, a worked example with gross margin, and the 1 ÷ churn shortcut for customer lifespan."
date: 2026-12-23
category: unit-economics
tool: customer-lifetime-value-calculator
tags: [ltv, clv, customer lifetime value, formula]
author: gopal
sources:
  - title: "IBM: What is customer lifetime value (CLV)?"
    url: "https://www.ibm.com/think/topics/customer-lifetime-value"
  - title: "Recurly: Churn rate"
    url: "https://recurly.com/glossary/churn-rate/"
faq:
  - q: "What is the LTV calculation?"
    a: "The basic formula multiplies average purchase value by purchase frequency to get customer value, then by average customer lifespan. IBM gives it this way. Multiplying by gross margin turns revenue into profit."
  - q: "Are LTV and CLV the same?"
    a: "Yes. LTV, lifetime value, and CLV, customer lifetime value, are two names for the same idea."
  - q: "How do I estimate customer lifespan?"
    a: "For subscriptions, a simple estimate is 1 divided by the churn rate. At 5% monthly churn the average lifespan is 1 ÷ 0.05 = 20 months. This assumes churn stays constant, so treat it as a rough guide."
  - q: "Should LTV use revenue or profit?"
    a: "Profit is safer, because revenue ignores what the product costs. Multiply by gross margin to get gross-profit LTV, which is the number to compare with acquisition cost."
  - q: "How do I use LTV?"
    a: "Compare it with what it costs to win a customer. See the LTV to CAC ratio guide for benchmarks and when the usual 3:1 guideline does not fit."
  - q: "Why is the 'ltv calculator' search confusing?"
    a: "Many people searching for an LTV calculator mean loan-to-value for mortgages and cars. This guide is about customer lifetime value in marketing."
draft: false
---

Customer lifetime value (LTV, also written CLV) is how much a customer is worth over the time they stay with you. IBM gives the basic formula: customer value, which is average purchase value times purchase frequency, multiplied by average customer lifespan.

<p class="formula">LTV = average purchase value × purchases per year × years as a customer</p>

To measure profit instead of revenue, multiply by gross margin.

<p class="formula">gross-profit LTV = LTV × gross margin</p>

## Worked example

Example numbers: customers spend 60 per order and order 4 times a year, so customer value is 240 a year. They stay for 3 years, so LTV is 240 × 3 = <strong>720</strong> in revenue. At a 50% gross margin, gross-profit LTV is <strong>360</strong>. Try your own numbers in the <a href="/tools/customer-lifetime-value-calculator/">customer lifetime value calculator</a>.

## Estimating lifespan from churn

If you do not know how long customers stay, a simple estimate for subscriptions is 1 divided by churn. Recurly defines churn rate as customers lost divided by customers at the start of the period.

<p class="formula">lifespan = 1 ÷ churn rate</p>

At 5% monthly churn, lifespan is 1 ÷ 0.05 = 20 months. This assumes churn stays constant, which is rarely exactly true, so use it as a rough guide.

### How I find average order value

To find the average order value, I divide total revenue by the number of orders. That gives the average amount a customer spends on one order. To look at one specific customer, I divide that customer's total purchase revenue by their number of purchases. I use these figures as the inputs to the LTV formula above.

## What to compare it with

LTV only means something next to the cost of winning a customer. Read [LTV to CAC ratio benchmarks](/blog/ltv-to-cac-ratio-benchmark/) next.
