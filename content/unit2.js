// AS Unit 2: Applied Mathematics A (Statistics + Mechanics). g = 9.8 m s^-2.
(window.UNITS = window.UNITS || []).push({
  id: "u2", cy: "UG Uned 2: Mathemateg Gymhwysol A", en: "AS Unit 2: Applied Mathematics A", short: { cy: "Uned 2", en: "Unit 2" }, colour: "#00b894",
  topics: [
    {
      id: "sampling", cy: "Samplu", en: "Sampling",
      n: [
        [R`**Poblogaeth:** pob aelod o'r grŵp. **Sampl:** rhan o'r boblogaeth. **Ffrâm samplu:** rhestr o aelodau'r boblogaeth.`, R`**Population:** every member of the group. **Sample:** part of the population. **Sampling frame:** a list of the population's members.`],
        [R`**Hapsamplu syml:** mae gan bob sampl o faint $n$ yr un siawns. **Systematig:** pob $k$fed aelod. **Haenedig:** cyfrannol i faint pob grŵp. **Cwota** a **chyfle:** nid ar hap.`, R`**Simple random:** every sample of size $n$ is equally likely. **Systematic:** every $k$th member. **Stratified:** proportional to each group's size. **Quota** and **opportunity:** not random.`]
      ],
      q: [
        { id: "q-samp-1", m: 2, q: [R`Mae gan ysgol $400$ disgybl blwyddyn 12 a $600$ disgybl blwyddyn 13. Mae sampl haenedig o $50$ yn cael ei ddewis. Faint o ddisgyblion blwyddyn 12 sydd yn y sampl?`, R`A school has $400$ Year 12 and $600$ Year 13 pupils. A stratified sample of $50$ is chosen. How many Year 12 pupils are in the sample?`], a: [["", 20]],
          h: [R`$\dfrac{400}{1000} \times 50$`, R`$\dfrac{400}{1000} \times 50$`], s: [[R`$\dfrac{400}{1000} \times 50 = 20$`], [R`$\dfrac{400}{1000} \times 50 = 20$`]] },
        { id: "q-samp-2", m: 1, q: [R`Ar gyfer sampl systematig o $25$ o restr o $500$, beth yw'r bwlch samplu $k$?`, R`For a systematic sample of $25$ from a list of $500$, what is the sampling interval $k$?`], a: [["$k =$", 20]],
          h: [R`$k = \dfrac{N}{n}$`, R`$k = \dfrac{N}{n}$`], s: [[R`$\dfrac{500}{25} = 20$`], [R`$\dfrac{500}{25} = 20$`]] }
      ],
      c: [
        ["Ffrâm samplu", "Sampling frame", "Rhestr o aelodau'r boblogaeth", "A list of the population's members"],
        ["Samplu haenedig", "Stratified sampling", "Cyfrannol i faint pob grŵp", "Proportional to each group's size"],
        ["Samplu cwota", "Quota sampling", "Llenwi niferoedd penodol, nid ar hap", "Fill set numbers, not random"]
      ]
    },
    {
      id: "data", cy: "Cyflwyno a dehongli data", en: "Data presentation and interpretation",
      n: [
        [R`**Cymedr** $\bar{x} = \dfrac{\sum x}{n}$. **Amrywiant** $= \dfrac{\sum x^2}{n} - \bar{x}^2$. **Gwyriad safonol** = ail isradd yr amrywiant.`, R`**Mean** $\bar{x} = \dfrac{\sum x}{n}$. **Variance** $= \dfrac{\sum x^2}{n} - \bar{x}^2$. **Standard deviation** = square root of the variance.`],
        [R`**Allanolyn:** llai na $Q_1 - 1.5 \times \text{IQR}$ neu fwy na $Q_3 + 1.5 \times \text{IQR}$.`, R`**Outlier:** less than $Q_1 - 1.5 \times \text{IQR}$ or more than $Q_3 + 1.5 \times \text{IQR}$.`],
        [R`**Histogram:** dwysedd amledd $= \dfrac{\text{amledd}}{\text{lled y dosbarth}}$; arwynebedd = amledd.`, R`**Histogram:** frequency density $= \dfrac{\text{frequency}}{\text{class width}}$; area = frequency.`],
        [R`**Cydberthyniad** yn dangos cysylltiad, nid achos.`, R`**Correlation** shows association, not causation.`]
      ],
      q: [
        { id: "q-data-1", m: 3, q: [R`Ar gyfer $10$ gwerth, $\sum x = 50$ a $\sum x^2 = 290$. Darganfyddwch y cymedr a'r gwyriad safonol.`, R`For $10$ values, $\sum x = 50$ and $\sum x^2 = 290$. Find the mean and the standard deviation.`], a: [["Cymedr|Mean", 5], ["Gwyriad safonol|Standard deviation", 2]],
          h: [R`Amrywiant $= \dfrac{290}{10} - 5^2$.`, R`Variance $= \dfrac{290}{10} - 5^2$.`], s: [[R`$\bar{x} = 5$`, R`Amrywiant $= 29 - 25 = 4$, felly g.s. $= 2$`], [R`$\bar{x} = 5$`, R`Variance $= 29 - 25 = 4$, so s.d. $= 2$`]] },
        { id: "q-data-2", m: 3, q: [R`Mae $Q_1 = 12$ a $Q_3 = 20$. Darganfyddwch y terfynau ar gyfer allanolion.`, R`$Q_1 = 12$ and $Q_3 = 20$. Find the limits for outliers.`], a: [["Isaf|Lower", 0], ["Uchaf|Upper", 32]],
          h: [R`IQR $= 8$; $1.5 \times 8 = 12$.`, R`IQR $= 8$; $1.5 \times 8 = 12$.`], s: [[R`$12 - 12 = 0$ a $20 + 12 = 32$`], [R`$12 - 12 = 0$ and $20 + 12 = 32$`]] },
        { id: "q-data-3", m: 2, q: [R`Mae gan ddosbarth $10 \leq t < 25$ amledd $45$. Darganfyddwch y dwysedd amledd.`, R`The class $10 \leq t < 25$ has frequency $45$. Find the frequency density.`], a: [["", 3]],
          h: [R`Lled y dosbarth yw $15$.`, R`The class width is $15$.`], s: [[R`$\dfrac{45}{15} = 3$`], [R`$\dfrac{45}{15} = 3$`]] }
      ],
      c: [
        ["Amrywiant", "Variance", R`$\dfrac{\sum x^2}{n} - \bar{x}^2$`, R`$\dfrac{\sum x^2}{n} - \bar{x}^2$`],
        ["Allanolyn", "Outlier", R`Y tu allan i $Q_1 - 1.5\,\text{IQR}$ a $Q_3 + 1.5\,\text{IQR}$`, R`Outside $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$`],
        ["Dwysedd amledd", "Frequency density", "Amledd ÷ lled y dosbarth", "Frequency ÷ class width"]
      ]
    },
    {
      id: "probability", cy: "Tebygolrwydd", en: "Probability",
      n: [
        [R`**Cydanghynhwysol:** $P(A \cup B) = P(A) + P(B)$. **Annibynnol:** $P(A \cap B) = P(A)P(B)$.`, R`**Mutually exclusive:** $P(A \cup B) = P(A) + P(B)$. **Independent:** $P(A \cap B) = P(A)P(B)$.`],
        [R`Yn gyffredinol: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Defnyddiwch ddiagram Venn.`, R`In general: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Use a Venn diagram.`]
      ],
      q: [
        { id: "q-prob-1", m: 2, q: [R`Mae $P(A) = 0.4$, $P(B) = 0.5$ ac mae $A$ a $B$ yn annibynnol. Darganfyddwch $P(A \cup B)$.`, R`$P(A) = 0.4$, $P(B) = 0.5$ and $A$ and $B$ are independent. Find $P(A \cup B)$.`], a: [["", 0.7, 0.001]],
          h: [R`$P(A \cap B) = 0.4 \times 0.5$`, R`$P(A \cap B) = 0.4 \times 0.5$`], s: [[R`$P(A \cap B) = 0.2$`, R`$0.4 + 0.5 - 0.2 = 0.7$`], [R`$P(A \cap B) = 0.2$`, R`$0.4 + 0.5 - 0.2 = 0.7$`]] },
        { id: "q-prob-2", m: 2, q: [R`Mae $P(A) = 0.3$, $P(B) = 0.6$ a $P(A \cup B) = 0.72$. Darganfyddwch $P(A \cap B)$. Ydy $A$ a $B$ yn annibynnol? (1 = ydyn, 0 = nac ydyn)`, R`$P(A) = 0.3$, $P(B) = 0.6$ and $P(A \cup B) = 0.72$. Find $P(A \cap B)$. Are $A$ and $B$ independent? (1 = yes, 0 = no)`], a: [[R`$P(A \cap B) =$`, 0.18, 0.001], ["1/0", 1]],
          h: [R`$P(A \cap B) = P(A) + P(B) - P(A \cup B)$`, R`$P(A \cap B) = P(A) + P(B) - P(A \cup B)$`], s: [[R`$0.3 + 0.6 - 0.72 = 0.18$`, R`$0.3 \times 0.6 = 0.18$, felly ydyn, maen nhw'n annibynnol.`], [R`$0.3 + 0.6 - 0.72 = 0.18$`, R`$0.3 \times 0.6 = 0.18$, so yes, they are independent.`]] }
      ],
      c: [
        ["Annibynnol", "Independent", R`$P(A \cap B) = P(A)P(B)$`, R`$P(A \cap B) = P(A)P(B)$`],
        ["Cydanghynhwysol", "Mutually exclusive", R`$P(A \cap B) = 0$`, R`$P(A \cap B) = 0$`],
        ["Rheol adio", "Addition rule", R`$P(A) + P(B) - P(A \cap B)$`, R`$P(A) + P(B) - P(A \cap B)$`]
      ]
    },
    {
      id: "distributions", cy: "Dosraniadau", en: "Distributions",
      n: [
        [R`**Binomaidd** $X \sim B(n, p)$: $P(X = r) = \binom{n}{r}p^r(1-p)^{n-r}$. Cymedr $np$, amrywiant $np(1-p)$.`, R`**Binomial** $X \sim B(n, p)$: $P(X = r) = \binom{n}{r}p^r(1-p)^{n-r}$. Mean $np$, variance $np(1-p)$.`],
        [R`**Poisson** $X \sim \text{Po}(\lambda)$: $P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$. Cymedr = amrywiant = $\lambda$. Ar gyfer digwyddiadau ar hap ar gyfradd gyson.`, R`**Poisson** $X \sim \text{Po}(\lambda)$: $P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$. Mean = variance = $\lambda$. For random events at a constant rate.`],
        [R`**Unffurf arwahanol:** mae pob canlyniad yr un mor debygol.`, R`**Discrete uniform:** every outcome is equally likely.`]
      ],
      q: [
        { id: "q-dist-1", m: 2, q: [R`$X \sim B(10, 0.3)$. Darganfyddwch $P(X = 2)$ yn gywir i 4 lle degol.`, R`$X \sim B(10, 0.3)$. Find $P(X = 2)$ correct to 4 decimal places.`], a: [["", 0.2335, 0.00005]],
          h: [R`$\binom{10}{2}(0.3)^2(0.7)^8$`, R`$\binom{10}{2}(0.3)^2(0.7)^8$`], s: [[R`$45 \times 0.09 \times 0.7^8 \approx 0.2335$`], [R`$45 \times 0.09 \times 0.7^8 \approx 0.2335$`]] },
        { id: "q-dist-2", m: 2, q: [R`$Y \sim \text{Po}(4)$. Darganfyddwch $P(Y = 2)$ yn gywir i 4 lle degol.`, R`$Y \sim \text{Po}(4)$. Find $P(Y = 2)$ correct to 4 decimal places.`], a: [["", 0.1465, 0.00005]],
          h: [R`$\dfrac{e^{-4}4^2}{2!}$`, R`$\dfrac{e^{-4}4^2}{2!}$`], s: [[R`$8e^{-4} \approx 0.1465$`], [R`$8e^{-4} \approx 0.1465$`]] },
        { id: "q-dist-3", m: 2, q: [R`$X \sim B(20, 0.3)$. Darganfyddwch gymedr ac amrywiant $X$.`, R`$X \sim B(20, 0.3)$. Find the mean and variance of $X$.`], a: [["Cymedr|Mean", 6], ["Amrywiant|Variance", 4.2, 0.001]],
          h: [R`$np$ a $np(1-p)$`, R`$np$ and $np(1-p)$`], s: [[R`$20 \times 0.3 = 6$`, R`$6 \times 0.7 = 4.2$`], [R`$20 \times 0.3 = 6$`, R`$6 \times 0.7 = 4.2$`]] }
      ],
      c: [
        ["Binomaidd: cymedr", "Binomial: mean", R`$np$`, R`$np$`],
        ["Poisson: cymedr ac amrywiant", "Poisson: mean and variance", R`Y ddau'n $\lambda$`, R`Both $\lambda$`],
        ["Amodau Poisson", "Poisson conditions", "Ar hap, yn annibynnol, ar gyfradd gyson", "Random, independent, constant rate"]
      ]
    },
    {
      id: "hyptest", cy: "Profi rhagdybiaeth", en: "Hypothesis testing",
      n: [
        [R`$H_0$: y rhagdybiaeth nwl (e.e. $p = 0.3$). $H_1$: y rhagdybiaeth arall ($p > 0.3$ unochrog, $p \neq 0.3$ dwyochrog).`, R`$H_0$: the null hypothesis (e.g. $p = 0.3$). $H_1$: the alternative ($p > 0.3$ one-tailed, $p \neq 0.3$ two-tailed).`],
        [R`**Gwerth-p:** tebygolrwydd cael canlyniad mor eithafol, os yw $H_0$ yn wir. Os yw'n llai na'r lefel arwyddocâd, gwrthodwch $H_0$.`, R`**p-value:** the probability of a result this extreme if $H_0$ is true. If it is less than the significance level, reject $H_0$.`],
        [R`**Gwall Math I:** gwrthod $H_0$ pan mae'n wir. **Gwall Math II:** peidio â gwrthod $H_0$ pan mae'n anwir.`, R`**Type I error:** rejecting $H_0$ when it is true. **Type II error:** not rejecting $H_0$ when it is false.`]
      ],
      q: [
        { id: "q-hyp-1", m: 4, q: [R`$X \sim B(20, 0.3)$ dan $H_0: p = 0.3$, gyda $H_1: p > 0.3$. Mewn sampl, $X = 10$. Darganfyddwch y gwerth-p $P(X \geq 10)$ yn gywir i 4 lle degol. Ar lefel $5\%$, a ydych chi'n gwrthod $H_0$? (1 = gwrthod, 0 = peidio)`, R`$X \sim B(20, 0.3)$ under $H_0: p = 0.3$, with $H_1: p > 0.3$. In a sample, $X = 10$. Find the p-value $P(X \geq 10)$ correct to 4 decimal places. At the $5\%$ level, do you reject $H_0$? (1 = reject, 0 = don't)`], a: [["Gwerth-p|p-value", 0.048, 0.0001], ["1/0", 1]],
          h: [R`$P(X \geq 10) = 1 - P(X \leq 9)$`, R`$P(X \geq 10) = 1 - P(X \leq 9)$`], s: [[R`$P(X \geq 10) \approx 0.0480$`, R`$0.0480 < 0.05$, felly gwrthodwch $H_0$: mae tystiolaeth bod $p > 0.3$.`], [R`$P(X \geq 10) \approx 0.0480$`, R`$0.0480 < 0.05$, so reject $H_0$: there is evidence that $p > 0.3$.`]] },
        { id: "q-hyp-2", m: 1, q: [R`Beth yw tebygolrwydd gwall Math I yn y prawf uchod os yw'r rhanbarth critigol yn $X \geq 10$? (4 lle degol)`, R`What is the probability of a Type I error in the test above if the critical region is $X \geq 10$? (4 decimal places)`], a: [["", 0.048, 0.0001]],
          h: [R`Gwall Math I = tebygolrwydd bod yn y rhanbarth critigol pan fo $H_0$ yn wir.`, R`Type I error = probability of landing in the critical region when $H_0$ is true.`], s: [[R`$P(X \geq 10 \mid p = 0.3) \approx 0.0480$`], [R`$P(X \geq 10 \mid p = 0.3) \approx 0.0480$`]] }
      ],
      c: [
        ["Gwall Math I", "Type I error", R`Gwrthod $H_0$ pan mae'n wir`, R`Rejecting $H_0$ when it is true`],
        ["Gwall Math II", "Type II error", R`Peidio â gwrthod $H_0$ pan mae'n anwir`, R`Not rejecting $H_0$ when it is false`],
        ["Gwerth-p", "p-value", R`$P$(canlyniad mor eithafol $\mid H_0$)`, R`$P$(result this extreme $\mid H_0$)`]
      ]
    },
    {
      id: "kinematics", cy: "Cinemateg", en: "Kinematics",
      n: [
        [R`**Hafaliadau suvat** (cyflymiad cyson): $v = u + at$, $\;s = ut + \tfrac{1}{2}at^2$, $\;v^2 = u^2 + 2as$, $\;s = \tfrac{1}{2}(u + v)t$.`, R`**suvat equations** (constant acceleration): $v = u + at$, $\;s = ut + \tfrac{1}{2}at^2$, $\;v^2 = u^2 + 2as$, $\;s = \tfrac{1}{2}(u + v)t$.`],
        [R`Mudiant fertigol: $a = -9.8$ m s$^{-2}$ (i fyny yn bositif).`, R`Vertical motion: $a = -9.8$ m s$^{-2}$ (up positive).`],
        [R`Cyflymiad newidiol: $v = \dfrac{ds}{dt}$, $a = \dfrac{dv}{dt}$; integrwch i fynd yn ôl. Arwynebedd o dan graff $v$–$t$ = dadleoliad.`, R`Variable acceleration: $v = \dfrac{ds}{dt}$, $a = \dfrac{dv}{dt}$; integrate to go back. Area under a $v$–$t$ graph = displacement.`]
      ],
      q: [
        { id: "q-kin-1", m: 3, q: [R`Mae car yn cyflymu o $5$ m s$^{-1}$ i $25$ m s$^{-1}$ mewn $4$ s. Darganfyddwch y cyflymiad a'r pellter a deithiwyd.`, R`A car accelerates from $5$ m s$^{-1}$ to $25$ m s$^{-1}$ in $4$ s. Find the acceleration and the distance travelled.`], a: [["$a =$", 5], ["$s =$", 60]],
          h: [R`$v = u + at$ a $s = \tfrac{1}{2}(u + v)t$`, R`$v = u + at$ and $s = \tfrac{1}{2}(u + v)t$`], s: [[R`$25 = 5 + 4a \Rightarrow a = 5$ m s$^{-2}$`, R`$s = \tfrac{1}{2}(5 + 25)(4) = 60$ m`], [R`$25 = 5 + 4a \Rightarrow a = 5$ m s$^{-2}$`, R`$s = \tfrac{1}{2}(5 + 25)(4) = 60$ m`]] },
        { id: "q-kin-2", m: 3, q: [R`Mae pêl yn cael ei thaflu'n fertigol i fyny ar $14.7$ m s$^{-1}$. Darganfyddwch yr uchder mwyaf a'r amser i'w gyrraedd.`, R`A ball is thrown vertically upwards at $14.7$ m s$^{-1}$. Find the greatest height and the time to reach it.`], a: [["Uchder|Height", 11.025, 0.01], ["Amser|Time", 1.5, 0.01]],
          h: [R`Ar y pwynt uchaf, $v = 0$.`, R`At the highest point, $v = 0$.`], s: [[R`$0 = 14.7^2 - 2(9.8)s \Rightarrow s = 11.025$ m`, R`$0 = 14.7 - 9.8t \Rightarrow t = 1.5$ s`], [R`$0 = 14.7^2 - 2(9.8)s \Rightarrow s = 11.025$ m`, R`$0 = 14.7 - 9.8t \Rightarrow t = 1.5$ s`]] },
        { id: "q-kin-3", m: 3, q: [R`Mae gronyn yn symud fel bod $v = 3t^2 - 4t$. Darganfyddwch y cyflymiad pan fo $t = 2$, a'r dadleoliad o $t = 0$ i $t = 3$.`, R`A particle moves so that $v = 3t^2 - 4t$. Find the acceleration when $t = 2$, and the displacement from $t = 0$ to $t = 3$.`], a: [["$a =$", 8], ["$s =$", 9]],
          h: [R`Differwch ar gyfer $a$; integrwch ar gyfer $s$.`, R`Differentiate for $a$; integrate for $s$.`], s: [[R`$a = 6t - 4 = 8$`, R`$s = [t^3 - 2t^2]_0^3 = 27 - 18 = 9$`], [R`$a = 6t - 4 = 8$`, R`$s = [t^3 - 2t^2]_0^3 = 27 - 18 = 9$`]] }
      ],
      c: [
        ["suvat heb $t$", "suvat without $t$", R`$v^2 = u^2 + 2as$`, R`$v^2 = u^2 + 2as$`],
        ["Arwynebedd o dan graff $v$–$t$", "Area under a $v$–$t$ graph", "Dadleoliad", "Displacement"],
        [R`$a$ o $v$`, R`$a$ from $v$`, R`$a = \dfrac{dv}{dt}$`, R`$a = \dfrac{dv}{dt}$`]
      ]
    },
    {
      id: "forces1", cy: "Grymoedd a deddfau Newton", en: "Forces and Newton's laws",
      n: [
        [R`**Ail ddeddf Newton:** $F = ma$ (grym cydeffaith). **Pwysau** $= mg$.`, R`**Newton's second law:** $F = ma$ (resultant force). **Weight** $= mg$.`],
        [R`**Lifft:** $R - mg = ma$ wrth gyflymu i fyny.`, R`**Lift:** $R - mg = ma$ when accelerating upwards.`],
        [R`**Gronynnau cysylltiedig dros bwli:** ysgrifennwch $F = ma$ ar gyfer pob gronyn; mae'r tyniant yr un fath ar ddwy ochr pwli llyfn.`, R`**Connected particles over a pulley:** write $F = ma$ for each particle; the tension is the same on both sides of a smooth pulley.`]
      ],
      q: [
        { id: "q-for-1", m: 2, q: [R`Mae person $70$ kg mewn lifft sy'n cyflymu i fyny ar $0.5$ m s$^{-2}$. Darganfyddwch y grym adwaith o'r llawr.`, R`A $70$ kg person is in a lift accelerating upwards at $0.5$ m s$^{-2}$. Find the reaction force from the floor.`], a: [["$R =$", 721, 0.5]],
          h: [R`$R - 70g = 70 \times 0.5$`, R`$R - 70g = 70 \times 0.5$`], s: [[R`$R = 70(9.8 + 0.5) = 721$ N`], [R`$R = 70(9.8 + 0.5) = 721$ N`]] },
        { id: "q-for-2", m: 5, q: [R`Mae gronynnau $5$ kg a $3$ kg wedi'u cysylltu gan linyn ysgafn dros bwli llyfn, yn hongian yn fertigol. Darganfyddwch y cyflymiad a'r tyniant.`, R`Particles of $5$ kg and $3$ kg are connected by a light string over a smooth pulley, hanging vertically. Find the acceleration and the tension.`], a: [["$a =$", 2.45, 0.005], ["$T =$", 36.75, 0.01]],
          h: [R`$5g - T = 5a$ a $T - 3g = 3a$`, R`$5g - T = 5a$ and $T - 3g = 3a$`], s: [[R`Adio: $2g = 8a \Rightarrow a = 2.45$ m s$^{-2}$`, R`$T = 3(9.8 + 2.45) = 36.75$ N`], [R`Adding: $2g = 8a \Rightarrow a = 2.45$ m s$^{-2}$`, R`$T = 3(9.8 + 2.45) = 36.75$ N`]] }
      ],
      c: [
        ["Ail ddeddf Newton", "Newton's second law", R`$F = ma$`, R`$F = ma$`],
        ["Pwysau", "Weight", R`$mg$, $g = 9.8$ m s$^{-2}$`, R`$mg$, $g = 9.8$ m s$^{-2}$`],
        ["Trydedd ddeddf Newton", "Newton's third law", "Grymoedd hafal a dirgroes ar wrthrychau gwahanol", "Equal and opposite forces on different objects"]
      ]
    }
  ]
});
