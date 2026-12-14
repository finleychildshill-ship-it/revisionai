// Maths AS Unit 2 (Applied A: statistics and mechanics): Ymarfer top-up to six, ten flashcards per topic and five
// diagram/data questions per topic for the bank. g = 9.8 m s^-2 (WJEC maths). Welsh is a first draft.
(() => {
  const R = String.raw, g = 9.8;
  const T = (id) => (window.UNITS || []).flatMap((u) => u.topics).find((t) => t.id === id);
  const GR = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const mc = (d, m, q, o, s, h, extra) => Object.assign({ d, m, q, o, k: 0, s, h }, extra || {});
  const P = (id, o) => { const t = T(id); if (!t) return;
    (o.q || []).forEach((q, i) => t.q.push(Object.assign({ id: `q-x-${id}-${i + 1}` }, q)));
    if (o.c) t.c = o.c;
    window.BANK_ADD(id, (o.d || []).map((q, i) => Object.assign({ id: `${id}~data-${i + 1}`, ty: "data" }, q)));
  };
  const pw = (P) => (x) => { for (let i = 1; i < P.length; i++) if (x <= P[i][0] + 1e-9) { const [a, b] = P[i - 1], [c, d] = P[i]; return b + (d - b) * (x - a) / (c - a); } return NaN; };
  const C = (n, r) => { let v = 1; for (let i = 0; i < r; i++) v = v * (n - i) / (i + 1); return v; };
  const bin = (n, p, r) => C(n, r) * p ** r * (1 - p) ** (n - r);
  const poi = (l, r) => { let f = 1; for (let i = 2; i <= r; i++) f *= i; return Math.exp(-l) * l ** r / f; };
  const arrow = (x1, y1, x2, y2, c = 0) => [x1, y1, x2, y2, c, "arrow"];
  const box = (x, y, w, h, c = 3) => [[[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, 0.35];
  // Box plot drawn on a number line: [min, Q1, median, Q3, max] at height y.
  const boxplot = (v, y, c = 0, h = 0.6) => ({ lines: [[v[0], y, v[1], y, c], [v[3], y, v[4], y, c], [v[0], y - h / 3, v[0], y + h / 3, c], [v[4], y - h / 3, v[4], y + h / 3, c], [v[2], y - h / 2, v[2], y + h / 2, c]], polys: [[[[v[1], y - h / 2], [v[3], y - h / 2], [v[3], y + h / 2], [v[1], y + h / 2]], c, 0.2]] });

  P("sampling", {
    q: [
      { m: 1, q: [R`Ym mha ddull samplu mae gan bob aelod o'r boblogaeth yr un siawns o gael ei ddewis, a phob sampl o'r un maint yr un mor debygol?`, R`In which sampling method does every member of the population have the same chance of being chosen, and every sample of the same size is equally likely?`],
        o: [["Samplu hap syml", "Simple random sampling"], ["Samplu cyfle", "Opportunity sampling"], ["Samplu cwota", "Quota sampling"], ["Samplu systematig", "Systematic sampling"]], k: 0, h: [R`Mae angen ffrâm samplu a dewis ar hap.`, R`It needs a sampling frame and random selection.`], s: [[R`Samplu hap syml.`], [R`Simple random sampling.`]] },
      { m: 2, q: [R`Mae gan ysgol $300$ o fechgyn a $200$ o ferched. Mae sampl haenedig o $50$ yn cael ei gymryd. Faint o fechgyn a faint o ferched?`, R`A school has $300$ boys and $200$ girls. A stratified sample of $50$ is taken. How many boys and how many girls?`], a: [["Bechgyn / boys", 30, 0.01], ["Merched / girls", 20, 0.01]],
        h: [R`Cyfrannol: $\dfrac{300}{500} \times 50$.`, R`Proportional: $\dfrac{300}{500} \times 50$.`], s: [R`$\dfrac{300}{500} \times 50 = 30$, $\dfrac{200}{500} \times 50 = 20$`] }
    ],
    c: [
      ["Poblogaeth", "Population", "Y grŵp cyfan sy'n cael ei astudio.", "The whole group being studied."],
      ["Sampl", "Sample", "Rhan o'r boblogaeth sy'n cael ei dewis i gasglu data.", "Part of the population chosen to collect data from."],
      ["Cyfrifiad", "Census", "Casglu data gan bob aelod o'r boblogaeth.", "Collecting data from every member of the population."],
      ["Ffrâm samplu", "Sampling frame", "Rhestr o holl aelodau'r boblogaeth y gellir dewis ohoni.", "A list of all members of the population to choose from."],
      ["Samplu hap syml", "Simple random sampling", "Rhifo pob aelod a defnyddio rhifau hap i ddewis; mae pob sampl yr un mor debygol.", "Number every member and use random numbers to choose; every sample is equally likely."],
      ["Samplu systematig", "Systematic sampling", R`Dewis pob $k$fed aelod o restr, gyda $k = \dfrac{N}{n}$ a man cychwyn ar hap.`, R`Choose every $k$th member of a list, with $k = \dfrac{N}{n}$ and a random start.`],
      ["Samplu haenedig", "Stratified sampling", "Rhannu'r boblogaeth yn grwpiau (haenau) a samplu pob un yn gyfrannol i'w maint.", "Split the population into groups (strata) and sample each in proportion to its size."],
      ["Samplu cwota", "Quota sampling", "Dewis nifer penodol o bob grŵp, ond nid ar hap (e.e. y cyntaf i'w cyfarfod).", "Choose a set number from each group, but not at random (e.g. the first people met)."],
      ["Samplu cyfle", "Opportunity sampling", "Defnyddio pwy bynnag sydd ar gael ar y pryd: hawdd, ond yn debygol o fod yn duedd.", "Use whoever is available at the time: easy, but likely to be biased."],
      ["Tuedd", "Bias", "Pan nad yw'r sampl yn cynrychioli'r boblogaeth, felly mae'r canlyniadau'n cael eu gwyro'n gyson.", "When the sample doesn't represent the population, so the results are consistently skewed."]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r tabl yn dangos nifer y myfyrwyr ym mlynyddoedd 12 a 13. Mae sampl haenedig o $40$ yn cael ei gymryd. Faint o bob blwyddyn?`, R`The table shows the number of students in years 12 and 13. A stratified sample of $40$ is taken. How many from each year?`],
        tbl: { h: [["Blwyddyn", "Year"], ["Nifer", "Number"]], r: [["12", "180"], ["13", "120"]] }, a: [["Bl. 12 / Y12", 24, 0.01], ["Bl. 13 / Y13", 16, 0.01]], h: [R`Cyfanswm $300$.`, R`Total $300$.`], s: [R`$\dfrac{180}{300} \times 40 = 24$`, R`$\dfrac{120}{300} \times 40 = 16$`] },
      { d: 1, m: 1, q: [R`Mae'r tabl yn dangos maint poblogaeth a maint y sampl ar gyfer sampl systematig. Beth yw'r cyfwng samplu $k$?`, R`The table shows the population size and sample size for a systematic sample. What is the sampling interval $k$?`],
        tbl: { h: [["Poblogaeth", "Population"], ["Sampl", "Sample"]], r: [["600", "30"]] }, a: [["$k =$", 20, 0.01]], h: [R`$k = \dfrac{N}{n}$`, R`$k = \dfrac{N}{n}$`], s: [R`$k = \dfrac{600}{30} = 20$`, [R`Dewis man cychwyn ar hap rhwng 1 a 20, yna pob 20fed.`, R`Choose a random start between 1 and 20, then every 20th.`]] },
      { d: 2, m: 2, q: [R`Mae arolwg yn cymryd sampl haenedig o $60$ o ddisgyblion o dair ysgol. Defnyddiwch y tabl i ddarganfod faint o ddisgyblion o ysgolion A ac C.`, R`A survey takes a stratified sample of $60$ pupils from three schools. Use the table to find how many pupils from schools A and C.`],
        tbl: { h: [["Ysgol", "School"], ["Disgyblion", "Pupils"]], r: [["A", "250"], ["B", "150"], ["C", "100"]] }, a: [["A", 30, 0.01], ["C", 12, 0.01]], h: [R`Cyfanswm $500$.`, R`Total $500$.`], s: [R`A: $\dfrac{250}{500} \times 60 = 30$`, R`C: $\dfrac{100}{500} \times 60 = 12$`] },
      mc(1, 1, [R`Mae'r tabl yn dangos pa aelodau o restr o $20$ a ddewiswyd (✓). Pa ddull samplu a ddefnyddiwyd?`, R`The table shows which members of a list of $20$ were chosen (✓). Which sampling method was used?`],
        [["Systematig", "Systematic"], ["Hap syml", "Simple random"], ["Haenedig", "Stratified"], ["Cwota", "Quota"]], [[R`Pob 5ed aelod o fan cychwyn (3): 3, 8, 13, 18. Dyna samplu systematig.`, R`Every 5th member from a start (3): 3, 8, 13, 18. That is systematic sampling.`]], [R`Chwiliwch am batrwm rheolaidd.`, R`Look for a regular pattern.`],
        { tbl: { h: ["#"].concat([...Array(10)].map((_, i) => String(i + 1))), r: [["", "", "", "✓", "", "", "", "", "✓", "", ""], ["#", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"], ["", "", "", "✓", "", "", "", "", "✓", "", ""]] } }),
      mc(2, 1, [R`Mae poblogaeth yn $60\%$ dynion a $40\%$ menywod. Mae'r tabl yn dangos sampl o $50$. Beth sydd o'i le?`, R`A population is $60\%$ men and $40\%$ women. The table shows a sample of $50$. What is wrong?`],
        [["Nid yw'n gyfrannol: dylai fod yn 30 dyn ac 20 menyw", "It isn't proportional: it should be 30 men and 20 women"], ["Mae'r sampl yn rhy fawr", "The sample is too large"], ["Dylai fod yn 25 o bob un", "It should be 25 of each"], ["Does dim byd o'i le", "Nothing is wrong"]],
        [[R`Ar gyfer sampl haenedig, $60\%$ o $50 = 30$ dyn a $40\%$ o $50 = 20$ menyw. Mae'r sampl hwn yn gor-gynrychioli menywod.`, R`For a stratified sample, $60\%$ of $50 = 30$ men and $40\%$ of $50 = 20$ women. This sample over-represents women.`]], [R`Cyfrifwch $60\%$ o $50$.`, R`Work out $60\%$ of $50$.`],
        { tbl: { h: [["Grŵp", "Group"], ["Yn y sampl", "In the sample"]], r: [[["Dynion", "Men"], "25"], [["Menywod", "Women"], "25"]] } })
    ]
  });

  P("averages", {
    q: [
      { m: 3, q: [R`Ar gyfer y data $3, 5, 7, 7, 8$, darganfyddwch y cymedr, y canolrif a'r amrediad.`, R`For the data $3, 5, 7, 7, 8$, find the mean, the median and the range.`], a: [["Cymedr / mean", 6, 0.01], ["Canolrif / median", 7, 0.01], ["Amrediad / range", 5, 0.01]],
        h: [R`Cymedr $= \dfrac{\sum x}{n}$; canolrif = y gwerth canol.`, R`Mean $= \dfrac{\sum x}{n}$; median = the middle value.`], s: [R`$\bar{x} = \dfrac{30}{5} = 6$`, R`Canolrif / median $= 7$`, R`Amrediad / range $= 8 - 3 = 5$`] }
    ],
    c: [
      ["Cymedr", "Mean", R`$\bar{x} = \dfrac{\sum x}{n}$, neu $\dfrac{\sum fx}{\sum f}$ o dabl amlder.`, R`$\bar{x} = \dfrac{\sum x}{n}$, or $\dfrac{\sum fx}{\sum f}$ from a frequency table.`],
      ["Canolrif", "Median", R`Y gwerth canol pan fydd y data mewn trefn: safle $\dfrac{n + 1}{2}$.`, R`The middle value when the data are in order: position $\dfrac{n + 1}{2}$.`],
      ["Modd", "Mode", "Y gwerth mwyaf cyffredin.", "The most common value."],
      ["Amrediad rhyngchwartel", "Interquartile range", R`$\text{IQR} = Q_3 - Q_1$: lledaeniad yr hanner canol.`, R`$\text{IQR} = Q_3 - Q_1$: the spread of the middle half.`],
      ["Amrywiant", "Variance", R`$\sigma^2 = \dfrac{\sum x^2}{n} - \bar{x}^2$`, R`$\sigma^2 = \dfrac{\sum x^2}{n} - \bar{x}^2$`],
      ["Gwyriad safonol", "Standard deviation", R`$\sigma = \sqrt{\text{amrywiant}}$: maint cyfartalog gwyriad o'r cymedr.`, R`$\sigma = \sqrt{\text{variance}}$: the typical size of a deviation from the mean.`],
      ["Allanolion (rheol IQR)", "Outliers (IQR rule)", R`Islaw $Q_1 - 1.5 \times \text{IQR}$ neu uwchlaw $Q_3 + 1.5 \times \text{IQR}$.`, R`Below $Q_1 - 1.5 \times \text{IQR}$ or above $Q_3 + 1.5 \times \text{IQR}$.`],
      ["Adio cysonyn at y data", "Adding a constant to the data", "Mae'r cymedr a'r canolrif yn symud; nid yw'r gwyriad safonol na'r IQR yn newid.", "The mean and median move; the standard deviation and IQR don't change."],
      ["Lluosi'r data â chysonyn", "Multiplying the data by a constant", R`Mae'r cymedr a'r gwyriad safonol yn cael eu lluosi â'r cysonyn; mae'r amrywiant yn cael ei luosi â'i sgwâr.`, R`The mean and standard deviation are multiplied by the constant; the variance by its square.`],
      ["Cymedr data wedi'u grwpio", "Mean of grouped data", "Amcangyfrif gan ddefnyddio canolbwynt pob dosbarth.", "An estimate, using the midpoint of each class."]
    ],
    d: [
      { d: 1, m: 2, q: [R`Defnyddiwch y tabl amlder i ddarganfod y cymedr a'r canolrif.`, R`Use the frequency table to find the mean and the median.`], tbl: { h: [R`$x$`, "1", "2", "3", "4", "5"], r: [[["Amlder", "Frequency"], "2", "5", "8", "4", "1"]] },
        a: [["Cymedr / mean", 2.85, 0.005], ["Canolrif / median", 3, 0.01]], h: [R`$n = 20$, felly mae'r canolrif rhwng y 10fed a'r 11eg gwerth.`, R`$n = 20$, so the median is between the 10th and 11th values.`], s: [R`$\sum fx = 2 + 10 + 24 + 16 + 5 = 57$, $\bar{x} = \dfrac{57}{20} = 2.85$`, R`Cronnus / cumulative: $2, 7, 15$: y 10fed a'r 11eg yw $3$ / the 10th and 11th are $3$`] },
      { d: 2, m: 2, q: [R`Mae'r plot blwch yn dangos amseroedd (munudau). Darganfyddwch yr amrediad rhyngchwartel a'r ffin uchaf ar gyfer allanolion ($Q_3 + 1.5 \times \text{IQR}$). A yw'r gwerth mwyaf yn allanolyn?`, R`The box plot shows times (minutes). Find the interquartile range and the upper fence for outliers ($Q_3 + 1.5 \times \text{IQR}$). Is the largest value an outlier?`],
        g: Object.assign(GR({ x: [0, 55], y: [0, 2], xt: 5, yt: 100, xl: "t / min", yl: "", txt: [[12, 1.55, "12", 3], [18, 1.55, "18", 3], [24, 1.55, "24", 3], [30, 1.55, "30", 3], [41, 1.55, "41", 3]] }), boxplot([12, 18, 24, 30, 41], 1, 0, 0.6)),
        a: [["IQR", 12, 0.01], [["Ffin uchaf", "Upper fence"].join("|"), 48, 0.01]], h: [R`IQR $= Q_3 - Q_1$.`, R`IQR $= Q_3 - Q_1$.`], s: [R`IQR $= 30 - 18 = 12$`, R`$30 + 1.5 \times 12 = 48$`, [R`$41 < 48$, felly nid yw'n allanolyn.`, R`$41 < 48$, so it is not an outlier.`]] },
      { d: 2, m: 2, q: [R`Amcangyfrifwch gymedr y data wedi'u grwpio yn y tabl.`, R`Estimate the mean of the grouped data in the table.`], tbl: { h: [R`$x$`, R`$0 \le x < 10$`, R`$10 \le x < 20$`, R`$20 \le x < 30$`], r: [[["Amlder", "Frequency"], "4", "10", "6"]] },
        a: [["", 16, 0.01]], h: [R`Defnyddiwch y canolbwyntiau $5, 15, 25$.`, R`Use the midpoints $5, 15, 25$.`], s: [R`$\dfrac{5(4) + 15(10) + 25(6)}{20} = \dfrac{320}{20} = 16$`] },
      { d: 2, m: 3, q: [R`Mae'r tabl yn dangos ystadegau cryno ar gyfer $10$ gwerth. Darganfyddwch y cymedr, yr amrywiant a'r gwyriad safonol.`, R`The table shows summary statistics for $10$ values. Find the mean, the variance and the standard deviation.`],
        tbl: { h: [R`$n$`, R`$\sum x$`, R`$\sum x^2$`], r: [["10", "50", "290"]] }, a: [["$\\bar{x}$", 5, 0.01], ["$\\sigma^2$", 4, 0.01], ["$\\sigma$", 2, 0.01]], h: [R`$\sigma^2 = \dfrac{\sum x^2}{n} - \bar{x}^2$`, R`$\sigma^2 = \dfrac{\sum x^2}{n} - \bar{x}^2$`],
        s: [R`$\bar{x} = 5$`, R`$\sigma^2 = 29 - 25 = 4$`, R`$\sigma = 2$`] },
      mc(1, 1, [R`Mae'r plotiau blwch yn cymharu sgoriau dau grŵp, A (glas) a B (coch). Pa ddatganiad sy'n gywir?`, R`The box plots compare the scores of two groups, A (blue) and B (red). Which statement is correct?`],
        [["Mae gan A ganolrif uwch, ond mae gan B fwy o ledaeniad (IQR mwy)", "A has a higher median, but B has more spread (larger IQR)"], ["Mae gan B ganolrif uwch", "B has a higher median"], ["Mae gan A IQR mwy", "A has a larger IQR"], ["Mae'r ddau grŵp yr un fath", "The two groups are the same"]],
        [[R`Canolrif A $= 60$, B $= 50$. IQR A $= 65 - 55 = 10$, B $= 62 - 38 = 24$.`, R`Median A $= 60$, B $= 50$. IQR A $= 65 - 55 = 10$, B $= 62 - 38 = 24$.`]], [R`Cymharwch y llinell ganol a lled y blwch.`, R`Compare the middle line and the width of the box.`],
        { g: (() => { const a = boxplot([45, 55, 60, 65, 75], 2.2, 2, 0.6), b = boxplot([25, 38, 50, 62, 80], 1, 1, 0.6); return GR({ x: [20, 85], y: [0, 3], xt: 10, yt: 100, xl: ["sgôr", "score"], yl: "", lines: a.lines.concat(b.lines), polys: a.polys.concat(b.polys), txt: [[22, 2.2, "A", 2, "start"], [22, 1, "B", 1, "start"]] }); })() })
    ]
  });

  P("diagrams", {
    q: [
      { m: 2, q: [R`Mewn histogram, mae gan y dosbarth $10 \le x < 15$ amlder $20$. Beth yw ei ddwysedd amlder?`, R`In a histogram, the class $10 \le x < 15$ has frequency $20$. What is its frequency density?`], a: [["", 4, 0.01]], h: [R`Dwysedd amlder = amlder ÷ lled y dosbarth.`, R`Frequency density = frequency ÷ class width.`], s: [R`$\dfrac{20}{5} = 4$`] },
      { m: 1, q: [R`Pa ddiagram sydd orau i ddangos a oes cydberthyniad rhwng dau newidyn?`, R`Which diagram is best for showing whether two variables are correlated?`], o: [["Diagram gwasgariad", "Scatter diagram"], ["Histogram", "Histogram"], ["Plot blwch", "Box plot"], ["Siart cylch", "Pie chart"]], k: 0, h: [R`Mae angen parau o ddata.`, R`You need pairs of data.`], s: [[R`Diagram gwasgariad: mae pob pâr yn bwynt.`], [R`Scatter diagram: each pair is a point.`]] }
    ],
    c: [
      ["Histogram", "Histogram", "Mae arwynebedd pob bar mewn cyfrannedd ag amlder y dosbarth.", "The area of each bar is proportional to the class frequency."],
      ["Dwysedd amlder", "Frequency density", R`$\dfrac{\text{amlder}}{\text{lled y dosbarth}}$`, R`$\dfrac{\text{frequency}}{\text{class width}}$`],
      ["Cromlin amlder cronnus", "Cumulative frequency curve", "Plotio amlder cronnus yn erbyn ffin uchaf pob dosbarth; darllen y canolrif a'r chwartelau.", "Plot cumulative frequency against each class's upper boundary; read off the median and quartiles."],
      ["Plot blwch", "Box plot", "Dangos y gwerth lleiaf, $Q_1$, y canolrif, $Q_3$ a'r gwerth mwyaf (allanolion ar wahân).", "Shows the minimum, $Q_1$, median, $Q_3$ and maximum (outliers separately)."],
      ["Diagram coes a deilen", "Stem-and-leaf diagram", "Cadw'r data gwreiddiol mewn trefn; mae angen allwedd.", "Keeps the raw data in order; needs a key."],
      ["Diagram gwasgariad", "Scatter diagram", "Plotio parau o ddata i weld perthynas (cydberthyniad).", "Plot pairs of data to see a relationship (correlation)."],
      ["Gwyriad positif", "Positive skew", R`Cynffon hir i'r dde; mae'r canolrif yn nes at $Q_1$. Cymedr > canolrif.`, R`Long tail to the right; the median is closer to $Q_1$. Mean > median.`],
      ["Gwyriad negatif", "Negative skew", R`Cynffon hir i'r chwith; mae'r canolrif yn nes at $Q_3$. Cymedr < canolrif.`, R`Long tail to the left; the median is closer to $Q_3$. Mean < median.`],
      ["Cymharu dosraniadau", "Comparing distributions", "Cymharu mesur o gyfartaledd (e.e. canolrif) a mesur o ledaeniad (e.e. IQR), yng nghyd-destun y cwestiwn.", "Compare a measure of average (e.g. median) and a measure of spread (e.g. IQR), in the context of the question."],
      ["Histogram a siart bar", "Histogram vs bar chart", "Histogram: data di-dor, dim bylchau, arwynebedd = amlder. Siart bar: data arwahanol, uchder = amlder.", "Histogram: continuous data, no gaps, area = frequency. Bar chart: discrete data, height = frequency."]
    ],
    d: [
      { d: 2, m: 2, q: [R`Defnyddiwch yr histogram i ddarganfod amlder y dosbarth $15 \le x < 20$ a chyfanswm yr amlder.`, R`Use the histogram to find the frequency of the class $15 \le x < 20$ and the total frequency.`],
        g: GR({ x: [0, 32], y: [0, 7], xt: 5, yt: 1, xl: "x", yl: ["dwysedd amlder", "frequency density"], bars: [[0, 10, 1.5, 0], [10, 15, 4, 0], [15, 20, 6, 0], [20, 30, 2, 0]] }),
        a: [["$15 \\le x < 20$", 30, 0.01], ["Cyfanswm / total", 85, 0.01]], h: [R`Amlder = dwysedd amlder × lled.`, R`Frequency = frequency density × width.`], s: [R`$1.5 \times 10 = 15$, $4 \times 5 = 20$, $6 \times 5 = 30$, $2 \times 10 = 20$`, R`Cyfanswm / total $= 85$`] },
      { d: 2, m: 2, q: [R`Mae'r gromlin amlder cronnus ar gyfer $80$ gwerth. Darllenwch y canolrif a'r chwartel isaf.`, R`The cumulative frequency curve is for $80$ values. Read off the median and the lower quartile.`],
        g: GR({ x: [0, 62], y: [0, 88], xt: 10, yt: 10, xl: "x", yl: ["amlder cronnus", "cum. freq."], fns: [{ f: pw([[0, 0], [10, 6], [20, 20], [30, 40], [40, 62], [50, 76], [60, 80]]), to: 60 }], lines: [[0, 40, 30, 40, 1, "dash"], [30, 0, 30, 40, 1, "dash"], [0, 20, 20, 20, 2, "dash"], [20, 0, 20, 20, 2, "dash"]] }),
        a: [["Canolrif / median", 30, 0.5], ["$Q_1$", 20, 0.5]], h: [R`Canolrif ar $\dfrac{80}{2} = 40$; $Q_1$ ar $\dfrac{80}{4} = 20$.`, R`Median at $\dfrac{80}{2} = 40$; $Q_1$ at $\dfrac{80}{4} = 20$.`], s: [R`Canolrif / median $\approx 30$`, R`$Q_1 \approx 20$`] },
      mc(2, 1, [R`Mae'r plot blwch yn dangos incwm wythnosol. Sut mae'r data wedi'u gwyro?`, R`The box plot shows weekly income. How are the data skewed?`],
        [["Gwyriad positif", "Positive skew"], ["Gwyriad negatif", "Negative skew"], ["Cymesur", "Symmetrical"], ["Ni ellir dweud", "You can't tell"]],
        [[R`Mae'r canolrif yn nes at $Q_1$ ac mae'r wisgeren dde'n hir: gwyriad positif.`, R`The median is closer to $Q_1$ and the right whisker is long: positive skew.`]], [R`Ble mae'r canolrif yn y blwch?`, R`Where is the median within the box?`],
        { g: Object.assign(GR({ x: [100, 900], y: [0, 2], xt: 100, yt: 100, xl: "£", yl: "" }), boxplot([200, 300, 350, 520, 850], 1, 0, 0.6)) }),
      { d: 1, m: 2, q: [R`Mae'r diagram coes a deilen yn dangos $9$ gwerth. Darganfyddwch y canolrif a'r modd.`, R`The stem-and-leaf diagram shows $9$ values. Find the median and the mode.`],
        tbl: { h: [["Coes", "Stem"], ["Dail", "Leaves"]], r: [["1", "2  5  8"], ["2", "0  3  3  7"], ["3", "1  4"], [["Allwedd", "Key"], "2 | 3 = 23"]] }, a: [["Canolrif / median", 23, 0.01], ["Modd / mode", 23, 0.01]],
        h: [R`Y 5ed gwerth yw'r canolrif.`, R`The 5th value is the median.`], s: [R`$12, 15, 18, 20, 23, 23, 27, 31, 34$`, R`Canolrif / median $= 23$, modd / mode $= 23$`] },
      { d: 3, m: 2, q: [R`Defnyddiwch yr histogram i amcangyfrif nifer y gwerthoedd rhwng $x = 12$ ac $x = 18$.`, R`Use the histogram to estimate the number of values between $x = 12$ and $x = 18$.`],
        g: GR({ x: [0, 32], y: [0, 7], xt: 2, yt: 1, xl: "x", yl: ["dwysedd amlder", "frequency density"], bars: [[0, 10, 1.5, 0], [10, 15, 4, 0], [15, 20, 6, 0], [20, 30, 2, 0]], polys: [[[[12, 0], [15, 0], [15, 4], [12, 4]], 1, 0.35], [[[15, 0], [18, 0], [18, 6], [15, 6]], 1, 0.35]] }),
        a: [["", 30, 0.01]], h: [R`Arwynebedd o $12$ i $15$ ac o $15$ i $18$.`, R`Area from $12$ to $15$ and from $15$ to $18$.`], s: [R`$3 \times 4 + 3 \times 6 = 12 + 18 = 30$`] }
    ]
  });

  const scat = (pts, c = 0) => pts.map(([x, y]) => [x, y, "", c]);
  P("correlation", {
    q: [
      { m: 1, q: [R`Mae cyfernod cydberthyniad momentau lluoswm (PMCC) dau newidyn yn $r = -0.92$. Beth mae hyn yn ei ddangos?`, R`The product moment correlation coefficient (PMCC) of two variables is $r = -0.92$. What does this show?`],
        o: [["Cydberthyniad negatif cryf", "Strong negative correlation"], ["Cydberthyniad negatif gwan", "Weak negative correlation"], ["Dim cydberthyniad", "No correlation"], ["Mae $x$ yn achosi i $y$ leihau", "$x$ causes $y$ to decrease"]], k: 0,
        h: [R`Mae $r$ yn agos at $-1$.`, R`$r$ is close to $-1$.`], s: [[R`Cydberthyniad negatif cryf. Nid yw cydberthyniad yn profi achosiaeth.`], [R`Strong negative correlation. Correlation doesn't prove causation.`]] },
      { m: 2, q: [R`Llinell atchwel $y$ ar $x$ yw $y = 2.5 + 0.8x$. Rhagfynegwch $y$ pan $x = 10$.`, R`The regression line of $y$ on $x$ is $y = 2.5 + 0.8x$. Predict $y$ when $x = 10$.`], a: [["$y =$", 10.5, 0.01]], h: [R`Amnewidiwch $x = 10$.`, R`Substitute $x = 10$.`], s: [R`$y = 2.5 + 8 = 10.5$`] }
    ],
    c: [
      ["Cydberthyniad", "Correlation", "Mesur o ba mor agos mae'r pwyntiau at linell syth.", "A measure of how closely the points lie to a straight line."],
      ["Cydberthyniad positif", "Positive correlation", R`Wrth i $x$ gynyddu, mae $y$ yn tueddu i gynyddu.`, R`As $x$ increases, $y$ tends to increase.`],
      ["Cydberthyniad negatif", "Negative correlation", R`Wrth i $x$ gynyddu, mae $y$ yn tueddu i leihau.`, R`As $x$ increases, $y$ tends to decrease.`],
      ["PMCC $r$", "PMCC $r$", R`$-1 \le r \le 1$. $r = 1$: llinell syth berffaith gyda graddiant positif. $r = 0$: dim cydberthyniad llinol.`, R`$-1 \le r \le 1$. $r = 1$: a perfect straight line with positive gradient. $r = 0$: no linear correlation.`],
      ["Cydberthyniad ac achosiaeth", "Correlation and causation", "Nid yw cydberthyniad yn profi bod un newidyn yn achosi'r llall (gall fod trydydd newidyn).", "Correlation doesn't prove one variable causes the other (there may be a third variable)."],
      ["Llinell atchwel", "Regression line", R`$y = a + bx$: y llinell ffit orau ar gyfer rhagfynegi $y$ o $x$.`, R`$y = a + bx$: the best-fit line for predicting $y$ from $x$.`],
      ["Newidyn esboniadol ac ymateb", "Explanatory and response variable", R`Esboniadol ($x$): yr un sy'n cael ei reoli neu'n effeithio. Ymateb ($y$): yr un sy'n cael ei fesur.`, R`Explanatory ($x$): the one controlled or affecting. Response ($y$): the one measured.`],
      ["Ystyr y graddiant $b$", "Meaning of the gradient $b$", R`Y newid yn $y$ am bob cynnydd o $1$ yn $x$.`, R`The change in $y$ for each increase of $1$ in $x$.`],
      ["Rhyngosod", "Interpolation", "Rhagfynegi o fewn amrediad y data: dibynadwy fel arfer.", "Predicting within the range of the data: usually reliable."],
      ["Allosod", "Extrapolation", "Rhagfynegi y tu allan i amrediad y data: annibynadwy.", "Predicting outside the range of the data: unreliable."]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r diagram gwasgariad yn dangos data a'r llinell atchwel $y = 3 + 2x$. Rhagfynegwch $y$ pan $x = 4$.`, R`The scatter diagram shows data and the regression line $y = 3 + 2x$. Predict $y$ when $x = 4$.`],
        g: GR({ x: [0, 7], y: [0, 17], xt: 1, yt: 2, fns: [{ f: (x) => 3 + 2 * x, from: 0.5, to: 6.5, c: 1 }], pts: scat([[1, 5.5], [1.5, 5.8], [2, 7.4], [2.5, 7.6], [3, 9.3], [3.5, 9.6], [4.5, 12.4], [5, 12.6], [5.5, 14.2], [6, 14.8]]) }),
        a: [["$y =$", 11, 0.01]], h: [R`Amnewidiwch $x = 4$, neu darllenwch o'r llinell.`, R`Substitute $x = 4$, or read from the line.`], s: [R`$y = 3 + 2(4) = 11$`] },
      mc(1, 1, [R`Disgrifiwch y cydberthyniad yn y diagram gwasgariad.`, R`Describe the correlation in the scatter diagram.`],
        [["Negatif cryf", "Strong negative"], ["Positif cryf", "Strong positive"], ["Negatif gwan", "Weak negative"], ["Dim cydberthyniad", "No correlation"]],
        [[R`Mae'r pwyntiau'n agos at linell syth sy'n mynd i lawr.`, R`The points lie close to a straight line going down.`]], [R`Cyfeiriad a pha mor agos at linell.`, R`Direction and how close to a line.`],
        { g: GR({ x: [0, 11], y: [0, 11], xt: 2, yt: 2, pts: scat([[1, 9.6], [1.8, 9.1], [2.5, 8.2], [3.2, 7.9], [4, 7.1], [4.6, 6.2], [5.5, 5.8], [6.3, 4.6], [7, 4.4], [7.8, 3.3], [8.6, 2.9], [9.5, 1.8]]) }) }),
      mc(2, 1, [R`Pa bwynt yn y diagram gwasgariad sy'n allanolyn?`, R`Which point in the scatter diagram is an outlier?`],
        [["C", "C"], ["A", "A"], ["B", "B"], ["D", "D"]],
        [[R`Mae C ymhell o'r patrwm llinol sy'n cael ei ddilyn gan y pwyntiau eraill.`, R`C is far from the linear pattern followed by the other points.`]], [R`Pa bwynt sydd ddim yn dilyn y duedd?`, R`Which point doesn't follow the trend?`],
        { g: GR({ x: [0, 11], y: [0, 11], xt: 2, yt: 2, pts: scat([[1, 1.4], [2, 2.2], [3.1, 3.3], [4, 4.5], [5.2, 5.1], [6, 6.4], [7.1, 7.0], [8, 8.3], [9, 9.1]]).concat([[2.5, 2.9, "A", 2], [6.5, 2.0, "C", 1], [8.5, 8.6, "D", 2], [4.5, 4.7, "B", 2]]) }) }),
      mc(2, 1, [R`Mae'r graff yn dangos llinell atchwel $y = 12 - 0.5x$ ar gyfer pris car ail-law ($y$, £ mil) yn erbyn ei oed ($x$, blynyddoedd). Beth yw ystyr $-0.5$?`, R`The graph shows the regression line $y = 12 - 0.5x$ for a used car's price ($y$, £ thousand) against its age ($x$, years). What does $-0.5$ mean?`],
        [["Mae'r pris yn gostwng tua £500 am bob blwyddyn o oed", "The price falls by about £500 for each year of age"], ["Mae car newydd yn costio £500", "A new car costs £500"], ["Mae'r pris yn gostwng 50% y flwyddyn", "The price falls by 50% a year"], ["Mae'r car yn colli ei werth i gyd ar ôl 0.5 mlynedd", "The car loses all its value after 0.5 years"]],
        [[R`Graddiant $= -0.5$ (mil o bunnoedd) fesul blwyddyn: mae'r pris yn gostwng £500 am bob blwyddyn ychwanegol.`, R`Gradient $= -0.5$ (thousand pounds) per year: the price falls by £500 for each extra year.`]], [R`Graddiant = newid yn $y$ am bob $1$ yn $x$.`, R`Gradient = change in $y$ per $1$ in $x$.`],
        { g: GR({ x: [0, 13], y: [0, 14], xt: 2, yt: 2, xl: ["oed / bl.", "age / yr"], yl: "£k", fns: [{ f: (x) => 12 - 0.5 * x, from: 0, to: 12, c: 1 }], pts: scat([[1, 11.8], [2, 10.7], [3, 10.6], [4, 9.8], [5, 9.3], [6, 9.2], [7, 8.4], [8, 8.1], [9, 7.3], [10, 7.2]]) }) }),
      mc(2, 1, [R`Cafodd y llinell atchwel ei chyfrifo o ddata gydag $x$ rhwng $2$ ac $8$. Pam mae'n annibynadwy defnyddio'r llinell i ragfynegi $y$ pan $x = 20$?`, R`The regression line was calculated from data with $x$ between $2$ and $8$. Why is it unreliable to use the line to predict $y$ when $x = 20$?`],
        [["Allosod yw hyn: y tu allan i amrediad y data", "It is extrapolation: outside the range of the data"], ["Mae'r cydberthyniad yn negatif", "The correlation is negative"], ["Mae $20$ yn rhy fawr i'w amnewid", "$20$ is too large to substitute"], ["Mae angen llinell atchwel $x$ ar $y$", "You need the regression line of $x$ on $y$"]],
        [[R`Does dim tystiolaeth bod y berthynas llinol yn parhau y tu hwnt i $x = 8$.`, R`There is no evidence that the linear relationship continues beyond $x = 8$.`]], [R`Rhyngosod neu allosod?`, R`Interpolation or extrapolation?`],
        { g: GR({ x: [0, 22], y: [0, 27], xt: 2, yt: 3, fns: [{ f: (x) => 2 + 1.1 * x, from: 2, to: 8, c: 1 }, { f: (x) => 2 + 1.1 * x, from: 8, to: 20, c: 3, dash: 1 }], pts: scat([[2, 4.5], [3, 5.1], [4, 6.6], [5, 7.4], [6, 8.8], [7, 9.6], [8, 10.6]]).concat([[20, 24, "?", 1]]) }) })
    ]
  });

  // Venn diagram: two circles with region counts.
  const venn = (a, ab, b, n, labels = ["A", "B"], fmt = String) => ({ x: [0, 12], y: [0, 7], equal: 1, axes: 0, fixed: 1, lines: [[0.3, 0.3, 11.7, 0.3, 3], [11.7, 0.3, 11.7, 6.7, 3], [11.7, 6.7, 0.3, 6.7, 3], [0.3, 6.7, 0.3, 0.3, 3]],
    par: [{ p: (t) => [4.6 + 2.6 * Math.cos(t), 3.5 + 2.6 * Math.sin(t)], t: [0, 2 * Math.PI], c: 0 }, { p: (t) => [7.4 + 2.6 * Math.cos(t), 3.5 + 2.6 * Math.sin(t)], t: [0, 2 * Math.PI], c: 1 }],
    txt: [[3.4, 3.4, fmt(a), 9], [6, 3.4, fmt(ab), 9], [8.6, 3.4, fmt(b), 9], [10.9, 1.0, fmt(n), 9], [2.3, 5.9, labels[0], 0], [9.7, 5.9, labels[1], 1], [0.7, 6.2, "ξ", 3, "start"]] });
  P("probability", {
    q: [
      { m: 3, q: [R`Mae $A$ a $B$ yn annibynnol gyda $P(A) = 0.4$ a $P(B) = 0.5$. Darganfyddwch $P(A \cap B)$ a $P(A \cup B)$.`, R`$A$ and $B$ are independent with $P(A) = 0.4$ and $P(B) = 0.5$. Find $P(A \cap B)$ and $P(A \cup B)$.`], a: [["$P(A \\cap B)$", 0.2, 0.001], ["$P(A \\cup B)$", 0.7, 0.001]],
        h: [R`Annibynnol: $P(A \cap B) = P(A)P(B)$.`, R`Independent: $P(A \cap B) = P(A)P(B)$.`], s: [R`$P(A \cap B) = 0.4 \times 0.5 = 0.2$`, R`$P(A \cup B) = 0.4 + 0.5 - 0.2 = 0.7$`] }
    ],
    c: [
      ["Digwyddiad cyflenwol", "Complementary event", R`$P(A') = 1 - P(A)$`, R`$P(A') = 1 - P(A)$`],
      ["Rheol adio", "Addition rule", R`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$`, R`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$`],
      ["Cydanghyfarwydd", "Mutually exclusive", R`Ni allant ddigwydd gyda'i gilydd: $P(A \cap B) = 0$, felly $P(A \cup B) = P(A) + P(B)$.`, R`They can't happen together: $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$.`],
      ["Annibynnol", "Independent", R`Nid yw un yn effeithio ar y llall: $P(A \cap B) = P(A) \times P(B)$.`, R`One doesn't affect the other: $P(A \cap B) = P(A) \times P(B)$.`],
      ["Diagram Venn", "Venn diagram", "Y petryal yw'r gofod sampl; mae'r cylchoedd yn ddigwyddiadau; y gorgyffwrdd yw'r croestoriad.", "The rectangle is the sample space; circles are events; the overlap is the intersection."],
      ["Diagram canghennog", "Tree diagram", "Lluosi ar hyd y canghennau; adio rhwng canlyniadau gwahanol.", "Multiply along the branches; add between different outcomes."],
      ["Swm y tebygolrwyddau", "Sum of probabilities", "Mae tebygolrwyddau pob canlyniad posibl yn adio i 1.", "The probabilities of all possible outcomes add to 1."],
      ["Amlder disgwyliedig", "Expected frequency", R`$n \times P(A)$`, R`$n \times P(A)$`],
      ["Gofod sampl", "Sample space", "Rhestr neu grid o'r holl ganlyniadau posibl.", "A list or grid of all possible outcomes."],
      ["Gwirio annibyniaeth", "Checking independence", R`Cymharu $P(A \cap B)$ ag $P(A) \times P(B)$: os ydynt yn hafal, mae'r digwyddiadau'n annibynnol.`, R`Compare $P(A \cap B)$ with $P(A) \times P(B)$: if equal, the events are independent.`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r diagram Venn yn dangos niferoedd $40$ o fyfyrwyr. Darganfyddwch $P(A)$ a $P(A \cup B)$.`, R`The Venn diagram shows the numbers of $40$ students. Find $P(A)$ and $P(A \cup B)$.`], g: venn(12, 8, 15, 5),
        a: [["$P(A)$", 0.5, 0.001], ["$P(A \\cup B)$", 0.875, 0.001]], h: [R`$A$: popeth y tu mewn i gylch $A$, gan gynnwys y gorgyffwrdd.`, R`$A$: everything inside circle $A$, including the overlap.`], s: [R`$P(A) = \dfrac{12 + 8}{40} = 0.5$`, R`$P(A \cup B) = \dfrac{12 + 8 + 15}{40} = 0.875$`] },
      { d: 2, m: 2, q: [R`Mae'r diagram canghennog yn dangos y tebygolrwydd o basio dau brawf annibynnol. Darganfyddwch y tebygolrwydd o basio un prawf yn union.`, R`The tree diagram shows the probability of passing two independent tests. Find the probability of passing exactly one test.`],
        g: { x: [0, 12], y: [0, 8], axes: 0, fixed: 1, lines: [[0.5, 4, 4, 6, 9], [0.5, 4, 4, 2, 9], [5, 6, 8.5, 7.2, 9], [5, 6, 8.5, 4.8, 9], [5, 2, 8.5, 3.2, 9], [5, 2, 8.5, 0.8, 9]],
          txt: [[2, 5.5, "0.7", 0], [2, 2.5, "0.3", 1], [4.5, 6, ["P", "P"], 0], [4.5, 2, ["M", "F"], 1], [6.5, 7.1, "0.7", 0], [6.5, 4.9, "0.3", 1], [6.5, 3.1, "0.7", 0], [6.5, 0.9, "0.3", 1], [9, 7.2, ["P", "P"], 0, "start"], [9, 4.8, ["M", "F"], 1, "start"], [9, 3.2, ["P", "P"], 0, "start"], [9, 0.8, ["M", "F"], 1, "start"], [10.5, 7.7, ["P = pasio, M = methu", "P = pass, F = fail"], 3, "middle"]] },
        a: [["", 0.42, 0.001]], h: [R`PM neu MP: lluoswch ar hyd y canghennau ac adiwch.`, R`PF or FP: multiply along the branches and add.`], s: [R`$0.7 \times 0.3 + 0.3 \times 0.7 = 0.21 + 0.21 = 0.42$`] },
      { d: 1, m: 1, q: [R`Mae'r tabl dwyffordd yn dangos sut mae $60$ o ddisgyblion yn teithio i'r ysgol. Darganfyddwch y tebygolrwydd bod disgybl a ddewiswyd ar hap yn ferch sy'n teithio ar y bws (3 lle degol).`, R`The two-way table shows how $60$ pupils travel to school. Find the probability that a randomly chosen pupil is a girl who travels by bus (3 decimal places).`],
        tbl: { h: ["", ["Cerdded", "Walk"], ["Bws", "Bus"], ["Cyfanswm", "Total"]], r: [[["Bechgyn", "Boys"], "18", "12", "30"], [["Merched", "Girls"], "14", "16", "30"], [["Cyfanswm", "Total"], "32", "28", "60"]] },
        a: [["", 0.267, 0.0005]], h: [R`Merch **a** bws.`, R`Girl **and** bus.`], s: [R`$\dfrac{16}{60} = 0.267$`] },
      { d: 2, m: 3, q: [R`Mae'r diagram Venn yn dangos tebygolrwyddau. Darganfyddwch $P(A' \cap B')$ a $P(A) \times P(B)$. A yw $A$ a $B$ yn annibynnol?`, R`The Venn diagram shows probabilities. Find $P(A' \cap B')$ and $P(A) \times P(B)$. Are $A$ and $B$ independent?`], g: venn(0.3, 0.2, 0.25, "?"),
        a: [["$P(A' \\cap B')$", 0.25, 0.001], ["$P(A)P(B)$", 0.225, 0.001]], h: [R`Mae'r cyfan yn adio i $1$. $P(A) = 0.5$, $P(B) = 0.45$.`, R`Everything adds to $1$. $P(A) = 0.5$, $P(B) = 0.45$.`],
        s: [R`$P(A' \cap B') = 1 - 0.75 = 0.25$`, R`$P(A)P(B) = 0.5 \times 0.45 = 0.225 \ne 0.2 = P(A \cap B)$`, [R`Felly nid ydynt yn annibynnol.`, R`So they are not independent.`]] },
      { d: 1, m: 1, q: [R`Mae'r grid yn dangos cyfanswm dau ddis teg. Darganfyddwch $P(\text{cyfanswm} = 8)$ (3 lle degol).`, R`The grid shows the total of two fair dice. Find $P(\text{total} = 8)$ (3 decimal places).`],
        tbl: { h: ["+", "1", "2", "3", "4", "5", "6"], r: [1, 2, 3, 4, 5, 6].map((a) => [String(a)].concat([1, 2, 3, 4, 5, 6].map((b) => String(a + b)))) }, a: [["", 0.139, 0.0005]], h: [R`Cyfrwch yr 8au yn y grid.`, R`Count the 8s in the grid.`], s: [R`$5$ allan o $36$: $\dfrac{5}{36} = 0.139$`] }
    ]
  });

  const binBars = (n, p) => [...Array(n + 1)].map((_, r) => [r - 0.35, r + 0.35, bin(n, p, r), 0]);
  P("binomialdist", {
    q: [
      { m: 2, q: [R`Mae $X \sim B(10, 0.3)$. Darganfyddwch $P(X = 2)$ (3 lle degol).`, R`$X \sim B(10, 0.3)$. Find $P(X = 2)$ (3 decimal places).`], a: [["", 0.233, 0.0005]], h: [R`$P(X = r) = \binom{n}{r}p^r(1 - p)^{n - r}$`, R`$P(X = r) = \binom{n}{r}p^r(1 - p)^{n - r}$`], s: [R`$\binom{10}{2}(0.3)^2(0.7)^8 = 45 \times 0.09 \times 0.0576 = 0.233$`] },
      { m: 1, q: [R`Beth yw cymedr $X \sim B(20, 0.25)$?`, R`What is the mean of $X \sim B(20, 0.25)$?`], a: [["", 5, 0.01]], h: [R`Cymedr $= np$.`, R`Mean $= np$.`], s: [R`$20 \times 0.25 = 5$`] }
    ],
    c: [
      ["Amodau'r dosraniad binomaidd", "Conditions for the binomial distribution", R`Nifer sefydlog $n$ o dreialon annibynnol, dau ganlyniad (llwyddo/methu), tebygolrwydd cyson $p$.`, R`A fixed number $n$ of independent trials, two outcomes (success/failure), constant probability $p$.`],
      ["Nodiant", "Notation", R`$X \sim B(n, p)$`, R`$X \sim B(n, p)$`],
      ["Fformiwla", "Formula", R`$P(X = r) = \binom{n}{r}p^r(1 - p)^{n - r}$`, R`$P(X = r) = \binom{n}{r}p^r(1 - p)^{n - r}$`],
      ["Cymedr", "Mean", R`$E(X) = np$`, R`$E(X) = np$`],
      ["Amrywiant", "Variance", R`$\text{Var}(X) = np(1 - p)$`, R`$\text{Var}(X) = np(1 - p)$`],
      [R`$P(X \ge r)$`, R`$P(X \ge r)$`, R`$1 - P(X \le r - 1)$`, R`$1 - P(X \le r - 1)$`],
      [R`$P(X < r)$`, R`$P(X < r)$`, R`$P(X \le r - 1)$ (mae $X$ yn gyfanrif)`, R`$P(X \le r - 1)$ ($X$ is an integer)`],
      [R`$P(a \le X \le b)$`, R`$P(a \le X \le b)$`, R`$P(X \le b) - P(X \le a - 1)$`, R`$P(X \le b) - P(X \le a - 1)$`],
      ["Siâp", "Shape", R`Cymesur pan $p = 0.5$; wedi'i wyro'n bositif pan $p < 0.5$.`, R`Symmetrical when $p = 0.5$; positively skewed when $p < 0.5$.`],
      ["Tablau cronnus", "Cumulative tables", R`Mae'r tablau'n rhoi $P(X \le r)$.`, R`The tables give $P(X \le r)$.`]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r siart bar yn dangos dosraniad $X \sim B(5, 0.5)$. Darganfyddwch $P(X = 2)$ (4 lle degol).`, R`The bar chart shows the distribution of $X \sim B(5, 0.5)$. Find $P(X = 2)$ (4 decimal places).`],
        g: GR({ yleft: 1, x: [-0.7, 5.7], y: [0, 0.4], xt: 1, yt: 0.1, xl: "r", yl: "P(X = r)", bars: binBars(5, 0.5) }), a: [["", 0.3125, 0.00005]], h: [R`$\binom{5}{2}(0.5)^5$`, R`$\binom{5}{2}(0.5)^5$`], s: [R`$10 \times \dfrac{1}{32} = 0.3125$`] },
      { d: 1, m: 1, q: [R`Mae'r siart bar yn dangos $X \sim B(6, 0.2)$. Beth yw gwerth mwyaf tebygol $X$?`, R`The bar chart shows $X \sim B(6, 0.2)$. What is the most likely value of $X$?`],
        g: GR({ yleft: 1, x: [-0.7, 6.7], y: [0, 0.5], xt: 1, yt: 0.1, xl: "r", yl: "P(X = r)", bars: binBars(6, 0.2) }), a: [["", 1, 0.01]], h: [R`Y bar talaf.`, R`The tallest bar.`], s: [R`$P(X = 1) = 6(0.2)(0.8)^5 = 0.393$, y mwyaf / the largest`] },
      { d: 2, m: 1, q: [R`Mae'r tabl yn dangos $P(X \le x)$ ar gyfer $X \sim B(8, 0.4)$. Darganfyddwch $P(X \ge 4)$.`, R`The table shows $P(X \le x)$ for $X \sim B(8, 0.4)$. Find $P(X \ge 4)$.`],
        tbl: { h: [R`$x$`, "0", "1", "2", "3", "4"], r: [[R`$P(X \le x)$`, "0.0168", "0.1064", "0.3154", "0.5941", "0.8263"]] }, a: [["", 0.4059, 0.00005]], h: [R`$P(X \ge 4) = 1 - P(X \le 3)$`, R`$P(X \ge 4) = 1 - P(X \le 3)$`], s: [R`$1 - 0.5941 = 0.4059$`] },
      mc(1, 1, [R`Mae'r siart bar yn dangos $X \sim B(10, p)$. Beth yw gwerth tebygol $p$?`, R`The bar chart shows $X \sim B(10, p)$. What is the likely value of $p$?`],
        [[R`$p = 0.5$`, R`$p = 0.5$`], [R`$p = 0.2$`, R`$p = 0.2$`], [R`$p = 0.8$`, R`$p = 0.8$`], [R`$p = 0.1$`, R`$p = 0.1$`]],
        [[R`Mae'r dosraniad yn gymesur o gwmpas $5 = np$, felly $p = 0.5$.`, R`The distribution is symmetrical about $5 = np$, so $p = 0.5$.`]], [R`Ble mae'r canol?`, R`Where is the centre?`],
        { g: GR({ yleft: 1, x: [-0.7, 10.7], y: [0, 0.3], xt: 1, yt: 0.05, xl: "r", yl: "P(X = r)", bars: binBars(10, 0.5) }) }),
      { d: 2, m: 2, q: [R`Mae'r tabl yn dangos $P(X \le x)$ ar gyfer $X \sim B(10, 0.3)$. Darganfyddwch $P(2 \le X \le 4)$.`, R`The table shows $P(X \le x)$ for $X \sim B(10, 0.3)$. Find $P(2 \le X \le 4)$.`],
        tbl: { h: [R`$x$`, "0", "1", "2", "3", "4"], r: [[R`$P(X \le x)$`, "0.0282", "0.1493", "0.3828", "0.6496", "0.8497"]] }, a: [["", 0.7004, 0.0005]], h: [R`$P(X \le 4) - P(X \le 1)$`, R`$P(X \le 4) - P(X \le 1)$`], s: [R`$0.8497 - 0.1493 = 0.7004$`] }
    ]
  });

  P("poisson", {
    q: [
      { m: 2, q: [R`Mae $X \sim \text{Po}(3)$. Darganfyddwch $P(X = 2)$ (4 lle degol).`, R`$X \sim \text{Po}(3)$. Find $P(X = 2)$ (4 decimal places).`], a: [["", 0.2240, 0.00005]], h: [R`$P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$`, R`$P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$`], s: [R`$\dfrac{e^{-3} \times 9}{2} = 0.2240$`] }
    ],
    c: [
      ["Amodau Poisson", "Poisson conditions", "Digwyddiadau ar hap, yn annibynnol, ar gyfradd gyson, un ar y tro.", "Events occur at random, independently, at a constant rate, one at a time."],
      ["Fformiwla Poisson", "Poisson formula", R`$P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$`, R`$P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$`],
      ["Cymedr ac amrywiant Poisson", "Poisson mean and variance", R`Mae'r ddau'n hafal i $\lambda$.`, R`Both equal $\lambda$.`],
      ["Newid y cyfwng", "Changing the interval", R`Graddio $\lambda$ yn gyfrannol, e.e. $6$ yr awr → $2$ mewn $20$ munud.`, R`Scale $\lambda$ in proportion, e.g. $6$ per hour → $2$ in $20$ minutes.`],
      [R`$P(X \ge 1)$`, R`$P(X \ge 1)$`, R`$1 - P(X = 0) = 1 - e^{-\lambda}$`, R`$1 - P(X = 0) = 1 - e^{-\lambda}$`],
      ["Swm Poissonau annibynnol", "Sum of independent Poissons", R`$X + Y \sim \text{Po}(\lambda + \mu)$`, R`$X + Y \sim \text{Po}(\lambda + \mu)$`],
      ["Brasamcan Poisson i'r binomaidd", "Poisson approximation to the binomial", R`Pan mae $n$ yn fawr a $p$ yn fach: $\text{Po}(np)$.`, R`When $n$ is large and $p$ is small: $\text{Po}(np)$.`],
      ["Dosraniad unffurf arwahanol", "Discrete uniform distribution", R`$n$ gwerth, pob un â thebygolrwydd $\dfrac{1}{n}$.`, R`$n$ values, each with probability $\dfrac{1}{n}$.`],
      ["Cymedr unffurf arwahanol $1, \\ldots, n$", "Mean of discrete uniform $1, \\ldots, n$", R`$\dfrac{n + 1}{2}$`, R`$\dfrac{n + 1}{2}$`],
      ["Gwirio addasrwydd Poisson o ddata", "Checking Poisson suits data", "Mae'r cymedr a'r amrywiant yn agos at ei gilydd.", "The mean and variance are close to each other."]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r siart bar yn dangos $X \sim \text{Po}(2)$. Darganfyddwch $P(X \le 1)$ (3 lle degol).`, R`The bar chart shows $X \sim \text{Po}(2)$. Find $P(X \le 1)$ (3 decimal places).`],
        g: GR({ yleft: 1, x: [-0.7, 8.7], y: [0, 0.32], xt: 1, yt: 0.05, xl: "r", yl: "P(X = r)", bars: [...Array(9)].map((_, r) => [r - 0.35, r + 0.35, poi(2, r), r <= 1 ? 1 : 0]) }), a: [["", 0.406, 0.0005]],
        h: [R`$P(X = 0) + P(X = 1)$`, R`$P(X = 0) + P(X = 1)$`], s: [R`$e^{-2}(1 + 2) = 3e^{-2} = 0.406$`] },
      { d: 2, m: 1, q: [R`Mae'r tabl yn dangos $P(X \le x)$ ar gyfer $X \sim \text{Po}(4)$. Darganfyddwch $P(3 \le X \le 5)$.`, R`The table shows $P(X \le x)$ for $X \sim \text{Po}(4)$. Find $P(3 \le X \le 5)$.`],
        tbl: { h: [R`$x$`, "1", "2", "3", "4", "5"], r: [[R`$P(X \le x)$`, "0.0916", "0.2381", "0.4335", "0.6288", "0.7851"]] }, a: [["", 0.547, 0.0005]], h: [R`$P(X \le 5) - P(X \le 2)$`, R`$P(X \le 5) - P(X \le 2)$`], s: [R`$0.7851 - 0.2381 = 0.5470$`] },
      { d: 1, m: 2, q: [R`Mae'r siart bar yn dangos sgôr dis teg chwe ochr (dosraniad unffurf arwahanol). Darganfyddwch $P(X \ge 5)$ (3 lle degol) a $E(X)$.`, R`The bar chart shows the score on a fair six-sided dice (discrete uniform distribution). Find $P(X \ge 5)$ (3 decimal places) and $E(X)$.`],
        g: GR({ x: [0.3, 6.7], y: [0, 0.25], xt: 1, yt: 0.05, xl: "x", yl: "P(X = x)", bars: [1, 2, 3, 4, 5, 6].map((x) => [x - 0.35, x + 0.35, 1 / 6, x >= 5 ? 1 : 0]) }), a: [["$P(X \\ge 5)$", 0.333, 0.0005], ["$E(X)$", 3.5, 0.01]],
        h: [R`Pob canlyniad $\dfrac{1}{6}$; $E(X) = \dfrac{n + 1}{2}$.`, R`Each outcome $\dfrac{1}{6}$; $E(X) = \dfrac{n + 1}{2}$.`], s: [R`$\dfrac{2}{6} = 0.333$`, R`$E(X) = \dfrac{7}{2} = 3.5$`] },
      { d: 2, m: 2, q: [R`Mae canolfan alwadau'n derbyn galwadau ar gyfradd gymedrig yn y tabl. Darganfyddwch y tebygolrwydd o $2$ alwad yn union mewn $20$ munud (4 lle degol).`, R`A call centre receives calls at the mean rate in the table. Find the probability of exactly $2$ calls in $20$ minutes (4 decimal places).`],
        tbl: { h: [["Cyfnod", "Period"], ["Galwadau cymedrig", "Mean calls"]], r: [[["1 awr", "1 hour"], "6"]] }, a: [["", 0.2707, 0.00005]], h: [R`$\lambda = 6 \times \dfrac{20}{60} = 2$`, R`$\lambda = 6 \times \dfrac{20}{60} = 2$`], s: [R`$\lambda = 2$`, R`$P(X = 2) = \dfrac{e^{-2}2^2}{2} = 0.2707$`] },
      mc(2, 1, [R`Mae'r tabl yn dangos nifer y ceir sy'n pasio pwynt bob munud dros $100$ munud. Pam mae model Poisson yn addas?`, R`The table shows the number of cars passing a point each minute over $100$ minutes. Why is a Poisson model suitable?`],
        [["Mae'r cymedr ($1.50$) a'r amrywiant ($1.41$) bron yn hafal", "The mean ($1.50$) and variance ($1.41$) are almost equal"], ["Mae'r data'n gymesur", "The data are symmetrical"], ["Mae nifer sefydlog o dreialon", "There is a fixed number of trials"], ["Mae'r modd yn $1$", "The mode is $1$"]],
        [[R`Ar gyfer dosraniad Poisson, cymedr = amrywiant. Mae hynny bron yn wir yma, felly mae $\text{Po}(1.5)$ yn fodel rhesymol.`, R`For a Poisson distribution, mean = variance. That is almost true here, so $\text{Po}(1.5)$ is a reasonable model.`]], [R`Beth yw nodwedd arbennig Poisson?`, R`What is special about a Poisson?`],
        { tbl: { h: [["Ceir y funud", "Cars per minute"], "0", "1", "2", "3", "4", "5"], r: [[["Amlder", "Frequency"], "22", "33", "26", "12", "6", "1"], [["Cymedr / amrywiant", "Mean / variance"], "1.50", "1.41", "", "", "", ""]] } })
    ]
  });

  P("hyptest", {
    q: [
      { m: 3, q: [R`Mae darn arian yn cael ei daflu $12$ gwaith ac yn rhoi $10$ pen. Profwch $H_0: p = 0.5$ yn erbyn $H_1: p > 0.5$. Cyfrifwch $P(X \ge 10)$ (4 lle degol) ar gyfer $X \sim B(12, 0.5)$.`, R`A coin is tossed $12$ times and gives $10$ heads. Test $H_0: p = 0.5$ against $H_1: p > 0.5$. Calculate $P(X \ge 10)$ (4 decimal places) for $X \sim B(12, 0.5)$.`], a: [["", 0.0193, 0.00005]],
        h: [R`$P(X = 10) + P(X = 11) + P(X = 12)$`, R`$P(X = 10) + P(X = 11) + P(X = 12)$`], s: [R`$\dfrac{66 + 12 + 1}{4096} = \dfrac{79}{4096} = 0.0193$`, [R`$0.0193 < 0.05$: gwrthod $H_0$ ar lefel $5\%$; mae tystiolaeth bod y darn arian yn tueddu at ben.`, R`$0.0193 < 0.05$: reject $H_0$ at the $5\%$ level; there is evidence the coin is biased towards heads.`]] }
    ],
    c: [
      ["Rhagdybiaeth nwl $H_0$", "Null hypothesis $H_0$", R`Y gosodiad sy'n cael ei dybio'n wir, e.e. $H_0: p = 0.5$.`, R`The statement assumed true, e.g. $H_0: p = 0.5$.`],
      ["Rhagdybiaeth arall $H_1$", "Alternative hypothesis $H_1$", R`Yr hyn rydym yn chwilio am dystiolaeth ar ei gyfer, e.e. $H_1: p > 0.5$.`, R`What we look for evidence of, e.g. $H_1: p > 0.5$.`],
      ["Prawf un gynffon a dwy gynffon", "One-tailed and two-tailed test", R`Un gynffon: $p >$ neu $p <$. Dwy gynffon: $p \ne$, ac mae'r lefel arwyddocâd yn cael ei rhannu rhwng y ddwy gynffon.`, R`One-tailed: $p >$ or $p <$. Two-tailed: $p \ne$, and the significance level is split between the two tails.`],
      ["Lefel arwyddocâd", "Significance level", R`Y tebygolrwydd sy'n penderfynu pryd i wrthod $H_0$ (e.e. $5\%$).`, R`The probability that decides when to reject $H_0$ (e.g. $5\%$).`],
      ["Rhanbarth critigol", "Critical region", R`Y gwerthoedd sy'n arwain at wrthod $H_0$.`, R`The values that lead to rejecting $H_0$.`],
      ["Gwerth critigol", "Critical value", "Y gwerth cyntaf yn y rhanbarth critigol.", "The first value in the critical region."],
      ["Gwerth-$p$", "$p$-value", R`Y tebygolrwydd o gael canlyniad mor eithafol neu'n fwy eithafol, gan dybio bod $H_0$ yn wir.`, R`The probability of a result as extreme or more extreme, assuming $H_0$ is true.`],
      ["Penderfyniad", "Decision", R`Gwrthod $H_0$ os yw'r gwerth-$p$ yn llai na'r lefel arwyddocâd.`, R`Reject $H_0$ if the $p$-value is less than the significance level.`],
      ["Lefel arwyddocâd wirioneddol", "Actual significance level", R`Y tebygolrwydd o fod yn y rhanbarth critigol pan fo $H_0$ yn wir.`, R`The probability of being in the critical region when $H_0$ is true.`],
      ["Casgliad mewn cyd-destun", "Conclusion in context", "Ysgrifennu'r casgliad yn nhermau'r sefyllfa, nid dim ond 'gwrthod $H_0$'.", "Write the conclusion in terms of the situation, not just 'reject $H_0$'."]
    ],
    d: [
      { d: 2, m: 2, q: [R`Mae'r siart bar yn dangos $X \sim B(10, 0.5)$ gyda'r rhanbarth critigol $X \ge 9$ wedi'i liwio. Cyfrifwch y lefel arwyddocâd wirioneddol (4 lle degol).`, R`The bar chart shows $X \sim B(10, 0.5)$ with the critical region $X \ge 9$ shaded. Calculate the actual significance level (4 decimal places).`],
        g: GR({ yleft: 1, x: [-0.7, 10.7], y: [0, 0.3], xt: 1, yt: 0.05, xl: "r", yl: "P(X = r)", bars: [...Array(11)].map((_, r) => [r - 0.35, r + 0.35, bin(10, 0.5, r), r >= 9 ? 1 : 0]) }), a: [["", 0.0107, 0.00005]],
        h: [R`$P(X = 9) + P(X = 10)$`, R`$P(X = 9) + P(X = 10)$`], s: [R`$\dfrac{10 + 1}{1024} = 0.0107$`] },
      { d: 2, m: 2, q: [R`Prawf $H_0: p = 0.3$ yn erbyn $H_1: p < 0.3$ gyda $n = 20$ ar lefel $5\%$. Defnyddiwch y tabl $P(X \le x)$ i ddarganfod y gwerth critigol.`, R`Test $H_0: p = 0.3$ against $H_1: p < 0.3$ with $n = 20$ at the $5\%$ level. Use the $P(X \le x)$ table to find the critical value.`],
        tbl: { h: [R`$x$`, "0", "1", "2", "3"], r: [[R`$P(X \le x)$`, "0.0008", "0.0076", "0.0355", "0.1071"]] }, a: [["", 2, 0.01]], h: [R`Y gwerth mwyaf gyda $P(X \le x) \le 0.05$.`, R`The largest value with $P(X \le x) \le 0.05$.`], s: [R`$P(X \le 2) = 0.0355 < 0.05$, $P(X \le 3) = 0.1071 > 0.05$`, [R`Rhanbarth critigol $X \le 2$; gwerth critigol $2$.`, R`Critical region $X \le 2$; critical value $2$.`]] },
      mc(2, 2, [R`Ar gyfer $X \sim B(15, 0.4)$, mae'r tabl yn rhoi $P(X \le 2) = 0.0271$. Mewn prawf o $H_1: p < 0.4$ ar lefel $5\%$, mae'r canlyniad yn $X = 2$. Beth yw'r casgliad?`, R`For $X \sim B(15, 0.4)$, the table gives $P(X \le 2) = 0.0271$. In a test of $H_1: p < 0.4$ at the $5\%$ level, the result is $X = 2$. What is the conclusion?`],
        [["Gwrthod $H_0$: mae tystiolaeth bod $p < 0.4$", "Reject $H_0$: there is evidence that $p < 0.4$"], ["Peidio â gwrthod $H_0$", "Do not reject $H_0$"], ["Mae $H_0$ wedi'i phrofi'n anwir", "$H_0$ has been proved false"], ["Mae angen prawf dwy gynffon", "A two-tailed test is needed"]],
        [[R`$0.0271 < 0.05$, felly mae'r canlyniad yn arwyddocaol: gwrthod $H_0$. Nid yw hyn yn **profi** dim byd; tystiolaeth ydyw.`, R`$0.0271 < 0.05$, so the result is significant: reject $H_0$. It doesn't **prove** anything; it is evidence.`]], [R`Cymharwch y gwerth-$p$ â $0.05$.`, R`Compare the $p$-value with $0.05$.`],
        { tbl: { h: [R`$x$`, "0", "1", "2", "3"], r: [[R`$P(X \le x)$`, "0.0005", "0.0052", "0.0271", "0.0905"]] } }),
      mc(3, 2, [R`Prawf dwy gynffon o $H_0: p = 0.5$ gyda $n = 10$ ar lefel $10\%$ ($5\%$ ym mhob cynffon). Gan ddefnyddio'r tabl, beth yw'r rhanbarth critigol?`, R`A two-tailed test of $H_0: p = 0.5$ with $n = 10$ at the $10\%$ level ($5\%$ in each tail). Using the table, what is the critical region?`],
        [[R`$X \le 1$ neu $X \ge 9$`, R`$X \le 1$ or $X \ge 9$`], [R`$X \le 2$ neu $X \ge 8$`, R`$X \le 2$ or $X \ge 8$`], [R`$X \le 0$ neu $X \ge 10$`, R`$X \le 0$ or $X \ge 10$`], [R`$X \le 1$ yn unig`, R`$X \le 1$ only`]],
        [[R`$P(X \le 1) = 0.0107 \le 0.05$ ond $P(X \le 2) = 0.0547 > 0.05$. Mae'r dosraniad yn gymesur, felly'r gynffon uchaf yw $X \ge 9$.`, R`$P(X \le 1) = 0.0107 \le 0.05$ but $P(X \le 2) = 0.0547 > 0.05$. The distribution is symmetrical, so the upper tail is $X \ge 9$.`]], [R`Pob cynffon $\le 5\%$.`, R`Each tail $\le 5\%$.`],
        { tbl: { h: [R`$x$`, "0", "1", "2", "3"], r: [[R`$P(X \le x)$`, "0.0010", "0.0107", "0.0547", "0.1719"]] } }),
      mc(1, 1, [R`Mae'r tabl yn dangos canlyniadau taflu darn arian $20$ gwaith. Mae Sian yn credu bod y darn arian yn rhoi gormod o bennau. Pa ragdybiaethau ddylai hi eu defnyddio?`, R`The table shows the results of tossing a coin $20$ times. Sian believes the coin gives too many heads. Which hypotheses should she use?`],
        [[R`$H_0: p = 0.5$, $H_1: p > 0.5$`, R`$H_0: p = 0.5$, $H_1: p > 0.5$`], [R`$H_0: p > 0.5$, $H_1: p = 0.5$`, R`$H_0: p > 0.5$, $H_1: p = 0.5$`], [R`$H_0: p = 0.5$, $H_1: p \ne 0.5$`, R`$H_0: p = 0.5$, $H_1: p \ne 0.5$`], [R`$H_0: p = 0.75$, $H_1: p > 0.75$`, R`$H_0: p = 0.75$, $H_1: p > 0.75$`]],
        [[R`Mae $H_0$ bob amser yn dweud bod y paramedr yn hafal i werth. Mae hi'n disgwyl gormod o bennau, felly un gynffon: $p > 0.5$.`, R`$H_0$ always says the parameter equals a value. She expects too many heads, so one tail: $p > 0.5$.`]], [R`$p$ = tebygolrwydd pen.`, R`$p$ = probability of a head.`],
        { tbl: { h: [["Canlyniad", "Outcome"], ["Pen", "Head"], ["Cynffon", "Tail"]], r: [[["Nifer", "Count"], "15", "5"]] } })
    ]
  });

  P("units", {
    q: [
      { m: 1, q: [R`Trowch $72$ km h$^{-1}$ yn m s$^{-1}$.`, R`Convert $72$ km h$^{-1}$ to m s$^{-1}$.`], a: [["m s$^{-1}$", 20, 0.01]], h: [R`Rhannwch â $3.6$.`, R`Divide by $3.6$.`], s: [R`$\dfrac{72\,000}{3600} = 20$ m s$^{-1}$`] },
      { m: 1, q: [R`Trowch ddwysedd o $2.7$ g cm$^{-3}$ yn kg m$^{-3}$.`, R`Convert a density of $2.7$ g cm$^{-3}$ to kg m$^{-3}$.`], a: [["kg m$^{-3}$", 2700, 0.5]], h: [R`$1$ g cm$^{-3} = 1000$ kg m$^{-3}$.`, R`$1$ g cm$^{-3} = 1000$ kg m$^{-3}$.`], s: [R`$2.7 \times 1000 = 2700$ kg m$^{-3}$`] },
      { m: 1, q: [R`Beth yw'r newton mewn unedau sylfaenol SI?`, R`What is the newton in SI base units?`], o: [[R`kg m s$^{-2}$`, R`kg m s$^{-2}$`], [R`kg m s$^{-1}$`, R`kg m s$^{-1}$`], [R`kg m$^2$ s$^{-2}$`, R`kg m$^2$ s$^{-2}$`], [R`kg s$^{-2}$`, R`kg s$^{-2}$`]], k: 0, h: [R`$F = ma$`, R`$F = ma$`], s: [[R`$F = ma$: kg × m s$^{-2}$.`], [R`$F = ma$: kg × m s$^{-2}$.`]] }
    ],
    c: [
      ["Unedau sylfaenol SI mewn mecaneg", "SI base units in mechanics", "kg (màs), m (hyd), s (amser).", "kg (mass), m (length), s (time)."],
      ["Y newton", "The newton", R`$1$ N $= 1$ kg m s$^{-2}$: y grym sy'n rhoi cyflymiad o $1$ m s$^{-2}$ i $1$ kg.`, R`$1$ N $= 1$ kg m s$^{-2}$: the force that gives $1$ kg an acceleration of $1$ m s$^{-2}$.`],
      ["Pwysau", "Weight", R`$W = mg$, gyda $g = 9.8$ m s$^{-2}$.`, R`$W = mg$, with $g = 9.8$ m s$^{-2}$.`],
      ["Màs a phwysau", "Mass and weight", "Màs: maint o fater (kg). Pwysau: grym disgyrchiant arno (N).", "Mass: amount of matter (kg). Weight: the gravitational force on it (N)."],
      ["km h⁻¹ i m s⁻¹", "km h⁻¹ to m s⁻¹", R`Rhannu â $3.6$.`, R`Divide by $3.6$.`],
      ["Model gronyn", "Particle model", "Mae maint y gwrthrych yn cael ei anwybyddu; mae'r holl fàs mewn un pwynt (dim cylchdroi, dim gwrthiant aer).", "The object's size is ignored; all the mass is at one point (no rotation, no air resistance)."],
      ["Llinyn ysgafn", "Light string", "Màs dibwys, felly mae'r tyniant yr un fath ar hyd y llinyn.", "Negligible mass, so the tension is the same all along the string."],
      ["Llinyn anestynadwy", "Inextensible string", "Nid yw'n ymestyn, felly mae gan y gronynnau sydd wedi'u cysylltu yr un cyflymiad.", "It doesn't stretch, so the connected particles have the same acceleration."],
      ["Arwyneb llyfn", "Smooth surface", "Dim ffrithiant.", "No friction."],
      ["Gwialen anhyblyg", "Rigid rod", "Nid yw'n plygu; gall fod tyniant neu wthiad ynddi.", "It doesn't bend; there can be tension or thrust in it."]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r tabl yn dangos buanedd tri cherbyd. Trowch fuanedd y lori yn m s$^{-1}$.`, R`The table shows the speeds of three vehicles. Convert the lorry's speed to m s$^{-1}$.`], tbl: { h: [["Cerbyd", "Vehicle"], ["Buanedd / km h⁻¹", "Speed / km h⁻¹"]], r: [[["Beic", "Bike"], "18"], [["Car", "Car"], "108"], [["Lori", "Lorry"], "90"]] },
        a: [["m s$^{-1}$", 25, 0.01]], h: [R`÷ $3.6$`, R`÷ $3.6$`], s: [R`$\dfrac{90}{3.6} = 25$ m s$^{-1}$`] },
      { d: 1, m: 1, q: [R`Mae'r diagram yn dangos petryal $2.5$ m wrth $1$ m. Beth yw ei arwynebedd mewn cm$^2$?`, R`The diagram shows a $2.5$ m by $1$ m rectangle. What is its area in cm$^2$?`],
        g: { x: [-0.5, 3.5], y: [-0.5, 1.6], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0], [2.5, 0], [2.5, 1], [0, 1]], 0, 0.2]], txt: [[1.25, -0.3, "2.5 m", 9], [2.6, 0.5, "1 m", 9, "start"]] },
        a: [["cm²", 25000, 1]], h: [R`$1$ m$^2 = 10\,000$ cm$^2$.`, R`$1$ m$^2 = 10\,000$ cm$^2$.`], s: [R`$2.5$ m$^2 \times 10\,000 = 25\,000$ cm$^2$`] },
      { d: 1, m: 1, q: [R`Mae'r diagram yn dangos blwch $5$ kg yn gorffwys ar fwrdd. Cyfrifwch ei bwysau a'r adwaith normal.`, R`The diagram shows a $5$ kg box resting on a table. Calculate its weight and the normal reaction.`],
        g: { x: [-3, 3], y: [-2.6, 2.6], equal: 1, axes: 0, fixed: 1, polys: [box(-0.8, 0, 1.6, 1.2)], lines: [[-3, 0, 3, 0, 9], arrow(0, 1.2, 0, 2.4, 2), arrow(0, 0.6, 0, -1.8, 1)], txt: [[0.25, 2.2, "R", 2, "start"], [0.25, -1.6, "W", 1, "start"], [0, 0.6, "5 kg", 9]] },
        a: [["$W$ / N", 49, 0.05], ["$R$ / N", 49, 0.05]], h: [R`$W = mg$; mewn ecwilibriwm, $R = W$.`, R`$W = mg$; in equilibrium, $R = W$.`], s: [R`$W = 5 \times 9.8 = 49$ N`, R`$R = 49$ N`] },
      mc(1, 1, [R`Mae dau ronyn wedi'u cysylltu gan linyn ysgafn dros bwli llyfn, fel yn y diagram. Pam mae'r tyniant yr un fath ar ddwy ochr y pwli?`, R`Two particles are joined by a light string over a smooth pulley, as in the diagram. Why is the tension the same on both sides of the pulley?`],
        [["Mae'r llinyn yn ysgafn a'r pwli'n llyfn", "The string is light and the pulley is smooth"], ["Mae'r llinyn yn anestynadwy", "The string is inextensible"], ["Mae gan y gronynnau'r un màs", "The particles have the same mass"], ["Mae'r system mewn ecwilibriwm", "The system is in equilibrium"]],
        [[R`Llinyn ysgafn: dim màs, felly dim angen grym cydeffaith arno. Pwli llyfn: dim ffrithiant. Felly mae'r tyniant yr un fath. (Anestynadwy sy'n rhoi'r un cyflymiad.)`, R`Light string: no mass, so it needs no resultant force. Smooth pulley: no friction. So the tension is the same. (Inextensible is what gives the same acceleration.)`]], [R`Pa dybiaethau sy'n ymwneud â thyniant?`, R`Which assumptions are about tension?`],
        { g: { x: [-3, 3], y: [-3.2, 1.6], equal: 1, axes: 0, fixed: 1, par: [{ p: (t) => [0.6 * Math.cos(t), 0.6 * Math.sin(t)], t: [0, 2 * Math.PI], c: 3 }], lines: [[-0.6, 0, -0.6, -1.8, 9], [0.6, 0, 0.6, -1.2, 9], [0, 0, 0, 1.4, 9]], polys: [box(-1.0, -2.6, 0.8, 0.8, 0), box(0.2, -2.0, 0.8, 0.8, 1)], txt: [[-1.4, -2.2, "A", 0, "end"], [1.4, -1.6, "B", 1, "start"], [-0.85, -0.9, "T", 9, "end"], [0.85, -0.6, "T", 9, "start"]] } }),
      mc(2, 1, [R`Mae'r tabl yn dangos unedau rhai meintiau. Pa uned sy'n hafal i'r joule ($1$ J $= 1$ N m)?`, R`The table shows the units of some quantities. Which unit equals the joule ($1$ J $= 1$ N m)?`],
        [[R`kg m$^2$ s$^{-2}$`, R`kg m$^2$ s$^{-2}$`], [R`kg m s$^{-2}$`, R`kg m s$^{-2}$`], [R`kg m s$^{-1}$`, R`kg m s$^{-1}$`], [R`kg m$^2$ s$^{-1}$`, R`kg m$^2$ s$^{-1}$`]],
        [[R`N m $= ($kg m s$^{-2}) \times$ m $=$ kg m$^2$ s$^{-2}$.`, R`N m $= ($kg m s$^{-2}) \times$ m $=$ kg m$^2$ s$^{-2}$.`]], [R`Lluoswch unedau'r newton â m.`, R`Multiply the newton's units by m.`],
        { tbl: { h: [["Maint", "Quantity"], ["Uned", "Unit"]], r: [[["Grym", "Force"], R`N = kg m s$^{-2}$`], [["Momentwm", "Momentum"], R`kg m s$^{-1}$`], [["Gwaith", "Work"], "J = N m"]] } })
    ]
  });

  P("motiongraphs", {
    q: [
      { m: 2, q: [R`Mae gwrthrych yn cyflymu'n unffurf o ddisymudedd i $12$ m s$^{-1}$ mewn $6$ s. Beth yw ei gyflymiad?`, R`An object accelerates uniformly from rest to $12$ m s$^{-1}$ in $6$ s. What is its acceleration?`], a: [["m s$^{-2}$", 2, 0.01]], h: [R`Graddiant y graff $v$–$t$.`, R`Gradient of the $v$–$t$ graph.`], s: [R`$a = \dfrac{12}{6} = 2$ m s$^{-2}$`] },
      { m: 2, q: [R`Mae graff $v$–$t$ yn driongl gyda sail $10$ s ac uchder $8$ m s$^{-1}$. Pa mor bell mae'r gwrthrych yn teithio?`, R`A $v$–$t$ graph is a triangle with base $10$ s and height $8$ m s$^{-1}$. How far does the object travel?`], a: [["m", 40, 0.01]], h: [R`Arwynebedd o dan y graff.`, R`Area under the graph.`], s: [R`$\tfrac{1}{2} \times 10 \times 8 = 40$ m`] },
      { m: 1, q: [R`Mae rhan o graff dadleoliad–amser yn llorweddol. Beth mae'r gwrthrych yn ei wneud?`, R`Part of a displacement–time graph is horizontal. What is the object doing?`], o: [["Disymud", "At rest"], ["Symud ar gyflymder cyson", "Moving at constant velocity"], ["Cyflymu", "Accelerating"], ["Arafu", "Decelerating"]], k: 0, h: [R`Graddiant = cyflymder.`, R`Gradient = velocity.`], s: [[R`Graddiant sero: cyflymder sero, felly disymud.`], [R`Zero gradient: zero velocity, so at rest.`]] }
    ],
    c: [
      ["Graddiant graff dadleoliad–amser", "Gradient of a displacement–time graph", "Cyflymder.", "Velocity."],
      ["Graddiant graff cyflymder–amser", "Gradient of a velocity–time graph", "Cyflymiad.", "Acceleration."],
      ["Arwynebedd o dan graff cyflymder–amser", "Area under a velocity–time graph", "Dadleoliad.", "Displacement."],
      ["Llinell lorweddol ar graff $s$–$t$", "Horizontal line on an $s$–$t$ graph", "Disymud.", "At rest."],
      ["Llinell lorweddol ar graff $v$–$t$", "Horizontal line on a $v$–$t$ graph", "Cyflymder cyson (cyflymiad sero).", "Constant velocity (zero acceleration)."],
      ["Arwynebedd o dan yr echelin $t$", "Area below the $t$-axis", "Dadleoliad negatif: symud yn ôl.", "Negative displacement: moving backwards."],
      ["Pellter a dadleoliad o graff $v$–$t$", "Distance and displacement from a $v$–$t$ graph", "Pellter: adio pob arwynebedd fel rhifau positif. Dadleoliad: arwynebedd uwchben llai arwynebedd islaw.", "Distance: add every area as positive. Displacement: area above minus area below."],
      ["Buanedd cyfartalog", "Average speed", R`$\dfrac{\text{cyfanswm y pellter}}{\text{cyfanswm yr amser}}$`, R`$\dfrac{\text{total distance}}{\text{total time}}$`],
      ["Croesi'r echelin $t$ ar graff $v$–$t$", "Crossing the $t$-axis on a $v$–$t$ graph", "Mae'r gwrthrych yn newid cyfeiriad.", "The object changes direction."],
      ["Llinell syth ar oleddf ar graff $v$–$t$", "Sloping straight line on a $v$–$t$ graph", "Cyflymiad cyson.", "Constant acceleration."]
    ],
    d: [
      { d: 1, m: 3, q: [R`Mae'r graff $v$–$t$ yn dangos taith. Darganfyddwch gyfanswm y pellter a'r buanedd cyfartalog.`, R`The $v$–$t$ graph shows a journey. Find the total distance and the average speed.`],
        g: GR({ x: [0, 22], y: [0, 13], xt: 2, yt: 2, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: pw([[0, 0], [5, 10], [15, 10], [20, 0]]), to: 20 }], polys: [[[[0, 0], [5, 10], [15, 10], [20, 0]], 0, 0.15]] }),
        a: [["m", 150, 0.1], ["m s$^{-1}$", 7.5, 0.01]], h: [R`Arwynebedd trapesiwm.`, R`Area of the trapezium.`], s: [R`$\tfrac{1}{2}(10 + 20) \times 10 = 150$ m`, R`$\dfrac{150}{20} = 7.5$ m s$^{-1}$`] },
      { d: 1, m: 1, q: [R`Mae'r graff dadleoliad–amser yn dangos beiciwr. Beth yw ei gyflymder rhwng $t = 2$ a $t = 8$ s?`, R`The displacement–time graph shows a cyclist. What is their velocity between $t = 2$ and $t = 8$ s?`],
        g: GR({ x: [0, 13], y: [0, 50], xt: 2, yt: 10, xl: "t / s", yl: "s / m", fns: [{ f: pw([[0, 0], [2, 10], [8, 40], [12, 40]]), to: 12 }], pts: [[2, 10, "(2, 10)", 1], [8, 40, "(8, 40)", 1]] }),
        a: [["m s$^{-1}$", 5, 0.01]], h: [R`Graddiant.`, R`Gradient.`], s: [R`$\dfrac{40 - 10}{8 - 2} = 5$ m s$^{-1}$`] },
      { d: 2, m: 3, q: [R`Mae'r graff $v$–$t$ yn croesi'r echelin $t$. Darganfyddwch y dadleoliad a'r pellter a deithiwyd yn y $5$ s.`, R`The $v$–$t$ graph crosses the $t$-axis. Find the displacement and the distance travelled in the $5$ s.`],
        g: GR({ x: [0, 5.5], y: [-5, 7], xt: 1, yt: 2, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: (t) => 6 - 2 * t, to: 5 }], polys: [[[[0, 0], [0, 6], [3, 0]], 0, 0.15], [[[3, 0], [5, -4], [5, 0]], 1, 0.15]], pts: [[3, 0, "3", 9]] }),
        a: [["Dadleoliad / displacement (m)", 5, 0.01], ["Pellter / distance (m)", 13, 0.01]], h: [R`Arwynebedd uwchben: $\tfrac{1}{2}(3)(6)$; islaw: $\tfrac{1}{2}(2)(4)$.`, R`Area above: $\tfrac{1}{2}(3)(6)$; below: $\tfrac{1}{2}(2)(4)$.`],
        s: [R`Uwchben / above $= 9$, islaw / below $= 4$`, R`Dadleoliad / displacement $= 9 - 4 = 5$ m`, R`Pellter / distance $= 9 + 4 = 13$ m`] },
      { d: 1, m: 1, q: [R`Mae'r graff $v$–$t$ yn dangos car yn brecio. Beth yw'r cyflymiad?`, R`The $v$–$t$ graph shows a car braking. What is the acceleration?`],
        g: GR({ x: [0, 11], y: [0, 24], xt: 1, yt: 4, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: pw([[0, 20], [6, 20], [10, 0]]), to: 10 }] }), a: [["m s$^{-2}$", -5, 0.01]], h: [R`Graddiant y rhan sy'n disgyn.`, R`Gradient of the falling part.`], s: [R`$\dfrac{0 - 20}{10 - 6} = -5$ m s$^{-2}$`] },
      { d: 2, m: 1, q: [R`Mae car A yn cychwyn o ddisymudedd gyda $v = 2t$ ac mae car B yn symud ar $12$ m s$^{-1}$ cyson, fel yn y graff. Pryd mae ganddynt yr un cyflymder?`, R`Car A starts from rest with $v = 2t$ and car B moves at a constant $12$ m s$^{-1}$, as in the graph. When do they have the same velocity?`],
        g: GR({ x: [0, 10.5], y: [0, 22], xt: 1, yt: 4, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: (t) => 2 * t, to: 10, c: 0 }, { f: () => 12, to: 10, c: 1 }], pts: [[6, 12, "", 9]], txt: [[9.5, 18, "A", 0], [9.5, 13.3, "B", 1]] }), a: [["$t$ / s", 6, 0.01]], h: [R`$2t = 12$`, R`$2t = 12$`], s: [R`$t = 6$ s`] }
    ]
  });

  P("suvat", {
    q: [
      { m: 2, q: [R`Mae gronyn yn dechrau ar $4$ m s$^{-1}$ ac yn cyflymu ar $3$ m s$^{-2}$ am $5$ s. Darganfyddwch ei gyflymder terfynol a'r dadleoliad.`, R`A particle starts at $4$ m s$^{-1}$ and accelerates at $3$ m s$^{-2}$ for $5$ s. Find its final velocity and the displacement.`], a: [["$v$ / m s$^{-1}$", 19, 0.01], ["$s$ / m", 57.5, 0.01]],
        h: [R`$v = u + at$; $s = ut + \tfrac{1}{2}at^2$.`, R`$v = u + at$; $s = ut + \tfrac{1}{2}at^2$.`], s: [R`$v = 4 + 15 = 19$ m s$^{-1}$`, R`$s = 20 + 37.5 = 57.5$ m`] },
      { m: 3, q: [R`Mae carreg yn cael ei gollwng o $45$ m. Darganfyddwch yr amser i gyrraedd y llawr a'r buanedd bryd hynny ($g = 9.8$ m s$^{-2}$, 2 le degol).`, R`A stone is dropped from $45$ m. Find the time to reach the ground and the speed then ($g = 9.8$ m s$^{-2}$, 2 decimal places).`], a: [["$t$ / s", 3.03, 0.005], ["$v$ / m s$^{-1}$", 29.70, 0.01]],
        h: [R`$s = \tfrac{1}{2}gt^2$; $v^2 = 2gs$.`, R`$s = \tfrac{1}{2}gt^2$; $v^2 = 2gs$.`], s: [R`$t = \sqrt{\dfrac{90}{9.8}} = 3.03$ s`, R`$v = \sqrt{2 \times 9.8 \times 45} = 29.70$ m s$^{-1}$`] }
    ],
    c: [
      ["Hafaliadau suvat", "suvat equations", R`$v = u + at$; $s = ut + \tfrac{1}{2}at^2$; $s = vt - \tfrac{1}{2}at^2$; $v^2 = u^2 + 2as$; $s = \tfrac{1}{2}(u + v)t$`, R`$v = u + at$; $s = ut + \tfrac{1}{2}at^2$; $s = vt - \tfrac{1}{2}at^2$; $v^2 = u^2 + 2as$; $s = \tfrac{1}{2}(u + v)t$`],
      ["Pryd i ddefnyddio suvat", "When to use suvat", "Dim ond gyda chyflymiad cyson.", "Only with constant acceleration."],
      ["Cwymp rhydd", "Free fall", R`Cyflymiad $g = 9.8$ m s$^{-2}$ i lawr (gan anwybyddu gwrthiant aer).`, R`Acceleration $g = 9.8$ m s$^{-2}$ downwards (ignoring air resistance).`],
      ["Dewis cyfeiriad positif", "Choosing a positive direction", R`Dewis un cyfeiriad yn bositif; mae meintiau i'r cyfeiriad arall yn negatif (e.e. $a = -9.8$ os yw i fyny'n bositif).`, R`Choose one direction as positive; quantities the other way are negative (e.g. $a = -9.8$ if up is positive).`],
      ["Uchder mwyaf", "Greatest height", R`Ar y pwynt uchaf, $v = 0$.`, R`At the highest point, $v = 0$.`],
      ["Arafiad", "Deceleration", "Cyflymiad negatif (i'r cyfeiriad dirgroes i'r cyflymder).", "Negative acceleration (opposite to the velocity)."],
      ["Disymud", "Starting from rest", R`$u = 0$.`, R`$u = 0$.`],
      ["Rhestru suvat", "Listing suvat", "Ysgrifennu'r pum maint, ticio'r tri hysbys, a dewis yr hafaliad sy'n hepgor yr un nad oes ei angen.", "Write the five quantities, tick the three known, and choose the equation that leaves out the one not needed."],
      ["Amser hedfan (taflu i fyny a dal)", "Time of flight (thrown up and caught)", R`Rhoi $s = 0$: $t = \dfrac{2u}{g}$.`, R`Put $s = 0$: $t = \dfrac{2u}{g}$.`],
      ["Graff $v$–$t$ cwymp rhydd", "$v$–$t$ graph of free fall", R`Llinell syth â graddiant $-9.8$ (i fyny'n bositif).`, R`A straight line with gradient $-9.8$ (up positive).`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae pêl yn cael ei thaflu'n fertigol i fyny ar $14.7$ m s$^{-1}$. Darganfyddwch yr uchder mwyaf (1 lle degol) a'r amser i'w gyrraedd.`, R`A ball is thrown vertically upwards at $14.7$ m s$^{-1}$. Find the greatest height (1 decimal place) and the time to reach it.`],
        g: { x: [-3, 3], y: [-0.5, 12.5], axes: 0, fixed: 1, lines: [[-3, 0, 3, 0, 9], arrow(0, 0.6, 0, 3, 1), [-1, 11.0, 1, 11.0, 3, "dash"], [1.6, 0, 1.6, 11, 3, "dash"]], pts: [[0, 0.4, "", 0], [0, 11.0, "", 0]], txt: [[0.3, 2, "14.7 m s⁻¹", 1, "start"], [1.8, 5.5, "h ?", 3, "start"], [-0.3, 11.5, "v = 0", 3, "end"]] },
        a: [["$h$ / m", 11.0, 0.05], ["$t$ / s", 1.5, 0.01]], h: [R`Ar y brig $v = 0$.`, R`At the top $v = 0$.`], s: [R`$0 = 14.7^2 - 2(9.8)h \Rightarrow h = 11.0$ m`, R`$0 = 14.7 - 9.8t \Rightarrow t = 1.5$ s`] },
      { d: 1, m: 2, q: [R`Mae car yn brecio o $20$ m s$^{-1}$ i ddisymudedd dros $50$ m, fel yn y diagram. Darganfyddwch yr arafiad.`, R`A car brakes from $20$ m s$^{-1}$ to rest over $50$ m, as in the diagram. Find the deceleration.`],
        g: { x: [0, 12], y: [-1, 3], equal: 1, axes: 0, fixed: 1, polys: [box(0.5, 0, 1.6, 0.8, 0), box(9.5, 0, 1.6, 0.8, 3)], lines: [[0, 0, 12, 0, 9], arrow(2.3, 0.4, 4, 0.4, 1), arrow(1.3, -0.5, 10.3, -0.5, 3), arrow(10.3, -0.5, 1.3, -0.5, 3)], txt: [[3.1, 0.9, "20 m s⁻¹", 1], [5.8, -0.85, "50 m", 3], [10.3, 1.2, "v = 0", 3]] },
        a: [["Arafiad / deceleration (m s$^{-2}$)", 4, 0.01]], h: [R`$v^2 = u^2 + 2as$`, R`$v^2 = u^2 + 2as$`], s: [R`$0 = 400 + 2a(50) \Rightarrow a = -4$`, [R`Arafiad $4$ m s$^{-2}$`, R`Deceleration $4$ m s$^{-2}$`]] },
      { d: 2, m: 2, q: [R`Mae trên yn cyflymu'n unffurf. Mae'n pasio dau bostyn $100$ m ar wahân ar $10$ m s$^{-1}$ a $30$ m s$^{-1}$. Darganfyddwch y cyflymiad a'r amser rhwng y pyst.`, R`A train accelerates uniformly. It passes two posts $100$ m apart at $10$ m s$^{-1}$ and $30$ m s$^{-1}$. Find the acceleration and the time between the posts.`],
        g: { x: [0, 12], y: [-1.2, 2.5], equal: 1, axes: 0, fixed: 1, lines: [[0, 0, 12, 0, 9], [1.5, 0, 1.5, 1.6, 9, "thick"], [10.5, 0, 10.5, 1.6, 9, "thick"], arrow(1.5, -0.6, 10.5, -0.6, 3), arrow(10.5, -0.6, 1.5, -0.6, 3)], txt: [[1.5, 2.0, "10 m s⁻¹", 0], [10.5, 2.0, "30 m s⁻¹", 1], [6, -0.95, "100 m", 3]] },
        a: [["$a$ / m s$^{-2}$", 4, 0.01], ["$t$ / s", 5, 0.01]], h: [R`$v^2 = u^2 + 2as$, yna $v = u + at$.`, R`$v^2 = u^2 + 2as$, then $v = u + at$.`], s: [R`$900 = 100 + 200a \Rightarrow a = 4$ m s$^{-2}$`, R`$30 = 10 + 4t \Rightarrow t = 5$ s`] },
      { d: 2, m: 3, q: [R`Mae carreg yn cael ei thaflu'n fertigol i lawr ar $5$ m s$^{-1}$ o ben clogwyn $40$ m. Darganfyddwch ei buanedd wrth daro'r môr a'r amser (2 le degol).`, R`A stone is thrown vertically down at $5$ m s$^{-1}$ from the top of a $40$ m cliff. Find its speed as it hits the sea and the time (2 decimal places).`],
        g: { x: [-4, 4], y: [-1, 44], axes: 0, fixed: 1, polys: [[[[-4, 0], [-0.5, 0], [-0.5, 40], [-4, 40]], 3, 0.3], [[[-0.5, -1], [4, -1], [4, 0], [-0.5, 0]], 2, 0.3]], lines: [arrow(0.6, 39, 0.6, 32, 1), [2.5, 0, 2.5, 40, 3, "dash"]], txt: [[0.9, 35, "5 m s⁻¹", 1, "start"], [2.7, 20, "40 m", 3, "start"]] },
        a: [["$v$ / m s$^{-1}$", 28.44, 0.01], ["$t$ / s", 2.39, 0.005]], h: [R`I lawr yn bositif: $u = 5$, $a = 9.8$, $s = 40$.`, R`Down positive: $u = 5$, $a = 9.8$, $s = 40$.`], s: [R`$v^2 = 25 + 2(9.8)(40) = 809 \Rightarrow v = 28.44$ m s$^{-1}$`, R`$t = \dfrac{28.44 - 5}{9.8} = 2.39$ s`] },
      mc(2, 1, [R`Mae pêl yn cael ei thaflu'n fertigol i fyny ac yn cael ei dal ar yr un uchder. Gydag i fyny'n bositif, pa graff $v$–$t$ sy'n gywir?`, R`A ball is thrown vertically up and caught at the same height. With up positive, which $v$–$t$ graph is correct?`],
        [["A: llinell syth yn disgyn, o $+u$ i $-u$", "A: a straight line falling from $+u$ to $-u$"], ["B: siâp V", "B: a V-shape"], ["C: llinell lorweddol", "C: a horizontal line"], ["D: cromlin sy'n codi", "D: a rising curve"]],
        [[R`Mae'r cyflymiad yn gyson ($-9.8$), felly llinell syth gyda graddiant negatif sy'n croesi'r echelin ar y brig ac yn gorffen ar $-u$.`, R`The acceleration is constant ($-9.8$), so a straight line with negative gradient that crosses the axis at the top and ends at $-u$.`]], [R`Cyflymiad cyson = graddiant cyson.`, R`Constant acceleration = constant gradient.`],
        { g: GR({ x: [0, 3.3], y: [-16, 16], xt: 0.5, yt: 5, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: (t) => 14.7 - 9.8 * t, to: 3 }], pts: [[1.5, 0, "", 1]], txt: [[0.2, 14.7, "A", 1, "start"]] }) })
    ]
  });

  P("varacc", {
    q: [
      { m: 2, q: [R`Mae $s = t^3 - 6t^2$. Darganfyddwch y cyflymder pan $t = 5$.`, R`$s = t^3 - 6t^2$. Find the velocity when $t = 5$.`], a: [["m s$^{-1}$", 15, 0.01]], h: [R`$v = \dfrac{ds}{dt}$`, R`$v = \dfrac{ds}{dt}$`], s: [R`$v = 3t^2 - 12t = 75 - 60 = 15$ m s$^{-1}$`] },
      { m: 2, q: [R`Mae $v = 3t^2 - 12t$. Darganfyddwch y cyflymiad pan $t = 3$.`, R`$v = 3t^2 - 12t$. Find the acceleration when $t = 3$.`], a: [["m s$^{-2}$", 6, 0.01]], h: [R`$a = \dfrac{dv}{dt}$`, R`$a = \dfrac{dv}{dt}$`], s: [R`$a = 6t - 12 = 6$ m s$^{-2}$`] },
      { m: 3, q: [R`Mae $a = 6t$ ac mae $v = 2$ pan $t = 0$. Darganfyddwch $v$ pan $t = 2$.`, R`$a = 6t$ and $v = 2$ when $t = 0$. Find $v$ when $t = 2$.`], a: [["m s$^{-1}$", 14, 0.01]], h: [R`Integrwch, yna defnyddiwch $v(0) = 2$.`, R`Integrate, then use $v(0) = 2$.`], s: [R`$v = 3t^2 + c$, $c = 2$`, R`$v(2) = 12 + 2 = 14$ m s$^{-1}$`] }
    ],
    c: [
      ["Cyflymder o ddadleoliad", "Velocity from displacement", R`$v = \dfrac{ds}{dt}$`, R`$v = \dfrac{ds}{dt}$`],
      ["Cyflymiad o gyflymder", "Acceleration from velocity", R`$a = \dfrac{dv}{dt} = \dfrac{d^2s}{dt^2}$`, R`$a = \dfrac{dv}{dt} = \dfrac{d^2s}{dt^2}$`],
      ["Dadleoliad o gyflymder", "Displacement from velocity", R`$s = \displaystyle\int v\,dt$`, R`$s = \displaystyle\int v\,dt$`],
      ["Cyflymder o gyflymiad", "Velocity from acceleration", R`$v = \displaystyle\int a\,dt$`, R`$v = \displaystyle\int a\,dt$`],
      ["Cysonyn integru", "Constant of integration", "Defnyddio'r amodau cychwynnol (e.e. disymud yn y tarddbwynt pan $t = 0$).", "Use the initial conditions (e.g. at rest at the origin when $t = 0$)."],
      ["Disymud ar amrantiad", "Instantaneously at rest", R`$v = 0$.`, R`$v = 0$.`],
      ["Dadleoliad mwyaf", "Greatest displacement", R`Pan mae $v = 0$ (ac mae'n newid arwydd).`, R`When $v = 0$ (and it changes sign).`],
      ["Dadleoliad rhwng dau amser", "Displacement between two times", R`$\displaystyle\int_{t_1}^{t_2} v\,dt$`, R`$\displaystyle\int_{t_1}^{t_2} v\,dt$`],
      ["Pellter pan mae'n newid cyfeiriad", "Distance when it changes direction", R`Rhannu'r integryn lle mae $v = 0$ ac adio maint pob rhan.`, R`Split the integral where $v = 0$ and add the size of each part.`],
      ["Pryd nad yw suvat yn gweithio", "When suvat doesn't work", "Pan mae'r cyflymiad yn newid gydag amser: defnyddio calcwlws.", "When the acceleration changes with time: use calculus."]
    ],
    d: [
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $v = 6t - t^2$. Darganfyddwch y dadleoliad o $t = 0$ i $t = 6$.`, R`The graph shows $v = 6t - t^2$. Find the displacement from $t = 0$ to $t = 6$.`],
        g: GR({ x: [0, 6.5], y: [0, 10.5], xt: 1, yt: 2, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: (t) => 6 * t - t * t, to: 6 }], shade: [{ f: (t) => 6 * t - t * t, from: 0, to: 6, c: 0 }] }), a: [["m", 36, 0.01]],
        h: [R`$\displaystyle\int_0^6 (6t - t^2)\,dt$`, R`$\displaystyle\int_0^6 (6t - t^2)\,dt$`], s: [R`$\left[3t^2 - \dfrac{t^3}{3}\right]_0^6 = 108 - 72 = 36$ m`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $s = t^3 - 9t^2 + 24t$. Pryd mae'r gronyn yn ddisymud ar amrantiad?`, R`The graph shows $s = t^3 - 9t^2 + 24t$. When is the particle instantaneously at rest?`],
        g: GR({ x: [0, 5.5], y: [0, 26], xt: 1, yt: 5, xl: "t / s", yl: "s / m", fns: [{ f: (t) => t ** 3 - 9 * t * t + 24 * t, to: 5.3 }], pts: [[2, 20, "", 1], [4, 16, "", 1]] }), a: [["$t$ / s", 2, 0.01], ["$t$ / s", 4, 0.01]], u: 1,
        h: [R`$v = \dfrac{ds}{dt} = 0$`, R`$v = \dfrac{ds}{dt} = 0$`], s: [R`$v = 3t^2 - 18t + 24 = 3(t - 2)(t - 4)$`, R`$t = 2$ s a / and $t = 4$ s`] },
      { d: 3, m: 3, q: [R`Mae'r graff yn dangos $v = 4 - t^2$. Darganfyddwch y pellter a deithiwyd o $t = 0$ i $t = 3$ (2 le degol).`, R`The graph shows $v = 4 - t^2$. Find the distance travelled from $t = 0$ to $t = 3$ (2 decimal places).`],
        g: GR({ x: [0, 3.3], y: [-6, 5], xt: 0.5, yt: 1, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: (t) => 4 - t * t, to: 3 }], shade: [{ f: (t) => 4 - t * t, from: 0, to: 2, c: 0 }, { f: () => 0, g: (t) => 4 - t * t, from: 2, to: 3, c: 1 }], pts: [[2, 0, "2", 9]] }), a: [["m", 7.67, 0.005]],
        h: [R`Mae'n newid cyfeiriad ar $t = 2$: integrwch y ddwy ran ar wahân.`, R`It changes direction at $t = 2$: integrate the two parts separately.`], s: [R`$\displaystyle\int_0^2 = \left[4t - \dfrac{t^3}{3}\right]_0^2 = \dfrac{16}{3}$`, R`$\displaystyle\int_2^3 = (12 - 9) - \dfrac{16}{3} = -\dfrac{7}{3}$`, R`Pellter / distance $= \dfrac{16}{3} + \dfrac{7}{3} = \dfrac{23}{3} = 7.67$ m`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $a = 2t$. Mae'r gronyn yn dechrau o ddisymudedd. Darganfyddwch ei gyflymder pan $t = 3$.`, R`The graph shows $a = 2t$. The particle starts from rest. Find its velocity when $t = 3$.`],
        g: GR({ x: [0, 3.5], y: [0, 7.5], xt: 0.5, yt: 1, xl: "t / s", yl: "a / m s⁻²", fns: [{ f: (t) => 2 * t, to: 3.3 }], shade: [{ f: (t) => 2 * t, from: 0, to: 3, c: 0 }] }), a: [["m s$^{-1}$", 9, 0.01]],
        h: [R`$v = \displaystyle\int a\,dt$, neu arwynebedd o dan y graff $a$–$t$.`, R`$v = \displaystyle\int a\,dt$, or the area under the $a$–$t$ graph.`], s: [R`$v = t^2 + c$, $c = 0$`, R`$v(3) = 9$ m s$^{-1}$`] },
      { d: 2, m: 1, q: [R`Mae'r graff yn dangos $v = t^2 - 4t + 3$. Darganfyddwch y cyflymiad pan $t = 1$.`, R`The graph shows $v = t^2 - 4t + 3$. Find the acceleration when $t = 1$.`],
        g: GR({ x: [0, 4.5], y: [-2, 5], xt: 0.5, yt: 1, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: (t) => t * t - 4 * t + 3, to: 4.3 }], pts: [[1, 0, "", 1]] }), a: [["m s$^{-2}$", -2, 0.01]], h: [R`$a = \dfrac{dv}{dt} = 2t - 4$`, R`$a = \dfrac{dv}{dt} = 2t - 4$`], s: [R`$a(1) = 2 - 4 = -2$ m s$^{-2}$`] }
    ]
  });

  P("newton", {
    q: [
      { m: 1, q: [R`Mae grym cydeffaith o $10$ N yn gweithredu ar fàs $4$ kg. Beth yw'r cyflymiad?`, R`A resultant force of $10$ N acts on a $4$ kg mass. What is the acceleration?`], a: [["m s$^{-2}$", 2.5, 0.01]], h: [R`$F = ma$`, R`$F = ma$`], s: [R`$a = \dfrac{10}{4} = 2.5$ m s$^{-2}$`] },
      { m: 3, q: [R`Mae person $60$ kg mewn lifft sy'n cyflymu i fyny ar $2$ m s$^{-2}$. Darganfyddwch yr adwaith normal o'r llawr.`, R`A $60$ kg person is in a lift accelerating upwards at $2$ m s$^{-2}$. Find the normal reaction from the floor.`], a: [["N", 708, 0.5]],
        h: [R`$R - mg = ma$`, R`$R - mg = ma$`], s: [R`$R = 60(9.8 + 2) = 708$ N`] }
    ],
    c: [
      ["Deddf gyntaf Newton", "Newton's first law", "Mae gronyn yn aros yn ddisymud neu'n symud â chyflymder cyson oni bai bod grym cydeffaith arno.", "A particle stays at rest or moves at constant velocity unless a resultant force acts."],
      ["Ail ddeddf Newton", "Newton's second law", R`$F = ma$ (grym cydeffaith = màs × cyflymiad).`, R`$F = ma$ (resultant force = mass × acceleration).`],
      ["Trydedd ddeddf Newton", "Newton's third law", "Mae grymoedd yn dod mewn parau hafal a dirgroes ar gyrff gwahanol.", "Forces come in equal and opposite pairs on different bodies."],
      ["Pwysau", "Weight", R`$W = mg$, i lawr.`, R`$W = mg$, downwards.`],
      ["Adwaith normal", "Normal reaction", "Y grym o arwyneb, ar ongl sgwâr i'r arwyneb.", "The force from a surface, at right angles to the surface."],
      ["Tyniant", "Tension", "Y grym mewn llinyn neu raff, yn tynnu oddi wrth y gronyn ar hyd y llinyn.", "The force in a string or rope, pulling away from the particle along the string."],
      ["Ecwilibriwm", "Equilibrium", "Grym cydeffaith sero: disymud neu gyflymder cyson.", "Zero resultant force: at rest or constant velocity."],
      ["Lifft yn cyflymu i fyny", "Lift accelerating upwards", R`$R = m(g + a)$: mae'r adwaith yn fwy na'r pwysau.`, R`$R = m(g + a)$: the reaction is more than the weight.`],
      ["Lifft yn cyflymu i lawr", "Lift accelerating downwards", R`$R = m(g - a)$`, R`$R = m(g - a)$`],
      ["Diagram grym", "Force diagram", "Dangos pob grym ar y gronyn, gyda saethau, cyn ysgrifennu $F = ma$ i gyfeiriad y cyflymiad.", "Show every force on the particle, with arrows, before writing $F = ma$ in the direction of the acceleration."]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r diagram grym yn dangos blwch $5$ kg ar arwyneb llyfn. Darganfyddwch y cyflymiad.`, R`The force diagram shows a $5$ kg box on a smooth surface. Find the acceleration.`],
        g: { x: [-4, 4], y: [-1, 2.5], equal: 1, axes: 0, fixed: 1, polys: [box(-0.8, 0, 1.6, 1.2)], lines: [[-4, 0, 4, 0, 9], arrow(0.8, 0.6, 3.2, 0.6, 0), arrow(-0.8, 0.6, -2.2, 0.6, 1)], txt: [[2.2, 1.0, "30 N", 0], [-1.6, 1.0, "10 N", 1], [0, 0.6, "5 kg", 9]] },
        a: [["m s$^{-2}$", 4, 0.01]], h: [R`Grym cydeffaith ÷ màs.`, R`Resultant force ÷ mass.`], s: [R`$a = \dfrac{30 - 10}{5} = 4$ m s$^{-2}$`] },
      { d: 2, m: 3, q: [R`Mae lifft yn symud i lawr ac yn arafu ar $1.5$ m s$^{-2}$. Mae person $70$ kg y tu mewn. Darganfyddwch yr adwaith normal ar y person.`, R`A lift is moving down and slowing at $1.5$ m s$^{-2}$. A $70$ kg person is inside. Find the normal reaction on the person.`],
        g: { x: [-3, 3], y: [-3, 3.2], equal: 1, axes: 0, fixed: 1, polys: [[[[-1.6, -2.6], [1.6, -2.6], [1.6, 2.6], [-1.6, 2.6]], 3, 0.08], box(-0.5, -2.6, 1, 2, 0)], lines: [arrow(0, -0.6, 0, 1.2, 2), arrow(0, -1.6, 0, -2.9, 1), arrow(2.2, 1, 2.2, -1, 3), arrow(-2.3, -1, -2.3, 0.6, 4)], txt: [[0.2, 1.0, "R", 2, "start"], [0.2, -2.8, "70g", 1, "start"], [2.4, 0, ["symud", "moving"], 3, "start"], [-2.5, -0.2, "a = 1.5", 4, "end"]] },
        a: [["N", 791, 0.5]], h: [R`Arafu wrth fynd i lawr = cyflymiad i fyny.`, R`Slowing while going down = acceleration upwards.`], s: [R`$R - 70g = 70 \times 1.5$`, R`$R = 70(9.8 + 1.5) = 791$ N`] },
      { d: 1, m: 2, q: [R`Mae llinyn yn codi màs $2$ kg gyda thyniant o $30$ N, fel yn y diagram. Darganfyddwch y cyflymiad.`, R`A string lifts a $2$ kg mass with a tension of $30$ N, as in the diagram. Find the acceleration.`],
        g: { x: [-3, 3], y: [-2.8, 2.8], equal: 1, axes: 0, fixed: 1, polys: [box(-0.6, -0.6, 1.2, 1.2)], lines: [[0, 0.6, 0, 2.6, 9], arrow(0.4, 0.8, 0.4, 2.2, 0), arrow(0, -0.6, 0, -2.4, 1)], txt: [[0.6, 1.6, "T = 30 N", 0, "start"], [0.2, -2.0, "2g", 1, "start"], [0, 0, "2 kg", 9]] },
        a: [["m s$^{-2}$", 5.2, 0.01]], h: [R`$T - mg = ma$`, R`$T - mg = ma$`], s: [R`$30 - 19.6 = 2a \Rightarrow a = 5.2$ m s$^{-2}$ i fyny / upwards`] },
      { d: 1, m: 1, q: [R`Mae'r graff $v$–$t$ ar gyfer gronyn $3$ kg. Beth yw'r grym cydeffaith arno?`, R`The $v$–$t$ graph is for a $3$ kg particle. What is the resultant force on it?`],
        g: GR({ x: [0, 6.5], y: [0, 14], xt: 1, yt: 2, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: (t) => 2 + 2 * t, to: 6 }], pts: [[0, 2, "(0, 2)", 1], [5, 12, "(5, 12)", 1]] }), a: [["N", 6, 0.01]], h: [R`$a$ = graddiant, yna $F = ma$.`, R`$a$ = gradient, then $F = ma$.`], s: [R`$a = \dfrac{12 - 2}{5} = 2$ m s$^{-2}$`, R`$F = 3 \times 2 = 6$ N`] },
      { d: 1, m: 2, q: [R`Mae car $1200$ kg yn gyrru gyda grym gyrru $3000$ N yn erbyn gwrthiant $1200$ N. Darganfyddwch y cyflymiad.`, R`A $1200$ kg car drives with a driving force of $3000$ N against a resistance of $1200$ N. Find the acceleration.`],
        g: { x: [-5, 5], y: [-0.8, 2.4], equal: 1, axes: 0, fixed: 1, polys: [box(-1.4, 0.2, 2.8, 1.1, 0)], lines: [[-5, 0, 5, 0, 9], arrow(1.4, 0.75, 4, 0.75, 0), arrow(-1.4, 0.75, -3, 0.75, 1)], pts: [[-0.8, 0.15, "", 9], [0.8, 0.15, "", 9]], txt: [[2.7, 1.2, "3000 N", 0], [-2.2, 1.2, "1200 N", 1], [0, 0.75, "1200 kg", 9]] },
        a: [["m s$^{-2}$", 1.5, 0.01]], h: [R`$F = ma$ gyda'r grym cydeffaith.`, R`$F = ma$ with the resultant force.`], s: [R`$a = \dfrac{3000 - 1200}{1200} = 1.5$ m s$^{-2}$`] }
    ]
  });

  const pulley = (mL, mR, extra = {}) => ({ x: [-3, 3], y: [-3.4, 1.6], equal: 1, axes: 0, fixed: 1, par: [{ p: (t) => [0.6 * Math.cos(t), 0.6 * Math.sin(t)], t: [0, 2 * Math.PI], c: 3 }],
    lines: [[-0.6, 0, -0.6, -1.6, 9], [0.6, 0, 0.6, -2.2, 9], [0, 0, 0, 1.4, 9]], polys: [box(-1.1, -2.6, 1, 1, 0), box(0.1, -3.2, 1, 1, 1)], txt: [[-0.6, -2.1, mL, 9], [0.6, -2.7, mR, 9]].concat(extra.txt || []) });
  P("connected", {
    q: [
      { m: 2, q: [R`Mae car $1000$ kg yn tynnu trelar $200$ kg gyda grym gyrru $2400$ N (dim gwrthiant). Darganfyddwch y cyflymiad a'r tyniant yn y bar tynnu.`, R`A $1000$ kg car tows a $200$ kg trailer with a driving force of $2400$ N (no resistance). Find the acceleration and the tension in the tow bar.`], a: [["m s$^{-2}$", 2, 0.01], ["$T$ / N", 400, 0.5]],
        h: [R`System gyfan: $2400 = 1200a$. Trelar: $T = 200a$.`, R`Whole system: $2400 = 1200a$. Trailer: $T = 200a$.`], s: [R`$a = 2$ m s$^{-2}$`, R`$T = 200 \times 2 = 400$ N`] },
      { m: 3, q: [R`Mae masau $3$ kg a $5$ kg yn hongian ar ddwy ochr pwli llyfn. Darganfyddwch y cyflymiad a'r tyniant (3 ffigur ystyrlon).`, R`Masses of $3$ kg and $5$ kg hang on either side of a smooth pulley. Find the acceleration and the tension (3 significant figures).`], a: [["m s$^{-2}$", 2.45, 0.005], ["$T$ / N", 36.8, 0.05]],
        h: [R`$5g - T = 5a$ a $T - 3g = 3a$.`, R`$5g - T = 5a$ and $T - 3g = 3a$.`], s: [R`Adio / add: $2g = 8a \Rightarrow a = 2.45$ m s$^{-2}$`, R`$T = 3(9.8 + 2.45) = 36.8$ N`] },
      { m: 1, q: [R`Mae dau ronyn wedi'u cysylltu gan linyn ysgafn **anestynadwy**. Beth mae "anestynadwy" yn ei olygu i'r model?`, R`Two particles are joined by a light **inextensible** string. What does "inextensible" mean for the model?`], o: [["Mae gan y ddau ronyn yr un maint cyflymiad", "Both particles have the same size of acceleration"], ["Mae'r tyniant yn sero", "The tension is zero"], ["Mae gan y llinyn fàs", "The string has mass"], ["Mae'r pwli'n llyfn", "The pulley is smooth"]], k: 0,
        h: [R`Nid yw'r llinyn yn ymestyn.`, R`The string doesn't stretch.`], s: [[R`Nid yw'r llinyn yn ymestyn, felly mae'r ddau ronyn yn symud gyda'i gilydd: yr un buanedd a'r un maint cyflymiad.`], [R`The string doesn't stretch, so both particles move together: the same speed and the same size of acceleration.`]] }
    ],
    c: [
      ["Llinyn ysgafn", "Light string", "Màs dibwys: mae'r tyniant yr un fath drwyddo.", "Negligible mass: the tension is the same throughout."],
      ["Llinyn anestynadwy", "Inextensible string", "Mae gan y gronynnau sydd wedi'u cysylltu yr un maint cyflymiad.", "The connected particles have the same size of acceleration."],
      ["Pwli llyfn", "Smooth pulley", "Dim ffrithiant: mae'r tyniant yr un fath ar y ddwy ochr.", "No friction: the tension is the same on both sides."],
      ["Hafaliad ar gyfer pob gronyn", "An equation for each particle", R`Ysgrifennu $F = ma$ ar gyfer pob gronyn ar wahân, i gyfeiriad ei symudiad.`, R`Write $F = ma$ for each particle separately, in its direction of motion.`],
      ["Y system gyfan", "The whole system", "Trin y gronynnau fel un: mae grymoedd mewnol (tyniant) yn canslo. Yn dda ar gyfer darganfod $a$.", "Treat the particles as one: internal forces (tension) cancel. Good for finding $a$."],
      ["Dau fàs dros bwli", "Two masses over a pulley", R`$a = \dfrac{(m_1 - m_2)g}{m_1 + m_2}$ (ar gyfer $m_1 > m_2$).`, R`$a = \dfrac{(m_1 - m_2)g}{m_1 + m_2}$ (for $m_1 > m_2$).`],
      ["Bar tynnu", "Tow bar", "Gall fod tyniant (tynnu) neu wthiad (pan mae'r car yn brecio).", "There can be tension (pulling) or thrust (when the car brakes)."],
      ["Bwrdd a phwli", "Table and pulley", R`Gronyn ar fwrdd llyfn yn cael ei dynnu gan fàs sy'n hongian: $a = \dfrac{m_2 g}{m_1 + m_2}$.`, R`A particle on a smooth table pulled by a hanging mass: $a = \dfrac{m_2 g}{m_1 + m_2}$.`],
      ["Pan mae'r llinyn yn torri", "When the string breaks", "Mae pob gronyn yn parhau o dan y grymoedd sy'n weddill yn unig (e.e. disgyn yn rhydd).", "Each particle continues under the remaining forces only (e.g. falls freely)."],
      ["Grym cyswllt rhwng blociau", "Contact force between blocks", "Darganfod $a$ ar gyfer y system, yna defnyddio $F = ma$ ar un bloc yn unig.", "Find $a$ for the system, then use $F = ma$ on one block alone."]
    ],
    d: [
      { d: 2, m: 3, q: [R`Mae masau $4$ kg a $6$ kg yn hongian dros bwli llyfn, fel yn y diagram. Darganfyddwch y cyflymiad a'r tyniant (2 le degol).`, R`Masses of $4$ kg and $6$ kg hang over a smooth pulley, as in the diagram. Find the acceleration and the tension (2 decimal places).`], g: pulley("4 kg", "6 kg"),
        a: [["m s$^{-2}$", 1.96, 0.005], ["$T$ / N", 47.04, 0.01]], h: [R`$6g - T = 6a$; $T - 4g = 4a$.`, R`$6g - T = 6a$; $T - 4g = 4a$.`], s: [R`$2g = 10a \Rightarrow a = 1.96$ m s$^{-2}$`, R`$T = 4(9.8 + 1.96) = 47.04$ N`] },
      { d: 2, m: 3, q: [R`Mae gronyn $3$ kg ar fwrdd llyfn wedi'i gysylltu dros bwli ag un $2$ kg sy'n hongian. Darganfyddwch y cyflymiad a'r tyniant (2 le degol).`, R`A $3$ kg particle on a smooth table is joined over a pulley to a hanging $2$ kg particle. Find the acceleration and the tension (2 decimal places).`],
        g: { x: [0, 10], y: [-4, 2.4], equal: 1, axes: 0, fixed: 1, polys: [[[[0, -0.2], [8, -0.2], [8, -4], [0, -4]], 3, 0.15], box(2, 0, 1.4, 1, 0), box(8.25, -2.8, 1, 1, 1)], par: [{ p: (t) => [8.25 + 0.5 * Math.cos(t), 0.5 + 0.5 * Math.sin(t)], t: [0, 2 * Math.PI], c: 3 }], lines: [[3.4, 0.5, 8.25, 1.0, 9], [8.75, 0.5, 8.75, -1.8, 9]], txt: [[2.7, 0.5, "3 kg", 9], [8.75, -2.3, "2 kg", 9]] },
        a: [["m s$^{-2}$", 3.92, 0.005], ["$T$ / N", 11.76, 0.01]], h: [R`$2g - T = 2a$; $T = 3a$.`, R`$2g - T = 2a$; $T = 3a$.`], s: [R`$2g = 5a \Rightarrow a = 3.92$ m s$^{-2}$`, R`$T = 3 \times 3.92 = 11.76$ N`] },
      { d: 3, m: 3, q: [R`Mae car $900$ kg (gwrthiant $200$ N) yn tynnu trelar $300$ kg (gwrthiant $100$ N) gyda grym gyrru $1500$ N. Darganfyddwch y cyflymiad a'r tyniant yn y bar tynnu.`, R`A $900$ kg car (resistance $200$ N) tows a $300$ kg trailer (resistance $100$ N) with a driving force of $1500$ N. Find the acceleration and the tension in the tow bar.`],
        g: { x: [-6, 6.5], y: [-1, 2.6], equal: 1, axes: 0, fixed: 1, polys: [box(0.5, 0.2, 2.8, 1.1, 0), box(-4, 0.2, 2.2, 0.9, 3)], lines: [[-6, 0, 6.5, 0, 9], [-1.8, 0.6, 0.5, 0.6, 9], arrow(3.3, 0.75, 5.8, 0.75, 0), arrow(-4, 0.65, -5.6, 0.65, 1), arrow(0.5, 1.5, -0.6, 1.5, 1)], txt: [[4.5, 1.2, "1500 N", 0], [-4.8, 1.15, "100 N", 1], [0.1, 1.95, "200 N", 1], [1.9, 0.75, "900 kg", 9], [-2.9, 0.65, "300 kg", 9], [-0.65, 0.95, "T", 9]] },
        a: [["m s$^{-2}$", 1, 0.01], ["$T$ / N", 400, 0.5]], h: [R`System: $1500 - 300 = 1200a$. Trelar: $T - 100 = 300a$.`, R`System: $1500 - 300 = 1200a$. Trailer: $T - 100 = 300a$.`], s: [R`$a = \dfrac{1200}{1200} = 1$ m s$^{-2}$`, R`$T = 100 + 300 = 400$ N`] },
      { d: 2, m: 2, q: [R`Mae grym $24$ N yn gwthio blociau $2$ kg a $4$ kg sy'n cyffwrdd ar arwyneb llyfn. Darganfyddwch y cyflymiad a'r grym mae'r bloc $2$ kg yn ei roi ar y bloc $4$ kg.`, R`A $24$ N force pushes touching blocks of $2$ kg and $4$ kg on a smooth surface. Find the acceleration and the force the $2$ kg block exerts on the $4$ kg block.`],
        g: { x: [-4, 5], y: [-0.6, 2.2], equal: 1, axes: 0, fixed: 1, polys: [box(-1.5, 0, 1.2, 1.2, 0), box(-0.3, 0, 2, 1.6, 1)], lines: [[-4, 0, 5, 0, 9], arrow(-3.6, 0.6, -1.55, 0.6, 2)], txt: [[-2.6, 1.0, "24 N", 2], [-0.9, 0.6, "2 kg", 9], [0.7, 0.8, "4 kg", 9]] },
        a: [["m s$^{-2}$", 4, 0.01], ["N", 16, 0.01]], h: [R`System: $24 = 6a$. Yna $F = 4a$ ar y bloc $4$ kg.`, R`System: $24 = 6a$. Then $F = 4a$ on the $4$ kg block.`], s: [R`$a = 4$ m s$^{-2}$`, R`$F = 4 \times 4 = 16$ N`] },
      { d: 3, m: 2, q: [R`Mae'r system yn y diagram ($4$ kg a $6$ kg) yn cael ei rhyddhau o ddisymudedd. Darganfyddwch fuanedd y masau ar ôl i'r màs $6$ kg ddisgyn $1.5$ m (2 le degol).`, R`The system in the diagram ($4$ kg and $6$ kg) is released from rest. Find the speed of the masses after the $6$ kg mass has fallen $1.5$ m (2 decimal places).`], g: pulley("4 kg", "6 kg", { txt: [[1.5, -2.7, "1.5 m", 3, "start"]] }),
        a: [["m s$^{-1}$", 2.42, 0.005]], h: [R`Mae $a = 1.96$ m s$^{-2}$; defnyddiwch $v^2 = u^2 + 2as$.`, R`$a = 1.96$ m s$^{-2}$; use $v^2 = u^2 + 2as$.`], s: [R`$a = \dfrac{2g}{10} = 1.96$ m s$^{-2}$`, R`$v = \sqrt{2 \times 1.96 \times 1.5} = 2.42$ m s$^{-1}$`] }
    ]
  });

  P("forcevectors", {
    q: [
      { m: 2, q: [R`Mae grymoedd $(3\mathbf{i} + 4\mathbf{j})$ N a $(5\mathbf{i} - 2\mathbf{j})$ N yn gweithredu ar ronyn. Darganfyddwch faint y grym cydeffaith (2 le degol).`, R`Forces $(3\mathbf{i} + 4\mathbf{j})$ N and $(5\mathbf{i} - 2\mathbf{j})$ N act on a particle. Find the magnitude of the resultant force (2 decimal places).`], a: [["N", 8.25, 0.005]],
        h: [R`Adiwch, yna Pythagoras.`, R`Add, then Pythagoras.`], s: [R`$\mathbf{R} = 8\mathbf{i} + 2\mathbf{j}$`, R`$|\mathbf{R}| = \sqrt{68} = 8.25$ N`] },
      { m: 2, q: [R`Mae grym cydeffaith $(6\mathbf{i} + 8\mathbf{j})$ N yn gweithredu ar ronyn $2$ kg. Darganfyddwch faint y cyflymiad.`, R`A resultant force of $(6\mathbf{i} + 8\mathbf{j})$ N acts on a $2$ kg particle. Find the magnitude of the acceleration.`], a: [["m s$^{-2}$", 5, 0.01]],
        h: [R`$\mathbf{a} = \dfrac{\mathbf{F}}{m}$`, R`$\mathbf{a} = \dfrac{\mathbf{F}}{m}$`], s: [R`$\mathbf{a} = 3\mathbf{i} + 4\mathbf{j}$, $|\mathbf{a}| = 5$ m s$^{-2}$`] },
      { m: 2, q: [R`Mae gronyn mewn ecwilibriwm o dan $\mathbf{F}_1 = (2\mathbf{i} - 3\mathbf{j})$ N, $\mathbf{F}_2 = (-5\mathbf{i} + \mathbf{j})$ N ac $\mathbf{F}_3$. Darganfyddwch $\mathbf{F}_3 = p\mathbf{i} + q\mathbf{j}$.`, R`A particle is in equilibrium under $\mathbf{F}_1 = (2\mathbf{i} - 3\mathbf{j})$ N, $\mathbf{F}_2 = (-5\mathbf{i} + \mathbf{j})$ N and $\mathbf{F}_3$. Find $\mathbf{F}_3 = p\mathbf{i} + q\mathbf{j}$.`], a: [["$p =$", 3, 0.01], ["$q =$", 2, 0.01]],
        h: [R`Mae'r cyfanswm yn sero.`, R`The total is zero.`], s: [R`$\mathbf{F}_1 + \mathbf{F}_2 = -3\mathbf{i} - 2\mathbf{j}$`, R`$\mathbf{F}_3 = 3\mathbf{i} + 2\mathbf{j}$`] }
    ],
    c: [
      ["Grym cydeffaith", "Resultant force", R`Swm fectorol yr holl rymoedd: adio'r cydrannau $\mathbf{i}$ a'r cydrannau $\mathbf{j}$.`, R`The vector sum of all the forces: add the $\mathbf{i}$ components and the $\mathbf{j}$ components.`],
      ["Maint grym", "Magnitude of a force", R`$|a\mathbf{i} + b\mathbf{j}| = \sqrt{a^2 + b^2}$`, R`$|a\mathbf{i} + b\mathbf{j}| = \sqrt{a^2 + b^2}$`],
      ["Cyfeiriad grym", "Direction of a force", R`Ongl gyda $\mathbf{i}$: $\tan\theta = \dfrac{b}{a}$ (gwiriwch y pedrant).`, R`Angle with $\mathbf{i}$: $\tan\theta = \dfrac{b}{a}$ (check the quadrant).`],
      ["Ecwilibriwm fectorol", "Vector equilibrium", R`$\sum \mathbf{F} = \mathbf{0}$: y ddwy gydran yn sero.`, R`$\sum \mathbf{F} = \mathbf{0}$: both components are zero.`],
      ["Ail ddeddf Newton fel fector", "Newton's second law as a vector", R`$\mathbf{F} = m\mathbf{a}$`, R`$\mathbf{F} = m\mathbf{a}$`],
      ["Cyfeiriad y cyflymiad", "Direction of the acceleration", "Yr un cyfeiriad â'r grym cydeffaith.", "The same direction as the resultant force."],
      ["Cydrannu grym", "Resolving a force", R`$F$ ar ongl $\theta$ i'r llorwedd: $F\cos\theta\,\mathbf{i} + F\sin\theta\,\mathbf{j}$.`, R`$F$ at angle $\theta$ to the horizontal: $F\cos\theta\,\mathbf{i} + F\sin\theta\,\mathbf{j}$.`],
      ["Grym coll", "Missing force", "Mewn ecwilibriwm, mae'r grym coll yn ddirgroes i swm y lleill.", "In equilibrium, the missing force is the negative of the sum of the others."],
      ["Cyflymder fel fector", "Velocity as a vector", R`$\mathbf{v} = \mathbf{u} + \mathbf{a}t$ pan mae $\mathbf{a}$ yn gyson.`, R`$\mathbf{v} = \mathbf{u} + \mathbf{a}t$ when $\mathbf{a}$ is constant.`],
      ["Buanedd o gyflymder", "Speed from velocity", R`Buanedd $= |\mathbf{v}|$.`, R`Speed $= |\mathbf{v}|$.`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r diagram yn dangos dau rym, $\mathbf{F}_1$ ac $\mathbf{F}_2$ (unedau mewn N). Darganfyddwch y grym cydeffaith a'i faint (2 le degol).`, R`The diagram shows two forces, $\mathbf{F}_1$ and $\mathbf{F}_2$ (units in N). Find the resultant force and its magnitude (2 decimal places).`],
        g: GR({ x: [-0.5, 6], y: [-0.5, 5], xt: 1, yt: 1, equal: 1, lines: [arrow(0, 0, 4, 1, 0), arrow(0, 0, 1, 3, 2), arrow(0, 0, 5, 4, 1)], txt: [[4.2, 0.8, "F₁", 0, "start"], [1.1, 3.2, "F₂", 2, "start"], [5.1, 4.2, "R ?", 1, "start"]] }),
        a: [["$p$ ($\\mathbf{i}$)", 5, 0.01], ["$q$ ($\\mathbf{j}$)", 4, 0.01], ["Maint / magnitude (N)", 6.40, 0.005]], h: [R`$\mathbf{F}_1 = 4\mathbf{i} + \mathbf{j}$, $\mathbf{F}_2 = \mathbf{i} + 3\mathbf{j}$.`, R`$\mathbf{F}_1 = 4\mathbf{i} + \mathbf{j}$, $\mathbf{F}_2 = \mathbf{i} + 3\mathbf{j}$.`], s: [R`$\mathbf{R} = 5\mathbf{i} + 4\mathbf{j}$`, R`$|\mathbf{R}| = \sqrt{41} = 6.40$ N`] },
      { d: 2, m: 2, q: [R`Mae'r gronyn yn y diagram mewn ecwilibriwm o dan dri grym. Darganfyddwch y trydydd grym $\mathbf{F}_3 = p\mathbf{i} + q\mathbf{j}$.`, R`The particle in the diagram is in equilibrium under three forces. Find the third force $\mathbf{F}_3 = p\mathbf{i} + q\mathbf{j}$.`],
        g: GR({ x: [-6, 5], y: [-5, 5], xt: 1, yt: 1, equal: 1, lines: [arrow(0, 0, 4, 1, 0), arrow(0, 0, 1, 3, 2), arrow(0, 0, -5, -4, 1)], txt: [[4.2, 0.8, "F₁", 0, "start"], [1.1, 3.2, "F₂", 2, "start"], [-5, -4.4, "F₃ ?", 1]] }),
        a: [["$p =$", -5, 0.01], ["$q =$", -4, 0.01]], h: [R`$\mathbf{F}_3 = -(\mathbf{F}_1 + \mathbf{F}_2)$`, R`$\mathbf{F}_3 = -(\mathbf{F}_1 + \mathbf{F}_2)$`], s: [R`$\mathbf{F}_1 + \mathbf{F}_2 = 5\mathbf{i} + 4\mathbf{j}$`, R`$\mathbf{F}_3 = -5\mathbf{i} - 4\mathbf{j}$`] },
      { d: 2, m: 2, q: [R`Mae grym $(6\mathbf{i} - 8\mathbf{j})$ N yn gweithredu ar ronyn $4$ kg, fel yn y diagram. Darganfyddwch y cyflymiad fel fector a'i faint.`, R`A force of $(6\mathbf{i} - 8\mathbf{j})$ N acts on a $4$ kg particle, as in the diagram. Find the acceleration as a vector and its magnitude.`],
        g: GR({ x: [-1, 7], y: [-9, 1], xt: 1, yt: 1, equal: 1, lines: [arrow(0, 0, 6, -8, 0)], pts: [[0, 0, "4 kg", 9]], txt: [[6.2, -7.6, "F", 0, "start"]] }),
        a: [["$a_i$", 1.5, 0.01], ["$a_j$", -2, 0.01], ["Maint / magnitude", 2.5, 0.01]], h: [R`$\mathbf{a} = \dfrac{\mathbf{F}}{m}$`, R`$\mathbf{a} = \dfrac{\mathbf{F}}{m}$`], s: [R`$\mathbf{a} = 1.5\mathbf{i} - 2\mathbf{j}$`, R`$|\mathbf{a}| = \sqrt{2.25 + 4} = 2.5$ m s$^{-2}$`] },
      { d: 1, m: 1, q: [R`Mae'r grym cydeffaith yn y diagram yn $(5\mathbf{i} + 4\mathbf{j})$ N. Darganfyddwch yr ongl mae'n ei gwneud â $\mathbf{i}$ (1 lle degol).`, R`The resultant force in the diagram is $(5\mathbf{i} + 4\mathbf{j})$ N. Find the angle it makes with $\mathbf{i}$ (1 decimal place).`],
        g: GR({ x: [-0.5, 6], y: [-0.5, 5], xt: 1, yt: 1, equal: 1, lines: [arrow(0, 0, 5, 4, 1), [0, 0, 5.5, 0, 3, "dash"], [5, 0, 5, 4, 3, "dash"]], txt: [[1.2, 0.35, "θ", 3], [5.1, 4.2, "R", 1, "start"]] }),
        a: [["$\\theta$ / °", 38.7, 0.05]], h: [R`$\tan\theta = \dfrac{4}{5}$`, R`$\tan\theta = \dfrac{4}{5}$`], s: [R`$\theta = \tan^{-1} 0.8 = 38.7°$`] },
      { d: 2, m: 3, q: [R`Mae grym cyson $(6\mathbf{i} + 3\mathbf{j})$ N yn gweithredu ar ronyn $3$ kg sy'n dechrau o ddisymudedd. Darganfyddwch ei gyflymder ar ôl $4$ s a'i fuanedd (2 le degol).`, R`A constant force of $(6\mathbf{i} + 3\mathbf{j})$ N acts on a $3$ kg particle that starts from rest. Find its velocity after $4$ s and its speed (2 decimal places).`],
        g: GR({ x: [-0.5, 9], y: [-0.5, 5], xt: 1, yt: 1, equal: 1, lines: [arrow(0, 0, 2, 1, 0), arrow(0, 0, 8, 4, 1)], txt: [[2.1, 0.7, "a", 0, "start"], [8.1, 4.1, "v (t = 4)", 1, "start"]] }),
        a: [["$v_i$", 8, 0.01], ["$v_j$", 4, 0.01], ["Buanedd / speed", 8.94, 0.005]], h: [R`$\mathbf{a} = \dfrac{\mathbf{F}}{m}$, yna $\mathbf{v} = \mathbf{a}t$.`, R`$\mathbf{a} = \dfrac{\mathbf{F}}{m}$, then $\mathbf{v} = \mathbf{a}t$.`], s: [R`$\mathbf{a} = 2\mathbf{i} + \mathbf{j}$`, R`$\mathbf{v} = 8\mathbf{i} + 4\mathbf{j}$`, R`$|\mathbf{v}| = \sqrt{80} = 8.94$ m s$^{-1}$`] }
    ]
  });
})();
