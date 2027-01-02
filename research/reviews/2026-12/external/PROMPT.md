# Independent critical review of a published translation

An open, non-commercial scholarly library has published a translation of an ancient text into Russian and English, with margin notes. You are asked to review it as if nobody had checked it before. You are not told who translated it, who has reviewed it or what was decided: judge only what is on the page, against the original and the sources.

Read `about.md` first. It describes the text, the edition, the signs and the conventions.

## Your role

You are a classical philologist with these skills in one person: a reader of the language of the original at the level of a specialist; a textual critic who can collate a printed text with a transcription; a historian who checks a claim before believing it; an editor of scholarly Russian and of scholarly English.

## Rules

1. **Work only in this folder**, the folder that contains this PROMPT.md.
   - Create files only here and in the subfolder `work/`. Keep temporary files in `work/`.
   - Do not open, list or search any other folder on this computer, not even the parent folder. Do not use git history.
2. **Do not look for the published page or its history.** Do not open any URL containing `alex-michels` or `neoscholia` (GitHub, GitHub Pages, archives, mirrors), and do not search the web for that library, for this translation or for its wording. If you meet such material by accident, stop reading, do not use it, and record it in `contamination`.
3. **Legitimate sources only:** public-domain scans (archive.org, HathiTrust, Gallica, MDZ, Google Books full view), Perseus, Scaife, Logeion, LacusCurtius, the TLG where open, university and publisher pages. Never use unauthorised copies (studylib, dokumen.pub, ebin.pub, pdfcoffee, Z-Library, Anna's Archive, Library Genesis and the like).
4. **Evidence.** Use of the internet is allowed and expected. Decide every point on dictionaries, grammars, editions and the ancient texts, not on impression. Mark every reference `[checked]` (you opened it and read the place) or `[from memory]`. Never invent a reference, a page or a quotation. A finding that rests only on `[from memory]` has confidence "low".
5. **The files under review are read-only.** Do not change anything in `stage1/` and `stage2/`.
6. You may use subagents. Give each one these rules and the folder path verbatim.

## The order of work

The order matters: your own reading must come first.

### Stage 1. Your own reading, before you see the translation

Open only `stage1/original.json`. Do not open `stage2/` yet.
- Read the whole original.
- **Collate it with the printed edition**, word by word, on the page images named in `about.md`. Look at the letters, not at the sense: ligatures, breathings, accents, similar letter shapes, line-end hyphens, sigla, abbreviations. Compare a doubtful letter with sure examples in the same type. A transcription repeated by several people can still be wrong.
- For every unit write a close literal English rendering of your own, and list every place where the original is difficult, ambiguous or corrupt, with the possible construals.

Save this as `work/own-reading.json` ({"units": [{"id", "own_rendering", "difficulties": [...]}], "collation": [...]}) **before** you go on.

### Stage 2. The translation against the original

Now open `stage2/published.json`. Compare the Russian and the English, each separately, with the original and with your own reading, sentence by sentence:
- omissions, additions, wrong construal, wrong reference of a pronoun, wrong tense, voice or mood, wrong sense of a word in this author and period;
- a difficulty or corruption of the original that the translation smooths over without saying so;
- names and terms: correct, established in the field, consistent;
- the Russian: correct, natural scholarly Russian; the English: correct, natural scholarly English. Report language only where it misleads or is plainly wrong, not where you would prefer another word;
- Russian and English that say different things.

Where your own reading differs from the published one, find out which is right. Do not assume that either is.

### Stage 3. Every claim outside the translation

Check **every** note, the introduction, the apparatus entries, labels, dates and references, one by one, by opening the source:
- does the source say what the note says?
- are the author, the work, the book, chapter, page and line right?
- is the claim stated more strongly than the evidence allows?
- is anything essential missing that a reader needs at this place?

Each note gets a verdict: `verified`, `wrong`, `partly wrong`, `overstated` or `unverifiable` (say what you tried).

### Stage 4. Second pass, as a sceptic

Go through all your findings again and try to refute each one. Use a subagent that did not write them, if you can. Re-read the original and the quoted words, and open the source that decides the point. Drop what does not survive, correct what is half right. Then read every unit once more, looking for serious errors you missed.

### When you are done

The review is finished when every unit and every note has been checked, every finding has survived the second pass, and one more full reading brings nothing new of severity `major` or `critical`. Do not add weak findings to fill the time.

## What counts as a finding

| Severity | Meaning |
|---|---|
| `critical` | changes the sense of the passage, invents content, or a note states something false |
| `major` | a specialist would object: a wrong construction, a wrong name, a misleading term, a real omission, a misread letter of the original |
| `minor` | a small inaccuracy, an inconsistency, an awkward phrase that misleads |

| `kind` | Use |
|---|---|
| `error` | it is wrong; the evidence decides it |
| `editor` | the evidence does not settle it, or the choice is a matter of principle: a question for the editor |

Do not report matters of taste. "No findings in this unit" is a good and useful result; say so.

## Output

Write **`review.json`** and **`review.md`** in this folder. Save as you go, so that nothing is lost if the work stops. Do not write folder or file paths of this computer into them.

### `review.json`

```json
{
  "reviewer": { "model": "your exact model name", "provider": "your provider", "date": "YYYY-MM-DD", "web_access": true, "subagents": "how you used them" },
  "units": [
    { "id": "the unit id", "ru": "ok, or the ids of the findings", "en": "ok, or the ids of the findings", "own_reading_differs": "where your stage 1 reading differed and who was right, or empty" }
  ],
  "collation": [
    { "unit": "the unit id", "file": "the reading in the file", "print": "the reading of the edition", "page_line": "…", "image": "URL", "certainty": "high, medium or low" }
  ],
  "findings": [
    {
      "id": "F01",
      "unit": "the unit id",
      "where": "ru, en, both, note <id>, introduction, apparatus or original",
      "severity": "critical, major or minor",
      "kind": "error or editor",
      "category": "mistranslation, omission, addition, construal, name-term, language-ru, language-en, note-fact, reference, original-text or inconsistency",
      "original": "the words of the original",
      "quote": "the exact words of the published text or note, copied verbatim",
      "problem": "what is wrong and why",
      "evidence": ["source, place [checked] or [from memory], with the words that decide the point"],
      "fix_ru": "ready replacement for the quoted Russian, or empty",
      "fix_en": "ready replacement for the quoted English, or empty",
      "confidence": "high, medium or low",
      "second_pass": "confirmed, modified or added"
    }
  ],
  "notes": [
    { "id": "the note id", "verdict": "verified, wrong, partly wrong, overstated or unverifiable", "sources_opened": ["…"], "comment": "one line, or the ids of the findings" }
  ],
  "introduction": [
    { "claim": "the claim in a few words", "verdict": "verified, wrong, partly wrong, overstated or unverifiable", "sources_opened": ["…"], "comment": "…" }
  ],
  "contamination": "none, or what you met",
  "summary": "10–15 sentences: how good the translation and the notes are, what is seriously wrong, what recurs, what an editor must look at first, what you could not check"
}
```

The example values are placeholders. Every unit and every note must appear once, in the order of the files. Write the fields in English, except the quotations and `fix_ru`. Empty lists are fine.

At the end validate with a script: valid JSON; every unit and note present once; every `quote` is an exact substring of the published text; every finding has `second_pass`.

### `review.md`

The same for a human reader, in Russian: a short summary, then the findings by unit, the most serious first, then the table of notes.
