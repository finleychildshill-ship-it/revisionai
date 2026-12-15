// Maths A2 Unit 4 lessons (statistics + differential equations). Lesson format v2: parts → steps. Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const N = (m, s) => (x) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= CONDITIONAL PROBABILITY =======================
    condprob: { parts: [
      P("Beth yw tebygolrwydd amodol?", "What is conditional probability?",
        T(R`Weithiau rydyn ni'n gwybod bod rhywbeth **eisoes wedi digwydd**, ac mae hynny'n newid y tebygolrwydd. Mae $P(A \mid B)$ yn golygu "tebygolrwydd $A$, **o wybod** bod $B$ wedi digwydd".

Gan ein bod ni'n gwybod bod $B$ wedi digwydd, $B$ yw ein "byd" newydd. Rydyn ni'n edrych ar ba gyfran o $B$ sydd hefyd yn $A$:
$$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$$
Aildrefnu: $P(A \cap B) = P(B) \times P(A \mid B)$. Dyma beth rydych chi'n ei wneud ar ail gangen diagram canghennog.`, R`Sometimes we know that something has **already happened**, and that changes the probability. $P(A \mid B)$ means "the probability of $A$, **given** that $B$ has happened".

Since we know $B$ has happened, $B$ is our new "world". We look at what fraction of $B$ is also $A$:
$$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$$
Rearranging: $P(A \cap B) = P(B) \times P(A \mid B)$. This is what you do on the second branch of a tree diagram.`,
          { key: [["Tebygolrwydd amodol", "Conditional probability", "$P(A \\mid B)$: tebygolrwydd $A$ o wybod $B$", "$P(A \\mid B)$: probability of $A$ given $B$"], ["Annibynnol", "Independent", "$P(A \\mid B) = P(A)$", "$P(A \\mid B) = P(A)$"]] }),
        EX(R`Mewn dosbarth o $30$: mae $18$ yn astudio Ffiseg, $12$ yn astudio Cemeg, a $7$ yn astudio'r ddau. Dewisir disgybl sy'n astudio Cemeg. Beth yw'r tebygolrwydd ei fod hefyd yn astudio Ffiseg?`, R`In a class of $30$: $18$ study Physics, $12$ study Chemistry, and $7$ study both. A pupil who studies Chemistry is chosen. What is the probability they also study Physics?`,
          [R`$P(F \mid C) = \dfrac{P(F \cap C)}{P(C)} = \dfrac{7/30}{12/30}$`, R`$= \dfrac{7}{12}$ (y $7$ allan o'r $12$ Cemegwyr)`],
          [R`$P(P \mid C) = \dfrac{P(P \cap C)}{P(C)} = \dfrac{7/30}{12/30}$`, R`$= \dfrac{7}{12}$ (the $7$ out of the $12$ chemists)`]),
        MC(R`Mae $P(A \cap B) = 0.12$ a $P(B) = 0.4$. Beth yw $P(A \mid B)$?`, R`$P(A \cap B) = 0.12$ and $P(B) = 0.4$. What is $P(A \mid B)$?`,
          [[R`$0.3$`, R`$0.3$`], [R`$0.048$`, R`$0.048$`], [R`$0.52$`, R`$0.52$`]],
          [R`$\dfrac{0.12}{0.4} = 0.3$.`, R`$\dfrac{0.12}{0.4} = 0.3$.`])),
      P("Tablau dwyffordd, Venn a choed", "Two-way tables, Venn and trees",
        T(R`**Tabl dwyffordd:** i gael $P(A \mid B)$, edrychwch ar **res neu golofn $B$ yn unig**, a darllenwch y gyfran sydd yn $A$.

**Diagram Venn:** mae'r cylch $B$ yn dod yn ofod sampl newydd.

**Diagram canghennog:** mae'r ail set o ganghennau **eisoes** yn debygolrwyddau amodol. I fynd am yn ôl (e.e. "o wybod bod y prawf yn bositif, beth yw'r tebygolrwydd bod gan y person y clefyd?"), defnyddiwch y fformiwla:
$$P(\text{clefyd} \mid +) = \dfrac{P(\text{clefyd} \cap +)}{P(+)}$$
lle mae $P(+)$ yn cynnwys **pob** llwybr sy'n rhoi prawf positif.

**Annibyniaeth:** mae $A$ a $B$ yn annibynnol os $P(A \mid B) = P(A)$: nid yw gwybod $B$ yn newid dim.`, R`**Two-way table:** to get $P(A \mid B)$, look at **row or column $B$ only**, and read off the fraction that is in $A$.

**Venn diagram:** circle $B$ becomes the new sample space.

**Tree diagram:** the second set of branches are **already** conditional probabilities. To go backwards (e.g. "given the test is positive, what is the probability the person has the disease?"), use the formula:
$$P(\text{disease} \mid +) = \dfrac{P(\text{disease} \cap +)}{P(+)}$$
where $P(+)$ includes **every** path that gives a positive test.

**Independence:** $A$ and $B$ are independent if $P(A \mid B) = P(A)$: knowing $B$ changes nothing.`,
          { g: { x: [0, 12], y: [0, 8], axes: 0, fixed: 1, lines: [[0.5, 4, 4, 6, 9], [0.5, 4, 4, 2, 9], [5, 6, 8.5, 7.2, 9], [5, 6, 8.5, 4.8, 9], [5, 2, 8.5, 3.2, 9], [5, 2, 8.5, 0.8, 9]],
            txt: [[1.9, 5.5, "0.02", 1], [1.9, 2.5, "0.98", 0], [4.5, 6, ["C", "D"], 1], [4.5, 2, ["C'", "D'"], 0], [6.5, 7.1, "0.95", 1], [6.5, 4.9, "0.05", 3], [6.5, 3.1, "0.10", 1], [6.5, 0.9, "0.90", 3], [9, 7.2, "+  0.019", 1, "start"], [9, 4.8, "−", 3, "start"], [9, 3.2, "+  0.098", 1, "start"], [9, 0.8, "−", 3, "start"]],
            cap: [R`Prawf meddygol: mae gan $2\%$ y clefyd ($C$). Mae'r prawf yn bositif i $95\%$ o'r rhai sydd â'r clefyd, a $10\%$ o'r rhai heb.`, R`A medical test: $2\%$ have the disease ($D$). The test is positive for $95\%$ of those with it, and $10\%$ of those without.`] } }),
        EX(R`Defnyddiwch y goeden. O wybod bod y prawf yn bositif, beth yw'r tebygolrwydd bod gan y person y clefyd?`, R`Use the tree. Given that the test is positive, what is the probability the person has the disease?`,
          [R`$P(C \cap +) = 0.02 \times 0.95 = 0.019$`, R`$P(+) = 0.019 + 0.98 \times 0.10 = 0.019 + 0.098 = 0.117$`, R`$P(C \mid +) = \dfrac{0.019}{0.117} = 0.162$`, R`Dim ond $16\%$: mae'r rhan fwyaf o'r canlyniadau positif yn bositif ffug, gan fod y clefyd yn brin.`],
          [R`$P(D \cap +) = 0.02 \times 0.95 = 0.019$`, R`$P(+) = 0.019 + 0.98 \times 0.10 = 0.019 + 0.098 = 0.117$`, R`$P(D \mid +) = \dfrac{0.019}{0.117} = 0.162$`, R`Only $16\%$: most positive results are false positives, because the disease is rare.`]),
        MC(R`Mae $P(A) = 0.3$ a $P(A \mid B) = 0.3$. Beth mae hyn yn ei ddangos?`, R`$P(A) = 0.3$ and $P(A \mid B) = 0.3$. What does this show?`,
          [["Mae $A$ a $B$ yn annibynnol", "$A$ and $B$ are independent"], ["Mae $A$ a $B$ yn gydanghyfarwydd", "$A$ and $B$ are mutually exclusive"], ["Mae $P(B) = 0.3$", "$P(B) = 0.3$"]],
          [R`Nid yw gwybod $B$ yn newid tebygolrwydd $A$.`, R`Knowing $B$ doesn't change the probability of $A$.`]))
    ] },

    // ======================= NORMAL DISTRIBUTION =======================
    normal: { parts: [
      P("Data di-dor a'r gromlin normal", "Continuous data and the normal curve",
        T(R`Mae llawer o feintiau naturiol (taldra, màs, amseroedd, gwallau mesur) yn **ddi-dor** ac yn dilyn siâp **cloch**: mae'r rhan fwyaf o werthoedd yn agos at y cymedr, ac mae gwerthoedd eithafol yn brin. Dyma'r **dosraniad normal**:
$$X \sim N(\mu, \sigma^2)$$
lle $\mu$ yw'r cymedr a $\sigma^2$ yw'r **amrywiant** (sylwch: amrywiant, nid gwyriad safonol).

Nodweddion:
- cymesur o gwmpas $\mu$ (cymedr = canolrif = modd);
- mae'r **arwynebedd** o dan y gromlin yn rhoi tebygolrwydd, a'r cyfanswm yw $1$;
- mae $P(X = a) = 0$ ar gyfer gwerth unigol, felly nid yw $<$ neu $\le$ yn gwneud gwahaniaeth;
- mae tua $68\%$ o fewn $1\sigma$, $95\%$ o fewn $2\sigma$, a $99.7\%$ o fewn $3\sigma$;
- mae'r **pwyntiau ffurfdro** yn $\mu \pm \sigma$.`, R`Many natural quantities (heights, masses, times, measurement errors) are **continuous** and follow a **bell** shape: most values are close to the mean, and extreme values are rare. This is the **normal distribution**:
$$X \sim N(\mu, \sigma^2)$$
where $\mu$ is the mean and $\sigma^2$ is the **variance** (note: variance, not standard deviation).

Features:
- symmetrical about $\mu$ (mean = median = mode);
- the **area** under the curve gives probability, and the total is $1$;
- $P(X = a) = 0$ for a single value, so $<$ or $\le$ makes no difference;
- about $68\%$ is within $1\sigma$, $95\%$ within $2\sigma$, and $99.7\%$ within $3\sigma$;
- the **points of inflection** are at $\mu \pm \sigma$.`,
          { g: AX({ x: [20, 80], y: [0, 0.046], xt: 10, yt: 100, xl: "x", yl: "", fns: [{ f: N(50, 10), from: 20, to: 80 }], shade: [{ f: N(50, 10), from: 40, to: 60, c: 0 }, { f: N(50, 10), from: 30, to: 40, c: 2 }, { f: N(50, 10), from: 60, to: 70, c: 2 }], lines: [[50, 0, 50, N(50, 10)(50), 3, "dash"]], txt: [[50, 0.018, "68%", 9], [35, 0.004, "13.5%", 9], [65, 0.004, "13.5%", 9], [50, 0.043, "μ = 50", 3]], cap: [R`$N(50, 10^2)$: $68\%$ o fewn $\mu \pm \sigma$, $95\%$ o fewn $\mu \pm 2\sigma$.`, R`$N(50, 10^2)$: $68\%$ within $\mu \pm \sigma$, $95\%$ within $\mu \pm 2\sigma$.`] }) }),
        MC(R`Mae $X \sim N(100, 25)$. Beth yw'r gwyriad safonol?`, R`$X \sim N(100, 25)$. What is the standard deviation?`,
          [[R`$5$`, R`$5$`], [R`$25$`, R`$25$`], [R`$625$`, R`$625$`]],
          [R`$25$ yw'r amrywiant, felly $\sigma = \sqrt{25} = 5$.`, R`$25$ is the variance, so $\sigma = \sqrt{25} = 5$.`])),
      P("Cyfrifo tebygolrwyddau", "Calculating probabilities",
        T(R`**Y dosraniad normal safonol** $Z \sim N(0, 1)$. Gellir trawsnewid unrhyw ddosraniad normal i $Z$:
$$Z = \dfrac{X - \mu}{\sigma}$$
Mae $z$ yn dweud **sawl gwyriad safonol** mae gwerth o'r cymedr.

Mae'r cyfrifiannell yn cyfrifo $P(a < X < b)$ yn uniongyrchol ("Normal CD"): rhowch y terfan isaf, y terfan uchaf, $\sigma$ a $\mu$. Ar gyfer $P(X > a)$, defnyddiwch derfan uchaf mawr iawn (e.e. $10^{9}$).

**Braslun bob amser:** lluniadwch y gromlin, marciwch $\mu$, a lliwiwch yr arwynebedd. Mae'n eich helpu i weld a yw'r ateb yn rhesymol (e.e. a ddylai fod yn fwy neu'n llai na $0.5$).`, R`**The standard normal distribution** $Z \sim N(0, 1)$. Any normal distribution can be turned into $Z$:
$$Z = \dfrac{X - \mu}{\sigma}$$
$z$ tells you **how many standard deviations** a value is from the mean.

The calculator works out $P(a < X < b)$ directly ("Normal CD"): enter the lower limit, upper limit, $\sigma$ and $\mu$. For $P(X > a)$, use a very large upper limit (e.g. $10^{9}$).

**Always sketch:** draw the curve, mark $\mu$, and shade the area. It helps you see whether the answer is sensible (e.g. whether it should be more or less than $0.5$).`),
        EX(R`Mae masau afalau'n $X \sim N(150, 12^2)$ gram. Darganfyddwch $P(X > 170)$ a $P(140 < X < 165)$.`, R`Apple masses are $X \sim N(150, 12^2)$ grams. Find $P(X > 170)$ and $P(140 < X < 165)$.`,
          [R`$z = \dfrac{170 - 150}{12} = 1.667$`, R`$P(X > 170) = P(Z > 1.667) = 0.0478$`, R`$P(140 < X < 165) = P(-0.833 < Z < 1.25) = 0.6920$`],
          [R`$z = \dfrac{170 - 150}{12} = 1.667$`, R`$P(X > 170) = P(Z > 1.667) = 0.0478$`, R`$P(140 < X < 165) = P(-0.833 < Z < 1.25) = 0.6920$`]),
        MC(R`Mae $X \sim N(40, 9)$. Beth yw $P(X < 40)$?`, R`$X \sim N(40, 9)$. What is $P(X < 40)$?`,
          [[R`$0.5$`, R`$0.5$`], [R`$0$`, R`$0$`], [R`$0.68$`, R`$0.68$`]],
          [R`$40$ yw'r cymedr, ac mae'r gromlin yn gymesur.`, R`$40$ is the mean, and the curve is symmetrical.`])),
      P("Gweithio am yn ôl", "Working backwards",
        T(R`Weithiau rydych chi'n gwybod y **tebygolrwydd** ac eisiau'r gwerth, neu $\mu$ neu $\sigma$.

**Darganfod gwerth $x$:** defnyddiwch "Inverse Normal" ar y gyfrifiannell (mae'n rhoi'r gwerth gyda'r arwynebedd **i'r chwith** ohono).

**Darganfod $\mu$ neu $\sigma$ anhysbys:** darganfyddwch $z$ o'r tebygolrwydd (Inverse Normal gyda $N(0, 1)$), yna datryswch:
$$z = \dfrac{x - \mu}{\sigma}$$
Os yw $\mu$ **a** $\sigma$ yn anhysbys, bydd gennych ddau hafaliad cydamserol.`, R`Sometimes you know the **probability** and want the value, or $\mu$ or $\sigma$.

**Finding an $x$-value:** use "Inverse Normal" on the calculator (it gives the value with the area **to its left**).

**Finding an unknown $\mu$ or $\sigma$:** find $z$ from the probability (Inverse Normal with $N(0, 1)$), then solve:
$$z = \dfrac{x - \mu}{\sigma}$$
If $\mu$ **and** $\sigma$ are both unknown, you will have two simultaneous equations.`,
          { g: AX({ x: [-3.5, 3.5], y: [0, 0.46], xt: 1, yt: 100, xl: "z", yl: "", fns: [{ f: N(0, 1), from: -3.5, to: 3.5 }], shade: [{ f: N(0, 1), from: 1.2816, to: 3.5, c: 1 }], lines: [[1.2816, 0, 1.2816, N(0, 1)(1.2816), 1]], txt: [[2.1, 0.035, "0.1", 9], [1.3, 0.22, "z = 1.2816", 1, "start"]], cap: [R`$10\%$ uchaf: $z = 1.2816$.`, R`Top $10\%$: $z = 1.2816$.`] }) }),
        EX(R`Mae $X \sim N(\mu, \sigma^2)$, gyda $P(X > 80) = 0.1$ a $P(X < 50) = 0.2$. Darganfyddwch $\mu$ a $\sigma$.`, R`$X \sim N(\mu, \sigma^2)$, with $P(X > 80) = 0.1$ and $P(X < 50) = 0.2$. Find $\mu$ and $\sigma$.`,
          [R`$\dfrac{80 - \mu}{\sigma} = 1.2816$ ac $\dfrac{50 - \mu}{\sigma} = -0.8416$`, R`$80 - \mu = 1.2816\sigma$ a $50 - \mu = -0.8416\sigma$`, R`Tynnu: $30 = 2.1232\sigma \Rightarrow \sigma = 14.13$`, R`$\mu = 80 - 1.2816(14.13) = 61.89$`],
          [R`$\dfrac{80 - \mu}{\sigma} = 1.2816$ and $\dfrac{50 - \mu}{\sigma} = -0.8416$`, R`$80 - \mu = 1.2816\sigma$ and $50 - \mu = -0.8416\sigma$`, R`Subtract: $30 = 2.1232\sigma \Rightarrow \sigma = 14.13$`, R`$\mu = 80 - 1.2816(14.13) = 61.89$`]),
        MC(R`Os yw $P(Z > z) = 0.05$, beth yw $z$?`, R`If $P(Z > z) = 0.05$, what is $z$?`,
          [[R`$1.645$`, R`$1.645$`], [R`$-1.645$`, R`$-1.645$`], [R`$1.96$`, R`$1.96$`]],
          [R`Mae $95\%$ i'r chwith. ($1.96$ yw ar gyfer $2.5\%$.)`, R`$95\%$ is to the left. ($1.96$ is for $2.5\%$.)`]))
    ] },

    // ======================= STATISTICAL MODELS =======================
    models: { parts: [
      P("Dewis model", "Choosing a model",
        T(R`Model ystadegol yw dosraniad sy'n **disgrifio** sefyllfa go iawn. Dewiswch drwy ofyn: beth sy'n cael ei gyfrif neu ei fesur?

| Sefyllfa | Model |
|---|---|
| Nifer y llwyddiannau mewn $n$ treial annibynnol, $p$ cyson | Binomaidd $B(n, p)$ |
| Nifer y digwyddiadau ar hap mewn cyfwng, cyfradd gyson | Poisson $\text{Po}(\lambda)$ |
| Canlyniadau sydd yr un mor debygol | Unffurf arwahanol |
| Mesuriad di-dor, siâp cloch, cymesur | Normal $N(\mu, \sigma^2)$ |

**Gwiriwch y data:** ar gyfer Poisson, cymedr $\approx$ amrywiant. Ar gyfer normal, mae tua $95\%$ o fewn $\mu \pm 2\sigma$, ac mae'r histogram yn gymesur.`, R`A statistical model is a distribution that **describes** a real situation. Choose by asking: what is being counted or measured?

| Situation | Model |
|---|---|
| Number of successes in $n$ independent trials, constant $p$ | Binomial $B(n, p)$ |
| Number of random events in an interval, constant rate | Poisson $\text{Po}(\lambda)$ |
| Equally likely outcomes | Discrete uniform |
| A continuous measurement, bell-shaped, symmetrical | Normal $N(\mu, \sigma^2)$ |

**Check the data:** for Poisson, mean $\approx$ variance. For normal, about $95\%$ is within $\mu \pm 2\sigma$, and the histogram is symmetrical.`),
        MC(R`Mae cyfrif nifer y ceir sy'n cyrraedd gorsaf betrol bob $10$ munud yn rhoi cymedr $4.1$ ac amrywiant $4.3$. Pa fodel sy'n addas?`, R`Counting the number of cars arriving at a petrol station each $10$ minutes gives mean $4.1$ and variance $4.3$. Which model is suitable?`,
          [["Poisson", "Poisson"], ["Normal", "Normal"], ["Binomaidd", "Binomial"]],
          [R`Cyfrif mewn cyfwng, a chymedr $\approx$ amrywiant.`, R`Counting in an interval, and mean $\approx$ variance.`])),
      P("Brasamcanu'r binomaidd â'r normal", "Approximating the binomial with the normal",
        T(R`Pan mae $n$ yn **fawr** a $p$ yn **agos at $0.5$** (rheol: $np > 5$ ac $n(1 - p) > 5$), mae siâp $B(n, p)$ yn agos at gloch normal. Defnyddiwch:
$$X \sim B(n, p) \approx Y \sim N(np, \; np(1 - p))$$

**Cywiriad di-dor:** mae $X$ yn arwahanol ond mae $Y$ yn ddi-dor. Mae pob gwerth cyfanrif $r$ yn cael ei gynrychioli gan y cyfwng $r - 0.5$ i $r + 0.5$:
- $P(X \le 20) \approx P(Y < 20.5)$
- $P(X < 20) = P(X \le 19) \approx P(Y < 19.5)$
- $P(X \ge 20) \approx P(Y > 19.5)$`, R`When $n$ is **large** and $p$ is **close to $0.5$** (rule: $np > 5$ and $n(1 - p) > 5$), the shape of $B(n, p)$ is close to a normal bell. Use:
$$X \sim B(n, p) \approx Y \sim N(np, \; np(1 - p))$$

**Continuity correction:** $X$ is discrete but $Y$ is continuous. Each whole-number value $r$ is represented by the interval $r - 0.5$ to $r + 0.5$:
- $P(X \le 20) \approx P(Y < 20.5)$
- $P(X < 20) = P(X \le 19) \approx P(Y < 19.5)$
- $P(X \ge 20) \approx P(Y > 19.5)$`,
          { g: AX({ x: [10, 40], y: [0, 0.122], xt: 5, yt: 100, xl: "x", yl: "", bars: [...Array(31)].map((_, i) => { const r = i + 10; let c = 1; for (let k = 0; k < r; k++) c = c * (60 - k) / (k + 1); return [r - 0.5, r + 0.5, c * 0.4 ** r * 0.6 ** (60 - r), r <= 20 ? 1 : 0]; }), fns: [{ f: N(24, Math.sqrt(14.4)), from: 10, to: 40, c: 9 }], cap: [R`$B(60, 0.4)$ a'r normal $N(24, 14.4)$: mae'r barrau coch ($X \le 20$) yn gorffen yn $20.5$.`, R`$B(60, 0.4)$ and the normal $N(24, 14.4)$: the red bars ($X \le 20$) end at $20.5$.`] }) }),
        EX(R`Mae $X \sim B(60, 0.4)$. Defnyddiwch frasamcan normal i ddarganfod $P(X \le 20)$.`, R`$X \sim B(60, 0.4)$. Use a normal approximation to find $P(X \le 20)$.`,
          [R`$np = 24$, $np(1 - p) = 14.4$: $Y \sim N(24, 14.4)$`, R`$P(X \le 20) \approx P(Y < 20.5)$`, R`$z = \dfrac{20.5 - 24}{\sqrt{14.4}} = -0.922$`, R`$P = 0.1782$ (gwerth binomaidd union: $0.1786$)`],
          [R`$np = 24$, $np(1 - p) = 14.4$: $Y \sim N(24, 14.4)$`, R`$P(X \le 20) \approx P(Y < 20.5)$`, R`$z = \dfrac{20.5 - 24}{\sqrt{14.4}} = -0.922$`, R`$P = 0.1782$ (exact binomial value: $0.1786$)`]),
        MC(R`Gyda chywiriad di-dor, beth yw $P(X > 30)$?`, R`With a continuity correction, what is $P(X > 30)$?`,
          [[R`$P(Y > 30.5)$`, R`$P(Y > 30.5)$`], [R`$P(Y > 29.5)$`, R`$P(Y > 29.5)$`], [R`$P(Y > 30)$`, R`$P(Y > 30)$`]],
          [R`"Mwy na $30$" yw $31, 32, \ldots$, sy'n dechrau yn $30.5$.`, R`"More than $30$" is $31, 32, \ldots$, which starts at $30.5$.`]))
    ] },

    // ======================= HYPOTHESIS TEST FOR NORMAL MEAN =======================
    normalmean: { parts: [
      P("Dosraniad cymedr y sampl", "The distribution of the sample mean",
        T(R`Cymerwch sampl o $n$ gwerth o $X \sim N(\mu, \sigma^2)$, a chyfrifwch y cymedr $\bar{X}$. Bydd samplau gwahanol yn rhoi cymedrau gwahanol, felly mae $\bar{X}$ ei hun yn newidyn hap:
$$\bar{X} \sim N\left(\mu, \dfrac{\sigma^2}{n}\right)$$
Mae cymedr y sampl yn llai gwasgaredig na gwerthoedd unigol (mae gwerthoedd uchel ac isel yn canslo ei gilydd). Po fwyaf yw $n$, y culaf yw'r dosraniad.

Y **gwall safonol** yw $\dfrac{\sigma}{\sqrt{n}}$.`, R`Take a sample of $n$ values from $X \sim N(\mu, \sigma^2)$, and work out the mean $\bar{X}$. Different samples give different means, so $\bar{X}$ is itself a random variable:
$$\bar{X} \sim N\left(\mu, \dfrac{\sigma^2}{n}\right)$$
The sample mean is less spread out than single values (high and low values cancel each other out). The bigger $n$, the narrower the distribution.

The **standard error** is $\dfrac{\sigma}{\sqrt{n}}$.`,
          { g: AX({ x: [470, 530], y: [0, 0.225], xt: 10, yt: 100, xl: "x", yl: "", fns: [{ f: N(500, 8), from: 470, to: 530, c: 3 }, { f: N(500, 8 / Math.sqrt(16)), from: 488, to: 512, c: 0 }], txt: [[515, 0.03, "X: σ = 8", 3, "start"], [503.5, 0.15, "X̄ (n = 16): σ = 2", 0, "start"]], cap: [R`Gwerthoedd unigol $N(500, 8^2)$ a chymedr sampl o $16$: $N(500, 2^2)$.`, R`Single values $N(500, 8^2)$ and the mean of a sample of $16$: $N(500, 2^2)$.`] }) }),
        MC(R`Mae $X \sim N(30, 36)$ ac $n = 9$. Beth yw dosraniad $\bar{X}$?`, R`$X \sim N(30, 36)$ and $n = 9$. What is the distribution of $\bar{X}$?`,
          [[R`$N(30, 4)$`, R`$N(30, 4)$`], [R`$N(30, 36)$`, R`$N(30, 36)$`], [R`$N(30, 2)$`, R`$N(30, 2)$`]],
          [R`$\dfrac{36}{9} = 4$.`, R`$\dfrac{36}{9} = 4$.`])),
      P("Y prawf", "The test",
        T(R`I brofi a yw cymedr poblogaeth wedi newid (gyda $\sigma$ yn hysbys):
1. $H_0: \mu = \mu_0$; $H_1: \mu > \mu_0$, $\mu < \mu_0$ neu $\mu \ne \mu_0$.
2. O dan $H_0$: $\bar{X} \sim N\left(\mu_0, \dfrac{\sigma^2}{n}\right)$.
3. **Ystadegyn prawf:** $z = \dfrac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}$.
4. Cymharwch â'r **gwerth critigol** (e.e. $1.645$ ar gyfer $5\%$ un gynffon; $\pm 1.96$ ar gyfer $5\%$ dwy gynffon), neu cyfrifwch y gwerth-$p$.
5. Casgliad **mewn cyd-destun**.`, R`To test whether a population mean has changed (with $\sigma$ known):
1. $H_0: \mu = \mu_0$; $H_1: \mu > \mu_0$, $\mu < \mu_0$ or $\mu \ne \mu_0$.
2. Under $H_0$: $\bar{X} \sim N\left(\mu_0, \dfrac{\sigma^2}{n}\right)$.
3. **Test statistic:** $z = \dfrac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}$.
4. Compare with the **critical value** (e.g. $1.645$ for $5\%$ one-tailed; $\pm 1.96$ for $5\%$ two-tailed), or work out the $p$-value.
5. Conclusion **in context**.`),
        EX(R`Mae peiriant yn llenwi bagiau â $500$ g ar gyfartaledd, $\sigma = 8$ g. Mae sampl o $16$ bag yn rhoi $\bar{x} = 496$ g. Profwch ar lefel $5\%$ a yw'r cymedr wedi gostwng.`, R`A machine fills bags with $500$ g on average, $\sigma = 8$ g. A sample of $16$ bags gives $\bar{x} = 496$ g. Test at the $5\%$ level whether the mean has fallen.`,
          [R`$H_0: \mu = 500$, $H_1: \mu < 500$`, R`$\bar{X} \sim N(500, 2^2)$ o dan $H_0$`, R`$z = \dfrac{496 - 500}{2} = -2$; gwerth-$p$ $= P(Z < -2) = 0.0228$`, R`$0.0228 < 0.05$: gwrthod $H_0$. Mae tystiolaeth bod cymedr y màs wedi gostwng.`],
          [R`$H_0: \mu = 500$, $H_1: \mu < 500$`, R`$\bar{X} \sim N(500, 2^2)$ under $H_0$`, R`$z = \dfrac{496 - 500}{2} = -2$; $p$-value $= P(Z < -2) = 0.0228$`, R`$0.0228 < 0.05$: reject $H_0$. There is evidence that the mean mass has fallen.`]),
        MC(R`Mewn prawf dwy gynffon ar lefel $5\%$, mae $z = 1.8$. Beth yw'r casgliad?`, R`In a two-tailed test at the $5\%$ level, $z = 1.8$. What is the conclusion?`,
          [["Peidio â gwrthod $H_0$", "Do not reject $H_0$"], ["Gwrthod $H_0$", "Reject $H_0$"], ["Mae $\\mu$ wedi cynyddu", "$\\mu$ has increased"]],
          [R`Mae angen $|z| > 1.96$ ar gyfer prawf dwy gynffon $5\%$.`, R`You need $|z| > 1.96$ for a two-tailed $5\%$ test.`]))
    ] },

    // ======================= CORRELATION TEST =======================
    corrtest: { parts: [
      P("Profi cydberthyniad", "Testing correlation",
        T(R`Mae'r PMCC $r$ o **sampl**. Hyd yn oed os nad oes cydberthyniad yn y **boblogaeth** gyfan, gallai sampl bach roi $r$ eithaf mawr drwy lwc. I brofi, rydyn ni'n defnyddio $\rho$ (rho) ar gyfer cyfernod y boblogaeth:
- $H_0: \rho = 0$ (dim cydberthyniad yn y boblogaeth)
- $H_1: \rho > 0$, $\rho < 0$ (un gynffon) neu $\rho \ne 0$ (dwy gynffon)

Edrychwch ar y **gwerth critigol** yn y tablau ar gyfer maint y sampl $n$ a'r lefel arwyddocâd. Os yw $|r|$ yn **fwy** na'r gwerth critigol (i'r cyfeiriad cywir), gwrthodwch $H_0$.

Neu, os rhoddir y gwerth-$p$, cymharwch ef â lefel yr arwyddocâd fel arfer.`, R`The PMCC $r$ comes from a **sample**. Even if there is no correlation in the whole **population**, a small sample could give a fairly large $r$ by luck. To test, we use $\rho$ (rho) for the population coefficient:
- $H_0: \rho = 0$ (no correlation in the population)
- $H_1: \rho > 0$, $\rho < 0$ (one-tailed) or $\rho \ne 0$ (two-tailed)

Look up the **critical value** in the tables for the sample size $n$ and the significance level. If $|r|$ is **bigger** than the critical value (in the right direction), reject $H_0$.

Or, if the $p$-value is given, compare it with the significance level as usual.`,
          { key: [["$\\rho$", "$\\rho$", "PMCC y boblogaeth", "The population PMCC"], ["Gwerth critigol", "Critical value", "Y gwerth $|r|$ lleiaf sy'n arwyddocaol", "The smallest significant $|r|$"]] }),
        EX(R`Mae sampl o $12$ yn rhoi $r = 0.62$. Ar lefel $5\%$ (un gynffon), y gwerth critigol yw $0.4973$. A oes tystiolaeth o gydberthyniad positif?`, R`A sample of $12$ gives $r = 0.62$. At the $5\%$ level (one-tailed), the critical value is $0.4973$. Is there evidence of positive correlation?`,
          [R`$H_0: \rho = 0$, $H_1: \rho > 0$`, R`$0.62 > 0.4973$: gwrthod $H_0$`, R`Mae tystiolaeth ar lefel $5\%$ o gydberthyniad positif yn y boblogaeth.`],
          [R`$H_0: \rho = 0$, $H_1: \rho > 0$`, R`$0.62 > 0.4973$: reject $H_0$`, R`There is evidence at the $5\%$ level of positive correlation in the population.`]),
        MC(R`Pam mae'r gwerth critigol yn mynd yn **llai** wrth i $n$ gynyddu?`, R`Why does the critical value get **smaller** as $n$ increases?`,
          [["Mae sampl mawr yn llai tebygol o roi $r$ mawr drwy lwc", "A large sample is less likely to give a large $r$ by luck"], ["Mae $r$ bob amser yn llai", "$r$ is always smaller"], ["Mae'r lefel arwyddocâd yn newid", "The significance level changes"]],
          [R`Gyda mwy o ddata, mae cydberthyniad gwan hyd yn oed yn annhebygol o fod yn ddamwain.`, R`With more data, even a weak correlation is unlikely to be a fluke.`]))
    ] },

    // ======================= TRIG IN CONTEXT =======================
    trigcontext: { parts: [
      P("Modelu gyda ffwythiannau trig", "Modelling with trig functions",
        T(R`Mae llawer o bethau go iawn yn **ailadrodd mewn cylchoedd**: uchder y llanw, tymheredd dros flwyddyn, uchder sedd ar olwyn fawr. Model cyffredin:
$$y = a + b\sin(ct + d) \quad\text{neu}\quad y = a + R\cos(ct - \alpha)$$
- $a$: y **lefel ganol** (cymedr y mwyaf a'r lleiaf);
- $b$ neu $R$: yr **osgled** (hanner y gwahaniaeth rhwng y mwyaf a'r lleiaf);
- **cyfnod** $= \dfrac{360°}{c}$ (neu $\dfrac{2\pi}{c}$ mewn radianau).

Mae'r **mwyaf** yn $a + R$ ac mae'r **lleiaf** yn $a - R$, pan mae'r rhan trig yn $\pm 1$.`, R`Many real things **repeat in cycles**: tide height, temperature over a year, the height of a seat on a big wheel. A common model:
$$y = a + b\sin(ct + d) \quad\text{or}\quad y = a + R\cos(ct - \alpha)$$
- $a$: the **middle level** (the mean of the maximum and minimum);
- $b$ or $R$: the **amplitude** (half the difference between maximum and minimum);
- **period** $= \dfrac{360°}{c}$ (or $\dfrac{2\pi}{c}$ in radians).

The **maximum** is $a + R$ and the **minimum** is $a - R$, when the trig part is $\pm 1$.`,
          { g: AX({ x: [0, 24.5], y: [0, 8], xt: 2, yt: 1, xl: ["t / awr", "t / hours"], yl: ["dyfnder / m", "depth / m"], fns: [{ f: (t) => 4 + 2.5 * Math.cos(30 * (t - 3) * Math.PI / 180), to: 24, c: 0 }, { f: () => 4, to: 24, c: 3, dash: 1 }, { f: () => 5, to: 24, c: 1, dash: 1 }], pts: [[3, 6.5, ["llanw uchel", "high tide"], 0]], txt: [[23.8, 5.35, "5 m", 1, "end"]], cap: [R`$D = 4 + 2.5\cos(30t - 90)°$: lefel ganol $4$ m, osgled $2.5$ m, cyfnod $12$ awr.`, R`$D = 4 + 2.5\cos(30t - 90)°$: middle level $4$ m, amplitude $2.5$ m, period $12$ hours.`] }) }),
        EX(R`Mae dyfnder dŵr mewn harbwr yn $D = 4 + 2.5\cos(30t - 90)°$ metr, $t$ awr ar ôl hanner nos. Darganfyddwch y dyfnder mwyaf a phryd mae'n digwydd gyntaf, a'r amser cyntaf mae'r dyfnder yn $5$ m.`, R`The depth of water in a harbour is $D = 4 + 2.5\cos(30t - 90)°$ metres, $t$ hours after midnight. Find the greatest depth and when it first occurs, and the first time the depth is $5$ m.`,
          [R`Mwyaf $= 4 + 2.5 = 6.5$ m, pan $30t - 90 = 0 \Rightarrow t = 3$ (3 a.m.)`, R`$4 + 2.5\cos(30t - 90) = 5 \Rightarrow \cos(30t - 90) = 0.4$`, R`$30t - 90 = -66.42 \Rightarrow t = 0.786$ awr`, R`Tua $00{:}47$`],
          [R`Greatest $= 4 + 2.5 = 6.5$ m, when $30t - 90 = 0 \Rightarrow t = 3$ (3 a.m.)`, R`$4 + 2.5\cos(30t - 90) = 5 \Rightarrow \cos(30t - 90) = 0.4$`, R`$30t - 90 = -66.42 \Rightarrow t = 0.786$ hours`, R`About $00{:}47$`]),
        MC(R`Beth yw cyfnod $y = 3\sin(15t)°$?`, R`What is the period of $y = 3\sin(15t)°$?`,
          [[R`$24$`, R`$24$`], [R`$15$`, R`$15$`], [R`$3$`, R`$3$`]],
          [R`$\dfrac{360}{15} = 24$.`, R`$\dfrac{360}{15} = 24$.`])),
      P("Defnyddio $R\\cos(\\theta - \\alpha)$ mewn cyd-destun", "Using $R\\cos(\\theta - \\alpha)$ in context",
        T(R`Os yw model wedi'i roi fel $a\cos\theta + b\sin\theta$ (e.e. $T = 12 + 3\cos t + 4\sin t$), trowch ef yn $R\cos(t - \alpha)$ yn gyntaf (fel yn Uned 3). Yna:
- mwyaf $= 12 + R$, pan $t - \alpha = 0$;
- lleiaf $= 12 - R$, pan $t - \alpha = 180°$;
- i ddatrys "pryd mae $T = k$?", rhannwch â $R$ a defnyddiwch $\cos^{-1}$.

**Beirniadu'r model:** a yw'n rhesymol am bob $t$? (E.e. nid yw llanw'n hollol reolaidd; mae'r tywydd yn effeithio ar dymheredd.)`, R`If a model is given as $a\cos\theta + b\sin\theta$ (e.g. $T = 12 + 3\cos t + 4\sin t$), turn it into $R\cos(t - \alpha)$ first (as in Unit 3). Then:
- maximum $= 12 + R$, when $t - \alpha = 0$;
- minimum $= 12 - R$, when $t - \alpha = 180°$;
- to solve "when is $T = k$?", divide by $R$ and use $\cos^{-1}$.

**Criticising the model:** is it sensible for every $t$? (E.g. tides aren't perfectly regular; weather affects temperatures.)`),
        MC(R`Mae $T = 12 + 3\cos t + 4\sin t$. Beth yw gwerth lleiaf $T$?`, R`$T = 12 + 3\cos t + 4\sin t$. What is the minimum value of $T$?`,
          [[R`$7$`, R`$7$`], [R`$5$`, R`$5$`], [R`$9$`, R`$9$`]],
          [R`$R = 5$, felly lleiaf $12 - 5 = 7$.`, R`$R = 5$, so minimum $12 - 5 = 7$.`]))
    ] },

    // ======================= FORMING DIFFERENTIAL EQUATIONS =======================
    formde: { parts: [
      P("O eiriau i hafaliadau", "From words to equations",
        T(R`Mae **hafaliad differol** yn cynnwys deilliad, e.e. $\dfrac{dN}{dt}$. Mae'n disgrifio **sut mae rhywbeth yn newid**. Mae "cyfradd newid" bob amser yn golygu **deilliad mewn perthynas ag amser**.

**Geiriau allweddol:**
- "**mewn cyfrannedd â**" $x$: $= kx$, lle $k$ yw cysonyn;
- "**mewn cyfrannedd gwrthdro â**" $x$: $= \dfrac{k}{x}$;
- "**yn lleihau**": rhowch arwydd negatif, e.e. $\dfrac{dm}{dt} = -km$ (gyda $k > 0$).

Enghreifftiau:
- Mae poblogaeth yn tyfu ar gyfradd mewn cyfrannedd â'i maint: $\dfrac{dP}{dt} = kP$.
- Mae te'n oeri ar gyfradd mewn cyfrannedd â'r gwahaniaeth rhwng ei dymheredd a'r ystafell ($20°$): $\dfrac{d\theta}{dt} = -k(\theta - 20)$.`, R`A **differential equation** contains a derivative, e.g. $\dfrac{dN}{dt}$. It describes **how something changes**. "Rate of change" always means **the derivative with respect to time**.

**Key words:**
- "**proportional to**" $x$: $= kx$, where $k$ is a constant;
- "**inversely proportional to**" $x$: $= \dfrac{k}{x}$;
- "**decreasing**": put in a negative sign, e.g. $\dfrac{dm}{dt} = -km$ (with $k > 0$).

Examples:
- A population grows at a rate proportional to its size: $\dfrac{dP}{dt} = kP$.
- Tea cools at a rate proportional to the difference between its temperature and the room ($20°$): $\dfrac{d\theta}{dt} = -k(\theta - 20)$.`,
          { key: [["Hafaliad differol", "Differential equation", "Hafaliad sy'n cynnwys deilliad", "An equation containing a derivative"], ["Mewn cyfrannedd â", "Proportional to", "$= k \\times$", "$= k \\times$"], ["Cyfradd newid", "Rate of change", "Deilliad mewn perthynas ag amser", "Derivative with respect to time"]] }),
        EX(R`Mae cyfaint $V$ balŵn sfferig yn cynyddu ar gyfradd gyson o $20$ cm$^3$ s$^{-1}$. Darganfyddwch $\dfrac{dr}{dt}$ yn nhermau $r$.`, R`The volume $V$ of a spherical balloon increases at a constant rate of $20$ cm$^3$ s$^{-1}$. Find $\dfrac{dr}{dt}$ in terms of $r$.`,
          [R`$\dfrac{dV}{dt} = 20$ a $V = \tfrac{4}{3}\pi r^3 \Rightarrow \dfrac{dV}{dr} = 4\pi r^2$`, R`$\dfrac{dr}{dt} = \dfrac{dV}{dt} \div \dfrac{dV}{dr} = \dfrac{20}{4\pi r^2}$`, R`$= \dfrac{5}{\pi r^2}$`],
          [R`$\dfrac{dV}{dt} = 20$ and $V = \tfrac{4}{3}\pi r^3 \Rightarrow \dfrac{dV}{dr} = 4\pi r^2$`, R`$\dfrac{dr}{dt} = \dfrac{dV}{dt} \div \dfrac{dV}{dr} = \dfrac{20}{4\pi r^2}$`, R`$= \dfrac{5}{\pi r^2}$`]),
        MC(R`"Mae màs $m$ yn lleihau ar gyfradd mewn cyfrannedd â gwreiddyn sgwâr ei fàs." Beth yw'r hafaliad?`, R`"A mass $m$ decreases at a rate proportional to the square root of its mass." What is the equation?`,
          [[R`$\dfrac{dm}{dt} = -k\sqrt{m}$`, R`$\dfrac{dm}{dt} = -k\sqrt{m}$`], [R`$\dfrac{dm}{dt} = k\sqrt{m}$`, R`$\dfrac{dm}{dt} = k\sqrt{m}$`], [R`$m = -k\sqrt{t}$`, R`$m = -k\sqrt{t}$`]],
          [R`"Lleihau": arwydd negatif; "cyfrannedd": $k \times$.`, R`"Decreases": negative sign; "proportional": $k \times$.`]))
    ] },

    // ======================= SOLVING DIFFERENTIAL EQUATIONS =======================
    diffeq: { parts: [
      P("Gwahanu newidynnau", "Separating the variables",
        T(R`I ddatrys hafaliad fel $\dfrac{dy}{dx} = f(x)g(y)$, **gwahanwch** y newidynnau: popeth gydag $y$ ar un ochr (gyda $dy$), popeth gydag $x$ ar yr ochr arall (gyda $dx$):
$$\int \dfrac{1}{g(y)}\,dy = \int f(x)\,dx$$
Integrwch y ddwy ochr ac ychwanegwch **un** cysonyn $c$ (ar un ochr yn unig).

- **Datrysiad cyffredinol:** gyda $c$ yn dal ynddo.
- **Datrysiad penodol:** defnyddiwch yr **amod cychwynnol** (e.e. $y = 2$ pan $x = 0$) i ddarganfod $c$.`, R`To solve an equation like $\dfrac{dy}{dx} = f(x)g(y)$, **separate** the variables: everything with $y$ on one side (with $dy$), everything with $x$ on the other (with $dx$):
$$\int \dfrac{1}{g(y)}\,dy = \int f(x)\,dx$$
Integrate both sides and add **one** constant $c$ (on one side only).

- **General solution:** with $c$ still in it.
- **Particular solution:** use the **initial condition** (e.g. $y = 2$ when $x = 0$) to find $c$.`),
        EX(R`Datryswch $\dfrac{dy}{dx} = 2xy$, o wybod bod $y = 3$ pan $x = 0$.`, R`Solve $\dfrac{dy}{dx} = 2xy$, given that $y = 3$ when $x = 0$.`,
          [R`$\displaystyle\int \dfrac{1}{y}\,dy = \int 2x\,dx$`, R`$\ln|y| = x^2 + c$`, R`$y = Ae^{x^2}$ (lle $A = e^c$)`, R`$x = 0$, $y = 3$: $A = 3$, felly $y = 3e^{x^2}$`],
          [R`$\displaystyle\int \dfrac{1}{y}\,dy = \int 2x\,dx$`, R`$\ln|y| = x^2 + c$`, R`$y = Ae^{x^2}$ (where $A = e^c$)`, R`$x = 0$, $y = 3$: $A = 3$, so $y = 3e^{x^2}$`]),
        MC(R`Sut ydych chi'n gwahanu $\dfrac{dy}{dx} = \dfrac{x}{y^2}$?`, R`How do you separate $\dfrac{dy}{dx} = \dfrac{x}{y^2}$?`,
          [[R`$\int y^2\,dy = \int x\,dx$`, R`$\int y^2\,dy = \int x\,dx$`], [R`$\int \dfrac{1}{y^2}\,dy = \int x\,dx$`, R`$\int \dfrac{1}{y^2}\,dy = \int x\,dx$`], [R`$\int dy = \int \dfrac{x}{y^2}\,dx$`, R`$\int dy = \int \dfrac{x}{y^2}\,dx$`]],
          [R`Lluoswch y ddwy ochr ag $y^2$.`, R`Multiply both sides by $y^2$.`])),
      P("Twf a dirywiad esbonyddol", "Exponential growth and decay",
        T(R`Mae $\dfrac{dN}{dt} = kN$ yn rhoi $\ln N = kt + c$, felly:
$$N = N_0e^{kt}$$
lle $N_0$ yw'r gwerth pan $t = 0$.
- $k > 0$: **twf** esbonyddol (poblogaethau, buddsoddiadau);
- $k < 0$: **dirywiad** esbonyddol (ymbelydredd, oeri, cyffuriau yn y corff).

I ddarganfod $k$, defnyddiwch ail ddarn o wybodaeth (e.e. "mae'r boblogaeth yn dyblu mewn $5$ mlynedd") a **logarithmau**.

**Model oeri Newton:** mae $\dfrac{d\theta}{dt} = -k(\theta - \theta_0)$ yn rhoi $\theta = \theta_0 + Ae^{-kt}$: mae'r tymheredd yn agosáu at dymheredd yr ystafell $\theta_0$.`, R`$\dfrac{dN}{dt} = kN$ gives $\ln N = kt + c$, so:
$$N = N_0e^{kt}$$
where $N_0$ is the value when $t = 0$.
- $k > 0$: exponential **growth** (populations, investments);
- $k < 0$: exponential **decay** (radioactivity, cooling, drugs in the body).

To find $k$, use a second piece of information (e.g. "the population doubles in $5$ years") and **logarithms**.

**Newton's cooling model:** $\dfrac{d\theta}{dt} = -k(\theta - \theta_0)$ gives $\theta = \theta_0 + Ae^{-kt}$: the temperature approaches the room temperature $\theta_0$.`,
          { g: AX({ x: [0, 62], y: [0, 95], xt: 10, yt: 10, xl: ["t / munud", "t / min"], yl: "θ / °C", fns: [{ f: (t) => 20 + 70 * Math.exp(-Math.log(7 / 4) / 10 * t), to: 60, c: 0 }, { f: () => 20, to: 62, c: 3, dash: 1 }], pts: [[0, 90, "90°C", 0], [10, 60, "60°C", 1]], txt: [[61, 24, ["ystafell 20°C", "room 20°C"], 3, "end"]], cap: [R`$\theta = 20 + 70e^{-0.056t}$: mae'r te'n oeri tuag at $20°$C ond byth yn ei gyrraedd.`, R`$\theta = 20 + 70e^{-0.056t}$: the tea cools towards $20°$C but never reaches it.`] }) }),
        EX(R`Mae te ar $90°$C mewn ystafell ar $20°$C. Ar ôl $10$ munud mae'n $60°$C. Gan ddefnyddio $\theta = 20 + Ae^{-kt}$, darganfyddwch $A$, $k$, a'r tymheredd ar ôl $30$ munud.`, R`Tea at $90°$C is in a room at $20°$C. After $10$ minutes it is $60°$C. Using $\theta = 20 + Ae^{-kt}$, find $A$, $k$, and the temperature after $30$ minutes.`,
          [R`$t = 0$: $90 = 20 + A \Rightarrow A = 70$`, R`$t = 10$: $60 = 20 + 70e^{-10k} \Rightarrow e^{-10k} = \tfrac{4}{7}$`, R`$k = \dfrac{\ln(7/4)}{10} = 0.0560$`, R`$t = 30$: $\theta = 20 + 70\left(\tfrac{4}{7}\right)^3 = 20 + 13.06 = 33.1°$C`],
          [R`$t = 0$: $90 = 20 + A \Rightarrow A = 70$`, R`$t = 10$: $60 = 20 + 70e^{-10k} \Rightarrow e^{-10k} = \tfrac{4}{7}$`, R`$k = \dfrac{\ln(7/4)}{10} = 0.0560$`, R`$t = 30$: $\theta = 20 + 70\left(\tfrac{4}{7}\right)^3 = 20 + 13.06 = 33.1°$C`]),
        MC(R`Mae $N = 500e^{0.2t}$. Beth yw $N$ pan $t = 0$?`, R`$N = 500e^{0.2t}$. What is $N$ when $t = 0$?`,
          [[R`$500$`, R`$500$`], [R`$0$`, R`$0$`], [R`$600$`, R`$600$`]],
          [R`$e^0 = 1$.`, R`$e^0 = 1$.`]))
    ] }
  });
})();
