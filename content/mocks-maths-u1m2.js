// Mock exam 2, AS Maths Unit 1 (Pure Mathematics A). Same format as mocks-physics.js (see the notes at its top).
// Original questions in WJEC style, not WJEC papers. 120 marks, 2 h 30 min. Topics are mixed and uneven, like a real
// paper: differentiation and trigonometry come up twice; this time vectors and trig graphs appear, logarithmic equations don't.
// No grade boundaries: we don't invent WJEC figures for Maths.
(() => {
  const R = String.raw;
  const GR = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "m1-m2", subj: "maths", unit: "u1", as: true, mins: 150, kit: ["pen", "paper", "calc", "formula"], total: 120,
    t: ["Arholiad ffug 2: UG Uned 1, Mathemateg Bur A", "Mock exam 2: AS Unit 1, Pure Mathematics A"],
    qs: [
      // ===== Q1 (7) Surds and fractional indices =====
      { topic: "surds", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Mynegwch $\dfrac{3\sqrt{2} - 1}{\sqrt{2} + 1}$ yn y ffurf $a + b\sqrt{2}$, lle mae $a$ a $b$ yn gyfanrifau.`, R`Express $\dfrac{3\sqrt{2} - 1}{\sqrt{2} + 1}$ in the form $a + b\sqrt{2}$, where $a$ and $b$ are integers.`],
            ms: [[R`Lluosi'r rhifiadur a'r enwadur â $\sqrt{2} - 1$`, R`Multiply numerator and denominator by $\sqrt{2} - 1$`, 1], [R`$(3\sqrt{2} - 1)(\sqrt{2} - 1) = 6 - 3\sqrt{2} - \sqrt{2} + 1$, enwadur $= 2 - 1 = 1$`, R`$(3\sqrt{2} - 1)(\sqrt{2} - 1) = 6 - 3\sqrt{2} - \sqrt{2} + 1$, denominator $= 2 - 1 = 1$`, 1], same(R`$7 - 4\sqrt{2}$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Datryswch yr hafaliad $x^{2/3} - 5x^{1/3} + 4 = 0$.`, R`Solve the equation $x^{2/3} - 5x^{1/3} + 4 = 0$.`],
            ms: [[R`Gadael $u = x^{1/3}$: $u^2 - 5u + 4 = 0$`, R`Let $u = x^{1/3}$: $u^2 - 5u + 4 = 0$`, 1], [R`$(u - 1)(u - 4) = 0$, felly $u = 1$ neu $u = 4$`, R`$(u - 1)(u - 4) = 0$, so $u = 1$ or $u = 4$`, 1], same(R`$x = 1^3 = 1$`, 1), same(R`$x = 4^3 = 64$`, 1)] }] },

      // ===== Q2 (8) Perpendicular bisector and a circle =====
      { topic: "coordgeom", q: [R`Cyfesurynnau'r pwyntiau $P$ a $Q$ yw $(-2, 3)$ a $(4, -5)$.`, R`The points $P$ and $Q$ have coordinates $(-2, 3)$ and $(4, -5)$.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Darganfyddwch hafaliad hanerydd perpendicwlar $PQ$, gan roi eich ateb yn y ffurf $ax + by + c = 0$.`, R`Find the equation of the perpendicular bisector of $PQ$, giving your answer in the form $ax + by + c = 0$.`],
            ms: [[R`Canolbwynt $(1, -1)$`, R`Midpoint $(1, -1)$`, 1], [R`Graddiant $PQ = \dfrac{-8}{6} = -\tfrac43$`, R`Gradient $PQ = \dfrac{-8}{6} = -\tfrac43$`, 1], [R`Graddiant perpendicwlar $= \tfrac34$`, R`Perpendicular gradient $= \tfrac34$`, 1], [R`$y + 1 = \tfrac34(x - 1)$, h.y. $3x - 4y - 7 = 0$`, R`$y + 1 = \tfrac34(x - 1)$, i.e. $3x - 4y - 7 = 0$`, 1]] },
          { l: "(b)", ty: "text", m: 1, q: [R`Mae'r hanerydd perpendicwlar yn croesi'r echelin-$x$ yn $R$. Darganfyddwch gyfesurynnau $R$.`, R`The perpendicular bisector crosses the $x$-axis at $R$. Find the coordinates of $R$.`],
            ms: [same(R`$R = \left(\tfrac73, 0\right)$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Darganfyddwch hafaliad y cylch sydd â $PQ$ yn ddiamedr.`, R`Find the equation of the circle which has $PQ$ as a diameter.`],
            ms: [[R`Canol $(1, -1)$`, R`Centre $(1, -1)$`, 1], [R`$PQ = \sqrt{36 + 64} = 10$, felly radiws $5$`, R`$PQ = \sqrt{36 + 64} = 10$, so radius $5$`, 1], same(R`$(x - 1)^2 + (y + 1)^2 = 25$`, 1)] }] },

      // ===== Q3 (7) Equal roots =====
      { topic: "quadratics", q: [R`Mae gan yr hafaliad $kx^2 - 4x + (k - 3) = 0$, lle mae $k$ yn gysonyn nad yw'n sero, ddau wreiddyn hafal.`, R`The equation $kx^2 - 4x + (k - 3) = 0$, where $k$ is a non-zero constant, has two equal roots.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Darganfyddwch werthoedd posibl $k$.`, R`Find the possible values of $k$.`],
            ms: [[R`$b^2 - 4ac = 0$`, R`$b^2 - 4ac = 0$`, 1], same(R`$16 - 4k(k - 3) = 0$`, 1), same(R`$k^2 - 3k - 4 = 0$`, 1), [R`$k = 4$ neu $k = -1$`, R`$k = 4$ or $k = -1$`, 1]] },
          { l: "(b)", ty: "text", m: 3, q: [R`Ar gyfer pob gwerth $k$, darganfyddwch y gwreiddyn ailadroddus.`, R`For each value of $k$, find the repeated root.`],
            ms: [[R`$k = 4$: $4x^2 - 4x + 1 = (2x - 1)^2$`, R`$k = 4$: $4x^2 - 4x + 1 = (2x - 1)^2$`, 1], same(R`$x = \tfrac12$`, 1), [R`$k = -1$: $-x^2 - 4x - 4 = -(x + 2)^2$, felly $x = -2$`, R`$k = -1$: $-x^2 - 4x - 4 = -(x + 2)^2$, so $x = -2$`, 1]] }] },

      // ===== Q4 (9) Trigonometric graphs and equations =====
      { topic: "trig1", q: [R`Mae'r cwestiwn hwn yn ymwneud â graffiau a hafaliadau trigonometrig.`, R`This question is about trigonometric graphs and equations.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Brasluniwch graff $y = 2\sin(x + 30^\circ)$ ar gyfer $0^\circ \leqslant x \leqslant 360^\circ$. Nodwch gyfesurynnau'r uchafbwynt a'r pwyntiau lle mae'r graff yn croesi'r echelinau.`, R`Sketch the graph of $y = 2\sin(x + 30^\circ)$ for $0^\circ \leqslant x \leqslant 360^\circ$. Label the coordinates of the maximum point and the points where the graph crosses the axes.`],
            ms: [[R`Siâp sin wedi'i drawsfudo $30^\circ$ i'r chwith, osgled $2$`, R`Sine shape translated $30^\circ$ left, amplitude $2$`, 1], [R`Uchafbwynt $(60^\circ, 2)$; croesi'r echelin-$y$ yn $(0, 1)$`, R`Maximum $(60^\circ, 2)$; crosses the $y$-axis at $(0, 1)$`, 1], [R`Croesi'r echelin-$x$ yn $150^\circ$ a $330^\circ$`, R`Crosses the $x$-axis at $150^\circ$ and $330^\circ$`, 1]] },
          { l: "(b)", ty: "text", m: 3, q: [R`Datryswch $2\sin(x + 30^\circ) = \sqrt{3}$ ar gyfer $0^\circ \leqslant x \leqslant 360^\circ$.`, R`Solve $2\sin(x + 30^\circ) = \sqrt{3}$ for $0^\circ \leqslant x \leqslant 360^\circ$.`],
            ms: [same(R`$\sin(x + 30^\circ) = \dfrac{\sqrt{3}}{2}$`, 1), same(R`$x + 30^\circ = 60^\circ, 120^\circ$`, 1), same(R`$x = 30^\circ, 90^\circ$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Datryswch $\tan 2x = -1$ ar gyfer $0^\circ \leqslant x \leqslant 180^\circ$.`, R`Solve $\tan 2x = -1$ for $0^\circ \leqslant x \leqslant 180^\circ$.`],
            ms: [[R`$0^\circ \leqslant 2x \leqslant 360^\circ$`, R`$0^\circ \leqslant 2x \leqslant 360^\circ$`, 1], same(R`$2x = 135^\circ, 315^\circ$`, 1), same(R`$x = 67.5^\circ, 157.5^\circ$`, 1)] }] },

      // ===== Q5 (6) Proof =====
      { topic: "proof", q: [R`Mae'r cwestiwn hwn yn ymwneud â phrawf.`, R`This question is about proof.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Mae Eira'n honni bod $n^2 + n + 11$ yn gysefin ar gyfer pob cyfanrif positif $n$. Defnyddiwch wrthenghraifft i ddangos bod yr honiad yn anghywir.`, R`Eira claims that $n^2 + n + 11$ is prime for every positive integer $n$. Use a counter-example to show that the claim is false.`],
            ms: [[R`$n = 10$ (neu $n = 11$)`, R`$n = 10$ (or $n = 11$)`, 1], [R`$100 + 10 + 11 = 121 = 11^2$, nad yw'n gysefin`, R`$100 + 10 + 11 = 121 = 11^2$, which is not prime`, 1]] },
          { l: "(b)", ty: "text", m: 4, q: [R`Profwch drwy ddihysbyddu mai digid olaf sgwâr unrhyw gyfanrif yw $0$, $1$, $4$, $5$, $6$ neu $9$.`, R`Prove by exhaustion that the last digit of the square of any integer is $0$, $1$, $4$, $5$, $6$ or $9$.`],
            ms: [[R`Mae digid olaf $n^2$ yn dibynnu ar ddigid olaf $n$ yn unig`, R`The last digit of $n^2$ depends only on the last digit of $n$`, 1], [R`Ystyried pob digid olaf $0$ i $9$`, R`Consider every last digit $0$ to $9$`, 1], same(R`$0, 1, 4, 9, 6, 5, 6, 9, 4, 1$`, 1), [R`Casgliad: dim ond $0, 1, 4, 5, 6, 9$ sy'n digwydd`, R`Conclusion: only $0, 1, 4, 5, 6, 9$ occur`, 1]] }] },

      // ===== Q6 (10) Differentiation =====
      { topic: "differentiation", q: [R`Hafaliad y gromlin $C$ yw $y = \dfrac{x^3 + 4}{x^2}$, lle mae $x \neq 0$.`, R`The curve $C$ has equation $y = \dfrac{x^3 + 4}{x^2}$, where $x \neq 0$.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Darganfyddwch gyfesurynnau'r pwynt sefydlog ar $C$ a phenderfynwch ei natur.`, R`Find the coordinates of the stationary point on $C$ and determine its nature.`],
            ms: [same(R`$y = x + 4x^{-2}$`, 1), same(R`$\dfrac{dy}{dx} = 1 - 8x^{-3}$`, 1), same(R`$1 - \dfrac{8}{x^3} = 0$, $x^3 = 8$, $x = 2$`, 1), same(R`$(2, 3)$`, 1), same(R`$\dfrac{d^2y}{dx^2} = 24x^{-4}$`, 1), [R`Pan $x = 2$: $\tfrac{24}{16} > 0$, felly isafbwynt`, R`When $x = 2$: $\tfrac{24}{16} > 0$, so a minimum`, 1]] },
          { l: "(b)", ty: "text", m: 4, q: [R`Darganfyddwch hafaliad y tangiad i $C$ yn y pwynt lle mae'r graddiant yn $-7$.`, R`Find the equation of the tangent to $C$ at the point where the gradient is $-7$.`],
            ms: [same(R`$1 - \dfrac{8}{x^3} = -7$`, 1), same(R`$x^3 = 1$, $x = 1$`, 1), [R`Pwynt $(1, 5)$`, R`Point $(1, 5)$`, 1], [R`$y - 5 = -7(x - 1)$, h.y. $y = -7x + 12$`, R`$y - 5 = -7(x - 1)$, i.e. $y = -7x + 12$`, 1]] }] },

      // ===== Q7 (6) Vectors =====
      { topic: "vectors2d", q: [R`Fectorau safle'r pwyntiau $A$ a $B$ yw $\mathbf{a} = 2\mathbf{i} - \mathbf{j}$ a $\mathbf{b} = 6\mathbf{i} + 5\mathbf{j}$.`, R`The points $A$ and $B$ have position vectors $\mathbf{a} = 2\mathbf{i} - \mathbf{j}$ and $\mathbf{b} = 6\mathbf{i} + 5\mathbf{j}$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Darganfyddwch $\overrightarrow{AB}$ ac union werth $|\overrightarrow{AB}|$.`, R`Find $\overrightarrow{AB}$ and the exact value of $|\overrightarrow{AB}|$.`],
            ms: [same(R`$\overrightarrow{AB} = 4\mathbf{i} + 6\mathbf{j}$`, 1), same(R`$|\overrightarrow{AB}| = \sqrt{52} = 2\sqrt{13}$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch yr ongl mae $\overrightarrow{AB}$ yn ei gwneud â'r fector $\mathbf{i}$.`, R`Find the angle that $\overrightarrow{AB}$ makes with the vector $\mathbf{i}$.`],
            a: [["ongl|angle", 56.3, 0.1, "°"]], ms: [same(R`$\tan\theta = \tfrac64$`, 1), same(R`$\theta = 56.3^\circ$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Mae'r pwynt $C$ yn golygu bod $\overrightarrow{AC} = \tfrac14 \overrightarrow{AB}$. Darganfyddwch fector safle $C$.`, R`The point $C$ is such that $\overrightarrow{AC} = \tfrac14 \overrightarrow{AB}$. Find the position vector of $C$.`],
            ms: [same(R`$\mathbf{c} = \mathbf{a} + \tfrac14(4\mathbf{i} + 6\mathbf{j})$`, 1), same(R`$\mathbf{c} = 3\mathbf{i} + \tfrac12\mathbf{j}$`, 1)] }] },

      // ===== Q8 (10) Integration =====
      { topic: "integration", q: [R`Mae'r diagram yn dangos y gromlin $y = 5x - x^2$ a'r llinell $y = x + 3$, sy'n croestorri yn $A$ a $B$.`, R`The diagram shows the curve $y = 5x - x^2$ and the line $y = x + 3$, which intersect at $A$ and $B$.`],
        g: GR({ x: [-0.6, 5.6], y: [-1.2, 7.4], xt: 1, yt: 1, fns: [{ f: (x) => 5 * x - x * x, from: -0.1, to: 5.1, c: 0 }, { f: (x) => x + 3, from: -0.5, to: 4.2, c: 1 }],
          polys: [[[[1, 4]].concat([1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.4, 2.6, 2.8, 3].map((x) => [x, 5 * x - x * x])).concat([[3, 6], [1, 4]]), 0, 0.18]],
          txt: [[0.85, 4.25, "A", 3, "end"], [3.1, 6.45, "B", 3, "start"]] }),
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Darganfyddwch werth $\displaystyle\int_1^4 \left(3\sqrt{x} + \frac{2}{x^2}\right) dx$.`, R`Find the value of $\displaystyle\int_1^4 \left(3\sqrt{x} + \frac{2}{x^2}\right) dx$.`],
            a: [["gwerth|value", 15.5, 0.01, ""]], ms: [same(R`$2x^{3/2}$`, 1), same(R`$- 2x^{-1}$`, 1), same(R`$\left(16 - \tfrac12\right) - (2 - 2)$`, 1), same(R`$= 15.5$`, 1)] },
          { l: "(b)", ty: "num", m: 6, q: [R`Darganfyddwch arwynebedd y rhanbarth sydd wedi'i dywyllu, rhwng y gromlin a'r llinell.`, R`Find the area of the shaded region, between the curve and the line.`],
            a: [["arwynebedd|area", 1.333, 0.005, ""]],
            ms: [[R`$5x - x^2 = x + 3$, felly $x^2 - 4x + 3 = 0$`, R`$5x - x^2 = x + 3$, so $x^2 - 4x + 3 = 0$`, 1], same(R`$x = 1$, $x = 3$`, 1), same(R`$\displaystyle\int_1^3 \left(4x - x^2 - 3\right) dx$`, 1), same(R`$= \left[2x^2 - \tfrac13 x^3 - 3x\right]_1^3$`, 1), same(R`$= 0 - \left(-\tfrac43\right)$`, 1), same(R`$= \tfrac43$`, 1)] }] },

      // ===== Q9 (11) An exponential model =====
      { topic: "explog", q: [R`Mae nifer y bacteria, $N$, mewn diwylliant $t$ awr ar ôl dechrau arbrawf yn cael ei fodelu gan $N = Ab^t$. Pan $t = 2$, $N = 320$. Pan $t = 5$, $N = 2560$.`, R`The number of bacteria, $N$, in a culture $t$ hours after the start of an experiment is modelled by $N = Ab^t$. When $t = 2$, $N = 320$. When $t = 5$, $N = 2560$.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Darganfyddwch werthoedd $A$ a $b$.`, R`Find the values of $A$ and $b$.`],
            a: [["A", 80, 0.01, ""], ["b", 2, 0.001, ""]], ms: [same(R`$Ab^2 = 320$, $Ab^5 = 2560$`, 1), same(R`$b^3 = 8$`, 1), same(R`$b = 2$`, 1), same(R`$A = 80$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Mae gwyddonydd yn plotio $\log_{10} N$ yn erbyn $t$. Esboniwch pam mae'r graff yn llinell syth, a nodwch ei graddiant a'i rhyngdoriad.`, R`A scientist plots $\log_{10} N$ against $t$. Explain why the graph is a straight line, and state its gradient and intercept.`],
            ms: [[R`$\log_{10} N = \log_{10} A + t\log_{10} b$, sydd yn y ffurf $y = mx + c$`, R`$\log_{10} N = \log_{10} A + t\log_{10} b$, which is of the form $y = mx + c$`, 1], [R`Graddiant $\log_{10} 2$, rhyngdoriad $\log_{10} 80$`, R`Gradient $\log_{10} 2$, intercept $\log_{10} 80$`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Darganfyddwch ar ôl faint o amser y bydd $N$ yn cyrraedd $100\,000$, gan roi eich ateb yn gywir i $1$ lle degol.`, R`Find after how long $N$ will reach $100\,000$, giving your answer correct to $1$ decimal place.`],
            a: [["t", 10.3, 0.05, "h"]], ms: [[R`$80 \times 2^t = 100\,000$, felly $2^t = 1250$`, R`$80 \times 2^t = 100\,000$, so $2^t = 1250$`, 1], same(R`$t = \dfrac{\log 1250}{\log 2}$`, 1), same(R`$t = 10.3$`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Rhowch **ddau** reswm pam na fyddai'r model yn ddilys am gyfnod hir iawn.`, R`Give **two** reasons why the model would not be valid for a very long time.`],
            ms: [[R`Byddai'r diwylliant yn rhedeg allan o fwyd / le`, R`The culture would run out of food / space`, 1], [R`Byddai gwastraff yn cronni neu facteria'n marw, felly ni fyddai'r twf yn esbonyddol am byth`, R`Waste would build up or bacteria would die, so growth would not stay exponential`, 1]] }] },

      // ===== Q10 (8) Binomial expansion =====
      { topic: "binomial", q: [R`Mae'r cwestiwn hwn yn ymwneud ag ehangiad $(3 - 2x)^4$.`, R`This question is about the expansion of $(3 - 2x)^4$.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Ehangwch $(3 - 2x)^4$ yn llawn, gan symleiddio pob term.`, R`Expand $(3 - 2x)^4$ fully, simplifying each term.`],
            ms: [[R`Cyfernodau binomaidd $1, 4, 6, 4, 1$ gyda phwerau $3$ a $-2x$`, R`Binomial coefficients $1, 4, 6, 4, 1$ with powers of $3$ and $-2x$`, 1], same(R`$81 - 216x$`, 1), same(R`$+ 216x^2 - 96x^3$`, 1), same(R`$+ 16x^4$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch gyfernod $x^2$ yn ehangiad $(1 + x)(3 - 2x)^4$.`, R`Find the coefficient of $x^2$ in the expansion of $(1 + x)(3 - 2x)^4$.`],
            a: [["cyfernod|coefficient", 0, 0.001, ""]], ms: [same(R`$1 \times 216 + 1 \times (-216)$`, 1), same(R`$= 0$`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Defnyddiwch eich ehangiad, gydag addas werth $x$, i ddarganfod gwerth $2.98^4$ yn gywir i $4$ lle degol.`, R`Use your expansion, with a suitable value of $x$, to find the value of $2.98^4$ correct to $4$ decimal places.`],
            a: [["2.98⁴", 78.8615, 0.0001, ""]], ms: [same(R`$x = 0.01$`, 1), same(R`$81 - 2.16 + 0.0216 - 0.000096 + \ldots = 78.8615$`, 1)] }] },

      // ===== Q11 (8) A repeated root =====
      { topic: "polynomials", q: [R`Mae $f(x) = x^3 + px^2 + qx - 12$, lle mae $p$ a $q$ yn gysonion. Mae $(x + 2)$ a $(x - 3)$ yn ffactorau o $f(x)$.`, R`$f(x) = x^3 + px^2 + qx - 12$, where $p$ and $q$ are constants. $(x + 2)$ and $(x - 3)$ are both factors of $f(x)$.`],
        p: [
          { l: "(a)", ty: "num", m: 5, q: [R`Darganfyddwch werthoedd $p$ a $q$.`, R`Find the values of $p$ and $q$.`],
            a: [["p", 1, 0.001, ""], ["q", -8, 0.001, ""]], ms: [[R`$f(-2) = 0$: $-8 + 4p - 2q - 12 = 0$, felly $2p - q = 10$`, R`$f(-2) = 0$: $-8 + 4p - 2q - 12 = 0$, so $2p - q = 10$`, 1], [R`$f(3) = 0$: $27 + 9p + 3q - 12 = 0$, felly $3p + q = -5$`, R`$f(3) = 0$: $27 + 9p + 3q - 12 = 0$, so $3p + q = -5$`, 1], [R`Datrys yn gydamserol`, R`Solve simultaneously`, 1], same(R`$p = 1$`, 1), same(R`$q = -8$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Ffactoriwch $f(x)$ yn llawn. Disgrifiwch beth sy'n digwydd i graff $y = f(x)$ yn $x = -2$.`, R`Factorise $f(x)$ fully. Describe what happens to the graph of $y = f(x)$ at $x = -2$.`],
            ms: [same(R`$f(x) = (x + 2)(x^2 - x - 6)$`, 1), same(R`$= (x + 2)^2(x - 3)$`, 1), [R`Gwreiddyn ailadroddus: mae'r graff yn cyffwrdd â'r echelin-$x$ yn $x = -2$ (heb ei chroesi)`, R`Repeated root: the graph touches the $x$-axis at $x = -2$ (without crossing it)`, 1]] }] },

      // ===== Q12 (8) Bearings =====
      { topic: "trig1", q: [R`Mae llong yn hwylio $12$ km o harbwr $H$ ar gyfeiriant $070^\circ$ i bwynt $P$, yna $9$ km ar gyfeiriant $160^\circ$ i bwynt $Q$.`, R`A ship sails $12$ km from a harbour $H$ on a bearing of $070^\circ$ to a point $P$, then $9$ km on a bearing of $160^\circ$ to a point $Q$.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Dangoswch fod ongl $HPQ = 90^\circ$, a darganfyddwch y pellter $HQ$.`, R`Show that angle $HPQ = 90^\circ$, and find the distance $HQ$.`],
            a: [["HQ", 15, 0.01, "km"]], ms: [[R`Cyfeiriant o $P$ yn ôl i $H$ yw $250^\circ$; $250^\circ - 160^\circ = 90^\circ$`, R`The bearing from $P$ back to $H$ is $250^\circ$; $250^\circ - 160^\circ = 90^\circ$`, 1], same(R`$HQ^2 = 12^2 + 9^2$`, 1), same(R`$HQ = 15$ km`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch gyfeiriant $Q$ o $H$.`, R`Find the bearing of $Q$ from $H$.`],
            a: [["cyfeiriant|bearing", 106.9, 0.1, "°"]], ms: [same(R`$\tan(\angle PHQ) = \tfrac{9}{12}$`, 1), same(R`$\angle PHQ = 36.9^\circ$`, 1), [R`Cyfeiriant $= 070^\circ + 36.9^\circ = 106.9^\circ$`, R`Bearing $= 070^\circ + 36.9^\circ = 106.9^\circ$`, 1]] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch arwynebedd triongl $HPQ$.`, R`Find the area of triangle $HPQ$.`],
            a: [["arwynebedd|area", 54, 0.01, "km²"]], ms: [same(R`$\tfrac12 \times 12 \times 9$`, 1), same(R`$= 54$ km$^2$`, 1)] }] },

      // ===== Q13 (7) Inequalities and a tangent line =====
      { topic: "quadratics", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Darganfyddwch y set o werthoedd $x$ sy'n bodloni $3x - 5 > 1$ **ac** $x^2 - 7x + 10 < 0$.`, R`Find the set of values of $x$ which satisfy both $3x - 5 > 1$ **and** $x^2 - 7x + 10 < 0$.`],
            ms: [same(R`$x > 2$`, 1), same(R`$(x - 2)(x - 5) < 0$`, 1), same(R`$2 < x < 5$`, 1), [R`Y ddau: $2 < x < 5$`, R`Both: $2 < x < 5$`, 1]] },
          { l: "(b)", ty: "text", m: 3, q: [R`Mae'r llinell $y = mx + 2$ yn dangiad i'r gromlin $y = x^2 + 3$. Darganfyddwch werthoedd posibl $m$.`, R`The line $y = mx + 2$ is a tangent to the curve $y = x^2 + 3$. Find the possible values of $m$.`],
            ms: [same(R`$x^2 - mx + 1 = 0$`, 1), [R`Gwreiddiau hafal: $m^2 - 4 = 0$`, R`Equal roots: $m^2 - 4 = 0$`, 1], same(R`$m = \pm 2$`, 1)] }] },

      // ===== Q14 (7) A reciprocal graph =====
      { topic: "graphs", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r gromlin $y = \dfrac{2}{x - 1} + 3$.`, R`This question is about the curve $y = \dfrac{2}{x - 1} + 3$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Disgrifiwch drawsffurfiadau sy'n mapio graff $y = \dfrac{1}{x}$ ar y gromlin hon.`, R`Describe transformations that map the graph of $y = \dfrac{1}{x}$ onto this curve.`],
            ms: [[R`Estyniad yn baralel i echelin $y$, ffactor graddfa $2$`, R`A stretch parallel to the $y$-axis, scale factor $2$`, 1], [R`Trawsfudiad $\begin{pmatrix} 1 \\ 3 \end{pmatrix}$`, R`A translation $\begin{pmatrix} 1 \\ 3 \end{pmatrix}$`, 1]] },
          { l: "(b)", ty: "text", m: 3, q: [R`Brasluniwch y gromlin, gan nodi hafaliadau'r asymptotau.`, R`Sketch the curve, labelling the equations of the asymptotes.`],
            ms: [[R`Siâp hyperbola cywir yn y ddau gwadrant cywir`, R`Correct hyperbola shape in the correct two quadrants`, 1], same(R`$x = 1$`, 1), same(R`$y = 3$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Darganfyddwch gyfesurynnau'r pwyntiau lle mae'r gromlin yn croesi'r echelinau.`, R`Find the coordinates of the points where the curve crosses the axes.`],
            ms: [same(R`$(0, 1)$`, 1), same(R`$\dfrac{2}{x - 1} = -3 \Rightarrow \left(\tfrac13, 0\right)$`, 1)] }] },

      // ===== Q15 (8) Optimisation =====
      { topic: "differentiation", q: [R`Mae ffermwr yn defnyddio $120$ m o ffens i amgáu cae petryal wrth ymyl afon syth. Nid oes angen ffens ar hyd ochr yr afon. Lled y cae, sy'n berpendicwlar i'r afon, yw $x$ m.`, R`A farmer uses $120$ m of fencing to enclose a rectangular field beside a straight river. No fence is needed along the river side. The width of the field, perpendicular to the river, is $x$ m.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Dangoswch fod arwynebedd y cae, $A$ m$^2$, yn cael ei roi gan $A = 120x - 2x^2$.`, R`Show that the area of the field, $A$ m$^2$, is given by $A = 120x - 2x^2$.`],
            ms: [[R`Hyd yn baralel i'r afon $= 120 - 2x$`, R`Length parallel to the river $= 120 - 2x$`, 1], same(R`$A = x(120 - 2x) = 120x - 2x^2$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch y gwerth $x$ sy'n gwneud yr arwynebedd yn fwyaf.`, R`Find the value of $x$ that makes the area as large as possible.`],
            a: [["x", 30, 0.001, "m"]], ms: [same(R`$\dfrac{dA}{dx} = 120 - 4x$`, 1), same(R`$120 - 4x = 0$`, 1), same(R`$x = 30$`, 1)] },
          { l: "(c)", ty: "text", m: 1, q: [R`Dangoswch mai uchafswm yw hwn.`, R`Show that this is a maximum.`],
            ms: [[R`$\dfrac{d^2A}{dx^2} = -4 < 0$, felly uchafswm`, R`$\dfrac{d^2A}{dx^2} = -4 < 0$, so a maximum`, 1]] },
          { l: "(d)", ty: "num", m: 2, q: [R`Darganfyddwch yr arwynebedd mwyaf, a dimensiynau'r cae.`, R`Find the largest area, and the dimensions of the field.`],
            a: [["arwynebedd|area", 1800, 0.01, "m²"]], ms: [[R`$30$ m wrth $60$ m`, R`$30$ m by $60$ m`, 1], same(R`$A = 1800$ m$^2$`, 1)] }] }
    ]
  });
})();
