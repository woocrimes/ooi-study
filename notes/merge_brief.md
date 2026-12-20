# Brief: merging lecture knowledge into the site (phase B)

Context: Dutch study site for OOI (UCLL). The lesson pages `les/<key>.html` and quiz files `quiz/data/<key>.js` were written
from the slides (see `notes/writer_brief.md` for the page skeleton and quiz format — read it). Lecture recordings have now
been transcribed and extracted into `notes/audio/HC_xx.md`: per recording, "Exam remarks", "Additions per lesson"
(sections `### les<key>` with items typed DEF / EX / NUANCE / ANSWER / NEW / CONFLICT, each with a [hh:mm:ss] timestamp),
and "Unclear". The lecturer may ask about anything said in class, so this knowledge must be on the site.

Your job: for YOUR lesson(s), collect every item tagged with your lesson key from ALL `notes/audio/*.md` files
(grep for `les<key>` — items for your lesson can be in any recording's file) and work them into your lesson page and quiz.
You may consult `transcripts/OOI HC xx.txt` around a timestamp if an item is ambiguous.

## Page (`les/<key>.html`) — edit in place, keep the existing structure
- Integrate each DEF/NUANCE/ANSWER/EX into the section it belongs to, as a box right after the related paragraph:
  `<div class="box class"><p><span class="tag">uit de les</span> … </p></div>`
  (add nothing to assets/style.css; the class `class` has no style of its own — use `<div class="box">`; the tag marks it).
  If the lecturer's definition is more precise than what the page says, ALSO improve the page text itself.
- NEW content that is not on the page at all: add it in the best-fitting section or a new section (with an id, added to
  the "Op deze pagina" list), marked with the "uit de les" tag.
- CONFLICT: decide which version a student should give on the exam. Rule of thumb: what the lecturer explicitly explained
  in class beats speaker notes; the official slide text beats a lecturer's slip of the tongue. Fix the page text, and
  leave a short note: `<p class="src">In de les: … (op de slide: …)</p>`.
- Exam remarks: add each to the "Wat verwacht het examen?" box, marked `<span class="tag">uit de les</span>`, quoting
  short phrases of the lecturer verbatim in „…" where helpful. Things the lecturer said will NOT be asked: add them as
  well ("niet te kennen volgens de docent: …").
- Update "Te kennen" and the mini-quiz where the lecture changes or adds definitions.
- Source line for lecture items: `<p class="src">Bron: les (opname HC xx, ±mm:ss)</p>` — timestamps are fine, do not
  mention file paths.
- Remove or fix any "afgeleid"/derived statement that the lecture now confirms or contradicts.

## Quiz (`quiz/data/<key>.js`) — edit in place
- Fix existing questions whose model answer/answer key conflicts with the lecture.
- ADD new questions about what was said in class: `source: "audio"`, ids `<prefix>-a01`, `-a02`, … (e.g. "l34-a01"),
  same `ch` as the file, `explain` citing "Uit de les (HC xx)". Aim for 5–12 per lesson depending on how much the lecture
  added: definitions in the lecturer's words, the examples he used ("welk voorbeeld gaf de docent van …?"), the exam
  remarks turned into questions, and every ANSWER item. Mix open (with model + points) and multi/tfset.
- Valid JavaScript (esprima check allowed: Python at `$env:LOCALAPPDATA\Programs\Python\Python312\python.exe`).
  Ids unique, page anchors exist.

## Rules
- Refer to the lecturer as "de docent" and to a guest as "de gastspreker"; never use hij/zij for them (the notes guess
  pronouns inconsistently).
- Privacy: no student names, nothing students said about themselves, no personal details of anyone. Organisation
  names are fine. The lecturer's own work examples: anonymised ("praktijkvoorbeeld van de docent").
- Never invent: only what the notes (or transcript) say. Keep Dutch clean and exam-ready.
- Touch ONLY your own lesson files. If you find something that belongs on `begrippen.html` or `kaders.html` (a key-term
  definition the lecturer gave, a framework correction), do not edit those pages — list it in your report as
  "voor begrippen/kaders: …" with the exact proposed text.
- Report: per file, what you added (count of "uit de les" boxes, new sections, new quiz questions), conflicts resolved
  and how, and the begrippen/kaders proposals.
