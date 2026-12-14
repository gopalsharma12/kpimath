// Launched 14 Dec 2026. While true: pages are indexable, sitemap-index.xml is built,
// robots.txt lists it, and llms.txt has real content. Set to false to put the whole
// site back to noindex (and remove the sitemap).
export const LAUNCHED = true;

// Flip to true once AdSense approves the site and ad units exist. While false,
// ad slots render nothing (no empty gaps on the page).
export const ADS_ENABLED = false;

// GA4 Measurement ID, e.g. 'G-XXXXXXXXXX'. Empty = analytics code and the consent banner are not rendered at all.
export const GA_MEASUREMENT_ID = 'G-NVED7ZGKCS';
