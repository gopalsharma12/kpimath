/**
 * "Add to comparison" under a calculator result: keeps up to four results side by side in a table, with a CSV download.
 * Everything stays in the page. It is not stored or sent, and it is gone after a reload.
 */
import { compareTable, toCsv, type Snapshot } from './calc/compare';

const MAX = 4;
interface Options {
  snapshot(): Snapshot | null;
  track(event: string): void;
}

export function mountCompare({ snapshot, track }: Options) {
  const add = document.getElementById('add-compare') as HTMLButtonElement;
  const box = document.getElementById('compare') as HTMLElement;
  const table = document.getElementById('compare-table') as HTMLTableElement;
  const status = document.getElementById('compare-status') as HTMLElement;
  const saved: { name: string; snap: Snapshot }[] = [];
  let next = 1;

  const cell = (tag: 'th' | 'td', text: string, scope?: string) => {
    const el = document.createElement(tag);
    el.textContent = text;
    if (scope) el.setAttribute('scope', scope);
    return el;
  };

  function render() {
    box.hidden = saved.length === 0;
    if (!saved.length) return table.replaceChildren();
    const [head, ...rows] = compareTable(saved);
    const thead = document.createElement('thead');
    const top = document.createElement('tr');
    top.append(cell('th', head[0], 'col'), ...saved.map((s) => {
      const th = cell('th', s.name, 'col');
      const x = document.createElement('button');
      x.type = 'button';
      x.textContent = 'Remove';
      x.setAttribute('aria-label', `Remove ${s.name}`);
      x.addEventListener('click', () => {
        saved.splice(saved.indexOf(s), 1);
        render();
        status.textContent = `${s.name} removed.`;
        (saved.length ? table.querySelector('button') : add)?.focus();
      });
      th.append(x);
      return th;
    }));
    thead.append(top);
    const tbody = document.createElement('tbody');
    for (const [i, r] of rows.entries()) {
      const tr = document.createElement('tr');
      if (i === 0) tr.className = 'main';
      tr.append(cell('th', r[0], 'row'), ...r.slice(1).map((v) => cell('td', v)));
      tbody.append(tr);
    }
    table.replaceChildren(thead, tbody);
  }

  add.addEventListener('click', () => {
    const snap = snapshot();
    if (!snap) return;
    const same = saved.find((s) => JSON.stringify(s.snap) === JSON.stringify(snap));
    if (same) status.textContent = `This result is already in the table as ${same.name}. Change a number, then add it again.`;
    else if (saved.length >= MAX) status.textContent = `You can compare up to ${MAX} results. Remove one to add another.`;
    else {
      const name = `Scenario ${next++}`;
      saved.push({ name, snap });
      track('add_compare');
      status.textContent = saved.length === 1 ? `${name} added. Change a number above and add it again to compare.` : `${name} added.`;
    }
    render();
  });

  document.getElementById('compare-csv')!.addEventListener('click', () => {
    // The byte order mark makes Excel read currency symbols correctly.
    const url = URL.createObjectURL(new Blob(['\uFEFF', toCsv(compareTable(saved))], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${location.pathname.split('/')[2]}-comparison.csv`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    track('download_csv');
  });

  document.getElementById('compare-clear')!.addEventListener('click', () => {
    saved.length = 0;
    next = 1;
    render();
    add.focus();
  });
}
