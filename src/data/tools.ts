import type { CategoryId } from '../config';

/**
 * Registry of every tool. A tool appears on the site (tools index, home, related blocks)
 * only when `live: true`. Set it to true in the same commit that adds src/pages/tools/<slug>/index.astro.
 * Order and weeks follow the approved keyword map.
 */
export interface Tool {
  slug: string;
  name: string;
  keyword: string;
  summary: string;
  /** Short formula shown on the tool card. */
  formula: string;
  category: CategoryId;
  week: number;
  live: boolean;
}

/** Extra words people type for a tool, used only by the search box on /tools/. */
export const SEARCH_TERMS: Record<string, string> = {
  'customer-lifetime-value-calculator': 'ltv clv',
  'cac-calculator': 'customer acquisition cost',
  'roas-calculator': 'return on ad spend',
  'cpm-calculator': 'cost per mille',
  'ctr-calculator': 'click-through rate',
  'cpc-calculator': 'cost per click cpa acquisition',
  'utm-builder': 'campaign url tracking',
  'acos-to-roas-calculator': 'amazon tacos',
  'arpu-calculator': 'average revenue per user',
  'mrr-arr-calculator': 'saas subscription recurring revenue',
  'net-revenue-retention-calculator': 'ndr grr saas',
  'statistical-significance-calculator': 'p-value ab test split',
  'ab-test-sample-size-calculator': 'split test',
};

export const TOOLS: Tool[] = [
  { slug: 'roas-calculator', name: 'ROAS calculator', keyword: 'roas calculator', summary: 'Return on ad spend from revenue and spend, with a check against your target ROAS.', formula: 'revenue ÷ ad spend', category: 'ad-metrics', week: 4, live: true },
  { slug: 'cac-calculator', name: 'CAC calculator', keyword: 'cac calculator', summary: 'Customer acquisition cost from marketing and sales spend and new customers won.', formula: 'costs ÷ new customers', category: 'unit-economics', week: 4, live: true },
  { slug: 'customer-lifetime-value-calculator', name: 'Customer lifetime value (CLV) calculator', keyword: 'customer lifetime value calculator', summary: 'Lifetime value from order value, purchase frequency, margin and retention.', formula: 'order value × purchases × years', category: 'unit-economics', week: 4, live: true },
  { slug: 'cpm-calculator', name: 'CPM calculator', keyword: 'cpm calculator', summary: 'Cost per thousand impressions, or solve for budget or impressions.', formula: 'cost ÷ impressions × 1,000', category: 'ad-metrics', week: 5, live: true },
  { slug: 'ctr-calculator', name: 'CTR calculator', keyword: 'ctr calculator', summary: 'Click-through rate with platform benchmarks and the clicks you need for a target CTR.', formula: 'clicks ÷ impressions', category: 'ad-metrics', week: 5, live: true },
  { slug: 'statistical-significance-calculator', name: 'Statistical significance calculator (A/B test)', keyword: 'statistical significance calculator', summary: 'Check whether the difference between two variants is statistically significant.', formula: 'two-proportion z-test', category: 'experimentation', week: 6, live: true },
  { slug: 'ab-test-sample-size-calculator', name: 'A/B test sample size and duration calculator', keyword: 'ab test sample size calculator', summary: 'Visitors per variant and days needed to detect the lift you care about.', formula: 'baseline rate + minimum lift', category: 'experimentation', week: 6, live: true },
  { slug: 'utm-builder', name: 'UTM builder', keyword: 'utm builder', summary: 'Build single or bulk UTM links with a naming-convention check.', formula: 'source / medium / campaign', category: 'analytics', week: 7, live: true },
  { slug: 'break-even-roas-calculator', name: 'Break-even ROAS calculator', keyword: 'break even roas calculator', summary: 'The lowest ROAS at which ads stop losing money, from price, COGS and fees.', formula: '1 ÷ gross margin', category: 'ad-metrics', week: 7, live: true },
  { slug: 'marketing-budget-calculator', name: 'Marketing budget planner', keyword: 'marketing budget calculator', summary: 'Work backwards from a revenue goal to the marketing budget it needs.', formula: 'revenue goal → budget', category: 'planning', week: 8, live: true },
  { slug: 'email-marketing-roi-calculator', name: 'Email marketing ROI calculator', keyword: 'email marketing roi calculator', summary: 'Revenue and ROI of an email campaign or program from list size and rates.', formula: '(revenue − cost) ÷ cost', category: 'planning', week: 8, live: true },
  { slug: 'conversion-rate-calculator', name: 'Conversion rate and funnel calculator', keyword: 'conversion rate calculator', summary: 'Conversion rate for one step or a whole funnel, with the weakest stage flagged.', formula: 'conversions ÷ visitors', category: 'analytics', week: 9, live: true },
  { slug: 'cac-payback-period-calculator', name: 'CAC payback period calculator', keyword: 'cac payback period calculator', summary: 'Months until a new customer pays back what it cost to acquire them.', formula: 'CAC ÷ monthly gross profit', category: 'unit-economics', week: 9, live: true },
  { slug: 'churn-rate-calculator', name: 'Churn and retention rate calculator', keyword: 'churn rate calculator', summary: 'Customer churn and retention rates for any period.', formula: 'lost customers ÷ starting customers', category: 'unit-economics', week: 10, live: true },
  { slug: 'cpc-calculator', name: 'CPC calculator', keyword: 'cpc calculator', summary: 'Cost per click, plus cost per acquisition and conversion rate from spend, clicks and conversions.', formula: 'cost ÷ clicks', category: 'ad-metrics', week: 10, live: true },
  { slug: 'google-ads-budget-calculator', name: 'Google Ads budget calculator', keyword: 'google ads budget calculator', summary: 'Daily and monthly Google Ads budget from your conversion goal, conversion rate and CPC.', formula: 'conversions ÷ CR × CPC', category: 'planning', week: 11, live: true },
  { slug: 'marketing-roi-calculator', name: 'Marketing ROI calculator', keyword: 'marketing roi calculator', summary: 'Marketing ROI as a percentage from revenue, marketing cost and optional product costs.', formula: '(return − cost) ÷ cost', category: 'planning', week: 11, live: true },
  { slug: 'cost-per-lead-calculator', name: 'Cost per lead (CPL) calculator', keyword: 'cost per lead calculator', summary: 'Cost per lead, plus the cost of each customer from your lead-to-customer rate.', formula: 'spend ÷ leads', category: 'ad-metrics', week: 11, live: true },
  { slug: 'engagement-rate-calculator', name: 'Engagement rate calculator', keyword: 'engagement rate calculator', summary: 'Engagement rate by followers, reach and views for posts on any social network.', formula: 'engagements ÷ followers', category: 'analytics', week: 12, live: true },
  { slug: 'retention-rate-calculator', name: 'Customer retention rate calculator', keyword: 'retention rate calculator', summary: 'Customer retention rate from customers at the start, at the end and new customers.', formula: '(end − new) ÷ start', category: 'unit-economics', week: 12, live: true },
  { slug: 'acos-to-roas-calculator', name: 'ACOS to ROAS calculator', keyword: 'acos to roas calculator', summary: 'Convert ACOS to ROAS or ROAS to ACOS and check it against your margin.', formula: '100 ÷ ACOS%', category: 'ad-metrics', week: 12, live: true },
  { slug: 'mrr-arr-calculator', name: 'MRR and ARR calculator', keyword: 'mrr calculator', summary: 'Monthly and annual recurring revenue from accounts and revenue per account, with churn.', formula: 'accounts × ARPA', category: 'unit-economics', week: 13, live: true },
  { slug: 'break-even-point-calculator', name: 'Break-even point calculator', keyword: 'break even point calculator', summary: 'Break-even units and revenue from fixed costs, price and variable cost per unit.', formula: 'fixed ÷ (price − variable)', category: 'planning', week: 13, live: true },
  { slug: 'arpu-calculator', name: 'ARPU calculator', keyword: 'arpu calculator', summary: 'Average revenue per user, plus revenue per paying user and the share who pay.', formula: 'revenue ÷ users', category: 'unit-economics', week: 13, live: true },
  { slug: 'instagram-engagement-rate-calculator', name: 'Instagram engagement rate calculator', keyword: 'instagram engagement rate calculator', summary: 'Instagram engagement rate from likes, comments, saves and shares, by followers, reach and views, with 2026 benchmarks.', formula: 'engagements ÷ followers', category: 'analytics', week: 14, live: true },
  { slug: 'tiktok-engagement-rate-calculator', name: 'TikTok engagement rate calculator', keyword: 'tiktok engagement rate calculator', summary: 'TikTok engagement rate per video from likes, comments, shares, saves and views, with 2026 benchmarks.', formula: 'engagements ÷ views', category: 'analytics', week: 14, live: true },
  { slug: 'youtube-engagement-rate-calculator', name: 'YouTube engagement rate calculator', keyword: 'youtube engagement rate calculator', summary: 'YouTube engagement rate from likes, comments and views, with the 2026 average to compare against.', formula: '(likes + comments) ÷ views', category: 'analytics', week: 14, live: true },
  { slug: 'net-revenue-retention-calculator', name: 'Net revenue retention (NRR) calculator', keyword: 'net revenue retention calculator', summary: 'Net and gross revenue retention from starting MRR, expansion, contraction and churn.', formula: '(start + expansion − losses) ÷ start', category: 'unit-economics', week: 15, live: true },
];

export const liveTools = () => TOOLS.filter((t) => t.live);
export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug);
export const toolUrl = (slug: string) => `/tools/${slug}/`;
