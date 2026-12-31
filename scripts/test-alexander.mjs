import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { load } from 'js-yaml';
import { makeAtlas } from '../lib/alexander-map.js';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const dir = 'src/_data/alexanderMap/';
const parts = Object.fromEntries(readdirSync(new URL('../' + dir, import.meta.url))
  .filter(name => /\.(json|ya?ml)$/.test(name))
  .map(name => [name, load(read(dir + name))]));
const catalogue = load(read('src/_data/catalogue/alexander.yaml'));
const atlas = makeAtlas(parts, catalogue.catalogue.items);
const nodes = new Map(atlas.nodes.map(n => [n.id, n]));
const books = new Map(atlas.lists.flatMap(list => list.books.map(b => [b.id,b])));
const edge = (from, to) => nodes.get(from).links.find(l => l.id === to);

// Exercise the exact graph model loaded by the browser. The site's scripts
// are classic, so run the declaration without constructing any DOM objects.
const AtlasGraph = runInNewContext(read('src/assets/js/alexander-graph.js') + '\nAtlasGraph');
const entries = new Map(atlas.nodes.map(n => [n.id, {dataset:{
  key: 'node-' + n.id, branch: n.branch, layer: n.layer, parent: n.parent, label: n.label, x: n.x, y: n.y,
}}]));
const pairs = atlas.nodes.flatMap(n => n.links
  .filter(e => e.direction === 'out' || (!e.direction && n.id < e.id))
  .map(e => ({from:entries.get(n.id), edge:{...e, target:entries.get(e.id)}})));
const graph = new AtlasGraph([...entries.values()], pairs);

test('Общий граф содержит все узлы, дерево и каждую связь с источниками, включая совпадающие пары', () => {
  const full = graph.subset('', '');
  const tree = full.lines.filter(l => !l.edge);
  assert.equal(full.points.length, nodes.size);
  assert.equal(tree.length, nodes.size - 1);
  assert.equal(full.lines.length, tree.length + atlas.connections);
  for (const l of full.lines) {
    if (!l.edge) assert.equal(nodes.get(l.b.id).parent, l.a.id);
    else {
      const e = edge(l.a.id,l.b.id);
      assert.equal(l.type,e.type);
      assert.ok(e.direction !== 'in');
      assert.ok(e.books.length);
    }
  }
  const both = full.lines.filter(l => l.a.id === 'l-julius' && l.b.id === 'l-epitome');
  assert.deepEqual(new Set(both.map(l => l.type)), new Set(['branch','abridge']));
});

test('Каждый узел выделяет все входящие и исходящие линии и только своих соседей', () => {
  for (const p of graph.points) {
    const n = nodes.get(p.id);
    const near = graph.subset('', '', p);
    const ids = new Set([p.id, n.parent, ...n.children.map(c=>c.id), ...n.links.map(l=>l.id)].filter(Boolean));
    const degree = Number(!!n.parent) + n.children.length + n.links.length;
    assert.equal(p.lines.length, degree, p.id);
    assert.deepEqual(new Set(near.points.map(x => x.id)), ids, p.id);
    assert.equal(near.lines.length, degree, p.id);
    assert.ok(near.lines.every(l => l.a === p || l.b === p));
  }
});

test('Все сочетания фильтров сохраняют оба конца линии и корректно сужают выделение', () => {
  const types = new Set(['','sources','between','branch',...pairs.map(p => p.edge.type)]);
  for (const branch of ['', ...atlas.root.children.map(c => c.id)]) {
    const inside = p => !branch || p.branch === branch;
    for (const type of types) {
      const result = graph.subset(branch,type);
      const visible = new Set(result.points);
      for (const l of graph.lines) {
        const touches = inside(l.a) || inside(l.b);
        const within = inside(l.a) && inside(l.b);
        const pass = type === 'between' ? touches && !!l.edge && l.a.branch !== l.b.branch :
          within && (!type || type === l.type || (type === 'sources' && !!l.edge));
        assert.equal(result.lines.includes(l), pass, [branch,type,l.a.id,l.b.id].join('/'));
        if (pass) assert.ok(visible.has(l.a) && visible.has(l.b));
      }
      for (const p of visible) {
        const incident = result.lines.filter(l => l.a === p || l.b === p);
        assert.ok(!type || incident.length > 0);
        const subset = graph.subset(branch,type,p);
        assert.deepEqual(new Set(subset.lines), new Set(incident));
      }
    }
  }
  assert.equal(graph.subset('greek','abridge').points.length,0);
  assert.equal(graph.subset('latin','abridge').points.length,2);
  assert.ok(graph.subset('greek','between').points.some(p=>p.id === 'l-julius'));
});

test('Начальное расположение воспроизводимо, узлы и портрет разделены', () => {
  const again = makeAtlas(parts).nodes;
  const xy = n => [n.x,n.y];
  assert.deepEqual(again.map(xy), atlas.nodes.map(xy));
  for (const [i,n] of atlas.nodes.entries()) {
    assert.ok(Number.isFinite(n.x) && Number.isFinite(n.y));
    for (const q of atlas.nodes.slice(0,i)) {
      const distance = Math.hypot(n.x-q.x,n.y-q.y);
      const min = q.id === 'root' ? 55 : n.id === n.branch || q.id === q.branch ? 32 : 20;
      assert.ok(distance >= min, n.id + ' / ' + q.id);
    }
  }
});

test('Дерево охватывает все записи, включая рукописи и конечные темы', () => {
  assert.equal(nodes.size, Object.values(parts).flatMap(p => p.nodes || []).length);
  assert.equal(books.size, atlas.count);
  assert.equal(new Set([...books.values()].map(b => b.cite)).size, books.size);
  assert.deepEqual([...books.values()].map(b => b.number), Array.from(books, (_,i) => i+1));
  assert.equal(atlas.nodes[0], atlas.root);
  for (const n of nodes.values()) {
    if (n !== atlas.root) {
      assert.equal(n.path[0].id, 'root', n.id);
      assert.equal(n.path.at(-1).id, n.parent);
      assert.ok(nodes.get(n.parent).children.includes(n));
    }
    assert.ok(n.children.length || n.links.length, 'Из темы нет перехода: ' + n.id);
    for (const b of n.books) {
      assert.ok(b.nodes.some(link => link.id === n.id));
      assert.ok(b.branches.has(n.branch));
    }
  }
});

test('Каждая связь имеет пояснение, обратный переход и точные ссылки в обе стороны', () => {
  const undirected = new Set(['compare', 'motif', 'hypothesis', 'witness']);
  const pairs = new Set();
  for (const a of nodes.values()) {
    for (const e of a.links) {
      const other = edge(e.id,a.id);
      assert.ok(other && e.note.trim() && e.books.length);
      assert.equal(e.type, other.type);
      assert.equal(e.note, other.note);
      assert.deepEqual(e.books, other.books);
      if (undirected.has(e.type)) assert.equal(e.direction, '');
      else assert.deepEqual([e.direction,other.direction].sort(), ['in','out']);
      pairs.add([a.id, e.id].sort().join('/'));
      for (const b of e.books) {
        assert.ok(b.branches.has(a.branch));
        const forward = b.connections.filter(pair =>
          (pair.from === a.id && pair.to === e.id) || (pair.to === a.id && pair.from === e.id));
        assert.equal(forward.length, 1, b.id);
        assert.equal(forward[0].directed, !!e.direction);
        if (e.direction === 'out') assert.equal(forward[0].from, a.id);
      }
    }
  }
  assert.equal(pairs.size, atlas.connections);
  assert.equal(atlas.nodes.flatMap(n => n.links).length, 2 * atlas.connections);
});

test('Заимствование, свидетельство и гипотеза не смешиваются на ключевых маршрутах', () => {
  assert.equal(edge('g-alpha','l-julius').direction, 'out');
  assert.equal(edge('l-julius','l-epitome').type, 'abridge');
  assert.equal(edge('l-epitome','l-julius').direction, 'in');
  assert.equal(edge('l-j2','w-prose').type, 'translation');
  assert.equal(edge('w-prose','ms-london').type, 'witness');
  assert.equal(edge('g-alpha','ms-paris-a').type, 'witness');
  assert.equal(edge('g-race','g-beta').type, 'hypothesis');
  assert.equal(edge('o-neshana','i-quran').type, 'hypothesis');
  assert.equal(edge('g-gifts','g-papyri').type, 'compare');
  assert.equal(edge('l-india','w-old-letter').type, 'translation');
  assert.equal(edge('w-old-letter','ms-nowell').type, 'witness');
});

test('Несколько источников одной поэмы и разные пути перевода показаны раздельно', () => {
  for (const [source, target] of [
    ['i-secret','l-secret'], ['i-secret','o-secret'], ['o-secret','s-secret'], ['s-polish','s-belarus'],
  ]) {
    assert.equal(edge(source,target).type, 'translation');
    assert.equal(edge(target,source).direction, 'in');
  }
  assert.equal(edge('i-secret','s-secret'), undefined);
  assert.equal(edge('s-secret','l-secret').type, 'compare');
  assert.equal(edge('i-secret','l-arabic').type, 'compare');
  for (const source of ['l-epic','l-j2']) {
    const e = edge(source,'w-ulrich');
    assert.equal(e.type, 'version');
    assert.equal(e.direction, 'out');
    assert.ok(e.books.some(b => b.id === 'w-ott'));
  }
  assert.equal(edge('l-j2','w-swedish').type, 'version');
});

test('В каталоге, списке русских переводов и источниках нет переходов мимо библиографии', () => {
  for (const item of catalogue.catalogue.items) {
    assert.equal(nodes.get(item.mapNode)?.card, 'alexander.html#' + item.id, item.id);
    assert.ok(item.tr.length, item.id);
    for (const {ref, text} of item.tr) {
      assert.ok(text && books.get(ref)?.nodes.some(n => n.id === item.mapNode), item.id + ' / ' + ref);
    }
    for (const [,id] of JSON.stringify(item.rows || []).matchAll(/#node-([\w-]+)/g)) assert.ok(nodes.has(id), id);
    for (const [,id] of JSON.stringify(item.rows || []).matchAll(/#ref-([\w-]+)/g)) assert.ok(books.has(id), id);
  }
  for (const [title, body] of catalogue.exists.items) {
    const refs = [...body.matchAll(/#ref-([\w-]+)/g)];
    assert.ok(body.includes('zacher-1.html') || refs.length, title);
    for (const [,id] of refs) {
      const b = books.get(id);
      assert.ok(b && (b.kind === 'translation' || b.parallel), title + ' → ' + id);
    }
  }
  // Alternate links in the catalogue are the publisher's chapter or a library record.
  const alternatives = new Set(['g-amitay', 'o-wolohojian', 'g-aerts', 'l-siem']);
  for (const source of catalogue.sources) {
    assert.match(source.map,/^alexander-map\.html#ref-/);
    const id = source.map.split('#ref-')[1];
    assert.ok(books.has(id), source.title);
    if (!alternatives.has(id)) assert.equal(books.get(id).url, source.href, id);
  }
  for (const id of ['s-lurie','l-neos','o-budge','w-fulk','g-valla','g-usak','w-hilka','l-steinmann','we-kuno',
    'l-brenez-1','l-brenez-2','l-callu','l-gilhaus','g-latyshev','wis-gibson','s-izbornik','w-harf','w-kent-ed']) {
    assert.equal(books.get(id).parallel, true, id);
  }
});

test('Подписи текстов и краткие ссылки на схеме различимы', () => {
  assert.equal(new Set(atlas.nodes.map(n => n.label)).size, nodes.size);
  for (const field of ['short','cite','url']) {
    const seen = new Map();
    for (const b of books.values()) {
      const key = b[field].trim().normalize('NFC').replace(/\s+/g,' ');
      assert.ok(key && !seen.has(key), field + ' / ' + seen.get(key) + ' / ' + b.id);
      seen.set(key, b.id);
    }
  }
});

test('Оглавления и указатели различают самостоятельные тексты, фрагменты и приложения', () => {
  const includesBook = (nodeId, id) => nodes.get(nodeId).refs.includes(id);
  for (const id of ['l-route', 'l-campaign', 'l-will']) {
    assert.ok(includesBook(id,'l-brenez-2') && includesBook(id,'l-callu'), id);
    assert.ok(!includesBook(id,'l-brenez-1'), id);
  }
  assert.ok(includesBook('l-julius','l-brenez-1'));
  assert.ok(includesBook('l-india','l-callu'));
  assert.ok(!includesBook('g-india','g-valla'));
  assert.equal(edge('l-campaign','l-will').type, 'witness');
  assert.equal(edge('l-epitome','l-metz').type, 'compare');
  assert.ok(edge('g-amazons','l-julius').books.some(b => b.id === 'g-latyshev'));
  assert.equal(catalogue.sources.find(s => s.title.startsWith('Pinakes.')).map, 'alexander-map.html#ref-g-pin');
});

test('Матрица учитывает каждую пару один раз, включая связи внутри одной традиции', () => {
  const branches = new Set(atlas.root.children.map(n => n.id));
  const types = new Set();
  const seen = new Set();
  for (const n of nodes.values()) {
    for (const l of n.links) {
      if (l.direction === 'in' || (!l.direction && n.id > l.id)) continue;
      assert.ok(branches.has(n.branch) && branches.has(nodes.get(l.id).branch));
      seen.add([n.id,l.id].sort().join('/'));
      types.add(l.type);
    }
  }
  assert.equal(seen.size, atlas.connections);
  assert.deepEqual(types, new Set(['version','translation','abridge','witness','motif','compare','hypothesis']));
});

test('Все готовые маршруты действительно ведут к указанному промежуточному узлу', () => {
  const html = ['src/alexander-map.njk','src/_includes/sections/alexander-map.njk',
    'src/_data/news.yaml','src/_data/catalogue/alexander.yaml'].map(read).join('\n');
  const links = [...html.matchAll(/\?view=links&amp;via=([\w-]+)#node-([\w-]+)/g)];
  assert.ok(links.length >= 6);
  for (const [,via,start] of links) {
    assert.ok(edge(start, via), start + ' → ' + via);
    assert.ok(nodes.get(via).links.some(l => l.id !== start));
  }
});

test('Переходы к эпитоме совпадают с фактической нумерацией и параллельными местами', () => {
  const {chapters} = JSON.parse(read('src/_data/texts/zacher-1.json'));
  const ids = new Map(chapters.map(c => [c.chapter,c]));
  const synopsis = read('src/_includes/sections/alexander-syn.njk');
  for (const [,num] of synopsis.matchAll(/zacher-1\.html#c(\d+)/g)) {
    const c = ids.get(Number(num));
    assert.ok(c?.latin && c.ru && c.en, num);
    assert.ok(c.parallels.includes('Юлий Валерий 1,' + num), num);
    assert.ok(c.parallels.includes('Псевдо-Каллисфен α 1.' + num), num);
  }
  assert.equal(nodes.get('g-bucephalus').href, 'zacher-1.html#c17');
  assert.match(ids.get(13).ru, /ест людей/);
  assert.match(ids.get(15).ru, /коня Буцефала/);
  assert.match(ids.get(17).ru, /без узды/);
  assert.match(ids.get(36).ru, /плеть, мяч/);
  assert.match(ids.get(38).ru, /мяча/);
  assert.match(ids.get(47).ru, /Коринф/);
});

function sample() {
  const node = (id,parent,ref) => ({id, parent, label:id, date:'дата', text:'текст', refs:[ref]});
  return {
    nodes: [node('root',null,'base'),node('a','root','a'),node('b','root','b')],
    books: ['base','a','b'].map(id => ({id, cite:id, kind:'edition', url:'https://example.org/' + id})),
    bridges: [['a','b','translation',['a'],'Свидетельство']],
  };
}
test('Проверяются обратные ссылки на карточки, включая ссылки на опубликованные главы', () => {
  const card = {id:'item',mapNode:'a'};
  assert.throws(() => makeAtlas({part:sample()}, [{...card,mapNode:'absent'}]));
  assert.throws(() => makeAtlas({part:sample()}, [{...card,tr:[{text:'Издание',ref:'b'}]}]));
  assert.throws(() => makeAtlas({part:sample()}, [card,{...card,id:'other'}]));
  assert.throws(() => makeAtlas({part:sample()}, [card,{...card,mapNode:'b'}]));
  assert.equal(nodes.get('g-race').href, 'zacher-1.html#c19');
  assert.equal(nodes.get('g-race').card, 'alexander.html#antinoopolis');
});

test('Две версии одной пары, отсутствующие источники и ошибки дерева останавливают сборку', async t => {
  assert.equal(makeAtlas({part:sample()}).connections, 1);
  for (const [name, corrupt] of [
    ['цикл', p => {p.nodes[1].parent = 'b'; p.nodes[2].parent = 'a';}],
    ['неизвестный родитель', p => p.nodes[1].parent = 'absent'],
    ['два одинаковых ключа', p => p.books.push(p.books[1])],
    ['устаревший формат', p => p.nodes[1].related = ['b']],
    ['неизвестный вид связи', p => p.bridges[0][2] = 'maybe'],
    ['повтор обратной связи', p => p.bridges.push(['b','a','motif',['a'],'Повтор'])],
    ['ссылка на себя', p => p.bridges[0][1] = 'a'],
    ['нет пояснения', p => p.bridges[0][4] = ' '],
    ['нет источника', p => p.bridges[0][3] = []],
    ['чужой источник', p => p.bridges[0][3] = ['base']],
    ['пропущенная книга', p => p.nodes[1].refs = ['absent']],
    ['книга вне карты', p => p.books.push({...p.books[1],id:'extra'})],
    ['неправильный адрес', p => p.books[1].url = 'https://'],
    ['несовместимые типы', p => Object.assign(p.books[1],{kind:'study',parallel:true})],
  ]) await t.test(name, () => {
    const part = sample();
    corrupt(part);
    assert.throws(() => makeAtlas({part}));
  });
});

// The editorial index and the table use the same normalized model. A positive
// cell can identify an account, a variant, a disputed report or an illustration.
const matrix = atlas.episodes;
const rows = matrix.sections.flatMap(section => section.rows);
const episodes = new Map(rows.map(row => [row.id, row]));
const columns = new Map(matrix.columns.map(v => [v.id, v]));
const cells = rows.flatMap(row => row.cells);
const {projectEpisodes,episodeCells} = runInNewContext(
  read('src/assets/js/alexander-episodes.js') + '\n({projectEpisodes,episodeCells})'
);
const sheet = rows.map(r => ({
  id: r.id, group: r.group, search: r.title.toLowerCase(), cells: new Map(Object.entries(r.bySource)),
}));
const versions = new Map(matrix.columns.map(v => [v.id, {node:v.node, manuscript:v.manuscript}]));
const select = filters => projectEpisodes(sheet, versions, {words:[], ...filters});

test('Каждый узел принадлежит одному слою, а старые закладки не создают дубликатов', () => {
  const expected = {'o-eye':'m-eye', 'i-barrier':'m-barrier', 'o-geez-jerusalem':'m-jerusalem'};
  assert.deepEqual(atlas.aliases, expected);
  for (const [id, actual] of Object.entries(atlas.aliases)) {
    assert.ok(!nodes.has(id) && nodes.get(actual).aliases.includes(id));
    assert.equal(nodes.get(actual).layer, 'topic');
  }
  assert.equal(atlas.layers.reduce((n, l) => n + l.count, 0), nodes.size);
  for (const layer of atlas.layers) {
    assert.equal(layer.count, atlas.nodes.filter(n => n.layer === layer.id).length);
  }
  for (const n of atlas.nodes) {
    assert.ok(n.roleName && atlas.layers.some(l => l.id === n.layer), n.id);
    assert.equal(n.layer === 'topic', n.branch === 'motifs' && n.id !== 'motifs', n.id);
    assert.equal(n.layer === 'manuscript', n.branch === 'manuscripts' && n.layer !== 'section', n.id);
    if (n.layer === 'topic') assert.ok(n.matrix?.count, n.id);
    if (n.id === 'ms-antinoopolis') {
      assert.equal(n.layer, 'manuscript');
      assert.deepEqual(new Set(n.links.map(l => l.id)), new Set(['g-race','g-alpha','g-beta']));
      assert.ok(n.links.every(l => l.type === 'hypothesis'));
    } else if (n.layer === 'manuscript') {
      assert.ok(n.links.some(l => l.type === 'witness' && ['text','redaction'].includes(nodes.get(l.id).layer)), n.id);
    }
  }
  for (const [id, layer, branch] of [
    ['g-potter','text','greek'], ['g-composition','text','greek'], ['g-epsilon','redaction','greek'],
    ['wis-seneca','text','latin'], ['l-campaign','text','latin'], ['l-j2','redaction','latin'],
    ['w-prose','text','west'], ['s-rus-serb','redaction','slavic'], ['s-jerusalem','text','slavic'],
    ['o-geez','text','orient'], ['i-ferdowsi','text','islam'], ['f-porus','record','folk'],
    ['s-creatures','topic','motifs'], ['g-bucephalus','topic','motifs'], ['i-advice','topic','motifs'],
    ['g-scenes','topic','motifs'], ['m-treasures','topic','motifs'], ['f-gorgona','topic','motifs'],
    ['i-diving','manuscript','manuscripts'], ['l-metz','manuscript','manuscripts'],
  ]) {
    assert.equal(nodes.get(id).layer, layer, id);
    assert.equal(nodes.get(id).branch, branch, id);
  }
  assert.equal(nodes.get('g-composition').parent, 'g-alpha');
  assert.equal(nodes.get('g-composition').role, 'edition');
  assert.equal(nodes.get('g-anabasis').label, 'Арриан');
  assert.equal(nodes.get('g-life').label, 'Плутарх');
});

test('Фильтры графа по слоям и переходам между ними не отсекают второй конец связи', () => {
  for (const branch of ['', ...atlas.root.children.map(n => n.id)]) {
    for (const layer of ['', ...atlas.layers.map(l => l.id)]) {
      const match = p => (!branch || p.branch === branch) && (!layer || p.layer === layer);
      const group = graph.subset(branch, '', null, layer);
      assert.deepEqual(new Set(group.points), new Set(graph.points.filter(match)));
      for (const [type,target] of [['topics','topic'], ['copies','manuscript'], ['between',null]]) {
        const view = graph.subset(branch, type, null, layer);
        const wanted = graph.lines.filter(({a,b,edge}) => edge && (match(a) || match(b)) &&
          (target ? [a,b].filter(p => p.layer === target).length === 1 : a.branch !== b.branch));
        assert.deepEqual(new Set(view.lines), new Set(wanted), [branch, layer, type].join(' / '));
        assert.deepEqual(new Set(view.points), new Set(wanted.flatMap(l => [l.a,l.b])));
        if (view.points.length) {
          const p = view.points[0];
          const near = graph.subset(branch, type, p, layer);
          assert.deepEqual(new Set(near.lines), new Set(wanted.filter(l => l.a === p || l.b === p)));
        }
      }
    }
  }
  const epsilon = graph.byId.get('g-epsilon');
  assert.ok(graph.subset('greek','topics',epsilon,'redaction').points.some(p => p.id === 'm-jerusalem'));
  assert.ok(graph.subset('greek','copies',epsilon,'redaction').points.some(p => p.id === 'ms-barocci'));
});

test('Указатель v1.2 учтён полностью. Библиографическая позиция 229 не стала событием', () => {
  const index = new Set(rows.flatMap(r => r.index || []));
  assert.equal(index.has(229), false);
  assert.deepEqual(columns.get('julius').index, [229]);
  const all = new Set([...index, ...matrix.columns.flatMap(v => v.index || [])]);
  assert.deepEqual(all, new Set(Array.from({length:270}, (_,i) => i+1)));
  assert.equal(rows.length, matrix.size);
  assert.equal(episodes.size, rows.length);
  assert.equal(columns.size, matrix.columns.length);
  assert.equal(cells.length, matrix.count);
  assert.equal(new Set(rows.map(r => r.title)).size, rows.length);
  assert.equal(new Set(matrix.columns.map(v => v.short)).size, columns.size);
});

test('Каждая ячейка имеет одно свидетельство, точное место и обратную библиографическую ссылку', () => {
  const allowed = new Set(['text','variant','art','doubted','indirect']);
  for (const s of matrix.sections) {
    assert.equal(nodes.get(s.hub).layer, 'topic', s.id);
    for (const row of s.rows) {
      assert.equal(row.group, s.id);
      assert.ok(row.topics.includes(s.hub) && row.links.some(l => nodes.get(l.id).layer === 'topic'), row.id);
      for (const t of row.topics.filter(id => nodes.get(id).layer === 'topic')) {
        assert.ok(nodes.get(t).matrix.ids.split(' ').includes(row.id), t + '/' + row.id);
      }
      assert.ok(row.cells.length && row.cells.length === Object.keys(row.bySource).length);
      for (const c of row.cells) {
        const v = columns.get(c.version), id = row.id + '/' + c.version;
        assert.equal(c, row.bySource[v.id]);
        assert.ok(allowed.has(c.kind) && c.place && c.label && c.detail.trim() && c.caption, id);
        assert.equal(c.kind === 'art', v.family === 'art', id);
        assert.ok(v.books.includes(books.get(c.basis)) && nodes.get(v.node).refs.includes(c.basis), id);
        assert.ok(books.get(c.basis).witnesses.some(w => w.id === v.id && w.node === v.node), id);
        if (c.href) {
          assert.doesNotMatch(c.href, /NaN|undefined|#page=-|#page=0/);
          assert.match(c.href, /^(https?:\/\/|zacher-1\.html#c\d+$)/, id);
        }
      }
    }
  }
  for (const v of columns.values()) {
    assert.equal(v.count, rows.filter(r => r.bySource[v.id]).length);
    assert.ok(v.count > 0);
    if (v.manuscript) assert.equal(edge(v.node, v.manuscript).type, 'witness');
  }
});

test('Переходы к эпизодам разграничивают собственные чтения текста и тематические параллели', () => {
  for (const n of atlas.nodes) {
    const own = matrix.columns.filter(v => v.node === n.id || v.manuscript === n.id);
    if (own.length) assert.ok(n.matrix, n.id);
    if (!n.matrix) continue;
    const url = new URL(n.matrix.href, 'https://example.org/');
    assert.equal(url.hash, '#node-' + n.id);
    const params = url.searchParams;
    assert.equal(params.get('view'), 'motifs');
    const topic = params.get('topic');
    if (topic) assert.equal(n.id, topic);
    const filter = topic ? new Set(n.matrix.ids.split(' ')) : null;
    const view = select({topic:filter, group:params.get('group'), focus:topic});
    assert.equal(view.rows.length, n.matrix.count, n.id);
    if (params.get('episode')) assert.ok(view.rows.some(r => r.id === params.get('episode')), n.id);
    if (own.length) {
      const expected = rows.filter(r => own.some(v => r.bySource[v.id]));
      assert.deepEqual(new Set(view.rows.map(r => r.id)), new Set(expected.map(r => r.id)), n.id);
      assert.ok(own.some(v => v.id === view.cols[0]), n.id);
    }
  }
  assert.equal(nodes.get('l-dindimus').matrix.ids, 'dindimus torch');
  assert.ok(episodes.get('dandamis').links.some(l => l.id === 'l-dindimus'));
  assert.ok(!episodes.get('dandamis').bySource.collatio);
});

test('Отсюда и обратно можно пройти от сюжета к каждому отобранному для графа свидетельству', () => {
  for (const [subject, picks] of Object.entries(parts['versions.yaml'].episodePaths)) {
    assert.equal(nodes.get(subject).layer, 'topic');
    for (const pick of picks) {
      const {id, only} = typeof pick === 'string' ? {id:pick} : pick;
      const row = episodes.get(id);
      assert.ok(row.topics.includes(subject));
      for (const cell of row.cells) {
        if (only && !only.includes(cell.version)) continue;
        const node = columns.get(cell.version).node;
        assert.ok(edge(subject,node) && edge(node,subject), [subject,id,node].join('/'));
      }
    }
  }
  for (const [topic, sources] of [
    ['m-jerusalem',['g-epsilon','g-gamma','g-josephus','o-josephus','o-geez','s-chron','s-rus-serb','w-kent']],
    ['m-alexandria',['g-potter','g-alpha']], ['m-ocean',['wis-seneca']],
    ['m-treasures',['wis-libanius','wis-theon']], ['g-sages',['g-gymnosophists']],
    ['g-bucephalus',['g-life','g-anabasis','o-armenian','g-zonaras','l-epitome','o-geez','f-bucephalus']],
  ]) {
    for (const source of sources) assert.ok(edge(source,topic), topic + '/' + source);
  }
  assert.equal(edge('ms-barocci','g-epsilon').type, 'witness');
  assert.equal(edge('ms-efrosin','s-rus-serb').type, 'witness');
  assert.equal(edge('ms-panoria','s-panoria').type, 'witness');
  assert.equal(edge('ms-getty-130','w-prose').type, 'witness');
  assert.equal(edge('ms-venice','g-gamma').type, 'witness');
  assert.equal(edge('ms-marciana','g-poem').type, 'witness');
  assert.equal(edge('ms-barocci-lambda','g-lambda').type, 'witness');
  assert.equal(edge('ms-rainer','g-potter').type, 'witness');
  assert.equal(edge('l-curtius','w-lucena').type, 'translation');
  assert.equal(edge('ms-getty','w-lucena').type, 'witness');
  assert.equal(edge('ms-oxford','w-paris').type, 'witness');
  for (const [source, manuscript] of [
    ['w-enikel','ms-heidelberg'], ['s-romanian','ms-neagoeanus'],
    ['oe-georgia','ms-geo-19'], ['oe-georgia','ms-geo-28'], ['oe-georgia','ms-geo-123'],
    ['i-secret','ms-bethesda'], ['o-secret','ms-or-10506'], ['i-ahmedi','ms-istanbul'],
    ['o-geez','ms-emda'], ['we-andalus','ms-junta'], ['i-nizami','ms-walters-607'],
    ['o-heb-london','ms-heb-london'], ['o-heb-paris','ms-heb-paris'], ['o-bonfils','ms-heb-bonfils'],
  ]) {
    assert.equal(nodes.get(manuscript).layer, 'manuscript', manuscript);
    assert.equal(edge(source,manuscript).type, 'witness', source);
  }
  assert.equal(edge('ms-geo-19','ms-geo-28').type, 'hypothesis');
  assert.equal(edge('m-gates','o-heb-paris').type, 'compare');
  assert.equal(edge('m-gates','o-bonfils').type, 'motif');
  assert.equal(edge('m-jerusalem','o-bonfils').type, 'motif');
  assert.equal(edge('g-race','o-bonfils').type, 'compare');
  assert.ok(!edge('m-barrier','o-heb-paris'));
  for (const id of ['fleet','portrait']) assert.ok(!episodes.get(id).bySource.bonfils);
  assert.equal(episodes.get('candace').bySource.bonfils.place, '144–145');
  assert.equal(episodes.get('barrier').bySource['heb-london'].kind, 'indirect');
  assert.equal(episodes.get('barrier').bySource['heb-london'].basis, 'o-gate-study');
  assert.equal(episodes.get('barrier').bySource.bonfils.basis, 'o-kazis');
  assert.equal(episodes.get('khidr').bySource['walters-life'].place, '258b');
  assert.equal(episodes.get('mirror').bySource.walters.place, '89b');
  assert.ok(!episodes.get('mirror').bySource['walters-life']);
  assert.equal(episodes.get('descent').bySource.cpg.kind, 'art');
  assert.equal(episodes.get('nations').bySource.emda.kind, 'art');
  assert.equal(edge('m-midas','l-ovid').type, 'motif');
  assert.ok(!edge('m-griffins','oe-samaria')); // Орлы, а не грифоны.
  assert.ok(!edge('m-animals','i-diving')); // Подводная сцена без этих спутников.
  assert.equal(edge('m-treasures','g-life').type, 'compare');
});

test('Прямая ссылка на чтение с каждого ребра открывает заполненную ячейку с нужными концами связи', () => {
  const links = pairs.filter(p => p.edge.example);
  assert.ok(links.length);
  for (const {from, edge:e} of links) {
    const a = from.dataset.key.slice(5), b = e.target.dataset.key.slice(5);
    assert.deepEqual(e.example, edge(b,a).example);
    const target = new URL(e.example.href, 'https://example.org/');
    const topic = target.searchParams.get('topic'), episode = target.searchParams.get('episode');
    const reading = target.searchParams.get('reading'), row = episodes.get(episode);
    assert.equal(target.hash, '#node-' + topic);
    assert.equal(nodes.get(topic).layer, 'topic');
    assert.ok(nodes.get(topic).matrix.ids.split(' ').includes(episode), episode);
    assert.equal(row.title, e.example.title);
    assert.ok(row.bySource[reading]);
    assert.deepEqual(new Set([a,b]), new Set([topic,columns.get(reading).node]));
  }
  assert.match(edge('m-jerusalem','g-epsilon').example.href, /episode=jerusalem&reading=epsilon/);
  assert.match(edge('g-bucephalus','g-life').example.href, /episode=horse&reading=plutarch/);
  assert.match(edge('m-animals','ms-royal-a').example.href, /episode=descent&reading=royal-a/);
});

test('Ключевые места различаются по версиям, языкам и степени достоверности', () => {
  const horse = episodes.get('horse').bySource;
  assert.equal(horse.plutarch.place, '6');
  assert.equal(horse.alpha.place, '1.17');
  assert.equal(horse.epitome.href, 'zacher-1.html#c17');
  assert.ok(!horse.arrian);
  assert.equal(episodes.get('horse-rider').bySource.arrian.place, '5.19');
  assert.equal(horse['royal-a'].kind, 'art');
  assert.equal(horse.ethiopic.kind, 'variant');
  const visit = episodes.get('jerusalem').bySource;
  assert.equal(visit.epsilon.place, '20');
  assert.equal(visit.epsilon.kind, 'indirect');
  assert.equal(visit.epsilon.basis, 'g-magness');
  assert.equal(visit.gamma.place, '2.24.10–13');
  assert.equal(visit.chronicle.place, '38–42');
  assert.equal(visit.zonaras.place, '4.15');
  assert.equal(episodes.get('ocean').bySource.seneca.place, '1.1–4,9');
  assert.equal(episodes.get('riddles').bySource.gymnosophists.place, '2.10–20');
  assert.equal(episodes.get('riddles').bySource.plutarch.place, '64');
  assert.equal(episodes.get('will').bySource.epsilon.basis, 'g-bot');
  assert.match(episodes.get('will').bySource.epsilon.href, /abaris8\.pdf#page=50$/);
  for (const kind of ['text','variant','indirect','art','doubted']) assert.ok(cells.some(c => c.kind === kind));
});

test('На соседних ветвях сохраняются разные произведения, списки и листы', () => {
  for (const [source, copies] of [
    ['w-fragment-a',['ms-greaves']], ['w-dindimus',['ms-oxford']],
    ['w-wars',['ms-ashmole','ms-trinity-213']], ['w-hay-poem',['ms-40732']],
    ['w-prose',['ms-berlin-78','ms-vu20']], ['w-norse',['ms-am519']], ['w-swedish',['ms-d4']],
    ['w-taliesin',['ms-peniarth']], ['we-irish',['ms-ballymote','ms-breac']],
    ['w-irish-letters',['ms-rawl']], ['l-j3',['ms-zwickau']],
    ['s-croatian',['ms-zagreb']], ['s-poland-names',['ms-leonard']],
    ['i-umara',['ms-5928']], ['we-aljamiado',['ms-5254']], ['i-java',['ms-rp262','ms-pba257']],
    ['i-ferdowsi',['ms-shahnama','ms-shah-mountain']],
  ]) {
    for (const id of copies) {
      assert.equal(nodes.get(id).layer, 'manuscript', id);
      assert.equal(edge(id,source).type, 'witness', id);
    }
  }
  assert.deepEqual(nodes.get('w-alliterative').children.map(n => n.id), ['w-fragment-a','w-dindimus','w-wars']);
  assert.equal(nodes.get('w-scots').layer, 'section');
  assert.equal(edge('w-vows','w-buik').direction, 'out');
  assert.ok(!edge('w-buik','ms-40732'));
  assert.ok(!edge('ms-vu20','w-swedish'));
  assert.equal(edge('ms-zwickau','we-quilichinus').type, 'compare');
  assert.deepEqual(episodes.get('torch').cells.map(c => c.version).sort(), ['bonfils','collatio','fragment-b','irish','wars']);
  assert.equal(episodes.get('horse').bySource['fragment-a'].kind, 'indirect');
  assert.equal(episodes.get('horse').bySource.wars.place, '29');
  assert.ok(!episodes.get('will').bySource.wars);
  assert.equal(episodes.get('wise-treasure').bySource['shah-art'].place, '1974.290.32');
  assert.equal(episodes.get('mountain-bird').bySource['shah-bird'].place, '1974.290.33');
  assert.ok(!episodes.get('mountain-bird').bySource['shah-art']);
});

test('Одинаковые сиглы в разных изданиях не смешивают списки и их чтения', () => {
  for (const [source, manuscripts] of [
    ['w-vorau',['ms-vorau']], ['w-strassburg',['ms-strassburg']], ['w-basel',['ms-basel']],
    ['w-nobili-ab',['ms-beinecke','ms-florence-b']], ['w-nobili-cd',['ms-florence-c','ms-florence-d']],
  ]) {
    const n = nodes.get(source);
    assert.equal(n.layer, 'redaction');
    assert.deepEqual(new Set(n.links.filter(l => l.type === 'witness').map(l => l.id)), new Set(manuscripts), source);
  }
  assert.equal(edge('w-enikel','ms-basel').type, 'witness');
  assert.equal(edge('w-enikel','ms-heidelberg').type, 'witness');
  assert.equal(edge('l-j2','w-nobili').direction, 'out');
  assert.equal(edge('l-j3','w-vita').direction, 'out');
  assert.equal(edge('ms-krakow','w-vita').type, 'witness');
  assert.ok(!edge('ms-krakow','w-nobili-ab') && !edge('ms-beinecke','w-vita'));
  assert.equal(columns.get('nobili-a').manuscript, 'ms-beinecke');
  assert.equal(columns.get('nobili-c').manuscript, 'ms-florence-c');
  assert.equal(columns.get('nobili-d').manuscript, 'ms-florence-d');
  const fragment = nodes.get('ms-florence-d').matrix.ids.split(' ');
  assert.deepEqual(new Set(fragment), new Set(['statues','oracle','amazons']));
  assert.ok(fragment.every(id => episodes.get(id).bySource['nobili-d'].kind === 'indirect'));
  assert.ok(!episodes.get('descent').bySource['nobili-d']);
  assert.equal(episodes.get('descent').bySource['nobili-c'].kind, 'variant');
  assert.ok(edge('w-enikel','m-animals').example.href.includes('reading=enikel'));
  assert.ok(!edge('w-nobili','m-animals'));
});

test('У Иосифа Флавия и «Йомы» отдельные адреса и свои основания для сравнения', () => {
  for (const [source, basis] of [['g-josephus','g-josephus'],['o-josephus','o-yoma']]) {
    for (const other of ['m-jerusalem','oe-samaria','o-yosippon']) {
      assert.ok(edge(source,other).books.some(book => book.id === basis), source + '/' + other);
    }
  }
  assert.equal(columns.get('josephus').node, 'g-josephus');
  assert.equal(columns.get('yoma').node, 'o-josephus');
});

test('Каждый персидский лист связан с описанием именно своей миниатюры', () => {
  for (const [text, leaf, basis] of [
    ['i-nizami','ms-khamsa','ms-nizami-water'], ['i-nizami','ms-khamsa-feast','ms-nizami-feast'],
    ['i-ferdowsi','ms-shahnama','ms-shah-brahmins'], ['i-ferdowsi','ms-shah-mountain','ms-shah-bird'],
  ]) assert.deepEqual(edge(text,leaf).books.map(book => book.id), [basis], leaf);
});

test('Записи преданий ведут к общим сюжетам с указанием степени достоверности', () => {
  for (const n of atlas.nodes.filter(n => n.branch === 'folk' && !n.children.length)) {
    assert.ok(n.links.some(l => nodes.get(l.id).layer === 'topic'), n.id);
  }
  assert.equal(episodes.get('settlers').bySource.kalasha.kind, 'doubted');
  assert.equal(edge('f-kalasha','m-lineages').type, 'compare');
  assert.deepEqual(new Set(episodes.get('lake-horse').cells.map(c => c.version)), new Set(['iskanderkul','pamirs']));
  assert.ok(!episodes.get('horse').bySource.pamirs);
  assert.ok(!episodes.get('khidr').bySource.podsho);
  assert.ok(edge('f-podsho-story','m-khidr-guide').example.href.includes('episode=khidr-crossing'));
  assert.ok(!edge('f-podsho-story','m-water'));
  assert.equal(edge('o-yosippon','m-jerusalem').type, 'compare');
  assert.equal(edge('o-methodius','m-gates').type, 'motif');
});

test('Локаторы ведут к нужным книгам и соответствуют положению глав в цифровых изданиях', () => {
  const {chapters} = JSON.parse(read('src/_data/texts/zacher-1.json'));
  for (const cell of cells.filter(c => c.version === 'epitome')) {
    const num = Number.parseInt(cell.place);
    assert.equal(cell.href, 'zacher-1.html#c' + num);
    assert.ok(chapters.some(c => c.chapter === num && c.ru && c.latin && c.en));
  }
  for (const [id, source, url] of [
    ['scales','strassburg','a_str090.htm'], ['ascent','enikel','jan_w019.html'],
    ['horse','nobili','neh2410b2329966.pdf#page=197'],
    ['descent','nobili-c','neh2410b2329966.pdf#page=340'],
    ['porus-letter','nobili-a','350819#page=14'], ['statues','nobili-d','350819#page=2'],
    ['lake-horse','pamirs','Legends-of-the-Pamirs.pdf#page=14'],
    ['lake-horse','iskanderkul','298-2_84.pdf#page=2'],
    ['settlers','kalasha','14572#page=11'],
    ['oracle','alpha','alexander3b.html#17'], ['horse','alpha','alexander1b.html#17'],
    ['horse','syriac','alexander1b.html#s16'], ['horse','ethiopic','neh2305b2705268.pdf#page=119'],
    ['gold-statue','syriac','Budge_Syriac_Alexander.pdf#page=248'],
    ['river-women','syriac','Budge_Syriac_Alexander.pdf#page=249'],
    ['riddles','gymnosophists','Gymnosophisten.pdf#page=8'],
    ['horse','bonfils','kazis_0075_bkmrkdpdf.pdf#page=77'],
    ['jerusalem','bonfils','kazis_0075_bkmrkdpdf.pdf#page=85'],
    ['barrier','heb-paris','content#page=10'],
    ['nations','emda','#page=2'],
    ['torch','irish','AnecdotaV.pdf#page=3'],
    ['fleet','croatian','aleksandrida-pocetak-djela.pdf#page=6'],
    ['horse','wars','warsofalexandera00leoarich.pdf#page=59'],
    ['memorial','wars','warsofalexandera00leoarich.pdf#page=303'],
  ]) assert.ok(episodes.get(id).bySource[source].href.endsWith(url), id + '/' + source);
  assert.ok(matrix.synopsis.length);
  for (const row of matrix.synopsis) {
    assert.equal(episodes.get(row.id), row);
    assert.ok(row.bySource.alpha.href && row.bySource.julius.href);
    const node = nodes.get(row.links[0].id);
    assert.ok(node.matrix.ids.split(' ').includes(row.id), row.id);
  }
});

test('Пустые места группируются в пределах семейства без смещения столбцов', () => {
  const full = [...columns.keys()];
  let physical = 0, filled = 0;
  for (const {id, cells} of sheet) {
    for (const scope of [full, [...full].reverse(), ['alpha', 'julius'], ['epsilon']]) {
      let i = 0;
      for (const {key, entry, span, divider} of episodeCells(scope, columns, cells)) {
        const family = columns.get(key).family;
        assert.equal(scope[i], key, id);
        assert.equal(divider, i === 0 || columns.get(scope[i-1]).family !== family, id);
        assert.equal(entry, cells.get(key), id);
        if (scope === full) {
          physical++;
          if (entry) filled++;
        }
        if (entry || scope.length <= 2) assert.equal(span, 1, id);
        for (const next of scope.slice(i+1, i+span)) {
          assert.equal(columns.get(next).family, family, id);
          assert.ok(!cells.has(next), id);
        }
        i += span;
      }
      assert.equal(i, scope.length, id);
    }
  }
  assert.equal(filled, matrix.count);
  assert.ok(physical < full.length * sheet.length / 2);
});

test('В любой паре «Только общие» даёт пересечение, снятый фильтр даёт объединение', () => {
  const keys = [...columns.keys()];
  const all = select({});
  assert.equal(all.rows.length, matrix.size);
  assert.deepEqual([...all.cols], keys);
  for (const [i, first] of keys.entries()) {
    const one = select({first, second:first, shared:true});
    assert.deepEqual([...one.cols], [first]);
    assert.equal(one.rows.length, columns.get(first).count);
    for (const second of keys.slice(i+1)) {
      const union = select({first, second});
      const both = select({first, second, shared:true});
      const common = rows.filter(r => r.bySource[first] && r.bySource[second]).map(r => r.id);
      assert.deepEqual([...both.rows.map(r => r.id)], common);
      assert.equal(union.rows.length, columns.get(first).count + columns.get(second).count - common.length);
      assert.ok(union.rows.every(r => r.cells.has(first) || r.cells.has(second)));
      assert.deepEqual([...both.cols], [first, second]);
    }
  }
});

test('Закрепление столбцов, переход от рукописи, поиск, пустой результат и снятие фильтра', () => {
  for (const row of sheet) {
    const result = select({pivot:row.id, shared:true});
    assert.deepEqual([...result.cols], [...row.cells.keys()]);
    assert.ok(result.rows.includes(row));
    assert.ok(result.rows.every(r => result.cols.every(k => r.cells.has(k))));
  }
  assert.deepEqual([...select({pivot:'horse',first:'plutarch', second:'arrian'}).cols], ['plutarch','arrian']);
  assert.ok(['serbian','flight-note'].includes(select({focus:'ms-efrosin'}).cols[0]));
  assert.equal(select({words:['укрощение','буцефала'],group:'birth'}).rows[0].id, 'horse');
  assert.equal(select({group:'india',words:['укрощение']}).rows.length, 0);
  assert.equal(select({pivot:'absent',first:'unknown'}).rows.length, matrix.size);
});

test('Сборка отклоняет дубли, неверные адреса, ссылки на чужое издание и вымышленные места', async t => {
  for (const [label, change, reason] of [
    ['повтор узла по старому адресу', p => p.move.aliases = ['g-life'], /Совпадают адреса/],
    ['подпись другого узла', p => p.move.label = '  ПЛУТАРХ  ', /Повтор подписи/],
    ['рукопись в корпусе текстов', p => p.copy.role = 'text', /Несовместимый тип/],
    ['два одинаковых эпизода', p => p.rows.push(p.horse), /повторён id/],
    ['нет свидетельств', p => p.horse.readings = {}, /проверьте чтения/],
    ['несуществующая версия', p => p.horse.readings.unknown = ['1','Описание'], /проверьте чтения/],
    ['неизвестный сюжет', p => p.horse.topics.push('unknown'), /Эпизоды: horse/],
    ['неизвестное издание', p => p.horse.readings.alpha = ['1.17','Укрощение','text','g-dream'], /чужая ссылка/],
    ['неверное место в издании ε', p => p.horse.readings.epsilon[3] = 'g-bot', /horse \/ epsilon/],
    ['неверное место в издании γ', p => {
      p.rows.find(r => r.id === 'jerusalem').readings.gamma[3] = 'g-nolan';
    }, /jerusalem \/ gamma/],
    ['несуществующая глава', p => p.horse.readings.alpha[0] = '3.500', /horse \/ alpha/],
    ['обратный диапазон', p => p.horse.readings.julius[0] = '20–19', /horse \/ julius/],
    ['неверное свидетельство', p => p.serbian.manuscript = 'ms-panoria', /связь с рукописью/],
    ['повтор сиглы', p => p.serbian.short = columns.get('alpha').short, /проверьте свидетельство/],
    ['пересказ издателя за пределами поэмы', p => p.horse.readings.wars[0] = '277', /horse \/ wars/],
    ['перепутанные листы «Шахнаме»', p => {
      p.rows.find(r => r.id === 'mountain-bird').readings['shah-bird'][0] = '1974.290.32';
    }, /mountain-bird \/ shah-bird/],
    ['повтор в синопсисе', p => p.source.synopsis.push('horse'), /повтор в синопсисе/],
    ['нет такого чтения в узкой теме', p => p.source.episodePaths['m-animals'][0].only.push('arrian'), /связь m-animals/],
    ['лишняя связь с сюжетом', p => p.source.episodePaths['m-ocean'].push('horse'), /связь m-ocean/],
  ]) await t.test(label, () => {
    const data = structuredClone(parts);
    const rows = data['episodes.yaml'].episodes, source = data['versions.yaml'];
    const all = Object.values(data).flatMap(f => f.nodes || []);
    change({rows, source, move:all.find(n => n.id === 'm-eye'), copy:all.find(n => n.id === 'ms-leiden'),
      horse:rows.find(r => r.id === 'horse'), serbian:source.witnesses.find(v => v.id === 'serbian')});
    assert.throws(() => makeAtlas(data), reason);
  });
});
