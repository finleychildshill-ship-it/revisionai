// Maths AS Unit 1 (Pure A): guided practice top-up to six, ten flashcards per topic, and five diagram/data
// questions per topic for the bank. Welsh is a first draft: check before sharing widely.
(() => {
  const R = String.raw;
  const T = (id) => (window.UNITS || []).flatMap((u) => u.topics).find((t) => t.id === id);
  const GR = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const mc = (d, m, q, o, s, h, extra) => Object.assign({ d, m, q, o, k: 0, s, h }, extra || {});
  const P = (id, o) => { const t = T(id); if (!t) return;
    (o.q || []).forEach((q, i) => t.q.push(Object.assign({ id: `q-x-${id}-${i + 1}` }, q)));
    if (o.c) t.c = o.c;
    window.BANK_ADD(id, (o.d || []).map((q, i) => Object.assign({ id: `${id}~data-${i + 1}`, ty: "data" }, q)));
  };

  P("proof", {
    q: [
      { m: 1, q: [R`Pa rif sy'n wrthenghraifft i'r gosodiad "mae pob rhif cysefin yn odrif"?`, R`Which number is a counter-example to the statement "every prime number is odd"?`], o: [["2", "2"], ["9", "9"], ["15", "15"], ["1", "1"]], k: 0,
        h: [R`Mae angen rhif sy'n gysefin **ac** yn eilrif.`, R`You need a number that is prime **and** even.`], s: [[R`Mae $2$ yn gysefin ac yn eilrif, felly mae'r gosodiad yn anwir.`], [R`$2$ is prime and even, so the statement is false.`]] },
      { m: 2, q: [R`Mae dau odrif yn cael eu hysgrifennu fel $2m + 1$ a $2n + 1$. Beth yw eu swm, wedi'i ysgrifennu fel $2k$, lle $k = \ldots$?`, R`Two odd numbers are written as $2m + 1$ and $2n + 1$. What is their sum, written as $2k$, where $k = \ldots$?`],
        o: [[R`$m + n + 1$`, R`$m + n + 1$`], [R`$m + n$`, R`$m + n$`], [R`$2m + 2n$`, R`$2m + 2n$`], [R`$mn + 1$`, R`$mn + 1$`]], k: 0,
        h: [R`Adiwch nhw a thynnwch ffactor $2$ allan.`, R`Add them and take out a factor of $2$.`], s: [R`$(2m + 1) + (2n + 1) = 2m + 2n + 2 = 2(m + n + 1)$`, [R`Felly mae swm dau odrif bob amser yn eilrif.`, R`So the sum of two odd numbers is always even.`]] },
      { m: 2, q: [R`Mae Euler wedi sylwi bod $n^2 + n + 41$ yn gysefin ar gyfer $n = 0, 1, 2, \ldots$ Beth yw'r gwerth positif lleiaf o $n$ sy'n wrthenghraifft?`, R`Euler noticed that $n^2 + n + 41$ is prime for $n = 0, 1, 2, \ldots$ What is the smallest positive value of $n$ that is a counter-example?`], a: [["$n =$", 40, 0.01]],
        h: [R`Rhowch gynnig ar $n = 40$: ffactoriwch y canlyniad.`, R`Try $n = 40$: factorise the result.`], s: [R`$40^2 + 40 + 41 = 40(40 + 1) + 41 = 41 \times 41 = 1681$`, [R`Nid yw $1681 = 41^2$ yn gysefin. (Mae pob $n$ llai yn rhoi rhif cysefin.)`, R`$1681 = 41^2$ is not prime. (Every smaller $n$ gives a prime.)`]] }
    ],
    c: [
      ["Prawf drwy ddidyniad", "Proof by deduction", "Dechrau o ffeithiau neu ddiffiniadau hysbys a defnyddio camau rhesymegol i gyrraedd y casgliad.", "Start from known facts or definitions and use logical steps to reach the conclusion."],
      ["Prawf drwy ddihysbyddu", "Proof by exhaustion", "Rhannu'r sefyllfa'n achosion sy'n cwmpasu pob posibilrwydd, a phrofi pob achos.", "Split the situation into cases that cover every possibility, and prove each case."],
      ["Gwrthbrofi drwy wrthenghraifft", "Disproof by counter-example", "Un enghraifft lle mae'r gosodiad yn anwir yn ddigon i ddangos nad yw'n wir bob amser.", "One example where the statement is false is enough to show it is not always true."],
      ["Ffurf gyffredinol eilrif ac odrif", "General form of even and odd numbers", R`Eilrif: $2n$. Odrif: $2n + 1$, lle $n$ yn gyfanrif.`, R`Even: $2n$. Odd: $2n + 1$, where $n$ is an integer.`],
      ["Cyfanrifau olynol", "Consecutive integers", R`$n$, $n + 1$, $n + 2$, ...`, R`$n$, $n + 1$, $n + 2$, ...`],
      ["Rhif cymarebol", "Rational number", R`Rhif y gellir ei ysgrifennu fel $\dfrac{a}{b}$, lle $a$ a $b$ yn gyfanrifau a $b \neq 0$.`, R`A number that can be written as $\dfrac{a}{b}$, where $a$ and $b$ are integers and $b \neq 0$.`],
      [R`Y symbol $\Rightarrow$`, R`The symbol $\Rightarrow$`, R`"Yn arwain at": os yw'r cyntaf yn wir, mae'r ail yn wir.`, R`"Implies": if the first is true, the second is true.`],
      [R`Y symbol $\Leftrightarrow$`, R`The symbol $\Leftrightarrow$`, R`"Os a dim ond os": mae'r ddau'n arwain at ei gilydd.`, R`"If and only if": each implies the other.`],
      ["Sgwâr odrif", "Square of an odd number", R`$(2n + 1)^2 = 4n^2 + 4n + 1 = 2(2n^2 + 2n) + 1$, felly mae'n odrif.`, R`$(2n + 1)^2 = 4n^2 + 4n + 1 = 2(2n^2 + 2n) + 1$, so it is odd.`],
      ["Gwirio rhai enghreifftiau", "Checking a few examples", "Nid yw'n brawf: mae'n dangos patrwm, ond gall gwrthenghraifft fod yn rhywle arall.", "It isn't a proof: it shows a pattern, but a counter-example could be somewhere else."]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r tabl yn dangos $n^3 - n$ ar gyfer $n = 2$ i $6$. Beth yw'r cyfanrif mwyaf sy'n rhannu pob gwerth yn y tabl?`, R`The table shows $n^3 - n$ for $n = 2$ to $6$. What is the largest integer that divides every value in the table?`],
        tbl: { h: [R`$n$`, "2", "3", "4", "5", "6"], r: [[R`$n^3 - n$`, "6", "24", "60", "120", "210"]] }, a: [["", 6, 0.01]],
        h: [R`Ffactoriwch: $n^3 - n = (n - 1)n(n + 1)$.`, R`Factorise: $n^3 - n = (n - 1)n(n + 1)$.`], s: [R`$n^3 - n = (n - 1)n(n + 1)$`, [R`Tri chyfanrif olynol: mae un yn eilrif ac mae un yn lluosrif o $3$, felly mae $6$ bob amser yn ffactor.`, R`Three consecutive integers: one is even and one is a multiple of $3$, so $6$ is always a factor.`]] },
      mc(1, 1, [R`Mae'r tabl yn dangos digid olaf $n^2$ ar gyfer pob digid olaf posibl o $n$. Pa ddigid **na all fod** yn ddigid olaf rhif sgwâr?`, R`The table shows the last digit of $n^2$ for every possible last digit of $n$. Which digit **cannot** be the last digit of a square number?`],
        [["7", "7"], ["6", "6"], ["5", "5"], ["1", "1"]], [[R`Y digidau olaf posibl yw $0, 1, 4, 5, 6, 9$. Nid yw $7$ yn eu plith. Prawf drwy ddihysbyddu yw hwn: rydym wedi gwirio pob achos.`, R`The possible last digits are $0, 1, 4, 5, 6, 9$. $7$ is not among them. This is proof by exhaustion: every case has been checked.`]], [R`Edrychwch ar yr ail res.`, R`Look at the second row.`],
        { tbl: { h: [R`Digid olaf $n$ / last digit of $n$`, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], r: [[R`Digid olaf $n^2$ / last digit of $n^2$`, "0", "1", "4", "9", "6", "5", "6", "9", "4", "1"]] } }),
      mc(2, 1, [R`Mae'r graff yn dangos $y = x^2$ ac $y = 2x$. Pa werth sy'n wrthenghraifft i "mae $x^2 > 2x$ ar gyfer pob $x > 0$"?`, R`The graph shows $y = x^2$ and $y = 2x$. Which value is a counter-example to "$x^2 > 2x$ for all $x > 0$"?`],
        [[R`$x = 1$`, R`$x = 1$`], [R`$x = 3$`, R`$x = 3$`], [R`$x = -1$`, R`$x = -1$`], [R`$x = 2.5$`, R`$x = 2.5$`]],
        [[R`Rhwng $x = 0$ ac $x = 2$ mae'r llinell uwchben y gromlin. Ar $x = 1$: $1^2 = 1$ ond $2 \times 1 = 2$, felly mae $x^2 < 2x$. (Nid yw $x = -1$ yn bositif.)`, R`Between $x = 0$ and $x = 2$ the line is above the curve. At $x = 1$: $1^2 = 1$ but $2 \times 1 = 2$, so $x^2 < 2x$. (Note $x = -1$ isn't positive.)`]], [R`Ble mae'r llinell yn uwch na'r gromlin?`, R`Where is the line higher than the curve?`],
        { g: GR({ x: [-1, 3.5], y: [-1, 9], xt: 1, yt: 2, fns: [{ f: (x) => x * x, from: -1, to: 3, c: 0 }, { f: (x) => 2 * x, from: -0.5, to: 3.5, c: 1 }], txt: [[2.85, 8.6, "y = x²", 0], [3.4, 5.8, "y = 2x", 1, "end"]], pts: [[0, 0, "", 9], [2, 4, "(2, 4)", 9]] }) }),
      mc(1, 1, [R`Mae'r tabl yn dangos $n^2$ ar gyfer tri math o gyfanrif. Pa weddill sy'n bosibl wrth rannu rhif sgwâr â $3$?`, R`The table shows $n^2$ for three kinds of integer. Which remainders are possible when a square number is divided by $3$?`],
        [[R`$0$ neu $1$ yn unig`, R`$0$ or $1$ only`], [R`$0$, $1$ neu $2$`, R`$0$, $1$ or $2$`], [R`$1$ yn unig`, R`$1$ only`], [R`$0$ neu $2$ yn unig`, R`$0$ or $2$ only`]],
        [[R`Mae pob cyfanrif yn un o'r tri math, a'r gweddill bob tro yw $0$ neu $1$. Ni all rhif sgwâr adael gweddill $2$.`, R`Every integer is one of the three kinds, and the remainder each time is $0$ or $1$. A square number can never leave remainder $2$.`]], [R`Edrychwch ar y golofn olaf.`, R`Look at the last column.`],
        { tbl: { h: [R`$n$`, R`$n^2$`, ["$n^2 \\div 3$: gweddill", "$n^2 \\div 3$: remainder"]], r: [[R`$3k$`, R`$9k^2 = 3(3k^2)$`, "0"], [R`$3k + 1$`, R`$9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$`, "1"], [R`$3k + 2$`, R`$9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$`, "1"]] } }),
      { d: 2, m: 1, q: [R`Mae'r graff yn dangos $2^n$ (glas) ac $n^2$ (coch) ar gyfer $n = 1$ i $6$. Ar gyfer pa werth o $n$ yn y graff mae $2^n < n^2$?`, R`The graph shows $2^n$ (blue) and $n^2$ (red) for $n = 1$ to $6$. For which value of $n$ in the graph is $2^n < n^2$?`],
        g: GR({ x: [0, 6.6], y: [0, 70], xt: 1, yt: 10, xl: "n", yl: "", pts: [1, 2, 3, 4, 5, 6].map((n) => [n, 2 ** n, "", 0]).concat([1, 2, 3, 4, 5, 6].map((n) => [n + 0.12, n * n, "", 1])), txt: [[5.4, 66, "2ⁿ", 0], [5.6, 30, "n²", 1]] }),
        a: [["$n =$", 3, 0.01]], h: [R`Cymharwch y ddau bwynt ar bob $n$.`, R`Compare the two points at each $n$.`], s: [R`$n = 3$: $2^3 = 8 < 9 = 3^2$`, [R`Ar $n = 2$ a $4$ maen nhw'n hafal; ar $n = 5, 6$ mae $2^n$ yn fwy.`, R`At $n = 2$ and $4$ they are equal; at $n = 5, 6$, $2^n$ is bigger.`]] }
    ]
  });

  P("surds", {
    q: [
      { m: 2, q: [R`Ysgrifennwch $\sqrt{75}$ yn y ffurf $a\sqrt{3}$.`, R`Write $\sqrt{75}$ in the form $a\sqrt{3}$.`], a: [["$a =$", 5, 0.01]], h: [R`$75 = 25 \times 3$`, R`$75 = 25 \times 3$`], s: [R`$\sqrt{75} = \sqrt{25}\sqrt{3} = 5\sqrt{3}$`] },
      { m: 2, q: [R`Rhesymolwch yr enwadur: $\dfrac{6}{\sqrt{3}} = k\sqrt{3}$. Darganfyddwch $k$.`, R`Rationalise the denominator: $\dfrac{6}{\sqrt{3}} = k\sqrt{3}$. Find $k$.`], a: [["$k =$", 2, 0.01]], h: [R`Lluoswch y top a'r gwaelod â $\sqrt{3}$.`, R`Multiply top and bottom by $\sqrt{3}$.`], s: [R`$\dfrac{6}{\sqrt{3}} \times \dfrac{\sqrt{3}}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$`] },
      { m: 3, q: [R`Ysgrifennwch $\dfrac{2 + \sqrt{3}}{2 - \sqrt{3}}$ yn y ffurf $a + b\sqrt{3}$.`, R`Write $\dfrac{2 + \sqrt{3}}{2 - \sqrt{3}}$ in the form $a + b\sqrt{3}$.`], a: [["$a =$", 7, 0.01], ["$b =$", 4, 0.01]],
        h: [R`Lluoswch y top a'r gwaelod â $2 + \sqrt{3}$.`, R`Multiply top and bottom by $2 + \sqrt{3}$.`], s: [R`Enwadur / denominator: $(2 - \sqrt{3})(2 + \sqrt{3}) = 4 - 3 = 1$`, R`Rhifiadur / numerator: $(2 + \sqrt{3})^2 = 4 + 4\sqrt{3} + 3 = 7 + 4\sqrt{3}$`] }
    ],
    c: [
      ["Lluosi pwerau", "Multiplying powers", R`$a^m \times a^n = a^{m + n}$`, R`$a^m \times a^n = a^{m + n}$`],
      ["Rhannu pwerau", "Dividing powers", R`$a^m \div a^n = a^{m - n}$`, R`$a^m \div a^n = a^{m - n}$`],
      ["Pŵer o bŵer", "Power of a power", R`$(a^m)^n = a^{mn}$`, R`$(a^m)^n = a^{mn}$`],
      ["Indecs sero", "Zero index", R`$a^0 = 1$ (ar gyfer $a \neq 0$)`, R`$a^0 = 1$ (for $a \neq 0$)`],
      ["Indecs negatif", "Negative index", R`$a^{-n} = \dfrac{1}{a^n}$`, R`$a^{-n} = \dfrac{1}{a^n}$`],
      ["Indecs ffracsiynol", "Fractional index", R`$a^{\frac{1}{n}} = \sqrt[n]{a}$ ac $a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m$`, R`$a^{\frac{1}{n}} = \sqrt[n]{a}$ and $a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m$`],
      ["Lluosi swrdiau", "Multiplying surds", R`$\sqrt{ab} = \sqrt{a}\sqrt{b}$, e.e. $\sqrt{12} = 2\sqrt{3}$`, R`$\sqrt{ab} = \sqrt{a}\sqrt{b}$, e.g. $\sqrt{12} = 2\sqrt{3}$`],
      ["Rhesymoli $\\dfrac{1}{\\sqrt{a}}$", "Rationalising $\\dfrac{1}{\\sqrt{a}}$", R`Lluosi top a gwaelod â $\sqrt{a}$: $\dfrac{\sqrt{a}}{a}$`, R`Multiply top and bottom by $\sqrt{a}$: $\dfrac{\sqrt{a}}{a}$`],
      ["Rhesymoli $\\dfrac{1}{a + \\sqrt{b}}$", "Rationalising $\\dfrac{1}{a + \\sqrt{b}}$", R`Lluosi top a gwaelod â'r cyfiau $a - \sqrt{b}$, gan fod $(a + \sqrt{b})(a - \sqrt{b}) = a^2 - b$.`, R`Multiply top and bottom by the conjugate $a - \sqrt{b}$, since $(a + \sqrt{b})(a - \sqrt{b}) = a^2 - b$.`],
      ["Adio swrdiau", "Adding surds", R`Dim ond swrdiau tebyg: $3\sqrt{2} + 5\sqrt{2} = 8\sqrt{2}$. Nid yw $\sqrt{2} + \sqrt{3}$ yn symleiddio.`, R`Only like surds: $3\sqrt{2} + 5\sqrt{2} = 8\sqrt{2}$. $\sqrt{2} + \sqrt{3}$ doesn't simplify.`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae gan driongl ongl sgwâr ochrau byr $\sqrt{2}$ cm a $\sqrt{7}$ cm. Darganfyddwch hyd yr hypotenws.`, R`A right-angled triangle has shorter sides $\sqrt{2}$ cm and $\sqrt{7}$ cm. Find the length of the hypotenuse.`],
        g: { x: [-0.4, 3.6], y: [-0.5, 2.2], equal: 1, axes: 0, polys: [[[[0, 0], [2.65, 0], [0, 1.41]], 0, 0.15]], lines: [[0, 0.2, 0.2, 0.2, 9], [0.2, 0.2, 0.2, 0, 9]], txt: [[1.32, -0.3, "√7 cm", 9], [-0.15, 0.7, "√2 cm", 9, "end"], [1.6, 1.0, "?", 1]], fixed: 1 },
        a: [["cm", 3, 0.01]], h: [R`Pythagoras: $c^2 = a^2 + b^2$, a $(\sqrt{a})^2 = a$.`, R`Pythagoras: $c^2 = a^2 + b^2$, and $(\sqrt{a})^2 = a$.`], s: [R`$c^2 = 2 + 7 = 9 \Rightarrow c = 3$ cm`] },
      { d: 2, m: 2, q: [R`Mae gan betryal ochrau $(2 + \sqrt{3})$ cm a $(2 - \sqrt{3})$ cm. Darganfyddwch ei arwynebedd.`, R`A rectangle has sides $(2 + \sqrt{3})$ cm and $(2 - \sqrt{3})$ cm. Find its area.`],
        g: { x: [-0.8, 5.4], y: [-0.7, 1.4], equal: 1, axes: 0, polys: [[[[0, 0], [3.73, 0], [3.73, 0.8], [0, 0.8]], 0, 0.2]], txt: [[1.87, -0.35, "(2 + √3) cm", 9], [3.85, 0.4, "(2 − √3) cm", 9, "start"], [1.87, 1.15, ["(nid wrth raddfa)", "(not to scale)"], 3]], fixed: 1 },
        a: [["cm²", 1, 0.01]], h: [R`Gwahaniaeth dau sgwâr.`, R`Difference of two squares.`], s: [R`$(2 + \sqrt{3})(2 - \sqrt{3}) = 4 - 3 = 1$ cm$^2$`] },
      { d: 1, m: 2, q: [R`Arwynebedd sgwâr yw $50$ cm$^2$. Ysgrifennwch hyd ei ochr yn y ffurf $k\sqrt{2}$ cm.`, R`A square has area $50$ cm$^2$. Write its side length in the form $k\sqrt{2}$ cm.`],
        g: { x: [-0.5, 3], y: [-0.5, 2.6], equal: 1, axes: 0, polys: [[[[0, 0], [2.2, 0], [2.2, 2.2], [0, 2.2]], 0, 0.15]], txt: [[1.1, 1.1, "50 cm²", 0], [1.1, -0.3, "?", 1]], fixed: 1 },
        a: [["$k =$", 5, 0.01]], h: [R`$\sqrt{50} = \sqrt{25 \times 2}$`, R`$\sqrt{50} = \sqrt{25 \times 2}$`], s: [R`$\sqrt{50} = 5\sqrt{2}$ cm`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = 8^x$. Defnyddiwch y pwyntiau sydd wedi'u marcio i ysgrifennu gwerth $8^{\frac{2}{3}}$, ac yna cyfrifwch $8^{-\frac{2}{3}}$.`, R`The graph shows $y = 8^x$. Use the marked points to write down $8^{\frac{2}{3}}$, then calculate $8^{-\frac{2}{3}}$.`],
        g: GR({ x: [-0.4, 1.1], y: [0, 9], xt: 1, yt: 2, fns: [{ f: (x) => 8 ** x, from: -0.4, to: 1.05 }], pts: [[1 / 3, 2, "(⅓, 2)", 0], [2 / 3, 4, "(⅔, 4)", 0], [1, 8, "(1, 8)", 0]] }),
        a: [[R`$8^{\frac{2}{3}}$`, 4, 0.01], [R`$8^{-\frac{2}{3}}$`, 0.25, 0.005]], h: [R`$8^{-\frac{2}{3}} = \dfrac{1}{8^{\frac{2}{3}}}$`, R`$8^{-\frac{2}{3}} = \dfrac{1}{8^{\frac{2}{3}}}$`], s: [R`$8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4$`, R`$8^{-\frac{2}{3}} = \dfrac{1}{4} = 0.25$`] },
      { d: 2, m: 2, q: [R`Mae'r tabl yn dangos gwerthoedd $2^x$. Defnyddiwch ef i ddatrys $2^{x} = \dfrac{1}{8}$ ac $4^{y} = 2^{6}$.`, R`The table shows values of $2^x$. Use it to solve $2^{x} = \dfrac{1}{8}$ and $4^{y} = 2^{6}$.`],
        tbl: { h: [R`$x$`, "−3", "−2", "−1", "0", "1", "2", "3"], r: [[R`$2^x$`, R`$\frac{1}{8}$`, R`$\frac{1}{4}$`, R`$\frac{1}{2}$`, "1", "2", "4", "8"]] },
        a: [["$x =$", -3, 0.01], ["$y =$", 3, 0.01]], h: [R`$4^y = (2^2)^y = 2^{2y}$`, R`$4^y = (2^2)^y = 2^{2y}$`], s: [R`$2^{-3} = \dfrac{1}{8} \Rightarrow x = -3$`, R`$2^{2y} = 2^6 \Rightarrow 2y = 6 \Rightarrow y = 3$`] }
    ]
  });

  P("quadratics", {
    q: [
      { m: 3, q: [R`Mae gan yr hafaliad $x^2 + kx + 9 = 0$ wreiddiau hafal, ac mae $k > 0$. Darganfyddwch $k$.`, R`The equation $x^2 + kx + 9 = 0$ has equal roots, and $k > 0$. Find $k$.`], a: [["$k =$", 6, 0.01]],
        h: [R`Gwreiddiau hafal: $b^2 - 4ac = 0$.`, R`Equal roots: $b^2 - 4ac = 0$.`], s: [R`$k^2 - 4(1)(9) = 0 \Rightarrow k^2 = 36$`, R`$k > 0 \Rightarrow k = 6$`] }
    ],
    c: [
      ["Fformiwla'r cwadratig", "Quadratic formula", R`$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ ar gyfer $ax^2 + bx + c = 0$`, R`$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ for $ax^2 + bx + c = 0$`],
      ["Y gwahanolyn", "The discriminant", R`$b^2 - 4ac$`, R`$b^2 - 4ac$`],
      [R`$b^2 - 4ac > 0$`, R`$b^2 - 4ac > 0$`, "Dau wreiddyn real gwahanol (mae'r gromlin yn croesi'r echelin $x$ ddwywaith).", "Two distinct real roots (the curve crosses the $x$-axis twice)."],
      [R`$b^2 - 4ac = 0$`, R`$b^2 - 4ac = 0$`, "Un gwreiddyn real dwbl (mae'r gromlin yn cyffwrdd â'r echelin $x$).", "One repeated real root (the curve touches the $x$-axis)."],
      [R`$b^2 - 4ac < 0$`, R`$b^2 - 4ac < 0$`, "Dim gwreiddiau real (nid yw'r gromlin yn cwrdd â'r echelin $x$).", "No real roots (the curve doesn't meet the $x$-axis)."],
      ["Cwblhau'r sgwâr", "Completing the square", R`$x^2 + bx = \left(x + \dfrac{b}{2}\right)^2 - \left(\dfrac{b}{2}\right)^2$`, R`$x^2 + bx = \left(x + \dfrac{b}{2}\right)^2 - \left(\dfrac{b}{2}\right)^2$`],
      ["Fertig o'r ffurf sgwâr gyflawn", "Vertex from completed-square form", R`Mae gan $y = (x - p)^2 + q$ isafbwynt yn $(p, q)$.`, R`$y = (x - p)^2 + q$ has a minimum point at $(p, q)$.`],
      ["Siâp $y = ax^2 + bx + c$", "Shape of $y = ax^2 + bx + c$", R`$a > 0$: siâp U (isafbwynt). $a < 0$: siâp ∩ (uchafbwynt).`, R`$a > 0$: U-shape (minimum). $a < 0$: ∩-shape (maximum).`],
      ["Croestoriad $y$ cwadratig", "$y$-intercept of a quadratic", R`$(0, c)$: rhowch $x = 0$.`, R`$(0, c)$: put $x = 0$.`],
      ["Gwreiddiau o'r ffurf ffactoriedig", "Roots from factorised form", R`Mae gan $(x - p)(x - q) = 0$ wreiddiau $x = p$ ac $x = q$.`, R`$(x - p)(x - q) = 0$ has roots $x = p$ and $x = q$.`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r graff yn dangos $y = x^2 - 4x + 3$. Darllenwch wreiddiau $x^2 - 4x + 3 = 0$.`, R`The graph shows $y = x^2 - 4x + 3$. Read off the roots of $x^2 - 4x + 3 = 0$.`],
        g: GR({ x: [-1, 5], y: [-2, 8], xt: 1, yt: 2, fns: [{ f: (x) => x * x - 4 * x + 3, from: -0.8, to: 4.8 }], pts: [[1, 0, "", 1], [3, 0, "", 1]] }), a: [["$x =$", 1, 0.01], ["$x =$", 3, 0.01]], u: 1,
        h: [R`Ble mae'r gromlin yn croesi'r echelin $x$?`, R`Where does the curve cross the $x$-axis?`], s: [R`$x = 1$ ac / and $x = 3$`, R`Gwirio / check: $(x - 1)(x - 3) = x^2 - 4x + 3$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos cwadratig ag isafbwynt wedi'i farcio. Ysgrifennwch yr hafaliad yn y ffurf $y = (x - p)^2 + q$.`, R`The graph shows a quadratic with its minimum point marked. Write the equation in the form $y = (x - p)^2 + q$.`],
        g: GR({ x: [-1, 5], y: [-2, 8], xt: 1, yt: 2, fns: [{ f: (x) => (x - 2) ** 2 - 1, from: -0.8, to: 4.8 }], pts: [[2, -1, "(2, −1)", 1]] }), a: [["$p =$", 2, 0.01], ["$q =$", -1, 0.01]],
        h: [R`Yr isafbwynt yw $(p, q)$.`, R`The minimum point is $(p, q)$.`], s: [R`$y = (x - 2)^2 - 1$`] },
      mc(1, 1, [R`Mae'r graff yn dangos $y = x^2 + 2x + 5$. Beth mae'n ei ddweud am y gwahanolyn?`, R`The graph shows $y = x^2 + 2x + 5$. What does it tell you about the discriminant?`],
        [[R`$b^2 - 4ac < 0$`, R`$b^2 - 4ac < 0$`], [R`$b^2 - 4ac = 0$`, R`$b^2 - 4ac = 0$`], [R`$b^2 - 4ac > 0$`, R`$b^2 - 4ac > 0$`], ["Dim modd dweud", "You can't tell"]],
        [[R`Nid yw'r gromlin yn cwrdd â'r echelin $x$, felly dim gwreiddiau real. Gwirio: $4 - 20 = -16 < 0$.`, R`The curve doesn't meet the $x$-axis, so no real roots. Check: $4 - 20 = -16 < 0$.`]], [R`Ydy'r gromlin yn croesi'r echelin $x$?`, R`Does the curve cross the $x$-axis?`],
        { g: GR({ x: [-4, 2.5], y: [-1, 12], xt: 1, yt: 2, fns: [{ f: (x) => x * x + 2 * x + 5, from: -4, to: 2.3 }], pts: [[-1, 4, "(−1, 4)", 0]] }) }),
      { d: 2, m: 3, q: [R`Mae'r graff yn dangos cwadratig $y = x^2 + bx + c$ sy'n croesi'r echelin $x$ ar $-2$ a $4$. Darganfyddwch $b$ ac $c$.`, R`The graph shows a quadratic $y = x^2 + bx + c$ that crosses the $x$-axis at $-2$ and $4$. Find $b$ and $c$.`],
        g: GR({ x: [-3, 5], y: [-10, 8], xt: 1, yt: 2, fns: [{ f: (x) => x * x - 2 * x - 8, from: -2.9, to: 4.9 }], pts: [[-2, 0, "−2", 1], [4, 0, "4", 1], [0, -8, "(0, −8)", 0]] }), a: [["$b =$", -2, 0.01], ["$c =$", -8, 0.01]],
        h: [R`$y = (x + 2)(x - 4)$`, R`$y = (x + 2)(x - 4)$`], s: [R`$(x + 2)(x - 4) = x^2 - 2x - 8$`, R`$b = -2$, $c = -8$ (gwirio / check: croestoriad $y$ / $y$-intercept $-8$)`] },
      { d: 2, m: 2, q: [R`Uchder pêl yw $h = 20t - 5t^2$ metr ar ôl $t$ eiliad. Defnyddiwch y graff, neu gwblhau'r sgwâr, i ddarganfod yr uchder mwyaf a phryd mae'n digwydd.`, R`A ball's height is $h = 20t - 5t^2$ metres after $t$ seconds. Use the graph, or complete the square, to find the greatest height and when it happens.`],
        g: GR({ x: [0, 4.4], y: [0, 24], xt: 1, yt: 5, xl: "t / s", yl: "h / m", fns: [{ f: (t) => 20 * t - 5 * t * t, from: 0, to: 4 }], pts: [[2, 20, "", 1]] }), a: [["$h$ / m", 20, 0.05], ["$t$ / s", 2, 0.01]],
        h: [R`$20t - 5t^2 = -5(t - 2)^2 + 20$`, R`$20t - 5t^2 = -5(t - 2)^2 + 20$`], s: [R`$-5(t^2 - 4t) = -5\left[(t - 2)^2 - 4\right] = -5(t - 2)^2 + 20$`, R`Mwyaf / greatest: $h = 20$ m pan / when $t = 2$ s`] }
    ]
  });

  P("simultaneous", {
    q: [
      { m: 2, q: [R`Datryswch $x + y = 7$ ac $x - y = 1$.`, R`Solve $x + y = 7$ and $x - y = 1$.`], a: [["$x =$", 4, 0.01], ["$y =$", 3, 0.01]], h: [R`Adiwch y ddau hafaliad.`, R`Add the two equations.`], s: [R`$2x = 8 \Rightarrow x = 4$`, R`$y = 7 - 4 = 3$`] },
      { m: 2, q: [R`Datryswch yr anhafaledd $x^2 - 5x + 4 < 0$. Rhowch yr ateb yn y ffurf $a < x < b$.`, R`Solve the inequality $x^2 - 5x + 4 < 0$. Give the answer in the form $a < x < b$.`], a: [["$a =$", 1, 0.01], ["$b =$", 4, 0.01]],
        h: [R`Ffactoriwch, a brasluniwch y gromlin: mae'n negatif rhwng y gwreiddiau.`, R`Factorise, and sketch the curve: it is negative between the roots.`], s: [R`$(x - 1)(x - 4) < 0$`, R`$1 < x < 4$`] },
      { m: 4, q: [R`Datryswch $y = x + 1$ ac $x^2 + y^2 = 13$. Rhowch y ddau werth $x$.`, R`Solve $y = x + 1$ and $x^2 + y^2 = 13$. Give both values of $x$.`], a: [["$x =$", 2, 0.01], ["$x =$", -3, 0.01]], u: 1,
        h: [R`Amnewidiwch $y = x + 1$ i'r ail hafaliad.`, R`Substitute $y = x + 1$ into the second equation.`], s: [R`$x^2 + (x + 1)^2 = 13 \Rightarrow 2x^2 + 2x - 12 = 0$`, R`$x^2 + x - 6 = 0 \Rightarrow (x + 3)(x - 2) = 0$`, R`$x = 2, y = 3$ neu / or $x = -3, y = -2$`] }
    ],
    c: [
      ["Dull dileu", "Elimination method", "Lluosi'r hafaliadau fel bod gan un newidyn yr un cyfernod, yna adio neu dynnu i'w ddileu.", "Multiply the equations so one variable has the same coefficient, then add or subtract to remove it."],
      ["Dull amnewid", "Substitution method", "Gwneud un newidyn yn destun un hafaliad a'i roi yn y llall.", "Make one variable the subject of one equation and put it into the other."],
      ["Llinol a chwadratig", "Linear and quadratic", "Amnewid yr hafaliad llinol i'r un cwadratig; gall fod 0, 1 neu 2 ddatrysiad.", "Substitute the linear equation into the quadratic; there may be 0, 1 or 2 solutions."],
      ["Ystyr graffigol datrysiad", "Graphical meaning of a solution", "Y pwyntiau croestorri rhwng y ddwy linell neu gromlin.", "The points where the two lines or curves intersect."],
      ["Llinell yn dangiad i gromlin", "Line tangent to a curve", R`Ar ôl amnewid, mae gan y cwadratig wahanolyn $b^2 - 4ac = 0$.`, R`After substituting, the quadratic has discriminant $b^2 - 4ac = 0$.`],
      ["Anhafaledd cwadratig", "Quadratic inequality", "Ffactorio, braslunio'r gromlin, a darllen ble mae uwchben neu o dan yr echelin $x$.", "Factorise, sketch the curve, and read off where it is above or below the $x$-axis."],
      [R`$(x - a)(x - b) < 0$ gydag $a < b$`, R`$(x - a)(x - b) < 0$ with $a < b$`, R`$a < x < b$ (rhwng y gwreiddiau)`, R`$a < x < b$ (between the roots)`],
      [R`$(x - a)(x - b) > 0$ gydag $a < b$`, R`$(x - a)(x - b) > 0$ with $a < b$`, R`$x < a$ neu $x > b$ (y tu allan i'r gwreiddiau)`, R`$x < a$ or $x > b$ (outside the roots)`],
      ["Lluosi anhafaledd â rhif negatif", "Multiplying an inequality by a negative", "Mae'r arwydd yn troi: $-2x < 6 \\Rightarrow x > -3$.", "The sign reverses: $-2x < 6 \\Rightarrow x > -3$."],
      ["Llinell doredig neu solet", "Dashed or solid line", R`Llinell doredig ar gyfer $<$ neu $>$; llinell solet ar gyfer $\le$ neu $\ge$.`, R`Dashed line for $<$ or $>$; solid line for $\le$ or $\ge$.`]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r graff yn dangos $y = 2x - 1$ ac $y = 5 - x$. Defnyddiwch y graff i ddatrys yr hafaliadau cydamserol.`, R`The graph shows $y = 2x - 1$ and $y = 5 - x$. Use the graph to solve the simultaneous equations.`],
        g: GR({ x: [-1, 5], y: [-3, 7], xt: 1, yt: 1, fns: [{ f: (x) => 2 * x - 1, c: 0 }, { f: (x) => 5 - x, c: 1 }], pts: [[2, 3, "", 9]], txt: [[3.6, 6.6, "y = 2x − 1", 0], [0.2, 5.6, "y = 5 − x", 1, "start"]] }),
        a: [["$x =$", 2, 0.01], ["$y =$", 3, 0.01]], h: [R`Darllenwch y pwynt croestorri.`, R`Read the intersection point.`], s: [R`$(2, 3)$; gwirio / check: $2(2) - 1 = 3$, $5 - 2 = 3$`] },
      { d: 2, m: 3, q: [R`Mae'r graff yn dangos $y = x^2$ ac $y = x + 2$. Darganfyddwch werthoedd $x$ y pwyntiau croestorri, a gwiriwch yn algebraidd.`, R`The graph shows $y = x^2$ and $y = x + 2$. Find the $x$-values of the intersection points, and check algebraically.`],
        g: GR({ x: [-2.5, 3], y: [-1, 7], xt: 1, yt: 1, fns: [{ f: (x) => x * x, c: 0 }, { f: (x) => x + 2, c: 1 }], pts: [[-1, 1, "", 9], [2, 4, "", 9]] }), a: [["$x =$", -1, 0.01], ["$x =$", 2, 0.01]], u: 1,
        h: [R`$x^2 = x + 2$`, R`$x^2 = x + 2$`], s: [R`$x^2 - x - 2 = 0 \Rightarrow (x - 2)(x + 1) = 0$`, R`$x = 2$ neu / or $x = -1$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = x^2 - x - 6$, gyda'r rhan o dan yr echelin $x$ wedi'i lliwio. Datryswch $x^2 - x - 6 < 0$ yn y ffurf $a < x < b$.`, R`The graph shows $y = x^2 - x - 6$, with the part below the $x$-axis shaded. Solve $x^2 - x - 6 < 0$ in the form $a < x < b$.`],
        g: GR({ x: [-3.5, 4.5], y: [-7, 7], xt: 1, yt: 2, fns: [{ f: (x) => x * x - x - 6, from: -3.3, to: 4.3 }], shade: [{ f: (x) => x * x - x - 6, g: () => 0, from: -2, to: 3, c: 1 }], pts: [[-2, 0, "", 1], [3, 0, "", 1]] }),
        a: [["$a =$", -2, 0.01], ["$b =$", 3, 0.01]], h: [R`Darllenwch ble mae'r gromlin o dan yr echelin.`, R`Read where the curve is below the axis.`], s: [R`$(x + 2)(x - 3) < 0 \Rightarrow -2 < x < 3$`] },
      mc(2, 2, [R`Pa set o anhafaleddau sy'n disgrifio'r rhanbarth wedi'i liwio?`, R`Which set of inequalities describes the shaded region?`],
        [[R`$y > x$, $y < 4$, $x > 0$`, R`$y > x$, $y < 4$, $x > 0$`], [R`$y < x$, $y < 4$, $x > 0$`, R`$y < x$, $y < 4$, $x > 0$`], [R`$y > x$, $y > 4$, $x > 0$`, R`$y > x$, $y > 4$, $x > 0$`], [R`$y > x$, $y < 4$, $x < 0$`, R`$y > x$, $y < 4$, $x < 0$`]],
        [[R`Mae'r rhanbarth uwchben $y = x$, o dan $y = 4$ ac i'r dde o'r echelin $y$. Llinellau toredig, felly anhafaleddau caeth.`, R`The region is above $y = x$, below $y = 4$ and to the right of the $y$-axis. Dashed lines, so strict inequalities.`]], [R`Profwch bwynt y tu mewn, e.e. $(1, 2)$.`, R`Test a point inside, e.g. $(1, 2)$.`],
        { g: GR({ x: [-1, 5], y: [-1, 5], xt: 1, yt: 1, polys: [[[[0, 0], [4, 4], [0, 4]], 0, 0.25]], fns: [{ f: (x) => x, c: 1, dash: 1 }, { f: () => 4, c: 2, dash: 1 }], txt: [[4.6, 4.4, "y = x", 1, "end"], [4.6, 3.6, "y = 4", 2, "end"]] }) }),
      { d: 3, m: 3, q: [R`Mae'r llinell $y = 2x$ yn cyffwrdd â'r gromlin $y = x^2 + 1$ mewn un pwynt yn unig, fel yn y graff. Dangoswch hyn gyda'r gwahanolyn a darganfyddwch werth $x$ y pwynt cyffwrdd.`, R`The line $y = 2x$ touches the curve $y = x^2 + 1$ at only one point, as in the graph. Show this with the discriminant and find the $x$-value of the point of contact.`],
        g: GR({ x: [-1.5, 3], y: [-1, 7], xt: 1, yt: 1, fns: [{ f: (x) => x * x + 1, c: 0 }, { f: (x) => 2 * x, c: 1 }], pts: [[1, 2, "(1, 2)", 9]] }), a: [["$x =$", 1, 0.01]],
        h: [R`$x^2 + 1 = 2x \Rightarrow x^2 - 2x + 1 = 0$`, R`$x^2 + 1 = 2x \Rightarrow x^2 - 2x + 1 = 0$`], s: [R`$b^2 - 4ac = 4 - 4 = 0$: un gwreiddyn dwbl / one repeated root`, R`$(x - 1)^2 = 0 \Rightarrow x = 1$`] }
    ]
  });

  const cubic = (a, b, c) => (x) => (x - a) * (x - b) * (x - c);
  P("polynomials", {
    q: [
      { m: 1, q: [R`Ar gyfer $f(x) = x^3 - 2x^2 - 5x + 6$, cyfrifwch $f(2)$.`, R`For $f(x) = x^3 - 2x^2 - 5x + 6$, calculate $f(2)$.`], a: [["$f(2) =$", -4, 0.01]], h: [R`Amnewidiwch $x = 2$.`, R`Substitute $x = 2$.`], s: [R`$8 - 8 - 10 + 6 = -4$`, [R`Felly nid yw $(x - 2)$ yn ffactor.`, R`So $(x - 2)$ is not a factor.`]] },
      { m: 2, q: [R`Mae $(x - 2)$ yn ffactor o $x^3 + ax^2 - 4x + 4$. Darganfyddwch $a$.`, R`$(x - 2)$ is a factor of $x^3 + ax^2 - 4x + 4$. Find $a$.`], a: [["$a =$", -1, 0.01]], h: [R`Theorem y ffactor: $f(2) = 0$.`, R`Factor theorem: $f(2) = 0$.`], s: [R`$8 + 4a - 8 + 4 = 0 \Rightarrow 4a = -4 \Rightarrow a = -1$`] },
      { m: 4, q: [R`Ffactoriwch $x^3 - 7x + 6$ yn llawn a rhowch y tri gwreiddyn.`, R`Factorise $x^3 - 7x + 6$ fully and give the three roots.`], a: [["$x =$", 1, 0.01], ["$x =$", 2, 0.01], ["$x =$", -3, 0.01]], u: 1,
        h: [R`Rhowch gynnig ar $x = 1$: $1 - 7 + 6 = 0$.`, R`Try $x = 1$: $1 - 7 + 6 = 0$.`], s: [R`$x^3 - 7x + 6 = (x - 1)(x^2 + x - 6)$`, R`$= (x - 1)(x - 2)(x + 3)$`, R`$x = 1, 2, -3$`] }
    ],
    c: [
      ["Theorem y ffactor", "Factor theorem", R`Os yw $f(a) = 0$, yna mae $(x - a)$ yn ffactor o $f(x)$ (ac i'r gwrthwyneb).`, R`If $f(a) = 0$, then $(x - a)$ is a factor of $f(x)$ (and vice versa).`],
      [R`Ffactor $(ax - b)$`, R`Factor $(ax - b)$`, R`Mae $(ax - b)$ yn ffactor os yw $f\left(\dfrac{b}{a}\right) = 0$.`, R`$(ax - b)$ is a factor if $f\left(\dfrac{b}{a}\right) = 0$.`],
      ["Dod o hyd i ffactor cyntaf", "Finding a first factor", R`Rhowch gynnig ar ffactorau'r term cyson ($\pm 1, \pm 2, \ldots$).`, R`Try factors of the constant term ($\pm 1, \pm 2, \ldots$).`],
      ["Rhannu polynomial", "Dividing a polynomial", "Ar ôl dod o hyd i un ffactor, rhannu (neu gymharu cyfernodau) i gael y cwadratig sy'n weddill.", "After finding one factor, divide (or compare coefficients) to get the remaining quadratic."],
      ["Gradd polynomial", "Degree of a polynomial", R`Y pŵer uchaf o $x$. Ciwbig: gradd $3$.`, R`The highest power of $x$. Cubic: degree $3$.`],
      ["Siâp ciwbig positif", "Shape of a positive cubic", R`$a > 0$: o'r gwaelod chwith i'r top dde. $a < 0$: o'r top chwith i'r gwaelod dde.`, R`$a > 0$: bottom-left to top-right. $a < 0$: top-left to bottom-right.`],
      ["Gwreiddyn dwbl ar graff", "Repeated root on a graph", R`Mae $(x - a)^2$ yn golygu bod y gromlin yn cyffwrdd â'r echelin $x$ ar $x = a$ heb ei chroesi.`, R`$(x - a)^2$ means the curve touches the $x$-axis at $x = a$ without crossing it.`],
      ["Croestoriad $y$ ciwbig", "$y$-intercept of a cubic", R`Y term cyson: rhowch $x = 0$.`, R`The constant term: put $x = 0$.`],
      ["Braslunio ciwbig", "Sketching a cubic", "Gwreiddiau ar yr echelin $x$, croestoriad $y$, a'r siâp o arwydd y term $x^3$.", "Roots on the $x$-axis, the $y$-intercept, and the shape from the sign of the $x^3$ term."],
      ["Uchafswm nifer y gwreiddiau", "Maximum number of roots", R`Mae gan bolynomial gradd $n$ hyd at $n$ gwreiddyn real.`, R`A polynomial of degree $n$ has at most $n$ real roots.`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r graff yn dangos ciwbig. Ysgrifennwch ei dri gwreiddyn.`, R`The graph shows a cubic. Write down its three roots.`], g: GR({ x: [-3, 4], y: [-12, 14], xt: 1, yt: 4, fns: [{ f: cubic(-2, 1, 3), from: -2.6, to: 3.8 }], pts: [[-2, 0, "", 1], [1, 0, "", 1], [3, 0, "", 1]] }),
        a: [["$x =$", -2, 0.01], ["$x =$", 1, 0.01], ["$x =$", 3, 0.01]], u: 1, h: [R`Ble mae'n croesi'r echelin $x$?`, R`Where does it cross the $x$-axis?`], s: [R`$y = (x + 2)(x - 1)(x - 3)$: $x = -2, 1, 3$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = (x - 2)^2(x + 1)$. Ysgrifennwch y gwreiddyn dwbl a'r croestoriad $y$.`, R`The graph shows $y = (x - 2)^2(x + 1)$. Write down the repeated root and the $y$-intercept.`], g: GR({ x: [-2, 4], y: [-6, 8], xt: 1, yt: 2, fns: [{ f: (x) => (x - 2) ** 2 * (x + 1), from: -1.6, to: 3.6 }], pts: [[2, 0, "", 1], [-1, 0, "", 1], [0, 4, "", 0]] }),
        a: [["$x =$", 2, 0.01], ["$y$", 4, 0.01]], h: [R`Mae'n cyffwrdd â'r echelin ar y gwreiddyn dwbl. Rhowch $x = 0$ ar gyfer y croestoriad.`, R`It touches the axis at the repeated root. Put $x = 0$ for the intercept.`], s: [R`Gwreiddyn dwbl / repeated root $x = 2$`, R`$y = (0 - 2)^2(0 + 1) = 4$`] },
      mc(2, 1, [R`Pa hafaliad sy'n cyfateb i'r graff?`, R`Which equation matches the graph?`],
        [[R`$y = -(x + 1)(x - 2)(x - 4)$`, R`$y = -(x + 1)(x - 2)(x - 4)$`], [R`$y = (x + 1)(x - 2)(x - 4)$`, R`$y = (x + 1)(x - 2)(x - 4)$`], [R`$y = -(x - 1)(x + 2)(x + 4)$`, R`$y = -(x - 1)(x + 2)(x + 4)$`], [R`$y = (x - 1)(x + 2)(x + 4)$`, R`$y = (x - 1)(x + 2)(x + 4)$`]],
        [[R`Gwreiddiau $-1, 2, 4$, ac mae'n mynd o'r top chwith i'r gwaelod dde, felly mae'r cyfernod $x^3$ yn negatif. Croestoriad $y$: $-(1)(-2)(-4) = -8$.`, R`Roots $-1, 2, 4$, and it goes from top-left to bottom-right, so the $x^3$ coefficient is negative. $y$-intercept: $-(1)(-2)(-4) = -8$.`]], [R`Gwiriwch y gwreiddiau a'r siâp.`, R`Check the roots and the shape.`],
        { g: GR({ x: [-2, 5], y: [-14, 12], xt: 1, yt: 4, fns: [{ f: (x) => -(x + 1) * (x - 2) * (x - 4), from: -1.7, to: 4.8 }], pts: [[-1, 0, "", 1], [2, 0, "", 1], [4, 0, "", 1], [0, -8, "(0, −8)", 0]] }) }),
      { d: 2, m: 2, q: [R`Mae'r tabl yn dangos gwerthoedd $f(x) = x^3 - 7x + 6$. Defnyddiwch theorem y ffactor i ysgrifennu tri ffactor o $f(x)$, gan roi'r gwreiddiau.`, R`The table shows values of $f(x) = x^3 - 7x + 6$. Use the factor theorem to write down the three roots.`],
        tbl: { h: [R`$x$`, "−3", "−2", "−1", "0", "1", "2", "3"], r: [[R`$f(x)$`, "0", "12", "12", "6", "0", "0", "12"]] }, a: [["$x =$", -3, 0.01], ["$x =$", 1, 0.01], ["$x =$", 2, 0.01]], u: 1,
        h: [R`Chwiliwch am $f(x) = 0$.`, R`Look for $f(x) = 0$.`], s: [R`$f(-3) = f(1) = f(2) = 0$`, R`$f(x) = (x + 3)(x - 1)(x - 2)$`] },
      { d: 1, m: 1, q: [R`Mae'r graff yn dangos $y = x^3$ ac $y = x$. Sawl datrysiad sydd i $x^3 = x$?`, R`The graph shows $y = x^3$ and $y = x$. How many solutions does $x^3 = x$ have?`], g: GR({ x: [-1.8, 1.8], y: [-2.5, 2.5], xt: 0.5, yt: 1, fns: [{ f: (x) => x ** 3, c: 0 }, { f: (x) => x, c: 1 }], pts: [[-1, -1, "", 9], [0, 0, "", 9], [1, 1, "", 9]] }),
        a: [["", 3, 0.01]], h: [R`Cyfrwch y pwyntiau croestorri.`, R`Count the intersection points.`], s: [R`$x^3 - x = x(x - 1)(x + 1) = 0 \Rightarrow x = -1, 0, 1$`] }
    ]
  });

  const qf = (x) => x * x;
  P("graphs", {
    q: [
      { m: 1, q: [R`Mae'r graff $y = f(x)$ yn cael ei drawsfudo gan y fector $\begin{pmatrix} 3 \\ 0 \end{pmatrix}$. Beth yw hafaliad y graff newydd?`, R`The graph $y = f(x)$ is translated by the vector $\begin{pmatrix} 3 \\ 0 \end{pmatrix}$. What is the equation of the new graph?`],
        o: [[R`$y = f(x - 3)$`, R`$y = f(x - 3)$`], [R`$y = f(x + 3)$`, R`$y = f(x + 3)$`], [R`$y = f(x) + 3$`, R`$y = f(x) + 3$`], [R`$y = 3f(x)$`, R`$y = 3f(x)$`]], k: 0, h: [R`Symud i'r dde $3$: amnewidiwch $x - 3$ am $x$.`, R`Move right $3$: replace $x$ by $x - 3$.`], s: [[R`$y = f(x - 3)$ (y tu mewn i'r ffwythiant: i'r cyfeiriad dirgroes).`], [R`$y = f(x - 3)$ (inside the function: the opposite way to what you might expect).`]] },
      { m: 2, q: [R`Ysgrifennwch gyfesurynnau isafbwynt $y = (x - 2)^2 + 5$.`, R`Write down the coordinates of the minimum point of $y = (x - 2)^2 + 5$.`], a: [["$x$", 2, 0.01], ["$y$", 5, 0.01]], h: [R`Mae $y = x^2$ wedi'i drawsfudo.`, R`$y = x^2$ has been translated.`], s: [R`Trawsfudiad / translation $\begin{pmatrix} 2 \\ 5 \end{pmatrix}$: $(0, 0) \to (2, 5)$`] },
      { m: 2, q: [R`Mae'r pwynt $(4, -2)$ ar $y = f(x)$. Ble mae'n mynd ar $y = 3f(x)$?`, R`The point $(4, -2)$ is on $y = f(x)$. Where does it go on $y = 3f(x)$?`], a: [["$x$", 4, 0.01], ["$y$", -6, 0.01]], h: [R`Estyniad fertigol: lluoswch $y$ â $3$.`, R`Vertical stretch: multiply $y$ by $3$.`], s: [R`$(4, -2) \to (4, -6)$`] }
    ],
    c: [
      [R`$y = f(x) + a$`, R`$y = f(x) + a$`, R`Trawsfudiad $\begin{pmatrix} 0 \\ a \end{pmatrix}$: i fyny $a$.`, R`Translation $\begin{pmatrix} 0 \\ a \end{pmatrix}$: up $a$.`],
      [R`$y = f(x + a)$`, R`$y = f(x + a)$`, R`Trawsfudiad $\begin{pmatrix} -a \\ 0 \end{pmatrix}$: i'r chwith $a$.`, R`Translation $\begin{pmatrix} -a \\ 0 \end{pmatrix}$: left $a$.`],
      [R`$y = af(x)$`, R`$y = af(x)$`, R`Estyniad fertigol, ffactor $a$ (mae $y$ yn cael ei luosi ag $a$).`, R`Vertical stretch, scale factor $a$ ($y$ is multiplied by $a$).`],
      [R`$y = f(ax)$`, R`$y = f(ax)$`, R`Estyniad llorweddol, ffactor $\dfrac{1}{a}$ (mae $x$ yn cael ei rannu ag $a$).`, R`Horizontal stretch, scale factor $\dfrac{1}{a}$ ($x$ is divided by $a$).`],
      [R`$y = -f(x)$`, R`$y = -f(x)$`, R`Adlewyrchiad yn yr echelin $x$.`, R`Reflection in the $x$-axis.`],
      [R`$y = f(-x)$`, R`$y = f(-x)$`, R`Adlewyrchiad yn yr echelin $y$.`, R`Reflection in the $y$-axis.`],
      [R`Graff $y = \dfrac{k}{x}$`, R`Graph of $y = \dfrac{k}{x}$`, R`Asymptotau: yr echelinau $x = 0$ ac $y = 0$. Dwy gangen.`, R`Asymptotes: the axes $x = 0$ and $y = 0$. Two branches.`],
      ["Asymptot", "Asymptote", "Llinell mae cromlin yn agosáu ati heb ei chyrraedd.", "A line a curve gets closer and closer to without reaching."],
      [R`Datrys $f(x) = g(x)$ yn graffigol`, R`Solving $f(x) = g(x)$ graphically`, R`Gwerthoedd $x$ y pwyntiau lle mae $y = f(x)$ ac $y = g(x)$ yn croestorri.`, R`The $x$-values of the points where $y = f(x)$ and $y = g(x)$ intersect.`],
      ["Effaith ar bwynt $(p, q)$", "Effect on a point $(p, q)$", R`$f(x) + a$: $(p, q + a)$. $f(x + a)$: $(p - a, q)$. $af(x)$: $(p, aq)$. $f(ax)$: $\left(\dfrac{p}{a}, q\right)$.`, R`$f(x) + a$: $(p, q + a)$. $f(x + a)$: $(p - a, q)$. $af(x)$: $(p, aq)$. $f(ax)$: $\left(\dfrac{p}{a}, q\right)$.`]
    ],
    d: [
      mc(1, 1, [R`Mae'r graff yn dangos $y = x^2$ (glas) a chromlin arall (coch). Beth yw hafaliad y gromlin goch?`, R`The graph shows $y = x^2$ (blue) and another curve (red). What is the equation of the red curve?`],
        [[R`$y = (x - 3)^2 + 1$`, R`$y = (x - 3)^2 + 1$`], [R`$y = (x + 3)^2 + 1$`, R`$y = (x + 3)^2 + 1$`], [R`$y = (x - 1)^2 + 3$`, R`$y = (x - 1)^2 + 3$`], [R`$y = x^2 + 3x + 1$`, R`$y = x^2 + 3x + 1$`]],
        [[R`Mae'r isafbwynt wedi symud o $(0, 0)$ i $(3, 1)$: trawsfudiad $\begin{pmatrix} 3 \\ 1 \end{pmatrix}$.`, R`The minimum has moved from $(0, 0)$ to $(3, 1)$: translation $\begin{pmatrix} 3 \\ 1 \end{pmatrix}$.`]], [R`Ble mae'r isafbwynt newydd?`, R`Where is the new minimum?`],
        { g: GR({ x: [-2.5, 5.5], y: [-1, 7], xt: 1, yt: 1, fns: [{ f: qf, c: 0 }, { f: (x) => (x - 3) ** 2 + 1, c: 1 }], pts: [[0, 0, "", 0], [3, 1, "(3, 1)", 1]] }) }),
      { d: 1, m: 2, q: [R`Mae gan $y = f(x)$ uchafbwynt yn $(2, 5)$, fel yn y graff. Ysgrifennwch gyfesurynnau'r uchafbwynt ar $y = f(x) + 3$.`, R`$y = f(x)$ has a maximum point at $(2, 5)$, as in the graph. Write down the coordinates of the maximum point on $y = f(x) + 3$.`],
        g: GR({ x: [-1, 5], y: [-1, 7], xt: 1, yt: 1, fns: [{ f: (x) => 5 - (x - 2) ** 2, from: -0.3, to: 4.3 }], pts: [[2, 5, "(2, 5)", 1]] }), a: [["$x$", 2, 0.01], ["$y$", 8, 0.01]], h: [R`I fyny $3$.`, R`Up $3$.`], s: [R`$(2, 5) \to (2, 8)$`] },
      { d: 2, m: 1, q: [R`Mae'r graff yn dangos $y = \dfrac{1}{x}$ (glas) ac $y = \dfrac{1}{x - 2}$ (coch). Beth yw hafaliad asymptot fertigol y gromlin goch?`, R`The graph shows $y = \dfrac{1}{x}$ (blue) and $y = \dfrac{1}{x - 2}$ (red). What is the equation of the red curve's vertical asymptote?`],
        g: GR({ x: [-3, 5], y: [-4, 4], xt: 1, yt: 1, fns: [{ f: (x) => (Math.abs(x) < 0.05 ? NaN : 1 / x), c: 0 }, { f: (x) => (Math.abs(x - 2) < 0.05 ? NaN : 1 / (x - 2)), c: 1 }], lines: [[2, -4, 2, 4, 1, "dash"]] }),
        a: [["$x =$", 2, 0.01]], h: [R`Ble nad yw'r ffwythiant wedi'i ddiffinio?`, R`Where is the function undefined?`], s: [R`Mae'r enwadur yn sero pan / the denominator is zero when $x = 2$`] },
      { d: 2, m: 2, q: [R`Mae'r pwynt $(3, 4)$ ar $y = f(x)$, fel yn y graff. Ble mae'r pwynt hwn yn mynd ar $y = f(2x)$?`, R`The point $(3, 4)$ is on $y = f(x)$, as in the graph. Where does this point go on $y = f(2x)$?`],
        g: GR({ x: [-1, 6], y: [-1, 6], xt: 1, yt: 1, fns: [{ f: (x) => 4 * Math.sin(Math.PI * x / 6), from: 0, to: 6 }], pts: [[3, 4, "(3, 4)", 1]] }), a: [["$x$", 1.5, 0.01], ["$y$", 4, 0.01]], h: [R`Estyniad llorweddol, ffactor $\dfrac{1}{2}$.`, R`Horizontal stretch, scale factor $\dfrac{1}{2}$.`], s: [R`$(3, 4) \to \left(\dfrac{3}{2}, 4\right)$`] },
      { d: 3, m: 2, q: [R`Mae'r graff yn dangos $y = x^3 - 3x$. Mae gan $x^3 - 3x = k$ dri datrysiad real ar gyfer $a < k < b$. Darganfyddwch $a$ a $b$.`, R`The graph shows $y = x^3 - 3x$. $x^3 - 3x = k$ has three real solutions for $a < k < b$. Find $a$ and $b$.`],
        g: GR({ x: [-2.5, 2.5], y: [-4, 4], xt: 1, yt: 1, fns: [{ f: (x) => x ** 3 - 3 * x, c: 0 }, { f: () => 1, c: 1, dash: 1 }], pts: [[-1, 2, "(−1, 2)", 0], [1, -2, "(1, −2)", 0]], txt: [[2.3, 1.3, "y = k", 1, "end"]] }),
        a: [["$a =$", -2, 0.01], ["$b =$", 2, 0.01]], h: [R`Rhaid i'r llinell lorweddol $y = k$ dorri'r gromlin dair gwaith: rhwng y troadbwyntiau.`, R`The horizontal line $y = k$ must cut the curve three times: between the turning points.`], s: [R`Troadbwyntiau / turning points: $(-1, 2)$ ac / and $(1, -2)$`, R`$-2 < k < 2$`] }
    ]
  });

  const circlePar = (cx, cy, r) => ({ p: (t) => [cx + r * Math.cos(t), cy + r * Math.sin(t)], t: [0, 2 * Math.PI], c: 0 });
  P("coordgeom", {
    q: [
      { m: 2, q: [R`Darganfyddwch hafaliad y llinell drwy $(1, 2)$ a $(4, 11)$ yn y ffurf $y = mx + c$.`, R`Find the equation of the line through $(1, 2)$ and $(4, 11)$ in the form $y = mx + c$.`], a: [["$m =$", 3, 0.01], ["$c =$", -1, 0.01]], h: [R`$m = \dfrac{y_2 - y_1}{x_2 - x_1}$`, R`$m = \dfrac{y_2 - y_1}{x_2 - x_1}$`], s: [R`$m = \dfrac{11 - 2}{4 - 1} = 3$`, R`$2 = 3(1) + c \Rightarrow c = -1$`] },
      { m: 1, q: [R`Beth yw graddiant llinell sy'n berpendicwlar i $y = 2x + 1$?`, R`What is the gradient of a line perpendicular to $y = 2x + 1$?`], a: [["$m =$", -0.5, 0.005]], h: [R`$m_1 m_2 = -1$`, R`$m_1 m_2 = -1$`], s: [R`$m = -\dfrac{1}{2}$`] },
      { m: 3, q: [R`Darganfyddwch ganol a radiws y cylch $x^2 + y^2 - 6x + 4y - 12 = 0$.`, R`Find the centre and radius of the circle $x^2 + y^2 - 6x + 4y - 12 = 0$.`], a: [["$a$ (canol / centre)", 3, 0.01], ["$b$ (canol / centre)", -2, 0.01], ["$r$", 5, 0.01]],
        h: [R`Cwblhewch y sgwâr ar gyfer $x$ ac $y$.`, R`Complete the square for $x$ and $y$.`], s: [R`$(x - 3)^2 - 9 + (y + 2)^2 - 4 - 12 = 0$`, R`$(x - 3)^2 + (y + 2)^2 = 25$: canol / centre $(3, -2)$, $r = 5$`] }
    ],
    c: [
      ["Graddiant", "Gradient", R`$m = \dfrac{y_2 - y_1}{x_2 - x_1}$`, R`$m = \dfrac{y_2 - y_1}{x_2 - x_1}$`],
      ["Hafaliad llinell syth", "Equation of a straight line", R`$y - y_1 = m(x - x_1)$, neu $y = mx + c$`, R`$y - y_1 = m(x - x_1)$, or $y = mx + c$`],
      ["Llinellau paralel", "Parallel lines", "Yr un graddiant.", "The same gradient."],
      ["Llinellau perpendicwlar", "Perpendicular lines", R`$m_1 m_2 = -1$`, R`$m_1 m_2 = -1$`],
      ["Canolbwynt", "Midpoint", R`$\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)$`, R`$\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)$`],
      ["Pellter rhwng dau bwynt", "Distance between two points", R`$\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$`, R`$\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$`],
      ["Hafaliad cylch", "Equation of a circle", R`$(x - a)^2 + (y - b)^2 = r^2$: canol $(a, b)$, radiws $r$.`, R`$(x - a)^2 + (y - b)^2 = r^2$: centre $(a, b)$, radius $r$.`],
      ["Tangiad i gylch", "Tangent to a circle", "Mae'n berpendicwlar i'r radiws yn y pwynt cyffwrdd.", "It is perpendicular to the radius at the point of contact."],
      ["Ongl mewn hanner cylch", "Angle in a semicircle", R`Mae'n $90°$.`, R`It is $90°$.`],
      ["Hanerydd perpendicwlar cord", "Perpendicular bisector of a chord", "Mae'n mynd drwy ganol y cylch.", "It passes through the centre of the circle."]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r graff yn dangos llinell syth. Darganfyddwch ei hafaliad yn y ffurf $y = mx + c$.`, R`The graph shows a straight line. Find its equation in the form $y = mx + c$.`], g: GR({ x: [-1, 4], y: [-3, 7], xt: 1, yt: 1, fns: [{ f: (x) => 2 * x - 1 }], pts: [[0, -1, "(0, −1)", 1], [2, 3, "(2, 3)", 1]] }),
        a: [["$m =$", 2, 0.01], ["$c =$", -1, 0.01]], h: [R`Croestoriad $y$ yw $c$.`, R`The $y$-intercept is $c$.`], s: [R`$m = \dfrac{3 - (-1)}{2 - 0} = 2$, $c = -1$`] },
      { d: 2, m: 2, q: [R`Mae gan y cylch ganol $(2, 1)$ ac mae'n mynd drwy $(5, 5)$. Darganfyddwch y radiws ac ysgrifennwch hafaliad y cylch, gan roi $r^2$.`, R`The circle has centre $(2, 1)$ and passes through $(5, 5)$. Find the radius and write the equation of the circle, giving $r^2$.`],
        g: GR({ x: [-4, 8], y: [-5, 7], xt: 1, yt: 1, equal: 1, par: [circlePar(2, 1, 5)], lines: [[2, 1, 5, 5, 1]], pts: [[2, 1, "(2, 1)", 9], [5, 5, "(5, 5)", 1]] }),
        a: [["$r$", 5, 0.01], ["$r^2$", 25, 0.01]], h: [R`Radiws = pellter o'r canol i'r pwynt.`, R`Radius = distance from the centre to the point.`], s: [R`$r = \sqrt{3^2 + 4^2} = 5$`, R`$(x - 2)^2 + (y - 1)^2 = 25$`] },
      { d: 1, m: 3, q: [R`Mae'r pwyntiau $A(1, 1)$ a $B(7, 9)$ wedi'u plotio. Darganfyddwch ganolbwynt $AB$ a hyd $AB$.`, R`The points $A(1, 1)$ and $B(7, 9)$ are plotted. Find the midpoint of $AB$ and the length of $AB$.`],
        g: GR({ x: [0, 8], y: [0, 10], xt: 1, yt: 1, lines: [[1, 1, 7, 9, 0]], pts: [[1, 1, "A(1, 1)", 1], [7, 9, "B(7, 9)", 1], [4, 5, "M", 2]] }), a: [["$x$ (M)", 4, 0.01], ["$y$ (M)", 5, 0.01], ["$AB$", 10, 0.01]],
        h: [R`Canolbwynt: cymedr y cyfesurynnau. Hyd: Pythagoras.`, R`Midpoint: mean of the coordinates. Length: Pythagoras.`], s: [R`$M = (4, 5)$`, R`$AB = \sqrt{6^2 + 8^2} = 10$`] },
      { d: 2, m: 3, q: [R`Mae'r cylch $x^2 + y^2 = 25$ yn mynd drwy $P(3, 4)$. Darganfyddwch hafaliad y tangiad yn $P$ yn y ffurf $y = mx + c$.`, R`The circle $x^2 + y^2 = 25$ passes through $P(3, 4)$. Find the equation of the tangent at $P$ in the form $y = mx + c$.`],
        g: GR({ x: [-6, 9], y: [-6, 9], xt: 2, yt: 2, equal: 1, par: [circlePar(0, 0, 5)], lines: [[0, 0, 3, 4, 3, "dash"]], fns: [{ f: (x) => -0.75 * x + 6.25, from: -1, to: 8.3, c: 1 }], pts: [[3, 4, "P(3, 4)", 1]] }),
        a: [["$m =$", -0.75, 0.005], ["$c =$", 6.25, 0.005]], h: [R`Graddiant y radiws yw $\dfrac{4}{3}$; mae'r tangiad yn berpendicwlar.`, R`The radius has gradient $\dfrac{4}{3}$; the tangent is perpendicular.`],
        s: [R`$m = -\dfrac{3}{4}$`, R`$y - 4 = -\dfrac{3}{4}(x - 3) \Rightarrow y = -\dfrac{3}{4}x + \dfrac{25}{4}$`] },
      { d: 3, m: 3, q: [R`Mae gan y triongl fertigau $A(1, 2)$, $B(5, 4)$ ac $C(3, 8)$. Dangoswch fod $AB$ yn berpendicwlar i $BC$, a darganfyddwch arwynebedd y triongl.`, R`The triangle has vertices $A(1, 2)$, $B(5, 4)$ and $C(3, 8)$. Show that $AB$ is perpendicular to $BC$, and find the area of the triangle.`],
        g: GR({ x: [0, 7], y: [0, 9], xt: 1, yt: 1, equal: 1, polys: [[[[1, 2], [5, 4], [3, 8]], 0, 0.15]], pts: [[1, 2, "A", 1], [5, 4, "B", 1], [3, 8, "C", 1]] }), a: [["Arwynebedd / area", 10, 0.01]],
        h: [R`Graddiannau: $AB = \dfrac{1}{2}$, $BC = -2$. Arwynebedd $= \tfrac{1}{2} \times AB \times BC$.`, R`Gradients: $AB = \dfrac{1}{2}$, $BC = -2$. Area $= \tfrac{1}{2} \times AB \times BC$.`],
        s: [R`$m_{AB} m_{BC} = \dfrac{1}{2} \times (-2) = -1$, felly ongl sgwâr yn / so a right angle at $B$`, R`$AB = \sqrt{20}$, $BC = \sqrt{20}$`, R`Arwynebedd / area $= \tfrac{1}{2} \times 20 = 10$`] }
    ]
  });

  const C = (n, r) => { let v = 1; for (let i = 0; i < r; i++) v = v * (n - i) / (i + 1); return v; };
  const pascal = { h: ["n", "r = 0", "r = 1", "r = 2", "r = 3", "r = 4", "r = 5"], r: [0, 1, 2, 3, 4, 5].map((n) => [String(n)].concat([...Array(6)].map((_, r) => (r <= n ? String(C(n, r)) : "")))) };
  P("binomial", {
    q: [
      { m: 2, q: [R`Darganfyddwch gyfernod $x^2$ yn ehangiad $(1 + 2x)^5$.`, R`Find the coefficient of $x^2$ in the expansion of $(1 + 2x)^5$.`], a: [["", 40, 0.01]], h: [R`Term $= \binom{5}{2}(2x)^2$`, R`Term $= \binom{5}{2}(2x)^2$`], s: [R`$\binom{5}{2} \times 2^2 = 10 \times 4 = 40$`] },
      { m: 1, q: [R`Cyfrifwch $\binom{7}{3}$.`, R`Calculate $\binom{7}{3}$.`], a: [["", 35, 0.01]], h: [R`$\binom{n}{r} = \dfrac{n!}{r!(n - r)!}$`, R`$\binom{n}{r} = \dfrac{n!}{r!(n - r)!}$`], s: [R`$\dfrac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35$`] },
      { m: 3, q: [R`Darganfyddwch gyfernod $x^3$ yn ehangiad $(2 - x)^6$.`, R`Find the coefficient of $x^3$ in the expansion of $(2 - x)^6$.`], a: [["", -160, 0.01]], h: [R`Term $= \binom{6}{3} 2^3 (-x)^3$`, R`Term $= \binom{6}{3} 2^3 (-x)^3$`], s: [R`$20 \times 8 \times (-1) = -160$`] }
    ],
    c: [
      ["Ehangiad binomial", "Binomial expansion", R`$(a + b)^n = a^n + \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 + \cdots + b^n$`, R`$(a + b)^n = a^n + \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 + \cdots + b^n$`],
      [R`$\binom{n}{r}$`, R`$\binom{n}{r}$`, R`$\dfrac{n!}{r!(n - r)!}$`, R`$\dfrac{n!}{r!(n - r)!}$`],
      [R`$n!$`, R`$n!$`, R`$n \times (n - 1) \times \cdots \times 2 \times 1$, a $0! = 1$`, R`$n \times (n - 1) \times \cdots \times 2 \times 1$, and $0! = 1$`],
      ["Triongl Pascal", "Pascal's triangle", "Mae pob rhif yn swm y ddau uwch ei ben. Rhes $n$ yn rhoi cyfernodau $(a + b)^n$.", "Each number is the sum of the two above it. Row $n$ gives the coefficients of $(a + b)^n$."],
      ["Term cyffredinol", "General term", R`$\binom{n}{r}a^{n-r}b^r$`, R`$\binom{n}{r}a^{n-r}b^r$`],
      ["Nifer y termau", "Number of terms", R`Mae gan $(a + b)^n$ $n + 1$ term.`, R`$(a + b)^n$ has $n + 1$ terms.`],
      ["Cymesuredd", "Symmetry", R`$\binom{n}{r} = \binom{n}{n - r}$`, R`$\binom{n}{r} = \binom{n}{n - r}$`],
      [R`Ehangu $(1 + x)^n$`, R`Expanding $(1 + x)^n$`, R`$1 + nx + \dfrac{n(n - 1)}{2}x^2 + \cdots$`, R`$1 + nx + \dfrac{n(n - 1)}{2}x^2 + \cdots$`],
      ["Termau negatif", "Negative terms", R`Yn $(a - b)^n$, mae'r arwyddion yn newid: $+, -, +, -, \ldots$`, R`In $(a - b)^n$, the signs alternate: $+, -, +, -, \ldots$`],
      ["Brasamcan", "Approximation", R`E.e. $1.02^5 = (1 + 0.02)^5 \approx 1 + 5(0.02) + 10(0.02)^2$`, R`E.g. $1.02^5 = (1 + 0.02)^5 \approx 1 + 5(0.02) + 10(0.02)^2$`]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r tabl yn dangos rhesi $0$ i $5$ triongl Pascal. Beth yw cyfernod $x^3$ yn $(1 + x)^5$?`, R`The table shows rows $0$ to $5$ of Pascal's triangle. What is the coefficient of $x^3$ in $(1 + x)^5$?`], tbl: pascal, a: [["", 10, 0.01]],
        h: [R`Rhes $5$, y pedwerydd rhif (gan ddechrau o $r = 0$).`, R`Row $5$, the fourth number (starting from $r = 0$).`], s: [R`$\binom{5}{3} = 10$`] },
      { d: 1, m: 1, q: [R`Gan ddefnyddio'r tabl, ysgrifennwch res $6$ triongl Pascal. Beth yw $\binom{6}{2}$?`, R`Using the table, write out row $6$ of Pascal's triangle. What is $\binom{6}{2}$?`], tbl: pascal, a: [["", 15, 0.01]],
        h: [R`Adiwch barau cyfagos yn rhes $5$.`, R`Add adjacent pairs in row $5$.`], s: [R`Rhes / row 6: $1, 6, 15, 20, 15, 6, 1$`, R`$\binom{6}{2} = 5 + 10 = 15$`] },
      { d: 1, m: 1, q: [R`Mae'r siart bar yn dangos cyfernodau ehangiad $(1 + x)^6$. Beth yw'r cyfernod mwyaf, ac i ba bŵer o $x$ mae'n perthyn?`, R`The bar chart shows the coefficients in the expansion of $(1 + x)^6$. What is the largest coefficient, and which power of $x$ does it belong to?`],
        g: GR({ yleft: 1, x: [-0.7, 6.7], y: [0, 24], xt: 1, yt: 5, xl: "r", yl: ["cyfernod", "coefficient"], bars: [0, 1, 2, 3, 4, 5, 6].map((r) => [r - 0.35, r + 0.35, C(6, r), 0]) }), a: [["", 20, 0.01], ["$r$", 3, 0.01]],
        h: [R`Y bar talaf.`, R`The tallest bar.`], s: [R`$\binom{6}{3} = 20$, cyfernod / coefficient of $x^3$`] },
      { d: 2, m: 2, q: [R`Mae'r tabl yn dangos termau $(1 + x)^4$. Defnyddiwch $x = 0.01$ i amcangyfrif $1.01^4$ i 4 lle degol.`, R`The table shows the terms of $(1 + x)^4$. Use $x = 0.01$ to estimate $1.01^4$ to 4 decimal places.`],
        tbl: { h: [["Term", "Term"], "1", "2", "3", "4", "5"], r: [[["Mynegiad", "Expression"], "1", R`$4x$`, R`$6x^2$`, R`$4x^3$`, R`$x^4$`]] }, a: [["", 1.0406, 0.00005]],
        h: [R`Mae'r termau gyda $x^3$ ac $x^4$ yn fach iawn.`, R`The $x^3$ and $x^4$ terms are tiny.`], s: [R`$1 + 4(0.01) + 6(0.0001) + 4(0.000001) = 1.040604$`, R`$\approx 1.0406$`] },
      { d: 2, m: 1, q: [R`Gan ddefnyddio'r tabl, sylwch fod swm pob rhes yn bŵer o $2$. Beth yw swm rhes $7$?`, R`Using the table, notice that the sum of each row is a power of $2$. What is the sum of row $7$?`], tbl: pascal, a: [["", 128, 0.01]],
        h: [R`Swm rhes $n$ = $2^n$. (Rhowch $x = 1$ yn $(1 + x)^n$.)`, R`Sum of row $n$ = $2^n$. (Put $x = 1$ in $(1 + x)^n$.)`], s: [R`$2^7 = 128$`] }
    ]
  });

  const deg = Math.PI / 180;
  P("trig1", {
    q: [
      { m: 2, q: [R`Mewn triongl, $a = 7$ cm, $b = 8$ cm a'r ongl rhyngddynt yw $C = 60°$. Darganfyddwch $c$ (2 le degol).`, R`In a triangle, $a = 7$ cm, $b = 8$ cm and the angle between them is $C = 60°$. Find $c$ (2 decimal places).`], a: [["$c$ / cm", 7.55, 0.005]],
        h: [R`Rheol cosin.`, R`Cosine rule.`], s: [R`$c^2 = 49 + 64 - 2(7)(8)\cos 60° = 57$`, R`$c = \sqrt{57} = 7.55$ cm`] },
      { m: 3, q: [R`Datryswch $\sin x = 0.5$ ar gyfer $0° \le x \le 360°$.`, R`Solve $\sin x = 0.5$ for $0° \le x \le 360°$.`], a: [["$x$ / °", 30, 0.05], ["$x$ / °", 150, 0.05]], u: 1,
        h: [R`$\sin^{-1} 0.5 = 30°$; mae'r graff sin yn gymesur o gwmpas $90°$.`, R`$\sin^{-1} 0.5 = 30°$; the sine graph is symmetric about $90°$.`], s: [R`$x = 30°$ neu / or $180° - 30° = 150°$`] }
    ],
    c: [
      ["Rheol sin", "Sine rule", R`$\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$`, R`$\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$`],
      ["Rheol cosin", "Cosine rule", R`$a^2 = b^2 + c^2 - 2bc\cos A$`, R`$a^2 = b^2 + c^2 - 2bc\cos A$`],
      ["Arwynebedd triongl", "Area of a triangle", R`$\tfrac{1}{2}ab\sin C$`, R`$\tfrac{1}{2}ab\sin C$`],
      ["Unfathiant Pythagoreaidd", "Pythagorean identity", R`$\sin^2\theta + \cos^2\theta = 1$`, R`$\sin^2\theta + \cos^2\theta = 1$`],
      [R`$\tan\theta$`, R`$\tan\theta$`, R`$\tan\theta = \dfrac{\sin\theta}{\cos\theta}$`, R`$\tan\theta = \dfrac{\sin\theta}{\cos\theta}$`],
      ["Gwerthoedd union", "Exact values", R`$\sin 30° = \tfrac{1}{2}$, $\cos 30° = \tfrac{\sqrt{3}}{2}$, $\tan 45° = 1$, $\sin 60° = \tfrac{\sqrt{3}}{2}$`, R`$\sin 30° = \tfrac{1}{2}$, $\cos 30° = \tfrac{\sqrt{3}}{2}$, $\tan 45° = 1$, $\sin 60° = \tfrac{\sqrt{3}}{2}$`],
      [R`Graff $y = \sin x$`, R`Graph of $y = \sin x$`, R`Cyfnod $360°$, rhwng $-1$ ac $1$, sero ar $0°, 180°, 360°$.`, R`Period $360°$, between $-1$ and $1$, zero at $0°, 180°, 360°$.`],
      [R`Graff $y = \tan x$`, R`Graph of $y = \tan x$`, R`Cyfnod $180°$, asymptotau ar $x = 90°, 270°$.`, R`Period $180°$, asymptotes at $x = 90°, 270°$.`],
      [R`Ail ddatrysiad $\sin x = k$`, R`Second solution of $\sin x = k$`, R`$180° - x$`, R`$180° - x$`],
      [R`Ail ddatrysiad $\cos x = k$`, R`Second solution of $\cos x = k$`, R`$360° - x$`, R`$360° - x$`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Darganfyddwch hyd yr ochr $c$ yn y triongl (2 le degol).`, R`Find the length of side $c$ in the triangle (2 decimal places).`],
        g: { x: [-0.5, 7.5], y: [-0.8, 4.2], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0], [7, 0], [5 * Math.cos(40 * deg), 5 * Math.sin(40 * deg)]], 0, 0.15]], txt: [[3.5, -0.4, "7 cm", 9], [1.5, 1.9, "5 cm", 9, "end"], [5.4, 1.9, "c", 1, "start"], [0.8, 0.25, "40°", 3]] },
        a: [["$c$ / cm", 4.51, 0.005]], h: [R`Rheol cosin gyda'r ongl rhwng yr ochrau $5$ a $7$.`, R`Cosine rule with the angle between the $5$ and $7$ sides.`], s: [R`$c^2 = 25 + 49 - 70\cos 40° = 20.38$`, R`$c = 4.51$ cm`] },
      { d: 2, m: 2, q: [R`Yn y triongl, $A = 35°$, $B = 80°$ ac $a = 6$ cm. Darganfyddwch $b$ (2 le degol).`, R`In the triangle, $A = 35°$, $B = 80°$ and $a = 6$ cm. Find $b$ (2 decimal places).`],
        g: (() => { const c = 6 * Math.sin(65 * deg) / Math.sin(35 * deg), Cx = c * 0, Bx = c; const bx = 10.3 * Math.cos(35 * deg), by = 10.3 * Math.sin(35 * deg); return { x: [-0.8, 11], y: [-1, 7], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0], [c, 0], [bx, by]], 0, 0.15]], txt: [[0.9, 0.3, "A = 35°", 3, "start"], [c - 0.2, 0.5, "B = 80°", 3, "end"], [(c + bx) / 2 + 0.3, by / 2, "a = 6 cm", 9, "start"], [bx / 2 - 0.3, by / 2 + 0.2, "b ?", 1, "end"], [0, -0.5, "A", 9], [c, -0.5, "B", 9], [bx, by + 0.4, "C", 9]] }; })(),
        a: [["$b$ / cm", 10.30, 0.01]], h: [R`$\dfrac{b}{\sin B} = \dfrac{a}{\sin A}$`, R`$\dfrac{b}{\sin B} = \dfrac{a}{\sin A}$`], s: [R`$b = \dfrac{6\sin 80°}{\sin 35°} = 10.30$ cm`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = \sin x$ ac $y = 0.6$ ar gyfer $0° \le x \le 360°$. Datryswch $\sin x = 0.6$ (1 lle degol).`, R`The graph shows $y = \sin x$ and $y = 0.6$ for $0° \le x \le 360°$. Solve $\sin x = 0.6$ (1 decimal place).`],
        g: GR({ x: [0, 370], y: [-1.3, 1.3], xt: 90, yt: 0.5, xl: "x / °", fns: [{ f: (x) => Math.sin(x * deg), to: 360, c: 0 }, { f: () => 0.6, to: 360, c: 1, dash: 1 }], pts: [[36.87, 0.6, "", 9], [143.13, 0.6, "", 9]] }),
        a: [["$x$ / °", 36.9, 0.05], ["$x$ / °", 143.1, 0.05]], u: 1, h: [R`$\sin^{-1} 0.6$, yna $180°$ llai hwnnw.`, R`$\sin^{-1} 0.6$, then $180°$ minus that.`], s: [R`$\sin^{-1} 0.6 = 36.9°$`, R`$180° - 36.9° = 143.1°$`] },
      { d: 1, m: 2, q: [R`Darganfyddwch arwynebedd y triongl.`, R`Find the area of the triangle.`],
        g: { x: [-0.5, 12.5], y: [-1, 6], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0], [12, 0], [9 * Math.cos(30 * deg), 9 * Math.sin(30 * deg)]], 0, 0.15]], txt: [[6, -0.6, "12 cm", 9], [3.4, 2.9, "9 cm", 9, "end"], [1.4, 0.35, "30°", 3]] },
        a: [["cm²", 27, 0.05]], h: [R`$\tfrac{1}{2}ab\sin C$ gyda'r ongl rhwng y ddwy ochr.`, R`$\tfrac{1}{2}ab\sin C$ with the angle between the two sides.`], s: [R`$\tfrac{1}{2} \times 9 \times 12 \times \sin 30° = 27$ cm$^2$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = \cos x$ ac $y = 0.5$. Datryswch $\cos x = 0.5$ ar gyfer $0° \le x \le 360°$.`, R`The graph shows $y = \cos x$ and $y = 0.5$. Solve $\cos x = 0.5$ for $0° \le x \le 360°$.`],
        g: GR({ x: [0, 370], y: [-1.3, 1.3], xt: 90, yt: 0.5, xl: "x / °", fns: [{ f: (x) => Math.cos(x * deg), to: 360, c: 0 }, { f: () => 0.5, to: 360, c: 1, dash: 1 }], pts: [[60, 0.5, "", 9], [300, 0.5, "", 9]] }),
        a: [["$x$ / °", 60, 0.05], ["$x$ / °", 300, 0.05]], u: 1, h: [R`$\cos^{-1} 0.5$, yna $360°$ llai hwnnw.`, R`$\cos^{-1} 0.5$, then $360°$ minus that.`], s: [R`$x = 60°$ neu / or $360° - 60° = 300°$`] }
    ]
  });

  P("explog", {
    q: [
      { m: 2, q: [R`Datryswch $3^x = 20$, gan roi'r ateb i 3 ffigur ystyrlon.`, R`Solve $3^x = 20$, giving the answer to 3 significant figures.`], a: [["$x =$", 2.73, 0.005]], h: [R`Cymerwch logau'r ddwy ochr.`, R`Take logs of both sides.`], s: [R`$x\log 3 = \log 20 \Rightarrow x = \dfrac{\log 20}{\log 3} = 2.73$`] },
      { m: 3, q: [R`Datryswch $\log_2 x + \log_2 (x - 2) = 3$.`, R`Solve $\log_2 x + \log_2 (x - 2) = 3$.`], a: [["$x =$", 4, 0.01]], h: [R`Cyfunwch y logau: $\log_2[x(x - 2)] = 3$.`, R`Combine the logs: $\log_2[x(x - 2)] = 3$.`], s: [R`$x(x - 2) = 2^3 = 8 \Rightarrow x^2 - 2x - 8 = 0$`, R`$(x - 4)(x + 2) = 0$; rhaid i / must have $x > 2$, felly / so $x = 4$`] }
    ],
    c: [
      ["Diffiniad logarithm", "Definition of a logarithm", R`$a^x = y \Leftrightarrow \log_a y = x$`, R`$a^x = y \Leftrightarrow \log_a y = x$`],
      ["Deddf lluosi", "Multiplication law", R`$\log_a m + \log_a n = \log_a(mn)$`, R`$\log_a m + \log_a n = \log_a(mn)$`],
      ["Deddf rhannu", "Division law", R`$\log_a m - \log_a n = \log_a\left(\dfrac{m}{n}\right)$`, R`$\log_a m - \log_a n = \log_a\left(\dfrac{m}{n}\right)$`],
      ["Deddf pŵer", "Power law", R`$k\log_a m = \log_a(m^k)$`, R`$k\log_a m = \log_a(m^k)$`],
      ["Gwerthoedd arbennig", "Special values", R`$\log_a a = 1$, $\log_a 1 = 0$`, R`$\log_a a = 1$, $\log_a 1 = 0$`],
      [R`$e$ ac $\ln$`, R`$e$ and $\ln$`, R`$\ln x = \log_e x$, felly $e^{\ln x} = x$ ac $\ln(e^x) = x$.`, R`$\ln x = \log_e x$, so $e^{\ln x} = x$ and $\ln(e^x) = x$.`],
      [R`Graddiant $y = e^{kx}$`, R`Gradient of $y = e^{kx}$`, R`$\dfrac{dy}{dx} = ke^{kx}$`, R`$\dfrac{dy}{dx} = ke^{kx}$`],
      ["Model twf neu ddadfeiliad", "Growth or decay model", R`$y = Ae^{kt}$: $k > 0$ twf, $k < 0$ dadfeiliad. $A$ yw'r gwerth cychwynnol.`, R`$y = Ae^{kt}$: $k > 0$ growth, $k < 0$ decay. $A$ is the starting value.`],
      [R`Llinellu $y = ax^n$`, R`Linearising $y = ax^n$`, R`$\log y = \log a + n\log x$: plotio $\log y$ yn erbyn $\log x$; graddiant $n$.`, R`$\log y = \log a + n\log x$: plot $\log y$ against $\log x$; gradient $n$.`],
      [R`Llinellu $y = ab^x$`, R`Linearising $y = ab^x$`, R`$\log y = \log a + x\log b$: plotio $\log y$ yn erbyn $x$; graddiant $\log b$.`, R`$\log y = \log a + x\log b$: plot $\log y$ against $x$; gradient $\log b$.`]
    ],
    d: [
      { d: 1, m: 1, q: [R`Mae'r graff yn dangos $y = 2^x$. Defnyddiwch logarithmau i ddarganfod $x$ pan mae $y = 5$ (2 le degol), a gwiriwch ar y graff.`, R`The graph shows $y = 2^x$. Use logarithms to find $x$ when $y = 5$ (2 decimal places), and check on the graph.`],
        g: GR({ x: [-1, 3.5], y: [0, 10], xt: 0.5, yt: 1, fns: [{ f: (x) => 2 ** x, c: 0 }, { f: () => 5, c: 1, dash: 1, to: 2.32 }], lines: [[2.32, 0, 2.32, 5, 1, "dash"]], pts: [[2.32, 5, "", 9]] }),
        a: [["$x =$", 2.32, 0.005]], h: [R`$x = \log_2 5 = \dfrac{\ln 5}{\ln 2}$`, R`$x = \log_2 5 = \dfrac{\ln 5}{\ln 2}$`], s: [R`$x = \dfrac{\ln 5}{\ln 2} = 2.32$`] },
      { d: 3, m: 3, q: [R`Mae'r data'n dilyn $y = ax^n$. Mae'r graff yn dangos $\log_{10} y$ yn erbyn $\log_{10} x$. Darganfyddwch $n$ ac $a$.`, R`The data follow $y = ax^n$. The graph shows $\log_{10} y$ against $\log_{10} x$. Find $n$ and $a$.`],
        g: GR({ x: [0, 1.3], y: [0, 3], xt: 0.2, yt: 0.5, xl: "log x", yl: "log y", fns: [{ f: (x) => 0.3 + 2 * x, to: 1.25 }], pts: [[0, 0.3, "(0, 0.30)", 0], [1, 2.3, "(1.0, 2.30)", 0]] }),
        a: [["$n =$", 2, 0.01], ["$a =$", 2.0, 0.01]], h: [R`$\log y = \log a + n\log x$: graddiant $n$, rhyngdoriad $\log a$.`, R`$\log y = \log a + n\log x$: gradient $n$, intercept $\log a$.`], s: [R`$n = \dfrac{2.30 - 0.30}{1.0} = 2$`, R`$a = 10^{0.30} = 2.0$`] },
      { d: 3, m: 3, q: [R`Mae'r data'n dilyn $y = ab^x$. Mae'r graff yn dangos $\log_{10} y$ yn erbyn $x$. Darganfyddwch $a$ a $b$ (3 ffigur ystyrlon).`, R`The data follow $y = ab^x$. The graph shows $\log_{10} y$ against $x$. Find $a$ and $b$ (3 significant figures).`],
        g: GR({ x: [0, 11], y: [0, 3.5], xt: 2, yt: 0.5, yl: "log y", fns: [{ f: (x) => 1 + 0.2 * x, to: 10.5 }], pts: [[0, 1, "(0, 1.0)", 0], [10, 3, "(10, 3.0)", 0]] }),
        a: [["$a =$", 10, 0.01], ["$b =$", 1.58, 0.005]], h: [R`$\log y = \log a + x\log b$.`, R`$\log y = \log a + x\log b$.`], s: [R`$\log a = 1 \Rightarrow a = 10$`, R`$\log b = \dfrac{3 - 1}{10} = 0.2 \Rightarrow b = 10^{0.2} = 1.58$`] },
      { d: 2, m: 2, q: [R`Mae màs sylwedd yn dilyn $m = 80e^{-kt}$. Defnyddiwch y pwynt $(10, 29.4)$ ar y graff i ddarganfod $k$ (2 ffigur ystyrlon).`, R`The mass of a substance follows $m = 80e^{-kt}$. Use the point $(10, 29.4)$ on the graph to find $k$ (2 significant figures).`],
        g: GR({ x: [0, 32], y: [0, 90], xt: 5, yt: 10, xl: "t", yl: "m", fns: [{ f: (t) => 80 * Math.exp(-0.1 * t), to: 30 }], pts: [[0, 80, "(0, 80)", 0], [10, 29.4, "(10, 29.4)", 0]] }),
        a: [["$k =$", 0.10, 0.002]], h: [R`$29.4 = 80e^{-10k}$; cymerwch $\ln$.`, R`$29.4 = 80e^{-10k}$; take $\ln$.`], s: [R`$e^{-10k} = \dfrac{29.4}{80} = 0.3675$`, R`$-10k = \ln 0.3675 = -1.001 \Rightarrow k = 0.10$`] },
      { d: 2, m: 3, q: [R`Mae'r tabl yn dangos poblogaeth. Mae'n cael ei modelu gan $P = Ae^{kt}$. Defnyddiwch $t = 0$ a $t = 5$ i ddarganfod $A$ a $k$ (2 ffigur ystyrlon), yna rhagfynegwch $P$ pan $t = 10$.`, R`The table shows a population. It is modelled by $P = Ae^{kt}$. Use $t = 0$ and $t = 5$ to find $A$ and $k$ (2 significant figures), then predict $P$ when $t = 10$.`],
        tbl: { h: [R`$t$ / blynyddoedd / years`, "0", "5"], r: [[R`$P$`, "500", "815"]] }, a: [["$A =$", 500, 0.5], ["$k =$", 0.098, 0.001], ["$P(10)$", 1330, 10]],
        h: [R`$815 = 500e^{5k}$. Ar gyfer $P(10)$, sylwch fod $e^{10k} = (e^{5k})^2$.`, R`$815 = 500e^{5k}$. For $P(10)$, notice $e^{10k} = (e^{5k})^2$.`], s: [R`$A = 500$`, R`$e^{5k} = 1.63 \Rightarrow k = \dfrac{\ln 1.63}{5} = 0.098$`, R`$P(10) = 500 \times 1.63^2 = 1330$ (3 ff.y. / s.f.)`] }
    ]
  });

  P("differentiation", {
    q: [
      { m: 4, q: [R`Darganfyddwch gyfesurynnau $x$ pwyntiau arhosol $y = x^3 - 6x^2 + 9x + 1$.`, R`Find the $x$-coordinates of the stationary points of $y = x^3 - 6x^2 + 9x + 1$.`], a: [["$x =$", 1, 0.01], ["$x =$", 3, 0.01]], u: 1,
        h: [R`Gosodwch $\dfrac{dy}{dx} = 0$.`, R`Set $\dfrac{dy}{dx} = 0$.`], s: [R`$\dfrac{dy}{dx} = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$`, R`$x = 1$ neu / or $x = 3$`] }
    ],
    c: [
      [R`Differu $x^n$`, R`Differentiating $x^n$`, R`$\dfrac{d}{dx}(x^n) = nx^{n - 1}$`, R`$\dfrac{d}{dx}(x^n) = nx^{n - 1}$`],
      ["Deilliad cysonyn", "Derivative of a constant", "Sero.", "Zero."],
      [R`Ystyr $\dfrac{dy}{dx}$`, R`Meaning of $\dfrac{dy}{dx}$`, "Graddiant y gromlin (y tangiad) mewn pwynt; cyfradd newid $y$ gyda $x$.", "The gradient of the curve (the tangent) at a point; the rate of change of $y$ with $x$."],
      ["Differu o egwyddorion sylfaenol", "Differentiation from first principles", R`$f'(x) = \lim_{h \to 0} \dfrac{f(x + h) - f(x)}{h}$`, R`$f'(x) = \lim_{h \to 0} \dfrac{f(x + h) - f(x)}{h}$`],
      ["Hafaliad tangiad", "Equation of a tangent", R`$y - y_1 = m(x - x_1)$ gydag $m = \dfrac{dy}{dx}$ yn y pwynt.`, R`$y - y_1 = m(x - x_1)$ with $m = \dfrac{dy}{dx}$ at the point.`],
      ["Graddiant normal", "Gradient of a normal", R`$-\dfrac{1}{m}$, lle $m$ yw graddiant y tangiad.`, R`$-\dfrac{1}{m}$, where $m$ is the gradient of the tangent.`],
      ["Pwyntiau arhosol", "Stationary points", R`Lle mae $\dfrac{dy}{dx} = 0$.`, R`Where $\dfrac{dy}{dx} = 0$.`],
      ["Prawf yr ail ddeilliad", "Second derivative test", R`$\dfrac{d^2y}{dx^2} > 0$: isafbwynt. $\dfrac{d^2y}{dx^2} < 0$: uchafbwynt.`, R`$\dfrac{d^2y}{dx^2} > 0$: minimum. $\dfrac{d^2y}{dx^2} < 0$: maximum.`],
      ["Ffwythiant cynyddol", "Increasing function", R`$f'(x) > 0$. Lleihaol: $f'(x) < 0$.`, R`$f'(x) > 0$. Decreasing: $f'(x) < 0$.`],
      ["Differu term wrth derm", "Differentiating term by term", R`Ysgrifennwch bob term fel $ax^n$ yn gyntaf, e.e. $\dfrac{3}{x^2} = 3x^{-2}$, $\sqrt{x} = x^{\frac{1}{2}}$.`, R`Write each term as $ax^n$ first, e.g. $\dfrac{3}{x^2} = 3x^{-2}$, $\sqrt{x} = x^{\frac{1}{2}}$.`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r graff yn dangos $y = x^2$ a'i thangiad yn $(3, 9)$. Darganfyddwch hafaliad y tangiad yn y ffurf $y = mx + c$.`, R`The graph shows $y = x^2$ and its tangent at $(3, 9)$. Find the equation of the tangent in the form $y = mx + c$.`],
        g: GR({ x: [-1, 5], y: [-10, 20], xt: 1, yt: 5, fns: [{ f: (x) => x * x, c: 0 }, { f: (x) => 6 * x - 9, c: 1 }], pts: [[3, 9, "(3, 9)", 9]] }), a: [["$m =$", 6, 0.01], ["$c =$", -9, 0.01]],
        h: [R`$\dfrac{dy}{dx} = 2x$`, R`$\dfrac{dy}{dx} = 2x$`], s: [R`$m = 2(3) = 6$`, R`$y - 9 = 6(x - 3) \Rightarrow y = 6x - 9$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos $y = x^3 - 3x$. Darganfyddwch gyfesurynnau'r uchafbwynt.`, R`The graph shows $y = x^3 - 3x$. Find the coordinates of the maximum point.`],
        g: GR({ x: [-2.5, 2.5], y: [-4, 4], xt: 1, yt: 1, fns: [{ f: (x) => x ** 3 - 3 * x }], pts: [[-1, 2, "", 1], [1, -2, "", 2]] }), a: [["$x$", -1, 0.01], ["$y$", 2, 0.01]],
        h: [R`$\dfrac{dy}{dx} = 3x^2 - 3 = 0$`, R`$\dfrac{dy}{dx} = 3x^2 - 3 = 0$`], s: [R`$x = \pm 1$`, R`Uchafbwynt / maximum: $x = -1$, $y = -1 + 3 = 2$`] },
      { d: 2, m: 1, q: [R`Mae'r graff yn dangos y ffwythiant graddiant $\dfrac{dy}{dx} = 2x - 4$ ar gyfer cromlin. Ar ba werth $x$ mae gan y gromlin bwynt arhosol, ac a yw'n uchafbwynt neu'n isafbwynt?`, R`The graph shows the gradient function $\dfrac{dy}{dx} = 2x - 4$ for a curve. At what $x$ does the curve have a stationary point, and is it a maximum or minimum?`],
        g: GR({ x: [-1, 5], y: [-6, 6], xt: 1, yt: 2, yl: "dy/dx", fns: [{ f: (x) => 2 * x - 4 }], pts: [[2, 0, "", 1]] }), a: [["$x =$", 2, 0.01]],
        h: [R`Pwynt arhosol: $\dfrac{dy}{dx} = 0$. Mae'r graddiant yn newid o negatif i bositif.`, R`Stationary point: $\dfrac{dy}{dx} = 0$. The gradient changes from negative to positive.`], s: [R`$x = 2$`, [R`Negatif → positif: isafbwynt.`, R`Negative → positive: a minimum.`]] },
      { d: 2, m: 3, q: [R`Mae'r graff yn dangos $y = x^2$ a'r normal iddi yn $(1, 1)$. Darganfyddwch ble mae'r normal yn croesi'r echelin $y$.`, R`The graph shows $y = x^2$ and the normal to it at $(1, 1)$. Find where the normal crosses the $y$-axis.`],
        g: GR({ x: [-2, 3], y: [-1, 5], xt: 1, yt: 1, equal: 1, fns: [{ f: (x) => x * x, c: 0 }, { f: (x) => -0.5 * x + 1.5, c: 1 }], pts: [[1, 1, "(1, 1)", 9], [0, 1.5, "", 1]] }), a: [["$y$", 1.5, 0.005]],
        h: [R`Graddiant y tangiad $= 2$; graddiant y normal $= -\dfrac{1}{2}$.`, R`Tangent gradient $= 2$; normal gradient $= -\dfrac{1}{2}$.`], s: [R`$y - 1 = -\dfrac{1}{2}(x - 1) \Rightarrow y = -\dfrac{1}{2}x + \dfrac{3}{2}$`, R`Croesi'r echelin $y$ / crosses the $y$-axis at $(0, 1.5)$`] },
      { d: 2, m: 2, q: [R`Mae'r graff yn dangos cord ar $y = x^2$ o $x = 1$ i $x = 1.1$. Cyfrifwch raddiant y cord. Beth yw terfan y graddiant hwn wrth i'r ail bwynt agosáu at $x = 1$?`, R`The graph shows a chord on $y = x^2$ from $x = 1$ to $x = 1.1$. Calculate the gradient of the chord. What is the limit of this gradient as the second point approaches $x = 1$?`],
        g: GR({ x: [0.6, 1.4], y: [0.4, 1.9], xt: 0.1, yt: 0.25, fns: [{ f: (x) => x * x, c: 0 }, { f: (x) => 1 + 2.1 * (x - 1), from: 0.75, to: 1.3, c: 1, dash: 1 }], pts: [[1, 1, "(1, 1)", 9], [1.1, 1.21, "(1.1, 1.21)", 9]] }),
        a: [["Graddiant cord / chord gradient", 2.1, 0.005], ["Terfan / limit", 2, 0.01]], h: [R`Graddiant $= \dfrac{1.21 - 1}{0.1}$. Ar gyfer $x = 1 + h$: $\dfrac{(1 + h)^2 - 1}{h} = 2 + h$.`, R`Gradient $= \dfrac{1.21 - 1}{0.1}$. For $x = 1 + h$: $\dfrac{(1 + h)^2 - 1}{h} = 2 + h$.`],
        s: [R`$\dfrac{0.21}{0.1} = 2.1$`, R`$2 + h \to 2$ wrth i / as $h \to 0$`] }
    ]
  });

  P("integration", {
    q: [
      { m: 3, q: [R`Cyfrifwch $\displaystyle\int_1^3 (3x^2 - 2x)\,dx$.`, R`Calculate $\displaystyle\int_1^3 (3x^2 - 2x)\,dx$.`], a: [["", 18, 0.01]], h: [R`Integrwch: $x^3 - x^2$.`, R`Integrate: $x^3 - x^2$.`], s: [R`$\left[x^3 - x^2\right]_1^3 = (27 - 9) - (1 - 1) = 18$`] }
    ],
    c: [
      [R`Integru $x^n$`, R`Integrating $x^n$`, R`$\displaystyle\int x^n\,dx = \dfrac{x^{n + 1}}{n + 1} + c$, ar gyfer $n \neq -1$`, R`$\displaystyle\int x^n\,dx = \dfrac{x^{n + 1}}{n + 1} + c$, for $n \neq -1$`],
      ["Cysonyn integru", "Constant of integration", R`$+ c$ ar bob integryn amhendant, gan fod deilliad cysonyn yn sero.`, R`$+ c$ on every indefinite integral, since the derivative of a constant is zero.`],
      ["Integryn pendant", "Definite integral", R`$\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$`, R`$\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$`],
      ["Arwynebedd o dan gromlin", "Area under a curve", R`$\displaystyle\int_a^b y\,dx$ (rhwng y gromlin a'r echelin $x$).`, R`$\displaystyle\int_a^b y\,dx$ (between the curve and the $x$-axis).`],
      ["Arwynebedd o dan yr echelin", "Area below the axis", "Mae'r integryn yn negatif; cymerwch y maint. Integrwch bob rhan ar wahân os yw'r gromlin yn croesi'r echelin.", "The integral is negative; take its size. Integrate each part separately if the curve crosses the axis."],
      ["Arwynebedd rhwng cromlin a llinell", "Area between a curve and a line", R`$\displaystyle\int_a^b (\text{uchaf} - \text{isaf})\,dx$`, R`$\displaystyle\int_a^b (\text{upper} - \text{lower})\,dx$`],
      ["Darganfod cromlin o'i graddiant", "Finding a curve from its gradient", R`Integrwch $\dfrac{dy}{dx}$, yna defnyddiwch bwynt hysbys i ddarganfod $c$.`, R`Integrate $\dfrac{dy}{dx}$, then use a known point to find $c$.`],
      ["Integru pwerau ffracsiynol", "Integrating fractional powers", R`E.e. $\displaystyle\int \sqrt{x}\,dx = \dfrac{x^{\frac{3}{2}}}{\frac{3}{2}} = \dfrac{2}{3}x^{\frac{3}{2}} + c$`, R`E.g. $\displaystyle\int \sqrt{x}\,dx = \dfrac{x^{\frac{3}{2}}}{\frac{3}{2}} = \dfrac{2}{3}x^{\frac{3}{2}} + c$`],
      ["Integru cysonyn", "Integrating a constant", R`$\displaystyle\int k\,dx = kx + c$`, R`$\displaystyle\int k\,dx = kx + c$`],
      ["Integru fel gwrthdro differu", "Integration as reverse differentiation", R`Os yw $\dfrac{dy}{dx} = f(x)$, yna $y = \displaystyle\int f(x)\,dx$.`, R`If $\dfrac{dy}{dx} = f(x)$, then $y = \displaystyle\int f(x)\,dx$.`]
    ],
    d: [
      { d: 1, m: 2, q: [R`Darganfyddwch yr arwynebedd wedi'i liwio o dan $y = x^2$ rhwng $x = 0$ ac $x = 3$.`, R`Find the shaded area under $y = x^2$ between $x = 0$ and $x = 3$.`],
        g: GR({ x: [-0.5, 3.5], y: [0, 11], xt: 1, yt: 2, fns: [{ f: (x) => x * x, from: -0.5, to: 3.4 }], shade: [{ f: (x) => x * x, from: 0, to: 3, c: 0 }] }), a: [["", 9, 0.01]],
        h: [R`$\displaystyle\int_0^3 x^2\,dx$`, R`$\displaystyle\int_0^3 x^2\,dx$`], s: [R`$\left[\dfrac{x^3}{3}\right]_0^3 = 9 - 0 = 9$`] },
      { d: 2, m: 3, q: [R`Darganfyddwch yr arwynebedd wedi'i liwio rhwng $y = 4 - x^2$ a'r echelin $x$ (2 le degol).`, R`Find the shaded area between $y = 4 - x^2$ and the $x$-axis (2 decimal places).`],
        g: GR({ x: [-3, 3], y: [-2, 5], xt: 1, yt: 1, fns: [{ f: (x) => 4 - x * x, from: -2.6, to: 2.6 }], shade: [{ f: (x) => 4 - x * x, from: -2, to: 2, c: 0 }] }), a: [["", 10.67, 0.005]],
        h: [R`Mae'n croesi'r echelin ar $x = \pm 2$.`, R`It crosses the axis at $x = \pm 2$.`], s: [R`$\left[4x - \dfrac{x^3}{3}\right]_{-2}^{2} = \left(8 - \dfrac{8}{3}\right) - \left(-8 + \dfrac{8}{3}\right) = \dfrac{32}{3} = 10.67$`] },
      { d: 2, m: 3, q: [R`Mae'r graff yn dangos $y = x(x - 3)$. Darganfyddwch yr arwynebedd wedi'i liwio rhwng y gromlin a'r echelin $x$.`, R`The graph shows $y = x(x - 3)$. Find the shaded area between the curve and the $x$-axis.`],
        g: GR({ x: [-1, 4], y: [-3, 4], xt: 1, yt: 1, fns: [{ f: (x) => x * (x - 3), from: -0.7, to: 3.7 }], shade: [{ f: () => 0, g: (x) => x * (x - 3), from: 0, to: 3, c: 1 }] }), a: [["", 4.5, 0.01]],
        h: [R`Mae'r integryn yn negatif gan fod yr arwynebedd o dan yr echelin.`, R`The integral is negative because the area is below the axis.`], s: [R`$\displaystyle\int_0^3 (x^2 - 3x)\,dx = \left[\dfrac{x^3}{3} - \dfrac{3x^2}{2}\right]_0^3 = 9 - 13.5 = -4.5$`, [R`Arwynebedd $= 4.5$`, R`Area $= 4.5$`]] },
      { d: 3, m: 3, q: [R`Darganfyddwch yr arwynebedd wedi'i liwio rhwng $y = x$ ac $y = x^2$ (3 lle degol).`, R`Find the shaded area between $y = x$ and $y = x^2$ (3 decimal places).`],
        g: GR({ x: [-0.3, 1.5], y: [-0.3, 1.6], xt: 0.5, yt: 0.5, equal: 1, fns: [{ f: (x) => x, c: 1 }, { f: (x) => x * x, c: 0 }], shade: [{ f: (x) => x, g: (x) => x * x, from: 0, to: 1, c: 0 }], pts: [[1, 1, "(1, 1)", 9]] }), a: [["", 0.167, 0.0005]],
        h: [R`$\displaystyle\int_0^1 (x - x^2)\,dx$`, R`$\displaystyle\int_0^1 (x - x^2)\,dx$`], s: [R`$\left[\dfrac{x^2}{2} - \dfrac{x^3}{3}\right]_0^1 = \dfrac{1}{2} - \dfrac{1}{3} = \dfrac{1}{6} = 0.167$`] },
      { d: 2, m: 3, q: [R`Darganfyddwch yr arwynebedd wedi'i liwio o dan $y = \dfrac{2}{x^2}$ rhwng $x = 1$ ac $x = 4$.`, R`Find the shaded area under $y = \dfrac{2}{x^2}$ between $x = 1$ and $x = 4$.`],
        g: GR({ x: [0, 5], y: [0, 3], xt: 1, yt: 0.5, fns: [{ f: (x) => 2 / (x * x), from: 0.8, to: 4.9 }], shade: [{ f: (x) => 2 / (x * x), from: 1, to: 4, c: 0 }] }), a: [["", 1.5, 0.005]],
        h: [R`$\dfrac{2}{x^2} = 2x^{-2}$`, R`$\dfrac{2}{x^2} = 2x^{-2}$`], s: [R`$\displaystyle\int_1^4 2x^{-2}\,dx = \left[-\dfrac{2}{x}\right]_1^4 = -\dfrac{1}{2} + 2 = 1.5$`] }
    ]
  });

  const arrow = (x1, y1, x2, y2, c = 0) => [x1, y1, x2, y2, c, "arrow"];
  P("vectors2d", {
    q: [
      { m: 2, q: [R`Darganfyddwch faint $\mathbf{a} = 3\mathbf{i} + 4\mathbf{j}$ a'r ongl mae'n ei gwneud â $\mathbf{i}$ (1 lle degol).`, R`Find the magnitude of $\mathbf{a} = 3\mathbf{i} + 4\mathbf{j}$ and the angle it makes with $\mathbf{i}$ (1 decimal place).`], a: [["Maint / magnitude", 5, 0.01], ["$\\theta$ / °", 53.1, 0.05]],
        h: [R`$|\mathbf{a}| = \sqrt{3^2 + 4^2}$, $\tan\theta = \dfrac{4}{3}$.`, R`$|\mathbf{a}| = \sqrt{3^2 + 4^2}$, $\tan\theta = \dfrac{4}{3}$.`], s: [R`$|\mathbf{a}| = 5$`, R`$\theta = \tan^{-1}\dfrac{4}{3} = 53.1°$`] },
      { m: 1, q: [R`Mae gan $A$ fector safle $\mathbf{i} + 2\mathbf{j}$ ac mae gan $B$ fector safle $4\mathbf{i} + 6\mathbf{j}$. Darganfyddwch $\overrightarrow{AB}$ yn y ffurf $p\mathbf{i} + q\mathbf{j}$.`, R`$A$ has position vector $\mathbf{i} + 2\mathbf{j}$ and $B$ has position vector $4\mathbf{i} + 6\mathbf{j}$. Find $\overrightarrow{AB}$ in the form $p\mathbf{i} + q\mathbf{j}$.`], a: [["$p =$", 3, 0.01], ["$q =$", 4, 0.01]],
        h: [R`$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$`, R`$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$`], s: [R`$(4 - 1)\mathbf{i} + (6 - 2)\mathbf{j} = 3\mathbf{i} + 4\mathbf{j}$`] },
      { m: 2, q: [R`Darganfyddwch y fector uned i gyfeiriad $6\mathbf{i} - 8\mathbf{j}$, yn y ffurf $p\mathbf{i} + q\mathbf{j}$.`, R`Find the unit vector in the direction of $6\mathbf{i} - 8\mathbf{j}$, in the form $p\mathbf{i} + q\mathbf{j}$.`], a: [["$p =$", 0.6, 0.005], ["$q =$", -0.8, 0.005]],
        h: [R`Rhannwch â'r maint.`, R`Divide by the magnitude.`], s: [R`$|6\mathbf{i} - 8\mathbf{j}| = 10$`, R`$0.6\mathbf{i} - 0.8\mathbf{j}$`] }
    ],
    c: [
      ["Maint fector", "Magnitude of a vector", R`$|x\mathbf{i} + y\mathbf{j}| = \sqrt{x^2 + y^2}$`, R`$|x\mathbf{i} + y\mathbf{j}| = \sqrt{x^2 + y^2}$`],
      ["Cyfeiriad fector", "Direction of a vector", R`Ongl gyda $\mathbf{i}$: $\tan\theta = \dfrac{y}{x}$ (gwiriwch y pedrant).`, R`Angle with $\mathbf{i}$: $\tan\theta = \dfrac{y}{x}$ (check the quadrant).`],
      ["Fector safle", "Position vector", R`Fector o'r tarddbwynt $O$ i bwynt: $\overrightarrow{OA} = \mathbf{a}$.`, R`Vector from the origin $O$ to a point: $\overrightarrow{OA} = \mathbf{a}$.`],
      [R`$\overrightarrow{AB}$`, R`$\overrightarrow{AB}$`, R`$\mathbf{b} - \mathbf{a}$`, R`$\mathbf{b} - \mathbf{a}$`],
      ["Fector uned", "Unit vector", R`Fector â maint $1$: $\hat{\mathbf{a}} = \dfrac{\mathbf{a}}{|\mathbf{a}|}$.`, R`A vector of magnitude $1$: $\hat{\mathbf{a}} = \dfrac{\mathbf{a}}{|\mathbf{a}|}$.`],
      ["Fectorau paralel", "Parallel vectors", R`Mae un yn lluosrif sgalar o'r llall: $\mathbf{b} = k\mathbf{a}$.`, R`One is a scalar multiple of the other: $\mathbf{b} = k\mathbf{a}$.`],
      ["Adio fectorau", "Adding vectors", R`Adio'r cydrannau: $(a\mathbf{i} + b\mathbf{j}) + (c\mathbf{i} + d\mathbf{j}) = (a + c)\mathbf{i} + (b + d)\mathbf{j}$`, R`Add the components: $(a\mathbf{i} + b\mathbf{j}) + (c\mathbf{i} + d\mathbf{j}) = (a + c)\mathbf{i} + (b + d)\mathbf{j}$`],
      ["Canolbwynt", "Midpoint", R`Fector safle canolbwynt $AB$: $\tfrac{1}{2}(\mathbf{a} + \mathbf{b})$.`, R`Position vector of the midpoint of $AB$: $\tfrac{1}{2}(\mathbf{a} + \mathbf{b})$.`],
      ["Pellter rhwng dau bwynt", "Distance between two points", R`$|\mathbf{b} - \mathbf{a}|$`, R`$|\mathbf{b} - \mathbf{a}|$`],
      ["Fectorau hafal", "Equal vectors", "Yr un maint a'r un cyfeiriad (gall fod mewn safleoedd gwahanol).", "The same magnitude and direction (they can be in different places)."]
    ],
    d: [
      { d: 1, m: 2, q: [R`Mae'r saeth ar y grid yn dangos fector $\overrightarrow{PQ}$. Ysgrifennwch ef yn y ffurf $p\mathbf{i} + q\mathbf{j}$ a darganfyddwch ei faint.`, R`The arrow on the grid shows vector $\overrightarrow{PQ}$. Write it in the form $p\mathbf{i} + q\mathbf{j}$ and find its magnitude.`],
        g: GR({ x: [0, 6], y: [0, 5], xt: 1, yt: 1, equal: 1, lines: [arrow(1, 1, 5, 4, 0)], pts: [[1, 1, "P", 1]], txt: [[5.15, 4.2, "Q", 1, "start"]] }), a: [["$p =$", 4, 0.01], ["$q =$", 3, 0.01], ["Maint / magnitude", 5, 0.01]],
        h: [R`Cyfrwch y sgwariau ar draws ac i fyny.`, R`Count the squares across and up.`], s: [R`$\overrightarrow{PQ} = 4\mathbf{i} + 3\mathbf{j}$`, R`$|\overrightarrow{PQ}| = \sqrt{16 + 9} = 5$`] },
      mc(1, 1, [R`Yn y diagram, $\overrightarrow{OA} = \mathbf{a}$ ac $\overrightarrow{OB} = \mathbf{b}$. Beth yw $\overrightarrow{AB}$?`, R`In the diagram, $\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$. What is $\overrightarrow{AB}$?`],
        [[R`$\mathbf{b} - \mathbf{a}$`, R`$\mathbf{b} - \mathbf{a}$`], [R`$\mathbf{a} - \mathbf{b}$`, R`$\mathbf{a} - \mathbf{b}$`], [R`$\mathbf{a} + \mathbf{b}$`, R`$\mathbf{a} + \mathbf{b}$`], [R`$-\mathbf{a} - \mathbf{b}$`, R`$-\mathbf{a} - \mathbf{b}$`]],
        [[R`O $A$ i $B$: yn ôl ar hyd $\mathbf{a}$ (sef $-\mathbf{a}$), yna ar hyd $\mathbf{b}$: $-\mathbf{a} + \mathbf{b}$.`, R`From $A$ to $B$: back along $\mathbf{a}$ (that's $-\mathbf{a}$), then along $\mathbf{b}$: $-\mathbf{a} + \mathbf{b}$.`]], [R`Ewch drwy $O$.`, R`Go via $O$.`],
        { g: { x: [-0.5, 6.5], y: [-0.5, 4.5], equal: 1, axes: 0, fixed: 1, lines: [arrow(0, 0, 5.5, 1, 0), arrow(0, 0, 2, 4, 2), arrow(5.5, 1, 2.1, 3.9, 1)], pts: [[0, 0, "", 9]], txt: [[-0.2, -0.2, "O", 9, "end"], [5.8, 1, "A", 9, "start"], [2, 4.3, "B", 9], [2.9, 0.15, "a", 0], [0.7, 2.2, "b", 2, "end"], [4.1, 2.8, "?", 1, "start"]] } }),
      { d: 2, m: 2, q: [R`Mae'r diagram yn dangos $\mathbf{a} = 2\mathbf{i} + \mathbf{j}$ a $\mathbf{b} = \mathbf{i} + 3\mathbf{j}$. Darganfyddwch $\mathbf{a} - \mathbf{b}$ a'i faint (2 le degol).`, R`The diagram shows $\mathbf{a} = 2\mathbf{i} + \mathbf{j}$ and $\mathbf{b} = \mathbf{i} + 3\mathbf{j}$. Find $\mathbf{a} - \mathbf{b}$ and its magnitude (2 decimal places).`],
        g: GR({ x: [-0.5, 4], y: [-0.5, 4], xt: 1, yt: 1, equal: 1, lines: [arrow(0, 0, 2, 1, 0), arrow(0, 0, 1, 3, 2)], txt: [[2.2, 0.9, "a", 0, "start"], [1.15, 3.1, "b", 2, "start"]] }),
        a: [["$p$ ($\\mathbf{i}$)", 1, 0.01], ["$q$ ($\\mathbf{j}$)", -2, 0.01], ["Maint / magnitude", 2.24, 0.005]], h: [R`Tynnwch y cydrannau.`, R`Subtract the components.`], s: [R`$\mathbf{a} - \mathbf{b} = \mathbf{i} - 2\mathbf{j}$`, R`$\sqrt{1 + 4} = \sqrt{5} = 2.24$`] },
      mc(2, 2, [R`Mae $OABC$ yn baralelogram gydag $\overrightarrow{OA} = \mathbf{a}$ ac $\overrightarrow{OC} = \mathbf{c}$. $M$ yw canolbwynt $AB$. Beth yw $\overrightarrow{OM}$?`, R`$OABC$ is a parallelogram with $\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OC} = \mathbf{c}$. $M$ is the midpoint of $AB$. What is $\overrightarrow{OM}$?`],
        [[R`$\mathbf{a} + \tfrac{1}{2}\mathbf{c}$`, R`$\mathbf{a} + \tfrac{1}{2}\mathbf{c}$`], [R`$\tfrac{1}{2}(\mathbf{a} + \mathbf{c})$`, R`$\tfrac{1}{2}(\mathbf{a} + \mathbf{c})$`], [R`$\tfrac{1}{2}\mathbf{a} + \mathbf{c}$`, R`$\tfrac{1}{2}\mathbf{a} + \mathbf{c}$`], [R`$\mathbf{a} + \mathbf{c}$`, R`$\mathbf{a} + \mathbf{c}$`]],
        [[R`$\overrightarrow{AB} = \overrightarrow{OC} = \mathbf{c}$ (ochrau cyferbyn paralelogram). Felly $\overrightarrow{OM} = \mathbf{a} + \tfrac{1}{2}\mathbf{c}$.`, R`$\overrightarrow{AB} = \overrightarrow{OC} = \mathbf{c}$ (opposite sides of a parallelogram). So $\overrightarrow{OM} = \mathbf{a} + \tfrac{1}{2}\mathbf{c}$.`]], [R`Ewch o $O$ i $A$, yna hanner ffordd ar hyd $AB$.`, R`Go from $O$ to $A$, then half-way along $AB$.`],
        { g: { x: [-0.5, 7.5], y: [-0.6, 3.6], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0], [5, 0], [6.5, 3], [1.5, 3]], 0, 0.1]], lines: [arrow(0, 0, 5, 0, 0), arrow(0, 0, 1.5, 3, 2), arrow(0, 0, 5.75, 1.5, 1)], pts: [[5.75, 1.5, "", 1]], txt: [[-0.2, -0.3, "O", 9], [5.1, -0.35, "A", 9], [6.7, 3.2, "B", 9], [1.4, 3.3, "C", 9], [2.5, -0.35, "a", 0], [0.5, 1.6, "c", 2, "end"], [6.0, 1.5, "M", 1, "start"]] } }),
      { d: 1, m: 1, q: [R`Mae gan $P$ fector safle $-2\mathbf{i} + 3\mathbf{j}$ ac mae gan $Q$ fector safle $4\mathbf{i} - 5\mathbf{j}$. Darganfyddwch y pellter $PQ$.`, R`$P$ has position vector $-2\mathbf{i} + 3\mathbf{j}$ and $Q$ has position vector $4\mathbf{i} - 5\mathbf{j}$. Find the distance $PQ$.`],
        g: GR({ x: [-3, 5], y: [-6, 4], xt: 1, yt: 1, equal: 1, lines: [[-2, 3, 4, -5, 3, "dash"]], pts: [[-2, 3, "P", 1], [4, -5, "Q", 1]] }), a: [["$PQ$", 10, 0.01]],
        h: [R`$\overrightarrow{PQ} = \mathbf{q} - \mathbf{p}$, yna'r maint.`, R`$\overrightarrow{PQ} = \mathbf{q} - \mathbf{p}$, then the magnitude.`], s: [R`$\overrightarrow{PQ} = 6\mathbf{i} - 8\mathbf{j}$`, R`$PQ = \sqrt{36 + 64} = 10$`] }
    ]
  });
})();
