// The guide is the only source of edges. A tree edge can coexist with a
// documented relationship; only the two directions of the latter are merged.
class AtlasGraph {
  constructor(entries, pairs) {
    this.points = entries.map(n => ({
      entry: n, id: n.dataset.key.slice(5), branch: n.dataset.branch, layer: n.dataset.layer,
      label: n.dataset.label, parent: n.dataset.parent,
      x: +n.dataset.x, y: +n.dataset.y, lines: [],
    }));
    this.byId = new Map(this.points.map(p => [p.id, p]));
    this.lines = [];
    const connect = (a, b, type, edge) => {
      const line = {a, b, type, edge};
      this.lines.push(line);
      a.lines.push(line);
      b.lines.push(line);
    };
    for (const p of this.points) {
      if (p.parent) connect(this.byId.get(p.parent), p, 'branch');
    }
    const point = n => this.byId.get(n.dataset.key.slice(5));
    for (const {from, edge} of pairs) connect(point(from), point(edge.target), edge.type, edge);
  }

  // The cross-branch filter includes the other endpoint, even if it is
  // outside the chosen branch. A normal branch filter shows only its interior.
  subset(branch, type, focus = null, layer = '') {
    const inside = p => (!branch || p.branch === branch) && (!layer || p.layer === layer);
    const across = type === 'topics' ? 'topic' : type === 'copies' ? 'manuscript' : '';
    const lines = this.lines.filter(({a, b, edge, type: kind}) => {
      if (focus && focus !== a && focus !== b) return false;
      if (across) {
        return edge && (a.layer === across) !== (b.layer === across) && (inside(a) || inside(b));
      }
      if (type === 'between') return edge && a.branch !== b.branch && (inside(a) || inside(b));
      return inside(a) && inside(b) && (!type || (type === 'sources' ? edge : kind === type));
    });
    const endpoints = new Set(lines.flatMap(l => [l.a, l.b]));
    const points = this.points.filter(p => !type && !focus ? inside(p) : p === focus || endpoints.has(p));
    return {points, lines};
  }
}

function createAlexanderGraph({entries, pairs, axes, crossKinds, get, make, nodeLink, edgeText,
                                 neighbors, address, follow, center, panel, backToMap}) {
  const model = new AtlasGraph(entries, pairs);
  const {points, lines, byId} = model;
  const root = points[0];
  const extent = key => {
    const values = points.map(p => p[key]);
    return Math.max(1, Math.max(...values) - Math.min(...values));
  };
  const aspect = extent('x')/extent('y');
  const sky = get('sky'), plane = get('graph-plane');
  const wireLayer = get('graph-lines'), dotLayer = get('graph-nodes'), texts = get('graph-labels');
  const branch = get('graph-branch'), kind = get('graph-type'), near = get('graph-near');
  const layer = get('graph-layer');
  const reset = get('graph-reset'), summary = get('graph-summary');
  const pointFor = n => byId.get(n.dataset.key.slice(5));
  const other = (line, p) => line.a === p ? line.b : line.a;
  const incident = (l,p) => l.a === p || l.b === p;
  const isHub = p => p.id === p.branch;
  const svg = (tag, cls, parent) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (cls) el.setAttribute('class', cls);
    parent.append(el);
    return el;
  };
  const button = (text, fn) => {
    const el = make('button', '', text);
    el.type = 'button';
    el.onclick = fn;
    return el;
  };
  let selection, nearby, view, scope, hovered, cursor;
  let width, height, zoomLevel, sizedView;
  const state = () => ({branch: branch.value, layer: layer.value, type: kind.value, near: nearby});

  function graphURL(p, options = state()) {
    const url = address((p || root).entry, 'graph', '', options.type);
    if (options.branch) url.searchParams.set('branch', options.branch);
    if (options.layer) url.searchParams.set('layer', options.layer);
    if (p && options.near) url.searchParams.set('near', '1');
    // #node-root alone means "show everything", as it does in the matrix.
    if (p === root) url.searchParams.set('pick', '1');
    return url;
  }
  function linkTo(n, fromSearch) {
    const p = pointFor(n);
    if (p === root && !fromSearch) return graphURL(null, {});
    return graphURL(p, scope.points.includes(p) ? state() : {});
  }
  function choose(p, replace = false, options = state(), fit = false) {
    follow((p || root).entry, graphURL(p, options), replace, fit);
  }
  function filter() {
    const next = model.subset(branch.value, kind.value, null, layer.value);
    const keep = next.points.includes(selection) ? selection : null;
    choose(keep, true, state(), true);
  }
  branch.onchange = layer.onchange = kind.onchange = filter;
  near.onclick = () => choose(selection, true, {...state(), near: !nearby}, true);
  reset.onclick = () => choose(null, false, {}, true);
  for (const [type,title] of crossKinds) kind.add(new Option(title, type));

  function directory() {
    panel.replaceChildren(get('graph-guide').content.cloneNode(true));
    for (const b of panel.querySelectorAll('.graph-branches button')) {
      const id = b.dataset.branch;
      const count = view.points.filter(p => p.branch === id).length;
      b.append(make('span', '', count));
      b.setAttribute('aria-pressed', String(id === branch.value));
      b.onclick = () => {
        branch.value = branch.value === id ? '' : id;
        filter();
        panel.querySelector('[data-branch="' + id + '"]').focus({preventScroll:true});
      };
    }
    const sources = view.lines.filter(l => l.edge).length;
    panel.querySelector('.graph-counts').append(
      make('span', '', 'Связи с источниками · ' + sources),
      make('span', '', 'Дерево разделов · ' + (view.lines.length - sources))
    );
  }

  function details(p, direct) {
    const copy = panel.querySelector('.node-copy');
    const top = make('div', 'graph-focus', '');
    top.append(button('Снять выбор ×', () => { choose(null); sky.focus({preventScroll:true}); }));
    if (direct.length < p.lines.length) {
      top.append(button('Все линии узла · ' + p.lines.length, () => {
        choose(p, false, {}, true);
        sky.focus({preventScroll:true});
      }));
    }
    copy.prepend(top);
    // Keep references and explanatory text. Replace the unfiltered branch
    // and relation lists with the precise set of highlighted lines.
    copy.querySelectorAll('.node-next, .node-cross, h4').forEach(el => el.remove());
    const list = make('div', 'graph-adjacent', '');
    list.append(make('h4', '', 'Выделенные линии · ' + direct.length));
    const groups = new Map();
    for (const line of direct) {
      const target = other(line, p);
      const item = make('div', 'graph-related', '');
      item.dataset.branch = target.branch;
      item.onpointerenter = e => { if (e.pointerType === 'mouse') preview(target); };
      item.onpointerleave = item.onfocusout = () => preview(null);
      item.onfocusin = () => preview(target);
      const a = nodeLink(target.entry);
      a.href = graphURL(target);
      a.className = 'graph-to';
      if (line.edge) {
        const e = neighbors.get(p.entry).find(l => l.target === target.entry);
        const row = e.row.cloneNode(true);
        row.querySelector('.node-target').replaceWith(a);
        row.querySelector('.relation').textContent = edgeText(e);
        item.append(row);
      } else {
        const label = p === line.a ? 'В этом разделе' : 'К разделу';
        item.append(make('span', 'relation', label), a);
      }
      const group = line.edge ? target.layer : 'branch';
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(item);
    }
    for (const id of ['topic', 'redaction', 'text', 'manuscript', 'record', 'section', 'branch']) {
      const items = groups.get(id);
      if (!items) continue;
      const title = id === 'branch' ? 'Дерево разделов' : [...layer.options].find(o => o.value === id).text;
      const block = make('details', 'graph-group', '');
      block.open = true;
      block.append(make('summary', '', title + ' · ' + items.length), ...items);
      list.append(block);
    }
    copy.querySelector('.node-refs').before(list, make('h4', '', 'Литература'));
  }

  function build() {
    for (const l of lines) {
      const directed = l.edge?.direction === 'out';
      l.el = svg('g', '', wireLayer);
      l.el.dataset.type = l.type;
      l.el.dataset.from = l.a.id;
      l.el.dataset.to = l.b.id;
      l.el.dataset.branch = l.b.branch;
      l.path = svg('path', 'graph-wire', l.el);
      if (directed) {
        l.el.classList.add('directed');
        l.arrow = svg('path', 'graph-arrow', l.el);
        l.arrow.setAttribute('d', 'M-4,-3.25 L4,0 -4,3.25 -2.4,0Z');
      }
    }
    for (const p of points) {
      p.el = svg('g', 'graph-dot', dotLayer);
      p.el.dataset.point = p.id;
      p.el.dataset.layer = p.layer;
      p.el.dataset.branch = p.branch;
      p.el.setAttribute('role', 'button');
      p.el.setAttribute('aria-label', p.label);
      p.el.setAttribute('aria-controls', 'focus-node');
      p.el.classList.toggle('hub', isHub(p));
      p.el.classList.toggle('section-dot', !!p.entry.querySelector('.node-next'));
      p.hit = svg('circle', 'graph-hit', p.el);
      p.ring = svg('circle', 'graph-ring', p.el);
      p.dot = svg('circle', 'graph-core', p.el);
      if (p === root) {
        p.portrait = svg('image', '', p.el);
        p.portrait.setAttribute('href', get('portrait').content.querySelector('img').src);
      }
    }
  }

  function show(n, params) {
    if (!dotLayer.childElementCount) build();
    const previous = view;
    selection = n !== root.entry || params.get('pick') === '1' ? pointFor(n) : null;
    branch.value = params.get('branch') || '';
    layer.value = params.get('layer') || '';
    if (layer.selectedIndex < 0) layer.selectedIndex = 0;
    kind.value = params.get('type') || '';
    if (branch.selectedIndex < 0) branch.selectedIndex = 0;
    if (kind.selectedIndex < 0) kind.selectedIndex = 0;
    scope = model.subset(branch.value, kind.value, null, layer.value);
    if (selection && !scope.points.includes(selection)) {
      branch.value = kind.value = layer.value = '';
      scope = model.subset('', '');
    }
    nearby = !!selection && params.get('near') === '1';
    view = nearby ? model.subset(branch.value, kind.value, selection, layer.value) : scope;
    near.disabled = !selection;
    near.setAttribute('aria-pressed', String(nearby));
    hovered = null;
    cursor = selection || byId.get(branch.value) || view.points[0];
    if (!view.points.includes(cursor)) cursor = view.points[0];
    const visible = new Set(view.points), included = new Set(view.lines);
    // When the filter removes branch headings, identify the most connected
    // remaining topic in each branch. The ranking is local to this selection.
    const leaders = new Map();
    for (const p of view.points) {
      p.degree = p.lines.filter(l => included.has(l)).length;
      const best = leaders.get(p.branch);
      if (!best || p.degree > best.degree) leaders.set(p.branch, p);
    }
    for (const p of view.points) {
      p.exemplar = !visible.has(byId.get(p.branch)) && leaders.get(p.branch) === p;
    }
    plane.classList.toggle('filtered', !!kind.value || !!layer.value || !!branch.value);
    plane.classList.toggle('sparse', view.lines.length <= 45);
    for (const l of lines) {
      l.el.style.display = included.has(l) ? '' : 'none';
    }
    for (const p of points) {
      p.el.style.display = visible.has(p) ? '' : 'none';
      p.el.tabIndex = p === cursor ? 0 : -1;
      p.el.setAttribute('aria-pressed', String(selection === p));
    }
    const direct = selection ? selection.lines.filter(l => included.has(l)) : [];
    const chosen = selection ? selection.label + ' · ' + direct.length + ' ↓' : null;
    summary.textContent = chosen || 'Узлы · ' + view.points.length + '   Линии · ' + view.lines.length;
    summary.title = selection ? 'К описанию и выделенным связям' : 'К списку ветвей';
    summary.setAttribute('aria-label', summary.title + '. ' + summary.textContent);
    get('graph-empty').hidden = !!view.points.length;
    if (selection) details(selection, direct);
    else directory();
    backToMap.href = graphURL(selection);
    emphasize();
    return !previous || previous.points.length !== view.points.length ||
      previous.points.some((p,i) => view.points[i] !== p) ||
      previous.lines.length !== view.lines.length || previous.lines.some((l,i) => view.lines[i] !== l);
  }

  function emphasize() {
    const picked = selection || hovered;
    const adjacent = new Set();
    plane.classList.toggle('highlighting', !!picked);
    for (const l of view.lines) {
      const lit = picked && incident(l, picked);
      l.el.classList.toggle('lit', !!lit);
      l.el.classList.toggle('examined', !!(lit && selection && hovered && hovered !== selection && incident(l,hovered)));
      if (lit) {
        adjacent.add(other(l, picked));
        wireLayer.append(l.el);
      }
    }
    for (const p of view.points) {
      p.related = adjacent.has(p);
      p.el.classList.toggle('related', p.related);
      p.el.classList.toggle('lit', p === picked || p.related);
      p.el.classList.toggle('preview', p === hovered);
    }
  }

  // In the neighbour-only view, separate spokes that would otherwise lie
  // on top of each other. Preserve their clockwise order from the full map.
  function spreadNeighbors() {
    const around = view.points.filter(p => p !== selection);
    const angle = p => Math.atan2(p.gy - selection.gy, p.gx - selection.gx);
    around.sort((a,b) => angle(a) - angle(b));
    const rx = Math.max(12, width/2 - Math.min(width*.21, 100));
    const ry = Math.max(12, height/2 - Math.min(height*.21, 62));
    if (around.length === 1) {
      selection.gx = -rx*.66;
      around[0].gx = -selection.gx;
      selection.gy = around[0].gy = 0;
    } else {
      selection.gx = selection.gy = 0;
      around.forEach((p,i) => {
        const a = (i + (around.length % 2 ? .5 : 0)) * 2 * Math.PI / around.length - Math.PI;
        p.gx = rx * Math.cos(a);
        p.gy = ry * Math.sin(a);
      });
    }
    return {scale:1, x:width/2, y:height/2};
  }

  function frame(w,h) {
    width = w;
    height = h;
    sizedView = null;
    // Keep the full titles in the directory and in the native option list.
    // A long selected label otherwise ends under the arrow on narrow screens.
    for (const opt of branch.options) {
      const short = axes[opt.value]?.[0];
      opt.label = opt.selected && short && branch.clientWidth < 240 ? short : opt.text;
    }
    branch.title = branch.selectedOptions[0].text;
    for (const opt of layer.options) {
      opt.label = opt.selected && opt.value === 'record' && layer.clientWidth < 215 ? 'Предания' : opt.text;
    }
    layer.title = layer.selectedOptions[0].text;
    for (const opt of kind.options) {
      const short = {sources:'С источниками',branch:'Только дерево',topics:'С сюжетами',copies:'С рукописями',between:'Между ветвями'}[opt.value];
      opt.label = opt.selected && short && kind.clientWidth < 200 ? short : opt.text;
    }
    kind.title = kind.selectedOptions[0].text;
    const rotated = h > w * 1.14;
    // Let the page aspect ratio affect layout, not the active filters.
    const ratio = (w-62) / Math.max(1,h-64) * (rotated ? aspect : 1/aspect);
    const kx = Math.min(1.22, Math.max(1,ratio));
    const ky = Math.min(1.22, Math.max(1,1/ratio));
    const xs = [], ys = [];
    for (const p of view.points) {
      p.gx = (rotated ? -p.y : p.x) * kx;
      p.gy = (rotated ? p.x : p.y) * ky;
      xs.push(p.gx);
      ys.push(p.gy);
    }
    if (nearby && view.points.length > 1) return spreadNeighbors();
    const bounds = a => a.length ? [Math.min(...a), Math.max(...a)] : [-1,1];
    const [left,right] = bounds(xs), [top,bottom] = bounds(ys);
    const padX = Math.min(w * .095, view.points.length < 36 ? 88 : 31);
    const padY = Math.min(h * .09, 32);
    const sx = (w-2*padX)/Math.max(1,right-left);
    const sy = (h-2*padY)/Math.max(1,bottom-top);
    const fitted = Math.min(3.5, sx, sy);
    return {scale:fitted, x: (w-(right+left)*fitted)/2, y: (h-(bottom+top)*fitted)/2};
  }

  // A line through a third node could suggest a false relationship. Prefer
  // a shallow curve and place each arrowhead in a gap along its tangent.
  function curve(l, scale) {
    const {a,b} = l;
    const dx = b.gx - a.gx, dy = b.gy - a.gy;
    const d = Math.hypot(dx,dy) || 1;
    const dual = a.parent === b.id || b.parent === a.id;
    let bend = l.edge ? Math.min(44, d*.12) + (dual ? 12 : 0) : 0;
    if (l.arrow && !sizedView) {
      const needed = view.lines.length <= 45 ? 10 : 8;
      const extra = Math.min(d, 18/scale);
      let best = -Infinity;
      // Try both sides of the chord. The opening angle and the number of
      // samples are bounded even on a full-screen, highly magnified graph.
      for (const offset of [bend, -bend, bend+extra, -bend-extra, bend+extra*.5, -bend-extra*.5]) {
        for (const t of [.55,.45,.65,.35,.75,.25,.5]) {
          const shift = 2*t*(1-t)*offset/d;
          const x = a.gx + t*dx - shift*dy, y = a.gy + t*dy + shift*dx;
          let space = Infinity;
          for (const p of view.points) {
            space = Math.min(space, Math.hypot(p.gx-x,p.gy-y)*scale - p.r);
          }
          if (space > best) {
            best = space;
            bend = offset;
            const slope = 2*(1-2*t)*bend/d;
            const angle = Math.atan2(dy + slope*dx,dx - slope*dy);
            l.tip = {x,y,angle,bend,space:space/scale};
          }
          if (best >= needed) break;
        }
        if (best >= needed) break;
      }
    }
    if (l.tip) {
      bend = l.tip.bend;
      l.tip.r = Math.max(2.4, Math.min(view.lines.length <= 45 ? 8 : 6, l.tip.space * scale - .6));
      l.arrow.setAttribute('transform', 'translate(' + l.tip.x + ',' + l.tip.y + ') rotate(' +
        l.tip.angle*180/Math.PI + ') scale(' + l.tip.r/(5.3*scale) + ')');
    }
    if (sizedView) return;
    const x = (a.gx+b.gx)/2 - dy/d*bend, y = (a.gy+b.gy)/2 + dx/d*bend;
    l.path.setAttribute('d', 'M' + a.gx + ',' + a.gy + ' Q' + x + ',' + y + ' ' + b.gx + ',' + b.gy);
  }
  function sizeDot(p, scale) {
    // Limit both the smallest hit target and the largest mark at high zoom.
    const r = p === root ? Math.max(10, Math.min(31, 33*scale)) :
      isHub(p) ? Math.min(11, 13*scale) :
      Math.max(2.4, Math.min(9, (p.el.classList.contains('section-dot') ? 8.7 : 5.9) * Math.pow(scale,.67)));
    p.r = r;
    p.el.setAttribute('transform', 'translate(' + p.gx + ',' + p.gy + ') scale(' + (1/scale) + ')');
    p.hit.setAttribute('r', Math.max(r+2, Math.min(17, 14*scale)));
    p.dot.setAttribute('r', r);
    p.ring.setAttribute('r', r + Math.min(4, Math.max(2, 4*scale)));
    if (p.portrait) {
      const side = r * 1.59;
      p.portrait.setAttribute('x', -side/2);
      p.portrait.setAttribute('y', -side/2);
      p.portrait.setAttribute('width', side);
      p.portrait.setAttribute('height', side);
    }
  }
  function paint(camera, scale) {
    const transform = 'translate(' + camera.x + ',' + camera.y + ') scale(' + scale + ')';
    wireLayer.setAttribute('transform', transform);
    dotLayer.setAttribute('transform', transform);
    if (sizedView !== view || zoomLevel !== scale) {
      for (const p of view.points) sizeDot(p, scale);
      for (const l of view.lines) curve(l, scale);
      zoomLevel = scale;
      sizedView = view;
    }
    for (const l of view.lines) {
      if (!l.tip) continue;
      l.tip.sx = camera.x + l.tip.x*scale;
      l.tip.sy = camera.y + l.tip.y*scale;
    }
    for (const p of view.points) {
      p.sx = camera.x + p.gx*scale;
      p.sy = camera.y + p.gy*scale;
    }
    showLabels();
  }

  // Lay out labels in screen pixels. Check the actual width of the Russian
  // title, offer a two-line alternative, and reserve every visible node first.
  const pen = document.createElement('canvas').getContext('2d');
  const widths = new Map();
  function measure(label) {
    const key = pen.font + label;
    if (!widths.has(key)) widths.set(key, Math.ceil(pen.measureText(label).width));
    return widths.get(key);
  }
  function splitLabel(label) {
    const words = label.split(' ');
    let parts, best = Infinity;
    for (let i=1; i<words.length; i++) {
      const pair = [words.slice(0,i).join(' '), words.slice(i).join(' ')];
      const w = Math.max(...pair.map(measure));
      if (w < best) { parts = pair; best = w; }
    }
    return parts;
  }
  const directions = Array.from({length:32}, (_,i) => [Math.cos(i*Math.PI/16), Math.sin(i*Math.PI/16)]);
  function placeLabel(p, label, size, rank, taken) {
    let spot, best = Infinity;
    const d = p.r + (rank >= 4 ? 6 : 3);
    const variants = [[label]];
    if (measure(label) > 85 && label.includes(' ')) variants.push(splitLabel(label));
    const hub = rank === 3 && isHub(p) && p !== root;
    const vx = p.sx - width/2, vy = p.sy - height/2;
    const length = Math.hypot(vx,vy) || 1;
    for (const parts of variants) {
      const w = Math.max(...parts.map(measure))/2 + (rank >= 5 ? 5 : 3);
      const h = (parts.length - 1) * (size+5)/2 + size/2 + 3;
      const tryAt = (x,y) => {
        if (x-w < 2 || x+w > width-2 || y-h < 2 || y+h > height-2) return;
        const dx = x-p.sx, dy = y-p.sy;
        const distance = Math.hypot(dx,dy);
        // Prefer short leaders, and the outer side of a branch on the overview.
        const cost = distance + (parts.length-1) * 13 - (hub ? .48*(dx*vx+dy*vy)/length : 0);
        if (cost >= best || taken.some(t => Math.abs(x-t.x)<w+t.w && Math.abs(y-t.y)<h+t.h)) return;
        const endX = Math.max(x-w,Math.min(x+w,p.sx)), endY = Math.max(y-h,Math.min(y+h,p.sy));
        spot = {x,y,w,h,parts,endX,endY};
        best = cost;
      };
      tryAt(p.sx,p.sy+d+h);
      tryAt(p.sx,p.sy-d-h);
      tryAt(p.sx+w+d,p.sy);
      tryAt(p.sx-w-d,p.sy);
      if (rank < 3 || (!hub && best < 26)) continue;
      const limit = rank > 4 ? 185 : rank === 4 ? 111 : 134;
      for (let r=15; r < limit && r*(hub ? .52 : 1) < best; r+=7) {
        for (const [x,y] of directions) tryAt(p.sx+r*x, p.sy+r*y);
      }
      // A tiny phone may only have a narrow free margin for a heading.
      if (!spot && width < 410 && (hub || rank >= 5)) {
        for (let y=h+2; y<=height-h-2; y+=6) {
          for (let x=w+2; x<=width-w-2; x+=6) {
            if (Math.hypot(x-p.sx,y-p.sy) <= limit) tryAt(x,y);
          }
        }
      }
    }
    return spot;
  }
  function showLabels() {
    const size = width < 525 ? 12 : 13;
    pen.font = '600 ' + size + 'px system-ui, sans-serif';
    const onScreen = view.points.filter(p => p.sx >= -p.r && p.sy >= -p.r && p.sx <= width+p.r && p.sy <= height+p.r);
    const taken = onScreen.map(p => ({x:p.sx, y:p.sy, w:p.r+2, h:p.r+2}));
    for (const {tip} of view.lines) {
      if (tip) taken.push({x:tip.sx,y:tip.sy,w:tip.r,h:tip.r});
    }
    const keyboard = cursor?.el.matches(':focus-visible') && cursor;
    const priority = p => p === hovered || p === keyboard ? 6 : p === selection ? 5 :
      p.related ? 4 : isHub(p) || (!selection && (p.exemplar || view.points.length <= 18)) ? 3 :
        p.el.classList.contains('section-dot') ? 2 : 1;
    const candidates = onScreen.filter(p =>
      priority(p) >= 3 || (view.points.length < 45 && !selection) ||
      zoomLevel >= (priority(p) === 2 ? 1.05 : 1.5));
    candidates.sort((a,b) => priority(b) - priority(a) ||
      Number(a === root) - Number(b === root) || b.degree - a.degree);
    const labels = document.createDocumentFragment();
    for (const p of candidates) {
      const rank = priority(p);
      const short = axes[p.id]?.[0];
      const label = short && rank < 4 && zoomLevel < 1.7 ? short : p.label;
      const spot = placeLabel(p, label, size, rank, taken);
      if (!spot) continue;
      taken.push(spot);
      const el = svg('g', 'graph-label', labels);
      el.dataset.point = p.id;
      el.dataset.branch = p.branch;
      el.classList.toggle('important', rank >= 4);
      el.classList.toggle('muted', rank < 4 && !!(selection || hovered));
      const dx = spot.endX-p.sx, dy = spot.endY-p.sy;
      const length = Math.hypot(dx,dy);
      if (length > p.r+8) {
        const f = (p.r+2)/length;
        const line = svg('path', '', el);
        line.setAttribute('d', 'M' + (p.sx+dx*f) + ',' + (p.sy+dy*f) + ' L' + spot.endX + ',' + spot.endY);
      }
      if (p === selection || p === hovered) {
        el.classList.add('picked');
        const rect = svg('rect', '', el);
        rect.setAttribute('x', spot.x-spot.w);
        rect.setAttribute('y', spot.y-spot.h);
        rect.setAttribute('rx', 4);
        rect.setAttribute('width', 2*spot.w);
        rect.setAttribute('height', 2*spot.h);
      }
      spot.parts.forEach((part,i) => {
        const text = svg('text', '', el);
        text.setAttribute('x', Math.round(spot.x));
        text.setAttribute('y', Math.round(spot.y + size*.35 + (i-(spot.parts.length-1)/2)*(size+5)));
        text.setAttribute('font-size', size);
        text.textContent = part;
      });
    }
    texts.replaceChildren(labels);
  }

  function ensureVisible(p = selection) {
    if (!p) return;
    if (p.sx < 20 || p.sy < 20 || p.sx > width-20 || p.sy > height-20) center(p);
  }
  function keyboardMove(target) {
    if (!target) return;
    if (cursor) cursor.el.tabIndex = -1;
    cursor = target;
    cursor.el.tabIndex = 0;
    ensureVisible(target);
    cursor.el.focus({preventScroll:true});
  }
  function keys(e) {
    if (!cursor || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return false;
    const dirs = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
    if (e.key === 'Enter' || e.key === ' ') {
      choose(cursor);
      keyboardMove(selection);
    } else if (e.key === 'Home') keyboardMove(view.points[0]);
    else if (e.key === 'End') keyboardMove(view.points.at(-1));
    else if (Object.hasOwn(dirs,e.key)) {
      const [x,y] = dirs[e.key];
      let best = Infinity, next;
      for (const p of view.points) {
        const dx = p.gx - cursor.gx, dy = p.gy - cursor.gy;
        const forward = dx*x + dy*y;
        if (forward <= 0) continue;
        const score = (dx*dx + dy*dy) / forward;
        if (score < best) { best = score; next = p; }
      }
      keyboardMove(next);
    } else return false;
    return true;
  }
  function preview(p) {
    if (hovered === p) return;
    hovered = p;
    emphasize();
    showLabels();
  }
  const at = e => byId.get(e.target.closest('[data-point]')?.dataset.point);
  plane.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && !e.buttons && !e.target.closest('.graph-label')) preview(at(e));
  });
  plane.addEventListener('pointerleave', () => { if (hovered) preview(null); });
  plane.addEventListener('click', e => {
    const p = at(e);
    if (p || selection) choose(p);
    sky.focus({preventScroll:true});
  });
  dotLayer.addEventListener('focusin', e => {
    if (e.target.matches(':focus-visible')) preview(at(e));
  });
  dotLayer.addEventListener('focusout', () => { if (hovered) preview(null); });

  return {show, frame, paint, linkTo, keys, ensureVisible,
    anchor: () => selection && {x: selection.sx, y: selection.sy},
    clear: () => { if (selection) choose(null); },
  };
}
