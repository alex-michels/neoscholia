// The static guide and bibliography remain available when this script is disabled.
(() => {
  const records = new Map();
  const get = id => records.get(id) || document.getElementById(id);
  const map = get('map-h'), sky = get('sky'), world = get('world');
  const panel = get('focus-node'), guide = get('guide');
  const entries = Array.from(get('entries').children);
  // With JS, a native fragment must land on the canvas, not reopen the collapsed guide.
  // Without JS the very same anchors point at the printable descriptions.
  const anchors = document.createDocumentFragment();
  for (const n of entries) {
    const anchor = document.createElement('span');
    anchor.id = n.dataset.key = n.id;
    anchor.className = 'map-anchor';
    records.set(n.id, n);
    for (const old of n.querySelectorAll('[data-former]')) {
      records.set(old.id, n);
      old.remove();
    }
    n.removeAttribute('id');
    anchors.append(anchor);
  }
  map.prepend(anchors);
  const filters = get('filters'), query = get('find-book'), kind = get('kind'), branch = get('branch');
  const books = [...document.querySelectorAll('.book-list li')];
  const bookLists = [...document.querySelectorAll('.book-list')];
  // The bibliography holds one complete citation per work. Reuse its text
  // for search and hover without shipping it with every graph edge and cell.
  const citations = new Map(books.map(b => ['#' + b.id, b.querySelector('.citation').textContent]));
  for (const a of document.querySelectorAll('#entries a[href^="#ref-"], #episode-index a[href^="#ref-"]')) {
    a.title = citations.get(a.getAttribute('href'));
  }
  const listTitles = new Map(bookLists.map(l => [l, l.querySelector('h3').textContent.split(' · ')[0]]));
  const backToMap = get('books').querySelector('.section-head .more');
  backToMap.classList.add('map-return');
  backToMap.textContent = 'К карте ↑';
  get('books').classList.add('indexed');
  let highlighted;
  const search = get('find-node'), matches = get('matches');
  const norm = s => s.toLowerCase().replaceAll('ё', 'е').normalize('NFD').replace(/\p{M}/gu, '');
  const index = entries.map(n => [n, norm(n.dataset.label), norm([n.dataset.label,
    n.querySelector('.node-copy > p:not(.kicker)').textContent, n.querySelector('.kicker').textContent,
    ...Array.from(n.querySelectorAll('.node-refs a'), a => a.title)].join(' '))]);
  const key = get('map-key');
  const legend = key.innerHTML;
  const modeWorks = get('show-books'), modeTree = get('show-branches'), modeLinks = get('show-links');
  const modeGraph = get('show-graph'), modeEpisodes = get('show-motifs');
  const network = get('network'), kindFilter = get('net-kind'), hint = get('map-hint');
  const dragHint = hint.textContent;
  const category = { edition: 'Источник', translation: 'Перевод', study: 'Исследование' };
  const make = (tag, cls, label) => {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = label;
    return el;
  };
  const match = (str, words) => words.every(w => str.includes(w));
  const terms = s => norm(s).trim().split(/\s+/);
  const nodeLink = (n, label = n.dataset.label) => {
    const a = document.createElement('a');
    a.href = '#' + n.dataset.key;
    a.textContent = label;
    return a;
  };

  const download = get('export-list');
  const bookIndex = new Map(books.map(b => [b, norm([b.textContent, b.querySelector('.ext-source').href, b.value].join(' '))]));
  // Keep the site's citation style and live URLs, including links to library catalogues.
  download.addEventListener('click', () => {
    const lines = ['Neoscholia · Карта преданий об Александре', 'Библиография · 31 декабря 2026 г.'];
    for (const list of document.querySelectorAll('.book-list:not([hidden])')) {
      lines.push('', list.querySelector('h3').textContent.split(' · ')[0]);
      for (const li of list.querySelectorAll('li:not([hidden])')) {
        const record = li.firstElementChild.cloneNode(true);
        const link = record.querySelector('a');
        if (link) link.textContent = link.href;
        lines.push('', '[' + li.value + '] ' + record.textContent.trim());
      }
    }
    const a = document.createElement('a');
    a.download = 'neoscholia-alexander.txt';
    a.href = URL.createObjectURL(new Blob(['\uFEFF', lines.join('\r\n')], {type:'text/plain;charset=utf-8'}));
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  });
  function filterBooks() {
    const words = terms(query.value);
    let count = 0;
    for (const b of books) {
      b.hidden = (kind.value && b.closest('section').dataset.kind !== kind.value &&
          !(b.hasAttribute('data-parallel') && kind.value !== 'study'))
        || (branch.value && !b.dataset.branches.split(' ').includes(branch.value))
        || !match(bookIndex.get(b), words);
      if (!b.hidden) count++;
    }
    bookLists.forEach(l => {
      const visible = l.querySelectorAll('li:not([hidden])').length;
      l.hidden = !visible;
      const title = l.querySelector('h3');
      const parallel = kind.value && kind.value !== l.dataset.kind;
      title.textContent = (parallel ? 'Издания с переводом' : listTitles.get(l)) + ' · ' + visible;
    });
    download.disabled = !count;
    download.textContent = count === books.length ? 'Скачать библиографию (.txt)' : 'Скачать выборку (.txt)';
    get('found').textContent = count ? 'Показано ' + count + ' из ' + books.length : 'Совпадений нет. Измените запрос или сбросьте фильтры.';
  }
  filters.hidden = false;
  filters.addEventListener('input', filterBooks);
  filters.addEventListener('submit', e => e.preventDefault());
  filters.addEventListener('reset', () => requestAnimationFrame(filterBooks));
  filterBooks();

  function findNodes() {
    matches.replaceChildren();
    matches.hidden = !search.value.trim();
    if (matches.hidden) return;
    const words = terms(search.value);
    const hits = index.filter(([, , text]) => match(text, words));
    hits.sort((a, b) => Number(match(b[1], words)) - Number(match(a[1], words)));
    for (const [n] of hits) {
      const link = nodeLink(n);
      const note = document.createElement('small');
      note.textContent = [get('node-' + n.dataset.parent)?.dataset.label, n.querySelector('.kicker').textContent].filter(Boolean).join(' · ');
      link.append(note);
      matches.append(link);
    }
    if (episodes) episodes.suggestions(words, matches, hits.length && match(hits[0][1], words));
    if (!matches.childElementCount) matches.textContent = 'Нет подходящих узлов или эпизодов. Попробуйте другое слово.';
  }
  search.addEventListener('input', findNodes);
  search.addEventListener('focus', findNodes);
  search.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === 'ArrowDown') {
      e.preventDefault();
      matches.firstElementChild?.[e.key === 'Enter' ? 'click' : 'focus']();
    }
  });
  matches.addEventListener('keydown', e => {
    if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    if (e.key === 'ArrowUp') (e.target.previousElementSibling || search).focus();
    else e.target.nextElementSibling?.focus();
  });
  document.addEventListener('focusin', e => {
    if (!e.target.closest('.atlas-search')) matches.hidden = true;
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.atlas-search')) matches.hidden = true;
  });

  // Read the same relationships as the printable guide. A documented relation
  // takes precedence over a branch when both describe the same pair of nodes.
  const neighbors = new Map(entries.map(n => {
    const edges = new Map();
    for (const row of n.querySelectorAll('.node-cross')) {
      const target = get(row.querySelector('.node-target').hash.slice(1));
      edges.set(target, {
        target, row, type: row.dataset.type, title: row.dataset.title,
        direction: row.dataset.direction, caption: row.querySelector('.relation').textContent,
      });
    }
    function branchEdge(target, up) {
      if (!edges.has(target)) edges.set(target, {
        target, type: 'branch', title: 'Ветвь', caption: up ? '↑ К разделу' : 'Ветвь', up
      });
    }
    n.querySelectorAll('.node-next a').forEach(a => branchEdge(get(a.hash.slice(1)), false));
    if (n.dataset.parent) branchEdge(get('node-' + n.dataset.parent), true);
    return [n, [...edges.values()]];
  }));

  const edgeText = edge => (edge.direction === 'out' ? '→ ' : edge.direction === 'in' ? '← ' : '') + edge.caption;
  const slug = n => n.dataset.key.slice(5);
  let mode = 'branches';
  function address(n, view = mode, via = '', type = '', other = '') {
    const url = new URL(location.href);
    url.hash = n.dataset.key;
    for (const k of ['branch', 'layer', 'near', 'pick', 'topic', 'group', 'source', 'compare', 'shared', 'q', 'episode', 'reading', 'pivot']) url.searchParams.delete(k);
    for (const [k, v] of Object.entries({ view: view === 'branches' ? '' : view, via, type, with: other })) {
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    }
    return url;
  }
  function visit(url, replace = false) {
    if (url.href !== location.href) history[replace ? 'replaceState' : 'pushState'](null, '', url);
  }

  const nextEdges = via => neighbors.get(via).filter(e => e.target !== current);
  function paintEdge(el, edge) {
    el.dataset.type = edge.type;
    el.dataset.branch = edge.target.dataset.branch;
    el.append(make('span', 'relation', edgeText(edge)), make('b', '', edge.target.dataset.label));
  }
  function sourceNote(edge) {
    const block = make('p', 'net-note', '');
    if (edge.row) {
      block.append(edge.row.querySelector('.reason').textContent, ' ');
      for (const link of edge.row.querySelectorAll('.evidence, .ep-example')) block.append(link.cloneNode(true), ' ');
    } else {
      block.textContent = edge.up ? 'К разделу, в который входит эта тема.' : 'Тема входит в выбранный раздел.';
    }
    return block;
  }
  function showNext(edge, button, writeURL, follow = false) {
    const via = edge.target;
    const second = nextEdges(via);
    for (const other of get('first-links').children) other.setAttribute('aria-pressed', String(other === button));
    const a = nodeLink(via);
    a.href = address(via);
    a.className = 'net-via';
    get('step-two').textContent = 'Дальше · ' + second.length;
    get('net-detail').replaceChildren(a, sourceNote(edge));
    const links = get('next-links');
    links.replaceChildren();
    for (const e of second) {
      const target = nodeLink(e.target, '');
      target.href = address(e.target);
      paintEdge(target, e);
      const item = make('div', 'net-item', '');
      item.append(target);
      if (e.row) item.append(sourceNote(e));
      links.append(item);
    }
    if (!second.length) links.append(make('p', 'net-note', 'Конец этого пути. Откройте тему по названию выше или выберите другую связь.'));
    const column = get('next-step');
    column.scrollTop = 0;
    const url = address(current, mode, slug(via), kindFilter.value);
    backToMap.href = url;
    if (writeURL) {
      visit(url, true);
      if (follow && matchMedia('(max-width: 660px)').matches) {
        column.focus({preventScroll:true});
        column.scrollIntoView({block:'start'});
      }
    }
  }
  function listEdges(via, writeURL = false) {
    const edges = neighbors.get(current).filter(e => !kindFilter.value || kindFilter.value === e.type);
    const list = get('first-links');
    list.replaceChildren();
    get('step-one').textContent = 'Первый шаг · ' + edges.length;
    for (const edge of edges) {
      const button = make('button', 'net-choice', '');
      button.type = 'button';
      button.setAttribute('aria-controls', 'next-step');
      paintEdge(button, edge);
      const count = nextEdges(edge.target).length;
      const more = make('span', 'net-count', count + ' ›');
      more.setAttribute('aria-hidden', 'true');
      button.append(more);
      button.onclick = () => showNext(edge, button, true, true);
      list.append(button);
    }
    // Prefer a path with a continuation over a terminal leaf.
    const selected = edges.find(e => slug(e.target) === via)
      || edges.find(e => nextEdges(e.target).some(l => l.row)) || edges[0];
    const button = list.children[edges.indexOf(selected)];
    showNext(selected, button, writeURL);
    const col = list.parentElement;
    col.scrollTop = Math.max(0, button.offsetTop - col.clientHeight / 2);
  }
  function explore(via, type) {
    get('net-title').textContent = current.dataset.label;
    const counts = new Map();
    for (const edge of neighbors.get(current)) {
      const item = counts.get(edge.type) || { label: edge.title, count: 0 };
      item.count++;
      counts.set(edge.type, item);
    }
    kindFilter.replaceChildren(new Option('Все связи', ''));
    for (const [id, {label, count}] of counts) kindFilter.add(new Option(label + ' · ' + count, id));
    kindFilter.hidden = counts.size < 2;
    if (counts.has(type)) kindFilter.value = type;
    listEdges(via);
  }
  kindFilter.onchange = () => listEdges('', true);

  // The overview counts each documented pair once, including same-branch pairs.
  // Never treat tree membership or the proximity of nodes as evidence.
  const crossroads = get('crossroads'), matrix = get('matrix');
  const crossType = get('cross-kind'), first = get('cross-from'), last = get('cross-to');
  const axes = {
    greek: ['Греция', 'Гр.'], latin: ['Латынь', 'Лат.'], west: ['Запад', 'Зап.'],
    slavic: ['Славяне', 'Сл.'], orient: ['Восток', 'Вост.'], islam: ['Искандер', 'Иск.'],
    folk: ['Предания', 'Пр.'], motifs: ['Сюжеты', 'Сюж.'], manuscripts: ['Рукописи', 'Рук.'],
  };
  const branches = neighbors.get(entries[0]).map(e => e.target.dataset.branch);
  const label = id => get('node-' + id).dataset.label;
  const pairs = [];
  for (const [from, edges] of neighbors) {
    for (const edge of edges) {
      if (!edge.row || edge.direction === 'in' || (!edge.direction && slug(from) > slug(edge.target))) continue;
      pairs.push({from, edge, a: from.dataset.branch, b: edge.target.dataset.branch});
    }
  }
  const starts = (p, a) => p.a === a || p.b === a;
  const between = (p, a, b) => (p.a === a && p.b === b) || (p.a === b && p.b === a);
  const crossKinds = new Map();
  for (const {edge} of pairs) crossKinds.set(edge.type, edge.title);
  crossType.add(new Option('Все связи · ' + pairs.length, ''));
  for (const [id, title] of crossKinds) {
    crossType.add(new Option(title + ' · ' + pairs.filter(p => p.edge.type === id).length, id));
  }
  const visiblePairs = () => pairs.filter(p => !crossType.value || p.edge.type === crossType.value);

  function choosePair(a, b, update = true) {
    const all = visiblePairs();
    if (!all.some(p => starts(p,a))) a = all[0].a;
    const adjacent = all.filter(p => starts(p,a));
    if (!adjacent.some(p => between(p,a,b))) {
      const item = adjacent.find(p => p.a !== p.b) || adjacent[0];
      b = item.a === a ? item.b : item.a;
    }
    const selected = adjacent.filter(p => between(p,a,b));
    first.value = a;
    last.replaceChildren();
    for (const id of branches) {
      const count = adjacent.filter(p => between(p,a,id)).length;
      if (count) last.add(new Option(label(id) + ' · ' + count, id));
    }
    last.value = b;
    for (const button of matrix.querySelectorAll('button')) {
      const on = button.dataset.a === a && button.dataset.b === b;
      button.tabIndex = on ? 0 : -1;
      button.setAttribute('aria-pressed', String(on));
    }
    for (const th of matrix.querySelectorAll('th[data-id]')) {
      th.classList.toggle('picked', th.dataset.id === (th.scope === 'row' ? a : b));
    }
    get('cross-title').textContent = (a === b ? label(a) : label(a) + ' × ' + label(b)) + ' · ' + selected.length;
    const list = get('cross-list');
    list.replaceChildren();
    for (const {from, edge} of selected) {
      const link = nodeLink(from);
      link.href = address(from, 'links', slug(edge.target));
      link.textContent += (edge.direction ? ' → ' : ' — ') + edge.target.dataset.label;
      const item = make('div', 'cross-item', '');
      item.dataset.branch = edge.target.dataset.branch;
      item.append(make('span', 'relation', edge.title), link, sourceNote(edge));
      list.append(item);
    }
    get('cross-results').scrollTop = 0;
    const url = address(entries[0], 'links', a, crossType.value, b);
    backToMap.href = url;
    if (update) visit(url, true);
  }
  function overview(a, b, type, update = false) {
    crossType.value = crossKinds.has(type) ? type : '';
    const all = visiblePairs();
    first.replaceChildren();
    matrix.replaceChildren();
    const head = matrix.createTHead().insertRow();
    head.append(make('th', '', 'Ветви'));
    for (const id of branches) {
      if (all.some(p => starts(p,id))) first.add(new Option(label(id), id));
      const th = make('th', '', axes[id]?.[1] || label(id).slice(0,3));
      th.title = label(id);
      th.dataset.id = id;
      th.scope = 'col';
      head.append(th);
    }
    const body = matrix.createTBody();
    for (const id of branches) {
      const row = body.insertRow();
      const th = make('th', '', axes[id]?.[0] || label(id));
      th.scope = 'row';
      th.dataset.id = id;
      th.title = label(id);
      row.append(th);
      for (const other of branches) {
        const cell = row.insertCell();
        const count = all.filter(p => between(p,id,other)).length;
        if (!count) { cell.textContent = '·'; continue; }
        const button = make('button', '', count);
        button.type = 'button';
        button.dataset.a = id;
        button.dataset.b = other;
        button.title = (id === other ? label(id) : label(id) + ' × ' + label(other)) + ' · ' + count;
        button.setAttribute('aria-label', button.title);
        button.setAttribute('aria-controls', 'cross-results');
        button.style.setProperty('--weight', Math.min(42, 4 + Math.sqrt(count) * 8) + '%');
        button.onclick = () => choosePair(id, other);
        cell.append(button);
      }
    }
    choosePair(a || 'greek', b || 'latin', update);
  }
  // Left/right continue on the next populated row. A filter may leave only
  // isolated pairs that have no neighbours in the same row or column.
  matrix.addEventListener('keydown', e => {
    const buttons = [...matrix.querySelectorAll('button')];
    const i = buttons.indexOf(e.target);
    if (i < 0) return;
    let target;
    if (e.key === 'Home') target = buttons[0];
    else if (e.key === 'End') target = buttons.at(-1);
    else if (e.key === 'ArrowLeft') target = buttons[i - 1];
    else if (e.key === 'ArrowRight') target = buttons[i + 1];
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const step = e.key === 'ArrowDown' ? 1 : -1;
      const x = e.target.parentNode.cellIndex;
      for (let y = e.target.closest('tr').rowIndex + step; matrix.rows[y]; y += step) {
        target = matrix.rows[y].cells[x]?.querySelector('button');
        if (target) break;
      }
    } else return;
    e.preventDefault();
    if (target) {
      e.target.tabIndex = -1;
      target.tabIndex = 0;
      target.focus();
    }
  });
  crossType.onchange = () => overview(first.value, last.value, crossType.value, true);
  first.onchange = last.onchange = () => choosePair(first.value, last.value);
  get('all-links').hidden = false;

  // All coordinates live in the scene. The camera moves independently of the nodes.
  let current, positions, camera, scale, fitScale, width, height, spine;
  const skyLabel = sky.getAttribute('aria-label');
  const graph = typeof createAlexanderGraph === 'function' && createAlexanderGraph({
    entries, pairs, axes, crossKinds, get, make, nodeLink, edgeText, neighbors, address, panel, backToMap,
    follow(n, url, replace, fit) {
      visit(url, replace);
      show(n, fit);
    },
    center(p) {
      camera = {x:width/2 - p.gx*scale, y:height/2 - p.gy*scale};
      transform();
    },
  });
  modeGraph.hidden = get('all-graph').hidden = !graph;
  const episodes = typeof createAlexanderEpisodes === 'function' && createAlexanderEpisodes({
    get, make, norm, terms, address, visit, panel, backToMap, setTrail,
  });
  modeEpisodes.hidden = !episodes;
  if (episodes) {
    get('episode-index').hidden = true;
    get('all-episodes').href = '?view=motifs#node-motifs';
  }
  const pointers = new Map();
  let drag, pinch, moved = false;
  const mid = (a,b) => ({x: (a.x+b.x)/2, y: (a.y+b.y)/2});
  const distance = (a,b) => Math.hypot(a.x-b.x, a.y-b.y);
  const point = e => {
    const r = sky.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  function transform() {
    if (mode === 'graph') graph.paint(camera, scale);
    else world.style.transform = 'translate(' + camera.x + 'px,' + camera.y + 'px) scale(' + scale + ')';
    get('fit').textContent = Math.round(scale / fitScale * 100) + '%';
  }
  function zoom(target, anchor) {
    if (!anchor && mode === 'graph') {
      const p = graph.anchor();
      if (p && p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height) anchor = p;
    }
    anchor ||= {x:width/2, y:height/2};
    const limit = mode === 'graph' ? Math.min(24 * fitScale, 14) : 3.5 * fitScale;
    const next = Math.max(.45 * fitScale, Math.min(limit, target));
    camera.x = anchor.x - (anchor.x - camera.x) * next / scale;
    camera.y = anchor.y - (anchor.y - camera.y) * next / scale;
    scale = next;
    transform();
  }
  function draw(n) {
    n.el.style.transform = 'translate(' + n.x + 'px,' + n.y + 'px) translate(-50%, -50%)';
    const center = positions[0];
    if (spine) {
      // On a phone, use a shared trunk in the gutter. A radial line would
      // disappear behind the cards in the preceding rows.
      const last = positions.at(-1);
      spine.setAttribute('d', 'M' + center.x + ',' + center.y + ' V' +
        (last.x === center.x ? last.y - last.el.offsetHeight/2 - 22 : last.y));
    }
    for (const p of n.line ? [n] : positions.slice(1)) {
      if (spine) {
        const side = Math.sign(p.x - center.x);
        const y = side ? p.y : p.y - p.el.offsetHeight/2 - 22;
        p.line.setAttribute('d', 'M' + center.x + ',' + y + ' L' + p.x + ',' + p.y);
        if (p.arrow) {
          const x = side ? p.x - side * (p.el.offsetWidth / 2 + 9) : p.x;
          p.arrow.setAttribute('transform', 'translate(' + x + ',' + (side ? y : y+11) +
            ') rotate(' + ((side ? side < 0 ? 180 : 0 : 90) + (p.reverse ? 180 : 0)) + ') scale(.78)');
        }
        continue;
      }
      const m = mid(center, p);
      const vertical = world.classList.contains('portrait') || p.cap;
      const a = vertical ? {x:center.x, y:m.y} : {x:m.x, y:center.y};
      const b = vertical ? {x:p.x, y:m.y} : {x:m.x, y:p.y};
      p.line.setAttribute('d', 'M' + center.x + ',' + center.y +
        ' C' + a.x + ',' + a.y + ' ' + b.x + ',' + b.y + ' ' + p.x + ',' + p.y);
      if (p.arrow) {
        const angle = Math.atan2(p.y - center.y + b.y - a.y, p.x - center.x + b.x - a.x);
        p.arrow.setAttribute('transform', 'translate(' + m.x + ',' + m.y + ') rotate(' +
          (angle * 180 / Math.PI + (p.reverse ? 180 : 0)) + ')');
      }
    }
  }
  function layout({preserveCamera = false} = {}) {
    if (mode === 'links' || mode === 'motifs') return;
    const oldWidth = width, oldHeight = height;
    width = sky.clientWidth;
    height = sky.clientHeight;
    if (!width || !height) return;
    if (mode === 'graph') {
      // A longer breadcrumb can wrap to another line in full screen. Keep
      // the zoom and the centre of the view when only the height changes.
      const keep = preserveCamera && oldWidth === width && oldHeight && camera;
      if (keep && oldHeight === height) return;
      const frame = graph.frame(width,height);
      if (keep) {
        const next = Math.min(14, frame.scale * scale/fitScale);
        camera.x = width/2 + (camera.x - oldWidth/2)*next/scale;
        camera.y = height/2 + (camera.y - oldHeight/2)*next/scale;
        scale = next;
      } else {
        scale = frame.scale;
        camera = {x:frame.x, y:frame.y};
      }
      fitScale = frame.scale;
      transform();
      return;
    }
    const narrow = width < 600;
    map.classList.toggle('stacked', narrow);
    world.classList.toggle('portrait', narrow);
    const [center, ...rest] = positions;
    const count = rest.length;
    spine?.remove();
    spine = null;
    center.x = center.y = 0;
    if (narrow) {
      const card = Math.min(214, Math.floor((width - 54) / 2));
      world.style.setProperty('--card-width', card + 'px');
      spine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      spine.setAttribute('class', 'spine');
      get('threads').prepend(spine);
      let y = center.el.offsetHeight / 2 + 25;
      for (let i = 0; i < count; i += 2) {
        const left = rest[i], right = rest[i + 1];
        const row = Math.max(left.el.offsetHeight, right?.el.offsetHeight || 0);
        if (!right && i) y += 14;
        left.x = right ? -(card / 2 + 18) : 0;
        left.y = y + row / 2;
        if (right) { right.x = -left.x; right.y = left.y; }
        y += row + 12;
      }
      fitScale = scale = 1;
      camera = {x: width/2, y: center.el.offsetHeight / 2 + 18};
      map.style.setProperty('--stack-height', Math.ceil(camera.y + y + 6) + 'px');
      height = sky.clientHeight;
      positions.forEach(draw);
      transform();
      return;
    }
    height = sky.clientHeight;
    const cap = Math.max(0, Math.min(count - 8, 2));
    const sides = count - cap;
    const rows = Math.ceil(sides / 2);
    const w = Math.max(690, Math.min(width, 940));
    const step = Math.max(94, ...rest.map(n => n.el.offsetHeight + 10));
    const half = center.el.offsetHeight / 2 + 19;
    const h = Math.max(422, rows * step + 24, cap ? 2 * (half + step) + 10 : 0);
    rest.forEach((p, j) => {
      p.cap = j >= sides;
      if (p.cap) {
        p.x = 0;
        p.y = (j === sides ? 1 : -1) * (h/2 - step/2 - 8);
      } else {
        const right = j >= rows;
        const size = right ? sides-rows : rows;
        const progress = size === 1 ? .5 : (right ? j-rows : j)/(size-1);
        p.y = (progress-.5) * (h - step - 24);
        p.x = (right ? 1 : -1) * (w/2 - 114 - 38 * Math.abs(progress-.5));
      }
    });
    const top = Math.min(...positions.map(p => p.y - p.el.offsetHeight/2)) - 13;
    const bottom = Math.max(...positions.map(p => p.y + p.el.offsetHeight/2)) + 13;
    fitScale = scale = Math.min(width / w, height / (bottom-top), 1.12);
    camera = {x: width/2, y: height/2 - (top+bottom)/2 * scale};
    positions.forEach(draw);
    transform();
  }
  function place(n, type, edge) {
    const book = type === 'book';
    const id = book ? n.id : n.dataset.key;
    const el = book ? document.createElement('a') : nodeLink(n);
    if (book) {
      el.href = '#' + id;
      el.title = n.firstElementChild.textContent.trim();
      el.append(make('b', '', n.dataset.short));
    }
    el.className = 'star-node ' + type;
    el.dataset.branch = book ? current.dataset.branch : n.dataset.branch;
    const meta = document.createElement('span');
    const children = n.querySelectorAll('.node-next a').length;
    const tag = book && (n.hasAttribute('data-parallel') ? 'Текст и перевод' : category[n.closest('section').dataset.kind]);
    meta.textContent = book ? tag + ' · № ' + n.value :
      type === 'active' ? 'К описанию ↓' : edge.row ? edge.caption :
      edge.up ? '↑ К разделу' : children ? 'Открыть · ' + children + '  ›' : 'Подробнее  ›';
    if (edge?.row) {
      el.dataset.type = edge.type;
      el.title = edge.row.querySelector('.reason').textContent;
    }
    if (type === 'active') {
      el.href = '#focus-node';
      if (n.dataset.key === 'node-root') el.prepend(get('portrait').content.cloneNode(true));
    }
    el.append(meta);
    let line, arrow;
    if (positions.length) {
      line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      line.setAttribute('class', type);
      line.dataset.branch = el.dataset.branch;
      get('threads').append(line);
      if (edge?.direction) {
        arrow = line.cloneNode(false);
        arrow.setAttribute('class', 'arrowhead');
        arrow.setAttribute('d', 'M-6,-5 L6,0 L-6,5 Z');
        get('threads').append(arrow);
      }
    }
    const p = {id, x:0, y:0, el, line, arrow, reverse: edge?.direction === 'in'};
    positions.push(p);
    get('stars').append(el);
    el.addEventListener('focus', () => {
      if (!el.matches(':focus-visible')) return;
      const box = el.getBoundingClientRect(), view = sky.getBoundingClientRect();
      if (box.left < view.left || box.right > view.right || box.top < view.top || box.bottom > view.bottom) {
        camera = {x:width/2 - p.x*scale, y:height/2 - p.y*scale};
        transform();
      }
    });
  }
  function setTrail(n) {
    current = n;
    modeWorks.replaceChildren('Работы', make('span', '', ' · ' + n.querySelectorAll('.node-refs a').length));
    const trail = get('trail');
    trail.replaceChildren(...n.querySelector('.atlas-path').cloneNode(true).childNodes);
    if (trail.firstElementChild) trail.firstElementChild.textContent = 'Обзор';
    trail.append(make('strong', '', n === entries[0] ? 'Все традиции' : n.dataset.label));
  }
  function show(n, fit = false) {
    setTrail(n);
    const params = new URLSearchParams(location.search);
    plot(params.get('view'), params, fit);
  }
  function plot(view, params = new URLSearchParams(), fit = false) {
    const n = current;
    panel.replaceChildren(n.querySelector('.node-copy').cloneNode(true));
    panel.querySelectorAll('details').forEach(el => el.open = false);
    panel.scrollTop = 0;
    const via = params.get('via'), type = params.get('type'), other = params.get('with');
    const titles = n.querySelectorAll('.node-refs a');
    const wasGraph = mode === 'graph';
    const reading = !!episodes && view === 'motifs';
    mode = ['links', 'books'].includes(view) || (graph && view === 'graph') || reading ? view : 'branches';
    if (mode !== 'motifs') episodes?.hide();
    modeEpisodes.setAttribute('aria-pressed', String(reading));
    get('motif-view').hidden = get('ep-find').hidden = !reading;
    get('map-find').hidden = reading;
    map.classList.toggle('reading-episodes', reading);
    const works = mode === 'books', links = mode === 'links';
    const graphing = mode === 'graph';
    const all = links && current === entries[0];
    modeTree.setAttribute('aria-pressed', String(mode === 'branches'));
    modeWorks.setAttribute('aria-pressed', String(works));
    modeLinks.setAttribute('aria-pressed', String(links));
    modeGraph.setAttribute('aria-pressed', String(graphing));
    get('graph-filters').hidden = get('graph-summary').hidden = !graphing;
    map.classList.toggle('graphing', graphing);
    if (graphing || reading) map.classList.remove('stacked');
    sky.setAttribute('aria-label', graphing ?
      'Граф преданий. Стрелки выбирают узел, Enter подсвечивает связи, плюс и минус меняют масштаб.' : skyLabel);
    sky.hidden = get('zoom-tools').hidden = links || reading;
    network.hidden = !links || all;
    crossroads.hidden = !all;
    panel.hidden = all;
    map.classList.toggle('exploring', links);
    map.classList.toggle('comparing', all);
    hint.textContent = links ? 'Число рядом с темой показывает, сколько путей ведёт дальше.' : dragHint;
    positions = [];
    get('threads').replaceChildren();
    get('stars').replaceChildren();
    pointers.clear();
    drag = pinch = null;
    if (reading) {
      key.textContent = '● Текст   ◐ Вариант   ? Оговорка автора   ◇ По исследованию   ▣ Миниатюра';
      hint.textContent = 'Пустая ячейка — пока нет проверенного места.';
      episodes.show(n, params);
      return;
    }
    if (graphing) {
      key.innerHTML = '<i></i>Дерево <i></i>Связь <b>→</b> Передача текста <i></i>Гипотеза';
      hint.textContent = 'Приближайте кнопкой +, колёсиком с Ctrl или двумя пальцами.';
      const changed = graph.show(n, params);
      if (!wasGraph || changed || fit) layout();
      else { transform(); graph.ensureVisible(); }
      return;
    }
    if (all) {
      key.textContent = 'Откройте пару, чтобы проследить дальнейшие связи. Номера в скобках ведут к источникам.';
      hint.textContent = 'В таблице работают стрелки и Enter.';
      overview(via, other, type);
      return;
    }
    if (links) {
      key.textContent = 'Выберите первый шаг, затем откройте нужную тему или источник.';
      explore(via, type);
      return;
    }
    backToMap.href = address(n);
    const edges = neighbors.get(n);
    const count = works ? titles.length : edges.length;
    map.style.setProperty('--rows', Math.ceil(count / 2));
    place(n, 'active');
    if (works) {
      key.textContent = 'Откройте полную запись по номеру или фамилии.';
      titles.forEach(a => place(get(a.hash.slice(1)), 'book'));
    } else {
      key.innerHTML = legend;
      for (const edge of edges) place(edge.target, edge.direction ? 'direct' :
        edge.row ? 'cross' : edge.up ? 'up' : 'child', edge);
    }
    layout();
  }

  function switchMode(view) {
    if (mode === view && ['graph','motifs'].includes(view)) return;
    if (view === 'motifs') {
      const shortcut = current.querySelector('.node-episodes');
      if (shortcut) {
        visit(new URL(shortcut.href));
        navigate(shortcut.hash);
        return;
      }
      // A card without indexed readings opens the entire index with a
      // matching breadcrumb, not an apparently filtered but unrelated table.
      const all = get('node-motifs');
      visit(address(all, 'motifs'));
      navigate('#node-motifs');
      return;
    }
    visit(address(current, view));
    plot(view);
    if (map.classList.contains('enlarged')) map.scrollTop = 0;
    else if (map.getBoundingClientRect().bottom > innerHeight) map.scrollIntoView();
  }
  modeTree.onclick = () => switchMode('branches');
  modeWorks.onclick = () => switchMode('books');
  modeLinks.onclick = () => switchMode('links');
  modeGraph.onclick = () => switchMode('graph');
  modeEpisodes.onclick = () => switchMode('motifs');
  const step = () => mode === 'graph' ? 1.5 : 1.25;
  get('larger').onclick = () => zoom(scale * step());
  get('smaller').onclick = () => zoom(scale / step());
  get('fit').onclick = layout;
  sky.addEventListener('wheel', e => {
    if (!e.ctrlKey && !map.classList.contains('enlarged')) return;
    e.preventDefault();
    zoom(scale * Math.exp(Math.max(-.35, Math.min(.35, -e.deltaY*.0025))), point(e));
  }, {passive:false});
  sky.addEventListener('keydown', e => {
    if (mode === 'graph' && graph.keys(e)) { e.preventDefault(); return; }
    if (['=', '+', '-'].includes(e.key)) zoom(scale * (e.key === '-' ? 1/step() : step()));
    else if (e.key === '0') layout();
    else if (e.key.startsWith('Arrow')) {
      camera.x += e.key === 'ArrowLeft' ? 45 : e.key === 'ArrowRight' ? -45 : 0;
      camera.y += e.key === 'ArrowUp' ? 45 : e.key === 'ArrowDown' ? -45 : 0;
      transform();
    } else return;
    e.preventDefault();
  });
  sky.addEventListener('dragstart', e => e.preventDefault());
  sky.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    const p = point(e);
    pointers.set(e.pointerId, p);
    const el = e.target.closest('.star-node, .graph-dot, .graph-label, #graph-plane') || sky;
    el.setPointerCapture(e.pointerId);
    if (pointers.size === 1) {
      moved = false;
      drag = { start:p, last:p, node:positions.find(n => n.el === el) };
    } else {
      moved = true;
      drag = null;
      pinch = {distance: distance(...pointers.values()), mid:mid(...pointers.values())};
    }
  });
  sky.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    const p = point(e);
    pointers.set(e.pointerId, p);
    if (pointers.size === 2 && pinch) {
      const center = mid(...pointers.values()), length = distance(...pointers.values());
      camera.x += center.x - pinch.mid.x;
      camera.y += center.y - pinch.mid.y;
      zoom(scale * length / Math.max(1,pinch.distance), center);
      pinch = {mid:center, distance:length};
    } else if (drag && (moved || distance(drag.start,p) >= 5)) {
      // The label that received pointerdown can disappear as the graph pans.
      if (!moved && mode === 'graph') sky.setPointerCapture(e.pointerId);
      moved = true;
      if (drag.node && spine) {
        spine.remove();
        spine = null;
        draw(positions[0]);
      }
      const target = drag.node || camera;
      target.x += (p.x-drag.last.x) / (drag.node ? scale : 1);
      target.y += (p.y-drag.last.y) / (drag.node ? scale : 1);
      drag.last = p;
      if (drag.node) draw(target); else transform();
    }
  });
  function release(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (!pointers.size) drag = null;
  }
  sky.addEventListener('pointerup', release);
  sky.addEventListener('pointercancel', release);
  sky.addEventListener('click', e => {
    if (moved && e.detail > 0) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  const expand = get('expand');
  function enlarge(on) {
    map.classList.toggle('enlarged', on);
    document.documentElement.classList.toggle('atlas-open', on);
    expand.textContent = on ? 'Свернуть' : 'На весь экран';
    expand.setAttribute('aria-pressed', String(on));
    for (const el of [...map.parentElement.children, ...document.body.children]) {
      if (el !== map && !el.contains(map) && el.matches('header, footer, section, details, nav, a')) el.inert = on;
    }
    layout();
  }
  expand.onclick = () => enlarge(!map.classList.contains('enlarged'));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!matches.hidden) { search.focus(); matches.hidden = true; }
    else if (map.classList.contains('enlarged')) { enlarge(false); expand.focus(); }
    else if (mode === 'graph' && sky.contains(e.target)) {
      graph.clear();
      sky.focus({preventScroll:true});
    }
  });

  function navigate(hash, initial = false) {
    const target = get(hash.slice(1));
    // Former local descriptions now share a single topic and URL. Keep old
    // bookmarks and both ends of a saved comparison working after a merge.
    if (entries.includes(target)) {
      const url = new URL(location.href);
      url.hash = target.dataset.key;
      for (const key of ['via', 'with', 'topic']) {
        const id = url.searchParams.get(key);
        const entry = id && records.get('node-' + id);
        if (entry && slug(entry) !== id) url.searchParams.set(key, slug(entry));
      }
      visit(url, true);
    }
    // pushState does not change the browser's CSS :target.
    highlighted?.classList.remove('current-book');
    highlighted?.querySelector('.map-return')?.remove();
    highlighted = null;
    if (entries.includes(target)) {
      matches.hidden = true;
      search.value = '';
      show(target);
      if (map.classList.contains('enlarged')) map.scrollTop = 0;
      else {
        const rect = map.getBoundingClientRect();
        if (initial || rect.top < 0 || rect.bottom > innerHeight) map.scrollIntoView();
      }
      const region = mode === 'motifs' ? get('ep-scroll') : !crossroads.hidden ? crossroads : mode === 'links' ? network : sky;
      region.focus({preventScroll:true});
    } else if (books.includes(target)) {
      episodes?.hide();
      if (map.classList.contains('enlarged')) enlarge(false);
      if (target.hidden) { filters.reset(); filterBooks(); }
      highlighted = target;
      target.classList.add('current-book');
      // The note may cite a work indexed under the other endpoint. Keep a
      // direct route back to the reader's actual selection and active filter.
      const resume = make('a', 'map-return', mode === 'links' ? 'К выбранным связям ↑' : mode === 'motifs' ? 'К эпизоду ↑' : 'К карте ↑');
      resume.href = backToMap.href;
      target.querySelector('.backlinks').prepend(resume);
      target.scrollIntoView({block:'center'});
      target.tabIndex = -1;
      target.focus({preventScroll:true});
    } else if (hash === '#guide' || hash === '#about-atlas') target.open = true;
    else if (!hash || hash === '#map-h') show(entries[0]);
  }
  const routes = '.motif-to, .atlas-examples a, #network a, .book-links a, #all-links, #all-graph, .graph-to, #cross-list a, a.map-return';
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"], ' + routes);
    if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (a.hash === '#focus-node') {
      e.preventDefault();
      panel.focus({preventScroll:true});
      panel.scrollIntoView({block:'nearest'});
      return;
    }
    if (!/^#(node-|ref-|guide$|about-atlas$)/.test(a.hash)) return;
    e.preventDefault();
    let url = new URL(a.href);
    const target = get(a.hash.slice(1));
    if (entries.includes(target) && !a.matches(routes)) {
      const inMap = map.contains(a);
      url = inMap && mode === 'graph' ? graph.linkTo(target, matches.contains(a)) :
        address(target, inMap && mode === 'links' ? 'links' : 'branches');
    }
    visit(url);
    navigate(a.hash);
    if (a.hash === '#guide' || a.hash === '#about-atlas') target.scrollIntoView();
  });
  // Back/forward may change the view while retaining the same fragment.
  window.addEventListener('popstate', () => navigate(location.hash));
  map.hidden = false;
  guide.open = false;
  if (location.hash && location.hash !== '#map-h' && !records.has(location.hash.slice(1))) show(entries[0]);
  navigate(location.hash, true);
  const resize = () => layout({preserveCamera:true});
  new ResizeObserver(resize).observe(sky);
  document.fonts.ready.then(resize);
})();
