// Mock exam 2, AS Maths Unit 2 (Applied Mathematics A). Same format as mocks-physics.js (see the notes at its top).
// Original questions in WJEC style, not WJEC papers. 75 marks, 1 h 45 min: Section A Statistics (40), Section B Mechanics (35).
// Uneven like a real paper: the binomial distribution comes up twice; there is no correlation question this time. g = 9.8 m s⁻².
// No grade boundaries: we don't invent WJEC figures for Maths.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "m2-m2", subj: "maths", unit: "u2", as: true, mins: 105, kit: ["pen", "paper", "calc", "formula", "tables"], total: 75,
    t: ["Arholiad ffug 2: UG Uned 2, Mathemateg Gymhwysol A", "Mock exam 2: AS Unit 2, Applied Mathematics A"],
    qs: [
      // ===================== SECTION A: STATISTICS =====================
      // ===== Q1 (8) Sampling and a box plot =====
      { topic: "sampling", q: [R`**Adran A: Ystadegaeth.** Mae gan glwb nofio $300$ o aelodau: $180$ o oedolion a $120$ o aelodau iau. Mae'r ysgrifennydd eisiau holi sampl o $40$ aelod am amseroedd hyfforddi.`, R`**Section A: Statistics.** A swimming club has $300$ members: $180$ adults and $120$ juniors. The secretary wants to survey a sample of $40$ members about training times.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Mae'r ysgrifennydd yn penderfynu defnyddio sampl haenedig. Cyfrifwch faint o oedolion a faint o aelodau iau ddylai fod yn y sampl.`, R`The secretary decides to use a stratified sample. Calculate how many adults and how many juniors should be in the sample.`],
            a: [["oedolion|adults", 24, 0.001, ""], ["aelodau iau|juniors", 16, 0.001, ""]], ms: [same(R`$\tfrac{180}{300} \times 40 = 24$`, 1), same(R`$\tfrac{120}{300} \times 40 = 16$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Disgrifiwch sut gallai'r ysgrifennydd ddewis yr oedolion yn y sampl ar hap.`, R`Describe how the secretary could choose the adults in the sample at random.`],
            ms: [[R`Rhifo'r oedolion o $1$ i $180$ (o restr yr aelodau)`, R`Number the adults from $1$ to $180$ (from the membership list)`, 1], [R`Defnyddio cynhyrchydd rhifau hap i ddewis $24$ rhif gwahanol (anwybyddu ailadroddiadau)`, R`Use a random number generator to choose $24$ different numbers (ignoring repeats)`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Ar gyfer amseroedd $50$ m yr aelodau iau, mewn eiliadau, $Q_1 = 32$, y canolrif $= 35$ a $Q_3 = 40$. Allanolyn yw unrhyw werth sy'n fwy na $1.5 \times$ yr amrediad rhyngchwartel uwchben $Q_3$. Penderfynwch a yw amser o $53$ eiliad yn allanolyn.`, R`For the juniors' $50$ m times, in seconds, $Q_1 = 32$, the median $= 35$ and $Q_3 = 40$. An outlier is any value more than $1.5 \times$ the interquartile range above $Q_3$. Determine whether a time of $53$ seconds is an outlier.`],
            ms: [[R`$IQR = 8$, felly'r terfyn uchaf $= 40 + 12 = 52$`, R`$IQR = 8$, so the upper limit $= 40 + 12 = 52$`, 1], [R`$53 > 52$, felly mae'n allanolyn`, R`$53 > 52$, so it is an outlier`, 1]] },
          { l: "(d)", ty: "text", m: 2, q: [R`Disgrifiwch sgiwedd yr amseroedd, gan roi rheswm.`, R`Describe the skewness of the times, giving a reason.`],
            ms: [[R`Sgiw positif`, R`Positive skew`, 1], [R`Mae $Q_3 - $ canolrif ($5$) yn fwy na chanolrif $- Q_1$ ($3$)`, R`$Q_3 - $ median ($5$) is greater than median $- Q_1$ ($3$)`, 1]] }] },

      // ===== Q2 (9) The binomial distribution =====
      { topic: "binomialdist", q: [R`Mae $15\%$ o'r bylbiau golau sy'n cael eu cynhyrchu gan ffatri yn ddiffygiol. Mae'r bylbiau'n cael eu pacio mewn bocsys o $20$.`, R`$15\%$ of the light bulbs made by a factory are faulty. The bulbs are packed in boxes of $20$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Nodwch **ddwy** dybiaeth sydd eu hangen er mwyn i'r dosraniad binomaidd fod yn fodel addas ar gyfer nifer y bylbiau diffygiol mewn bocs.`, R`State **two** assumptions needed for the binomial distribution to be a suitable model for the number of faulty bulbs in a box.`],
            ms: [[R`Mae bylbiau'n ddiffygiol yn annibynnol ar ei gilydd`, R`Bulbs are faulty independently of each other`, 1], [R`Mae'r tebygolrwydd bod bwlb yn ddiffygiol yn gyson ($0.15$)`, R`The probability that a bulb is faulty is constant ($0.15$)`, 1]] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch y tebygolrwydd bod union $3$ bwlb diffygiol mewn bocs.`, R`Find the probability that a box contains exactly $3$ faulty bulbs.`],
            a: [["tebygolrwydd|probability", 0.2428, 0.0005, ""]], ms: [same(R`$\dbinom{20}{3}(0.15)^3(0.85)^{17}$`, 1), same(R`$= 0.243$`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch y tebygolrwydd bod o leiaf $5$ bwlb diffygiol mewn bocs.`, R`Find the probability that a box contains at least $5$ faulty bulbs.`],
            a: [["tebygolrwydd|probability", 0.1702, 0.0005, ""]], ms: [same(R`$1 - P(X \leqslant 4)$`, 1), same(R`$= 1 - 0.8298 = 0.170$`, 1)] },
          { l: "(d)", ty: "num", m: 3, q: [R`Mae siop yn derbyn $6$ bocs. Darganfyddwch y tebygolrwydd bod gan ddim mwy nag un o'r bocsys o leiaf $5$ bwlb diffygiol.`, R`A shop receives $6$ boxes. Find the probability that no more than one of the boxes contains at least $5$ faulty bulbs.`],
            a: [["tebygolrwydd|probability", 0.728, 0.002, ""]], ms: [same(R`$Y \sim B(6, 0.170)$`, 1), same(R`$P(Y \leqslant 1) = (0.830)^6 + 6(0.170)(0.830)^5$`, 1), same(R`$= 0.728$`, 1)] }] },

      // ===== Q3 (11) A two-tailed hypothesis test =====
      { topic: "hyptest", q: [R`Mae gwneuthurwr troellwr yn honni bod tebygolrwydd o $0.3$ y bydd y troellwr yn glanio ar goch. Mae Tomos yn amau nad yw hyn yn gywir. Mae'n troelli'r troellwr $30$ gwaith ac mae'n glanio ar goch $4$ gwaith.`, R`A spinner manufacturer claims that the probability of the spinner landing on red is $0.3$. Tomos suspects this is not correct. He spins the spinner $30$ times and it lands on red $4$ times.`],
        p: [
          { l: "(a)", ty: "text", m: 1, q: [R`Ysgrifennwch ragdybiaethau addas ar gyfer prawf dwy gynffon.`, R`Write down suitable hypotheses for a two-tailed test.`],
            ms: [[R`$H_0: p = 0.3$, $H_1: p \neq 0.3$, lle $p$ yw'r tebygolrwydd o lanio ar goch`, R`$H_0: p = 0.3$, $H_1: p \neq 0.3$, where $p$ is the probability of landing on red`, 1]] },
          { l: "(b)", ty: "text", m: 4, q: [R`Cynhaliwch y prawf ar lefel arwyddocâd $10\%$. Rhowch eich casgliad yn y cyd-destun.`, R`Carry out the test at the $10\%$ significance level. Give your conclusion in context.`],
            ms: [same(R`$X \sim B(30, 0.3)$; $P(X \leqslant 4) = 0.0302$`, 1), [R`Prawf dwy gynffon, felly cymharu â $0.05$`, R`Two-tailed test, so compare with $0.05$`, 1], [R`$0.0302 < 0.05$, felly gwrthod $H_0$`, R`$0.0302 < 0.05$, so reject $H_0$`, 1], [R`Mae tystiolaeth nad yw'r tebygolrwydd o goch yn $0.3$`, R`There is evidence that the probability of red is not $0.3$`, 1]] },
          { l: "(c)", ty: "text", m: 4, q: [R`Darganfyddwch y rhanbarth critigol ar gyfer y prawf, gan ddefnyddio tebygolrwydd mor agos â phosibl at $5\%$, ond heb fod yn fwy, ym mhob cynffon.`, R`Find the critical region for the test, using a probability as close as possible to, but not more than, $5\%$ in each tail.`],
            ms: [same(R`$P(X \leqslant 4) = 0.0302$, $P(X \leqslant 5) = 0.0766$`, 1), [R`Cynffon isaf: $X \leqslant 4$`, R`Lower tail: $X \leqslant 4$`, 1], same(R`$P(X \geqslant 14) = 0.0401$, $P(X \geqslant 13) = 0.0845$`, 1), [R`Cynffon uchaf: $X \geqslant 14$`, R`Upper tail: $X \geqslant 14$`, 1]] },
          { l: "(d)", ty: "num", m: 2, q: [R`Darganfyddwch lefel arwyddocâd wirioneddol y prawf.`, R`Find the actual significance level of the test.`],
            a: [["lefel|level", 7.03, 0.05, "%"]], ms: [same(R`$0.0302 + 0.0401$`, 1), same(R`$= 0.0703$ ($7.03\%$)`, 1)] }] },

      // ===== Q4 (6) Probability without replacement =====
      { topic: "probability", q: [R`Mae bag yn cynnwys $5$ cownter coch a $3$ chownter glas. Mae dau gownter yn cael eu tynnu ar hap, heb ddychwelyd.`, R`A bag contains $5$ red counters and $3$ blue counters. Two counters are taken at random, without replacement.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Darganfyddwch y tebygolrwydd bod y ddau gownter o liwiau gwahanol.`, R`Find the probability that the two counters are different colours.`],
            a: [["tebygolrwydd|probability", 0.5357, 0.0005, ""]], ms: [same(R`$\tfrac58 \times \tfrac37$`, 1), [R`$\times 2$ (coch wedyn glas, neu glas wedyn coch)`, R`$\times 2$ (red then blue, or blue then red)`, 1], same(R`$= \tfrac{30}{56} = \tfrac{15}{28}$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch y tebygolrwydd bod o leiaf un cownter glas.`, R`Find the probability that at least one counter is blue.`],
            a: [["tebygolrwydd|probability", 0.6429, 0.0005, ""]], ms: [[R`$1 - P(\text{dau goch})$`, R`$1 - P(\text{two red})$`, 1], same(R`$1 - \tfrac58 \times \tfrac47$`, 1), same(R`$= \tfrac{36}{56} = \tfrac{9}{14}$`, 1)] }] },

      // ===== Q5 (6) Poisson, including as an approximation =====
      { topic: "poisson", q: [R`Mae diffygion mewn rholiau o ffabrig yn digwydd ar hap ar gyfradd gymedrig o $1$ ym mhob $40$ m$^2$.`, R`Faults in rolls of fabric occur at random at a mean rate of $1$ in every $40$ m$^2$.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch y tebygolrwydd bod gan ddarn $100$ m$^2$ o ffabrig ddim mwy nag $1$ diffyg.`, R`Find the probability that a $100$ m$^2$ piece of fabric has no more than $1$ fault.`],
            a: [["tebygolrwydd|probability", 0.2873, 0.0005, ""]], ms: [same(R`$X \sim \text{Po}(2.5)$`, 1), same(R`$P(X \leqslant 1) = e^{-2.5}(1 + 2.5) = 0.287$`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Mewn ffatri arall, mae $2\%$ o grysau yn ddiffygiol. Mae sampl o $200$ crys yn cael ei ddewis. Defnyddiwch frasamcan addas i ddarganfod y tebygolrwydd bod union $4$ crys diffygiol yn y sampl, ac esboniwch pam mae'r brasamcan yn addas.`, R`In another factory, $2\%$ of shirts are faulty. A sample of $200$ shirts is chosen. Use a suitable approximation to find the probability that exactly $4$ shirts in the sample are faulty, and explain why the approximation is suitable.`],
            a: [["tebygolrwydd|probability", 0.1954, 0.0005, ""]],
            ms: [same(R`$B(200, 0.02) \approx \text{Po}(4)$`, 1), [R`Mae $n$ yn fawr ac mae $p$ yn fach`, R`$n$ is large and $p$ is small`, 1], same(R`$P(X = 4) = \dfrac{e^{-4}\,4^4}{4!}$`, 1), same(R`$= 0.195$`, 1)] }] },

      // ===================== SECTION B: MECHANICS =====================
      // ===== Q6 (7) A truck and trailer =====
      { topic: "newton", q: [R`**Adran B: Mecaneg.** Mae lori â màs $1500$ kg yn tynnu trelar â màs $500$ kg ar hyd ffordd syth lorweddol, gan ddefnyddio bar tynnu ysgafn anhyblyg. Grym gyrru'r lori yw $4000$ N. Mae gwrthiannau o $600$ N ar y lori a $200$ N ar y trelar.`, R`**Section B: Mechanics.** A truck of mass $1500$ kg tows a trailer of mass $500$ kg along a straight horizontal road, using a light rigid towbar. The driving force of the truck is $4000$ N. There are resistances of $600$ N on the truck and $200$ N on the trailer.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Darganfyddwch gyflymiad y lori a'r trelar.`, R`Find the acceleration of the truck and trailer.`],
            a: [["cyflymiad|acceleration", 1.6, 0.01, "m s⁻²"]], ms: [[R`System gyfan: $4000 - 600 - 200 = 2000a$`, R`Whole system: $4000 - 600 - 200 = 2000a$`, 2], same(R`$a = 1.6$ m s$^{-2}$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch y tyniant yn y bar tynnu.`, R`Find the tension in the towbar.`],
            a: [["tyniant|tension", 1000, 0.5, "N"]], ms: [[R`Trelar: $T - 200 = 500 \times 1.6$`, R`Trailer: $T - 200 = 500 \times 1.6$`, 1], same(R`$T = 1000$ N`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Mae'r bar tynnu'n torri. Gan dybio bod y gwrthiant ar y trelar yn aros yn $200$ N, darganfyddwch arafiad y trelar.`, R`The towbar breaks. Assuming the resistance on the trailer stays at $200$ N, find the deceleration of the trailer.`],
            a: [["arafiad|deceleration", 0.4, 0.01, "m s⁻²"]], ms: [same(R`$200 = 500a$`, 1), same(R`$a = 0.4$ m s$^{-2}$`, 1)] }] },

      // ===== Q7 (10) Vertical motion =====
      { topic: "suvat", q: [R`Mae pêl yn cael ei thaflu'n fertigol i fyny gyda buanedd o $12.6$ m s$^{-1}$ o bwynt $2.1$ m uwchben y ddaear.`, R`A ball is thrown vertically upwards with speed $12.6$ m s$^{-1}$ from a point $2.1$ m above the ground.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Darganfyddwch yr uchder mwyaf mae'r bêl yn ei gyrraedd uwchben y ddaear.`, R`Find the greatest height above the ground reached by the ball.`],
            a: [["uchder|height", 10.2, 0.05, "m"]], ms: [same(R`$0 = 12.6^2 - 2(9.8)s$`, 1), same(R`$s = 8.1$ m`, 1), [R`Uchder $= 8.1 + 2.1 = 10.2$ m`, R`Height $= 8.1 + 2.1 = 10.2$ m`, 1]] },
          { l: "(b)", ty: "num", m: 4, q: [R`Darganfyddwch yr amser o'r eiliad y caiff y bêl ei thaflu nes ei bod yn taro'r ddaear.`, R`Find the time from the moment the ball is thrown until it hits the ground.`],
            a: [["amser|time", 2.73, 0.02, "s"]], ms: [same(R`$-2.1 = 12.6t - 4.9t^2$`, 1), same(R`$4.9t^2 - 12.6t - 2.1 = 0$`, 1), same(R`$t = \dfrac{12.6 + \sqrt{12.6^2 + 4(4.9)(2.1)}}{9.8}$`, 1), same(R`$t = 2.73$ s`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch fuanedd y bêl wrth iddi daro'r ddaear.`, R`Find the speed of the ball as it hits the ground.`],
            a: [["buanedd|speed", 14.1, 0.05, "m s⁻¹"]], ms: [same(R`$v^2 = 12.6^2 + 2(9.8)(2.1)$`, 1), same(R`$v = 14.1$ m s$^{-1}$`, 1)] },
          { l: "(d)", ty: "text", m: 1, q: [R`Nodwch un dybiaeth fodelu rydych wedi'i gwneud.`, R`State one modelling assumption you have made.`],
            ms: [[R`Dim gwrthiant aer / mae'r bêl yn ronyn`, R`No air resistance / the ball is a particle`, 1]] }] },

      // ===== Q8 (8) A velocity–time graph =====
      { topic: "motiongraphs", q: [R`Mae tram yn gadael arhosfan o orffwys. Mae'n cyflymu'n unffurf i $12$ m s$^{-1}$ mewn $20$ s, yn teithio ar $12$ m s$^{-1}$ am $T$ eiliad, yna'n arafu'n unffurf i orffwys mewn $30$ s yn yr arhosfan nesaf. Y pellter rhwng y ddau arhosfan yw $1200$ m.`, R`A tram leaves a stop from rest. It accelerates uniformly to $12$ m s$^{-1}$ in $20$ s, travels at $12$ m s$^{-1}$ for $T$ seconds, then decelerates uniformly to rest in $30$ s at the next stop. The distance between the two stops is $1200$ m.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Brasluniwch graff cyflymder–amser ar gyfer y daith.`, R`Sketch a velocity–time graph for the journey.`],
            ms: [[R`Siâp trapesiwm yn dechrau ac yn gorffen ar $v = 0$`, R`Trapezium shape starting and ending at $v = 0$`, 1], [R`$12$, $20$, $T$ a $30$ wedi'u nodi'n gywir`, R`$12$, $20$, $T$ and $30$ labelled correctly`, 1]] },
          { l: "(b)", ty: "num", m: 4, q: [R`Darganfyddwch werth $T$.`, R`Find the value of $T$.`],
            a: [["T", 75, 0.01, "s"]], ms: [[R`Pellter $=$ arwynebedd o dan y graff`, R`Distance $=$ area under the graph`, 1], same(R`$\tfrac12(20)(12) + 12T + \tfrac12(30)(12) = 1200$`, 1), same(R`$120 + 12T + 180 = 1200$`, 1), same(R`$T = 75$`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch fuanedd cyfartalog y tram ar gyfer y daith.`, R`Find the average speed of the tram for the journey.`],
            a: [["buanedd cyfartalog|average speed", 9.6, 0.01, "m s⁻¹"]], ms: [[R`Cyfanswm amser $= 20 + 75 + 30 = 125$ s`, R`Total time $= 20 + 75 + 30 = 125$ s`, 1], same(R`$\tfrac{1200}{125} = 9.6$ m s$^{-1}$`, 1)] }] },

      // ===== Q9 (10) Variable acceleration from displacement =====
      { topic: "varacc", q: [R`Mae gronyn $P$ yn symud ar hyd llinell syth. Ei ddadleoliad o bwynt sefydlog $O$, $s$ m, ar amser $t$ eiliad yw $s = t^3 - 12t^2 + 36t$, ar gyfer $t \geqslant 0$.`, R`A particle $P$ moves along a straight line. Its displacement from a fixed point $O$, $s$ m, at time $t$ seconds is $s = t^3 - 12t^2 + 36t$, for $t \geqslant 0$.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Darganfyddwch yr amseroedd pan mae $P$ yn llonydd ar unwaith.`, R`Find the times when $P$ is instantaneously at rest.`],
            ms: [same(R`$v = \dfrac{ds}{dt} = 3t^2 - 24t + 36$`, 1), same(R`$3(t - 2)(t - 6) = 0$`, 1), same(R`$t = 2$, $t = 6$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Darganfyddwch ddadleoliad $P$ o $O$ ar bob un o'r amseroedd hyn.`, R`Find the displacement of $P$ from $O$ at each of these times.`],
            ms: [same(R`$t = 2$: $s = 32$ m`, 1), [R`$t = 6$: $s = 0$ (mae $P$ yn ôl yn $O$)`, R`$t = 6$: $s = 0$ ($P$ is back at $O$)`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Darganfyddwch gyfanswm y pellter a deithiwyd gan $P$ yn ystod y $7$ eiliad cyntaf.`, R`Find the total distance travelled by $P$ during the first $7$ seconds.`],
            a: [["pellter|distance", 71, 0.01, "m"]], ms: [same(R`$s(7) = 343 - 588 + 252 = 7$ m`, 1), [R`$0 \to 32 \to 0 \to 7$: mae $P$ yn newid cyfeiriad ddwywaith`, R`$0 \to 32 \to 0 \to 7$: $P$ changes direction twice`, 1], same(R`$32 + 32 + 7 = 71$ m`, 1)] },
          { l: "(d)", ty: "num", m: 2, q: [R`Darganfyddwch gyflymiad $P$ pan $t = 7$.`, R`Find the acceleration of $P$ when $t = 7$.`],
            a: [["cyflymiad|acceleration", 18, 0.001, "m s⁻²"]], ms: [same(R`$a = 6t - 24$`, 1), same(R`$a = 18$ m s$^{-2}$`, 1)] }] }
    ]
  });
})();
