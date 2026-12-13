{
  "use strict";

  // ---------- Icons ----------
  const svg = (p) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const I = {
    check: svg(`<path d="m5 12.5 4.5 4.5L19 7.5"/>`), cross: svg(`<path d="M6 6l12 12M18 6 6 18"/>`),
    left: svg(`<path d="M15 5l-7 7 7 7"/>`), right: svg(`<path d="M9 5l7 7-7 7"/>`), arrow: svg(`<path d="M5 12h14M13 6l6 6-6 6"/>`),
    bulb: svg(`<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>`),
    search: svg(`<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>`), retry: svg(`<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>`),
    star: svg(`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`), expand: svg(`<path d="m7 9 5 5 5-5"/>`)
  };

  // ---------- Text ----------
  const T = {
    cy: {
      footer: "Fersiwn prawf. Cwestiynau gwreiddiol yn arddull CBAC. Nid yw'n gysylltiedig â CBAC.",
      nav: { home: "Hafan", courses: "Fy nghyrsiau", course: "Fy nghwrs", quiz: "Cwis", cards: "Cardiau fflach", gloss: "Geirfa", choose: "Dewis cwrs" },
      myCourses: "Fy nghyrsiau", myCoursesSub: "Mae dy gynnydd ym mhob cwrs yn cael ei gadw.", addCourse: "Ychwanegu cwrs", open: "Agor", remove: "Tynnu",
      sure: "Tynnu'r cwrs hwn? Bydd dy gynnydd yn cael ei gadw os wyt ti'n ei ychwanegu eto.", cancel: "Canslo", active: "Cwrs presennol",
      part: (i, n) => `Rhan ${i} o ${n}`, keyTerms: "Geiriau allweddol", symbols: "Beth mae'r symbolau'n ei olygu", symH: ["Symbol", "Ystyr", "Uned"],
      eyebrow: "Ar gyfer CBAC · Cymraeg yn gyntaf",
      landTitle: R`Adolygu <em>clyfar</em> ar gyfer dy arholiadau CBAC.`,
      landSub: "Gwersi byr sy'n esbonio'r cyfan, cwestiynau arddull arholiad gydag atebion wedi'u gweithio, a chynllun clir ar gyfer pob pwnc.",
      start: "Dechrau arni", cont: (c) => `Parhau â ${c}`, change: "Newid cwrs",
      howTitle: "Sut mae'n gweithio", howSub: "Mae pob pwnc yn dilyn yr un tri cham, felly rwyt ti bob amser yn gwybod beth i'w wneud nesaf.",
      how: [["Dysgu", "Gwers fer gam wrth gam, gydag enghreifftiau wedi'u datrys a graffiau."], ["Ymarfer", "Cwestiynau arddull arholiad, o'r hawsaf i'r anoddaf, wedi'u marcio'n syth."], ["Adolygu", "Cardiau fflach a chrynodeb i gadw'r cyfan yn dy ben tan yr arholiad."]],
      subjTitle: "Pynciau", subjSub: "Mathemateg a Ffiseg Safon Uwch sydd ar gael nawr. Mwy yn dod yn fuan.",
      mockTag: "Gwers · Hafaliadau cwadratig", mockQ: "Mae gan x² − 5x + 6 = 0 ddau wreiddyn. Beth ydyn nhw?", mockOpts: ["x = 2 a x = 3", "x = −2 a x = −3", "x = 1 a x = 6"], mockQTag: "Ymarfer · 2 farc",
      back: "Yn ôl", step: (i) => `Cam ${i} o 2`, whichYear: "Ym mha flwyddyn wyt ti?", whichSubject: "Pa bwnc wyt ti eisiau ei adolygu?", changeYear: "Newid blwyddyn",
      soon: "Yn fuan", noneYet: "Does dim pynciau ar gael ar gyfer y flwyddyn hon eto. Mae Mathemateg a Ffiseg Safon Uwch ar gael ym mlynyddoedd 12 a 13.",
      sfNote: "Ffurf safonol: teipiwch 3.2e-4 neu 3.2×10^-4.",
      courseName: "Mathemateg", wjec: "CBAC", tabs: { gwersi: "Gwersi", cwis: "Cwis", cardiau: "Cardiau fflach", papurau: "Papurau ymarfer" },
      overall: "Cynnydd cyffredinol", searchPh: "Chwilio am bwnc", expandAll: "Agor y cyfan", collapseAll: "Cau'r cyfan", contBtn: "Parhau", nextFor: "Nesaf:",
      topics: "pwnc", topicN: (n) => `Pwnc ${n}`, mastered: "Wedi'i feistroli", inprog: "Ar y gweill", notStarted: "Heb ddechrau",
      steps: { dysgu: "Dysgu", ymarfer: "Ymarfer", cardiau: "Cardiau fflach", crynodeb: "Crynodeb" },
      stepDesc: { dysgu: (n) => `Gwers mewn ${n} cam`, ymarfer: (a, b) => `${a}/${b} wedi'u meistroli`, cardiau: (a, b) => `${a}/${b} cerdyn yn hyderus`, crynodeb: () => "Y pethau i'w cofio" },
      inTopic: "Yn y pwnc hwn", prevT: "Blaenorol", nextT: "Nesaf",
      sec: { stats: "Ystadegaeth · Statistics", mech: "Mecaneg · Mechanics", de: "Hafaliadau differol · Differential equations", opt: "Opsiynau: dewis un · Options: choose one" },
      lessonOf: (i, n) => `Cam ${i} o ${n}`, keepGoing: "Parhau", nextStep: "Dangos y cam nesaf", worked: "Enghraifft wedi'i datrys", quick: "Gwiriad cyflym",
      tryAgain: "Ddim cweit. Rho gynnig arall arni.", right: "Cywir.", lessonDone: "Gwers wedi'i chwblhau", lessonDoneSub: "Nawr rho gynnig ar y cwestiynau ymarfer tra mae'n ffres.",
      restart: "Dechrau'r wers eto", nextUp: "Y cam nesaf",
      learnFirst: "Heb wneud y wers eto? Mae'n werth ei gwneud gyntaf.", qCount: (n) => `${n} cwestiwn, o'r hawsaf i'r anoddaf`,
      check: "Gwirio", next: "Ymlaen", gotIt: "Deall", hint: "Awgrym", hintNote: "Os wyt ti'n defnyddio awgrym, bydd y cwestiwn yn dod yn ôl heb un.",
      showSol: "Dangos y datrysiad", hideSol: "Cuddio'r datrysiad", answer: "Ateb", marks: (m) => `${m} marc`,
      correct: "Cywir", wrong: "Ddim yn hollol", wrongSub: "Dyma sut i'w wneud. Fe ddaw'n ôl ar y diwedd.",
      retryTitle: "Bron. Rho gynnig arall arni.", retrySub: "Dyma awgrym. Mae'r atebion cywir wedi'u cadw.", retryBtn: "Rho gynnig arall",
      hintedRight: "Cywir, gyda help. Fe ddaw'n ôl ar y diwedd heb awgrym, i ti brofi dy fod yn ei wybod.", noHintNow: "Heb awgrym y tro hwn",
      done: "Sesiwn wedi'i chwblhau", doneMastered: "Pwnc wedi'i feistroli", firstTime: "Cywir y tro cyntaf", needHelp: "Angen help", time: "Amser", again: "Eto",
      reviewList: "Cwestiynau i edrych arnyn nhw eto",
      cardOf: (i, n) => `Cerdyn ${i} o ${n}`, think: "Meddylia am yr ateb cyn troi'r cerdyn…", flipNow: "Clicia i droi", know: "Roeddwn i'n gwybod", notYet: "Ddim eto",
      box: (b) => `Bocs ${b}`, deckDone: "Pob cerdyn wedi'i adolygu",
      quizTitle: "Cwis cymysg", quizSub: "Cwestiynau ar hap o'r cwrs, gan ddechrau gyda'r rhai nad wyt ti wedi'u meistroli.", quizAll: "Y cwrs cyfan", quizN: (n) => `${n} cwestiwn`,
      cardsSub: "Dewisa bwnc i adolygu ei gardiau.", papersTitle: "Papurau ymarfer: yn dod yn fuan",
      papersSub: "Papurau llawn yn arddull CBAC, wedi'u gosod fel papur arholiad go iawn, gydag amser a chynllun marcio.",
      gloss: "Geirfa", glossSub: "Termau Cymraeg a Saesneg.", searchWord: "Chwilio am air…"
    },
    en: {
      footer: "Test version. Original questions in WJEC style. Not affiliated with WJEC.",
      nav: { home: "Home", courses: "My courses", course: "My course", quiz: "Quiz", cards: "Flashcards", gloss: "Glossary", choose: "Choose a course" },
      myCourses: "My courses", myCoursesSub: "Your progress in every course is saved.", addCourse: "Add a course", open: "Open", remove: "Remove",
      sure: "Remove this course? Your progress is kept if you add it again.", cancel: "Cancel", active: "Current course",
      part: (i, n) => `Part ${i} of ${n}`, keyTerms: "Key words", symbols: "What the symbols mean", symH: ["Symbol", "Meaning", "Unit"],
      eyebrow: "Built for WJEC · Welsh first",
      landTitle: R`<em>Smarter</em> revision for your WJEC exams.`,
      landSub: "Short lessons that explain everything, exam-style questions with worked answers, and a clear plan for every topic.",
      start: "Get started", cont: (c) => `Continue ${c}`, change: "Change course",
      howTitle: "How it works", howSub: "Every topic follows the same three steps, so you always know what to do next.",
      how: [["Learn", "A short step-by-step lesson, with worked examples and graphs."], ["Practise", "Exam-style questions, easiest first, marked instantly."], ["Review", "Flashcards and a summary to keep it in your head until the exam."]],
      subjTitle: "Subjects", subjSub: "A level Maths and Physics are available now. More coming soon.",
      mockTag: "Lesson · Quadratic equations", mockQ: "x² − 5x + 6 = 0 has two roots. What are they?", mockOpts: ["x = 2 and x = 3", "x = −2 and x = −3", "x = 1 and x = 6"], mockQTag: "Practise · 2 marks",
      back: "Back", step: (i) => `Step ${i} of 2`, whichYear: "What year are you in?", whichSubject: "Which subject do you want to revise?", changeYear: "Change year",
      soon: "Coming soon", noneYet: "There are no subjects for this year yet. A level Maths and Physics are available in Years 12 and 13.",
      sfNote: "Standard form: type 3.2e-4 or 3.2×10^-4.",
      courseName: "Mathematics", wjec: "WJEC", tabs: { gwersi: "Lessons", cwis: "Quiz", cardiau: "Flashcards", papurau: "Practice papers" },
      overall: "Overall progress", searchPh: "Search topics", expandAll: "Expand all", collapseAll: "Collapse all", contBtn: "Continue", nextFor: "Next:",
      topics: "topics", topicN: (n) => `Topic ${n}`, mastered: "Mastered", inprog: "In progress", notStarted: "Not started",
      steps: { dysgu: "Learn", ymarfer: "Practise", cardiau: "Flashcards", crynodeb: "Summary" },
      stepDesc: { dysgu: (n) => `${n}-step lesson`, ymarfer: (a, b) => `${a}/${b} mastered`, cardiau: (a, b) => `${a}/${b} cards confident`, crynodeb: () => "The things to remember" },
      inTopic: "In this topic", prevT: "Previous", nextT: "Next",
      sec: { stats: "Ystadegaeth · Statistics", mech: "Mecaneg · Mechanics", de: "Hafaliadau differol · Differential equations", opt: "Opsiynau: dewis un · Options: choose one" },
      lessonOf: (i, n) => `Step ${i} of ${n}`, keepGoing: "Continue", nextStep: "Show the next step", worked: "Worked example", quick: "Quick check",
      tryAgain: "Not quite. Have another go.", right: "Correct.", lessonDone: "Lesson complete", lessonDoneSub: "Now try the practice questions while it's fresh.",
      restart: "Restart the lesson", nextUp: "Next step",
      learnFirst: "Haven't done the lesson yet? It's worth doing first.", qCount: (n) => `${n} questions, easiest first`,
      check: "Check", next: "Continue", gotIt: "Got it", hint: "Hint", hintNote: "If you use a hint, the question comes back without one.",
      showSol: "Show solution", hideSol: "Hide solution", answer: "Answer", marks: (m) => `${m} mark${m === 1 ? "" : "s"}`,
      correct: "Correct", wrong: "Not quite", wrongSub: "Here's how to do it. It'll come back at the end.",
      retryTitle: "Close. Have another go.", retrySub: "Here's a hint. Your correct answers have been kept.", retryBtn: "Try again",
      hintedRight: "Correct, with help. It'll come back at the end without a hint, so you can prove you know it.", noHintNow: "No hint this time",
      done: "Session complete", doneMastered: "Topic mastered", firstTime: "Right first time", needHelp: "Needed help", time: "Time", again: "Again",
      reviewList: "Questions to look at again",
      cardOf: (i, n) => `Card ${i} of ${n}`, think: "Think of the answer before you flip…", flipNow: "Click to flip", know: "I knew it", notYet: "Not yet",
      box: (b) => `Box ${b}`, deckDone: "Every card reviewed",
      quizTitle: "Mixed quiz", quizSub: "Random questions from the course, starting with the ones you haven't mastered.", quizAll: "Whole course", quizN: (n) => `${n} questions`,
      cardsSub: "Choose a topic to review its cards.", papersTitle: "Practice papers: coming soon",
      papersSub: "Full WJEC-style papers, laid out like a real exam paper, with timing and a mark scheme.",
      gloss: "Glossary", glossSub: "Welsh and English terms.", searchWord: "Search for a word…"
    }
  };

  const YEARS = [
    { id: 10, cy: ["Blwyddyn 10", "TGAU", "Blwyddyn gyntaf y cwrs TGAU"], en: ["Year 10", "GCSE", "First year of GCSE"] },
    { id: 11, cy: ["Blwyddyn 11", "TGAU", "Blwyddyn yr arholiadau TGAU"], en: ["Year 11", "GCSE", "GCSE exam year"] },
    { id: 12, cy: ["Blwyddyn 12", "UG · Uwch Gyfrannol", "Safon UG (AS)"], en: ["Year 12", "AS level", "Advanced Subsidiary (UG)"] },
    { id: 13, cy: ["Blwyddyn 13", "U2 · Safon Uwch", "Safon Uwch llawn (A level)"], en: ["Year 13", "A level", "Full A level (U2)"] }
  ];
  const SUBJECTS = [
    { id: "maths", cy: ["Mathemateg", "Mathemateg"], en: ["Mathematics", "Mathematics"], m: "∑", c: "#4338ca", live: [12, 13] },
    { id: "fmaths", cy: ["Mathemateg Bellach", "Mathemateg – Rhifedd"], en: ["Further Mathematics", "Mathematics – Numeracy"], m: "∫", c: "#6d28d9" },
    { id: "physics", cy: ["Ffiseg", "Gwyddoniaeth: Ffiseg"], en: ["Physics", "Science: Physics"], m: "Ff", c: "#0369a1", live: [12, 13] },
    { id: "chem", cy: ["Cemeg", "Gwyddoniaeth: Cemeg"], en: ["Chemistry", "Science: Chemistry"], m: "Ce", c: "#0f766e" },
    { id: "bio", cy: ["Bioleg", "Gwyddoniaeth: Bioleg"], en: ["Biology", "Science: Biology"], m: "Bi", c: "#15803d" },
    { id: "dt", cy: ["Dylunio a Thechnoleg", "Dylunio a Thechnoleg"], en: ["Design and Technology", "Design and Technology"], m: "DT", c: "#c2410c" },
    { id: "cs", cy: ["Cyfrifiadureg", "Cyfrifiadureg"], en: ["Computer Science", "Computer Science"], m: "</>", c: "#334155" },
    { id: "cym", cy: ["Cymraeg", "Cymraeg Iaith"], en: ["Welsh", "Welsh Language"], m: "Cy", c: "#b91c1c" },
    { id: "eng", cy: ["Saesneg Llenyddiaeth", "Saesneg Iaith"], en: ["English Literature", "English Language"], m: "En", c: "#be185d" },
    { id: "hist", cy: ["Hanes", "Hanes"], en: ["History", "History"], m: "Ha", c: "#92400e" },
    { id: "geog", cy: ["Daearyddiaeth", "Daearyddiaeth"], en: ["Geography", "Geography"], m: "Da", c: "#047857" },
    { id: "bus", cy: ["Astudiaethau Busnes", "Busnes"], en: ["Business", "Business"], m: "£", c: "#a16207" }
  ];

  // ---------- State ----------
  const KEY = "wjecmaths.v2";
  const S = Object.assign({ lang: "cy", q: {}, cards: {}, les: {}, sum: {} }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
  ["les", "q", "cards", "sum"].forEach((k) => { if (!S[k]) S[k] = {}; });
  if (!Array.isArray(S.courses)) S.courses = S.year && S.subject ? [{ s: S.subject, y: S.year }] : [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const TX = () => T[S.lang];
  const t = (k, ...a) => { const v = TX()[k]; return typeof v === "function" ? v(...a) : v; };
  function L(p) { return Array.isArray(p) ? p[S.lang === "cy" ? 0 : 1] : p; }
  const label = (s) => { const p = String(s).split("|"); return p.length > 1 ? L(p) : s; };
  const subjName = (s, y) => (S.lang === "cy" ? s.cy : s.en)[y >= 12 ? 0 : 1];
  const yearOf = () => YEARS.find((y) => y.id === S.year);
  const subjObj = () => SUBJECTS.find((x) => x.id === S.subject) || SUBJECTS[0];
  const onboarded = () => S.year >= 12 && SUBJECTS.some((x) => x.id === S.subject && x.live && x.live.includes(S.year));

  const ALL_UNITS = window.UNITS || [], LESSONS = window.LESSONS || {}, GRAPHS = window.GRAPHS || {};
  const ALL_TOPICS = [];
  ALL_UNITS.forEach((u) => { if (!u.subj) { u.subj = "maths"; if (u.id === "u1" || u.id === "u2") u.as = true; } u.topics.forEach((tp) => ALL_TOPICS.push(Object.assign(tp, { unit: u }))); });
  const unitsFor = (subj, year) => ALL_UNITS.filter((u) => u.subj === subj && (year === 13 || u.as));
  const units = () => unitsFor(S.subject, S.year);
  const topics = () => ALL_TOPICS.filter((tp) => units().includes(tp.unit));
  const findTopic = (uid, tid) => ALL_TOPICS.find((x) => x.unit.id === uid && x.id === tid);
  const tkey = (tp) => `${tp.unit.id}/${tp.id}`;

  // ---------- Progress ----------
  const qDone = (q) => { const r = S.q[q.id]; return !!r && (r.clean ?? r.correct) > 0; };
  const cardsConfident = (tp) => tp.c.filter((_, k) => (S.cards[`${tkey(tp)}/${k}`] || 1) >= 2).length;
  const topicPct = (tp) => ((S.les[tkey(tp)] ? 1 : 0) + tp.q.filter(qDone).length) / (1 + tp.q.length);
  const unitPct = (u) => u.topics.reduce((s, tp) => s + topicPct(tp), 0) / u.topics.length;
  const coursePctFor = (subj, year) => { const ts = unitsFor(subj, year).flatMap((u) => u.topics); return ts.length ? ts.reduce((a, tp) => a + topicPct(tp), 0) / ts.length : 0; };
  const coursePct = () => coursePctFor(S.subject, S.year);
  const stepDone = (tp, k) => k === "dysgu" ? !!S.les[tkey(tp)] : k === "ymarfer" ? tp.q.every(qDone) : k === "cardiau" ? cardsConfident(tp) === tp.c.length : !!S.sum[tkey(tp)];
  const nextStepFor = (tp) => ["dysgu", "ymarfer", "cardiau", "crynodeb"].find((k) => !stepDone(tp, k));
  const nextTopic = () => topics().find((tp) => topicPct(tp) < 1) || topics()[0];

  // ---------- DOM helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const app = $("#app");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\s*\n\s*\n\s*/g, '<span class="pg"></span>').replace(/\n/g, "<br>");
  function math(el) { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false }); }
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Graph plotter ----------
  let clipN = 0;
  function niceStep(range) { const raw = range / 6, mag = 10 ** Math.floor(Math.log10(raw)), n = raw / mag; return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag; }
  function fmtNum(v, pi) {
    if (pi) { const k = Math.round(v / (Math.PI / 2)); if (k === 0) return "0"; return { 1: "π/2", 2: "π", 3: "3π/2", 4: "2π" }[k] || `${k}π/2`; }
    return String(Math.round(v * 1e6) / 1e6).replace("-", "−");
  }
  // SVG plotter for graphs, force diagrams, ray diagrams and circuits.
  function plot(sp, colour) {
    const [x0, x1] = sp.x, [y0, y1] = sp.y, axes = sp.axes !== 0, pad = axes ? 42 : 18, W = 560;
    const H = sp.equal ? Math.round((W - 2 * pad) * (y1 - y0) / (x1 - x0) + 2 * pad) : 330;
    const sx = (x) => pad + (x - x0) / (x1 - x0) * (W - 2 * pad), sy = (y) => H - pad - (y - y0) / (y1 - y0) * (H - 2 * pad);
    const id = "p" + (++clipN);
    const cols = [colour, "#e11d48", "#0284c7", "#64748b", "#d97706"]; cols[9] = "var(--ink)";
    const ci = (c) => (c ?? 0), col = (c) => cols[ci(c)] || colour;
    let defs = `<clipPath id="${id}c"><rect x="${pad}" y="${pad - 8}" width="${W - 2 * pad}" height="${H - 2 * pad + 16}"/></clipPath>`;
    [0, 1, 2, 3, 4, 9].forEach((c) => {
      defs += `<linearGradient id="${id}g${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cols[c]}" stop-opacity=".42"/><stop offset="1" stop-color="${cols[c]}" stop-opacity=".08"/></linearGradient>`;
      defs += `<marker id="${id}m${c}" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M1 1.5 11 6 1 10.5 3.5 6z" fill="${cols[c]}"/></marker>`;
    });
    defs += `<marker id="${id}ax" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M1 1.5 11 6 1 10.5z" fill="var(--muted)"/></marker>`;
    let s = `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" font-family="Inter, sans-serif"><defs>${defs}</defs>`;
    if (axes) {
      const xt = sp.xt || niceStep(x1 - x0), yt = sp.yt || niceStep(y1 - y0);
      const ax = y0 <= 0 && y1 >= 0 ? sy(0) : sy(y0), ay = x0 <= 0 && x1 >= 0 ? sx(0) : sx(x0);
      s += `<rect x="${pad}" y="${pad}" width="${W - 2 * pad}" height="${H - 2 * pad}" rx="6" class="plotbg"/>`;
      for (let v = Math.ceil(x0 / xt) * xt; v <= x1 + 1e-9; v += xt) {
        s += `<line x1="${sx(v)}" y1="${pad}" x2="${sx(v)}" y2="${H - pad}" class="grid"/>`;
        if (Math.abs(v) > 1e-9 || ay !== sx(0)) s += `<line x1="${sx(v)}" y1="${ax - 4}" x2="${sx(v)}" y2="${ax + 4}" class="tick"/><text x="${sx(v)}" y="${ax + 18}" class="tk" text-anchor="middle">${fmtNum(v, sp.xfmt === "pi")}</text>`;
      }
      for (let v = Math.ceil(y0 / yt) * yt; v <= y1 + 1e-9; v += yt) {
        s += `<line x1="${pad}" y1="${sy(v)}" x2="${W - pad}" y2="${sy(v)}" class="grid"/>`;
        if (Math.abs(v) > 1e-9) s += `<line x1="${ay - 4}" y1="${sy(v)}" x2="${ay + 4}" y2="${sy(v)}" class="tick"/><text x="${ay - 8}" y="${sy(v) + 4}" class="tk" text-anchor="end">${fmtNum(v)}</text>`;
      }
      s += `<line x1="${pad - 4}" y1="${ax}" x2="${W - pad + 14}" y2="${ax}" class="axis" marker-end="url(#${id}ax)"/><line x1="${ay}" y1="${H - pad + 4}" x2="${ay}" y2="${pad - 14}" class="axis" marker-end="url(#${id}ax)"/>`;
    }
    s += `<g clip-path="url(#${axes ? id + "c" : ""})">`.replace('url(#)', "none");
    (sp.polys || []).forEach(([pts, c, op]) => { s += `<polygon points="${pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ")}" fill="${op >= 0.5 ? col(c) : `url(#${id}g${ci(c)})`}" fill-opacity="${op >= 0.5 ? op : 1}" stroke="${col(c)}" stroke-width="2.2" stroke-linejoin="round"/>`; });
    if (sp.spectrum) { const [a, b, ya, yb] = sp.spectrum, gid = id + "spec", stops = [[380, 270], [440, 240], [490, 190], [530, 120], [580, 58], [620, 25], [700, 0], [750, 0]];
      s += `<defs><linearGradient id="${gid}" x1="0" x2="1">${stops.map(([l, h]) => `<stop offset="${((l - a) / (b - a)).toFixed(3)}" stop-color="hsl(${h} 90% ${l > 690 || l < 400 ? 30 : 52}%)"/>`).join("")}</linearGradient></defs><rect x="${sx(a)}" y="${sy(yb)}" width="${sx(b) - sx(a)}" height="${sy(ya) - sy(yb)}" rx="6" fill="url(#${gid})"/>`; }
    (sp.bars || []).forEach(([a, b, h, c]) => { const base = Math.max(0, y0); s += `<rect x="${sx(a) + 1}" y="${sy(h)}" width="${Math.max(1, sx(b) - sx(a) - 2)}" height="${sy(base) - sy(h)}" rx="4" fill="${col(c)}" fill-opacity=".85"/>`; });
    (sp.shade || []).forEach((sh) => {
      const n = 140, a = sh.from, b = sh.to; let d = "";
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; d += `${i ? "L" : "M"}${sx(x)},${sy(sh.f(x))}`; }
      for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; d += `L${sx(x)},${sy(sh.g ? sh.g(x) : Math.max(0, y0))}`; }
      s += `<path d="${d}Z" fill="url(#${id}g${ci(sh.c)})"/>`;
    });
    const curve = (pts, c, dash) => {
      let d = "", pen = false;
      pts.forEach(([x, y]) => { const ok = Number.isFinite(y) && y > y0 - (y1 - y0) * 2 && y < y1 + (y1 - y0) * 2; if (ok) { d += `${pen ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`; pen = true; } else pen = false; });
      return `<path d="${d}" fill="none" class="halo" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col(c)}" stroke-width="3" ${dash ? 'stroke-dasharray="8 7"' : ""} stroke-linecap="round" stroke-linejoin="round"/>`;
    };
    (sp.fns || []).forEach((fn) => { const a = Math.max(fn.from ?? x0, x0), b = Math.min(fn.to ?? x1, x1), pts = []; for (let i = 0; i <= 360; i++) { const x = a + (b - a) * i / 360; pts.push([x, fn.f(x)]); } s += curve(pts, fn.c, fn.dash); });
    (sp.par || []).forEach((pp) => { const pts = []; for (let i = 0; i <= 300; i++) pts.push(pp.p(pp.t[0] + (pp.t[1] - pp.t[0]) * i / 300)); s += curve(pts, pp.c, pp.dash); });
    s += `</g>`;
    // circuit components
    (sp.comps || []).forEach(([type, a, b, c, d, lab, lc]) => {
      const X1 = sx(a), Y1 = sy(b), X2 = sx(c), Y2 = sy(d), cx = (X1 + X2) / 2, cy = (Y1 + Y2) / 2, ang = Math.atan2(Y2 - Y1, X2 - X1) * 180 / Math.PI;
      const ink = "var(--ink)", bg = "var(--card)";
      s += `<line x1="${X1}" y1="${Y1}" x2="${X2}" y2="${Y2}" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`;
      let g = "";
      if (type === "R") g = `<rect x="-24" y="-9" width="48" height="18" rx="3" fill="${bg}" stroke="${ink}" stroke-width="2.4"/>`;
      else if (type === "cell") g = `<rect x="-8" y="-20" width="16" height="40" fill="${bg}"/><line x1="-6" y1="-18" x2="-6" y2="18" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/><line x1="6" y1="-9" x2="6" y2="9" stroke="${ink}" stroke-width="5" stroke-linecap="round"/><text x="-13" y="-12" class="tk" text-anchor="middle" transform="rotate(${-ang} -13 -12)">+</text><text x="13" y="-12" class="tk" text-anchor="middle" transform="rotate(${-ang} 13 -12)">−</text>`;
      else if (type === "C") g = `<rect x="-7" y="-20" width="14" height="40" fill="${bg}"/><line x1="-6" y1="-17" x2="-6" y2="17" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/><line x1="6" y1="-17" x2="6" y2="17" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/>`;
      else if (type === "lamp") g = `<circle r="15" fill="${bg}" stroke="${ink}" stroke-width="2.4"/><path d="M-10.6-10.6 10.6 10.6M10.6-10.6-10.6 10.6" stroke="${ink}" stroke-width="2.2"/>`;
      else if (type === "A" || type === "V") g = `<circle r="16" fill="var(--brand-soft)" stroke="${ink}" stroke-width="2.4"/><text y="5.5" text-anchor="middle" font-weight="800" font-size="15" fill="${ink}" transform="rotate(${-ang})">${type}</text>`;
      else if (type === "sw") g = `<rect x="-18" y="-16" width="36" height="20" fill="${bg}"/><circle cx="-15" r="3.5" fill="${ink}"/><circle cx="15" r="3.5" fill="${ink}"/><line x1="-15" y1="0" x2="13" y2="-13" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`;
      else if (type === "diode") g = `<rect x="-13" y="-13" width="26" height="26" fill="${bg}"/><path d="M-10-11 10 0-10 11z" fill="var(--brand-soft)" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/><line x1="11" y1="-12" x2="11" y2="12" stroke="${ink}" stroke-width="2.8"/>`;
      s += `<g transform="translate(${cx},${cy}) rotate(${ang})">${g}</g>`;
      if (lab) { const nx = -Math.sin(ang * Math.PI / 180), ny = Math.cos(ang * Math.PI / 180), off = type === "A" || type === "V" || type === "lamp" ? 30 : 25; s += `<text x="${cx - nx * off}" y="${cy - ny * off + 5}" class="lb" text-anchor="middle" fill="${col(lc ?? 9)}">${esc(lab)}</text>`; }
    });
    (sp.lines || []).forEach(([a, b, c, d, cc, kind]) => {
      const X1 = sx(a), Y1 = sy(b), X2 = sx(c), Y2 = sy(d);
      if (kind === "thick") s += `<line x1="${X1}" y1="${Y1}" x2="${X2}" y2="${Y2}" stroke="${col(cc)}" stroke-width="9" stroke-linecap="round"/><line x1="${X1}" y1="${Y1 - 2}" x2="${X2}" y2="${Y2 - 2}" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"/>`;
      else s += `<line x1="${X1}" y1="${Y1}" x2="${X2}" y2="${Y2}" stroke="${col(cc)}" stroke-width="${kind === "arrow" ? 3 : 2.4}" stroke-linecap="round" ${kind === "dash" ? 'stroke-dasharray="7 6"' : ""} ${kind === "arrow" ? `marker-end="url(#${id}m${ci(cc)})"` : ""}/>`;
    });
    (sp.pts || []).forEach(([x, y, lab, c]) => { s += `<circle cx="${sx(x)}" cy="${sy(y)}" r="5.5" fill="${col(c)}" stroke="var(--card)" stroke-width="2.5"/>`; if (lab) s += `<text x="${sx(x) + 9}" y="${sy(y) - 10}" class="lb" fill="${col(c)}">${esc(lab)}</text>`; });
    (sp.txt || []).forEach(([x, y, tx, c, anc]) => { s += `<text x="${sx(x)}" y="${sy(y)}" class="lb" text-anchor="${anc || "middle"}" fill="${col(c)}">${esc(tx)}</text>`; });
    return s + `</svg>`;
  }
  const figure = (g, colour) => `<figure class="graph">${plot(g, colour)}${g.cap ? `<figcaption>${md(L(g.cap))}</figcaption>` : ""}</figure>`;

  // ---------- Top bar ----------
  function renderTop(active) {
    const N = TX().nav;
    const items = onboarded()
      ? [["home", "#croeso"], ["courses", "#cyrsiau"], ["course", "#cwrs"], ["quiz", "#cwrs/cwis"], ["cards", "#cwrs/cardiau"], ["gloss", "#geirfa"]]
      : [["home", "#croeso"], ["choose", "#blwyddyn"]];
    $("#tbnav").innerHTML = items.map(([k, h]) => `<a href="${h}" class="${k === active ? "on" : ""}">${k === "course" && onboarded() ? esc(subjName(subjObj(), S.year)) : N[k]}</a>`).join("");
    $("#coursepill").setAttribute("href", "#cyrsiau");
    const pill = $("#coursepill");
    if (onboarded()) { pill.hidden = false; pill.innerHTML = `<span class="dot"></span>${esc(L(yearOf().cy && [yearOf().cy[0], yearOf().en[0]]))} · ${esc(subjName(subjObj(), S.year))}`; }
    else pill.hidden = true;
    $("#lang").textContent = S.lang === "cy" ? "EN" : "CY";
    document.querySelectorAll("[data-i18n]").forEach((e) => e.textContent = t(e.dataset.i18n));
    document.documentElement.lang = S.lang;
  }

  // ---------- Hafan (landing) ----------
  function landing() {
    const X = TX(), y = yearOf();
    const g = (GRAPHS.quadratics || [])[0];
    app.innerHTML = `
      <section class="land">
        <div>
          <span class="eyebrow">${X.eyebrow}</span>
          <h1>${X.landTitle}</h1>
          <p class="lead">${X.landSub}</p>
          <div class="cta-row">
            ${onboarded()
              ? `<a class="btn primary lg" href="#cwrs">${esc(t("cont", `${subjName(subjObj(), S.year)} · ${L([y.cy[0], y.en[0]])}`))} ${I.arrow}</a><a class="btn lg" href="#cyrsiau">${TX().myCourses}</a>`
              : `<a class="btn primary lg" href="#blwyddyn">${X.start} ${I.arrow}</a>`}
          </div>
        </div>
        <div class="mock" aria-hidden="true" style="--uc:#4338ca">
          <div class="mc m1"><div class="tag">${X.mockTag}</div>${g ? plot({ ...g, cap: null }, "#4338ca") : ""}</div>
          <div class="mc m2"><div class="tag">${X.mockQTag}</div><div class="q">${esc(X.mockQ)}</div>
            <div class="opts">${X.mockOpts.map((o, i) => `<div class="opt ${i === 0 ? "ok" : ""}">${esc(o)}</div>`).join("")}</div></div>
        </div>
      </section>
      <section class="section">
        <h2>${X.howTitle}</h2><p>${X.howSub}</p>
        <div class="steps3">${X.how.map(([h, p], i) => `<div class="step3"><div class="n">${i + 1}</div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>
      </section>
      <section class="section">
        <h2>${X.subjTitle}</h2><p>${X.subjSub}</p>
        <div class="subj-strip">${SUBJECTS.map((s) => `<span class="sbadge" style="--sc:${s.c}"><i>${esc(s.m)}</i>${esc((S.lang === "cy" ? s.cy : s.en)[0])}${s.live ? "" : ` <small>· ${X.soon}</small>`}</span>`).join("")}</div>
      </section>`;
  }

  // ---------- Onboarding ----------
  function yearView() {
    const X = TX();
    app.innerHTML = `<section class="onb">
      <div class="onb-top"><a class="btn plain" href="#croeso">${I.left} ${X.back}</a><span class="dots"><i class="on"></i><i></i></span><span class="stepl">${t("step", 1)}</span></div>
      <h1>${X.whichYear}</h1>
      <div class="choice-grid">${YEARS.map((y) => { const a = L([y.cy, y.en]); return `<a class="choice ${S.year === y.id ? "sel" : ""}" href="#pwnc" data-y="${y.id}"><span class="big">${y.id}</span><span><b>${esc(a[0])}</b><em>${esc(a[1])}</em><small>${esc(a[2])}</small></span><span class="arrow">${I.right}</span></a>`; }).join("")}</div>
    </section>`;
    app.querySelectorAll(".choice").forEach((c) => c.addEventListener("click", () => { S.pickY = +c.dataset.y; save(); }));
  }
  function subjectView() {
    if (!S.year && !S.pickY) { location.hash = "blwyddyn"; return; }
    const PY = S.pickY || S.year, X = TX(), y = YEARS.find((v) => v.id === PY), any = SUBJECTS.some((s) => s.live && s.live.includes(PY));
    app.innerHTML = `<section class="onb">
      <div class="onb-top"><a class="btn plain" href="#blwyddyn">${I.left} ${X.changeYear}</a><span class="dots"><i class="on"></i><i class="on"></i></span><span class="stepl">${t("step", 2)}</span></div>
      <span class="ypill">${esc(L([y.cy[0], y.en[0]]))} · ${esc(L([y.cy[1], y.en[1]]))}</span>
      <h1>${X.whichSubject}</h1>
      ${any ? "" : `<p class="onb-note">${X.noneYet}</p>`}
      <div class="subj-grid">${SUBJECTS.map((s) => {
        const live = s.live && s.live.includes(PY);
        return live ? `<a class="choice" href="#cwrs" data-s="${s.id}"><span class="big" style="background:${s.c};color:#fff">${esc(s.m)}</span><span><b>${esc(subjName(s, PY))}</b><em>${X.wjec}</em></span><span class="arrow">${I.right}</span></a>`
          : `<div class="choice off" aria-disabled="true"><span class="big">${esc(s.m)}</span><span><b>${esc(subjName(s, PY))}</b></span><span class="soon">${X.soon}</span></div>`;
      }).join("")}</div></section>`;
    app.querySelectorAll("a.choice[data-s]").forEach((c) => c.addEventListener("click", () => {
      S.subject = c.dataset.s; S.year = PY; delete S.pickY;
      const ex = S.courses.find((x) => x.s === S.subject);
      if (ex) ex.y = S.year; else S.courses.push({ s: S.subject, y: S.year });
      save();
    }));
  }

  // ---------- My courses ----------
  function coursesView() {
    const X = TX();
    const yl = (y) => { const o = YEARS.find((v) => v.id === y); return L([o.cy[0], o.en[0]]) + " · " + L([o.cy[1], o.en[1]]); };
    const cards = S.courses.map((c, i) => {
      const so = SUBJECTS.find((x) => x.id === c.s), pct = Math.round(coursePctFor(c.s, c.y) * 100), act = c.s === S.subject && c.y === S.year;
      return `<div class="ccard ${act ? "act" : ""}" style="--sc:${so.c}">
        ${act ? `<span class="ctag">${X.active}</span>` : ""}
        <div class="ctop"><span class="cicon">${esc(so.m)}</span><div><b>${esc(subjName(so, c.y))}</b><small>${esc(yl(c.y))}</small></div></div>
        <div class="cprog"><span class="bar"><i style="width:${pct}%"></i></span><b>${pct}%</b></div>
        <div class="cact"><a class="btn primary" href="#cwrs" data-open="${i}">${X.open} ${I.arrow}</a><button class="btn plain" data-del="${i}">${X.remove}</button></div>
        <div class="cconfirm" hidden><p>${X.sure}</p><div class="row-c"><button class="btn bad" data-yes="${i}">${X.remove}</button><button class="btn" data-no="${i}">${X.cancel}</button></div></div>
      </div>`;
    }).join("");
    app.innerHTML = `<div class="crumbs"><a href="#croeso">${X.nav.home}</a><span class="sep">/</span><b>${X.myCourses}</b></div>
      <h1 style="font-size:clamp(1.9rem,4vw,2.5rem);margin:6px 0 4px">${X.myCourses}</h1><p class="muted" style="margin:0 0 22px">${X.myCoursesSub}</p>
      <div class="cgrid">${cards}<a class="ccard add" href="#blwyddyn"><span class="plus">+</span><b>${X.addCourse}</b></a></div>`;
    app.querySelectorAll("[data-open]").forEach((a) => a.addEventListener("click", () => { const c = S.courses[+a.dataset.open]; S.subject = c.s; S.year = c.y; save(); }));
    app.querySelectorAll("[data-del]").forEach((b) => b.onclick = () => { const card = b.closest(".ccard"); card.querySelector(".cconfirm").hidden = false; card.querySelector(".cact").hidden = true; });
    app.querySelectorAll("[data-no]").forEach((b) => b.onclick = () => { const card = b.closest(".ccard"); card.querySelector(".cconfirm").hidden = true; card.querySelector(".cact").hidden = false; });
    app.querySelectorAll("[data-yes]").forEach((b) => b.onclick = () => {
      const c = S.courses.splice(+b.dataset.yes, 1)[0];
      if (c && c.s === S.subject && c.y === S.year) { const n = S.courses[0]; S.subject = n ? n.s : null; S.year = n ? n.y : null; }
      save(); renderTop("courses"); coursesView();
    });
  }

  // ---------- Course page ----------
  function groupBySec(u) { const g = []; u.topics.forEach((tp) => { const l = g[g.length - 1]; if (l && l.sec === tp.sec) l.items.push(tp); else g.push({ sec: tp.sec, items: [tp] }); }); return g; }
  function statusOf(tp) { const p = topicPct(tp); return p >= 1 ? "ok" : p > 0 ? "wip" : ""; }
  function course(tab, focus) {
    const X = TX(), y = yearOf(), nt = nextTopic(), pct = Math.round(coursePct() * 100), ns = nextStepFor(nt) || "ymarfer";
    app.innerHTML = `
      <div class="crumbs"><a href="#croeso">${X.nav.home}</a><span class="sep">/</span><b>${esc(subjName(subjObj(), S.year))}</b></div>
      <div class="chead">
        <span class="badge">${esc(L([y.cy[1], y.en[1]]))} · ${X.wjec}</span>
        <span class="icon">${esc(subjObj().m)}</span>
        <div><h1>${esc(subjName(subjObj(), S.year))}</h1><div class="sub">${esc(L([y.cy[0], y.en[0]]))} · ${topics().length} ${X.topics}</div></div>
        <div class="act"><a class="btn primary" href="#${tkey(nt)}/${ns}">${X.contBtn} ${I.arrow}</a><small class="muted">${X.nextFor} ${esc(L([nt.cy, nt.en]))} · ${X.steps[ns]}</small></div>
      </div>
      <nav class="ctabs">${Object.entries(X.tabs).map(([k, v]) => `<a href="#cwrs/${k}" class="${k === tab ? "on" : ""}">${v}</a>`).join("")}</nav>
      <div id="cpane"></div>`;
    const pane = $("#cpane");
    if (tab === "cwis") return quizTab(pane);
    if (tab === "cardiau") return cardsTab(pane);
    if (tab === "papurau") { pane.innerHTML = `<div class="empty"><h3>${X.papersTitle}</h3><p>${X.papersSub}</p></div>`; return; }
    let n = 0, h = `<div class="tools"><div class="overall">${X.overall}<span class="bar"><i style="width:${pct}%"></i></span>${pct}%</div>
      <button class="btn" id="expAll">${X.expandAll} ${I.expand}</button>
      <label class="search-wrap">${I.search}<input id="tsearch" placeholder="${X.searchPh}" autocomplete="off"></label></div>`;
    units().forEach((u) => {
      h += `<section class="unit-block" style="--uc:${u.colour}" data-u="${u.id}">
        <div class="unit-title"><span class="u-dot"></span><h2>${esc(L([u.cy, u.en]))}</h2>${u.sub ? `<small>(${esc(u.sub)})</small>` : ""}<span class="upct">${Math.round(unitPct(u) * 100)}%</span></div>`;
      groupBySec(u).forEach((g) => {
        if (g.sec) h += `<div class="sec-label">${esc(X.sec[g.sec])}</div>`;
        g.items.forEach((tp) => {
          n++;
          const st = statusOf(tp), p = Math.round(topicPct(tp) * 100), key = tkey(tp);
          const subs = ["dysgu", "ymarfer", "cardiau", "crynodeb"].map((k) => {
            const ok = stepDone(tp, k);
            const d = k === "dysgu" ? X.stepDesc.dysgu(lessonSteps(tp).length) : k === "ymarfer" ? X.stepDesc.ymarfer(tp.q.filter(qDone).length, tp.q.length) : k === "cardiau" ? X.stepDesc.cardiau(cardsConfident(tp), tp.c.length) : X.stepDesc.crynodeb();
            return `<a class="sub" href="#${key}/${k}"><span class="chk ${ok ? "ok" : ""}">${ok ? I.check : ""}</span><b>${X.steps[k]}</b><span class="d">${d}</span><span class="go">${I.right}</span></a>`;
          }).join("");
          h += `<details class="trow" data-key="${key}" data-name="${esc((tp.cy + " " + tp.en).toLowerCase())}" ${focus === key ? "open" : ""}>
            <summary><span class="chev">${I.right}</span><span class="tn"><small>${X.topicN(n)}</small>${esc(L([tp.cy, tp.en]))}</span>
              <span class="status">${st === "ok" ? `<span class="done-mark">${I.check} ${X.mastered}</span>` : ""}<span class="mini"><i style="width:${p}%"></i></span></span></summary>
            <div class="subs">${subs}</div></details>`;
        });
      });
      h += `</section>`;
    });
    pane.innerHTML = h;
    const rows = [...pane.querySelectorAll(".trow")], exp = $("#expAll", pane);
    exp.onclick = () => { const open = !rows.every((r) => r.open); rows.forEach((r) => r.open = open); exp.innerHTML = `${open ? X.collapseAll : X.expandAll} ${I.expand}`; };
    $("#tsearch", pane).oninput = (e) => {
      const f = e.target.value.toLowerCase().trim();
      rows.forEach((r) => r.hidden = !!f && !r.dataset.name.includes(f));
      pane.querySelectorAll(".unit-block").forEach((b) => b.hidden = ![...b.querySelectorAll(".trow")].some((r) => !r.hidden));
    };
    if (focus) { const el = pane.querySelector(`.trow[data-key="${focus}"]`); if (el) { requestAnimationFrame(() => el.scrollIntoView({ block: "center" })); el.classList.add("flash"); } }
  }

  function quizTab(pane) {
    const X = TX();
    pane.innerHTML = `<div class="nextup" style="margin:0 0 16px"><div><b>${X.quizTitle}</b><br><span class="muted">${X.quizSub}</span></div>
      <div class="row-c">${[5, 10, 20].map((n) => `<button class="btn ${n === 10 ? "primary" : ""}" data-n="${n}">${X.quizN(n)}</button>`).join("")}</div></div><div id="qz"></div>`;
    pane.querySelectorAll("[data-n]").forEach((b) => b.onclick = () => {
      const all = topics().flatMap((tp) => tp.q.map((q) => ({ ...q, _unit: tp.unit, _topic: tp })));
      const score = (q) => (qDone(q) ? 1 : 0) + Math.random() * 0.9;
      pane.querySelector(".nextup").remove();
      session(all.sort((a, b) => score(a) - score(b)).slice(0, +b.dataset.n), $("#qz", pane), null);
    });
  }
  function cardsTab(pane) {
    const X = TX();
    let h = `<p class="muted" style="margin-top:0">${X.cardsSub}</p>`;
    units().forEach((u) => {
      h += `<div class="unit-title" style="--uc:${u.colour};margin-top:18px"><span class="u-dot"></span><h2>${esc(L([u.cy, u.en]))}</h2></div><div class="cardlist">`;
      u.topics.forEach((tp) => { h += `<a class="cardlink" style="--uc:${u.colour}" href="#${tkey(tp)}/cardiau"><span class="u-dot"></span>${esc(L([tp.cy, tp.en]))}<small>${cardsConfident(tp)}/${tp.c.length}</small></a>`; });
      h += `</div>`;
    });
    pane.innerHTML = h;
  }

  // ---------- Topic page ----------
  const STEPS = ["dysgu", "ymarfer", "cardiau", "crynodeb"];
  function topicView(tp, step) {
    const X = TX(), u = tp.unit, list = topics(), i = list.indexOf(tp), prev = list[i - 1], next = list[i + 1];
    S.lastTopic = tkey(tp); save();
    const st = statusOf(tp);
    const guide = () => STEPS.map((k, n) => {
      const ok = stepDone(tp, k);
      const d = k === "dysgu" ? X.stepDesc.dysgu(lessonSteps(tp).length) : k === "ymarfer" ? X.stepDesc.ymarfer(tp.q.filter(qDone).length, tp.q.length) : k === "cardiau" ? X.stepDesc.cardiau(cardsConfident(tp), tp.c.length) : X.stepDesc.crynodeb();
      return `<a class="gstep ${k === step ? "on" : ""} ${ok ? "ok" : ""}" href="#${tkey(tp)}/${k}"><span class="num">${ok ? I.check : n + 1}</span><span><b>${X.steps[k]}</b><small>${d}</small></span></a>`;
    }).join("");
    app.innerHTML = `<div style="--uc:${u.colour}">
      <div class="crumbs"><a href="#cwrs">${esc(subjName(subjObj(), S.year))}</a><span class="sep">/</span><a href="#cwrs/gwersi/${tkey(tp)}">${esc(L([u.short.cy, u.short.en]))}</a><span class="sep">/</span><b>${esc(L([tp.cy, tp.en]))}</b></div>
      <div class="tlayout">
        <div>
          <a class="btn plain" href="#cwrs/gwersi/${tkey(tp)}" style="margin-left:-12px">${I.left} ${X.back}</a>
          <div class="thead"><div class="kicker">${tp.sec ? esc(X.sec[tp.sec]) : esc(L([u.cy, u.en]))}</div><h1>${esc(L([tp.cy, tp.en]))}</h1>
            <span class="mstate ${st}">${st === "ok" ? I.check + " " + X.mastered : st === "wip" ? X.inprog : X.notStarted}</span></div>
          <nav class="mtabs">${STEPS.map((k) => `<a class="${k === step ? "on" : ""}" href="#${tkey(tp)}/${k}">${X.steps[k]}</a>`).join("")}</nav>
          <div class="panel" id="pane"></div>
        </div>
        <aside class="guide"><h3>${X.inTopic}</h3><div id="gsteps">${guide()}</div>
          <div class="gnav">${prev ? `<a class="btn" href="#${tkey(prev)}">${I.left} ${X.prevT}</a>` : ""}${next ? `<a class="btn" href="#${tkey(next)}">${X.nextT} ${I.right}</a>` : ""}</div></aside>
      </div></div>`;
    const refreshGuide = () => {
      const g = $("#gsteps"); if (g) g.innerHTML = guide();
      const m = $(".mstate"), s2 = statusOf(tp);
      if (m) { m.className = `mstate ${s2}`; m.innerHTML = s2 === "ok" ? I.check + " " + X.mastered : s2 === "wip" ? X.inprog : X.notStarted; }
    };
    const pane = $("#pane");
    const ctx = { tp, refreshGuide, nextLink: (cur) => nextLink(tp, cur) };
    if (step === "dysgu") lesson(ctx, pane);
    else if (step === "ymarfer") practise(ctx, pane);
    else if (step === "cardiau") deck(ctx, pane);
    else summary(ctx, pane);
  }
  function nextLink(tp, cur) {
    const X = TX(), idx = STEPS.indexOf(cur), list = topics(), nt = list[list.indexOf(tp) + 1];
    if (idx < STEPS.length - 1) { const k = STEPS[idx + 1]; return `<div class="nextup"><div><small>${X.nextUp}</small><b>${X.steps[k]}</b></div><a class="btn primary" href="#${tkey(tp)}/${k}">${X.steps[k]} ${I.arrow}</a></div>`; }
    if (nt) return `<div class="nextup"><div><small>${X.nextUp}</small><b>${esc(L([nt.cy, nt.en]))}</b></div><a class="btn primary" href="#${tkey(nt)}">${X.nextT} ${I.arrow}</a></div>`;
    return "";
  }

  function summary(ctx, pane) {
    const { tp } = ctx, X = TX();
    S.sum[tkey(tp)] = 1; save(); ctx.refreshGuide();
    const gs = (GRAPHS[tp.id] || []).map((g) => figure(g, tp.unit.colour)).join("");
    pane.innerHTML = `${gs ? `<div class="graphs-row">${gs}</div>` : ""}<div class="notes">${tp.n.map((n, i) => `<div class="note"><span class="num">${i + 1}</span><div>${md(L(n))}</div></div>`).join("")}</div>${ctx.nextLink("crynodeb")}`;
    math(pane);
  }

  // ---------- Lesson ----------
  function lessonSteps(tp) {
    const Ls = LESSONS[tp.id];
    if (!Ls) return tp.n.map((n) => ({ r: n }));
    if (Ls.parts) return Ls.parts.flatMap((p, pi) => p.steps.map((st, si) => ({ ...st, _p: pi, _pn: Ls.parts.length, _pt: p.t, _first: si === 0 })));
    return Ls;
  }
  function stepBody(st, colour) {
    const X = TX();
    let h = "";
    if (st._first && st._pt) h += `<h2 class="ptitle">${md(L(st._pt))}</h2>`;
    if (st.r) h += `<div class="lbody">${md(L(st.r))}</div>`;
    if (st.key) h += `<div class="keybox"><div class="khead">${X.keyTerms}</div>${st.key.map((k) => `<div class="krow"><b>${md(L([k[0], k[1]]))}</b><span>${md(L([k[2], k[3]]))}</span></div>`).join("")}</div>`;
    if (st.sym) h += `<div class="symbox"><div class="khead">${X.symbols}</div><table><thead><tr>${X.symH.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${st.sym.map((r) => `<tr><td>${md(r[0])}</td><td>${md(L([r[1], r[2]]))}</td><td>${md(r[3] || "")}</td></tr>`).join("")}</tbody></table></div>`;
    if (st.g) h += figure(st.g, colour);
    return h;
  }
  function lesson(ctx, host) {
    const { tp } = ctx, X = TX();
    const steps = lessonSteps(tp).concat([{ end: 1 }]);
    const v2 = !!(LESSONS[tp.id] && LESSONS[tp.id].parts);
    const graphsAt = (k) => v2 ? "" : (GRAPHS[tp.id] || []).filter((g) => g.step === k).map((g) => figure(g, tp.unit.colour)).join("");
    let i = 0;
    host.innerHTML = `<div class="sbar"><div class="progress"><i style="width:0"></i></div><span class="stepn"></span></div><div id="lhost"></div>`;
    const bar = $(".progress i", host), stepn = $(".stepn", host), lhost = $("#lhost", host);
    const go = () => { i++; draw(); };
    function draw() {
      const st = steps[i];
      bar.style.width = `${(i / (steps.length - 1)) * 100}%`;
      stepn.textContent = st.end ? "" : (st._pn ? t("part", st._p + 1, st._pn) + " · " : "") + t("lessonOf", i + 1, steps.length - 1);
      if (st.end) return finish();
      const fig = graphsAt(i);
      let h = `<div class="lcard">`;
      if (!st.ex && !st.mc) h += `${stepBody(st, tp.unit.colour)}${fig}<div class="lfoot"><button class="btn primary" id="lnext">${X.keepGoing} ${I.arrow}</button></div>`;
      else if (st.ex) {
        const s = Array.isArray(st.s[0]) && st.s.length === 2 && Array.isArray(st.s[1]) ? L(st.s) : st.s;
        h += `${st._first && st._pt ? `<h2 class="ptitle">${md(L(st._pt))}</h2>` : ""}<div class="ltag">${X.worked}</div><div class="lbody">${md(L(st.ex))}</div>${st.g ? figure(st.g, tp.unit.colour) : ""}${fig}<ol class="lsteps">${s.map((x) => `<li hidden>${md(L(x))}</li>`).join("")}</ol>
          <div class="lfoot"><button class="btn primary" id="lnext">${X.nextStep}</button></div>`;
      } else if (st.mc) {
        const order = shuffle(st.o.map((_, k) => k));
        h += `${st._first && st._pt ? `<h2 class="ptitle">${md(L(st._pt))}</h2>` : ""}<div class="ltag">${X.quick}</div><div class="lbody">${md(L(st.mc))}</div>${st.g ? figure(st.g, tp.unit.colour) : ""}${fig}<div class="opts">${order.map((k) => `<button class="opt" data-k="${k}">${md(L(st.o[k]))}</button>`).join("")}</div>
          <div class="why" hidden></div><div class="lfoot"><button class="btn primary" id="lnext" disabled>${X.keepGoing} ${I.arrow}</button></div>`;
      }
      lhost.innerHTML = h + `</div>`;
      math(lhost);
      const nb = $("#lnext", lhost);
      if (!st.ex && !st.mc) nb.onclick = go;
      if (st.ex) {
        const items = [...lhost.querySelectorAll(".lsteps li")];
        nb.onclick = () => { const hd = items.find((x) => x.hidden); if (hd) hd.hidden = false; if (!items.some((x) => x.hidden)) { nb.innerHTML = `${X.keepGoing} ${I.arrow}`; nb.onclick = go; } };
      }
      if (st.mc) {
        const why = $(".why", lhost);
        lhost.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
          const ok = +b.dataset.k === st.k;
          b.classList.add(ok ? "ok" : "no");
          why.hidden = false; why.className = `why ${ok ? "good" : "bad"}`;
          why.innerHTML = `<b>${ok ? X.right : X.tryAgain}</b> ${st.w ? md(L(st.w)) : ""}`; math(why);
          if (ok) { lhost.querySelectorAll(".opt").forEach((x) => x.disabled = true); nb.disabled = false; nb.focus({ preventScroll: true }); nb.onclick = go; }
          else { b.disabled = true; b.classList.add("shake"); }
        });
      }
      if (!st.mc) nb.focus({ preventScroll: true });
    }
    function finish() {
      S.les[tkey(tp)] = 1; save(); ctx.refreshGuide();
      host.innerHTML = `<div class="results"><div class="badge">${I.check}</div><h2>${X.lessonDone}</h2><p>${X.lessonDoneSub}</p>
        <div class="row-c"><button class="btn" id="relearn">${I.retry} ${X.restart}</button></div></div>${ctx.nextLink("dysgu")}`;
      $("#relearn", host).onclick = () => lesson(ctx, host);
    }
    draw();
  }

  // ---------- Answer checking ----------
  const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
  function num(s) {
    s = String(s).trim().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, (c) => SUP[c]).replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/°$/, "");
    const sf = s.replace(",", ".").match(/^(-?\d*\.?\d+)(?:[eE]|[x×*·]10\^?)([+-]?\d+)$/);
    if (sf) return parseFloat(sf[1]) * 10 ** parseInt(sf[2], 10);
    if (/^-?\d+,\d+$/.test(s)) s = s.replace(",", ".");
    const f = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    if (f) return parseFloat(f[1]) / parseFloat(f[2]);
    return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  const matches = (val, a) => { const tol = (a[2] || 0) + 1e-9, opts = a[1] && a[1].any ? a[1].any : [a[1]]; return opts.some((o) => Math.abs(val - o) <= tol); };
  function mark(q, inputs) {
    const vals = inputs.map((i) => num(i.value)), res = vals.map(() => false);
    if (q.u) { const left = q.a.slice(); vals.forEach((v, i) => { const k = left.findIndex((a) => matches(v, a)); if (k >= 0) { res[i] = true; left.splice(k, 1); } }); }
    else vals.forEach((v, i) => { res[i] = matches(v, q.a[i]); });
    return res;
  }
  const solutionSteps = (q) => (Array.isArray(q.s[0]) && q.s.length === 2 && Array.isArray(q.s[1]) ? L(q.s) : q.s).map(L);

  // ---------- Practice ----------
  // A hint is free to see, but a question answered with one comes back at the end without it, and only
  // hint-free correct answers count towards mastering the topic. A first wrong answer gives the hint and one retry.
  function practise(ctx, pane) {
    const { tp } = ctx, X = TX();
    pane.innerHTML = (S.les[tkey(tp)] ? "" : `<div class="nextup" style="margin:0 0 16px;background:var(--warn-bg)"><span>${X.learnFirst}</span><a class="btn" href="#${tkey(tp)}/dysgu">${X.steps.dysgu} ${I.arrow}</a></div>`) + `<div id="sess"></div>`;
    const ordered = tp.q.map((q, i) => [q, i]).sort((a, b) => a[0].m - b[0].m || a[1] - b[1]).map((x) => x[0]);
    session(ordered, $("#sess", pane), ctx);
  }

  function session(qs, host, ctx) {
    const X = TX(), tp = ctx && ctx.tp;
    const queue = qs.map((q) => ({ q, mode: "new" })), total = qs.length, pushes = {}, helped = new Set();
    let done = 0, firstRight = 0, i = 0;
    const t0 = Date.now();
    host.innerHTML = `<div class="sbar"><div class="progress"><i style="width:0"></i></div><span class="stepn"></span></div><div id="qhost"></div><div class="sheet" id="sheet"><div class="in"></div></div>`;
    const bar = $(".progress i", host), stepn = $(".stepn", host), qhost = $("#qhost", host), sheet = $("#sheet", host);
    const requeue = (q, mode) => { pushes[q.id] = (pushes[q.id] || 0) + 1; if (pushes[q.id] <= 2) { queue.push({ q, mode }); return true; } return false; };
    const setBar = () => { bar.style.width = `${(done / total) * 100}%`; stepn.textContent = `${done}/${total}`; };
    setBar();

    function show() {
      if (i >= queue.length) return finish();
      const { q, mode } = queue[i], u = q._unit || (tp && tp.unit);
      let attempt = 0, usedHint = false, picked = null;
      qhost.style.setProperty("--uc", u ? u.colour : "var(--brand)");
      const body = q.o
        ? `<div class="opts" role="radiogroup">${shuffle(q.o.map((_, k) => k)).map((k) => `<button class="opt" role="radio" aria-checked="false" data-k="${k}">${md(L(q.o[k]))}</button>`).join("")}</div>`
        : `<div class="fields">${q.a.map((a, k) => `<div class="field"><label for="f${k}">${md(label(a[0]) || X.answer)}</label><input id="f${k}" inputmode="decimal" autocomplete="off" spellcheck="false"></div>`).join("")}</div>`;
      qhost.innerHTML = `<div class="qcard">
        <span class="marks">${q._topic ? esc(L([q._topic.cy, q._topic.en])) + " · " : ""}${t("marks", q.m)}</span>${mode === "clean" ? `<span class="prove">${X.noHintNow}</span>` : ""}
        <div class="qtext">${md(L(q.q))}</div>${q.g ? figure(q.g, u ? u.colour : "#4338ca") : ""}${body}${!q.o && q.a.some((a) => { const v = Math.abs(a[1].any ? a[1].any[0] : a[1]); return v !== 0 && (v < 1e-3 || v >= 1e5); }) ? `<p class="hintnote" style="margin:8px 0 0">${X.sfNote}</p>` : ""}
        <div class="qtools">${mode === "clean" ? "" : `<button class="btn" id="hintBtn" type="button">${I.bulb} ${X.hint}</button><span class="hintnote">${X.hintNote}</span>`}</div>
        <div id="hintHost"></div>
        <div class="checkbar"><button class="btn primary wide" id="checkBtn" disabled>${X.check}</button></div></div>`;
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
        if (q.o) ok = picked === q.k;
        else { const res = mark(q, inputs); ok = res.every(Boolean); inputs.forEach((inp, k) => { inp.classList.remove("ok", "no"); inp.classList.add(res[k] ? "ok" : "no"); if (res[k]) inp.readOnly = true; }); }
        const rec = S.q[q.id] || (S.q[q.id] = { tries: 0, correct: 0, clean: 0 });
        if (rec.clean === undefined) rec.clean = rec.correct;
        rec.tries++; rec.last = Date.now();
        checkBtn.parentElement.style.display = "none";
        if (ok) {
          rec.correct++; if (!usedHint) rec.clean++; save();
          if (q.o) opts.forEach((b) => { b.disabled = true; if (+b.dataset.k === q.k) b.classList.add("ok"); });
          inputs.forEach((x) => x.readOnly = true);
          let note = "";
          if (usedHint) helped.add(q);
          if (usedHint && mode !== "clean" && requeue(q, "clean")) note = X.hintedRight;
          else { done++; if (attempt === 0 && !usedHint && mode === "new") firstRight++; }
          setBar(); if (ctx) ctx.refreshGuide();
          return openSheet(q, true, note);
        }
        save(); attempt++; helped.add(q);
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
        openSheet(q, false);
      };
    }
    function openRetry(cb) {
      sheet.className = "sheet show warn";
      $(".in", sheet).innerHTML = `<h3>${I.bulb} ${X.retryTitle}</h3><p class="subt">${X.retrySub}</p><div class="row"><button class="btn primary" id="nextBtn">${X.retryBtn}</button></div>`;
      const nb = $("#nextBtn", sheet); nb.focus({ preventScroll: true });
      nb.onclick = () => { sheet.classList.remove("show"); cb(); };
    }
    function openSheet(q, ok, note = "") {
      const steps = solutionSteps(q).map((s) => `<p>${md(s)}</p>`).join("");
      sheet.className = `sheet show ${ok ? "good" : "bad"}`;
      $(".in", sheet).innerHTML = `<h3>${ok ? I.check + " " + X.correct : I.cross + " " + X.wrong}</h3>
        ${note ? `<p class="subt">${note}</p>` : ""}
        ${ok ? `<button class="btn plain" id="solT" type="button" style="margin:0 0 8px -12px">${X.showSol}</button><div class="sol" hidden>${steps}</div>`
             : `<p class="subt">${X.wrongSub}</p><div class="sol">${steps}</div>`}
        <div class="row"><button class="btn ${ok ? "good" : "bad"}" id="nextBtn">${ok ? X.next : X.gotIt}</button></div>`;
      math(sheet);
      const solT = $("#solT", sheet);
      if (solT) solT.onclick = () => { const s = $(".sol", sheet); s.hidden = !s.hidden; solT.textContent = s.hidden ? X.showSol : X.hideSol; };
      const nb = $("#nextBtn", sheet); nb.focus({ preventScroll: true });
      nb.onclick = () => { sheet.classList.remove("show"); i++; show(); };
    }
    function finish() {
      const acc = Math.round((firstRight / total) * 100), secs = Math.round((Date.now() - t0) / 1000);
      const mastered = tp && statusOf(tp) === "ok";
      const list = [...helped];
      host.innerHTML = `<div class="results">
        <div class="badge ${mastered ? "gold" : ""}">${mastered ? I.star : I.check}</div>
        <h2>${mastered ? X.doneMastered : X.done}</h2>
        <div class="stats"><div class="stat"><b>${acc}%</b><small>${X.firstTime}</small></div><div class="stat"><b>${list.length}</b><small>${X.needHelp}</small></div>
          <div class="stat"><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}</b><small>${X.time}</small></div></div>
        ${list.length ? `<div class="notes" style="text-align:left;margin-bottom:16px"><b style="margin-bottom:4px">${X.reviewList}</b>${list.map((q) => `<div class="note"><div>${md(L(q.q))}</div></div>`).join("")}</div>` : ""}
        <div class="row-c"><button class="btn" id="againBtn">${I.retry} ${X.again}</button></div></div>${ctx ? ctx.nextLink("ymarfer") : ""}`;
      math(host);
      $("#againBtn", host).onclick = () => route();
      if (ctx) ctx.refreshGuide();
    }
    show();
  }

  // ---------- Flashcards ----------
  function deck(ctx, host) {
    const { tp } = ctx, X = TX(), key = (k) => `${tkey(tp)}/${k}`;
    const order = tp.c.map((c, k) => k).sort((a, b) => (S.cards[key(a)] || 1) - (S.cards[key(b)] || 1));
    let pos = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function draw() {
      if (pos >= order.length) {
        host.innerHTML = `<div class="results"><div class="badge">${I.check}</div><h2>${X.deckDone}</h2><div class="row-c"><button class="btn" id="deckAgain">${I.retry} ${X.again}</button></div></div>${ctx.nextLink("cardiau")}`;
        $("#deckAgain", host).onclick = () => { pos = 0; draw(); }; ctx.refreshGuide(); return;
      }
      const k = order[pos], c = tp.c[k], b = S.cards[key(k)] || 1;
      host.innerHTML = `<div class="deck"><div class="deckhead">${t("cardOf", pos + 1, order.length)} · ${t("box", b)}</div>
        <div class="flip" id="flip" tabindex="0"><div class="inner">
          <div class="face"><small id="thinkTxt">${X.think}</small><div>${md(L([c[0], c[1]]))}</div><span class="thinkbar"><i></i></span></div>
          <div class="face back"><div>${md(L([c[2], c[3]]))}</div></div></div></div>
        <div class="row grade" hidden><button class="btn bad" id="no">${X.notYet}</button><button class="btn good" id="yes">${X.know}</button></div>
        <div class="boxes">${[1, 2, 3].map((n) => `<span>${t("box", n)}: ${tp.c.filter((_, j) => (S.cards[key(j)] || 1) === n).length}</span>`).join(" · ")}</div></div>`;
      math(host);
      const fl = $("#flip", host), grade = $(".grade", host);
      let ready = false;
      setTimeout(() => { ready = true; fl.classList.add("ready"); const tt = $("#thinkTxt", host); if (tt) tt.textContent = X.flipNow; }, reduced ? 0 : 2000);
      const flip = () => { if (!ready) { fl.classList.remove("nudge2"); void fl.offsetWidth; fl.classList.add("nudge2"); return; } fl.classList.toggle("on"); grade.hidden = false; };
      fl.onclick = flip; fl.onkeydown = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } };
      $("#no", host).onclick = () => { S.cards[key(k)] = 1; save(); pos++; draw(); };
      $("#yes", host).onclick = () => { S.cards[key(k)] = Math.min(3, (S.cards[key(k)] || 1) + 1); save(); pos++; draw(); };
    }
    draw();
  }

  // ---------- Glossary ----------
  function glossary() {
    const X = TX(), G = (S.subject === "physics" ? window.GLOSSARY_P : window.GLOSSARY) || [];
    app.innerHTML = `<div class="crumbs"><a href="#cwrs">${esc(subjName(subjObj(), S.year || 13))}</a><span class="sep">/</span><b>${X.gloss}</b></div><h1 style="font-size:2.2rem">${X.gloss}</h1><p class="muted">${X.glossSub}</p>
      <input class="search" id="q" placeholder="${X.searchWord}" autocomplete="off"><div class="gloss" id="g"></div>`;
    const draw = (f = "") => { f = f.toLowerCase(); $("#g").innerHTML = G.filter((r) => !f || r[0].toLowerCase().includes(f) || r[1].toLowerCase().includes(f)).map((r) => `<div class="term"><b>${esc(S.lang === "cy" ? r[0] : r[1])}</b><span>${esc(S.lang === "cy" ? r[1] : r[0])}</span></div>`).join(""); };
    $("#q").oninput = (e) => draw(e.target.value); draw();
  }

  // ---------- Router ----------
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    document.body.classList.remove("nav-open"); $("#burger").setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "instant" });
    const [a, b, c, d] = h.split("/");
    if (h === "" || h === "croeso") { renderTop("home"); return landing(); }
    if (h === "blwyddyn") { renderTop("choose"); return yearView(); }
    if (h === "pwnc") { if (!S.pickY && !S.year) { location.hash = "#blwyddyn"; return; } renderTop("choose"); return subjectView(); }
    if (h === "cyrsiau" && S.courses.length) { renderTop("courses"); return coursesView(); }
    if (!onboarded()) { history.replaceState(null, "", "#croeso"); renderTop("home"); return landing(); }
    if (h === "cyrsiau") { renderTop("courses"); return coursesView(); }
    if (h === "geirfa") { renderTop("gloss"); return glossary(); }
    if (a === "cwrs") {
      const tab = ["gwersi", "cwis", "cardiau", "papurau"].includes(b) ? b : "gwersi";
      renderTop(tab === "cwis" ? "quiz" : tab === "cardiau" ? "cards" : "course");
      return course(tab, c && d ? `${c}/${d}` : null);
    }
    const tp = a && b && findTopic(a, b);
    if (tp && tp.unit.subj !== S.subject) { const c0 = S.courses.find((x) => x.s === tp.unit.subj); S.subject = tp.unit.subj; if (c0) S.year = c0.y; else { S.year = S.year || 13; S.courses.push({ s: S.subject, y: S.year }); } save(); }
    if (tp) { renderTop("course"); return topicView(tp, STEPS.includes(c) ? c : (nextStepFor(tp) || "ymarfer")); }
    renderTop("course"); course("gwersi");
  }

  $("#lang").onclick = () => { S.lang = S.lang === "cy" ? "en" : "cy"; save(); route(); };
  $("#burger").onclick = () => { const o = !document.body.classList.contains("nav-open"); document.body.classList.toggle("nav-open", o); $("#burger").setAttribute("aria-expanded", o); };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.body.classList.remove("nav-open");
    if (e.key !== "Enter") return;
    const nb = document.querySelector(".sheet.show #nextBtn");
    if (nb && document.activeElement !== nb) { e.preventDefault(); nb.click(); return; }
    const cb = document.getElementById("checkBtn"), ae = document.activeElement;
    if (cb && !cb.disabled && cb.offsetParent && ae && ae.tagName === "INPUT") { e.preventDefault(); cb.click(); }
  });
  addEventListener("hashchange", route);
  route();
}
