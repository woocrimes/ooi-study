# Brief: extracting lecture recordings (phase A)

Course: "Organiseren, Ondernemen & Innoveren" (OOI, UCLL, sociaal werk jaar 3). Exam closed book, open + multiple-choice
questions; the lecturer may ask about anything said in class. Transcripts (Dutch, automatic speech recognition with
errors; classroom chatter and mis-heard words are common): `transcripts/OOI HC xx.txt`, lines `[hh:mm:ss] text`.
Slides for comparison: `notes/slides/OOI_<deck>.md` (decks 1, 2, 3-4, 5, 6, 7, 8, 9, 11, 12) and
`notes/docs/Gastcollege_systeemfouten_slides.md`. The study site already covers the slides (`les/*.html`).

Recording numbers do not map 1:1 to decks — work out per passage which deck/slide the lecturer is talking about.

## Output: one file per recording, `notes/audio/HC_xx.md`
```
# HC xx — topics covered (which decks/slides, with approximate time ranges)

## Exam remarks
- [hh:mm:ss] les <key> · what was said about the exam (e.g. "dit moet je kennen", "dit vraag ik zeker", a sample
  question, how to answer, what is NOT asked). Quote short phrases verbatim where useful.

## Additions per lesson
### les <key>  (keys: les1 les2 les3-4 les5 les6 les7 les8 les9 gast les11 les12)
- [hh:mm:ss] slide n (if identifiable) · TYPE · content
  TYPE is one of:
  DEF   a definition/explanation the lecturer gave in their own words (stated more precisely or differently than the slides)
  EX    an example/case from practice the lecturer told (organisation names fine; NO student names or personal details)
  NUANCE an emphasis, distinction, common mistake, "let op", or a connection between terms
  ANSWER the answer to a question the slides only ask (e.g. "UCLL is een …?", which cases are systeemfouten)
  NEW   content not on any slide at all (e.g. design thinking, zelfsturing, 3 manieren van politiseren,
        maatschappelijke vijfhoek, happy start-up canvas, business model canvas)
  CONFLICT the lecturer says something that contradicts the slides or the site — quote both

## Unclear
- [hh:mm:ss] passages that seem important but are too garbled to trust
```
Rules:
- Be thorough: go through the WHOLE transcript. The goal is that a student who missed class learns everything examinable
  that was said. Skip logistics, chit-chat and pure repetition of slide text (only note it if the lecturer adds something).
- Rewrite in clean Dutch; correct obvious speech-recognition errors only when context makes the meaning certain
  (otherwise put it under Unclear). Never invent.
- Privacy: never record student names, things students said about themselves, or personal details. Lecturer's
  personal anecdotes only if they serve as a course example, anonymised.
- Specifically listen for these open points on the site and report anything relevant as ANSWER/NEW/CONFLICT:
  the "3 manieren van politiseren"; design thinking; zelfsturing; maatschappelijke vijfhoek; organisatie vs onderneming;
  organisatiestructuur definition; minimum number of bestuurders in a vzw (1 vs 3); VOF/CommV legal personality;
  UCLL's legal form; donut inner ring "sociaal plafond" vs "sociaal fundament"; SMART letters A and R; the Golden Circle
  statements and zelfsturing sample question; happy start-up canvas / business model canvas / business model template;
  "ondernemend vermogen"; efficiëntie vs effectiviteit.
- Write only your own `notes/audio/HC_xx.md` files. Report back: per file, topics/decks covered and the count of exam
  remarks; then the most important exam remarks and any CONFLICT items, in a short list.
