import markdownIt from "markdown-it";
import { posix } from "node:path";

// A research dossier also remains downloadable in its original Markdown format.
export function renderDossier(dossier, site) {
  const md = markdownIt();
  md.renderer.rules.link_open = (tokens, i, opts, env, renderer) => {
    const link = tokens[i];
    const href = link.attrGet("href");
    if (href === "article.md") link.attrSet("href", dossier.article);
    else if (!/^(?:[\w+.-]+:|#|\/)/.test(href)) {
      const file = posix.join(posix.dirname(dossier.path), href);
      const kind = file.endsWith("/") ? "tree" : "blob";
      link.attrSet("href", [site.repo, kind, site.branch, file].join("/"));
    }
    return renderer.renderToken(tokens, i, opts);
  };
  md.renderer.rules.table_open = () =>
    '<div class="table-wrap wide" tabindex="0" role="region" aria-label="Таблица"><table class="table">';
  md.renderer.rules.table_close = () => '</table></div>';
  const toc = [];
  let html = md.render(dossier.lead);
  for (const { level, id, number, name, body } of dossier.sections) {
    const label = md.renderInline(name);
    if (level === 2) toc.push({ href: "#" + id, n: number, label });
    html += `<h${level} id="${id}">${number}. ${label}</h${level}>` + md.render(body);
  }
  return { toc, html };
}
