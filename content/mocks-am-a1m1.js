// Level 2 Additional Maths mock: Unit 1 Algebra, paper 1. Original questions in WJEC style, not WJEC papers.
// 40 marks, 50 minutes, no calculator. No grade boundaries.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "am1-m1", gcse: true, subj: "addmaths", unit: "am1", mins: 50, kit: ["pen", "paper", "nocalc"], total: 40,
    t: ["Arholiad ffug 1: Uned 1, Algebra", "Mock exam 1: Unit 1, Algebra"],
    qs: [
      { topic: "am-surds", q: [R`Rhowch eich atebion yn y ffurf symlaf. Peidiwch â defnyddio cyfrifiannell.`, R`Give your answers in their simplest form. Do not use a calculator.`], p: [
        N("(a)", 2, R`Ysgrifennwch $\sqrt{75} - \sqrt{12}$ yn y ffurf $a\sqrt3$. Rhowch $a$.`, R`Write $\sqrt{75} - \sqrt{12}$ in the form $a\sqrt3$. Give $a$.`, [A("$a$", 3)], [S(R`$\sqrt{75} = 5\sqrt3$, $\sqrt{12} = 2\sqrt3$`), S(R`$5\sqrt3 - 2\sqrt3 = 3\sqrt3$`)]),
        N("(b)", 3, R`Ysgrifennwch $\dfrac{14}{3 - \sqrt2}$ yn y ffurf $p + q\sqrt2$.`, R`Write $\dfrac{14}{3 - \sqrt2}$ in the form $p + q\sqrt2$.`, [A("$p$", 6), A("$q$", 2)], [W(R`Lluosi'r top a'r gwaelod â $3 + \sqrt2$`, R`Multiply top and bottom by $3 + \sqrt2$`), W(R`Enwadur $9 - 2 = 7$`, R`Denominator $9 - 2 = 7$`), S(R`$\dfrac{14(3 + \sqrt2)}{7} = 6 + 2\sqrt2$`)])] },
      { topic: "am-indices", q: [R`Mae'r cwestiwn hwn yn ymwneud ag indecsau.`, R`This question is about indices.`], p: [
        N("(a)", 2, R`Cyfrifwch $32^{3/5}$.`, R`Work out $32^{3/5}$.`, [A("", 8)], [S(R`$\sqrt[5]{32} = 2$`), S(R`$2^3 = 8$`)]),
        N("(b)", 3, R`Datryswch $4^{x + 1} = 8^{x - 1}$.`, R`Solve $4^{x + 1} = 8^{x - 1}$.`, [A("$x$", 5)], [S(R`$2^{2x + 2} = 2^{3x - 3}$`), S(R`$2x + 2 = 3x - 3$`), S(R`$x = 5$`)])] },
      { topic: "am-proof", q: [R`Mae $n$ yn gyfanrif.`, R`$n$ is an integer.`], p: [
        T("", 4, R`Profwch fod $(n + 5)^2 - (n + 1)^2$ bob amser yn lluosrif o $8$.`, R`Prove that $(n + 5)^2 - (n + 1)^2$ is always a multiple of $8$.`, [S(R`$(n^2 + 10n + 25) - (n^2 + 2n + 1)$`), S(R`$= 8n + 24$`), S(R`$= 8(n + 3)$`), W(R`Mae $n + 3$ yn gyfanrif, felly mae'n lluosrif o $8$ (casgliad wedi'i nodi)`, R`$n + 3$ is an integer, so it is a multiple of $8$ (conclusion stated)`)])] },
      { topic: "am-quad", q: [R`Mae $f(x) = x^2 - 6x + 14$.`, R`$f(x) = x^2 - 6x + 14$.`], p: [
        N("(a)", 2, R`Ysgrifennwch $f(x)$ yn y ffurf $(x + a)^2 + b$.`, R`Write $f(x)$ in the form $(x + a)^2 + b$.`, [A("$a$", -3), A("$b$", 5)], [S(R`$(x - 3)^2 - 9 + 14$`), S(R`$= (x - 3)^2 + 5$`)]),
        N("(b)", 2, R`Nodwch werth lleiaf $f(x)$ a'r gwerth $x$ lle mae'n digwydd.`, R`State the least value of $f(x)$ and the value of $x$ where it occurs.`, [A("gwerth lleiaf|least value", 5), A("$x$", 3)], [W(R`Lleiaf $5$`, R`Least $5$`), W(R`pan $x = 3$`, R`When $x = 3$`)]),
        N("(c)", 3, R`Datryswch $2x^2 - 7x - 15 = 0$.`, R`Solve $2x^2 - 7x - 15 = 0$.`, [A("$x$", -1.5), A("$x$", 5)], [W(R`$ac = -30$: $-10$ a $3$`, R`$ac = -30$: $-10$ and $3$`), S(R`$(2x + 3)(x - 5) = 0$`), W(R`$x = -\tfrac32$ neu $x = 5$`, R`$x = -\tfrac32$ or $x = 5$`)])] },
      { topic: "am-qgraph", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r gwahanolyn a brasluniau.`, R`This question is about the discriminant and sketches.`], p: [
        N("(a)", 3, R`Mae gan $kx^2 + 6x + k = 0$ wreiddiau hafal, gyda $k > 0$. Darganfyddwch $k$.`, R`$kx^2 + 6x + k = 0$ has equal roots, with $k > 0$. Find $k$.`, [A("$k$", 3)], [S(R`$b^2 - 4ac = 0$`), S(R`$36 - 4k^2 = 0$`), W(R`$k^2 = 9$, $k > 0$ felly $k = 3$`, R`$k^2 = 9$, $k > 0$ so $k = 3$`)]),
        N("(b)", 2, R`Ar gyfer $y = x^2 - 4x - 5$, darganfyddwch gyfesurynnau'r fertig.`, R`For $y = x^2 - 4x - 5$, find the coordinates of the vertex.`, [A("$x$", 2), A("$y$", -9)], [S(R`$(x - 2)^2 - 9$`), W(R`Fertig $(2, -9)$`, R`Vertex $(2, -9)$`)])] },
      { topic: "am-simul", q: [R`Datryswch yr hafaliadau cydamserol $y = 2x - 3$ ac $x^2 + y^2 = 18$.`, R`Solve the simultaneous equations $y = 2x - 3$ and $x^2 + y^2 = 18$.`], p: [
        N("(a)", 4, R`Darganfyddwch y ddau werth $x$.`, R`Find both values of $x$.`, [A("$x$", 3), A("$x$", -0.6)], [S(R`$x^2 + (2x - 3)^2 = 18$`), S(R`$5x^2 - 12x - 9 = 0$`), S(R`$(5x + 3)(x - 3) = 0$`), W(R`$x = 3$ neu $x = -\tfrac35$`, R`$x = 3$ or $x = -\tfrac35$`)]),
        N("(b)", 2, R`Darganfyddwch y gwerthoedd $y$ cyfatebol.`, R`Find the corresponding values of $y$.`, [A("$y$", 3), A("$y$", -4.2)], [S(R`$x = 3 \Rightarrow y = 3$`), S(R`$x = -\tfrac35 \Rightarrow y = -\tfrac{21}{5}$`)])] },
      { topic: "am-seq", q: [R`Mewn dilyniant rhifyddol, y $5$ed term yw $23$ a swm y $10$ term cyntaf yw $245$.`, R`In an arithmetic sequence, the $5$th term is $23$ and the sum of the first $10$ terms is $245$.`], p: [
        N("", 5, R`Darganfyddwch y term cyntaf $a$ a'r gwahaniaeth cyffredin $d$.`, R`Find the first term $a$ and the common difference $d$.`, [A("$a$", 11), A("$d$", 3)], [S(R`$a + 4d = 23$`), S(R`$5(2a + 9d) = 245 \Rightarrow 2a + 9d = 49$`), W(R`Dileu $a$: $46 - 8d + 9d = 49$`, R`Eliminate $a$: $46 - 8d + 9d = 49$`), S(R`$d = 3$`), S(R`$a = 11$`)])] },
      { topic: "am-seq", q: [R`Mae dilyniant geometrig yn dechrau $5, 10, 20, \dots$.`, R`A geometric sequence starts $5, 10, 20, \dots$.`], p: [
        N("", 3, R`Darganfyddwch swm y $6$ term cyntaf.`, R`Find the sum of the first $6$ terms.`, [A("$S_6$", 315)], [S(R`$a = 5$, $r = 2$`), S(R`$S_6 = \dfrac{5(2^6 - 1)}{2 - 1}$`), S(R`$= 5 \times 63 = 315$`)])] }
    ]
  });
})();
