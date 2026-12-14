// AS Unit 2: Applied Mathematics A. Section A Statistics, Section B Mechanics. g = 9.8 m s^-2.
// Question types: numeric (a: answers) or multiple choice (o: options [cy, en], k: index of correct option).
window.YN = [["Ydw / Ydyn / Oes", "Yes"], ["Nac ydw / Nac ydyn / Nac oes", "No"]];
(window.UNITS = window.UNITS || []).push({
  id: "u2", cy: "UG Uned 2: Mathemateg Gymhwysol A", en: "AS Unit 2: Applied Mathematics A",
  sub: "Ystadegaeth / Statistics · Mecaneg / Mechanics", short: { cy: "Uned 2", en: "Unit 2" }, colour: "#00b894",
  topics: [
    // ---------------- Ystadegaeth / Statistics ----------------
    {
      id: "sampling", sec: "stats", cy: "Samplu", en: "Sampling",
      n: [
        [R`**Poblogaeth:** pob aelod o'r grŵp rydych chi'n ei astudio. **Sampl:** rhan o'r boblogaeth. **Cyfrifiad:** casglu data gan bob aelod.`, R`**Population:** every member of the group you are studying. **Sample:** part of the population. **Census:** collecting data from every member.`],
        [R`**Hapsamplu syml:** mae gan bob sampl o faint $n$ yr un siawns o gael ei ddewis; mae angen **ffrâm samplu** (rhestr lawn).`, R`**Simple random sampling:** every sample of size $n$ has the same chance of being chosen; it needs a **sampling frame** (a full list).`],
        [R`**Systematig:** dewis pob $k$fed aelod o restr, $k = \dfrac{N}{n}$, gan ddechrau ar hap. **Cyfle:** defnyddio pwy bynnag sydd ar gael: hawdd ond yn debygol o fod yn duedd.`, R`**Systematic:** choose every $k$th member of a list, $k = \dfrac{N}{n}$, starting at random. **Opportunity:** use whoever is available: easy but likely to be biased.`],
        [R`Gall samplau gwahanol roi casgliadau gwahanol. Mae sampl fwy fel arfer yn fwy dibynadwy.`, R`Different samples can give different conclusions. A larger sample is usually more reliable.`]
      ],
      q: [
        { id: "q-samp-2", m: 1, q: [R`Ar gyfer sampl systematig o $25$ o restr o $500$, beth yw'r bwlch samplu $k$?`, R`For a systematic sample of $25$ from a list of $500$, what is the sampling interval $k$?`], a: [["$k =$", 20]],
          h: R`$k = \dfrac{N}{n}$`, s: [R`$\dfrac{500}{25} = 20$`] },
        { id: "q-samp-3", m: 1, q: [R`Mae athro yn holi'r $20$ disgybl cyntaf i gyrraedd yr ysgol. Pa ddull samplu yw hwn?`, R`A teacher asks the first $20$ pupils to arrive at school. Which sampling method is this?`],
          o: [["Hapsamplu syml", "Simple random"], ["Systematig", "Systematic"], ["Cyfle", "Opportunity"]], k: 2,
          h: [R`A oedd gan bawb yr un siawns?`, R`Did everyone have the same chance?`], s: [[R`Mae'r athro yn defnyddio pwy bynnag sydd ar gael: samplu **cyfle**.`], [R`The teacher uses whoever is available: **opportunity** sampling.`]] },
        { id: "q-samp-4", m: 1, q: [R`Pam mae samplu cyfle yn debygol o fod yn duedd?`, R`Why is opportunity sampling likely to be biased?`],
          o: [["Nid oes gan bob aelod yr un siawns o gael ei ddewis", "Not every member has the same chance of being chosen"], ["Mae'r sampl bob amser yn rhy fawr", "The sample is always too large"], ["Mae angen ffrâm samplu", "It needs a sampling frame"]], k: 0,
          h: [R`Meddyliwch pwy sy'n cael eu gadael allan.`, R`Think about who gets left out.`], s: [[R`Dim ond y bobl sydd ar gael sy'n cael eu dewis, felly efallai nad ydyn nhw'n cynrychioli'r boblogaeth.`], [R`Only people who happen to be available are chosen, so they may not represent the population.`]] },
        { id: "q-samp-5", m: 1, q: [R`Beth sydd ei angen ar gyfer hapsampl syml?`, R`What is needed for a simple random sample?`],
          o: [["Ffrâm samplu: rhestr o'r boblogaeth gyfan", "A sampling frame: a list of the whole population"], ["Grwpiau o'r un maint", "Groups of equal size"], ["Holi pawb", "Asking everyone"]], k: 0,
          h: [R`Sut mae rhoi rhif i bob aelod?`, R`How do you give every member a number?`], s: [[R`Rydych chi'n rhifo pob aelod o'r ffrâm samplu, yna'n defnyddio haprifau.`], [R`You number every member of the sampling frame, then use random numbers.`]] }
      ],
      c: [
        ["Ffrâm samplu", "Sampling frame", "Rhestr o holl aelodau'r boblogaeth", "A list of every member of the population"],
        ["Samplu systematig", "Systematic sampling", R`Pob $k$fed aelod, $k = N/n$`, R`Every $k$th member, $k = N/n$`],
        ["Samplu cyfle", "Opportunity sampling", "Pwy bynnag sydd ar gael: hawdd ond tueddol", "Whoever is available: easy but biased"],
        ["Cyfrifiad", "Census", "Data gan bob aelod o'r boblogaeth", "Data from every member of the population"]
      ]
    },
    {
      id: "averages", sec: "stats", cy: "Cyfartaleddau a gwasgariad", en: "Averages and spread",
      n: [
        [R`**Cymedr** $\bar{x} = \dfrac{\sum x}{n}$; **canolrif** = y gwerth canol; **modd** = y gwerth mwyaf cyffredin.`, R`**Mean** $\bar{x} = \dfrac{\sum x}{n}$; **median** = the middle value; **mode** = the most common value.`],
        [R`**Amrywiant** $= \dfrac{\sum x^2}{n} - \bar{x}^2$. **Gwyriad safonol** = $\sqrt{\text{amrywiant}}$. **Amrediad rhyngchwartel** IQR $= Q_3 - Q_1$.`, R`**Variance** $= \dfrac{\sum x^2}{n} - \bar{x}^2$. **Standard deviation** = $\sqrt{\text{variance}}$. **Interquartile range** IQR $= Q_3 - Q_1$.`],
        [R`**Allanolyn:** llai na $Q_1 - 1.5 \times \text{IQR}$ neu fwy na $Q_3 + 1.5 \times \text{IQR}$.`, R`**Outlier:** less than $Q_1 - 1.5 \times \text{IQR}$ or more than $Q_3 + 1.5 \times \text{IQR}$.`],
        [R`**Glanhau data:** delio â gwerthoedd coll, camgymeriadau (e.e. unedau anghywir) ac allanolion cyn dadansoddi.`, R`**Cleaning data:** deal with missing values, errors (e.g. wrong units) and outliers before analysing.`]
      ],
      q: [
        { id: "q-avg-1", m: 2, q: [R`Darganfyddwch gymedr, canolrif a modd: $3,\ 5,\ 7,\ 7,\ 8$.`, R`Find the mean, median and mode of: $3,\ 5,\ 7,\ 7,\ 8$.`], a: [["Cymedr|Mean", 6], ["Canolrif|Median", 7], ["Modd|Mode", 7]],
          h: R`$\sum x = 30$`, s: [R`$\bar{x} = \dfrac{30}{5} = 6$`, [R`Canolrif: y 3ydd gwerth $= 7$; modd $= 7$`, R`Median: 3rd value $= 7$; mode $= 7$`]] },
        { id: "q-data-1", m: 3, q: [R`Ar gyfer $10$ gwerth, $\sum x = 50$ a $\sum x^2 = 290$. Darganfyddwch y cymedr a'r gwyriad safonol.`, R`For $10$ values, $\sum x = 50$ and $\sum x^2 = 290$. Find the mean and the standard deviation.`], a: [["Cymedr|Mean", 5], ["Gwyriad safonol|Standard deviation", 2]],
          h: [R`Amrywiant $= \dfrac{290}{10} - 5^2$.`, R`Variance $= \dfrac{290}{10} - 5^2$.`], s: [[R`$\bar{x} = 5$`, R`Amrywiant $= 29 - 25 = 4$, felly g.s. $= 2$`], [R`$\bar{x} = 5$`, R`Variance $= 29 - 25 = 4$, so s.d. $= 2$`]] },
        { id: "q-avg-2", m: 3, q: [R`Ar gyfer $8$ gwerth, $\sum x = 96$ a $\sum x^2 = 1240$. Darganfyddwch y gwyriad safonol (2 le degol).`, R`For $8$ values, $\sum x = 96$ and $\sum x^2 = 1240$. Find the standard deviation (2 decimal places).`], a: [["", 3.32, 0.005]],
          h: R`$\bar{x} = 12$`, s: [R`$\dfrac{1240}{8} - 12^2 = 155 - 144 = 11$`, R`$\sqrt{11} \approx 3.32$`] },
        { id: "q-data-2", m: 3, q: [R`Mae $Q_1 = 12$ a $Q_3 = 20$. Darganfyddwch y terfynau ar gyfer allanolion.`, R`$Q_1 = 12$ and $Q_3 = 20$. Find the limits for outliers.`], a: [["Isaf|Lower", 0], ["Uchaf|Upper", 32]],
          h: [R`IQR $= 8$; $1.5 \times 8 = 12$.`, R`IQR $= 8$; $1.5 \times 8 = 12$.`], s: [[R`$12 - 12 = 0$ a $20 + 12 = 32$`], [R`$12 - 12 = 0$ and $20 + 12 = 32$`]] },
        { id: "q-avg-3", m: 1, q: [R`Mewn data am daldra disgyblion 16 oed (cm), mae un gwerth yn $1650$. Beth ddylech chi ei wneud?`, R`In data on the heights of 16-year-olds (cm), one value is $1650$. What should you do?`],
          o: [["Ei drin fel camgymeriad: ei gywiro neu ei ddileu", "Treat it as an error: correct or remove it"], ["Ei gadw: mae'n allanolyn go iawn", "Keep it: it is a genuine outlier"], ["Dyblu'r holl werthoedd eraill", "Double all the other values"]], k: 0,
          h: [R`A yw $1650$ cm yn bosibl?`, R`Is $1650$ cm possible?`], s: [[R`Nid oes neb yn $16.5$ m o daldra; mae'n debyg mai $165$ cm oedd e. Glanhewch y data.`], [R`Nobody is $16.5$ m tall; it was probably $165$ cm. Clean the data.`]] }
      ],
      c: [
        ["Amrywiant", "Variance", R`$\dfrac{\sum x^2}{n} - \bar{x}^2$`, R`$\dfrac{\sum x^2}{n} - \bar{x}^2$`],
        ["Allanolyn", "Outlier", R`Y tu allan i $Q_1 - 1.5\,\text{IQR}$ a $Q_3 + 1.5\,\text{IQR}$`, R`Outside $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$`],
        ["Amrediad rhyngchwartel", "Interquartile range", R`$Q_3 - Q_1$`, R`$Q_3 - Q_1$`]
      ]
    },
    {
      id: "diagrams", sec: "stats", cy: "Diagramau ystadegol", en: "Statistical diagrams",
      n: [
        [R`**Histogram:** arwynebedd y bar = amledd. Dwysedd amledd $= \dfrac{\text{amledd}}{\text{lled y dosbarth}}$.`, R`**Histogram:** bar area = frequency. Frequency density $= \dfrac{\text{frequency}}{\text{class width}}$.`],
        [R`**Diagram blwch a blewyn:** lleiaf, $Q_1$, canolrif, $Q_3$, mwyaf. **Amledd cronnus:** plotiwch yn erbyn ffin uchaf pob dosbarth; darllenwch y canolrif a'r chwartelau.`, R`**Box-and-whisker plot:** smallest, $Q_1$, median, $Q_3$, largest. **Cumulative frequency:** plot against the upper boundary of each class; read off the median and quartiles.`],
        [R`**Sgiw:** positif os yw'r gynffon i'r dde (cymedr > canolrif); negatif os yw i'r chwith; cymesur os ydynt yn hafal.`, R`**Skew:** positive if the tail is to the right (mean > median); negative if to the left; symmetric if they are equal.`]
      ],
      q: [
        { id: "q-data-3", m: 2, q: [R`Mae gan ddosbarth $10 \leq t < 25$ amledd $45$. Darganfyddwch y dwysedd amledd.`, R`The class $10 \leq t < 25$ has frequency $45$. Find the frequency density.`], a: [["", 3]],
          h: [R`Lled y dosbarth yw $15$.`, R`The class width is $15$.`], s: [R`$\dfrac{45}{15} = 3$`] },
        { id: "q-diag-1", m: 2, q: [R`Mewn histogram, mae gan y bar ar gyfer $20 \leq x < 30$ ddwysedd amledd $1.5$. Beth yw'r amledd?`, R`In a histogram, the bar for $20 \leq x < 30$ has frequency density $1.5$. What is the frequency?`], a: [["", 15]],
          h: [R`Amledd = dwysedd × lled`, R`Frequency = density × width`], s: [R`$1.5 \times 10 = 15$`] },
        { id: "q-diag-2", m: 1, q: [R`Mae gan set ddata gymedr $40$ a chanolrif $35$. Disgrifiwch y sgiw.`, R`A data set has mean $40$ and median $35$. Describe the skew.`],
          o: [["Sgiw positif", "Positive skew"], ["Sgiw negatif", "Negative skew"], ["Cymesur", "Symmetric"]], k: 0,
          h: [R`Ble mae'r gynffon hir yn tynnu'r cymedr?`, R`Where does the long tail pull the mean?`], s: [[R`Cymedr > canolrif, felly mae'r gynffon i'r dde: sgiw positif.`], [R`Mean > median, so the tail is to the right: positive skew.`]] },
        { id: "q-diag-3", m: 2, q: [R`Mae diagram blwch yn dangos $Q_1 = 14$, canolrif $20$, $Q_3 = 30$. Darganfyddwch yr IQR a'r terfyn uchaf ar gyfer allanolion.`, R`A box plot shows $Q_1 = 14$, median $20$, $Q_3 = 30$. Find the IQR and the upper limit for outliers.`], a: [["IQR", 16], ["Terfyn uchaf|Upper limit", 54]],
          h: R`$Q_3 + 1.5 \times \text{IQR}$`, s: [R`IQR $= 30 - 14 = 16$`, R`$30 + 1.5 \times 16 = 54$`] }
      ],
      c: [
        ["Dwysedd amledd", "Frequency density", "Amledd ÷ lled y dosbarth", "Frequency ÷ class width"],
        ["Sgiw positif", "Positive skew", "Cynffon i'r dde; cymedr > canolrif", "Tail to the right; mean > median"],
        ["Histogram", "Histogram", "Arwynebedd y bar = amledd", "Bar area = frequency"]
      ]
    },
    {
      id: "correlation", sec: "stats", cy: "Cydberthyniad ac atchwel", en: "Correlation and regression",
      n: [
        [R`**Diagram gwasgariad:** mae'n dangos a oes cysylltiad rhwng dau newidyn. Cydberthyniad positif, negatif neu ddim; cryf neu wan.`, R`**Scatter diagram:** shows whether two variables are linked. Positive, negative or zero correlation; strong or weak.`],
        [R`**Nid yw cydberthyniad yn profi achos.** Gall trydydd ffactor achosi'r ddau.`, R`**Correlation does not prove causation.** A third factor may cause both.`],
        [R`**Llinell atchwel** $y = a + bx$: defnyddiwch hi i ragfynegi $y$ o $x$. Mae **rhyngosod** (o fewn yr amrediad data) yn ddibynadwy; mae **allosod** (y tu allan) yn annibynadwy.`, R`**Regression line** $y = a + bx$: use it to predict $y$ from $x$. **Interpolation** (inside the data range) is reliable; **extrapolation** (outside it) is unreliable.`]
      ],
      q: [
        { id: "q-cor-1", m: 1, q: [R`Mae llinell atchwel $y = 2.5 + 0.8x$. Rhagfynegwch $y$ pan fo $x = 20$.`, R`A regression line is $y = 2.5 + 0.8x$. Predict $y$ when $x = 20$.`], a: [["$y =$", 18.5, 0.001]],
          h: R`$2.5 + 0.8 \times 20$`, s: [R`$2.5 + 16 = 18.5$`] },
        { id: "q-cor-2", m: 1, q: [R`Cafodd y llinell uchod ei chyfrifo o ddata gydag $x$ rhwng $10$ a $40$. A yw rhagfynegiad ar gyfer $x = 200$ yn ddibynadwy?`, R`The line above was found from data with $x$ between $10$ and $40$. Is a prediction for $x = 200$ reliable?`],
          o: [["Nac ydy: allosod yw e", "No: it is extrapolation"], ["Ydy: mae'r llinell yn gweithio ym mhobman", "Yes: the line works everywhere"], ["Ydy, os yw $y$ yn bositif", "Yes, if $y$ is positive"]], k: 0,
          h: [R`A yw $200$ y tu mewn i'r amrediad data?`, R`Is $200$ inside the data range?`], s: [[R`Mae $200$ ymhell y tu allan i $10$–$40$, felly allosod yw hyn: annibynadwy.`], [R`$200$ is far outside $10$–$40$, so this is extrapolation: unreliable.`]] },
        { id: "q-cor-3", m: 1, q: [R`Mae gwerthiant hufen iâ a nifer y llosgiadau haul yn gydberthynol iawn. Beth yw'r casgliad gorau?`, R`Ice cream sales and the number of sunburn cases are strongly correlated. What is the best conclusion?`],
          o: [["Mae'r ddau yn debygol o gael eu hachosi gan dywydd poeth", "Both are probably caused by hot weather"], ["Mae hufen iâ yn achosi llosg haul", "Ice cream causes sunburn"], ["Nid oes cysylltiad", "There is no link"]], k: 0,
          h: [R`Cydberthyniad ≠ achos.`, R`Correlation ≠ causation.`], s: [[R`Mae trydydd ffactor (tywydd poeth) yn achosi'r ddau.`], [R`A third factor (hot weather) causes both.`]] },
        { id: "q-cor-4", m: 1, q: [R`Pa werth sy'n dangos y cydberthyniad negatif cryfaf?`, R`Which value shows the strongest negative correlation?`],
          o: [[R`$-0.9$`, R`$-0.9$`], [R`$-0.2$`, R`$-0.2$`], [R`$0.5$`, R`$0.5$`], [R`$0.8$`, R`$0.8$`]], k: 0,
          h: [R`Agos at $-1$ = negatif cryf.`, R`Close to $-1$ = strong negative.`], s: [R`$-0.9$`] }
      ],
      c: [
        ["Allosod", "Extrapolation", "Rhagfynegi y tu allan i'r data: annibynadwy", "Predicting outside the data: unreliable"],
        ["Cydberthyniad", "Correlation", "Cysylltiad, nid achos", "Association, not causation"]
      ]
    },
    {
      id: "probability", sec: "stats", cy: "Tebygolrwydd", en: "Probability",
      n: [
        [R`**Cydanghynhwysol:** ni all y ddau ddigwydd: $P(A \cup B) = P(A) + P(B)$. **Annibynnol:** nid yw un yn effeithio ar y llall: $P(A \cap B) = P(A)P(B)$.`, R`**Mutually exclusive:** both can't happen: $P(A \cup B) = P(A) + P(B)$. **Independent:** one doesn't affect the other: $P(A \cap B) = P(A)P(B)$.`],
        [R`Yn gyffredinol: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. $A'$ = "nid $A$".`, R`In general: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. $A'$ = "not $A$".`],
        [R`**Diagram Venn:** llenwch y rhan ganol ($A \cap B$) yn gyntaf, yna'r gweddill.`, R`**Venn diagram:** fill the middle ($A \cap B$) first, then the rest.`]
      ],
      q: [
        { id: "q-prob-1", m: 2, q: [R`Mae $P(A) = 0.4$, $P(B) = 0.5$ ac mae $A$ a $B$ yn annibynnol. Darganfyddwch $P(A \cup B)$.`, R`$P(A) = 0.4$, $P(B) = 0.5$ and $A$ and $B$ are independent. Find $P(A \cup B)$.`], a: [["", 0.7, 0.001]],
          h: R`$P(A \cap B) = 0.4 \times 0.5$`, s: [R`$P(A \cap B) = 0.2$`, R`$0.4 + 0.5 - 0.2 = 0.7$`] },
        { id: "q-prob-2", m: 2, q: [R`Mae $P(A) = 0.3$, $P(B) = 0.6$ a $P(A \cup B) = 0.72$. Darganfyddwch $P(A \cap B)$.`, R`$P(A) = 0.3$, $P(B) = 0.6$ and $P(A \cup B) = 0.72$. Find $P(A \cap B)$.`], a: [[R`$P(A \cap B) =$`, 0.18, 0.001]],
          h: R`$P(A) + P(B) - P(A \cup B)$`, s: [R`$0.3 + 0.6 - 0.72 = 0.18$`] },
        { id: "q-prob-3", m: 1, q: [R`Gyda'r un gwerthoedd ($P(A) = 0.3$, $P(B) = 0.6$, $P(A \cap B) = 0.18$), a yw $A$ a $B$ yn annibynnol?`, R`With the same values ($P(A) = 0.3$, $P(B) = 0.6$, $P(A \cap B) = 0.18$), are $A$ and $B$ independent?`],
          o: YN, k: 0, h: R`$P(A) \times P(B) = ?$`, s: [[R`$0.3 \times 0.6 = 0.18 = P(A \cap B)$, felly ydyn.`], [R`$0.3 \times 0.6 = 0.18 = P(A \cap B)$, so yes.`]] },
        { id: "q-prob-4", m: 2, q: [R`Mae $A$ a $B$ yn gydanghynhwysol gyda $P(A) = 0.25$ a $P(B) = 0.4$. Darganfyddwch $P(A \cup B)$ a $P(\text{dim un})$.`, R`$A$ and $B$ are mutually exclusive with $P(A) = 0.25$ and $P(B) = 0.4$. Find $P(A \cup B)$ and $P(\text{neither})$.`], a: [[R`$P(A \cup B)$`, 0.65, 0.001], [R`Dim un|Neither`, 0.35, 0.001]],
          h: R`$P(A \cap B) = 0$`, s: [R`$0.25 + 0.4 = 0.65$`, R`$1 - 0.65 = 0.35$`] },
        { id: "q-prob-5", m: 3, q: [R`Mewn dosbarth o $30$, mae $18$ yn chwarae pêl-droed, $12$ yn chwarae rygbi a $5$ yn chwarae'r ddau. Darganfyddwch y tebygolrwydd nad yw disgybl ar hap yn chwarae'r naill na'r llall (ffracsiwn neu ddegolyn).`, R`In a class of $30$, $18$ play football, $12$ play rugby and $5$ play both. Find the probability a random pupil plays neither (fraction or decimal).`], a: [["", 1 / 6, 0.002]],
          h: [R`Nifer sy'n chwarae o leiaf un $= 18 + 12 - 5$.`, R`Number playing at least one $= 18 + 12 - 5$.`], s: [R`$18 + 12 - 5 = 25$`, R`$\dfrac{30 - 25}{30} = \dfrac{1}{6}$`] }
      ],
      c: [
        ["Annibynnol", "Independent", R`$P(A \cap B) = P(A)P(B)$`, R`$P(A \cap B) = P(A)P(B)$`],
        ["Cydanghynhwysol", "Mutually exclusive", R`$P(A \cap B) = 0$`, R`$P(A \cap B) = 0$`],
        ["Rheol adio", "Addition rule", R`$P(A) + P(B) - P(A \cap B)$`, R`$P(A) + P(B) - P(A \cap B)$`]
      ]
    },
    {
      id: "binomialdist", sec: "stats", cy: "Y dosraniad binomaidd", en: "The binomial distribution",
      n: [
        [R`$X \sim B(n, p)$ pan fo: nifer sefydlog $n$ o dreialon **annibynnol**, dau ganlyniad (llwyddiant/methiant), tebygolrwydd llwyddiant $p$ **cyson**.`, R`$X \sim B(n, p)$ when there is: a fixed number $n$ of **independent** trials, two outcomes (success/failure), a **constant** probability of success $p$.`],
        [R`$P(X = r) = \dbinom{n}{r}p^r(1-p)^{n-r}$. Ar gyfrifiannell: "Binomial PD" ar gyfer $P(X = r)$, "Binomial CD" ar gyfer $P(X \leq r)$.`, R`$P(X = r) = \dbinom{n}{r}p^r(1-p)^{n-r}$. On a calculator: "Binomial PD" for $P(X = r)$, "Binomial CD" for $P(X \leq r)$.`],
        [R`$P(X \geq r) = 1 - P(X \leq r - 1)$. Gwyliwch y gair "o leiaf" a "mwy na".`, R`$P(X \geq r) = 1 - P(X \leq r - 1)$. Watch for "at least" and "more than".`]
      ],
      q: [
        { id: "q-dist-1", m: 2, q: [R`$X \sim B(10, 0.3)$. Darganfyddwch $P(X = 2)$ yn gywir i 4 lle degol.`, R`$X \sim B(10, 0.3)$. Find $P(X = 2)$ correct to 4 decimal places.`], a: [["", 0.2335, 0.00005]],
          h: R`$\binom{10}{2}(0.3)^2(0.7)^8$`, s: [R`$45 \times 0.09 \times 0.7^8 \approx 0.2335$`] },
        { id: "q-bd-1", m: 2, q: [R`$X \sim B(12, 0.4)$. Darganfyddwch $P(X \leq 3)$ (4 lle degol).`, R`$X \sim B(12, 0.4)$. Find $P(X \leq 3)$ (4 decimal places).`], a: [["", 0.2253, 0.00005]],
          h: [R`Binomial CD gydag $x = 3$.`, R`Binomial CD with $x = 3$.`], s: [R`$P(X \leq 3) \approx 0.2253$`] },
        { id: "q-bd-2", m: 3, q: [R`Mae darn arian teg yn cael ei daflu $8$ gwaith. Darganfyddwch y tebygolrwydd o gael o leiaf $6$ phen (4 lle degol).`, R`A fair coin is tossed $8$ times. Find the probability of getting at least $6$ heads (4 decimal places).`], a: [["", 0.1445, 0.00005]],
          h: R`$P(X \geq 6) = 1 - P(X \leq 5)$`, s: [R`$P(6) + P(7) + P(8) = \dfrac{28 + 8 + 1}{256}$`, R`$= \dfrac{37}{256} \approx 0.1445$`] },
        { id: "q-bd-3", m: 1, q: [R`Pa sefyllfa **nad** yw'n addas ar gyfer model binomaidd?`, R`Which situation is **not** suitable for a binomial model?`],
          o: [["Tynnu cardiau o becyn heb eu rhoi'n ôl, nes cael ace", "Drawing cards from a pack without replacing them, until you get an ace"], ["Nifer y chwechau mewn 20 tafliad dis", "The number of sixes in 20 dice rolls"], ["Nifer y bylbiau diffygiol mewn bocs o 50, $p = 0.02$", "The number of faulty bulbs in a box of 50, $p = 0.02$"]], k: 0,
          h: [R`Gwiriwch: $n$ sefydlog? $p$ cyson?`, R`Check: fixed $n$? constant $p$?`], s: [[R`Nid yw nifer y treialon yn sefydlog, ac mae $p$ yn newid heb amnewid.`], [R`The number of trials isn't fixed, and $p$ changes without replacement.`]] }
      ],
      c: [
        ["Amodau binomaidd", "Binomial conditions", R`$n$ sefydlog, annibynnol, dau ganlyniad, $p$ cyson`, R`Fixed $n$, independent, two outcomes, constant $p$`],
        [R`$P(X \geq r)$`, R`$P(X \geq r)$`, R`$1 - P(X \leq r - 1)$`, R`$1 - P(X \leq r - 1)$`]
      ]
    },
    {
      id: "poisson", sec: "stats", cy: "Poisson ac unffurf arwahanol", en: "Poisson and discrete uniform",
      n: [
        [R`$X \sim \text{Po}(\lambda)$ ar gyfer digwyddiadau sy'n digwydd **ar hap**, yn **annibynnol** ac ar **gyfradd gyson**, e.e. galwadau yr awr. $\lambda$ = nifer cymedrig yn y cyfnod.`, R`$X \sim \text{Po}(\lambda)$ for events that happen **randomly**, **independently** and at a **constant rate**, e.g. calls per hour. $\lambda$ = mean number in the period.`],
        [R`$P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$. Newidiwch $\lambda$ os yw'r cyfnod yn newid: 3 yr awr → 6 mewn 2 awr.`, R`$P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$. Scale $\lambda$ if the period changes: 3 per hour → 6 in 2 hours.`],
        [R`**Unffurf arwahanol:** $n$ canlyniad, pob un â thebygolrwydd $\dfrac{1}{n}$, e.e. dis teg.`, R`**Discrete uniform:** $n$ outcomes, each with probability $\dfrac{1}{n}$, e.g. a fair dice.`]
      ],
      q: [
        { id: "q-dist-2", m: 2, q: [R`$Y \sim \text{Po}(4)$. Darganfyddwch $P(Y = 2)$ yn gywir i 4 lle degol.`, R`$Y \sim \text{Po}(4)$. Find $P(Y = 2)$ correct to 4 decimal places.`], a: [["", 0.1465, 0.00005]],
          h: R`$\dfrac{e^{-4}4^2}{2!}$`, s: [R`$8e^{-4} \approx 0.1465$`] },
        { id: "q-po-1", m: 2, q: [R`$X \sim \text{Po}(2.5)$. Darganfyddwch $P(X \leq 1)$ (4 lle degol).`, R`$X \sim \text{Po}(2.5)$. Find $P(X \leq 1)$ (4 decimal places).`], a: [["", 0.2873, 0.00005]],
          h: R`$P(0) + P(1)$`, s: [R`$e^{-2.5}(1 + 2.5) \approx 0.2873$`] },
        { id: "q-po-2", m: 2, q: [R`Mae swyddfa yn cael $3$ galwad yr awr ar gyfartaledd. Darganfyddwch y tebygolrwydd o ddim galwadau mewn $2$ awr (4 lle degol).`, R`An office gets $3$ calls an hour on average. Find the probability of no calls in $2$ hours (4 decimal places).`], a: [["", 0.0025, 0.00005]],
          h: R`$\lambda = 6$`, s: [R`$P(X = 0) = e^{-6} \approx 0.0025$`] },
        { id: "q-po-3", m: 1, q: [R`Mae dis teg 8 ochr wedi'i rifo $1$–$8$. Darganfyddwch $P(X > 5)$.`, R`A fair 8-sided dice is numbered $1$–$8$. Find $P(X > 5)$.`], a: [["", 0.375, 0.001]],
          h: R`$X = 6, 7, 8$`, s: [R`$\dfrac{3}{8} = 0.375$`] },
        { id: "q-po-4", m: 1, q: [R`Pryd **nad** yw model Poisson yn addas?`, R`When is a Poisson model **not** suitable?`],
          o: [["Pan fo digwyddiadau'n dod mewn clystyrau", "When events come in clusters"], ["Pan fo digwyddiadau ar hap", "When events are random"], ["Pan fo'r gyfradd yn gyson", "When the rate is constant"]], k: 0,
          h: [R`Rhaid i ddigwyddiadau fod yn annibynnol.`, R`Events must be independent.`], s: [[R`Mae clystyrau yn golygu nad yw'r digwyddiadau'n annibynnol.`], [R`Clusters mean the events are not independent.`]] }
      ],
      c: [
        ["Amodau Poisson", "Poisson conditions", "Ar hap, yn annibynnol, ar gyfradd gyson", "Random, independent, constant rate"],
        [R`$P(X = r)$, Poisson`, R`$P(X = r)$, Poisson`, R`$\dfrac{e^{-\lambda}\lambda^r}{r!}$`, R`$\dfrac{e^{-\lambda}\lambda^r}{r!}$`],
        ["Unffurf arwahanol", "Discrete uniform", R`Pob canlyniad yn $\tfrac{1}{n}$`, R`Every outcome $\tfrac{1}{n}$`]
      ]
    },
    {
      id: "hyptest", sec: "stats", cy: "Profi rhagdybiaeth", en: "Hypothesis testing",
      n: [
        [R`$H_0$: y rhagdybiaeth nwl (e.e. $p = 0.3$). $H_1$: y rhagdybiaeth arall: $p > 0.3$ neu $p < 0.3$ (**unochrog**), $p \neq 0.3$ (**dwyochrog**).`, R`$H_0$: the null hypothesis (e.g. $p = 0.3$). $H_1$: the alternative: $p > 0.3$ or $p < 0.3$ (**one-tailed**), $p \neq 0.3$ (**two-tailed**).`],
        [R`**Gwerth-p:** tebygolrwydd cael canlyniad mor eithafol, os yw $H_0$ yn wir. Os yw'n llai na'r lefel arwyddocâd, gwrthodwch $H_0$. Prawf dwyochrog: cymharwch â hanner y lefel.`, R`**p-value:** the probability of a result this extreme, if $H_0$ is true. If it is less than the significance level, reject $H_0$. Two-tailed test: compare with half the level.`],
        [R`**Rhanbarth critigol:** y gwerthoedd sy'n arwain at wrthod $H_0$. **Gwall Math I:** gwrthod $H_0$ pan mae'n wir. **Gwall Math II:** peidio â gwrthod $H_0$ pan mae'n anwir.`, R`**Critical region:** the values that lead to rejecting $H_0$. **Type I error:** rejecting $H_0$ when it is true. **Type II error:** not rejecting $H_0$ when it is false.`],
        [R`Gorffennwch bob amser gyda chasgliad **mewn cyd-destun**.`, R`Always finish with a conclusion **in context**.`]
      ],
      q: [
        { id: "q-hyp-1", m: 3, q: [R`$X \sim B(20, 0.3)$ dan $H_0: p = 0.3$, gyda $H_1: p > 0.3$. Mewn sampl, $X = 10$. Darganfyddwch y gwerth-p $P(X \geq 10)$ yn gywir i 4 lle degol.`, R`$X \sim B(20, 0.3)$ under $H_0: p = 0.3$, with $H_1: p > 0.3$. In a sample, $X = 10$. Find the p-value $P(X \geq 10)$ correct to 4 decimal places.`], a: [["Gwerth-p|p-value", 0.048, 0.0001]],
          h: R`$P(X \geq 10) = 1 - P(X \leq 9)$`, s: [R`$1 - 0.9520 = 0.0480$`] },
        { id: "q-hyp-3", m: 1, q: [R`Gyda gwerth-p $0.0480$, ar lefel $5\%$, beth yw'r casgliad?`, R`With p-value $0.0480$, at the $5\%$ level, what is the conclusion?`],
          o: [[R`Gwrthod $H_0$: mae tystiolaeth bod $p > 0.3$`, R`Reject $H_0$: there is evidence that $p > 0.3$`], [R`Peidio â gwrthod $H_0$`, R`Do not reject $H_0$`], [R`Profi bod $p = 0.3$`, R`Prove that $p = 0.3$`]], k: 0,
          h: R`$0.048 < 0.05$?`, s: [[R`$0.0480 < 0.05$, felly gwrthodwch $H_0$.`], [R`$0.0480 < 0.05$, so reject $H_0$.`]] },
        { id: "q-hyp-2", m: 1, q: [R`Beth yw tebygolrwydd gwall Math I yn y prawf uchod os yw'r rhanbarth critigol yn $X \geq 10$? (4 lle degol)`, R`What is the probability of a Type I error in the test above if the critical region is $X \geq 10$? (4 decimal places)`], a: [["", 0.048, 0.0001]],
          h: [R`Gwall Math I = bod yn y rhanbarth critigol pan fo $H_0$ yn wir.`, R`Type I error = landing in the critical region when $H_0$ is true.`], s: [R`$P(X \geq 10 \mid p = 0.3) \approx 0.0480$`] },
        { id: "q-hyp-4", m: 3, q: [R`Mae darn arian yn cael ei daflu $20$ gwaith: $15$ pen. Profwch $H_0: p = 0.5$ yn erbyn $H_1: p \neq 0.5$ ar lefel $5\%$. Darganfyddwch $P(X \geq 15)$ (4 lle degol).`, R`A coin is tossed $20$ times: $15$ heads. Test $H_0: p = 0.5$ against $H_1: p \neq 0.5$ at the $5\%$ level. Find $P(X \geq 15)$ (4 decimal places).`], a: [["", 0.0207, 0.00005]],
          h: [R`Prawf dwyochrog: cymharwch â $0.025$.`, R`Two-tailed: compare with $0.025$.`], s: [[R`$P(X \geq 15) \approx 0.0207$`, R`$0.0207 < 0.025$, felly gwrthodwch $H_0$: mae tystiolaeth bod y darn arian yn annheg.`], [R`$P(X \geq 15) \approx 0.0207$`, R`$0.0207 < 0.025$, so reject $H_0$: there is evidence the coin is biased.`]] },
        { id: "q-hyp-5", m: 1, q: [R`Beth yw gwall Math II?`, R`What is a Type II error?`],
          o: [[R`Peidio â gwrthod $H_0$ pan mae'n anwir`, R`Not rejecting $H_0$ when it is false`], [R`Gwrthod $H_0$ pan mae'n wir`, R`Rejecting $H_0$ when it is true`], [R`Defnyddio'r lefel arwyddocâd anghywir`, R`Using the wrong significance level`]], k: 0,
          h: [R`Math I = gwrthod yn anghywir.`, R`Type I = wrongly rejecting.`], s: [[R`Math II = methu â gwrthod $H_0$ anwir.`], [R`Type II = failing to reject a false $H_0$.`]] }
      ],
      c: [
        ["Gwall Math I", "Type I error", R`Gwrthod $H_0$ pan mae'n wir`, R`Rejecting $H_0$ when it is true`],
        ["Gwall Math II", "Type II error", R`Peidio â gwrthod $H_0$ pan mae'n anwir`, R`Not rejecting $H_0$ when it is false`],
        ["Gwerth-p", "p-value", R`$P$(canlyniad mor eithafol $\mid H_0$)`, R`$P$(result this extreme $\mid H_0$)`],
        ["Prawf dwyochrog", "Two-tailed test", "Cymharu pob cynffon â hanner y lefel", "Compare each tail with half the level"]
      ]
    },
    // ---------------- Mecaneg / Mechanics ----------------
    {
      id: "units", sec: "mech", cy: "Meintiau ac unedau", en: "Quantities and units",
      n: [
        [R`**Unedau sylfaenol SI a ddefnyddir mewn mecaneg:** hyd (metr, m), amser (eiliad, s), màs (cilogram, kg).`, R`**SI base units used in mechanics:** length (metre, m), time (second, s), mass (kilogram, kg).`],
        [R`**Unedau deilliedig:** cyflymder m s$^{-1}$, cyflymiad m s$^{-2}$, grym a phwysau newton N $=$ kg m s$^{-2}$.`, R`**Derived units:** velocity m s$^{-1}$, acceleration m s$^{-2}$, force and weight newton N $=$ kg m s$^{-2}$.`],
        [R`**Màs** (kg) yw faint o fater; **pwysau** (N) yw'r grym disgyrchiant: $W = mg$, $g = 9.8$ m s$^{-2}$.`, R`**Mass** (kg) is the amount of matter; **weight** (N) is the gravitational force: $W = mg$, $g = 9.8$ m s$^{-2}$.`]
      ],
      q: [
        { id: "q-unit-1", m: 1, q: [R`Trawsnewidiwch $72$ km h$^{-1}$ i m s$^{-1}$.`, R`Convert $72$ km h$^{-1}$ to m s$^{-1}$.`], a: [["", 20]],
          h: R`$\times 1000 \div 3600$`, s: [R`$\dfrac{72\,000}{3600} = 20$ m s$^{-1}$`] },
        { id: "q-unit-2", m: 1, q: [R`Darganfyddwch bwysau màs $2$ kg.`, R`Find the weight of a $2$ kg mass.`], a: [["N", 19.6, 0.001]],
          h: R`$W = mg$`, s: [R`$2 \times 9.8 = 19.6$ N`] },
        { id: "q-unit-3", m: 1, q: [R`Beth yw'r newton mewn unedau sylfaenol SI?`, R`What is the newton in SI base units?`],
          o: [[R`kg m s$^{-2}$`, R`kg m s$^{-2}$`], [R`kg m s$^{-1}$`, R`kg m s$^{-1}$`], [R`kg s$^{-2}$`, R`kg s$^{-2}$`]], k: 0,
          h: R`$F = ma$`, s: [R`kg $\times$ m s$^{-2}$ = kg m s$^{-2}$`] }
      ],
      c: [
        ["Pwysau", "Weight", R`$W = mg$ (N)`, R`$W = mg$ (N)`],
        ["Uned cyflymiad", "Unit of acceleration", R`m s$^{-2}$`, R`m s$^{-2}$`],
        ["Newton", "Newton", R`kg m s$^{-2}$`, R`kg m s$^{-2}$`]
      ]
    },
    {
      id: "motiongraphs", sec: "mech", cy: "Graffiau mudiant", en: "Motion graphs",
      n: [
        [R`**Dadleoliad** yw safle o'i gymharu â'r tarddbwynt (gyda chyfeiriad); **pellter** yw cyfanswm y llwybr. **Cyflymder** sydd â chyfeiriad; **buanedd** sydd heb.`, R`**Displacement** is position relative to the origin (with direction); **distance** is the total path. **Velocity** has direction; **speed** doesn't.`],
        [R`**Graff dadleoliad–amser:** graddiant = cyflymder.`, R`**Displacement–time graph:** gradient = velocity.`],
        [R`**Graff cyflymder–amser:** graddiant = cyflymiad; arwynebedd oddi tano = dadleoliad.`, R`**Velocity–time graph:** gradient = acceleration; area under it = displacement.`]
      ],
      q: [
        { id: "q-mg-1", m: 4, q: [R`Mae car yn cyflymu o ddisymudedd i $12$ m s$^{-1}$ mewn $4$ s, yn teithio ar $12$ m s$^{-1}$ am $6$ s, yna'n arafu i ddisymudedd mewn $2$ s. Darganfyddwch y pellter cyfan a'r arafiad.`, R`A car accelerates from rest to $12$ m s$^{-1}$ in $4$ s, travels at $12$ m s$^{-1}$ for $6$ s, then slows to rest in $2$ s. Find the total distance and the deceleration.`], a: [["Pellter|Distance", 108], ["Arafiad|Deceleration", 6]],
          h: [R`Brasluniwch y graff $v$–$t$: trapesiwm.`, R`Sketch the $v$–$t$ graph: a trapezium.`], s: [R`$\tfrac{1}{2}(4)(12) + 6(12) + \tfrac{1}{2}(2)(12) = 24 + 72 + 12 = 108$ m`, R`$\dfrac{12}{2} = 6$ m s$^{-2}$`] },
        { id: "q-mg-2", m: 1, q: [R`Beth mae graddiant graff dadleoliad–amser yn ei roi?`, R`What does the gradient of a displacement–time graph give?`],
          o: [["Cyflymder", "Velocity"], ["Cyflymiad", "Acceleration"], ["Pellter", "Distance"]], k: 0,
          h: [R`Newid dadleoliad ÷ amser.`, R`Change in displacement ÷ time.`], s: [[R`Cyflymder.`], [R`Velocity.`]] },
        { id: "q-mg-3", m: 1, q: [R`Beth mae'r arwynebedd o dan graff cyflymder–amser yn ei roi?`, R`What does the area under a velocity–time graph give?`],
          o: [["Dadleoliad", "Displacement"], ["Cyflymiad", "Acceleration"], ["Grym", "Force"]], k: 0,
          h: [R`cyflymder × amser = ?`, R`velocity × time = ?`], s: [[R`Dadleoliad.`], [R`Displacement.`]] }
      ],
      c: [
        ["Graddiant graff $s$–$t$", "Gradient of an $s$–$t$ graph", "Cyflymder", "Velocity"],
        ["Graddiant graff $v$–$t$", "Gradient of a $v$–$t$ graph", "Cyflymiad", "Acceleration"],
        ["Arwynebedd o dan graff $v$–$t$", "Area under a $v$–$t$ graph", "Dadleoliad", "Displacement"]
      ]
    },
    {
      id: "suvat", sec: "mech", cy: "Cyflymiad cyson (suvat)", en: "Constant acceleration (suvat)",
      n: [
        [R`$s$ dadleoliad, $u$ cyflymder cychwynnol, $v$ cyflymder terfynol, $a$ cyflymiad, $t$ amser. Ysgrifennwch y tri rydych chi'n eu gwybod a'r un rydych chi ei eisiau.`, R`$s$ displacement, $u$ initial velocity, $v$ final velocity, $a$ acceleration, $t$ time. Write down the three you know and the one you want.`],
        [R`$v = u + at$, $\;s = ut + \tfrac{1}{2}at^2$, $\;v^2 = u^2 + 2as$, $\;s = \tfrac{1}{2}(u + v)t$, $\;s = vt - \tfrac{1}{2}at^2$.`, R`$v = u + at$, $\;s = ut + \tfrac{1}{2}at^2$, $\;v^2 = u^2 + 2as$, $\;s = \tfrac{1}{2}(u + v)t$, $\;s = vt - \tfrac{1}{2}at^2$.`],
        [R`**Mudiant fertigol:** $a = -9.8$ m s$^{-2}$ os yw i fyny yn bositif. Ar y pwynt uchaf, $v = 0$. "Disymud" = $u = 0$.`, R`**Vertical motion:** $a = -9.8$ m s$^{-2}$ if up is positive. At the highest point, $v = 0$. "From rest" = $u = 0$.`]
      ],
      q: [
        { id: "q-kin-1", m: 3, q: [R`Mae car yn cyflymu o $5$ m s$^{-1}$ i $25$ m s$^{-1}$ mewn $4$ s. Darganfyddwch y cyflymiad a'r pellter a deithiwyd.`, R`A car accelerates from $5$ m s$^{-1}$ to $25$ m s$^{-1}$ in $4$ s. Find the acceleration and the distance travelled.`], a: [["$a =$", 5], ["$s =$", 60]],
          h: [R`$v = u + at$ a $s = \tfrac{1}{2}(u + v)t$`, R`$v = u + at$ and $s = \tfrac{1}{2}(u + v)t$`], s: [R`$25 = 5 + 4a \Rightarrow a = 5$ m s$^{-2}$`, R`$s = \tfrac{1}{2}(5 + 25)(4) = 60$ m`] },
        { id: "q-suv-1", m: 3, q: [R`Mae car yn brecio o $30$ m s$^{-1}$ i ddisymudedd dros $75$ m. Darganfyddwch yr arafiad a'r amser a gymerwyd.`, R`A car brakes from $30$ m s$^{-1}$ to rest over $75$ m. Find the deceleration and the time taken.`], a: [["Arafiad|Deceleration", 6], ["$t =$", 5]],
          h: R`$v^2 = u^2 + 2as$`, s: [R`$0 = 900 + 150a \Rightarrow a = -6$`, R`$0 = 30 - 6t \Rightarrow t = 5$ s`] },
        { id: "q-kin-2", m: 3, q: [R`Mae pêl yn cael ei thaflu'n fertigol i fyny ar $14.7$ m s$^{-1}$. Darganfyddwch yr uchder mwyaf a'r amser i'w gyrraedd.`, R`A ball is thrown vertically upwards at $14.7$ m s$^{-1}$. Find the greatest height and the time to reach it.`], a: [["Uchder|Height", 11.025, 0.01], ["Amser|Time", 1.5, 0.01]],
          h: [R`Ar y pwynt uchaf, $v = 0$.`, R`At the highest point, $v = 0$.`], s: [R`$0 = 14.7^2 - 2(9.8)s \Rightarrow s = 11.025$ m`, R`$0 = 14.7 - 9.8t \Rightarrow t = 1.5$ s`] },
        { id: "q-suv-2", m: 3, q: [R`Mae carreg yn cael ei gollwng o uchder $44.1$ m. Darganfyddwch yr amser i daro'r llawr a'r buanedd wrth daro.`, R`A stone is dropped from a height of $44.1$ m. Find the time to hit the ground and the speed on impact.`], a: [["$t =$", 3, 0.01], ["$v =$", 29.4, 0.01]],
          h: [R`Cymerwch i lawr yn bositif, $u = 0$.`, R`Take down as positive, $u = 0$.`], s: [R`$44.1 = \tfrac{1}{2}(9.8)t^2 \Rightarrow t^2 = 9 \Rightarrow t = 3$ s`, R`$v = 9.8 \times 3 = 29.4$ m s$^{-1}$`] }
      ],
      c: [
        ["suvat heb $t$", "suvat without $t$", R`$v^2 = u^2 + 2as$`, R`$v^2 = u^2 + 2as$`],
        ["suvat heb $v$", "suvat without $v$", R`$s = ut + \tfrac{1}{2}at^2$`, R`$s = ut + \tfrac{1}{2}at^2$`],
        ["Pwynt uchaf", "Highest point", R`$v = 0$`, R`$v = 0$`]
      ]
    },
    {
      id: "varacc", sec: "mech", cy: "Cyflymiad newidiol", en: "Variable acceleration",
      n: [
        [R`Pan nad yw'r cyflymiad yn gyson, **ni allwch ddefnyddio suvat**. Defnyddiwch galcwlws.`, R`When acceleration isn't constant, **you can't use suvat**. Use calculus.`],
        [R`Differu: $s \to v \to a$: $\;v = \dfrac{ds}{dt}$, $\;a = \dfrac{dv}{dt}$.`, R`Differentiate: $s \to v \to a$: $\;v = \dfrac{ds}{dt}$, $\;a = \dfrac{dv}{dt}$.`],
        [R`Integru: $a \to v \to s$: $\;v = \displaystyle\int a\,dt$, $\;s = \displaystyle\int v\,dt$. Defnyddiwch yr amodau cychwynnol i ddarganfod $+\,c$. "Disymud ar unwaith" = $v = 0$.`, R`Integrate: $a \to v \to s$: $\;v = \displaystyle\int a\,dt$, $\;s = \displaystyle\int v\,dt$. Use initial conditions to find $+\,c$. "Instantaneously at rest" = $v = 0$.`]
      ],
      q: [
        { id: "q-kin-3", m: 3, q: [R`Mae gronyn yn symud fel bod $v = 3t^2 - 4t$. Darganfyddwch y cyflymiad pan fo $t = 2$, a'r dadleoliad o $t = 0$ i $t = 3$.`, R`A particle moves so that $v = 3t^2 - 4t$. Find the acceleration when $t = 2$, and the displacement from $t = 0$ to $t = 3$.`], a: [["$a =$", 8], ["$s =$", 9]],
          h: [R`Differwch ar gyfer $a$; integrwch ar gyfer $s$.`, R`Differentiate for $a$; integrate for $s$.`], s: [R`$a = 6t - 4 = 8$`, R`$s = [t^3 - 2t^2]_0^3 = 27 - 18 = 9$`] },
        { id: "q-va-1", m: 3, q: [R`Mae $s = t^3 - 6t^2 + 9t$. Darganfyddwch yr amseroedd pan fo'r gronyn yn ddisymud ar unwaith.`, R`$s = t^3 - 6t^2 + 9t$. Find the times when the particle is instantaneously at rest.`], a: [["$t =$", 1], ["$t =$", 3]], u: 1,
          h: R`$v = \dfrac{ds}{dt} = 0$`, s: [R`$v = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$`, R`$t = 1, 3$`] },
        { id: "q-va-2", m: 3, q: [R`Mae $a = 6t$ ac mae $v = 2$ pan fo $t = 0$. Darganfyddwch $v$ pan fo $t = 2$.`, R`$a = 6t$ and $v = 2$ when $t = 0$. Find $v$ when $t = 2$.`], a: [["$v =$", 14]],
          h: R`$v = \displaystyle\int 6t\,dt = 3t^2 + c$`, s: [R`$v = 3t^2 + 2$`, R`$v(2) = 12 + 2 = 14$`] }
      ],
      c: [
        [R`$v$ o $s$`, R`$v$ from $s$`, R`$v = \dfrac{ds}{dt}$`, R`$v = \dfrac{ds}{dt}$`],
        [R`$v$ o $a$`, R`$v$ from $a$`, R`$v = \displaystyle\int a\,dt$`, R`$v = \displaystyle\int a\,dt$`],
        ["Disymud ar unwaith", "Instantaneously at rest", R`$v = 0$`, R`$v = 0$`]
      ]
    },
    {
      id: "newton", sec: "mech", cy: "Grymoedd a deddfau Newton", en: "Forces and Newton's laws",
      n: [
        [R`**Deddf 1af:** heb rym cydeffaith, mae gwrthrych yn aros yn ddisymud neu'n symud ar gyflymder cyson. **Ail:** $F = ma$. **Trydedd:** mae grymoedd yn dod mewn parau hafal a dirgroes ar **wrthrychau gwahanol**.`, R`**1st law:** with no resultant force, an object stays at rest or moves at constant velocity. **2nd:** $F = ma$. **3rd:** forces come in equal and opposite pairs on **different objects**.`],
        [R`Grymoedd: **pwysau** $mg$, **adwaith normal** $R$, **tyniant** $T$ (llinyn), **gwthiad** (rhoden). Lluniwch ddiagram grymoedd bob tro.`, R`Forces: **weight** $mg$, **normal reaction** $R$, **tension** $T$ (string), **thrust** (rod). Always draw a force diagram.`],
        [R`**Lifft:** cyflymu i fyny: $R - mg = ma$; cyflymu i lawr: $mg - R = ma$. **Cydbwysedd:** grym cydeffaith sero ym mhob cyfeiriad.`, R`**Lift:** accelerating up: $R - mg = ma$; accelerating down: $mg - R = ma$. **Equilibrium:** zero resultant force in every direction.`]
      ],
      q: [
        { id: "q-for-1", m: 2, q: [R`Mae person $70$ kg mewn lifft sy'n cyflymu i fyny ar $0.5$ m s$^{-2}$. Darganfyddwch y grym adwaith o'r llawr.`, R`A $70$ kg person is in a lift accelerating upwards at $0.5$ m s$^{-2}$. Find the reaction force from the floor.`], a: [["$R =$", 721, 0.5]],
          h: R`$R - 70g = 70 \times 0.5$`, s: [R`$R = 70(9.8 + 0.5) = 721$ N`] },
        { id: "q-nw-1", m: 2, q: [R`Mae gan gar $1200$ kg rym gyrru $3000$ N a gwrthiant $600$ N. Darganfyddwch y cyflymiad.`, R`A $1200$ kg car has a driving force of $3000$ N and resistance $600$ N. Find the acceleration.`], a: [["$a =$", 2]],
          h: R`$3000 - 600 = 1200a$`, s: [R`$a = \dfrac{2400}{1200} = 2$ m s$^{-2}$`] },
        { id: "q-nw-2", m: 3, q: [R`Mae lifft $500$ kg yn symud i fyny ac yn arafu ar $1.2$ m s$^{-2}$. Darganfyddwch y tyniant yn y cebl.`, R`A $500$ kg lift is moving up and slowing down at $1.2$ m s$^{-2}$. Find the tension in the cable.`], a: [["$T =$", 4300, 0.5]],
          h: [R`Mae'r cyflymiad i lawr: $500g - T = 500 \times 1.2$.`, R`The acceleration is downwards: $500g - T = 500 \times 1.2$.`], s: [R`$T = 500(9.8 - 1.2) = 4300$ N`] },
        { id: "q-nw-3", m: 1, q: [R`Mae llyfr yn gorffwys ar fwrdd. Beth yw pâr trydedd ddeddf Newton i bwysau'r llyfr?`, R`A book rests on a table. What is the Newton's third law pair of the book's weight?`],
          o: [["Tyniad disgyrchiant y llyfr ar y Ddaear", "The book's gravitational pull on the Earth"], ["Adwaith normal y bwrdd ar y llyfr", "The table's normal reaction on the book"], ["Pwysau'r bwrdd", "The table's weight"]], k: 0,
          h: [R`Mae parau'n gweithredu ar wrthrychau gwahanol, o'r un math.`, R`Pairs act on different objects and are the same type.`], s: [[R`Mae'r Ddaear yn tynnu'r llyfr, felly mae'r llyfr yn tynnu'r Ddaear. Nid yr adwaith yw'r pâr: mae hwnnw ar yr un gwrthrych.`], [R`The Earth pulls the book, so the book pulls the Earth. The reaction isn't the pair: it acts on the same object.`]] }
      ],
      c: [
        ["Ail ddeddf Newton", "Newton's second law", R`$F = ma$`, R`$F = ma$`],
        ["Trydedd ddeddf Newton", "Newton's third law", "Hafal a dirgroes, ar wrthrychau gwahanol", "Equal and opposite, on different objects"],
        ["Lifft yn cyflymu i fyny", "Lift accelerating up", R`$R - mg = ma$`, R`$R - mg = ma$`]
      ]
    },
    {
      id: "connected", sec: "mech", cy: "Gronynnau cysylltiedig a phwlïau", en: "Connected particles and pulleys",
      n: [
        [R`Mae gronynnau sydd wedi'u cysylltu gan linyn anestynadwy yn cael **yr un cyflymiad**.`, R`Particles connected by an inextensible string have **the same acceleration**.`],
        [R`Pwli llyfn + llinyn ysgafn: mae'r **tyniant yr un fath** ar ddwy ochr y pwli.`, R`Smooth pulley + light string: the **tension is the same** on both sides of the pulley.`],
        [R`Dull: ysgrifennwch $F = ma$ ar gyfer **pob** gronyn yng nghyfeiriad ei fudiant, yna adiwch i ddileu $T$.`, R`Method: write $F = ma$ for **each** particle in its direction of motion, then add to eliminate $T$.`]
      ],
      q: [
        { id: "q-for-2", m: 5, q: [R`Mae gronynnau $5$ kg a $3$ kg wedi'u cysylltu gan linyn ysgafn dros bwli llyfn, yn hongian yn fertigol. Darganfyddwch y cyflymiad a'r tyniant.`, R`Particles of $5$ kg and $3$ kg are connected by a light string over a smooth pulley, hanging vertically. Find the acceleration and the tension.`], a: [["$a =$", 2.45, 0.005], ["$T =$", 36.75, 0.01]],
          h: [R`$5g - T = 5a$ a $T - 3g = 3a$`, R`$5g - T = 5a$ and $T - 3g = 3a$`], s: [[R`Adio: $2g = 8a \Rightarrow a = 2.45$ m s$^{-2}$`, R`$T = 3(9.8 + 2.45) = 36.75$ N`], [R`Adding: $2g = 8a \Rightarrow a = 2.45$ m s$^{-2}$`, R`$T = 3(9.8 + 2.45) = 36.75$ N`]] },
        { id: "q-con-1", m: 5, q: [R`Mae bloc $3$ kg ar fwrdd llyfn llorweddol wedi'i gysylltu dros bwli ar ymyl y bwrdd â gronyn $2$ kg sy'n hongian. Darganfyddwch y cyflymiad a'r tyniant.`, R`A $3$ kg block on a smooth horizontal table is connected over a pulley at the table's edge to a hanging $2$ kg particle. Find the acceleration and the tension.`], a: [["$a =$", 3.92, 0.005], ["$T =$", 11.76, 0.005]],
          h: [R`Bloc: $T = 3a$. Gronyn: $2g - T = 2a$.`, R`Block: $T = 3a$. Particle: $2g - T = 2a$.`], s: [R`$2g = 5a \Rightarrow a = 3.92$ m s$^{-2}$`, R`$T = 3 \times 3.92 = 11.76$ N`] },
        { id: "q-con-2", m: 4, q: [R`Mae car $1000$ kg yn tynnu ôl-gerbyd $500$ kg gyda grym gyrru $2400$ N (dim gwrthiant). Darganfyddwch y cyflymiad a'r tyniant yn y bar tynnu.`, R`A $1000$ kg car tows a $500$ kg trailer with a driving force of $2400$ N (no resistance). Find the acceleration and the tension in the tow bar.`], a: [["$a =$", 1.6, 0.001], ["$T =$", 800, 0.5]],
          h: [R`System gyfan: $2400 = 1500a$.`, R`Whole system: $2400 = 1500a$.`], s: [R`$a = 1.6$ m s$^{-2}$`, R`$T = 500 \times 1.6 = 800$ N`] }
      ],
      c: [
        ["Pwli llyfn", "Smooth pulley", "Yr un tyniant ar y ddwy ochr", "Same tension on both sides"],
        ["Llinyn anestynadwy", "Inextensible string", "Yr un cyflymiad i'r ddau ronyn", "Same acceleration for both particles"]
      ]
    },
    {
      id: "forcevectors", sec: "mech", cy: "Fectorau a grymoedd", en: "Vectors and forces",
      n: [
        [R`Grym $F$ ar ongl $\theta$ i'r llorwedd: cydrannau $F\cos\theta\,\mathbf{i} + F\sin\theta\,\mathbf{j}$.`, R`Force $F$ at angle $\theta$ to the horizontal: components $F\cos\theta\,\mathbf{i} + F\sin\theta\,\mathbf{j}$.`],
        [R`O gydrannau $a\mathbf{i} + b\mathbf{j}$: maint $\sqrt{a^2 + b^2}$, cyfeiriad $\tan^{-1}\dfrac{b}{a}$ (lluniwch fraslun!).`, R`From components $a\mathbf{i} + b\mathbf{j}$: magnitude $\sqrt{a^2 + b^2}$, direction $\tan^{-1}\dfrac{b}{a}$ (draw a sketch!).`],
        [R`**Grym cydeffaith:** adiwch y fectorau grym. Mewn cydbwysedd, mae'r cydeffaith yn $0\mathbf{i} + 0\mathbf{j}$.`, R`**Resultant force:** add the force vectors. In equilibrium, the resultant is $0\mathbf{i} + 0\mathbf{j}$.`]
      ],
      q: [
        { id: "q-fv-1", m: 2, q: [R`Mae grym $10$ N yn gweithredu ar $30°$ uwchben $\mathbf{i}$. Darganfyddwch ei gydrannau (2 le degol).`, R`A $10$ N force acts at $30°$ above $\mathbf{i}$. Find its components (2 decimal places).`], a: [[R`$\mathbf{i}$`, 8.66, 0.005], [R`$\mathbf{j}$`, 5, 0.005]],
          h: R`$10\cos 30°$, $10\sin 30°$`, s: [R`$10\cos 30° \approx 8.66$, $\;10\sin 30° = 5$`] },
        { id: "q-for2-3", m: 3, q: [R`Mae grymoedd $4\mathbf{i}$ N a $6\mathbf{j}$ N yn gweithredu ar ronyn. Darganfyddwch faint y grym cydeffaith (2 le degol) a'i ongl â $\mathbf{i}$ mewn graddau (2 le degol).`, R`Forces $4\mathbf{i}$ N and $6\mathbf{j}$ N act on a particle. Find the magnitude of the resultant (2 decimal places) and its angle with $\mathbf{i}$ in degrees (2 decimal places).`], a: [["Maint|Magnitude", 7.21, 0.005], ["Ongl|Angle", 56.31, 0.005]],
          h: R`$\sqrt{4^2 + 6^2}$, $\tan^{-1}\tfrac{6}{4}$`, s: [R`$\sqrt{52} \approx 7.21$ N`, R`$\tan^{-1}(1.5) \approx 56.31°$`] },
        { id: "q-fv-2", m: 3, q: [R`Mae grymoedd $(2\mathbf{i} + 3\mathbf{j})$ N a $(4\mathbf{i} - 11\mathbf{j})$ N yn gweithredu ar ronyn $2$ kg. Darganfyddwch faint y grym cydeffaith a maint y cyflymiad.`, R`Forces $(2\mathbf{i} + 3\mathbf{j})$ N and $(4\mathbf{i} - 11\mathbf{j})$ N act on a $2$ kg particle. Find the magnitude of the resultant force and the magnitude of the acceleration.`], a: [["Maint $F$ / N|Size of $F$ / N", 10], ["Maint $a$ / m s$^{-2}$|Size of $a$ / m s$^{-2}$", 5]],
          h: R`$F = 6\mathbf{i} - 8\mathbf{j}$`, s: [R`$|F| = \sqrt{36 + 64} = 10$ N`, R`$|a| = \dfrac{10}{2} = 5$ m s$^{-2}$`] }
      ],
      c: [
        ["Cydrannau grym", "Force components", R`$F\cos\theta$, $F\sin\theta$`, R`$F\cos\theta$, $F\sin\theta$`],
        [R`Maint $a\mathbf{i} + b\mathbf{j}$`, R`Magnitude of $a\mathbf{i} + b\mathbf{j}$`, R`$\sqrt{a^2 + b^2}$`, R`$\sqrt{a^2 + b^2}$`]
      ]
    }
  ]
});
