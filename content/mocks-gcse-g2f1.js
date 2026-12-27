// GCSE Maths and Numeracy mock: Unit 2 (non-calculator), Foundation tier, paper 1. Original questions in WJEC style. 65 marks, 1 h 30 min.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "g2f-m1", gcse: true, subj: "maths", unit: "g2", mins: 90, kit: ["pen", "paper", "nocalc"], total: 65,
    t: ["Arholiad ffug 1: Uned 2, Haen Sylfaenol", "Mock exam 1: Unit 2, Foundation tier"],
    qs: [
      { topic: "g-factors", q: [R`Dyma chwe rhif: $12,\ 15,\ 17,\ 21,\ 25,\ 27$. O'r rhestr, ysgrifennwch:`, R`Here are six numbers: $12,\ 15,\ 17,\ 21,\ 25,\ 27$. From the list, write down:`], p: [
        N("(a)", 1, R`rif cysefin`, R`a prime number`, [A("", 17)], [S(R`$17$`)]),
        N("(b)", 1, R`rif sgwâr`, R`a square number`, [A("", 25)], [S(R`$25$`)]),
        N("(c)", 1, R`rif ciwb`, R`a cube number`, [A("", 27)], [S(R`$27$`)]),
        N("(d)", 1, R`lluosrif o $7$`, R`a multiple of $7$`, [A("", 21)], [S(R`$21$`)])] },

      { topic: "g-fractions", q: [R`Rhowch eich atebion fel ffracsiynau yn eu ffurf symlaf lle mae angen.`, R`Give your answers as fractions in their simplest form where needed.`], p: [
        N("(a)", 1, R`Cyfrifwch $\tfrac34$ o $56$.`, R`Work out $\tfrac34$ of $56$.`, [A("", 42)], [S(R`$56 \div 4 \times 3 = 42$`)]),
        N("(b)", 2, R`Cyfrifwch $\tfrac23 + \tfrac14$.`, R`Work out $\tfrac23 + \tfrac14$.`, [A("", 11 / 12)], [S(R`$\tfrac{8}{12} + \tfrac{3}{12}$`), S(R`$= \tfrac{11}{12}$`)]),
        N("(c)", 2, R`Cyfrifwch $1\tfrac12 \times \tfrac23$.`, R`Work out $1\tfrac12 \times \tfrac23$.`, [A("", 1)], [S(R`$\tfrac32 \times \tfrac23$`), S(R`$= 1$`)])] },

      { topic: "g-algebra", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 1, R`Symleiddiwch $3a + 5b - a + 2b$.`, R`Simplify $3a + 5b - a + 2b$.`, [S(R`$2a + 7b$`)]),
        T("(b)", 1, R`Ehangwch $4(2x - 3)$.`, R`Expand $4(2x - 3)$.`, [S(R`$8x - 12$`)]),
        T("(c)", 1, R`Ffactoriwch $6y + 15$.`, R`Factorise $6y + 15$.`, [S(R`$3(2y + 5)$`)]),
        N("(d)", 2, R`Darganfyddwch werth $2a^2 - 5b$ pan mae $a = 3$ a $b = -2$.`, R`Find the value of $2a^2 - 5b$ when $a = 3$ and $b = -2$.`, [A("", 28)], [S(R`$2 \times 9 - 5 \times (-2)$`), S(R`$= 18 + 10 = 28$`)])] },

      { topic: "g-equations", q: [R`Datryswch.`, R`Solve.`], p: [
        N("(a)", 1, R`$x + 9 = 4$`, R`$x + 9 = 4$`, [A("x", -5)], [S(R`$x = -5$`)]),
        N("(b)", 2, R`$4x - 7 = 21$`, R`$4x - 7 = 21$`, [A("x", 7)], [S(R`$4x = 28$`), S(R`$x = 7$`)]),
        N("(c)", 2, R`$3(x + 2) = x + 14$`, R`$3(x + 2) = x + 14$`, [A("x", 4)], [S(R`$3x + 6 = x + 14$`), S(R`$2x = 8$, $x = 4$`)])] },

      { topic: "g-sequences", q: [R`Dyma ddilyniant: $5,\ 9,\ 13,\ 17,\ \ldots$`, R`Here is a sequence: $5,\ 9,\ 13,\ 17,\ \ldots$`], p: [
        N("(a)", 1, R`Ysgrifennwch y ddau derm nesaf.`, R`Write down the next two terms.`, [A("", 21), A("", 25)], [S(R`$21,\ 25$`)]),
        T("(b)", 2, R`Darganfyddwch yr $n$fed term.`, R`Find the $n$th term.`, [S(R`$4n$`), S(R`$4n + 1$`)]),
        N("(c)", 2, R`Beth yw'r $20$fed term?`, R`What is the $20$th term?`, [A("", 81)], [S(R`$4 \times 20 + 1$`), S(R`$= 81$`)])] },

      { topic: "g-angles", q: [R`Atebwch bob rhan. Dydy'r diagramau ddim wedi'u lluniadu wrth raddfa.`, R`Answer every part. The diagrams are not drawn to scale.`], p: [
        N("(a)", 1, R`Mae dwy ongl ar linell syth. Mae un yn $115°$. Beth yw'r llall?`, R`Two angles are on a straight line. One is $115°$. What is the other?`, [A("°", 65)], [S(R`$180 - 115 = 65$`)]),
        N("(b)", 1, R`Mae gan driongl onglau $48°$ a $67°$. Beth yw'r drydedd ongl?`, R`A triangle has angles $48°$ and $67°$. What is the third angle?`, [A("°", 65)], [S(R`$180 - 48 - 67 = 65$`)]),
        N("(c)", 1, R`Mae'r ongl rhwng dwy ochr hafal triongl isosgeles yn $40°$. Beth yw maint pob un o'r ddwy ongl arall?`, R`The angle between the two equal sides of an isosceles triangle is $40°$. What is the size of each of the other two angles?`, [A("°", 70)], [S(R`$(180 - 40) \div 2 = 70$`)]),
        N("(d)", 2, R`Mae onglau o amgylch pwynt yn $90°$, $130°$ a $2x$. Darganfyddwch $x$.`, R`The angles around a point are $90°$, $130°$ and $2x$. Find $x$.`, [A("x", 70)], [S(R`$2x = 360 - 220 = 140$`), S(R`$x = 70$`)])] },

      { topic: "g-prob1", q: [R`Mae $4$ cownter coch, $6$ chownter gwyrdd a $2$ gownter melyn mewn bag. Mae un cownter yn cael ei dynnu allan ar hap.`, R`A bag has $4$ red, $6$ green and $2$ yellow counters. One counter is taken out at random.`], p: [
        N("(a)", 1, R`Beth yw'r tebygolrwydd ei fod yn wyrdd? Rhowch eich ateb fel ffracsiwn.`, R`What is the probability that it is green? Give your answer as a fraction.`, [A("", 0.5, 0.001)], [S(R`$\tfrac{6}{12} = \tfrac12$`)]),
        N("(b)", 2, R`Beth yw'r tebygolrwydd nad yw'n goch? Rhowch eich ateb fel ffracsiwn.`, R`What is the probability that it is not red? Give your answer as a fraction.`, [A("", 2 / 3, 0.001)], [S(R`$\tfrac{8}{12}$`), S(R`$= \tfrac23$`)]),
        N("(c)", 2, R`Mae cownter yn cael ei dynnu allan a'i roi'n ôl $60$ gwaith. Sawl gwaith byddech chi'n disgwyl cael cownter melyn?`, R`A counter is taken out and put back $60$ times. How many times would you expect a yellow counter?`, [A("", 10)], [S(R`$\tfrac{2}{12} \times 60$`), S(R`$= 10$`)])] },

      { topic: "g-indices", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Cyfrifwch $5^3$.`, R`Work out $5^3$.`, [A("", 125)], [S(R`$125$`)]),
        N("(b)", 2, R`Cyfrifwch $\sqrt{144} + \sqrt[3]{64}$.`, R`Work out $\sqrt{144} + \sqrt[3]{64}$.`, [A("", 16)], [S(R`$12 + 4$`), S(R`$= 16$`)]),
        T("(c)", 1, R`Symleiddiwch $x^4 \times x^3$.`, R`Simplify $x^4 \times x^3$.`, [S(R`$x^7$`)]),
        N("(d)", 1, R`Cyfrifwch $2^0 + 2^3$.`, R`Work out $2^0 + 2^3$.`, [A("", 9)], [S(R`$1 + 8 = 9$`)])] },

      { topic: "g-linegraphs", q: [R`Mae llinell yn cael ei rhoi gan $y = 3x - 5$.`, R`A line is given by $y = 3x - 5$.`], p: [
        N("(a)", 2, R`Ysgrifennwch raddiant y llinell a'r rhyngdoriad-$y$.`, R`Write down the gradient of the line and the $y$-intercept.`, [A("m", 3), A("c", -5)], [S(R`$m = 3$`), S(R`$c = -5$`)]),
        T("(b)", 1, R`Ydy'r pwynt $(2, 1)$ ar y llinell? Dangoswch sut rydych chi'n gwybod.`, R`Is the point $(2, 1)$ on the line? Show how you know.`, [W(R`Ydy: $3 \times 2 - 5 = 1$`, R`Yes: $3 \times 2 - 5 = 1$`)]),
        N("(c)", 2, R`Mae llinell arall, $y = 2x + 6$, yn croesi echelin $x$. Beth yw gwerth $x$ yn y pwynt hwn?`, R`Another line, $y = 2x + 6$, crosses the $x$-axis. What is the value of $x$ at this point?`, [A("x", -3)], [S(R`$0 = 2x + 6$`), S(R`$x = -3$`)])] },

      { topic: "g-transform", q: [R`Mae gan bwynt $P$ gyfesurynnau $(4, 1)$.`, R`Point $P$ has coordinates $(4, 1)$.`], p: [
        N("(a)", 2, R`Mae $P$ yn cael ei drawsfudo gan y fector $\begin{pmatrix} -3 \\ 2 \end{pmatrix}$. Beth yw'r cyfesurynnau newydd?`, R`$P$ is translated by the vector $\begin{pmatrix} -3 \\ 2 \end{pmatrix}$. What are the new coordinates?`, [A("x", 1), A("y", 3)], [S(R`$4 - 3 = 1$`), S(R`$1 + 2 = 3$`)]),
        N("(b)", 1, R`Mae $P$ yn cael ei adlewyrchu yn echelin $x$. Beth yw'r cyfesurynnau newydd?`, R`$P$ is reflected in the $x$-axis. What are the new coordinates?`, [A("x", 4), A("y", -1)], [S(R`$(4, -1)$`)]),
        N("(c)", 1, R`Mae ochr $5$ cm o hyd yn cael ei helaethu gyda ffactor graddfa $3$. Pa mor hir yw hi nawr?`, R`A side $5$ cm long is enlarged by scale factor $3$. How long is it now?`, [A("cm", 15)], [S(R`$5 \times 3 = 15$`)]),
        T("(d)", 1, R`Mae siâp yn cael ei droi $90°$ o amgylch pwynt. Beth yw enw'r math hwn o drawsffurfiad?`, R`A shape is turned $90°$ about a point. What is the name of this type of transformation?`, [W(R`Cylchdro`, R`Rotation`)])] },

      { topic: "g-factors", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Darganfyddwch FfCM $24$ a $36$.`, R`Find the HCF of $24$ and $36$.`, [A("", 12)], [S(R`$12$`)]),
        N("(b)", 2, R`Darganfyddwch LCM $6$ ac $8$.`, R`Find the LCM of $6$ and $8$.`, [A("", 24)], [S(R`$6, 12, 18, 24$; $8, 16, 24$`), S(R`$24$`)]),
        N("(c)", 2, R`Mae un bws yn gadael bob $6$ munud ac un arall bob $8$ munud. Mae'r ddau'n gadael gyda'i gilydd am $09{:}00$. Pryd byddan nhw'n gadael gyda'i gilydd nesaf?`, R`One bus leaves every $6$ minutes and another every $8$ minutes. Both leave together at $09{:}00$. When will they next leave together?`, [A("awr|hour", 9), A("munud|minutes", 24)], [W(R`LCM $6$ ac $8$ $= 24$`, R`LCM of $6$ and $8$ $= 24$`), S(R`$09{:}24$`)])] },

      { topic: "g-fractions", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Ysgrifennwch $0.7$ fel canran.`, R`Write $0.7$ as a percentage.`, [A("%", 70)], [S(R`$70\%$`)]),
        N("(b)", 1, R`Ysgrifennwch $\tfrac{3}{20}$ fel degolyn.`, R`Write $\tfrac{3}{20}$ as a decimal.`, [A("", 0.15)], [S(R`$0.15$`)]),
        N("(c)", 2, R`Cyfrifwch $45\%$ o $260$.`, R`Work out $45\%$ of $260$.`, [A("", 117)], [S(R`$10\% = 26$, $5\% = 13$`), S(R`$4 \times 26 + 13 = 117$`)]),
        T("(d)", 2, R`Pa un yw'r mwyaf: $0.6$, $\tfrac58$ neu $62\%$? Dangoswch eich gwaith.`, R`Which is the largest: $0.6$, $\tfrac58$ or $62\%$? Show your working.`, [S(R`$\tfrac58 = 0.625$, $62\% = 0.62$`), S(R`$\tfrac58$`)])] },

      { topic: "g-formulae", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Perimedr petryal yw $P = 2l + 2w$. Darganfyddwch $P$ pan mae $l = 8$ a $w = 5$.`, R`The perimeter of a rectangle is $P = 2l + 2w$. Find $P$ when $l = 8$ and $w = 5$.`, [A("P", 26)], [S(R`$16 + 10 = 26$`)]),
        N("(b)", 2, R`Mae cost llogi beic, $C$ punt, yn cael ei rhoi gan $C = 15 + 4h$, lle $h$ yw nifer yr oriau. Darganfyddwch $h$ pan mae $C = 47$.`, R`The cost of hiring a bike, $C$ pounds, is given by $C = 15 + 4h$, where $h$ is the number of hours. Find $h$ when $C = 47$.`, [A("h", 8)], [S(R`$4h = 32$`), S(R`$h = 8$`)]),
        T("(c)", 2, R`Gwnewch $w$ yn destun $P = 2l + 2w$.`, R`Make $w$ the subject of $P = 2l + 2w$.`, [S(R`$2w = P - 2l$`), S(R`$w = \dfrac{P - 2l}{2}$`)])] }
    ]
  });
})();
