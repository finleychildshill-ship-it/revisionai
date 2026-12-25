// Mock exam 1, A2 Further Maths Unit 4 (Further Pure Mathematics B). Same format as mocks-physics.js (see its notes).
// Original questions in WJEC style, not WJEC papers. 120 marks, 2 h 30 min. Mixed and uneven: differential equations twice,
// integration three times. No grade boundaries.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "f4-m1", subj: "fmaths", unit: "f4", as: false, mins: 150, kit: ["pen", "paper", "calc", "formula"], total: 120,
    t: ["Arholiad ffug 1: U2 Uned 4, Mathemateg Bur Bellach B", "Mock exam 1: A2 Unit 4, Further Pure Mathematics B"],
    qs: [
      // ===== Q1 (9) Maclaurin series =====
      { topic: "fp-maclaurin", q: [R`Mae'r cwestiwn hwn yn ymwneud â chyfresi Maclaurin.`, R`This question is about Maclaurin series.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Defnyddiwch gyfres Maclaurin ar gyfer $\ln(1 + x)$ i ddangos bod $\ln\left(\dfrac{1 + 2x}{1 - x}\right) \approx 3x - \dfrac32 x^2 + 3x^3$.`, R`Use the Maclaurin series for $\ln(1 + x)$ to show that $\ln\left(\dfrac{1 + 2x}{1 - x}\right) \approx 3x - \dfrac32 x^2 + 3x^3$.`],
            ms: [same(R`$\ln(1 + 2x) - \ln(1 - x)$`, 1), same(R`$\ln(1 + 2x) = 2x - 2x^2 + \tfrac83 x^3 - \ldots$`, 1), same(R`$\ln(1 - x) = -x - \tfrac12 x^2 - \tfrac13 x^3 - \ldots$`, 1), same(R`$(2x + x) + (-2x^2 + \tfrac12 x^2) + (\tfrac83 x^3 + \tfrac13 x^3)$`, 1), same(R`$= 3x - \tfrac32 x^2 + 3x^3$`, 1)] },
          { l: "(b)", ty: "text", m: 1, q: [R`Nodwch amrediad gwerthoedd $x$ lle mae'r ehangiad yn ddilys.`, R`State the range of values of $x$ for which the expansion is valid.`],
            ms: [same(R`$-\tfrac12 < x \leqslant \tfrac12$`, 1)] },
          { l: "(c)", ty: "num", m: 3, q: [R`Drwy roi $x = 0.1$, darganfyddwch amcangyfrif o $\ln\tfrac43$, a chymharwch ef â'r gwerth go iawn.`, R`By putting $x = 0.1$, find an estimate of $\ln\tfrac43$, and compare it with the true value.`],
            a: [["amcangyfrif|estimate", 0.288, 0.0005, ""]], ms: [same(R`$\dfrac{1.2}{0.9} = \dfrac43$`, 1), same(R`$0.3 - 0.015 + 0.003 = 0.288$`, 1), [R`Gwerth go iawn $0.2877$: cywir i $3$ lle degol`, R`True value $0.2877$: correct to $3$ decimal places`, 1]] }] },

      // ===== Q2 (10) De Moivre's theorem =====
      { topic: "fp-demoivre", q: [R`Mae'r cwestiwn hwn yn ymwneud â theorem De Moivre.`, R`This question is about De Moivre's theorem.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Defnyddiwch theorem De Moivre i ddangos bod $\cos 4\theta = 8\cos^4\theta - 8\cos^2\theta + 1$.`, R`Use De Moivre's theorem to show that $\cos 4\theta = 8\cos^4\theta - 8\cos^2\theta + 1$.`],
            ms: [same(R`$\cos 4\theta + i\sin 4\theta = (\cos\theta + i\sin\theta)^4$`, 1), [R`Ehangu: rhan real $= c^4 - 6c^2s^2 + s^4$`, R`Expand: real part $= c^4 - 6c^2s^2 + s^4$`, 2], same(R`$\cos 4\theta = c^4 - 6c^2(1 - c^2) + (1 - c^2)^2$`, 1), same(R`$= c^4 - 6c^2 + 6c^4 + 1 - 2c^2 + c^4$`, 1), same(R`$= 8c^4 - 8c^2 + 1$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Felly, darganfyddwch, ar ffurf $\cos\left(\dfrac{k\pi}{12}\right)$, bedwar gwreiddyn yr hafaliad $16x^4 - 16x^2 + 1 = 0$.`, R`Hence find, in the form $\cos\left(\dfrac{k\pi}{12}\right)$, the four roots of the equation $16x^4 - 16x^2 + 1 = 0$.`],
            ms: [same(R`$x = \cos\theta$: $2(8x^4 - 8x^2 + 1) = 1 \Rightarrow \cos 4\theta = \tfrac12$`, 1), same(R`$4\theta = \tfrac\pi3, \tfrac{5\pi}{3}, \tfrac{7\pi}{3}, \tfrac{11\pi}{3}$`, 1), same(R`$\theta = \tfrac{\pi}{12}, \tfrac{5\pi}{12}, \tfrac{7\pi}{12}, \tfrac{11\pi}{12}$`, 1), same(R`$x = \cos\tfrac{\pi}{12}, \cos\tfrac{5\pi}{12}, \cos\tfrac{7\pi}{12}, \cos\tfrac{11\pi}{12}$`, 1)] }] },

      // ===== Q3 (11) Roots of a complex number =====
      { topic: "fp-nroots", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r hafaliad $z^4 = -8 + 8\sqrt3\,i$.`, R`This question is about the equation $z^4 = -8 + 8\sqrt3\,i$.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Datryswch yr hafaliad, gan roi eich atebion yn y ffurf $r(\cos\theta + i\sin\theta)$, lle mae $-\pi < \theta \leqslant \pi$.`, R`Solve the equation, giving your answers in the form $r(\cos\theta + i\sin\theta)$, where $-\pi < \theta \leqslant \pi$.`],
            ms: [same(R`$|{-8 + 8\sqrt3\,i}| = 16$`, 1), same(R`$\arg = \dfrac{2\pi}{3}$`, 1), same(R`$r = 16^{1/4} = 2$`, 1), same(R`$\theta = \dfrac{2\pi/3 + 2k\pi}{4} = \dfrac{\pi}{6} + \dfrac{k\pi}{2}$`, 1), same(R`$2\left(\cos\tfrac\pi6 + i\sin\tfrac\pi6\right)$, $2\left(\cos\tfrac{2\pi}{3} + i\sin\tfrac{2\pi}{3}\right)$`, 1), same(R`$2\left(\cos\left(-\tfrac{\pi}{3}\right) + i\sin\left(-\tfrac{\pi}{3}\right)\right)$, $2\left(\cos\left(-\tfrac{5\pi}{6}\right) + i\sin\left(-\tfrac{5\pi}{6}\right)\right)$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Ysgrifennwch y gwreiddiau yn y ffurf $a + bi$.`, R`Write the roots in the form $a + bi$.`],
            ms: [same(R`$\sqrt3 + i$, $-1 + \sqrt3\,i$`, 1), same(R`$1 - \sqrt3\,i$, $-\sqrt3 - i$`, 1)] },
          { l: "(c)", ty: "num", m: 3, q: [R`Mae'r gwreiddiau'n cael eu plotio ar ddiagram Argand. Esboniwch pam maen nhw'n ffurfio sgwâr, a darganfyddwch ei arwynebedd.`, R`The roots are plotted on an Argand diagram. Explain why they form a square, and find its area.`],
            a: [["arwynebedd|area", 8, 0.001, ""]], ms: [[R`Pob un yn bellter $2$ o'r tarddbwynt, gydag $\tfrac\pi2$ rhwng gwreiddiau cyfagos`, R`All at distance $2$ from the origin, with $\tfrac\pi2$ between neighbouring roots`, 1], [R`Hyd ochr $= 2\sqrt2$`, R`Side length $= 2\sqrt2$`, 1], [R`Arwynebedd $= 8$`, R`Area $= 8$`, 1]] }] },

      // ===== Q4 (10) Hyperbolic functions =====
      { topic: "fp-hyp", q: [R`Mae'r cwestiwn hwn yn ymwneud â ffwythiannau hyperbolig.`, R`This question is about hyperbolic functions.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Gan ddefnyddio diffiniadau esbonyddol, profwch fod $\cosh^2 x - \sinh^2 x \equiv 1$.`, R`Using exponential definitions, prove that $\cosh^2 x - \sinh^2 x \equiv 1$.`],
            ms: [same(R`$\cosh^2 x = \dfrac{e^{2x} + 2 + e^{-2x}}{4}$`, 1), same(R`$\sinh^2 x = \dfrac{e^{2x} - 2 + e^{-2x}}{4}$`, 1), same(R`$\cosh^2 x - \sinh^2 x = \dfrac44 = 1$`, 1)] },
          { l: "(b)", ty: "text", m: 5, q: [R`Datryswch $3\cosh x - 2\sinh x = 3$, gan roi union atebion.`, R`Solve $3\cosh x - 2\sinh x = 3$, giving exact answers.`],
            ms: [same(R`$\tfrac32(e^x + e^{-x}) - (e^x - e^{-x}) = 3$`, 1), same(R`$e^x + 5e^{-x} = 6$`, 1), same(R`$e^{2x} - 6e^x + 5 = 0$`, 1), [R`$e^x = 1$ neu $e^x = 5$`, R`$e^x = 1$ or $e^x = 5$`, 1], same(R`$x = 0$, $x = \ln 5$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Dangoswch fod $\dfrac{d}{dx}(\tanh x) = \text{sech}^2 x$.`, R`Show that $\dfrac{d}{dx}(\tanh x) = \text{sech}^2 x$.`],
            ms: [same(R`$\dfrac{d}{dx}\left(\dfrac{\sinh x}{\cosh x}\right) = \dfrac{\cosh^2 x - \sinh^2 x}{\cosh^2 x}$`, 1), same(R`$= \dfrac{1}{\cosh^2 x} = \text{sech}^2 x$`, 1)] }] },

      // ===== Q5 (11) A 3 × 3 matrix =====
      { topic: "fp-mat3", q: [R`Mae $\mathbf{M} = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 3 \\ 2 & 1 & 0 \end{pmatrix}$.`, R`$\mathbf{M} = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 3 \\ 2 & 1 & 0 \end{pmatrix}$.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Darganfyddwch $\mathbf{M}^{-1}$.`, R`Find $\mathbf{M}^{-1}$.`],
            ms: [same(R`$\det\mathbf{M} = 1(0 - 3) - 2(0 - 6) + 1(0 - 2) = 7$`, 1), [R`Matrics cydffactorau / adjwgad`, R`Matrix of cofactors / adjugate`, 2], same(R`$\mathbf{M}^{-1} = \dfrac17\begin{pmatrix} -3 & 1 & 5 \\ 6 & -2 & -3 \\ -2 & 3 & 1 \end{pmatrix}$`, 2)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Felly datryswch yr hafaliadau cydamserol $x + 2y + z = 4$, $y + 3z = 5$, $2x + y = 3$.`, R`Hence solve the simultaneous equations $x + 2y + z = 4$, $y + 3z = 5$, $2x + y = 3$.`],
            ms: [same(R`$\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \mathbf{M}^{-1}\begin{pmatrix} 4 \\ 5 \\ 3 \end{pmatrix}$`, 1), same(R`$= \dfrac17\begin{pmatrix} 8 \\ 5 \\ 10 \end{pmatrix}$`, 1), same(R`$x = \tfrac87$, $y = \tfrac57$, $z = \tfrac{10}{7}$`, 1)] },
          { l: "(c)", ty: "text", m: 1, q: [R`Dehonglwch eich ateb i (b) yn geometrig.`, R`Interpret your answer to (b) geometrically.`],
            ms: [[R`Mae'r tri phlân yn cyfarfod mewn un pwynt, $\left(\tfrac87, \tfrac57, \tfrac{10}{7}\right)$`, R`The three planes meet at a single point, $\left(\tfrac87, \tfrac57, \tfrac{10}{7}\right)$`, 1]] },
          { l: "(d)", ty: "num", m: 2, q: [R`Mae'r elfen yn y gornel isaf ar y dde yn cael ei newid o $0$ i $k$. Darganfyddwch werth $k$ lle mae'r matrics newydd yn unigol.`, R`The element in the bottom right corner is changed from $0$ to $k$. Find the value of $k$ for which the new matrix is singular.`],
            a: [["k", -7, 0.001, ""]], ms: [same(R`$\det = 1(k - 3) - 2(0 - 6) + 1(0 - 2) = k + 7$`, 1), same(R`$k = -7$`, 1)] }] },

      // ===== Q6 (9) Inverse trigonometric and hyperbolic functions =====
      { topic: "fp-invtrig", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Differwch $\sin^{-1}(2x)$ mewn perthynas ag $x$.`, R`Differentiate $\sin^{-1}(2x)$ with respect to $x$.`],
            ms: [same(R`$\dfrac{1}{\sqrt{1 - (2x)^2}} \times 2$`, 1), same(R`$= \dfrac{2}{\sqrt{1 - 4x^2}}$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch werth $\displaystyle\int_0^1 \frac{1}{4 + x^2}\,dx$, yn gywir i $4$ lle degol.`, R`Find the value of $\displaystyle\int_0^1 \frac{1}{4 + x^2}\,dx$, correct to $4$ decimal places.`], a: [["gwerth|value", 0.2318, 0.00005, ""]],
            ms: [same(R`$\left[\tfrac12\tan^{-1}\tfrac{x}{2}\right]_0^1$`, 1), same(R`$= \tfrac12\tan^{-1}\tfrac12$`, 1), same(R`$= 0.2318$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Darganfyddwch union werth $\displaystyle\int_0^{3/2} \frac{1}{\sqrt{9 - x^2}}\,dx$.`, R`Find the exact value of $\displaystyle\int_0^{3/2} \frac{1}{\sqrt{9 - x^2}}\,dx$.`],
            ms: [same(R`$\left[\sin^{-1}\tfrac{x}{3}\right]_0^{3/2}$`, 1), same(R`$= \dfrac{\pi}{6}$`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Darganfyddwch $\displaystyle\int \frac{1}{\sqrt{x^2 + 4x + 13}}\,dx$.`, R`Find $\displaystyle\int \frac{1}{\sqrt{x^2 + 4x + 13}}\,dx$.`],
            ms: [same(R`$x^2 + 4x + 13 = (x + 2)^2 + 9$`, 1), same(R`$\sinh^{-1}\left(\dfrac{x + 2}{3}\right) + c$`, 1)] }] },

      // ===== Q7 (10) Volume of revolution and integration by parts =====
      { topic: "fp-calc", q: [R`Mae'r rhanbarth $R$ wedi'i ffinio gan y gromlin $y = \cosh x$, yr echelinau a'r llinell $x = 1$.`, R`The region $R$ is bounded by the curve $y = \cosh x$, the axes and the line $x = 1$.`],
        p: [
          { l: "(a)", ty: "num", m: 5, q: [R`Darganfyddwch gyfaint y solid sy'n cael ei gynhyrchu pan mae $R$ yn cael ei gylchdroi drwy $2\pi$ radian o gwmpas yr echelin-$x$.`, R`Find the volume of the solid generated when $R$ is rotated through $2\pi$ radians about the $x$-axis.`], a: [["cyfaint|volume", 4.42, 0.01, ""]],
            ms: [same(R`$V = \pi\displaystyle\int_0^1 \cosh^2 x\,dx$`, 1), same(R`$\cosh^2 x = \tfrac12(1 + \cosh 2x)$`, 1), same(R`$\pi\left[\tfrac12 x + \tfrac14\sinh 2x\right]_0^1$`, 1), same(R`$= \pi\left(\tfrac12 + \tfrac14\sinh 2\right)$`, 1), same(R`$= 4.42$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch werth cymedrig $\cosh x$ dros y cyfwng $[0, 1]$.`, R`Find the mean value of $\cosh x$ over the interval $[0, 1]$.`], a: [["gwerth cymedrig|mean value", 1.1752, 0.0005, ""]],
            ms: [same(R`$\dfrac{1}{1 - 0}\displaystyle\int_0^1 \cosh x\,dx = \sinh 1$`, 1), same(R`$= 1.175$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Defnyddiwch integru fesul rhan i ddangos bod $\displaystyle\int_0^1 x\cosh x\,dx = 1 - e^{-1}$.`, R`Use integration by parts to show that $\displaystyle\int_0^1 x\cosh x\,dx = 1 - e^{-1}$.`],
            ms: [same(R`$\left[x\sinh x\right]_0^1 - \displaystyle\int_0^1 \sinh x\,dx$`, 1), same(R`$= \sinh 1 - (\cosh 1 - 1)$`, 1), same(R`$= 1 - (\cosh 1 - \sinh 1) = 1 - e^{-1}$`, 1)] }] },

      // ===== Q8 (10) A first-order differential equation =====
      { topic: "fp-de1", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r hafaliad differol $\dfrac{dy}{dx} + \dfrac{2y}{x} = x^2$, $x > 0$.`, R`This question is about the differential equation $\dfrac{dy}{dx} + \dfrac{2y}{x} = x^2$, $x > 0$.`],
        p: [
          { l: "(a)", ty: "text", m: 8, q: [R`Darganfyddwch ddatrysiad yr hafaliad differol sy'n bodloni $y = 1$ pan $x = 1$.`, R`Find the solution of the differential equation that satisfies $y = 1$ when $x = 1$.`],
            ms: [same(R`$e^{\int 2/x\,dx}$`, 1), same(R`$= x^2$`, 1), same(R`$x^2\dfrac{dy}{dx} + 2xy = x^4$`, 1), same(R`$\dfrac{d}{dx}(x^2 y) = x^4$`, 1), same(R`$x^2 y = \tfrac15 x^5 + c$`, 1), same(R`$1 = \tfrac15 + c$`, 1), same(R`$c = \tfrac45$`, 1), same(R`$y = \dfrac{x^3}{5} + \dfrac{4}{5x^2}$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch werth $y$ pan $x = 2$.`, R`Find the value of $y$ when $x = 2$.`], a: [["y", 1.8, 0.001, ""]],
            ms: [same(R`$\dfrac85 + \dfrac{4}{20}$`, 1), same(R`$= 1.8$`, 1)] }] },

      // ===== Q9 (12) A second-order differential equation =====
      { topic: "fp-de2", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r hafaliad differol $\dfrac{d^2y}{dx^2} - 4\dfrac{dy}{dx} + 4y = 8x$.`, R`This question is about the differential equation $\dfrac{d^2y}{dx^2} - 4\dfrac{dy}{dx} + 4y = 8x$.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Darganfyddwch y datrysiad cyffredinol.`, R`Find the general solution.`],
            ms: [[R`$m^2 - 4m + 4 = 0$, $m = 2$ (ailadroddus)`, R`$m^2 - 4m + 4 = 0$, $m = 2$ (repeated)`, 1], same(R`$y_c = (A + Bx)e^{2x}$`, 1), same(R`$y_p = ax + b$`, 1), same(R`$-4a + 4(ax + b) = 8x$`, 1), same(R`$a = 2$, $b = 2$`, 1), same(R`$y = (A + Bx)e^{2x} + 2x + 2$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Darganfyddwch y datrysiad arbennig lle mae $y = 3$ a $\dfrac{dy}{dx} = 0$ pan $x = 0$.`, R`Find the particular solution for which $y = 3$ and $\dfrac{dy}{dx} = 0$ when $x = 0$.`],
            ms: [same(R`$A + 2 = 3 \Rightarrow A = 1$`, 1), same(R`$\dfrac{dy}{dx} = Be^{2x} + 2(A + Bx)e^{2x} + 2$`, 1), same(R`$0 = B + 2 + 2 \Rightarrow B = -4$`, 1), same(R`$y = (1 - 4x)e^{2x} + 2x + 2$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Disgrifiwch ymddygiad $y$ wrth i $x \to -\infty$.`, R`Describe the behaviour of $y$ as $x \to -\infty$.`],
            ms: [[R`$(1 - 4x)e^{2x} \to 0$`, R`$(1 - 4x)e^{2x} \to 0$`, 1], [R`felly mae $y$ yn agosáu at y llinell $y = 2x + 2$`, R`so $y$ approaches the line $y = 2x + 2$`, 1]] }] },

      // ===== Q10 (9) The t-substitution =====
      { topic: "fp-trig", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r hafaliad $3\sin\theta + 4\cos\theta = 2$.`, R`This question is about the equation $3\sin\theta + 4\cos\theta = 2$.`],
        p: [
          { l: "(a)", ty: "text", m: 7, q: [R`Drwy roi $t = \tan\dfrac{\theta}{2}$, datryswch yr hafaliad ar gyfer $0^\circ \leqslant \theta < 360^\circ$, gan roi eich atebion yn gywir i $1$ lle degol.`, R`By putting $t = \tan\dfrac{\theta}{2}$, solve the equation for $0^\circ \leqslant \theta < 360^\circ$, giving your answers correct to $1$ decimal place.`],
            ms: [same(R`$3\cdot\dfrac{2t}{1 + t^2} + 4\cdot\dfrac{1 - t^2}{1 + t^2} = 2$`, 1), same(R`$6t + 4 - 4t^2 = 2 + 2t^2$`, 1), same(R`$3t^2 - 3t - 1 = 0$`, 1), same(R`$t = \dfrac{3 \pm \sqrt{21}}{6}$: $t = 1.2638$, $t = -0.2638$`, 1), [R`$\tfrac\theta2 = 51.65^\circ$, $\tfrac\theta2 = -14.78^\circ$ (neu $165.22^\circ$)`, R`$\tfrac\theta2 = 51.65^\circ$, $\tfrac\theta2 = -14.78^\circ$ (or $165.22^\circ$)`, 1], same(R`$\theta = 103.3^\circ$`, 1), same(R`$\theta = 330.4^\circ$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Esboniwch pam mae'n rhaid gwirio a yw $\theta = 180^\circ$ yn ddatrysiad wrth ddefnyddio'r amnewidiad hwn.`, R`Explain why it is necessary to check whether $\theta = 180^\circ$ is a solution when using this substitution.`],
            ms: [[R`Nid yw $\tan 90^\circ$ wedi'i ddiffinio, felly nid yw $\theta = 180^\circ$ yn cyfateb i unrhyw werth $t$`, R`$\tan 90^\circ$ is undefined, so $\theta = 180^\circ$ does not correspond to any value of $t$`, 1], [R`Yma: $3(0) + 4(-1) = -4 \neq 2$, felly nid yw'n ddatrysiad`, R`Here: $3(0) + 4(-1) = -4 \neq 2$, so it is not a solution`, 1]] }] },

      // ===== Q11 (10) A polar curve =====
      { topic: "fp-polar", q: [R`Hafaliad polar y gromlin $C$ yw $r = 2(1 + \cos\theta)$, $0 \leqslant \theta < 2\pi$.`, R`The curve $C$ has polar equation $r = 2(1 + \cos\theta)$, $0 \leqslant \theta < 2\pi$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Brasluniwch $C$, gan nodi'r pwyntiau lle mae'n cyfarfod â'r llinell gychwynnol.`, R`Sketch $C$, labelling the points where it meets the initial line.`],
            ms: [[R`Siâp cardioid cywir, cymesur o gwmpas y llinell gychwynnol`, R`Correct cardioid shape, symmetrical about the initial line`, 1], [R`Yn cyfarfod â'r llinell gychwynnol yn $r = 4$ ($\theta = 0$) ac yn y pôl ($\theta = \pi$)`, R`Meets the initial line at $r = 4$ ($\theta = 0$) and at the pole ($\theta = \pi$)`, 1]] },
          { l: "(b)", ty: "text", m: 5, q: [R`Darganfyddwch union arwynebedd y rhanbarth sydd wedi'i amgáu gan $C$.`, R`Find the exact area of the region enclosed by $C$.`],
            ms: [same(R`$A = \tfrac12\displaystyle\int_0^{2\pi} 4(1 + \cos\theta)^2\,d\theta$`, 1), same(R`$= 2\displaystyle\int_0^{2\pi} (1 + 2\cos\theta + \cos^2\theta)\,d\theta$`, 1), same(R`$\cos^2\theta = \tfrac12(1 + \cos 2\theta)$`, 1), same(R`$= 2\left[\tfrac32\theta + 2\sin\theta + \tfrac14\sin 2\theta\right]_0^{2\pi}$`, 1), same(R`$= 6\pi$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Darganfyddwch gyfesurynnau polar y pwyntiau lle mae $C$ yn croestorri'r cylch $r = 3$.`, R`Find the polar coordinates of the points where $C$ intersects the circle $r = 3$.`],
            ms: [same(R`$2(1 + \cos\theta) = 3 \Rightarrow \cos\theta = \tfrac12$`, 1), same(R`$\theta = \tfrac\pi3$, $\theta = \tfrac{5\pi}{3}$`, 1), same(R`$\left(3, \tfrac\pi3\right)$, $\left(3, \tfrac{5\pi}{3}\right)$`, 1)] }] },

      // ===== Q12 (9) Partial fractions with an irreducible quadratic =====
      { topic: "fp-calc", q: [R`Mae'r cwestiwn hwn yn ymwneud â $\dfrac{3x^2 + 5x + 7}{(x + 1)(x^2 + 4)}$.`, R`This question is about $\dfrac{3x^2 + 5x + 7}{(x + 1)(x^2 + 4)}$.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Mynegwch $\dfrac{3x^2 + 5x + 7}{(x + 1)(x^2 + 4)}$ mewn ffracsiynau rhannol.`, R`Express $\dfrac{3x^2 + 5x + 7}{(x + 1)(x^2 + 4)}$ in partial fractions.`],
            ms: [same(R`$\dfrac{A}{x + 1} + \dfrac{Bx + C}{x^2 + 4}$`, 1), same(R`$x = -1$: $5 = 5A \Rightarrow A = 1$`, 1), same(R`$B = 2$, $C = 3$`, 1), same(R`$\dfrac{1}{x + 1} + \dfrac{2x + 3}{x^2 + 4}$`, 1)] },
          { l: "(b)", ty: "text", m: 5, q: [R`Darganfyddwch union werth $\displaystyle\int_0^2 \frac{3x^2 + 5x + 7}{(x + 1)(x^2 + 4)}\,dx$.`, R`Find the exact value of $\displaystyle\int_0^2 \frac{3x^2 + 5x + 7}{(x + 1)(x^2 + 4)}\,dx$.`],
            ms: [same(R`$\ln(x + 1)$`, 1), same(R`$+ \ln(x^2 + 4)$`, 1), same(R`$+ \tfrac32\tan^{-1}\tfrac{x}{2}$`, 1), same(R`$(\ln 3 + \ln 8 + \tfrac{3\pi}{8}) - \ln 4$`, 1), same(R`$= \ln 6 + \dfrac{3\pi}{8}$`, 1)] }] }
    ]
  });
})();
