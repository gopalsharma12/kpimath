#!/usr/bin/env python3
"""Build the keyword tracker spreadsheet from docs/keywords-used.csv.
Usage: python3 scripts/keywords-xlsx.py /mnt/project-files/keyword-map/kpimath-keywords-used.xlsx
The CSV is the source of truth: edit it, then rebuild the xlsx. Needs openpyxl."""
import csv, sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
out = sys.argv[1] if len(sys.argv) > 1 else 'kpimath-keywords-used.xlsx'
rows = list(csv.reader(open('docs/keywords-used.csv', encoding='utf-8')))
wb = Workbook(); wb.remove(wb.active)
def sheet(name, data, widths):
    ws = wb.create_sheet(name); ws.append(rows[0])
    for r in data: ws.append(r)
    for c in ws[1]:
        c.font = Font(bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor='2340FF')
    for i, w in enumerate(widths): ws.column_dimensions[chr(65+i)].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row: c.alignment = Alignment(wrap_text=True, vertical='top')
    ws.freeze_panes = 'A2'; ws.auto_filter.ref = ws.dimensions
W = [8, 34, 46, 34, 44, 22, 40, 40, 60, 12, 14]
sheet('Live', [r for r in rows[1:] if r[10] == 'Live'], W)
sheet('Not live yet', [r for r in rows[1:] if r[10] != 'Live'], W)
sheet('All', rows[1:], W)
wb.save(out); print('saved', out)
