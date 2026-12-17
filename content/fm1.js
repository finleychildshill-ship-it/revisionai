// Further Maths AS Unit 1: Further Pure Mathematics A. Original questions in WJEC style.
// Format as unit1.js: q = Ymarfer (guided practice) with a = [label, value, tol], h = hint, s = [[cy steps], [en steps]];
// c = flashcards [cy term, en term, cy meaning, en meaning]. Every answer is checked by /tmp/fmcheck.py. Welsh is a first draft.
(window.UNITS = window.UNITS || []).push({
  id: "f1", subj: "fmaths", as: true, cy: "UG Uned 1: Mathemateg Bur Bellach A", en: "AS Unit 1: Further Pure Mathematics A", short: { cy: "Uned 1", en: "Unit 1" }, colour: "#6d28d9",
  topics: [
    {
      id: "fm-induction", cy: "Prawf drwy anwythiad", en: "Proof by induction",
      n: [
        [R`**Cam sylfaen:** dangoswch fod y gosodiad yn wir ar gyfer y gwerth cyntaf, fel arfer $n = 1$.`, R`**Base case:** show the statement is true for the first value, usually $n = 1$.`],
        [R`**Tybiaeth:** tybiwch ei fod yn wir ar gyfer $n = k$.`, R`**Assumption:** assume it is true for $n = k$.`],
        [R`**Cam anwythol:** defnyddiwch y dybiaeth i ddangos ei fod yn wir ar gyfer $n = k + 1$.`, R`**Inductive step:** use the assumption to show it is true for $n = k + 1$.`],
        [R`**Casgliad:** gwir ar gyfer $n = 1$, ac os yw'n wir ar gyfer $n = k$ mae'n wir ar gyfer $n = k + 1$, felly mae'n wir ar gyfer pob cyfanrif positif $n$.`, R`**Conclusion:** true for $n = 1$, and if true for $n = k$ then true for $n = k + 1$, so true for all positive integers $n$.`]
      ],
      q: [
        { id: "q-fmind-1", m: 1, q: [R`Mewn prawf drwy anwythiad, beth yw'r **cam anwythol**?`, R`In a proof by induction, what is the **inductive step**?`],
          o: [[R`Dangos bod gwir ar gyfer $n = k$ yn arwain at wir ar gyfer $n = k + 1$`, R`Showing that true for $n = k$ leads to true for $n = k + 1$`], [R`Gwirio'r gosodiad ar gyfer $n = 1$`, R`Checking the statement for $n = 1$`], [R`Gwirio'r gosodiad ar gyfer llawer o werthoedd`, R`Checking the statement for many values`], [R`Tybio bod y gosodiad yn anwir`, R`Assuming the statement is false`]], k: 0,
          h: [R`Mae'n cysylltu un achos â'r nesaf.`, R`It links one case to the next.`],
          s: [[R`Y cam anwythol yw dangos: os yw'n wir ar gyfer $n = k$, yna mae'n wir ar gyfer $n = k + 1$. Ynghyd â'r cam sylfaen, mae hyn yn profi'r gosodiad ar gyfer pob $n$.`], [R`The inductive step is showing: if it is true for $n = k$, then it is true for $n = k + 1$. Together with the base case, this proves the statement for all $n$.`]] },
        { id: "q-fmind-2", m: 2, q: [R`Mae $\displaystyle\sum_{r=1}^{n} r(r + 1) = \tfrac{1}{3}n(n + 1)(n + 2)$. Defnyddiwch y fformiwla i ddarganfod $\displaystyle\sum_{r=1}^{5} r(r + 1)$, a gwiriwch drwy adio'r termau.`, R`$\displaystyle\sum_{r=1}^{n} r(r + 1) = \tfrac{1}{3}n(n + 1)(n + 2)$. Use the formula to find $\displaystyle\sum_{r=1}^{5} r(r + 1)$, and check by adding the terms.`], a: [["", 70]],
          h: [R`Rhowch $n = 5$ yn y fformiwla.`, R`Put $n = 5$ into the formula.`],
          s: [[R`$\tfrac{1}{3}(5)(6)(7) = 70$`, R`Gwirio: $2 + 6 + 12 + 20 + 30 = 70$`], [R`$\tfrac{1}{3}(5)(6)(7) = 70$`, R`Check: $2 + 6 + 12 + 20 + 30 = 70$`]] },
        { id: "q-fmind-3", m: 2, q: [R`I brofi bod $f(n) = 7^n - 1$ yn rhanadwy â $6$, rydym yn cyfrifo $f(k + 1) - 7f(k)$. Beth yw ei werth?`, R`To prove that $f(n) = 7^n - 1$ is divisible by $6$, we work out $f(k + 1) - 7f(k)$. What is its value?`], a: [["", 6]],
          h: [R`$f(k + 1) = 7 \times 7^k - 1$ a $7f(k) = 7 \times 7^k - 7$.`, R`$f(k + 1) = 7 \times 7^k - 1$ and $7f(k) = 7 \times 7^k - 7$.`],
          s: [[R`$f(k + 1) - 7f(k) = (7^{k+1} - 1) - (7^{k+1} - 7) = 6$`, R`Felly $f(k + 1) = 7f(k) + 6$: os yw $6 \mid f(k)$, yna $6 \mid f(k + 1)$.`], [R`$f(k + 1) - 7f(k) = (7^{k+1} - 1) - (7^{k+1} - 7) = 6$`, R`So $f(k + 1) = 7f(k) + 6$: if $6 \mid f(k)$, then $6 \mid f(k + 1)$.`]] },
        { id: "q-fmind-4", m: 2, q: [R`Mae $\mathbf{M} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, a gellir profi drwy anwythiad bod $\mathbf{M}^n = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$. Beth yw'r elfen dde uchaf yn $\mathbf{M}^{10}$?`, R`$\mathbf{M} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, and it can be proved by induction that $\mathbf{M}^n = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$. What is the top-right entry of $\mathbf{M}^{10}$?`], a: [["", 20]],
          h: [R`Rhowch $n = 10$.`, R`Put $n = 10$.`],
          s: [[R`$2n = 2 \times 10 = 20$`, R`(Cam anwythol: $\mathbf{M}^{k+1} = \mathbf{M}^k\mathbf{M} = \begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2k + 2 \\ 0 & 1 \end{pmatrix}$.)`], [R`$2n = 2 \times 10 = 20$`, R`(Inductive step: $\mathbf{M}^{k+1} = \mathbf{M}^k\mathbf{M} = \begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2k + 2 \\ 0 & 1 \end{pmatrix}$.)`]] },
        { id: "q-fmind-5", m: 1, q: [R`Rydych chi'n profi bod $\displaystyle\sum_{r=1}^{n} r^3 = \tfrac{1}{4}n^2(n + 1)^2$. Yn y cam sylfaen, beth yw gwerth y ddwy ochr pan $n = 1$?`, R`You are proving that $\displaystyle\sum_{r=1}^{n} r^3 = \tfrac{1}{4}n^2(n + 1)^2$. In the base case, what is the value of both sides when $n = 1$?`], a: [["", 1]],
          h: [R`Ochr chwith: $1^3$. Ochr dde: $\tfrac{1}{4}(1)^2(2)^2$.`, R`Left side: $1^3$. Right side: $\tfrac{1}{4}(1)^2(2)^2$.`],
          s: [[R`Ochr chwith $= 1^3 = 1$; ochr dde $= \tfrac{1}{4} \times 1 \times 4 = 1$. Maen nhw'n hafal, felly mae'n wir ar gyfer $n = 1$.`], [R`Left side $= 1^3 = 1$; right side $= \tfrac{1}{4} \times 1 \times 4 = 1$. They are equal, so it is true for $n = 1$.`]] },
        { id: "q-fmind-6", m: 2, q: [R`Mae $f(n) = 2^{3n} - 1$ yn rhanadwy â $7$ ar gyfer pob cyfanrif positif $n$. Cyfrifwch $f(2) \div 7$.`, R`$f(n) = 2^{3n} - 1$ is divisible by $7$ for every positive integer $n$. Work out $f(2) \div 7$.`], a: [["", 9]],
          h: [R`$f(2) = 2^6 - 1$.`, R`$f(2) = 2^6 - 1$.`],
          s: [[R`$f(2) = 64 - 1 = 63 = 7 \times 9$`, R`(Cam anwythol: $f(k + 1) - 8f(k) = 2^{3k+3} - 1 - 8 \times 2^{3k} + 8 = 7$.)`], [R`$f(2) = 64 - 1 = 63 = 7 \times 9$`, R`(Inductive step: $f(k + 1) - 8f(k) = 2^{3k+3} - 1 - 8 \times 2^{3k} + 8 = 7$.)`]] }
      ]
    },
    {
      id: "fm-complex", cy: "Rhifau cymhlyg", en: "Complex numbers",
      n: [
        [R`$i^2 = -1$. Mae gan rif cymhlyg $z = x + iy$ ran real $x$ a rhan ddychmygol $y$.`, R`$i^2 = -1$. A complex number $z = x + iy$ has real part $x$ and imaginary part $y$.`],
        [R`**Cyfiau:** $z^* = x - iy$. Rhannwch drwy luosi'r top a'r gwaelod â chyfiau'r enwadur.`, R`**Conjugate:** $z^* = x - iy$. Divide by multiplying top and bottom by the conjugate of the denominator.`],
        [R`Mae gwreiddiau anreal polynomial â chyfernodau real yn dod mewn **parau cyfiau**.`, R`Non-real roots of a polynomial with real coefficients come in **conjugate pairs**.`],
        [R`I ddatrys hafaliad sy'n cynnwys $z$ a $z^*$, rhowch $z = x + iy$ a **hafalu** rhannau real a dychmygol.`, R`To solve an equation involving $z$ and $z^*$, put $z = x + iy$ and **equate** real and imaginary parts.`]
      ],
      q: [
        { id: "q-fmcx-1", m: 2, q: [R`Ysgrifennwch $(3 + 2i)(1 - 4i)$ yn y ffurf $a + bi$.`, R`Write $(3 + 2i)(1 - 4i)$ in the form $a + bi$.`], a: [["$a$", 11], ["$b$", -10]],
          h: [R`Ehangwch, a chofiwch fod $i^2 = -1$.`, R`Expand, and remember that $i^2 = -1$.`],
          s: [[R`$3 - 12i + 2i - 8i^2$`, R`$= 3 - 10i + 8 = 11 - 10i$`], [R`$3 - 12i + 2i - 8i^2$`, R`$= 3 - 10i + 8 = 11 - 10i$`]] },
        { id: "q-fmcx-2", m: 2, q: [R`Ysgrifennwch $\dfrac{5 + i}{1 - i}$ yn y ffurf $a + bi$.`, R`Write $\dfrac{5 + i}{1 - i}$ in the form $a + bi$.`], a: [["$a$", 2], ["$b$", 3]],
          h: [R`Lluoswch y top a'r gwaelod â $1 + i$.`, R`Multiply top and bottom by $1 + i$.`],
          s: [[R`$\dfrac{(5 + i)(1 + i)}{(1 - i)(1 + i)} = \dfrac{5 + 5i + i + i^2}{1 - i^2}$`, R`$= \dfrac{4 + 6i}{2} = 2 + 3i$`], [R`$\dfrac{(5 + i)(1 + i)}{(1 - i)(1 + i)} = \dfrac{5 + 5i + i + i^2}{1 - i^2}$`, R`$= \dfrac{4 + 6i}{2} = 2 + 3i$`]] },
        { id: "q-fmcx-3", m: 2, q: [R`Datryswch $z^2 - 4z + 13 = 0$. Rhowch y gwreiddyn $a + bi$ gyda $b > 0$.`, R`Solve $z^2 - 4z + 13 = 0$. Give the root $a + bi$ with $b > 0$.`], a: [["$a$", 2], ["$b$", 3]],
          h: [R`Defnyddiwch y fformiwla: $b^2 - 4ac = 16 - 52 = -36$.`, R`Use the formula: $b^2 - 4ac = 16 - 52 = -36$.`],
          s: [[R`$z = \dfrac{4 \pm \sqrt{-36}}{2} = \dfrac{4 \pm 6i}{2}$`, R`$z = 2 \pm 3i$`], [R`$z = \dfrac{4 \pm \sqrt{-36}}{2} = \dfrac{4 \pm 6i}{2}$`, R`$z = 2 \pm 3i$`]] },
        { id: "q-fmcx-4", m: 3, q: [R`Mae $z = 1$ yn wreiddyn o $z^3 - 3z^2 + 4z - 2 = 0$. Darganfyddwch y gwreiddiau eraill. Rhowch yr un $a + bi$ gyda $b > 0$.`, R`$z = 1$ is a root of $z^3 - 3z^2 + 4z - 2 = 0$. Find the other roots. Give the one $a + bi$ with $b > 0$.`], a: [["$a$", 1], ["$b$", 1]],
          h: [R`Ffactoriwch: $(z - 1)(z^2 + pz + q)$.`, R`Factorise: $(z - 1)(z^2 + pz + q)$.`],
          s: [[R`$z^3 - 3z^2 + 4z - 2 = (z - 1)(z^2 - 2z + 2)$`, R`$z = \dfrac{2 \pm \sqrt{4 - 8}}{2} = 1 \pm i$`], [R`$z^3 - 3z^2 + 4z - 2 = (z - 1)(z^2 - 2z + 2)$`, R`$z = \dfrac{2 \pm \sqrt{4 - 8}}{2} = 1 \pm i$`]] },
        { id: "q-fmcx-5", m: 3, q: [R`Datryswch $z + 2z^* = 6 - 3i$. Rhowch $z = x + iy$.`, R`Solve $z + 2z^* = 6 - 3i$. Give $z = x + iy$.`], a: [["$x$", 2], ["$y$", 3]],
          h: [R`Rhowch $z = x + iy$ a $z^* = x - iy$, yna hafalwch rannau real a dychmygol.`, R`Put $z = x + iy$ and $z^* = x - iy$, then equate real and imaginary parts.`],
          s: [[R`$x + iy + 2x - 2iy = 3x - iy$`, R`Real: $3x = 6 \Rightarrow x = 2$; dychmygol: $-y = -3 \Rightarrow y = 3$`, R`$z = 2 + 3i$`], [R`$x + iy + 2x - 2iy = 3x - iy$`, R`Real: $3x = 6 \Rightarrow x = 2$; imaginary: $-y = -3 \Rightarrow y = 3$`, R`$z = 2 + 3i$`]] },
        { id: "q-fmcx-6", m: 4, q: [R`Mae $2 + 3i$ yn wreiddyn o $z^4 - 6z^3 + 23z^2 - 34z + 26 = 0$. Mae'r ddau wreiddyn arall yn bodloni $z^2 + bz + c = 0$. Darganfyddwch $b$ ac $c$.`, R`$2 + 3i$ is a root of $z^4 - 6z^3 + 23z^2 - 34z + 26 = 0$. The other two roots satisfy $z^2 + bz + c = 0$. Find $b$ and $c$.`], a: [["$b$", -2], ["$c$", 2]],
          h: [R`Mae $2 - 3i$ hefyd yn wreiddyn, felly mae $z^2 - 4z + 13$ yn ffactor.`, R`$2 - 3i$ is also a root, so $z^2 - 4z + 13$ is a factor.`],
          s: [[R`Parau cyfiau: $(z - (2 + 3i))(z - (2 - 3i)) = z^2 - 4z + 13$`, R`Rhannu: $z^4 - 6z^3 + 23z^2 - 34z + 26 = (z^2 - 4z + 13)(z^2 - 2z + 2)$`, R`$b = -2$, $c = 2$ (gwreiddiau $1 \pm i$)`], [R`Conjugate pairs: $(z - (2 + 3i))(z - (2 - 3i)) = z^2 - 4z + 13$`, R`Divide: $z^4 - 6z^3 + 23z^2 - 34z + 26 = (z^2 - 4z + 13)(z^2 - 2z + 2)$`, R`$b = -2$, $c = 2$ (roots $1 \pm i$)`]] }
      ]
    },
    {
      id: "fm-argand", cy: "Diagramau Argand a locysau", en: "Argand diagrams and loci",
      n: [
        [R`Ar **ddiagram Argand**, mae $z = x + iy$ yn bwynt $(x, y)$.`, R`On an **Argand diagram**, $z = x + iy$ is the point $(x, y)$.`],
        [R`**Modwlws** $|z| = \sqrt{x^2 + y^2}$; **arg** $z$ yw'r ongl o'r echelin real bositif, yn yr amrediad $-\pi < \theta \le \pi$.`, R`**Modulus** $|z| = \sqrt{x^2 + y^2}$; **arg** $z$ is the angle from the positive real axis, in the range $-\pi < \theta \le \pi$.`],
        [R`$z = r(\cos\theta + i\sin\theta)$. Wrth luosi: lluosi modwli, adio argiau. Wrth rannu: rhannu modwli, tynnu argiau.`, R`$z = r(\cos\theta + i\sin\theta)$. Multiplying: multiply moduli, add arguments. Dividing: divide moduli, subtract arguments.`],
        [R`**Locysau:** $|z - a| = r$ yw cylch canol $a$; $|z - a| = |z - b|$ yw hanerydd perpendicwlar; $\arg(z - a) = \theta$ yw hanner llinell o $a$.`, R`**Loci:** $|z - a| = r$ is a circle with centre $a$; $|z - a| = |z - b|$ is a perpendicular bisector; $\arg(z - a) = \theta$ is a half-line from $a$.`]
      ],
      q: [
        { id: "q-fmarg-1", m: 2, q: [R`Darganfyddwch fodwlws ac arg $z = -1 + i$ (arg mewn radianau, $-\pi < \theta \le \pi$).`, R`Find the modulus and argument of $z = -1 + i$ (argument in radians, $-\pi < \theta \le \pi$).`], a: [["$\\lvert z\\rvert$", 1.414, 0.005], ["arg $z$", 2.356, 0.005]],
          h: [R`Mae'r pwynt yn yr ail bedrant.`, R`The point is in the second quadrant.`],
          s: [[R`$|z| = \sqrt{1 + 1} = \sqrt{2} = 1.414$`, R`Ail bedrant: $\arg z = \pi - \tan^{-1}1 = \dfrac{3\pi}{4} = 2.356$`], [R`$|z| = \sqrt{1 + 1} = \sqrt{2} = 1.414$`, R`Second quadrant: $\arg z = \pi - \tan^{-1}1 = \dfrac{3\pi}{4} = 2.356$`]] },
        { id: "q-fmarg-2", m: 2, q: [R`Ysgrifennwch $z = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$ yn y ffurf $x + iy$.`, R`Write $z = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$ in the form $x + iy$.`], a: [["$x$", 1], ["$y$", 1.732, 0.005]],
          h: [R`$\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$.`, R`$\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$.`],
          s: [[R`$x = 2 \times \tfrac{1}{2} = 1$, $y = 2 \times \tfrac{\sqrt{3}}{2} = \sqrt{3} = 1.732$`], [R`$x = 2 \times \tfrac{1}{2} = 1$, $y = 2 \times \tfrac{\sqrt{3}}{2} = \sqrt{3} = 1.732$`]] },
        { id: "q-fmarg-3", m: 2, q: [R`Mae $|z_1| = 3$, $\arg z_1 = \dfrac{\pi}{6}$, $|z_2| = 4$ ac $\arg z_2 = \dfrac{\pi}{4}$. Darganfyddwch $|z_1z_2|$ ac $\arg(z_1z_2)$.`, R`$|z_1| = 3$, $\arg z_1 = \dfrac{\pi}{6}$, $|z_2| = 4$ and $\arg z_2 = \dfrac{\pi}{4}$. Find $|z_1z_2|$ and $\arg(z_1z_2)$.`], a: [["$\\lvert z_1z_2\\rvert$", 12], ["arg", 1.309, 0.005]],
          h: [R`Lluoswch y modwli, adiwch yr argiau.`, R`Multiply the moduli, add the arguments.`],
          s: [[R`$|z_1z_2| = 3 \times 4 = 12$`, R`$\arg(z_1z_2) = \dfrac{\pi}{6} + \dfrac{\pi}{4} = \dfrac{5\pi}{12} = 1.309$`], [R`$|z_1z_2| = 3 \times 4 = 12$`, R`$\arg(z_1z_2) = \dfrac{\pi}{6} + \dfrac{\pi}{4} = \dfrac{5\pi}{12} = 1.309$`]] },
        { id: "q-fmarg-4", m: 2, q: [R`Disgrifiwch y locws $|z - 2 - i| = 3$: rhowch ganol a radiws y cylch.`, R`Describe the locus $|z - 2 - i| = 3$: give the centre and radius of the circle.`], a: [["canol $x$|centre $x$", 2], ["canol $y$|centre $y$", 1], ["radiws|radius", 3]],
          h: [R`$|z - (2 + i)| = 3$: pellter o $2 + i$.`, R`$|z - (2 + i)| = 3$: distance from $2 + i$.`],
          s: [[R`$|z - (2 + i)|$ yw'r pellter o $z$ i'r pwynt $(2, 1)$.`, R`Cylch, canol $(2, 1)$, radiws $3$.`], [R`$|z - (2 + i)|$ is the distance from $z$ to the point $(2, 1)$.`, R`A circle, centre $(2, 1)$, radius $3$.`]] },
        { id: "q-fmarg-5", m: 3, q: [R`Mae'r locws $|z - 1| = |z + i|$ yn llinell syth. Beth yw ei graddiant?`, R`The locus $|z - 1| = |z + i|$ is a straight line. What is its gradient?`], a: [["", -1]],
          h: [R`Hanerydd perpendicwlar y pwyntiau $(1, 0)$ a $(0, -1)$ yw e.`, R`It is the perpendicular bisector of the points $(1, 0)$ and $(0, -1)$.`],
          s: [[R`$(x - 1)^2 + y^2 = x^2 + (y + 1)^2$`, R`$-2x + 1 = 2y + 1 \Rightarrow y = -x$`, R`Graddiant $-1$`], [R`$(x - 1)^2 + y^2 = x^2 + (y + 1)^2$`, R`$-2x + 1 = 2y + 1 \Rightarrow y = -x$`, R`Gradient $-1$`]] },
        { id: "q-fmarg-6", m: 2, q: [R`Mae'r trawsffurfiad $w = z^2$ yn mapio $z = 2 + i$ i $w = u + iv$. Darganfyddwch $u$ a $v$.`, R`The transformation $w = z^2$ maps $z = 2 + i$ to $w = u + iv$. Find $u$ and $v$.`], a: [["$u$", 3], ["$v$", 4]],
          h: [R`$(x + iy)^2 = x^2 - y^2 + 2ixy$.`, R`$(x + iy)^2 = x^2 - y^2 + 2ixy$.`],
          s: [[R`$(2 + i)^2 = 4 + 4i + i^2 = 3 + 4i$`], [R`$(2 + i)^2 = 4 + 4i + i^2 = 3 + 4i$`]] }
      ]
    },
    {
      id: "fm-matrix", cy: "Matricsau", en: "Matrices",
      n: [
        [R`Lluosi matricsau: rhes × colofn. Mae $\mathbf{AB}$ yn bodoli os yw nifer colofnau $\mathbf{A}$ = nifer rhesi $\mathbf{B}$. Fel arfer $\mathbf{AB} \ne \mathbf{BA}$.`, R`Matrix multiplication: row × column. $\mathbf{AB}$ exists if the number of columns of $\mathbf{A}$ = the number of rows of $\mathbf{B}$. Usually $\mathbf{AB} \ne \mathbf{BA}$.`],
        [R`$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$. Os yw $\det = 0$, mae'r matrics yn **unigol** (dim gwrthdro).`, R`$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$. If $\det = 0$, the matrix is **singular** (no inverse).`],
        [R`$\mathbf{M}^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$, ac $\mathbf{MM}^{-1} = \mathbf{I}$.`, R`$\mathbf{M}^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$, and $\mathbf{MM}^{-1} = \mathbf{I}$.`],
        [R`$(\mathbf{AB})^{-1} = \mathbf{B}^{-1}\mathbf{A}^{-1}$ (trefn wedi'i gwrthdroi).`, R`$(\mathbf{AB})^{-1} = \mathbf{B}^{-1}\mathbf{A}^{-1}$ (order reversed).`]
      ],
      q: [
        { id: "q-fmmat-1", m: 2, q: [R`Mae $\mathbf{A} = \begin{pmatrix} 2 & 1 \\ 3 & -1 \end{pmatrix}$ a $\mathbf{B} = \begin{pmatrix} 1 & 4 \\ 0 & 2 \end{pmatrix}$. Darganfyddwch $\mathbf{AB} = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$.`, R`$\mathbf{A} = \begin{pmatrix} 2 & 1 \\ 3 & -1 \end{pmatrix}$ and $\mathbf{B} = \begin{pmatrix} 1 & 4 \\ 0 & 2 \end{pmatrix}$. Find $\mathbf{AB} = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$.`], a: [["$p$", 2], ["$q$", 10], ["$r$", 3], ["$s$", 10]],
          h: [R`Elfen (rhes $i$, colofn $j$) = rhes $i$ o $\mathbf{A}$ · colofn $j$ o $\mathbf{B}$.`, R`Entry (row $i$, column $j$) = row $i$ of $\mathbf{A}$ · column $j$ of $\mathbf{B}$.`],
          s: [[R`$p = 2(1) + 1(0) = 2$, $q = 2(4) + 1(2) = 10$`, R`$r = 3(1) + (-1)(0) = 3$, $s = 3(4) + (-1)(2) = 10$`], [R`$p = 2(1) + 1(0) = 2$, $q = 2(4) + 1(2) = 10$`, R`$r = 3(1) + (-1)(0) = 3$, $s = 3(4) + (-1)(2) = 10$`]] },
        { id: "q-fmmat-2", m: 1, q: [R`Darganfyddwch $\det\begin{pmatrix} 3 & 5 \\ 2 & 4 \end{pmatrix}$.`, R`Find $\det\begin{pmatrix} 3 & 5 \\ 2 & 4 \end{pmatrix}$.`], a: [["", 2]],
          h: [R`$ad - bc$.`, R`$ad - bc$.`],
          s: [[R`$3 \times 4 - 5 \times 2 = 12 - 10 = 2$`], [R`$3 \times 4 - 5 \times 2 = 12 - 10 = 2$`]] },
        { id: "q-fmmat-3", m: 2, q: [R`Darganfyddwch wrthdro $\begin{pmatrix} 3 & 5 \\ 2 & 4 \end{pmatrix}$, gan roi'r elfennau $\begin{pmatrix} p & q \\ r & s \end{pmatrix}$.`, R`Find the inverse of $\begin{pmatrix} 3 & 5 \\ 2 & 4 \end{pmatrix}$, giving the entries $\begin{pmatrix} p & q \\ r & s \end{pmatrix}$.`], a: [["$p$", 2], ["$q$", -2.5], ["$r$", -1], ["$s$", 1.5]],
          h: [R`Cyfnewid $a$ a $d$, newid arwydd $b$ ac $c$, rhannu â'r det ($2$).`, R`Swap $a$ and $d$, change the signs of $b$ and $c$, divide by the det ($2$).`],
          s: [[R`$\dfrac{1}{2}\begin{pmatrix} 4 & -5 \\ -2 & 3 \end{pmatrix} = \begin{pmatrix} 2 & -2.5 \\ -1 & 1.5 \end{pmatrix}$`], [R`$\dfrac{1}{2}\begin{pmatrix} 4 & -5 \\ -2 & 3 \end{pmatrix} = \begin{pmatrix} 2 & -2.5 \\ -1 & 1.5 \end{pmatrix}$`]] },
        { id: "q-fmmat-4", m: 2, q: [R`Ar gyfer pa werth o $k$ mae $\begin{pmatrix} k & 4 \\ 3 & 6 \end{pmatrix}$ yn unigol?`, R`For what value of $k$ is $\begin{pmatrix} k & 4 \\ 3 & 6 \end{pmatrix}$ singular?`], a: [["$k$", 2]],
          h: [R`Unigol: $\det = 0$.`, R`Singular: $\det = 0$.`],
          s: [[R`$6k - 12 = 0 \Rightarrow k = 2$`], [R`$6k - 12 = 0 \Rightarrow k = 2$`]] },
        { id: "q-fmmat-5", m: 1, q: [R`Pa un sy'n hafal i $(\mathbf{AB})^{-1}$?`, R`Which is equal to $(\mathbf{AB})^{-1}$?`],
          o: [[R`$\mathbf{B}^{-1}\mathbf{A}^{-1}$`, R`$\mathbf{B}^{-1}\mathbf{A}^{-1}$`], [R`$\mathbf{A}^{-1}\mathbf{B}^{-1}$`, R`$\mathbf{A}^{-1}\mathbf{B}^{-1}$`], [R`$\mathbf{BA}$`, R`$\mathbf{BA}$`], [R`$\dfrac{1}{\mathbf{AB}}$`, R`$\dfrac{1}{\mathbf{AB}}$`]], k: 0,
          h: [R`Gwiriwch: $(\mathbf{AB})(\mathbf{B}^{-1}\mathbf{A}^{-1}) = ?$`, R`Check: $(\mathbf{AB})(\mathbf{B}^{-1}\mathbf{A}^{-1}) = ?$`],
          s: [[R`$\mathbf{AB}\mathbf{B}^{-1}\mathbf{A}^{-1} = \mathbf{A}\mathbf{I}\mathbf{A}^{-1} = \mathbf{I}$, felly $(\mathbf{AB})^{-1} = \mathbf{B}^{-1}\mathbf{A}^{-1}$.`], [R`$\mathbf{AB}\mathbf{B}^{-1}\mathbf{A}^{-1} = \mathbf{A}\mathbf{I}\mathbf{A}^{-1} = \mathbf{I}$, so $(\mathbf{AB})^{-1} = \mathbf{B}^{-1}\mathbf{A}^{-1}$.`]] },
        { id: "q-fmmat-6", m: 3, q: [R`Defnyddiwch fatrics gwrthdro i ddatrys $2x + y = 4$, $5x + 3y = 11$.`, R`Use an inverse matrix to solve $2x + y = 4$, $5x + 3y = 11$.`], a: [["$x$", 1], ["$y$", 2]],
          h: [R`$\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$ (det $= 1$).`, R`$\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$ (det $= 1$).`],
          s: [[R`$\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}\begin{pmatrix} 4 \\ 11 \end{pmatrix} = \begin{pmatrix} 12 - 11 \\ -20 + 22 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$`], [R`$\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}\begin{pmatrix} 4 \\ 11 \end{pmatrix} = \begin{pmatrix} 12 - 11 \\ -20 + 22 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$`]] }
      ]
    },
    {
      id: "fm-transform", cy: "Trawsffurfiadau matrics", en: "Matrix transformations",
      n: [
        [R`Colofnau matrics trawsffurfiad yw delweddau $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ a $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$.`, R`The columns of a transformation matrix are the images of $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ and $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$.`],
        [R`Cylchdro $\theta$ gwrthglocwedd: $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$. Adlewyrchiad yn $y = x\tan\alpha$: $\begin{pmatrix} \cos 2\alpha & \sin 2\alpha \\ \sin 2\alpha & -\cos 2\alpha \end{pmatrix}$.`, R`Rotation $\theta$ anticlockwise: $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$. Reflection in $y = x\tan\alpha$: $\begin{pmatrix} \cos 2\alpha & \sin 2\alpha \\ \sin 2\alpha & -\cos 2\alpha \end{pmatrix}$.`],
        [R`Mae $\mathbf{AB}$ yn golygu **$\mathbf{B}$ yn gyntaf, yna $\mathbf{A}$**. Mae $|\det|$ yn ffactor graddfa arwynebedd.`, R`$\mathbf{AB}$ means **$\mathbf{B}$ first, then $\mathbf{A}$**. $|\det|$ is the area scale factor.`],
        [R`**Pwynt sefydlog:** $\mathbf{M}\mathbf{x} = \mathbf{x}$. Gellir ysgrifennu trawsfudiadau â matricsau $3 \times 3$ gan ddefnyddio $\begin{pmatrix} x \\ y \\ 1 \end{pmatrix}$.`, R`**Invariant point:** $\mathbf{M}\mathbf{x} = \mathbf{x}$. Translations can be written with $3 \times 3$ matrices using $\begin{pmatrix} x \\ y \\ 1 \end{pmatrix}$.`]
      ],
      q: [
        { id: "q-fmtr-1", m: 2, q: [R`Darganfyddwch ddelwedd y pwynt $(3, 2)$ o dan gylchdro o $90°$ yn wrthglocwedd o amgylch y tarddbwynt.`, R`Find the image of the point $(3, 2)$ under a rotation of $90°$ anticlockwise about the origin.`], a: [["$x$", -2], ["$y$", 3]],
          h: [R`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.`, R`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.`],
          s: [[R`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 3 \\ 2 \end{pmatrix} = \begin{pmatrix} -2 \\ 3 \end{pmatrix}$`], [R`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 3 \\ 2 \end{pmatrix} = \begin{pmatrix} -2 \\ 3 \end{pmatrix}$`]] },
        { id: "q-fmtr-2", m: 1, q: [R`Pa fatrics sy'n cynrychioli adlewyrchiad yn y llinell $y = x$?`, R`Which matrix represents a reflection in the line $y = x$?`],
          o: [[R`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, R`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`], [R`$\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$`, R`$\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$`], [R`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$`, R`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$`], [R`$\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$`, R`$\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$`]], k: 0,
          h: [R`Mae'n cyfnewid $x$ ac $y$.`, R`It swaps $x$ and $y$.`],
          s: [[R`$(1, 0) \mapsto (0, 1)$ a $(0, 1) \mapsto (1, 0)$, felly'r colofnau yw $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$ a $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$.`], [R`$(1, 0) \mapsto (0, 1)$ and $(0, 1) \mapsto (1, 0)$, so the columns are $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$ and $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$.`]] },
        { id: "q-fmtr-3", m: 2, q: [R`Mae triongl ag arwynebedd $4$ uned$^2$ yn cael ei drawsffurfio gan $\begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$. Beth yw arwynebedd y ddelwedd?`, R`A triangle of area $4$ units$^2$ is transformed by $\begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$. What is the area of the image?`], a: [["", 40]],
          h: [R`Ffactor graddfa arwynebedd $= |\det|$.`, R`Area scale factor $= |\det|$.`],
          s: [[R`$\det = 12 - 2 = 10$`, R`Arwynebedd $= 10 \times 4 = 40$`], [R`$\det = 12 - 2 = 10$`, R`Area $= 10 \times 4 = 40$`]] },
        { id: "q-fmtr-4", m: 3, q: [R`Mae cylchdro o $90°$ yn wrthglocwedd yn cael ei ddilyn gan adlewyrchiad yn yr echelin $x$. Darganfyddwch y matrics sengl $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$.`, R`A rotation of $90°$ anticlockwise is followed by a reflection in the $x$-axis. Find the single matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$.`], a: [["$a$", 0], ["$b$", -1], ["$c$", -1], ["$d$", 0]],
          h: [R`Y trawsffurfiad cyntaf sydd ar y **dde**: $\mathbf{M} = \mathbf{X}\mathbf{R}$.`, R`The first transformation goes on the **right**: $\mathbf{M} = \mathbf{X}\mathbf{R}$.`],
          s: [[R`$\mathbf{X}\mathbf{R} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$`, R`(Adlewyrchiad yn $y = -x$.)`], [R`$\mathbf{X}\mathbf{R} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$`, R`(A reflection in $y = -x$.)`]] },
        { id: "q-fmtr-5", m: 3, q: [R`Mae pob pwynt ar linell syth drwy'r tarddbwynt yn sefydlog o dan $\begin{pmatrix} 3 & -2 \\ 1 & 0 \end{pmatrix}$. Beth yw graddiant y llinell?`, R`Every point on a straight line through the origin is invariant under $\begin{pmatrix} 3 & -2 \\ 1 & 0 \end{pmatrix}$. What is the gradient of the line?`], a: [["", 1]],
          h: [R`Datryswch $3x - 2y = x$ ac $x = y$.`, R`Solve $3x - 2y = x$ and $x = y$.`],
          s: [[R`$\begin{pmatrix} 3x - 2y \\ x \end{pmatrix} = \begin{pmatrix} x \\ y \end{pmatrix}$`, R`$2x - 2y = 0$ ac $x = y$: y llinell $y = x$`, R`Graddiant $1$`], [R`$\begin{pmatrix} 3x - 2y \\ x \end{pmatrix} = \begin{pmatrix} x \\ y \end{pmatrix}$`, R`$2x - 2y = 0$ and $x = y$: the line $y = x$`, R`Gradient $1$`]] },
        { id: "q-fmtr-6", m: 2, q: [R`Darganfyddwch ddelwedd y pwynt $(1, 2, 3)$ o dan gylchdro o $90°$ o amgylch yr echelin $z$, gyda'r matrics $\begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$.`, R`Find the image of the point $(1, 2, 3)$ under a rotation of $90°$ about the $z$-axis, with matrix $\begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$.`], a: [["$x$", -2], ["$y$", 1], ["$z$", 3]],
          h: [R`Lluoswch y matrics â'r fector colofn.`, R`Multiply the matrix by the column vector.`],
          s: [[R`$\begin{pmatrix} 0 - 2 + 0 \\ 1 + 0 + 0 \\ 0 + 0 + 3 \end{pmatrix} = \begin{pmatrix} -2 \\ 1 \\ 3 \end{pmatrix}$`, R`Mae $z$ yn aros yr un fath: cylchdro o amgylch yr echelin $z$.`], [R`$\begin{pmatrix} 0 - 2 + 0 \\ 1 + 0 + 0 \\ 0 + 0 + 3 \end{pmatrix} = \begin{pmatrix} -2 \\ 1 \\ 3 \end{pmatrix}$`, R`$z$ stays the same: a rotation about the $z$-axis.`]] }
      ]
    },
    {
      id: "fm-roots", cy: "Gwreiddiau polynomialau", en: "Roots of polynomials",
      n: [
        [R`$ax^2 + bx + c = 0$: $\alpha + \beta = -\dfrac{b}{a}$, $\alpha\beta = \dfrac{c}{a}$.`, R`$ax^2 + bx + c = 0$: $\alpha + \beta = -\dfrac{b}{a}$, $\alpha\beta = \dfrac{c}{a}$.`],
        [R`$ax^3 + bx^2 + cx + d = 0$: $\sum\alpha = -\dfrac{b}{a}$, $\sum\alpha\beta = \dfrac{c}{a}$, $\alpha\beta\gamma = -\dfrac{d}{a}$.`, R`$ax^3 + bx^2 + cx + d = 0$: $\sum\alpha = -\dfrac{b}{a}$, $\sum\alpha\beta = \dfrac{c}{a}$, $\alpha\beta\gamma = -\dfrac{d}{a}$.`],
        [R`$\sum\alpha^2 = \left(\sum\alpha\right)^2 - 2\sum\alpha\beta$ a $\sum\dfrac{1}{\alpha} = \dfrac{\sum\alpha\beta}{\alpha\beta\gamma}$.`, R`$\sum\alpha^2 = \left(\sum\alpha\right)^2 - 2\sum\alpha\beta$ and $\sum\dfrac{1}{\alpha} = \dfrac{\sum\alpha\beta}{\alpha\beta\gamma}$.`],
        [R`**Gwreiddiau newydd:** ar gyfer gwreiddiau $k\alpha$, amnewidiwch $x = \dfrac{w}{k}$; ar gyfer $\alpha + h$, amnewidiwch $x = w - h$.`, R`**New roots:** for roots $k\alpha$, substitute $x = \dfrac{w}{k}$; for $\alpha + h$, substitute $x = w - h$.`]
      ],
      q: [
        { id: "q-fmrt-1", m: 2, q: [R`Mae gan $2x^3 - 5x^2 + 3x - 7 = 0$ wreiddiau $\alpha$, $\beta$, $\gamma$. Darganfyddwch $\alpha + \beta + \gamma$ ac $\alpha\beta\gamma$.`, R`$2x^3 - 5x^2 + 3x - 7 = 0$ has roots $\alpha$, $\beta$, $\gamma$. Find $\alpha + \beta + \gamma$ and $\alpha\beta\gamma$.`], a: [["$\\sum\\alpha$", 2.5], ["$\\alpha\\beta\\gamma$", 3.5]],
          h: [R`$\sum\alpha = -\dfrac{b}{a}$, $\alpha\beta\gamma = -\dfrac{d}{a}$.`, R`$\sum\alpha = -\dfrac{b}{a}$, $\alpha\beta\gamma = -\dfrac{d}{a}$.`],
          s: [[R`$\sum\alpha = -\dfrac{-5}{2} = 2.5$`, R`$\alpha\beta\gamma = -\dfrac{-7}{2} = 3.5$`], [R`$\sum\alpha = -\dfrac{-5}{2} = 2.5$`, R`$\alpha\beta\gamma = -\dfrac{-7}{2} = 3.5$`]] },
        { id: "q-fmrt-2", m: 2, q: [R`Mae gan $x^3 - 4x^2 + x + 6 = 0$ wreiddiau $\alpha$, $\beta$, $\gamma$. Darganfyddwch $\alpha^2 + \beta^2 + \gamma^2$.`, R`$x^3 - 4x^2 + x + 6 = 0$ has roots $\alpha$, $\beta$, $\gamma$. Find $\alpha^2 + \beta^2 + \gamma^2$.`], a: [["", 14]],
          h: [R`$\sum\alpha^2 = (\sum\alpha)^2 - 2\sum\alpha\beta$.`, R`$\sum\alpha^2 = (\sum\alpha)^2 - 2\sum\alpha\beta$.`],
          s: [[R`$\sum\alpha = 4$, $\sum\alpha\beta = 1$`, R`$\sum\alpha^2 = 16 - 2 = 14$`], [R`$\sum\alpha = 4$, $\sum\alpha\beta = 1$`, R`$\sum\alpha^2 = 16 - 2 = 14$`]] },
        { id: "q-fmrt-3", m: 2, q: [R`Ar gyfer yr un hafaliad, $x^3 - 4x^2 + x + 6 = 0$, darganfyddwch $\dfrac{1}{\alpha} + \dfrac{1}{\beta} + \dfrac{1}{\gamma}$.`, R`For the same equation, $x^3 - 4x^2 + x + 6 = 0$, find $\dfrac{1}{\alpha} + \dfrac{1}{\beta} + \dfrac{1}{\gamma}$.`], a: [["", -1 / 6, 0.002]],
          h: [R`$\sum\dfrac{1}{\alpha} = \dfrac{\sum\alpha\beta}{\alpha\beta\gamma}$.`, R`$\sum\dfrac{1}{\alpha} = \dfrac{\sum\alpha\beta}{\alpha\beta\gamma}$.`],
          s: [[R`$\alpha\beta\gamma = -6$, $\sum\alpha\beta = 1$`, R`$\sum\dfrac{1}{\alpha} = \dfrac{1}{-6} = -\dfrac{1}{6}$`], [R`$\alpha\beta\gamma = -6$, $\sum\alpha\beta = 1$`, R`$\sum\dfrac{1}{\alpha} = \dfrac{1}{-6} = -\dfrac{1}{6}$`]] },
        { id: "q-fmrt-4", m: 3, q: [R`Mae gan $x^2 - 3x + 5 = 0$ wreiddiau $\alpha$, $\beta$. Mae gan yr hafaliad $x^2 + bx + c = 0$ wreiddiau $2\alpha$, $2\beta$. Darganfyddwch $b$ ac $c$.`, R`$x^2 - 3x + 5 = 0$ has roots $\alpha$, $\beta$. The equation $x^2 + bx + c = 0$ has roots $2\alpha$, $2\beta$. Find $b$ and $c$.`], a: [["$b$", -6], ["$c$", 20]],
          h: [R`Swm newydd $= 2(\alpha + \beta)$, lluoswm newydd $= 4\alpha\beta$.`, R`New sum $= 2(\alpha + \beta)$, new product $= 4\alpha\beta$.`],
          s: [[R`$\alpha + \beta = 3$, $\alpha\beta = 5$`, R`Swm $= 6$, lluoswm $= 20$, felly $x^2 - 6x + 20 = 0$`], [R`$\alpha + \beta = 3$, $\alpha\beta = 5$`, R`Sum $= 6$, product $= 20$, so $x^2 - 6x + 20 = 0$`]] },
        { id: "q-fmrt-5", m: 2, q: [R`Mae gwreiddiau $x^3 - 6x^2 + 11x - 6 = 0$ mewn dilyniant rhifyddol. Beth yw'r gwreiddyn canol?`, R`The roots of $x^3 - 6x^2 + 11x - 6 = 0$ are in arithmetic progression. What is the middle root?`], a: [["", 2]],
          h: [R`Ysgrifennwch y gwreiddiau fel $a - d$, $a$, $a + d$.`, R`Write the roots as $a - d$, $a$, $a + d$.`],
          s: [[R`$(a - d) + a + (a + d) = 3a = 6 \Rightarrow a = 2$`, R`(Gwiriad: $x = 2$: $8 - 24 + 22 - 6 = 0$. Y gwreiddiau yw $1, 2, 3$.)`], [R`$(a - d) + a + (a + d) = 3a = 6 \Rightarrow a = 2$`, R`(Check: $x = 2$: $8 - 24 + 22 - 6 = 0$. The roots are $1, 2, 3$.)`]] },
        { id: "q-fmrt-6", m: 2, q: [R`Mae gan $x^4 + 2x^3 - 3x^2 + x - 5 = 0$ wreiddiau $\alpha$, $\beta$, $\gamma$, $\delta$. Darganfyddwch $\sum\alpha^2$.`, R`$x^4 + 2x^3 - 3x^2 + x - 5 = 0$ has roots $\alpha$, $\beta$, $\gamma$, $\delta$. Find $\sum\alpha^2$.`], a: [["", 10]],
          h: [R`$\sum\alpha = -2$, $\sum\alpha\beta = -3$.`, R`$\sum\alpha = -2$, $\sum\alpha\beta = -3$.`],
          s: [[R`$\sum\alpha^2 = (\sum\alpha)^2 - 2\sum\alpha\beta = 4 - 2(-3) = 10$`], [R`$\sum\alpha^2 = (\sum\alpha)^2 - 2\sum\alpha\beta = 4 - 2(-3) = 10$`]] }
      ]
    },
    {
      id: "fm-series", cy: "Cyfresi a dull gwahaniaethau", en: "Series and the method of differences",
      n: [
        [R`$\displaystyle\sum_{r=1}^{n} r = \tfrac{1}{2}n(n + 1)$, $\displaystyle\sum_{r=1}^{n} r^2 = \tfrac{1}{6}n(n + 1)(2n + 1)$, $\displaystyle\sum_{r=1}^{n} r^3 = \tfrac{1}{4}n^2(n + 1)^2$.`, R`$\displaystyle\sum_{r=1}^{n} r = \tfrac{1}{2}n(n + 1)$, $\displaystyle\sum_{r=1}^{n} r^2 = \tfrac{1}{6}n(n + 1)(2n + 1)$, $\displaystyle\sum_{r=1}^{n} r^3 = \tfrac{1}{4}n^2(n + 1)^2$.`],
        [R`Holltwch: $\sum(ar^2 + br) = a\sum r^2 + b\sum r$, a $\sum_{r=1}^{n} 1 = n$.`, R`Split up: $\sum(ar^2 + br) = a\sum r^2 + b\sum r$, and $\sum_{r=1}^{n} 1 = n$.`],
        [R`$\displaystyle\sum_{r=k}^{n} = \sum_{r=1}^{n} - \sum_{r=1}^{k-1}$.`, R`$\displaystyle\sum_{r=k}^{n} = \sum_{r=1}^{n} - \sum_{r=1}^{k-1}$.`],
        [R`**Dull gwahaniaethau:** ysgrifennwch $u_r = f(r) - f(r + 1)$ (gan ddefnyddio ffracsiynau rhannol yn aml); mae'r termau canol yn canslo.`, R`**Method of differences:** write $u_r = f(r) - f(r + 1)$ (often using partial fractions); the middle terms cancel.`]
      ],
      q: [
        { id: "q-fmser-1", m: 1, q: [R`Cyfrifwch $\displaystyle\sum_{r=1}^{20} r^2$.`, R`Work out $\displaystyle\sum_{r=1}^{20} r^2$.`], a: [["", 2870]],
          h: [R`$\tfrac{1}{6}n(n + 1)(2n + 1)$ gyda $n = 20$.`, R`$\tfrac{1}{6}n(n + 1)(2n + 1)$ with $n = 20$.`],
          s: [[R`$\tfrac{1}{6}(20)(21)(41) = 2870$`], [R`$\tfrac{1}{6}(20)(21)(41) = 2870$`]] },
        { id: "q-fmser-2", m: 1, q: [R`Cyfrifwch $\displaystyle\sum_{r=1}^{10} r^3$.`, R`Work out $\displaystyle\sum_{r=1}^{10} r^3$.`], a: [["", 3025]],
          h: [R`$\sum r^3 = \left(\sum r\right)^2$.`, R`$\sum r^3 = \left(\sum r\right)^2$.`],
          s: [[R`$\tfrac{1}{4}(10)^2(11)^2 = 55^2 = 3025$`], [R`$\tfrac{1}{4}(10)^2(11)^2 = 55^2 = 3025$`]] },
        { id: "q-fmser-3", m: 3, q: [R`Dangoswch fod $\displaystyle\sum_{r=1}^{n} (6r^2 + 2r) = 2n(n + 1)^2$, a darganfyddwch y swm pan $n = 5$.`, R`Show that $\displaystyle\sum_{r=1}^{n} (6r^2 + 2r) = 2n(n + 1)^2$, and find the sum when $n = 5$.`], a: [["", 360]],
          h: [R`$6\sum r^2 + 2\sum r$.`, R`$6\sum r^2 + 2\sum r$.`],
          s: [[R`$6 \times \tfrac{1}{6}n(n + 1)(2n + 1) + 2 \times \tfrac{1}{2}n(n + 1) = n(n + 1)(2n + 1 + 1)$`, R`$= 2n(n + 1)^2$`, R`$n = 5$: $2(5)(36) = 360$`], [R`$6 \times \tfrac{1}{6}n(n + 1)(2n + 1) + 2 \times \tfrac{1}{2}n(n + 1) = n(n + 1)(2n + 1 + 1)$`, R`$= 2n(n + 1)^2$`, R`$n = 5$: $2(5)(36) = 360$`]] },
        { id: "q-fmser-4", m: 2, q: [R`Cyfrifwch $\displaystyle\sum_{r=11}^{20} r$.`, R`Work out $\displaystyle\sum_{r=11}^{20} r$.`], a: [["", 155]],
          h: [R`$\sum_{1}^{20} - \sum_{1}^{10}$.`, R`$\sum_{1}^{20} - \sum_{1}^{10}$.`],
          s: [[R`$\tfrac{1}{2}(20)(21) - \tfrac{1}{2}(10)(11) = 210 - 55 = 155$`], [R`$\tfrac{1}{2}(20)(21) - \tfrac{1}{2}(10)(11) = 210 - 55 = 155$`]] },
        { id: "q-fmser-5", m: 3, q: [R`Defnyddiwch $\dfrac{1}{r(r + 1)} = \dfrac{1}{r} - \dfrac{1}{r + 1}$ i ddarganfod $\displaystyle\sum_{r=1}^{9} \dfrac{1}{r(r + 1)}$.`, R`Use $\dfrac{1}{r(r + 1)} = \dfrac{1}{r} - \dfrac{1}{r + 1}$ to find $\displaystyle\sum_{r=1}^{9} \dfrac{1}{r(r + 1)}$.`], a: [["", 0.9]],
          h: [R`Ysgrifennwch y termau cyntaf ac olaf: mae'r canol yn canslo.`, R`Write the first and last terms: the middle cancels.`],
          s: [[R`$\left(1 - \tfrac{1}{2}\right) + \left(\tfrac{1}{2} - \tfrac{1}{3}\right) + \cdots + \left(\tfrac{1}{9} - \tfrac{1}{10}\right)$`, R`$= 1 - \tfrac{1}{10} = 0.9$`], [R`$\left(1 - \tfrac{1}{2}\right) + \left(\tfrac{1}{2} - \tfrac{1}{3}\right) + \cdots + \left(\tfrac{1}{9} - \tfrac{1}{10}\right)$`, R`$= 1 - \tfrac{1}{10} = 0.9$`]] },
        { id: "q-fmser-6", m: 4, q: [R`Mae $\dfrac{2}{(r + 1)(r + 3)} = \dfrac{1}{r + 1} - \dfrac{1}{r + 3}$. Darganfyddwch $\displaystyle\sum_{r=1}^{10} \dfrac{2}{(r + 1)(r + 3)}$ i 4 ll.d.`, R`$\dfrac{2}{(r + 1)(r + 3)} = \dfrac{1}{r + 1} - \dfrac{1}{r + 3}$. Find $\displaystyle\sum_{r=1}^{10} \dfrac{2}{(r + 1)(r + 3)}$ to 4 d.p.`], a: [["", 0.6731, 0.0002]],
          h: [R`Mae'r termau'n canslo bob yn ail: mae dau derm yn aros ar y dechrau a dau ar y diwedd.`, R`Terms cancel two apart: two terms remain at the start and two at the end.`],
          s: [[R`$\left(\tfrac{1}{2} - \tfrac{1}{4}\right) + \left(\tfrac{1}{3} - \tfrac{1}{5}\right) + \left(\tfrac{1}{4} - \tfrac{1}{6}\right) + \cdots + \left(\tfrac{1}{11} - \tfrac{1}{13}\right)$`, R`$= \tfrac{1}{2} + \tfrac{1}{3} - \tfrac{1}{12} - \tfrac{1}{13} = \tfrac{105}{156} = 0.6731$`], [R`$\left(\tfrac{1}{2} - \tfrac{1}{4}\right) + \left(\tfrac{1}{3} - \tfrac{1}{5}\right) + \left(\tfrac{1}{4} - \tfrac{1}{6}\right) + \cdots + \left(\tfrac{1}{11} - \tfrac{1}{13}\right)$`, R`$= \tfrac{1}{2} + \tfrac{1}{3} - \tfrac{1}{12} - \tfrac{1}{13} = \tfrac{105}{156} = 0.6731$`]] }
      ]
    },
    {
      id: "fm-lines", cy: "Llinellau a phlanau", en: "Lines and planes",
      n: [
        [R`**Llinell:** $\mathbf{r} = \mathbf{a} + \lambda\mathbf{d}$. Cartesaidd: $\dfrac{x - a_1}{d_1} = \dfrac{y - a_2}{d_2} = \dfrac{z - a_3}{d_3}$.`, R`**Line:** $\mathbf{r} = \mathbf{a} + \lambda\mathbf{d}$. Cartesian: $\dfrac{x - a_1}{d_1} = \dfrac{y - a_2}{d_2} = \dfrac{z - a_3}{d_3}$.`],
        [R`**Plân:** $\mathbf{r} \cdot \mathbf{n} = k$, lle $\mathbf{n}$ yw'r normal. Cartesaidd: $n_1x + n_2y + n_3z = k$, gyda $k = \mathbf{a} \cdot \mathbf{n}$ ar gyfer pwynt $\mathbf{a}$ ar y plân.`, R`**Plane:** $\mathbf{r} \cdot \mathbf{n} = k$, where $\mathbf{n}$ is the normal. Cartesian: $n_1x + n_2y + n_3z = k$, with $k = \mathbf{a} \cdot \mathbf{n}$ for a point $\mathbf{a}$ on the plane.`],
        [R`Ffurf paramedrig plân: $\mathbf{r} = \mathbf{a} + \lambda\mathbf{b} + \mu\mathbf{c}$.`, R`Parametric form of a plane: $\mathbf{r} = \mathbf{a} + \lambda\mathbf{b} + \mu\mathbf{c}$.`],
        [R`**Croestoriad llinell a phlân:** amnewidiwch bwynt cyffredinol y llinell i hafaliad y plân a datryswch ar gyfer $\lambda$.`, R`**Line meets plane:** substitute the general point of the line into the plane equation and solve for $\lambda$.`]
      ],
      q: [
        { id: "q-fmln-1", m: 1, q: [R`Mae llinell $\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix} + \lambda\begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}$. Darganfyddwch y pwynt lle $\lambda = 2$.`, R`A line is $\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix} + \lambda\begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}$. Find the point where $\lambda = 2$.`], a: [["$x$", 5], ["$y$", 0], ["$z$", 5]],
          h: [R`Adiwch $2 \times$ y fector cyfeiriad.`, R`Add $2 \times$ the direction vector.`],
          s: [[R`$\begin{pmatrix} 1 + 4 \\ 2 - 2 \\ -1 + 6 \end{pmatrix} = \begin{pmatrix} 5 \\ 0 \\ 5 \end{pmatrix}$`], [R`$\begin{pmatrix} 1 + 4 \\ 2 - 2 \\ -1 + 6 \end{pmatrix} = \begin{pmatrix} 5 \\ 0 \\ 5 \end{pmatrix}$`]] },
        { id: "q-fmln-2", m: 1, q: [R`Beth yw hafaliad Cartesaidd y llinell honno?`, R`What is the Cartesian equation of that line?`],
          o: [[R`$\dfrac{x - 1}{2} = \dfrac{y - 2}{-1} = \dfrac{z + 1}{3}$`, R`$\dfrac{x - 1}{2} = \dfrac{y - 2}{-1} = \dfrac{z + 1}{3}$`], [R`$\dfrac{x - 2}{1} = \dfrac{y + 1}{2} = \dfrac{z - 3}{-1}$`, R`$\dfrac{x - 2}{1} = \dfrac{y + 1}{2} = \dfrac{z - 3}{-1}$`], [R`$\dfrac{x + 1}{2} = \dfrac{y + 2}{-1} = \dfrac{z - 1}{3}$`, R`$\dfrac{x + 1}{2} = \dfrac{y + 2}{-1} = \dfrac{z - 1}{3}$`], [R`$2x - y + 3z = 0$`, R`$2x - y + 3z = 0$`]], k: 0,
          h: [R`Rhifiaduron: $x - a_1$; enwaduron: y fector cyfeiriad.`, R`Numerators: $x - a_1$; denominators: the direction vector.`],
          s: [[R`$\lambda = \dfrac{x - 1}{2} = \dfrac{y - 2}{-1} = \dfrac{z + 1}{3}$`], [R`$\lambda = \dfrac{x - 1}{2} = \dfrac{y - 2}{-1} = \dfrac{z + 1}{3}$`]] },
        { id: "q-fmln-3", m: 2, q: [R`Mae'r pwynt $(1, -1, k)$ ar y plân $\mathbf{r} \cdot \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix} = 7$. Darganfyddwch $k$.`, R`The point $(1, -1, k)$ lies on the plane $\mathbf{r} \cdot \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix} = 7$. Find $k$.`], a: [["$k$", 4 / 3, 0.002]],
          h: [R`$2x - y + 3z = 7$.`, R`$2x - y + 3z = 7$.`],
          s: [[R`$2(1) - (-1) + 3k = 7$`, R`$3 + 3k = 7 \Rightarrow k = \tfrac{4}{3}$`], [R`$2(1) - (-1) + 3k = 7$`, R`$3 + 3k = 7 \Rightarrow k = \tfrac{4}{3}$`]] },
        { id: "q-fmln-4", m: 2, q: [R`Darganfyddwch hafaliad y plân drwy $(1, 0, 2)$ gyda normal $\begin{pmatrix} 3 \\ 1 \\ -2 \end{pmatrix}$, yn y ffurf $3x + y - 2z = d$. Beth yw $d$?`, R`Find the equation of the plane through $(1, 0, 2)$ with normal $\begin{pmatrix} 3 \\ 1 \\ -2 \end{pmatrix}$, in the form $3x + y - 2z = d$. What is $d$?`], a: [["$d$", -1]],
          h: [R`$d = \mathbf{a} \cdot \mathbf{n}$.`, R`$d = \mathbf{a} \cdot \mathbf{n}$.`],
          s: [[R`$d = 3(1) + 1(0) - 2(2) = -1$`], [R`$d = 3(1) + 1(0) - 2(2) = -1$`]] },
        { id: "q-fmln-5", m: 3, q: [R`Darganfyddwch ble mae'r llinell $\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} + \lambda\begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$ yn croesi'r plân $x + y + z = 9$.`, R`Find where the line $\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} + \lambda\begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$ meets the plane $x + y + z = 9$.`], a: [["$x$", 4], ["$y$", -1], ["$z$", 6]],
          h: [R`Amnewidiwch $(1 + \lambda, 2 - \lambda, 2\lambda)$.`, R`Substitute $(1 + \lambda, 2 - \lambda, 2\lambda)$.`],
          s: [[R`$(1 + \lambda) + (2 - \lambda) + 2\lambda = 9 \Rightarrow 3 + 2\lambda = 9 \Rightarrow \lambda = 3$`, R`Pwynt: $(4, -1, 6)$`], [R`$(1 + \lambda) + (2 - \lambda) + 2\lambda = 9 \Rightarrow 3 + 2\lambda = 9 \Rightarrow \lambda = 3$`, R`Point: $(4, -1, 6)$`]] },
        { id: "q-fmln-6", m: 3, q: [R`Dangoswch fod y llinellau $\mathbf{r} = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} + \lambda\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$ ac $\mathbf{r} = \begin{pmatrix} 2 \\ 3 \\ 1 \end{pmatrix} + \mu\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$ yn croestorri, a darganfyddwch y pwynt.`, R`Show that the lines $\mathbf{r} = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} + \lambda\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$ and $\mathbf{r} = \begin{pmatrix} 2 \\ 3 \\ 1 \end{pmatrix} + \mu\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$ intersect, and find the point.`], a: [["$x$", 2], ["$y$", 1], ["$z$", 1]],
          h: [R`Hafalwch y cydrannau $x$, $y$ a $z$.`, R`Equate the $x$, $y$ and $z$ components.`],
          s: [[R`$x$: $1 + \lambda = 2 \Rightarrow \lambda = 1$`, R`$y$: $\lambda = 3 + \mu \Rightarrow \mu = -2$`, R`$z$: $1 = 1$ ✓, felly maen nhw'n croestorri yn $(2, 1, 1)$`], [R`$x$: $1 + \lambda = 2 \Rightarrow \lambda = 1$`, R`$y$: $\lambda = 3 + \mu \Rightarrow \mu = -2$`, R`$z$: $1 = 1$ ✓, so they intersect at $(2, 1, 1)$`]] }
      ]
    },
    {
      id: "fm-vecangle", cy: "Onglau a phellteroedd", en: "Angles and distances",
      n: [
        [R`$\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta = a_1b_1 + a_2b_2 + a_3b_3$. Perpendicwlar $\iff \mathbf{a} \cdot \mathbf{b} = 0$.`, R`$\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta = a_1b_1 + a_2b_2 + a_3b_3$. Perpendicular $\iff \mathbf{a} \cdot \mathbf{b} = 0$.`],
        [R`**Ongl rhwng llinell a phlân:** $\sin\theta = \dfrac{|\mathbf{d} \cdot \mathbf{n}|}{|\mathbf{d}||\mathbf{n}|}$. **Rhwng dau blân:** yr ongl rhwng y normalau.`, R`**Angle between a line and a plane:** $\sin\theta = \dfrac{|\mathbf{d} \cdot \mathbf{n}|}{|\mathbf{d}||\mathbf{n}|}$. **Between two planes:** the angle between the normals.`],
        [R`**Pwynt i blân:** $\dfrac{|n_1x_1 + n_2y_1 + n_3z_1 - d|}{\sqrt{n_1^2 + n_2^2 + n_3^2}}$.`, R`**Point to plane:** $\dfrac{|n_1x_1 + n_2y_1 + n_3z_1 - d|}{\sqrt{n_1^2 + n_2^2 + n_3^2}}$.`],
        [R`**Pwynt i linell / rhwng dwy linell:** darganfyddwch y fector rhwng pwyntiau cyffredinol sydd **berpendicwlar** i'r cyfeiriad(au) (lluoswm sgalar $= 0$), yna ei hyd.`, R`**Point to line / between two lines:** find the vector between general points that is **perpendicular** to the direction(s) (scalar product $= 0$), then its length.`]
      ],
      q: [
        { id: "q-fmang-1", m: 2, q: [R`Darganfyddwch yr ongl lem rhwng llinellau â chyfeiriadau $\begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$ a $\begin{pmatrix} 2 \\ -1 \\ 2 \end{pmatrix}$, mewn graddau.`, R`Find the acute angle between lines with directions $\begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$ and $\begin{pmatrix} 2 \\ -1 \\ 2 \end{pmatrix}$, in degrees.`], a: [["", 63.61, 0.06]],
          h: [R`$\cos\theta = \dfrac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}||\mathbf{b}|}$.`, R`$\cos\theta = \dfrac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}||\mathbf{b}|}$.`],
          s: [[R`$\mathbf{a} \cdot \mathbf{b} = 2 - 2 + 4 = 4$, $|\mathbf{a}| = |\mathbf{b}| = 3$`, R`$\cos\theta = \dfrac{4}{9} \Rightarrow \theta = 63.6°$`], [R`$\mathbf{a} \cdot \mathbf{b} = 2 - 2 + 4 = 4$, $|\mathbf{a}| = |\mathbf{b}| = 3$`, R`$\cos\theta = \dfrac{4}{9} \Rightarrow \theta = 63.6°$`]] },
        { id: "q-fmang-2", m: 2, q: [R`Darganfyddwch yr ongl lem rhwng y planau $x + y + z = 1$ a $2x - y + z = 3$, mewn graddau.`, R`Find the acute angle between the planes $x + y + z = 1$ and $2x - y + z = 3$, in degrees.`], a: [["", 61.87, 0.06]],
          h: [R`Defnyddiwch y normalau $\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ a $\begin{pmatrix} 2 \\ -1 \\ 1 \end{pmatrix}$.`, R`Use the normals $\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ and $\begin{pmatrix} 2 \\ -1 \\ 1 \end{pmatrix}$.`],
          s: [[R`$\mathbf{n}_1 \cdot \mathbf{n}_2 = 2 - 1 + 1 = 2$`, R`$\cos\theta = \dfrac{2}{\sqrt{3}\sqrt{6}} = 0.4714 \Rightarrow \theta = 61.9°$`], [R`$\mathbf{n}_1 \cdot \mathbf{n}_2 = 2 - 1 + 1 = 2$`, R`$\cos\theta = \dfrac{2}{\sqrt{3}\sqrt{6}} = 0.4714 \Rightarrow \theta = 61.9°$`]] },
        { id: "q-fmang-3", m: 2, q: [R`Darganfyddwch yr ongl rhwng llinell â chyfeiriad $\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ a'r plân $z = 0$, mewn graddau.`, R`Find the angle between a line with direction $\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ and the plane $z = 0$, in degrees.`], a: [["", 45]],
          h: [R`$\sin\theta = \dfrac{|\mathbf{d} \cdot \mathbf{n}|}{|\mathbf{d}||\mathbf{n}|}$ gyda $\mathbf{n} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$.`, R`$\sin\theta = \dfrac{|\mathbf{d} \cdot \mathbf{n}|}{|\mathbf{d}||\mathbf{n}|}$ with $\mathbf{n} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$.`],
          s: [[R`$\sin\theta = \dfrac{1}{\sqrt{2} \times 1} \Rightarrow \theta = 45°$`], [R`$\sin\theta = \dfrac{1}{\sqrt{2} \times 1} \Rightarrow \theta = 45°$`]] },
        { id: "q-fmang-4", m: 2, q: [R`Darganfyddwch y pellter perpendicwlar o'r pwynt $(3, 1, 2)$ i'r plân $2x - y + 2z = 3$.`, R`Find the perpendicular distance from the point $(3, 1, 2)$ to the plane $2x - y + 2z = 3$.`], a: [["", 2]],
          h: [R`$\dfrac{|2(3) - 1 + 2(2) - 3|}{\sqrt{4 + 1 + 4}}$.`, R`$\dfrac{|2(3) - 1 + 2(2) - 3|}{\sqrt{4 + 1 + 4}}$.`],
          s: [[R`$\dfrac{|6 - 1 + 4 - 3|}{3} = \dfrac{6}{3} = 2$`], [R`$\dfrac{|6 - 1 + 4 - 3|}{3} = \dfrac{6}{3} = 2$`]] },
        { id: "q-fmang-5", m: 3, q: [R`Darganfyddwch y pellter perpendicwlar o $P(1, 2, 3)$ i'r llinell $\mathbf{r} = \lambda\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$ (yr echelin $x$).`, R`Find the perpendicular distance from $P(1, 2, 3)$ to the line $\mathbf{r} = \lambda\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$ (the $x$-axis).`], a: [["", 3.606, 0.005]],
          h: [R`Y pwynt agosaf yw $(1, 0, 0)$.`, R`The nearest point is $(1, 0, 0)$.`],
          s: [[R`Fector o $(\lambda, 0, 0)$ i $P$: $\begin{pmatrix} 1 - \lambda \\ 2 \\ 3 \end{pmatrix}$; perpendicwlar i $\mathbf{i}$: $1 - \lambda = 0$`, R`Pellter $= \sqrt{0 + 4 + 9} = \sqrt{13} = 3.606$`], [R`Vector from $(\lambda, 0, 0)$ to $P$: $\begin{pmatrix} 1 - \lambda \\ 2 \\ 3 \end{pmatrix}$; perpendicular to $\mathbf{i}$: $1 - \lambda = 0$`, R`Distance $= \sqrt{0 + 4 + 9} = \sqrt{13} = 3.606$`]] },
        { id: "q-fmang-6", m: 2, q: [R`Darganfyddwch $k$ fel bod $\begin{pmatrix} 2 \\ k \\ -1 \end{pmatrix}$ ac $\begin{pmatrix} 3 \\ 1 \\ 4 \end{pmatrix}$ yn berpendicwlar.`, R`Find $k$ so that $\begin{pmatrix} 2 \\ k \\ -1 \end{pmatrix}$ and $\begin{pmatrix} 3 \\ 1 \\ 4 \end{pmatrix}$ are perpendicular.`], a: [["$k$", -2]],
          h: [R`Lluoswm sgalar $= 0$.`, R`Scalar product $= 0$.`],
          s: [[R`$6 + k - 4 = 0 \Rightarrow k = -2$`], [R`$6 + k - 4 = 0 \Rightarrow k = -2$`]] }
      ]
    }
  ]
});
