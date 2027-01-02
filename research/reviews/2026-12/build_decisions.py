"""Build the editor's decision page for the review of December 2026 (Odyssey 10 scholia, Zacher Epitome): a card for every
place with a real choice, one list for the corrections that nobody would dispute, the rejected proposals. The editor's
choices are kept in the browser and copied out as text.
Usage: python -I build_decisions.py   (reads odyssey.json and zacher.json next to this file, writes decisions.html)
Each file: {"title", "records": [final verdicts with "short" and "original"], "found": {id: ["GPT-6.3 Astra", "Claude Opus 5.6"]}}"""
import html, json, os, sys
sys.stdout.reconfigure(encoding='utf-8')
H = os.path.dirname(os.path.abspath(__file__))
esc = lambda s: html.escape(str(s or ''), quote=True)
WHERE = {'translation': 'перевод', 'label': 'подпись части', 'apparatus': 'аппарат', 'original': 'оригинал', 'subtitle': 'подзаголовок',
         'introduction': 'введение', 'glossary': 'глоссарий', 'parallels': 'строка параллелей', 'sigla': 'сиглы части'}
LANG = {'ru': 'RU', 'en': 'EN', 'grc': 'GR', 'la': 'LA'}


def where(r):
    if r.get('label'):
        return r['label']
    w = r['where']
    if w.startswith('note '):
        n = w[5:]
        return f"{r['unit']}, примечание {n.replace(' source', '')}" + (' (источники)' if 'source' in n else '')
    return f"{r['unit']}, {WHERE.get(w, w)}" if r['unit'] != w else WHERE.get(w, w)


def diff(r):
    """Old and new with the common beginning and end left unmarked."""
    a, b = r['old'], r['new']
    i = 0
    while i < min(len(a), len(b)) and a[i] == b[i]:
        i += 1
    while i and (a[i - 1:i].isalnum() and (a[i:i + 1].isalnum() or b[i:i + 1].isalnum())):
        i -= 1
    j = 0
    while j < min(len(a), len(b)) - i and a[-1 - j] == b[-1 - j]:
        j += 1
    while j and a[len(a) - j].isalnum() and (a[len(a) - j - 1:len(a) - j].isalnum() or b[len(b) - j - 1:len(b) - j].isalnum()):
        j -= 1
    ea, eb = len(a) - j, len(b) - j
    old = esc(a[:i]) + (f'<del>{esc(a[i:ea])}</del>' if ea > i else '') + esc(a[ea:])
    new = esc(b[:i]) + (f'<ins>{esc(b[i:eb])}</ins>' if eb > i else '') + esc(b[eb:])
    return f'''<div class="rep"><span class="where">{esc(where(r))}</span> <span class="lg">{LANG.get(r['lang'], r['lang'])}</span>
<div class="o">{old}</div><div class="n">{new}</div></div>'''


def extra(x):
    out = f'<p class="q">{esc(x["more"])}</p>' if x.get('more') else ''
    if x.get('new_part'):
        n = x['new_part']
        out += f'''<div class="rep"><span class="where">новая часть перед первой: {esc(n['sigla'])}, {esc(n['label'])}</span>
<div class="n gr"><ins>{esc(n['grc'])}</ins></div><div class="n"><span class="lg">RU</span> <ins>{esc(n['ru'])}</ins></div><div class="n"><span class="lg">EN</span> <ins>{esc(n['en'])}</ins></div></div>'''
    if x.get('source_add'):
        out += f'''<p class="where">В строку источников примечания {esc(x['source_add'].get('label') or x['source_add']['note'])} добавится: {esc(x['source_add']['text'])}</p>'''
    if x.get('audio'):
        out += f'<p class="where">Меняет озвученный русский текст: гл. {", ".join(x["audio"])}.</p>'
    return out


def sources(x):
    return ''.join(f'<li>{"<a href=" + chr(34) + esc(s["url"]) + chr(34) + ">" + esc(s["ref"]) + "</a>" if s.get("url") else esc(s["ref"])}'
                   f'{": «" + esc(s["words"]) + "»" if s.get("words") else ""}</li>' for s in x.get('sources') or [])


def card(x, found):
    alts = [a for a in x.get('alternatives') or [] if 'рекоменд' not in a['label_ru']]
    opts = ''.join(f'''<label class="opt"><input type="radio" name="{x['id']}" value="{chr(98 + i)}" data-label="{esc(a['label_ru'])}"><span class="ob"><b>{esc(a['label_ru'])}</b>
<span class="r"><span class="lg">RU</span> {esc(a.get('new_ru'))}</span><span class="r"><span class="lg">EN</span> {esc(a.get('new_en'))}</span></span></label>''' for i, a in enumerate(alts))
    rej = x['verdict'] == 'reject'
    rec = 'Оставить как есть' if rej else x.get('rec_label') or 'Внести показанную правку'
    keep = '' if rej else f'<label class="opt"><input type="radio" name="{x["id"]}" value="keep" data-label="оставить как есть"><span class="ob"><b>Оставить как есть</b></span></label>'
    return f'''<article class="card" id="{x['id']}" data-id="{x['id']}" data-audio="{' '.join(x.get('audio') or [])}"><header><span class="cid">{x['id']}</span><h3>{esc(x['short'])}</h3>
{'<span class="tag">важное</span>' if x['weight'] == 'serious' else ''}<span class="where">нашли: {esc(', '.join(found))}</span></header>
<p class="lat">{esc(x.get('original'))}</p><p class="q">{esc(x['what_ru'])}</p>{''.join(diff(r) for r in x['replacements'] if not r.get('hidden'))}{extra(x)}
<p class="arg"><b>За:</b> {esc(x['for_ru'])}</p><p class="arg"><b>Против:</b> {esc(x['against_ru'])}</p>{'<p class="arg"><b>Прежнее решение:</b> ' + esc(x['history']) + '</p>' if x.get('history') else ''}
<div class="rec"><b>Рекомендация.</b> {esc(x['recommendation_ru'])}</div>
<div class="opts"><label class="opt"><input type="radio" name="{x['id']}" value="rec" data-label="рекомендация"><span class="ob"><b>{esc(rec)} (рекомендуется)</b></span></label>{keep}{opts}
<label class="opt"><input type="radio" name="{x['id']}" value="own"><span class="ob"><b>Своё решение</b><textarea class="own" placeholder="Ваше решение"></textarea></span></label></div>
<details><summary>Источники</summary><ul>{sources(x)}</ul></details>
<textarea class="cm" placeholder="Комментарий (необязательно)"></textarea></article>'''


def plain(x, found):
    return f'''<article class="fix" id="{x['id']}" data-id="{x['id']}" data-audio="{' '.join(x.get('audio') or [])}"><header><span class="cid">{x['id']}</span><h3>{esc(x['short'])}</h3><span class="where">нашли: {esc(', '.join(found))}</span></header>
{''.join(diff(r) for r in x['replacements'] if not r.get('hidden'))}{extra(x)}<details><summary>Почему и по каким источникам</summary><p class="arg">{esc(x['what_ru'])} {esc(x['recommendation_ru'])}</p>{'<p class="arg"><b>Прежнее решение:</b> ' + esc(x['history']) + '</p>' if x.get('history') else ''}<ul>{sources(x)}</ul></details>
<label class="no"><input type="checkbox"> не вносить</label></article>'''


body, nav, counts = [], [], []
for key in ('odyssey', 'zacher'):
    if not os.path.exists(f'{H}/{key}.json'):
        continue
    D = json.load(open(f'{H}/{key}.json', encoding='utf-8'))
    choice = [x for x in D['records'] if not x['clear']]
    choice.sort(key=lambda x: (x['verdict'] == 'reject', x['weight'] != 'serious'))
    clear = [x for x in D['records'] if x['clear']]
    fd = lambda x: D['found'].get(x['id']) or ['проверка']
    nav.append(f'<li><a href="#{key}">{esc(D["title"])}</a>: карточек {len(choice)}, бесспорных правок {len(clear)}</li>')
    counts.append((key, len(choice), len(clear)))
    body.append(f'<h2 id="{key}">{esc(D["title"])}</h2><p>{esc(D.get("intro"))}</p><h3 class="sec">Решить вам <small>({len(choice)})</small></h3>')
    body += [card(x, fd(x)) for x in choice]
    body.append(f'<h3 class="sec">Бесспорные правки, одним списком <small>({len(clear)})</small></h3><p>Они будут внесены, если вы не отметите «не вносить».</p>')
    body += [plain(x, fd(x)) for x in clear]
CSS = ''':root{--bg:#f7f4ee;--fg:#1f1b16;--muted:#6b6257;--card:#fffdf8;--line:#ddd4c6;--acc:#7a4b1e;--rec:#f1e7d6;--del:#f3d9d3;--ins:#dcebd3}
@media (prefers-color-scheme:dark){:root{--bg:#1b1814;--fg:#ece5da;--muted:#a59a8b;--card:#24201b;--line:#3b342c;--acc:#d9a36a;--rec:#2f281f;--del:#54302a;--ins:#2f4427}}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 'Palatino Linotype',Palatino,'Times New Roman',serif}main{max-width:980px;margin:0 auto;padding:16px 16px 150px}
h1{font-size:1.6em;margin:.4em 0}h2{margin:2em 0 .5em;border-bottom:2px solid var(--line)}h3.sec{margin:1.6em 0 .4em;font-size:1.15em}small,.where{color:var(--muted);font-weight:normal;font-size:.88em}
.card,.fix{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin:14px 0}.fix{padding:10px 14px;margin:8px 0}.card.done{border-color:var(--acc)}.fix.off{opacity:.55}
header{display:flex;flex-wrap:wrap;gap:.6em;align-items:baseline}header h3{margin:0;font-size:1.05em}.cid{font-family:monospace;color:var(--acc)}.tag{font:600 .75em sans-serif;background:var(--acc);color:var(--card);border-radius:4px;padding:.1em .45em}
.lat{font-style:italic;margin:.5em 0}.q,.arg{margin:.45em 0}.rep{border-left:3px solid var(--line);padding:.2em 0 .2em .7em;margin:.5em 0;overflow-wrap:anywhere}.o{color:var(--muted)}del{background:var(--del);text-decoration:line-through}ins{background:var(--ins);text-decoration:none}
.lg{font:600 .7em sans-serif;color:var(--muted);border:1px solid var(--line);border-radius:4px;padding:0 .3em}.opt{display:flex;gap:.6em;padding:.45em;border-radius:8px;cursor:pointer}.opt:hover{background:var(--rec)}.ob{display:flex;flex-direction:column;gap:.15em;flex:1}
.rec{background:var(--rec);border-radius:8px;padding:.6em .8em;margin:.6em 0}.no{color:var(--muted);font-size:.9em;cursor:pointer}details{margin:.4em 0}a{color:var(--acc)}
textarea{width:100%;box-sizing:border-box;min-height:2.4em;font:inherit;background:var(--bg);color:var(--fg);border:1px solid var(--line);border-radius:6px;padding:.3em .5em}
button{font:600 .9em sans-serif;background:var(--acc);color:var(--card);border:0;border-radius:6px;padding:.45em .8em;cursor:pointer}.bar{position:fixed;left:0;right:0;bottom:0;background:var(--card);border-top:1px solid var(--line)}
.bar .in{max-width:980px;margin:0 auto;padding:8px 16px;display:flex;flex-wrap:wrap;gap:.6em;align-items:center}#out{display:none}'''
JS = '''const KEY='neoscholia-review-2026-12';let st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};const cards=[...document.querySelectorAll('.card')],fixes=[...document.querySelectorAll('.fix')];
const set=(id,o)=>{st[id]={...(st[id]||{}),...o};save();paint()};
function paint(){let n=0;for(const c of cards){const s=st[c.dataset.id]||{};c.querySelectorAll('input[type=radio]').forEach(r=>r.checked=s.v===r.value);const o=c.querySelector('.own'),m=c.querySelector('.cm');
if(document.activeElement!==o)o.value=s.own||'';if(document.activeElement!==m)m.value=s.cm||'';c.classList.toggle('done',!!s.v);if(s.v)n++}
let k=0;for(const f of fixes){const s=st[f.dataset.id]||{};f.querySelector('input').checked=!!s.no;f.classList.toggle('off',!!s.no);if(s.no)k++}
const au=new Set();for(const c of cards){const v=(st[c.dataset.id]||{}).v;if(v!=='keep')c.dataset.audio.split(' ').filter(Boolean).forEach(x=>au.add(+x))}
for(const f of fixes)if(!(st[f.dataset.id]||{}).no)f.dataset.audio.split(' ').filter(Boolean).forEach(x=>au.add(+x));
const al=document.getElementById('audio');if(al)al.textContent=[...au].sort((a,b)=>a-b).join(', ')||'нет';
document.getElementById('prog').textContent=`Решено ${n} из ${cards.length}; бесспорных снято: ${k}`}
for(const c of cards){const id=c.dataset.id;c.querySelectorAll('input[type=radio]').forEach(r=>r.addEventListener('change',()=>set(id,{v:r.value})));
c.querySelector('.own').addEventListener('input',e=>set(id,{v:'own',own:e.target.value}));c.querySelector('.cm').addEventListener('input',e=>set(id,{cm:e.target.value}))}
for(const f of fixes)f.querySelector('input').addEventListener('change',e=>set(f.dataset.id,{no:e.target.checked}));
document.getElementById('all').addEventListener('click',()=>{for(const c of cards)if(!(st[c.dataset.id]||{}).v)st[c.dataset.id]={...(st[c.dataset.id]||{}),v:'rec'};save();paint()});
document.getElementById('copy').addEventListener('click',async()=>{const L=['Решения по рецензиям декабря 2026 («Одиссея» X, эпитома Цахера):'];
for(const c of cards){const id=c.dataset.id,s=st[id]||{};let a='— нет решения —';if(s.v==='own')a='своё: '+(s.own||'');else if(s.v){const r=c.querySelector(`input[value="${s.v}"]`);a=r?r.dataset.label:s.v}
L.push(`${id}: ${a}`);if(s.cm)L.push(`${id} — комментарий: ${s.cm}`)}
const no=fixes.filter(f=>(st[f.dataset.id]||{}).no).map(f=>f.dataset.id);L.push('Бесспорные правки: '+(no.length?'внести все, кроме '+no.join(', '):'внести все'));
const t=L.join('\\n'),out=document.getElementById('out'),m=document.getElementById('msg');out.value=t;try{await navigator.clipboard.writeText(t);m.textContent='Скопировано. Вставьте в чат.'}catch(e){out.style.display='block';out.select();m.textContent='Скопируйте текст из поля.'}});
paint();'''
page = f'''<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Решения по рецензиям, декабрь 2026</title><style>{CSS}</style></head><body><main>
<h1>Решения по рецензиям GPT-6.3 Astra и Claude Opus 5.6</h1>
<p>Обе модели рецензировали тексты независимо, не видя прежних рецензий и друг друга. Затем каждое замечание проверено по изданиям и словарям; проверяющие не знали, чьё оно. В карточках — места, где есть выбор; бесспорные исправления собраны списком.</p>
<ul>{''.join(nav)}</ul><p>Русская озвучка эпитомы привязана к тексту: у глав, где меняется русский перевод, кнопка исчезнет до новой записи. При нынешнем выборе это главы: <b id="audio"></b>.</p><p>Выбор сохраняется в браузере. В конце нажмите «Скопировать решения» и вставьте текст в чат.</p>
{''.join(body)}</main><div class="bar"><div class="in"><span id="prog"></span><button id="all">Принять рекомендации там, где нет решения</button><button id="copy">Скопировать решения</button><span id="msg"></span></div></div>
<textarea id="out" readonly></textarea><script>{JS}</script></body></html>'''
open(f'{H}/decisions.html', 'w', encoding='utf-8').write(page)
print(counts, len(page))
