export interface Snapshot { label: string; headline: string; rows: { label: string; value: string }[]; inputs: { label: string; value: string }[] }

/** Rows for the comparison table: main result, then what was entered, then the other results. A dash marks a missing value. */
export function compareTable(saved: { name: string; snap: Snapshot }[]): string[][] {
  const labels = (pick: (s: Snapshot) => { label: string }[]) => [...new Set(saved.flatMap((s) => pick(s.snap).map((r) => r.label)))];
  const line = (label: string, pick: (s: Snapshot) => { label: string; value: string }[]) =>
    [label, ...saved.map((s) => pick(s.snap).find((r) => r.label === label)?.value ?? '–')];
  const main = (s: Snapshot) => [{ label: s.label, value: s.headline }];
  return [
    ['Result', ...saved.map((s) => s.name)],
    ...labels(main).map((l) => line(l, main)),
    ...labels((s) => s.inputs).map((l) => [`${l} (entered)`, ...line(l, (s) => s.inputs).slice(1)]),
    ...labels((s) => s.rows).map((l) => line(l, (s) => s.rows)),
  ];
}

/** Quote every cell, and stop spreadsheets from running a typed value such as "=1+1" as a formula. */
export function toCsv(table: string[][]): string {
  const safe = (v: string) => `"${(/^[=+@\t]|^-(?![\d.])/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
  return table.map((r) => r.map(safe).join(',')).join('\r\n');
}
