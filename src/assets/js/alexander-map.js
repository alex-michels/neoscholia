// The static guide and bibliography remain available when this script is disabled.
(() => {
  const records = new Map();
  const get = id => records.get(id) || document.getElementById(id);
  const map = get('map-h'), sky = get('sky'), world = get('world');
  const panel = get('focus-node'), guide = get('guide');
  const entries = Array.from(get('entries').children);
  // With JS, a native fragment must land on the canvas, not reopen the collapsed guide.
  // Without JS the very same anchors point at the printable descriptions.
  for (const n of entries) {
    const anchor = document.createElement('span');
    anchor.id = n.dataset.key = n.id;
    anchor.className = 'map-anchor';
    records.set(n.id, n);
    n.removeAttribute('id');
    map.prepend(anchor);
  }
  const filters = get('filters'), query = get('find-book'), kind = get('kind'), branch = get('branch');
  const books = [...document.querySelectorAll('.book-list li')];
  const search = get('find-node'), matches = get('matches');
  const norm = s => s.toLowerCase().replaceAll('ё', 'е').normalize('NFD').replace(/\p{M}/gu, '');
  const index = entries.map(n => [n, norm([n.dataset.label, n.textContent,
    ...Array.from(n.querySelectorAll('.node-refs a'), a => a.title)].join(' '))]);
  const key = get('map-key');
  const legend = key.innerHTML;
  const modeWorks = get('show-books'), modeTree = get('show-branches');
  const match = (str, words) => words.every(w => str.includes(w));
  const terms = s => norm(s).trim().split(/\s+/);
  const nodeLink = (n, label = n.dataset.label) => {
    const a = document.createElement('a');
    a.href = '#' + n.dataset.key;
    a.textContent = label;
    return a;
  };

  const download = get('export-list');
  const bookIndex = new Map(books.map(b => [b, norm(b.textContent)]));
  // Keep the site's citation style and live URLs, including links to library catalogues.
  download.addEventListener('click', () => {
    const lines = ['Neoscholia · Карта преданий об Александре', 'Библиография · декабрь 2026 г.'];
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
      b.hidden = (kind.value && b.closest('section').dataset.kind !== kind.value)
        || (branch.value && !b.dataset.branches.split(' ').includes(branch.value))
        || !match(bookIndex.get(b), words);
      if (!b.hidden) count++;
    }
    document.querySelectorAll('.book-list').forEach(l => l.hidden = !l.querySelector('li:not([hidden])'));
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
    for (const [n, text] of index) {
      if (!match(text, words)) continue;
      const link = nodeLink(n);
      const note = document.createElement('small');
      note.textContent = n.querySelector('.kicker').textContent;
      link.append(note);
      matches.append(link);
    }
    if (!matches.childElementCount) matches.textContent = 'Такого узла нет. Попробуйте другое слово.';
  }
  search.addEventListener('input', findNodes);
  search.addEventListener('focus', findNodes);
  search.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === 'ArrowDown') {
      e.preventDefault();
      matches.firstElementChild?.[e.key === 'Enter' ? 'click' : 'focus']();
    }
  });
  document.addEventListener('focusin', e => {
    if (!e.target.closest('.atlas-search')) matches.hidden = true;
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.atlas-search')) matches.hidden = true;
  });

  // All coordinates live in the scene. The camera moves independently of the nodes.
  let current, positions, camera, scale, fitScale, width, height;
  const pointers = new Map();
  let drag, pinch, moved = false;
  const mid = (a,b) => ({x: (a.x+b.x)/2, y: (a.y+b.y)/2});
  const distance = (a,b) => Math.hypot(a.x-b.x, a.y-b.y);
  const point = e => {
    const r = sky.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  function transform() {
    world.style.transform = 'translate(' + camera.x + 'px,' + camera.y + 'px) scale(' + scale + ')';
    get('fit').textContent = Math.round(scale / fitScale * 100) + '%';
  }
  function zoom(target, anchor = {x: width/2, y:height/2}) {
    const next = Math.max(.45 * fitScale, Math.min(3.5 * fitScale, target));
    camera.x = anchor.x - (anchor.x - camera.x) * next / scale;
    camera.y = anchor.y - (anchor.y - camera.y) * next / scale;
    scale = next;
    transform();
  }
  function draw(n) {
    const {x, y, el, line} = n;
    el.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%, -50%)';
    const center = positions[0];
    const other = line ? [n] : positions.slice(1);
    for (const p of other) {
      const m = mid(center, p);
      p.line.setAttribute('d', 'M' + center.x + ',' + center.y +
        ' C' + m.x + ',' + center.y + ' ' + m.x + ',' + p.y + ' ' + p.x + ',' + p.y);
    }
  }
  function layout() {
    width = sky.clientWidth;
    height = sky.clientHeight;
    if (!width || !height) return;
    const count = positions.length - 1;
    const narrow = width < 555;
    const endCaps = !narrow && count > 8 ? Math.min(count-8,2) : 0;
    const sides = count - endCaps;
    const rows = Math.ceil(sides / 2);
    // Leave the middle row free on a phone. Desktop branches fan out on either side.
    const w = narrow ? 368 : Math.max(690, Math.min(width, 940));
    const step = narrow ? 96 : 102;
    const h = Math.max(narrow ? 532 : 442, rows * step + (narrow ? 156 : 40));
    fitScale = scale = Math.min(width/w, height/h, 1.15);
    camera = {x: width/2, y: height/2};
    world.classList.toggle('portrait', narrow);
    positions.forEach((p, i) => {
      p.x = p.y = 0;
      if (i) {
        const j = i-1;
        if (narrow) {
          const row = Math.floor(j/2), upper = Math.ceil(rows/2);
          p.x = count % 2 && i === count ? 0 : (j % 2 ? 89 : -89);
          p.y = (row < upper ? -1 : 1) * (128 + step * (row < upper ? upper-row-1 : row-upper));
          if (rows % 2) p.y += step/2;
        } else if (j >= sides) {
          p.y = (j === sides ? 1 : -1) * (h/2 - 56);
        } else {
          const right = j >= rows;
          const size = right ? sides-rows : rows;
          const progress = size === 1 ? .5 : (right ? j-rows : j)/(size-1);
          p.y = (progress-.5) * (h-118);
          p.x = (right ? 1 : -1) * (w/2 - 119 - 48 * Math.abs(progress-.5));
        }
      }
    });
    if (narrow && rows % 2) positions[0].y = step/2;
    draw(positions[0]);
    positions.slice(1).forEach(draw);
    transform();
  }
  function place(n, type) {
    const book = type === 'book';
    const id = book ? n.id : n.dataset.key;
    if (positions.some(p => p.id === id)) return;
    const el = book ? document.createElement('a') : nodeLink(n);
    if (book) {
      el.href = '#' + id;
      el.title = n.firstElementChild.textContent.trim();
      const caption = document.createElement('b');
      caption.textContent = n.dataset.short;
      el.append(caption);
    }
    el.className = 'star-node ' + type;
    el.dataset.branch = book ? current.dataset.branch : n.dataset.branch;
    const meta = document.createElement('span');
    const children = n.querySelectorAll('.node-next a').length;
    meta.textContent = book ? 'К записи № ' + n.value + '  ↓' : type === 'up' ? '↑ Выше' : type === 'cross' ? 'См. также' :
      type === 'active' ? 'К описанию ↓' : children ? 'Открыть · ' + children + '  ›' : 'Подробнее  ›';
    if (type === 'active') {
      el.href = '#focus-node';
      if (n.dataset.key === 'node-root') el.prepend(get('portrait').content.cloneNode(true));
    }
    el.append(meta);
    let line;
    if (positions.length) {
      line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      line.setAttribute('class', type);
      line.dataset.branch = n.dataset.branch;
      get('threads').append(line);
    }
    const p = {id, x:0, y:0, el, line};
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
  function show(n) {
    current = n;
    const trail = get('trail');
    trail.replaceChildren(...n.querySelector('.atlas-path').cloneNode(true).childNodes);
    if (trail.firstElementChild) trail.firstElementChild.textContent = 'Обзор';
    const title = document.createElement('strong');
    title.textContent = n.dataset.key === 'node-root' ? 'Все традиции' : n.dataset.label;
    trail.append(title);
    panel.replaceChildren(n.querySelector('.node-copy').cloneNode(true));
    panel.querySelectorAll('details').forEach(el => el.open = false);
    panel.scrollTop = 0;
    plot(false);
  }
  function plot(works) {
    const n = current;
    const titles = n.querySelectorAll('.node-refs a');
    modeTree.setAttribute('aria-pressed', String(!works));
    modeWorks.setAttribute('aria-pressed', String(works));
    modeWorks.textContent = 'Работы · ' + titles.length;
    if (works) key.textContent = 'Выберите работу для перехода к полной записи.';
    else key.innerHTML = legend;
    positions = [];
    get('threads').replaceChildren();
    get('stars').replaceChildren();
    place(n, 'active');
    if (works) {
      titles.forEach(a => place(get(a.hash.slice(1)), 'book'));
      layout();
      return;
    }
    if (n.dataset.parent) place(get('node-' + n.dataset.parent), 'up');
    n.querySelectorAll('.node-next a').forEach(a => place(get(a.hash.slice(1)), 'child'));
    n.querySelectorAll('.node-cross a').forEach(a => place(get(a.hash.slice(1)), 'cross'));
    layout();
  }

  modeTree.onclick = () => plot(false);
  modeWorks.onclick = () => plot(true);
  get('larger').onclick = () => zoom(scale * 1.25);
  get('smaller').onclick = () => zoom(scale / 1.25);
  get('fit').onclick = layout;
  sky.addEventListener('wheel', e => {
    e.preventDefault();
    zoom(scale * Math.exp(Math.max(-.35, Math.min(.35, -e.deltaY*.0025))), point(e));
  }, {passive:false});
  sky.addEventListener('keydown', e => {
    if (['=', '+', '-'].includes(e.key)) zoom(scale * (e.key === '-' ? .8 : 1.25));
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
    const el = e.target.closest('.star-node') || sky;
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
      moved = true;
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
  });

  function navigate(hash, initial = false) {
    const target = get(hash.slice(1));
    if (entries.includes(target)) {
      matches.hidden = true;
      search.value = '';
      show(target);
      if (map.classList.contains('enlarged')) map.scrollTop = 0;
      if (!map.classList.contains('enlarged')) {
        const rect = map.getBoundingClientRect();
        if (initial || rect.top < 0 || rect.bottom > innerHeight) map.scrollIntoView();
      }
      sky.focus({preventScroll:true});
    } else if (books.includes(target)) {
      if (map.classList.contains('enlarged')) enlarge(false);
      if (target.hidden) { filters.reset(); filterBooks(); }
      target.scrollIntoView({block:'center'});
      target.tabIndex = -1;
      target.focus({preventScroll:true});
    } else if (hash === '#guide' || hash === '#about-atlas') target.open = true;
    else if ((!hash || hash === '#map-h') && current !== entries[0]) show(entries[0]);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (a.hash === '#focus-node') {
      e.preventDefault();
      panel.focus({preventScroll:true});
      panel.scrollIntoView({block:'nearest'});
      return;
    }
    if (!/^#(node-|ref-|guide$|about-atlas$)/.test(a.hash)) return;
    e.preventDefault();
    if (a.hash !== location.hash) history.pushState(null, '', a.hash);
    navigate(a.hash);
    if (a.hash === '#guide' || a.hash === '#about-atlas') get(a.hash.slice(1)).scrollIntoView();
  });
  window.addEventListener('hashchange', () => navigate(location.hash));
  map.hidden = false;
  guide.open = false;
  show(entries[0]);
  new ResizeObserver(layout).observe(sky);
  navigate(location.hash, true);
})();
