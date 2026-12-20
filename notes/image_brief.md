# Brief: reading image-only slides (phase C)

The site (Dutch study site for OOI, UCLL) was written from the TEXT of the slides (`notes/slides/OOI_<deck>.md`) plus
lecture recordings (`notes/audio/HC_xx.md`). Many slides are images only (diagrams, schemas, screenshots with text,
tables as pictures); their content was never read for some lessons. These images are now extracted to
`notes/images/<deck>/slideNN_k.<ext>` (only slides with pictures and < 25 words of text). Open each one with the Read
tool (it shows images). Skip pure decoration (stock photos, logos, cartoons without exam content), but note what a
cartoon illustrates if the lecturer used it as an example.

For each image with exam-relevant content (a model, a schema, definitions, a list, steps, a table, an example):
1. Check whether that content is already on the lesson page `les/<key>.html` (and correct if the page got it wrong,
   e.g. a derived answer the image now settles, or labels taken from a handout that the slide shows differently).
2. If missing or incomplete: add it to the matching section, marked `<span class="tag">van de slide</span>` (a figure
   that was not in the slide text), with `<p class="src">Bron: OOI n, slide x (figuur)</p>`. Reproduce models as a
   small inline SVG or an HTML table/list where useful (SVG colours via currentColor / var(--fg) / var(--accent) /
   var(--panel); viewBox, no fixed width). Do NOT copy photos/screenshots into the site.
3. Add quiz questions (`quiz/data/<key>.js`, `source: "extra"`, ids `<prefix>-f01`, `-f02`, …) for substantial new
   content: about 1 per new model/list, open or order/match/multi as fits.
Keep the existing structure, the "uit de les" boxes and all lecture content. If a figure contradicts what the lecturer
said, keep the lecturer's version and note the difference. Read `notes/writer_brief.md` for the page skeleton and quiz
format; keep quiz files valid JavaScript (esprima check allowed: Python at
`$env:LOCALAPPDATA\Programs\Python\Python312\python.exe`), ids unique, page anchors existing.

Touch only your own lesson files. Things for `begrippen.html` / `kaders.html`: list them in your report with exact
proposed text. Refer to the lecturer as "de docent" (no hij/zij). No personal names of students; organisation names fine.
Report: per deck, which slides had exam content, what you added or corrected (counts), quiz questions added, and the
begrippen/kaders proposals.
