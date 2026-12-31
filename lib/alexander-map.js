import MarkdownIt from "markdown-it";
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
    n.books = n.refs.map(id => {
      const book = refs.get(id);
      if (!book) throw Error(n.id + ": нет записи " + id);
      book.nodes.push({ id: n.id, label: n.label });
      book.branches.add(n.branch);
      return book;
    });
  }
  const bridges = files.flatMap(x => x.bridges || []);
  for (const [from, to, type, evidence, note] of bridges) {
    const a = byId.get(from), b = byId.get(to);
    if (!a || !b || a === b || !Object.hasOwn(relations, type) || !note?.trim() ||
        a.links.some(l => l.id === to) || !Array.isArray(evidence) || !evidence.length ||
        new Set(evidence).size !== evidence.length ||
        evidence.some(id => !a.refs.includes(id) && !b.refs.includes(id))) {
      throw Error(`Проверьте связь и её источники: ${from} / ${to} (${type})`);
    }
    const [title, forward, reverse] = relations[type];
    const edge = { note, type, title, books: evidence.map(id => refs.get(id)) };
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
  return { root, nodes: ordered, count: books.length, connections: bridges.length, lists };
}
