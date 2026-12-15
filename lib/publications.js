// The site and the index builder use the same list of published texts and articles.
// Read only the page metadata. Plans in studies.yaml and catalogue proposals are not publications.
import { readFileSync, readdirSync } from "node:fs";
import { load } from "js-yaml";

export function publications() {
  const sources = [];
  for (const file of readdirSync("src").filter(f => f.endsWith(".njk")).sort()) {
    const header = readFileSync("src/" + file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
    if (!header) continue;
    const p = load(header[1]);
    if (!["reader", "article"].includes(p.pageType)) continue;
    const key = p.pageType === "reader" ? p.textKey : p.articleKey;
    if (!key || !p.permalink || !p.indexLabel || !p.version || !p.card || !p.status)
      throw new Error(`src/${file}: проверьте textKey/articleKey, permalink, indexLabel, version, card и status`);
    sources.push({
      key, type: p.pageType, href: p.permalink, label: p.indexLabel, version: p.version,
      title: p.card.title, order: p.card.order || 99, edition: p.edition, dossier: p.dossier,
    });
  }
  return sources.sort((a, b) => a.order - b.order);
}

// The index builder and the HTML page must agree about the section anchors.
export function dossierData(article) {
  const path = `research/studies/${article.key}/dossier.md`;
  const source = readFileSync(path, "utf8").replace(/\r\n/g, "\n");
  const [header, ...parts] = source.split(/(?=^#{2,3} \d+(?:\.\d+)?\.\s)/m);
  const title = header.split("\n")[0].replace(/^# /, "");
  const sections = parts.map(part => {
    const [, hashes, number, name, body] = part.match(/^(#{2,3}) (\d+(?:\.\d+)?)\. ([^\n]+)\n([\s\S]*)$/);
    return { level: hashes.length, number, id: "s" + number.replace(".", "-"), name, body };
  });
  if (!sections.length) throw new Error(path + ": нужны нумерованные разделы ## 1. …");
  return { path, title, lead: header.slice(header.indexOf("\n")), sections, article: article.href,
    href: article.dossier.replace(/\.md$/, ".html"), download: article.dossier, label: "Досье к статье " + article.label };
}

export function corpus() {
  const pages = publications();
  return [...pages, ...pages.filter(p => p.dossier).map(p => ({ type: "dossier", ...dossierData(p) }))];
}
