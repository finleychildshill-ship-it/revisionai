// Mock exam 1, A2 Maths Unit 3 (Pure Mathematics B). Same format as mocks-physics.js (see the notes at its top).
// Original questions in WJEC style, not WJEC papers. 120 marks, 2 h 30 min. Mixed and uneven: integration three times,
// trigonometry three times; no inverse trig functions this time. No grade boundaries (we don't invent WJEC figures).
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "m3-m1", subj: "maths", unit: "u3", as: false, mins: 150, kit: ["pen", "paper", "calc", "formula"], total: 120,
    t: ["Arholiad ffug 1: U2 Uned 3, Mathemateg Bur B", "Mock exam 1: A2 Unit 3, Pure Mathematics B"],
    qs: [
      // ===== Q1 (8) Differentiation =====
      { topic: "diff2", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)(i)", ty: "text", m: 2, q: [R`Differwch $x^3 e^{2x}$ mewn perthynas ag $x$.`, R`Differentiate $x^3 e^{2x}$ with respect to $x$.`],
            ms: [[R`Rheol lluoswm: $3x^2 e^{2x} + x^3 \cdot 2e^{2x}$`, R`Product rule: $3x^2 e^{2x} + x^3 \cdot 2e^{2x}$`, 1], same(R`$= x^2 e^{2x}(3 + 2x)$`, 1)] },
          { l: "(a)(ii)", ty: "text", m: 3, q: [R`Differwch $\dfrac{\ln x}{x^2 + 1}$ mewn perthynas ag $x$.`, R`Differentiate $\dfrac{\ln x}{x^2 + 1}$ with respect to $x$.`],
            ms: [[R`Rheol cyniferydd gyda $\dfrac{d}{dx}(\ln x) = \dfrac1x$`, R`Quotient rule with $\dfrac{d}{dx}(\ln x) = \dfrac1x$`, 1], same(R`$\dfrac{(x^2 + 1)\cdot\frac1x - 2x\ln x}{(x^2 + 1)^2}$`, 1), same(R`$= \dfrac{x^2 + 1 - 2x^2\ln x}{x(x^2 + 1)^2}$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Mae $x^2 + 3xy - y^3 = 5$. Darganfyddwch $\dfrac{dy}{dx}$ yn nhermau $x$ ac $y$.`, R`$x^2 + 3xy - y^3 = 5$. Find $\dfrac{dy}{dx}$ in terms of $x$ and $y$.`],
            ms: [same(R`$2x + 3y + 3x\dfrac{dy}{dx} - 3y^2\dfrac{dy}{dx} = 0$`, 2), same(R`$\dfrac{dy}{dx} = \dfrac{2x + 3y}{3y^2 - 3x}$`, 1)] }] },

      // ===== Q2 (7) Trigonometric equation and small angles =====
      { topic: "trig2", q: [R`Mae'r cwestiwn hwn yn ymwneud â thrigonometreg.`, R`This question is about trigonometry.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Datryswch $2\sec^2 x = 5\tan x$ ar gyfer $0 \leqslant x \leqslant 2\pi$, gan roi eich atebion yn gywir i $3$ ffigur ystyrlon.`, R`Solve $2\sec^2 x = 5\tan x$ for $0 \leqslant x \leqslant 2\pi$, giving your answers correct to $3$ significant figures.`],
            ms: [same(R`$2(1 + \tan^2 x) = 5\tan x$`, 1), same(R`$2\tan^2 x - 5\tan x + 2 = 0$, $(2\tan x - 1)(\tan x - 2) = 0$`, 1), [R`$\tan x = \tfrac12$ neu $\tan x = 2$`, R`$\tan x = \tfrac12$ or $\tan x = 2$`, 1], same(R`$x = 0.464, 3.61$`, 1), same(R`$x = 1.11, 4.25$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Dangoswch, pan mae $\theta$ yn fach, fod $\dfrac{1 - \cos 2\theta}{\theta\tan\theta} \approx 2$.`, R`Show that, when $\theta$ is small, $\dfrac{1 - \cos 2\theta}{\theta\tan\theta} \approx 2$.`],
            ms: [same(R`$1 - \cos 2\theta \approx 1 - \left(1 - \dfrac{(2\theta)^2}{2}\right) = 2\theta^2$`, 1), same(R`$\theta\tan\theta \approx \theta^2$, $\dfrac{2\theta^2}{\theta^2} = 2$`, 1)] }] },

      // ===== Q3 (9) R sin(x − α) =====
      { topic: "trig2", q: [R`Mae'r cwestiwn hwn yn ymwneud â'r mynegiad $5\sin x - 12\cos x$.`, R`This question is about the expression $5\sin x - 12\cos x$.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Ysgrifennwch $5\sin x - 12\cos x$ yn y ffurf $R\sin(x - \alpha)$, lle mae $R > 0$ a $0^\circ < \alpha < 90^\circ$.`, R`Write $5\sin x - 12\cos x$ in the form $R\sin(x - \alpha)$, where $R > 0$ and $0^\circ < \alpha < 90^\circ$.`],
            ms: [same(R`$R\cos\alpha = 5$, $R\sin\alpha = 12$`, 1), same(R`$R = 13$`, 1), same(R`$\alpha = 67.4^\circ$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Datryswch $5\sin x - 12\cos x = 6.5$ ar gyfer $0^\circ \leqslant x \leqslant 360^\circ$.`, R`Solve $5\sin x - 12\cos x = 6.5$ for $0^\circ \leqslant x \leqslant 360^\circ$.`],
            ms: [same(R`$\sin(x - 67.4^\circ) = 0.5$`, 1), same(R`$x - 67.4^\circ = 30^\circ, 150^\circ$`, 1), same(R`$x = 97.4^\circ$`, 1), same(R`$x = 217.4^\circ$`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch werth mwyaf $\dfrac{1}{20 + 5\sin x - 12\cos x}$.`, R`Find the greatest value of $\dfrac{1}{20 + 5\sin x - 12\cos x}$.`], a: [["gwerth mwyaf|greatest value", 0.142857, 0.0005, ""]],
            ms: [[R`Enwadur lleiaf $= 20 - 13 = 7$`, R`Smallest denominator $= 20 - 13 = 7$`, 1], same(R`$\tfrac17$`, 1)] }] },

      // ===== Q4 (8) Newton–Raphson =====
      { topic: "numerical", q: [R`Mae $f(x) = x^3 - 4x + 1$.`, R`$f(x) = x^3 - 4x + 1$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Dangoswch fod gan yr hafaliad $f(x) = 0$ wreiddyn $\alpha$ rhwng $1.8$ a $1.9$.`, R`Show that the equation $f(x) = 0$ has a root $\alpha$ between $1.8$ and $1.9$.`],
            ms: [same(R`$f(1.8) = -0.368$, $f(1.9) = 0.259$`, 1), [R`Newid arwydd (ac mae $f$ yn ddi-dor), felly mae gwreiddyn rhyngddynt`, R`Change of sign (and $f$ is continuous), so there is a root between them`, 1]] },
          { l: "(b)", ty: "num", m: 4, q: [R`Defnyddiwch ddull Newton–Raphson gyda $x_0 = 1.9$ i ddarganfod $\alpha$ yn gywir i $4$ lle degol.`, R`Use the Newton–Raphson method with $x_0 = 1.9$ to find $\alpha$ correct to $4$ decimal places.`], a: [["α", 1.8608, 0.00005, ""]],
            ms: [same(R`$x_{n+1} = x_n - \dfrac{x_n^3 - 4x_n + 1}{3x_n^2 - 4}$`, 1), same(R`$x_1 = 1.86208$`, 1), same(R`$x_2 = 1.86081$, $x_3 = 1.86081$`, 1), same(R`$\alpha = 1.8608$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Esboniwch pam byddai $x_0 = 1.15$ yn werth cychwynnol gwael.`, R`Explain why $x_0 = 1.15$ would be a poor starting value.`],
            ms: [[R`$f'(x) = 3x^2 - 4 = 0$ pan $x = 1.155$`, R`$f'(x) = 3x^2 - 4 = 0$ when $x = 1.155$`, 1], [R`Mae'r graddiant bron yn sero, felly byddai $x_1$ yn bell iawn i ffwrdd (rhannu â rhif bach iawn)`, R`The gradient is almost zero, so $x_1$ would be very far away (dividing by a very small number)`, 1]] }] },

      // ===== Q5 (9) Sequences and series =====
      { topic: "series", q: [R`Mae'r cwestiwn hwn yn ymwneud â chyfresi.`, R`This question is about series.`],
        p: [
          { l: "(a)", ty: "num", m: 5, q: [R`Swm tri therm cyntaf cyfres geometrig yw $19$ a'i swm i anfeidredd yw $27$. Darganfyddwch y term cyntaf a'r gymhareb gyffredin.`, R`The sum of the first three terms of a geometric series is $19$ and its sum to infinity is $27$. Find the first term and the common ratio.`],
            a: [["a", 9, 0.001, ""], ["r", 0.6667, 0.0005, ""]], ms: [same(R`$\dfrac{a(1 - r^3)}{1 - r} = 19$, $\dfrac{a}{1 - r} = 27$`, 1), same(R`$27(1 - r^3) = 19$`, 1), same(R`$r^3 = \tfrac{8}{27}$`, 1), same(R`$r = \tfrac23$`, 1), same(R`$a = 9$`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Term cyntaf cyfres rifyddol yw $5$ a'r gwahaniaeth cyffredin yw $4$. Darganfyddwch y gwerth lleiaf $n$ lle mae swm y $n$ term cyntaf yn fwy na $1000$.`, R`The first term of an arithmetic series is $5$ and the common difference is $4$. Find the least value of $n$ for which the sum of the first $n$ terms exceeds $1000$.`],
            a: [["n", 22, 0.001, ""]], ms: [same(R`$S_n = \tfrac{n}{2}\left[10 + 4(n - 1)\right] = 2n^2 + 3n$`, 1), same(R`$2n^2 + 3n - 1000 > 0$`, 1), same(R`$n > 21.6$`, 1), [R`$n = 22$ (gwirio: $S_{21} = 945$, $S_{22} = 1034$)`, R`$n = 22$ (check: $S_{21} = 945$, $S_{22} = 1034$)`, 1]] }] },

      // ===== Q6 (10) Binomial expansion with a rational index =====
      { topic: "series", q: [R`Mae'r cwestiwn hwn yn ymwneud ag ehangiad $(1 - 4x)^{-1/2}$.`, R`This question is about the expansion of $(1 - 4x)^{-1/2}$.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Ehangwch $(1 - 4x)^{-1/2}$ mewn pwerau esgynnol o $x$ hyd at y term mewn $x^3$.`, R`Expand $(1 - 4x)^{-1/2}$ in ascending powers of $x$ up to the term in $x^3$.`],
            ms: [same(R`$1 + \left(-\tfrac12\right)(-4x) + \dfrac{\left(-\tfrac12\right)\left(-\tfrac32\right)}{2!}(-4x)^2 + \ldots$`, 1), same(R`$1 + 2x$`, 1), same(R`$+ 6x^2$`, 1), same(R`$+ 20x^3$`, 1)] },
          { l: "(b)", ty: "text", m: 1, q: [R`Nodwch amrediad gwerthoedd $x$ lle mae'r ehangiad yn ddilys.`, R`State the range of values of $x$ for which the expansion is valid.`],
            ms: [same(R`$|x| < \tfrac14$`, 1)] },
          { l: "(c)", ty: "num", m: 5, q: [R`Drwy roi $x = 0.01$, defnyddiwch eich ehangiad i ddarganfod brasamcan ar gyfer $\sqrt{6}$, yn gywir i $5$ lle degol.`, R`By putting $x = 0.01$, use your expansion to find an approximation for $\sqrt{6}$, correct to $5$ decimal places.`],
            a: [["√6", 2.44949, 0.000005, ""]], ms: [same(R`$(0.96)^{-1/2} \approx 1 + 0.02 + 0.0006 + 0.00002 = 1.02062$`, 1), same(R`$(0.96)^{-1/2} = \sqrt{\dfrac{100}{96}} = \dfrac{10}{4\sqrt6}$`, 2), same(R`$\sqrt6 = \dfrac{5}{2 \times 1.02062}$`, 1), same(R`$= 2.44949$`, 1)] }] },

      // ===== Q7 (8) Functions =====
      { topic: "functions", q: [R`Mae'r ffwythiannau $f$ a $g$ wedi'u diffinio gan $f(x) = 2x + 3$ ar gyfer $x \in \mathbb{R}$, a $g(x) = \dfrac{1}{x - 1}$ ar gyfer $x \in \mathbb{R}$, $x \neq 1$.`, R`The functions $f$ and $g$ are defined by $f(x) = 2x + 3$ for $x \in \mathbb{R}$, and $g(x) = \dfrac{1}{x - 1}$ for $x \in \mathbb{R}$, $x \neq 1$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Darganfyddwch $gf(x)$, gan ei symleiddio.`, R`Find $gf(x)$, simplifying it.`],
            ms: [same(R`$g(2x + 3) = \dfrac{1}{2x + 3 - 1}$`, 1), same(R`$= \dfrac{1}{2x + 2}$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Darganfyddwch $g^{-1}(x)$ a nodwch ei barth.`, R`Find $g^{-1}(x)$ and state its domain.`],
            ms: [same(R`$y = \dfrac{1}{x - 1} \Rightarrow x - 1 = \dfrac1y$`, 1), same(R`$g^{-1}(x) = 1 + \dfrac1x$`, 1), same(R`$x \in \mathbb{R}$, $x \neq 0$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Datryswch $|2x + 3| = |x - 6|$.`, R`Solve $|2x + 3| = |x - 6|$.`],
            ms: [same(R`$2x + 3 = x - 6 \Rightarrow x = -9$`, 1), same(R`$2x + 3 = -(x - 6) \Rightarrow x = 1$`, 1), same(R`$x = -9$, $x = 1$`, 1)] }] },

      // ===== Q8 (5) Proof by contradiction =====
      { topic: "functions", q: [R`Mae'r cwestiwn hwn yn ymwneud â phrawf.`, R`This question is about proof.`],
        p: [{ l: "", ty: "text", m: 5, q: [R`Defnyddiwch brawf drwy wrthddywediad i ddangos bod $\log_2 3$ yn afresymegol.`, R`Use proof by contradiction to show that $\log_2 3$ is irrational.`],
          ms: [[R`Tybio bod $\log_2 3 = \dfrac{p}{q}$, lle mae $p$ a $q$ yn gyfanrifau positif`, R`Assume $\log_2 3 = \dfrac{p}{q}$, where $p$ and $q$ are positive integers`, 1], same(R`$2^{p/q} = 3 \Rightarrow 2^p = 3^q$`, 1), [R`Mae $2^p$ yn eilrif (ar gyfer $p \geqslant 1$)`, R`$2^p$ is even (for $p \geqslant 1$)`, 1], [R`Mae $3^q$ yn odrif`, R`$3^q$ is odd`, 1], [R`Ni all eilrif fod yn hafal i odrif: gwrthddywediad, felly mae $\log_2 3$ yn afresymegol`, R`An even number cannot equal an odd number: contradiction, so $\log_2 3$ is irrational`, 1]] }] },

      // ===== Q9 (10) A parametric curve =====
      { topic: "parametric", q: [R`Mae cromlin wedi'i diffinio'n barametrig gan $x = t^2$, $y = t^3 - 12t$.`, R`A curve is defined parametrically by $x = t^2$, $y = t^3 - 12t$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Darganfyddwch $\dfrac{dy}{dx}$ yn nhermau $t$.`, R`Find $\dfrac{dy}{dx}$ in terms of $t$.`],
            ms: [same(R`$\dfrac{dx}{dt} = 2t$, $\dfrac{dy}{dt} = 3t^2 - 12$`, 1), same(R`$\dfrac{dy}{dx} = \dfrac{3t^2 - 12}{2t}$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Darganfyddwch gyfesurynnau'r pwyntiau ar y gromlin lle mae'r tangiad yn llorweddol.`, R`Find the coordinates of the points on the curve where the tangent is horizontal.`],
            ms: [same(R`$3t^2 - 12 = 0$, $t = \pm 2$`, 1), same(R`$t = 2$: $(4, -16)$`, 1), same(R`$t = -2$: $(4, 16)$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Darganfyddwch hafaliad y tangiad i'r gromlin yn y pwynt lle mae $t = 3$.`, R`Find the equation of the tangent to the curve at the point where $t = 3$.`],
            ms: [same(R`$(9, -9)$`, 1), same(R`$\dfrac{dy}{dx} = \dfrac{15}{6} = \dfrac52$`, 1), same(R`$y + 9 = \tfrac52(x - 9)$, $5x - 2y - 63 = 0$`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Darganfyddwch hafaliad Cartesaidd y gromlin.`, R`Find a Cartesian equation of the curve.`],
            ms: [same(R`$y = t(t^2 - 12)$, $y^2 = t^2(t^2 - 12)^2$`, 1), same(R`$y^2 = x(x - 12)^2$`, 1)] }] },

      // ===== Q10 (10) Integration by parts and substitution =====
      { topic: "int2", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Defnyddiwch integru fesul rhan i ddarganfod $\displaystyle\int x e^{3x}\,dx$.`, R`Use integration by parts to find $\displaystyle\int x e^{3x}\,dx$.`],
            ms: [same(R`$u = x$, $\dfrac{dv}{dx} = e^{3x}$, $v = \tfrac13 e^{3x}$`, 1), same(R`$\tfrac13 x e^{3x} - \displaystyle\int \tfrac13 e^{3x}\,dx$`, 1), same(R`$= \tfrac13 x e^{3x} - \tfrac19 e^{3x}$`, 1), same(R`$+ c$`, 1)] },
          { l: "(b)", ty: "num", m: 6, q: [R`Defnyddiwch yr amnewidiad $u = 2x^2 + 1$ i ddarganfod gwerth $\displaystyle\int_0^1 x(2x^2 + 1)^3\,dx$.`, R`Use the substitution $u = 2x^2 + 1$ to find the value of $\displaystyle\int_0^1 x(2x^2 + 1)^3\,dx$.`],
            a: [["gwerth|value", 5, 0.001, ""]], ms: [same(R`$du = 4x\,dx$`, 1), same(R`$\displaystyle\int \tfrac14 u^3\,du$`, 1), [R`Terfynau newydd: $u = 1$ i $u = 3$`, R`New limits: $u = 1$ to $u = 3$`, 1], same(R`$\left[\tfrac{1}{16}u^4\right]_1^3$`, 1), same(R`$= \tfrac{81 - 1}{16}$`, 1), same(R`$= 5$`, 1)] }] },

      // ===== Q11 (7) Partial fractions =====
      { topic: "int2", q: [R`Mae'r cwestiwn hwn yn ymwneud â $\dfrac{7x + 2}{(x - 1)(x + 2)}$.`, R`This question is about $\dfrac{7x + 2}{(x - 1)(x + 2)}$.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Mynegwch $\dfrac{7x + 2}{(x - 1)(x + 2)}$ mewn ffracsiynau rhannol.`, R`Express $\dfrac{7x + 2}{(x - 1)(x + 2)}$ in partial fractions.`],
            ms: [same(R`$7x + 2 \equiv A(x + 2) + B(x - 1)$`, 1), same(R`$x = 1$: $A = 3$; $x = -2$: $B = 4$`, 1), same(R`$\dfrac{3}{x - 1} + \dfrac{4}{x + 2}$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Darganfyddwch union werth $\displaystyle\int_2^5 \frac{7x + 2}{(x - 1)(x + 2)}\,dx$, gan roi eich ateb yn y ffurf $\ln k$.`, R`Find the exact value of $\displaystyle\int_2^5 \frac{7x + 2}{(x - 1)(x + 2)}\,dx$, giving your answer in the form $\ln k$.`],
            ms: [same(R`$\left[3\ln(x - 1) + 4\ln(x + 2)\right]_2^5$`, 1), same(R`$= (3\ln 4 + 4\ln 7) - (0 + 4\ln 4)$`, 1), same(R`$= 4\ln 7 - \ln 4$`, 1), same(R`$= \ln\dfrac{2401}{4}$`, 1)] }] },

      // ===== Q12 (6) The trapezium rule =====
      { topic: "numerical", q: [R`Mae'r cwestiwn hwn yn ymwneud â $\displaystyle\int_0^1 \sqrt{1 + x^3}\,dx$.`, R`This question is about $\displaystyle\int_0^1 \sqrt{1 + x^3}\,dx$.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Defnyddiwch y rheol trapesiwm gyda $5$ ordinad i ddarganfod brasamcan, yn gywir i $3$ lle degol.`, R`Use the trapezium rule with $5$ ordinates to find an approximation, correct to $3$ decimal places.`], a: [["brasamcan|approximation", 1.117, 0.0005, ""]],
            ms: [same(R`$h = 0.25$`, 1), same(R`$1,\ 1.00778,\ 1.06066,\ 1.18773,\ 1.41421$`, 1), same(R`$\tfrac{0.25}{2}\left[1 + 1.41421 + 2(1.00778 + 1.06066 + 1.18773)\right]$`, 1), same(R`$= 1.117$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Mae'r gromlin $y = \sqrt{1 + x^3}$ yn amgrwm ar gyfer $0 < x < 1$. Penderfynwch a yw eich ateb yn amcangyfrif rhy fawr neu rhy fach, gan roi rheswm.`, R`The curve $y = \sqrt{1 + x^3}$ is convex for $0 < x < 1$. Determine whether your answer is an overestimate or an underestimate, giving a reason.`],
            ms: [[R`Amcangyfrif rhy fawr`, R`An overestimate`, 1], [R`Mae'r trapesiymau'n gorwedd uwchben cromlin amgrwm`, R`The trapezia lie above a convex curve`, 1]] }] },

      // ===== Q13 (8) Rates of change and a stationary point =====
      { topic: "diff2", q: [R`Mae'r cwestiwn hwn yn ymwneud â chymwysiadau differu.`, R`This question is about applications of differentiation.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Mae cyfaint balŵn sfferig yn cynyddu ar gyfradd o $50$ cm$^3$ s$^{-1}$. Darganfyddwch y gyfradd y mae'r radiws yn cynyddu pan mae'r radiws yn $10$ cm.`, R`The volume of a spherical balloon is increasing at a rate of $50$ cm$^3$ s$^{-1}$. Find the rate at which the radius is increasing when the radius is $10$ cm.`],
            a: [["cyfradd|rate", 0.0398, 0.0005, "cm s⁻¹"]], ms: [same(R`$\dfrac{dV}{dr} = 4\pi r^2$`, 1), same(R`$\dfrac{dr}{dt} = \dfrac{dV/dt}{dV/dr} = \dfrac{50}{400\pi}$`, 1), same(R`$= 0.0398$ cm s$^{-1}$`, 1)] },
          { l: "(b)", ty: "text", m: 5, q: [R`Darganfyddwch union gyfesurynnau'r pwynt sefydlog ar y gromlin $y = x^2\ln x$, $x > 0$, a phenderfynwch ei natur.`, R`Find the exact coordinates of the stationary point on the curve $y = x^2\ln x$, $x > 0$, and determine its nature.`],
            ms: [same(R`$\dfrac{dy}{dx} = 2x\ln x + x$`, 1), same(R`$x(2\ln x + 1) = 0 \Rightarrow \ln x = -\tfrac12$`, 1), same(R`$x = e^{-1/2}$, $y = -\dfrac{1}{2e}$`, 1), same(R`$\dfrac{d^2y}{dx^2} = 2\ln x + 3$`, 1), [R`$= 2 > 0$, felly isafbwynt`, R`$= 2 > 0$, so a minimum`, 1]] }] },

      // ===== Q14 (8) Identities and a double-angle equation =====
      { topic: "trig2", q: [R`Dangoswch eich holl waith cyfrifo yn y cwestiwn hwn.`, R`Show all your working in this question.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Profwch fod $\dfrac{\sin 2x}{1 + \cos 2x} \equiv \tan x$.`, R`Prove that $\dfrac{\sin 2x}{1 + \cos 2x} \equiv \tan x$.`],
            ms: [same(R`$\sin 2x = 2\sin x\cos x$`, 1), same(R`$1 + \cos 2x = 2\cos^2 x$`, 1), same(R`$\dfrac{2\sin x\cos x}{2\cos^2 x} = \tan x$`, 1)] },
          { l: "(b)", ty: "text", m: 5, q: [R`Datryswch $3\cos 2\theta + \cos\theta + 2 = 0$ ar gyfer $0^\circ \leqslant \theta \leqslant 360^\circ$.`, R`Solve $3\cos 2\theta + \cos\theta + 2 = 0$ for $0^\circ \leqslant \theta \leqslant 360^\circ$.`],
            ms: [same(R`$3(2\cos^2\theta - 1) + \cos\theta + 2 = 0$`, 1), same(R`$6\cos^2\theta + \cos\theta - 1 = 0$, $(3\cos\theta - 1)(2\cos\theta + 1) = 0$`, 1), same(R`$\cos\theta = \tfrac13$: $\theta = 70.5^\circ, 289.5^\circ$`, 1), same(R`$\cos\theta = -\tfrac12$: $\theta = 120^\circ, 240^\circ$`, 1), [R`Pedwar ateb cywir, dim rhai ychwanegol`, R`All four correct, no extras`, 1]] }] },

      // ===== Q15 (7) A cooling model =====
      { topic: "diff2", q: [R`Mae tymheredd paned o de, $T\ ^\circ$C, $t$ munud ar ôl ei arllwys yn cael ei fodelu gan $T = 20 + 70e^{-kt}$. Ar ôl $10$ munud, $T = 60$.`, R`The temperature of a cup of tea, $T\ ^\circ$C, $t$ minutes after it is poured is modelled by $T = 20 + 70e^{-kt}$. After $10$ minutes, $T = 60$.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Darganfyddwch werth $k$, yn gywir i $3$ ffigur ystyrlon.`, R`Find the value of $k$, correct to $3$ significant figures.`], a: [["k", 0.0560, 0.0002, ""]],
            ms: [same(R`$60 = 20 + 70e^{-10k}$`, 1), same(R`$e^{-10k} = \tfrac47$, $k = \tfrac{1}{10}\ln\tfrac74$`, 1), same(R`$k = 0.0560$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch yr amser i'r te oeri i $30\ ^\circ$C.`, R`Find the time for the tea to cool to $30\ ^\circ$C.`], a: [["amser|time", 34.8, 0.2, "min"]],
            ms: [same(R`$e^{-kt} = \tfrac17$, $t = \dfrac{\ln 7}{k}$`, 1), same(R`$t = 34.8$ min`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch gyfradd newid y tymheredd yn syth ar ôl i'r te gael ei arllwys.`, R`Find the rate of change of temperature immediately after the tea is poured.`], a: [["cyfradd|rate", -3.92, 0.03, "°C min⁻¹"]],
            ms: [same(R`$\dfrac{dT}{dt} = -70ke^{-kt}$`, 1), same(R`$t = 0$: $-3.92\ ^\circ$C min$^{-1}$`, 1)] }] }
    ]
  });
})();
