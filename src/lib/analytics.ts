// Google Analytics 4 with Consent Mode v2 in "advanced" mode: gtag loads for everyone with all storage denied,
// so before consent Google receives only cookieless pings (no cookies set, no identifiers).
// Accept grants analytics_storage; Reject keeps it denied.
// With an empty GA_MEASUREMENT_ID (src/launch.mjs) this file does nothing and no banner is shown.
const KEY = 'kpimath:consent';
type Choice = 'granted' | 'denied';
type Win = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; kpiTrack?: (name: string, params?: Record<string, unknown>) => void };
const w = window as Win;

export function initAnalytics(id: string) {
  if (!id) return;

  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { (w.dataLayer as unknown[]).push(arguments); };
  // Consent Mode v2: everything denied by default, for every visitor.
  w.gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500,
  });

  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(s);
    w.gtag!('js', new Date());
    w.gtag!('config', id, { anonymize_ip: true });
  };

  const read = (): Choice | null => {
    try { const v = localStorage.getItem(KEY); return v === 'granted' || v === 'denied' ? v : null; } catch { return null; }
  };
  const apply = (c: Choice) => {
    try { localStorage.setItem(KEY, c); } catch { /* storage blocked: choice lasts for this page only */ }
    w.gtag!('consent', 'update', { analytics_storage: c }); // ads signals stay denied until ads are enabled
    if (c === 'denied' && loaded) {
      // Withdrawal: stop GA and clear its cookies.
      (w as unknown as Record<string, boolean>)[`ga-disable-${id}`] = true;
      document.cookie.split(';').map((c) => c.trim().split('=')[0]).filter((n) => n === '_ga' || n.startsWith('_ga_')).forEach((n) => {
        document.cookie = `${n}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, '')}`;
        document.cookie = `${n}=; Max-Age=0; path=/`;
      });
    }
  };

  w.kpiTrack = (name, params) => { w.gtag!('event', name, params ?? {}); };
  load(); // advanced mode: loads with storage denied until the visitor accepts

  const banner = document.getElementById('consent-banner');
  // Move focus only when the visitor opened the banner; on arrival it must not pull keyboard users away from the page.
  const show = (focus: boolean) => { if (banner) { banner.hidden = false; if (focus) (banner.querySelector('[data-consent="granted"]') as HTMLElement | null)?.focus(); } };
  const hide = () => { if (banner) banner.hidden = true; };
  banner?.querySelectorAll<HTMLButtonElement>('[data-consent]').forEach((b) =>
    b.addEventListener('click', () => { apply(b.dataset.consent as Choice); hide(); }),
  );
  document.querySelectorAll('[data-open-consent]').forEach((b) => b.addEventListener('click', () => show(true)));

  const saved = read();
  if (saved === 'granted') w.gtag('consent', 'update', { analytics_storage: 'granted' });
  else if (saved === null) show(false);
}
