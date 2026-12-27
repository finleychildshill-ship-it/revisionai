// GCSE Maths and Numeracy mock: Unit 2 (non-calculator), Higher tier, paper 2. Original questions in WJEC style. 80 marks, 1 h 45 min.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "g2h-m2", gcse: true, subj: "maths", unit: "g2", mins: 105, kit: ["pen", "paper", "nocalc"], total: 80,
    t: ["Arholiad ffug 2: Uned 2, Haen Uwch", "Mock exam 2: Unit 2, Higher tier"],
    qs: [
      { topic: "g-fractions", q: [R`Rhowch eich atebion fel ffracsiynau yn eu ffurf symlaf.`, R`Give your answers as fractions in their simplest form.`], p: [
        N("(a)", 2, R`Cyfrifwch $1\tfrac25 \times 2\tfrac17$.`, R`Work out $1\tfrac25 \times 2\tfrac17$.`, [A("", 3)], [S(R`$\tfrac75 \times \tfrac{15}{7}$`), S(R`$= 3$`)]),
        N("(b)", 2, R`Ysgrifennwch $0.1\dot{2}$ fel ffracsiwn.`, R`Write $0.1\dot{2}$ as a fraction.`, [A("", 11 / 90)], [S(R`$100x - 10x = 12.\dot2 - 1.\dot2 = 11$`), S(R`$x = \tfrac{11}{90}$`)])] },

      { topic: "g-indices", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Cyfrifwch $\left(\dfrac{8}{27}\right)^{-\frac23}$. Rhowch eich ateb fel ffracsiwn.`, R`Work out $\left(\dfrac{8}{27}\right)^{-\frac23}$. Give your answer as a fraction.`, [A("", 9 / 4)], [S(R`$\left(\dfrac{27}{8}\right)^{\frac23}$`), S(R`$= \dfrac94$`)]),
        N("(b)", 1, R`Datryswch $2^{x + 1} = 32$.`, R`Solve $2^{x + 1} = 32$.`, [A("x", 4)], [S(R`$x + 1 = 5$, $x = 4$`)]),
        N("(c)", 2, R`Cyfrifwch $(3.6 \times 10^5) \div (9 \times 10^{-3})$. Rhowch eich ateb ar ffurf safonol.`, R`Work out $(3.6 \times 10^5) \div (9 \times 10^{-3})$. Give your answer in standard form.`, [A("", 4e7)], [S(R`$0.4 \times 10^8$`), S(R`$= 4 \times 10^7$`)])] },

      { topic: "g-surds", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 2, R`Symleiddiwch $\sqrt{50} + \sqrt{18}$.`, R`Simplify $\sqrt{50} + \sqrt{18}$.`, [S(R`$5\sqrt2 + 3\sqrt2$`), S(R`$= 8\sqrt2$`)]),
        N("(b)", 2, R`Ysgrifennwch $(2 + \sqrt3)^2$ ar y ffurf $a + b\sqrt3$.`, R`Write $(2 + \sqrt3)^2$ in the form $a + b\sqrt3$.`, [A("a", 7), A("b", 4)], [S(R`$4 + 4\sqrt3 + 3$`), S(R`$= 7 + 4\sqrt3$`)]),
        T("(c)", 1, R`Rhesymolwch enwadur $\dfrac{4}{3 - \sqrt5}$ a symleiddiwch.`, R`Rationalise the denominator of $\dfrac{4}{3 - \sqrt5}$ and simplify.`, [S(R`$\dfrac{4(3 + \sqrt5)}{9 - 5} = 3 + \sqrt5$`)])] },

      { topic: "g-algebra", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 2, R`Ehangwch a symleiddiwch $(3x - 2)(x + 4)$.`, R`Expand and simplify $(3x - 2)(x + 4)$.`, [S(R`$3x^2 + 12x - 2x - 8$`), S(R`$= 3x^2 + 10x - 8$`)]),
        T("(b)", 1, R`Ffactoriwch yn llawn $6x^2y - 9xy^2$.`, R`Factorise fully $6x^2y - 9xy^2$.`, [S(R`$3xy(2x - 3y)$`)]),
        T("(c)", 3, R`Symleiddiwch $\dfrac{x^2 - 9}{x^2 + 5x + 6}$.`, R`Simplify $\dfrac{x^2 - 9}{x^2 + 5x + 6}$.`, [S(R`$(x - 3)(x + 3)$`), S(R`$(x + 2)(x + 3)$`), S(R`$\dfrac{x - 3}{x + 2}$`)])] },

      { topic: "g-equations", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Datryswch $7 - 2(x - 1) = 3x - 6$.`, R`Solve $7 - 2(x - 1) = 3x - 6$.`, [A("x", 3)], [S(R`$9 - 2x = 3x - 6$`), S(R`$15 = 5x$, $x = 3$`)]),
        T("(b)", 2, R`Rhestrwch yr holl gyfanrifau sy'n bodloni $-4 \leqslant 2x + 2 < 9$.`, R`List all the integers that satisfy $-4 \leqslant 2x + 2 < 9$.`, [S(R`$-3 \leqslant x < 3.5$`), S(R`$-3, -2, -1, 0, 1, 2, 3$`)]),
        N("(c)", 2, R`Mae gan betryal hyd $(2x + 3)$ cm a lled $(x - 1)$ cm. Ei berimedr yw $34$ cm. Darganfyddwch ei arwynebedd.`, R`A rectangle has length $(2x + 3)$ cm and width $(x - 1)$ cm. Its perimeter is $34$ cm. Find its area.`, [A("cm²", 52)], [S(R`$6x + 4 = 34$, $x = 5$`), S(R`$13 \times 4 = 52$`)])] },

      { topic: "g-quadratics", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 3, R`Datryswch $x^2 - 6x + 4 = 0$ drwy gwblhau'r sgwâr. Rhowch eich atebion ar y ffurf $a \pm \sqrt b$.`, R`Solve $x^2 - 6x + 4 = 0$ by completing the square. Give your answers in the form $a \pm \sqrt b$.`, [S(R`$(x - 3)^2 - 9 + 4 = 0$`), S(R`$(x - 3)^2 = 5$`), S(R`$x = 3 \pm \sqrt5$`)]),
        N("(b)", 1, R`Datryswch $x^2 = 5x$.`, R`Solve $x^2 = 5x$.`, [A("lleiaf|smaller", 0), A("mwyaf|larger", 5)], [S(R`$x(x - 5) = 0$`)]),
        T("(c)", 2, R`Datryswch $x^2 - x - 12 < 0$.`, R`Solve $x^2 - x - 12 < 0$.`, [S(R`$(x - 4)(x + 3)$`), S(R`$-3 < x < 4$`)])] },

      { topic: "g-simult", q: [R`Atebwch y ddwy ran.`, R`Answer both parts.`], p: [
        N("(a)", 5, R`Datryswch yr hafaliadau cydamserol $y = x + 1$ ac $x^2 + y^2 = 13$. Rhowch y datrysiad gyda'r gwerth $x$ lleiaf yn gyntaf.`, R`Solve the simultaneous equations $y = x + 1$ and $x^2 + y^2 = 13$. Give the solution with the smaller $x$ value first.`, [A("x₁", -3), A("y₁", -2), A("x₂", 2), A("y₂", 3)],
          [S(R`$x^2 + (x + 1)^2 = 13$`), S(R`$2x^2 + 2x - 12 = 0$`), S(R`$(x + 3)(x - 2) = 0$`), S(R`$x = -3$, $y = -2$`), S(R`$x = 2$, $y = 3$`)]),
        T("(b)", 1, R`Beth mae'r ddau ddatrysiad yn ei ddangos am y llinell a'r cylch?`, R`What do the two solutions show about the line and the circle?`, [W(R`Mae'r llinell yn croesi'r cylch mewn dau bwynt`, R`The line crosses the circle at two points`)])] },

      { topic: "g-sequences", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 2, R`Darganfyddwch yr $n$fed term ar gyfer $20,\ 17,\ 14,\ 11,\ \ldots$`, R`Find the $n$th term of $20,\ 17,\ 14,\ 11,\ \ldots$`, [S(R`$-3n$`), S(R`$23 - 3n$`)]),
        N("(b)", 1, R`Pa derm yw'r term negatif cyntaf?`, R`Which term is the first negative term?`, [A("", 8)], [S(R`$23 - 3n < 0 \Rightarrow n > 7.\dot6$, $n = 8$`)]),
        N("(c)", 2, R`Mae dilyniant geometrig yn dechrau $3,\ 6,\ 12,\ \ldots$ Beth yw'r $10$fed term?`, R`A geometric sequence starts $3,\ 6,\ 12,\ \ldots$ What is the $10$th term?`, [A("", 1536)], [S(R`$3 \times 2^9$`), S(R`$= 1536$`)])] },

      { topic: "g-angles", q: [R`Mae'r llinellau $PQ$ ac $RS$ yn baralel. Mae llinell arall yn eu croesi. Mae'r ongl rhwng y llinell a $PQ$ yn $(3x + 15)°$, ac mae'r ongl eiledol rhwng y llinell ac $RS$ yn $(5x - 25)°$.`, R`Lines $PQ$ and $RS$ are parallel. Another line crosses them. The angle between the line and $PQ$ is $(3x + 15)°$, and the alternate angle between the line and $RS$ is $(5x - 25)°$.`], p: [
        N("(a)", 2, R`Darganfyddwch $x$.`, R`Find $x$.`, [A("x", 20)], [S(R`$3x + 15 = 5x - 25$`), S(R`$x = 20$`)]),
        N("(b)", 1, R`Darganfyddwch faint yr ongl.`, R`Find the size of the angle.`, [A("°", 75)], [S(R`$3 \times 20 + 15 = 75$`)]),
        T("(c)", 2, R`Pa ffaith am onglau wnaethoch chi ei defnyddio yn rhan (a)?`, R`Which angle fact did you use in part (a)?`, [W(R`Mae onglau eiledol`, R`Alternate angles`), W(R`yn hafal`, R`are equal`)])] },

      { topic: "g-circles", q: [R`Mae $O$ yn ganol cylch.`, R`$O$ is the centre of a circle.`], p: [
        N("(a)", 2, R`Mae $AB$ yn ddiamedr ac mae $C$ ar y cylchyn. Mae ongl $CAB = 37°$. Darganfyddwch ongl $ABC$.`, R`$AB$ is a diameter and $C$ is on the circumference. Angle $CAB = 37°$. Find angle $ABC$.`, [A("°", 53)], [S(R`$ACB = 90°$`), S(R`$180 - 90 - 37 = 53$`)]),
        N("(b)", 3, R`Mae dau dangiad o bwynt $T$ yn cyffwrdd â'r cylch yn $A$ a $B$. Mae ongl $ATB = 48°$. Darganfyddwch ongl $OAB$.`, R`Two tangents from a point $T$ touch the circle at $A$ and $B$. Angle $ATB = 48°$. Find angle $OAB$.`, [A("°", 24)],
          [S(R`$OAT = OBT = 90°$`), S(R`$AOB = 360 - 90 - 90 - 48 = 132$`), S(R`$OAB = (180 - 132) \div 2 = 24$`)])] },

      { topic: "g-prob1", q: [R`Atebwch bob rhan. Rhowch eich atebion fel degolion.`, R`Answer every part. Give your answers as decimals.`], p: [
        N("(a)", 1, R`Mae $A$ a $B$ yn annibynnol, gyda $P(A) = 0.3$ a $P(B) = 0.5$. Darganfyddwch $P(A \text{ a } B)$.`, R`$A$ and $B$ are independent, with $P(A) = 0.3$ and $P(B) = 0.5$. Find $P(A \text{ and } B)$.`, [A("", 0.15)], [S(R`$0.3 \times 0.5 = 0.15$`)]),
        N("(b)", 2, R`Darganfyddwch y tebygolrwydd nad yw $A$ na $B$ yn digwydd.`, R`Find the probability that neither $A$ nor $B$ happens.`, [A("", 0.35)], [S(R`$0.7 \times 0.5$`), S(R`$= 0.35$`)]),
        N("(c)", 2, R`Mae troellwr yn glanio ar $1$, $2$, $3$ neu $4$ gyda thebygolrwyddau $0.2$, $0.35$, $x$ a $2x$. Darganfyddwch $x$.`, R`A spinner lands on $1$, $2$, $3$ or $4$ with probabilities $0.2$, $0.35$, $x$ and $2x$. Find $x$.`, [A("x", 0.15)], [S(R`$3x = 1 - 0.55 = 0.45$`), S(R`$x = 0.15$`)]),
        N("(d)", 1, R`Mae'r troellwr yn cael ei droelli $60$ gwaith. Sawl gwaith byddech chi'n disgwyl iddo lanio ar $4$?`, R`The spinner is spun $60$ times. How many times would you expect it to land on $4$?`, [A("", 18)], [S(R`$0.3 \times 60 = 18$`)])] },

      { topic: "g-transform", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 2, R`Disgrifiwch y trawsffurfiad sengl sy'n mapio graff $y = x^2$ ar graff $y = (x - 3)^2$.`, R`Describe the single transformation that maps the graph of $y = x^2$ onto the graph of $y = (x - 3)^2$.`, [W(R`Trawsfudiad`, R`Translation`), S(R`$\begin{pmatrix} 3 \\ 0 \end{pmatrix}$`)]),
        N("(b)", 1, R`Mae siâp ag arwynebedd $5$ cm² yn cael ei helaethu gyda ffactor graddfa $3$. Beth yw'r arwynebedd newydd?`, R`A shape with area $5$ cm² is enlarged by scale factor $3$. What is the new area?`, [A("cm²", 45)], [S(R`$5 \times 3^2 = 45$`)]),
        N("(c)", 2, R`Mae dau silindr yn gyflun. Mae'r silindr mwyaf ddwywaith mor uchel â'r lleiaf. Cyfaint y lleiaf yw $40$ cm³. Beth yw cyfaint y mwyaf?`, R`Two cylinders are similar. The larger cylinder is twice as tall as the smaller one. The volume of the smaller one is $40$ cm³. What is the volume of the larger one?`, [A("cm³", 320)], [S(R`$2^3 = 8$`), S(R`$40 \times 8 = 320$`)])] },

      { topic: "g-linegraphs", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Darganfyddwch raddiant a rhyngdoriad-$y$ y llinell $2y - 6x = 8$.`, R`Find the gradient and the $y$-intercept of the line $2y - 6x = 8$.`, [A("m", 3), A("c", 4)], [S(R`$y = 3x + 4$`), S(R`$m = 3$, $c = 4$`)]),
        T("(b)", 1, R`Ydy'r llinellau $2y - 6x = 8$ a $6x - 2y = 1$ yn croesi? Rhowch reswm.`, R`Do the lines $2y - 6x = 8$ and $6x - 2y = 1$ cross? Give a reason.`, [W(R`Nac ydyn: mae gan y ddwy raddiant $3$, felly maen nhw'n baralel`, R`No: both have gradient $3$, so they are parallel`)]),
        N("(c)", 2, R`Darganfyddwch ganolbwynt y llinell sy'n uno $(-3, 8)$ a $(5, -2)$.`, R`Find the midpoint of the line joining $(-3, 8)$ and $(5, -2)$.`, [A("x", 1), A("y", 3)], [S(R`$\dfrac{-3 + 5}{2} = 1$`), S(R`$\dfrac{8 - 2}{2} = 3$`)])] },

      { topic: "g-formulae", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Darganfyddwch werth $E = \tfrac12 mv^2$ pan mae $m = 6$ a $v = -4$.`, R`Find the value of $E = \tfrac12 mv^2$ when $m = 6$ and $v = -4$.`, [A("E", 48)], [S(R`$\tfrac12 \times 6 \times 16 = 48$`)]),
        T("(b)", 2, R`Gwnewch $r$ yn destun $V = \tfrac43 \pi r^3$.`, R`Make $r$ the subject of $V = \tfrac43 \pi r^3$.`, [S(R`$r^3 = \dfrac{3V}{4\pi}$`), S(R`$r = \sqrt[3]{\dfrac{3V}{4\pi}}$`)]),
        T("(c)", 2, R`Gwnewch $a$ yn destun $\dfrac{a}{3} + b = 2a - c$.`, R`Make $a$ the subject of $\dfrac{a}{3} + b = 2a - c$.`, [S(R`$b + c = \dfrac{5a}{3}$`), S(R`$a = \dfrac{3(b + c)}{5}$`)])] },

      { topic: "g-curves", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Ym mha bwynt mae graff $y = 2^x$ yn croesi echelin $y$? Rhowch werth $y$.`, R`At what point does the graph of $y = 2^x$ cross the $y$-axis? Give the $y$ value.`, [A("y", 1)], [S(R`$2^0 = 1$`)]),
        N("(b)", 2, R`Darganfyddwch ble mae $y = x^3 - 4x$ yn croesi echelin $x$. Rhowch y gwerthoedd mewn trefn o'r lleiaf i'r mwyaf.`, R`Find where $y = x^3 - 4x$ crosses the $x$-axis. Give the values in order from smallest to largest.`, [A("x₁", -2), A("x₂", 0), A("x₃", 2)], [S(R`$x(x - 2)(x + 2) = 0$`), S(R`$-2, 0, 2$`)]),
        N("(c)", 1, R`Ysgrifennwch gyfesurynnau pwynt troi $y = (x + 2)^2 - 5$.`, R`Write down the coordinates of the turning point of $y = (x + 2)^2 - 5$.`, [A("x", -2), A("y", -5)], [S(R`$(-2, -5)$`)])] },

      { topic: "g-construct", q: [R`Mae $A$ a $B$ yn ddau bwynt sefydlog $8$ cm ar wahân.`, R`$A$ and $B$ are two fixed points $8$ cm apart.`], p: [
        T("(a)", 1, R`Disgrifiwch locws y pwyntiau sydd $3$ cm o $A$.`, R`Describe the locus of the points that are $3$ cm from $A$.`, [W(R`Cylch gyda chanol $A$ a radiws $3$ cm`, R`A circle with centre $A$ and radius $3$ cm`)]),
        T("(b)", 1, R`Disgrifiwch locws y pwyntiau sydd yr un pellter o $A$ ac o $B$.`, R`Describe the locus of the points that are the same distance from $A$ and from $B$.`, [W(R`Hanerydd perpendicwlar $AB$`, R`The perpendicular bisector of $AB$`)])] }
    ]
  });
})();
