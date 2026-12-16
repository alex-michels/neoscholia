import MarkdownIt from "markdown-it";

const md = new MarkdownIt("zero").enable("emphasis");
const kinds = { edition: "Издания и источники", translation: "Переводы", study: "Исследования" };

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
export function makeAtlas(parts) {
  const files = Object.values(parts);
  const nodes = files.flatMap(x => x.nodes || []).map(x => ({
    ...x, children: [], links: [], path: [],
  }));
  const books = files.flatMap(x => x.books || []).map(x => ({
    ...x, nodes: [], branches: new Set(), html: md.renderInline(x.cite || ""),
  }));
  const byId = register(nodes, "Карта");
  const refs = register(books, "Библиография");
  const root = byId.get("root");
  if (!root || root.parent) throw Error("Нет начального узла root");
  const link = (a, b, note) => {
    if (!a || !b || a === b || !note || a.links.some(l => l.id === b.id)) {
      throw Error("Проверьте связь " + note);
    }
    a.links.push({ id: b.id, label: b.label, note });
    b.links.push({ id: a.id, label: a.label, note });
  };
  for (const n of nodes) {
    if (!n.label || !n.date || !n.text || !n.refs?.length || new Set(n.refs).size !== n.refs.length) {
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
    for (const edge of n.related || []) link(n, byId.get(edge.id), edge.note);
  }
  for (const [from, to, note] of files.flatMap(x => x.bridges || [])) link(byId.get(from), byId.get(to), note);
  const order = ["greek", "latin", "west", "slavic", "orient", "islam", "folk", "motifs", "manuscripts"];
  root.children.sort((a,b) => order.indexOf(a.id) - order.indexOf(b.id));
  const flatten = n => [n, ...n.children.flatMap(flatten)];
  const alphabet = new Intl.Collator("ru", { sensitivity: "base", ignorePunctuation: true });
  books.sort((a, b) => alphabet.compare(a.cite, b.cite));
  for (const book of books) {
    if (!book.nodes.length || !book.cite || !Object.hasOwn(kinds, book.kind) ||
        (book.url && !/^https?:\/\//.test(book.url))) throw Error("Проверьте запись " + book.id);
    book.sections = [...book.branches].join(" ");
    const year = book.cite.replace(/обращени[ея].*$/i, "").match(/\b(1[4-9]|20)\d\d\b/g)?.at(-1);
    const name = book.cite.split("*")[0].replace(/[,.\s]+$/, "");
    if (!book.short) {
      const byline = (name || book.cite.split("*")[1] || book.cite).split(/[,;]|\s\/\//)[0];
      const initials = byline.match(/^.{2,28}?\s+(?:\p{Lu}(?:\.-\p{Lu})?\.\s*)+/u);
      const author = (initials?.[0] || byline.split(/\s+\(|\s+\/|\.\s+/)[0]).trim();
      book.short = author.length > 30 ? author.slice(0, 29).replace(/\s+\S*$/, "") + "…" : author;
    }
    if (year && !book.short.includes('·') && !book.short.includes(year) && !/\d{4}/.test(book.short)) book.short += " · " + year;
  }
  const lists = Object.entries(kinds).map(([id, label]) => ({ id, label, books: books.filter(b => b.kind === id) }));
  lists.flatMap(l => l.books).forEach((b, i) => { b.number = i + 1; });
  return { root, nodes: flatten(root), count: books.length, lists };
}
