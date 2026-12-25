// Mock exam 2, AS Further Maths Unit 1 (Further Pure Mathematics A). Same format as mocks-physics.js (see its notes).
// Original questions in WJEC style, not WJEC papers. 70 marks, 1 h 30 min. Mixed and uneven: complex numbers three times;
// no method of differences this time. No grade boundaries.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "f1-m2", subj: "fmaths", unit: "f1", as: true, mins: 90, kit: ["pen", "paper", "calc", "formula"], total: 70,
    t: ["Arholiad ffug 2: UG Uned 1, Mathemateg Bur Bellach A", "Mock exam 2: AS Unit 1, Further Pure Mathematics A"],
    qs: [
      // ===== Q1 (9) A cubic with a complex root =====
      { topic: "fm-complex", q: [R`Mae $f(x) = x^3 - 7x^2 + 25x - 39$.`, R`$f(x) = x^3 - 7x^2 + 25x - 39$.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Dangoswch fod $f(2 + 3i) = 0$. Rhaid i chi ddangos eich holl waith cyfrifo.`, R`Show that $f(2 + 3i) = 0$. You must show all your working.`],
            ms: [same(R`$(2 + 3i)^2 = -5 + 12i$`, 1), same(R`$(2 + 3i)^3 = -46 + 9i$`, 1), same(R`$(-46 + 9i) - 7(-5 + 12i) + 25(2 + 3i) - 39 = 0$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Datryswch yr hafaliad $f(x) = 0$.`, R`Solve the equation $f(x) = 0$.`],
            ms: [[R`Mae $2 - 3i$ hefyd yn wreiddyn (cyfernodau real)`, R`$2 - 3i$ is also a root (real coefficients)`, 1], same(R`$(x^2 - 4x + 13)(x - 3)$`, 1), same(R`$x = 2 \pm 3i$, $x = 3$`, 1)] },
          { l: "(c)", ty: "num", m: 3, q: [R`Mae'r tri gwreiddyn yn cael eu plotio ar ddiagram Argand. Darganfyddwch arwynebedd y triongl sydd â'r pwyntiau hyn yn fertigau.`, R`The three roots are plotted on an Argand diagram. Find the area of the triangle with these points as vertices.`],
            a: [["arwynebedd|area", 3, 0.001, ""]], ms: [same(R`$(2, 3)$, $(2, -3)$, $(3, 0)$`, 1), [R`Sylfaen $6$, uchder $1$`, R`Base $6$, height $1$`, 1], [R`Arwynebedd $= 3$`, R`Area $= 3$`, 1]] }] },

      // ===== Q2 (8) Induction with matrices =====
      { topic: "fm-induction", q: [R`Mae $\mathbf{M} = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$.`, R`$\mathbf{M} = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$.`],
        p: [
          { l: "(a)", ty: "text", m: 7, q: [R`Profwch drwy anwythiad fod $\mathbf{M}^n = \begin{pmatrix} 1 & 3^n - 1 \\ 0 & 3^n \end{pmatrix}$ ar gyfer pob cyfanrif positif $n$.`, R`Prove by induction that $\mathbf{M}^n = \begin{pmatrix} 1 & 3^n - 1 \\ 0 & 3^n \end{pmatrix}$ for all positive integers $n$.`],
            ms: [[R`$n = 1$: $\begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$, felly mae'n wir`, R`$n = 1$: $\begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$, so it is true`, 1], [R`Tybio ei fod yn wir ar gyfer $n = k$`, R`Assume true for $n = k$`, 1], same(R`$\mathbf{M}^{k+1} = \begin{pmatrix} 1 & 3^k - 1 \\ 0 & 3^k \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$`, 1), same(R`$= \begin{pmatrix} 1 & 2 + 3(3^k - 1) \\ 0 & 3^{k+1} \end{pmatrix}$`, 1), same(R`$= \begin{pmatrix} 1 & 3^{k+1} - 1 \\ 0 & 3^{k+1} \end{pmatrix}$`, 1), [R`Dyma'r canlyniad ar gyfer $n = k + 1$`, R`This is the result for $n = k + 1$`, 1], [R`Yn wir ar gyfer $n = 1$, ac os yw'n wir ar gyfer $n = k$ mae'n wir ar gyfer $n = k + 1$; felly, drwy anwythiad, mae'n wir ar gyfer pob cyfanrif positif $n$`, R`True for $n = 1$, and if true for $n = k$ it is true for $n = k + 1$; so, by induction, it is true for all positive integers $n$`, 1]] },
          { l: "(b)", ty: "text", m: 1, q: [R`Ysgrifennwch $\mathbf{M}^4$.`, R`Write down $\mathbf{M}^4$.`], ms: [same(R`$\begin{pmatrix} 1 & 80 \\ 0 & 81 \end{pmatrix}$`, 1)] }] },

      // ===== Q3 (8) Series =====
      { topic: "fm-series", q: [R`Mae'r cwestiwn hwn yn ymwneud â $\displaystyle\sum_{r=1}^{n}(r^3 - r)$.`, R`This question is about $\displaystyle\sum_{r=1}^{n}(r^3 - r)$.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Dangoswch fod $\displaystyle\sum_{r=1}^{n}(r^3 - r) = \frac{(n - 1)n(n + 1)(n + 2)}{4}$.`, R`Show that $\displaystyle\sum_{r=1}^{n}(r^3 - r) = \frac{(n - 1)n(n + 1)(n + 2)}{4}$.`],
            ms: [same(R`$\dfrac{n^2(n + 1)^2}{4} - \dfrac{n(n + 1)}{2}$`, 1), same(R`$= \dfrac{n(n + 1)}{4}\left[n(n + 1) - 2\right]$`, 1), same(R`$= \dfrac{n(n + 1)(n^2 + n - 2)}{4}$`, 1), same(R`$= \dfrac{(n - 1)n(n + 1)(n + 2)}{4}$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch werth $\displaystyle\sum_{r=5}^{12}(r^3 - r)$.`, R`Find the value of $\displaystyle\sum_{r=5}^{12}(r^3 - r)$.`], a: [["swm|sum", 5916, 0.001, ""]],
            ms: [same(R`$\dfrac{11 \times 12 \times 13 \times 14}{4} - \dfrac{3 \times 4 \times 5 \times 6}{4} = 6006 - 90$`, 1), same(R`$= 5916$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Esboniwch pam mae $r^3 - r$ yn rhanadwy â $6$ ar gyfer pob cyfanrif $r$.`, R`Explain why $r^3 - r$ is divisible by $6$ for every integer $r$.`],
            ms: [same(R`$r^3 - r = (r - 1)r(r + 1)$`, 1), [R`Lluoswm tri chyfanrif olynol: mae o leiaf un yn eilrif ac un yn lluosrif o $3$`, R`The product of three consecutive integers: at least one is even and one is a multiple of $3$`, 1]] }] },

      // ===== Q4 (9) Invariant lines =====
      { topic: "fm-transform", q: [R`Mae'r trawsffurfiad $T$ yn cael ei gynrychioli gan y matrics $\mathbf{N} = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}$.`, R`The transformation $T$ is represented by the matrix $\mathbf{N} = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}$.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Darganfyddwch y llinellau sefydlog drwy'r tarddbwynt.`, R`Find the invariant lines through the origin.`],
            ms: [same(R`$\begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}\begin{pmatrix} x \\ mx \end{pmatrix} = \begin{pmatrix} 3x + mx \\ 2x + 2mx \end{pmatrix}$`, 1), same(R`$2 + 2m = m(3 + m)$`, 1), same(R`$m^2 + m - 2 = 0$`, 1), same(R`$m = 1$, $m = -2$`, 1), same(R`$y = x$, $y = -2x$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Mae gan driongl arwynebedd o $5$ uned$^2$. Darganfyddwch arwynebedd ei ddelwedd o dan $T$.`, R`A triangle has an area of $5$ units$^2$. Find the area of its image under $T$.`], a: [["arwynebedd|area", 20, 0.001, ""]],
            ms: [same(R`$\det\mathbf{N} = 6 - 2 = 4$`, 1), same(R`$5 \times 4 = 20$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Penderfynwch a yw $y = x$ yn llinell o bwyntiau sefydlog.`, R`Determine whether $y = x$ is a line of invariant points.`],
            ms: [same(R`$\mathbf{N}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 4 \\ 4 \end{pmatrix}$`, 1), [R`Mae'r pwynt yn symud ar hyd y llinell, felly llinell sefydlog yw hi, ond nid llinell o bwyntiau sefydlog`, R`The point moves along the line, so it is an invariant line, but not a line of invariant points`, 1]] }] },

      // ===== Q5 (10) Vectors =====
      { topic: "fm-vecangle", q: [R`Cyfesurynnau'r pwyntiau $A$, $B$ a $C$ yw $(2, -1, 3)$, $(5, 1, -1)$ a $(0, 4, 2)$.`, R`The points $A$, $B$ and $C$ have coordinates $(2, -1, 3)$, $(5, 1, -1)$ and $(0, 4, 2)$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Darganfyddwch hafaliad fector y llinell $AB$.`, R`Find a vector equation of the line $AB$.`],
            ms: [same(R`$\overrightarrow{AB} = \begin{pmatrix} 3 \\ 2 \\ -4 \end{pmatrix}$`, 1), same(R`$\mathbf{r} = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix} + \lambda\begin{pmatrix} 3 \\ 2 \\ -4 \end{pmatrix}$`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Darganfyddwch ongl $BAC$.`, R`Find angle $BAC$.`], a: [["ongl|angle", 74.3, 0.1, "°"]],
            ms: [same(R`$\overrightarrow{AC} = \begin{pmatrix} -2 \\ 5 \\ -1 \end{pmatrix}$`, 1), same(R`$\overrightarrow{AB} \cdot \overrightarrow{AC} = -6 + 10 + 4 = 8$`, 1), same(R`$\cos\theta = \dfrac{8}{\sqrt{29}\sqrt{30}}$`, 1), same(R`$\theta = 74.3^\circ$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Penderfynwch a yw'r pwynt $D(11, 5, -9)$ ar y llinell $AB$.`, R`Determine whether the point $D(11, 5, -9)$ lies on the line $AB$.`],
            ms: [same(R`$2 + 3\lambda = 11 \Rightarrow \lambda = 3$`, 1), [R`$\lambda = 3$: $(11, 5, -9)$, felly ydy, mae $D$ ar y llinell`, R`$\lambda = 3$: $(11, 5, -9)$, so yes, $D$ is on the line`, 1]] },
          { l: "(d)", ty: "text", m: 2, q: [R`Mae'r llinell $L$ yn mynd drwy $C$ gyda chyfeiriad $\mathbf{i} + \mathbf{j} + \mathbf{k}$. Dangoswch fod $AB$ ac $L$ yn llinellau sgiw.`, R`The line $L$ passes through $C$ with direction $\mathbf{i} + \mathbf{j} + \mathbf{k}$. Show that $AB$ and $L$ are skew lines.`],
            ms: [same(R`$2 + 3\lambda = \mu$, $-1 + 2\lambda = 4 + \mu \Rightarrow \lambda = -7$, $\mu = -19$`, 1), [R`$z$: $3 - 4(-7) = 31 \neq 2 - 19 = -17$, felly dydyn nhw ddim yn croestorri; dydyn nhw ddim yn baralel chwaith, felly maen nhw'n sgiw`, R`$z$: $3 - 4(-7) = 31 \neq 2 - 19 = -17$, so they do not intersect; they are not parallel either, so they are skew`, 1]] }] },

      // ===== Q6 (8) A region in the Argand diagram =====
      { topic: "fm-argand", q: [R`Mae'r pwynt $P$ sy'n cynrychioli $z$ yn symud ar y cylch $|z - 2 - 2i| = 2$.`, R`The point $P$ representing $z$ moves on the circle $|z - 2 - 2i| = 2$.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Darganfyddwch werth mwyaf $|z|$.`, R`Find the greatest value of $|z|$.`], a: [["|z|", 4.83, 0.01, ""]],
            ms: [[R`Canol $(2, 2)$, radiws $2$`, R`Centre $(2, 2)$, radius $2$`, 1], [R`Pellter o'r tarddbwynt i'r canol $= 2\sqrt2$`, R`Distance from the origin to the centre $= 2\sqrt2$`, 1], same(R`$|z|_{\max} = 2\sqrt2 + 2 = 4.83$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Darganfyddwch y gwerthoedd lleiaf a mwyaf o $\arg z$.`, R`Find the least and greatest values of $\arg z$.`],
            ms: [[R`Mae'r cylch yn cyffwrdd â'r ddwy echelin`, R`The circle touches both axes`, 1], [R`$\arg z$ lleiaf $= 0$ (yn $(2, 0)$)`, R`Least $\arg z = 0$ (at $(2, 0)$)`, 1], [R`$\arg z$ mwyaf $= \dfrac{\pi}{2}$ (yn $(0, 2)$)`, R`Greatest $\arg z = \dfrac{\pi}{2}$ (at $(0, 2)$)`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Disgrifiwch y rhanbarth sy'n bodloni $|z - 2 - 2i| \leqslant 2$ **a** $\arg z \geqslant \dfrac{\pi}{4}$.`, R`Describe the region satisfying $|z - 2 - 2i| \leqslant 2$ **and** $\arg z \geqslant \dfrac{\pi}{4}$.`],
            ms: [[R`Mae'r llinell $\arg z = \tfrac\pi4$ ($y = x$) yn mynd drwy ganol y cylch`, R`The line $\arg z = \tfrac\pi4$ ($y = x$) passes through the centre of the circle`, 1], [R`Felly hanner y ddisg ar ochr chwith uchaf y llinell $y = x$ (gan gynnwys y ffiniau)`, R`So the half of the disc on the upper-left side of the line $y = x$ (including the boundaries)`, 1]] }] },

      // ===== Q7 (10) Modulus–argument form =====
      { topic: "fm-complex", q: [R`Mae $z = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$ a $w = \sqrt2\left(\cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4}\right)$.`, R`$z = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$ and $w = \sqrt2\left(\cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4}\right)$.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Darganfyddwch $zw$ yn y ffurf modwlws–arg.`, R`Find $zw$ in modulus–argument form.`],
            ms: [same(R`$|zw| = 2\sqrt2$`, 1), same(R`$\arg(zw) = \dfrac{\pi}{3} + \dfrac{\pi}{4} = \dfrac{7\pi}{12}$`, 1), same(R`$zw = 2\sqrt2\left(\cos\dfrac{7\pi}{12} + i\sin\dfrac{7\pi}{12}\right)$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Darganfyddwch $\dfrac{z}{w}$ yn y ffurf modwlws–arg.`, R`Find $\dfrac{z}{w}$ in modulus–argument form.`],
            ms: [same(R`$\left|\dfrac{z}{w}\right| = \sqrt2$`, 1), same(R`$\arg\dfrac{z}{w} = \dfrac{\pi}{12}$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Ysgrifennwch $z$ ac $w$ yn y ffurf $a + bi$, ac felly darganfyddwch $zw$ yn y ffurf $a + bi$.`, R`Write $z$ and $w$ in the form $a + bi$, and hence find $zw$ in the form $a + bi$.`],
            ms: [same(R`$z = 1 + \sqrt3\,i$, $w = 1 + i$`, 1), same(R`$zw = 1 + i + \sqrt3\,i - \sqrt3$`, 1), same(R`$= (1 - \sqrt3) + (1 + \sqrt3)i$`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Defnyddiwch eich atebion i (a) ac (c) i ddangos bod $\cos\dfrac{7\pi}{12} = \dfrac{\sqrt2 - \sqrt6}{4}$.`, R`Use your answers to (a) and (c) to show that $\cos\dfrac{7\pi}{12} = \dfrac{\sqrt2 - \sqrt6}{4}$.`],
            ms: [same(R`$2\sqrt2\cos\dfrac{7\pi}{12} = 1 - \sqrt3$`, 1), same(R`$\cos\dfrac{7\pi}{12} = \dfrac{1 - \sqrt3}{2\sqrt2} = \dfrac{\sqrt2 - \sqrt6}{4}$`, 1)] }] },

      // ===== Q8 (8) Roots of a quadratic =====
      { topic: "fm-roots", q: [R`Gwreiddiau'r hafaliad $x^2 - 3x + 5 = 0$ yw $\alpha$ a $\beta$.`, R`The roots of the equation $x^2 - 3x + 5 = 0$ are $\alpha$ and $\beta$.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Darganfyddwch hafaliad cwadratig â chyfernodau cyfanrif sydd â'r gwreiddiau $\alpha^2$ a $\beta^2$.`, R`Find a quadratic equation with integer coefficients whose roots are $\alpha^2$ and $\beta^2$.`],
            ms: [same(R`$\alpha + \beta = 3$, $\alpha\beta = 5$`, 1), same(R`$\alpha^2 + \beta^2 = 9 - 10 = -1$`, 1), same(R`$\alpha^2\beta^2 = 25$`, 1), same(R`$x^2 + x + 25 = 0$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Darganfyddwch hafaliad cwadratig â chyfernodau cyfanrif sydd â'r gwreiddiau $\alpha + \dfrac{1}{\beta}$ a $\beta + \dfrac{1}{\alpha}$.`, R`Find a quadratic equation with integer coefficients whose roots are $\alpha + \dfrac{1}{\beta}$ and $\beta + \dfrac{1}{\alpha}$.`],
            ms: [same(R`$(\alpha + \beta) + \dfrac{\alpha + \beta}{\alpha\beta} = 3 + \dfrac35 = \dfrac{18}{5}$`, 1), same(R`$\alpha\beta + 2 + \dfrac{1}{\alpha\beta} = \dfrac{36}{5}$`, 1), same(R`$x^2 - \dfrac{18}{5}x + \dfrac{36}{5} = 0$`, 1), same(R`$5x^2 - 18x + 36 = 0$`, 1)] }] }
    ]
  });
})();
