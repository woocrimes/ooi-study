# Template analysis — jorisvdb/bio01-study

Repo: https://github.com/jorisvdb/bio01-study (static HTML/CSS/JS, GitHub Pages, no build step).
Clone it to inspect: `git clone --depth 1 https://github.com/jorisvdb/bio01-study.git`

## Structure
```
index.html                 home: chapter table (nr, title, status) + "Exam preparation" links
chapter_N/index.html       chapter index: intro, pages table, quiz-question→page mapping, learning objectives
chapter_N/N.xx_topic.html  one page per topic
chapter_N/assets/          style.css, draw.js (SVG helpers), quiz.js (mini-quiz with hidden answers)
cheatsheet/                cs.css, csN_*.html (one visual page per chapter), stories.html,
                           stories_cards.html (4-per-A4 cut-out flashcards), process_maps.html,
                           onepage.html (landscape A4 summary of everything)
animations/                player.js, anim.css, scenes_*.js, audio/ (narration mp3 + manifest.js)
quiz/                      index.html, app.js (~1100 lines), app.css, data/*.js, img/, pics/,
                           words.html + words.js (term trainer), pictures.html
```

## Topic page anatomy
- Top nav: ← All chapters | Chapter index | next page →
- `<h1>` + one-sentence lede
- Sections, each ending with a Dutch **Samenvatting**
- Inline SVG diagrams (light/dark theme via CSS variables)
- End of page: "what the exam expects", Q&A list, **"To memorize"** box, mini-quiz with hidden answers (`class="ans"`)
- Technical terms explained on first use

## Quiz trainer (quiz/)
- Questions in `quiz/data/chN.js`, `sample.js`, `terms_*.js`, `typein.js`. Each file does:
  ```js
  window.QBANK = window.QBANK || [];
  window.QCONCEPTS = Object.assign(window.QCONCEPTS || {}, { "ch1:dogma": "Label", ... });
  QBANK.push({ ... }, { ... });
  ```
- Question object fields: `id, ch, source ("official"|"extra"|"sample"), concept, type, q, explain, page`, optionally `img`, `shuffle`.
- Types and their specific fields:
  - `mc`    — `options:[...]`, `answer: index`
  - `multi` — `options:[...]`, `answer:[indices]`   (matches OOI "meerdere antwoorden mogelijk")
  - `tf`    — `answer: true|false`                   (matches OOI "beoordeel elke stelling juist/fout")
  - `match` — `pairs:[[left,right],...]`             (good for term ↔ definition)
  - `order` — `items:[...]` in correct order         (good for OGSM, PDCA, strategy order)
  - `fill`  — `q` with `___`, `blanks:[[accepted answers...]]`
- Progress saved in `localStorage` (mistakes, starred questions, sessions; export/import).
- Modes include smart ordering, mistake pool, starred pool, per-chapter selection, per-concept stats.

## Mapping onto OOI
| Template part | For OOI |
|---|---|
| chapter_N per textbook chapter | **Keep** — one chapter per lesson/deck (OOI 1, 2, 3-4, 5, 6, 7, 8, 9, 11, 12 + guest lecture systeemfouten) |
| Topic pages | **Keep**, in Dutch; summaries from slides + speaker notes + transcripts |
| Quiz `mc/multi/tf/match/order/fill` | **Keep** — `multi` and `tf` already match the exam's sample MC formats |
| **Open questions** | **Add a new type `open`**: student types an answer, then sees a model answer and a checklist of key points to self-grade (+ mark the question's weight /60). Biggest gap: open questions (sleutelbegrippen en toepassingen) are a large part of the exam. Suggested fields: `q, weight, model, points:[...], example` |
| words.js term trainer | **Fill with the begrippenlijst** (slide 34). Many items are "X vs Y" pairs → drill the *difference* |
| Cheatsheets / process_maps | **Use for the 14 frameworks** (slide 35): one card each = what, steps, when to use, social-work example |
| onepage.html | Keep: 1 A4 with all frameworks + term pairs |
| Narrated animations | **Mostly drop**; optional for cyclic models (PDCA, single/double/triple loop, Cynefin) |
| Molecular SVG diagrams | Drop; replace with simple model diagrams (Golden Circle, lemniscaat, cirkel van invloed, Cynefin, donut, ToC chain) |
| `source:"sample"` | Use for the exam sample questions in OOI 12 slides 39–42 + any found in the audio |
