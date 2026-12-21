// Mock exam 1, AS Maths Unit 1 (Pure Mathematics A). Same format as mocks-physics.js (see the notes at its top).
// Original questions in WJEC style, not WJEC papers. 120 marks, 2 h 30 min, like the real paper: topics are mixed,
// some come up more than once (differentiation three times) and some not at all (vectors, the remainder of trig graphs).
// No grade boundaries: we don't invent WJEC figures for Maths.
(() => {
  const R = String.raw;
  const GR = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const t = (cy, en, m) => [R`${cy}`, R`${en}`, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "m1-m1", subj: "maths", unit: "u1", as: true, mins: 150, kit: ["pen", "paper", "calc", "formula"], total: 120,
    t: ["Arholiad ffug 1: UG Uned 1, Mathemateg Bur A", "Mock exam 1: AS Unit 1, Pure Mathematics A"],
    qs: [
      // ===== Q1 (5) Proof =====
      { topic: "proof", q: [R`Mae'r cwestiwn hwn yn ymwneud â phrawf.`, R`This question is about proof.`],
        p: [{ l: "", ty: "text", m: 5,
          q: [R`Profwch fod y gwahaniaeth rhwng sgwariau unrhyw ddau odrif olynol bob amser yn lluosrif o $8$.`, R`Prove that the difference between the squares of any two consecutive odd numbers is always a multiple of $8$.`],
          ms: [[R`Gadael i'r odrifau fod yn $2n - 1$ a $2n + 1$, lle mae $n$ yn gyfanrif`, R`Let the odd numbers be $2n - 1$ and $2n + 1$, where $n$ is an integer`, 1],
            [R`$(2n+1)^2 - (2n-1)^2$`, R`$(2n+1)^2 - (2n-1)^2$`, 1],
            [R`$= (4n^2 + 4n + 1) - (4n^2 - 4n + 1)$`, R`$= (4n^2 + 4n + 1) - (4n^2 - 4n + 1)$`, 1],
            [R`$= 8n$`, R`$= 8n$`, 1],
            [R`Mae $n$ yn gyfanrif, felly mae $8n$ yn lluosrif o $8$ (casgliad wedi'i nodi)`, R`$n$ is an integer, so $8n$ is a multiple of $8$ (conclusion stated)`, 1]] }] },

      // ===== Q2 (5) Surds and indices =====
      { topic: "surds", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch werth $\left(\sqrt{8} + \sqrt{18}\right)^2$.`, R`Find the value of $\left(\sqrt{8} + \sqrt{18}\right)^2$.`],
            a: [["gwerth|value", 50, 0.001, ""]],
            ms: [[R`$\sqrt{8} + \sqrt{18} = 2\sqrt{2} + 3\sqrt{2} = 5\sqrt{2}$`, R`$\sqrt{8} + \sqrt{18} = 2\sqrt{2} + 3\sqrt{2} = 5\sqrt{2}$`, 1], [R`$(5\sqrt{2})^2 = 50$`, R`$(5\sqrt{2})^2 = 50$`, 1]] },
          { l: "(b)", ty: "num", m: 3, q: [R`Datryswch yr hafaliad $8^x = 2^{x+5}$.`, R`Solve the equation $8^x = 2^{x+5}$.`],
            a: [["x", 2.5, 0.001, ""]],
            ms: [[R`$8^x = 2^{3x}$`, R`$8^x = 2^{3x}$`, 1], [R`$3x = x + 5$`, R`$3x = x + 5$`, 1], [R`$x = \tfrac52$`, R`$x = \tfrac52$`, 1]] }] },

      // ===== Q3 (8) Straight lines =====
      { topic: "coordgeom", q: [R`Cyfesurynnau'r pwyntiau $A$, $B$ a $C$ yw $(-3, 1)$, $(5, 5)$ a $(7, 1)$.`, R`The points $A$, $B$ and $C$ have coordinates $(-3, 1)$, $(5, 5)$ and $(7, 1)$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Darganfyddwch hafaliad y llinell $AB$, gan roi eich ateb yn y ffurf $ax + by + c = 0$.`, R`Find the equation of the line $AB$, giving your answer in the form $ax + by + c = 0$.`],
            ms: [[R`Graddiant $AB = \dfrac{5 - 1}{5 - (-3)} = \tfrac12$`, R`Gradient $AB = \dfrac{5 - 1}{5 - (-3)} = \tfrac12$`, 1], [R`$y - 1 = \tfrac12(x + 3)$, felly $x - 2y + 5 = 0$`, R`$y - 1 = \tfrac12(x + 3)$, so $x - 2y + 5 = 0$`, 1]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Dangoswch fod ongl $ABC$ yn ongl sgwâr.`, R`Show that angle $ABC$ is a right angle.`],
            ms: [[R`Graddiant $BC = \dfrac{1 - 5}{7 - 5} = -2$`, R`Gradient $BC = \dfrac{1 - 5}{7 - 5} = -2$`, 1], [R`$\tfrac12 \times (-2) = -1$, felly mae $AB$ yn berpendicwlar i $BC$`, R`$\tfrac12 \times (-2) = -1$, so $AB$ is perpendicular to $BC$`, 1]] },
          { l: "(c)", ty: "num", m: 2, q: [R`Cyfrifwch arwynebedd triongl $ABC$.`, R`Calculate the area of triangle $ABC$.`],
            a: [["arwynebedd|area", 20, 0.01, ""]],
            ms: [[R`$AB = \sqrt{80}$, $BC = \sqrt{20}$`, R`$AB = \sqrt{80}$, $BC = \sqrt{20}$`, 1], [R`Arwynebedd $= \tfrac12 \sqrt{80}\sqrt{20} = \tfrac12 \times 40 = 20$`, R`Area $= \tfrac12 \sqrt{80}\sqrt{20} = \tfrac12 \times 40 = 20$`, 1]] },
          { l: "(d)", ty: "text", m: 2, q: [R`Mae'r pwynt $D$ yn golygu bod $ABCD$ yn betryal. Darganfyddwch gyfesurynnau $D$.`, R`The point $D$ is such that $ABCD$ is a rectangle. Find the coordinates of $D$.`],
            ms: [[R`Mae $\overrightarrow{BA} = \overrightarrow{CD}$ (neu mae croesliniau'n haneru ei gilydd): o $C$, symud $(-8, -4)$`, R`$\overrightarrow{BA} = \overrightarrow{CD}$ (or the diagonals bisect each other): from $C$, move $(-8, -4)$`, 1], [R`$D = (-1, -3)$`, R`$D = (-1, -3)$`, 1]] }] },

      // ===== Q4 (9) Stationary points and a normal =====
      { topic: "differentiation", q: [R`Hafaliad y gromlin $C$ yw $y = 2x^3 - 9x^2 + 12x - 3$.`, R`The curve $C$ has equation $y = 2x^3 - 9x^2 + 12x - 3$.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Darganfyddwch gyfesurynnau pwyntiau sefydlog $C$ a phenderfynwch natur pob un.`, R`Find the coordinates of the stationary points of $C$ and determine the nature of each.`],
            ms: [[R`$\dfrac{dy}{dx} = 6x^2 - 18x + 12$`, R`$\dfrac{dy}{dx} = 6x^2 - 18x + 12$`, 1], [R`$6(x - 1)(x - 2) = 0$, felly $x = 1$ neu $x = 2$`, R`$6(x - 1)(x - 2) = 0$, so $x = 1$ or $x = 2$`, 1],
              [R`$(1, 2)$ a $(2, 1)$`, R`$(1, 2)$ and $(2, 1)$`, 1], [R`$\dfrac{d^2y}{dx^2} = 12x - 18$ (neu brawf graddiant bob ochr)`, R`$\dfrac{d^2y}{dx^2} = 12x - 18$ (or a gradient test either side)`, 1],
              [R`$x = 1$: $-6 < 0$, felly uchafbwynt yn $(1, 2)$`, R`$x = 1$: $-6 < 0$, so a maximum at $(1, 2)$`, 1], [R`$x = 2$: $6 > 0$, felly isafbwynt yn $(2, 1)$`, R`$x = 2$: $6 > 0$, so a minimum at $(2, 1)$`, 1]] },
          { l: "(b)", ty: "text", m: 3, q: [R`Darganfyddwch hafaliad y normal i $C$ yn y pwynt lle mae $x = 3$.`, R`Find the equation of the normal to $C$ at the point where $x = 3$.`],
            ms: [[R`Pan $x = 3$: $y = 6$, $\dfrac{dy}{dx} = 54 - 54 + 12 = 12$`, R`When $x = 3$: $y = 6$, $\dfrac{dy}{dx} = 54 - 54 + 12 = 12$`, 1], [R`Graddiant y normal $= -\tfrac{1}{12}$`, R`Gradient of the normal $= -\tfrac{1}{12}$`, 1], [R`$y - 6 = -\tfrac{1}{12}(x - 3)$, h.y. $x + 12y - 75 = 0$`, R`$y - 6 = -\tfrac{1}{12}(x - 3)$, i.e. $x + 12y - 75 = 0$`, 1]] }] },

      // ===== Q5 (6) Logarithms =====
      { topic: "explog", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Datryswch $\log_2(x + 6) - \log_2 x = 3$.`, R`Solve $\log_2(x + 6) - \log_2 x = 3$.`],
            a: [["x", 0.857, 0.002, ""]],
            ms: [[R`$\log_2 \dfrac{x + 6}{x} = 3$`, R`$\log_2 \dfrac{x + 6}{x} = 3$`, 1], [R`$\dfrac{x + 6}{x} = 8$`, R`$\dfrac{x + 6}{x} = 8$`, 1], [R`$x = \tfrac67$`, R`$x = \tfrac67$`, 1]] },
          { l: "(b)", ty: "num", m: 3, q: [R`Datryswch $3^{x + 2} = 7^x$, gan roi eich ateb yn gywir i $3$ lle degol.`, R`Solve $3^{x + 2} = 7^x$, giving your answer correct to $3$ decimal places.`],
            a: [["x", 2.593, 0.001, ""]],
            ms: [[R`$(x + 2)\ln 3 = x \ln 7$ (logiau i unrhyw fôn)`, R`$(x + 2)\ln 3 = x \ln 7$ (logs to any base)`, 1], [R`$x = \dfrac{2\ln 3}{\ln 7 - \ln 3}$`, R`$x = \dfrac{2\ln 3}{\ln 7 - \ln 3}$`, 1], [R`$x = 2.593$`, R`$x = 2.593$`, 1]] }] },

      // ===== Q6 (8) Completing the square =====
      { topic: "quadratics", q: [R`Mae $f(x) = 2x^2 - 12x + 23$.`, R`$f(x) = 2x^2 - 12x + 23$.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Ysgrifennwch $f(x)$ yn y ffurf $a(x + b)^2 + c$.`, R`Write $f(x)$ in the form $a(x + b)^2 + c$.`],
            ms: [[R`$2(x^2 - 6x) + 23$`, R`$2(x^2 - 6x) + 23$`, 1], [R`$2\left[(x - 3)^2 - 9\right] + 23$`, R`$2\left[(x - 3)^2 - 9\right] + 23$`, 1], [R`$2(x - 3)^2 + 5$`, R`$2(x - 3)^2 + 5$`, 1]] },
          { l: "(b)", ty: "text", m: 1, q: [R`Ysgrifennwch gyfesurynnau isafbwynt $y = f(x)$.`, R`Write down the coordinates of the minimum point of $y = f(x)$.`],
            ms: [[R`$(3, 5)$ (dilyn gwall o (a))`, R`$(3, 5)$ (follow through from (a))`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Darganfyddwch amrediad gwerthoedd $k$ lle mae gan yr hafaliad $f(x) = k$ ddau wreiddyn real gwahanol.`, R`Find the range of values of $k$ for which the equation $f(x) = k$ has two distinct real roots.`],
            ms: [[R`Rhaid i'r llinell $y = k$ fod uwchben yr isafbwynt`, R`The line $y = k$ must lie above the minimum point`, 1], [R`$k > 5$`, R`$k > 5$`, 1]] },
          { l: "(d)", ty: "text", m: 2, q: [R`Disgrifiwch yn llawn ddau drawsffurfiad sy'n mapio graff $y = x^2$ ar graff $y = f(x)$.`, R`Describe fully two transformations that map the graph of $y = x^2$ onto the graph of $y = f(x)$.`],
            ms: [[R`Estyniad yn baralel i echelin $y$, ffactor graddfa $2$`, R`A stretch parallel to the $y$-axis, scale factor $2$`, 1], [R`yna trawsfudiad $\begin{pmatrix} 3 \\ 5 \end{pmatrix}$`, R`then a translation $\begin{pmatrix} 3 \\ 5 \end{pmatrix}$`, 1]] }] },

      // ===== Q7 (10) Trigonometry =====
      { topic: "trig1", q: [R`Yn y triongl $PQR$, mae $PQ = 7$ cm, $QR = 8$ cm a $PR = 13$ cm.`, R`In the triangle $PQR$, $PQ = 7$ cm, $QR = 8$ cm and $PR = 13$ cm.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Dangoswch fod ongl $PQR = 120^\circ$.`, R`Show that angle $PQR = 120^\circ$.`],
            a: [["ongl|angle", 120, 0.01, "°"]],
            ms: [[R`$\cos Q = \dfrac{7^2 + 8^2 - 13^2}{2 \times 7 \times 8}$`, R`$\cos Q = \dfrac{7^2 + 8^2 - 13^2}{2 \times 7 \times 8}$`, 1], [R`$= \dfrac{-56}{112} = -\tfrac12$`, R`$= \dfrac{-56}{112} = -\tfrac12$`, 1], [R`$Q = 120^\circ$`, R`$Q = 120^\circ$`, 1]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Darganfyddwch union werth arwynebedd y triongl.`, R`Find the exact value of the area of the triangle.`],
            ms: [[R`$\tfrac12 \times 7 \times 8 \times \sin 120^\circ$`, R`$\tfrac12 \times 7 \times 8 \times \sin 120^\circ$`, 1], [R`$= 14\sqrt{3}$ cm$^2$`, R`$= 14\sqrt{3}$ cm$^2$`, 1]] },
          { l: "(c)", ty: "text", m: 5, q: [R`Datryswch yr hafaliad $2\sin^2\theta = 3\cos\theta$ ar gyfer $0^\circ \leqslant \theta \leqslant 360^\circ$.`, R`Solve the equation $2\sin^2\theta = 3\cos\theta$ for $0^\circ \leqslant \theta \leqslant 360^\circ$.`],
            ms: [[R`$2(1 - \cos^2\theta) = 3\cos\theta$`, R`$2(1 - \cos^2\theta) = 3\cos\theta$`, 1], [R`$2\cos^2\theta + 3\cos\theta - 2 = 0$`, R`$2\cos^2\theta + 3\cos\theta - 2 = 0$`, 1],
              [R`$(2\cos\theta - 1)(\cos\theta + 2) = 0$`, R`$(2\cos\theta - 1)(\cos\theta + 2) = 0$`, 1], [R`$\cos\theta = \tfrac12$; mae $\cos\theta = -2$ yn amhosibl`, R`$\cos\theta = \tfrac12$; $\cos\theta = -2$ is impossible`, 1], [R`$\theta = 60^\circ, 300^\circ$`, R`$\theta = 60^\circ, 300^\circ$`, 1]] }] },

      // ===== Q8 (9) Factor and remainder theorems =====
      { topic: "polynomials", q: [R`Mae $f(x) = 2x^3 + ax^2 - 13x + b$, lle mae $a$ a $b$ yn gysonion. Mae $(x - 2)$ yn ffactor o $f(x)$. Pan fydd $f(x)$ yn cael ei rannu â $(x + 1)$, y gweddill yw $12$.`, R`$f(x) = 2x^3 + ax^2 - 13x + b$, where $a$ and $b$ are constants. $(x - 2)$ is a factor of $f(x)$. When $f(x)$ is divided by $(x + 1)$, the remainder is $12$.`],
        p: [
          { l: "(a)", ty: "num", m: 5, q: [R`Darganfyddwch werthoedd $a$ a $b$.`, R`Find the values of $a$ and $b$.`],
            a: [["a", 3, 0.001, ""], ["b", -2, 0.001, ""]],
            ms: [[R`$f(2) = 0$: $16 + 4a - 26 + b = 0$`, R`$f(2) = 0$: $16 + 4a - 26 + b = 0$`, 1], [R`$4a + b = 10$`, R`$4a + b = 10$`, 1], [R`$f(-1) = 12$: $-2 + a + 13 + b = 12$, felly $a + b = 1$`, R`$f(-1) = 12$: $-2 + a + 13 + b = 12$, so $a + b = 1$`, 1], [R`Datrys yn gydamserol`, R`Solve simultaneously`, 1], [R`$a = 3$, $b = -2$`, R`$a = 3$, $b = -2$`, 1]] },
          { l: "(b)", ty: "text", m: 4, q: [R`Datryswch $f(x) = 0$, gan roi'r gwreiddiau afresymegol yn y ffurf $\dfrac{p \pm \sqrt{q}}{r}$.`, R`Solve $f(x) = 0$, giving the irrational roots in the form $\dfrac{p \pm \sqrt{q}}{r}$.`],
            ms: [[R`$f(x) = (x - 2)(2x^2 + 7x + 1)$`, R`$f(x) = (x - 2)(2x^2 + 7x + 1)$`, 2], [R`$x = \dfrac{-7 \pm \sqrt{49 - 8}}{4}$`, R`$x = \dfrac{-7 \pm \sqrt{49 - 8}}{4}$`, 1], [R`$x = 2$, $x = \dfrac{-7 \pm \sqrt{41}}{4}$`, R`$x = 2$, $x = \dfrac{-7 \pm \sqrt{41}}{4}$`, 1]] }] },

      // ===== Q9 (7) First principles and a parallel tangent =====
      { topic: "differentiation", q: [R`Hafaliad cromlin yw $y = 2x^2 + 3$.`, R`A curve has equation $y = 2x^2 + 3$.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Darganfyddwch $\dfrac{dy}{dx}$ o egwyddorion sylfaenol.`, R`Find $\dfrac{dy}{dx}$ from first principles.`],
            ms: [[R`$y + \delta y = 2(x + \delta x)^2 + 3$`, R`$y + \delta y = 2(x + \delta x)^2 + 3$`, 1], [R`$\delta y = 4x\,\delta x + 2(\delta x)^2$`, R`$\delta y = 4x\,\delta x + 2(\delta x)^2$`, 1],
              [R`$\dfrac{\delta y}{\delta x} = 4x + 2\delta x$`, R`$\dfrac{\delta y}{\delta x} = 4x + 2\delta x$`, 1], [R`$\dfrac{dy}{dx} = \lim_{\delta x \to 0} \dfrac{\delta y}{\delta x} = 4x$`, R`$\dfrac{dy}{dx} = \lim_{\delta x \to 0} \dfrac{\delta y}{\delta x} = 4x$`, 1]] },
          { l: "(b)", ty: "text", m: 3, q: [R`Mae'r tangiad i'r gromlin yn y pwynt $T$ yn baralel i'r llinell $y = 8x - 1$. Darganfyddwch gyfesurynnau $T$ a hafaliad y tangiad.`, R`The tangent to the curve at the point $T$ is parallel to the line $y = 8x - 1$. Find the coordinates of $T$ and the equation of the tangent.`],
            ms: [[R`$4x = 8$, felly $x = 2$`, R`$4x = 8$, so $x = 2$`, 1], [R`$T = (2, 11)$`, R`$T = (2, 11)$`, 1], [R`$y - 11 = 8(x - 2)$, h.y. $y = 8x - 5$`, R`$y - 11 = 8(x - 2)$, i.e. $y = 8x - 5$`, 1]] }] },

      // ===== Q10 (11) A circle =====
      { topic: "coordgeom", q: [R`Hafaliad y cylch $C$ yw $x^2 + y^2 - 6x + 2y - 15 = 0$.`, R`The circle $C$ has equation $x^2 + y^2 - 6x + 2y - 15 = 0$.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Darganfyddwch gyfesurynnau canol $C$, a'i radiws.`, R`Find the coordinates of the centre of $C$, and its radius.`],
            ms: [[R`$(x - 3)^2 + (y + 1)^2 = 15 + 9 + 1$`, R`$(x - 3)^2 + (y + 1)^2 = 15 + 9 + 1$`, 1], [R`Canol $(3, -1)$`, R`Centre $(3, -1)$`, 1], [R`Radiws $5$`, R`Radius $5$`, 1]] },
          { l: "(b)(i)", ty: "text", m: 4, q: [R`Mae'r llinell $x + 3y = 15$ yn croestorri $C$ yn y pwyntiau $P$ a $Q$, lle mae cyfesuryn-$x$ $P$ yn fwy na chyfesuryn-$x$ $Q$. Darganfyddwch gyfesurynnau $P$ a $Q$.`, R`The line $x + 3y = 15$ intersects $C$ at the points $P$ and $Q$, where the $x$-coordinate of $P$ is greater than that of $Q$. Find the coordinates of $P$ and $Q$.`],
            ms: [[R`Amnewid $x = 15 - 3y$: $(15 - 3y)^2 + y^2 - 6(15 - 3y) + 2y - 15 = 0$`, R`Substitute $x = 15 - 3y$: $(15 - 3y)^2 + y^2 - 6(15 - 3y) + 2y - 15 = 0$`, 1], [R`$10y^2 - 70y + 120 = 0$, h.y. $y^2 - 7y + 12 = 0$`, R`$10y^2 - 70y + 120 = 0$, i.e. $y^2 - 7y + 12 = 0$`, 1],
              [R`$y = 3$ neu $y = 4$`, R`$y = 3$ or $y = 4$`, 1], [R`$P = (6, 3)$, $Q = (3, 4)$`, R`$P = (6, 3)$, $Q = (3, 4)$`, 1]] },
          { l: "(b)(ii)", ty: "text", m: 3, q: [R`Darganfyddwch raddiant y tangiad i $C$ yn $P$ ac yn $Q$.`, R`Find the gradient of the tangent to $C$ at $P$ and at $Q$.`],
            ms: [[R`Graddiant y radiws i $P = \dfrac{3 - (-1)}{6 - 3} = \tfrac43$, felly tangiad $= -\tfrac34$`, R`Gradient of the radius to $P = \dfrac{3 - (-1)}{6 - 3} = \tfrac43$, so tangent $= -\tfrac34$`, 1],
              [R`Mae'r radiws i $Q$ o $(3, -1)$ i $(3, 4)$ yn fertigol`, R`The radius to $Q$, from $(3, -1)$ to $(3, 4)$, is vertical`, 1], [R`felly mae'r tangiad yn $Q$ yn llorweddol: graddiant $0$`, R`so the tangent at $Q$ is horizontal: gradient $0$`, 1]] },
          { l: "(c)", ty: "text", m: 1, q: [R`Darganfyddwch union hyd $PQ$.`, R`Find the exact length of $PQ$.`],
            ms: [[R`$\sqrt{3^2 + 1^2} = \sqrt{10}$`, R`$\sqrt{3^2 + 1^2} = \sqrt{10}$`, 1]] }] },

      // ===== Q11 (7) Simultaneous equations and an inequality =====
      { topic: "simultaneous", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Datryswch yr hafaliadau cydamserol $x^2 + xy = 15$ a $y = x - 1$.`, R`Solve the simultaneous equations $x^2 + xy = 15$ and $y = x - 1$.`],
            ms: [[R`$x^2 + x(x - 1) = 15$`, R`$x^2 + x(x - 1) = 15$`, 1], [R`$2x^2 - x - 15 = 0$, felly $(2x + 5)(x - 3) = 0$`, R`$2x^2 - x - 15 = 0$, so $(2x + 5)(x - 3) = 0$`, 1], [R`$x = 3$, $y = 2$`, R`$x = 3$, $y = 2$`, 1], [R`$x = -\tfrac52$, $y = -\tfrac72$`, R`$x = -\tfrac52$, $y = -\tfrac72$`, 1]] },
          { l: "(b)", ty: "text", m: 3, q: [R`Datryswch yr anhafaledd $2x^2 + x - 6 \geqslant 0$.`, R`Solve the inequality $2x^2 + x - 6 \geqslant 0$.`],
            ms: [[R`$(2x - 3)(x + 2)$`, R`$(2x - 3)(x + 2)$`, 1], [R`Gwerthoedd critigol $x = \tfrac32$ a $x = -2$`, R`Critical values $x = \tfrac32$ and $x = -2$`, 1], [R`$x \leqslant -2$ neu $x \geqslant \tfrac32$`, R`$x \leqslant -2$ or $x \geqslant \tfrac32$`, 1]] }] },

      // ===== Q12 (9) Integration =====
      { topic: "integration", q: [R`Mae'r diagram yn dangos braslun o'r gromlin $y = x^2 - 5x + 4$.`, R`The diagram shows a sketch of the curve $y = x^2 - 5x + 4$.`],
        g: GR({ x: [-0.8, 5.4], y: [-2.8, 5.2], xt: 1, yt: 1, fns: [{ f: (x) => x * x - 5 * x + 4, from: -0.3, to: 5.1, c: 0 }],
          polys: [[[[0, 0], [0, 4]].concat([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map((x) => [x, x * x - 5 * x + 4])), 0, 0.15], [[[1, 0]].concat([1.3, 1.6, 1.9, 2.2, 2.5, 2.8, 3.1, 3.4, 3.7, 4].map((x) => [x, x * x - 5 * x + 4])), 1, 0.15]] }),
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Darganfyddwch $\displaystyle\int \left(6x^2 - \frac{4}{x^3} + 3\sqrt{x}\right) dx$.`, R`Find $\displaystyle\int \left(6x^2 - \frac{4}{x^3} + 3\sqrt{x}\right) dx$.`],
            ms: [[R`$2x^3$`, R`$2x^3$`, 1], [R`$+ 2x^{-2}$`, R`$+ 2x^{-2}$`, 1], [R`$+ 2x^{3/2}$`, R`$+ 2x^{3/2}$`, 1], [R`$+ c$`, R`$+ c$`, 1]] },
          { l: "(b)", ty: "num", m: 5, q: [R`Cyfrifwch gyfanswm arwynebedd y ddau ranbarth sydd wedi'u tywyllu, rhwng y gromlin, yr echelinau a'r llinell $x = 4$.`, R`Calculate the total area of the two shaded regions, between the curve, the axes and the line $x = 4$.`],
            a: [["arwynebedd|area", 6.333, 0.005, ""]],
            ms: [[R`Mae'r gromlin yn croesi'r echelin-$x$ yn $x = 1$ a $x = 4$`, R`The curve crosses the $x$-axis at $x = 1$ and $x = 4$`, 1], [R`$\displaystyle\int \left(x^2 - 5x + 4\right) dx = \tfrac13 x^3 - \tfrac52 x^2 + 4x$`, R`$\displaystyle\int \left(x^2 - 5x + 4\right) dx = \tfrac13 x^3 - \tfrac52 x^2 + 4x$`, 1],
              [R`$\displaystyle\int_0^1 = \tfrac{11}{6}$`, R`$\displaystyle\int_0^1 = \tfrac{11}{6}$`, 1], [R`$\displaystyle\int_1^4 = -\tfrac92$ (o dan yr echelin, felly arwynebedd $\tfrac92$)`, R`$\displaystyle\int_1^4 = -\tfrac92$ (below the axis, so area $\tfrac92$)`, 1], [R`Cyfanswm $= \tfrac{19}{3}$`, R`Total $= \tfrac{19}{3}$`, 1]] }] },

      // ===== Q13 (5) Transformations =====
      { topic: "graphs", q: [R`Mae'r diagram yn dangos braslun o $y = f(x)$. Mae'r gromlin yn croesi'r echelin-$x$ yn $(-3, 0)$ a $(2, 0)$ ac mae ganddi uchafbwynt yn $(-1, 4)$.`, R`The diagram shows a sketch of $y = f(x)$. The curve crosses the $x$-axis at $(-3, 0)$ and $(2, 0)$ and has a maximum point at $(-1, 4)$.`],
        g: GR({ x: [-4.5, 3.5], y: [-2, 5], xt: 1, yt: 1, fns: [{ f: (x) => (x < -1 ? 4 - (x + 1) * (x + 1) : 4 - (4 / 9) * (x + 1) * (x + 1)), from: -3.4, to: 2.4, c: 0 }],
          txt: [[-0.2, 4.45, "(−1, 4)", 3, "start"]] }),
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Brasluniwch graff $y = f(x + 2)$, gan nodi cyfesurynnau'r uchafbwynt a'r pwyntiau lle mae'r gromlin yn croesi'r echelin-$x$.`, R`Sketch the graph of $y = f(x + 2)$, labelling the coordinates of the maximum point and the points where the curve crosses the $x$-axis.`],
            ms: [[R`Siâp wedi'i drawsfudo $2$ uned i'r chwith`, R`Shape translated $2$ units to the left`, 1], [R`Uchafbwynt $(-3, 4)$; croesi yn $(-5, 0)$ a $(0, 0)$`, R`Maximum $(-3, 4)$; crosses at $(-5, 0)$ and $(0, 0)$`, 1]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Brasluniwch graff $y = 3f(x)$, gan nodi'r un pwyntiau.`, R`Sketch the graph of $y = 3f(x)$, labelling the same points.`],
            ms: [[R`Estyniad fertigol: croesi yn $(-3, 0)$ a $(2, 0)$ heb newid`, R`Vertical stretch: still crosses at $(-3, 0)$ and $(2, 0)$`, 1], [R`Uchafbwynt $(-1, 12)$`, R`Maximum $(-1, 12)$`, 1]] },
          { l: "(c)", ty: "text", m: 1, q: [R`Ysgrifennwch gyfesurynnau uchafbwynt $y = f(2x)$.`, R`Write down the coordinates of the maximum point of $y = f(2x)$.`],
            ms: [[R`$(-\tfrac12, 4)$`, R`$(-\tfrac12, 4)$`, 1]] }] },

      // ===== Q14 (7) An exponential model =====
      { topic: "explog", q: [R`Mae gwerth car, £$V$, $t$ blynedd ar ôl iddo gael ei brynu yn cael ei fodelu gan $V = 18\,000\,e^{-0.15t}$.`, R`The value of a car, £$V$, $t$ years after it was bought is modelled by $V = 18\,000\,e^{-0.15t}$.`],
        p: [
          { l: "(a)", ty: "text", m: 1, q: [R`Esboniwch beth mae'r rhif $18\,000$ yn ei gynrychioli.`, R`Explain what the number $18\,000$ represents.`],
            ms: [[R`Gwerth y car pan gafodd ei brynu (£$18\,000$, pan $t = 0$)`, R`The value of the car when it was bought (£$18\,000$, when $t = 0$)`, 1]] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch werth y car $4$ blynedd ar ôl iddo gael ei brynu.`, R`Find the value of the car $4$ years after it was bought.`],
            a: [["£V", 9879, 2, ""]],
            ms: [[R`$V = 18\,000\,e^{-0.6}$`, R`$V = 18\,000\,e^{-0.6}$`, 1], [R`£$9879$ (neu £$9880$)`, R`£$9879$ (or £$9880$)`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Darganfyddwch ar ôl faint o flynyddoedd y bydd gwerth y car yn hanner ei werth gwreiddiol.`, R`Find after how many years the value of the car will be half its original value.`],
            a: [["t", 4.62, 0.01, ""]],
            ms: [[R`$9000 = 18\,000\,e^{-0.15t}$, felly $e^{-0.15t} = 0.5$`, R`$9000 = 18\,000\,e^{-0.15t}$, so $e^{-0.15t} = 0.5$`, 1], [R`$-0.15t = \ln 0.5$`, R`$-0.15t = \ln 0.5$`, 1], [R`$t = 4.62$ blynedd`, R`$t = 4.62$ years`, 1]] },
          { l: "(d)", ty: "text", m: 1, q: [R`Awgrymwch un rheswm pam efallai na fydd y model yn addas ar gyfer gwerthoedd mawr o $t$.`, R`Suggest one reason why the model may not be suitable for large values of $t$.`],
            ms: [[R`E.e. mae'r model yn dweud nad yw'r gwerth byth yn cyrraedd sero, ond gallai'r car gael ei sgrapio; neu gallai car clasurol godi mewn gwerth`, R`E.g. the model says the value never reaches zero, but the car could be scrapped; or a classic car could rise in value`, 1]] }] },

      // ===== Q15 (6) Binomial expansion =====
      { topic: "binomial", q: [R`Yn ehangiad $(1 + 3x)^n$ mewn pwerau esgynnol o $x$, lle mae $n$ yn gyfanrif positif, mae cyfernod $x^2$ yn $6$ gwaith cyfernod $x$.`, R`In the expansion of $(1 + 3x)^n$ in ascending powers of $x$, where $n$ is a positive integer, the coefficient of $x^2$ is $6$ times the coefficient of $x$.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Darganfyddwch werth $n$.`, R`Find the value of $n$.`],
            a: [["n", 5, 0.001, ""]],
            ms: [[R`Cyfernod $x = 3n$`, R`Coefficient of $x = 3n$`, 1], [R`Cyfernod $x^2 = \dbinom{n}{2} \times 9 = \dfrac{9n(n - 1)}{2}$`, R`Coefficient of $x^2 = \dbinom{n}{2} \times 9 = \dfrac{9n(n - 1)}{2}$`, 1], [R`$\dfrac{9n(n - 1)}{2} = 18n$`, R`$\dfrac{9n(n - 1)}{2} = 18n$`, 1], [R`$n - 1 = 4$, felly $n = 5$`, R`$n - 1 = 4$, so $n = 5$`, 1]] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch gyfernod $x^3$.`, R`Find the coefficient of $x^3$.`],
            a: [["cyfernod|coefficient", 270, 0.001, ""]],
            ms: [[R`$\dbinom{5}{3} \times 3^3$`, R`$\dbinom{5}{3} \times 3^3$`, 1], [R`$= 270$`, R`$= 270$`, 1]] }] },

      // ===== Q16 (8) Optimisation =====
      { topic: "differentiation", q: [R`Mae gan flwch agored (heb gaead) sylfaen sgwâr o ochr $x$ cm. Cyfaint y blwch yw $500$ cm$^3$.`, R`An open box (with no lid) has a square base of side $x$ cm. The volume of the box is $500$ cm$^3$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Dangoswch mai arwynebedd arwyneb allanol y blwch, $S$ cm$^2$, yw $S = x^2 + \dfrac{2000}{x}$.`, R`Show that the external surface area of the box, $S$ cm$^2$, is $S = x^2 + \dfrac{2000}{x}$.`],
            ms: [[R`Uchder $h = \dfrac{500}{x^2}$`, R`Height $h = \dfrac{500}{x^2}$`, 1], [R`$S = x^2 + 4xh = x^2 + \dfrac{2000}{x}$`, R`$S = x^2 + 4xh = x^2 + \dfrac{2000}{x}$`, 1]] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch werth $x$ sy'n gwneud $S$ yn isafswm.`, R`Find the value of $x$ that makes $S$ a minimum.`],
            a: [["x", 10, 0.001, ""]],
            ms: [[R`$\dfrac{dS}{dx} = 2x - \dfrac{2000}{x^2}$`, R`$\dfrac{dS}{dx} = 2x - \dfrac{2000}{x^2}$`, 1], [R`$2x = \dfrac{2000}{x^2}$, felly $x^3 = 1000$`, R`$2x = \dfrac{2000}{x^2}$, so $x^3 = 1000$`, 1], [R`$x = 10$`, R`$x = 10$`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Dangoswch mai isafswm yw'r gwerth hwn.`, R`Show that this value gives a minimum.`],
            ms: [[R`$\dfrac{d^2S}{dx^2} = 2 + \dfrac{4000}{x^3}$`, R`$\dfrac{d^2S}{dx^2} = 2 + \dfrac{4000}{x^3}$`, 1], [R`Pan $x = 10$: $2 + 4 = 6 > 0$, felly isafswm`, R`When $x = 10$: $2 + 4 = 6 > 0$, so a minimum`, 1]] },
          { l: "(d)", ty: "num", m: 1, q: [R`Ysgrifennwch yr isafswm arwynebedd arwyneb.`, R`Write down the minimum surface area.`],
            a: [["S", 300, 0.001, "cm²"]],
            ms: [[R`$S = 100 + 200 = 300$ cm$^2$`, R`$S = 100 + 200 = 300$ cm$^2$`, 1]] }] }
    ]
  });
})();
