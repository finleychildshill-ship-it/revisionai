// Maths A2 Unit 4 lessons (mechanics + 3D vectors). Lesson format v2: parts → steps. g = 9.8 m s^-2. Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const ARROW = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
  const D = Math.PI / 180;

  // block on a slope of angle a (deg), centred at distance d up the slope from (0,0)
  const slopeFig = (a, cap, extra) => {
    const c = Math.cos(a * D), s = Math.sin(a * D), L = 6, d = 3.4, w = 1.4, h = 0.9;
    const P0 = [d * c, d * s], u = [c, s], n = [-s, c];
    const pt = (p, q) => [P0[0] + u[0] * p + n[0] * q, P0[1] + u[1] * p + n[1] * q];
    const ctr = pt(0, h / 2);
    return Object.assign({ x: [-0.6, 7.2], y: [-1.9, 5.2], equal: 1, axes: 0, fixed: 1,
      polys: [[[[0, 0], [L * c, 0], [L * c, L * s]], 3, 0.12], [[pt(-w / 2, 0), pt(w / 2, 0), pt(w / 2, h), pt(-w / 2, h)], 0, 0.35]],
      lines: [[0, 0, L * c, 0, 9], [0, 0, L * c, L * s, 9], ARROW(ctr[0], ctr[1], ctr[0], ctr[1] - 2.2, 1), ARROW(...pt(0, h), ...pt(0, h + 1.6), 2), ARROW(...pt(w / 2, h / 2), ...pt(w / 2 + 1.5, h / 2), 4)],
      par: [{ p: (t) => [0.9 * Math.cos(t), 0.9 * Math.sin(t)], t: [0, a * D], c: 9 }],
      txt: [[1.25, 0.2, "α", 9, "start"], [ctr[0] + 0.2, ctr[1] - 2.0, "mg", 1, "start"], [pt(0, h + 1.6)[0] - 0.2, pt(0, h + 1.6)[1] + 0.1, "R", 2, "end"], [pt(w / 2 + 1.5, h / 2)[0] - 0.1, pt(w / 2 + 1.5, h / 2)[1] + 0.4, "F", 4]], cap }, extra || {});
  };

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= VECTOR KINEMATICS =======================
    veckin: { parts: [
      P("Safle, cyflymder a chyflymiad fel fectorau", "Position, velocity and acceleration as vectors",
        T(R`Mewn dau ddimensiwn, mae gan ronyn **fector safle** $\mathbf{r} = x\mathbf{i} + y\mathbf{j}$ (o'r tarddbwynt). Mae'r syniadau o Uned 2 yn dal i weithio, ond ar gyfer pob cydran ar wahân:
$$\mathbf{v} = \dfrac{d\mathbf{r}}{dt} \qquad \mathbf{a} = \dfrac{d\mathbf{v}}{dt}$$
$$\mathbf{v} = \int \mathbf{a}\,dt \qquad \mathbf{r} = \int \mathbf{v}\,dt$$
Differwch neu integrwch y cydrannau $\mathbf{i}$ a $\mathbf{j}$ **ar wahân**. Wrth integru, mae'r cysonyn yn **fector**, e.e. $\mathbf{c} = c_1\mathbf{i} + c_2\mathbf{j}$.

- **Buanedd** $= |\mathbf{v}|$.
- **Cyfeiriad symud:** cyfeiriad $\mathbf{v}$.
- **"Yn symud tua'r gogledd/i'r un cyfeiriad ag $\mathbf{j}$":** cydran $\mathbf{i}$ y cyflymder yn sero.`, R`In two dimensions, a particle has a **position vector** $\mathbf{r} = x\mathbf{i} + y\mathbf{j}$ (from the origin). The ideas from Unit 2 still work, but for each component separately:
$$\mathbf{v} = \dfrac{d\mathbf{r}}{dt} \qquad \mathbf{a} = \dfrac{d\mathbf{v}}{dt}$$
$$\mathbf{v} = \int \mathbf{a}\,dt \qquad \mathbf{r} = \int \mathbf{v}\,dt$$
Differentiate or integrate the $\mathbf{i}$ and $\mathbf{j}$ components **separately**. When integrating, the constant is a **vector**, e.g. $\mathbf{c} = c_1\mathbf{i} + c_2\mathbf{j}$.

- **Speed** $= |\mathbf{v}|$.
- **Direction of motion:** the direction of $\mathbf{v}$.
- **"Moving north / parallel to $\mathbf{j}$":** the $\mathbf{i}$ component of the velocity is zero.`,
          { g: AX({ x: [-1, 17], y: [-1, 13], xt: 2, yt: 2, equal: 1, par: [{ p: (t) => [t * t, 4 * t - 0.5 * t * t + 2], t: [0, 4], c: 0 }], pts: [[0, 2, "t = 0", 3], [4, 7.5, "t = 2", 3], [16, 10, "t = 4", 3]], lines: [ARROW(4, 7.5, 6.8, 8.9, 1)], txt: [[7, 9.4, "v", 1, "start"]], cap: [R`Llwybr $\mathbf{r} = t^2\mathbf{i} + (2 + 4t - \tfrac{1}{2}t^2)\mathbf{j}$. Mae $\mathbf{v}$ ar dangiad i'r llwybr.`, R`Path $\mathbf{r} = t^2\mathbf{i} + (2 + 4t - \tfrac{1}{2}t^2)\mathbf{j}$. $\mathbf{v}$ is tangent to the path.`] }) }),
        EX(R`Mae $\mathbf{r} = t^2\mathbf{i} + (2 + 4t - \tfrac{1}{2}t^2)\mathbf{j}$. Darganfyddwch y buanedd pan $t = 2$, a phryd mae'r gronyn yn symud yn baralel i $\mathbf{i}$.`, R`$\mathbf{r} = t^2\mathbf{i} + (2 + 4t - \tfrac{1}{2}t^2)\mathbf{j}$. Find the speed when $t = 2$, and when the particle moves parallel to $\mathbf{i}$.`,
          [R`$\mathbf{v} = 2t\mathbf{i} + (4 - t)\mathbf{j}$`, R`$t = 2$: $\mathbf{v} = 4\mathbf{i} + 2\mathbf{j}$, buanedd $= \sqrt{20} = 4.47$ m s$^{-1}$`, R`Paralel i $\mathbf{i}$: cydran $\mathbf{j}$ yn sero: $4 - t = 0 \Rightarrow t = 4$`],
          [R`$\mathbf{v} = 2t\mathbf{i} + (4 - t)\mathbf{j}$`, R`$t = 2$: $\mathbf{v} = 4\mathbf{i} + 2\mathbf{j}$, speed $= \sqrt{20} = 4.47$ m s$^{-1}$`, R`Parallel to $\mathbf{i}$: the $\mathbf{j}$ component is zero: $4 - t = 0 \Rightarrow t = 4$`]),
        MC(R`Mae $\mathbf{v} = 3t^2\mathbf{i} - 2\mathbf{j}$. Beth yw $\mathbf{a}$?`, R`$\mathbf{v} = 3t^2\mathbf{i} - 2\mathbf{j}$. What is $\mathbf{a}$?`,
          [[R`$6t\mathbf{i}$`, R`$6t\mathbf{i}$`], [R`$6t\mathbf{i} - 2\mathbf{j}$`, R`$6t\mathbf{i} - 2\mathbf{j}$`], [R`$t^3\mathbf{i} - 2t\mathbf{j}$`, R`$t^3\mathbf{i} - 2t\mathbf{j}$`]],
          [R`Mae deilliad y cysonyn $-2$ yn sero.`, R`The derivative of the constant $-2$ is zero.`])),
      P("Cyflymiad cyson mewn 2D", "Constant acceleration in 2D",
        T(R`Os yw $\mathbf{a}$ yn **gyson**, mae'r hafaliadau suvat yn gweithio gyda fectorau:
$$\mathbf{v} = \mathbf{u} + \mathbf{a}t \qquad \mathbf{r} = \mathbf{r}_0 + \mathbf{u}t + \tfrac{1}{2}\mathbf{a}t^2$$
(Nid yw $v^2 = u^2 + 2as$ yn gweithio'n uniongyrchol gyda fectorau.)

**Cyfarfod:** mae dau ronyn yn cyfarfod os oes **un** gwerth $t$ lle mae'r ddau fector safle'n hafal, gan wirio **y ddwy** gydran.`, R`If $\mathbf{a}$ is **constant**, the suvat equations work with vectors:
$$\mathbf{v} = \mathbf{u} + \mathbf{a}t \qquad \mathbf{r} = \mathbf{r}_0 + \mathbf{u}t + \tfrac{1}{2}\mathbf{a}t^2$$
($v^2 = u^2 + 2as$ doesn't work directly with vectors.)

**Meeting:** two particles meet if there is **one** value of $t$ where both position vectors are equal, checking **both** components.`),
        EX(R`Mae gronyn yn dechrau yn $(2\mathbf{i} + \mathbf{j})$ m gyda chyflymder $(3\mathbf{i} - \mathbf{j})$ m s$^{-1}$ a chyflymiad cyson $(\mathbf{i} + 2\mathbf{j})$ m s$^{-2}$. Darganfyddwch ei safle ar ôl $4$ s.`, R`A particle starts at $(2\mathbf{i} + \mathbf{j})$ m with velocity $(3\mathbf{i} - \mathbf{j})$ m s$^{-1}$ and constant acceleration $(\mathbf{i} + 2\mathbf{j})$ m s$^{-2}$. Find its position after $4$ s.`,
          [R`$\mathbf{r} = (2\mathbf{i} + \mathbf{j}) + 4(3\mathbf{i} - \mathbf{j}) + \tfrac{1}{2}(16)(\mathbf{i} + 2\mathbf{j})$`, R`$= (2 + 12 + 8)\mathbf{i} + (1 - 4 + 16)\mathbf{j}$`, R`$= (22\mathbf{i} + 13\mathbf{j})$ m`],
          [R`$\mathbf{r} = (2\mathbf{i} + \mathbf{j}) + 4(3\mathbf{i} - \mathbf{j}) + \tfrac{1}{2}(16)(\mathbf{i} + 2\mathbf{j})$`, R`$= (2 + 12 + 8)\mathbf{i} + (1 - 4 + 16)\mathbf{j}$`, R`$= (22\mathbf{i} + 13\mathbf{j})$ m`]),
        MC(R`Beth yw buanedd gronyn gyda $\mathbf{v} = (5\mathbf{i} - 12\mathbf{j})$ m s$^{-1}$?`, R`What is the speed of a particle with $\mathbf{v} = (5\mathbf{i} - 12\mathbf{j})$ m s$^{-1}$?`,
          [[R`$13$ m s$^{-1}$`, R`$13$ m s$^{-1}$`], [R`$-7$ m s$^{-1}$`, R`$-7$ m s$^{-1}$`], [R`$17$ m s$^{-1}$`, R`$17$ m s$^{-1}$`]],
          [R`$\sqrt{25 + 144} = 13$.`, R`$\sqrt{25 + 144} = 13$.`]))
    ] },

    // ======================= PROJECTILES =======================
    projectiles: { parts: [
      P("Y syniad allweddol", "The key idea",
        T(R`**Taflegryn** yw gwrthrych sy'n cael ei daflu ac yna'n symud o dan ddisgyrchiant yn unig (dim gwrthiant aer). Y tric yw trin y symudiad **llorweddol** a'r symudiad **fertigol** **ar wahân**. Yr unig beth sy'n eu cysylltu yw'r **amser** $t$.

Os yw'n cael ei daflu ar fuanedd $U$ ar ongl $\theta$ uwchben y llorwedd:

| | Llorweddol (→) | Fertigol (↑) |
|---|---|---|
| Cyflymder cychwynnol | $U\cos\theta$ | $U\sin\theta$ |
| Cyflymiad | $0$ | $-g$ |
| Cyflymder | $U\cos\theta$ (cyson) | $U\sin\theta - gt$ |
| Dadleoliad | $x = U\cos\theta \, t$ | $y = U\sin\theta \, t - \tfrac{1}{2}gt^2$ |`, R`A **projectile** is an object that is thrown and then moves under gravity only (no air resistance). The trick is to treat the **horizontal** and **vertical** motion **separately**. The only thing linking them is the **time** $t$.

If it is projected at speed $U$ at angle $\theta$ above the horizontal:

| | Horizontal (→) | Vertical (↑) |
|---|---|---|
| Initial velocity | $U\cos\theta$ | $U\sin\theta$ |
| Acceleration | $0$ | $-g$ |
| Velocity | $U\cos\theta$ (constant) | $U\sin\theta - gt$ |
| Displacement | $x = U\cos\theta \, t$ | $y = U\sin\theta \, t - \tfrac{1}{2}gt^2$ |`,
          { g: (() => { const U = 20, th = 30 * D, ux = U * Math.cos(th), uy = U * Math.sin(th), T = 2 * uy / 9.8; return AX({ x: [-6, 40], y: [-2, 8], xt: 5, yt: 2, H: 300, xl: "x / m", yl: "y / m", par: [{ p: (t) => [ux * t, uy * t - 4.9 * t * t], t: [0, T], c: 0 }], lines: [ARROW(0, 0, ux * 0.32, uy * 0.32, 1), ARROW(0, 0, ux * 0.32, 0, 3), ARROW(0, 0, 0, uy * 0.32, 3), [ux * T / 2, 0, ux * T / 2, uy * uy / 19.6, 3, "dash"]], pts: [[ux * T / 2, uy * uy / 19.6, "H = 5.10 m", 1], [ux * T, 0, "", 1]], txt: [[6.5, 3.6, "20 m s⁻¹", 1, "start"], [3, -1.1, "U cos θ", 3], [-0.4, 1.6, "U sin θ", 3, "end"], [ux * T, 1.0, "R = 35.3 m", 1]], cap: [R`Taflu ar $20$ m s$^{-1}$, $30°$: llwybr parabolig. Ar y brig, cyflymder fertigol $= 0$.`, R`Projected at $20$ m s$^{-1}$, $30°$: a parabolic path. At the top, vertical velocity $= 0$.`] }); })() }),
        MC(R`Ar bwynt uchaf llwybr taflegryn, beth sy'n sero?`, R`At the highest point of a projectile's path, what is zero?`,
          [["Y cyflymder fertigol", "The vertical velocity"], ["Y cyflymder llorweddol", "The horizontal velocity"], ["Y cyflymiad", "The acceleration"]],
          [R`Mae'n dal i symud yn llorweddol, ac mae $g$ yn dal i weithredu.`, R`It still moves horizontally, and $g$ still acts.`])),
      P("Amser hedfan, uchder ac amrediad", "Time of flight, height and range",
        T(R`**Uchder mwyaf** $H$: defnyddiwch $v^2 = u^2 + 2as$ yn fertigol gyda $v = 0$.

**Amser hedfan** (yn ôl i'r un lefel): $y = 0$, felly $U\sin\theta \, t - \tfrac{1}{2}gt^2 = 0 \Rightarrow t = \dfrac{2U\sin\theta}{g}$.

**Amrediad** $R$: pellter llorweddol $=$ cyflymder llorweddol $\times$ amser hedfan.

**Lansio o uchder:** os yw'n cael ei daflu o glogwyn $h$ m o uchder, mae'n taro'r ddaear pan $y = -h$ (os yw i fyny'n bositif). Datryswch y cwadratig ar gyfer $t$ a chymerwch y gwreiddyn positif.

**Cyflymder ar amser $t$:** cyfunwch y ddwy gydran: buanedd $= \sqrt{v_x^2 + v_y^2}$ a chyfeiriad $\tan^{-1}\dfrac{v_y}{v_x}$.`, R`**Greatest height** $H$: use $v^2 = u^2 + 2as$ vertically with $v = 0$.

**Time of flight** (back to the same level): $y = 0$, so $U\sin\theta \, t - \tfrac{1}{2}gt^2 = 0 \Rightarrow t = \dfrac{2U\sin\theta}{g}$.

**Range** $R$: horizontal distance $=$ horizontal velocity $\times$ time of flight.

**Launching from a height:** if it is projected from a cliff $h$ m high, it hits the ground when $y = -h$ (if up is positive). Solve the quadratic for $t$ and take the positive root.

**Velocity at time $t$:** combine the two components: speed $= \sqrt{v_x^2 + v_y^2}$ and direction $\tan^{-1}\dfrac{v_y}{v_x}$.`),
        EX(R`Mae pêl yn cael ei chicio ar $20$ m s$^{-1}$ ar $30°$ i'r llorwedd o dir gwastad. Darganfyddwch yr uchder mwyaf, yr amser hedfan a'r amrediad.`, R`A ball is kicked at $20$ m s$^{-1}$ at $30°$ to the horizontal from level ground. Find the greatest height, the time of flight and the range.`,
          [R`$u_x = 20\cos 30° = 17.32$, $u_y = 20\sin 30° = 10$`, R`Uchder: $0 = 10^2 - 19.6H \Rightarrow H = 5.10$ m`, R`Amser: $10t - 4.9t^2 = 0 \Rightarrow t = \dfrac{10}{4.9} = 2.04$ s`, R`Amrediad: $17.32 \times 2.041 = 35.3$ m`],
          [R`$u_x = 20\cos 30° = 17.32$, $u_y = 20\sin 30° = 10$`, R`Height: $0 = 10^2 - 19.6H \Rightarrow H = 5.10$ m`, R`Time: $10t - 4.9t^2 = 0 \Rightarrow t = \dfrac{10}{4.9} = 2.04$ s`, R`Range: $17.32 \times 2.041 = 35.3$ m`]),
        EX(R`Mae carreg yn cael ei thaflu'n llorweddol ar $8$ m s$^{-1}$ o glogwyn $30$ m o uchder. Pa mor bell o waelod y clogwyn mae'n glanio?`, R`A stone is thrown horizontally at $8$ m s$^{-1}$ from a $30$ m high cliff. How far from the foot of the cliff does it land?`,
          [R`Fertigol (i lawr yn bositif): $u = 0$, $s = 30$, $a = 9.8$`, R`$30 = 4.9t^2 \Rightarrow t = 2.474$ s`, R`Llorweddol: $8 \times 2.474 = 19.8$ m`],
          [R`Vertical (down positive): $u = 0$, $s = 30$, $a = 9.8$`, R`$30 = 4.9t^2 \Rightarrow t = 2.474$ s`, R`Horizontal: $8 \times 2.474 = 19.8$ m`]),
        MC(R`Pa ongl lansio sy'n rhoi'r amrediad mwyaf ar dir gwastad?`, R`Which launch angle gives the greatest range on level ground?`,
          [[R`$45°$`, R`$45°$`], [R`$60°$`, R`$60°$`], [R`$90°$`, R`$90°$`]],
          [R`$R = \dfrac{U^2\sin 2\theta}{g}$, ar ei fwyaf pan $2\theta = 90°$.`, R`$R = \dfrac{U^2\sin 2\theta}{g}$, greatest when $2\theta = 90°$.`])),
      P("Hafaliad y llwybr", "Equation of the trajectory",
        T(R`I gael $y$ yn nhermau $x$, dileu $t$: o $x = U\cos\theta \, t$, mae $t = \dfrac{x}{U\cos\theta}$. Amnewid yn yr hafaliad $y$:
$$y = x\tan\theta - \dfrac{gx^2}{2U^2\cos^2\theta}$$
Mae hyn yn **gwadratig** yn $x$, felly mae'r llwybr yn **barabola**. Defnyddiwch hyn i ateb cwestiynau fel "a yw'r bêl yn clirio wal $x$ m i ffwrdd ac $h$ m o uchder?".`, R`To get $y$ in terms of $x$, eliminate $t$: from $x = U\cos\theta \, t$, $t = \dfrac{x}{U\cos\theta}$. Substitute into the $y$ equation:
$$y = x\tan\theta - \dfrac{gx^2}{2U^2\cos^2\theta}$$
This is a **quadratic** in $x$, so the path is a **parabola**. Use it to answer questions like "does the ball clear a wall $x$ m away and $h$ m high?".`),
        MC(R`Gyda $\theta = 45°$, $U = 14$, $g = 9.8$: beth yw $y$ pan $x = 10$?`, R`With $\theta = 45°$, $U = 14$, $g = 9.8$: what is $y$ when $x = 10$?`,
          [[R`$5$ m`, R`$5$ m`], [R`$10$ m`, R`$10$ m`], [R`$2.5$ m`, R`$2.5$ m`]],
          [R`$10(1) - \dfrac{9.8 \times 100}{2 \times 196 \times 0.5} = 10 - 5 = 5$.`, R`$10(1) - \dfrac{9.8 \times 100}{2 \times 196 \times 0.5} = 10 - 5 = 5$.`]))
    ] },

    // ======================= EQUILIBRIUM AND RESOLVING =======================
    equilibrium: { parts: [
      P("Cydrannu grymoedd", "Resolving forces",
        T(R`Mae grym $F$ ar ongl $\theta$ i'r llorwedd yn cael yr **un effaith** â dau rym ar ongl sgwâr:
$$\text{llorweddol: } F\cos\theta \qquad \text{fertigol: } F\sin\theta$$
**Awgrym:** mae'r gydran **wrth ymyl** yr ongl yn cael $\cos$; mae'r gydran **gyferbyn** â'r ongl yn cael $\sin$.

Gallwch ddewis **unrhyw** ddau gyfeiriad perpendicwlar i gydrannu ynddynt. Ar lethr, mae'n haws cydrannu **ar hyd** y llethr ac **ar ongl sgwâr** iddo.`, R`A force $F$ at angle $\theta$ to the horizontal has the **same effect** as two forces at right angles:
$$\text{horizontal: } F\cos\theta \qquad \text{vertical: } F\sin\theta$$
**Tip:** the component **next to** the angle gets $\cos$; the component **opposite** the angle gets $\sin$.

You can choose **any** two perpendicular directions to resolve in. On a slope, it is easier to resolve **along** the slope and **perpendicular** to it.`,
          { g: { x: [-0.8, 5.5], y: [-0.6, 3.6], equal: 1, axes: 0, fixed: 1, lines: [ARROW(0, 0, 4.33, 2.5, 0), [0, 0, 4.33, 0, 3, "dash"], [4.33, 0, 4.33, 2.5, 3, "dash"], [-0.6, 0, 5.2, 0, 9]], par: [{ p: (t) => [0.9 * Math.cos(t), 0.9 * Math.sin(t)], t: [0, 30 * D], c: 9 }], txt: [[2, 1.55, "F", 0, "end"], [1.05, 0.2, "θ", 9, "start"], [2.2, -0.35, "F cos θ", 3], [4.45, 1.25, "F sin θ", 3, "start"]], cap: [R`Mae $F$ yn cyfateb i $F\cos\theta$ yn llorweddol a $F\sin\theta$ yn fertigol.`, R`$F$ is equivalent to $F\cos\theta$ horizontally and $F\sin\theta$ vertically.`] } }),
        MC(R`Mae grym $10$ N yn gweithredu ar $60°$ uwchben y llorwedd. Beth yw'r gydran fertigol?`, R`A $10$ N force acts at $60°$ above the horizontal. What is the vertical component?`,
          [[R`$8.66$ N`, R`$8.66$ N`], [R`$5$ N`, R`$5$ N`], [R`$10$ N`, R`$10$ N`]],
          [R`$10\sin 60° = 8.66$ N.`, R`$10\sin 60° = 8.66$ N.`])),
      P("Ecwilibriwm", "Equilibrium",
        T(R`Mae gronyn mewn **ecwilibriwm** pan mae'r grym cydeffaith yn sero: mae'n ddisymud neu'n symud ar gyflymder cyson. Felly:
- mae'r grymoedd i **bob** cyfeiriad yn cydbwyso;
- cydrannwch i ddau gyfeiriad, a gosodwch bob un yn hafal i sero (neu "i fyny = i lawr", "chwith = dde").

**Ecwilibriwm cyfyngol:** mae'r gronyn **ar fin** symud (gweler ffrithiant).

**Triongl grymoedd:** os yw tri grym mewn ecwilibriwm, maent yn ffurfio triongl caeedig pen-wrth-gynffon. Gallwch ddefnyddio'r rheolau sin a chosin.`, R`A particle is in **equilibrium** when the resultant force is zero: it is at rest or moving at constant velocity. So:
- the forces in **every** direction balance;
- resolve in two directions, and set each equal to zero (or "up = down", "left = right").

**Limiting equilibrium:** the particle is **on the point of** moving (see friction).

**Triangle of forces:** if three forces are in equilibrium, they form a closed triangle tip-to-tail. You can use the sine and cosine rules.`,
          { g: { x: [-4.2, 4.2], y: [-2.6, 2.4], equal: 1, axes: 0, fixed: 1, lines: [[-4, 2, 4, 2, 9], [-1.155, 2, 0, 0, 0], [2, 2, 0, 0, 2], [0, 0, 0, 2, 3, "dash"], ARROW(0, 0, 0, -2.2, 1)], pts: [[0, 0, "", 9]], txt: [[-0.8, 0.8, "T₁", 0, "end"], [1.2, 0.8, "T₂", 2, "start"], [0.2, -2.0, "5g", 1, "start"], [-0.12, 1.25, "30°", 3, "end"], [0.15, 1.25, "45°", 3, "start"]], cap: [R`Màs $5$ kg yn hongian o ddau linyn ar $30°$ a $45°$ i'r fertigol.`, R`A $5$ kg mass hanging from two strings at $30°$ and $45°$ to the vertical.`] } }),
        EX(R`Mae màs $5$ kg yn hongian o ddau linyn sy'n gwneud onglau $30°$ a $45°$ â'r **fertigol**. Darganfyddwch y tyniannau.`, R`A $5$ kg mass hangs from two strings making angles of $30°$ and $45°$ with the **vertical**. Find the tensions.`,
          [R`→: $T_1\sin 30° = T_2\sin 45°$`, R`↑: $T_1\cos 30° + T_2\cos 45° = 49$`, R`O'r cyntaf: $T_1 = \sqrt{2}\,T_2$; amnewid: $T_2(\sqrt{2}\cos 30° + \cos 45°) = 49$`, R`$T_2 = \dfrac{49}{1.932} = 25.4$ N, $T_1 = 35.9$ N`],
          [R`→: $T_1\sin 30° = T_2\sin 45°$`, R`↑: $T_1\cos 30° + T_2\cos 45° = 49$`, R`From the first: $T_1 = \sqrt{2}\,T_2$; substitute: $T_2(\sqrt{2}\cos 30° + \cos 45°) = 49$`, R`$T_2 = \dfrac{49}{1.932} = 25.4$ N, $T_1 = 35.9$ N`]),
        MC(R`Mae bocs yn symud ar gyflymder cyson ar draws llawr. Beth yw'r grym cydeffaith?`, R`A box moves at constant velocity across a floor. What is the resultant force?`,
          [["Sero", "Zero"], ["I gyfeiriad y symudiad", "In the direction of motion"], ["Y ffrithiant", "The friction"]],
          [R`Cyflymder cyson: ecwilibriwm.`, R`Constant velocity: equilibrium.`]))
    ] },

    // ======================= FRICTION =======================
    friction: { parts: [
      P("Model ffrithiant", "The friction model",
        T(R`Mae **ffrithiant** yn gweithredu ar hyd yr arwyneb, yn **gwrthwynebu** symudiad (neu'r symudiad a fyddai'n digwydd). Nid yw'n rym sefydlog: mae'n tyfu i gydbwyso grymoedd eraill, hyd at uchafswm:
$$F \le \mu R$$
- $\mu$: y **cyfernod ffrithiant** (yn dibynnu ar yr arwynebau; $\mu = 0$ yw llyfn);
- $R$: yr **adwaith normal**.

- **Disymud, ddim ar fin symud:** $F < \mu R$ (darganfyddwch $F$ drwy gydbwyso grymoedd).
- **Ecwilibriwm cyfyngol** (ar fin symud): $F = \mu R$.
- **Yn symud:** $F = \mu R$, i'r cyfeiriad dirgroes i'r symudiad.

**Gofal:** nid yw $R$ bob amser yn $mg$. Os yw grym yn tynnu ar ongl, mae'n newid $R$.`, R`**Friction** acts along the surface, **opposing** motion (or the motion that would happen). It isn't a fixed force: it grows to balance other forces, up to a maximum:
$$F \le \mu R$$
- $\mu$: the **coefficient of friction** (depends on the surfaces; $\mu = 0$ is smooth);
- $R$: the **normal reaction**.

- **At rest, not about to move:** $F < \mu R$ (find $F$ by balancing forces).
- **Limiting equilibrium** (about to move): $F = \mu R$.
- **Moving:** $F = \mu R$, opposite to the motion.

**Careful:** $R$ is not always $mg$. If a force pulls at an angle, it changes $R$.`,
          { key: [["Cyfernod ffrithiant", "Coefficient of friction", "$\\mu$: $F_{\\max} = \\mu R$", "$\\mu$: $F_{\\max} = \\mu R$"], ["Ecwilibriwm cyfyngol", "Limiting equilibrium", "Ar fin symud: $F = \\mu R$", "About to move: $F = \\mu R$"], ["Garw", "Rough", "Mae ffrithiant", "There is friction"]] }),
        MC(R`Mae bloc $10$ kg yn ddisymud ar lawr garw ($\mu = 0.5$). Mae grym llorweddol $20$ N yn ei wthio. Beth yw'r ffrithiant?`, R`A $10$ kg block is at rest on a rough floor ($\mu = 0.5$). A horizontal $20$ N force pushes it. What is the friction?`,
          [[R`$20$ N`, R`$20$ N`], [R`$49$ N`, R`$49$ N`], [R`$0$ N`, R`$0$ N`]],
          [R`Uchafswm $0.5 \times 98 = 49$ N, ond dim ond $20$ N sydd ei angen i'w gadw'n ddisymud.`, R`Maximum $0.5 \times 98 = 49$ N, but only $20$ N is needed to keep it at rest.`])),
      P("Grymoedd ar ongl", "Forces at an angle",
        T(R`Pan mae grym $P$ yn tynnu ar ongl $\theta$ **uwchben** y llorwedd:
- ↑: $R + P\sin\theta = mg$, felly $R = mg - P\sin\theta$ (mae tynnu i fyny'n **lleihau** $R$ ac felly'r ffrithiant);
- →: $P\cos\theta - F = ma$.

Os yw'n **gwthio** ar ongl **islaw'r** llorwedd, mae $R = mg + P\sin\theta$ (mae'n cynyddu).`, R`When a force $P$ pulls at angle $\theta$ **above** the horizontal:
- ↑: $R + P\sin\theta = mg$, so $R = mg - P\sin\theta$ (pulling upwards **reduces** $R$ and so the friction);
- →: $P\cos\theta - F = ma$.

If it **pushes** at an angle **below** the horizontal, $R = mg + P\sin\theta$ (it increases).`,
          { g: { x: [-4, 5], y: [-2.6, 3], equal: 1, axes: 0, fixed: 1, polys: [[[[-1, 0], [1, 0], [1, 1.2], [-1, 1.2]], 0, 0.35]], lines: [[-4, 0, 5, 0, 9], ARROW(1, 0.6, 3.6, 2.1, 0), ARROW(-1, 0.3, -3, 0.3, 4), ARROW(0, 1.2, 0, 2.7, 2), ARROW(0, 0.6, 0, -2.3, 1)], par: [{ p: (t) => [1 + 0.8 * Math.cos(t), 0.6 + 0.8 * Math.sin(t)], t: [0, 30 * D], c: 9 }], txt: [[3.7, 2.2, "40 N", 0, "start"], [2.05, 0.7, "30°", 9, "start"], [-2.2, 0.65, "F", 4], [0.2, 2.5, "R", 2, "start"], [0.2, -2.1, "8g", 1, "start"]], cap: [R`Bloc $8$ kg, wedi'i dynnu gan $40$ N ar $30°$, $\mu = 0.3$.`, R`An $8$ kg block, pulled by $40$ N at $30°$, $\mu = 0.3$.`] } }),
        EX(R`Mae bloc $8$ kg ar lawr garw ($\mu = 0.3$) yn cael ei dynnu gan rym $40$ N ar $30°$ uwchben y llorwedd. Darganfyddwch y cyflymiad.`, R`An $8$ kg block on a rough floor ($\mu = 0.3$) is pulled by a $40$ N force at $30°$ above the horizontal. Find the acceleration.`,
          [R`↑: $R = 8(9.8) - 40\sin 30° = 78.4 - 20 = 58.4$ N`, R`$F = 0.3 \times 58.4 = 17.52$ N`, R`→: $40\cos 30° - 17.52 = 8a$`, R`$34.64 - 17.52 = 8a \Rightarrow a = 2.14$ m s$^{-2}$`],
          [R`↑: $R = 8(9.8) - 40\sin 30° = 78.4 - 20 = 58.4$ N`, R`$F = 0.3 \times 58.4 = 17.52$ N`, R`→: $40\cos 30° - 17.52 = 8a$`, R`$34.64 - 17.52 = 8a \Rightarrow a = 2.14$ m s$^{-2}$`]),
        MC(R`Mae bloc yn cael ei **wthio** ar ongl islaw'r llorwedd. Sut mae $R$ yn cymharu ag $mg$?`, R`A block is **pushed** at an angle below the horizontal. How does $R$ compare with $mg$?`,
          [[R`$R > mg$`, R`$R > mg$`], [R`$R < mg$`, R`$R < mg$`], [R`$R = mg$`, R`$R = mg$`]],
          [R`Mae'r gydran i lawr yn gwthio'r bloc i mewn i'r llawr.`, R`The downward component pushes the block into the floor.`]))
    ] },

    // ======================= INCLINED PLANES =======================
    inclines: { parts: [
      P("Cydrannu ar lethr", "Resolving on a slope",
        T(R`Ar **lethr** ar ongl $\alpha$, cydrannwch **ar hyd** y llethr ac **ar ongl sgwâr** iddo. Mae'r pwysau $mg$ (yn syth i lawr) yn rhannu'n:
$$\text{i lawr y llethr: } mg\sin\alpha \qquad \text{i mewn i'r llethr: } mg\cos\alpha$$
(Mae'r ongl rhwng $mg$ a'r normal hefyd yn $\alpha$.)

Ar ongl sgwâr i'r llethr, nid oes symudiad, felly:
$$R = mg\cos\alpha$$
(oni bai bod grym arall gyda chydran berpendicwlar).

**Gwiriad cof:** os $\alpha = 0$ (gwastad), mae $mg\sin\alpha = 0$ a $R = mg$. Synhwyrol.`, R`On a **slope** at angle $\alpha$, resolve **along** the slope and **perpendicular** to it. The weight $mg$ (straight down) splits into:
$$\text{down the slope: } mg\sin\alpha \qquad \text{into the slope: } mg\cos\alpha$$
(The angle between $mg$ and the normal is also $\alpha$.)

Perpendicular to the slope there is no motion, so:
$$R = mg\cos\alpha$$
(unless another force has a perpendicular component).

**Memory check:** if $\alpha = 0$ (flat), $mg\sin\alpha = 0$ and $R = mg$. Sensible.`,
          { g: slopeFig(30, [R`Bloc ar lethr $\alpha$: pwysau $mg$, adwaith $R$ ar ongl sgwâr i'r llethr, ffrithiant $F$ i fyny'r llethr (yn atal llithro).`, R`A block on a slope $\alpha$: weight $mg$, reaction $R$ perpendicular to the slope, friction $F$ up the slope (stopping it sliding).`]) }),
        EX(R`Mae bloc $5$ kg yn llithro i lawr llethr **llyfn** ar $30°$. Darganfyddwch y cyflymiad a'r adwaith.`, R`A $5$ kg block slides down a **smooth** slope at $30°$. Find the acceleration and the reaction.`,
          [R`I lawr y llethr: $5g\sin 30° = 5a$`, R`$a = 9.8 \times 0.5 = 4.9$ m s$^{-2}$ (nid yw'n dibynnu ar y màs)`, R`$R = 5g\cos 30° = 42.4$ N`],
          [R`Down the slope: $5g\sin 30° = 5a$`, R`$a = 9.8 \times 0.5 = 4.9$ m s$^{-2}$ (it doesn't depend on the mass)`, R`$R = 5g\cos 30° = 42.4$ N`]),
        MC(R`Beth yw cydran y pwysau **i lawr** llethr ar ongl $\alpha$?`, R`What is the component of the weight **down** a slope at angle $\alpha$?`,
          [[R`$mg\sin\alpha$`, R`$mg\sin\alpha$`], [R`$mg\cos\alpha$`, R`$mg\cos\alpha$`], [R`$mg\tan\alpha$`, R`$mg\tan\alpha$`]],
          [R`Gwiriwch gyda $\alpha = 0$: dylai fod yn sero.`, R`Check with $\alpha = 0$: it should be zero.`])),
      P("Llethrau garw", "Rough slopes",
        T(R`Ar lethr **garw**, mae ffrithiant $F \le \mu R$ yn gweithredu ar hyd y llethr, yn **erbyn** y symudiad (neu'r symudiad a fyddai'n digwydd):
- Bloc yn llithro **i lawr**: ffrithiant **i fyny'r** llethr.
- Bloc yn cael ei wthio **i fyny**: ffrithiant **i lawr y** llethr.

**Ar fin llithro** (ecwilibriwm cyfyngol): $mg\sin\alpha = \mu mg\cos\alpha$, felly:
$$\mu = \tan\alpha$$
Os $\mu \ge \tan\alpha$, mae'r bloc yn aros yn ddisymud heb unrhyw rym arall.`, R`On a **rough** slope, friction $F \le \mu R$ acts along the slope, **against** the motion (or the motion that would happen):
- Block sliding **down**: friction **up** the slope.
- Block pushed **up**: friction **down** the slope.

**About to slide** (limiting equilibrium): $mg\sin\alpha = \mu mg\cos\alpha$, so:
$$\mu = \tan\alpha$$
If $\mu \ge \tan\alpha$, the block stays at rest with no other force.`),
        EX(R`Mae bloc $4$ kg yn cael ei dynnu **i fyny** llethr garw ar $20°$ ($\mu = 0.25$) gan rym $40$ N paralel i'r llethr. Darganfyddwch y cyflymiad.`, R`A $4$ kg block is pulled **up** a rough slope at $20°$ ($\mu = 0.25$) by a $40$ N force parallel to the slope. Find the acceleration.`,
          [R`$R = 4g\cos 20° = 36.84$ N, felly $F = 0.25 \times 36.84 = 9.21$ N (i lawr y llethr)`, R`I fyny'r llethr: $40 - 4g\sin 20° - 9.21 = 4a$`, R`$40 - 13.41 - 9.21 = 4a$`, R`$a = 4.35$ m s$^{-2}$`],
          [R`$R = 4g\cos 20° = 36.84$ N, so $F = 0.25 \times 36.84 = 9.21$ N (down the slope)`, R`Up the slope: $40 - 4g\sin 20° - 9.21 = 4a$`, R`$40 - 13.41 - 9.21 = 4a$`, R`$a = 4.35$ m s$^{-2}$`]),
        MC(R`Mae bloc ar fin llithro ar lethr $25°$. Beth yw $\mu$?`, R`A block is about to slide on a $25°$ slope. What is $\mu$?`,
          [[R`$\tan 25° = 0.466$`, R`$\tan 25° = 0.466$`], [R`$\sin 25° = 0.423$`, R`$\sin 25° = 0.423$`], [R`$\cos 25° = 0.906$`, R`$\cos 25° = 0.906$`]],
          [R`$\mu = \tan\alpha$ ar gyfer ecwilibriwm cyfyngol heb rymoedd eraill.`, R`$\mu = \tan\alpha$ for limiting equilibrium with no other forces.`]))
    ] },

    // ======================= MOMENTS =======================
    moments: { parts: [
      P("Beth yw moment?", "What is a moment?",
        T(R`Mae **moment** grym yn mesur ei **effaith droi** o gwmpas pwynt (y **colyn**):
$$\begin{gathered}\text{moment} = \text{grym} \times \text{pellter perpendicwlar} \\ \text{o'r colyn}\end{gathered}$$
Uned: N m. Rydyn ni'n nodi'r cyfeiriad: **clocwedd** neu **wrthglocwedd**.

Dyna pam mae'n haws agor drws drwy wthio ymhell o'r colfachau: mae'r un grym yn rhoi moment mwy.

Mewn modelau:
- **Gwialen ysgafn:** dim pwysau.
- **Gwialen unffurf:** mae ei phwysau'n gweithredu yn y **canol**.
- **Gwialen anunffurf:** mae'r pwysau'n gweithredu yn y **craidd màs**, a allai fod yn unrhyw le.`, R`The **moment** of a force measures its **turning effect** about a point (the **pivot**):
$$\begin{gathered}\text{moment} = \text{force} \times \text{perpendicular distance} \\ \text{from the pivot}\end{gathered}$$
Unit: N m. We state the direction: **clockwise** or **anticlockwise**.

That's why a door is easier to open by pushing far from the hinges: the same force gives a bigger moment.

In models:
- **Light rod:** no weight.
- **Uniform rod:** its weight acts at the **middle**.
- **Non-uniform rod:** the weight acts at the **centre of mass**, which could be anywhere.`,
          { key: [["Moment", "Moment", "Grym × pellter perpendicwlar", "Force × perpendicular distance"], ["Colyn", "Pivot", "Y pwynt y mae'n troi o'i gwmpas", "The point it turns about"], ["Unffurf", "Uniform", "Pwysau yn y canol", "Weight at the middle"]] }),
        MC(R`Mae grym $12$ N yn gweithredu $0.5$ m o golyn, ar ongl sgwâr. Beth yw'r moment?`, R`A $12$ N force acts $0.5$ m from a pivot, at right angles. What is the moment?`,
          [[R`$6$ N m`, R`$6$ N m`], [R`$24$ N m`, R`$24$ N m`], [R`$12.5$ N m`, R`$12.5$ N m`]],
          [R`$12 \times 0.5 = 6$.`, R`$12 \times 0.5 = 6$.`])),
      P("Ecwilibriwm corff anhyblyg", "Equilibrium of a rigid body",
        T(R`Ar gyfer gwrthrych **anhyblyg** (fel gwialen neu blanc) mewn ecwilibriwm, mae angen **dau** amod:
1. **Grym cydeffaith sero:** grymoedd i fyny = grymoedd i lawr (a llorweddol yn cydbwyso).
2. **Moment cydeffaith sero** o gwmpas **unrhyw** bwynt: momentau clocwedd = momentau gwrthglocwedd.

**Awgrym:** cymerwch fomentau o gwmpas pwynt lle mae grym **anhysbys** yn gweithredu: mae ei foment yn sero, felly mae'n diflannu o'r hafaliad.

**Ar fin troi:** pan mae planc ar fin troi o gwmpas un cynhalydd, mae'r adwaith yn y cynhalydd **arall** yn **sero**.`, R`For a **rigid** object (like a rod or plank) in equilibrium, you need **two** conditions:
1. **Zero resultant force:** upward forces = downward forces (and horizontal balance).
2. **Zero resultant moment** about **any** point: clockwise moments = anticlockwise moments.

**Tip:** take moments about a point where an **unknown** force acts: its moment is zero, so it disappears from the equation.

**About to tilt:** when a plank is about to tilt about one support, the reaction at the **other** support is **zero**.`,
          { g: { x: [-0.6, 6.6], y: [-2.6, 2.6], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0], [6, 0], [6, 0.25], [0, 0.25]], 3, 0.4], [[[0.7, 0], [1.3, 0], [1, -0.5]], 9, 0.8], [[[4.7, 0], [5.3, 0], [5, -0.5]], 9, 0.8]], lines: [ARROW(1, 0.25, 1, 1.9, 2), ARROW(5, 0.25, 5, 1.9, 2), ARROW(3, 0.12, 3, -1.8, 1), ARROW(5.8, 0.12, 5.8, -1.8, 1)], txt: [[1.15, 1.7, "R(A)", 2, "start"], [5.15, 1.7, "R(B)", 2, "start"], [3.1, -1.65, "20g", 1, "start"], [5.7, -2.05, "10g", 1, "end"], [1, -0.85, "A", 9], [5, -0.85, "B", 9], [0, 0.55, "0", 3], [6, 0.55, "6 m", 3]], cap: [R`Planc unffurf $6$ m, $20$ kg, ar gynalyddion $1$ m o bob pen, gyda màs $10$ kg $0.2$ m o'r pen.`, R`A uniform $6$ m, $20$ kg plank on supports $1$ m from each end, with a $10$ kg mass $0.2$ m from the end.`] } }),
        EX(R`Planc unffurf $6$ m, $20$ kg, ar gynalyddion $A$ ($1$ m o'r chwith) a $B$ ($5$ m o'r chwith). Mae màs $10$ kg yn $5.8$ m o'r chwith. Darganfyddwch yr adweithiau.`, R`A uniform $6$ m, $20$ kg plank rests on supports $A$ ($1$ m from the left) and $B$ ($5$ m from the left). A $10$ kg mass is $5.8$ m from the left. Find the reactions.`,
          [R`Momentau o gwmpas $A$: $R_B \times 4 = 20g \times 2 + 10g \times 4.8$`, R`$4R_B = 88g \Rightarrow R_B = 22g = 215.6$ N`, R`↑: $R_A + R_B = 30g \Rightarrow R_A = 8g = 78.4$ N`],
          [R`Moments about $A$: $R_B \times 4 = 20g \times 2 + 10g \times 4.8$`, R`$4R_B = 88g \Rightarrow R_B = 22g = 215.6$ N`, R`↑: $R_A + R_B = 30g \Rightarrow R_A = 8g = 78.4$ N`]),
        EX(R`Pa mor bell o'r pen chwith gall y màs $10$ kg fod cyn i'r planc droi o gwmpas $B$?`, R`How far from the left end can the $10$ kg mass be before the plank tilts about $B$?`,
          [R`Ar fin troi o gwmpas $B$: $R_A = 0$`, R`Momentau o gwmpas $B$: $20g \times 2 = 10g \times (x - 5)$`, R`$x - 5 = 4 \Rightarrow x = 9$ m: y tu hwnt i'r planc, felly ni fydd byth yn troi.`],
          [R`About to tilt about $B$: $R_A = 0$`, R`Moments about $B$: $20g \times 2 = 10g \times (x - 5)$`, R`$x - 5 = 4 \Rightarrow x = 9$ m: beyond the plank, so it will never tilt.`]),
        MC(R`Wrth gymryd momentau o gwmpas $A$, pam nad yw $R_A$ yn ymddangos?`, R`When taking moments about $A$, why doesn't $R_A$ appear?`,
          [["Mae ei bellter o $A$ yn sero", "Its distance from $A$ is zero"], ["Mae $R_A$ yn sero", "$R_A$ is zero"], ["Mae'n rym i fyny", "It is an upward force"]],
          [R`Moment $= R_A \times 0 = 0$.`, R`Moment $= R_A \times 0 = 0$.`])),
      P("Grymoedd ar ongl ac ysgolion", "Forces at an angle and ladders",
        T(R`Os nad yw grym ar ongl sgwâr i'r wialen, defnyddiwch y **gydran berpendicwlar** yn unig: moment $= F\sin\theta \times d$, lle $\theta$ yw'r ongl rhwng y grym a'r wialen. (Nid oes moment gan y gydran ar hyd y wialen.)

**Ysgol yn pwyso yn erbyn wal:** grymoedd i'w cynnwys:
- pwysau yn y canol (unffurf);
- adwaith normal o'r **llawr** (i fyny) a ffrithiant ar y llawr (tuag at y wal, yn ei hatal rhag llithro allan);
- adwaith normal o'r **wal** (llorweddol), a ffrithiant ar y wal os yw'n arw.

Cymerwch fomentau o gwmpas **gwaelod** yr ysgol, lle mae dau rym anhysbys yn gweithredu.`, R`If a force isn't at right angles to the rod, use only the **perpendicular component**: moment $= F\sin\theta \times d$, where $\theta$ is the angle between the force and the rod. (The component along the rod has no moment.)

**Ladder leaning against a wall:** forces to include:
- weight at the middle (uniform);
- normal reaction from the **ground** (up) and friction at the ground (towards the wall, stopping it sliding out);
- normal reaction from the **wall** (horizontal), and friction at the wall if it is rough.

Take moments about the **foot** of the ladder, where two unknown forces act.`),
        MC(R`Mae grym $10$ N yn gweithredu ar ben gwialen $2$ m, ar $30°$ i'r wialen. Beth yw'r moment o gwmpas y pen arall?`, R`A $10$ N force acts at the end of a $2$ m rod, at $30°$ to the rod. What is the moment about the other end?`,
          [[R`$10$ N m`, R`$10$ N m`], [R`$20$ N m`, R`$20$ N m`], [R`$17.3$ N m`, R`$17.3$ N m`]],
          [R`$10\sin 30° \times 2 = 10$.`, R`$10\sin 30° \times 2 = 10$.`]))
    ] },

    // ======================= 3D VECTORS =======================
    vectors3d: { parts: [
      P("Fectorau mewn tri dimensiwn", "Vectors in three dimensions",
        T(R`Mae popeth o fectorau 2D yn ymestyn i 3D gyda thrydydd fector uned $\mathbf{k}$ (ar hyd yr echelin $z$):
$$\mathbf{a} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}$$
- **Maint:** $|\mathbf{a}| = \sqrt{x^2 + y^2 + z^2}$ (Pythagoras ddwywaith).
- **Pellter rhwng $A$ a $B$:** $|\overrightarrow{AB}| = |\mathbf{b} - \mathbf{a}|$.
- **Fector uned:** $\hat{\mathbf{a}} = \dfrac{\mathbf{a}}{|\mathbf{a}|}$.
- **Paralel:** mae un yn lluosrif o'r llall.

Mae'r pellter o'r tarddbwynt i $(x, y, z)$ yn dod o Pythagoras ar draws y llawr ($\sqrt{x^2 + y^2}$), yna i fyny ($z$).`, R`Everything from 2D vectors extends to 3D with a third unit vector $\mathbf{k}$ (along the $z$-axis):
$$\mathbf{a} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}$$
- **Magnitude:** $|\mathbf{a}| = \sqrt{x^2 + y^2 + z^2}$ (Pythagoras twice).
- **Distance between $A$ and $B$:** $|\overrightarrow{AB}| = |\mathbf{b} - \mathbf{a}|$.
- **Unit vector:** $\hat{\mathbf{a}} = \dfrac{\mathbf{a}}{|\mathbf{a}|}$.
- **Parallel:** one is a multiple of the other.

The distance from the origin to $(x, y, z)$ comes from Pythagoras across the floor ($\sqrt{x^2 + y^2}$), then up ($z$).`,
          { g: (() => { const pr = (x, y, z) => [x - 0.55 * y, z - 0.35 * y]; const L = (a, b, c, d) => [...pr(...a), ...pr(...b), c, d]; const A = [4, 3, 0], Pt = [4, 3, 2.5]; return { x: [-2.6, 5.4], y: [-1.6, 3.6], equal: 1, axes: 0, fixed: 1, lines: [L([0, 0, 0], [5, 0, 0], 9, "arrow"), L([0, 0, 0], [0, 4, 0], 9, "arrow"), L([0, 0, 0], [0, 0, 3.4], 9, "arrow"), L([4, 0, 0], A, 3, "dash"), L([0, 3, 0], A, 3, "dash"), L(A, Pt, 3, "dash"), L([0, 0, 0], A, 2), L([0, 0, 0], Pt, 0, "arrow")], pts: [[...pr(...Pt), "(4, 3, 2.5)", 0]], txt: [[...pr(5.15, 0, 0), "x", 9, "start"], [...pr(0, 4.25, 0), "y", 9, "end"], [...pr(0, 0, 3.55), "z", 9], [...pr(2.3, 1.2, -0.45), "5", 2]], cap: [R`Pellter i $(4, 3, 2.5)$: ar draws y llawr $\sqrt{16 + 9} = 5$, yna $\sqrt{25 + 6.25} = 5.59$.`, R`Distance to $(4, 3, 2.5)$: across the floor $\sqrt{16 + 9} = 5$, then $\sqrt{25 + 6.25} = 5.59$.`] }; })() }),
        EX(R`Mae $A(1, -2, 3)$ a $B(4, 2, -9)$. Darganfyddwch $\overrightarrow{AB}$ a $|AB|$.`, R`$A(1, -2, 3)$ and $B(4, 2, -9)$. Find $\overrightarrow{AB}$ and $|AB|$.`,
          [R`$\overrightarrow{AB} = \mathbf{b} - \mathbf{a} = 3\mathbf{i} + 4\mathbf{j} - 12\mathbf{k}$`, R`$|AB| = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$`],
          [R`$\overrightarrow{AB} = \mathbf{b} - \mathbf{a} = 3\mathbf{i} + 4\mathbf{j} - 12\mathbf{k}$`, R`$|AB| = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$`]),
        MC(R`Beth yw maint $2\mathbf{i} - \mathbf{j} + 2\mathbf{k}$?`, R`What is the magnitude of $2\mathbf{i} - \mathbf{j} + 2\mathbf{k}$?`,
          [[R`$3$`, R`$3$`], [R`$9$`, R`$9$`], [R`$\sqrt{5}$`, R`$\sqrt{5}$`]],
          [R`$\sqrt{4 + 1 + 4} = 3$.`, R`$\sqrt{4 + 1 + 4} = 3$.`])),
      P("Geometreg gyda fectorau 3D", "Geometry with 3D vectors",
        T(R`**Pwynt canol** $AB$: $\dfrac{1}{2}(\mathbf{a} + \mathbf{b})$.

**Pwynt sy'n rhannu $AB$** yn y gymhareb $m : n$: $\mathbf{a} + \dfrac{m}{m + n}(\mathbf{b} - \mathbf{a})$.

**Unionlin** (ar yr un llinell syth): mae $A$, $B$ ac $C$ yn unionlin os yw $\overrightarrow{AB}$ yn lluosrif o $\overrightarrow{BC}$.

**Paralelogram $ABCD$:** $\overrightarrow{AB} = \overrightarrow{DC}$, felly $\mathbf{d} = \mathbf{a} + \mathbf{c} - \mathbf{b}$.

**Grymoedd 3D:** mae'r un rheolau'n gweithio: $\mathbf{F} = m\mathbf{a}$, a grym cydeffaith sero ar gyfer ecwilibriwm (pob un o'r tair cydran yn sero).`, R`**Midpoint** of $AB$: $\dfrac{1}{2}(\mathbf{a} + \mathbf{b})$.

**Point dividing $AB$** in the ratio $m : n$: $\mathbf{a} + \dfrac{m}{m + n}(\mathbf{b} - \mathbf{a})$.

**Collinear** (on the same straight line): $A$, $B$ and $C$ are collinear if $\overrightarrow{AB}$ is a multiple of $\overrightarrow{BC}$.

**Parallelogram $ABCD$:** $\overrightarrow{AB} = \overrightarrow{DC}$, so $\mathbf{d} = \mathbf{a} + \mathbf{c} - \mathbf{b}$.

**3D forces:** the same rules work: $\mathbf{F} = m\mathbf{a}$, and zero resultant force for equilibrium (all three components zero).`),
        EX(R`Dangoswch fod $A(1, 2, 3)$, $B(3, 5, 4)$ a $C(7, 11, 6)$ yn unionlin.`, R`Show that $A(1, 2, 3)$, $B(3, 5, 4)$ and $C(7, 11, 6)$ are collinear.`,
          [R`$\overrightarrow{AB} = 2\mathbf{i} + 3\mathbf{j} + \mathbf{k}$`, R`$\overrightarrow{BC} = 4\mathbf{i} + 6\mathbf{j} + 2\mathbf{k} = 2\overrightarrow{AB}$`, R`Paralel ac yn rhannu'r pwynt $B$, felly maent yn unionlin.`],
          [R`$\overrightarrow{AB} = 2\mathbf{i} + 3\mathbf{j} + \mathbf{k}$`, R`$\overrightarrow{BC} = 4\mathbf{i} + 6\mathbf{j} + 2\mathbf{k} = 2\overrightarrow{AB}$`, R`Parallel and sharing the point $B$, so they are collinear.`]),
        MC(R`Beth yw pwynt canol $(2, 0, -4)$ a $(6, 8, 2)$?`, R`What is the midpoint of $(2, 0, -4)$ and $(6, 8, 2)$?`,
          [[R`$(4, 4, -1)$`, R`$(4, 4, -1)$`], [R`$(8, 8, -2)$`, R`$(8, 8, -2)$`], [R`$(2, 4, 3)$`, R`$(2, 4, 3)$`]],
          [R`Cymedr pob cyfesuryn.`, R`The mean of each coordinate.`]))
    ] }
  });
})();
