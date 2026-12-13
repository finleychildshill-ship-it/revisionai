// Scene diagrams and lesson animations for Physics Unit 1.
// Attached to lesson steps by [topic, part, step]. Animations only play in Dysgu (lessons), never in Ymarfer.
(() => {
  const SC = (tid, p, s, g) => { const st = window.LESSONS[tid].parts[p].steps[s]; st.g = g; };
  const A = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
  const show = (els, at, dur = 350) => ({ k: "show", els, at, dur });
  const ti = (n) => `ti="${n}"`, li = (n) => `li="${n}"`, pi = (n) => `pi="${n}"`, si = (n) => `si="${n}"`;
  const d30 = Math.PI / 6;

  // ---------- 1.1 Basic physics ----------
  // Scalars and vectors: a push on a crate and a moving car.
  SC("p-basic", 2, 0, {
    x: [0, 13], y: [-0.2, 4.4], equal: 1, axes: 0,
    scene: [["sky", 0, 0, { to: 0.6 }], ["floor", 0, 0.6, { x2: 13 }], ["person", 1.55, 0.6, { pose: "push", h: 2.5 }], ["crate", 3.1, 0.6, { w: 1.4 }], ["road", 6.4, 0.6, { x2: 13, d: 0.5 }], ["car", 8.2, 0.6, { w: 3.2 }]],
    lines: [A(3.85, 1.3, 5.6, 1.3, 1), A(7.4, 3.3, 10.2, 3.3, 2)],
    txt: [[4.7, 1.62, "5 N", 1], [8.8, 3.65, "10 m/s", 2]],
    anim: [{ k: "move", i: 5, at: 0, dur: 2600, p: (u) => [8.2 + 1.6 * u, 0.6], spin: 900 }, { k: "grow", line: 0, at: 300, dur: 600 }, show([ti(0)], 800), { k: "grow", line: 1, at: 1100, dur: 700 }, show([ti(1)], 1700)],
    cap: [R`Mae gan fector **faint** (hyd y saeth) a **chyfeiriad** (y ffordd mae'n pwyntio).`, R`A vector has a **size** (the arrow's length) and a **direction** (the way it points).`]
  });
  // Resolving: pulling a crate with a rope at angle θ.
  const ax0 = 1.8, ay0 = 0.6, FL = 2.6, fx = ax0 + FL * Math.cos(d30), fy = ay0 + FL * Math.sin(d30), hy = 0.94 * 2.6, hx = ax0 + (hy - ay0) / Math.tan(d30), px0 = hx + 0.22 * 2.6;
  SC("p-basic", 3, 1, {
    x: [-0.2, 7.4], y: [-0.4, 3.3], equal: 1, axes: 0,
    scene: [["floor", -0.2, 0, { x2: 7.4 }], ["crate", 1, 0, { w: 1.6, hh: 1.2 }], ["person", px0, 0, { pose: "throw", h: 2.6, face: -1, shirt: "#16a34a" }]],
    lines: [[ax0, ay0, hx, hy, 4], A(ax0, ay0, fx, fy, 0), A(ax0, ay0, fx, ay0, 2), A(fx, ay0, fx, fy, 1), [fx, fy, fx + 0.001, fy, 3]],
    txt: [[2.8, 1.55, "F", 0], [3.0, 0.25, "F cos θ", 2], [fx + 0.2, 1.05, "F sin θ", 1, "start"], [2.55, 0.73, "θ", 9]],
    anim: [{ k: "grow", line: 1, at: 200, dur: 700 }, show([ti(0), ti(3)], 800), { k: "grow", line: 2, at: 1300, dur: 700 }, show([ti(1)], 1900), { k: "grow", line: 3, at: 2300, dur: 700 }, show([ti(2)], 2900)],
    cap: [R`Mae'r grym yn y rhaff (lliw) yn gwneud yr un gwaith â dau rym: un **ar draws** (glas) ac un **i fyny** (coch).`, R`The force in the rope (colour) does the same job as two forces: one **across** (blue) and one **up** (red).`]
  });
  // Moments: two children on a see-saw.
  SC("p-basic", 5, 1, {
    x: [-0.6, 4.6], y: [-0.55, 2.0], equal: 1, axes: 0,
    scene: [["sky", 0, 0, { to: -0.3 }], ["terrain", 0, 0, { pts: [[-0.6, -0.3], [4.6, -0.3]], base: -0.55 }], ["seesaw", 2, 0, { L: 4.2 }], ["person", 0.5, 0.09, { pose: "seat", h: 1.5, shirt: "#e11d48" }], ["person", 3, 0.09, { pose: "seat", h: 1.75, face: -1, shirt: "#0284c7", hair: "#a16207" }]],
    lines: [A(0.5, 0.4, 0.5, -0.22, 1), A(3, 0.45, 3, -0.22, 2), A(2, 1.55, 0.5, 1.55, 3), A(2, 1.55, 3, 1.55, 3), [2, 0.1, 2, 1.75, 3, "dash"], [0.5, 1.2, 0.5, 1.7, 3], [3, 1.3, 3, 1.7, 3]],
    txt: [[0.62, -0.2, "300 N", 1, "start"], [3.12, -0.2, "450 N", 2, "start"], [1.25, 1.7, "1.5 m", 9], [2.5, 1.7, "d = ?", 9], [2.12, 0.42, ["colyn", "pivot"], 3, "start"]],
    cap: [R`Gwrthglocwedd: $300 \times 1.5$. Clocwedd: $450 \times d$. Mae'r si-so'n gytbwys pan fo'r ddau'n hafal.`, R`Anticlockwise: $300 \times 1.5$. Clockwise: $450 \times d$. The see-saw balances when they are equal.`]
  });

  // ---------- 1.2 Kinematics ----------
  // v–t graph draws itself.
  const vt = window.LESSONS["p-kin"].parts[1].steps[0].g;
  vt.anim = [{ k: "draw", fn: 0, at: 200, dur: 2600 }, show([ti(0)], 1200), show([ti(1)], 2700), show([ti(2)], 3100)];
  // suvat: a car accelerating from rest.
  SC("p-kin", 2, 2, {
    x: [0, 60], y: [-2.6, 13], equal: 1, axes: 0,
    scene: [["sky", 0, 0, { to: 0 }], ["road", 0, 0, { x2: 60, d: 2.6 }], ["car", 6, 0, { w: 10, c: "#2563eb" }]],
    lines: [[6, 5.8, 6, 7.4, 9], [51, 5.8, 51, 7.4, 9], A(6, 6.6, 51, 6.6, 3)],
    txt: [[6, 8.2, "0 m", 9], [51, 8.2, "45 m", 9]],
    anim: [{ k: "move", i: 2, at: 300, dur: 3000, p: (u) => [6 + 45 * u * u, 0], spin: 2400 }, { k: "read", at: 300, dur: 3000, x: 1.5, y: 11.2, f: (u) => `t = ${(6 * u).toFixed(1)} s · v = ${(15 * u).toFixed(1)} m/s` }],
    cap: [R`Cyflymiad cyson: mae'r car yn mynd $2.5$ m s$^{-1}$ yn gyflymach bob eiliad, felly mae'n teithio ymhellach bob eiliad.`, R`Constant acceleration: the car goes $2.5$ m s$^{-1}$ faster every second, so it covers more distance each second.`]
  });
  // Free fall: dropping a ball from a cliff, with snapshots every 0.5 s.
  const ff = (t) => 22.1 - 4.905 * t * t;
  SC("p-kin", 3, 0, {
    x: [0, 30], y: [0, 24.4], equal: 1, axes: 0,
    scene: [["sky", 0, 0, { to: 2.5 }], ["terrain", 0, 0, { pts: [[0, 20], [9, 20], [9.15, 12], [9.1, 2.5], [30, 2.5]], rock: 1, base: 0 }], ["person", 8.25, 20, { pose: "stand", h: 3.2 }], ["ball", 9.8, 22.1, { r: 0.45 }]],
    pts: [0.5, 1, 1.5, 2].map((t) => [9.8, ff(t), `${t} s`, 3]),
    lines: [[22.5, 22.1, 22.5, 2.5, 3, "dash"]],
    txt: [[23, 11.5, "19.6 m", 3, "start"]],
    anim: [{ k: "pose", i: 2, from: "stand", to: "push", at: 0, dur: 350, ease: "io" }, { k: "move", i: 3, at: 300, dur: 2000, p: (u) => [9.8, ff(2 * u)] }, ...[0, 1, 2, 3].map((j) => show([pi(j)], 300 + 500 * (j + 1) - 60, 120)), { k: "read", at: 300, dur: 2000, x: 13, y: 23.2, f: (u) => `t = ${(2 * u).toFixed(2)} s · v = ${(19.62 * u).toFixed(1)} m/s` }],
    cap: [R`Mae'r bylchau rhwng y lluniau'n mynd yn fwy: mae'r bêl yn cyflymu.`, R`The gaps between the snapshots get bigger: the ball is speeding up.`]
  });
  // Terminal velocity: graph draws, skydiver alongside.
  const tv = window.LESSONS["p-kin"].parts[3].steps[2].g;
  tv.anim = [{ k: "draw", fn: 0, at: 200, dur: 3000 }, show([ti(0)], 2600)];
  // Projectile: throwing a ball horizontally off a cliff into the sea.
  const PX = (t) => 7.4 + 8 * t, PY = (t) => 20 - 4.905 * t * t, TT = Math.sqrt(40 / 9.81);
  const proj = {
    x: [0, 30], y: [-1.6, 25], equal: 1, axes: 0,
    scene: [["sky", 0, 0, { to: 0 }], ["sea", 8, 0, { x2: 30 }], ["terrain", 0, 0, { pts: [[0, 17.8], [8, 17.8], [8.4, 13], [8.9, 6], [9.4, 0]], rock: 1, base: -1.6 }], ["person", 6.8, 17.8, { pose: "stand", h: 2.4, shirt: "#db2777" }], ["ball", 7.4, 20, { r: 0.42, c: 4 }]],
    lines: [A(7.4, 20, 11.2, 20, 1), [26.5, 0, 26.5, 20, 3, "dash"], [7.4, 20, 26.5, 20, 3, "dash"]],
    txt: [[9.3, 20.7, "8.0 m/s", 1], [27, 10, "20.0 m", 3, "start"], [PX(TT) + 0.7, 2.4, "x = ?", 2, "start"]],
    anim: [{ k: "pose", i: 3, from: "stand", to: "throw", at: 0, dur: 450, ease: "io" }, { k: "move", i: 4, at: 400, dur: 2600, p: (u) => [PX(TT * u), PY(TT * u)], trail: 2 }, show([ti(2)], 2800), { k: "read", at: 400, dur: 2400, x: 12, y: 23.4, f: (u) => `t = ${(TT * u).toFixed(2)} s` }],
    cap: [R`Ar draws: buanedd cyson ($8.0$ m s$^{-1}$). I lawr: cwympo'n rhydd. Mae'r ddau'n digwydd ar yr un pryd.`, R`Across: steady speed ($8.0$ m s$^{-1}$). Down: free fall. Both happen at the same time.`]
  };
  SC("p-kin", 4, 0, proj);
  const pk = window.LESSONS["p-kin"].parts[4].steps[1];
  pk.ex = [R`Mae merch yn taflu pêl yn llorweddol ar $8.0$ m s$^{-1}$ oddi ar glogwyn. Mae'r bêl yn gadael ei llaw $20.0$ m uwchben y môr. Pa mor bell o'r clogwyn mae'n glanio?`, R`A girl throws a ball horizontally at $8.0$ m s$^{-1}$ off a cliff. It leaves her hand $20.0$ m above the sea. How far from the cliff does it land?`];
  pk.s = [[R`**Fertigol yn gyntaf** (i gael yr amser): $u = 0$, $a = 9.81$, $x = 20.0$`, R`$20.0 = \tfrac{1}{2}(9.81)t^2 \Rightarrow t^2 = \dfrac{40.0}{9.81} = 4.08$`, R`$t = 2.02$ s`, R`**Llorweddol:** buanedd cyson, felly $x = 8.0 \times 2.02 = 16.2$ m`], [R`**Vertical first** (to get the time): $u = 0$, $a = 9.81$, $x = 20.0$`, R`$20.0 = \tfrac{1}{2}(9.81)t^2 \Rightarrow t^2 = \dfrac{40.0}{9.81} = 4.08$`, R`$t = 2.02$ s`, R`**Horizontal:** steady speed, so $x = 8.0 \times 2.02 = 16.2$ m`]];

  // ---------- 1.3 Dynamics ----------
  SC("p-dyn", 0, 0, {
    x: [-4.4, 3.6], y: [-2.8, 2.8], equal: 1, axes: 0,
    scene: [["floor", -4.4, -0.6, { x2: 3.6 }], ["person", -1.9, -0.6, { pose: "push", h: 2.4 }], ["crate", 0, -0.6, { w: 2, hh: 1.2 }]],
    lines: [A(0, 0, 0, -2.35, 1), A(0, 0.6, 0, 2.35, 2), A(1, 0, 2.7, 0, 0), A(-1, -0.42, -1.6, -0.42, 3)],
    txt: [[0.3, -2.1, ["pwysau", "weight"], 1, "start"], [0.3, 2.15, ["grym adwaith", "reaction"], 2, "start"], [1.9, 0.32, ["gwthiad", "push"], 0], [-1.3, -1.05, ["ffrithiant", "friction"], 3]],
    anim: [{ k: "grow", line: 0, at: 200, dur: 500 }, show([ti(0)], 650), { k: "grow", line: 1, at: 900, dur: 500 }, show([ti(1)], 1350), { k: "grow", line: 2, at: 1600, dur: 500 }, show([ti(2)], 2050), { k: "grow", line: 3, at: 2300, dur: 400 }, show([ti(3)], 2650)],
    cap: [R`Bocs yn cael ei wthio ar draws llawr: un saeth ar gyfer pob grym **ar y bocs**.`, R`A box being pushed across a floor: one arrow for every force **on the box**.`]
  });
  // Ball hitting a wall and bouncing back slower.
  SC("p-dyn", 2, 2, {
    x: [0, 10], y: [0, 3.2], equal: 1, axes: 0,
    scene: [["floor", 0, 0, { x2: 8.7 }], ["wall", 8.7, 0, { w: 1.1, hh: 3.2 }], ["ball", 1, 0.4, { r: 0.4, c: 4 }]],
    lines: [A(1.2, 2.2, 3.6, 2.2, 1), A(5.6, 1.4, 3.2, 1.4, 2)],
    txt: [[2.4, 2.5, ["cyn: 10 m/s", "before: 10 m/s"], 1], [4.4, 1.7, ["ar ôl: 8.0 m/s", "after: 8.0 m/s"], 2]],
    anim: [{ k: "move", i: 2, at: 200, dur: 2200, p: (u) => u < 0.5 ? [1 + 7.3 * u / 0.5, 0.4] : [8.3 - 5.84 * (u - 0.5) / 0.5, 0.4] }, show([li(1), ti(1)], 1300)],
    cap: [R`Mae'r cyfeiriad yn newid, felly mae'r newid mewn cyflymder yn $10 + 8 = 18$ m s$^{-1}$.`, R`The direction reverses, so the change in velocity is $10 + 8 = 18$ m s$^{-1}$.`]
  });
  // Collision: trolleys stick together.
  SC("p-dyn", 3, 0, {
    x: [0, 12], y: [-0.4, 3.0], equal: 1, axes: 0,
    scene: [["floor", 0, 0, { x2: 12 }], ["trolley", 2, 0, { w: 1.8, hh: 1.0, m: "3.0 kg" }], ["trolley", 7, 0, { w: 1.2, hh: 0.8, c: "#f59e0b", m: "1.0 kg" }]],
    lines: [A(1.3, 1.45, 3.4, 1.45, 1), A(7.4, 1.45, 9.6, 1.45, 2)],
    txt: [[2.35, 1.85, "4.0 m/s", 1], [7, 1.2, ["llonydd", "at rest"], 3], [8.5, 1.85, "3.0 m/s", 2]],
    anim: [{ k: "hide", els: [li(0), ti(0), ti(1)], at: 1150, dur: 250 }, show([li(1), ti(2)], 2300, 300), { k: "move", i: 1, at: 300, dur: 1000, p: (u) => [2 + 3.5 * u, 0] }, { k: "move", i: 1, at: 1300, dur: 1000, p: (u) => [5.5 + 2.625 * u, 0] }, { k: "move", i: 2, at: 1300, dur: 1000, p: (u) => [7 + 2.625 * u, 0] },
      { k: "read", at: 300, dur: 2000, x: 0.4, y: 2.65, f: (u, en) => u < 0.5 ? (en ? "Before: 4.0 m/s" : "Cyn: 4.0 m/s") : (en ? "After: 3.0 m/s (together)" : "Ar ôl: 3.0 m/s (gyda'i gilydd)") }],
    cap: [R`Cyn: troli $3.0$ kg ar $4.0$ m s$^{-1}$, troli $1.0$ kg yn llonydd. Ar ôl: maen nhw'n glynu ac yn symud gyda'i gilydd.`, R`Before: a $3.0$ kg trolley at $4.0$ m s$^{-1}$, a $1.0$ kg trolley at rest. After: they stick and move together.`]
  });

  // ---------- 1.4 Energy ----------
  SC("p-energy", 0, 0, {
    x: [-0.2, 7.4], y: [-0.4, 3.3], equal: 1, axes: 0,
    scene: [["floor", -0.2, 0, { x2: 7.4 }], ["crate", 1, 0, { w: 1.6, hh: 1.2 }], ["person", px0, 0, { pose: "throw", h: 2.6, face: -1, shirt: "#16a34a" }]],
    lines: [[ax0, ay0, hx, hy, 4], A(ax0, ay0, fx, fy, 1), A(ax0, ay0, fx, ay0, 2)],
    txt: [[2.8, 1.55, "30 N", 1], [ax0 + 0.15, 0.22, ["dim ond hwn sy'n gwneud gwaith", "only this does work"], 2, "start"], [2.55, 0.73, "30°", 9]],
    anim: [{ k: "grow", line: 1, at: 200, dur: 700 }, show([ti(0), ti(2)], 800), { k: "grow", line: 2, at: 1400, dur: 800 }, show([ti(1)], 2100)],
    cap: [R`Mae'r bocs yn symud ar draws, felly dim ond y darn ar draws o'r grym ($F\cos\theta$) sy'n gwneud gwaith.`, R`The box moves across, so only the across part of the force ($F\cos\theta$) does work.`]
  });
  const we = window.LESSONS["p-energy"].parts[0].steps[1];
  we.ex = [R`Mae grym $30$ N ar $30°$ i'r llorwedd yn tynnu bocs $8.0$ m ar draws y llawr. Faint o waith sy'n cael ei wneud?`, R`A $30$ N force at $30°$ to the horizontal pulls a box $8.0$ m across the floor. How much work is done?`];
  we.s = [R`$W = Fx\cos\theta = 30 \times 8.0 \times \cos 30°$`, R`$= 240 \times 0.866 = 208$ J`];
  // Conservation: a stone dropped from a wall.
  SC("p-energy", 2, 0, {
    x: [0, 12], y: [-0.5, 5.4], equal: 1, axes: 0,
    scene: [["sky", 0, 0, { to: 0 }], ["terrain", 0, 0, { pts: [[0, 1.9], [4, 1.9], [4.05, 0], [12, 0]], base: -0.5 }], ["person", 3.2, 1.9, { pose: "stand", h: 1.7, shirt: "#9333ea" }], ["ball", 4.35, 3.04, { r: 0.2, c: 3 }]],
    lines: [[5.4, 3.04, 5.4, 0, 3, "dash"]],
    txt: [[5.6, 1.5, "3.0 m", 3, "start"]],
    anim: [{ k: "pose", i: 2, from: "stand", to: "push", at: 0, dur: 350, ease: "io" }, { k: "move", i: 3, at: 400, dur: 1600, p: (u) => [4.35, 3.04 - 2.88 * u * u] }, { k: "read", at: 400, dur: 1600, x: 6.8, y: 4.6, f: (u) => `Eₚ ${Math.round(100 * (1 - u * u))}% · Eₖ ${Math.round(100 * u * u)}%` }, { k: "read", at: 400, dur: 1600, x: 6.8, y: 3.9, f: (u) => `v = ${(7.67 * u).toFixed(2)} m/s` }],
    cap: [R`Wrth i'r garreg gwympo, mae egni potensial ($E_p$) yn troi'n egni cinetig ($E_k$). Mae'r cyfanswm yn aros yr un fath.`, R`As the stone falls, potential energy ($E_p$) turns into kinetic energy ($E_k$). The total stays the same.`]
  });

  // ---------- 1.5 Solids ----------
  SC("p-solids", 0, 0, {
    x: [0, 10], y: [0.2, 6.2], equal: 1, axes: 0,
    scene: [["ceiling", 0.4, 5.6, { x2: 9.6 }], ["spring", 1.6, 5.6, { x2: 1.6, y2: 4.6, n: 5 }], ["spring", 4.6, 5.6, { x2: 4.6, y2: 3.6, n: 8 }], ["crate", 4.6, 2.7, { w: 0.9, hh: 0.9, m: "W" }], ["spring", 7.6, 5.6, { x2: 7.6, y2: 2.6, n: 8 }], ["crate", 7.6, 1.7, { w: 0.9, hh: 0.9, m: "W" }], ["crate", 7.6, 0.8, { w: 0.9, hh: 0.9, m: "W" }]],
    lines: [[0.8, 4.6, 9.4, 4.6, 3, "dash"], A(5.5, 4.6, 5.5, 3.6, 0), A(8.6, 4.6, 8.6, 2.6, 0)],
    txt: [[1.6, 4.2, ["dim llwyth", "no load"], 3], [5.65, 4.05, "x", 0, "start"], [8.75, 3.55, "2x", 0, "start"]],
    cap: [R`Dwbl y llwyth → dwbl yr estyniad. Dyna ddeddf Hooke: $F = kx$.`, R`Double the load → double the extension. That's Hooke's law: $F = kx$.`]
  });

  // ---------- 1.6 Stars ----------
  const starsGraph = window.LESSONS["p-stars"].parts[0].steps[0].g;
  SC("p-stars", 0, 0, {
    x: [0, 12], y: [0, 4], equal: 1, axes: 0,
    dark: 1, scene: [["sky", 0, 0, { to: 0, c: "#0b1224" }], ["star", 2, 2.2, { r: 0.55, k: 2 }], ["star", 6, 2.2, { r: 0.75, k: 0 }], ["star", 10, 2.2, { r: 0.95, k: 1 }]],
    txt: [[2, 0.45, "3000 K", 1], [6, 0.45, "6000 K", 4], [10, 0.45, "20 000 K", 2]],
    cap: [R`Oerach → coch. Poethach → gwyn-felyn. Poethaf → glas.`, R`Cooler → red. Hotter → yellow-white. Hottest → blue.`]
  });
  starsGraph.anim = [{ k: "draw", fn: 0, at: 200, dur: 2000 }, { k: "draw", fn: 1, at: 200, dur: 2000 }];
  SC("p-stars", 0, 1, starsGraph);

  // ---------- 1.7 Particles ----------
  // Beta-minus decay: a neutron turns into a proton, an electron and an antineutrino.
  SC("p-particles", 4, 1, {
    x: [0, 12], y: [0, 5], equal: 1, axes: 0,
    scene: [["sky", 0, 0, { to: 0, c: "#f8fafc" }], ["ball", 6, 2.5, { r: 0.6, c: 3, t: "n" }], ["ball", 6, 2.5, { r: 0.6, c: 1, t: "p" }], ["ball", 6, 2.5, { r: 0.38, c: 2, t: "e⁻" }], ["ball", 6, 2.5, { r: 0.34, c: 5, t: "ν̄" }]],
    txt: [[6, 0.35, "udd → uud   (d → u)", 9], [0.6, 4.5, ["rhyngweithiad gwan", "weak interaction"], 0, "start"]],
    anim: [{ k: "hide", els: [si(1)], at: 900, dur: 300 }, show([si(2), si(3), si(4)], 900, 300),
      { k: "move", i: 2, at: 1000, dur: 1800, p: (u) => [6 - 2.6 * u, 2.5], ease: "out" }, { k: "move", i: 3, at: 1000, dur: 1800, p: (u) => [6 + 4.4 * u, 2.5 + 1.8 * u], ease: "out" }, { k: "move", i: 4, at: 1000, dur: 1800, p: (u) => [6 + 4.6 * u, 2.5 - 1.6 * u], ease: "out" },
      show([ti(0)], 2000), show([ti(1)], 400)],
    cap: [R`Dadfeiliad $\beta^-$: mae cwarc $d$ yn troi'n $u$, felly mae'r niwtron yn troi'n broton, gan saethu electron a gwrthniwtrino allan.`, R`$\beta^-$ decay: a $d$ quark turns into a $u$, so the neutron becomes a proton, firing out an electron and an antineutrino.`]
  });
  // ---------- Static scene diagrams for a few practice questions (no animation) ----------
  const Q = (id, g) => { for (const u of window.UNITS) for (const t of u.topics) for (const q of t.q) if (q.id === id) q.g = g; };
  Q("pq-kin-3", {
    x: [-0.9, 2.2], y: [-0.12, 1.75], equal: 1, axes: 0,
    scene: [["floor", -0.9, 0, { x2: 2.2 }], ["table", -0.6, 1.2, { w: 0.6, floor: 0 }], ["ball", 0, 1.255, { r: 0.05, c: 4 }]],
    fns: [{ f: (x) => 1.255 - 9.81 * x * x / 18, from: 0, to: 1.5, dash: 1, c: 2 }],
    lines: [A(0.02, 1.38, 0.45, 1.38, 1), A(-0.75, 0.6, -0.75, 1.2, 3), A(-0.75, 0.6, -0.75, 0, 3)],
    txt: [[0.25, 1.48, "3.0 m/s", 1], [-0.3, 0.6, "1.20 m", 9]],
    cap: [R`Pêl yn rholio oddi ar fwrdd $1.20$ m o uchder.`, R`A ball rolls off a $1.20$ m high table.`]
  });
  Q("pq-dyn-2", {
    x: [0, 10], y: [-0.3, 2.3], equal: 1, axes: 0,
    scene: [["floor", 0, 0, { x2: 10 }], ["trolley", 2, 0, { w: 1.7, hh: 1.0, m: "2.0 kg" }], ["trolley", 6.6, 0, { w: 1.3, hh: 0.8, c: "#f59e0b", m: "1.0 kg" }]],
    lines: [A(3.1, 0.55, 4.6, 0.55, 1)],
    txt: [[3.85, 0.85, "3.0 m/s", 1], [6.6, 1.15, ["llonydd", "at rest"], 3]],
    cap: [R`Cyn y gwrthdrawiad.`, R`Before the collision.`]
  });
})();
