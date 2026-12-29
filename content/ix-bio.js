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
})();
