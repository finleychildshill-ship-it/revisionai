// Further Maths A2 Unit 5 lessons (Further Statistics B). Builds on AS Unit 2 and A level Maths statistics.
// Every worked example is checked by /tmp/les_u5.py (scipy). Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const phi = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  const tpdf = (x, v) => { const g = (n) => { let r = 1; if (n % 2 === 0) { for (let k = 2; k < n; k += 2) r *= k / 2; return r; } let x2 = Math.sqrt(Math.PI); for (let k = 1; k < n; k += 2) x2 *= k / 2; return x2; }; return g(v + 1) / (Math.sqrt(v * Math.PI) * g(v)) * (1 + x * x / v) ** (-(v + 1) / 2); };
  // g(n) above returns Gamma(n/2)

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= ESTIMATORS =======================
    "fb-est": { parts: [
      P("Amcangyfrifwyr diduedd", "Unbiased estimators",
        T(R`Rydyn ni eisiau gwybod paramedr y boblogaeth (fel $\mu$ neu $\sigma^2$), ond dim ond sampl sydd gennym. Mae **amcangyfrifwr** yn rheol sy'n troi'r sampl yn amcangyfrif. Mae amcangyfrifwr $T$ yn **ddiduedd** ar gyfer $\theta$ os
$$E(T) = \theta$$
h.y. ar gyfartaledd, dros lawer o samplau, mae'n taro'r gwerth cywir. Er enghraifft, $E(\bar{X}) = \mu$, felly mae $\bar{X}$ yn ddiduedd ar gyfer $\mu$.`, R`We want to know a population parameter (such as $\mu$ or $\sigma^2$), but we only have a sample. An **estimator** is a rule that turns the sample into an estimate. An estimator $T$ is **unbiased** for $\theta$ if
$$E(T) = \theta$$
i.e. on average, over many samples, it hits the right value. For example, $E(\bar{X}) = \mu$, so $\bar{X}$ is unbiased for $\mu$.`),
        EX(R`Mae $X_1, X_2, X_3$ yn annibynnol gyda chymedr $\mu$. Ar gyfer pa werth o $a$ mae $T = aX_1 + 0.3X_2 + 0.5X_3$ yn ddiduedd?`, R`$X_1, X_2, X_3$ are independent with mean $\mu$. For what value of $a$ is $T = aX_1 + 0.3X_2 + 0.5X_3$ unbiased?`,
          [R`$E(T) = (a + 0.3 + 0.5)\mu$`, R`Diduedd: $a + 0.8 = 1 \Rightarrow a = 0.2$`], [R`$E(T) = (a + 0.3 + 0.5)\mu$`, R`Unbiased: $a + 0.8 = 1 \Rightarrow a = 0.2$`]),
        MC(R`Ar gyfer cyfuniad llinol $\sum a_iX_i$ o arsylwadau gyda chymedr $\mu$, pryd mae'n ddiduedd ar gyfer $\mu$?`, R`For a linear combination $\sum a_iX_i$ of observations with mean $\mu$, when is it unbiased for $\mu$?`, [["Pan $\\sum a_i = 1$", "When $\\sum a_i = 1$"], ["Pan $\\sum a_i = 0$", "When $\\sum a_i = 0$"], ["Pan $\\sum a_i^2 = 1$", "When $\\sum a_i^2 = 1$"]], [R`$E = \mu\sum a_i$.`, R`$E = \mu\sum a_i$.`])),
      P("Amcangyfrif $\\sigma^2$", "Estimating $\\sigma^2$",
        T(R`Mae'r amrywiant sampl gyda rhannydd $n$ yn **rhy fach ar gyfartaledd**, oherwydd mae'r gwyriadau'n cael eu mesur o $\bar{x}$ (sydd yn agosach at y data na $\mu$). Mae'n bosibl dangos bod $E(S_{xx}) = (n - 1)\sigma^2$, felly
$$s^2 = \frac{S_{xx}}{n - 1} = \frac{\sum x^2 - \frac{(\sum x)^2}{n}}{n - 1}$$
yw'r amcangyfrif **diduedd**. Ar gyfrifiannell, hwn yw $s_{n-1}$ (neu $s_x$), nid $\sigma_n$.`, R`The sample variance with divisor $n$ is **too small on average**, because the deviations are measured from $\bar{x}$ (which is closer to the data than $\mu$). It can be shown that $E(S_{xx}) = (n - 1)\sigma^2$, so
$$s^2 = \frac{S_{xx}}{n - 1} = \frac{\sum x^2 - \frac{(\sum x)^2}{n}}{n - 1}$$
is the **unbiased** estimate. On a calculator, this is $s_{n-1}$ (or $s_x$), not $\sigma_n$.`),
        EX(R`Ar gyfer $n = 6$, $\sum x = 42$, $\sum x^2 = 310$. Darganfyddwch amcangyfrifon diduedd o $\mu$ a $\sigma^2$.`, R`For $n = 6$, $\sum x = 42$, $\sum x^2 = 310$. Find unbiased estimates of $\mu$ and $\sigma^2$.`,
          [R`$\bar{x} = 7$`, R`$S_{xx} = 310 - \tfrac{42^2}{6} = 310 - 294 = 16$`, R`$s^2 = \tfrac{16}{5} = 3.2$`], [R`$\bar{x} = 7$`, R`$S_{xx} = 310 - \tfrac{42^2}{6} = 310 - 294 = 16$`, R`$s^2 = \tfrac{16}{5} = 3.2$`]),
        MC(R`Mae $\dfrac{S_{xx}}{n}$ yn amcangyfrifwr o $\sigma^2$. Beth yw ei ogwydd?`, R`$\dfrac{S_{xx}}{n}$ is an estimator of $\sigma^2$. What is its bias?`, [[R`$-\dfrac{\sigma^2}{n}$`, R`$-\dfrac{\sigma^2}{n}$`], [R`$0$`, R`$0$`], [R`$\dfrac{\sigma^2}{n - 1}$`, R`$\dfrac{\sigma^2}{n - 1}$`]], [R`$E = \tfrac{n - 1}{n}\sigma^2$, felly gogwydd $= -\tfrac{\sigma^2}{n}$.`, R`$E = \tfrac{n - 1}{n}\sigma^2$, so the bias $= -\tfrac{\sigma^2}{n}$.`])),
      P("Effeithlonrwydd", "Efficiency",
        T(R`Gall fod llawer o amcangyfrifwyr diduedd. Mae'r gorau yn amrywio **leiaf** o sampl i sampl: dyma'r un **mwyaf effeithlon**. Cyfrifwch amrywiant pob un gyda
$$\text{Var}(aX + bY) = a^2\text{Var}(X) + b^2\text{Var}(Y) \quad (X, Y \text{ annibynnol})$$
Ar gyfer cyfuniadau o $n$ arsylwad, mae pwysoli **cyfartal** ($\bar{X}$) yn rhoi'r amrywiant lleiaf.`, R`There can be many unbiased estimators. The best one varies **least** from sample to sample: it is the **most efficient**. Work out the variance of each with
$$\text{Var}(aX + bY) = a^2\text{Var}(X) + b^2\text{Var}(Y) \quad (X, Y \text{ independent})$$
For combinations of $n$ observations, **equal** weighting ($\bar{X}$) gives the smallest variance.`),
        EX(R`Cymharwch $T_1 = \tfrac{1}{4}(X_1 + 3X_2)$ a $T_2 = \tfrac{1}{2}(X_1 + X_2)$.`, R`Compare $T_1 = \tfrac{1}{4}(X_1 + 3X_2)$ and $T_2 = \tfrac{1}{2}(X_1 + X_2)$.`,
          [R`Mae'r ddau'n ddiduedd ($\tfrac{1}{4} + \tfrac{3}{4} = 1$)`, R`$\text{Var}(T_1) = \tfrac{1}{16}(1 + 9)\sigma^2 = 0.625\sigma^2$; $\text{Var}(T_2) = 0.5\sigma^2$`, R`Mae $T_2$ yn fwy effeithlon`], [R`Both are unbiased ($\tfrac{1}{4} + \tfrac{3}{4} = 1$)`, R`$\text{Var}(T_1) = \tfrac{1}{16}(1 + 9)\sigma^2 = 0.625\sigma^2$; $\text{Var}(T_2) = 0.5\sigma^2$`, R`$T_2$ is more efficient`]),
        MC(R`Mae gan ddau amcangyfrifwr diduedd amrywiannau $\tfrac{\sigma^2}{3}$ ac $\tfrac{\sigma^2}{5}$. Pa un sy'n well?`, R`Two unbiased estimators have variances $\tfrac{\sigma^2}{3}$ and $\tfrac{\sigma^2}{5}$. Which is better?`, [[R`Yr un ag $\tfrac{\sigma^2}{5}$`, R`The one with $\tfrac{\sigma^2}{5}$`], [R`Yr un ag $\tfrac{\sigma^2}{3}$`, R`The one with $\tfrac{\sigma^2}{3}$`], ["Maen nhw'r un mor dda", "They are equally good"]], [R`Llai o amrywiant.`, R`Less variance.`]))
    ] },

    // ======================= COMBINATIONS =======================
    "fb-comb": { parts: [
      P("Cyfuniadau llinol", "Linear combinations",
        T(R`Os yw $X$ ac $Y$ yn **normal ac annibynnol**, mae unrhyw $aX + bY$ hefyd yn **normal**. Dim ond y cymedr a'r amrywiant sydd eu hangen:
$$E(aX + bY) = a\mu_X + b\mu_Y, \qquad \text{Var}(aX + bY) = a^2\sigma_X^2 + b^2\sigma_Y^2$$
Mae'r arwydd minws yn diflannu yn yr amrywiant: **mae ansicrwydd bob amser yn adio**.`, R`If $X$ and $Y$ are **normal and independent**, then any $aX + bY$ is also **normal**. Only the mean and variance are needed:
$$E(aX + bY) = a\mu_X + b\mu_Y, \qquad \text{Var}(aX + bY) = a^2\sigma_X^2 + b^2\sigma_Y^2$$
The minus sign disappears in the variance: **uncertainty always adds**.`,
          { g: AX({ x: [-12, 22], y: [0, 0.2], xt: 4, yt: 0.05, yl: "", fns: [{ f: (x) => phi(x / 3) / 3, c: 0 }, { f: (x) => phi((x - 8) / 4) / 4, c: 1 }, { f: (x) => phi((x - 8) / 5) / 5, c: 2, dash: 1 }], txt: [[0, 0.145, "X", 0, "middle"], [8, 0.108, "Y", 1, "middle"], [14, 0.07, "X + Y", 2, "start"]], cap: [R`$X \sim N(0, 9)$, $Y \sim N(8, 16)$ a $X + Y \sim N(8, 25)$: mae'r swm yn lletach.`, R`$X \sim N(0, 9)$, $Y \sim N(8, 16)$ and $X + Y \sim N(8, 25)$: the sum is wider.`] }) }),
        EX(R`Mae $X \sim N(20, 4)$ ac $Y \sim N(15, 5)$ yn annibynnol. Darganfyddwch $P(X > Y)$ (3 ff.y.).`, R`$X \sim N(20, 4)$ and $Y \sim N(15, 5)$ are independent. Find $P(X > Y)$ (3 s.f.).`,
          [R`$D = X - Y \sim N(5, 9)$`, R`$P(D > 0) = P\left(Z > \tfrac{0 - 5}{3}\right) = P(Z > -1.667) = 0.952$`], [R`$D = X - Y \sim N(5, 9)$`, R`$P(D > 0) = P\left(Z > \tfrac{0 - 5}{3}\right) = P(Z > -1.667) = 0.952$`]),
        MC(R`Beth yw $\text{Var}(X - 2Y)$ os $\text{Var}(X) = 3$, $\text{Var}(Y) = 2$ (annibynnol)?`, R`What is $\text{Var}(X - 2Y)$ if $\text{Var}(X) = 3$, $\text{Var}(Y) = 2$ (independent)?`, [[R`$11$`, R`$11$`], [R`$-1$`, R`$-1$`], [R`$7$`, R`$7$`]], [R`$3 + 4(2) = 11$.`, R`$3 + 4(2) = 11$.`])),
      P("Symiau o arsylwadau", "Sums of observations",
        T(R`Byddwch yn ofalus rhwng **$n$ arsylwad gwahanol** ac **un arsylwad wedi'i luosi**:
- $X_1 + X_2 + \cdots + X_n \sim N(n\mu, n\sigma^2)$: mae'r gwallau'n canslo'n rhannol.
- $nX \sim N(n\mu, n^2\sigma^2)$: mae'r un gwall yn cael ei luosi.

Er enghraifft, mae pwysau $5$ afal gwahanol yn llawer llai amrywiol na $5 \times$ pwysau un afal.`, R`Be careful between **$n$ different observations** and **one observation multiplied**:
- $X_1 + X_2 + \cdots + X_n \sim N(n\mu, n\sigma^2)$: the errors partly cancel.
- $nX \sim N(n\mu, n^2\sigma^2)$: the same error is multiplied.

For example, the weight of $5$ different apples is much less variable than $5 \times$ the weight of one apple.`),
        EX(R`Mae hyd brics yn $N(215, 2^2)$ mm, ac mae hyd morter rhwng brics yn $N(10, 1.5^2)$ mm. Mae rhes yn cynnwys $8$ brics ac $7$ bwlch morter. Darganfyddwch y tebygolrwydd bod y rhes yn hirach na $1800$ mm (3 ff.y.).`, R`Brick lengths are $N(215, 2^2)$ mm, and the mortar gap between bricks is $N(10, 1.5^2)$ mm. A row has $8$ bricks and $7$ mortar gaps. Find the probability that the row is longer than $1800$ mm (3 s.f.).`,
          [R`Cymedr: $8(215) + 7(10) = 1790$`, R`Amrywiant: $8(4) + 7(2.25) = 47.75$`, R`$P\left(Z > \tfrac{10}{\sqrt{47.75}}\right) = P(Z > 1.447) = 0.0739$`], [R`Mean: $8(215) + 7(10) = 1790$`, R`Variance: $8(4) + 7(2.25) = 47.75$`, R`$P\left(Z > \tfrac{10}{\sqrt{47.75}}\right) = P(Z > 1.447) = 0.0739$`]),
        MC(R`Beth yw amrywiant cyfanswm $4$ arsylwad annibynnol o $N(10, 3)$?`, R`What is the variance of the total of $4$ independent observations from $N(10, 3)$?`, [[R`$12$`, R`$12$`], [R`$48$`, R`$48$`], [R`$3$`, R`$3$`]], [R`$4 \times 3$.`, R`$4 \times 3$.`])),
      P("Theorem y Terfan Canolog", "The Central Limit Theorem",
        T(R`Mae $\bar{X} = \tfrac{1}{n}(X_1 + \cdots + X_n)$, felly $E(\bar{X}) = \mu$ a $\text{Var}(\bar{X}) = \dfrac{\sigma^2}{n}$.
- Os yw $X$ yn normal: $\bar{X} \sim N\left(\mu, \tfrac{\sigma^2}{n}\right)$ yn **union**.
- Os nad yw: ar gyfer $n$ mawr (tua $30$ neu fwy), mae $\bar{X}$ yn **fras normal**. Dyma'r **TTC**, ac mae'n gweithio i unrhyw ddosraniad gyda chymedr ac amrywiant meidraidd (Poisson, binomial, unffurf…).`, R`$\bar{X} = \tfrac{1}{n}(X_1 + \cdots + X_n)$, so $E(\bar{X}) = \mu$ and $\text{Var}(\bar{X}) = \dfrac{\sigma^2}{n}$.
- If $X$ is normal: $\bar{X} \sim N\left(\mu, \tfrac{\sigma^2}{n}\right)$ **exactly**.
- If not: for large $n$ (about $30$ or more), $\bar{X}$ is **approximately normal**. This is the **CLT**, and it works for any distribution with finite mean and variance (Poisson, binomial, uniform…).`),
        EX(R`Mae $X$ yn unffurf ar $[0, 1]$ ($\mu = 0.5$, $\sigma^2 = \tfrac{1}{12}$). Amcangyfrifwch $P(\bar{X} > 0.55)$ ar gyfer $n = 48$ (3 ff.y.).`, R`$X$ is uniform on $[0, 1]$ ($\mu = 0.5$, $\sigma^2 = \tfrac{1}{12}$). Estimate $P(\bar{X} > 0.55)$ for $n = 48$ (3 s.f.).`,
          [R`$\text{Var}(\bar{X}) = \tfrac{1}{12 \times 48} = \tfrac{1}{576}$, $\text{SD} = \tfrac{1}{24}$`, R`$P\left(Z > \tfrac{0.05}{1/24}\right) = P(Z > 1.2) = 0.115$`], [R`$\text{Var}(\bar{X}) = \tfrac{1}{12 \times 48} = \tfrac{1}{576}$, $\text{SD} = \tfrac{1}{24}$`, R`$P\left(Z > \tfrac{0.05}{1/24}\right) = P(Z > 1.2) = 0.115$`]),
        MC(R`I haneru gwyriad safonol $\bar{X}$, faint o weithiau'n fwy sydd angen i'r sampl fod?`, R`To halve the standard deviation of $\bar{X}$, how many times bigger must the sample be?`, [[R`$4$`, R`$4$`], [R`$2$`, R`$2$`], [R`$\sqrt{2}$`, R`$\sqrt{2}$`]], [R`$\text{SD} = \tfrac{\sigma}{\sqrt{n}}$.`, R`$\text{SD} = \tfrac{\sigma}{\sqrt{n}}$.`]))
    ] },

    // ======================= Z TESTS =======================
    "fb-ztest": { parts: [
      P("Prawf ar gymedr", "Testing a mean",
        T(R`Mae prawf rhagdybiaeth yn gofyn: a yw'r sampl yn **annhebygol iawn** os yw $H_0$ yn wir? Ar gyfer cymedr gydag amrywiant hysbys:
1. $H_0: \mu = \mu_0$; $H_1: \mu > \mu_0$, $\mu < \mu_0$ neu $\mu \ne \mu_0$.
2. Os yw $H_0$ yn wir, $\bar{X} \sim N\left(\mu_0, \tfrac{\sigma^2}{n}\right)$, felly $z = \dfrac{\bar{x} - \mu_0}{\sigma/\sqrt{n}}$.
3. Cymharwch â'r gwerth critigol, neu cyfrifwch y **gwerth $p$**.
4. Casgliad **yn y cyd-destun**.`, R`A hypothesis test asks: is the sample **very unlikely** if $H_0$ is true? For a mean with known variance:
1. $H_0: \mu = \mu_0$; $H_1: \mu > \mu_0$, $\mu < \mu_0$ or $\mu \ne \mu_0$.
2. If $H_0$ is true, $\bar{X} \sim N\left(\mu_0, \tfrac{\sigma^2}{n}\right)$, so $z = \dfrac{\bar{x} - \mu_0}{\sigma/\sqrt{n}}$.
3. Compare with the critical value, or work out the **$p$-value**.
4. Conclusion **in context**.`,
          { g: AX({ x: [-3.6, 3.6], y: [0, 0.45], xt: 1, yt: 0.1, xl: "z", yl: "", fns: [{ f: phi, c: 0 }], shade: [{ f: phi, from: 1.6449, to: 3.6, c: 1 }], lines: [[1.6449, 0, 1.6449, 0.2, 1]], txt: [[1.75, 0.23, "1.6449", 1, "start"], [2.6, 0.04, "5%", 1, "middle"]], cap: [R`Prawf un-gynffon $5\%$: gwrthod $H_0$ os yw $z > 1.6449$.`, R`One-tailed $5\%$ test: reject $H_0$ if $z > 1.6449$.`] }) }),
        EX(R`Mae peiriant yn llenwi poteli gyda $N(\mu, 2^2)$ ml. Mae sampl o $25$ yn rhoi $\bar{x} = 499.1$. Profwch ar $5\%$ a yw'r cymedr yn llai na $500$ ml.`, R`A machine fills bottles with $N(\mu, 2^2)$ ml. A sample of $25$ gives $\bar{x} = 499.1$. Test at $5\%$ whether the mean is less than $500$ ml.`,
          [R`$H_0: \mu = 500$, $H_1: \mu < 500$`, R`$z = \dfrac{499.1 - 500}{2/5} = -2.25$`, R`$-2.25 < -1.6449$ (neu $p = 0.0122 < 0.05$): gwrthod $H_0$`, R`Mae tystiolaeth fod y peiriant yn tanlenwi ar gyfartaledd.`], [R`$H_0: \mu = 500$, $H_1: \mu < 500$`, R`$z = \dfrac{499.1 - 500}{2/5} = -2.25$`, R`$-2.25 < -1.6449$ (or $p = 0.0122 < 0.05$): reject $H_0$`, R`There is evidence that the machine underfills on average.`]),
        MC(R`Beth yw ystyr gwerth $p$ o $0.0122$?`, R`What does a $p$-value of $0.0122$ mean?`, [["Os yw $H_0$ yn wir, tebygolrwydd canlyniad mor eithafol yw $0.0122$", "If $H_0$ is true, the probability of a result this extreme is $0.0122$"], ["Tebygolrwydd bod $H_0$ yn wir yw $0.0122$", "The probability that $H_0$ is true is $0.0122$"], ["Tebygolrwydd bod $H_1$ yn wir yw $0.9878$", "The probability that $H_1$ is true is $0.9878$"]], [R`Mae'r gwerth $p$ yn cael ei gyfrifo gan dybio $H_0$.`, R`The $p$-value is worked out assuming $H_0$.`])),
      P("Samplau mawr", "Large samples",
        T(R`Yn aml nid ydym yn gwybod $\sigma$, ac nid ydym yn gwybod bod $X$ yn normal. Os yw'r sampl yn **fawr**:
- mae'r TTC yn rhoi $\bar{X}$ tua normal;
- mae $s$ yn amcangyfrif da o $\sigma$.

Felly defnyddiwch $z = \dfrac{\bar{x} - \mu_0}{s/\sqrt{n}}$, gan nodi mai **brasamcan** yw hwn.`, R`Often we don't know $\sigma$, and we don't know that $X$ is normal. If the sample is **large**:
- the CLT makes $\bar{X}$ approximately normal;
- $s$ is a good estimate of $\sigma$.

So use $z = \dfrac{\bar{x} - \mu_0}{s/\sqrt{n}}$, noting that this is an **approximation**.`),
        EX(R`Mae $60$ batri yn para $\bar{x} = 41.3$ awr gyda $s = 4.2$. Profwch ar $1\%$ a yw'r cymedr yn wahanol i $40$ awr.`, R`$60$ batteries last $\bar{x} = 41.3$ hours with $s = 4.2$. Test at $1\%$ whether the mean is different from $40$ hours.`,
          [R`$H_0: \mu = 40$, $H_1: \mu \ne 40$`, R`$z = \dfrac{1.3}{4.2/\sqrt{60}} = 2.40$`, R`$2.40 < 2.5758$: peidio â gwrthod $H_0$`, R`Dim tystiolaeth ddigonol ar $1\%$ fod y cymedr yn wahanol i $40$ awr.`], [R`$H_0: \mu = 40$, $H_1: \mu \ne 40$`, R`$z = \dfrac{1.3}{4.2/\sqrt{60}} = 2.40$`, R`$2.40 < 2.5758$: do not reject $H_0$`, R`Not enough evidence at $1\%$ that the mean is different from $40$ hours.`]),
        MC(R`Pam mae'r TTC yn bwysig yma?`, R`Why is the CLT important here?`, [["Mae'n gwneud $\\bar{X}$ tua normal er nad yw $X$ yn normal o reidrwydd", "It makes $\\bar{X}$ approximately normal even if $X$ isn't"], ["Mae'n gwneud $X$ yn normal", "It makes $X$ normal"], ["Mae'n gwneud $s = \\sigma$", "It makes $s = \\sigma$"]], [R`Am $\bar{X}$ mae'r TTC, nid $X$.`, R`The CLT is about $\bar{X}$, not $X$.`])),
      P("Dau gymedr", "Two means",
        T(R`I gymharu dwy boblogaeth gyda samplau **annibynnol**, profwch $H_0: \mu_X = \mu_Y$ gan ddefnyddio $\bar{X} - \bar{Y}$:
$$z = \frac{\bar{x} - \bar{y}}{\sqrt{\dfrac{\sigma_X^2}{n_X} + \dfrac{\sigma_Y^2}{n_Y}}}$$
(mae amrywiannau'n **adio** ar gyfer gwahaniaeth). Gyda samplau mawr, gallwch ddefnyddio $s_X^2$ ac $s_Y^2$.`, R`To compare two populations with **independent** samples, test $H_0: \mu_X = \mu_Y$ using $\bar{X} - \bar{Y}$:
$$z = \frac{\bar{x} - \bar{y}}{\sqrt{\dfrac{\sigma_X^2}{n_X} + \dfrac{\sigma_Y^2}{n_Y}}}$$
(variances **add** for a difference). With large samples, you can use $s_X^2$ and $s_Y^2$.`),
        EX(R`Ysgol A: $n = 50$, $\bar{x} = 62.4$, $s = 8$. Ysgol B: $n = 40$, $\bar{y} = 59.0$, $s = 9$. Profwch ar $5\%$ a oes gwahaniaeth.`, R`School A: $n = 50$, $\bar{x} = 62.4$, $s = 8$. School B: $n = 40$, $\bar{y} = 59.0$, $s = 9$. Test at $5\%$ whether there is a difference.`,
          [R`$\text{SE} = \sqrt{\tfrac{64}{50} + \tfrac{81}{40}} = \sqrt{3.305} = 1.818$`, R`$z = \tfrac{3.4}{1.818} = 1.87$`, R`$1.87 < 1.96$: peidio â gwrthod $H_0$; dim tystiolaeth ddigonol o wahaniaeth.`], [R`$\text{SE} = \sqrt{\tfrac{64}{50} + \tfrac{81}{40}} = \sqrt{3.305} = 1.818$`, R`$z = \tfrac{3.4}{1.818} = 1.87$`, R`$1.87 < 1.96$: do not reject $H_0$; not enough evidence of a difference.`]),
        MC(R`Pe bai'r prawf uchod yn un-gynffon ($H_1: \mu_A > \mu_B$) ar $5\%$, beth fyddai'r casgliad?`, R`If the test above were one-tailed ($H_1: \mu_A > \mu_B$) at $5\%$, what would the conclusion be?`, [["Gwrthod $H_0$ ($1.87 > 1.6449$)", "Reject $H_0$ ($1.87 > 1.6449$)"], ["Peidio â gwrthod $H_0$", "Do not reject $H_0$"], ["Ni ellir dweud", "Can't tell"]], [R`Mae'r gwerth critigol un-gynffon yn llai.`, R`The one-tailed critical value is smaller.`]))
    ] },

    // ======================= T TEST =======================
    "fb-ttest": { parts: [
      P("Y dosraniad $t$", "The $t$-distribution",
        T(R`Gyda sampl **fach**, mae amcangyfrif $\sigma$ gan $s$ yn ychwanegu ansicrwydd go iawn. Os yw $X$ yn **normal**,
$$T = \frac{\bar{X} - \mu}{S/\sqrt{n}} \sim t_{n-1}$$
Mae gan y dosraniad $t$ **gynffonnau trymach** na $N(0, 1)$, felly mae angen ystadegyn mwy i fod yn arwyddocaol. Wrth i'r radd rhyddid gynyddu, mae'n agosáu at $N(0, 1)$.`, R`With a **small** sample, estimating $\sigma$ by $s$ adds real uncertainty. If $X$ is **normal**,
$$T = \frac{\bar{X} - \mu}{S/\sqrt{n}} \sim t_{n-1}$$
The $t$-distribution has **heavier tails** than $N(0, 1)$, so a bigger statistic is needed to be significant. As the degrees of freedom increase, it approaches $N(0, 1)$.`,
          { g: AX({ x: [-4, 4], y: [0, 0.45], xt: 1, yt: 0.1, xl: "", yl: "", fns: [{ f: phi, c: 0 }, { f: (x) => tpdf(x, 3), c: 1, dash: 1 }], txt: [[0.5, 0.41, "N(0, 1)", 0, "start"], [1.6, 0.12, "t₃", 1, "start"]], cap: [R`Mae gan $t_3$ (coch) gynffonnau trymach na $N(0, 1)$ (glas).`, R`$t_3$ (red) has heavier tails than $N(0, 1)$ (blue).`] }) }),
        EX(R`Beth yw'r gwerthoedd critigol $5\%$ dwy-gynffon ar gyfer $n = 6$ ac ar gyfer $n = 30$? Cymharwch â $1.96$.`, R`What are the $5\%$ two-tailed critical values for $n = 6$ and for $n = 30$? Compare with $1.96$.`,
          [R`$n = 6$: $t_5(0.025) = 2.571$`, R`$n = 30$: $t_{29}(0.025) = 2.045$`, R`Y ddau'n fwy na $1.96$, ond mae $t_{29}$ yn agos.`], [R`$n = 6$: $t_5(0.025) = 2.571$`, R`$n = 30$: $t_{29}(0.025) = 2.045$`, R`Both bigger than $1.96$, but $t_{29}$ is close.`]),
        MC(R`Sawl gradd rhyddid ar gyfer prawf $t$ un sampl gyda $n = 12$?`, R`How many degrees of freedom for a one-sample $t$-test with $n = 12$?`, [[R`$11$`, R`$11$`], [R`$12$`, R`$12$`], [R`$10$`, R`$10$`]], [R`$\nu = n - 1$.`, R`$\nu = n - 1$.`])),
      P("Cynnal prawf $t$", "Carrying out a $t$-test",
        T(R`Mae'r camau fel prawf $z$, gyda $s$ a thabl $t$:
1. Rhagdybiaethau a'r lefel.
2. Cyfrifwch $\bar{x}$ ac $s$ (gyda $n - 1$).
3. $t = \dfrac{\bar{x} - \mu_0}{s/\sqrt{n}}$.
4. Gwerth critigol o $t_{n-1}$; cymharwch.
5. Casgliad yn y cyd-destun, a nodwch y **rhagdybiaeth bod y boblogaeth yn normal**.`, R`The steps are like a $z$-test, with $s$ and the $t$ table:
1. Hypotheses and the level.
2. Work out $\bar{x}$ and $s$ (with $n - 1$).
3. $t = \dfrac{\bar{x} - \mu_0}{s/\sqrt{n}}$.
4. Critical value from $t_{n-1}$; compare.
5. Conclusion in context, and state the **assumption that the population is normal**.`),
        EX(R`Mae $5$ mesuriad, y tybir eu bod yn normal, yn $9.6, 10.4, 10.9, 10.7, 11.4$. Profwch ar $5\%$ a yw $\mu > 10$.`, R`$5$ measurements, assumed normal, are $9.6, 10.4, 10.9, 10.7, 11.4$. Test at $5\%$ whether $\mu > 10$.`,
          [R`$\bar{x} = 10.6$, $s = 0.6671$`, R`$t = \dfrac{0.6}{0.6671/\sqrt{5}} = 2.01$`, R`$t_4(0.05) = 2.132$; $2.01 < 2.132$: peidio â gwrthod $H_0$`, R`Dim tystiolaeth ddigonol fod $\mu > 10$.`], [R`$\bar{x} = 10.6$, $s = 0.6671$`, R`$t = \dfrac{0.6}{0.6671/\sqrt{5}} = 2.01$`, R`$t_4(0.05) = 2.132$; $2.01 < 2.132$: do not reject $H_0$`, R`Not enough evidence that $\mu > 10$.`]),
        MC(R`Pe baem ni (yn anghywir) yn defnyddio $z = 1.6449$ yn yr enghraifft, beth fyddai'r casgliad?`, R`If we (wrongly) used $z = 1.6449$ in the example, what would the conclusion be?`, [["Gwrthod $H_0$: mae defnyddio $z$ yn gorhawlio", "Reject $H_0$: using $z$ overclaims"], ["Yr un casgliad", "The same conclusion"], ["Ni ellir dweud", "Can't tell"]], [R`$2.01 > 1.6449$: mae'r gwerth critigol anghywir yn newid y casgliad.`, R`$2.01 > 1.6449$: the wrong critical value changes the conclusion.`])),
      P("Data pâr", "Paired data",
        T(R`Pan fo dau fesuriad ar **yr un pwnc** (cyn ac ar ôl, llaw chwith a llaw dde), nid yw'r samplau'n annibynnol. Yn lle hynny, cyfrifwch y **gwahaniaeth** $d$ ar gyfer pob pwnc a phrofwch $H_0: \mu_d = 0$ gyda **phrawf $t$ un sampl** ar y $d$:
$$t = \frac{\bar{d}}{s_d/\sqrt{n}}, \qquad \nu = n - 1$$
Mae hyn yn cael gwared ar yr amrywiad rhwng pynciau, felly mae'n fwy sensitif.`, R`When there are two measurements on **the same subject** (before and after, left hand and right hand), the samples are not independent. Instead, work out the **difference** $d$ for each subject and test $H_0: \mu_d = 0$ with a **one-sample $t$-test** on the $d$ values:
$$t = \frac{\bar{d}}{s_d/\sqrt{n}}, \qquad \nu = n - 1$$
This removes the variation between subjects, so it is more sensitive.`),
        EX(R`Mae $6$ rhedwr yn rhedeg cyn ac ar ôl hyfforddiant; y gostyngiadau amser (eiliadau) yw $3, 5, -1, 4, 2, 5$. Profwch ar $5\%$ a yw'r hyfforddiant yn lleihau'r amser.`, R`$6$ runners run before and after training; the time reductions (seconds) are $3, 5, -1, 4, 2, 5$. Test at $5\%$ whether training reduces the time.`,
          [R`$\bar{d} = 3$, $s_d = 2.280$`, R`$t = \dfrac{3}{2.280/\sqrt{6}} = 3.22$`, R`$t_5(0.05) = 2.015$; $3.22 > 2.015$: gwrthod $H_0$`, R`Mae tystiolaeth fod yr hyfforddiant yn lleihau'r amser.`], [R`$\bar{d} = 3$, $s_d = 2.280$`, R`$t = \dfrac{3}{2.280/\sqrt{6}} = 3.22$`, R`$t_5(0.05) = 2.015$; $3.22 > 2.015$: reject $H_0$`, R`There is evidence that training reduces the time.`]),
        MC(R`Pam na ddylid defnyddio prawf dau sampl annibynnol ar gyfer data pâr?`, R`Why shouldn't a two independent-sample test be used for paired data?`, [["Nid yw'r ddau fesuriad ar bob pwnc yn annibynnol", "The two measurements on each subject aren't independent"], ["Mae'r samplau o feintiau gwahanol", "The samples are different sizes"], ["Nid yw'r data'n normal", "The data aren't normal"]], [R`Mae pob pâr yn perthyn i'r un person.`, R`Each pair belongs to the same person.`]))
    ] },

    // ======================= NON-PARAMETRIC =======================
    "fb-nonpar": { parts: [
      P("Pam rhengoedd?", "Why ranks?",
        T(R`Mae profion $z$ a $t$ yn dibynnu ar normalrwydd. Os yw'r data'n **sgiw**, gyda gwerthoedd eithafol, neu os yw'r sampl yn fach heb reswm i dybio normal, defnyddiwch brawf **amharametrig**. Mae'r rhain yn disodli'r data gan eu **rhengoedd** ($1$ ar gyfer y lleiaf, ac ati), felly nid yw gwerth eithafol yn cael effaith fawr. Maen nhw'n profi'r **canolrif**.`, R`$z$- and $t$-tests depend on normality. If the data are **skewed**, with extreme values, or the sample is small with no reason to assume normality, use a **non-parametric** test. These replace the data by their **ranks** ($1$ for the smallest, and so on), so an extreme value has little effect. They test the **median**.`),
        EX(R`Rhestrwch $\lvert d\rvert$ ar gyfer $d = 4.1, -0.5, 2.2, -7.3, 1.4$.`, R`Rank $\lvert d\rvert$ for $d = 4.1, -0.5, 2.2, -7.3, 1.4$.`,
          [R`$\lvert d\rvert$: $4.1, 0.5, 2.2, 7.3, 1.4$`, R`Rhengoedd / ranks: $4, 1, 3, 5, 2$`, [R`Rhengoedd arwyddedig: $+4, -1, +3, -5, +2$`, R`Signed ranks: $+4, -1, +3, -5, +2$`]], [R`$\lvert d\rvert$: $4.1, 0.5, 2.2, 7.3, 1.4$`, R`Ranks: $4, 1, 3, 5, 2$`, R`Signed ranks: $+4, -1, +3, -5, +2$`]),
        MC(R`Pa baramedr mae'r profion hyn yn ei brofi?`, R`Which parameter do these tests test?`, [["Y canolrif", "The median"], ["Y cymedr", "The mean"], ["Yr amrywiant", "The variance"]], [R`Maen nhw'n defnyddio trefn yn unig.`, R`They only use order.`])),
      P("Prawf rhenc arwyddedig Wilcoxon", "Wilcoxon signed-rank test",
        T(R`**Un sampl:** $H_0$: canolrif $= m_0$.
1. $d = x - m_0$ (hepgorwch $d = 0$).
2. Rhestrwch $\lvert d\rvert$; rhowch arwydd $d$ i bob rhenc.
3. $T^+ =$ swm rhengoedd positif, $T^- =$ swm rhengoedd negatif ($T^+ + T^- = \tfrac{1}{2}n(n + 1)$).
4. $H_1$: canolrif $> m_0$ → defnyddiwch $T^-$; canolrif $< m_0$ → $T^+$; dwy-gynffon → $\min(T^+, T^-)$.
5. **Gwrthod $H_0$ os $T \le$ gwerth critigol.**

**Data pâr:** yr un peth gyda $d$ = y gwahaniaethau.`, R`**One sample:** $H_0$: median $= m_0$.
1. $d = x - m_0$ (leave out $d = 0$).
2. Rank $\lvert d\rvert$; give each rank the sign of $d$.
3. $T^+ =$ sum of positive ranks, $T^- =$ sum of negative ranks ($T^+ + T^- = \tfrac{1}{2}n(n + 1)$).
4. $H_1$: median $> m_0$ → use $T^-$; median $< m_0$ → $T^+$; two-tailed → $\min(T^+, T^-)$.
5. **Reject $H_0$ if $T \le$ the critical value.**

**Paired data:** the same, with $d$ = the differences.`),
        EX(R`Gwerthoedd: $12.6, 15.1, 9.8, 14.3, 16.2, 13.5, 17.0, 11.9$. Profwch $H_0$: canolrif $= 12$ yn erbyn $H_1$: canolrif $> 12$ ar $5\%$ (gwerth critigol $n = 8$: $5$).`, R`Values: $12.6, 15.1, 9.8, 14.3, 16.2, 13.5, 17.0, 11.9$. Test $H_0$: median $= 12$ against $H_1$: median $> 12$ at $5\%$ (critical value $n = 8$: $5$).`,
          [R`$d$: $0.6, 3.1, -2.2, 2.3, 4.2, 1.5, 5.0, -0.1$`, R`Rhengoedd $\lvert d\rvert$: $0.1 \to 1$, $0.6 \to 2$, $1.5 \to 3$, $2.2 \to 4$, $2.3 \to 5$, $3.1 \to 6$, $4.2 \to 7$, $5.0 \to 8$`, R`$T^- = 1 + 4 = 5$; $5 \le 5$: gwrthod $H_0$`, R`Tystiolaeth fod y canolrif yn fwy na $12$.`], [R`$d$: $0.6, 3.1, -2.2, 2.3, 4.2, 1.5, 5.0, -0.1$`, R`Ranks of $\lvert d\rvert$: $0.1 \to 1$, $0.6 \to 2$, $1.5 \to 3$, $2.2 \to 4$, $2.3 \to 5$, $3.1 \to 6$, $4.2 \to 7$, $5.0 \to 8$`, R`$T^- = 1 + 4 = 5$; $5 \le 5$: reject $H_0$`, R`Evidence that the median is greater than $12$.`]),
        MC(R`Ar gyfer $n = 9$, mae $T^+ = 38$. Beth yw $T^-$?`, R`For $n = 9$, $T^+ = 38$. What is $T^-$?`, [[R`$7$`, R`$7$`], [R`$8$`, R`$8$`], [R`$45$`, R`$45$`]], [R`$\tfrac{1}{2}(9)(10) = 45$; $45 - 38 = 7$.`, R`$\tfrac{1}{2}(9)(10) = 45$; $45 - 38 = 7$.`])),
      P("Prawf Mann–Whitney", "Mann–Whitney test",
        T(R`Ar gyfer **dau sampl annibynnol** (maint $m$ ac $n$), $H_0$: mae gan y ddwy boblogaeth yr un canolrif.
1. Rhestrwch **yr holl** werthoedd gyda'i gilydd.
2. $R_1 =$ swm rhengoedd sampl 1.
3. $U_1 = R_1 - \tfrac{1}{2}m(m + 1)$, $U_2 = mn - U_1$.
4. Mae $U_1$ yn cyfrif sawl gwaith mae gwerth o sampl 1 yn **fwy** na gwerth o sampl 2. Dewiswch yr un a fyddai'n fach o dan $H_1$ (neu'r lleiaf ar gyfer dwy-gynffon).
5. **Gwrthod $H_0$ os $U \le$ gwerth critigol.**`, R`For **two independent samples** (sizes $m$ and $n$), $H_0$: the two populations have the same median.
1. Rank **all** the values together.
2. $R_1 =$ rank sum of sample 1.
3. $U_1 = R_1 - \tfrac{1}{2}m(m + 1)$, $U_2 = mn - U_1$.
4. $U_1$ counts how many times a value from sample 1 is **bigger** than a value from sample 2. Choose the one that would be small under $H_1$ (or the smaller one for two-tailed).
5. **Reject $H_0$ if $U \le$ the critical value.**`),
        EX(R`P: $21, 34, 28, 40$; Q: $19, 25, 23, 31, 17$. Profwch ar $5\%$ dwy-gynffon (gwerth critigol $m = 4$, $n = 5$: $1$).`, R`P: $21, 34, 28, 40$; Q: $19, 25, 23, 31, 17$. Test at $5\%$ two-tailed (critical value $m = 4$, $n = 5$: $1$).`,
          [R`Trefn: $17, 19, \mathbf{21}, 23, 25, \mathbf{28}, 31, \mathbf{34}, \mathbf{40}$`, R`$R_P = 3 + 6 + 8 + 9 = 26$; $U_P = 26 - 10 = 16$, $U_Q = 20 - 16 = 4$`, R`$U = 4 > 1$: peidio â gwrthod $H_0$`], [R`Order: $17, 19, \mathbf{21}, 23, 25, \mathbf{28}, 31, \mathbf{34}, \mathbf{40}$`, R`$R_P = 3 + 6 + 8 + 9 = 26$; $U_P = 26 - 10 = 16$, $U_Q = 20 - 16 = 4$`, R`$U = 4 > 1$: do not reject $H_0$`]),
        MC(R`Gyda $m = 5$, $n = 7$, mae $U_1 = 9$. Beth yw $U_2$?`, R`With $m = 5$, $n = 7$, $U_1 = 9$. What is $U_2$?`, [[R`$26$`, R`$26$`], [R`$3$`, R`$3$`], [R`$35$`, R`$35$`]], [R`$mn - U_1 = 35 - 9$.`, R`$mn - U_1 = 35 - 9$.`]))
    ] },

    // ======================= CONFIDENCE INTERVALS =======================
    "fb-ci": { parts: [
      P("Beth yw cyfwng hyder?", "What is a confidence interval?",
        T(R`Mae amcangyfrif pwynt ($\bar{x}$) yn anghywir bron bob tro. Mae **cyfwng hyder** yn rhoi amrediad:
$$\bar{x} \pm z\frac{\sigma}{\sqrt{n}}$$
Ar gyfer $95\%$, $z = 1.96$. **Dehongliad:** pe baem yn cymryd llawer o samplau ac yn cyfrifo cyfwng o bob un, byddai tua $95\%$ ohonynt yn cynnwys $\mu$. Mae $\mu$ yn sefydlog; y cyfwng sy'n newid.`, R`A point estimate ($\bar{x}$) is wrong almost every time. A **confidence interval** gives a range:
$$\bar{x} \pm z\frac{\sigma}{\sqrt{n}}$$
For $95\%$, $z = 1.96$. **Interpretation:** if we took many samples and worked out an interval from each, about $95\%$ of them would contain $\mu$. $\mu$ is fixed; the interval is what changes.`,
          { g: AX({ x: [44, 56], y: [0, 21], xt: 2, yt: 5, xl: "", yl: "", axes: 0, lines: [[50, 0, 50, 21, 3]].concat([[47.1, 51.2], [48.4, 52.3], [49.6, 53.9], [46.2, 50.4], [48.9, 52.9], [49.6, 53.7], [47.5, 51.6], [44.6, 48.7], [48.0, 52.1], [49.2, 53.3], [46.8, 50.9], [48.6, 52.7], [47.9, 52.0], [49.9, 54.0], [46.5, 50.6], [48.1, 52.2], [47.3, 51.4], [49.4, 53.5], [48.8, 52.9], [47.7, 51.8]].map(([a, b], i) => [a, i + 1, b, i + 1, a <= 50 && b >= 50 ? 0 : 1])), txt: [[50.2, 20.6, "μ", 3, "start"]], cap: [R`$20$ cyfwng $95\%$ o $20$ sampl: mae $19$ yn cynnwys $\mu$ (glas); mae $1$ yn ei golli (coch).`, R`$20$ $95\%$ intervals from $20$ samples: $19$ contain $\mu$ (blue); $1$ misses it (red).`] }) }),
        EX(R`Mae $X \sim N(\mu, 25)$; mae sampl o $16$ yn rhoi $\bar{x} = 31.4$. Darganfyddwch gyfwng hyder $90\%$ ar gyfer $\mu$.`, R`$X \sim N(\mu, 25)$; a sample of $16$ gives $\bar{x} = 31.4$. Find a $90\%$ confidence interval for $\mu$.`,
          [R`$z = 1.645$; $\text{SE} = \tfrac{5}{4} = 1.25$`, R`$31.4 \pm 1.645 \times 1.25 = 31.4 \pm 2.056$`, R`$(29.34, 33.46)$`], [R`$z = 1.645$; $\text{SE} = \tfrac{5}{4} = 1.25$`, R`$31.4 \pm 1.645 \times 1.25 = 31.4 \pm 2.056$`, R`$(29.34, 33.46)$`]),
        MC(R`Sut mae cyfwng $99\%$ yn cymharu â chyfwng $95\%$ o'r un sampl?`, R`How does a $99\%$ interval compare with a $95\%$ interval from the same sample?`, [["Lletach", "Wider"], ["Culach", "Narrower"], ["Yr un lled", "The same width"]], [R`Mae angen mwy o hyder: $2.576 > 1.96$.`, R`More confidence is needed: $2.576 > 1.96$.`])),
      P("$\\sigma$ anhysbys", "Unknown $\\sigma$",
        T(R`- **Sampl mawr:** $\bar{x} \pm z\dfrac{s}{\sqrt{n}}$ (TTC; dim angen normal).
- **Sampl fach, poblogaeth normal:** $\bar{x} \pm t_{n-1}\dfrac{s}{\sqrt{n}}$, gyda'r gwerth $t$ o'r golofn sy'n gadael $\tfrac{1}{2}(100 - \text{hyder})\%$ ym mhob cynffon (e.e. $95\%$: colofn $0.025$).`, R`- **Large sample:** $\bar{x} \pm z\dfrac{s}{\sqrt{n}}$ (CLT; normality not needed).
- **Small sample, normal population:** $\bar{x} \pm t_{n-1}\dfrac{s}{\sqrt{n}}$, with the $t$ value from the column leaving $\tfrac{1}{2}(100 - \text{confidence})\%$ in each tail (e.g. $95\%$: the $0.025$ column).`),
        EX(R`Mae $7$ mesuriad o boblogaeth normal yn rhoi $\bar{x} = 18.3$, $s = 2.4$. Darganfyddwch gyfwng hyder $99\%$ ar gyfer $\mu$.`, R`$7$ measurements from a normal population give $\bar{x} = 18.3$, $s = 2.4$. Find a $99\%$ confidence interval for $\mu$.`,
          [R`$t_6(0.005) = 3.707$`, R`$18.3 \pm 3.707 \times \tfrac{2.4}{\sqrt{7}} = 18.3 \pm 3.363$`, R`$(14.94, 21.66)$`], [R`$t_6(0.005) = 3.707$`, R`$18.3 \pm 3.707 \times \tfrac{2.4}{\sqrt{7}} = 18.3 \pm 3.363$`, R`$(14.94, 21.66)$`]),
        MC(R`Mae cyfwng hyder $95\%$ ar gyfer $\mu$ yn $(4.1, 5.3)$. A fyddai prawf $5\%$ dwy-gynffon yn gwrthod $H_0: \mu = 5$?`, R`A $95\%$ confidence interval for $\mu$ is $(4.1, 5.3)$. Would a $5\%$ two-tailed test reject $H_0: \mu = 5$?`, [["Na fyddai: mae $5$ y tu mewn i'r cyfwng", "No: $5$ is inside the interval"], ["Byddai", "Yes"], ["Ni ellir dweud", "Can't tell"]], [R`Mae'r cyfwng yn cynnwys y gwerthoedd na fyddai'n cael eu gwrthod.`, R`The interval contains the values that wouldn't be rejected.`])),
      P("Gwahaniaethau a chyfrannau", "Differences and proportions",
        T(R`**Gwahaniaeth cymedrau** (samplau annibynnol):
$$(\bar{x} - \bar{y}) \pm z\sqrt{\frac{\sigma_X^2}{n_X} + \frac{\sigma_Y^2}{n_Y}}$$
Os nad yw'r cyfwng yn cynnwys $0$, mae'n awgrymu gwahaniaeth go iawn.

**Cyfran** (sampl mawr): mae $\hat{p} = \tfrac{x}{n}$ tua normal, gyda gwall safonol $\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$, felly $\hat{p} \pm z\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$.`, R`**Difference of means** (independent samples):
$$(\bar{x} - \bar{y}) \pm z\sqrt{\frac{\sigma_X^2}{n_X} + \frac{\sigma_Y^2}{n_Y}}$$
If the interval doesn't contain $0$, it suggests a real difference.

**Proportion** (large sample): $\hat{p} = \tfrac{x}{n}$ is approximately normal, with standard error $\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$, so $\hat{p} \pm z\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$.`),
        EX(R`Mewn sampl o $400$ o bleidleiswyr, mae $212$ yn cefnogi cynnig. Darganfyddwch gyfwng hyder $95\%$ ar gyfer y gyfran. A yw'n dangos bod mwyafrif yn ei gefnogi?`, R`In a sample of $400$ voters, $212$ support a proposal. Find a $95\%$ confidence interval for the proportion. Does it show that a majority support it?`,
          [R`$\hat{p} = 0.53$; $\text{SE} = \sqrt{\tfrac{0.53 \times 0.47}{400}} = 0.02495$`, R`$0.53 \pm 1.96 \times 0.02495 = 0.53 \pm 0.0489$: $(0.481, 0.579)$`, R`Mae'r cyfwng yn cynnwys $0.5$, felly ni allwn fod yn hyderus bod mwyafrif.`], [R`$\hat{p} = 0.53$; $\text{SE} = \sqrt{\tfrac{0.53 \times 0.47}{400}} = 0.02495$`, R`$0.53 \pm 1.96 \times 0.02495 = 0.53 \pm 0.0489$: $(0.481, 0.579)$`, R`The interval contains $0.5$, so we can't be confident of a majority.`]),
        MC(R`I haneru lled cyfwng hyder, beth sy'n digwydd i'r maint sampl?`, R`To halve the width of a confidence interval, what happens to the sample size?`, [["Pedair gwaith yn fwy", "Four times bigger"], ["Dwywaith yn fwy", "Twice as big"], ["Hanner", "Half"]], [R`Lled $\propto \tfrac{1}{\sqrt{n}}$.`, R`Width $\propto \tfrac{1}{\sqrt{n}}$.`]))
    ] }
  });
})();
