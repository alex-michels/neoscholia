import { locate, validPlace } from './alexander-passages.js';

const kinds = {
  text: 'В тексте', variant: 'Вариант', doubted: 'Автор оспаривает',
  indirect: 'По исследованию', art: 'Миниатюра',
};

function requireData(ok, message) {
  if (!ok) throw Error('Эпизоды: ' + message);
}

function distinct(list) {
  return Array.isArray(list) && list.length > 0 && list.length === new Set(list).size;
}

function read(episode, version, tuple, books) {
  const name = episode.id + ' / ' + version.id;
  requireData(Array.isArray(tuple) && [2,3,4].includes(tuple.length), name);
  const [place, detail, status = 'text', reference] = tuple;
  requireData(validPlace(version.id, place)
    && typeof detail === 'string' && detail.trim() && Object.hasOwn(kinds, status) && status !== 'art', name + ' → ' + place);
  const basis = reference ?? ((status === 'indirect' && version.secondary) || version.ref);
  requireData(version.books.some(b => b.id === basis), 'чужая ссылка ' + basis + ' для ' + name);
  const point = locate(episode.id, version, place, books.get(basis));
  requireData(point?.label && !/undefined|NaN|#page=(?:-|0)/.test(point.label + point.href)
    && (!point.href || /^(https?:\/\/|zacher-1\.html#c\d+$)/.test(point.href)), name + ' → ' + place);
  const kind = version.family === 'art' ? 'art' : status;
  return { ...point, version: version.id, detail, basis, place, kind, status,
    caption: kinds[kind] + (kind === 'art' && status === 'variant' ? ' · вариант' : '') };
}

// Only selected subjects make new edges. Multiple readings can illustrate the
// same connection. Never replace a hand-written edge or infer a line of descent.
function addPaths(paths, episodes, versions, nodes, bridges) {
  const key = (a,b) => [a,b].sort().join('/');
  const seen = new Set(bridges.map(([a,b]) => key(a,b)));
  const examples = new Map();
  for (const [subject, picks] of Object.entries(paths)) {
    const node = nodes.get(subject);
    requireData(node?.layer === 'topic' && distinct(picks.map(p => p.id)), 'подборка ' + subject);
    for (const {id, only, compare} of picks) {
      const row = episodes.get(id);
      requireData(row?.topics.includes(subject) && (!only || distinct(only)
        && only.every(v => row.bySource[v])) && (compare === undefined || compare === true),
        'связь ' + subject + ' / ' + id);
      for (const cell of row.cells) {
        if (only && !only.includes(cell.version)) continue;
        const source = versions.get(cell.version);
        const pair = key(subject, source.node);
        // Link both directions to the same representative attestation, even
        // when an editor has supplied a broader explanation in the graph.
        if (!examples.has(pair)) examples.set(pair, {
          title: row.title, label: source.label,
          href: '?view=motifs&topic=' + subject + '&episode=' + id + '&reading=' + cell.version + '#node-' + subject,
        });
        if (seen.has(pair)) continue;
        seen.add(pair);
        const type = compare || cell.status !== 'text' ? 'compare' : 'motif';
        const title = source.label.replace(/, (?:Йома|Тамид)$/, '');
        bridges.push([subject, source.node, type, [cell.basis],
          `${title} · ${cell.label}. ${cell.detail}`]);
      }
    }
  }
  return (a,b) => examples.get(key(a,b));
}

export function makeEpisodes(files, nodes, books, bridges, register) {
  const rows = files.flatMap(f => f.episodes || []);
  const sources = files.flatMap(f => f.witnesses || []);
  if (!rows.length && !sources.length) return null;
  const groups = register(files.flatMap(f => f.episodeGroups || []).map(g => ({
    ...g, label: nodes.get(g.hub)?.label,
  })), 'Группы эпизодов');
  const hubs = new Map([...groups.values()].map(g => [g.hub, g.id]));
  requireData(hubs.size === groups.size && [...hubs.keys()].every(id => nodes.get(id)?.branch === 'motifs'),
    'темы должны принадлежать ветви сюжетов');
  const families = register(files.flatMap(f => f.witnessFamilies || []).map(f => ({...f, columns: []})), 'Группы текстов');
  const versions = register(sources.map(s => ({ ...s, count: 0 })), 'Свидетельства');
  const entries = register(rows.map(r => ({ ...r, cells: [], bySource: {} })), 'Эпизоды');
  const paths = {};
  for (const f of files) for (const [id, picks] of Object.entries(f.episodePaths || {})) {
    requireData(!Object.hasOwn(paths, id), 'две подборки для ' + id);
    requireData(Array.isArray(picks), 'подборка ' + id);
    paths[id] = picks.map(p => typeof p === 'string' ? {id:p} : p);
  }
  const picks = files.flatMap(f => f.synopsis || []);
  requireData(!picks.length || distinct(picks), 'повтор в синопсисе');
  const validIndex = ids => !ids || distinct(ids) && ids.every(n => Number.isInteger(n) && n > 0);
  const labels = new Set();
  const names = new Set();
  for (const v of versions.values()) {
    const family = families.get(v.family), node = nodes.get(v.node);
    const refs = [v.ref, ...(v.also || []), ...(v.secondary ? [v.secondary] : [])];
    requireData(family?.label && v.label && v.short && v.note && node && node.branch !== 'motifs'
      && !labels.has(v.short)
      && !names.has(v.label) && validIndex(v.index) && distinct(refs) && refs.every(key => node?.refs.includes(key)), 'проверьте свидетельство ' + v.id);
    if (v.manuscript) {
      const ms = nodes.get(v.manuscript);
      requireData(ms?.branch === 'manuscripts' && ms.role !== 'section' && ms.refs.includes(v.ref)
        && bridges.some(([a,b,k]) => k === 'witness' && [a,b].includes(ms.id) && [a,b].includes(v.node)),
        'связь с рукописью ' + v.id);
      v.copyLabel = ms.label;
    }
    names.add(v.label);
    labels.add(v.short);
    family.columns.push(v);
    v.books = refs.map(key => books.get(key));
    for (const book of v.books) (book.witnesses ??= []).push({id: v.id, node: v.node, label: v.label});
  }
  const columns = [...families.values()].flatMap(f => f.columns);
  // A contextual cross-reference (e.g. the comparison with Dindimus)
  // is not evidence that the scene occurs in that particular text.
  const related = new Map(), attested = new Map();
  function track(index, id, row) {
    if (!index.has(id)) index.set(id, new Set());
    index.get(id).add(row.id);
  }
  let count = 0;
  for (const row of entries.values()) {
    const topics = row.topics || [];
    requireData(row.title?.trim() && !names.has(row.title) && groups.get(row.group)?.label
      && validIndex(row.index)
      && (!topics.length || distinct(topics)) && topics.every(id => nodes.has(id)), row.id);
    names.add(row.title);
    const hub = groups.get(row.group).hub;
    row.topics = [...new Set([...topics, hub])];
    const links = topics.some(id => nodes.get(id).branch === 'motifs') ? topics : [hub, ...topics];
    row.links = links.map(id => ({id, label: nodes.get(id).label}));
    for (const id of row.topics) track(related, id, row);
    requireData(row.readings && Object.keys(row.readings).length
      && Object.keys(row.readings).every(id => versions.has(id)), 'проверьте чтения ' + row.id);
    for (const version of columns) {
      if (!Object.hasOwn(row.readings, version.id)) continue;
      const cell = read(row, version, row.readings[version.id], books);
      row.cells.push(cell);
      row.bySource[version.id] = cell;
      version.count++;
      count++;
      track(attested, version.node, row);
      if (version.manuscript) track(attested, version.manuscript, row);
    }
    delete row.readings;
  }
  for (const col of columns) requireData(col.count > 0, 'пустой столбец ' + col.id);
  const exampleFor = addPaths(paths, entries, versions, nodes, bridges);

  // Regional nodes index their own evidence. Topic hubs and regional parents
  // with no column of their own also offer the readings below them.
  function collect(node) {
    const readings = attested.get(node.id);
    const below = new Set(readings || related.get(node.id));
    for (const child of node.children) for (const id of collect(child)) below.add(id);
    const all = node.id === 'root' || node.id === 'motifs';
    const group = hubs.get(node.id);
    // A row has one shelf in the table, but can be cited by several hubs.
    // Keep an explicit reference (e.g. the death prophecy in India) visible
    // when following the second subject directly from a highlighted edge.
    const ids = all ? [...entries.keys()] : group
      ? [...(related.get(node.id) || [])] : [...(readings || below)];
    const exact = group && ids.every(id => entries.get(id).group === group);
    if (ids.length) {
      const pick = paths[node.id]?.[0].id;
      for (const p of paths[node.id] || []) requireData(ids.includes(p.id), 'вне подборки ' + node.id + ' / ' + p.id);
      const topic = all ? '' : exact ? '&group=' + group : '&topic=' + node.id;
      const start = pick ? '&episode=' + pick : '';
      const caption = readings ? 'Эпизоды в источнике' :
        node.branch === 'motifs' || all || node.layer === 'section' ? 'Сравнить эпизоды' : 'Эпизоды по теме';
      node.matrix = { count: ids.length, ids: all ? '' : ids.join(' '), group, caption,
        href: '?view=motifs' + topic + start + '#node-' + node.id };
    }
    return below;
  }
  collect(nodes.get('root'));
  const synopsis = picks.map(id => {
    const row = entries.get(id);
    requireData(row?.bySource.alpha && row?.bySource.julius && row.links.length, 'синопсис ' + id);
    return row;
  });
  const sections = [...groups.values()].map(g => ({
    ...g, rows: [...entries.values()].filter(e => e.group === g.id),
  }));
  requireData(sections.every(s => s.rows.length) && [...families.values()].every(f => f.columns.length),
    'пустой раздел');
  return { sections, columns, exampleFor, families: [...families.values()], synopsis, count, size: entries.size,
    versionById: Object.fromEntries(versions), refById: Object.fromEntries(books) };
}
