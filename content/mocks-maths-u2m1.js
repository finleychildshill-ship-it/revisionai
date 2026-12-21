// Mock exam 1, AS Maths Unit 2 (Applied Mathematics A). Same format as mocks-physics.js (see the notes at its top).
// Original questions in WJEC style, not WJEC papers. 75 marks, 1 h 45 min: Section A Statistics (40), Section B Mechanics (35).
// Topics are mixed and uneven, like a real paper (e.g. no sampling-methods question, two on distributions). Take g = 9.8 m s⁻².
// No grade boundaries: we don't invent WJEC figures for Maths.
(() => {
  const R = String.raw;
  (window.MOCKS = window.MOCKS || []).push({
    id: "m2-m1", subj: "maths", unit: "u2", as: true, mins: 105, kit: ["pen", "paper", "calc", "formula", "tables"], total: 75,
    t: ["Arholiad ffug 1: UG Uned 2, Mathemateg Gymhwysol A", "Mock exam 1: AS Unit 2, Applied Mathematics A"],
    qs: [
      // ===================== SECTION A: STATISTICS =====================
      // ===== Q1 (7) Venn diagrams =====
      { topic: "probability", q: [R`**Adran A: Ystadegaeth.** Mae $A$ a $B$ yn ddau ddigwyddiad lle mae $P(A) = 0.45$, $P(B) = 0.3$ a $P(A \cup B) = 0.6$.`, R`**Section A: Statistics.** $A$ and $B$ are two events such that $P(A) = 0.45$, $P(B) = 0.3$ and $P(A \cup B) = 0.6$.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch $P(A \cap B)$.`, R`Find $P(A \cap B)$.`], a: [["P(A ∩ B)", 0.15, 0.001, ""]],
            ms: [[R`$P(A \cap B) = 0.45 + 0.3 - 0.6$`, R`$P(A \cap B) = 0.45 + 0.3 - 0.6$`, 1], [R`$= 0.15$`, R`$= 0.15$`, 1]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Penderfynwch a yw $A$ a $B$ yn annibynnol. Rhowch reswm dros eich ateb.`, R`Determine whether $A$ and $B$ are independent. Give a reason for your answer.`],
            ms: [[R`$P(A) \times P(B) = 0.45 \times 0.3 = 0.135$`, R`$P(A) \times P(B) = 0.45 \times 0.3 = 0.135$`, 1], [R`$0.135 \neq 0.15$, felly nid ydynt yn annibynnol`, R`$0.135 \neq 0.15$, so they are not independent`, 1]] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch y tebygolrwydd bod yn union un o $A$ a $B$ yn digwydd.`, R`Find the probability that exactly one of $A$ and $B$ occurs.`], a: [["tebygolrwydd|probability", 0.45, 0.001, ""]],
            ms: [[R`$P(A \cup B) - P(A \cap B)$ (neu $0.30 + 0.15$)`, R`$P(A \cup B) - P(A \cap B)$ (or $0.30 + 0.15$)`, 1], [R`$= 0.45$`, R`$= 0.45$`, 1]] },
          { l: "(d)", ty: "num", m: 1, q: [R`Mae trydydd digwyddiad, $C$, yn gydanghynhwysol â $A$ ac â $B$, a $P(C) = 0.25$. Darganfyddwch y tebygolrwydd nad oes yr un o $A$, $B$ na $C$ yn digwydd.`, R`A third event, $C$, is mutually exclusive with both $A$ and $B$, and $P(C) = 0.25$. Find the probability that none of $A$, $B$ or $C$ occurs.`],
            a: [["tebygolrwydd|probability", 0.15, 0.001, ""]], ms: [[R`$1 - 0.6 - 0.25 = 0.15$`, R`$1 - 0.6 - 0.25 = 0.15$`, 1]] }] },

      // ===== Q2 (11) Binomial hypothesis test =====
      { topic: "hyptest", q: [R`Mae cwmni hadau yn honni bod $80\%$ o'i hadau tomato yn egino. Mae garddwr yn amau bod y gyfradd yn is na hyn. Mae'n plannu $25$ o hadau, a dewiswyd ar hap, ac mae $16$ ohonynt yn egino.`, R`A seed company claims that $80\%$ of its tomato seeds germinate. A gardener suspects the rate is lower than this. She plants $25$ randomly chosen seeds, and $16$ of them germinate.`],
        p: [
          { l: "(a)", ty: "text", m: 1, q: [R`Ysgrifennwch ragdybiaethau addas i brofi amheuaeth y garddwr.`, R`Write down suitable hypotheses to test the gardener's suspicion.`],
            ms: [[R`$H_0: p = 0.8$, $H_1: p < 0.8$, lle $p$ yw'r tebygolrwydd bod hedyn yn egino`, R`$H_0: p = 0.8$, $H_1: p < 0.8$, where $p$ is the probability that a seed germinates`, 1]] },
          { l: "(b)", ty: "text", m: 4, q: [R`Cyfrifwch y gwerth-$p$ a chwblhewch y prawf ar lefel arwyddocâd $5\%$. Rhowch eich casgliad yn y cyd-destun.`, R`Calculate the $p$-value and complete the test at the $5\%$ significance level. Give your conclusion in context.`],
            ms: [[R`$X \sim B(25, 0.8)$ o dan $H_0$`, R`$X \sim B(25, 0.8)$ under $H_0$`, 1], [R`Gwerth-$p = P(X \leqslant 16) = 0.0468$`, R`$p$-value $= P(X \leqslant 16) = 0.0468$`, 1],
              [R`$0.0468 < 0.05$, felly gwrthod $H_0$`, R`$0.0468 < 0.05$, so reject $H_0$`, 1], [R`Mae tystiolaeth bod llai nag $80\%$ o'r hadau yn egino`, R`There is evidence that fewer than $80\%$ of the seeds germinate`, 1]] },
          { l: "(c)", ty: "text", m: 3, q: [R`Darganfyddwch y rhanbarth critigol ar gyfer y prawf hwn ar lefel arwyddocâd $5\%$.`, R`Find the critical region for this test at the $5\%$ significance level.`],
            ms: [[R`Angen y $c$ mwyaf lle mae $P(X \leqslant c) \leqslant 0.05$`, R`Need the largest $c$ with $P(X \leqslant c) \leqslant 0.05$`, 1], [R`$P(X \leqslant 16) = 0.0468$, $P(X \leqslant 17) = 0.1091$`, R`$P(X \leqslant 16) = 0.0468$, $P(X \leqslant 17) = 0.1091$`, 1], [R`Rhanbarth critigol: $X \leqslant 16$`, R`Critical region: $X \leqslant 16$`, 1]] },
          { l: "(d)", ty: "num", m: 1, q: [R`Ysgrifennwch lefel arwyddocâd wirioneddol y prawf.`, R`Write down the actual significance level of the test.`], a: [["lefel|level", 4.68, 0.02, "%"]],
            ms: [[R`$4.68\%$ (dilyn gwall o (c))`, R`$4.68\%$ (follow through from (c))`, 1]] },
          { l: "(e)", ty: "text", m: 2, q: [R`Esboniwch, yn y cyd-destun hwn, beth fyddai gwall Math I.`, R`Explain, in this context, what a Type I error would be.`],
            ms: [[R`Gwrthod $H_0$ pan mae'n wir`, R`Rejecting $H_0$ when it is true`, 1], [R`h.y. dod i'r casgliad bod llai nag $80\%$ yn egino pan, mewn gwirionedd, mae $80\%$ yn egino`, R`i.e. concluding that fewer than $80\%$ germinate when, in fact, $80\%$ do`, 1]] }] },

      // ===== Q3 (8) Poisson =====
      { topic: "poisson", q: [R`Mae galwadau i linell gymorth yn cyrraedd ar gyfradd gymedrig o $3.5$ ym mhob cyfnod o $15$ munud.`, R`Calls to a helpline arrive at a mean rate of $3.5$ in each $15$-minute period.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Nodwch **ddau** amod sydd eu hangen er mwyn i ddosraniad Poisson fod yn fodel addas ar gyfer nifer y galwadau.`, R`State **two** conditions needed for a Poisson distribution to be a suitable model for the number of calls.`],
            ms: [[R`Mae galwadau'n digwydd yn annibynnol / ar hap`, R`Calls occur independently / at random`, 1], [R`Ar gyfradd gymedrig gyson (ac yn unigol, nid dwy ar yr un pryd)`, R`At a constant mean rate (and singly, not two at the same instant)`, 1]] },
          { l: "(b)", ty: "num", m: 2, q: [R`Cyfrifwch y tebygolrwydd o gael union $5$ galwad mewn cyfnod o $15$ munud.`, R`Calculate the probability of exactly $5$ calls in a $15$-minute period.`], a: [["tebygolrwydd|probability", 0.1322, 0.0005, ""]],
            ms: [[R`$P(X = 5) = \dfrac{e^{-3.5}\,3.5^5}{5!}$`, R`$P(X = 5) = \dfrac{e^{-3.5}\,3.5^5}{5!}$`, 1], [R`$= 0.132$`, R`$= 0.132$`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Cyfrifwch y tebygolrwydd o gael o leiaf $10$ galwad mewn awr.`, R`Calculate the probability of at least $10$ calls in an hour.`], a: [["tebygolrwydd|probability", 0.891, 0.002, ""]],
            ms: [[R`$Y \sim \text{Po}(14)$`, R`$Y \sim \text{Po}(14)$`, 1], [R`$P(Y \geqslant 10) = 1 - P(Y \leqslant 9)$`, R`$P(Y \geqslant 10) = 1 - P(Y \leqslant 9)$`, 1], [R`$= 1 - 0.1094 = 0.891$`, R`$= 1 - 0.1094 = 0.891$`, 1]] },
          { l: "(d)", ty: "text", m: 1, q: [R`Awgrymwch pam efallai na fyddai'r model yn addas ar gyfer nifer y galwadau dros ddiwrnod cyfan.`, R`Suggest why the model might not be suitable for the number of calls over a whole day.`],
            ms: [[R`Mae'n debygol bod y gyfradd yn newid yn ystod y dydd (e.e. prysurach amser cinio, tawel dros nos), felly nid yw'n gyson`, R`The rate is likely to change during the day (e.g. busier at lunchtime, quiet overnight), so it is not constant`, 1]] }] },

      // ===== Q4 (6) A discrete random variable =====
      { topic: "binomialdist", q: [R`Mae gan y newidyn hapol arwahanol $X$ ddosraniad tebygolrwydd $P(X = x) = kx$ ar gyfer $x = 1, 2, 3, 4$.`, R`The discrete random variable $X$ has probability distribution $P(X = x) = kx$ for $x = 1, 2, 3, 4$.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Dangoswch fod $k = 0.1$.`, R`Show that $k = 0.1$.`], a: [["k", 0.1, 0.0001, ""]],
            ms: [[R`$k + 2k + 3k + 4k = 1$`, R`$k + 2k + 3k + 4k = 1$`, 1], [R`$10k = 1$, felly $k = 0.1$`, R`$10k = 1$, so $k = 0.1$`, 1]] },
          { l: "(b)", ty: "num", m: 1, q: [R`Darganfyddwch $P(X \geqslant 3)$.`, R`Find $P(X \geqslant 3)$.`], a: [["P(X ≥ 3)", 0.7, 0.001, ""]], ms: [[R`$0.3 + 0.4 = 0.7$`, R`$0.3 + 0.4 = 0.7$`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Mae dau arsylwad annibynnol o $X$ yn cael eu cymryd. Cyfrifwch y tebygolrwydd bod y ddau arsylwad yn hafal.`, R`Two independent observations of $X$ are taken. Calculate the probability that the two observations are equal.`], a: [["tebygolrwydd|probability", 0.3, 0.001, ""]],
            ms: [[R`$P(\text{hafal}) = \sum P(X = x)^2$`, R`$P(\text{equal}) = \sum P(X = x)^2$`, 1], [R`$0.1^2 + 0.2^2 + 0.3^2 + 0.4^2$`, R`$0.1^2 + 0.2^2 + 0.3^2 + 0.4^2$`, 1], [R`$= 0.30$`, R`$= 0.30$`, 1]] }] },

      // ===== Q5 (8) Correlation, regression and summary statistics =====
      { topic: "correlation", q: [R`Mae athro'n casglu data gan $10$ myfyriwr ar nifer yr oriau o adolygu, $x$, a'r marc mewn prawf, $y$. Cyfernod cydberthyniad moment lluoswm y data yw $0.82$ ac mae hafaliad y llinell atchwel yn $y = 4.2x + 31$. Roedd gwerthoedd $x$ rhwng $2$ a $14$.`, R`A teacher collects data from $10$ students on the number of hours of revision, $x$, and the mark in a test, $y$. The product moment correlation coefficient of the data is $0.82$ and the equation of the regression line is $y = 4.2x + 31$. The values of $x$ were between $2$ and $14$.`],
        p: [
          { l: "(a)", ty: "text", m: 1, q: [R`Dehonglwch raddiant y llinell atchwel yn y cyd-destun.`, R`Interpret the gradient of the regression line in context.`],
            ms: [[R`Am bob awr ychwanegol o adolygu, mae'r marc yn cynyddu $4.2$ marc ar gyfartaledd`, R`For each extra hour of revision, the mark increases by $4.2$ marks on average`, 1]] },
          { l: "(b)", ty: "num", m: 1, q: [R`Amcangyfrifwch farc myfyriwr a adolygodd am $8$ awr.`, R`Estimate the mark of a student who revised for $8$ hours.`], a: [["marc|mark", 64.6, 0.05, ""]],
            ms: [[R`$4.2 \times 8 + 31 = 64.6$`, R`$4.2 \times 8 + 31 = 64.6$`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Mae'r athro'n defnyddio'r llinell i amcangyfrif marc myfyriwr a adolygodd am $25$ awr. Rhowch **ddau** reswm pam nad yw'r amcangyfrif hwn yn ddibynadwy.`, R`The teacher uses the line to estimate the mark of a student who revised for $25$ hours. Give **two** reasons why this estimate is unreliable.`],
            ms: [[R`Allosod yw hyn: mae $25$ y tu allan i amrediad y data ($2$ i $14$)`, R`It is extrapolation: $25$ is outside the range of the data ($2$ to $14$)`, 1], [R`Mae'r model yn rhoi $136$ marc, a allai fod yn fwy na'r marc uchaf posibl / sampl bach o $10$`, R`The model gives $136$ marks, which could exceed the maximum possible mark / small sample of $10$`, 1]] },
          { l: "(d)", ty: "text", m: 1, q: [R`Mae'r athro'n dweud bod y data'n profi bod adolygu mwy yn achosi marciau uwch. Rhowch sylw ar yr honiad hwn.`, R`The teacher says the data prove that more revision causes higher marks. Comment on this claim.`],
            ms: [[R`Nid yw cydberthyniad yn profi achosiaeth; gallai ffactor arall (e.e. cymhelliant) effeithio ar y ddau`, R`Correlation does not prove causation; another factor (e.g. motivation) could affect both`, 1]] },
          { l: "(e)", ty: "num", m: 3, q: [R`Ar gyfer marciau'r $10$ myfyriwr, $\sum y = 312$ a $\sum y^2 = 10\,150$. Cyfrifwch gymedr a gwyriad safonol y marciau.`, R`For the marks of the $10$ students, $\sum y = 312$ and $\sum y^2 = 10\,150$. Calculate the mean and standard deviation of the marks.`],
            a: [["cymedr|mean", 31.2, 0.01, ""], ["gwyriad safonol|standard deviation", 6.45, 0.05, ""]],
            ms: [[R`Cymedr $= 31.2$`, R`Mean $= 31.2$`, 1], [R`$\sigma^2 = \dfrac{10\,150}{10} - 31.2^2 = 41.56$`, R`$\sigma^2 = \dfrac{10\,150}{10} - 31.2^2 = 41.56$`, 1], [R`$\sigma = 6.45$ (derbyn $6.80$ gan ddefnyddio $n - 1$)`, R`$\sigma = 6.45$ (accept $6.80$ using $n - 1$)`, 1]] }] },

      // ===================== SECTION B: MECHANICS =====================
      // ===== Q6 (6) Forces as vectors =====
      { topic: "forcevectors", q: [R`**Adran B: Mecaneg.** Mae gronyn â màs $2$ kg yn ecwilibriwm o dan weithred y grymoedd $\mathbf{F}_1 = (3\mathbf{i} - 2\mathbf{j})$ N, $\mathbf{F}_2 = (p\mathbf{i} + 5\mathbf{j})$ N a $\mathbf{F}_3 = (-7\mathbf{i} + q\mathbf{j})$ N.`, R`**Section B: Mechanics.** A particle of mass $2$ kg is in equilibrium under the action of the forces $\mathbf{F}_1 = (3\mathbf{i} - 2\mathbf{j})$ N, $\mathbf{F}_2 = (p\mathbf{i} + 5\mathbf{j})$ N and $\mathbf{F}_3 = (-7\mathbf{i} + q\mathbf{j})$ N.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Darganfyddwch werthoedd $p$ a $q$.`, R`Find the values of $p$ and $q$.`], a: [["p", 4, 0.001, ""], ["q", -3, 0.001, ""]],
            ms: [[R`Grym cydeffaith $= \mathbf{0}$`, R`Resultant force $= \mathbf{0}$`, 1], [R`$3 + p - 7 = 0$, felly $p = 4$`, R`$3 + p - 7 = 0$, so $p = 4$`, 1], [R`$-2 + 5 + q = 0$, felly $q = -3$`, R`$-2 + 5 + q = 0$, so $q = -3$`, 1]] },
          { l: "(b)", ty: "num", m: 3, q: [R`Mae $\mathbf{F}_3$ yn cael ei dynnu. Darganfyddwch faint cyflymiad y gronyn.`, R`$\mathbf{F}_3$ is removed. Find the magnitude of the acceleration of the particle.`], a: [["cyflymiad|acceleration", 3.81, 0.02, "m s⁻²"]],
            ms: [[R`Grym cydeffaith $= \mathbf{F}_1 + \mathbf{F}_2 = (7\mathbf{i} + 3\mathbf{j})$ N`, R`Resultant force $= \mathbf{F}_1 + \mathbf{F}_2 = (7\mathbf{i} + 3\mathbf{j})$ N`, 1], [R`$\mathbf{a} = (3.5\mathbf{i} + 1.5\mathbf{j})$ m s$^{-2}$`, R`$\mathbf{a} = (3.5\mathbf{i} + 1.5\mathbf{j})$ m s$^{-2}$`, 1], [R`$|\mathbf{a}| = \sqrt{3.5^2 + 1.5^2} = 3.81$ m s$^{-2}$`, R`$|\mathbf{a}| = \sqrt{3.5^2 + 1.5^2} = 3.81$ m s$^{-2}$`, 1]] }] },

      // ===== Q7 (9) Constant acceleration =====
      { topic: "suvat", q: [R`Mae car yn mynd heibio i bostyn $P$ ar ffordd syth gyda buanedd o $8$ m s$^{-1}$. Mae'n cyflymu'n unffurf ar $1.5$ m s$^{-2}$ am $6$ s. Yna mae'n arafu'n unffurf ac yn dod i orffwys ar ôl teithio $50$ m arall.`, R`A car passes a post $P$ on a straight road with speed $8$ m s$^{-1}$. It accelerates uniformly at $1.5$ m s$^{-2}$ for $6$ s. It then decelerates uniformly and comes to rest after travelling a further $50$ m.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Darganfyddwch fuanedd y car ar ddiwedd y cyfnod cyflymu, a'r pellter a deithiodd yn ystod y cyfnod hwn.`, R`Find the speed of the car at the end of the acceleration, and the distance travelled during it.`],
            a: [["buanedd|speed", 17, 0.01, "m s⁻¹"], ["pellter|distance", 75, 0.1, "m"]],
            ms: [[R`$v = 8 + 1.5 \times 6$`, R`$v = 8 + 1.5 \times 6$`, 1], [R`$v = 17$ m s$^{-1}$`, R`$v = 17$ m s$^{-1}$`, 1], [R`$s = 8 \times 6 + \tfrac12 \times 1.5 \times 6^2$`, R`$s = 8 \times 6 + \tfrac12 \times 1.5 \times 6^2$`, 1], [R`$s = 75$ m`, R`$s = 75$ m`, 1]] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch arafiad y car.`, R`Find the deceleration of the car.`], a: [["arafiad|deceleration", 2.89, 0.01, "m s⁻²"]],
            ms: [[R`$0 = 17^2 - 2 \times a \times 50$`, R`$0 = 17^2 - 2 \times a \times 50$`, 1], [R`$a = 2.89$ m s$^{-2}$`, R`$a = 2.89$ m s$^{-2}$`, 1]] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch gyfanswm yr amser o $P$ nes bod y car yn stopio.`, R`Find the total time from $P$ until the car stops.`], a: [["amser|time", 11.9, 0.05, "s"]],
            ms: [[R`Amser arafu $= \dfrac{17}{2.89} = 5.88$ s (neu $\dfrac{2 \times 50}{17}$)`, R`Deceleration time $= \dfrac{17}{2.89} = 5.88$ s (or $\dfrac{2 \times 50}{17}$)`, 1], [R`Cyfanswm $= 11.9$ s`, R`Total $= 11.9$ s`, 1]] },
          { l: "(d)", ty: "text", m: 1, q: [R`Nodwch un dybiaeth rydych wedi'i gwneud wrth fodelu'r car.`, R`State one assumption you have made in modelling the car.`],
            ms: [[R`Mae'r car yn ronyn / mae'r cyflymiad (a'r arafiad) yn hollol gyson`, R`The car is a particle / the acceleration (and deceleration) is exactly constant`, 1]] }] },

      // ===== Q8 (10) Connected particles =====
      { topic: "connected", q: [R`Mae bloc $A$, â màs $4$ kg, yn gorwedd ar fwrdd llorweddol llyfn. Mae wedi'i gysylltu â llinyn ysgafn anestynadwy sy'n mynd dros bwli llyfn ar ymyl y bwrdd i floc $B$, â màs $3$ kg, sy'n hongian yn rhydd $0.8$ m uwchben y llawr. Mae'r system yn cael ei rhyddhau o orffwys.`, R`Block $A$, of mass $4$ kg, lies on a smooth horizontal table. It is attached to a light inextensible string that passes over a smooth pulley at the edge of the table to block $B$, of mass $3$ kg, which hangs freely $0.8$ m above the floor. The system is released from rest.`],
        g: { x: [-2, 60], y: [-38, 14], axes: 0, fixed: 1, H: 250,
          polys: [[[[0, 0], [44, 0], [44, 3], [0, 3]], 3, 0.4], [[[8, 3], [20, 3], [20, 11], [8, 11]], 0, 0.6], [[[44, -22], [52, -22], [52, -14], [44, -14]], 1, 0.6], [[[30, -37], [60, -37], [60, -35], [30, -35]], 3, 0.4], [Array.from({ length: 16 }, (_, i) => [46 + 2 * Math.cos(i * Math.PI / 8), 5 + 2 * Math.sin(i * Math.PI / 8)]), 3, 0.8]],
          lines: [[20, 7, 46, 7, 3], [48, 5, 48, -14, 3], [44, 3, 46, 5, 3], [48, -22, 48, -35, 1, "dash"]],
          txt: [[14, 7, "A", 3], [48, -18, "B", 3], [49.5, -28.5, "0.8 m", 1, "start"]] },
        p: [
          { l: "(a)", ty: "num", m: 5, q: [R`Darganfyddwch gyflymiad y system a'r tyniant yn y llinyn.`, R`Find the acceleration of the system and the tension in the string.`],
            a: [["cyflymiad|acceleration", 4.2, 0.01, "m s⁻²"], ["tyniant|tension", 16.8, 0.05, "N"]],
            ms: [[R`$A$: $T = 4a$`, R`$A$: $T = 4a$`, 1], [R`$B$: $3g - T = 3a$`, R`$B$: $3g - T = 3a$`, 1], [R`Datrys: $7a = 3g$`, R`Solve: $7a = 3g$`, 1], [R`$a = 4.2$ m s$^{-2}$`, R`$a = 4.2$ m s$^{-2}$`, 1], [R`$T = 16.8$ N`, R`$T = 16.8$ N`, 1]] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch fuanedd $B$ wrth iddo daro'r llawr.`, R`Find the speed of $B$ as it hits the floor.`], a: [["buanedd|speed", 2.59, 0.02, "m s⁻¹"]],
            ms: [[R`$v^2 = 0 + 2 \times 4.2 \times 0.8$`, R`$v^2 = 0 + 2 \times 4.2 \times 0.8$`, 1], [R`$v = 2.59$ m s$^{-1}$`, R`$v = 2.59$ m s$^{-1}$`, 1]] },
          { l: "(c)", ty: "text", m: 1, q: [R`Ar ôl i $B$ daro'r llawr, mae $A$ yn parhau i symud ar draws y bwrdd. Disgrifiwch fudiant $A$, gan roi rheswm.`, R`After $B$ hits the floor, $A$ continues to move across the table. Describe the motion of $A$, giving a reason.`],
            ms: [[R`Buanedd cyson ($2.59$ m s$^{-1}$), oherwydd mae'r llinyn yn llac a'r bwrdd yn llyfn, felly nid oes grym llorweddol`, R`Constant speed ($2.59$ m s$^{-1}$), because the string is slack and the table is smooth, so there is no horizontal force`, 1]] },
          { l: "(d)", ty: "text", m: 2, q: [R`Esboniwch sut rydych wedi defnyddio'r ffaith bod y llinyn yn **ysgafn** ac yn **anestynadwy**.`, R`Explain how you have used the fact that the string is **light** and **inextensible**.`],
            ms: [[R`Ysgafn: mae'r tyniant yr un fath drwy'r llinyn i gyd (ar y ddwy ochr i'r pwli)`, R`Light: the tension is the same throughout the string (on both sides of the pulley)`, 1], [R`Anestynadwy: mae gan $A$ a $B$ yr un maint cyflymiad`, R`Inextensible: $A$ and $B$ have the same magnitude of acceleration`, 1]] }] },

      // ===== Q9 (10) Variable acceleration =====
      { topic: "varacc", q: [R`Mae gronyn yn symud ar hyd llinell syth. Ei gyflymder, $v$ m s$^{-1}$, ar amser $t$ eiliad yw $v = 8t - t^2$ ar gyfer $0 \leqslant t \leqslant 8$.`, R`A particle moves along a straight line. Its velocity, $v$ m s$^{-1}$, at time $t$ seconds is $v = 8t - t^2$ for $0 \leqslant t \leqslant 8$.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch gyflymiad y gronyn pan $t = 2$.`, R`Find the acceleration of the particle when $t = 2$.`], a: [["cyflymiad|acceleration", 4, 0.001, "m s⁻²"]],
            ms: [[R`$a = \dfrac{dv}{dt} = 8 - 2t$`, R`$a = \dfrac{dv}{dt} = 8 - 2t$`, 1], [R`$a = 4$ m s$^{-2}$`, R`$a = 4$ m s$^{-2}$`, 1]] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch gyflymder mwyaf y gronyn.`, R`Find the maximum velocity of the particle.`], a: [["cyflymder|velocity", 16, 0.001, "m s⁻¹"]],
            ms: [[R`$8 - 2t = 0$`, R`$8 - 2t = 0$`, 1], [R`$t = 4$`, R`$t = 4$`, 1], [R`$v = 32 - 16 = 16$ m s$^{-1}$`, R`$v = 32 - 16 = 16$ m s$^{-1}$`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Darganfyddwch y pellter a deithiwyd gan y gronyn rhwng $t = 0$ a $t = 8$.`, R`Find the distance travelled by the particle between $t = 0$ and $t = 8$.`], a: [["pellter|distance", 85.3, 0.1, "m"]],
            ms: [[R`$s = \displaystyle\int (8t - t^2)\,dt = 4t^2 - \tfrac13 t^3$`, R`$s = \displaystyle\int (8t - t^2)\,dt = 4t^2 - \tfrac13 t^3$`, 1], [R`Mae $v \geqslant 0$ drwy'r amser, felly pellter $=$ dadleoliad`, R`$v \geqslant 0$ throughout, so distance $=$ displacement`, 1], [R`$256 - \tfrac{512}{3} = \tfrac{256}{3} = 85.3$ m`, R`$256 - \tfrac{512}{3} = \tfrac{256}{3} = 85.3$ m`, 1]] },
          { l: "(d)", ty: "text", m: 2, q: [R`Disgrifiwch fudiant y gronyn pan $t = 8$, gan roi gwerthoedd ei gyflymder a'i gyflymiad.`, R`Describe the motion of the particle when $t = 8$, giving the values of its velocity and acceleration.`],
            ms: [[R`$v = 0$: mae'r gronyn yn llonydd ar unwaith`, R`$v = 0$: the particle is instantaneously at rest`, 1], [R`$a = -8$ m s$^{-2}$, felly mae ar fin symud i'r cyfeiriad dirgroes`, R`$a = -8$ m s$^{-2}$, so it is about to move in the opposite direction`, 1]] }] }
    ]
  });
})();
