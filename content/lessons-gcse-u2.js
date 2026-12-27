// GCSE Maths and Numeracy, Unit 2 (non-calculator) lessons: number, algebra, geometry and probability.
(() => {
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });
  const O = (...xs) => xs.map((x) => (Array.isArray(x) ? x : [x, x]));
  const D = (o) => Object.assign({ axes: 0, equal: 1, fixed: 1 }, o);

  L["g-factors"] = { parts: [
    P("Rhifau cysefin a choed ffactorau", "Primes and factor trees",
      T(R`Mae gan **rif cysefin** union ddau ffactor: $1$ a'i hun. Mae pob rhif cyfan arall (heblaw $1$) yn gallu cael ei ysgrifennu fel lluoswm rhifau cysefin mewn un ffordd yn unig. Coeden ffactorau sy'n dod o hyd iddyn nhw: holltwch y rhif yn ddau ffactor, a daliwch ati nes bod pob cangen yn gorffen mewn rhif cysefin.`, R`A **prime number** has exactly two factors: $1$ and itself. Every other whole number (apart from $1$) can be written as a product of primes in only one way. A factor tree finds them: split the number into two factors, and keep going until every branch ends in a prime.`,
        { key: [["Ffactor", "Factor", "Rhif sy'n rhannu'n union i rif arall", "A number that divides exactly into another"], ["Lluosrif", "Multiple", "Rhif yn nhabl lluosi rhif arall", "A number in another number's times table"], ["FfCM", "HCF", "Ffactor cyffredin mwyaf", "Highest common factor"], ["LlCLl", "LCM", "Lluosrif cyffredin lleiaf", "Lowest common multiple"]] }),
      EX(R`Ysgrifennwch $180$ fel lluoswm ffactorau cysefin.`, R`Write $180$ as a product of prime factors.`,
        [R`$180 = 10 \times 18 = (2 \times 5) \times (2 \times 9) = 2 \times 5 \times 2 \times 3 \times 3$`, R`Mewn trefn gyda phwerau: $180 = 2^2 \times 3^2 \times 5$`],
        [R`$180 = 10 \times 18 = (2 \times 5) \times (2 \times 9) = 2 \times 5 \times 2 \times 3 \times 3$`, R`In order with powers: $180 = 2^2 \times 3^2 \times 5$`]),
      MC(R`Pa un yw lluoswm ffactorau cysefin $60$?`, R`Which is the product of prime factors of $60$?`, O(R`$2^2 \times 3 \times 5$`, R`$4 \times 15$`, R`$2 \times 3 \times 10$`),
        R`Mae $4$, $15$ a $10$ ddim yn gysefin. $60 = 2 \times 2 \times 3 \times 5$.`, R`$4$, $15$ and $10$ aren't prime. $60 = 2 \times 2 \times 3 \times 5$.`)),
    P("FfCM a LlCLl", "HCF and LCM",
      T(R`Ysgrifennwch y ddau rif fel ffactorau cysefin. Ar gyfer y **FfCM**, lluoswch y ffactorau sy'n ymddangos yn y **ddau** (y pŵer lleiaf). Ar gyfer y **LlCLl**, lluoswch **bob** ffactor sy'n ymddangos (y pŵer mwyaf). Mae diagram Venn o'r ffactorau cysefin yn helpu: y canol yw'r FfCM, a'r cyfan yw'r LlCLl.`, R`Write both numbers as prime factors. For the **HCF**, multiply the factors that appear in **both** (the lowest power). For the **LCM**, multiply **every** factor that appears (the highest power). A Venn diagram of the prime factors helps: the middle is the HCF, and everything is the LCM.`),
      EX(R`Darganfyddwch FfCM a LlCLl $180$ a $84$.`, R`Find the HCF and LCM of $180$ and $84$.`,
        [R`$180 = 2^2 \times 3^2 \times 5$, $84 = 2^2 \times 3 \times 7$`, R`FfCM $= 2^2 \times 3 = 12$`, R`LlCLl $= 2^2 \times 3^2 \times 5 \times 7 = 1260$`],
        [R`$180 = 2^2 \times 3^2 \times 5$, $84 = 2^2 \times 3 \times 7$`, R`HCF $= 2^2 \times 3 = 12$`, R`LCM $= 2^2 \times 3^2 \times 5 \times 7 = 1260$`]),
      MC(R`Mae golau A yn fflachio bob $6$ eiliad a golau B bob $8$ eiliad. Maen nhw'n fflachio gyda'i gilydd nawr. Pryd fyddan nhw'n fflachio gyda'i gilydd eto?`, R`Light A flashes every $6$ seconds and light B every $8$ seconds. They flash together now. When will they next flash together?`, O(R`Ar ôl $24$ eiliad`, R`Ar ôl $48$ eiliad`, R`Ar ôl $2$ eiliad`).map((o, i) => [o[0], [R`After $24$ seconds`, R`After $48$ seconds`, R`After $2$ seconds`][i]]),
        R`LlCLl $6$ ac $8$ yw $24$. Mae $48$ yn lluosrif cyffredin ond nid y lleiaf; $2$ yw'r FfCM.`, R`The LCM of $6$ and $8$ is $24$. $48$ is a common multiple but not the lowest; $2$ is the HCF.`))
  ] };

  L["g-fractions"] = { parts: [
    P("Adio, tynnu, lluosi a rhannu ffracsiynau", "Adding, subtracting, multiplying and dividing fractions",
      T(R`I **adio neu dynnu** ffracsiynau, mae angen yr un enwadur: rydych chi'n adio darnau o'r un maint. I **luosi**, does dim angen: top $\times$ top, gwaelod $\times$ gwaelod. I **rannu**, trowch yr ail ffracsiwn drosodd a lluoswch, oherwydd mae rhannu â $\dfrac23$ yr un peth â lluosi â $\dfrac32$.`, R`To **add or subtract** fractions, you need the same denominator: you're adding pieces of the same size. To **multiply**, you don't: top $\times$ top, bottom $\times$ bottom. To **divide**, flip the second fraction and multiply, because dividing by $\dfrac23$ is the same as multiplying by $\dfrac32$.`,
        { key: [["Enwadur", "Denominator", "Y rhif ar waelod ffracsiwn", "The number on the bottom of a fraction"], ["Rhifiadur", "Numerator", "Y rhif ar ben ffracsiwn", "The number on the top of a fraction"], ["Ffracsiwn pendrwm", "Improper fraction", "Ffracsiwn gyda'r top yn fwy na'r gwaelod", "A fraction with the top bigger than the bottom"], ["Rhif cymysg", "Mixed number", "Rhif cyfan a ffracsiwn, e.e. $2\\tfrac13$", "A whole number and a fraction, e.g. $2\\tfrac13$"]] }),
      EX(R`Cyfrifwch $2\tfrac13 - 1\tfrac34$.`, R`Work out $2\tfrac13 - 1\tfrac34$.`,
        [R`Ffracsiynau pendrwm: $\dfrac73 - \dfrac74$`, R`Enwadur cyffredin $12$: $\dfrac{28}{12} - \dfrac{21}{12} = \dfrac{7}{12}$`],
        [R`Improper fractions: $\dfrac73 - \dfrac74$`, R`Common denominator $12$: $\dfrac{28}{12} - \dfrac{21}{12} = \dfrac{7}{12}$`]),
      EX(R`Cyfrifwch $1\tfrac12 \div \dfrac38$.`, R`Work out $1\tfrac12 \div \dfrac38$.`,
        [R`$\dfrac32 \div \dfrac38 = \dfrac32 \times \dfrac83 = \dfrac{24}{6} = 4$`],
        [R`$\dfrac32 \div \dfrac38 = \dfrac32 \times \dfrac83 = \dfrac{24}{6} = 4$`]),
      MC(R`Beth yw $\dfrac25 \times \dfrac34$?`, R`What is $\dfrac25 \times \dfrac34$?`, O(R`$\dfrac{3}{10}$`, R`$\dfrac{5}{9}$`, R`$\dfrac{8}{15}$`),
        R`$\dfrac{2 \times 3}{5 \times 4} = \dfrac{6}{20} = \dfrac{3}{10}$. Mae $\dfrac59$ yn adio'r topiau a'r gwaelodion, sy'n anghywir.`, R`$\dfrac{2 \times 3}{5 \times 4} = \dfrac{6}{20} = \dfrac{3}{10}$. $\dfrac59$ adds the tops and bottoms, which is wrong.`)),
    P("Degolion heb gyfrifiannell", "Decimals without a calculator",
      T(R`**Lluosi degolion:** lluoswch fel rhifau cyfan, yna rhowch yr un nifer o leoedd degol yn yr ateb ag sydd yn y cwestiwn i gyd. **Rhannu â degolyn:** lluoswch y ddau rif â $10$ (neu $100$) nes bod yr un rydych chi'n rhannu ag e yn rhif cyfan.`, R`**Multiplying decimals:** multiply as whole numbers, then give the answer the same number of decimal places as the question has altogether. **Dividing by a decimal:** multiply both numbers by $10$ (or $100$) until the one you're dividing by is a whole number.`),
      EX(R`Cyfrifwch (a) $0.6 \times 0.07$ a (b) $4.2 \div 0.06$.`, R`Work out (a) $0.6 \times 0.07$ and (b) $4.2 \div 0.06$.`,
        [R`(a) $6 \times 7 = 42$; $1 + 2 = 3$ l.d.: $0.042$`, R`(b) $\times 100$: $420 \div 6 = 70$`],
        [R`(a) $6 \times 7 = 42$; $1 + 2 = 3$ d.p.: $0.042$`, R`(b) $\times 100$: $420 \div 6 = 70$`]),
      MC(R`Beth yw $3 \div 0.5$?`, R`What is $3 \div 0.5$?`, O(R`$6$`, R`$1.5$`, R`$0.6$`),
        R`Faint o hanerau sydd mewn $3$? Chwech. Mae rhannu â rhif llai nag $1$ yn rhoi ateb mwy.`, R`How many halves are there in $3$? Six. Dividing by a number less than $1$ gives a bigger answer.`))
  ] };

  L["g-indices"] = { parts: [
    P("Deddfau indecsau", "The index laws",
      T(R`Mae $a^4$ yn golygu $a \times a \times a \times a$. Felly $a^4 \times a^3$ yw $7$ o $a$ wedi'u lluosi: **adiwch** y pwerau. Ac mae $a^7 \div a^3$ yn canslo $3$ ohonyn nhw: **tynnwch** y pwerau. Mae $(a^2)^3 = a^2 \times a^2 \times a^2 = a^6$: **lluoswch** y pwerau.`, R`$a^4$ means $a \times a \times a \times a$. So $a^4 \times a^3$ is $7$ lots of $a$ multiplied: **add** the powers. And $a^7 \div a^3$ cancels $3$ of them: **subtract** the powers. $(a^2)^3 = a^2 \times a^2 \times a^2 = a^6$: **multiply** the powers.`,
        { key: [["Indecs (pŵer)", "Index (power)", "Sawl gwaith mae rhif yn cael ei luosi ag ef ei hun", "How many times a number is multiplied by itself"], ["Cilydd", "Reciprocal", "$1$ wedi'i rannu â'r rhif", "$1$ divided by the number"], ["Ffurf safonol", "Standard form", "$A \\times 10^n$ gyda $1 \\leqslant A < 10$", "$A \\times 10^n$ with $1 \\leqslant A < 10$"]] }),
      T(R`**Pam mae $a^0 = 1$?** Mae $a^3 \div a^3 = 1$, ond mae'r ddeddf yn rhoi $a^{3-3} = a^0$. **Pam mae $a^{-2} = \dfrac{1}{a^2}$?** Mae $a^1 \div a^3 = \dfrac{a}{a \cdot a \cdot a} = \dfrac{1}{a^2}$, ond mae'r ddeddf yn rhoi $a^{-2}$.`, R`**Why is $a^0 = 1$?** $a^3 \div a^3 = 1$, but the law gives $a^{3-3} = a^0$. **Why is $a^{-2} = \dfrac{1}{a^2}$?** $a^1 \div a^3 = \dfrac{a}{a \cdot a \cdot a} = \dfrac{1}{a^2}$, but the law gives $a^{-2}$.`),
      EX(R`Symleiddiwch $\dfrac{4x^5 \times 3x^2}{6x^4}$.`, R`Simplify $\dfrac{4x^5 \times 3x^2}{6x^4}$.`,
        [R`Rhifau: $\dfrac{4 \times 3}{6} = 2$`, R`Pwerau: $x^{5 + 2 - 4} = x^3$`, R`Ateb: $2x^3$`],
        [R`Numbers: $\dfrac{4 \times 3}{6} = 2$`, R`Powers: $x^{5 + 2 - 4} = x^3$`, R`Answer: $2x^3$`]),
      MC(R`Beth yw $5^{-2}$?`, R`What is $5^{-2}$?`, O(R`$\dfrac{1}{25}$`, R`$-25$`, R`$-10$`),
        R`Mae pŵer negatif yn golygu cilydd, nid rhif negatif: $\dfrac{1}{5^2}$.`, R`A negative power means reciprocal, not a negative number: $\dfrac{1}{5^2}$.`)),
    P("Indecsau ffracsiynol a ffurf safonol", "Fractional indices and standard form",
      T(R`**Haen Uwch:** $a^{\frac12} = \sqrt a$ oherwydd $a^{\frac12} \times a^{\frac12} = a^1$. Yn gyffredinol $a^{\frac{m}{n}} = (\sqrt[n]{a})^m$: y gwaelod yw'r isradd, y top yw'r pŵer. Gwnewch yr isradd yn gyntaf i gadw'r rhifau'n fach.`, R`**Higher tier:** $a^{\frac12} = \sqrt a$ because $a^{\frac12} \times a^{\frac12} = a^1$. In general $a^{\frac{m}{n}} = (\sqrt[n]{a})^m$: the bottom is the root, the top is the power. Do the root first to keep the numbers small.`),
      EX(R`Darganfyddwch werth $\left(\dfrac{8}{27}\right)^{-\frac23}$.`, R`Find the value of $\left(\dfrac{8}{27}\right)^{-\frac23}$.`,
        [R`Mae'r minws yn troi'r ffracsiwn drosodd: $\left(\dfrac{27}{8}\right)^{\frac23}$`, R`Isradd ciwb: $\dfrac32$; sgwâr: $\dfrac94$`],
        [R`The minus flips the fraction: $\left(\dfrac{27}{8}\right)^{\frac23}$`, R`Cube root: $\dfrac32$; square: $\dfrac94$`]),
      T(R`**Ffurf safonol:** $A \times 10^n$ gyda $1 \leqslant A < 10$. Wrth luosi, lluoswch y rhifau $A$ ac adiwch y pwerau o $10$, yna addaswch os yw $A$ yn $10$ neu fwy: $12 \times 10^9 = 1.2 \times 10^{10}$.`, R`**Standard form:** $A \times 10^n$ with $1 \leqslant A < 10$. When multiplying, multiply the $A$ numbers and add the powers of $10$, then adjust if $A$ is $10$ or more: $12 \times 10^9 = 1.2 \times 10^{10}$.`),
      MC(R`Pa un sydd mewn ffurf safonol?`, R`Which is in standard form?`, O(R`$4.7 \times 10^{-3}$`, R`$47 \times 10^{-4}$`, R`$0.47 \times 10^{-2}$`),
        R`Rhaid i $A$ fod rhwng $1$ a $10$. Mae'r tri yn hafal, ond dim ond $4.7 \times 10^{-3}$ sydd mewn ffurf safonol.`, R`$A$ must be between $1$ and $10$. All three are equal, but only $4.7 \times 10^{-3}$ is in standard form.`))
  ] };

  L["g-surds"] = { parts: [
    P("Symleiddio swrdiau", "Simplifying surds",
      T(R`Mae rhai israddau'n rhifau cyfan ($\sqrt{25} = 5$), ond mae eraill, fel $\sqrt2$, yn **anghymarebol**: mae'r degolyn yn mynd ymlaen am byth heb ailadrodd. Rydyn ni'n eu gadael fel **swrdiau** i gadw'r ateb yn union. Y rheol allweddol: $\sqrt{ab} = \sqrt a \times \sqrt b$.`, R`Some roots are whole numbers ($\sqrt{25} = 5$), but others, like $\sqrt2$, are **irrational**: the decimal goes on forever without repeating. We leave them as **surds** to keep the answer exact. The key rule: $\sqrt{ab} = \sqrt a \times \sqrt b$.`,
        { key: [["Swrd", "Surd", "Isradd anghymarebol, e.e. $\\sqrt3$", "An irrational root, e.g. $\\sqrt3$"], ["Anghymarebol", "Irrational", "Ddim yn gallu cael ei ysgrifennu fel ffracsiwn", "Can't be written as a fraction"], ["Rhesymoli", "Rationalise", "Cael gwared ar y swrd o'r enwadur", "Remove the surd from the denominator"]] }),
      EX(R`Symleiddiwch $\sqrt{72} + \sqrt{18}$.`, R`Simplify $\sqrt{72} + \sqrt{18}$.`,
        [R`$\sqrt{72} = \sqrt{36 \times 2} = 6\sqrt2$`, R`$\sqrt{18} = \sqrt{9 \times 2} = 3\sqrt2$`, R`$6\sqrt2 + 3\sqrt2 = 9\sqrt2$`],
        [R`$\sqrt{72} = \sqrt{36 \times 2} = 6\sqrt2$`, R`$\sqrt{18} = \sqrt{9 \times 2} = 3\sqrt2$`, R`$6\sqrt2 + 3\sqrt2 = 9\sqrt2$`]),
      T(R`**Rhesymoli:** i gael gwared ar $\sqrt3$ o'r gwaelod, lluoswch y top a'r gwaelod â $\sqrt3$. Mae hyn yn lluosi â $1$, felly dydy'r gwerth ddim yn newid, ond $\sqrt3 \times \sqrt3 = 3$.`, R`**Rationalising:** to get rid of $\sqrt3$ on the bottom, multiply top and bottom by $\sqrt3$. This multiplies by $1$, so the value doesn't change, but $\sqrt3 \times \sqrt3 = 3$.`),
      MC(R`Beth yw $\dfrac{10}{\sqrt5}$ wedi'i resymoli?`, R`What is $\dfrac{10}{\sqrt5}$ rationalised?`, O(R`$2\sqrt5$`, R`$5\sqrt2$`, R`$\sqrt2$`),
        R`$\dfrac{10\sqrt5}{5} = 2\sqrt5$.`, R`$\dfrac{10\sqrt5}{5} = 2\sqrt5$.`)),
    P("Degolion cylchol", "Recurring decimals",
      T(R`Mae pob degolyn cylchol yn ffracsiwn. Y tric: lluoswch â $10$ os yw **un** digid yn ailadrodd, neu â $100$ os yw **dau** ddigid yn ailadrodd, er mwyn i'r rhannau sy'n ailadrodd linellu. Yna tynnwch i gael gwared arnyn nhw.`, R`Every recurring decimal is a fraction. The trick: multiply by $10$ if **one** digit repeats, or by $100$ if **two** digits repeat, so the repeating parts line up. Then subtract to get rid of them.`),
      EX(R`Ysgrifennwch $0.\dot3\dot6$ fel ffracsiwn yn ei ffurf symlaf.`, R`Write $0.\dot3\dot6$ as a fraction in its simplest form.`,
        [R`$x = 0.363636\ldots$`, R`$100x = 36.363636\ldots$`, R`Tynnu: $99x = 36$, felly $x = \dfrac{36}{99} = \dfrac{4}{11}$`],
        [R`$x = 0.363636\ldots$`, R`$100x = 36.363636\ldots$`, R`Subtract: $99x = 36$, so $x = \dfrac{36}{99} = \dfrac{4}{11}$`]),
      MC(R`Beth yw $0.\dot7$ fel ffracsiwn?`, R`What is $0.\dot7$ as a fraction?`, O(R`$\dfrac79$`, R`$\dfrac{7}{10}$`, R`$\dfrac{7}{99}$`),
        R`$10x - x = 7$, felly $x = \dfrac79$. Mae $\dfrac{7}{10} = 0.7$ yn unig.`, R`$10x - x = 7$, so $x = \dfrac79$. $\dfrac{7}{10}$ is just $0.7$.`))
  ] };

  L["g-algebra"] = { parts: [
    P("Symleiddio ac ehangu", "Simplifying and expanding",
      T(R`Mae llythyren mewn algebra yn sefyll am rif. **Termau tebyg** sydd â'r un llythrennau a'r un pwerau, e.e. $3x^2$ a $-5x^2$. Dim ond termau tebyg y gallwch chi eu hadio: mae $3x + 2y$ yn aros fel y mae.`, R`A letter in algebra stands for a number. **Like terms** have the same letters and the same powers, e.g. $3x^2$ and $-5x^2$. You can only add like terms: $3x + 2y$ stays as it is.`,
        { key: [["Term", "Term", "Un rhan o fynegiad, e.e. $5x$", "One part of an expression, e.g. $5x$"], ["Ehangu", "Expand", "Lluosi i gael gwared ar gromfachau", "Multiply out to remove brackets"], ["Ffactorio", "Factorise", "Rhoi cromfachau i mewn, y gwrthwyneb i ehangu", "Put brackets in, the opposite of expanding"]] }),
      T(R`**Ehangu dwy gromfach:** rhaid i bob term yn y gromfach gyntaf luosi pob term yn yr ail. Mae grid yn helpu i beidio â cholli un. Gwyliwch yr arwyddion: $3 \times (-5) = -15$.`, R`**Expanding two brackets:** every term in the first bracket must multiply every term in the second. A grid helps you not miss one. Watch the signs: $3 \times (-5) = -15$.`),
      EX(R`Ehangwch a symleiddiwch $(2x - 3)(x + 4)$.`, R`Expand and simplify $(2x - 3)(x + 4)$.`,
        [R`$2x \times x = 2x^2$; $2x \times 4 = 8x$; $-3 \times x = -3x$; $-3 \times 4 = -12$`, R`$2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12$`],
        [R`$2x \times x = 2x^2$; $2x \times 4 = 8x$; $-3 \times x = -3x$; $-3 \times 4 = -12$`, R`$2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12$`]),
      MC(R`Beth yw $(x + 5)^2$?`, R`What is $(x + 5)^2$?`, O(R`$x^2 + 10x + 25$`, R`$x^2 + 25$`, R`$x^2 + 5x + 25$`),
        R`$(x + 5)(x + 5) = x^2 + 5x + 5x + 25$. Mae anghofio'r termau canol yn gamgymeriad cyffredin.`, R`$(x + 5)(x + 5) = x^2 + 5x + 5x + 25$. Forgetting the middle terms is a common mistake.`)),
    P("Ffactorio", "Factorising",
      T(R`Ffactorio yw ehangu am yn ôl. **Ffactor cyffredin:** tynnwch y ffactor mwyaf sydd ym mhob term allan: $10x^2 - 15x = 5x(2x - 3)$. Gwiriwch drwy ehangu.`, R`Factorising is expanding backwards. **Common factor:** take out the biggest factor that is in every term: $10x^2 - 15x = 5x(2x - 3)$. Check by expanding.`),
      T(R`**Cwadratig** $x^2 + bx + c$: chwiliwch am ddau rif sy'n **lluosi** i roi $c$ ac yn **adio** i roi $b$. Ar gyfer $x^2 - x - 20$: $-5 \times 4 = -20$ a $-5 + 4 = -1$, felly $(x - 5)(x + 4)$. **Gwahaniaeth dau sgwâr:** $x^2 - 9 = (x + 3)(x - 3)$.`, R`**Quadratic** $x^2 + bx + c$: look for two numbers that **multiply** to $c$ and **add** to $b$. For $x^2 - x - 20$: $-5 \times 4 = -20$ and $-5 + 4 = -1$, so $(x - 5)(x + 4)$. **Difference of two squares:** $x^2 - 9 = (x + 3)(x - 3)$.`),
      EX(R`(Haen Uwch) Ffactoriwch $3x^2 - 10x - 8$.`, R`(Higher tier) Factorise $3x^2 - 10x - 8$.`,
        [R`$a \times c = 3 \times (-8) = -24$; dau rif sy'n lluosi i $-24$ ac yn adio i $-10$: $-12$ a $2$`, R`$3x^2 - 12x + 2x - 8 = 3x(x - 4) + 2(x - 4)$`, R`$= (3x + 2)(x - 4)$`],
        [R`$a \times c = 3 \times (-8) = -24$; two numbers that multiply to $-24$ and add to $-10$: $-12$ and $2$`, R`$3x^2 - 12x + 2x - 8 = 3x(x - 4) + 2(x - 4)$`, R`$= (3x + 2)(x - 4)$`]),
      MC(R`Ffactoriwch $x^2 - 8x + 15$.`, R`Factorise $x^2 - 8x + 15$.`, O(R`$(x - 3)(x - 5)$`, R`$(x + 3)(x + 5)$`, R`$(x - 3)(x + 5)$`),
        R`$-3 \times -5 = 15$ a $-3 + (-5) = -8$.`, R`$-3 \times -5 = 15$ and $-3 + (-5) = -8$.`))
  ] };

  L["g-equations"] = { parts: [
    P("Datrys hafaliadau llinol", "Solving linear equations",
      T(R`Mae hafaliad fel clorian: rhaid iddi aros yn gytbwys. Beth bynnag rydych chi'n ei wneud i un ochr, gwnewch yr un peth i'r ochr arall. Dad-wneud y gweithrediadau un ar y tro nes bod $x$ ar ei ben ei hun.`, R`An equation is like a balance: it must stay level. Whatever you do to one side, do the same to the other. Undo the operations one at a time until $x$ is on its own.`,
        { key: [["Hafaliad", "Equation", "Datganiad bod dau fynegiad yn hafal", "A statement that two expressions are equal"], ["Anhafaledd", "Inequality", "Cymhariaeth gan ddefnyddio $<$, $>$, $\\leqslant$ neu $\\geqslant$", "A comparison using $<$, $>$, $\\leqslant$ or $\\geqslant$"], ["Datrysiad", "Solution", "Y gwerth sy'n gwneud yr hafaliad yn wir", "The value that makes the equation true"]] }),
      EX(R`Datryswch $5(x - 2) = 3x + 8$.`, R`Solve $5(x - 2) = 3x + 8$.`,
        [R`Ehangu: $5x - 10 = 3x + 8$`, R`Tynnu $3x$: $2x - 10 = 8$`, R`Adio $10$: $2x = 18$, felly $x = 9$`, R`Gwirio: $5(7) = 35$ a $27 + 8 = 35$ ✓`],
        [R`Expand: $5x - 10 = 3x + 8$`, R`Subtract $3x$: $2x - 10 = 8$`, R`Add $10$: $2x = 18$, so $x = 9$`, R`Check: $5(7) = 35$ and $27 + 8 = 35$ ✓`]),
      EX(R`Datryswch $\dfrac{2x + 1}{3} = \dfrac{x + 4}{2}$.`, R`Solve $\dfrac{2x + 1}{3} = \dfrac{x + 4}{2}$.`,
        [R`Lluosi'r ddwy ochr â $6$: $2(2x + 1) = 3(x + 4)$`, R`$4x + 2 = 3x + 12$, felly $x = 10$`],
        [R`Multiply both sides by $6$: $2(2x + 1) = 3(x + 4)$`, R`$4x + 2 = 3x + 12$, so $x = 10$`]),
      MC(R`Datryswch $8 - 3x = 2$.`, R`Solve $8 - 3x = 2$.`, O(R`$x = 2$`, R`$x = -2$`, R`$x = \dfrac{10}{3}$`),
        R`$-3x = -6$, felly $x = 2$. Gwyliwch yr arwydd minws.`, R`$-3x = -6$, so $x = 2$. Watch the minus sign.`)),
    P("Anhafaleddau", "Inequalities",
      T(R`Mae anhafaledd fel $2x + 3 < 15$ yn cael ei ddatrys yn yr un ffordd: $x < 6$. Mae'r ateb yn **amrediad** o werthoedd. Ond un rheol arbennig: os ydych chi'n lluosi neu'n rhannu â rhif **negatif**, trowch yr arwydd: mae $-2x > 6$ yn rhoi $x < -3$.`, R`An inequality like $2x + 3 < 15$ is solved the same way: $x < 6$. The answer is a **range** of values. But one special rule: if you multiply or divide by a **negative** number, flip the sign: $-2x > 6$ gives $x < -3$.`),
      { r: [R`Ar linell rif, mae $-1 < x \leqslant 3$ yn dangos cylch **gwag** ar $-1$ (ddim wedi'i gynnwys) a chylch **llawn** ar $3$ (wedi'i gynnwys).`, R`On a number line, $-1 < x \leqslant 3$ shows an **open** circle at $-1$ (not included) and a **filled** circle at $3$ (included).`],
        g: { x: [-3, 5], y: [-1, 1], xt: 1, yt: 1, H: 130, lines: [[-1, 0, 3, 0, 0, "thick"]], pts: [[3, 0, "", 0]], txt: [[-1, 0.35, ["gwag", "open"], 0], [3, 0.35, ["llawn", "filled"], 0]] } },
      EX(R`Rhestrwch y cyfanrifau sy'n bodloni $-4 \leqslant 2x < 5$.`, R`List the integers that satisfy $-4 \leqslant 2x < 5$.`,
        [R`Rhannu â $2$: $-2 \leqslant x < 2.5$`, R`Cyfanrifau: $-2, -1, 0, 1, 2$`],
        [R`Divide by $2$: $-2 \leqslant x < 2.5$`, R`Integers: $-2, -1, 0, 1, 2$`]),
      MC(R`Datryswch $-3x \geqslant 12$.`, R`Solve $-3x \geqslant 12$.`, O(R`$x \leqslant -4$`, R`$x \geqslant -4$`, R`$x \leqslant 4$`),
        R`Rhannu â $-3$ (negatif), felly troi'r arwydd: $x \leqslant -4$.`, R`Divide by $-3$ (negative), so flip the sign: $x \leqslant -4$.`))
  ] };

  L["g-formulae"] = { parts: [
    P("Amnewid i fformiwlâu", "Substituting into formulae",
      T(R`Mae fformiwla yn rysáit: rhowch y rhifau i mewn a dilynwch drefn gweithrediadau. Rhowch rifau negatif mewn cromfachau: os $x = -3$, yna $x^2 = (-3)^2 = 9$, nid $-9$.`, R`A formula is a recipe: put the numbers in and follow the order of operations. Put negative numbers in brackets: if $x = -3$, then $x^2 = (-3)^2 = 9$, not $-9$.`,
        { key: [["Fformiwla", "Formula", "Rheol sy'n cysylltu meintiau, e.e. $A = lw$", "A rule linking quantities, e.g. $A = lw$"], ["Unfathiant", "Identity", "Gwir ar gyfer pob gwerth, symbol $\\equiv$", "True for every value, symbol $\\equiv$"], ["Testun", "Subject", "Y newidyn ar ei ben ei hun ar un ochr", "The variable on its own on one side"]] }),
      EX(R`$s = ut + \tfrac12 at^2$. Darganfyddwch $s$ pan mae $u = 3$, $a = -2$, $t = 4$.`, R`$s = ut + \tfrac12 at^2$. Find $s$ when $u = 3$, $a = -2$, $t = 4$.`,
        [R`$ut = 3 \times 4 = 12$`, R`$\tfrac12 at^2 = \tfrac12 \times (-2) \times 16 = -16$`, R`$s = 12 - 16 = -4$`],
        [R`$ut = 3 \times 4 = 12$`, R`$\tfrac12 at^2 = \tfrac12 \times (-2) \times 16 = -16$`, R`$s = 12 - 16 = -4$`]),
      MC(R`$y = 2x^2 - 5$. Beth yw $y$ pan mae $x = -3$?`, R`$y = 2x^2 - 5$. What is $y$ when $x = -3$?`, O(R`$13$`, R`$-23$`, R`$31$`),
        R`$2 \times (-3)^2 - 5 = 2 \times 9 - 5 = 13$. Sgwariwch yn gyntaf, yna lluoswch â $2$.`, R`$2 \times (-3)^2 - 5 = 2 \times 9 - 5 = 13$. Square first, then multiply by $2$.`)),
    P("Newid y testun", "Changing the subject",
      T(R`I wneud llythyren yn destun, meddyliwch beth sy'n digwydd iddi yn y fformiwla, yna dad-wneud y camau yn y drefn groes. Mae fel datrys hafaliad, ond gyda llythrennau yn lle rhifau.`, R`To make a letter the subject, think what happens to it in the formula, then undo the steps in reverse order. It's like solving an equation, but with letters instead of numbers.`),
      EX(R`Gwnewch $t$ yn destun $v = u + at$.`, R`Make $t$ the subject of $v = u + at$.`,
        [R`Tynnu $u$: $v - u = at$`, R`Rhannu ag $a$: $t = \dfrac{v - u}{a}$`],
        [R`Subtract $u$: $v - u = at$`, R`Divide by $a$: $t = \dfrac{v - u}{a}$`]),
      EX(R`(Haen Uwch) Gwnewch $x$ yn destun $y = \dfrac{x + 2}{x - 1}$.`, R`(Higher tier) Make $x$ the subject of $y = \dfrac{x + 2}{x - 1}$.`,
        [R`Lluosi: $y(x - 1) = x + 2$, felly $xy - y = x + 2$`, R`Casglu'r termau $x$: $xy - x = y + 2$`, R`Ffactorio: $x(y - 1) = y + 2$, felly $x = \dfrac{y + 2}{y - 1}$`],
        [R`Multiply: $y(x - 1) = x + 2$, so $xy - y = x + 2$`, R`Collect the $x$ terms: $xy - x = y + 2$`, R`Factorise: $x(y - 1) = y + 2$, so $x = \dfrac{y + 2}{y - 1}$`]),
      MC(R`Gwnewch $r$ yn destun $C = 2\pi r$.`, R`Make $r$ the subject of $C = 2\pi r$.`, O(R`$r = \dfrac{C}{2\pi}$`, R`$r = C - 2\pi$`, R`$r = 2\pi C$`),
        R`Mae $r$ yn cael ei luosi â $2\pi$, felly rhannwch â $2\pi$.`, R`$r$ is multiplied by $2\pi$, so divide by $2\pi$.`))
  ] };

  L["g-sequences"] = { parts: [
    P("Dilyniannau llinol", "Linear sequences",
      T(R`Mewn **dilyniant llinol** (neu rifyddol), rydych chi'n adio'r un rhif bob tro: y **gwahaniaeth cyffredin**. Mae'r $n$fed term yn rhoi unrhyw derm yn syth heb gyfrif yr holl ffordd.`, R`In a **linear** (or arithmetic) sequence, you add the same number each time: the **common difference**. The $n$th term gives any term straight away without counting all the way.`,
        { key: [["Term", "Term", "Un rhif mewn dilyniant", "One number in a sequence"], ["Gwahaniaeth cyffredin", "Common difference", "Y swm sy'n cael ei adio bob tro", "The amount added each time"], ["$n$fed term", "$n$th term", "Rheol ar gyfer unrhyw derm yn nhermau $n$", "A rule for any term in terms of $n$"]] }),
      EX(R`Darganfyddwch $n$fed term $7, 11, 15, 19, \ldots$ ac yna'r $100$fed term.`, R`Find the $n$th term of $7, 11, 15, 19, \ldots$ and then the $100$th term.`,
        [R`Gwahaniaeth $= 4$, felly dechreuwch gyda $4n$: $4, 8, 12, 16$`, R`Mae angen adio $3$: $n$fed term $= 4n + 3$`, R`$100$fed term $= 4 \times 100 + 3 = 403$`],
        [R`Difference $= 4$, so start with $4n$: $4, 8, 12, 16$`, R`You need to add $3$: $n$th term $= 4n + 3$`, R`$100$th term $= 4 \times 100 + 3 = 403$`]),
      MC(R`Beth yw $n$fed term $20, 17, 14, 11, \ldots$?`, R`What is the $n$th term of $20, 17, 14, 11, \ldots$?`, O(R`$23 - 3n$`, R`$3n + 17$`, R`$20 - 3n$`),
        R`Gwahaniaeth $-3$, felly $-3n$: $-3, -6, \ldots$; adio $23$. Gwiriwch: $n = 1$: $23 - 3 = 20$ ✓`, R`Difference $-3$, so $-3n$: $-3, -6, \ldots$; add $23$. Check: $n = 1$: $23 - 3 = 20$ ✓`)),
    P("Dilyniannau eraill", "Other sequences",
      T(R`Mewn **dilyniant geometrig**, rydych chi'n lluosi â'r un rhif bob tro ($2, 6, 18, 54$: $\times 3$). Mae'r **rhifau trionglog** ($1, 3, 6, 10, 15$) a'r **rhifau Fibonacci** ($1, 1, 2, 3, 5, 8$: adio'r ddau flaenorol) yn ddilyniannau arbennig.`, R`In a **geometric sequence**, you multiply by the same number each time ($2, 6, 18, 54$: $\times 3$). The **triangular numbers** ($1, 3, 6, 10, 15$) and **Fibonacci numbers** ($1, 1, 2, 3, 5, 8$: add the previous two) are special sequences.`),
      EX(R`(Haen Uwch) Darganfyddwch $n$fed term $3, 9, 17, 27, 39, \ldots$.`, R`(Higher tier) Find the $n$th term of $3, 9, 17, 27, 39, \ldots$.`,
        [R`Gwahaniaethau: $6, 8, 10, 12$; ail wahaniaeth $2$, felly $1n^2$`, R`Tynnu $n^2$: $3 - 1, 9 - 4, 17 - 9, 27 - 16 = 2, 5, 8, 11$`, R`Mae hynny'n $3n - 1$, felly $n$fed term $= n^2 + 3n - 1$`],
        [R`Differences: $6, 8, 10, 12$; second difference $2$, so $1n^2$`, R`Subtract $n^2$: $3 - 1, 9 - 4, 17 - 9, 27 - 16 = 2, 5, 8, 11$`, R`That is $3n - 1$, so $n$th term $= n^2 + 3n - 1$`]),
      MC(R`Beth yw'r term nesaf yn $1, 1, 2, 3, 5, 8, \ldots$?`, R`What is the next term in $1, 1, 2, 3, 5, 8, \ldots$?`, O(R`$13$`, R`$11$`, R`$16$`),
        R`Dilyniant Fibonacci: $5 + 8 = 13$.`, R`Fibonacci sequence: $5 + 8 = 13$.`))
  ] };

  L["g-quadratics"] = { parts: [
    P("Datrys drwy ffactorio", "Solving by factorising",
      T(R`Y syniad allweddol: os yw dau rif yn lluosi i roi $0$, rhaid i un ohonyn nhw fod yn $0$. Felly os $(x - 2)(x + 5) = 0$, yna $x - 2 = 0$ neu $x + 5 = 0$: $x = 2$ neu $x = -5$. Rhaid i'r hafaliad fod yn hafal i $0$ yn gyntaf.`, R`The key idea: if two numbers multiply to give $0$, one of them must be $0$. So if $(x - 2)(x + 5) = 0$, then $x - 2 = 0$ or $x + 5 = 0$: $x = 2$ or $x = -5$. The equation must equal $0$ first.`,
        { key: [["Hafaliad cwadratig", "Quadratic equation", "Hafaliad gyda term $x^2$", "An equation with an $x^2$ term"], ["Gwreiddiau", "Roots", "Datrysiadau hafaliad, lle mae'r graff yn croesi'r echelin $x$", "Solutions of an equation, where the graph crosses the $x$-axis"]] }),
      EX(R`Datryswch $x^2 + 2x = 15$.`, R`Solve $x^2 + 2x = 15$.`,
        [R`Gwneud yn hafal i $0$: $x^2 + 2x - 15 = 0$`, R`Ffactorio: $(x + 5)(x - 3) = 0$`, R`$x = -5$ neu $x = 3$`],
        [R`Make it equal $0$: $x^2 + 2x - 15 = 0$`, R`Factorise: $(x + 5)(x - 3) = 0$`, R`$x = -5$ or $x = 3$`]),
      MC(R`Datryswch $(x - 4)(x + 1) = 0$.`, R`Solve $(x - 4)(x + 1) = 0$.`, O(R`$x = 4$ neu $x = -1$`, R`$x = -4$ neu $x = 1$`, R`$x = 4$ yn unig`).map((o, i) => [o[0], [R`$x = 4$ or $x = -1$`, R`$x = -4$ or $x = 1$`, R`$x = 4$ only`][i]]),
        R`$x - 4 = 0$ yn rhoi $4$; $x + 1 = 0$ yn rhoi $-1$. Mae'r arwyddion yn troi.`, R`$x - 4 = 0$ gives $4$; $x + 1 = 0$ gives $-1$. The signs flip.`)),
    P("Y fformiwla a chwblhau'r sgwâr", "The formula and completing the square",
      T(R`**Haen Uwch:** pan nad yw'r cwadratig yn ffactorio, defnyddiwch y fformiwla $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. Mae'r $\pm$ yn rhoi dau ateb. Ar bapur heb gyfrifiannell, symleiddiwch y swrd.`, R`**Higher tier:** when the quadratic doesn't factorise, use the formula $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. The $\pm$ gives two answers. On a non-calculator paper, simplify the surd.`),
      EX(R`Datryswch $x^2 - 6x + 4 = 0$, gan roi eich atebion mewn ffurf swrd.`, R`Solve $x^2 - 6x + 4 = 0$, giving your answers in surd form.`,
        [R`$a = 1$, $b = -6$, $c = 4$; $b^2 - 4ac = 36 - 16 = 20$`, R`$x = \dfrac{6 \pm \sqrt{20}}{2} = \dfrac{6 \pm 2\sqrt5}{2} = 3 \pm \sqrt5$`],
        [R`$a = 1$, $b = -6$, $c = 4$; $b^2 - 4ac = 36 - 16 = 20$`, R`$x = \dfrac{6 \pm \sqrt{20}}{2} = \dfrac{6 \pm 2\sqrt5}{2} = 3 \pm \sqrt5$`]),
      T(R`**Cwblhau'r sgwâr:** haneru cyfernod $x$ a thynnu ei sgwâr: $x^2 - 6x + 4 = (x - 3)^2 - 9 + 4 = (x - 3)^2 - 5$. Felly $(x - 3)^2 = 5$, $x = 3 \pm \sqrt5$: yr un ateb. Mae hefyd yn dangos mai $(3, -5)$ yw'r trobwynt.`, R`**Completing the square:** halve the coefficient of $x$ and subtract its square: $x^2 - 6x + 4 = (x - 3)^2 - 9 + 4 = (x - 3)^2 - 5$. So $(x - 3)^2 = 5$, $x = 3 \pm \sqrt5$: the same answer. It also shows that $(3, -5)$ is the turning point.`),
      MC(R`Ysgrifennwch $x^2 + 8x + 3$ yn y ffurf $(x + p)^2 + q$.`, R`Write $x^2 + 8x + 3$ in the form $(x + p)^2 + q$.`, O(R`$(x + 4)^2 - 13$`, R`$(x + 8)^2 + 3$`, R`$(x + 4)^2 + 3$`),
        R`$(x + 4)^2 = x^2 + 8x + 16$, felly tynnu $16$ ac adio $3$: $-13$.`, R`$(x + 4)^2 = x^2 + 8x + 16$, so subtract $16$ and add $3$: $-13$.`))
  ] };

  L["g-simult"] = { parts: [
    P("Dileu", "Elimination",
      T(R`Mae dau hafaliad gyda dau anhysbys yn rhoi un datrysiad sy'n gweithio i'r **ddau**. Y dull **dileu**: gwnewch gyfernod un llythyren yr un fath yn y ddau hafaliad, yna adiwch neu tynnwch i gael gwared arni. Cofiwch: **A**rwyddion **G**wahanol, **A**diwch; **A**rwyddion **T**ebyg, **T**ynnwch.`, R`Two equations with two unknowns give one solution that works for **both**. The **elimination** method: make the coefficient of one letter the same in both equations, then add or subtract to get rid of it. Remember: **D**ifferent signs, **A**dd; **S**ame signs, **S**ubtract.`,
        { key: [["Hafaliadau cydamserol", "Simultaneous equations", "Hafaliadau sydd i gyd yn wir ar yr un pryd", "Equations that are all true at the same time"], ["Dileu", "Eliminate", "Cael gwared ar un newidyn", "Get rid of one variable"], ["Amnewid", "Substitute", "Rhoi gwerth yn lle llythyren", "Put a value in place of a letter"]] }),
      EX(R`Datryswch $3x + 2y = 19$ a $x + 4y = 13$.`, R`Solve $3x + 2y = 19$ and $x + 4y = 13$.`,
        [R`Lluosi'r cyntaf â $2$: $6x + 4y = 38$`, R`Tynnu'r ail: $5x = 25$, felly $x = 5$`, R`Amnewid: $5 + 4y = 13$, $y = 2$`, R`Gwirio yn y cyntaf: $15 + 4 = 19$ ✓`],
        [R`Multiply the first by $2$: $6x + 4y = 38$`, R`Subtract the second: $5x = 25$, so $x = 5$`, R`Substitute: $5 + 4y = 13$, $y = 2$`, R`Check in the first: $15 + 4 = 19$ ✓`]),
      MC(R`$2x + y = 9$ a $2x - y = 3$. Beth yw $x$?`, R`$2x + y = 9$ and $2x - y = 3$. What is $x$?`, O(R`$3$`, R`$6$`, R`$1.5$`),
        R`Adio: $4x = 12$, $x = 3$ (ac $y = 3$).`, R`Add: $4x = 12$, $x = 3$ (and $y = 3$).`)),
    P("Problemau a'r Haen Uwch", "Problems and Higher tier",
      T(R`Mewn problem eiriau, dewiswch lythrennau am y pethau anhysbys a throi pob brawddeg yn hafaliad. Gweithiwch mewn ceiniogau i osgoi degolion. Ar y diwedd, atebwch y cwestiwn mewn geiriau.`, R`In a word problem, choose letters for the unknowns and turn each sentence into an equation. Work in pence to avoid decimals. At the end, answer the question in words.`),
      EX(R`Mae $2$ docyn oedolyn ac $3$ thocyn plentyn yn costio £$31$. Mae $1$ tocyn oedolyn a $2$ docyn plentyn yn costio £$18$. Darganfyddwch gost tocyn plentyn.`, R`$2$ adult tickets and $3$ child tickets cost £$31$. $1$ adult ticket and $2$ child tickets cost £$18$. Find the cost of a child ticket.`,
        [R`$2a + 3c = 31$ ac $a + 2c = 18$`, R`Lluosi'r ail â $2$: $2a + 4c = 36$`, R`Tynnu: $c = 5$, felly tocyn plentyn yw £$5$ (ac oedolyn £$8$)`],
        [R`$2a + 3c = 31$ and $a + 2c = 18$`, R`Multiply the second by $2$: $2a + 4c = 36$`, R`Subtract: $c = 5$, so a child ticket is £$5$ (and an adult £$8$)`]),
      T(R`**Haen Uwch:** gyda hafaliad llinol a chwadratig, amnewidiwch: os $y = x + 3$ ac $y = x^2 + 1$, yna $x^2 + 1 = x + 3$, felly $x^2 - x - 2 = 0$, $(x - 2)(x + 1) = 0$. Dau bâr: $(2, 5)$ a $(-1, 2)$. Dyma lle mae'r llinell yn croesi'r gromlin.`, R`**Higher tier:** with a linear and a quadratic equation, substitute: if $y = x + 3$ and $y = x^2 + 1$, then $x^2 + 1 = x + 3$, so $x^2 - x - 2 = 0$, $(x - 2)(x + 1) = 0$. Two pairs: $(2, 5)$ and $(-1, 2)$. This is where the line crosses the curve.`),
      MC(R`Beth mae datrysiad dau hafaliad cydamserol llinol yn ei gynrychioli ar graff?`, R`What does the solution of two linear simultaneous equations represent on a graph?`, O(R`Y pwynt lle mae'r ddwy linell yn croesi`, R`Graddiant y llinellau`, R`Y rhyngdoriad $y$`).map((o, i) => [o[0], [R`The point where the two lines cross`, R`The gradient of the lines`, R`The $y$-intercept`][i]]),
        R`Mae'r pwynt croesi ar y ddwy linell, felly mae'n bodloni'r ddau hafaliad.`, R`The crossing point is on both lines, so it satisfies both equations.`))
  ] };

  L["g-linegraphs"] = { parts: [
    P("Graddiant a rhyngdoriad", "Gradient and intercept",
      T(R`Mae pob llinell syth (heblaw rhai fertigol) yn gallu cael ei hysgrifennu fel $y = mx + c$. Mae $m$, y **graddiant**, yn dweud faint mae $y$ yn codi pan mae $x$ yn cynyddu $1$. Mae $c$, y **rhyngdoriad**, yn dweud ble mae'n croesi'r echelin $y$.`, R`Every straight line (except vertical ones) can be written as $y = mx + c$. $m$, the **gradient**, tells you how much $y$ goes up when $x$ increases by $1$. $c$, the **intercept**, tells you where it crosses the $y$-axis.`,
        { key: [["Graddiant", "Gradient", "Newid yn $y$ $\\div$ newid yn $x$", "Change in $y$ $\\div$ change in $x$"], ["Rhyngdoriad", "Intercept", "Lle mae'r llinell yn croesi'r echelin $y$", "Where the line crosses the $y$-axis"], ["Perpendicwlar", "Perpendicular", "Ar ongl sgwâr", "At right angles"]] }),
      { r: [R`$y = 2x - 1$ (graddiant $2$, rhyngdoriad $-1$) ac $y = -\tfrac12 x + 3$ (graddiant $-\tfrac12$, rhyngdoriad $3$). Mae $2 \times (-\tfrac12) = -1$, felly maen nhw'n berpendicwlar.`, R`$y = 2x - 1$ (gradient $2$, intercept $-1$) and $y = -\tfrac12 x + 3$ (gradient $-\tfrac12$, intercept $3$). $2 \times (-\tfrac12) = -1$, so they are perpendicular.`],
        g: { x: [-3, 5], y: [-4, 6], xt: 1, yt: 1, equal: 1, fns: [{ f: (x) => 2 * x - 1 }, { f: (x) => -0.5 * x + 3, c: 2 }], pts: [[0, -1, "−1", 0], [0, 3, "3", 2]] } },
      EX(R`Darganfyddwch hafaliad y llinell drwy $(2, 1)$ a $(4, 7)$.`, R`Find the equation of the line through $(2, 1)$ and $(4, 7)$.`,
        [R`Graddiant $= \dfrac{7 - 1}{4 - 2} = 3$`, R`$y = 3x + c$; drwy $(2, 1)$: $1 = 6 + c$, $c = -5$`, R`$y = 3x - 5$`],
        [R`Gradient $= \dfrac{7 - 1}{4 - 2} = 3$`, R`$y = 3x + c$; through $(2, 1)$: $1 = 6 + c$, $c = -5$`, R`$y = 3x - 5$`]),
      MC(R`Beth yw graddiant $2y = 6x + 4$?`, R`What is the gradient of $2y = 6x + 4$?`, O(R`$3$`, R`$6$`, R`$2$`),
        R`Rhannwch â $2$ yn gyntaf: $y = 3x + 2$.`, R`Divide by $2$ first: $y = 3x + 2$.`)),
    P("Llinellau paralel a pherpendicwlar", "Parallel and perpendicular lines",
      T(R`Mae gan **linellau paralel** yr un graddiant. **Haen Uwch:** ar gyfer llinell **berpendicwlar**, trowch y graddiant drosodd a newidiwch yr arwydd: graddiant $\tfrac23$ yn rhoi $-\tfrac32$. Mae'r ddau'n lluosi i roi $-1$.`, R`**Parallel lines** have the same gradient. **Higher tier:** for a **perpendicular** line, flip the gradient and change the sign: gradient $\tfrac23$ gives $-\tfrac32$. The two multiply to $-1$.`),
      EX(R`(Haen Uwch) Darganfyddwch hafaliad y llinell sy'n berpendicwlar i $y = 4x + 1$ ac yn mynd drwy $(8, 3)$.`, R`(Higher tier) Find the equation of the line perpendicular to $y = 4x + 1$ that passes through $(8, 3)$.`,
        [R`Graddiant perpendicwlar $= -\tfrac14$`, R`$3 = -\tfrac14(8) + c = -2 + c$, felly $c = 5$`, R`$y = -\tfrac14 x + 5$`],
        [R`Perpendicular gradient $= -\tfrac14$`, R`$3 = -\tfrac14(8) + c = -2 + c$, so $c = 5$`, R`$y = -\tfrac14 x + 5$`]),
      MC(R`Pa linell sy'n berpendicwlar i $y = -3x + 2$?`, R`Which line is perpendicular to $y = -3x + 2$?`, O(R`$y = \tfrac13 x - 1$`, R`$y = 3x + 2$`, R`$y = -\tfrac13 x$`),
        R`$-3 \times \tfrac13 = -1$ ✓`, R`$-3 \times \tfrac13 = -1$ ✓`))
  ] };

  L["g-curves"] = { parts: [
    P("Siapiau graffiau", "Shapes of graphs",
      T(R`Mae siâp graff yn dibynnu ar y pŵer mwyaf o $x$. Mae'n werth adnabod y prif siapiau ar unwaith: llinol (llinell syth), cwadratig (U), ciwbig (S) a chilyddol (dwy gangen).`, R`The shape of a graph depends on the highest power of $x$. It's worth recognising the main shapes straight away: linear (straight line), quadratic (U), cubic (S) and reciprocal (two branches).`,
        { key: [["Cwadratig", "Quadratic", "Graff $ax^2 + bx + c$, siâp U", "Graph of $ax^2 + bx + c$, a U shape"], ["Ciwbig", "Cubic", "Graff gyda $x^3$, siâp S", "Graph with $x^3$, an S shape"], ["Cilyddol", "Reciprocal", "Graff $\\dfrac{k}{x}$", "Graph of $\\dfrac{k}{x}$"], ["Trobwynt", "Turning point", "Y pwynt isaf neu uchaf ar gromlin", "The lowest or highest point on a curve"]] }),
      { r: [R`Cwadratig $y = x^2 - 2x - 3$ (glas), ciwbig $y = \tfrac14 x^3$ (coch) a chilyddol $y = \dfrac2x$ (llwyd).`, R`Quadratic $y = x^2 - 2x - 3$ (blue), cubic $y = \tfrac14 x^3$ (red) and reciprocal $y = \dfrac2x$ (grey).`],
        g: { x: [-4, 4], y: [-5, 5], xt: 1, yt: 1, fns: [{ f: (x) => x * x - 2 * x - 3 }, { f: (x) => x ** 3 / 4, c: 1 }, { f: (x) => (Math.abs(x) < 0.05 ? NaN : 2 / x), c: 3 }] } },
      T(R`I **luniadu** cwadratig, gwnewch dabl gwerthoedd, plotiwch y pwyntiau a'u huno gyda **chromlin lefn**, nid llinellau syth. Mae'r graff yn gymesur, felly gwiriwch fod y pwyntiau'n cyfateb ar bob ochr i'r trobwynt.`, R`To **draw** a quadratic, make a table of values, plot the points and join them with a **smooth curve**, not straight lines. The graph is symmetrical, so check that the points match on each side of the turning point.`),
      MC(R`Mae graff $y = x^2 + 4$ yn croesi'r echelin $x$:`, R`The graph of $y = x^2 + 4$ crosses the $x$-axis:`, O(R`byth`, R`unwaith`, R`ddwywaith`).map((o, i) => [o[0], [R`never`, R`once`, R`twice`][i]]),
        R`Mae $x^2 \geqslant 0$, felly mae $y \geqslant 4$ bob amser: dydy'r gromlin byth yn cyrraedd $y = 0$.`, R`$x^2 \geqslant 0$, so $y \geqslant 4$ always: the curve never reaches $y = 0$.`)),
    P("Datrys hafaliadau gyda graffiau", "Solving equations with graphs",
      T(R`Mae'r **gwreiddiau** lle mae'r graff yn croesi'r echelin $x$: dyma ddatrysiadau $f(x) = 0$. I ddatrys $f(x) = k$, lluniwch y llinell lorweddol $y = k$ a darllenwch werthoedd $x$ lle mae'n croesi'r gromlin.`, R`The **roots** are where the graph crosses the $x$-axis: these are the solutions of $f(x) = 0$. To solve $f(x) = k$, draw the horizontal line $y = k$ and read the $x$ values where it crosses the curve.`),
      EX(R`Defnyddiwch graff $y = x^2 - 2x - 3$ i ddatrys $x^2 - 2x - 3 = 5$.`, R`Use the graph of $y = x^2 - 2x - 3$ to solve $x^2 - 2x - 3 = 5$.`,
        [R`Lluniwch $y = 5$ ar yr un echelinau`, R`Mae'n croesi'r gromlin yn $x = -2$ ac $x = 4$`, R`Gwirio: $(-2)^2 + 4 - 3 = 5$ ✓, $16 - 8 - 3 = 5$ ✓`],
        [R`Draw $y = 5$ on the same axes`, R`It crosses the curve at $x = -2$ and $x = 4$`, R`Check: $(-2)^2 + 4 - 3 = 5$ ✓, $16 - 8 - 3 = 5$ ✓`]),
      MC(R`Mae graff $y = f(x)$ yn croesi'r llinell $y = 2$ dair gwaith. Faint o ddatrysiadau sydd gan $f(x) = 2$?`, R`The graph of $y = f(x)$ crosses the line $y = 2$ three times. How many solutions does $f(x) = 2$ have?`, O(R`$3$`, R`$2$`, R`$1$`),
        R`Mae pob pwynt croesi yn ddatrysiad.`, R`Each crossing point is a solution.`))
  ] };

  L["g-angles"] = { parts: [
    P("Ffeithiau onglau", "Angle facts",
      T(R`Mae hanner tro yn $180°$ a thro llawn yn $360°$. Felly mae onglau ar linell syth yn adio i $180°$ ac onglau o gwmpas pwynt yn adio i $360°$. Mewn triongl, mae'r tair ongl yn adio i $180°$. Mae **onglau croesfertigol** (cyferbyn â'i gilydd lle mae dwy linell yn croesi) yn hafal.`, R`A half turn is $180°$ and a full turn is $360°$. So angles on a straight line add to $180°$ and angles around a point add to $360°$. In a triangle, the three angles add to $180°$. **Vertically opposite angles** (opposite each other where two lines cross) are equal.`,
        { key: [["Eiledol", "Alternate", "Onglau mewn siâp Z, yn hafal", "Angles in a Z shape, equal"], ["Cyfatebol", "Corresponding", "Onglau mewn siâp F, yn hafal", "Angles in an F shape, equal"], ["Cydfewnol", "Co-interior", "Onglau mewn siâp C, yn adio i $180°$", "Angles in a C shape, add to $180°$"]] }),
      { r: [R`Dwy linell baralel wedi'u croesi gan drawslin. Mae $a$ a $b$ yn **eiledol** (Z), felly'n hafal. Mae $a$ a $c$ yn **cyfatebol** (F), felly'n hafal.`, R`Two parallel lines crossed by a transversal. $a$ and $b$ are **alternate** (Z), so equal. $a$ and $c$ are **corresponding** (F), so equal.`],
        g: D({ x: [-4, 4], y: [-2.2, 2.2], lines: [[-3.8, 1, 3.8, 1, 9], [-3.8, -1, 3.8, -1, 9], [-1.6, -2.1, 1.6, 2.1, 0]], txt: [[1.2, 1.3, "a", 0], [-0.4, -0.7, "b", 2], [-0.3, -1.3, "", 2], [-0.4, -1.35, "", 2], [0.75, -0.7, "c", 1]] }) },
      EX(R`Mewn triongl, mae un ongl yn $48°$ ac mae'r ddwy arall yn hafal. Darganfyddwch nhw.`, R`In a triangle, one angle is $48°$ and the other two are equal. Find them.`,
        [R`$180 - 48 = 132$`, R`$132 \div 2 = 66°$ yr un`],
        [R`$180 - 48 = 132$`, R`$132 \div 2 = 66°$ each`]),
      MC(R`Mae dwy ongl gydfewnol rhwng llinellau paralel. Mae un yn $115°$. Beth yw'r llall?`, R`Two co-interior angles lie between parallel lines. One is $115°$. What is the other?`, O(R`$65°$`, R`$115°$`, R`$245°$`),
        R`Mae onglau cydfewnol yn adio i $180°$: $180 - 115 = 65°$.`, R`Co-interior angles add to $180°$: $180 - 115 = 65°$.`)),
    P("Onglau mewn polygonau", "Angles in polygons",
      T(R`Wrth gerdded o gwmpas unrhyw bolygon, rydych chi'n troi drwy'r **onglau allanol** ac yn gorffen yn wynebu'r un ffordd: un tro llawn. Felly mae'r onglau allanol bob amser yn adio i $360°$. Ar bob cornel, ongl fewnol $+$ ongl allanol $= 180°$.`, R`Walking around any polygon, you turn through the **exterior angles** and end up facing the same way: one full turn. So the exterior angles always add to $360°$. At each corner, interior angle $+$ exterior angle $= 180°$.`),
      EX(R`Darganfyddwch ongl fewnol decagon rheolaidd ($10$ ochr), a swm ei onglau mewnol.`, R`Find the interior angle of a regular decagon ($10$ sides), and the sum of its interior angles.`,
        [R`Ongl allanol $= 360 \div 10 = 36°$`, R`Ongl fewnol $= 180 - 36 = 144°$`, R`Swm $= (10 - 2) \times 180 = 1440°$ (neu $10 \times 144$)`],
        [R`Exterior angle $= 360 \div 10 = 36°$`, R`Interior angle $= 180 - 36 = 144°$`, R`Sum $= (10 - 2) \times 180 = 1440°$ (or $10 \times 144$)`]),
      MC(R`Mae ongl fewnol polygon rheolaidd yn $160°$. Sawl ochr sydd ganddo?`, R`The interior angle of a regular polygon is $160°$. How many sides does it have?`, O(R`$18$`, R`$16$`, R`$20$`),
        R`Ongl allanol $= 20°$; $360 \div 20 = 18$.`, R`Exterior angle $= 20°$; $360 \div 20 = 18$.`))
  ] };

  L["g-circles"] = { parts: [
    P("Onglau yn y canol a'r cylchyn", "Angles at the centre and circumference",
      T(R`**Haen Uwch.** Mae'r theoremau cylch i gyd yn dod o un ffaith: mae pob radiws yr un hyd, felly mae trionglau gyda dwy radiws yn isosgeles. Y theorem bwysicaf: mae'r ongl yn y **canol** yn **ddwbl** yr ongl yn y **cylchyn**, os ydyn nhw'n sefyll ar yr un arc.`, R`**Higher tier.** The circle theorems all come from one fact: every radius is the same length, so triangles with two radii are isosceles. The most important theorem: the angle at the **centre** is **double** the angle at the **circumference**, if they stand on the same arc.`,
        { key: [["Cylchyn", "Circumference", "Ymyl y cylch", "The edge of the circle"], ["Cord", "Chord", "Llinell syth rhwng dau bwynt ar y cylch", "A straight line between two points on the circle"], ["Tangiad", "Tangent", "Llinell sy'n cyffwrdd â'r cylch mewn un pwynt", "A line that touches the circle at one point"], ["Pedrochr cylchol", "Cyclic quadrilateral", "Pedrochr gyda phob cornel ar y cylch", "A quadrilateral with every corner on the circle"]] }),
      { r: [R`Mae'r ongl yn y canol $O$ ($2x$) yn ddwbl yr ongl yn y cylchyn ($x$), ar yr un arc $AB$.`, R`The angle at the centre $O$ ($2x$) is double the angle at the circumference ($x$), on the same arc $AB$.`],
        g: D({ x: [-2.5, 2.5], y: [-2.5, 2.5], par: [{ p: (t) => [2 * Math.cos(t), 2 * Math.sin(t)], t: [0, 6.2832], c: 9 }], lines: [[0, 0, -1.73, -1, 0], [0, 0, 1.73, -1, 0], [0.4, 1.96, -1.73, -1, 2], [0.4, 1.96, 1.73, -1, 2]], pts: [[0, 0, "O", 9]], txt: [[-2, -1.25, "A", 9], [2, -1.25, "B", 9], [0.4, -0.55, "2x", 0], [0.42, 1.45, "x", 2]] }) },
      T(R`Mae dwy theorem arall yn dilyn: **ongl mewn hanner cylch** yw $90°$ (mae'r ongl yn y canol yn $180°$), ac mae **onglau yn yr un segment** yn hafal (maen nhw i gyd yn hanner yr un ongl yn y canol).`, R`Two more theorems follow: the **angle in a semicircle** is $90°$ (the angle at the centre is $180°$), and **angles in the same segment** are equal (they are all half the same angle at the centre).`),
      MC(R`Mae ongl yn y canol yn $130°$. Beth yw'r ongl yn y cylchyn ar yr un arc?`, R`An angle at the centre is $130°$. What is the angle at the circumference on the same arc?`, O(R`$65°$`, R`$260°$`, R`$50°$`),
        R`Hanner $130°$ yw $65°$.`, R`Half of $130°$ is $65°$.`)),
    P("Pedrochrau cylchol a thangiadau", "Cyclic quadrilaterals and tangents",
      T(R`Mewn **pedrochr cylchol**, mae'r onglau **cyferbyn** yn adio i $180°$. Mae **tangiad** yn berpendicwlar i'r radiws yn y pwynt cyffwrdd, ac mae dau dangiad o'r un pwynt allanol yn hafal. **Theorem y segment eiledol:** mae'r ongl rhwng tangiad a chord yn hafal i'r ongl yn y segment arall.`, R`In a **cyclic quadrilateral**, **opposite** angles add to $180°$. A **tangent** is perpendicular to the radius at the point of contact, and two tangents from the same outside point are equal. **Alternate segment theorem:** the angle between a tangent and a chord equals the angle in the other segment.`),
      EX(R`Mae $PA$ a $PB$ yn dangiadau i gylch, canol $O$. Mae ongl $APB = 40°$. Darganfyddwch ongl $AOB$, gan roi rhesymau.`, R`$PA$ and $PB$ are tangents to a circle, centre $O$. Angle $APB = 40°$. Find angle $AOB$, giving reasons.`,
        [R`Ongl $OAP = $ ongl $OBP = 90°$ (tangiad yn berpendicwlar i'r radiws)`, R`Mae $OAPB$ yn bedrochr, felly mae'r onglau'n adio i $360°$`, R`$AOB = 360 - 90 - 90 - 40 = 140°$`],
        [R`Angle $OAP = $ angle $OBP = 90°$ (tangent perpendicular to radius)`, R`$OAPB$ is a quadrilateral, so the angles add to $360°$`, R`$AOB = 360 - 90 - 90 - 40 = 140°$`]),
      MC(R`Pa reswm sy'n gywir ar gyfer "ongl $ABC + $ ongl $ADC = 180°$" mewn pedrochr $ABCD$ ar gylch?`, R`Which reason is correct for "angle $ABC + $ angle $ADC = 180°$" in a quadrilateral $ABCD$ on a circle?`, O(R`Onglau cyferbyn mewn pedrochr cylchol`, R`Onglau yn yr un segment`, R`Ongl mewn hanner cylch`).map((o, i) => [o[0], [R`Opposite angles in a cyclic quadrilateral`, R`Angles in the same segment`, R`Angle in a semicircle`][i]]),
        R`Mae $B$ a $D$ gyferbyn, felly'r theorem pedrochr cylchol.`, R`$B$ and $D$ are opposite, so the cyclic quadrilateral theorem.`))
  ] };

  L["g-construct"] = { parts: [
    P("Lluniadau gyda chwmpawd", "Constructions with compasses",
      T(R`Mae **lluniadu** yn golygu defnyddio pren mesur a chwmpawd yn unig (dim onglydd), a gadael marciau'r arcau i'w gweld. Y ddau luniad pwysicaf yw'r **hanerydd perpendicwlar** a'r **hanerydd ongl**.`, R`**Constructing** means using only a ruler and compasses (no protractor), and leaving the arc marks showing. The two most important constructions are the **perpendicular bisector** and the **angle bisector**.`,
        { key: [["Hanerydd perpendicwlar", "Perpendicular bisector", "Llinell sy'n torri llinell yn ei hanner ar $90°$", "A line that cuts a line in half at $90°$"], ["Hanerydd ongl", "Angle bisector", "Llinell sy'n torri ongl yn ei hanner", "A line that cuts an angle in half"], ["Locws", "Locus", "Set o bwyntiau sy'n dilyn rheol (lluosog: loci)", "A set of points that follow a rule (plural: loci)"]] }),
      T(R`**Hanerydd perpendicwlar $AB$:** agorwch y cwmpawd i fwy na hanner $AB$. Lluniwch arc o $A$ uwchben ac o dan y llinell, yna'r un peth o $B$ heb newid y cwmpawd. Unwch y ddau bwynt lle mae'r arcau'n croesi.`, R`**Perpendicular bisector of $AB$:** open the compasses to more than half of $AB$. Draw an arc from $A$ above and below the line, then the same from $B$ without changing the compasses. Join the two points where the arcs cross.`),
      { r: [R`Mae pob pwynt ar yr hanerydd perpendicwlar yr un pellter o $A$ ac o $B$.`, R`Every point on the perpendicular bisector is the same distance from $A$ and from $B$.`],
        g: D({ x: [-3.5, 3.5], y: [-2.6, 2.6], lines: [[-2, 0, 2, 0, 9], [0, -2.4, 0, 2.4, 0, "dash"]], par: [{ p: (t) => [-2 + 2.6 * Math.cos(t), 2.6 * Math.sin(t)], t: [0.6, 1.25], c: 3 }, { p: (t) => [-2 + 2.6 * Math.cos(t), 2.6 * Math.sin(t)], t: [-1.25, -0.6], c: 3 }, { p: (t) => [2 + 2.6 * Math.cos(t), 2.6 * Math.sin(t)], t: [1.89, 2.54], c: 3 }, { p: (t) => [2 + 2.6 * Math.cos(t), 2.6 * Math.sin(t)], t: [-2.54, -1.89], c: 3 }], pts: [[-2, 0, "A", 9], [2, 0, "B", 9]] }) },
      MC(R`Pam mae'n rhaid peidio â newid y cwmpawd rhwng yr arcau o $A$ a $B$?`, R`Why must you not change the compasses between the arcs from $A$ and $B$?`, O(R`Fel bod y pwyntiau croesi yr un pellter o $A$ a $B$`, R`Fel bod yr ongl yn $60°$`, R`Fel bod y llinell yn hirach`).map((o, i) => [o[0], [R`So the crossing points are the same distance from $A$ and $B$`, R`So the angle is $60°$`, R`So the line is longer`][i]]),
        R`Yr un radiws o'r ddau bwynt sy'n gwneud y pwyntiau croesi yn gytbell.`, R`The same radius from both points makes the crossing points equidistant.`)),
    P("Loci a rhanbarthau", "Loci and regions",
      T(R`Mae **locws** yn set o bwyntiau sy'n bodloni rheol. Pellter penodol o **bwynt**: cylch. Pellter penodol o **linell**: dwy linell baralel gyda phennau crwn. Yr un pellter o **ddau bwynt**: hanerydd perpendicwlar. Yr un pellter o **ddwy linell**: hanerydd ongl.`, R`A **locus** is a set of points that satisfy a rule. A fixed distance from a **point**: a circle. A fixed distance from a **line**: two parallel lines with rounded ends. The same distance from **two points**: a perpendicular bisector. The same distance from **two lines**: an angle bisector.`),
      EX(R`Mae ffôn yn gallu cysylltu â mast os yw o fewn $3$ km iddo. Mae dau fast, $A$ a $B$, $5$ km ar wahân. Disgrifiwch y rhanbarth lle mae'r ffôn yn gallu cysylltu â'r **ddau** fast.`, R`A phone can connect to a mast if it is within $3$ km of it. Two masts, $A$ and $B$, are $5$ km apart. Describe the region where the phone can connect to **both** masts.`,
        [R`Lluniwch gylch radiws $3$ km o gwmpas $A$ ac un arall o gwmpas $B$ (gyda graddfa)`, R`Y rhanbarth yw'r gorgyffwrdd: y siâp lens rhwng y ddau gylch`],
        [R`Draw a circle of radius $3$ km around $A$ and another around $B$ (to scale)`, R`The region is the overlap: the lens shape between the two circles`]),
      MC(R`Beth yw locws y pwyntiau sydd union $2$ cm o linell syth $6$ cm o hyd?`, R`What is the locus of points exactly $2$ cm from a straight line $6$ cm long?`, O(R`Dwy linell baralel $6$ cm gyda hanner cylchoedd ar y pennau`, R`Cylch radiws $2$ cm`, R`Petryal $6$ cm wrth $2$ cm`).map((o, i) => [o[0], [R`Two parallel $6$ cm lines with semicircles at the ends`, R`A circle of radius $2$ cm`, R`A $6$ cm by $2$ cm rectangle`][i]]),
        R`Ar hyd y llinell, mae'r pwyntiau ar linellau paralel; o gwmpas y pennau, maen nhw ar hanner cylchoedd.`, R`Along the line, the points are on parallel lines; around the ends, they are on semicircles.`))
  ] };

  L["g-transform"] = { parts: [
    P("Trawsfudiadau, adlewyrchiadau a chylchdroeon", "Translations, reflections and rotations",
      T(R`Mae **trawsffurfiad** yn symud siâp. Mewn trawsfudiad, adlewyrchiad a chylchdro, mae'r ddelwedd yn **gyfath** i'r siâp gwreiddiol: yr un siâp a maint. Mae disgrifiad llawn yn ennill y marciau i gyd, felly rhowch bob manylyn.`, R`A **transformation** moves a shape. In a translation, reflection and rotation, the image is **congruent** to the original: the same shape and size. A full description earns all the marks, so give every detail.`,
        { key: [["Trawsfudiad", "Translation", "Symud heb droi, gyda fector", "Sliding without turning, with a vector"], ["Adlewyrchiad", "Reflection", "Troi drosodd mewn llinell ddrych", "Flipping over in a mirror line"], ["Cylchdro", "Rotation", "Troi o gwmpas canol", "Turning about a centre"], ["Helaethiad", "Enlargement", "Newid maint gyda ffactor graddfa", "Changing size with a scale factor"]] }),
      T(R`**Trawsfudiad:** rhowch y fector $\begin{pmatrix} a \\ b \end{pmatrix}$. **Adlewyrchiad:** rhowch hafaliad y llinell ddrych. **Cylchdro:** rhowch y **canol**, yr **ongl** a'r **cyfeiriad**. Mae llinellau defnyddiol: $x = k$ (fertigol), $y = k$ (llorweddol), $y = x$ ac $y = -x$.`, R`**Translation:** give the vector $\begin{pmatrix} a \\ b \end{pmatrix}$. **Reflection:** give the equation of the mirror line. **Rotation:** give the **centre**, the **angle** and the **direction**. Useful lines: $x = k$ (vertical), $y = k$ (horizontal), $y = x$ and $y = -x$.`),
      EX(R`Mae'r pwynt $(1, 4)$ yn cael ei adlewyrchu yn y llinell $x = 3$. Beth yw'r ddelwedd?`, R`The point $(1, 4)$ is reflected in the line $x = 3$. What is the image?`,
        [R`Mae $(1, 4)$ yn $2$ uned i'r chwith o $x = 3$`, R`Mae'r ddelwedd $2$ uned i'r dde: $(5, 4)$`],
        [R`$(1, 4)$ is $2$ units left of $x = 3$`, R`The image is $2$ units right: $(5, 4)$`]),
      MC(R`Beth sydd ar goll o'r disgrifiad "cylchdro o $90°$ o gwmpas $(0, 0)$"?`, R`What is missing from the description "a rotation of $90°$ about $(0, 0)$"?`, O(R`Y cyfeiriad (clocwedd neu wrthglocwedd)`, R`Y fector`, R`Y ffactor graddfa`).map((o, i) => [o[0], [R`The direction (clockwise or anticlockwise)`, R`The vector`, R`The scale factor`][i]]),
        R`Mae angen y canol, yr ongl a'r cyfeiriad.`, R`You need the centre, the angle and the direction.`)),
    P("Helaethiadau", "Enlargements",
      T(R`Mae **helaethiad** yn newid maint siâp. Mae'r **ffactor graddfa** yn dweud sawl gwaith mwy yw pob hyd. Mae'r pellter o'r **canol** i bob pwynt yn cael ei luosi â'r ffactor graddfa hefyd. Ar ôl helaethiad, mae'r siâp yn **gyflun**, nid yn gyfath (oni bai bod y ffactor graddfa yn $1$).`, R`An **enlargement** changes the size of a shape. The **scale factor** tells you how many times bigger every length is. The distance from the **centre** to each point is multiplied by the scale factor too. After an enlargement, the shape is **similar**, not congruent (unless the scale factor is $1$).`),
      EX(R`Mae triongl gyda chorneli $(1, 1)$, $(3, 1)$ ac $(1, 2)$ yn cael ei helaethu gyda ffactor graddfa $2$, canol $(0, 0)$. Darganfyddwch y corneli newydd.`, R`A triangle with corners $(1, 1)$, $(3, 1)$ and $(1, 2)$ is enlarged by scale factor $2$, centre $(0, 0)$. Find the new corners.`,
        [R`Lluosi pob cyfesuryn â $2$: $(2, 2)$, $(6, 2)$, $(2, 4)$`],
        [R`Multiply every coordinate by $2$: $(2, 2)$, $(6, 2)$, $(2, 4)$`]),
      T(R`**Haen Uwch:** gyda ffactor graddfa $\tfrac12$, mae'r siâp yn mynd yn **llai** ac yn symud tuag at y canol. Gyda ffactor graddfa **negatif**, mae'r ddelwedd yr **ochr arall** i'r canol ac wyneb i waered: mesurwch drwy'r canol.`, R`**Higher tier:** with scale factor $\tfrac12$, the shape gets **smaller** and moves towards the centre. With a **negative** scale factor, the image is on the **other side** of the centre and upside down: measure through the centre.`),
      MC(R`Mae siâp yn cael ei helaethu gyda ffactor graddfa $\tfrac13$. Beth sy'n digwydd i'r hydoedd?`, R`A shape is enlarged by scale factor $\tfrac13$. What happens to the lengths?`, O(R`Maen nhw'n mynd yn draean o'r maint`, R`Maen nhw'n treblu`, R`Maen nhw'n aros yr un fath`).map((o, i) => [o[0], [R`They become a third of the size`, R`They treble`, R`They stay the same`][i]]),
        R`Ffactor graddfa llai nag $1$: mae'r siâp yn mynd yn llai.`, R`A scale factor less than $1$: the shape gets smaller.`))
  ] };

  L["g-congruent"] = { parts: [
    P("Cyfath neu gyflun?", "Congruent or similar?",
      T(R`Mae siapiau **cyfath** yn union yr un fath: gallwch chi osod un ar ben y llall (efallai ar ôl troi neu adlewyrchu). Mae siapiau **cyflun** yr un siâp ond maint gwahanol: mae un yn helaethiad o'r llall.`, R`**Congruent** shapes are exactly the same: you can place one on top of the other (perhaps after turning or flipping). **Similar** shapes are the same shape but a different size: one is an enlargement of the other.`,
        { key: [["Cyfath", "Congruent", "Yr un siâp a'r un maint", "The same shape and the same size"], ["Cyflun", "Similar", "Yr un siâp, maint gwahanol", "The same shape, a different size"], ["Ffactor graddfa", "Scale factor", "Hyd newydd $\\div$ hyd gwreiddiol", "New length $\\div$ original length"]] }),
      T(R`I brofi bod dau driongl yn gyfath, mae angen un o'r rhain: **SSS** (tair ochr), **SAS** (dwy ochr a'r ongl **rhyngddyn nhw**), **AAS** (dwy ongl ac ochr gyfatebol) neu **RHS** (ongl sgwâr, hypotenws ac ochr). Mae AAA yn profi cyflunedd yn unig.`, R`To prove two triangles are congruent, you need one of these: **SSS** (three sides), **SAS** (two sides and the angle **between** them), **AAS** (two angles and a corresponding side) or **RHS** (right angle, hypotenuse and side). AAA only proves similarity.`),
      EX(R`Mae $ABCD$ yn baralelogram. Profwch fod trionglau $ABC$ a $CDA$ yn gyfath.`, R`$ABCD$ is a parallelogram. Prove that triangles $ABC$ and $CDA$ are congruent.`,
        [R`$AB = CD$ (ochrau cyferbyn paralelogram)`, R`$BC = DA$ (ochrau cyferbyn paralelogram)`, R`Mae $AC$ yn gyffredin i'r ddau`, R`Felly mae'r trionglau'n gyfath (SSS)`],
        [R`$AB = CD$ (opposite sides of a parallelogram)`, R`$BC = DA$ (opposite sides of a parallelogram)`, R`$AC$ is common to both`, R`So the triangles are congruent (SSS)`]),
      MC(R`Mae gan ddau driongl yr un tair ongl. Beth allwn ni ei ddweud?`, R`Two triangles have the same three angles. What can we say?`, O(R`Maen nhw'n gyflun`, R`Maen nhw'n gyfath`, R`Dim byd`).map((o, i) => [o[0], [R`They are similar`, R`They are congruent`, R`Nothing`][i]]),
        R`Yr un onglau yn golygu'r un siâp, ond gall y maint fod yn wahanol.`, R`The same angles means the same shape, but the size can be different.`)),
    P("Defnyddio cyflunedd", "Using similarity",
      T(R`Mewn siapiau cyflun, mae pob ochr yn cael ei lluosi â'r un **ffactor graddfa**. Parwch yr ochrau cyfatebol yn ofalus (yr ochr gyferbyn â'r un ongl), yna darganfyddwch y ffactor graddfa o bâr lle rydych chi'n gwybod y ddau hyd.`, R`In similar shapes, every side is multiplied by the same **scale factor**. Match the corresponding sides carefully (the side opposite the same angle), then find the scale factor from a pair where you know both lengths.`),
      EX(R`Mae dau driongl cyflun. Mae ochrau'r lleiaf yn $5$, $7$ a $9$ cm. Ochr fyrraf y mwyaf yw $15$ cm. Darganfyddwch ei ochr hiraf.`, R`Two triangles are similar. The smaller has sides $5$, $7$ and $9$ cm. The shortest side of the larger is $15$ cm. Find its longest side.`,
        [R`Ffactor graddfa $= 15 \div 5 = 3$`, R`Ochr hiraf $= 9 \times 3 = 27$ cm`],
        [R`Scale factor $= 15 \div 5 = 3$`, R`Longest side $= 9 \times 3 = 27$ cm`]),
      T(R`**Haen Uwch:** mae arwynebedd yn ddau ddimensiwn, felly mae'n cael ei luosi â $k^2$; mae cyfaint yn dri dimensiwn, felly $k^3$. Os yw un model ddwywaith yr uchder, mae angen $4$ gwaith y paent a $8$ gwaith y deunydd.`, R`**Higher tier:** area is two-dimensional, so it is multiplied by $k^2$; volume is three-dimensional, so $k^3$. If one model is twice the height, it needs $4$ times the paint and $8$ times the material.`),
      MC(R`(Haen Uwch) Mae cyfeintiau dau giwb cyflun yn $8$ cm³ a $27$ cm³. Beth yw ffactor graddfa'r hydoedd?`, R`(Higher tier) The volumes of two similar cubes are $8$ cm³ and $27$ cm³. What is the length scale factor?`, O(R`$1.5$`, R`$3.375$`, R`$2.25$`),
        R`$k^3 = \dfrac{27}{8}$, felly $k = \dfrac32 = 1.5$.`, R`$k^3 = \dfrac{27}{8}$, so $k = \dfrac32 = 1.5$.`))
  ] };

  L["g-prob1"] = { parts: [
    P("Y raddfa debygolrwydd", "The probability scale",
      T(R`Mae tebygolrwydd yn mesur pa mor debygol yw rhywbeth, o $0$ (amhosibl) i $1$ (sicr). Pan mae pob canlyniad yr un mor debygol, $P = \dfrac{\text{canlyniadau ffafriol}}{\text{cyfanswm y canlyniadau}}$. Mae naill ai'n digwydd neu ddim, felly $P(\text{ddim } A) = 1 - P(A)$.`, R`Probability measures how likely something is, from $0$ (impossible) to $1$ (certain). When every outcome is equally likely, $P = \dfrac{\text{favourable outcomes}}{\text{total outcomes}}$. It either happens or it doesn't, so $P(\text{not } A) = 1 - P(A)$.`,
        { key: [["Tebygolrwydd", "Probability", "Pa mor debygol yw digwyddiad, o $0$ i $1$", "How likely an event is, from $0$ to $1$"], ["Teg", "Fair", "Pob canlyniad yr un mor debygol", "Every outcome equally likely"], ["Amlder cymharol", "Relative frequency", "Cyfran y treialon lle digwyddodd rhywbeth", "The proportion of trials where something happened"]] }),
      EX(R`Mae $20$ o gardiau wedi'u rhifo o $1$ i $20$. Mae un yn cael ei ddewis ar hap. Darganfyddwch $P(\text{lluosrif } 3)$.`, R`There are $20$ cards numbered $1$ to $20$. One is chosen at random. Find $P(\text{multiple of } 3)$.`,
        [R`Lluosrifau $3$: $3, 6, 9, 12, 15, 18$: $6$ cherdyn`, R`$P = \dfrac{6}{20} = \dfrac{3}{10}$`],
        [R`Multiples of $3$: $3, 6, 9, 12, 15, 18$: $6$ cards`, R`$P = \dfrac{6}{20} = \dfrac{3}{10}$`]),
      MC(R`$P(\text{glaw}) = 0.35$. Beth yw $P(\text{dim glaw})$?`, R`$P(\text{rain}) = 0.35$. What is $P(\text{no rain})$?`, O(R`$0.65$`, R`$0.35$`, R`$-0.35$`),
        R`$1 - 0.35 = 0.65$.`, R`$1 - 0.35 = 0.65$.`)),
    P("Arbrofion a disgwyliadau", "Experiments and expectations",
      T(R`Pan nad yw'r canlyniadau yr un mor debygol (pin bawd, troellwr annheg), rydyn ni'n **amcangyfrif** y tebygolrwydd o arbrawf: **amlder cymharol** $= \dfrac{\text{nifer y llwyddiannau}}{\text{nifer y treialon}}$. Po fwyaf o dreialon, y gorau yw'r amcangyfrif.`, R`When the outcomes aren't equally likely (a drawing pin, a biased spinner), we **estimate** the probability from an experiment: **relative frequency** $= \dfrac{\text{number of successes}}{\text{number of trials}}$. The more trials, the better the estimate.`),
      EX(R`Mae dis yn cael ei rolio $300$ gwaith ac mae $6$ yn ymddangos $80$ o weithiau. Ydy'r dis yn deg?`, R`A dice is rolled $300$ times and $6$ appears $80$ times. Is the dice fair?`,
        [R`Disgwyliedig os yw'n deg: $\dfrac16 \times 300 = 50$`, R`Amlder cymharol: $\dfrac{80}{300} \approx 0.27$, llawer mwy na $\dfrac16 \approx 0.17$`, R`Gyda $300$ tafliad, mae hyn yn awgrymu nad yw'r dis yn deg (ei fod yn duedd)`],
        [R`Expected if fair: $\dfrac16 \times 300 = 50$`, R`Relative frequency: $\dfrac{80}{300} \approx 0.27$, much more than $\dfrac16 \approx 0.17$`, R`With $300$ rolls, this suggests the dice isn't fair (it is biased)`]),
      MC(R`Pa amcangyfrif o debygolrwydd sydd fwyaf dibynadwy?`, R`Which probability estimate is most reliable?`, O(R`$62$ allan o $500$ treial`, R`$3$ allan o $20$ treial`, R`$1$ allan o $5$ treial`).map((o, i) => [o[0], [R`$62$ out of $500$ trials`, R`$3$ out of $20$ trials`, R`$1$ out of $5$ trials`][i]]),
        R`Mwy o dreialon, amcangyfrif mwy dibynadwy.`, R`More trials, a more reliable estimate.`))
  ] };

  L["g-prob2"] = { parts: [
    P("Gofodau sampl a'r rheolau A a NEU", "Sample spaces and the AND and OR rules",
      T(R`Gyda dau ddigwyddiad, rhestrwch bob canlyniad mewn **gofod sampl** (tabl). Ar gyfer dau ddis, mae $6 \times 6 = 36$ canlyniad. Cyfrwch y rhai ffafriol a rhannwch â $36$.`, R`With two events, list every outcome in a **sample space** (a table). For two dice, there are $6 \times 6 = 36$ outcomes. Count the favourable ones and divide by $36$.`,
        { key: [["Annibynnol", "Independent", "Dydy un ddim yn effeithio ar y llall", "One doesn't affect the other"], ["Cydanghynhwysol", "Mutually exclusive", "Ddim yn gallu digwydd ar yr un pryd", "Can't happen at the same time"], ["Diagram canghennog", "Tree diagram", "Diagram sy'n dangos pob canlyniad cyfun", "A diagram showing every combined outcome"]] }),
      T(R`**Rheol A:** ar gyfer digwyddiadau **annibynnol**, $P(A \text{ a } B) = P(A) \times P(B)$. **Rheol NEU:** ar gyfer digwyddiadau **cydanghynhwysol**, $P(A \text{ neu } B) = P(A) + P(B)$. Mae "a" yn gwneud y tebygolrwydd yn llai; mae "neu" yn ei wneud yn fwy.`, R`**AND rule:** for **independent** events, $P(A \text{ and } B) = P(A) \times P(B)$. **OR rule:** for **mutually exclusive** events, $P(A \text{ or } B) = P(A) + P(B)$. "And" makes the probability smaller; "or" makes it bigger.`),
      EX(R`Mae troellwr gyda $P(\text{coch}) = 0.4$ yn cael ei droelli ddwywaith. Darganfyddwch $P(\text{coch y ddau dro})$ a $P(\text{union un coch})$.`, R`A spinner with $P(\text{red}) = 0.4$ is spun twice. Find $P(\text{red both times})$ and $P(\text{exactly one red})$.`,
        [R`$P(\text{CC}) = 0.4 \times 0.4 = 0.16$`, R`Union un: $P(\text{C, ddim C}) + P(\text{ddim C, C}) = 0.4 \times 0.6 + 0.6 \times 0.4 = 0.48$`],
        [R`$P(\text{RR}) = 0.4 \times 0.4 = 0.16$`, R`Exactly one: $P(\text{R, not R}) + P(\text{not R, R}) = 0.4 \times 0.6 + 0.6 \times 0.4 = 0.48$`]),
      MC(R`Mae darn arian yn cael ei daflu a dis yn cael ei rolio. Beth yw $P(\text{pen a } 6)$?`, R`A coin is tossed and a dice is rolled. What is $P(\text{head and } 6)$?`, O(R`$\dfrac{1}{12}$`, R`$\dfrac{2}{3}$`, R`$\dfrac18$`),
        R`$\dfrac12 \times \dfrac16 = \dfrac{1}{12}$: mae "a" yn golygu lluosi.`, R`$\dfrac12 \times \dfrac16 = \dfrac{1}{12}$: "and" means multiply.`)),
    P("Diagramau canghennog", "Tree diagrams",
      T(R`Mae **diagram canghennog** yn dangos pob llwybr. Rhowch y tebygolrwyddau ar y canghennau (mae'r canghennau o bob pwynt yn adio i $1$). **Lluoswch ar hyd** y llwybr ar gyfer un canlyniad; **adiwch** y llwybrau sy'n rhoi'r hyn rydych chi eisiau.`, R`A **tree diagram** shows every path. Put the probabilities on the branches (the branches from each point add to $1$). **Multiply along** a path for one outcome; **add** the paths that give what you want.`),
      EX(R`Mae $5$ siocled tywyll a $3$ siocled llaeth mewn bocs. Mae Ffion yn bwyta dau ar hap. Beth yw'r tebygolrwydd eu bod nhw'r un math?`, R`A box has $5$ dark and $3$ milk chocolates. Ffion eats two at random. What is the probability they are the same type?`,
        [R`Heb amnewid: mae'r ail gangen allan o $7$`, R`$P(\text{TT}) = \dfrac58 \times \dfrac47 = \dfrac{20}{56}$; $P(\text{LL}) = \dfrac38 \times \dfrac27 = \dfrac{6}{56}$`, R`$\dfrac{20}{56} + \dfrac{6}{56} = \dfrac{26}{56} = \dfrac{13}{28}$`],
        [R`Without replacement: the second branch is out of $7$`, R`$P(\text{DD}) = \dfrac58 \times \dfrac47 = \dfrac{20}{56}$; $P(\text{MM}) = \dfrac38 \times \dfrac27 = \dfrac{6}{56}$`, R`$\dfrac{20}{56} + \dfrac{6}{56} = \dfrac{26}{56} = \dfrac{13}{28}$`]),
      MC(R`Mae $P(\text{llwyddo yn y prawf}) = 0.8$ bob tro, yn annibynnol. Beth yw $P(\text{llwyddo o leiaf unwaith mewn dau gynnig})$?`, R`$P(\text{passing the test}) = 0.8$ each time, independently. What is $P(\text{passing at least once in two attempts})$?`, O(R`$0.96$`, R`$0.64$`, R`$1.6$`),
        R`$1 - P(\text{methu'r ddau}) = 1 - 0.2 \times 0.2 = 0.96$.`, R`$1 - P(\text{failing both}) = 1 - 0.2 \times 0.2 = 0.96$.`))
  ] };
})();
