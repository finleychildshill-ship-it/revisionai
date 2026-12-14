// Maths A2 Unit 4 (Applied B: statistics and mechanics): Ymarfer top-up to six, ten flashcards per topic and five
// diagram/data questions per topic for the bank. g = 9.8 m s^-2. Welsh is a first draft.
(() => {
  const R = String.raw, PI = Math.PI, deg = PI / 180, g = 9.8;
  const T = (id) => (window.UNITS || []).flatMap((u) => u.topics).find((t) => t.id === id);
  const GR = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const mc = (d, m, q, o, s, h, extra) => Object.assign({ d, m, q, o, k: 0, s, h }, extra || {});
  const P = (id, o) => { const t = T(id); if (!t) return;
    (o.q || []).forEach((q, i) => t.q.push(Object.assign({ id: `q-x-${id}-${i + 1}` }, q)));
    if (o.c) t.c = o.c;
    window.BANK_ADD(id, (o.d || []).map((q, i) => Object.assign({ id: `${id}~data-${i + 1}`, ty: "data" }, q)));
  };
  const arrow = (x1, y1, x2, y2, c = 0) => [x1, y1, x2, y2, c, "arrow"];
  const box = (x, y, w, h, c = 3) => [[[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, 0.35];
  const npdf = (m, s) => (x) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * PI));
  // A block on an incline of angle a (degrees) drawn from the bottom-left corner.
  const slope = (a, L = 8) => { const t = a * deg, H = L * Math.tan(t); return { t, H, poly: [[[0, 0], [L, 0], [L, H]], 3, 0.25] }; };
  const onSlope = (t, s, w = 1.2, h = 0.8) => { const c = Math.cos(t), sn = Math.sin(t), p = (u, v) => [s * c + u * c - v * sn, s * sn + u * sn + v * c]; return [[p(0, 0), p(w, 0), p(w, h), p(0, h)], 0, 0.35]; };

  P("condprob", {
    q: [
      { m: 2, q: [R`Mae $P(A) = 0.5$, $P(B) = 0.4$ a $P(A \cap B) = 0.2$. Darganfyddwch $P(A \mid B)$.`, R`$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cap B) = 0.2$. Find $P(A \mid B)$.`], a: [["", 0.5, 0.001]], h: [R`$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$`, R`$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$`], s: [R`$\dfrac{0.2}{0.4} = 0.5$`] },
      { m: 2, q: [R`Mae $P(A) = 0.6$ a $P(A \cap B) = 0.15$. Darganfyddwch $P(B \mid A)$.`, R`$P(A) = 0.6$ and $P(A \cap B) = 0.15$. Find $P(B \mid A)$.`], a: [["", 0.25, 0.001]], h: [R`Rhannwch â $P(A)$.`, R`Divide by $P(A)$.`], s: [R`$\dfrac{0.15}{0.6} = 0.25$`] }
    ],
    c: [
      ["Tebygolrwydd amodol", "Conditional probability", R`$P(A \mid B)$: tebygolrwydd $A$ o wybod bod $B$ wedi digwydd.`, R`$P(A \mid B)$: the probability of $A$ given that $B$ has happened.`],
      ["Fformiwla", "Formula", R`$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$`, R`$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$`],
      ["Rheol lluosi", "Multiplication rule", R`$P(A \cap B) = P(A) \times P(B \mid A)$`, R`$P(A \cap B) = P(A) \times P(B \mid A)$`],
      ["Annibyniaeth", "Independence", R`$A$ a $B$ yn annibynnol os $P(A \mid B) = P(A)$.`, R`$A$ and $B$ are independent if $P(A \mid B) = P(A)$.`],
      ["O dabl dwyffordd", "From a two-way table", "Defnyddio rhes neu golofn yr amod fel y cyfanswm newydd.", "Use the row or column of the condition as the new total."],
      ["O ddiagram Venn", "From a Venn diagram", R`$P(A \mid B)$ = y gorgyffwrdd ÷ y cyfan o $B$.`, R`$P(A \mid B)$ = the overlap ÷ all of $B$.`],
      ["Diagram canghennog", "Tree diagram", "Mae'r ail set o ganghennau yn debygolrwyddau amodol.", "The second set of branches are conditional probabilities."],
      ["Cyfanswm tebygolrwydd", "Total probability", R`$P(B) = P(A)P(B \mid A) + P(A')P(B \mid A')$`, R`$P(B) = P(A)P(B \mid A) + P(A')P(B \mid A')$`],
      ["Gwrthdroi'r amod", "Reversing the condition", R`$P(A \mid B) = \dfrac{P(A)P(B \mid A)}{P(B)}$`, R`$P(A \mid B) = \dfrac{P(A)P(B \mid A)}{P(B)}$`],
      [R`$P(A \mid B)$ a $P(B \mid A)$`, R`$P(A \mid B)$ and $P(B \mid A)$`, "Nid ydynt yr un fath fel arfer: mae'r enwadur yn wahanol.", "They are not usually the same: the denominator is different."]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r tabl dwyffordd yn dangos sut mae $60$ o ddisgyblion yn teithio. Mae merch yn cael ei dewis ar hap. Darganfyddwch y tebygolrwydd ei bod yn teithio ar y bws (3 lle degol).`, R`The two-way table shows how $60$ pupils travel. A girl is chosen at random. Find the probability that she travels by bus (3 decimal places).`],
        tbl: { h: ["", ["Cerdded", "Walk"], ["Bws", "Bus"], ["Cyfanswm", "Total"]], r: [[["Bechgyn", "Boys"], "18", "12", "30"], [["Merched", "Girls"], "14", "16", "30"], [["Cyfanswm", "Total"], "32", "28", "60"]] },
        a: [["", 0.533, 0.0005]], h: [R`Dim ond y $30$ merch sy'n cyfrif.`, R`Only the $30$ girls count.`], s: [R`$\dfrac{16}{30} = 0.533$`] },
      { d: 2, m: 1, q: [R`Mae'r diagram Venn yn dangos niferoedd $40$ o fyfyrwyr. Darganfyddwch $P(A \mid B)$ (3 lle degol).`, R`The Venn diagram shows the numbers of $40$ students. Find $P(A \mid B)$ (3 decimal places).`],
        g: { x: [0, 12], y: [0, 7], equal: 1, axes: 0, fixed: 1, lines: [[0.3, 0.3, 11.7, 0.3, 3], [11.7, 0.3, 11.7, 6.7, 3], [11.7, 6.7, 0.3, 6.7, 3], [0.3, 6.7, 0.3, 0.3, 3]],
          par: [{ p: (t) => [4.6 + 2.6 * Math.cos(t), 3.5 + 2.6 * Math.sin(t)], t: [0, 2 * PI], c: 0 }, { p: (t) => [7.4 + 2.6 * Math.cos(t), 3.5 + 2.6 * Math.sin(t)], t: [0, 2 * PI], c: 1 }],
          txt: [[3.4, 3.4, "12", 9], [6, 3.4, "8", 9], [8.6, 3.4, "15", 9], [10.9, 1.0, "5", 9], [2.3, 5.9, "A", 0], [9.7, 5.9, "B", 1], [0.7, 6.2, "ξ", 3, "start"]] },
        a: [["", 0.348, 0.0005]], h: [R`Mae cyfanswm $B$ yn $8 + 15$.`, R`The total of $B$ is $8 + 15$.`], s: [R`$P(A \mid B) = \dfrac{8}{23} = 0.348$`] },
      { d: 2, m: 2, q: [R`Mae'r diagram canghennog yn dangos y tebygolrwydd o law (G) a bod yn hwyr (H). Darganfyddwch $P(H)$ a $P(G \mid H)$ (3 lle degol).`, R`The tree diagram shows the probability of rain (R) and being late (L). Find $P(L)$ and $P(R \mid L)$ (3 decimal places).`],
        g: { x: [0, 12], y: [0, 8], axes: 0, fixed: 1, lines: [[0.5, 4, 4, 6, 9], [0.5, 4, 4, 2, 9], [5, 6, 8.5, 7.2, 9], [5, 6, 8.5, 4.8, 9], [5, 2, 8.5, 3.2, 9], [5, 2, 8.5, 0.8, 9]],
          txt: [[2, 5.5, "0.3", 0], [2, 2.5, "0.7", 1], [4.5, 6, ["G", "R"], 0], [4.5, 2, ["G′", "R′"], 1], [6.5, 7.1, "0.8", 0], [6.5, 4.9, "0.2", 1], [6.5, 3.1, "0.1", 0], [6.5, 0.9, "0.9", 1], [9, 7.2, ["H", "L"], 0, "start"], [9, 4.8, ["H′", "L′"], 1, "start"], [9, 3.2, ["H", "L"], 0, "start"], [9, 0.8, ["H′", "L′"], 1, "start"]] },
        a: [["$P(L)$", 0.31, 0.0005], ["$P(R \\mid L)$", 0.774, 0.0005]], h: [R`Adiwch y ddwy gangen sy'n gorffen yn hwyr.`, R`Add the two branches ending in late.`],
        s: [R`$P(L) = 0.3 \times 0.8 + 0.7 \times 0.1 = 0.24 + 0.07 = 0.31$`, R`$P(R \mid L) = \dfrac{0.24}{0.31} = 0.774$`] },
      { d: 1, m: 1, q: [R`Mae'r diagram Venn yn dangos tebygolrwyddau. Darganfyddwch $P(B \mid A)$.`, R`The Venn diagram shows probabilities. Find $P(B \mid A)$.`],
        g: { x: [0, 12], y: [0, 7], equal: 1, axes: 0, fixed: 1, lines: [[0.3, 0.3, 11.7, 0.3, 3], [11.7, 0.3, 11.7, 6.7, 3], [11.7, 6.7, 0.3, 6.7, 3], [0.3, 6.7, 0.3, 0.3, 3]],
          par: [{ p: (t) => [4.6 + 2.6 * Math.cos(t), 3.5 + 2.6 * Math.sin(t)], t: [0, 2 * PI], c: 0 }, { p: (t) => [7.4 + 2.6 * Math.cos(t), 3.5 + 2.6 * Math.sin(t)], t: [0, 2 * PI], c: 1 }],
          txt: [[3.4, 3.4, "0.3", 9], [6, 3.4, "0.2", 9], [8.6, 3.4, "0.25", 9], [10.9, 1.0, "0.25", 9], [2.3, 5.9, "A", 0], [9.7, 5.9, "B", 1], [0.7, 6.2, "ξ", 3, "start"]] },
        a: [["", 0.4, 0.001]], h: [R`$P(A) = 0.3 + 0.2$`, R`$P(A) = 0.3 + 0.2$`], s: [R`$P(B \mid A) = \dfrac{0.2}{0.5} = 0.4$`] },
      mc(2, 1, [R`Mae'r tabl yn rhoi tebygolrwyddau ar gyfer dau ddigwyddiad. A yw $A$ a $B$ yn annibynnol?`, R`The table gives probabilities for two events. Are $A$ and $B$ independent?`],
        [[R`Ydynt: $P(A \mid B) = 0.4 = P(A)$`, R`Yes: $P(A \mid B) = 0.4 = P(A)$`], [R`Nac ydynt: $P(A \cap B) \ne 0$`, R`No: $P(A \cap B) \ne 0$`], [R`Nac ydynt: $P(A) \ne P(B)$`, R`No: $P(A) \ne P(B)$`], [R`Ni ellir dweud`, R`You can't tell`]],
        [[R`$P(A \mid B) = \dfrac{0.2}{0.5} = 0.4 = P(A)$, felly mae $A$ a $B$ yn annibynnol.`, R`$P(A \mid B) = \dfrac{0.2}{0.5} = 0.4 = P(A)$, so $A$ and $B$ are independent.`]], [R`Cyfrifwch $P(A \mid B)$.`, R`Work out $P(A \mid B)$.`],
        { tbl: { h: [R`$P(A)$`, R`$P(B)$`, R`$P(A \cap B)$`], r: [["0.4", "0.5", "0.2"]] } })
    ]
  });

  const ncurve = (m, s, lo, hi, extra = {}) => GR(Object.assign({ x: [m - 3.6 * s, m + 3.6 * s], y: [0, npdf(m, s)(m) * 1.25], xt: s, yt: 100, yl: "", fns: [{ f: npdf(m, s) }], shade: [{ f: npdf(m, s), from: lo, to: hi, c: 1 }] }, extra));
  P("normal", {
    q: [
      { m: 2, q: [R`Mae $X \sim N(50, 16)$. Darganfyddwch $P(X < 56)$ (4 lle degol).`, R`$X \sim N(50, 16)$. Find $P(X < 56)$ (4 decimal places).`], a: [["", 0.9332, 0.00005]], h: [R`$\sigma = 4$; $z = \dfrac{56 - 50}{4}$.`, R`$\sigma = 4$; $z = \dfrac{56 - 50}{4}$.`], s: [R`$z = 1.5$`, R`$\Phi(1.5) = 0.9332$`] }
    ],
    c: [
      ["Dosraniad normal", "Normal distribution", R`$X \sim N(\mu, \sigma^2)$: siâp cloch, cymesur o gwmpas $\mu$.`, R`$X \sim N(\mu, \sigma^2)$: bell-shaped, symmetrical about $\mu$.`],
      ["Safoni", "Standardising", R`$Z = \dfrac{X - \mu}{\sigma}$, gyda $Z \sim N(0, 1)$.`, R`$Z = \dfrac{X - \mu}{\sigma}$, with $Z \sim N(0, 1)$.`],
      ["Nodiant", "Notation", R`Yr ail baramedr yw'r **amrywiant** $\sigma^2$, nid y gwyriad safonol.`, R`The second parameter is the **variance** $\sigma^2$, not the standard deviation.`],
      ["Rheol 68–95–99.7", "68–95–99.7 rule", R`Tua $68\%$ o fewn $1\sigma$, $95\%$ o fewn $2\sigma$, $99.7\%$ o fewn $3\sigma$.`, R`About $68\%$ within $1\sigma$, $95\%$ within $2\sigma$, $99.7\%$ within $3\sigma$.`],
      ["Pwyntiau ffurfdro", "Points of inflection", R`Ar $\mu \pm \sigma$.`, R`At $\mu \pm \sigma$.`],
      [R`$P(Z > z)$`, R`$P(Z > z)$`, R`$1 - \Phi(z)$`, R`$1 - \Phi(z)$`],
      [R`$P(Z < -z)$`, R`$P(Z < -z)$`, R`$1 - \Phi(z)$ (cymesuredd)`, R`$1 - \Phi(z)$ (symmetry)`],
      ["Gwrthdro normal", "Inverse normal", R`O debygolrwydd yn ôl i werth: $x = \mu + z\sigma$.`, R`From a probability back to a value: $x = \mu + z\sigma$.`],
      ["Darganfod $\\mu$ neu $\\sigma$", "Finding $\\mu$ or $\\sigma$", R`Ysgrifennu $\dfrac{x - \mu}{\sigma} = z$ ar gyfer pob tebygolrwydd a datrys.`, R`Write $\dfrac{x - \mu}{\sigma} = z$ for each probability and solve.`],
      ["Newidyn di-dor", "Continuous variable", R`$P(X = a) = 0$, felly mae $P(X < a) = P(X \le a)$.`, R`$P(X = a) = 0$, so $P(X < a) = P(X \le a)$.`]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r graff yn dangos $X \sim N(100, 15^2)$ gyda $X > 130$ wedi'i liwio. Darganfyddwch yr arwynebedd wedi'i liwio (4 lle degol).`, R`The graph shows $X \sim N(100, 15^2)$ with $X > 130$ shaded. Find the shaded area (4 decimal places).`],
        g: ncurve(100, 15, 130, 154), a: [["", 0.0228, 0.00005]], h: [R`$z = \dfrac{130 - 100}{15}$`, R`$z = \dfrac{130 - 100}{15}$`], s: [R`$z = 2$`, R`$1 - \Phi(2) = 1 - 0.9772 = 0.0228$`] },
      { d: 1, m: 1, q: [R`Mae'r graff yn dangos $X \sim N(100, 10^2)$ gyda $90 < X < 110$ wedi'i liwio. Darganfyddwch yr arwynebedd (4 lle degol).`, R`The graph shows $X \sim N(100, 10^2)$ with $90 < X < 110$ shaded. Find the area (4 decimal places).`],
        g: ncurve(100, 10, 90, 110), a: [["", 0.6827, 0.00005]], h: [R`$\Phi(1) - \Phi(-1)$`, R`$\Phi(1) - \Phi(-1)$`], s: [R`$2\Phi(1) - 1 = 2(0.8413) - 1 = 0.6827$`] },
      { d: 2, m: 2, q: [R`Mae $X \sim N(20, 3^2)$. Mae'r arwynebedd wedi'i liwio i'r chwith o $k$ yn $0.9$. Darganfyddwch $k$ (2 le degol).`, R`$X \sim N(20, 3^2)$. The shaded area to the left of $k$ is $0.9$. Find $k$ (2 decimal places).`],
        g: ncurve(20, 3, 9.2, 23.84, { txt: [[23.84, 0.012, "k", 9]] }), a: [["$k =$", 23.84, 0.01]], h: [R`$\Phi(z) = 0.9 \Rightarrow z = 1.2816$`, R`$\Phi(z) = 0.9 \Rightarrow z = 1.2816$`], s: [R`$k = 20 + 1.2816 \times 3 = 23.84$`] },
      { d: 2, m: 2, q: [R`Mae gan $X$ ddosraniad normal gyda chymedr $50$. Mae'r arwynebedd wedi'i liwio uwchlaw $60$ yn $0.1587$. Darganfyddwch $\sigma$.`, R`$X$ is normally distributed with mean $50$. The shaded area above $60$ is $0.1587$. Find $\sigma$.`],
        g: ncurve(50, 10, 60, 86), a: [["$\\sigma$", 10, 0.05]], h: [R`$1 - \Phi(z) = 0.1587 \Rightarrow z = 1$`, R`$1 - \Phi(z) = 0.1587 \Rightarrow z = 1$`], s: [R`$\Phi(z) = 0.8413 \Rightarrow z = 1$`, R`$\dfrac{60 - 50}{\sigma} = 1 \Rightarrow \sigma = 10$`] },
      mc(1, 1, [R`Mae'r graff yn dangos dwy gromlin normal, A (glas) a B (coch). Pa ddatganiad sy'n gywir?`, R`The graph shows two normal curves, A (blue) and B (red). Which statement is correct?`],
        [["Yr un cymedr; mae gan B wyriad safonol mwy", "The same mean; B has a larger standard deviation"], ["Yr un cymedr; mae gan A wyriad safonol mwy", "The same mean; A has a larger standard deviation"], ["Mae gan B gymedr mwy", "B has a larger mean"], ["Mae'r arwynebedd o dan B yn fwy", "The area under B is larger"]],
        [[R`Mae'r ddwy'n gymesur o gwmpas $50$. Mae B yn lletach ac yn is: mwy o ledaeniad. Mae'r arwynebedd o dan bob cromlin yn $1$.`, R`Both are symmetrical about $50$. B is wider and lower: more spread. The area under each curve is $1$.`]], [R`Lletach = mwy o ledaeniad.`, R`Wider = more spread.`],
        { g: GR({ x: [20, 80], y: [0, 0.1], xt: 10, yt: 100, yl: "", fns: [{ f: npdf(50, 5), c: 2 }, { f: npdf(50, 10), c: 1 }], txt: [[55, 0.075, "A", 2, "start"], [64, 0.035, "B", 1, "start"]] }) })
    ]
  });

  P("models", {
    q: [
      { m: 2, q: [R`Mae $X$ yn unffurf ddi-dor ar $[2, 8]$. Darganfyddwch $E(X)$ a $\text{Var}(X)$.`, R`$X$ is continuous uniform on $[2, 8]$. Find $E(X)$ and $\text{Var}(X)$.`], a: [["$E(X)$", 5, 0.01], ["$\\text{Var}(X)$", 3, 0.01]], h: [R`$E(X) = \dfrac{a + b}{2}$, $\text{Var}(X) = \dfrac{(b - a)^2}{12}$`, R`$E(X) = \dfrac{a + b}{2}$, $\text{Var}(X) = \dfrac{(b - a)^2}{12}$`], s: [R`$E(X) = 5$`, R`$\text{Var}(X) = \dfrac{36}{12} = 3$`] },
      { m: 1, q: [R`Mae $X$ yn unffurf ddi-dor ar $[2, 8]$. Darganfyddwch $P(X < 4)$ (3 lle degol).`, R`$X$ is continuous uniform on $[2, 8]$. Find $P(X < 4)$ (3 decimal places).`], a: [["", 0.333, 0.0005]], h: [R`Cyfran o'r cyfwng.`, R`Fraction of the interval.`], s: [R`$\dfrac{4 - 2}{8 - 2} = \dfrac{1}{3} = 0.333$`] }
    ],
    c: [
      ["Dosraniad unffurf di-dor", "Continuous uniform distribution", R`$X \sim U[a, b]$: dwysedd cyson $\dfrac{1}{b - a}$ ar $[a, b]$.`, R`$X \sim U[a, b]$: constant density $\dfrac{1}{b - a}$ on $[a, b]$.`],
      ["Cymedr unffurf", "Uniform mean", R`$E(X) = \dfrac{a + b}{2}$`, R`$E(X) = \dfrac{a + b}{2}$`],
      ["Amrywiant unffurf", "Uniform variance", R`$\text{Var}(X) = \dfrac{(b - a)^2}{12}$`, R`$\text{Var}(X) = \dfrac{(b - a)^2}{12}$`],
      ["Tebygolrwydd unffurf", "Uniform probability", R`$P(c < X < d) = \dfrac{d - c}{b - a}$ (arwynebedd petryal).`, R`$P(c < X < d) = \dfrac{d - c}{b - a}$ (area of a rectangle).`],
      ["Brasamcan normal i'r binomaidd", "Normal approximation to the binomial", R`$B(n, p) \approx N(np, np(1 - p))$ pan mae $n$ yn fawr a $p$ yn agos at $0.5$.`, R`$B(n, p) \approx N(np, np(1 - p))$ when $n$ is large and $p$ is close to $0.5$.`],
      ["Cywiriad di-dor", "Continuity correction", R`$P(X \le 55) \to P(Y < 55.5)$; $P(X < 55) \to P(Y < 54.5)$.`, R`$P(X \le 55) \to P(Y < 55.5)$; $P(X < 55) \to P(Y < 54.5)$.`],
      ["Dewis model: binomaidd", "Choosing a model: binomial", "Nifer sefydlog o dreialon, llwyddo neu fethu.", "A fixed number of trials, success or failure."],
      ["Dewis model: Poisson", "Choosing a model: Poisson", "Cyfrif digwyddiadau ar hap mewn cyfwng; cymedr ≈ amrywiant.", "Counting random events in an interval; mean ≈ variance."],
      ["Dewis model: normal", "Choosing a model: normal", "Data di-dor, cymesur, siâp cloch.", "Continuous, symmetrical, bell-shaped data."],
      ["Dewis model: unffurf", "Choosing a model: uniform", "Pob gwerth mewn amrediad yr un mor debygol.", "Every value in a range equally likely."]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r graff yn dangos ffwythiant dwysedd $X \sim U[0, 4]$. Darganfyddwch $P(1 < X < 2.5)$ (yr arwynebedd wedi'i liwio).`, R`The graph shows the density function of $X \sim U[0, 4]$. Find $P(1 < X < 2.5)$ (the shaded area).`],
        g: GR({ x: [-0.5, 5], y: [0, 0.35], xt: 0.5, yt: 0.05, yl: "f(x)", lines: [[0, 0.25, 4, 0.25, 0, "thick"], [0, 0, 0, 0.25, 0, "dash"], [4, 0, 4, 0.25, 0, "dash"]], polys: [[[[1, 0], [2.5, 0], [2.5, 0.25], [1, 0.25]], 1, 0.35]] }),
        a: [["", 0.375, 0.0005]], h: [R`Arwynebedd = lled × uchder.`, R`Area = width × height.`], s: [R`$1.5 \times 0.25 = 0.375$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos ffwythiant dwysedd dosraniad unffurf di-dor. Darganfyddwch ei gymedr a'i amrywiant (3 lle degol).`, R`The graph shows the density function of a continuous uniform distribution. Find its mean and variance (3 decimal places).`],
        g: GR({ x: [0, 10], y: [0, 0.3], xt: 1, yt: 0.05, yl: "f(x)", lines: [[3, 0.2, 8, 0.2, 0, "thick"], [3, 0, 3, 0.2, 0, "dash"], [8, 0, 8, 0.2, 0, "dash"]], polys: [[[[3, 0], [8, 0], [8, 0.2], [3, 0.2]], 0, 0.15]] }),
        a: [["$E(X)$", 5.5, 0.01], ["$\\text{Var}(X)$", 2.083, 0.0005]], h: [R`$a = 3$, $b = 8$.`, R`$a = 3$, $b = 8$.`], s: [R`$E(X) = 5.5$`, R`$\text{Var}(X) = \dfrac{25}{12} = 2.083$`] },
      { d: 2, m: 2, q: [R`Mae $X \sim B(100, 0.5)$. Defnyddiwch y brasamcan normal yn y graff, gyda chywiriad di-dor, i amcangyfrif $P(X \le 55)$ (4 lle degol).`, R`$X \sim B(100, 0.5)$. Use the normal approximation in the graph, with a continuity correction, to estimate $P(X \le 55)$ (4 decimal places).`],
        g: ncurve(50, 5, 32, 55.5, { txt: [[55.5, 0.004, "55.5", 9]] }), a: [["", 0.8643, 0.00005]], h: [R`$Y \sim N(50, 25)$; $P(Y < 55.5)$.`, R`$Y \sim N(50, 25)$; $P(Y < 55.5)$.`], s: [R`$z = \dfrac{55.5 - 50}{5} = 1.1$`, R`$\Phi(1.1) = 0.8643$`] },
      mc(1, 1, [R`Mae'r histogram yn dangos taldra $200$ o oedolion. Pa fodel sydd fwyaf addas?`, R`The histogram shows the heights of $200$ adults. Which model is most suitable?`],
        [["Normal", "Normal"], ["Poisson", "Poisson"], ["Binomaidd", "Binomial"], ["Unffurf di-dor", "Continuous uniform"]],
        [[R`Data di-dor, cymesur, siâp cloch: model normal.`, R`Continuous, symmetrical, bell-shaped data: a normal model.`]], [R`Edrychwch ar y siâp.`, R`Look at the shape.`],
        { g: GR({ x: [148, 192], y: [0, 0.07], xt: 5, yt: 0.01, xl: "h / cm", yl: ["dwysedd amlder", "freq. density"], bars: [[150, 155, 0.004, 0], [155, 160, 0.014, 0], [160, 165, 0.036, 0], [165, 170, 0.06, 0], [170, 175, 0.058, 0], [175, 180, 0.034, 0], [180, 185, 0.012, 0], [185, 190, 0.004, 0]] }) }),
      mc(2, 1, [R`Mae'r tabl yn disgrifio tair sefyllfa. Pa fodel sy'n addas ar gyfer sefyllfa B?`, R`The table describes three situations. Which model suits situation B?`],
        [["Poisson", "Poisson"], ["Binomaidd", "Binomial"], ["Normal", "Normal"], ["Unffurf di-dor", "Continuous uniform"]],
        [[R`Cyfrif digwyddiadau ar hap ar gyfradd gyson mewn cyfwng amser: Poisson.`, R`Counting random events at a constant rate in a time interval: Poisson.`]], [R`Cyfrif mewn cyfwng?`, R`Counting in an interval?`],
        { tbl: { h: ["", ["Sefyllfa", "Situation"]], r: [["A", ["Nifer y penau mewn 20 tafliad", "Number of heads in 20 tosses"]], ["B", ["Nifer y galwadau mewn awr", "Number of calls in an hour"]], ["C", ["Amser aros am fws sy'n dod bob 10 munud", "Waiting time for a bus every 10 minutes"]]] } })
    ]
  });

  P("normalmean", {
    q: [
      { m: 2, q: [R`Mae $X \sim N(\mu, 5^2)$. Mae sampl o $25$ yn rhoi $\bar{x} = 52$. Cyfrifwch yr ystadegyn prawf $z$ ar gyfer $H_0: \mu = 50$.`, R`$X \sim N(\mu, 5^2)$. A sample of $25$ gives $\bar{x} = 52$. Calculate the test statistic $z$ for $H_0: \mu = 50$.`], a: [["$z$", 2, 0.005]], h: [R`$z = \dfrac{\bar{x} - \mu}{\sigma / \sqrt{n}}$`, R`$z = \dfrac{\bar{x} - \mu}{\sigma / \sqrt{n}}$`], s: [R`$z = \dfrac{2}{5/5} = 2$`] },
      { m: 2, q: [R`Mae $X \sim N(50, 4^2)$. Beth yw gwyriad safonol cymedr sampl o $16$?`, R`$X \sim N(50, 4^2)$. What is the standard deviation of the mean of a sample of $16$?`], a: [["", 1, 0.005]], h: [R`$\dfrac{\sigma}{\sqrt{n}}$`, R`$\dfrac{\sigma}{\sqrt{n}}$`], s: [R`$\dfrac{4}{\sqrt{16}} = 1$`] }
    ],
    c: [
      ["Dosraniad cymedr sampl", "Distribution of the sample mean", R`Os $X \sim N(\mu, \sigma^2)$, yna $\bar{X} \sim N\left(\mu, \dfrac{\sigma^2}{n}\right)$.`, R`If $X \sim N(\mu, \sigma^2)$, then $\bar{X} \sim N\left(\mu, \dfrac{\sigma^2}{n}\right)$.`],
      ["Cyfeiliornad safonol", "Standard error", R`$\dfrac{\sigma}{\sqrt{n}}$: gwyriad safonol $\bar{X}$.`, R`$\dfrac{\sigma}{\sqrt{n}}$: the standard deviation of $\bar{X}$.`],
      ["Ystadegyn prawf", "Test statistic", R`$z = \dfrac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}$`, R`$z = \dfrac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}$`],
      ["Rhagdybiaethau", "Hypotheses", R`$H_0: \mu = \mu_0$; $H_1: \mu > \mu_0$, $\mu < \mu_0$ neu $\mu \ne \mu_0$.`, R`$H_0: \mu = \mu_0$; $H_1: \mu > \mu_0$, $\mu < \mu_0$ or $\mu \ne \mu_0$.`],
      [R`Gwerthoedd critigol $5\%$`, R`$5\%$ critical values`, R`Un gynffon: $1.645$. Dwy gynffon: $1.96$.`, R`One-tailed: $1.645$. Two-tailed: $1.96$.`],
      [R`Gwerthoedd critigol $1\%$`, R`$1\%$ critical values`, R`Un gynffon: $2.326$. Dwy gynffon: $2.576$.`, R`One-tailed: $2.326$. Two-tailed: $2.576$.`],
      ["Penderfyniad", "Decision", R`Gwrthod $H_0$ os yw $z$ yn y rhanbarth critigol (neu'r gwerth-$p$ yn llai na'r lefel arwyddocâd).`, R`Reject $H_0$ if $z$ is in the critical region (or the $p$-value is less than the significance level).`],
      ["Gwerth-$p$", "$p$-value", R`E.e. ar gyfer $H_1: \mu > \mu_0$, $p = P(Z > z)$.`, R`E.g. for $H_1: \mu > \mu_0$, $p = P(Z > z)$.`],
      ["Rhanbarth critigol ar gyfer $\\bar{x}$", "Critical region for $\\bar{x}$", R`$\bar{x} > \mu_0 + 1.645\dfrac{\sigma}{\sqrt{n}}$ (un gynffon $5\%$).`, R`$\bar{x} > \mu_0 + 1.645\dfrac{\sigma}{\sqrt{n}}$ (one-tailed $5\%$).`],
      ["Casgliad mewn cyd-destun", "Conclusion in context", "Dweud a oes tystiolaeth bod y cymedr wedi newid, yn nhermau'r cwestiwn.", "Say whether there is evidence the mean has changed, in the terms of the question."]
    ],
    d: [
      mc(1, 1, [R`Mae'r graff yn dangos $N(0, 1)$ gyda rhanbarthau critigol prawf dwy gynffon $5\%$ ($|z| > 1.96$). Yr ystadegyn prawf yw $z = 2.3$. Beth yw'r casgliad?`, R`The graph shows $N(0, 1)$ with the critical regions of a two-tailed $5\%$ test ($|z| > 1.96$). The test statistic is $z = 2.3$. What is the conclusion?`],
        [["Gwrthod $H_0$", "Reject $H_0$"], ["Peidio â gwrthod $H_0$", "Do not reject $H_0$"], ["Mae angen prawf un gynffon", "A one-tailed test is needed"], ["Mae $H_0$ yn wir", "$H_0$ is true"]],
        [[R`$2.3 > 1.96$: mae yn y rhanbarth critigol, felly gwrthod $H_0$.`, R`$2.3 > 1.96$: it is in the critical region, so reject $H_0$.`]], [R`Ydy $2.3$ yn y gynffon?`, R`Is $2.3$ in the tail?`],
        { g: GR({ x: [-3.6, 3.6], y: [0, 0.5], xt: 1, yt: 100, xl: "z", yl: "", fns: [{ f: npdf(0, 1) }], shade: [{ f: npdf(0, 1), from: -3.6, to: -1.96, c: 1 }, { f: npdf(0, 1), from: 1.96, to: 3.6, c: 1 }], lines: [[2.3, 0, 2.3, 0.2, 2, "dash"]], txt: [[-1.96, 0.1, "−1.96", 1], [1.96, 0.1, "1.96", 1], [2.4, 0.22, "z = 2.3", 2, "start"]] }) }),
      { d: 2, m: 2, q: [R`Defnyddiwch y data yn y tabl i brofi $H_0: \mu = 100$ yn erbyn $H_1: \mu > 100$ ($\sigma = 6$). Darganfyddwch yr ystadegyn prawf a'r gwerth-$p$ (4 lle degol).`, R`Use the data in the table to test $H_0: \mu = 100$ against $H_1: \mu > 100$ ($\sigma = 6$). Find the test statistic and the $p$-value (4 decimal places).`],
        tbl: { h: [R`$n$`, R`$\bar{x}$`, R`$\sigma$`], r: [["36", "101.5", "6"]] }, a: [["$z$", 1.5, 0.005], ["$p$", 0.0668, 0.00005]], h: [R`$\dfrac{\sigma}{\sqrt{n}} = 1$`, R`$\dfrac{\sigma}{\sqrt{n}} = 1$`],
        s: [R`$z = \dfrac{1.5}{1} = 1.5$`, R`$p = 1 - \Phi(1.5) = 0.0668$`, [R`$0.0668 > 0.05$: peidio â gwrthod $H_0$ ar lefel $5\%$.`, R`$0.0668 > 0.05$: do not reject $H_0$ at the $5\%$ level.`]] },
      { d: 2, m: 2, q: [R`Mae $X \sim N(\mu, 4^2)$. Ar gyfer prawf un gynffon $5\%$ o $H_0: \mu = 20$ yn erbyn $H_1: \mu > 20$ gyda $n = 16$, darganfyddwch y gwerth critigol ar gyfer $\bar{x}$ (2 le degol).`, R`$X \sim N(\mu, 4^2)$. For a one-tailed $5\%$ test of $H_0: \mu = 20$ against $H_1: \mu > 20$ with $n = 16$, find the critical value for $\bar{x}$ (2 decimal places).`],
        g: ncurve(20, 1, 21.645, 23.6, { xl: "x̄", txt: [[21.645, 0.05, "c", 1, "start"]] }), a: [["", 21.64, 0.01]], h: [R`$\bar{X} \sim N(20, 1)$`, R`$\bar{X} \sim N(20, 1)$`], s: [R`$c = 20 + 1.645 \times 1 = 21.645 \approx 21.64$`] },
      mc(2, 1, [R`Mae'r graff yn dangos dosraniad $X$ a dosraniad cymedr sampl $\bar{X}$ o $25$ gwerth. Pa gromlin yw $\bar{X}$?`, R`The graph shows the distribution of $X$ and the distribution of the mean $\bar{X}$ of $25$ values. Which curve is $\bar{X}$?`],
        [["Y gromlin goch, gul ac uchel", "The red, narrow, tall curve"], ["Y gromlin las, lydan", "The blue, wide curve"], ["Mae'r ddwy yr un fath", "Both are the same"], ["Nid yw $\\bar{X}$ yn normal", "$\\bar{X}$ isn't normal"]],
        [[R`Mae gan $\bar{X}$ yr un cymedr ond gwyriad safonol $\dfrac{\sigma}{\sqrt{25}} = \dfrac{\sigma}{5}$: llawer culach.`, R`$\bar{X}$ has the same mean but standard deviation $\dfrac{\sigma}{\sqrt{25}} = \dfrac{\sigma}{5}$: much narrower.`]], [R`$\dfrac{\sigma}{\sqrt{n}}$`, R`$\dfrac{\sigma}{\sqrt{n}}$`],
        { g: GR({ x: [20, 80], y: [0, 0.22], xt: 10, yt: 100, yl: "", fns: [{ f: npdf(50, 10), c: 2 }, { f: npdf(50, 2), c: 1 }] }) }),
      mc(2, 1, [R`Mae'r tabl yn dangos canlyniad prawf dwy gynffon $1\%$. Beth yw'r casgliad?`, R`The table shows the result of a two-tailed $1\%$ test. What is the conclusion?`],
        [["Peidio â gwrthod $H_0$: $2.2 < 2.576$", "Do not reject $H_0$: $2.2 < 2.576$"], ["Gwrthod $H_0$: $2.2 > 1.96$", "Reject $H_0$: $2.2 > 1.96$"], ["Gwrthod $H_0$: $2.2 > 2.326$", "Reject $H_0$: $2.2 > 2.326$"], ["Mae angen mwy o ddata", "More data are needed"]],
        [[R`Ar gyfer dwy gynffon $1\%$, y gwerth critigol yw $2.576$. Nid yw $2.2$ yn y rhanbarth critigol.`, R`For two-tailed $1\%$, the critical value is $2.576$. $2.2$ isn't in the critical region.`]], [R`$0.5\%$ ym mhob cynffon.`, R`$0.5\%$ in each tail.`],
        { tbl: { h: [["Lefel", "Level"], ["Cynffonnau", "Tails"], R`$z$`], r: [[R`$1\%$`, "2", "2.2"]] } })
    ]
  });

  P("corrtest", {
    q: [
      mc(2, 2, [R`Mae $n = 10$ a $r = 0.72$. Mewn prawf un gynffon $5\%$ o $H_1: \rho > 0$, y gwerth critigol yw $0.5494$. Beth yw'r casgliad?`, R`$n = 10$ and $r = 0.72$. In a one-tailed $5\%$ test of $H_1: \rho > 0$, the critical value is $0.5494$. What is the conclusion?`],
        [["Gwrthod $H_0$: mae tystiolaeth o gydberthyniad positif", "Reject $H_0$: there is evidence of positive correlation"], ["Peidio â gwrthod $H_0$", "Do not reject $H_0$"], ["Mae $\\rho = 0.72$", "$\\rho = 0.72$"], ["Mae $x$ yn achosi $y$", "$x$ causes $y$"]],
        [[R`$0.72 > 0.5494$, felly gwrthod $H_0$.`, R`$0.72 > 0.5494$, so reject $H_0$.`]], [R`Cymharwch $r$ â'r gwerth critigol.`, R`Compare $r$ with the critical value.`]),
      mc(1, 1, [R`Mae ymchwilydd yn credu bod cydberthyniad positif rhwng oriau adolygu a marciau. Pa ragdybiaethau?`, R`A researcher believes there is positive correlation between revision hours and marks. Which hypotheses?`],
        [[R`$H_0: \rho = 0$, $H_1: \rho > 0$`, R`$H_0: \rho = 0$, $H_1: \rho > 0$`], [R`$H_0: \rho > 0$, $H_1: \rho = 0$`, R`$H_0: \rho > 0$, $H_1: \rho = 0$`], [R`$H_0: r = 0$, $H_1: r > 0$`, R`$H_0: r = 0$, $H_1: r > 0$`], [R`$H_0: \rho = 1$, $H_1: \rho < 1$`, R`$H_0: \rho = 1$, $H_1: \rho < 1$`]],
        [[R`Mae'r rhagdybiaethau am $\rho$ (y boblogaeth), nid $r$ (y sampl).`, R`The hypotheses are about $\rho$ (the population), not $r$ (the sample).`]], [R`$\rho$ yw cydberthyniad y boblogaeth.`, R`$\rho$ is the population correlation.`]),
      mc(2, 2, [R`Mae $n = 12$ a $r = -0.55$. Mewn prawf dwy gynffon $5\%$, y gwerth critigol yw $0.5760$. Beth yw'r casgliad?`, R`$n = 12$ and $r = -0.55$. In a two-tailed $5\%$ test, the critical value is $0.5760$. What is the conclusion?`],
        [["Peidio â gwrthod $H_0$: dim tystiolaeth o gydberthyniad", "Do not reject $H_0$: no evidence of correlation"], ["Gwrthod $H_0$: cydberthyniad negatif", "Reject $H_0$: negative correlation"], ["Gwrthod $H_0$ gan fod $r$ yn negatif", "Reject $H_0$ because $r$ is negative"], ["Mae $\\rho = 0$", "$\\rho = 0$"]],
        [[R`$0.55 < 0.5760$, felly nid yw'n arwyddocaol. (Nid yw hyn yn profi bod $\rho = 0$.)`, R`$0.55 < 0.5760$, so it isn't significant. (This doesn't prove $\rho = 0$.)`]], [R`Cymharwch faint $r$.`, R`Compare the size of $r$.`])
    ],
    c: [
      ["Prawf cydberthyniad", "Correlation test", R`Profi a yw cydberthyniad y boblogaeth $\rho$ yn wahanol i $0$.`, R`Test whether the population correlation $\rho$ is different from $0$.`],
      ["Rhagdybiaeth nwl", "Null hypothesis", R`$H_0: \rho = 0$`, R`$H_0: \rho = 0$`],
      ["Rhagdybiaeth arall", "Alternative hypothesis", R`$H_1: \rho > 0$, $\rho < 0$ (un gynffon) neu $\rho \ne 0$ (dwy gynffon).`, R`$H_1: \rho > 0$, $\rho < 0$ (one-tailed) or $\rho \ne 0$ (two-tailed).`],
      ["Gwerth critigol", "Critical value", R`O'r tablau, yn dibynnu ar $n$, y lefel arwyddocâd a nifer y cynffonnau.`, R`From the tables, depending on $n$, the significance level and the number of tails.`],
      ["Penderfyniad", "Decision", R`Gwrthod $H_0$ os yw $|r|$ yn fwy na'r gwerth critigol (a'r arwydd cywir ar gyfer un gynffon).`, R`Reject $H_0$ if $|r|$ is greater than the critical value (with the right sign for one tail).`],
      ["Effaith $n$", "Effect of $n$", "Mae'r gwerth critigol yn lleihau wrth i $n$ gynyddu.", "The critical value gets smaller as $n$ increases."],
      ["Tybiaeth", "Assumption", "Mae'r data'n dod o ddosraniad normal deu-newidyn.", "The data come from a bivariate normal distribution."],
      ["$r$ a $\\rho$", "$r$ and $\\rho$", R`$r$: PMCC y sampl. $\rho$: cydberthyniad y boblogaeth.`, R`$r$: the sample PMCC. $\rho$: the population correlation.`],
      ["Arwyddocaol ond gwan", "Significant but weak", R`Gyda $n$ mawr, gall $r$ bach fod yn arwyddocaol.`, R`With a large $n$, a small $r$ can be significant.`],
      ["Casgliad mewn cyd-destun", "Conclusion in context", "E.e. 'mae tystiolaeth o gydberthyniad positif rhwng oriau adolygu a marciau'.", "E.g. 'there is evidence of positive correlation between revision hours and marks'."]
    ],
    d: [
      mc(1, 1, [R`Mae'r diagram gwasgariad yn dangos $8$ pwynt gyda $r = 0.81$. Gwerth critigol un gynffon $5\%$ ar gyfer $n = 8$ yw $0.6215$. Beth yw'r casgliad ar gyfer $H_1: \rho > 0$?`, R`The scatter diagram shows $8$ points with $r = 0.81$. The one-tailed $5\%$ critical value for $n = 8$ is $0.6215$. What is the conclusion for $H_1: \rho > 0$?`],
        [["Gwrthod $H_0$: tystiolaeth o gydberthyniad positif", "Reject $H_0$: evidence of positive correlation"], ["Peidio â gwrthod $H_0$", "Do not reject $H_0$"], ["Mae'r cydberthyniad yn berffaith", "The correlation is perfect"], ["Mae angen prawf dwy gynffon", "A two-tailed test is needed"]],
        [[R`$0.81 > 0.6215$: gwrthod $H_0$.`, R`$0.81 > 0.6215$: reject $H_0$.`]], [R`Cymharwch.`, R`Compare.`],
        { g: GR({ x: [0, 10], y: [0, 10], xt: 1, yt: 1, pts: [[1, 2.2], [2, 2.0], [3, 4.1], [4, 3.6], [5, 5.8], [6, 4.9], [7, 7.4], [8, 6.6]].map(([x, y]) => [x, y, "", 0]) }) }),
      { d: 1, m: 1, q: [R`Defnyddiwch y tabl o werthoedd critigol (un gynffon $5\%$) i ddarganfod y gwerth critigol ar gyfer $n = 15$.`, R`Use the table of critical values (one-tailed $5\%$) to find the critical value for $n = 15$.`],
        tbl: { h: [R`$n$`, "8", "10", "12", "15", "20"], r: [[["Gwerth critigol", "Critical value"], "0.6215", "0.5494", "0.4973", "0.4409", "0.3783"]] }, a: [["", 0.4409, 0.00005]], h: [R`Darllenwch y golofn $n = 15$.`, R`Read the $n = 15$ column.`], s: [R`$0.4409$`] },
      mc(2, 1, [R`Mae'r tabl yn dangos gwerthoedd critigol dwy gynffon $5\%$. Mae $n = 20$ a $r = 0.42$. Beth yw'r casgliad?`, R`The table shows two-tailed $5\%$ critical values. $n = 20$ and $r = 0.42$. What is the conclusion?`],
        [["Peidio â gwrthod $H_0$: $0.42 < 0.4438$", "Do not reject $H_0$: $0.42 < 0.4438$"], ["Gwrthod $H_0$: $0.42 > 0.3783$", "Reject $H_0$: $0.42 > 0.3783$"], ["Gwrthod $H_0$: $0.42 > 0$", "Reject $H_0$: $0.42 > 0$"], ["Ni ellir penderfynu", "You can't decide"]],
        [[R`Dwy gynffon: defnyddiwch $0.4438$. Mae $0.42$ yn llai, felly dim tystiolaeth o gydberthyniad.`, R`Two-tailed: use $0.4438$. $0.42$ is smaller, so no evidence of correlation.`]], [R`Pa res?`, R`Which row?`],
        { tbl: { h: [R`$n$`, "10", "12", "15", "20"], r: [[[R`Un gynffon $5\%$`, R`One-tail $5\%$`], "0.5494", "0.4973", "0.4409", "0.3783"], [[R`Dwy gynffon $5\%$`, R`Two-tail $5\%$`], "0.6319", "0.5760", "0.5140", "0.4438"]] } }),
      mc(2, 1, [R`Mae'r diagram gwasgariad yn dangos $10$ pwynt. Mae $r = -0.68$. Ar gyfer $H_1: \rho < 0$ (un gynffon $5\%$, gwerth critigol $0.5494$), beth yw'r casgliad?`, R`The scatter diagram shows $10$ points. $r = -0.68$. For $H_1: \rho < 0$ (one-tailed $5\%$, critical value $0.5494$), what is the conclusion?`],
        [["Gwrthod $H_0$: tystiolaeth o gydberthyniad negatif", "Reject $H_0$: evidence of negative correlation"], ["Peidio â gwrthod $H_0$", "Do not reject $H_0$"], ["Gwrthod $H_0$: cydberthyniad positif", "Reject $H_0$: positive correlation"], ["Mae $r$ yn rhy fach", "$r$ is too small"]],
        [[R`$r = -0.68 < -0.5494$: gwrthod $H_0$.`, R`$r = -0.68 < -0.5494$: reject $H_0$.`]], [R`Cymharwch $-0.68$ â $-0.5494$.`, R`Compare $-0.68$ with $-0.5494$.`],
        { g: GR({ x: [0, 11], y: [0, 10], xt: 1, yt: 1, pts: [[1, 8.2], [2, 8.8], [3, 6.4], [4, 7.6], [5, 5.1], [6, 6.6], [7, 4.2], [8, 5.9], [9, 3.4], [10, 4.6]].map(([x, y]) => [x, y, "", 0]) }) }),
      mc(3, 1, [R`Mae'r tabl yn dangos dwy astudiaeth. Pam mae astudiaeth Q yn arwyddocaol er bod ei $r$ yn llai?`, R`The table shows two studies. Why is study Q significant even though its $r$ is smaller?`],
        [["Mae $n$ yn fwy, felly mae'r gwerth critigol yn llai", "$n$ is larger, so the critical value is smaller"], ["Mae $r$ llai bob amser yn well", "A smaller $r$ is always better"], ["Mae'n brawf dwy gynffon", "It is a two-tailed test"], ["Mae'r data'n anghywir", "The data are wrong"]],
        [[R`P: $0.55 < 0.5822$ (dim yn arwyddocaol). Q: $0.45 > 0.3783$ (arwyddocaol). Mae mwy o ddata'n rhoi gwerth critigol llai.`, R`P: $0.55 < 0.5822$ (not significant). Q: $0.45 > 0.3783$ (significant). More data gives a smaller critical value.`]], [R`Cymharwch bob $r$ â'i werth critigol.`, R`Compare each $r$ with its critical value.`],
        { tbl: { h: [["Astudiaeth", "Study"], R`$n$`, R`$r$`, [R`Gwerth critigol ($5\%$, un gynffon)`, R`Critical value ($5\%$, one-tail)`]], r: [["P", "9", "0.55", "0.5822"], ["Q", "20", "0.45", "0.3783"]] } })
    ]
  });

  const tide = (t) => 5 + 3 * Math.sin(30 * t * deg);
  P("trigcontext", {
    q: [
      { m: 2, q: [R`Mae dyfnder y dŵr mewn harbwr yn $h = 5 + 3\sin(30t)°$ metr, $t$ oriau ar ôl hanner nos. Darganfyddwch y dyfnder mwyaf a lleiaf.`, R`The depth of water in a harbour is $h = 5 + 3\sin(30t)°$ metres, $t$ hours after midnight. Find the greatest and least depths.`], a: [["Mwyaf / greatest (m)", 8, 0.01], ["Lleiaf / least (m)", 2, 0.01]], h: [R`$-1 \le \sin \le 1$`, R`$-1 \le \sin \le 1$`], s: [R`$5 + 3 = 8$ m, $5 - 3 = 2$ m`] },
      { m: 1, q: [R`Ar gyfer $h = 5 + 3\sin(30t)°$, beth yw'r cyfnod mewn oriau?`, R`For $h = 5 + 3\sin(30t)°$, what is the period in hours?`], a: [["h", 12, 0.01]], h: [R`$\dfrac{360}{30}$`, R`$\dfrac{360}{30}$`], s: [R`$\dfrac{360}{30} = 12$ awr / hours`] },
      { m: 1, q: [R`Ar gyfer $h = 5 + 3\sin(30t)°$, darganfyddwch $h$ pan $t = 1$.`, R`For $h = 5 + 3\sin(30t)°$, find $h$ when $t = 1$.`], a: [["m", 6.5, 0.01]], h: [R`$\sin 30° = 0.5$`, R`$\sin 30° = 0.5$`], s: [R`$5 + 3(0.5) = 6.5$ m`] },
      { m: 2, q: [R`Ar gyfer $h = 5 + 3\sin(30t)°$, pryd mae'r dyfnder mwyaf yn digwydd gyntaf?`, R`For $h = 5 + 3\sin(30t)°$, when does the greatest depth first occur?`], a: [["$t$ / h", 3, 0.01]], h: [R`$\sin(30t)° = 1$`, R`$\sin(30t)° = 1$`], s: [R`$30t = 90 \Rightarrow t = 3$`] }
    ],
    c: [
      ["Modelu cyfnodol", "Periodic modelling", R`$y = a + b\sin(ct + d)$: llanw, olwynion mawr, tymheredd.`, R`$y = a + b\sin(ct + d)$: tides, big wheels, temperature.`],
      ["Osgled", "Amplitude", R`$|b|$: hanner y gwahaniaeth rhwng y mwyaf a'r lleiaf.`, R`$|b|$: half the difference between the greatest and least.`],
      ["Llinell ganol", "Centre line", R`$a$: cyfartaledd y mwyaf a'r lleiaf.`, R`$a$: the average of the greatest and least.`],
      ["Cyfnod (graddau)", "Period (degrees)", R`$\dfrac{360°}{c}$`, R`$\dfrac{360°}{c}$`],
      ["Cyfnod (radianau)", "Period (radians)", R`$\dfrac{2\pi}{c}$`, R`$\dfrac{2\pi}{c}$`],
      ["Gwerth mwyaf a lleiaf", "Greatest and least value", R`$a + |b|$ ac $a - |b|$.`, R`$a + |b|$ and $a - |b|$.`],
      ["Olwyn fawr", "Big wheel", R`$h = a - r\cos(\omega t)$ os yw'n dechrau ar y gwaelod.`, R`$h = a - r\cos(\omega t)$ if it starts at the bottom.`],
      ["Datrys mewn cyd-destun", "Solving in context", "Darganfod pob datrysiad yn yr amrediad amser, nid dim ond yr un cyntaf.", "Find every solution in the time range, not just the first."],
      ["Ffurf $R\\sin(x + \\alpha)$ mewn cyd-destun", "$R\\sin(x + \\alpha)$ form in context", R`Mae $R$ yn rhoi'r osgled a'r gwerth mwyaf yn uniongyrchol.`, R`$R$ gives the amplitude and greatest value directly.`],
      ["Cyfyngiadau model", "Model limitations", "Mae'r patrwm yn tybio bod y cylch yn ailadrodd yn union; gall amodau go iawn newid.", "The pattern assumes the cycle repeats exactly; real conditions can change."]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r graff yn dangos $h = 5 + 3\sin(30t)°$ (dyfnder y llanw). Pryd mae'r dyfnder lleiaf yn digwydd, a beth ydyw?`, R`The graph shows $h = 5 + 3\sin(30t)°$ (tide depth). When does the least depth occur, and what is it?`],
        g: GR({ x: [0, 25], y: [0, 9.5], xt: 3, yt: 1, xl: "t / h", yl: "h / m", fns: [{ f: tide, to: 24 }], pts: [[9, 2, "", 1], [3, 8, "", 9]] }), a: [["$t$ / h", 9, 0.01], ["$h$ / m", 2, 0.01]], h: [R`$\sin(30t)° = -1$`, R`$\sin(30t)° = -1$`], s: [R`$30t = 270 \Rightarrow t = 9$`, R`$h = 5 - 3 = 2$ m`] },
      { d: 2, m: 2, q: [R`Mae uchder cerbyd ar olwyn fawr yn $h = 11 - 10\cos(12t)°$ metr, $t$ mewn eiliadau, fel yn y graff. Darganfyddwch y cyfnod a'r uchder mwyaf.`, R`The height of a car on a big wheel is $h = 11 - 10\cos(12t)°$ metres, $t$ in seconds, as in the graph. Find the period and the greatest height.`],
        g: GR({ x: [0, 65], y: [0, 24], xt: 5, yt: 2, xl: "t / s", yl: "h / m", fns: [{ f: (t) => 11 - 10 * Math.cos(12 * t * deg), to: 60 }], pts: [[15, 21, "", 1]] }), a: [["s", 30, 0.01], ["m", 21, 0.01]], h: [R`$\dfrac{360}{12}$; $\cos = -1$.`, R`$\dfrac{360}{12}$; $\cos = -1$.`], s: [R`Cyfnod / period $= 30$ s`, R`Mwyaf / greatest $= 11 + 10 = 21$ m`] },
      { d: 1, m: 1, q: [R`Mae'r tabl yn dangos model tymheredd $T = 12 - 6\cos(30m)°$ ar gyfer mis $m$. Darganfyddwch $T$ pan $m = 6$.`, R`The table shows a temperature model $T = 12 - 6\cos(30m)°$ for month $m$. Find $T$ when $m = 6$.`],
        tbl: { h: [R`$m$`, "0", "3", "6", "9"], r: [[R`$T$ / °C`, "6", "12", "?", "12"]] }, a: [["°C", 18, 0.01]], h: [R`$\cos 180° = -1$`, R`$\cos 180° = -1$`], s: [R`$12 - 6(-1) = 18$ °C`] },
      { d: 2, m: 3, q: [R`Mae'r graff yn dangos $h = 5 + 3\sin(30t)°$ ac $h = 6.5$ ar gyfer $0 \le t \le 12$. Darganfyddwch y ddau amser pan mae $h = 6.5$.`, R`The graph shows $h = 5 + 3\sin(30t)°$ and $h = 6.5$ for $0 \le t \le 12$. Find the two times when $h = 6.5$.`],
        g: GR({ x: [0, 13], y: [0, 9.5], xt: 1, yt: 1, xl: "t / h", yl: "h / m", fns: [{ f: tide, to: 12, c: 0 }, { f: () => 6.5, to: 12, c: 1, dash: 1 }], pts: [[1, 6.5, "", 9], [5, 6.5, "", 9]] }), a: [["$t$", 1, 0.01], ["$t$", 5, 0.01]], u: 1,
        h: [R`$\sin(30t)° = 0.5$`, R`$\sin(30t)° = 0.5$`], s: [R`$30t = 30°$ neu / or $150°$`, R`$t = 1$ neu / or $t = 5$`] },
      mc(1, 1, [R`Yn y model $h = 5 + 3\sin(30t)°$ a ddangosir, beth mae'r $3$ yn ei gynrychioli?`, R`In the model $h = 5 + 3\sin(30t)°$ shown, what does the $3$ represent?`],
        [["Yr osgled: mae'r dyfnder yn amrywio 3 m uwchben ac islaw 5 m", "The amplitude: the depth varies 3 m above and below 5 m"], ["Y cyfnod", "The period"], ["Y dyfnder lleiaf", "The least depth"], ["Yr amser i'r llanw uchel", "The time to high tide"]],
        [[R`Mae $3$ yn lluosi $\sin$, felly dyma'r osgled.`, R`$3$ multiplies $\sin$, so it is the amplitude.`]], [R`Beth sy'n lluosi'r ffwythiant trig?`, R`What multiplies the trig function?`],
        { g: GR({ x: [0, 13], y: [0, 9.5], xt: 1, yt: 1, xl: "t / h", yl: "h / m", fns: [{ f: tide, to: 12 }, { f: () => 5, to: 12, c: 3, dash: 1 }], lines: [[3, 5, 3, 8, 1, "arrow"]], txt: [[3.3, 6.5, "3", 1, "start"]] }) })
    ]
  });

  P("formde", {
    q: [
      mc(1, 1, [R`Mae cyfradd newid poblogaeth $P$ mewn cyfrannedd â $P$. Pa hafaliad differol?`, R`The rate of change of a population $P$ is proportional to $P$. Which differential equation?`],
        [[R`$\dfrac{dP}{dt} = kP$`, R`$\dfrac{dP}{dt} = kP$`], [R`$\dfrac{dP}{dt} = k$`, R`$\dfrac{dP}{dt} = k$`], [R`$P = kt$`, R`$P = kt$`], [R`$\dfrac{dt}{dP} = kP$`, R`$\dfrac{dt}{dP} = kP$`]],
        [[R`"Cyfradd newid $P$" yw $\dfrac{dP}{dt}$; "mewn cyfrannedd â $P$" yw $kP$.`, R`"Rate of change of $P$" is $\dfrac{dP}{dt}$; "proportional to $P$" is $kP$.`]], [R`Cyfradd o ran amser.`, R`Rate with respect to time.`]),
      mc(2, 1, [R`Mae paned yn oeri mewn ystafell ar $20$°C ar gyfradd mewn cyfrannedd â'r gwahaniaeth tymheredd. Pa hafaliad?`, R`A cup of tea cools in a room at $20$°C at a rate proportional to the temperature difference. Which equation?`],
        [[R`$\dfrac{d\theta}{dt} = -k(\theta - 20)$`, R`$\dfrac{d\theta}{dt} = -k(\theta - 20)$`], [R`$\dfrac{d\theta}{dt} = k(\theta - 20)$`, R`$\dfrac{d\theta}{dt} = k(\theta - 20)$`], [R`$\dfrac{d\theta}{dt} = -k\theta$`, R`$\dfrac{d\theta}{dt} = -k\theta$`], [R`$\dfrac{d\theta}{dt} = -20k$`, R`$\dfrac{d\theta}{dt} = -20k$`]],
        [[R`Mae'n oeri, felly mae'r gyfradd yn negatif ($k > 0$), ac mae'n dibynnu ar $\theta - 20$.`, R`It is cooling, so the rate is negative ($k > 0$), and it depends on $\theta - 20$.`]], [R`Arwydd: oeri.`, R`Sign: cooling.`]),
      { m: 1, q: [R`Mae $\dfrac{dP}{dt} = 0.05P$. Darganfyddwch gyfradd y twf pan $P = 200$.`, R`$\dfrac{dP}{dt} = 0.05P$. Find the rate of growth when $P = 200$.`], a: [["", 10, 0.01]], h: [R`Amnewidiwch.`, R`Substitute.`], s: [R`$0.05 \times 200 = 10$`] }
    ],
    c: [
      ["Cyfradd newid", "Rate of change", R`$\dfrac{dy}{dt}$: pa mor gyflym mae $y$ yn newid gydag amser.`, R`$\dfrac{dy}{dt}$: how fast $y$ changes with time.`],
      ["Mewn cyfrannedd â", "Proportional to", R`"Mewn cyfrannedd â $y$" → $ky$.`, R`"Proportional to $y$" → $ky$.`],
      ["Mewn cyfrannedd gwrthdro â", "Inversely proportional to", R`$\dfrac{k}{y}$`, R`$\dfrac{k}{y}$`],
      ["Lleihau", "Decreasing", R`Rhoi arwydd minws: $\dfrac{dy}{dt} = -ky$ gyda $k > 0$.`, R`Use a minus sign: $\dfrac{dy}{dt} = -ky$ with $k > 0$.`],
      ["Twf esbonyddol", "Exponential growth", R`$\dfrac{dP}{dt} = kP$`, R`$\dfrac{dP}{dt} = kP$`],
      ["Deddf oeri Newton", "Newton's law of cooling", R`$\dfrac{d\theta}{dt} = -k(\theta - \theta_0)$`, R`$\dfrac{d\theta}{dt} = -k(\theta - \theta_0)$`],
      ["Cyfraddau cysylltiedig", "Connected rates", R`$\dfrac{dV}{dt} = \dfrac{dV}{dr} \times \dfrac{dr}{dt}$`, R`$\dfrac{dV}{dt} = \dfrac{dV}{dr} \times \dfrac{dr}{dt}$`],
      ["Silindr", "Cylinder", R`$V = \pi r^2 h$, felly $\dfrac{dV}{dt} = \pi r^2\dfrac{dh}{dt}$ ($r$ cyson).`, R`$V = \pi r^2 h$, so $\dfrac{dV}{dt} = \pi r^2\dfrac{dh}{dt}$ ($r$ constant).`],
      ["Sffêr", "Sphere", R`$V = \tfrac{4}{3}\pi r^3$, $\dfrac{dV}{dr} = 4\pi r^2$.`, R`$V = \tfrac{4}{3}\pi r^3$, $\dfrac{dV}{dr} = 4\pi r^2$.`],
      ["Darganfod $k$", "Finding $k$", "Amnewid gwerthoedd a roddir o'r gyfradd a'r newidyn.", "Substitute given values of the rate and the variable."]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r graff yn dangos twf poblogaeth sy'n bodloni $\dfrac{dP}{dt} = kP$, gyda'r tangiad ar $P = 100$ â graddiant $5$. Darganfyddwch $k$.`, R`The graph shows a population growing with $\dfrac{dP}{dt} = kP$, with the tangent at $P = 100$ having gradient $5$. Find $k$.`],
        g: GR({ x: [0, 32], y: [0, 450], xt: 5, yt: 50, xl: "t", yl: "P", fns: [{ f: (t) => 100 * Math.exp(0.05 * t), to: 30, c: 0 }, { f: (t) => 100 + 5 * t, from: -0, to: 20, c: 1, dash: 1 }], pts: [[0, 100, "(0, 100)", 9]] }), a: [["$k =$", 0.05, 0.0005]],
        h: [R`$5 = k \times 100$`, R`$5 = k \times 100$`], s: [R`$k = 0.05$`] },
      { d: 1, m: 1, q: [R`Mae dŵr yn gollwng o danc gyda $\dfrac{dV}{dt} = -kV$. Defnyddiwch y tabl i ddarganfod $k$.`, R`Water leaks from a tank with $\dfrac{dV}{dt} = -kV$. Use the table to find $k$.`],
        tbl: { h: [R`$V$ / L`, R`$\dfrac{dV}{dt}$ / L min$^{-1}$`], r: [["50", "−2"]] }, a: [["$k =$", 0.04, 0.0005]], h: [R`$-2 = -k(50)$`, R`$-2 = -k(50)$`], s: [R`$k = \dfrac{2}{50} = 0.04$`] },
      mc(2, 1, [R`Mae'r graff yn dangos tymheredd $\theta$ diod boeth dros amser. Pa hafaliad differol sy'n ei fodelu orau?`, R`The graph shows the temperature $\theta$ of a hot drink over time. Which differential equation models it best?`],
        [[R`$\dfrac{d\theta}{dt} = -k(\theta - 20)$`, R`$\dfrac{d\theta}{dt} = -k(\theta - 20)$`], [R`$\dfrac{d\theta}{dt} = -k$`, R`$\dfrac{d\theta}{dt} = -k$`], [R`$\dfrac{d\theta}{dt} = k\theta$`, R`$\dfrac{d\theta}{dt} = k\theta$`], [R`$\dfrac{d\theta}{dt} = -k\theta^2$`, R`$\dfrac{d\theta}{dt} = -k\theta^2$`]],
        [[R`Mae'r gromlin yn agosáu at $20$ ac yn arafu: mae'r gyfradd mewn cyfrannedd â $\theta - 20$.`, R`The curve approaches $20$ and slows down: the rate is proportional to $\theta - 20$.`]], [R`At ba werth mae'n tueddu?`, R`What value does it tend to?`],
        { g: GR({ x: [0, 65], y: [0, 95], xt: 10, yt: 10, xl: "t / min", yl: "θ / °C", fns: [{ f: (t) => 20 + 60 * Math.exp(-0.06 * t), to: 60, c: 0 }, { f: () => 20, to: 60, c: 3, dash: 1 }] }) }),
      { d: 2, m: 2, q: [R`Mae dŵr yn llifo i silindr radiws $5$ cm ar $10$ cm$^3$ s$^{-1}$, fel yn y diagram. Darganfyddwch gyfradd codi'r dŵr $\dfrac{dh}{dt}$ (3 lle degol).`, R`Water flows into a cylinder of radius $5$ cm at $10$ cm$^3$ s$^{-1}$, as in the diagram. Find the rate the water rises $\dfrac{dh}{dt}$ (3 decimal places).`],
        g: { x: [-4, 4], y: [-0.5, 6.5], equal: 1, axes: 0, fixed: 1, polys: [[[[-2.5, 0], [2.5, 0], [2.5, 3], [-2.5, 3]], 2, 0.3]], lines: [[-2.5, 0, -2.5, 6, 9], [2.5, 0, 2.5, 6, 9], [-2.5, 0, 2.5, 0, 9], [0, 0.3, 2.5, 0.3, 3, "dash"], arrow(0, 6.4, 0, 4.2, 2), [3, 0, 3, 3, 3, "dash"]], txt: [[1.25, 0.65, "5 cm", 3], [3.2, 1.5, "h", 3, "start"], [0.3, 5.5, "10 cm³ s⁻¹", 2, "start"]] },
        a: [["cm s$^{-1}$", 0.127, 0.0005]], h: [R`$\dfrac{dV}{dt} = \pi r^2\dfrac{dh}{dt}$`, R`$\dfrac{dV}{dt} = \pi r^2\dfrac{dh}{dt}$`], s: [R`$\dfrac{dh}{dt} = \dfrac{10}{25\pi} = 0.127$ cm s$^{-1}$`] },
      { d: 3, m: 3, q: [R`Mae balŵn sfferig yn cael ei chwythu ar $20$ cm$^3$ s$^{-1}$. Darganfyddwch $\dfrac{dr}{dt}$ pan $r = 5$ cm (4 lle degol).`, R`A spherical balloon is inflated at $20$ cm$^3$ s$^{-1}$. Find $\dfrac{dr}{dt}$ when $r = 5$ cm (4 decimal places).`],
        g: { x: [-4, 4], y: [-3.5, 3.5], equal: 1, axes: 0, fixed: 1, par: [{ p: (t) => [3 * Math.cos(t), 3 * Math.sin(t)], t: [0, 2 * PI], c: 1 }, { p: (t) => [3 * Math.cos(t), 0.8 * Math.sin(t)], t: [PI, 2 * PI], c: 3 }], lines: [[0, 0, 3, 0, 9]], txt: [[1.5, 0.35, "r = 5 cm", 9]] },
        a: [["cm s$^{-1}$", 0.0637, 0.00005]], h: [R`$\dfrac{dV}{dr} = 4\pi r^2$`, R`$\dfrac{dV}{dr} = 4\pi r^2$`], s: [R`$\dfrac{dr}{dt} = \dfrac{20}{4\pi(25)} = \dfrac{1}{5\pi} = 0.0637$ cm s$^{-1}$`] }
    ]
  });

  P("diffeq", {
    q: [
      { m: 2, q: [R`Mae $\dfrac{dy}{dx} = 2x$ ac $y = 3$ pan $x = 0$. Darganfyddwch $y$ pan $x = 2$.`, R`$\dfrac{dy}{dx} = 2x$ and $y = 3$ when $x = 0$. Find $y$ when $x = 2$.`], a: [["$y$", 7, 0.01]], h: [R`Integrwch.`, R`Integrate.`], s: [R`$y = x^2 + 3$`, R`$y(2) = 7$`] },
      { m: 3, q: [R`Mae $\dfrac{dy}{dx} = 3y$ ac $y = 2$ pan $x = 0$. Darganfyddwch $y$ pan $x = 0.5$ (3 lle degol).`, R`$\dfrac{dy}{dx} = 3y$ and $y = 2$ when $x = 0$. Find $y$ when $x = 0.5$ (3 decimal places).`], a: [["$y$", 8.963, 0.0005]], h: [R`Gwahanu newidynnau: $\ln y = 3x + c$.`, R`Separate the variables: $\ln y = 3x + c$.`], s: [R`$y = 2e^{3x}$`, R`$y(0.5) = 2e^{1.5} = 8.963$`] },
      { m: 3, q: [R`Mae $\dfrac{dy}{dx} = \dfrac{y}{x}$ ac $y = 4$ pan $x = 2$. Darganfyddwch $y$ pan $x = 5$.`, R`$\dfrac{dy}{dx} = \dfrac{y}{x}$ and $y = 4$ when $x = 2$. Find $y$ when $x = 5$.`], a: [["$y$", 10, 0.01]], h: [R`$\ln y = \ln x + c \Rightarrow y = Ax$`, R`$\ln y = \ln x + c \Rightarrow y = Ax$`], s: [R`$y = Ax$, $A = 2$`, R`$y(5) = 10$`] }
    ],
    c: [
      ["Gwahanu newidynnau", "Separating the variables", R`$\dfrac{dy}{dx} = f(x)g(y) \Rightarrow \displaystyle\int \dfrac{1}{g(y)}\,dy = \displaystyle\int f(x)\,dx$`, R`$\dfrac{dy}{dx} = f(x)g(y) \Rightarrow \displaystyle\int \dfrac{1}{g(y)}\,dy = \displaystyle\int f(x)\,dx$`],
      ["Datrysiad cyffredinol", "General solution", R`Yn cynnwys cysonyn integru $c$: teulu o gromliniau.`, R`Contains a constant of integration $c$: a family of curves.`],
      ["Datrysiad penodol", "Particular solution", "Defnyddio amod cychwynnol i ddarganfod $c$.", "Use an initial condition to find $c$."],
      [R`$\dfrac{dy}{dx} = ky$`, R`$\dfrac{dy}{dx} = ky$`, R`$y = Ae^{kx}$`, R`$y = Ae^{kx}$`],
      ["Oeri Newton wedi'i ddatrys", "Newton cooling solved", R`$\theta = \theta_0 + Ae^{-kt}$`, R`$\theta = \theta_0 + Ae^{-kt}$`],
      ["Cysonyn fel $\\ln A$", "Constant as $\\ln A$", R`Ysgrifennu $+\ln A$ yn lle $+c$ i symleiddio i $y = Ae^{\ldots}$.`, R`Write $+\ln A$ instead of $+c$ to simplify to $y = Ae^{\ldots}$.`],
      ["Hanner oes", "Half-life", R`Ar gyfer $y = Ae^{-kt}$: $t_{1/2} = \dfrac{\ln 2}{k}$.`, R`For $y = Ae^{-kt}$: $t_{1/2} = \dfrac{\ln 2}{k}$.`],
      ["Ymddygiad tymor hir", "Long-term behaviour", R`Gadael $t \to \infty$: e.e. $e^{-kt} \to 0$.`, R`Let $t \to \infty$: e.g. $e^{-kt} \to 0$.`],
      ["Gwirio datrysiad", "Checking a solution", "Differu'r datrysiad a'i amnewid yn ôl yn yr hafaliad.", "Differentiate the solution and substitute it back into the equation."],
      ["Ffracsiynau rhannol mewn hafaliadau differol", "Partial fractions in differential equations", R`E.e. $\displaystyle\int \dfrac{1}{y(1 - y)}\,dy$ ar gyfer twf logistig.`, R`E.g. $\displaystyle\int \dfrac{1}{y(1 - y)}\,dy$ for logistic growth.`]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r graff yn dangos $P = 100e^{0.2t}$, datrysiad $\dfrac{dP}{dt} = 0.2P$. Darganfyddwch $P$ pan $t = 5$ (2 le degol).`, R`The graph shows $P = 100e^{0.2t}$, the solution of $\dfrac{dP}{dt} = 0.2P$. Find $P$ when $t = 5$ (2 decimal places).`],
        g: GR({ x: [0, 8.5], y: [0, 520], xt: 1, yt: 50, xl: "t", yl: "P", fns: [{ f: (t) => 100 * Math.exp(0.2 * t), to: 8 }], pts: [[5, 100 * Math.E, "", 1]] }), a: [["$P$", 271.83, 0.01]], h: [R`$100e^{1}$`, R`$100e^{1}$`], s: [R`$P = 100e = 271.83$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $\theta = 20 + 60e^{-0.1t}$. Darganfyddwch pryd mae $\theta = 50$ (2 le degol).`, R`The graph shows $\theta = 20 + 60e^{-0.1t}$. Find when $\theta = 50$ (2 decimal places).`],
        g: GR({ x: [0, 42], y: [0, 90], xt: 5, yt: 10, xl: "t / min", yl: "θ / °C", fns: [{ f: (t) => 20 + 60 * Math.exp(-0.1 * t), to: 40, c: 0 }, { f: () => 50, to: 40, c: 1, dash: 1 }, { f: () => 20, to: 40, c: 3, dash: 1 }], pts: [[10 * Math.LN2, 50, "", 9]] }), a: [["$t$", 6.93, 0.005]],
        h: [R`$60e^{-0.1t} = 30$`, R`$60e^{-0.1t} = 30$`], s: [R`$e^{-0.1t} = 0.5 \Rightarrow t = 10\ln 2 = 6.93$ min`] },
      { d: 1, m: 1, q: [R`Mae'r graff yn dangos teulu o ddatrysiadau $y = x^2 + c$ o $\dfrac{dy}{dx} = 2x$. Pa werth $c$ sy'n rhoi'r gromlin goch drwy $(1, 3)$?`, R`The graph shows a family of solutions $y = x^2 + c$ of $\dfrac{dy}{dx} = 2x$. Which value of $c$ gives the red curve through $(1, 3)$?`],
        g: GR({ x: [-2.5, 2.5], y: [-2, 7], xt: 1, yt: 1, fns: [-1, 0, 1, 3].map((c) => ({ f: (x) => x * x + c, c: 3 })).concat([{ f: (x) => x * x + 2, c: 1 }]), pts: [[1, 3, "(1, 3)", 1]] }), a: [["$c =$", 2, 0.01]], h: [R`$3 = 1 + c$`, R`$3 = 1 + c$`], s: [R`$c = 2$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = 8e^{-0.5t}$, datrysiad $\dfrac{dy}{dt} = -0.5y$ gydag $y(0) = 8$. Darganfyddwch yr hanner oes (3 lle degol).`, R`The graph shows $y = 8e^{-0.5t}$, the solution of $\dfrac{dy}{dt} = -0.5y$ with $y(0) = 8$. Find the half-life (3 decimal places).`],
        g: GR({ x: [0, 8.5], y: [0, 9], xt: 1, yt: 1, xl: "t", fns: [{ f: (t) => 8 * Math.exp(-0.5 * t), to: 8 }], lines: [[0, 4, 2 * Math.LN2, 4, 1, "dash"], [2 * Math.LN2, 0, 2 * Math.LN2, 4, 1, "dash"]] }), a: [["", 1.386, 0.0005]],
        h: [R`$e^{-0.5t} = 0.5$`, R`$e^{-0.5t} = 0.5$`], s: [R`$t = \dfrac{\ln 2}{0.5} = 2\ln 2 = 1.386$`] },
      { d: 3, m: 3, q: [R`Mae'r graff yn dangos datrysiad $\dfrac{dy}{dx} = \dfrac{x}{y}$ gydag $y = 3$ pan $x = 0$. Darganfyddwch $y$ pan $x = 4$.`, R`The graph shows the solution of $\dfrac{dy}{dx} = \dfrac{x}{y}$ with $y = 3$ when $x = 0$. Find $y$ when $x = 4$.`],
        g: GR({ x: [-5, 5], y: [0, 7], xt: 1, yt: 1, equal: 1, fns: [{ f: (x) => Math.sqrt(x * x + 9) }], pts: [[0, 3, "(0, 3)", 9], [4, 5, "", 1]] }), a: [["$y$", 5, 0.01]],
        h: [R`$\displaystyle\int y\,dy = \displaystyle\int x\,dx$`, R`$\displaystyle\int y\,dy = \displaystyle\int x\,dx$`], s: [R`$\tfrac{1}{2}y^2 = \tfrac{1}{2}x^2 + c \Rightarrow y^2 = x^2 + 9$`, R`$y = \sqrt{16 + 9} = 5$`] }
    ]
  });

  P("veckin", {
    q: [
      { m: 2, q: [R`Mae $\mathbf{r} = 2t\,\mathbf{i} + t^2\,\mathbf{j}$. Darganfyddwch y buanedd pan $t = 3$ (2 le degol).`, R`$\mathbf{r} = 2t\,\mathbf{i} + t^2\,\mathbf{j}$. Find the speed when $t = 3$ (2 decimal places).`], a: [["m s$^{-1}$", 6.32, 0.005]], h: [R`$\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$`, R`$\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$`], s: [R`$\mathbf{v} = 2\mathbf{i} + 2t\mathbf{j} = 2\mathbf{i} + 6\mathbf{j}$`, R`$\sqrt{40} = 6.32$ m s$^{-1}$`] },
      { m: 2, q: [R`Mae $\mathbf{v} = 3t^2\,\mathbf{i} + 4\,\mathbf{j}$. Darganfyddwch faint y cyflymiad pan $t = 2$.`, R`$\mathbf{v} = 3t^2\,\mathbf{i} + 4\,\mathbf{j}$. Find the magnitude of the acceleration when $t = 2$.`], a: [["m s$^{-2}$", 12, 0.01]], h: [R`$\mathbf{a} = \dfrac{d\mathbf{v}}{dt}$`, R`$\mathbf{a} = \dfrac{d\mathbf{v}}{dt}$`], s: [R`$\mathbf{a} = 6t\,\mathbf{i} = 12\mathbf{i}$`, R`$12$ m s$^{-2}$`] },
      { m: 3, q: [R`Mae gronyn yn dechrau gyda $\mathbf{u} = 2\mathbf{i} + \mathbf{j}$ m s$^{-1}$ a chyflymiad cyson $\mathbf{a} = \mathbf{i} - 2\mathbf{j}$ m s$^{-2}$. Darganfyddwch ei fuanedd pan $t = 3$ (2 le degol).`, R`A particle starts with $\mathbf{u} = 2\mathbf{i} + \mathbf{j}$ m s$^{-1}$ and constant acceleration $\mathbf{a} = \mathbf{i} - 2\mathbf{j}$ m s$^{-2}$. Find its speed when $t = 3$ (2 decimal places).`], a: [["m s$^{-1}$", 7.07, 0.005]],
        h: [R`$\mathbf{v} = \mathbf{u} + \mathbf{a}t$`, R`$\mathbf{v} = \mathbf{u} + \mathbf{a}t$`], s: [R`$\mathbf{v} = 5\mathbf{i} - 5\mathbf{j}$`, R`$\sqrt{50} = 7.07$ m s$^{-1}$`] }
    ],
    c: [
      ["Fector safle", "Position vector", R`$\mathbf{r}$: safle'r gronyn o'r tarddbwynt.`, R`$\mathbf{r}$: the particle's position from the origin.`],
      ["Cyflymder fel fector", "Velocity as a vector", R`$\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$: differu pob cydran.`, R`$\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$: differentiate each component.`],
      ["Cyflymiad fel fector", "Acceleration as a vector", R`$\mathbf{a} = \dfrac{d\mathbf{v}}{dt}$`, R`$\mathbf{a} = \dfrac{d\mathbf{v}}{dt}$`],
      ["Integru fectorau", "Integrating vectors", R`$\mathbf{v} = \displaystyle\int \mathbf{a}\,dt$ gyda chysonyn fector.`, R`$\mathbf{v} = \displaystyle\int \mathbf{a}\,dt$ with a vector constant.`],
      ["Hafaliadau suvat fector", "Vector suvat", R`$\mathbf{v} = \mathbf{u} + \mathbf{a}t$; $\mathbf{r} = \mathbf{r}_0 + \mathbf{u}t + \tfrac{1}{2}\mathbf{a}t^2$ ($\mathbf{a}$ cyson).`, R`$\mathbf{v} = \mathbf{u} + \mathbf{a}t$; $\mathbf{r} = \mathbf{r}_0 + \mathbf{u}t + \tfrac{1}{2}\mathbf{a}t^2$ ($\mathbf{a}$ constant).`],
      ["Buanedd", "Speed", R`$|\mathbf{v}| = \sqrt{v_x^2 + v_y^2}$`, R`$|\mathbf{v}| = \sqrt{v_x^2 + v_y^2}$`],
      ["Cyfeiriad symud", "Direction of motion", R`Cyfeiriad $\mathbf{v}$, e.e. ongl $\tan^{-1}\dfrac{v_y}{v_x}$ gyda $\mathbf{i}$.`, R`The direction of $\mathbf{v}$, e.g. angle $\tan^{-1}\dfrac{v_y}{v_x}$ with $\mathbf{i}$.`],
      ["Symud yn baralel i fector", "Moving parallel to a vector", R`Mae $\mathbf{v}$ yn lluosrif o'r fector hwnnw.`, R`$\mathbf{v}$ is a multiple of that vector.`],
      ["Dau ronyn yn cyfarfod", "Two particles meeting", R`$\mathbf{r}_A = \mathbf{r}_B$ ar yr un $t$ (y ddwy gydran).`, R`$\mathbf{r}_A = \mathbf{r}_B$ at the same $t$ (both components).`],
      ["Croesi echelin", "Crossing an axis", R`Rhoi'r gydran berthnasol yn hafal i sero.`, R`Set the relevant component to zero.`]
    ],
    d: [
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos llwybr $\mathbf{r} = 2t\,\mathbf{i} + (8 - t^2)\,\mathbf{j}$ ar gyfer $t \ge 0$. Darganfyddwch $t$ a $x$ pan mae'n croesi'r echelin $x$ (2 le degol).`, R`The graph shows the path $\mathbf{r} = 2t\,\mathbf{i} + (8 - t^2)\,\mathbf{j}$ for $t \ge 0$. Find $t$ and $x$ when it crosses the $x$-axis (2 decimal places).`],
        g: GR({ x: [-0.5, 7], y: [-1, 9], xt: 1, yt: 1, equal: 1, par: [{ p: (t) => [2 * t, 8 - t * t], t: [0, 3], c: 0 }], pts: [[0, 8, "t = 0", 9], [2 * Math.sqrt(8), 0, "", 1]] }), a: [["$t$", 2.83, 0.005], ["$x$", 5.66, 0.005]],
        h: [R`$8 - t^2 = 0$`, R`$8 - t^2 = 0$`], s: [R`$t = \sqrt{8} = 2.83$`, R`$x = 2\sqrt{8} = 5.66$`] },
      { d: 2, m: 2, q: [R`Mae $\mathbf{r} = t^2\,\mathbf{i} + 3t\,\mathbf{j}$. Mae'r diagram yn dangos y llwybr a'r cyflymder pan $t = 1$. Darganfyddwch yr ongl rhwng y cyflymder ac $\mathbf{i}$ (1 lle degol).`, R`$\mathbf{r} = t^2\,\mathbf{i} + 3t\,\mathbf{j}$. The diagram shows the path and the velocity when $t = 1$. Find the angle between the velocity and $\mathbf{i}$ (1 decimal place).`],
        g: GR({ x: [-0.5, 6], y: [-0.5, 7.5], xt: 1, yt: 1, equal: 1, par: [{ p: (t) => [t * t, 3 * t], t: [0, 2.3], c: 0 }], lines: [arrow(1, 3, 3, 6, 1), [1, 3, 3, 3, 3, "dash"]], pts: [[1, 3, "", 9]], txt: [[3.1, 6.1, "v", 1, "start"], [1.7, 3.3, "θ", 3]] }), a: [["°", 56.3, 0.05]],
        h: [R`$\mathbf{v} = 2t\,\mathbf{i} + 3\,\mathbf{j}$`, R`$\mathbf{v} = 2t\,\mathbf{i} + 3\,\mathbf{j}$`], s: [R`$\mathbf{v} = 2\mathbf{i} + 3\mathbf{j}$`, R`$\tan^{-1}\dfrac{3}{2} = 56.3°$`] },
      { d: 3, m: 2, q: [R`Mae llongau A a B ar $\mathbf{r}_A = (1 + 2t)\mathbf{i} + 3t\,\mathbf{j}$ ac $\mathbf{r}_B = (7 - t)\mathbf{i} + (2 + 2t)\mathbf{j}$. Mae'r graff yn dangos eu llwybrau. Darganfyddwch yr amser a'r safle lle maent yn cyfarfod.`, R`Ships A and B are at $\mathbf{r}_A = (1 + 2t)\mathbf{i} + 3t\,\mathbf{j}$ and $\mathbf{r}_B = (7 - t)\mathbf{i} + (2 + 2t)\mathbf{j}$. The graph shows their paths. Find the time and position where they meet.`],
        g: GR({ x: [0, 8], y: [-0.5, 9], xt: 1, yt: 1, equal: 1, lines: [[1, 0, 1 + 2 * 2.8, 3 * 2.8, 2], [7, 2, 7 - 2.8, 2 + 2 * 2.8, 1]], pts: [[1, 0, "A", 2], [7, 2, "B", 1], [5, 6, "", 9]] }), a: [["$t$", 2, 0.01], ["$x$", 5, 0.01], ["$y$", 6, 0.01]],
        h: [R`Hafalwch y cydrannau $\mathbf{i}$: $1 + 2t = 7 - t$.`, R`Equate the $\mathbf{i}$ components: $1 + 2t = 7 - t$.`], s: [R`$t = 2$`, R`$\mathbf{j}$: $3(2) = 6 = 2 + 2(2)$ ✓`, R`$(5, 6)$`] },
      { d: 1, m: 2, q: [R`Mae'r tabl yn dangos safle gronyn sy'n symud gyda chyflymder cyson. Darganfyddwch ei gyflymder a'i fuanedd.`, R`The table shows the position of a particle moving with constant velocity. Find its velocity and its speed.`],
        tbl: { h: [R`$t$ / s`, "0", "1", "2"], r: [[R`$\mathbf{r}$ / m`, R`$\mathbf{i} + 2\mathbf{j}$`, R`$4\mathbf{i} + 6\mathbf{j}$`, R`$7\mathbf{i} + 10\mathbf{j}$`]] }, a: [["$v_i$", 3, 0.01], ["$v_j$", 4, 0.01], ["Buanedd / speed", 5, 0.01]], h: [R`Newid mewn safle bob eiliad.`, R`Change in position each second.`], s: [R`$\mathbf{v} = 3\mathbf{i} + 4\mathbf{j}$`, R`$|\mathbf{v}| = 5$ m s$^{-1}$`] },
      { d: 2, m: 3, q: [R`Mae $\mathbf{a} = 6t\,\mathbf{i} - 2\,\mathbf{j}$ ac mae'r gronyn yn dechrau o ddisymudedd. Darganfyddwch ei fuanedd pan $t = 2$ (2 le degol). Mae'r graff yn dangos $\mathbf{v}$ ar $t = 2$.`, R`$\mathbf{a} = 6t\,\mathbf{i} - 2\,\mathbf{j}$ and the particle starts from rest. Find its speed when $t = 2$ (2 decimal places). The graph shows $\mathbf{v}$ at $t = 2$.`],
        g: GR({ x: [-1, 14], y: [-6, 2], xt: 2, yt: 1, equal: 1, lines: [arrow(0, 0, 12, -4, 1)], txt: [[12.2, -3.6, "v", 1, "start"]] }), a: [["m s$^{-1}$", 12.65, 0.005]], h: [R`$\mathbf{v} = 3t^2\,\mathbf{i} - 2t\,\mathbf{j}$`, R`$\mathbf{v} = 3t^2\,\mathbf{i} - 2t\,\mathbf{j}$`],
        s: [R`$\mathbf{v}(2) = 12\mathbf{i} - 4\mathbf{j}$`, R`$\sqrt{160} = 12.65$ m s$^{-1}$`] }
    ]
  });

  const traj = (u, a, extra = {}) => { const ux = u * Math.cos(a * deg), uy = u * Math.sin(a * deg), T2 = 2 * uy / g, Rg = ux * T2, H = uy * uy / (2 * g);
    return GR(Object.assign({ x: [0, Rg * 1.12], y: [0, H * 1.45], xt: 5, yt: 1, xl: "x / m", yl: "y / m", par: [{ p: (t) => [ux * t, uy * t - 4.9 * t * t], t: [0, T2], c: 0 }] }, extra)); };
  P("projectiles", {
    q: [
      { m: 3, q: [R`Mae pêl yn cael ei thaflu'n llorweddol ar $5$ m s$^{-1}$ o uchder $19.6$ m. Darganfyddwch yr amser i daro'r llawr a'r pellter llorweddol.`, R`A ball is thrown horizontally at $5$ m s$^{-1}$ from a height of $19.6$ m. Find the time to hit the ground and the horizontal distance.`], a: [["$t$ / s", 2, 0.01], ["$x$ / m", 10, 0.01]], h: [R`Fertigol: $19.6 = 4.9t^2$.`, R`Vertical: $19.6 = 4.9t^2$.`], s: [R`$t^2 = 4 \Rightarrow t = 2$ s`, R`$x = 5 \times 2 = 10$ m`] },
      { m: 3, q: [R`Mae gronyn yn cael ei daflu ar $20$ m s$^{-1}$ ar $30°$ i'r llorwedd. Darganfyddwch yr amser hedfan a'r uchder mwyaf (2 le degol).`, R`A particle is projected at $20$ m s$^{-1}$ at $30°$ to the horizontal. Find the time of flight and the greatest height (2 decimal places).`], a: [["$t$ / s", 2.04, 0.005], ["$H$ / m", 5.10, 0.005]],
        h: [R`$u_y = 20\sin 30° = 10$.`, R`$u_y = 20\sin 30° = 10$.`], s: [R`$t = \dfrac{2 \times 10}{9.8} = 2.04$ s`, R`$H = \dfrac{10^2}{2 \times 9.8} = 5.10$ m`] },
      { m: 2, q: [R`Mae gronyn yn cael ei daflu ar $14$ m s$^{-1}$ ar $45°$. Darganfyddwch yr amrediad ar dir gwastad.`, R`A particle is projected at $14$ m s$^{-1}$ at $45°$. Find the range on level ground.`], a: [["m", 20, 0.01]], h: [R`$R = \dfrac{u^2\sin 2\theta}{g}$`, R`$R = \dfrac{u^2\sin 2\theta}{g}$`], s: [R`$R = \dfrac{196 \times 1}{9.8} = 20$ m`] }
    ],
    c: [
      ["Model taflegryn", "Projectile model", R`Gronyn, dim gwrthiant aer, $g$ cyson i lawr.`, R`A particle, no air resistance, constant $g$ downwards.`],
      ["Cydrannau cychwynnol", "Initial components", R`$u_x = u\cos\theta$, $u_y = u\sin\theta$.`, R`$u_x = u\cos\theta$, $u_y = u\sin\theta$.`],
      ["Symudiad llorweddol", "Horizontal motion", R`Cyflymder cyson: $x = u\cos\theta \cdot t$.`, R`Constant velocity: $x = u\cos\theta \cdot t$.`],
      ["Symudiad fertigol", "Vertical motion", R`Cyflymiad $-g$: $y = u\sin\theta \cdot t - \tfrac{1}{2}gt^2$.`, R`Acceleration $-g$: $y = u\sin\theta \cdot t - \tfrac{1}{2}gt^2$.`],
      ["Uchder mwyaf", "Greatest height", R`$v_y = 0$: $H = \dfrac{u^2\sin^2\theta}{2g}$.`, R`$v_y = 0$: $H = \dfrac{u^2\sin^2\theta}{2g}$.`],
      ["Amser hedfan", "Time of flight", R`$y = 0$: $T = \dfrac{2u\sin\theta}{g}$.`, R`$y = 0$: $T = \dfrac{2u\sin\theta}{g}$.`],
      ["Amrediad", "Range", R`$R = \dfrac{u^2\sin 2\theta}{g}$; mwyaf pan $\theta = 45°$.`, R`$R = \dfrac{u^2\sin 2\theta}{g}$; greatest when $\theta = 45°$.`],
      ["Hafaliad y llwybr", "Equation of the path", R`$y = x\tan\theta - \dfrac{gx^2}{2u^2\cos^2\theta}$: parabola.`, R`$y = x\tan\theta - \dfrac{gx^2}{2u^2\cos^2\theta}$: a parabola.`],
      ["Buanedd ar amser $t$", "Speed at time $t$", R`$\sqrt{v_x^2 + v_y^2}$ gyda $v_y = u\sin\theta - gt$.`, R`$\sqrt{v_x^2 + v_y^2}$ with $v_y = u\sin\theta - gt$.`],
      ["Ar y pwynt uchaf", "At the highest point", R`Mae'r cyflymder yn llorweddol: buanedd $= u\cos\theta$.`, R`The velocity is horizontal: speed $= u\cos\theta$.`]
    ],
    d: [
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos llwybr gronyn a daflwyd ar $20$ m s$^{-1}$ ar $30°$. Darganfyddwch yr amrediad a'r uchder mwyaf (2 le degol).`, R`The graph shows the path of a particle projected at $20$ m s$^{-1}$ at $30°$. Find the range and the greatest height (2 decimal places).`],
        g: traj(20, 30, { pts: [[17.67, 5.10, "H", 1], [35.35, 0, "R", 1]] }), a: [["$R$ / m", 35.35, 0.01], ["$H$ / m", 5.10, 0.005]], h: [R`$u_x = 10\sqrt{3}$, $u_y = 10$.`, R`$u_x = 10\sqrt{3}$, $u_y = 10$.`],
        s: [R`$T = \dfrac{20}{9.8} = 2.041$ s`, R`$R = 17.32 \times 2.041 = 35.35$ m`, R`$H = \dfrac{100}{19.6} = 5.10$ m`] },
      { d: 2, m: 2, q: [R`Mae carreg yn cael ei thaflu'n llorweddol ar $10$ m s$^{-1}$ o ben clogwyn $30$ m, fel yn y diagram. Darganfyddwch yr amser i daro'r môr a'r pellter o droed y clogwyn (2 le degol).`, R`A stone is thrown horizontally at $10$ m s$^{-1}$ from the top of a $30$ m cliff, as in the diagram. Find the time to hit the sea and the distance from the foot of the cliff (2 decimal places).`],
        g: { x: [-8, 30], y: [-2, 34], axes: 0, fixed: 1, polys: [[[[-8, 0], [0, 0], [0, 30], [-8, 30]], 3, 0.3], [[[0, -2], [30, -2], [30, 0], [0, 0]], 2, 0.25]], par: [{ p: (t) => [10 * t, 30 - 4.9 * t * t], t: [0, Math.sqrt(60 / 9.8)], c: 0 }], lines: [arrow(0, 30, 6, 30, 1), [-2, 0, -2, 30, 3, "dash"]], txt: [[3, 31.8, "10 m s⁻¹", 1], [-2.6, 15, "30 m", 3, "end"]] },
        a: [["$t$ / s", 2.47, 0.005], ["$x$ / m", 24.74, 0.01]], h: [R`$30 = 4.9t^2$`, R`$30 = 4.9t^2$`], s: [R`$t = \sqrt{\dfrac{30}{4.9}} = 2.474$ s`, R`$x = 10 \times 2.474 = 24.74$ m`] },
      { d: 1, m: 2, q: [R`Mae gan bêl gyflymder cychwynnol $(15\mathbf{i} + 20\mathbf{j})$ m s$^{-1}$, fel yn y diagram. Darganfyddwch yr amser i'r pwynt uchaf a'r uchder mwyaf (2 le degol).`, R`A ball has initial velocity $(15\mathbf{i} + 20\mathbf{j})$ m s$^{-1}$, as in the diagram. Find the time to the highest point and the greatest height (2 decimal places).`],
        g: GR({ x: [0, 68], y: [0, 26], xt: 10, yt: 5, xl: "x / m", yl: "y / m", par: [{ p: (t) => [15 * t, 20 * t - 4.9 * t * t], t: [0, 40 / 9.8], c: 0 }], lines: [arrow(0, 0, 7.5, 10, 1)], pts: [[15 * 20 / 9.8, 400 / 19.6, "", 1]], txt: [[8, 10.5, "15i + 20j", 1, "start"]] }),
        a: [["$t$ / s", 2.04, 0.005], ["$H$ / m", 20.41, 0.01]], h: [R`$v_y = 20 - 9.8t = 0$`, R`$v_y = 20 - 9.8t = 0$`], s: [R`$t = \dfrac{20}{9.8} = 2.04$ s`, R`$H = \dfrac{20^2}{19.6} = 20.41$ m`] },
      { d: 3, m: 3, q: [R`Mae'r graff yn dangos llwybr pêl gyda $u_y = 20$ m s$^{-1}$ a'r llinell $y = 15$. Darganfyddwch y ddau amser pan mae'r bêl $15$ m uwchben y llawr (2 le degol).`, R`The graph shows the path of a ball with $u_y = 20$ m s$^{-1}$ and the line $y = 15$. Find the two times when the ball is $15$ m above the ground (2 decimal places).`],
        g: GR({ x: [0, 4.4], y: [0, 26], xt: 0.5, yt: 5, xl: "t / s", yl: "y / m", fns: [{ f: (t) => 20 * t - 4.9 * t * t, to: 40 / 9.8, c: 0 }, { f: () => 15, to: 4.2, c: 1, dash: 1 }], pts: [[0.990, 15, "", 9], [3.091, 15, "", 9]] }),
        a: [["$t$", 0.99, 0.005], ["$t$", 3.09, 0.005]], u: 1, h: [R`$4.9t^2 - 20t + 15 = 0$`, R`$4.9t^2 - 20t + 15 = 0$`], s: [R`$t = \dfrac{20 \pm \sqrt{400 - 294}}{9.8} = \dfrac{20 \pm 10.30}{9.8}$`, R`$t = 0.99$ s neu / or $3.09$ s`] },
      mc(1, 1, [R`Mae'r diagram yn dangos llwybr taflegryn a daflwyd ar $u$ ar ongl $\theta$. Beth yw ei fuanedd ar y pwynt uchaf P?`, R`The diagram shows the path of a projectile launched at $u$ at angle $\theta$. What is its speed at the highest point P?`],
        [[R`$u\cos\theta$`, R`$u\cos\theta$`], [R`$0$`, R`$0$`], [R`$u\sin\theta$`, R`$u\sin\theta$`], [R`$u$`, R`$u$`]],
        [[R`Ar y brig, $v_y = 0$ ond mae'r gydran lorweddol yn dal yn $u\cos\theta$.`, R`At the top, $v_y = 0$ but the horizontal component is still $u\cos\theta$.`]], [R`Pa gydran sy'n aros yr un fath?`, R`Which component stays the same?`],
        { g: traj(20, 50, { yt: 2, pts: [[20 * Math.cos(50 * deg) * 20 * Math.sin(50 * deg) / g, (20 * Math.sin(50 * deg)) ** 2 / (2 * g), "P", 1]] }) })
    ]
  });

  P("equilibrium", {
    q: [
      { m: 2, q: [R`Mae grymoedd $5$ N (dwyrain) a $12$ N (gogledd) yn gweithredu ar ronyn. Beth yw maint y trydydd grym sy'n cadw'r gronyn mewn ecwilibriwm?`, R`Forces of $5$ N (east) and $12$ N (north) act on a particle. What is the magnitude of the third force keeping it in equilibrium?`], a: [["N", 13, 0.01]], h: [R`Pythagoras.`, R`Pythagoras.`], s: [R`$\sqrt{25 + 144} = 13$ N`] },
      { m: 3, q: [R`Mae pwysau $10$ N yn hongian o ddau linyn, pob un ar $30°$ i'r fertigol. Darganfyddwch y tyniant ym mhob llinyn (2 le degol).`, R`A $10$ N weight hangs from two strings, each at $30°$ to the vertical. Find the tension in each string (2 decimal places).`], a: [["N", 5.77, 0.005]], h: [R`$2T\cos 30° = 10$`, R`$2T\cos 30° = 10$`], s: [R`$T = \dfrac{10}{2\cos 30°} = 5.77$ N`] },
      { m: 2, q: [R`Cydrannwch rym $20$ N ar $30°$ uwchben y llorwedd yn gydrannau llorweddol a fertigol (2 le degol).`, R`Resolve a $20$ N force at $30°$ above the horizontal into horizontal and vertical components (2 decimal places).`], a: [["Llorweddol / horizontal", 17.32, 0.005], ["Fertigol / vertical", 10, 0.005]], h: [R`$F\cos\theta$, $F\sin\theta$`, R`$F\cos\theta$, $F\sin\theta$`], s: [R`$20\cos 30° = 17.32$ N`, R`$20\sin 30° = 10$ N`] },
      mc(1, 1, [R`Mae gronyn mewn ecwilibriwm. Pa ddatganiad sy'n gywir?`, R`A particle is in equilibrium. Which statement is correct?`],
        [["Mae'r grym cydeffaith yn sero", "The resultant force is zero"], ["Mae pob grym yn sero", "Every force is zero"], ["Mae'n rhaid iddo fod yn ddisymud", "It must be at rest"], ["Mae'r grymoedd i gyd yr un maint", "The forces are all the same size"]],
        [[R`Ecwilibriwm: grym cydeffaith sero. Gall fod yn ddisymud neu'n symud â chyflymder cyson.`, R`Equilibrium: zero resultant force. It may be at rest or moving at constant velocity.`]], [R`Deddf gyntaf Newton.`, R`Newton's first law.`])
    ],
    c: [
      ["Ecwilibriwm", "Equilibrium", "Grym cydeffaith sero ym mhob cyfeiriad.", "Zero resultant force in every direction."],
      ["Cydrannu", "Resolving", R`Hollti grym $F$ ar ongl $\theta$: $F\cos\theta$ ar hyd, $F\sin\theta$ ar draws.`, R`Split a force $F$ at angle $\theta$: $F\cos\theta$ along, $F\sin\theta$ across.`],
      ["Cydrannu mewn dau gyfeiriad", "Resolving in two directions", "Ysgrifennu dau hafaliad (e.e. llorweddol a fertigol) a'u datrys gyda'i gilydd.", "Write two equations (e.g. horizontal and vertical) and solve them together."],
      ["Triongl grymoedd", "Triangle of forces", "Mae tri grym mewn ecwilibriwm yn ffurfio triongl caeedig wrth eu tynnu pen-wrth-gynffon.", "Three forces in equilibrium form a closed triangle when drawn tip to tail."],
      ["Llinyn ar ongl", "String at an angle", R`Tyniant $T$ ar $\theta$ i'r fertigol: $T\cos\theta$ i fyny, $T\sin\theta$ i'r ochr.`, R`Tension $T$ at $\theta$ to the vertical: $T\cos\theta$ up, $T\sin\theta$ sideways.`],
      ["Ar arwyneb llyfn ar oleddf", "On a smooth incline", R`Ar hyd: $mg\sin\theta$. Ar draws: $R = mg\cos\theta$.`, R`Along: $mg\sin\theta$. Across: $R = mg\cos\theta$.`],
      ["Dewis cyfeiriadau", "Choosing directions", "Cydrannu ar hyd ac ar draws grym anhysbys i'w osgoi mewn un hafaliad.", "Resolve along and across an unknown force to avoid it in one equation."],
      ["Maint y cydeffaith", "Size of the resultant", R`$\sqrt{X^2 + Y^2}$ o'r cyfansymiau llorweddol $X$ a fertigol $Y$.`, R`$\sqrt{X^2 + Y^2}$ from the horizontal total $X$ and vertical total $Y$.`],
      ["Cyfeiriad y cydeffaith", "Direction of the resultant", R`$\tan\alpha = \dfrac{Y}{X}$`, R`$\tan\alpha = \dfrac{Y}{X}$`],
      ["Gwirio ateb", "Checking an answer", "Amnewid y grymoedd yn ôl yn y ddau hafaliad.", "Substitute the forces back into both equations."]
    ],
    d: [
      { d: 2, m: 3, q: [R`Mae bob $5$ kg yn hongian ar linyn sydd ar $40°$ i'r fertigol, wedi'i ddal gan rym llorweddol $P$. Darganfyddwch $T$ a $P$ (2 le degol).`, R`A $5$ kg bob hangs on a string at $40°$ to the vertical, held by a horizontal force $P$. Find $T$ and $P$ (2 decimal places).`],
        g: { x: [-3, 4], y: [-4.2, 0.6], equal: 1, axes: 0, fixed: 1, lines: [[-3, 0, 4, 0, 9, "thick"], [0, 0, 3 * Math.sin(40 * deg), -3 * Math.cos(40 * deg), 9], [0, 0, 0, -2.6, 3, "dash"], arrow(1.93, -2.3, 3.3, -2.3, 2), arrow(1.93, -2.3, 1.93, -3.9, 1)], pts: [[1.93, -2.3, "", 9]], txt: [[0.25, -1.0, "40°", 3, "start"], [3.3, -2.0, "P", 2], [2.1, -3.7, "5g", 1, "start"], [0.7, -1.5, "T", 9, "end"]] },
        a: [["$T$ / N", 63.96, 0.01], ["$P$ / N", 41.12, 0.01]], h: [R`Fertigol: $T\cos 40° = 49$. Llorweddol: $P = T\sin 40°$.`, R`Vertical: $T\cos 40° = 49$. Horizontal: $P = T\sin 40°$.`], s: [R`$T = \dfrac{49}{\cos 40°} = 63.96$ N`, R`$P = 49\tan 40° = 41.12$ N`] },
      { d: 3, m: 3, q: [R`Mae màs $10$ kg yn hongian o ddau linyn ar $30°$ a $60°$ i'r llorwedd, fel yn y diagram. Darganfyddwch y tyniannau (2 le degol).`, R`A $10$ kg mass hangs from two strings at $30°$ and $60°$ to the horizontal, as in the diagram. Find the tensions (2 decimal places).`],
        g: { x: [-5, 3.5], y: [-3.5, 0.8], equal: 1, axes: 0, fixed: 1, lines: [[-5, 0, 3.5, 0, 9, "thick"], [-4.33, 0, 0, -2.5, 9], [1.443, 0, 0, -2.5, 9], [0, -2.5, 0, -3.3, 9]], polys: [box(-0.35, -3.6, 0.7, 0.4, 0)], txt: [[-3.4, -0.25, "30°", 3, "start"], [1.05, -0.3, "60°", 3, "end"], [-2.5, -1.7, "T₁", 9], [1.0, -1.5, "T₂", 9, "start"], [0.5, -3.4, "10 kg", 9, "start"]] },
        a: [["$T_1$ (30°) / N", 49, 0.01], ["$T_2$ (60°) / N", 84.87, 0.01]], h: [R`Llorweddol: $T_1\cos 30° = T_2\cos 60°$. Fertigol: $T_1\sin 30° + T_2\sin 60° = 98$.`, R`Horizontal: $T_1\cos 30° = T_2\cos 60°$. Vertical: $T_1\sin 30° + T_2\sin 60° = 98$.`],
        s: [R`$T_2 = \sqrt{3}T_1$`, R`$\tfrac{1}{2}T_1 + \tfrac{3}{2}T_1 = 98 \Rightarrow T_1 = 49$ N`, R`$T_2 = 49\sqrt{3} = 84.87$ N`] },
      { d: 1, m: 2, q: [R`Mae'r diagram yn dangos grymoedd $8$ N a $6$ N ar ongl sgwâr ar ronyn mewn ecwilibriwm gyda thrydydd grym $F$. Darganfyddwch faint $F$ a'r ongl $\alpha$ mae'n ei gwneud â'r grym $8$ N wedi'i wrthdroi (2 le degol).`, R`The diagram shows forces of $8$ N and $6$ N at right angles on a particle in equilibrium with a third force $F$. Find the magnitude of $F$ and the angle $\alpha$ it makes with the reversed $8$ N force (2 decimal places).`],
        g: { x: [-5, 5], y: [-4, 4], equal: 1, axes: 0, fixed: 1, lines: [arrow(0, 0, 4, 0, 0), arrow(0, 0, 0, 3, 2), arrow(0, 0, -4, -3, 1), [0, 0, -4.5, 0, 3, "dash"]], txt: [[4.2, 0.3, "8 N", 0, "start"], [0.2, 3.2, "6 N", 2, "start"], [-4.2, -3.2, "F", 1, "end"], [-1.6, -0.4, "α", 3]] },
        a: [["$F$ / N", 10, 0.01], ["$\\alpha$ / °", 36.87, 0.01]], h: [R`$F$ = dirgroes i gydeffaith y ddau arall.`, R`$F$ = opposite to the resultant of the other two.`], s: [R`$F = \sqrt{64 + 36} = 10$ N`, R`$\alpha = \tan^{-1}\dfrac{6}{8} = 36.87°$`] },
      { d: 1, m: 2, q: [R`Mae bloc $4$ kg yn cael ei ddal ar lethr llyfn $30°$ gan rym $P$ yn baralel i'r llethr, fel yn y diagram. Darganfyddwch $P$ a'r adwaith normal (2 le degol).`, R`A $4$ kg block is held on a smooth $30°$ slope by a force $P$ parallel to the slope, as in the diagram. Find $P$ and the normal reaction (2 decimal places).`],
        g: (() => { const s = slope(30, 8), c = Math.cos(s.t), n = Math.sin(s.t), m = [4 * c - 0.4 * n + 0.6 * c, 4 * n + 0.4 * c + 0.6 * n]; return { x: [-0.5, 8.5], y: [-0.5, 6], equal: 1, axes: 0, fixed: 1, polys: [s.poly, onSlope(s.t, 4)], lines: [arrow(m[0], m[1], m[0] + 2 * c, m[1] + 2 * n, 2), arrow(m[0], m[1], m[0] - 1.6 * n, m[1] + 1.6 * c, 0), arrow(m[0], m[1], m[0], m[1] - 2.2, 1)], txt: [[m[0] + 2.1 * c, m[1] + 2.1 * n + 0.2, "P", 2], [m[0] - 1.8 * n, m[1] + 1.8 * c, "R", 0], [m[0] + 0.2, m[1] - 2.1, "4g", 1, "start"], [1.3, 0.25, "30°", 3]] }; })(),
        a: [["$P$ / N", 19.6, 0.01], ["$R$ / N", 33.95, 0.01]], h: [R`$P = mg\sin 30°$, $R = mg\cos 30°$`, R`$P = mg\sin 30°$, $R = mg\cos 30°$`], s: [R`$P = 39.2 \times 0.5 = 19.6$ N`, R`$R = 39.2\cos 30° = 33.95$ N`] },
      mc(2, 1, [R`Mae'r diagram yn dangos gronyn mewn ecwilibriwm o dan dri grym. Pa hafaliad sy'n gywir wrth gydrannu'n llorweddol?`, R`The diagram shows a particle in equilibrium under three forces. Which equation is correct when resolving horizontally?`],
        [[R`$P\cos 40° = Q\cos 20°$`, R`$P\cos 40° = Q\cos 20°$`], [R`$P\sin 40° = Q\sin 20°$`, R`$P\sin 40° = Q\sin 20°$`], [R`$P + Q = W$`, R`$P + Q = W$`], [R`$P\cos 40° + Q\cos 20° = W$`, R`$P\cos 40° + Q\cos 20° = W$`]],
        [[R`Mae'r onglau wedi'u mesur o'r llorwedd, felly'r cydrannau llorweddol yw $P\cos 40°$ (chwith) a $Q\cos 20°$ (de).`, R`The angles are measured from the horizontal, so the horizontal components are $P\cos 40°$ (left) and $Q\cos 20°$ (right).`]], [R`O'r llorwedd: cos.`, R`From the horizontal: cos.`],
        { g: { x: [-4, 4], y: [-3, 3], equal: 1, axes: 0, fixed: 1, lines: [arrow(0, 0, -3 * Math.cos(40 * deg), 3 * Math.sin(40 * deg), 0), arrow(0, 0, 3 * Math.cos(20 * deg), 3 * Math.sin(20 * deg), 2), arrow(0, 0, 0, -2.6, 1), [-3.5, 0, 3.5, 0, 3, "dash"]], txt: [[-2.5, 2.2, "P", 0], [3, 1.3, "Q", 2], [0.2, -2.4, "W", 1, "start"], [-1.2, 0.35, "40°", 3], [1.3, 0.25, "20°", 3]] } })
    ]
  });

  P("friction", {
    q: [
      { m: 2, q: [R`Mae bloc $5$ kg ar arwyneb llorweddol garw gyda $\mu = 0.3$. Darganfyddwch y ffrithiant mwyaf.`, R`A $5$ kg block is on a rough horizontal surface with $\mu = 0.3$. Find the maximum friction.`], a: [["N", 14.7, 0.01]], h: [R`$F_{\max} = \mu R$, $R = mg$`, R`$F_{\max} = \mu R$, $R = mg$`], s: [R`$0.3 \times 49 = 14.7$ N`] },
      { m: 2, q: [R`Mae'r bloc $5$ kg ($\mu = 0.3$) yn cael ei wthio gan rym llorweddol $20$ N. Darganfyddwch y cyflymiad.`, R`The $5$ kg block ($\mu = 0.3$) is pushed by a horizontal force of $20$ N. Find the acceleration.`], a: [["m s$^{-2}$", 1.06, 0.005]], h: [R`$20 - 14.7 = 5a$`, R`$20 - 14.7 = 5a$`], s: [R`$a = \dfrac{5.3}{5} = 1.06$ m s$^{-2}$`] },
      { m: 2, q: [R`Mae bloc $4$ kg ar fin llithro pan mae grym llorweddol $10$ N yn cael ei roi arno. Darganfyddwch $\mu$ (3 lle degol).`, R`A $4$ kg block is about to slip when a horizontal force of $10$ N is applied. Find $\mu$ (3 decimal places).`], a: [["$\\mu$", 0.255, 0.0005]], h: [R`Ffrithiant cyfyngol: $10 = \mu(39.2)$.`, R`Limiting friction: $10 = \mu(39.2)$.`], s: [R`$\mu = \dfrac{10}{39.2} = 0.255$`] }
    ],
    c: [
      ["Ffrithiant", "Friction", "Grym sy'n gwrthwynebu symud (neu duedd i symud) ar hyd arwyneb.", "A force opposing motion (or the tendency to move) along a surface."],
      ["Cyfraith ffrithiant", "Law of friction", R`$F \le \mu R$`, R`$F \le \mu R$`],
      ["Ffrithiant cyfyngol", "Limiting friction", R`$F = \mu R$: ar fin llithro, neu'n llithro.`, R`$F = \mu R$: about to slip, or sliding.`],
      ["Cyfernod ffrithiant", "Coefficient of friction", R`$\mu \ge 0$; $\mu = 0$ ar arwyneb llyfn.`, R`$\mu \ge 0$; $\mu = 0$ on a smooth surface.`],
      ["Mewn disymudedd", "At rest", R`Mae'r ffrithiant mor fawr ag sydd ei angen, hyd at $\mu R$.`, R`Friction is as large as needed, up to $\mu R$.`],
      ["Adwaith normal gyda grym ar ongl", "Normal reaction with an angled force", R`Tynnu ar $\theta$ uwchben: $R = mg - P\sin\theta$.`, R`Pulling at $\theta$ above: $R = mg - P\sin\theta$.`],
      ["Gwthio ar ongl i lawr", "Pushing at an angle downwards", R`$R = mg + P\sin\theta$`, R`$R = mg + P\sin\theta$`],
      ["Arafu oherwydd ffrithiant", "Slowing due to friction", R`Ar arwyneb llorweddol: arafiad $= \mu g$.`, R`On a horizontal surface: deceleration $= \mu g$.`],
      ["Cyfeiriad ffrithiant", "Direction of friction", "Dirgroes i'r symudiad (neu'r symudiad a fyddai'n digwydd).", "Opposite to the motion (or the motion that would happen)."],
      ["Pwli gyda bwrdd garw", "Pulley with a rough table", R`$m_2 g - T = m_2 a$; $T - \mu m_1 g = m_1 a$.`, R`$m_2 g - T = m_2 a$; $T - \mu m_1 g = m_1 a$.`]
    ],
    d: [
      { d: 2, m: 3, q: [R`Mae blwch $10$ kg yn cael ei dynnu gan rym $50$ N ar $30°$ uwchben y llorwedd ar arwyneb garw ($\mu = 0.4$). Darganfyddwch yr adwaith normal a'r cyflymiad (2 le degol).`, R`A $10$ kg box is pulled by a $50$ N force at $30°$ above the horizontal on a rough surface ($\mu = 0.4$). Find the normal reaction and the acceleration (2 decimal places).`],
        g: { x: [-4, 5], y: [-2.6, 3.4], equal: 1, axes: 0, fixed: 1, polys: [box(-1, 0, 2, 1.2)], lines: [[-4, 0, 5, 0, 9], arrow(1, 0.6, 1 + 2.6 * Math.cos(30 * deg), 0.6 + 2.6 * Math.sin(30 * deg), 0), arrow(-1, 0.3, -2.8, 0.3, 1), arrow(0, 1.2, 0, 2.8, 2), arrow(0, 0.6, 0, -2.2, 1), [1, 0.6, 3.6, 0.6, 3, "dash"]], txt: [[3.4, 2.2, "50 N", 0], [-2.2, 0.65, "F", 1], [0.25, 2.6, "R", 2, "start"], [0.25, -2.0, "10g", 1, "start"], [2.3, 0.85, "30°", 3]] },
        a: [["$R$ / N", 73, 0.01], ["$a$ / m s$^{-2}$", 1.41, 0.005]], h: [R`$R = 98 - 50\sin 30°$`, R`$R = 98 - 50\sin 30°$`], s: [R`$R = 98 - 25 = 73$ N, $F = 0.4 \times 73 = 29.2$ N`, R`$a = \dfrac{50\cos 30° - 29.2}{10} = \dfrac{43.30 - 29.2}{10} = 1.41$ m s$^{-2}$`] },
      { d: 3, m: 3, q: [R`Mae bloc $2$ kg ar fwrdd garw ($\mu = 0.5$) wedi'i gysylltu dros bwli llyfn â màs $3$ kg sy'n hongian. Darganfyddwch y cyflymiad a'r tyniant (2 le degol).`, R`A $2$ kg block on a rough table ($\mu = 0.5$) is joined over a smooth pulley to a hanging $3$ kg mass. Find the acceleration and the tension (2 decimal places).`],
        g: { x: [0, 10], y: [-4, 2.4], equal: 1, axes: 0, fixed: 1, polys: [[[[0, -0.2], [8, -0.2], [8, -4], [0, -4]], 3, 0.15], box(2, 0, 1.4, 1, 0), box(8.25, -2.8, 1, 1, 1)], par: [{ p: (t) => [8.25 + 0.5 * Math.cos(t), 0.5 + 0.5 * Math.sin(t)], t: [0, 2 * PI], c: 3 }], lines: [[3.4, 0.5, 8.25, 1.0, 9], [8.75, 0.5, 8.75, -1.8, 9], arrow(2, 0.2, 0.6, 0.2, 1)], txt: [[2.7, 0.5, "2 kg", 9], [8.75, -2.3, "3 kg", 9], [1.2, 0.55, "F", 1], [4.5, 1.5, "μ = 0.5", 3]] },
        a: [["$a$ / m s$^{-2}$", 3.92, 0.005], ["$T$ / N", 17.64, 0.01]], h: [R`$3g - T = 3a$; $T - 0.5(2g) = 2a$.`, R`$3g - T = 3a$; $T - 0.5(2g) = 2a$.`], s: [R`$3g - g = 5a \Rightarrow a = \dfrac{19.6}{5} = 3.92$ m s$^{-2}$`, R`$T = 3(9.8 - 3.92) = 17.64$ N`] },
      { d: 2, m: 2, q: [R`Mae puck yn llithro ar $6$ m s$^{-1}$ ar arwyneb llorweddol garw ($\mu = 0.2$). Darganfyddwch yr arafiad a'r pellter cyn stopio (2 le degol).`, R`A puck slides at $6$ m s$^{-1}$ on a rough horizontal surface ($\mu = 0.2$). Find the deceleration and the distance before stopping (2 decimal places).`],
        g: { x: [0, 12], y: [-1.2, 2], equal: 1, axes: 0, fixed: 1, polys: [box(0.5, 0, 1, 0.4, 0), box(9.5, 0, 1, 0.4, 3)], lines: [[0, 0, 12, 0, 9], arrow(1.6, 0.2, 3.4, 0.2, 0), arrow(1, -0.5, 10, -0.5, 3), arrow(10, -0.5, 1, -0.5, 3)], txt: [[2.5, 0.75, "6 m s⁻¹", 0], [5.5, -0.85, "s ?", 3], [10, 0.8, "v = 0", 3]] },
        a: [["m s$^{-2}$", 1.96, 0.005], ["m", 9.18, 0.005]], h: [R`Arafiad $= \mu g$`, R`Deceleration $= \mu g$`], s: [R`$0.2 \times 9.8 = 1.96$ m s$^{-2}$`, R`$s = \dfrac{36}{2 \times 1.96} = 9.18$ m`] },
      mc(1, 1, [R`Mae'r diagram yn dangos blwch mewn disymudedd gyda grym gwthio $10$ N. Y ffrithiant mwyaf posibl yw $15$ N. Beth yw'r grym ffrithiant?`, R`The diagram shows a box at rest with a pushing force of $10$ N. The maximum possible friction is $15$ N. What is the friction force?`],
        [[R`$10$ N`, R`$10$ N`], [R`$15$ N`, R`$15$ N`], [R`$5$ N`, R`$5$ N`], [R`$0$ N`, R`$0$ N`]],
        [[R`Mae'n ddisymud, felly mae'r ffrithiant yn cydbwyso'r gwthiad: $10$ N. Dim ond $\le 15$ N mae'n rhaid iddo fod.`, R`It is at rest, so friction balances the push: $10$ N. It only has to be $\le 15$ N.`]], [R`$F \le \mu R$, nid $F = \mu R$.`, R`$F \le \mu R$, not $F = \mu R$.`],
        { g: { x: [-4, 4], y: [-0.6, 2], equal: 1, axes: 0, fixed: 1, polys: [box(-0.8, 0, 1.6, 1.2)], lines: [[-4, 0, 4, 0, 9], arrow(-3.2, 0.6, -0.85, 0.6, 0), arrow(0.8, 0.2, 2.6, 0.2, 1)], txt: [[-2, 0.95, "10 N", 0], [1.8, 0.55, "F ?", 1]] } }),
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos y ffrithiant ar flwch $3$ kg wrth i'r grym gwthio llorweddol $P$ gynyddu. Darganfyddwch $\mu$ (3 lle degol).`, R`The graph shows the friction on a $3$ kg box as the horizontal pushing force $P$ increases. Find $\mu$ (3 decimal places).`],
        g: GR({ x: [0, 22], y: [0, 16], xt: 2, yt: 2, xl: "P / N", yl: "F / N", fns: [{ f: (p) => Math.min(p, 12), to: 20 }], pts: [[12, 12, "(12, 12)", 1]], txt: [[17, 13.2, ["llithro", "sliding"], 3]] }), a: [["$\\mu$", 0.408, 0.0005]],
        h: [R`Y ffrithiant mwyaf yw $12$ N $= \mu \times 3g$.`, R`The maximum friction is $12$ N $= \mu \times 3g$.`], s: [R`$\mu = \dfrac{12}{29.4} = 0.408$`] }
    ]
  });

  const incl = (a, s0, extra) => { const s = slope(a, 8); return Object.assign({ x: [-0.5, 9], y: [-0.5, s.H + 1.5], equal: 1, axes: 0, fixed: 1, polys: [s.poly, onSlope(s.t, s0)] }, extra(s)); };
  const mid = (t, s0) => [s0 * Math.cos(t) + 0.6 * Math.cos(t) - 0.4 * Math.sin(t), s0 * Math.sin(t) + 0.6 * Math.sin(t) + 0.4 * Math.cos(t)];
  P("inclines", {
    q: [
      { m: 2, q: [R`Mae gronyn yn llithro i lawr llethr llyfn ar $30°$. Darganfyddwch ei gyflymiad.`, R`A particle slides down a smooth slope at $30°$. Find its acceleration.`], a: [["m s$^{-2}$", 4.9, 0.005]], h: [R`$a = g\sin\theta$`, R`$a = g\sin\theta$`], s: [R`$9.8 \times 0.5 = 4.9$ m s$^{-2}$`] },
      { m: 3, q: [R`Mae gronyn yn llithro i lawr llethr garw ar $30°$ gyda $\mu = 0.2$. Darganfyddwch ei gyflymiad (2 le degol).`, R`A particle slides down a rough slope at $30°$ with $\mu = 0.2$. Find its acceleration (2 decimal places).`], a: [["m s$^{-2}$", 3.2, 0.005]], h: [R`$a = g(\sin\theta - \mu\cos\theta)$`, R`$a = g(\sin\theta - \mu\cos\theta)$`], s: [R`$9.8(0.5 - 0.2 \times 0.866) = 9.8 \times 0.3268 = 3.20$ m s$^{-2}$`] },
      { m: 2, q: [R`Mae bloc ar fin llithro ar lethr garw ar $20°$. Darganfyddwch $\mu$ (3 lle degol).`, R`A block is about to slip on a rough slope at $20°$. Find $\mu$ (3 decimal places).`], a: [["$\\mu$", 0.364, 0.0005]], h: [R`$\mu = \tan\theta$`, R`$\mu = \tan\theta$`], s: [R`$mg\sin 20° = \mu mg\cos 20° \Rightarrow \mu = \tan 20° = 0.364$`] }
    ],
    c: [
      ["Cydrannau'r pwysau", "Components of weight", R`Ar hyd y llethr: $mg\sin\theta$. Ar draws: $mg\cos\theta$.`, R`Along the slope: $mg\sin\theta$. Across: $mg\cos\theta$.`],
      ["Adwaith normal ar lethr", "Normal reaction on a slope", R`$R = mg\cos\theta$ (os nad oes grymoedd eraill ar draws).`, R`$R = mg\cos\theta$ (if no other forces act across).`],
      ["Llethr llyfn", "Smooth slope", R`$a = g\sin\theta$ i lawr y llethr.`, R`$a = g\sin\theta$ down the slope.`],
      ["Llithro i lawr llethr garw", "Sliding down a rough slope", R`$a = g(\sin\theta - \mu\cos\theta)$`, R`$a = g(\sin\theta - \mu\cos\theta)$`],
      ["Symud i fyny llethr garw", "Moving up a rough slope", R`Mae'r pwysau a'r ffrithiant ill dau'n gweithredu i lawr: arafiad $g(\sin\theta + \mu\cos\theta)$.`, R`Weight and friction both act down: deceleration $g(\sin\theta + \mu\cos\theta)$.`],
      ["Ar fin llithro", "About to slip", R`$\mu = \tan\theta$ (dim grymoedd eraill).`, R`$\mu = \tan\theta$ (no other forces).`],
      ["Grym llorweddol ar lethr", "Horizontal force on a slope", R`Cydrannu: $P\cos\theta$ ar hyd, $P\sin\theta$ i mewn i'r llethr.`, R`Resolve: $P\cos\theta$ along, $P\sin\theta$ into the slope.`],
      ["Pwli ar ben llethr", "Pulley at the top of a slope", R`$m_2 g - T = m_2 a$; $T - m_1 g\sin\theta = m_1 a$ (llyfn).`, R`$m_2 g - T = m_2 a$; $T - m_1 g\sin\theta = m_1 a$ (smooth).`],
      ["Dewis echelinau", "Choosing axes", "Cydrannu ar hyd ac ar draws y llethr, nid yn llorweddol ac yn fertigol.", "Resolve along and across the slope, not horizontally and vertically."],
      ["Cyfeiriad ffrithiant ar lethr", "Direction of friction on a slope", "I fyny'r llethr os yw'n tueddu i lithro i lawr, ac i'r gwrthwyneb.", "Up the slope if it tends to slide down, and vice versa."]
    ],
    d: [
      { d: 2, m: 2, q: [R`Mae bloc $3$ kg yn llithro i lawr llethr garw $25°$ ($\mu = 0.3$). Darganfyddwch yr adwaith normal a'r cyflymiad (2 le degol).`, R`A $3$ kg block slides down a rough $25°$ slope ($\mu = 0.3$). Find the normal reaction and the acceleration (2 decimal places).`],
        g: incl(25, 4, (s) => { const m = mid(s.t, 4), c = Math.cos(s.t), n = Math.sin(s.t); return { lines: [arrow(m[0], m[1], m[0] - 1.6 * n, m[1] + 1.6 * c, 2), arrow(m[0], m[1], m[0], m[1] - 2, 1), arrow(m[0] + 0.6 * c, m[1] + 0.6 * n, m[0] + 2 * c, m[1] + 2 * n, 4)], txt: [[m[0] - 1.8 * n, m[1] + 1.8 * c, "R", 2], [m[0] + 0.2, m[1] - 1.9, "3g", 1, "start"], [m[0] + 2.1 * c, m[1] + 2.1 * n + 0.25, "F", 4], [1.3, 0.22, "25°", 3]] }; }),
        a: [["$R$ / N", 26.65, 0.01], ["$a$ / m s$^{-2}$", 1.48, 0.005]], h: [R`$R = 3g\cos 25°$; $a = g(\sin 25° - 0.3\cos 25°)$.`, R`$R = 3g\cos 25°$; $a = g(\sin 25° - 0.3\cos 25°)$.`],
        s: [R`$R = 29.4 \times 0.9063 = 26.65$ N`, R`$a = 9.8(0.4226 - 0.2719) = 1.48$ m s$^{-2}$`] },
      { d: 1, m: 2, q: [R`Mae bloc $5$ kg yn cael ei dynnu i fyny llethr llyfn $30°$ gan rym $40$ N yn baralel i'r llethr. Darganfyddwch y cyflymiad.`, R`A $5$ kg block is pulled up a smooth $30°$ slope by a $40$ N force parallel to the slope. Find the acceleration.`],
        g: incl(30, 3.5, (s) => { const m = mid(s.t, 3.5), c = Math.cos(s.t), n = Math.sin(s.t); return { lines: [arrow(m[0] + 0.6 * c, m[1] + 0.6 * n, m[0] + 2.4 * c, m[1] + 2.4 * n, 0), arrow(m[0], m[1], m[0], m[1] - 2, 1)], txt: [[m[0] + 2.4 * c, m[1] + 2.4 * n + 0.3, "40 N", 0], [m[0] + 0.2, m[1] - 1.9, "5g", 1, "start"], [1.3, 0.25, "30°", 3]] }; }),
        a: [["m s$^{-2}$", 3.1, 0.005]], h: [R`$40 - 5g\sin 30° = 5a$`, R`$40 - 5g\sin 30° = 5a$`], s: [R`$40 - 24.5 = 5a \Rightarrow a = 3.1$ m s$^{-2}$`] },
      { d: 3, m: 3, q: [R`Mae bloc $4$ kg ar lethr llyfn $30°$ wedi'i gysylltu dros bwli ar y brig â màs $3$ kg sy'n hongian. Darganfyddwch y cyflymiad a'r tyniant.`, R`A $4$ kg block on a smooth $30°$ slope is joined over a pulley at the top to a hanging $3$ kg mass. Find the acceleration and the tension.`],
        g: (() => { const s = slope(30, 8), m = mid(s.t, 3.5), c = Math.cos(s.t), n = Math.sin(s.t); return { x: [-0.5, 10], y: [-2.5, s.H + 1.5], equal: 1, axes: 0, fixed: 1, polys: [s.poly, onSlope(s.t, 3.5), box(8.15, -2, 0.9, 0.9, 1)], par: [{ p: (t) => [8 + 0.6 * Math.cos(t) - 0.4 * n, s.H + 0.6 * Math.sin(t) + 0.4 * c], t: [0, 2 * PI], c: 3 }],
          lines: [[m[0] + 0.6 * c, m[1] + 0.6 * n, 8 - 0.4 * n - 0.6 * n, s.H + 0.4 * c + 0.6 * c, 9], [8.6 - 0.4 * n, s.H + 0.4 * c, 8.6 - 0.4 * n, -1.1, 9]], txt: [[m[0] - 0.4, m[1] + 0.6, "4 kg", 9, "end"], [8.6, -1.55, "3 kg", 9], [1.3, 0.25, "30°", 3]] }; })(),
        a: [["$a$ / m s$^{-2}$", 1.4, 0.005], ["$T$ / N", 25.2, 0.01]], h: [R`$3g - T = 3a$; $T - 4g\sin 30° = 4a$.`, R`$3g - T = 3a$; $T - 4g\sin 30° = 4a$.`], s: [R`$3g - 2g = 7a \Rightarrow a = 1.4$ m s$^{-2}$`, R`$T = 3(9.8 - 1.4) = 25.2$ N`] },
      { d: 3, m: 3, q: [R`Mae bloc yn cael ei daflu i fyny llethr garw $20°$ ($\mu = 0.25$) ar $8$ m s$^{-1}$. Darganfyddwch yr arafiad a'r pellter i fyny'r llethr cyn stopio (2 le degol).`, R`A block is projected up a rough $20°$ slope ($\mu = 0.25$) at $8$ m s$^{-1}$. Find the deceleration and the distance up the slope before it stops (2 decimal places).`],
        g: incl(20, 1.5, (s) => { const m = mid(s.t, 1.5), c = Math.cos(s.t), n = Math.sin(s.t); return { lines: [arrow(m[0] + 0.6 * c, m[1] + 0.6 * n, m[0] + 2.4 * c, m[1] + 2.4 * n, 0), arrow(m[0] - 0.6 * c, m[1] - 0.6 * n, m[0] - 1.8 * c, m[1] - 1.8 * n, 4)], txt: [[m[0] + 2.4 * c, m[1] + 2.4 * n + 0.35, "8 m s⁻¹", 0], [m[0] - 1.6 * c, m[1] - 1.6 * n + 0.45, "F", 4], [1.3, 0.2, "20°", 3]] }; }),
        a: [["m s$^{-2}$", 5.65, 0.005], ["m", 5.66, 0.005]], h: [R`Arafiad $= g(\sin 20° + \mu\cos 20°)$.`, R`Deceleration $= g(\sin 20° + \mu\cos 20°)$.`], s: [R`$9.8(0.3420 + 0.2349) = 5.654$ m s$^{-2}$`, R`$s = \dfrac{64}{2 \times 5.654} = 5.66$ m`] },
      mc(1, 1, [R`Mae'r diagram yn dangos pwysau $mg$ bloc ar lethr ar ongl $\theta$. Beth yw cydran y pwysau i lawr y llethr?`, R`The diagram shows the weight $mg$ of a block on a slope at angle $\theta$. What is the component of the weight down the slope?`],
        [[R`$mg\sin\theta$`, R`$mg\sin\theta$`], [R`$mg\cos\theta$`, R`$mg\cos\theta$`], [R`$mg\tan\theta$`, R`$mg\tan\theta$`], [R`$mg$`, R`$mg$`]],
        [[R`Mae'r ongl rhwng y pwysau a'r normal i'r llethr yn $\theta$, felly'r gydran ar hyd y llethr yw $mg\sin\theta$.`, R`The angle between the weight and the normal to the slope is $\theta$, so the component along the slope is $mg\sin\theta$.`]], [R`Pa gydran sydd gyferbyn â $\theta$?`, R`Which component is opposite $\theta$?`],
        { g: incl(30, 4, (s) => { const m = mid(s.t, 4), c = Math.cos(s.t), n = Math.sin(s.t), W = 2.4; return { lines: [arrow(m[0], m[1], m[0], m[1] - W, 1), [m[0], m[1], m[0] - W * n * c, m[1] - W * n * n, 3, "dash"], [m[0], m[1], m[0] + W * c * n, m[1] - W * c * c, 3, "dash"]], txt: [[m[0] + 0.15, m[1] - W, "mg", 1, "start"], [1.3, 0.25, "θ", 3]] }; }) })
    ]
  });

  P("moments", {
    q: [
      { m: 1, q: [R`Darganfyddwch foment grym $12$ N sy'n gweithredu $0.5$ m o golyn, ar ongl sgwâr.`, R`Find the moment of a $12$ N force acting $0.5$ m from a pivot, at right angles.`], a: [["N m", 6, 0.01]], h: [R`Moment = grym × pellter perpendicwlar.`, R`Moment = force × perpendicular distance.`], s: [R`$12 \times 0.5 = 6$ N m`] },
      { m: 2, q: [R`Mae plentyn $30$ kg yn eistedd $2$ m o golyn si-so. Pa mor bell o'r colyn mae'n rhaid i blentyn $40$ kg eistedd i'w gydbwyso?`, R`A $30$ kg child sits $2$ m from the pivot of a see-saw. How far from the pivot must a $40$ kg child sit to balance it?`], a: [["m", 1.5, 0.01]], h: [R`$30g \times 2 = 40g \times d$`, R`$30g \times 2 = 40g \times d$`], s: [R`$d = \dfrac{60}{40} = 1.5$ m`] }
    ],
    c: [
      ["Moment", "Moment", R`Grym × pellter perpendicwlar o'r pwynt: effaith troi.`, R`Force × perpendicular distance from the point: a turning effect.`],
      ["Uned moment", "Unit of moment", "N m", "N m"],
      ["Ecwilibriwm corff anhyblyg", "Equilibrium of a rigid body", "Grym cydeffaith sero **a** moment cydeffaith sero o gwmpas unrhyw bwynt.", "Zero resultant force **and** zero resultant moment about any point."],
      ["Cymryd momentau", "Taking moments", "Clocwedd = gwrthglocwedd o gwmpas pwynt; dewis pwynt lle mae grym anhysbys yn gweithredu.", "Clockwise = anticlockwise about a point; choose a point where an unknown force acts."],
      ["Gwialen unffurf", "Uniform rod", "Mae'r pwysau'n gweithredu yn y canol.", "The weight acts at the midpoint."],
      ["Gwialen ysgafn", "Light rod", "Màs dibwys: dim pwysau i'w gynnwys.", "Negligible mass: no weight to include."],
      ["Ar fin troi", "About to tip", "Mae'r adwaith yn y gynhalydd arall yn sero.", "The reaction at the other support is zero."],
      ["Grym ar ongl", "Force at an angle", R`Moment $= F \times d \sin\theta$ (defnyddio'r gydran berpendicwlar).`, R`Moment $= F \times d \sin\theta$ (use the perpendicular component).`],
      ["Cyplau", "Couples", "Dau rym hafal a dirgroes heb fod ar yr un llinell: moment heb rym cydeffaith.", "Two equal and opposite forces not on the same line: a moment with no resultant force."],
      ["Canol màs", "Centre of mass", R`$\bar{x} = \dfrac{\sum m_i x_i}{\sum m_i}$`, R`$\bar{x} = \dfrac{\sum m_i x_i}{\sum m_i}$`]
    ],
    d: [
      { d: 2, m: 3, q: [R`Mae trawst unffurf $4$ m, $20$ kg, yn gorffwys ar gynalyddion yn A a B. Mae llwyth $10$ kg $1$ m o A. Darganfyddwch yr adweithiau.`, R`A uniform $4$ m beam of mass $20$ kg rests on supports at A and B. A $10$ kg load is $1$ m from A. Find the reactions.`],
        g: { x: [-1, 5], y: [-2.6, 2.4], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0], [4, 0], [4, 0.25], [0, 0.25]], 3, 0.5], [[[-0.25, -0.5], [0.25, -0.5], [0, 0]], 9, 0.6], [[[3.75, -0.5], [4.25, -0.5], [4, 0]], 9, 0.6]], lines: [arrow(0, 0.25, 0, 1.8, 2), arrow(4, 0.25, 4, 1.8, 2), arrow(2, 0, 2, -1.8, 1), arrow(1, 0.25, 1, -1.2, 1)], txt: [[0, 2.05, "R_A", 2], [4, 2.05, "R_B", 2], [2, -2.05, "20g", 1], [1, -1.45, "10g", 1], [-0.4, -0.7, "A", 9], [4.4, -0.7, "B", 9], [0.5, 0.55, "1 m", 3], [3, 0.55, "2 m", 3]] },
        a: [["$R_A$ / N", 171.5, 0.05], ["$R_B$ / N", 122.5, 0.05]], h: [R`Momentau o gwmpas A: $4R_B = 20g(2) + 10g(1)$.`, R`Moments about A: $4R_B = 20g(2) + 10g(1)$.`], s: [R`$R_B = \dfrac{50g}{4} = 122.5$ N`, R`$R_A = 30g - 122.5 = 171.5$ N`] },
      { d: 1, m: 2, q: [R`Mae gwialen unffurf AB $6$ m, màs $12$ kg, yn cydbwyso ar golyn C $2$ m o A gyda màs $m$ yn A. Darganfyddwch $m$.`, R`A uniform $6$ m rod AB of mass $12$ kg balances on a pivot C $2$ m from A with a mass $m$ at A. Find $m$.`],
        g: { x: [-1, 7], y: [-2.4, 1.4], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0], [6, 0], [6, 0.2], [0, 0.2]], 3, 0.5], [[[1.7, -0.5], [2.3, -0.5], [2, 0]], 9, 0.6]], lines: [arrow(0, 0, 0, -1.6, 1), arrow(3, 0, 3, -1.6, 1)], txt: [[0, -1.9, "mg", 1], [3, -1.9, "12g", 1], [-0.3, 0.5, "A", 9], [6.3, 0.5, "B", 9], [2, -0.75, "C", 9], [1, 0.5, "2 m", 3], [2.5, 0.5, "1 m", 3]] },
        a: [["kg", 6, 0.01]], h: [R`Momentau o gwmpas C: $m \times 2 = 12 \times 1$.`, R`Moments about C: $m \times 2 = 12 \times 1$.`], s: [R`$m = 6$ kg`] },
      { d: 3, m: 3, q: [R`Mae planc unffurf $5$ m, $30$ kg, ar gynalyddion yn A ($0$ m) ac C ($3$ m). Mae person $60$ kg yn cerdded tuag at B. Pa mor bell o A mae'r person pan mae'r planc ar fin troi?`, R`A uniform $5$ m plank of mass $30$ kg rests on supports at A ($0$ m) and C ($3$ m). A $60$ kg person walks towards B. How far from A is the person when the plank is about to tip?`],
        g: { x: [-0.6, 5.6], y: [-2.4, 1.6], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0], [5, 0], [5, 0.2], [0, 0.2]], 3, 0.5], [[[-0.25, -0.5], [0.25, -0.5], [0, 0]], 9, 0.6], [[[2.75, -0.5], [3.25, -0.5], [3, 0]], 9, 0.6]], lines: [arrow(2.5, 0, 2.5, -1.6, 1), arrow(3.8, 0.2, 3.8, -1.2, 1)], txt: [[2.5, -1.9, "30g", 1], [3.8, -1.45, "60g", 1], [-0.3, 0.5, "A", 9], [5.3, 0.5, "B", 9], [3, -0.75, "C", 9], [3.8, 0.5, "x ?", 3]] },
        a: [["m", 3.25, 0.005]], h: [R`Ar fin troi o gwmpas C: $R_A = 0$.`, R`About to tip about C: $R_A = 0$.`], s: [R`$30g \times 0.5 = 60g(x - 3)$`, R`$x - 3 = 0.25 \Rightarrow x = 3.25$ m`] },
      { d: 1, m: 1, q: [R`Mae'r diagram yn dangos gwialen ysgafn gyda grymoedd $5$ N a $4$ N. Darganfyddwch faint y moment cydeffaith o gwmpas O.`, R`The diagram shows a light rod with forces of $5$ N and $4$ N. Find the size of the resultant moment about O.`],
        g: { x: [-3.6, 3.6], y: [-2, 2], equal: 1, axes: 0, fixed: 1, polys: [[[[-3, -0.08], [3, -0.08], [3, 0.08], [-3, 0.08]], 3, 0.5]], pts: [[0, 0, "O", 9]], lines: [arrow(2, 0, 2, -1.6, 1), arrow(-3, 0, -3, -1.6, 2)], txt: [[2.2, -1.4, "5 N", 1, "start"], [-2.8, -1.4, "4 N", 2, "start"], [1, 0.35, "2 m", 3], [-1.5, 0.35, "3 m", 3]] },
        a: [["N m", 2, 0.01]], h: [R`Clocwedd: $5 \times 2$. Gwrthglocwedd: $4 \times 3$.`, R`Clockwise: $5 \times 2$. Anticlockwise: $4 \times 3$.`], s: [R`$12 - 10 = 2$ N m (gwrthglocwedd / anticlockwise)`] },
      mc(2, 1, [R`Mae'r tabl yn dangos tri gronyn ar linell. Ble mae'r canol màs?`, R`The table shows three particles on a line. Where is the centre of mass?`],
        [[R`$x = 2.6$`, R`$x = 2.6$`], [R`$x = 2$`, R`$x = 2$`], [R`$x = 3$`, R`$x = 3$`], [R`$x = 2.5$`, R`$x = 2.5$`]],
        [[R`$\bar{x} = \dfrac{2(0) + 3(2) + 5(4)}{10} = \dfrac{26}{10} = 2.6$`, R`$\bar{x} = \dfrac{2(0) + 3(2) + 5(4)}{10} = \dfrac{26}{10} = 2.6$`]], [R`$\dfrac{\sum mx}{\sum m}$`, R`$\dfrac{\sum mx}{\sum m}$`],
        { tbl: { h: [R`$m$ / kg`, "2", "3", "5"], r: [[R`$x$ / m`, "0", "2", "4"]] } })
    ]
  });

  const pr = (x, y, z) => [x + 0.55 * y, z + 0.4 * y];
  const seg = (a, b, c = 9, st) => { const p = pr(...a), q = pr(...b); return st ? [p[0], p[1], q[0], q[1], c, st] : [p[0], p[1], q[0], q[1], c]; };
  const cuboid = (L, W, H) => { const V = (i, j, k) => [i * L, j * W, k * H], E = []; [[0, 0, 0, 1, 0, 0], [0, 1, 0, 1, 1, 0], [0, 0, 1, 1, 0, 1], [0, 1, 1, 1, 1, 1], [0, 0, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [0, 0, 1, 0, 1, 1], [1, 0, 1, 1, 1, 1], [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 0, 1], [0, 1, 0, 0, 1, 1], [1, 1, 0, 1, 1, 1]].forEach((e) => { const hid = (e[0] === 0 && e[1] === 1 && e[2] === 0) || (e[3] === 0 && e[4] === 1 && e[5] === 0 && e[0] === 0 && e[2] === 0); E.push(seg(V(e[0], e[1], e[2]), V(e[3], e[4], e[5]), hid ? 3 : 9, hid ? "dash" : undefined)); }); return E; };
  P("vectors3d", {
    q: [
      { m: 1, q: [R`Darganfyddwch faint $2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}$.`, R`Find the magnitude of $2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}$.`], a: [["", 7, 0.01]], h: [R`$\sqrt{a^2 + b^2 + c^2}$`, R`$\sqrt{a^2 + b^2 + c^2}$`], s: [R`$\sqrt{4 + 9 + 36} = 7$`] },
      { m: 2, q: [R`Darganfyddwch y pellter rhwng $(1, 2, 3)$ a $(4, 6, 3)$.`, R`Find the distance between $(1, 2, 3)$ and $(4, 6, 3)$.`], a: [["", 5, 0.01]], h: [R`$\sqrt{3^2 + 4^2 + 0^2}$`, R`$\sqrt{3^2 + 4^2 + 0^2}$`], s: [R`$\sqrt{9 + 16} = 5$`] }
    ],
    c: [
      ["Fectorau 3D", "3D vectors", R`$a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$, neu $\begin{pmatrix} a \\ b \\ c \end{pmatrix}$.`, R`$a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$, or $\begin{pmatrix} a \\ b \\ c \end{pmatrix}$.`],
      ["Maint", "Magnitude", R`$\sqrt{a^2 + b^2 + c^2}$`, R`$\sqrt{a^2 + b^2 + c^2}$`],
      ["Pellter rhwng pwyntiau", "Distance between points", R`$\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$`, R`$\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$`],
      [R`Fector $\overrightarrow{AB}$`, R`Vector $\overrightarrow{AB}$`, R`$\mathbf{b} - \mathbf{a}$`, R`$\mathbf{b} - \mathbf{a}$`],
      ["Fector uned", "Unit vector", R`$\hat{\mathbf{a}} = \dfrac{\mathbf{a}}{|\mathbf{a}|}$`, R`$\hat{\mathbf{a}} = \dfrac{\mathbf{a}}{|\mathbf{a}|}$`],
      ["Canolbwynt", "Midpoint", R`$\tfrac{1}{2}(\mathbf{a} + \mathbf{b})$`, R`$\tfrac{1}{2}(\mathbf{a} + \mathbf{b})$`],
      ["Fectorau paralel", "Parallel vectors", R`Mae un yn lluosrif sgalar o'r llall: $\mathbf{b} = k\mathbf{a}$.`, R`One is a scalar multiple of the other: $\mathbf{b} = k\mathbf{a}$.`],
      ["Croeslin ciwboid", "Diagonal of a cuboid", R`$\sqrt{l^2 + w^2 + h^2}$`, R`$\sqrt{l^2 + w^2 + h^2}$`],
      ["Echelinau 3D", "3D axes", R`$\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ ar hyd $x$, $y$, $z$, ar ongl sgwâr i'w gilydd.`, R`$\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ along $x$, $y$, $z$, at right angles to each other.`],
      ["Pwyntiau cydlin", "Collinear points", R`$\overrightarrow{AB}$ ac $\overrightarrow{BC}$ yn baralel gyda phwynt cyffredin $B$.`, R`$\overrightarrow{AB}$ and $\overrightarrow{BC}$ are parallel with a common point $B$.`]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae gan y ciwboid ochrau $3$, $4$ a $12$ cm. Darganfyddwch hyd y groeslin goch.`, R`The cuboid has sides $3$, $4$ and $12$ cm. Find the length of the red diagonal.`],
        g: { x: [-2, 8], y: [-0.9, 8.2], equal: 1, axes: 0, fixed: 1, cap: ["Nid yw wrth raddfa", "Not to scale"], lines: cuboid(3, 4, 6).concat([seg([0, 0, 0], [3, 4, 6], 1)]), txt: [[1.5, -0.5, "3 cm", 3], [5.0, 0.8, "4 cm", 3, "start"], [-0.25, 3, "12 cm", 3, "end"]] },
        a: [["cm", 13, 0.01]], h: [R`$\sqrt{3^2 + 4^2 + 12^2}$`, R`$\sqrt{3^2 + 4^2 + 12^2}$`], s: [R`$\sqrt{9 + 16 + 144} = \sqrt{169} = 13$ cm`] },
      { d: 1, m: 2, q: [R`Mae'r diagram yn dangos $A(1, 0, 2)$ a $B(3, 4, 6)$. Darganfyddwch $\overrightarrow{AB}$ a'i hyd.`, R`The diagram shows $A(1, 0, 2)$ and $B(3, 4, 6)$. Find $\overrightarrow{AB}$ and its length.`],
        g: (() => { const o = [0, 0, 0]; return { x: [-1, 8], y: [-1, 8.5], equal: 1, axes: 0, fixed: 1, lines: [seg(o, [5, 0, 0], 3, "arrow"), seg(o, [0, 6, 0], 3, "arrow"), seg(o, [0, 0, 7], 3, "arrow"), seg([1, 0, 2], [3, 4, 6], 1, "arrow")], pts: [[...pr(1, 0, 2), "A", 9], [...pr(3, 4, 6), "B", 9]], txt: [[...pr(5.3, 0, 0), "x", 3], [...pr(0, 6.4, 0), "y", 3], [...pr(0, 0, 7.4), "z", 3]] }; })(),
        a: [["$\\mathbf{i}$", 2, 0.01], ["$\\mathbf{j}$", 4, 0.01], ["$\\mathbf{k}$", 4, 0.01], [["Hyd", "Length"].join("|"), 6, 0.01]], h: [R`$\mathbf{b} - \mathbf{a}$`, R`$\mathbf{b} - \mathbf{a}$`], s: [R`$\overrightarrow{AB} = 2\mathbf{i} + 4\mathbf{j} + 4\mathbf{k}$`, R`$\sqrt{4 + 16 + 16} = 6$`] },
      { d: 2, m: 2, q: [R`Mae'r tabl yn dangos fector $\mathbf{a}$. Darganfyddwch y fector uned $\hat{\mathbf{a}}$ (3 lle degol).`, R`The table shows a vector $\mathbf{a}$. Find the unit vector $\hat{\mathbf{a}}$ (3 decimal places).`],
        tbl: { h: ["", R`$\mathbf{i}$`, R`$\mathbf{j}$`, R`$\mathbf{k}$`], r: [[R`$\mathbf{a}$`, "2", "−1", "2"]] }, a: [["$\\mathbf{i}$", 0.667, 0.0005], ["$\\mathbf{j}$", -0.333, 0.0005], ["$\\mathbf{k}$", 0.667, 0.0005]], h: [R`$|\mathbf{a}| = 3$`, R`$|\mathbf{a}| = 3$`], s: [R`$|\mathbf{a}| = \sqrt{4 + 1 + 4} = 3$`, R`$\hat{\mathbf{a}} = \tfrac{1}{3}(2\mathbf{i} - \mathbf{j} + 2\mathbf{k})$`] },
      { d: 1, m: 1, q: [R`Mae'r tabl yn dangos fectorau safle $A$ a $B$. Darganfyddwch safle canolbwynt $AB$.`, R`The table shows the position vectors of $A$ and $B$. Find the position of the midpoint of $AB$.`],
        tbl: { h: ["", R`$x$`, R`$y$`, R`$z$`], r: [["A", "2", "5", "−1"], ["B", "4", "−1", "3"]] }, a: [["$x$", 3, 0.01], ["$y$", 2, 0.01], ["$z$", 1, 0.01]], h: [R`Cymedr pob cyfesuryn.`, R`The mean of each coordinate.`], s: [R`$(3, 2, 1)$`] },
      { d: 2, m: 2, q: [R`Mae'r tabl yn dangos dau fector paralel. Darganfyddwch $a$ a $b$.`, R`The table shows two parallel vectors. Find $a$ and $b$.`],
        tbl: { h: ["", R`$\mathbf{i}$`, R`$\mathbf{j}$`, R`$\mathbf{k}$`], r: [[R`$\mathbf{p}$`, "2", "−1", "3"], [R`$\mathbf{q}$`, "6", R`$a$`, R`$b$`]] }, a: [["$a$", -3, 0.01], ["$b$", 9, 0.01]], h: [R`$\mathbf{q} = 3\mathbf{p}$`, R`$\mathbf{q} = 3\mathbf{p}$`], s: [R`$k = \dfrac{6}{2} = 3$`, R`$a = -3$, $b = 9$`] }
    ]
  });
})();
