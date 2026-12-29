{
  "use strict";

  // ---------- Icons ----------
  const svg = (p) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const I = {
    book: svg(`<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/>`), pen: svg(`<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>`), chart: svg(`<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>`), flask: svg(`<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>`),
    check: svg(`<path d="m5 12.5 4.5 4.5L19 7.5"/>`), cross: svg(`<path d="M6 6l12 12M18 6 6 18"/>`),
    list: svg(`<path d="M4 6h16M4 12h16M4 18h10"/>`), cards: svg(`<rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 4h11a2 2 0 0 1 2 2v11"/>`), left: svg(`<path d="M15 5l-7 7 7 7"/>`), right: svg(`<path d="M9 5l7 7-7 7"/>`), arrow: svg(`<path d="M5 12h14M13 6l6 6-6 6"/>`),
    bulb: svg(`<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>`),
    search: svg(`<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>`), retry: svg(`<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>`),
    star: svg(`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`), expand: svg(`<path d="m7 9 5 5 5-5"/>`)
  };

  // ---------- Text ----------
  const T = {
    cy: {
      footer: "Fersiwn prawf. Cwestiynau gwreiddiol yn arddull CBAC. Nid yw'n gysylltiedig â CBAC.",
      nav: { home: "Hafan", courses: "Fy nghyrsiau", course: "Fy nghwrs", progress: "Cynnydd", quiz: "Cwis", cards: "Cardiau fflach", gloss: "Geirfa", choose: "Dewis cwrs" },
      myCourses: "Fy nghyrsiau", myCoursesSub: "Mae dy gynnydd ym mhob cwrs yn cael ei gadw.", addCourse: "Ychwanegu cwrs", open: "Agor", remove: "Tynnu",
      sure: "Tynnu'r cwrs hwn? Bydd dy gynnydd yn cael ei gadw os wyt ti'n ei ychwanegu eto.", cancel: "Canslo", active: "Cwrs presennol",
      part: (i, n) => `Rhan ${i} o ${n}`, parts: "Rhannau'r wers", prev: "Yn ôl", replay: "Chwarae eto", revisit: "Ail-wneud rhan", keyTerms: "Geiriau allweddol", symbols: "Beth mae'r symbolau'n ei olygu", symH: ["Symbol", "Ystyr", "Uned"],
      eyebrow: "Ar gyfer CBAC · Cymraeg yn gyntaf",
      landTitle: R`Adolygu <em>clyfar</em> ar gyfer dy arholiadau CBAC.`,
      landSub: "Gwersi byr sy'n esbonio'r cyfan, cwestiynau arddull arholiad gydag atebion wedi'u gweithio, a chynllun clir ar gyfer pob pwnc.",
      start: "Dechrau arni", cont: (c) => `Parhau â ${c}`, change: "Newid cwrs",
      howTitle: "Sut mae'n gweithio", howSub: "Mae pob pwnc yn dilyn yr un tri cham, felly rwyt ti bob amser yn gwybod beth i'w wneud nesaf.",
      how: [["Dysgu", "Gwersi byr, un syniad ar y tro, gydag enghreifftiau wedi'u datrys, graffiau a gwiriadau cyflym wrth fynd."], ["Ymarfer", "Cwestiynau arddull arholiad o'r hawdd i'r anodd, wedi'u marcio'n syth, gyda datrysiad llawn bob tro."], ["Gweld dy gynnydd", "Gweld pa bynciau sy'n gryf a pha rai sydd angen gwaith, o bob ateb rwyt ti'n ei roi."]],
      privacy: "Preifatrwydd", leftOff: "Parhau o'r lle gadewaist ti", 
      privTitle: "Preifatrwydd", privBody: [["Dim cyfrif", "Does dim angen cyfrif, e-bost na chyfrinair i ddefnyddio BRIG."], ["Ar dy ddyfais di", "Mae dy gynnydd a dy gyrsiau yn cael eu cadw yn dy borwr ar y ddyfais hon yn unig. Dydyn ni byth yn eu derbyn nac yn eu gweld."], ["Dim cwcis", "Does dim cwcis, dim hysbysebion a dim proffiliau. Dydyn ni ddim yn dy ddilyn di i wefannau eraill."], ["Cyfrif ymwelwyr", "Rydyn ni'n defnyddio GoatCounter i gyfrif faint o ymweliadau sydd â phob tudalen. Dydy e ddim yn defnyddio cwcis nac yn cadw dim sy'n dy adnabod di. Dim ond cyfansymiau rydyn ni'n eu gweld, fel nifer yr ymweliadau, y math o borwr a'r wlad."], ["Gwasanaethau eraill", "Mae'r wefan yn cael ei chynnal ar GitHub Pages, ac mae'r fformiwlâu mathemateg yn cael eu dangos gan lyfrgell o cdnjs (Cloudflare), ac mae'r cyfrif ymwelwyr yn dod o GoatCounter. Fel unrhyw wefan, mae'r gwasanaethau hyn yn gweld cyfeiriad IP dy ddyfais er mwyn anfon y dudalen atat ti."], ["Dileu popeth", "I ddileu dy gynnydd, defnyddia \"Ailosod fy nghynnydd\" ar y dudalen Cynnydd, neu clira ddata'r porwr ar gyfer y wefan hon."]],
      subjTitle: "Beth gelli di ei adolygu nawr", subjSub: "Pynciau TGAU a Safon Uwch CBAC. Mae mwy ar y ffordd.", hhNote: "Am ddim, heb gyfrif: mae dy gynnydd yn aros ar y ddyfais hon.", builtBy: "Wedi'i greu gan ddisgybl Safon Uwch CBAC Cymraeg ei iaith",
      landTitle2: "Cyrraedd y brig.", landSub2: "Gwersi, cwestiynau a ffug-arholiadau ar gyfer TGAU a Safon Uwch CBAC, i gyd yn Gymraeg.",
      mk: { phys: "Ffiseg · Gwers", physT: "Graffiau mudiant", maths: "Mathemateg · Ymarfer", fb: "Cywir. Graddiant y graff $v$–$t$ yw'r cyflymiad.", prog: "Cryf", progT: "Cinemateg", weak: "I weithio arno", weakT: "Moment" },
      tabsHome: ["Ffiseg", "Mathemateg", "Mwy i ddod"],
      mockTag: "Gwers · Hafaliadau cwadratig", mockQ: "Mae gan x² − 5x + 6 = 0 ddau wreiddyn. Beth ydyn nhw?", mockOpts: ["x = 2 a x = 3", "x = −2 a x = −3", "x = 1 a x = 6"], mockQTag: "Ymarfer · 2 farc",
      back: "Yn ôl", step: (i) => `Cam ${i} o 2`, whichYear: "Ym mha flwyddyn wyt ti?", whichSubject: "Pa bwnc wyt ti eisiau ei adolygu?", changeYear: "Newid blwyddyn",
      soon: "Yn fuan", noneYet: "Does dim pynciau ar gael ar gyfer y flwyddyn hon eto.",
      sfNote: "Ffurf safonol: teipiwch 3.2e-4 neu 3.2×10^-4.",
      banner: "Fersiwn prawf: TGAU a Safon Uwch CBAC.",
      learnSub: "Pob pwnc yn y cwrs, uned wrth uned. Dewiswch bwnc i ddysgu ac yna ymarfer.", pathLearn: "Dysgu", pathLearnSub: "Deall cysyniadau, hafaliadau ac egwyddorion ffisegol.", pathLearnSubM: "Deall dulliau, profion ac enghreifftiau wedi'u datrys gam wrth gam.", pathLearnSubS: "Deall syniadau, prosesau ac arbrofion gam wrth gam.", pathLearnSubC: "Deall syniadau, algorithmau a chod gam wrth gam.", pathLearnSubY: "Deall dulliau, astudiaethau a damcaniaethau, a sut i'w gwerthuso.", pathLearnSubE: "Deall modelau, diagramau a pholisïau, a sut i ddadansoddi a gwerthuso.", pathPrac: "Banc cwestiynau", pathPracSub: "Cwestiynau arddull arholiad ar bob pwnc, gan gynnwys data a diagramau.", pathProg: "Fy nghynnydd", pathProgSub: "Gweld eich dealltwriaeth, perfformiad fesul pwnc a meysydd i'w gwella.", pathExp: "Ffiseg ymarferol", pathExpSub: "Senarios arbrofol: cyfarpar, data, ansicrwydd a gwerthuso.", pathNext: (t) => `Nesaf: ${t}`, pathBank: (n) => `${n} cwestiwn yn y banc`, pathDone: (p) => `${p}% o'r cwrs wedi'i gwblhau`,
      pracTitle: "Ffiseg ymarferol", pracSub: "Senarios arbrofol yn arddull ymarferion penodol CBAC: darllenwch y dull a'r data, yna atebwch gwestiynau ar ddadansoddi, ansicrwydd a gwerthuso.", pracAim: "Nod", pracApp: "Cyfarpar", pracMethod: "Dull", pracData: "Canlyniadau", pracStart: "Dadansoddi'r canlyniadau", pracQs: (n) => `${n} cwestiwn`, pracDone: "Wedi'i gwblhau", pracBack: "Pob arbrawf", pracNote: "Dyma senarios gwreiddiol, nid papurau CBAC. Nid yw'r rhestr yn cwmpasu pob ymarferiad penodol eto.",
      bankKind: "Math o gwestiwn", wPh: "Ysgrifennwch eich ateb mewn brawddegau llawn…", wNote: "Ateb ysgrifenedig: byddwch chi'n ei farcio eich hun yn erbyn y cynllun marcio.", msH: "Cynllun marcio", msSub: (n) => `Ticiwch bob pwynt sydd yn eich ateb chi. Mae angen ${n} i gael marciau llawn.`, msDone: "Marcio fy ateb", msScore: (n, t) => `Rydych chi wedi cynnwys ${n} o ${t} pwynt.`, msMark: (a, b) => `Eich marc: ${a}/${b}.`, model: "Ateb enghreifftiol",
      courseName: "Mathemateg", wjec: "CBAC", tabs: { gwersi: "Gwersi", banc: "Banc cwestiynau", ymarferol: "Ffiseg ymarferol", cwis: "Cwis", cardiau: "Cardiau fflach", papurau: "Papurau ymarfer" },
      bankTitle: "Banc cwestiynau", bankSub: (n) => `${n} cwestiwn mewn arddull arholiad. Dim awgrymiadau: rho gynnig arni, yna gwirio'r cynllun marcio. Mae'r rhifau'n newid bob tro.`, bankCorrect: "yn gywir",
      bankUnit: "Uned", bankTopic: "Pwnc", bankDiff: "Lefel", bankStatus: "Statws", bankAllUnits: "Pob uned", bankAllTopics: "Pob pwnc",
      bankSt: { all: "Pob un", new: "Heb eu gwneud", wrong: "I'w hailwneud", ok: "Cywir" }, hcPick: "Dewis dy gwrs", hcPickTag: "Dechrau yma", hcPickSub: "Clicia ar gwrs i ddechrau. Gelli di ychwanegu neu newid cyrsiau unrhyw bryd.", hcStart: "Dechrau", hcMineTag: "Parhau", hcMineSub: "Dewis cwrs i barhau o ble gadewaist ti.", bankHint: "Mae popeth wedi'i ddewis i ddechrau. Clicia i dynnu rhywbeth allan.", bankReset: "Dangos popeth eto", bankRandom: "10 ar hap", bankStart: "Dechrau", bankCount: (n) => `${n} cwestiwn`,
      bankNone: "Dim cwestiynau'n cyfateb i'r hidlwyr hyn.", bankMore: (n) => `Dangos mwy (${n} ar ôl)`, bankBack: "Yn ôl i'r banc", bankScore: "Sgôr",
      overall: "Cynnydd cyffredinol", searchPh: "Chwilio am bwnc", expandAll: "Agor y cyfan", collapseAll: "Cau'r cyfan", contBtn: "Parhau", nextFor: "Nesaf:",
      topics: "pwnc", topicN: (n) => `Pwnc ${n}`, mastered: "Wedi'i feistroli", inprog: "Ar y gweill", notStarted: "Heb ddechrau",
      steps: { dysgu: "Dysgu", ymarfer: "Ymarfer", cardiau: "Cardiau fflach", crynodeb: "Crynodeb" },
      pIntroT: "Ymarfer dan arweiniad", pIntro: "Chwe chwestiwn i roi'r hyn rydych newydd ei ddysgu ar waith, o'r hawsaf i'r anoddaf. Mae awgrym ar gael os ydych yn sownd, a datrysiad wedi'i weithio ar ôl pob ateb.",
      moreTitle: "Eisiau mwy?", moreSub: "Mae'r ddau wedi'u hidlo i'r pwnc hwn yn barod.", moreBank: (n) => `${n} cwestiwn arddull arholiad`, moreCards: (n) => `${n} cerdyn i'w cofio`,
      fcSub: "Diffiniadau, deddfau, hafaliadau ac unedau. Mae'r cardiau rydych yn eu gwybod yn dod yn ôl yn llai aml.", fcPathSub: "Diffiniadau, deddfau a hafaliadau i'w cofio, gydag ailadrodd bylchog.", fcPathMeta: (n, d) => d ? `${n} cerdyn · ${d} i'w hadolygu heddiw` : `${n} cerdyn`, fcLinkSub: (a, b) => `${a}/${b} yn gwybod`,
      fcSt: { new: "Newydd", no: "Ddim yn gwybod", close: "Bron", know: "Gwybod" }, fcStatus: "Statws", fcTotal: "cerdyn", fcDueN: "i'w hadolygu heddiw", fcKnownN: "yn gwybod",
      fcCount: (n) => `${n} cerdyn yn cyfateb`, fcStart: (n) => `Dechrau (${n})`, fcAllBtn: "Pob un", fcNone: "Dim cardiau'n cyfateb i'r hidlwyr hyn.", fcHint: "Mae pob statws ymlaen: cliciwch un i'w dynnu allan.",
      fcFlip: "Tapiwch i droi'r cerdyn", fcQ: "Sut aeth hi?", fcNo: "Ddim yn gwybod", fcClose: "Bron", fcKnow: "Gwybod", fcOf: (i, n) => `Cerdyn ${i} o ${n}`, fcDone: "Sesiwn wedi'i gorffen", fcBack: "Yn ôl i'r cardiau", fcAgain: "Sesiwn arall",
      fcRes: (a, b, c) => `${a} yn gwybod · ${b} bron · ${c} ddim eto`, fcNoNote: "Bydd y cardiau na wyddoch yn dod yn ôl ar ddiwedd y sesiwn.", fcUnitAll: "Adolygu'r uned i gyd", prReset: "Ailosod fy nghynnydd", prResetSure: "Cliciwch eto i ddileu popeth", prResetDone: "Mae dy gynnydd wedi'i ddileu", hcLvQ: "Wyt ti'n astudio TGAU neu Safon Uwch?", lvG: "TGAU", lvA: "Safon Uwch", lvGsub: "Blynyddoedd 10 ac 11", lvAsub: "Blynyddoedd 12 a 13", prResetSub: "Mae hyn yn dileu pob ateb, gwers, cerdyn fflach a ffug-arholiad sydd wedi'u cadw ar y ddyfais hon. Ni ellir ei ddadwneud.",
      stepDesc: { dysgu: (n) => n > 1 ? `${n} nodyn` : "Un nodyn", ymarfer: (a, b) => `${a}/${b} wedi'u meistroli`, cardiau: (a, b) => `${a}/${b} cerdyn yn hyderus`, crynodeb: () => "Y pethau i'w cofio" },
      inTopic: "Yn y pwnc hwn", prevT: "Blaenorol", nextT: "Nesaf",
      sec: { stats: "Ystadegaeth", mech: "Mecaneg", de: "Hafaliadau differol", opt: "Opsiynau: dewis un", gnum: "Rhif", gfin: "Cyllid personol", ginfo: "Gwybodaeth a graffiau", galg: "Algebra", ggeo: "Geometreg", gprob: "Tebygolrwydd", gmeas: "Mesurau", gstat: "Ystadegaeth" },
      note: (i, n) => `Nodyn ${i} o ${n}`, secEx: "Enghraifft wedi'i gweithio", secCheck: "Gwiriad cyflym", secConcept: "Deall y cysyniad", secRel: "Y berthynas fathemategol", secKey: "Syniad allweddol", solution: "Datrysiad", showAll: "Dangos y cyfan", finishLesson: "Gorffen y wers", answerChecks: "Atebwch y gwiriad cyflym i barhau",
      lessonOf: (i, n) => `Cam ${i} o ${n}`, keepGoing: "Parhau", nextStep: "Dangos y cam nesaf", worked: "Enghraifft wedi'i datrys", quick: "Gwiriad cyflym",
      tryAgain: "Ddim cweit. Rho gynnig arall arni.", right: "Cywir.", lessonDone: "Gwers wedi'i chwblhau", lessonDoneSub: "Nawr rho gynnig ar y cwestiynau ymarfer tra mae'n ffres.",
      restart: "Dechrau'r wers eto", nextUp: "Y cam nesaf",
      learnFirst: "Heb wneud y wers eto? Mae'n werth ei gwneud gyntaf.", qCount: (n) => `${n} cwestiwn, o'r hawsaf i'r anoddaf`,
      prTitle: "Fy nghynnydd", prSub: "Dy gryfderau a beth i weithio arno, o bob cwestiwn rwyt ti wedi'i ateb.", prOverall: "Cwrs wedi'i gwblhau", prAcc: "Cywirdeb", prAnswered: "Cwestiynau wedi'u hateb",
      prStrong: "Cryfderau", prWeak: "Angen gwaith", prNone: "Atebwch ychydig o gwestiynau i weld hyn.", prTopic: "Pwnc", prLearn: "Dysgu", prPractice: "Ymarfer", prBank: "Banc", prGo: "Ymarfer",
      prLevel: { strong: "Cryf", ok: "Iawn", weak: "Angen gwaith", none: "Heb ddechrau" }, bankLink: "Cwestiynau yn y banc", bankLinkSub: (n, a) => `${n} cwestiwn${a != null ? ` · ${a}% yn gywir` : ""}`,
      unitWord: "Uned", unitWrong: "Mae'r rhif yn gywir, ond mae'r uned yn anghywir.", examWrong: "Dyma'r cynllun marcio.",
      qWord: "Cwestiwn", ofDone: (d, n) => `${d} o ${n} wedi'u cwblhau`, worked: "Datrysiad wedi'i weithio", hintH: "Awgrym", tryAgain: "Rho gynnig arall",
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
      nav: { home: "Home", courses: "My courses", course: "My course", progress: "Progress", quiz: "Quiz", cards: "Flashcards", gloss: "Glossary", choose: "Choose a course" },
      myCourses: "My courses", myCoursesSub: "Your progress in every course is saved.", addCourse: "Add a course", open: "Open", remove: "Remove",
      sure: "Remove this course? Your progress is kept if you add it again.", cancel: "Cancel", active: "Current course",
      part: (i, n) => `Part ${i} of ${n}`, parts: "Lesson parts", prev: "Back", replay: "Replay", revisit: "Redo a part", keyTerms: "Key words", symbols: "What the symbols mean", symH: ["Symbol", "Meaning", "Unit"],
      eyebrow: "Built for WJEC · Welsh first",
      landTitle: R`<em>Smarter</em> revision for your WJEC exams.`,
      landSub: "Short lessons that explain everything, exam-style questions with worked answers, and a clear plan for every topic.",
      start: "Get started", cont: (c) => `Continue ${c}`, change: "Change course",
      howTitle: "How it works", howSub: "Every topic follows the same three steps, so you always know what to do next.",
      how: [["Learn", "Short lessons, one idea at a time, with worked examples, graphs and quick checks as you go."], ["Practise", "Exam-style questions from easy to hard, marked instantly, with a full worked solution every time."], ["Track progress", "See which topics are strong and which need work, worked out from every answer you give."]],
      privacy: "Privacy", leftOff: "Continue where you left off", 
      privTitle: "Privacy", privBody: [["No account", "You don't need an account, email or password to use BRIG."], ["On your device", "Your progress and courses are saved in your browser on this device only. We never receive or see them."], ["No cookies", "There are no cookies, no adverts and no profiles. We don't follow you to other websites."], ["Visitor counts", "We use GoatCounter to count how many visits each page gets. It uses no cookies and stores nothing that identifies you. We only see totals, such as the number of visits, the type of browser and the country."], ["Other services", "The site is hosted on GitHub Pages, and maths formulas are displayed by a library from cdnjs (Cloudflare), and visitor counts come from GoatCounter. Like any website, these services see your device's IP address in order to send you the page."], ["Delete everything", "To delete your progress, use \"Reset my progress\" on the Progress page, or clear your browser's data for this site."]],
      subjTitle: "What you can revise now", subjSub: "WJEC GCSE and A level subjects. More are on the way.", hhNote: "Free, with no account: your progress stays on this device.", builtBy: "Built by a Welsh-speaking WJEC A level student",
      landTitle2: "Reach the top.", landSub2: "Lessons, questions and mock papers for WJEC GCSE and A level, in Welsh and English.",
      mk: { phys: "Physics · Lesson", physT: "Motion graphs", maths: "Maths · Practise", fb: "Correct. The gradient of the $v$–$t$ graph is the acceleration.", prog: "Strong", progT: "Kinematics", weak: "Work on", weakT: "Moments" },
      tabsHome: ["Physics", "Maths", "More coming"],
      mockTag: "Lesson · Quadratic equations", mockQ: "x² − 5x + 6 = 0 has two roots. What are they?", mockOpts: ["x = 2 and x = 3", "x = −2 and x = −3", "x = 1 and x = 6"], mockQTag: "Practise · 2 marks",
      back: "Back", step: (i) => `Step ${i} of 2`, whichYear: "What year are you in?", whichSubject: "Which subject do you want to revise?", changeYear: "Change year",
      soon: "Coming soon", noneYet: "There are no subjects for this year yet.",
      sfNote: "Standard form: type 3.2e-4 or 3.2×10^-4.",
      banner: "Test version: WJEC GCSE and A level.",
      learnSub: "Every topic in the course, unit by unit. Pick a topic to learn it, then practise it.", pathLearn: "Learn", pathLearnSub: "Understand concepts, equations and physical principles.", pathLearnSubM: "Understand methods, proofs and worked examples step by step.", pathLearnSubS: "Understand ideas, processes and experiments step by step.", pathLearnSubC: "Understand ideas, algorithms and code step by step.", pathLearnSubY: "Understand approaches, studies and theories, and how to evaluate them.", pathLearnSubE: "Understand models, diagrams and policies, and how to analyse and evaluate.", pathPrac: "Question bank", pathPracSub: "Exam-style questions on every topic, including data and diagrams.", pathProg: "My progress", pathProgSub: "See your understanding, topic performance and areas to improve.", pathExp: "Practical physics", pathExpSub: "Experimental scenarios: apparatus, data, uncertainties and evaluation.", pathNext: (t) => `Next: ${t}`, pathBank: (n) => `${n} questions in the bank`, pathDone: (p) => `${p}% of the course complete`,
      pracTitle: "Practical physics", pracSub: "Experimental scenarios in the style of WJEC specified practicals: read the method and the data, then answer questions on analysis, uncertainties and evaluation.", pracAim: "Aim", pracApp: "Apparatus", pracMethod: "Method", pracData: "Results", pracStart: "Analyse the results", pracQs: (n) => `${n} questions`, pracDone: "Completed", pracBack: "All experiments", pracNote: "These are original scenarios, not WJEC papers. The list does not yet cover every specified practical.",
      bankKind: "Question type", wPh: "Write your answer in full sentences…", wNote: "Written answer: you will mark it yourself against the mark scheme.", msH: "Mark scheme", msSub: (n) => `Tick each point that is in your answer. You need ${n} for full marks.`, msDone: "Mark my answer", msScore: (n, t) => `You included ${n} of ${t} points.`, msMark: (a, b) => `Your mark: ${a}/${b}.`, model: "Model answer",
      courseName: "Mathematics", wjec: "WJEC", tabs: { gwersi: "Lessons", banc: "Question bank", ymarferol: "Practical physics", cwis: "Quiz", cardiau: "Flashcards", papurau: "Practice papers" },
      bankTitle: "Question bank", bankSub: (n) => `${n} exam-style questions. No hints: have a go, then check the mark scheme. The numbers change every time.`, bankCorrect: "correct",
      bankUnit: "Unit", bankTopic: "Topic", bankDiff: "Level", bankStatus: "Status", bankAllUnits: "All units", bankAllTopics: "All topics",
      bankSt: { all: "All", new: "Not tried", wrong: "To redo", ok: "Correct" }, hcPick: "Choose your course", hcPickTag: "Start here", hcPickSub: "Click a course to begin. You can add or change courses at any time.", hcStart: "Start", hcMineTag: "Carry on", hcMineSub: "Pick a course to carry on where you left off.", bankHint: "Everything is selected to start with. Click to take something out.", bankReset: "Show everything again", bankRandom: "Random 10", bankStart: "Start", bankCount: (n) => `${n} question${n === 1 ? "" : "s"}`,
      bankNone: "No questions match these filters.", bankMore: (n) => `Show more (${n} left)`, bankBack: "Back to the bank", bankScore: "Score",
      overall: "Overall progress", searchPh: "Search topics", expandAll: "Expand all", collapseAll: "Collapse all", contBtn: "Continue", nextFor: "Next:",
      topics: "topics", topicN: (n) => `Topic ${n}`, mastered: "Mastered", inprog: "In progress", notStarted: "Not started",
      steps: { dysgu: "Learn", ymarfer: "Practise", cardiau: "Flashcards", crynodeb: "Summary" },
      pIntroT: "Guided practice", pIntro: "Six questions to put what you've just learned to work, easiest first. A hint is there if you get stuck, and a worked solution after every answer.",
      moreTitle: "Want more?", moreSub: "Both are already filtered to this topic.", moreBank: (n) => `${n} exam-style questions`, moreCards: (n) => `${n} cards to learn`,
      fcSub: "Definitions, laws, equations and units. Cards you know come back less often.", fcPathSub: "Definitions, laws and equations to memorise, with spaced repetition.", fcPathMeta: (n, d) => d ? `${n} cards · ${d} due today` : `${n} cards`, fcLinkSub: (a, b) => `${a}/${b} known`,
      fcSt: { new: "New", no: "Don't know", close: "Nearly", know: "Know" }, fcStatus: "Status", fcTotal: "cards", fcDueN: "due today", fcKnownN: "known",
      fcCount: (n) => `${n} matching cards`, fcStart: (n) => `Start (${n})`, fcAllBtn: "All of them", fcNone: "No cards match these filters.", fcHint: "Every status is on: click one to take it out.",
      fcFlip: "Tap to flip the card", fcQ: "How did it go?", fcNo: "Don't know", fcClose: "Nearly", fcKnow: "Know", fcOf: (i, n) => `Card ${i} of ${n}`, fcDone: "Session finished", fcBack: "Back to the cards", fcAgain: "Another session",
      fcRes: (a, b, c) => `${a} known · ${b} nearly · ${c} not yet`, fcNoNote: "Cards you don't know come back at the end of the session.", fcUnitAll: "Review the whole unit", prReset: "Reset my progress", prResetSure: "Click again to delete everything", prResetDone: "Your progress has been deleted", hcLvQ: "Are you taking GCSE or A level?", lvG: "GCSE", lvA: "A level", lvGsub: "Years 10 and 11", lvAsub: "Years 12 and 13", prResetSub: "This deletes every answer, lesson, flashcard and mock saved on this device. It can't be undone.",
      stepDesc: { dysgu: (n) => n > 1 ? `${n} notes` : "One note", ymarfer: (a, b) => `${a}/${b} mastered`, cardiau: (a, b) => `${a}/${b} cards confident`, crynodeb: () => "The things to remember" },
      inTopic: "In this topic", prevT: "Previous", nextT: "Next",
      sec: { stats: "Statistics", mech: "Mechanics", de: "Differential equations", opt: "Options: choose one", gnum: "Number", gfin: "Personal finance", ginfo: "Information and graphs", galg: "Algebra", ggeo: "Geometry", gprob: "Probability", gmeas: "Measures", gstat: "Statistics" },
      note: (i, n) => `Note ${i} of ${n}`, secEx: "Worked example", secCheck: "Quick check", secConcept: "Understanding the concept", secRel: "The mathematical relationship", secKey: "Key idea", solution: "Solution", showAll: "Show all", finishLesson: "Finish lesson", answerChecks: "Answer the quick check to continue",
      lessonOf: (i, n) => `Step ${i} of ${n}`, keepGoing: "Continue", nextStep: "Show the next step", worked: "Worked example", quick: "Quick check",
      tryAgain: "Not quite. Have another go.", right: "Correct.", lessonDone: "Lesson complete", lessonDoneSub: "Now try the practice questions while it's fresh.",
      restart: "Restart the lesson", nextUp: "Next step",
      learnFirst: "Haven't done the lesson yet? It's worth doing first.", qCount: (n) => `${n} questions, easiest first`,
      prTitle: "My progress", prSub: "Your strengths and what to work on, from every question you've answered.", prOverall: "Course complete", prAcc: "Accuracy", prAnswered: "Questions answered",
      prStrong: "Strengths", prWeak: "Needs work", prNone: "Answer a few questions to see this.", prTopic: "Topic", prLearn: "Learn", prPractice: "Practise", prBank: "Bank", prGo: "Practise",
      prLevel: { strong: "Strong", ok: "OK", weak: "Needs work", none: "Not started" }, bankLink: "Questions in the bank", bankLinkSub: (n, a) => `${n} questions${a != null ? ` · ${a}% correct` : ""}`,
      unitWord: "Unit", unitWrong: "The number is right, but the unit is wrong.", examWrong: "Here's the mark scheme.",
      qWord: "Question", ofDone: (d, n) => `${d} of ${n} complete`, worked: "Worked solution", hintH: "Hint", tryAgain: "Try again",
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
    { id: 12, cy: ["Blwyddyn 12", "UG · Uwch Gyfrannol", "Safon UG"], en: ["Year 12", "AS level", "Advanced Subsidiary"] },
    { id: 13, cy: ["Blwyddyn 13", "U2 · Safon Uwch", "Safon Uwch llawn"], en: ["Year 13", "A level", "Full A level"] }
  ];
  const SUBJECTS = [
    { id: "maths", cy: ["Mathemateg", "Mathemateg a Rhifedd"], en: ["Mathematics", "Mathematics and Numeracy"], m: "∑", c: "#2c5d8f", live: [10, 11, 12, 13] },
    { id: "fmaths", cy: ["Mathemateg Bellach", "Mathemateg – Rhifedd"], en: ["Further Mathematics", "Mathematics – Numeracy"], m: "∫", c: "#6a4c93", live: [12, 13] },
    { id: "addmaths", cy: ["Mathemateg Ychwanegol", "Mathemateg Ychwanegol Lefel 2"], en: ["Additional Mathematics", "Level 2 Additional Mathematics"], m: "+", c: "#7a4a1f", live: [10, 11] },
    { id: "physics", cy: ["Ffiseg", "Ffiseg"], en: ["Physics", "Physics"], m: "Ff", c: "#18737a", live: [10, 11, 12, 13] },
    { id: "biology", cy: ["Bioleg", "Bioleg"], en: ["Biology", "Biology"], m: "Bi", c: "#2f7d5b", live: [10, 11, 12, 13] },
    { id: "chemistry", cy: ["Cemeg", "Cemeg"], en: ["Chemistry", "Chemistry"], m: "Ce", c: "#8a3b6e", live: [10, 11, 12, 13] },
    { id: "sciphys", cy: ["Y Gwyddorau (Dwyradd): Ffiseg", "Y Gwyddorau (Dwyradd): Ffiseg"], en: ["The Sciences (Double Award): Physics", "The Sciences (Double Award): Physics"], m: "Gw", c: "#3d7a3a", live: [10, 11] },
    { id: "scibio", cy: ["Y Gwyddorau (Dwyradd): Bioleg", "Y Gwyddorau (Dwyradd): Bioleg"], en: ["The Sciences (Double Award): Biology", "The Sciences (Double Award): Biology"], m: "Gw", c: "#4d7c2a", live: [10, 11] },
    { id: "scichem", cy: ["Y Gwyddorau (Dwyradd): Cemeg", "Y Gwyddorau (Dwyradd): Cemeg"], en: ["The Sciences (Double Award): Chemistry", "The Sciences (Double Award): Chemistry"], m: "Gw", c: "#8a6212", live: [10, 11] },
    { id: "dt", cy: ["Dylunio a Thechnoleg", "Dylunio a Thechnoleg"], en: ["Design and Technology", "Design and Technology"], m: "DT", c: "#a8552a" },
    { id: "cs", cy: ["Cyfrifiadureg", "Cyfrifiadureg"], en: ["Computer Science", "Computer Science"], m: "</>", c: "#3c4a55", live: [10, 11, 12, 13] },
    { id: "psych", cy: ["Seicoleg", "Seicoleg"], en: ["Psychology", "Psychology"], m: "Ψ", c: "#7a3b5e", live: [12, 13] },
    { id: "econ", cy: ["Economeg", "Economeg"], en: ["Economics", "Economics"], m: "£", c: "#2e6b5a", live: [12, 13] },
    { id: "cym", cy: ["Cymraeg", "Cymraeg Iaith"], en: ["Welsh", "Welsh Language"], m: "Cy", c: "#a3302f" },
    { id: "eng", cy: ["Saesneg Llenyddiaeth", "Saesneg Iaith"], en: ["English Literature", "English Language"], m: "En", c: "#be185d" },
    { id: "hist", cy: ["Hanes", "Hanes"], en: ["History", "History"], m: "Ha", c: "#92400e" },
    { id: "geog", cy: ["Daearyddiaeth", "Daearyddiaeth"], en: ["Geography", "Geography"], m: "Da", c: "#047857" },
    { id: "bus", cy: ["Astudiaethau Busnes", "Busnes"], en: ["Business", "Business"], m: "£", c: "#a16207" }
  ];

  // ---------- State ----------
  const KEY = "wjecmaths.v2";
  const S = Object.assign({ lang: "cy", q: {}, cards: {}, les: {}, sum: {}, bank: {} }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
  ["les", "q", "cards", "sum", "bank"].forEach((k) => { if (!S[k]) S[k] = {}; });
  if (!Array.isArray(S.courses)) S.courses = S.year && S.subject ? [{ s: S.subject, y: S.year }] : [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const TX = () => T[S.lang];
  const t = (k, ...a) => { const v = TX()[k]; return typeof v === "function" ? v(...a) : v; };
  function L(p) { return Array.isArray(p) ? p[S.lang === "cy" ? 0 : 1] : p; }
  const label = (s) => { const p = String(s).split("|"); return p.length > 1 ? L(p) : s; };
  const subjName = (s, y) => (S.lang === "cy" ? s.cy : s.en)[y >= 12 ? 0 : 1];
  const yearOf = () => YEARS.find((y) => y.id === S.year);
  const subjObj = () => SUBJECTS.find((x) => x.id === S.subject) || SUBJECTS[0];
  const onboarded = () => S.year >= 10 && SUBJECTS.some((x) => x.id === S.subject && x.live && x.live.includes(S.year));

  const ALL_UNITS = window.UNITS || [], LESSONS = window.LESSONS || {}, GRAPHS = window.GRAPHS || {};
  ALL_UNITS.forEach((u) => u.topics.forEach((t) => { if (!t.c) t.c = []; })); // maths and Further Maths have no flashcards
  // One calm palette for unit accents, in unit order within each subject.
  { const UPAL = ["#13694d", "#2c5d8f", "#6a4c93", "#a8552a", "#18737a", "#8a6212"], seen = {}; ALL_UNITS.forEach((u) => { const k = u.subj || "maths"; seen[k] = (seen[k] || 0); u.colour = UPAL[seen[k]++ % UPAL.length]; }); }
  const ALL_TOPICS = [];
  ALL_UNITS.forEach((u) => { if (!u.subj) { u.subj = "maths"; if (u.id === "u1" || u.id === "u2") u.as = true; } u.topics.forEach((tp) => ALL_TOPICS.push(Object.assign(tp, { unit: u }))); });
  // GCSE units (gcse: true) show in Years 10 and 11; A level units in Years 12 and 13 (AS units only in Year 12).
  // A subject only shows as live for GCSE years once GCSE units for it have loaded (and likewise for A level).
  SUBJECTS.forEach((sj) => { if (sj.live) sj.live = sj.live.filter((y) => ALL_UNITS.some((u) => u.subj === sj.id && (y < 12 ? !!u.gcse : !u.gcse))); });
  const unitsFor = (subj, year) => ALL_UNITS.filter((u) => u.subj === subj && (year < 12 ? !!u.gcse : !u.gcse && (year === 13 || u.as)));
  const units = () => unitsFor(S.subject, S.year);
  const topics = () => ALL_TOPICS.filter((tp) => units().includes(tp.unit));
  const findTopic = (uid, tid) => ALL_TOPICS.find((x) => x.unit.id === uid && x.id === tid);
  const tkey = (tp) => `${tp.unit.id}/${tp.id}`;

  // ---------- Progress ----------
  const qDone = (q) => { const r = S.q[q.id]; return !!r && (r.clean ?? r.correct) > 0; };
  // Flashcards: S.fc[key] = { b: box 0–5, due: day number, r: last rating (0 don't know, 1 nearly, 2 know) }.
  const today = () => Math.floor(Date.now() / 864e5);
  const fcKey = (tp, k) => `${tkey(tp)}/${k}`;
  const fcRec = (key) => (S.fc || {})[key];
  const fcDue = (key) => { const r = fcRec(key); return !!r && r.due <= today(); };
  const fcStatus = (key) => { const r = fcRec(key); return !r ? "new" : ["no", "close", "know"][r.r]; };
  const fcKnown = (tp) => tp.c.filter((_, k) => fcStatus(fcKey(tp, k)) === "know").length;
  const allCards = () => units().flatMap((u) => u.topics.flatMap((tp) => tp.c.map((c, k) => ({ c, k, tp, u, key: fcKey(tp, k) }))));
  // Course % = learning (lessons + guided practice). Strengths/weaknesses use every answer, including the bank (see topicStats).
  const corePct = (tp) => ((S.les[tkey(tp)] ? 1 : 0) + tp.q.filter(qDone).length) / (1 + tp.q.length);
  const topicPct = corePct;
  const unitPct = (u) => u.topics.length ? u.topics.reduce((s, tp) => s + topicPct(tp), 0) / u.topics.length : 0;
  const coursePctFor = (subj, year) => { const ts = unitsFor(subj, year).flatMap((u) => u.topics); return ts.length ? ts.reduce((a, tp) => a + topicPct(tp), 0) / ts.length : 0; };
  const coursePct = () => coursePctFor(S.subject, S.year);
  const stepDone = (tp, k) => k === "dysgu" ? !!S.les[tkey(tp)] : tp.q.every(qDone);
  const nextStepFor = (tp) => ["dysgu", "ymarfer"].find((k) => !stepDone(tp, k));
  const nextTopic = () => topics().find((tp) => corePct(tp) < 1) || topics()[0];

  // ---------- DOM helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const app = $("#app");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // Markdown tables: consecutive lines starting and ending with "|"; the first row is the header.
  const mdTable = (block) => { const rows = block.trim().split("\n").map((l) => l.trim()).filter((l) => !/^\|[\s:|-]+\|$/.test(l)).map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
    return `<div class="mdtabw"><table class="mdtab"><thead><tr>${rows[0].map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; };
  // Code: a block between lines of ~~~, or inline between ⟦ and ⟧. Kept out of the other markdown rules and out of KaTeX.
  const md = (s) => { const C = []; s = String(s).replace(/~~~\n?([\s\S]*?)\n?~~~/g, (m, c) => (C.push(`<pre class="code"><code>${esc(c)}</code></pre>`), `\u0001${C.length - 1}\u0001`))
      .replace(/⟦([^⟧]*)⟧/g, (m, c) => (C.push(`<code class="ic">${esc(c)}</code>`), `\u0001${C.length - 1}\u0001`));
    return md0(s).replace(/(?:<br>)?\u0001(\d+)\u0001(?:<br>)?/g, (m, i) => C[+i].startsWith("<pre") ? C[+i] : m.replace(/\u0001\d+\u0001/, C[+i])); };
  const md0 = (s) => esc(s).replace(/(^|\n)((?:[ \t]*\|[^\n]*\|[ \t]*(?:\n|$))+)/g, (m, pre, block) => pre + mdTable(block) + "\n").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/(^|\n)[ \t]*- (.+)/g, '$1<span class="li">$2</span>').replace(/(^|\n)[ \t]*(\d)\. (.+)/g, '$1<span class="li n" data-n="$2">$3</span>')
    .replace(/\s*\n\s*\n\s*/g, '<span class="pg"></span>').replace(/\n/g, "<br>").replace(/<br>(?=<span class="li)/g, "").replace(/(<span class="li[^>]*>[^<]*(?:<(?!\/span>)[^<]*)*<\/span>)<br>/g, "$1");
  function math(el) { if (window.renderMathInElement) { renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false }); fitMath(el); } }
  // Shrink display equations that are wider than their box (phones), down to 62% size; anything still wider scrolls sideways.
  function fitMath(el) {
    requestAnimationFrame(() => el.querySelectorAll(".katex-display").forEach((d) => {
      const k = d.querySelector(".katex"); if (!k) return;
      k.style.fontSize = "";
      const box = d.clientWidth - (parseFloat(getComputedStyle(d).paddingLeft) || 0) - (parseFloat(getComputedStyle(d).paddingRight) || 0), w = k.scrollWidth;
      if (box > 0 && w > box) k.style.fontSize = Math.max(0.62, Math.floor(box / w * 100) / 100) + "em";
    }));
  }
  let fitT; const refit = (ms) => { clearTimeout(fitT); fitT = setTimeout(() => fitMath(document), ms); };
  addEventListener("resize", () => refit(150));
  document.addEventListener("click", () => refit(40)); // equations inside steps or solutions that a click has just revealed

  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Graph plotter ----------
  let clipN = 0;
  function niceStep(range) { const raw = range / 6, mag = 10 ** Math.floor(Math.log10(raw)), n = raw / mag; return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag; }
  function fmtNum(v, pi) {
    if (pi) { const k = Math.round(v / (Math.PI / 2)); if (k === 0) return "0"; return { 1: "π/2", 2: "π", 3: "3π/2", 4: "2π" }[k] || `${k}π/2`; }
    return String(Math.round(v * 1e6) / 1e6).replace("-", "−");
  }
  // ---------- Scene drawings (people, cars, cliffs…) ----------
  // Local items are drawn around their anchor (0,0) in pixels; "up" is negative y.
  const SKIN = "#e8b48a", HAIR = "#3b2a20", TROUS = "#334155", INK = "var(--ink)";
  function person(h, o) {
    const shirt = o.shirt || "#2563eb", w = (k) => (k * h).toFixed(1), P = (x, y) => `${w(x)},${w(y)}`;
    const poses = {
      stand: { sh: [0, -0.76], hip: [0, -0.46], la: [[-0.08, -0.6], [-0.1, -0.44]], ra: [[0.08, -0.6], [0.1, -0.44]], ll: [[-0.05, -0.23], [-0.07, 0]], rl: [[0.05, -0.23], [0.07, 0]] },
      throw: { sh: [0, -0.76], hip: [0, -0.46], la: [[-0.13, -0.66], [-0.2, -0.56]], ra: [[0.12, -0.84], [0.22, -0.94]], ll: [[-0.07, -0.23], [-0.13, 0]], rl: [[0.07, -0.23], [0.09, 0]] },
      push: { sh: [0.13, -0.74], hip: [0, -0.46], la: [[0.25, -0.69], [0.37, -0.67]], ra: [[0.25, -0.65], [0.37, -0.62]], ll: [[-0.1, -0.24], [-0.24, 0]], rl: [[0.06, -0.24], [0.08, 0]] },
      pull: { sh: [-0.1, -0.75], hip: [0, -0.46], la: [[0.06, -0.7], [0.2, -0.66]], ra: [[0.04, -0.64], [0.2, -0.62]], ll: [[0.1, -0.24], [0.2, 0]], rl: [[-0.02, -0.24], [-0.06, 0]] },
      sit: { sh: [0, -0.62], hip: [0, -0.32], la: [[0.1, -0.46], [0.2, -0.4]], ra: [[0.08, -0.48], [0.18, -0.42]], ll: [[0.22, -0.32], [0.24, -0.05]], rl: [[0.2, -0.3], [0.22, -0.03]] },
      seat: { sh: [0.02, -0.4], hip: [0, -0.07], la: [[0.1, -0.27], [0.2, -0.18]], ra: [[0.09, -0.29], [0.19, -0.2]], ll: [[0.22, -0.08], [0.3, -0.01]], rl: [[0.2, -0.07], [0.28, 0]] },
      spread: { sh: [0, -0.76], hip: [0, -0.46], la: [[-0.17, -0.82], [-0.3, -0.9]], ra: [[0.17, -0.82], [0.3, -0.9]], ll: [[-0.12, -0.24], [-0.2, -0.04]], rl: [[0.12, -0.24], [0.2, -0.04]] }
    };
    const lerp = (a, b, u) => Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], u)) : a + (b - a) * u;
    const p = o.mix ? Object.fromEntries(Object.keys(poses.stand).map((k) => [k, lerp(poses[o.mix[0]][k], poses[o.mix[1]][k], o.mix[2])])) : poses[o.pose || "stand"], [sx0, sy0] = p.sh, [hx, hy] = p.hip, dx = sx0 - hx, dy = sy0 - hy, L = Math.hypot(dx, dy);
    const ux = dx / L, uy = dy / L, nx = -uy, ny = ux; // spine direction and its normal
    const head = [sx0 + ux * 0.155, sy0 + uy * 0.155];
    const dark = (c, k = 0.78) => `color-mix(in srgb, ${c} ${Math.round(k * 100)}%, #000)`;
    const seg = (a, b, c, wd) => `<path d="M${P(...a)} L${P(...b)}" stroke="${c}" stroke-width="${w(wd)}" stroke-linecap="round"/>`;
    const leg = (l, c) => `<path d="M${P(hx, hy)} L${P(...l[0])} L${P(...l[1])}" fill="none" stroke="${c}" stroke-width="${w(0.088)}" stroke-linecap="round" stroke-linejoin="round"/>`
      + `<path d="M${P(l[1][0] - 0.03, l[1][1] + 0.005)} q0,${w(-0.045)} ${w(0.05)},${w(-0.045)} q${w(0.055)},0 ${w(0.06)},${w(0.03)} q0,${w(0.017)} ${w(-0.02)},${w(0.017)}z" fill="#111827"/>`;
    const arm = (a, front) => { const e = a[0], hnd = a[1]; return seg(p.sh, e, front ? shirt : dark(shirt), 0.07) + seg(e, hnd, front ? SKIN : dark(SKIN, 0.9), 0.052) + `<circle cx="${w(hnd[0])}" cy="${w(hnd[1])}" r="${w(0.033)}" fill="${front ? SKIN : dark(SKIN, 0.9)}"/>`; };
    const torso = `<path d="M${P(sx0 + nx * 0.1, sy0 + ny * 0.1)} L${P(sx0 - nx * 0.1, sy0 - ny * 0.1)} L${P(hx - nx * 0.072, hy - ny * 0.072)} Q${P(hx, hy + 0.01)} ${P(hx + nx * 0.072, hy + ny * 0.072)} Z" fill="${shirt}" stroke="${dark(shirt, 0.7)}" stroke-width="1" stroke-linejoin="round"/>`
      + `<path d="M${P(sx0 + nx * 0.035 + ux * 0.005, sy0 + ny * 0.035 + uy * 0.005)} L${P(sx0 + ux * -0.04, sy0 + uy * -0.04)} L${P(sx0 - nx * 0.035 + ux * 0.005, sy0 - ny * 0.035 + uy * 0.005)}" fill="none" stroke="${dark(shirt, 0.6)}" stroke-width="${w(0.012)}"/>`
      + seg([hx - nx * 0.07 + ux * 0.02, hy - ny * 0.07 + uy * 0.02], [hx + nx * 0.07 + ux * 0.02, hy + ny * 0.07 + uy * 0.02], "#1f2937", 0.028);
    const neck = seg([sx0 + ux * 0.02, sy0 + uy * 0.02], [sx0 + ux * 0.08, sy0 + uy * 0.08], dark(SKIN, 0.92), 0.05);
    const hr = 0.088, [cx, cy] = head;
    const headSvg = `<circle cx="${w(cx)}" cy="${w(cy)}" r="${w(hr)}" fill="${SKIN}" stroke="${dark(SKIN, 0.8)}" stroke-width="0.8"/>`
      + `<path d="M${P(cx - hr * 1.02, cy + 0.01)} C${P(cx - hr * 1.15, cy - hr * 1.3)} ${P(cx + hr * 0.9, cy - hr * 1.45)} ${P(cx + hr * 1.02, cy - hr * 0.25)} C${P(cx + hr * 0.4, cy - hr * 0.55)} ${P(cx - hr * 0.2, cy - hr * 0.45)} ${P(cx - hr * 0.45, cy + hr * 0.15)} Z" fill="${o.hair || HAIR}"/>`
      + `<circle cx="${w(cx - hr * 0.2)}" cy="${w(cy + hr * 0.1)}" r="${w(0.016)}" fill="${dark(SKIN, 0.85)}"/>`
      + `<circle cx="${w(cx + hr * 0.5)}" cy="${w(cy - hr * 0.05)}" r="${w(0.0105)}" fill="#1f2937"/>`
      + `<path d="M${P(cx + hr * 0.45, cy + hr * 0.45)} q${w(0.012)},${w(0.008)} ${w(0.026)},${w(-0.004)}" stroke="#9a3412" stroke-width="${w(0.008)}" fill="none" stroke-linecap="round"/>`;
    return leg(p.ll, "#1e293b") + arm(p.la, false) + leg(p.rl, TROUS) + torso + neck + headSvg + arm(p.ra, true);
  }
  function car(wd, o) {
    const k = (v) => (v * wd).toFixed(1), c = o.c || "#dc2626", id = "cg" + Math.random().toString(36).slice(2, 7);
    const wheel = (x) => `<g class="wheel" transform="translate(${k(x)},${k(-0.1)})"><circle r="${k(0.1)}" fill="#111827"/><circle r="${k(0.085)}" fill="none" stroke="#374151" stroke-width="${k(0.012)}" stroke-dasharray="2 3"/><circle r="${k(0.058)}" fill="url(#${id}rim)"/>${[0, 72, 144, 216, 288].map((a) => `<path d="M0,0 L0,${k(-0.052)}" transform="rotate(${a})" stroke="#94a3b8" stroke-width="${k(0.012)}" stroke-linecap="round"/>`).join("")}<circle r="${k(0.016)}" fill="#475569"/></g>`;
    return `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="color-mix(in srgb, ${c} 70%, #fff)"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="color-mix(in srgb, ${c} 70%, #000)"/></linearGradient><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0f2fe"/><stop offset="1" stop-color="#7dd3fc"/></linearGradient><radialGradient id="${id}rim"><stop offset="0" stop-color="#f1f5f9"/><stop offset="1" stop-color="#94a3b8"/></radialGradient></defs>`
      + `<ellipse cx="0" cy="1" rx="${k(0.52)}" ry="${k(0.03)}" fill="#0f172a" opacity=".18"/>`
      + `<path d="M${k(-0.5)},${k(-0.09)} Q${k(-0.52)},${k(-0.25)} ${k(-0.42)},${k(-0.27)} L${k(-0.26)},${k(-0.29)} L${k(-0.15)},${k(-0.44)} Q${k(-0.11)},${k(-0.475)} ${k(-0.04)},${k(-0.475)} L${k(0.16)},${k(-0.475)} Q${k(0.22)},${k(-0.475)} ${k(0.26)},${k(-0.42)} L${k(0.34)},${k(-0.3)} L${k(0.46)},${k(-0.27)} Q${k(0.53)},${k(-0.25)} ${k(0.53)},${k(-0.14)} L${k(0.52)},${k(-0.09)} Z" fill="url(#${id}b)" stroke="color-mix(in srgb, ${c} 55%, #000)" stroke-width="1.2"/>`
      + `<path d="M${k(-0.21)},${k(-0.3)} L${k(-0.125)},${k(-0.425)} Q${k(-0.11)},${k(-0.44)} ${k(-0.08)},${k(-0.44)} L${k(0.025)},${k(-0.44)} L${k(0.025)},${k(-0.3)} Z M${k(0.065)},${k(-0.3)} L${k(0.065)},${k(-0.44)} L${k(0.16)},${k(-0.44)} Q${k(0.2)},${k(-0.44)} ${k(0.22)},${k(-0.4)} L${k(0.275)},${k(-0.3)} Z" fill="url(#${id}g)" stroke="#334155" stroke-width="1"/>`
      + `<path d="M${k(0.045)},${k(-0.3)} V${k(-0.12)} M${k(-0.22)},${k(-0.29)} L${k(-0.23)},${k(-0.12)}" stroke="color-mix(in srgb, ${c} 55%, #000)" stroke-width="1.2"/>`
      + `<rect x="${k(-0.04)}" y="${k(-0.24)}" width="${k(0.05)}" height="${k(0.013)}" rx="2" fill="#e5e7eb"/><rect x="${k(0.2)}" y="${k(-0.24)}" width="${k(0.05)}" height="${k(0.013)}" rx="2" fill="#e5e7eb"/>`
      + `<path d="M${k(0.27)},${k(-0.33)} l${k(0.04)},${k(-0.015)} l${k(0.005)},${k(0.03)}z" fill="color-mix(in srgb, ${c} 60%, #000)"/>`
      + `<path d="M${k(0.47)},${k(-0.235)} q${k(0.05)},0 ${k(0.055)},${k(0.04)} l${k(-0.06)},0z" fill="#fef3c7" stroke="#d97706" stroke-width=".8"/><rect x="${k(-0.515)}" y="${k(-0.22)}" width="${k(0.03)}" height="${k(0.04)}" rx="2" fill="#ef4444"/>`
      + `<rect x="${k(-0.53)}" y="${k(-0.12)}" width="${k(0.1)}" height="${k(0.035)}" rx="3" fill="#475569"/><rect x="${k(0.44)}" y="${k(-0.12)}" width="${k(0.1)}" height="${k(0.035)}" rx="3" fill="#475569"/>`
      + `<path d="M${k(-0.42)},${k(-0.09)} a${k(0.125)},${k(0.125)} 0 0 1 ${k(0.24)},0 M${k(0.18)},${k(-0.09)} a${k(0.125)},${k(0.125)} 0 0 1 ${k(0.24)},0" fill="#1f2937"/>`
      + wheel(-0.3) + wheel(0.3);
  }
  function ball(r, o, id) {
    return `<ellipse cx="${r * 0.15}" cy="${r * 0.15}" rx="${r}" ry="${r}" fill="#0f172a" opacity=".12"/><circle r="${r}" fill="url(#${id}ball${o.c ?? 1})" stroke="rgba(0,0,0,.28)" stroke-width="1"/>` + (o.t ? "" : `<path d="M${-r * 0.45},${-r * 0.55} a${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.7} ${-r * 0.15}" stroke="#fff" stroke-opacity=".7" stroke-width="${Math.max(1.5, r * 0.18)}" fill="none" stroke-linecap="round"/>`) + (o.t ? `<text y="${Math.min(r * 0.35, 6)}" text-anchor="middle" font-weight="800" font-size="${Math.max(11, Math.min(18, r * 0.75))}" fill="#fff">${esc(o.t)}</text>` : "");
  }
  function crate(wd, ht, o) {
    const c = o.c || "#c98b4b", x = -wd / 2, y = -ht, f = Math.min(wd, ht) * 0.12, id = "cr" + Math.random().toString(36).slice(2, 7), edge = "#6b3f17";
    const planks = Array.from({ length: 3 }, (_, j) => `<path d="M${x + f},${y + f + (ht - 2 * f) * (j + 1) / 4} H${x + wd - f}" stroke="${edge}" stroke-opacity=".35" stroke-width="1.2"/>`).join("");
    const nails = [[x + f / 2, y + f / 2], [x + wd - f / 2, y + f / 2], [x + f / 2, y + ht - f / 2], [x + wd - f / 2, y + ht - f / 2]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="${Math.max(1.2, f * 0.16)}" fill="#3f2a14" opacity=".7"/>`).join("");
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="color-mix(in srgb, ${c} 80%, #fff)"/><stop offset="1" stop-color="color-mix(in srgb, ${c} 85%, #000)"/></linearGradient></defs>`
      + `<ellipse cx="0" cy="1.5" rx="${wd * 0.56}" ry="${Math.max(2, wd * 0.05)}" fill="#0f172a" opacity=".16"/>`
      + `<rect x="${x}" y="${y}" width="${wd}" height="${ht}" rx="2.5" fill="url(#${id})" stroke="${edge}" stroke-width="1.6"/>`
      + `<rect x="${x + f}" y="${y + f}" width="${wd - 2 * f}" height="${ht - 2 * f}" fill="color-mix(in srgb, ${c} 92%, #000)" stroke="${edge}" stroke-opacity=".6" stroke-width="1.2"/>` + planks
      + `<path d="M${x + f},${y + ht - f} L${x + wd - f},${y + f}" stroke="${edge}" stroke-opacity=".55" stroke-width="${Math.max(2, f * 0.55)}" stroke-linecap="round"/>` + nails
      + (o.m ? `<rect x="${-Math.min(wd * 0.36, 30)}" y="${-ht / 2 - 10}" width="${Math.min(wd * 0.72, 60)}" height="20" rx="5" fill="#fff" opacity=".9"/><text y="${-ht / 2 + 5}" text-anchor="middle" font-weight="700" font-size="12.5" fill="#3f2a14">${esc(o.m)}</text>` : "");
  }
  function trolley(wd, ht, o) {
    const c = o.c || "#0ea5e9", r = ht * 0.22, id = "tr" + Math.random().toString(36).slice(2, 7);
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="color-mix(in srgb, ${c} 70%, #fff)"/><stop offset="1" stop-color="color-mix(in srgb, ${c} 80%, #000)"/></linearGradient></defs>`
      + `<ellipse cx="0" cy="1.5" rx="${wd * 0.55}" ry="${Math.max(2, wd * 0.045)}" fill="#0f172a" opacity=".16"/>`
      + `<rect x="${-wd / 2}" y="${-ht}" width="${wd}" height="${ht - r * 1.2}" rx="5" fill="url(#${id})" stroke="color-mix(in srgb, ${c} 55%, #000)" stroke-width="1.3"/>`
      + `<rect x="${-wd / 2 + 4}" y="${-ht + 4}" width="${wd - 8}" height="${(ht - r) * 0.22}" rx="3" fill="#fff" fill-opacity=".3"/>`
      + `<rect x="${-wd / 2 + 2}" y="${-r * 1.35}" width="${wd - 4}" height="${r * 0.35}" rx="2" fill="#64748b"/>`
      + [-wd / 3, wd / 3].map((x) => `<circle cx="${x}" cy="${-r}" r="${r}" fill="#111827"/><circle cx="${x}" cy="${-r}" r="${r * 0.5}" fill="#cbd5e1"/><circle cx="${x}" cy="${-r}" r="${r * 0.15}" fill="#475569"/>`).join("")
      + (o.m ? `<text y="${-ht / 2 - 2}" text-anchor="middle" font-weight="700" font-size="12.5" fill="#fff">${esc(o.m)}</text>` : "");
  }
  function chute(h) {
    const k = (v) => (v * h).toFixed(1);
    return `<path d="M${k(-0.75)},${k(-1.55)} Q0,${k(-2.35)} ${k(0.75)},${k(-1.55)} Q${k(0.375)},${k(-1.68)} 0,${k(-1.58)} Q${k(-0.375)},${k(-1.68)} ${k(-0.75)},${k(-1.55)}Z" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>`
      + `<path d="M${k(-0.25)},${k(-1.62)} Q${k(-0.12)},${k(-2.1)} 0,${k(-2.15)} Q${k(0.12)},${k(-2.1)} ${k(0.25)},${k(-1.62)}" fill="#fff" fill-opacity=".85"/>`
      + `<path d="M${k(-0.74)},${k(-1.55)} L${k(-0.1)},${k(-0.8)} M${k(-0.25)},${k(-1.62)} L${k(-0.05)},${k(-0.8)} M${k(0.25)},${k(-1.62)} L${k(0.05)},${k(-0.8)} M${k(0.74)},${k(-1.55)} L${k(0.1)},${k(-0.8)}" stroke="#64748b" stroke-width="1"/>`;
  }
  function starBlob(r, o, id) { return `<circle r="${r * 1.9}" fill="url(#${id}glow${o.k || 0})"/><circle r="${r}" fill="url(#${id}star${o.k || 0})"/>`; }

  function sceneSVG(sp, sx, sy, sc, id, colour) {
    let defs = "", out = "";
    [[0, colour], [1, "#e11d48"], [2, "#0284c7"], [3, "#64748b"], [4, "#f59e0b"], [5, "#16a34a"]].forEach(([n, c]) => {
      defs += `<radialGradient id="${id}ball${n}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".85"/></radialGradient>`;
    });
    [["#fff7d6", "#fbbf24", "#f97316"], ["#e0f2fe", "#60a5fa", "#2563eb"], ["#fee2e2", "#f87171", "#b91c1c"]].forEach(([a, b, c], n) => {
      defs += `<radialGradient id="${id}star${n}"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient><radialGradient id="${id}glow${n}"><stop offset=".45" stop-color="${b}" stop-opacity=".45"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>`;
    });
    defs += `<linearGradient id="${id}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe5fb"/><stop offset="1" stop-color="#f4f9ff"/></linearGradient>`;
    defs += `<linearGradient id="${id}soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a47148"/><stop offset="1" stop-color="#6b4527"/></linearGradient><linearGradient id="${id}rock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ca3af"/><stop offset="1" stop-color="#57534e"/></linearGradient><linearGradient id="${id}sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#0369a1"/></linearGradient><linearGradient id="${id}wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6a36a"/><stop offset="1" stop-color="#a86f3b"/></linearGradient><pattern id="${id}brick" width="28" height="14" patternUnits="userSpaceOnUse"><rect width="28" height="14" fill="#b45f45"/><path d="M0 .5H28M0 7.5H28M.5 0V7M14.5 7V14" stroke="#e7d3c4" stroke-width="1.5"/></pattern>`;
    (sp.scene || []).forEach((it, n) => {
      const [type, x, y, o = {}] = it, X = sx(x), Y = sy(y), face = o.face === -1 ? " scale(-1,1)" : "", rot = o.rot ? ` rotate(${o.rot})` : "";
      let g = "", local = true;
      if (type === "person") g = (o.pose === "seat" || o.shadow === 0 ? "" : `<ellipse cx="${(o.h || 1.7) * sc * 0.02}" cy="1" rx="${(o.h || 1.7) * sc * 0.17}" ry="${Math.max(1.5, (o.h || 1.7) * sc * 0.025)}" fill="#0f172a" opacity=".16"/>`) + person((o.h || 1.7) * sc, o);
      else if (type === "car") g = car((o.w || 4) * sc, o);
      else if (type === "ball") g = ball(Math.max(5, (o.r || 0.11) * sc), o, id);
      else if (type === "crate") g = crate((o.w || 1) * sc, (o.hh || o.w || 1) * sc, o);
      else if (type === "trolley") g = trolley((o.w || 1) * sc, (o.hh || 0.5) * sc, o);
      else if (type === "skydiver") g = (o.chute ? chute((o.h || 1.7) * sc) : "") + `<g transform="translate(0,${((o.h || 1.7) * sc * 0.45).toFixed(1)})">${person((o.h || 1.7) * sc, { pose: "spread", shirt: o.shirt || "#7c3aed" })}</g>`;
      else if (type === "star") g = starBlob((o.r || 1) * sc, o, id);
      else {
        local = false;
        if (type === "terrain") {
          const pts = o.pts, bot = sy(o.base ?? sp.y[0]);
          g = `<path d="M${sx(pts[0][0])},${bot} ${pts.map(([a, b]) => `L${sx(a)},${sy(b)}`).join(" ")} L${sx(pts[pts.length - 1][0])},${bot}Z" fill="url(#${id}${o.rock ? "rock" : "soil"})"/>`
            + (o.rock ? pts.slice(0, -1).map((q, j) => j % 2 ? "" : `<path d="M${sx(q[0]) + 6},${sy(q[1]) + 22} l${(sx(pts[j + 1][0]) - sx(q[0])) * 0.5},10" stroke="#44403c" stroke-opacity=".35" stroke-width="2"/>`).join("") : "")
            + pts.slice(0, -1).map((q, j) => { const r2 = pts[j + 1], steep = Math.abs(sy(r2[1]) - sy(q[1])) > 0.6 * Math.abs(sx(r2[0]) - sx(q[0])); const line = `<path d="M${sx(q[0])},${sy(q[1]) + (steep ? 0 : 2.5)} L${sx(r2[0])},${sy(r2[1]) + (steep ? 0 : 2.5)}" stroke="${steep ? (o.rock ? "#44403c" : "#5b3a1f") : "#4d9a3a"}" stroke-width="${steep ? 2.5 : 6}" stroke-linecap="round"/>`;
              if (steep) return line; const n2 = Math.floor(Math.abs(sx(r2[0]) - sx(q[0])) / 9); let tufts = "";
              for (let j = 1; j < n2; j++) { const tx = sx(q[0]) + (sx(r2[0]) - sx(q[0])) * j / n2, ty = sy(q[1]) + (sy(r2[1]) - sy(q[1])) * j / n2, hgt = 3 + ((j * 7) % 4); tufts += `M${tx},${ty} l-1.5,${-hgt} M${tx + 2},${ty} l1.5,${-hgt + 1}`; }
              return line + `<path d="${tufts}" stroke="#3f8a2f" stroke-width="1.4" stroke-linecap="round"/>`; }).join("");
        } else if (type === "sea") { const X0 = sx(x), X1 = sx(o.x2), Y = sy(y), n2 = Math.ceil((X1 - X0) / 16); const wave = (dy, op, off) => `<path d="M${X0 + off},${Y + dy} ${Array.from({ length: n2 }, () => "q4,-3 8,0 t8,0").join(" ")}" fill="none" stroke="#fff" stroke-opacity="${op}" stroke-width="1.6"/>`;
          g = `<rect x="${X0}" y="${Y}" width="${X1 - X0}" height="${sy(sp.y[0]) - Y}" fill="url(#${id}sea)"/>` + wave(1, 0.75, 0) + wave(7, 0.35, 6) + wave(13, 0.2, 2) + `<ellipse cx="${X0 + 6}" cy="${Y + 2}" rx="12" ry="3" fill="#fff" opacity=".7"/>`; }
        else if (type === "road") g = `<rect x="${sx(x)}" y="${sy(y)}" width="${sx(o.x2) - sx(x)}" height="${(o.d || 0.6) * sc}" fill="#475569"/><path d="M${sx(x)},${sy(y) + (o.d || 0.6) * sc / 2} H${sx(o.x2)}" stroke="#facc15" stroke-width="3" stroke-dasharray="18 14"/>`;
        else if (type === "table") { const w0 = sx(x), w1 = sx(x + o.w), t = sy(y), f = sy(o.floor ?? 0); g = `<rect x="${w0}" y="${t}" width="${w1 - w0}" height="10" rx="3" fill="url(#${id}wood)" stroke="#7c4a1e"/><rect x="${w0 + 6}" y="${t + 10}" width="9" height="${f - t - 10}" fill="#a86f3b"/><rect x="${w1 - 15}" y="${t + 10}" width="9" height="${f - t - 10}" fill="#a86f3b"/>`; }
        else if (type === "wall") g = `<rect x="${sx(x)}" y="${sy(y + o.hh)}" width="${sx(x + o.w) - sx(x)}" height="${sy(y) - sy(y + o.hh)}" fill="url(#${id}brick)" stroke="#7f3b2a" stroke-width="2"/>`;
        else if (type === "floor") g = `<rect x="${sx(x)}" y="${sy(y)}" width="${sx(o.x2) - sx(x)}" height="10" fill="#cbd5e1"/><path d="M${sx(x)},${sy(y)} H${sx(o.x2)}" stroke="var(--ink)" stroke-width="2.4"/>` + Array.from({ length: Math.floor((sx(o.x2) - sx(x)) / 14) }, (_, j) => `<path d="M${sx(x) + 14 * j + 4},${sy(y) + 10} l8,-9" stroke="#94a3b8" stroke-width="1.5"/>`).join("");
        else if (type === "spring") { const [a, b] = [[sx(x), sy(y)], [sx(o.x2), sy(o.y2)]], nC = o.n || 10, L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, amp = o.amp || 9; let d = `M${a[0]},${a[1]} L${a[0] + ux * 8},${a[1] + uy * 8}`; for (let j = 0; j <= nC * 2; j++) { const t = 8 + (L - 16) * j / (nC * 2), sgn = j === 0 || j === nC * 2 ? 0 : (j % 2 ? 1 : -1); d += ` L${a[0] + ux * t - uy * amp * sgn},${a[1] + uy * t + ux * amp * sgn}`; } d += ` L${b[0]},${b[1]}`; g = `<path d="${d}" fill="none" stroke="#475569" stroke-width="2.6" stroke-linejoin="round"/>`; }
        else if (type === "ceiling") g = `<rect x="${sx(x)}" y="${sy(y) - 10}" width="${sx(o.x2) - sx(x)}" height="10" fill="#cbd5e1"/><path d="M${sx(x)},${sy(y)} H${sx(o.x2)}" stroke="var(--ink)" stroke-width="2.4"/>`;
        else if (type === "seesaw") { const L = o.L * sc / 2, a = (o.ang || 0); g = `<path d="M${X},${Y} l-16,30 h32z" fill="#64748b"/><g transform="translate(${X},${Y}) rotate(${-a})"><rect x="${-L}" y="-9" width="${2 * L}" height="9" rx="3" fill="url(#${id}wood)" stroke="#7c4a1e"/></g>`; }
        else if (type === "sky") { const X0 = sx(sp.x[0]), Y0 = sy(sp.y[1]), Wd = sx(sp.x[1]) - X0, Hd = sy(o.to ?? sp.y[0]) - Y0;
          g = `<rect x="${X0}" y="${Y0}" width="${Wd}" height="${Hd}" rx="${o.to == null || o.to === sp.y[0] ? 10 : 0}" fill="${o.c || `url(#${id}sky)`}"/>`
            + (o.c || o.clouds === 0 ? "" : [[0.2, 0.18, 1], [0.72, 0.1, 0.8]].map(([fx, fy, k]) => { const cx = X0 + Wd * fx, cy = Y0 + Math.min(Hd * fy + 14, Hd * 0.4), r = 11 * k; return `<g fill="#fff" opacity=".9"><circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx + r}" cy="${cy - r * 0.5}" r="${r * 1.25}"/><circle cx="${cx + r * 2.3}" cy="${cy}" r="${r * 0.95}"/><rect x="${cx}" y="${cy - 1}" width="${r * 2.4}" height="${r * 0.95}" rx="${r * 0.4}"/></g>`; }).join("")); }
      }
      out += local ? `<g data-si="${n}" transform="translate(${X.toFixed(1)},${Y.toFixed(1)})${rot}${face}">${g}</g>` : `<g data-si="${n}">${g}</g>`;
    });
    return [defs, out];
  }

  // ---------- Lesson animations (lessons only, never in practice questions) ----------
  const ANIM = new Map();
  const ease = { lin: (u) => u, io: (u) => u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2, out: (u) => 1 - (1 - u) ** 2 };
  function animate(root) {
    root.querySelectorAll("svg[data-pid]").forEach((svg) => {
      const A = ANIM.get(svg.dataset.pid); if (!A) return;
      const fig = svg.closest("figure");
      if (fig && !fig.querySelector(".replay")) {
        const b = document.createElement("button"); b.className = "replay"; b.type = "button"; b.innerHTML = `${I.retry} ${TX().replay}`;
        b.onclick = () => run(svg, A); const cap = fig.querySelector("figcaption"); if (cap) { cap.classList.add("withreplay"); cap.appendChild(b); } else fig.appendChild(b);
      }
      run(svg, A, true);
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(() => run(svg, A), 350); } }, { threshold: 0.6 });
        io.observe(svg);
      } else run(svg, A);
    });
  }
  function run(svg, A, freeze) {
    const { sp, sx, sy } = A, items = sp.anim, reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = Math.max(...items.map((a) => (a.at || 0) + (a.dur || 0)));
    const q = (sel) => svg.querySelector(sel);
    // prepare
    items.forEach((a, k) => {
      if (a.k === "show") (a.els || []).forEach((e) => { const el = q(`[data-${e}]`); if (el) el.style.opacity = 0; });
      if (a.k === "draw") svg.querySelectorAll(`[data-fi="${a.fn}"] path`).forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = `${L} ${L}`; p.style.strokeDashoffset = L; });
      if (a.k === "grow") { const el = q(`[data-li="${a.line}"]`); if (el) { el.dataset.ox = el.dataset.ox || el.getAttribute("x2"); el.dataset.oy = el.dataset.oy || el.getAttribute("y2"); el.style.opacity = 0; } }
    });
    const tok = (svg._tok = (svg._tok || 0) + 1), t0 = performance.now() + (freeze ? 0 : 450);
    function frame(now) {
      if (!svg.isConnected || svg._tok !== tok) return;
      const T = reduce ? total : freeze ? 0 : Math.max(0, now - t0);
      items.forEach((a, k) => {
        const u0 = Math.min(1, Math.max(0, (T - (a.at || 0)) / (a.dur || 1))), u = (ease[a.ease || "lin"])(u0);
        if (a.k === "move") {
          const [x, y] = a.p(u), g = q(`[data-si="${a.i}"]`); if (!g || !g.getAttribute("transform")) return;
          const tf = g.getAttribute("transform").replace(/translate\([^)]*\)/, `translate(${sx(x).toFixed(1)},${sy(y).toFixed(1)})`);
          g.setAttribute("transform", tf);
          if (a.spin) g.querySelectorAll(".wheel").forEach((w) => w.setAttribute("transform", w.getAttribute("transform").replace(/ rotate\([^)]*\)|$/, ` rotate(${(a.spin * u).toFixed(1)})`)));
          const tr = q(`[data-tr="${k}"]`);
          if (tr) { let d = ""; const n = Math.max(1, Math.round(60 * u)); for (let j = 0; j <= n; j++) { const [px, py] = a.p(u * j / n); d += `${j ? "L" : "M"}${sx(px).toFixed(1)},${sy(py).toFixed(1)}`; } tr.setAttribute("d", d); }
        } else if (a.k === "show") (a.els || []).forEach((e) => { const el = q(`[data-${e}]`); if (el) el.style.opacity = u0; });
        else if (a.k === "hide") (a.els || []).forEach((e) => { const el = q(`[data-${e}]`); if (el) el.style.opacity = 1 - u0; });
        else if (a.k === "draw") svg.querySelectorAll(`[data-fi="${a.fn}"] path`).forEach((p) => { p.style.strokeDashoffset = p.getTotalLength() * (1 - u); });
        else if (a.k === "grow") { const el = q(`[data-li="${a.line}"]`); if (el) { const x1 = +el.getAttribute("x1"), y1 = +el.getAttribute("y1"); el.style.opacity = u0 > 0 ? 1 : 0; el.setAttribute("x2", x1 + (el.dataset.ox - x1) * u); el.setAttribute("y2", y1 + (el.dataset.oy - y1) * u); } }
        else if (a.k === "read") { const el = q(`[data-rd="${k}"]`); if (el) el.textContent = a.f(u, S.lang === "en"); }
        else if (a.k === "pose") { const g = q(`[data-si="${a.i}"]`), it = sp.scene[a.i], o = it[3] || {}, scl = sx(1) - sx(0), hh = (o.h || 1.7) * scl; if (g && a._last !== u) { a._last = u; const tf = g.getAttribute("transform"); g.innerHTML = `<ellipse cx="${hh * 0.02}" cy="1" rx="${hh * 0.17}" ry="${Math.max(1.5, hh * 0.025)}" fill="#0f172a" opacity=".16"/>` + person(hh, Object.assign({}, o, { mix: [a.from, a.to, u] })); g.setAttribute("transform", tf); } }
        else if (a.k === "tilt") { const g = q(`[data-si="${a.i}"] g`); if (g) g.setAttribute("transform", g.getAttribute("transform").replace(/rotate\([^)]*\)/, `rotate(${-(a.from + (a.to - a.from) * u)})`)); }
      });
      if (!freeze && T < total) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  // SVG plotter for graphs, force diagrams, ray diagrams and circuits.
  function plot(sp, colour) {
    const [x0, x1] = sp.x, [y0, y1] = sp.y, axes = sp.axes !== 0, pad = axes ? 42 : 18, W = 560;
    const H = sp.H || (sp.equal ? Math.round((W - 2 * pad) * (y1 - y0) / (x1 - x0) + 2 * pad) : 330);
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
    const sc = (W - 2 * pad) / (x1 - x0);
    const [sdefs, sbody] = sp.scene ? sceneSVG(sp, sx, sy, sc, id, colour) : ["", ""];
    if (sp.anim) ANIM.set(id, { sp, sx, sy });
    // Label placement: labels avoid curves, lines, points and each other.
    const OB = [], PB = [];
    const addOb = (pts) => pts.forEach(([x, y], i) => { if (i % 2 === 0 && isFinite(y)) OB.push([sx(x), sy(y)]); });
    const boxOf = (x, y, tx, anc) => { const w = String(tx).length * 7.3 + 6, l = anc === "start" ? x - 2 : anc === "end" ? x - w + 2 : x - w / 2; return [l, y - 13, l + w, y + 4]; };
    const score = (b) => { let k = 0; for (const [px, py] of OB) if (px > b[0] - 2 && px < b[2] + 2 && py > b[1] - 2 && py < b[3] + 2) k++; for (const q of PB) if (b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]) k += 40; if (b[0] < 2 || b[2] > W - 2 || b[1] < 2 || b[3] > H - 2) k += 25; return k; };
    const place = (x, y, tx, cands) => { let best = null; cands.forEach(([dx, dy, anc], i) => { const b = boxOf(x + dx, y + dy, tx, anc), sc = score(b) + i * 0.4; if (!best || sc < best.sc) best = { sc, x: x + dx, y: y + dy, anc, b }; }); PB.push(best.b); return best; };
    let s = `<svg class="plot${sp.scene ? " scene" : ""}${sp.dark ? " dark" : ""}" viewBox="0 0 ${W} ${H}" role="img" font-family="Figtree, sans-serif"${sp.anim ? ` data-pid="${id}"` : ""}><defs>${defs}${sdefs}</defs>`;
    if (axes) {
      const xt = sp.xt || niceStep(x1 - x0), yt = sp.yt || niceStep(y1 - y0);
      const ax = y0 <= 0 && y1 >= 0 ? sy(0) : sy(y0), ay = !sp.yleft && x0 <= 0 && x1 >= 0 ? sx(0) : sx(x0);
      s += `<rect x="${pad}" y="${pad}" width="${W - 2 * pad}" height="${H - 2 * pad}" rx="6" class="plotbg"/>`;
      for (let v = Math.ceil(x0 / xt) * xt; v <= x1 + 1e-9; v += xt) {
        s += `<line x1="${sx(v)}" y1="${pad}" x2="${sx(v)}" y2="${H - pad}" class="grid"/>`;
        if (Math.abs(v) > 1e-9 || ay !== sx(0)) s += `<line x1="${sx(v)}" y1="${ax - 4}" x2="${sx(v)}" y2="${ax + 4}" class="tick"/><text x="${sx(v)}" y="${ax + 18}" class="tk" text-anchor="middle">${fmtNum(v, sp.xfmt === "pi")}</text>`, PB.push(boxOf(sx(v), ax + 18, fmtNum(v, sp.xfmt === "pi"), "middle"));
      }
      for (let v = Math.ceil(y0 / yt) * yt; v <= y1 + 1e-9; v += yt) {
        s += `<line x1="${pad}" y1="${sy(v)}" x2="${W - pad}" y2="${sy(v)}" class="grid"/>`;
        if (Math.abs(v) > 1e-9) s += `<line x1="${ay - 4}" y1="${sy(v)}" x2="${ay + 4}" y2="${sy(v)}" class="tick"/><text x="${ay - 8}" y="${sy(v) + 4}" class="tk" text-anchor="end">${fmtNum(v)}</text>`, PB.push(boxOf(ay - 8, sy(v) + 4, fmtNum(v), "end"));
      }
      s += `<line x1="${pad - 4}" y1="${ax}" x2="${W - pad + 14}" y2="${ax}" class="axis" marker-end="url(#${id}ax)"/><line x1="${ay}" y1="${H - pad + 4}" x2="${ay}" y2="${pad - 14}" class="axis" marker-end="url(#${id}ax)"/>`;
    }
    s += `<g clip-path="url(#${axes ? id + "c" : ""})">`.replace('url(#)', "none");
    s += sbody;
    (sp.polys || []).forEach(([pts, c, op]) => { s += `<polygon points="${pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ")}" fill="${op >= 0.5 ? col(c) : `url(#${id}g${ci(c)})`}" fill-opacity="${op >= 0.5 ? op : 1}" stroke="${col(c)}" stroke-width="2.2" stroke-linejoin="round"/>`; });
    if (sp.spectrum) { const [a, b, ya, yb, o = {}] = sp.spectrum, gid = id + "spec", em = !!o.em, x0 = sx(a), x1 = sx(b), yT = sy(yb), yB = sy(ya), hgt = yB - yT;
      // Wavelength (nm) to an sRGB colour (Bruton's approximation, with intensity falling off at both ends of the visible range).
      const wl = (l) => { let r = 0, g2 = 0, b2 = 0; if (l < 440) { r = -(l - 440) / 60; b2 = 1; } else if (l < 490) { g2 = (l - 440) / 50; b2 = 1; } else if (l < 510) { g2 = 1; b2 = -(l - 510) / 20; } else if (l < 580) { r = (l - 510) / 70; g2 = 1; } else if (l < 645) { r = 1; g2 = -(l - 645) / 65; } else r = 1;
        const f = l < 420 ? 0.3 + 0.7 * (l - 380) / 40 : l > 700 ? 0.3 + 0.7 * (780 - l) / 80 : 1, c = (v) => Math.round(255 * Math.pow(Math.max(0, v) * f, 0.8));
        return `rgb(${c(r)},${c(g2)},${c(b2)})`; };
      const X = (l) => x0 + (x1 - x0) * (l - a) / (b - a);
      s += `<defs><linearGradient id="${gid}" x1="0" x2="1">${[...Array(Math.round((b - a) / 5) + 1)].map((_, i) => { const l = a + i * 5; return `<stop offset="${((l - a) / (b - a)).toFixed(4)}" stop-color="${wl(l)}"/>`; }).join("")}</linearGradient></defs>`;
      if (em) { s += `<rect x="${x0}" y="${yT}" width="${x1 - x0}" height="${hgt}" rx="4" fill="#0b0b10"/>`;
        (o.em || []).forEach((l) => { s += `<rect x="${X(l) - 2.2}" y="${yT + 2}" width="4.4" height="${hgt - 4}" fill="${wl(l)}"/><rect x="${X(l) - 5}" y="${yT + 2}" width="10" height="${hgt - 4}" fill="${wl(l)}" fill-opacity=".28"/>`; });
      } else { s += `<rect x="${x0}" y="${yT}" width="${x1 - x0}" height="${hgt}" rx="4" fill="url(#${gid})"/>`;
        (o.abs || []).forEach((l) => { s += `<rect x="${X(l) - 4}" y="${yT}" width="8" height="${hgt}" fill="#000" fill-opacity=".22"/><rect x="${X(l) - 1.3}" y="${yT}" width="2.6" height="${hgt}" fill="#000" fill-opacity=".82"/>`; }); }
      s += `<rect x="${x0}" y="${yT}" width="${x1 - x0}" height="${hgt}" rx="4" fill="none" stroke="rgba(0,0,0,.25)"/>`; }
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
    (sp.fns || []).forEach((fn, n) => { const a = Math.max(fn.from ?? x0, x0), b = Math.min(fn.to ?? x1, x1), pts = []; for (let i = 0; i <= 360; i++) { const x = a + (b - a) * i / 360; pts.push([x, fn.f(x)]); } addOb(pts); s += `<g data-fi="${n}">${curve(pts, fn.c, fn.dash)}</g>`; });
    (sp.anim || []).forEach((a, k) => { if (a.k === "move" && a.trail != null) s += `<path data-tr="${k}" fill="none" stroke="${col(a.trail)}" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/>`; });
    (sp.par || []).forEach((pp) => { const pts = []; for (let i = 0; i <= 300; i++) pts.push(pp.p(pp.t[0] + (pp.t[1] - pp.t[0]) * i / 300)); addOb(pts); s += curve(pts, pp.c, pp.dash); });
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
      if (lab) { const nx = -Math.sin(ang * Math.PI / 180), ny = Math.cos(ang * Math.PI / 180), off = type === "A" || type === "V" || type === "lamp" ? 30 : 25; s += `<text x="${cx - nx * off}" y="${cy - ny * off + 5}" class="lb" text-anchor="middle" fill="${col(lc ?? 9)}">${esc(Array.isArray(lab) ? L(lab) : lab)}</text>`; }
    });
    (sp.lines || []).forEach(([a, b, c, d]) => { for (let i = 0; i <= 30; i++) OB.push([sx(a + (c - a) * i / 30), sy(b + (d - b) * i / 30)]); });
    (sp.pts || []).forEach(([x, y]) => { for (let i = 0; i < 8; i++) OB.push([sx(x) + 6 * Math.cos(i * 0.785), sy(y) + 6 * Math.sin(i * 0.785)]); });
    (sp.lines || []).forEach(([a, b, c, d, cc, kind], n) => {
      const X1 = sx(a), Y1 = sy(b), X2 = sx(c), Y2 = sy(d);
      if (kind === "thick") s += `<line data-li="${n}" x1="${X1}" y1="${Y1}" x2="${X2}" y2="${Y2}" stroke="${col(cc)}" stroke-width="9" stroke-linecap="round"/><line x1="${X1}" y1="${Y1 - 2}" x2="${X2}" y2="${Y2 - 2}" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"/>`;
      else s += `<line data-li="${n}" x1="${X1}" y1="${Y1}" x2="${X2}" y2="${Y2}" stroke="${col(cc)}" stroke-width="${kind === "arrow" ? 3 : 2.4}" stroke-linecap="round" ${kind === "dash" ? 'stroke-dasharray="7 6"' : ""} ${kind === "arrow" ? `marker-end="url(#${id}m${ci(cc)})"` : ""}/>`;
    });
    (sp.pts || []).forEach(([x, y, lab, c], n) => { s += `<g data-pi="${n}"><circle cx="${sx(x)}" cy="${sy(y)}" r="5.5" fill="${col(c)}" stroke="var(--card)" stroke-width="2.5"/>`; if (lab) { const t = Array.isArray(lab) ? L(lab) : lab, P = place(sx(x), sy(y), t, [[9, -10, "start"], [-9, -10, "end"], [9, 19, "start"], [-9, 19, "end"], [0, -15, "middle"], [0, 25, "middle"], [12, 5, "start"], [-12, 5, "end"]]); s += `<text x="${P.x}" y="${P.y}" class="lb" text-anchor="${P.anc}" fill="${col(c)}">${esc(t)}</text>`; } s += `</g>`; });
    (sp.txt || []).forEach(([x, y, tx, c, anc], n) => { const t = Array.isArray(tx) ? L(tx) : tx, a0 = anc || "middle", P = sp.fixed ? { x: sx(x), y: sy(y), anc: a0 } : place(sx(x), sy(y), t, [[0, 0, a0], [0, -11, a0], [0, 11, a0], [0, -20, a0], [0, 20, a0], [12, 0, a0], [-12, 0, a0], [0, -30, a0], [0, 30, a0], [20, -12, a0], [-20, -12, a0]]);
      s += `<text data-ti="${n}" x="${P.x}" y="${P.y}" class="lb" text-anchor="${P.anc}" fill="${col(c)}">${esc(t)}</text>`; });
    (sp.anim || []).forEach((a, k) => { if (a.k === "read") s += `<text data-rd="${k}" x="${sx(a.x)}" y="${sy(a.y)}" class="lb readout" text-anchor="${a.anc || "start"}" fill="${col(a.c ?? 9)}">${esc(a.f(0, S.lang === "en"))}</text>`; });
    return s + `</svg>`;
  }
  const figure = (g, colour) => `<figure class="graph">${plot(g, colour)}${g.cap ? `<figcaption><span>${md(L(g.cap))}</span></figcaption>` : ""}</figure>`;

  // ---------- Top bar ----------
  function renderTop(active) {
    const N = TX().nav;
    const items = onboarded()
      ? [["home", "#croeso"], ["course", "#cwrs"], ["courses", "#cyrsiau"], ["gloss", "#geirfa"]]
      : [["home", "#croeso"], ["choose", "#blwyddyn"]];
    $("#tbnav").innerHTML = items.map(([k, h]) => `<a href="${h}" class="${k === active ? "on" : ""}">${k === "course" && onboarded() ? esc(subjName(subjObj(), S.year)) : N[k]}</a>`).join("");
    $("#coursepill").setAttribute("href", "#cyrsiau");
    const pill = $("#coursepill");
    if (false) { pill.hidden = false; pill.innerHTML = `<span class="dot"></span>${esc(L(yearOf().cy && [yearOf().cy[0], yearOf().en[0]]))} · ${esc(subjName(subjObj(), S.year))}`; }
    else pill.hidden = true;
    $("#lang").textContent = S.lang === "cy" ? "EN" : "CY";
    document.querySelectorAll("[data-i18n]").forEach((e) => e.textContent = t(e.dataset.i18n));
    document.querySelectorAll("[data-i18n-html]").forEach((e) => e.innerHTML = t(e.dataset.i18nHtml));
    document.documentElement.lang = S.lang;
  }

  // ---------- Hafan (landing): the mountain ----------
  // Three quick questions; every right answer moves the climber up. All questions here are original.
  const CLIMBQ = {
    g: [
      { t: ["Ffiseg", "Physics"], q: ["Mae gofodwr ar y Lleuad yn gollwng morthwyl a phluen gyda'i gilydd. Pa un sy'n glanio gyntaf?", "An astronaut on the Moon drops a hammer and a feather together. Which lands first?"], o: [["Y morthwyl", "The hammer"], ["Y ddau gyda'i gilydd", "Both together"], ["Y bluen", "The feather"]], k: 1, w: ["Does dim aer ar y Lleuad i arafu'r bluen, felly mae'r ddau'n cyflymu yr un fath.", "There's no air on the Moon to slow the feather, so both speed up at the same rate."] },
      { t: ["Bioleg", "Biology"], q: ["Pam mae wal ochr chwith y galon yn fwy trwchus na'r ochr dde?", "Why is the wall on the left side of the heart thicker than the right?"], o: [["Mae'n dal mwy o waed", "It holds more blood"], ["Mae'n agosach at yr asennau", "It's closer to the ribs"], ["Mae'n pwmpio i'r corff cyfan", "It pumps to the whole body"]], k: 2, w: ["Dim ond i'r ysgyfaint, sydd drws nesaf, mae'r ochr dde'n pwmpio.", "The right side only pumps to the lungs, which are next door."] },
      { t: ["Mathemateg", "Maths"], q: ["Mae siaced yn costio £60. Mae'n cael 20% i ffwrdd, yna 10% arall i ffwrdd. Beth yw'r pris nawr?", "A jacket costs £60. It gets 20% off, then another 10% off. What's the price now?"], o: [["£42.00", "£42.00"], ["£43.20", "£43.20"], ["£40.00", "£40.00"]], k: 1, w: ["60 × 0.8 × 0.9 = 43.20. Mae'r ail ostyngiad ar y pris is, felly nid 30% yw'r cyfanswm.", "60 × 0.8 × 0.9 = 43.20. The second cut is on the lower price, so it isn't 30% in total."] }],
    a: [
      { t: ["Ffiseg", "Physics"], q: ["Rwyt ti'n taflu pêl yn syth i fyny. Beth yw ei chyflymiad ar yr eiliad mae'n cyrraedd y top?", "You throw a ball straight up. What is its acceleration at the instant it reaches the top?"], o: [["Sero", "Zero"], ["9.81 m/s² i lawr", "9.81 m/s² down"], ["9.81 m/s² i fyny", "9.81 m/s² up"]], k: 1, w: ["Y cyflymder sy'n sero, nid y cyflymiad. Dydy disgyrchiant ddim yn diffodd ar y top.", "It's the velocity that's zero, not the acceleration. Gravity doesn't switch off at the top."] },
      { t: ["Seicoleg", "Psychology"], q: ["Yn astudiaeth Milgram, faint o'r cyfranogwyr aeth yr holl ffordd i 450 V?", "In Milgram's study, how many participants went all the way to 450 V?"], o: [["1%", "1%"], ["26%", "26%"], ["65%", "65%"]], k: 2, w: ["26 o'r 40. Doedd bron neb wedi rhagweld hynny ymlaen llaw.", "26 out of 40. Almost nobody predicted that beforehand."] },
      { t: ["Mathemateg", "Maths"], q: ["Mae 23 o bobl mewn ystafell. Tua faint yw'r siawns bod dau yn rhannu pen-blwydd?", "There are 23 people in a room. Roughly what's the chance that two share a birthday?"], o: [["6%", "6%"], ["23%", "23%"], ["50%", "50%"]], k: 2, w: ["Mae 253 o barau posibl mewn grŵp o 23, felly mae'r siawns yn tyfu'n gyflym.", "There are 253 possible pairs in a group of 23, so the chance grows fast."] }]
  };
  const HX = () => (S.lang === "en" ? {
    go: "Start climbing", pick: "Choose a course", note: "Free. No account, no card.", ask: "Three questions to the top. Which are you taking?", right: "Correct.", wrong: "Not quite. Have another go.", next: "Next question", last: "Go to the top", topT: "You've reached the top.", topP: "Three questions done. There are over 15,000 more on BRIG.", again: "Climb again", close: "Back", of: (n) => `Question ${n} of 3`,
    back: "Welcome back.", cont: "Carry on", prog: (c, p) => `${c}: ${p}% of the way up`, playT: "Don't just read it. Move it.", playP: "There are over 200 diagrams like these, in every subject. Drag, label and break them.", facts: "469 topics. Over 15,000 questions. 125 mock papers. No account, no card, no cost.",
    tabs: [["seren", "Physics", "Change the star's mass, then follow its life."], ["calon", "Biology", "Tap a number, then choose its label."], ["atom", "Chemistry", "Build the first 20 elements."], ["ymennydd", "Psychology", "Can you name each part?"]], load: "Loading the diagram" } : {
    go: "Dechrau dringo", pick: "Dewis cwrs", note: "Am ddim. Dim cyfrif, dim cerdyn.", ask: "Tri chwestiwn i'r copa. Pa un wyt ti'n ei astudio?", right: "Cywir.", wrong: "Dim cweit. Rho gynnig arall arni.", next: "Cwestiwn nesaf", last: "I'r copa", topT: "Rwyt ti ar y brig.", topP: "Tri chwestiwn wedi'u gwneud. Mae dros 15,000 yn rhagor ar BRIG.", again: "Dringo eto", close: "Yn ôl", of: (n) => `Cwestiwn ${n} o 3`,
    back: "Croeso 'nôl.", cont: "Bwrw ymlaen", prog: (c, p) => `${c}: ${p}% o'r ffordd i fyny`, playT: "Paid â darllen yn unig. Symuda fe.", playP: "Mae dros 200 o ddiagramau fel y rhain, ym mhob pwnc. Llusga nhw, labela nhw, torra nhw.", facts: "469 o bynciau. Dros 15,000 o gwestiynau. 125 o bapurau ffug. Dim cyfrif, dim cerdyn, dim cost.",
    tabs: [["seren", "Ffiseg", "Newidia fàs y seren, yna dilyna ei bywyd."], ["calon", "Bioleg", "Tapia rif, yna dewis ei label."], ["atom", "Cemeg", "Adeilada'r 20 elfen gyntaf."], ["ymennydd", "Seicoleg", "Alli di enwi pob rhan?"]], load: "Llwytho'r diagram" });
  const CLIMBER = `<svg viewBox="0 0 40 52" width="40" height="52" aria-hidden="true"><ellipse cx="20" cy="49" rx="11" ry="2.4" fill="#0b1626" opacity=".35"/><g class="cl-man"><path d="M29 20 L34 48" stroke="#e8edf2" stroke-width="1.8" stroke-linecap="round"/><path d="M18 32 L14 47 M21 32 L25 47" stroke="#1b2b3f" stroke-width="4.6" stroke-linecap="round"/><path d="M12.4 47.5 h4.4 M23.4 47.5 h4.4" stroke="#0e1722" stroke-width="3.2" stroke-linecap="round"/><rect x="9" y="15" width="9" height="15" rx="4" fill="#f2bf3b"/><path d="M14 16 Q20 11.5 25 16 L25 33 Q19.500 35.500 14 33 Z" fill="#d8392f"/><path class="cl-arm" d="M23 18 L30 24" stroke="#b92c24" stroke-width="4.4" stroke-linecap="round"/><circle cx="20" cy="8.600" r="4.700" fill="#e9ae90"/><path d="M15 8 a5 5 0 0 1 10 0 q-5 -1.800 -10 0 Z" fill="#13694d"/><circle cx="20" cy="2.800" r="1.700" fill="#f4f6f3"/></g></svg>`;
  let climbLive = null; const climbStop = () => { if (climbLive) { climbLive.destroy(); climbLive = null; } };
  // Puts the live mountain in `scene`. The still picture stays behind it until it is ready, or for good if WebGL is missing.
  function mountain(scene, at, view) {
    const man = scene.querySelector(".cl-climber"), flags = [...scene.querySelectorAll(".cl-flag")];
    const load = window.CLIMB ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = "climb/climb.js"; s.onload = ok; s.onerror = no; document.head.append(s); });
    let want = at; const api = { go: (v) => { want = v; if (climbLive && climbLive.host === scene) climbLive.go(v); } };
    load.then(() => { if (!scene.isConnected) return; climbStop(); const c = window.CLIMB.mount(scene, { climb: at, view, frame: (f) => {
      man.style.transform = `translate(${f.climber.x.toFixed(1)}px,${f.climber.y.toFixed(1)}px)`; man.classList.toggle("walk", f.moving);
      flags.forEach((e, i) => { e.style.transform = `translate(${f.camps[i].x.toFixed(1)}px,${f.camps[i].y.toFixed(1)}px)`; }); } });
      if (c) { c.host = scene; climbLive = c; if (want !== at) c.go(want); } }).catch(() => {});
    return api;
  }
  const sceneHtml = (flags = 3) => `<div class="cl-scene" aria-hidden="true"><picture class="cl-still"><source media="(max-aspect-ratio: 1/1)" srcset="climb/tall.webp"><img src="climb/wide.webp" alt=""></picture>${Array.from({ length: flags }, (_, i) => `<span class="cl-flag f${i + 1}"><i></i></span>`).join("")}<span class="cl-climber">${CLIMBER}</span></div>`;

  function landing() {
    const X = TX(), h = HX(), lg = S.lang === "cy" ? "cy" : "en", img = (n, alt) => `<img src="img/${lg}/${n}.webp" alt="${alt}" loading="lazy" width="800" onerror="this.closest('.hr-shot').remove()">`;
    const known = onboarded(), pct = known ? coursePct() : 0;
    app.innerHTML = `
      <section class="cl${known ? " known" : ""}">
        ${sceneHtml()}<div class="cl-shade" aria-hidden="true"></div>
        <div class="cl-in"><div class="cl-copy">
          <h1>${known ? h.back : X.landTitle2}</h1>
          <p class="cl-sub">${known ? esc(h.prog(subjName(subjObj(), S.year), Math.round(pct * 100))) : X.landSub2}</p>
          <div class="cl-cta">${known ? `<a class="btn gorse lg" href="#cwrs">${h.cont}</a><button class="btn glass lg" type="button" data-cl="start">${h.go}</button>` : `<button class="btn gorse lg" type="button" data-cl="start">${h.go}</button><button class="btn glass lg" type="button" data-cl="pick">${h.pick}</button>`}</div>
          <p class="cl-note">${h.note} ${X.builtBy}.</p>
        </div><div class="cl-card" hidden></div></div>
      </section>
      ${homeCourses()}
      <section class="play"><h2>${h.playT}</h2><p>${h.playP}</p>
        <div class="play-tabs" role="tablist">${h.tabs.map(([k, n], i) => `<button type="button" role="tab" data-play-tab="${k}" aria-selected="${i === 0}">${n}</button>`).join("")}</div>
        <div class="play-box" aria-live="polite"><p class="play-load">${h.load}</p></div></section>
      <section class="how">
        <h2>${X.howTitle}</h2><p>${X.howSub}</p>
        ${X.how.map(([a, b], i) => `<div class="howrow"><div class="hr-text"><span class="hr-n">${i + 1}</span><h3>${a}</h3><p>${b}</p></div><div class="hr-shot">${img(["how-learn", "how-practise", "how-progress"][i], a)}</div></div>`).join("")}
      </section>
      <section class="subjects"><p class="facts">${h.facts.split(". ").map((x, i, a) => `<span>${x}${i < a.length - 1 ? "." : ""}</span>`).join(" ")}</p>
        <h2>${X.subjTitle}</h2><p>${X.subjSub}</p>
        <div class="subj-strip">${SUBJECTS.map((s) => { const on = s.live && s.live.length; return `<span class="sbadge${on ? " live" : ""}" style="--sc:${s.c}"><i>${esc(s.m)}</i>${esc((S.lang === "cy" ? s.cy : s.en)[0])}${on ? "" : ` <small>${X.soon}</small>`}</span>`; }).join("")}</div>
      </section>`;
    math(app); document.body.classList.add("is-home");
    const sec = app.querySelector(".cl"), copy = sec.querySelector(".cl-copy"), card = sec.querySelector(".cl-card");
    const mt = mountain(sec.querySelector(".cl-scene"), known ? pct : 0, (w) => (w > 900 ? [.36, 0, .40, 0] : sec.classList.contains("asking") ? [0, .50, .46, 1] : [-.02, -.42, .70, 0]));
    const flag = (n) => sec.querySelectorAll(".cl-flag").forEach((e, i) => e.classList.toggle("on", i < n));
    flag(Math.floor(pct * 3 + 1e-6));
    const show = (html) => { copy.hidden = true; card.hidden = false; card.innerHTML = html; sec.classList.add("asking"); if (climbLive) climbLive.refresh(); const f = card.querySelector("button"); if (f) f.focus({ preventScroll: true }); };
    const shut = () => { copy.hidden = false; card.hidden = true; sec.classList.remove("asking", "top"); mt.go(known ? pct : 0); flag(Math.floor(pct * 3 + 1e-6)); };
    const x = `<button type="button" class="cl-x" data-cl="close" aria-label="${h.close}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
    let lv = null, n = 0;
    const ask = () => { const q = CLIMBQ[lv][n]; show(`${x}<p class="cl-k">${esc(L(q.t))}, ${h.of(n + 1).toLowerCase()}</p><h2>${esc(L(q.q))}</h2><div class="cl-opts">${q.o.map((o, i) => `<button type="button" data-ans="${i}">${esc(L(o))}</button>`).join("")}</div><div class="cl-why" aria-live="polite"></div>`); };
    const toCourses = () => sec.parentElement.querySelector(".hcourses").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    sec.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
      const c = b.dataset.cl;
      if (c === "start") { n = 0; mt.go(0); flag(0); sec.classList.remove("top"); show(`${x}<h2>${h.ask}</h2><div class="cl-opts two"><button type="button" data-lv="g">${X.lvG}</button><button type="button" data-lv="a">${X.lvA}</button></div>`); }
      else if (c === "pick") toCourses();
      else if (c === "close") { shut(); sec.querySelector("[data-cl=start]").focus({ preventScroll: true }); }
      else if (b.dataset.lv) { lv = b.dataset.lv; n = 0; ask(); }
      else if (b.dataset.ans) { const q = CLIMBQ[lv][n], ok = +b.dataset.ans === q.k, why = card.querySelector(".cl-why");
        if (!ok) { b.classList.add("no"); b.disabled = true; why.innerHTML = `<p><b>${h.wrong}</b></p>`; return; }
        b.classList.add("yes"); card.querySelectorAll("[data-ans]").forEach((o) => { o.disabled = true; }); n++; mt.go(n / 3); flag(n);
        why.innerHTML = `<p><b>${h.right}</b> ${esc(L(q.w))}</p><button type="button" class="btn gorse" data-cl="next">${n < 3 ? h.next : h.last} ${I.arrow}</button>`; why.lastChild.focus({ preventScroll: true }); }
      else if (c === "next") { if (n < 3) return ask(); sec.classList.add("top"); if (!known) hcPick.lv = lv; const old = app.querySelector(".hcourses"); if (old && !known) old.outerHTML = homeCourses();
        show(`${x}<h2>${h.topT}</h2><p class="cl-p">${h.topP}</p><div class="cl-cta"><button type="button" class="btn gorse lg" data-cl="pick">${known ? X.myCourses : h.pick}</button><button type="button" class="btn glass lg" data-cl="start">${h.again}</button></div>`); } });
    playBox(h);
  }
  // Live diagrams on the home page. Their files load only when you scroll near them.
  function playBox(h) {
    const box = app.querySelector(".play-box"), tabs = [...app.querySelectorAll("[data-play-tab]")];
    const D = { seren: [["ix-phys"], "curve", "starlife"], calon: [["ix-bio", "ix-bio-organs"], "label", "heart"], atom: [["ix-chem"], "curve", "atom"], ymennydd: [["ix-psych"], "label", "brain"] };
    const got = (playBox.got = playBox.got || {});
    const js = (f) => { const u = "content/" + f + ".js"; if (got[f]) return got[f]; if (document.querySelector(`script[src^="${u}"]`)) return Promise.resolve(); return got[f] = new Promise((ok, no) => { const s = document.createElement("script"); s.src = u; s.async = false; s.onload = ok; s.onerror = () => { delete got[f]; s.remove(); no(); }; document.head.append(s); }); };
    let cur = null;
    const open = async (k) => { cur = k; tabs.forEach((b) => b.setAttribute("aria-selected", b.dataset.playTab === k)); const [fs, ix, id] = D[k], sub = h.tabs.find((x) => x[0] === k)[2];
      try { await js("ix-kit"); for (const f of fs) await js(f); await js("ix-real"); if (window.IXREAL) window.IXREAL(); } catch (e) { return box.closest(".play").remove(); }
      if (cur !== k || !box.isConnected) return; box.innerHTML = `<p class="play-sub">${esc(sub)}</p><div class="ix" data-ix="${ix}" data-ixd="${id}"></div>`; interactive(box); };
    tabs.forEach((b) => { b.onclick = () => open(b.dataset.playTab); });
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { io.disconnect(); if (!cur) open("seren"); } }, { rootMargin: "500px" }); io.observe(box);
  }

  function privacyView() {
    const X = TX();
    app.innerHTML = `<section class="privacy"><h1>${X.privTitle}</h1>${X.privBody.map(([h, p]) => `<h2>${h}</h2><p>${esc(p)}</p>`).join("")}</section>`;
  }

  // Courses on the home page: your own (with progress) or, before you have any, every live course one click away.
  function homeCourses() {
    const X = TX(), yo = (y) => YEARS.find((v) => v.id === y), yl = (y) => L([yo(y).cy[0], yo(y).en[0]]), yk = (y) => L([yo(y).cy[1], yo(y).en[1]]).replace(" · ", ", ");
    const mine = S.courses.filter((c) => SUBJECTS.some((x) => x.id === c.s && x.live && x.live.includes(c.y)));
    const card = (c) => { const so = SUBJECTS.find((x) => x.id === c.s), pct = Math.round(coursePctFor(c.s, c.y) * 100), act = c.s === S.subject && c.y === S.year;
      return `<a class="hcourse${act ? " act" : ""}" href="#cwrs" data-hs="${c.s}" data-hy="${c.y}" style="--sc:${so.c}">
        <span class="cicon">${esc(so.m)}</span><span class="hc-t"><b>${esc(subjName(so, c.y))}</b><small>${esc(yl(c.y))}, ${esc(yk(c.y))}</small></span>
        <span class="hc-p"><span class="bar"><i style="width:${pct}%"></i></span><em>${pct}%</em></span>
        <span class="hc-go">${X.open} ${I.arrow}</span></a>`; };
    // The topic you were last on, as a square at the start of your courses.
    const lt = mine.length && S.lastTopic && findTopic(...S.lastTopic.split("/")), lso = lt && SUBJECTS.find((x) => x.id === lt.unit.subj);
    const cont = lt && lso ? (() => { const ly = (S.courses.find((c) => c.s === lt.unit.subj) || {}).y || S.year, pct = lt.q.length ? Math.round(lt.q.filter(qDone).length / lt.q.length * 100) : 0;
      return `<a class="hcont" href="#${tkey(lt)}" style="--sc:${lso.c}"><span class="cicon">${esc(lso.m)}</span><span class="hct-go">${I.right}</span>
        <small>${X.leftOff}</small><b>${esc(L([lt.cy, lt.en]))}</b><em>${esc(subjName(lso, ly))}, ${esc(yl(ly))}</em><span class="bar"><i style="width:${pct}%"></i></span></a>`; })() : "";
    return `<section class="hcourses">
      <div class="hc-head"><div><span class="hc-step">${mine.length ? X.hcMineTag : X.hcPickTag}</span><h2>${mine.length ? X.myCourses : X.hcPick}</h2>
        <p class="muted">${mine.length ? X.hcMineSub : X.hcPickSub}</p></div>
        ${mine.length ? `<a class="btn plain" href="#blwyddyn">+ ${X.addCourse}</a>` : ""}</div>
      ${mine.length ? `<div class="hc-grid">${cont + mine.map(card).join("")}</div>` : pickSteps()}</section>`;
  }
  // Before you have a course: GCSE or A level, then the year, then the subjects for that year.
  const hcPick = { lv: null, y: null };
  function pickSteps() {
    const X = TX(), yo = (y) => YEARS.find((v) => v.id === y), yl = (y) => L([yo(y).cy[0], yo(y).en[0]]);
    const lvName = (lv) => lv === "g" ? X.lvG : X.lvA, back = `<button type="button" class="hc-back" data-hback="1">${I.left} ${X.back}</button>`;
    if (!hcPick.lv) return `<p class="hc-q">${X.hcLvQ}</p><div class="hc-steps two">${["g", "a"].map((lv) => `<button type="button" class="hc-big" data-hlv="${lv}"><b>${lvName(lv)}</b><small>${lv === "g" ? X.lvGsub : X.lvAsub}</small></button>`).join("")}</div>`;
    const ys = hcPick.lv === "g" ? [10, 11] : [12, 13];
    if (!hcPick.y) return `${back}<span class="hc-crumb">${lvName(hcPick.lv)}</span><p class="hc-q">${X.whichYear}</p><div class="hc-steps two">${ys.map((y) => `<button type="button" class="hc-big" data-hyr="${y}"><b>${esc(yl(y))}</b><small>${esc(L([yo(y).cy[2], yo(y).en[2]]))}</small></button>`).join("")}</div>`;
    const list = SUBJECTS.filter((so) => so.live && so.live.includes(hcPick.y));
    return `${back}<span class="hc-crumb">${lvName(hcPick.lv)}, ${esc(yl(hcPick.y))}</span><p class="hc-q">${X.whichSubject}</p><div class="hc-steps list">${list.map((so) => `<a class="hsrow" href="#cwrs" data-hs="${so.id}" data-hy="${hcPick.y}" style="--sc:${so.c}"><span class="cicon">${esc(so.m)}</span><b>${esc(subjName(so, hcPick.y))}</b><span class="hc-go">${I.right}</span></a>`).join("")}</div>`;
  }
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-hlv], [data-hyr], [data-hback]"); if (!b) return;
    if (b.dataset.hlv) hcPick.lv = b.dataset.hlv; else if (b.dataset.hyr) hcPick.y = +b.dataset.hyr; else if (hcPick.y) hcPick.y = null; else hcPick.lv = null;
    const sec = $(".hcourses"); if (!sec) return; const top = sec.getBoundingClientRect().top;
    sec.outerHTML = homeCourses(); const n = $(".hcourses"); if (n && top < 0) n.scrollIntoView({ block: "start" });
    const f = n && n.querySelector(".hc-big, .hsrow"); if (f) f.focus({ preventScroll: true }); });
  document.addEventListener("click", (e) => { const a = e.target.closest && e.target.closest("a[data-hs]"); if (!a) return;
    const s = a.dataset.hs, y = +a.dataset.hy; S.subject = s; S.year = y; delete S.pickY;
    if (!S.courses.some((c) => c.s === s && c.y === y)) { const ex = S.courses.find((c) => c.s === s); if (ex) ex.y = y; else S.courses.push({ s, y }); }
    save(); });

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
  function statusOf(tp) { const p = corePct(tp); return p >= 1 ? "ok" : topicPct(tp) > 0 ? "wip" : ""; }
  function pathCard(nt, ns, pct) {
    const X = TX(), nBank = units().reduce((n, u) => n + u.topics.reduce((m, tp) => m + bankItems(tp.id).length, 0), 0);
    const fcAll = allCards(), nCards = fcAll.length, nDue = fcAll.filter((e) => fcDue(e.key)).length;
    const row = (href, ic, t, sub, meta) => `<a href="${href}"><span class="ci">${ic}</span><span><b>${t}</b><small>${sub}</small>${meta ? `<span class="meta">${meta}</span>` : ""}</span><span class="go">${I.right}</span></a>`;
    return `<div class="cpath">${row("#cwrs/gwersi", I.book, X.pathLearn, (S.subject === "physics" || S.subject === "sciphys") ? X.pathLearnSub : /bio|chem/.test(S.subject) ? X.pathLearnSubS : S.subject === "cs" ? X.pathLearnSubC : S.subject === "psych" ? X.pathLearnSubY : S.subject === "econ" ? X.pathLearnSubE : X.pathLearnSubM, X.pathNext(esc(L([nt.cy, nt.en]))))}${row("#cwrs/banc", I.pen, X.pathPrac, X.pathPracSub, X.pathBank(nBank))}${nCards ? row("#cwrs/cardiau", I.cards, X.tabs.cardiau, X.fcPathSub, X.fcPathMeta(nCards, nDue)) : ""}${mocksFor(S.subject).length ? row("#cwrs/ffug", I.list, MX().title, MX().row, (() => { const ms = mocksFor(S.subject), done = ms.filter((p) => ((S.mocks || {})[p.id] || {}).res && S.mocks[p.id].res.length).length; return MX().papers(ms.length, done); })()) : ""}${mocksFor(S.subject, "six").length ? row("#cwrs/6marc", I.pen, MX().sixTitle, MX().sixRow, MX().qs(mocksFor(S.subject, "six").length)) : ""}${row("#cynnydd", I.chart, X.pathProg, X.pathProgSub, X.pathDone(pct))}</div>`;
  }
  function subHead(title, sub, back = "#cwrs", backLabel) {
    return `<div class="shead"><a class="back" href="${back}">${I.left} ${esc(backLabel || subjName(subjObj(), S.year))}</a><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div>`;
  }
  function course(tab, focus) {
    const X = TX(), y = yearOf(), nt = nextTopic(), pct = Math.round(coursePct() * 100), ns = nextStepFor(nt) || "ymarfer";
    if (!tab) {
      // Subject hub: nothing but the four ways in.
      app.innerHTML = `<div class="hub">
        <div class="hubhead hubmt" style="--sc:${subjObj().c}">${sceneHtml()}<div class="cl-shade" aria-hidden="true"></div><span class="hubtags"><span class="hubtag">${esc(L([y.cy[0], y.en[0]]))}</span><span class="hubtag">${esc(L([y.cy[1], y.en[1]]).replace(" · ", ", "))}</span><span class="hubtag">${X.wjec}</span></span><h1>${esc(subjName(subjObj(), S.year))}</h1>
          <div class="hubbar"><span class="bar"><i style="width:${pct}%"></i></span><small>${X.pathDone(pct)}</small></div></div>
        ${pathCard(nt, ns, pct)}</div>`;
      { const hh = app.querySelector(".hubmt"), cp = coursePct(); hh.querySelectorAll(".cl-flag").forEach((e, i) => e.classList.toggle("on", cp >= (i + 1) / 3 - 1e-6)); mountain(hh.querySelector(".cl-scene"), cp, (w) => (w > 700 ? [.46, .02, .42, 0] : [.42, .02, .50, 0])); }
      return;
    }
    const heads = { gwersi: [X.pathLearn, X.learnSub], banc: [X.pathPrac, X.pathPracSub], cardiau: [X.tabs.cardiau, X.fcSub] };
    app.innerHTML = `${subHead(...heads[tab])}<div id="cpane"></div>`;
    const pane = $("#cpane");
    if (tab === "banc") return bankTab(pane);
    if (tab === "cardiau") { if (!allCards().length) { location.hash = "#cwrs"; return; } return cardsArea(pane); }
    let n = 0, h = `<a class="controw" href="#${tkey(nt)}/${ns}"><span><small>${X.contBtn}</small><b>${esc(L([nt.cy, nt.en]))}</b></span><span class="sp"></span><span class="go">${X.steps[ns]} ${I.arrow}</span></a>
      <div class="tools"><label class="search-wrap">${I.search}<input id="tsearch" placeholder="${X.searchPh}" autocomplete="off"></label></div>`;
    units().forEach((u) => {
      h += `<section class="unit-block" style="--uc:${u.colour}" data-u="${u.id}">
        <div class="unit-title"><span class="u-dot"></span><h2>${esc(L([u.cy, u.en]))}</h2>${u.sub ? `<small>(${esc(L(u.sub))})</small>` : ""}<span class="upct">${Math.round(unitPct(u) * 100)}%</span></div><div class="tlist">`;
      groupBySec(u).forEach((g) => {
        if (g.sec) h += `<div class="sec-label">${esc(X.sec[g.sec])}</div>`;
        g.items.forEach((tp) => {
          n++;
          const st = statusOf(tp), p = Math.round(topicPct(tp) * 100), key = tkey(tp);
          h += `<a class="trow2" href="#${key}/${nextStepFor(tp) || "dysgu"}" data-key="${key}" data-name="${esc((tp.cy + " " + tp.en).toLowerCase())}">
            <span class="tnum">${n}</span><span class="tn">${esc(L([tp.cy, tp.en]))}<small>${X.stepDesc.dysgu(lessonParts(tp).length)} · ${X.stepDesc.ymarfer(tp.q.filter(qDone).length, tp.q.length)}</small></span>
            <span class="status">${st === "ok" ? `<span class="done-mark">${I.check} ${X.mastered}</span>` : `<span class="mini"><i style="width:${p}%"></i></span>`}</span><span class="go">${I.right}</span></a>`;
        });
      });
      h += `</div></section>`;
    });
    pane.innerHTML = h;
    const rows = [...pane.querySelectorAll(".trow2")];
    $("#tsearch", pane).oninput = (e) => {
      const f = e.target.value.toLowerCase().trim();
      rows.forEach((r) => r.hidden = !!f && !r.dataset.name.includes(f));
      pane.querySelectorAll(".unit-block").forEach((b) => b.hidden = ![...b.querySelectorAll(".trow2")].some((r) => !r.hidden));
    };
    if (focus) { const el = pane.querySelector(`.trow2[data-key="${focus}"]`); if (el) { requestAnimationFrame(() => el.scrollIntoView({ block: "center" })); el.classList.add("flash"); } }
  }

  // ---------- Topic page ----------
  const STEPS = ["dysgu", "ymarfer"];
  function topicView(tp, step) {
    const X = TX(), u = tp.unit, list = topics(), i = list.indexOf(tp), prev = list[i - 1], next = list[i + 1];
    S.lastTopic = tkey(tp); save();
    const st = statusOf(tp);
    const guide = () => STEPS.map((k, n) => {
      const ok = stepDone(tp, k);
      const d = k === "dysgu" ? X.stepDesc.dysgu(lessonParts(tp).length) : X.stepDesc.ymarfer(tp.q.filter(qDone).length, tp.q.length);
      return `<a class="gstep ${k === step ? "on" : ""} ${ok ? "ok" : ""}" href="#${tkey(tp)}/${k}"><span class="num">${ok ? I.check : n + 1}</span><span><b>${X.steps[k]}</b><small>${d}</small></span></a>`;
    }).join("");
    app.innerHTML = `<div style="--uc:${u.colour}">
      <div class="tlayout">
        <div>
          <div class="shead slim"><a class="back" href="#cwrs/gwersi/${tkey(tp)}">${I.left} ${X.pathLearn} · ${esc(subjName(subjObj(), S.year))}</a></div>
          <div class="thead"><div class="kicker">${tp.sec ? esc(X.sec[tp.sec]) : esc(L([u.cy, u.en]))}</div><h1>${esc(L([tp.cy, tp.en]))}</h1>
            <span class="mstate ${st}">${st === "ok" ? I.check + " " + X.mastered : st === "wip" ? X.inprog : X.notStarted}</span></div>
          <nav class="mtabs">${STEPS.map((k) => `<a class="${k === step ? "on" : ""}" href="#${tkey(tp)}/${k}">${X.steps[k]}</a>`).join("")}</nav>
          <div class="panel" id="pane"></div>
        </div>
        <aside class="guide"><h3>${X.inTopic}</h3><div id="gsteps">${guide()}</div>
          ${tp.c.length ? `<a class="gbank" href="#cwrs/cardiau" id="gcards">${I.cards} <span><b>${X.tabs.cardiau}</b><small>${X.fcLinkSub(fcKnown(tp), tp.c.length)}</small></span></a>` : ""}
          ${bankItems(tp.id).length ? `<a class="gbank" href="#cwrs/banc" id="gbank">${I.list} <span><b>${X.bankLink}</b><small>${X.bankLinkSub(bankItems(tp.id).length, (() => { let t = 0, c = 0; bankItems(tp.id).forEach((it) => { const r = S.bank[it.id]; if (r) { const n = +r.tries || 0; t += n; c += Math.min(+r.correct || 0, n); }}); return t ? Math.round(c / t * 100) : null; })())}</small></span></a>` : ""}
          <div class="gnav">${prev ? `<a class="btn" href="#${tkey(prev)}">${I.left} ${X.prevT}</a>` : ""}${next ? `<a class="btn" href="#${tkey(next)}">${X.nextT} ${I.right}</a>` : ""}</div></aside>
      </div></div>`;
    const gb = $("#gbank"); if (gb) gb.onclick = () => toBank(tp);
    const gc = $("#gcards"); if (gc) gc.onclick = () => toCards(tp);
    const refreshGuide = () => {
      const g = $("#gsteps"); if (g) g.innerHTML = guide();
      const m = $(".mstate"), s2 = statusOf(tp);
      if (m) { m.className = `mstate ${s2}`; m.innerHTML = s2 === "ok" ? I.check + " " + X.mastered : s2 === "wip" ? X.inprog : X.notStarted; }
    };
    const pane = $("#pane");
    const ctx = { tp, refreshGuide, nextLink: (cur) => nextLink(tp, cur) };
    if (step === "dysgu") lesson(ctx, pane);
    else if (step === "ymarfer") practise(ctx, pane);
    else practise(ctx, pane);
  }
  // Pre-filtered jumps from a topic into the subject-wide bank and flashcards.
  const toBank = (tp) => { S.bf = Object.assign(S.bf || {}, { unit: tp.unit.id, topic: tp.id }); bankSeen = false; save(); };
  const toCards = (tp) => { S.ff = { topic: tp.id }; fcSeen = false; save(); };
  function nextLink(tp, cur) {
    const X = TX(), idx = STEPS.indexOf(cur), list = topics(), nt = list[list.indexOf(tp) + 1];
    if (cur === "ymarfer") {
      const nb = bankItems(tp.id).length, nc = tp.c.length;
      return `<div class="moreafter"><h3>${X.moreTitle}</h3><p class="muted">${X.moreSub}</p><div class="moregrid">
        ${nb ? `<a class="moresq" href="#cwrs/banc" data-jump="bank">${I.list}<b>${X.tabs.banc}</b><small>${X.moreBank(nb)}</small></a>` : ""}
        ${nc ? `<a class="moresq" href="#cwrs/cardiau" data-jump="cards">${I.cards}<b>${X.tabs.cardiau}</b><small>${X.moreCards(nc)}</small></a>` : ""}</div>
        ${nt ? `<a class="morenext" href="#${tkey(nt)}">${X.nextT}: ${esc(L([nt.cy, nt.en]))} ${I.arrow}</a>` : ""}</div>`;
    }
    if (idx < STEPS.length - 1) { const k = STEPS[idx + 1]; return `<div class="nextup"><div><small>${X.nextUp}</small><b>${X.steps[k]}</b></div><a class="btn primary" href="#${tkey(tp)}/${k}">${X.steps[k]} ${I.arrow}</a></div>`; }
    if (nt) return `<div class="nextup"><div><small>${X.nextUp}</small><b>${esc(L([nt.cy, nt.en]))}</b></div><a class="btn primary" href="#${tkey(nt)}">${X.nextT} ${I.arrow}</a></div>`;
    return "";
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
    if (st.key) h += `<div class="keybox"><div class="khead">${X.keyTerms}</div>${st.key.map((k) => `<div class="krow"><b>${md(L([k[0], k[1]]))}${S.lang !== "en" ? ` <span class="eneq" lang="en">${md(k[1])}</span>` : ""}</b><span>${md(L([k[2], k[3]]))}</span></div>`).join("")}</div>`;
    if (st.sym) h += `<div class="symbox"><div class="khead">${X.symbols}</div><table><thead><tr>${X.symH.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${st.sym.map((r) => `<tr><td>${md(r[0])}</td><td>${md(L([r[1], r[2]]))}</td><td>${md(L(r[3]) || "")}</td></tr>`).join("")}</tbody></table></div>`;
    if (st.g) h += figure(st.g, colour);
    if (st.ix) h += `<div class="ix" data-ix="${st.ix}"${st.ixd ? ` data-ixd="${st.ixd}"` : ""}></div>`;
    return h;
  }
  function lessonParts(tp) {
    const Ls = LESSONS[tp.id];
    if (Ls && Ls.parts) return Ls.parts;
    // Older lessons: one note containing every step, with their diagrams attached.
    const steps = (Ls || tp.n.map((n) => ({ r: n }))).map((st, k) => { const gs = (GRAPHS[tp.id] || []).filter((g) => g.step === k); return gs.length ? Object.assign({}, st, { _gs: gs }) : st; });
    return [{ t: [tp.cy, tp.en], steps, legacy: 1 }];
  }
  function lesson(ctx, host) {
    const { tp } = ctx, X = TX(), key = tkey(tp), parts = lessonParts(tp), colour = tp.unit.colour;
    S.lp = S.lp || {};
    let pi = ctx.startAt != null ? ctx.startAt : Math.min(S.les[key] ? 0 : S.lp[key] || 0, parts.length - 1); ctx.startAt = null;
    const secTitle = (st, k, p) => st.h ? L(st.h) : st.ex ? X.secEx : st.mc ? X.secCheck : st.sym && !st.r ? X.symbols : st.key && !st.r ? X.keyTerms : k === 0 ? X.secConcept : st.r && /\$\$/.test(L(st.r)) ? X.secRel : st.r ? X.secKey : "";
    function section(st, k) {
      const num = String(k + 1).padStart(2, "0"), title = secTitle(st, k);
      let body = "";
      if (st.ex) {
        const steps = solutionSteps(st);
        body = `<div class="lbody">${md(L(st.ex))}</div>${st.g ? figure(st.g, colour) : ""}
          <div class="solbox"><div class="solh">${X.solution}</div><ol class="sol">${steps.map((s, j) => `<li${j ? " hidden" : ""}${j === steps.length - 1 ? ' class="final"' : ""}>${md(s)}</li>`).join("")}</ol>
          ${steps.length > 1 ? `<div class="solbtns"><button class="btn ghost" data-more>${X.nextStep} ↓</button><button class="btn plain" data-all>${X.showAll}</button></div>` : ""}</div>`;
      } else if (st.mc) {
        const order = shuffle(st.o.map((o, i) => i));
        body = `<div class="lbody">${md(L(st.mc))}</div>${st.g ? figure(st.g, colour) : ""}<div class="opts">${order.map((i) => `<button class="opt" data-k="${i}"><span class="ot">${md(L(st.o[i]))}</span></button>`).join("")}</div><div class="why" hidden></div>`;
      } else body = stepBody(Object.assign({}, st, { _first: false }), colour);
      if (st._gs) body += st._gs.map((g) => figure(g, colour)).join("");
      return `<section class="nsec ${st.mc ? "check" : ""}" data-k="${k}"><h3 class="nh"><span class="nn">${num}</span>${title ? `<span class="nt">${esc(title)}</span>` : ""}</h3>${body}</section>`;
    }
    function draw() {
      const p = parts[pi], last = pi === parts.length - 1;
      S.lp[key] = pi; save();
      host.innerHTML = `<div class="nhead"><span class="nchip">${X.note(pi + 1, parts.length)}</span><div class="progress"><i style="width:${(pi + 1) / parts.length * 100}%"></i></div>
          ${parts.length > 1 ? `<details class="pmenu"><summary>${I.list} ${X.parts}</summary><div class="pm">${parts.map((q, n) => `<button data-go="${n}"${n === pi ? ' class="on"' : ""}><span>${n + 1}</span>${md(L(q.t))}</button>`).join("")}</div></details>` : ""}</div>
        <article class="lcard lnote"><h2 class="ntitle">${md(L(p.t))}</h2>${p.steps.map(section).join("")}
          <div class="lfoot">${pi > 0 ? `<button class="btn plain" id="lprev">${I.left} ${X.prev}</button>` : ""}<button class="btn primary" id="lnext">${last ? X.finishLesson : X.keepGoing} ${I.arrow}</button></div></article>`;
      math(host); animate(host); interactive(host);
      host.querySelectorAll(".pmenu [data-go]").forEach((b) => b.onclick = () => { pi = +b.dataset.go; draw(); top(); });
      const nb = $("#lnext", host), pb = $("#lprev", host);
      const pending = () => host.querySelectorAll(".nsec.check:not(.done)").length;
      const upd = () => { nb.disabled = pending() > 0; nb.title = nb.disabled ? X.answerChecks : ""; };
      host.querySelectorAll(".solbox").forEach((box) => {
        const items = [...box.querySelectorAll("li")], more = box.querySelector("[data-more]"), all = box.querySelector("[data-all]");
        const done = () => { if (!items.some((x) => x.hidden) && more) { more.remove(); all.remove(); } };
        if (more) more.onclick = () => { const hd = items.find((x) => x.hidden); if (hd) hd.hidden = false; done(); };
        if (all) all.onclick = () => { items.forEach((x) => x.hidden = false); done(); };
      });
      host.querySelectorAll(".nsec.check").forEach((sec) => {
        const st = p.steps[+sec.dataset.k], why = sec.querySelector(".why");
        sec.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
          const ok = +b.dataset.k === st.k;
          b.classList.add(ok ? "ok" : "no");
          why.hidden = false; why.className = `why ${ok ? "good" : "bad"}`;
          why.innerHTML = `<b>${ok ? X.right : X.tryAgain}</b> ${st.w ? md(L(st.w)) : ""}`; math(why);
          if (ok) { sec.querySelectorAll(".opt").forEach((x) => x.disabled = true); sec.classList.add("done"); upd(); }
          else { b.disabled = true; b.classList.add("shake"); }
        });
      });
      upd();
      nb.onclick = () => { if (last) finish(); else { pi++; draw(); top(); } };
      if (pb) pb.onclick = () => { pi--; draw(); top(); };
    }
    const top = () => { const y = host.getBoundingClientRect().top + scrollY - 90; if (scrollY > y) window.scrollTo({ top: y, behavior: "smooth" }); };
    function finish() {
      S.les[key] = 1; S.lp[key] = 0; save(); ctx.refreshGuide();
      host.innerHTML = `<div class="results"><div class="badge">${I.check}</div><h2>${X.lessonDone}</h2><p>${X.lessonDoneSub}</p>
        <div class="row-c"><button class="btn" id="relearn">${I.retry} ${X.restart}</button></div>
        ${parts.length > 1 ? `<div class="revisit"><h3>${X.revisit}</h3>${parts.map((q, n) => `<button class="btn plain" data-go="${n}"><span class="pn">${n + 1}</span>${md(L(q.t))}</button>`).join("")}</div>` : ""}</div>${ctx.nextLink("dysgu")}`;
      math(host); top();
      $("#relearn", host).onclick = () => { ctx.startAt = 0; lesson(ctx, host); };
      host.querySelectorAll(".revisit [data-go]").forEach((b) => b.onclick = () => { ctx.startAt = +b.dataset.go; lesson(ctx, host); });
    }
    draw();
  }

  // ---------- Interactive graphs (lessons) ----------
  // A lesson step with ix: "shm" | "cap" | "field" | "material" shows a widget students can drive, with tasks to answer.
  const IXT = {
    cy: { play: "Chwarae", pause: "Saib", check: "Gwirio", task: "Tasg", right: "Cywir!", notYet: "Ddim eto. Rho gynnig arall.", amp: "Osgled $A$", freq: "Amledd $f$", time: "Amser $t$",
      x: "dadleoliad", v: "cyflymder", a: "cyflymiad", R: "Gwrthiant $R$", C: "Cynhwysiant $C$", charge: "Gwefru", discharge: "Dadwefru", tau: "Cysonyn amser", strain: "Straen", q1: "Gwefr A", q2: "Gwefr B",
      probe: "Cliciwch neu llusgwch ar y diagram i fesur y maes mewn pwynt.", E: "Cryfder maes", V: "Potensial", dir: "Mae'r saeth yn dangos cyfeiriad y grym ar wefr bositif.", mat: { metal: "Metel hydwyth", glass: "Gwydr (brau)", rubber: "Rwber" } },
    en: { play: "Play", pause: "Pause", check: "Check", task: "Task", right: "Correct!", notYet: "Not yet. Try again.", amp: "Amplitude $A$", freq: "Frequency $f$", time: "Time $t$",
      x: "displacement", v: "velocity", a: "acceleration", R: "Resistance $R$", C: "Capacitance $C$", charge: "Charging", discharge: "Discharging", tau: "Time constant", strain: "Strain", q1: "Charge A", q2: "Charge B",
      probe: "Click or drag on the diagram to measure the field at a point.", E: "Field strength", V: "Potential", dir: "The arrow shows the direction of the force on a positive charge.", mat: { metal: "Ductile metal", glass: "Glass (brittle)", rubber: "Rubber" } }
  };
  const ixT = () => IXT[S.lang === "en" ? "en" : "cy"];
  const svgEl = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" class="ixsvg" font-family="Figtree, sans-serif">${inner}</svg>`;
  const slider = (id, label, min, max, step, val, unit) => `<label class="ixs"><span>${md(label)}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><output id="${id}o"></output><small>${unit || ""}</small></label>`;
  function ixTasks(box, tasks, getState) {
    const T = ixT(); let n = 0;
    const host = box.querySelector(".ixtask");
    const show = () => { const t = tasks[n]; host.innerHTML = `<div class="ixth"><span class="ixtl">${T.task} ${n + 1}/${tasks.length}</span> ${md(L(t.q))}</div><div class="ixtb"><button class="btn primary" type="button">${T.check}</button><span class="ixfb"></span></div>`; math(host);
      host.querySelector("button").onclick = () => { const ok = t.ok(getState()), fb = host.querySelector(".ixfb"); fb.className = "ixfb " + (ok ? "good" : "bad"); fb.innerHTML = ok ? `${T.right} ${md(L(t.why))}` : T.notYet; math(fb);
        if (ok && n < tasks.length - 1) { const nx = document.createElement("button"); nx.className = "btn plain"; nx.type = "button"; nx.innerHTML = `${I.arrow}`; nx.onclick = () => { n++; show(); }; fb.appendChild(nx); } }; };
    show();
  }

  function ixSHM(box) {
    const T = ixT(), W = 560, H = 400;
    box.innerHTML = `<div class="ixgrid"><div class="ixplot"></div><div class="ixside">${slider("A", T.amp, 0.4, 1, 0.1, 0.8, "m")}${slider("f", T.freq, 0.2, 1, 0.1, 0.5, "Hz")}${slider("t", T.time, 0, 4, 0.01, 0, "s")}
      <button class="btn" type="button" data-play>${I.retry} ${T.play}</button><div class="ixread"></div></div></div><div class="ixtask"></div>`;
    const $$ = (s) => box.querySelector(s); let playing = false, raf = 0, last = 0;
    const draw = () => {
      const A = +$$("#A").value, f = +$$("#f").value, t = +$$("#t").value, w = 2 * Math.PI * f, Tp = 1 / f;
      $$("#Ao").textContent = A.toFixed(1); $$("#fo").textContent = f.toFixed(1); $$("#to").textContent = t.toFixed(2);
      const x = A * Math.cos(w * t), v = -A * w * Math.sin(w * t), a = -w * w * x, vmax = A * w, amax = w * w * A;
      // spring + mass strip at the top
      const cx = 280 + x * 200, coils = 14; let sp = `M20,60`; for (let i = 1; i <= coils * 2; i++) sp += ` L${20 + (cx - 50 - 20) * i / (coils * 2)},${60 + (i % 2 ? -12 : 12)}`; sp += ` L${cx - 50},60`;
      let s = `<rect x="10" y="20" width="10" height="80" fill="#94a3b8"/><path d="${sp}" fill="none" stroke="#475569" stroke-width="2.5"/><rect x="${cx - 50}" y="32" width="100" height="56" rx="6" fill="var(--brand)"/><text x="${cx}" y="66" text-anchor="middle" fill="#fff" font-weight="700" font-size="14">m</text>
        <line x1="20" y1="94" x2="540" y2="94" stroke="var(--ink)" stroke-width="2"/><line x1="280" y1="96" x2="280" y2="108" stroke="var(--muted)"/><text x="280" y="122" text-anchor="middle" font-size="12" fill="var(--muted)">x = 0</text>
        <line x1="${280 - A * 200}" y1="96" x2="${280 - A * 200}" y2="106" stroke="var(--muted)"/><line x1="${280 + A * 200}" y1="96" x2="${280 + A * 200}" y2="106" stroke="var(--muted)"/>
        <line x1="280" y1="16" x2="${cx}" y2="16" stroke="#0284c7" stroke-width="3" marker-end="url(#ixa1)"/><line x1="${cx}" y1="8" x2="${cx + Math.max(-90, Math.min(90, a / amax * 80))}" y2="8" stroke="#e11d48" stroke-width="3" marker-end="url(#ixa2)"/>`;
      // three graphs
      const gx0 = 60, gw = 470, rows = [[T.x, (u) => A * Math.cos(w * u), A, "#0284c7"], [T.v, (u) => -A * w * Math.sin(w * u), vmax, "#16a34a"], [T.a, (u) => -w * w * A * Math.cos(w * u), amax, "#e11d48"]];
      rows.forEach(([name, fn, mx, col], k) => { const y0 = 165 + k * 80, hh = 30; let d = ""; for (let i = 0; i <= 200; i++) { const u = 4 * i / 200; d += `${i ? "L" : "M"}${gx0 + gw * u / 4},${y0 - fn(u) / mx * hh}`; }
        s += `<line x1="${gx0}" y1="${y0}" x2="${gx0 + gw}" y2="${y0}" stroke="var(--line)"/><line x1="${gx0}" y1="${y0 - hh - 4}" x2="${gx0}" y2="${y0 + hh + 4}" stroke="var(--muted)"/><text x="${gx0 - 8}" y="${y0 + 4}" text-anchor="end" font-size="13" font-weight="700" font-style="italic" fill="${col}">${"xva"[k]}</text>
          <path d="${d}" fill="none" stroke="${col}" stroke-width="2.4"/><circle cx="${gx0 + gw * t / 4}" cy="${y0 - fn(t) / mx * hh}" r="5" fill="${col}" stroke="var(--card)" stroke-width="2"/>`; });
      s += `<line x1="${gx0 + gw * t / 4}" y1="130" x2="${gx0 + gw * t / 4}" y2="${165 + 160 + 36}" stroke="var(--ink)" stroke-dasharray="4 4" opacity=".5"/><text x="${gx0 + gw}" y="${H - 10}" text-anchor="end" font-size="12" fill="var(--muted)">t / s</text>`;
      $$(".ixplot").innerHTML = svgEl(W, H, `<defs><marker id="ixa1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#0284c7"/></marker><marker id="ixa2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#e11d48"/></marker></defs>` + s);
      $$(".ixread").innerHTML = `<div><span style="color:#0284c7">x</span> = ${x.toFixed(2)} m</div><div><span style="color:#16a34a">v</span> = ${v.toFixed(2)} m s⁻¹</div><div><span style="color:#e11d48">a</span> = ${a.toFixed(2)} m s⁻²</div><div class="muted">T = ${Tp.toFixed(2)} s</div>`;
      return { A, f, t, x, v, a, vmax, amax };
    };
    let st = draw();
    box.querySelectorAll("input").forEach((i) => i.oninput = () => { st = draw(); });
    const tick = (now) => { if (!playing || !box.isConnected) return; const dt = last ? (now - last) / 1000 : 0; last = now; const ti = $$("#t"); ti.value = ((+ti.value + dt * 0.6) % 4).toFixed(3); st = draw(); raf = requestAnimationFrame(tick); };
    $$("[data-play]").onclick = () => { playing = !playing; last = 0; $$("[data-play]").innerHTML = `${I.retry} ${playing ? ixT().pause : ixT().play}`; if (playing) raf = requestAnimationFrame(tick); };
    ixTasks(box, [
      { q: ["Symudwch yr amser i foment pan fo'r **buanedd ar ei fwyaf**.", "Move the time to a moment when the **speed is greatest**."], ok: (s) => Math.abs(s.x) < 0.08 * s.A, why: ["Mae buanedd ar ei fwyaf pan fo $x = 0$ (y safle ecwilibriwm).", "Speed is greatest when $x = 0$ (the equilibrium position)."] },
      { q: ["Nawr dewch o hyd i foment pan fo'r **cyflymiad yn fwyaf positif**.", "Now find a moment when the **acceleration is most positive**."], ok: (s) => s.a > 0.92 * s.amax, why: ["Mae $a = -\\omega^2 x$, felly $a$ yw'r mwyaf positif pan fo $x = -A$.", "$a = -\\omega^2 x$, so $a$ is most positive when $x = -A$."] },
      { q: ["Dyblwch yr amledd. Beth sy'n digwydd i'r cyflymiad mwyaf? Gosodwch $f = 1.0$ Hz a $A = 0.5$ m.", "Double the frequency. What happens to the maximum acceleration? Set $f = 1.0$ Hz and $A = 0.5$ m."], ok: (s) => Math.abs(s.f - 1) < 0.01 && Math.abs(s.A - 0.5) < 0.01, why: ["$a_{max} = \\omega^2 A$: dyblu $f$ → $a_{max}$ × 4.", "$a_{max} = \\omega^2 A$: double $f$ → $a_{max}$ × 4."] }
    ], () => st);
  }

  function ixCap(box) {
    const T = ixT(), W = 560, H = 330;
    box.innerHTML = `<div class="ixgrid"><div class="ixplot"></div><div class="ixside">${slider("R", T.R, 1, 100, 1, 20, "kΩ")}${slider("C", T.C, 100, 1000, 50, 500, "μF")}
      <div class="ixseg"><button type="button" data-m="d" class="on">${T.discharge}</button><button type="button" data-m="c">${T.charge}</button></div><div class="ixread"></div></div></div><div class="ixtask"></div>`;
    const $$ = (s) => box.querySelector(s); let mode = "d";
    const draw = () => {
      const R = +$$("#R").value * 1e3, C = +$$("#C").value * 1e-6, tau = R * C, V0 = 12, tmax = 100;
      $$("#Ro").textContent = $$("#R").value; $$("#Co").textContent = $$("#C").value;
      const gx = 56, gy = 290, gw = 480, gh = 240, X = (t) => gx + gw * t / tmax, Y = (v) => gy - gh * v / V0;
      const V = (t) => mode === "d" ? V0 * Math.exp(-t / tau) : V0 * (1 - Math.exp(-t / tau));
      let d = ""; for (let i = 0; i <= 300; i++) { const t = tmax * i / 300; d += `${i ? "L" : "M"}${X(t)},${Y(V(t))}`; }
      let s = "";
      for (let v = 0; v <= 12; v += 3) s += `<line x1="${gx}" y1="${Y(v)}" x2="${gx + gw}" y2="${Y(v)}" stroke="var(--line)"/><text x="${gx - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="12" fill="var(--muted)">${v}</text>`;
      for (let t = 0; t <= tmax; t += 20) s += `<text x="${X(t)}" y="${gy + 18}" text-anchor="middle" font-size="12" fill="var(--muted)">${t}</text>`;
      const vt = V(tau), frac = mode === "d" ? "37%" : "63%";
      if (tau <= tmax) s += `<line x1="${X(tau)}" y1="${gy}" x2="${X(tau)}" y2="${Y(vt)}" stroke="var(--ink)" stroke-dasharray="5 4"/><line x1="${gx}" y1="${Y(vt)}" x2="${X(tau)}" y2="${Y(vt)}" stroke="var(--ink)" stroke-dasharray="5 4"/><circle cx="${X(tau)}" cy="${Y(vt)}" r="5" fill="var(--brand)"/><text x="${X(tau) + 8}" y="${Y(vt) - 8}" font-size="13" font-weight="700" fill="var(--brand)">t = RC · ${frac}</text>`;
      s += `<path d="${d}" fill="none" stroke="var(--brand)" stroke-width="3"/><line x1="${gx}" y1="${gy}" x2="${gx + gw}" y2="${gy}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${gx}" y1="${gy}" x2="${gx}" y2="${gy - gh - 10}" stroke="var(--ink)" stroke-width="1.5"/>
        <text x="${gx + 6}" y="${gy - gh - 2}" font-size="12" font-weight="700" fill="var(--muted)">V / V</text><text x="${gx + gw}" y="${gy + 36}" text-anchor="end" font-size="12" fill="var(--muted)">t / s</text>`;
      $$(".ixplot").innerHTML = svgEl(W, H, s);
      $$(".ixread").innerHTML = `<div>${T.tau}: <b>RC = ${tau.toFixed(1)} s</b></div><div class="muted">${mode === "d" ? "V = V₀e^(−t/RC)" : "V = V₀(1 − e^(−t/RC))"}</div><div class="muted">V₀ = 12 V</div>`;
      return { R, C, tau, mode };
    };
    let st = draw();
    box.querySelectorAll("input").forEach((i) => i.oninput = () => { st = draw(); });
    box.querySelectorAll("[data-m]").forEach((b) => b.onclick = () => { mode = b.dataset.m; box.querySelectorAll("[data-m]").forEach((x) => x.classList.toggle("on", x === b)); st = draw(); });
    ixTasks(box, [
      { q: ["Gosodwch y cysonyn amser i **20 s** union.", "Set the time constant to exactly **20 s**."], ok: (s) => Math.abs(s.tau - 20) < 0.01, why: ["Mae llawer o barau'n gweithio, e.g. $40$ kΩ × $500$ μF. Dim ond y lluoswm $RC$ sy'n bwysig.", "Many pairs work, e.g. $40$ kΩ × $500$ μF. Only the product $RC$ matters."] },
      { q: ["Newidiwch i **wefru**. Ar $t = RC$, pa ganran o $V_0$ sydd ar draws y cynhwysydd? (Edrychwch ar y label, yna dewiswch wefru.)", "Switch to **charging**. At $t = RC$, what percentage of $V_0$ is across the capacitor? (Look at the label, then select charging.)"], ok: (s) => s.mode === "c", why: ["$1 - e^{-1} = 0.63$, felly 63%. Wrth ddadwefru, mae 37% ar ôl.", "$1 - e^{-1} = 0.63$, so 63%. When discharging, 37% is left."] }
    ], () => st);
  }

  function ixField(box) {
    const T = ixT(), W = 560, H = 360, k = 1;
    box.innerHTML = `<div class="ixgrid"><div class="ixplot ixfield"></div><div class="ixside">
      <label class="ixs"><span>${T.q1}</span><select id="q1"><option value="2">+2</option><option value="1" selected>+1</option><option value="-1">−1</option><option value="-2">−2</option></select></label>
      <label class="ixs"><span>${T.q2}</span><select id="q2"><option value="2">+2</option><option value="1">+1</option><option value="-1" selected>−1</option><option value="-2">−2</option><option value="0">0</option></select></label>
      <div class="ixread"></div><p class="muted ixnote">${T.probe}<br>${T.dir}</p></div></div><div class="ixtask"></div>`;
    const $$ = (s) => box.querySelector(s); const P = [[190, 180], [370, 180]]; let probe = [280, 90];
    const field = (x, y, q) => { let ex = 0, ey = 0, V = 0; P.forEach(([px, py], i) => { if (!q[i]) return; const dx = x - px, dy = y - py, r2 = dx * dx + dy * dy, r = Math.sqrt(r2); ex += q[i] * dx / (r2 * r); ey += q[i] * dy / (r2 * r); V += q[i] / r; }); return [ex, ey, V]; };
    const draw = () => {
      const q = [+$$("#q1").value, +$$("#q2").value]; let s = "";
      // equipotentials: sample V on a grid and draw contour dots (marching-squares-lite)
      const levels = [-0.03, -0.016, -0.009, 0.009, 0.016, 0.03], step = 4;
      levels.forEach((lv) => { let d = ""; for (let x = 0; x < W; x += step) for (let y = 0; y < H; y += step) { const a = field(x, y, q)[2] - lv, b = field(x + step, y, q)[2] - lv, c = field(x, y + step, q)[2] - lv; if (a * b < 0) { const t = a / (a - b); d += `M${x + t * step},${y}h0.1`; } if (a * c < 0) { const t = a / (a - c); d += `M${x},${y + t * step}h0.1`; } }
        s += `<path d="${d}" stroke="${lv > 0 ? "#fb7185" : "#60a5fa"}" stroke-width="2.2" opacity=".75" stroke-linecap="round" fill="none"/>`; });
      // field lines from positive charges (or from negative ones traced backwards if none positive)
      const src = P.map((p, i) => [p, q[i]]).filter(([, qq]) => qq > 0), dirSign = src.length ? 1 : -1, seeds = src.length ? src : P.map((p, i) => [p, q[i]]).filter(([, qq]) => qq < 0);
      seeds.forEach(([[px, py], qq]) => { const n = 10 * Math.abs(qq); for (let j = 0; j < n; j++) { const ang = 2 * Math.PI * (j + 0.5) / n; let x = px + 14 * Math.cos(ang), y = py + 14 * Math.sin(ang), d = `M${x},${y}`; let mid = null;
        for (let it = 0; it < 600; it++) { const [ex, ey] = field(x, y, q), m = Math.hypot(ex, ey); if (!m) break; x += dirSign * 3 * ex / m; y += dirSign * 3 * ey / m; d += `L${x.toFixed(1)},${y.toFixed(1)}`; if (it === 40) mid = [x, y, dirSign * ex / m, dirSign * ey / m]; if (x < -20 || x > W + 20 || y < -20 || y > H + 20 || P.some(([a, b], i) => q[i] && Math.hypot(x - a, y - b) < 10 && it > 3)) break; }
        s += `<path d="${d}" fill="none" stroke="var(--ink)" stroke-opacity=".55" stroke-width="1.4"/>`;
        if (mid) { const [mx, my, ux, uy] = mid; s += `<path d="M${mx + 6 * ux},${my + 6 * uy} L${mx - 4 * ux - 4 * uy},${my - 4 * uy + 4 * ux} L${mx - 4 * ux + 4 * uy},${my - 4 * uy - 4 * ux}z" fill="var(--ink)" fill-opacity=".6"/>`; } } });
      P.forEach(([px, py], i) => { if (!q[i]) return; const c = q[i] > 0 ? "#e11d48" : "#2563eb"; s += `<circle cx="${px}" cy="${py}" r="${12 + 3 * Math.abs(q[i])}" fill="${c}" stroke="#fff" stroke-width="2"/><text x="${px}" y="${py + 5}" text-anchor="middle" fill="#fff" font-weight="800" font-size="15">${q[i] > 0 ? "+" : "−"}</text>`; });
      const [ex, ey, V] = field(probe[0], probe[1], q), m = Math.hypot(ex, ey), L0 = Math.max(16, Math.min(72, 20 + 13 * Math.log10(m / 1e-5)));
      s += `<circle cx="${probe[0]}" cy="${probe[1]}" r="5" fill="#f59e0b" stroke="#fff" stroke-width="2"/>` + (m ? `<line x1="${probe[0]}" y1="${probe[1]}" x2="${probe[0] + L0 * ex / m}" y2="${probe[1] + L0 * ey / m}" stroke="#f59e0b" stroke-width="3.5" marker-end="url(#ixf)"/>` : "");
      $$(".ixplot").innerHTML = svgEl(W, H, `<defs><marker id="ixf" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#f59e0b"/></marker></defs><rect width="${W}" height="${H}" fill="var(--card)"/>` + s);
      $$(".ixread").innerHTML = `<div>${T.E}: <b>${(m * 1e4).toFixed(2)}</b> <span class="muted">(rel.)</span></div><div>${T.V}: <b>${(V * 100).toFixed(2)}</b> <span class="muted">(rel.)</span></div>`;
      return { q, E: m, V, probe };
    };
    let st = draw();
    box.querySelectorAll("select").forEach((i) => i.onchange = () => { st = draw(); });
    const plotEl = $$(".ixplot"); let drag = false;
    const at = (ev) => { const svg = plotEl.querySelector("svg"), r = svg.getBoundingClientRect(), pt = ev.touches ? ev.touches[0] : ev; probe = [(pt.clientX - r.left) / r.width * W, (pt.clientY - r.top) / r.height * H]; st = draw(); };
    plotEl.addEventListener("pointerdown", (e) => { drag = true; at(e); }); plotEl.addEventListener("pointermove", (e) => { if (drag) at(e); }); window.addEventListener("pointerup", () => { drag = false; });
    ixTasks(box, [
      { q: ["Gyda $+1$ a $-1$, rhowch y pwynt mesur hanner ffordd rhwng y gwefrau. I ba gyfeiriad mae'r maes yn pwyntio?", "With $+1$ and $-1$, put the probe halfway between the charges. Which way does the field point?"], ok: (s) => s.q[0] === 1 && s.q[1] === -1 && Math.abs(s.probe[0] - 280) < 25 && Math.abs(s.probe[1] - 180) < 25, why: ["O'r wefr bositif tuag at y negatif: dyna gyfeiriad y grym ar wefr bositif.", "From the positive charge towards the negative: the direction of the force on a positive charge."] },
      { q: ["Newidiwch B i $+1$. Dewch o hyd i bwynt lle mae cryfder y maes yn sero.", "Change B to $+1$. Find a point where the field strength is zero."], ok: (s) => s.q[0] === 1 && s.q[1] === 1 && s.E < 0.4e-4, why: ["Hanner ffordd rhwng dwy wefr hafal o'r un arwydd, mae'r meysydd yn canslo ($E = 0$), ond nid yw'r potensial yn sero: mae potensialau'n adio fel sgalarau.", "Halfway between two equal like charges the fields cancel ($E = 0$), but the potential is not zero: potentials add as scalars."] }
    ], () => st);
  }

  function ixMaterial(box) {
    const T = ixT(), W = 560, H = 330, mats = {
      metal: { f: (e) => e <= 3 ? 2.4 * e : e <= 7 ? 7.2 + 2 * (1 - Math.exp(-(e - 3) / 0.83)) : 7.2 + 2 * (1 - Math.exp(-4 / 0.83)) - 0.3 * (e - 7) ** 2, end: 9,
        regions: [[0, 3, ["**Ardal elastig (deddf Hooke):** diriant ∝ straen. Mae'r bondiau rhwng atomau'n ymestyn ychydig; tynnwch y llwyth ac mae'n dychwelyd yn llwyr. Graddiant = modwlws Young.", "**Elastic region (Hooke's law):** stress ∝ strain. Bonds between atoms stretch a little; remove the load and it returns completely. Gradient = Young modulus."]],
          [3, 3.9, ["**Terfan cyfrannedd, terfan elastig a phwynt ildio:** mae dadleoliadau'n dechrau symud. Ar ôl hyn, mae rhywfaint o'r estyniad yn barhaol.", "**Limit of proportionality, elastic limit and yield point:** dislocations start to move. After this, some of the extension is permanent."]],
          [3.9, 7, ["**Anffurfiad plastig:** mae rhesi o atomau'n llithro dros ei gilydd drwy ddadleoliadau. Mae'r wifren yn ymestyn llawer am ychydig mwy o ddiriant.", "**Plastic deformation:** rows of atoms slide over each other via dislocations. The wire stretches a lot for a little more stress."]],
          [7, 9, ["**Diriant torri uchaf, yna gyddfu:** mae'r wifren yn culhau mewn un man ac yn torri.", "**Ultimate tensile stress, then necking:** the wire narrows at one point and breaks."]]] },
      glass: { f: (e) => 3.6 * e, end: 2.2, regions: [[0, 2.2, ["**Elastig nes torri:** dim dadleoliadau i symud (amorffaidd), felly dim anffurfiad plastig. Mae crac bach ar yr arwyneb yn lledu ac mae'n torri'n sydyn.", "**Elastic until it snaps:** no dislocations to move (amorphous), so no plastic deformation. A tiny surface crack spreads and it breaks suddenly."]]] },
      rubber: { f: (e) => 0.9 * e - 0.05 * e * e + 0.012 * e ** 3 * (e > 6 ? 1 : 0.2), end: 9, regions: [[0, 6, ["**Cadwyni'n sythu:** mae cadwyni polymer hir sydd wedi'u plygu'n sythu, felly mae'n ymestyn yn hawdd (graddiant bach).", "**Chains straighten:** long tangled polymer chains straighten out, so it stretches easily (small gradient)."]], [6, 9, ["**Cadwyni'n syth:** nawr mae'r bondiau eu hunain yn ymestyn, felly mae'n mynd yn llawer anystwythach.", "**Chains straight:** now the bonds themselves stretch, so it becomes much stiffer."]]] }
    };
    box.innerHTML = `<div class="ixgrid"><div class="ixplot"></div><div class="ixside"><div class="ixseg col">${Object.keys(mats).map((k, i) => `<button type="button" data-mat="${k}"${i ? "" : ' class="on"'}>${T.mat[k]}</button>`).join("")}</div>${slider("e", T.strain, 0, 9, 0.05, 1, "")}<div class="ixread ixregion"></div></div></div><div class="ixtask"></div>`;
    const $$ = (s) => box.querySelector(s); let mk = "metal";
    const draw = () => {
      const M = mats[mk], eMax = M.end, e = Math.min(+$$("#e").value, eMax), gx = 50, gy = 300, gw = 490, gh = 260, X = (v) => gx + gw * v / 10, Y = (v) => gy - gh * v / 10;
      $$("#eo").textContent = e.toFixed(2);
      let d = ""; for (let i = 0; i <= 300; i++) { const v = eMax * i / 300; d += `${i ? "L" : "M"}${X(v)},${Y(M.f(v))}`; }
      const reg = M.regions.find(([a, b]) => e >= a && e <= b) || M.regions[M.regions.length - 1];
      let s = `<rect x="${X(reg[0])}" y="${gy - gh}" width="${X(reg[1]) - X(reg[0])}" height="${gh}" fill="var(--brand)" opacity=".07"/>`;
      s += `<path d="${d}" fill="none" stroke="var(--brand)" stroke-width="3"/><line x1="${gx}" y1="${gy}" x2="${gx + gw}" y2="${gy}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${gx}" y1="${gy}" x2="${gx}" y2="${gy - gh - 10}" stroke="var(--ink)" stroke-width="1.5"/>
        <text x="${gx + 6}" y="${gy - gh}" font-size="12" font-weight="700" fill="var(--muted)">σ</text><text x="${gx + gw}" y="${gy + 20}" text-anchor="end" font-size="12" fill="var(--muted)">ε</text>
        <circle cx="${X(e)}" cy="${Y(M.f(e))}" r="7" fill="#f59e0b" stroke="#fff" stroke-width="2.5"/>`;
      $$(".ixplot").innerHTML = svgEl(W, H, s);
      $$(".ixregion").innerHTML = md(L(reg[2])); math($$(".ixregion"));
      return { mk, e, reg: M.regions.indexOf(reg) };
    };
    let st = draw();
    $$("#e").oninput = () => { st = draw(); };
    box.querySelectorAll("[data-mat]").forEach((b) => b.onclick = () => { mk = b.dataset.mat; box.querySelectorAll("[data-mat]").forEach((x) => x.classList.toggle("on", x === b)); st = draw(); });
    ixTasks(box, [
      { q: ["Ar gyfer y metel, symudwch i'r ardal lle mae'r **anffurfiad yn barhaol** ond cyn y diriant mwyaf.", "For the metal, move into the region where **deformation is permanent** but before the maximum stress."], ok: (s) => s.mk === "metal" && s.reg === 2, why: ["Anffurfiad plastig: dadleoliadau'n symud.", "Plastic deformation: dislocations move."] },
      { q: ["Pa ddefnydd sy'n torri **heb** anffurfiad plastig? Dewiswch ef.", "Which material breaks **without** plastic deformation? Select it."], ok: (s) => s.mk === "glass", why: ["Mae gwydr yn frau: dim dadleoliadau, felly mae craciau'n lledu.", "Glass is brittle: no dislocations, so cracks spread."] }
    ], () => st);
  }

  // ---------- Label the diagram (data in window.IXD, e.g. content/ix-bio.js) ----------
  // Data: { w, h, svg, pins: [[x, y, [cy, en], tx?, ty?], ...] (tx, ty: optional leader-line target), extra: [[cy, en], ...] (distractor labels), intro: [cy, en] }.
  // Tap a numbered point, then tap a label (or the other way round). Check marks every point.
  const LBT = {
    cy: { intro: "Tapiwch rif ar y diagram, yna tapiwch y label cywir.", learn: "Dysgu'r labeli", quiz: "Profi fy hun", check: "Gwirio", reveal: "Dangos yr atebion", reset: "Dechrau eto", score: (a, b) => `${a} allan o ${b} yn gywir.`, all: "Pob un yn gywir!", pick: "Dewiswch label ar gyfer rhif", none: "heb ei labelu" },
    en: { intro: "Tap a number on the diagram, then tap the right label.", learn: "Learn the labels", quiz: "Test myself", check: "Check", reveal: "Show answers", reset: "Start again", score: (a, b) => `${a} out of ${b} correct.`, all: "All correct!", pick: "Choose a label for number", none: "not labelled" }
  };
  function ixLabel(box, D) {
    if (!D) return;
    const T = LBT[S.lang === "en" ? "en" : "cy"], n = D.pins.length;
    const labels = D.pins.map((p) => p[2]).concat(D.extra || []);
    const order = labels.map((_, i) => i).sort((a, b) => (L(labels[a]) > L(labels[b]) ? 1 : -1));
    let mode = "quiz", sel = null, chipSel = null, checked = false; const got = Array(n).fill(null);
    box.innerHTML = `<div class="ixgrid lbgrid"><div class="ixplot lbplot"></div><div class="ixside"><div class="ixseg"><button type="button" data-m="quiz" class="on">${T.quiz}</button><button type="button" data-m="learn">${T.learn}</button></div><p class="ixnote muted lbintro"></p><ol class="lbrows"></ol><div class="lbchips"></div><div class="lbbtns"><button type="button" class="btn primary" data-a="check">${T.check}</button><button type="button" class="btn plain" data-a="reveal">${T.reveal}</button><button type="button" class="btn plain" data-a="reset">${T.reset}</button></div><div class="ixfb lbfb"></div></div></div>`;
    const $$ = (q) => box.querySelector(q);
    const draw = () => {
      const learn = mode === "learn";
      const pr = Math.max(D.pinr || 16, D.w * 12 / Math.max(280, $$(".lbplot").clientWidth || 600)), mg = Math.max(0, pr - (D.pinr || 16));
      let pins = D.pins.filter((p) => p.length > 3).map((p) => `<line x1="${p[0]}" y1="${p[1]}" x2="${p[3]}" y2="${p[4]}" stroke="var(--ink)" stroke-width="1.6" opacity=".75"/><circle cx="${p[3]}" cy="${p[4]}" r="3.2" fill="var(--ink)"/>`).join("");
      D.pins.forEach((p, i) => {
        const st = learn ? "" : checked ? (got[i] === i ? " ok" : " bad") : got[i] !== null ? " done" : "";
        pins += `<g class="lbpin${st}${sel === i ? " sel" : ""}" data-p="${i}" tabindex="0" role="button" aria-label="${i + 1}"><circle cx="${p[0]}" cy="${p[1]}" r="${pr.toFixed(1)}"/><text x="${p[0]}" y="${(p[1] + pr * 0.34).toFixed(1)}" text-anchor="middle" style="font-size:${(pr * 0.95).toFixed(1)}px">${i + 1}</text></g>`;
      });
      $$(".lbplot").innerHTML = `<svg viewBox="${-mg} ${-mg} ${D.w + 2 * mg} ${D.h + 2 * mg}" class="ixsvg" font-family="Figtree, sans-serif">${(window.IXK || {}).defs || ""}${typeof D.svg === "function" ? D.svg((cy, en) => (S.lang === "en" ? en : cy)) : D.svg}${pins}</svg>`;
      $$(".lbintro").innerHTML = md(L(D.intro || [T.intro, T.intro])) + (learn ? "" : ` ${T.intro}`);
      $$(".lbrows").innerHTML = D.pins.map((p, i) => {
        const lab = learn ? md(L(p[2])) : got[i] === null ? `<span class="muted">${T.none}</span>` : md(L(labels[got[i]]));
        const mark = !learn && checked ? (got[i] === i ? ` <span class="lbok">${I.check}</span>` : ` <span class="lbx">✗</span>`) : "";
        return `<li class="${sel === i && !learn ? "sel" : ""}" data-p="${i}"><span class="lbn">${i + 1}</span><span>${lab}${mark}</span></li>`;
      }).join("");
      $$(".lbchips").innerHTML = learn ? "" : order.map((k) => `<button type="button" class="lbchip${chipSel === k ? " on" : ""}${got.includes(k) ? " used" : ""}" data-k="${k}">${md(L(labels[k]))}</button>`).join("");
      $$(".lbbtns").style.display = learn ? "none" : "";
      if (learn) $$(".lbfb").innerHTML = "";
      box.querySelectorAll("[data-p]").forEach((el) => { el.onclick = () => { if (mode === "learn") return; const i = +el.dataset.p; if (chipSel !== null) { put(i, chipSel); chipSel = null; } else sel = i; draw(); }; el.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.onclick(); } }; });
      box.querySelectorAll("[data-k]").forEach((el) => el.onclick = () => { const k = +el.dataset.k; if (sel !== null) { put(sel, k); sel = nextEmpty(sel); } else chipSel = chipSel === k ? null : k; draw(); });
      math(box);
    };
    const put = (i, k) => { const j = got.indexOf(k); if (j > -1) got[j] = null; got[i] = k; checked = false; $$(".lbfb").innerHTML = ""; };
    const nextEmpty = (from) => { for (let d = 1; d <= n; d++) { const j = (from + d) % n; if (got[j] === null) return j; } return null; };
    box.querySelectorAll("[data-m]").forEach((b) => b.onclick = () => { mode = b.dataset.m; box.querySelectorAll("[data-m]").forEach((x) => x.classList.toggle("on", x === b)); sel = null; chipSel = null; draw(); });
    box.querySelector('[data-a="check"]').onclick = () => { checked = true; sel = null; const c = got.filter((g, i) => g === i).length; const fb = $$(".lbfb"); fb.className = "ixfb lbfb " + (c === n ? "good" : "bad"); fb.innerHTML = c === n ? `${I.check} ${T.all}` : T.score(c, n); draw(); };
    box.querySelector('[data-a="reveal"]').onclick = () => { for (let i = 0; i < n; i++) got[i] = i; checked = true; sel = null; $$(".lbfb").innerHTML = ""; draw(); };
    box.querySelector('[data-a="reset"]').onclick = () => { got.fill(null); checked = false; sel = 0; chipSel = null; $$(".lbfb").innerHTML = ""; draw(); };
    sel = 0; draw();
  }

  // ---------- Slider graph (data in window.IXD) ----------
  // Data: { x: [min, max], y: [min, max], xl, yl: [cy, en] axis labels, xt, yt: tick values (optional),
  //   sl: [{ id, l: [cy, en], min, max, step, v, u }], curves: [{ f: (x, p) => y, c, l: [cy, en], dash }],
  //   ghost: (same as curves, drawn faint: e.g. the starting curve), pt: (p) => [x, y] marker, read: (p) => [cy, en] text,
  //   vline: (p) => x, tasks: [{ q, ok: (p) => bool, why }] }. Every slider value is in p by its id.
  function ixCurve(box, D) {
    if (!D) return;
    const W = 560, H = 360, gx = 62, gy = 300, gw = 470, gh = 260;
    const X = (v) => gx + gw * (v - D.x[0]) / (D.x[1] - D.x[0]), Y = (v) => gy - gh * (Math.max(D.y[0], Math.min(D.y[1] * 1.04, v)) - D.y[0]) / (D.y[1] - D.y[0]);
    box.innerHTML = `<div class="ixgrid${D.wide ? " lbgrid" : ""}"><div class="ixplot${D.wide ? " lbplot" : ""}"></div><div class="ixside">${D.sl.map((s) => slider(s.id, L(s.l), s.min, s.max, s.step, s.v, Array.isArray(s.u) ? L(s.u) : s.u || "")).join("")}${D.play ? `<button class="btn" type="button" data-play></button>` : ""}${D.read ? `<div class="ixcard"></div>` : ""}${D.key ? `<div class="ixnote">${D.curves.map((c) => `<span class="ixkey"><i style="background:${c.c || "var(--brand)"}"></i>${md(L(c.l))}</span>`).join(" ")}</div>` : ""}</div></div>${D.tasks ? `<div class="ixtask"></div>` : ""}`;
    const $$ = (q) => box.querySelector(q);
    const ticks = (lo, hi, given) => given || (() => { const r = hi - lo, st = [1, 2, 2.5, 5, 10].map((m) => m * 10 ** Math.floor(Math.log10(r / 5))).find((s) => r / s <= 6); const t = []; for (let v = Math.ceil(lo / st) * st; v <= hi + 1e-9; v += st) t.push(+v.toFixed(6)); return t; })();
    const path = (f, p) => { let d = "", on = false; for (let i = 0; i <= 320; i++) { const x = D.x[0] + (D.x[1] - D.x[0]) * i / 320, y = f(x, p); if (y === null || !isFinite(y)) { on = false; continue; } d += `${on ? "L" : "M"}${X(x).toFixed(1)},${Y(y).toFixed(1)}`; on = true; } return d; };
    const state = () => { const p = {}; D.sl.forEach((s) => { p[s.id] = +$$("#" + s.id).value; }); return p; };
    const draw = () => {
      const p = state();
      D.sl.forEach((s) => { $$(`#${s.id}o`).textContent = s.fmt ? s.fmt(p[s.id]) : p[s.id]; });
      if (D.draw) { $$(".ixplot").innerHTML = svgEl(D.w, D.h, (D.kit === false ? "" : (window.IXK || {}).defs || "") + D.draw(p, (cy, en) => (S.lang === "en" ? en : cy))); if (D.read) { $$(".ixcard").innerHTML = md(L(D.read(p))); math($$(".ixcard")); } return p; }
      let g = "";
      ticks(D.x[0], D.x[1], D.xt).forEach((v) => { g += `<line x1="${X(v)}" y1="${gy}" x2="${X(v)}" y2="${gy - gh}" stroke="var(--line)" stroke-width="1"/><text x="${X(v)}" y="${gy + 17}" text-anchor="middle" font-size="11" fill="var(--muted)">${v}</text>`; });
      ticks(D.y[0], D.y[1], D.yt).forEach((v) => { g += `<line x1="${gx}" y1="${Y(v)}" x2="${gx + gw}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${gx - 7}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${v}</text>`; });
      g += `<line x1="${gx}" y1="${gy}" x2="${gx + gw}" y2="${gy}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${gx}" y1="${gy}" x2="${gx}" y2="${gy - gh}" stroke="var(--ink)" stroke-width="1.5"/>`;
      g += `<text x="${gx + gw}" y="${gy + 36}" text-anchor="end" font-size="12.5" font-weight="600" fill="var(--ink)">${esc(L(D.xl))}</text><text transform="translate(16 ${gy - gh / 2}) rotate(-90)" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)">${esc(L(D.yl))}</text>`;
      (D.ghost || []).forEach((c) => { g += `<path d="${path(c.f, p)}" fill="none" stroke="${c.c || "var(--muted)"}" stroke-width="2" stroke-dasharray="6 5" opacity=".7"/>`; });
      if (D.vline) { const v = D.vline(p); g += `<line x1="${X(v)}" y1="${gy}" x2="${X(v)}" y2="${gy - gh}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 4"/>`; }
      D.curves.forEach((c) => { g += `<path d="${path(c.f, p)}" fill="none" stroke="${c.c || "var(--brand)"}" stroke-width="3"${c.dash ? ' stroke-dasharray="7 5"' : ""}/>`; });
      if (D.pt) { const [a, b] = D.pt(p); g += `<circle cx="${X(a)}" cy="${Y(b)}" r="7" fill="#f59e0b" stroke="#fff" stroke-width="2.5"/>`; }
      $$(".ixplot").innerHTML = svgEl(W, H, g);
      if (D.read) { $$(".ixcard").innerHTML = md(L(D.read(p))); math($$(".ixcard")); }
      return p;
    };
    let st = draw();
    D.sl.forEach((s) => { $$("#" + s.id).oninput = () => { st = draw(); }; });
    // Optional Play button: sweeps one slider through its range (D.play = { id, s: seconds per sweep }).
    if (D.play) { const pb = $$("[data-play]"), el = $$("#" + D.play.id), lab = (on) => { pb.innerHTML = on ? ixT().pause : ixT().play; }; let run = 0, last = 0, acc = 0;
      const tick = (now) => { if (!run || !box.isConnected) { run = 0; return; } const lo = +el.min, hi = +el.max; acc += (hi - lo) * Math.min(0.1, (now - last) / 1000) / D.play.s; last = now; if (acc > hi) acc = lo; el.value = acc; st = draw(); requestAnimationFrame(tick); };
      pb.onclick = () => { run = run ? 0 : 1; lab(run); if (run) { acc = +el.value; last = performance.now(); requestAnimationFrame(tick); } };
      el.addEventListener("pointerdown", () => { run = 0; lab(0); }); lab(0); }
    if (D.tasks) ixTasks(box, D.tasks, () => st);
  }

  window.INTERACTIVE = (root) => root.querySelectorAll(".ix[data-ix]:not(.ready)").forEach((box) => { box.classList.add("ready"); const d = box.dataset.ixd ? (window.IXD || {})[box.dataset.ixd] : null; ({ shm: ixSHM, cap: ixCap, field: ixField, material: ixMaterial, label: (b) => ixLabel(b, d), curve: (b) => ixCurve(b, d) })[box.dataset.ix]?.(box); math(box); });
  function interactive(root) { if (window.INTERACTIVE) window.INTERACTIVE(root); }
  // ---------- Answer checking ----------
  const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
  // Reads what a student typed as a number. Accepts a leading + sign, "x =" prefixes, a trailing unit
  // ("+2e", "9.8 m/s", "45°"), decimal commas, fractions, superscripts and every common standard-form spelling.
  const CORE = /^([+-]?(?:\d+(?:\.\d+)?|\.\d+))(?:(?:[eE]([+-]?\d+))|(?:(?:[x×*·]|\\times)10\^?\{?([+-]?\d+)\}?))?(?:\/([+-]?(?:\d+(?:\.\d+)?|\.\d+)))?(.*)$/;
  function parseAns(s) {
    s = String(s).trim().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g, (c) => SUP[c] ?? "+").replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(/^[^=]*=/, "").replace(/^([+-]?)[£$€]/, "$1");
    // "10,020" and "1,250.50" are thousands separators; otherwise a comma is a decimal comma ("3,5").
    if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?(?![\d,])/.test(s)) s = s.replace(/,(?=\d{3})/g, "");
    if (/^[+-]?\d+,\d+/.test(s) || /^[+-]?,\d/.test(s)) s = s.replace(",", ".");
    const m = s.match(CORE); if (!m) return null;
    const rest = m[5];
    if (rest && !/^[a-zA-Zα-ωΑ-ΩµμΩ°%'"][a-zA-Zα-ωΑ-ΩµμΩ°%/^·.\-+\d()⁻]*$/.test(rest)) return null;
    let v = parseFloat(m[1]);
    const ex = m[2] ?? m[3]; if (ex != null) v *= 10 ** parseInt(ex, 10);
    if (m[4] != null) { const d = parseFloat(m[4]); if (!d) return null; return { v: v / d, sf: 0 }; }
    const digits = m[1].replace(/^[+-]/, "").replace(".", "").replace(/^0+/, "");
    // "3700" could be 2, 3 or 4 s.f.; take the generous reading (trailing zeros not counted, but at least 2).
    const sf = m[1].includes(".") || ex != null ? digits.length : Math.max(Math.min(2, digits.length), digits.replace(/0+$/, "").length);
    return { v, sf: sf || 1 };
  }
  function num(s) { const r = parseAns(s); return r ? r.v : NaN; }
  // strict: the answer must be given to the accuracy asked (rounding questions), so a rougher answer doesn't count.
  // Text answers (binary, hex, a keyword): case and spaces don't matter, and binary or hex may drop leading zeros.
  const isTxt = (a) => { const v = a[1] && a[1].any ? a[1].any[0] : a[1]; return typeof v === "string"; };
  const normTxt = (x) => { let t = String(x).toUpperCase().replace(/[\s,]+/g, "").replace(/^0[BX](?=[0-9A-F])/, ""); if (/^[0-9A-F]+$/.test(t)) t = t.replace(/^0+(?=.)/, ""); return t; };
  const matches = (inp, a, strict) => {
    const r = typeof inp === "object" ? inp : { v: inp, sf: 0 };
    const opts = a[1] && a[1].any ? a[1].any : [a[1]];
    if (opts.some((o) => typeof o === "string")) return opts.some((o) => typeof o === "string" && r && r.raw != null && normTxt(r.raw) === normTxt(o));
    if (!r || !isFinite(r.v)) return false;
    return opts.some((o) => {
      const tol = (a[2] || 0) + 1e-9 * Math.max(1, Math.abs(o));
      if (Math.abs(r.v - o) <= tol) return true;
      // Rounded to fewer significant figures (2 s.f. or more) is fine, as in the exam.
      if (!strict && !(Number.isInteger(o) && Math.abs(o) < 100) && r.sf >= 2 && o && Math.abs(r.v - o) <= 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(o))) - r.sf + 1) * 1.0001) return true;
      return false;
    });
  };
  function mark(q, inputs) {
    const vals = inputs.map((i) => Object.assign({ v: NaN, sf: 0 }, parseAns(i.value), { raw: i.value })), res = vals.map(() => false);
    if (q.u) { const left = q.a.slice(); vals.forEach((v, i) => { const k = left.findIndex((a) => matches(v, a, q.strict)); if (k >= 0) { res[i] = true; left.splice(k, 1); } }); }
    else vals.forEach((v, i) => { res[i] = matches(v, q.a[i], q.strict); });
    return res;
  }
  const solutionSteps = (q) => (q._bank ? q.s || [] : Array.isArray(q.s[0]) && q.s.length === 2 && Array.isArray(q.s[1]) ? L(q.s) : q.s).map(L);

  // ---------- Question bank engine ----------
  // Content files register questions with window.BANK_ADD(topicId, [items]). An item is either a fixed question
  // (same shape as topic questions) or { d, m, gen: (r) => question } which builds a fresh version with new numbers.
  // d = difficulty: 1 foundation, 2 standard, 3 challenging.
  const BANK = window.BANK || {};
  const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  function helpers(seed) {
    const R0 = rng(seed);
    const r = {
      rand: R0,
      int: (a, b) => a + Math.floor(R0() * (b - a + 1)),
      pick: (arr) => arr[Math.floor(R0() * arr.length)],
      step: (a, b, s) => { const n = Math.round((b - a) / s); return +(a + s * Math.floor(R0() * (n + 1))).toFixed(6); },
      shuffle: (arr) => { const x = arr.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(R0() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; }
    };
    return r;
  }
  // Format a number for display inside $…$: 3 s.f. by default, standard form when very large or small.
  function fmt(x, sf = 3) {
    if (!isFinite(x)) return "?";
    if (x === 0) return "0";
    const ax = Math.abs(x);
    if (ax >= 1e5 || ax < 1e-3) { let e = Math.floor(Math.log10(ax)), m = +(x / 10 ** e).toPrecision(sf); if (Math.abs(m) >= 10) { m = +(m / 10).toPrecision(sf); e++; } return `${m.toFixed(Math.max(0, sf - 1))} \\times 10^{${e}}`; }
    const v = +x.toPrecision(sf); return String(v).replace("e+", "e");
  }
  window.FMT = fmt;
  function bankItems(tid) { return (BANK[tid] || []); }
  function instance(item, seed) {
    if (!item.gen) return Object.assign({ _bank: 1, ty: kindOf(item) }, item);
    const r = helpers(seed), q = item.gen(r);
    q.a = (q.a || []).map((a) => [a[0], a[1], a[2] ?? Math.max(1e-9, Math.abs(a[1].any ? a[1].any[0] : a[1]) * 0.006)]);
    return Object.assign({ id: item.id, m: item.m, d: item.d, ty: kindOf(item), _bank: 1, _seed: seed }, q);
  }
  const bankRec = (id) => (S.bank[id] || (S.bank[id] = { tries: 0, correct: 0 }));
  const DIFF = [null, ["Sylfaen", "Foundation"], ["Canolig", "Standard"], ["Heriol", "Challenging"]];
  // Question type: recall (know it), apply (use it in a calculation), eval (interpret data, evaluate, explain).
  const KIND = { recall: ["Cofio", "Recall"], apply: ["Cymhwyso", "Application"], data: ["Data a diagramau", "Data and diagrams"], eval: ["Gwerthuso", "Evaluation"] };
  const kindOf = (it) => it.ty || (it.tbl || it.g || it.pre ? "data" : it.w ? "eval" : it.gen ? "apply" : "recall");
  // Data table in a question or practical: { h: [header…], r: [[cell…]…] }; cells and headers may be [cy, en].
  const dataTable = (t) => t ? `<div class="dtable"><table><thead><tr>${t.h.map((h) => `<th>${md(L(h))}</th>`).join("")}</tr></thead><tbody>${t.r.map((row) => `<tr>${row.map((c) => `<td>${md(L(Array.isArray(c) ? c : String(c)))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";

  // ---------- Units: pick the unit instead of typing it (Physics) ----------
  const splitUnit = (lab) => { const s = String(lab), i = s.lastIndexOf(" / "); return i < 0 ? [s, ""] : [s.slice(0, i), s.slice(i + 3).trim()]; };
  let UNIT_POOL = null;
  function unitPool() {
    if (UNIT_POOL) return UNIT_POOL;
    const set = new Set();
    const add = (lab) => { const u = splitUnit(label(lab))[1]; if (u) set.add(u); };
    ALL_UNITS.filter((u) => u.subj === "physics").forEach((u) => u.topics.forEach((t) => t.q.forEach((q) => (q.a || []).forEach((a) => add(a[0])))));
    ["m", "s", "kg", "N", "J", "W", "Pa", "m s$^{-1}$", "m s$^{-2}$", "N m", "kg m s$^{-1}$", "V", "A", "Ω", "C", "Hz", "K", "N m$^{-1}$", "kg m$^{-3}$", "m$^{2}$", "m$^{3}$", "J s", "eV", "nm", "T", "F", "Wb", "Bq", "s$^{-1}$"].forEach((u) => set.add(u));
    return (UNIT_POOL = [...set]);
  }
  const unitTokens = (u) => String(u).replace(/\$|\^|\{|\}/g, " ").split(/\s+/).filter(Boolean).map((x) => x.replace(/-?\d+$/, ""));
  function unitChoices(correct, seed) {
    const r = helpers(seed), ct = unitTokens(correct);
    const others = unitPool().filter((u) => u !== correct && unitTokens(u).join() !== ct.join());
    const scored = r.shuffle(others).map((u) => [u, unitTokens(u).filter((t) => ct.includes(t)).length]).sort((a, b) => b[1] - a[1]);
    return r.shuffle([correct, ...scored.slice(0, 3).map((x) => x[0])]);
  }
  const usesUnitPicker = (q) => (q._subj || (S.subject === "physics" || S.subject === "sciphys" ? "physics" : "")) === "physics" && !q.a.every((a) => /\/\s*%\s*$/.test(String(a[0]).split("|").pop()));

  // ---------- Progress ----------
  function topicStats(tp) {
    let tries = 0, correct = 0;
    // Saved records can be old or damaged, so read counts defensively: a missing field counts as 0, never NaN.
    const add = (r) => { if (!r) return; const t = +r.tries || 0; tries += t; correct += Math.min(+r.correct || 0, t); };
    tp.q.forEach((q) => add(S.q[q.id]));
    bankItems(tp.id).forEach((it) => add(S.bank[it.id]));
    const acc = tries ? correct / tries : null;
    const level = !tries ? "none" : acc >= 0.8 && tries >= 4 ? "strong" : acc >= 0.55 ? "ok" : "weak";
    return { tries, correct, acc, level };
  }
  function progressView() {
    const X = TX(), ts = topics(), stats = ts.map((tp) => ({ tp, ...topicStats(tp) })), tried = stats.filter((x) => x.tries);
    const tot = tried.reduce((a, x) => a + x.tries, 0), cor = tried.reduce((a, x) => a + x.correct, 0);
    const strong = tried.filter((x) => x.level === "strong").sort((a, b) => b.acc - a.acc).slice(0, 4);
    const weak = tried.filter((x) => x.level !== "strong").sort((a, b) => a.acc - b.acc).slice(0, 4);
    const chip = (x) => `<a class="prchip ${x.level}" href="#${tkey(x.tp)}/ymarfer"><b>${esc(L([x.tp.cy, x.tp.en]))}</b><span>${x.acc == null ? "–" : Math.round(x.acc * 100) + "%"}</span></a>`;
    const bar = (v) => `<span class="bar"><i style="width:${Math.round((Number.isFinite(v) ? v : 0) * 100)}%"></i></span>`;
    app.innerHTML = `<div class="shead slim"><a class="back" href="#cwrs">${I.left} ${esc(subjName(subjObj(), S.year))}</a></div>
      <h1 style="font-size:clamp(1.9rem,4vw,2.5rem);margin:6px 0 4px">${X.prTitle}</h1><p class="muted" style="margin:0 0 20px">${X.prSub}</p>
      <div class="prcards"><div class="prcard"><small>${X.prOverall}</small><b>${Math.round(coursePct() * 100)}%</b>${bar(coursePct())}</div>
        <div class="prcard"><small>${X.prAcc}</small><b>${tot ? Math.round(cor / tot * 100) + "%" : "–"}</b>${bar(tot ? cor / tot : 0)}</div>
        <div class="prcard"><small>${X.prAnswered}</small><b>${tot}</b><span class="muted">${tried.length} / ${ts.length} ${X.topics}</span></div></div>
      <div class="prsplit"><section><h3>${X.prStrong}</h3>${strong.length ? strong.map(chip).join("") : `<p class="muted">${X.prNone}</p>`}</section>
        <section><h3>${X.prWeak}</h3>${weak.length ? weak.map(chip).join("") : `<p class="muted">${X.prNone}</p>`}</section></div>
      ${units().map((u) => `<div class="prunit" style="--uc:${u.colour}"><h2>${esc(L([u.cy, u.en]))}</h2><div class="prtable">
        <div class="prrow head"><span>${X.prTopic}</span><span>${X.prLearn}</span><span>${X.prPractice}</span><span>${X.prAcc}</span><span></span></div>
        ${u.topics.map((tp) => { const x = topicStats(tp), pr = tp.q.length ? tp.q.filter(qDone).length / tp.q.length : 0;
          return `<div class="prrow"><a href="#${tkey(tp)}">${esc(L([tp.cy, tp.en]))}</a><span>${S.les[tkey(tp)] ? I.check : "–"}</span><span>${bar(pr)}</span><span class="lvl ${x.level}">${x.tries ? Math.round(x.acc * 100) + "%" : ""} ${X.prLevel[x.level]}</span><a class="btn plain" href="#${tkey(tp)}/ymarfer">${X.prGo} ${I.arrow}</a></div>`; }).join("")}
      </div></div>`).join("")}
      <div class="resetwrap"><p>${X.prResetSub}</p><button type="button" class="btn danger" id="prReset">${X.prReset}</button></div>`;
    const rb = $("#prReset");
    rb.onclick = () => {
      if (!rb.classList.contains("sure")) { rb.classList.add("sure"); rb.textContent = X.prResetSure; setTimeout(() => { if (rb.isConnected) { rb.classList.remove("sure"); rb.textContent = X.prReset; } }, 5000); return; }
      // Everything you've done goes: answers, lessons and where you were in them, flashcards, bank runs, mocks and filters.
      // Your courses, year, subject and language stay.
      ["q", "les", "lp", "bank", "fc", "cards", "sum", "mocks"].forEach((k) => S[k] = {}); ["lastTopic", "bf", "ff", "bankRuns"].forEach((k) => delete S[k]);
      bankSeen = false; save();
      progressView(); window.scrollTo(0, 0);
      const d = $("#prReset"); if (d) { d.disabled = true; d.textContent = X.prResetDone; }
    };
  }

  // ---------- Question bank tab ----------
  let bankSeen = false; // level/type/status filters start fully on at each visit to the site
  function bankTab(pane) {
    const X = TX(), F = (S.bf = S.bf || { unit: "all", topic: "all" });
    // Level, type and status are toggles that all start switched on: everything shows, and a click takes that group out.
    const ALLF = { diff: [1, 2, 3] };
    const resetToggles = () => Object.keys(ALLF).forEach((k) => F[k] = ALLF[k].slice());
    if (!bankSeen) { resetToggles(); bankSeen = true; }
    Object.keys(ALLF).forEach((k) => { if (!Array.isArray(F[k]) || !F[k].length) F[k] = ALLF[k].slice(); });
    delete F.kind; delete F.status;
    const all = [];
    units().forEach((u) => u.topics.forEach((tp) => bankItems(tp.id).forEach((item) => all.push({ item, tp, u }))));
    const statusOfItem = (id) => { const r = S.bank[id]; return !r || !r.tries ? "new" : r.lastOk ? "ok" : "wrong"; };
    const filtered = () => all.filter((e) => (F.unit === "all" || e.u.id === F.unit) && (F.topic === "all" || e.tp.id === F.topic) && F.diff.includes(e.item.d || 2));
    let shown = 30;
    const unitOpts = `<option value="all">${X.bankAllUnits}</option>` + units().map((u) => `<option value="${u.id}"${F.unit === u.id ? " selected" : ""}>${esc(L([u.cy, u.en]).replace(/:.*/, ""))}</option>`).join("");
    const topicOpts = () => `<option value="all">${X.bankAllTopics}</option>` + units().filter((u) => F.unit === "all" || u.id === F.unit).flatMap((u) => u.topics).filter((tp) => bankItems(tp.id).length).map((tp) => `<option value="${tp.id}"${F.topic === tp.id ? " selected" : ""}>${esc(L([tp.cy, tp.en]))}</option>`).join("");
    const done = all.filter((e) => statusOfItem(e.item.id) === "ok").length;
    const tg = (key, label, name) => `<div class="fgroup"><span>${label}</span><div class="chips">${ALLF[key].map((v) => `<button type="button" class="chip tog${key === "diff" ? " d" + v : ""}${F[key].includes(v) ? " on" : ""}" data-g="${key}" data-v="${v}" aria-pressed="${F[key].includes(v)}">${I.check}<span>${name(v)}</span></button>`).join("")}</div></div>`;
    pane.innerHTML = `<div class="bank">
      <div class="bhead"><div><h2>${X.bankTitle}</h2><p class="muted">${X.bankSub(all.length)}</p></div><div class="bstat"><b>${done}</b><span>/ ${all.length} ${X.bankCorrect}</span></div></div>
      <div class="bfilters">
        <label><span>${X.bankUnit}</span><select id="fU">${unitOpts}</select></label>
        <label><span>${X.bankTopic}</span><select id="fT">${topicOpts()}</select></label>
        ${tg("diff", X.bankDiff, (d) => L(DIFF[d]))}
        <p class="fhint">${X.bankHint} <button type="button" class="linkbtn" id="fReset">${X.bankReset}</button></p>
      </div>
      <div class="bbar"><span id="bcount" class="muted"></span><span class="sp"></span><button class="btn" id="bRand">${I.retry} ${X.bankRandom}</button><button class="btn primary" id="bStart">${X.bankStart} ${I.arrow}</button></div>
      <div class="blist" id="blist"></div><div class="row-c" id="bmore"></div></div>`;
    const draw = () => {
      const list = filtered();
      $("#bcount").textContent = X.bankCount(list.length);
      $("#bStart").disabled = $("#bRand").disabled = !list.length;
      $("#blist").innerHTML = list.length ? list.slice(0, shown).map((e, n) => { const q = instance(e.item, 1), st = statusOfItem(e.item.id);
        return `<button class="brow" data-n="${n}"><span class="bst ${st}">${st === "ok" ? I.check : st === "wrong" ? I.cross : ""}</span><span class="btxt"><span class="bq">${md(L(q.q))}</span><span class="bmeta">${esc(L([e.tp.cy, e.tp.en]))}</span></span><span class="qdiff d${e.item.d || 2}">${L(DIFF[e.item.d || 2])}</span><span class="bm">[${e.item.m}]</span></button>`; }).join("")
        : `<div class="empty"><h3>${X.bankNone}</h3></div>`;
      $("#bmore").innerHTML = list.length > shown ? `<button class="btn" id="bMoreBtn">${X.bankMore(list.length - shown)}</button>` : "";
      if ($("#bMoreBtn")) $("#bMoreBtn").onclick = () => { shown += 30; draw(); };
      math($("#blist"));
      pane.querySelectorAll(".brow").forEach((b) => b.onclick = () => start(list.slice(+b.dataset.n, +b.dataset.n + 10)));
    };
    const start = (entries) => {
      const seedBase = (S.bankRuns = (S.bankRuns || 0) + 1) * 1009; save();
      const qs = entries.map((e, k) => Object.assign(instance(e.item, seedBase + k * 31 + 1), { _topic: e.tp, _unit: e.u, _subj: e.u.subj }));
      pane.innerHTML = `<div class="bankrun"><button class="btn plain" id="bBack">${I.left} ${X.bankBack}</button><div id="brun"></div></div>`;
      $("#bBack").onclick = () => bankTab(pane);
      session(qs, $("#brun"), null, { exam: true, onDone: () => bankTab(pane) });
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    $("#fU").onchange = (e) => { F.unit = e.target.value; F.topic = "all"; $("#fT").innerHTML = topicOpts(); save(); shown = 30; draw(); };
    $("#fT").onchange = (e) => { F.topic = e.target.value; save(); shown = 30; draw(); };
    pane.querySelectorAll(".chip[data-g]").forEach((b) => b.onclick = () => {
      const g = b.dataset.g, v = g === "diff" ? +b.dataset.v : b.dataset.v, on = F[g].includes(v);
      if (on && F[g].length === 1) { F[g] = ALLF[g].slice(); pane.querySelectorAll(`.chip[data-g="${g}"]`).forEach((x) => { x.classList.add("on"); x.setAttribute("aria-pressed", "true"); }); }
      else { F[g] = on ? F[g].filter((x) => x !== v) : [...F[g], v]; b.classList.toggle("on", !on); b.setAttribute("aria-pressed", String(!on)); }
      save(); shown = 30; draw();
    });
    $("#fReset").onclick = () => { F.unit = "all"; F.topic = "all"; resetToggles(); save(); bankTab(pane); };
    $("#bStart").onclick = () => start(filtered().slice(0, 10));
    $("#bRand").onclick = () => start(helpers(Date.now() % 1e9).shuffle(filtered()).slice(0, 10));
    draw();
  }

  // ---------- Practice ----------
  // A hint is free to see, but a question answered with one comes back at the end without it, and only
  // hint-free correct answers count towards mastering the topic. A first wrong answer gives the hint and one retry.
  function practise(ctx, pane) {
    const { tp } = ctx, X = TX();
    pane.innerHTML = (S.les[tkey(tp)] ? "" : `<div class="nextup" style="margin:0 0 16px;background:var(--warn-bg)"><span>${X.learnFirst}</span><a class="btn" href="#${tkey(tp)}/dysgu">${X.steps.dysgu} ${I.arrow}</a></div>`)
      + `<div class="pintro"><b>${X.pIntroT}</b><p>${X.pIntro}</p></div><div id="sess"></div>`;
    const ordered = tp.q.map((q, i) => [q, i]).sort((a, b) => a[0].m - b[0].m || a[1] - b[1]).map((x) => x[0]);
    // Guided practice: the topic's core questions, then extra questions from the bank (easier first) with fresh numbers each time.
    const seed = (S.bankRuns = (S.bankRuns || 0) + 1) * 7919; save();
    const extra = bankItems(tp.id).filter((it) => (it.d || 2) <= 2).sort((a, b) => (a.d || 2) - (b.d || 2));
    const picks = helpers(seed).shuffle(extra).slice(0, Math.max(0, 6 - tp.q.length)).sort((a, b) => (a.d || 2) - (b.d || 2)).map((it, k) => Object.assign(instance(it, seed + k * 17), { _subj: tp.unit.subj }));
    session(ordered.map((q) => Object.assign(q, { _subj: tp.unit.subj })).concat(picks), $("#sess", pane), ctx);
  }

  function session(qs, host, ctx, opts = {}) {
    const X = TX(), tp = ctx && ctx.tp, exam = !!opts.exam;
    const queue = qs.map((q) => ({ q, mode: "new" })), total = qs.length, pushes = {}, helped = new Set();
    let done = 0, firstRight = 0, i = 0;
    const t0 = Date.now();
    host.innerHTML = `<div class="sbar"><div class="progress"><i style="width:0"></i></div><span class="stepn"></span></div><div id="qhost"></div>`;
    const bar = $(".progress i", host), stepn = $(".stepn", host), qhost = $("#qhost", host);
    let qno = 0;
    const requeue = (q, mode) => { pushes[q.id] = (pushes[q.id] || 0) + 1; if (pushes[q.id] <= 2) { queue.push({ q, mode }); return true; } return false; };
    const setBar = () => { bar.style.width = `${(done / total) * 100}%`; stepn.textContent = X.ofDone(done, total); };
    setBar();

    function show() {
      if (i >= queue.length) return finish();
      const { q, mode } = queue[i], u = q._unit || (tp && tp.unit);
      let attempt = 0, usedHint = false, picked = null;
      qhost.style.setProperty("--uc", u ? u.colour : "var(--brand)");
      delete q._selfOk;
      const body = q.w ? `<div class="wans"><textarea id="wtext" rows="5" placeholder="${esc(X.wPh)}"></textarea><small class="muted">${X.wNote}</small></div>` : q.o
        ? `<div class="opts" role="radiogroup">${shuffle(q.o.map((_, k) => k)).map((k) => `<button class="opt" role="radio" aria-checked="false" data-k="${k}"><span class="ot">${md(L(q.o[k]))}</span></button>`).join("")}</div>`
        : `<div class="fields">${q.a.map((a, k) => { const [ql, un] = splitUnit(label(a[0])), pick = un && usesUnitPicker(q);
            return `<div class="field${pick ? " hasunit" : ""}"><label for="f${k}">${md((pick ? ql : label(a[0])) || X.answer)}</label><input id="f${k}" inputmode="${isTxt(a) ? "text" : "decimal"}" autocapitalize="off" autocomplete="off" spellcheck="false"${pick ? ` data-unit="${esc(un)}"` : ""}>${pick ? `<div class="unitpick" role="radiogroup" aria-label="${X.unitWord}">${unitChoices(un, (q._seed || 7) + k * 13 + q.id.length).map((u) => `<button type="button" role="radio" aria-checked="false" data-u="${esc(u)}">${md(u)}</button>`).join("")}</div>` : ""}</div>`; }).join("")}</div>`;
      qno++; window.__curQ = q;
      qhost.innerHTML = `<div class="qcard">
        <div class="qhead"><span class="qnum">${X.qWord} ${qno}</span>${q._topic ? `<span class="qtopic">${esc(L([q._topic.cy, q._topic.en]))}</span>` : ""}${mode === "clean" && !exam ? `<span class="prove">${X.noHintNow}</span>` : ""}${q.d ? `<span class="qdiff d${q.d}">${L(DIFF[q.d])}</span>` : ""}${q.ty ? `<span class="qkind k-${q.ty}">${L(KIND[q.ty])}</span>` : ""}${q._bank && q.gen !== undefined ? "" : ""}<span class="qmarks">[${q.m}]</span></div>
        ${q.pre ? `<details class="qpre" open><summary>${L(q.pre.t)}</summary>${q.pre.aim ? `<p>${md(L(q.pre.aim))}</p>` : ""}${q.pre.svg ? `<div class="qsvg">${q.pre.svg}</div>` : ""}${q.pre.m ? `<ol>${q.pre.m.map((x) => `<li>${md(L(x))}</li>`).join("")}</ol>` : ""}</details>` : ""}<div class="qtext">${md(L(q.q))}</div>${q.g ? figure(q.g, u ? u.colour : "#4338ca") : ""}${dataTable(q.tbl)}${body}${!q.o && !q.w && q.a.some((a) => { const v = Math.abs(a[1].any ? a[1].any[0] : a[1]); return v !== 0 && (v < 1e-3 || v >= 1e5); }) ? `<p class="hintnote" style="margin:8px 0 0">${X.sfNote}</p>` : ""}
        <div id="hintHost"></div><div id="fb"></div>
        <div class="qfoot">${mode === "clean" || exam || !q.h ? "" : `<button class="btn ghost" id="hintBtn" type="button" title="${esc(X.hintNote)}">${I.bulb} ${X.hint}</button>`}<span class="sp"></span><button class="btn primary" id="checkBtn" disabled>${X.check}</button></div>
        ${mode === "clean" || exam || !q.h ? "" : `<p class="hintnote qnote">${X.hintNote}</p>`}</div>`;
      math(qhost);
      const checkBtn = $("#checkBtn", qhost), hintHost = $("#hintHost", qhost);
      const inputs = [...qhost.querySelectorAll("input")], opts = [...qhost.querySelectorAll(".opt")];
      const wtext = $("#wtext", qhost);
      const refresh = () => { checkBtn.disabled = q.w ? wtext.value.trim().length < 15 || wtext.readOnly : q.o ? picked === null : !inputs.some((x) => x.value.trim()) || inputs.some((x) => x.dataset.unit && x.value.trim() && !x.dataset.pick); };
      qhost.querySelectorAll(".unitpick").forEach((g) => { const inp = g.parentElement.querySelector("input"); g.querySelectorAll("button").forEach((b) => b.onclick = () => { if (inp.readOnly) return; g.querySelectorAll("button").forEach((x) => { x.classList.remove("sel"); x.setAttribute("aria-checked", "false"); }); b.classList.add("sel"); b.setAttribute("aria-checked", "true"); inp.dataset.pick = b.dataset.u; inp.classList.remove("ok", "no"); refresh(); }); });
      inputs.forEach((inp) => inp.addEventListener("input", () => { inp.classList.remove("ok", "no"); refresh(); }));
      if (wtext) { wtext.addEventListener("input", refresh); wtext.focus({ preventScroll: true }); }
      opts.forEach((b) => b.onclick = () => { if (b.disabled) return; opts.forEach((x) => { x.classList.remove("sel"); x.setAttribute("aria-checked", "false"); }); b.classList.add("sel"); b.setAttribute("aria-checked", "true"); picked = +b.dataset.k; refresh(); });
      if (inputs[0]) inputs[0].focus({ preventScroll: true });
      const showHint = () => { usedHint = true; const hb = $("#hintBtn", qhost); if (hb) hb.disabled = true; hintHost.innerHTML = `<div class="hintbox"><div class="fbh">${I.bulb} ${X.hintH}</div><div>${md(L(q.h))}</div></div>`; math(hintHost); };
      const hb = $("#hintBtn", qhost); if (hb) hb.onclick = showHint;

      checkBtn.onclick = () => {
        let ok;
        if (q.w && q._selfOk === undefined) {
          // Self-marking against the mark scheme: tick each point the answer makes.
          wtext.readOnly = true; checkBtn.disabled = true;
          const need = q.need || Math.min(q.m, q.ms.length);
          hintHost.innerHTML = `<div class="msbox"><div class="fbh">${X.msH}</div><p class="muted">${X.msSub(need)}</p>${q.ms.map((m, k) => `<label class="mspt"><input type="checkbox" data-k="${k}"><span>${md(L(m))}</span></label>`).join("")}<div class="msfoot"><button class="btn primary" type="button" id="msDone">${X.msDone}</button></div></div>`;
          math(hintHost); reveal(hintHost);
          $("#msDone", qhost).onclick = () => { const n = hintHost.querySelectorAll(".mspt input:checked").length; hintHost.querySelectorAll(".mspt input").forEach((x) => x.disabled = true); $("#msDone", qhost).remove();
            q._selfOk = n >= need; q._selfNote = X.msScore(n, q.ms.length) + (q.m >= 4 ? " " + X.msMark(Math.min(n, q.m), q.m) : ""); checkBtn.disabled = false; checkBtn.onclick(); };
          return;
        }
        if (q.w) ok = q._selfOk;
        else if (q.o) ok = picked === q.k;
        else { const res = mark(q, inputs), unitBad = inputs.map((inp) => !!(inp.dataset.unit && inp.dataset.pick !== inp.dataset.unit)); res.forEach((v, k) => { if (unitBad[k]) res[k] = false; }); q._unitNote = unitBad.some((x, k) => x && mark(q, inputs)[k]); ok = res.every(Boolean);
          inputs.forEach((inp, k) => { const g = inp.parentElement.querySelector(".unitpick"); if (g && res[k]) g.querySelectorAll("button").forEach((b) => b.disabled = true); }); inputs.forEach((inp, k) => { inp.classList.remove("ok", "no"); inp.classList.add(res[k] ? "ok" : "no"); if (res[k]) inp.readOnly = true; }); }
        const rec = q._bank ? bankRec(q.id) : (S.q[q.id] || (S.q[q.id] = { tries: 0, correct: 0, clean: 0 }));
        if (rec.clean === undefined) rec.clean = rec.correct;
        rec.tries++; rec.last = Date.now(); if (q._bank) rec.lastOk = !!ok;
        checkBtn.hidden = true;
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
        if (attempt === 1 && !exam && !q.w) {
          if (q.o) { const b = opts.find((x) => +x.dataset.k === picked); if (b) { b.classList.add("no"); b.disabled = true; b.classList.remove("sel"); } picked = null; }
          showHint();
          return openRetry(() => { checkBtn.hidden = false; refresh(); const f = inputs.find((x) => !x.readOnly); if (f) f.focus({ preventScroll: true }); });
        }
        if (q.o) opts.forEach((b) => { b.disabled = true; if (+b.dataset.k === q.k) b.classList.add("ok"); });
        inputs.forEach((x) => x.readOnly = true);
        if (exam || !requeue(q, "again")) done++;
        setBar();
        openSheet(q, false);
      };
    }
    const fbBtn = (label, cls, fn) => { const foot = $(".qfoot", qhost), nb = document.createElement("button"); nb.className = `btn ${cls}`; nb.id = "nextBtn"; nb.innerHTML = label; foot.appendChild(nb); nb.focus({ preventScroll: true }); nb.onclick = () => { nb.remove(); fn(); }; };
    const reveal = (el) => { const r = el.getBoundingClientRect(); if (r.bottom > innerHeight - 20) el.scrollIntoView({ behavior: "smooth", block: "center" }); };
    function openRetry(cb) {
      const fb = $("#fb", qhost);
      fb.innerHTML = `<div class="fb warn"><div class="fbh">${I.retry} ${X.retryTitle}</div><p>${X.retrySub}</p></div>`;
      fbBtn(`${X.tryAgain}`, "primary", () => { fb.innerHTML = ""; cb(); });
      reveal(fb);
    }
    function openSheet(q, ok, note = "") {
      const fb = $("#fb", qhost), steps = solutionSteps(q).map((s) => `<li>${md(s)}</li>`).join("");
      const hb = $("#hintBtn", qhost); if (hb) hb.disabled = true;
      fb.innerHTML = `<div class="fb ${ok ? "good" : "bad"}"><div class="fbh">${ok ? I.check : I.cross} ${ok ? X.correct : X.wrong}</div>
        ${q.w ? `<p><b>${q._selfNote}</b></p>` : ""}${note ? `<p>${note}</p>` : ""}${!ok && q._unitNote ? `<p><b>${X.unitWrong}</b></p>` : ""}${ok ? "" : `<p>${exam ? X.examWrong : X.wrongSub}</p>`}
        <details class="worked"${ok && !q.w ? "" : " open"}><summary>${q.w ? X.model : X.worked}</summary><ol>${steps}</ol></details></div>`;
      math(fb);
      fbBtn(`${X.next} ${I.arrow}`, "primary", () => { i++; show(); window.scrollTo({ top: Math.min(scrollY, host.getBoundingClientRect().top + scrollY - 90), behavior: "smooth" }); });
      reveal(fb);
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
        <div class="row-c"><button class="btn" id="againBtn">${opts.exam ? I.left + " " + X.bankBack : I.retry + " " + X.again}</button></div></div>${ctx ? ctx.nextLink("ymarfer") : ""}`;
      math(host);
      $("#againBtn", host).onclick = () => (opts.onDone ? opts.onDone() : route());
      if (ctx) ctx.refreshGuide();
    }
    show();
  }

  // ---------- Flashcards (subject-wide, with spaced repetition) ----------
  let fcSeen = false;
  const FC_GAP = [0, 1, 3, 7, 14, 30];
  function cardsArea(pane) {
    const X = TX(), all = allCards(), t = today();
    // Due cards first (lowest box first), then new cards in course order, then the rest.
    const ordered = (list) => { const rank = (e) => { const r = fcRec(e.key); return !r ? 1 : r.due <= t ? 0 : 2; };
      return list.map((e, i) => [e, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || ((fcRec(a[0].key) || {}).b || 0) - ((fcRec(b[0].key) || {}).b || 0) || a[1] - b[1]).map((x) => x[0]); };
    // Arriving from a topic's practice page: go straight into that topic's cards.
    const F = S.ff || {}; if (F.topic && !fcSeen) { fcSeen = true; const list = all.filter((e) => e.tp.id === F.topic); S.ff = {}; save(); if (list.length) return runCards(pane, ordered(list)); }
    fcSeen = true;
    const nDue = all.filter((e) => fcDue(e.key)).length, nKnow = all.filter((e) => fcStatus(e.key) === "know").length;
    let h = `<div class="fcarea"><div class="fcstats"><div><b>${all.length}</b><small>${X.fcTotal}</small></div><div><b>${nDue}</b><small>${X.fcDueN}</small></div><div><b>${nKnow}</b><small>${X.fcKnownN}</small></div></div>`;
    units().forEach((u) => {
      const tps = u.topics.filter((tp) => tp.c.length); if (!tps.length) return;
      h += `<section class="fcunit" style="--uc:${u.colour}"><div class="unit-title"><span class="u-dot"></span><h2>${esc(L([u.cy, u.en]))}</h2><button type="button" class="linkbtn fcall" data-u="${u.id}">${X.fcUnitAll}</button></div><div class="fctopics">`;
      tps.forEach((tp) => { const k = tp.c.filter((_, j) => fcStatus(fcKey(tp, j)) === "know").length;
        h += `<button class="fctopic" style="--uc:${u.colour}" data-t="${tp.id}"><span class="u-dot"></span><span class="tn">${esc(L([tp.cy, tp.en]))}</span><span class="mini"><i style="width:${Math.round(k / tp.c.length * 100)}%"></i></span><small>${k}/${tp.c.length}</small></button>`; });
      h += `</div></section>`;
    });
    pane.innerHTML = h + `</div>`;
    pane.querySelectorAll(".fctopic").forEach((b) => b.onclick = () => runCards(pane, ordered(all.filter((e) => e.tp.id === b.dataset.t))));
    pane.querySelectorAll(".fcall").forEach((b) => b.onclick = () => runCards(pane, ordered(all.filter((e) => e.u.id === b.dataset.u)).slice(0, 30)));
  }
  function runCards(pane, queue) {
    const X = TX(), tally = [0, 0, 0], again = new Set(), rated = new Set();
    let pos = 0;
    window.scrollTo({ top: 0, behavior: "smooth" });
    const draw = () => {
      if (pos >= queue.length) {
        pane.innerHTML = `<div class="results"><div class="badge">${I.check}</div><h2>${X.fcDone}</h2><p class="muted">${X.fcRes(tally[2], tally[1], tally[0])}</p>
          <div class="row-c"><button class="btn" id="fcBack">${I.left} ${X.fcBack}</button></div></div>`;
        $("#fcBack").onclick = () => cardsArea(pane); return;
      }
      const e = queue[pos], c = e.c;
      pane.innerHTML = `<div class="bankrun"><button class="btn plain" id="fcExit">${I.left} ${X.fcBack}</button>
        <div class="deck"><div class="deckhead"><span>${X.fcOf(pos + 1, queue.length)}</span><span class="fctag" style="--uc:${e.u.colour}"><span class="u-dot"></span>${esc(L([e.tp.cy, e.tp.en]))}</span></div>
        <div class="deckbar"><i style="width:${Math.round(pos / queue.length * 100)}%"></i></div>
        <div class="flip ready" id="flip" tabindex="0" role="button" aria-label="${X.fcFlip}"><div class="inner">
          <div class="face"><div>${md(L([c[0], c[1]]))}</div><small class="fchint">${X.fcFlip}</small></div>
          <div class="face back"><div>${md(L([c[2], c[3]]))}</div></div></div></div>
        <div class="fcrate" hidden><span>${X.fcQ}</span><div class="row"><button class="btn bad" data-r="0">${X.fcNo}</button><button class="btn mid" data-r="1">${X.fcClose}</button><button class="btn good" data-r="2">${X.fcKnow}</button></div>
          ${again.size ? "" : `<small class="muted">${X.fcNoNote}</small>`}</div></div></div>`;
      math(pane);
      $("#fcExit").onclick = () => cardsArea(pane);
      const fl = $("#flip"), rate = $(".fcrate");
      const flip = () => { fl.classList.toggle("on"); rate.hidden = false; };
      fl.onclick = flip; fl.onkeydown = (ev) => { if (ev.key === " " || ev.key === "Enter") { ev.preventDefault(); flip(); } };
      rate.querySelectorAll("[data-r]").forEach((b) => b.onclick = () => {
        const r = +b.dataset.r, S0 = (S.fc = S.fc || {}), old = S0[e.key] || { b: 0 };
        const nb = r === 2 ? Math.min(5, old.b + 1) : r === 1 ? Math.max(1, Math.min(old.b, 2)) : 0;
        S0[e.key] = { b: nb, due: today() + (r === 2 ? FC_GAP[nb] : r === 1 ? 1 : 0), r };
        save();
        if (!rated.has(e.key)) { rated.add(e.key); tally[r]++; }
        if (r === 0 && !again.has(e.key)) { again.add(e.key); queue.push(e); }
        pos++; draw();
      });
    };
    draw();
  }

  // ---------- Glossary ----------
  function glossary() {
    const X = TX(), G = (S.subject === "physics" || S.subject === "sciphys" ? window.GLOSSARY_P : S.subject === "chemistry" || S.subject === "scichem" ? window.GLOSSARY_C : S.subject === "biology" || S.subject === "scibio" ? window.GLOSSARY_B : S.subject === "cs" ? window.GLOSSARY_CS : S.subject === "psych" ? window.GLOSSARY_PS : S.subject === "econ" ? window.GLOSSARY_EC : window.GLOSSARY) || [];
    app.innerHTML = `<div class="shead"><h1>${X.gloss}</h1></div><p class="muted">${X.glossSub}</p>
      <input class="search" id="q" placeholder="${X.searchWord}" autocomplete="off"><div class="gloss" id="g"></div>`;
    const draw = (f = "") => { f = f.toLowerCase(); $("#g").innerHTML = G.filter((r) => !f || r[0].toLowerCase().includes(f) || r[1].toLowerCase().includes(f)).map((r) => `<div class="term"><b>${esc(S.lang === "cy" ? r[0] : r[1])}</b><span>${esc(S.lang === "cy" ? r[1] : r[0])}</span></div>`).join(""); };
    $("#q").oninput = (e) => draw(e.target.value); draw();
  }

  // ---------- Router ----------
  document.addEventListener("click", (e) => {
    const sq = e.target.closest && e.target.closest("[data-jump]"), tp = sq && S.lastTopic && findTopic(...S.lastTopic.split("/"));
    if (tp) (sq.dataset.jump === "bank" ? toBank : toCards)(tp);
  });
  document.addEventListener("click", (e) => { const a = e.target.closest && e.target.closest("a[href^='#']"); if (a && a.getAttribute("href") === location.hash && !e.defaultPrevented) { e.preventDefault(); route(); } });
  // ---------- Mock exams (Arholiadau ffug) ----------
  // Original papers in WJEC style (content/mocks-*.js). Typed numbers and tick-box parts are marked automatically;
  // written answers and the 6-mark QER are self-marked against the mark scheme. Progress lives in S.mocks[id].
  const MOCKS = window.MOCKS || [];
  const mocksFor = (subj, kind = "mock") => MOCKS.filter((p) => p.subj === subj && (p.kind || "mock") === kind && (S.year < 12 ? !!p.gcse : !p.gcse && (S.year === 13 || p.as)));
  const mockBase = (p) => (p && p.kind === "six" ? "#cwrs/6marc" : "#cwrs/ffug");
  const MX = () => L([{
    sixIntro: "Ticiwch bob pwynt o'r cynllun marcio sydd yn eich ateb. Mae eich marc yn ymddangos ar y gwaelod.", perPoint: (m) => `Ticiwch bob pwynt sydd yn eich ateb (1 marc yr un, hyd at ${m}):`, yourMark: "Eich marc", sixTitle: "Cwestiynau 6 marc", sixSub: "Cwestiynau ymateb estynedig (AYE) fel y rhai yn yr arholiad. Ysgrifennwch eich ateb, yna marciwch ef yn erbyn y cynnwys dangosol a'r lefelau.", sixRow: "Ymarfer y cwestiynau ysgrifennu hir", qs: (n) => `${n} cwestiwn`,
    tickInd: "Ticiwch bob pwynt sydd yn eich ateb:", suggest: (l, a, b) => `Mae hyn yn awgrymu Lefel ${l} (${a}–${b} marc). Dewiswch y marc uchaf os yw eich ateb yn glir ac wedi'i drefnu'n dda, a'r isaf os nad yw.`, suggest0: "Ticiwch y pwyntiau sydd yn eich ateb i weld pa lefel sy'n debygol.", model: "Ateb enghreifftiol", level: "Lefel", lvl: (l) => `Lefel ${l}`,
    title: "Arholiadau ffug", sub: "Papurau gwreiddiol yn arddull CBAC, wedi'u hamseru ac wedi'u marcio. Nid papurau CBAC go iawn yw'r rhain.",
    row: "Papurau llawn wedi'u hamseru, yn arddull CBAC", papers: (n, d) => `${n} papur · ${d} wedi'u gwneud`, marks: (n) => `${n} marc`, mins: (n) => n >= 60 ? `${Math.floor(n / 60)} awr${n % 60 ? ` ${n % 60} munud` : ""}` : `${n} munud`,
    start: "Dechrau", cont: "Parhau", review: "Gweld y marcio", again: "Dechrau eto", againSure: "Cliciwch eto i ddileu eich atebion", best: (s, t) => `Gorau: ${s}/${t}`,
    rules: ["Atebwch bob cwestiwn. Mae'r marciau ar gyfer pob rhan mewn cromfachau.", "Teipiwch atebion rhifiadol yn y blychau; dangoswch eich gwaith ar bapur.", "Pan fyddwch chi'n gorffen, byddwch chi'n marcio eich atebion ysgrifenedig yn erbyn y cynllun marcio. Byddwch yn onest!"],
    need: "Bydd angen:", kit: { pen: "beiro", paper: "papur ar gyfer eich gwaith cyfrifo", calc: "cyfrifiannell", nocalc: "dim cyfrifiannell: papur heb gyfrifiannell yw hwn", data: "Llyfryn Data CBAC", formula: "Llyfryn Fformiwlâu CBAC", tables: "tablau ystadegol", eqns: "y rhestr hafaliadau (mae'r hafaliadau sydd eu hangen yn y cwestiynau; g = 10 N/kg)" },
    warn: "Mae'r amserydd yn dechrau cyn gynted ag y byddwch chi'n pwyso'r botwm isod. Os byddwch chi'n gadael y dudalen hon (neu'n ei hail-lwytho) cyn gorffen, bydd eich atebion yn cael eu colli a bydd rhaid i chi ddechrau eto.",
    lost: "Cafodd eich ymgais ddiwethaf ei chlirio oherwydd i chi adael y papur cyn gorffen.", begin: "Dechrau'r amserydd",
    qer: (q) => `Bydd ansawdd yr ymateb estynedig (AYE) yn cael ei asesu yng nghwestiwn ${q}.`,
    timer: "Amser ar ôl", timeUp: "Amser ar ben", q: (n) => `Cwestiwn ${n}`, yours: "Eich ateb", none: "(dim ateb)", answer: "Ateb", ms: "Cynllun marcio", tickMs: "Ticiwch bob pwynt rydych chi wedi'i ennill:",
    auto: "Wedi'i farcio'n awtomatig", ind: "Cynnwys dangosol", levels: "Lefelau", pickMark: "Dewiswch eich marc:", finish: "Gorffen a marcio", finishSure: "Cliciwch eto i orffen: ni allwch newid eich atebion wedyn",
    total: "Cyfanswm", save: "Cadw'r canlyniad", saved: "Wedi'i gadw", resTitle: "Eich canlyniad", revise: "Adolygu", byQ: "Fesul cwestiwn", unmarked: (n) => `${n} rhan heb eu marcio eto`, typeHere: "Ysgrifennwch eich ateb…", submit: "Cyflwyno fy marc", notReady: (n) => `Marciwch ${n} rhan arall yn gyntaf`, partsMarked: "rhan wedi'u marcio", markIntro: "Marciwch bob rhan: mae'r rhai â thic gwyrdd wedi'u marcio'n barod. Ar gyfer y gweddill, ticiwch y pwyntiau yn y cynllun marcio sydd yn eich ateb, yna pwyswch Cyflwyno.", showQ: "Dangos y cwestiwn", showFig: "Dangos y diagram", gradeEst: "Gradd debygol", toNext: (n, g) => `${n} marc arall ar gyfer ${g}`, gbNote: (y) => `Ffiniau cyfartalog yr uned hon mewn arholiadau CBAC go iawn (${y}). Mae'r ffiniau'n newid bob blwyddyn, ac nid papur CBAC yw hwn, felly dim ond amcangyfrif yw'r radd.`, reviewBtn: "Gweld y marcio", backRes: "Yn ôl i'r canlyniad", zero: "Dim un o'r rhain (0 marc)", pickAll: "Ticiwch bob un sy'n gywir",
  }, {
    sixIntro: "Tick each mark-scheme point that is in your answer. Your mark shows at the bottom.", perPoint: (m) => `Tick each point in your answer (1 mark each, up to ${m}):`, yourMark: "Your mark", sixTitle: "6-mark questions", sixSub: "Extended response (QER) questions like the ones in the exam. Write your answer, then mark it against the indicative content and the levels.", sixRow: "Practise the long written questions", qs: (n) => `${n} question${n > 1 ? "s" : ""}`,
    tickInd: "Tick each point that is in your answer:", suggest: (l, a, b) => `This suggests Level ${l} (${a}–${b} marks). Choose the higher mark if your answer is clear and well organised, the lower one if not.`, suggest0: "Tick the points in your answer to see which level is likely.", model: "Model answer", level: "Level", lvl: (l) => `Level ${l}`,
    title: "Mock exams", sub: "Original papers in WJEC style, timed and marked. These are not real WJEC papers.",
    row: "Full timed papers in WJEC style", papers: (n, d) => `${n} paper${n > 1 ? "s" : ""} · ${d} done`, marks: (n) => `${n} marks`, mins: (n) => n >= 60 ? `${Math.floor(n / 60)} hour${n >= 120 ? "s" : ""}${n % 60 ? ` ${n % 60} minutes` : ""}` : `${n} minutes`,
    start: "Start", cont: "Continue", review: "See the marking", again: "Start again", againSure: "Click again to delete your answers", best: (s, t) => `Best: ${s}/${t}`,
    rules: ["Answer every question. The marks for each part are in brackets.", "Type numerical answers in the boxes; show your working on paper.", "When you finish, you mark your written answers against the mark scheme. Be honest!"],
    need: "You will need:", kit: { pen: "a pen", paper: "paper for your working", calc: "a calculator", nocalc: "no calculator: this is a non-calculator paper", data: "the WJEC Data Booklet", formula: "the WJEC Formula Booklet", tables: "statistical tables", eqns: "the equation list (the equations you need are given in the questions; g = 10 N/kg)" },
    warn: "The timer starts as soon as you press the button below. If you leave this page (or reload it) before you finish, your answers will be lost and you'll have to start again.",
    lost: "Your last attempt was cleared because you left the paper before finishing.", begin: "Start the timer",
    qer: (q) => `The quality of extended response (QER) will be assessed in question ${q}.`,
    timer: "Time left", timeUp: "Time's up", q: (n) => `Question ${n}`, yours: "Your answer", none: "(no answer)", answer: "Answer", ms: "Mark scheme", tickMs: "Tick each point you earned:",
    auto: "Marked automatically", ind: "Indicative content", levels: "Levels", pickMark: "Choose your mark:", finish: "Finish and mark", finishSure: "Click again to finish: you can't change your answers after this",
    total: "Total", save: "Save result", saved: "Saved", resTitle: "Your result", revise: "Revise", byQ: "By question", unmarked: (n) => `${n} part${n > 1 ? "s" : ""} still to mark`, typeHere: "Write your answer…", submit: "Submit my mark", notReady: (n) => `Mark ${n} more part${n > 1 ? "s" : ""} first`, partsMarked: "parts marked", markIntro: "Mark every part: the ones with a green tick are already marked. For the rest, tick the mark-scheme points that are in your answer, then press Submit.", showQ: "Show the question", showFig: "Show the diagram", gradeEst: "Likely grade", toNext: (n, g) => `${n} more mark${n > 1 ? "s" : ""} for ${g}`, gbNote: (y) => `Average boundaries for this unit in real WJEC exams (${y}). Boundaries change every year and this isn't a WJEC paper, so the grade is only an estimate.`, reviewBtn: "See the marking", backRes: "Back to the result", zero: "None of these (0 marks)", pickAll: "Tick every one that is correct",
  }]);
  const mstate = (id) => { S.mocks = S.mocks || {}; return (S.mocks[id] = S.mocks[id] || { ans: {}, aw: {}, done: 0, res: [] }); };
  const mparts = (paper) => paper.qs.flatMap((q, qi) => q.p.map((p, pi) => ({ q, qi, p, pi, key: `${qi}.${pi}` })));
  const lab = (s) => L(String(s).includes("|") ? String(s).split("|") : s);
  // Marks for one part, or null if the student still has to mark it.
  function partMark(p, st, key) {
    const ans = st.ans[key], aw = st.aw[key];
    if (p.ty === "num") {
      const ok = (ans || []).length === p.a.length && p.a.every((a, i) => matches(Object.assign({ v: NaN, sf: 0 }, parseAns((ans || [])[i] || ""), { raw: (ans || [])[i] || "" }), a, p.strict));
      if (ok) return p.m;
      return Array.isArray(aw) ? Math.min(p.m, aw.reduce((n, k) => n + p.ms[k][2], 0)) : null;
    }
    if (p.ty === "pick") { const s = ans || [], wrong = s.filter((i) => !p.c.includes(i)).length + p.c.filter((i) => !s.includes(i)).length; return Math.max(0, p.m - wrong); }
    if (p.ty === "qer" && p.perPoint) return aw && typeof aw === "object" ? Math.min(p.m, (aw.pts || []).length) : null;
    if (p.ty === "qer") return aw && typeof aw.m === "number" ? aw.m : typeof aw === "number" ? aw : null;
    return Array.isArray(aw) ? Math.min(p.m, aw.reduce((n, k) => n + p.ms[k][2], 0)) : null;
  }
  const autoOk = (p, st, key) => p.ty === "num" && partMark(p, Object.assign({}, st, { aw: {} }), key) === p.m;
  function mockScore(paper, st) { let s = 0, left = 0; mparts(paper).forEach(({ p, key }) => { const m = partMark(p, st, key); if (m == null) left++; else s += m; }); return { s, left }; }

  function mockList(kind = "mock") {
    const X = MX(), list = mocksFor(S.subject, kind), six = kind === "six";
    app.innerHTML = `${subHead(esc(six ? X.sixTitle : X.title), esc(six ? X.sixSub : X.sub))}<div class="mlist">${list.map((p) => {
      const st = (S.mocks || {})[p.id], best = st && st.res && st.res.length ? Math.max(...st.res.map((r) => r.s)) : null, busy = false;
      return `<a class="mcard" href="${mockBase(p)}/${p.id}"><span class="mc-t"><b>${esc(L(p.t))}</b><small>${esc(X.marks(p.total))} · ${esc(X.mins(p.mins))}</small></span>
        ${best != null ? `<span class="mc-best">${esc(X.best(best, p.total))}</span>` : ""}<span class="mc-go">${st && (st.sub || (p.kind === "six" && st.done)) ? X.review : st && st.done ? X.cont : X.start} ${I.arrow}</span></a>`;
    }).join("")}</div>`;
    math(app);
  }

  let mockTick, mockLive = null, mockReview = null;
  addEventListener("hashchange", () => { const p = MOCKS.find((x) => x.id === mockLive); if (!p || location.hash !== `${mockBase(p)}/${p.id}`) mockLive = null; mockReview = null; });
  function mockPaper(id) {
    const X = MX(), paper = MOCKS.find((p) => p.id === id);
    if (!paper) { location.hash = "#cwrs/ffug"; return; }
    const six = paper.kind === "six";
    let st = mstate(id), lost = false;
    clearInterval(mockTick);
    // An unfinished attempt only survives while the paper stays open: leaving or reloading clears it.
    if (!st.done && st.t0 && mockLive !== id) { S.mocks[id] = { ans: {}, aw: {}, done: 0, res: st.res }; st = S.mocks[id]; save(); lost = true; }
    const top = subHead(esc(L(paper.t)), "", mockBase(paper), six ? X.sixTitle : X.title);
    if (!st.done && !st.t0) {
      const kit = (paper.kit || ["pen", "paper", "calc"]).map((k) => `<li>${esc(X.kit[k])}</li>`).join("");
      app.innerHTML = `${top}<div class="m-intro">${lost ? `<p class="m-lost">${esc(X.lost)}</p>` : ""}
        <div class="m-meta"><span>${esc(X.marks(paper.total))}</span><span>${esc(X.mins(paper.mins))}</span></div>
        <div class="m-sub">${X.need}</div><ul class="m-kit">${kit}</ul>
        <ul>${X.rules.map((r) => `<li>${esc(r)}</li>`).join("")}${paper.qerAt ? `<li>${esc(X.qer(paper.qerAt))}</li>` : ""}</ul>
        <p class="m-warn">${esc(X.warn)}</p><button class="btn primary lg" id="mBegin">${X.begin} ${I.arrow}</button></div>`;
      $("#mBegin").onclick = () => { st.t0 = Date.now(); mockLive = id; save(); mockPaper(id); scrollTo({ top: 0, behavior: "instant" }); };
      return;
    }
    const done = !!st.done, { s, left } = mockScore(paper, st), parts = mparts(paper);
    const again = (b) => { if (!b) return; b.onclick = () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = X.againSure; return; } S.mocks[id] = { ans: {}, aw: {}, done: 0, res: st.res }; mockLive = null; save(); mockPaper(id); scrollTo({ top: 0, behavior: "instant" }); }; };

    // ----- Results screen (after Submit) -----
    if (st.sub && !mockReview) {
      const gb = paper.gb, grades = gb ? Object.keys(gb) : [], g = grades.find((k) => s >= gb[k]) || "U", gi = grades.indexOf(g), up = gi > 0 ? grades[gi - 1] : g === "U" && grades.length ? grades[grades.length - 1] : null;
      const qrows = paper.qs.map((q, qi) => { const qm = q.p.reduce((n, p) => n + p.m, 0), got = q.p.reduce((n, p, pi) => n + (partMark(p, st, `${qi}.${pi}`) || 0), 0), tp = ALL_TOPICS.find((t) => t.id === q.topic), pc = got / qm;
        return `<div class="r-q"><span class="r-n">${qi + 1}</span><span class="r-bar"><i style="width:${Math.round(pc * 100)}%" class="${pc >= 0.7 ? "hi" : pc >= 0.4 ? "mid" : "lo"}"></i></span><b>${got}/${qm}</b>${tp ? `<a href="#${tkey(tp)}/dysgu">${esc(L([tp.cy, tp.en]))} ${I.right}</a>` : "<span></span>"}</div>`; }).join("");
      app.innerHTML = `${top}<div class="r-card">
          <div class="r-score"><small>${X.resTitle}</small><b>${s}<span>/${paper.total}</span></b><em>${Math.round(s / paper.total * 100)}%</em></div>
          ${gb ? `<div class="r-grade"><small>${X.gradeEst}</small><b>${g}</b>${up ? `<em>${esc(X.toNext(gb[up] - s, up))}</em>` : ""}</div>` : six && paper.total === 6 ? `<div class="r-grade"><small>${X.level}</small><b>${s >= 5 ? 3 : s >= 3 ? 2 : s >= 1 ? 1 : 0}</b></div>` : ""}
        </div>
        ${gb ? `<div class="r-bands">${grades.map((k) => `<span class="${k === g ? "on" : ""}"><b>${k}</b>${gb[k]}+</span>`).join("")}</div><p class="r-note">${esc(X.gbNote(paper.gbYears))}</p>` : ""}
        ${paper.qs.length > 1 ? `<h2 class="r-h">${X.byQ}</h2><div class="r-qs">${qrows}</div>` : (() => { const tp = ALL_TOPICS.find((t) => t.id === paper.qs[0].topic); return tp ? `<div class="r-qs"><div class="r-q"><span></span><a href="#${tkey(tp)}/dysgu">${X.revise}: ${esc(L([tp.cy, tp.en]))} ${I.right}</a></div></div>` : ""; })()}
        <div class="r-act"><button class="btn" id="mReview">${X.reviewBtn}</button><button class="btn" id="mAgain">${X.again}</button></div>`;
      math(app);
      $("#mReview").onclick = () => { mockReview = id; mockPaper(id); scrollTo({ top: 0, behavior: "instant" }); };
      again($("#mAgain"));
      return;
    }

    // ----- Answering, or marking -----
    const yours = (p, key) => {
      const a = st.ans[key];
      if (p.ty === "num") { const ok = autoOk(p, st, key);
        return `<div class="k-your ${ok ? "ok" : "no"}">${p.a.map((x, i) => `<span>${esc(lab(x[0]))} = <b>${esc((a || [])[i] || "–")}</b> ${esc(x[3] || "")}</span>`).join("")}
          ${ok ? `<i class="k-ic">${I.check}</i>` : `<span class="k-right">${X.answer}: ${p.a.map((x) => `${md(fmtAns(x[1]))} ${esc(x[3] || "")}`).join(", ")}</span>`}</div>`; }
      if (p.ty === "pick") return `<div class="m-picks">${p.o.map((o, i) => { const on = (a || []).includes(i), ok = p.c.includes(i); return `<span class="mpk done ${ok ? "ok" : ""} ${on ? "on" : ""} ${on && !ok ? "bad" : ""}">${on ? I.check : ""}${md(L(o))}</span>`; }).join("")}</div>`;
      return `<div class="k-text">${a ? esc(a).replace(/\n/g, "<br>") : `<em>${X.none}</em>`}</div>`;
    };
    const field = (p, key) => {
      const a = st.ans[key];
      if (p.ty === "num") return `<div class="m-num">${p.a.map((x, i) => `<label><span>${esc(lab(x[0]))} =</span><input inputmode="${isTxt(x) ? "text" : "decimal"}" autocapitalize="off" autocomplete="off" data-k="${key}" data-i="${i}" value="${esc((a || [])[i] || "")}"><em>${esc(x[3] || "")}</em></label>`).join("")}</div>`;
      if (p.ty === "pick") return `<div class="m-picks"><small>${X.pickAll}</small>${p.o.map((o, i) => `<label class="mpk ${(a || []).includes(i) ? "on" : ""}"><input type="checkbox" data-k="${key}" data-i="${i}" ${(a || []).includes(i) ? "checked" : ""}>${md(L(o))}</label>`).join("")}</div>`;
      return `<textarea class="m-text ${p.ty === "qer" ? "big" : ""}" data-k="${key}" placeholder="${X.typeHere}" rows="${p.ty === "qer" ? 9 : Math.max(2, p.m + 1)}">${esc(a || "")}</textarea>`;
    };
    const scheme = (p, key) => {
      const auto = p.ty === "pick" || autoOk(p, st, key);
      if (p.ty === "qer" && p.perPoint) {
        const aw = st.aw[key] && typeof st.aw[key] === "object" ? st.aw[key] : { pts: [] };
        return `<div class="k-ask">${X.perPoint(p.m)}</div><div class="k-pts">${p.ind.map((x, k) => { const on = aw.pts.includes(k);
            return `<label class="k-pt ${on ? "on" : ""}"><input type="checkbox" data-qi="${key}" data-i="${k}" ${on ? "checked" : ""}><span>${md(L(x))}</span><em>1</em></label>`; }).join("")}</div>
          <button class="k-zero ${st.aw[key] && !aw.pts.length ? "on" : ""}" data-qz="${key}">${X.zero}</button>
          ${p.model ? `<details class="k-ms"><summary>${X.model}</summary><div class="k-model">${md(L(p.model))}</div></details>` : ""}`;
      }
      if (p.ty === "qer") {
        const aw = st.aw[key] && typeof st.aw[key] === "object" ? st.aw[key] : { pts: [] }, n = aw.pts.length, N = p.ind.length;
        const t3 = Math.round(p.m / 3), band = n >= Math.ceil(N * 0.7) ? [3, 2 * t3 + 1, p.m] : n >= Math.ceil(N * 0.4) ? [2, t3 + 1, 2 * t3] : n >= 1 ? [1, 1, t3] : null;
        return `<div class="k-ask">${X.tickInd}</div><div class="k-pts">${p.ind.map((x, k) => { const on = aw.pts.includes(k);
            return `<label class="k-pt ${on ? "on" : ""}"><input type="checkbox" data-qi="${key}" data-i="${k}" ${on ? "checked" : ""}><span>${md(L(x))}</span><em></em></label>`; }).join("")}</div>
          <details class="k-ms"><summary>${X.levels}</summary><div class="k-lv">${p.lv.map((x) => `<p>${md(L(x))}</p>`).join("")}</div></details>
          <p class="k-sug">${esc(band ? X.suggest(...band) : X.suggest0)}</p>
          <div class="k-ask">${X.pickMark}</div><div class="m-qer">${[...Array(p.m + 1)].map((_, i) => `<button class="${aw.m === i ? "on" : ""} ${band && i >= band[1] && i <= band[2] ? "sug" : ""}" data-qer="${key}" data-v="${i}">${i}</button>`).join("")}</div>
          ${p.model ? `<details class="k-ms"><summary>${X.model}</summary><div class="k-model">${md(L(p.model))}</div></details>` : ""}`;
      }
      const pts = p.ms.map((x, k) => { const on = auto ? true : (st.aw[key] || []).includes(k);
        return `<label class="k-pt ${on ? "on" : ""}"><input type="checkbox" data-tk="${key}" data-i="${k}" ${on ? "checked" : ""} ${auto ? "disabled" : ""}><span>${md(L([x[0], x[1]]))}</span><em>${x[2]}</em></label>`; }).join("");
      if (auto) return `<details class="k-ms"><summary>${X.ms}</summary><div class="k-pts">${pts}</div></details>`;
      return `<div class="k-ask">${X.tickMs}</div><div class="k-pts">${pts}</div><button class="k-zero ${Array.isArray(st.aw[key]) && !st.aw[key].length ? "on" : ""}" data-zero="${key}">${X.zero}</button>`;
    };
    const partHtml = (p, qi, pi) => {
      const key = `${qi}.${pi}`, tag = `[${p.m}${p.ty === "qer" ? (S.lang === "cy" ? " AYE" : " QER") : ""}]`;
      if (!done) return `<div class="m-part" id="mp-${qi}-${pi}"><div class="m-ptop"><span class="m-lab">${esc(p.l)}</span><div class="m-qt">${md(L(p.q))}</div><span class="m-mk">${tag}</span></div>${p.g ? figure(p.g, "#0369a1") : ""}${field(p, key)}</div>`;
      const m = partMark(p, st, key), cls = m == null ? "todo" : m === p.m ? "full" : m ? "some" : "zero";
      return `<div class="k-part ${cls}" id="mp-${qi}-${pi}"><div class="k-head"><span class="m-lab">${esc(p.l)}</span><div class="k-q">${md(L(p.q))}</div><span class="k-pill">${m == null ? "?" : m}/${p.m}</span></div>
        ${p.g ? `<details class="k-fig"><summary>${X.showFig}</summary>${figure(p.g, "#0369a1")}</details>` : ""}${yours(p, key)}${scheme(p, key)}</div>`;
    };
    const qs = paper.qs.map((q, qi) => {
      const stem = `${q.q ? `<div class="m-stem">${md(L(q.q))}</div>` : ""}${q.g ? figure(q.g, "#0369a1") : ""}`;
      return `<section class="m-q ${done ? "k" : ""}">${paper.qs.length > 1 ? `<h2>${X.q(qi + 1)}</h2>` : ""}${done ? `<details class="k-stem"><summary>${X.showQ}</summary>${stem}</details>` : stem}
        ${q.p.map((p, pi) => partHtml(p, qi, pi)).join("")}</section>`;
    }).join("");
    const nMarked = parts.length - left;
    const foot = !done
      ? `<div class="m-foot"><span class="m-timer" id="mTimer"></span><span class="sp"></span><button class="btn primary" id="mFinish">${X.finish}</button></div>`
      : six ? `<div class="m-foot"><span>${X.yourMark}: <b>${left ? "–" : s} / ${paper.total}</b></span><span class="sp"></span><button class="btn" id="mAgain">${X.again}</button></div>`
      : st.sub ? `<div class="m-foot"><span>${X.total}: <b>${s} / ${paper.total}</b></span><span class="sp"></span><button class="btn primary" id="mBack">${X.backRes}</button></div>`
      : `<div class="m-foot"><span class="k-prog"><b>${nMarked}/${parts.length}</b> ${X.partsMarked}<span class="bar"><i style="width:${Math.round(nMarked / parts.length * 100)}%"></i></span></span><span class="sp"></span><button class="btn primary" id="mSubmit" ${left ? "aria-disabled=\"true\"" : ""}>${X.submit}</button></div>`;
    const intro = done ? `<div class="k-intro">${esc(six ? X.sixIntro : X.markIntro)}</div>` : `<div class="m-intro"><div class="m-meta"><span>${esc(X.marks(paper.total))}</span><span>${esc(X.mins(paper.mins))}</span></div></div>`;
    app.innerHTML = `${top}${intro}<div class="m-paper">${qs}</div>${foot}`;
    math(app);
    // Answers are saved as they are typed.
    app.querySelectorAll("input[data-k]:not([type=checkbox])").forEach((inp) => inp.addEventListener("input", () => { const k = inp.dataset.k, arr = (st.ans[k] = st.ans[k] || []); arr[+inp.dataset.i] = inp.value; save(); }));
    app.querySelectorAll("textarea[data-k]").forEach((ta) => ta.addEventListener("input", () => { st.ans[ta.dataset.k] = ta.value; save(); }));
    app.querySelectorAll("input[type=checkbox][data-k]").forEach((cb) => cb.addEventListener("change", () => { const k = cb.dataset.k, i = +cb.dataset.i, arr = new Set(st.ans[k] || []); cb.checked ? arr.add(i) : arr.delete(i); st.ans[k] = [...arr].sort(); cb.closest(".mpk").classList.toggle("on", cb.checked); save(); }));
    const keep = (fn) => { const y = scrollY; fn(); save(); mockPaper(id); scrollTo({ top: y, behavior: "instant" }); };
    app.querySelectorAll("input[data-tk]").forEach((cb) => cb.addEventListener("change", () => keep(() => { const k = cb.dataset.tk, arr = new Set(st.aw[k] || []); cb.checked ? arr.add(+cb.dataset.i) : arr.delete(+cb.dataset.i); st.aw[k] = [...arr]; })));
    app.querySelectorAll("[data-zero]").forEach((b) => b.addEventListener("click", () => keep(() => { st.aw[b.dataset.zero] = []; })));
    const qa = (k) => (st.aw[k] = st.aw[k] && typeof st.aw[k] === "object" ? st.aw[k] : { pts: [] });
    app.querySelectorAll("[data-qer]").forEach((b) => b.addEventListener("click", () => keep(() => { qa(b.dataset.qer).m = +b.dataset.v; })));
    app.querySelectorAll("[data-qz]").forEach((b) => b.addEventListener("click", () => keep(() => { st.aw[b.dataset.qz] = { pts: [] }; })));
    app.querySelectorAll("input[data-qi]").forEach((cb) => cb.addEventListener("change", () => keep(() => { const o = qa(cb.dataset.qi), set = new Set(o.pts); cb.checked ? set.add(+cb.dataset.i) : set.delete(+cb.dataset.i); o.pts = [...set]; })));
    const fin = $("#mFinish");
    if (fin) fin.onclick = () => {
      if (!fin.dataset.sure) { fin.dataset.sure = 1; fin.textContent = X.finishSure; return; }
      st.done = 1; st.end = Date.now(); save(); mockPaper(id); scrollTo({ top: 0, behavior: "instant" });
    };
    const sub = $("#mSubmit");
    if (sub) sub.onclick = () => {
      if (left) { const first = parts.find(({ p, key }) => partMark(p, st, key) == null); const el = first && document.getElementById(`mp-${first.qi}-${first.pi}`); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); sub.textContent = X.notReady(left); return; }
      st.sub = 1; st.res.push({ s, end: st.end }); mockReview = null; save(); mockPaper(id); scrollTo({ top: 0, behavior: "instant" });
    };
    if (six && done) { again($("#mAgain")); if (!left) { const last = st.res[st.res.length - 1]; if (last && last.end === st.end) last.s = s; else st.res.push({ s, end: st.end }); save(); } }
    const bk = $("#mBack");
    if (bk) bk.onclick = () => { mockReview = null; mockPaper(id); scrollTo({ top: 0, behavior: "instant" }); };
    // Countdown (not enforced: it just tells you when the time is up).
    const tEl = $("#mTimer");
    if (tEl) {
      const draw = () => { if (!document.body.contains(tEl)) return clearInterval(mockTick); const left = paper.mins * 60000 - (Date.now() - st.t0);
        tEl.classList.toggle("over", left <= 0); const m = Math.floor(Math.abs(left) / 60000), sec = Math.floor(Math.abs(left) / 1000) % 60;
        tEl.innerHTML = left > 0 ? `${X.timer} <b>${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}:${String(sec).padStart(2, "0")}</b>` : `<b>${X.timeUp}</b>`; };
      draw(); mockTick = setInterval(draw, 1000);
    }
  }
  const fmtAns = (v) => { if (v && v.any) v = v.any[0]; if (typeof v === "string") return "⟦" + v + "⟧"; const t = Number(v).toPrecision(3); if (!/e/.test(t) && Math.abs(v) < 1e4) return `$${t}$`; const [m, e] = Number(v).toExponential(2).split("e"); return `$${m} \\times 10^{${+e}}$`; };

  // index.html loads lessons, banks and cards for the active subject only; switching subject reloads to fetch the other.
  function needSubject() {
    const got = window.__SUBJ_LOADED;
    // Maths content is split by level: "gcse" for Years 10-11, "maths" (A level) for Years 12-13.
    const low = S.year && S.year < 12, need = low && S.subject === "maths" ? "gcse" : low && S.subject === "physics" ? "gcsep" : low && S.subject === "biology" ? "gcseb" : low && S.subject === "chemistry" ? "gcsec" : low && S.subject === "cs" ? "gcsecs" : S.subject;
    if (!got || !S.subject || got.includes(need)) return false;
    save(); location.reload(); return true;
  }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    document.body.classList.remove("nav-open", "has-bg", "is-home"); climbStop(); $("#burger").setAttribute("aria-expanded", "false");
    const oldBg = $("#bgPics"); if (oldBg) oldBg.remove();
    window.scrollTo({ top: 0, behavior: "instant" });
    const [a, b, c, d] = h.split("/");
    if (h === "" || h === "croeso") { renderTop("home"); return landing(); }
    if (h === "preifatrwydd") { renderTop(""); return privacyView(); }
    if (h === "blwyddyn") { renderTop("choose"); return yearView(); }
    if (h === "pwnc") { if (!S.pickY && !S.year) { location.hash = "#blwyddyn"; return; } renderTop("choose"); return subjectView(); }
    if (h === "cyrsiau" && S.courses.length) { renderTop("courses"); return coursesView(); }
    if (!onboarded()) { history.replaceState(null, "", "#croeso"); renderTop("home"); return landing(); }
    if (h === "cyrsiau") { renderTop("courses"); return coursesView(); }
    if (h === "cynnydd" && onboarded()) { renderTop("progress"); return progressView(); }
    if (needSubject()) return;
    if (h === "geirfa") { renderTop("gloss"); return glossary(); }
    if (a === "cwrs" && b === "ffug") { renderTop("course"); return c ? mockPaper(c) : mockList(); }
    if (a === "cwrs" && b === "6marc") { renderTop("course"); return c ? mockPaper(c) : mockList("six"); }
    if (a === "cwrs") {
      const map = { gwersi: "gwersi", banc: "banc", cwis: "banc", ymarferol: "banc", cardiau: "cardiau" }, tab = map[b] || null;
      renderTop("course");
      return course(tab, c && d ? `${c}/${d}` : null);
    }
    const tp = a && b && findTopic(a, b);
    if (tp && tp.unit.subj !== S.subject) { const c0 = S.courses.find((x) => x.s === tp.unit.subj); S.subject = tp.unit.subj; if (c0) S.year = c0.y; else { S.year = S.year || 13; S.courses.push({ s: S.subject, y: S.year }); } save(); }
    if (needSubject()) return;
    if (tp) { renderTop("course"); return topicView(tp, STEPS.includes(c) ? c : (nextStepFor(tp) || "ymarfer")); }
    renderTop("course"); course(null);
  }

  $("#lang").onclick = () => { S.lang = S.lang === "cy" ? "en" : "cy"; save(); route(); };
  $("#burger").onclick = () => { const o = !document.body.classList.contains("nav-open"); document.body.classList.toggle("nav-open", o); $("#burger").setAttribute("aria-expanded", o); };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.body.classList.remove("nav-open");
    if (e.key !== "Enter") return;
    const nb = document.querySelector(".qfoot #nextBtn");
    if (nb && document.activeElement !== nb) { e.preventDefault(); nb.click(); return; }
    const cb = document.getElementById("checkBtn"), ae = document.activeElement;
    if (cb && !cb.disabled && cb.offsetParent && ae && ae.tagName === "INPUT") { e.preventDefault(); cb.click(); }
  });
  addEventListener("hashchange", route);
  addEventListener("scroll", () => document.querySelector(".topbar").classList.toggle("scrolled", scrollY > 30), { passive: true });
  route();
}
