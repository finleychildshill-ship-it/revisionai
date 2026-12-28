// Level 2 Additional Maths mock: Unit 2 Calculus, paper 1. Original questions in WJEC style, not WJEC papers.
// 40 marks, 50 minutes, calculator allowed. No grade boundaries.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "am2-m1", gcse: true, subj: "addmaths", unit: "am2", mins: 50, kit: ["pen", "paper", "calc"], total: 40,
    t: ["Arholiad ffug 1: Uned 2, Calcwlws", "Mock exam 1: Unit 2, Calculus"],
    qs: [
      { topic: "am-tangent", q: [R`Mae gan gromlin yr hafaliad $y = 2x^3 - 5x^2 + 4$.`, R`A curve has equation $y = 2x^3 - 5x^2 + 4$.`], p: [
        N("(a)", 2, R`Darganfyddwch y graddiant pan $x = 2$.`, R`Find the gradient when $x = 2$.`, [A("$\\dfrac{dy}{dx}$", 4)], [S(R`$\dfrac{dy}{dx} = 6x^2 - 10x$`), S(R`$24 - 20 = 4$`)]),
        N("(b)", 3, R`Darganfyddwch hafaliad y tangiad i'r gromlin lle $x = 2$, yn y ffurf $y = mx + c$.`, R`Find the equation of the tangent to the curve where $x = 2$, in the form $y = mx + c$.`, [A("$m$", 4), A("$c$", -8)], [S(R`$y = 16 - 20 + 4 = 0$`), S(R`$y - 0 = 4(x - 2)$`), S(R`$y = 4x - 8$`)])] },
      { topic: "am-stat", q: [R`Mae gan gromlin yr hafaliad $y = x^3 - 6x^2 + 9x + 1$.`, R`A curve has equation $y = x^3 - 6x^2 + 9x + 1$.`], p: [
        N("(a)", 3, R`Darganfyddwch werthoedd $x$ y pwyntiau arhosol.`, R`Find the $x$ values of the stationary points.`, [A("$x$", 1), A("$x$", 3)], [S(R`$\dfrac{dy}{dx} = 3x^2 - 12x + 9$`), S(R`$3(x - 1)(x - 3) = 0$`), S(R`$x = 1$, $x = 3$`)]),
        N("(b)", 2, R`Darganfyddwch werthoedd $y$ y pwyntiau arhosol.`, R`Find the $y$ values of the stationary points.`, [A("$y$", 5), A("$y$", 1)], [S(R`$x = 1$: $y = 5$`), S(R`$x = 3$: $y = 1$`)]),
        T("(c)", 2, R`Penderfynwch natur pob pwynt arhosol.`, R`Determine the nature of each stationary point.`, [S(R`$\dfrac{d^2y}{dx^2} = 6x - 12$`), W(R`$x = 1$: $-6 < 0$, uchafbwynt; $x = 3$: $6 > 0$, lleiafbwynt`, R`$x = 1$: $-6 < 0$, maximum; $x = 3$: $6 > 0$, minimum`)])] },
      { topic: "am-diff", q: [R`Mae $y = \dfrac{4}{x^2} + x$.`, R`$y = \dfrac{4}{x^2} + x$.`], p: [
        N("(a)", 3, R`Darganfyddwch $\dfrac{dy}{dx}$ pan $x = 2$.`, R`Find $\dfrac{dy}{dx}$ when $x = 2$.`, [A("$\\dfrac{dy}{dx}$", 0)], [S(R`$y = 4x^{-2} + x$`), S(R`$\dfrac{dy}{dx} = -8x^{-3} + 1$`), S(R`$-\tfrac88 + 1 = 0$`)]),
        T("(b)", 2, R`Beth mae'r ateb i ran (a) yn ei ddweud am y gromlin pan $x = 2$? Rhowch werth $y$ yno.`, R`What does the answer to part (a) tell you about the curve when $x = 2$? Give the value of $y$ there.`, [W(R`Mae'r graddiant yn sero: pwynt arhosol`, R`The gradient is zero: a stationary point`), S(R`$y = 1 + 2 = 3$`)])] },
      { topic: "am-integ", q: [R`Mae $\dfrac{dy}{dx} = 6x^2 - 2x + 1$, ac mae'r gromlin yn mynd drwy'r pwynt $(1, 4)$.`, R`$\dfrac{dy}{dx} = 6x^2 - 2x + 1$, and the curve passes through the point $(1, 4)$.`], p: [
        N("(a)", 4, R`Darganfyddwch hafaliad y gromlin. Rhowch y cysonyn $c$.`, R`Find the equation of the curve. Give the constant $c$.`, [A("$c$", 2)], [S(R`$y = 2x^3 - x^2 + x + c$`, 2), S(R`$4 = 2 - 1 + 1 + c$`), S(R`$c = 2$`)]),
        N("(b)", 2, R`Darganfyddwch $y$ pan $x = 2$.`, R`Find $y$ when $x = 2$.`, [A("$y$", 16)], [S(R`$16 - 4 + 2 + 2$`), S(R`$= 16$`)])] },
      { topic: "am-area", q: [R`Mae'r gromlin $y = 6x - x^2 - 5$ yn croesi'r echelin $x$ mewn dau bwynt.`, R`The curve $y = 6x - x^2 - 5$ crosses the $x$-axis at two points.`], p: [
        N("(a)", 2, R`Darganfyddwch y gwerthoedd $x$ lle mae'n croesi.`, R`Find the $x$ values where it crosses.`, [A("$x$", 1), A("$x$", 5)], [S(R`$-(x^2 - 6x + 5) = -(x - 1)(x - 5) = 0$`), S(R`$x = 1$, $x = 5$`)]),
        N("(b)", 5, R`Darganfyddwch yr arwynebedd rhwng y gromlin a'r echelin $x$. Rhowch eich ateb i $3$ ff.y.`, R`Find the area between the curve and the $x$-axis. Give your answer to $3$ s.f.`, [A("arwynebedd|area", 32 / 3, 0.05)], [S(R`$\displaystyle\int_1^5 (6x - x^2 - 5)\,dx$`), S(R`$\left[3x^2 - \tfrac13x^3 - 5x\right]_1^5$`), S(R`$\left(75 - \tfrac{125}{3} - 25\right) = \tfrac{25}{3}$`), S(R`$\left(3 - \tfrac13 - 5\right) = -\tfrac73$`), S(R`$\tfrac{25}{3} + \tfrac73 = \tfrac{32}{3} \approx 10.7$`)])] },
      { topic: "am-stat", q: [R`Mae sgwariau o ochr $x$ cm yn cael eu torri o bob cornel darn sgwâr o gerdyn $24$ cm. Mae'r ochrau'n plygu i fyny i wneud blwch agored gyda chyfaint $V = x(24 - 2x)^2$ cm³.`, R`Squares of side $x$ cm are cut from each corner of a $24$ cm square of card. The sides fold up to make an open box with volume $V = x(24 - 2x)^2$ cm³.`], p: [
        N("", 6, R`Darganfyddwch werth $x$ sy'n gwneud y cyfaint yn fwyaf, a'r cyfaint mwyaf.`, R`Find the value of $x$ that makes the volume largest, and the largest volume.`, [A("$x$", 4), A("$V$ / cm³", 1024)], [S(R`$V = 4x^3 - 96x^2 + 576x$`), S(R`$\dfrac{dV}{dx} = 12x^2 - 192x + 576$`), S(R`$12(x - 4)(x - 12) = 0$`), W(R`$x = 12$ yn rhoi $V = 0$, felly $x = 4$`, R`$x = 12$ gives $V = 0$, so $x = 4$`), W(R`$\dfrac{d^2V}{dx^2} = 24x - 192 = -96 < 0$: uchafbwynt`, R`$\dfrac{d^2V}{dx^2} = 24x - 192 = -96 < 0$: a maximum`), S(R`$V = 4 \times 16^2 = 1024$ cm³`)])] },
      { topic: "am-area", q: [R`Cyfrifwch yr integryn pendant.`, R`Work out the definite integral.`], p: [
        N("", 4, R`Cyfrifwch $\displaystyle\int_1^2 \left(\frac{3}{x^2} + 2x\right)dx$.`, R`Work out $\displaystyle\int_1^2 \left(\frac{3}{x^2} + 2x\right)dx$.`, [A("", 4.5)], [S(R`$\left[-\dfrac3x + x^2\right]_1^2$`, 2), S(R`$(-1.5 + 4) - (-3 + 1)$`), S(R`$= 4.5$`)])] }
    ]
  });
})();
