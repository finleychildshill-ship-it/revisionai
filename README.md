# Adolygu: WJEC revision (test version)

Subjects: A level Mathematics and A level Physics (WJEC), Welsh first.

Welsh-first, gamified revision for the whole WJEC A level Maths course: 4 units, 50 topics, a step-by-step lesson for every topic (Dysgu), 179 original practice questions with hints and worked solutions (Ymarfer), flashcards, summaries and a Welsh–English glossary. Units 2 and 4 are split into Ystadegaeth / Statistics and Mecaneg / Mechanics to match the WJEC specification. XP, levels, daily streak and goal are saved in the browser (localStorage).

## Files
- `index.html`, `style.css`, `app.js`: the site (no build step).
- `content/physics1.js` … `physics4.js`: Physics units 1–5 (tagged `subj: "physics"`, AS units `as: true`). `content/lessons-physics.js`, `content/graphs-physics.js` (also the Physics glossary).
- `content/unit1.js` … `unit4.js`: notes, questions, flashcards per topic. `content/lessons-pure.js`, `content/lessons-applied.js`: guided lessons. `content/glossary.js`: terms.

Lesson steps: `{ r: [cy, en] }` explanation, `{ ex: [cy, en], s: steps }` worked example, `{ mc: [cy, en], o: options, k: correct index, w: [cy, en] }` quick check. Multiple-choice practice questions use `o` and `k` instead of `a`.

## Adding a question
`{ id: "q-unique", m: marks, q: [cy, en], a: [["label cy|label en", value, tolerance]], u: 1 /* any order */, h: [cy, en], s: [[cy steps], [en steps]] }`
Use `{any: [2, 3]}` as a value to accept any of several answers. Maths goes in `$...$` (KaTeX).

## Run locally
Open `index.html` in a browser, or `python3 -m http.server`.

Welsh is a first draft and needs checking by a fluent speaker. Not affiliated with WJEC.


## Question bank and practice (Dec 2026)
- `content/bank-*.js` register questions with `BANK_ADD(topicId, [...])`. Each item is either a fixed multiple-choice question or `{ d, m, gen: (r) => question }`, which builds a fresh version with new numbers every time (`r.int`, `r.step`, `r.pick`, `r.shuffle`). `d` is difficulty: 1 foundation, 2 standard, 3 challenging.
- Guided practice (Ymarfer) = the topic's core questions + up to 6 easier bank questions, with hints.
- Question bank tab (`#cwrs/banc`): filter by unit, topic, level and status; no hints; mark scheme after each answer.
- Physics answers with a unit show unit buttons; the unit must be right.
- Marking accepts signs, units, "x =", standard form in any spelling and any answer correctly rounded to 2+ s.f.
- My progress (`#cynnydd`): accuracy per topic from every answer, strengths and topics that need work.
- Checks: `/tmp/checkbank.js` (structure, variants), `/tmp/katexcheck.js` (every maths fragment renders), `/tmp/bankall.py` (answers every topic in the browser).
