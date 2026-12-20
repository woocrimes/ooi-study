# Open decisions (ask the user before building)

1. **Language** — all content in Dutch to match the exam? (recommended: yes)
2. **Audio** — transcribe all 20 recordings (~15–19 h, ~1.1 GB) to extract sample questions and points the lecturer stressed?
   Several hours of compute (e.g. whisper.cpp / faster-whisper, Dutch model). Can run while the slide-based content is built.
   Output suggestion: `transcripts/OOI HC xxA.txt` with timestamps, then `notes/audio_questions.md` listing every
   question/"dit komt op het examen"-type remark with file + timestamp.
3. **Hosting** — GitHub Pages repo like bio01-study, or a private shareable page?

# Suggested build order
1. Extract text + speaker notes from all decks in `PPT\` → `notes/slides/OOI_N.md` (same method as `notes/ooi12_slides.md`, python-pptx).
2. Start audio transcription (if approved).
3. Glossary (begrippenlijst) + 14 framework cards first — highest exam value.
4. Quiz bank: sample questions (source "sample"), then per-lesson `extra` questions; add the new `open` type to `quiz/app.js`.
5. Chapter/topic pages per lesson.
6. Cheatsheets, one-page A4 summary.
7. Check: every answer traced to a slide/transcript; open questions have model answers in exam-ready precision.
