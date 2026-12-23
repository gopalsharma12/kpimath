import { parseNumber } from './parse';
import { copyToClipboard } from './clipboard';
import { mountCompare } from './compare';
import { formatMoney, formatNumber, currencySymbol } from './format';

export interface FieldSpec {
  id: string;
  label: string;
  optional?: boolean;
  /** value must be >= min */
  min?: number;
  /** value must be > minExclusive */
  minExclusive?: number;
  /** value must be <= max */
  max?: number;
}
export type Values = Record<string, number | null>;
export interface Row { label: string; value: string }
/** One bar in the small comparison chart above the result rows, for example "Your ROAS" against "Target". */
export interface Bar { label: string; value: number; text: string }
export interface View { label: string; headline: string; rows: Row[]; note?: string; copy: string; bars?: Bar[] }
export interface Fmt {
  money(n: number): string;
  num(n: number, digits?: number, fixed?: boolean): string;
}
export interface Options {
  fields: FieldSpec[];
  /** Return a View, or {message} to show a hint instead of a result. */
  compute(v: Values, fmt: Fmt): View | { message: string } | null;
}

const STORE_KEY = 'kpimath:currency';
type Track = { kpiTrack?: (n: string, p?: Record<string, unknown>) => void };
const track = (n: string, p?: Record<string, unknown>) => (window as unknown as Track).kpiTrack?.(n, { tool: location.pathname.split('/')[2], ...p });
let used = false;
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/** Shown inside another website: save nothing on the visitor's device, and point shared links at the full page. */
const embedded = location.pathname.startsWith('/embed/');

function savedCurrency(): string {
  if (embedded) return 'USD';
  try { return localStorage.getItem(STORE_KEY) || 'USD'; } catch { return 'USD'; }
}

export function mountCalculator(opts: Options) {
  const select = $<HTMLSelectElement>('currency');
  const form = $<HTMLFormElement>('calc');
  const panel = $<HTMLElement>('result');
  const empty = $<HTMLElement>('result-empty');
  const body = $<HTMLElement>('result-body');
  const label = $<HTMLElement>('result-label');
  const headline = $<HTMLElement>('result-headline');
  const rowsEl = $<HTMLElement>('result-rows');
  const note = $<HTMLElement>('result-note');
  const copyBtn = $<HTMLButtonElement>('copy-result');
  const bars = $<HTMLElement>('result-bars');
  const status = $<HTMLElement>('result-status');
  const peek = $<HTMLButtonElement>('result-peek');
  let copyText = '';
  let current: View | null = null;

  const initial = savedCurrency();
  if ([...select.options].some((o) => o.value === initial)) select.value = initial;

  // Shared numbers travel in the URL fragment (#aov=80&...), which browsers never send to a server.
  // It is removed from the address straight away, before analytics loads and reads the page URL.
  if (location.hash.includes('=')) {
    const shared = new URLSearchParams(location.hash.slice(1));
    history.replaceState(null, '', location.pathname + location.search);
    for (const f of opts.fields) $<HTMLInputElement>(f.id).value = (shared.get(f.id) ?? '').slice(0, 20);
    const cur = shared.get('currency');
    if (cur && [...select.options].some((o) => o.value === cur)) select.value = cur;
  }

  const fmt = (): Fmt => ({
    money: (n) => formatMoney(n, select.value),
    num: (n, d = 2, fixed = true) => formatNumber(n, d, fixed),
  });

  const inputOf = (id: string) => $<HTMLInputElement>(id);

  function setError(id: string, msg: string | null) {
    const input = inputOf(id);
    const err = $<HTMLElement>(`${id}-err`);
    if (msg) {
      err.textContent = msg;
      err.hidden = false;
      input.setAttribute('aria-invalid', 'true');
      input.closest('details')?.setAttribute('open', '');
    } else {
      err.hidden = true;
      err.textContent = '';
      input.removeAttribute('aria-invalid');
    }
  }

  function showEmpty(text: string) {
    panel.dataset.state = 'empty';
    empty.textContent = text;
    empty.hidden = false;
    body.hidden = true;
    copyText = '';
    current = null;
    peek.hidden = true;
    announce('');
  }

  // Screen readers hear one short sentence once typing pauses, not the whole panel on every key press.
  let statusTimer: number | undefined;
  function announce(text: string) {
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => (status.textContent = text), 900);
  }

  function showBars(list: Bar[] = []) {
    const max = Math.max(...list.map((b) => b.value));
    const show = list.length > 1 && max > 0;
    bars.hidden = !show;
    bars.replaceChildren(...(show ? list : []).map((b) => {
      const li = document.createElement('li');
      const name = document.createElement('span');
      name.textContent = b.label;
      const value = document.createElement('strong');
      value.textContent = b.text;
      const track = document.createElement('i');
      track.style.setProperty('--w', `${Math.max(0, (b.value / max) * 100)}%`);
      li.append(name, value, track);
      return li;
    }));
  }

  function updateAffixes() {
    const sym = currencySymbol(select.value);
    document.querySelectorAll<HTMLElement>('[data-money-affix]').forEach((el) => {
      el.textContent = sym;
      el.hidden = sym === '';
    });
  }

  let errorTimer: number | undefined;
  function update(settled = false) {
    window.clearTimeout(errorTimer);
    updateAffixes();
    const values: Values = {};
    let hasError = false;
    const missing: string[] = [];

    for (const f of opts.fields) {
      const raw = inputOf(f.id).value;
      const n = parseNumber(raw);
      let msg: string | null = null;
      if (n === null) {
        values[f.id] = null;
        if (!f.optional) missing.push(f.label.toLowerCase());
      } else if (Number.isNaN(n)) {
        msg = 'Enter a number, for example 1,250.50.';
        values[f.id] = null;
      } else {
        values[f.id] = n;
        if (f.min !== undefined && n < f.min) msg = f.min === 0 ? 'Enter 0 or more.' : `Enter ${f.min} or more.`;
        else if (f.minExclusive !== undefined && n <= f.minExclusive) msg = `Enter a number greater than ${f.minExclusive}.`;
        else if (f.max !== undefined && n > f.max) msg = `Enter ${f.max} or less.`;
      }
      // Half-typed numbers ("9" on the way to "95") are not mistakes yet: wait for a pause or for the visitor to leave the field.
      if (msg && !settled && document.activeElement === inputOf(f.id) && !inputOf(f.id).hasAttribute('aria-invalid')) {
        errorTimer = window.setTimeout(() => update(true), 900);
        return;
      }
      setError(f.id, msg);
      if (msg) hasError = true;
    }

    if (hasError) return showEmpty('Fix the highlighted field to see your result.');
    if (missing.length) return showEmpty(`Enter ${list(missing)} to see your result.`);

    const out = opts.compute(values, fmt());
    if (!out) return showEmpty('Enter your numbers above to see the result.');
    if ('message' in out) return showEmpty(out.message);

    panel.dataset.state = 'ready';
    label.textContent = out.label;
    headline.textContent = out.headline;
    rowsEl.replaceChildren(
      ...out.rows.flatMap((r) => {
        const dt = document.createElement('dt');
        dt.textContent = r.label;
        const dd = document.createElement('dd');
        dd.textContent = r.value;
        return [dt, dd];
      }),
    );
    showBars(out.bars);
    note.textContent = out.note ?? '';
    note.hidden = !out.note;
    empty.hidden = true;
    body.hidden = false;
    copyText = out.copy;
    current = out;
    peek.hidden = false;
    peek.querySelector('strong')!.textContent = out.headline;
    peek.querySelector('span')!.textContent = out.label;
    announce(`${out.label}: ${out.headline}`);
    if (!used) { used = true; track('calculator_use'); }
  }

  function list(items: string[]): string {
    if (items.length === 1) return items[0];
    return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
  }

  form.addEventListener('input', () => update());
  form.addEventListener('change', () => update(true));
  form.addEventListener('submit', (e) => { e.preventDefault(); update(true); });
  select.addEventListener('change', () => {
    if (!embedded) try { localStorage.setItem(STORE_KEY, select.value); } catch { /* storage blocked: ignore */ }
    update();
  });

  $('use-example').addEventListener('click', () => {
    track('use_example');
    for (const f of opts.fields) inputOf(f.id).value = inputOf(f.id).dataset.example ?? '';
    update();
  });
  $('reset').addEventListener('click', () => {
    for (const f of opts.fields) inputOf(f.id).value = '';
    update();
    inputOf(opts.fields[0].id).focus();
  });

  function wireCopy(btn: HTMLButtonElement, getText: () => string, event: string) {
    const idle = btn.textContent;
    let timer: number | undefined;
    btn.addEventListener('click', async () => {
      const text = getText();
      if (!text) return;
      const ok = await copyToClipboard(text);
      if (ok) track(event);
      btn.textContent = ok ? 'Copied' : 'Copy failed. Select the text instead.';
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (btn.textContent = idle), 2000);
    });
  }
  wireCopy(copyBtn, () => copyText, 'copy_result');

  const linkBtn = document.getElementById('copy-link') as HTMLButtonElement | null;
  if (linkBtn) {
    wireCopy(linkBtn, () => {
      const p = new URLSearchParams();
      for (const f of opts.fields) if (inputOf(f.id).value.trim()) p.set(f.id, inputOf(f.id).value.trim());
      p.set('currency', select.value);
      return `${location.origin}${location.pathname.replace('/embed/', '/tools/')}#${p}`;
    }, 'copy_link');
  }

  // Phones: while the form fills the screen, a small bar keeps the answer in view. Tapping it goes to the full result.
  new IntersectionObserver(([e]) => { peek.dataset.off = String(e.isIntersecting || e.boundingClientRect.top < 0); }, { rootMargin: '0px 0px -72px 0px' }).observe(panel);
  peek.addEventListener('click', () => {
    panel.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    panel.focus({ preventScroll: true });
  });

  mountCompare({
    snapshot: () => current && {
      headline: current.headline,
      label: current.label,
      rows: current.rows,
      inputs: opts.fields.filter((f) => inputOf(f.id).value.trim()).map((f) => ({ label: f.label, value: inputOf(f.id).value.trim() })),
    },
    track,
  });

  // Open the optional section when it already holds numbers (shared link, or the browser restored the form).
  for (const f of opts.fields) if (inputOf(f.id).value) inputOf(f.id).closest('details')?.setAttribute('open', '');

  update();
}
