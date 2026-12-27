// GCSE Maths and Numeracy mock: Unit 2 (non-calculator), Foundation tier, paper 2. Original questions in WJEC style. 65 marks, 1 h 30 min.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "g2f-m2", gcse: true, subj: "maths", unit: "g2", mins: 90, kit: ["pen", "paper", "nocalc"], total: 65,
    t: ["Arholiad ffug 2: Uned 2, Haen Sylfaenol", "Mock exam 2: Unit 2, Foundation tier"],
    qs: [
      { topic: "g-factors", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 2, R`Ysgrifennwch $60$ fel lluoswm ei ffactorau cysefin.`, R`Write $60$ as a product of its prime factors.`, [W(R`Dull addas, e.e. coeden ffactorau`, R`A suitable method, e.g. a factor tree`), S(R`$2^2 \times 3 \times 5$`)]),
        N("(b)", 1, R`Beth yw ail isradd $81$?`, R`What is the square root of $81$?`, [A("", 9)], [S(R`$9$`)]),
        N("(c)", 1, R`Beth yw'r rhif cysefin nesaf ar ôl $23$?`, R`What is the next prime number after $23$?`, [A("", 29)], [S(R`$29$`)])] },

      { topic: "g-fractions", q: [R`Rhowch eich atebion fel ffracsiynau yn eu ffurf symlaf.`, R`Give your answers as fractions in their simplest form.`], p: [
        N("(a)", 1, R`Symleiddiwch $\tfrac{18}{24}$.`, R`Simplify $\tfrac{18}{24}$.`, [A("", 0.75)], [S(R`$\tfrac34$`)]),
        N("(b)", 2, R`Cyfrifwch $\tfrac56 - \tfrac13$.`, R`Work out $\tfrac56 - \tfrac13$.`, [A("", 0.5)], [S(R`$\tfrac56 - \tfrac26$`), S(R`$= \tfrac36 = \tfrac12$`)]),
        N("(c)", 2, R`Cyfrifwch $\tfrac34 \div \tfrac12$.`, R`Work out $\tfrac34 \div \tfrac12$.`, [A("", 1.5)], [S(R`$\tfrac34 \times \tfrac21$`), S(R`$= \tfrac32$`)])] },

      { topic: "g-algebra", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 1, R`Symleiddiwch $4x \times 3y$.`, R`Simplify $4x \times 3y$.`, [S(R`$12xy$`)]),
        T("(b)", 2, R`Ehangwch a symleiddiwch $2(x + 5) + 3(x - 1)$.`, R`Expand and simplify $2(x + 5) + 3(x - 1)$.`, [S(R`$2x + 10 + 3x - 3$`), S(R`$= 5x + 7$`)]),
        T("(c)", 1, R`Mae beiro'n costio $45$c. Ysgrifennwch fynegiad ar gyfer cost $n$ beiro mewn ceiniogau.`, R`A pen costs $45$p. Write an expression for the cost of $n$ pens in pence.`, [S(R`$45n$`)]),
        T("(d)", 1, R`Ffactoriwch $x^2 + 4x$.`, R`Factorise $x^2 + 4x$.`, [S(R`$x(x + 4)$`)])] },

      { topic: "g-equations", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Datryswch $\dfrac{x}{4} = 7$.`, R`Solve $\dfrac{x}{4} = 7$.`, [A("x", 28)], [S(R`$x = 28$`)]),
        N("(b)", 2, R`Datryswch $5x + 3 = 2x + 18$.`, R`Solve $5x + 3 = 2x + 18$.`, [A("x", 5)], [S(R`$3x = 15$`), S(R`$x = 5$`)]),
        T("(c)", 1, R`Datryswch $2x + 1 > 9$.`, R`Solve $2x + 1 > 9$.`, [S(R`$x > 4$`)]),
        N("(d)", 2, R`Mae Elen yn meddwl am rif. Mae hi'n ei luosi â $3$ ac yn tynnu $8$. Ei hateb yw $25$. Beth oedd ei rhif?`, R`Elen thinks of a number. She multiplies it by $3$ and subtracts $8$. Her answer is $25$. What was her number?`, [A("", 11)], [S(R`$3n - 8 = 25$`), S(R`$n = 11$`)])] },

      { topic: "g-sequences", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Ysgrifennwch y term nesaf yn y dilyniant $1,\ 1,\ 2,\ 3,\ 5,\ \ldots$`, R`Write down the next term in the sequence $1,\ 1,\ 2,\ 3,\ 5,\ \ldots$`, [A("", 8)], [S(R`$3 + 5 = 8$`)]),
        T("(b)", 2, R`Darganfyddwch yr $n$fed term ar gyfer $30,\ 26,\ 22,\ 18,\ \ldots$`, R`Find the $n$th term of $30,\ 26,\ 22,\ 18,\ \ldots$`, [S(R`$-4n$`), S(R`$34 - 4n$`)]),
        T("(c)", 2, R`Ydy $2$ yn derm yn y dilyniant yn rhan (b)? Dangoswch eich gwaith.`, R`Is $2$ a term in the sequence in part (b)? Show your working.`, [S(R`$34 - 4n = 2 \Rightarrow n = 8$`), W(R`Ydy, yr $8$fed term`, R`Yes, the $8$th term`)])] },

      { topic: "g-angles", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Beth yw cyfanswm onglau mewnol pentagon?`, R`What is the sum of the interior angles of a pentagon?`, [A("°", 540)], [S(R`$3 \times 180 = 540$`)]),
        N("(b)", 2, R`Beth yw maint un ongl fewnol hecsagon rheolaidd?`, R`What is the size of one interior angle of a regular hexagon?`, [A("°", 120)], [S(R`$4 \times 180 = 720$`), S(R`$720 \div 6 = 120$`)]),
        N("(c)", 1, R`Mae llinell yn croesi dwy linell baralel. Mae un ongl yn $72°$. Beth yw maint yr ongl gyfatebol $x$?`, R`A line crosses two parallel lines. One angle is $72°$. What is the size of the corresponding angle $x$?`, [A("x", 72)], [S(R`$72°$`)]),
        T("(d)", 2, R`Rhowch reswm dros eich ateb i ran (c).`, R`Give a reason for your answer to part (c).`, [W(R`Mae onglau cyfatebol`, R`Corresponding angles`), W(R`yn hafal`, R`are equal`)])] },

      { topic: "g-prob1", q: [R`Rhowch eich atebion fel ffracsiynau neu ddegolion.`, R`Give your answers as fractions or decimals.`], p: [
        N("(a)", 1, R`Mae dis teg yn cael ei daflu. Beth yw'r tebygolrwydd o gael rhif eilrif?`, R`A fair dice is rolled. What is the probability of getting an even number?`, [A("", 0.5, 0.001)], [S(R`$\tfrac36 = \tfrac12$`)]),
        N("(b)", 1, R`Beth yw'r tebygolrwydd o gael rhif mwy na $4$?`, R`What is the probability of getting a number greater than $4$?`, [A("", 1 / 3, 0.001)], [S(R`$\tfrac26 = \tfrac13$`)]),
        N("(c)", 2, R`Mae dwy geiniog deg yn cael eu taflu. Faint o ganlyniadau posibl sydd, a beth yw'r tebygolrwydd o gael dau ben?`, R`Two fair coins are thrown. How many possible outcomes are there, and what is the probability of getting two heads?`, [A("canlyniadau|outcomes", 4), A("P", 0.25, 0.001)], [W(R`PP, PC, CP, CC: $4$`, R`HH, HT, TH, TT: $4$`), S(R`$\tfrac14$`)]),
        N("(d)", 1, R`Y tebygolrwydd y bydd hi'n bwrw glaw yfory yw $0.35$. Beth yw'r tebygolrwydd na fydd hi'n bwrw glaw?`, R`The probability that it will rain tomorrow is $0.35$. What is the probability that it will not rain?`, [A("", 0.65)], [S(R`$1 - 0.35 = 0.65$`)])] },

      { topic: "g-prob2", q: [R`Mae dau droellwr, pob un wedi'i rifo $1$, $2$, $3$. Mae'r ddau'n cael eu troelli ac mae'r rhifau'n cael eu hadio.`, R`There are two spinners, each numbered $1$, $2$, $3$. Both are spun and the numbers are added.`], p: [
        N("(a)", 1, R`Faint o ganlyniadau posibl sydd?`, R`How many possible outcomes are there?`, [A("", 9)], [S(R`$3 \times 3 = 9$`)]),
        N("(b)", 2, R`Beth yw'r tebygolrwydd mai'r cyfanswm yw $4$? Rhowch eich ateb fel ffracsiwn.`, R`What is the probability that the total is $4$? Give your answer as a fraction.`, [A("", 1 / 3, 0.001)], [S(R`$(1,3), (2,2), (3,1)$`), S(R`$\tfrac39 = \tfrac13$`)]),
        N("(c)", 2, R`Beth yw'r tebygolrwydd bod y cyfanswm yn fwy na $4$? Rhowch eich ateb fel ffracsiwn.`, R`What is the probability that the total is greater than $4$? Give your answer as a fraction.`, [A("", 1 / 3, 0.001)], [S(R`$(2,3), (3,2), (3,3)$`), S(R`$\tfrac39 = \tfrac13$`)])] },

      { topic: "g-linegraphs", q: [R`Mae llinell yn cael ei rhoi gan $y = 2x - 1$.`, R`A line is given by $y = 2x - 1$.`], p: [
        N("(a)", 2, R`Darganfyddwch werth $y$ pan mae $x = -1$ a phan mae $x = 3$.`, R`Find the value of $y$ when $x = -1$ and when $x = 3$.`, [A("x = -1: y", -3), A("x = 3: y", 5)], [S(R`$2(-1) - 1 = -3$`), S(R`$2(3) - 1 = 5$`)]),
        N("(b)", 2, R`Ble mae'r llinell yn croesi'r llinell $y = 5$?`, R`Where does the line cross the line $y = 5$?`, [A("x", 3), A("y", 5)], [S(R`$2x - 1 = 5$`), S(R`$(3, 5)$`)]),
        N("(c)", 1, R`Beth yw graddiant unrhyw linell sy'n baralel i $y = 2x - 1$?`, R`What is the gradient of any line parallel to $y = 2x - 1$?`, [A("", 2)], [S(R`$2$`)])] },

      { topic: "g-transform", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Mae'r pwynt $(-2, 5)$ yn cael ei adlewyrchu yn echelin $y$. Beth yw'r cyfesurynnau newydd?`, R`The point $(-2, 5)$ is reflected in the $y$-axis. What are the new coordinates?`, [A("x", 2), A("y", 5)], [S(R`$(2, 5)$`)]),
        N("(b)", 1, R`Mae'r pwynt $(3, 0)$ yn cael ei gylchdroi $180°$ o amgylch y tarddbwynt. Beth yw'r cyfesurynnau newydd?`, R`The point $(3, 0)$ is rotated $180°$ about the origin. What are the new coordinates?`, [A("x", -3), A("y", 0)], [S(R`$(-3, 0)$`)]),
        N("(c)", 2, R`Mae trawsfudiad yn symud $(1, 4)$ i $(6, 2)$. Beth yw'r fector?`, R`A translation moves $(1, 4)$ to $(6, 2)$. What is the vector?`, [A("x", 5), A("y", -2)], [S(R`$6 - 1 = 5$`), S(R`$2 - 4 = -2$`)]),
        N("(d)", 1, R`Faint o linellau cymesuredd sydd gan bentagon rheolaidd?`, R`How many lines of symmetry does a regular pentagon have?`, [A("", 5)], [S(R`$5$`)])] },

      { topic: "g-indices", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 1, R`Ysgrifennwch $45\,000$ ar ffurf safonol.`, R`Write $45\,000$ in standard form.`, [S(R`$4.5 \times 10^4$`)]),
        N("(b)", 2, R`Cyfrifwch $(3 \times 10^4) \times (2 \times 10^3)$. Rhowch eich ateb ar ffurf safonol.`, R`Work out $(3 \times 10^4) \times (2 \times 10^3)$. Give your answer in standard form.`, [A("", 6e7)], [S(R`$6 \times 10^{4 + 3}$`), S(R`$= 6 \times 10^7$`)]),
        N("(c)", 1, R`Ysgrifennwch $10^{-2}$ fel degolyn.`, R`Write $10^{-2}$ as a decimal.`, [A("", 0.01)], [S(R`$0.01$`)]),
        N("(d)", 1, R`Cyfrifwch $3 + 4 \times 5^2$.`, R`Work out $3 + 4 \times 5^2$.`, [A("", 103)], [S(R`$3 + 4 \times 25 = 103$`)])] },

      { topic: "g-area", q: [R`Mae gan gylch radiws $5$ cm. Rhowch eich atebion yn nhermau $\pi$.`, R`A circle has radius $5$ cm. Give your answers in terms of $\pi$.`], p: [
        T("(a)", 1, R`Beth yw'r enw ar linell sy'n cyffwrdd â chylch mewn un pwynt yn unig?`, R`What is the name for a line that touches a circle at only one point?`, [W(R`Tangiad`, R`Tangent`)]),
        T("(b)", 2, R`Darganfyddwch gylchedd y cylch.`, R`Find the circumference of the circle.`, [S(R`$2 \times \pi \times 5$`), S(R`$10\pi$ cm`)]),
        T("(c)", 2, R`Darganfyddwch arwynebedd y cylch.`, R`Find the area of the circle.`, [S(R`$\pi \times 5^2$`), S(R`$25\pi$ cm²`)])] },

      { topic: "g-congruent", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 1, R`Mae tair ochr un triongl yn hafal i dair ochr triongl arall. Pa amod cyfathiant yw hwn?`, R`The three sides of one triangle are equal to the three sides of another triangle. Which congruence condition is this?`, [W(R`OOO (SSS)`, R`SSS`)]),
        N("(b)", 1, R`Mae gan driongl ochrau $3$ cm, $4$ cm a $5$ cm. Mae gan driongl cyflun ochrau $6$ cm, $8$ cm ac $x$ cm. Darganfyddwch $x$.`, R`A triangle has sides $3$ cm, $4$ cm and $5$ cm. A similar triangle has sides $6$ cm, $8$ cm and $x$ cm. Find $x$.`, [A("x", 10)], [S(R`$5 \times 2 = 10$`)]),
        N("(c)", 1, R`Beth yw'r ffactor graddfa o'r triongl lleiaf i'r mwyaf?`, R`What is the scale factor from the smaller triangle to the larger?`, [A("", 2)], [S(R`$6 \div 3 = 2$`)]),
        T("(d)", 1, R`Ydy'r ddau driongl yn gyfath? Rhowch reswm.`, R`Are the two triangles congruent? Give a reason.`, [W(R`Nac ydyn: maen nhw'r un siâp ond nid yr un maint`, R`No: they are the same shape but not the same size`)])] }
    ]
  });
})();
