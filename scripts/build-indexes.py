"""Build the four cross-publication indexes. See research/indexes/README.md."""
import hashlib
import html
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
sys.stderr.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parents[1]
GAZ = ROOT / "research" / "indexes"
OUT = ROOT / "src" / "_data" / "indexes.json"


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def load(name):
    return read(GAZ / f"{name}.json")


def corpus():
    command = "import {corpus} from './lib/publications.js'; console.log(JSON.stringify(corpus()))"
    return json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", command], cwd=ROOT, encoding="utf-8"))


PAGES = corpus()
PDF = load("dissertation")
SOURCES = [{"id": Path(p["href"]).stem, "label": p["label"], "href": p["href"], "type": p["type"],
            "version": p.get("version", "")} for p in PAGES] + [PDF["source"]]
TEXTS = {p["id"]: p["label"] for p in SOURCES}
HREFS = {p["id"]: p["href"] for p in SOURCES}


def strip(s):
    # Ignore markup, URL components and Markdown link targets.
    return html.unescape(re.sub(r"<[^>]+>|\]\([^)]+\)|https?://\S+", " ", s or ""))


def reader_units(p):
    """The same two data formats as text-body.njk. A bilingual note is one reference."""
    base = ROOT / "src/_data"
    filename = p["key"] + ".json"
    is_scholia = (base / "scholia" / filename).exists()
    data = read(base / ("scholia" if is_scholia else "texts") / filename)
    t = p.get("edition", data)
    yield "text", "текст", [t["title"], t.get("subtitle"), t.get("source")]
    if t.get("intro_ru"):
        yield "about", "введение", [t["intro_ru"], t.get("intro_en")]
    if is_scholia:
        verses = [v[k] for v in data["homer"] for k in ("grc", "ru", "en")]
        yield "homer-h", t["verseTitle"].split(" — ")[0], [t["verseSource"], t["verseTitle"], *verses]
        for s in data["scholia"]:
            yield s["id"], s["ref"], [s["lemma"], *(part[k] for part in s["parts"] for k in ("grc", "ru", "en"))]
            for n in s["notes"]:
                yield n["id"], f"прим. {n['mark']}", [n["ru"], n["en"]]
    else:
        for c in data["chapters"]:
            h = c.get("heading") or {}
            yield "c" + str(c["chapter"]), t.get("refPrefix", "") + str(c["chapter"]), [
                h.get("ru"), h.get("en"), c.get("orig", c.get("latin")), c["ru"], c["en"]]
            notes = {n["n"]: [n["ru"], n["en"]] for n in c.get("notes", [])}
            for lang in ("ru", "en"):
                for n in c.get("notes_" + lang, []):
                    notes.setdefault(n["n"], []).append(n["text"])
            for num, texts in notes.items():
                yield f"n{num}", f"прим. {num}", texts
    if t.get("bibliography"):
        yield "bibliography", "литература", [item[k] for item in t["bibliography"] for k in ("ru", "en")]
    if t.get("process"):
        yield "process", "подготовка текста", [t["process"]["text"]]


def article_units(p):
    path = ROOT / "research/studies" / p["key"] / "article.md"
    source = path.read_text(encoding="utf-8")
    notes = re.findall(r"^\[\^(\d+)\]:\s*(.+)$", source, re.M)
    body = re.sub(r"^\[\^\d+\]:.*$", "", source, flags=re.M)
    sections = [part.partition("\n") for part in re.split(r"^## ", body, flags=re.M)[1:]]
    abstracts = [v for k, _, v in sections if k.startswith(("Аннотация", "Abstract"))]
    if abstracts:
        yield "abstract", "аннотация", abstracts
    for title, _, text in sections:
        m = re.match(r"(\d+)\.\s", title)
        if m:
            yield f"s{m[1]}", f"§ {m[1]}", [title, text]
        elif title.startswith("Приложение"):
            intro, *blocks = re.split(r"^### ", text, flags=re.M)
            yield "appx", "приложение", [title, intro]
            for i, block in enumerate(blocks, 1):
                parts = block.split("\n", 1)[0].split(" · ")
                greek_lemma = len(parts) > 1 and re.search(r"[Ͱ-Ͽἀ-῿]", parts[1])
                head = parts[0] + (" " + parts[1] if greek_lemma else "")
                yield f"appx-{i}", f"приложение, {head}", [block]
        elif title.startswith("Литература"):
            yield "refs", "литература", [text]
    for n, t in notes:
        yield f"n{n}", f"прим. {n}", [t]


def dossier_units(p):
    for part in p["sections"]:
        yield part["id"], "§ " + part["number"], [part["name"], part["body"]]


def units():
    readers = {"article": article_units, "reader": reader_units, "dossier": dossier_units}
    return [(Path(p["href"]).stem, anchor, label, [strip(x) for x in strings])
            for p in PAGES for anchor, label, strings in readers[p["type"]](p)]


def compile_entry(e):
    pats = [p for lang in ("ru", "en", "la", "grc") for p in e.get("patterns", {}).get(lang, []) if p]
    # Group alternatives so the regex engine only scans a passage once per entry.
    rx = re.compile("|".join(pats)) if pats else None
    return rx, [re.compile(p) for p in e.get("exclude", []) if p]


def find_refs(e, unit_list):
    rx, ex = compile_entry(e)
    if not rx:
        return []
    refs = []
    for page, anchor, label, strings in unit_list:
        if page not in e.get("only_pages", TEXTS) or page in e.get("exclude_pages", []):
            continue
        text = strings if isinstance(strings, str) else " \n ".join(strings)
        for m in rx.finditer(text):
            if m.start() and (text[m.start() - 1].isalnum() or text[m.start() - 1] == "_"):
                continue
            around = text[max(0, m.start() - 40): m.end() + 40]
            if not any(x.search(around) for x in ex):
                refs.append({"page": page, "anchor": anchor, "label": label})
                break
    return refs


def group(refs):
    out = []
    for page, name in TEXTS.items():
        links = [{"href": f"{HREFS[page]}#{r['anchor']}", "label": r["label"]} for r in refs if r["page"] == page]
        if links:
            out.append({"id": page, "text": name, "links": links})
    return out


def sort_key(s):
    return s.lower().replace("ё", "е").lstrip("«(„")


def locus_key(s):
    return [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", s)]


def pdf_refs(section, entry_id):
    """Intervals are inclusive and use PDF page numbers, including covers."""
    previous = 0
    refs = []
    for span in PDF["pages"].get(section, {}).get(entry_id, []):
        limits = str(span).split("-")
        start, end = int(limits[0]), int(limits[-1])
        if len(limits) > 2 or not previous < start <= end <= PDF["page_count"]:
            raise ValueError(f"{section}/{entry_id}: неверный диапазон страниц PDF {span}")
        previous = end
        refs.append({"page": PDF["source"]["id"], "anchor": f"page={start}", "label": "–".join(limits)})
    return refs


def dictionary(key):
    entries = load(key) + PDF["entries"].get(key, [])
    if key == "works":
        by_id = {w["id"]: w for w in entries}
        for item in load("dossiers"):
            if item["id"] in by_id:
                by_id[item["id"]]["loci"].extend(item["loci"])
            else:
                entries.append(item)
    ids = {e["id"] for e in entries}
    if len(ids) != len(entries):
        raise ValueError(f"{key}: повторяется идентификатор")
    missing = PDF["pages"].get(key, {}).keys() - ids
    if missing:
        raise ValueError(f"{key}: нет статей для ссылок на PDF {missing}")
    for e in entries:
        for scope in ("only_pages", "exclude_pages"):
            if set(e.get(scope, [])) - TEXTS.keys():
                raise ValueError(f"{key}/{e['id']}: неизвестная публикация в {scope}")
    return entries


def main():
    if len(SOURCES) != len(TEXTS):
        raise ValueError("Повторяющийся адрес публикации")
    if hashlib.sha256((ROOT / PDF["file"]).read_bytes()).hexdigest() != PDF["sha256"]:
        raise ValueError("PDF изменился. Проверьте пагинацию в research/indexes/dissertation.json.")
    unit_list = [(p, a, l, " \n ".join(strings)) for p, a, l, strings in units()]
    anchors = {(p, a): label for p, a, label, _ in unit_list}
    if len(anchors) != len(unit_list):
        raise ValueError("Повторяющийся якорь в публикации")
    problems = []
    sections = {}

    for key, title in (("names", "Имена и мифы"), ("places", "Места"), ("authors", "Авторы")):
        entries = []
        for e in dictionary(key):
            refs = find_refs(e, unit_list) + pdf_refs(key, e["id"])
            if not refs and key != "authors":  # an author may be cited without being named; see below
                print(f"Пропуск {key}: {e['id']} ({e['ru']}) — нет упоминаний")
                continue
            entries.append({k: e.get(k, "") for k in ("id", "ru", "en", "orig", "kind", "gloss_ru", "wikidata", "pleiades")}
                           | {"refs": group(refs), "n": len(refs)})
        sections[key] = {"title": title, "entries": sorted(entries, key=lambda x: sort_key(x["ru"]))}

    works = dictionary("works")
    authors = {a["id"]: a for a in sections["authors"]["entries"]}
    wentries = []
    for w in works:
        loci = {}
        for l in w.get("loci", []):
            if (l["page"], l["anchor"]) not in anchors:
                problems.append(f"works: {w['id']} {l['locus']} — anchor {l['page']}#{l['anchor']} not found")
                continue
            loci.setdefault(l["locus"], []).append({"page": l["page"], "anchor": l["anchor"], "label": anchors[(l["page"], l["anchor"])]})
        pdf = pdf_refs("works", w["id"])
        if pdf:
            loci.setdefault("", []).extend(pdf)
        if w.get("author_id") not in (None, "", "anon") and w["author_id"] not in authors:
            problems.append(f"works: {w['id']} — неизвестный автор {w['author_id']}")
        if not loci:
            problems.append(f"works: {w['id']} ({w['ru']}) — не указаны места")
            continue
        a = authors.get(w.get("author_id", ""))
        wentries.append({"id": w["id"], "ru": w["ru"], "en": w.get("en", ""), "orig": w.get("orig", ""), "abbr": w.get("abbr", ""),
                         "wikidata": w.get("wikidata", ""), "author": a["ru"] if a else "", "author_id": a["id"] if a else "",
                         "loci": [{"locus": k, "refs": group(v)} for k, v in sorted(loci.items(), key=lambda kv: locus_key(kv[0]))],
                         "n": sum(len(v) for v in loci.values())})
    sections["works"] = {"title": "Произведения", "entries": sorted(wentries, key=lambda x: (sort_key(x["author"] or x["ru"]), sort_key(x["ru"])))}
    # A source filter also keeps authors cited only through a work and hides unrelated passages.
    for sec in sections.values():
        for entry in sec["entries"]:
            ids = set()
            for item in entry.get("loci", [entry]):
                item["sources"] = " ".join(r["id"] for r in item["refs"])
                ids.update(item["sources"].split())
            entry["sources"] = " ".join(sorted(ids))
    for a in sections["authors"]["entries"]:
        a["works"] = [{k: w[k] for k in ("id", "ru", "sources")} for w in sections["works"]["entries"] if w["author_id"] == a["id"]]
        cited_in = {p for w in a["works"] for p in w["sources"].split()}
        a["work_sources"] = " ".join(sorted(cited_in))
        a["sources"] = " ".join(sorted(cited_in.union(a["sources"].split())))
    for a in [a for a in sections["authors"]["entries"] if not a["refs"] and not a["works"]]:
        print(f"Пропуск authors: {a['id']} ({a['ru']}) — в публикациях нет упоминаний или цитат")
    sections["authors"]["entries"] = [a for a in sections["authors"]["entries"] if a["refs"] or a["works"]]

    order = ["authors", "works", "places", "names"]
    for k in order:
        s = sections[k]
        s["count"] = len(s["entries"])
        top = sorted(s["entries"], key=lambda x: -x["n"])[:3]
        s["sample"] = ", ".join(x["ru"] for x in top) + "…"  # a short teaser for the home page
        letters = []
        for x in s["entries"]:
            ch = sort_key(x["author"] if k == "works" and x["author"] else x["ru"])[:1].upper()
            x["letter"] = ch
            if ch not in letters:
                letters.append(ch)
        s["letters"] = letters
    coverage = {s["id"]: 0 for s in SOURCES}
    for sec in sections.values():
        for entry in sec["entries"]:
            for item in entry.get("loci", [entry]):
                for ref in item["refs"]:
                    coverage[ref["id"]] += len(ref["links"])
    for s in SOURCES:
        s["count"] = coverage[s["id"]]
        if not s["count"]:
            problems.append(f"{s['id']}: публикация не представлена в указателях")
    print({k: sections[k]["count"] for k in order})
    print(coverage)
    if problems:
        raise SystemExit("\n".join(problems))
    output = {"sources": SOURCES, "order": order, "sections": sections}
    data = json.dumps(output, ensure_ascii=False, indent=1) + "\n"
    if "--check" in sys.argv:
        if not OUT.exists() or OUT.read_text(encoding="utf-8") != data:
            raise SystemExit("Указатели устарели. Запустите python scripts/build-indexes.py")
    else:
        OUT.write_text(data, encoding="utf-8", newline="\n")

    if "--check-ids" in sys.argv:
        check_ids(sections)


def check_ids(sections):
    """Print Wikidata labels and Pleiades titles next to our names, for a human check."""
    report = []
    qids = [(k, e) for k in ("names", "places", "authors", "works") for e in sections[k]["entries"] if e.get("wikidata")]
    for i in range(0, len(qids), 40):
        chunk = qids[i:i + 40]
        url = "https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels|descriptions&languages=en|ru&ids=" + "|".join(e["wikidata"] for _, e in chunk)
        req = urllib.request.Request(url, headers={"User-Agent": "Neoscholia index builder (https://github.com/alex-michels/neoscholia)"})
        data = json.loads(urllib.request.urlopen(req, timeout=60).read())["entities"]
        for k, e in chunk:
            ent = data.get(e["wikidata"], {})
            lab = ent.get("labels", {})
            report.append({"index": k, "id": e["id"], "ours": e["ru"], "wikidata": e["wikidata"],
                           "label_en": lab.get("en", {}).get("value", "—"), "label_ru": lab.get("ru", {}).get("value", "—"),
                           "desc": ent.get("descriptions", {}).get("en", {}).get("value", "")})
    for e in sections["places"]["entries"]:
        if e.get("pleiades"):
            req = urllib.request.Request(f"https://pleiades.stoa.org/places/{e['pleiades']}/json", headers={"User-Agent": "Neoscholia index builder"})
            try:
                title = json.loads(urllib.request.urlopen(req, timeout=60).read()).get("title", "—")
            except Exception as ex:  # noqa: BLE001
                title = f"error: {ex}"
            report.append({"index": "places", "id": e["id"], "ours": e["ru"], "pleiades": e["pleiades"], "title": title})
    (GAZ / "ids-check.json").write_text(json.dumps(report, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    print(f"ids checked: {len(report)} → research/indexes/ids-check.json")


if __name__ == "__main__":
    main()
