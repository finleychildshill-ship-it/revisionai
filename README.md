# WJEC A level Maths revision (test version)

Welsh-first, gamified revision for the whole WJEC A level Maths course: 4 units, 35 topics, 104 original questions with hints and worked solutions, flashcards and a Welsh–English glossary. XP, levels, daily streak and goal are saved in the browser (localStorage).

## Files
- `index.html`, `style.css`, `app.js`: the site (no build step).
- `content/unit1.js` … `unit4.js`: notes, questions, flashcards per topic. `content/glossary.js`: terms.

## Adding a question
`{ id: "q-unique", m: marks, q: [cy, en], a: [["label cy|label en", value, tolerance]], u: 1 /* any order */, h: [cy, en], s: [[cy steps], [en steps]] }`
Use `{any: [2, 3]}` as a value to accept any of several answers. Maths goes in `$...$` (KaTeX).

## Run locally
Open `index.html` in a browser, or `python3 -m http.server`.

Welsh is a first draft and needs checking by a fluent speaker. Not affiliated with WJEC.
