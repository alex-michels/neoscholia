import MarkdownIt from "markdown-it";
import { makeEpisodes } from "./alexander-episodes.js";
import { positionGraph } from "./alexander-graph.js";

const md = new MarkdownIt("zero").enable("emphasis");
const kinds = { edition: "Издания и источники", translation: "Переводы", study: "Исследования" };
// Only these three relations imply a direction of transmission. A manuscript
// is evidence for a reading, and a parallel alone does not establish descent.
const relations = {
  translation: ["Перевод", "Перевод", "Оригинал"],
  version: ["Переработка", "Переработка", "Основа"],
  abridge: ["Сокращение", "Сокращение", "Полный текст"],
  witness: ["Свидетельство"],
  motif: ["Общий мотив"],
  compare: ["Сопоставление"],
  hypothesis: ["Гипотеза"],
};

// A branch describes the tradition or collection. A role identifies what
// one card represents. Historical slugs are permanent, including a few g-*
// subjects now in the shared narrative branch.
const roles = {
  section: ['Раздел', 'section', 'Разделы'],
  text: ['Текст', 'text', 'Тексты'],
  edition: ['Издание', 'text', 'Тексты'],
  redaction: ['Редакция', 'redaction', 'Редакции'],
  manuscript: ['Рукопись', 'manuscript', 'Рукописи'],
  topic: ['Сюжет', 'topic', 'Сюжеты'],
  record: ['Предание', 'record', 'Предания и лубок'],
  print: ['Лубок', 'record', 'Предания и лубок'],
};

function classify(n, byId, aliases, labels, layers) {
  const section = n.id === n.branch;
  const isTopic = n.branch === 'motifs' && !section;
  const isCopy = n.branch === 'manuscripts' && !section && n.role !== 'section';
  const fallback = n.branch === 'folk' ? 'record' : 'text';
  n.role ??= section ? 'section' : isTopic ? 'topic' : isCopy ? 'manuscript' : fallback;
  if (!Object.hasOwn(roles, n.role) || section && n.role !== 'section'
      || isTopic !== (n.role === 'topic') || isCopy !== (n.role === 'manuscript')) {
    throw Error('Несовместимый тип узла ' + n.id);
  }
  const [roleName, layer, title] = roles[n.role];
  Object.assign(n, {roleName, layer});
  if (!layers.has(layer)) layers.set(layer, {id:layer, title, count:0});
  layers.get(layer).count++;
  const label = n.label.trim().normalize('NFC').toLowerCase().replace(/\s+/g,' ');
  if (!label || labels.has(label)) throw Error('Повтор подписи узла ' + n.id);
  labels.add(label);
  for (const id of n.aliases || []) {
    if (!/^[a-z][a-z0-9-]*$/.test(id) || byId.has(id) || aliases.has(id)) {
      throw Error('Совпадают адреса узлов ' + id);
    }
    aliases.set(id, n.id);
  }
}

function register(records, type) {
  const index = new Map();
  for (const r of records) {
    if (!/^[a-z][a-z0-9-]*$/.test(r.id || "") || index.has(r.id)) {
      throw Error(type + ": пропущен, неверен или повторён id " + r.id);
    }
    index.set(r.id, r);
  }
  return index;
}

// The same records supply the diagram, its printable alternative and the reverse index.
export function makeAtlas(parts, cards = []) {
  const files = Object.keys(parts).sort().map(key => parts[key]);
  const nodes = files.flatMap(x => x.nodes || []).map(x => ({
    ...x, children: [], links: [], path: [],
  }));
  const books = files.flatMap(x => x.books || []).map(x => ({
    ...x, nodes: [], connections: [], branches: new Set(), html: md.renderInline(x.cite || ""),
  }));
  const byId = register(nodes, "Карта");
  const refs = register(books, "Библиография");
  const root = byId.get("root");
  if (!root || root.parent) throw Error("Нет начального узла root");
  // The catalogue supplies the primary link in both directions. Keep any
  // independent link straight to a published chapter or another section.
  for (const card of register(cards, "Карточки").values()) {
    const n = byId.get(card.mapNode);
    if (!n || n.card) throw Error("Проверьте узел для карточки " + card.id);
    for (const item of card.tr || []) {
      if (!item.text?.trim() || !n.refs?.includes(item.ref)) {
        throw Error("Карточка " + card.id + ": проверьте издание или перевод " + item.ref);
      }
    }
    n.card = "alexander.html#" + card.id;
  }
  const aliases = new Map(), labels = new Set(), layers = new Map();
  for (const n of nodes) {
    if (!n.label || !n.date || !n.text || !Array.isArray(n.refs) || !n.refs.length ||
        new Set(n.refs).size !== n.refs.length || !!n.href !== !!n.action || n.related) {
      throw Error("Проверьте описание и литературу для " + n.id);
    }
    const seen = new Set([n.id]);
    for (let p = n; p !== root;) {
      const parent = byId.get(p.parent);
      if (!parent || seen.has(parent.id)) throw Error(n.id + ": неверный предок " + p.parent);
      seen.add(parent.id);
      n.path.unshift({ id: parent.id, label: parent.label });
      p = parent;
    }
    if (n !== root) byId.get(n.parent).children.push(n);
    n.branch = n.path[1]?.id || n.id;
    classify(n, byId, aliases, labels, layers);
    n.books = n.refs.map(id => {
      const book = refs.get(id);
      if (!book) throw Error(n.id + ": нет записи " + id);
      book.nodes.push({ id: n.id, label: n.label });
      book.branches.add(n.branch);
      return book;
    });
  }
  const bridges = files.flatMap(x => x.bridges || []);
  const episodes = makeEpisodes(files, byId, refs, bridges, register);
  for (const [from, to, type, evidence, note] of bridges) {
    const a = byId.get(from), b = byId.get(to);
    if (!a || !b || a === b || !Object.hasOwn(relations, type) || !note?.trim() ||
        a.links.some(l => l.id === to) || !Array.isArray(evidence) || !evidence.length ||
        new Set(evidence).size !== evidence.length ||
        evidence.some(id => !a.refs.includes(id) && !b.refs.includes(id))) {
      throw Error(`Проверьте связь и её источники: ${from} / ${to} (${type})`);
    }
    const [title, forward, reverse] = relations[type];
    const edge = { note, type, title, books: evidence.map(id => refs.get(id)),
      example: episodes?.exampleFor(from, to) };
    for (const book of edge.books) {
      book.connections.push({ from, to, start: a.label, end: b.label, title, directed: !!forward });
      book.branches.add(a.branch);
      book.branches.add(b.branch);
    }
    a.links.push({ ...edge, id: to, label: b.label, caption: forward || title, direction: forward ? "out" : "" });
    b.links.push({ ...edge, id: from, label: a.label, caption: reverse || title, direction: reverse ? "in" : "" });
  }
  const order = ["greek", "latin", "west", "slavic", "orient", "islam", "folk", "motifs", "manuscripts"];
  root.children.sort((a,b) => order.indexOf(a.id) - order.indexOf(b.id));
  const sequences = {
    greek: ["g-early", "g-rec", "g-late", "g-history", "wisdom", "g-makarios"],
    "g-rec": ["g-alpha", "g-beta", "g-gamma", "g-delta", "g-epsilon", "g-zeta", "g-lambda"],
    "g-history": ["g-diodorus", "g-josephus", "g-life", "g-anabasis", "g-malalas", "g-zonaras"],
    latin: ["l-authors", "l-julius", "l-leo", "l-small", "l-epic", "we-quilichinus"],
    "l-authors": ["wis-seneca", "l-ovid", "l-curtius", "l-pliny", "l-gellius", "l-justin", "l-route", "l-campaign", "l-will"],
    west: ["w-french", "w-english", "w-german", "w-iberia", "w-italy", "w-low-countries", "w-celtic", "w-nordic", "w-marco"],
    "w-alliterative": ["w-fragment-a", "w-dindimus", "w-wars"],
    "w-nordic": ["w-norse", "w-swedish"],
    "w-celtic": ["w-taliesin", "we-irish", "w-irish-letters"],
    manuscripts: ["ms-papyri", "ms-greek", "ms-west", "ms-east", "ms-slavic", "ms-georgian",
      "ms-arabic-turkish", "ms-hebrew", "ms-emda", "ms-java"],
    "ms-west": ["l-metz", "ms-zwickau", "ms-french", "ms-english", "ms-celtic", "ms-german", "ms-italian", "ms-am519", "ms-d4"],
    "ms-english": ["ms-nowell", "ms-greaves", "ms-oxford", "ms-ashmole", "ms-trinity-213", "ms-40732"],
    "ms-french": ["ms-royal-a", "ms-london", "ms-berlin-78", "ms-vu20", "ms-getty-130", "ms-paris", "ms-getty"],
    "ms-greek": ["ms-paris-a", "ms-leiden", "ms-barocci", "ms-barocci-lambda", "ms-venice", "ms-paris-gamma",
      "ms-marciana", "ms-venice-lambda", "ms-florence", "ms-meteora", "ms-eton", "ms-iviron"],
    "ms-slavic": ["ms-efrosin", "ms-panoria", "s-peter", "ms-petersburg"],
    "m-sea": ["m-alexandria", "m-jerusalem"],
    "m-india": ["m-porus", "g-india"],
    motifs: ["g-scenes", "m-encounters", "m-edge", "m-wonders", "m-story"],
    "g-scenes": ["m-birth", "m-throne", "m-sea", "g-darius", "m-camp", "m-india", "g-death"],
    "m-birth": ["g-father", "g-bucephalus", "g-race"],
    "m-encounters": ["g-sages", "g-candace", "g-amazons"],
  };
  for (const [id, ids] of Object.entries(sequences)) {
    const rank = n => ids.includes(n.id) ? ids.indexOf(n.id) : ids.length;
    byId.get(id)?.children.sort((a,b) => rank(a) - rank(b));
  }
  const flatten = n => [n, ...n.children.flatMap(flatten)];
  const alphabet = new Intl.Collator("ru", { sensitivity: "base", ignorePunctuation: true });
  books.sort((a, b) => alphabet.compare(a.cite, b.cite));
  for (const book of books) {
    if (!book.nodes.length || !book.cite?.trim() || !Object.hasOwn(kinds, book.kind) ||
        (book.parallel !== undefined && (book.parallel !== true || book.kind === "study")) ||
        !URL.canParse(book.url) || !/^https?:\/\//.test(book.url)) throw Error("Проверьте запись " + book.id);
    book.sections = [...book.branches].join(" ");
    const year = book.cite.replace(/(?:обращени[ея]|обновлено|электронн(?:ое издание|ая версия)).*$/i, "").match(/\b(1[4-9]|20)\d\d\b/g)?.at(-1);
    const name = book.cite.split("*")[0].trim();
    if (!book.short) {
      const byline = (name || book.cite.split("*")[1] || book.cite).split(/[,;]|\s\/\//)[0];
      const initials = byline.match(/^.{2,28}?\s+(?:\p{Lu}(?:\.-\p{Lu})?\.\s*)+/u);
      const author = (initials?.[0] || byline.split(/\s+\(|\s+\/|\.\s+/)[0]).trim().replace(/(\p{Ll})\.$/u, "$1");
      book.short = author.length > 30 ? author.slice(0, 29).replace(/\s+\S*$/, "") + "…" : author;
    }
    if (year && !book.short.includes('·') && !book.short.includes(year) && !/\d{4}/.test(book.short)) book.short += " · " + year;
  }
  const lists = Object.entries(kinds).map(([id, label]) => ({ id, label, books: books.filter(b => b.kind === id) }));
  lists.flatMap(l => l.books).forEach((b, i) => { b.number = i + 1; });
  const ordered = flatten(root);
  positionGraph(ordered);
  const layerOrder = ['text', 'redaction', 'manuscript', 'topic', 'record', 'section'];
  return { root, nodes: ordered, count: books.length, connections: bridges.length, lists, episodes,
    layers: layerOrder.map(k => layers.get(k)).filter(Boolean), aliases: Object.fromEntries(aliases) };
}
