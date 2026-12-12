{
  "use strict";

  // ---------- Icons (no emojis) ----------
  const svg = (p, extra = "") => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${p}</svg>`;
  const I = {
    flame: svg(`<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1-3.6 2.2-4.6.2 1.6 1 2.6 2 3.1C11 9 11.2 6 12 3z" fill="currentColor" stroke="none"/>`),
    bolt: svg(`<path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor" stroke="none"/>`),
    crown: svg(`<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor" stroke="none"/>`),
    home: svg(`<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>`),
    mix: svg(`<path d="M4 7h3c4 0 6 10 10 10h3"/><path d="M4 17h3c1.5 0 2.7-1.4 3.7-3.2M14 9c.9-1.2 1.9-2 3-2h3"/><path d="m18 4 3 3-3 3M18 14l3 3-3 3"/>`),
    book: svg(`<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>`),
    check: svg(`<path d="m5 12.5 4.5 4.5L19 7.5"/>`),
    cross: svg(`<path d="M6 6l12 12M18 6 6 18"/>`),
    panel: svg(`<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>`),
    left: svg(`<path d="M15 5l-7 7 7 7"/>`),
    right: svg(`<path d="M9 5l7 7-7 7"/>`),
    bulb: svg(`<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>`),
    play: svg(`<path d="M7 4v16l13-8z" fill="currentColor" stroke="none"/>`),
    lock: svg(`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>`),
    retry: svg(`<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>`)
  };

  // ---------- UI text ----------
  const T = {
    cy: {
      brand: "Adolygu", glossary: "Geirfa", footer: "Fersiwn prawf. Cwestiynau gwreiddiol yn arddull CBAC. Nid yw'n gysylltiedig â CBAC.",
      heroTitle: "Mathemateg Safon Uwch", heroSub: "Y cwrs CBAC cyfan, fesul tamaid. Dysga, ymarfera, ennill XP a chasgla goron ar bob pwnc.",
      cont: "Parhau", mix: "Her gymysg", level: "Lefel", goal: "Nod dyddiol", home: "Hafan", menu: "Dangos neu guddio'r ddewislen",
      start: "DECHRAU", dysgu: "Dysgu", ymarfer: "Ymarfer", cardiau: "Cardiau", crynodeb: "Crynodeb", topics: "pwnc",
      back: "Yn ôl", prevT: "Pwnc blaenorol", nextT: "Pwnc nesaf",
      check: "Gwirio", next: "Ymlaen", gotIt: "Deall", hint: "Awgrym", showSol: "Dangos y datrysiad", hideSol: "Cuddio'r datrysiad", answer: "Ateb",
      right: ["Gwych!", "Ardderchog!", "Da iawn!", "Yn union!", "Seren!"], wrong: "Ddim yn hollol", wrongSub: "Dyma sut i'w wneud. Fe ddaw'n ôl ar y diwedd.",
      retryTitle: "Bron! Rho gynnig arall arni", retrySub: "Dyma awgrym. Mae'r atebion cywir wedi'u cadw.", retryBtn: "Rho gynnig arall",
      hintedRight: "Cywir, gyda help. Fe ddaw'n ôl ar y diwedd heb awgrym, i ti brofi dy fod yn ei wybod.",
      noHintNow: "Heb awgrym y tro hwn: profa dy fod yn ei wybod.",
      marks: (m) => `${m} marc`, combo: (n) => `${n} yn olynol`,
      done: "Sesiwn wedi'i chwblhau!", xpEarned: "XP", accuracy: "Cywir y tro cyntaf", time: "Amser", again: "Eto",
      perfect: "Perffaith! Coron wedi'i hennill", cardOf: (i, n) => `Cerdyn ${i} o ${n}`, think: "Meddylia am yr ateb cyn troi'r cerdyn…", flipNow: "Tapia i droi", know: "Roeddwn i'n gwybod", notYet: "Ddim eto",
      box: (b) => `Bocs ${b}`, deckDone: "Pob cerdyn wedi'i adolygu!", search: "Chwilio am air…", levelUp: (l) => `Lefel ${l}!`,
      streakTip: (n) => `Streak ${n} diwrnod`, mixTitle: "Her gymysg", mixSub: "5 cwestiwn o bob rhan o'r cwrs",
      goalDone: "Nod dyddiol wedi'i gyrraedd!",
      lessonOf: (i, n) => `Cam ${i} o ${n}`, keepGoing: "Parhau", nextStep: "Cam nesaf", worked: "Enghraifft wedi'i datrys", quick: "Gwiriad cyflym",
      tryAgain: "Rho gynnig arall arni", lessonDone: "Gwers wedi'i chwblhau!", summaryTitle: "Crynodeb: y pethau i'w cofio",
      practiseNow: "Ymarfer nawr", restart: "Dechrau'r wers eto", learnFirst: "Heb ddysgu hwn eto? Dechreuwch gyda'r wers.",
      qCount: (n) => `${n} cwestiwn, o'r hawsaf i'r anoddaf`,
      sec: { stats: "Ystadegaeth · Statistics", mech: "Mecaneg · Mechanics", de: "Hafaliadau differol · Differential equations" },
      // onboarding
      welcomeTitle: "Adolygu sy'n gweithio.", welcomeSub: "Gwersi byr, ymarfer go iawn a gwobrau am ddal ati. Yn Gymraeg yn gyntaf, ar gyfer cyrsiau CBAC.",
      begin: "Dechrau", continueAs: (y, s) => `Parhau: ${y} · ${s}`, step: (i) => `Cam ${i} o 2`,
      whichYear: "Ym mha flwyddyn wyt ti?", whichSubject: "Pa bwnc wyt ti eisiau ei adolygu?", changeYear: "Newid blwyddyn",
      soon: "Yn fuan", available: "Ar gael", noneYet: "Does dim pynciau ar gael ar gyfer y flwyddyn hon eto. Mae Mathemateg Safon Uwch ar gael ym mlynyddoedd 12 a 13.",
      changeSubject: "Newid"
    },
    en: {
      brand: "Adolygu", glossary: "Glossary", footer: "Test version. Original questions in WJEC style. Not affiliated with WJEC.",
      heroTitle: "A level Maths", heroSub: "The whole WJEC course, bite by bite. Learn, practise, earn XP and collect a crown on every topic.",
      cont: "Continue", mix: "Mixed challenge", level: "Level", goal: "Daily goal", home: "Home", menu: "Show or hide the menu",
      start: "START", dysgu: "Learn", ymarfer: "Practise", cardiau: "Cards", crynodeb: "Summary", topics: "topics",
      back: "Back", prevT: "Previous topic", nextT: "Next topic",
      check: "Check", next: "Continue", gotIt: "Got it", hint: "Hint", showSol: "Show solution", hideSol: "Hide solution", answer: "Answer",
      right: ["Brilliant!", "Excellent!", "Nice one!", "Spot on!", "Superstar!"], wrong: "Not quite", wrongSub: "Here's how to do it. It'll come back at the end.",
      retryTitle: "Close! Have another go", retrySub: "Here's a hint. Your correct answers have been kept.", retryBtn: "Try again",
      hintedRight: "Correct, with help. It'll come back at the end without a hint, so you can prove you know it.",
      noHintNow: "No hint this time: prove you know it.",
      marks: (m) => `${m} mark${m === 1 ? "" : "s"}`, combo: (n) => `${n} in a row`,
      done: "Session complete!", xpEarned: "XP", accuracy: "Right first time", time: "Time", again: "Again",
      perfect: "Perfect! Crown earned", cardOf: (i, n) => `Card ${i} of ${n}`, think: "Think of the answer before you flip…", flipNow: "Tap to flip", know: "I knew it", notYet: "Not yet",
      box: (b) => `Box ${b}`, deckDone: "Every card reviewed!", search: "Search for a word…", levelUp: (l) => `Level ${l}!`,
      streakTip: (n) => `${n}-day streak`, mixTitle: "Mixed challenge", mixSub: "5 questions from across the course",
      goalDone: "Daily goal reached!",
      lessonOf: (i, n) => `Step ${i} of ${n}`, keepGoing: "Continue", nextStep: "Next step", worked: "Worked example", quick: "Quick check",
      tryAgain: "Have another go", lessonDone: "Lesson complete!", summaryTitle: "Summary: the things to remember",
      practiseNow: "Practise now", restart: "Restart the lesson", learnFirst: "Haven't learnt this yet? Start with the lesson.",
      qCount: (n) => `${n} questions, easiest first`,
      sec: { stats: "Ystadegaeth · Statistics", mech: "Mecaneg · Mechanics", de: "Hafaliadau differol · Differential equations" },
      welcomeTitle: "Revision that works.", welcomeSub: "Short lessons, real practice and rewards for keeping going. Welsh first, built for WJEC courses.",
      begin: "Get started", continueAs: (y, s) => `Continue: ${y} · ${s}`, step: (i) => `Step ${i} of 2`,
      whichYear: "What year are you in?", whichSubject: "Which subject do you want to revise?", changeYear: "Change year",
      soon: "Coming soon", available: "Available", noneYet: "There are no subjects for this year yet. A level Maths is available in Years 12 and 13.",
      changeSubject: "Change"
    }
  };

  const YEARS = [
    { id: 10, n: "10", cy: ["Blwyddyn 10", "TGAU", "Blwyddyn gyntaf y cwrs TGAU"], en: ["Year 10", "GCSE", "First year of GCSE"], c: "#00b894" },
    { id: 11, n: "11", cy: ["Blwyddyn 11", "TGAU", "Blwyddyn yr arholiadau TGAU"], en: ["Year 11", "GCSE", "GCSE exam year"], c: "#0984e3" },
    { id: 12, n: "12", cy: ["Blwyddyn 12", "UG · Uwch Gyfrannol", "Safon UG (AS)"], en: ["Year 12", "AS level", "Advanced Subsidiary (UG)"], c: "#7c4dff" },
    { id: 13, n: "13", cy: ["Blwyddyn 13", "U2 · Safon Uwch", "Safon Uwch llawn (A level)"], en: ["Year 13", "A level", "Full A level (U2)"], c: "#ff7a45" }
  ];
  const SUBJECTS = [
    { id: "maths", cy: ["Mathemateg", "Mathemateg"], en: ["Mathematics", "Mathematics"], m: "∑", c: "#7c4dff", live: [12, 13] },
    { id: "fmaths", cy: ["Mathemateg Bellach", "Mathemateg – Rhifedd"], en: ["Further Mathematics", "Mathematics – Numeracy"], m: "∫", c: "#5a2fd0" },
    { id: "physics", cy: ["Ffiseg", "Gwyddoniaeth: Ffiseg"], en: ["Physics", "Science: Physics"], m: "Ff", c: "#0984e3" },
    { id: "chem", cy: ["Cemeg", "Gwyddoniaeth: Cemeg"], en: ["Chemistry", "Science: Chemistry"], m: "Ce", c: "#00b894" },
    { id: "bio", cy: ["Bioleg", "Gwyddoniaeth: Bioleg"], en: ["Biology", "Science: Biology"], m: "Bi", c: "#1fbf75" },
    { id: "dt", cy: ["Dylunio a Thechnoleg", "Dylunio a Thechnoleg"], en: ["Design and Technology", "Design and Technology"], m: "DT", c: "#ff7a45" },
    { id: "cs", cy: ["Cyfrifiadureg", "Cyfrifiadureg"], en: ["Computer Science", "Computer Science"], m: "</>", c: "#2d3436" },
    { id: "cym", cy: ["Cymraeg", "Cymraeg Iaith"], en: ["Welsh", "Welsh Language"], m: "Cy", c: "#c8102e" },
    { id: "eng", cy: ["Saesneg Llenyddiaeth", "Saesneg Iaith"], en: ["English Literature", "English Language"], m: "En", c: "#e84393" },
    { id: "hist", cy: ["Hanes", "Hanes"], en: ["History", "History"], m: "Ha", c: "#a0522d" },
    { id: "geog", cy: ["Daearyddiaeth", "Daearyddiaeth"], en: ["Geography", "Geography"], m: "Da", c: "#16a085" },
    { id: "bus", cy: ["Astudiaethau Busnes", "Busnes"], en: ["Business", "Business"], m: "£", c: "#f39c12" }
  ];
  const subjName = (s, y) => L((S.lang === "cy" ? s.cy : s.en)[y >= 12 ? 0 : 1]) ;

  // ---------- State ----------
  const KEY = "wjecmaths.v2";
  const S = Object.assign({ lang: "cy", xp: 0, streak: { n: 0, last: "" }, day: { date: "", xp: 0 }, goal: 50, q: {}, cards: {}, les: {}, open: {}, homeOpen: {} },
    (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
  ["les", "open", "homeOpen", "q", "cards"].forEach((k) => { if (!S[k]) S[k] = {}; });
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const t = (k, ...a) => { const v = T[S.lang][k]; return typeof v === "function" ? v(...a) : v; };
  function L(p) { return Array.isArray(p) ? p[S.lang === "cy" ? 0 : 1] : p; }
  const label = (s) => { const p = String(s).split("|"); return p.length > 1 ? L(p) : s; };
  const today = () => new Date().toLocaleDateString("en-CA");
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.toLocaleDateString("en-CA"); };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ALL_UNITS = window.UNITS || [];
  const LESSONS = window.LESSONS || {}, GRAPHS = window.GRAPHS || {};
  const ALL_TOPICS = [];
  ALL_UNITS.forEach((u) => u.topics.forEach((tp) => ALL_TOPICS.push(Object.assign(tp, { unit: u }))));
  const units = () => S.year === 12 ? ALL_UNITS.filter((u) => u.id === "u1" || u.id === "u2") : ALL_UNITS;
  const topics = () => ALL_TOPICS.filter((tp) => units().includes(tp.unit));
  const findTopic = (uid, tid) => ALL_TOPICS.find((x) => x.unit.id === uid && x.id === tid);
  const tkey = (tp) => `${tp.unit.id}/${tp.id}`;
  const onboarded = () => S.year && S.subject === "maths" && S.year >= 12;

  const ICON = { proof: "∴", surds: "√", quadratics: "x²", simultaneous: "⇌", polynomials: "x³", graphs: "f(x)", coordgeom: "⌖", binomial: "ⁿCᵣ",
    trig1: "θ", explog: "eˣ", differentiation: "d/dx", integration: "∫", vectors2d: "→", functions: "f⁻¹", parametric: "t", series: "Σ", trig2: "π",
    diff2: "dy", int2: "∫∫", numerical: "≈",
    sampling: "n", averages: "x̄", diagrams: "▥", correlation: "r", probability: "P", binomialdist: "B", poisson: "λ", hyptest: "H₀",
    units: "kg", motiongraphs: "v–t", suvat: "v", varacc: "a(t)", newton: "F", connected: "T", forcevectors: "↗",
    condprob: "|", normal: "N", models: "U", normalmean: "z", corrtest: "ρ", trigcontext: "∿", formde: "dN", diffeq: "eᵏᵗ",
    veckin: "r(t)", projectiles: "⤴", equilibrium: "0", friction: "μ", inclines: "◿", moments: "M", vectors3d: "k" };

  // ---------- Progress ----------
  const qDone = (q) => { const r = S.q[q.id]; return !!r && (r.clean ?? r.correct) > 0; };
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
    const sc = $("#subjchip");
    if (onboarded()) {
      const y = YEARS.find((x) => x.id === S.year);
      sc.innerHTML = `${esc(L([y.cy[0], y.en[0]]))} · ${esc(subjName(SUBJECTS[0], S.year))}`; sc.hidden = false;
    } else sc.hidden = true;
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

  // ---------- Graph plotter (SVG) ----------
  let clipN = 0;
  function niceStep(range) {
    const raw = range / 6, mag = 10 ** Math.floor(Math.log10(raw)), n = raw / mag;
    return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag;
  }
  function fmtNum(v, pi) {
    if (pi) { const k = Math.round(v / (Math.PI / 2)); if (k === 0) return "0"; const map = { 1: "π/2", 2: "π", 3: "3π/2", 4: "2π" }; return map[k] || `${k}π/2`; }
    const r = Math.round(v * 1e6) / 1e6; return String(r).replace("-", "−");
  }
  function plot(sp, colour) {
    const [x0, x1] = sp.x, [y0, y1] = sp.y, pad = 34, W = 520;
    const H = sp.equal ? Math.round((W - 2 * pad) * (y1 - y0) / (x1 - x0) + 2 * pad) : 300;
    const sx = (x) => pad + (x - x0) / (x1 - x0) * (W - 2 * pad), sy = (y) => H - pad - (y - y0) / (y1 - y0) * (H - 2 * pad);
    const cols = [colour, "#ff4d6d", "#0984e3", "var(--muted)", "#ffb800"]; cols[9] = "var(--ink)";
    const col = (c) => cols[c ?? 0] || colour;
    const id = "clip" + (++clipN);
    let s = `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img"><defs><clipPath id="${id}"><rect x="${pad}" y="${pad - 6}" width="${W - 2 * pad}" height="${H - 2 * pad + 12}"/></clipPath></defs>`;
    const axes = sp.axes !== 0;
    if (axes) {
      const xt = sp.xt || niceStep(x1 - x0), yt = sp.yt || niceStep(y1 - y0);
      const ax = y0 <= 0 && y1 >= 0 ? sy(0) : sy(y0), ay = x0 <= 0 && x1 >= 0 ? sx(0) : sx(x0);
      for (let v = Math.ceil(x0 / xt) * xt; v <= x1 + 1e-9; v += xt) {
        s += `<line x1="${sx(v)}" y1="${pad}" x2="${sx(v)}" y2="${H - pad}" class="grid"/>`;
        if (Math.abs(v) > 1e-9 || ay !== sx(0)) s += `<text x="${sx(v)}" y="${ax + 15}" class="tk" text-anchor="middle">${fmtNum(v, sp.xfmt === "pi")}</text>`;
      }
      for (let v = Math.ceil(y0 / yt) * yt; v <= y1 + 1e-9; v += yt) {
        s += `<line x1="${pad}" y1="${sy(v)}" x2="${W - pad}" y2="${sy(v)}" class="grid"/>`;
        if (Math.abs(v) > 1e-9) s += `<text x="${ay - 5}" y="${sy(v) + 4}" class="tk" text-anchor="end">${fmtNum(v)}</text>`;
      }
      s += `<line x1="${pad}" y1="${ax}" x2="${W - pad}" y2="${ax}" class="axis"/><line x1="${ay}" y1="${pad}" x2="${ay}" y2="${H - pad}" class="axis"/>`;
    }
    s += `<g clip-path="url(#${id})">`;
    (sp.polys || []).forEach(([pts, c, op]) => { s += `<polygon points="${pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ")}" fill="${col(c)}" fill-opacity="${op ?? 0.2}" stroke="${col(c)}" stroke-width="2"/>`; });
    (sp.bars || []).forEach(([a, b, h, c]) => { const base = Math.max(0, y0); s += `<rect x="${sx(a)}" y="${sy(h)}" width="${sx(b) - sx(a)}" height="${sy(base) - sy(h)}" rx="3" fill="${col(c)}" fill-opacity=".8"/>`; });
    (sp.shade || []).forEach((sh) => {
      const n = 120, a = sh.from, b = sh.to; let d = "";
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; d += `${i ? "L" : "M"}${sx(x)},${sy(sh.f(x))}`; }
      for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; d += `L${sx(x)},${sy(sh.g ? sh.g(x) : Math.max(0, y0))}`; }
      s += `<path d="${d}Z" fill="${col(sh.c)}" fill-opacity=".28"/>`;
    });
    const curve = (pts, c, dash) => {
      let d = "", pen = false;
      pts.forEach(([x, y]) => { const ok = Number.isFinite(y) && y > y0 - (y1 - y0) * 2 && y < y1 + (y1 - y0) * 2; if (ok) { d += `${pen ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`; pen = true; } else pen = false; });
      return `<path d="${d}" fill="none" stroke="${col(c)}" stroke-width="3" ${dash ? 'stroke-dasharray="7 6"' : ""} stroke-linecap="round"/>`;
    };
    (sp.fns || []).forEach((fn) => {
      const a = Math.max(fn.from ?? x0, x0), b = Math.min(fn.to ?? x1, x1), n = 300, pts = [];
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; pts.push([x, fn.f(x)]); }
      s += curve(pts, fn.c, fn.dash);
    });
    (sp.par || []).forEach((pp) => { const pts = []; for (let i = 0; i <= 240; i++) pts.push(pp.p(pp.t[0] + (pp.t[1] - pp.t[0]) * i / 240)); s += curve(pts, pp.c, pp.dash); });
    s += `</g>`;
    (sp.lines || []).forEach(([a, b, c, d, cc, kind]) => {
      const X1 = sx(a), Y1 = sy(b), X2 = sx(c), Y2 = sy(d);
      s += `<line x1="${X1}" y1="${Y1}" x2="${X2}" y2="${Y2}" stroke="${col(cc)}" stroke-width="${kind === "thick" ? 7 : 2.5}" stroke-linecap="round" ${kind === "dash" ? 'stroke-dasharray="6 5"' : ""}/>`;
      if (kind === "arrow") {
        const ang = Math.atan2(Y2 - Y1, X2 - X1), L2 = 11;
        s += `<polygon points="${X2},${Y2} ${X2 - L2 * Math.cos(ang - 0.45)},${Y2 - L2 * Math.sin(ang - 0.45)} ${X2 - L2 * Math.cos(ang + 0.45)},${Y2 - L2 * Math.sin(ang + 0.45)}" fill="${col(cc)}"/>`;
      }
    });
    (sp.pts || []).forEach(([x, y, lab, c]) => {
      s += `<circle cx="${sx(x)}" cy="${sy(y)}" r="5" fill="${col(c)}" stroke="var(--card)" stroke-width="2"/>`;
      if (lab) s += `<text x="${sx(x) + 8}" y="${sy(y) - 9}" class="lb" fill="${col(c)}">${esc(lab)}</text>`;
    });
    (sp.txt || []).forEach(([x, y, tx, c, anc]) => { s += `<text x="${sx(x)}" y="${sy(y)}" class="lb" text-anchor="${anc || "middle"}" fill="${col(c)}">${esc(tx)}</text>`; });
    return s + `</svg>`;
  }
  const figure = (g, colour) => `<figure class="graph">${plot(g, colour)}${g.cap ? `<figcaption>${md(L(g.cap))}</figcaption>` : ""}</figure>`;

  // ---------- Onboarding ----------
  function welcome() {
    const y = S.year && YEARS.find((x) => x.id === S.year);
    app.innerHTML = `<section class="welcome">
      <div class="floaters" aria-hidden="true">${["∑", "π", "∫", "√", "θ", "Δ", "λ", "∞", "μ", "x²"].map((s, i) => `<span style="--i:${i}">${s}</span>`).join("")}</div>
      <div class="w-in">
        <div class="w-badge">CBAC · WJEC</div>
        <h1>${t("welcomeTitle")}</h1>
        <p>${t("welcomeSub")}</p>
        <div class="w-cta">
          <a class="btn main big" href="#blwyddyn">${t("begin")} ${I.right}</a>
          ${onboarded() ? `<a class="btn ghost big" href="#">${esc(t("continueAs", L([y.cy[0], y.en[0]]), subjName(SUBJECTS[0], S.year)))}</a>` : ""}
        </div>
        <div class="w-feats">
          <div><b>${t("dysgu")}</b><span>${S.lang === "cy" ? "Gwersi cam wrth gam gyda graffiau" : "Step-by-step lessons with graphs"}</span></div>
          <div><b>${t("ymarfer")}</b><span>${S.lang === "cy" ? "Cwestiynau arddull arholiad, wedi'u marcio'n syth" : "Exam-style questions, marked instantly"}</span></div>
          <div><b>XP · Streak</b><span>${S.lang === "cy" ? "Rheswm i ddod yn ôl bob dydd" : "A reason to come back every day"}</span></div>
        </div>
      </div></section>`;
  }
  function yearView() {
    app.innerHTML = `<section class="onb">
      <div class="onb-top"><a class="backbtn" href="#croeso">${I.left} ${t("back")}</a><span class="dots"><i class="on"></i><i></i></span><span class="stepl">${t("step", 1)}</span></div>
      <h1>${t("whichYear")}</h1>
      <div class="years">${YEARS.map((y) => {
        const a = L([y.cy, y.en]);
        return `<a class="ycard ${S.year === y.id ? "sel" : ""}" style="--yc:${y.c}" href="#pwnc" data-y="${y.id}">
          <span class="ynum">${y.n}</span><span class="ytxt"><b>${esc(a[0])}</b><em>${esc(a[1])}</em><small>${esc(a[2])}</small></span></a>`;
      }).join("")}</div></section>`;
    app.querySelectorAll(".ycard").forEach((c) => c.addEventListener("click", () => { S.year = +c.dataset.y; save(); }));
  }
  function subjectView() {
    if (!S.year) { location.hash = "blwyddyn"; return; }
    const y = YEARS.find((x) => x.id === S.year), any = SUBJECTS.some((s) => s.live && s.live.includes(S.year));
    app.innerHTML = `<section class="onb">
      <div class="onb-top"><a class="backbtn" href="#blwyddyn">${I.left} ${t("changeYear")}</a><span class="dots"><i class="on"></i><i class="on"></i></span><span class="stepl">${t("step", 2)}</span></div>
      <div class="ypill" style="--yc:${y.c}">${esc(L([y.cy[0], y.en[0]]))} · ${esc(L([y.cy[1], y.en[1]]))}</div>
      <h1>${t("whichSubject")}</h1>
      ${any ? "" : `<p class="onb-note">${t("noneYet")}</p>`}
      <div class="subjects">${SUBJECTS.map((s) => {
        const live = s.live && s.live.includes(S.year);
        return `<${live ? "a" : "div"} class="scard ${live ? "live" : "off"}" style="--sc:${s.c}" ${live ? `href="#" data-s="${s.id}"` : 'aria-disabled="true"'}>
          <span class="smono">${esc(s.m)}</span><span class="sname2">${esc(subjName(s, S.year))}</span>
          <span class="stag">${live ? t("available") : `${I.lock} ${t("soon")}`}</span></${live ? "a" : "div"}>`;
      }).join("")}</div></section>`;
    app.querySelectorAll(".scard.live").forEach((c) => c.addEventListener("click", () => { S.subject = c.dataset.s; save(); }));
  }

  // ---------- Sidebar ----------
  function statusIcon(tp) {
    const p = topicPct(tp);
    if (p >= 1) return `<span class="st done">${I.crown}</span>`;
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
      <a class="side-link ${!activeKey ? "on" : ""}" href="#">${I.home} ${t("home")}</a>
      <a class="side-link" href="#mix">${I.mix} ${t("mix")}</a>
      <a class="side-link" href="#geirfa">${I.book} ${t("glossary")}</a>`;
    units().forEach((u) => {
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
  const isMobile = () => matchMedia("(max-width: 900px)").matches;
  function setDrawer(open) { document.body.classList.toggle("side-open", open); $("#menuBtn").setAttribute("aria-expanded", open); }
  function applySideHidden() { document.body.classList.toggle("side-hidden", !!S.sideHidden); }

  // ---------- Home ----------
  function nextTopic() { return topics().find((tp) => topicPct(tp) < 1) || topics()[0]; }
  function home(focusUnit) {
    const li = levelInfo(S.xp), nt = nextTopic(), dayXP = S.day.date === today() ? S.day.xp : 0;
    let html = `
      <section class="hero">
        <div>
          <h1>${t("heroTitle")}</h1>
          <p>${t("heroSub")}</p>
          <div class="hero-cta">
            <a class="btn white" href="#${tkey(nt)}">${I.play} ${t("cont")}: ${esc(L([nt.cy, nt.en]))}</a>
            <a class="btn ghost onhero" href="#mix">${I.mix} ${t("mix")}</a>
          </div>
          <div class="goal">${t("goal")} <span class="bar"><i style="width:${Math.min(100, (dayXP / S.goal) * 100)}%"></i></span> ${dayXP}/${S.goal}</div>
        </div>
        <div class="ring" style="--p:${(li.into / li.need) * 100}"><span>${t("level")}<b>${li.lvl}</b>${li.into}/${li.need}</span></div>
      </section>`;
    units().forEach((u) => {
      const pct = Math.round(unitPct(u) * 100);
      const open = u.id === focusUnit || (S.homeOpen[u.id] ?? u.id === nt.unit.id);
      html += `<details class="unit" data-u="${u.id}" style="--uc:${u.colour}" ${open ? "open" : ""}>
        <summary class="unit-head"><div><small>${esc(L([u.short.cy, u.short.en]))} · ${u.topics.length} ${t("topics")}</small><h2>${esc(L([u.cy, u.en]))}</h2>${u.sub ? `<small class="subt">(${esc(u.sub)})</small>` : ""}</div>
          <span class="upbar"><i style="width:${pct}%"></i></span><span class="pct">${pct}%</span><span class="chev">${I.right}</span></summary>`;
      groupBySec(u).forEach((g) => {
        if (g.sec) html += `<div class="path-sec"><span>${esc(T[S.lang].sec[g.sec])}</span></div>`;
        html += `<div class="tiles-grid">`;
        g.items.forEach((tp) => {
          const p = topicPct(tp), cls = p >= 1 ? "done" : p > 0 ? "part" : "fresh", isNext = tp === nt;
          html += `<a class="ttile ${cls} ${isNext ? "next" : ""}" id="n-${tp.id}" href="#${tkey(tp)}">
            ${isNext ? `<span class="nexttag">${t("start")}</span>` : ""}
            <span class="tico">${p >= 1 ? I.crown : esc(ICON[tp.id] || "•")}</span>
            <span class="tname">${esc(L([tp.cy, tp.en]))}</span>
            <span class="tbar"><i style="width:${Math.round(p * 100)}%"></i></span></a>`;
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
      if (el) { requestAnimationFrame(() => el.scrollIntoView({ block: last ? "center" : "start" })); if (last) last.classList.add("flash"); }
    }
  }

  // ---------- Topic ----------
  function topicView(tp, tab) {
    const u = tp.unit, list = topics(), i = list.indexOf(tp), prev = list[i - 1], next = list[i + 1];
    S.lastTopic = tkey(tp); save();
    const tabs = ["dysgu", "ymarfer", "cardiau", "crynodeb"];
    app.innerHTML = `<div style="--uc:${u.colour}">
      <div class="crumbs">
        <a class="backbtn" href="#home/${u.id}">${I.left} ${t("back")}: ${esc(L([u.short.cy, u.short.en]))}</a>
        <span class="navarrows">
          ${prev ? `<a class="chip" href="#${tkey(prev)}" title="${esc(t("prevT"))}" aria-label="${esc(t("prevT"))}">${I.left}</a>` : ""}
          ${next ? `<a class="chip" href="#${tkey(next)}" title="${esc(t("nextT"))}" aria-label="${esc(t("nextT"))}">${I.right}</a>` : ""}
        </span>
      </div>
      <div class="topic-sub">${tp.sec ? esc(T[S.lang].sec[tp.sec]) : esc(L([u.cy, u.en]))}</div>
      <h1 class="topic-title">${esc(L([tp.cy, tp.en]))}</h1>
      <div class="tabs" role="tablist">
        ${tabs.map((k) => `<a role="tab" aria-selected="${k === tab}" href="#${tkey(tp)}/${k}">${t(k)}</a>`).join("")}
      </div>
      <div id="pane"></div></div>`;
    const pane = $("#pane");
    if (tab === "dysgu") lesson(tp, pane);
    else if (tab === "ymarfer") practiseIntro(tp, pane);
    else if (tab === "cardiau") deck(tp, pane);
    else summary(tp, pane);
  }

  function summary(tp, pane, extra = "") {
    const gs = (GRAPHS[tp.id] || []).map((g) => figure(g, tp.unit.colour)).join("");
    pane.innerHTML = `${extra}${gs ? `<div class="graphs-row">${gs}</div>` : ""}<div class="notes">${tp.n.map((n, i) => `<div class="note" style="--i:${i}"><span class="num">${i + 1}</span>${md(L(n))}</div>`).join("")}</div>
      <div class="start-card"><div><b>${t("ymarfer")}</b><br><span style="color:var(--muted)">${t("qCount", tp.q.length)}</span></div>
      <a class="btn main" href="#${tkey(tp)}/ymarfer">${t("practiseNow")} ${I.right}</a></div>`;
    math(pane);
  }

  // ---------- Lesson (Dysgu) ----------
  function lesson(tp, host) {
    const steps = (LESSONS[tp.id] || tp.n.map((n) => ({ r: n }))).concat([{ end: 1 }]);
    const graphsAt = (k) => (GRAPHS[tp.id] || []).filter((g) => g.step === k).map((g) => figure(g, tp.unit.colour)).join("");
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
      const fig = graphsAt(i);
      let h = `<div class="lcard">`;
      if (st.r) {
        h += `<div class="lbody">${md(L(st.r))}</div>${fig}<div class="lfoot"><button class="btn main wide" id="lnext">${t("keepGoing")}</button></div>`;
      } else if (st.ex) {
        const s = Array.isArray(st.s[0]) && st.s.length === 2 && Array.isArray(st.s[1]) ? L(st.s) : st.s;
        h += `<div class="ltag">${t("worked")}</div><div class="lbody">${md(L(st.ex))}</div>${fig}
          <ol class="steps">${s.map((x) => `<li hidden>${md(L(x))}</li>`).join("")}</ol>
          <div class="lfoot"><button class="btn main wide" id="lnext">${t("nextStep")}</button></div>`;
      } else if (st.mc) {
        const order = shuffle(st.o.map((_, k) => k));
        h += `<div class="ltag">${t("quick")}</div><div class="lbody">${md(L(st.mc))}</div>${fig}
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
          why.innerHTML = `<b>${ok ? T[S.lang].right[(Math.random() * 5) | 0] : t("tryAgain")}</b> ${st.w ? md(L(st.w)) : ""}`;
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
        <div class="badge-big">${I.check}</div><h1>${t("lessonDone")}</h1>
        <div class="row-c"><a class="btn main" href="#${tkey(tp)}/ymarfer">${t("practiseNow")} ${I.right}</a><button class="btn ghost" id="relearn">${I.retry} ${t("restart")}</button></div></div>
        <h3 style="margin:0 0 12px">${t("summaryTitle")}</h3>`);
      $("#relearn", host).onclick = () => lesson(tp, host);
      if (first) { addXP(20, $(".badge-big", host)); confetti(); }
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
  // Hint rules: a hint costs XP; a question answered with a hint comes back at the end without one,
  // and only hint-free correct answers count towards the crown. A first wrong answer gives the hint and one retry
  // before the worked solution is shown.
  function practiseIntro(tp, pane) {
    const learnt = S.les[tkey(tp)];
    pane.innerHTML = learnt ? "" : `<div class="nudge">${t("learnFirst")} <a class="btn ghost" href="#${tkey(tp)}/dysgu">${t("dysgu")} ${I.right}</a></div><div id="sess"></div>`;
    const ordered = tp.q.map((q, i) => [q, i]).sort((a, b) => a[0].m - b[0].m || a[1] - b[1]).map((x) => x[0]);
    session(ordered, learnt ? pane : $("#sess", pane), tp);
  }

  function session(qs, host, tp) {
    const queue = qs.map((q) => ({ q, mode: "new" })), total = qs.length, pushes = {};
    let done = 0, combo = 0, firstRight = 0, earned = 0, i = 0;
    const t0 = Date.now();
    host.innerHTML = `<div class="session">
      <div class="sbar"><div class="progress"><i style="width:0"></i></div><span class="combo"></span></div>
      <div id="qhost"></div></div>
      <div class="sheet" id="sheet"><div class="in"></div></div>`;
    const bar = $(".progress i", host), comboEl = $(".combo", host), qhost = $("#qhost", host), sheet = $("#sheet", host);
    const requeue = (q, mode) => { pushes[q.id] = (pushes[q.id] || 0) + 1; if (pushes[q.id] <= 2) { queue.push({ q, mode }); return true; } return false; };
    const setBar = () => { bar.style.width = `${(done / total) * 100}%`; };

    function show() {
      if (i >= queue.length) return finish();
      const { q, mode } = queue[i], u = q._unit || (tp && tp.unit);
      let attempt = 0, usedHint = false, picked = null;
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
        ${mode === "clean" ? `<div class="prove">${t("noHintNow")}</div>` : ""}
        <div class="qtext">${md(L(q.q))}</div>${body}
        <div class="qtools">${mode === "clean" ? "" : `<button class="btn ghost" id="hintBtn" type="button">${I.bulb} ${t("hint")} <span class="cost">−5 XP</span></button>`}</div>
        <div id="hintHost"></div>
        <div class="checkbar"><button class="btn main wide" id="checkBtn" disabled>${t("check")}</button></div></div>`;
      math(qhost);
      const checkBtn = $("#checkBtn", qhost), hintHost = $("#hintHost", qhost);
      const inputs = [...qhost.querySelectorAll("input")], opts = [...qhost.querySelectorAll(".opt")];
      const refresh = () => { checkBtn.disabled = q.o ? picked === null : !inputs.some((x) => x.value.trim()); };
      inputs.forEach((inp) => inp.addEventListener("input", () => { inp.classList.remove("ok", "no"); refresh(); }));
      opts.forEach((b) => b.onclick = () => { if (b.disabled) return; opts.forEach((x) => { x.classList.remove("sel"); x.setAttribute("aria-checked", "false"); }); b.classList.add("sel"); b.setAttribute("aria-checked", "true"); picked = +b.dataset.k; refresh(); });
      if (inputs[0]) inputs[0].focus({ preventScroll: true });
      const showHint = () => { usedHint = true; const hb = $("#hintBtn", qhost); if (hb) hb.disabled = true; hintHost.innerHTML = `<div class="hintbox">${md(L(q.h))}</div>`; math(hintHost); };
      const hb = $("#hintBtn", qhost); if (hb) hb.onclick = showHint;

      checkBtn.onclick = () => {
        let ok;
        if (q.o) {
          ok = picked === q.k;
        } else {
          const res = mark(q, inputs); ok = res.every(Boolean);
          inputs.forEach((inp, k) => { inp.classList.remove("ok", "no"); inp.classList.add(res[k] ? "ok" : "no"); if (res[k]) inp.readOnly = true; });
        }
        const rec = S.q[q.id] || (S.q[q.id] = { tries: 0, correct: 0, clean: 0 });
        if (rec.clean === undefined) rec.clean = rec.correct;
        rec.tries++; rec.last = Date.now();
        checkBtn.parentElement.style.display = "none";

        if (ok) {
          rec.correct++; if (!usedHint) rec.clean++; save();
          if (q.o) opts.forEach((b) => { b.disabled = true; if (+b.dataset.k === q.k) b.classList.add("ok"); });
          inputs.forEach((x) => x.readOnly = true);
          let gain, note = "";
          if (usedHint && mode !== "clean" && requeue(q, "clean")) { gain = 5; combo = 0; note = t("hintedRight"); }
          else {
            done++;
            const perfect = attempt === 0 && !usedHint && mode === "new";
            if (perfect) { firstRight++; combo++; } else combo = 0;
            gain = perfect ? 10 + Math.min(10, Math.max(0, combo - 1) * 2) : usedHint ? 3 : 5;
          }
          earned += gain; addXP(gain, bar.parentElement);
          setBar(); setCombo();
          return openSheet(q, "good", note);
        }

        save(); combo = 0; setCombo();
        attempt++;
        const tgt = qhost.querySelector(".fields, .opts"); if (tgt) { tgt.classList.remove("shake"); void tgt.offsetWidth; tgt.classList.add("shake"); }
        if (attempt === 1) {
          if (q.o) { const b = opts.find((x) => +x.dataset.k === picked); if (b) { b.classList.add("no"); b.disabled = true; b.classList.remove("sel"); } picked = null; }
          showHint();
          return openRetry(() => { checkBtn.parentElement.style.display = ""; refresh(); const f = inputs.find((x) => !x.readOnly); if (f) f.focus({ preventScroll: true }); });
        }
        if (q.o) opts.forEach((b) => { b.disabled = true; if (+b.dataset.k === q.k) b.classList.add("ok"); });
        inputs.forEach((x) => x.readOnly = true);
        if (!requeue(q, "again")) done++;
        setBar();
        openSheet(q, "bad");
      };
    }
    function setCombo() { comboEl.textContent = combo >= 2 ? t("combo", combo) : ""; comboEl.classList.toggle("on", combo >= 2); }

    function openRetry(cb) {
      sheet.className = "sheet show warn";
      $(".in", sheet).innerHTML = `<h3>${I.bulb} ${t("retryTitle")}</h3><div class="sub">${t("retrySub")}</div>
        <div class="row"><button class="btn main" id="nextBtn">${t("retryBtn")}</button></div>`;
      const nb = $("#nextBtn", sheet); nb.focus({ preventScroll: true });
      nb.onclick = () => { sheet.classList.remove("show"); cb(); };
    }
    function openSheet(q, kind, note = "") {
      const ok = kind === "good";
      const steps = solutionSteps(q).map((s) => `<p>${md(s)}</p>`).join("");
      sheet.className = `sheet show ${ok ? "good" : "bad"}`;
      $(".in", sheet).innerHTML = `<h3>${ok ? I.check + " " + T[S.lang].right[(Math.random() * 5) | 0] : I.cross + " " + t("wrong")}</h3>
        ${note ? `<div class="sub">${note}</div>` : ""}
        ${ok ? `<button class="btn ghost" id="solT" type="button" style="margin:6px 0 10px">${t("showSol")}</button><div class="sol" hidden>${steps}</div>`
             : `<div class="sub">${t("wrongSub")}</div><div class="sol">${steps}</div>`}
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
      const list = topics(), nxt = tp && list[list.indexOf(tp) + 1];
      host.innerHTML = `<div class="results">
        <div class="badge-big ${crown ? "gold" : ""}">${crown ? I.crown : I.check}</div>
        <h1>${t("done")}</h1>
        ${crown ? `<p class="crownmsg">${t("perfect")}</p>` : ""}
        <div class="tiles">
          <div class="tile" style="--tc:#ffb800"><small>${t("xpEarned")}</small><b>${earned}</b></div>
          <div class="tile" style="--tc:#1fbf75"><small>${t("accuracy")}</small><b>${acc}%</b></div>
          <div class="tile" style="--tc:#7c4dff"><small>${t("time")}</small><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}</b></div>
        </div>
        <div class="row-c">
          <button class="btn ghost" id="againBtn">${I.retry} ${t("again")}</button>
          ${nxt ? `<a class="btn main" href="#${tkey(nxt)}">${t("nextT")} ${I.right}</a>` : `<a class="btn main" href="#">${t("home")}</a>`}
        </div></div>`;
      $("#againBtn", host).onclick = () => route();
      if (tp) renderSide(tkey(tp));
      if (acc >= 60 || crown) confetti();
    }
    show();
  }

  function mixView() {
    const all = topics().flatMap((tp) => tp.q.map((q) => ({ ...q, _unit: tp.unit, _topic: tp })));
    const score = (q) => (qDone(q) ? 1 : 0) + Math.random() * 0.9;
    const pick = all.sort((a, b) => score(a) - score(b)).slice(0, 5);
    app.innerHTML = `<div class="crumbs"><a class="backbtn" href="#">${I.left} ${t("home")}</a></div><h1 class="topic-title" style="margin-bottom:4px">${t("mixTitle")}</h1><p class="muted-b">${t("mixSub")}</p><div id="pane"></div>`;
    session(pick, $("#pane"), null);
  }

  // ---------- Flashcards: think first, then flip, then grade yourself ----------
  function deck(tp, host) {
    const key = (k) => `${tkey(tp)}/${k}`;
    const order = tp.c.map((c, k) => k).sort((a, b) => (S.cards[key(a)] || 1) - (S.cards[key(b)] || 1));
    let pos = 0;
    function draw() {
      if (pos >= order.length) {
        host.innerHTML = `<div class="deck results"><div class="badge-big">${I.check}</div><h1>${t("deckDone")}</h1><button class="btn main" id="deckAgain">${I.retry} ${t("again")}</button></div>`;
        $("#deckAgain", host).onclick = () => { pos = 0; draw(); }; confetti(); return;
      }
      const k = order[pos], c = tp.c[k], b = S.cards[key(k)] || 1;
      host.innerHTML = `<div class="deck">
        <div class="deckhead">${t("cardOf", pos + 1, order.length)} · ${t("box", b)}</div>
        <div class="flip" id="flip" tabindex="0"><div class="inner">
          <div class="face"><small id="thinkTxt">${t("think")}</small><div>${md(L([c[0], c[1]]))}</div><span class="thinkbar"><i></i></span></div>
          <div class="face back"><div>${md(L([c[2], c[3]]))}</div></div>
        </div></div>
        <div class="row grade" hidden><button class="btn bad" id="no">${t("notYet")}</button><button class="btn good" id="yes">${t("know")}</button></div>
        <div class="boxes">${[1, 2, 3].map((n) => `<span>${t("box", n)}: ${tp.c.filter((_, j) => (S.cards[key(j)] || 1) === n).length}</span>`).join(" · ")}</div></div>`;
      math(host);
      const fl = $("#flip", host), grade = $(".grade", host);
      let ready = false;
      setTimeout(() => { ready = true; fl.classList.add("ready"); const tt = $("#thinkTxt", host); if (tt) tt.textContent = t("flipNow"); }, reduced ? 0 : 2000);
      const flip = () => { if (!ready) { fl.classList.remove("nudge2"); void fl.offsetWidth; fl.classList.add("nudge2"); return; } fl.classList.toggle("on"); grade.hidden = false; };
      fl.onclick = flip;
      fl.onkeydown = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } };
      $("#no", host).onclick = () => { S.cards[key(k)] = 1; save(); pos++; draw(); };
      $("#yes", host).onclick = (e) => { const was = S.cards[key(k)] || 1; S.cards[key(k)] = Math.min(3, was + 1); save(); if (was < 3) addXP(2, e.currentTarget); pos++; draw(); };
    }
    draw();
  }

  // ---------- Glossary ----------
  function glossary() {
    const G = window.GLOSSARY || [];
    app.innerHTML = `<div class="crumbs"><a class="backbtn" href="#">${I.left} ${t("home")}</a></div><h1 class="topic-title">${t("glossary")}</h1>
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
    $("#menuBtn").setAttribute("aria-label", t("menu")); $("#menuBtn").title = t("menu");
    document.title = onboarded() ? t("heroTitle") : t("brand");
  }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    setDrawer(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    const onb = ["croeso", "blwyddyn", "pwnc"];
    if (onb.includes(h) || !onboarded()) {
      document.body.classList.add("onboard");
      if (h === "blwyddyn") return yearView();
      if (h === "pwnc") return subjectView();
      if (h !== "croeso") history.replaceState(null, "", "#croeso");
      return welcome();
    }
    document.body.classList.remove("onboard");
    applyLang(); updateStats();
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
  $("#menuBtn").onclick = () => {
    if (isMobile()) setDrawer(!document.body.classList.contains("side-open"));
    else { S.sideHidden = !S.sideHidden; save(); applySideHidden(); }
  };
  $("#scrim").onclick = () => setDrawer(false);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawer(false);
    if (e.key !== "Enter") return;
    const nb = document.querySelector(".sheet.show #nextBtn");
    if (nb && document.activeElement !== nb) { e.preventDefault(); nb.click(); return; }
    const cb = document.getElementById("checkBtn"), ae = document.activeElement;
    if (cb && !cb.disabled && cb.offsetParent && ae && ae.tagName === "INPUT") { e.preventDefault(); cb.click(); }
  });
  addEventListener("hashchange", route);
  applySideHidden(); applyLang(); updateStats(); route();
}
