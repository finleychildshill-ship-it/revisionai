// Mock exam 1, AS Further Maths Unit 2 (Further Statistics A). Same format as mocks-physics.js (see its notes).
// Original questions in WJEC style, not WJEC papers. 70 marks, 1 h 30 min. Mixed and uneven: chi-squared twice; no binomial question.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "f2-m1", subj: "fmaths", unit: "f2", as: true, mins: 90, kit: ["pen", "paper", "calc", "formula", "tables"], total: 70,
    t: ["Arholiad ffug 1: UG Uned 2, Ystadegaeth Bellach A", "Mock exam 1: AS Unit 2, Further Statistics A"],
    qs: [
      // ===== Q1 (8) The Poisson distribution =====
      { topic: "fs-pois", q: [R`Mae gan y newidyn hapol $X$ ddosraniad Poisson gyda chymedr $\lambda$. Mae $P(X = 2) = P(X = 3)$.`, R`The random variable $X$ has a Poisson distribution with mean $\lambda$. $P(X = 2) = P(X = 3)$.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Darganfyddwch werth $\lambda$.`, R`Find the value of $\lambda$.`], a: [["λ", 3, 0.001, ""]],
            ms: [same(R`$\dfrac{e^{-\lambda}\lambda^2}{2!} = \dfrac{e^{-\lambda}\lambda^3}{3!}$`, 1), same(R`$1 = \dfrac{\lambda}{3}$`, 1), same(R`$\lambda = 3$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch $E(X^2)$.`, R`Find $E(X^2)$.`], a: [["E(X²)", 12, 0.001, ""]],
            ms: [same(R`$E(X^2) = \text{Var}(X) + [E(X)]^2 = 3 + 9$`, 1), same(R`$= 12$`, 1)] },
          { l: "(c)", ty: "num", m: 3, q: [R`Mae gan $Y$, sy'n annibynnol ar $X$, ddosraniad Poisson gyda chymedr $1.5$. Darganfyddwch $P(X + Y \leqslant 3)$.`, R`$Y$, which is independent of $X$, has a Poisson distribution with mean $1.5$. Find $P(X + Y \leqslant 3)$.`],
            a: [["P", 0.3423, 0.0005, ""]], ms: [same(R`$X + Y \sim \text{Po}(4.5)$`, 1), same(R`$P(X + Y \leqslant 3) = e^{-4.5}\left(1 + 4.5 + \tfrac{4.5^2}{2} + \tfrac{4.5^3}{6}\right)$`, 1), same(R`$= 0.342$`, 1)] }] },

      // ===== Q2 (10) A continuous random variable =====
      { topic: "fs-crv", q: [R`Mae gan y newidyn hapol di-dor $X$ y ffwythiant dwysedd tebygolrwydd $f(x) = kx(4 - x)$ ar gyfer $0 \leqslant x \leqslant 3$, a $f(x) = 0$ fel arall.`, R`The continuous random variable $X$ has probability density function $f(x) = kx(4 - x)$ for $0 \leqslant x \leqslant 3$, and $f(x) = 0$ otherwise.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Dangoswch fod $k = \tfrac19$.`, R`Show that $k = \tfrac19$.`], a: [["k", 0.1111, 0.0005, ""]],
            ms: [same(R`$k\left[2x^2 - \tfrac13 x^3\right]_0^3 = 9k = 1$`, 1), same(R`$k = \tfrac19$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch $E(X)$.`, R`Find $E(X)$.`], a: [["E(X)", 1.75, 0.001, ""]],
            ms: [same(R`$\tfrac19\displaystyle\int_0^3 (4x^2 - x^3)\,dx$`, 1), same(R`$= \tfrac19\left[\tfrac43 x^3 - \tfrac14 x^4\right]_0^3$`, 1), same(R`$= \tfrac19(36 - 20.25) = 1.75$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Darganfyddwch ffwythiant dosraniad cronnus $X$ ar gyfer $0 \leqslant x \leqslant 3$.`, R`Find the cumulative distribution function of $X$ for $0 \leqslant x \leqslant 3$.`],
            ms: [same(R`$F(x) = \tfrac19\displaystyle\int_0^x (4t - t^2)\,dt$`, 1), same(R`$F(x) = \tfrac19\left(2x^2 - \tfrac13 x^3\right)$`, 1)] },
          { l: "(d)", ty: "num", m: 3, q: [R`Darganfyddwch ganolrif $X$, yn gywir i $2$ le degol.`, R`Find the median of $X$, correct to $2$ decimal places.`], a: [["canolrif|median", 1.79, 0.005, ""]],
            ms: [same(R`$\tfrac19\left(2m^2 - \tfrac13 m^3\right) = \tfrac12$`, 1), same(R`$2m^3 - 12m^2 + 27 = 0$`, 1), same(R`$m = 1.79$`, 1)] }] },

      // ===== Q3 (12) A goodness-of-fit test =====
      { topic: "fs-chi", q: [R`Mae dis yn cael ei daflu $120$ gwaith. Mae'r tabl yn dangos y canlyniadau.

| Sgôr | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Amledd | 14 | 22 | 18 | 25 | 16 | 25 |`, R`A die is thrown $120$ times. The table shows the results.

| Score | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Frequency | 14 | 22 | 18 | 25 | 16 | 25 |`],
        p: [
          { l: "(a)", ty: "text", m: 7, q: [R`Profwch, ar lefel arwyddocâd $5\%$, a yw'r dis yn deg.`, R`Test, at the $5\%$ significance level, whether the die is fair.`],
            ms: [[R`$H_0$: mae'r dis yn deg; $H_1$: nid yw'r dis yn deg`, R`$H_0$: the die is fair; $H_1$: the die is not fair`, 1], [R`Amlderau disgwyliedig: $20$ yr un`, R`Expected frequencies: $20$ each`, 1], same(R`$\chi^2 = \dfrac{36 + 4 + 4 + 25 + 16 + 25}{20}$`, 1), same(R`$\chi^2 = 5.5$`, 1), [R`$5$ gradd rhyddid; gwerth critigol $11.07$`, R`$5$ degrees of freedom; critical value $11.07$`, 1], [R`$5.5 < 11.07$, felly peidio â gwrthod $H_0$`, R`$5.5 < 11.07$, so do not reject $H_0$`, 1], [R`Dim digon o dystiolaeth bod y dis yn annheg`, R`Not enough evidence that the die is unfair`, 1]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Esboniwch pam mae angen i amlderau disgwyliedig fod yn $5$ o leiaf, a beth y dylid ei wneud os nad ydynt.`, R`Explain why expected frequencies need to be at least $5$, and what should be done if they are not.`],
            ms: [[R`Fel arall nid yw'r ystadegyn prawf yn dilyn dosraniad $\chi^2$ yn dda (gall amlderau bach wneud cyfraniadau mawr camarweiniol)`, R`Otherwise the test statistic does not follow a $\chi^2$ distribution well (small frequencies can give large misleading contributions)`, 1], [R`Cyfuno dosbarthiadau cyfagos (a lleihau'r graddau rhyddid)`, R`Combine neighbouring classes (and reduce the degrees of freedom)`, 1]] },
          { l: "(c)", ty: "text", m: 3, q: [R`Mae Gethin yn cyfuno'r canlyniadau yn odrifau ac eilrifau, ac yn profi eto ar lefel $5\%$. Cynhaliwch ei brawf a rhowch sylw ar y gwahaniaeth.`, R`Gethin combines the results into odd and even scores, and tests again at the $5\%$ level. Carry out his test and comment on the difference.`],
            ms: [same(R`$48$, $72$; $\chi^2 = \dfrac{12^2}{60} + \dfrac{12^2}{60} = 4.8$`, 1), [R`$1$ radd rhyddid: $4.8 > 3.841$, felly gwrthod $H_0$`, R`$1$ degree of freedom: $4.8 > 3.841$, so reject $H_0$`, 1], [R`Mae'r casgliad yn dibynnu ar sut mae'r data'n cael eu grwpio; mae'n anghywir dewis grwpiau ar ôl gweld y data`, R`The conclusion depends on how the data are grouped; it is wrong to choose groups after seeing the data`, 1]] }] },

      // ===== Q4 (12) A contingency table =====
      { topic: "fs-chi", q: [R`Mae $200$ o bobl yn cael eu holi am eu hoff fath o ffilm.

| | Antur | Comedi | Drama | Cyfanswm |
|---|---|---|---|---|
| O dan 30 | 40 | 35 | 15 | 90 |
| 30 neu fwy | 30 | 40 | 40 | 110 |
| Cyfanswm | 70 | 75 | 55 | 200 |`, R`$200$ people are asked about their favourite type of film.

| | Action | Comedy | Drama | Total |
|---|---|---|---|---|
| Under 30 | 40 | 35 | 15 | 90 |
| 30 or over | 30 | 40 | 40 | 110 |
| Total | 70 | 75 | 55 | 200 |`],
        p: [
          { l: "(a)", ty: "text", m: 8, q: [R`Profwch, ar lefel arwyddocâd $5\%$, a oes cysylltiad rhwng grŵp oedran a hoff fath o ffilm.`, R`Test, at the $5\%$ significance level, whether there is an association between age group and favourite type of film.`],
            ms: [[R`$H_0$: dim cysylltiad; $H_1$: mae cysylltiad`, R`$H_0$: no association; $H_1$: there is an association`, 1], [R`Disgwyliedig: $\dfrac{\text{cyfanswm rhes} \times \text{cyfanswm colofn}}{200}$`, R`Expected: $\dfrac{\text{row total} \times \text{column total}}{200}$`, 1], same(R`$31.5,\ 33.75,\ 24.75,\ 38.5,\ 41.25,\ 30.25$`, 1), same(R`$\chi^2 = 2.294 + 0.046 + 3.841 + 1.877 + 0.038 + 3.143$`, 1), same(R`$\chi^2 = 11.24$`, 1), [R`$(2 - 1)(3 - 1) = 2$ radd rhyddid; gwerth critigol $5.991$`, R`$(2 - 1)(3 - 1) = 2$ degrees of freedom; critical value $5.991$`, 1], [R`$11.24 > 5.991$, felly gwrthod $H_0$`, R`$11.24 > 5.991$, so reject $H_0$`, 1], [R`Mae tystiolaeth o gysylltiad rhwng oedran a hoff fath o ffilm`, R`There is evidence of an association between age and favourite type of film`, 1]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Defnyddiwch y cyfraniadau at $\chi^2$ i ddisgrifio natur y cysylltiad.`, R`Use the contributions to $\chi^2$ to describe the nature of the association.`],
            ms: [[R`Mae'r cyfraniadau mwyaf yn dod o'r golofn Drama: mae pobl $30$ neu fwy yn hoffi drama yn fwy na'r disgwyl, a phobl o dan $30$ yn llai`, R`The largest contributions come from the Drama column: people aged $30$ or over prefer drama more than expected, and under-$30$s less`, 1], [R`Mae pobl o dan $30$ yn hoffi antur yn fwy na'r disgwyl; mae comedi'n debyg i'r disgwyl`, R`Under-$30$s prefer action more than expected; comedy is close to expected`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Esboniwch pam mae gan y prawf $2$ radd rhyddid.`, R`Explain why the test has $2$ degrees of freedom.`],
            ms: [[R`Mae cyfansymiau'r rhesi a'r colofnau'n sefydlog`, R`The row and column totals are fixed`, 1], [R`Felly unwaith mae $2$ gell wedi'u llenwi, mae'r lleill i gyd wedi'u pennu: $(r - 1)(c - 1) = 2$`, R`So once $2$ cells are filled in, all the others are determined: $(r - 1)(c - 1) = 2$`, 1]] }] },

      // ===== Q5 (10) Spearman's rank correlation =====
      { topic: "fs-corr", q: [R`Mae dau feirniad yn gosod $8$ cacen mewn trefn mewn cystadleuaeth pobi.

| Cacen | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| Beirniad 1 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| Beirniad 2 | 2 | 1 | 4 | 3 | 6 | 8 | 5 | 7 |`, R`Two judges rank $8$ cakes in a baking competition.

| Cake | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| Judge 1 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| Judge 2 | 2 | 1 | 4 | 3 | 6 | 8 | 5 | 7 |`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Cyfrifwch gyfernod cydberthyniad rhestrol Spearman.`, R`Calculate Spearman's rank correlation coefficient.`], a: [["r_s", 0.833, 0.001, ""]],
            ms: [same(R`$d$: $-1, 1, -1, 1, -1, -2, 2, 1$`, 1), same(R`$\sum d^2 = 14$`, 1), same(R`$r_s = 1 - \dfrac{6 \times 14}{8(64 - 1)}$`, 1), same(R`$r_s = 0.833$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Profwch, ar lefel arwyddocâd $5\%$, a oes cytundeb positif rhwng y beirniaid.`, R`Test, at the $5\%$ significance level, whether there is positive agreement between the judges.`],
            ms: [same(R`$H_0: \rho = 0$, $H_1: \rho > 0$`, 1), [R`Gwerth critigol ($n = 8$, $5\%$ un gynffon) $= 0.6429$`, R`Critical value ($n = 8$, $5\%$ one-tailed) $= 0.6429$`, 1], [R`$0.833 > 0.6429$, felly gwrthod $H_0$`, R`$0.833 > 0.6429$, so reject $H_0$`, 1], [R`Mae tystiolaeth o gytundeb positif rhwng y beirniaid`, R`There is evidence of positive agreement between the judges`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Esboniwch pam mae cyfernod Spearman yn fwy addas na chyfernod moment lluoswm yma.`, R`Explain why Spearman's coefficient is more suitable than the product moment coefficient here.`],
            ms: [[R`Safleoedd (rhestri) yn unig yw'r data, nid mesuriadau`, R`The data are only ranks, not measurements`, 1], [R`Does dim angen tybio bod y data'n normal nac yn llinol`, R`There is no need to assume the data are normal or linear`, 1]] }] },

      // ===== Q6 (10) Linear regression =====
      { topic: "fs-corr", q: [R`Mae siop yn cofnodi tymheredd canol dydd, $x\ ^\circ$C, a nifer yr hufen iâ sy'n cael eu gwerthu, $y$, ar $8$ diwrnod. Roedd y tymereddau rhwng $12\ ^\circ$C a $28\ ^\circ$C. $$\sum x = 160,\quad \sum y = 488,\quad \sum x^2 = 3400,\quad \sum xy = 10\,180$$`, R`A shop records the midday temperature, $x\ ^\circ$C, and the number of ice creams sold, $y$, on $8$ days. The temperatures were between $12\ ^\circ$C and $28\ ^\circ$C. $$\sum x = 160,\quad \sum y = 488,\quad \sum x^2 = 3400,\quad \sum xy = 10\,180$$`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Darganfyddwch hafaliad llinell atchwel $y$ ar $x$.`, R`Find the equation of the regression line of $y$ on $x$.`],
            ms: [same(R`$S_{xx} = 3400 - \dfrac{160^2}{8} = 200$`, 1), same(R`$S_{xy} = 10\,180 - \dfrac{160 \times 488}{8} = 420$`, 1), same(R`$b = \dfrac{420}{200} = 2.1$`, 1), same(R`$a = 61 - 2.1 \times 20 = 19$`, 1), same(R`$y = 19 + 2.1x$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Amcangyfrifwch y gwerthiant ar ddiwrnod o $25\ ^\circ$C, a dehonglwch y graddiant yn y cyd-destun.`, R`Estimate the sales on a day of $25\ ^\circ$C, and interpret the gradient in context.`],
            ms: [[R`$19 + 2.1 \times 25 = 71.5$ (tua $72$)`, R`$19 + 2.1 \times 25 = 71.5$ (about $72$)`, 1], [R`Mae tua $2.1$ hufen iâ ychwanegol yn cael eu gwerthu am bob $1\ ^\circ$C yn uwch`, R`About $2.1$ extra ice creams are sold for each $1\ ^\circ$C higher`, 1]] },
          { l: "(c)", ty: "text", m: 1, q: [R`Esboniwch pam na ddylai'r siop ddefnyddio'r llinell i amcangyfrif y gwerthiant ar ddiwrnod o $40\ ^\circ$C.`, R`Explain why the shop should not use the line to estimate the sales on a day of $40\ ^\circ$C.`],
            ms: [[R`Allosod yw hyn: mae $40$ y tu allan i amrediad y data ($12$ i $28$)`, R`It is extrapolation: $40$ is outside the range of the data ($12$ to $28$)`, 1]] },
          { l: "(d)", ty: "num", m: 2, q: [R`Ar ddiwrnod o $22\ ^\circ$C, gwerthwyd $62$ hufen iâ. Cyfrifwch y gweddill ar gyfer y diwrnod hwn.`, R`On a day of $22\ ^\circ$C, $62$ ice creams were sold. Calculate the residual for this day.`], a: [["gweddill|residual", -3.2, 0.01, ""]],
            ms: [same(R`$\hat{y} = 19 + 2.1 \times 22 = 65.2$`, 1), same(R`$62 - 65.2 = -3.2$`, 1)] }] },

      // ===== Q7 (8) The exponential distribution =====
      { topic: "fs-crv", q: [R`Mae'r amser, $T$ munud, rhwng galwadau i linell gymorth yn cael ei fodelu gan ddosraniad esbonyddol gyda chymedr $4$ munud.`, R`The time, $T$ minutes, between calls to a helpline is modelled by an exponential distribution with mean $4$ minutes.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Ysgrifennwch baramedr y dosraniad, a darganfyddwch $P(T > 6)$.`, R`Write down the parameter of the distribution, and find $P(T > 6)$.`], a: [["λ", 0.25, 0.001, ""], ["P(T > 6)", 0.2231, 0.0005, ""]],
            ms: [same(R`$\lambda = \tfrac14$`, 1), same(R`$P(T > 6) = e^{-6/4}$`, 1), same(R`$= 0.223$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch ganolrif $T$.`, R`Find the median of $T$.`], a: [["canolrif|median", 2.77, 0.01, "min"]],
            ms: [same(R`$1 - e^{-m/4} = \tfrac12$`, 1), same(R`$m = 4\ln 2 = 2.77$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Does dim galwad wedi dod am $5$ munud. Darganfyddwch y tebygolrwydd na fydd galwad am $6$ munud arall, ac esboniwch eich ateb.`, R`There has been no call for $5$ minutes. Find the probability that there will be no call for another $6$ minutes, and explain your answer.`],
            ms: [same(R`$P(T > 11 \mid T > 5) = \dfrac{e^{-11/4}}{e^{-5/4}}$`, 1), same(R`$= e^{-6/4} = 0.223$`, 1), [R`Yr un peth ag yn (a): nid yw'r amser sydd eisoes wedi mynd heibio'n effeithio ar yr amser sydd ar ôl (mae galwadau'n digwydd ar hap ar gyfradd gyson)`, R`The same as in (a): the time already passed does not affect the time remaining (calls occur at random at a constant rate)`, 1]] }] }
    ]
  });
})();
