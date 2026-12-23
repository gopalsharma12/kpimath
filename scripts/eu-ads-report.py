"""Rebuilds the data file and charts for /blog/online-advertising-statistics-europe/ from Eurostat's API.
Run: python3 scripts/eu-ads-report.py   (prints the tables used in the guide)
Run it and `npm run og` before setting the guide to draft: false.
Source: Eurostat, datasets isoc_cismt and isoc_cismtn2. Reuse is allowed when the source is acknowledged.
"""
import csv, itertools, json, os, urllib.request
from decimal import Decimal, ROUND_HALF_UP

API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/'
EU27 = 'BE BG CZ DK DE EE IE EL ES FR HR IT CY LV LT LU HU MT NL AT PL PT RO SI SK FI SE'.split()
BREAK = {'FR'}  # Eurostat marks a break in the French series in 2023, so its change over time is not comparable.
BLUE, SOFT, INK, MUTED, RULE = '#2340ff', '#8a97b8', '#0d1330', '#4a5273', '#d9deee'

def get(dataset, **q):
    url = API + dataset + '?format=JSON&lang=EN&' + '&'.join(f'{k}={v}' for k, v in q.items())
    d = json.load(urllib.request.urlopen(url, timeout=60))
    cats = [sorted(d['dimension'][i]['category']['index'], key=d['dimension'][i]['category']['index'].get) for i in d['id']]
    out = {}
    for n, key in enumerate(itertools.product(*cats)):
        if str(n) in d['value']:
            out[frozenset(zip(d['id'], key))] = d['value'][str(n)]
    names = d['dimension']['geo']['category']['label']
    def pick(**k):
        hits = [v for key, v in out.items() if set(k.items()) <= key]
        assert len(hits) <= 1, k
        return hits[0] if hits else None
    return pick, names

ads, names = get('isoc_cismt', indic_is='E_ADS', unit='PC_ENT')
target, _ = get('isoc_cismt', time='2024', size_emp='GE10', unit='PC_ENT_ADS')
sector, _ = get('isoc_cismtn2', time='2024', indic_is='E_ADS', unit='PC_ENT', geo='EU27_2020')

rows = []
for g in ['EU27_2020'] + EU27:
    if ads(geo=g, time='2024', size_emp='GE10') is None: continue
    r = {'country': 'EU (27 countries)' if g == 'EU27_2020' else names[g], 'code': g}
    for y in ('2014', '2018', '2023', '2024'): r[f'all_10plus_{y}'] = ads(geo=g, time=y, size_emp='GE10')
    for s, n in (('10-49', 'small_10_49'), ('50-249', 'medium_50_249'), ('GE250', 'large_250plus')): r[f'{n}_2024'] = ads(geo=g, time='2024', size_emp=s)
    for i, n in (('E_ADS_KW', 'contextual'), ('E_ADS_LOC', 'location'), ('E_ADS_TRK', 'behavioural'), ('E_ADS_OTH', 'other')): r[f'{n}_pct_of_advertisers_2024'] = target(geo=g, indic_is=i)
    rows.append(r)
os.makedirs('public/data', exist_ok=True)
with open('public/data/eu-online-advertising-eurostat.csv', 'w', newline='') as f:
    w = csv.DictWriter(f, rows[0].keys(), lineterminator='\n'); w.writeheader(); w.writerows(rows)

def svg(name, title, desc, h, body):
    font = "'Schibsted Grotesk', Inter, 'Helvetica Neue', Arial, sans-serif"
    open(f'public/images/guides/{name}.svg', 'w').write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 {h}" width="640" height="{h}" role="img" aria-labelledby="t d" font-family="{font}" font-size="20" fill="{INK}">'
        f'<title id="t">{title}</title><desc id="d">{desc}</desc><rect width="640" height="{h}" fill="#fff"/>{body}</svg>\n')

def head(lines, sub):
    return ''.join(f'<text x="20" y="{38 + i * 31}" font-size="25" font-weight="700">{l}</text>' for i, l in enumerate(lines)) + f'<text x="20" y="{38 + len(lines) * 31}" font-size="17" fill="{MUTED}">{sub}</text>'

def bars(name, lines, sub, data, hot, x0, source='Source: Eurostat, 2024 survey. Chart: kpimath.com'):
    y, b, scale = 38 + len(lines) * 31 + 24, '', (640 - x0 - 80) / max(v for _, v in data)
    for label, v in data:
        on = label == hot
        b += f'<text x="{x0 - 12}" y="{y + 19}" text-anchor="end" font-size="18"{" font-weight=\"700\"" if on else ""}>{label}</text>'
        wd = v * scale
        b += f'<path d="M{x0} {y + 2}h{wd - 4:.1f}a4 4 0 0 1 4 4v12a4 4 0 0 1 -4 4h-{wd - 4:.1f}z" fill="{INK if on else BLUE}"/>'
        b += f'<text x="{x0 + wd + 9:.1f}" y="{y + 19}" font-size="18"{" font-weight=\"700\"" if on else ""}>{v:.1f}%</text>'
        y += 31
    b += f'<text x="20" y="{y + 24}" font-size="15" fill="{MUTED}">{source}</text>'
    svg(name, ' '.join(lines), '; '.join(f'{l} {v:.1f}%' for l, v in data), y + 42, head(lines, sub) + b)

by = sorted(rows, key=lambda r: -r['all_10plus_2024'])
bars('eu-online-ads-by-country', ['Malta leads. The other 18 countries', 'sit between 23% and 50%'], 'Businesses with 10+ people that pay for online ads', [('EU' if r['code'] == 'EU27_2020' else r['country'], r['all_10plus_2024']) for r in by], 'EU', 135)

SECTORS = [('N79', 'Travel agencies'), ('I55', 'Hotels and lodging'), ('G45', 'Vehicle sales and repair'), ('J', 'IT, media and telecoms'), ('I', 'Hotels and food service'), ('G47', 'Retail'), ('G46', 'Wholesale'), ('L', 'Real estate'), ('M', 'Professional services'), ('C', 'Manufacturing'), ('F', 'Construction'), ('H', 'Transport and storage')]
sec = sorted([(n, sector(nace_r2=c)) for c, n in SECTORS if c != 'I'] + [('All sectors', sector(nace_r2='C10-S951_X_K'))], key=lambda x: -x[1])
bars('eu-online-ads-by-sector', ['Travel agencies advertise online most,', 'transport firms least'], 'EU businesses with 10+ people that pay for online ads', sec, 'All sectors', 275)

ch = sorted([(('EU' if r['code'] == 'EU27_2020' else r['country']), r['all_10plus_2014'], r['all_10plus_2024']) for r in rows if r['all_10plus_2014'] and r['code'] not in BREAK], key=lambda x: x[1] - x[2])
x0, y = 135, 170
X = lambda v: x0 + v * (560 - x0) / 65
b = f'<circle cx="28" cy="128" r="7" fill="#fff" stroke="{SOFT}" stroke-width="3"/><text x="42" y="134" font-size="17">2014</text><circle cx="108" cy="128" r="8" fill="{BLUE}"/><text x="122" y="134" font-size="17">2024</text><text x="620" y="134" font-size="17" text-anchor="end" fill="{MUTED}">Change, points</text>'
for v in (0, 20, 40, 60): b += f'<line x1="{X(v)}" x2="{X(v)}" y1="150" y2="{y + 31 * len(ch) - 8}" stroke="{RULE}"/><text x="{X(v)}" y="{y + 31 * len(ch) + 12}" font-size="15" text-anchor="middle" fill="{MUTED}">{v}%</text>'
for label, a, z in ch:
    w = ' font-weight="700"' if label == 'EU' else ''
    b += f'<text x="{x0 - 12}" y="{y + 6}" text-anchor="end" font-size="18"{w}>{label}</text><line x1="{X(a):.1f}" x2="{X(z):.1f}" y1="{y}" y2="{y}" stroke="{SOFT}" stroke-width="2"/><circle cx="{X(a):.1f}" cy="{y}" r="6" fill="#fff" stroke="{SOFT}" stroke-width="3"/><circle cx="{X(z):.1f}" cy="{y}" r="7" fill="{BLUE}" stroke="#fff" stroke-width="2"/>'
    b += f'<text x="620" y="{y + 6}" text-anchor="end" font-size="18"{w}>{"+" if z > a else "−"}{abs(z - a):.1f}</text>'
    y += 31
b += f'<text x="20" y="{y + 42}" font-size="15" fill="{MUTED}">Source: Eurostat. France left out (break in series). Chart: kpimath.com</text>'
svg('eu-online-ads-change', 'Online advertising grew in most countries but fell in three', '; '.join(f'{l} {a:.1f}% to {z:.1f}%' for l, a, z in ch), y + 58, head(['Online advertising grew in most', 'countries but fell in three'], 'Businesses with 10+ people that pay for online ads') + b)

f1 = lambda v: 'n/a' if v is None else f"{Decimal(str(v)).quantize(Decimal('0.1'), ROUND_HALF_UP)}%"
for r in by: print(f"| {r['country']} | {f1(r['all_10plus_2014'])} | {f1(r['all_10plus_2024'])} | {f1(r['small_10_49_2024'])} | {f1(r['large_250plus_2024'])} | {f1(r['behavioural_pct_of_advertisers_2024'])} |")
