#!/usr/bin/env python3
"""Local originality and AI-pattern check for guides in src/content/blog.

Run after every guide is drafted:  python3 scripts/check-originality.py [slug ...]

Checks (all local, nothing is sent anywhere):
  1. AI-typical words and em dashes
  2. Sentence-length variety (very even length reads machine-written)
  3. 8-word sequences shared with other guides (repeated text)
  4. Invisible Unicode characters
Plus the quoted-phrase web search step in docs/PAGE-CHECKLIST.md (manual).
This is a heuristic. No AI detector is reliable, so do not treat a pass as proof.
"""
import re, sys, glob, itertools, statistics, collections
AI = ['delve','tapestry','landscape','navigate the','in today','it is important to note',"it's important to note",
      'crucial','pivotal','seamless','robust','leverage','unlock','game-changer','ever-evolving','in conclusion',
      'moreover','furthermore','comprehensive guide','dive into','at the end of the day','ultimately']
INVIS = '[​‌‍‎‏⁠﻿  ]'
def body(t):
    i = t.index('\n---\n', 4) + 5; b = t[i:]
    b = re.sub(r'<!--.*?-->', '', b, flags=re.S); b = re.sub(r'<[^>]+>', ' ', b)
    b = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', b); b = re.sub(r'[#*|`>_-]+', ' ', b)
    return re.sub(r'\s+', ' ', b).strip()
words = lambda t: re.findall(r"[a-z0-9']+", t.lower())
ngr = lambda w, n=8: {tuple(w[i:i+n]) for i in range(len(w)-n+1)}
files = {f.split('/')[-1][:-3]: f for f in sorted(glob.glob('src/content/blog/*.md')) if '_template' not in f}
want = sys.argv[1:] or list(files)
B = {k: body(open(f).read()) for k, f in files.items()}
G = {k: ngr(words(B[k])) for k in B}
bad = 0
for k in want:
    t = B[k]; s = [x for x in re.split(r'(?<=[.!?])\s+', t) if len(x.split()) > 3]
    L = [len(x.split()) for x in s]; sd = statistics.pstdev(L)
    hits = {a: t.lower().count(a) for a in AI if a in t.lower()}
    inv = len(re.findall(INVIS, open(files[k]).read()))
    shared = {o: len(G[k] & G[o]) for o in B if o != k and len(G[k] & G[o]) >= 40}
    flag = bool(hits or inv or t.count('—') or sd < 6 or shared)
    bad += flag
    print(f"{'CHECK' if flag else 'ok   '} {k}: words={len(words(t))} sent_sd={sd:.1f} ai_words={hits or 'none'} "
          f"em_dashes={t.count('—')} invisible={inv} heavy_overlap={shared or 'none'}")
print('\nOverlap of 40+ shared 8-grams means a lot of repeated text: trim or link instead.')
sys.exit(1 if bad else 0)
