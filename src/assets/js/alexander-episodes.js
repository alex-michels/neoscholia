// The dossier and the matrix use the same DOM citations. Build the large table
// only after the reader opens this mode, without fetching a second data set.
function projectEpisodes(rows, versions, {topic, group, words, first, second, shared, focus, pivot}) {
  const compared = [...new Set([first, second].filter(id => versions.has(id)))];
  const pinned = compared.length ? null : rows.find(r => r.id === pivot);
  const scope = pinned ? [...pinned.cells.keys()] : compared;
  const visible = rows.filter(row => (!topic || topic.has(row.id)) && (!group || row.group === group)
    && words.every(word => row.search.includes(word))
    && (!scope.length || (shared && scope.length > 1
      ? scope.every(id => row.cells.has(id)) : scope.some(id => row.cells.has(id)))));
  const cols = scope.length ? scope.slice() : [...versions.keys()].filter(id => visible.some(r => r.cells.has(id)));
  // A reader arriving from a text or a specific manuscript should see its
  // column even on a narrow phone. Keep the order of an explicit pair intact.
  if (!compared.length && focus) {
    const lead = id => Number([versions.get(id).node, versions.get(id).manuscript].includes(focus));
    cols.sort((a,b) => lead(b) - lead(a));
  }
  return { rows: visible, cols, compared, pinned };
}

// Empty places dominate the full table. Use one native colspan per run,
// without merging across a family divider or hiding a gap in a comparison.
function* episodeCells(columns, versions, readings) {
  let previous;
  for (let i = 0; i < columns.length;) {
    const key = columns[i];
    const version = versions.get(key), entry = readings.get(key);
    let span = 1;
    if (!entry && columns.length > 2) {
      while (i + span < columns.length && !readings.has(columns[i + span])
          && versions.get(columns[i + span]).family === version.family) span++;
    }
    yield {key, version, entry, span, divider: previous !== version.family};
    previous = version.family;
    i += span;
  }
}

function createAlexanderEpisodes({get, make, norm, terms, address, visit, panel, backToMap, setTrail}) {
  const group = get('ep-group'), first = get('ep-first'), second = get('ep-second');
  const shared = get('ep-shared'), find = get('find-episode'), topic = get('ep-topic');
  const pivotButton = get('ep-pivot');
  const sheet = get('ep-scroll'), table = get('ep-matrix');
  const position = get('ep-position'), prev = get('ep-prev'), next = get('ep-next');
  const versions = new Map(), rows = [], sections = new Map();
  const signs = {text:'●', variant:'◐', indirect:'◇', doubted:'?', art:'▣'};
  let anchor, scoped, pivot, chosen, selected, columns, visible, comparison, selectedRow, selectedCell;
  const toNode = id => get('node-' + id);
  const button = (label, cls = '') => {
    const b = make('button', cls, label);
    b.type = 'button';
    return b;
  };
  function initialize() {
    for (const section of get('ep-sources').children) {
      if (!section.dataset.family) continue;
      const options = document.createElement('optgroup');
      options.label = section.querySelector('h3').textContent;
      for (const el of section.querySelectorAll('[data-version]')) {
        const {version, short, node, manuscript} = el.dataset;
        const title = el.querySelector('strong').textContent;
        versions.set(version, {title, short, node, manuscript, el, family: section.dataset.family});
        options.append(new Option(title, version));
      }
      first.append(options);
      second.append(options.cloneNode(true));
    }
    for (const section of get('ep-rows').children) {
      const group = section.dataset.group;
      const heading = section.querySelector('h3').textContent;
      sections.set(group, heading);
      for (const el of section.querySelectorAll('details')) {
        const cells = new Map(Array.from(el.querySelectorAll('li'), cell => [cell.dataset.v, cell]));
        const title = el.querySelector('summary').textContent;
        const search = norm([title, heading, el.textContent].join(' '));
        rows.push({id:el.id.slice(8), el, title, group, cells, search});
      }
    }
  }

  function storePosition(replace) {
    const hub = group.selectedOptions[0]?.dataset.hub;
    const context = toNode(scoped || hub || (first.value && !second.value && versions.get(first.value).node) || 'motifs');
    if (anchor !== context) {
      anchor = context;
      setTrail(anchor);
    }
    const url = address(anchor, 'motifs');
    for (const [k,v] of Object.entries({
      topic: scoped, pivot: pivot?.id, group: group.value, source: first.value, compare: second.value,
      shared: shared.checked ? '1' : '', q: find.value.trim(), episode: chosen?.id, reading: selected,
    })) if (v) url.searchParams.set(k, v);
    backToMap.href = url.href;
    visit(url, replace);
  }
  function controls() {
    if (!first.value && second.value) {
      first.value = second.value;
      second.value = '';
    }
    if (second.value === first.value) second.value = '';
    for (const option of second.options) option.disabled = !!option.value && option.value === first.value;
    if (first.value) pivot = null;
    shared.disabled = !second.value && !(pivot?.cells.size > 1);
    if (shared.disabled) shared.checked = false;
    pivotButton.hidden = !pivot;
    pivotButton.textContent = pivot ? 'Версии эпизода «' + pivot.title + '» · ' + pivot.cells.size + ' ×' : '';
    pivotButton.title = pivot ? 'Снять закрепление столбцов «' + pivot.title + '»' : '';
    pivotButton.setAttribute('aria-label', pivotButton.title);
    topic.hidden = !scoped;
    topic.textContent = scoped ? toNode(scoped).dataset.label + ' ×' : '';
    topic.setAttribute('aria-label', 'Снять ограничение по теме ' + (scoped ? toNode(scoped).dataset.label : ''));
  }
  const jumpLink = (node, label) => {
    const link = make('a', 'graph-to', label);
    link.href = address(toNode(node), 'graph');
    return link;
  };
  function showReading(scroll = false) {
    panel.replaceChildren();
    panel.scrollTop = 0;
    get('ep-detail').disabled = !chosen;
    if (!chosen) {
      panel.append(make('p', 'kicker', 'Сравнение версий'), make('h3', '', 'Нет совпадений'),
        make('p', '', 'Попробуйте снять фильтр. Пробел в указателе не доказывает, что в тексте нет сюжета.'));
      return;
    }
    const nav = make('div', 'ep-panel-nav', '');
    const back = button('↑ К таблице', 'ep-back');
    back.onclick = () => {
      sheet.scrollIntoView({block:'center'});
      (selectedCell || selectedRow.querySelector('button')).focus({preventScroll:true});
    };
    const step = (label, title, n) => {
      const b = button(label);
      b.setAttribute('aria-label', title);
      b.disabled = !visible[n];
      b.onclick = () => {
        select(visible[n], '', false);
        reveal();
        const steps = panel.querySelectorAll('.ep-step');
        const same = steps[label === '←' ? 0 : 1];
        (same.disabled ? panel.querySelector('.ep-step:enabled') : same)?.focus({preventScroll:true});
      };
      b.className = 'ep-step';
      return b;
    };
    const index = visible.indexOf(chosen);
    nav.append(back, make('span', '', (index + 1) + ' / ' + visible.length),
      step('←', 'Предыдущий эпизод', index - 1), step('→', 'Следующий эпизод', index + 1));
    const box = make('div', 'ep-copy', '');
    box.append(nav, make('p', 'kicker', sections.get(chosen.group)), make('h3', '', chosen.title));
    for (const item of chosen.el.querySelectorAll(':scope > p, :scope > nav')) box.append(item.cloneNode(true));
    if (box.querySelector('nav')) box.querySelector('nav').prepend(make('span', '', 'На графе'));
    const list = make('ul', 'ep-readings', '');
    const ids = comparison.length ? comparison : columns.filter(k => chosen.cells.has(k));
    for (const id of ids) {
      const source = versions.get(id);
      const li = chosen.cells.get(id)?.cloneNode(true) || make('li', 'ep-missing', '');
      if (id === selected) li.classList.add('ep-selected');
      if (!li.dataset.v) {
        li.append(jumpLink(source.node, source.title), make('p', '', 'Для этой версии свидетельство пока не указано.'));
      } else {
        const mark = li.querySelector('small');
        mark.prepend(signs[li.dataset.kind] + ' ');
        const more = document.createElement('details');
        more.append(make('summary', '', 'Об источнике'), source.el.cloneNode(true));
        li.append(more);
      }
      list.append(li);
    }
    const limited = comparison.length || pivot;
    const all = button(limited ? 'Все свидетельства · ' + chosen.cells.size :
      'Оставить столбцы эпизода · ' + chosen.cells.size, 'ep-see-all');
    all.hidden = !limited && chosen.cells.size >= columns.length;
    all.title = limited ? 'Снять ограничение по версиям' :
      'Сравнить другие эпизоды в версиях, отмеченных в этой строке';
    all.onclick = () => {
      pivot = limited ? null : chosen;
      first.value = second.value = '';
      render(chosen.id, selected);
      storePosition(false);
      sheet.focus({preventScroll:true});
      if (matchMedia('(max-width: 1000px)').matches) sheet.scrollIntoView({block:'center'});
    };
    box.append(all, list);
    panel.append(box);
    if (selected) {
      const li = list.querySelector('.ep-selected');
      if (li && !comparison.length) list.prepend(li);
    }
    if (scroll) {
      panel.focus({preventScroll:true});
      if (matchMedia('(max-width: 1000px)').matches) panel.scrollIntoView({block:'start'});
    }
  }
  function paintSelection() {
    selectedRow?.classList.remove('ep-current');
    selectedCell?.classList.remove('ep-active');
    const old = table.querySelector('[aria-current]');
    old?.removeAttribute('aria-current');
    selectedRow = chosen && table.querySelector('[data-episode="' + chosen.id + '"]');
    selectedCell = selectedRow?.querySelector('[data-read="' + selected + '"]');
    selectedRow?.classList.add('ep-current');
    selectedCell?.classList.add('ep-active');
    const active = selectedCell || selectedRow?.querySelector('button');
    active?.setAttribute('aria-current', 'true');
    for (const header of table.tHead.querySelectorAll('button')) {
      const col = header.dataset.column;
      header.classList.toggle('ep-here', !!chosen?.cells.has(col));
      header.classList.toggle('ep-reading', col === selected);
    }
    const focus = table.querySelector('tbody button[tabindex="0"]');
    if (focus) focus.tabIndex = -1;
    if (active) active.tabIndex = 0;
  }
  function select(row, id, scroll) {
    chosen = row;
    selected = id || '';
    paintSelection();
    showReading(scroll);
    storePosition(false);
  }
  function updateScroll() {
    if (!table.tHead || table.hidden || !table.tHead.offsetHeight) {
      position.textContent = '';
      prev.hidden = next.hidden = true;
      return;
    }
    prev.hidden = next.hidden = sheet.scrollWidth <= sheet.clientWidth + 1;
    const cells = table.tHead.rows[0].cells;
    const edge = sheet.scrollLeft + sheet.clientWidth;
    const left = sheet.scrollLeft + cells[0].offsetWidth;
    const seen = [...cells].slice(1).map((el,i) => {
      const center = el.offsetLeft + el.offsetWidth / 2;
      return center >= left && center <= edge ? i+1 : 0;
    }).filter(Boolean);
    prev.disabled = sheet.scrollLeft <= 1;
    next.disabled = sheet.scrollLeft + sheet.clientWidth >= sheet.scrollWidth - 1;
    position.textContent = !seen.length ? '' : (seen.length === columns.length
      ? 'Столбцы · ' + columns.length : seen[0] + '–' + seen.at(-1) + ' из ' + columns.length);
  }
  function reveal(target = selectedCell || selectedRow?.querySelector('button')) {
    if (!target || !table.tHead) return;
    const cell = target.closest('td, th');
    const box = cell.getBoundingClientRect(), port = sheet.getBoundingClientRect();
    const head = table.tHead.getBoundingClientRect();
    // The border box includes the native scrollbars on Windows.
    const top = port.top + sheet.clientTop + head.height;
    const bottom = port.top + sheet.clientTop + sheet.clientHeight;
    if (!cell.closest('thead')) {
      if (box.top < top || box.height > bottom - top) sheet.scrollTop += box.top - top - 2;
      else if (box.bottom > bottom) sheet.scrollTop += box.bottom - bottom + 5;
    }
    if (cell.cellIndex && head.height > 0) {
      const left = port.left + sheet.clientLeft + table.tHead.rows[0].cells[0].offsetWidth;
      const right = port.left + sheet.clientLeft + sheet.clientWidth;
      if (box.left < left) sheet.scrollLeft -= left - box.left + 2;
      else if (box.right > right) sheet.scrollLeft += box.right - right + 6;
    }
  }
  function render(id, reading, resetScroll = true) {
    clearTimeout(pending);
    pending = null;
    controls();
    const ids = scoped && toNode(scoped)?.querySelector('.node-episodes')?.dataset.ids;
    const filtered = projectEpisodes(rows, versions, {
      group:group.value, topic:ids ? new Set(ids.split(' ')) : null, words:terms(find.value),
      first:first.value, second:second.value, shared:shared.checked, focus:scoped, pivot:pivot?.id,
    });
    visible = filtered.rows;
    columns = filtered.cols;
    comparison = filtered.compared;
    chosen = visible.find(r => r.id === id) || visible[0];
    selected = chosen?.cells.has(reading) && columns.includes(reading) ? reading : '';
    const counts = new Map(columns.map(k => [k, visible.filter(r => r.cells.has(k)).length]));
    const cells = [...counts.values()].reduce((a,b) => a+b, 0);
    get('ep-count').textContent = 'Эпизоды ' + visible.length + ' из ' + rows.length + ' · Чтения ' + cells;
    table.hidden = !visible.length;
    get('ep-empty').hidden = !!visible.length;
    const expanded = columns.length <= 2;
    table.classList.toggle('ep-wide', expanded);
    table.replaceChildren();
    const head = table.createTHead().insertRow();
    const corner = make('th', '', 'Эпизод');
    corner.scope = 'col';
    head.append(corner);
    let last = '';
    for (const k of columns) {
      const v = versions.get(k);
      const th = make('th', last !== v.family ? 'ep-divider' : '', '');
      th.scope = 'col';
      const pick = button('');
      pick.dataset.column = k;
      pick.tabIndex = k === (selected || columns[0]) ? 0 : -1;
      pick.setAttribute('aria-pressed', String(comparison.includes(k)));
      pick.append(make('span', '', expanded ? v.title : v.short), make('small', '', counts.get(k)));
      pick.title = v.title + ' · ' + counts.get(k) + ' · ' + v.el.querySelector('span').textContent;
      pick.setAttribute('aria-label', v.title + ' · ' + counts.get(k)
        + (comparison.includes(k) ? '. Убрать из сравнения' : '. Выбрать для сравнения'));
      th.append(pick);
      head.append(th);
      last = v.family;
    }
    const fragment = document.createDocumentFragment();
    let body;
    for (const row of visible) {
      if (body?.dataset.group !== row.group) {
        body = make('tbody', '', '');
        body.dataset.group = row.group;
        const h = make('th', '', '');
        h.scope = 'rowgroup';
        h.colSpan = columns.length + 1;
        h.append(make('span', '', sections.get(row.group)));
        body.insertRow().append(h);
        fragment.append(body);
      }
      const tr = body.insertRow();
      tr.dataset.episode = row.id;
      const title = make('th', '', '');
      title.scope = 'row';
      const bt = button(row.title);
      bt.tabIndex = -1;
      bt.title = 'Открыть эпизод · ' + row.cells.size;
      title.append(bt);
      tr.append(title);
      for (const {key, version, entry, span, divider} of episodeCells(columns, versions, row.cells)) {
        const cell = tr.insertCell();
        if (divider) cell.classList.add('ep-divider');
        if (expanded) cell.dataset.caption = version.title;
        if (!entry) {
          cell.classList.add('ep-gap');
          if (expanded) cell.textContent = 'Нет проверенного места';
          else {
            if (span > 1) {
              cell.colSpan = span;
              cell.style.setProperty('--ep-run', span);
            }
            cell.setAttribute('aria-label', 'Нет проверенного места');
          }
          continue;
        }
        const label = entry.querySelector('small').textContent;
        const locus = entry.querySelector('b').textContent;
        const b = button('', 'ep-mark');
        b.dataset.read = key;
        b.tabIndex = -1;
        b.title = version.title + ' · ' + locus + ' · ' + label;
        b.setAttribute('aria-label', row.title + '. ' + b.title);
        b.append(make('span', 'ep-symbol ep-' + entry.dataset.kind, signs[entry.dataset.kind]));
        if (expanded) {
          b.append(make('b', '', locus), make('span', 'ep-summary', entry.querySelector('span').textContent));
        }
        cell.append(b);
      }
    }
    table.append(fragment);
    paintSelection();
    showReading();
    if (resetScroll) sheet.scrollTop = sheet.scrollLeft = 0;
    // A hit may have its only attestation far outside the first screen.
    // Keep the row header selected, but bring a filled cell into view.
    const hit = id || scoped || find.value.trim();
    reveal(selectedCell || (hit && !expanded ? selectedRow?.querySelector('.ep-mark') : undefined));
    updateScroll();
  }
  function change(replace = false) {
    render(chosen?.id, selected);
    storePosition(replace);
  }
  for (const el of [first, second, shared, group]) el.onchange = () => change();
  // Coalesce bursts of input before rebuilding the comparison table.
  let pending;
  find.oninput = () => {
    clearTimeout(pending);
    pending = setTimeout(() => change(true), 120);
  };
  find.onkeydown = e => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      if (pending) change(true);
      if (!chosen) return;
      (selectedCell || selectedRow.querySelector('button')).focus({preventScroll:true});
      reveal();
    }
  };
  topic.onclick = () => { scoped = ''; change(); find.focus({preventScroll:true}); };
  pivotButton.onclick = () => { pivot = null; change(); find.focus({preventScroll:true}); };
  get('ep-clear').onclick = get('ep-reset').onclick = () => {
    scoped = first.value = second.value = group.value = find.value = '';
    shared.checked = false;
    pivot = null;
    render();
    storePosition(false);
    find.focus({preventScroll:true});
  };
  table.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    const col = b.dataset.column;
    if (col) {
      if (first.value === col) first.value = '';
      else if (second.value === col) second.value = '';
      else if (!first.value) first.value = col;
      else second.value = col;
      change();
      (second.value ? second : first).focus({preventScroll:true});
      return;
    }
    const row = visible.find(r => r.id === b.closest('tr').dataset.episode);
    if (row) select(row, b.dataset.read, e.detail !== 0 || matchMedia('(max-width: 1000px)').matches);
  };
  // Only one body cell participates in Tab order. Arrows skip empty cells.
  table.onkeydown = event => {
    const b = event.target.closest('button');
    if (!b || event.ctrlKey || event.metaKey || event.altKey) return;
    const tr = b.closest('tr');
    const buttons = [...tr.querySelectorAll('button')];
    const k = event.key, i = buttons.indexOf(b);
    let target;
    if (k === 'Home') target = buttons[0];
    else if (k === 'End') target = buttons.at(-1);
    else if (k === 'ArrowLeft' || k === 'ArrowRight') target = buttons[i + (k === 'ArrowLeft' ? -1 : 1)];
    else if (k === 'ArrowUp' || k === 'ArrowDown') {
      const rows = [...table.querySelectorAll('[data-episode]')];
      const up = k === 'ArrowUp';
      // cellIndex is a physical position. The logical column stays the
      // same across rows with different spans of unverified readings.
      const key = b.dataset.column || b.dataset.read;
      const column = key ? '[data-read="' + key + '"]' : 'th button';
      if (b.dataset.column) {
        if (!up) target = table.querySelector(column);
      } else {
        const next = rows[rows.indexOf(tr) + (up ? -1 : 1)];
        target = next?.querySelector(column) || next?.querySelector('button');
        if (up && !next && table.tHead.offsetHeight) {
          target = table.tHead.querySelector('[data-column="' + (key || columns[0]) + '"]');
        }
      }
    } else return;
    event.preventDefault();
    if (target) {
      const section = target.dataset.column ? 'thead' : 'tbody';
      const previous = table.querySelector(section + ' button[tabindex="0"]');
      if (previous) previous.tabIndex = -1;
      target.tabIndex = 0;
      target.focus({preventScroll:true});
      reveal(target);
    }
  };
  const page = () => Math.max(100, sheet.clientWidth - (table.tHead?.rows[0].cells[0].offsetWidth || 0) - 25);
  prev.onclick = () => { sheet.scrollLeft -= page(); };
  next.onclick = () => { sheet.scrollLeft += page(); };
  let lastLeft = 0;
  sheet.onscroll = () => {
    if (sheet.scrollLeft === lastLeft) return;
    lastLeft = sheet.scrollLeft;
    updateScroll();
  };
  new ResizeObserver(updateScroll).observe(sheet);
  get('ep-detail').onclick = () => { panel.focus({preventScroll:true}); panel.scrollIntoView({block:'nearest'}); };
  return {
    hide() {
      clearTimeout(pending);
      pending = null;
    },
    suggestions(words, matches, primary) {
      if (words.join('').length < 3) return;
      if (!rows.length) initialize();
      const hits = rows.filter(r => words.every(w => r.search.includes(w)));
      const byTitle = r => words.every(w => norm(r.title).includes(w));
      hits.sort((a,b) => Number(byTitle(b)) - Number(byTitle(a)));
      const holder = document.createDocumentFragment();
      for (const row of hits.slice(0,4)) {
        const a = make('a', 'motif-to', row.title);
        a.href = '?view=motifs&episode=' + row.id + '#node-motifs';
        a.append(make('small', '', 'Эпизод · ' + sections.get(row.group) + ' · ' + row.cells.size));
        holder.append(a);
      }
      if (hits.length > 4) {
        const a = make('a', 'motif-to', 'Все найденные эпизоды · ' + hits.length);
        a.href = '?view=motifs&q=' + encodeURIComponent(words.join(' ')) + '#node-motifs';
        holder.append(a);
      }
      if (hits.length && !primary && byTitle(hits[0])) matches.prepend(holder);
      else if (matches.children.length > 4) matches.children[3].after(holder);
      else matches.append(holder);
    },
    show(n, params) {
      if (!rows.length) initialize();
      anchor = n;
      const id = params.get('topic');
      scoped = id && toNode(id)?.querySelector('.node-episodes')?.dataset.ids ? id : '';
      find.value = params.get('q') || '';
      group.value = sections.has(params.get('group')) ? params.get('group') : '';
      first.value = versions.has(params.get('source')) ? params.get('source') : '';
      second.value = versions.has(params.get('compare')) ? params.get('compare') : '';
      pivot = rows.find(r => r.id === params.get('pivot'));
      shared.checked = params.get('shared') === '1';
      render(params.get('episode'), params.get('reading'));
      backToMap.href = location.href;
    },
  };
}
