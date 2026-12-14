// Redrawn physics figures (December 2026 diagram review). Loaded after the lesson and graph files:
// each entry replaces a figure, found by topic and a phrase from its English caption.
(() => {
  const R = String.raw;
  const steps = (t) => { const Ls = (window.LESSONS || {})[t]; if (!Ls) return []; return Ls.parts ? Ls.parts.flatMap((p) => p.steps) : Ls; };
  const capOf = (g) => (g && g.cap ? (Array.isArray(g.cap) ? g.cap[1] : g.cap) : "");
  const swap = (t, phrase, make) => {
    steps(t).forEach((st) => { if (st.g && capOf(st.g).includes(phrase)) st.g = make(st.g); });
    const G = (window.GRAPHS || {})[t]; if (G) G.forEach((g, i) => { if (capOf(g).includes(phrase)) G[i] = Object.assign(make(g), g.step != null ? { step: g.step } : {}); });
  };

  // ---- Idealised stress–strain curve for a ductile metal: straight line, curve over, down to the break. ----
  const ss = (e) => e <= 3 ? 2.4 * e : e <= 7 ? 7.2 + 2 * (1 - Math.exp(-(e - 3) / 0.83)) : 7.2 + 2 * (1 - Math.exp(-4 / 0.83)) - 0.3 * (e - 7) ** 2;
  const at = (e) => [e, ss(e)];
  const ssBase = (extra = {}) => ({
    x: [0, 10], y: [0, 11], xt: 100, yt: 100, fixed: 1,
    fns: [{ f: ss, to: 9 }].concat(extra.fns || []),
    pts: [[...at(3), "", 2], [...at(3.35), "", 2], [...at(3.9), "", 2], [...at(7), "", 0], [...at(9), "", 0]].concat(extra.pts || []),
    lines: [[3.35, 0, 3.35, ss(3.35), 3, "dash"]],
    txt: [
      [9.8, 0.55, ["straen", "strain"], 3, "end"], [0.25, 10.4, ["diriant", "stress"], 3, "start"],
      [2.85, 7.35, "P", 2, "end"], [3.15, 7.95, "E", 2, "end"], [3.9, 8.75, "Y", 2, "middle"], [7, 9.75, "U", 0, "middle"], [9.15, 8.2, "B", 0, "start"],
      [5.0, 5.9, ["P  terfan cyfrannedd", "P  limit of proportionality"], 9, "start"],
      [5.0, 5.0, ["E  terfan elastig", "E  elastic limit"], 9, "start"],
      [5.0, 4.1, ["Y  pwynt ildio", "Y  yield point"], 9, "start"],
      [5.0, 3.2, ["U  diriant torri uchaf", "U  ultimate tensile stress"], 9, "start"],
      [5.0, 2.3, ["B  pwynt torri", "B  breaking point"], 9, "start"],
      [1.7, 0.55, ["elastig", "elastic"], 3, "middle"], [4.3, 0.55, ["plastig →", "plastic →"], 3, "middle"]
    ].concat(extra.txt || []),
    cap: extra.cap
  });
  swap("p-solids", "Stress–strain for a ductile metal", () => ssBase({ cap: [R`Diriant–straen metel hydwyth. Hyd at P mae'n llinell syth (deddf Hooke). Ar ôl E mae'r anffurfiad yn barhaol. Ar Y mae'n ildio, yna mae'n ymestyn yn blastig hyd at U, ac yn torri yn B.`, R`Stress–strain for a ductile metal. Up to P it is a straight line (Hooke's law). After E the deformation is permanent. At Y it yields, then stretches plastically up to U, and breaks at B.`] }));
  swap("p-solids", "Red: a brittle material", () => ssBase({
    fns: [{ f: (e) => 4.5 * e, to: 2.0, c: 1 }], pts: [[2.0, 9.0, "", 1]], txt: [[1.8, 9.6, ["brau: yn torri", "brittle: snaps"], 1, "end"]],
    cap: [R`Lliw: metel hydwyth. Coch: defnydd brau fel gwydr, sy'n llinell syth hyd at y pwynt torri, heb anffurfiad plastig.`, R`Colour: a ductile metal. Red: a brittle material like glass, which is a straight line right up to breaking, with no plastic deformation.`] }));

  // ---- Atom → nucleus → proton, drawn as three zoom levels. ----
  const circ = (cx, cy, r, n = 64) => [...Array(n + 1)].map((_, i) => [cx + r * Math.cos(2 * Math.PI * i / n), cy + r * Math.sin(2 * Math.PI * i / n)]);
  const ball = (x, y, r, c) => [circ(x, y, r, 32), c, 0.85];
  swap("p-particles", "Atom → nucleus", () => ({
    x: [0, 30], y: [0, 11.5], equal: 1, axes: 0, fixed: 1,
    polys: [
      [circ(5, 6, 4.2), 3, 0.06],
      ball(4.75, 6.2, 0.33, 1), ball(5.25, 6.2, 0.33, 3), ball(4.75, 5.75, 0.33, 3), ball(5.25, 5.75, 0.33, 1),
      ball(8.0, 8.9, 0.28, 2), ball(2.1, 3.2, 0.28, 2),
      [circ(15, 6, 3.3), 3, 0.08],
      ball(14.15, 6.85, 0.95, 1), ball(15.85, 6.85, 0.95, 3), ball(14.15, 5.15, 0.95, 3), ball(15.85, 5.15, 0.95, 1),
      [circ(25, 6, 3.3), 1, 0.08],
      ball(24.0, 6.9, 0.75, 1), ball(26.0, 6.9, 0.75, 1), ball(25.0, 5.0, 0.75, 2)
    ],
    par: [{ p: (t) => [5 + 3.6 * Math.cos(t), 6 + 3.6 * Math.sin(t)], t: [0, 2 * Math.PI], c: 3, dash: 1 }],
    lines: [[5.6, 6.6, 12.2, 8.4, 3, "dash"], [5.6, 5.4, 12.2, 3.6, 3, "dash"], [16.4, 7.4, 22.8, 8.6, 3, "dash"], [16.4, 6.3, 22.8, 3.4, 3, "dash"]],
    txt: [[8.6, 9.6, "e⁻", 2, "start"], [1.4, 2.4, "e⁻", 2, "end"],
      [14.15, 6.55, "p", 9], [15.85, 6.55, "n", 9], [14.15, 4.85, "n", 9], [15.85, 4.85, "p", 9],
      [24.0, 6.6, "u", 9], [26.0, 6.6, "u", 9], [25.0, 4.7, "d", 9],
      [5, 0.8, "atom (~10⁻¹⁰ m)", 9], [15, 1.6, ["niwclews (~10⁻¹⁴ m)", "nucleus (~10⁻¹⁴ m)"], 9], [25, 1.6, "proton = uud", 1]],
    cap: [R`Atom → niwclews (protonau coch, niwtronau llwyd) → proton wedi'i wneud o dri chwarc. Mae'r electronau ymhell o'r niwclews: mae'r atom bron i gyd yn wag.`, R`Atom → nucleus (red protons, grey neutrons) → a proton made of three quarks. The electrons are far from the nucleus: the atom is almost all empty space.`]
  }));

  // ---- Black-body curves: the axis is intensity (arddwysedd), not density. ----
  ["p-stars"].forEach((t) => steps(t).forEach((st) => { if (st.g && st.g.txt) st.g.txt.forEach((x) => { if (Array.isArray(x[2]) && x[2][0] === "dwysedd") x[2] = ["arddwysedd", "intensity"]; }); }));
})();
