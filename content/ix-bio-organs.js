// Detailed, shaded organ drawings for the Biology labelling tool. Original artwork, drawn in code.
// Loaded after ix-bio.js: each entry replaces the simpler first version of the same diagram in window.IXD.
(() => {
  const R = String.raw, IXD = (window.IXD = window.IXD || {});
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  // A shaded cylinder along any path: stacked strokes from a dark edge to an off-centre highlight.
  const pipe = (d, w, pal, cap = "butt") => { const n = 18; let o = `<g fill="none" stroke-linejoin="round" stroke-linecap="${cap}">`; for (let i = 0; i <= n; i++) { const t = i / n, c = t < 0.55 ? mix(pal[0], pal[1], t / 0.55) : mix(pal[1], pal[2], (t - 0.55) / 0.45); o += `<path d="${d}" stroke="${c}" stroke-width="${(w * (1 - 0.86 * t)).toFixed(1)}" transform="translate(${(-w * 0.13 * t).toFixed(1)} ${(-w * 0.07 * t).toFixed(1)})"/>`; } return o + "</g>"; };
  // The open, cut end of a vessel.
  const mouth = (x, y, rx, ry, rot, pal) => `<g transform="rotate(${rot} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${pal[2]}" stroke="${pal[0]}" stroke-width="1.5"/><ellipse cx="${x}" cy="${y}" rx="${rx * 0.74}" ry="${ry * 0.68}" fill="${pal[3]}"/></g>`;
  const BLU = ["#123a72", "#2f6fc0", "#8fc0f2", "#0d2850"], REDD = ["#7d1414", "#cc3030", "#f79a8c", "#4f0c0c"];
  const arrow = (d, x, y, a, c = "#fff", w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M-13,-9 L3,0 L-13,9 Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round" transform="translate(${x} ${y}) rotate(${a})"/>`;

  // ---------- Heart ----------
  const RA = "M214,372 C180,430 176,520 210,574 L332,502 C344,450 338,400 318,372 C286,350 246,350 214,372 Z";
  const RV = "M222,592 C246,684 332,782 470,824 C490,829 493,812 484,794 C450,722 430,640 424,560 L420,500 L346,500 L338,516 Z";
  const LA = "M526,480 C504,440 510,384 550,367 C602,350 656,374 662,420 C664,456 652,482 636,494 Z";
  const LV = "M447,506 C450,604 482,744 558,832 C606,800 652,700 650,600 C649,560 644,526 634,508 L532,498 L511,496 Z";
  const wall = "M196,352 C150,410 146,520 178,592 C206,700 330,812 470,866 C520,890 572,894 606,866 C680,800 716,690 706,580 C704,500 712,430 676,376 C640,330 560,326 520,352 C480,378 440,400 400,420 C370,400 350,370 330,350 C290,326 232,326 196,352 Z";
  const rib = (d) => `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="3" stroke-linecap="round" transform="translate(-2 -2)"/>`;
  const leaf = (d) => `<path d="${d}" fill="#fdf0dc" stroke="#b98d62" stroke-width="1.6" stroke-linejoin="round"/>`;
  const cords = (a) => a.map(([x1, y1, x2, y2]) => `<path d="M${x1},${y1} Q${(x1 + x2) / 2 + 4},${(y1 + y2) / 2} ${x2},${y2}" fill="none" stroke="#fbe9d2" stroke-width="2"/>`).join("");
  const pap = (d) => `<path d="${d}" fill="url(#hpap)" stroke="#8d4444" stroke-width="1.5"/>`;
  const lerpP = (a, b, t) => { const A = a.match(/-?[\d.]+/g).map(Number), B = b.match(/-?[\d.]+/g).map(Number); let i = 0; return a.replace(/-?[\d.]+/g, () => { const v = A[i] + (B[i] - A[i]) * t; i++; return v.toFixed(1); }); };
  // Valve leaflets: [open, closed] shapes with matching points, blended by how open the valve is.
  const AVL = [
    ["M210,574 C224,590 240,604 266,612 C264,592 250,572 232,560 Z", "M210,574 C226,590 250,584 276,556 C262,548 246,550 226,562 Z"],
    ["M332,502 C334,532 328,562 312,590 C298,572 296,546 308,518 Z", "M332,502 C330,528 306,552 276,556 C282,542 296,526 316,510 Z"],
    ["M534,494 C536,522 546,548 564,564 C574,546 570,516 560,496 Z", "M534,494 C540,516 562,528 586,522 C580,508 566,500 552,496 Z"],
    ["M634,504 C634,528 624,550 606,564 C594,546 596,520 606,500 Z", "M634,504 C630,522 608,530 586,522 C594,508 606,502 618,502 Z"]];
  const SLL = [
    ["M349,500 C343,482 344,462 350,446 C358,460 360,484 358,500 Z", "M349,500 C352,474 378,474 383,496 C372,506 358,508 349,500 Z"],
    ["M417,500 C420,482 424,466 432,452 C424,456 412,480 409,500 Z", "M417,500 C414,474 388,474 383,496 C394,506 408,508 417,500 Z"],
    ["M448,500 C444,482 438,466 430,456 C440,460 454,482 457,500 Z", "M448,500 C451,474 474,474 479,496 C470,506 457,508 448,500 Z"],
    ["M510,498 C508,478 500,458 490,444 C492,458 500,482 501,498 Z", "M510,498 C507,474 484,474 479,496 C488,506 501,506 510,498 Z"]];
  const drawHeart = (h) => { const sq = (k, x, y, f) => `transform="translate(${x} ${y}) scale(${(1 - f * k).toFixed(3)}) translate(${-x} ${-y})"`, rT = sq(h.vs, 383, 500, 0.13), lT = sq(h.vs, 500, 498, 0.13), raT = sq(h.as, 262, 520, 0.1), laT = sq(h.as, 584, 490, 0.1), show = (k, x) => k > 0.05 ? `<g opacity="${Math.min(1, k * 1.4).toFixed(2)}">${x}</g>` : ""; return `<defs>
    <linearGradient id="hwall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbd3cd"/><stop offset=".5" stop-color="#ee9f9a"/><stop offset="1" stop-color="#cf6d6d"/></linearGradient>
    <linearGradient id="hpap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eba49c"/><stop offset="1" stop-color="#b45a5a"/></linearGradient>
    <radialGradient id="hrt" cx=".45" cy=".4" r=".75"><stop offset="0" stop-color="#7189bd"/><stop offset=".6" stop-color="#4a5f98"/><stop offset="1" stop-color="#2b3868"/></radialGradient>
    <radialGradient id="hlt" cx=".45" cy=".4" r=".75"><stop offset="0" stop-color="#cb5e5a"/><stop offset=".6" stop-color="#a33c3e"/><stop offset="1" stop-color="#6a1d24"/></radialGradient>
    <clipPath id="hcRV"><path d="${RV}"/></clipPath><clipPath id="hcLV"><path d="${LV}"/></clipPath><clipPath id="hcRA"><path d="${RA}"/></clipPath><clipPath id="hcLA"><path d="${LA}"/></clipPath></defs>` +
    // behind the heart: descending aorta, inferior vena cava, right pulmonary artery, pulmonary veins
    pipe("M560,170 C606,200 612,270 606,360", 60, REDD) +
    pipe("M206,900 L206,560", 58, BLU) + mouth(206, 900, 29, 10, 0, BLU) +
    pipe("M530,306 C430,280 260,272 128,262", 46, BLU) + mouth(128, 262, 9, 23, 4, BLU) +
    pipe("M96,356 L260,372", 30, REDD) + mouth(96, 356, 6, 15, 6, REDD) + pipe("M92,424 L240,420", 30, REDD) + mouth(92, 424, 6, 15, -2, REDD) +
    pipe("M772,372 L620,398", 32, REDD) + mouth(772, 372, 6, 16, -10, REDD) + pipe("M776,444 L630,436", 32, REDD) + mouth(776, 444, 6, 16, 3, REDD) +
    // muscle wall with a paler cut face, then the four chambers
    `<path d="${wall}" fill="url(#hwall)" stroke="#8f3d3f" stroke-width="3"/><path d="${wall}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" transform="translate(436 610) scale(.975) translate(-436 -610)"/>` +
    [[RA, "hrt", raT], [RV, "hrt", rT], [LA, "hlt", laT], [LV, "hlt", lT]].map(([d, g, t]) => `<g ${t}><path d="${d}" fill="url(#${g})" stroke="#fbdcd5" stroke-width="6" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#5a1f2a" stroke-opacity=".55" stroke-width="1.6"/></g>`).join("") +
    // the atrioventricular openings
    `<path d="M222,552 L322,494 L330,532 L238,592 Z" fill="#53689f"/><path d="M545,484 L626,488 L624,520 L546,516 Z" fill="#ab4143"/>` +
    // muscular ridges inside the chambers
    `<g ${rT}><g clip-path="url(#hcRV)">${["M262,650 C300,690 330,700 372,744", "M300,640 C340,690 380,720 430,790", "M352,620 C376,680 408,730 452,776", "M250,622 C262,652 290,700 330,732"].map(rib).join("")}</g></g>` +
    `<g ${lT}><g clip-path="url(#hcLV)">${["M470,600 C484,680 520,750 560,800", "M520,640 C530,700 548,750 574,790", "M628,590 C626,660 604,740 574,800", "M590,650 C588,700 580,740 566,776"].map(rib).join("")}</g></g>` +
    `<g clip-path="url(#hcRA)">${["M196,440 C226,436 240,446 258,440", "M192,476 C220,470 240,482 262,474", "M194,512 C222,504 240,514 262,506"].map(rib).join("")}</g>` +
    // openings: inferior vena cava into the right atrium, pulmonary veins into the left atrium
    `<ellipse cx="216" cy="546" rx="17" ry="11" fill="#1a2750" stroke="#9db4e0" stroke-width="2.5" transform="rotate(-32 216 546)"/><g fill="#4f0c0c" stroke="#f3a79c" stroke-width="2.5"><ellipse cx="634" cy="402" rx="10" ry="13"/><ellipse cx="638" cy="440" rx="9" ry="12"/></g>` +
    // superior vena cava opening into the right atrium
    pipe("M266,72 C262,180 262,280 266,386", 66, BLU) + mouth(266, 72, 33, 11, 0, BLU) + `<path d="M233,382 Q266,402 299,382" fill="none" stroke="#cfe3fb" stroke-width="5" stroke-linecap="round"/>` +
    // aorta: from the left ventricle, behind the pulmonary trunk, over the arch
    pipe("M410,152 C404,110 396,84 388,52", 26, REDD) + mouth(388, 52, 13, 5, -12, REDD) + pipe("M462,132 C462,96 462,70 464,36", 24, REDD) + mouth(464, 36, 12, 5, 0, REDD) + pipe("M514,140 C522,104 530,82 540,54", 24, REDD) + mouth(540, 54, 12, 5, 16, REDD) +
    pipe("M479,500 C470,430 392,396 386,292 C380,176 458,124 530,152 C584,174 606,214 608,276", 68, REDD) +
    // pulmonary trunk from the right ventricle, crossing in front, then the left branch
    pipe("M383,502 C386,430 430,366 500,312 C556,270 622,258 706,236", 72, BLU) + `<g transform="rotate(-15 706 236)">${mouth(706, 236, 13, 36, 0, BLU)}</g>` +
    // cut edges at the two arterial bases, and the semilunar valves
    `<path d="M347,498 Q383,512 419,498" fill="none" stroke="#cfe3fb" stroke-width="5" stroke-linecap="round"/><path d="M446,498 Q479,510 512,496" fill="none" stroke="#ffd0c6" stroke-width="5" stroke-linecap="round"/>` +
    SLL.map(([o, c]) => leaf(lerpP(c, o, h.sl))).join("") +
    // atrioventricular valves, tendons and papillary muscles
    cords([[256, 604 - 40 * (1 - h.av), 292, 690], [268, 610 - 48 * (1 - h.av), 296, 688], [306, 588 - 44 * (1 - h.av), 300, 686], [318, 582 - 46 * (1 - h.av), 306, 690], [556, 558 - 38 * (1 - h.av), 546, 660], [566, 562 - 38 * (1 - h.av), 550, 658], [600, 562 - 38 * (1 - h.av), 616, 660], [608, 556 - 36 * (1 - h.av), 620, 662]]) +
    pap("M282,726 C282,700 290,684 300,682 C311,684 318,704 324,752 C306,748 292,738 282,726 Z") + pap("M528,744 C532,690 538,658 548,654 C558,660 562,700 566,770 C550,764 538,756 528,744 Z") + pap("M606,752 C604,700 608,664 618,656 C630,664 634,690 632,700 C626,722 618,738 606,752 Z") +
    AVL.map(([o, c]) => leaf(lerpP(c, o, h.av))).join("") +
    // blood flow
    show(h.fin, arrow("M262,130 L262,190", 262, 204, 90) + arrow("M268,424 C272,470 276,500 272,530", 271, 546, 97) + arrow("M610,420 C590,430 584,450 584,474", 584, 490, 92) +
      arrow("M50,352 L66,354", 80, 355, 5, "#cc3030", 4) + arrow("M46,424 L62,424", 76, 424, 0, "#cc3030", 4) + arrow("M818,364 L802,367", 788, 370, 170, "#cc3030", 4) + arrow("M822,446 L806,445", 792, 445, 182, "#cc3030", 4)) +
    show(h.fout, arrow("M290,632 C330,676 376,652 380,572", 381, 556, -88) + arrow("M392,452 C400,420 420,390 446,364", 457, 353, -44) + arrow("M592,600 C590,660 516,662 494,570", 490, 554, -104) + arrow("M392,330 C384,280 392,234 420,206", 430, 196, -44) + arrow("M112,262 L92,260", 82, 259, 184, "#2f6fc0", 4) + arrow("M724,232 L748,226", 758, 223, -15, "#2f6fc0", 4)); };
  const heart = drawHeart({ av: 1, sl: 0, as: 0, vs: 0, fin: 1, fout: 1 });
  IXD.heart = Object.assign({}, IXD.heart, {
    w: 860, h: 930, svg: heart, pinr: 21,
    pins: [
      [150, 120, ["Fena cafa uchaf", "Superior vena cava"], 240, 140],
      [640, 90, ["Aorta", "Aorta"], 562, 172],
      [780, 170, ["Rhydweli ysgyfeiniol", "Pulmonary artery"], 660, 248],
      [60, 500, ["Atriwm de", "Right atrium"], 206, 480],
      [810, 530, ["Atriwm chwith", "Left atrium"], 646, 462],
      [828, 300, ["Gwythiennau ysgyfeiniol", "Pulmonary veins"], 740, 378],
      [60, 610, ["Falf atrio-fentriglaidd dde (tricuspid)", "Right atrioventricular (tricuspid) valve"], 244, 592],
      [810, 630, ["Falf atrio-fentriglaidd chwith (bicuspid)", "Left atrioventricular (bicuspid) valve"], 618, 534],
      [810, 730, ["Falf gilgant aortig", "Aortic semilunar valve"], 497, 488],
      [70, 720, ["Fentrigl de", "Right ventricle"], 262, 672],
      [760, 830, ["Fentrigl chwith", "Left ventricle"], 584, 730],
      [400, 902, ["Septwm", "Septum"], 470, 700],
      [90, 850, ["Fena cafa isaf", "Inferior vena cava"], 190, 820],
      [280, 850, ["Tendonau (chordae tendineae)", "Tendons (chordae tendineae)"], 300, 650]
    ]
  });

  // ---------- Cardiac cycle: the same heart driven by time, with left-side pressures ----------
  const keys = (k) => (t) => { t = ((t % 0.8) + 0.8) % 0.8; let i = 0; while (i < k.length - 2 && t > k[i + 1][0]) i++; const [a, u] = k[i], [b, v] = k[i + 1]; return u + (v - u) * (1 - Math.cos(Math.PI * (t - a) / (b - a))) / 2; };
  const pA = keys([[0, 0.7], [0.05, 1.5], [0.1, 0.9], [0.14, 1.0], [0.2, 0.4], [0.42, 1.2], [0.5, 0.75], [0.8, 0.7]]);
  const pV = keys([[0, 0.4], [0.05, 0.9], [0.1, 0.7], [0.15, 10.6], [0.25, 16], [0.36, 12.6], [0.44, 0.5], [0.5, 0.3], [0.8, 0.4]]);
  const pO = keys([[0, 11], [0.15, 10.5], [0.26, 15.6], [0.36, 13], [0.38, 13.3], [0.8, 11]]);
  const cyc = (t) => { const a = pA(t), v = pV(t), o = pO(t), sm = (x) => Math.max(0, Math.min(1, x)); return { a, v, o, av: sm((a - v) / 0.25), sl: sm((v - o) / 0.25), as: t < 0.1 ? Math.sin(Math.PI * t / 0.1) : 0, vs: t > 0.1 && t < 0.44 ? Math.sin(Math.PI * Math.min(1, (t - 0.1) / 0.34)) ** 0.7 : 0 }; };
  const plot = (t) => { const X = (v) => 90 + 720 * v / 0.8, Y = (p) => 1190 - 190 * p / 16, line = (f, c) => { let d = ""; for (let i = 0; i <= 200; i++) d += `${i ? "L" : "M"}${X(0.8 * i / 200).toFixed(1)},${Y(f(Math.min(0.7999, 0.8 * i / 200))).toFixed(1)}`; return `<path d="${d}" fill="none" stroke="${c}" stroke-width="4"/>`; };
    let g = ""; [0, 4, 8, 12, 16].forEach((p) => { g += `<line x1="90" y1="${Y(p)}" x2="810" y2="${Y(p)}" stroke="var(--line)"/><text x="80" y="${Y(p) + 6}" text-anchor="end" font-size="18" fill="var(--muted)">${p}</text>`; });
    [0, 0.2, 0.4, 0.6, 0.8].forEach((v) => { g += `<text x="${X(v)}" y="1214" text-anchor="middle" font-size="18" fill="var(--muted)">${v}</text>`; });
    const c = cyc(t);
    return g + line(pO, "#cc3030") + line(pV, "#14694c") + line(pA, "#2f6fc0") + `<line x1="${X(t)}" y1="985" x2="${X(t)}" y2="1190" stroke="#f59e0b" stroke-width="3"/>` + [[c.o, "#cc3030"], [c.v, "#14694c"], [c.a, "#2f6fc0"]].map(([p, k]) => `<circle cx="${X(t)}" cy="${Y(p)}" r="8" fill="${k}" stroke="#fff" stroke-width="2.5"/>`).join("") + `<text x="810" y="1238" text-anchor="end" font-size="19" font-weight="600" fill="var(--ink)">t / s</text><text x="90" y="972" font-size="19" font-weight="600" fill="var(--ink)">p / kPa</text>`; };
  const nm = (o) => (o ? ["ar agor", "open"] : ["ar gau", "closed"]);
  IXD["cardiac-cycle"] = {
    w: 860, h: 1250, play: { id: "t", s: 6 },
    draw: (p) => { const c = cyc(p.t); return drawHeart({ av: c.av, sl: c.sl, as: c.as, vs: c.vs, fin: c.av > 0.3 ? 1 : 0, fout: c.sl > 0.1 ? 1 : 0 }) + plot(p.t); },
    sl: [{ id: "t", l: ["Amser yn y curiad", "Time in the heartbeat"], min: 0, max: 0.79, step: 0.01, v: 0.6, u: "s", fmt: (v) => v.toFixed(2) }],
    key: 1, curves: [{ l: ["Aorta", "Aorta"], c: "#cc3030" }, { l: ["Fentrigl chwith", "Left ventricle"], c: "#14694c" }, { l: ["Atriwm chwith", "Left atrium"], c: "#2f6fc0" }],
    read: (p) => { const c = cyc(p.t), av = nm(c.av > 0.1), sl = nm(c.sl > 0.02), ph = p.t < 0.1 ? ["Systole atrïaidd", "Atrial systole", "Mae'r atria'n cyfangu ac yn gwthio gweddill y gwaed i'r fentriglau.", "The atria contract and push the last of the blood into the ventricles."] : p.t < 0.4 ? ["Systole fentriglaidd", "Ventricular systole", "Mae'r fentriglau'n cyfangu. Pan fydd eu gwasgedd yn uwch na'r rhydwelïau, mae gwaed yn gadael y galon.", "The ventricles contract. Once their pressure is above the arteries, blood leaves the heart."] : ["Diastole", "Diastole", "Mae cyhyr y galon yn llaesu ac mae gwaed yn llenwi'r galon o'r gwythiennau.", "The heart muscle relaxes and blood fills the heart from the veins."];
      return [`**${ph[0]}.** ${ph[2]}\n\nFalfiau atrio-fentriglaidd: **${av[0]}**. Falfiau cilgant: **${sl[0]}**.`, `**${ph[1]}.** ${ph[3]}\n\nAtrioventricular valves: **${av[1]}**. Semilunar valves: **${sl[1]}**.`]; },
    tasks: [
      { q: ["Dewch o hyd i foment pan fydd y **falfiau cilgant ar agor**.", "Find a moment when the **semilunar valves are open**."], ok: (p) => cyc(p.t).sl > 0.02, why: ["Mae gwasgedd y fentrigl yn uwch na gwasgedd yr aorta, felly mae'r falf yn cael ei gwthio ar agor.", "Ventricular pressure is higher than aortic pressure, so the valve is pushed open."] },
      { q: ["Dewch o hyd i foment pan fydd **pob falf ar gau**.", "Find a moment when **all the valves are closed**."], ok: (p) => { const c = cyc(p.t); return c.sl <= 0.02 && c.av <= 0.1; }, why: ["Mae'r fentrigl yn cyfangu (neu'n llaesu) ond nid yw'r gwasgedd wedi croesi gwasgedd yr aorta na'r atriwm eto, felly nid yw'r cyfaint yn newid.", "The ventricle is contracting (or relaxing) but its pressure hasn't yet crossed the aorta's or the atrium's, so its volume doesn't change."] },
      { q: ["Symudwch i'r **gwasgedd uchaf** yn y fentrigl chwith.", "Move to the **highest pressure** in the left ventricle."], ok: (p) => pV(p.t) > 15.7, why: ["Tua $16$ kPa. Mae wal drwchus y fentrigl chwith yn creu digon o wasgedd i wthio gwaed o amgylch y corff cyfan.", "About $16$ kPa. The thick wall of the left ventricle makes enough pressure to push blood round the whole body."] }
    ]
  };
  const Ls = (window.LESSONS || {})["b-circ"];
  if (Ls && Ls.parts) { const st = Ls.parts[0].steps, i = st.findIndex((x) => x.ixd === "heart"); st.splice(i + 1, 0, { r: [R`**Gwyliwch guriad y galon.** Llusgwch y llithrydd neu pwyswch Chwarae. Cysylltwch y tair cromlin gwasgedd â'r falfiau: mae falf yn agor pan fydd y gwasgedd **y tu ôl iddi** yn uwch na'r gwasgedd o'i blaen.`, R`**Watch a heartbeat.** Drag the slider or press Play. Link the three pressure curves to the valves: a valve opens when the pressure **behind it** is higher than the pressure in front.`], ix: "curve", ixd: "cardiac-cycle" }); }

  // Smooth samples along a list of points (Catmull–Rom): used for segmented tubes such as the colon.
  const along = (pts, gap) => { const out = [], P = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))]; let left = 0, prev = pts[0]; out.push([...pts[0], 0]); for (let i = 0; i < pts.length - 1; i++) for (let k = 1; k <= 40; k++) { const t = k / 40, [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)], q = [0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)); left += Math.hypot(q[0] - prev[0], q[1] - prev[1]); if (left >= gap) { out.push([q[0], q[1], Math.atan2(q[1] - prev[1], q[0] - prev[0]) * 180 / Math.PI]); left = 0; } prev = q; } return out; };
  const ball = (id, a, b, c) => `<radialGradient id="${id}" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const PINK = ["#a4505a", "#ec9a9c", "#ffd9d2", "#5e1f2a"], MUSC = ["#7a2320", "#c4524a", "#f0a08f", "#4a1010"], AIR = ["#4f6675", "#a9bfca", "#edf5f8", "#2b3b46"];
  const flip = (g, W) => `<g transform="translate(${W} 0) scale(-1 1)">${g}</g>`;

  // ---------- Gas exchange system ----------
  const lgL = "M385,262 C342,196 272,206 226,276 C166,366 132,506 130,640 C128,694 150,704 192,684 C252,654 330,650 384,672 C402,604 392,524 396,444 C398,364 402,306 385,262 Z";
  const lgR = "M475,262 C518,196 588,206 634,276 C694,366 728,506 730,640 C732,694 710,704 668,684 C622,662 580,654 534,664 C506,640 526,604 500,566 C470,524 464,484 464,444 C462,364 458,306 475,262 Z";
  const lung = (d) => `<path d="${d}" fill="none" stroke="#c26b78" stroke-width="24" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff3f1" stroke-width="18" stroke-linejoin="round"/><path d="${d}" fill="url(#glung)" stroke="#b65b67" stroke-width="3"/>`;
  const twig = (x, y, a, len, w, n) => { if (!n) return ""; const x2 = x + len * Math.sin(a), y2 = y + len * Math.cos(a), seg = `M${x.toFixed(1)},${y.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)}`; return twig(x2, y2, a - 0.42, len * 0.76, w * 0.68, n - 1) + twig(x2, y2, a + 0.46, len * 0.72, w * 0.66, n - 1) + `<path d="${seg}" stroke="${AIR[0]}" stroke-width="${w.toFixed(1)}" stroke-linecap="round"/><path d="${seg}" stroke="${AIR[1]}" stroke-width="${(w * 0.72).toFixed(1)}" stroke-linecap="round"/><path d="${seg}" stroke="${AIR[2]}" stroke-width="${(w * 0.28).toFixed(1)}" stroke-linecap="round" transform="translate(-${(w * 0.1).toFixed(1)} 0)"/>`; };
  const cage = [[238, 196, -48], [176, 276, -57], [134, 366, -68], [104, 460, -75], [86, 556, -82], [78, 652, -87]];
  const chest = `<path d="M${cage.map((c) => c[0] + "," + c[1]).join(" L")}" fill="none" stroke="#a33a34" stroke-width="34" stroke-linejoin="round"/>` + cage.slice(1).map((c, i) => { const b = cage[i]; let o = ""; for (let k = 2; k < 10; k++) { const t = k / 11, x = b[0] + (c[0] - b[0]) * t, y = b[1] + (c[1] - b[1]) * t; o += `<path d="M${x - 15},${y - 9} L${x + 15},${y + 9}" stroke="#e58d7f" stroke-width="2.6"/>`; } return o; }).join("") + cage.map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="29" ry="20" transform="rotate(${a} ${x} ${y})" fill="url(#gbone)" stroke="#8f7f5c" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="15" ry="8" transform="rotate(${a} ${x} ${y})" fill="#dba89a"/>`).join("");
  let crt = ""; for (let y = 66; y < 226; y += 21) crt += `<path d="M401,${y} C410,${y + 13} 450,${y + 13} 459,${y}" fill="none" stroke="#f7fbfd" stroke-width="10" stroke-linecap="round"/><path d="M401,${y + 5} C410,${y + 18} 450,${y + 18} 459,${y + 5}" fill="none" stroke="#6d8796" stroke-width="2" stroke-linecap="round"/>`;
  const sacs = [[0, -8, 34], [-46, 6, 36], [46, 4, 36], [-72, 52, 34], [72, 50, 34], [-28, 48, 37], [28, 48, 37], [-50, 94, 34], [50, 94, 34], [0, 98, 36]];
  IXD["gas-exchange"] = Object.assign({}, IXD["gas-exchange"], {
    w: 860, h: 1080, pinr: 21,
    svg: `<defs><linearGradient id="glung" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffdcd8"/><stop offset=".55" stop-color="#f4aeb0"/><stop offset="1" stop-color="#d77f88"/></linearGradient>${ball("gbone", "#fffdf3", "#efe3c2", "#c7b385")}<clipPath id="gclip"><path d="${lgL}"/><path d="${lgR}"/></clipPath>${ball("gsac", "#ffe6e1", "#f3a5a4", "#c4606a")}</defs>` +
      chest + flip(chest, 860) + lung(lgL) + lung(lgR) +
      `<g fill="none" stroke="#b65b67" stroke-opacity=".55" stroke-width="3"><path d="M150,520 C230,480 320,440 394,470"/><path d="M200,400 C270,430 340,452 392,462"/><path d="M722,560 C660,500 590,440 468,400"/></g>` +
      `<g clip-path="url(#gclip)">` + twig(300, 366, -0.42, 84, 24, 6) + twig(300, 366, 0.2, 74, 21, 6) + twig(560, 366, 0.42, 84, 24, 6) + twig(560, 366, -0.12, 68, 20, 5) + "</g>" +
      pipe("M424,216 C404,280 350,320 298,368", 38, AIR, "round") + pipe("M436,216 C456,280 510,320 562,368", 38, AIR, "round") + pipe("M430,190 L430,236", 60, AIR, "round") + pipe("M430,40 L430,220", 60, AIR) + mouth(430, 40, 30, 11, 0, AIR) + crt +
      pipe("M84,760 C170,690 330,690 430,732 C530,690 690,690 776,760", 26, MUSC, "round") +
      // magnified alveoli with their capillaries
      `<path d="M604,560 L560,836 M640,566 L744,846" stroke="var(--muted)" stroke-width="2.5" stroke-dasharray="8 7"/><circle cx="640" cy="926" r="136" fill="var(--card)" stroke="var(--muted)" stroke-width="3"/><circle cx="622" cy="556" r="18" fill="none" stroke="var(--muted)" stroke-width="3"/>` +
      pipe("M640,794 L640,880", 32, AIR) + sacs.map(([x, y, r]) => `<circle cx="${640 + x}" cy="${902 + y}" r="${r}" fill="url(#gsac)" stroke="#a84d58" stroke-width="2"/>`).join("") +
      pipe("M612,930 C630,916 650,916 668,930", 11, ["#4d2a72", "#8c5bb0", "#d2b2ea"]) + pipe("M596,990 C620,1010 660,1010 684,990", 11, ["#4d2a72", "#8c5bb0", "#d2b2ea"]) + pipe("M524,872 C556,914 580,950 612,930 M560,908 C566,950 570,976 596,990", 11, BLU, "round") + pipe("M756,872 C724,914 700,950 668,930 M720,908 C714,950 710,976 684,990", 11, REDD, "round"),
    pins: [
      [270, 70, ["Trachea", "Trachea"], 408, 104], [590, 70, ["Cylch o gartilag", "Ring of cartilage"], 452, 134], [560, 170, ["Broncws", "Bronchus"], 494, 312], [40, 780, ["Bronciolyn", "Bronchiole"], 196, 556],
      [440, 1020, ["Alfeoli", "Alveoli"], 640, 966], [300, 800, ["Ysgyfant", "Lung"], 350, 620], [60, 200, ["Asen", "Rib"], 168, 270], [800, 240, ["Cyhyrau rhyngasennol", "Intercostal muscles"], 706, 322],
      [180, 860, ["Llengig", "Diaphragm"], 220, 712], [815, 800, ["Pilenni pliwrol", "Pleural membranes"], 738, 660], [815, 880, ["Capilari", "Capillary"], 743, 899]
    ]
  });

  // ---------- Digestive system ----------
  const COL = ["#8a4a2c", "#dc9c70", "#fbdcb8", "#5a2a14"], ILE = ["#a13d4a", "#ee8f8f", "#ffd3c8", "#5e1f2a"];
  const colon = along([[196, 800], [190, 700], [186, 590], [200, 486], [300, 500], [400, 520], [500, 496], [592, 470], [612, 580], [608, 700], [590, 800], [520, 838], [466, 836]], 38);
  const haus = colon.map(([x, y, a]) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="27" ry="35" transform="rotate(${a.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="url(#gcol)" stroke="#9a5634" stroke-width="2.5"/>`).join("");
  IXD.digestive = Object.assign({}, IXD.digestive, {
    w: 800, h: 1010, pinr: 20,
    svg: `<defs>${ball("gcol", "#ffe7ca", "#e2a578", "#a9633d")}${ball("gliv", "#c8694c", "#98402c", "#5f2218")}${ball("gsto", "#ffd9d0", "#ee9a98", "#b8545e")}${ball("gpan", "#fff0bd", "#ecc562", "#b98a2c")}${ball("ggb", "#c4e08a", "#7ba23a", "#48661a")}</defs>` +
      pipe("M432,20 C432,130 430,200 448,262", 34, PINK) + mouth(432, 20, 17, 6, 0, PINK) +
      // pancreas, then the duodenum curling round its head
      `<path d="M336,436 C380,414 440,420 500,404 C560,388 600,384 622,396 C634,410 616,426 580,434 C520,448 470,456 420,466 C380,476 340,474 336,436 Z" fill="url(#gpan)" stroke="#9b7223" stroke-width="2.5"/>` + [[370, 442], [410, 436], [450, 432], [490, 424], [530, 416], [570, 408], [390, 458], [430, 450], [470, 444], [510, 436]].map(([x, y]) => `<path d="M${x - 14},${y} q14,-13 28,0" fill="none" stroke="#b98a2c" stroke-width="2"/>`).join("") +
      pipe("M476,836 C410,830 396,870 398,950", 48, COL) + haus + `<path d="M${colon.map((c) => c[0].toFixed(1) + "," + c[1].toFixed(1)).join(" L")}" fill="none" stroke="#fff0dc" stroke-opacity=".75" stroke-width="6"/>` +
      `<ellipse cx="398" cy="952" rx="23" ry="8" fill="#5a2a14" stroke="#8a4a2c" stroke-width="3"/>` +
      pipe("M192,826 C186,858 206,872 196,908", 15, COL, "round") +
      pipe("M388,388 C330,376 296,404 306,452 C314,494 350,522 410,534 C500,552 556,560 548,592 C540,620 262,566 256,606 C252,644 552,604 550,644 C548,684 262,636 262,676 C262,716 548,672 540,712 C532,752 280,704 284,742 C288,776 470,730 462,770 C452,806 300,760 222,776", 32, ILE, "round") +
      // liver, gall bladder and stomach
      `<path d="M448,250 C420,196 330,168 232,186 C150,204 112,270 124,344 C132,392 176,398 226,376 C296,346 380,352 440,300 Z" fill="url(#gliv)" stroke="#4d1a12" stroke-width="3"/><path d="M356,186 C360,240 352,296 330,346" fill="none" stroke="#4d1a12" stroke-opacity=".6" stroke-width="3"/>` +
      pipe("M290,372 C300,392 306,400 318,412", 9, ["#48661a", "#7ba23a", "#c4e08a"], "round") + `<ellipse cx="272" cy="378" rx="17" ry="32" transform="rotate(-24 272 378)" fill="url(#ggb)" stroke="#3b5315" stroke-width="2.5"/>` +
      `<path d="M434,258 C444,212 520,176 580,214 C634,252 626,344 564,388 C512,424 440,424 388,402 C376,394 378,376 392,370 C440,374 478,358 480,328 C480,300 440,292 434,258 Z" fill="url(#gsto)" stroke="#8e3a46" stroke-width="3"/>` + ["M520,226 C566,262 566,326 506,370", "M552,226 C602,270 594,336 536,382", "M488,238 C528,270 528,316 492,350"].map((d) => `<path d="${d}" fill="none" stroke="#a84753" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>`).join(""),
    pins: [
      [300, 80, ["Oesoffagws", "Oesophagus"], 422, 110], [710, 220, ["Stumog", "Stomach"], 590, 270], [60, 230, ["Iau", "Liver"], 180, 270], [60, 420, ["Coden y bustl", "Gall bladder"], 264, 390],
      [730, 380, ["Pancreas", "Pancreas"], 602, 402], [60, 520, ["Dwodenwm", "Duodenum"], 304, 440], [730, 600, ["Ilewm (coluddyn bach)", "Ileum (small intestine)"], 520, 640], [60, 640, ["Coluddyn mawr (colon)", "Large intestine (colon)"], 186, 640],
      [560, 930, ["Rectwm", "Rectum"], 404, 890], [280, 970, ["Anws", "Anus"], 390, 954], [80, 900, ["Pendics", "Appendix"], 194, 888]
    ]
  });

  // ---------- Animal cell ----------
  const mitoc = (x, y, a, k) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-88,0 C-88,-44 -40,-46 0,-46 C44,-46 88,-42 88,0 C88,44 42,46 0,46 C-44,46 -88,42 -88,0 Z" fill="url(#gmit)" stroke="#8a4513" stroke-width="4"/><path d="M-76,0 C-76,-30 -60,-36 -54,-34 C-46,-32 -50,18 -42,18 C-34,18 -40,-36 -30,-36 C-20,-36 -26,20 -16,20 C-8,20 -14,-36 -4,-36 C6,-36 0,20 10,20 C18,20 12,-36 22,-36 C32,-36 26,18 36,18 C44,18 38,-34 48,-34 C62,-34 76,-26 76,0 C76,30 50,36 0,36 C-50,36 -76,30 -76,0 Z" fill="#ffe9bf" stroke="#b8651f" stroke-width="4" stroke-linejoin="round"/></g>`;
  const dots = (a) => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="url(#grib)"/>`).join("");
  const RER = ["#4a3f86", "#8d80c9", "#d7d0f5"], SER = ["#2f6d74", "#6fb9bd", "#cdeff0"], GOL = ["#8e2560", "#db6ba3", "#ffd0e4"];
  const arcs = [152, 182, 212].map((r) => { const p = []; for (let i = 0; i <= 40; i++) { const t = (-52 + i * 104 / 40) * Math.PI / 180, q = r + 7 * Math.sin(i * 0.5); p.push([430 + q * Math.cos(t), 350 + q * Math.sin(t)]); } return p; });
  const pore = [15, 60, 100, 145, 190, 235, 280, 325].map((d) => { const t = d * Math.PI / 180; return `<ellipse cx="${430 + 120 * Math.cos(t)}" cy="${350 + 120 * Math.sin(t)}" rx="11" ry="7" transform="rotate(${d} ${430 + 120 * Math.cos(t)} ${350 + 120 * Math.sin(t)})" fill="#cdd9f3" stroke="#3b4f94" stroke-width="2"/>`; }).join("");
  IXD["animal-cell"] = Object.assign({}, IXD["animal-cell"], {
    w: 920, h: 740, pinr: 20,
    svg: `<defs><radialGradient id="gcyt" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#fffdf6"/><stop offset=".7" stop-color="#fbeedd"/><stop offset="1" stop-color="#efd2b8"/></radialGradient>${ball("gnuc", "#dfe8ff", "#a9bdec", "#5c72bb")}${ball("gnul", "#8e79c9", "#523c98", "#2b1c60")}${ball("gmit", "#ffc887", "#ec9345", "#b45f1c")}<linearGradient id="gcen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3cf97"/><stop offset=".35" stop-color="#fbf0cd"/><stop offset="1" stop-color="#a48c52"/></linearGradient>${ball("glys", "#dff2b0", "#9cc653", "#567a1e")}${ball("gves", "#ffe0ee", "#ee93bd", "#a93c76")}${ball("grib", "#9a8f8a", "#4a4340", "#1f1b19")}</defs>` +
      `<path d="M92,350 C84,196 220,74 420,70 C640,64 820,170 836,336 C848,500 730,652 500,668 C264,684 104,536 92,350 Z" fill="#c98f63"/><path d="M92,350 C84,196 220,74 420,70 C640,64 820,170 836,336 C848,500 730,652 500,668 C264,684 104,536 92,350 Z" fill="url(#gcyt)" stroke="#8b5a3a" stroke-width="3" transform="translate(464 369) scale(.982) translate(-464 -369)"/>` +
      `<circle cx="430" cy="350" r="126" fill="#3b4f94"/><circle cx="430" cy="350" r="122" fill="#e3eafb"/><circle cx="430" cy="350" r="114" fill="url(#gnuc)" stroke="#3b4f94" stroke-width="2.5"/>` + pore + ["M352,300 C372,280 392,318 376,336", "M470,276 C500,282 488,312 512,318", "M356,400 C384,392 380,430 406,428", "M478,420 C500,400 512,420 498,440", "M430,262 C446,256 452,280 440,286"].map((d) => `<path d="${d}" fill="none" stroke="#4a5da3" stroke-opacity=".65" stroke-width="8" stroke-linecap="round"/>`).join("") + `<circle cx="420" cy="346" r="37" fill="url(#gnul)"/>` +
      arcs.map((p) => pipe("M" + p.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" L"), 17, RER, "round")).join("") + dots(arcs.flatMap((p, k) => p.filter((_, i) => (i + k) % 4 === 0).map(([x, y], i) => { const a = Math.atan2(y - 350, x - 430), s = i % 2 ? 11 : -11; return [x + s * Math.cos(a), y + s * Math.sin(a)]; }))) +
      ["M190,470 C220,440 250,480 280,456 C306,436 316,470 340,486", "M196,506 C230,480 256,520 288,494 C316,474 330,510 356,520", "M214,544 C246,520 268,556 300,532 C326,516 340,544 362,552", "M230,466 C226,490 236,504 232,524", "M300,460 C296,484 308,498 302,526"].map((d) => pipe(d, 14, SER, "round")).join("") +
      [0, 1, 2, 3, 4].map((i) => pipe(`M${196 + i * 9},${176 + i * 23} C${240 + i * 6},${150 + i * 25} ${306 - i * 4},${150 + i * 25} ${352 - i * 11},${168 + i * 21}`, 15, GOL, "round")).join("") + [[372, 158, 11], [380, 186, 8], [184, 206, 9], [350, 218, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#gves)" stroke="#8e2560" stroke-width="2"/>`).join("") +
      `<circle cx="782" cy="266" r="21" fill="url(#gves)" stroke="#8e2560" stroke-width="2.5"/><circle cx="744" cy="232" r="13" fill="url(#gves)" stroke="#8e2560" stroke-width="2"/>` +
      mitoc(700, 520, -24, 0.95) + mitoc(158, 356, 82, 0.62) + mitoc(520, 604, 6, 0.62) +
      `<circle cx="404" cy="574" r="32" fill="url(#glys)" stroke="#48661a" stroke-width="3"/>` + [[394, 562], [414, 570], [400, 586], [416, 586]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#48661a"/>`).join("") +
      // centrioles: bundles of nine microtubule triplets, at right angles
      `<rect x="560" y="115" width="68" height="34" rx="4" fill="url(#gcen)" stroke="#6b5a35" stroke-width="2.5"/>` + [122, 130, 138, 144].map((y) => `<path d="M560,${y} L628,${y}" stroke="#6b5a35" stroke-opacity=".5" stroke-width="2"/>`).join("") + `<circle cx="660" cy="150" r="21" fill="#f3e4b6" stroke="#6b5a35" stroke-width="2.5"/>` + Array.from({ length: 9 }, (_, i) => { const t = i * 2 * Math.PI / 9; return `<circle cx="${(660 + 14.5 * Math.cos(t)).toFixed(1)}" cy="${(150 + 14.5 * Math.sin(t)).toFixed(1)}" r="3.6" fill="#8a7440"/>`; }).join("") +
      dots([[150, 250], [168, 262], [140, 270], [250, 600], [266, 612], [610, 612], [626, 600], [700, 420], [716, 434], [500, 140], [516, 128], [470, 120], [776, 400], [330, 620], [596, 566]]),
    pins: [
      [470, 414, ["Cnewyllyn", "Nucleus"]], [420, 346, ["Cnewyllan", "Nucleolus"]], [380, 24, ["Amlen y cnewyllyn", "Nuclear envelope"], 410, 230], [880, 470, ["Reticwlwm endoplasmig garw", "Rough endoplasmic reticulum"], 636, 380],
      [70, 610, ["Reticwlwm endoplasmig llyfn", "Smooth endoplasmic reticulum"], 224, 540], [130, 70, ["Cyfarpar Golgi", "Golgi apparatus"], 250, 176], [830, 640, ["Mitocondrion", "Mitochondrion"], 736, 510], [360, 712, ["Lysosom", "Lysosome"], 398, 594],
      [620, 30, ["Centriolau", "Centrioles"], 604, 122], [40, 190, ["Ribosom rhydd", "Free ribosome"], 146, 252], [884, 380, ["Cellbilen", "Cell surface membrane"], 836, 366], [640, 700, ["Cytoplasm", "Cytoplasm"], 640, 584], [880, 190, ["Fesigl", "Vesicle"], 790, 258]
    ]
  });

  // ---------- Plant cell ----------
  const chlo = (x, y, a, k = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><ellipse rx="56" ry="29" fill="url(#pchl)" stroke="#1f5a23" stroke-width="3"/><ellipse rx="49" ry="23" fill="none" stroke="#d9f5c4" stroke-opacity=".6" stroke-width="1.5"/><path d="M-36,2 L36,-2" stroke="#1f5a23" stroke-width="2"/>${[[-32, 0, 4], [-13, -2, 6], [8, 1, 6], [29, -1, 4]].map(([dx, dy, n]) => Array.from({ length: n }, (_, i) => `<rect x="${dx - 8}" y="${dy - n * 2.6 + i * 5.2}" width="16" height="4.2" rx="2" fill="${i % 2 ? "#1f7a2c" : "#2f9a3c"}"/>`).join("")).join("")}</g>`;
  const pw = "M80,60 L820,60 Q850,60 850,90 L850,560 Q850,590 820,590 L80,590 Q50,590 50,560 L50,90 Q50,60 80,60 Z";
  IXD["plant-cell"] = Object.assign({}, IXD["plant-cell"], {
    w: 900, h: 650, pinr: 20,
    svg: `<defs>${ball("pchl", "#c6efa0", "#74c25a", "#3c8a36")}<linearGradient id="pvac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eefaff"/><stop offset=".6" stop-color="#bfe3f3"/><stop offset="1" stop-color="#8fc4dd"/></linearGradient>${ball("pnuc", "#dfe8ff", "#a9bdec", "#5c72bb")}${ball("pnul", "#8e79c9", "#523c98", "#2b1c60")}${ball("gmit", "#ffc887", "#ec9345", "#b45f1c")}${ball("psta", "#ffffff", "#efe6d8", "#bfae92")}</defs>` +
      `<path d="${pw}" fill="#f6f8e2"/>` + pipe(pw, 34, ["#4a7a35", "#93c26c", "#dff0bd"], "round") +
      [[50, 220], [850, 420]].map(([x, y]) => `<rect x="${x - 18}" y="${y - 7}" width="36" height="14" fill="#f6f8e2" stroke="#4a7a35" stroke-width="1.5"/><path d="M${x - 18},${y} L${x + 18},${y}" stroke="#a3703a" stroke-width="2"/>`).join("") +
      `<rect x="69" y="79" width="762" height="492" rx="20" fill="none" stroke="#a3703a" stroke-width="4"/>` +
      `<path d="M250,170 C340,130 620,128 710,186 C756,250 752,420 690,486 C600,536 360,532 282,484 C214,420 206,240 250,170 Z" fill="url(#pvac)" stroke="#2f7fa3" stroke-width="5"/><path d="M286,198 C360,164 470,158 540,164" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-opacity=".7"/>` +
      `<ellipse cx="152" cy="372" rx="58" ry="72" fill="url(#pnuc)" stroke="#3b4f94" stroke-width="4"/><ellipse cx="152" cy="372" rx="52" ry="66" fill="none" stroke="#e3eafb" stroke-width="2"/><circle cx="146" cy="362" r="20" fill="url(#pnul)"/>` +
      chlo(160, 140, -32) + chlo(360, 112, 0) + chlo(560, 110, 4) + chlo(752, 140, 38) + chlo(790, 300, 88) + chlo(740, 524, -28) + chlo(470, 546, 2, 0.82) + chlo(150, 246, 70, 0.85) + mitoc(306, 548, 6, 0.36) + mitoc(794, 420, 80, 0.36) +
      `<ellipse cx="150" cy="500" rx="28" ry="20" fill="url(#psta)" stroke="#86765a" stroke-width="2"/><ellipse cx="145" cy="497" rx="16" ry="11" fill="none" stroke="#a89878" stroke-width="1.5"/><ellipse cx="143" cy="496" rx="7" ry="5" fill="none" stroke="#a89878" stroke-width="1.5"/>`,
    pins: [
      [30, 120, ["Cellfur", "Cell wall"], 52, 160], [872, 180, ["Cellbilen", "Cell surface membrane"], 831, 210], [480, 330, ["Gwagolyn parhaol", "Permanent vacuole"]], [640, 380, ["Tonoplast", "Tonoplast"], 733, 400], [250, 372, ["Cnewyllyn", "Nucleus"], 180, 396],
      [360, 28, ["Cloroplast", "Chloroplast"], 360, 96], [306, 624, ["Mitocondrion", "Mitochondrion"], 306, 554], [600, 624, ["Cytoplasm", "Cytoplasm"], 600, 546], [30, 280, ["Plasmodesma", "Plasmodesma"], 50, 222], [30, 540, ["Gronyn starts", "Starch grain"], 132, 504]
    ]
  });

  // ---------- Cell membrane ----------
  const inP = (x, m = 0) => [[196, 316], [500, 624], [706, 800]].some(([a, b]) => x > a - m && x < b + m);
  const lip = (x, top) => { const y = top ? 190 : 368, d = top ? 1 : -1; return [-5, 5].map((o, i) => `<path d="M${x + o},${y + 8 * d} q${i ? 5 : -4},${20 * d} 0,${36 * d} t${i ? 3 : -2},${36 * d}" fill="none" stroke="#a8741f" stroke-width="5" stroke-linecap="round"/><path d="M${x + o},${y + 8 * d} q${i ? 5 : -4},${20 * d} 0,${36 * d} t${i ? 3 : -2},${36 * d}" fill="none" stroke="#f3cf7a" stroke-width="2.4" stroke-linecap="round"/>`).join("") + `<circle cx="${x}" cy="${y}" r="14" fill="url(#mhd)" stroke="#1d4a8c" stroke-width="1.5"/>`; };
  let mb = ""; for (let k = 3; k >= 1; k--) for (let x = 40 + k * 9; x < 890 - k * 2; x += 28) if (!inP(x, -6)) mb += `<circle cx="${x}" cy="${190 - k * 17}" r="${14 - k * 0.7}" fill="url(#mhd)" stroke="#1d4a8c" stroke-width="1.2" opacity="${1 - k * 0.13}"/>`;
  for (let x = 40; x < 890; x += 28) if (!inP(x, 10)) mb += lip(x, true) + lip(x, false);
  const chol = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0,-34 L9,-24 L9,-4 L0,4 L-9,-4 L-9,-24 Z" fill="url(#mch)" stroke="#8a6a10" stroke-width="2"/><path d="M0,4 q6,12 0,26" fill="none" stroke="#8a6a10" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-38" r="5" fill="#e2574c"/></g>`;
  const sug = (x, y) => [[0, 0], [0, -22], [-15, -40], [15, -40], [-26, -60], [26, -60], [-10, -64]].map(([a, b]) => { let q = ""; for (let i = 0; i < 6; i++) q += `${(x + a + 11 * Math.cos(i * Math.PI / 3)).toFixed(1)},${(y + b + 11 * Math.sin(i * Math.PI / 3)).toFixed(1)} `; return `<polygon points="${q}" fill="url(#msu)" stroke="#1f6b4c" stroke-width="1.8"/>`; }).join("");
  IXD.membrane = Object.assign({}, IXD.membrane, {
    w: 920, h: 530, pinr: 20,
    svg: `<defs>${ball("mhd", "#cfe6ff", "#5c9be0", "#235aa6")}${ball("mpA", "#e6dcff", "#a68be0", "#5f429f")}${ball("mpB", "#ffd9c4", "#ec9460", "#a9532a")}${ball("mpC", "#ffd3e2", "#e27ba4", "#9a3563")}${ball("mpD", "#dff3c0", "#9cc85e", "#577f24")}${ball("mch", "#fff3b0", "#f0cf3f", "#b8921a")}${ball("msu", "#c9f5df", "#5cc495", "#27805b")}</defs>` + mb +
      // channel protein, cut open to show the pore
      `<path d="M206,158 C212,132 300,132 306,158 L306,392 C300,416 212,416 206,392 Z" fill="url(#mpA)" stroke="#452c80" stroke-width="3"/><path d="M238,136 C246,200 246,340 238,411 L274,411 C266,340 266,200 274,136 C262,132 250,132 238,136 Z" fill="#3a2370"/><ellipse cx="256" cy="140" rx="19" ry="7" fill="#25134f" stroke="#e6dcff" stroke-width="2"/>` + [[256, 90], [256, 210], [256, 330], [256, 448]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#ffd34d" stroke="#8a6a10" stroke-width="1.8"/>`).join("") +
      `<path d="M510,160 C516,128 540,140 552,168 C558,184 566,184 572,168 C584,140 610,128 614,160 C622,240 622,330 614,396 C602,420 522,420 510,396 C502,330 502,240 510,160 Z" fill="url(#mpB)" stroke="#7c3a1a" stroke-width="3"/><circle cx="562" cy="156" r="14" fill="#fff" stroke="#7c3a1a" stroke-width="2.5"/>` +
      `<path d="M716,168 C722,134 784,134 790,168 C800,250 800,320 790,388 C780,414 726,414 716,388 C706,320 706,250 716,168 Z" fill="url(#mpC)" stroke="#71264a" stroke-width="3"/>` + sug(753, 128) + sug(404, 168) + chol(362, 262) + chol(656, 262) + chol(446, 322) +
      `<path d="M352,408 C362,384 436,382 452,404 C462,430 432,452 398,450 C366,450 344,434 352,408 Z" fill="url(#mpD)" stroke="#3f5e18" stroke-width="3"/>`,
    pins: [
      [70, 70, ["Pen hydroffilig", "Hydrophilic head"], 68, 178], [40, 470, ["Cynffonnau hydroffobig", "Hydrophobic tails"], 90, 300], [180, 490, ["Protein sianel", "Channel protein"], 220, 390], [570, 490, ["Protein cludo", "Carrier protein"], 562, 380], [850, 60, ["Glycoprotein", "Glycoprotein"], 778, 76],
      [330, 60, ["Glycolipid", "Glycolipid"], 392, 122], [510, 60, ["Colesterol", "Cholesterol"], 653, 246], [400, 500, ["Protein anghynhenid", "Extrinsic protein"], 402, 430], [880, 470, ["Haen ddwbl ffosffolipid", "Phospholipid bilayer"], 852, 340]
    ]
  });

  // ---------- Nephron ----------
  const TUB = ["#8a6d1f", "#e3bd55", "#fff0bd", "#5c4610"], CD = ["#8a4a1c", "#dd9148", "#ffdba8", "#57290a"], CAPS = ["#5b2f7a", "#a274c4", "#e3cbf3"];
  IXD.nephron = Object.assign({}, IXD.nephron, {
    w: 860, h: 920, pinr: 21,
    svg: `<defs><linearGradient id="ncor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7ddd2"/><stop offset="1" stop-color="#f1cbbb"/></linearGradient><linearGradient id="nmed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eab7a5"/><stop offset="1" stop-color="#dd9c88"/></linearGradient>${ball("nbow", "#fff8dc", "#f3dc9a", "#c49f45")}</defs>` +
      `<rect x="10" y="10" width="840" height="400" rx="18" fill="url(#ncor)"/><rect x="10" y="410" width="840" height="500" rx="18" fill="url(#nmed)"/><path d="M10,410 L850,410" stroke="#a55f4a" stroke-width="2.5" stroke-dasharray="10 8"/>` +
      // capillary network wrapped round the loop of Henle
      pipe("M60,236 C70,330 300,330 330,420 C346,480 330,700 356,800 C376,860 520,860 540,800 C560,690 540,520 560,430", 11, BLU, "round") + ["M340,520 C400,500 480,540 548,520", "M342,640 C400,620 480,660 548,640", "M352,750 C420,730 480,770 542,750"].map((d) => pipe(d, 7, CAPS, "round")).join("") +
      pipe("M750,80 L750,880", 46, CD) + mouth(750, 880, 23, 8, 0, CD) + mouth(750, 80, 23, 8, 0, CD) +
      pipe("M240,190 C300,150 290,90 340,90 C392,90 340,190 392,196 C446,200 410,100 462,100 C512,102 470,220 430,250 C396,276 392,310 392,360 L392,430", 32, TUB, "round") +
      pipe("M392,420 L392,740 C392,812 500,812 500,740 L500,600", 18, TUB) + pipe("M500,610 L500,350 C500,300 520,280 556,284 C604,290 560,200 606,196 C656,194 620,290 664,280 C690,272 700,240 744,240", 28, TUB, "round") +
      // Bowman's capsule as a cut cup holding the glomerulus
      `<circle cx="176" cy="196" r="88" fill="url(#nbow)" stroke="#8a6d1f" stroke-width="4"/><circle cx="170" cy="196" r="70" fill="#fffdf2" stroke="#b8933a" stroke-width="3"/>` +
      pipe("M40,150 C80,150 100,158 124,170", 26, REDD) + mouth(40, 150, 7, 13, 0, REDD) + pipe("M40,236 C80,238 104,230 126,216", 17, REDD) + mouth(40, 236, 5, 9, 0, REDD) +
      pipe("M122,170 C140,130 180,130 176,164 C172,196 200,140 216,168 C234,200 180,186 196,214 C212,244 168,254 168,222 C168,196 146,254 134,226 C126,206 160,206 150,186 C142,170 130,196 124,216", 13, REDD, "round") +
      arrow("M392,560 L392,620", 392, 634, 90, "#5c4610", 4) + arrow("M500,560 L500,500", 500, 486, -90, "#5c4610", 4) + arrow("M750,560 L750,620", 750, 634, 90, "#fff", 5),
    pins: [
      [60, 60, ["Rhydweliyn afferol", "Afferent arteriole"], 70, 146], [60, 330, ["Rhydweliyn efferol", "Efferent arteriole"], 84, 240], [180, 360, ["Glomerwlws", "Glomerulus"], 172, 222], [190, 50, ["Capsiwl Bowman", "Bowman's capsule"], 186, 114], [560, 60, ["Tiwbyn troellog procsimol", "Proximal convoluted tubule"], 478, 120],
      [250, 620, ["Dolen Henle", "Loop of Henle"], 390, 680], [650, 90, ["Tiwbyn troellog distal", "Distal convoluted tubule"], 612, 200], [650, 760, ["Dwythell gasglu", "Collecting duct"], 736, 720], [240, 800, ["Capilarïau o amgylch y ddolen", "Capillaries around the loop"], 356, 796]
    ]
  });

  // ---------- Motor neurone ----------
  const NEU = ["#6b4a12", "#e0ab45", "#fff0c0"], MYE = ["#3f6f9b", "#a8cdea", "#f4fbff"];
  const den = (x, y, a, l, w, n) => { const r = a * Math.PI / 180, x2 = x + l * Math.cos(r), y2 = y + l * Math.sin(r), xm = (x + x2) / 2 - 8 * Math.sin(r), ym = (y + y2) / 2 + 8 * Math.cos(r); return (n ? den(x2, y2, a - 28, l * 0.62, w * 0.6, n - 1) + den(x2, y2, a + 24, l * 0.66, w * 0.6, n - 1) : "") + pipe(`M${x.toFixed(1)},${y.toFixed(1)} Q${xm.toFixed(1)},${ym.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`, w, NEU, "round"); };
  const end = [[620, 704], [690, 704], [760, 704]].map(([x, y]) => pipe(`M690,600 C690,640 ${x},640 ${x},${y - 16}`, 11, NEU, "round") + `<path d="M${x - 24},${y + 14} C${x - 24},${y - 16} ${x + 24},${y - 16} ${x + 24},${y + 14} C${x + 12},${y + 20} ${x - 12},${y + 20} ${x - 24},${y + 14} Z" fill="url(#ngld)" stroke="#6b4a12" stroke-width="2"/>` + [[-9, 4], [1, 0], [10, 5]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="3.6" fill="#d14b6a"/>`).join("")).join("");
  const seg = along([[300, 250], [380, 262], [470, 290], [560, 340], [630, 410], [670, 490], [690, 600]], 6), sh = [0, 1, 2, 3, 4].map((i) => { const u = (seg.length - 4) / 5; return [Math.round(4 + i * u), Math.round(4 + i * u + u - 9)]; });
  IXD.neurone = Object.assign({}, IXD.neurone, {
    w: 900, h: 810, pinr: 21,
    svg: `<g transform="translate(44 6)"><defs>${ball("ngld", "#fff0c0", "#ecbd5c", "#b27f22")}${ball("nnuc", "#dcd2ff", "#8f79d1", "#4d3891")}${ball("nmus", "#f6b1a4", "#cd5f55", "#8a2f2b")}</defs>` +
      // the effector: a strip of muscle under the synaptic knobs
      `<path d="M560,748 C640,734 740,734 830,748 L830,792 C740,784 640,784 560,792 Z" fill="url(#nmus)" stroke="#6d2320" stroke-width="2.5"/>` + [756, 766, 776].map((y) => `<path d="M566,${y} C640,${y - 10} 740,${y - 10} 826,${y}" fill="none" stroke="#6d2320" stroke-opacity=".45" stroke-width="2"/>`).join("") +
      [[-150, 70], [-105, 78], [-60, 76], [170, 66], [130, 76], [85, 78]].map(([a, l]) => den(200 + 58 * Math.cos(a * Math.PI / 180), 246 + 58 * Math.sin(a * Math.PI / 180), a, l, 24, 2)).join("") +
      pipe("M" + seg.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" L"), 15, NEU, "round") + pipe("M240,240 L306,250", 24, NEU, "round") + end +
      sh.map(([a, b]) => pipe("M" + seg.slice(a, b + 1).map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" L"), 38, MYE, "round") + (() => { const q = seg[(a + b) >> 1]; return `<ellipse cx="${q[0]}" cy="${q[1]}" rx="13" ry="6" transform="translate(${15 * Math.sin(q[2] * Math.PI / 180)} ${-15 * Math.cos(q[2] * Math.PI / 180)}) rotate(${q[2]} ${q[0]} ${q[1]})" fill="url(#nnuc)" stroke="#32246b" stroke-width="1.5"/>`; })()).join("") +
      `<circle cx="200" cy="246" r="74" fill="url(#ngld)"/><circle cx="200" cy="246" r="74" fill="none" stroke="#b27f22" stroke-opacity=".5" stroke-width="2"/><circle cx="194" cy="246" r="32" fill="url(#nnuc)" stroke="#32246b" stroke-width="2.5"/><circle cx="190" cy="242" r="9" fill="#2a1c5e"/>` +
      arrow("M330,360 C420,376 500,424 540,490", 546, 504, 66, "#14694c", 6) + "</g>",
    pins: [
      [330, 150, ["Corff y gell", "Cell body"], 246, 214], [50, 50, ["Dendrit", "Dendrite"], 122, 194], [330, 450, ["Cnewyllyn", "Nucleus"], 204, 260], [450, 180, ["Acson", "Axon"], 302, 251], [760, 330, ["Gwain fyelin (cell Schwann)", "Myelin sheath (Schwann cell)"], 648, 410], [600, 220, ["Nod Ranvier", "Node of Ranvier"], 0, 0], [500, 660, ["Bwlyn synaptig", "Synaptic knob"], 604, 708], [470, 766, ["Effeithydd (cyhyr)", "Effector (muscle)"], 574, 768]
    ]
  });
  IXD.neurone.pins.forEach((q, i) => { if (i === 1) return; q[0] += 44; q[1] += 6; if (q.length > 3) { q[3] += 44; q[4] += 6; } });
  { const [, b1] = sh[1], a2 = sh[2][0], q = seg[(b1 + a2) >> 1]; IXD.neurone.pins[5][3] = q[0] + 44; IXD.neurone.pins[5][4] = q[1] + 6; }

  // ---------- Leaf cross-section ----------
  { let g = ""; const gr = (x, y, k = 1) => `<ellipse cx="${x}" cy="${y}" rx="${8.5 * k}" ry="${6 * k}" fill="url(#lchl)" stroke="#1f5a23" stroke-width="1.2"/>`;
    const X0 = 60, X1 = 840;
    for (let i = 0; i < 12; i++) g += `<rect x="${X0 + i * 65}" y="64" width="65" height="46" rx="9" fill="url(#lepi)" stroke="#8a9c4a" stroke-width="2.5"/>`;
    for (let i = 0; i < 17; i++) { const x = X0 + 2 + i * 45.8; g += `<rect x="${x}" y="112" width="43" height="164" rx="19" fill="url(#lpal)" stroke="#3f7a35" stroke-width="2.5"/><rect x="${x + 13}" y="136" width="17" height="112" rx="8" fill="#eaf7e0" fill-opacity=".8"/><circle cx="${x + 21}" cy="${258}" r="7" fill="url(#lnuc)"/>` + [0, 1, 2, 3, 4, 5].map((k) => gr(x + 8, 134 + k * 22, 0.85) + gr(x + 35, 142 + k * 21, 0.85)).join(""); }
    [[96, 322, 34, 30], [170, 316, 38, 28], [240, 330, 32, 34], [120, 392, 40, 30], [206, 404, 36, 32], [90, 462, 32, 30], [160, 474, 38, 28], [250, 484, 34, 30], [290, 330, 26, 28], [326, 494, 36, 26], [590, 324, 30, 28], [660, 330, 38, 30], [740, 318, 36, 28], [806, 336, 32, 34], [612, 400, 32, 34], [700, 408, 40, 30], [786, 420, 38, 32], [640, 484, 34, 26], [810, 492, 30, 26], [740, 490, 32, 28], [420, 508, 34, 18]].forEach(([x, y, a, b]) => { g += `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#lspo)" stroke="#3f7a35" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="${a * 0.52}" ry="${b * 0.48}" fill="#eaf7e0" fill-opacity=".85"/>` + [20, 95, 170, 245, 310].map((d) => gr(x + a * 0.74 * Math.cos(d * Math.PI / 180), y + b * 0.72 * Math.sin(d * Math.PI / 180), 0.8)).join(""); });
    // vascular bundle: bundle sheath, xylem above, phloem below
    g += `<ellipse cx="440" cy="392" rx="122" ry="106" fill="#f3f0c8" stroke="#a39238" stroke-width="3"/>` + Array.from({ length: 22 }, (_, i) => { const t = i * 2 * Math.PI / 22; return `<ellipse cx="${(440 + 111 * Math.cos(t)).toFixed(1)}" cy="${(392 + 95 * Math.sin(t)).toFixed(1)}" rx="15" ry="13" fill="url(#lepi)" stroke="#a39238" stroke-width="1.8"/>`; }).join("");
    [[388, 352, 21], [440, 338, 25], [492, 352, 21], [412, 384, 17], [466, 384, 17], [360, 384, 13], [518, 384, 13]].forEach(([x, y, a]) => { g += `<circle cx="${x}" cy="${y}" r="${a}" fill="#fff" stroke="#8d2f24" stroke-width="7"/><circle cx="${x}" cy="${y}" r="${a - 3}" fill="#dceff8" stroke="#d98a7c" stroke-width="1.5"/>`; });
    for (let k = 0; k < 15; k++) { const x = 382 + (k % 6) * 23 + (k > 5 ? 11 : 0) + (k > 10 ? 11 : 0), y = 418 + Math.floor(k / 6) * 20; if (x < 505) g += `<circle cx="${x}" cy="${y}" r="10" fill="url(#lphl)" stroke="#3d63a8" stroke-width="2"/>${k % 3 ? "" : `<circle cx="${x + 9}" cy="${y + 10}" r="4.5" fill="#5f86c9"/>`}`; }
    for (let i = 0; i < 12; i++) if (i !== 8) g += `<rect x="${X0 + i * 65}" y="522" width="65" height="44" rx="9" fill="url(#lepi)" stroke="#8a9c4a" stroke-width="2.5"/>`;
    const guard = `<path d="M580,526 C596,518 606,530 603,544 C606,558 596,570 580,564 C574,552 574,538 580,526 Z" fill="url(#lpal)" stroke="#2f6b2a" stroke-width="2.5"/><path d="M603,530 C607,540 607,550 603,560" fill="none" stroke="#1f4d1c" stroke-width="5" stroke-linecap="round"/>${gr(588, 538, 0.7)}${gr(589, 552, 0.7)}`;
    g += guard + `<g transform="translate(1225 0) scale(-1 1)">${guard}</g>`;
    const cut = (y) => `<path d="M${X0},${y} L${X1},${y}" stroke="#b8a24a" stroke-width="11"/><path d="M${X0},${y - 2} L${X1},${y - 2}" stroke="#f7ecb4" stroke-width="5"/>`;
    g += cut(59) + `<path d="M${X0},572 L578,572 M646,572 L${X1},572" stroke="#b8a24a" stroke-width="7"/>`;
    g += arrow("M612,590 L612,622", 612, 636, 90, "#2f7fb8", 5);
    IXD.leaf = Object.assign({}, IXD.leaf, { w: 900, h: 700, pinr: 20,
      svg: `<defs>${ball("lchl", "#a6e07a", "#4fae3f", "#25702a")}${ball("lnuc", "#dfe8ff", "#8fa5de", "#4a5da3")}${ball("lphl", "#eaf2ff", "#a9c4ee", "#6d92cf")}${ball("lspo", "#e6f7cf", "#b3dd92", "#7ab35f")}<linearGradient id="lepi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfde6"/><stop offset="1" stop-color="#dde8ae"/></linearGradient><linearGradient id="lpal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8fcb70"/><stop offset=".4" stop-color="#cfeeb0"/><stop offset="1" stop-color="#7dbb60"/></linearGradient></defs><rect x="60" y="60" width="780" height="510" fill="#f4faf0"/>` + g,
      pins: [
        [680, 24, ["Cwtigl cwyraidd", "Waxy cuticle"], 680, 58], [26, 90, ["Epidermis uchaf", "Upper epidermis"], 74, 90], [26, 190, ["Mesoffyl palis", "Palisade mesophyll"], 82, 196], [26, 330, ["Mesoffyl sbyngaidd", "Spongy mesophyll"], 84, 326], [160, 664, ["Gofod aer", "Air space"], 190, 356],
        [340, 24, ["Sylem", "Xylem"], 432, 342], [340, 664, ["Ffloem", "Phloem"], 406, 440], [26, 544, ["Epidermis isaf", "Lower epidermis"], 74, 544], [710, 650, ["Cell warchod", "Guard cell"], 640, 550], [510, 650, ["Stoma", "Stoma"], 612, 546], [874, 230, ["Cloroplast", "Chloroplast"], 830, 226]
      ] });
  }
})();
