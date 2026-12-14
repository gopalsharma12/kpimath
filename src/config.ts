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

export const CATEGORIES = {
  'ad-metrics': { name: 'Ad metrics', description: 'ROAS, CPM, CPC, CTR and other paid media numbers.' },
  'unit-economics': { name: 'Unit economics', description: 'CAC, CLV, payback and churn.' },
  experimentation: { name: 'Testing and experiments', description: 'A/B test significance, sample size and duration.' },
  analytics: { name: 'Tracking and analytics', description: 'UTM tagging, funnels and conversion rates.' },
  planning: { name: 'Budgets and planning', description: 'Marketing budgets, email ROI and forecasting.' },
  'google-ads': { name: 'Google Ads', description: 'How Google Ads works, campaign types, bidding and measurement.' },
  'seo-aeo-geo': { name: 'SEO, AEO and GEO', description: 'Search and AI-answer visibility, explained and tested.' },
} as const;

export type CategoryId = keyof typeof CATEGORIES;

export const NAV = [
  { href: '/tools/', label: 'Tools' },
  { href: '/blog/', label: 'Guides' },
  { href: '/about/', label: 'About' },
];

export const FOOTER_LINKS = [
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
  { href: '/privacy-policy/', label: 'Privacy policy' },
  { href: '/terms/', label: 'Terms of use' },
  { href: '/disclaimer/', label: 'Disclaimer' },
  { href: '/rss.xml', label: 'RSS feed' },
];
