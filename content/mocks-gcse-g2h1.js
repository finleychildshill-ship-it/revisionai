// GCSE Maths and Numeracy mock: Unit 2 (non-calculator), Higher tier, paper 1. Original questions in WJEC style. 80 marks, 1 h 45 min.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "g2h-m1", gcse: true, subj: "maths", unit: "g2", mins: 105, kit: ["pen", "paper", "nocalc"], total: 80,
    t: ["Arholiad ffug 1: Uned 2, Haen Uwch", "Mock exam 1: Unit 2, Higher tier"],
    qs: [
      { topic: "g-factors", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 2, R`Ysgrifennwch $360$ fel lluoswm ei ffactorau cysefin. Rhowch eich ateb ar ffurf indecs.`, R`Write $360$ as a product of its prime factors. Give your answer in index form.`, [W(R`Dull addas, e.e. coeden ffactorau`, R`A suitable method, e.g. a factor tree`), S(R`$2^3 \times 3^2 \times 5$`)]),
        N("(b)", 1, R`Darganfyddwch FfCM $360$ ac $84$.`, R`Find the HCF of $360$ and $84$.`, [A("", 12)], [S(R`$84 = 2^2 \times 3 \times 7$, $2^2 \times 3 = 12$`)]),
        N("(c)", 1, R`Darganfyddwch LCM $360$ ac $84$.`, R`Find the LCM of $360$ and $84$.`, [A("", 2520)], [S(R`$2^3 \times 3^2 \times 5 \times 7 = 2520$`)])] },

      { topic: "g-fractions", q: [R`Rhowch bob ateb fel ffracsiwn yn ei ffurf symlaf (er enghraifft $7/3$).`, R`Give each answer as a fraction in its simplest form (for example $7/3$).`], p: [
        N("(a)", 2, R`Cyfrifwch $2\tfrac34 + 1\tfrac56$. Rhowch eich ateb fel ffracsiwn pendrwm.`, R`Work out $2\tfrac34 + 1\tfrac56$. Give your answer as an improper fraction.`, [A("", 55 / 12)], [S(R`$\tfrac{33}{12} + \tfrac{22}{12}$`), S(R`$= \tfrac{55}{12}$`)]),
        N("(b)", 2, R`Cyfrifwch $3\tfrac13 \div 1\tfrac19$.`, R`Work out $3\tfrac13 \div 1\tfrac19$.`, [A("", 3)], [S(R`$\tfrac{10}{3} \times \tfrac{9}{10}$`), S(R`$= 3$`)]),
        N("(c)", 1, R`Ysgrifennwch $0.\dot{3}\dot{6}$ fel ffracsiwn.`, R`Write $0.\dot{3}\dot{6}$ as a fraction.`, [A("", 4 / 11)], [S(R`$\tfrac{36}{99} = \tfrac{4}{11}$`)])] },

      { topic: "g-indices", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Cyfrifwch $27^{\frac23}$.`, R`Work out $27^{\frac23}$.`, [A("", 9)], [S(R`$3^2 = 9$`)]),
        N("(b)", 1, R`Cyfrifwch $16^{-\frac12}$.`, R`Work out $16^{-\frac12}$.`, [A("", 0.25)], [S(R`$\tfrac14$`)]),
        T("(c)", 2, R`Symleiddiwch $(2x^3y)^4$.`, R`Simplify $(2x^3y)^4$.`, [S(R`$16$`), S(R`$x^{12}y^4$`)]),
        N("(d)", 2, R`Cyfrifwch $(4 \times 10^5) \times (6 \times 10^{-2})$. Rhowch eich ateb ar ffurf safonol.`, R`Work out $(4 \times 10^5) \times (6 \times 10^{-2})$. Give your answer in standard form.`, [A("", 24000)], [S(R`$24 \times 10^3$`), S(R`$= 2.4 \times 10^4$`)])] },

      { topic: "g-surds", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 1, R`Symleiddiwch $\sqrt{72}$.`, R`Simplify $\sqrt{72}$.`, [S(R`$6\sqrt2$`)]),
        N("(b)", 2, R`Ehangwch a symleiddiwch $(3 + \sqrt5)(3 - \sqrt5)$.`, R`Expand and simplify $(3 + \sqrt5)(3 - \sqrt5)$.`, [A("", 4)], [S(R`$9 - 3\sqrt5 + 3\sqrt5 - 5$`), S(R`$= 4$`)]),
        T("(c)", 2, R`Rhesymolwch enwadur $\dfrac{10}{\sqrt5}$ a symleiddiwch.`, R`Rationalise the denominator of $\dfrac{10}{\sqrt5}$ and simplify.`, [S(R`$\dfrac{10\sqrt5}{5}$`), S(R`$= 2\sqrt5$`)])] },

      { topic: "g-equations", q: [R`Datryswch.`, R`Solve.`], p: [
        N("(a)", 2, R`$5(x - 3) = 2x + 9$`, R`$5(x - 3) = 2x + 9$`, [A("x", 8)], [S(R`$5x - 15 = 2x + 9$`), S(R`$3x = 24$, $x = 8$`)]),
        N("(b)", 3, R`$\dfrac{x + 4}{3} - \dfrac{x - 1}{2} = 1$`, R`$\dfrac{x + 4}{3} - \dfrac{x - 1}{2} = 1$`, [A("x", 5)], [S(R`$2(x + 4) - 3(x - 1) = 6$`), S(R`$-x + 11 = 6$`), S(R`$x = 5$`)]),
        N("(c)", 1, R`Beth yw'r cyfanrif mwyaf sy'n bodloni $3x - 7 < 11$?`, R`What is the greatest integer that satisfies $3x - 7 < 11$?`, [A("x", 5)], [W(R`$x < 6$, felly $5$`, R`$x < 6$, so $5$`)])] },

      { topic: "g-quadratics", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 2, R`Ffactoriwch $x^2 - 3x - 28$.`, R`Factorise $x^2 - 3x - 28$.`, [W(R`Dau rif sy'n lluosi i $-28$ ac yn adio i $-3$`, R`Two numbers that multiply to $-28$ and add to $-3$`), S(R`$(x - 7)(x + 4)$`)]),
        N("(b)", 3, R`Datryswch $2x^2 + 7x - 15 = 0$.`, R`Solve $2x^2 + 7x - 15 = 0$.`, [A("lleiaf|smaller", -5), A("mwyaf|larger", 1.5)], [S(R`$(2x - 3)(x + 5) = 0$`), S(R`$x = \tfrac32$`), S(R`$x = -5$`)]),
        N("(c)", 1, R`Ysgrifennwch $x^2 + 8x + 3$ ar y ffurf $(x + a)^2 + b$.`, R`Write $x^2 + 8x + 3$ in the form $(x + a)^2 + b$.`, [A("a", 4), A("b", -13)], [S(R`$(x + 4)^2 - 16 + 3 = (x + 4)^2 - 13$`)])] },

      { topic: "g-simult", q: [R`Atebwch y ddwy ran.`, R`Answer both parts.`], p: [
        N("(a)", 4, R`Datryswch yr hafaliadau cydamserol $3x + 2y = 17$ a $5x - 3y = 3$.`, R`Solve the simultaneous equations $3x + 2y = 17$ and $5x - 3y = 3$.`, [A("x", 3), A("y", 4)],
          [S(R`$9x + 6y = 51$, $10x - 6y = 6$`), S(R`$19x = 57$`), S(R`$x = 3$`), S(R`$y = 4$`)]),
        N("(b)", 3, R`Mae $2$ goffi a $3$ chacen yn costio £$11.50$. Mae $1$ coffi a $2$ gacen yn costio £$7$. Darganfyddwch gost coffi a chost cacen.`, R`$2$ coffees and $3$ cakes cost £$11.50$. $1$ coffee and $2$ cakes cost £$7$. Find the cost of a coffee and the cost of a cake.`, [A("coffi|coffee £", 2, 0.005), A("cacen|cake £", 2.5, 0.005)],
          [S(R`$2c + 3k = 11.5$, $c + 2k = 7$`), S(R`$2c + 4k = 14 \Rightarrow k = 2.5$`), S(R`$c = 2$`)])] },

      { topic: "g-sequences", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 2, R`Darganfyddwch yr $n$fed term ar gyfer y dilyniant $7,\ 11,\ 15,\ 19,\ \ldots$`, R`Find the $n$th term of the sequence $7,\ 11,\ 15,\ 19,\ \ldots$`, [S(R`$4n$`), S(R`$4n + 3$`)]),
        T("(b)", 1, R`Ydy $150$ yn derm yn y dilyniant hwn? Rhowch reswm.`, R`Is $150$ a term in this sequence? Give a reason.`, [W(R`Nac ydy: $4n + 3 = 150$ yn rhoi $n = 36.75$, sydd ddim yn gyfanrif`, R`No: $4n + 3 = 150$ gives $n = 36.75$, which is not a whole number`)]),
        T("(c)", 2, R`Darganfyddwch yr $n$fed term ar gyfer y dilyniant cwadratig $3,\ 8,\ 15,\ 24,\ 35,\ \ldots$`, R`Find the $n$th term of the quadratic sequence $3,\ 8,\ 15,\ 24,\ 35,\ \ldots$`, [W(R`Ail wahaniaeth $2$, felly $n^2$`, R`Second difference $2$, so $n^2$`), S(R`$n^2 + 2n$`)])] },

      { topic: "g-angles", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Cyfrifwch ongl fewnol decagon rheolaidd ($10$ ochr).`, R`Work out the interior angle of a regular decagon ($10$ sides).`, [A("°", 144)], [S(R`$360 \div 10 = 36$`), S(R`$180 - 36 = 144$`)]),
        N("(b)", 1, R`Ongl allanol polygon rheolaidd yw $24°$. Faint o ochrau sydd ganddo?`, R`The exterior angle of a regular polygon is $24°$. How many sides does it have?`, [A("", 15)], [S(R`$360 \div 24 = 15$`)]),
        N("(c)", 2, R`Onglau triongl yw $x$, $2x + 10$ a $3x - 40$ (mewn graddau). Darganfyddwch $x$.`, R`The angles of a triangle are $x$, $2x + 10$ and $3x - 40$ (in degrees). Find $x$.`, [A("x", 35)], [S(R`$6x - 30 = 180$`), S(R`$x = 35$`)]),
        N("(d)", 1, R`Beth yw ongl fwyaf y triongl yn rhan (c)?`, R`What is the largest angle of the triangle in part (c)?`, [A("°", 80)], [S(R`$35$, $80$, $65$`)])] },

      { topic: "g-circles", q: [R`Mae $O$ yn ganol cylch. Mae $A$, $B$, $C$ a $D$ ar y cylchyn.`, R`$O$ is the centre of a circle. $A$, $B$, $C$ and $D$ are on the circumference.`], p: [
        N("(a)", 1, R`Mae ongl $AOB = 124°$, ac mae $C$ ar yr arc fwyaf. Darganfyddwch ongl $ACB$.`, R`Angle $AOB = 124°$, and $C$ is on the major arc. Find angle $ACB$.`, [A("°", 62)], [S(R`$124 \div 2 = 62$`)]),
        N("(b)", 1, R`Mae $ABCD$ yn bedrochr cylchol ac mae ongl $ABC = 103°$. Darganfyddwch ongl $ADC$.`, R`$ABCD$ is a cyclic quadrilateral and angle $ABC = 103°$. Find angle $ADC$.`, [A("°", 77)], [S(R`$180 - 103 = 77$`)]),
        T("(c)", 2, R`Rhowch reswm dros eich ateb i ran (b).`, R`Give a reason for your answer to part (b).`, [W(R`Mae onglau cyferbyn mewn pedrochr cylchol`, R`Opposite angles in a cyclic quadrilateral`), W(R`yn adio i $180°$`, R`add up to $180°$`)]),
        N("(d)", 1, R`Mae tangiad i'r cylch yn $A$. Yr ongl rhwng y tangiad a'r cord $AB$ yw $58°$. Beth yw'r ongl yn y segment eiledol?`, R`A tangent to the circle touches it at $A$. The angle between the tangent and the chord $AB$ is $58°$. What is the angle in the alternate segment?`, [A("°", 58)], [S(R`$58°$`)])] },

      { topic: "g-linegraphs", q: [R`Mae llinell syth $L$ yn mynd drwy $(-2, 5)$ a $(4, -7)$.`, R`A straight line $L$ passes through $(-2, 5)$ and $(4, -7)$.`], p: [
        N("(a)", 2, R`Darganfyddwch raddiant $L$.`, R`Find the gradient of $L$.`, [A("", -2)], [S(R`$\dfrac{-7 - 5}{4 - (-2)}$`), S(R`$= -2$`)]),
        T("(b)", 1, R`Darganfyddwch hafaliad $L$.`, R`Find the equation of $L$.`, [S(R`$y = -2x + 1$`)]),
        T("(c)", 2, R`Darganfyddwch hafaliad y llinell sy'n berpendicwlar i $L$ ac sy'n mynd drwy $(6, 1)$.`, R`Find the equation of the line that is perpendicular to $L$ and passes through $(6, 1)$.`, [S(R`$m = \tfrac12$`), S(R`$y = \tfrac12 x - 2$`)])] },

      { topic: "g-prob2", q: [R`Mae $5$ cownter coch a $3$ chownter glas mewn bag. Mae dau gownter yn cael eu tynnu allan ar hap, heb eu rhoi'n ôl. Rhowch eich atebion fel ffracsiynau.`, R`A bag has $5$ red counters and $3$ blue counters. Two counters are taken out at random, without replacement. Give your answers as fractions.`], p: [
        N("(a)", 2, R`Darganfyddwch y tebygolrwydd bod y ddau'n goch.`, R`Find the probability that both are red.`, [A("", 5 / 14, 0.001)], [S(R`$\tfrac58 \times \tfrac47$`), S(R`$= \tfrac{20}{56} = \tfrac{5}{14}$`)]),
        N("(b)", 3, R`Darganfyddwch y tebygolrwydd bod y ddau o liwiau gwahanol.`, R`Find the probability that they are different colours.`, [A("", 15 / 28, 0.001)], [S(R`$\tfrac58 \times \tfrac37 = \tfrac{15}{56}$`), S(R`$\tfrac38 \times \tfrac57 = \tfrac{15}{56}$`), S(R`$\tfrac{30}{56} = \tfrac{15}{28}$`)])] },

      { topic: "g-transform", q: [R`Mae gan bwynt $P$ gyfesurynnau $(3, -2)$.`, R`Point $P$ has coordinates $(3, -2)$.`], p: [
        N("(a)", 1, R`Mae $P$ yn cael ei adlewyrchu yn y llinell $y = x$. Beth yw'r cyfesurynnau newydd?`, R`$P$ is reflected in the line $y = x$. What are the new coordinates?`, [A("x", -2), A("y", 3)], [S(R`$(-2, 3)$`)]),
        N("(b)", 2, R`Mae $P$ yn cael ei gylchdroi $90°$ clocwedd o amgylch y tarddbwynt. Beth yw'r cyfesurynnau newydd?`, R`$P$ is rotated $90°$ clockwise about the origin. What are the new coordinates?`, [A("x", -2), A("y", -3)], [S(R`$(x, y) \to (y, -x)$`), S(R`$(-2, -3)$`)]),
        N("(c)", 2, R`Mae $P$ yn cael ei helaethu gyda ffactor graddfa $-2$ a chanol y tarddbwynt. Beth yw'r cyfesurynnau newydd?`, R`$P$ is enlarged by scale factor $-2$ with centre the origin. What are the new coordinates?`, [A("x", -6), A("y", 4)], [S(R`$-2 \times 3$, $-2 \times (-2)$`), S(R`$(-6, 4)$`)])] },

      { topic: "g-formulae", q: [R`Atebwch y ddwy ran.`, R`Answer both parts.`], p: [
        T("(a)", 1, R`Gwnewch $t$ yn destun $v = u + at$.`, R`Make $t$ the subject of $v = u + at$.`, [S(R`$t = \dfrac{v - u}{a}$`)]),
        T("(b)", 3, R`Gwnewch $x$ yn destun $y = \dfrac{3x + 2}{x - 4}$.`, R`Make $x$ the subject of $y = \dfrac{3x + 2}{x - 4}$.`, [S(R`$xy - 4y = 3x + 2$`), S(R`$x(y - 3) = 4y + 2$`), S(R`$x = \dfrac{4y + 2}{y - 3}$`)])] },

      { topic: "g-curves", q: [R`Mae cromlin yn cael ei rhoi gan $y = x^2 - 2x - 3$.`, R`A curve is given by $y = x^2 - 2x - 3$.`], p: [
        N("(a)", 1, R`Ble mae'r gromlin yn croesi echelin $y$?`, R`Where does the curve cross the $y$-axis?`, [A("y", -3)], [S(R`$y = -3$`)]),
        N("(b)", 1, R`Ble mae'r gromlin yn croesi echelin $x$?`, R`Where does the curve cross the $x$-axis?`, [A("lleiaf|smaller", -1), A("mwyaf|larger", 3)], [S(R`$(x + 1)(x - 3) = 0$`)]),
        N("(c)", 2, R`Darganfyddwch gyfesurynnau'r pwynt troi.`, R`Find the coordinates of the turning point.`, [A("x", 1), A("y", -4)], [W(R`$x = 1$ (hanner ffordd rhwng y gwreiddiau)`, R`$x = 1$ (halfway between the roots)`), S(R`$y = 1 - 2 - 3 = -4$`)])] },

      { topic: "g-congruent", q: [R`Yn nhrionglau $ABC$ a $DEF$, mae $AB = DE$, $BC = EF$ ac ongl $ABC$ = ongl $DEF$.`, R`In triangles $ABC$ and $DEF$, $AB = DE$, $BC = EF$ and angle $ABC$ = angle $DEF$.`], p: [
        T("(a)", 2, R`Esboniwch pam mae'r trionglau'n gyfath, gan enwi'r amod.`, R`Explain why the triangles are congruent, naming the condition.`, [W(R`Dwy ochr a'r ongl rhyngddyn nhw yn hafal`, R`Two sides and the angle between them are equal`), W(R`OOO (SAS)`, R`SAS`)])] }
    ]
  });
})();
