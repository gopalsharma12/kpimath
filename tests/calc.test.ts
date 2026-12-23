import test from 'node:test';
import assert from 'node:assert/strict';
import { roas, targetCheck, profitAfterAds, marginalRoas } from '../src/lib/calc/roas.ts';
import { cac } from '../src/lib/calc/cac.ts';
import { clv } from '../src/lib/calc/clv.ts';
import { ctr, ctrTarget, ctrRange } from '../src/lib/calc/ctr.ts';
import { cpm, impressionsForBudget, costFromCpm, cpcFromCpm } from '../src/lib/calc/cpm.ts';
import { cpc } from '../src/lib/calc/cpc.ts';
import { normCdf, normInv } from '../src/lib/calc/stats.ts';
import { abTest, sampleSize, splitPValue } from '../src/lib/calc/abtest.ts';
import { breakEven, profitAtRoas } from '../src/lib/calc/breakeven.ts';
import { compareTable, toCsv } from '../src/lib/calc/compare.ts';
import { buildUtmUrl, tidyValue } from '../src/lib/calc/utm.ts';
import { planBudget, fromAdBudget } from '../src/lib/calc/budget.ts';
import { emailRoi, breakEvenOrders, realEmailProfit } from '../src/lib/calc/email.ts';
import { funnel } from '../src/lib/calc/funnel.ts';
import { payback } from '../src/lib/calc/payback.ts';
import { churn } from '../src/lib/calc/churn.ts';
import { adsBudget, fromBudget, maxCpc } from '../src/lib/calc/adsbudget.ts';
import { marketingRoi } from '../src/lib/calc/mroi.ts';
import { cpl, maxCpl } from '../src/lib/calc/cpl.ts';
import { engagement, engagementsNeeded, ratePerPost } from '../src/lib/calc/engagement.ts';
import { retention } from '../src/lib/calc/retention.ts';
import { acosToRoas, roasToAcos, tacos } from '../src/lib/calc/acos.ts';
import { mrr } from '../src/lib/calc/mrr.ts';
import { breakEvenPoint } from '../src/lib/calc/breakeven-units.ts';
import { nrr, annualised, expansionNeeded } from '../src/lib/calc/nrr.ts';
import { arpu } from '../src/lib/calc/arpu.ts';
import { parseNumber } from '../src/lib/parse.ts';
import { formatMoney, formatNumber, currencySymbol } from '../src/lib/format.ts';

const close = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

test('ROAS: hand-calculated cases', () => {
  assert.equal(roas(12400, 3100), 4); // 12,400 / 3,100
  assert.equal(roas(5000, 5000), 1);
  assert.equal(roas(0, 100), 0);
  close(roas(750, 1000), 0.75);
});

test('ROAS: target check', () => {
  const t = targetCheck(12400, 3100, 5);
  assert.equal(t.revenueNeeded, 15500); // 3,100 x 5
  assert.equal(t.gap, -3100); // 12,400 - 15,500
  assert.equal(t.maxSpend, 2480); // 12,400 / 5
  const ok = targetCheck(12400, 3100, 3);
  assert.equal(ok.gap, 3100); // 12,400 - 9,300
});

test('CAC: hand-calculated cases', () => {
  const a = cac({ marketing: 18000, customers: 240 });
  assert.equal(a.cac, 75);
  assert.equal(a.total, 18000);
  const b = cac({ marketing: 18000, sales: 6000, other: 3000, customers: 90 });
  assert.equal(b.total, 27000);
  assert.equal(b.cac, 300);
  assert.equal(b.marketingOnlyCac, 200);
  close(b.shares.marketing, 66.6666666667, 1e-6);
  close(b.shares.sales, 22.2222222222, 1e-6);
  close(b.shares.other, 11.1111111111, 1e-6);
  const z = cac({ marketing: 0, customers: 10 });
  assert.equal(z.cac, 0);
  assert.equal(z.shares.marketing, 0);
});

test('CLV: hand-calculated cases', () => {
  const a = clv({ aov: 45, frequency: 3, lifespanYears: 4, marginPct: 50 })!;
  assert.equal(a.annualRevenue, 135);
  assert.equal(a.revenueClv, 540);
  assert.equal(a.profitClv, 270);
  const b = clv({ aov: 50, frequency: 4, annualChurnPct: 25, marginPct: 30 })!;
  assert.equal(b.lifespanYears, 4); // 100 / 25
  assert.equal(b.lifespanFromChurn, true);
  assert.equal(b.revenueClv, 800);
  close(b.profitClv!, 240);
  const c = clv({ aov: 120, frequency: 2.5, annualChurnPct: 20 })!;
  assert.equal(c.lifespanYears, 5);
  assert.equal(c.revenueClv, 1500);
  assert.equal(c.profitClv, null);
  // lifespan wins over churn when both are given
  assert.equal(clv({ aov: 10, frequency: 1, lifespanYears: 2, annualChurnPct: 50 })!.lifespanFromChurn, false);
  assert.equal(clv({ aov: 10, frequency: 1 }), null);
});

test('parseNumber: formats from around the world', () => {
  assert.equal(parseNumber(''), null);
  assert.equal(parseNumber('   '), null);
  assert.equal(parseNumber('12400'), 12400);
  assert.equal(parseNumber('12,400'), 12400);
  assert.equal(parseNumber('12,400.50'), 12400.5);
  assert.equal(parseNumber('1,24,000'), 124000); // Indian grouping
  assert.equal(parseNumber('1.234.567,89'), 1234567.89); // European
  assert.equal(parseNumber('1,5'), 1.5);
  assert.equal(parseNumber('0,5'), 0.5);
  assert.equal(parseNumber('4x'), 4);
  assert.equal(parseNumber('25%'), 25);
  assert.equal(parseNumber('$1,200'), 1200);
  assert.equal(parseNumber('₹ 1,200'), 1200);
  assert.equal(parseNumber('-5'), -5);
  assert.ok(Number.isNaN(parseNumber('abc')!));
  assert.ok(Number.isNaN(parseNumber('1e999')!));
  assert.ok(Number.isNaN(parseNumber('12-4')!));
});

test('format helpers', () => {
  assert.equal(formatMoney(1234.5, 'USD'), '$1,234.50');
  assert.equal(formatMoney(1234567.891, 'INR'), '₹12,34,567.89');
  assert.equal(formatMoney(1234.5, 'NONE'), '1,234.50');
  assert.equal(formatNumber(4, 2), '4.00');
  assert.equal(formatNumber(2.5, 2, false), '2.5');
  assert.equal(currencySymbol('INR'), '₹');
  assert.equal(currencySymbol('NONE'), '');
});

test('CTR: hand-calculated cases', () => {
  assert.equal(ctr(5, 100), 5); // Google Ads Help example
  assert.equal(ctr(640, 10000), 6.4);
  assert.equal(ctr(0, 500), 0);
  const t = ctrTarget(640, 10000, 8);
  assert.equal(t.clicksNeeded, 800);
  assert.equal(t.gap, -160);
  assert.equal(t.impressionsAtTarget, 8000); // 640 / 0.08
});

test('CPM: hand-calculated cases', () => {
  assert.equal(cpm(1200, 100000), 12); // 1,200 / 100,000 x 1,000
  assert.equal(cpm(50, 2000), 25);
  assert.equal(impressionsForBudget(1200, 12), 100000);
  close(cpcFromCpm(12, 2), 0.6); // 12 / (1000 x 0.02)
});

test('CPC and CPA: hand-calculated cases', () => {
  const a = cpc(1200, 2000, 80);
  assert.equal(a.cpc, 0.6);
  assert.equal(a.cpa, 15);
  assert.equal(a.conversionRatePct, 4);
  const b = cpc(500, 250);
  assert.equal(b.cpc, 2);
  assert.equal(b.cpa, null);
  assert.equal(b.conversionRatePct, null);
  const c = cpc(500, 250, 0);
  assert.equal(c.cpa, null);
  assert.equal(c.conversionRatePct, 0);
});

test('Normal distribution helpers', () => {
  close(normCdf(0), 0.5, 1e-7);
  close(normCdf(1.96), 0.9750021, 1e-6);
  close(normInv(0.975), 1.959964, 1e-5);
  close(normInv(0.8), 0.841621, 1e-5);
  close(normInv(0.995), 2.575829, 1e-5);
});

test('A/B significance: hand-calculated case', () => {
  // A 500/10,000 = 5.0%, B 580/10,000 = 5.8%; pooled 0.054, se 0.0031964, z 2.503
  const r = abTest({ visitorsA: 10000, conversionsA: 500, visitorsB: 10000, conversionsB: 580, confidencePct: 95 });
  close(r.rateA, 0.05); close(r.rateB, 0.058);
  close(r.relLift!, 0.16);
  close(r.z, 2.503, 1e-3);
  close(r.pValue, 0.0123, 5e-4);
  assert.equal(r.significant, true);
  close(r.ciLow, 0.0017, 1e-4); close(r.ciHigh, 0.0143, 1e-4);
  const n = abTest({ visitorsA: 1000, conversionsA: 50, visitorsB: 1000, conversionsB: 58, confidencePct: 95 });
  assert.equal(n.significant, false);
  assert.equal(abTest({ visitorsA: 100, conversionsA: 0, visitorsB: 100, conversionsB: 0, confidencePct: 95 }).pValue, 1);
});

test('A/B sample size: hand-calculated case', () => {
  // 5% baseline, +20% relative -> 6%; n = 2 x 7.8489 x 0.055 x 0.945 / 0.0001 = 8,159
  const r = sampleSize({ baselinePct: 5, relLiftPct: 20, confidencePct: 95, powerPct: 80, dailyVisitors: 1000 })!;
  close(r.targetPct, 6);
  assert.ok(Math.abs(r.perVariant - 8159) <= 1, String(r.perVariant));
  assert.equal(r.total, r.perVariant * 2);
  assert.equal(r.days, Math.ceil(r.total / 1000));
  assert.equal(sampleSize({ baselinePct: 60, relLiftPct: 80, confidencePct: 95, powerPct: 80 }), null);
});

test('Break-even ROAS: hand-calculated cases', () => {
  // AOV 80, COGS 40, other 8 -> profit 32, margin 40%, break-even ROAS 2.5, CPA 32
  const r = breakEven({ aov: 80, cogs: 40, other: 8, targetProfitPct: 10 })!;
  assert.equal(r.profitPerOrder, 32);
  close(r.marginPct, 40);
  close(r.breakEvenRoas, 2.5);
  assert.equal(r.breakEvenCpa, 32);
  close(r.targetRoas!, 1 / 0.3); // 3.333
  const t = breakEven({ aov: 100, cogs: 70, targetProfitPct: 35 })!;
  assert.equal(t.targetRoas, null);
  assert.equal(t.targetReachable, false);
  assert.equal(breakEven({ aov: 50, cogs: 50 }), null);
  assert.equal(breakEven({ aov: 50, cogs: 40, other: 15 }), null);
});

test('Break-even ROAS: percentage fees, refunds and profit at a given ROAS', () => {
  // 80 - 48 = 32; 3% fee = 2.40, 5% refunds = 4.00 -> 25.60, margin 32%, ROAS 3.125
  const r = breakEven({ aov: 80, cogs: 40, other: 8, feePct: 3, refundPct: 5 })!;
  close(r.feePerOrder, 2.4);
  close(r.refundPerOrder, 4);
  close(r.profitPerOrder, 25.6);
  close(r.breakEvenRoas, 3.125);
  // FAQ: 40% margin with 5% refunds -> 35% -> 2.857
  close(breakEven({ aov: 80, cogs: 40, other: 8, refundPct: 5 })!.breakEvenRoas, 1 / 0.35);
  assert.equal(breakEven({ aov: 80, cogs: 40, other: 8, feePct: 20, refundPct: 20 }), null);
  close(profitAtRoas(80, 32, 2.5), 0);
  close(profitAtRoas(80, 32, 2), -8);
  close(profitAtRoas(80, 32, 4), 12);
});

test('UTM builder', () => {
  assert.equal(tidyValue('  Summer Sale  '), 'summer-sale');
  const a = buildUtmUrl('https://example.com/shoes', { source: 'Newsletter', medium: 'Email', campaign: 'Summer Sale' });
  assert.equal(a.url, 'https://example.com/shoes?utm_source=newsletter&utm_medium=email&utm_campaign=summer-sale');
  const b = buildUtmUrl('https://example.com/p?ref=1&utm_source=old#top', { source: 'google', medium: 'cpc', campaign: 'brand', term: 'red shoes', content: 'ad-a', id: '123' });
  assert.equal(b.url, 'https://example.com/p?ref=1&utm_id=123&utm_source=google&utm_medium=cpc&utm_campaign=brand&utm_term=red-shoes&utm_content=ad-a#top');
  assert.ok(b.warnings.some((w) => w.includes('replaced')));
  const c = buildUtmUrl('https://example.com', { source: 'Google', medium: 'cpc', campaign: 'x y' }, false);
  assert.equal(c.url, 'https://example.com/?utm_source=Google&utm_medium=cpc&utm_campaign=x%20y');
  assert.equal(c.warnings.length, 2);
  assert.ok(buildUtmUrl('example.com', { source: 'a', medium: 'b', campaign: 'c' }).error);
  assert.ok(buildUtmUrl('https://example.com', { source: 'a', medium: '', campaign: '' }).error!.includes('utm_medium, utm_campaign'));
});

test('Marketing budget planner: hand-calculated case', () => {
  // goal 120,000 / AOV 80 = 1,500 orders; / 2.5% = 60,000 clicks; x 0.60 = 36,000
  const r = planBudget({ revenueGoal: 120000, aov: 80, convPct: 2.5, cpc: 0.6, months: 12 });
  close(r.orders, 1500);
  close(r.clicks, 60000);
  close(r.budget, 36000);
  close(r.budgetPctOfRevenue, 30);
  close(r.roas, 120000 / 36000);
  close(r.cpa, 24);
  close(r.perMonth!, 3000);
  assert.equal(planBudget({ revenueGoal: 1000, aov: 10, convPct: 5, cpc: 1 }).perMonth, null);
});

test('Email marketing ROI: hand-calculated case', () => {
  // 20,000 sent, 2.5% click = 500, 3% convert = 15 orders, x 60 = 900 revenue, cost 400
  const r = emailRoi({ sent: 20000, clickPct: 2.5, convPct: 3, aov: 60, cost: 400, marginPct: 50 });
  close(r.clicks, 500);
  close(r.orders, 15);
  close(r.revenue, 900);
  close(r.roiRevenuePct!, 125);
  close(r.grossProfit!, 450);
  close(r.roiProfitPct!, 12.5);
  close(r.revenuePerEmail, 0.045);
  close(r.costPerOrder!, 400 / 15);
  const z = emailRoi({ sent: 1000, clickPct: 0, convPct: 5, aov: 50, cost: 0 });
  assert.equal(z.roiRevenuePct, null);
  assert.equal(z.costPerOrder, null);
});

test('Funnel: hand-calculated case', () => {
  const r = funnel([10000, 2400, 900, 400]);
  close(r.overallPct, 4);
  close(r.steps[0].ratePct, 24);
  close(r.steps[1].ratePct, 37.5);
  close(r.steps[2].ratePct, 44.4444444, 1e-6);
  assert.equal(r.biggestDrop, 0);
  const two = funnel([1000, 50]);
  close(two.overallPct, 5);
  assert.equal(two.steps.length, 1);
});

test('CAC payback: hand-calculated cases', () => {
  const a = payback({ cac: 200, monthlyRevenue: 100, marginPct: 75 })!;
  close(a.monthlyProfit, 75);
  close(a.months, 200 / 75); // CFI example, 2.67 months
  assert.equal(a.monthsWithChurn, null);
  // CAC 600, 70/month profit, 3% churn: n = ln(1 - 600 x 0.03 / 70) / ln(0.97) = 9.76
  const b = payback({ cac: 600, monthlyRevenue: 100, marginPct: 70, churnPct: 3 })!;
  close(b.months, 600 / 70);
  close(b.monthsWithChurn!, Math.log(1 - 18 / 70) / Math.log(0.97), 1e-9);
  assert.ok(Math.abs(b.monthsWithChurn! - 9.76) < 0.01);
  close(b.lifetimeProfit!, 70 / 0.03);
  // never pays back: lifetime profit 70 / 0.2 = 350 < CAC 600
  assert.equal(payback({ cac: 600, monthlyRevenue: 100, marginPct: 70, churnPct: 20 })!.monthsWithChurn, Infinity);
  assert.equal(payback({ cac: 100, monthlyRevenue: 0, marginPct: 50 }), null);
});

test('Churn: hand-calculated cases', () => {
  const r = churn({ start: 1000, lost: 50, added: 80 });
  close(r.churnPct, 5);
  close(r.retentionPct, 95);
  assert.equal(r.end, 1030);
  close(r.lifetimePeriods!, 20);
  close(r.monthlyChurnPct, 5);
  close(r.annualChurnPct, (1 - Math.pow(0.95, 12)) * 100); // 45.96
  const q = churn({ start: 400, lost: 40, periodMonths: 3 });
  close(q.churnPct, 10);
  close(q.monthlyChurnPct, (1 - Math.pow(0.9, 1 / 3)) * 100, 1e-9);
  assert.equal(churn({ start: 100, lost: 0 }).lifetimePeriods, null);
});

test('Google Ads budget: hand-calculated cases', () => {
  const r = adsBudget(100, 3, 1.5, 80);
  close(r.clicks, 100 / 0.03); // 3,333.33
  close(r.monthly, 5000); // 3,333.33 x 1.50
  close(r.daily, 5000 / 30.4);
  close(r.cpa, 50);
  close(r.revenue!, 8000);
  close(r.roas!, 1.6);
  assert.equal(adsBudget(10, 2, 1).roas, null);
});

test('Marketing ROI: hand-calculated cases', () => {
  const a = marketingRoi(3000, 1000); // OWOX example: 1,000 spend, 3,000 back = 200%
  close(a.roiPct, 200);
  const b = marketingRoi(30000, 10000, 12000);
  assert.equal(b.net, 8000);
  close(b.roiPct, 80);
  close(marketingRoi(500, 1000).roiPct, -50);
});

test('Cost per lead: hand-calculated cases', () => {
  const r = cpl(4000, 200, 10);
  close(r.cpl, 20);
  close(r.customers!, 20);
  close(r.costPerCustomer!, 200);
  assert.equal(cpl(100, 10).costPerCustomer, null);
  assert.equal(cpl(100, 10, 0).costPerCustomer, null);
});

test('Engagement rate: hand-calculated cases', () => {
  const r = engagement(450, 12000, 9000, 15000);
  close(r.byFollowersPct, 3.75);
  close(r.byReachPct!, 5);
  close(r.byImpressionsPct!, 3);
  assert.equal(engagement(10, 100).byReachPct, null);
});

test('Retention rate: hand-calculated cases', () => {
  const r = retention(500, 520, 120)!; // CFI/Productive formula (E - N) / S
  close(r.retentionPct, 80);
  close(r.lostPct, 20);
  assert.equal(r.lost, 100);
  assert.equal(retention(500, 700, 100), null); // would retain more than the start
  assert.equal(retention(500, 50, 100), null);
});

test('ACOS and ROAS: hand-calculated cases', () => {
  close(acosToRoas(25), 4);
  close(acosToRoas(10), 10);
  close(roasToAcos(2), 50);
});

test('MRR and ARR: hand-calculated cases', () => {
  const r = mrr(250, 40, 4);
  close(r.mrr, 10000);
  close(r.arr, 120000);
  close(r.lostPerMonth!, 400);
  close(r.lifetimeMonths!, 25);
  close(r.lifetimeRevenue!, 1000);
  assert.equal(mrr(10, 5).lifetimeMonths, null);
});

test('Break-even point: hand-calculated cases', () => {
  const r = breakEvenPoint(6000, 50, 25)!; // Patriot example: 240 units
  close(r.units, 240);
  assert.equal(r.unitsRounded, 240);
  close(r.revenue, 12000);
  close(r.marginPct, 50);
  assert.equal(breakEvenPoint(6000, 50, 25, 2000)!.unitsRounded, 320);
  assert.equal(breakEvenPoint(1000, 10, 4)!.unitsRounded, 167); // 166.67 rounds up
  assert.equal(breakEvenPoint(1000, 10, 10), null);
});

test('ARPU: hand-calculated cases', () => {
  const r = arpu(48000, 12000, 3000);
  close(r.arpu, 4);
  close(r.arppu!, 16);
  close(r.payingSharePct!, 25);
  assert.equal(arpu(100, 10).arppu, null);
});

test('Net revenue retention: Gainsight worked example', () => {
  const r = nrr(500000, 75000, 20000, 30000);
  close(r.nrrPct, 105);
  close(r.grrPct, 90);
  assert.equal(r.endMrr, 525000);
  assert.equal(r.net, 25000);
  close(nrr(1000, 0, 0, 0).nrrPct, 100);
  close(nrr(1000, 0, 100, 150).nrrPct, 75);
});

test('Engagement by views: TikTok and YouTube worked examples', () => {
  close(engagement(800, 1, null, 20000).byImpressionsPct!, 4); // 800 / 20,000
  close(engagement(450, 12000, 9000, 15000).byFollowersPct, 3.75);
});

test('TACOS, fixed budget, highest CPC and highest CPL: hand-calculated cases', () => {
  close(tacos(3000, 40000), 7.5); // PPC Land example
  close(tacos(50, 500), 10);
  const b = fromBudget(2000, 3, 1.5); // 1,333.33 clicks, 40 conversions
  close(b.clicks, 4000 / 3);
  close(b.conversions, 40);
  close(b.daily, 2000 / 30.4);
  close(maxCpc(40, 3), 1.2);
  close(maxCpl(150, 10), 15);
});

test('ROAS extras: profit after ads and return on extra spend', () => {
  close(profitAfterAds(12400, 3100, 40), 1860); // 4,960 - 3,100
  close(profitAfterAds(300, 100, 20), -40);
  close(marginalRoas(12400, 3100, 9200, 2000)!, 3200 / 1100);
  assert.equal(marginalRoas(12400, 3100, 9200, 3100), null);
});

test('CTR range: 95% Wilson interval', () => {
  const at = (c: number, n: number) => { const r = ctrRange(c, n); return [r.low.toFixed(2), r.high.toFixed(2)]; };
  assert.deepEqual(at(5, 100), ['2.15', '11.18']);
  assert.deepEqual(at(50, 1000), ['3.81', '6.53']);
  assert.equal(ctrRange(0, 100).low, 0);
  close(ctrRange(100, 100).high, 100);
});

test('Two ads: 6.4% vs 7.2% is significant at 10,000 impressions, not at 500', () => {
  const run = (n: number, a: number, b: number) => abTest({ visitorsA: n, conversionsA: a, visitorsB: n, conversionsB: b, confidencePct: 95 }).significant;
  assert.equal(run(10000, 640, 720), true);
  assert.equal(run(500, 32, 36), false);
});

test('Marketing budget: what a fixed budget brings in', () => {
  const r = fromAdBudget(24000, 80, 2.5, 0.6); // 40,000 clicks, 1,000 orders
  close(r.orders, 1000, 1e-6);
  close(r.revenue, 80000, 1e-6);
});

test('NRR extras: yearly rate and expansion needed', () => {
  close(annualised(99, 1), 88.63848717161292, 1e-6);
  close(annualised(105, 12), 105);
  close(annualised(90, 6), 81);
  close(expansionNeeded(500000, 20000, 30000, 110), 100000, 1e-6);
  assert.equal(expansionNeeded(1000, 0, 0, 90), 0);
});

test('Email extras: break-even orders and stricter profit', () => {
  close(breakEvenOrders(400, 60, 50), 400 / 30);
  close(breakEvenOrders(400, 100), 4);
  const s = realEmailProfit({ grossProfit: 450, cost: 400, sent: 20000, anywayPct: 20, unsubPct: 0.1, subscriberValue: 2 });
  close(s.extraProfit, 360);
  close(s.listLoss, 40);
  close(s.net, -80);
  close(s.roiPct, -20);
});

test('Engagement extras: average per post and engagements needed', () => {
  close(ratePerPost(450, 12000), 3.75);
  close(ratePerPost(1800, 12000, 6), 2.5); // 1,800 / 6 = 300 per post; 300 / 12,000
  assert.equal(engagementsNeeded(12000, 5), 600);
  assert.equal(engagementsNeeded(20000, 6), 1200);
  assert.equal(engagementsNeeded(1001, 0.3), 4); // 3.003 rounds up
});

test('Number display: small costs keep their decimals, no negative zero, true minus sign', () => {
  assert.equal(formatMoney(0.012, 'USD'), '$0.012');
  assert.equal(formatMoney(0.6, 'USD'), '$0.60');
  assert.equal(formatMoney(1234.5, 'USD'), '$1,234.50');
  assert.equal(formatMoney(-12, 'USD'), '\u2212$12.00');
  assert.equal(formatMoney(0.045, 'NONE'), '0.045');
  assert.equal(formatNumber(-0, 1), '0.0');
  assert.equal(formatNumber(-0.001, 2), '0.00');
  assert.equal(formatNumber(-220, 2), '\u2212220.00');
});

test('CPM solves for cost, and the three forms agree', () => {
  assert.equal(costFromCpm(12, 250000), 3000);
  assert.equal(impressionsForBudget(600, 12), 50000);
  close(cpm(costFromCpm(7.5, 80000), 80000), 7.5);
});

test('Visitor split check (chi-square, 1 df)', () => {
  close(splitPValue(10000, 10000), 1, 1e-6);
  close(splitPValue(5100, 4900), 0.0455, 1e-4); // chi-square 4.0
  assert.ok(splitPValue(10000, 9000) < 0.0005);
});

test('Sample size with more versions uses a stricter confidence level', () => {
  const base = { baselinePct: 5, relLiftPct: 20, powerPct: 80 };
  const two = sampleSize({ ...base, confidencePct: 95 })!;
  const three = sampleSize({ ...base, confidencePct: 95, versions: 3 })!;
  assert.equal(two.total, two.perVariant * 2);
  assert.equal(three.perVariant, sampleSize({ ...base, confidencePct: 97.5 })!.perVariant);
  assert.equal(three.total, three.perVariant * 3);
});

test('Scenario table lines up rows and the CSV is safe', () => {
  const a = { label: 'ROAS', headline: '4.00×', inputs: [{ label: 'Spend', value: '1,000' }], rows: [{ label: 'Profit', value: '−$5' }] };
  const b = { label: 'ROAS', headline: '3.00×', inputs: [{ label: 'Spend', value: '=2' }], rows: [{ label: 'Extra', value: 'a "b"' }] };
  const t = compareTable([{ name: 'S1', snap: a }, { name: 'S2', snap: b }]);
  assert.deepEqual(t, [['Result', 'S1', 'S2'], ['ROAS', '4.00×', '3.00×'], ['Spend (entered)', '1,000', '=2'], ['Profit', '−$5', '–'], ['Extra', '–', 'a "b"']]);
  assert.match(toCsv(t), /"'=2"/);
  assert.match(toCsv(t), /"a ""b"""/);
});
