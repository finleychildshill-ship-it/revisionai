// Further Maths AS Unit 2: Further Statistics A. Original questions in WJEC style. Format as fm1.js.
// Every answer is checked by /tmp/ans_u2.py (scipy/sympy). Critical values come from FMH.CRIT (scipy). Welsh is a first draft.
(window.UNITS = window.UNITS || []).push({
  id: "f2", subj: "fmaths", as: true, cy: "UG Uned 2: Ystadegaeth Bellach A", en: "AS Unit 2: Further Statistics A", short: { cy: "Uned 2", en: "Unit 2" }, colour: "#0f766e",
  topics: [
    {
      id: "fs-rv", cy: "Hapnewidynnau arwahanol", en: "Discrete random variables",
      n: [
        [R`$E(X) = \sum xP(X = x)$ a $\text{Var}(X) = E(X^2) - [E(X)]^2$. Mae $E(g(X)) = \sum g(x)P(X = x)$.`, R`$E(X) = \sum xP(X = x)$ and $\text{Var}(X) = E(X^2) - [E(X)]^2$. $E(g(X)) = \sum g(x)P(X = x)$.`],
        [R`$E(aX + b) = aE(X) + b$ a $\text{Var}(aX + b) = a^2\text{Var}(X)$: nid yw adio cysonyn yn newid y lledaeniad.`, R`$E(aX + b) = aE(X) + b$ and $\text{Var}(aX + b) = a^2\text{Var}(X)$: adding a constant doesn't change the spread.`],
        [R`$E(aX + bY) = aE(X) + bE(Y)$ bob amser. Os yw $X$ ac $Y$ yn **annibynnol**, $\text{Var}(aX + bY) = a^2\text{Var}(X) + b^2\text{Var}(Y)$. Sylwch: $\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y)$.`, R`$E(aX + bY) = aE(X) + bE(Y)$ always. If $X$ and $Y$ are **independent**, $\text{Var}(aX + bY) = a^2\text{Var}(X) + b^2\text{Var}(Y)$. Note: $\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y)$.`],
        [R`Os yw $X$ ac $Y$ yn annibynnol, $E(XY) = E(X)E(Y)$. Nid yw $X_1 + X_2$ (dau arsylwad annibynnol) yr un peth â $2X$: $\text{Var}(X_1 + X_2) = 2\text{Var}(X)$ ond $\text{Var}(2X) = 4\text{Var}(X)$.`, R`If $X$ and $Y$ are independent, $E(XY) = E(X)E(Y)$. $X_1 + X_2$ (two independent observations) is not the same as $2X$: $\text{Var}(X_1 + X_2) = 2\text{Var}(X)$ but $\text{Var}(2X) = 4\text{Var}(X)$.`]
      ],
      q: [
        { id: "q-fsrv-1", m: 3, q: [R`Mae gan $X$ y dosraniad isod. Darganfyddwch $E(X)$ a $\text{Var}(X)$.`, R`$X$ has the distribution below. Find $E(X)$ and $\text{Var}(X)$.`], tbl: { h: [R`$x$`, R`$1$`, R`$2$`, R`$3$`, R`$4$`], r: [[R`$P(X = x)$`, "0.1", "0.3", "0.4", "0.2"]] }, a: [["$E(X)$", 2.7], ["Var", 0.81]],
          h: [R`$E(X^2) = \sum x^2P(X = x)$.`, R`$E(X^2) = \sum x^2P(X = x)$.`],
          s: [[R`$E(X) = 0.1 + 0.6 + 1.2 + 0.8 = 2.7$`, R`$E(X^2) = 0.1 + 1.2 + 3.6 + 3.2 = 8.1$`, R`$\text{Var}(X) = 8.1 - 2.7^2 = 0.81$`], [R`$E(X) = 0.1 + 0.6 + 1.2 + 0.8 = 2.7$`, R`$E(X^2) = 0.1 + 1.2 + 3.6 + 3.2 = 8.1$`, R`$\text{Var}(X) = 8.1 - 2.7^2 = 0.81$`]] },
        { id: "q-fsrv-2", m: 2, q: [R`Mae $E(X) = 5$ a $\text{Var}(X) = 4$. Darganfyddwch $E(3X - 2)$ a $\text{Var}(3X - 2)$.`, R`$E(X) = 5$ and $\text{Var}(X) = 4$. Find $E(3X - 2)$ and $\text{Var}(3X - 2)$.`], a: [["$E$", 13], ["Var", 36]],
          h: [R`Mae'r $-2$ yn effeithio ar y cymedr yn unig.`, R`The $-2$ only affects the mean.`],
          s: [[R`$E(3X - 2) = 3(5) - 2 = 13$`, R`$\text{Var}(3X - 2) = 3^2 \times 4 = 36$`], [R`$E(3X - 2) = 3(5) - 2 = 13$`, R`$\text{Var}(3X - 2) = 3^2 \times 4 = 36$`]] },
        { id: "q-fsrv-3", m: 3, q: [R`Mae $X$ ac $Y$ yn annibynnol, gydag $E(X) = 4$, $\text{Var}(X) = 2$, $E(Y) = 3$, $\text{Var}(Y) = 5$. Darganfyddwch $E(2X - Y)$ a $\text{Var}(2X - Y)$.`, R`$X$ and $Y$ are independent, with $E(X) = 4$, $\text{Var}(X) = 2$, $E(Y) = 3$, $\text{Var}(Y) = 5$. Find $E(2X - Y)$ and $\text{Var}(2X - Y)$.`], a: [["$E$", 5], ["Var", 13]],
          h: [R`Mae'r amrywiannau'n **adio**, hyd yn oed gyda minws.`, R`The variances **add**, even with a minus.`],
          s: [[R`$E(2X - Y) = 8 - 3 = 5$`, R`$\text{Var}(2X - Y) = 4(2) + (-1)^2(5) = 13$`], [R`$E(2X - Y) = 8 - 3 = 5$`, R`$\text{Var}(2X - Y) = 4(2) + (-1)^2(5) = 13$`]] },
        { id: "q-fsrv-4", m: 1, q: [R`Mae $X$ ac $Y$ yn annibynnol gydag $E(X) = 4$ ac $E(Y) = 3$. Darganfyddwch $E(XY)$.`, R`$X$ and $Y$ are independent with $E(X) = 4$ and $E(Y) = 3$. Find $E(XY)$.`], a: [["", 12]],
          h: [R`Annibynnol: $E(XY) = E(X)E(Y)$.`, R`Independent: $E(XY) = E(X)E(Y)$.`],
          s: [[R`$E(XY) = 4 \times 3 = 12$`], [R`$E(XY) = 4 \times 3 = 12$`]] },
        { id: "q-fsrv-5", m: 2, q: [R`Mae $P(X = 1) = 0.5$, $P(X = 2) = 0.25$, $P(X = 4) = 0.25$. Darganfyddwch $E\left(\dfrac{1}{X}\right)$.`, R`$P(X = 1) = 0.5$, $P(X = 2) = 0.25$, $P(X = 4) = 0.25$. Find $E\left(\dfrac{1}{X}\right)$.`], a: [["", 0.6875]],
          h: [R`$\sum \dfrac{1}{x}P(X = x)$. Nid yw'n hafal i $\dfrac{1}{E(X)}$.`, R`$\sum \dfrac{1}{x}P(X = x)$. It is not equal to $\dfrac{1}{E(X)}$.`],
          s: [[R`$1(0.5) + \tfrac{1}{2}(0.25) + \tfrac{1}{4}(0.25) = 0.5 + 0.125 + 0.0625 = 0.6875$`], [R`$1(0.5) + \tfrac{1}{2}(0.25) + \tfrac{1}{4}(0.25) = 0.5 + 0.125 + 0.0625 = 0.6875$`]] },
        { id: "q-fsrv-6", m: 2, q: [R`Mae $\text{Var}(X) = 2$. Mae $X_1$, $X_2$, $X_3$ yn arsylwadau annibynnol o $X$. Darganfyddwch $\text{Var}(X_1 + X_2 + X_3)$ a $\text{Var}(3X)$.`, R`$\text{Var}(X) = 2$. $X_1$, $X_2$, $X_3$ are independent observations of $X$. Find $\text{Var}(X_1 + X_2 + X_3)$ and $\text{Var}(3X)$.`], a: [["$\\text{Var}(X_1 + X_2 + X_3)$", 6], ["$\\text{Var}(3X)$", 18]],
          h: [R`Tri amrywiant yn adio, yn erbyn $3^2$ gwaith un.`, R`Three variances adding, against $3^2$ times one.`],
          s: [[R`$\text{Var}(X_1 + X_2 + X_3) = 2 + 2 + 2 = 6$`, R`$\text{Var}(3X) = 9 \times 2 = 18$`], [R`$\text{Var}(X_1 + X_2 + X_3) = 2 + 2 + 2 = 6$`, R`$\text{Var}(3X) = 9 \times 2 = 18$`]] }
      ],
      c: [
        [R`Disgwyliad`, R`Expectation`, R`$E(X) = \sum xP(X = x)$: y cymedr hirdymor.`, R`$E(X) = \sum xP(X = x)$: the long-run mean.`],
        [R`Amrywiant`, R`Variance`, R`$\text{Var}(X) = E(X^2) - [E(X)]^2$.`, R`$\text{Var}(X) = E(X^2) - [E(X)]^2$.`],
        [R`Ffwythiant o $X$`, R`Function of $X$`, R`$E(g(X)) = \sum g(x)P(X = x)$.`, R`$E(g(X)) = \sum g(x)P(X = x)$.`],
        [R`Trawsffurfiad llinol`, R`Linear transformation`, R`$E(aX + b) = aE(X) + b$; $\text{Var}(aX + b) = a^2\text{Var}(X)$.`, R`$E(aX + b) = aE(X) + b$; $\text{Var}(aX + b) = a^2\text{Var}(X)$.`],
        [R`Swm disgwyliadau`, R`Sum of expectations`, R`$E(aX + bY) = aE(X) + bE(Y)$ (bob amser).`, R`$E(aX + bY) = aE(X) + bE(Y)$ (always).`],
        [R`Swm amrywiannau`, R`Sum of variances`, R`Annibynnol: $\text{Var}(aX + bY) = a^2\text{Var}(X) + b^2\text{Var}(Y)$.`, R`Independent: $\text{Var}(aX + bY) = a^2\text{Var}(X) + b^2\text{Var}(Y)$.`],
        [R`Amrywiant gwahaniaeth`, R`Variance of a difference`, R`$\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y)$ (annibynnol).`, R`$\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y)$ (independent).`],
        [R`Lluoswm annibynnol`, R`Independent product`, R`$E(XY) = E(X)E(Y)$ os yw $X$ ac $Y$ yn annibynnol.`, R`$E(XY) = E(X)E(Y)$ if $X$ and $Y$ are independent.`],
        [R`$X_1 + X_2$ yn erbyn $2X$`, R`$X_1 + X_2$ vs $2X$`, R`$\text{Var}(X_1 + X_2) = 2\text{Var}(X)$; $\text{Var}(2X) = 4\text{Var}(X)$.`, R`$\text{Var}(X_1 + X_2) = 2\text{Var}(X)$; $\text{Var}(2X) = 4\text{Var}(X)$.`],
        [R`Gwyriad safonol`, R`Standard deviation`, R`$\sigma = \sqrt{\text{Var}(X)}$.`, R`$\sigma = \sqrt{\text{Var}(X)}$.`]
      ]
    },
    {
      id: "fs-crv", cy: "Hapnewidynnau di-dor", en: "Continuous random variables",
      n: [
        [R`Mae gan hapnewidyn di-dor **ffwythiant dwysedd tebygolrwydd** (ffdt) $f(x) \ge 0$ gyda $\displaystyle\int_{-\infty}^{\infty} f(x)\,dx = 1$. Mae $P(a < X < b) = \displaystyle\int_a^b f(x)\,dx$, ac mae $P(X = a) = 0$.`, R`A continuous random variable has a **probability density function** (pdf) $f(x) \ge 0$ with $\displaystyle\int_{-\infty}^{\infty} f(x)\,dx = 1$. $P(a < X < b) = \displaystyle\int_a^b f(x)\,dx$, and $P(X = a) = 0$.`],
        [R`**Ffwythiant dosraniad cronnus** (fdc): $F(x) = P(X \le x) = \displaystyle\int_{-\infty}^{x} f(t)\,dt$, a $f(x) = F'(x)$.`, R`**Cumulative distribution function** (cdf): $F(x) = P(X \le x) = \displaystyle\int_{-\infty}^{x} f(t)\,dt$, and $f(x) = F'(x)$.`],
        [R`**Canolrif** $m$: $F(m) = 0.5$. Chwartelau: $F(q_1) = 0.25$, $F(q_3) = 0.75$. **Modd**: lle mae $f(x)$ yn fwyaf.`, R`**Median** $m$: $F(m) = 0.5$. Quartiles: $F(q_1) = 0.25$, $F(q_3) = 0.75$. **Mode**: where $f(x)$ is greatest.`],
        [R`$E(X) = \displaystyle\int xf(x)\,dx$, $E(g(X)) = \displaystyle\int g(x)f(x)\,dx$, $\text{Var}(X) = E(X^2) - [E(X)]^2$.`, R`$E(X) = \displaystyle\int xf(x)\,dx$, $E(g(X)) = \displaystyle\int g(x)f(x)\,dx$, $\text{Var}(X) = E(X^2) - [E(X)]^2$.`]
      ],
      q: [
        { id: "q-fscrv-1", m: 2, q: [R`Mae gan $X$ ffdt $f(x) = kx$ ar gyfer $0 \le x \le 2$ (a $0$ fel arall). Darganfyddwch $k$.`, R`$X$ has pdf $f(x) = kx$ for $0 \le x \le 2$ (and $0$ otherwise). Find $k$.`], a: [["$k$", 0.5]],
          h: [R`Rhaid i'r arwynebedd fod yn $1$.`, R`The area must be $1$.`],
          s: [[R`$\displaystyle\int_0^2 kx\,dx = \left[\tfrac{1}{2}kx^2\right]_0^2 = 2k = 1$`, R`$k = 0.5$`], [R`$\displaystyle\int_0^2 kx\,dx = \left[\tfrac{1}{2}kx^2\right]_0^2 = 2k = 1$`, R`$k = 0.5$`]] },
        { id: "q-fscrv-2", m: 2, q: [R`Ar gyfer yr un $X$ ($f(x) = \tfrac{1}{2}x$, $0 \le x \le 2$), darganfyddwch $P(X < 1)$.`, R`For the same $X$ ($f(x) = \tfrac{1}{2}x$, $0 \le x \le 2$), find $P(X < 1)$.`], a: [["", 0.25]],
          h: [R`Integrwch o $0$ i $1$.`, R`Integrate from $0$ to $1$.`],
          s: [[R`$\displaystyle\int_0^1 \tfrac{1}{2}x\,dx = \left[\tfrac{1}{4}x^2\right]_0^1 = 0.25$`], [R`$\displaystyle\int_0^1 \tfrac{1}{2}x\,dx = \left[\tfrac{1}{4}x^2\right]_0^1 = 0.25$`]] },
        { id: "q-fscrv-3", m: 4, q: [R`Mae gan $X$ ffdt $f(x) = \tfrac{3}{8}x^2$ ar gyfer $0 \le x \le 2$. Darganfyddwch $E(X)$ a $\text{Var}(X)$.`, R`$X$ has pdf $f(x) = \tfrac{3}{8}x^2$ for $0 \le x \le 2$. Find $E(X)$ and $\text{Var}(X)$.`], a: [["$E(X)$", 1.5], ["Var", 0.15]],
          h: [R`$E(X^2) = \displaystyle\int_0^2 x^2 \cdot \tfrac{3}{8}x^2\,dx$.`, R`$E(X^2) = \displaystyle\int_0^2 x^2 \cdot \tfrac{3}{8}x^2\,dx$.`],
          s: [[R`$E(X) = \displaystyle\int_0^2 \tfrac{3}{8}x^3\,dx = \tfrac{3}{32}(16) = 1.5$`, R`$E(X^2) = \displaystyle\int_0^2 \tfrac{3}{8}x^4\,dx = \tfrac{3}{40}(32) = 2.4$`, R`$\text{Var}(X) = 2.4 - 1.5^2 = 0.15$`], [R`$E(X) = \displaystyle\int_0^2 \tfrac{3}{8}x^3\,dx = \tfrac{3}{32}(16) = 1.5$`, R`$E(X^2) = \displaystyle\int_0^2 \tfrac{3}{8}x^4\,dx = \tfrac{3}{40}(32) = 2.4$`, R`$\text{Var}(X) = 2.4 - 1.5^2 = 0.15$`]] },
        { id: "q-fscrv-4", m: 2, q: [R`Mae gan $X$ fdc $F(x) = \tfrac{1}{4}x^2$ ar gyfer $0 \le x \le 2$. Darganfyddwch y canolrif (3 ff.y.).`, R`$X$ has cdf $F(x) = \tfrac{1}{4}x^2$ for $0 \le x \le 2$. Find the median (3 s.f.).`], a: [["", Math.SQRT2]],
          h: [R`Datryswch $F(m) = 0.5$.`, R`Solve $F(m) = 0.5$.`],
          s: [[R`$\tfrac{1}{4}m^2 = 0.5 \Rightarrow m^2 = 2$`, R`$m = \sqrt{2} = 1.41$`], [R`$\tfrac{1}{4}m^2 = 0.5 \Rightarrow m^2 = 2$`, R`$m = \sqrt{2} = 1.41$`]] },
        { id: "q-fscrv-5", m: 2, q: [R`Mae gan $X$ fdc $F(x) = \tfrac{1}{27}x^3$ ar gyfer $0 \le x \le 3$. Darganfyddwch $f(2)$ (3 ff.y.).`, R`$X$ has cdf $F(x) = \tfrac{1}{27}x^3$ for $0 \le x \le 3$. Find $f(2)$ (3 s.f.).`], a: [["", 4 / 9]],
          h: [R`$f(x) = F'(x)$.`, R`$f(x) = F'(x)$.`],
          s: [[R`$f(x) = \tfrac{3x^2}{27} = \tfrac{x^2}{9}$`, R`$f(2) = \tfrac{4}{9} = 0.444$`], [R`$f(x) = \tfrac{3x^2}{27} = \tfrac{x^2}{9}$`, R`$f(2) = \tfrac{4}{9} = 0.444$`]] },
        { id: "q-fscrv-6", m: 3, q: [R`Mae gan $X$ ffdt $f(x) = \tfrac{1}{2}x$ ar gyfer $0 \le x \le 2$. Darganfyddwch $E(X)$ ac $E(3X + 1)$ (3 ff.y.).`, R`$X$ has pdf $f(x) = \tfrac{1}{2}x$ for $0 \le x \le 2$. Find $E(X)$ and $E(3X + 1)$ (3 s.f.).`], a: [["$E(X)$", 4 / 3], ["$E(3X + 1)$", 5]],
          h: [R`$E(3X + 1) = 3E(X) + 1$.`, R`$E(3X + 1) = 3E(X) + 1$.`],
          s: [[R`$E(X) = \displaystyle\int_0^2 \tfrac{1}{2}x^2\,dx = \tfrac{8}{6} = \tfrac{4}{3}$`, R`$E(3X + 1) = 3 \times \tfrac{4}{3} + 1 = 5$`], [R`$E(X) = \displaystyle\int_0^2 \tfrac{1}{2}x^2\,dx = \tfrac{8}{6} = \tfrac{4}{3}$`, R`$E(3X + 1) = 3 \times \tfrac{4}{3} + 1 = 5$`]] }
      ],
      c: [
        [R`Ffwythiant dwysedd tebygolrwydd`, R`Probability density function`, R`$f(x) \ge 0$, cyfanswm arwynebedd $1$; tebygolrwydd = arwynebedd dan y gromlin.`, R`$f(x) \ge 0$, total area $1$; probability = area under the curve.`],
        [R`Tebygolrwydd ystod`, R`Probability of a range`, R`$P(a < X < b) = \int_a^b f(x)\,dx$.`, R`$P(a < X < b) = \int_a^b f(x)\,dx$.`],
        [R`Tebygolrwydd pwynt`, R`Probability of a point`, R`$P(X = a) = 0$ ar gyfer newidyn di-dor, felly mae $<$ a $\le$ yr un fath.`, R`$P(X = a) = 0$ for a continuous variable, so $<$ and $\le$ are the same.`],
        [R`Ffwythiant dosraniad cronnus`, R`Cumulative distribution function`, R`$F(x) = P(X \le x)$; mae'n cynyddu o $0$ i $1$.`, R`$F(x) = P(X \le x)$; it increases from $0$ to $1$.`],
        [R`O'r fdc i'r ffdt`, R`From cdf to pdf`, R`$f(x) = F'(x)$.`, R`$f(x) = F'(x)$.`],
        [R`Canolrif`, R`Median`, R`Datrys $F(m) = 0.5$.`, R`Solve $F(m) = 0.5$.`],
        [R`Chwartelau`, R`Quartiles`, R`$F(q_1) = 0.25$, $F(q_3) = 0.75$; amrediad rhyngchwartel $q_3 - q_1$.`, R`$F(q_1) = 0.25$, $F(q_3) = 0.75$; interquartile range $q_3 - q_1$.`],
        [R`Modd`, R`Mode`, R`Gwerth $x$ lle mae $f(x)$ ar ei uchaf (gall fod ar ben yr amrediad).`, R`The value of $x$ where $f(x)$ is greatest (it can be at an end of the range).`],
        [R`Disgwyliad di-dor`, R`Continuous expectation`, R`$E(X) = \int xf(x)\,dx$; $E(g(X)) = \int g(x)f(x)\,dx$.`, R`$E(X) = \int xf(x)\,dx$; $E(g(X)) = \int g(x)f(x)\,dx$.`],
        [R`Amrywiant di-dor`, R`Continuous variance`, R`$\text{Var}(X) = \int x^2f(x)\,dx - [E(X)]^2$.`, R`$\text{Var}(X) = \int x^2f(x)\,dx - [E(X)]^2$.`]
      ]
    },
    {
      id: "fs-pois", cy: "Dosraniadau Poisson ac esbonyddol", en: "Poisson and exponential distributions",
      n: [
        [R`Mae $X \sim \text{Po}(\lambda)$ yn cyfrif digwyddiadau sy'n digwydd ar hap, yn annibynnol, fesul un, ar gyfradd gyson: $P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$, $r = 0, 1, 2, \ldots$`, R`$X \sim \text{Po}(\lambda)$ counts events that happen at random, independently, one at a time, at a constant rate: $P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$, $r = 0, 1, 2, \ldots$`],
        [R`$E(X) = \text{Var}(X) = \lambda$. Os yw $X \sim \text{Po}(\lambda)$ ac $Y \sim \text{Po}(\mu)$ yn annibynnol, mae $X + Y \sim \text{Po}(\lambda + \mu)$. Mae'r gyfradd yn graddio gyda'r cyfwng: $3$ y funud yw $15$ mewn $5$ munud.`, R`$E(X) = \text{Var}(X) = \lambda$. If $X \sim \text{Po}(\lambda)$ and $Y \sim \text{Po}(\mu)$ are independent, $X + Y \sim \text{Po}(\lambda + \mu)$. The rate scales with the interval: $3$ per minute is $15$ in $5$ minutes.`],
        [R`**Brasamcan:** os yw $n$ yn fawr a $p$ yn fach, mae $\text{B}(n, p) \approx \text{Po}(np)$.`, R`**Approximation:** if $n$ is large and $p$ is small, $\text{B}(n, p) \approx \text{Po}(np)$.`],
        [R`**Esbonyddol:** yr amser $T$ rhwng digwyddiadau Poisson (cyfradd $\lambda$): $f(t) = \lambda e^{-\lambda t}$, $F(t) = 1 - e^{-\lambda t}$, $P(T > t) = e^{-\lambda t}$, $E(T) = \dfrac{1}{\lambda}$, $\text{Var}(T) = \dfrac{1}{\lambda^2}$.`, R`**Exponential:** the time $T$ between Poisson events (rate $\lambda$): $f(t) = \lambda e^{-\lambda t}$, $F(t) = 1 - e^{-\lambda t}$, $P(T > t) = e^{-\lambda t}$, $E(T) = \dfrac{1}{\lambda}$, $\text{Var}(T) = \dfrac{1}{\lambda^2}$.`]
      ],
      q: [
        { id: "q-fspo-1", m: 2, q: [R`Mae $X \sim \text{Po}(3)$. Darganfyddwch $P(X = 2)$ (4 ll.d.).`, R`$X \sim \text{Po}(3)$. Find $P(X = 2)$ (4 d.p.).`], a: [["", Math.exp(-3) * 4.5, 0.00006]],
          h: [R`$\dfrac{e^{-3}3^2}{2!}$.`, R`$\dfrac{e^{-3}3^2}{2!}$.`],
          s: [[R`$\dfrac{e^{-3} \times 9}{2} = 0.2240$`], [R`$\dfrac{e^{-3} \times 9}{2} = 0.2240$`]] },
        { id: "q-fspo-2", m: 2, q: [R`Mae $X \sim \text{Po}(3)$. Darganfyddwch $P(X \le 2)$ (4 ll.d.).`, R`$X \sim \text{Po}(3)$. Find $P(X \le 2)$ (4 d.p.).`], a: [["", Math.exp(-3) * 8.5, 0.00006]],
          h: [R`$P(0) + P(1) + P(2)$.`, R`$P(0) + P(1) + P(2)$.`],
          s: [[R`$e^{-3}\left(1 + 3 + \tfrac{9}{2}\right) = 8.5e^{-3} = 0.4232$`], [R`$e^{-3}\left(1 + 3 + \tfrac{9}{2}\right) = 8.5e^{-3} = 0.4232$`]] },
        { id: "q-fspo-3", m: 3, q: [R`Mae $X \sim \text{Po}(2)$ ac $Y \sim \text{Po}(1.5)$ yn annibynnol. Darganfyddwch $P(X + Y = 3)$ (4 ll.d.).`, R`$X \sim \text{Po}(2)$ and $Y \sim \text{Po}(1.5)$ are independent. Find $P(X + Y = 3)$ (4 d.p.).`], a: [["", (Math.exp(-3.5) * 3.5 ** 3) / 6, 0.00006]],
          h: [R`$X + Y \sim \text{Po}(3.5)$.`, R`$X + Y \sim \text{Po}(3.5)$.`],
          s: [[R`$X + Y \sim \text{Po}(3.5)$`, R`$\dfrac{e^{-3.5}3.5^3}{3!} = 0.2158$`], [R`$X + Y \sim \text{Po}(3.5)$`, R`$\dfrac{e^{-3.5}3.5^3}{3!} = 0.2158$`]] },
        { id: "q-fspo-4", m: 2, q: [R`Mae $1\%$ o fylbiau'n ddiffygiol. Mewn bocs o $200$, defnyddiwch frasamcan Poisson i ddarganfod y tebygolrwydd nad oes **dim** bylbiau diffygiol (4 ll.d.).`, R`$1\%$ of bulbs are faulty. In a box of $200$, use a Poisson approximation to find the probability that there are **no** faulty bulbs (4 d.p.).`], a: [["", Math.exp(-2), 0.00006]],
          h: [R`$\lambda = np = 200 \times 0.01$.`, R`$\lambda = np = 200 \times 0.01$.`],
          s: [[R`$\text{B}(200, 0.01) \approx \text{Po}(2)$`, R`$P(X = 0) = e^{-2} = 0.1353$`], [R`$\text{B}(200, 0.01) \approx \text{Po}(2)$`, R`$P(X = 0) = e^{-2} = 0.1353$`]] },
        { id: "q-fspo-5", m: 2, q: [R`Mae'r amser $T$ (munudau) rhwng galwadau yn esbonyddol gyda $\lambda = 0.5$. Darganfyddwch $P(T > 3)$ (4 ll.d.).`, R`The time $T$ (minutes) between calls is exponential with $\lambda = 0.5$. Find $P(T > 3)$ (4 d.p.).`], a: [["", Math.exp(-1.5), 0.00006]],
          h: [R`$P(T > t) = e^{-\lambda t}$.`, R`$P(T > t) = e^{-\lambda t}$.`],
          s: [[R`$e^{-0.5 \times 3} = e^{-1.5} = 0.2231$`], [R`$e^{-0.5 \times 3} = e^{-1.5} = 0.2231$`]] },
        { id: "q-fspo-6", m: 3, q: [R`Mae gan amser esbonyddol $T$ gymedr $4$ munud. Darganfyddwch $\lambda$ a chanolrif $T$ (3 ff.y.).`, R`An exponential time $T$ has mean $4$ minutes. Find $\lambda$ and the median of $T$ (3 s.f.).`], a: [["$\\lambda$", 0.25], ["canolrif|median", 4 * Math.LN2]],
          h: [R`$E(T) = \dfrac{1}{\lambda}$; canolrif: $1 - e^{-\lambda m} = 0.5$.`, R`$E(T) = \dfrac{1}{\lambda}$; median: $1 - e^{-\lambda m} = 0.5$.`],
          s: [[R`$\lambda = \tfrac{1}{4} = 0.25$`, R`$e^{-0.25m} = 0.5 \Rightarrow m = 4\ln 2 = 2.77$`], [R`$\lambda = \tfrac{1}{4} = 0.25$`, R`$e^{-0.25m} = 0.5 \Rightarrow m = 4\ln 2 = 2.77$`]] }
      ],
      c: [
        [R`Dosraniad Poisson`, R`Poisson distribution`, R`$P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$ ar gyfer $r = 0, 1, 2, \ldots$`, R`$P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$ for $r = 0, 1, 2, \ldots$`],
        [R`Amodau Poisson`, R`Poisson conditions`, R`Digwyddiadau ar hap, yn annibynnol, fesul un, ar gyfradd gymedrig gyson.`, R`Events at random, independently, one at a time, at a constant mean rate.`],
        [R`Cymedr ac amrywiant Poisson`, R`Poisson mean and variance`, R`$E(X) = \text{Var}(X) = \lambda$. Os yw cymedr sampl $\approx$ amrywiant, mae Poisson yn addas.`, R`$E(X) = \text{Var}(X) = \lambda$. If sample mean $\approx$ variance, Poisson is suitable.`],
        [R`Swm Poisson`, R`Sum of Poissons`, R`$\text{Po}(\lambda) + \text{Po}(\mu) = \text{Po}(\lambda + \mu)$ (annibynnol).`, R`$\text{Po}(\lambda) + \text{Po}(\mu) = \text{Po}(\lambda + \mu)$ (independent).`],
        [R`Graddio'r gyfradd`, R`Scaling the rate`, R`Os yw'r cyfwng $k$ gwaith yn hirach, mae $\lambda$ yn $k$ gwaith yn fwy.`, R`If the interval is $k$ times longer, $\lambda$ is $k$ times bigger.`],
        [R`Brasamcan Poisson i'r binomial`, R`Poisson approximation to binomial`, R`$\text{B}(n, p) \approx \text{Po}(np)$ pan $n$ yn fawr a $p$ yn fach.`, R`$\text{B}(n, p) \approx \text{Po}(np)$ when $n$ is large and $p$ is small.`],
        [R`Dosraniad esbonyddol`, R`Exponential distribution`, R`$f(t) = \lambda e^{-\lambda t}$ ar gyfer $t \ge 0$: yr amser rhwng digwyddiadau Poisson.`, R`$f(t) = \lambda e^{-\lambda t}$ for $t \ge 0$: the time between Poisson events.`],
        [R`Fdc esbonyddol`, R`Exponential cdf`, R`$F(t) = 1 - e^{-\lambda t}$; $P(T > t) = e^{-\lambda t}$.`, R`$F(t) = 1 - e^{-\lambda t}$; $P(T > t) = e^{-\lambda t}$.`],
        [R`Cymedr ac amrywiant esbonyddol`, R`Exponential mean and variance`, R`$E(T) = \dfrac{1}{\lambda}$, $\text{Var}(T) = \dfrac{1}{\lambda^2}$.`, R`$E(T) = \dfrac{1}{\lambda}$, $\text{Var}(T) = \dfrac{1}{\lambda^2}$.`],
        [R`Canolrif esbonyddol`, R`Exponential median`, R`$m = \dfrac{\ln 2}{\lambda}$ (llai na'r cymedr).`, R`$m = \dfrac{\ln 2}{\lambda}$ (less than the mean).`]
      ]
    },
    {
      id: "fs-corr", cy: "Cydberthyniad ac atchwel", en: "Correlation and regression",
      n: [
        [R`**CCMP** (cyfernod cydberthyniad moment lluoswm): $r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$, lle $S_{xy} = \sum xy - \dfrac{\sum x\sum y}{n}$ a $S_{xx} = \sum x^2 - \dfrac{(\sum x)^2}{n}$. Mae $-1 \le r \le 1$.`, R`**PMCC** (product moment correlation coefficient): $r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$, where $S_{xy} = \sum xy - \dfrac{\sum x\sum y}{n}$ and $S_{xx} = \sum x^2 - \dfrac{(\sum x)^2}{n}$. $-1 \le r \le 1$.`],
        [R`**Prawf:** $\text{H}_0$: $\rho = 0$; $\text{H}_1$: $\rho \ne 0$ (dwy gynffon) neu $\rho > 0$ / $\rho < 0$ (un gynffon). Cymharwch $|r|$ â'r gwerth critigol ar gyfer $n$. Os yw'n fwy, gwrthodwch $\text{H}_0$.`, R`**Test:** $\text{H}_0$: $\rho = 0$; $\text{H}_1$: $\rho \ne 0$ (two-tailed) or $\rho > 0$ / $\rho < 0$ (one-tailed). Compare $|r|$ with the critical value for $n$. If it is bigger, reject $\text{H}_0$.`],
        [R`**Spearman:** rhestrwch y ddau newidyn, yna $r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$, lle $d$ yw'r gwahaniaeth rhwng y rhestrau. Defnyddiwch pan fo'r data'n rhestrau neu'r berthynas yn fonotonig ond nid yn llinol.`, R`**Spearman:** rank both variables, then $r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$, where $d$ is the difference in ranks. Use it when the data are ranks or the relationship is monotonic but not linear.`],
        [R`**Llinell atchwel $y$ ar $x$:** $y = a + bx$ gyda $b = \dfrac{S_{xy}}{S_{xx}}$ ac $a = \bar{y} - b\bar{x}$. Mae'n lleihau swm sgwariau'r gweddillion fertigol. Rhagfynegwch o fewn ystod y data (rhyngosod) yn unig.`, R`**Regression line of $y$ on $x$:** $y = a + bx$ with $b = \dfrac{S_{xy}}{S_{xx}}$ and $a = \bar{y} - b\bar{x}$. It minimises the sum of squared vertical residuals. Only predict within the range of the data (interpolation).`]
      ],
      q: [
        { id: "q-fsco-1", m: 2, q: [R`Ar gyfer set o ddata, $S_{xx} = 40$, $S_{yy} = 90$ ac $S_{xy} = 48$. Darganfyddwch $r$.`, R`For a set of data, $S_{xx} = 40$, $S_{yy} = 90$ and $S_{xy} = 48$. Find $r$.`], a: [["$r$", 0.8]],
          h: [R`$r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$.`, R`$r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$.`],
          s: [[R`$\dfrac{48}{\sqrt{40 \times 90}} = \dfrac{48}{60} = 0.8$`], [R`$\dfrac{48}{\sqrt{40 \times 90}} = \dfrac{48}{60} = 0.8$`]] },
        { id: "q-fsco-2", m: 2, q: [R`Mae $r = 0.8$ ar gyfer $n = 10$ pâr. Y gwerth critigol ar gyfer prawf dwy gynffon ar lefel $5\%$ yw $0.6319$. Beth yw'r casgliad?`, R`$r = 0.8$ for $n = 10$ pairs. The critical value for a two-tailed test at the $5\%$ level is $0.6319$. What is the conclusion?`],
          o: [["Gwrthod $\\text{H}_0$: mae tystiolaeth o gydberthyniad", "Reject $\\text{H}_0$: there is evidence of correlation"], ["Peidio â gwrthod $\\text{H}_0$: dim tystiolaeth o gydberthyniad", "Do not reject $\\text{H}_0$: no evidence of correlation"], ["Mae $x$ yn achosi $y$", "$x$ causes $y$"], ["Mae $\\rho = 0.8$", "$\\rho = 0.8$"]], k: 0,
          h: [R`Cymharwch $|r|$ â'r gwerth critigol.`, R`Compare $|r|$ with the critical value.`],
          s: [[R`$0.8 > 0.6319$, felly gwrthodwch $\text{H}_0$: mae tystiolaeth ar lefel $5\%$ o gydberthyniad. (Nid yw cydberthyniad yn profi achosiaeth.)`], [R`$0.8 > 0.6319$, so reject $\text{H}_0$: there is evidence at the $5\%$ level of correlation. (Correlation doesn't prove causation.)`]] },
        { id: "q-fsco-3", m: 2, q: [R`Ar gyfer $n = 8$ pâr o restrau, $\sum d^2 = 12$. Darganfyddwch gyfernod Spearman $r_s$ (3 ff.y.).`, R`For $n = 8$ pairs of ranks, $\sum d^2 = 12$. Find Spearman's coefficient $r_s$ (3 s.f.).`], a: [["$r_s$", 1 - 72 / 504]],
          h: [R`$1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$.`, R`$1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$.`],
          s: [[R`$1 - \dfrac{6 \times 12}{8 \times 63} = 1 - \dfrac{72}{504} = 0.857$`], [R`$1 - \dfrac{6 \times 12}{8 \times 63} = 1 - \dfrac{72}{504} = 0.857$`]] },
        { id: "q-fsco-4", m: 3, q: [R`Mae $S_{xx} = 40$, $S_{xy} = 48$, $\bar{x} = 5$ ac $\bar{y} = 12$. Darganfyddwch y llinell atchwel $y = a + bx$.`, R`$S_{xx} = 40$, $S_{xy} = 48$, $\bar{x} = 5$ and $\bar{y} = 12$. Find the regression line $y = a + bx$.`], a: [["$a$", 6], ["$b$", 1.2]],
          h: [R`$b = \dfrac{S_{xy}}{S_{xx}}$; mae'r llinell yn mynd drwy $(\bar{x}, \bar{y})$.`, R`$b = \dfrac{S_{xy}}{S_{xx}}$; the line passes through $(\bar{x}, \bar{y})$.`],
          s: [[R`$b = \dfrac{48}{40} = 1.2$`, R`$a = 12 - 1.2 \times 5 = 6$`, R`$y = 6 + 1.2x$`], [R`$b = \dfrac{48}{40} = 1.2$`, R`$a = 12 - 1.2 \times 5 = 6$`, R`$y = 6 + 1.2x$`]] },
        { id: "q-fsco-5", m: 1, q: [R`Defnyddiwch $y = 6 + 1.2x$ i ragfynegi $y$ pan $x = 7$.`, R`Use $y = 6 + 1.2x$ to predict $y$ when $x = 7$.`], a: [["", 14.4]],
          h: [R`Amnewidiwch.`, R`Substitute.`],
          s: [[R`$6 + 1.2 \times 7 = 14.4$`], [R`$6 + 1.2 \times 7 = 14.4$`]] },
        { id: "q-fsco-6", m: 1, q: [R`Mae gan ddata berthynas sy'n cynyddu bob amser ond sy'n grwm iawn. Pa gyfernod sydd fwyaf addas?`, R`Some data have a relationship that always increases but is strongly curved. Which coefficient is most suitable?`],
          o: [["Spearman, gan ei fod yn mesur perthynas fonotonig", "Spearman, as it measures a monotonic relationship"], ["CCMP, gan ei fod yn fwy cywir", "PMCC, as it is more accurate"], ["CCMP, gan fod y data'n cynyddu", "PMCC, as the data increase"], ["Nid oes cyfernod addas", "No coefficient is suitable"]], k: 0,
          h: [R`Mae CCMP yn mesur perthynas **linol**.`, R`PMCC measures a **linear** relationship.`],
          s: [[R`Mae CCMP yn mesur cysylltiad llinol; mae Spearman yn mesur a yw'r rhestrau'n symud gyda'i gilydd (monotonig).`], [R`PMCC measures linear association; Spearman measures whether the ranks move together (monotonic).`]] }
      ],
      c: [
        [R`CCMP`, R`PMCC`, R`$r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$: mesur o gydberthyniad **llinol**, $-1 \le r \le 1$.`, R`$r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$: a measure of **linear** correlation, $-1 \le r \le 1$.`],
        [R`$S_{xy}$`, R`$S_{xy}$`, R`$\sum xy - \dfrac{\sum x \sum y}{n} = \sum(x - \bar{x})(y - \bar{y})$.`, R`$\sum xy - \dfrac{\sum x \sum y}{n} = \sum(x - \bar{x})(y - \bar{y})$.`],
        [R`$S_{xx}$`, R`$S_{xx}$`, R`$\sum x^2 - \dfrac{(\sum x)^2}{n}$.`, R`$\sum x^2 - \dfrac{(\sum x)^2}{n}$.`],
        [R`Rhagdybiaethau prawf CCMP`, R`PMCC test hypotheses`, R`$\text{H}_0$: $\rho = 0$; $\text{H}_1$: $\rho \ne 0$, $\rho > 0$ neu $\rho < 0$.`, R`$\text{H}_0$: $\rho = 0$; $\text{H}_1$: $\rho \ne 0$, $\rho > 0$ or $\rho < 0$.`],
        [R`Rhagdybiaeth prawf CCMP`, R`PMCC test assumption`, R`Mae'r data o ddosraniad normal deunewidyn.`, R`The data come from a bivariate normal distribution.`],
        [R`Cyfernod Spearman`, R`Spearman's coefficient`, R`$r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$, wedi'i gyfrifo o'r rhestrau.`, R`$r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$, calculated from the ranks.`],
        [R`Pryd i ddefnyddio Spearman`, R`When to use Spearman`, R`Data wedi'u rhestru, perthynas fonotonig aflinol, neu ddata nad ydynt yn normal.`, R`Ranked data, a non-linear monotonic relationship, or data that aren't normal.`],
        [R`Graddiant atchwel`, R`Regression gradient`, R`$b = \dfrac{S_{xy}}{S_{xx}}$.`, R`$b = \dfrac{S_{xy}}{S_{xx}}$.`],
        [R`Rhyngdoriad atchwel`, R`Regression intercept`, R`$a = \bar{y} - b\bar{x}$: mae'r llinell yn mynd drwy $(\bar{x}, \bar{y})$.`, R`$a = \bar{y} - b\bar{x}$: the line passes through $(\bar{x}, \bar{y})$.`],
        [R`Allosod`, R`Extrapolation`, R`Rhagfynegi y tu allan i ystod y data: annibynadwy.`, R`Predicting outside the range of the data: unreliable.`]
      ]
    },
    {
      id: "fs-chi", cy: "Profion chi-sgwâr", en: "Chi-squared tests",
      n: [
        [R`Ystadegyn prawf: $X^2 = \sum \dfrac{(O - E)^2}{E} = \sum \dfrac{O^2}{E} - N$, sydd tua $\chi^2_\nu$ os yw $\text{H}_0$ yn wir. Gwrthodwch $\text{H}_0$ os yw $X^2$ yn **fwy** na'r gwerth critigol (prawf cynffon uchaf bob amser).`, R`Test statistic: $X^2 = \sum \dfrac{(O - E)^2}{E} = \sum \dfrac{O^2}{E} - N$, which is approximately $\chi^2_\nu$ if $\text{H}_0$ is true. Reject $\text{H}_0$ if $X^2$ is **greater** than the critical value (always an upper-tail test).`],
        [R`Rhaid i bob amlder **disgwyliedig** fod yn $\ge 5$. Os nad ydynt, cyfunwch ddosbarthiadau cyfagos cyn cyfrifo.`, R`Every **expected** frequency must be $\ge 5$. If not, combine neighbouring classes before calculating.`],
        [R`**Daioni ffit** (paramedrau'n hysbys): $\nu = k - 1$, lle $k$ yw nifer y dosbarthiadau **ar ôl cyfuno**. Dosraniadau: unffurf arwahanol, binomial, Poisson.`, R`**Goodness of fit** (parameters known): $\nu = k - 1$, where $k$ is the number of classes **after combining**. Distributions: discrete uniform, binomial, Poisson.`],
        [R`**Tabl cyd-ddibyniaeth:** $\text{H}_0$: mae'r newidynnau'n annibynnol. $E = \dfrac{\text{cyfanswm rhes} \times \text{cyfanswm colofn}}{\text{cyfanswm mawr}}$, $\nu = (r - 1)(c - 1)$.`, R`**Contingency table:** $\text{H}_0$: the variables are independent. $E = \dfrac{\text{row total} \times \text{column total}}{\text{grand total}}$, $\nu = (r - 1)(c - 1)$.`]
      ],
      q: [
        { id: "q-fsch-1", m: 3, q: [R`Mae dis yn cael ei daflu $100$ o weithiau; y canlyniadau wedi'u grwpio yw $18$, $22$, $20$, $40$ ar gyfer pedwar dosbarth sy'n hafal o debygol os yw'r dis yn deg. Cyfrifwch $X^2$.`, R`A die is thrown $100$ times; the grouped results are $18$, $22$, $20$, $40$ for four classes that are equally likely if the die is fair. Calculate $X^2$.`], a: [["", 12.32]],
          h: [R`$E = 25$ ar gyfer pob dosbarth.`, R`$E = 25$ for each class.`],
          s: [[R`$\dfrac{(-7)^2 + (-3)^2 + (-5)^2 + 15^2}{25} = \dfrac{49 + 9 + 25 + 225}{25}$`, R`$X^2 = \dfrac{308}{25} = 12.32$`], [R`$\dfrac{(-7)^2 + (-3)^2 + (-5)^2 + 15^2}{25} = \dfrac{49 + 9 + 25 + 225}{25}$`, R`$X^2 = \dfrac{308}{25} = 12.32$`]] },
        { id: "q-fsch-2", m: 2, q: [R`Ar gyfer y prawf uchod, $\nu = 3$ a'r gwerth critigol ar lefel $5\%$ yw $7.815$. Beth yw'r casgliad?`, R`For the test above, $\nu = 3$ and the critical value at the $5\%$ level is $7.815$. What is the conclusion?`],
          o: [["Gwrthod $\\text{H}_0$: tystiolaeth nad yw'r dosbarthiadau'n hafal o debygol", "Reject $\\text{H}_0$: evidence that the classes are not equally likely"], ["Peidio â gwrthod $\\text{H}_0$: mae'r dis yn deg", "Do not reject $\\text{H}_0$: the die is fair"], ["Gwrthod $\\text{H}_0$: mae'r dis yn deg", "Reject $\\text{H}_0$: the die is fair"], ["Ni ellir penderfynu", "It can't be decided"]], k: 0,
          h: [R`$12.32 > 7.815$.`, R`$12.32 > 7.815$.`],
          s: [[R`$12.32 > 7.815$, felly gwrthodwch $\text{H}_0$. (Hyd yn oed os nad ydym yn gwrthod, nid yw hynny'n **profi** bod y dis yn deg.)`], [R`$12.32 > 7.815$, so reject $\text{H}_0$. (Even if we did not reject, that would not **prove** the die is fair.)`]] },
        { id: "q-fsch-3", m: 2, q: [R`Mewn tabl cyd-ddibyniaeth, mae cyfanswm rhes 1 yn $30$, cyfanswm colofn 1 yn $25$, a'r cyfanswm mawr yn $50$. Darganfyddwch yr amlder disgwyliedig yn y gell (rhes 1, colofn 1).`, R`In a contingency table, row 1 totals $30$, column 1 totals $25$, and the grand total is $50$. Find the expected frequency in the cell (row 1, column 1).`], a: [["", 15]],
          h: [R`$\dfrac{\text{rhes} \times \text{colofn}}{\text{mawr}}$.`, R`$\dfrac{\text{row} \times \text{column}}{\text{grand}}$.`],
          s: [[R`$\dfrac{30 \times 25}{50} = 15$`], [R`$\dfrac{30 \times 25}{50} = 15$`]] },
        { id: "q-fsch-4", m: 1, q: [R`Faint o raddau rhyddid sydd gan brawf annibyniaeth ar dabl cyd-ddibyniaeth $3 \times 4$?`, R`How many degrees of freedom does an independence test on a $3 \times 4$ contingency table have?`], a: [["$\\nu$", 6]],
          h: [R`$(r - 1)(c - 1)$.`, R`$(r - 1)(c - 1)$.`],
          s: [[R`$(3 - 1)(4 - 1) = 6$`], [R`$(3 - 1)(4 - 1) = 6$`]] },
        { id: "q-fsch-5", m: 2, q: [R`Yr amlderau a arsylwyd yw $12$ ac $8$, a'r rhai disgwyliedig yw $10$ a $10$. Cyfrifwch $X^2$ gan ddefnyddio $\sum \dfrac{O^2}{E} - N$.`, R`The observed frequencies are $12$ and $8$, and the expected ones are $10$ and $10$. Calculate $X^2$ using $\sum \dfrac{O^2}{E} - N$.`], a: [["", 0.8]],
          h: [R`$N = 20$.`, R`$N = 20$.`],
          s: [[R`$\dfrac{144}{10} + \dfrac{64}{10} - 20 = 20.8 - 20 = 0.8$`], [R`$\dfrac{144}{10} + \dfrac{64}{10} - 20 = 20.8 - 20 = 0.8$`]] },
        { id: "q-fsch-6", m: 2, q: [R`Mewn prawf daioni ffit Poisson (paramedr yn hysbys) mae $6$ dosbarth, ond mae gan y ddau olaf amlderau disgwyliedig $3.1$ a $1.2$, felly maent yn cael eu cyfuno â'r dosbarth cyn hynny (disgwyliedig $6.0$). Faint o raddau rhyddid sydd?`, R`In a Poisson goodness-of-fit test (parameter known) there are $6$ classes, but the last two have expected frequencies $3.1$ and $1.2$, so they are combined with the class before (expected $6.0$). How many degrees of freedom are there?`], a: [["$\\nu$", 3]],
          h: [R`Ar ôl cyfuno, mae $4$ dosbarth.`, R`After combining, there are $4$ classes.`],
          s: [[R`$6.0 + 3.1 + 1.2 = 10.3$: mae tri dosbarth yn dod yn un, felly $4$ dosbarth`, R`$\nu = 4 - 1 = 3$`], [R`$6.0 + 3.1 + 1.2 = 10.3$: three classes become one, so $4$ classes`, R`$\nu = 4 - 1 = 3$`]] }
      ],
      c: [
        [R`Ystadegyn chi-sgwâr`, R`Chi-squared statistic`, R`$X^2 = \sum \dfrac{(O - E)^2}{E}$.`, R`$X^2 = \sum \dfrac{(O - E)^2}{E}$.`],
        [R`Fformiwla gyflym`, R`Quick formula`, R`$X^2 = \sum \dfrac{O^2}{E} - N$.`, R`$X^2 = \sum \dfrac{O^2}{E} - N$.`],
        [R`Amlder disgwyliedig lleiaf`, R`Smallest expected frequency`, R`Rhaid i bob $E \ge 5$; cyfunwch ddosbarthiadau os oes angen.`, R`Every $E$ must be $\ge 5$; combine classes if needed.`],
        [R`Graddau rhyddid daioni ffit`, R`Goodness-of-fit degrees of freedom`, R`$\nu = k - 1$ (paramedrau'n hysbys), $k$ = dosbarthiadau ar ôl cyfuno.`, R`$\nu = k - 1$ (parameters known), $k$ = classes after combining.`],
        [R`Graddau rhyddid tabl`, R`Contingency degrees of freedom`, R`$\nu = (r - 1)(c - 1)$.`, R`$\nu = (r - 1)(c - 1)$.`],
        [R`Amlder disgwyliedig tabl`, R`Contingency expected frequency`, R`$E = \dfrac{\text{cyfanswm rhes} \times \text{cyfanswm colofn}}{\text{cyfanswm mawr}}$.`, R`$E = \dfrac{\text{row total} \times \text{column total}}{\text{grand total}}$.`],
        [R`Rhagdybiaeth nwl daioni ffit`, R`Goodness-of-fit null hypothesis`, R`$\text{H}_0$: mae'r data'n dilyn y dosraniad a nodwyd.`, R`$\text{H}_0$: the data follow the stated distribution.`],
        [R`Rhagdybiaeth nwl tabl`, R`Contingency null hypothesis`, R`$\text{H}_0$: mae'r ddau newidyn yn annibynnol (dim cysylltiad).`, R`$\text{H}_0$: the two variables are independent (no association).`],
        [R`Gwrthod $\text{H}_0$`, R`Rejecting $\text{H}_0$`, R`Os yw $X^2 >$ gwerth critigol: prawf cynffon uchaf.`, R`If $X^2 >$ the critical value: an upper-tail test.`],
        [R`Cyfraniadau mawr`, R`Large contributions`, R`Mae'r celloedd â'r $\dfrac{(O - E)^2}{E}$ mwyaf yn dangos ble mae'r data'n gwyro fwyaf.`, R`The cells with the largest $\dfrac{(O - E)^2}{E}$ show where the data deviate most.`]
      ]
    }
  ]
});
