import { parseNumber } from './parse';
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
export interface View { label: string; headline: string; rows: Row[]; note?: string; copy: string }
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

function savedCurrency(): string {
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
  let copyText = '';
  let copyTimer: number | undefined;

  const initial = savedCurrency();
  if ([...select.options].some((o) => o.value === initial)) select.value = initial;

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
  }

  function updateAffixes() {
    const sym = currencySymbol(select.value);
    document.querySelectorAll<HTMLElement>('[data-money-affix]').forEach((el) => {
      el.textContent = sym;
      el.hidden = sym === '';
    });
  }

  function update() {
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
    note.textContent = out.note ?? '';
    note.hidden = !out.note;
    empty.hidden = true;
    body.hidden = false;
    copyText = out.copy;
    if (!used) { used = true; track('calculator_use'); }
  }

  function list(items: string[]): string {
    if (items.length === 1) return items[0];
    return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
  }

  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => { e.preventDefault(); update(); });
  select.addEventListener('change', () => {
    try { localStorage.setItem(STORE_KEY, select.value); } catch { /* storage blocked: ignore */ }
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

  copyBtn.addEventListener('click', async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      track('copy_result');
      copyBtn.textContent = 'Copied';
    } catch {
      copyBtn.textContent = 'Copy failed. Select the text instead.';
    }
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => (copyBtn.textContent = 'Copy result'), 2000);
  });

  update();
}
