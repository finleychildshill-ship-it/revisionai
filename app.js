{
const C = window.CONTENT;
const KEY = "wjecmaths.v1";

// ---------- interface text ----------
const T = {
  cy: {
    brand: "Mathemateg UG", navTopics: "Pynciau", navGlossary: "Geirfa", langBtn: "English",
    banner: "Fersiwn prawf. Mae'r Gymraeg yn ddrafft ac angen ei gwirio. Cwestiynau gwreiddiol yn arddull CBAC – nid yw'r wefan hon yn gysylltiedig â CBAC.",
    footer: "Mae eich cynnydd yn cael ei gadw yn y porwr hwn yn unig.",
    homeTitle: "Adolygu Mathemateg UG CBAC", homeLede: "Dewiswch bwnc. Ymarferwch gwestiynau, gwiriwch eich atebion a gweld y datrysiad llawn.",
    done: "cywir", notes: "Nodiadau", questions: "Cwestiynau", cards: "Cardiau fflach",
    marks: "marc", question: "Cwestiwn", check: "Gwirio", hint: "Awgrym", showSol: "Dangos y datrysiad", hideSol: "Cuddio'r datrysiad",
    solution: "Datrysiad", allRight: "Cywir! Da iawn.", someWrong: "Ddim yn hollol. Mae'r blychau coch yn anghywir.", fillAll: "Llenwch bob blwch yn gyntaf.", badNum: "Rhowch rif, e.e. 3, -0.87 neu 32/3.",
    tapFlip: "Tapiwch i droi'r cerdyn", knew: "Roeddwn i'n gwybod", notYet: "Ddim eto", cardOf: "Cerdyn", of: "o", box: "Blwch",
    glossTitle: "Geirfa", glossLede: "Termau Cymraeg a Saesneg ar gyfer y pynciau hyn.", welsh: "Cymraeg", english: "Saesneg", back: "← Pynciau"
  },
  en: {
    brand: "AS Maths", navTopics: "Topics", navGlossary: "Glossary", langBtn: "Cymraeg",
    banner: "Test version. The Welsh is a draft and needs checking. Original questions in WJEC style – this site is not affiliated with WJEC.",
    footer: "Your progress is saved in this browser only.",
    homeTitle: "WJEC AS Maths revision", homeLede: "Pick a topic. Practise questions, check your answers and see the full solution.",
    done: "correct", notes: "Notes", questions: "Questions", cards: "Flashcards",
    marks: "mark", question: "Question", check: "Check", hint: "Hint", showSol: "Show solution", hideSol: "Hide solution",
    solution: "Solution", allRight: "Correct! Well done.", someWrong: "Not quite. The red boxes are wrong.", fillAll: "Fill in every box first.", badNum: "Enter a number, e.g. 3, -0.87 or 32/3.",
    tapFlip: "Tap to flip the card", knew: "I knew it", notYet: "Not yet", cardOf: "Card", of: "of", box: "Box",
    glossTitle: "Glossary", glossLede: "Welsh and English terms for these topics.", welsh: "Welsh", english: "English", back: "← Topics"
  }
};

// ---------- saved state (this browser only) ----------
let S = { lang: "cy", q: {}, cards: {} };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) S = Object.assign(S, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const t = k => T[S.lang][k];
const L = o => o[S.lang];
const app = document.getElementById("app");

// Bold **text** in our own content (content is ours, not user input).
const md = s => s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

function maths(el) {
  if (window.renderMathInElement) {
    renderMathInElement(el, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });
  }
}

// Accepts 3, -0.87, −2, 32/3, 1,54 (comma as decimal point).
function num(s) {
  s = String(s).trim().replace(/−/g, "-").replace(/\s+/g, "");
  if (!s) return NaN;
  if (/^[-+]?\d+(\.\d+)?\/[-+]?\d+(\.\d+)?$/.test(s)) { const [a, b] = s.split("/").map(Number); return b === 0 ? NaN : a / b; }
  s = s.replace(",", ".");
  return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : NaN;
}
const close = (x, a) => Math.abs(x - a.value) <= (a.tol || 0) + 1e-9;

function topicScore(tp) {
  const right = tp.questions.filter(q => S.q[q.id] && S.q[q.id].correct).length;
  return { right, total: tp.questions.length };
}

// ---------- views ----------
function home() {
  app.innerHTML = `<h1>${t("homeTitle")}</h1><p class="lede">${t("homeLede")}</p>
    <div class="topics">${C.topics.map(tp => {
      const s = topicScore(tp);
      return `<a class="topic" href="#${tp.id}"><b>${L(tp.title)}</b><small>${L(tp.spec)}</small>
        <div class="meter"><i style="width:${(100 * s.right / s.total).toFixed(0)}%"></i></div>
        <small>${s.right} / ${s.total} ${t("done")}</small></a>`;
    }).join("")}</div>`;
}

function glossary() {
  app.innerHTML = `<p><a href="#">${t("back")}</a></p><h1>${t("glossTitle")}</h1><p class="lede">${t("glossLede")}</p>
    <table><thead><tr><th>${t("welsh")}</th><th>${t("english")}</th></tr></thead><tbody>
    ${C.glossary.map(([cy, en]) => `<tr><td>${cy}</td><td>${en}</td></tr>`).join("")}</tbody></table>`;
}

let tab = "questions";
function topic(tp) {
  app.innerHTML = `<p><a href="#">${t("back")}</a></p><h1>${L(tp.title)}</h1><p class="lede">${L(tp.spec)}</p>
    <div class="tabs" role="tablist">
      ${["notes", "questions", "cards"].map(k => `<button role="tab" data-tab="${k}" aria-selected="${tab === k}">${t(k)}</button>`).join("")}
    </div><div id="pane"></div>`;
  app.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; topic(tp); });
  const pane = document.getElementById("pane");
  if (tab === "notes") pane.innerHTML = `<div class="notes">${L(tp.notes).map(p => `<p>${md(p)}</p>`).join("")}</div>`;
  if (tab === "questions") pane.innerHTML = tp.questions.map((q, i) => questionHTML(q, i)).join("");
  if (tab === "cards") cards(tp, pane);
  if (tab === "questions") tp.questions.forEach(wireQuestion);
  maths(app);
}

function questionHTML(q, i) {
  const st = S.q[q.id] || {};
  return `<section class="q" id="${q.id}">
    <div class="qhead"><span>${t("question")} ${i + 1}</span><span>[${q.marks} ${t("marks")}]</span></div>
    <p class="qtext">${md(L(q.q))}</p>
    <div class="fields">${q.answers.map((a, j) => `<label class="field"><span>${L(a.label)}</span>
      <input inputmode="decimal" autocomplete="off" data-j="${j}" value="${(st.last && st.last[j]) || ""}"></label>`).join("")}</div>
    <div class="actions">
      <button class="btn main" data-act="check">${t("check")}</button>
      <button class="btn" data-act="hint">${t("hint")}</button>
      <button class="btn" data-act="sol">${t("showSol")}</button>
    </div>
    <div class="feedback" aria-live="polite"></div>
    <div class="box hint" hidden>${md(L(q.hint))}</div>
    <div class="box sol" hidden><h3>${t("solution")}</h3><ol>${L(q.solution).map(s => `<li>${md(s)}</li>`).join("")}</ol></div>
  </section>`;
}

function wireQuestion(q) {
  const el = document.getElementById(q.id);
  const inputs = [...el.querySelectorAll("input")];
  const fb = el.querySelector(".feedback");
  el.querySelector('[data-act="hint"]').onclick = () => { el.querySelector(".hint").hidden = false; };
  const solBtn = el.querySelector('[data-act="sol"]');
  solBtn.onclick = () => {
    const box = el.querySelector(".sol");
    box.hidden = !box.hidden;
    solBtn.textContent = box.hidden ? t("showSol") : t("hideSol");
  };
  const check = () => {
    const vals = inputs.map(i => num(i.value));
    inputs.forEach(i => i.classList.remove("ok", "no"));
    if (inputs.some(i => !i.value.trim())) { fb.className = "feedback no"; fb.textContent = t("fillAll"); return; }
    if (vals.some(Number.isNaN)) { fb.className = "feedback no"; fb.textContent = t("badNum"); return; }
    let marks;
    if (q.unordered) {
      const left = q.answers.slice();
      marks = vals.map(v => { const k = left.findIndex(a => close(v, a)); if (k < 0) return false; left.splice(k, 1); return true; });
    } else {
      marks = vals.map((v, j) => close(v, q.answers[j]));
    }
    marks.forEach((ok, j) => inputs[j].classList.add(ok ? "ok" : "no"));
    const all = marks.every(Boolean);
    fb.className = "feedback " + (all ? "ok" : "no");
    fb.textContent = all ? t("allRight") : t("someWrong");
    const st = S.q[q.id] || { tries: 0, correct: false };
    st.tries++; st.correct = st.correct || all; st.last = inputs.map(i => i.value);
    S.q[q.id] = st; save();
  };
  el.querySelector('[data-act="check"]').onclick = check;
  inputs.forEach(i => i.addEventListener("keydown", e => { if (e.key === "Enter") check(); }));
}

// Flashcards: simple boxes 1–3. "Not yet" sends a card to box 1; "I knew it" moves it up.
function cards(tp, pane) {
  const ids = tp.cards.map((_, i) => `${tp.id}-c${i}`);
  const order = ids.map((id, i) => ({ id, i, box: S.cards[id] || 1 })).sort((a, b) => a.box - b.box || a.i - b.i);
  let pos = 0, flipped = false;
  const draw = () => {
    const c = order[pos], card = tp.cards[c.i];
    pane.innerHTML = `<button class="card" id="card" type="button">${flipped ? L(card.back) : L(card.front)}
        <small>${flipped ? "" : t("tapFlip")}</small></button>
      <div class="cardnav"><span>${t("cardOf")} ${pos + 1} ${t("of")} ${order.length} · ${t("box")} ${S.cards[c.id] || 1}</span>
        <span class="actions"><button class="btn" id="no">${t("notYet")}</button><button class="btn main" id="yes">${t("knew")}</button></span></div>`;
    document.getElementById("card").onclick = () => { flipped = !flipped; draw(); };
    const next = up => {
      S.cards[c.id] = up ? Math.min(3, (S.cards[c.id] || 1) + 1) : 1; save();
      pos = (pos + 1) % order.length; flipped = false; draw();
    };
    document.getElementById("yes").onclick = () => next(true);
    document.getElementById("no").onclick = () => next(false);
    maths(pane);
  };
  draw();
}

// ---------- routing and language ----------
function applyLang() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.getElementById("lang").textContent = t("langBtn");
}

function route() {
  const h = location.hash.slice(1);
  const tp = C.topics.find(x => x.id === h);
  if (tp) topic(tp); else if (h === "geirfa") glossary(); else home();
  window.scrollTo(0, 0);
}

document.getElementById("lang").onclick = () => { S.lang = S.lang === "cy" ? "en" : "cy"; save(); applyLang(); route(); };
window.addEventListener("hashchange", () => { tab = "questions"; route(); });
applyLang();
route();
}
