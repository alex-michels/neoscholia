"""Second step after apply.py: version data of the two texts reviewed in December 2026.

Zacher Epitome, Book I -> 0.4; scholia on Odyssey 10.1–4 -> 0.3.
Adds the untranslated scholion Q 443.22–25 (K02), the review logs, the process and AI texts, the version
histories, and writes the readable reports zacher.md and odyssey.md. Run once, right after apply.py:
  python -I publish.py
"""
import html, json, re, subprocess, sys
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8')
H = Path(__file__).resolve().parent
ROOT = H.parents[2]
DATE, AT = '02.01.2027', '2027-01-02T'
GH = 'https://github.com/alex-michels/neoscholia/blob/main/research/'
REV = GH + 'reviews/2026-12/'
load = lambda p: json.loads(Path(p).read_text(encoding='utf-8'))
def save(p, d): Path(p).write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
def once(s, a, b):
    assert s.count(a) == 1, (s.count(a), a[:80])
    return s.replace(a, b)
esc = lambda s: html.escape(s, quote=False)

zac_p, ody_p, njk_p = ROOT / 'src/_data/texts/zacher-1.json', ROOT / 'src/_data/scholia/odyssey-10.json', ROOT / 'src/odyssey-10.njk'
zac, ody = load(zac_p), load(ody_p)
assert zac['versions'][0]['version'] == '0.3' and ody['version'] == '0.2', 'already published'
old = json.loads(subprocess.run(['git', '-C', str(ROOT), 'show', 'd4e08dc:src/_data/texts/zacher-1.json'], capture_output=True, check=True).stdout)
Z, K = load(H / 'zacher.json'), load(H / 'odyssey.json')

VERDICT = {'accept': 'принято', 'accept_modified': 'принято с изменением', 'editor': 'принято решением редактора', 'reject': 'отклонено'}
WEIGHT = {'serious': 'существенное', 'small': 'малое'}
REJECT_AT = {'Z20': ['13'], 'Z38': ['47'], 'Z48': ['10'], 'K04': ['s1']}
EXTRA = load(H / 'extra.json')


def places(x):
    """chapters (Zacher) or scholia (Odyssey) that the record concerns"""
    if REJECT_AT.get(x['id']): return REJECT_AT[x['id']]
    out = []
    for r in x['replacements'] + EXTRA.get(x['id'], []):
        u = r['unit']
        u = u[2:] if u.startswith('ch') else 's' + u.split('.')[1] if u.startswith('10.') else u.split('.')[0]
        if u not in out and u not in ('introduction', 'glossary', 'subtitle'): out.append(u)
    return out


title = lambda x: re.sub(r'^Гл\. \d+(?: и \d+)?[:,] |^Схоли[яи] [\d и]+(?=, )', lambda m: m[0] if m[0].startswith('Схол') else '', x['short'])


def entries(recs, found, who2):
    """two log entries: what the reviewers found, how it was settled"""
    a, b = [], []
    for n, x in enumerate(recs, 1):
        a.append(f"<b>{n}.</b> {WEIGHT[x['weight']]} · {esc(title(x))} · {', '.join(found[x['id']])}. {esc(x['what_ru'])}")
        b.append(f"<b>{n}.</b> <i>{VERDICT[x['verdict']]}</i>. {esc(x['against_ru'] if x['verdict'] == 'reject' else x['for_ru'])}")
    return '<br>'.join(a) or 'Замечаний нет.', '<br>'.join(b)


BOTH = 'GPT-6.3 Astra · OpenAI; Claude Opus 5.6 · Anthropic'
JUDGE = 'Claude Opus 5.6, агенты-проверщики; спорные пункты — Александр Михельс'

# ---------- Zacher ----------
recs = [x for x in Z['records'] if x['id'][0] == 'Z' and x['id'] != 'Z09']
t01 = next(x for x in Z['records'] if x['id'] == 'T01')
z09 = next(x for x in Z['records'] if x['id'] == 'Z09')
for c in zac['chapters']:
    n = str(c['chapter'])
    mine = [x for x in recs if n in places(x)]
    a, b = entries(mine, Z['found'], JUDGE)
    if n in places(z09): a = (a if mine else '') + ('<br>' if mine else '') + 'В схолиях написание имён и названий приведено к единому виду (нашла Claude Opus 5.6).'
    new = [{'role': 'Две рецензии, версия 0.4', 'who': BOTH, 'text': a}]
    if b: new.append({'role': 'Решения, версия 0.4', 'who': JUDGE, 'text': b})
    if n == '10': new.append({'role': 'Сверка по изображениям, версия 0.4', 'who': 'Claude Opus 5.6', 'text': esc(t01['what_ru'] + ' ' + t01['for_ru'])})
    i = next(k for k, e in enumerate(c['log']) if e['role'] == 'Редактор')
    c['log'][i:i] = new

nums = lambda f: ', '.join(str(x) for x in f)
ru_ch = [c['chapter'] for c, o in zip(zac['chapters'], old['chapters']) if c['ru'] != o['ru']]
en_ch = [c['chapter'] for c, o in zip(zac['chapters'], old['chapters']) if c['en'] != o['en'] and not any(r['unit'] == f"ch{c['chapter']}" for r in EXTRA['Z23'])]
notes = [n['n'] for c, o in zip(zac['chapters'], old['chapters']) for n, m in zip(c['notes'], o['notes']) if n['ru'] != m['ru']]
settled = [x for x in Z['records'] if x['id'][0] == 'Z']
acc, rej, cards = sum(x['verdict'] != 'reject' for x in settled), sum(x['verdict'] == 'reject' for x in settled), sum(not x['clear'] for x in settled)
assert (len(settled), acc, rej, cards) == (72, 69, 3, 35)

p = zac['process']
p['text'] = once(p['text'], '<p>Перевод прошёл проверку моделями двух семейств, Claude (Anthropic) и GPT (OpenAI). Следующая ступень — проверка редактором.</p>',
 f'''<p>В декабре 2026 г. версию 0.3 независимо отрецензировали две новые модели — GPT-6.3 Astra (OpenAI) и Claude Opus 5.6 (Anthropic): 37 и 57 замечаний, после слияния 72 пункта, 20 из них нашли обе. Агенты Claude Opus 5.6 проверили каждый пункт по изданиям, словарям и статьям, не зная, чьё это замечание. {acc} пунктов приняты, {rej} отклонены; {cards} пунктов, где есть выбор, решил редактор. Самое существенное: в гл. 23 Дарий требует дани «за землю и воду»; <i lang="la">boni consulere</i> в гл. 39 и 46 значит не «принять благосклонно», а «поступить хорошо, благоразумно»; согласие Олимпиады в гл. 24, видимо, стояло уже в рукописи Валерия. В английском переводе повествование теперь везде в прошедшем времени. Все пункты с доводами и источниками — в <a href="{REV}zacher.md">отчёте</a>.</p>
<p>Тогда же латинский текст расшифрован заново по изображениям всех 38 страниц, без оглядки на наш, и сличён с ним пословно. Нашлись две ошибки транскрипции: в гл. 4 у Цахера «aëreo», а не «aereo», в гл. 10 — «ipse», а не «ipso». В двух местах мы отступаем от печатного текста: в гл. 6 исправлена опечатка «collacaveris» (читаем «collocaveris»), в гл. 4 добавлена закрывающая кавычка после «audebit».</p>
<p>Перевод прошёл проверку моделями двух семейств, Claude (Anthropic) и GPT (OpenAI). Спорные места решены редактором; целиком перевод он ещё не вычитал. Это следующая ступень.</p>''')
p['stats'][2] = {'value': '136', 'label': 'замечаний рецензентов: 42 при подготовке версии 0.1, 22 — версии 0.2, 72 — версии 0.4'}
p['stats'][3] = {'value': str(60 + acc), 'label': f'принято, 2 — частично, {2 + rej} отклонено'}
assert 60 + acc + 2 + 2 + rej == 136
p['open'][1] = 'Гл. 13, схолия 24: армянская версия прочитана моделью по изображению страницы издания 1842 г. и сопоставлена с греческой ретроверсией Р. Раабе (1896), который тоже видит здесь Лаомедонта. С переводом A. M. Wolohojian (1969) она ещё не сверена.'
p['open'][3] = once(p['open'][3], 'по печати Маи', 'по изданию Мая')
p['open'].insert(1, 'Гл. 46: для «boni consulas» греческой параллели не найдено. Перевод «будь же благоразумен» опирается на словоупотребление самой эпитомы (II 1) и Валерия.')
zac['stats'].update({'issues': 136, 'issues_v04': 72, 'accepted': 60 + acc, 'rejected': 2 + rej})
zac['cite'] = once(zac['cite'], 'Neoscholia, 2026.', 'Neoscholia, 2027.')
zac['ai'] = once(zac['ai'], 'Арбитраж замечаний и сверку с изданиями провела Claude Opus 5.5 с агентами-проверщиками.</p>',
 'Арбитраж замечаний и сверку с изданиями для версий 0.1–0.3 провела Claude Opus 5.5 с агентами-проверщиками.</p><p>Версия 0.4: независимые рецензии GPT-6.3 Astra (OpenAI) и Claude Opus 5.6 (Anthropic); проверка замечаний по источникам, новая сверка латинского текста и правка — Claude Opus 5.6 с агентами-проверщиками; спорные пункты решил редактор.</p>')
zac['versions'].insert(0, {'version': '0.4', 'date': DATE, 'at': AT + '02:10',
 'short': 'учтены две новые рецензии, GPT-6.3 Astra (OpenAI) и Claude Opus 5.6 (Anthropic); латинский текст заново сличён с изданием',
 'text': f'''Независимые рецензии GPT-6.3 Astra (OpenAI) и Claude Opus 5.6 (Anthropic): 72 пункта, {acc} приняты, {rej} отклонены; {cards} решил редактор. Русский перевод исправлен в гл. {nums(ru_ch)}; английский — в тех же местах и в гл. {nums(x for x in en_ch if x not in ru_ch)}, а повествование в гл. 4–14 переведено в прошедшее время. Исправлены введение и схолии {nums(notes)}. Латинский текст заново сличён с изображениями всех 38 страниц: исправлены гл. 4 (aëreo) и 10 (ipse). <a href="{REV}zacher.md">Все пункты и решения</a> · <a href="{REV}external/">рецензии</a>.'''})
save(zac_p, zac)

# ---------- Odyssey ----------
k02 = next(x for x in K['records'] if x['id'] == 'K02')
s1 = ody['scholia'][0]
s1['parts'].insert(0, {'sigla': k02['new_part']['sigla'], 'label': k02['new_part']['label'], **{l: esc(k02['new_part'][l]) for l in ('grc', 'ru', 'en')}})
s1['dindorf'] = once(s1['dindorf'], '443.26', '443.22')
k = next(i for i, l in enumerate(s1['apparatus']) if l.startswith('Рядом, не переведено'))
s1['apparatus'].pop(k)
s1['apparatus'].insert(0, '443.22–25 Hoc scholion in Q. adscriptum ad ι, 564. huc rettulit Buttmannus. Videtur fragmentum esse scholii longioris: quamobrem intactum reliqui διό, quod Buttm. in διὰ τί mutat. (В печати перед Αἰολίην пропущена открывающая кавычка.)')
g = next(n for n in s1['notes'] if n['id'] == 'n1c')
g['ru'] = re.sub(r'Ту же мысль выражает схолия Q.*$', 'Ту же мысль выражает первая схолия этой группы (Q, 443.22–25): «где они находятся или где лежат, уже не поясняет». В рукописи она приписана к 9.564; к нашему стиху её отнёс Буттман.', g['ru'])
g['en'] = re.sub(r'The same idea appears in a Q scholion.*$', "The same idea appears in the first scholion of this group (Q, 443.22–25): 'where these are or where they lie he no longer makes clear'. The manuscript enters it at 9.564; Buttmann assigned it to our line.", g['en'])
assert 'первая схолия этой группы' in g['ru'] and 'first scholion of this group' in g['en']
KR = K['records']
unplaced = [x['id'] for x in KR if not places(x)]
for s in ody['scholia']:
    mine = [x for x in KR if s['id'] in places(x)]
    a, b = entries(mine, K['found'], JUDGE)
    new = [{'step': 'Две рецензии, версия 0.3', 'who': BOTH, 'text': a}] + ([{'step': 'Решения, версия 0.3', 'who': JUDGE, 'text': b}] if b else [])
    i = next(k for k, e in enumerate(s['log']) if e['step'] == 'Редактор')
    s['log'][i:i] = new
ody['version'] = '0.3'
ody['parts'] = sum(len(s['parts']) for s in ody['scholia'])
kacc, krej, kcards = sum(x['verdict'] != 'reject' for x in KR), sum(x['verdict'] == 'reject' for x in KR), sum(not x['clear'] for x in KR)
assert (len(KR), kacc, krej, kcards) == (27, 26, 1, 13)
save(ody_p, ody)

t = njk_p.read_text(encoding='utf-8')
t = once(t, 'version: "0.2"\nupdated: "25.10.2026"', f'version: "0.3"\nupdated: "{DATE}"')
t = once(t, 'В журнале приведены разбор расхождений и принятые решения.</p>', f'''В журнале приведены разбор расхождений и принятые решения.</p>
      <p>В декабре 2026 г. версию 0.2 независимо отрецензировали GPT-6.3 Astra (OpenAI) и Claude Opus 5.6 (Anthropic): 14 и 21 замечание, после слияния 27 пунктов, 10 из них нашли обе модели. Каждый пункт проверен по изданиям и словарям без указания, чьё это замечание: {kacc} приняты, {krej} отклонён; {kcards} пунктов, где есть выбор, решил редактор. Добавлена схолия Q (443.22–25), которой в версии 0.2 не было. Все пункты с доводами и источниками — в <a href="https://github.com/alex-michels/neoscholia/blob/main/research/reviews/2026-12/odyssey.md">отчёте</a>.</p>''')
t = once(t, '"Редактор ещё не вычитал перевод."', '"Спорные пункты рецензий решены редактором, но целиком перевод он ещё не вычитал."')
t = once(t, 'Neoscholia, 2026. DOI: [появится', 'Neoscholia, 2027. DOI: [появится')
t = once(t, 'остальные разобраны в журнале. Системы ИИ', 'остальные разобраны в журнале. Версию 0.2 независимо отрецензировали GPT-6.3 Astra (OpenAI) и Claude Opus 5.6 (Anthropic); проверка замечаний по источникам и правка для версии 0.3 — Claude Opus 5.6 с агентами-проверщиками, спорные пункты решил редактор. Системы ИИ')
t = once(t, 'versions:\n', f'''versions:
  - version: "0.3"
    date: "{DATE}"
    at: "{AT}02:10"
    short: "учтены две новые рецензии, GPT-6.3 Astra (OpenAI) и Claude Opus 5.6 (Anthropic); добавлена схолия Q к ст. 1"
    text: 'Независимые рецензии GPT-6.3 Astra (OpenAI) и Claude Opus 5.6 (Anthropic): 27 пунктов, {kacc} приняты, {krej} отклонён; {kcards} решил редактор. Переведена схолия Q (443.22–25), которую Буттман отнёс к ст. 1; уточнены перевод, аппарат и новые схолии. <a href="{REV}odyssey.md">Все пункты и решения</a> · <a href="{REV}external/">рецензии</a>.'
''')
t = once(t, 'и проверен моделями; редактор его ещё не читал.', 'и проверен моделями, в том числе GPT-6.3 Astra и Claude Opus 5.6. Спорные места решены редактором; целиком перевод он ещё не вычитал.')
njk_p.write_text(t, encoding='utf-8', newline='\n')

zn = ROOT / 'src/zacher-1.njk'
t = zn.read_text(encoding='utf-8')
t = once(t, 'version: "0.3"\nupdated: "25.10.2026"', f'version: "0.4"\nupdated: "{DATE}"')
t = once(t, 'двух семейств, Claude и GPT; редактор его ещё не читал.', 'двух семейств, Claude и GPT, в последний раз — GPT-6.3 Astra и Claude Opus 5.6. Спорные места решены редактором; целиком перевод он ещё не вычитал.')
zn.write_text(t, encoding='utf-8', newline='\n')


# ---------- reports ----------
def report(d, name, version, head):
    L = [f'# {d["title"]}: рецензии декабря 2026 и решения (версия {version})', '', head, '']
    for x in d['records']:
        L += [f'## {x["id"]}. {x["short"]}', '', f'*{WEIGHT[x["weight"]].capitalize()}. Нашли: {", ".join(d["found"][x["id"]])}. Решение: **{VERDICT[x["verdict"]]}**{"" if x["clear"] else " (пункт решал редактор)"}.*', '']
        L += [f'Место: {x["original"]}', ''] if x.get('original') else []
        L += [x['what_ru'], '', f'**За.** {x["for_ru"]}', '', f'**Против.** {x["against_ru"]}', '']
        if x.get('history'): L += [f'**Прежнее решение.** {x["history"]}', '']
        rs = x['replacements'] + EXTRA.get(x['id'], [])
        if x['verdict'] != 'reject' and rs:
            L += ['Правки:', ''] + [f'- {r["label"]} ({r["lang"].upper()}): ~~{r["old"]}~~ → {r["new"]}' for r in rs] + ['']
        if x.get('new_part'):
            q = x['new_part']; L += [f'Новая часть ({q["sigla"]}, {q["label"]}):', '', f'> {q["grc"]}', '>', f'> {q["ru"]}', '>', f'> {q["en"]}', '']
        L += ['Источники:', ''] + [f'- {s["ref"]}{": <" + s["url"] + ">" if s.get("url") else ""}{" — " + s["words"] if s.get("words") else ""}' for s in x['sources']] + ['']
    (H / f'{name}.md').write_text('\n'.join(L), encoding='utf-8', newline='\n')


how = ('Обе модели рецензировали текст независимо, не видя прежних рецензий и друг друга. Одинаковые замечания слиты в один пункт. Агенты Claude Opus 5.6 проверили каждый пункт '
       'по изданиям, словарям и статьям, не зная, чьё это замечание. Пункты, где есть выбор, решил редактор, Александр Михельс. Сами рецензии — в папке [external](external/).')
report(Z, 'zacher', '0.4', how + ' Пункт T01 найден при новой сверке латинского текста с изображениями страниц.')
report(K, 'odyssey', '0.3', how)
print('unplaced Odyssey records (not in the logs):', unplaced, '| RU', ru_ch, '| EN only', [x for x in en_ch if x not in ru_ch], '| notes', notes)
