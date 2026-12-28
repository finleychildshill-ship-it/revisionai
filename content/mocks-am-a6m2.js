// Level 2 Additional Maths mock: Unit 6 Discrete and Decision Mathematics, paper 2. Original questions in WJEC style, not WJEC papers.
// 40 marks, 50 minutes, calculator allowed. No grade boundaries.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const TAB = R`| | $P$ | $Q$ | $R$ | $S$ | $T$ |
|---|---|---|---|---|---|
| $P$ | – | $8$ | $5$ | $10$ | $7$ |
| $Q$ | $8$ | – | $6$ | $4$ | $9$ |
| $R$ | $5$ | $6$ | – | $7$ | $3$ |
| $S$ | $10$ | $4$ | $7$ | – | $11$ |
| $T$ | $7$ | $9$ | $3$ | $11$ | – |`;
  (window.MOCKS = window.MOCKS || []).push({
    id: "am6-m2", gcse: true, subj: "addmaths", unit: "am6", mins: 50, kit: ["pen", "paper", "calc"], total: 40,
    t: ["Arholiad ffug 2: Uned 6, Mathemateg Arwahanol a Phenderfyniad", "Mock exam 2: Unit 6, Discrete and Decision Mathematics"],
    qs: [
      { topic: "am-graphs", q: [R`Mae'r cwestiwn hwn yn ymwneud â thermau graffiau.`, R`This question is about graph terms.`], p: [
        N("(a)", 1, R`Faint o ymylon sydd gan $K_5$?`, R`How many edges does $K_5$ have?`, [A("ymylon|edges", 10)], [S(R`$\tfrac{5 \times 4}{2} = 10$`)]),
        T("(b)", 2, R`Ydy $K_5$ yn Ewleraidd? Rhowch reswm.`, R`Is $K_5$ Eulerian? Give a reason.`, [W(R`Ydy`, R`Yes`), W(R`Mae gan bob fertig radd $4$, sy'n eilrif`, R`Every vertex has degree $4$, which is even`)]),
        N("(c)", 1, R`Faint o ymylon sydd mewn coeden rychwantu o $K_5$?`, R`How many edges are in a spanning tree of $K_5$?`, [A("ymylon|edges", 4)], [S(R`$5 - 1 = 4$`)]),
        N("(d)", 2, R`Mae gan goeden $8$ fertig. Faint o ymylon sydd ganddi, a faint o ymylon y byddai'n rhaid eu hychwanegu i wneud $K_8$?`, R`A tree has $8$ vertices. How many edges does it have, and how many edges would have to be added to make $K_8$?`, [A("ymylon|edges", 7), A("ychwanegu|add", 21)], [S(R`$8 - 1 = 7$`), S(R`$28 - 7 = 21$`)])] },
      { topic: "am-mst", q: [R`Mae'r tabl yn dangos y pellteroedd (km) rhwng pum pentref.` + "\n\n" + TAB, R`The table shows the distances (km) between five villages.` + "\n\n" + TAB], p: [
        T("(a)", 5, R`Defnyddiwch algorithm Prim, gan ddechrau yn $P$, i ddarganfod coeden rychwantu leiaf. Rhestrwch yr ymylon yn y drefn maen nhw'n cael eu hychwanegu.`, R`Use Prim's algorithm, starting at $P$, to find a minimum spanning tree. List the edges in the order they are added.`, [S(R`$PR$ (5)`), S(R`$RT$ (3)`), S(R`$RQ$ (6)`), S(R`$QS$ (4)`), W(R`Pob fertig wedi'i gynnwys: stopio`, R`Every vertex included: stop`)]),
        N("(b)", 2, R`Mae cebl yn costio £$1200$ y km. Darganfyddwch gost leiaf cysylltu'r pentrefi.`, R`Cable costs £$1200$ per km. Find the least cost of connecting the villages.`, [A("£", 21600)], [S(R`$5 + 3 + 6 + 4 = 18$ km`), S(R`$18 \times 1200 = £21\,600$`)])] },
      { topic: "am-dijkstra", q: [R`Ymylon rhwydwaith ffyrdd (munudau): $SA = 4$, $SB = 2$, $AB = 1$, $AC = 5$, $BC = 8$, $BD = 10$, $CD = 2$, $CT = 6$, $DT = 3$.`, R`Road network edges (minutes): $SA = 4$, $SB = 2$, $AB = 1$, $AC = 5$, $BC = 8$, $BD = 10$, $CD = 2$, $CT = 6$, $DT = 3$.`], p: [
        N("(a)", 5, R`Defnyddiwch algorithm Dijkstra i ddarganfod yr amser byrraf o $S$ i $T$. Rhowch labeli parhaol $A$, $C$, $D$ a $T$.`, R`Use Dijkstra's algorithm to find the shortest time from $S$ to $T$. Give the permanent labels of $A$, $C$, $D$ and $T$.`, [A("$A$", 3), A("$C$", 8), A("$D$", 10), A("$T$", 13)], [S(R`$B$ $2$; $A = \min(4, 3) = 3$`), S(R`$C = \min(10, 8) = 8$`), S(R`$D = \min(12, 10) = 10$`), S(R`$T = \min(14, 13) = 13$`), W(R`Labeli dros dro wedi'u dangos`, R`Temporary labels shown`)]),
        T("(b)", 2, R`Nodwch y llwybr cyflymaf.`, R`State the quickest route.`, [S(R`$S \to B \to A \to C \to D \to T$`, 2)])] },
      { topic: "am-algo", q: [R`Mae algorithm: (1) $n = 1$, $S = 0$. (2) $S = S + n^2$. (3) $n = n + 1$. (4) Os yw $n \le 4$, ewch i (2). (5) Allbwn $S$.`, R`An algorithm: (1) $n = 1$, $S = 0$. (2) $S = S + n^2$. (3) $n = n + 1$. (4) If $n \le 4$, go to (2). (5) Output $S$.`], p: [
        N("(a)", 3, R`Beth yw'r allbwn?`, R`What is the output?`, [A("$S$", 30)], [S(R`$S = 1$, $n = 2$`), S(R`$S = 5, 14$`), W(R`$S = 30$, $n = 5$: allbwn $30$`, R`$S = 30$, $n = 5$: output $30$`)]),
        T("(b)", 1, R`Disgrifiwch beth mae'r algorithm yn ei gyfrifo.`, R`Describe what the algorithm works out.`, [W(R`Swm sgwariau $1$ i $4$`, R`The sum of the squares from $1$ to $4$`)]),
        T("(c)", 2, R`Nodwch ddwy o nodweddion algorithm sydd gan yr un hwn.`, R`State two properties of an algorithm that this one has.`, [W(R`Meidrol: mae'n gorffen ar ôl $4$ dolen`, R`Finite: it stops after $4$ loops`), W(R`Pendant: mae pob cam yn glir`, R`Definite: every step is clear`)])] },
      { topic: "am-cpa", q: [R`Gweithgareddau (diwrnodau): $A$ (4), $B$ (2), $C$ (3, ar ôl $A$), $D$ (5, ar ôl $B$), $E$ (4, ar ôl $C$ a $D$), $F$ (2, ar ôl $B$).`, R`Activities (days): $A$ (4), $B$ (2), $C$ (3, after $A$), $D$ (5, after $B$), $E$ (4, after $C$ and $D$), $F$ (2, after $B$).`], p: [
        N("(a)", 3, R`Darganfyddwch yr amser cwblhau lleiaf.`, R`Find the least completion time.`, [A("diwrnodau|days", 11)], [W(R`$C$: $4$ i $7$`, R`$C$: $4$ to $7$`), W(R`$D$: $2$ i $7$`, R`$D$: $2$ to $7$`), W(R`$E$: $7$ i $11$; $F$ yn gorffen $4$`, R`$E$: $7$ to $11$; $F$ finishes $4$`)]),
        N("(b)", 2, R`Darganfyddwch arnawf cyfan $F$.`, R`Find the total float of $F$.`, [A("arnawf|float", 7)], [W(R`Hwyraf gorffen $11$`, R`Latest finish $11$`), S(R`$11 - 2 - 2 = 7$`)]),
        T("(c)", 3, R`Nodwch y gweithgareddau critigol. Beth sy'n anarferol am y prosiect hwn?`, R`State the critical activities. What is unusual about this project?`, [S(R`$A$, $C$, $E$`), S(R`$B$, $D$, $E$`), W(R`Mae dau lwybr critigol, y ddau'n $11$ diwrnod`, R`There are two critical paths, both $11$ days`)])] },
      { topic: "am-lp", q: [R`Mae fferm yn cymysgu $x$ kg o borthiant X ac $y$ kg o borthiant Y. Mae angen: $x + y \ge 10$ ac $x + 2y \ge 14$, gydag $x, y \ge 0$. Cost: £$4$ y kg o X, £$5$ y kg o Y.`, R`A farm mixes $x$ kg of feed X and $y$ kg of feed Y. It needs: $x + y \ge 10$ and $x + 2y \ge 14$, with $x, y \ge 0$. Cost: £$4$ per kg of X, £$5$ per kg of Y.`], p: [
        N("(a)", 2, R`Darganfyddwch y fertig lle mae $x + y = 10$ ac $x + 2y = 14$ yn cwrdd.`, R`Find the vertex where $x + y = 10$ and $x + 2y = 14$ meet.`, [A("$x$", 6), A("$y$", 4)], [W(R`Tynnu: $y = 4$`, R`Subtract: $y = 4$`), S(R`$x = 6$`)]),
        N("(b)", 3, R`Fertigau eraill y rhanbarth yw $(0, 10)$ a $(14, 0)$. Darganfyddwch y gost leiaf.`, R`The region's other vertices are $(0, 10)$ and $(14, 0)$. Find the least cost.`, [A("£", 44)], [S(R`$(0, 10)$: £$50$`), S(R`$(6, 4)$: £$44$; $(14, 0)$: £$56$`), W(R`Lleiaf £$44$`, R`Least £$44$`)]),
        T("(c)", 1, R`Pam rydych chi'n profi'r fertigau yn unig?`, R`Why do you only test the vertices?`, [W(R`Mae'r amcan yn llinol, felly mae'r optimwm ar fertig`, R`The objective is linear, so the optimum is at a vertex`)])] }
    ]
  });
})();
