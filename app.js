{
  "use strict";

  // ---------- UI text ----------
  const T = {
    cy: {
      brand: "Mathemateg", glossary: "Geirfa", footer: "Fersiwn prawf. Cwestiynau gwreiddiol yn arddull CBAC. Nid yw'n gysylltiedig â CBAC.",
      heroTitle: "Mathemateg Safon Uwch", heroSub: "Y cwrs CBAC cyfan, fesul tamaid. Ennill XP, cadw dy streak, a chasglu coron ar bob pwnc.",
      cont: "Parhau", mix: "Her gymysg", level: "Lefel", today: "Heddiw", goal: "Nod dyddiol",
      start: "DECHRAU", learn: "Dysgu", practise: "Ymarfer", cards: "Cardiau", topics: "pwnc",
      readyQ: (n) => `${n} cwestiwn. Tua ${n * 2} munud.`, go: "Dechrau ymarfer", check: "Gwirio", next: "Ymlaen", gotIt: "Deall",
      hint: "Awgrym", skip: "Hepgor", showSol: "Dangos y datrysiad", hideSol: "Cuddio'r datrysiad", answer: "Ateb",
      right: ["Gwych!", "Ardderchog!", "Da iawn!", "Yn union!", "Seren!"], wrong: "Ddim yn hollol", wrongSub: "Dyma sut i'w wneud. Fe ddaw'n ôl ar y diwedd.",
      marks: (m) => `${m} marc`, combo: (n) => `${n} yn olynol 🔥`,
      done: "Sesiwn wedi'i chwblhau!", xpEarned: "XP", accuracy: "Cywirdeb", time: "Amser", again: "Eto", home: "Adref",
      perfect: "Perffaith! Coron wedi'i hennill 👑", cardOf: (i, n) => `Cerdyn ${i} o ${n}`, flip: "Tapia i droi", know: "Gwybod ✓", notYet: "Eto ✗",
      box: (b) => `Bocs ${b}`, deckDone: "Pob cerdyn wedi'i adolygu!", search: "Chwilio am air…", levelUp: (l) => `Lefel ${l}! 🎉`,
      streakTip: (n) => `Streak ${n} diwrnod`, mixTitle: "Her gymysg", mixSub: "5 cwestiwn o bob rhan o'r cwrs",
      goalDone: "Nod dyddiol wedi'i gyrraedd! 🎯", course: "Y cwrs", units: "uned"
    },
    en: {
      brand: "Maths", glossary: "Glossary", footer: "Test version. Original questions in WJEC style. Not affiliated with WJEC.",
      heroTitle: "A level Maths", heroSub: "The whole WJEC course, bite by bite. Earn XP, keep your streak, and collect a crown on every topic.",
      cont: "Continue", mix: "Mixed challenge", level: "Level", today: "Today", goal: "Daily goal",
      start: "START", learn: "Learn", practise: "Practise", cards: "Cards", topics: "topics",
      readyQ: (n) => `${n} questions. About ${n * 2} minutes.`, go: "Start practising", check: "Check", next: "Continue", gotIt: "Got it",
      hint: "Hint", skip: "Skip", showSol: "Show solution", hideSol: "Hide solution", answer: "Answer",
      right: ["Brilliant!", "Excellent!", "Nice one!", "Spot on!", "Superstar!"], wrong: "Not quite", wrongSub: "Here's how to do it. It'll come back at the end.",
      marks: (m) => `${m} mark${m === 1 ? "" : "s"}`, combo: (n) => `${n} in a row 🔥`,
      done: "Session complete!", xpEarned: "XP", accuracy: "Accuracy", time: "Time", again: "Again", home: "Home",
      perfect: "Perfect! Crown earned 👑", cardOf: (i, n) => `Card ${i} of ${n}`, flip: "Tap to flip", know: "Know it ✓", notYet: "Not yet ✗",
      box: (b) => `Box ${b}`, deckDone: "Every card reviewed!", search: "Search for a word…", levelUp: (l) => `Level ${l}! 🎉`,
      streakTip: (n) => `${n}-day streak`, mixTitle: "Mixed challenge", mixSub: "5 questions from across the course",
      goalDone: "Daily goal reached! 🎯", course: "Course", units: "units"
    }
  };

  // ---------- State ----------
  const KEY = "wjecmaths.v2";
  const S = Object.assign({ lang: "cy", xp: 0, streak: { n: 0, last: "" }, day: { date: "", xp: 0 }, goal: 50, q: {}, cards: {} },
    (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const t = (k, ...a) => { const v = T[S.lang][k]; return typeof v === "function" ? v(...a) : v; };
  const L = (p) => Array.isArray(p) ? p[S.lang === "cy" ? 0 : 1] : p;
  const label = (s) => { const p = String(s).split("|"); return p.length > 1 ? L(p) : s; };
  const today = () => new Date().toLocaleDateString("en-CA");
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.toLocaleDateString("en-CA"); };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const UNITS = window.UNITS || [];
  const TOPICS = [];
  UNITS.forEach((u) => u.topics.forEach((tp) => TOPICS.push(Object.assign(tp, { unit: u }))));
  const findTopic = (uid, tid) => TOPICS.find((x) => x.unit.id === uid && x.id === tid);

  const ICON = { proof: "∴", surds: "√", quadratics: "x²", simultaneous: "⇌", polynomials: "x³", graphs: "〰", coordgeom: "⌖", binomial: "ⁿCᵣ",
    trig1: "θ", explog: "eˣ", differentiation: "d/dx", integration: "∫", vectors2d: "→", sampling: "◔", data: "▥", probability: "⚄",
    distributions: "B", hyptest: "H₀", kinematics: "v", forces1: "F", functions: "f", parametric: "t", series: "Σ", trig2: "π", diff2: "dy",
    int2: "∫∫", numerical: "≈", condprob: "|", normal: "N", hyptest2: "z", diffeq: "dN", projectiles: "⤴", forces2: "μ", moments: "⟲", vectors3d: "k" };

  // ---------- Progress helpers ----------
  const qDone = (q) => S.q[q.id] && S.q[q.id].correct > 0;
  const topicPct = (tp) => tp.q.filter(qDone).length / tp.q.length;
  const unitPct = (u) => { const qs = u.topics.flatMap((x) => x.q); return qs.filter(qDone).length / qs.length; };
  function levelInfo(xp) {
    let lvl = 1, need = 100, base = 0;
    while (xp >= base + need) { base += need; lvl++; need = 100 + 25 * (lvl - 1); }
    return { lvl, into: xp - base, need };
  }
  const streakNow = () => (S.streak.last === today() || S.streak.last === yesterday()) ? S.streak.n : 0;

  function addXP(n, fromEl) {
    if (n <= 0) return;
    const before = levelInfo(S.xp).lvl, goalBefore = S.day.date === today() ? S.day.xp : 0;
    S.xp += n;
    if (S.day.date !== today()) S.day = { date: today(), xp: 0 };
    S.day.xp += n;
    if (S.streak.last !== today()) { S.streak.n = S.streak.last === yesterday() ? S.streak.n + 1 : 1; S.streak.last = today(); bump("streak"); }
    save(); updateStats(); bump("xpchip");
    if (fromEl) flyXP(n, fromEl);
    const after = levelInfo(S.xp).lvl;
    if (after > before) { toast(t("levelUp", after)); confetti(); }
    else if (goalBefore < S.goal && S.day.xp >= S.goal) toast(t("goalDone"));
  }

  // ---------- DOM helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const app = $("#app");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  function math(el) {
    if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false });
  }
  function bump(id) { const e = document.getElementById(id); if (!e) return; e.classList.remove("bump"); void e.offsetWidth; e.classList.add("bump"); }
  let toastTimer;
  function toast(msg) { const e = $("#toast"); e.textContent = msg; e.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => e.classList.remove("show"), 2200); }
  function flyXP(n, el) {
    const r = el.getBoundingClientRect(), f = document.createElement("div");
    f.className = "xpfly"; f.textContent = `+${n} XP`; f.style.left = r.left + r.width / 2 - 30 + "px"; f.style.top = r.top - 10 + "px";
    document.body.appendChild(f); setTimeout(() => f.remove(), 1000);
  }
  function updateStats() {
    const s = streakNow(), st = $("#streak");
    st.querySelector("b").textContent = s; st.classList.toggle("cold", S.streak.last !== today()); st.title = t("streakTip", s);
    $("#xpchip b").textContent = S.xp;
  }

  // ---------- Confetti ----------
  function confetti() {
    if (reduced) return;
    const c = $("#confetti"), x = c.getContext("2d"), dpr = devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.scale(dpr, dpr);
    const cols = ["#7c4dff", "#ff7ac6", "#1fbf75", "#ffb800", "#0984e3", "#ff7a45"];
    const P = Array.from({ length: 160 }, () => ({ x: innerWidth / 2, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 14 - 4,
      s: Math.random() * 8 + 4, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: cols[(Math.random() * cols.length) | 0] }));
    const t0 = performance.now();
    (function frame(now) {
      x.clearRect(0, 0, innerWidth, innerHeight);
      P.forEach((p) => { p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
      if (now - t0 < 2600) requestAnimationFrame(frame); else x.clearRect(0, 0, innerWidth, innerHeight);
    })(t0);
  }

  // ---------- Home ----------
  function nextTopic() { return TOPICS.find((tp) => topicPct(tp) < 1) || TOPICS[0]; }
  function home() {
    const li = levelInfo(S.xp), nt = nextTopic(), dayXP = S.day.date === today() ? S.day.xp : 0;
    const offs = [0, 55, 85, 55, 0, -55, -85, -55];
    let html = `
      <section class="hero">
        <div>
          <h1>${t("heroTitle")}</h1>
          <p>${t("heroSub")}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a class="btn white" href="#${nt.unit.id}/${nt.id}/practise">▶ ${t("cont")}: ${esc(L([nt.cy, nt.en]))}</a>
            <a class="btn ghost" style="color:#fff;border-color:#ffffff66" href="#mix">🎲 ${t("mix")}</a>
          </div>
          <div class="goal">🎯 ${t("goal")} <span class="bar"><i style="width:${Math.min(100, (dayXP / S.goal) * 100)}%"></i></span> ${dayXP}/${S.goal}</div>
        </div>
        <div class="ring" style="--p:${(li.into / li.need) * 100}"><span>${t("level")}<b>${li.lvl}</b>${li.into}/${li.need}</span></div>
      </section>`;
    UNITS.forEach((u) => {
      const pct = Math.round(unitPct(u) * 100);
      html += `<section class="unit" style="--uc:${u.colour}">
        <div class="unit-head"><div><small>${esc(L([u.short.cy, u.short.en]))} · ${u.topics.length} ${t("topics")}</small><h2>${esc(L([u.cy, u.en]))}</h2></div><span class="pct">${pct}%</span></div>
        <div class="path">`;
      u.topics.forEach((tp, i) => {
        const p = topicPct(tp), cls = p >= 1 ? "done" : p > 0 ? "" : "fresh", isNext = tp === nt;
        const C = 2 * Math.PI * 40;
        html += `<a class="node ${cls} ${isNext ? "next" : ""}" style="--x:${offs[i % offs.length]}px" href="#${u.id}/${tp.id}">
          <span class="bubble" data-start="${t("start")}">${p >= 1 ? "👑" : esc(ICON[tp.id] || i + 1)}
            ${p > 0 && p < 1 ? `<svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="40" stroke="var(--line)"/><circle cx="45" cy="45" r="40" stroke="${u.colour}" stroke-dasharray="${C * p} ${C}"/></svg>` : ""}
          </span><span class="t">${esc(L([tp.cy, tp.en]))}</span></a>`;
      });
      html += `</div></section>`;
    });
    app.innerHTML = html;
  }

  // ---------- Topic ----------
  function topicView(tp, tab) {
    const u = tp.unit;
    app.innerHTML = `<div style="--uc:${u.colour}">
      <div class="crumbs"><a href="#">←</a><span>${esc(L([u.short.cy, u.short.en]))}</span></div>
      <h1 class="topic-title">${esc(L([tp.cy, tp.en]))}</h1>
      <div class="tabs" role="tablist">
        ${["learn", "practise", "cards"].map((k) => `<button role="tab" aria-selected="${k === tab}" data-k="${k}">${t(k)}</button>`).join("")}
      </div>
      <div id="pane"></div></div>`;
    app.querySelectorAll(".tabs button").forEach((b) => b.onclick = () => { location.hash = `${u.id}/${tp.id}${b.dataset.k === "learn" ? "" : "/" + b.dataset.k}`; });
    const pane = $("#pane");
    if (tab === "learn") {
      pane.innerHTML = `<div class="notes">${tp.n.map((n, i) => `<div class="note" style="--i:${i}"><span class="num">${i + 1}</span>${md(L(n))}</div>`).join("")}</div>
        <div class="start-card"><div><b>${t("practise")}</b><br><span style="color:var(--muted)">${t("readyQ", tp.q.length)}</span></div>
        <a class="btn main" href="#${u.id}/${tp.id}/practise">${t("go")} →</a></div>`;
      math(pane);
    } else if (tab === "practise") {
      session(tp.q.slice(), pane, tp);
    } else {
      deck(tp, pane);
    }
  }

  // ---------- Answer checking ----------
  function num(s) {
    s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/°$/, "");
    if (/^-?\d+,\d+$/.test(s)) s = s.replace(",", ".");
    const f = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    if (f) return parseFloat(f[1]) / parseFloat(f[2]);
    return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  const matches = (val, a) => {
    const tol = (a[2] || 0) + 1e-9;
    const opts = a[1] && a[1].any ? a[1].any : [a[1]];
    return opts.some((o) => Math.abs(val - o) <= tol);
  };
  function mark(q, inputs) {
    const vals = inputs.map((i) => num(i.value));
    const res = vals.map(() => false);
    if (q.u) {
      const left = q.a.slice();
      vals.forEach((v, i) => { const k = left.findIndex((a) => matches(v, a)); if (k >= 0) { res[i] = true; left.splice(k, 1); } });
    } else vals.forEach((v, i) => { res[i] = matches(v, q.a[i]); });
    return res;
  }
  function solutionSteps(q) {
    const s = q.s;
    return (Array.isArray(s[0]) ? L(s) : s);
  }

  // ---------- Practice session ----------
  function session(queue, host, tp) {
    const total = queue.length, retried = new Set();
    let done = 0, combo = 0, firstRight = 0, earned = 0, i = 0;
    const t0 = Date.now();
    host.innerHTML = `<div class="session">
      <div class="sbar"><a class="x" href="#" aria-label="close">✕</a><div class="progress"><i style="width:0"></i></div><span class="combo"></span></div>
      <div id="qhost"></div></div>
      <div class="sheet" id="sheet"><div class="in"></div></div>`;
    const bar = $(".progress i", host), comboEl = $(".combo", host), qhost = $("#qhost", host), sheet = $("#sheet", host);
    if (tp) $(".x", host).href = `#${tp.unit.id}/${tp.id}`;

    function show() {
      if (i >= queue.length) return finish();
      const q = queue[i], u = q._unit || (tp && tp.unit);
      const answers = q.a;
      qhost.style.setProperty("--uc", u ? u.colour : "var(--brand)");
      qhost.innerHTML = `<div class="qcard">
        <span class="marks">${q._topic ? esc(L([q._topic.cy, q._topic.en])) + " · " : ""}${t("marks", q.m)}</span>
        <div class="qtext">${md(L(q.q))}</div>
        <div class="fields">${answers.map((a, k) => `<div class="field"><label for="f${k}">${md(label(a[0]) || t("answer"))}</label><input id="f${k}" inputmode="decimal" autocomplete="off" spellcheck="false"></div>`).join("")}</div>
        <div class="qtools"><button class="btn ghost" id="hintBtn" type="button">💡 ${t("hint")}</button></div>
        <div id="hintHost"></div>
        <div class="checkbar"><button class="btn main wide" id="checkBtn" disabled>${t("check")}</button></div></div>`;
      math(qhost);
      const inputs = [...qhost.querySelectorAll("input")], checkBtn = $("#checkBtn", qhost);
      let usedHint = false;
      inputs.forEach((inp) => inp.addEventListener("input", () => { checkBtn.disabled = !inputs.some((x) => x.value.trim()); inp.classList.remove("ok", "no"); }));
      inputs[0].focus({ preventScroll: true });
      $("#hintBtn", qhost).onclick = (e) => {
        usedHint = true; e.currentTarget.disabled = true;
        const h = $("#hintHost", qhost); h.innerHTML = `<div class="hintbox">${md(L(q.h))}</div>`; math(h);
      };
      checkBtn.onclick = () => {
        const res = mark(q, inputs), ok = res.every(Boolean);
        inputs.forEach((inp, k) => { inp.classList.add(res[k] ? "ok" : "no"); inp.readOnly = true; });
        const rec = S.q[q.id] || (S.q[q.id] = { tries: 0, correct: 0 });
        rec.tries++; if (ok) rec.correct++; rec.last = Date.now(); save();
        checkBtn.parentElement.style.display = "none";
        if (ok) {
          const first = !retried.has(q.id);
          if (first) { firstRight++; combo++; } else combo = 0;
          const gain = first ? (usedHint ? 5 : 10) + Math.min(10, Math.max(0, combo - 1) * 2) : 3;
          earned += gain; addXP(gain, $(".combo", host).parentElement);
          done++;
        } else {
          combo = 0;
          qhost.querySelector(".fields").classList.add("shake");
          if (!retried.has(q.id)) { retried.add(q.id); queue.push(q); } else done++;
        }
        comboEl.textContent = combo >= 2 ? t("combo", combo) : ""; comboEl.classList.toggle("on", combo >= 2);
        bar.style.width = `${(done / total) * 100}%`;
        openSheet(q, ok);
      };
    }

    function openSheet(q, ok) {
      const steps = solutionSteps(q).map((s) => `<p>${md(s)}</p>`).join("");
      const praise = T[S.lang].right[(Math.random() * 5) | 0];
      sheet.className = `sheet show ${ok ? "good" : "bad"}`;
      $(".in", sheet).innerHTML = `<h3>${ok ? "✅ " + praise : "❌ " + t("wrong")}</h3>
        ${ok ? `<button class="btn ghost" id="solT" type="button" style="margin:6px 0 10px">${t("showSol")}</button><div class="sol" hidden>${steps}</div>`
             : `<div style="color:var(--muted);font-weight:700">${t("wrongSub")}</div><div class="sol">${steps}</div>`}
        <div class="row"><button class="btn ${ok ? "good" : "bad"}" id="nextBtn">${ok ? t("next") : t("gotIt")}</button></div>`;
      math(sheet);
      const solT = $("#solT", sheet);
      if (solT) solT.onclick = () => { const s = $(".sol", sheet); s.hidden = !s.hidden; solT.textContent = s.hidden ? t("showSol") : t("hideSol"); };
      const nb = $("#nextBtn", sheet); nb.focus({ preventScroll: true });
      nb.onclick = () => { sheet.classList.remove("show"); i++; show(); };
    }

    function finish() {
      const acc = Math.round((firstRight / total) * 100), secs = Math.round((Date.now() - t0) / 1000);
      const perfect = acc === 100;
      host.innerHTML = `<div class="results">
        <div class="big">${perfect ? "👑" : acc >= 60 ? "🎉" : "💪"}</div>
        <h1>${t("done")}</h1>
        ${perfect && tp ? `<p style="font-weight:800;color:var(--gold);margin-top:-10px">${t("perfect")}</p>` : ""}
        <div class="tiles">
          <div class="tile" style="--tc:#ffb800"><small>${t("xpEarned")}</small><b>⚡ ${earned}</b></div>
          <div class="tile" style="--tc:#1fbf75"><small>${t("accuracy")}</small><b>🎯 ${acc}%</b></div>
          <div class="tile" style="--tc:#7c4dff"><small>${t("time")}</small><b>⏱ ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}</b></div>
        </div>
        <div style="display:flex;gap:10px">
          <button class="btn ghost wide" id="againBtn">↻ ${t("again")}</button>
          <a class="btn main wide" href="#">${t("next")} →</a>
        </div></div>`;
      $("#againBtn", host).onclick = () => route(true);
      confetti();
    }
    show();
  }

  function mixView() {
    const all = TOPICS.flatMap((tp) => tp.q.map((q) => ({ ...q, _unit: tp.unit, _topic: tp })));
    const score = (q) => (qDone(q) ? 1 : 0) + Math.random() * 0.9;
    const pick = all.sort((a, b) => score(a) - score(b)).slice(0, 5);
    app.innerHTML = `<h1 class="topic-title" style="margin-bottom:4px">🎲 ${t("mixTitle")}</h1><p style="color:var(--muted);margin:0 0 20px;font-weight:700">${t("mixSub")}</p><div id="pane"></div>`;
    session(pick, $("#pane"), null);
  }

  // ---------- Flashcards (Leitner boxes 1–3) ----------
  function deck(tp, host) {
    const key = (k) => `${tp.unit.id}/${tp.id}/${k}`;
    let order = tp.c.map((c, k) => k).sort((a, b) => (S.cards[key(a)] || 1) - (S.cards[key(b)] || 1));
    let pos = 0;
    function draw() {
      if (pos >= order.length) {
        host.innerHTML = `<div class="deck results"><div class="big">🧠</div><h1>${t("deckDone")}</h1><button class="btn main" id="deckAgain">↻ ${t("again")}</button></div>`;
        $("#deckAgain", host).onclick = () => { pos = 0; draw(); }; confetti(); return;
      }
      const k = order[pos], c = tp.c[k], b = S.cards[key(k)] || 1;
      host.innerHTML = `<div class="deck">
        <div style="font-weight:800;color:var(--muted)">${t("cardOf", pos + 1, order.length)} · ${t("box", b)}</div>
        <div class="flip" id="flip" tabindex="0"><div class="inner">
          <div class="face"><small>${t("flip")}</small><div>${md(L([c[0], c[1]]))}</div></div>
          <div class="face back"><div>${md(L([c[2], c[3]]))}</div></div>
        </div></div>
        <div class="row"><button class="btn bad" id="no">${t("notYet")}</button><button class="btn good" id="yes">${t("know")}</button></div>
        <div class="boxes">${[1, 2, 3].map((n) => `<span>${t("box", n)}: ${tp.c.filter((_, j) => (S.cards[key(j)] || 1) === n).length}</span>`).join(" · ")}</div></div>`;
      math(host);
      const fl = $("#flip", host); fl.onclick = () => fl.classList.toggle("on");
      fl.onkeydown = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); fl.classList.toggle("on"); } };
      $("#no", host).onclick = () => { S.cards[key(k)] = 1; save(); pos++; draw(); };
      $("#yes", host).onclick = (e) => { const was = S.cards[key(k)] || 1; S.cards[key(k)] = Math.min(3, was + 1); save(); if (was < 3) addXP(2, e.currentTarget); pos++; draw(); };
    }
    draw();
  }

  // ---------- Glossary ----------
  function glossary() {
    const G = window.GLOSSARY || [];
    app.innerHTML = `<div class="crumbs"><a href="#">←</a></div><h1 class="topic-title">${t("glossary")} 📖</h1>
      <input class="search" id="q" placeholder="${t("search")}" autocomplete="off"><div class="gloss" id="g"></div>`;
    const draw = (f = "") => {
      f = f.toLowerCase();
      $("#g").innerHTML = G.filter((r) => !f || r[0].toLowerCase().includes(f) || r[1].toLowerCase().includes(f))
        .map((r) => `<div class="term"><b>${esc(S.lang === "cy" ? r[0] : r[1])}</b><span>${esc(S.lang === "cy" ? r[1] : r[0])}</span></div>`).join("");
    };
    $("#q").oninput = (e) => draw(e.target.value); draw();
  }

  // ---------- Router ----------
  function applyLang() {
    document.documentElement.lang = S.lang;
    document.querySelectorAll("[data-i18n]").forEach((e) => e.textContent = t(e.dataset.i18n));
    $("#lang").textContent = S.lang === "cy" ? "EN" : "CY";
    document.title = t("heroTitle");
  }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    window.scrollTo({ top: 0, behavior: "instant" });
    const old = document.getElementById("sheet"); if (old) old.remove();
    if (h === "geirfa") return glossary();
    if (h === "mix") return mixView();
    const [uid, tid, tab] = h.split("/");
    const tp = uid && tid && findTopic(uid, tid);
    if (tp) return topicView(tp, tab === "practise" || tab === "cards" ? tab : "learn");
    home();
  }

  $("#lang").onclick = () => { S.lang = S.lang === "cy" ? "en" : "cy"; save(); applyLang(); updateStats(); route(); };
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const nb = document.querySelector(".sheet.show #nextBtn");
    if (nb && document.activeElement !== nb) { e.preventDefault(); nb.click(); return; }
    const cb = document.getElementById("checkBtn");
    if (cb && !cb.disabled && cb.offsetParent && document.activeElement && document.activeElement.tagName === "INPUT") { e.preventDefault(); cb.click(); }
  });
  addEventListener("hashchange", route);
  applyLang(); updateStats(); route();
}
