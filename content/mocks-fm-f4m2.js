// Mock exam 2, A2 Further Maths Unit 4 (Further Pure Mathematics B). Same format as mocks-physics.js (see its notes).
// Original questions in WJEC style, not WJEC papers. 120 marks, 2 h 30 min. Mixed and uneven: Maclaurin series twice,
// polar curves and systems of planes appear; nth roots only as roots of unity. No grade boundaries.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "f4-m2", subj: "fmaths", unit: "f4", as: false, mins: 150, kit: ["pen", "paper", "calc", "formula"], total: 120,
    t: ["Arholiad ffug 2: U2 Uned 4, Mathemateg Bur Bellach B", "Mock exam 2: A2 Unit 4, Further Pure Mathematics B"],
    qs: [
      // ===== Q1 (8) Maclaurin series by differentiation =====
      { topic: "fp-maclaurin", q: [R`Mae $f(x) = \ln(\cos x)$, $-\dfrac{\pi}{2} < x < \dfrac{\pi}{2}$.`, R`$f(x) = \ln(\cos x)$, $-\dfrac{\pi}{2} < x < \dfrac{\pi}{2}$.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Drwy differu, dangoswch mai cyfres Maclaurin $f(x)$ hyd at y term mewn $x^4$ yw $-\dfrac{x^2}{2} - \dfrac{x^4}{12}$.`, R`By differentiation, show that the Maclaurin series for $f(x)$ up to the term in $x^4$ is $-\dfrac{x^2}{2} - \dfrac{x^4}{12}$.`],
            ms: [same(R`$f'(x) = -\tan x$`, 1), same(R`$f''(x) = -\sec^2 x$`, 1), same(R`$f'''(x) = -2\sec^2 x\tan x$`, 1), same(R`$f^{(4)}(x) = -2\sec^4 x - 4\sec^2 x\tan^2 x$`, 1), same(R`$f(0) = 0$, $f'(0) = 0$, $f''(0) = -1$, $f'''(0) = 0$, $f^{(4)}(0) = -2$`, 1), same(R`$-\dfrac{x^2}{2!} - \dfrac{2x^4}{4!} = -\dfrac{x^2}{2} - \dfrac{x^4}{12}$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Defnyddiwch y gyfres i amcangyfrif $\ln(\cos 0.2)$, yn gywir i $6$ lle degol.`, R`Use the series to estimate $\ln(\cos 0.2)$, correct to $6$ decimal places.`], a: [["amcangyfrif|estimate", -0.020133, 0.0000005, ""]],
            ms: [same(R`$-\dfrac{0.04}{2} - \dfrac{0.0016}{12}$`, 1), same(R`$= -0.020133$`, 1)] }] },

      // ===== Q2 (10) Powers of sine =====
      { topic: "fp-demoivre", q: [R`Mae $z = \cos\theta + i\sin\theta$.`, R`$z = \cos\theta + i\sin\theta$.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Gan ddefnyddio $z - \dfrac1z = 2i\sin\theta$, dangoswch fod $\sin^3\theta = \dfrac{3\sin\theta - \sin 3\theta}{4}$.`, R`Using $z - \dfrac1z = 2i\sin\theta$, show that $\sin^3\theta = \dfrac{3\sin\theta - \sin 3\theta}{4}$.`],
            ms: [same(R`$\left(z - \dfrac1z\right)^3 = z^3 - 3z + \dfrac3z - \dfrac{1}{z^3}$`, 2), same(R`$= \left(z^3 - \dfrac{1}{z^3}\right) - 3\left(z - \dfrac1z\right)$`, 1), same(R`$(2i\sin\theta)^3 = 2i\sin 3\theta - 6i\sin\theta$`, 1), same(R`$-8i\sin^3\theta = 2i\sin 3\theta - 6i\sin\theta$`, 1), same(R`$\sin^3\theta = \dfrac{3\sin\theta - \sin 3\theta}{4}$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Felly darganfyddwch union werth $\displaystyle\int_0^{\pi/2} \sin^3\theta\,d\theta$.`, R`Hence find the exact value of $\displaystyle\int_0^{\pi/2} \sin^3\theta\,d\theta$.`],
            ms: [same(R`$\dfrac14\displaystyle\int_0^{\pi/2} (3\sin\theta - \sin 3\theta)\,d\theta$`, 1), same(R`$= \dfrac14\left[-3\cos\theta + \tfrac13\cos 3\theta\right]_0^{\pi/2}$`, 1), same(R`$= \dfrac14\left[0 - \left(-3 + \tfrac13\right)\right]$`, 1), same(R`$= \dfrac23$`, 1)] }] },

      // ===== Q3 (10) Roots of unity =====
      { topic: "fp-nroots", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r hafaliad $z^5 = 1$.`, R`This question is about the equation $z^5 = 1$.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Datryswch $z^5 = 1$, gan roi eich atebion yn y ffurf $e^{i\theta}$, $-\pi < \theta \leqslant \pi$.`, R`Solve $z^5 = 1$, giving your answers in the form $e^{i\theta}$, $-\pi < \theta \leqslant \pi$.`],
            ms: [same(R`$z = e^{2k\pi i/5}$`, 1), same(R`$1$, $e^{\pm 2\pi i/5}$`, 1), same(R`$e^{\pm 4\pi i/5}$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Esboniwch pam mae swm y pum gwreiddyn yn sero.`, R`Explain why the sum of the five roots is zero.`],
            ms: [[R`Maen nhw'n wreiddiau $z^5 - 1 = 0$, lle mae cyfernod $z^4$ yn sero`, R`They are the roots of $z^5 - 1 = 0$, in which the coefficient of $z^4$ is zero`, 1], [R`Swm y gwreiddiau $= -\dfrac{0}{1} = 0$ (neu: maen nhw'n gymesur o gwmpas y tarddbwynt)`, R`Sum of roots $= -\dfrac{0}{1} = 0$ (or: they are symmetric about the origin)`, 1]] },
          { l: "(c)", ty: "text", m: 3, q: [R`Felly dangoswch fod $\cos\dfrac{2\pi}{5} + \cos\dfrac{4\pi}{5} = -\dfrac12$.`, R`Hence show that $\cos\dfrac{2\pi}{5} + \cos\dfrac{4\pi}{5} = -\dfrac12$.`],
            ms: [[R`Cymryd y rhan real: $1 + 2\cos\tfrac{2\pi}{5} + 2\cos\tfrac{4\pi}{5} = 0$`, R`Take the real part: $1 + 2\cos\tfrac{2\pi}{5} + 2\cos\tfrac{4\pi}{5} = 0$`, 2], same(R`$\cos\tfrac{2\pi}{5} + \cos\tfrac{4\pi}{5} = -\tfrac12$`, 1)] },
          { l: "(d)", ty: "num", m: 2, q: [R`Mae'r gwreiddiau'n ffurfio pentagon rheolaidd ar ddiagram Argand. Darganfyddwch ei berimedr.`, R`The roots form a regular pentagon on an Argand diagram. Find its perimeter.`], a: [["perimedr|perimeter", 5.878, 0.002, ""]],
            ms: [[R`Hyd ochr $= 2\sin\dfrac{\pi}{5}$`, R`Side length $= 2\sin\dfrac{\pi}{5}$`, 1], same(R`$10\sin\dfrac{\pi}{5} = 5.878$`, 1)] }] },

      // ===== Q4 (10) Hyperbolic functions =====
      { topic: "fp-hyp", q: [R`Mae'r cwestiwn hwn yn ymwneud â ffwythiannau hyperbolig.`, R`This question is about hyperbolic functions.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Profwch fod $\sinh^{-1}x = \ln\left(x + \sqrt{x^2 + 1}\right)$.`, R`Prove that $\sinh^{-1}x = \ln\left(x + \sqrt{x^2 + 1}\right)$.`],
            ms: [same(R`$y = \sinh^{-1}x \Rightarrow x = \dfrac{e^y - e^{-y}}{2}$`, 1), same(R`$e^{2y} - 2xe^y - 1 = 0$`, 1), same(R`$e^y = x \pm \sqrt{x^2 + 1}$`, 1), [R`Rhaid i $e^y > 0$, felly'r arwydd positif: $y = \ln\left(x + \sqrt{x^2 + 1}\right)$`, R`$e^y > 0$, so take the positive sign: $y = \ln\left(x + \sqrt{x^2 + 1}\right)$`, 1]] },
          { l: "(b)", ty: "text", m: 4, q: [R`Datryswch $2\cosh 2x - 5\sinh x = 5$, gan roi eich atebion yn gywir i $3$ lle degol.`, R`Solve $2\cosh 2x - 5\sinh x = 5$, giving your answers correct to $3$ decimal places.`],
            ms: [same(R`$2(1 + 2\sinh^2 x) - 5\sinh x = 5$`, 1), same(R`$4\sinh^2 x - 5\sinh x - 3 = 0$`, 1), [R`$\sinh x = 1.693$ neu $-0.443$`, R`$\sinh x = 1.693$ or $-0.443$`, 1], same(R`$x = 1.297$, $x = -0.430$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Darganfyddwch $\displaystyle\int \sinh^2 x\,dx$.`, R`Find $\displaystyle\int \sinh^2 x\,dx$.`],
            ms: [same(R`$\sinh^2 x = \tfrac12(\cosh 2x - 1)$`, 1), same(R`$\tfrac14\sinh 2x - \tfrac12 x + c$`, 1)] }] },

      // ===== Q5 (11) Three planes =====
      { topic: "fp-mat3", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r hafaliadau $$x + y + z = 3,\qquad 2x - y + 3z = 4,\qquad 3x + 4z = k.$$`, R`This question is about the equations $$x + y + z = 3,\qquad 2x - y + 3z = 4,\qquad 3x + 4z = k.$$`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Dangoswch fod penderfynyn y matrics cyfernodau'n sero, a nodwch beth mae hyn yn ei olygu ar gyfer yr hafaliadau.`, R`Show that the determinant of the matrix of coefficients is zero, and state what this means for the equations.`],
            ms: [same(R`$1(-4 - 0) - 1(8 - 9) + 1(0 + 3)$`, 1), same(R`$= 0$`, 1), [R`Nid oes datrysiad unigryw: naill ai dim datrysiad neu nifer anfeidraidd`, R`There is no unique solution: either no solutions or infinitely many`, 1]] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch werth $k$ lle mae'r hafaliadau'n gyson.`, R`Find the value of $k$ for which the equations are consistent.`], a: [["k", 7, 0.001, ""]],
            ms: [same(R`$(1) + (2)$: $3x + 4z = 7$`, 2), same(R`$k = 7$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Ar gyfer y gwerth hwn o $k$, darganfyddwch y datrysiad cyffredinol yn nhermau paramedr $\lambda$.`, R`For this value of $k$, find the general solution in terms of a parameter $\lambda$.`],
            ms: [same(R`$z = \lambda$`, 1), same(R`$x = \dfrac{7 - 4\lambda}{3}$`, 1), same(R`$y = \dfrac{2 + \lambda}{3}$`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Disgrifiwch y sefyllfa geometrig pan mae $k = 7$ a phan mae $k \neq 7$.`, R`Describe the geometrical situation when $k = 7$ and when $k \neq 7$.`],
            ms: [[R`$k = 7$: mae'r tri phlân yn cyfarfod mewn un llinell gyffredin`, R`$k = 7$: the three planes meet in a single common line`, 1], [R`$k \neq 7$: dim pwynt cyffredin; mae'r planau'n ffurfio prism triongl`, R`$k \neq 7$: no common point; the planes form a triangular prism`, 1]] }] },

      // ===== Q6 (10) Inverse functions in calculus =====
      { topic: "fp-invtrig", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Differwch $\tan^{-1}(e^x)$ mewn perthynas ag $x$.`, R`Differentiate $\tan^{-1}(e^x)$ with respect to $x$.`],
            ms: [same(R`$\dfrac{1}{1 + (e^x)^2} \times e^x$`, 1), same(R`$= \dfrac{e^x}{1 + e^{2x}}$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Darganfyddwch union werth $\displaystyle\int_0^2 \frac{1}{\sqrt{x^2 + 4}}\,dx$ ar ffurf logarithm.`, R`Find the exact value of $\displaystyle\int_0^2 \frac{1}{\sqrt{x^2 + 4}}\,dx$ in logarithmic form.`],
            ms: [same(R`$\left[\sinh^{-1}\tfrac{x}{2}\right]_0^2$`, 1), same(R`$= \sinh^{-1}1$`, 1), same(R`$= \ln\left(1 + \sqrt2\right)$`, 1)] },
          { l: "(c)", ty: "text", m: 5, q: [R`Defnyddiwch yr amnewidiad $x = 2\sinh u$ i ddarganfod union werth $\displaystyle\int_0^2 \sqrt{x^2 + 4}\,dx$.`, R`Use the substitution $x = 2\sinh u$ to find the exact value of $\displaystyle\int_0^2 \sqrt{x^2 + 4}\,dx$.`],
            ms: [same(R`$dx = 2\cosh u\,du$, $\sqrt{x^2 + 4} = 2\cosh u$`, 1), same(R`$\displaystyle\int 4\cosh^2 u\,du = \int 2(1 + \cosh 2u)\,du$`, 1), same(R`$= \left[2u + \sinh 2u\right] = \left[2u + 2\sinh u\cosh u\right]$`, 1), [R`Terfynau $u = 0$ i $u = \sinh^{-1}1$, lle $\sinh u = 1$, $\cosh u = \sqrt2$`, R`Limits $u = 0$ to $u = \sinh^{-1}1$, where $\sinh u = 1$, $\cosh u = \sqrt2$`, 1], same(R`$= 2\ln\left(1 + \sqrt2\right) + 2\sqrt2$`, 1)] }] },

      // ===== Q7 (10) Volume about the y-axis and a mean value =====
      { topic: "fp-calc", q: [R`Mae'r rhanbarth $R$ wedi'i ffinio gan y gromlin $y = \ln x$, yr echelin-$x$ a'r llinell $x = e$.`, R`The region $R$ is bounded by the curve $y = \ln x$, the $x$-axis and the line $x = e$.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Darganfyddwch union gyfaint y solid sy'n cael ei gynhyrchu pan mae $R$ yn cael ei gylchdroi drwy $2\pi$ radian o gwmpas yr echelin-$y$.`, R`Find the exact volume of the solid generated when $R$ is rotated through $2\pi$ radians about the $y$-axis.`],
            ms: [[R`Silindr â radiws $e$ ac uchder $1$, heb y solid y tu mewn i'r gromlin`, R`A cylinder of radius $e$ and height $1$, minus the solid inside the curve`, 1], same(R`$x = e^y$, $\pi\displaystyle\int_0^1 x^2\,dy = \pi\int_0^1 e^{2y}\,dy$`, 1), same(R`$= \dfrac{\pi}{2}(e^2 - 1)$`, 1), same(R`$V = \pi e^2 - \dfrac{\pi}{2}(e^2 - 1)$`, 2), same(R`$= \dfrac{\pi}{2}(e^2 + 1)$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Darganfyddwch union werth cymedrig $\ln x$ dros y cyfwng $[1, e]$.`, R`Find the exact mean value of $\ln x$ over the interval $[1, e]$.`],
            ms: [same(R`$\displaystyle\int \ln x\,dx = x\ln x - x$`, 2), same(R`$\displaystyle\int_1^e \ln x\,dx = (e - e) - (0 - 1) = 1$`, 1), same(R`$\dfrac{1}{e - 1}$`, 1)] }] },

      // ===== Q8 (12) A damped forced oscillation =====
      { topic: "fp-de2", q: [R`Mae dadleoliad, $x$, gronyn ar amser $t$ yn bodloni $\dfrac{d^2x}{dt^2} + 2\dfrac{dx}{dt} + 5x = 10\cos t$. Pan $t = 0$, $x = 0$ a $\dfrac{dx}{dt} = 0$.`, R`The displacement, $x$, of a particle at time $t$ satisfies $\dfrac{d^2x}{dt^2} + 2\dfrac{dx}{dt} + 5x = 10\cos t$. When $t = 0$, $x = 0$ and $\dfrac{dx}{dt} = 0$.`],
        p: [
          { l: "(a)", ty: "text", m: 7, q: [R`Darganfyddwch y datrysiad cyffredinol.`, R`Find the general solution.`],
            ms: [same(R`$m^2 + 2m + 5 = 0$, $m = -1 \pm 2i$`, 1), same(R`$x_c = e^{-t}(A\cos 2t + B\sin 2t)$`, 1), same(R`$x_p = a\cos t + b\sin t$`, 1), same(R`$(4a + 2b)\cos t + (4b - 2a)\sin t = 10\cos t$`, 1), same(R`$4a + 2b = 10$, $4b - 2a = 0$`, 1), same(R`$a = 2$, $b = 1$`, 1), same(R`$x = e^{-t}(A\cos 2t + B\sin 2t) + 2\cos t + \sin t$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Darganfyddwch y datrysiad arbennig.`, R`Find the particular solution.`],
            ms: [same(R`$A + 2 = 0 \Rightarrow A = -2$`, 1), same(R`$\dot x(0) = -A + 2B + 1 = 0 \Rightarrow B = -\tfrac32$`, 1), same(R`$x = -e^{-t}\left(2\cos 2t + \tfrac32\sin 2t\right) + 2\cos t + \sin t$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Disgrifiwch fudiant y gronyn ar gyfer gwerthoedd mawr $t$.`, R`Describe the motion of the particle for large values of $t$.`],
            ms: [[R`Mae'r term $e^{-t}$ yn mynd i sero`, R`The $e^{-t}$ term tends to zero`, 1], [R`Osgiliad â chyfnod $2\pi$ ac osgled $\sqrt{2^2 + 1^2} = \sqrt5$`, R`An oscillation with period $2\pi$ and amplitude $\sqrt{2^2 + 1^2} = \sqrt5$`, 1]] }] },

      // ===== Q9 (9) An integrating factor with trigonometry =====
      { topic: "fp-de1", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r hafaliad differol $\dfrac{dy}{dx} + y\tan x = \cos^2 x$, $-\dfrac{\pi}{2} < x < \dfrac{\pi}{2}$.`, R`This question is about the differential equation $\dfrac{dy}{dx} + y\tan x = \cos^2 x$, $-\dfrac{\pi}{2} < x < \dfrac{\pi}{2}$.`],
        p: [
          { l: "(a)", ty: "text", m: 7, q: [R`Darganfyddwch y datrysiad lle mae $y = 2$ pan $x = 0$.`, R`Find the solution for which $y = 2$ when $x = 0$.`],
            ms: [same(R`$e^{\int\tan x\,dx} = e^{\ln\sec x}$`, 1), same(R`$= \sec x$`, 1), same(R`$\dfrac{d}{dx}(y\sec x) = \cos^2 x\sec x = \cos x$`, 1), same(R`$y\sec x = \sin x + c$`, 1), same(R`$2 = 0 + c$`, 1), same(R`$y\sec x = \sin x + 2$`, 1), same(R`$y = \cos x(\sin x + 2)$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Darganfyddwch union werth $y$ pan $x = \dfrac{\pi}{3}$.`, R`Find the exact value of $y$ when $x = \dfrac{\pi}{3}$.`],
            ms: [same(R`$\tfrac12\left(\tfrac{\sqrt3}{2} + 2\right)$`, 1), same(R`$= 1 + \dfrac{\sqrt3}{4}$`, 1)] }] },

      // ===== Q10 (10) The area between two polar curves =====
      { topic: "fp-polar", q: [R`Mae'r cromliniau $C_1$ a $C_2$ â'r hafaliadau polar $r = 3\cos\theta$ ac $r = 1 + \cos\theta$, $-\dfrac{\pi}{2} \leqslant \theta \leqslant \dfrac{\pi}{2}$.`, R`The curves $C_1$ and $C_2$ have polar equations $r = 3\cos\theta$ and $r = 1 + \cos\theta$, $-\dfrac{\pi}{2} \leqslant \theta \leqslant \dfrac{\pi}{2}$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Darganfyddwch gyfesurynnau polar pwyntiau croestorri'r cromliniau, ac eithrio'r pôl.`, R`Find the polar coordinates of the points of intersection of the curves, other than the pole.`],
            ms: [same(R`$3\cos\theta = 1 + \cos\theta \Rightarrow \cos\theta = \tfrac12$`, 1), same(R`$\left(\tfrac32, \pm\tfrac\pi3\right)$`, 1)] },
          { l: "(b)", ty: "text", m: 6, q: [R`Darganfyddwch union arwynebedd y rhanbarth sydd y tu mewn i $C_1$ ond y tu allan i $C_2$.`, R`Find the exact area of the region that is inside $C_1$ but outside $C_2$.`],
            ms: [same(R`$2 \times \tfrac12\displaystyle\int_0^{\pi/3} \left[9\cos^2\theta - (1 + \cos\theta)^2\right]d\theta$`, 1), same(R`$= \displaystyle\int_0^{\pi/3} (8\cos^2\theta - 2\cos\theta - 1)\,d\theta$`, 1), same(R`$= \displaystyle\int_0^{\pi/3} (3 + 4\cos 2\theta - 2\cos\theta)\,d\theta$`, 1), same(R`$= \left[3\theta + 2\sin 2\theta - 2\sin\theta\right]_0^{\pi/3}$`, 1), same(R`$= \pi + \sqrt3 - \sqrt3$`, 1), same(R`$= \pi$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Darganfyddwch hafaliad Cartesaidd $C_1$ a disgrifiwch y gromlin.`, R`Find a Cartesian equation of $C_1$ and describe the curve.`],
            ms: [same(R`$r^2 = 3r\cos\theta \Rightarrow x^2 + y^2 = 3x$`, 1), [R`Cylch, canol $\left(\tfrac32, 0\right)$, radiws $\tfrac32$`, R`A circle, centre $\left(\tfrac32, 0\right)$, radius $\tfrac32$`, 1]] }] },

      // ===== Q11 (10) The t-substitution in integration =====
      { topic: "fp-trig", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 7, q: [R`Defnyddiwch yr amnewidiad $t = \tan\dfrac{x}{2}$ i ddangos bod $\displaystyle\int_0^{\pi/2} \frac{1}{2 + \cos x}\,dx = \frac{\pi}{3\sqrt3}$.`, R`Use the substitution $t = \tan\dfrac{x}{2}$ to show that $\displaystyle\int_0^{\pi/2} \frac{1}{2 + \cos x}\,dx = \frac{\pi}{3\sqrt3}$.`],
            ms: [same(R`$dx = \dfrac{2\,dt}{1 + t^2}$, $\cos x = \dfrac{1 - t^2}{1 + t^2}$`, 1), same(R`$\displaystyle\int \frac{2}{2(1 + t^2) + 1 - t^2}\,dt = \int \frac{2}{3 + t^2}\,dt$`, 2), [R`Terfynau $t = 0$ i $t = 1$`, R`Limits $t = 0$ to $t = 1$`, 1], same(R`$\left[\dfrac{2}{\sqrt3}\tan^{-1}\dfrac{t}{\sqrt3}\right]_0^1$`, 1), same(R`$= \dfrac{2}{\sqrt3} \times \dfrac{\pi}{6}$`, 1), same(R`$= \dfrac{\pi}{3\sqrt3}$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Dangoswch fod $\dfrac{d}{dx}\left(x\sinh^{-1}x - \sqrt{1 + x^2}\right) = \sinh^{-1}x$.`, R`Show that $\dfrac{d}{dx}\left(x\sinh^{-1}x - \sqrt{1 + x^2}\right) = \sinh^{-1}x$.`],
            ms: [same(R`$\sinh^{-1}x + \dfrac{x}{\sqrt{1 + x^2}}$`, 1), same(R`$- \dfrac{x}{\sqrt{1 + x^2}}$`, 1), same(R`$= \sinh^{-1}x$`, 1)] }] },

      // ===== Q12 (10) A Maclaurin series by multiplication =====
      { topic: "fp-maclaurin", q: [R`Mae'r cwestiwn hwn yn ymwneud â $e^x\sin x$.`, R`This question is about $e^x\sin x$.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Defnyddiwch gyfresi safonol i ddangos mai cyfres Maclaurin $e^x\sin x$ hyd at y term mewn $x^3$ yw $x + x^2 + \dfrac{x^3}{3}$.`, R`Use standard series to show that the Maclaurin series for $e^x\sin x$ up to the term in $x^3$ is $x + x^2 + \dfrac{x^3}{3}$.`],
            ms: [same(R`$\left(1 + x + \tfrac{x^2}{2} + \ldots\right)\left(x - \tfrac{x^3}{6} + \ldots\right)$`, 1), same(R`$x + x^2$`, 1), same(R`$+ \tfrac12 x^3 - \tfrac16 x^3$`, 1), same(R`$= x + x^2 + \tfrac13 x^3$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Felly darganfyddwch $\displaystyle\lim_{x \to 0}\frac{e^x\sin x - x}{x^2}$.`, R`Hence find $\displaystyle\lim_{x \to 0}\frac{e^x\sin x - x}{x^2}$.`], a: [["terfan|limit", 1, 0.001, ""]],
            ms: [same(R`$\dfrac{x^2 + \tfrac13 x^3 + \ldots}{x^2}$`, 1), same(R`$= 1 + \tfrac13 x + \ldots$`, 1), same(R`$\to 1$`, 1)] },
          { l: "(c)", ty: "num", m: 3, q: [R`Defnyddiwch y gyfres i amcangyfrif $\displaystyle\int_0^{0.2} e^x\sin x\,dx$, yn gywir i $4$ lle degol.`, R`Use the series to estimate $\displaystyle\int_0^{0.2} e^x\sin x\,dx$, correct to $4$ decimal places.`], a: [["amcangyfrif|estimate", 0.0228, 0.0001, ""]],
            ms: [same(R`$\left[\tfrac12 x^2 + \tfrac13 x^3 + \tfrac{1}{12}x^4\right]_0^{0.2}$`, 1), same(R`$= 0.02 + 0.002667 + 0.000133$`, 1), same(R`$= 0.0228$`, 1)] }] }
    ]
  });
})();
