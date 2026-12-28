// Level 2 Additional Maths mock: Unit 2 Calculus, paper 2. Original questions in WJEC style, not WJEC papers.
// 40 marks, 50 minutes, calculator allowed. No grade boundaries.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const xs = 2 / Math.sqrt(3), ys = xs ** 3 - 4 * xs + 5;
  (window.MOCKS = window.MOCKS || []).push({
    id: "am2-m2", gcse: true, subj: "addmaths", unit: "am2", mins: 50, kit: ["pen", "paper", "calc"], total: 40,
    t: ["Arholiad ffug 2: Uned 2, Calcwlws", "Mock exam 2: Unit 2, Calculus"],
    qs: [
      { topic: "am-diff", q: [R`Mae $y = 3x^4 - \dfrac{2}{x} + 7$.`, R`$y = 3x^4 - \dfrac{2}{x} + 7$.`], p: [
        N("", 4, R`Darganfyddwch $\dfrac{dy}{dx}$ pan $x = 1$.`, R`Find $\dfrac{dy}{dx}$ when $x = 1$.`, [A("$\\dfrac{dy}{dx}$", 14)], [S(R`$y = 3x^4 - 2x^{-1} + 7$`), S(R`$\dfrac{dy}{dx} = 12x^3 + 2x^{-2}$`, 2), S(R`$12 + 2 = 14$`)])] },
      { topic: "am-tangent", q: [R`Mae gan gromlin yr hafaliad $y = x^2 - 3x + 5$.`, R`A curve has equation $y = x^2 - 3x + 5$.`], p: [
        N("(a)", 4, R`Darganfyddwch hafaliad y tangiad i'r gromlin lle $x = 3$, yn y ffurf $y = mx + c$.`, R`Find the equation of the tangent to the curve where $x = 3$, in the form $y = mx + c$.`, [A("$m$", 3), A("$c$", -4)], [S(R`$y = 9 - 9 + 5 = 5$`), S(R`$\dfrac{dy}{dx} = 2x - 3 = 3$`), S(R`$y - 5 = 3(x - 3)$`), S(R`$y = 3x - 4$`)]),
        N("(b)", 2, R`Ble mae'r tangiad yn croesi'r echelin $x$? Rhowch $x$ i $3$ ff.y.`, R`Where does the tangent cross the $x$-axis? Give $x$ to $3$ s.f.`, [A("$x$", 4 / 3, 0.005)], [S(R`$0 = 3x - 4$`), S(R`$x = \tfrac43 \approx 1.33$`)])] },
      { topic: "am-stat", q: [R`Mae gan gromlin yr hafaliad $y = 2x^3 + 3x^2 - 12x + 1$.`, R`A curve has equation $y = 2x^3 + 3x^2 - 12x + 1$.`], p: [
        N("(a)", 3, R`Darganfyddwch werthoedd $x$ y pwyntiau arhosol.`, R`Find the $x$ values of the stationary points.`, [A("$x$", 1), A("$x$", -2)], [S(R`$6x^2 + 6x - 12 = 0$`), S(R`$6(x + 2)(x - 1) = 0$`), S(R`$x = 1$, $x = -2$`)]),
        N("(b)", 2, R`Darganfyddwch werthoedd $y$ y pwyntiau arhosol.`, R`Find the $y$ values of the stationary points.`, [A("$y$", -6), A("$y$", 21)], [S(R`$x = 1$: $y = -6$`), S(R`$x = -2$: $y = 21$`)]),
        T("(c)", 3, R`Defnyddiwch yr ail ddeilliad i ddangos pa un sy'n uchafbwynt a pha un sy'n lleiafbwynt.`, R`Use the second derivative to show which is a maximum and which is a minimum.`, [S(R`$\dfrac{d^2y}{dx^2} = 12x + 6$`), W(R`$x = 1$: $18 > 0$, lleiafbwynt $(1, -6)$`, R`$x = 1$: $18 > 0$, minimum $(1, -6)$`), W(R`$x = -2$: $-18 < 0$, uchafbwynt $(-2, 21)$`, R`$x = -2$: $-18 < 0$, maximum $(-2, 21)$`)])] },
      { topic: "am-stat", q: [R`Mae ffermwr yn defnyddio $60$ m o ffens i wneud tair ochr corlan betryal, gyda wal yn bedwaredd ochr. Lled y gorlan yw $x$ m.`, R`A farmer uses $60$ m of fencing to make three sides of a rectangular pen, with a wall as the fourth side. The pen's width is $x$ m.`], p: [
        T("(a)", 2, R`Dangoswch fod yr arwynebedd yn $A = 60x - 2x^2$.`, R`Show that the area is $A = 60x - 2x^2$.`, [W(R`Hyd yr ochr arall $= 60 - 2x$`, R`Length of the other side $= 60 - 2x$`), S(R`$A = x(60 - 2x) = 60x - 2x^2$`)]),
        N("(b)", 4, R`Darganfyddwch yr arwynebedd mwyaf.`, R`Find the largest area.`, [A("$A$ / m²", 450)], [S(R`$\dfrac{dA}{dx} = 60 - 4x = 0$`), S(R`$x = 15$`), W(R`$\dfrac{d^2A}{dx^2} = -4 < 0$: uchafbwynt`, R`$\dfrac{d^2A}{dx^2} = -4 < 0$: a maximum`), S(R`$A = 15 \times 30 = 450$ m²`)])] },
      { topic: "am-area", q: [R`Mae'r gromlin $y = (x + 2)(x - 3)$ o dan yr echelin $x$ rhwng $x = 0$ ac $x = 3$.`, R`The curve $y = (x + 2)(x - 3)$ is below the $x$-axis between $x = 0$ and $x = 3$.`], p: [
        N("", 5, R`Darganfyddwch yr arwynebedd rhwng y gromlin, yr echelin $x$ a'r llinellau $x = 0$ ac $x = 3$.`, R`Find the area between the curve, the $x$-axis and the lines $x = 0$ and $x = 3$.`, [A("arwynebedd|area", 13.5)], [S(R`$y = x^2 - x - 6$`), S(R`$\left[\tfrac13x^3 - \tfrac12x^2 - 6x\right]_0^3$`), S(R`$9 - 4.5 - 18 = -13.5$`), W(R`Mae'n negatif oherwydd bod y gromlin o dan yr echelin`, R`It is negative because the curve is below the axis`), W(R`Arwynebedd $= 13.5$`, R`Area $= 13.5$`)])] },
      { topic: "am-integ", q: [R`Graddiant cromlin yw $\dfrac{dy}{dx} = 3x^2 - 4$, ac mae'r gromlin yn mynd drwy $(2, 5)$.`, R`A curve's gradient is $\dfrac{dy}{dx} = 3x^2 - 4$, and the curve passes through $(2, 5)$.`], p: [
        N("(a)", 3, R`Darganfyddwch hafaliad y gromlin. Rhowch y cysonyn $c$.`, R`Find the equation of the curve. Give the constant $c$.`, [A("$c$", 5)], [S(R`$y = x^3 - 4x + c$`), S(R`$5 = 8 - 8 + c$`), S(R`$c = 5$`)]),
        N("(b)", 3, R`Darganfyddwch gyfesurynnau'r lleiafbwynt i $3$ ff.y.`, R`Find the coordinates of the minimum point to $3$ s.f.`, [A("$x$", xs, 0.005), A("$y$", ys, 0.005)], [S(R`$3x^2 - 4 = 0 \Rightarrow x = \pm\tfrac{2}{\sqrt3}$`), W(R`$\dfrac{d^2y}{dx^2} = 6x > 0$ ar gyfer $x > 0$: lleiafbwynt yn $x = 1.15$`, R`$\dfrac{d^2y}{dx^2} = 6x > 0$ for $x > 0$: minimum at $x = 1.15$`), S(R`$y = ${ys.toFixed(3)}$`)])] },
      { topic: "am-tangent", q: [R`Mae $y = x^3 - 12x$.`, R`$y = x^3 - 12x$.`], p: [
        T("(a)", 3, R`Darganfyddwch yr amrediad o werthoedd $x$ lle mae $y$ yn lleihau.`, R`Find the range of values of $x$ for which $y$ is decreasing.`, [S(R`$\dfrac{dy}{dx} = 3x^2 - 12$`), S(R`$3x^2 - 12 < 0 \Rightarrow x^2 < 4$`), S(R`$-2 < x < 2$`)]),
        N("(b)", 2, R`Darganfyddwch raddiant y gromlin pan $x = 3$.`, R`Find the gradient of the curve when $x = 3$.`, [A("$\\dfrac{dy}{dx}$", 15)], [S(R`$3(9) - 12$`), S(R`$= 15$`)])] }
    ]
  });
})();
