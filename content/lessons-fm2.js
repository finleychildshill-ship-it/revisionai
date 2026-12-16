// Further Maths AS Unit 2 lessons (Further Statistics A). Format as lessons-fm1.js. Starts from A level Maths statistics.
// Every worked example is checked by /tmp/les_u2.py (scipy/sympy). Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const po = (l, r) => (Math.exp(-l) * l ** r) / fact(r);

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= DISCRETE RANDOM VARIABLES =======================
    "fs-rv": { parts: [
      P("Disgwyliad ac amrywiant", "Expectation and variance",
        T(R`Mewn Mathemateg Safon Uwch, gwelsoch chi ddosraniadau tebygolrwydd arwahanol (fel y binomial). Mae Mathemateg Bellach yn ychwanegu **cymedr** ac **amrywiant** unrhyw ddosraniad:
$$E(X) = \sum xP(X = x), \qquad \text{Var}(X) = E(X^2) - [E(X)]^2$$
lle $E(X^2) = \sum x^2P(X = x)$. Meddyliwch am $E(X)$ fel y cymedr ar ôl miliynau o dreialon. Mae'r gwyriad safonol yn $\sqrt{\text{Var}(X)}$.

**Gwiriad:** rhaid i'r tebygolrwyddau adio i $1$. Defnyddiwch hyn i ddarganfod cysonyn anhysbys.`, R`In A level Maths, you met discrete probability distributions (like the binomial). Further Maths adds the **mean** and **variance** of any distribution:
$$E(X) = \sum xP(X = x), \qquad \text{Var}(X) = E(X^2) - [E(X)]^2$$
where $E(X^2) = \sum x^2P(X = x)$. Think of $E(X)$ as the mean after millions of trials. The standard deviation is $\sqrt{\text{Var}(X)}$.

**Check:** the probabilities must add to $1$. Use this to find an unknown constant.`,
          { key: [["Disgwyliad", "Expectation", "$E(X) = \\sum xP(X = x)$", "$E(X) = \\sum xP(X = x)$"], ["Amrywiant", "Variance", "$E(X^2) - [E(X)]^2$", "$E(X^2) - [E(X)]^2$"]] }),
        EX(R`Mae gan $X$ y dosraniad: $P(X = 0) = 0.2$, $P(X = 1) = 0.4$, $P(X = 2) = 0.3$, $P(X = 3) = 0.1$. Darganfyddwch $E(X)$ a $\text{Var}(X)$.`, R`$X$ has the distribution: $P(X = 0) = 0.2$, $P(X = 1) = 0.4$, $P(X = 2) = 0.3$, $P(X = 3) = 0.1$. Find $E(X)$ and $\text{Var}(X)$.`,
          [R`$E(X) = 0 + 0.4 + 0.6 + 0.3 = 1.3$`, R`$E(X^2) = 0 + 0.4 + 1.2 + 0.9 = 2.5$`, R`$\text{Var}(X) = 2.5 - 1.3^2 = 0.81$`],
          [R`$E(X) = 0 + 0.4 + 0.6 + 0.3 = 1.3$`, R`$E(X^2) = 0 + 0.4 + 1.2 + 0.9 = 2.5$`, R`$\text{Var}(X) = 2.5 - 1.3^2 = 0.81$`],
          AX({ x: [-1, 3.8], y: [0, 0.5], xt: 1, yt: 0.1, yl: "P", bars: [[-0.3, 0.3, 0.2, 0], [0.7, 1.3, 0.4, 0], [1.7, 2.3, 0.3, 0], [2.7, 3.3, 0.1, 0]], lines: [[1.3, 0, 1.3, 0.47, 1, "dash"]], txt: [[1.38, 0.46, "E(X) = 1.3", 1, "start"]], cap: [R`Y dosraniad, a'r cymedr $E(X) = 1.3$ (y "pwynt cydbwysedd").`, R`The distribution, and the mean $E(X) = 1.3$ (the "balance point").`] })),
        MC(R`Mae $P(X = x) = kx$ ar gyfer $x = 1, 2, 3, 4$. Beth yw $k$?`, R`$P(X = x) = kx$ for $x = 1, 2, 3, 4$. What is $k$?`, [[R`$0.1$`, R`$0.1$`], [R`$0.25$`, R`$0.25$`], [R`$\tfrac{1}{24}$`, R`$\tfrac{1}{24}$`]],
          [R`$k(1 + 2 + 3 + 4) = 10k = 1$.`, R`$k(1 + 2 + 3 + 4) = 10k = 1$.`])),
      P("Trawsffurfiadau llinol", "Linear transformations",
        T(R`Os ydych chi'n lluosi pob gwerth â $a$ ac yn adio $b$:
$$E(aX + b) = aE(X) + b, \qquad \text{Var}(aX + b) = a^2\text{Var}(X)$$
- Mae adio $b$ yn **symud** y dosraniad, ond nid yw'n newid y lledaeniad.
- Mae lluosi â $a$ yn lluosi'r gwyriad safonol â $|a|$, felly'r amrywiant â $a^2$.
- Mae $\text{Var}(-X) = \text{Var}(X)$: nid yw amrywiant byth yn negatif.`, R`If you multiply every value by $a$ and add $b$:
$$E(aX + b) = aE(X) + b, \qquad \text{Var}(aX + b) = a^2\text{Var}(X)$$
- Adding $b$ **shifts** the distribution but doesn't change the spread.
- Multiplying by $a$ multiplies the standard deviation by $|a|$, so the variance by $a^2$.
- $\text{Var}(-X) = \text{Var}(X)$: a variance is never negative.`),
        EX(R`Mewn gêm, mae $X$ (o'r enghraifft uchod) yn rhoi sgôr $S = 10X - 5$. Darganfyddwch $E(S)$ a gwyriad safonol $S$.`, R`In a game, $X$ (from the example above) gives a score $S = 10X - 5$. Find $E(S)$ and the standard deviation of $S$.`,
          [R`$E(S) = 10(1.3) - 5 = 8$`, R`$\text{Var}(S) = 10^2 \times 0.81 = 81$`, R`Gwyriad safonol $= \sqrt{81} = 9$`],
          [R`$E(S) = 10(1.3) - 5 = 8$`, R`$\text{Var}(S) = 10^2 \times 0.81 = 81$`, R`Standard deviation $= \sqrt{81} = 9$`]),
        MC(R`Mae $\text{Var}(X) = 3$. Beth yw $\text{Var}(4 - 2X)$?`, R`$\text{Var}(X) = 3$. What is $\text{Var}(4 - 2X)$?`, [[R`$12$`, R`$12$`], [R`$-6$`, R`$-6$`], [R`$-2$`, R`$-2$`]],
          [R`$(-2)^2 \times 3 = 12$; nid yw'r $4$ yn effeithio.`, R`$(-2)^2 \times 3 = 12$; the $4$ has no effect.`])),
      P("Cyfuno hapnewidynnau", "Combining random variables",
        T(R`Ar gyfer **unrhyw** ddau hapnewidyn:
$$E(aX + bY) = aE(X) + bE(Y)$$
Os yw $X$ ac $Y$ yn **annibynnol**:
$$\text{Var}(aX + bY) = a^2\text{Var}(X) + b^2\text{Var}(Y), \qquad E(XY) = E(X)E(Y)$$
**Gofal 1:** mae $\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y)$. Mae tynnu yn dal i ychwanegu ansicrwydd.

**Gofal 2:** mae $X_1 + X_2 + X_3$ (tri pheth gwahanol) yn wahanol i $3X$ (un peth wedi'i dreblu): $3\text{Var}(X)$ yn erbyn $9\text{Var}(X)$.`, R`For **any** two random variables:
$$E(aX + bY) = aE(X) + bE(Y)$$
If $X$ and $Y$ are **independent**:
$$\text{Var}(aX + bY) = a^2\text{Var}(X) + b^2\text{Var}(Y), \qquad E(XY) = E(X)E(Y)$$
**Careful 1:** $\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y)$. Subtracting still adds uncertainty.

**Careful 2:** $X_1 + X_2 + X_3$ (three separate things) is different from $3X$ (one thing tripled): $3\text{Var}(X)$ against $9\text{Var}(X)$.`),
        EX(R`Mae màs afal $A$ (g) yn bodloni $E(A) = 150$, $\text{Var}(A) = 25$. Mae màs bocs $B$ yn bodloni $E(B) = 400$, $\text{Var}(B) = 100$. Mae $6$ afal (annibynnol) yn mynd yn y bocs. Darganfyddwch gymedr ac amrywiant y cyfanswm $W$.`, R`The mass of an apple $A$ (g) satisfies $E(A) = 150$, $\text{Var}(A) = 25$. The mass of a box $B$ satisfies $E(B) = 400$, $\text{Var}(B) = 100$. $6$ apples (independent) go in the box. Find the mean and variance of the total $W$.`,
          [R`$W = B + A_1 + A_2 + \cdots + A_6$`, R`$E(W) = 400 + 6 \times 150 = 1300$`, R`$\text{Var}(W) = 100 + 6 \times 25 = 250$`, R`(Nid $100 + 36 \times 25$: chwe afal gwahanol ydynt, nid un afal $\times 6$.)`],
          [R`$W = B + A_1 + A_2 + \cdots + A_6$`, R`$E(W) = 400 + 6 \times 150 = 1300$`, R`$\text{Var}(W) = 100 + 6 \times 25 = 250$`, R`(Not $100 + 36 \times 25$: they are six different apples, not one apple $\times 6$.)`]),
        MC(R`Mae $X$ ac $Y$ yn annibynnol gyda $\text{Var}(X) = 4$ a $\text{Var}(Y) = 9$. Beth yw $\text{Var}(X - Y)$?`, R`$X$ and $Y$ are independent with $\text{Var}(X) = 4$ and $\text{Var}(Y) = 9$. What is $\text{Var}(X - Y)$?`, [[R`$13$`, R`$13$`], [R`$-5$`, R`$-5$`], [R`$5$`, R`$5$`]],
          [R`$4 + (-1)^2 \times 9 = 13$.`, R`$4 + (-1)^2 \times 9 = 13$.`]))
    ] },

    // ======================= CONTINUOUS RANDOM VARIABLES =======================
    "fs-crv": { parts: [
      P("Ffwythiannau dwysedd tebygolrwydd", "Probability density functions",
        T(R`Mae newidyn **di-dor** (amser, hyd, màs) yn gallu cymryd unrhyw werth mewn ystod, felly mae $P(X = a) = 0$ ar gyfer unrhyw werth unigol. Yn lle hynny, mae gennym **ffwythiant dwysedd tebygolrwydd** $f(x)$:
- $f(x) \ge 0$ ym mhobman;
- cyfanswm yr arwynebedd yw $1$: $\displaystyle\int f(x)\,dx = 1$;
- **tebygolrwydd = arwynebedd**: $P(a < X < b) = \displaystyle\int_a^b f(x)\,dx$.

Gan fod $P(X = a) = 0$, mae $P(X < a) = P(X \le a)$.`, R`A **continuous** variable (time, length, mass) can take any value in a range, so $P(X = a) = 0$ for any single value. Instead we have a **probability density function** $f(x)$:
- $f(x) \ge 0$ everywhere;
- the total area is $1$: $\displaystyle\int f(x)\,dx = 1$;
- **probability = area**: $P(a < X < b) = \displaystyle\int_a^b f(x)\,dx$.

Since $P(X = a) = 0$, $P(X < a) = P(X \le a)$.`),
        EX(R`Mae gan $X$ ffdt $f(x) = \tfrac{3}{8}x^2$ ar gyfer $0 \le x \le 2$. Dangoswch ei bod yn ffdt dilys a darganfyddwch $P(1 < X < 2)$.`, R`$X$ has pdf $f(x) = \tfrac{3}{8}x^2$ for $0 \le x \le 2$. Show that it is a valid pdf and find $P(1 < X < 2)$.`,
          [R`$f(x) \ge 0$ ✓; $\displaystyle\int_0^2 \tfrac{3}{8}x^2\,dx = \left[\tfrac{1}{8}x^3\right]_0^2 = 1$ ✓`, R`$P(1 < X < 2) = \left[\tfrac{1}{8}x^3\right]_1^2 = 1 - \tfrac{1}{8} = 0.875$`],
          [R`$f(x) \ge 0$ ✓; $\displaystyle\int_0^2 \tfrac{3}{8}x^2\,dx = \left[\tfrac{1}{8}x^3\right]_0^2 = 1$ ✓`, R`$P(1 < X < 2) = \left[\tfrac{1}{8}x^3\right]_1^2 = 1 - \tfrac{1}{8} = 0.875$`],
          AX({ x: [-0.3, 2.5], y: [0, 1.7], xt: 0.5, yt: 0.25, yl: "f(x)", fns: [{ f: (x) => 0.375 * x * x, from: 0, to: 2, c: 0 }, { f: () => 0, from: 2, to: 2.45, c: 0 }], lines: [[2, 0, 2, 1.5, 0]], shade: [{ f: (x) => 0.375 * x * x, from: 1, to: 2, c: 0 }], txt: [[1.55, 0.3, "0.875", 0, "middle"]], cap: [R`Mae'r arwynebedd wedi'i liwio yn $P(1 < X < 2)$.`, R`The shaded area is $P(1 < X < 2)$.`] })),
        MC(R`Pam nad yw $f(x) = x - 1$ ar gyfer $0 \le x \le 3$ yn ffdt?`, R`Why isn't $f(x) = x - 1$ for $0 \le x \le 3$ a pdf?`,
          [["Mae $f(x) < 0$ ar gyfer $0 \\le x < 1$", "$f(x) < 0$ for $0 \\le x < 1$"], ["Mae'r arwynebedd yn fwy nag $1$", "The area is more than $1$"], ["Nid yw'n llinell syth", "It isn't a straight line"]],
          [R`Ni all dwysedd tebygolrwydd fod yn negatif. (Mae'r arwynebedd yn $1.5$ hefyd.)`, R`A probability density can't be negative. (The area is also $1.5$.)`])),
      P("Y ffwythiant dosraniad cronnus", "The cumulative distribution function",
        T(R`Y **fdc** yw $F(x) = P(X \le x)$, yr arwynebedd i'r chwith o $x$:
$$F(x) = \int_{-\infty}^{x} f(t)\,dt, \qquad f(x) = F'(x)$$
Mae $F$ yn cynyddu o $0$ i $1$. **Ysgrifennwch $F$ ar gyfer pob ystod**, gan gynnwys $F(x) = 0$ o dan yr ystod ac $F(x) = 1$ uwch ei phen.

- $P(a < X \le b) = F(b) - F(a)$.
- **Canolrif:** $F(m) = 0.5$. **Chwartelau:** $F(q_1) = 0.25$, $F(q_3) = 0.75$. Mae unrhyw ganradd yn gweithio yr un fath.`, R`The **cdf** is $F(x) = P(X \le x)$, the area to the left of $x$:
$$F(x) = \int_{-\infty}^{x} f(t)\,dt, \qquad f(x) = F'(x)$$
$F$ increases from $0$ to $1$. **Write $F$ for every range**, including $F(x) = 0$ below the range and $F(x) = 1$ above it.

- $P(a < X \le b) = F(b) - F(a)$.
- **Median:** $F(m) = 0.5$. **Quartiles:** $F(q_1) = 0.25$, $F(q_3) = 0.75$. Any percentile works the same way.`),
        EX(R`Ar gyfer $f(x) = \tfrac{3}{8}x^2$ ($0 \le x \le 2$), darganfyddwch $F(x)$ a'r canolrif.`, R`For $f(x) = \tfrac{3}{8}x^2$ ($0 \le x \le 2$), find $F(x)$ and the median.`,
          [R`$F(x) = \displaystyle\int_0^x \tfrac{3}{8}t^2\,dt = \tfrac{1}{8}x^3$ ar gyfer $0 \le x \le 2$ ($0$ o dan, $1$ uwchben)`, R`$\tfrac{1}{8}m^3 = 0.5 \Rightarrow m^3 = 4 \Rightarrow m = \sqrt[3]{4} = 1.59$`],
          [R`$F(x) = \displaystyle\int_0^x \tfrac{3}{8}t^2\,dt = \tfrac{1}{8}x^3$ for $0 \le x \le 2$ ($0$ below, $1$ above)`, R`$\tfrac{1}{8}m^3 = 0.5 \Rightarrow m^3 = 4 \Rightarrow m = \sqrt[3]{4} = 1.59$`],
          AX({ x: [-0.5, 2.8], y: [0, 1.2], xt: 0.5, yt: 0.25, yl: "F(x)", fns: [{ f: () => 0, from: -0.5, to: 0, c: 0 }, { f: (x) => x ** 3 / 8, from: 0, to: 2, c: 0 }, { f: () => 1, from: 2, to: 2.8, c: 0 }], lines: [[-0.5, 0.5, Math.cbrt(4), 0.5, 1, "dash"], [Math.cbrt(4), 0.5, Math.cbrt(4), 0, 1, "dash"]], pts: [[Math.cbrt(4), 0.5, "m = 1.59", 1]], cap: [R`Mae'r canolrif lle mae $F$ yn croesi $0.5$.`, R`The median is where $F$ crosses $0.5$.`] })),
        MC(R`Mae $F(x) = 1 - e^{-2x}$. Beth yw $f(x)$?`, R`$F(x) = 1 - e^{-2x}$. What is $f(x)$?`, [[R`$2e^{-2x}$`, R`$2e^{-2x}$`], [R`$-2e^{-2x}$`, R`$-2e^{-2x}$`], [R`$x + \tfrac{1}{2}e^{-2x}$`, R`$x + \tfrac{1}{2}e^{-2x}$`]],
          [R`Differwch: $f = F'$.`, R`Differentiate: $f = F'$.`])),
      P("Disgwyliad, amrywiant a modd", "Expectation, variance and mode",
        T(R`Mae symiau'n troi'n integrynnau:
$$E(X) = \int xf(x)\,dx, \qquad E(g(X)) = \int g(x)f(x)\,dx, \qquad \text{Var}(X) = E(X^2) - [E(X)]^2$$
Mae'r rheolau $E(aX + b) = aE(X) + b$ a $\text{Var}(aX + b) = a^2\text{Var}(X)$ yn dal i weithio.

Y **modd** yw'r $x$ lle mae $f(x)$ ar ei uchaf: differwch a datrys $f'(x) = 0$, neu edrychwch ar y graff (gall fod ar ben yr ystod). Os yw $f$ yn gymesur o amgylch $c$, yna $E(X) = c$.`, R`Sums become integrals:
$$E(X) = \int xf(x)\,dx, \qquad E(g(X)) = \int g(x)f(x)\,dx, \qquad \text{Var}(X) = E(X^2) - [E(X)]^2$$
The rules $E(aX + b) = aE(X) + b$ and $\text{Var}(aX + b) = a^2\text{Var}(X)$ still work.

The **mode** is the $x$ where $f(x)$ is greatest: differentiate and solve $f'(x) = 0$, or look at the graph (it can be at an end of the range). If $f$ is symmetric about $c$, then $E(X) = c$.`),
        EX(R`Mae gan $X$ ffdt $f(x) = \tfrac{3}{4}x(2 - x)$ ar gyfer $0 \le x \le 2$. Darganfyddwch y modd, $E(X)$ a $\text{Var}(X)$.`, R`$X$ has pdf $f(x) = \tfrac{3}{4}x(2 - x)$ for $0 \le x \le 2$. Find the mode, $E(X)$ and $\text{Var}(X)$.`,
          [R`$f'(x) = \tfrac{3}{4}(2 - 2x) = 0 \Rightarrow$ modd $= 1$`, R`Cymesur o amgylch $x = 1$, felly $E(X) = 1$`, R`$E(X^2) = \displaystyle\int_0^2 \tfrac{3}{4}(2x^3 - x^4)\,dx = \tfrac{3}{4}\left(8 - \tfrac{32}{5}\right) = 1.2$`, R`$\text{Var}(X) = 1.2 - 1^2 = 0.2$`],
          [R`$f'(x) = \tfrac{3}{4}(2 - 2x) = 0 \Rightarrow$ mode $= 1$`, R`Symmetric about $x = 1$, so $E(X) = 1$`, R`$E(X^2) = \displaystyle\int_0^2 \tfrac{3}{4}(2x^3 - x^4)\,dx = \tfrac{3}{4}\left(8 - \tfrac{32}{5}\right) = 1.2$`, R`$\text{Var}(X) = 1.2 - 1^2 = 0.2$`],
          AX({ x: [-0.3, 2.4], y: [0, 1], xt: 0.5, yt: 0.25, yl: "f(x)", fns: [{ f: (x) => 0.75 * x * (2 - x), from: 0, to: 2, c: 0 }], lines: [[1, 0, 1, 0.75, 1, "dash"]], txt: [[1.05, 0.82, ["modd = cymedr = 1", "mode = mean = 1"], 1, "start"]] })),
        MC(R`Mae $E(X) = 2$ ac $E(X^2) = 5$. Beth yw $\text{Var}(3X)$?`, R`$E(X) = 2$ and $E(X^2) = 5$. What is $\text{Var}(3X)$?`, [[R`$9$`, R`$9$`], [R`$3$`, R`$3$`], [R`$45$`, R`$45$`]],
          [R`$\text{Var}(X) = 5 - 4 = 1$, felly $\text{Var}(3X) = 9$.`, R`$\text{Var}(X) = 5 - 4 = 1$, so $\text{Var}(3X) = 9$.`]))
    ] },

    // ======================= POISSON AND EXPONENTIAL =======================
    "fs-pois": { parts: [
      P("Y dosraniad Poisson", "The Poisson distribution",
        T(R`Mae'r **dosraniad Poisson** yn modelu **nifer** y digwyddiadau mewn cyfwng o amser neu ofod (galwadau mewn awr, gwallau ar dudalen), pan fo digwyddiadau'n:
- digwydd **ar hap** ac yn **annibynnol**;
- digwydd **fesul un**;
- digwydd ar **gyfradd gymedrig gyson** $\lambda$.

Yna $X \sim \text{Po}(\lambda)$ a:
$$P(X = r) = \frac{e^{-\lambda}\lambda^r}{r!}, \quad r = 0, 1, 2, \ldots \qquad E(X) = \text{Var}(X) = \lambda$$
Os yw cymedr ac amrywiant sampl yn agos at ei gilydd, mae hynny'n cefnogi model Poisson.`, R`The **Poisson distribution** models the **number** of events in an interval of time or space (calls in an hour, errors on a page), when events happen:
- **at random** and **independently**;
- **one at a time**;
- at a **constant mean rate** $\lambda$.

Then $X \sim \text{Po}(\lambda)$ and:
$$P(X = r) = \frac{e^{-\lambda}\lambda^r}{r!}, \quad r = 0, 1, 2, \ldots \qquad E(X) = \text{Var}(X) = \lambda$$
If a sample's mean and variance are close, that supports a Poisson model.`,
          { g: AX({ x: [-1.3, 11], y: [0, 0.23], xt: 1, yt: 0.05, xl: "r", yl: "P", bars: Array.from({ length: 11 }, (_, r) => [r - 0.35, r + 0.35, po(4, r), 0]), cap: [R`$\text{Po}(4)$: mae'r tebygolrwyddau mwyaf o amgylch y cymedr $4$.`, R`$\text{Po}(4)$: the biggest probabilities are around the mean $4$.`] }) }),
        EX(R`Mae canolfan alwadau yn cael $4$ galwad yr awr ar gyfartaledd. Darganfyddwch $P(X = 2)$ a $P(X \ge 2)$ mewn awr benodol.`, R`A call centre receives $4$ calls an hour on average. Find $P(X = 2)$ and $P(X \ge 2)$ in a given hour.`,
          [R`$X \sim \text{Po}(4)$`, R`$P(X = 2) = \dfrac{e^{-4}4^2}{2!} = 8e^{-4} = 0.1465$`, R`$P(X \ge 2) = 1 - P(0) - P(1) = 1 - e^{-4}(1 + 4) = 0.9084$`],
          [R`$X \sim \text{Po}(4)$`, R`$P(X = 2) = \dfrac{e^{-4}4^2}{2!} = 8e^{-4} = 0.1465$`, R`$P(X \ge 2) = 1 - P(0) - P(1) = 1 - e^{-4}(1 + 4) = 0.9084$`]),
        MC(R`Pa sefyllfa sydd **leiaf** addas ar gyfer model Poisson?`, R`Which situation is **least** suitable for a Poisson model?`,
          [["Nifer y cwsmeriaid mewn caffi bob awr drwy'r dydd (prysurach amser cinio)", "The number of customers in a café each hour through the day (busier at lunchtime)"], ["Nifer y gwallau teipio ar dudalen", "The number of typing errors on a page"], ["Nifer y gronynnau ymbelydrol mewn eiliad", "The number of radioactive particles in a second"]],
          [R`Nid yw'r gyfradd yn gyson.`, R`The rate isn't constant.`])),
      P("Symiau a brasamcanion", "Sums and approximations",
        T(R`**Newid y cyfwng:** mae'r gyfradd yn graddio. Os oes $4$ yr awr, mae $\lambda = 2$ ar gyfer $30$ munud ac $\lambda = 12$ ar gyfer $3$ awr.

**Adio:** os yw $X \sim \text{Po}(\lambda)$ ac $Y \sim \text{Po}(\mu)$ yn annibynnol, yna $X + Y \sim \text{Po}(\lambda + \mu)$.

**Brasamcanu'r binomial:** os yw $n$ yn fawr a $p$ yn fach (digwyddiadau prin), mae $\text{B}(n, p) \approx \text{Po}(np)$. Mae'r cymedr yr un fath ($np$), ac mae'r amrywiant $np(1 - p) \approx np$ gan fod $p$ yn fach.`, R`**Changing the interval:** the rate scales. If there are $4$ an hour, $\lambda = 2$ for $30$ minutes and $\lambda = 12$ for $3$ hours.

**Adding:** if $X \sim \text{Po}(\lambda)$ and $Y \sim \text{Po}(\mu)$ are independent, then $X + Y \sim \text{Po}(\lambda + \mu)$.

**Approximating the binomial:** if $n$ is large and $p$ is small (rare events), $\text{B}(n, p) \approx \text{Po}(np)$. The mean is the same ($np$), and the variance $np(1 - p) \approx np$ since $p$ is small.`),
        EX(R`Mae $0.4\%$ o sglodion yn ddiffygiol. Defnyddiwch frasamcan Poisson i ddarganfod y tebygolrwydd bod gan swp o $500$ o sglodion **un ar y mwyaf** sy'n ddiffygiol.`, R`$0.4\%$ of chips are faulty. Use a Poisson approximation to find the probability that a batch of $500$ chips has **at most one** faulty chip.`,
          [R`$\text{B}(500, 0.004) \approx \text{Po}(2)$`, R`$P(X \le 1) = e^{-2}(1 + 2) = 3e^{-2} = 0.4060$`, R`(Mae'r ateb binomial union yn $0.4055$: mae'r brasamcan yn dda.)`],
          [R`$\text{B}(500, 0.004) \approx \text{Po}(2)$`, R`$P(X \le 1) = e^{-2}(1 + 2) = 3e^{-2} = 0.4060$`, R`(The exact binomial answer is $0.4055$: the approximation is good.)`]),
        MC(R`Mae ceir yn pasio ar $3$ y funud a beiciau ar $1$ y funud (annibynnol). Beth yw dosraniad cyfanswm y cerbydau mewn $2$ funud?`, R`Cars pass at $3$ a minute and bikes at $1$ a minute (independent). What is the distribution of the total number of vehicles in $2$ minutes?`,
          [[R`$\text{Po}(8)$`, R`$\text{Po}(8)$`], [R`$\text{Po}(4)$`, R`$\text{Po}(4)$`], [R`$\text{Po}(6)$`, R`$\text{Po}(6)$`]], [R`$(3 + 1) \times 2 = 8$.`, R`$(3 + 1) \times 2 = 8$.`])),
      P("Y dosraniad esbonyddol", "The exponential distribution",
        T(R`Os yw digwyddiadau'n dilyn proses Poisson gyda chyfradd $\lambda$, mae'r **amser $T$ rhwng digwyddiadau** yn **esbonyddol**:
$$f(t) = \lambda e^{-\lambda t} \; (t \ge 0), \qquad F(t) = 1 - e^{-\lambda t}, \qquad P(T > t) = e^{-\lambda t}$$
$$E(T) = \frac{1}{\lambda}, \qquad \text{Var}(T) = \frac{1}{\lambda^2}$$
**Pam:** $T > t$ os nad oes **dim** digwyddiadau yn yr amser $t$, ac ar gyfer $\text{Po}(\lambda t)$, $P(0) = e^{-\lambda t}$.

**Gofal gydag unedau:** rhaid i $\lambda$ a $t$ ddefnyddio'r un uned amser.`, R`If events follow a Poisson process with rate $\lambda$, the **time $T$ between events** is **exponential**:
$$f(t) = \lambda e^{-\lambda t} \; (t \ge 0), \qquad F(t) = 1 - e^{-\lambda t}, \qquad P(T > t) = e^{-\lambda t}$$
$$E(T) = \frac{1}{\lambda}, \qquad \text{Var}(T) = \frac{1}{\lambda^2}$$
**Why:** $T > t$ if there are **no** events in time $t$, and for $\text{Po}(\lambda t)$, $P(0) = e^{-\lambda t}$.

**Careful with units:** $\lambda$ and $t$ must use the same unit of time.`),
        EX(R`Mae galwadau'n cyrraedd ar $4$ yr awr. Darganfyddwch yr amser cymedrig rhwng galwadau (munudau) a'r tebygolrwydd o aros mwy na $30$ munud.`, R`Calls arrive at $4$ an hour. Find the mean time between calls (minutes) and the probability of waiting more than $30$ minutes.`,
          [R`$\lambda = 4$ yr awr; $E(T) = \tfrac{1}{4}$ awr $= 15$ munud`, R`$30$ munud $= 0.5$ awr: $P(T > 0.5) = e^{-4 \times 0.5} = e^{-2} = 0.1353$`],
          [R`$\lambda = 4$ per hour; $E(T) = \tfrac{1}{4}$ hour $= 15$ minutes`, R`$30$ minutes $= 0.5$ hours: $P(T > 0.5) = e^{-4 \times 0.5} = e^{-2} = 0.1353$`],
          AX({ x: [-0.1, 1.6], y: [0, 4.5], xt: 0.25, yt: 1, xl: ["t (awr)", "t (hours)"], yl: "f(t)", fns: [{ f: (t) => 4 * Math.exp(-4 * t), from: 0, to: 1.55, c: 0 }], shade: [{ f: (t) => 4 * Math.exp(-4 * t), from: 0.5, to: 1.55, c: 0 }], txt: [[0.75, 0.9, "P(T > 0.5) = 0.135", 0, "start"]], cap: [R`$f(t) = 4e^{-4t}$; mae'r gynffon wedi'i lliwio yn $e^{-2}$.`, R`$f(t) = 4e^{-4t}$; the shaded tail is $e^{-2}$.`] })),
        MC(R`Mae gan $T$ ddosraniad esbonyddol gyda chymedr $5$. Beth yw $\text{Var}(T)$?`, R`$T$ has an exponential distribution with mean $5$. What is $\text{Var}(T)$?`, [[R`$25$`, R`$25$`], [R`$5$`, R`$5$`], [R`$0.04$`, R`$0.04$`]],
          [R`$\lambda = 0.2$, $\text{Var} = \tfrac{1}{0.04} = 25$: mae'r gwyriad safonol yn hafal i'r cymedr.`, R`$\lambda = 0.2$, $\text{Var} = \tfrac{1}{0.04} = 25$: the standard deviation equals the mean.`]))
    ] },

    // ======================= CORRELATION AND REGRESSION =======================
    "fs-corr": { parts: [
      P("Cyfernod cydberthyniad moment lluoswm", "The product moment correlation coefficient",
        T(R`Mewn Mathemateg Safon Uwch, gwelsoch chi'r **CCMP** $r$ ar gyfrifiannell. Nawr mae angen ei gyfrifo o grynodebau:
$$S_{xx} = \sum x^2 - \frac{(\sum x)^2}{n}, \quad S_{yy} = \sum y^2 - \frac{(\sum y)^2}{n}, \quad S_{xy} = \sum xy - \frac{\sum x\sum y}{n}$$
$$r = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$$
Mae $r$ yn mesur pa mor agos yw'r pwyntiau at **linell syth**: $r = 1$ (llinell yn codi), $r = -1$ (llinell yn disgyn), $r \approx 0$ (dim cydberthyniad **llinol**). Nid yw $r$ yn newid os ydych chi'n codio'r data'n llinol (e.e. $u = x - 100$).`, R`In A level Maths, you found the **PMCC** $r$ on a calculator. Now you need to calculate it from summaries:
$$S_{xx} = \sum x^2 - \frac{(\sum x)^2}{n}, \quad S_{yy} = \sum y^2 - \frac{(\sum y)^2}{n}, \quad S_{xy} = \sum xy - \frac{\sum x\sum y}{n}$$
$$r = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$$
$r$ measures how close the points are to a **straight line**: $r = 1$ (rising line), $r = -1$ (falling line), $r \approx 0$ (no **linear** correlation). $r$ doesn't change if you code the data linearly (e.g. $u = x - 100$).`),
        EX(R`Darganfyddwch $r$ ar gyfer y data $x$: $1, 2, 3, 4, 5$; $y$: $2, 4, 5, 4, 5$.`, R`Find $r$ for the data $x$: $1, 2, 3, 4, 5$; $y$: $2, 4, 5, 4, 5$.`,
          [R`$\sum x = 15$, $\sum y = 20$, $\sum x^2 = 55$, $\sum y^2 = 86$, $\sum xy = 66$`, R`$S_{xx} = 55 - 45 = 10$, $S_{yy} = 86 - 80 = 6$, $S_{xy} = 66 - 60 = 6$`, R`$r = \dfrac{6}{\sqrt{60}} = 0.775$`],
          [R`$\sum x = 15$, $\sum y = 20$, $\sum x^2 = 55$, $\sum y^2 = 86$, $\sum xy = 66$`, R`$S_{xx} = 55 - 45 = 10$, $S_{yy} = 86 - 80 = 6$, $S_{xy} = 66 - 60 = 6$`, R`$r = \dfrac{6}{\sqrt{60}} = 0.775$`],
          AX({ x: [0, 6], y: [0, 6], xt: 1, yt: 1, pts: [[1, 2, "", 0], [2, 4, "", 0], [3, 5, "", 0], [4, 4, "", 0], [5, 5, "", 0]], cap: [R`Cydberthyniad positif cymedrol: $r = 0.775$.`, R`Moderate positive correlation: $r = 0.775$.`] })),
        MC(R`Mae pob gwerth $x$ yn cael ei luosi â $10$ ac mae $3$ yn cael ei adio. Beth sy'n digwydd i $r$?`, R`Every $x$ value is multiplied by $10$ and $3$ is added. What happens to $r$?`, [["Dim newid", "No change"], ["Mae'n cael ei luosi â $10$", "It is multiplied by $10$"], ["Mae'n cynyddu $3$", "It increases by $3$"]],
          [R`Nid yw codio llinol (gyda lluosydd positif) yn newid siâp y gwasgariad.`, R`Linear coding (with a positive multiplier) doesn't change the shape of the scatter.`])),
      P("Profi am gydberthyniad", "Testing for correlation",
        T(R`Mae $r$ yn dod o **sampl**; y gwir gydberthyniad yn y boblogaeth yw $\rho$. I brofi a oes cydberthyniad:
1. $\text{H}_0$: $\rho = 0$. $\text{H}_1$: $\rho > 0$ neu $\rho < 0$ (un gynffon) neu $\rho \ne 0$ (dwy gynffon).
2. Darganfyddwch y **gwerth critigol** o'r tabl ar gyfer $n$ a'r lefel arwyddocâd (dwy gynffon $5\%$ = colofn $2.5\%$ un gynffon).
3. Os yw $|r| \ge$ y gwerth critigol (a'r arwydd yn cyd-fynd â $\text{H}_1$), gwrthodwch $\text{H}_0$.
4. Ysgrifennwch y casgliad **yn y cyd-destun**.

**Rhagdybiaeth:** daw'r data o ddosraniad normal deunewidyn. **Gofal:** nid yw cydberthyniad yn profi achosiaeth.`, R`$r$ comes from a **sample**; the true correlation in the population is $\rho$. To test whether there is correlation:
1. $\text{H}_0$: $\rho = 0$. $\text{H}_1$: $\rho > 0$ or $\rho < 0$ (one-tailed) or $\rho \ne 0$ (two-tailed).
2. Find the **critical value** from the table for $n$ and the significance level (two-tailed $5\%$ = the one-tailed $2.5\%$ column).
3. If $|r| \ge$ the critical value (and the sign matches $\text{H}_1$), reject $\text{H}_0$.
4. Write the conclusion **in context**.

**Assumption:** the data come from a bivariate normal distribution. **Careful:** correlation doesn't prove causation.`),
        EX(R`Ar gyfer y data uchod ($n = 5$, $r = 0.775$), profwch ar lefel $5\%$ a oes cydberthyniad **positif**. Y gwerth critigol (un gynffon, $5\%$, $n = 5$) yw $0.8054$.`, R`For the data above ($n = 5$, $r = 0.775$), test at the $5\%$ level whether there is **positive** correlation. The critical value (one-tailed, $5\%$, $n = 5$) is $0.8054$.`,
          [R`$\text{H}_0$: $\rho = 0$; $\text{H}_1$: $\rho > 0$`, R`$0.775 < 0.8054$: peidiwch â gwrthod $\text{H}_0$`, R`Dim digon o dystiolaeth ar lefel $5\%$ o gydberthyniad positif. (Mae sampl o $5$ yn fach iawn.)`],
          [R`$\text{H}_0$: $\rho = 0$; $\text{H}_1$: $\rho > 0$`, R`$0.775 < 0.8054$: do not reject $\text{H}_0$`, R`Not enough evidence at the $5\%$ level of positive correlation. (A sample of $5$ is very small.)`]),
        MC(R`Mae $r = -0.70$ gyda $n = 10$. Y gwerth critigol dwy gynffon $5\%$ yw $0.6319$. Beth yw'r casgliad ar gyfer $\text{H}_1$: $\rho \ne 0$?`, R`$r = -0.70$ with $n = 10$. The two-tailed $5\%$ critical value is $0.6319$. What is the conclusion for $\text{H}_1$: $\rho \ne 0$?`,
          [["Gwrthod $\\text{H}_0$: tystiolaeth o gydberthyniad", "Reject $\\text{H}_0$: evidence of correlation"], ["Peidio â gwrthod: mae $r$ yn negatif", "Do not reject: $r$ is negative"], ["Peidio â gwrthod: $-0.70 < 0.6319$", "Do not reject: $-0.70 < 0.6319$"]],
          [R`$|r| = 0.70 > 0.6319$. Dwy gynffon: mae'r arwydd yn iawn.`, R`$|r| = 0.70 > 0.6319$. Two-tailed: either sign counts.`])),
      P("Cydberthyniad rhestrol Spearman", "Spearman's rank correlation",
        T(R`Weithiau mae data **wedi'u rhestru** (beirniaid yn graddio), neu mae'r berthynas yn **fonotonig** ond yn grwm. Yna defnyddiwch **gyfernod Spearman**:
1. Rhestrwch bob newidyn ar wahân ($1$ = lleiaf, neu fwyaf: yr un drefn ar gyfer y ddau).
2. Darganfyddwch $d$, y gwahaniaeth rhwng rhestrau pob pâr, a $\sum d^2$.
3. $r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$.

Mae'r prawf yr un fath â'r CCMP, ond gyda'r tabl gwerthoedd critigol **Spearman** (dim rhagdybiaeth normal). Mae'r gwiriad $\sum d = 0$ yn dal camgymeriadau.`, R`Sometimes data are **ranked** (judges grading), or the relationship is **monotonic** but curved. Then use **Spearman's coefficient**:
1. Rank each variable separately ($1$ = smallest, or largest: the same order for both).
2. Find $d$, the difference in ranks for each pair, and $\sum d^2$.
3. $r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$.

The test is the same as for the PMCC, but with the **Spearman** critical value table (no normal assumption). The check $\sum d = 0$ catches mistakes.`),
        EX(R`Mae dau feirniad yn rhestru $6$ chacen. Beirniad A: $1, 2, 3, 4, 5, 6$. Beirniad B: $2, 1, 3, 4, 6, 5$. Darganfyddwch $r_s$ a phrofwch ar lefel $5\%$ (un gynffon) a yw'r beirniaid yn cytuno. Gwerth critigol: $0.8286$.`, R`Two judges rank $6$ cakes. Judge A: $1, 2, 3, 4, 5, 6$. Judge B: $2, 1, 3, 4, 6, 5$. Find $r_s$ and test at the $5\%$ level (one-tailed) whether the judges agree. Critical value: $0.8286$.`,
          [R`$d$: $-1, 1, 0, 0, -1, 1$; $\sum d^2 = 4$`, R`$r_s = 1 - \dfrac{6 \times 4}{6 \times 35} = 1 - \dfrac{24}{210} = 0.886$`, R`$\text{H}_0$: $\rho = 0$, $\text{H}_1$: $\rho > 0$; $0.886 > 0.8286$: gwrthod $\text{H}_0$`, R`Mae tystiolaeth bod y beirniaid yn cytuno.`],
          [R`$d$: $-1, 1, 0, 0, -1, 1$; $\sum d^2 = 4$`, R`$r_s = 1 - \dfrac{6 \times 4}{6 \times 35} = 1 - \dfrac{24}{210} = 0.886$`, R`$\text{H}_0$: $\rho = 0$, $\text{H}_1$: $\rho > 0$; $0.886 > 0.8286$: reject $\text{H}_0$`, R`There is evidence that the judges agree.`]),
        MC(R`Ar gyfer $n = 5$, beth yw $r_s$ os yw'r rhestrau mewn trefn hollol groes?`, R`For $n = 5$, what is $r_s$ if the ranks are in completely opposite order?`, [[R`$-1$`, R`$-1$`], [R`$0$`, R`$0$`], [R`$1$`, R`$1$`]],
          [R`$d$: $-4, -2, 0, 2, 4$; $\sum d^2 = 40$; $1 - \dfrac{240}{120} = -1$.`, R`$d$: $-4, -2, 0, 2, 4$; $\sum d^2 = 40$; $1 - \dfrac{240}{120} = -1$.`])),
      P("Y llinell atchwel", "The regression line",
        T(R`Y **llinell atchwel $y$ ar $x$** yw'r llinell $y = a + bx$ sy'n lleihau swm **sgwariau'r gweddillion fertigol** (y pellteroedd $y$ o bob pwynt i'r llinell):
$$b = \frac{S_{xy}}{S_{xx}}, \qquad a = \bar{y} - b\bar{x}$$
Mae'r llinell bob amser yn mynd drwy $(\bar{x}, \bar{y})$.

- Defnyddiwch hi i ragfynegi $y$ o $x$ (newidyn **esboniadol** $x$, newidyn **ymateb** $y$).
- **Rhyngosod** (o fewn ystod y data) yn ddibynadwy; **allosod** (y tu allan) ddim.
- Ystyr $b$: y newid yn $y$ am bob cynnydd o $1$ yn $x$.`, R`The **regression line of $y$ on $x$** is the line $y = a + bx$ that minimises the sum of the **squared vertical residuals** (the $y$ distances from each point to the line):
$$b = \frac{S_{xy}}{S_{xx}}, \qquad a = \bar{y} - b\bar{x}$$
The line always passes through $(\bar{x}, \bar{y})$.

- Use it to predict $y$ from $x$ ($x$ the **explanatory** variable, $y$ the **response** variable).
- **Interpolation** (within the range of the data) is reliable; **extrapolation** (outside it) is not.
- Meaning of $b$: the change in $y$ for each increase of $1$ in $x$.`),
        EX(R`Darganfyddwch y llinell atchwel ar gyfer y data ($x$: $1$ i $5$; $y$: $2, 4, 5, 4, 5$), a rhagfynegwch $y$ pan $x = 3.5$.`, R`Find the regression line for the data ($x$: $1$ to $5$; $y$: $2, 4, 5, 4, 5$), and predict $y$ when $x = 3.5$.`,
          [R`$b = \dfrac{6}{10} = 0.6$; $\bar{x} = 3$, $\bar{y} = 4$`, R`$a = 4 - 0.6 \times 3 = 2.2$; $y = 2.2 + 0.6x$`, R`$x = 3.5$: $y = 2.2 + 2.1 = 4.3$ (rhyngosod, felly'n rhesymol)`],
          [R`$b = \dfrac{6}{10} = 0.6$; $\bar{x} = 3$, $\bar{y} = 4$`, R`$a = 4 - 0.6 \times 3 = 2.2$; $y = 2.2 + 0.6x$`, R`$x = 3.5$: $y = 2.2 + 2.1 = 4.3$ (interpolation, so reasonable)`],
          AX({ x: [0, 6], y: [0, 6], xt: 1, yt: 1, fns: [{ f: (x) => 2.2 + 0.6 * x, from: 0.3, to: 5.7, c: 1 }], lines: [[1, 2, 1, 2.8, 9, "dash"], [2, 4, 2, 3.4, 9, "dash"], [3, 5, 3, 4, 9, "dash"], [4, 4, 4, 4.6, 9, "dash"], [5, 5, 5, 5.2, 9, "dash"]], pts: [[1, 2, "", 0], [2, 4, "", 0], [3, 5, "", 0], [4, 4, "", 0], [5, 5, "", 0], [3, 4, "(x̄, ȳ)", 1]], cap: [R`Mae'r llinell yn lleihau swm sgwariau'r gweddillion fertigol (llinellau toredig).`, R`The line minimises the sum of the squared vertical residuals (dashed lines).`] })),
        MC(R`Mae $y = 12 + 3.5x$, lle $x$ yw oriau adolygu ($1$ i $10$) ac $y$ yw marc. Pa ragfynegiad sydd fwyaf annibynadwy?`, R`$y = 12 + 3.5x$, where $x$ is hours of revision ($1$ to $10$) and $y$ is a mark. Which prediction is least reliable?`,
          [["$x = 30$", "$x = 30$"], ["$x = 5$", "$x = 5$"], ["$x = 9$", "$x = 9$"]], [R`Allosod ymhell y tu allan i'r data (byddai'n rhoi marc o $117$!).`, R`Extrapolation far outside the data (it would give a mark of $117$!).`]))
    ] },

    // ======================= CHI-SQUARED TESTS =======================
    "fs-chi": { parts: [
      P("Daioni ffit", "Goodness of fit",
        T(R`Mae prawf **daioni ffit** yn gofyn: a yw'r amlderau a **arsylwyd** ($O$) yn cyd-fynd â model? Mae'r model yn rhoi'r amlderau **disgwyliedig** ($E$).
$$X^2 = \sum \frac{(O - E)^2}{E}$$
Os yw $\text{H}_0$ (y model) yn wir, mae $X^2$ tua $\chi^2_\nu$. Mae $X^2$ mawr yn golygu ffit gwael, felly mae'r prawf bob amser yn **gynffon uchaf**: gwrthodwch $\text{H}_0$ os yw $X^2 >$ y gwerth critigol.

**Graddau rhyddid:** $\nu = k - 1$ (mae'r cyfanswm wedi'i osod), lle $k$ yw nifer y dosbarthiadau.`, R`A **goodness-of-fit** test asks: do the **observed** frequencies ($O$) match a model? The model gives the **expected** frequencies ($E$).
$$X^2 = \sum \frac{(O - E)^2}{E}$$
If $\text{H}_0$ (the model) is true, $X^2$ is approximately $\chi^2_\nu$. A large $X^2$ means a poor fit, so the test is always **upper-tail**: reject $\text{H}_0$ if $X^2 >$ the critical value.

**Degrees of freedom:** $\nu = k - 1$ (the total is fixed), where $k$ is the number of classes.`),
        EX(R`Mae troellwr â $5$ adran yn cael ei droelli $60$ o weithiau: $8, 15, 10, 17, 10$. Profwch ar lefel $5\%$ a yw'r troellwr yn deg. (Gwerth critigol $\chi^2_4$, $5\%$: $9.488$.)`, R`A spinner with $5$ sections is spun $60$ times: $8, 15, 10, 17, 10$. Test at the $5\%$ level whether the spinner is fair. (Critical value $\chi^2_4$, $5\%$: $9.488$.)`,
          [R`$\text{H}_0$: mae'r troellwr yn deg (unffurf arwahanol); $E = 12$ ar gyfer pob adran`, R`$X^2 = \dfrac{16 + 9 + 4 + 25 + 4}{12} = \dfrac{58}{12} = 4.83$`, R`$\nu = 5 - 1 = 4$; $4.83 < 9.488$: peidiwch â gwrthod $\text{H}_0$`, R`Dim tystiolaeth bod y troellwr yn annheg.`],
          [R`$\text{H}_0$: the spinner is fair (discrete uniform); $E = 12$ for each section`, R`$X^2 = \dfrac{16 + 9 + 4 + 25 + 4}{12} = \dfrac{58}{12} = 4.83$`, R`$\nu = 5 - 1 = 4$; $4.83 < 9.488$: do not reject $\text{H}_0$`, R`No evidence that the spinner is unfair.`]),
        MC(R`Pam mae'r prawf $\chi^2$ yn gynffon uchaf yn unig?`, R`Why is the $\chi^2$ test upper-tail only?`,
          [["Mae $X^2$ mawr yn golygu bod $O$ yn bell o $E$", "A large $X^2$ means $O$ is far from $E$"], ["Ni all $X^2$ fod yn llai na $1$", "$X^2$ can't be less than $1$"], ["Mae'r tabl yn rhoi gwerthoedd uchaf yn unig", "The table only gives upper values"]],
          [R`Mae $X^2$ bach yn golygu ffit da, nid problem.`, R`A small $X^2$ means a good fit, not a problem.`])),
      P("Cyfuno dosbarthiadau", "Combining classes",
        T(R`Mae'r brasamcan $\chi^2$ yn methu os yw amlderau disgwyliedig yn fach. **Rheol: rhaid i bob $E \ge 5$.** Os nad ydynt, cyfunwch y dosbarth gyda'i gymydog (fel arfer y dosbarthiadau ar y diwedd), ac adiwch y gwerthoedd $O$ hefyd.

Wedyn, $\nu = k - 1$ lle $k$ yw nifer y dosbarthiadau **ar ôl cyfuno**.

Ar gyfer model binomial neu Poisson gyda pharamedr **hysbys**, cyfrifwch $E = N \times P(X = r)$, a defnyddiwch $P(X \ge r)$ ar gyfer y dosbarth olaf fel bod y tebygolrwyddau'n adio i $1$.`, R`The $\chi^2$ approximation fails if expected frequencies are small. **Rule: every $E \ge 5$.** If not, combine the class with its neighbour (usually the end classes), and add the $O$ values too.

Then $\nu = k - 1$ where $k$ is the number of classes **after combining**.

For a binomial or Poisson model with a **known** parameter, work out $E = N \times P(X = r)$, and use $P(X \ge r)$ for the last class so the probabilities add to $1$.`),
        EX(R`Mewn $100$ diwrnod, mae nifer y namau mewn peiriant yn $0$: $30$ diwrnod, $1$: $40$, $2$: $20$, $3$ neu fwy: $10$. Profwch ar lefel $5\%$ a yw'r data'n dilyn $\text{Po}(1)$. ($\chi^2_3$, $5\%$: $7.815$.)`, R`Over $100$ days, the number of faults in a machine is $0$: $30$ days, $1$: $40$, $2$: $20$, $3$ or more: $10$. Test at the $5\%$ level whether the data follow $\text{Po}(1)$. ($\chi^2_3$, $5\%$: $7.815$.)`,
          [R`$E$: $100e^{-1} = 36.79$, $36.79$, $\tfrac{100e^{-1}}{2} = 18.39$, $\ge 3$: $100 - 92.0 = 8.03$ (dosbarthiadau $3$ a $\ge 4$ wedi'u cyfuno, gan fod $E(\ge 4) = 1.90 < 5$)`, R`$X^2 = \dfrac{6.79^2}{36.79} + \dfrac{3.21^2}{36.79} + \dfrac{1.61^2}{18.39} + \dfrac{1.97^2}{8.03} = 2.16$`, R`$\nu = 4 - 1 = 3$; $2.16 < 7.815$: peidiwch â gwrthod $\text{H}_0$`, R`Mae $\text{Po}(1)$ yn fodel addas.`],
          [R`$E$: $100e^{-1} = 36.79$, $36.79$, $\tfrac{100e^{-1}}{2} = 18.39$, $\ge 3$: $100 - 92.0 = 8.03$ (classes $3$ and $\ge 4$ combined, since $E(\ge 4) = 1.90 < 5$)`, R`$X^2 = \dfrac{6.79^2}{36.79} + \dfrac{3.21^2}{36.79} + \dfrac{1.61^2}{18.39} + \dfrac{1.97^2}{8.03} = 2.16$`, R`$\nu = 4 - 1 = 3$; $2.16 < 7.815$: do not reject $\text{H}_0$`, R`$\text{Po}(1)$ is a suitable model.`]),
        MC(R`Mae $6$ dosbarth, ond mae angen cyfuno'r ddau olaf. Paramedr yn hysbys. Beth yw $\nu$?`, R`There are $6$ classes, but the last two need combining. The parameter is known. What is $\nu$?`, [[R`$4$`, R`$4$`], [R`$5$`, R`$5$`], [R`$3$`, R`$3$`]],
          [R`$5$ dosbarth ar ôl cyfuno: $\nu = 5 - 1 = 4$.`, R`$5$ classes after combining: $\nu = 5 - 1 = 4$.`])),
      P("Tablau cyd-ddibyniaeth", "Contingency tables",
        T(R`Mae **tabl cyd-ddibyniaeth** yn dangos sut mae dau newidyn categorïaidd yn croesi (e.e. grŵp blwyddyn a dull adolygu). Profwch a ydynt yn **annibynnol**:
- $\text{H}_0$: does dim cysylltiad rhwng y newidynnau. $\text{H}_1$: mae cysylltiad.
- $E = \dfrac{\text{cyfanswm rhes} \times \text{cyfanswm colofn}}{\text{cyfanswm mawr}}$ ar gyfer pob cell.
- $\nu = (r - 1)(c - 1)$.
- Os ydych yn gwrthod $\text{H}_0$, edrychwch ar y celloedd â'r cyfraniadau mwyaf i weld **sut** maen nhw'n gysylltiedig.

| | Nodiadau | Cardiau | Cwestiynau | Cyfanswm |
|---|---|---|---|---|
| Bl 12 | 20 | 15 | 25 | 60 |
| Bl 13 | 10 | 15 | 35 | 60 |
| Cyfanswm | 30 | 30 | 60 | 120 |`, R`A **contingency table** shows how two categorical variables cross (e.g. year group and revision method). Test whether they are **independent**:
- $\text{H}_0$: there is no association between the variables. $\text{H}_1$: there is an association.
- $E = \dfrac{\text{row total} \times \text{column total}}{\text{grand total}}$ for each cell.
- $\nu = (r - 1)(c - 1)$.
- If you reject $\text{H}_0$, look at the cells with the largest contributions to see **how** they are associated.

| | Notes | Cards | Questions | Total |
|---|---|---|---|---|
| Yr 12 | 20 | 15 | 25 | 60 |
| Yr 13 | 10 | 15 | 35 | 60 |
| Total | 30 | 30 | 60 | 120 |`),
        EX(R`Defnyddiwch y tabl i brofi ar lefel $5\%$ a oes cysylltiad rhwng y flwyddyn a'r dull adolygu. ($\chi^2_2$, $5\%$: $5.991$.)`, R`Use the table to test at the $5\%$ level whether there is an association between year and revision method. ($\chi^2_2$, $5\%$: $5.991$.)`,
          [R`$E$ ar gyfer pob rhes: $\dfrac{60 \times 30}{120} = 15$, $15$, $\dfrac{60 \times 60}{120} = 30$`, R`$X^2 = 2\left(\dfrac{5^2}{15} + 0 + \dfrac{5^2}{30}\right) = 2(1.667 + 0.833) = 5.00$`, R`$\nu = (2 - 1)(3 - 1) = 2$; $5.00 < 5.991$: peidiwch â gwrthod $\text{H}_0$`, R`Dim digon o dystiolaeth ar lefel $5\%$ o gysylltiad rhwng y flwyddyn a'r dull adolygu.`],
          [R`$E$ for each row: $\dfrac{60 \times 30}{120} = 15$, $15$, $\dfrac{60 \times 60}{120} = 30$`, R`$X^2 = 2\left(\dfrac{5^2}{15} + 0 + \dfrac{5^2}{30}\right) = 2(1.667 + 0.833) = 5.00$`, R`$\nu = (2 - 1)(3 - 1) = 2$; $5.00 < 5.991$: do not reject $\text{H}_0$`, R`Not enough evidence at the $5\%$ level of an association between year and revision method.`]),
        MC(R`Beth yw $\nu$ ar gyfer tabl $4 \times 5$?`, R`What is $\nu$ for a $4 \times 5$ table?`, [[R`$12$`, R`$12$`], [R`$20$`, R`$20$`], [R`$19$`, R`$19$`]], [R`$(4 - 1)(5 - 1) = 12$.`, R`$(4 - 1)(5 - 1) = 12$.`]))
    ] }
  });
})();
