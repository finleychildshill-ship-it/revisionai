// Level 2 Additional Maths mock: Unit 3 Geometry and Trigonometry, paper 1. Original questions in WJEC style, not WJEC papers.
// 40 marks, 50 minutes, calculator allowed. No grade boundaries.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const D = Math.PI / 180, sin = (x) => Math.sin(x * D), cos = (x) => Math.cos(x * D), asin = (v) => Math.asin(v) / D, acos = (v) => Math.acos(v) / D;
  const c1 = acos(-0.4), BC = Math.sqrt(81 + 49 - 126 * cos(50)), Ar = 0.5 * 9 * 7 * sin(50), B = asin((7 * sin(50)) / BC);
  (window.MOCKS = window.MOCKS || []).push({
    id: "am3-m1", gcse: true, subj: "addmaths", unit: "am3", mins: 50, kit: ["pen", "paper", "calc"], total: 40,
    t: ["Arholiad ffug 1: Uned 3, Geometreg a Thrigonometreg", "Mock exam 1: Unit 3, Geometry and Trigonometry"],
    qs: [
      { topic: "am-lines", q: [R`Mae gan y pwyntiau $A$ a $B$ gyfesurynnau $(1, 2)$ a $(7, 10)$.`, R`The points $A$ and $B$ have coordinates $(1, 2)$ and $(7, 10)$.`], p: [
        N("(a)", 1, R`Darganfyddwch raddiant $AB$. Rhowch eich ateb i $3$ ff.y.`, R`Find the gradient of $AB$. Give your answer to $3$ s.f.`, [A("$m$", 4 / 3, 0.005)], [S(R`$\tfrac{8}{6} = \tfrac43$`)]),
        N("(b)", 2, R`Darganfyddwch hyd $AB$.`, R`Find the length of $AB$.`, [A("$AB$", 10)], [S(R`$\sqrt{6^2 + 8^2}$`), S(R`$= 10$`)]),
        N("(c)", 3, R`Darganfyddwch hafaliad hanerydd perpendicwlar $AB$, yn y ffurf $y = mx + c$.`, R`Find the equation of the perpendicular bisector of $AB$, in the form $y = mx + c$.`, [A("$m$", -0.75), A("$c$", 9)], [W(R`Canolbwynt $(4, 6)$`, R`Midpoint $(4, 6)$`), S(R`$m = -\tfrac34$`), S(R`$y - 6 = -\tfrac34(x - 4) \Rightarrow y = -0.75x + 9$`)])] },
      { topic: "am-circles", q: [R`Mae gan gylch $C_1$ yr hafaliad $(x - 2)^2 + (y + 1)^2 = 25$.`, R`Circle $C_1$ has equation $(x - 2)^2 + (y + 1)^2 = 25$.`], p: [
        N("(a)", 2, R`Nodwch ganol a radiws $C_1$.`, R`State the centre and radius of $C_1$.`, [A("canol $x$|centre $x$", 2), A("canol $y$|centre $y$", -1), A("$r$", 5)], [W(R`Canol $(2, -1)$`, R`Centre $(2, -1)$`), S(R`$r = 5$`)]),
        T("(b)", 1, R`Dangoswch fod $(5, 3)$ ar $C_1$.`, R`Show that $(5, 3)$ lies on $C_1$.`, [S(R`$3^2 + 4^2 = 25$ ✓`)]),
        N("(c)", 2, R`Mae gan gylch $C_2$ ganol $(14, 8)$ a radiws $10$. Darganfyddwch y pellter rhwng canolau $C_1$ a $C_2$.`, R`Circle $C_2$ has centre $(14, 8)$ and radius $10$. Find the distance between the centres of $C_1$ and $C_2$.`, [A("$d$", 15)], [S(R`$\sqrt{12^2 + 9^2}$`), S(R`$= 15$`)]),
        T("(d)", 2, R`Felly disgrifiwch sut mae'r ddau gylch wedi'u lleoli o gymharu â'i gilydd. Rhowch reswm.`, R`Hence describe how the two circles are positioned relative to each other. Give a reason.`, [S(R`$r_1 + r_2 = 5 + 10 = 15 = d$`), W(R`Maen nhw'n cyffwrdd yn allanol`, R`They touch externally`)])] },
      { topic: "am-tgraphs", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r graff $y = \sin x$ ar gyfer $0° \le x \le 360°$.`, R`This question is about the graph $y = \sin x$ for $0° \le x \le 360°$.`], p: [
        N("(a)", 2, R`Ysgrifennwch gyfesurynnau'r pwynt lleiaf.`, R`Write down the coordinates of the minimum point.`, [A("$x$ / °", 270), A("$y$", -1)], [S(R`$x = 270°$`), S(R`$y = -1$`)]),
        N("(b)", 1, R`Mae $\sin 40° \approx 0.643$. Darganfyddwch yr ongl arall yn yr amrediad sydd â $\sin x \approx 0.643$.`, R`$\sin 40° \approx 0.643$. Find the other angle in the range with $\sin x \approx 0.643$.`, [A("$x$ / °", 140)], [S(R`$180° - 40° = 140°$`)]),
        N("(c)", 2, R`Darganfyddwch y ddwy ongl yn yr amrediad sydd â $\sin x \approx -0.643$.`, R`Find the two angles in the range with $\sin x \approx -0.643$.`, [A("$x$ / °", 220), A("$x$ / °", 320)], [S(R`$180° + 40° = 220°$`), S(R`$360° - 40° = 320°$`)])] },
      { topic: "am-tident", q: [R`Datryswch yr hafaliadau ar gyfer yr amrediad sydd wedi'i roi.`, R`Solve the equations for the range given.`], p: [
        N("(a)", 4, R`$5\cos x + 2 = 0$ ar gyfer $0° \le x \le 360°$. Rhowch eich atebion i $1$ l.d.`, R`$5\cos x + 2 = 0$ for $0° \le x \le 360°$. Give your answers to $1$ d.p.`, [A("$x$ / °", c1, 0.06), A("$x$ / °", 360 - c1, 0.06)], [S(R`$\cos x = -0.4$`), S(R`$x = ${c1.toFixed(1)}°$`), S(R`$360° - ${c1.toFixed(1)}°$`), S(R`$= ${(360 - c1).toFixed(1)}°$`)]),
        N("(b)", 4, R`$2\sin^2 x = \sin x$ ar gyfer $0° < x < 360°$.`, R`$2\sin^2 x = \sin x$ for $0° < x < 360°$.`, [A("$x$ / °", 30), A("$x$ / °", 150), A("$x$ / °", 180)], [S(R`$\sin x(2\sin x - 1) = 0$`), S(R`$\sin x = 0$: $x = 180°$`), S(R`$\sin x = \tfrac12$: $x = 30°$`), S(R`$x = 150°$`)])] },
      { topic: "am-tident", q: [R`Mae $\sin\theta = \tfrac{5}{13}$, lle mae $\theta$ yn ongl aflem.`, R`$\sin\theta = \tfrac{5}{13}$, where $\theta$ is an obtuse angle.`], p: [
        N("(a)", 2, R`Darganfyddwch werth union $\cos\theta$, wedi'i ysgrifennu fel degolyn i $3$ ff.y.`, R`Find the exact value of $\cos\theta$, written as a decimal to $3$ s.f.`, [A("$\\cos\\theta$", -12 / 13, 0.0006)], [S(R`$\cos^2\theta = 1 - \tfrac{25}{169} = \tfrac{144}{169}$`), W(R`Aflem, felly negatif: $-\tfrac{12}{13}$`, R`Obtuse, so negative: $-\tfrac{12}{13}$`)]),
        N("(b)", 2, R`Darganfyddwch $\tan\theta$ i $3$ ff.y.`, R`Find $\tan\theta$ to $3$ s.f.`, [A("$\\tan\\theta$", -5 / 12, 0.0006)], [S(R`$\dfrac{\sin\theta}{\cos\theta}$`), S(R`$= -\tfrac{5}{12}$`)]),
        T("(c)", 2, R`Profwch fod $\dfrac{1 - \cos^2\theta}{\sin\theta\cos\theta} \equiv \tan\theta$.`, R`Prove that $\dfrac{1 - \cos^2\theta}{\sin\theta\cos\theta} \equiv \tan\theta$.`, [S(R`$\dfrac{\sin^2\theta}{\sin\theta\cos\theta}$`), S(R`$= \dfrac{\sin\theta}{\cos\theta} = \tan\theta$`)])] },
      { topic: "am-triangles", q: [R`Yn y triongl $ABC$, $AB = 9$ cm, $AC = 7$ cm ac ongl $BAC = 50°$.`, R`In triangle $ABC$, $AB = 9$ cm, $AC = 7$ cm and angle $BAC = 50°$.`], p: [
        N("(a)", 3, R`Darganfyddwch $BC$ i $3$ ff.y.`, R`Find $BC$ to $3$ s.f.`, [A("$BC$ / cm", BC, 0.01)], [S(R`$BC^2 = 9^2 + 7^2 - 2(9)(7)\cos50°$`), S(R`$= ${(BC * BC).toFixed(2)}$`), S(R`$BC = ${BC.toFixed(2)}$ cm`)]),
        N("(b)", 2, R`Darganfyddwch arwynebedd y triongl i $3$ ff.y.`, R`Find the area of the triangle to $3$ s.f.`, [A("arwynebedd|area / cm²", Ar, 0.05)], [S(R`$\tfrac12 \times 9 \times 7 \times \sin50°$`), S(R`$= ${Ar.toFixed(1)}$ cm²`)]),
        N("(c)", 3, R`Darganfyddwch ongl $ABC$ i $1$ l.d.`, R`Find angle $ABC$ to $1$ d.p.`, [A("$B$ / °", B, 0.1)], [S(R`$\dfrac{\sin B}{7} = \dfrac{\sin50°}{BC}$`), S(R`$\sin B = ${((7 * sin(50)) / BC).toFixed(4)}$`), W(R`$B = ${B.toFixed(1)}°$ (llym, gan fod $AC < AB$)`, R`$B = ${B.toFixed(1)}°$ (acute, since $AC < AB$)`)])] }
    ]
  });
})();
