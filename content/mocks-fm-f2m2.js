// Mock exam 2, AS Further Maths Unit 2 (Further Statistics A). Same format as mocks-physics.js (see its notes).
// Original questions in WJEC style, not WJEC papers. 70 marks, 1 h 30 min. Mixed and uneven: Poisson three times;
// no Spearman or contingency table this time.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "f2-m2", subj: "fmaths", unit: "f2", as: true, mins: 90, kit: ["pen", "paper", "calc", "formula", "tables"], total: 70,
    t: ["Arholiad ffug 2: UG Uned 2, Ystadegaeth Bellach A", "Mock exam 2: AS Unit 2, Further Statistics A"],
    qs: [
      // ===== Q1 (10) A discrete random variable =====
      { topic: "fs-rv", q: [R`Mae gan y newidyn hapol arwahanol $X$ y dosraniad tebygolrwydd canlynol, lle mae $a$ a $b$ yn gysonion. Mae $E(X) = 2.9$.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $P(X = x)$ | 0.1 | 0.3 | $a$ | $b$ |`, R`The discrete random variable $X$ has the following probability distribution, where $a$ and $b$ are constants. $E(X) = 2.9$.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $P(X = x)$ | 0.1 | 0.3 | $a$ | $b$ |`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Darganfyddwch werthoedd $a$ a $b$.`, R`Find the values of $a$ and $b$.`], a: [["a", 0.2, 0.001, ""], ["b", 0.4, 0.001, ""]],
            ms: [same(R`$a + b = 0.6$`, 1), same(R`$0.1 + 0.6 + 3a + 4b = 2.9 \Rightarrow 3a + 4b = 2.2$`, 1), same(R`$a = 0.2$`, 1), same(R`$b = 0.4$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch $\text{Var}(X)$.`, R`Find $\text{Var}(X)$.`], a: [["Var(X)", 1.09, 0.001, ""]],
            ms: [same(R`$E(X^2) = 0.1 + 1.2 + 1.8 + 6.4 = 9.5$`, 1), same(R`$\text{Var}(X) = 9.5 - 2.9^2$`, 1), same(R`$= 1.09$`, 1)] },
          { l: "(c)", ty: "num", m: 3, q: [R`Mae $Y = 10 - 2X$. Darganfyddwch $E(Y)$ a $\text{Var}(Y)$.`, R`$Y = 10 - 2X$. Find $E(Y)$ and $\text{Var}(Y)$.`], a: [["E(Y)", 4.2, 0.001, ""], ["Var(Y)", 4.36, 0.001, ""]],
            ms: [same(R`$E(Y) = 10 - 2 \times 2.9 = 4.2$`, 1), same(R`$\text{Var}(Y) = (-2)^2 \times 1.09$`, 1), same(R`$= 4.36$`, 1)] }] },

      // ===== Q2 (12) A Poisson goodness-of-fit test =====
      { topic: "fs-chi", q: [R`Mae nifer yr e-byst sy'n cyrraedd mewnflwch bob awr yn cael ei gofnodi am $100$ awr.

| E-byst | 0 | 1 | 2 | 3 | 4 | 5 neu fwy |
|---|---|---|---|---|---|---|
| Amledd | 12 | 24 | 28 | 20 | 10 | 6 |`, R`The number of emails arriving in an inbox each hour is recorded for $100$ hours.

| Emails | 0 | 1 | 2 | 3 | 4 | 5 or more |
|---|---|---|---|---|---|---|
| Frequency | 12 | 24 | 28 | 20 | 10 | 6 |`],
        p: [
          { l: "(a)", ty: "num", m: 1, q: [R`Gan dybio bod pob awr yn y dosbarth "5 neu fwy" wedi cael union $5$ e-bost, amcangyfrifwch nifer cymedrig yr e-byst bob awr.`, R`Assuming every hour in the "5 or more" class had exactly $5$ emails, estimate the mean number of emails per hour.`], a: [["cymedr|mean", 2.1, 0.001, ""]],
            ms: [same(R`$\dfrac{24 + 56 + 60 + 40 + 30}{100} = 2.1$`, 1)] },
          { l: "(b)", ty: "text", m: 9, q: [R`Profwch, ar lefel arwyddocâd $5\%$, a yw dosraniad Poisson yn fodel addas ar gyfer nifer yr e-byst bob awr.`, R`Test, at the $5\%$ significance level, whether a Poisson distribution is a suitable model for the number of emails per hour.`],
            ms: [[R`$H_0$: mae dosraniad Poisson yn fodel addas; $H_1$: nid yw'n fodel addas`, R`$H_0$: a Poisson distribution is a suitable model; $H_1$: it is not`, 1], [R`Tebygolrwyddau $\text{Po}(2.1)$: $0.1225, 0.2572, 0.2700, 0.1890, 0.0992$`, R`$\text{Po}(2.1)$ probabilities: $0.1225, 0.2572, 0.2700, 0.1890, 0.0992$`, 1], [R`ac $1 - $ y gweddill $= 0.0621$ ar gyfer "$5$ neu fwy"`, R`and $1 - $ the rest $= 0.0621$ for "$5$ or more"`, 1], same(R`$12.25,\ 25.72,\ 27.00,\ 18.90,\ 9.92,\ 6.21$`, 1), same(R`$\chi^2 = 0.005 + 0.115 + 0.037 + 0.064 + 0.001 + 0.007 = 0.228$`, 1), [R`Graddau rhyddid $= 6 - 1 - 1 = 4$`, R`Degrees of freedom $= 6 - 1 - 1 = 4$`, 1], [R`Gwerth critigol $9.488$`, R`Critical value $9.488$`, 1], [R`$0.228 < 9.488$, felly peidio â gwrthod $H_0$`, R`$0.228 < 9.488$, so do not reject $H_0$`, 1], [R`Mae dosraniad Poisson yn ymddangos yn fodel addas`, R`A Poisson distribution appears to be a suitable model`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Esboniwch pam mae nifer y graddau rhyddid yn $4$ ac nid $5$.`, R`Explain why the number of degrees of freedom is $4$ and not $5$.`],
            ms: [[R`Mae un yn cael ei golli oherwydd mae'n rhaid i'r cyfansymiau gytuno ($100$)`, R`One is lost because the totals must agree ($100$)`, 1], [R`Mae un arall yn cael ei golli oherwydd cafodd y cymedr ei amcangyfrif o'r data`, R`Another is lost because the mean was estimated from the data`, 1]] }] },

      // ===== Q3 (11) A cumulative distribution function =====
      { topic: "fs-crv", q: [R`Mae gan y newidyn hapol di-dor $X$ y ffwythiant dosraniad cronnus $$F(x) = \begin{cases} 0 & x < 1 \\ \dfrac{x^2 - 1}{8} & 1 \leqslant x \leqslant 3 \\ 1 & x > 3 \end{cases}$$`, R`The continuous random variable $X$ has cumulative distribution function $$F(x) = \begin{cases} 0 & x < 1 \\ \dfrac{x^2 - 1}{8} & 1 \leqslant x \leqslant 3 \\ 1 & x > 3 \end{cases}$$`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch $P(1.5 < X < 2.5)$.`, R`Find $P(1.5 < X < 2.5)$.`], a: [["P", 0.5, 0.001, ""]],
            ms: [same(R`$F(2.5) - F(1.5) = \dfrac{5.25}{8} - \dfrac{1.25}{8}$`, 1), same(R`$= 0.5$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Darganfyddwch union werth canolrif $X$.`, R`Find the exact value of the median of $X$.`],
            ms: [same(R`$\dfrac{m^2 - 1}{8} = \dfrac12$`, 1), same(R`$m = \sqrt5$`, 1)] },
          { l: "(c)", ty: "text", m: 1, q: [R`Darganfyddwch ffwythiant dwysedd tebygolrwydd $X$.`, R`Find the probability density function of $X$.`],
            ms: [[R`$f(x) = \dfrac{x}{4}$ ar gyfer $1 \leqslant x \leqslant 3$, $0$ fel arall`, R`$f(x) = \dfrac{x}{4}$ for $1 \leqslant x \leqslant 3$, $0$ otherwise`, 1]] },
          { l: "(d)", ty: "num", m: 5, q: [R`Darganfyddwch $E(X)$ a $\text{Var}(X)$.`, R`Find $E(X)$ and $\text{Var}(X)$.`], a: [["E(X)", 2.1667, 0.0005, ""], ["Var(X)", 0.3056, 0.0005, ""]],
            ms: [same(R`$E(X) = \displaystyle\int_1^3 \frac{x^2}{4}\,dx = \frac{26}{12}$`, 1), same(R`$= \dfrac{13}{6}$`, 1), same(R`$E(X^2) = \displaystyle\int_1^3 \frac{x^3}{4}\,dx = \frac{80}{16} = 5$`, 1), same(R`$\text{Var}(X) = 5 - \left(\dfrac{13}{6}\right)^2$`, 1), same(R`$= \dfrac{11}{36}$`, 1)] },
          { l: "(e)", ty: "num", m: 1, q: [R`Darganfyddwch $E\left(\dfrac{1}{X}\right)$.`, R`Find $E\left(\dfrac{1}{X}\right)$.`], a: [["E(1/X)", 0.5, 0.001, ""]],
            ms: [same(R`$\displaystyle\int_1^3 \frac{1}{x} \cdot \frac{x}{4}\,dx = \frac{2}{4} = 0.5$`, 1)] }] },

      // ===== Q4 (10) Product moment correlation =====
      { topic: "fs-corr", q: [R`Ar gyfer $10$ car ail-law, mae $x$ yn oedran mewn blynyddoedd ac $y$ yn bris mewn miloedd o bunnoedd. $$S_{xx} = 52.4,\quad S_{yy} = 31.6,\quad S_{xy} = -34.5$$`, R`For $10$ second-hand cars, $x$ is age in years and $y$ is price in thousands of pounds. $$S_{xx} = 52.4,\quad S_{yy} = 31.6,\quad S_{xy} = -34.5$$`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Cyfrifwch gyfernod cydberthyniad moment lluoswm y sampl.`, R`Calculate the sample product moment correlation coefficient.`], a: [["r", -0.848, 0.001, ""]],
            ms: [same(R`$r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$`, 1), same(R`$= \dfrac{-34.5}{\sqrt{52.4 \times 31.6}}$`, 1), same(R`$= -0.848$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Profwch, ar lefel arwyddocâd $1\%$, a oes cydberthyniad negatif rhwng oedran a phris.`, R`Test, at the $1\%$ significance level, whether there is negative correlation between age and price.`],
            ms: [same(R`$H_0: \rho = 0$, $H_1: \rho < 0$`, 1), [R`Gwerth critigol ($n = 10$, $1\%$ un gynffon) $= -0.7155$`, R`Critical value ($n = 10$, $1\%$ one-tailed) $= -0.7155$`, 1], [R`$-0.848 < -0.7155$, felly gwrthod $H_0$`, R`$-0.848 < -0.7155$, so reject $H_0$`, 1], [R`Mae tystiolaeth bod ceir hŷn yn tueddu i fod yn rhatach`, R`There is evidence that older cars tend to be cheaper`, 1]] },
          { l: "(c)", ty: "text", m: 3, q: [R`Mae'r prawf yn tybio bod y data'n dod o ddosraniad normal deunewidyn. Esboniwch sut gallech chi wirio a yw hyn yn rhesymol, a pha brawf y gallech ei ddefnyddio fel arall.`, R`The test assumes the data come from a bivariate normal distribution. Explain how you could check whether this is reasonable, and which test you could use instead.`],
            ms: [[R`Plotio diagram gwasgariad: dylai'r pwyntiau ffurfio siâp elips yn fras`, R`Plot a scatter diagram: the points should form a roughly elliptical shape`, 1], [R`Os nad yw'n addas (e.e. perthynas grom neu allanolion)`, R`If it is not suitable (e.g. a curved relationship or outliers)`, 1], [R`defnyddio cyfernod cydberthyniad rhestrol Spearman`, R`use Spearman's rank correlation coefficient`, 1]] }] },

      // ===== Q5 (9) Combining random variables =====
      { topic: "fs-rv", q: [R`Mae $X \sim B(12, 0.25)$ ac $Y \sim \text{Po}(2)$ yn annibynnol.`, R`$X \sim B(12, 0.25)$ and $Y \sim \text{Po}(2)$ are independent.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Darganfyddwch $E(3X - 2Y)$ a $\text{Var}(3X - 2Y)$.`, R`Find $E(3X - 2Y)$ and $\text{Var}(3X - 2Y)$.`], a: [["E", 5, 0.001, ""], ["Var", 28.25, 0.001, ""]],
            ms: [same(R`$E = 3 \times 3 - 2 \times 2 = 5$`, 1), same(R`$\text{Var}(X) = 12 \times 0.25 \times 0.75 = 2.25$`, 1), same(R`$\text{Var} = 9 \times 2.25 + 4 \times 2$`, 1), same(R`$= 28.25$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch $P(X = 3 \text{ ac } Y = 3)$.`, R`Find $P(X = 3 \text{ and } Y = 3)$.`], a: [["P", 0.0466, 0.0005, ""]],
            ms: [same(R`$P(X = 3) = \dbinom{12}{3}(0.25)^3(0.75)^9 = 0.2581$`, 1), same(R`$P(Y = 3) = \dfrac{e^{-2}2^3}{3!} = 0.1804$`, 1), same(R`$0.2581 \times 0.1804 = 0.0466$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Nodwch yr amodau pan gellir brasamcanu dosraniad binomaidd $B(n, p)$ gan ddosraniad Poisson, a rhowch baramedr y dosraniad Poisson.`, R`State the conditions under which a binomial distribution $B(n, p)$ can be approximated by a Poisson distribution, and give the parameter of the Poisson distribution.`],
            ms: [[R`$n$ yn fawr ac $p$ yn fach`, R`$n$ large and $p$ small`, 1], same(R`$\lambda = np$`, 1)] }] },

      // ===== Q6 (10) Calls arriving at random =====
      { topic: "fs-pois", q: [R`Mae galwadau i swyddfa'n cyrraedd ar hap ar gyfradd gymedrig o $6$ yr awr.`, R`Calls to an office arrive at random at a mean rate of $6$ per hour.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch y tebygolrwydd na fydd galwad mewn cyfnod o $15$ munud.`, R`Find the probability that there is no call in a $15$-minute period.`], a: [["P", 0.2231, 0.0005, ""]],
            ms: [same(R`$\text{Po}(1.5)$`, 1), same(R`$e^{-1.5} = 0.223$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch y tebygolrwydd bod mwy na $2$ alwad mewn cyfnod o $20$ munud.`, R`Find the probability that there are more than $2$ calls in a $20$-minute period.`], a: [["P", 0.3233, 0.0005, ""]],
            ms: [same(R`$\text{Po}(2)$: $1 - e^{-2}(1 + 2 + 2)$`, 1), same(R`$= 0.323$`, 1)] },
          { l: "(c)", ty: "num", m: 4, q: [R`Mae $T$ yn amser, mewn munudau, o ddechrau'r dydd tan yr alwad gyntaf. Nodwch ddosraniad $T$, darganfyddwch ei gymedr a'i amrywiant, a darganfyddwch $P(T < 5)$.`, R`$T$ is the time, in minutes, from the start of the day until the first call. State the distribution of $T$, find its mean and variance, and find $P(T < 5)$.`],
            a: [["cymedr|mean", 10, 0.001, "min"], ["amrywiant|variance", 100, 0.001, ""], ["P(T < 5)", 0.3935, 0.0005, ""]], ms: [[R`Esbonyddol gyda $\lambda = 0.1$ y funud`, R`Exponential with $\lambda = 0.1$ per minute`, 1], same(R`$E(T) = 10$`, 1), same(R`$\text{Var}(T) = 100$`, 1), same(R`$P(T < 5) = 1 - e^{-0.5} = 0.393$`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Awgrymwch pam efallai na fydd y model Poisson yn addas dros ddiwrnod gwaith cyfan.`, R`Suggest why the Poisson model may not be suitable over a whole working day.`],
            ms: [[R`Nid yw'r gyfradd yn debygol o fod yn gyson (e.e. prysurach ar adegau penodol)`, R`The rate is unlikely to be constant (e.g. busier at particular times)`, 1], [R`Efallai nad yw galwadau'n annibynnol (e.e. sawl person yn galw am yr un broblem)`, R`Calls may not be independent (e.g. several people calling about the same problem)`, 1]] }] },

      // ===== Q7 (8) The continuous uniform distribution =====
      { topic: "fs-crv", q: [R`Mae $X$ wedi'i ddosrannu'n unffurf dros y cyfwng $[a, b]$. Mae $E(X) = 5$ a $\text{Var}(X) = 3$.`, R`$X$ is uniformly distributed over the interval $[a, b]$. $E(X) = 5$ and $\text{Var}(X) = 3$.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Darganfyddwch werthoedd $a$ a $b$.`, R`Find the values of $a$ and $b$.`], a: [["a", 2, 0.001, ""], ["b", 8, 0.001, ""]],
            ms: [same(R`$\dfrac{a + b}{2} = 5$`, 1), same(R`$\dfrac{(b - a)^2}{12} = 3 \Rightarrow b - a = 6$`, 1), same(R`$a = 2$`, 1), same(R`$b = 8$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch $P(|X - 5| < 2)$.`, R`Find $P(|X - 5| < 2)$.`], a: [["P", 0.6667, 0.0005, ""]],
            ms: [same(R`$P(3 < X < 7)$`, 1), same(R`$= \dfrac46 = \dfrac23$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Mae $Y = 2X + 1$. Nodwch ddosraniad $Y$.`, R`$Y = 2X + 1$. State the distribution of $Y$.`],
            ms: [[R`Unffurf`, R`Uniform`, 1], same(R`$[5, 17]$`, 1)] }] }
    ]
  });
})();
