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
  key: 'node-' + n.id, branch: n.branch, parent: n.parent, label: n.label, x: n.x, y: n.y,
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
  assert.equal(new Set([...books.values()].map(b => b.short)).size, books.size);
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
