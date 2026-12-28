// Level 2 Additional Maths mock: Unit 1 Algebra, paper 2. Original questions in WJEC style, not WJEC papers.
// 40 marks, 50 minutes, no calculator. No grade boundaries.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "am1-m2", gcse: true, subj: "addmaths", unit: "am1", mins: 50, kit: ["pen", "paper", "nocalc"], total: 40,
    t: ["Arholiad ffug 2: Uned 1, Algebra", "Mock exam 2: Unit 1, Algebra"],
    qs: [
      { topic: "am-surds", q: [R`Peidiwch â defnyddio cyfrifiannell.`, R`Do not use a calculator.`], p: [
        N("(a)", 2, R`Ehangwch a symleiddiwch $(2\sqrt3 + 1)(\sqrt3 - 2)$ i'r ffurf $p + q\sqrt3$.`, R`Expand and simplify $(2\sqrt3 + 1)(\sqrt3 - 2)$ to the form $p + q\sqrt3$.`, [A("$p$", 4), A("$q$", -3)], [S(R`$6 - 4\sqrt3 + \sqrt3 - 2$`), S(R`$= 4 - 3\sqrt3$`)]),
        N("(b)", 2, R`Mae gan betryal arwynebedd $12$ cm² a lled $\sqrt3$ cm. Ysgrifennwch ei hyd yn y ffurf $a\sqrt3$. Rhowch $a$.`, R`A rectangle has area $12$ cm² and width $\sqrt3$ cm. Write its length in the form $a\sqrt3$. Give $a$.`, [A("$a$", 4)], [S(R`$\dfrac{12}{\sqrt3} = \dfrac{12\sqrt3}{3}$`), S(R`$= 4\sqrt3$`)]),
        N("(c)", 1, R`Ysgrifennwch berimedr y petryal yn y ffurf $b\sqrt3$. Rhowch $b$.`, R`Write the rectangle's perimeter in the form $b\sqrt3$. Give $b$.`, [A("$b$", 10)], [S(R`$2(4\sqrt3 + \sqrt3) = 10\sqrt3$`)])] },
      { topic: "am-indices", q: [R`Mae'r cwestiwn hwn yn ymwneud ag indecsau.`, R`This question is about indices.`], p: [
        N("(a)", 2, R`Cyfrifwch $\left(\dfrac{27}{8}\right)^{-2/3}$. Rhowch eich ateb fel ffracsiwn, wedi'i ysgrifennu fel degolyn i $3$ ll.d.`, R`Work out $\left(\dfrac{27}{8}\right)^{-2/3}$. Give your answer as a fraction, written as a decimal to $3$ d.p.`, [A("", 4 / 9, 0.0006)], [S(R`$\left(\dfrac{8}{27}\right)^{2/3} = \left(\dfrac23\right)^2$`), S(R`$= \dfrac49 \approx 0.444$`)]),
        N("(b)", 3, R`Datryswch $9 \times 3^{2x} = 27^{x}$.`, R`Solve $9 \times 3^{2x} = 27^{x}$.`, [A("$x$", 2)], [S(R`$3^2 \times 3^{2x} = 3^{2x + 2}$`), S(R`$3^{2x + 2} = 3^{3x}$`), S(R`$x = 2$`)])] },
      { topic: "am-proof", q: [R`Mae'r cwestiwn hwn yn ymwneud ag unfathiannau.`, R`This question is about identities.`], p: [
        T("(a)", 2, R`Dangoswch fod $(x - 3)^2 + 2(x + 1) \equiv x^2 - 4x + 11$.`, R`Show that $(x - 3)^2 + 2(x + 1) \equiv x^2 - 4x + 11$.`, [S(R`$x^2 - 6x + 9 + 2x + 2$`), S(R`$= x^2 - 4x + 11$`)]),
        T("(b)", 3, R`Felly profwch fod $(x - 3)^2 + 2(x + 1) > 0$ ar gyfer pob gwerth real $x$.`, R`Hence prove that $(x - 3)^2 + 2(x + 1) > 0$ for all real values of $x$.`, [S(R`$x^2 - 4x + 11 = (x - 2)^2 + 7$`), W(R`$(x - 2)^2 \ge 0$ ar gyfer pob $x$`, R`$(x - 2)^2 \ge 0$ for all $x$`), W(R`Felly $\ge 7 > 0$`, R`So $\ge 7 > 0$`)])] },
      { topic: "am-quad", q: [R`Datryswch yn algebraidd.`, R`Solve algebraically.`], p: [
        N("(a)", 4, R`Datryswch $x^4 - 10x^2 + 9 = 0$. Rhowch yr atebion positif.`, R`Solve $x^4 - 10x^2 + 9 = 0$. Give the positive answers.`, [A("$x$", 1), A("$x$", 3)], [S(R`$y = x^2$: $y^2 - 10y + 9 = 0$`), S(R`$(y - 1)(y - 9) = 0$`), W(R`$x^2 = 1$ neu $9$`, R`$x^2 = 1$ or $9$`), W(R`$x = 1, 3$ (a $-1, -3$)`, R`$x = 1, 3$ (and $-1, -3$)`)]),
        N("(b)", 2, R`Mae petryal yn $(x + 2)$ cm wrth $(x - 1)$ cm, gydag arwynebedd $28$ cm². Darganfyddwch $x$.`, R`A rectangle is $(x + 2)$ cm by $(x - 1)$ cm, with area $28$ cm². Find $x$.`, [A("$x$", 5)], [S(R`$x^2 + x - 30 = 0 \Rightarrow (x + 6)(x - 5) = 0$`), W(R`$x = 5$ (rhaid i'r ochrau fod yn bositif)`, R`$x = 5$ (the sides must be positive)`)])] },
      { topic: "am-qgraph", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r gwahanolyn.`, R`This question is about the discriminant.`], p: [
        T("(a)", 3, R`Does gan $x^2 + kx + 9 = 0$ ddim gwreiddiau real. Darganfyddwch yr amrediad o werthoedd $k$.`, R`$x^2 + kx + 9 = 0$ has no real roots. Find the range of values of $k$.`, [S(R`$k^2 - 36 < 0$`), S(R`$k^2 < 36$`), S(R`$-6 < k < 6$`)]),
        N("(b)", 3, R`Mae gan $2x^2 - 8x + p = 0$ wreiddiau hafal. Darganfyddwch $p$.`, R`$2x^2 - 8x + p = 0$ has equal roots. Find $p$.`, [A("$p$", 8)], [S(R`$64 - 8p = 0$`, 2), S(R`$p = 8$`)])] },
      { topic: "am-simul", q: [R`Mae'r llinell $y = x + 1$ a'r gromlin $y = x^2 - 2x + 3$ yn croestorri.`, R`The line $y = x + 1$ and the curve $y = x^2 - 2x + 3$ intersect.`], p: [
        N("(a)", 5, R`Darganfyddwch gyfesurynnau'r ddau bwynt croestorri. Rhowch y ddau werth $x$ a'r ddau werth $y$.`, R`Find the coordinates of both points of intersection. Give both $x$ values and both $y$ values.`, [A("$x$", 1), A("$x$", 2), A("$y$", 2), A("$y$", 3)], [S(R`$x^2 - 2x + 3 = x + 1$`), S(R`$x^2 - 3x + 2 = 0$`), S(R`$(x - 1)(x - 2) = 0$`), S(R`$(1, 2)$`), S(R`$(2, 3)$`)]),
        N("(b)", 3, R`Mae'r llinell $y = 2x + c$ yn dangiad i'r gromlin. Darganfyddwch $c$.`, R`The line $y = 2x + c$ is a tangent to the curve. Find $c$.`, [A("$c$", -1)], [S(R`$x^2 - 4x + (3 - c) = 0$`), S(R`$16 - 4(3 - c) = 0$`), S(R`$c = -1$`)])] },
      { topic: "am-seq", q: [R`Mewn dilyniant geometrig, yr $2$il derm yw $6$ a'r $5$ed term yw $162$.`, R`In a geometric sequence, the $2$nd term is $6$ and the $5$th term is $162$.`], p: [
        N("(a)", 3, R`Darganfyddwch y gymhareb gyffredin $r$ a'r term cyntaf $a$.`, R`Find the common ratio $r$ and the first term $a$.`, [A("$r$", 3), A("$a$", 2)], [S(R`$\dfrac{ar^4}{ar} = r^3 = 27$`), S(R`$r = 3$`), S(R`$a = 2$`)]),
        N("(b)", 2, R`Darganfyddwch y gwerth lleiaf $n$ fel bod $S_n > 1000$.`, R`Find the least value of $n$ for which $S_n > 1000$.`, [A("$n$", 7)], [S(R`$S_n = \dfrac{2(3^n - 1)}{2} = 3^n - 1$`), S(R`$3^6 - 1 = 728$, $3^7 - 1 = 2186$: $n = 7$`)])] }
    ]
  });
})();
