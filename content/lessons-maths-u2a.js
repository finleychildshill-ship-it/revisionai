// Maths AS Unit 2 lessons (statistics). Lesson format v2: parts → steps. Written to start from GCSE. Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const C = (n, k) => { let v = 1; for (let i = 0; i < k; i++) v = v * (n - i) / (i + 1); return v; };
  const bin = (n, p, r) => C(n, r) * p ** r * (1 - p) ** (n - r);
  const poi = (l, r) => { let f = 1; for (let i = 2; i <= r; i++) f *= i; return Math.exp(-l) * l ** r / f; };
  const boxplot = (v, y, c = 0, h = 0.6) => ({ lines: [[v[0], y, v[1], y, c], [v[3], y, v[4], y, c], [v[0], y - h / 3, v[0], y + h / 3, c], [v[4], y - h / 3, v[4], y + h / 3, c], [v[2], y - h / 2, v[2], y + h / 2, c]], polys: [[[[v[1], y - h / 2], [v[3], y - h / 2], [v[3], y + h / 2], [v[1], y + h / 2]], c, 0.2]] });

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= SAMPLING =======================
    sampling: { parts: [
      P("Poblogaethau a samplau", "Populations and samples",
        T(R`Mae ystadegau'n dechrau gyda chwestiwn am grŵp, e.e. "faint o gwsg mae disgyblion Cymru'n ei gael?". Y grŵp cyfan yw'r **boblogaeth**.

- **Cyfrifiad:** casglu data gan **bob** aelod. Cywir, ond yn aml yn rhy ddrud, yn cymryd gormod o amser, neu'n amhosibl (e.e. profi bylbiau nes iddynt dorri: byddai dim ar ôl i'w gwerthu).
- **Sampl:** casglu data gan **ran** o'r boblogaeth. Rhatach a chyflymach, ond mae'n rhaid iddo **gynrychioli**'r boblogaeth.

I ddewis sampl, mae angen **ffrâm samplu** yn aml: rhestr o holl aelodau'r boblogaeth.`, R`Statistics starts with a question about a group, e.g. "how much sleep do pupils in Wales get?". The whole group is the **population**.

- **Census:** collect data from **every** member. Accurate, but often too expensive, too slow, or impossible (e.g. testing bulbs until they fail: there would be none left to sell).
- **Sample:** collect data from **part** of the population. Cheaper and quicker, but it must **represent** the population.

To choose a sample, you often need a **sampling frame**: a list of all the members of the population.`,
          { key: [["Poblogaeth", "Population", "Y grŵp cyfan sy'n cael ei astudio", "The whole group being studied"], ["Cyfrifiad", "Census", "Data gan bob aelod", "Data from every member"], ["Ffrâm samplu", "Sampling frame", "Rhestr o'r boblogaeth i ddewis ohoni", "A list of the population to choose from"], ["Tuedd", "Bias", "Gwall cyson sy'n gwneud y sampl yn anghynrychioliadol", "A consistent error that makes the sample unrepresentative"]] }),
        MC(R`Mae cwmni'n profi pa mor hir mae batris yn para drwy eu defnyddio nes eu bod yn fflat. Pam ddylai ddefnyddio sampl?`, R`A company tests how long batteries last by using them until they are flat. Why should it use a sample?`,
          [["Mae'r prawf yn dinistrio'r batris", "The test destroys the batteries"], ["Mae samplau bob amser yn fwy cywir", "Samples are always more accurate"], ["Mae cyfrifiad yn anghyfreithlon", "A census is illegal"]],
          [R`Prawf dinistriol: ni allwch brofi pob un.`, R`A destructive test: you can't test them all.`])),
      P("Dulliau samplu ar hap", "Random sampling methods",
        T(R`**Samplu hap syml:** rhifwch bob aelod o'r ffrâm samplu, yna defnyddiwch rifau hap (cyfrifiannell neu gyfrifiadur) i ddewis. Mae pob sampl o'r un maint **yr un mor debygol**. Anwybyddwch ailadroddiadau.

**Samplu systematig:** dewiswch bob $k$fed aelod o restr, gyda $k = \dfrac{\text{maint y boblogaeth}}{\text{maint y sampl}}$, a man cychwyn **ar hap** rhwng $1$ a $k$. Cyflym, ond gall fod yn duedd os oes patrwm yn y rhestr.

**Samplu haenedig:** rhannwch y boblogaeth yn **haenau** (grwpiau, e.e. blynyddoedd ysgol), a chymerwch sampl hap o bob haen **mewn cyfrannedd** â'i maint:
$$\text{nifer o'r haen} = \dfrac{\text{maint yr haen}}{\text{maint y boblogaeth}} \times n$$
lle $n$ yw maint y sampl.`, R`**Simple random sampling:** number every member of the sampling frame, then use random numbers (calculator or computer) to choose. Every sample of the same size is **equally likely**. Ignore repeats.

**Systematic sampling:** choose every $k$th member of a list, with $k = \dfrac{\text{population size}}{\text{sample size}}$, and a **random** start between $1$ and $k$. Quick, but can be biased if the list has a pattern.

**Stratified sampling:** split the population into **strata** (groups, e.g. school years), and take a random sample from each stratum **in proportion** to its size:
$$\text{number from stratum} = \dfrac{\text{stratum size}}{\text{population size}} \times n$$
where $n$ is the sample size.`),
        EX(R`Mae gan ysgol $240$ disgybl ym Mlwyddyn 12 ac $160$ ym Mlwyddyn 13. Disgrifiwch sut i gymryd sampl haenedig o $50$.`, R`A school has $240$ pupils in Year 12 and $160$ in Year 13. Describe how to take a stratified sample of $50$.`,
          [R`Cyfanswm $400$`, R`Bl. 12: $\dfrac{240}{400} \times 50 = 30$; Bl. 13: $\dfrac{160}{400} \times 50 = 20$`, R`Rhifo pob disgybl ym mhob blwyddyn a defnyddio rhifau hap i ddewis $30$ o Fl. 12 ac $20$ o Fl. 13`],
          [R`Total $400$`, R`Y12: $\dfrac{240}{400} \times 50 = 30$; Y13: $\dfrac{160}{400} \times 50 = 20$`, R`Number the pupils in each year and use random numbers to choose $30$ from Y12 and $20$ from Y13`]),
        MC(R`Mae rhestr o $500$ o bobl ac rydych chi eisiau sampl systematig o $25$. Beth sy'n gywir?`, R`There is a list of $500$ people and you want a systematic sample of $25$. What is correct?`,
          [["Dewis man cychwyn ar hap rhwng $1$ a $20$, yna pob $20$fed", "Choose a random start between $1$ and $20$, then every $20$th"], ["Dewis y $25$ cyntaf", "Choose the first $25$"], ["Dewis pob $25$ain", "Choose every $25$th"]],
          [R`$k = \dfrac{500}{25} = 20$.`, R`$k = \dfrac{500}{25} = 20$.`])),
      P("Dulliau eraill a thuedd", "Other methods and bias",
        T(R`**Samplu cwota:** fel samplu haenedig (mae nifer penodol o bob grŵp), ond mae'r casglwr data yn dewis pwy i'w holi, **nid ar hap**. Dim angen ffrâm samplu, ond gall fod yn duedd.

**Samplu cyfle:** holi pwy bynnag sydd ar gael, e.e. y bobl gyntaf i gerdded heibio. Hawdd ac yn rhad, ond yn debygol iawn o fod yn duedd.

**Ffynonellau tuedd:** dewis lleoliad neu amser sy'n ffafrio math o berson (e.e. holi am chwaraeon y tu allan i gampfa), cwestiynau arweiniol, pobl ddim yn ymateb.

Mae sampl **mwy** yn rhoi canlyniadau mwy dibynadwy, ond nid yw'n cael gwared ar duedd os yw'r dull yn wael.`, R`**Quota sampling:** like stratified sampling (a set number from each group), but the data collector chooses who to ask, **not at random**. No sampling frame needed, but it can be biased.

**Opportunity sampling:** ask whoever is available, e.g. the first people to walk past. Easy and cheap, but very likely to be biased.

**Sources of bias:** choosing a place or time that favours a type of person (e.g. asking about sport outside a gym), leading questions, people not responding.

A **larger** sample gives more reliable results, but it doesn't remove bias if the method is poor.`),
        MC(R`Beth yw'r prif wahaniaeth rhwng samplu cwota a samplu haenedig?`, R`What is the main difference between quota and stratified sampling?`,
          [["Mae samplu haenedig yn dewis ar hap o fewn pob grŵp; nid yw cwota", "Stratified sampling chooses at random within each group; quota doesn't"], ["Mae samplu cwota'n defnyddio grwpiau", "Quota sampling uses groups"], ["Does dim gwahaniaeth", "There is no difference"]],
          [R`Mae'r ddau'n defnyddio grwpiau cyfrannol; mae'r gwahaniaeth yn y dewis ar hap.`, R`Both use proportional groups; the difference is the random selection.`]))
    ] },

    // ======================= MEASURES OF LOCATION AND SPREAD =======================
    averages: { parts: [
      P("Mesurau o gyfartaledd", "Measures of average",
        T(R`Tri mesur o **leoliad** (cyfartaledd) o TGAU:
- **Cymedr** $\bar{x} = \dfrac{\sum x}{n}$: defnyddio pob gwerth, ond mae allanolion yn effeithio arno.
- **Canolrif:** y gwerth canol pan fo'r data mewn trefn, yn safle $\dfrac{n + 1}{2}$. Nid yw allanolion yn effeithio arno.
- **Modd:** y gwerth mwyaf cyffredin.

Mae $\sum$ (sigma) yn golygu "adio'r cyfan". O **dabl amlder**:
$$\bar{x} = \dfrac{\sum fx}{\sum f}$$
Ar gyfer **data wedi'u grwpio**, defnyddiwch **ganolbwynt** pob dosbarth fel $x$: dim ond **amcangyfrif** yw hyn, gan nad ydych chi'n gwybod y gwerthoedd union.`, R`Three measures of **location** (average) from GCSE:
- **Mean** $\bar{x} = \dfrac{\sum x}{n}$: uses every value, but is affected by outliers.
- **Median:** the middle value when the data are in order, at position $\dfrac{n + 1}{2}$. Not affected by outliers.
- **Mode:** the most common value.

$\sum$ (sigma) means "add them all up". From a **frequency table**:
$$\bar{x} = \dfrac{\sum fx}{\sum f}$$
For **grouped data**, use each class **midpoint** as $x$: this is only an **estimate**, because you don't know the exact values.`),
        EX(R`Amcangyfrifwch gymedr: $0 \le t < 10$ ($f = 4$), $10 \le t < 20$ ($f = 11$), $20 \le t < 40$ ($f = 5$).`, R`Estimate the mean: $0 \le t < 10$ ($f = 4$), $10 \le t < 20$ ($f = 11$), $20 \le t < 40$ ($f = 5$).`,
          [R`Canolbwyntiau: $5$, $15$, $30$`, R`$\sum fx = 4(5) + 11(15) + 5(30) = 20 + 165 + 150 = 335$`, R`$\sum f = 20$, felly $\bar{x} \approx \dfrac{335}{20} = 16.75$`],
          [R`Midpoints: $5$, $15$, $30$`, R`$\sum fx = 4(5) + 11(15) + 5(30) = 20 + 165 + 150 = 335$`, R`$\sum f = 20$, so $\bar{x} \approx \dfrac{335}{20} = 16.75$`]),
        MC(R`Mae cyflogau mewn cwmni'n cynnwys un cyflog mawr iawn. Pa gyfartaledd sydd orau?`, R`Salaries in a company include one very large salary. Which average is best?`,
          [["Y canolrif", "The median"], ["Y cymedr", "The mean"], ["Yr amrediad", "The range"]],
          [R`Nid yw'r allanolyn yn effeithio ar y canolrif.`, R`The outlier doesn't affect the median.`])),
      P("Mesurau o ledaeniad", "Measures of spread",
        T(R`Mae angen gwybod pa mor **wasgaredig** yw'r data hefyd:
- **Amrediad:** mwyaf $-$ lleiaf. Syml, ond mae allanolion yn effeithio'n fawr arno.
- **Amrediad rhyngchwartel (IQR):** $Q_3 - Q_1$, lledaeniad yr hanner canol. Nid yw allanolion yn effeithio arno.
- **Amrywiant** a **gwyriad safonol:** mesur faint mae'r data'n gwyro o'r cymedr, ar gyfartaledd:
$$\sigma^2 = \dfrac{\sum x^2}{n} - \bar{x}^2 \qquad \sigma = \sqrt{\sigma^2}$$
("cymedr y sgwariau llai sgwâr y cymedr"). Mae gan $\sigma$ yr un unedau â'r data.`, R`You also need to know how **spread out** the data are:
- **Range:** largest $-$ smallest. Simple, but strongly affected by outliers.
- **Interquartile range (IQR):** $Q_3 - Q_1$, the spread of the middle half. Not affected by outliers.
- **Variance** and **standard deviation:** measure how far the data are from the mean, on average:
$$\sigma^2 = \dfrac{\sum x^2}{n} - \bar{x}^2 \qquad \sigma = \sqrt{\sigma^2}$$
("the mean of the squares minus the square of the mean"). $\sigma$ has the same units as the data.`,
          { key: [["Chwartel isaf $Q_1$", "Lower quartile $Q_1$", "Y gwerth chwarter ffordd drwy'r data", "The value a quarter of the way through the data"], ["Amrywiant", "Variance", "$\\sigma^2$: cymedr y gwyriadau sgwâr", "$\\sigma^2$: the mean of the squared deviations"], ["Gwyriad safonol", "Standard deviation", "$\\sigma$: ail isradd yr amrywiant", "$\\sigma$: the square root of the variance"]] }),
        EX(R`Darganfyddwch gymedr a gwyriad safonol $4, 7, 7, 9, 13$.`, R`Find the mean and standard deviation of $4, 7, 7, 9, 13$.`,
          [R`$\sum x = 40$, $\bar{x} = \dfrac{40}{5} = 8$`, R`$\sum x^2 = 16 + 49 + 49 + 81 + 169 = 364$`, R`$\sigma^2 = \dfrac{364}{5} - 8^2 = 72.8 - 64 = 8.8$`, R`$\sigma = \sqrt{8.8} = 2.97$ (3 ff.y.)`],
          [R`$\sum x = 40$, $\bar{x} = \dfrac{40}{5} = 8$`, R`$\sum x^2 = 16 + 49 + 49 + 81 + 169 = 364$`, R`$\sigma^2 = \dfrac{364}{5} - 8^2 = 72.8 - 64 = 8.8$`, R`$\sigma = \sqrt{8.8} = 2.97$ (3 s.f.)`]),
        MC(R`Mae $\sum x = 60$, $\sum x^2 = 400$ ac $n = 10$. Beth yw'r amrywiant?`, R`$\sum x = 60$, $\sum x^2 = 400$ and $n = 10$. What is the variance?`,
          [[R`$4$`, R`$4$`], [R`$40$`, R`$40$`], [R`$2$`, R`$2$`]],
          [R`$\dfrac{400}{10} - 6^2 = 40 - 36 = 4$.`, R`$\dfrac{400}{10} - 6^2 = 40 - 36 = 4$.`])),
      P("Allanolion a chodio", "Outliers and coding",
        T(R`**Allanolyn** yw gwerth sy'n anarferol o bell o'r gweddill. Dau reol gyffredin:
- y tu allan i $Q_1 - 1.5 \times \text{IQR}$ neu $Q_3 + 1.5 \times \text{IQR}$;
- mwy na $2\sigma$ (weithiau $3\sigma$) o'r cymedr.

Mae'r cwestiwn yn dweud pa reol i'w defnyddio. Gall allanolyn fod yn gamgymeriad (dylid ei dynnu) neu'n wir (dylid ei gadw).

**Codio:** newid data i'w wneud yn haws, e.e. $y = x - 100$. Effaith:
- **adio/tynnu** cysonyn: mae'r cymedr yn symud; **nid** yw'r gwyriad safonol yn newid;
- **lluosi/rhannu** â $k$: mae'r cymedr a'r gwyriad safonol yn cael eu lluosi/rhannu â $k$.`, R`An **outlier** is a value unusually far from the rest. Two common rules:
- outside $Q_1 - 1.5 \times \text{IQR}$ or $Q_3 + 1.5 \times \text{IQR}$;
- more than $2\sigma$ (sometimes $3\sigma$) from the mean.

The question tells you which rule to use. An outlier can be a mistake (remove it) or genuine (keep it).

**Coding:** changing data to make it easier, e.g. $y = x - 100$. Effect:
- **adding/subtracting** a constant: the mean moves; the standard deviation does **not** change;
- **multiplying/dividing** by $k$: the mean and standard deviation are multiplied/divided by $k$.`),
        EX(R`Mae'r data wedi'u codio gan $y = \dfrac{x - 50}{2}$. Mae $\bar{y} = 3.5$ a $\sigma_y = 1.2$. Darganfyddwch $\bar{x}$ a $\sigma_x$.`, R`The data are coded by $y = \dfrac{x - 50}{2}$. $\bar{y} = 3.5$ and $\sigma_y = 1.2$. Find $\bar{x}$ and $\sigma_x$.`,
          [R`$x = 2y + 50$`, R`$\bar{x} = 2(3.5) + 50 = 57$`, R`$\sigma_x = 2 \times 1.2 = 2.4$ (nid yw'r $+ 50$ yn effeithio)`],
          [R`$x = 2y + 50$`, R`$\bar{x} = 2(3.5) + 50 = 57$`, R`$\sigma_x = 2 \times 1.2 = 2.4$ (the $+ 50$ has no effect)`]),
        MC(R`Mae $Q_1 = 20$ a $Q_3 = 30$. A yw $47$ yn allanolyn (rheol $1.5 \times \text{IQR}$)?`, R`$Q_1 = 20$ and $Q_3 = 30$. Is $47$ an outlier ($1.5 \times \text{IQR}$ rule)?`,
          [["Ydy: $47 > 45$", "Yes: $47 > 45$"], ["Nac ydy: $47 < 50$", "No: $47 < 50$"], ["Ni ellir dweud", "You can't tell"]],
          [R`$30 + 1.5 \times 10 = 45$.`, R`$30 + 1.5 \times 10 = 45$.`]))
    ] },

    // ======================= STATISTICAL DIAGRAMS =======================
    diagrams: { parts: [
      P("Histogramau", "Histograms",
        T(R`Mewn **histogram**, mae **arwynebedd** pob bar yn cynrychioli'r amlder, nid yr uchder. Mae hyn yn bwysig pan mae'r dosbarthiadau o **led gwahanol**. Yr uchder yw'r **dwysedd amlder**:
$$\text{dwysedd amlder} = \dfrac{\text{amlder}}{\text{lled y dosbarth}}$$
Felly amlder $=$ dwysedd amlder $\times$ lled. Mae histogram ar gyfer data **di-dor**, felly nid oes bylchau rhwng y barrau.

I amcangyfrif faint sydd mewn rhan o ddosbarth, tybiwch fod y gwerthoedd wedi'u **gwasgaru'n wastad** ar draws y dosbarth.`, R`In a **histogram**, the **area** of each bar represents the frequency, not the height. This matters when the classes have **different widths**. The height is the **frequency density**:
$$\text{frequency density} = \dfrac{\text{frequency}}{\text{class width}}$$
So frequency $=$ frequency density $\times$ width. A histogram is for **continuous** data, so there are no gaps between the bars.

To estimate how many are in part of a class, assume the values are **spread evenly** across the class.`,
          { g: AX({ x: [0, 42], y: [0, 2.6], xt: 5, yt: 0.5, xl: "t", yl: ["dwysedd amlder", "freq. density"], bars: [[0, 10, 0.4, 0], [10, 20, 1.1, 0], [20, 40, 0.25, 0]], txt: [[5, 0.55, "4", 9], [15, 1.25, "11", 9], [30, 0.4, "5", 9]], cap: [R`Amlderau $4$, $11$, $5$: arwynebedd pob bar. Mae'r dosbarth $20$–$40$ ddwywaith mor llydan, felly mae'n is.`, R`Frequencies $4$, $11$, $5$: the area of each bar. The $20$–$40$ class is twice as wide, so it is lower.`] }) }),
        EX(R`Mae gan y dosbarth $15 \le x < 25$ ddwysedd amlder $2.4$. Faint o werthoedd sydd yn $15 \le x < 18$ (amcangyfrif)?`, R`The class $15 \le x < 25$ has frequency density $2.4$. How many values are in $15 \le x < 18$ (estimate)?`,
          [R`Amlder y dosbarth: $2.4 \times 10 = 24$`, R`$15$–$18$ yw $\dfrac{3}{10}$ o'r dosbarth`, R`$\dfrac{3}{10} \times 24 = 7.2$ (neu $2.4 \times 3$)`],
          [R`Class frequency: $2.4 \times 10 = 24$`, R`$15$–$18$ is $\dfrac{3}{10}$ of the class`, R`$\dfrac{3}{10} \times 24 = 7.2$ (or $2.4 \times 3$)`]),
        MC(R`Mewn histogram, beth sy'n cynrychioli'r amlder?`, R`In a histogram, what represents the frequency?`,
          [["Arwynebedd y bar", "The area of the bar"], ["Uchder y bar", "The height of the bar"], ["Lled y bar", "The width of the bar"]],
          [R`Mae'r uchder yn ddwysedd amlder.`, R`The height is frequency density.`])),
      P("Amlder cronnus a phlotiau blwch", "Cumulative frequency and box plots",
        T(R`**Cromlin amlder cronnus:** plotiwch y cyfanswm rhedol yn erbyn **ffin uchaf** pob dosbarth, a thynnwch gromlin esmwyth. Darllenwch:
- y **canolrif** ar $\dfrac{n}{2}$;
- $Q_1$ ar $\dfrac{n}{4}$ a $Q_3$ ar $\dfrac{3n}{4}$.

**Plot blwch:** mae'n dangos y gwerth lleiaf, $Q_1$, y canolrif, $Q_3$ a'r gwerth mwyaf. Mae'r **blwch** yn dangos yr hanner canol (yr IQR). Mae allanolion yn cael eu marcio ar wahân (×), a'r wisgeren yn mynd i'r gwerth mwyaf/lleiaf **nad** yw'n allanolyn.`, R`**Cumulative frequency curve:** plot the running total against the **upper boundary** of each class, and draw a smooth curve. Read off:
- the **median** at $\dfrac{n}{2}$;
- $Q_1$ at $\dfrac{n}{4}$ and $Q_3$ at $\dfrac{3n}{4}$.

**Box plot:** it shows the minimum, $Q_1$, median, $Q_3$ and maximum. The **box** shows the middle half (the IQR). Outliers are marked separately (×), and the whisker goes to the largest/smallest value that is **not** an outlier.`,
          { g: Object.assign(AX({ x: [0, 62], y: [0, 3], xt: 10, yt: 100, xl: "x", yl: "", txt: [[8, 2.1, "8", 3], [20, 2.1, "20", 3], [27, 2.1, "27", 3], [35, 2.1, "35", 3], [52, 2.1, "52", 3], [27, 0.6, ["canolrif", "median"], 3], [27.5, 2.6, "IQR = 15", 0]] }), boxplot([8, 20, 27, 35, 52], 1.5, 0, 0.8), { cap: [R`Plot blwch: lleiaf $8$, $Q_1 = 20$, canolrif $27$, $Q_3 = 35$, mwyaf $52$.`, R`Box plot: minimum $8$, $Q_1 = 20$, median $27$, $Q_3 = 35$, maximum $52$.`] }) }),
        MC(R`Mewn plot blwch, beth mae'r blwch yn ei ddangos?`, R`In a box plot, what does the box show?`,
          [["Yr hanner canol o'r data (o $Q_1$ i $Q_3$)", "The middle half of the data (from $Q_1$ to $Q_3$)"], ["Y data i gyd", "All the data"], ["Y cymedr", "The mean"]],
          [R`Hyd y blwch yw'r IQR.`, R`The length of the box is the IQR.`])),
      P("Siâp a chymharu", "Shape and comparing",
        T(R`**Gwyriad (skew):**
- **Cymesur:** cymedr $\approx$ canolrif $\approx$ modd.
- **Gwyriad positif:** cynffon hir i'r **dde**; mae'r canolrif yn nes at $Q_1$; cymedr $>$ canolrif.
- **Gwyriad negatif:** cynffon hir i'r **chwith**; mae'r canolrif yn nes at $Q_3$; cymedr $<$ canolrif.

**Cymharu dwy set o ddata:** ysgrifennwch **ddau** sylw, **mewn cyd-destun**:
1. un am **gyfartaledd** (canolrif neu gymedr);
2. un am **ledaeniad** (IQR neu wyriad safonol).
E.e. "Ar gyfartaledd, roedd grŵp A yn gyflymach (canolrif is). Roedd amseroedd grŵp B yn fwy cyson (IQR llai)."`, R`**Skew:**
- **Symmetrical:** mean $\approx$ median $\approx$ mode.
- **Positive skew:** long tail to the **right**; the median is closer to $Q_1$; mean $>$ median.
- **Negative skew:** long tail to the **left**; the median is closer to $Q_3$; mean $<$ median.

**Comparing two data sets:** write **two** comments, **in context**:
1. one about **average** (median or mean);
2. one about **spread** (IQR or standard deviation).
E.g. "On average, group A was faster (lower median). Group B's times were more consistent (smaller IQR)."`),
        MC(R`Mae cymedr set o ddata'n $45$ a'r canolrif yn $38$. Beth yw'r siâp tebygol?`, R`The mean of a data set is $45$ and the median is $38$. What is the likely shape?`,
          [["Gwyriad positif", "Positive skew"], ["Gwyriad negatif", "Negative skew"], ["Cymesur", "Symmetrical"]],
          [R`Cymedr > canolrif: mae'r gynffon dde'n tynnu'r cymedr i fyny.`, R`Mean > median: the right tail pulls the mean up.`]))
    ] },

    // ======================= CORRELATION AND REGRESSION =======================
    correlation: { parts: [
      P("Diagramau gwasgariad a chydberthyniad", "Scatter diagrams and correlation",
        T(R`Mae **data deunewidyn** yn barau o werthoedd, e.e. taldra a màs pob person. Plotiwch nhw ar **ddiagram gwasgariad**.

**Cydberthyniad** yw pa mor agos mae'r pwyntiau at **linell syth**:
- **positif:** wrth i $x$ gynyddu, mae $y$ yn tueddu i gynyddu;
- **negatif:** wrth i $x$ gynyddu, mae $y$ yn tueddu i leihau;
- **dim:** dim patrwm llinol.

Y **newidyn esboniadol** ($x$) yw'r un sy'n cael ei reoli neu'n effeithio ar y llall; y **newidyn ymateb** ($y$) yw'r un sy'n cael ei fesur.`, R`**Bivariate data** are pairs of values, e.g. each person's height and mass. Plot them on a **scatter diagram**.

**Correlation** is how close the points are to a **straight line**:
- **positive:** as $x$ increases, $y$ tends to increase;
- **negative:** as $x$ increases, $y$ tends to decrease;
- **none:** no linear pattern.

The **explanatory variable** ($x$) is the one that is controlled or affects the other; the **response variable** ($y$) is the one that is measured.`,
          { g: AX({ x: [0, 11], y: [30, 95], xt: 1, yt: 10, xl: ["oriau", "hours"], yl: ["marc", "mark"], pts: [[1, 42], [2, 45], [2.5, 52], [3, 50], [4, 58], [4.5, 55], [5, 63], [6, 66], [6.5, 72], [7, 70], [8, 78], [9, 80], [10, 86]].map(([x, y]) => [x, y, "", 0]), fns: [{ f: (x) => 36.8 + 4.95 * x, c: 1, from: 0.5, to: 10.5 }], cap: [R`Oriau adolygu a marc: cydberthyniad positif cryf, gyda'r llinell atchwel.`, R`Revision hours and mark: strong positive correlation, with the regression line.`] }) }),
        T(R`**Cyfernod cydberthyniad momentau lluoswm (PMCC)**, $r$: rhif rhwng $-1$ ac $1$ sy'n mesur cryfder cydberthyniad **llinol**. Mae'r cyfrifiannell yn ei gyfrifo.
- $r = 1$: llinell syth berffaith, positif; $r = -1$: perffaith, negatif.
- $r$ yn agos at $\pm 1$: cryf; yn agos at $0$: gwan neu ddim.

**Pwysig:** nid yw cydberthyniad yn profi **achosiaeth**. Gall trydydd newidyn achosi'r ddau (e.e. mae gwerthiant hufen iâ a llosg haul ill dau'n cynyddu mewn tywydd poeth).`, R`**Product moment correlation coefficient (PMCC)**, $r$: a number between $-1$ and $1$ measuring the strength of **linear** correlation. The calculator works it out.
- $r = 1$: a perfect straight line, positive; $r = -1$: perfect, negative.
- $r$ close to $\pm 1$: strong; close to $0$: weak or none.

**Important:** correlation doesn't prove **causation**. A third variable can cause both (e.g. ice-cream sales and sunburn both increase in hot weather).`),
        MC(R`Pa werth $r$ sy'n dangos y cydberthyniad cryfaf?`, R`Which value of $r$ shows the strongest correlation?`,
          [[R`$-0.95$`, R`$-0.95$`], [R`$0.6$`, R`$0.6$`], [R`$0.05$`, R`$0.05$`]],
          [R`Mae $|r|$ agosaf at $1$. Mae'r arwydd yn dangos y cyfeiriad yn unig.`, R`$|r|$ is closest to $1$. The sign only shows the direction.`])),
      P("Llinellau atchwel", "Regression lines",
        T(R`Mae'r **llinell atchwel $y$ ar $x$**, $y = a + bx$, yn llinell ffit orau ar gyfer rhagfynegi $y$ o $x$. Mae'n mynd drwy $(\bar{x}, \bar{y})$. Mae'r cyfrifiannell yn rhoi $a$ a $b$.

**Dehongli** (mewn cyd-destun bob amser):
- $b$ (graddiant): y newid yn $y$ am bob cynnydd o $1$ yn $x$;
- $a$ (rhyngdoriad): gwerth $y$ pan $x = 0$ (os yw hynny'n gwneud synnwyr).

**Rhagfynegi:**
- **Rhyngosod** (o fewn amrediad y data): dibynadwy fel arfer, yn enwedig os yw $r$ yn agos at $\pm 1$.
- **Allosod** (y tu allan i'r amrediad): **annibynadwy**, gan nad ydym yn gwybod a yw'r patrwm yn parhau.`, R`The **regression line of $y$ on $x$**, $y = a + bx$, is a best-fit line for predicting $y$ from $x$. It passes through $(\bar{x}, \bar{y})$. The calculator gives $a$ and $b$.

**Interpreting** (always in context):
- $b$ (gradient): the change in $y$ for each increase of $1$ in $x$;
- $a$ (intercept): the value of $y$ when $x = 0$ (if that makes sense).

**Predicting:**
- **Interpolation** (within the range of the data): usually reliable, especially if $r$ is close to $\pm 1$.
- **Extrapolation** (outside the range): **unreliable**, because we don't know whether the pattern continues.`,
          { key: [["Llinell atchwel", "Regression line", "$y = a + bx$, ar gyfer rhagfynegi $y$", "$y = a + bx$, for predicting $y$"], ["Rhyngosod", "Interpolation", "Rhagfynegi o fewn amrediad y data", "Predicting within the data range"], ["Allosod", "Extrapolation", "Rhagfynegi y tu allan i'r amrediad", "Predicting outside the range"]] }),
        EX(R`Ar gyfer oriau adolygu ($x$, $1$–$10$) a marc ($y$), $y = 36.8 + 4.95x$. Dehonglwch $4.95$ a rhagfynegwch y marc ar gyfer $6$ awr. A fyddai'n ddoeth rhagfynegi ar gyfer $25$ awr?`, R`For revision hours ($x$, $1$–$10$) and mark ($y$), $y = 36.8 + 4.95x$. Interpret $4.95$ and predict the mark for $6$ hours. Would it be wise to predict for $25$ hours?`,
          [R`Mae pob awr ychwanegol yn cynyddu'r marc tua $4.95$ marc`, R`$y = 36.8 + 4.95(6) = 66.5$`, R`Na: $25$ awr y tu allan i'r data (allosod); byddai'n rhoi $161$, sy'n amhosibl os yw'r marc allan o $100$`],
          [R`Each extra hour increases the mark by about $4.95$ marks`, R`$y = 36.8 + 4.95(6) = 66.5$`, R`No: $25$ hours is outside the data (extrapolation); it would give $161$, impossible if the mark is out of $100$`]),
        MC(R`Pam na ddylid defnyddio llinell atchwel $y$ ar $x$ i ragfynegi $x$ o $y$?`, R`Why shouldn't a regression line of $y$ on $x$ be used to predict $x$ from $y$?`,
          [["Mae wedi'i chyfrifo i leihau gwallau yn $y$, nid yn $x$", "It is calculated to minimise errors in $y$, not in $x$"], ["Mae'n rhoi'r un ateb", "It gives the same answer"], ["Ni ellir aildrefnu llinellau", "Lines can't be rearranged"]],
          [R`Mae'r llinell $y$ ar $x$ ar gyfer rhagfynegi $y$ yn unig.`, R`The line of $y$ on $x$ is only for predicting $y$.`]))
    ] },

    // ======================= PROBABILITY =======================
    probability: { parts: [
      P("Rheolau sylfaenol", "Basic rules",
        T(R`Mae tebygolrwydd rhwng $0$ (amhosibl) ac $1$ (sicr). Ar gyfer canlyniadau sydd yr un mor debygol:
$$P(A) = \dfrac{\text{nifer y canlyniadau yn } A}{\text{cyfanswm y canlyniadau}}$$

**Cyflenwol:** $P(A') = 1 - P(A)$, lle mae $A'$ yn golygu "nid $A$".

**Croestoriad** $A \cap B$: $A$ **a** $B$. **Uniad** $A \cup B$: $A$ **neu** $B$ (neu'r ddau).

**Rheol adio:**
$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
Rydyn ni'n tynnu'r croestoriad gan ei fod wedi'i gyfrif ddwywaith.`, R`A probability is between $0$ (impossible) and $1$ (certain). For equally likely outcomes:
$$P(A) = \dfrac{\text{number of outcomes in } A}{\text{total number of outcomes}}$$

**Complement:** $P(A') = 1 - P(A)$, where $A'$ means "not $A$".

**Intersection** $A \cap B$: $A$ **and** $B$. **Union** $A \cup B$: $A$ **or** $B$ (or both).

**Addition rule:**
$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
We subtract the intersection because it has been counted twice.`,
          { g: { x: [0, 12], y: [0, 7], equal: 1, axes: 0, fixed: 1, lines: [[0.3, 0.3, 11.7, 0.3, 3], [11.7, 0.3, 11.7, 6.7, 3], [11.7, 6.7, 0.3, 6.7, 3], [0.3, 6.7, 0.3, 0.3, 3]], par: [{ p: (t) => [4.6 + 2.6 * Math.cos(t), 3.5 + 2.6 * Math.sin(t)], t: [0, 2 * Math.PI], c: 0 }, { p: (t) => [7.4 + 2.6 * Math.cos(t), 3.5 + 2.6 * Math.sin(t)], t: [0, 2 * Math.PI], c: 1 }], txt: [[3.4, 3.4, "0.3", 9], [6, 3.4, "0.2", 9], [8.6, 3.4, "0.2", 9], [10.9, 1.0, "0.3", 9], [2.3, 5.9, "A", 0], [9.7, 5.9, "B", 1], [0.7, 6.2, "ξ", 3, "start"]], cap: [R`Diagram Venn: $P(A) = 0.5$, $P(B) = 0.4$, $P(A \cap B) = 0.2$, $P(A \cup B) = 0.7$.`, R`Venn diagram: $P(A) = 0.5$, $P(B) = 0.4$, $P(A \cap B) = 0.2$, $P(A \cup B) = 0.7$.`] } }),
        MC(R`Mae $P(A) = 0.5$, $P(B) = 0.4$ a $P(A \cap B) = 0.2$. Beth yw $P(A \cup B)$?`, R`$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cap B) = 0.2$. What is $P(A \cup B)$?`,
          [[R`$0.7$`, R`$0.7$`], [R`$0.9$`, R`$0.9$`], [R`$0.2$`, R`$0.2$`]],
          [R`$0.5 + 0.4 - 0.2 = 0.7$.`, R`$0.5 + 0.4 - 0.2 = 0.7$.`])),
      P("Cydanghyfarwydd ac annibynnol", "Mutually exclusive and independent",
        T(R`**Cydanghyfarwydd:** ni all $A$ a $B$ ddigwydd gyda'i gilydd (e.e. cael $2$ **a** $5$ ar un dis). Yna $P(A \cap B) = 0$ ac:
$$P(A \cup B) = P(A) + P(B)$$
Ar ddiagram Venn, nid yw'r cylchoedd yn gorgyffwrdd.

**Annibynnol:** nid yw un yn effeithio ar y llall (e.e. dau dafliad darn arian). Yna:
$$P(A \cap B) = P(A) \times P(B)$$
I **wirio** annibyniaeth, cyfrifwch $P(A) \times P(B)$ a chymharwch â $P(A \cap B)$.

**Gofal:** nid yw'r rhain yr un peth. Mae digwyddiadau cydanghyfarwydd (gyda thebygolrwyddau positif) yn **ddibynnol**: os yw $A$ yn digwydd, mae'n sicr nad yw $B$.`, R`**Mutually exclusive:** $A$ and $B$ can't happen together (e.g. getting a $2$ **and** a $5$ on one dice). Then $P(A \cap B) = 0$ and:
$$P(A \cup B) = P(A) + P(B)$$
On a Venn diagram, the circles don't overlap.

**Independent:** one doesn't affect the other (e.g. two coin tosses). Then:
$$P(A \cap B) = P(A) \times P(B)$$
To **check** independence, calculate $P(A) \times P(B)$ and compare it with $P(A \cap B)$.

**Careful:** these are not the same thing. Mutually exclusive events (with positive probabilities) are **dependent**: if $A$ happens, $B$ certainly doesn't.`),
        EX(R`Gyda'r diagram Venn uchod ($P(A) = 0.5$, $P(B) = 0.4$, $P(A \cap B) = 0.2$), a yw $A$ a $B$ yn annibynnol?`, R`With the Venn diagram above ($P(A) = 0.5$, $P(B) = 0.4$, $P(A \cap B) = 0.2$), are $A$ and $B$ independent?`,
          [R`$P(A) \times P(B) = 0.5 \times 0.4 = 0.2$`, R`$= P(A \cap B)$`, R`Felly maent yn annibynnol.`],
          [R`$P(A) \times P(B) = 0.5 \times 0.4 = 0.2$`, R`$= P(A \cap B)$`, R`So they are independent.`]),
        MC(R`Mae $A$ a $B$ yn gydanghyfarwydd. Beth yw $P(A \cap B)$?`, R`$A$ and $B$ are mutually exclusive. What is $P(A \cap B)$?`,
          [[R`$0$`, R`$0$`], [R`$P(A)P(B)$`, R`$P(A)P(B)$`], [R`$1$`, R`$1$`]],
          [R`Ni allant ddigwydd gyda'i gilydd.`, R`They can't happen together.`])),
      P("Diagramau canghennog", "Tree diagrams",
        T(R`Mae **diagram canghennog** yn dangos digwyddiadau mewn camau. Mae tebygolrwyddau pob set o ganghennau o un pwynt yn adio i $1$.

- **Lluoswch** ar hyd y canghennau i gael tebygolrwydd llwybr ("a").
- **Adiwch** lwybrau gwahanol ("neu").

Heb roi'n ôl (e.e. tynnu cownteri o fag), mae'r tebygolrwyddau ar yr ail set o ganghennau'n **newid**.`, R`A **tree diagram** shows events in stages. The probabilities on each set of branches from one point add to $1$.

- **Multiply** along the branches to get the probability of a path ("and").
- **Add** different paths ("or").

Without replacement (e.g. taking counters from a bag), the probabilities on the second set of branches **change**.`,
          { g: { x: [0, 12], y: [0, 8], axes: 0, fixed: 1, lines: [[0.5, 4, 4, 6, 9], [0.5, 4, 4, 2, 9], [5, 6, 8.5, 7.2, 9], [5, 6, 8.5, 4.8, 9], [5, 2, 8.5, 3.2, 9], [5, 2, 8.5, 0.8, 9]],
            txt: [[1.9, 5.5, "3/5", 0], [1.9, 2.5, "2/5", 1], [4.5, 6, ["C", "R"], 0], [4.5, 2, ["G", "B"], 1], [6.5, 7.1, "2/4", 0], [6.5, 4.9, "2/4", 1], [6.5, 3.1, "3/4", 0], [6.5, 0.9, "1/4", 1], [9, 7.2, ["C", "R"], 0, "start"], [9, 4.8, ["G", "B"], 1, "start"], [9, 3.2, ["C", "R"], 0, "start"], [9, 0.8, ["G", "B"], 1, "start"]],
            cap: [R`Bag gyda $3$ coch a $2$ glas, dau'n cael eu tynnu heb eu rhoi'n ôl.`, R`A bag with $3$ red and $2$ blue, two taken without replacement.`] } }),
        EX(R`Mae bag yn cynnwys $3$ coch a $2$ glas. Mae dau'n cael eu tynnu heb eu rhoi'n ôl. Darganfyddwch y tebygolrwydd o gael un o bob lliw.`, R`A bag contains $3$ red and $2$ blue. Two are taken without replacement. Find the probability of getting one of each colour.`,
          [R`CG: $\dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{6}{20}$`, R`GC: $\dfrac{2}{5} \times \dfrac{3}{4} = \dfrac{6}{20}$`, R`Cyfanswm: $\dfrac{12}{20} = \dfrac{3}{5}$`],
          [R`RB: $\dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{6}{20}$`, R`BR: $\dfrac{2}{5} \times \dfrac{3}{4} = \dfrac{6}{20}$`, R`Total: $\dfrac{12}{20} = \dfrac{3}{5}$`]),
        MC(R`Mae'r tebygolrwydd o law yn $0.3$ bob dydd, yn annibynnol. Beth yw'r tebygolrwydd o **o leiaf** un diwrnod glawog mewn dau ddiwrnod?`, R`The probability of rain is $0.3$ each day, independently. What is the probability of **at least** one rainy day in two days?`,
          [[R`$0.51$`, R`$0.51$`], [R`$0.6$`, R`$0.6$`], [R`$0.09$`, R`$0.09$`]],
          [R`$1 - P(\text{dim glaw}) = 1 - 0.7^2 = 0.51$.`, R`$1 - P(\text{no rain}) = 1 - 0.7^2 = 0.51$.`]))
    ] },

    // ======================= BINOMIAL DISTRIBUTION =======================
    binomialdist: { parts: [
      P("Newidynnau hap a'r dosraniad binomaidd", "Random variables and the binomial distribution",
        T(R`Mae **newidyn hap arwahanol** $X$ yn cymryd gwerthoedd penodol (e.e. $0, 1, 2, \ldots$), pob un gyda thebygolrwydd. Mae'r tebygolrwyddau'n adio i $1$.

Mae $X$ yn **binomaidd**, $X \sim B(n, p)$, pan:
1. mae **nifer sefydlog** $n$ o dreialon;
2. mae pob treial yn **llwyddo** neu'n **methu**;
3. mae'r treialon yn **annibynnol**;
4. mae'r tebygolrwydd o lwyddo, $p$, yn **gyson**.

$X$ yw nifer y llwyddiannau. Er enghraifft: nifer y chwechau mewn $10$ tafliad dis: $X \sim B(10, \tfrac{1}{6})$.`, R`A **discrete random variable** $X$ takes particular values (e.g. $0, 1, 2, \ldots$), each with a probability. The probabilities add to $1$.

$X$ is **binomial**, $X \sim B(n, p)$, when:
1. there is a **fixed number** $n$ of trials;
2. each trial is a **success** or a **failure**;
3. the trials are **independent**;
4. the probability of success, $p$, is **constant**.

$X$ is the number of successes. For example: the number of sixes in $10$ dice throws: $X \sim B(10, \tfrac{1}{6})$.`),
        T(R`**Y fformiwla:** i gael $r$ llwyddiant mewn $n$ treial, mae angen $r$ llwyddiant ($p^r$) ac $n - r$ methiant ($(1 - p)^{n - r}$), ac mae $\dbinom{n}{r}$ ffordd o'u trefnu:
$$P(X = r) = \dbinom{n}{r}p^r(1 - p)^{n - r}$$
**Cymedr:** $E(X) = np$ (e.e. $10$ tafliad, $p = \tfrac{1}{6}$: rydych chi'n disgwyl tua $1.67$ chwech).`, R`**The formula:** to get $r$ successes in $n$ trials, you need $r$ successes ($p^r$) and $n - r$ failures ($(1 - p)^{n - r}$), and there are $\dbinom{n}{r}$ ways to arrange them:
$$P(X = r) = \dbinom{n}{r}p^r(1 - p)^{n - r}$$
**Mean:** $E(X) = np$ (e.g. $10$ throws, $p = \tfrac{1}{6}$: you expect about $1.67$ sixes).`,
          { g: AX({ x: [-0.7, 10.7], y: [0, 0.32], xt: 1, yt: 0.05, xl: "r", yl: "P(X = r)", yleft: 1, bars: [...Array(11)].map((_, r) => [r - 0.35, r + 0.35, bin(10, 0.3, r), r === 2 ? 1 : 0]), cap: [R`$X \sim B(10, 0.3)$: mae'r bar coch yn $P(X = 2) = 0.2335$. Mae'r brig yn agos at $np = 3$.`, R`$X \sim B(10, 0.3)$: the red bar is $P(X = 2) = 0.2335$. The peak is near $np = 3$.`] }) }),
        EX(R`Mae $X \sim B(10, 0.3)$. Darganfyddwch $P(X = 2)$.`, R`$X \sim B(10, 0.3)$. Find $P(X = 2)$.`,
          [R`$\dbinom{10}{2}(0.3)^2(0.7)^8$`, R`$= 45 \times 0.09 \times 0.05765$`, R`$= 0.2335$ (4 ll.d.)`],
          [R`$\dbinom{10}{2}(0.3)^2(0.7)^8$`, R`$= 45 \times 0.09 \times 0.05765$`, R`$= 0.2335$ (4 d.p.)`]),
        MC(R`Pa sefyllfa **nad** yw'n binomaidd?`, R`Which situation is **not** binomial?`,
          [["Nifer y taflau nes cael pen", "The number of tosses until a head"], ["Nifer y penau mewn $8$ tafliad", "The number of heads in $8$ tosses"], ["Nifer y bylbiau diffygiol mewn $20$", "The number of faulty bulbs in $20$"]],
          [R`Nid oes nifer sefydlog o dreialon.`, R`There isn't a fixed number of trials.`])),
      P("Tebygolrwyddau cronnus", "Cumulative probabilities",
        T(R`Mae'r cyfrifiannell (neu'r tablau) yn rhoi **tebygolrwyddau cronnus** $P(X \le r)$. Defnyddiwch nhw ar gyfer pob math arall:
- $P(X < r) = P(X \le r - 1)$ (mae $X$ yn gyfanrif);
- $P(X \ge r) = 1 - P(X \le r - 1)$;
- $P(X > r) = 1 - P(X \le r)$;
- $P(a \le X \le b) = P(X \le b) - P(X \le a - 1)$.

**Awgrym:** ysgrifennwch y gwerthoedd ar linell rif a lliwiwch y rhai rydych chi eu heisiau. Mae'n hawdd cael un gwerth yn anghywir.`, R`The calculator (or tables) gives **cumulative probabilities** $P(X \le r)$. Use them for every other type:
- $P(X < r) = P(X \le r - 1)$ ($X$ is a whole number);
- $P(X \ge r) = 1 - P(X \le r - 1)$;
- $P(X > r) = 1 - P(X \le r)$;
- $P(a \le X \le b) = P(X \le b) - P(X \le a - 1)$.

**Tip:** write the values on a number line and shade the ones you want. It is easy to be one value out.`),
        EX(R`Mae $X \sim B(10, 0.3)$, gyda $P(X \le 2) = 0.3828$ a $P(X \le 5) = 0.9527$. Darganfyddwch $P(X \ge 3)$ a $P(3 \le X \le 5)$.`, R`$X \sim B(10, 0.3)$, with $P(X \le 2) = 0.3828$ and $P(X \le 5) = 0.9527$. Find $P(X \ge 3)$ and $P(3 \le X \le 5)$.`,
          [R`$P(X \ge 3) = 1 - P(X \le 2) = 1 - 0.3828 = 0.6172$`, R`$P(3 \le X \le 5) = P(X \le 5) - P(X \le 2)$`, R`$= 0.9527 - 0.3828 = 0.5699$`],
          [R`$P(X \ge 3) = 1 - P(X \le 2) = 1 - 0.3828 = 0.6172$`, R`$P(3 \le X \le 5) = P(X \le 5) - P(X \le 2)$`, R`$= 0.9527 - 0.3828 = 0.5699$`]),
        MC(R`Sut ydych chi'n cyfrifo $P(X > 4)$?`, R`How do you calculate $P(X > 4)$?`,
          [[R`$1 - P(X \le 4)$`, R`$1 - P(X \le 4)$`], [R`$1 - P(X \le 3)$`, R`$1 - P(X \le 3)$`], [R`$P(X \le 4)$`, R`$P(X \le 4)$`]],
          [R`"Mwy na $4$" yw $5, 6, \ldots$: popeth heblaw $0$–$4$.`, R`"More than $4$" is $5, 6, \ldots$: everything except $0$–$4$.`]))
    ] },

    // ======================= POISSON AND DISCRETE UNIFORM =======================
    poisson: { parts: [
      P("Y dosraniad Poisson", "The Poisson distribution",
        T(R`Mae'r **dosraniad Poisson** yn modelu **nifer y digwyddiadau mewn cyfwng** (amser, hyd, arwynebedd), e.e. galwadau yr awr, gwallau ar dudalen, ceir yn pasio bob munud. Mae'n addas pan mae'r digwyddiadau'n:
- digwydd **ar hap**;
- **annibynnol** ar ei gilydd;
- ar **gyfradd gyson** (cymedr cyson);
- **un ar y tro**.

$X \sim \text{Po}(\lambda)$, lle $\lambda$ yw'r cymedr:
$$P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}, \quad r = 0, 1, 2, \ldots$$
Nodwedd arbennig: **cymedr = amrywiant = $\lambda$**.`, R`The **Poisson distribution** models **the number of events in an interval** (time, length, area), e.g. calls per hour, errors on a page, cars passing each minute. It is suitable when the events happen:
- **at random**;
- **independently** of each other;
- at a **constant rate** (a constant mean);
- **one at a time**.

$X \sim \text{Po}(\lambda)$, where $\lambda$ is the mean:
$$P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}, \quad r = 0, 1, 2, \ldots$$
A special feature: **mean = variance = $\lambda$**.`,
          { g: AX({ x: [-0.7, 9.7], y: [0, 0.28], xt: 1, yt: 0.05, xl: "r", yl: "P(X = r)", yleft: 1, bars: [...Array(10)].map((_, r) => [r - 0.35, r + 0.35, poi(3, r), 0]), cap: [R`$X \sim \text{Po}(3)$: nid oes terfyn uchaf, ond mae'r tebygolrwyddau'n mynd yn fach iawn.`, R`$X \sim \text{Po}(3)$: there is no upper limit, but the probabilities become very small.`] }) }),
        EX(R`Mae siop yn derbyn $3$ chwyn yr wythnos ar gyfartaledd. Darganfyddwch y tebygolrwydd o $2$ chwyn yn union mewn wythnos, ac o leiaf un.`, R`A shop receives $3$ complaints a week on average. Find the probability of exactly $2$ complaints in a week, and of at least one.`,
          [R`$X \sim \text{Po}(3)$`, R`$P(X = 2) = \dfrac{e^{-3}3^2}{2!} = 0.2240$`, R`$P(X \ge 1) = 1 - P(X = 0) = 1 - e^{-3} = 0.9502$`],
          [R`$X \sim \text{Po}(3)$`, R`$P(X = 2) = \dfrac{e^{-3}3^2}{2!} = 0.2240$`, R`$P(X \ge 1) = 1 - P(X = 0) = 1 - e^{-3} = 0.9502$`]),
        MC(R`Pa sefyllfa sydd fwyaf addas i'w modelu â dosraniad Poisson?`, R`Which situation is most suitable to model with a Poisson distribution?`,
          [["Nifer y teipos ar dudalen o lyfr", "The number of typos on a page of a book"], ["Nifer y penau mewn $10$ tafliad", "The number of heads in $10$ tosses"], ["Taldra myfyrwyr", "Students' heights"]],
          [R`Cyfrif digwyddiadau ar hap mewn cyfwng (tudalen).`, R`Counting random events in an interval (a page).`])),
      P("Newid y cyfwng a chyfuno", "Changing the interval and combining",
        T(R`**Newid y cyfwng:** mae $\lambda$ mewn **cyfrannedd** â hyd y cyfwng. Os yw $6$ galwad yr awr ar gyfartaledd, yna mewn $20$ munud, $\lambda = 6 \times \dfrac{20}{60} = 2$.

**Swm Poissonau annibynnol:** os $X \sim \text{Po}(\lambda)$ ac $Y \sim \text{Po}(\mu)$ yn annibynnol, yna:
$$X + Y \sim \text{Po}(\lambda + \mu)$$

**Gwirio a yw Poisson yn addas o ddata:** cyfrifwch y cymedr a'r amrywiant. Os ydynt yn **debyg**, mae Poisson yn rhesymol. Os yw'r amrywiant yn llawer mwy, efallai bod y digwyddiadau'n digwydd mewn clystyrau.`, R`**Changing the interval:** $\lambda$ is **proportional** to the length of the interval. If there are $6$ calls an hour on average, then in $20$ minutes, $\lambda = 6 \times \dfrac{20}{60} = 2$.

**Sum of independent Poissons:** if $X \sim \text{Po}(\lambda)$ and $Y \sim \text{Po}(\mu)$ are independent, then:
$$X + Y \sim \text{Po}(\lambda + \mu)$$

**Checking whether Poisson suits data:** calculate the mean and variance. If they are **similar**, Poisson is reasonable. If the variance is much bigger, the events may be clustering.`),
        EX(R`Mae ceir yn pasio ar gyfradd o $6$ yr awr. Darganfyddwch y tebygolrwydd nad oes car yn pasio mewn $20$ munud.`, R`Cars pass at a rate of $6$ an hour. Find the probability that no car passes in $20$ minutes.`,
          [R`$\lambda = 6 \times \dfrac{20}{60} = 2$`, R`$P(X = 0) = e^{-2} = 0.1353$`],
          [R`$\lambda = 6 \times \dfrac{20}{60} = 2$`, R`$P(X = 0) = e^{-2} = 0.1353$`]),
        MC(R`Mae $X \sim \text{Po}(1.5)$ ac $Y \sim \text{Po}(2)$ yn annibynnol. Beth yw dosraniad $X + Y$?`, R`$X \sim \text{Po}(1.5)$ and $Y \sim \text{Po}(2)$ are independent. What is the distribution of $X + Y$?`,
          [[R`$\text{Po}(3.5)$`, R`$\text{Po}(3.5)$`], [R`$\text{Po}(3)$`, R`$\text{Po}(3)$`], [R`$\text{Po}(1.75)$`, R`$\text{Po}(1.75)$`]],
          [R`Adiwch y cymedrau.`, R`Add the means.`])),
      P("Y dosraniad unffurf arwahanol", "The discrete uniform distribution",
        T(R`Mewn **dosraniad unffurf arwahanol**, mae pob un o $n$ gwerth **yr un mor debygol**. E.e. sgôr dis teg: $1, 2, 3, 4, 5, 6$, pob un â thebygolrwydd $\dfrac{1}{6}$.

Ar gyfer $X$ unffurf ar $1, 2, \ldots, n$:
$$P(X = r) = \dfrac{1}{n} \qquad E(X) = \dfrac{n + 1}{2}$$
Mae siart bar y dosraniad yn **wastad**.`, R`In a **discrete uniform distribution**, each of $n$ values is **equally likely**. E.g. the score on a fair dice: $1, 2, 3, 4, 5, 6$, each with probability $\dfrac{1}{6}$.

For $X$ uniform on $1, 2, \ldots, n$:
$$P(X = r) = \dfrac{1}{n} \qquad E(X) = \dfrac{n + 1}{2}$$
The bar chart of the distribution is **flat**.`),
        MC(R`Mae $X$ yn unffurf ar $1, 2, \ldots, 20$. Beth yw $E(X)$?`, R`$X$ is uniform on $1, 2, \ldots, 20$. What is $E(X)$?`,
          [[R`$10.5$`, R`$10.5$`], [R`$10$`, R`$10$`], [R`$20$`, R`$20$`]],
          [R`$\dfrac{20 + 1}{2} = 10.5$.`, R`$\dfrac{20 + 1}{2} = 10.5$.`]))
    ] },

    // ======================= HYPOTHESIS TESTING =======================
    hyptest: { parts: [
      P("Y syniad", "The idea",
        T(R`Mae ffrind yn honni bod ei darn arian yn deg. Rydych chi'n ei daflu $20$ gwaith ac yn cael $15$ pen. Ydy hynny'n ddigon i ddweud ei fod yn **duedd**? Gallai darn arian teg roi $15$ pen weithiau, drwy lwc. Mae **prawf rhagdybiaeth** yn ateb: "pa mor annhebygol yw'r canlyniad hwn **os** yw'r darn arian yn deg?"

1. **Rhagdybiaeth nwl** $H_0$: y sefyllfa "dim newid", e.e. $H_0: p = 0.5$. Rydyn ni'n tybio ei bod yn wir.
2. **Rhagdybiaeth arall** $H_1$: yr hyn rydyn ni'n chwilio am dystiolaeth ar ei gyfer, e.e. $H_1: p > 0.5$.
3. **Lefel arwyddocâd**, e.e. $5\%$: pa mor annhebygol sy'n "rhy annhebygol".`, R`A friend claims their coin is fair. You toss it $20$ times and get $15$ heads. Is that enough to say it is **biased**? A fair coin could give $15$ heads sometimes, by luck. A **hypothesis test** answers: "how unlikely is this result **if** the coin is fair?"

1. **Null hypothesis** $H_0$: the "no change" situation, e.g. $H_0: p = 0.5$. We assume it is true.
2. **Alternative hypothesis** $H_1$: what we are looking for evidence of, e.g. $H_1: p > 0.5$.
3. **Significance level**, e.g. $5\%$: how unlikely counts as "too unlikely".`,
          { key: [["Rhagdybiaeth nwl", "Null hypothesis", "$H_0$: y gosodiad sy'n cael ei dybio, e.e. $p = 0.5$", "$H_0$: the statement assumed, e.g. $p = 0.5$"], ["Rhagdybiaeth arall", "Alternative hypothesis", "$H_1$: e.e. $p > 0.5$, $p < 0.5$ neu $p \\ne 0.5$", "$H_1$: e.g. $p > 0.5$, $p < 0.5$ or $p \\ne 0.5$"], ["Lefel arwyddocâd", "Significance level", "Y tebygolrwydd sy'n penderfynu pryd i wrthod $H_0$", "The probability that decides when to reject $H_0$"]] }),
        MC(R`Mae siop yn credu bod **mwy** na $30\%$ o gwsmeriaid yn defnyddio cerdyn. Beth yw $H_1$?`, R`A shop believes **more** than $30\%$ of customers use a card. What is $H_1$?`,
          [[R`$p > 0.3$`, R`$p > 0.3$`], [R`$p = 0.3$`, R`$p = 0.3$`], [R`$p \ne 0.3$`, R`$p \ne 0.3$`]],
          [R`Mae $H_0$ bob amser yn "$=$"; mae $H_1$ yn dangos cyfeiriad yr amheuaeth.`, R`$H_0$ is always "$=$"; $H_1$ shows the direction of the suspicion.`])),
      P("Y gwerth-$p$", "The $p$-value",
        T(R`Y **gwerth-$p$** yw'r tebygolrwydd o gael canlyniad **mor eithafol neu'n fwy eithafol** na'r un a welwyd, gan dybio bod $H_0$ yn wir.
- Os yw'r gwerth-$p$ **yn llai na** lefel yr arwyddocâd: **gwrthod $H_0$**. Mae tystiolaeth o blaid $H_1$.
- Fel arall: **peidio â gwrthod $H_0$**. Nid oes digon o dystiolaeth.

Ysgrifennwch y casgliad **mewn cyd-destun** bob amser, a pheidiwch byth â dweud bod rhywbeth wedi'i "brofi".`, R`The **$p$-value** is the probability of a result **as extreme or more extreme** than the one observed, assuming $H_0$ is true.
- If the $p$-value is **less than** the significance level: **reject $H_0$**. There is evidence for $H_1$.
- Otherwise: **do not reject $H_0$**. There isn't enough evidence.

Always write the conclusion **in context**, and never say something has been "proved".`,
          { g: AX({ x: [-0.7, 20.7], y: [0, 0.2], xt: 2, yt: 0.05, xl: "r", yl: "P(X = r)", yleft: 1, bars: [...Array(21)].map((_, r) => [r - 0.35, r + 0.35, bin(20, 0.5, r), r >= 15 ? 1 : 0]), cap: [R`$X \sim B(20, 0.5)$: $P(X \ge 15) = 0.0207$ (coch). Mae'n llai na $0.05$.`, R`$X \sim B(20, 0.5)$: $P(X \ge 15) = 0.0207$ (red). It is less than $0.05$.`] }) }),
        EX(R`Mae darn arian yn cael ei daflu $20$ gwaith ac yn rhoi $15$ pen. Profwch, ar lefel $5\%$, a yw'n tueddu at ben.`, R`A coin is tossed $20$ times and gives $15$ heads. Test, at the $5\%$ level, whether it is biased towards heads.`,
          [R`$H_0: p = 0.5$, $H_1: p > 0.5$; $X \sim B(20, 0.5)$`, R`Gwerth-$p$: $P(X \ge 15) = 1 - P(X \le 14) = 1 - 0.9793 = 0.0207$`, R`$0.0207 < 0.05$: gwrthod $H_0$`, R`Mae tystiolaeth ar lefel $5\%$ bod y darn arian yn tueddu at ben.`],
          [R`$H_0: p = 0.5$, $H_1: p > 0.5$; $X \sim B(20, 0.5)$`, R`$p$-value: $P(X \ge 15) = 1 - P(X \le 14) = 1 - 0.9793 = 0.0207$`, R`$0.0207 < 0.05$: reject $H_0$`, R`There is evidence at the $5\%$ level that the coin is biased towards heads.`]),
        MC(R`Mae'r gwerth-$p$ yn $0.12$ ar lefel $5\%$. Beth yw'r casgliad?`, R`The $p$-value is $0.12$ at the $5\%$ level. What is the conclusion?`,
          [["Peidio â gwrthod $H_0$: dim digon o dystiolaeth", "Do not reject $H_0$: not enough evidence"], ["Gwrthod $H_0$", "Reject $H_0$"], ["Mae $H_0$ wedi'i phrofi'n wir", "$H_0$ has been proved true"]],
          [R`$0.12 > 0.05$. (Nid yw hyn yn profi bod $H_0$ yn wir.)`, R`$0.12 > 0.05$. (This doesn't prove $H_0$ true.)`])),
      P("Rhanbarthau critigol a phrofion dwy gynffon", "Critical regions and two-tailed tests",
        T(R`**Rhanbarth critigol:** y set o werthoedd a fyddai'n arwain at wrthod $H_0$. I'w ddarganfod ar gyfer $H_1: p < p_0$, chwiliwch am y gwerth **mwyaf** $c$ gyda $P(X \le c) \le$ lefel yr arwyddocâd. Y **lefel arwyddocâd wirioneddol** yw'r tebygolrwydd o fod yn y rhanbarth critigol (fel arfer ychydig yn llai na $5\%$, gan fod $X$ yn arwahanol).

**Prawf dwy gynffon** ($H_1: p \ne p_0$): rydyn ni'n chwilio am newid i **unrhyw** gyfeiriad, felly **rhannwch** lefel yr arwyddocâd rhwng y ddwy gynffon (e.e. $2.5\%$ ym mhob un ar gyfer $5\%$).`, R`**Critical region:** the set of values that would lead to rejecting $H_0$. To find it for $H_1: p < p_0$, look for the **largest** value $c$ with $P(X \le c) \le$ the significance level. The **actual significance level** is the probability of being in the critical region (usually a little less than $5\%$, because $X$ is discrete).

**Two-tailed test** ($H_1: p \ne p_0$): we look for a change in **either** direction, so **split** the significance level between the two tails (e.g. $2.5\%$ in each for $5\%$).`),
        EX(R`Prawf $H_0: p = 0.4$ yn erbyn $H_1: p < 0.4$ gyda $n = 20$ ar lefel $5\%$. Mae $P(X \le 3) = 0.0160$ a $P(X \le 4) = 0.0510$. Darganfyddwch y rhanbarth critigol a'r lefel arwyddocâd wirioneddol.`, R`Test $H_0: p = 0.4$ against $H_1: p < 0.4$ with $n = 20$ at the $5\%$ level. $P(X \le 3) = 0.0160$ and $P(X \le 4) = 0.0510$. Find the critical region and the actual significance level.`,
          [R`$P(X \le 4) = 0.0510 > 0.05$: rhy fawr`, R`$P(X \le 3) = 0.0160 \le 0.05$`, R`Rhanbarth critigol: $X \le 3$`, R`Lefel arwyddocâd wirioneddol: $1.60\%$`],
          [R`$P(X \le 4) = 0.0510 > 0.05$: too big`, R`$P(X \le 3) = 0.0160 \le 0.05$`, R`Critical region: $X \le 3$`, R`Actual significance level: $1.60\%$`]),
        MC(R`Mewn prawf dwy gynffon $10\%$, faint sydd ym mhob cynffon?`, R`In a two-tailed $10\%$ test, how much is in each tail?`,
          [[R`$5\%$`, R`$5\%$`], [R`$10\%$`, R`$10\%$`], [R`$2.5\%$`, R`$2.5\%$`]],
          [R`Rhannu $10\%$ yn ddau.`, R`Split $10\%$ in two.`]))
    ] }
  });
})();
