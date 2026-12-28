// Level 2 Additional Maths mock: Unit 3 Geometry and Trigonometry, paper 2. Original questions in WJEC style, not WJEC papers.
// 40 marks, 50 minutes, calculator allowed. No grade boundaries.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const D = Math.PI / 180, sin = (x) => Math.sin(x * D), asin = (v) => Math.asin(v) / D, acos = (v) => Math.acos(v) / D, atan = (v) => Math.atan(v) / D;
  const t1 = atan(1.8), t2 = atan(2), sB = (11 * sin(40)) / 8, B1 = asin(sB), C2 = 180 - 40 - (180 - B1), c2 = (8 * sin(C2)) / sin(40);
  const big = acos((36 + 81 - 121) / 108), small = acos((81 + 121 - 36) / 198), area = 0.5 * 6 * 9 * sin(big);
  (window.MOCKS = window.MOCKS || []).push({
    id: "am3-m2", gcse: true, subj: "addmaths", unit: "am3", mins: 50, kit: ["pen", "paper", "calc"], total: 40,
    t: ["Arholiad ffug 2: Uned 3, Geometreg a Thrigonometreg", "Mock exam 2: Unit 3, Geometry and Trigonometry"],
    qs: [
      { topic: "am-lines", q: [R`Mae gan y llinell $L$ yr hafaliad $2x + 3y = 12$.`, R`The line $L$ has equation $2x + 3y = 12$.`], p: [
        N("(a)", 1, R`Darganfyddwch raddiant $L$ i $3$ ff.y.`, R`Find the gradient of $L$ to $3$ s.f.`, [A("$m$", -2 / 3, 0.0006)], [S(R`$y = -\tfrac23x + 4$`)]),
        N("(b)", 2, R`Darganfyddwch ble mae $L$ yn croesi'r echelinau. Rhowch y croestorfan $x$ a'r croestorfan $y$.`, R`Find where $L$ crosses the axes. Give the $x$-intercept and the $y$-intercept.`, [A("croestorfan $x$|$x$-intercept", 6), A("croestorfan $y$|$y$-intercept", 4)], [S(R`$y = 0$: $x = 6$`), S(R`$x = 0$: $y = 4$`)]),
        N("(c)", 3, R`Darganfyddwch hafaliad y llinell sy'n baralel i $L$ drwy $(2, -1)$. Rhowch $c$ yn $y = -\tfrac23x + c$ i $3$ ff.y.`, R`Find the equation of the line parallel to $L$ through $(2, -1)$. Give $c$ in $y = -\tfrac23x + c$ to $3$ s.f.`, [A("$c$", 1 / 3, 0.0006)], [W(R`Yr un graddiant $-\tfrac23$`, R`Same gradient $-\tfrac23$`), S(R`$-1 = -\tfrac43 + c$`), S(R`$c = \tfrac13$`)])] },
      { topic: "am-lines", q: [R`Mae gan y pedrochr $PQRS$ fertigau $P(0, 0)$, $Q(4, 3)$, $R(1, 7)$ ac $S(-3, 4)$.`, R`The quadrilateral $PQRS$ has vertices $P(0, 0)$, $Q(4, 3)$, $R(1, 7)$ and $S(-3, 4)$.`], p: [
        T("(a)", 4, R`Profwch fod $PQRS$ yn sgwâr.`, R`Prove that $PQRS$ is a square.`, [S(R`$PQ = QR = RS = SP = 5$`), S(R`$m_{PQ} = m_{SR} = \tfrac34$, $m_{QR} = m_{PS} = -\tfrac43$`), S(R`$\tfrac34 \times -\tfrac43 = -1$`), W(R`Pedair ochr hafal ac onglau sgwâr: sgwâr`, R`Four equal sides and right angles: a square`)]),
        N("(b)", 2, R`Darganfyddwch arwynebedd $PQRS$.`, R`Find the area of $PQRS$.`, [A("arwynebedd|area", 25)], [W(R`Ochr $5$`, R`Side $5$`), S(R`$5^2 = 25$`)])] },
      { topic: "am-circles", q: [R`Mae'r cwestiwn hwn yn ymwneud â chylchoedd.`, R`This question is about circles.`], p: [
        N("(a)", 3, R`Mae gan gylch $A$ ganol $(0, 0)$ a radiws $10$. Mae gan gylch $B$ ganol $(16, 12)$ a radiws $8$. Darganfyddwch y pellter byrraf rhwng y cylchoedd.`, R`Circle $A$ has centre $(0, 0)$ and radius $10$. Circle $B$ has centre $(16, 12)$ and radius $8$. Find the shortest distance between the circles.`, [A("pellter|distance", 2)], [S(R`$d = \sqrt{16^2 + 12^2} = 20$`, 2), S(R`$20 - 10 - 8 = 2$`)]),
        N("(b)", 2, R`Mae'r pwynt $(k, 6)$ ar gylch $A$, a $k < 0$. Darganfyddwch $k$.`, R`The point $(k, 6)$ lies on circle $A$, and $k < 0$. Find $k$.`, [A("$k$", -8)], [S(R`$k^2 + 36 = 100$`), S(R`$k = -8$`)]),
        N("(c)", 2, R`Mae diamedr cylch arall o $(-2, 3)$ i $(6, 9)$. Darganfyddwch $r^2$.`, R`Another circle has a diameter from $(-2, 3)$ to $(6, 9)$. Find $r^2$.`, [A("$r^2$", 25)], [W(R`Diamedr $= \sqrt{64 + 36} = 10$`, R`Diameter $= \sqrt{64 + 36} = 10$`), S(R`$r = 5$, $r^2 = 25$`)])] },
      { topic: "am-tident", q: [R`Datryswch ar gyfer $0° \le x \le 360°$. Rhowch eich atebion i $1$ l.d.`, R`Solve for $0° \le x \le 360°$. Give your answers to $1$ d.p.`], p: [
        N("(a)", 3, R`$\tan x = 1.8$`, R`$\tan x = 1.8$`, [A("$x$ / °", t1, 0.06), A("$x$ / °", t1 + 180, 0.06)], [S(R`$x = ${t1.toFixed(1)}°$`), S(R`$+ 180°$`), S(R`$${(t1 + 180).toFixed(1)}°$`)]),
        N("(b)", 3, R`$\sin x = 2\cos x$`, R`$\sin x = 2\cos x$`, [A("$x$ / °", t2, 0.06), A("$x$ / °", t2 + 180, 0.06)], [S(R`$\tan x = 2$`), S(R`$x = ${t2.toFixed(1)}°$`), S(R`$${(t2 + 180).toFixed(1)}°$`)])] },
      { topic: "am-triangles", q: [R`Yn y triongl $ABC$, $a = 8$ cm, $b = 11$ cm ac $A = 40°$.`, R`In triangle $ABC$, $a = 8$ cm, $b = 11$ cm and $A = 40°$.`], p: [
        N("(a)", 4, R`Darganfyddwch ddau werth posibl ongl $B$, i $1$ l.d.`, R`Find the two possible values of angle $B$, to $1$ d.p.`, [A("$B$ / °", B1, 0.06), A("$B$ / °", 180 - B1, 0.06)], [S(R`$\sin B = \dfrac{11\sin40°}{8}$`), S(R`$= ${sB.toFixed(4)}$`), S(R`$B = ${B1.toFixed(1)}°$`), W(R`neu $${(180 - B1).toFixed(1)}°$`, R`Or $${(180 - B1).toFixed(1)}°$`)]),
        N("(b)", 3, R`Ar gyfer yr achos lle mae $B$ yn aflem, darganfyddwch hyd $c$ i $3$ ff.y.`, R`For the case where $B$ is obtuse, find the length $c$ to $3$ s.f.`, [A("$c$ / cm", c2, 0.01)], [S(R`$C = 180° - 40° - ${(180 - B1).toFixed(1)}° = ${C2.toFixed(1)}°$`), S(R`$c = \dfrac{8\sin${C2.toFixed(1)}°}{\sin40°}$`), S(R`$= ${c2.toFixed(2)}$ cm`)])] },
      { topic: "am-triangles", q: [R`Mae gan driongl ochrau $6$ cm, $9$ cm ac $11$ cm.`, R`A triangle has sides $6$ cm, $9$ cm and $11$ cm.`], p: [
        N("(a)", 4, R`Darganfyddwch yr ongl fwyaf i $1$ l.d.`, R`Find the largest angle to $1$ d.p.`, [A("ongl|angle / °", big, 0.06)], [W(R`Gyferbyn â'r ochr $11$ cm`, R`Opposite the $11$ cm side`), S(R`$\cos\theta = \dfrac{36 + 81 - 121}{2(6)(9)}$`), S(R`$= -\tfrac{4}{108}$`), S(R`$\theta = ${big.toFixed(1)}°$`)]),
        N("(b)", 2, R`Darganfyddwch arwynebedd y triongl i $3$ ff.y.`, R`Find the area of the triangle to $3$ s.f.`, [A("arwynebedd|area / cm²", area, 0.05)], [S(R`$\tfrac12 \times 6 \times 9 \times \sin${big.toFixed(1)}°$`), S(R`$= ${area.toFixed(1)}$ cm²`)]),
        N("(c)", 2, R`Darganfyddwch yr ongl leiaf i $1$ l.d.`, R`Find the smallest angle to $1$ d.p.`, [A("ongl|angle / °", small, 0.06)], [S(R`$\cos\phi = \dfrac{81 + 121 - 36}{2(9)(11)}$`), S(R`$\phi = ${small.toFixed(1)}°$`)])] }
    ]
  });
})();
