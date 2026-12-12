// AS Unit 1: Pure Mathematics A. Original questions in WJEC style.
// Welsh is a first draft: check before sharing widely.
// Format: q = [cy, en]; a = [label, value, tol] (label "cy|en" or one string for both;
// value may be {any:[...]} to accept any listed answer); u = answers in any order;
// h = hint [cy, en]; s = solution steps [[cy...],[en...]].
(window.UNITS = window.UNITS || []).push({
  id: "u1", cy: "UG Uned 1: Mathemateg Bur A", en: "AS Unit 1: Pure Mathematics A", short: { cy: "Uned 1", en: "Unit 1" }, colour: "#7c4dff",
  topics: [
    {
      id: "proof", cy: "Prawf", en: "Proof",
      n: [
        [R`**Prawf drwy ddiddwytho:** dechreuwch o ffeithiau hysbys a dilynwch gamau rhesymegol i'r casgliad.`, R`**Proof by deduction:** start from known facts and follow logical steps to the conclusion.`],
        [R`**Prawf drwy ddihysbyddu:** profwch bob achos posibl, e.e. $n$ odrif a $n$ eilrif.`, R`**Proof by exhaustion:** check every possible case, e.g. $n$ odd and $n$ even.`],
        [R`**Gwrthenghraifft:** mae un enghraifft sy'n methu yn ddigon i wrthbrofi gosodiad.`, R`**Counter-example:** one example that fails is enough to disprove a statement.`],
        [R`**Prawf drwy wrthddywediad (Uned 3):** tybiwch fod y gosodiad yn anwir a dangoswch fod hyn yn arwain at wrthddywediad, e.e. mae $\sqrt{2}$ yn anghymarebol.`, R`**Proof by contradiction (Unit 3):** assume the statement is false and show this leads to a contradiction, e.g. $\sqrt{2}$ is irrational.`]
      ],
      q: [
        { id: "q-proof-1", m: 2, q: [R`Mae rhywun yn honni bod $n^2 + n + 41$ yn gysefin ar gyfer pob cyfanrif positif $n$. Darganfyddwch y gwerth lleiaf o $n$ sy'n wrthenghraifft.`, R`Someone claims that $n^2 + n + 41$ is prime for every positive integer $n$. Find the smallest value of $n$ that is a counter-example.`], a: [["$n =$", 40]],
          h: [R`Rhowch gynnig ar $n = 40$: beth yw $40^2 + 40 + 41$?`, R`Try $n = 40$: what is $40^2 + 40 + 41$?`],
          s: [[R`Mae'r mynegiad yn gysefin ar gyfer $n = 1$ i $39$.`, R`Pan fo $n = 40$: $40^2 + 40 + 41 = 40(40 + 1) + 41 = 41 \times 41$`, R`Mae $41^2$ yn gyfansawdd, felly $n = 40$.`], [R`The expression is prime for $n = 1$ to $39$.`, R`When $n = 40$: $40^2 + 40 + 41 = 40(40 + 1) + 41 = 41 \times 41$`, R`$41^2$ is composite, so $n = 40$.`]] },
        { id: "q-proof-2", m: 2, q: [R`Rhowch wrthenghraifft i'r gosodiad "$2^n > n^2$ ar gyfer pob cyfanrif $n \geq 1$", gyda $n \leq 5$.`, R`Give a counter-example to the statement "$2^n > n^2$ for every integer $n \geq 1$", with $n \leq 5$.`], a: [["$n =$", { any: [2, 3, 4] }]],
          h: [R`Gwnewch dabl o $2^n$ a $n^2$ ar gyfer $n = 1, 2, 3, 4, 5$.`, R`Make a table of $2^n$ and $n^2$ for $n = 1, 2, 3, 4, 5$.`],
          s: [[R`$n=2$: $4 > 4$ yn anwir`, R`$n=3$: $8 > 9$ yn anwir`, R`$n=4$: $16 > 16$ yn anwir`, R`Felly mae $2$, $3$ neu $4$ yn wrthenghraifft.`], [R`$n=2$: $4 > 4$ is false`, R`$n=3$: $8 > 9$ is false`, R`$n=4$: $16 > 16$ is false`, R`So $2$, $3$ or $4$ is a counter-example.`]] },
        { id: "q-proof-3", m: 3, q: [R`Profwch fod swm unrhyw dri chyfanrif olynol bob amser yn lluosrif o'r un rhif. Beth yw'r rhif mwyaf o'r fath?`, R`Prove that the sum of any three consecutive integers is always a multiple of the same number. What is the largest such number?`], a: [["", 3]],
          h: [R`Ysgrifennwch y tri chyfanrif fel $n$, $n + 1$, $n + 2$.`, R`Write the three integers as $n$, $n + 1$, $n + 2$.`],
          s: [[R`$n + (n+1) + (n+2) = 3n + 3 = 3(n + 1)$`, R`Felly mae'r swm bob amser yn lluosrif o $3$.`, R`Nid yw bob amser yn lluosrif o $6$ (e.e. $1+2+3 = 6$ ond $2+3+4 = 9$), felly $3$ yw'r ateb.`], [R`$n + (n+1) + (n+2) = 3n + 3 = 3(n + 1)$`, R`So the sum is always a multiple of $3$.`, R`It isn't always a multiple of $6$ (e.g. $1+2+3 = 6$ but $2+3+4 = 9$), so the answer is $3$.`]] }
      ],
      c: [
        ["Gwrthenghraifft", "Counter-example", "Un enghraifft sy'n gwrthbrofi gosodiad", "One example that disproves a statement"],
        ["Prawf drwy ddihysbyddu", "Proof by exhaustion", "Profi pob achos posibl", "Checking every possible case"],
        ["Prawf drwy wrthddywediad", "Proof by contradiction", "Tybio'r gwrthwyneb a chael gwrthddywediad", "Assume the opposite and reach a contradiction"]
      ]
    },
    {
      id: "surds", cy: "Indecsau a syrdiau", en: "Indices and surds",
      n: [
        [R`$a^m \times a^n = a^{m+n}$, $\;a^m \div a^n = a^{m-n}$, $\;(a^m)^n = a^{mn}$`, R`$a^m \times a^n = a^{m+n}$, $\;a^m \div a^n = a^{m-n}$, $\;(a^m)^n = a^{mn}$`],
        [R`$a^{-n} = \dfrac{1}{a^n}$ a $a^{m/n} = \left(\sqrt[n]{a}\right)^m$`, R`$a^{-n} = \dfrac{1}{a^n}$ and $a^{m/n} = \left(\sqrt[n]{a}\right)^m$`],
        [R`**Rhesymoli'r enwadur:** lluoswch y top a'r gwaelod gyda'r cyfiau, e.e. $\dfrac{1}{\sqrt{5} - 1} \times \dfrac{\sqrt{5} + 1}{\sqrt{5} + 1}$.`, R`**Rationalising the denominator:** multiply top and bottom by the conjugate, e.g. $\dfrac{1}{\sqrt{5} - 1} \times \dfrac{\sqrt{5} + 1}{\sqrt{5} + 1}$.`]
      ],
      q: [
        { id: "q-surd-1", m: 2, q: [R`Darganfyddwch werth $8^{2/3}$.`, R`Find the value of $8^{2/3}$.`], a: [["", 4]],
          h: [R`$8^{2/3} = \left(\sqrt[3]{8}\right)^2$`, R`$8^{2/3} = \left(\sqrt[3]{8}\right)^2$`], s: [[R`$\sqrt[3]{8} = 2$`, R`$2^2 = 4$`], [R`$\sqrt[3]{8} = 2$`, R`$2^2 = 4$`]] },
        { id: "q-surd-2", m: 2, q: [R`Ysgrifennwch $\dfrac{6}{\sqrt{3}}$ yn y ffurf $a\sqrt{3}$.`, R`Write $\dfrac{6}{\sqrt{3}}$ in the form $a\sqrt{3}$.`], a: [["$a =$", 2]],
          h: [R`Lluoswch y top a'r gwaelod gyda $\sqrt{3}$.`, R`Multiply top and bottom by $\sqrt{3}$.`], s: [[R`$\dfrac{6}{\sqrt{3}} \times \dfrac{\sqrt{3}}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$`], [R`$\dfrac{6}{\sqrt{3}} \times \dfrac{\sqrt{3}}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$`]] },
        { id: "q-surd-3", m: 3, q: [R`Ysgrifennwch $\dfrac{2}{\sqrt{5} - 1}$ yn y ffurf $\dfrac{a + \sqrt{5}}{b}$, lle mae $a$ a $b$ yn gyfanrifau.`, R`Write $\dfrac{2}{\sqrt{5} - 1}$ in the form $\dfrac{a + \sqrt{5}}{b}$, where $a$ and $b$ are integers.`], a: [["$a =$", 1], ["$b =$", 2]],
          h: [R`Lluoswch y top a'r gwaelod gyda $\sqrt{5} + 1$.`, R`Multiply top and bottom by $\sqrt{5} + 1$.`],
          s: [[R`$\dfrac{2(\sqrt{5} + 1)}{(\sqrt{5} - 1)(\sqrt{5} + 1)} = \dfrac{2(\sqrt{5} + 1)}{5 - 1}$`, R`$= \dfrac{2(\sqrt{5} + 1)}{4} = \dfrac{1 + \sqrt{5}}{2}$`], [R`$\dfrac{2(\sqrt{5} + 1)}{(\sqrt{5} - 1)(\sqrt{5} + 1)} = \dfrac{2(\sqrt{5} + 1)}{5 - 1}$`, R`$= \dfrac{2(\sqrt{5} + 1)}{4} = \dfrac{1 + \sqrt{5}}{2}$`]] }
      ],
      c: [
        [R`$a^{-n}$`, R`$a^{-n}$`, R`$\dfrac{1}{a^n}$`, R`$\dfrac{1}{a^n}$`],
        [R`$a^{1/n}$`, R`$a^{1/n}$`, R`$\sqrt[n]{a}$`, R`$\sqrt[n]{a}$`],
        [R`$(\sqrt{a} - b)(\sqrt{a} + b)$`, R`$(\sqrt{a} - b)(\sqrt{a} + b)$`, R`$a - b^2$`, R`$a - b^2$`]
      ]
    },
    {
      id: "quadratics", cy: "Hafaliadau cwadratig", en: "Quadratic equations",
      n: [
        [R`**Ffactorio:** os yw $(x-p)(x-q)=0$, yna $x = p$ neu $x = q$.`, R`**Factorising:** if $(x-p)(x-q)=0$, then $x = p$ or $x = q$.`],
        [R`**Y fformiwla:** $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.`, R`**The formula:** $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.`],
        [R`**Cwblhau'r sgwâr:** $x^2 + bx + c = \left(x + \tfrac{b}{2}\right)^2 + c - \tfrac{b^2}{4}$. Mae'r ffurf hon yn rhoi'r pwynt troi.`, R`**Completing the square:** $x^2 + bx + c = \left(x + \tfrac{b}{2}\right)^2 + c - \tfrac{b^2}{4}$. This form gives the turning point.`],
        [R`**Y gwahanolyn** $b^2 - 4ac$: positif = dau wreiddyn real gwahanol; sero = un gwreiddyn ailadroddus; negatif = dim gwreiddiau real.`, R`**The discriminant** $b^2 - 4ac$: positive = two distinct real roots; zero = one repeated root; negative = no real roots.`]
      ],
      q: [
        { id: "q-quad-1", m: 2, q: [R`Datryswch yr hafaliad $x^2 - 5x + 6 = 0$.`, R`Solve the equation $x^2 - 5x + 6 = 0$.`], a: [["$x =$", 2], ["neu $x =$|or $x =$", 3]], u: 1,
          h: [R`Chwiliwch am ddau rif sy'n lluosi i roi $6$ ac yn adio i roi $-5$.`, R`Look for two numbers that multiply to $6$ and add to $-5$.`],
          s: [[R`$x^2 - 5x + 6 = (x-2)(x-3) = 0$`, R`$x = 2$ neu $x = 3$`], [R`$x^2 - 5x + 6 = (x-2)(x-3) = 0$`, R`$x = 2$ or $x = 3$`]] },
        { id: "q-quad-2", m: 2, q: [R`Darganfyddwch werth gwahanolyn $2x^2 + 3x - 5$. Faint o wreiddiau real sydd gan $2x^2 + 3x - 5 = 0$?`, R`Find the value of the discriminant of $2x^2 + 3x - 5$. How many real roots does $2x^2 + 3x - 5 = 0$ have?`], a: [["Gwahanolyn $=$|Discriminant $=$", 49], ["Nifer y gwreiddiau|Number of roots", 2]],
          h: [R`Defnyddiwch $b^2 - 4ac$ gydag $a = 2$, $b = 3$, $c = -5$.`, R`Use $b^2 - 4ac$ with $a = 2$, $b = 3$, $c = -5$.`],
          s: [[R`$3^2 - 4(2)(-5) = 9 + 40 = 49$`, R`Mae $49 > 0$, felly mae **dau** wreiddyn real.`], [R`$3^2 - 4(2)(-5) = 9 + 40 = 49$`, R`$49 > 0$, so there are **two** real roots.`]] },
        { id: "q-quad-3", m: 3, q: [R`Ysgrifennwch $x^2 + 6x + 11$ yn y ffurf $(x + a)^2 + b$. Yna nodwch werth lleiaf $x^2 + 6x + 11$.`, R`Write $x^2 + 6x + 11$ in the form $(x + a)^2 + b$. Then state the minimum value of $x^2 + 6x + 11$.`], a: [["$a =$", 3], ["$b =$", 2], ["Gwerth lleiaf|Minimum value", 2]],
          h: [R`Haneriwch gyfernod $x$: $(x + 3)^2 = x^2 + 6x + 9$.`, R`Halve the coefficient of $x$: $(x + 3)^2 = x^2 + 6x + 9$.`],
          s: [[R`$x^2 + 6x + 11 = (x+3)^2 + 2$`, R`Mae $(x+3)^2 \geq 0$, felly'r gwerth lleiaf yw $2$, pan fo $x = -3$.`], [R`$x^2 + 6x + 11 = (x+3)^2 + 2$`, R`$(x+3)^2 \geq 0$, so the minimum value is $2$, when $x = -3$.`]] },
        { id: "q-quad-4", m: 4, q: [R`Nid oes gan $x^2 + kx + 9 = 0$ wreiddiau real. Darganfyddwch amrediad gwerthoedd posibl $k$.`, R`$x^2 + kx + 9 = 0$ has no real roots. Find the range of possible values of $k$.`], a: [["$k >$", -6], ["$k <$", 6]],
          h: [R`Dim gwreiddiau real: $b^2 - 4ac < 0$.`, R`No real roots: $b^2 - 4ac < 0$.`],
          s: [[R`$k^2 - 36 < 0$`, R`$-6 < k < 6$`], [R`$k^2 - 36 < 0$`, R`$-6 < k < 6$`]] },
        { id: "q-quad-5", m: 3, q: [R`Datryswch $3x^2 - 2x - 4 = 0$. Rhowch eich atebion yn gywir i 2 le degol.`, R`Solve $3x^2 - 2x - 4 = 0$. Give your answers correct to 2 decimal places.`], a: [["$x =$", 1.54, 0.005], ["neu $x =$|or $x =$", -0.87, 0.005]], u: 1,
          h: [R`Defnyddiwch y fformiwla gydag $a = 3$, $b = -2$, $c = -4$.`, R`Use the formula with $a = 3$, $b = -2$, $c = -4$.`],
          s: [[R`$x = \dfrac{2 \pm \sqrt{4 + 48}}{6} = \dfrac{2 \pm \sqrt{52}}{6}$`, R`$x \approx 1.54$ neu $x \approx -0.87$`], [R`$x = \dfrac{2 \pm \sqrt{4 + 48}}{6} = \dfrac{2 \pm \sqrt{52}}{6}$`, R`$x \approx 1.54$ or $x \approx -0.87$`]] }
      ],
      c: [
        ["Y fformiwla gwadratig", "The quadratic formula", R`$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$`, R`$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$`],
        ["Y gwahanolyn", "The discriminant", R`$b^2 - 4ac$`, R`$b^2 - 4ac$`],
        [R`$b^2 - 4ac < 0$`, R`$b^2 - 4ac < 0$`, "Dim gwreiddiau real", "No real roots"],
        [R`$b^2 - 4ac = 0$`, R`$b^2 - 4ac = 0$`, "Un gwreiddyn ailadroddus", "One repeated root"]
      ]
    },
    {
      id: "simultaneous", cy: "Hafaliadau cydamserol ac anhafaleddau", en: "Simultaneous equations and inequalities",
      n: [
        [R`**Llinol a chwadratig:** gwnewch $y$ neu $x$ yn destun yr hafaliad llinol ac amnewidiwch i'r cwadratig.`, R`**Linear and quadratic:** make $y$ or $x$ the subject of the linear equation and substitute into the quadratic.`],
        [R`**Anhafaledd cwadratig:** darganfyddwch y gwreiddiau, brasluniwch y gromlin, yna darllenwch ble mae hi uwchben neu o dan yr echelin-$x$.`, R`**Quadratic inequality:** find the roots, sketch the curve, then read off where it is above or below the $x$-axis.`],
        [R`Wrth luosi neu rannu anhafaledd â rhif negatif, trowch yr arwydd.`, R`When multiplying or dividing an inequality by a negative number, reverse the sign.`]
      ],
      q: [
        { id: "q-sim-1", m: 5, q: [R`Datryswch yr hafaliadau cydamserol $y = x + 1$ a $x^2 + y^2 = 13$. Rhowch werthoedd $x$.`, R`Solve the simultaneous equations $y = x + 1$ and $x^2 + y^2 = 13$. Give the values of $x$.`], a: [["$x =$", 2], ["neu $x =$|or $x =$", -3]], u: 1,
          h: [R`Amnewidiwch $y = x + 1$ yn yr ail hafaliad.`, R`Substitute $y = x + 1$ into the second equation.`],
          s: [[R`$x^2 + (x+1)^2 = 13 \Rightarrow 2x^2 + 2x - 12 = 0$`, R`$x^2 + x - 6 = 0 \Rightarrow (x+3)(x-2) = 0$`, R`$x = 2$ ($y = 3$) neu $x = -3$ ($y = -2$)`], [R`$x^2 + (x+1)^2 = 13 \Rightarrow 2x^2 + 2x - 12 = 0$`, R`$x^2 + x - 6 = 0 \Rightarrow (x+3)(x-2) = 0$`, R`$x = 2$ ($y = 3$) or $x = -3$ ($y = -2$)`]] },
        { id: "q-sim-2", m: 3, q: [R`Datryswch yr anhafaledd $x^2 - x - 12 < 0$.`, R`Solve the inequality $x^2 - x - 12 < 0$.`], a: [["$x >$", -3], ["$x <$", 4]],
          h: [R`Ffactoriwch: $(x - 4)(x + 3)$. Ble mae'r gromlin o dan yr echelin-$x$?`, R`Factorise: $(x - 4)(x + 3)$. Where is the curve below the $x$-axis?`],
          s: [[R`$(x - 4)(x + 3) < 0$`, R`Gwreiddiau $x = -3$ a $x = 4$; mae'r gromlin siâp U o dan yr echelin rhyngddynt.`, R`$-3 < x < 4$`], [R`$(x - 4)(x + 3) < 0$`, R`Roots $x = -3$ and $x = 4$; the U-shaped curve is below the axis between them.`, R`$-3 < x < 4$`]] },
        { id: "q-sim-3", m: 2, q: [R`Datryswch $5 - 2x > 11$.`, R`Solve $5 - 2x > 11$.`], a: [["$x <$", -3]],
          h: [R`Cofiwch droi'r arwydd wrth rannu â $-2$.`, R`Remember to reverse the sign when dividing by $-2$.`],
          s: [[R`$-2x > 6$`, R`$x < -3$`], [R`$-2x > 6$`, R`$x < -3$`]] }
      ],
      c: [
        ["Rhannu anhafaledd â rhif negatif", "Dividing an inequality by a negative", "Trowch yr arwydd", "Reverse the sign"],
        [R`$(x-a)(x-b) < 0$, $a < b$`, R`$(x-a)(x-b) < 0$, $a < b$`, R`$a < x < b$`, R`$a < x < b$`],
        [R`$(x-a)(x-b) > 0$, $a < b$`, R`$(x-a)(x-b) > 0$, $a < b$`, R`$x < a$ neu $x > b$`, R`$x < a$ or $x > b$`]
      ]
    },
    {
      id: "polynomials", cy: "Polynomialau a theorem y ffactor", en: "Polynomials and the factor theorem",
      n: [
        [R`**Theorem y ffactor:** os yw $f(a) = 0$, yna mae $(x - a)$ yn ffactor o $f(x)$.`, R`**Factor theorem:** if $f(a) = 0$, then $(x - a)$ is a factor of $f(x)$.`],
        [R`I ffactorio ciwbig: darganfyddwch un ffactor drwy roi cynnig ar $x = \pm 1, \pm 2, \ldots$, yna rhannwch neu cymharwch gyfernodau.`, R`To factorise a cubic: find one factor by trying $x = \pm 1, \pm 2, \ldots$, then divide or compare coefficients.`]
      ],
      q: [
        { id: "q-poly-1", m: 2, q: [R`O wybod bod $(x - 2)$ yn ffactor o $2x^3 - 3x^2 + ax - 6$, darganfyddwch werth $a$.`, R`Given that $(x - 2)$ is a factor of $2x^3 - 3x^2 + ax - 6$, find the value of $a$.`], a: [["$a =$", 1]],
          h: [R`Gosodwch $f(2) = 0$.`, R`Set $f(2) = 0$.`],
          s: [[R`$f(2) = 16 - 12 + 2a - 6 = 2a - 2$`, R`$2a - 2 = 0 \Rightarrow a = 1$`], [R`$f(2) = 16 - 12 + 2a - 6 = 2a - 2$`, R`$2a - 2 = 0 \Rightarrow a = 1$`]] },
        { id: "q-poly-2", m: 5, q: [R`Datryswch $x^3 - 2x^2 - 5x + 6 = 0$.`, R`Solve $x^3 - 2x^2 - 5x + 6 = 0$.`], a: [["$x =$", 1], ["$x =$", 3], ["$x =$", -2]], u: 1,
          h: [R`Rhowch gynnig ar $x = 1$ yn gyntaf.`, R`Try $x = 1$ first.`],
          s: [[R`$f(1) = 1 - 2 - 5 + 6 = 0$, felly mae $(x - 1)$ yn ffactor`, R`$x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6)$`, R`$= (x - 1)(x - 3)(x + 2)$`, R`$x = 1, 3, -2$`], [R`$f(1) = 1 - 2 - 5 + 6 = 0$, so $(x - 1)$ is a factor`, R`$x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6)$`, R`$= (x - 1)(x - 3)(x + 2)$`, R`$x = 1, 3, -2$`]] },
        { id: "q-poly-3", m: 2, q: [R`Mae $(x + 1)$ yn ffactor o $x^3 + kx^2 - 4x - 4$. Darganfyddwch $k$.`, R`$(x + 1)$ is a factor of $x^3 + kx^2 - 4x - 4$. Find $k$.`], a: [["$k =$", 1]],
          h: [R`Gosodwch $f(-1) = 0$.`, R`Set $f(-1) = 0$.`],
          s: [[R`$f(-1) = -1 + k + 4 - 4 = k - 1$`, R`$k = 1$`], [R`$f(-1) = -1 + k + 4 - 4 = k - 1$`, R`$k = 1$`]] }
      ],
      c: [
        ["Theorem y ffactor", "Factor theorem", R`$f(a) = 0 \iff (x - a)$ yn ffactor`, R`$f(a) = 0 \iff (x - a)$ is a factor`],
        [R`Ffactor $(2x - 1)$: pa werth i'w brofi?`, R`Factor $(2x - 1)$: which value to test?`, R`$f\left(\tfrac{1}{2}\right) = 0$`, R`$f\left(\tfrac{1}{2}\right) = 0$`]
      ]
    },
    {
      id: "graphs", cy: "Graffiau a thrawsffurfiadau", en: "Graphs and transformations",
      n: [
        [R`$y = f(x) + a$: symud **i fyny** $a$. $\;y = f(x + a)$: symud **i'r chwith** $a$.`, R`$y = f(x) + a$: move **up** $a$. $\;y = f(x + a)$: move **left** $a$.`],
        [R`$y = af(x)$: ymestyn yn fertigol â ffactor $a$. $\;y = f(ax)$: ymestyn yn llorweddol â ffactor $\tfrac{1}{a}$.`, R`$y = af(x)$: vertical stretch, factor $a$. $\;y = f(ax)$: horizontal stretch, factor $\tfrac{1}{a}$.`],
        [R`$y = -f(x)$: adlewyrchu yn yr echelin-$x$. $\;y = f(-x)$: adlewyrchu yn yr echelin-$y$.`, R`$y = -f(x)$: reflect in the $x$-axis. $\;y = f(-x)$: reflect in the $y$-axis.`]
      ],
      q: [
        { id: "q-graph-1", m: 2, q: [R`Mae gan y gromlin $y = f(x)$ bwynt macsimwm $(2, 5)$. Darganfyddwch y pwynt macsimwm ar $y = f(x - 4)$.`, R`The curve $y = f(x)$ has a maximum point $(2, 5)$. Find the maximum point on $y = f(x - 4)$.`], a: [["$x =$", 6], ["$y =$", 5]],
          h: [R`Mae $f(x - 4)$ yn symud y gromlin $4$ i'r dde.`, R`$f(x - 4)$ moves the curve $4$ to the right.`], s: [[R`Symud $4$ i'r dde: $(2 + 4, 5) = (6, 5)$`], [R`Move $4$ right: $(2 + 4, 5) = (6, 5)$`]] },
        { id: "q-graph-2", m: 2, q: [R`Gan ddefnyddio'r un gromlin, darganfyddwch y pwynt macsimwm ar $y = 2f(x)$.`, R`Using the same curve, find the maximum point on $y = 2f(x)$.`], a: [["$x =$", 2], ["$y =$", 10]],
          h: [R`Mae $2f(x)$ yn dyblu pob gwerth $y$.`, R`$2f(x)$ doubles every $y$-value.`], s: [[R`Ymestyn yn fertigol â ffactor $2$: $(2, 10)$`], [R`Vertical stretch, factor $2$: $(2, 10)$`]] },
        { id: "q-graph-3", m: 2, q: [R`Darganfyddwch y pwynt macsimwm ar $y = f(2x)$.`, R`Find the maximum point on $y = f(2x)$.`], a: [["$x =$", 1], ["$y =$", 5]],
          h: [R`Mae $f(2x)$ yn haneru pob gwerth $x$.`, R`$f(2x)$ halves every $x$-value.`], s: [[R`Ymestyn yn llorweddol â ffactor $\tfrac{1}{2}$: $(1, 5)$`], [R`Horizontal stretch, factor $\tfrac{1}{2}$: $(1, 5)$`]] }
      ],
      c: [
        [R`$y = f(x - a)$`, R`$y = f(x - a)$`, R`Symud $a$ i'r dde`, R`Move $a$ to the right`],
        [R`$y = f(ax)$`, R`$y = f(ax)$`, R`Ymestyn llorweddol, ffactor $\tfrac{1}{a}$`, R`Horizontal stretch, factor $\tfrac{1}{a}$`],
        [R`$y = -f(x)$`, R`$y = -f(x)$`, R`Adlewyrchu yn yr echelin-$x$`, R`Reflect in the $x$-axis`]
      ]
    },
    {
      id: "coordgeom", cy: "Geometreg gyfesurynnol", en: "Coordinate geometry",
      n: [
        [R`Graddiant $= \dfrac{y_2 - y_1}{x_2 - x_1}$. Llinellau paralel: graddiannau hafal. Llinellau perpendicwlar: $m_1 m_2 = -1$.`, R`Gradient $= \dfrac{y_2 - y_1}{x_2 - x_1}$. Parallel lines: equal gradients. Perpendicular lines: $m_1 m_2 = -1$.`],
        [R`Pellter $= \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$. Canolbwynt $= \left(\tfrac{x_1 + x_2}{2}, \tfrac{y_1 + y_2}{2}\right)$.`, R`Distance $= \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$. Midpoint $= \left(\tfrac{x_1 + x_2}{2}, \tfrac{y_1 + y_2}{2}\right)$.`],
        [R`**Cylch** â chanol $(a, b)$ a radiws $r$: $(x - a)^2 + (y - b)^2 = r^2$. Mae tangiad yn berpendicwlar i'r radiws.`, R`**Circle** with centre $(a, b)$ and radius $r$: $(x - a)^2 + (y - b)^2 = r^2$. A tangent is perpendicular to the radius.`]
      ],
      q: [
        { id: "q-coord-1", m: 3, q: [R`Mae llinell $L$ yn mynd trwy $(1, 2)$ a $(5, 10)$. Darganfyddwch raddiant $L$ a graddiant llinell sy'n berpendicwlar i $L$.`, R`Line $L$ passes through $(1, 2)$ and $(5, 10)$. Find the gradient of $L$ and the gradient of a line perpendicular to $L$.`], a: [["Graddiant $L$|Gradient of $L$", 2], ["Perpendicwlar|Perpendicular", -0.5]],
          h: [R`Ar gyfer llinellau perpendicwlar, $m_1 m_2 = -1$.`, R`For perpendicular lines, $m_1 m_2 = -1$.`],
          s: [[R`$m = \dfrac{10 - 2}{5 - 1} = 2$`, R`Perpendicwlar: $-\dfrac{1}{2}$`], [R`$m = \dfrac{10 - 2}{5 - 1} = 2$`, R`Perpendicular: $-\dfrac{1}{2}$`]] },
        { id: "q-coord-2", m: 4, q: [R`Mae gan gylch yr hafaliad $x^2 + y^2 - 6x + 4y - 12 = 0$. Darganfyddwch ei ganol a'i radiws.`, R`A circle has equation $x^2 + y^2 - 6x + 4y - 12 = 0$. Find its centre and radius.`], a: [["Canol $x$|Centre $x$", 3], ["Canol $y$|Centre $y$", -2], ["Radiws|Radius", 5]],
          h: [R`Cwblhewch y sgwâr ar gyfer $x$ ac ar gyfer $y$.`, R`Complete the square in $x$ and in $y$.`],
          s: [[R`$(x - 3)^2 - 9 + (y + 2)^2 - 4 - 12 = 0$`, R`$(x - 3)^2 + (y + 2)^2 = 25$`, R`Canol $(3, -2)$, radiws $5$`], [R`$(x - 3)^2 - 9 + (y + 2)^2 - 4 - 12 = 0$`, R`$(x - 3)^2 + (y + 2)^2 = 25$`, R`Centre $(3, -2)$, radius $5$`]] },
        { id: "q-coord-3", m: 2, q: [R`Darganfyddwch y pellter rhwng $(1, 2)$ a $(4, 6)$.`, R`Find the distance between $(1, 2)$ and $(4, 6)$.`], a: [["", 5]],
          h: [R`Defnyddiwch Pythagoras.`, R`Use Pythagoras.`], s: [[R`$\sqrt{3^2 + 4^2} = \sqrt{25} = 5$`], [R`$\sqrt{3^2 + 4^2} = \sqrt{25} = 5$`]] }
      ],
      c: [
        ["Llinellau perpendicwlar", "Perpendicular lines", R`$m_1 m_2 = -1$`, R`$m_1 m_2 = -1$`],
        ["Hafaliad cylch", "Equation of a circle", R`$(x - a)^2 + (y - b)^2 = r^2$`, R`$(x - a)^2 + (y - b)^2 = r^2$`],
        ["Tangiad i gylch", "Tangent to a circle", "Perpendicwlar i'r radiws", "Perpendicular to the radius"]
      ]
    },
    {
      id: "binomial", cy: "Ehangiad binomaidd", en: "Binomial expansion",
      n: [
        [R`$(a + b)^n = \sum_{r=0}^{n} \binom{n}{r} a^{n-r} b^r$ ar gyfer cyfanrif positif $n$.`, R`$(a + b)^n = \sum_{r=0}^{n} \binom{n}{r} a^{n-r} b^r$ for positive integer $n$.`],
        [R`$\binom{n}{r} = {}^nC_r = \dfrac{n!}{r!(n - r)!}$, sef y rhifau yn nhriongl Pascal.`, R`$\binom{n}{r} = {}^nC_r = \dfrac{n!}{r!(n - r)!}$, the numbers in Pascal's triangle.`],
        [R`Gwyliwch y pŵer ar y term cyfan: yn $(1 + 2x)^6$, y term yw $(2x)^r$, nid $2x^r$.`, R`Watch the power on the whole term: in $(1 + 2x)^6$, the term is $(2x)^r$, not $2x^r$.`]
      ],
      q: [
        { id: "q-bin-1", m: 1, q: [R`Darganfyddwch werth $ {}^7C_3$.`, R`Find the value of $ {}^7C_3$.`], a: [["", 35]],
          h: [R`$\dfrac{7 \times 6 \times 5}{3 \times 2 \times 1}$`, R`$\dfrac{7 \times 6 \times 5}{3 \times 2 \times 1}$`], s: [[R`$\dfrac{210}{6} = 35$`], [R`$\dfrac{210}{6} = 35$`]] },
        { id: "q-bin-2", m: 2, q: [R`Darganfyddwch gyfernod $x^3$ yn ehangiad $(1 + 2x)^6$.`, R`Find the coefficient of $x^3$ in the expansion of $(1 + 2x)^6$.`], a: [["", 160]],
          h: [R`Y term yw $\binom{6}{3}(2x)^3$.`, R`The term is $\binom{6}{3}(2x)^3$.`], s: [[R`$\binom{6}{3}(2x)^3 = 20 \times 8x^3 = 160x^3$`], [R`$\binom{6}{3}(2x)^3 = 20 \times 8x^3 = 160x^3$`]] },
        { id: "q-bin-3", m: 2, q: [R`Darganfyddwch gyfernod $x^2$ yn ehangiad $(2 + x)^5$.`, R`Find the coefficient of $x^2$ in the expansion of $(2 + x)^5$.`], a: [["", 80]],
          h: [R`Y term yw $\binom{5}{2} 2^3 x^2$.`, R`The term is $\binom{5}{2} 2^3 x^2$.`], s: [[R`$\binom{5}{2} \times 2^3 = 10 \times 8 = 80$`], [R`$\binom{5}{2} \times 2^3 = 10 \times 8 = 80$`]] }
      ],
      c: [
        [R`$ {}^nC_r$`, R`$ {}^nC_r$`, R`$\dfrac{n!}{r!(n - r)!}$`, R`$\dfrac{n!}{r!(n - r)!}$`],
        [R`Term $x^r$ yn $(1 + ax)^n$`, R`$x^r$ term in $(1 + ax)^n$`, R`$\binom{n}{r} a^r x^r$`, R`$\binom{n}{r} a^r x^r$`]
      ]
    },
    {
      id: "trig1", cy: "Trigonometreg", en: "Trigonometry",
      n: [
        [R`**Rheol sin:** $\dfrac{a}{\sin A} = \dfrac{b}{\sin B}$. **Rheol cosin:** $a^2 = b^2 + c^2 - 2bc\cos A$.`, R`**Sine rule:** $\dfrac{a}{\sin A} = \dfrac{b}{\sin B}$. **Cosine rule:** $a^2 = b^2 + c^2 - 2bc\cos A$.`],
        [R`**Arwynebedd triongl** $= \tfrac{1}{2}ab\sin C$.`, R`**Area of a triangle** $= \tfrac{1}{2}ab\sin C$.`],
        [R`$\tan\theta = \dfrac{\sin\theta}{\cos\theta}$ a $\sin^2\theta + \cos^2\theta = 1$.`, R`$\tan\theta = \dfrac{\sin\theta}{\cos\theta}$ and $\sin^2\theta + \cos^2\theta = 1$.`],
        [R`I ddatrys $\sin x = k$ ar gyfer $0° \leq x \leq 360°$: $x = \sin^{-1}k$ a $x = 180° - \sin^{-1}k$.`, R`To solve $\sin x = k$ for $0° \leq x \leq 360°$: $x = \sin^{-1}k$ and $x = 180° - \sin^{-1}k$.`]
      ],
      q: [
        { id: "q-trig-1", m: 2, q: [R`Datryswch $\sin x = 0.5$ ar gyfer $0° \leq x \leq 360°$.`, R`Solve $\sin x = 0.5$ for $0° \leq x \leq 360°$.`], a: [["$x =$", 30], ["$x =$", 150]], u: 1,
          h: [R`Defnyddiwch $180° - x$ i gael yr ail ateb.`, R`Use $180° - x$ for the second answer.`], s: [[R`$x = 30°$`, R`$x = 180° - 30° = 150°$`], [R`$x = 30°$`, R`$x = 180° - 30° = 150°$`]] },
        { id: "q-trig-2", m: 3, q: [R`Yn y triongl $ABC$, $A = 40°$, $B = 60°$ ac $a = 8$ cm. Darganfyddwch $b$ yn gywir i 2 le degol.`, R`In triangle $ABC$, $A = 40°$, $B = 60°$ and $a = 8$ cm. Find $b$ correct to 2 decimal places.`], a: [["$b =$", 10.78, 0.005]],
          h: [R`Defnyddiwch y rheol sin.`, R`Use the sine rule.`], s: [[R`$\dfrac{b}{\sin 60°} = \dfrac{8}{\sin 40°}$`, R`$b = \dfrac{8\sin 60°}{\sin 40°} \approx 10.78$ cm`], [R`$\dfrac{b}{\sin 60°} = \dfrac{8}{\sin 40°}$`, R`$b = \dfrac{8\sin 60°}{\sin 40°} \approx 10.78$ cm`]] },
        { id: "q-trig-3", m: 2, q: [R`Mae gan driongl ochrau $5$ cm a $7$ cm gydag ongl $30°$ rhyngddynt. Darganfyddwch ei arwynebedd.`, R`A triangle has sides $5$ cm and $7$ cm with an angle of $30°$ between them. Find its area.`], a: [["", 8.75, 0.005]],
          h: [R`Arwynebedd $= \tfrac{1}{2}ab\sin C$.`, R`Area $= \tfrac{1}{2}ab\sin C$.`], s: [[R`$\tfrac{1}{2} \times 5 \times 7 \times \sin 30° = 8.75$ cm$^2$`], [R`$\tfrac{1}{2} \times 5 \times 7 \times \sin 30° = 8.75$ cm$^2$`]] },
        { id: "q-trig-4", m: 3, q: [R`Mae gan driongl ochrau $5$ cm a $7$ cm gydag ongl $60°$ rhyngddynt. Darganfyddwch hyd y drydedd ochr yn gywir i 2 le degol.`, R`A triangle has sides $5$ cm and $7$ cm with an angle of $60°$ between them. Find the length of the third side correct to 2 decimal places.`], a: [["", 6.24, 0.005]],
          h: [R`Defnyddiwch y rheol cosin.`, R`Use the cosine rule.`], s: [[R`$c^2 = 25 + 49 - 2(5)(7)\cos 60° = 39$`, R`$c = \sqrt{39} \approx 6.24$ cm`], [R`$c^2 = 25 + 49 - 2(5)(7)\cos 60° = 39$`, R`$c = \sqrt{39} \approx 6.24$ cm`]] }
      ],
      c: [
        ["Rheol sin", "Sine rule", R`$\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$`, R`$\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$`],
        ["Rheol cosin", "Cosine rule", R`$a^2 = b^2 + c^2 - 2bc\cos A$`, R`$a^2 = b^2 + c^2 - 2bc\cos A$`],
        [R`$\sin 30°$, $\cos 60°$`, R`$\sin 30°$, $\cos 60°$`, R`$\tfrac{1}{2}$`, R`$\tfrac{1}{2}$`],
        [R`$\tan 45°$`, R`$\tan 45°$`, R`$1$`, R`$1$`]
      ]
    },
    {
      id: "explog", cy: "Esbonyddion a logarithmau", en: "Exponentials and logarithms",
      n: [
        [R`$\log_a x = y \iff a^y = x$. Mae $\ln x$ yn golygu $\log_e x$.`, R`$\log_a x = y \iff a^y = x$. $\ln x$ means $\log_e x$.`],
        [R`$\log a + \log b = \log ab$, $\;\log a - \log b = \log \dfrac{a}{b}$, $\;\log a^k = k\log a$.`, R`$\log a + \log b = \log ab$, $\;\log a - \log b = \log \dfrac{a}{b}$, $\;\log a^k = k\log a$.`],
        [R`I ddatrys $a^x = b$: cymerwch logiau, $x = \dfrac{\ln b}{\ln a}$.`, R`To solve $a^x = b$: take logs, $x = \dfrac{\ln b}{\ln a}$.`],
        [R`**Twf esbonyddol:** $N = N_0 e^{kt}$ gyda $k > 0$; **dadfeiliad** gyda $k < 0$.`, R`**Exponential growth:** $N = N_0 e^{kt}$ with $k > 0$; **decay** with $k < 0$.`]
      ],
      q: [
        { id: "q-log-1", m: 1, q: [R`Darganfyddwch werth $\log_2 32$.`, R`Find the value of $\log_2 32$.`], a: [["", 5]],
          h: [R`$2$ i ba bŵer sy'n rhoi $32$?`, R`$2$ to what power gives $32$?`], s: [[R`$2^5 = 32$, felly $\log_2 32 = 5$`], [R`$2^5 = 32$, so $\log_2 32 = 5$`]] },
        { id: "q-log-2", m: 2, q: [R`Datryswch $3^x = 20$, gan roi eich ateb yn gywir i 2 le degol.`, R`Solve $3^x = 20$, giving your answer correct to 2 decimal places.`], a: [["$x =$", 2.73, 0.005]],
          h: [R`$x = \dfrac{\ln 20}{\ln 3}$`, R`$x = \dfrac{\ln 20}{\ln 3}$`], s: [[R`$x\ln 3 = \ln 20$`, R`$x = \dfrac{\ln 20}{\ln 3} \approx 2.73$`], [R`$x\ln 3 = \ln 20$`, R`$x = \dfrac{\ln 20}{\ln 3} \approx 2.73$`]] },
        { id: "q-log-3", m: 3, q: [R`Datryswch $\log_3 x + \log_3 4 = 2$.`, R`Solve $\log_3 x + \log_3 4 = 2$.`], a: [["$x =$", 2.25, 0.001]],
          h: [R`Cyfunwch y logiau: $\log_3 4x = 2$.`, R`Combine the logs: $\log_3 4x = 2$.`], s: [[R`$\log_3 4x = 2$`, R`$4x = 3^2 = 9$`, R`$x = \dfrac{9}{4} = 2.25$`], [R`$\log_3 4x = 2$`, R`$4x = 3^2 = 9$`, R`$x = \dfrac{9}{4} = 2.25$`]] },
        { id: "q-log-4", m: 2, q: [R`Mae poblogaeth bacteria yn $N = 200e^{0.3t}$ ar ôl $t$ awr. Darganfyddwch $N$ pan fo $t = 5$, i'r cyfanrif agosaf.`, R`A bacteria population is $N = 200e^{0.3t}$ after $t$ hours. Find $N$ when $t = 5$, to the nearest whole number.`], a: [["$N =$", 896, 0.5]],
          h: [R`Amnewidiwch $t = 5$: $200e^{1.5}$.`, R`Substitute $t = 5$: $200e^{1.5}$.`], s: [[R`$N = 200e^{1.5} \approx 896.3$`, R`$N \approx 896$`], [R`$N = 200e^{1.5} \approx 896.3$`, R`$N \approx 896$`]] }
      ],
      c: [
        [R`$\log a + \log b$`, R`$\log a + \log b$`, R`$\log ab$`, R`$\log ab$`],
        [R`$\log a^k$`, R`$\log a^k$`, R`$k\log a$`, R`$k\log a$`],
        [R`$\ln e$`, R`$\ln e$`, R`$1$`, R`$1$`],
        [R`Datrys $a^x = b$`, R`Solve $a^x = b$`, R`$x = \dfrac{\ln b}{\ln a}$`, R`$x = \dfrac{\ln b}{\ln a}$`]
      ]
    },
    {
      id: "differentiation", cy: "Differu", en: "Differentiation",
      n: [
        [R`**Y rheol sylfaenol:** os yw $y = ax^n$, yna $\dfrac{dy}{dx} = nax^{n-1}$, ar gyfer unrhyw bŵer $n$.`, R`**The basic rule:** if $y = ax^n$, then $\dfrac{dy}{dx} = nax^{n-1}$, for any power $n$.`],
        [R`Mae $\dfrac{dy}{dx}$ yn rhoi **graddiant** y gromlin. **Tangiad:** $y - y_1 = m(x - x_1)$. **Normal:** graddiant $-\dfrac{1}{m}$.`, R`$\dfrac{dy}{dx}$ gives the **gradient** of the curve. **Tangent:** $y - y_1 = m(x - x_1)$. **Normal:** gradient $-\dfrac{1}{m}$.`],
        [R`**Pwyntiau arhosol:** $\dfrac{dy}{dx} = 0$. Os yw $\dfrac{d^2y}{dx^2} < 0$: macsimwm; os yw $\dfrac{d^2y}{dx^2} > 0$: minimwm.`, R`**Stationary points:** $\dfrac{dy}{dx} = 0$. If $\dfrac{d^2y}{dx^2} < 0$: maximum; if $\dfrac{d^2y}{dx^2} > 0$: minimum.`],
        [R`Ysgrifennwch israddau fel pwerau cyn differu: $\sqrt{x} = x^{1/2}$.`, R`Write roots as powers before differentiating: $\sqrt{x} = x^{1/2}$.`]
      ],
      q: [
        { id: "q-diff-1", m: 3, q: [R`O wybod bod $y = 4x^3 - 2x^2 + 7x - 1$, darganfyddwch werth $\dfrac{dy}{dx}$ pan fo $x = 2$.`, R`Given that $y = 4x^3 - 2x^2 + 7x - 1$, find the value of $\dfrac{dy}{dx}$ when $x = 2$.`], a: [[R`$\dfrac{dy}{dx} =$`, 47]],
          h: [R`Differwch bob term ar wahân, yna amnewidiwch $x = 2$.`, R`Differentiate each term separately, then substitute $x = 2$.`],
          s: [[R`$\dfrac{dy}{dx} = 12x^2 - 4x + 7$`, R`$12(4) - 8 + 7 = 47$`], [R`$\dfrac{dy}{dx} = 12x^2 - 4x + 7$`, R`$12(4) - 8 + 7 = 47$`]] },
        { id: "q-diff-2", m: 4, q: [R`Darganfyddwch hafaliad y tangiad i $y = x^2 - 3x$ ar y pwynt lle mae $x = 5$, yn y ffurf $y = mx + c$.`, R`Find the equation of the tangent to $y = x^2 - 3x$ at the point where $x = 5$, in the form $y = mx + c$.`], a: [["$m =$", 7], ["$c =$", -25]],
          h: [R`Darganfyddwch y graddiant a chyfesuryn-$y$ y pwynt yn gyntaf.`, R`First find the gradient and the $y$-coordinate of the point.`],
          s: [[R`$\dfrac{dy}{dx} = 2x - 3 = 7$ pan fo $x = 5$`, R`$y = 25 - 15 = 10$`, R`$y - 10 = 7(x - 5) \Rightarrow y = 7x - 25$`], [R`$\dfrac{dy}{dx} = 2x - 3 = 7$ when $x = 5$`, R`$y = 25 - 15 = 10$`, R`$y - 10 = 7(x - 5) \Rightarrow y = 7x - 25$`]] },
        { id: "q-diff-3", m: 4, q: [R`Darganfyddwch gyfesurynnau-$x$ pwyntiau arhosol $y = x^3 - 3x^2 - 9x + 2$.`, R`Find the $x$-coordinates of the stationary points of $y = x^3 - 3x^2 - 9x + 2$.`], a: [["$x =$", 3], ["$x =$", -1]], u: 1,
          h: [R`Gosodwch $\dfrac{dy}{dx} = 0$ a ffactoriwch.`, R`Set $\dfrac{dy}{dx} = 0$ and factorise.`],
          s: [[R`$3x^2 - 6x - 9 = 0 \Rightarrow x^2 - 2x - 3 = 0$`, R`$(x - 3)(x + 1) = 0$, felly $x = 3$ neu $x = -1$`], [R`$3x^2 - 6x - 9 = 0 \Rightarrow x^2 - 2x - 3 = 0$`, R`$(x - 3)(x + 1) = 0$, so $x = 3$ or $x = -1$`]] },
        { id: "q-diff-4", m: 3, q: [R`Ar gyfer $y = x^3 - 3x^2 - 9x + 2$, darganfyddwch gyfesuryn-$y$ y pwynt macsimwm.`, R`For $y = x^3 - 3x^2 - 9x + 2$, find the $y$-coordinate of the maximum point.`], a: [["$y =$", 7]],
          h: [R`Defnyddiwch $\dfrac{d^2y}{dx^2}$ i ddewis pa bwynt yw'r macsimwm.`, R`Use $\dfrac{d^2y}{dx^2}$ to decide which point is the maximum.`],
          s: [[R`$\dfrac{d^2y}{dx^2} = 6x - 6 = -12 < 0$ pan fo $x = -1$: macsimwm`, R`$y = -1 - 3 + 9 + 2 = 7$`], [R`$\dfrac{d^2y}{dx^2} = 6x - 6 = -12 < 0$ when $x = -1$: maximum`, R`$y = -1 - 3 + 9 + 2 = 7$`]] },
        { id: "q-diff-5", m: 3, q: [R`O wybod bod $y = 6\sqrt{x}$, darganfyddwch werth $\dfrac{dy}{dx}$ pan fo $x = 9$.`, R`Given that $y = 6\sqrt{x}$, find the value of $\dfrac{dy}{dx}$ when $x = 9$.`], a: [[R`$\dfrac{dy}{dx} =$`, 1]],
          h: [R`Ysgrifennwch $6\sqrt{x}$ fel $6x^{1/2}$.`, R`Write $6\sqrt{x}$ as $6x^{1/2}$.`],
          s: [[R`$\dfrac{dy}{dx} = 3x^{-1/2} = \dfrac{3}{\sqrt{x}}$`, R`$\dfrac{3}{3} = 1$`], [R`$\dfrac{dy}{dx} = 3x^{-1/2} = \dfrac{3}{\sqrt{x}}$`, R`$\dfrac{3}{3} = 1$`]] }
      ],
      c: [
        [R`Differwch $ax^n$`, R`Differentiate $ax^n$`, R`$nax^{n-1}$`, R`$nax^{n-1}$`],
        ["Pwynt arhosol", "Stationary point", R`$\dfrac{dy}{dx} = 0$`, R`$\dfrac{dy}{dx} = 0$`],
        [R`$\dfrac{d^2y}{dx^2} < 0$`, R`$\dfrac{d^2y}{dx^2} < 0$`, "Pwynt macsimwm", "Maximum point"],
        ["Graddiant y normal", "Gradient of the normal", R`$-\dfrac{1}{m}$`, R`$-\dfrac{1}{m}$`]
      ]
    },
    {
      id: "integration", cy: "Integru", en: "Integration",
      n: [
        [R`$\displaystyle\int ax^n \, dx = \dfrac{ax^{n+1}}{n+1} + c$, ar gyfer $n \neq -1$. Peidiwch ag anghofio $+\,c$.`, R`$\displaystyle\int ax^n \, dx = \dfrac{ax^{n+1}}{n+1} + c$, for $n \neq -1$. Don't forget $+\,c$.`],
        [R`**Integryn pendant:** $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$.`, R`**Definite integral:** $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$.`],
        [R`Mae'r integryn yn rhoi'r arwynebedd rhwng y gromlin a'r echelin-$x$, ond mae arwynebedd o dan yr echelin yn cyfrif yn negatif.`, R`The integral gives the area between the curve and the $x$-axis, but area below the axis counts as negative.`]
      ],
      q: [
        { id: "q-int-1", m: 3, q: [R`Enrhifwch $\displaystyle\int_1^3 (3x^2 + 2x)\,dx$.`, R`Evaluate $\displaystyle\int_1^3 (3x^2 + 2x)\,dx$.`], a: [["", 34]],
          h: [R`Integrwch i gael $x^3 + x^2$, yna amnewidiwch y terfannau.`, R`Integrate to get $x^3 + x^2$, then substitute the limits.`],
          s: [[R`$[x^3 + x^2]_1^3 = 36 - 2 = 34$`], [R`$[x^3 + x^2]_1^3 = 36 - 2 = 34$`]] },
        { id: "q-int-2", m: 5, q: [R`Darganfyddwch arwynebedd y rhanbarth sydd wedi'i ffinio gan $y = 4x - x^2$ a'r echelin-$x$. Gallwch roi ffracsiwn, e.e. 7/2.`, R`Find the area of the region bounded by $y = 4x - x^2$ and the $x$-axis. You can give a fraction, e.g. 7/2.`], a: [["", 32 / 3, 0.005]],
          h: [R`Darganfyddwch lle mae'r gromlin yn croesi'r echelin-$x$.`, R`Find where the curve crosses the $x$-axis.`],
          s: [[R`$x(4 - x) = 0 \Rightarrow x = 0, 4$`, R`$\left[2x^2 - \dfrac{x^3}{3}\right]_0^4 = 32 - \dfrac{64}{3} = \dfrac{32}{3}$`], [R`$x(4 - x) = 0 \Rightarrow x = 0, 4$`, R`$\left[2x^2 - \dfrac{x^3}{3}\right]_0^4 = 32 - \dfrac{64}{3} = \dfrac{32}{3}$`]] },
        { id: "q-int-3", m: 4, q: [R`Mae gan gromlin y graddiant $\dfrac{dy}{dx} = 6x^2 - 4$ ac mae'n mynd trwy $(1, 5)$. Darganfyddwch $y$ pan fo $x = 2$.`, R`A curve has gradient $\dfrac{dy}{dx} = 6x^2 - 4$ and passes through $(1, 5)$. Find $y$ when $x = 2$.`], a: [["$y =$", 15]],
          h: [R`Integrwch, yna defnyddiwch $(1, 5)$ i ddarganfod $c$.`, R`Integrate, then use $(1, 5)$ to find $c$.`],
          s: [[R`$y = 2x^3 - 4x + c$; $\;2 - 4 + c = 5 \Rightarrow c = 7$`, R`$y(2) = 16 - 8 + 7 = 15$`], [R`$y = 2x^3 - 4x + c$; $\;2 - 4 + c = 5 \Rightarrow c = 7$`, R`$y(2) = 16 - 8 + 7 = 15$`]] },
        { id: "q-int-4", m: 3, q: [R`Enrhifwch $\displaystyle\int_1^4 \dfrac{3}{\sqrt{x}}\,dx$.`, R`Evaluate $\displaystyle\int_1^4 \dfrac{3}{\sqrt{x}}\,dx$.`], a: [["", 6]],
          h: [R`Ysgrifennwch $\dfrac{3}{\sqrt{x}}$ fel $3x^{-1/2}$.`, R`Write $\dfrac{3}{\sqrt{x}}$ as $3x^{-1/2}$.`],
          s: [[R`$\displaystyle\int 3x^{-1/2}\,dx = 6\sqrt{x}$`, R`$12 - 6 = 6$`], [R`$\displaystyle\int 3x^{-1/2}\,dx = 6\sqrt{x}$`, R`$12 - 6 = 6$`]] },
        { id: "q-int-5", m: 3, q: [R`Enrhifwch $\displaystyle\int_0^2 (x^3 - 2x)\,dx$. Pam nad yw hyn yn rhoi'r arwynebedd?`, R`Evaluate $\displaystyle\int_0^2 (x^3 - 2x)\,dx$. Why doesn't this give the area?`], a: [["", 0]],
          h: [R`Ble mae'r gromlin o dan yr echelin-$x$ rhwng $0$ a $2$?`, R`Where is the curve below the $x$-axis between $0$ and $2$?`],
          s: [[R`$\left[\dfrac{x^4}{4} - x^2\right]_0^2 = 0$`, R`Mae'r gromlin o dan yr echelin ar gyfer $0 < x < \sqrt{2}$ ac uwch ei phen ar gyfer $\sqrt{2} < x < 2$, felly mae'r rhannau'n canslo.`], [R`$\left[\dfrac{x^4}{4} - x^2\right]_0^2 = 0$`, R`The curve is below the axis for $0 < x < \sqrt{2}$ and above it for $\sqrt{2} < x < 2$, so the parts cancel.`]] }
      ],
      c: [
        [R`Integrwch $ax^n$`, R`Integrate $ax^n$`, R`$\dfrac{ax^{n+1}}{n+1} + c$`, R`$\dfrac{ax^{n+1}}{n+1} + c$`],
        [R`$\displaystyle\int_a^b f(x)\,dx$`, R`$\displaystyle\int_a^b f(x)\,dx$`, R`$F(b) - F(a)$`, R`$F(b) - F(a)$`],
        ["Arwynebedd o dan yr echelin-$x$", "Area below the $x$-axis", "Mae'r integryn yn negatif", "The integral is negative"]
      ]
    },
    {
      id: "vectors2d", cy: "Fectorau", en: "Vectors",
      n: [
        [R`Mae $a\mathbf{i} + b\mathbf{j}$ yn golygu $a$ i'r dde a $b$ i fyny. Maint $= \sqrt{a^2 + b^2}$.`, R`$a\mathbf{i} + b\mathbf{j}$ means $a$ right and $b$ up. Magnitude $= \sqrt{a^2 + b^2}$.`],
        [R`$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$, lle mae $\mathbf{a}$ a $\mathbf{b}$ yn fectorau safle.`, R`$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$, where $\mathbf{a}$ and $\mathbf{b}$ are position vectors.`],
        [R`Pwynt sy'n rhannu $AB$ yn y gymhareb $m : n$: $\mathbf{a} + \dfrac{m}{m + n}\overrightarrow{AB}$.`, R`Point dividing $AB$ in the ratio $m : n$: $\mathbf{a} + \dfrac{m}{m + n}\overrightarrow{AB}$.`]
      ],
      q: [
        { id: "q-vec-1", m: 1, q: [R`Darganfyddwch faint y fector $3\mathbf{i} + 4\mathbf{j}$.`, R`Find the magnitude of the vector $3\mathbf{i} + 4\mathbf{j}$.`], a: [["", 5]],
          h: [R`$\sqrt{3^2 + 4^2}$`, R`$\sqrt{3^2 + 4^2}$`], s: [[R`$\sqrt{9 + 16} = 5$`], [R`$\sqrt{9 + 16} = 5$`]] },
        { id: "q-vec-2", m: 2, q: [R`Mae gan $A$ a $B$ fectorau safle $\mathbf{i} + 2\mathbf{j}$ a $7\mathbf{i} + 10\mathbf{j}$. Darganfyddwch $|\overrightarrow{AB}|$.`, R`$A$ and $B$ have position vectors $\mathbf{i} + 2\mathbf{j}$ and $7\mathbf{i} + 10\mathbf{j}$. Find $|\overrightarrow{AB}|$.`], a: [["", 10]],
          h: [R`$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$`, R`$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$`], s: [[R`$\overrightarrow{AB} = 6\mathbf{i} + 8\mathbf{j}$`, R`$|\overrightarrow{AB}| = \sqrt{36 + 64} = 10$`], [R`$\overrightarrow{AB} = 6\mathbf{i} + 8\mathbf{j}$`, R`$|\overrightarrow{AB}| = \sqrt{36 + 64} = 10$`]] },
        { id: "q-vec-3", m: 3, q: [R`Gan ddefnyddio'r un $A$ a $B$, mae $P$ yn rhannu $AB$ yn y gymhareb $1 : 3$. Darganfyddwch fector safle $P$ fel $p\mathbf{i} + q\mathbf{j}$.`, R`Using the same $A$ and $B$, $P$ divides $AB$ in the ratio $1 : 3$. Find the position vector of $P$ as $p\mathbf{i} + q\mathbf{j}$.`], a: [["$p =$", 2.5, 0.001], ["$q =$", 4]],
          h: [R`$P$ yw $\tfrac{1}{4}$ o'r ffordd o $A$ i $B$.`, R`$P$ is $\tfrac{1}{4}$ of the way from $A$ to $B$.`],
          s: [[R`$\mathbf{p} = (\mathbf{i} + 2\mathbf{j}) + \tfrac{1}{4}(6\mathbf{i} + 8\mathbf{j})$`, R`$= 2.5\mathbf{i} + 4\mathbf{j}$`], [R`$\mathbf{p} = (\mathbf{i} + 2\mathbf{j}) + \tfrac{1}{4}(6\mathbf{i} + 8\mathbf{j})$`, R`$= 2.5\mathbf{i} + 4\mathbf{j}$`]] }
      ],
      c: [
        [R`Maint $a\mathbf{i} + b\mathbf{j}$`, R`Magnitude of $a\mathbf{i} + b\mathbf{j}$`, R`$\sqrt{a^2 + b^2}$`, R`$\sqrt{a^2 + b^2}$`],
        [R`$\overrightarrow{AB}$`, R`$\overrightarrow{AB}$`, R`$\mathbf{b} - \mathbf{a}$`, R`$\mathbf{b} - \mathbf{a}$`]
      ]
    }
  ]
});
