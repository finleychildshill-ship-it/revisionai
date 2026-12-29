// Biology "label the diagram" interactives. Each diagram is data for the label engine in app.js (window.IXD),
// attached to a lesson step. Diagrams are original schematic drawings in the usual textbook convention
// (front view: the heart's right side is on the viewer's left). Welsh is a first draft.
(() => {
  const R = String.raw;
  const IXD = (window.IXD = window.IXD || {});
  // A vessel drawn as a tube: a dark outline stroke with a lighter fill stroke on top.
  const tube = (d, w, fill, edge) => `<path d="${d}" fill="none" stroke="${edge}" stroke-width="${w + 5}" stroke-linecap="butt" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="butt" stroke-linejoin="round"/>`;
  const BLUE = "#9fbbe9", BLUE_E = "#2c5aa0", RED = "#f0a3a3", RED_E = "#b3261e", MUS = "#f6d2cc", MUS_E = "#9b4a4a", VALVE = "#fffaf0";
  const arrowHead = (x, y, dir, c) => { const s = 11; const p = dir === "l" ? `${x},${y} ${x + s},${y - s} ${x + s},${y + s}` : dir === "r" ? `${x},${y} ${x - s},${y - s} ${x - s},${y + s}` : dir === "u" ? `${x},${y} ${x - s},${y + s} ${x + s},${y + s}` : `${x},${y} ${x - s},${y - s} ${x + s},${y - s}`; return `<polygon points="${p}" fill="${c}"/>`; };
  const flow = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), s = 8; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5" stroke-dasharray="5 4"/><polygon points="${x2},${y2} ${x2 - s * Math.cos(a - 0.5)},${y2 - s * Math.sin(a - 0.5)} ${x2 - s * Math.cos(a + 0.5)},${y2 - s * Math.sin(a + 0.5)}" fill="${c}"/>`; };

  const heart =
    // Inferior vena cava (enters the right atrium from below)
    tube("M72,470 L72,330 C72,280 92,262 128,262", 32, BLUE, BLUE_E) +
    // Pulmonary artery: trunk from the right ventricle, branching to both lungs
    tube("M250,300 L250,118", 34, BLUE, BLUE_E) + tube("M250,118 L40,118", 28, BLUE, BLUE_E) + tube("M250,118 L566,118", 28, BLUE, BLUE_E) +
    arrowHead(26, 118, "l", BLUE_E) + arrowHead(580, 118, "r", BLUE_E) +
    // Pulmonary veins into the left atrium
    tube("M584,206 L452,206", 18, RED, RED_E) + tube("M584,252 L452,252", 18, RED, RED_E) +
    // Ventricles: muscle wall, then the cavities (left wall thicker)
    `<path d="M116,290 L484,290 C494,386 420,472 300,502 C180,472 106,386 116,290 Z" fill="${MUS}" stroke="${MUS_E}" stroke-width="3"/>` +
    `<path d="M136,304 L288,304 L288,458 C226,448 148,398 136,304 Z" fill="${BLUE}" stroke="${BLUE_E}" stroke-width="2"/>` +
    `<path d="M324,304 L448,304 C438,372 394,430 324,454 Z" fill="${RED}" stroke="${RED_E}" stroke-width="2"/>` +
    // Atria
    `<rect x="112" y="166" width="114" height="132" rx="34" fill="${MUS}" stroke="${MUS_E}" stroke-width="3"/><rect x="125" y="179" width="88" height="112" rx="24" fill="${BLUE}" stroke="${BLUE_E}" stroke-width="2"/>` +
    `<rect x="350" y="166" width="114" height="132" rx="34" fill="${MUS}" stroke="${MUS_E}" stroke-width="3"/><rect x="363" y="179" width="88" height="112" rx="24" fill="${RED}" stroke="${RED_E}" stroke-width="2"/>` +
    // Atrioventricular valves with tendons (chordae tendineae) to papillary muscles
    `<g stroke="${MUS_E}" stroke-width="1.6"><line x1="160" y1="322" x2="170" y2="384"/><line x1="178" y1="322" x2="170" y2="384"/><line x1="398" y1="322" x2="404" y2="380"/><line x1="414" y1="322" x2="404" y2="380"/></g>` +
    `<path d="M164,384 Q170,368 176,384 Z M398,380 Q404,364 410,380 Z" fill="${MUS}" stroke="${MUS_E}" stroke-width="1.5"/>` +
    `<g stroke="${VALVE}" stroke-width="6" stroke-linecap="round"><line x1="132" y1="294" x2="160" y2="322"/><line x1="206" y1="294" x2="178" y2="322"/><line x1="370" y1="294" x2="398" y2="322"/><line x1="444" y1="294" x2="414" y2="322"/></g>` +
    `<g stroke="${MUS_E}" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="132" y1="294" x2="160" y2="322"/><line x1="206" y1="294" x2="178" y2="322"/><line x1="370" y1="294" x2="398" y2="322"/><line x1="444" y1="294" x2="414" y2="322"/></g>` +
    // Superior vena cava (in front of the right pulmonary artery)
    tube("M168,26 L168,184", 34, BLUE, BLUE_E) +
    // Aorta: rises from the left ventricle, arches over and descends; three branches leave the arch
    tube("M372,40 L372,8 M396,34 L396,4 M420,40 L420,10", 10, RED, RED_E) +
    tube("M320,300 L320,100 C320,26 462,22 462,100 L462,160", 38, RED, RED_E) +
    arrowHead(462, 176, "d", RED_E) +
    // Semilunar valves (cusps at the base of the aorta and pulmonary artery)
    `<g fill="none" stroke="${VALVE}" stroke-width="4.5" stroke-linecap="round"><path d="M304,286 Q312,276 320,286 Q328,276 336,286"/><path d="M236,286 Q243,276 250,286 Q257,276 264,286"/></g>` +
    // Blood flow
    flow(190, 210, 190, 270, BLUE_E) + flow(240, 420, 250, 340, BLUE_E) + flow(420, 210, 420, 270, RED_E) + flow(360, 420, 330, 330, RED_E);

  IXD.heart = {
    w: 600, h: 520, svg: heart,
    intro: [R`Toriad drwy'r galon, o'r blaen. Mae ochr **dde** y galon ar ochr **chwith** y diagram. Glas = gwaed diocsigenedig; coch = gwaed ocsigenedig.`, R`A section through the heart, seen from the front. The heart's **right** side is on the **left** of the diagram. Blue = deoxygenated blood; red = oxygenated blood.`],
    pins: [
      [168, 60, ["Fena cafa uchaf", "Superior vena cava"]],
      [392, 46, ["Aorta", "Aorta"]],
      [250, 210, ["Rhydweli ysgyfeiniol", "Pulmonary artery"]],
      [154, 228, ["Atriwm de", "Right atrium"]],
      [440, 236, ["Atriwm chwith", "Left atrium"]],
      [548, 229, ["Gwythiennau ysgyfeiniol", "Pulmonary veins"]],
      [152, 336, [R`Falf atrio-fentriglaidd dde (tricuspid)`, "Right atrioventricular (tricuspid) valve"]],
      [452, 334, [R`Falf atrio-fentriglaidd chwith (bicuspid)`, "Left atrioventricular (bicuspid) valve"]],
      [320, 256, ["Falf gilgant aortig", "Aortic semilunar valve"]],
      [222, 430, ["Fentrigl de", "Right ventricle"]],
      [370, 398, ["Fentrigl chwith", "Left ventricle"]],
      [306, 474, ["Septwm", "Septum"]],
      [72, 420, ["Fena cafa isaf", "Inferior vena cava"]],
      [176, 392, ["Tendonau (chordae tendineae)", "Tendons (chordae tendineae)"]]
    ],
    extra: [["Rhydweli goronaidd", "Coronary artery"], ["Nod sinoatriaidd", "Sinoatrial node"]]
  };

  // Attach as a new step after the first step of a lesson's first part.
  const add = (tid, step) => { const Ls = (window.LESSONS || {})[tid]; if (Ls && Ls.parts && !Ls.parts[0].steps.some((s) => s.ixd === step.ixd)) Ls.parts[0].steps.splice(1, 0, step); };
  const heartStep = { r: [R`**Labelwch y galon.** Defnyddiwch *Dysgu'r labeli* yn gyntaf, yna *Profi fy hun*. Sylwch fod wal y fentrigl chwith yn llawer mwy trwchus na'r dde: mae'n pwmpio gwaed o amgylch y corff cyfan.`, R`**Label the heart.** Use *Learn the labels* first, then *Test myself*. Notice the left ventricle wall is much thicker than the right: it pumps blood round the whole body.`], ix: "label", ixd: "heart" };
  ["b-circ", "gb-circ", "gs1-circ"].forEach((t) => add(t, heartStep));

  // ---------- Slider graphs ----------
  // Enzyme activity and temperature: rate rises with kinetic energy (Q10 about 2) until the enzyme denatures.
  const enzT = (T) => Math.exp(0.0693 * (T - 37)) / (1 + Math.exp((T - 44) / 2.6));
  const enzMax = Math.max(...Array.from({ length: 801 }, (_, i) => enzT(i / 10)));
  const rateT = (T) => 100 * enzT(T) / enzMax;
  IXD["enz-temp"] = {
    x: [0, 70], y: [0, 100], xt: [0, 10, 20, 30, 40, 50, 60, 70], yt: [0, 20, 40, 60, 80, 100],
    xl: ["Tymheredd / °C", "Temperature / °C"], yl: ["Cyfradd adwaith (% o'r uchaf)", "Rate of reaction (% of maximum)"],
    sl: [{ id: "T", l: ["Tymheredd", "Temperature"], min: 0, max: 70, step: 1, v: 20, u: "°C" }],
    curves: [{ f: (x) => rateT(x) }], pt: (p) => [p.T, rateT(p.T)],
    read: (p) => { const r = rateT(p.T).toFixed(0); return p.T < 36 ? [`**Cyfradd: ${r}%.** Mwy o egni cinetig: mwy o wrthdrawiadau llwyddiannus rhwng ensymau a swbstradau, felly mwy o gymhlygion ensym-swbstrad.`, `**Rate: ${r}%.** More kinetic energy: more successful collisions between enzymes and substrates, so more enzyme–substrate complexes.`] : p.T <= 41 ? [`**Cyfradd: ${r}%.** Yn agos at y tymheredd optimwm: y gyfradd uchaf.`, `**Rate: ${r}%.** Near the optimum temperature: the highest rate.`] : [`**Cyfradd: ${r}%.** Mae dirgryniadau'n torri bondiau hydrogen ac ïonig yn y strwythur trydyddol. Mae siâp y safle actif yn newid: nid yw'r swbstrad yn ffitio mwyach (dadnatureiddio).`, `**Rate: ${r}%.** Vibrations break hydrogen and ionic bonds in the tertiary structure. The active site changes shape: the substrate no longer fits (denaturation).`]; },
    tasks: [
      { q: ["Symudwch i'r **tymheredd optimwm**.", "Move to the **optimum temperature**."], ok: (p) => rateT(p.T) >= 97, why: ["Dyma lle mae'r gyfradd yn uchaf, tua $39$ °C ar gyfer yr ensym hwn.", "This is where the rate is highest, about $39$ °C for this enzyme."] },
      { q: [R`Dewch o hyd i dymheredd lle mae'r ensym wedi'i **ddadnatureiddio'n bron yn llwyr** (cyfradd o dan $10\%$).`, R`Find a temperature where the enzyme is **almost completely denatured** (rate under $10\%$).`], ok: (p) => p.T > 40 && rateT(p.T) < 10, why: ["Mae'r safle actif wedi colli ei siâp yn barhaol: nid yw oeri'n ei adfer.", "The active site has permanently lost its shape: cooling won't restore it."] },
      { q: [R`Gosodwch y tymheredd ar $15$ °C, ac yna ar $25$ °C. Rhowch y llithrydd ar $25$ °C. (Mae'r gyfradd tua dwbl: $Q_{10} \approx 2$.)`, R`Set the temperature to $15$ °C, then to $25$ °C. Leave the slider on $25$ °C. (The rate roughly doubles: $Q_{10} \approx 2$.)`], ok: (p) => p.T === 25, why: [R`$Q_{10} = \dfrac{\text{cyfradd ar } (T + 10)}{\text{cyfradd ar } T} \approx 2$ o dan yr optimwm.`, R`$Q_{10} = \dfrac{\text{rate at } (T + 10)}{\text{rate at } T} \approx 2$ below the optimum.`] }
    ]
  };

  // Substrate concentration and inhibitors (Michaelis–Menten shape, Vmax = 100, Km = 2).
  const vNone = (S) => 100 * S / (2 + S), vComp = (S, I) => 100 * S / (2 * (1 + I) + S), vNon = (S, I) => (100 / (1 + I)) * S / (2 + S);
  IXD["enz-inhib"] = {
    x: [0, 30], y: [0, 100], xt: [0, 5, 10, 15, 20, 25, 30], yt: [0, 20, 40, 60, 80, 100],
    xl: ["Crynodiad swbstrad (unedau mympwyol)", "Substrate concentration (arbitrary units)"], yl: ["Cyfradd adwaith", "Rate of reaction"],
    sl: [{ id: "I", l: ["Crynodiad atalydd", "Inhibitor concentration"], min: 0, max: 4, step: 0.5, v: 0 }, { id: "S", l: ["Crynodiad swbstrad", "Substrate concentration"], min: 0, max: 30, step: 1, v: 5 }],
    ghost: [{ f: (x) => vNone(x) }], key: 1,
    curves: [{ f: (x, p) => vComp(x, p.I), c: "var(--brand)", l: ["Atalydd cystadleuol", "Competitive inhibitor"] }, { f: (x, p) => vNon(x, p.I), c: "#c2410c", l: ["Atalydd anghystadleuol", "Non-competitive inhibitor"], dash: 1 }],
    vline: (p) => p.S,
    read: (p) => [`Heb atalydd: **${vNone(p.S).toFixed(0)}**. Cystadleuol: **${vComp(p.S, p.I).toFixed(0)}**. Anghystadleuol: **${vNon(p.S, p.I).toFixed(0)}**. (Llinell doredig lwyd = dim atalydd.)`, `No inhibitor: **${vNone(p.S).toFixed(0)}**. Competitive: **${vComp(p.S, p.I).toFixed(0)}**. Non-competitive: **${vNon(p.S, p.I).toFixed(0)}**. (Grey dashed line = no inhibitor.)`],
    tasks: [
      { q: ["Gosodwch yr atalydd ar $2$ o leiaf. Yna codwch grynodiad y swbstrad nes bod y gyfradd gyda'r atalydd **cystadleuol** yn $80$ neu fwy.", "Set the inhibitor to at least $2$. Then raise the substrate concentration until the rate with the **competitive** inhibitor is $80$ or more."], ok: (p) => p.I >= 2 && vComp(p.S, p.I) >= 80, why: ["Mae'r atalydd cystadleuol yn cystadlu am y safle actif. Mae llawer o swbstrad yn trechu'r atalydd, felly mae'r gyfradd yn dod yn agos at yr uchaf.", "A competitive inhibitor competes for the active site. Lots of substrate outcompetes the inhibitor, so the rate gets close to the maximum."] },
      { q: ["Gyda'r atalydd ar $2$ o leiaf a'r swbstrad ar ei uchaf ($30$), edrychwch ar y gromlin **anghystadleuol**. Gadewch y llithryddion yno.", "With the inhibitor at $2$ or more and substrate at its maximum ($30$), look at the **non-competitive** curve. Leave the sliders there."], ok: (p) => p.I >= 2 && p.S >= 30, why: ["Mae'r atalydd anghystadleuol yn rhwymo i safle arall (alosterig) ac yn newid siâp y safle actif. Nid yw mwy o swbstrad yn helpu: mae'r gyfradd uchaf yn is.", "A non-competitive inhibitor binds elsewhere (an allosteric site) and changes the active site's shape. More substrate doesn't help: the maximum rate is lower."] }
    ]
  };

  // Oxyhaemoglobin dissociation curve and the Bohr effect (Hill equation, n = 2.7).
  const satHb = (pO2, pCO2) => { const p50 = 3.5 + 0.45 * (pCO2 - 5.3), n = 2.7; return 100 * pO2 ** n / (p50 ** n + pO2 ** n); };
  IXD["bohr"] = {
    x: [0, 14], y: [0, 100], xt: [0, 2, 4, 6, 8, 10, 12, 14], yt: [0, 20, 40, 60, 80, 100],
    xl: ["Gwasgedd rhannol ocsigen / kPa", "Partial pressure of oxygen / kPa"], yl: ["Dirlawnder haemoglobin / %", "Haemoglobin saturation / %"],
    sl: [{ id: "c", l: ["Gwasgedd rhannol CO₂", "Partial pressure of CO₂"], min: 4, max: 8, step: 0.1, v: 5.3, u: "kPa", fmt: (v) => v.toFixed(1) }, { id: "o", l: ["Gwasgedd rhannol O₂", "Partial pressure of O₂"], min: 0, max: 14, step: 0.5, v: 4, u: "kPa", fmt: (v) => v.toFixed(1) }],
    ghost: [{ f: (x) => satHb(x, 5.3) }], curves: [{ f: (x, p) => satHb(x, p.c), c: "#b3261e" }], pt: (p) => [p.o, satHb(p.o, p.c)],
    read: (p) => [`Dirlawnder: **${satHb(p.o, p.c).toFixed(0)}%**. ${p.c > 5.6 ? "Mwy o CO₂: mae'r gromlin wedi symud i'r **dde** (effaith Bohr), felly mae haemoglobin yn rhyddhau ocsigen yn haws." : p.c < 5.0 ? "Llai o CO₂: mae'r gromlin wedi symud i'r chwith, felly mae haemoglobin yn dal ocsigen yn dynnach." : "CO₂ arferol (llinell doredig)."}`, `Saturation: **${satHb(p.o, p.c).toFixed(0)}%**. ${p.c > 5.6 ? "More CO₂: the curve has shifted **right** (the Bohr effect), so haemoglobin unloads oxygen more easily." : p.c < 5.0 ? "Less CO₂: the curve has shifted left, so haemoglobin holds oxygen more tightly." : "Normal CO₂ (dashed line)."}`],
    tasks: [
      { q: [R`Gosodwch $p\text{O}_2$ fel yn yr **alfeoli** (tua $13$ kPa). Beth yw'r dirlawnder?`, R`Set $p\text{O}_2$ as in the **alveoli** (about $13$ kPa). What is the saturation?`], ok: (p) => p.o >= 12 && satHb(p.o, p.c) >= 95, why: [R`Bron yn llawn: mae'r gromlin yn wastad ar $p\text{O}_2$ uchel, felly mae haemoglobin yn llwytho ocsigen yn llwyr yn yr ysgyfaint.`, R`Almost full: the curve is flat at high $p\text{O}_2$, so haemoglobin loads fully in the lungs.`] },
      { q: [R`Nawr modelwch **gyhyr sy'n ymarfer**: $p\text{O}_2$ isel (dim mwy na $4$ kPa) a CO₂ uchel ($7$ kPa neu fwy).`, R`Now model **exercising muscle**: low $p\text{O}_2$ (no more than $4$ kPa) and high CO₂ ($7$ kPa or more).`], ok: (p) => p.o <= 4 && p.c >= 7, why: ["Mae CO₂ yn gostwng y pH, sy'n newid siâp haemoglobin. Mae'r affinedd yn is, felly mae mwy o ocsigen yn cael ei ryddhau i'r cyhyr lle mae ei angen.", "CO₂ lowers the pH, which changes haemoglobin's shape. Affinity is lower, so more oxygen is released to the muscle where it's needed."] }
    ]
  };

  const after = (tid, part, idx, step) => { const Ls = (window.LESSONS || {})[tid]; if (!Ls || !Ls.parts || !Ls.parts[part]) return; const st = Ls.parts[part].steps; if (!st.some((s) => s.ixd === step.ixd)) st.splice(Math.min(idx, st.length), 0, step); };
  const enzStep = { r: [R`**Archwiliwch:** symudwch y llithrydd tymheredd a gwyliwch y gyfradd.`, R`**Explore:** move the temperature slider and watch the rate.`], ix: "curve", ixd: "enz-temp" };
  after("b-enzymes", 0, 2, enzStep); after("gb-cells", 1, 99, enzStep); after("gs1-cells", 1, 99, enzStep);
  after("b-enzymes", 1, 2, { r: [R`**Archwiliwch atalyddion:** newidiwch grynodiad yr atalydd a'r swbstrad. Cymharwch y ddwy gromlin â'r gromlin heb atalydd.`, R`**Explore inhibitors:** change the inhibitor and substrate concentrations. Compare both curves with the no-inhibitor curve.`], ix: "curve", ixd: "enz-inhib" });
  after("b-circ", 1, 2, { r: [R`**Archwiliwch y gromlin daduniad ocsihaemoglobin.** Newidiwch y CO₂ i weld effaith Bohr.`, R`**Explore the oxyhaemoglobin dissociation curve.** Change the CO₂ to see the Bohr effect.`], ix: "curve", ixd: "bohr" });

  // ---------- Animal cell ultrastructure (as seen with an electron microscope) ----------
  const er = (x, y, n, w, gap, rib) => { let o = ""; for (let i = 0; i < n; i++) { const yy = y + i * gap; o += `<path d="M${x},${yy} q${w / 4},-9 ${w / 2},0 t${w / 2},0" fill="none" stroke="#7c6fb0" stroke-width="7" stroke-linecap="round"/><path d="M${x},${yy} q${w / 4},-9 ${w / 2},0 t${w / 2},0" fill="none" stroke="#e4dff7" stroke-width="3" stroke-linecap="round"/>`; if (rib) for (let k = 0; k <= 8; k++) { const xx = x + w * k / 8, yo = Math.sin(Math.PI * 2 * k / 8) * -4.5; o += `<circle cx="${xx}" cy="${yy + yo - 6}" r="2.6" fill="#3f3f46"/><circle cx="${xx}" cy="${yy + yo + 6}" r="2.6" fill="#3f3f46"/>`; } } return o; };
  const mito = (cx, cy, rx, ry, rot) => { let cr = ""; for (let i = -3; i <= 3; i++) { const x = cx + i * rx / 4.2; cr += `<path d="M${x},${cy + ry - 5} L${x},${cy - ry * 0.25}" stroke="#a16207" stroke-width="2.5" stroke-linecap="round"/>`; } return `<g transform="rotate(${rot} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fde68a" stroke="#a16207" stroke-width="3"/><ellipse cx="${cx}" cy="${cy}" rx="${rx - 6}" ry="${ry - 6}" fill="#fef3c7" stroke="#a16207" stroke-width="1.5"/>${cr}</g>`; };
  let ribo = ""; [[110, 230], [125, 245], [500, 250], [515, 238], [250, 380], [262, 392], [360, 395], [430, 220], [180, 120], [470, 140]].forEach(([x, y]) => { ribo += `<circle cx="${x}" cy="${y}" r="3" fill="#3f3f46"/>`; });
  const cell =
    `<path d="M70,210 C60,110 170,40 300,42 C440,44 548,96 552,200 C556,310 500,410 330,420 C170,428 80,330 70,210 Z" fill="#f8fafc" stroke="#475569" stroke-width="4"/>` +
    `<path d="M70,210 C60,110 170,40 300,42 C440,44 548,96 552,200 C556,310 500,410 330,420 C170,428 80,330 70,210 Z" fill="none" stroke="#cbd5e1" stroke-width="1.2" transform="translate(300 231) scale(.975) translate(-300 -231)"/>` +
    // nucleus: double envelope with pores, nucleolus, chromatin
    `<circle cx="300" cy="225" r="84" fill="#dbeafe" stroke="#1e40af" stroke-width="3"/><circle cx="300" cy="225" r="76" fill="#e0ecff" stroke="#1e40af" stroke-width="1.6"/>` +
    [20, 75, 140, 200, 255, 320].map((a) => { const r = Math.PI * a / 180; return `<line x1="${300 + 75 * Math.cos(r)}" y1="${225 + 75 * Math.sin(r)}" x2="${300 + 85 * Math.cos(r)}" y2="${225 + 85 * Math.sin(r)}" stroke="#e0ecff" stroke-width="7"/>`; }).join("") +
    `<circle cx="282" cy="210" r="25" fill="#1e3a8a"/>` + [[330, 190], [325, 255], [260, 260], [300, 270], [340, 232], [262, 182]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#93b4e8"/>`).join("") +
    // rough ER (right of the nucleus) and smooth ER (lower left)
    er(398, 168, 4, 92, 24, true) + er(150, 318, 3, 80, 22, false) +
    // Golgi apparatus with vesicles
    [0, 1, 2, 3, 4].map((i) => `<path d="M${130 + i * 3},${112 + i * 13} q38,${-18 + i * 2} 80,0" fill="none" stroke="#be185d" stroke-width="6" stroke-linecap="round"/>`).join("") +
    `<circle cx="226" cy="104" r="6" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/><circle cx="234" cy="126" r="5" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>` +
    // secretory vesicle near the membrane
    `<circle cx="516" cy="150" r="12" fill="#fbcfe8" stroke="#be185d" stroke-width="2.5"/>` +
    // mitochondria
    mito(458, 330, 46, 22, -18) + mito(148, 200, 36, 18, 70) +
    // lysosome
    `<circle cx="232" cy="362" r="17" fill="#d9f99d" stroke="#4d7c0f" stroke-width="3"/><circle cx="227" cy="358" r="3" fill="#4d7c0f"/><circle cx="238" cy="366" r="3" fill="#4d7c0f"/>` +
    // centrioles (two cylinders at right angles)
    `<g fill="#e7e5e4" stroke="#57534e" stroke-width="2.5"><rect x="380" y="90" width="38" height="16" rx="3"/><rect x="424" y="74" width="16" height="38" rx="3"/></g>` +
    ribo;
  IXD["animal-cell"] = {
    w: 630, h: 450, svg: cell,
    intro: [R`Cell anifail fel y mae'n edrych o dan **ficrosgop electron** (nid wrth raddfa).`, R`An animal cell as seen with an **electron microscope** (not to scale).`],
    pins: [
      [338, 282, ["Cnewyllyn", "Nucleus"]],
      [282, 210, ["Cnewyllan", "Nucleolus"]],
      [398, 280, ["Amlen y cnewyllyn", "Nuclear envelope"], 381, 244],
      [532, 270, ["Reticwlwm endoplasmig garw", "Rough endoplasmic reticulum"], 486, 238],
      [104, 378, ["Reticwlwm endoplasmig llyfn", "Smooth endoplasmic reticulum"], 152, 342],
      [150, 22, ["Cyfarpar Golgi", "Golgi apparatus"], 168, 116],
      [522, 392, ["Mitocondrion", "Mitochondrion"], 468, 334],
      [192, 412, ["Lysosom", "Lysosome"], 226, 372],
      [404, 22, ["Centriolau", "Centrioles"], 404, 88],
      [86, 286, ["Ribosom rhydd", "Free ribosome"], 123, 246],
      [598, 206, ["Cellbilen", "Cell surface membrane"], 553, 206],
      [374, 378, ["Cytoplasm", "Cytoplasm"]],
      [596, 118, ["Fesigl", "Vesicle"], 528, 148]
    ],
    extra: [["Cellfur", "Cell wall"], ["Cloroplast", "Chloroplast"], ["Gwagolyn parhaol", "Permanent vacuole"]]
  };
  const cellStep = { r: [R`**Labelwch gell anifail.** Mae tri label yn y rhestr sydd **ddim** mewn celloedd anifail: gwyliwch amdanynt.`, R`**Label an animal cell.** Three labels in the list are **not** found in animal cells: watch out for them.`], ix: "label", ixd: "animal-cell" };
  after("b-cells", 0, 2, cellStep); after("gb-cells", 0, 2, cellStep); after("gs1-cells", 0, 2, cellStep);

  // ---------- Human gas exchange system ----------
  const lungL = "M286,196 C250,170 196,168 168,214 C138,262 128,330 136,392 C168,404 226,396 272,378 C286,320 292,250 286,196 Z";
  const lungR = "M334,196 C370,170 424,168 452,214 C482,262 492,330 484,392 C452,404 394,396 348,378 C334,320 328,250 334,196 Z";
  let ribs = ""; for (let i = 0; i < 6; i++) { const y = 190 + i * 40; ribs += `<path d="M150,${y} C108,${y + 14} 98,${y + 44} 112,${y + 60}" fill="none" stroke="#a8a29e" stroke-width="9" stroke-linecap="round"/><path d="M470,${y} C512,${y + 14} 522,${y + 44} 508,${y + 60}" fill="none" stroke="#a8a29e" stroke-width="9" stroke-linecap="round"/>`; if (i < 5) ribs += `<path d="M138,${y + 20} C112,${y + 34} 106,${y + 54} 114,${y + 72}" fill="none" stroke="#e11d48" stroke-width="5" stroke-dasharray="3 3" opacity=".75"/><path d="M482,${y + 20} C508,${y + 34} 514,${y + 54} 506,${y + 72}" fill="none" stroke="#e11d48" stroke-width="5" stroke-dasharray="3 3" opacity=".75"/>`; }
  let rings = ""; for (let y = 52; y <= 162; y += 14) rings += `<path d="M291,${y} q19,7 38,0" fill="none" stroke="#f8fafc" stroke-width="5"/>`;
  const branch = (x, y, a, len, w, d) => { if (d === 0) return ""; const x2 = x + len * Math.sin(a), y2 = y + len * Math.cos(a); return `<line x1="${x}" y1="${y}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#64748b" stroke-width="${w}" stroke-linecap="round"/>` + branch(x2, y2, a - 0.45, len * 0.72, w * 0.62, d - 1) + branch(x2, y2, a + 0.45, len * 0.72, w * 0.62, d - 1); };
  let alv = ""; [[0, 0], [-22, 10], [22, 10], [-12, 32], [12, 32], [-30, 34], [30, 34], [0, 52], [-20, 56], [20, 56]].forEach(([dx, dy]) => { alv += `<circle cx="${540 + dx}" cy="${396 + dy}" r="13" fill="#fecdd3" stroke="#be123c" stroke-width="2"/>`; });
  const gas =
    ribs +
    `<path d="${lungL}" fill="#fde2e4" stroke="#9f1239" stroke-width="3"/><path d="${lungR}" fill="#fde2e4" stroke="#9f1239" stroke-width="3"/>` +
    `<path d="${lungL}" fill="none" stroke="#9f1239" stroke-width="1.2" stroke-dasharray="2 3" transform="translate(-7 2)"/><path d="${lungR}" fill="none" stroke="#9f1239" stroke-width="1.2" stroke-dasharray="2 3" transform="translate(7 2)"/>` +
    `<path d="M104,452 C190,392 430,392 516,452" fill="none" stroke="#b45309" stroke-width="11" stroke-linecap="round"/>` + `<rect x="291" y="40" width="38" height="140" rx="6" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>` + rings +
    `<path d="M300,176 L238,236 M320,176 L382,236" stroke="#64748b" stroke-width="16" stroke-linecap="round"/>` +
    branch(238, 236, -0.45, 44, 9, 4) + branch(238, 236, 0.12, 40, 9, 3) + branch(382, 236, 0.45, 44, 9, 4) + branch(382, 236, -0.12, 40, 9, 3) +
    `<circle cx="540" cy="420" r="62" fill="#fff" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4"/>` + `<line x1="540" y1="358" x2="540" y2="372" stroke="#64748b" stroke-width="6"/>` + alv +
    `<line x1="412" y1="318" x2="486" y2="378" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  IXD["gas-exchange"] = {
    w: 620, h: 490, svg: gas,
    intro: [R`System cyfnewid nwyon dynol. Mae'r cylch ar y dde yn dangos alfeoli wedi'u chwyddo.`, R`The human gas exchange system. The circle on the right shows magnified alveoli.`],
    pins: [
      [230, 70, ["Trachea", "Trachea"], 291, 90],
      [384, 70, ["Cylch o gartilag", "Ring of cartilage"], 324, 108],
      [200, 150, ["Broncws", "Bronchus"], 262, 212],
      [440, 150, ["Bronciolyn", "Bronchiole"], 412, 270],
      [585, 310, ["Alfeoli", "Alveoli"], 553, 390],
      [196, 420, ["Ysgyfant", "Lung"], 206, 360],
      [40, 230, ["Asen", "Rib"], 112, 214],
      [40, 300, ["Cyhyrau rhyngasennol", "Intercostal muscles"], 112, 282],
      [310, 466, ["Llengig", "Diaphragm"], 360, 410],
      [580, 200, ["Pilenni pliwrol", "Pleural membranes"], 486, 236]
    ],
    extra: [["Tracheolau", "Tracheoles"], ["Ffilamentau tagell", "Gill filaments"]]
  };
  const gasStep = { r: [R`**Labelwch y system cyfnewid nwyon.**`, R`**Label the gas exchange system.**`], ix: "label", ixd: "gas-exchange" };
  after("b-gasex", 1, 99, gasStep); after("gb-resp", 1, 99, gasStep); after("gs1-resp", 1, 99, gasStep);

  // ---------- Human digestive system ----------
  const gut = (d, w, fill, edge) => `<path d="${d}" fill="none" stroke="${edge}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dig =
    // large intestine (ascending, transverse, descending), rectum and appendix
    gut("M168,470 L168,318 L418,318 L418,476 C418,500 352,500 318,500 L318,536", 30, "#f5d0a9", "#9a3412") +
    gut("M156,484 C146,500 140,512 134,526", 12, "#f5d0a9", "#9a3412") + gut("M168,470 L168,318 L418,318 L418,476 C418,500 352,500 318,500 L318,536", 30, "#f5d0a9", "#9a3412") +
    // liver and gall bladder
    `<path d="M118,176 C150,138 300,140 336,170 C318,214 254,238 190,240 C150,240 118,214 118,176 Z" fill="#b45309" stroke="#78350f" stroke-width="3"/><ellipse cx="236" cy="246" rx="16" ry="11" fill="#65a30d" stroke="#365314" stroke-width="2.5"/>` +
    // oesophagus and stomach
    gut("M300,20 L300,150 C300,166 306,176 316,184", 18, "#fbcfe8", "#9d174d") +
    `<path d="M312,168 C336,150 404,150 420,186 C436,226 410,272 362,282 C330,288 300,278 292,262 C304,254 338,250 350,236 C330,220 306,200 312,168 Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/>` +
    // pancreas (behind the stomach)
    `<path d="M300,296 C330,284 400,284 446,292 C448,302 440,306 430,304 C390,300 336,304 304,308 Z" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/>` +
    // duodenum and coiled small intestine (ileum)
    gut("M294,266 C276,276 268,292 272,312 C276,334 296,340 292,358", 16, "#fecaca", "#b91c1c") +
    gut("M292,358 C250,352 214,360 214,380 C214,402 386,392 386,414 C386,436 214,426 214,446 C214,460 196,466 182,464", 16, "#fecaca", "#b91c1c") +
    // anus
    `<line x1="300" y1="540" x2="336" y2="540" stroke="#9a3412" stroke-width="4"/>`;
  IXD.digestive = {
    w: 560, h: 560, svg: dig,
    intro: [R`System treulio dynol, o'r blaen (wedi'i symleiddio).`, R`The human digestive system, seen from the front (simplified).`],
    pins: [
      [230, 60, ["Oesoffagws", "Oesophagus"], 300, 90],
      [490, 210, ["Stumog", "Stomach"], 410, 214],
      [70, 150, ["Iau", "Liver"], 150, 182],
      [150, 284, ["Coden y bustl", "Gall bladder"], 228, 250],
      [500, 290, ["Pancreas", "Pancreas"], 440, 296],
      [210, 300, ["Dwodenwm", "Duodenum"], 272, 306],
      [500, 400, ["Ilewm (coluddyn bach)", "Ileum (small intestine)"], 386, 414],
      [90, 380, ["Coluddyn mawr (colon)", "Large intestine (colon)"], 168, 392],
      [410, 530, ["Rectwm", "Rectum"], 330, 510],
      [250, 530, ["Anws", "Anus"], 310, 540],
      [70, 520, ["Pendics", "Appendix"], 138, 520]
    ],
    extra: [["Chwarren boer", "Salivary gland"], ["Aren", "Kidney"]]
  };
  const digStep = { r: [R`**Labelwch y system dreulio.**`, R`**Label the digestive system.**`], ix: "label", ixd: "digestive" };
  after("b-nutrition", 0, 1, digStep); after("gb-digest", 0, 1, digStep); after("gs1-digest", 0, 1, digStep);

  // ---------- DNA structure (a short section, untwisted) ----------
  const pairs = [["A", "T"], ["G", "C"], ["T", "A"], ["C", "G"], ["A", "T"]];
  const bcol = { A: "#16a34a", T: "#dc2626", G: "#2563eb", C: "#d97706" }, pur = (b) => b === "A" || b === "G";
  const pent = (cx, cy) => { let pts = ""; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; pts += `${(cx + 19 * Math.cos(a)).toFixed(1)},${(cy + 19 * Math.sin(a)).toFixed(1)} `; } return `<polygon points="${pts}" fill="#e0e7ff" stroke="#3730a3" stroke-width="2.5"/>`; };
  let dna = "";
  pairs.forEach(([l, r], i) => {
    const y = 70 + i * 84, wl = pur(l) ? 120 : 82, wr = pur(r) ? 120 : 82, xl = 172 + wl, xr = 428 - wr, hb = l === "A" || l === "T" ? 2 : 3;
    dna += `<line x1="112" y1="${y - 42}" x2="150" y2="${y}" stroke="#334155" stroke-width="4"/><line x1="150" y1="${y}" x2="112" y2="${y + 42}" stroke="#334155" stroke-width="4"/>`;
    dna += `<line x1="488" y1="${y + 42}" x2="450" y2="${y}" stroke="#334155" stroke-width="4"/><line x1="450" y1="${y}" x2="488" y2="${y - 42}" stroke="#334155" stroke-width="4"/>`;
    dna += `<line x1="150" y1="${y}" x2="172" y2="${y}" stroke="#334155" stroke-width="3"/><line x1="428" y1="${y}" x2="450" y2="${y}" stroke="#334155" stroke-width="3"/>`;
    dna += `<rect x="172" y="${y - 14}" width="${wl}" height="28" rx="5" fill="${bcol[l]}" opacity=".85"/><text x="${172 + wl / 2}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${l}</text>`;
    dna += `<rect x="${xr}" y="${y - 14}" width="${wr}" height="28" rx="5" fill="${bcol[r]}" opacity=".85"/><text x="${xr + wr / 2}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${r}</text>`;
    for (let k = 0; k < hb; k++) { const yy = y - 8 + k * (hb === 2 ? 16 : 8); dna += `<line x1="${xl + 4}" y1="${yy}" x2="${xr - 4}" y2="${yy}" stroke="#334155" stroke-width="2" stroke-dasharray="3 4"/>`; }
    dna += pent(150, y) + pent(450, y);
    dna += `<circle cx="112" cy="${y - 42}" r="13" fill="#fde047" stroke="#a16207" stroke-width="2.5"/><text x="112" y="${y - 37}" text-anchor="middle" font-size="13" font-weight="700" fill="#713f12">P</text>`;
    dna += `<circle cx="488" cy="${y + 42}" r="13" fill="#fde047" stroke="#a16207" stroke-width="2.5"/><text x="488" y="${y + 47}" text-anchor="middle" font-size="13" font-weight="700" fill="#713f12">P</text>`;
  });
  dna += `<rect x="92" y="${70 + 2 * 84 - 60}" width="${172 + 82 - 92 + 8}" height="80" rx="10" fill="none" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="7 5"/>`;
  dna += `<text x="112" y="20" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">5′</text><text x="112" y="${70 + 4 * 84 + 70}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">3′</text><text x="488" y="20" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">3′</text><text x="488" y="${70 + 4 * 84 + 70}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">5′</text>`;
  IXD.dna = {
    w: 600, h: 500, svg: dna,
    intro: [R`Rhan fer o DNA, heb ei throelli. Mae'r llythrennau'n dangos y basau: A, T, C a G. Mae'r blwch porffor yn dangos un uned.`, R`A short section of DNA, untwisted. The letters show the bases: A, T, C and G. The purple box shows one unit.`],
    pins: [
      [36, 112, ["Grŵp ffosffad", "Phosphate group"], 99, 112],
      [36, 186, ["Siwgr deocsiribos", "Deoxyribose sugar"], 136, 160],
      [36, 280, ["Niwcleotid", "Nucleotide"], 92, 252],
      [230, 470, ["Bondiau hydrogen", "Hydrogen bonds"], 318, 410],
      [568, 160, ["Asgwrn cefn siwgr-ffosffad", "Sugar–phosphate backbone"], 469, 133],
      [300, 22, ["Pâr o fasau cyflenwol", "Complementary base pair"], 318, 62],
      [568, 340, [R`Bas purin (dwy fodrwy)`, R`Purine base (two rings)`], 390, 322],
      [36, 370, [R`Bas pyrimidin (un fodrwy)`, R`Pyrimidine base (one ring)`], 190, 330]
    ],
    extra: [["Ribos", "Ribose"], ["Wracil", "Uracil"], ["Bond peptid", "Peptide bond"]]
  };
  const dnaStep = { r: [R`**Labelwch DNA.** Sylwch: mae A yn paru â T gyda **dau** fond hydrogen, ac mae C yn paru â G gyda **thri**. Mae'r ddau edefyn yn **wrthbaralel** (5′ i 3′ a 3′ i 5′).`, R`**Label DNA.** Notice: A pairs with T with **two** hydrogen bonds, and C pairs with G with **three**. The two strands are **antiparallel** (5′ to 3′ and 3′ to 5′).`], ix: "label", ixd: "dna" };
  after("b-nucleic", 0, 1, dnaStep); after("gb-dna", 0, 1, dnaStep); after("gs4-dna", 0, 1, dnaStep);

  // ---------- Plant cell ----------
  const chl = (cx, cy, rot) => `<g transform="rotate(${rot} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy}" rx="26" ry="13" fill="#86efac" stroke="#166534" stroke-width="2.5"/>${[-14, -5, 4, 13].map((dx) => `<rect x="${cx + dx - 3}" y="${cy - 6}" width="6" height="12" rx="1.5" fill="#15803d"/>`).join("")}</g>`;
  const pcell =
    `<rect x="60" y="40" width="500" height="380" rx="26" fill="#bbf7d0" stroke="#166534" stroke-width="10"/>` +
    // plasmodesmata: gaps through the wall
    `<g stroke="#bbf7d0" stroke-width="10"><line x1="60" y1="150" x2="60" y2="166"/><line x1="560" y1="300" x2="560" y2="316"/></g><g stroke="#166534" stroke-width="2"><line x1="52" y1="158" x2="68" y2="158"/><line x1="552" y1="308" x2="568" y2="308"/></g>` +
    `<rect x="70" y="50" width="480" height="360" rx="20" fill="#f7fee7" stroke="#475569" stroke-width="2"/>` +
    // large permanent vacuole with tonoplast
    `<path d="M160,110 C230,86 430,88 488,130 C520,190 518,300 470,350 C400,384 230,382 176,346 C130,300 124,160 160,110 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>` +
    // nucleus pressed to the side, with nucleolus
    `<ellipse cx="112" cy="270" rx="34" ry="44" fill="#dbeafe" stroke="#1e40af" stroke-width="3"/><circle cx="106" cy="262" r="11" fill="#1e3a8a"/>` +
    chl(118, 120, -30) + chl(300, 72, 0) + chl(510, 110, 60) + chl(522, 240, 90) + chl(300, 392, 0) + chl(450, 380, -15) +
    mito(220, 393, 22, 11, 0) +
    // starch grain in the cytoplasm
    `<ellipse cx="96" cy="364" rx="14" ry="10" fill="#fff7ed" stroke="#9a3412" stroke-width="2"/><ellipse cx="96" cy="364" rx="7" ry="5" fill="none" stroke="#9a3412" stroke-width="1.2"/>`;
  IXD["plant-cell"] = {
    w: 640, h: 460, svg: pcell,
    intro: [R`Cell planhigyn (palis) wedi'i symleiddio.`, R`A simplified plant (palisade) cell.`],
    pins: [
      [30, 70, ["Cellfur", "Cell wall"], 62, 90],
      [610, 70, ["Cellbilen", "Cell surface membrane"], 549, 80],
      [320, 230, ["Gwagolyn parhaol", "Permanent vacuole"]],
      [610, 400, ["Tonoplast", "Tonoplast"], 478, 340],
      [30, 260, ["Cnewyllyn", "Nucleus"], 92, 290],
      [210, 22, ["Cloroplast", "Chloroplast"], 290, 66],
      [180, 444, ["Mitocondrion", "Mitochondrion"], 214, 400],
      [610, 230, ["Cytoplasm", "Cytoplasm"], 538, 300],
      [30, 158, ["Plasmodesma", "Plasmodesma"], 56, 158],
      [30, 380, ["Gronyn starts", "Starch grain"], 84, 366]
    ],
    extra: [["Centriolau", "Centrioles"], ["Gronyn glycogen", "Glycogen granule"]]
  };
  const pcellStep = { r: [R`**Labelwch gell planhigyn.** Cymharwch hi â'r gell anifail: pa dri adeiledd sydd mewn celloedd planhigion yn unig?`, R`**Label a plant cell.** Compare it with the animal cell: which three structures are only in plant cells?`], ix: "label", ixd: "plant-cell" };
  after("b-cells", 0, 99, pcellStep); after("gb-cells", 0, 99, pcellStep); after("gs1-cells", 0, 99, pcellStep);

  // ---------- Leaf cross-section ----------
  let leaf = `<rect x="40" y="30" width="560" height="6" fill="#fde68a" stroke="#ca8a04" stroke-width="1.2"/><rect x="40" y="364" width="560" height="5" fill="#fde68a" stroke="#ca8a04" stroke-width="1.2"/>`;
  for (let x = 40; x < 600; x += 40) leaf += `<rect x="${x}" y="36" width="40" height="28" fill="#f0fdf4" stroke="#166534" stroke-width="1.8"/>`;
  for (let x = 44; x < 596; x += 34) { leaf += `<rect x="${x}" y="68" width="30" height="100" rx="10" fill="#bbf7d0" stroke="#166534" stroke-width="1.8"/>`; for (let k = 0; k < 6; k++) leaf += `<circle cx="${x + (k % 2 ? 21 : 9)}" cy="${80 + k * 15}" r="4" fill="#16a34a"/>`; }
  [[70, 200], [120, 228], [72, 270], [160, 190], [200, 250], [130, 300], [190, 312], [236, 190], [420, 200], [470, 236], [520, 196], [560, 250], [400, 280], [450, 310], [520, 300], [568, 318], [250, 316], [340, 318], [92, 330]].forEach(([x, y]) => { leaf += `<ellipse cx="${x}" cy="${y}" rx="22" ry="17" fill="#dcfce7" stroke="#166534" stroke-width="1.8"/><circle cx="${x - 7}" cy="${y - 3}" r="3.5" fill="#16a34a"/><circle cx="${x + 7}" cy="${y + 4}" r="3.5" fill="#16a34a"/>`; });
  leaf += `<circle cx="320" cy="244" r="58" fill="#fef9c3" stroke="#a16207" stroke-width="2.5"/>`;
  [[300, 220], [324, 214], [348, 222], [310, 244], [336, 244]].forEach(([x, y]) => { leaf += `<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#7c2d12" stroke-width="4"/>`; });
  [[296, 272], [314, 278], [332, 276], [348, 268], [322, 262]].forEach(([x, y]) => { leaf += `<circle cx="${x}" cy="${y}" r="6" fill="#fde68a" stroke="#a16207" stroke-width="1.6"/>`; });
  for (let x = 40; x < 600; x += 40) if (x !== 440) leaf += `<rect x="${x}" y="336" width="40" height="28" fill="#f0fdf4" stroke="#166534" stroke-width="1.8"/>`;
  leaf += `<path d="M440,350 C440,330 456,328 458,350 C456,372 440,370 440,350 Z" fill="#bbf7d0" stroke="#166534" stroke-width="2"/><path d="M480,350 C480,330 464,328 462,350 C464,372 480,370 480,350 Z" fill="#bbf7d0" stroke="#166534" stroke-width="2"/><circle cx="447" cy="343" r="2.6" fill="#16a34a"/><circle cx="473" cy="357" r="2.6" fill="#16a34a"/>`;
  leaf += `<path d="M460,372 L460,404" stroke="#0284c7" stroke-width="2" marker-end="none"/><polygon points="460,410 454,398 466,398" fill="#0284c7"/>`;
  IXD.leaf = {
    w: 640, h: 430, svg: leaf,
    intro: [R`Toriad ardraws drwy ddeilen. Mae'r saeth las yn dangos anwedd dŵr yn gadael.`, R`A cross-section through a leaf. The blue arrow shows water vapour leaving.`],
    pins: [
      [620, 24, ["Cwtigl cwyraidd", "Waxy cuticle"], 590, 33],
      [20, 50, ["Epidermis uchaf", "Upper epidermis"], 50, 50],
      [20, 118, ["Mesoffyl palis", "Palisade mesophyll"], 52, 118],
      [20, 220, ["Mesoffyl sbyngaidd", "Spongy mesophyll"], 60, 210],
      [170, 404, ["Gofod aer", "Air space"], 160, 230],
      [400, 158, ["Sylem", "Xylem"], 336, 218],
      [250, 404, ["Ffloem", "Phloem"], 304, 274],
      [20, 350, ["Epidermis isaf", "Lower epidermis"], 50, 350],
      [530, 404, ["Cell warchod", "Guard cell"], 474, 362],
      [380, 404, ["Stoma", "Stoma"], 456, 356],
      [620, 124, ["Cloroplast", "Chloroplast"], 573, 110]
    ],
    extra: [["Blewyn gwreiddyn", "Root hair"], ["Lentisel", "Lenticel"]]
  };
  const leafStep = { r: [R`**Labelwch doriad ardraws deilen.** Meddyliwch sut mae pob haen wedi'i haddasu ar gyfer ffotosynthesis neu gyfnewid nwyon.`, R`**Label a leaf cross-section.** Think about how each layer is adapted for photosynthesis or gas exchange.`], ix: "label", ixd: "leaf" };
  after("gb-photo", 1, 1, leafStep); after("gs1-photo", 1, 1, leafStep); after("b-planttrans", 0, 1, leafStep);

  // ---------- Cell membrane: fluid mosaic model ----------
  let mem = "";
  const skip = (x) => (x >= 150 && x <= 230) || (x >= 390 && x <= 470) || (x >= 520 && x <= 580);
  for (let x = 30; x <= 610; x += 20) {
    if (skip(x)) continue;
    mem += `<path d="M${x - 3},118 L${x - 4},166 M${x + 3},118 L${x + 4},164" stroke="#a16207" stroke-width="2.2" fill="none"/><circle cx="${x}" cy="112" r="8.5" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.8"/>`;
    mem += `<path d="M${x - 3},226 L${x - 4},178 M${x + 3},226 L${x + 4},180" stroke="#a16207" stroke-width="2.2" fill="none"/><circle cx="${x}" cy="232" r="8.5" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.8"/>`;
  }
  // cholesterol between the tails
  [[110, 145], [350, 152], [290, 198]].forEach(([x, y]) => { mem += `<path d="M${x - 5},${y - 16} L${x + 5},${y - 16} L${x + 4},${y + 16} L${x - 4},${y + 16} Z" fill="#fde047" stroke="#a16207" stroke-width="1.6"/>`; });
  // channel protein (with a pore), carrier protein, glycoprotein and an extrinsic protein
  mem += `<path d="M150,92 C146,140 146,210 150,252 L180,252 L180,92 Z M200,92 L200,252 L228,252 C232,210 232,140 228,92 Z" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2.5"/>`;
  mem += `<path d="M392,98 C384,150 386,206 396,246 C420,258 448,258 466,244 C474,200 474,150 466,100 C446,86 412,86 392,98 Z" fill="#a7f3d0" stroke="#047857" stroke-width="2.5"/>`;
  mem += `<path d="M522,100 C516,150 516,200 524,244 C540,254 562,254 576,242 C582,200 582,150 576,102 C560,92 536,92 522,100 Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="2.5"/>`;
  const chain = (x, y) => `<g fill="#fdba74" stroke="#9a3412" stroke-width="1.5">${[[0, 0], [0, -16], [-10, -30], [10, -30], [-18, -44], [16, -44]].map(([dx, dy]) => `<polygon points="${x + dx - 6},${y + dy} ${x + dx},${y + dy - 7} ${x + dx + 6},${y + dy} ${x + dx},${y + dy + 7}"/>`).join("")}</g>`;
  mem += chain(549, 88) + chain(270, 96) + `<circle cx="270" cy="112" r="8.5" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.8"/>`;
  mem += `<ellipse cx="320" cy="262" rx="34" ry="20" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/>`;
  IXD.membrane = {
    w: 640, h: 330, svg: mem,
    intro: [R`Model mosaig hylifol cellbilen. Mae tu allan y gell ar y top.`, R`The fluid mosaic model of a cell membrane. The outside of the cell is at the top.`],
    pins: [
      [40, 40, ["Pen hydroffilig", "Hydrophilic head"], 70, 104],
      [20, 172, ["Cynffonnau hydroffobig", "Hydrophobic tails"], 66, 160],
      [190, 300, ["Protein sianel", "Channel protein"], 190, 230],
      [430, 300, ["Protein cludo", "Carrier protein"], 430, 230],
      [600, 24, ["Glycoprotein", "Glycoprotein"], 556, 44],
      [270, 22, ["Glycolipid", "Glycolipid"], 268, 50],
      [370, 22, ["Colesterol", "Cholesterol"], 352, 138],
      [320, 312, ["Protein anghynhenid", "Extrinsic protein"], 320, 278],
      [620, 172, ["Haen ddwbl ffosffolipid", "Phospholipid bilayer"], 606, 172]
    ],
    extra: [["Cellfur", "Cell wall"], ["Bond peptid", "Peptide bond"]]
  };
  after("b-membranes", 0, 1, { r: [R`**Labelwch y gellbilen.** Mae'r ffosffolipidau a'r proteinau'n gallu symud: dyna pam mae'n "hylifol". Mae'r proteinau wedi'u gwasgaru fel "mosaig".`, R`**Label the cell membrane.** The phospholipids and proteins can move: that's why it's "fluid". The proteins are scattered like a "mosaic".`], ix: "label", ixd: "membrane" });

  // ---------- Nephron ----------
  const neph =
    `<line x1="20" y1="230" x2="600" y2="230" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="6 5"/>` +
    // afferent arteriole in, efferent out, glomerulus knot
    tube("M30,96 L96,96", 12, RED, RED_E) + tube("M100,122 C70,130 50,150 30,150", 9, RED, RED_E) +
    `<circle cx="120" cy="110" r="44" fill="#fef3c7" stroke="#a16207" stroke-width="3"/><circle cx="120" cy="110" r="36" fill="#fffbeb" stroke="#a16207" stroke-width="1.5"/>` +
    `<path d="M96,96 C130,70 150,100 124,112 C100,124 140,140 146,118 C150,96 110,92 104,112 C100,128 122,138 100,122" fill="none" stroke="${RED_E}" stroke-width="6" stroke-linecap="round"/>` +
    // proximal convoluted tubule, loop of Henle, distal convoluted tubule, collecting duct
    gut("M160,96 C200,60 230,140 262,96 C290,60 316,140 330,110 L330,440 C330,480 390,480 390,440 L390,180 C400,140 440,190 460,150 C478,118 500,140 520,120 L560,120 L560,496", 16, "#e0f2fe", "#0369a1") + arrowHead(560, 516, "d", "#0369a1");
  IXD.nephron = {
    w: 620, h: 520, svg: neph,
    intro: [R`Neffron (wedi'i symleiddio). Mae'r llinell doredig yn dangos y ffin rhwng y cortecs a'r medwla.`, R`A nephron (simplified). The dashed line shows the boundary between the cortex and the medulla.`],
    pins: [
      [40, 50, ["Rhydweliyn afferol", "Afferent arteriole"], 60, 96],
      [40, 196, ["Rhydweliyn efferol", "Efferent arteriole"], 50, 150],
      [190, 200, ["Glomerwlws", "Glomerulus"], 128, 114],
      [120, 30, ["Capsiwl Bowman", "Bowman's capsule"], 120, 68],
      [250, 30, ["Tiwbyn troellog procsimol", "Proximal convoluted tubule"], 262, 96],
      [260, 400, ["Dolen Henle", "Loop of Henle"], 330, 400],
      [460, 70, ["Tiwbyn troellog distal", "Distal convoluted tubule"], 460, 150],
      [500, 400, ["Dwythell gasglu", "Collecting duct"], 560, 380]
    ],
    extra: [["Wreter", "Ureter"], ["Pledren", "Bladder"]]
  };
  const nephStep = { r: [R`**Labelwch y neffron.** Dilynwch lwybr yr hidlif o'r capsiwl Bowman i'r ddwythell gasglu.`, R`**Label the nephron.** Follow the path of the filtrate from Bowman's capsule to the collecting duct.`], ix: "label", ixd: "nephron" };
  after("b-kidney", 0, 1, nephStep); after("gb-kidney", 0, 1, nephStep);

  // ---------- Motor neurone ----------
  let neu = `<circle cx="110" cy="150" r="44" fill="#ede9fe" stroke="#5b21b6" stroke-width="3"/><circle cx="104" cy="146" r="15" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2"/>`;
  [[-150, 46], [-110, 56], [-40, 58], [-200, 50], [150, 56], [110, 50], [40, 56], [200, 46]].forEach(([a, l]) => { const r = a * Math.PI / 180, x1 = 110 + 40 * Math.cos(r), y1 = 150 + 40 * Math.sin(r), x2 = 110 + (40 + l) * Math.cos(r), y2 = 150 + (40 + l) * Math.sin(r); neu += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#5b21b6" stroke-width="5" stroke-linecap="round"/><line x1="${x2}" y1="${y2}" x2="${x2 + 14 * Math.cos(r - 0.6)}" y2="${y2 + 14 * Math.sin(r - 0.6)}" stroke="#5b21b6" stroke-width="3" stroke-linecap="round"/><line x1="${x2}" y1="${y2}" x2="${x2 + 14 * Math.cos(r + 0.6)}" y2="${y2 + 14 * Math.sin(r + 0.6)}" stroke="#5b21b6" stroke-width="3" stroke-linecap="round"/>`; });
  neu += `<line x1="154" y1="150" x2="590" y2="150" stroke="#5b21b6" stroke-width="5"/>`;
  for (let x = 180; x < 520; x += 74) neu += `<rect x="${x}" y="136" width="62" height="28" rx="13" fill="#fde68a" stroke="#a16207" stroke-width="2"/><circle cx="${x + 31}" cy="140" r="4" fill="#a16207"/>`;
  [[-40], [-14], [14], [40]].forEach(([dy]) => { neu += `<path d="M590,150 C606,150 612,${150 + dy * 0.5} 626,${150 + dy}" fill="none" stroke="#5b21b6" stroke-width="3.5"/><circle cx="632" cy="${150 + dy}" r="7" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2"/>`; });
  neu += `<line x1="250" y1="230" x2="420" y2="230" stroke="#0f766e" stroke-width="2.5"/><polygon points="430,230 418,224 418,236" fill="#0f766e"/>`;
  IXD.neurone = {
    w: 680, h: 280, svg: neu,
    intro: [R`Niwron echddygol. Mae'r saeth werdd yn dangos cyfeiriad yr ysgogiad nerfol.`, R`A motor neurone. The green arrow shows the direction of the nerve impulse.`],
    pins: [
      [110, 260, ["Corff y gell", "Cell body"], 110, 194],
      [60, 24, ["Dendrit", "Dendrite"], 60, 104],
      [180, 24, ["Cnewyllyn", "Nucleus"], 108, 142],
      [300, 240, ["Acson", "Axon"], 166, 150],
      [400, 60, ["Gwain fyelin (cell Schwann)", "Myelin sheath (Schwann cell)"], 430, 138],
      [520, 240, ["Nod Ranvier", "Node of Ranvier"], 470, 150],
      [650, 260, ["Bwlyn synaptig", "Synaptic knob"], 632, 190]
    ],
    extra: [["Synaps", "Synapse"], ["Derbynnydd", "Receptor"]]
  };
  const neuStep = { r: [R`**Labelwch niwron echddygol.** Mae'r wain fyelin yn ynysu'r acson, felly mae'r ysgogiad yn "neidio" o nod i nod (dargludiad neidiol).`, R`**Label a motor neurone.** The myelin sheath insulates the axon, so the impulse "jumps" from node to node (saltatory conduction).`], ix: "label", ixd: "neurone" };
  after("b-nerve", 0, 1, neuStep); after("gb-nerve", 0, 2, neuStep); after("gs4-control", 0, 2, neuStep);
})();
