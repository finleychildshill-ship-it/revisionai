// Maths A2 Unit 3 (Pure B): Ymarfer top-up to six, ten flashcards per topic and five diagram/data questions per
// topic for the bank. Angles in radians unless stated. Welsh is a first draft.
(() => {
  const R = String.raw, PI = Math.PI;
  const T = (id) => (window.UNITS || []).flatMap((u) => u.topics).find((t) => t.id === id);
  const GR = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const mc = (d, m, q, o, s, h, extra) => Object.assign({ d, m, q, o, k: 0, s, h }, extra || {});
  const P = (id, o) => { const t = T(id); if (!t) return;
    (o.q || []).forEach((q, i) => t.q.push(Object.assign({ id: `q-x-${id}-${i + 1}` }, q)));
    if (o.c) t.c = o.c;
    window.BANK_ADD(id, (o.d || []).map((q, i) => Object.assign({ id: `${id}~data-${i + 1}`, ty: "data" }, q)));
  };
  const deg = PI / 180;

  P("functions", {
    q: [
      { m: 2, q: [R`Mae $f(x) = 2x + 3$ a $g(x) = x^2$. Darganfyddwch $fg(2)$ a $gf(2)$.`, R`$f(x) = 2x + 3$ and $g(x) = x^2$. Find $fg(2)$ and $gf(2)$.`], a: [["$fg(2)$", 11, 0.01], ["$gf(2)$", 49, 0.01]], h: [R`$fg(2) = f(g(2))$: gwnewch $g$ yn gyntaf.`, R`$fg(2) = f(g(2))$: do $g$ first.`], s: [R`$fg(2) = f(4) = 11$`, R`$gf(2) = g(7) = 49$`] },
      { m: 2, q: [R`Mae $f(x) = \dfrac{x - 1}{3}$. Darganfyddwch $f^{-1}(x)$ a chyfrifwch $f^{-1}(4)$.`, R`$f(x) = \dfrac{x - 1}{3}$. Find $f^{-1}(x)$ and calculate $f^{-1}(4)$.`], a: [["$f^{-1}(4)$", 13, 0.01]], h: [R`Ysgrifennwch $y = \dfrac{x - 1}{3}$ a gwnewch $x$ yn destun.`, R`Write $y = \dfrac{x - 1}{3}$ and make $x$ the subject.`], s: [R`$x = 3y + 1$, felly / so $f^{-1}(x) = 3x + 1$`, R`$f^{-1}(4) = 13$`] },
      { m: 2, q: [R`Datryswch $|2x - 3| = 5$.`, R`Solve $|2x - 3| = 5$.`], a: [["$x =$", 4, 0.01], ["$x =$", -1, 0.01]], u: 1, h: [R`$2x - 3 = 5$ neu $2x - 3 = -5$.`, R`$2x - 3 = 5$ or $2x - 3 = -5$.`], s: [R`$x = 4$ neu / or $x = -1$`] }
    ],
    c: [
      ["Ffwythiant", "Function", "Rheol sy'n rhoi un allbwn yn union i bob mewnbwn yn y parth.", "A rule giving exactly one output for every input in the domain."],
      ["Parth", "Domain", "Y set o fewnbynnau a ganiateir.", "The set of allowed inputs."],
      ["Amrediad", "Range", "Y set o allbynnau posibl.", "The set of possible outputs."],
      ["Ffwythiant cyfansawdd", "Composite function", R`$fg(x) = f(g(x))$: gwneud $g$ yn gyntaf, yna $f$.`, R`$fg(x) = f(g(x))$: do $g$ first, then $f$.`],
      ["Ffwythiant gwrthdro", "Inverse function", R`$f^{-1}$ yn dadwneud $f$: $ff^{-1}(x) = x$. Dim ond ffwythiannau un-i-un sydd â gwrthdro.`, R`$f^{-1}$ undoes $f$: $ff^{-1}(x) = x$. Only one-to-one functions have an inverse.`],
      ["Graff ffwythiant gwrthdro", "Graph of an inverse function", R`Adlewyrchiad $y = f(x)$ yn y llinell $y = x$.`, R`The reflection of $y = f(x)$ in the line $y = x$.`],
      ["Parth ac amrediad y gwrthdro", "Domain and range of the inverse", R`Mae parth $f^{-1}$ = amrediad $f$, ac amrediad $f^{-1}$ = parth $f$.`, R`Domain of $f^{-1}$ = range of $f$, and range of $f^{-1}$ = domain of $f$.`],
      ["Modwlws", "Modulus", R`$|x|$ = gwerth $x$ heb ei arwydd: $|-3| = 3$.`, R`$|x|$ = the value of $x$ without its sign: $|-3| = 3$.`],
      [R`$y = |f(x)|$`, R`$y = |f(x)|$`, R`Adlewyrchu'r rhannau o dan yr echelin $x$ i fyny.`, R`Reflect the parts below the $x$-axis upwards.`],
      [R`$y = f(|x|)$`, R`$y = f(|x|)$`, R`Cadw'r rhan ar gyfer $x \ge 0$ a'i hadlewyrchu yn yr echelin $y$.`, R`Keep the part for $x \ge 0$ and reflect it in the $y$-axis.`]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r graff yn dangos $y = f(x)$ (glas), ei wrthdro (coch) a'r llinell $y = x$. Mae $(1, 3)$ ar $y = f(x)$. Pa bwynt sy'n cyfateb iddo ar $y = f^{-1}(x)$?`, R`The graph shows $y = f(x)$ (blue), its inverse (red) and the line $y = x$. $(1, 3)$ is on $y = f(x)$. Which point corresponds to it on $y = f^{-1}(x)$?`],
        g: GR({ x: [-1, 6], y: [-1, 6], xt: 1, yt: 1, equal: 1, fns: [{ f: (x) => 2 * x + 1, from: -1, to: 2.5, c: 0 }, { f: (x) => (x - 1) / 2, from: -1, to: 6, c: 1 }, { f: (x) => x, c: 3, dash: 1 }], pts: [[1, 3, "(1, 3)", 0], [3, 1, "?", 1]] }),
        a: [["$x$", 3, 0.01], ["$y$", 1, 0.01]], h: [R`Mae'r cyfesurynnau'n cyfnewid.`, R`The coordinates swap.`], s: [R`$(1, 3) \to (3, 1)$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = |2x - 4|$ ac $y = 2$. Datryswch $|2x - 4| = 2$.`, R`The graph shows $y = |2x - 4|$ and $y = 2$. Solve $|2x - 4| = 2$.`],
        g: GR({ x: [-1, 5], y: [-1, 7], xt: 1, yt: 1, fns: [{ f: (x) => Math.abs(2 * x - 4), c: 0 }, { f: () => 2, c: 1, dash: 1 }], pts: [[1, 2, "", 9], [3, 2, "", 9], [2, 0, "(2, 0)", 0]] }),
        a: [["$x =$", 1, 0.01], ["$x =$", 3, 0.01]], u: 1, h: [R`$2x - 4 = \pm 2$`, R`$2x - 4 = \pm 2$`], s: [R`$2x - 4 = 2 \Rightarrow x = 3$; $2x - 4 = -2 \Rightarrow x = 1$`] },
      mc(1, 1, [R`Mae'r graff yn dangos $f(x) = x^2 + 1$ ar gyfer $x \ge 0$. Beth yw amrediad $f$?`, R`The graph shows $f(x) = x^2 + 1$ for $x \ge 0$. What is the range of $f$?`],
        [[R`$f(x) \ge 1$`, R`$f(x) \ge 1$`], [R`$f(x) \ge 0$`, R`$f(x) \ge 0$`], [R`$x \ge 0$`, R`$x \ge 0$`], [R`$f(x) > 1$`, R`$f(x) > 1$`]],
        [[R`Y gwerth lleiaf yw $f(0) = 1$, ac mae'n cynyddu am byth.`, R`The smallest value is $f(0) = 1$, and it increases for ever.`]], [R`Edrychwch ar y gwerthoedd $y$.`, R`Look at the $y$-values.`],
        { g: GR({ x: [-1, 3], y: [-1, 8], xt: 1, yt: 1, fns: [{ f: (x) => x * x + 1, from: 0, to: 2.6 }], pts: [[0, 1, "(0, 1)", 1]] }) }),
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = |x - 1|$ ac $y = 3$. Darganfyddwch y ddau ddatrysiad o $|x - 1| = 3$.`, R`The graph shows $y = |x - 1|$ and $y = 3$. Find the two solutions of $|x - 1| = 3$.`],
        g: GR({ x: [-3, 5], y: [-1, 5], xt: 1, yt: 1, fns: [{ f: (x) => Math.abs(x - 1), c: 0 }, { f: () => 3, c: 1, dash: 1 }], pts: [[-2, 3, "", 9], [4, 3, "", 9]] }),
        a: [["$x =$", -2, 0.01], ["$x =$", 4, 0.01]], u: 1, h: [R`$x - 1 = \pm 3$`, R`$x - 1 = \pm 3$`], s: [R`$x = 4$ neu / or $x = -2$`] },
      { d: 2, m: 2, q: [R`Mae'r tablau'n diffinio dau ffwythiant ar $\{1, 2, 3\}$. Darganfyddwch $fg(2)$ a $gf(2)$.`, R`The tables define two functions on $\{1, 2, 3\}$. Find $fg(2)$ and $gf(2)$.`],
        tbl: { h: [R`$x$`, "1", "2", "3"], r: [[R`$f(x)$`, "3", "1", "2"], [R`$g(x)$`, "1", "3", "2"]] }, a: [["$fg(2)$", 2, 0.01], ["$gf(2)$", 1, 0.01]],
        h: [R`$fg(2) = f(g(2))$`, R`$fg(2) = f(g(2))$`], s: [R`$fg(2) = f(3) = 2$`, R`$gf(2) = g(1) = 1$`, [R`Sylwch: nid yw $fg$ a $gf$ yr un fath fel arfer.`, R`Note: $fg$ and $gf$ are not usually the same.`]] }
    ]
  });

  P("parametric", {
    q: [
      { m: 2, q: [R`Mae gan gromlin $x = 2t$, $y = t^2$. Darganfyddwch ei hafaliad Cartesaidd a $y$ pan $x = 6$.`, R`A curve has $x = 2t$, $y = t^2$. Find its Cartesian equation and $y$ when $x = 6$.`], a: [["$y$", 9, 0.01]], h: [R`$t = \dfrac{x}{2}$`, R`$t = \dfrac{x}{2}$`], s: [R`$y = \dfrac{x^2}{4}$`, R`$y = \dfrac{36}{4} = 9$`] },
      { m: 2, q: [R`Mae $x = t^2$, $y = 2t$. Darganfyddwch $\dfrac{dy}{dx}$ pan $t = 2$.`, R`$x = t^2$, $y = 2t$. Find $\dfrac{dy}{dx}$ when $t = 2$.`], a: [["", 0.5, 0.005]], h: [R`$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$`, R`$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$`], s: [R`$\dfrac{2}{2t} = \dfrac{1}{t} = \dfrac{1}{2}$`] },
      { m: 2, q: [R`Pa gromlin sy'n cael ei disgrifio gan $x = 3\cos\theta$, $y = 3\sin\theta$?`, R`Which curve is described by $x = 3\cos\theta$, $y = 3\sin\theta$?`], o: [["Cylch, canol $(0, 0)$, radiws $3$", "A circle, centre $(0, 0)$, radius $3$"], ["Parabola", "A parabola"], ["Llinell syth", "A straight line"], ["Cylch, radiws $9$", "A circle, radius $9$"]], k: 0,
        h: [R`$\cos^2\theta + \sin^2\theta = 1$`, R`$\cos^2\theta + \sin^2\theta = 1$`], s: [[R`$x^2 + y^2 = 9(\cos^2\theta + \sin^2\theta) = 9$: cylch, radiws $3$.`], [R`$x^2 + y^2 = 9(\cos^2\theta + \sin^2\theta) = 9$: a circle, radius $3$.`]] },
      { m: 3, q: [R`Mae $x = t + 1$, $y = t^2 - 4$. Darganfyddwch werthoedd $x$ lle mae'r gromlin yn croesi'r echelin $x$.`, R`$x = t + 1$, $y = t^2 - 4$. Find the $x$-values where the curve crosses the $x$-axis.`], a: [["$x =$", 3, 0.01], ["$x =$", -1, 0.01]], u: 1, h: [R`Rhowch $y = 0$ i ddarganfod $t$.`, R`Put $y = 0$ to find $t$.`], s: [R`$t^2 = 4 \Rightarrow t = \pm 2$`, R`$x = 3$ neu / or $x = -1$`] }
    ],
    c: [
      ["Hafaliadau parametrig", "Parametric equations", R`$x$ ac $y$ wedi'u rhoi yn nhermau trydydd newidyn (paramedr), e.e. $t$ neu $\theta$.`, R`$x$ and $y$ given in terms of a third variable (a parameter), e.g. $t$ or $\theta$.`],
      ["Trosi i ffurf Gartesaidd", "Converting to Cartesian form", R`Dileu'r paramedr: gwneud $t$ yn destun un hafaliad a'i amnewid.`, R`Eliminate the parameter: make $t$ the subject of one equation and substitute.`],
      ["Paramedrau trigonometrig", "Trigonometric parameters", R`Defnyddio $\sin^2\theta + \cos^2\theta = 1$ i ddileu $\theta$.`, R`Use $\sin^2\theta + \cos^2\theta = 1$ to eliminate $\theta$.`],
      ["Differu parametrig", "Parametric differentiation", R`$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$`, R`$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$`],
      ["Pwyntiau arhosol", "Stationary points", R`$\dfrac{dy}{dt} = 0$ (ac $\dfrac{dx}{dt} \ne 0$).`, R`$\dfrac{dy}{dt} = 0$ (and $\dfrac{dx}{dt} \ne 0$).`],
      ["Tangiad fertigol", "Vertical tangent", R`$\dfrac{dx}{dt} = 0$.`, R`$\dfrac{dx}{dt} = 0$.`],
      ["Cylch parametrig", "Parametric circle", R`$x = a + r\cos\theta$, $y = b + r\sin\theta$: canol $(a, b)$, radiws $r$.`, R`$x = a + r\cos\theta$, $y = b + r\sin\theta$: centre $(a, b)$, radius $r$.`],
      ["Pwynt ar y gromlin", "A point on the curve", "Amnewid gwerth y paramedr yn y ddau hafaliad.", "Substitute the parameter value into both equations."],
      ["Croestorri â llinell", "Intersection with a line", "Amnewid $x(t)$ ac $y(t)$ yn hafaliad y llinell a datrys am $t$.", "Substitute $x(t)$ and $y(t)$ into the line's equation and solve for $t$."],
      ["Tangiad", "Tangent", R`Darganfod y pwynt a'r graddiant ar werth $t$, yna $y - y_1 = m(x - x_1)$.`, R`Find the point and gradient at the value of $t$, then $y - y_1 = m(x - x_1)$.`]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r graff yn dangos y gromlin $x = 2t$, $y = t^2$ gyda gwerthoedd $t$ wedi'u marcio. Ysgrifennwch gyfesurynnau'r pwynt lle $t = -1$.`, R`The graph shows the curve $x = 2t$, $y = t^2$ with values of $t$ marked. Write down the coordinates of the point where $t = -1$.`],
        g: GR({ x: [-5, 5], y: [-1, 5], xt: 1, yt: 1, par: [{ p: (t) => [2 * t, t * t], t: [-2.2, 2.2], c: 0 }], pts: [-2, -1, 0, 1, 2].map((t) => [2 * t, t * t, "t = " + t, t === -1 ? 1 : 0]) }),
        a: [["$x$", -2, 0.01], ["$y$", 1, 0.01]], h: [R`Amnewidiwch $t = -1$.`, R`Substitute $t = -1$.`], s: [R`$x = -2$, $y = 1$`] },
      mc(2, 1, [R`Mae'r graff yn dangos $x = 3\cos t$, $y = 2\sin t$. Beth yw'r hafaliad Cartesaidd?`, R`The graph shows $x = 3\cos t$, $y = 2\sin t$. What is the Cartesian equation?`],
        [[R`$\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$`, R`$\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$`], [R`$x^2 + y^2 = 13$`, R`$x^2 + y^2 = 13$`], [R`$\dfrac{x^2}{3} + \dfrac{y^2}{2} = 1$`, R`$\dfrac{x^2}{3} + \dfrac{y^2}{2} = 1$`], [R`$9x^2 + 4y^2 = 1$`, R`$9x^2 + 4y^2 = 1$`]],
        [[R`$\cos t = \dfrac{x}{3}$, $\sin t = \dfrac{y}{2}$, ac $\cos^2 t + \sin^2 t = 1$.`, R`$\cos t = \dfrac{x}{3}$, $\sin t = \dfrac{y}{2}$, and $\cos^2 t + \sin^2 t = 1$.`]], [R`Ysgrifennwch $\cos t$ a $\sin t$ yn nhermau $x$ ac $y$.`, R`Write $\cos t$ and $\sin t$ in terms of $x$ and $y$.`],
        { g: GR({ x: [-4, 4], y: [-3, 3], xt: 1, yt: 1, equal: 1, par: [{ p: (t) => [3 * Math.cos(t), 2 * Math.sin(t)], t: [0, 2 * PI], c: 0 }], pts: [[3, 0, "(3, 0)", 1], [0, 2, "(0, 2)", 1]] }) }),
      { d: 2, m: 3, q: [R`Mae'r graff yn dangos $x = t^2$, $y = 2t$ a'r tangiad lle $t = 1$. Darganfyddwch hafaliad y tangiad yn y ffurf $y = mx + c$.`, R`The graph shows $x = t^2$, $y = 2t$ and the tangent where $t = 1$. Find the equation of the tangent in the form $y = mx + c$.`],
        g: GR({ x: [-1, 5], y: [-4, 5], xt: 1, yt: 1, equal: 1, par: [{ p: (t) => [t * t, 2 * t], t: [-2, 2.1], c: 0 }], fns: [{ f: (x) => x + 1, from: -1, to: 4, c: 1 }], pts: [[1, 2, "(1, 2)", 9]] }),
        a: [["$m =$", 1, 0.01], ["$c =$", 1, 0.01]], h: [R`$\dfrac{dy}{dx} = \dfrac{2}{2t}$; pwynt $(1, 2)$.`, R`$\dfrac{dy}{dx} = \dfrac{2}{2t}$; point $(1, 2)$.`], s: [R`$m = \dfrac{1}{1} = 1$`, R`$y - 2 = x - 1 \Rightarrow y = x + 1$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $x = t - 1$, $y = t^2$ a'r llinell $y = 4$. Darganfyddwch werthoedd $x$ y pwyntiau croestorri.`, R`The graph shows $x = t - 1$, $y = t^2$ and the line $y = 4$. Find the $x$-values of the intersection points.`],
        g: GR({ x: [-4.5, 2.5], y: [-1, 6], xt: 1, yt: 1, par: [{ p: (t) => [t - 1, t * t], t: [-2.4, 2.4], c: 0 }], fns: [{ f: () => 4, c: 1, dash: 1 }], pts: [[1, 4, "", 9], [-3, 4, "", 9]] }),
        a: [["$x =$", 1, 0.01], ["$x =$", -3, 0.01]], u: 1, h: [R`$t^2 = 4$`, R`$t^2 = 4$`], s: [R`$t = \pm 2$`, R`$x = 2 - 1 = 1$ neu / or $x = -2 - 1 = -3$`] },
      { d: 3, m: 2, q: [R`Mae'r tabl yn dangos pwyntiau ar $x = t^2$, $y = t^3 - 3t$. Darganfyddwch gyfesuryn $x$ positif y pwynt lle mae'r gromlin yn croesi'r echelin $x$.`, R`The table shows points on $x = t^2$, $y = t^3 - 3t$. Find the positive $x$-coordinate of the point where the curve crosses the $x$-axis.`],
        tbl: { h: [R`$t$`, "−2", "−1", "0", "1", "2"], r: [[R`$x$`, "4", "1", "0", "1", "4"], [R`$y$`, "−2", "2", "0", "−2", "2"]] }, a: [["$x =$", 3, 0.01]],
        h: [R`$y = t(t^2 - 3) = 0$`, R`$y = t(t^2 - 3) = 0$`], s: [R`$t = 0$ neu / or $t = \pm\sqrt{3}$`, R`$x = (\pm\sqrt{3})^2 = 3$ (mae'r gromlin yn croesi ei hun yno / the curve crosses itself there)`] }
    ]
  });

  const termBars = (vals, c = 0) => vals.map((v, i) => [i + 0.65, i + 1.35, v, c]);
  P("series", {
    q: [
      { m: 2, q: [R`Mae gan ddilyniant rhifyddol $a = 5$ a $d = 3$. Darganfyddwch yr 20fed term a swm yr 20 term cyntaf.`, R`An arithmetic sequence has $a = 5$ and $d = 3$. Find the 20th term and the sum of the first 20 terms.`], a: [["$u_{20}$", 62, 0.01], ["$S_{20}$", 670, 0.01]],
        h: [R`$u_n = a + (n - 1)d$; $S_n = \tfrac{n}{2}(a + l)$.`, R`$u_n = a + (n - 1)d$; $S_n = \tfrac{n}{2}(a + l)$.`], s: [R`$u_{20} = 5 + 19(3) = 62$`, R`$S_{20} = 10(5 + 62) = 670$`] },
      { m: 3, q: [R`Mae gan ddilyniant geometrig $a = 8$ ac $r = 0.5$. Darganfyddwch swm y 5 term cyntaf a'r swm i anfeidredd.`, R`A geometric sequence has $a = 8$ and $r = 0.5$. Find the sum of the first 5 terms and the sum to infinity.`], a: [["$S_5$", 15.5, 0.01], ["$S_\\infty$", 16, 0.01]],
        h: [R`$S_n = \dfrac{a(1 - r^n)}{1 - r}$; $S_\infty = \dfrac{a}{1 - r}$.`, R`$S_n = \dfrac{a(1 - r^n)}{1 - r}$; $S_\infty = \dfrac{a}{1 - r}$.`], s: [R`$S_5 = \dfrac{8(1 - 0.03125)}{0.5} = 15.5$`, R`$S_\infty = \dfrac{8}{0.5} = 16$`] }
    ],
    c: [
      ["$n$fed term dilyniant rhifyddol", "$n$th term of an arithmetic sequence", R`$u_n = a + (n - 1)d$`, R`$u_n = a + (n - 1)d$`],
      ["Swm cyfres rifyddol", "Sum of an arithmetic series", R`$S_n = \dfrac{n}{2}\left[2a + (n - 1)d\right] = \dfrac{n}{2}(a + l)$`, R`$S_n = \dfrac{n}{2}\left[2a + (n - 1)d\right] = \dfrac{n}{2}(a + l)$`],
      ["$n$fed term dilyniant geometrig", "$n$th term of a geometric sequence", R`$u_n = ar^{n - 1}$`, R`$u_n = ar^{n - 1}$`],
      ["Swm cyfres geometrig", "Sum of a geometric series", R`$S_n = \dfrac{a(1 - r^n)}{1 - r}$`, R`$S_n = \dfrac{a(1 - r^n)}{1 - r}$`],
      ["Swm i anfeidredd", "Sum to infinity", R`$S_\infty = \dfrac{a}{1 - r}$, dim ond pan $|r| < 1$.`, R`$S_\infty = \dfrac{a}{1 - r}$, only when $|r| < 1$.`],
      ["Nodiant sigma", "Sigma notation", R`$\displaystyle\sum_{r = 1}^{n} f(r)$: adio $f(1) + f(2) + \cdots + f(n)$.`, R`$\displaystyle\sum_{r = 1}^{n} f(r)$: add $f(1) + f(2) + \cdots + f(n)$.`],
      ["Perthynas ailadrodd", "Recurrence relation", R`Diffinio pob term o'r un blaenorol, e.e. $u_{n + 1} = 2u_n - 1$, $u_1 = 3$.`, R`Define each term from the one before, e.g. $u_{n + 1} = 2u_n - 1$, $u_1 = 3$.`],
      ["Dilyniant cyfnodol", "Periodic sequence", "Mae'r termau'n ailadrodd ar ôl cyfnod penodol.", "The terms repeat after a fixed period."],
      ["Cydgyfeiriol", "Convergent", "Mae'r termau (neu'r swm) yn agosáu at derfan.", "The terms (or the sum) approach a limit."],
      ["Ehangiad binomaidd cyffredinol", "General binomial expansion", R`$(1 + x)^n = 1 + nx + \dfrac{n(n - 1)}{2!}x^2 + \cdots$ ar gyfer unrhyw $n$, dilys pan $|x| < 1$.`, R`$(1 + x)^n = 1 + nx + \dfrac{n(n - 1)}{2!}x^2 + \cdots$ for any $n$, valid when $|x| < 1$.`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r siart bar yn dangos pum term cyntaf dilyniant rhifyddol. Darganfyddwch y gwahaniaeth cyffredin a'r 10fed term.`, R`The bar chart shows the first five terms of an arithmetic sequence. Find the common difference and the 10th term.`],
        g: GR({ x: [0.3, 5.7], y: [0, 22], xt: 1, yt: 4, xl: "n", yl: "uₙ", bars: termBars([3, 7, 11, 15, 19]), txt: [1, 2, 3, 4, 5].map((n, i) => [n, 3 + 4 * i + 1.2, String(3 + 4 * i), 9]) }), a: [["$d$", 4, 0.01], ["$u_{10}$", 39, 0.01]],
        h: [R`$u_n = 3 + (n - 1) \times 4$`, R`$u_n = 3 + (n - 1) \times 4$`], s: [R`$d = 4$`, R`$u_{10} = 3 + 9 \times 4 = 39$`] },
      { d: 2, m: 2, q: [R`Mae'r siart bar yn dangos termau dilyniant geometrig. Darganfyddwch y gymhareb gyffredin a'r swm i anfeidredd.`, R`The bar chart shows terms of a geometric sequence. Find the common ratio and the sum to infinity.`],
        g: GR({ x: [0.3, 5.7], y: [0, 72], xt: 1, yt: 10, xl: "n", yl: "uₙ", bars: termBars([64, 32, 16, 8, 4]), txt: [64, 32, 16, 8, 4].map((v, i) => [i + 1, v + 4, String(v), 9]) }), a: [["$r$", 0.5, 0.005], ["$S_\\infty$", 128, 0.01]],
        h: [R`$r = \dfrac{32}{64}$`, R`$r = \dfrac{32}{64}$`], s: [R`$r = 0.5$`, R`$S_\infty = \dfrac{64}{1 - 0.5} = 128$`] },
      { d: 1, m: 1, q: [R`Mae'r tabl yn dangos termau'r berthynas ailadrodd $u_{n + 1} = 2u_n - 1$. Darganfyddwch $u_5$.`, R`The table shows terms of the recurrence relation $u_{n + 1} = 2u_n - 1$. Find $u_5$.`],
        tbl: { h: [R`$n$`, "1", "2", "3", "4", "5"], r: [[R`$u_n$`, "3", "5", "9", "17", "?"]] }, a: [["$u_5$", 33, 0.01]], h: [R`$u_5 = 2u_4 - 1$`, R`$u_5 = 2u_4 - 1$`], s: [R`$u_5 = 2(17) - 1 = 33$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos symiau rhannol $S_n$ cyfres geometrig gydag $a = 3$ ac $r = 0.5$. Pa werth mae $S_n$ yn agosáu ato?`, R`The graph shows the partial sums $S_n$ of a geometric series with $a = 3$ and $r = 0.5$. What value does $S_n$ approach?`],
        g: GR({ x: [0, 9], y: [0, 7], xt: 1, yt: 1, xl: "n", yl: "Sₙ", pts: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => [n, 6 * (1 - 0.5 ** n), "", 0]), fns: [{ f: () => 6, c: 1, dash: 1 }] }), a: [["$S_\\infty$", 6, 0.01]],
        h: [R`$S_\infty = \dfrac{a}{1 - r}$`, R`$S_\infty = \dfrac{a}{1 - r}$`], s: [R`$S_\infty = \dfrac{3}{0.5} = 6$`] },
      { d: 2, m: 2, q: [R`Mae Ffion yn cynilo £50 yn y mis cyntaf ac yn cynyddu'r swm £10 bob mis, fel yn y tabl. Faint mae hi wedi'i gynilo ar ôl $12$ mis?`, R`Ffion saves £50 in the first month and increases the amount by £10 each month, as in the table. How much has she saved after $12$ months?`],
        tbl: { h: [["Mis", "Month"], "1", "2", "3", "…", "12"], r: [[["Cynilo / £", "Saved / £"], "50", "60", "70", "…", "?"]] }, a: [["£", 1260, 0.5]], h: [R`Cyfres rifyddol: $a = 50$, $d = 10$, $n = 12$.`, R`Arithmetic series: $a = 50$, $d = 10$, $n = 12$.`], s: [R`$u_{12} = 50 + 11(10) = 160$`, R`$S_{12} = 6(50 + 160) = 1260$`] }
    ]
  });

  P("trig2", {
    q: [
      { m: 1, q: [R`Trowch $150°$ yn radianau (3 lle degol).`, R`Convert $150°$ to radians (3 decimal places).`], a: [["rad", 2.618, 0.0005]], h: [R`Lluoswch â $\dfrac{\pi}{180}$.`, R`Multiply by $\dfrac{\pi}{180}$.`], s: [R`$150 \times \dfrac{\pi}{180} = \dfrac{5\pi}{6} = 2.618$`] },
      { m: 2, q: [R`Darganfyddwch werthoedd union $\sec 60°$ a $\csc 30°$.`, R`Find the exact values of $\sec 60°$ and $\csc 30°$.`], a: [["$\\sec 60°$", 2, 0.01], ["$\\csc 30°$", 2, 0.01]], h: [R`$\sec x = \dfrac{1}{\cos x}$, $\csc x = \dfrac{1}{\sin x}$`, R`$\sec x = \dfrac{1}{\cos x}$, $\csc x = \dfrac{1}{\sin x}$`], s: [R`$\sec 60° = \dfrac{1}{1/2} = 2$`, R`$\csc 30° = \dfrac{1}{1/2} = 2$`] },
      { m: 4, q: [R`Datryswch $2\cos^2 x - \cos x - 1 = 0$ ar gyfer $0° < x < 360°$.`, R`Solve $2\cos^2 x - \cos x - 1 = 0$ for $0° < x < 360°$.`], a: [["$x$ / °", 120, 0.05], ["$x$ / °", 240, 0.05]], u: 1,
        h: [R`Ffactoriwch fel cwadratig yn $\cos x$.`, R`Factorise as a quadratic in $\cos x$.`], s: [R`$(2\cos x + 1)(\cos x - 1) = 0$`, R`$\cos x = 1 \Rightarrow x = 0°, 360°$ (y tu allan i'r amrediad / outside the range)`, R`$\cos x = -\tfrac{1}{2} \Rightarrow x = 120°, 240°$`] }
    ],
    c: [
      ["Radianau", "Radians", R`$\pi$ rad $= 180°$. Graddau → radianau: × $\dfrac{\pi}{180}$.`, R`$\pi$ rad $= 180°$. Degrees → radians: × $\dfrac{\pi}{180}$.`],
      ["Hyd arc", "Arc length", R`$s = r\theta$ ($\theta$ mewn radianau)`, R`$s = r\theta$ ($\theta$ in radians)`],
      ["Arwynebedd sector", "Area of a sector", R`$A = \tfrac{1}{2}r^2\theta$`, R`$A = \tfrac{1}{2}r^2\theta$`],
      ["sec, cosec, cot", "sec, cosec, cot", R`$\sec x = \dfrac{1}{\cos x}$, $\csc x = \dfrac{1}{\sin x}$, $\cot x = \dfrac{1}{\tan x}$`, R`$\sec x = \dfrac{1}{\cos x}$, $\csc x = \dfrac{1}{\sin x}$, $\cot x = \dfrac{1}{\tan x}$`],
      ["Unfathiannau Pythagoreaidd", "Pythagorean identities", R`$1 + \tan^2 x = \sec^2 x$; $1 + \cot^2 x = \csc^2 x$`, R`$1 + \tan^2 x = \sec^2 x$; $1 + \cot^2 x = \csc^2 x$`],
      ["Onglau cyfansawdd", "Compound angles", R`$\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$; $\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$`, R`$\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$; $\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$`],
      ["Onglau dwbl", "Double angles", R`$\sin 2A = 2\sin A\cos A$; $\cos 2A = \cos^2 A - \sin^2 A = 1 - 2\sin^2 A = 2\cos^2 A - 1$`, R`$\sin 2A = 2\sin A\cos A$; $\cos 2A = \cos^2 A - \sin^2 A = 1 - 2\sin^2 A = 2\cos^2 A - 1$`],
      [R`Ffurf $R\cos(\theta - \alpha)$`, R`$R\cos(\theta - \alpha)$ form`, R`$a\cos\theta + b\sin\theta = R\cos(\theta - \alpha)$, $R = \sqrt{a^2 + b^2}$, $\tan\alpha = \dfrac{b}{a}$`, R`$a\cos\theta + b\sin\theta = R\cos(\theta - \alpha)$, $R = \sqrt{a^2 + b^2}$, $\tan\alpha = \dfrac{b}{a}$`],
      ["Brasamcanion ongl fach", "Small-angle approximations", R`$\sin\theta \approx \theta$, $\tan\theta \approx \theta$, $\cos\theta \approx 1 - \dfrac{\theta^2}{2}$ ($\theta$ mewn radianau)`, R`$\sin\theta \approx \theta$, $\tan\theta \approx \theta$, $\cos\theta \approx 1 - \dfrac{\theta^2}{2}$ ($\theta$ in radians)`],
      ["Arwynebedd segment", "Area of a segment", R`$\tfrac{1}{2}r^2(\theta - \sin\theta)$`, R`$\tfrac{1}{2}r^2(\theta - \sin\theta)$`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae gan y sector radiws $6$ cm ac ongl $1.2$ rad. Darganfyddwch hyd yr arc a'r arwynebedd.`, R`The sector has radius $6$ cm and angle $1.2$ rad. Find the arc length and the area.`],
        g: { x: [-1, 7], y: [-1, 6.5], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0]].concat([...Array(31)].map((_, i) => [6 * Math.cos(1.2 * i / 30), 6 * Math.sin(1.2 * i / 30)])), 0, 0.2]], txt: [[3, -0.4, "6 cm", 9], [0.9, 0.35, "1.2 rad", 3, "start"], [5.4, 3.3, "s ?", 1, "start"]] },
        a: [["$s$ / cm", 7.2, 0.01], ["$A$ / cm²", 21.6, 0.01]], h: [R`$s = r\theta$, $A = \tfrac{1}{2}r^2\theta$.`, R`$s = r\theta$, $A = \tfrac{1}{2}r^2\theta$.`], s: [R`$s = 6 \times 1.2 = 7.2$ cm`, R`$A = \tfrac{1}{2}(36)(1.2) = 21.6$ cm$^2$`] },
      mc(2, 1, [R`Mae'r graff yn dangos $y = \sec x$ ar gyfer $0° \le x \le 360°$. Ble mae'r asymptotau fertigol?`, R`The graph shows $y = \sec x$ for $0° \le x \le 360°$. Where are the vertical asymptotes?`],
        [[R`$x = 90°$ ac $x = 270°$`, R`$x = 90°$ and $x = 270°$`], [R`$x = 0°$ ac $x = 180°$`, R`$x = 0°$ and $x = 180°$`], [R`$x = 45°$ ac $x = 135°$`, R`$x = 45°$ and $x = 135°$`], [R`Does dim asymptotau`, R`There are no asymptotes`]],
        [[R`$\sec x = \dfrac{1}{\cos x}$, sydd heb ei ddiffinio lle $\cos x = 0$: $90°$ a $270°$.`, R`$\sec x = \dfrac{1}{\cos x}$, which is undefined where $\cos x = 0$: $90°$ and $270°$.`]], [R`Ble mae $\cos x = 0$?`, R`Where is $\cos x = 0$?`],
        { g: GR({ x: [0, 370], y: [-5, 5], xt: 90, yt: 1, xl: "x / °", fns: [{ f: (x) => { const c = Math.cos(x * deg); return Math.abs(c) < 0.03 ? NaN : 1 / c; }, to: 360 }], lines: [[90, -5, 90, 5, 1, "dash"], [270, -5, 270, 5, 1, "dash"]] }) }),
      { d: 3, m: 3, q: [R`Mae'r graff yn dangos $y = 3\cos\theta + 4\sin\theta$. Ysgrifennwch ef yn y ffurf $R\cos(\theta - \alpha)$ a defnyddiwch y graff i wirio'r gwerth mwyaf a ble mae'n digwydd.`, R`The graph shows $y = 3\cos\theta + 4\sin\theta$. Write it in the form $R\cos(\theta - \alpha)$ and use the graph to check the greatest value and where it occurs.`],
        g: GR({ x: [0, 370], y: [-6, 6], xt: 90, yt: 1, xl: "θ / °", fns: [{ f: (x) => 3 * Math.cos(x * deg) + 4 * Math.sin(x * deg), to: 360 }], pts: [[53.13, 5, "(53.1°, 5)", 1]] }),
        a: [["$R$", 5, 0.01], ["$\\alpha$ / °", 53.1, 0.05]], h: [R`$R = \sqrt{3^2 + 4^2}$, $\tan\alpha = \dfrac{4}{3}$.`, R`$R = \sqrt{3^2 + 4^2}$, $\tan\alpha = \dfrac{4}{3}$.`], s: [R`$R = 5$, $\alpha = \tan^{-1}\dfrac{4}{3} = 53.1°$`, R`Mwyaf / greatest $= 5$ pan / when $\theta = 53.1°$`] },
      { d: 3, m: 3, q: [R`Darganfyddwch arwynebedd y segment wedi'i liwio, lle $r = 10$ cm a $\theta = \dfrac{\pi}{3}$ (2 le degol).`, R`Find the area of the shaded segment, where $r = 10$ cm and $\theta = \dfrac{\pi}{3}$ (2 decimal places).`],
        g: { x: [-1, 11], y: [-1.5, 10], equal: 1, axes: 0, fixed: 1, polys: [[[...Array(31)].map((_, i) => [10 * Math.cos(PI / 3 * i / 30), 10 * Math.sin(PI / 3 * i / 30)]), 1, 0.3]], lines: [[0, 0, 10, 0, 9], [0, 0, 5, 8.66, 9]], txt: [[5, -0.5, "10 cm", 9], [1.3, 0.5, "π/3", 3, "start"]] },
        a: [["cm²", 9.06, 0.005]], h: [R`Sector llai triongl: $\tfrac{1}{2}r^2(\theta - \sin\theta)$.`, R`Sector minus triangle: $\tfrac{1}{2}r^2(\theta - \sin\theta)$.`], s: [R`$\tfrac{1}{2}(100)\left(\dfrac{\pi}{3} - \sin\dfrac{\pi}{3}\right) = 50(1.0472 - 0.8660) = 9.06$ cm$^2$`] },
      { d: 2, m: 1, q: [R`Mae'r graff yn dangos $y = \sin 2x$ ac $y = 0.5$ ar gyfer $0° \le x \le 360°$. Sawl datrysiad sydd i $\sin 2x = 0.5$ yn yr amrediad hwn?`, R`The graph shows $y = \sin 2x$ and $y = 0.5$ for $0° \le x \le 360°$. How many solutions does $\sin 2x = 0.5$ have in this range?`],
        g: GR({ x: [0, 370], y: [-1.3, 1.3], xt: 45, yt: 0.5, xl: "x / °", fns: [{ f: (x) => Math.sin(2 * x * deg), to: 360, c: 0 }, { f: () => 0.5, to: 360, c: 1, dash: 1 }], pts: [15, 75, 195, 255].map((x) => [x, 0.5, "", 9]) }), a: [["", 4, 0.01]],
        h: [R`Mae $\sin 2x$ yn mynd drwy ddau gylch llawn.`, R`$\sin 2x$ goes through two full cycles.`], s: [R`$2x = 30°, 150°, 390°, 510° \Rightarrow x = 15°, 75°, 195°, 255°$`] }
    ]
  });

  P("diff2", {
    q: [
      { m: 2, q: [R`Mae $y = (3x + 1)^4$. Darganfyddwch $\dfrac{dy}{dx}$ pan $x = 0$.`, R`$y = (3x + 1)^4$. Find $\dfrac{dy}{dx}$ when $x = 0$.`], a: [["", 12, 0.01]], h: [R`Rheol y gadwyn.`, R`Chain rule.`], s: [R`$\dfrac{dy}{dx} = 4(3x + 1)^3 \times 3 = 12(3x + 1)^3$`, R`$x = 0$: $12$`] },
      { m: 3, q: [R`Mae $y = xe^{2x}$. Darganfyddwch $\dfrac{dy}{dx}$ pan $x = 0$.`, R`$y = xe^{2x}$. Find $\dfrac{dy}{dx}$ when $x = 0$.`], a: [["", 1, 0.01]], h: [R`Rheol y lluoswm.`, R`Product rule.`], s: [R`$\dfrac{dy}{dx} = e^{2x} + 2xe^{2x} = e^{2x}(1 + 2x)$`, R`$x = 0$: $1$`] }
    ],
    c: [
      ["Rheol y gadwyn", "Chain rule", R`$\dfrac{dy}{dx} = \dfrac{dy}{du} \times \dfrac{du}{dx}$`, R`$\dfrac{dy}{dx} = \dfrac{dy}{du} \times \dfrac{du}{dx}$`],
      ["Rheol y lluoswm", "Product rule", R`$\dfrac{d}{dx}(uv) = u\dfrac{dv}{dx} + v\dfrac{du}{dx}$`, R`$\dfrac{d}{dx}(uv) = u\dfrac{dv}{dx} + v\dfrac{du}{dx}$`],
      ["Rheol y cyniferydd", "Quotient rule", R`$\dfrac{d}{dx}\left(\dfrac{u}{v}\right) = \dfrac{v\frac{du}{dx} - u\frac{dv}{dx}}{v^2}$`, R`$\dfrac{d}{dx}\left(\dfrac{u}{v}\right) = \dfrac{v\frac{du}{dx} - u\frac{dv}{dx}}{v^2}$`],
      [R`Differu $e^{kx}$ ac $\ln x$`, R`Differentiating $e^{kx}$ and $\ln x$`, R`$\dfrac{d}{dx}e^{kx} = ke^{kx}$; $\dfrac{d}{dx}\ln x = \dfrac{1}{x}$`, R`$\dfrac{d}{dx}e^{kx} = ke^{kx}$; $\dfrac{d}{dx}\ln x = \dfrac{1}{x}$`],
      ["Differu ffwythiannau trig", "Differentiating trig functions", R`$\sin x \to \cos x$; $\cos x \to -\sin x$; $\tan x \to \sec^2 x$ ($x$ mewn radianau)`, R`$\sin x \to \cos x$; $\cos x \to -\sin x$; $\tan x \to \sec^2 x$ ($x$ in radians)`],
      ["Differu ymhlyg", "Implicit differentiation", R`Differu pob term o ran $x$; mae $y^n$ yn rhoi $ny^{n - 1}\dfrac{dy}{dx}$.`, R`Differentiate every term with respect to $x$; $y^n$ gives $ny^{n - 1}\dfrac{dy}{dx}$.`],
      [R`$\dfrac{dy}{dx}$ ac $\dfrac{dx}{dy}$`, R`$\dfrac{dy}{dx}$ and $\dfrac{dx}{dy}$`, R`$\dfrac{dy}{dx} = \dfrac{1}{dx/dy}$`, R`$\dfrac{dy}{dx} = \dfrac{1}{dx/dy}$`],
      ["Cyfraddau newid cysylltiedig", "Connected rates of change", R`E.e. $\dfrac{dV}{dt} = \dfrac{dV}{dr} \times \dfrac{dr}{dt}$`, R`E.g. $\dfrac{dV}{dt} = \dfrac{dV}{dr} \times \dfrac{dr}{dt}$`],
      ["Pwynt ffurfdro", "Point of inflection", R`Lle mae $\dfrac{d^2y}{dx^2} = 0$ **ac** mae'n newid arwydd.`, R`Where $\dfrac{d^2y}{dx^2} = 0$ **and** it changes sign.`],
      ["Amgrwm ac ceugrwm", "Convex and concave", R`Amgrwm: $f''(x) > 0$. Ceugrwm: $f''(x) < 0$.`, R`Convex: $f''(x) > 0$. Concave: $f''(x) < 0$.`]
    ],
    d: [
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = x\ln x$ ar gyfer $x > 0$. Darganfyddwch gyfesuryn $x$ yr isafbwynt (3 lle degol).`, R`The graph shows $y = x\ln x$ for $x > 0$. Find the $x$-coordinate of the minimum point (3 decimal places).`],
        g: GR({ x: [0, 2.2], y: [-0.6, 1.6], xt: 0.5, yt: 0.5, fns: [{ f: (x) => x * Math.log(x), from: 0.01, to: 2.1 }], pts: [[1 / Math.E, -1 / Math.E, "", 1]] }), a: [["$x =$", 0.368, 0.0005]],
        h: [R`Rheol y lluoswm: $\dfrac{dy}{dx} = \ln x + 1$.`, R`Product rule: $\dfrac{dy}{dx} = \ln x + 1$.`], s: [R`$\ln x + 1 = 0 \Rightarrow x = e^{-1} = 0.368$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = \sin x + \cos x$ ar gyfer $0 \le x \le \dfrac{\pi}{2}$. Darganfyddwch werth $x$ yr uchafbwynt a'r gwerth mwyaf (3 lle degol).`, R`The graph shows $y = \sin x + \cos x$ for $0 \le x \le \dfrac{\pi}{2}$. Find the $x$-value of the maximum and the greatest value (3 decimal places).`],
        g: GR({ x: [0, 1.7], y: [0, 1.7], xt: 0.25, yt: 0.25, fns: [{ f: (x) => Math.sin(x) + Math.cos(x), to: PI / 2 }], pts: [[PI / 4, Math.SQRT2, "", 1]] }), a: [["$x =$", 0.785, 0.0005], ["$y$", 1.414, 0.0005]],
        h: [R`$\cos x - \sin x = 0 \Rightarrow \tan x = 1$.`, R`$\cos x - \sin x = 0 \Rightarrow \tan x = 1$.`], s: [R`$x = \dfrac{\pi}{4} = 0.785$`, R`$y = \dfrac{\sqrt{2}}{2} + \dfrac{\sqrt{2}}{2} = \sqrt{2} = 1.414$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = x^3 - 3x^2 + 2$. Darganfyddwch gyfesurynnau'r pwynt ffurfdro.`, R`The graph shows $y = x^3 - 3x^2 + 2$. Find the coordinates of the point of inflection.`],
        g: GR({ x: [-1.5, 3.5], y: [-3, 4], xt: 1, yt: 1, fns: [{ f: (x) => x ** 3 - 3 * x * x + 2 }], pts: [[1, 0, "", 1]] }), a: [["$x$", 1, 0.01], ["$y$", 0, 0.01]],
        h: [R`$\dfrac{d^2y}{dx^2} = 6x - 6 = 0$`, R`$\dfrac{d^2y}{dx^2} = 6x - 6 = 0$`], s: [R`$x = 1$, $y = 1 - 3 + 2 = 0$`, [R`Mae $6x - 6$ yn newid arwydd ar $x = 1$, felly mae'n bwynt ffurfdro.`, R`$6x - 6$ changes sign at $x = 1$, so it is a point of inflection.`]] },
      { d: 3, m: 3, q: [R`Mae'r graff yn dangos yr elips $x^2 + 4y^2 = 20$. Defnyddiwch ddifferu ymhlyg i ddarganfod y graddiant yn $(2, 2)$.`, R`The graph shows the ellipse $x^2 + 4y^2 = 20$. Use implicit differentiation to find the gradient at $(2, 2)$.`],
        g: GR({ x: [-5, 5], y: [-3, 3], xt: 1, yt: 1, equal: 1, par: [{ p: (t) => [Math.sqrt(20) * Math.cos(t), Math.sqrt(5) * Math.sin(t)], t: [0, 2 * PI], c: 0 }], fns: [{ f: (x) => 2 - 0.25 * (x - 2), from: -1, to: 5, c: 1, dash: 1 }], pts: [[2, 2, "(2, 2)", 9]] }), a: [["", -0.25, 0.005]],
        h: [R`$2x + 8y\dfrac{dy}{dx} = 0$`, R`$2x + 8y\dfrac{dy}{dx} = 0$`], s: [R`$\dfrac{dy}{dx} = -\dfrac{x}{4y} = -\dfrac{2}{8} = -0.25$`] },
      { d: 3, m: 3, q: [R`Mae'r graff yn dangos $y = e^{-x^2}$. Darganfyddwch werth $x$ positif y pwynt ffurfdro (3 lle degol).`, R`The graph shows $y = e^{-x^2}$. Find the positive $x$-value of the point of inflection (3 decimal places).`],
        g: GR({ x: [-2.5, 2.5], y: [0, 1.2], xt: 0.5, yt: 0.25, fns: [{ f: (x) => Math.exp(-x * x) }], pts: [[Math.SQRT1_2, Math.exp(-0.5), "", 1], [-Math.SQRT1_2, Math.exp(-0.5), "", 1]] }), a: [["$x =$", 0.707, 0.0005]],
        h: [R`$\dfrac{dy}{dx} = -2xe^{-x^2}$; differwch eto gyda rheol y lluoswm.`, R`$\dfrac{dy}{dx} = -2xe^{-x^2}$; differentiate again with the product rule.`], s: [R`$\dfrac{d^2y}{dx^2} = (4x^2 - 2)e^{-x^2} = 0$`, R`$x^2 = \dfrac{1}{2} \Rightarrow x = \dfrac{1}{\sqrt{2}} = 0.707$`] }
    ]
  });

  P("int2", {
    q: [
      { m: 2, q: [R`Cyfrifwch $\displaystyle\int_0^{\pi/2} \cos x\,dx$.`, R`Calculate $\displaystyle\int_0^{\pi/2} \cos x\,dx$.`], a: [["", 1, 0.01]], h: [R`$\displaystyle\int \cos x\,dx = \sin x$`, R`$\displaystyle\int \cos x\,dx = \sin x$`], s: [R`$\left[\sin x\right]_0^{\pi/2} = 1 - 0 = 1$`] },
      { m: 3, q: [R`Cyfrifwch $\displaystyle\int_0^1 e^{2x}\,dx$ (2 le degol).`, R`Calculate $\displaystyle\int_0^1 e^{2x}\,dx$ (2 decimal places).`], a: [["", 3.19, 0.005]], h: [R`$\displaystyle\int e^{2x}\,dx = \tfrac{1}{2}e^{2x}$`, R`$\displaystyle\int e^{2x}\,dx = \tfrac{1}{2}e^{2x}$`], s: [R`$\tfrac{1}{2}(e^2 - 1) = 3.19$`] }
    ],
    c: [
      [R`Integru $e^{kx}$`, R`Integrating $e^{kx}$`, R`$\displaystyle\int e^{kx}\,dx = \dfrac{1}{k}e^{kx} + c$`, R`$\displaystyle\int e^{kx}\,dx = \dfrac{1}{k}e^{kx} + c$`],
      [R`Integru $\dfrac{1}{x}$`, R`Integrating $\dfrac{1}{x}$`, R`$\displaystyle\int \dfrac{1}{x}\,dx = \ln|x| + c$`, R`$\displaystyle\int \dfrac{1}{x}\,dx = \ln|x| + c$`],
      ["Integru sin a cos", "Integrating sin and cos", R`$\displaystyle\int \sin x\,dx = -\cos x + c$; $\displaystyle\int \cos x\,dx = \sin x + c$`, R`$\displaystyle\int \sin x\,dx = -\cos x + c$; $\displaystyle\int \cos x\,dx = \sin x + c$`],
      [R`Integru $(ax + b)^n$`, R`Integrating $(ax + b)^n$`, R`$\dfrac{(ax + b)^{n + 1}}{a(n + 1)} + c$`, R`$\dfrac{(ax + b)^{n + 1}}{a(n + 1)} + c$`],
      [R`$\displaystyle\int \dfrac{f'(x)}{f(x)}\,dx$`, R`$\displaystyle\int \dfrac{f'(x)}{f(x)}\,dx$`, R`$\ln|f(x)| + c$`, R`$\ln|f(x)| + c$`],
      ["Integru drwy amnewid", "Integration by substitution", R`Rhoi $u = g(x)$, newid $dx$ yn $\dfrac{du}{g'(x)}$, a newid y terfannau.`, R`Put $u = g(x)$, change $dx$ to $\dfrac{du}{g'(x)}$, and change the limits.`],
      ["Integru fesul rhan", "Integration by parts", R`$\displaystyle\int u\dfrac{dv}{dx}\,dx = uv - \displaystyle\int v\dfrac{du}{dx}\,dx$`, R`$\displaystyle\int u\dfrac{dv}{dx}\,dx = uv - \displaystyle\int v\dfrac{du}{dx}\,dx$`],
      ["Ffracsiynau rhannol", "Partial fractions", R`Rhannu ffracsiwn yn dermau symlach cyn integru, e.e. $\dfrac{1}{x(x + 1)} = \dfrac{1}{x} - \dfrac{1}{x + 1}$.`, R`Split a fraction into simpler terms before integrating, e.g. $\dfrac{1}{x(x + 1)} = \dfrac{1}{x} - \dfrac{1}{x + 1}$.`],
      ["Dewis $u$ wrth integru fesul rhan", "Choosing $u$ for integration by parts", R`Dewis $u$ sy'n symlach wrth ei differu (e.e. $x$), ond $u = \ln x$ os oes $\ln x$.`, R`Choose $u$ that gets simpler when differentiated (e.g. $x$), but $u = \ln x$ if there is $\ln x$.`],
      ["Arwynebedd rhwng dwy gromlin", "Area between two curves", R`$\displaystyle\int_a^b (y_{\text{uchaf}} - y_{\text{isaf}})\,dx$`, R`$\displaystyle\int_a^b (y_{\text{upper}} - y_{\text{lower}})\,dx$`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Darganfyddwch yr arwynebedd wedi'i liwio o dan $y = \sin x$ rhwng $x = 0$ ac $x = \pi$.`, R`Find the shaded area under $y = \sin x$ between $x = 0$ and $x = \pi$.`],
        g: GR({ x: [-0.3, 3.6], y: [-0.3, 1.3], xt: 0.5, yt: 0.5, fns: [{ f: Math.sin, from: -0.2, to: 3.5 }], shade: [{ f: Math.sin, from: 0, to: PI, c: 0 }], pts: [[PI, 0, "π", 9]] }), a: [["", 2, 0.01]],
        h: [R`$\left[-\cos x\right]_0^\pi$`, R`$\left[-\cos x\right]_0^\pi$`], s: [R`$-\cos\pi + \cos 0 = 1 + 1 = 2$`] },
      { d: 1, m: 2, q: [R`Darganfyddwch yr arwynebedd wedi'i liwio o dan $y = \dfrac{1}{x}$ rhwng $x = 1$ ac $x = 4$ (3 lle degol).`, R`Find the shaded area under $y = \dfrac{1}{x}$ between $x = 1$ and $x = 4$ (3 decimal places).`],
        g: GR({ x: [0, 5], y: [0, 2.2], xt: 1, yt: 0.5, fns: [{ f: (x) => 1 / x, from: 0.45, to: 4.9 }], shade: [{ f: (x) => 1 / x, from: 1, to: 4, c: 0 }] }), a: [["", 1.386, 0.0005]],
        h: [R`$\left[\ln x\right]_1^4$`, R`$\left[\ln x\right]_1^4$`], s: [R`$\ln 4 - \ln 1 = 1.386$`] },
      { d: 1, m: 2, q: [R`Darganfyddwch yr arwynebedd wedi'i liwio o dan $y = e^x$ rhwng $x = 0$ ac $x = 1$ (3 lle degol).`, R`Find the shaded area under $y = e^x$ between $x = 0$ and $x = 1$ (3 decimal places).`],
        g: GR({ x: [-1, 1.6], y: [0, 4.5], xt: 0.5, yt: 1, fns: [{ f: Math.exp, from: -1, to: 1.5 }], shade: [{ f: Math.exp, from: 0, to: 1, c: 0 }] }), a: [["", 1.718, 0.0005]],
        h: [R`$\left[e^x\right]_0^1$`, R`$\left[e^x\right]_0^1$`], s: [R`$e - 1 = 1.718$`] },
      { d: 2, m: 3, q: [R`Darganfyddwch yr arwynebedd wedi'i liwio rhwng $y = \cos x$ ac $y = \sin x$ o $x = 0$ i $x = \dfrac{\pi}{4}$ (3 lle degol).`, R`Find the shaded area between $y = \cos x$ and $y = \sin x$ from $x = 0$ to $x = \dfrac{\pi}{4}$ (3 decimal places).`],
        g: GR({ x: [0, 1.7], y: [0, 1.2], xt: 0.25, yt: 0.25, fns: [{ f: Math.cos, to: 1.6, c: 0 }, { f: Math.sin, to: 1.6, c: 1 }], shade: [{ f: Math.cos, g: Math.sin, from: 0, to: PI / 4, c: 0 }], txt: [[0.15, 1.05, "cos x", 0, "start"], [1.5, 1.08, "sin x", 1, "end"]] }), a: [["", 0.414, 0.0005]],
        h: [R`$\displaystyle\int_0^{\pi/4} (\cos x - \sin x)\,dx$`, R`$\displaystyle\int_0^{\pi/4} (\cos x - \sin x)\,dx$`], s: [R`$\left[\sin x + \cos x\right]_0^{\pi/4} = \sqrt{2} - 1 = 0.414$`] },
      { d: 3, m: 3, q: [R`Darganfyddwch yr arwynebedd wedi'i liwio o dan $y = xe^x$ rhwng $x = 0$ ac $x = 1$.`, R`Find the shaded area under $y = xe^x$ between $x = 0$ and $x = 1$.`],
        g: GR({ x: [-0.3, 1.4], y: [-0.3, 3.2], xt: 0.25, yt: 0.5, fns: [{ f: (x) => x * Math.exp(x), from: -0.3, to: 1.3 }], shade: [{ f: (x) => x * Math.exp(x), from: 0, to: 1, c: 0 }] }), a: [["", 1, 0.005]],
        h: [R`Integru fesul rhan gydag $u = x$.`, R`Integration by parts with $u = x$.`], s: [R`$\displaystyle\int xe^x\,dx = xe^x - e^x + c$`, R`$\left[xe^x - e^x\right]_0^1 = (e - e) - (0 - 1) = 1$`] }
    ]
  });

  P("numerical", {
    q: [
      { m: 2, q: [R`Mae $f(x) = x^3 - x - 1$. Mae $f(1) = -1$ ac $f(2) = 5$. Beth mae hyn yn ei ddangos?`, R`$f(x) = x^3 - x - 1$. $f(1) = -1$ and $f(2) = 5$. What does this show?`], o: [["Mae gwreiddyn rhwng $1$ a $2$ (newid arwydd, $f$ yn ddi-dor)", "There is a root between $1$ and $2$ (sign change, $f$ continuous)"], ["Mae $x = 1.5$ yn wreiddyn", "$x = 1.5$ is a root"], ["Does dim gwreiddyn rhwng $1$ a $2$", "There is no root between $1$ and $2$"], ["Mae dau wreiddyn rhwng $1$ a $2$", "There are two roots between $1$ and $2$"]], k: 0,
        h: [R`Newid arwydd.`, R`Change of sign.`], s: [[R`Mae $f$ yn ddi-dor ac yn newid arwydd, felly mae'n croesi sero rhwng $1$ a $2$.`], [R`$f$ is continuous and changes sign, so it crosses zero between $1$ and $2$.`]] },
      { m: 3, q: [R`Defnyddiwch $x_{n + 1} = \sqrt[3]{x_n + 1}$ gydag $x_1 = 1.5$ i ddarganfod $x_2$ ac $x_3$ (4 lle degol).`, R`Use $x_{n + 1} = \sqrt[3]{x_n + 1}$ with $x_1 = 1.5$ to find $x_2$ and $x_3$ (4 decimal places).`], a: [["$x_2$", 1.3572, 0.00005], ["$x_3$", 1.3309, 0.00005]],
        h: [R`$x_2 = \sqrt[3]{2.5}$`, R`$x_2 = \sqrt[3]{2.5}$`], s: [R`$x_2 = \sqrt[3]{2.5} = 1.3572$`, R`$x_3 = \sqrt[3]{2.3572} = 1.3309$`] },
      { m: 3, q: [R`Defnyddiwch Newton–Raphson ar $f(x) = x^2 - 2$ gydag $x_0 = 1.5$ i ddarganfod $x_1$ (5 lle degol).`, R`Use Newton–Raphson on $f(x) = x^2 - 2$ with $x_0 = 1.5$ to find $x_1$ (5 decimal places).`], a: [["$x_1$", 1.41667, 0.000005]],
        h: [R`$x_1 = x_0 - \dfrac{f(x_0)}{f'(x_0)}$`, R`$x_1 = x_0 - \dfrac{f(x_0)}{f'(x_0)}$`], s: [R`$x_1 = 1.5 - \dfrac{0.25}{3} = 1.41667$`] }
    ],
    c: [
      ["Dull newid arwydd", "Change of sign method", R`Os yw $f$ yn ddi-dor ac mae $f(a)$ ac $f(b)$ â'r arwyddion dirgroes, mae gwreiddyn rhwng $a$ a $b$.`, R`If $f$ is continuous and $f(a)$ and $f(b)$ have opposite signs, there is a root between $a$ and $b$.`],
      ["Pryd mae newid arwydd yn methu", "When sign change fails", "Gwreiddyn dwbl (dim newid arwydd), neu asymptot (newid arwydd heb wreiddyn).", "A repeated root (no sign change), or an asymptote (sign change with no root)."],
      ["Iteru", "Iteration", R`Aildrefnu $f(x) = 0$ i $x = g(x)$ a defnyddio $x_{n + 1} = g(x_n)$.`, R`Rearrange $f(x) = 0$ into $x = g(x)$ and use $x_{n + 1} = g(x_n)$.`],
      ["Cydgyfeirio iteru", "Convergence of iteration", R`Mae'n cydgyfeirio ger y gwreiddyn os yw $|g'(x)| < 1$.`, R`It converges near the root if $|g'(x)| < 1$.`],
      ["Diagram grisiau a gwe pry cop", "Staircase and cobweb diagrams", R`Grisiau: $0 < g'(x) < 1$. Gwe pry cop: $-1 < g'(x) < 0$.`, R`Staircase: $0 < g'(x) < 1$. Cobweb: $-1 < g'(x) < 0$.`],
      ["Newton–Raphson", "Newton–Raphson", R`$x_{n + 1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$`, R`$x_{n + 1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$`],
      ["Pryd mae Newton–Raphson yn methu", "When Newton–Raphson fails", R`Pan mae $f'(x_n) = 0$ (tangiad llorweddol) neu'n agos at sero.`, R`When $f'(x_n) = 0$ (horizontal tangent) or close to zero.`],
      ["Rheol trapesiwm", "Trapezium rule", R`$\displaystyle\int_a^b y\,dx \approx \dfrac{h}{2}\left[y_0 + 2(y_1 + \cdots + y_{n - 1}) + y_n\right]$, $h = \dfrac{b - a}{n}$`, R`$\displaystyle\int_a^b y\,dx \approx \dfrac{h}{2}\left[y_0 + 2(y_1 + \cdots + y_{n - 1}) + y_n\right]$, $h = \dfrac{b - a}{n}$`],
      ["Gor- neu dan-amcangyfrif", "Over- or underestimate", "Rheol trapesiwm: goramcangyfrif os yw'r gromlin yn amgrwm, tanamcangyfrif os yw'n geugrwm.", "Trapezium rule: overestimate if the curve is convex, underestimate if it is concave."],
      ["Gwirio gwreiddyn i 2 le degol", "Checking a root to 2 decimal places", R`Gwirio newid arwydd rhwng y ffiniau, e.e. $f(1.315)$ ac $f(1.325)$ ar gyfer $1.32$.`, R`Check for a sign change between the bounds, e.g. $f(1.315)$ and $f(1.325)$ for $1.32$.`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r graff yn dangos $y = x^3 - x - 1$. Cyfrifwch $f(1.3)$ ac $f(1.4)$ (3 lle degol) i ddangos bod y gwreiddyn rhwng $1.3$ a $1.4$.`, R`The graph shows $y = x^3 - x - 1$. Calculate $f(1.3)$ and $f(1.4)$ (3 decimal places) to show the root is between $1.3$ and $1.4$.`],
        g: GR({ x: [0, 2.1], y: [-2, 6], xt: 0.5, yt: 1, fns: [{ f: (x) => x ** 3 - x - 1 }], pts: [[1.3247, 0, "", 1]] }), a: [["$f(1.3)$", -0.103, 0.0005], ["$f(1.4)$", 0.344, 0.0005]],
        h: [R`Amnewidiwch.`, R`Substitute.`], s: [R`$f(1.3) = 2.197 - 1.3 - 1 = -0.103$`, R`$f(1.4) = 2.744 - 1.4 - 1 = 0.344$`, [R`Newid arwydd, felly mae'r gwreiddyn rhwng $1.3$ a $1.4$.`, R`Sign change, so the root is between $1.3$ and $1.4$.`]] },
      mc(2, 1, [R`Mae'r diagram yn dangos iteru $x_{n + 1} = g(x_n)$ ar gyfer $y = g(x)$ (glas) ac $y = x$. Pa fath o ddiagram yw hwn, a beth mae'n ei ddangos?`, R`The diagram shows the iteration $x_{n + 1} = g(x_n)$ for $y = g(x)$ (blue) and $y = x$. What kind of diagram is it, and what does it show?`],
        [["Gwe pry cop: mae'n cydgyfeirio", "Cobweb: it converges"], ["Grisiau: mae'n cydgyfeirio", "Staircase: it converges"], ["Gwe pry cop: mae'n dargyfeirio", "Cobweb: it diverges"], ["Grisiau: mae'n dargyfeirio", "Staircase: it diverges"]],
        [[R`Mae'r llinellau'n troelli o gwmpas y gwreiddyn ac yn dod yn nes ato: gwe pry cop sy'n cydgyfeirio ($-1 < g'(x) < 0$).`, R`The lines spiral round the root and get closer to it: a converging cobweb ($-1 < g'(x) < 0$).`]], [R`Ydy'r llinellau'n troelli neu'n camu?`, R`Do the lines spiral or step?`],
        { g: (() => { const gf = (x) => 3 - 0.6 * x, xs = [0.4]; for (let i = 0; i < 6; i++) xs.push(gf(xs[i])); const L = []; for (let i = 0; i < 6; i++) { L.push([xs[i], i ? xs[i] : 0, xs[i], xs[i + 1], 1]); L.push([xs[i], xs[i + 1], xs[i + 1], xs[i + 1], 1]); }
          return GR({ x: [0, 3.5], y: [0, 3.5], xt: 0.5, yt: 0.5, equal: 1, fns: [{ f: gf, c: 0 }, { f: (x) => x, c: 3, dash: 1 }], lines: L, txt: [[0.4, -0.15, "x₁", 1]] }); })() }),
      { d: 2, m: 2, q: [R`Mae'r tabl yn dangos gwerthoedd $y = \dfrac{1}{1 + x^2}$. Defnyddiwch reol y trapesiwm gyda $2$ stribed i amcangyfrif $\displaystyle\int_0^1 \dfrac{1}{1 + x^2}\,dx$.`, R`The table shows values of $y = \dfrac{1}{1 + x^2}$. Use the trapezium rule with $2$ strips to estimate $\displaystyle\int_0^1 \dfrac{1}{1 + x^2}\,dx$.`],
        tbl: { h: [R`$x$`, "0", "0.5", "1"], r: [[R`$y$`, "1", "0.8", "0.5"]] }, a: [["", 0.775, 0.0005]], h: [R`$h = 0.5$`, R`$h = 0.5$`], s: [R`$\dfrac{0.5}{2}\left[1 + 2(0.8) + 0.5\right] = 0.25 \times 3.1 = 0.775$`, [R`(Y gwerth union yw $\dfrac{\pi}{4} = 0.785$.)`, R`(The exact value is $\dfrac{\pi}{4} = 0.785$.)`]] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = x^2$ gyda dau drapesiwm o $x = 0$ i $x = 2$. Cyfrifwch amcangyfrif rheol y trapesiwm. Ai goramcangyfrif neu danamcangyfrif ydyw?`, R`The graph shows $y = x^2$ with two trapezia from $x = 0$ to $x = 2$. Calculate the trapezium rule estimate. Is it an over- or underestimate?`],
        g: GR({ x: [-0.2, 2.3], y: [0, 4.5], xt: 0.5, yt: 1, fns: [{ f: (x) => x * x, from: 0, to: 2.15 }], polys: [[[[0, 0], [1, 0], [1, 1], [0, 0]], 1, 0.15], [[[1, 0], [2, 0], [2, 4], [1, 1]], 1, 0.15]] }), a: [["", 3, 0.01]],
        h: [R`$h = 1$; $y_0 = 0$, $y_1 = 1$, $y_2 = 4$.`, R`$h = 1$; $y_0 = 0$, $y_1 = 1$, $y_2 = 4$.`], s: [R`$\dfrac{1}{2}\left[0 + 2(1) + 4\right] = 3$`, [R`Y gwerth union yw $\dfrac{8}{3}$: goramcangyfrif, gan fod y gromlin yn amgrwm (mae'r trapesia uwch ei phen).`, R`The exact value is $\dfrac{8}{3}$: an overestimate, because the curve is convex (the trapezia sit above it).`]] },
      { d: 3, m: 3, q: [R`Mae'r tabl yn dangos camau Newton–Raphson ar gyfer $f(x) = x^3 - 5$ gydag $x_0 = 2$. Cwblhewch $x_1$ ac $x_2$ (4 lle degol).`, R`The table shows Newton–Raphson steps for $f(x) = x^3 - 5$ with $x_0 = 2$. Complete $x_1$ and $x_2$ (4 decimal places).`],
        tbl: { h: [R`$n$`, R`$x_n$`, R`$f(x_n)$`, R`$f'(x_n)$`], r: [["0", "2", "3", "12"], ["1", "?", "", ""], ["2", "?", "", ""]] }, a: [["$x_1$", 1.75, 0.00005], ["$x_2$", 1.7109, 0.00005]],
        h: [R`$f'(x) = 3x^2$`, R`$f'(x) = 3x^2$`], s: [R`$x_1 = 2 - \dfrac{3}{12} = 1.75$`, R`$x_2 = 1.75 - \dfrac{1.75^3 - 5}{3(1.75)^2} = 1.75 - \dfrac{0.359375}{9.1875} = 1.7109$`] }
    ]
  });
})();
