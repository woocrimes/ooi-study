# Brief for content writers (lesson pages + quiz data)

Dutch exam study website for "Organiseren, Ondernemen & Innoveren" (OOI, UCLL, sociaal werk, jaar 3).
Exam: closed book, open questions (sleutelbegrippen + toepassingen) and multiple choice, weights x/60.
The lecturer demands precise answers: "Het is niet omdat het niet fout is, dat het ook juist is."

Sources: `notes/slides/OOI_<n>.md` (slide text + speaker notes, per deck), `notes/docs/*.md` (handouts, readers,
guest lecture slides `Gastcollege_systeemfouten_slides.md`), `notes/exam_info.md` (begrippenlijst, 14 handelingskaders,
sample questions). Use ONLY course material as basis; where you add an explanation not literally in the slides, keep it
consistent with them. Cite sources like "(OOI 3-4, slide 12)" or "(Gastcollege systeemfouten, p. 5)".
Make sure every term/framework from exam_info.md that belongs to your lessons is covered precisely.

## 1) Lesson page `les/<key>.html` (keys: les1, les2, les3-4, les5, les6, les7, les8, les9, gast, les11, les12)
Mobile-first, use the existing CSS classes in `assets/style.css` (do not edit it). Skeleton:
```html
<!doctype html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Les N · Titel – OOI</title><link rel="stylesheet" href="../assets/style.css"><script src="../assets/site.js" defer></script></head>
<body><main>
<nav class="top"><a href="../index.html">← Home</a><a href="PREV.html">← PREV-label</a><span class="sp"></span><a href="NEXT.html">NEXT-label →</a></nav>
<h1>Les N · Titel</h1>
<p class="lede">One sentence: what this lesson is about.</p>
<div class="box"><b>Op deze pagina</b><ol><li><a href="#s1">…</a></li>…</ol></div>
<h2 id="s1">…</h2>
<p>…explanation; explain jargon on first use; use social-work examples where the slides do…</p>
<div class="vs"><div><h3>Begrip A</h3><p>…</p></div><div><h3>Begrip B</h3><p>…</p></div></div>   <!-- for every "X vs Y" pair -->
<div class="box sum"><p>2–4 sentence Dutch summary of the section.</p></div>
<p class="src">Bron: OOI N, slides x–y</p>
… more sections …
<h2 id="examen">Wat verwacht het examen?</h2>
<div class="box exam"><ul><li>likely question types for this lesson, what precision is expected</li></ul></div>
<div class="box key"><b>Te kennen</b><ul><li><b>Term</b>: exam-ready precise definition</li>…</ul></div>
<h2 id="miniquiz">Mini-quiz</h2>
<ol class="mq"><li>Question?<div class="ans">Answer.</div></li>… 6–10 items …</ol>
</main></body></html>
```
Prev/next order: les1, les2, les3-4, les5, les6, les7, les8, les9, gast, les11, les12 (no prev on les1, no next on les12).
Simple inline SVG diagrams welcome for models (strokes/fills via currentColor or var(--fg)/var(--accent)/var(--panel)
so dark mode works; viewBox, no fixed width). Thorough but readable: cover everything examinable; skip pure logistics.

## 2) Quiz data `quiz/data/<key>.js` (les1.js … les12.js, gast.js)
```js
window.QBANK = window.QBANK || [];
QBANK.push(
  { id: "l1-01", ch: "1", source: "extra", concept: "organisatie-vs-onderneming", type: "open", weight: 2,
    q: "Wat is het verschil tussen een organisatie en een onderneming?",
    model: "precise exam-ready model answer (HTML allowed)",
    points: ["key point 1", "key point 2"],
    example: "optional social-work example",
    explain: "Bron: OOI 1, slide 7.", page: "../les/les1.html#s2" },
  { id: "l1-02", ch: "1", source: "extra", concept: "...", type: "multi", q: "… (meerdere antwoorden mogelijk)",
    options: ["…"], answer: [0,2], explain: "why + Bron", page: "../les/les1.html#s3" },
  { id: "l1-03", ch: "1", source: "extra", concept: "...", type: "tfset", q: "Beoordeel elke stelling als juist of fout.",
    statements: [["stelling", true, "short why"], ["stelling", false, "short why"]], explain: "Bron …", page: "…" }
);
```
Other types: `mc` (options, answer index), `tf` (answer true/false), `match` (pairs [[left,right],...], right strings
unique), `order` (items in correct order), `fill` (q with ___, blanks [[accepted variants...]]).
`ch` values: "1","2","3-4","5","6","7","8","9","gast","11","12". id prefix e.g. "l34-", "gast-".
~15–25 questions per lesson, roughly half `open` (definitions, differences/connections between terms, "pas toe op een
voorbeeld uit sociaal werk") and half closed (multi / tfset like the real exam: plausible distractors that are
"not wrong but not right"). Must be valid JavaScript — be careful with quotes (prefer double-quoted strings and use
’ or &quot; inside). Page anchors must exist.

Validate: Node is not installed. Check JS by eye, or with Python available at
`$env:LOCALAPPDATA\Programs\Python\Python312\python.exe` (pip install esprima is allowed for a parse check).

Touch only your own files. Report: files written, questions per file, and terms whose answers had to be derived
(not literally defined in the slides).
