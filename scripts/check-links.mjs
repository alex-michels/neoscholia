// Check local links, responsive images, unique anchors and accessible references in built HTML.
// Usage: node scripts/check-links.mjs site      (exit code 1 if anything is broken)
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, normalize, relative } from "node:path";

const root = process.argv[2] || "site";
const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) pages.push(p);
  }
})(root);

const problems = [];
const idsCache = new Map();
function ids(file) {
  if (!idsCache.has(file)) {
    const html = readFileSync(file, "utf8");
    const anchors = new Set();
    for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) {
      if (anchors.has(id)) problems.push(`${relative(root, file)}: duplicate id ${id}`);
      anchors.add(id);
    }
    idsCache.set(file, anchors);
  }
  return idsCache.get(file);
}

for (const page of pages) {
  const html = readFileSync(page, "utf8").replace(/<script[\s\S]*?<\/script>/g, "");
  const anchors = ids(page);
  if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) problems.push(`${relative(root, page)}: expected one main heading`);
  for (const [, refs] of html.matchAll(/\s(?:for|aria-controls|aria-labelledby|aria-describedby)="([^"]+)"/g)) {
    for (const id of refs.trim().split(/\s+/)) {
      if (!anchors.has(id)) problems.push(`${relative(root, page)}: missing control or label #${id}`);
    }
  }
  const links = [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
  for (const [, sources] of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const item of sources.split(",")) links.push(item.trim().split(/\s+/)[0]);
  }
  for (const ref of links) {
    if (!ref || /^(https?:|mailto:|tel:|data:)/.test(ref)) continue;
    const [pathq, frag] = ref.split("#");
    const path = pathq.split("?")[0]; // assets carry a ?v= content hash
    const target = path ? normalize(join(dirname(page), path)) : page;
    if (path && !existsSync(target)) { problems.push(`${relative(root, page)}: missing file ${ref}`); continue; }
    if (frag && target.endsWith(".html") && !ids(target).has(decodeURIComponent(frag))) {
      problems.push(`${relative(root, page)}: missing anchor ${ref}`);
    }
  }
  if (/claude\.ai\/artifact\//.test(html)) problems.push(`${relative(root, page)}: link to a claude.ai artifact`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s) in ${pages.length} pages`);
  process.exit(1);
}
console.log(`links ok: ${pages.length} pages checked`);
