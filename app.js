{
  "use strict";

  // ---------- UI text ----------
  const T = {
    cy: {
      brand: "Mathemateg", glossary: "Geirfa", footer: "Fersiwn prawf. Cwestiynau gwreiddiol yn arddull CBAC. Nid yw'n gysylltiedig â CBAC.",
      heroTitle: "Mathemateg Safon Uwch", heroSub: "Y cwrs CBAC cyfan, fesul tamaid. Dysga, ymarfera, ennill XP a chasgla goron ar bob pwnc.",
      cont: "Parhau", mix: "Her gymysg", level: "Lefel", goal: "Nod dyddiol", home: "Hafan",
      start: "DECHRAU", dysgu: "Dysgu", ymarfer: "Ymarfer", cardiau: "Cardiau", crynodeb: "Crynodeb", topics: "pwnc",
      back: "Yn ôl", prevT: "Pwnc blaenorol", nextT: "Pwnc nesaf",
      check: "Gwirio", next: "Ymlaen", gotIt: "Deall", hint: "Awgrym", showSol: "Dangos y datrysiad", hideSol: "Cuddio'r datrysiad", answer: "Ateb",
      right: ["Gwych!", "Ardderchog!", "Da iawn!", "Yn union!", "Seren!"], wrong: "Ddim yn hollol", wrongSub: "Dyma sut i'w wneud. Fe ddaw'n ôl ar y diwedd.",
      marks: (m) => `${m} marc`, combo: (n) => `${n} yn olynol 🔥`,
      done: "Sesiwn wedi'i chwblhau!", xpEarned: "XP", accuracy: "Cywirdeb", time: "Amser", again: "Eto",
      perfect: "Perffaith! Coron wedi'i hennill 👑", cardOf: (i, n) => `Cerdyn ${i} o ${n}`, flip: "Tapia i droi", know: "Gwybod ✓", notYet: "Eto ✗",
      box: (b) => `Bocs ${b}`, deckDone: "Pob cerdyn wedi'i adolygu!", search: "Chwilio am air…", levelUp: (l) => `Lefel ${l}! 🎉`,
      streakTip: (n) => `Streak ${n} diwrnod`, mixTitle: "Her gymysg", mixSub: "5 cwestiwn o bob rhan o'r cwrs",
      goalDone: "Nod dyddiol wedi'i gyrraedd! 🎯",
      lessonOf: (i, n) => `Cam ${i} o ${n}`, keepGoing: "Parhau", nextStep: "Cam nesaf", worked: "Enghraifft wedi'i datrys", quick: "Gwiriad cyflym",
      tryAgain: "Rho gynnig arall arni", lessonDone: "Gwers wedi'i chwblhau!", summaryTitle: "Crynodeb: y pethau i'w cofio",
      practiseNow: "Ymarfer nawr", restart: "Dechrau'r wers eto", learnFirst: "Heb ddysgu hwn eto? Dechreuwch gyda'r wers.",
      qCount: (n) => `${n} cwestiwn, o'r hawsaf i'r anoddaf`,
      sec: { stats: "Ystadegaeth · Statistics", mech: "Mecaneg · Mechanics", de: "Hafaliadau differol · Differential equations" }
    },
    en: {
      brand: "Maths", glossary: "Glossary", footer: "Test version. Original questions in WJEC style. Not affiliated with WJEC.",
      heroTitle: "A level Maths", heroSub: "The whole WJEC course, bite by bite. Learn, practise, earn XP and collect a crown on every topic.",
      cont: "Continue", mix: "Mixed challenge", level: "Level", goal: "Daily goal", home: "Home",
      start: "START", dysgu: "Learn", ymarfer: "Practise", cardiau: "Cards", crynodeb: "Summary", topics: "topics",
      back: "Back", prevT: "Previous topic", nextT: "Next topic",
      check: "Check", next: "Continue", gotIt: "Got it", hint: "Hint", showSol: "Show solution", hideSol: "Hide solution", answer: "Answer",
      right: ["Brilliant!", "Excellent!", "Nice one!", "Spot on!", "Superstar!"], wrong: "Not quite", wrongSub: "Here's how to do it. It'll come back at the end.",
      marks: (m) => `${m} mark${m === 1 ? "" : "s"}`, combo: (n) => `${n} in a row 🔥`,
      done: "Session complete!", xpEarned: "XP", accuracy: "Accuracy", time: "Time", again: "Again",
      perfect: "Perfect! Crown earned 👑", cardOf: (i, n) => `Card ${i} of ${n}`, flip: "Tap to flip", know: "Know it ✓", notYet: "Not yet ✗",
      box: (b) => `Box ${b}`, deckDone: "Every card reviewed!", search: "Search for a word…", levelUp: (l) => `Level ${l}! 🎉`,
      streakTip: (n) => `${n}-day streak`, mixTitle: "Mixed challenge", mixSub: "5 questions from across the course",
      goalDone: "Daily goal reached! 🎯",
      lessonOf: (i, n) => `Step ${i} of ${n}`, keepGoing: "Continue", nextStep: "Next step", worked: "Worked example", quick: "Quick check",
      tryAgain: "Have another go", lessonDone: "Lesson complete!", summaryTitle: "Summary: the things to remember",
      practiseNow: "Practise now", restart: "Restart the lesson", learnFirst: "Haven't learnt this yet? Start with the lesson.",
      qCount: (n) => `${n} questions, easiest first`,
      sec: { stats: "Ystadegaeth · Statistics", mech: "Mecaneg · Mechanics", de: "Hafaliadau differol · Differential equations" }
    }
  };

  // ---------- State ----------
  const KEY = "wjecmaths.v2";
  const S = Object.assign({ lang: "cy", xp: 0, streak: { n: 0, last: "" }, day: { date: "", xp: 0 }, goal: 50, q: {}, cards: {}, les: {}, open: {}, homeOpen: {} },
    (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
  ["les", "open", "homeOpen", "q", "cards"].forEach((k) => { if (!S[k]) S[k] = {}; });
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const t = (k, ...a) => { const v = T[S.lang][k]; return typeof v === "function" ? v(...a) : v; };
  const L = (p) => Array.isArray(p) ? p[S.lang === "cy" ? 0 : 1] : p;
  const label = (s) => { const p = String(s).split("|"); return p.length > 1 ? L(p) : s; };
  const today = () => new Date().toLocaleDateString("en-CA");
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.toLocaleDateString("en-CA"); };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const UNITS = window.UNITS || [];
  const LESSONS = window.LESSONS || {};
  const TOPICS = [];
  UNITS.forEach((u) => u.topics.forEach((tp) => TOPICS.push(Object.assign(tp, { unit: u }))));
  const findTopic = (uid, tid) => TOPICS.find((x) => x.unit.id === uid && x.id === tid);
  const tkey = (tp) => `${tp.unit.id}/${tp.id}`;

  const ICON = { proof: "∴", surds: "√", quadratics: "x²", simultaneous: "⇌", polynomials: "x³", graphs: "〰", coordgeom: "⌖", binomial: "ⁿCᵣ",
    trig1: "θ", explog: "eˣ", differentiation: "d/dx", integration: "∫", vectors2d: "→", functions: "f", parametric: "t", series: "Σ", trig2: "π",
    diff2: "dy", int2: "∫∫", numerical: "≈",
    sampling: "◔", averages: "x̄", diagrams: "▥", correlation: "⋰", probability: "⚄", binomialdist: "B", poisson: "λ", hyptest: "H₀",
    units: "kg", motiongraphs: "📈", suvat: "v", varacc: "a(t)", newton: "F", connected: "⛓", forcevectors: "↗",
    condprob: "|", normal: "N", models: "?", normalmean: "z", corrtest: "ρ", trigcontext: "∿", formde: "dN", diffeq: "eᵏᵗ",
    veckin: "r(t)", projectiles: "⤴", equilibrium: "⚖", friction: "μ", inclines: "◿", moments: "⟲", vectors3d: "k" };

  // ---------- Progress ----------
  const qDone = (q) => S.q[q.id] && S.q[q.id].correct > 0;
  const topicPct = (tp) => ((S.les[tkey(tp)] ? 1 : 0) + tp.q.filter(qDone).length) / (1 + tp.q.length);
  const unitPct = (u) => u.topics.reduce((s, tp) => s + topicPct(tp), 0) / u.topics.length;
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
  const app = $("#app"), side = $("#side");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function confetti() {
    if (reduced) return;
    const c = $("#confetti"), x = c.getContext("2d"), dpr = devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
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

  // ---------- Sidebar ----------
  function statusIcon(tp) {
    const p = topicPct(tp);
    if (p >= 1) return `<span class="st done">👑</span>`;
    if (p === 0) return `<span class="st"></span>`;
    return `<span class="st part" style="--p:${Math.round(p * 100)}"></span>`;
  }
  function groupBySec(u) {
    const groups = [];
    u.topics.forEach((tp) => { const g = groups[groups.length - 1]; if (g && g.sec === tp.sec) g.items.push(tp); else groups.push({ sec: tp.sec, items: [tp] }); });
    return groups;
  }
  function renderSide(activeKey) {
    const activeUnit = activeKey ? activeKey.split("/")[0] : null;
    let h = `<nav class="side-in">
      <a class="side-link ${!activeKey ? "on" : ""}" href="#">🏠 ${t("home")}</a>
      <a class="side-link" href="#mix">🎲 ${t("mix")}</a>
      <a class="side-link" href="#geirfa">📖 ${t("glossary")}</a>`;
    UNITS.forEach((u) => {
      const open = S.open[u.id] || u.id === activeUnit;
      h += `<details class="side-unit" data-u="${u.id}" style="--uc:${u.colour}" ${open ? "open" : ""}>
        <summary><span class="dot"></span><span class="sname"><b>${esc(L([u.short.cy, u.short.en]))}</b>${esc(L([u.cy, u.en]).split(": ")[1] || "")}${u.sub ? `<small class="ssub">(${esc(u.sub)})</small>` : ""}</span><span class="spct">${Math.round(unitPct(u) * 100)}%</span></summary>`;
      groupBySec(u).forEach((g) => {
        if (g.sec) h += `<div class="side-sec">${esc(T[S.lang].sec[g.sec])}</div>`;
        g.items.forEach((tp) => {
          h += `<a class="side-topic ${tkey(tp) === activeKey ? "on" : ""}" href="#${tkey(tp)}">${statusIcon(tp)}<span>${esc(L([tp.cy, tp.en]))}</span></a>`;
        });
      });
      h += `</details>`;
    });
    side.innerHTML = h + `</nav>`;
    side.querySelectorAll("details").forEach((d) => d.addEventListener("toggle", () => { S.open[d.dataset.u] = d.open; save(); }));
    const on = side.querySelector(".side-topic.on");
    if (on) on.scrollIntoView({ block: "nearest" });
  }
  function setMenu(open) {
    document.body.classList.toggle("side-open", open);
    $("#menuBtn").setAttribute("aria-expanded", open);
  }

  // ---------- Home ----------
  function nextTopic() { return TOPICS.find((tp) => topicPct(tp) < 1) || TOPICS[0]; }
  function home(focusUnit) {
    const li = levelInfo(S.xp), nt = nextTopic(), dayXP = S.day.date === today() ? S.day.xp : 0;
    const offs = [0, 55, 85, 55, 0, -55, -85, -55];
    let html = `
      <section class="hero">
        <div>
          <h1>${t("heroTitle")}</h1>
          <p>${t("heroSub")}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a class="btn white" href="#${tkey(nt)}">▶ ${t("cont")}: ${esc(L([nt.cy, nt.en]))}</a>
            <a class="btn ghost" style="color:#fff;border-color:#ffffff66" href="#mix">🎲 ${t("mix")}</a>
          </div>
          <div class="goal">🎯 ${t("goal")} <span class="bar"><i style="width:${Math.min(100, (dayXP / S.goal) * 100)}%"></i></span> ${dayXP}/${S.goal}</div>
        </div>
        <div class="ring" style="--p:${(li.into / li.need) * 100}"><span>${t("level")}<b>${li.lvl}</b>${li.into}/${li.need}</span></div>
      </section>`;
    UNITS.forEach((u) => {
      const pct = Math.round(unitPct(u) * 100);
      const open = u.id === focusUnit || (S.homeOpen[u.id] ?? u.id === nt.unit.id);
      html += `<details class="unit" data-u="${u.id}" style="--uc:${u.colour}" ${open ? "open" : ""}>
        <summary class="unit-head"><div><small>${esc(L([u.short.cy, u.short.en]))} · ${u.topics.length} ${t("topics")}</small><h2>${esc(L([u.cy, u.en]))}</h2>${u.sub ? `<small class="subt">(${esc(u.sub)})</small>` : ""}</div>
          <span class="pct">${pct}%</span><span class="chev">▾</span></summary>`;
      groupBySec(u).forEach((g) => {
        if (g.sec) html += `<div class="path-sec"><span>${esc(T[S.lang].sec[g.sec])}</span></div>`;
        html += `<div class="path">`;
        g.items.forEach((tp, i) => {
          const p = topicPct(tp), cls = p >= 1 ? "done" : p > 0 ? "" : "fresh", isNext = tp === nt;
          const C = 2 * Math.PI * 40;
          html += `<a class="node ${cls} ${isNext ? "next" : ""}" id="n-${tp.id}" style="--x:${offs[i % offs.length]}px" href="#${tkey(tp)}">
            <span class="bubble" data-start="${t("start")}">${p >= 1 ? "👑" : esc(ICON[tp.id] || i + 1)}
              ${p > 0 && p < 1 ? `<svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="40" stroke="var(--line)"/><circle cx="45" cy="45" r="40" stroke="${u.colour}" stroke-dasharray="${C * p} ${C}"/></svg>` : ""}
            </span><span class="t">${esc(L([tp.cy, tp.en]))}</span></a>`;
        });
        html += `</div>`;
      });
      html += `</details>`;
    });
    app.innerHTML = html;
    app.querySelectorAll("details.unit").forEach((d) => d.addEventListener("toggle", () => { S.homeOpen[d.dataset.u] = d.open; save(); }));
    if (focusUnit) {
      const last = S.lastTopic && S.lastTopic.startsWith(focusUnit + "/") ? document.getElementById("n-" + S.lastTopic.split("/")[1]) : null;
      const el = last || app.querySelector(`details[data-u="${focusUnit}"]`);
      if (el) requestAnimationFrame(() => el.scrollIntoView({ block: last ? "center" : "start" }));
    }
  }

  // ---------- Topic ----------
  function topicView(tp, tab) {
    const u = tp.unit, i = TOPICS.indexOf(tp), prev = TOPICS[i - 1], next = TOPICS[i + 1];
    S.lastTopic = tkey(tp); save();
    const tabs = ["dysgu", "ymarfer", "cardiau", "crynodeb"], icons = { dysgu: "📘", ymarfer: "✏️", cardiau: "🃏", crynodeb: "📝" };
    app.innerHTML = `<div style="--uc:${u.colour}">
      <div class="crumbs">
        <a class="backbtn" href="#home/${u.id}">← ${t("back")}: ${esc(L([u.short.cy, u.short.en]))}</a>
        <span class="navarrows">
          ${prev ? `<a class="chip" href="#${tkey(prev)}" title="${esc(t("prevT"))}" aria-label="${esc(t("prevT"))}">‹</a>` : ""}
          ${next ? `<a class="chip" href="#${tkey(next)}" title="${esc(t("nextT"))}" aria-label="${esc(t("nextT"))}">›</a>` : ""}
        </span>
      </div>
      <div class="topic-sub">${tp.sec ? esc(T[S.lang].sec[tp.sec]) : esc(L([u.cy, u.en]))}</div>
      <h1 class="topic-title">${esc(L([tp.cy, tp.en]))}</h1>
      <div class="tabs" role="tablist">
        ${tabs.map((k) => `<a role="tab" aria-selected="${k === tab}" href="#${tkey(tp)}/${k}">${icons[k]} ${t(k)}</a>`).join("")}
      </div>
      <div id="pane"></div></div>`;
    const pane = $("#pane");
    if (tab === "dysgu") lesson(tp, pane);
    else if (tab === "ymarfer") practiseIntro(tp, pane);
    else if (tab === "cardiau") deck(tp, pane);
    else summary(tp, pane);
  }

  function summary(tp, pane, extra = "") {
    pane.innerHTML = `${extra}<div class="notes">${tp.n.map((n, i) => `<div class="note" style="--i:${i}"><span class="num">${i + 1}</span>${md(L(n))}</div>`).join("")}</div>
      <div class="start-card"><div><b>${t("ymarfer")}</b><br><span style="color:var(--muted)">${t("qCount", tp.q.length)}</span></div>
      <a class="btn main" href="#${tkey(tp)}/ymarfer">${t("practiseNow")} →</a></div>`;
    math(pane);
  }

  // ---------- Lesson (Dysgu) ----------
  function lesson(tp, host) {
    const steps = (LESSONS[tp.id] || tp.n.map((n) => ({ r: n }))).concat([{ end: 1 }]);
    let i = 0;
    host.innerHTML = `<div class="lesson">
      <div class="sbar"><div class="progress"><i style="width:0"></i></div><span class="stepn"></span></div>
      <div id="lhost"></div></div>`;
    const bar = $(".progress i", host), stepn = $(".stepn", host), lhost = $("#lhost", host);
    function go() { i++; draw(); }
    function draw() {
      const st = steps[i];
      bar.style.width = `${(i / (steps.length - 1)) * 100}%`;
      stepn.textContent = st.end ? "" : t("lessonOf", i + 1, steps.length - 1);
      if (st.end) return finish();
      let h = `<div class="lcard">`;
      if (st.r) {
        h += `<div class="lbody">${md(L(st.r))}</div><div class="lfoot"><button class="btn main wide" id="lnext">${t("keepGoing")}</button></div>`;
      } else if (st.ex) {
        const s = Array.isArray(st.s[0]) && st.s.length === 2 && Array.isArray(st.s[1]) ? L(st.s) : st.s;
        h += `<div class="ltag">✍️ ${t("worked")}</div><div class="lbody">${md(L(st.ex))}</div>
          <ol class="steps">${s.map((x) => `<li hidden>${md(L(x))}</li>`).join("")}</ol>
          <div class="lfoot"><button class="btn main wide" id="lnext">${t("nextStep")} ↓</button></div>`;
      } else if (st.mc) {
        const order = shuffle(st.o.map((_, k) => k));
        h += `<div class="ltag">⚡ ${t("quick")}</div><div class="lbody">${md(L(st.mc))}</div>
          <div class="opts">${order.map((k) => `<button class="opt" data-k="${k}">${md(L(st.o[k]))}</button>`).join("")}</div>
          <div class="why" hidden></div>
          <div class="lfoot"><button class="btn main wide" id="lnext" disabled>${t("keepGoing")}</button></div>`;
      }
      lhost.innerHTML = h + `</div>`;
      math(lhost);
      const nb = $("#lnext", lhost);
      if (st.r) nb.onclick = go;
      if (st.ex) {
        const items = [...lhost.querySelectorAll(".steps li")];
        nb.onclick = () => {
          const hidden = items.find((x) => x.hidden);
          if (hidden) { hidden.hidden = false; hidden.classList.add("pop"); }
          if (!items.some((x) => x.hidden)) { nb.textContent = t("keepGoing"); nb.onclick = go; }
        };
      }
      if (st.mc) {
        const why = $(".why", lhost);
        lhost.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
          const ok = +b.dataset.k === st.k;
          b.classList.add(ok ? "ok" : "no");
          why.hidden = false; why.className = `why ${ok ? "good" : "bad"}`;
          why.innerHTML = `<b>${ok ? "✅ " + T[S.lang].right[(Math.random() * 5) | 0] : "❌ " + t("tryAgain")}</b> ${st.w ? md(L(st.w)) : ""}`;
          math(why);
          if (ok) { lhost.querySelectorAll(".opt").forEach((x) => x.disabled = true); nb.disabled = false; nb.focus({ preventScroll: true }); nb.onclick = go; }
          else { b.disabled = true; b.classList.add("shake"); }
        });
      }
      if (!st.mc) nb.focus({ preventScroll: true });
    }
    function finish() {
      const first = !S.les[tkey(tp)];
      S.les[tkey(tp)] = 1; save();
      summary(tp, host, `<div class="results" style="margin:10px auto 26px">
        <div class="big">🎓</div><h1>${t("lessonDone")}</h1>
        <div class="row-c"><a class="btn main" href="#${tkey(tp)}/ymarfer">✏️ ${t("practiseNow")}</a><button class="btn ghost" id="relearn">↻ ${t("restart")}</button></div></div>
        <h3 style="margin:0 0 12px">${t("summaryTitle")}</h3>`);
      $("#relearn", host).onclick = () => lesson(tp, host);
      if (first) { addXP(20, $(".big", host)); confetti(); }
      renderSide(tkey(tp));
    }
    draw();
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
  const solutionSteps = (q) => (Array.isArray(q.s[0]) && q.s.length === 2 && Array.isArray(q.s[1]) ? L(q.s) : q.s).map(L);

  // ---------- Practice (Ymarfer) ----------
  function practiseIntro(tp, pane) {
    const learnt = S.les[tkey(tp)];
    pane.innerHTML = learnt ? "" : `<div class="nudge">📘 ${t("learnFirst")} <a class="btn ghost" href="#${tkey(tp)}/dysgu">${t("dysgu")} →</a></div><div id="sess"></div>`;
    const ordered = tp.q.map((q, i) => [q, i]).sort((a, b) => a[0].m - b[0].m || a[1] - b[1]).map((x) => x[0]);
    session(ordered, learnt ? pane : $("#sess", pane), tp);
  }

  function session(queue, host, tp) {
    const total = queue.length, retried = new Set();
    let done = 0, combo = 0, firstRight = 0, earned = 0, i = 0;
    const t0 = Date.now();
    host.innerHTML = `<div class="session">
      <div class="sbar"><div class="progress"><i style="width:0"></i></div><span class="combo"></span></div>
      <div id="qhost"></div></div>
      <div class="sheet" id="sheet"><div class="in"></div></div>`;
    const bar = $(".progress i", host), comboEl = $(".combo", host), qhost = $("#qhost", host), sheet = $("#sheet", host);

    function show() {
      if (i >= queue.length) return finish();
      const q = queue[i], u = q._unit || (tp && tp.unit);
      qhost.style.setProperty("--uc", u ? u.colour : "var(--brand)");
      let body;
      if (q.o) {
        const order = shuffle(q.o.map((_, k) => k));
        body = `<div class="opts" role="radiogroup">${order.map((k) => `<button class="opt" role="radio" aria-checked="false" data-k="${k}">${md(L(q.o[k]))}</button>`).join("")}</div>`;
      } else {
        body = `<div class="fields">${q.a.map((a, k) => `<div class="field"><label for="f${k}">${md(label(a[0]) || t("answer"))}</label><input id="f${k}" inputmode="decimal" autocomplete="off" spellcheck="false"></div>`).join("")}</div>`;
      }
      qhost.innerHTML = `<div class="qcard">
        <span class="marks">${q._topic ? esc(L([q._topic.cy, q._topic.en])) + " · " : ""}${t("marks", q.m)}</span>
        <div class="qtext">${md(L(q.q))}</div>${body}
        <div class="qtools"><button class="btn ghost" id="hintBtn" type="button">💡 ${t("hint")}</button></div>
        <div id="hintHost"></div>
        <div class="checkbar"><button class="btn main wide" id="checkBtn" disabled>${t("check")}</button></div></div>`;
      math(qhost);
      const checkBtn = $("#checkBtn", qhost);
      let usedHint = false, picked = null;
      const inputs = [...qhost.querySelectorAll("input")], opts = [...qhost.querySelectorAll(".opt")];
      inputs.forEach((inp) => inp.addEventListener("input", () => { checkBtn.disabled = !inputs.some((x) => x.value.trim()); inp.classList.remove("ok", "no"); }));
      opts.forEach((b) => b.onclick = () => { opts.forEach((x) => { x.classList.remove("sel"); x.setAttribute("aria-checked", "false"); }); b.classList.add("sel"); b.setAttribute("aria-checked", "true"); picked = +b.dataset.k; checkBtn.disabled = false; });
      if (inputs[0]) inputs[0].focus({ preventScroll: true });
      $("#hintBtn", qhost).onclick = (e) => {
        usedHint = true; e.currentTarget.disabled = true;
        const h = $("#hintHost", qhost); h.innerHTML = `<div class="hintbox">${md(L(q.h))}</div>`; math(h);
      };
      checkBtn.onclick = () => {
        let ok;
        if (q.o) {
          ok = picked === q.k;
          opts.forEach((b) => { b.disabled = true; if (+b.dataset.k === q.k) b.classList.add("ok"); else if (+b.dataset.k === picked) b.classList.add("no"); });
        } else {
          const res = mark(q, inputs); ok = res.every(Boolean);
          inputs.forEach((inp, k) => { inp.classList.add(res[k] ? "ok" : "no"); inp.readOnly = true; });
        }
        const rec = S.q[q.id] || (S.q[q.id] = { tries: 0, correct: 0 });
        rec.tries++; if (ok) rec.correct++; rec.last = Date.now(); save();
        checkBtn.parentElement.style.display = "none";
        if (ok) {
          const first = !retried.has(q.id);
          if (first) { firstRight++; combo++; } else combo = 0;
          const gain = first ? (usedHint ? 5 : 10) + Math.min(10, Math.max(0, combo - 1) * 2) : 3;
          earned += gain; addXP(gain, bar.parentElement);
          done++;
        } else {
          combo = 0;
          const tgt = qhost.querySelector(".fields, .opts"); if (tgt) tgt.classList.add("shake");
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
      const crown = tp && topicPct(tp) >= 1;
      const nxt = tp && TOPICS[TOPICS.indexOf(tp) + 1];
      host.innerHTML = `<div class="results">
        <div class="big">${crown ? "👑" : acc >= 60 ? "🎉" : "💪"}</div>
        <h1>${t("done")}</h1>
        ${crown ? `<p style="font-weight:800;color:var(--gold);margin-top:-10px">${t("perfect")}</p>` : ""}
        <div class="tiles">
          <div class="tile" style="--tc:#ffb800"><small>${t("xpEarned")}</small><b>⚡ ${earned}</b></div>
          <div class="tile" style="--tc:#1fbf75"><small>${t("accuracy")}</small><b>🎯 ${acc}%</b></div>
          <div class="tile" style="--tc:#7c4dff"><small>${t("time")}</small><b>⏱ ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}</b></div>
        </div>
        <div class="row-c">
          <button class="btn ghost" id="againBtn">↻ ${t("again")}</button>
          ${nxt ? `<a class="btn main" href="#${tkey(nxt)}">${t("nextT")} →</a>` : `<a class="btn main" href="#">${t("home")} →</a>`}
        </div></div>`;
      $("#againBtn", host).onclick = () => route();
      if (tp) renderSide(tkey(tp));
      confetti();
    }
    show();
  }

  function mixView() {
    const all = TOPICS.flatMap((tp) => tp.q.map((q) => ({ ...q, _unit: tp.unit, _topic: tp })));
    const score = (q) => (qDone(q) ? 1 : 0) + Math.random() * 0.9;
    const pick = all.sort((a, b) => score(a) - score(b)).slice(0, 5);
    app.innerHTML = `<div class="crumbs"><a class="backbtn" href="#">← ${t("home")}</a></div><h1 class="topic-title" style="margin-bottom:4px">🎲 ${t("mixTitle")}</h1><p style="color:var(--muted);margin:0 0 20px;font-weight:700">${t("mixSub")}</p><div id="pane"></div>`;
    session(pick, $("#pane"), null);
  }

  // ---------- Flashcards ----------
  function deck(tp, host) {
    const key = (k) => `${tkey(tp)}/${k}`;
    const order = tp.c.map((c, k) => k).sort((a, b) => (S.cards[key(a)] || 1) - (S.cards[key(b)] || 1));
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
    app.innerHTML = `<div class="crumbs"><a class="backbtn" href="#">← ${t("home")}</a></div><h1 class="topic-title">${t("glossary")} 📖</h1>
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
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    if (h === "geirfa") { renderSide(null); return glossary(); }
    if (h === "mix") { renderSide(null); return mixView(); }
    const [a, b, c] = h.split("/");
    if (a === "home") { renderSide(null); return home(b); }
    const tp = a && b && findTopic(a, b);
    if (tp) {
      renderSide(tkey(tp));
      const tab = ["dysgu", "ymarfer", "cardiau", "crynodeb"].includes(c) ? c : (S.les[tkey(tp)] ? "ymarfer" : "dysgu");
      return topicView(tp, tab);
    }
    renderSide(null); home();
  }

  $("#lang").onclick = () => { S.lang = S.lang === "cy" ? "en" : "cy"; save(); applyLang(); updateStats(); route(); };
  $("#menuBtn").onclick = () => setMenu(!document.body.classList.contains("side-open"));
  $("#scrim").onclick = () => setMenu(false);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
    if (e.key !== "Enter") return;
    const nb = document.querySelector(".sheet.show #nextBtn");
    if (nb && document.activeElement !== nb) { e.preventDefault(); nb.click(); return; }
    const cb = document.getElementById("checkBtn"), ae = document.activeElement;
    if (cb && !cb.disabled && cb.offsetParent && ae && ae.tagName === "INPUT") { e.preventDefault(); cb.click(); }
  });
  addEventListener("hashchange", route);
  applyLang(); updateStats(); route();
}
