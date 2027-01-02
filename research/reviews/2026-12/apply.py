"""Apply the editor's decisions on the review of December 2026 to the two published texts.

Reads odyssey.json, zacher.json (the checked records) and decisions.txt (the text copied from decisions.html).
Changes the site data (src/_data/scholia/odyssey-10.json, src/_data/texts/zacher-1.json) and the working files behind
them (research/texts/zacher-epitome/translation/book1.json, glossary.json, the introduction in page.py).
Every replacement must be found exactly once; otherwise nothing is written.
extra.json holds the replacements written after the decision (Z23: past tense in the English narrative of chs. 4–14).
The script starts from the data of versions 0.3 and 0.2 (commit d4e08dc); do not run it twice on the same files.
Usage: python -I apply.py [--dry]
"""
import json, re, sys
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8', newline='\n')
H = Path(__file__).resolve().parent
ROOT = H.parents[2]
DRY = '--dry' in sys.argv
load = lambda p: json.loads(Path(p).read_text(encoding='utf-8'))
REC = {x['id']: x for f in ('odyssey', 'zacher') for x in load(H / f'{f}.json')['records']}
dec = (H / 'decisions.txt').read_text(encoding='utf-8')
CH = {m[1]: m[2].strip() for m in re.finditer(r'^([KZT]\d+): (.*)$', dec, re.M)}
m = re.search(r'^Бесспорные правки: внести все(?:, кроме (.*))?$', dec, re.M)
NO = set(re.split(r',\s*', m[1])) if m and m[1] else set()
EXTRA = load(H / 'extra.json') if (H / 'extra.json').exists() else {}

accepted, other = [], []
for i, x in REC.items():
    if x['verdict'] == 'reject':
        if CH.get(i) != 'рекомендация': other.append(i)
        continue
    if x['clear']:
        (other if i in NO else accepted).append(i)
    elif CH.get(i) == 'рекомендация': accepted.append(i)
    else: other.append(i)
print('accepted', len(accepted), '| not as recommended:', {i: CH.get(i, 'снято') for i in other})

ody_p, zac_p = ROOT / 'src/_data/scholia/odyssey-10.json', ROOT / 'src/_data/texts/zacher-1.json'
book_p, glo_p, page_p = (ROOT / 'research/texts/zacher-epitome' / n for n in ('translation/book1.json', 'glossary.json', 'page.py'))
src_p = ROOT / 'research/texts/zacher-epitome/source/book1.la.json'
ody, zac, book = load(ody_p), load(zac_p), load(book_p)
glo, page = glo_p.read_text(encoding='utf-8'), page_p.read_text(encoding='utf-8')
lat = src_p.read_text(encoding='utf-8')
errors, skipped, changed = [], [], {}


def swap(obj, key, r, i, soft=False):
    s = obj[key]
    n = s.count(r['old'])
    if n == 1:
        obj[key] = s.replace(r['old'], r['new'])
        changed.setdefault(i, []).append(r['label'])
    elif n == 0 and (soft or r['new'] in s):
        skipped.append((i, r['label'], r['old'][:40]))
    else:
        errors.append((i, r['label'], n, r['old'][:60]))


def odyssey(r, i):
    s = next(x for x in ody['scholia'] if x['id'] == r['unit'].split('.')[0]) if r['unit'].startswith('s') else None
    if s is None:                                   # a line of Homer
        for v in ody['homer']:
            if v['line'] == r['unit']:
                return swap(v, r['lang'], r, i)
        return errors.append((i, 'verse not found', r['unit']))
    if r['where'].startswith('note '):
        return swap(next(n for n in s['notes'] if n['id'] == r['where'].split()[1]), r['lang'], r, i)
    if r['where'] == 'apparatus':
        for k, line in enumerate(s['apparatus']):
            if r['old'] in line:
                s['apparatus'][k] = line.replace(r['old'], r['new']); changed.setdefault(i, []).append(r['label']); return
        return errors.append((i, 'apparatus line not found', r['old'][:60]))
    part = s['parts'][int(r['unit'].split('.')[1]) - 1]
    if r['where'] == 'sigla':
        part['sigla'] = r['new']; changed.setdefault(i, []).append(r['label']); return
    swap(part, {'label': 'label', 'original': 'grc'}.get(r['where'], r['lang']), r, i)


def zacher(r, i, soft):
    global glo, page, lat
    w, u = r['where'], r['unit']
    if w == 'original':
        box = {'l': lat}; swap(box, 'l', r, i); lat = box['l']
    if w == 'glossary':
        box = {'g': glo}; swap(box, 'g', r, i, soft); glo = box['g']; return
    if w == 'subtitle':
        return swap(zac, 'subtitle', r, i)
    if w == 'introduction':
        swap(zac, 'intro_' + r['lang'], r, i)
        box = {'p': page}; swap(box, 'p', r, i); page = box['p']; return
    for data in (zac, book):
        c = next(x for x in data['chapters'] if str(x['chapter']) == u[2:])
        if w.startswith('note '):
            n = next(k for k in c['notes'] if str(k['n']) == re.search(r'\d+', w)[0])
            swap(n, 'source' if w.endswith('source') else r['lang'], r, i, soft)
        elif w == 'parallels':
            if 'parallels' not in c: continue
            for k, p in enumerate(c['parallels']):
                if r['old'] in p: c['parallels'][k] = p.replace(r['old'], r['new']); changed.setdefault(i, []).append(r['label'])
        else:
            swap(c, 'latin' if w == 'original' else r['lang'], r, i)


order = sorted(accepted, key=lambda i: i == 'Z09')     # the rule about names comes last: other corrections rewrite some of the same words
for i in order:
    x = REC[i]
    for r in x['replacements']:
        odyssey(r, i) if i[0] == 'K' else zacher(r, i, i == 'Z09')
    if x.get('source_add'):
        n = next(k for s in ody['scholia'] for k in s['notes'] if k['id'] == x['source_add']['note'])
        n['source'] = n['source'].rstrip('. ') + ' ; ' + x['source_add']['text']
for i, rs in EXTRA.items():
    for r in rs:
        r.setdefault('label', r['unit'] + ' ' + r['where'])
        odyssey(r, i) if i[0] == 'K' else zacher(r, i, False)

print('changed', len(changed), 'records; skipped:', skipped)
print('errors:', errors)
if errors: sys.exit(1)
json.loads(glo)
if DRY:
    out = H / 'dry'; out.mkdir(exist_ok=True)
    for n, d in (('odyssey-10.json', ody), ('zacher-1.json', zac), ('book1.json', book)):
        (out / n).write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding='utf-8', newline='\n')
    (out / 'book1.la.json').write_text(lat, encoding='utf-8', newline='\n'); (out / 'glossary.json').write_text(glo, encoding='utf-8', newline='\n'); (out / 'page.py').write_text(page, encoding='utf-8', newline='\n')
else:
    for p, d in ((ody_p, ody), (zac_p, zac), (book_p, book)):
        p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
    src_p.write_text(lat, encoding='utf-8', newline='\n'); glo_p.write_text(glo, encoding='utf-8', newline='\n'); page_p.write_text(page, encoding='utf-8', newline='\n')
