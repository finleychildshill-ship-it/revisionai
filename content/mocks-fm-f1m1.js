// Mock exam 1, AS Further Maths Unit 1 (Further Pure Mathematics A). Same format as mocks-physics.js (see its notes).
// Original questions in WJEC style, not WJEC papers. 70 marks, 1 h 30 min. Mixed and uneven: complex numbers twice
// (algebra and loci), no proof about matrices this time. No grade boundaries.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "f1-m1", subj: "fmaths", unit: "f1", as: true, mins: 90, kit: ["pen", "paper", "calc", "formula"], total: 70,
    t: ["Arholiad ffug 1: UG Uned 1, Mathemateg Bur Bellach A", "Mock exam 1: AS Unit 1, Further Pure Mathematics A"],
    qs: [
      // ===== Q1 (8) Roots of a cubic =====
      { topic: "fm-roots", q: [R`Gwreiddiau'r hafaliad $x^3 - 2x^2 + 5x - 3 = 0$ yw $\alpha$, $\beta$ a $\gamma$.`, R`The roots of the equation $x^3 - 2x^2 + 5x - 3 = 0$ are $\alpha$, $\beta$ and $\gamma$.`],
        p: [
          { l: "(a)", ty: "text", m: 1, q: [R`Ysgrifennwch werthoedd $\alpha + \beta + \gamma$, $\alpha\beta + \beta\gamma + \gamma\alpha$ ac $\alpha\beta\gamma$.`, R`Write down the values of $\alpha + \beta + \gamma$, $\alpha\beta + \beta\gamma + \gamma\alpha$ and $\alpha\beta\gamma$.`],
            ms: [same(R`$2$, $5$, $3$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Darganfyddwch werth $\alpha^2 + \beta^2 + \gamma^2$, ac esboniwch pam mae hyn yn dangos nad yw pob gwreiddyn yn real.`, R`Find the value of $\alpha^2 + \beta^2 + \gamma^2$, and explain why this shows that not all the roots are real.`],
            ms: [same(R`$(\alpha + \beta + \gamma)^2 - 2(\alpha\beta + \beta\gamma + \gamma\alpha) = 4 - 10 = -6$`, 1), [R`Byddai swm sgwariau rhifau real yn $\geqslant 0$, felly nid yw pob gwreiddyn yn real`, R`The sum of the squares of real numbers would be $\geqslant 0$, so not all the roots are real`, 1]] },
          { l: "(c)", ty: "text", m: 3, q: [R`Darganfyddwch hafaliad ciwbig â chyfernodau cyfanrif sydd â'r gwreiddiau $2\alpha$, $2\beta$ a $2\gamma$.`, R`Find a cubic equation with integer coefficients whose roots are $2\alpha$, $2\beta$ and $2\gamma$.`],
            ms: [same(R`$x = \dfrac{y}{2}$`, 1), same(R`$\dfrac{y^3}{8} - \dfrac{2y^2}{4} + \dfrac{5y}{2} - 3 = 0$`, 1), same(R`$y^3 - 4y^2 + 20y - 24 = 0$`, 1)] },
          { l: "(d)", ty: "num", m: 2, q: [R`Darganfyddwch werth $\dfrac{1}{\alpha} + \dfrac{1}{\beta} + \dfrac{1}{\gamma}$.`, R`Find the value of $\dfrac{1}{\alpha} + \dfrac{1}{\beta} + \dfrac{1}{\gamma}$.`], a: [["gwerth|value", 1.6667, 0.0005, ""]],
            ms: [same(R`$\dfrac{\alpha\beta + \beta\gamma + \gamma\alpha}{\alpha\beta\gamma}$`, 1), same(R`$= \dfrac53$`, 1)] }] },

      // ===== Q2 (9) Complex number arithmetic =====
      { topic: "fm-complex", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Ysgrifennwch $\dfrac{5 + i}{2 - 3i}$ yn y ffurf $a + bi$.`, R`Write $\dfrac{5 + i}{2 - 3i}$ in the form $a + bi$.`],
            ms: [same(R`$\dfrac{(5 + i)(2 + 3i)}{(2 - 3i)(2 + 3i)}$`, 1), same(R`$= \dfrac{10 + 15i + 2i - 3}{13}$`, 1), same(R`$= \dfrac{7}{13} + \dfrac{17}{13}i$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Darganfyddwch fodwlws ac arg $w = -1 + \sqrt3\,i$.`, R`Find the modulus and argument of $w = -1 + \sqrt3\,i$.`],
            ms: [same(R`$|w| = 2$`, 1), same(R`$\arg w = \dfrac{2\pi}{3}$`, 1)] },
          { l: "(c)", ty: "text", m: 4, q: [R`Drwy ysgrifennu $z = a + bi$, lle mae $a$ a $b$ yn real, darganfyddwch ddau ail isradd $-5 + 12i$.`, R`By writing $z = a + bi$, where $a$ and $b$ are real, find the two square roots of $-5 + 12i$.`],
            ms: [same(R`$a^2 - b^2 = -5$, $2ab = 12$`, 1), same(R`$a^2 - \dfrac{36}{a^2} = -5 \Rightarrow a^4 + 5a^2 - 36 = 0$`, 1), same(R`$a^2 = 4$, $a = \pm 2$, $b = \pm 3$`, 1), same(R`$z = \pm(2 + 3i)$`, 1)] }] },

      // ===== Q3 (8) Series =====
      { topic: "fm-series", q: [R`Mae'r cwestiwn hwn yn ymwneud â chyfresi.`, R`This question is about series.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Defnyddiwch ganlyniadau safonol i ddangos bod $\displaystyle\sum_{r=1}^{n} r(r + 3) = \frac{n(n + 1)(n + 5)}{3}$.`, R`Use standard results to show that $\displaystyle\sum_{r=1}^{n} r(r + 3) = \frac{n(n + 1)(n + 5)}{3}$.`],
            ms: [same(R`$\sum r^2 + 3\sum r$`, 1), same(R`$= \dfrac{n(n + 1)(2n + 1)}{6} + \dfrac{3n(n + 1)}{2}$`, 1), same(R`$= \dfrac{n(n + 1)\left[(2n + 1) + 9\right]}{6}$`, 1), same(R`$= \dfrac{n(n + 1)(2n + 10)}{6} = \dfrac{n(n + 1)(n + 5)}{3}$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch werth $\displaystyle\sum_{r=11}^{20} r(r + 3)$.`, R`Find the value of $\displaystyle\sum_{r=11}^{20} r(r + 3)$.`], a: [["swm|sum", 2950, 0.001, ""]],
            ms: [same(R`$\dfrac{20 \times 21 \times 25}{3} - \dfrac{10 \times 11 \times 15}{3} = 3500 - 550$`, 1), same(R`$= 2950$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Defnyddiwch ddull gwahaniaethau i ddarganfod $\displaystyle\sum_{r=1}^{n} \frac{1}{r(r + 1)}$ yn nhermau $n$.`, R`Use the method of differences to find $\displaystyle\sum_{r=1}^{n} \frac{1}{r(r + 1)}$ in terms of $n$.`],
            ms: [same(R`$\dfrac{1}{r(r + 1)} = \dfrac1r - \dfrac{1}{r + 1}$`, 1), same(R`$\left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \ldots = 1 - \dfrac{1}{n + 1} = \dfrac{n}{n + 1}$`, 1)] }] },

      // ===== Q4 (7) Proof by induction =====
      { topic: "fm-induction", q: [R`Mae'r cwestiwn hwn yn ymwneud â phrawf drwy anwythiad.`, R`This question is about proof by induction.`],
        p: [{ l: "", ty: "text", m: 7, q: [R`Profwch drwy anwythiad fod $7^n - 3^n$ yn rhanadwy â $4$ ar gyfer pob cyfanrif positif $n$.`, R`Prove by induction that $7^n - 3^n$ is divisible by $4$ for all positive integers $n$.`],
          ms: [[R`$n = 1$: $7 - 3 = 4$, sy'n rhanadwy â $4$`, R`$n = 1$: $7 - 3 = 4$, which is divisible by $4$`, 1], [R`Tybio ei fod yn wir ar gyfer $n = k$: $7^k - 3^k = 4m$ ar gyfer rhyw gyfanrif $m$`, R`Assume true for $n = k$: $7^k - 3^k = 4m$ for some integer $m$`, 1], same(R`$7^{k+1} - 3^{k+1} = 7 \times 7^k - 3 \times 3^k$`, 1), same(R`$= 7(4m + 3^k) - 3 \times 3^k$`, 1), same(R`$= 28m + 4 \times 3^k = 4(7m + 3^k)$`, 1), [R`sy'n rhanadwy â $4$, felly mae'n wir ar gyfer $n = k + 1$`, R`which is divisible by $4$, so it is true for $n = k + 1$`, 1], [R`Mae'n wir ar gyfer $n = 1$, ac os yw'n wir ar gyfer $n = k$ mae'n wir ar gyfer $n = k + 1$; felly, drwy anwythiad, mae'n wir ar gyfer pob cyfanrif positif $n$`, R`It is true for $n = 1$, and if it is true for $n = k$ it is true for $n = k + 1$; so, by induction, it is true for all positive integers $n$`, 1]] }] },

      // ===== Q5 (10) Lines in three dimensions =====
      { topic: "fm-lines", q: [R`Mae gan y llinellau $L_1$ a $L_2$ yr hafaliadau fector $$\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix} + \lambda\begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}, \qquad \mathbf{r} = \begin{pmatrix} 5 \\ 5 \\ 0 \end{pmatrix} + \mu\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}.$$`, R`The lines $L_1$ and $L_2$ have vector equations $$\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix} + \lambda\begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}, \qquad \mathbf{r} = \begin{pmatrix} 5 \\ 5 \\ 0 \end{pmatrix} + \mu\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}.$$`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Dangoswch fod $L_1$ a $L_2$ yn croestorri, a darganfyddwch gyfesurynnau'r pwynt croestorri $P$.`, R`Show that $L_1$ and $L_2$ intersect, and find the coordinates of the point of intersection $P$.`],
            ms: [same(R`$1 + 2\lambda = 5 + \mu$, $2 - \lambda = 5 + 2\mu$`, 1), same(R`$\lambda = 1$, $\mu = -2$`, 1), [R`Gwirio'r trydydd hafaliad: $-1 + 3(1) = 2$ a $0 - (-2) = 2$`, R`Check the third equation: $-1 + 3(1) = 2$ and $0 - (-2) = 2$`, 1], [R`Mae'r tri hafaliad yn gyson, felly mae'r llinellau'n croestorri`, R`All three equations are consistent, so the lines intersect`, 1], same(R`$P = (3, 1, 2)$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch yr ongl lem rhwng $L_1$ a $L_2$.`, R`Find the acute angle between $L_1$ and $L_2$.`], a: [["ongl|angle", 70.9, 0.1, "°"]],
            ms: [same(R`$\mathbf{d}_1 \cdot \mathbf{d}_2 = 2 - 2 - 3 = -3$`, 1), same(R`$\cos\theta = \dfrac{3}{\sqrt{14}\sqrt6}$`, 1), same(R`$\theta = 70.9^\circ$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Darganfyddwch hafaliad fector y llinell drwy $P$ sy'n berpendicwlar i $L_1$ ac i $L_2$.`, R`Find a vector equation of the line through $P$ that is perpendicular to both $L_1$ and $L_2$.`],
            ms: [[R`Cyfeiriad $\mathbf{d}$ gyda $\mathbf{d} \cdot \mathbf{d}_1 = 0$ a $\mathbf{d} \cdot \mathbf{d}_2 = 0$ (neu $\mathbf{d}_1 \times \mathbf{d}_2$): $\begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix}$`, R`A direction $\mathbf{d}$ with $\mathbf{d} \cdot \mathbf{d}_1 = 0$ and $\mathbf{d} \cdot \mathbf{d}_2 = 0$ (or $\mathbf{d}_1 \times \mathbf{d}_2$): $\begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix}$`, 1], same(R`$\mathbf{r} = \begin{pmatrix} 3 \\ 1 \\ 2 \end{pmatrix} + t\begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix}$`, 1)] }] },

      // ===== Q6 (8) Matrices and determinants =====
      { topic: "fm-matrix", q: [R`Mae'r cwestiwn hwn yn ymwneud â matricsau.`, R`This question is about matrices.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Mae $\mathbf{A} = \begin{pmatrix} 2 & 1 \\ -1 & 3 \end{pmatrix}$. Darganfyddwch $\mathbf{A}^{-1}$.`, R`$\mathbf{A} = \begin{pmatrix} 2 & 1 \\ -1 & 3 \end{pmatrix}$. Find $\mathbf{A}^{-1}$.`],
            ms: [same(R`$\det\mathbf{A} = 6 + 1 = 7$`, 1), same(R`$\mathbf{A}^{-1} = \dfrac17\begin{pmatrix} 3 & -1 \\ 1 & 2 \end{pmatrix}$`, 2)] },
          { l: "(b)", ty: "text", m: 5, q: [R`Mae $\mathbf{M} = \begin{pmatrix} 1 & 2 & k \\ 0 & k & 1 \\ 3 & 1 & 2 \end{pmatrix}$. Darganfyddwch werthoedd $k$ lle mae $\mathbf{M}$ yn unigol.`, R`$\mathbf{M} = \begin{pmatrix} 1 & 2 & k \\ 0 & k & 1 \\ 3 & 1 & 2 \end{pmatrix}$. Find the values of $k$ for which $\mathbf{M}$ is singular.`],
            ms: [same(R`$\det\mathbf{M} = 1(2k - 1) - 2(0 - 3) + k(0 - 3k)$`, 2), same(R`$= -3k^2 + 2k + 5$`, 1), same(R`$3k^2 - 2k - 5 = 0$, $(3k - 5)(k + 1) = 0$`, 1), same(R`$k = \tfrac53$, $k = -1$`, 1)] }] },

      // ===== Q7 (10) Transformations =====
      { topic: "fm-transform", q: [R`Mae'r cwestiwn hwn yn ymwneud â thrawsffurfiadau yn y plân.`, R`This question is about transformations in the plane.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Ysgrifennwch y matrics $2 \times 2$ sy'n cynrychioli adlewyrchiad yn y llinell $y = x$ wedi'i ddilyn gan helaethiad â ffactor graddfa $3$, canol y tarddbwynt.`, R`Write down the $2 \times 2$ matrix that represents a reflection in the line $y = x$ followed by an enlargement with scale factor $3$, centre the origin.`],
            ms: [same(R`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, 1), same(R`$\begin{pmatrix} 3 & 0 \\ 0 & 3 \end{pmatrix}$`, 1), same(R`$\begin{pmatrix} 0 & 3 \\ 3 & 0 \end{pmatrix}$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Mae'r trawsffurfiad $T$ yn gylchdro drwy $90^\circ$ yn wrthglocwedd o gwmpas y tarddbwynt wedi'i ddilyn gan drawsfudiad $\begin{pmatrix} 2 \\ -1 \end{pmatrix}$. Ysgrifennwch y matrics $3 \times 3$ sy'n cynrychioli $T$.`, R`The transformation $T$ is a rotation through $90^\circ$ anticlockwise about the origin followed by a translation $\begin{pmatrix} 2 \\ -1 \end{pmatrix}$. Write down the $3 \times 3$ matrix that represents $T$.`],
            ms: [[R`Cylchdro: $\begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$`, R`Rotation: $\begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$`, 1], [R`Trawsfudiad wedi'i luosi ar y chwith`, R`Translation multiplied on the left`, 1], same(R`$\begin{pmatrix} 0 & -1 & 2 \\ 1 & 0 & -1 \\ 0 & 0 & 1 \end{pmatrix}$`, 1)] },
          { l: "(c)", ty: "text", m: 4, q: [R`Darganfyddwch gyfesurynnau pwynt sefydlog $T$.`, R`Find the coordinates of the invariant point of $T$.`],
            ms: [same(R`$-y + 2 = x$, $x - 1 = y$`, 2), same(R`$x = -(x - 1) + 2 \Rightarrow x = 1.5$`, 1), same(R`$(1.5, 0.5)$`, 1)] }] },

      // ===== Q8 (10) Loci in the Argand diagram =====
      { topic: "fm-argand", q: [R`Mae'r rhif cymhlyg $z = x + iy$ yn cael ei gynrychioli gan y pwynt $P(x, y)$ mewn diagram Argand.`, R`The complex number $z = x + iy$ is represented by the point $P(x, y)$ in an Argand diagram.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Mae $|z - 3i| = |z + 1|$. Darganfyddwch hafaliad Cartesaidd locws $P$, a disgrifiwch y locws yn geometrig.`, R`$|z - 3i| = |z + 1|$. Find a Cartesian equation of the locus of $P$, and describe the locus geometrically.`],
            ms: [same(R`$x^2 + (y - 3)^2 = (x + 1)^2 + y^2$`, 1), same(R`$-6y + 9 = 2x + 1$`, 1), same(R`$x + 3y = 4$`, 1), [R`Hanerydd perpendicwlar y llinell sy'n uno $(0, 3)$ a $(-1, 0)$`, R`The perpendicular bisector of the line joining $(0, 3)$ and $(-1, 0)$`, 1]] },
          { l: "(b)", ty: "text", m: 4, q: [R`Mae $|z - 2| = 2|z + 1|$. Dangoswch fod locws $P$ yn gylch, a darganfyddwch ei ganol a'i radiws.`, R`$|z - 2| = 2|z + 1|$. Show that the locus of $P$ is a circle, and find its centre and radius.`],
            ms: [same(R`$(x - 2)^2 + y^2 = 4\left[(x + 1)^2 + y^2\right]$`, 1), same(R`$3x^2 + 12x + 3y^2 = 0$`, 1), same(R`$(x + 2)^2 + y^2 = 4$`, 1), [R`Canol $(-2, 0)$, radiws $2$`, R`Centre $(-2, 0)$, radius $2$`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Disgrifiwch y locws $\arg(z - 1) = \dfrac{\pi}{4}$.`, R`Describe the locus $\arg(z - 1) = \dfrac{\pi}{4}$.`],
            ms: [[R`Hanner llinell yn dechrau yn $(1, 0)$ (heb gynnwys y pwynt hwnnw)`, R`A half-line starting at $(1, 0)$ (not including that point)`, 1], [R`ar ongl $\dfrac{\pi}{4}$ i'r echelin real bositif, h.y. $y = x - 1$ ar gyfer $x > 1$`, R`at an angle of $\dfrac{\pi}{4}$ to the positive real axis, i.e. $y = x - 1$ for $x > 1$`, 1]] }] }
    ]
  });
})();
