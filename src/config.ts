export { LAUNCHED, ADS_ENABLED, GA_MEASUREMENT_ID } from './launch.mjs';

export const SITE = {
  name: 'kpimath.com',
  /** Name shown in bylines and author boxes. */
  byline: 'KPI Math',
  domain: 'kpimath.com',
  url: 'https://kpimath.com',
  tagline: 'Free calculators and plain-English guides for marketing metrics.',
  description:
    'Free browser-based calculators for ROAS, CAC, CLV, CPM, CTR and A/B tests, with guides that show the formula and a worked example.',
  email: 'gopal.sharmacse@gmail.com',
  locale: 'en',
};

export const AUTHORS = {
  gopal: {
    id: 'gopal',
    name: 'Gopal Sharma',
    role: 'Digital marketing manager',
    bio: 'Digital marketing manager working in paid and performance marketing and data analysis. Builds the calculators on kpimath.com and edits every guide.',
    // Set these when the owner supplies them.
    photo: '' as string, // e.g. '/images/gopal-sharma.jpg' (square, 320x320)
    linkedin: 'https://www.linkedin.com/in/gopal-sharma-marketing-specialist/' as string,
  },
} as const;

export type AuthorId = keyof typeof AUTHORS;

/** `intro` is the opening paragraph on the guide category page. Write one before the first guide in a category goes live. */
export const CATEGORIES = {
  'ad-metrics': { name: 'Ad metrics', description: 'ROAS, CPM, CPC, CTR and other paid media numbers.', intro: "These guides cover the numbers you see in an ad account: what an impression, a click and a sale cost, and how much revenue comes back. Start with a formula guide if you need the calculation, or a benchmark guide if you already have a number and want to know whether it is good." },
  'unit-economics': { name: 'Unit economics', description: 'CAC, CLV, payback and churn.', intro: "Unit economics asks whether one customer brings in more than they cost to win and serve. These guides explain lifetime value, churn and the LTV to CAC ratio, with the assumptions behind each formula, because small changes to churn or margin move the answer a lot." },
  experimentation: { name: 'Testing and experiments', description: 'A/B test significance, sample size and duration.', intro: '' },
  analytics: { name: 'Tracking and analytics', description: 'UTM tagging, funnels and conversion rates.', intro: "These guides are about counting properly: which steps people take before they buy, where they leave, and which campaign brought them. Start with the marketing funnel if you want the whole picture, then use the calculators to check your own steps." },
  planning: { name: 'Budgets and planning', description: 'Marketing budgets, email ROI and forecasting.', intro: "Use these guides before you spend. They show how many sales cover your fixed costs, what a realistic Google Ads budget looks like, and how to work back from a goal to a monthly figure." },
  'google-ads': { name: 'Google Ads', description: 'How Google Ads works, campaign types, bidding and measurement.', intro: "These guides follow Google's own help pages and link to them, so you can check each rule at its source. If you are new, start with how Google Ads works, then choose a campaign type, then set a budget." },
  'meta-ads': { name: 'Meta Ads', description: 'Facebook and Instagram ads: accounts, tracking, creative and cost.', intro: "These guides cover advertising on Facebook, Instagram and Meta's other apps. Set up the Pixel before you spend, learn where each setting lives in Ads Manager, and check what a sale can cost you before you judge any result." },
  'seo-aeo-geo': { name: 'SEO, AEO and GEO', description: 'Search and AI-answer visibility, explained and tested.', intro: "SEO is about ranking in search results. AEO and GEO are newer names for being quoted in direct answers and AI tools. The guide here separates what Google has confirmed from what is still opinion." },
  'platform-updates': { name: 'Platform updates', description: 'Major changes to Google Ads, Meta, Search and AI search, with what to do about each.', intro: "Ad platforms and search engines change their rules often. These guides cover only the changes that affect your campaigns or traffic, say what is confirmed by the platform itself and what is only reported by others, and show the date they were last checked." },
} as const;

export type CategoryId = keyof typeof CATEGORIES;

export const NAV = [
  { href: '/tools/', label: 'Tools' },
  { href: '/blog/', label: 'Guides' },
  { href: '/about/', label: 'About' },
];

export const FOOTER_LINKS = [
  { href: '/about/', label: 'About' },
  { href: '/editorial-policy/', label: 'Editorial policy' },
  { href: '/contact/', label: 'Contact' },
  { href: '/privacy-policy/', label: 'Privacy policy' },
  { href: '/terms/', label: 'Terms of use' },
  { href: '/disclaimer/', label: 'Disclaimer' },
  { href: '/rss.xml', label: 'RSS feed' },
];
