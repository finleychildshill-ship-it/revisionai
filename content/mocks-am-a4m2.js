// Level 2 Additional Maths mock: Unit 4 Statistics, paper 2. Original questions in WJEC style, not WJEC papers.
// 40 marks, 50 minutes, calculator allowed. No grade boundaries.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const sd = Math.sqrt(20600 / 40 - 20.5 ** 2), q1 = 10 + ((10 - 6) / 14) * 10, q3 = 20 + ((30 - 20) / 12) * 10;
  (window.MOCKS = window.MOCKS || []).push({
    id: "am4-m2", gcse: true, subj: "addmaths", unit: "am4", mins: 50, kit: ["pen", "paper", "calc"], total: 40,
    t: ["Arholiad ffug 2: Uned 4, Ystadegaeth", "Mock exam 2: Unit 4, Statistics"],
    qs: [
      { topic: "am-prob", q: [R`Mae $A$ a $B$ yn annibynnol, gyda $P(A) = 0.4$ a $P(B) = 0.25$.`, R`$A$ and $B$ are independent, with $P(A) = 0.4$ and $P(B) = 0.25$.`], p: [
        N("(a)", 1, R`Darganfyddwch $P(A \cap B)$.`, R`Find $P(A \cap B)$.`, [A("$P$", 0.1, 0.0005)], [S(R`$0.4 \times 0.25 = 0.1$`)]),
        N("(b)", 2, R`Darganfyddwch $P(A \cup B)$.`, R`Find $P(A \cup B)$.`, [A("$P$", 0.55, 0.0005)], [S(R`$0.4 + 0.25 - 0.1$`), S(R`$= 0.55$`)]),
        N("(c)", 1, R`Darganfyddwch y tebygolrwydd nad yw'r naill na'r llall yn digwydd.`, R`Find the probability that neither happens.`, [A("$P$", 0.45, 0.0005)], [S(R`$1 - 0.55 = 0.45$`)]),
        T("(d)", 2, R`Ydy $A$ a $B$ yn gyd-anghynhwysol? Rhowch reswm.`, R`Are $A$ and $B$ mutually exclusive? Give a reason.`, [W(R`Nac ydyn`, R`No`), W(R`$P(A \cap B) = 0.1 \ne 0$`, R`$P(A \cap B) = 0.1 \ne 0$`)])] },
      { topic: "am-spread", q: [R`Amseroedd aros $40$ claf (munudau): $0 \le t < 10$: $6$; $10 \le t < 20$: $14$; $20 \le t < 30$: $12$; $30 \le t < 40$: $8$.`, R`The waiting times of $40$ patients (minutes): $0 \le t < 10$: $6$; $10 \le t < 20$: $14$; $20 \le t < 30$: $12$; $30 \le t < 40$: $8$.`], p: [
        N("(a)", 3, R`Amcangyfrifwch y cymedr.`, R`Estimate the mean.`, [A("$\\bar x$", 20.5)], [W(R`Canolbwyntiau $5, 15, 25, 35$`, R`Midpoints $5, 15, 25, 35$`), S(R`$\sum fx = 30 + 210 + 300 + 280 = 820$`), S(R`$820 \div 40 = 20.5$`)]),
        N("(b)", 3, R`Amcangyfrifwch y gwyriad safonol i $3$ ff.y.`, R`Estimate the standard deviation to $3$ s.f.`, [A("$\\sigma$", sd, 0.005)], [S(R`$\sum fx^2 = 20\,600$`), S(R`$\tfrac{20\,600}{40} - 20.5^2 = 94.75$`), S(R`$\sigma = ${sd.toFixed(2)}$`)]),
        T("(c)", 2, R`Pam mae'r gwerthoedd hyn yn amcangyfrifon?`, R`Why are these values estimates?`, [W(R`Mae'r data wedi'i grwpio`, R`The data are grouped`), W(R`Mae canolbwyntiau'n cael eu defnyddio yn lle'r gwerthoedd union`, R`Midpoints are used instead of the exact values`)])] },
      { topic: "am-sdiag", q: [R`Defnyddiwch yr un data. Plotiwch gromlin amlder cronnus mewn llinellau syth rhwng y pwyntiau.`, R`Use the same data. Plot a cumulative frequency graph with straight lines between the points.`], p: [
        N("(a)", 2, R`Darganfyddwch y canolrif.`, R`Find the median.`, [A("canolrif|median", 20)], [W(R`Amleddau cronnus $6, 20, 32, 40$`, R`Cumulative frequencies $6, 20, 32, 40$`), W(R`Y $20$fed gwerth yw $20$`, R`The $20$th value is at $20$`)]),
        N("(b)", 2, R`Amcangyfrifwch $Q_1$ i $3$ ff.y.`, R`Estimate $Q_1$ to $3$ s.f.`, [A("$Q_1$", q1, 0.05)], [W(R`$Q_1$ ar $10$`, R`$Q_1$ at $10$`), S(R`$10 + \tfrac{4}{14} \times 10 = ${q1.toFixed(1)}$`)]),
        N("(c)", 2, R`Amcangyfrifwch $Q_3$ i $3$ ff.y.`, R`Estimate $Q_3$ to $3$ s.f.`, [A("$Q_3$", q3, 0.05)], [W(R`$Q_3$ ar $30$`, R`$Q_3$ at $30$`), S(R`$20 + \tfrac{10}{12} \times 10 = ${q3.toFixed(1)}$`)]),
        N("(d)", 1, R`Darganfyddwch yr ABCh i $3$ ff.y.`, R`Find the IQR to $3$ s.f.`, [A("ABCh|IQR", q3 - q1, 0.1)], [S(R`$${q3.toFixed(1)} - ${q1.toFixed(1)} = ${(q3 - q1).toFixed(1)}$`)])] },
      { topic: "am-bivar", q: [R`Llinell atchweliad gwerthiant hufen iâ $y$ (degau o sgwpiau) yn erbyn tymheredd $x$ (°C) yw $y = 3.2 + 0.85x$, ar gyfer data gyda $10 \le x \le 30$.`, R`The regression line of ice cream sales $y$ (scoops, in tens) on temperature $x$ (°C) is $y = 3.2 + 0.85x$, for data with $10 \le x \le 30$.`], p: [
        N("(a)", 2, R`Rhagfynegwch $y$ pan $x = 24$.`, R`Predict $y$ when $x = 24$.`, [A("$y$", 23.6)], [S(R`$3.2 + 0.85 \times 24$`), S(R`$= 23.6$`)]),
        T("(b)", 2, R`Esboniwch ystyr $0.85$ yn y cyd-destun hwn.`, R`Explain the meaning of $0.85$ in this context.`, [W(R`Am bob cynnydd o $1$°C`, R`For every $1$°C increase`), W(R`mae'r gwerthiant yn codi tua $0.85$ (deg sgŵp)`, R`Sales rise by about $0.85$ (tens of scoops)`)]),
        T("(c)", 2, R`Pam na ddylech chi ddefnyddio'r llinell i ragfynegi'r gwerthiant pan $x = 40$?`, R`Why shouldn't you use the line to predict sales when $x = 40$?`, [W(R`Mae $40$ y tu allan i ystod y data`, R`$40$ is outside the range of the data`), W(R`Allosod: efallai nad yw'r patrwm yn parhau`, R`Extrapolation: the pattern may not continue`)])] },
      { topic: "am-drv", q: [R`Mewn gêm, mae'n costio £$2$ i chwarae. Rydych chi'n ennill £$10$ gyda thebygolrwydd $0.1$, £$2$ gyda thebygolrwydd $0.3$, a dim byd fel arall. Gadewch i $X$ fod yr enillion (£).`, R`In a game, it costs £$2$ to play. You win £$10$ with probability $0.1$, £$2$ with probability $0.3$, and nothing otherwise. Let $X$ be the winnings (£).`], p: [
        N("(a)", 3, R`Darganfyddwch yr elw disgwyliedig ar bob gêm.`, R`Find the expected profit per game.`, [A("£", -0.4, 0.0005)], [S(R`$E(X) = 10(0.1) + 2(0.3) = 1.6$`, 2), W(R`$1.6 - 2 = -0.4$: colled o £$0.40$`, R`$1.6 - 2 = -0.4$: a loss of £$0.40$`)]),
        N("(b)", 3, R`Darganfyddwch $\text{Var}(X)$.`, R`Find $\text{Var}(X)$.`, [A("Var$(X)$", 8.64, 0.0005)], [S(R`$E(X^2) = 100(0.1) + 4(0.3) = 11.2$`), S(R`$11.2 - 1.6^2$`), S(R`$= 8.64$`)])] },
      { topic: "am-sdiag", q: [R`Dyma faint o lyfrau a ddarllenodd $11$ disgybl mewn blwyddyn: $3, 5, 7, 8, 9, 12, 13, 15, 18, 22, 40$.`, R`Here are the numbers of books $11$ pupils read in a year: $3, 5, 7, 8, 9, 12, 13, 15, 18, 22, 40$.`], p: [
        N("(a)", 3, R`Darganfyddwch y canolrif, $Q_1$ a $Q_3$.`, R`Find the median, $Q_1$ and $Q_3$.`, [A("canolrif|median", 12), A("$Q_1$", 7), A("$Q_3$", 18)], [W(R`Canolrif: $6$ed gwerth $= 12$`, R`Median: $6$th value $= 12$`), W(R`$Q_1$: $3$ydd gwerth $= 7$`, R`$Q_1$: $3$rd value $= 7$`), W(R`$Q_3$: $9$fed gwerth $= 18$`, R`$Q_3$: $9$th value $= 18$`)]),
        T("(b)", 2, R`Dangoswch fod $40$ yn allanolyn.`, R`Show that $40$ is an outlier.`, [W(R`ABCh $= 11$; $18 + 16.5 = 34.5$`, R`IQR $= 11$; $18 + 16.5 = 34.5$`), W(R`$40 > 34.5$, felly allanolyn`, R`$40 > 34.5$, so an outlier`)]),
        T("(c)", 2, R`Pa gyfartaledd sy'n fwyaf addas ar gyfer y data hyn? Rhowch reswm.`, R`Which average is most suitable for these data? Give a reason.`, [W(R`Y canolrif`, R`The median`), W(R`Dydy'r allanolyn ($40$) ddim yn effeithio arno`, R`It isn't affected by the outlier ($40$)`)])] }
    ]
  });
})();
