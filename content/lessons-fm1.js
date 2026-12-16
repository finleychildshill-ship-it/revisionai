// Further Maths AS Unit 1 lessons (Further Pure A). Lesson format v2: parts → steps. Written to start from A level Maths.
// Every worked example is checked by /tmp/les_u1.py. Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const ARROW = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
  const circ = (cx, cy, r, c, dash) => ({ p: (t) => [cx + r * Math.cos(t), cy + r * Math.sin(t)], t: [0, 2 * Math.PI], c, dash });

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= PROOF BY INDUCTION =======================
    "fm-induction": { parts: [
      P("Y syniad: rhes o ddominos", "The idea: a row of dominoes",
        T(R`Mewn Mathemateg Safon Uwch, gwelsoch chi brawf drwy ddiddwytho, dihysbyddu a gwrthddywediad. Mae **anwythiad** yn profi bod gosodiad yn wir ar gyfer **pob** cyfanrif positif $n$, er bod anfeidredd ohonynt.

Meddyliwch am res anfeidraidd o ddominos. Maen nhw i gyd yn disgyn os:
1. mae'r **cyntaf** yn disgyn; ac
2. mae **pob** domino, wrth ddisgyn, yn gwthio'r **nesaf**.

Dyma bedwar cam pob prawf:
1. **Sylfaen:** dangoswch fod y gosodiad yn wir ar gyfer $n = 1$.
2. **Tybiaeth:** tybiwch ei fod yn wir ar gyfer $n = k$.
3. **Cam anwythol:** defnyddiwch y dybiaeth i ddangos ei fod yn wir ar gyfer $n = k + 1$.
4. **Casgliad:** ysgrifennwch y frawddeg sy'n cysylltu'r cyfan (mae'n werth marc yn yr arholiad).`, R`In A level Maths, you met proof by deduction, exhaustion and contradiction. **Induction** proves that a statement is true for **every** positive integer $n$, even though there are infinitely many of them.

Think of an infinite row of dominoes. They all fall if:
1. the **first** one falls; and
2. **every** domino, as it falls, knocks over the **next** one.

Every proof has four steps:
1. **Base case:** show the statement is true for $n = 1$.
2. **Assumption:** assume it is true for $n = k$.
3. **Inductive step:** use the assumption to show it is true for $n = k + 1$.
4. **Conclusion:** write the sentence that links it all together (it is worth a mark in the exam).`,
          { key: [["Sylfaen", "Base case", "Gwir ar gyfer $n = 1$", "True for $n = 1$"], ["Tybiaeth", "Assumption", "Tybio'n wir ar gyfer $n = k$", "Assume true for $n = k$"], ["Cam anwythol", "Inductive step", "Dangos yn wir ar gyfer $n = k + 1$", "Show true for $n = k + 1$"]] }),
        T(R`**Y casgliad safonol:** "Mae'r gosodiad yn wir ar gyfer $n = 1$. Os yw'n wir ar gyfer $n = k$, yna mae'n wir ar gyfer $n = k + 1$. Felly, drwy anwythiad, mae'n wir ar gyfer pob cyfanrif positif $n$."`, R`**The standard conclusion:** "The statement is true for $n = 1$. If it is true for $n = k$, then it is true for $n = k + 1$. Therefore, by induction, it is true for all positive integers $n$."`),
        MC(R`Pam nad yw gwirio'r gosodiad ar gyfer $n = 1, 2, \ldots, 100$ yn brawf?`, R`Why isn't checking the statement for $n = 1, 2, \ldots, 100$ a proof?`,
          [["Gallai fethu ar gyfer gwerth mwy", "It could fail for a larger value"], ["Mae $100$ o achosion yn ormod", "$100$ cases is too many"], ["Rhaid dechrau gyda $n = 0$", "You must start with $n = 0$"]],
          [R`E.e. mae $n^2 + n + 41$ yn gysefin ar gyfer $n = 0$ i $39$ ond nid ar gyfer $n = 40$.`, R`E.g. $n^2 + n + 41$ is prime for $n = 0$ to $39$ but not for $n = 40$.`])),
      P("Anwythiad ar gyfer cyfresi", "Induction for series",
        T(R`I brofi fformiwla ar gyfer $\displaystyle\sum_{r=1}^{n} u_r$, y tric yn y cam anwythol yw:
$$\sum_{r=1}^{k+1} u_r = \underbrace{\sum_{r=1}^{k} u_r}_{\text{defnyddio'r dybiaeth}} + u_{k+1}$$
Yna **ffactoriwch** (peidiwch ag ehangu popeth) nes eich bod yn cael y fformiwla gyda $k + 1$ yn lle $n$. Ysgrifennwch y targed i lawr cyn dechrau, fel eich bod yn gwybod i ble rydych chi'n mynd.`, R`To prove a formula for $\displaystyle\sum_{r=1}^{n} u_r$, the trick in the inductive step is:
$$\sum_{r=1}^{k+1} u_r = \underbrace{\sum_{r=1}^{k} u_r}_{\text{use the assumption}} + u_{k+1}$$
Then **factorise** (don't expand everything) until you get the formula with $k + 1$ in place of $n$. Write the target down before you start, so you know where you are going.`),
        EX(R`Profwch fod $\displaystyle\sum_{r=1}^{n} r(r + 1) = \tfrac{1}{3}n(n + 1)(n + 2)$.`, R`Prove that $\displaystyle\sum_{r=1}^{n} r(r + 1) = \tfrac{1}{3}n(n + 1)(n + 2)$.`,
          [R`**Sylfaen:** $n = 1$: chwith $= 1 \times 2 = 2$; de $= \tfrac{1}{3}(1)(2)(3) = 2$ ✓`, R`**Tybiaeth:** $\sum_{r=1}^{k} r(r + 1) = \tfrac{1}{3}k(k + 1)(k + 2)$`, R`**Targed:** $\tfrac{1}{3}(k + 1)(k + 2)(k + 3)$`, R`**Cam:** $\sum_{r=1}^{k+1} = \tfrac{1}{3}k(k + 1)(k + 2) + (k + 1)(k + 2)$`, R`$= \tfrac{1}{3}(k + 1)(k + 2)\left[k + 3\right]$ ✓`, R`**Casgliad:** gwir ar gyfer $n = 1$; os yn wir ar gyfer $n = k$ yna'n wir ar gyfer $n = k + 1$; felly'n wir ar gyfer pob $n \in \mathbb{Z}^+$.`],
          [R`**Base case:** $n = 1$: left $= 1 \times 2 = 2$; right $= \tfrac{1}{3}(1)(2)(3) = 2$ ✓`, R`**Assumption:** $\sum_{r=1}^{k} r(r + 1) = \tfrac{1}{3}k(k + 1)(k + 2)$`, R`**Target:** $\tfrac{1}{3}(k + 1)(k + 2)(k + 3)$`, R`**Step:** $\sum_{r=1}^{k+1} = \tfrac{1}{3}k(k + 1)(k + 2) + (k + 1)(k + 2)$`, R`$= \tfrac{1}{3}(k + 1)(k + 2)\left[k + 3\right]$ ✓`, R`**Conclusion:** true for $n = 1$; if true for $n = k$ then true for $n = k + 1$; so true for all $n \in \mathbb{Z}^+$.`]),
        MC(R`Yn y cam anwythol ar gyfer $\sum_{r=1}^{n} r^2$, beth ydych chi'n ei adio at y dybiaeth?`, R`In the inductive step for $\sum_{r=1}^{n} r^2$, what do you add to the assumption?`,
          [[R`$(k + 1)^2$`, R`$(k + 1)^2$`], [R`$k^2$`, R`$k^2$`], [R`$k + 1$`, R`$k + 1$`]],
          [R`Y term nesaf, gyda $r = k + 1$.`, R`The next term, with $r = k + 1$.`])),
      P("Rhanadwyedd a matricsau", "Divisibility and matrices",
        T(R`**Rhanadwyedd:** i brofi bod $f(n)$ yn rhanadwy â $m$, y ffordd lanaf yw ystyried $f(k + 1) - af(k)$, lle mae $a$ wedi'i ddewis i ganslo'r pwerau mawr. Os yw'r gwahaniaeth yn lluosrif o $m$, yna:
$$f(k + 1) = af(k) + (\text{lluosrif o } m)$$
ac mae'r ddau derm ar y dde yn lluosrifau o $m$.

**Matricsau:** i brofi fformiwla ar gyfer $\mathbf{M}^n$, ysgrifennwch $\mathbf{M}^{k+1} = \mathbf{M}^k\mathbf{M}$ (neu $\mathbf{M}\mathbf{M}^k$), amnewidiwch y dybiaeth a lluoswch.`, R`**Divisibility:** to prove that $f(n)$ is divisible by $m$, the cleanest way is to look at $f(k + 1) - af(k)$, where $a$ is chosen to cancel the large powers. If the difference is a multiple of $m$, then:
$$f(k + 1) = af(k) + (\text{a multiple of } m)$$
and both terms on the right are multiples of $m$.

**Matrices:** to prove a formula for $\mathbf{M}^n$, write $\mathbf{M}^{k+1} = \mathbf{M}^k\mathbf{M}$ (or $\mathbf{M}\mathbf{M}^k$), substitute the assumption and multiply.`),
        EX(R`Profwch fod $f(n) = 5^n + 3$ yn rhanadwy â $4$ ar gyfer pob $n \in \mathbb{Z}^+$.`, R`Prove that $f(n) = 5^n + 3$ is divisible by $4$ for all $n \in \mathbb{Z}^+$.`,
          [R`**Sylfaen:** $f(1) = 8 = 4 \times 2$ ✓`, R`**Tybiaeth:** $f(k) = 5^k + 3$ yn rhanadwy â $4$`, R`$f(k + 1) - 5f(k) = 5^{k+1} + 3 - 5^{k+1} - 15 = -12$`, R`Felly $f(k + 1) = 5f(k) - 12$: mae $5f(k)$ a $12$ yn lluosrifau o $4$ ✓`, R`**Casgliad** fel arfer.`],
          [R`**Base case:** $f(1) = 8 = 4 \times 2$ ✓`, R`**Assumption:** $f(k) = 5^k + 3$ is divisible by $4$`, R`$f(k + 1) - 5f(k) = 5^{k+1} + 3 - 5^{k+1} - 15 = -12$`, R`So $f(k + 1) = 5f(k) - 12$: both $5f(k)$ and $12$ are multiples of $4$ ✓`, R`**Conclusion** as usual.`]),
        EX(R`Mae $\mathbf{M} = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$. Profwch fod $\mathbf{M}^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}$.`, R`$\mathbf{M} = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$. Prove that $\mathbf{M}^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}$.`,
          [R`**Sylfaen:** $n = 1$: $\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$ ✓`, R`**Cam:** $\mathbf{M}^{k+1} = \begin{pmatrix} 2^k & 2^k - 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2^{k+1} & 2^k + 2^k - 1 \\ 0 & 1 \end{pmatrix}$`, R`$2^k + 2^k - 1 = 2^{k+1} - 1$ ✓`],
          [R`**Base case:** $n = 1$: $\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$ ✓`, R`**Step:** $\mathbf{M}^{k+1} = \begin{pmatrix} 2^k & 2^k - 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2^{k+1} & 2^k + 2^k - 1 \\ 0 & 1 \end{pmatrix}$`, R`$2^k + 2^k - 1 = 2^{k+1} - 1$ ✓`]),
        MC(R`I brofi bod $3^{2n} - 1$ yn rhanadwy â $8$, pa werth o $a$ sy'n gwneud $f(k + 1) - af(k)$ yn gysonyn?`, R`To prove that $3^{2n} - 1$ is divisible by $8$, which value of $a$ makes $f(k + 1) - af(k)$ a constant?`,
          [[R`$9$`, R`$9$`], [R`$3$`, R`$3$`], [R`$8$`, R`$8$`]],
          [R`$3^{2(k+1)} = 9 \times 3^{2k}$. Yna $f(k + 1) - 9f(k) = -1 + 9 = 8$.`, R`$3^{2(k+1)} = 9 \times 3^{2k}$. Then $f(k + 1) - 9f(k) = -1 + 9 = 8$.`]))
    ] },

    // ======================= COMPLEX NUMBERS =======================
    "fm-complex": { parts: [
      P("Rhif newydd: $i$", "A new number: $i$",
        T(R`Mewn Mathemateg Safon Uwch, nid oes gan $x^2 + 1 = 0$ ddatrysiad: nid oes rhif real â sgwâr negatif. Mae Mathemateg Bellach yn **dyfeisio** rhif newydd:
$$i^2 = -1$$
Yna mae gan **bob** cwadratig wreiddiau. Er enghraifft, $\sqrt{-9} = \sqrt{9}\sqrt{-1} = 3i$.

**Rhif cymhlyg** yw $z = x + iy$, lle mae $x$ ac $y$ yn real:
- $x = \text{Re}(z)$ yw'r **rhan real**;
- $y = \text{Im}(z)$ yw'r **rhan ddychmygol** (rhif real, heb yr $i$).

Pwerau $i$: $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, ac yna maen nhw'n ailadrodd.`, R`In A level Maths, $x^2 + 1 = 0$ has no solution: no real number has a negative square. Further Maths **invents** a new number:
$$i^2 = -1$$
Then **every** quadratic has roots. For example, $\sqrt{-9} = \sqrt{9}\sqrt{-1} = 3i$.

A **complex number** is $z = x + iy$, where $x$ and $y$ are real:
- $x = \text{Re}(z)$ is the **real part**;
- $y = \text{Im}(z)$ is the **imaginary part** (a real number, without the $i$).

Powers of $i$: $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, and then they repeat.`,
          { key: [["Rhan real", "Real part", "$\\text{Re}(x + iy) = x$", "$\\text{Re}(x + iy) = x$"], ["Rhan ddychmygol", "Imaginary part", "$\\text{Im}(x + iy) = y$", "$\\text{Im}(x + iy) = y$"]] }),
        T(R`**Adio, tynnu, lluosi:** fel algebra arferol, ond yn lle $i^2$ rhowch $-1$:
$$(3 + 2i)(1 - 4i) = 3 - 12i + 2i - 8i^2 = 3 - 10i + 8 = 11 - 10i$$`, R`**Adding, subtracting, multiplying:** like ordinary algebra, but replace $i^2$ with $-1$:
$$(3 + 2i)(1 - 4i) = 3 - 12i + 2i - 8i^2 = 3 - 10i + 8 = 11 - 10i$$`),
        MC(R`Beth yw $i^7$?`, R`What is $i^7$?`, [[R`$-i$`, R`$-i$`], [R`$i$`, R`$i$`], [R`$-1$`, R`$-1$`]],
          [R`$i^7 = i^4 \times i^3 = 1 \times (-i) = -i$.`, R`$i^7 = i^4 \times i^3 = 1 \times (-i) = -i$.`])),
      P("Cyfiau a rhannu", "Conjugates and division",
        T(R`**Cyfiau** $z = x + iy$ yw $z^* = x - iy$ (newid arwydd y rhan ddychmygol). Y nodwedd allweddol:
$$zz^* = (x + iy)(x - iy) = x^2 + y^2$$
sy'n **real**. Dyma sut i rannu: lluoswch y top a'r gwaelod â chyfiau'r **enwadur**, fel rhesymoli enwadur syrd.`, R`The **conjugate** of $z = x + iy$ is $z^* = x - iy$ (change the sign of the imaginary part). The key property:
$$zz^* = (x + iy)(x - iy) = x^2 + y^2$$
which is **real**. This is how to divide: multiply top and bottom by the conjugate of the **denominator**, like rationalising a surd denominator.`),
        EX(R`Ysgrifennwch $\dfrac{5 + i}{1 - i}$ yn y ffurf $a + bi$.`, R`Write $\dfrac{5 + i}{1 - i}$ in the form $a + bi$.`,
          [R`$\dfrac{(5 + i)(1 + i)}{(1 - i)(1 + i)}$`, R`Top: $5 + 5i + i + i^2 = 4 + 6i$; gwaelod: $1 + 1 = 2$`, R`$= 2 + 3i$`],
          [R`$\dfrac{(5 + i)(1 + i)}{(1 - i)(1 + i)}$`, R`Top: $5 + 5i + i + i^2 = 4 + 6i$; bottom: $1 + 1 = 2$`, R`$= 2 + 3i$`]),
        T(R`**Hafalu rhannau:** mae dau rif cymhlyg yn hafal **dim ond os** yw'r rhannau real yn hafal **a**'r rhannau dychmygol yn hafal. Mae hyn yn troi un hafaliad cymhlyg yn **ddau** hafaliad real.`, R`**Equating parts:** two complex numbers are equal **only if** the real parts are equal **and** the imaginary parts are equal. This turns one complex equation into **two** real equations.`),
        EX(R`Darganfyddwch ail isradd $3 + 4i$ (h.y. datryswch $(a + bi)^2 = 3 + 4i$ gyda $a$, $b$ real).`, R`Find the square roots of $3 + 4i$ (i.e. solve $(a + bi)^2 = 3 + 4i$ with $a$, $b$ real).`,
          [R`$a^2 - b^2 + 2abi = 3 + 4i$`, R`Real: $a^2 - b^2 = 3$; dychmygol: $2ab = 4$, felly $b = \dfrac{2}{a}$`, R`$a^2 - \dfrac{4}{a^2} = 3 \Rightarrow a^4 - 3a^2 - 4 = 0 \Rightarrow (a^2 - 4)(a^2 + 1) = 0$`, R`$a^2 = 4$ ($a$ real), felly $a = \pm 2$, $b = \pm 1$: $\pm(2 + i)$`],
          [R`$a^2 - b^2 + 2abi = 3 + 4i$`, R`Real: $a^2 - b^2 = 3$; imaginary: $2ab = 4$, so $b = \dfrac{2}{a}$`, R`$a^2 - \dfrac{4}{a^2} = 3 \Rightarrow a^4 - 3a^2 - 4 = 0 \Rightarrow (a^2 - 4)(a^2 + 1) = 0$`, R`$a^2 = 4$ ($a$ real), so $a = \pm 2$, $b = \pm 1$: $\pm(2 + i)$`]),
        MC(R`Beth yw $(2 - 5i)^*$?`, R`What is $(2 - 5i)^*$?`, [[R`$2 + 5i$`, R`$2 + 5i$`], [R`$-2 - 5i$`, R`$-2 - 5i$`], [R`$-2 + 5i$`, R`$-2 + 5i$`]],
          [R`Newid arwydd y rhan ddychmygol yn unig.`, R`Change the sign of the imaginary part only.`])),
      P("Datrys hafaliadau polynomial", "Solving polynomial equations",
        T(R`**Cwadratig** â $b^2 - 4ac < 0$: defnyddiwch y fformiwla fel arfer, gyda $\sqrt{-k} = i\sqrt{k}$. Mae'r ddau wreiddyn yn **gyfiau**: $p \pm qi$.

**Theorem gwreiddiau cyfiau:** os oes gan bolynomial **gyfernodau real** wreiddyn $p + qi$, yna mae $p - qi$ hefyd yn wreiddyn. Mae'r ddau'n rhoi **ffactor cwadratig real**:
$$(z - (p + qi))(z - (p - qi)) = z^2 - 2pz + (p^2 + q^2)$$

**Ciwbigau a chwartigau:** yn yr arholiad, cewch chi ddigon o wybodaeth (gwreiddyn real neu wreiddyn cymhlyg). Defnyddiwch y ffactor hysbys, rhannwch, a datryswch yr hyn sy'n weddill.`, R`**Quadratics** with $b^2 - 4ac < 0$: use the formula as usual, with $\sqrt{-k} = i\sqrt{k}$. The two roots are **conjugates**: $p \pm qi$.

**Conjugate root theorem:** if a polynomial with **real coefficients** has a root $p + qi$, then $p - qi$ is also a root. Together they give a **real quadratic factor**:
$$(z - (p + qi))(z - (p - qi)) = z^2 - 2pz + (p^2 + q^2)$$

**Cubics and quartics:** in the exam, you are given enough information (a real root or a complex root). Use the known factor, divide, and solve what is left.`),
        EX(R`Mae $2 + 3i$ yn wreiddyn o $z^4 - 6z^3 + 23z^2 - 34z + 26 = 0$. Datryswch yr hafaliad.`, R`$2 + 3i$ is a root of $z^4 - 6z^3 + 23z^2 - 34z + 26 = 0$. Solve the equation.`,
          [R`Mae $2 - 3i$ hefyd yn wreiddyn (cyfernodau real)`, R`Ffactor: $z^2 - 4z + 13$`, R`Rhannu (neu gymharu cyfernodau): $(z^2 - 4z + 13)(z^2 - 2z + 2)$`, R`$z^2 - 2z + 2 = 0 \Rightarrow z = 1 \pm i$`, R`Gwreiddiau: $2 \pm 3i$, $1 \pm i$`],
          [R`$2 - 3i$ is also a root (real coefficients)`, R`Factor: $z^2 - 4z + 13$`, R`Divide (or compare coefficients): $(z^2 - 4z + 13)(z^2 - 2z + 2)$`, R`$z^2 - 2z + 2 = 0 \Rightarrow z = 1 \pm i$`, R`Roots: $2 \pm 3i$, $1 \pm i$`]),
        MC(R`Mae gan giwbig â chyfernodau real wreiddyn $3i$. Beth yw'r ffactor cwadratig?`, R`A cubic with real coefficients has a root $3i$. What is the quadratic factor?`,
          [[R`$z^2 + 9$`, R`$z^2 + 9$`], [R`$z^2 - 9$`, R`$z^2 - 9$`], [R`$z^2 + 3$`, R`$z^2 + 3$`]],
          [R`$(z - 3i)(z + 3i) = z^2 - 9i^2 = z^2 + 9$.`, R`$(z - 3i)(z + 3i) = z^2 - 9i^2 = z^2 + 9$.`]))
    ] },

    // ======================= ARGAND DIAGRAMS AND LOCI =======================
    "fm-argand": { parts: [
      P("Diagram Argand, modwlws ac arg", "Argand diagram, modulus and argument",
        T(R`Mae rhif cymhlyg $z = x + iy$ yn cyfateb i bwynt $(x, y)$ ar **ddiagram Argand**: echelin real yn llorweddol, echelin ddychmygol yn fertigol.

- **Modwlws:** $|z| = \sqrt{x^2 + y^2}$, y pellter o'r tarddbwynt (Pythagoras).
- **Arg:** $\arg z = \theta$, yr ongl o'r echelin real bositif, mewn radianau, gyda $-\pi < \theta \le \pi$.

**Gofal gyda'r pedrant:** mae $\tan^{-1}\dfrac{y}{x}$ yn rhoi'r ongl yn y pedrant cyntaf neu'r pedwerydd yn unig. **Brasluniwch bob tro**, yna addaswch: yn yr ail bedrant, $\theta = \pi - \alpha$; yn y trydydd, $\theta = -(\pi - \alpha)$, lle $\alpha = \tan^{-1}\left|\dfrac{y}{x}\right|$.`, R`A complex number $z = x + iy$ corresponds to the point $(x, y)$ on an **Argand diagram**: real axis horizontal, imaginary axis vertical.

- **Modulus:** $|z| = \sqrt{x^2 + y^2}$, the distance from the origin (Pythagoras).
- **Argument:** $\arg z = \theta$, the angle from the positive real axis, in radians, with $-\pi < \theta \le \pi$.

**Careful with the quadrant:** $\tan^{-1}\dfrac{y}{x}$ only gives an angle in the first or fourth quadrant. **Always sketch**, then adjust: in the second quadrant, $\theta = \pi - \alpha$; in the third, $\theta = -(\pi - \alpha)$, where $\alpha = \tan^{-1}\left|\dfrac{y}{x}\right|$.`,
          { g: AX({ x: [-4.5, 4.5], y: [-3.5, 3.5], xt: 1, yt: 1, equal: 1, xl: "Re", yl: "Im", lines: [ARROW(0, 0, 3, 2, 0), ARROW(0, 0, -2, 3, 1), ARROW(0, 0, -3, -2, 2)], pts: [[3, 2, "3 + 2i", 0], [-2, 3, "−2 + 3i", 1], [-3, -2, "−3 − 2i", 2]], par: [{ p: (t) => [0.8 * Math.cos(t), 0.8 * Math.sin(t)], t: [0, Math.atan2(3, -2)], c: 1 }], cap: [R`Tri phwynt ar ddiagram Argand. Mae arg $(-2 + 3i) = \pi - \tan^{-1}\tfrac{3}{2} = 2.16$.`, R`Three points on an Argand diagram. $\arg(-2 + 3i) = \pi - \tan^{-1}\tfrac{3}{2} = 2.16$.`] }) }),
        EX(R`Darganfyddwch fodwlws ac arg $z = -\sqrt{3} - i$.`, R`Find the modulus and argument of $z = -\sqrt{3} - i$.`,
          [R`$|z| = \sqrt{3 + 1} = 2$`, R`Trydydd pedrant; $\alpha = \tan^{-1}\dfrac{1}{\sqrt{3}} = \dfrac{\pi}{6}$`, R`$\arg z = -\left(\pi - \dfrac{\pi}{6}\right) = -\dfrac{5\pi}{6}$`],
          [R`$|z| = \sqrt{3 + 1} = 2$`, R`Third quadrant; $\alpha = \tan^{-1}\dfrac{1}{\sqrt{3}} = \dfrac{\pi}{6}$`, R`$\arg z = -\left(\pi - \dfrac{\pi}{6}\right) = -\dfrac{5\pi}{6}$`]),
        MC(R`Beth yw $\arg(-4)$?`, R`What is $\arg(-4)$?`, [[R`$\pi$`, R`$\pi$`], [R`$-\pi$`, R`$-\pi$`], [R`$0$`, R`$0$`]],
          [R`Ar yr echelin real negatif; yn yr amrediad $-\pi < \theta \le \pi$, mae'n $\pi$.`, R`On the negative real axis; in the range $-\pi < \theta \le \pi$, it is $\pi$.`])),
      P("Ffurf modwlws-arg", "Modulus-argument form",
        T(R`O drigonometreg, $x = r\cos\theta$ ac $y = r\sin\theta$, felly:
$$z = r(\cos\theta + i\sin\theta)$$
Y rheswm dros ddefnyddio'r ffurf hon: mae **lluosi** yn hawdd. Gan ddefnyddio'r fformiwlâu adio o Fathemateg Safon Uwch:
$$z_1z_2 = r_1r_2\left[\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2)\right]$$
- **Lluosi:** lluoswch y modwli, **adiwch** yr argiau.
- **Rhannu:** rhannwch y modwli, **tynnwch** yr argiau.

Os yw'r arg newydd y tu allan i $(-\pi, \pi]$, adiwch neu tynnwch $2\pi$.`, R`From trigonometry, $x = r\cos\theta$ and $y = r\sin\theta$, so:
$$z = r(\cos\theta + i\sin\theta)$$
The reason for this form: **multiplying** is easy. Using the addition formulae from A level Maths:
$$z_1z_2 = r_1r_2\left[\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2)\right]$$
- **Multiplying:** multiply the moduli, **add** the arguments.
- **Dividing:** divide the moduli, **subtract** the arguments.

If the new argument is outside $(-\pi, \pi]$, add or subtract $2\pi$.`),
        EX(R`Mae $z_1 = 4\left(\cos\dfrac{5\pi}{6} + i\sin\dfrac{5\pi}{6}\right)$ a $z_2 = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$. Darganfyddwch $z_1z_2$ ac $\dfrac{z_1}{z_2}$ ar ffurf modwlws-arg.`, R`$z_1 = 4\left(\cos\dfrac{5\pi}{6} + i\sin\dfrac{5\pi}{6}\right)$ and $z_2 = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$. Find $z_1z_2$ and $\dfrac{z_1}{z_2}$ in modulus-argument form.`,
          [R`$z_1z_2$: modwlws $8$, arg $\dfrac{5\pi}{6} + \dfrac{\pi}{3} = \dfrac{7\pi}{6}$, sydd $> \pi$, felly $\dfrac{7\pi}{6} - 2\pi = -\dfrac{5\pi}{6}$`, R`$z_1z_2 = 8\left(\cos\left(-\dfrac{5\pi}{6}\right) + i\sin\left(-\dfrac{5\pi}{6}\right)\right)$`, R`$\dfrac{z_1}{z_2}$: modwlws $2$, arg $\dfrac{5\pi}{6} - \dfrac{\pi}{3} = \dfrac{\pi}{2}$, felly $\dfrac{z_1}{z_2} = 2i$`],
          [R`$z_1z_2$: modulus $8$, argument $\dfrac{5\pi}{6} + \dfrac{\pi}{3} = \dfrac{7\pi}{6}$, which is $> \pi$, so $\dfrac{7\pi}{6} - 2\pi = -\dfrac{5\pi}{6}$`, R`$z_1z_2 = 8\left(\cos\left(-\dfrac{5\pi}{6}\right) + i\sin\left(-\dfrac{5\pi}{6}\right)\right)$`, R`$\dfrac{z_1}{z_2}$: modulus $2$, argument $\dfrac{5\pi}{6} - \dfrac{\pi}{3} = \dfrac{\pi}{2}$, so $\dfrac{z_1}{z_2} = 2i$`]),
        MC(R`Mae lluosi â $i$ yn gwneud beth i bwynt ar y diagram Argand?`, R`Multiplying by $i$ does what to a point on the Argand diagram?`,
          [[R`Ei gylchdroi $\dfrac{\pi}{2}$ yn wrthglocwedd`, R`Rotates it $\dfrac{\pi}{2}$ anticlockwise`], [R`Ei adlewyrchu yn yr echelin real`, R`Reflects it in the real axis`], [R`Dyblu ei fodwlws`, R`Doubles its modulus`]],
          [R`$|i| = 1$ ac $\arg i = \dfrac{\pi}{2}$: mae'r modwlws yr un fath a'r arg yn cynyddu $\dfrac{\pi}{2}$.`, R`$|i| = 1$ and $\arg i = \dfrac{\pi}{2}$: the modulus is unchanged and the argument goes up by $\dfrac{\pi}{2}$.`])),
      P("Locysau", "Loci",
        T(R`Mae $|z_1 - z_2|$ yn **bellter** rhwng dau bwynt ar y diagram Argand. Dyma'r allwedd i bob locws:
- $|z - a| = r$: pwyntiau pellter $r$ o $a$: **cylch** canol $a$, radiws $r$. Mae $|z - a| < r$ y tu **mewn** i'r cylch.
- $|z - a| = |z - b|$: pwyntiau'r un pellter o $a$ a $b$: **hanerydd perpendicwlar** $ab$.
- $\arg(z - a) = \theta$: **hanner llinell** o $a$ ar ongl $\theta$ (nid yw'r pwynt $a$ ei hun wedi'i gynnwys).

**Gofal:** mae $|z + 3 - i|$ yn golygu $|z - (-3 + i)|$: y canol yw $(-3, 1)$.`, R`$|z_1 - z_2|$ is the **distance** between two points on the Argand diagram. This is the key to every locus:
- $|z - a| = r$: points a distance $r$ from $a$: a **circle** with centre $a$, radius $r$. $|z - a| < r$ is **inside** the circle.
- $|z - a| = |z - b|$: points the same distance from $a$ and $b$: the **perpendicular bisector** of $ab$.
- $\arg(z - a) = \theta$: a **half-line** from $a$ at angle $\theta$ (the point $a$ itself is not included).

**Careful:** $|z + 3 - i|$ means $|z - (-3 + i)|$: the centre is $(-3, 1)$.`,
          { g: AX({ x: [-3, 6], y: [-3, 5], xt: 1, yt: 1, equal: 1, xl: "Re", yl: "Im", par: [circ(2, 1, 2, 0)], fns: [{ f: (x) => -x, from: -3, to: 3, c: 1 }, { f: (x) => 1 + (x - 2), from: 2, to: 6, c: 2 }], pts: [[2, 1, "2 + i", 0], [1, 0, "1", 1], [0, -1, "−i", 1]], txt: [[4.4, 3.2, ["|z − 2 − i| = 2", "|z − 2 − i| = 2"], 0, "start"], [-2.9, 2.6, ["|z − 1| = |z + i|", "|z − 1| = |z + i|"], 1, "start"], [5.2, 4.4, "arg(z − 2 − i) = π/4", 2, "end"]], cap: [R`Cylch, hanerydd perpendicwlar a hanner llinell.`, R`A circle, a perpendicular bisector and a half-line.`] }) }),
        EX(R`Darganfyddwch hafaliad Cartesaidd y locws $|z - 3| = 2|z|$.`, R`Find the Cartesian equation of the locus $|z - 3| = 2|z|$.`,
          [R`$(x - 3)^2 + y^2 = 4(x^2 + y^2)$`, R`$x^2 - 6x + 9 + y^2 = 4x^2 + 4y^2 \Rightarrow 3x^2 + 3y^2 + 6x - 9 = 0$`, R`$x^2 + y^2 + 2x - 3 = 0 \Rightarrow (x + 1)^2 + y^2 = 4$`, R`Cylch, canol $(-1, 0)$, radiws $2$`],
          [R`$(x - 3)^2 + y^2 = 4(x^2 + y^2)$`, R`$x^2 - 6x + 9 + y^2 = 4x^2 + 4y^2 \Rightarrow 3x^2 + 3y^2 + 6x - 9 = 0$`, R`$x^2 + y^2 + 2x - 3 = 0 \Rightarrow (x + 1)^2 + y^2 = 4$`, R`A circle, centre $(-1, 0)$, radius $2$`]),
        MC(R`Beth yw'r locws $|z + 2i| = 5$?`, R`What is the locus $|z + 2i| = 5$?`,
          [[R`Cylch, canol $(0, -2)$, radiws $5$`, R`Circle, centre $(0, -2)$, radius $5$`], [R`Cylch, canol $(0, 2)$, radiws $5$`, R`Circle, centre $(0, 2)$, radius $5$`], [R`Cylch, canol $(-2, 0)$, radiws $5$`, R`Circle, centre $(-2, 0)$, radius $5$`]],
          [R`$|z - (-2i)| = 5$: canol $-2i$, sef $(0, -2)$.`, R`$|z - (-2i)| = 5$: centre $-2i$, which is $(0, -2)$.`])),
      P("Trawsffurfiadau $w = f(z)$", "Transformations $w = f(z)$",
        T(R`Mae ffwythiant $w = f(z)$ yn mapio pwyntiau'r **plân $z$** ($z = x + iy$) i'r **plân $w$** ($w = u + iv$). I ddarganfod delwedd locws:
1. Ysgrifennwch $z$ yn nhermau $w$ (os yw'n hawdd), neu ysgrifennwch $u$ a $v$ yn nhermau $x$ ac $y$.
2. Defnyddiwch hafaliad y locws gwreiddiol i ddileu $x$ ac $y$.
3. Ysgrifennwch y canlyniad fel perthynas rhwng $u$ a $v$.`, R`A function $w = f(z)$ maps points of the **$z$-plane** ($z = x + iy$) to the **$w$-plane** ($w = u + iv$). To find the image of a locus:
1. Write $z$ in terms of $w$ (if that is easy), or write $u$ and $v$ in terms of $x$ and $y$.
2. Use the equation of the original locus to eliminate $x$ and $y$.
3. Write the result as a relationship between $u$ and $v$.`),
        EX(R`Darganfyddwch ddelwedd y llinell $\text{Re}(z) = 1$ o dan $w = z^2$.`, R`Find the image of the line $\text{Re}(z) = 1$ under $w = z^2$.`,
          [R`$z = 1 + iy$, felly $w = (1 + iy)^2 = 1 - y^2 + 2iy$`, R`$u = 1 - y^2$, $v = 2y$`, R`$y = \dfrac{v}{2}$, felly $u = 1 - \dfrac{v^2}{4}$`, R`Parabola: $v^2 = 4(1 - u)$`],
          [R`$z = 1 + iy$, so $w = (1 + iy)^2 = 1 - y^2 + 2iy$`, R`$u = 1 - y^2$, $v = 2y$`, R`$y = \dfrac{v}{2}$, so $u = 1 - \dfrac{v^2}{4}$`, R`A parabola: $v^2 = 4(1 - u)$`],
          AX({ x: [-3.2, 2], y: [-3.5, 3.5], xt: 1, yt: 1, equal: 1, xl: "u", yl: "v", par: [{ p: (t) => [1 - t * t / 4, t], t: [-3.4, 3.4], c: 0 }], pts: [[1, 0, "w = 1", 1]], cap: [R`Delwedd $\text{Re}(z) = 1$ o dan $w = z^2$: y parabola $u = 1 - \tfrac{v^2}{4}$.`, R`The image of $\text{Re}(z) = 1$ under $w = z^2$: the parabola $u = 1 - \tfrac{v^2}{4}$.`] })),
        MC(R`O dan $w = z + 2 - i$, beth yw delwedd y cylch $|z| = 3$?`, R`Under $w = z + 2 - i$, what is the image of the circle $|z| = 3$?`,
          [[R`$|w - 2 + i| = 3$`, R`$|w - 2 + i| = 3$`], [R`$|w + 2 - i| = 3$`, R`$|w + 2 - i| = 3$`], [R`$|w| = 3$`, R`$|w| = 3$`]],
          [R`$z = w - 2 + i$, felly $|w - 2 + i| = 3$: cylch canol $2 - i$ (trawsfudiad).`, R`$z = w - 2 + i$, so $|w - 2 + i| = 3$: a circle with centre $2 - i$ (a translation).`]))
    ] },

    // ======================= MATRICES =======================
    "fm-matrix": { parts: [
      P("Beth yw matrics?", "What is a matrix?",
        T(R`Mae **matrics** yn arae betryal o rifau. Mae gan fatrics $m \times n$ (darllenwch "$m$ wrth $n$") $m$ rhes ac $n$ colofn:
$$\mathbf{A} = \begin{pmatrix} 2 & 1 & 0 \\ 3 & -1 & 4 \end{pmatrix} \text{ yw } 2 \times 3$$
- **Adio a thynnu:** elfen wrth elfen, dim ond os yw'r drefn yr un fath.
- **Lluosi â sgalar:** lluoswch bob elfen.
- **Matrics sero** $\mathbf{0}$: pob elfen yn $0$. **Matrics unfathiant** $\mathbf{I}$: $1$au ar y groeslin, $0$au fel arall.
- **Trawsddodiad** $\mathbf{A}^T$: cyfnewid rhesi a cholofnau.`, R`A **matrix** is a rectangular array of numbers. An $m \times n$ matrix (read "$m$ by $n$") has $m$ rows and $n$ columns:
$$\mathbf{A} = \begin{pmatrix} 2 & 1 & 0 \\ 3 & -1 & 4 \end{pmatrix} \text{ is } 2 \times 3$$
- **Adding and subtracting:** entry by entry, only if the orders are the same.
- **Multiplying by a scalar:** multiply every entry.
- **Zero matrix** $\mathbf{0}$: every entry $0$. **Identity matrix** $\mathbf{I}$: $1$s on the diagonal, $0$s elsewhere.
- **Transpose** $\mathbf{A}^T$: swap rows and columns.`),
        MC(R`Beth yw trefn $\begin{pmatrix} 1 \\ 4 \\ 7 \end{pmatrix}$?`, R`What is the order of $\begin{pmatrix} 1 \\ 4 \\ 7 \end{pmatrix}$?`, [[R`$3 \times 1$`, R`$3 \times 1$`], [R`$1 \times 3$`, R`$1 \times 3$`], [R`$3 \times 3$`, R`$3 \times 3$`]],
          [R`Tair rhes, un golofn.`, R`Three rows, one column.`])),
      P("Lluosi matricsau", "Multiplying matrices",
        T(R`I luosi $\mathbf{AB}$: mae elfen (rhes $i$, colofn $j$) yn **rhes $i$ o $\mathbf{A}$ · colofn $j$ o $\mathbf{B}$** (lluoswch elfennau cyfatebol ac adiwch).
$$\begin{pmatrix} 2 & 1 \\ 3 & -1 \end{pmatrix}\begin{pmatrix} 1 & 4 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 2 + 0 & 8 + 2 \\ 3 + 0 & 12 - 2 \end{pmatrix} = \begin{pmatrix} 2 & 10 \\ 3 & 10 \end{pmatrix}$$
- Mae $\mathbf{AB}$ yn bodoli dim ond os yw nifer **colofnau** $\mathbf{A}$ = nifer **rhesi** $\mathbf{B}$ (**cydffurfiol**). Mae $(m \times n)(n \times p)$ yn rhoi $m \times p$.
- Fel arfer, $\mathbf{AB} \ne \mathbf{BA}$: mae'r drefn yn bwysig.
- $\mathbf{AI} = \mathbf{IA} = \mathbf{A}$.`, R`To multiply $\mathbf{AB}$: entry (row $i$, column $j$) is **row $i$ of $\mathbf{A}$ · column $j$ of $\mathbf{B}$** (multiply matching entries and add).
$$\begin{pmatrix} 2 & 1 \\ 3 & -1 \end{pmatrix}\begin{pmatrix} 1 & 4 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 2 + 0 & 8 + 2 \\ 3 + 0 & 12 - 2 \end{pmatrix} = \begin{pmatrix} 2 & 10 \\ 3 & 10 \end{pmatrix}$$
- $\mathbf{AB}$ only exists if the number of **columns** of $\mathbf{A}$ = the number of **rows** of $\mathbf{B}$ (**conformable**). $(m \times n)(n \times p)$ gives $m \times p$.
- Usually $\mathbf{AB} \ne \mathbf{BA}$: order matters.
- $\mathbf{AI} = \mathbf{IA} = \mathbf{A}$.`),
        EX(R`Mae $\mathbf{A} = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ a $\mathbf{B} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Dangoswch fod $\mathbf{AB} \ne \mathbf{BA}$.`, R`$\mathbf{A} = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ and $\mathbf{B} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Show that $\mathbf{AB} \ne \mathbf{BA}$.`,
          [R`$\mathbf{AB} = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$ (cyfnewid y colofnau)`, R`$\mathbf{BA} = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$ (cyfnewid y rhesi)`, R`Maen nhw'n wahanol.`],
          [R`$\mathbf{AB} = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$ (columns swapped)`, R`$\mathbf{BA} = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$ (rows swapped)`, R`They are different.`]),
        MC(R`Mae $\mathbf{A}$ yn $2 \times 3$ a $\mathbf{B}$ yn $3 \times 4$. Beth yw trefn $\mathbf{AB}$?`, R`$\mathbf{A}$ is $2 \times 3$ and $\mathbf{B}$ is $3 \times 4$. What is the order of $\mathbf{AB}$?`,
          [[R`$2 \times 4$`, R`$2 \times 4$`], [R`$3 \times 3$`, R`$3 \times 3$`], [R`Nid yw'n bodoli`, R`It doesn't exist`]],
          [R`$(2 \times 3)(3 \times 4) = 2 \times 4$.`, R`$(2 \times 3)(3 \times 4) = 2 \times 4$.`])),
      P("Penderfynyddion a gwrthdroeon", "Determinants and inverses",
        T(R`Ar gyfer $\mathbf{M} = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$:
$$\det\mathbf{M} = |\mathbf{M}| = ad - bc$$
Y **gwrthdro** $\mathbf{M}^{-1}$ yw'r matrics gyda $\mathbf{MM}^{-1} = \mathbf{M}^{-1}\mathbf{M} = \mathbf{I}$:
$$\mathbf{M}^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
(cyfnewid $a$ a $d$, newid arwydd $b$ ac $c$, rhannu â'r penderfynydd).

- Os yw $\det\mathbf{M} = 0$, mae $\mathbf{M}$ yn **unigol**: does dim gwrthdro.
- $(\mathbf{AB})^{-1} = \mathbf{B}^{-1}\mathbf{A}^{-1}$: fel tynnu sanau ac esgidiau, gwrthdrowch y drefn.`, R`For $\mathbf{M} = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$:
$$\det\mathbf{M} = |\mathbf{M}| = ad - bc$$
The **inverse** $\mathbf{M}^{-1}$ is the matrix with $\mathbf{MM}^{-1} = \mathbf{M}^{-1}\mathbf{M} = \mathbf{I}$:
$$\mathbf{M}^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
(swap $a$ and $d$, change the signs of $b$ and $c$, divide by the determinant).

- If $\det\mathbf{M} = 0$, $\mathbf{M}$ is **singular**: it has no inverse.
- $(\mathbf{AB})^{-1} = \mathbf{B}^{-1}\mathbf{A}^{-1}$: like taking off socks and shoes, reverse the order.`,
          { key: [["Penderfynydd", "Determinant", "$ad - bc$", "$ad - bc$"], ["Unigol", "Singular", "$\\det = 0$, dim gwrthdro", "$\\det = 0$, no inverse"], ["Anunigol", "Non-singular", "$\\det \\ne 0$, mae gwrthdro", "$\\det \\ne 0$, has an inverse"]] }),
        EX(R`Datryswch $2x + y = 4$, $5x + 3y = 11$ gan ddefnyddio matrics gwrthdro.`, R`Solve $2x + y = 4$, $5x + 3y = 11$ using an inverse matrix.`,
          [R`$\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 4 \\ 11 \end{pmatrix}$`, R`$\det = 6 - 5 = 1$, gwrthdro $\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$`, R`$\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}\begin{pmatrix} 4 \\ 11 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$`],
          [R`$\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 4 \\ 11 \end{pmatrix}$`, R`$\det = 6 - 5 = 1$, inverse $\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$`, R`$\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}\begin{pmatrix} 4 \\ 11 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$`]),
        MC(R`Mae $\det\mathbf{A} = 3$ a $\det\mathbf{B} = -2$. Beth yw $\det(\mathbf{AB})$?`, R`$\det\mathbf{A} = 3$ and $\det\mathbf{B} = -2$. What is $\det(\mathbf{AB})$?`,
          [[R`$-6$`, R`$-6$`], [R`$1$`, R`$1$`], [R`$6$`, R`$6$`]],
          [R`$\det(\mathbf{AB}) = \det\mathbf{A} \times \det\mathbf{B}$.`, R`$\det(\mathbf{AB}) = \det\mathbf{A} \times \det\mathbf{B}$.`]))
    ] },

    // ======================= MATRIX TRANSFORMATIONS =======================
    "fm-transform": { parts: [
      P("Matricsau fel trawsffurfiadau", "Matrices as transformations",
        T(R`Mae matrics $2 \times 2$ yn **trawsffurfio** pob pwynt $(x, y)$ i $\mathbf{M}\begin{pmatrix} x \\ y \end{pmatrix}$. Y tric allweddol:
$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} a \\ c \end{pmatrix}, \qquad \begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} b \\ d \end{pmatrix}$$
Felly **colofnau'r matrics yw delweddau $(1, 0)$ a $(0, 1)$**. I ddarganfod matrics unrhyw drawsffurfiad, gofynnwch: ble mae'r ddau bwynt hyn yn mynd?

Trawsffurfiadau safonol (o amgylch y tarddbwynt):
- **Cylchdro** $\theta$ gwrthglocwedd: $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$
- **Adlewyrchiad** yn $y = x\tan\alpha$: $\begin{pmatrix} \cos 2\alpha & \sin 2\alpha \\ \sin 2\alpha & -\cos 2\alpha \end{pmatrix}$
- **Helaethiad** ffactor $k$: $\begin{pmatrix} k & 0 \\ 0 & k \end{pmatrix}$`, R`A $2 \times 2$ matrix **transforms** each point $(x, y)$ to $\mathbf{M}\begin{pmatrix} x \\ y \end{pmatrix}$. The key trick:
$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} a \\ c \end{pmatrix}, \qquad \begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} b \\ d \end{pmatrix}$$
So **the columns of the matrix are the images of $(1, 0)$ and $(0, 1)$**. To find the matrix of any transformation, ask: where do these two points go?

Standard transformations (about the origin):
- **Rotation** $\theta$ anticlockwise: $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$
- **Reflection** in $y = x\tan\alpha$: $\begin{pmatrix} \cos 2\alpha & \sin 2\alpha \\ \sin 2\alpha & -\cos 2\alpha \end{pmatrix}$
- **Enlargement** scale factor $k$: $\begin{pmatrix} k & 0 \\ 0 & k \end{pmatrix}$`,
          { g: AX({ x: [-2.5, 3.5], y: [-1, 3.5], xt: 1, yt: 1, equal: 1, polys: [[[[0, 0], [1, 0], [1, 1], [0, 1]], 3, 0.25], [[[0, 0], [0, 1], [-1, 1], [-1, 0]], 0, 0.3]], lines: [ARROW(0, 0, 1, 0, 9), ARROW(0, 0, 0, 1, 9)], txt: [[0.5, 0.5, ["gwreiddiol", "original"], 3], [-0.5, 0.5, ["delwedd", "image"], 0]], cap: [R`Cylchdro $90°$: $(1, 0) \mapsto (0, 1)$ a $(0, 1) \mapsto (-1, 0)$, felly $\mathbf{M} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.`, R`Rotation $90°$: $(1, 0) \mapsto (0, 1)$ and $(0, 1) \mapsto (-1, 0)$, so $\mathbf{M} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.`] }) }),
        MC(R`Pa drawsffurfiad yw $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$?`, R`Which transformation is $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$?`,
          [["Adlewyrchiad yn yr echelin $y$", "Reflection in the $y$-axis"], ["Adlewyrchiad yn yr echelin $x$", "Reflection in the $x$-axis"], ["Cylchdro $180°$", "Rotation $180°$"]],
          [R`$(1, 0) \mapsto (-1, 0)$ a $(0, 1) \mapsto (0, 1)$: mae $x$ yn newid arwydd.`, R`$(1, 0) \mapsto (-1, 0)$ and $(0, 1) \mapsto (0, 1)$: $x$ changes sign.`])),
      P("Cyfuno trawsffurfiadau a'r penderfynydd", "Combining transformations and the determinant",
        T(R`**Cyfansawdd:** mae $\mathbf{AB}\mathbf{x} = \mathbf{A}(\mathbf{B}\mathbf{x})$, felly mae $\mathbf{B}$ yn gweithredu **yn gyntaf**. Mae "$\mathbf{P}$ ac yna $\mathbf{Q}$" yn $\mathbf{QP}$.

**Ystyr y penderfynydd:** $|\det\mathbf{M}|$ yw'r **ffactor graddfa arwynebedd**. Mae $\det\mathbf{M} < 0$ yn golygu bod y **cyfeiriadaeth** yn cael ei gwrthdroi (fel adlewyrchiad). Mae $\det = 0$ yn gwasgu popeth i linell neu bwynt, a dyna pam nad oes gwrthdro.`, R`**Composite:** $\mathbf{AB}\mathbf{x} = \mathbf{A}(\mathbf{B}\mathbf{x})$, so $\mathbf{B}$ acts **first**. "$\mathbf{P}$ then $\mathbf{Q}$" is $\mathbf{QP}$.

**Meaning of the determinant:** $|\det\mathbf{M}|$ is the **area scale factor**. $\det\mathbf{M} < 0$ means the **orientation** is reversed (like a reflection). $\det = 0$ squashes everything onto a line or a point, which is why there is no inverse.`),
        EX(R`Darganfyddwch y matrics sengl ar gyfer adlewyrchiad yn $y = x$ ac yna cylchdro o $90°$ yn wrthglocwedd. Disgrifiwch y trawsffurfiad sengl.`, R`Find the single matrix for a reflection in $y = x$ followed by a rotation of $90°$ anticlockwise. Describe the single transformation.`,
          [R`$\mathbf{R}\mathbf{X} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$`, R`Adlewyrchiad yn yr echelin $y$ ($\det = -1$)`],
          [R`$\mathbf{R}\mathbf{X} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$`, R`Reflection in the $y$-axis ($\det = -1$)`]),
        MC(R`Mae $\det\mathbf{M} = -3$. Mae sgwâr ag arwynebedd $2$ yn cael ei drawsffurfio. Beth yw arwynebedd y ddelwedd?`, R`$\det\mathbf{M} = -3$. A square of area $2$ is transformed. What is the area of the image?`,
          [[R`$6$`, R`$6$`], [R`$-6$`, R`$-6$`], [R`$\tfrac{2}{3}$`, R`$\tfrac{2}{3}$`]],
          [R`$|-3| \times 2 = 6$. Mae'r arwydd negatif yn golygu bod y gyfeiriadaeth wedi newid.`, R`$|-3| \times 2 = 6$. The negative sign means the orientation has changed.`])),
      P("Pwyntiau a llinellau sefydlog", "Invariant points and lines",
        T(R`- **Pwynt sefydlog:** $\mathbf{M}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} x \\ y \end{pmatrix}$. Mae'r tarddbwynt bob amser yn sefydlog o dan drawsffurfiad llinol. Weithiau mae llinell gyfan o bwyntiau sefydlog (e.e. y drych mewn adlewyrchiad).
- **Llinell sefydlog:** mae pob pwynt ar y llinell yn mapio i bwynt **ar y llinell** (nid o reidrwydd iddo'i hun). Rhowch $y = mx + c$, darganfyddwch y ddelwedd $(x', y')$, a mynnwch fod $y' = mx' + c$ ar gyfer pob $x$.`, R`- **Invariant point:** $\mathbf{M}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} x \\ y \end{pmatrix}$. The origin is always invariant under a linear transformation. Sometimes there is a whole line of invariant points (e.g. the mirror line in a reflection).
- **Invariant line:** every point on the line maps to a point **on the line** (not necessarily to itself). Put $y = mx + c$, find the image $(x', y')$, and require $y' = mx' + c$ for every $x$.`),
        EX(R`Darganfyddwch y llinellau sefydlog drwy'r tarddbwynt ar gyfer $\mathbf{M} = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$.`, R`Find the invariant lines through the origin for $\mathbf{M} = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$.`,
          [R`Pwynt $(x, mx) \mapsto (x + 2mx, 2x + mx)$`, R`Mae angen $2x + mx = m(x + 2mx)$ ar gyfer pob $x$: $2 + m = m + 2m^2$`, R`$m^2 = 1 \Rightarrow m = \pm 1$`, R`Llinellau sefydlog: $y = x$ ac $y = -x$`],
          [R`Point $(x, mx) \mapsto (x + 2mx, 2x + mx)$`, R`Need $2x + mx = m(x + 2mx)$ for all $x$: $2 + m = m + 2m^2$`, R`$m^2 = 1 \Rightarrow m = \pm 1$`, R`Invariant lines: $y = x$ and $y = -x$`]),
        MC(R`O dan adlewyrchiad yn yr echelin $x$, pa un sy'n llinell o bwyntiau sefydlog?`, R`Under a reflection in the $x$-axis, which is a line of invariant points?`,
          [[R`$y = 0$`, R`$y = 0$`], [R`$x = 0$`, R`$x = 0$`], [R`$y = x$`, R`$y = x$`]],
          [R`Mae pwyntiau ar y drych yn aros yn eu hunfan. (Mae $x = 0$ yn llinell sefydlog, ond nid yw ei phwyntiau'n sefydlog.)`, R`Points on the mirror stay where they are. ($x = 0$ is an invariant line, but its points are not invariant.)`])),
      P("Trawsfudiadau a 3D", "Translations and 3D",
        T(R`Nid yw trawsfudiad yn llinol (mae'n symud y tarddbwynt), felly ni all matrics $2 \times 2$ ei wneud. Y tric: ysgrifennwch bwyntiau fel $\begin{pmatrix} x \\ y \\ 1 \end{pmatrix}$ a defnyddiwch fatrics $3 \times 3$:
$$\begin{pmatrix} 1 & 0 & a \\ 0 & 1 & b \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} x \\ y \\ 1 \end{pmatrix} = \begin{pmatrix} x + a \\ y + b \\ 1 \end{pmatrix}$$
Nawr gellir cyfuno trawsfudiadau â chylchdroeon ac adlewyrchiadau drwy luosi.

**3D:** mae angen matricsau $3 \times 3$ ar gyfer adlewyrchiadau yn y planau $x = 0$, $y = 0$, $z = 0$ a chylchdroeon o amgylch yr echelinau. E.e. cylchdro $\theta$ o amgylch yr echelin $z$:
$$\begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}$$
(mae $z$ yn aros yr un fath).`, R`A translation isn't linear (it moves the origin), so a $2 \times 2$ matrix can't do it. The trick: write points as $\begin{pmatrix} x \\ y \\ 1 \end{pmatrix}$ and use a $3 \times 3$ matrix:
$$\begin{pmatrix} 1 & 0 & a \\ 0 & 1 & b \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} x \\ y \\ 1 \end{pmatrix} = \begin{pmatrix} x + a \\ y + b \\ 1 \end{pmatrix}$$
Now translations can be combined with rotations and reflections by multiplying.

**3D:** you need $3 \times 3$ matrices for reflections in the planes $x = 0$, $y = 0$, $z = 0$ and rotations about the axes. E.g. a rotation $\theta$ about the $z$-axis:
$$\begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}$$
($z$ stays the same).`),
        EX(R`Darganfyddwch ddelwedd $(2, 1)$ o dan gylchdro o $90°$ o amgylch y tarddbwynt ac yna trawsfudiad $\begin{pmatrix} 3 \\ -1 \end{pmatrix}$, gan ddefnyddio un matrics $3 \times 3$.`, R`Find the image of $(2, 1)$ under a rotation of $90°$ about the origin followed by a translation $\begin{pmatrix} 3 \\ -1 \end{pmatrix}$, using one $3 \times 3$ matrix.`,
          [R`$\mathbf{T}\mathbf{R} = \begin{pmatrix} 1 & 0 & 3 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & -1 & 3 \\ 1 & 0 & -1 \\ 0 & 0 & 1 \end{pmatrix}$`, R`$\begin{pmatrix} 0 & -1 & 3 \\ 1 & 0 & -1 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 2 \\ 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \\ 1 \end{pmatrix}$`, R`Mae $(2, 1)$ yn **bwynt sefydlog** o'r trawsffurfiad cyfansawdd hwn.`],
          [R`$\mathbf{T}\mathbf{R} = \begin{pmatrix} 1 & 0 & 3 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & -1 & 3 \\ 1 & 0 & -1 \\ 0 & 0 & 1 \end{pmatrix}$`, R`$\begin{pmatrix} 0 & -1 & 3 \\ 1 & 0 & -1 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 2 \\ 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \\ 1 \end{pmatrix}$`, R`$(2, 1)$ is an **invariant point** of this composite transformation.`]),
        MC(R`Pa fatrics sy'n adlewyrchu yn y plân $z = 0$?`, R`Which matrix reflects in the plane $z = 0$?`,
          [[R`$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{pmatrix}$`, R`$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{pmatrix}$`], [R`$\begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$`, R`$\begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$`], [R`$\begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}$`, R`$\begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}$`]],
          [R`Mae $x$ ac $y$ yn aros; mae $z$ yn newid arwydd.`, R`$x$ and $y$ stay; $z$ changes sign.`]))
    ] },

    // ======================= ROOTS OF POLYNOMIALS =======================
    "fm-roots": { parts: [
      P("Gwreiddiau a chyfernodau", "Roots and coefficients",
        T(R`Os oes gan $ax^2 + bx + c = 0$ wreiddiau $\alpha$ a $\beta$, yna $ax^2 + bx + c = a(x - \alpha)(x - \beta)$. Ehangwch a chymharwch:
$$\alpha + \beta = -\dfrac{b}{a}, \qquad \alpha\beta = \dfrac{c}{a}$$
Mae'r un syniad yn gweithio ar gyfer ciwbigau a chwartigau. Ar gyfer $ax^3 + bx^2 + cx + d = 0$:
$$\sum\alpha = -\dfrac{b}{a}, \quad \sum\alpha\beta = \dfrac{c}{a}, \quad \alpha\beta\gamma = -\dfrac{d}{a}$$
Ar gyfer $ax^4 + bx^3 + cx^2 + dx + e = 0$:
$$\sum\alpha = -\dfrac{b}{a}, \quad \sum\alpha\beta = \dfrac{c}{a}, \quad \sum\alpha\beta\gamma = -\dfrac{d}{a}, \quad \alpha\beta\gamma\delta = \dfrac{e}{a}$$
Patrwm: mae'r arwyddion yn **newid bob yn ail**, gan ddechrau â minws. Mae $\sum\alpha\beta$ yn golygu swm pob **pâr** (ar gyfer ciwbig: $\alpha\beta + \beta\gamma + \gamma\alpha$).`, R`If $ax^2 + bx + c = 0$ has roots $\alpha$ and $\beta$, then $ax^2 + bx + c = a(x - \alpha)(x - \beta)$. Expand and compare:
$$\alpha + \beta = -\dfrac{b}{a}, \qquad \alpha\beta = \dfrac{c}{a}$$
The same idea works for cubics and quartics. For $ax^3 + bx^2 + cx + d = 0$:
$$\sum\alpha = -\dfrac{b}{a}, \quad \sum\alpha\beta = \dfrac{c}{a}, \quad \alpha\beta\gamma = -\dfrac{d}{a}$$
For $ax^4 + bx^3 + cx^2 + dx + e = 0$:
$$\sum\alpha = -\dfrac{b}{a}, \quad \sum\alpha\beta = \dfrac{c}{a}, \quad \sum\alpha\beta\gamma = -\dfrac{d}{a}, \quad \alpha\beta\gamma\delta = \dfrac{e}{a}$$
Pattern: the signs **alternate**, starting with minus. $\sum\alpha\beta$ means the sum of every **pair** (for a cubic: $\alpha\beta + \beta\gamma + \gamma\alpha$).`),
        MC(R`Ar gyfer $3x^3 + 6x^2 - x + 9 = 0$, beth yw $\alpha\beta\gamma$?`, R`For $3x^3 + 6x^2 - x + 9 = 0$, what is $\alpha\beta\gamma$?`,
          [[R`$-3$`, R`$-3$`], [R`$3$`, R`$3$`], [R`$-2$`, R`$-2$`]],
          [R`$-\dfrac{d}{a} = -\dfrac{9}{3} = -3$.`, R`$-\dfrac{d}{a} = -\dfrac{9}{3} = -3$.`])),
      P("Mynegiadau cymesur", "Symmetric expressions",
        T(R`Yn aml, gofynnir am fynegiadau fel $\sum\alpha^2$ heb ddarganfod y gwreiddiau. Mynegwch nhw yn nhermau'r symiau sylfaenol:
- $\sum\alpha^2 = \left(\sum\alpha\right)^2 - 2\sum\alpha\beta$
- $\sum\dfrac{1}{\alpha} = \dfrac{\sum\alpha\beta}{\alpha\beta\gamma}$ (ciwbig)
- $\alpha^3 + \beta^3 = (\alpha + \beta)^3 - 3\alpha\beta(\alpha + \beta)$ (cwadratig)

**Gofal:** os yw $\sum\alpha^2 < 0$, nid yw pob gwreiddyn yn real (mae swm sgwariau rhifau real bob amser $\ge 0$).`, R`You are often asked for expressions like $\sum\alpha^2$ without finding the roots. Write them in terms of the basic sums:
- $\sum\alpha^2 = \left(\sum\alpha\right)^2 - 2\sum\alpha\beta$
- $\sum\dfrac{1}{\alpha} = \dfrac{\sum\alpha\beta}{\alpha\beta\gamma}$ (cubic)
- $\alpha^3 + \beta^3 = (\alpha + \beta)^3 - 3\alpha\beta(\alpha + \beta)$ (quadratic)

**Careful:** if $\sum\alpha^2 < 0$, the roots are not all real (the sum of squares of real numbers is always $\ge 0$).`),
        EX(R`Mae gan $x^3 + 2x^2 + 3x - 4 = 0$ wreiddiau $\alpha$, $\beta$, $\gamma$. Darganfyddwch $\sum\alpha^2$ ac esboniwch beth mae'n ei ddweud am y gwreiddiau.`, R`$x^3 + 2x^2 + 3x - 4 = 0$ has roots $\alpha$, $\beta$, $\gamma$. Find $\sum\alpha^2$ and explain what it tells you about the roots.`,
          [R`$\sum\alpha = -2$, $\sum\alpha\beta = 3$`, R`$\sum\alpha^2 = 4 - 6 = -2$`, R`Negatif, felly nid yw'r tri gwreiddyn yn real: mae un gwreiddyn real a phâr cymhlyg.`],
          [R`$\sum\alpha = -2$, $\sum\alpha\beta = 3$`, R`$\sum\alpha^2 = 4 - 6 = -2$`, R`Negative, so not all three roots are real: there is one real root and a complex pair.`]),
        MC(R`Mae $\alpha + \beta = 5$ ac $\alpha\beta = 3$. Beth yw $\alpha^2 + \beta^2$?`, R`$\alpha + \beta = 5$ and $\alpha\beta = 3$. What is $\alpha^2 + \beta^2$?`,
          [[R`$19$`, R`$19$`], [R`$25$`, R`$25$`], [R`$22$`, R`$22$`]],
          [R`$25 - 2(3) = 19$.`, R`$25 - 2(3) = 19$.`])),
      P("Hafaliadau â gwreiddiau newydd", "Equations with new roots",
        T(R`I ddarganfod hafaliad sydd â gwreiddiau wedi'u trawsffurfio (e.e. $2\alpha$, $\alpha + 1$, $\alpha^2$), y dull gorau yw **amnewid**:
1. Gadewch i $w$ fod yn wreiddyn newydd, e.e. $w = \alpha + 1$.
2. Gwnewch yr hen newidyn yn destun: $x = w - 1$.
3. Amnewidiwch i'r hafaliad gwreiddiol a symleiddiwch.

Dull arall (cwadratig): cyfrifwch swm a lluoswm y gwreiddiau newydd a defnyddiwch $x^2 - (\text{swm})x + \text{lluoswm} = 0$.

**Gwreiddiau mewn dilyniant:** ar gyfer DRh, ysgrifennwch $a - d$, $a$, $a + d$ (yna $\sum\alpha = 3a$). Ar gyfer DG, ysgrifennwch $\dfrac{a}{r}$, $a$, $ar$ (yna $\alpha\beta\gamma = a^3$).`, R`To find an equation with transformed roots (e.g. $2\alpha$, $\alpha + 1$, $\alpha^2$), the best method is **substitution**:
1. Let $w$ be a new root, e.g. $w = \alpha + 1$.
2. Make the old variable the subject: $x = w - 1$.
3. Substitute into the original equation and simplify.

Another method (quadratic): work out the sum and product of the new roots and use $x^2 - (\text{sum})x + \text{product} = 0$.

**Roots in progression:** for an AP, write $a - d$, $a$, $a + d$ (then $\sum\alpha = 3a$). For a GP, write $\dfrac{a}{r}$, $a$, $ar$ (then $\alpha\beta\gamma = a^3$).`),
        EX(R`Mae gan $x^3 - 3x^2 + 5x - 2 = 0$ wreiddiau $\alpha$, $\beta$, $\gamma$. Darganfyddwch hafaliad â gwreiddiau $\alpha + 1$, $\beta + 1$, $\gamma + 1$.`, R`$x^3 - 3x^2 + 5x - 2 = 0$ has roots $\alpha$, $\beta$, $\gamma$. Find an equation with roots $\alpha + 1$, $\beta + 1$, $\gamma + 1$.`,
          [R`$w = x + 1 \Rightarrow x = w - 1$`, R`$(w - 1)^3 - 3(w - 1)^2 + 5(w - 1) - 2 = 0$`, R`$w^3 - 3w^2 + 3w - 1 - 3w^2 + 6w - 3 + 5w - 5 - 2 = 0$`, R`$w^3 - 6w^2 + 14w - 11 = 0$`],
          [R`$w = x + 1 \Rightarrow x = w - 1$`, R`$(w - 1)^3 - 3(w - 1)^2 + 5(w - 1) - 2 = 0$`, R`$w^3 - 3w^2 + 3w - 1 - 3w^2 + 6w - 3 + 5w - 5 - 2 = 0$`, R`$w^3 - 6w^2 + 14w - 11 = 0$`]),
        MC(R`I gael hafaliad â gwreiddiau $\dfrac{1}{\alpha}$, beth ydych chi'n ei amnewid?`, R`To get an equation with roots $\dfrac{1}{\alpha}$, what do you substitute?`,
          [[R`$x = \dfrac{1}{w}$`, R`$x = \dfrac{1}{w}$`], [R`$x = w$`, R`$x = w$`], [R`$x = w^2$`, R`$x = w^2$`]],
          [R`$w = \dfrac{1}{x}$, felly $x = \dfrac{1}{w}$; yna lluoswch drwy â'r pŵer uchaf o $w$.`, R`$w = \dfrac{1}{x}$, so $x = \dfrac{1}{w}$; then multiply through by the highest power of $w$.`]))
    ] },

    // ======================= SERIES =======================
    "fm-series": { parts: [
      P("Fformiwlâu safonol", "Standard formulae",
        T(R`Mewn Mathemateg Safon Uwch, roeddech chi'n adio cyfresi rhifyddol a geometrig. Nawr, dyma dair fformiwla newydd (yn y llyfryn fformiwlâu):
$$\sum_{r=1}^{n} r = \tfrac{1}{2}n(n + 1), \qquad \sum_{r=1}^{n} r^2 = \tfrac{1}{6}n(n + 1)(2n + 1), \qquad \sum_{r=1}^{n} r^3 = \tfrac{1}{4}n^2(n + 1)^2$$
Sylwch fod $\sum r^3 = \left(\sum r\right)^2$.

Mae sigma'n **llinol**, felly holltwch fynegiadau: $\sum(2r^2 - 3r + 1) = 2\sum r^2 - 3\sum r + \sum 1$, ac mae $\sum_{r=1}^{n} 1 = n$ (nid $1$!).`, R`In A level Maths, you summed arithmetic and geometric series. Now here are three new formulae (in the formula booklet):
$$\sum_{r=1}^{n} r = \tfrac{1}{2}n(n + 1), \qquad \sum_{r=1}^{n} r^2 = \tfrac{1}{6}n(n + 1)(2n + 1), \qquad \sum_{r=1}^{n} r^3 = \tfrac{1}{4}n^2(n + 1)^2$$
Note that $\sum r^3 = \left(\sum r\right)^2$.

Sigma is **linear**, so split expressions up: $\sum(2r^2 - 3r + 1) = 2\sum r^2 - 3\sum r + \sum 1$, and $\sum_{r=1}^{n} 1 = n$ (not $1$!).`),
        EX(R`Darganfyddwch $\displaystyle\sum_{r=1}^{n} r(r + 2)$ ar ffurf wedi'i ffactorio.`, R`Find $\displaystyle\sum_{r=1}^{n} r(r + 2)$ in factorised form.`,
          [R`$\sum r^2 + 2\sum r = \tfrac{1}{6}n(n + 1)(2n + 1) + n(n + 1)$`, R`$= \tfrac{1}{6}n(n + 1)\left[(2n + 1) + 6\right]$`, R`$= \tfrac{1}{6}n(n + 1)(2n + 7)$`, R`Gwirio $n = 1$: $1 \times 3 = 3$ a $\tfrac{1}{6}(1)(2)(9) = 3$ ✓`],
          [R`$\sum r^2 + 2\sum r = \tfrac{1}{6}n(n + 1)(2n + 1) + n(n + 1)$`, R`$= \tfrac{1}{6}n(n + 1)\left[(2n + 1) + 6\right]$`, R`$= \tfrac{1}{6}n(n + 1)(2n + 7)$`, R`Check $n = 1$: $1 \times 3 = 3$ and $\tfrac{1}{6}(1)(2)(9) = 3$ ✓`]),
        MC(R`Beth yw $\displaystyle\sum_{r=1}^{10} 4$?`, R`What is $\displaystyle\sum_{r=1}^{10} 4$?`, [[R`$40$`, R`$40$`], [R`$4$`, R`$4$`], [R`$10$`, R`$10$`]],
          [R`Deg term, pob un yn $4$.`, R`Ten terms, each equal to $4$.`])),
      P("Newid y terfannau", "Changing the limits",
        T(R`Mae'r fformiwlâu'n dechrau o $r = 1$. Ar gyfer swm sy'n dechrau'n hwyrach:
$$\sum_{r=k}^{n} u_r = \sum_{r=1}^{n} u_r - \sum_{r=1}^{k-1} u_r$$
**Gofal:** tynnwch hyd at $k - 1$, nid $k$ (mae'r term $r = k$ i fod i aros).`, R`The formulae start from $r = 1$. For a sum that starts later:
$$\sum_{r=k}^{n} u_r = \sum_{r=1}^{n} u_r - \sum_{r=1}^{k-1} u_r$$
**Careful:** subtract up to $k - 1$, not $k$ (the $r = k$ term is supposed to stay).`),
        EX(R`Cyfrifwch $\displaystyle\sum_{r=11}^{20} r^2$.`, R`Work out $\displaystyle\sum_{r=11}^{20} r^2$.`,
          [R`$\sum_{1}^{20} r^2 = \tfrac{1}{6}(20)(21)(41) = 2870$`, R`$\sum_{1}^{10} r^2 = \tfrac{1}{6}(10)(11)(21) = 385$`, R`$2870 - 385 = 2485$`],
          [R`$\sum_{1}^{20} r^2 = \tfrac{1}{6}(20)(21)(41) = 2870$`, R`$\sum_{1}^{10} r^2 = \tfrac{1}{6}(10)(11)(21) = 385$`, R`$2870 - 385 = 2485$`]),
        MC(R`Sawl term sydd yn $\displaystyle\sum_{r=5}^{12}$?`, R`How many terms are in $\displaystyle\sum_{r=5}^{12}$?`, [[R`$8$`, R`$8$`], [R`$7$`, R`$7$`], [R`$12$`, R`$12$`]],
          [R`$12 - 5 + 1 = 8$.`, R`$12 - 5 + 1 = 8$.`])),
      P("Dull gwahaniaethau", "The method of differences",
        T(R`Os gellir ysgrifennu pob term fel **gwahaniaeth** $u_r = f(r) - f(r + 1)$, yna mae bron popeth yn canslo:
$$\sum_{r=1}^{n} u_r = [f(1) - f(2)] + [f(2) - f(3)] + \cdots + [f(n) - f(n + 1)] = f(1) - f(n + 1)$$
Fel arfer, mae'r gwahaniaeth yn dod o **ffracsiynau rhannol** (Mathemateg Safon Uwch). **Ysgrifennwch y tri therm cyntaf a'r ddau olaf** i weld beth sy'n aros: weithiau mae'r canslo'n digwydd ddau derm ar wahân, a bydd dau derm yn aros ar bob pen.`, R`If every term can be written as a **difference** $u_r = f(r) - f(r + 1)$, then almost everything cancels:
$$\sum_{r=1}^{n} u_r = [f(1) - f(2)] + [f(2) - f(3)] + \cdots + [f(n) - f(n + 1)] = f(1) - f(n + 1)$$
Usually the difference comes from **partial fractions** (A level Maths). **Write out the first three terms and the last two** to see what survives: sometimes the cancelling happens two terms apart, and two terms are left at each end.`),
        EX(R`Darganfyddwch $\displaystyle\sum_{r=1}^{n} \dfrac{2}{(r + 1)(r + 3)}$.`, R`Find $\displaystyle\sum_{r=1}^{n} \dfrac{2}{(r + 1)(r + 3)}$.`,
          [R`Ffracsiynau rhannol: $\dfrac{2}{(r + 1)(r + 3)} = \dfrac{1}{r + 1} - \dfrac{1}{r + 3}$`, R`$r = 1$: $\tfrac{1}{2} - \tfrac{1}{4}$; $r = 2$: $\tfrac{1}{3} - \tfrac{1}{5}$; $r = 3$: $\tfrac{1}{4} - \tfrac{1}{6}$; $\ldots$`, R`$r = n - 1$: $\tfrac{1}{n} - \tfrac{1}{n + 2}$; $r = n$: $\tfrac{1}{n + 1} - \tfrac{1}{n + 3}$`, R`Yn aros: $\tfrac{1}{2} + \tfrac{1}{3} - \tfrac{1}{n + 2} - \tfrac{1}{n + 3} = \tfrac{5}{6} - \tfrac{1}{n + 2} - \tfrac{1}{n + 3}$`],
          [R`Partial fractions: $\dfrac{2}{(r + 1)(r + 3)} = \dfrac{1}{r + 1} - \dfrac{1}{r + 3}$`, R`$r = 1$: $\tfrac{1}{2} - \tfrac{1}{4}$; $r = 2$: $\tfrac{1}{3} - \tfrac{1}{5}$; $r = 3$: $\tfrac{1}{4} - \tfrac{1}{6}$; $\ldots$`, R`$r = n - 1$: $\tfrac{1}{n} - \tfrac{1}{n + 2}$; $r = n$: $\tfrac{1}{n + 1} - \tfrac{1}{n + 3}$`, R`Left over: $\tfrac{1}{2} + \tfrac{1}{3} - \tfrac{1}{n + 2} - \tfrac{1}{n + 3} = \tfrac{5}{6} - \tfrac{1}{n + 2} - \tfrac{1}{n + 3}$`]),
        MC(R`Wrth i $n \to \infty$, beth yw $\displaystyle\sum_{r=1}^{n} \dfrac{1}{r(r + 1)}$?`, R`As $n \to \infty$, what is $\displaystyle\sum_{r=1}^{n} \dfrac{1}{r(r + 1)}$?`,
          [[R`$1$`, R`$1$`], [R`$\infty$`, R`$\infty$`], [R`$\tfrac{1}{2}$`, R`$\tfrac{1}{2}$`]],
          [R`Y swm yw $1 - \dfrac{1}{n + 1}$, sy'n mynd i $1$.`, R`The sum is $1 - \dfrac{1}{n + 1}$, which tends to $1$.`]))
    ] },

    // ======================= LINES AND PLANES =======================
    "fm-lines": { parts: [
      P("Llinellau mewn 3D", "Lines in 3D",
        T(R`Mewn Mathemateg Safon Uwch, roeddech chi'n defnyddio fectorau 3D ar gyfer pellteroedd. Nawr, mae angen **hafaliadau** llinellau a phlanau.

**Llinell** drwy bwynt $\mathbf{a}$ i gyfeiriad $\mathbf{d}$:
$$\mathbf{r} = \mathbf{a} + \lambda\mathbf{d}$$
Mae pob gwerth o'r paramedr $\lambda$ yn rhoi pwynt ar y llinell. I wneud llinell drwy ddau bwynt $A$ a $B$, defnyddiwch $\mathbf{d} = \overrightarrow{AB} = \mathbf{b} - \mathbf{a}$.

**Ffurf Gartesaidd:** gwnewch $\lambda$ yn destun pob cydran:
$$\dfrac{x - a_1}{d_1} = \dfrac{y - a_2}{d_2} = \dfrac{z - a_3}{d_3} \; (= \lambda)$$`, R`In A level Maths, you used 3D vectors for distances. Now you need **equations** of lines and planes.

A **line** through point $\mathbf{a}$ in direction $\mathbf{d}$:
$$\mathbf{r} = \mathbf{a} + \lambda\mathbf{d}$$
Every value of the parameter $\lambda$ gives a point on the line. To make a line through two points $A$ and $B$, use $\mathbf{d} = \overrightarrow{AB} = \mathbf{b} - \mathbf{a}$.

**Cartesian form:** make $\lambda$ the subject of each component:
$$\dfrac{x - a_1}{d_1} = \dfrac{y - a_2}{d_2} = \dfrac{z - a_3}{d_3} \; (= \lambda)$$`),
        EX(R`Darganfyddwch hafaliad fector y llinell drwy $A(1, 0, 3)$ a $B(4, 2, 1)$. A yw $C(7, 4, -1)$ ar y llinell?`, R`Find the vector equation of the line through $A(1, 0, 3)$ and $B(4, 2, 1)$. Is $C(7, 4, -1)$ on the line?`,
          [R`$\mathbf{d} = \mathbf{b} - \mathbf{a} = \begin{pmatrix} 3 \\ 2 \\ -2 \end{pmatrix}$`, R`$\mathbf{r} = \begin{pmatrix} 1 \\ 0 \\ 3 \end{pmatrix} + \lambda\begin{pmatrix} 3 \\ 2 \\ -2 \end{pmatrix}$`, R`$C$: $1 + 3\lambda = 7 \Rightarrow \lambda = 2$; gwirio: $y = 4$ ✓, $z = 3 - 4 = -1$ ✓. Ydy.`],
          [R`$\mathbf{d} = \mathbf{b} - \mathbf{a} = \begin{pmatrix} 3 \\ 2 \\ -2 \end{pmatrix}$`, R`$\mathbf{r} = \begin{pmatrix} 1 \\ 0 \\ 3 \end{pmatrix} + \lambda\begin{pmatrix} 3 \\ 2 \\ -2 \end{pmatrix}$`, R`$C$: $1 + 3\lambda = 7 \Rightarrow \lambda = 2$; check: $y = 4$ ✓, $z = 3 - 4 = -1$ ✓. Yes.`]),
        MC(R`Mae gan ddwy linell gyfeiriadau $\begin{pmatrix} 2 \\ -4 \\ 6 \end{pmatrix}$ ac $\begin{pmatrix} -1 \\ 2 \\ -3 \end{pmatrix}$. Beth allwch chi ei ddweud?`, R`Two lines have directions $\begin{pmatrix} 2 \\ -4 \\ 6 \end{pmatrix}$ and $\begin{pmatrix} -1 \\ 2 \\ -3 \end{pmatrix}$. What can you say?`,
          [["Maen nhw'n baralel (neu'r un llinell)", "They are parallel (or the same line)"], ["Maen nhw'n berpendicwlar", "They are perpendicular"], ["Maen nhw'n sgiw", "They are skew"]],
          [R`Mae'r cyntaf yn $-2 \times$ yr ail.`, R`The first is $-2 \times$ the second.`])),
      P("Croestoriad dwy linell", "Where two lines meet",
        T(R`Mewn 3D, gall dwy linell fod yn:
- **croestoriadol** (cwrdd mewn un pwynt);
- **paralel** (cyfeiriadau'n lluosrifau);
- **sgiw** (ddim yn baralel, ddim yn cwrdd: mae hyn yn bosibl mewn 3D yn unig).

**Dull:** hafalwch y tair cydran. Datryswch ddau o'r hafaliadau ar gyfer $\lambda$ a $\mu$, yna **gwiriwch** y trydydd. Os yw'n gweithio, maen nhw'n croestorri; os nad yw, maen nhw'n sgiw.`, R`In 3D, two lines can be:
- **intersecting** (meet at one point);
- **parallel** (directions are multiples);
- **skew** (not parallel, don't meet: this is only possible in 3D).

**Method:** equate the three components. Solve two of the equations for $\lambda$ and $\mu$, then **check** the third. If it works, they intersect; if not, they are skew.`),
        EX(R`A yw'r llinellau $\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} + \lambda\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ ac $\mathbf{r} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix} + \mu\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ yn croestorri?`, R`Do the lines $\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} + \lambda\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ and $\mathbf{r} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix} + \mu\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ intersect?`,
          [R`$x$: $1 + \lambda = \mu$; $y$: $2 = \mu$`, R`Felly $\mu = 2$, $\lambda = 1$`, R`$z$: $\lambda = 1$ a $1 + \mu = 3$: $1 \ne 3$`, R`Nid ydynt yn croestorri, ac nid yw'r cyfeiriadau'n baralel: **sgiw**.`],
          [R`$x$: $1 + \lambda = \mu$; $y$: $2 = \mu$`, R`So $\mu = 2$, $\lambda = 1$`, R`$z$: $\lambda = 1$ and $1 + \mu = 3$: $1 \ne 3$`, R`They don't intersect, and the directions aren't parallel: **skew**.`]),
        MC(R`Pam mae angen gwirio'r trydydd hafaliad?`, R`Why do you need to check the third equation?`,
          [["Gellir datrys unrhyw ddau hafaliad, ond efallai na fydd y trydydd yn cytuno", "Any two equations can be solved, but the third may not agree"], ["I ddarganfod $\\lambda$", "To find $\\lambda$"], ["Nid oes angen", "You don't need to"]],
          [R`Tri hafaliad, dau anhysbys: mae'r trydydd yn brawf.`, R`Three equations, two unknowns: the third is a test.`])),
      P("Planau", "Planes",
        T(R`Mae plân wedi'i bennu gan bwynt $\mathbf{a}$ arno a **fector normal** $\mathbf{n}$ (ar ongl sgwâr i'r plân). Ar gyfer pob pwynt $\mathbf{r}$ yn y plân, mae $\mathbf{r} - \mathbf{a}$ yn y plân, felly'n berpendicwlar i $\mathbf{n}$:
$$(\mathbf{r} - \mathbf{a}) \cdot \mathbf{n} = 0 \quad\Rightarrow\quad \mathbf{r} \cdot \mathbf{n} = \mathbf{a} \cdot \mathbf{n}$$
Yn Gartesaidd: $n_1x + n_2y + n_3z = d$, lle $d = \mathbf{a} \cdot \mathbf{n}$. **Cyfernodau $x$, $y$, $z$ yw'r normal.**

Ffurf paramedrig: $\mathbf{r} = \mathbf{a} + \lambda\mathbf{b} + \mu\mathbf{c}$, lle mae $\mathbf{b}$ ac $\mathbf{c}$ yn ddau gyfeiriad yn y plân.`, R`A plane is fixed by a point $\mathbf{a}$ on it and a **normal vector** $\mathbf{n}$ (at right angles to the plane). For every point $\mathbf{r}$ in the plane, $\mathbf{r} - \mathbf{a}$ lies in the plane, so is perpendicular to $\mathbf{n}$:
$$(\mathbf{r} - \mathbf{a}) \cdot \mathbf{n} = 0 \quad\Rightarrow\quad \mathbf{r} \cdot \mathbf{n} = \mathbf{a} \cdot \mathbf{n}$$
In Cartesian form: $n_1x + n_2y + n_3z = d$, where $d = \mathbf{a} \cdot \mathbf{n}$. **The coefficients of $x$, $y$, $z$ are the normal.**

Parametric form: $\mathbf{r} = \mathbf{a} + \lambda\mathbf{b} + \mu\mathbf{c}$, where $\mathbf{b}$ and $\mathbf{c}$ are two directions in the plane.`),
        EX(R`Darganfyddwch ble mae $\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} + \lambda\begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$ yn croesi $x + y + z = 9$.`, R`Find where $\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} + \lambda\begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$ meets $x + y + z = 9$.`,
          [R`Pwynt cyffredinol: $(1 + \lambda, 2 - \lambda, 2\lambda)$`, R`$1 + \lambda + 2 - \lambda + 2\lambda = 9 \Rightarrow 2\lambda = 6 \Rightarrow \lambda = 3$`, R`Pwynt: $(4, -1, 6)$`],
          [R`General point: $(1 + \lambda, 2 - \lambda, 2\lambda)$`, R`$1 + \lambda + 2 - \lambda + 2\lambda = 9 \Rightarrow 2\lambda = 6 \Rightarrow \lambda = 3$`, R`Point: $(4, -1, 6)$`]),
        MC(R`Beth yw fector normal y plân $3x - y + 5z = 2$?`, R`What is a normal vector of the plane $3x - y + 5z = 2$?`,
          [[R`$\begin{pmatrix} 3 \\ -1 \\ 5 \end{pmatrix}$`, R`$\begin{pmatrix} 3 \\ -1 \\ 5 \end{pmatrix}$`], [R`$\begin{pmatrix} 3 \\ 1 \\ 5 \end{pmatrix}$`, R`$\begin{pmatrix} 3 \\ 1 \\ 5 \end{pmatrix}$`], [R`$\begin{pmatrix} 0 \\ 0 \\ 2 \end{pmatrix}$`, R`$\begin{pmatrix} 0 \\ 0 \\ 2 \end{pmatrix}$`]],
          [R`Cyfernodau $x$, $y$, $z$.`, R`The coefficients of $x$, $y$, $z$.`]))
    ] },

    // ======================= ANGLES AND DISTANCES =======================
    "fm-vecangle": { parts: [
      P("Y lluoswm sgalar ac onglau", "The scalar product and angles",
        T(R`Y **lluoswm sgalar** (neu lluoswm dot):
$$\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3 = |\mathbf{a}||\mathbf{b}|\cos\theta$$
lle $\theta$ yw'r ongl rhwng y fectorau. Felly:
$$\cos\theta = \dfrac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}||\mathbf{b}|}$$
- $\mathbf{a} \cdot \mathbf{b} = 0 \iff$ perpendicwlar.
- **Rhwng dwy linell:** defnyddiwch y ddau gyfeiriad; cymerwch yr ongl **lem** (defnyddiwch $|\mathbf{a} \cdot \mathbf{b}|$).
- **Rhwng dau blân:** yr ongl rhwng y ddau **normal**.
- **Rhwng llinell a phlân:** mae'r ongl gyda'r normal yn $90° - \theta$, felly $\sin\theta = \dfrac{|\mathbf{d} \cdot \mathbf{n}|}{|\mathbf{d}||\mathbf{n}|}$.`, R`The **scalar product** (or dot product):
$$\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3 = |\mathbf{a}||\mathbf{b}|\cos\theta$$
where $\theta$ is the angle between the vectors. So:
$$\cos\theta = \dfrac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}||\mathbf{b}|}$$
- $\mathbf{a} \cdot \mathbf{b} = 0 \iff$ perpendicular.
- **Between two lines:** use the two directions; take the **acute** angle (use $|\mathbf{a} \cdot \mathbf{b}|$).
- **Between two planes:** the angle between the two **normals**.
- **Between a line and a plane:** the angle with the normal is $90° - \theta$, so $\sin\theta = \dfrac{|\mathbf{d} \cdot \mathbf{n}|}{|\mathbf{d}||\mathbf{n}|}$.`,
          { g: { x: [-0.5, 6], y: [-0.6, 4.2], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0], [5.5, 0], [5.5, 0.01], [0, 0.01]], 3, 0.6]], lines: [[-0.3, 0, 5.8, 0, 9], ARROW(1, 0, 4, 2.4, 0), ARROW(4, 0, 4, 3.6, 1), [4, 0, 4, 2.4, 3, "dash"]], par: [{ p: (t) => [1 + 0.9 * Math.cos(t), 0.9 * Math.sin(t)], t: [0, Math.atan2(2.4, 3)], c: 9 }], txt: [[2.2, 0.25, "θ", 9, "start"], [4.15, 3.3, "n", 1, "start"], [2.6, 1.7, "d", 0, "end"], [5.6, 0.25, ["plân", "plane"], 3, "end"]], cap: [R`Mae'r ongl $\theta$ rhwng y llinell a'r plân yn $90°$ llai'r ongl rhwng $\mathbf{d}$ a'r normal $\mathbf{n}$.`, R`The angle $\theta$ between the line and the plane is $90°$ minus the angle between $\mathbf{d}$ and the normal $\mathbf{n}$.`] } }),
        EX(R`Darganfyddwch yr ongl rhwng y llinell $\mathbf{r} = \lambda\begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$ a'r plân $2x - y + 2z = 5$.`, R`Find the angle between the line $\mathbf{r} = \lambda\begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$ and the plane $2x - y + 2z = 5$.`,
          [R`$\mathbf{d} \cdot \mathbf{n} = 2 - 2 + 4 = 4$; $|\mathbf{d}| = |\mathbf{n}| = 3$`, R`$\sin\theta = \dfrac{4}{9} \Rightarrow \theta = 26.4°$`],
          [R`$\mathbf{d} \cdot \mathbf{n} = 2 - 2 + 4 = 4$; $|\mathbf{d}| = |\mathbf{n}| = 3$`, R`$\sin\theta = \dfrac{4}{9} \Rightarrow \theta = 26.4°$`]),
        MC(R`Mae llinell yn baralel i blân. Beth yw $\mathbf{d} \cdot \mathbf{n}$?`, R`A line is parallel to a plane. What is $\mathbf{d} \cdot \mathbf{n}$?`,
          [[R`$0$`, R`$0$`], [R`$1$`, R`$1$`], [R`$|\mathbf{d}||\mathbf{n}|$`, R`$|\mathbf{d}||\mathbf{n}|$`]],
          [R`Mae'r llinell ar ongl sgwâr i'r normal.`, R`The line is at right angles to the normal.`])),
      P("Pellter o bwynt i blân", "Distance from a point to a plane",
        T(R`Y pellter byrraf o bwynt $P(x_1, y_1, z_1)$ i'r plân $n_1x + n_2y + n_3z = d$ yw ar hyd y **normal**:
$$\text{pellter} = \dfrac{|n_1x_1 + n_2y_1 + n_3z_1 - d|}{\sqrt{n_1^2 + n_2^2 + n_3^2}}$$
(Rhowch y pwynt yn ochr chwith hafaliad y plân, tynnwch $d$, rhannwch â hyd y normal.)

**Dull arall:** llinell drwy $P$ i gyfeiriad $\mathbf{n}$; darganfyddwch ble mae'n cwrdd â'r plân ($F$, troed y perpendicwlar); y pellter yw $|PF|$. Mae hyn hefyd yn rhoi **adlewyrchiad** $P$ yn y plân: $P' = P + 2\overrightarrow{PF}$.`, R`The shortest distance from a point $P(x_1, y_1, z_1)$ to the plane $n_1x + n_2y + n_3z = d$ is along the **normal**:
$$\text{distance} = \dfrac{|n_1x_1 + n_2y_1 + n_3z_1 - d|}{\sqrt{n_1^2 + n_2^2 + n_3^2}}$$
(Put the point into the left side of the plane equation, subtract $d$, divide by the length of the normal.)

**Another method:** a line through $P$ in direction $\mathbf{n}$; find where it meets the plane ($F$, the foot of the perpendicular); the distance is $|PF|$. This also gives the **reflection** of $P$ in the plane: $P' = P + 2\overrightarrow{PF}$.`),
        EX(R`Darganfyddwch droed y perpendicwlar o $P(3, 1, 2)$ i'r plân $2x - y + 2z = 3$, a'r pellter.`, R`Find the foot of the perpendicular from $P(3, 1, 2)$ to the plane $2x - y + 2z = 3$, and the distance.`,
          [R`Llinell: $(3 + 2t, 1 - t, 2 + 2t)$`, R`$2(3 + 2t) - (1 - t) + 2(2 + 2t) = 3 \Rightarrow 9 + 9t = 3 \Rightarrow t = -\tfrac{2}{3}$`, R`$F = \left(\tfrac{5}{3}, \tfrac{5}{3}, \tfrac{2}{3}\right)$`, R`Pellter $= |t||\mathbf{n}| = \tfrac{2}{3} \times 3 = 2$ (yr un fath â'r fformiwla)`],
          [R`Line: $(3 + 2t, 1 - t, 2 + 2t)$`, R`$2(3 + 2t) - (1 - t) + 2(2 + 2t) = 3 \Rightarrow 9 + 9t = 3 \Rightarrow t = -\tfrac{2}{3}$`, R`$F = \left(\tfrac{5}{3}, \tfrac{5}{3}, \tfrac{2}{3}\right)$`, R`Distance $= |t||\mathbf{n}| = \tfrac{2}{3} \times 3 = 2$ (the same as the formula)`]),
        MC(R`Beth yw'r pellter o'r tarddbwynt i'r plân $x + 2y + 2z = 12$?`, R`What is the distance from the origin to the plane $x + 2y + 2z = 12$?`,
          [[R`$4$`, R`$4$`], [R`$12$`, R`$12$`], [R`$\tfrac{12}{5}$`, R`$\tfrac{12}{5}$`]],
          [R`$\dfrac{|0 - 12|}{\sqrt{1 + 4 + 4}} = \dfrac{12}{3} = 4$.`, R`$\dfrac{|0 - 12|}{\sqrt{1 + 4 + 4}} = \dfrac{12}{3} = 4$.`])),
      P("Pellteroedd i linellau", "Distances to lines",
        T(R`**Pwynt i linell:** mae'r pellter byrraf ar ongl sgwâr i'r llinell. Gadewch i $Q = \mathbf{a} + \lambda\mathbf{d}$ fod yn bwynt cyffredinol. Datryswch $\overrightarrow{PQ} \cdot \mathbf{d} = 0$ ar gyfer $\lambda$, yna cyfrifwch $|\overrightarrow{PQ}|$.

**Rhwng dwy linell sgiw:** gadewch i $P$ a $Q$ fod yn bwyntiau cyffredinol ar y ddwy linell (paramedrau $\lambda$ a $\mu$). Mae'r pellter byrraf yn **berpendicwlar i'r ddwy** linell:
$$\overrightarrow{PQ} \cdot \mathbf{d}_1 = 0 \quad\text{a}\quad \overrightarrow{PQ} \cdot \mathbf{d}_2 = 0$$
Datryswch y ddau hafaliad cydamserol ar gyfer $\lambda$ a $\mu$, yna $|\overrightarrow{PQ}|$.`, R`**Point to line:** the shortest distance is at right angles to the line. Let $Q = \mathbf{a} + \lambda\mathbf{d}$ be a general point. Solve $\overrightarrow{PQ} \cdot \mathbf{d} = 0$ for $\lambda$, then work out $|\overrightarrow{PQ}|$.

**Between two skew lines:** let $P$ and $Q$ be general points on the two lines (parameters $\lambda$ and $\mu$). The shortest distance is **perpendicular to both** lines:
$$\overrightarrow{PQ} \cdot \mathbf{d}_1 = 0 \quad\text{and}\quad \overrightarrow{PQ} \cdot \mathbf{d}_2 = 0$$
Solve the two simultaneous equations for $\lambda$ and $\mu$, then $|\overrightarrow{PQ}|$.`),
        EX(R`Darganfyddwch y pellter byrraf rhwng y llinellau sgiw $\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} + \lambda\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ ac $\mathbf{r} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix} + \mu\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$.`, R`Find the shortest distance between the skew lines $\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} + \lambda\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ and $\mathbf{r} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix} + \mu\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$.`,
          [R`$\overrightarrow{PQ} = \begin{pmatrix} \mu - 1 - \lambda \\ \mu - 2 \\ 1 + \mu - \lambda \end{pmatrix}$`, R`$\cdot\mathbf{d}_1$: $(\mu - 1 - \lambda) + (1 + \mu - \lambda) = 0 \Rightarrow \mu = \lambda$`, R`$\cdot\mathbf{d}_2$: $3\mu - 2\lambda - 2 = 0 \Rightarrow \mu = 2$, $\lambda = 2$`, R`$\overrightarrow{PQ} = \begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$, pellter $= \sqrt{2} = 1.41$`],
          [R`$\overrightarrow{PQ} = \begin{pmatrix} \mu - 1 - \lambda \\ \mu - 2 \\ 1 + \mu - \lambda \end{pmatrix}$`, R`$\cdot\mathbf{d}_1$: $(\mu - 1 - \lambda) + (1 + \mu - \lambda) = 0 \Rightarrow \mu = \lambda$`, R`$\cdot\mathbf{d}_2$: $3\mu - 2\lambda - 2 = 0 \Rightarrow \mu = 2$, $\lambda = 2$`, R`$\overrightarrow{PQ} = \begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$, distance $= \sqrt{2} = 1.41$`]),
        MC(R`Ar gyfer pellter pwynt i linell, pa amod sy'n rhoi'r pwynt agosaf $Q$?`, R`For a point-to-line distance, which condition gives the nearest point $Q$?`,
          [[R`$\overrightarrow{PQ} \cdot \mathbf{d} = 0$`, R`$\overrightarrow{PQ} \cdot \mathbf{d} = 0$`], [R`$\overrightarrow{PQ} = \mathbf{d}$`, R`$\overrightarrow{PQ} = \mathbf{d}$`], [R`$\lambda = 0$`, R`$\lambda = 0$`]],
          [R`Mae'r llinell fyrraf yn berpendicwlar i gyfeiriad y llinell.`, R`The shortest line is perpendicular to the direction of the line.`]))
    ] }
  });
})();
