// Level 2 Additional Maths lessons, Units 1 (Algebra) and 2 (Calculus): short steps, worked examples and quick checks.
(() => {
  const R = String.raw;
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });
  const K = (...rows) => rows;

  L["am-surds"] = { parts: [
    P("Beth yw swrd a sut i'w symleiddio", "What a surd is and how to simplify it",
      T(R`Mae $\sqrt9 = 3$ yn union, ond does dim rhif cymarebol sy'n sgwario i $2$. Felly rydyn ni'n gadael $\sqrt2$ fel y mae: dyna **swrd**. Mae cadw swrdiau'n rhoi atebion **union**, yn lle degolion wedi'u talgrynnu, a dyna pam mae papur heb gyfrifiannell yn eu defnyddio.`, R`$\sqrt9 = 3$ exactly, but no rational number squares to $2$. So we leave $\sqrt2$ as it is: that is a **surd**. Keeping surds gives **exact** answers instead of rounded decimals, which is why a non-calculator paper uses them.`,
        { key: K(["Swrd", "Surd", "Ail isradd sydd ddim yn rhif cymarebol", "A square root that is not a rational number"], ["Cymarebu", "Rationalise", "Tynnu swrd o'r enwadur", "Remove a surd from the denominator"], ["Cyfiau", "Conjugate", "$a - \\sqrt b$ ar gyfer $a + \\sqrt b$", "$a - \\sqrt b$ for $a + \\sqrt b$"]) }),
      T(R`I symleiddio, chwiliwch am y **sgwâr mwyaf** sy'n ffactor: $4, 9, 16, 25, 36, 49, 64, 81, 100$. Er enghraifft $\sqrt{75} = \sqrt{25 \times 3} = 5\sqrt3$. Os dewiswch sgwâr llai ($\sqrt{72} = 2\sqrt{18}$), dydych chi ddim wedi gorffen.`, R`To simplify, look for the **largest square** factor: $4, 9, 16, 25, 36, 49, 64, 81, 100$. For example $\sqrt{75} = \sqrt{25 \times 3} = 5\sqrt3$. If you pick a smaller square ($\sqrt{72} = 2\sqrt{18}$), you haven't finished.`),
      EX(R`Symleiddiwch $\sqrt{98} - \sqrt{32} + \sqrt8$.`, R`Simplify $\sqrt{98} - \sqrt{32} + \sqrt8$.`,
        [R`$\sqrt{98} = 7\sqrt2$, $\sqrt{32} = 4\sqrt2$, $\sqrt8 = 2\sqrt2$`, R`$7\sqrt2 - 4\sqrt2 + 2\sqrt2 = 5\sqrt2$`],
        [R`$\sqrt{98} = 7\sqrt2$, $\sqrt{32} = 4\sqrt2$, $\sqrt8 = 2\sqrt2$`, R`$7\sqrt2 - 4\sqrt2 + 2\sqrt2 = 5\sqrt2$`]),
      MC(R`Beth yw $\sqrt{200}$ wedi'i symleiddio?`, R`What is $\sqrt{200}$ simplified?`, [[R`$10\sqrt2$`, R`$10\sqrt2$`], [R`$2\sqrt{50}$`, R`$2\sqrt{50}$`], [R`$100\sqrt2$`, R`$100\sqrt2$`]],
        R`$200 = 100 \times 2$, a $\sqrt{100} = 10$.`, R`$200 = 100 \times 2$, and $\sqrt{100} = 10$.`)),
    P("Ehangu a chymarebu", "Expanding and rationalising",
      T(R`Wrth ehangu, trinwch $\sqrt a$ fel llythyren, ond cofiwch fod $\sqrt a \times \sqrt a = a$. Mae $(a + \sqrt b)(a - \sqrt b) = a^2 - b$: does dim swrd ar ôl. Dyna'r tric y tu ôl i gymarebu.`, R`When expanding, treat $\sqrt a$ like a letter, but remember $\sqrt a \times \sqrt a = a$. $(a + \sqrt b)(a - \sqrt b) = a^2 - b$: no surd is left. That is the trick behind rationalising.`),
      EX(R`Cymarebwch $\dfrac{4}{\sqrt5 + 1}$.`, R`Rationalise $\dfrac{4}{\sqrt5 + 1}$.`,
        [R`Lluoswch y top a'r gwaelod â $\sqrt5 - 1$`, R`Gwaelod: $5 - 1 = 4$`, R`$\dfrac{4(\sqrt5 - 1)}{4} = \sqrt5 - 1$`],
        [R`Multiply top and bottom by $\sqrt5 - 1$`, R`Bottom: $5 - 1 = 4$`, R`$\dfrac{4(\sqrt5 - 1)}{4} = \sqrt5 - 1$`]),
      MC(R`Beth yw $(4 - \sqrt3)(4 + \sqrt3)$?`, R`What is $(4 - \sqrt3)(4 + \sqrt3)$?`, [[R`$13$`, R`$13$`], [R`$16 - \sqrt3$`, R`$16 - \sqrt3$`], [R`$19$`, R`$19$`]],
        R`$16 - 3 = 13$: mae'r termau canol yn canslo.`, R`$16 - 3 = 13$: the middle terms cancel.`))
  ] };

  L["am-indices"] = { parts: [
    P("Y deddfau a'r indecsau negatif", "The laws and negative indices",
      T(R`Mae $a^3 \times a^2 = (a \cdot a \cdot a)(a \cdot a) = a^5$: dyna pam rydyn ni'n **adio** indecsau wrth luosi. Wrth rannu, mae ffactorau'n canslo, felly rydyn ni'n **tynnu**. Mae $(a^2)^3 = a^2 \cdot a^2 \cdot a^2 = a^6$: **lluosi**.`, R`$a^3 \times a^2 = (a \cdot a \cdot a)(a \cdot a) = a^5$: that is why we **add** indices when multiplying. When dividing, factors cancel, so we **subtract**. $(a^2)^3 = a^2 \cdot a^2 \cdot a^2 = a^6$: **multiply**.`,
        { key: K(["Indecs", "Index", "Y pŵer: faint o weithiau mae'r sail yn cael ei lluosi", "The power: how many times the base is multiplied"], ["Sail", "Base", "Y rhif sy'n cael ei godi i bŵer", "The number raised to a power"], ["Isradd", "Root", "Gwrthdro pŵer, e.e. $\\sqrt[3]{8} = 2$", "The reverse of a power, e.g. $\\sqrt[3]{8} = 2$"]) }),
      T(R`Edrychwch ar y patrwm: $2^3 = 8$, $2^2 = 4$, $2^1 = 2$, $2^0 = 1$, $2^{-1} = \tfrac12$. Bob cam i lawr, rhannwch â $2$. Felly mae $a^0 = 1$ ac mae indecs negatif yn golygu **un drosodd**.`, R`Look at the pattern: $2^3 = 8$, $2^2 = 4$, $2^1 = 2$, $2^0 = 1$, $2^{-1} = \tfrac12$. Each step down, divide by $2$. So $a^0 = 1$ and a negative index means **one over**.`),
      MC(R`Beth yw $\dfrac{x^4}{x^7}$?`, R`What is $\dfrac{x^4}{x^7}$?`, [[R`$x^{-3}$`, R`$x^{-3}$`], [R`$x^3$`, R`$x^3$`], [R`$x^{11}$`, R`$x^{11}$`]],
        R`$4 - 7 = -3$`, R`$4 - 7 = -3$`)),
    P("Indecsau ffracsiynol a hafaliadau", "Fractional indices and equations",
      T(R`Mae $\left(a^{1/2}\right)^2 = a^1 = a$, felly $a^{1/2} = \sqrt a$. Yn yr un ffordd, $a^{1/3} = \sqrt[3]a$. Ar gyfer $a^{m/n}$, mae'r **enwadur** yn rhoi'r isradd a'r **rhifiadur** yn rhoi'r pŵer. Cymerwch yr isradd yn gyntaf i gadw'r rhifau'n fach.`, R`$\left(a^{1/2}\right)^2 = a^1 = a$, so $a^{1/2} = \sqrt a$. In the same way, $a^{1/3} = \sqrt[3]a$. For $a^{m/n}$, the **denominator** gives the root and the **numerator** gives the power. Take the root first to keep the numbers small.`),
      EX(R`Datryswch $8^{x - 1} = 32$.`, R`Solve $8^{x - 1} = 32$.`,
        [R`$8 = 2^3$, $32 = 2^5$`, R`$2^{3(x - 1)} = 2^5$`, R`$3x - 3 = 5$, felly $x = \tfrac83$`],
        [R`$8 = 2^3$, $32 = 2^5$`, R`$2^{3(x - 1)} = 2^5$`, R`$3x - 3 = 5$, so $x = \tfrac83$`]),
      MC(R`Beth yw $125^{-2/3}$?`, R`What is $125^{-2/3}$?`, [[R`$\tfrac1{25}$`, R`$\tfrac1{25}$`], [R`$25$`, R`$25$`], [R`$-25$`, R`$-25$`]],
        R`$\sqrt[3]{125} = 5$, $5^2 = 25$, a'r minws yn rhoi $\tfrac1{25}$.`, R`$\sqrt[3]{125} = 5$, $5^2 = 25$, and the minus gives $\tfrac1{25}$.`))
  ] };

  L["am-proof"] = { parts: [
    P("Unfathiannau a hafalu cyfernodau", "Identities and equating coefficients",
      T(R`Mae $\equiv$ yn golygu "yn hafal ar gyfer **pob** gwerth". Os yw dwy bolynomial yn unfath, rhaid i bob cyfernod gyfateb: y termau $x^2$, y termau $x$ a'r cysonion. Mae hyn yn gadael i chi ddarganfod llythrennau anhysbys.`, R`$\equiv$ means "equal for **every** value". If two polynomials are identical, every coefficient must match: the $x^2$ terms, the $x$ terms and the constants. This lets you find unknown letters.`,
        { key: K(["Unfathiant", "Identity", "Gosodiad sy'n wir ar gyfer pob gwerth", "A statement true for every value"], ["Cyfernod", "Coefficient", "Y rhif o flaen term", "The number in front of a term"], ["Gwrthenghraifft", "Counter-example", "Un achos sy'n dangos bod gosodiad yn anwir", "One case showing a statement is false"]) }),
      EX(R`Darganfyddwch $a$, $b$, $c$ os $a(x + 2)^2 + b \equiv 3x^2 + 12x + c$ a $b = 5$.`, R`Find $a$, $b$, $c$ if $a(x + 2)^2 + b \equiv 3x^2 + 12x + c$ and $b = 5$.`,
        [R`Ehangu: $ax^2 + 4ax + 4a + 5$`, R`$x^2$: $a = 3$; $x$: $4a = 12$ ✓`, R`Cysonyn: $c = 4a + 5 = 17$`],
        [R`Expand: $ax^2 + 4ax + 4a + 5$`, R`$x^2$: $a = 3$; $x$: $4a = 12$ ✓`, R`Constant: $c = 4a + 5 = 17$`]),
      MC(R`Beth yw $k$ os $(x + k)(x - 1) \equiv x^2 + 3x - 4$?`, R`What is $k$ if $(x + k)(x - 1) \equiv x^2 + 3x - 4$?`, [[R`$4$`, R`$4$`], [R`$-4$`, R`$-4$`], [R`$3$`, R`$3$`]],
        R`Cysonyn: $-k = -4$, felly $k = 4$ (gwirio: $x$-term $k - 1 = 3$ ✓).`, R`Constant: $-k = -4$, so $k = 4$ (check: $x$-term $k - 1 = 3$ ✓).`)),
    P("Ysgrifennu prawf", "Writing a proof",
      T(R`Mae prawf yn dadl gyffredinol, nid rhestr o enghreifftiau. Defnyddiwch lythrennau: eilrif $2m$, odrif $2m + 1$. Ar y diwedd, ffactoriwch i ddangos y nodwedd: $2(\dots)$ i ddangos eilrif, $3(\dots)$ i ddangos lluosrif o $3$. Yna ysgrifennwch frawddeg yn dweud beth rydych chi wedi'i ddangos.`, R`A proof is a general argument, not a list of examples. Use letters: even $2m$, odd $2m + 1$. At the end, factorise to show the property: $2(\dots)$ to show even, $3(\dots)$ to show a multiple of $3$. Then write a sentence saying what you have shown.`),
      EX(R`Profwch fod $(n + 3)^2 - (n - 3)^2$ bob amser yn lluosrif o $12$.`, R`Prove that $(n + 3)^2 - (n - 3)^2$ is always a multiple of $12$.`,
        [R`$(n^2 + 6n + 9) - (n^2 - 6n + 9)$`, R`$= 12n$`, R`Mae $n$ yn gyfanrif, felly mae $12n$ yn lluosrif o $12$.`],
        [R`$(n^2 + 6n + 9) - (n^2 - 6n + 9)$`, R`$= 12n$`, R`$n$ is an integer, so $12n$ is a multiple of $12$.`]),
      MC(R`Mae disgybl yn gwirio $n = 1, 2, 3$ ac yn dweud "profwyd". Beth sy'n anghywir?`, R`A pupil checks $n = 1, 2, 3$ and says "proved". What is wrong?`, [[R`Dim ond rhai achosion sydd wedi'u gwirio, nid pob un`, R`Only some cases are checked, not all`], [R`Dylai fod wedi gwirio $n = 0$`, R`They should have checked $n = 0$`], [R`Dim byd`, R`Nothing`]],
        R`Mae enghreifftiau'n dangos, ond mae angen dadl gyffredinol i brofi.`, R`Examples illustrate, but a general argument is needed to prove.`))
  ] };

  L["am-quad"] = { parts: [
    P("Ffactorio a datrys", "Factorising and solving",
      T(R`Os yw dau rif yn lluosi i sero, rhaid i un ohonyn nhw fod yn sero. Dyna pam mae ffactorio'n datrys: os $(x - 2)(x + 5) = 0$, yna $x - 2 = 0$ neu $x + 5 = 0$. Rhaid i'r ochr arall fod yn **sero** yn gyntaf.`, R`If two numbers multiply to zero, one of them must be zero. That is why factorising solves: if $(x - 2)(x + 5) = 0$, then $x - 2 = 0$ or $x + 5 = 0$. The other side must be **zero** first.`,
        { key: K(["Cwadratig", "Quadratic", "Mynegiad gyda $x^2$ fel y pŵer uchaf", "An expression with $x^2$ as the highest power"], ["Gwreiddyn", "Root", "Gwerth $x$ sy'n gwneud y cwadratig yn sero", "A value of $x$ that makes the quadratic zero"], ["Cwblhau'r sgwâr", "Completing the square", "Ysgrifennu yn y ffurf $(x + p)^2 + q$", "Writing in the form $(x + p)^2 + q$"]) }),
      EX(R`Datryswch $3x^2 - 10x - 8 = 0$.`, R`Solve $3x^2 - 10x - 8 = 0$.`,
        [R`$ac = -24$: $-12$ a $2$`, R`$3x^2 - 12x + 2x - 8 = 3x(x - 4) + 2(x - 4)$`, R`$(3x + 2)(x - 4) = 0$: $x = -\tfrac23$ neu $4$`],
        [R`$ac = -24$: $-12$ and $2$`, R`$3x^2 - 12x + 2x - 8 = 3x(x - 4) + 2(x - 4)$`, R`$(3x + 2)(x - 4) = 0$: $x = -\tfrac23$ or $4$`]),
      MC(R`Beth yw ffactorau $x^2 - 49$?`, R`What are the factors of $x^2 - 49$?`, [[R`$(x - 7)(x + 7)$`, R`$(x - 7)(x + 7)$`], [R`$(x - 7)^2$`, R`$(x - 7)^2$`], [R`$(x - 49)(x + 1)$`, R`$(x - 49)(x + 1)$`]],
        R`Gwahaniaeth dau sgwâr.`, R`Difference of two squares.`)),
    P("Cwblhau'r sgwâr", "Completing the square",
      T(R`Mae $(x + 3)^2 = x^2 + 6x + 9$. Felly mae $x^2 + 6x$ yn **$9$ yn brin** o sgwâr perffaith: $x^2 + 6x = (x + 3)^2 - 9$. Haneru cyfernod $x$, sgwario, tynnu. Mae'r ffurf hon yn dangos y gwerth lleiaf ar unwaith, gan nad yw sgwâr byth yn llai na sero.`, R`$(x + 3)^2 = x^2 + 6x + 9$. So $x^2 + 6x$ is **$9$ short** of a perfect square: $x^2 + 6x = (x + 3)^2 - 9$. Halve the coefficient of $x$, square, subtract. This form shows the least value at once, since a square is never less than zero.`),
      EX(R`Ysgrifennwch $-x^2 - 4x + 1$ yn y ffurf $q - (x + p)^2$ a nodwch y gwerth mwyaf.`, R`Write $-x^2 - 4x + 1$ in the form $q - (x + p)^2$ and state the greatest value.`,
        [R`$-(x^2 + 4x) + 1 = -\left[(x + 2)^2 - 4\right] + 1$`, R`$= 5 - (x + 2)^2$`, R`Mwyaf $5$, pan $x = -2$`],
        [R`$-(x^2 + 4x) + 1 = -\left[(x + 2)^2 - 4\right] + 1$`, R`$= 5 - (x + 2)^2$`, R`Greatest $5$, when $x = -2$`]),
      MC(R`Beth yw gwerth lleiaf $(x - 4)^2 + 7$?`, R`What is the least value of $(x - 4)^2 + 7$?`, [[R`$7$`, R`$7$`], [R`$4$`, R`$4$`], [R`$-4$`, R`$-4$`]],
        R`Y sgwâr lleiaf yw $0$ (pan $x = 4$), felly $0 + 7 = 7$.`, R`The smallest square is $0$ (when $x = 4$), so $0 + 7 = 7$.`))
  ] };

  L["am-qgraph"] = { parts: [
    P("Y gwahanolyn", "The discriminant",
      T(R`Yn y fformiwla gwadratig, $\sqrt{b^2 - 4ac}$ sydd o dan yr isradd. Os yw'n bositif, mae $\pm$ yn rhoi dau ateb. Os yw'n sero, mae'r ddau ateb yr un fath. Os yw'n negatif, does dim ail isradd real. Felly mae $b^2 - 4ac$ yn **gwahaniaethu** rhwng y tri achos.`, R`In the quadratic formula, $\sqrt{b^2 - 4ac}$ is under the root. If it is positive, $\pm$ gives two answers. If it is zero, both answers are the same. If it is negative, there is no real square root. So $b^2 - 4ac$ **discriminates** between the three cases.`,
        { key: K(["Gwahanolyn", "Discriminant", "$b^2 - 4ac$", "$b^2 - 4ac$"], ["Gwreiddiau real gwahanol", "Distinct real roots", "Dau ateb gwahanol", "Two different answers"], ["Fertig", "Vertex", "Pwynt troi'r gromlin", "The curve's turning point"]) }),
      EX(R`Darganfyddwch y gwerthoedd $k$ fel bod gan $kx^2 + 8x + k = 0$ wreiddiau hafal.`, R`Find the values of $k$ so that $kx^2 + 8x + k = 0$ has equal roots.`,
        [R`$64 - 4k^2 = 0$`, R`$k^2 = 16$`, R`$k = 4$ neu $k = -4$`],
        [R`$64 - 4k^2 = 0$`, R`$k^2 = 16$`, R`$k = 4$ or $k = -4$`]),
      MC(R`Faint o wreiddiau real sydd gan $x^2 - 6x + 9 = 0$?`, R`How many real roots does $x^2 - 6x + 9 = 0$ have?`, [[R`Un (wedi'i ailadrodd)`, R`One (repeated)`], [R`Dau`, R`Two`], [R`Dim un`, R`None`]],
        R`$36 - 36 = 0$; mae'n $(x - 3)^2$.`, R`$36 - 36 = 0$; it is $(x - 3)^2$.`)),
    P("Braslunio cromlin gwadratig", "Sketching a quadratic curve",
      T(R`Mae angen tri pheth ar fraslun da: y **siâp** (U neu ∩, o arwydd $a$), y **croestorfannau** (gyda'r echelin $y$ yn $(0, c)$ a'r echelin $x$ yn y gwreiddiau) a'r **fertig** (o gwblhau'r sgwâr). Labelwch y cyfan.`, R`A good sketch needs three things: the **shape** (U or ∩, from the sign of $a$), the **intercepts** (the $y$-axis at $(0, c)$ and the $x$-axis at the roots) and the **vertex** (from completing the square). Label everything.`),
      EX(R`Brasluniwch $y = x^2 + 2x - 3$.`, R`Sketch $y = x^2 + 2x - 3$.`,
        [R`Siâp U; croesi'r echelin $y$ yn $(0, -3)$`, R`$(x + 3)(x - 1) = 0$: echelin $x$ yn $-3$ ac $1$`, R`$(x + 1)^2 - 4$: fertig $(-1, -4)$`],
        [R`U-shape; crosses the $y$-axis at $(0, -3)$`, R`$(x + 3)(x - 1) = 0$: $x$-axis at $-3$ and $1$`, R`$(x + 1)^2 - 4$: vertex $(-1, -4)$`]),
      MC(R`Beth yw llinell cymesuredd $y = 2x^2 - 12x + 5$?`, R`What is the line of symmetry of $y = 2x^2 - 12x + 5$?`, [[R`$x = 3$`, R`$x = 3$`], [R`$x = -3$`, R`$x = -3$`], [R`$x = 6$`, R`$x = 6$`]],
        R`$x = -\dfrac{b}{2a} = \dfrac{12}{4} = 3$`, R`$x = -\dfrac{b}{2a} = \dfrac{12}{4} = 3$`))
  ] };

  L["am-simul"] = { parts: [
    P("Amnewid i mewn i gwadratig", "Substituting into a quadratic",
      T(R`Gyda dau hafaliad llinol, gallwch chi adio neu dynnu. Ond pan mae un yn gwadratig, **amnewid** sy'n gweithio: gwnewch un newidyn yn destun yr hafaliad llinol a'i roi yn y llall. Mae hynny'n rhoi un cwadratig i'w ddatrys.`, R`With two linear equations, you can add or subtract. But when one is quadratic, **substitution** is what works: make one variable the subject of the linear equation and put it into the other. That gives one quadratic to solve.`,
        { key: K(["Amnewid", "Substitute", "Rhoi mynegiad yn lle newidyn", "Replace a variable with an expression"], ["Croestorfan", "Intersection", "Pwynt lle mae dwy linell neu gromlin yn cwrdd", "A point where two lines or curves meet"], ["Tangiad", "Tangent", "Llinell sy'n cyffwrdd â chromlin unwaith", "A line touching a curve once"]) }),
      EX(R`Datryswch $2x + y = 5$ ac $x^2 + y^2 = 10$.`, R`Solve $2x + y = 5$ and $x^2 + y^2 = 10$.`,
        [R`$y = 5 - 2x$`, R`$x^2 + (5 - 2x)^2 = 10 \Rightarrow 5x^2 - 20x + 15 = 0$`, R`$x^2 - 4x + 3 = 0$: $x = 1, y = 3$ neu $x = 3, y = -1$`],
        [R`$y = 5 - 2x$`, R`$x^2 + (5 - 2x)^2 = 10 \Rightarrow 5x^2 - 20x + 15 = 0$`, R`$x^2 - 4x + 3 = 0$: $x = 1, y = 3$ or $x = 3, y = -1$`]),
      MC(R`Pam mae'n well gwneud $y$ yn destun yr hafaliad **llinol**?`, R`Why is it better to make $y$ the subject of the **linear** equation?`, [[R`Mae'n osgoi ail isradd`, R`It avoids a square root`], [R`Mae'n rhoi ateb gwahanol`, R`It gives a different answer`], [R`Does dim rheswm`, R`There is no reason`]],
        R`Byddai gwneud $y$ yn destun $x^2 + y^2 = 10$ yn rhoi $y = \pm\sqrt{10 - x^2}$.`, R`Making $y$ the subject of $x^2 + y^2 = 10$ would give $y = \pm\sqrt{10 - x^2}$.`)),
    P("Ystyr yr atebion", "What the answers mean",
      T(R`Mae pob ateb yn bwynt lle mae'r llinell a'r gromlin yn cwrdd. Felly mae gwahanolyn y cwadratig ar ôl amnewid yn dweud **faint** o weithiau maen nhw'n cwrdd: dwy waith ($> 0$), unwaith fel tangiad ($= 0$), neu ddim o gwbl ($< 0$).`, R`Each solution is a point where the line and the curve meet. So the discriminant of the quadratic after substituting tells you **how many** times they meet: twice ($> 0$), once as a tangent ($= 0$), or not at all ($< 0$).`),
      EX(R`Ydy'r llinell $y = x - 4$ yn cwrdd â $y = x^2 - 3x$?`, R`Does the line $y = x - 4$ meet $y = x^2 - 3x$?`,
        [R`$x^2 - 3x = x - 4 \Rightarrow x^2 - 4x + 4 = 0$`, R`$16 - 16 = 0$: un ateb wedi'i ailadrodd`, R`Mae'r llinell yn dangiad yn $(2, -2)$`],
        [R`$x^2 - 3x = x - 4 \Rightarrow x^2 - 4x + 4 = 0$`, R`$16 - 16 = 0$: one repeated solution`, R`The line is a tangent at $(2, -2)$`]),
      MC(R`Ar ôl amnewid, cewch chi $x^2 + 2x + 5 = 0$. Beth yw'r casgliad?`, R`After substituting, you get $x^2 + 2x + 5 = 0$. What is the conclusion?`, [[R`Dydy'r llinell a'r gromlin ddim yn cwrdd`, R`The line and curve don't meet`], [R`Maen nhw'n cwrdd ddwywaith`, R`They meet twice`], [R`Tangiad`, R`A tangent`]],
        R`$4 - 20 = -16 < 0$`, R`$4 - 20 = -16 < 0$`))
  ] };

  L["am-seq"] = { parts: [
    P("Dilyniannau rhifyddol", "Arithmetic sequences",
      T(R`I gyrraedd yr $n$fed term, rydych chi'n dechrau ar $a$ ac yn adio $d$ **$n - 1$ o weithiau** (nid $n$), gan fod y term cyntaf heb ddim wedi'i adio. Dyna pam $u_n = a + (n - 1)d$.`, R`To reach the $n$th term, you start at $a$ and add $d$ **$n - 1$ times** (not $n$), since the first term has nothing added. That is why $u_n = a + (n - 1)d$.`,
        { key: K(["Gwahaniaeth cyffredin", "Common difference", "Y swm sy'n cael ei adio bob tro", "The amount added each time"], ["Cymhareb gyffredin", "Common ratio", "Y lluosydd bob tro", "The multiplier each time"], ["Cyfres", "Series", "Swm termau dilyniant", "The sum of a sequence's terms"]) }),
      T(R`I adio'r termau, ysgrifennwch y swm ymlaen ac yn ôl a'u hadio: mae pob pâr yn rhoi (cyntaf $+$ olaf). Mae $n$ pâr, ond mae pob term wedi'i gyfrif ddwywaith, felly $S_n = \tfrac n2(\text{cyntaf} + \text{olaf})$.`, R`To add the terms, write the sum forwards and backwards and add them: each pair gives (first $+$ last). There are $n$ pairs, but every term has been counted twice, so $S_n = \tfrac n2(\text{first} + \text{last})$.`),
      EX(R`Faint o dermau o $3 + 7 + 11 + \dots$ sy'n rhoi swm o $300$?`, R`How many terms of $3 + 7 + 11 + \dots$ give a sum of $300$?`,
        [R`$\tfrac n2[6 + 4(n - 1)] = 300$`, R`$n(2n + 1) = 300 \Rightarrow 2n^2 + n - 300 = 0$`, R`$(2n + 25)(n - 12) = 0$: $n = 12$`],
        [R`$\tfrac n2[6 + 4(n - 1)] = 300$`, R`$n(2n + 1) = 300 \Rightarrow 2n^2 + n - 300 = 0$`, R`$(2n + 25)(n - 12) = 0$: $n = 12$`])),
    P("Dilyniannau geometrig", "Geometric sequences",
      T(R`Mewn dilyniant geometrig, rydych chi'n **lluosi** â $r$ bob tro, felly $u_n = ar^{n-1}$. I ddarganfod $r$ o ddau derm, **rhannwch** un â'r llall, gan fod yr $a$ yn canslo.`, R`In a geometric sequence, you **multiply** by $r$ each time, so $u_n = ar^{n-1}$. To find $r$ from two terms, **divide** one by the other, since the $a$ cancels.`),
      EX(R`Mae $u_3 = 18$ ac $u_6 = 486$. Darganfyddwch $S_5$.`, R`$u_3 = 18$ and $u_6 = 486$. Find $S_5$.`,
        [R`$r^3 = 486 \div 18 = 27$, $r = 3$`, R`$a = 18 \div 9 = 2$`, R`$S_5 = \dfrac{2(3^5 - 1)}{2} = 242$`],
        [R`$r^3 = 486 \div 18 = 27$, $r = 3$`, R`$a = 18 \div 9 = 2$`, R`$S_5 = \dfrac{2(3^5 - 1)}{2} = 242$`]),
      MC(R`Beth yw'r gymhareb gyffredin yn $64, 32, 16, \dots$?`, R`What is the common ratio in $64, 32, 16, \dots$?`, [[R`$\tfrac12$`, R`$\tfrac12$`], [R`$-32$`, R`$-32$`], [R`$2$`, R`$2$`]],
        R`$32 \div 64 = \tfrac12$`, R`$32 \div 64 = \tfrac12$`))
  ] };

  L["am-diff"] = { parts: [
    P("Graddiant cromlin", "The gradient of a curve",
      T(R`Mae gan linell syth un graddiant. Mae graddiant cromlin yn **newid** o bwynt i bwynt. I'w ddarganfod ar bwynt, cymerwch gord i bwynt agos iawn: wrth i'r ail bwynt symud yn agosach, mae graddiant y cord yn mynd at raddiant y **tangiad**. Dyna **egwyddorion sylfaenol**.`, R`A straight line has one gradient. A curve's gradient **changes** from point to point. To find it at a point, take a chord to a very close point: as the second point moves closer, the chord's gradient approaches the gradient of the **tangent**. That is **first principles**.`,
        { key: K(["Deilliad", "Derivative", "Ffwythiant graddiant, $\\tfrac{dy}{dx}$", "The gradient function, $\\tfrac{dy}{dx}$"], ["Differu", "Differentiate", "Darganfod y deilliad", "Find the derivative"], ["Cord", "Chord", "Llinell syth rhwng dau bwynt ar gromlin", "A straight line between two points on a curve"]) }),
      T(R`Ar gyfer $y = x^2$, cord o $x$ i $x + h$ sydd â graddiant $\dfrac{(x + h)^2 - x^2}{h} = 2x + h$. Wrth i $h \to 0$, mae hyn yn mynd at $2x$. Felly $\dfrac{d}{dx}(x^2) = 2x$, sy'n cytuno â'r rheol "lluosi â'r pŵer, tynnu un".`, R`For $y = x^2$, a chord from $x$ to $x + h$ has gradient $\dfrac{(x + h)^2 - x^2}{h} = 2x + h$. As $h \to 0$, this approaches $2x$. So $\dfrac{d}{dx}(x^2) = 2x$, which agrees with the rule "multiply by the power, take one off".`),
      MC(R`Beth mae $\dfrac{dy}{dx}$ yn ei roi?`, R`What does $\dfrac{dy}{dx}$ give?`, [[R`Graddiant y gromlin ar unrhyw bwynt`, R`The gradient of the curve at any point`], [R`Yr arwynebedd o dan y gromlin`, R`The area under the curve`], [R`Lle mae'r gromlin yn croesi'r echelin $y$`, R`Where the curve crosses the $y$-axis`]],
        R`Ffwythiant graddiant.`, R`The gradient function.`)),
    P("Differu polynomialau a phwerau negatif", "Differentiating polynomials and negative powers",
      T(R`Differwch derm wrth derm. Ond rhaid i bob term fod yn y ffurf $ax^n$ yn gyntaf: ehangwch gromfachau, rhannwch ffracsiynau, ac ysgrifennwch $\dfrac{k}{x^n}$ fel $kx^{-n}$.`, R`Differentiate term by term. But every term must be in the form $ax^n$ first: expand brackets, split fractions, and write $\dfrac{k}{x^n}$ as $kx^{-n}$.`),
      EX(R`Differwch $y = \dfrac{x^4 - 3x}{x^2}$.`, R`Differentiate $y = \dfrac{x^4 - 3x}{x^2}$.`,
        [R`$y = x^2 - 3x^{-1}$`, R`$\dfrac{dy}{dx} = 2x + 3x^{-2}$`, R`$= 2x + \dfrac{3}{x^2}$`],
        [R`$y = x^2 - 3x^{-1}$`, R`$\dfrac{dy}{dx} = 2x + 3x^{-2}$`, R`$= 2x + \dfrac{3}{x^2}$`]),
      MC(R`Beth yw $\dfrac{d}{dx}\left(\dfrac{1}{x^3}\right)$?`, R`What is $\dfrac{d}{dx}\left(\dfrac{1}{x^3}\right)$?`, [[R`$-\dfrac{3}{x^4}$`, R`$-\dfrac{3}{x^4}$`], [R`$\dfrac{1}{3x^2}$`, R`$\dfrac{1}{3x^2}$`], [R`$-\dfrac{3}{x^2}$`, R`$-\dfrac{3}{x^2}$`]],
        R`$x^{-3} \to -3x^{-4}$`, R`$x^{-3} \to -3x^{-4}$`))
  ] };

  L["am-tangent"] = { parts: [
    P("Hafaliad tangiad", "The equation of a tangent",
      T(R`Mae angen dau beth ar gyfer unrhyw linell syth: **pwynt** a **graddiant**. Ar gyfer tangiad, mae'r pwynt ar y gromlin a'r graddiant yn dod o'r deilliad. Yna defnyddiwch $y - y_1 = m(x - x_1)$.`, R`Any straight line needs two things: a **point** and a **gradient**. For a tangent, the point is on the curve and the gradient comes from the derivative. Then use $y - y_1 = m(x - x_1)$.`,
        { key: K(["Tangiad", "Tangent", "Llinell sy'n cyffwrdd â'r gromlin gyda'r un graddiant", "A line touching the curve with the same gradient"], ["Cynyddu", "Increasing", "$\\tfrac{dy}{dx} > 0$", "$\\tfrac{dy}{dx} > 0$"], ["Lleihau", "Decreasing", "$\\tfrac{dy}{dx} < 0$", "$\\tfrac{dy}{dx} < 0$"]) }),
      EX(R`Darganfyddwch y tangiad i $y = \dfrac{4}{x}$ yn $x = 2$.`, R`Find the tangent to $y = \dfrac{4}{x}$ at $x = 2$.`,
        [R`$y = 2$; $\dfrac{dy}{dx} = -4x^{-2} = -1$`, R`$y - 2 = -1(x - 2)$`, R`$y = -x + 4$`],
        [R`$y = 2$; $\dfrac{dy}{dx} = -4x^{-2} = -1$`, R`$y - 2 = -1(x - 2)$`, R`$y = -x + 4$`]),
      MC(R`Camgymeriad cyffredin: i ddarganfod $y_1$ yn $x = 3$, mae disgybl yn rhoi $3$ yn y deilliad. Beth ddylai wneud?`, R`A common mistake: to find $y_1$ at $x = 3$, a pupil puts $3$ into the derivative. What should they do?`, [[R`Rhoi $3$ yn hafaliad y gromlin`, R`Put $3$ into the curve's equation`], [R`Rhoi $3$ yn yr ail ddeilliad`, R`Put $3$ into the second derivative`], [R`Defnyddio $y_1 = 0$`, R`Use $y_1 = 0$`]],
        R`Mae'r deilliad yn rhoi'r graddiant; mae'r gromlin yn rhoi $y$.`, R`The derivative gives the gradient; the curve gives $y$.`)),
    P("Defnyddio'r graddiant", "Using the gradient",
      T(R`Weithiau rydych chi'n gwybod y graddiant ac eisiau'r pwynt. Gosodwch $\dfrac{dy}{dx}$ yn hafal i'r graddiant a datryswch. Mae tangiad **paralel** i linell yn rhannu ei graddiant; mae tangiad **perpendicwlar** yn rhoi lluoswm $-1$.`, R`Sometimes you know the gradient and want the point. Set $\dfrac{dy}{dx}$ equal to the gradient and solve. A tangent **parallel** to a line shares its gradient; a **perpendicular** one gives a product of $-1$.`),
      EX(R`Ble mae'r tangiad i $y = x^2 - 5x$ yn baralel i $y = 3x - 1$?`, R`Where is the tangent to $y = x^2 - 5x$ parallel to $y = 3x - 1$?`,
        [R`$2x - 5 = 3$`, R`$x = 4$`, R`$y = 16 - 20 = -4$: y pwynt $(4, -4)$`],
        [R`$2x - 5 = 3$`, R`$x = 4$`, R`$y = 16 - 20 = -4$: the point $(4, -4)$`]),
      MC(R`Ar gyfer pa werthoedd $x$ mae $y = x^2 - 8x$ yn cynyddu?`, R`For which values of $x$ is $y = x^2 - 8x$ increasing?`, [[R`$x > 4$`, R`$x > 4$`], [R`$x < 4$`, R`$x < 4$`], [R`$x > 8$`, R`$x > 8$`]],
        R`$2x - 8 > 0 \Rightarrow x > 4$`, R`$2x - 8 > 0 \Rightarrow x > 4$`))
  ] };

  L["am-stat"] = { parts: [
    P("Darganfod pwyntiau arhosol", "Finding stationary points",
      T(R`Ar frig bryn neu waelod dyffryn, mae'r gromlin yn wastad am eiliad: mae'r tangiad yn llorweddol a'r graddiant yn **sero**. Felly datryswch $\dfrac{dy}{dx} = 0$. Mae ciwbig yn aml yn rhoi cwadratig gyda dau ateb, felly dau bwynt arhosol.`, R`At the top of a hill or the bottom of a valley, the curve is flat for a moment: the tangent is horizontal and the gradient is **zero**. So solve $\dfrac{dy}{dx} = 0$. A cubic often gives a quadratic with two solutions, so two stationary points.`,
        { key: K(["Pwynt arhosol", "Stationary point", "Pwynt lle mae'r graddiant yn sero", "A point where the gradient is zero"], ["Uchafbwynt", "Maximum", "Brig: $\\tfrac{d^2y}{dx^2} < 0$", "A peak: $\\tfrac{d^2y}{dx^2} < 0$"], ["Lleiafbwynt", "Minimum", "Gwaelod: $\\tfrac{d^2y}{dx^2} > 0$", "A trough: $\\tfrac{d^2y}{dx^2} > 0$"]) }),
      T(R`Mae'r **ail ddeilliad** yn dweud sut mae'r graddiant yn newid. Mewn lleiafbwynt, mae'r graddiant yn mynd o negatif i bositif, felly mae'n **cynyddu**: $\dfrac{d^2y}{dx^2} > 0$. Mewn uchafbwynt, mae'n lleihau: $\dfrac{d^2y}{dx^2} < 0$.`, R`The **second derivative** tells you how the gradient is changing. At a minimum, the gradient goes from negative to positive, so it is **increasing**: $\dfrac{d^2y}{dx^2} > 0$. At a maximum, it is decreasing: $\dfrac{d^2y}{dx^2} < 0$.`),
      EX(R`Darganfyddwch a dosbarthwch bwyntiau arhosol $y = x^3 - 12x$.`, R`Find and classify the stationary points of $y = x^3 - 12x$.`,
        [R`$3x^2 - 12 = 0 \Rightarrow x = \pm2$`, R`$\dfrac{d^2y}{dx^2} = 6x$: yn $x = 2$, $12 > 0$, lleiafbwynt $(2, -16)$`, R`yn $x = -2$, $-12 < 0$, uchafbwynt $(-2, 16)$`],
        [R`$3x^2 - 12 = 0 \Rightarrow x = \pm2$`, R`$\dfrac{d^2y}{dx^2} = 6x$: at $x = 2$, $12 > 0$, minimum $(2, -16)$`, R`at $x = -2$, $-12 < 0$, maximum $(-2, 16)$`])),
    P("Problemau optimeiddio", "Optimisation problems",
      T(R`Mewn bywyd go iawn, rydyn ni eisiau'r **mwyaf** (arwynebedd, elw) neu'r **lleiaf** (cost, deunydd). Y camau: (1) ysgrifennwch y maint mewn **un** newidyn, gan ddefnyddio'r wybodaeth i ddileu un arall; (2) differwch a gosodwch yn sero; (3) gwiriwch y math gyda'r ail ddeilliad; (4) atebwch y cwestiwn mewn cyd-destun.`, R`In real life we want the **largest** (area, profit) or the **least** (cost, material). The steps: (1) write the quantity in **one** variable, using the information to remove another; (2) differentiate and set to zero; (3) check the type with the second derivative; (4) answer the question in context.`),
      EX(R`Mae dau rif positif yn adio i $20$. Darganfyddwch y lluoswm mwyaf.`, R`Two positive numbers add to $20$. Find the greatest product.`,
        [R`$y = 20 - x$, $P = x(20 - x) = 20x - x^2$`, R`$\dfrac{dP}{dx} = 20 - 2x = 0 \Rightarrow x = 10$; $\dfrac{d^2P}{dx^2} = -2 < 0$`, R`$P = 10 \times 10 = 100$`],
        [R`$y = 20 - x$, $P = x(20 - x) = 20x - x^2$`, R`$\dfrac{dP}{dx} = 20 - 2x = 0 \Rightarrow x = 10$; $\dfrac{d^2P}{dx^2} = -2 < 0$`, R`$P = 10 \times 10 = 100$`]),
      MC(R`Pam mae'n rhaid gwirio'r ail ddeilliad mewn problem "darganfyddwch y gwerth mwyaf"?`, R`Why must you check the second derivative in a "find the greatest value" problem?`, [[R`Gall y pwynt arhosol fod yn lleiafbwynt`, R`The stationary point could be a minimum`], [R`I ddarganfod $x$`, R`To find $x$`], [R`I gael yr unedau`, R`To get the units`]],
        R`Mae $\dfrac{dy}{dx} = 0$ ar uchafbwyntiau **a** lleiafbwyntiau.`, R`$\dfrac{dy}{dx} = 0$ at maxima **and** minima.`))
  ] };

  L["am-integ"] = { parts: [
    P("Integru fel gwrthdroi", "Integration as reversing",
      T(R`Mae differu $x^3$ yn rhoi $3x^2$. Felly i fynd yn ôl o $3x^2$, rydyn ni'n **adio un** at y pŵer ac yn **rhannu** â'r pŵer newydd: gwrthdro'r camau differu, yn y drefn arall.`, R`Differentiating $x^3$ gives $3x^2$. So to go back from $3x^2$, we **add one** to the power and **divide** by the new power: the reverse of the differentiating steps, in the opposite order.`,
        { key: K(["Integru", "Integrate", "Gwrthdro differu", "The reverse of differentiating"], ["Cysonyn integru", "Constant of integration", "Yr $+ c$", "The $+ c$"], ["Integryn amhendant", "Indefinite integral", "Integryn heb derfannau", "An integral without limits"]) }),
      EX(R`Darganfyddwch $\displaystyle\int (6x^2 - 4x + 5)\,dx$.`, R`Find $\displaystyle\int (6x^2 - 4x + 5)\,dx$.`,
        [R`$6x^2 \to 2x^3$`, R`$-4x \to -2x^2$; $5 \to 5x$`, R`$2x^3 - 2x^2 + 5x + c$`],
        [R`$6x^2 \to 2x^3$`, R`$-4x \to -2x^2$; $5 \to 5x$`, R`$2x^3 - 2x^2 + 5x + c$`]),
      MC(R`Beth yw $\displaystyle\int 7\,dx$?`, R`What is $\displaystyle\int 7\,dx$?`, [[R`$7x + c$`, R`$7x + c$`], [R`$0$`, R`$0$`], [R`$\tfrac72x^2 + c$`, R`$\tfrac72x^2 + c$`]],
        R`$7 = 7x^0 \to 7x^1$`, R`$7 = 7x^0 \to 7x^1$`)),
    P("Darganfod y gromlin", "Finding the curve",
      T(R`Mae $\dfrac{dy}{dx}$ yn rhoi teulu o gromliniau, pob un wedi'i symud i fyny neu i lawr gan $c$. Mae pwynt hysbys yn dewis **un** ohonyn nhw: amnewidiwch y pwynt i ddarganfod $c$.`, R`$\dfrac{dy}{dx}$ gives a family of curves, each shifted up or down by $c$. A known point picks **one** of them: substitute the point to find $c$.`),
      EX(R`Mae $\dfrac{dy}{dx} = 4x^3 + \dfrac{3}{x^2}$ a'r gromlin yn mynd drwy $(1, 2)$. Darganfyddwch $y$.`, R`$\dfrac{dy}{dx} = 4x^3 + \dfrac{3}{x^2}$ and the curve passes through $(1, 2)$. Find $y$.`,
        [R`$y = x^4 - 3x^{-1} + c$`, R`$2 = 1 - 3 + c \Rightarrow c = 4$`, R`$y = x^4 - \dfrac3x + 4$`],
        [R`$y = x^4 - 3x^{-1} + c$`, R`$2 = 1 - 3 + c \Rightarrow c = 4$`, R`$y = x^4 - \dfrac3x + 4$`]),
      MC(R`Beth yw $\displaystyle\int x^{-4}\,dx$?`, R`What is $\displaystyle\int x^{-4}\,dx$?`, [[R`$-\tfrac13x^{-3} + c$`, R`$-\tfrac13x^{-3} + c$`], [R`$-4x^{-5} + c$`, R`$-4x^{-5} + c$`], [R`$\tfrac13x^{-3} + c$`, R`$\tfrac13x^{-3} + c$`]],
        R`$-4 + 1 = -3$; rhannu â $-3$.`, R`$-4 + 1 = -3$; divide by $-3$.`))
  ] };

  L["am-area"] = { parts: [
    P("Integrynnau pendant", "Definite integrals",
      T(R`Gyda therfannau, integrwch heb $+ c$, rhowch y canlyniad mewn cromfachau sgwâr, yna cyfrifwch **(terfan uchaf) $-$ (terfan isaf)**. Ysgrifennwch y ddau gyfrifiad yn llawn: mae'n hawdd colli arwydd.`, R`With limits, integrate without $+ c$, put the result in square brackets, then work out **(top limit) $-$ (bottom limit)**. Write both calculations in full: it is easy to lose a sign.`,
        { key: K(["Integryn pendant", "Definite integral", "Integryn gyda therfannau", "An integral with limits"], ["Terfannau", "Limits", "Y gwerthoedd $x$ rhwng pa rai rydych chi'n integru", "The $x$ values you integrate between"], ["Arwynebedd", "Area", "Bob amser yn bositif", "Always positive"]) }),
      EX(R`Cyfrifwch $\displaystyle\int_{-1}^{2}(x^2 - 2x)\,dx$.`, R`Work out $\displaystyle\int_{-1}^{2}(x^2 - 2x)\,dx$.`,
        [R`$\left[\tfrac13x^3 - x^2\right]_{-1}^{2}$`, R`$\left(\tfrac83 - 4\right) - \left(-\tfrac13 - 1\right) = -\tfrac43 + \tfrac43$`, R`$= 0$`],
        [R`$\left[\tfrac13x^3 - x^2\right]_{-1}^{2}$`, R`$\left(\tfrac83 - 4\right) - \left(-\tfrac13 - 1\right) = -\tfrac43 + \tfrac43$`, R`$= 0$`]),
      MC(R`Mae'r ateb uchod yn $0$. Pam nad yw hynny'n golygu bod yr arwynebedd yn sero?`, R`The answer above is $0$. Why doesn't that mean the area is zero?`, [[R`Mae rhan uwchben a rhan o dan yr echelin, ac maen nhw'n canslo`, R`Part is above and part below the axis, and they cancel`], [R`Mae camgymeriad yn y gwaith`, R`There is a mistake in the working`], [R`Mae arwynebeddau bob amser yn sero`, R`Areas are always zero`]],
        R`Dyna pam mae'r cwrs yn defnyddio cromliniau sydd i gyd uwchben neu i gyd o dan yr echelin.`, R`That is why the course uses curves that are wholly above or wholly below the axis.`)),
    P("Arwynebedd o dan gromlin", "Area under a curve",
      T(R`Meddyliwch am lawer o stribedi tenau o dan y gromlin, pob un yn $y \times \delta x$. Wrth i'r stribedi fynd yn deneuach, mae eu swm yn mynd at $\displaystyle\int_a^b y\,dx$. Os nad yw'r terfannau wedi'u rhoi, darganfyddwch lle mae'r gromlin yn croesi'r echelin $x$.`, R`Think of many thin strips under the curve, each $y \times \delta x$. As the strips get thinner, their sum approaches $\displaystyle\int_a^b y\,dx$. If the limits aren't given, find where the curve crosses the $x$-axis.`),
      EX(R`Darganfyddwch yr arwynebedd rhwng $y = 9 - x^2$ a'r echelin $x$.`, R`Find the area between $y = 9 - x^2$ and the $x$-axis.`,
        [R`$9 - x^2 = 0 \Rightarrow x = \pm3$`, R`$\left[9x - \tfrac13x^3\right]_{-3}^{3} = (27 - 9) - (-27 + 9)$`, R`$= 18 + 18 = 36$`],
        [R`$9 - x^2 = 0 \Rightarrow x = \pm3$`, R`$\left[9x - \tfrac13x^3\right]_{-3}^{3} = (27 - 9) - (-27 + 9)$`, R`$= 18 + 18 = 36$`]),
      MC(R`Mae $\displaystyle\int_0^2 y\,dx = -5$ ar gyfer cromlin sydd o dan yr echelin $x$. Beth yw'r arwynebedd?`, R`$\displaystyle\int_0^2 y\,dx = -5$ for a curve below the $x$-axis. What is the area?`, [[R`$5$`, R`$5$`], [R`$-5$`, R`$-5$`], [R`$10$`, R`$10$`]],
        R`Mae arwynebedd yn bositif.`, R`Area is positive.`))
  ] };
})();
