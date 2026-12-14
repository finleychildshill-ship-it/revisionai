// A2 Unit 4: Applied Mathematics B. Section A Statistics, Section B Differential equations and Mechanics. g = 9.8 m s^-2.
(window.UNITS = window.UNITS || []).push({
  id: "u4", cy: "U2 Uned 4: Mathemateg Gymhwysol B", en: "A2 Unit 4: Applied Mathematics B",
  sub: "Ystadegaeth / Statistics · Mecaneg / Mechanics", short: { cy: "Uned 4", en: "Unit 4" }, colour: "#0984e3",
  topics: [
    // ---------------- Ystadegaeth / Statistics ----------------
    {
      id: "condprob", sec: "stats", cy: "Tebygolrwydd amodol", en: "Conditional probability",
      n: [
        [R`$P(A \mid B)$ = tebygolrwydd $A$, **o wybod** bod $B$ wedi digwydd. $\;P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.`, R`$P(A \mid B)$ = probability of $A$, **given that** $B$ has happened. $\;P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.`],
        [R`**Diagram coeden:** lluoswch ar hyd y canghennau; adiwch y llwybrau. Mae'r ail gangen yn amodol ar y gyntaf.`, R`**Tree diagram:** multiply along branches; add the routes. The second branch is conditional on the first.`],
        [R`**Tabl dwyffordd:** "o wybod $B$" = edrychwch ar golofn/rhes $B$ yn unig. Mae $A$ a $B$ yn annibynnol os yw $P(A \mid B) = P(A)$.`, R`**Two-way table:** "given $B$" = look only at the $B$ column/row. $A$ and $B$ are independent if $P(A \mid B) = P(A)$.`],
        [R`**Modelu:** nodwch a beirniadwch dybiaethau, e.e. "mae'r tebygolrwydd yr un fath bob dydd".`, R`**Modelling:** state and critique assumptions, e.g. "the probability is the same every day".`]
      ],
      q: [
        { id: "q-cond-2", m: 2, q: [R`Mae $P(A) = 0.5$, $P(B) = 0.4$ a $P(A \cap B) = 0.1$. Darganfyddwch $P(A \mid B)$.`, R`$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cap B) = 0.1$. Find $P(A \mid B)$.`], a: [["", 0.25, 0.001]],
          h: R`$\dfrac{P(A \cap B)}{P(B)}$`, s: [R`$\dfrac{0.1}{0.4} = 0.25$`] },
        { id: "q-cp-1", m: 3, q: [R`Mae $P(A) = 0.6$, $P(B \mid A) = 0.5$ a $P(B \mid A') = 0.2$. Darganfyddwch $P(B)$.`, R`$P(A) = 0.6$, $P(B \mid A) = 0.5$ and $P(B \mid A') = 0.2$. Find $P(B)$.`], a: [["", 0.38, 0.001]],
          h: [R`Diagram coeden: dau lwybr i $B$.`, R`Tree diagram: two routes to $B$.`], s: [R`$0.6 \times 0.5 + 0.4 \times 0.2 = 0.3 + 0.08 = 0.38$`] },
        { id: "q-cond-1", m: 4, q: [R`Mae peiriant $A$ yn gwneud $30\%$ o'r rhannau; mae $40\%$ ohonynt yn ddiffygiol. Mae peiriant $B$ yn gwneud y gweddill; mae $10\%$ ohonynt yn ddiffygiol. Mae rhan ddiffygiol yn cael ei dewis. Darganfyddwch y tebygolrwydd iddi ddod o $A$ (4 lle degol).`, R`Machine $A$ makes $30\%$ of the parts; $40\%$ of them are faulty. Machine $B$ makes the rest; $10\%$ of them are faulty. A faulty part is chosen. Find the probability it came from $A$ (4 decimal places).`], a: [["", 0.6316, 0.00005]],
          h: R`$P(D) = 0.3 \times 0.4 + 0.7 \times 0.1$`, s: [R`$P(D) = 0.12 + 0.07 = 0.19$`, R`$P(A \mid D) = \dfrac{0.12}{0.19} \approx 0.6316$`] },
        { id: "q-cp-2", m: 2, q: [R`O $60$ myfyriwr: Bl 12 gwryw $14$, benyw $16$; Bl 13 gwryw $18$, benyw $12$. Mae myfyriwr benyw yn cael ei ddewis. Darganfyddwch $P(\text{Bl }13 \mid \text{benyw})$ (4 lle degol).`, R`Of $60$ students: Y12 male $14$, female $16$; Y13 male $18$, female $12$. A female student is chosen. Find $P(\text{Y13} \mid \text{female})$ (4 decimal places).`], a: [["", 0.4286, 0.00005]],
          h: [R`Cyfanswm benywod $= 28$.`, R`Total females $= 28$.`], s: [R`$\dfrac{12}{28} \approx 0.4286$`] }
      ],
      c: [
        [R`$P(A \mid B)$`, R`$P(A \mid B)$`, R`$\dfrac{P(A \cap B)}{P(B)}$`, R`$\dfrac{P(A \cap B)}{P(B)}$`],
        ["Annibyniaeth (amodol)", "Independence (conditional)", R`$P(A \mid B) = P(A)$`, R`$P(A \mid B) = P(A)$`],
        ["Diagram coeden", "Tree diagram", "Lluosi ar hyd, adio rhwng llwybrau", "Multiply along, add between routes"]
      ]
    },
    {
      id: "normal", sec: "stats", cy: "Y dosraniad Normal", en: "The Normal distribution",
      n: [
        [R`$X \sim N(\mu, \sigma^2)$: siâp cloch, cymesur o amgylch $\mu$. Tua $68\%$ o fewn $\sigma$, $95\%$ o fewn $2\sigma$, bron y cyfan o fewn $3\sigma$. Pwyntiau ffurfdro yn $\mu \pm \sigma$.`, R`$X \sim N(\mu, \sigma^2)$: bell-shaped, symmetric about $\mu$. About $68\%$ within $\sigma$, $95\%$ within $2\sigma$, almost all within $3\sigma$. Points of inflection at $\mu \pm \sigma$.`],
        [R`Safoni: $Z = \dfrac{X - \mu}{\sigma}$, $Z \sim N(0, 1)$. Ar gyfrifiannell: "Normal CD" ar gyfer tebygolrwydd, "Inverse Normal" i ddarganfod gwerth.`, R`Standardise: $Z = \dfrac{X - \mu}{\sigma}$, $Z \sim N(0, 1)$. On a calculator: "Normal CD" for probabilities, "Inverse Normal" to find a value.`],
        [R`I ddarganfod $\mu$ neu $\sigma$ anhysbys: defnyddiwch $z$ o'r ffwythiant gwrthdro, yna $\dfrac{x - \mu}{\sigma} = z$.`, R`To find an unknown $\mu$ or $\sigma$: use $z$ from the inverse, then $\dfrac{x - \mu}{\sigma} = z$.`]
      ],
      q: [
        { id: "q-norm-1", m: 2, q: [R`$X \sim N(50, 16)$. Darganfyddwch $P(X < 56)$ yn gywir i 4 lle degol.`, R`$X \sim N(50, 16)$. Find $P(X < 56)$ correct to 4 decimal places.`], a: [["", 0.9332, 0.00005]],
          h: [R`$\sigma = 4$ (nid 16!), felly $z = 1.5$.`, R`$\sigma = 4$ (not 16!), so $z = 1.5$.`], s: [R`$z = \dfrac{56 - 50}{4} = 1.5$`, R`$\Phi(1.5) \approx 0.9332$`] },
        { id: "q-nm-1", m: 2, q: [R`Mae taldra $X \sim N(170, 8^2)$ cm. Darganfyddwch $P(160 < X < 180)$ (4 lle degol).`, R`Heights $X \sim N(170, 8^2)$ cm. Find $P(160 < X < 180)$ (4 decimal places).`], a: [["", 0.7887, 0.00005]],
          h: R`$z = \pm 1.25$`, s: [R`$\Phi(1.25) - \Phi(-1.25) \approx 0.7887$`] },
        { id: "q-norm-2", m: 3, q: [R`$X \sim N(50, 16)$. Darganfyddwch $a$ fel bod $P(X < a) = 0.9$, yn gywir i 2 le degol.`, R`$X \sim N(50, 16)$. Find $a$ such that $P(X < a) = 0.9$, correct to 2 decimal places.`], a: [["$a =$", 55.13, 0.01]],
          h: R`$z = 1.2816$`, s: [R`$a = 50 + 1.2816 \times 4 \approx 55.13$`] },
        { id: "q-nm-2", m: 3, q: [R`$X \sim N(40, \sigma^2)$ a $P(X > 46) = 0.1$. Darganfyddwch $\sigma$ (2 le degol).`, R`$X \sim N(40, \sigma^2)$ and $P(X > 46) = 0.1$. Find $\sigma$ (2 decimal places).`], a: [[R`$\sigma =$`, 4.68, 0.005]],
          h: R`$\dfrac{46 - 40}{\sigma} = 1.2816$`, s: [R`$\sigma = \dfrac{6}{1.2816} \approx 4.68$`] },
        { id: "q-nm-3", m: 1, q: [R`Ble mae pwyntiau ffurfdro cromlin $N(\mu, \sigma^2)$?`, R`Where are the points of inflection of an $N(\mu, \sigma^2)$ curve?`],
          o: [[R`$x = \mu \pm \sigma$`, R`$x = \mu \pm \sigma$`], [R`$x = \mu$`, R`$x = \mu$`], [R`$x = \mu \pm 2\sigma$`, R`$x = \mu \pm 2\sigma$`]], k: 0,
          h: [R`Lle mae'r gromlin yn newid o fod yn geugrwm i fod yn amgrwm.`, R`Where the curve changes from concave to convex.`], s: [R`$x = \mu \pm \sigma$`] }
      ],
      c: [
        ["Safoni", "Standardise", R`$Z = \dfrac{X - \mu}{\sigma}$`, R`$Z = \dfrac{X - \mu}{\sigma}$`],
        [R`$95\%$ o'r data`, R`$95\%$ of the data`, R`O fewn $\mu \pm 2\sigma$ (tua)`, R`Within $\mu \pm 2\sigma$ (approx.)`],
        ["Pwyntiau ffurfdro", "Points of inflection", R`$\mu \pm \sigma$`, R`$\mu \pm \sigma$`]
      ]
    },
    {
      id: "models", sec: "stats", cy: "Unffurf di-dor a dewis model", en: "Continuous uniform and choosing a model",
      n: [
        [R`**Unffurf di-dor** $U(a, b)$: pob gwerth rhwng $a$ a $b$ yr un mor debygol. Cymedr $\dfrac{a + b}{2}$, amrywiant $\dfrac{(b - a)^2}{12}$, $P(c < X < d) = \dfrac{d - c}{b - a}$.`, R`**Continuous uniform** $U(a, b)$: every value between $a$ and $b$ equally likely. Mean $\dfrac{a + b}{2}$, variance $\dfrac{(b - a)^2}{12}$, $P(c < X < d) = \dfrac{d - c}{b - a}$.`],
        [R`**Dewis model:** cyfrif llwyddiannau mewn $n$ treial → binomaidd; digwyddiadau mewn cyfnod → Poisson; canlyniadau cyfartal arwahanol → unffurf arwahanol; mesuriad siâp cloch → Normal; mesuriad gwastad → unffurf di-dor.`, R`**Choosing a model:** counting successes in $n$ trials → binomial; events in a period → Poisson; equal discrete outcomes → discrete uniform; bell-shaped measurement → Normal; flat measurement → continuous uniform.`],
        [R`Mae $B(n, p)$ yn edrych yn Normal pan fo $n$ yn fawr a $p$ yn agos at $0.5$. Mae histogram o ddata siâp cloch yn awgrymu model Normal.`, R`$B(n, p)$ looks Normal when $n$ is large and $p$ is close to $0.5$. A histogram of bell-shaped data suggests a Normal model.`]
      ],
      q: [
        { id: "q-norm-3", m: 3, q: [R`$Y \sim U(2, 10)$. Darganfyddwch y cymedr, yr amrywiant (2 le degol) a $P(3 < Y < 5)$.`, R`$Y \sim U(2, 10)$. Find the mean, the variance (2 decimal places) and $P(3 < Y < 5)$.`], a: [["Cymedr|Mean", 6], ["Amrywiant|Variance", 5.33, 0.005], [R`$P$`, 0.25, 0.001]],
          h: R`$\dfrac{(10 - 2)^2}{12}$`, s: [R`$\dfrac{2 + 10}{2} = 6$`, R`$\dfrac{64}{12} \approx 5.33$`, R`$\dfrac{5 - 3}{8} = 0.25$`] },
        { id: "q-mod-1", m: 1, q: [R`Pa fodel sydd orau ar gyfer nifer yr e-byst sy'n cyrraedd mewn awr?`, R`Which model is best for the number of emails arriving in an hour?`],
          o: [["Poisson", "Poisson"], ["Binomaidd", "Binomial"], ["Normal", "Normal"], ["Unffurf di-dor", "Continuous uniform"]], k: 0,
          h: [R`Digwyddiadau mewn cyfnod, dim $n$ sefydlog.`, R`Events in a period, no fixed $n$.`], s: [[R`Digwyddiadau ar hap ar gyfradd gyson: Poisson.`], [R`Random events at a constant rate: Poisson.`]] },
        { id: "q-mod-2", m: 1, q: [R`Mae troellwr yn stopio ar ongl ar hap rhwng $0°$ a $360°$. Pa fodel?`, R`A spinner stops at a random angle between $0°$ and $360°$. Which model?`],
          o: [["Unffurf di-dor", "Continuous uniform"], ["Normal", "Normal"], ["Unffurf arwahanol", "Discrete uniform"], ["Poisson", "Poisson"]], k: 0,
          h: [R`Mesuriad di-dor, pob gwerth yr un mor debygol.`, R`A continuous measurement, every value equally likely.`], s: [[R`$U(0, 360)$: unffurf di-dor.`], [R`$U(0, 360)$: continuous uniform.`]] },
        { id: "q-mod-3", m: 1, q: [R`Pryd mae $B(n, p)$ yn edrych fwyaf fel dosraniad Normal?`, R`When does $B(n, p)$ look most like a Normal distribution?`],
          o: [[R`$n$ mawr, $p$ yn agos at $0.5$`, R`Large $n$, $p$ close to $0.5$`], [R`$n$ bach, $p$ yn agos at $0$`, R`Small $n$, $p$ close to $0$`], [R`$n$ bach, $p = 1$`, R`Small $n$, $p = 1$`]], k: 0,
          h: [R`Pryd mae'r siâp yn gymesur?`, R`When is the shape symmetric?`], s: [[R`Mae $p \approx 0.5$ yn rhoi cymesuredd ac mae $n$ mawr yn rhoi siâp llyfn.`], [R`$p \approx 0.5$ gives symmetry and large $n$ gives a smooth shape.`]] }
      ],
      c: [
        [R`Cymedr $U(a, b)$`, R`Mean of $U(a, b)$`, R`$\dfrac{a + b}{2}$`, R`$\dfrac{a + b}{2}$`],
        [R`Amrywiant $U(a, b)$`, R`Variance of $U(a, b)$`, R`$\dfrac{(b - a)^2}{12}$`, R`$\dfrac{(b - a)^2}{12}$`],
        ["Digwyddiadau mewn cyfnod", "Events in a period", "Poisson", "Poisson"]
      ]
    },
    {
      id: "normalmean", sec: "stats", cy: "Profi cymedr Normal", en: "Testing a Normal mean",
      n: [
        [R`Os yw $X \sim N(\mu, \sigma^2)$, yna cymedr sampl o faint $n$: $\bar{X} \sim N\left(\mu, \dfrac{\sigma^2}{n}\right)$. Mae samplau mwy yn rhoi cymedrau llai gwasgaredig.`, R`If $X \sim N(\mu, \sigma^2)$, then the mean of a sample of size $n$: $\bar{X} \sim N\left(\mu, \dfrac{\sigma^2}{n}\right)$. Larger samples give less spread-out means.`],
        [R`**Ystadegyn prawf:** $z = \dfrac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}$. Darganfyddwch y gwerth-p a'i gymharu â'r lefel arwyddocâd (hanner y lefel os yw'n ddwyochrog).`, R`**Test statistic:** $z = \dfrac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}$. Find the p-value and compare it with the significance level (half the level if two-tailed).`]
      ],
      q: [
        { id: "q-nmu-1", m: 2, q: [R`$X \sim N(20, 16)$. Mae sampl o $4$ yn cael ei chymryd. Darganfyddwch wyriad safonol $\bar{X}$.`, R`$X \sim N(20, 16)$. A sample of $4$ is taken. Find the standard deviation of $\bar{X}$.`], a: [["", 2]],
          h: R`$\text{Var}(\bar{X}) = \dfrac{16}{4}$`, s: [R`$\text{Var}(\bar{X}) = 4$, g.s./s.d. $= 2$`] },
        { id: "q-hyp2-1", m: 4, q: [R`Mae $X \sim N(\mu, 25)$. Mae sampl o $25$ yn rhoi $\bar{x} = 52$. Profwch $H_0: \mu = 50$ yn erbyn $H_1: \mu > 50$. Darganfyddwch y gwerth-p (4 lle degol).`, R`$X \sim N(\mu, 25)$. A sample of $25$ gives $\bar{x} = 52$. Test $H_0: \mu = 50$ against $H_1: \mu > 50$. Find the p-value (4 decimal places).`], a: [["Gwerth-p|p-value", 0.0228, 0.00005]],
          h: R`$z = \dfrac{52 - 50}{5/5}$`, s: [R`$z = 2$`, R`$P(Z > 2) \approx 0.0228$`] },
        { id: "q-nmu-2", m: 1, q: [R`Gyda gwerth-p $0.0228$ ar lefel $5\%$ (unochrog), beth yw'r casgliad?`, R`With p-value $0.0228$ at the $5\%$ level (one-tailed), what is the conclusion?`],
          o: [[R`Gwrthod $H_0$: mae tystiolaeth bod $\mu > 50$`, R`Reject $H_0$: there is evidence that $\mu > 50$`], [R`Peidio â gwrthod $H_0$`, R`Do not reject $H_0$`]], k: 0,
          h: R`$0.0228 < 0.05$?`, s: [[R`$0.0228 < 0.05$: gwrthod $H_0$.`], [R`$0.0228 < 0.05$: reject $H_0$.`]] },
        { id: "q-nmu-3", m: 4, q: [R`Mae $X \sim N(\mu, 9)$. Mae sampl o $36$ yn rhoi $\bar{x} = 10.9$. Profwch $H_0: \mu = 10$ yn erbyn $H_1: \mu \neq 10$ ar lefel $5\%$. Darganfyddwch y gwerth-p **dwyochrog** (4 lle degol).`, R`$X \sim N(\mu, 9)$. A sample of $36$ gives $\bar{x} = 10.9$. Test $H_0: \mu = 10$ against $H_1: \mu \neq 10$ at the $5\%$ level. Find the **two-tailed** p-value (4 decimal places).`], a: [["", 0.0719, 0.00005]],
          h: R`$z = \dfrac{0.9}{3/6} = 1.8$`, s: [[R`$z = 1.8$`, R`$2 \times P(Z > 1.8) \approx 0.0719 > 0.05$`, R`Peidio â gwrthod $H_0$: dim tystiolaeth bod y cymedr wedi newid.`], [R`$z = 1.8$`, R`$2 \times P(Z > 1.8) \approx 0.0719 > 0.05$`, R`Do not reject $H_0$: no evidence the mean has changed.`]] }
      ],
      c: [
        [R`Dosraniad $\bar{X}$`, R`Distribution of $\bar{X}$`, R`$N\left(\mu, \dfrac{\sigma^2}{n}\right)$`, R`$N\left(\mu, \dfrac{\sigma^2}{n}\right)$`],
        ["Ystadegyn prawf $z$", "Test statistic $z$", R`$\dfrac{\bar{x} - \mu_0}{\sigma/\sqrt{n}}$`, R`$\dfrac{\bar{x} - \mu_0}{\sigma/\sqrt{n}}$`]
      ]
    },
    {
      id: "corrtest", sec: "stats", cy: "Profi cydberthyniad", en: "Testing correlation",
      n: [
        [R`$r$ = cyfernod cydberthyniad y **sampl** (rhwng $-1$ a $1$). $\rho$ = cyfernod y **boblogaeth**. Ysgrifennwch y rhagdybiaethau yn nhermau $\rho$.`, R`$r$ = the **sample** correlation coefficient (between $-1$ and $1$). $\rho$ = the **population** coefficient. Write hypotheses in terms of $\rho$.`],
        [R`$H_0: \rho = 0$. $\;H_1: \rho > 0$ (positif), $\rho < 0$ (negatif) neu $\rho \neq 0$ (unrhyw gydberthyniad).`, R`$H_0: \rho = 0$. $\;H_1: \rho > 0$ (positive), $\rho < 0$ (negative) or $\rho \neq 0$ (any correlation).`],
        [R`Cymharwch $|r|$ â'r **gwerth critigol** o'r tablau ar gyfer $n$ a'r lefel arwyddocâd. Os yw $|r|$ yn fwy (a'r arwydd yn gywir), gwrthodwch $H_0$.`, R`Compare $|r|$ with the **critical value** from tables for $n$ and the significance level. If $|r|$ is bigger (with the right sign), reject $H_0$.`]
      ],
      q: [
        { id: "q-hyp2-2", m: 2, q: [R`Ar gyfer $n = 12$, mae $r = 0.62$. Y gwerth critigol unochrog $5\%$ yw $0.4973$. A oes tystiolaeth o gydberthyniad positif?`, R`For $n = 12$, $r = 0.62$. The one-tailed $5\%$ critical value is $0.4973$. Is there evidence of positive correlation?`], o: YN, k: 0,
          h: [R`A yw $r$ yn fwy na'r gwerth critigol?`, R`Is $r$ bigger than the critical value?`], s: [[R`$0.62 > 0.4973$, felly gwrthodwch $H_0$: mae tystiolaeth o gydberthyniad positif.`], [R`$0.62 > 0.4973$, so reject $H_0$: there is evidence of positive correlation.`]] },
        { id: "q-ct-1", m: 2, q: [R`Ar gyfer $n = 20$, mae $r = -0.41$. Profwch am **unrhyw** gydberthyniad ar lefel $5\%$; y gwerth critigol dwyochrog yw $0.4438$. A oes tystiolaeth?`, R`For $n = 20$, $r = -0.41$. Test for **any** correlation at the $5\%$ level; the two-tailed critical value is $0.4438$. Is there evidence?`], o: YN, k: 1,
          h: R`$|r| = 0.41$`, s: [[R`$0.41 < 0.4438$: peidio â gwrthod $H_0$. Dim tystiolaeth o gydberthyniad.`], [R`$0.41 < 0.4438$: do not reject $H_0$. No evidence of correlation.`]] },
        { id: "q-ct-2", m: 1, q: [R`Mae ymchwilydd eisiau profi a yw oriau adolygu a marciau yn gydberthynol yn bositif. Beth yw'r rhagdybiaethau?`, R`A researcher wants to test whether revision hours and marks are positively correlated. What are the hypotheses?`],
          o: [[R`$H_0: \rho = 0$, $H_1: \rho > 0$`, R`$H_0: \rho = 0$, $H_1: \rho > 0$`], [R`$H_0: r = 0$, $H_1: r > 0$`, R`$H_0: r = 0$, $H_1: r > 0$`], [R`$H_0: \rho > 0$, $H_1: \rho = 0$`, R`$H_0: \rho > 0$, $H_1: \rho = 0$`]], k: 0,
          h: [R`Defnyddiwch baramedr y boblogaeth.`, R`Use the population parameter.`], s: [R`$H_0: \rho = 0$, $H_1: \rho > 0$`] }
      ],
      c: [
        [R`$\rho$`, R`$\rho$`, "Cyfernod cydberthyniad y boblogaeth", "Population correlation coefficient"],
        ["Prawf cydberthyniad", "Correlation test", R`$H_0: \rho = 0$`, R`$H_0: \rho = 0$`]
      ]
    },
    // ---------------- Hafaliadau differol / Differential equations ----------------
    {
      id: "trigcontext", sec: "de", cy: "Trigonometreg mewn cyd-destun", en: "Trigonometry in context",
      n: [
        [R`Mae mudiant tonnau (llanw, sain, olwyn fawr) yn aml yn $y = A + B\sin(\omega t)$. Gwerth mwyaf $A + B$, lleiaf $A - B$, cyfnod $\dfrac{2\pi}{\omega}$.`, R`Wave motion (tides, sound, a big wheel) is often $y = A + B\sin(\omega t)$. Maximum $A + B$, minimum $A - B$, period $\dfrac{2\pi}{\omega}$.`],
        [R`Defnyddiwch **radianau** pan fo $t$ y tu mewn i'r ffwythiant trig.`, R`Use **radians** when $t$ is inside the trig function.`],
        [R`**Cydrannu fectorau:** grym $F$ ar ongl $\theta$: $F\cos\theta$ ar hyd, $F\sin\theta$ ar draws.`, R`**Resolving vectors:** force $F$ at angle $\theta$: $F\cos\theta$ along, $F\sin\theta$ across.`]
      ],
      q: [
        { id: "q-tc-1", m: 4, q: [R`Uchder y llanw yw $h = 5 + 3\sin(0.5t)$ m, $t$ mewn oriau. Darganfyddwch yr uchder mwyaf, yr amser cyntaf mae'n digwydd (2 le degol), a'r cyfnod (2 le degol).`, R`The tide height is $h = 5 + 3\sin(0.5t)$ m, $t$ in hours. Find the greatest height, the first time it happens (2 decimal places), and the period (2 decimal places).`], a: [["Mwyaf|Max", 8], ["$t =$", 3.14, 0.005], ["Cyfnod|Period", 12.57, 0.005]],
          h: R`$\sin(0.5t) = 1$ pan/when $0.5t = \tfrac{\pi}{2}$`, s: [R`$5 + 3 = 8$ m`, R`$0.5t = \tfrac{\pi}{2} \Rightarrow t = \pi \approx 3.14$`, R`$\dfrac{2\pi}{0.5} = 4\pi \approx 12.57$`] },
        { id: "q-tc-2", m: 2, q: [R`Mae grym $50$ N yn gweithredu ar $40°$ i'r llorwedd. Darganfyddwch y gydran lorweddol (2 le degol).`, R`A $50$ N force acts at $40°$ to the horizontal. Find the horizontal component (2 decimal places).`], a: [["N", 38.30, 0.005]],
          h: R`$50\cos 40°$`, s: [R`$50\cos 40° \approx 38.30$ N`] }
      ],
      c: [
        [R`Cyfnod $\sin(\omega t)$`, R`Period of $\sin(\omega t)$`, R`$\dfrac{2\pi}{\omega}$`, R`$\dfrac{2\pi}{\omega}$`],
        [R`Uchafswm $A + B\sin(\omega t)$`, R`Max of $A + B\sin(\omega t)$`, R`$A + B$`, R`$A + B$`]
      ]
    },
    {
      id: "formde", sec: "de", cy: "Ffurfio hafaliadau differol", en: "Forming differential equations",
      n: [
        [R`"Cyfradd newid $N$" = $\dfrac{dN}{dt}$. "Mewn cyfrannedd â" = $= k \times$. "Yn lleihau" = arwydd minws.`, R`"Rate of change of $N$" = $\dfrac{dN}{dt}$. "Proportional to" = $= k \times$. "Decreasing" = a minus sign.`],
        [R`Enghreifftiau: twf poblogaeth $\dfrac{dN}{dt} = kN$; oeri $\dfrac{dT}{dt} = -k(T - T_0)$; pris a galw, cinemateg $\dfrac{dv}{dt} = $ ….`, R`Examples: population growth $\dfrac{dN}{dt} = kN$; cooling $\dfrac{dT}{dt} = -k(T - T_0)$; price and demand, kinematics $\dfrac{dv}{dt} = $ ….`],
        [R`Twf esbonyddol: $k > 0$. Dadfeiliad esbonyddol: $k < 0$ (neu $-k$ gyda $k > 0$).`, R`Exponential growth: $k > 0$. Exponential decay: $k < 0$ (or $-k$ with $k > 0$).`]
      ],
      q: [
        { id: "q-fd-1", m: 1, q: [R`Mae tymheredd $T$ te yn gostwng ar gyfradd sydd mewn cyfrannedd â'r gwahaniaeth rhwng $T$ a thymheredd yr ystafell, $20°$C. Pa hafaliad?`, R`The temperature $T$ of tea falls at a rate proportional to the difference between $T$ and room temperature, $20°$C. Which equation?`],
          o: [[R`$\dfrac{dT}{dt} = -k(T - 20)$`, R`$\dfrac{dT}{dt} = -k(T - 20)$`], [R`$\dfrac{dT}{dt} = kT$`, R`$\dfrac{dT}{dt} = kT$`], [R`$\dfrac{dT}{dt} = -20k$`, R`$\dfrac{dT}{dt} = -20k$`]], k: 0,
          h: [R`Y gwahaniaeth yw $T - 20$; mae'n gostwng.`, R`The difference is $T - 20$; it is falling.`], s: [R`$\dfrac{dT}{dt} = -k(T - 20)$, $k > 0$`] },
        { id: "q-fd-2", m: 1, q: [R`Mae pris $P$ yn cynyddu ar gyfradd mewn cyfrannedd ag ail isradd $P$. Pa hafaliad?`, R`A price $P$ increases at a rate proportional to the square root of $P$. Which equation?`],
          o: [[R`$\dfrac{dP}{dt} = k\sqrt{P}$`, R`$\dfrac{dP}{dt} = k\sqrt{P}$`], [R`$\dfrac{dP}{dt} = kP^2$`, R`$\dfrac{dP}{dt} = kP^2$`], [R`$P = k\sqrt{t}$`, R`$P = k\sqrt{t}$`]], k: 0,
          h: R`$\dfrac{dP}{dt} = k \times \ldots$`, s: [R`$\dfrac{dP}{dt} = k\sqrt{P}$`] },
        { id: "q-fd-3", m: 2, q: [R`Mae poblogaeth yn tyfu ar gyfradd mewn cyfrannedd â'i maint. Pan fo $N = 200$, mae'n tyfu $10$ yr awr. Darganfyddwch $k$.`, R`A population grows at a rate proportional to its size. When $N = 200$, it grows by $10$ per hour. Find $k$.`], a: [["$k =$", 0.05, 0.0001]],
          h: R`$10 = k \times 200$`, s: [R`$k = \dfrac{10}{200} = 0.05$`] }
      ],
      c: [
        ["Mewn cyfrannedd â $N$", "Proportional to $N$", R`$\dfrac{dN}{dt} = kN$`, R`$\dfrac{dN}{dt} = kN$`],
        ["Deddf oeri", "Cooling law", R`$\dfrac{dT}{dt} = -k(T - T_0)$`, R`$\dfrac{dT}{dt} = -k(T - T_0)$`]
      ]
    },
    {
      id: "diffeq", sec: "de", cy: "Datrys hafaliadau differol", en: "Solving differential equations",
      n: [
        [R`**Gwahanu newidynnau:** $\dfrac{dy}{dx} = f(x)g(y) \Rightarrow \displaystyle\int \frac{1}{g(y)}dy = \int f(x)\,dx$.`, R`**Separating variables:** $\dfrac{dy}{dx} = f(x)g(y) \Rightarrow \displaystyle\int \frac{1}{g(y)}dy = \int f(x)\,dx$.`],
        [R`$\dfrac{dN}{dt} = kN \Rightarrow \ln N = kt + c \Rightarrow N = Ae^{kt}$. Defnyddiwch yr amodau cychwynnol i ddarganfod $A$: dyma'r **datrysiad arbennig**.`, R`$\dfrac{dN}{dt} = kN \Rightarrow \ln N = kt + c \Rightarrow N = Ae^{kt}$. Use initial conditions to find $A$: this is the **particular solution**.`],
        [R`Dehonglwch: beth sy'n digwydd wrth i $t \to \infty$? A yw'r model yn realistig yn y tymor hir?`, R`Interpret: what happens as $t \to \infty$? Is the model realistic in the long term?`]
      ],
      q: [
        { id: "q-de-1", m: 4, q: [R`Mae poblogaeth yn bodloni $\dfrac{dN}{dt} = 0.5N$, gydag $N = 500$ pan fo $t = 0$. Darganfyddwch $N$ pan fo $t = 4$, i'r cyfanrif agosaf.`, R`A population satisfies $\dfrac{dN}{dt} = 0.5N$, with $N = 500$ when $t = 0$. Find $N$ when $t = 4$, to the nearest whole number.`], a: [["$N =$", 3695, 0.5]],
          h: R`$N = 500e^{0.5t}$`, s: [R`$N = 500e^{2} \approx 3694.5$`, R`$\approx 3695$`] },
        { id: "q-de-2", m: 4, q: [R`Mae cyflymder gronyn yn bodloni $\dfrac{dv}{dt} = -0.2v$, gyda $v = 20$ pan fo $t = 0$. Darganfyddwch $v$ pan fo $t = 5$, yn gywir i 2 le degol.`, R`A particle's velocity satisfies $\dfrac{dv}{dt} = -0.2v$, with $v = 20$ when $t = 0$. Find $v$ when $t = 5$, correct to 2 decimal places.`], a: [["$v =$", 7.36, 0.005]],
          h: R`$v = 20e^{-0.2t}$`, s: [R`$v = 20e^{-1} \approx 7.36$`] },
        { id: "q-de-3", m: 5, q: [R`Mae $\dfrac{dT}{dt} = -0.1(T - 20)$ a $T = 90$ pan fo $t = 0$. Darganfyddwch $T$ pan fo $t = 10$ (2 le degol) a gwerth $T$ yn y tymor hir.`, R`$\dfrac{dT}{dt} = -0.1(T - 20)$ and $T = 90$ when $t = 0$. Find $T$ when $t = 10$ (2 decimal places) and the long-term value of $T$.`], a: [["$T(10)$", 45.75, 0.005], ["Tymor hir|Long term", 20]],
          h: R`$\displaystyle\int \frac{dT}{T - 20} = \int -0.1\,dt$`, s: [R`$\ln(T - 20) = -0.1t + c \Rightarrow T = 20 + Ae^{-0.1t}$`, R`$A = 70$`, R`$T(10) = 20 + 70e^{-1} \approx 45.75$`, R`$t \to \infty$: $T \to 20$`] }
      ],
      c: [
        [R`$\dfrac{dN}{dt} = kN$`, R`$\dfrac{dN}{dt} = kN$`, R`$N = N_0e^{kt}$`, R`$N = N_0e^{kt}$`],
        ["Datrysiad arbennig", "Particular solution", "Datrysiad gyda'r cysonyn wedi'i ddarganfod", "Solution with the constant found"]
      ]
    },
    // ---------------- Mecaneg / Mechanics ----------------
    {
      id: "veckin", sec: "mech", cy: "Cinemateg fector", en: "Vector kinematics",
      n: [
        [R`Mae suvat yn gweithio gyda fectorau: $\mathbf{v} = \mathbf{u} + \mathbf{a}t$, $\;\mathbf{r} = \mathbf{r}_0 + \mathbf{u}t + \tfrac{1}{2}\mathbf{a}t^2$.`, R`suvat works with vectors: $\mathbf{v} = \mathbf{u} + \mathbf{a}t$, $\;\mathbf{r} = \mathbf{r}_0 + \mathbf{u}t + \tfrac{1}{2}\mathbf{a}t^2$.`],
        [R`**Calcwlws:** differwch neu integrwch bob cydran ar wahân: $\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$, $\mathbf{a} = \dfrac{d\mathbf{v}}{dt}$.`, R`**Calculus:** differentiate or integrate each component separately: $\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$, $\mathbf{a} = \dfrac{d\mathbf{v}}{dt}$.`],
        [R`**Buanedd** $= |\mathbf{v}|$. Cyfeiriad: $\tan^{-1}$ y cydrannau.`, R`**Speed** $= |\mathbf{v}|$. Direction: $\tan^{-1}$ of the components.`]
      ],
      q: [
        { id: "q-proj-2", m: 3, q: [R`Mae $\mathbf{r} = (t^2 + 1)\mathbf{i} + (4t - 3)\mathbf{j}$. Darganfyddwch fuanedd y gronyn pan fo $t = 1.5$.`, R`$\mathbf{r} = (t^2 + 1)\mathbf{i} + (4t - 3)\mathbf{j}$. Find the speed of the particle when $t = 1.5$.`], a: [["", 5]],
          h: R`$\mathbf{v} = 2t\,\mathbf{i} + 4\mathbf{j}$`, s: [R`$\mathbf{v} = 3\mathbf{i} + 4\mathbf{j}$`, R`$|\mathbf{v}| = 5$ m s$^{-1}$`] },
        { id: "q-vk-1", m: 3, q: [R`Mae gronyn yn dechrau yn $2\mathbf{i} + \mathbf{j}$ gyda $\mathbf{u} = 3\mathbf{i} - 2\mathbf{j}$ ac $\mathbf{a} = \mathbf{i} + 2\mathbf{j}$. Darganfyddwch ei safle pan fo $t = 2$ fel $p\mathbf{i} + q\mathbf{j}$.`, R`A particle starts at $2\mathbf{i} + \mathbf{j}$ with $\mathbf{u} = 3\mathbf{i} - 2\mathbf{j}$ and $\mathbf{a} = \mathbf{i} + 2\mathbf{j}$. Find its position when $t = 2$ as $p\mathbf{i} + q\mathbf{j}$.`], a: [["$p =$", 10], ["$q =$", 1]],
          h: R`$\mathbf{r} = \mathbf{r}_0 + \mathbf{u}t + \tfrac{1}{2}\mathbf{a}t^2$`, s: [R`$(2\mathbf{i} + \mathbf{j}) + (6\mathbf{i} - 4\mathbf{j}) + (2\mathbf{i} + 4\mathbf{j})$`, R`$= 10\mathbf{i} + \mathbf{j}$`] },
        { id: "q-vk-2", m: 3, q: [R`Mae $\mathbf{v} = 3t^2\mathbf{i} + (4 - 2t)\mathbf{j}$. Darganfyddwch faint y cyflymiad pan fo $t = 1$ (2 le degol).`, R`$\mathbf{v} = 3t^2\mathbf{i} + (4 - 2t)\mathbf{j}$. Find the magnitude of the acceleration when $t = 1$ (2 decimal places).`], a: [["", 6.32, 0.005]],
          h: R`$\mathbf{a} = 6t\,\mathbf{i} - 2\mathbf{j}$`, s: [R`$\mathbf{a} = 6\mathbf{i} - 2\mathbf{j}$`, R`$\sqrt{36 + 4} = \sqrt{40} \approx 6.32$`] }
      ],
      c: [
        [R`$\mathbf{v}$ o $\mathbf{r}$`, R`$\mathbf{v}$ from $\mathbf{r}$`, "Differu pob cydran", "Differentiate each component"],
        ["Buanedd", "Speed", R`$|\mathbf{v}|$`, R`$|\mathbf{v}|$`]
      ]
    },
    {
      id: "projectiles", sec: "mech", cy: "Taflegrau", en: "Projectiles",
      n: [
        [R`Rhannwch y cyflymder cychwynnol: **llorweddol** $u\cos\theta$ (cyson, dim cyflymiad), **fertigol** $u\sin\theta$ (cyflymiad $-g$). Dim gwrthiant aer.`, R`Split the initial velocity: **horizontal** $u\cos\theta$ (constant, no acceleration), **vertical** $u\sin\theta$ (acceleration $-g$). No air resistance.`],
        [R`Amser hedfan $= \dfrac{2u\sin\theta}{g}$, uchder mwyaf $= \dfrac{u^2\sin^2\theta}{2g}$, pellter llorweddol $= \dfrac{u^2\sin 2\theta}{g}$ (mwyaf ar $45°$: $\dfrac{u^2}{g}$).`, R`Time of flight $= \dfrac{2u\sin\theta}{g}$, greatest height $= \dfrac{u^2\sin^2\theta}{2g}$, horizontal distance $= \dfrac{u^2\sin 2\theta}{g}$ (max at $45°$: $\dfrac{u^2}{g}$).`],
        [R`**Hafaliad y llwybr:** $y = x\tan\theta - \dfrac{gx^2}{2u^2\cos^2\theta}$. Buanedd ar unrhyw bwynt: $\sqrt{v_x^2 + v_y^2}$.`, R`**Path equation:** $y = x\tan\theta - \dfrac{gx^2}{2u^2\cos^2\theta}$. Speed at any point: $\sqrt{v_x^2 + v_y^2}$.`]
      ],
      q: [
        { id: "q-proj-1", m: 5, q: [R`Mae pêl yn cael ei chicio o'r llawr ar $20$ m s$^{-1}$ ar $30°$ i'r llorwedd. Darganfyddwch yr amser hedfan, yr uchder mwyaf a'r pellter llorweddol a deithir (2 le degol).`, R`A ball is kicked from the ground at $20$ m s$^{-1}$ at $30°$ to the horizontal. Find the time of flight, the greatest height and the horizontal distance travelled (2 decimal places).`], a: [["Amser|Time", 2.04, 0.005], ["Uchder|Height", 5.10, 0.005], ["Pellter llorweddol / m|Horizontal distance / m", 35.35, 0.005]],
          h: R`$u\sin\theta = 10$, $u\cos\theta = 10\sqrt{3}$`, s: [R`$t = \dfrac{2 \times 10}{9.8} \approx 2.04$ s`, R`$H = \dfrac{10^2}{2 \times 9.8} \approx 5.10$ m`, R`$x = 10\sqrt{3} \times 2.0408 \approx 35.35$ m`] },
        { id: "q-pj-1", m: 5, q: [R`Mae carreg yn cael ei thaflu'n llorweddol ar $15$ m s$^{-1}$ o ben clogwyn $19.6$ m o uchder. Darganfyddwch yr amser i daro'r môr, y pellter llorweddol, a'r buanedd wrth daro (2 le degol).`, R`A stone is thrown horizontally at $15$ m s$^{-1}$ from the top of a $19.6$ m cliff. Find the time to hit the sea, the horizontal distance, and the speed on impact (2 decimal places).`], a: [["$t =$", 2, 0.005], ["Pellter|Distance", 30, 0.01], ["Buanedd|Speed", 24.68, 0.005]],
          h: [R`Fertigol: $u = 0$, $s = 19.6$.`, R`Vertical: $u = 0$, $s = 19.6$.`], s: [R`$19.6 = 4.9t^2 \Rightarrow t = 2$ s`, R`$15 \times 2 = 30$ m`, R`$v_y = 19.6$; $\sqrt{15^2 + 19.6^2} \approx 24.68$ m s$^{-1}$`] },
        { id: "q-pj-2", m: 2, q: [R`Darganfyddwch y pellter llorweddol mwyaf y gall taflegryn â buanedd $28$ m s$^{-1}$ ei deithio ar dir gwastad.`, R`Find the greatest horizontal distance a projectile with speed $28$ m s$^{-1}$ can travel on level ground.`], a: [["", 80, 0.01]],
          h: R`$\theta = 45°$: $\dfrac{u^2}{g}$`, s: [R`$\dfrac{28^2}{9.8} = 80$ m`] }
      ],
      c: [
        ["Cydran lorweddol", "Horizontal component", R`$u\cos\theta$, cyson`, R`$u\cos\theta$, constant`],
        ["Amser hedfan", "Time of flight", R`$\dfrac{2u\sin\theta}{g}$`, R`$\dfrac{2u\sin\theta}{g}$`],
        ["Amrediad mwyaf", "Maximum range", R`$\dfrac{u^2}{g}$ ar $45°$`, R`$\dfrac{u^2}{g}$ at $45°$`]
      ]
    },
    {
      id: "equilibrium", sec: "mech", cy: "Cydrannu grymoedd a chydbwysedd", en: "Resolving forces and equilibrium",
      n: [
        [R`**Cydrannu:** rhannwch bob grym yn ddwy gydran berpendicwlar (fel arfer llorweddol a fertigol, neu ar hyd ac ar draws plân).`, R`**Resolving:** split each force into two perpendicular components (usually horizontal and vertical, or along and across a plane).`],
        [R`**Cydbwysedd:** swm y cydrannau ym mhob cyfeiriad $= 0$. **Ail ddeddf mewn 2D:** $\sum F_x = ma_x$, $\sum F_y = ma_y$.`, R`**Equilibrium:** the components in each direction sum to $0$. **Second law in 2D:** $\sum F_x = ma_x$, $\sum F_y = ma_y$.`]
      ],
      q: [
        { id: "q-eq-1", m: 5, q: [R`Mae màs $5$ kg yn hongian ar linyn. Mae grym llorweddol $P$ yn ei dynnu fel bod y llinyn ar $30°$ i'r fertigol. Darganfyddwch y tyniant a $P$ (2 le degol).`, R`A $5$ kg mass hangs on a string. A horizontal force $P$ pulls it so that the string is at $30°$ to the vertical. Find the tension and $P$ (2 decimal places).`], a: [["$T =$", 56.58, 0.005], ["$P =$", 28.29, 0.005]],
          h: [R`Fertigol: $T\cos 30° = 5g$. Llorweddol: $T\sin 30° = P$.`, R`Vertical: $T\cos 30° = 5g$. Horizontal: $T\sin 30° = P$.`], s: [R`$T = \dfrac{49}{\cos 30°} \approx 56.58$ N`, R`$P = 56.58 \sin 30° \approx 28.29$ N`] },
        { id: "q-eq-2", m: 3, q: [R`Mae tri grym mewn cydbwysedd: $(3\mathbf{i} + 5\mathbf{j})$ N, $(-7\mathbf{i} + 2\mathbf{j})$ N ac $\mathbf{F}$. Darganfyddwch $\mathbf{F} = p\mathbf{i} + q\mathbf{j}$.`, R`Three forces are in equilibrium: $(3\mathbf{i} + 5\mathbf{j})$ N, $(-7\mathbf{i} + 2\mathbf{j})$ N and $\mathbf{F}$. Find $\mathbf{F} = p\mathbf{i} + q\mathbf{j}$.`], a: [["$p =$", 4], ["$q =$", -7]],
          h: R`$\mathbf{F} = -(\text{swm/sum})$`, s: [R`$(3 - 7)\mathbf{i} + (5 + 2)\mathbf{j} = -4\mathbf{i} + 7\mathbf{j}$`, R`$\mathbf{F} = 4\mathbf{i} - 7\mathbf{j}$`] }
      ],
      c: [
        ["Cydbwysedd", "Equilibrium", "Grym cydeffaith sero", "Zero resultant force"],
        ["Cydrannu", "Resolving", R`$F\cos\theta$ a $F\sin\theta$`, R`$F\cos\theta$ and $F\sin\theta$`]
      ]
    },
    {
      id: "friction", sec: "mech", cy: "Ffrithiant", en: "Friction",
      n: [
        [R`Mae ffrithiant yn gwrthwynebu mudiant (neu fudiant posibl). Model: $F \leq \mu R$, lle $\mu$ yw'r **cyfernod ffrithiant** a $R$ yr adwaith normal.`, R`Friction opposes motion (or possible motion). Model: $F \leq \mu R$, where $\mu$ is the **coefficient of friction** and $R$ the normal reaction.`],
        [R`**Ffrithiant cyfyngol:** $F = \mu R$ pan fo'r gwrthrych yn symud neu **ar fin** symud. Os yw'n llonydd, dim ond y ffrithiant sydd ei angen sy'n gweithredu.`, R`**Limiting friction:** $F = \mu R$ when the object is moving or **about to** move. If it's at rest, only the friction needed acts.`],
        [R`**Arwyneb llyfn:** dim ffrithiant. **Arwyneb garw:** mae ffrithiant.`, R`**Smooth surface:** no friction. **Rough surface:** friction acts.`]
      ],
      q: [
        { id: "q-for2-1", m: 3, q: [R`Mae bloc $5$ kg ar fwrdd garw ($\mu = 0.3$) yn cael ei dynnu gan rym llorweddol $20$ N. Darganfyddwch y cyflymiad.`, R`A $5$ kg block on a rough table ($\mu = 0.3$) is pulled by a horizontal force of $20$ N. Find the acceleration.`], a: [["$a =$", 1.06, 0.005]],
          h: R`$F = 0.3 \times 5g = 14.7$ N`, s: [R`$20 - 14.7 = 5a$`, R`$a = 1.06$ m s$^{-2}$`] },
        { id: "q-fr-1", m: 2, q: [R`Mae bloc $10$ kg ar arwyneb garw llorweddol, $\mu = 0.4$. Pa rym llorweddol sydd ei angen i'w wneud ar fin symud?`, R`A $10$ kg block is on a rough horizontal surface, $\mu = 0.4$. What horizontal force is needed to make it about to move?`], a: [["N", 39.2, 0.01]],
          h: R`$\mu R = 0.4 \times 10g$`, s: [R`$0.4 \times 98 = 39.2$ N`] },
        { id: "q-fr-2", m: 2, q: [R`Mae bloc $8$ kg ar arwyneb garw llorweddol ($\mu = 0.5$) yn cael ei wthio gan $20$ N. Mae'n aros yn llonydd. Beth yw'r grym ffrithiant?`, R`An $8$ kg block on a rough horizontal surface ($\mu = 0.5$) is pushed with $20$ N. It stays at rest. What is the friction force?`], a: [["N", 20]],
          h: [R`Y ffrithiant mwyaf yw $39.2$ N, ond dim ond yr hyn sydd ei angen sy'n gweithredu.`, R`Max friction is $39.2$ N, but only what's needed acts.`], s: [[R`$20 < 39.2$, felly mae'n llonydd ac mae $F = 20$ N (cydbwysedd).`], [R`$20 < 39.2$, so it stays at rest and $F = 20$ N (equilibrium).`]] }
      ],
      c: [
        ["Ffrithiant", "Friction", R`$F \leq \mu R$`, R`$F \leq \mu R$`],
        ["Ffrithiant cyfyngol", "Limiting friction", R`$F = \mu R$ (symud neu ar fin symud)`, R`$F = \mu R$ (moving or about to move)`]
      ]
    },
    {
      id: "inclines", sec: "mech", cy: "Planau ar oledd a phwlïau", en: "Inclined planes and pulleys",
      n: [
        [R`Ar blân ar ongl $\theta$: cydrannwch **ar hyd** ac **ar draws** y plân. Cydran y pwysau i lawr y plân $= mg\sin\theta$; ar draws $= mg\cos\theta$, felly $R = mg\cos\theta$ (os nad oes grymoedd eraill ar draws).`, R`On a plane at angle $\theta$: resolve **along** and **perpendicular to** the plane. Weight component down the plane $= mg\sin\theta$; perpendicular $= mg\cos\theta$, so $R = mg\cos\theta$ (with no other perpendicular forces).`],
        [R`Ar blân garw: $F = \mu mg\cos\theta$ wrth symud. Ar fin llithro heb rymoedd eraill: $\mu = \tan\theta$.`, R`On a rough plane: $F = \mu mg\cos\theta$ when moving. About to slip with no other forces: $\mu = \tan\theta$.`],
        [R`**Pwli ar ben plân:** $F = ma$ ar gyfer y gronyn ar y plân (ar hyd y plân) a'r gronyn sy'n hongian (fertigol), yna adio.`, R`**Pulley at the top of a plane:** $F = ma$ for the particle on the plane (along the plane) and the hanging particle (vertical), then add.`]
      ],
      q: [
        { id: "q-for2-2", m: 4, q: [R`Mae gronyn yn llithro i lawr plân garw ar $30°$ gyda $\mu = 0.2$. Darganfyddwch y cyflymiad (2 le degol).`, R`A particle slides down a rough plane at $30°$ with $\mu = 0.2$. Find the acceleration (2 decimal places).`], a: [["$a =$", 3.20, 0.005]],
          h: R`$a = g(\sin 30° - 0.2\cos 30°)$`, s: [R`$mg\sin 30° - 0.2\,mg\cos 30° = ma$`, R`$a = 9.8(0.5 - 0.1732) \approx 3.20$ m s$^{-2}$`] },
        { id: "q-inc-1", m: 6, q: [R`Mae gronyn $4$ kg ar blân llyfn ar $30°$, wedi'i gysylltu dros bwli ar ben y plân â gronyn $6$ kg sy'n hongian. Darganfyddwch y cyflymiad a'r tyniant (2 le degol).`, R`A $4$ kg particle on a smooth plane at $30°$ is connected over a pulley at the top of the plane to a hanging $6$ kg particle. Find the acceleration and the tension (2 decimal places).`], a: [["$a =$", 3.92, 0.005], ["$T =$", 35.28, 0.005]],
          h: [R`Ar y plân: $T - 4g\sin 30° = 4a$. Yn hongian: $6g - T = 6a$.`, R`On the plane: $T - 4g\sin 30° = 4a$. Hanging: $6g - T = 6a$.`], s: [R`$6g - 2g = 10a \Rightarrow a = 3.92$ m s$^{-2}$`, R`$T = 6(9.8 - 3.92) = 35.28$ N`] },
        { id: "q-inc-2", m: 2, q: [R`Mae bloc ar blân garw ar $20°$ ar fin llithro. Darganfyddwch $\mu$ (3 lle degol).`, R`A block on a rough plane at $20°$ is about to slip. Find $\mu$ (3 decimal places).`], a: [[R`$\mu =$`, 0.364, 0.0005]],
          h: R`$\mu = \tan\theta$`, s: [R`$mg\sin 20° = \mu\,mg\cos 20°$`, R`$\mu = \tan 20° \approx 0.364$`] }
      ],
      c: [
        ["Adwaith ar blân ar oledd", "Reaction on an inclined plane", R`$mg\cos\theta$`, R`$mg\cos\theta$`],
        ["Cydran i lawr y plân", "Component down the plane", R`$mg\sin\theta$`, R`$mg\sin\theta$`],
        ["Ar fin llithro", "About to slip", R`$\mu = \tan\theta$`, R`$\mu = \tan\theta$`]
      ]
    },
    {
      id: "moments", sec: "mech", cy: "Momentau", en: "Moments",
      n: [
        [R`**Moment** grym o amgylch pwynt $=$ grym $\times$ pellter perpendicwlar. Uned: **N m**.`, R`**Moment** of a force about a point $=$ force $\times$ perpendicular distance. Unit: **N m**.`],
        [R`Mewn cydbwysedd: (1) swm y grymoedd i fyny $=$ swm y grymoedd i lawr; (2) momentau clocwedd $=$ momentau gwrthglocwedd o amgylch **unrhyw** bwynt.`, R`In equilibrium: (1) total upward force $=$ total downward force; (2) clockwise moments $=$ anticlockwise moments about **any** point.`],
        [R`Mae pwysau rhoden **unffurf** yn gweithredu yn ei chanol. Cymerwch fomentau o amgylch pwynt lle mae grym anhysbys i'w ddileu. "Ar fin troi" = mae'r adwaith yn y cynhalydd arall yn sero.`, R`A **uniform** rod's weight acts at its centre. Take moments about a point where an unknown force acts to eliminate it. "About to tilt" = the reaction at the other support is zero.`]
      ],
      q: [
        { id: "q-mom-1", m: 4, q: [R`Mae trawst unffurf $AB$, $4$ m o hyd a màs $20$ kg, ar ddau gynhalydd yn $A$ a $B$. Mae plentyn $30$ kg yn sefyll $1$ m o $A$. Darganfyddwch y grymoedd adwaith yn $A$ a $B$.`, R`A uniform beam $AB$, $4$ m long with mass $20$ kg, rests on supports at $A$ and $B$. A $30$ kg child stands $1$ m from $A$. Find the reaction forces at $A$ and $B$.`], a: [[R`$R_A =$`, 318.5, 0.05], [R`$R_B =$`, 171.5, 0.05]],
          h: R`$4R_B = 20g \times 2 + 30g \times 1$`, s: [R`$4R_B = 70g \Rightarrow R_B = 171.5$ N`, R`$R_A = 50g - 171.5 = 318.5$ N`] },
        { id: "q-mom-2", m: 2, q: [R`Ar si-so ysgafn, mae plentyn $30$ kg yn eistedd $2$ m o'r colyn. Pa mor bell o'r colyn mae'n rhaid i blentyn $40$ kg eistedd ar yr ochr arall i'w gydbwyso?`, R`On a light see-saw, a $30$ kg child sits $2$ m from the pivot. How far from the pivot must a $40$ kg child sit on the other side to balance it?`], a: [["m", 1.5, 0.001]],
          h: R`$30g \times 2 = 40g \times d$`, s: [R`$d = \dfrac{60}{40} = 1.5$ m`] },
        { id: "q-mom-3", m: 4, q: [R`Mae rhoden unffurf $AB$, $6$ m o hyd a màs $12$ kg, yn gorffwys ar gynalyddion $C$ a $D$, $1$ m a $4$ m o $A$. Darganfyddwch yr adweithiau yn $C$ a $D$.`, R`A uniform rod $AB$, $6$ m long with mass $12$ kg, rests on supports $C$ and $D$, $1$ m and $4$ m from $A$. Find the reactions at $C$ and $D$.`], a: [[R`$R_C =$`, 39.2, 0.01], [R`$R_D =$`, 78.4, 0.01]],
          h: [R`Mae'r pwysau yn gweithredu $3$ m o $A$. Momentau o amgylch $C$.`, R`The weight acts $3$ m from $A$. Moments about $C$.`], s: [R`$3R_D = 12g \times 2 \Rightarrow R_D = 8g = 78.4$ N`, R`$R_C = 12g - 78.4 = 39.2$ N`] },
        { id: "q-mom-4", m: 1, q: [R`Beth yw uned moment?`, R`What is the unit of a moment?`],
          o: [["N m", "N m"], [R`N m$^{-1}$`, R`N m$^{-1}$`], ["kg m", "kg m"]], k: 0,
          h: [R`grym × pellter`, R`force × distance`], s: [R`N $\times$ m = N m`] }
      ],
      c: [
        ["Moment", "Moment", "Grym × pellter perpendicwlar (N m)", "Force × perpendicular distance (N m)"],
        ["Rhoden unffurf", "Uniform rod", "Pwysau yn y canol", "Weight at the centre"],
        ["Ar fin troi", "About to tilt", "Adwaith y cynhalydd arall = 0", "Other support's reaction = 0"]
      ]
    },
    {
      id: "vectors3d", sec: "mech", cy: "Fectorau 3D", en: "3D vectors",
      n: [
        [R`$a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$: $\mathbf{k}$ yw'r trydydd cyfeiriad. Maint $\sqrt{a^2 + b^2 + c^2}$.`, R`$a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$: $\mathbf{k}$ is the third direction. Magnitude $\sqrt{a^2 + b^2 + c^2}$.`],
        [R`Pellter rhwng pwyntiau: $|\mathbf{b} - \mathbf{a}|$. Mae grymoedd a chinemateg yn gweithio yn union fel 2D, gydag un gydran arall.`, R`Distance between points: $|\mathbf{b} - \mathbf{a}|$. Forces and kinematics work exactly as in 2D, with one more component.`]
      ],
      q: [
        { id: "q-v3-1", m: 2, q: [R`Darganfyddwch $|2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}|$.`, R`Find $|2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}|$.`], a: [["", 7]],
          h: R`$\sqrt{4 + 9 + 36}$`, s: [R`$\sqrt{49} = 7$`] },
        { id: "q-v3-2", m: 2, q: [R`Darganfyddwch y pellter rhwng $(1, 2, 3)$ a $(3, 5, 9)$.`, R`Find the distance between $(1, 2, 3)$ and $(3, 5, 9)$.`], a: [["", 7]],
          h: R`$2\mathbf{i} + 3\mathbf{j} + 6\mathbf{k}$`, s: [R`$\sqrt{4 + 9 + 36} = 7$`] },
        { id: "q-v3-3", m: 2, q: [R`Mae grymoedd $(2\mathbf{i} + \mathbf{j} - 3\mathbf{k})$ N a $(\mathbf{i} - 4\mathbf{j} + 5\mathbf{k})$ N yn gweithredu ar ronyn. Darganfyddwch faint y cydeffaith (2 le degol).`, R`Forces $(2\mathbf{i} + \mathbf{j} - 3\mathbf{k})$ N and $(\mathbf{i} - 4\mathbf{j} + 5\mathbf{k})$ N act on a particle. Find the magnitude of the resultant (2 decimal places).`], a: [["", 4.69, 0.005]],
          h: R`$3\mathbf{i} - 3\mathbf{j} + 2\mathbf{k}$`, s: [R`$\sqrt{9 + 9 + 4} = \sqrt{22} \approx 4.69$ N`] },
        { id: "q-v3-4", m: 3, q: [R`Mae grym $(6\mathbf{i} + 3\mathbf{j} - 6\mathbf{k})$ N yn gweithredu ar ronyn $3$ kg. Darganfyddwch faint y cyflymiad.`, R`A force $(6\mathbf{i} + 3\mathbf{j} - 6\mathbf{k})$ N acts on a $3$ kg particle. Find the magnitude of the acceleration.`], a: [["", 3]],
          h: R`$|\mathbf{F}| = \sqrt{36 + 9 + 36}$`, s: [R`$|\mathbf{F}| = 9$ N`, R`$a = \dfrac{9}{3} = 3$ m s$^{-2}$`] }
      ],
      c: [[R`Maint $a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$`, R`Magnitude of $a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$`, R`$\sqrt{a^2 + b^2 + c^2}$`, R`$\sqrt{a^2 + b^2 + c^2}$`]]
    }
  ]
});
