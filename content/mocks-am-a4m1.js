// Level 2 Additional Maths mock: Unit 4 Statistics, paper 1. Original questions in WJEC style, not WJEC papers.
// 40 marks, 50 minutes, calculator allowed. No grade boundaries.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const xs = [12, 15, 9, 20, 14, 18], mu = 88 / 6, sd = Math.sqrt(1370 / 6 - mu * mu);
  const E = 36 / 14, E2 = 98 / 14;
  (window.MOCKS = window.MOCKS || []).push({
    id: "am4-m1", gcse: true, subj: "addmaths", unit: "am4", mins: 50, kit: ["pen", "paper", "calc"], total: 40,
    t: ["Arholiad ffug 1: Uned 4, Ystadegaeth", "Mock exam 1: Unit 4, Statistics"],
    qs: [
      { topic: "am-prob", q: [R`Mae $A$ a $B$ yn ddigwyddiadau gyda $P(A) = 0.45$, $P(B) = 0.3$ a $P(A \cup B) = 0.6$.`, R`$A$ and $B$ are events with $P(A) = 0.45$, $P(B) = 0.3$ and $P(A \cup B) = 0.6$.`], p: [
        N("(a)", 2, R`Darganfyddwch $P(A \cap B)$.`, R`Find $P(A \cap B)$.`, [A("$P$", 0.15, 0.0005)], [S(R`$0.6 = 0.45 + 0.3 - P(A \cap B)$`), S(R`$P(A \cap B) = 0.15$`)]),
        T("(b)", 2, R`Ydy $A$ a $B$ yn annibynnol? Rhowch reswm.`, R`Are $A$ and $B$ independent? Give a reason.`, [S(R`$P(A)P(B) = 0.135$`), W(R`$0.135 \ne 0.15$, felly ddim yn annibynnol`, R`$0.135 \ne 0.15$, so not independent`)]),
        N("(c)", 2, R`Darganfyddwch $P(A \cap B')$.`, R`Find $P(A \cap B')$.`, [A("$P$", 0.3, 0.0005)], [S(R`$P(A) - P(A \cap B)$`), S(R`$= 0.3$`)])] },
      { topic: "am-prob", q: [R`Mewn blwyddyn o $80$ disgybl, mae $35$ yn astudio gwyddoniaeth driphlyg, mae $30$ yn astudio ail iaith, ac mae $12$ yn astudio'r ddau.`, R`In a year group of $80$ pupils, $35$ study triple science, $30$ study a second language, and $12$ study both.`], p: [
        N("(a)", 3, R`Mae disgybl yn cael ei ddewis ar hap. Darganfyddwch y tebygolrwydd nad yw'n astudio'r naill na'r llall.`, R`A pupil is chosen at random. Find the probability that they study neither.`, [A("$P$", 27 / 80, 0.0005)], [W(R`Gwyddoniaeth yn unig $23$, iaith yn unig $18$`, R`Science only $23$, language only $18$`), W(R`Y naill na'r llall $80 - 53 = 27$`, R`Neither $80 - 53 = 27$`), S(R`$\tfrac{27}{80} = 0.3375$`)]),
        N("(b)", 1, R`Darganfyddwch y tebygolrwydd ei fod yn astudio iaith ond nid gwyddoniaeth driphlyg.`, R`Find the probability that they study a language but not triple science.`, [A("$P$", 18 / 80, 0.0005)], [S(R`$\tfrac{18}{80} = 0.225$`)]),
        N("(c)", 2, R`Darganfyddwch $P(\text{gwyddoniaeth} \cup \text{iaith})$.`, R`Find $P(\text{science} \cup \text{language})$.`, [A("$P$", 53 / 80, 0.0005)], [S(R`$\tfrac{35}{80} + \tfrac{30}{80} - \tfrac{12}{80}$`), S(R`$= \tfrac{53}{80} = 0.6625$`)])] },
      { topic: "am-spread", q: [R`Amseroedd (munudau) $6$ disgybl o grŵp A yn gwneud pos: $${xs.join(", ")}$.`, R`The times (minutes) of $6$ pupils from group A doing a puzzle: $${xs.join(", ")}$.`], p: [
        N("(a)", 5, R`Darganfyddwch y cymedr a'r gwyriad safonol, i $3$ ff.y.`, R`Find the mean and the standard deviation, to $3$ s.f.`, [A("$\\bar x$", mu, 0.005), A("$\\sigma$", sd, 0.005)], [S(R`$\sum x = 88$, $\bar x = 14.7$`), S(R`$\sum x^2 = 1370$`), W(R`Amrywiant $= \tfrac{1370}{6} - 14.67^2$`, R`Variance $= \tfrac{1370}{6} - 14.67^2$`), S(R`$= ${(sd * sd).toFixed(2)}$`), S(R`$\sigma = ${sd.toFixed(2)}$`)]),
        T("(b)", 3, R`Mae gan grŵp B gymedr $16.2$ munud a gwyriad safonol $5.1$ munud. Cymharwch y ddau grŵp.`, R`Group B has mean $16.2$ minutes and standard deviation $5.1$ minutes. Compare the two groups.`, [W(R`Ar gyfartaledd, roedd grŵp A yn gyflymach (cymedr llai)`, R`On average group A were quicker (smaller mean)`), W(R`Roedd amseroedd grŵp A yn fwy cyson (gwyriad safonol llai)`, R`Group A's times were more consistent (smaller standard deviation)`), W(R`Cymariaethau mewn cyd-destun`, R`Comparisons made in context`)])] },
      { topic: "am-sdiag", q: [R`Mae diagram blwch yn dangos sgoriau: lleiaf $10$, $Q_1 = 22$, canolrif $28$, $Q_3 = 31$, mwyaf $47$.`, R`A box plot shows scores: least $10$, $Q_1 = 22$, median $28$, $Q_3 = 31$, greatest $47$.`], p: [
        N("(a)", 1, R`Darganfyddwch yr amrediad rhyngchwartel.`, R`Find the interquartile range.`, [A("ABCh|IQR", 9)], [S(R`$31 - 22 = 9$`)]),
        T("(b)", 3, R`Penderfynwch a oes allanolion. Dangoswch eich gwaith.`, R`Decide whether there are any outliers. Show your working.`, [S(R`$22 - 1.5 \times 9 = 8.5$`), S(R`$31 + 1.5 \times 9 = 44.5$`), W(R`Mae $47 > 44.5$: allanolyn; mae $10 > 8.5$: ddim yn allanolyn`, R`$47 > 44.5$: an outlier; $10 > 8.5$: not an outlier`)]),
        T("(c)", 3, R`Disgrifiwch sgiw'r data, gan roi rheswm.`, R`Describe the skew of the data, giving a reason.`, [S(R`$Q_3 - Q_2 = 3$`), S(R`$Q_2 - Q_1 = 6$`), W(R`$Q_3 - Q_2 < Q_2 - Q_1$: sgiw negatif`, R`$Q_3 - Q_2 < Q_2 - Q_1$: negative skew`)])] },
      { topic: "am-sdiag", q: [R`Mae'r tabl yn dangos amseroedd teithio (munudau): $0 \le t < 10$: $15$; $10 \le t < 15$: $20$; $15 \le t < 25$: $30$; $25 \le t < 40$: $15$.`, R`The table shows journey times (minutes): $0 \le t < 10$: $15$; $10 \le t < 15$: $20$; $15 \le t < 25$: $30$; $25 \le t < 40$: $15$.`], p: [
        N("(a)", 4, R`Cyfrifwch y dwysedd amlder ar gyfer pob grŵp, mewn trefn.`, R`Work out the frequency density for each group, in order.`, [A("1", 1.5), A("2", 4), A("3", 3), A("4", 1)], [S(R`$15 \div 10 = 1.5$`), S(R`$20 \div 5 = 4$`), S(R`$30 \div 10 = 3$`), S(R`$15 \div 15 = 1$`)]),
        N("(b)", 2, R`Amcangyfrifwch nifer y teithiau rhwng $20$ a $30$ munud.`, R`Estimate the number of journeys between $20$ and $30$ minutes.`, [A("", 20)], [S(R`$20$–$25$: $3 \times 5 = 15$`), W(R`$25$–$30$: $1 \times 5 = 5$; cyfanswm $20$`, R`$25$–$30$: $1 \times 5 = 5$; total $20$`)])] },
      { topic: "am-drv", q: [R`Mae gan y newidyn hap arwahanol $X$ y ffwythiant tebygolrwydd $P(X = x) = kx^2$ ar gyfer $x = 1, 2, 3$.`, R`The discrete random variable $X$ has probability function $P(X = x) = kx^2$ for $x = 1, 2, 3$.`], p: [
        N("(a)", 2, R`Darganfyddwch $k$ i $3$ ff.y.`, R`Find $k$ to $3$ s.f.`, [A("$k$", 1 / 14, 0.0005)], [S(R`$k(1 + 4 + 9) = 1$`), S(R`$k = \tfrac1{14} \approx 0.0714$`)]),
        N("(b)", 2, R`Darganfyddwch $E(X)$ i $3$ ff.y.`, R`Find $E(X)$ to $3$ s.f.`, [A("$E(X)$", E, 0.005)], [S(R`$\tfrac{1 \times 1 + 2 \times 4 + 3 \times 9}{14} = \tfrac{36}{14}$`), S(R`$= 2.57$`)]),
        N("(c)", 3, R`Darganfyddwch $\text{Var}(X)$ i $3$ ff.y.`, R`Find $\text{Var}(X)$ to $3$ s.f.`, [A("Var$(X)$", E2 - E * E, 0.005)], [S(R`$E(X^2) = \tfrac{1 + 16 + 81}{14} = 7$`), S(R`$7 - \left(\tfrac{36}{14}\right)^2$`), S(R`$= ${(E2 - E * E).toFixed(3)}$`)])] }
    ]
  });
})();
