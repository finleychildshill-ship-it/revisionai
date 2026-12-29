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
})();
