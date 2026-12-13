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

## Lessons, interactive graphs and practical physics (Dec 2026)

- **Lessons are notes.** Each lesson part is one note ("Note 2 of 4") with numbered sections: concept, relationship (big equation), what it means (symbol table), worked example (step-by-step solution with a boxed answer) and quick checks. Continue unlocks once the quick checks are answered. Students resume at the last note they opened.
- **Interactive graphs** (`ix` step field, code in `app.js` under "Interactive graphs"): `shm` (linked x/v/a graphs with a moving mass), `cap` (charge/discharge with R and C sliders), `field` (two point charges, field lines, equipotentials and a probe) and `material` (stress–strain regions explained). Each widget has tasks the student must solve by using it.
- **Rebuilt A2 lessons:** `content/lessons-physics-a2.js` replaces the short SHM, capacitance and fields lessons and adds the stress–strain explorer to Solids.
- **Question types:** every bank item is tagged recall / application / evaluation (`ty`, or worked out: generated = application, static MC = recall, written or table = evaluation). The bank can be filtered by type.
- **Written answers:** `w: 1` with `ms` (mark points). Students write an answer, then tick the mark-scheme points they made; `need` sets how many are needed.
- **Data tables:** `tbl: { h: [...], r: [[...]] }` on a question or practical.
- **Evaluation bank:** `content/bank-eval.js` (graph reading, data analysis, uncertainties, method evaluation, written explanations).
- **Practical physics** (physics only, tab `#cwrs/ymarferol`): `content/practical-physics.js` holds five experiments (Young modulus, resistivity, Planck constant, mass–spring SHM, capacitor discharge) with apparatus, method, results and questions.

Still to do: a native Welsh speaker should check the new Welsh text; the specification has not been mapped line by line, so coverage is not complete.

## Navigation and theme (Dec 2026)

- Top bar: Home · subject · My courses · Glossary.
- `#cwrs` is the subject hub: only Learn, Practise, Practical physics (physics) and My progress.
- `#cwrs/gwersi` = Learn (all topics, each row opens the topic), `#cwrs/banc` = Practise (question bank), `#cwrs/ymarferol` = Practical physics. Each sub-page has one back link to the hub.
- `theme.css` holds the monochrome + green theme. Delete its `<link>` in `index.html` to go back to the old indigo look.
