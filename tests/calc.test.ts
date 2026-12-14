import test from 'node:test';
import assert from 'node:assert/strict';
import { roas, targetCheck } from '../src/lib/calc/roas.ts';
import { cac } from '../src/lib/calc/cac.ts';
import { clv } from '../src/lib/calc/clv.ts';
import { ctr, ctrTarget } from '../src/lib/calc/ctr.ts';
import { cpm, impressionsForBudget, cpcFromCpm } from '../src/lib/calc/cpm.ts';
import { cpc } from '../src/lib/calc/cpc.ts';
import { breakEven } from '../src/lib/calc/breakeven.ts';
import { buildUtmUrl, tidyValue } from '../src/lib/calc/utm.ts';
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
