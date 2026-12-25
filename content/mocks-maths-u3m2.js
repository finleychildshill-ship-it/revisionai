// Mock exam 2, A2 Maths Unit 3 (Pure Mathematics B). Same format as mocks-physics.js (see the notes at its top).
// Original questions in WJEC style, not WJEC papers. 120 marks, 2 h 30 min. Mixed and uneven: inverse trig, sigma notation
// and convex/concave curves appear this time; parametric differentiation does not. No grade boundaries.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "m3-m2", subj: "maths", unit: "u3", as: false, mins: 150, kit: ["pen", "paper", "calc", "formula"], total: 120,
    t: ["Arholiad ffug 2: U2 Uned 3, Mathemateg Bur B", "Mock exam 2: A2 Unit 3, Pure Mathematics B"],
    qs: [
      // ===== Q1 (6) Proof by contradiction =====
      { topic: "functions", q: [R`Mae'r cwestiwn hwn yn ymwneud â phrawf.`, R`This question is about proof.`],
        p: [{ l: "", ty: "text", m: 6, q: [R`Defnyddiwch brawf drwy wrthddywediad i ddangos nad oes cyfanrifau positif $m$ ac $n$ lle mae $m^2 - n^2 = 2$.`, R`Use proof by contradiction to show that there are no positive integers $m$ and $n$ for which $m^2 - n^2 = 2$.`],
          ms: [[R`Tybio bod cyfanrifau positif $m$, $n$ lle mae $m^2 - n^2 = 2$`, R`Assume there are positive integers $m$, $n$ with $m^2 - n^2 = 2$`, 1], same(R`$(m - n)(m + n) = 2$`, 1), [R`Mae $m - n$ a $m + n$ yn eilrifau neu'n odrifau gyda'i gilydd (mae eu gwahaniaeth, $2n$, yn eilrif)`, R`$m - n$ and $m + n$ are both even or both odd (their difference, $2n$, is even)`, 1], [R`Os yw'r ddau'n eilrif, mae'r lluoswm yn lluosrif o $4$, nid $2$`, R`If both are even, the product is a multiple of $4$, not $2$`, 1], [R`Os yw'r ddau'n odrif, mae'r lluoswm yn odrif, nid $2$`, R`If both are odd, the product is odd, not $2$`, 1], [R`Gwrthddywediad yn y ddau achos, felly nid oes cyfanrifau o'r fath`, R`A contradiction in both cases, so no such integers exist`, 1]] }] },

      // ===== Q2 (8) Inverse trigonometric functions =====
      { topic: "trig2", q: [R`Mae'r cwestiwn hwn yn ymwneud â ffwythiannau trigonometrig gwrthdro.`, R`This question is about inverse trigonometric functions.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Brasluniwch graff $y = \sin^{-1}x$, gan nodi ei barth a'i amrediad.`, R`Sketch the graph of $y = \sin^{-1}x$, stating its domain and range.`],
            ms: [[R`Siâp cywir drwy'r tarddbwynt`, R`Correct shape through the origin`, 1], [R`Parth $-1 \leqslant x \leqslant 1$; amrediad $-\tfrac{\pi}{2} \leqslant y \leqslant \tfrac{\pi}{2}$`, R`Domain $-1 \leqslant x \leqslant 1$; range $-\tfrac{\pi}{2} \leqslant y \leqslant \tfrac{\pi}{2}$`, 1]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Datryswch $2\tan^{-1}x = \dfrac{\pi}{3}$, gan roi union werth $x$.`, R`Solve $2\tan^{-1}x = \dfrac{\pi}{3}$, giving the exact value of $x$.`],
            ms: [same(R`$\tan^{-1}x = \dfrac{\pi}{6}$`, 1), same(R`$x = \dfrac{1}{\sqrt3}$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Darganfyddwch union werth $\sec\left(\tan^{-1}\tfrac34\right)$.`, R`Find the exact value of $\sec\left(\tan^{-1}\tfrac34\right)$.`],
            ms: [[R`Triongl $3$–$4$–$5$: $\cos\theta = \tfrac45$`, R`$3$–$4$–$5$ triangle: $\cos\theta = \tfrac45$`, 1], same(R`$\sec\theta = \tfrac54$`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Dangoswch fod $\tan(\sin^{-1}x) = \dfrac{x}{\sqrt{1 - x^2}}$ ar gyfer $-1 < x < 1$.`, R`Show that $\tan(\sin^{-1}x) = \dfrac{x}{\sqrt{1 - x^2}}$ for $-1 < x < 1$.`],
            ms: [[R`Gadael $\theta = \sin^{-1}x$, felly $\sin\theta = x$ a $\cos\theta = \sqrt{1 - x^2}$ (positif gan fod $-\tfrac\pi2 < \theta < \tfrac\pi2$)`, R`Let $\theta = \sin^{-1}x$, so $\sin\theta = x$ and $\cos\theta = \sqrt{1 - x^2}$ (positive since $-\tfrac\pi2 < \theta < \tfrac\pi2$)`, 1], same(R`$\tan\theta = \dfrac{x}{\sqrt{1 - x^2}}$`, 1)] }] },

      // ===== Q3 (9) Compound angles =====
      { topic: "trig2", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Mae $A$ a $B$ yn onglau llym lle mae $\tan A = \tfrac12$ a $\tan B = \tfrac13$. Dangoswch fod $A + B = \dfrac{\pi}{4}$.`, R`$A$ and $B$ are acute angles with $\tan A = \tfrac12$ and $\tan B = \tfrac13$. Show that $A + B = \dfrac{\pi}{4}$.`],
            ms: [same(R`$\tan(A + B) = \dfrac{\tfrac12 + \tfrac13}{1 - \tfrac16}$`, 1), same(R`$= \dfrac{5/6}{5/6} = 1$`, 1), [R`Mae $A + B$ rhwng $0$ a $\pi$ (ac yn llai na $\tfrac\pi2$), felly $A + B = \tfrac{\pi}{4}$`, R`$A + B$ lies between $0$ and $\pi$ (and is less than $\tfrac\pi2$), so $A + B = \tfrac{\pi}{4}$`, 1]] },
          { l: "(b)", ty: "text", m: 3, q: [R`Darganfyddwch union werth $\cos 75^\circ$.`, R`Find the exact value of $\cos 75^\circ$.`],
            ms: [same(R`$\cos(45^\circ + 30^\circ) = \cos 45^\circ\cos 30^\circ - \sin 45^\circ\sin 30^\circ$`, 1), same(R`$= \dfrac{1}{\sqrt2}\cdot\dfrac{\sqrt3}{2} - \dfrac{1}{\sqrt2}\cdot\dfrac12$`, 1), same(R`$= \dfrac{\sqrt6 - \sqrt2}{4}$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Datryswch $\sin(\theta + 30^\circ) = 2\cos\theta$ ar gyfer $0^\circ \leqslant \theta \leqslant 360^\circ$.`, R`Solve $\sin(\theta + 30^\circ) = 2\cos\theta$ for $0^\circ \leqslant \theta \leqslant 360^\circ$.`],
            ms: [same(R`$\tfrac{\sqrt3}{2}\sin\theta + \tfrac12\cos\theta = 2\cos\theta$`, 1), same(R`$\tan\theta = \sqrt3$`, 1), same(R`$\theta = 60^\circ, 240^\circ$`, 1)] }] },

      // ===== Q4 (10) An exponential function and its inverse =====
      { topic: "functions", q: [R`Mae'r ffwythiant $f$ wedi'i ddiffinio gan $f(x) = e^{2x} - 3$ ar gyfer $x \in \mathbb{R}$.`, R`The function $f$ is defined by $f(x) = e^{2x} - 3$ for $x \in \mathbb{R}$.`],
        p: [
          { l: "(a)", ty: "text", m: 1, q: [R`Nodwch amrediad $f$.`, R`State the range of $f$.`], ms: [same(R`$f(x) > -3$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Darganfyddwch $f^{-1}(x)$ a nodwch ei barth.`, R`Find $f^{-1}(x)$ and state its domain.`],
            ms: [same(R`$y + 3 = e^{2x}$, $x = \tfrac12\ln(y + 3)$`, 1), same(R`$f^{-1}(x) = \tfrac12\ln(x + 3)$`, 1), same(R`$x > -3$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Disgrifiwch ddau drawsffurfiad sy'n mapio graff $y = e^x$ ar graff $y = f(x)$.`, R`Describe two transformations that map the graph of $y = e^x$ onto the graph of $y = f(x)$.`],
            ms: [[R`Estyniad yn baralel i'r echelin-$x$, ffactor graddfa $\tfrac12$`, R`A stretch parallel to the $x$-axis, scale factor $\tfrac12$`, 1], [R`Trawsfudiad $\begin{pmatrix} 0 \\ -3 \end{pmatrix}$`, R`A translation $\begin{pmatrix} 0 \\ -3 \end{pmatrix}$`, 1]] },
          { l: "(d)", ty: "text", m: 4, q: [R`Datryswch $|f(x)| = 2$, gan roi union atebion.`, R`Solve $|f(x)| = 2$, giving exact answers.`],
            ms: [same(R`$e^{2x} - 3 = 2 \Rightarrow e^{2x} = 5$`, 1), same(R`$x = \tfrac12\ln 5$`, 1), same(R`$e^{2x} - 3 = -2 \Rightarrow e^{2x} = 1$`, 1), same(R`$x = 0$`, 1)] }] },

      // ===== Q5 (9) A savings scheme =====
      { topic: "series", q: [R`Mae Dylan yn talu £$500$ i gyfrif cynilo ar ddechrau pob blwyddyn. Mae'r cyfrif yn talu llog cyfansawdd o $4\%$ ar ddiwedd pob blwyddyn.`, R`Dylan pays £$500$ into a savings account at the start of each year. The account pays $4\%$ compound interest at the end of each year.`],
        p: [
          { l: "(a)", ty: "num", m: 5, q: [R`Dangoswch fod y swm yn y cyfrif ar ddiwedd y $10$fed flwyddyn yn £$6243$ i'r bunt agosaf.`, R`Show that the amount in the account at the end of the $10$th year is £$6243$ to the nearest pound.`], a: [["£", 6243, 1, ""]],
            ms: [[R`Mae'r taliad cyntaf yn tyfu i $500 \times 1.04^{10}$, yr olaf i $500 \times 1.04$`, R`The first payment grows to $500 \times 1.04^{10}$, the last to $500 \times 1.04$`, 1], same(R`$500(1.04 + 1.04^2 + \ldots + 1.04^{10})$`, 1), same(R`$= 500 \times \dfrac{1.04(1.04^{10} - 1)}{0.04}$`, 2), same(R`$= 6243.18$`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Darganfyddwch y nifer lleiaf o flynyddoedd cyn bod y swm yn fwy na £$10\,000$.`, R`Find the least number of years before the amount exceeds £$10\,000$.`], a: [["blynyddoedd|years", 15, 0.001, ""]],
            ms: [same(R`$\dfrac{520(1.04^n - 1)}{0.04} > 10\,000$`, 1), same(R`$1.04^n > 1.769$`, 1), same(R`$n > \dfrac{\ln 1.769}{\ln 1.04} = 14.5$`, 1), same(R`$n = 15$`, 1)] }] },

      // ===== Q6 (6) Sigma notation =====
      { topic: "series", q: [R`Darganfyddwch werth pob un o'r canlynol.`, R`Find the value of each of the following.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`$\displaystyle\sum_{r=1}^{20}(3r - 2)$`, R`$\displaystyle\sum_{r=1}^{20}(3r - 2)$`], a: [["swm|sum", 590, 0.001, ""]],
            ms: [[R`Cyfres rifyddol: $a = 1$, $l = 58$, $n = 20$`, R`Arithmetic series: $a = 1$, $l = 58$, $n = 20$`, 1], same(R`$S = \tfrac{20}{2}(1 + 58)$`, 1), same(R`$= 590$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`$\displaystyle\sum_{r=1}^{\infty} 5(0.8)^r$`, R`$\displaystyle\sum_{r=1}^{\infty} 5(0.8)^r$`], a: [["swm|sum", 20, 0.001, ""]],
            ms: [[R`Cyfres geometrig: $a = 4$, $r = 0.8$`, R`Geometric series: $a = 4$, $r = 0.8$`, 1], same(R`$S_\infty = \dfrac{4}{1 - 0.8}$`, 1), same(R`$= 20$`, 1)] }] },

      // ===== Q7 (10) Implicit differentiation =====
      { topic: "diff2", q: [R`Hafaliad cromlin yw $x^3 + y^3 = 6xy$.`, R`A curve has equation $x^3 + y^3 = 6xy$.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Dangoswch fod y pwynt $(3, 3)$ ar y gromlin a darganfyddwch y graddiant yno.`, R`Show that the point $(3, 3)$ lies on the curve and find the gradient there.`],
            ms: [same(R`$27 + 27 = 54 = 6 \times 9$`, 1), same(R`$3x^2 + 3y^2\dfrac{dy}{dx} = 6y + 6x\dfrac{dy}{dx}$`, 2), same(R`$\dfrac{dy}{dx} = \dfrac{2y - x^2}{y^2 - 2x}$`, 1), same(R`$(3, 3)$: $\dfrac{6 - 9}{9 - 6} = -1$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Darganfyddwch hafaliad y normal i'r gromlin yn $(3, 3)$.`, R`Find the equation of the normal to the curve at $(3, 3)$.`],
            ms: [[R`Graddiant y normal $= 1$`, R`Gradient of the normal $= 1$`, 1], same(R`$y = x$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Darganfyddwch gyfesurynnau'r pwynt ar y gromlin, ac eithrio'r tarddbwynt, lle mae'r tangiad yn llorweddol. Rhowch eich atebion yn gywir i $3$ ffigur ystyrlon.`, R`Find the coordinates of the point on the curve, other than the origin, where the tangent is horizontal. Give your answers correct to $3$ significant figures.`],
            ms: [same(R`$2y = x^2$`, 1), same(R`$x^3 + \dfrac{x^6}{8} = 3x^3 \Rightarrow x^3 = 16$`, 1), same(R`$(2.52, 3.17)$`, 1)] }] },

      // ===== Q8 (8) Convex and concave =====
      { topic: "diff2", q: [R`Mae $f(x) = x^4 - 6x^2 + 5$.`, R`$f(x) = x^4 - 6x^2 + 5$.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Darganfyddwch gyfesurynnau pwyntiau sefydlog $y = f(x)$ a phenderfynwch eu natur.`, R`Find the coordinates of the stationary points of $y = f(x)$ and determine their nature.`],
            ms: [same(R`$f'(x) = 4x^3 - 12x = 4x(x^2 - 3)$`, 1), [R`$(0, 5)$ uchafbwynt`, R`$(0, 5)$ maximum`, 1], [R`$(\pm\sqrt3, -4)$ isafbwyntiau`, R`$(\pm\sqrt3, -4)$ minima`, 1]] },
          { l: "(b)", ty: "text", m: 3, q: [R`Darganfyddwch gyfesurynnau pwyntiau ffurfdro'r gromlin.`, R`Find the coordinates of the points of inflection of the curve.`],
            ms: [same(R`$f''(x) = 12x^2 - 12$`, 1), same(R`$f''(x) = 0 \Rightarrow x = \pm 1$`, 1), [R`$(\pm 1, 0)$, ac mae $f''$ yn newid arwydd yno`, R`$(\pm 1, 0)$, and $f''$ changes sign there`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Nodwch y cyfyngau lle mae'r gromlin yn geugrwm.`, R`State the intervals in which the curve is concave.`],
            ms: [[R`Ceugrwm pan mae $f''(x) < 0$`, R`Concave when $f''(x) < 0$`, 1], same(R`$-1 < x < 1$`, 1)] }] },

      // ===== Q9 (9) Trigonometric integrals =====
      { topic: "int2", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Darganfyddwch $\displaystyle\int \sin^2 x\,dx$.`, R`Find $\displaystyle\int \sin^2 x\,dx$.`],
            ms: [same(R`$\sin^2 x = \tfrac12(1 - \cos 2x)$`, 1), same(R`$\tfrac12 x - \tfrac14\sin 2x$`, 1), same(R`$+ c$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Darganfyddwch union werth $\displaystyle\int_0^{\pi/4} \tan^2 x\,dx$.`, R`Find the exact value of $\displaystyle\int_0^{\pi/4} \tan^2 x\,dx$.`],
            ms: [same(R`$\tan^2 x = \sec^2 x - 1$`, 1), same(R`$\left[\tan x - x\right]_0^{\pi/4}$`, 1), same(R`$= 1 - \dfrac{\pi}{4}$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Darganfyddwch $\displaystyle\int x\sin x\,dx$.`, R`Find $\displaystyle\int x\sin x\,dx$.`],
            ms: [same(R`$u = x$, $v = -\cos x$`, 1), same(R`$-x\cos x + \displaystyle\int \cos x\,dx$`, 1), same(R`$= -x\cos x + \sin x + c$`, 1)] }] },

      // ===== Q10 (10) Areas =====
      { topic: "int2", q: [R`Mae'r cwestiwn hwn yn ymwneud ag arwynebeddau.`, R`This question is about areas.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Darganfyddwch union arwynebedd y rhanbarth sydd wedi'i amgáu gan y gromlin $y = \dfrac{4}{x}$ a'r llinell $x + y = 5$.`, R`Find the exact area of the region enclosed by the curve $y = \dfrac{4}{x}$ and the line $x + y = 5$.`],
            ms: [same(R`$\dfrac{4}{x} = 5 - x \Rightarrow x^2 - 5x + 4 = 0$`, 1), same(R`$x = 1$, $x = 4$`, 1), same(R`$\displaystyle\int_1^4 \left(5 - x - \frac{4}{x}\right) dx$`, 1), same(R`$= \left[5x - \tfrac12 x^2 - 4\ln x\right]_1^4$`, 1), same(R`$= (12 - 4\ln 4) - 4.5$`, 1), same(R`$= 7.5 - 8\ln 2$`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Mae cromlin wedi'i diffinio gan $x = t^2$, $y = 2t$, $t \geqslant 0$. Darganfyddwch yr arwynebedd rhwng y gromlin, yr echelin-$x$ a'r llinell $x = 4$.`, R`A curve is defined by $x = t^2$, $y = 2t$, $t \geqslant 0$. Find the area between the curve, the $x$-axis and the line $x = 4$.`],
            a: [["arwynebedd|area", 5.333, 0.005, ""]], ms: [same(R`$\displaystyle\int y\frac{dx}{dt}\,dt = \int 2t \cdot 2t\,dt$`, 1), [R`Terfynau $t = 0$ i $t = 2$`, R`Limits $t = 0$ to $t = 2$`, 1], same(R`$\left[\tfrac43 t^3\right]_0^2$`, 1), same(R`$= \tfrac{32}{3}$`, 1)] }] },

      // ===== Q11 (8) Fixed-point iteration =====
      { topic: "numerical", q: [R`Mae gan yr hafaliad $e^x + x^2 - 4 = 0$ un gwreiddyn positif $\alpha$.`, R`The equation $e^x + x^2 - 4 = 0$ has one positive root $\alpha$.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Defnyddiwch yr iteriad $x_{n+1} = \ln(4 - x_n^2)$ gyda $x_0 = 1$ i ddarganfod $x_1$, $x_2$ ac $x_3$, yn gywir i $4$ lle degol.`, R`Use the iteration $x_{n+1} = \ln(4 - x_n^2)$ with $x_0 = 1$ to find $x_1$, $x_2$ and $x_3$, correct to $4$ decimal places.`],
            ms: [same(R`$x_1 = 1.0986$`, 1), same(R`$x_2 = 1.0271$`, 1), same(R`$x_3 = 1.0801$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Dangoswch fod $\alpha = 1.058$ yn gywir i $3$ lle degol.`, R`Show that $\alpha = 1.058$ correct to $3$ decimal places.`],
            ms: [same(R`$g(x) = e^x + x^2 - 4$: $g(1.0575) < 0$, $g(1.0585) > 0$`, 1), [R`Newid arwydd, felly $1.0575 < \alpha < 1.0585$`, R`Change of sign, so $1.0575 < \alpha < 1.0585$`, 1]] },
          { l: "(c)", ty: "text", m: 3, q: [R`Mae Siân yn defnyddio'r iteriad $x_{n+1} = \sqrt{4 - e^{x_n}}$ gyda $x_0 = 1$. Disgrifiwch beth sy'n digwydd, a'i esbonio.`, R`Siân uses the iteration $x_{n+1} = \sqrt{4 - e^{x_n}}$ with $x_0 = 1$. Describe what happens, and explain it.`],
            ms: [same(R`$1.132, 0.947, 1.192, 0.841, \ldots$`, 1), [R`Mae'r gwerthau'n osgiliadu ac yn symud ymhellach oddi wrth $\alpha$ (dargyfeirio), ac yn y pen draw mae $4 - e^x < 0$`, R`The values oscillate and move further from $\alpha$ (diverge), and eventually $4 - e^x < 0$`, 1], [R`Oherwydd $|g'(\alpha)| > 1$ ar gyfer y ffwythiant hwn`, R`Because $|g'(\alpha)| > 1$ for this function`, 1]] }] },

      // ===== Q12 (8) Partial fractions with a repeated factor =====
      { topic: "int2", q: [R`Mae'r cwestiwn hwn yn ymwneud â $\dfrac{x + 5}{(x - 1)(x + 1)^2}$.`, R`This question is about $\dfrac{x + 5}{(x - 1)(x + 1)^2}$.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Mynegwch $\dfrac{x + 5}{(x - 1)(x + 1)^2}$ mewn ffracsiynau rhannol.`, R`Express $\dfrac{x + 5}{(x - 1)(x + 1)^2}$ in partial fractions.`],
            ms: [same(R`$x + 5 \equiv A(x + 1)^2 + B(x - 1)(x + 1) + C(x - 1)$`, 1), same(R`$A = \tfrac32$, $C = -2$`, 1), same(R`$B = -\tfrac32$`, 1), same(R`$\dfrac{3}{2(x - 1)} - \dfrac{3}{2(x + 1)} - \dfrac{2}{(x + 1)^2}$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Darganfyddwch union werth $\displaystyle\int_2^3 \frac{x + 5}{(x - 1)(x + 1)^2}\,dx$.`, R`Find the exact value of $\displaystyle\int_2^3 \frac{x + 5}{(x - 1)(x + 1)^2}\,dx$.`],
            ms: [same(R`$\left[\tfrac32\ln(x - 1) - \tfrac32\ln(x + 1) + \dfrac{2}{x + 1}\right]_2^3$`, 2), same(R`$= \left(\tfrac32\ln 2 - \tfrac32\ln 4 + \tfrac12\right) - \left(-\tfrac32\ln 3 + \tfrac23\right)$`, 1), same(R`$= \tfrac32\ln\tfrac32 - \tfrac16$`, 1)] }] },

      // ===== Q13 (8) Exponentials and trigonometric derivatives =====
      { topic: "diff2", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Mae'r tangiad i'r gromlin $y = 3^x$ yn y pwynt $P$ yn mynd drwy'r tarddbwynt. Darganfyddwch gyfesuryn-$x$ $P$, yn gywir i $3$ lle degol.`, R`The tangent to the curve $y = 3^x$ at the point $P$ passes through the origin. Find the $x$-coordinate of $P$, correct to $3$ decimal places.`],
            ms: [same(R`$\dfrac{dy}{dx} = 3^x\ln 3$`, 1), [R`Gadael $P = (a, 3^a)$; graddiant $OP = \dfrac{3^a}{a}$`, R`Let $P = (a, 3^a)$; gradient $OP = \dfrac{3^a}{a}$`, 1], same(R`$\dfrac{3^a}{a} = 3^a\ln 3$`, 1), same(R`$a = \dfrac{1}{\ln 3}$`, 1), same(R`$a = 0.910$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Differwch (i) $\ln(\sin x)$ a (ii) $e^{\cos x}$ mewn perthynas ag $x$.`, R`Differentiate (i) $\ln(\sin x)$ and (ii) $e^{\cos x}$ with respect to $x$.`],
            ms: [same(R`(i) $\dfrac{\cos x}{\sin x} = \cot x$`, 1), same(R`(ii) $-\sin x\,e^{\cos x}$`, 2)] }] },

      // ===== Q14 (6) A binomial expansion =====
      { topic: "series", q: [R`Mae'r cwestiwn hwn yn ymwneud ag ehangiad $\sqrt{4 + x}$.`, R`This question is about the expansion of $\sqrt{4 + x}$.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Ehangwch $\sqrt{4 + x}$ mewn pwerau esgynnol o $x$ hyd at y term mewn $x^2$.`, R`Expand $\sqrt{4 + x}$ in ascending powers of $x$ up to the term in $x^2$.`],
            ms: [same(R`$2\left(1 + \tfrac{x}{4}\right)^{1/2}$`, 1), same(R`$2\left(1 + \tfrac{x}{8} - \tfrac{x^2}{128}\right)$`, 1), same(R`$= 2 + \tfrac{x}{4}$`, 1), same(R`$- \tfrac{x^2}{64}$`, 1)] },
          { l: "(b)", ty: "text", m: 1, q: [R`Nodwch amrediad gwerthoedd $x$ lle mae'r ehangiad yn ddilys.`, R`State the range of values of $x$ for which the expansion is valid.`], ms: [same(R`$|x| < 4$`, 1)] },
          { l: "(c)", ty: "num", m: 1, q: [R`Defnyddiwch eich ehangiad i amcangyfrif $\sqrt{4.04}$ i $6$ lle degol.`, R`Use your expansion to estimate $\sqrt{4.04}$ to $6$ decimal places.`], a: [["√4.04", 2.009975, 0.0000005, ""]],
            ms: [same(R`$2 + 0.01 - 0.000025 = 2.009975$`, 1)] }] },

      // ===== Q15 (5) A small-angle approximation =====
      { topic: "trig2", q: [R`Mae $\theta$ yn ongl fach, mewn radianau.`, R`$\theta$ is a small angle, in radians.`],
        p: [{ l: "", ty: "num", m: 5, q: [R`Defnyddiwch frasamcanion ongl fach i ddarganfod amcangyfrif o'r datrysiad bach positif i $3\cos\theta + 2\sin\theta = 3.04$.`, R`Use small-angle approximations to find an estimate of the small positive solution of $3\cos\theta + 2\sin\theta = 3.04$.`],
          a: [["θ", 0.0203, 0.0002, "rad"]], ms: [same(R`$3\left(1 - \tfrac{\theta^2}{2}\right) + 2\theta = 3.04$`, 2), same(R`$1.5\theta^2 - 2\theta + 0.04 = 0$`, 1), same(R`$\theta = \dfrac{2 - \sqrt{4 - 0.24}}{3}$`, 1), same(R`$\theta = 0.0203$`, 1)] }] }
    ]
  });
})();
