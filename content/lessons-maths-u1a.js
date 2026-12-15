// Maths AS Unit 1 lessons (part 1), lesson format v2: parts → steps. Written to start from GCSE.
// Step fields: r (text), key ([[cy term, en term, cy meaning, en meaning]]), g (diagram), ex + s ([[cy steps], [en steps]]), mc + o + k + w.
// Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl || "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl || "y", 3, "start"]].concat(o.txt || []) });

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= PROOF =======================
    proof: { parts: [
      P("Pam mae angen prawf?", "Why do we need proof?",
        T(R`Ar TGAU, rydych chi'n aml yn gwirio rhywbeth gydag ychydig o rifau. Er enghraifft: $3 + 5 = 8$, $7 + 9 = 16$, $11 + 1 = 12$. Mae'n edrych fel bod **odrif + odrif = eilrif**.

Ond dim ond **tair** enghraifft yw hynny. Mae nifer anfeidraidd o odrifau. Sut ydyn ni'n gwybod nad oes un pâr rhywle sy'n torri'r rheol? Mae **prawf** yn dangos bod gosodiad yn wir **bob tro**, nid dim ond yn yr enghreifftiau rydyn ni wedi'u gwirio.`, R`At GCSE, you often check something with a few numbers. For example: $3 + 5 = 8$, $7 + 9 = 16$, $11 + 1 = 12$. It looks like **odd + odd = even**.

But that is only **three** examples. There are infinitely many odd numbers. How do we know there isn't one pair somewhere that breaks the rule? A **proof** shows a statement is true **every time**, not just in the examples we checked.`),
        T(R`Mae enghraifft enwog sy'n dangos pam. Mae $n^2 + n + 41$ yn rhoi rhif cysefin ar gyfer $n = 0, 1, 2, \ldots, 39$: **40 enghraifft yn olynol**! Ond pan $n = 40$:
$$40^2 + 40 + 41 = 1681 = 41 \times 41$$
sydd **ddim** yn gysefin. Felly gall llawer o enghreifftiau fod yn gamarweiniol.`, R`A famous example shows why. $n^2 + n + 41$ gives a prime number for $n = 0, 1, 2, \ldots, 39$: **40 examples in a row**! But when $n = 40$:
$$40^2 + 40 + 41 = 1681 = 41 \times 41$$
which is **not** prime. So lots of examples can be misleading.`,
          { key: [["Prawf", "Proof", "Dadl resymegol sy'n dangos bod gosodiad yn wir ym mhob achos", "A logical argument showing a statement is true in every case"], ["Gosodiad", "Statement", "Brawddeg fathemategol sydd naill ai'n wir neu'n anwir", "A mathematical sentence that is either true or false"], ["Gwrthenghraifft", "Counter-example", "Un achos sy'n dangos bod gosodiad yn anwir", "One case that shows a statement is false"]] }),
        MC(R`Mae Gwen yn gwirio $50$ enghraifft o osodiad ac mae pob un yn gweithio. Beth mae hyn yn ei brofi?`, R`Gwen checks $50$ examples of a statement and every one works. What does this prove?`,
          [["Dim byd: gallai enghraifft arall fethu", "Nothing: another example could fail"], ["Mae'r gosodiad yn wir", "The statement is true"], ["Mae'r gosodiad yn wir ar gyfer rhifau mawr", "The statement is true for large numbers"]],
          [R`Mae enghreifftiau'n rhoi hyder, ond nid prawf. Gweler $n^2 + n + 41$.`, R`Examples give confidence, but not proof. See $n^2 + n + 41$.`])),
      P("Ysgrifennu rhifau gydag algebra", "Writing numbers with algebra",
        T(R`I brofi rhywbeth am **bob** rhif, rydyn ni'n defnyddio llythrennau. Dyma'r offer allweddol, gyda $n$ yn **unrhyw gyfanrif**:

- **Eilrif:** $2n$ (mae'n $2 \times$ rhywbeth)
- **Odrif:** $2n + 1$ (un yn fwy nag eilrif)
- **Cyfanrifau olynol:** $n$, $n + 1$, $n + 2$
- **Lluosrif o $k$:** $kn$
- **Rhif sgwâr:** $n^2$

Pam $2n + 1$ ar gyfer odrif? Mae pob odrif un yn fwy nag eilrif: $7 = 2(3) + 1$, $13 = 2(6) + 1$.`, R`To prove something about **every** number, we use letters. Here are the key tools, with $n$ being **any integer**:

- **Even number:** $2n$ (it is $2 \times$ something)
- **Odd number:** $2n + 1$ (one more than an even number)
- **Consecutive integers:** $n$, $n + 1$, $n + 2$
- **Multiple of $k$:** $kn$
- **Square number:** $n^2$

Why $2n + 1$ for odd? Every odd number is one more than an even number: $7 = 2(3) + 1$, $13 = 2(6) + 1$.`),
        T(R`**Pwysig:** os oes **dau** rif gwahanol, defnyddiwch **ddwy** lythyren wahanol. Os ydych chi'n ysgrifennu dau odrif fel $2n + 1$ a $2n + 1$, rydych chi wedi dweud eu bod yr un rhif! Ysgrifennwch $2m + 1$ a $2n + 1$ yn lle hynny.`, R`**Important:** if there are **two** different numbers, use **two** different letters. If you write two odd numbers as $2n + 1$ and $2n + 1$, you have said they are the same number! Write $2m + 1$ and $2n + 1$ instead.`),
        MC(R`Pa fynegiad sy'n cynrychioli **unrhyw** dri chyfanrif olynol?`, R`Which expression represents **any** three consecutive integers?`,
          [[R`$n$, $n + 1$, $n + 2$`, R`$n$, $n + 1$, $n + 2$`], [R`$n$, $2n$, $3n$`, R`$n$, $2n$, $3n$`], [R`$1$, $2$, $3$`, R`$1$, $2$, $3$`]],
          [R`Mae pob un un yn fwy na'r un blaenorol. Mae $1, 2, 3$ yn un enghraifft yn unig.`, R`Each is one more than the one before. $1, 2, 3$ is just one example.`])),
      P("Prawf uniongyrchol (diddwytho)", "Direct proof (deduction)",
        T(R`Mewn **prawf uniongyrchol**, rydych chi'n dechrau o ffeithiau rydych chi'n gwybod eu bod yn wir ac yn defnyddio algebra, cam wrth gam, nes cyrraedd y casgliad. Y patrwm:

1. Ysgrifennwch y rhifau'n algebraidd.
2. Gwnewch yr algebra (ehangu, symleiddio, ffactorio).
3. Dangoswch fod y canlyniad yn y ffurf gywir (e.e. $2 \times$ cyfanrif).
4. Ysgrifennwch **frawddeg gloi**.`, R`In a **direct proof**, you start from facts you know are true and use algebra, step by step, until you reach the conclusion. The pattern:

1. Write the numbers algebraically.
2. Do the algebra (expand, simplify, factorise).
3. Show the result is in the right form (e.g. $2 \times$ an integer).
4. Write a **concluding sentence**.`),
        EX(R`Profwch fod swm unrhyw dri chyfanrif olynol yn lluosrif o $3$.`, R`Prove that the sum of any three consecutive integers is a multiple of $3$.`,
          [R`Gadewch i'r cyfanrifau fod yn $n$, $n + 1$, $n + 2$.`, R`Swm $= n + (n + 1) + (n + 2) = 3n + 3$`, R`$= 3(n + 1)$`, R`Mae $n + 1$ yn gyfanrif, felly mae'r swm yn $3 \times$ cyfanrif: lluosrif o $3$. ∎`],
          [R`Let the integers be $n$, $n + 1$, $n + 2$.`, R`Sum $= n + (n + 1) + (n + 2) = 3n + 3$`, R`$= 3(n + 1)$`, R`$n + 1$ is an integer, so the sum is $3 \times$ an integer: a multiple of $3$. ∎`]),
        EX(R`Profwch fod sgwâr unrhyw odrif yn odrif.`, R`Prove that the square of any odd number is odd.`,
          [R`Gadewch i'r odrif fod yn $2n + 1$.`, R`$(2n + 1)^2 = 4n^2 + 4n + 1$`, R`$= 2(2n^2 + 2n) + 1$`, R`Mae $2n^2 + 2n$ yn gyfanrif, felly mae hyn yn $2 \times$ cyfanrif $+ 1$: odrif. ∎`],
          [R`Let the odd number be $2n + 1$.`, R`$(2n + 1)^2 = 4n^2 + 4n + 1$`, R`$= 2(2n^2 + 2n) + 1$`, R`$2n^2 + 2n$ is an integer, so this is $2 \times$ an integer $+ 1$: odd. ∎`]),
        MC(R`Mewn prawf, rydych chi'n cyrraedd $6k + 4$. Sut ydych chi'n dangos ei fod yn eilrif?`, R`In a proof, you reach $6k + 4$. How do you show it is even?`,
          [[R`Ysgrifennu $2(3k + 2)$: $2 \times$ cyfanrif`, R`Write $2(3k + 2)$: $2 \times$ an integer`], [R`Rhoi $k = 1$ i gael $10$`, R`Put $k = 1$ to get $10$`], [R`Dweud bod $6$ a $4$ yn eilrifau`, R`Say $6$ and $4$ are even`]],
          [R`Ffactorio'r $2$ allan sy'n dangos ei fod yn eilrif ar gyfer **pob** $k$.`, R`Factorising out the $2$ shows it is even for **every** $k$.`])),
      P("Dihysbyddu a gwrthenghreifftiau", "Exhaustion and counter-examples",
        T(R`**Prawf drwy ddihysbyddu:** rhannwch y broblem yn nifer fach o achosion sy'n cynnwys pob posibilrwydd, a phrofwch bob un. Er enghraifft, mae pob cyfanrif naill ai'n eilrif **neu**'n odrif, felly os ydych chi'n profi'r ddau achos, rydych chi wedi profi'r cyfan.`, R`**Proof by exhaustion:** split the problem into a small number of cases that cover every possibility, and prove each one. For example, every integer is either even **or** odd, so if you prove both cases, you have proved it all.`),
        EX(R`Profwch fod $n^2 + n$ yn eilrif ar gyfer pob cyfanrif $n$.`, R`Prove that $n^2 + n$ is even for every integer $n$.`,
          [R`**Achos 1:** $n$ eilrif, $n = 2k$: $n^2 + n = 4k^2 + 2k = 2(2k^2 + k)$, eilrif.`, R`**Achos 2:** $n$ odrif, $n = 2k + 1$: $n^2 + n = 4k^2 + 4k + 1 + 2k + 1 = 2(2k^2 + 3k + 1)$, eilrif.`, R`Mae pob cyfanrif yn un o'r ddau achos, felly mae $n^2 + n$ bob amser yn eilrif. ∎`, R`(Ffordd arall: $n^2 + n = n(n + 1)$, lluoswm dau gyfanrif olynol, ac mae un ohonynt yn eilrif.)`],
          [R`**Case 1:** $n$ even, $n = 2k$: $n^2 + n = 4k^2 + 2k = 2(2k^2 + k)$, even.`, R`**Case 2:** $n$ odd, $n = 2k + 1$: $n^2 + n = 4k^2 + 4k + 1 + 2k + 1 = 2(2k^2 + 3k + 1)$, even.`, R`Every integer is in one of the two cases, so $n^2 + n$ is always even. ∎`, R`(Another way: $n^2 + n = n(n + 1)$, the product of two consecutive integers, one of which is even.)`]),
        T(R`**Gwrthbrofi:** i ddangos bod gosodiad yn **anwir**, dim ond **un** wrthenghraifft sydd ei hangen. Dangoswch y gwaith (y gwerth a'r cyfrifiad) a dywedwch yn glir pam mae'n methu.`, R`**Disproof:** to show a statement is **false**, you only need **one** counter-example. Show the working (the value and the calculation) and say clearly why it fails.`),
        MC(R`Gosodiad: "Mae $2^n + 1$ yn gysefin ar gyfer pob cyfanrif positif $n$." Pa werth o $n$ yw gwrthenghraifft?`, R`Statement: "$2^n + 1$ is prime for every positive integer $n$." Which value of $n$ is a counter-example?`,
          [[R`$n = 3$`, R`$n = 3$`], [R`$n = 1$`, R`$n = 1$`], [R`$n = 2$`, R`$n = 2$`]],
          [R`$2^3 + 1 = 9 = 3 \times 3$. (Mae $n = 1$ yn rhoi $3$ ac $n = 2$ yn rhoi $5$, y ddau'n gysefin.)`, R`$2^3 + 1 = 9 = 3 \times 3$. ($n = 1$ gives $3$ and $n = 2$ gives $5$, both prime.)`])),
      P("Prawf drwy wrthddywediad", "Proof by contradiction",
        T(R`Weithiau mae'n haws profi rhywbeth drwy **dybio'r gwrthwyneb** a dangos bod hynny'n arwain at rywbeth amhosibl (**gwrthddywediad**). Os yw'r dybiaeth yn arwain at nonsens, rhaid ei bod yn anwir, felly mae'r gosodiad gwreiddiol yn wir.

Mae angen gwybod dau brawf clasurol: **mae $\sqrt{2}$ yn anghymarebol** a **mae nifer anfeidraidd o rifau cysefin**.`, R`Sometimes it is easier to prove something by **assuming the opposite** and showing that leads to something impossible (a **contradiction**). If the assumption leads to nonsense, it must be false, so the original statement is true.

You need to know two classic proofs: **$\sqrt{2}$ is irrational** and **there are infinitely many primes**.`,
          { key: [["Cymarebol", "Rational", R`Gellir ei ysgrifennu fel $\dfrac{a}{b}$ gydag $a$, $b$ yn gyfanrifau ($b \ne 0$)`, R`Can be written as $\dfrac{a}{b}$ with $a$, $b$ integers ($b \ne 0$)`], ["Anghymarebol", "Irrational", "Ni ellir ei ysgrifennu fel ffracsiwn o gyfanrifau", "Cannot be written as a fraction of integers"], ["Gwrthddywediad", "Contradiction", "Dau beth na allant fod yn wir ar yr un pryd", "Two things that can't both be true"]] }),
        EX(R`Profwch fod $\sqrt{2}$ yn anghymarebol.`, R`Prove that $\sqrt{2}$ is irrational.`,
          [R`Tybiwch fod $\sqrt{2} = \dfrac{a}{b}$, gydag $a$, $b$ yn gyfanrifau **heb ffactor cyffredin** (ffracsiwn yn ei ffurf symlaf).`, R`Sgwario: $2 = \dfrac{a^2}{b^2}$, felly $a^2 = 2b^2$.`, R`Mae $a^2$ yn eilrif, felly mae $a$ yn eilrif (sgwâr odrif yn odrif). Ysgrifennwch $a = 2c$.`, R`$4c^2 = 2b^2 \Rightarrow b^2 = 2c^2$, felly mae $b$ yn eilrif hefyd.`, R`Mae gan $a$ a $b$ ffactor cyffredin $2$: **gwrthddywediad**. Felly mae $\sqrt{2}$ yn anghymarebol. ∎`],
          [R`Assume $\sqrt{2} = \dfrac{a}{b}$, with $a$, $b$ integers **with no common factor** (a fraction in its simplest form).`, R`Square: $2 = \dfrac{a^2}{b^2}$, so $a^2 = 2b^2$.`, R`$a^2$ is even, so $a$ is even (the square of an odd number is odd). Write $a = 2c$.`, R`$4c^2 = 2b^2 \Rightarrow b^2 = 2c^2$, so $b$ is even too.`, R`$a$ and $b$ have a common factor $2$: a **contradiction**. So $\sqrt{2}$ is irrational. ∎`]),
        EX(R`Profwch fod nifer anfeidraidd o rifau cysefin.`, R`Prove that there are infinitely many prime numbers.`,
          [R`Tybiwch mai dim ond nifer meidraidd sydd: $p_1, p_2, \ldots, p_n$.`, R`Ystyriwch $N = p_1 p_2 \cdots p_n + 1$.`, R`Wrth rannu $N$ ag unrhyw $p_i$, y gweddill yw $1$, felly nid oes unrhyw $p_i$ yn ffactor o $N$.`, R`Felly naill ai mae $N$ yn gysefin, neu mae ganddo ffactor cysefin sydd ddim ar y rhestr. Y naill ffordd neu'r llall, mae rhif cysefin newydd: **gwrthddywediad**. ∎`],
          [R`Assume there are only finitely many: $p_1, p_2, \ldots, p_n$.`, R`Consider $N = p_1 p_2 \cdots p_n + 1$.`, R`Dividing $N$ by any $p_i$ leaves remainder $1$, so no $p_i$ is a factor of $N$.`, R`So either $N$ is prime, or it has a prime factor not on the list. Either way there is a new prime: a **contradiction**. ∎`]),
        MC(R`Beth yw'r cam cyntaf mewn prawf drwy wrthddywediad bod "nid oes cyfanrif mwyaf"?`, R`What is the first step in a proof by contradiction that "there is no largest integer"?`,
          [["Tybio bod cyfanrif mwyaf, $N$", "Assume there is a largest integer, $N$"], ["Rhestru'r cyfanrifau", "List the integers"], ["Tybio nad oes cyfanrif mwyaf", "Assume there is no largest integer"]],
          [R`Tybio'r gwrthwyneb. Yna mae $N + 1 > N$: gwrthddywediad.`, R`Assume the opposite. Then $N + 1 > N$: a contradiction.`]))
    ] },

    // ======================= INDICES AND SURDS =======================
    surds: { parts: [
      P("Rheolau indecsau", "Laws of indices",
        T(R`Mae **index** (pŵer) yn dweud sawl gwaith i luosi rhif ag ef ei hun: $2^4 = 2 \times 2 \times 2 \times 2 = 16$. O hyn, mae tair rheol yn dilyn yn naturiol:

$$a^m \times a^n = a^{m + n} \qquad \dfrac{a^m}{a^n} = a^{m - n} \qquad (a^m)^n = a^{mn}$$

Er enghraifft, $x^3 \times x^4 = (x \cdot x \cdot x)(x \cdot x \cdot x \cdot x) = x^7$. Rydych chi'n **adio** y pwerau wrth **luosi**.`, R`An **index** (power) tells you how many times to multiply a number by itself: $2^4 = 2 \times 2 \times 2 \times 2 = 16$. From this, three laws follow naturally:

$$a^m \times a^n = a^{m + n} \qquad \dfrac{a^m}{a^n} = a^{m - n} \qquad (a^m)^n = a^{mn}$$

For example, $x^3 \times x^4 = (x \cdot x \cdot x)(x \cdot x \cdot x \cdot x) = x^7$. You **add** the powers when you **multiply**.`),
        T(R`Mae'r rheolau'n esbonio beth mae pwerau sero, negatif a ffracsiynol yn ei olygu:

- **Sero:** $a^0 = 1$, gan fod $\dfrac{a^3}{a^3} = a^0$ ond hefyd $= 1$.
- **Negatif:** $a^{-n} = \dfrac{1}{a^n}$, e.e. $2^{-3} = \dfrac{1}{8}$.
- **Ffracsiwn:** $a^{\frac{1}{n}} = \sqrt[n]{a}$, gan fod $(a^{\frac{1}{2}})^2 = a^1$. Ac $a^{\frac{m}{n}} = (\sqrt[n]{a})^m$.

Tip: gyda $a^{\frac{m}{n}}$, gwnewch yr **isradd yn gyntaf** i gadw'r rhifau'n fach: $27^{\frac{2}{3}} = (\sqrt[3]{27})^2 = 3^2 = 9$.`, R`The laws explain what zero, negative and fractional powers mean:

- **Zero:** $a^0 = 1$, because $\dfrac{a^3}{a^3} = a^0$ but also $= 1$.
- **Negative:** $a^{-n} = \dfrac{1}{a^n}$, e.g. $2^{-3} = \dfrac{1}{8}$.
- **Fraction:** $a^{\frac{1}{n}} = \sqrt[n]{a}$, because $(a^{\frac{1}{2}})^2 = a^1$. And $a^{\frac{m}{n}} = (\sqrt[n]{a})^m$.

Tip: with $a^{\frac{m}{n}}$, do the **root first** to keep the numbers small: $27^{\frac{2}{3}} = (\sqrt[3]{27})^2 = 3^2 = 9$.`),
        EX(R`Darganfyddwch werth $16^{-\frac{3}{4}}$.`, R`Find the value of $16^{-\frac{3}{4}}$.`,
          [R`Mae'r minws yn golygu cilydd: $\dfrac{1}{16^{\frac{3}{4}}}$`, R`$\sqrt[4]{16} = 2$, felly $16^{\frac{3}{4}} = 2^3 = 8$`, R`Ateb: $\dfrac{1}{8}$`],
          [R`The minus means reciprocal: $\dfrac{1}{16^{\frac{3}{4}}}$`, R`$\sqrt[4]{16} = 2$, so $16^{\frac{3}{4}} = 2^3 = 8$`, R`Answer: $\dfrac{1}{8}$`]),
        EX(R`Datryswch $9^x = 27$.`, R`Solve $9^x = 27$.`,
          [R`Ysgrifennwch y ddwy ochr fel pwerau o $3$: $(3^2)^x = 3^3$`, R`$3^{2x} = 3^3 \Rightarrow 2x = 3$`, R`$x = \dfrac{3}{2}$`],
          [R`Write both sides as powers of $3$: $(3^2)^x = 3^3$`, R`$3^{2x} = 3^3 \Rightarrow 2x = 3$`, R`$x = \dfrac{3}{2}$`]),
        MC(R`Beth yw $\left(\dfrac{1}{4}\right)^{-\frac{1}{2}}$?`, R`What is $\left(\dfrac{1}{4}\right)^{-\frac{1}{2}}$?`,
          [[R`$2$`, R`$2$`], [R`$\dfrac{1}{2}$`, R`$\dfrac{1}{2}$`], [R`$-2$`, R`$-2$`]],
          [R`Mae'r minws yn troi'r ffracsiwn drosodd: $4^{\frac{1}{2}} = 2$.`, R`The minus flips the fraction: $4^{\frac{1}{2}} = 2$.`])),
      P("Symleiddio swrdiau", "Simplifying surds",
        T(R`Mae **swrd** yn isradd sydd ddim yn rhif cyfan, fel $\sqrt{2}$ neu $\sqrt{5}$. Mae'n **union**: mae $\sqrt{2}$ yn fwy cywir nag $1.414$. Y rheolau allweddol:

$$\sqrt{ab} = \sqrt{a}\sqrt{b} \qquad \sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}} \qquad \sqrt{a} \times \sqrt{a} = a$$

**Gofal:** nid yw $\sqrt{a + b}$ yn hafal i $\sqrt{a} + \sqrt{b}$. (Rhowch gynnig: $\sqrt{9 + 16} = 5$, ond $\sqrt{9} + \sqrt{16} = 7$.)`, R`A **surd** is a root that isn't a whole number, like $\sqrt{2}$ or $\sqrt{5}$. It is **exact**: $\sqrt{2}$ is more accurate than $1.414$. The key rules:

$$\sqrt{ab} = \sqrt{a}\sqrt{b} \qquad \sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}} \qquad \sqrt{a} \times \sqrt{a} = a$$

**Careful:** $\sqrt{a + b}$ is not equal to $\sqrt{a} + \sqrt{b}$. (Try it: $\sqrt{9 + 16} = 5$, but $\sqrt{9} + \sqrt{16} = 7$.)`),
        T(R`I **symleiddio** swrd, chwiliwch am y **ffactor sgwâr mwyaf**: $\sqrt{72} = \sqrt{36 \times 2} = 6\sqrt{2}$. Dim ond swrdiau gyda'r un rhif o dan yr isradd y gallwch chi eu hadio, fel termau tebyg mewn algebra: $3\sqrt{2} + 5\sqrt{2} = 8\sqrt{2}$, yn union fel $3x + 5x = 8x$.`, R`To **simplify** a surd, look for the **largest square factor**: $\sqrt{72} = \sqrt{36 \times 2} = 6\sqrt{2}$. You can only add surds with the same number under the root, like like terms in algebra: $3\sqrt{2} + 5\sqrt{2} = 8\sqrt{2}$, just as $3x + 5x = 8x$.`),
        EX(R`Symleiddiwch $\sqrt{48} + \sqrt{27} - \sqrt{12}$.`, R`Simplify $\sqrt{48} + \sqrt{27} - \sqrt{12}$.`,
          [R`$\sqrt{48} = \sqrt{16 \times 3} = 4\sqrt{3}$`, R`$\sqrt{27} = \sqrt{9 \times 3} = 3\sqrt{3}$`, R`$\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$`, R`Cyfanswm: $4\sqrt{3} + 3\sqrt{3} - 2\sqrt{3} = 5\sqrt{3}$`],
          [R`$\sqrt{48} = \sqrt{16 \times 3} = 4\sqrt{3}$`, R`$\sqrt{27} = \sqrt{9 \times 3} = 3\sqrt{3}$`, R`$\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$`, R`Total: $4\sqrt{3} + 3\sqrt{3} - 2\sqrt{3} = 5\sqrt{3}$`]),
        EX(R`Ehangwch a symleiddiwch $(3 + \sqrt{2})(1 - \sqrt{2})$.`, R`Expand and simplify $(3 + \sqrt{2})(1 - \sqrt{2})$.`,
          [R`Lluoswch bob term (fel ehangu dau fraced): $3 - 3\sqrt{2} + \sqrt{2} - \sqrt{2}\sqrt{2}$`, R`$\sqrt{2}\sqrt{2} = 2$: $3 - 3\sqrt{2} + \sqrt{2} - 2$`, R`$= 1 - 2\sqrt{2}$`],
          [R`Multiply every term (like expanding two brackets): $3 - 3\sqrt{2} + \sqrt{2} - \sqrt{2}\sqrt{2}$`, R`$\sqrt{2}\sqrt{2} = 2$: $3 - 3\sqrt{2} + \sqrt{2} - 2$`, R`$= 1 - 2\sqrt{2}$`]),
        MC(R`Beth yw $\sqrt{50}$ yn ei ffurf symlaf?`, R`What is $\sqrt{50}$ in its simplest form?`,
          [[R`$5\sqrt{2}$`, R`$5\sqrt{2}$`], [R`$2\sqrt{5}$`, R`$2\sqrt{5}$`], [R`$25\sqrt{2}$`, R`$25\sqrt{2}$`]],
          [R`$50 = 25 \times 2$ a $\sqrt{25} = 5$.`, R`$50 = 25 \times 2$ and $\sqrt{25} = 5$.`])),
      P("Rhesymoli'r enwadur", "Rationalising the denominator",
        T(R`Mae'n arfer da peidio â gadael swrd yn **yr enwadur** (gwaelod ffracsiwn). I gael gwared arno, lluoswch y top a'r gwaelod â rhywbeth sy'n gwneud y gwaelod yn rhif cyfan. Nid yw hyn yn newid gwerth y ffracsiwn, gan eich bod chi'n lluosi ag $1$.

**Math 1:** $\dfrac{a}{\sqrt{b}}$: lluoswch â $\dfrac{\sqrt{b}}{\sqrt{b}}$.

**Math 2:** $\dfrac{a}{p + \sqrt{q}}$: lluoswch â $\dfrac{p - \sqrt{q}}{p - \sqrt{q}}$ (y **cyfiau**: newid yr arwydd yn y canol). Mae hyn yn defnyddio $(p + \sqrt{q})(p - \sqrt{q}) = p^2 - q$, y **gwahaniaeth dau sgwâr**, sydd heb swrd.`, R`It is good practice not to leave a surd in **the denominator** (bottom of a fraction). To remove it, multiply top and bottom by something that makes the bottom a whole number. This doesn't change the fraction's value, because you are multiplying by $1$.

**Type 1:** $\dfrac{a}{\sqrt{b}}$: multiply by $\dfrac{\sqrt{b}}{\sqrt{b}}$.

**Type 2:** $\dfrac{a}{p + \sqrt{q}}$: multiply by $\dfrac{p - \sqrt{q}}{p - \sqrt{q}}$ (the **conjugate**: change the sign in the middle). This uses $(p + \sqrt{q})(p - \sqrt{q}) = p^2 - q$, the **difference of two squares**, which has no surd.`,
          { key: [["Swrd", "Surd", "Isradd anghymarebol, e.e. $\\sqrt{3}$", "An irrational root, e.g. $\\sqrt{3}$"], ["Rhesymoli", "Rationalise", "Gwneud yr enwadur yn rhif cymarebol", "Make the denominator a rational number"], ["Cyfiau", "Conjugate", "$p - \\sqrt{q}$ ar gyfer $p + \\sqrt{q}$", "$p - \\sqrt{q}$ for $p + \\sqrt{q}$"]] }),
        EX(R`Rhesymolwch $\dfrac{6}{\sqrt{3}}$.`, R`Rationalise $\dfrac{6}{\sqrt{3}}$.`,
          [R`$\dfrac{6}{\sqrt{3}} \times \dfrac{\sqrt{3}}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3}$`, R`$= 2\sqrt{3}$`],
          [R`$\dfrac{6}{\sqrt{3}} \times \dfrac{\sqrt{3}}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3}$`, R`$= 2\sqrt{3}$`]),
        EX(R`Ysgrifennwch $\dfrac{4}{3 - \sqrt{5}}$ yn y ffurf $a + b\sqrt{5}$.`, R`Write $\dfrac{4}{3 - \sqrt{5}}$ in the form $a + b\sqrt{5}$.`,
          [R`Lluoswch â'r cyfiau $\dfrac{3 + \sqrt{5}}{3 + \sqrt{5}}$`, R`Gwaelod: $(3 - \sqrt{5})(3 + \sqrt{5}) = 9 - 5 = 4$`, R`Top: $4(3 + \sqrt{5}) = 12 + 4\sqrt{5}$`, R`$\dfrac{12 + 4\sqrt{5}}{4} = 3 + \sqrt{5}$`],
          [R`Multiply by the conjugate $\dfrac{3 + \sqrt{5}}{3 + \sqrt{5}}$`, R`Bottom: $(3 - \sqrt{5})(3 + \sqrt{5}) = 9 - 5 = 4$`, R`Top: $4(3 + \sqrt{5}) = 12 + 4\sqrt{5}$`, R`$\dfrac{12 + 4\sqrt{5}}{4} = 3 + \sqrt{5}$`]),
        MC(R`Â beth ddylech chi luosi top a gwaelod $\dfrac{1}{2 + \sqrt{7}}$?`, R`What should you multiply the top and bottom of $\dfrac{1}{2 + \sqrt{7}}$ by?`,
          [[R`$2 - \sqrt{7}$`, R`$2 - \sqrt{7}$`], [R`$\sqrt{7}$`, R`$\sqrt{7}$`], [R`$2 + \sqrt{7}$`, R`$2 + \sqrt{7}$`]],
          [R`Y cyfiau: newid yr arwydd. Mae'r gwaelod yn mynd yn $4 - 7 = -3$.`, R`The conjugate: change the sign. The bottom becomes $4 - 7 = -3$.`]))
    ] },

    // ======================= QUADRATICS =======================
    quadratics: { parts: [
      P("Cwadratigau a'u graffiau", "Quadratics and their graphs",
        T(R`**Cwadratig** yw mynegiad o'r ffurf $ax^2 + bx + c$ ($a \ne 0$). Ei graff yw **parabola**: siâp U os yw $a > 0$, a siâp ∩ os yw $a < 0$.

Mae'r **gwreiddiau** (datrysiadau $ax^2 + bx + c = 0$) yn lle mae'r graff yn croesi'r echelin $x$. Mae'r **rhyngdoriad $y$** yn $c$ (rhowch $x = 0$). Mae'r **trobwynt** (fertig) yn hanner ffordd rhwng y gwreiddiau.`, R`A **quadratic** is an expression of the form $ax^2 + bx + c$ ($a \ne 0$). Its graph is a **parabola**: U-shaped if $a > 0$, and ∩-shaped if $a < 0$.

The **roots** (solutions of $ax^2 + bx + c = 0$) are where the graph crosses the $x$-axis. The **$y$-intercept** is $c$ (put $x = 0$). The **turning point** (vertex) is halfway between the roots.`,
          { g: AX({ x: [-3, 5], y: [-5, 6], xt: 1, yt: 1, fns: [{ f: (x) => x * x - 2 * x - 3 }], pts: [[-1, 0, "−1", 1], [3, 0, "3", 1], [1, -4, "(1, −4)", 0], [0, -3, "−3", 9]], cap: [R`$y = x^2 - 2x - 3 = (x + 1)(x - 3)$: gwreiddiau $-1$ a $3$, trobwynt $(1, -4)$, rhyngdoriad $y$ $-3$.`, R`$y = x^2 - 2x - 3 = (x + 1)(x - 3)$: roots $-1$ and $3$, turning point $(1, -4)$, $y$-intercept $-3$.`] }) }),
        T(R`Tair ffordd o ddatrys $ax^2 + bx + c = 0$:

1. **Ffactorio** (cyflymaf pan mae'n gweithio).
2. **Cwblhau'r sgwâr** (yn rhoi'r trobwynt hefyd).
3. **Y fformiwla gwadratig:**
$$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$
(bob amser yn gweithio).`, R`Three ways to solve $ax^2 + bx + c = 0$:

1. **Factorising** (fastest when it works).
2. **Completing the square** (also gives the turning point).
3. **The quadratic formula:**
$$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$
(always works).`),
        EX(R`Datryswch $2x^2 + 5x - 3 = 0$ drwy ffactorio.`, R`Solve $2x^2 + 5x - 3 = 0$ by factorising.`,
          [R`$ac = 2 \times (-3) = -6$. Dau rif sy'n lluosi i $-6$ ac yn adio i $5$: $6$ a $-1$.`, R`Hollti'r term canol: $2x^2 + 6x - x - 3$`, R`$= 2x(x + 3) - 1(x + 3) = (2x - 1)(x + 3)$`, R`$x = \dfrac{1}{2}$ neu $x = -3$`],
          [R`$ac = 2 \times (-3) = -6$. Two numbers that multiply to $-6$ and add to $5$: $6$ and $-1$.`, R`Split the middle term: $2x^2 + 6x - x - 3$`, R`$= 2x(x + 3) - 1(x + 3) = (2x - 1)(x + 3)$`, R`$x = \dfrac{1}{2}$ or $x = -3$`]),
        MC(R`Mae gan $y = -x^2 + 4$ ...`, R`$y = -x^2 + 4$ has ...`,
          [["siâp ∩ gyda'r pwynt uchaf $(0, 4)$", "a ∩ shape with highest point $(0, 4)$"], ["siâp U gyda'r pwynt isaf $(0, 4)$", "a U shape with lowest point $(0, 4)$"], ["siâp U gyda'r pwynt isaf $(0, -4)$", "a U shape with lowest point $(0, -4)$"]],
          [R`$a = -1 < 0$: siâp ∩. Y gwerth mwyaf yw $4$ pan $x = 0$.`, R`$a = -1 < 0$: ∩ shape. The greatest value is $4$ when $x = 0$.`])),
      P("Cwblhau'r sgwâr", "Completing the square",
        T(R`Y syniad: ysgrifennu $x^2 + bx + c$ fel $(x + p)^2 + q$. Gan fod $(x + p)^2 = x^2 + 2px + p^2$, rhaid i $2p = b$, felly **$p$ yw hanner $b$**. Ond mae hynny'n creu $p^2$ ychwanegol, felly rhaid ei dynnu i ffwrdd:

$$x^2 + bx + c = \left(x + \dfrac{b}{2}\right)^2 - \left(\dfrac{b}{2}\right)^2 + c$$

Pam mae hyn yn ddefnyddiol? Mae $(x + p)^2 \ge 0$ bob amser, felly'r gwerth **lleiaf** yw $q$, pan $x = -p$. Y **trobwynt** yw $(-p, q)$.`, R`The idea: write $x^2 + bx + c$ as $(x + p)^2 + q$. Since $(x + p)^2 = x^2 + 2px + p^2$, we need $2p = b$, so **$p$ is half of $b$**. But that creates an extra $p^2$, so we must take it away:

$$x^2 + bx + c = \left(x + \dfrac{b}{2}\right)^2 - \left(\dfrac{b}{2}\right)^2 + c$$

Why is this useful? $(x + p)^2 \ge 0$ always, so the **least** value is $q$, when $x = -p$. The **turning point** is $(-p, q)$.`),
        EX(R`Ysgrifennwch $x^2 - 6x + 11$ yn y ffurf $(x + p)^2 + q$ a nodwch y trobwynt.`, R`Write $x^2 - 6x + 11$ in the form $(x + p)^2 + q$ and state the turning point.`,
          [R`Hanner $-6$ yw $-3$: $(x - 3)^2 = x^2 - 6x + 9$`, R`$x^2 - 6x + 11 = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2$`, R`Trobwynt $(3, 2)$, isafbwynt (mae $a > 0$)`],
          [R`Half of $-6$ is $-3$: $(x - 3)^2 = x^2 - 6x + 9$`, R`$x^2 - 6x + 11 = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2$`, R`Turning point $(3, 2)$, a minimum ($a > 0$)`]),
        EX(R`Ysgrifennwch $2x^2 + 12x + 7$ yn y ffurf $a(x + p)^2 + q$.`, R`Write $2x^2 + 12x + 7$ in the form $a(x + p)^2 + q$.`,
          [R`Tynnwch $2$ allan o'r ddau derm cyntaf: $2(x^2 + 6x) + 7$`, R`$x^2 + 6x = (x + 3)^2 - 9$`, R`$2[(x + 3)^2 - 9] + 7 = 2(x + 3)^2 - 18 + 7$`, R`$= 2(x + 3)^2 - 11$`],
          [R`Take $2$ out of the first two terms: $2(x^2 + 6x) + 7$`, R`$x^2 + 6x = (x + 3)^2 - 9$`, R`$2[(x + 3)^2 - 9] + 7 = 2(x + 3)^2 - 18 + 7$`, R`$= 2(x + 3)^2 - 11$`]),
        MC(R`Beth yw gwerth lleiaf $(x + 5)^2 - 7$?`, R`What is the least value of $(x + 5)^2 - 7$?`,
          [[R`$-7$, pan $x = -5$`, R`$-7$, when $x = -5$`], [R`$-7$, pan $x = 5$`, R`$-7$, when $x = 5$`], [R`$5$`, R`$5$`]],
          [R`Mae'r sgwâr yn sero pan $x = -5$, gan adael $-7$.`, R`The square is zero when $x = -5$, leaving $-7$.`])),
      P("Y discriminant", "The discriminant",
        T(R`Edrychwch ar y fformiwla gwadratig eto. Y rhan o dan yr isradd, $b^2 - 4ac$, yw'r **discriminant**. Mae'n dweud wrthych chi **faint** o wreiddiau real sydd heb eu datrys:

- $b^2 - 4ac > 0$: **dau** wreiddyn real gwahanol (mae'r graff yn croesi'r echelin ddwywaith).
- $b^2 - 4ac = 0$: **un** gwreiddyn dwbl (mae'r graff yn cyffwrdd â'r echelin).
- $b^2 - 4ac < 0$: **dim** gwreiddiau real (nid yw'r graff yn cyrraedd yr echelin), gan na allwch gymryd isradd rhif negatif.`, R`Look at the quadratic formula again. The part under the root, $b^2 - 4ac$, is the **discriminant**. It tells you **how many** real roots there are without solving:

- $b^2 - 4ac > 0$: **two** different real roots (the graph crosses the axis twice).
- $b^2 - 4ac = 0$: **one** repeated root (the graph touches the axis).
- $b^2 - 4ac < 0$: **no** real roots (the graph doesn't reach the axis), because you can't square-root a negative number.`,
          { key: [["Discriminant", "Discriminant", "$b^2 - 4ac$", "$b^2 - 4ac$"], ["Gwreiddyn dwbl", "Repeated root", "Dau wreiddyn hafal; mae'r graff yn cyffwrdd â'r echelin", "Two equal roots; the graph touches the axis"]] }),
        EX(R`Darganfyddwch werthoedd $k$ lle mae gan $x^2 + kx + 9 = 0$ wreiddiau hafal.`, R`Find the values of $k$ for which $x^2 + kx + 9 = 0$ has equal roots.`,
          [R`Gwreiddiau hafal: $b^2 - 4ac = 0$`, R`$k^2 - 4(1)(9) = 0 \Rightarrow k^2 = 36$`, R`$k = 6$ neu $k = -6$`],
          [R`Equal roots: $b^2 - 4ac = 0$`, R`$k^2 - 4(1)(9) = 0 \Rightarrow k^2 = 36$`, R`$k = 6$ or $k = -6$`]),
        EX(R`Darganfyddwch werthoedd $k$ lle nad oes gwreiddiau real gan $kx^2 + 4x + 1 = 0$.`, R`Find the values of $k$ for which $kx^2 + 4x + 1 = 0$ has no real roots.`,
          [R`Dim gwreiddiau real: $b^2 - 4ac < 0$`, R`$16 - 4k < 0$`, R`$k > 4$`],
          [R`No real roots: $b^2 - 4ac < 0$`, R`$16 - 4k < 0$`, R`$k > 4$`]),
        MC(R`Mae gan $3x^2 - 2x + 5$ ddiscriminant $4 - 60 = -56$. Beth mae hyn yn ei ddweud am y graff?`, R`$3x^2 - 2x + 5$ has discriminant $4 - 60 = -56$. What does this tell you about the graph?`,
          [["Nid yw'n croesi'r echelin $x$", "It doesn't cross the $x$-axis"], ["Mae'n croesi'r echelin $x$ ddwywaith", "It crosses the $x$-axis twice"], ["Mae'n cyffwrdd â'r echelin $x$", "It touches the $x$-axis"]],
          [R`Discriminant negatif: dim gwreiddiau real. Gyda $a > 0$ mae'r graff yn gyfan gwbl uwchben yr echelin.`, R`Negative discriminant: no real roots. With $a > 0$ the graph is entirely above the axis.`])),
      P("Cwadratigau cudd", "Hidden quadratics",
        T(R`Weithiau mae cwadratig wedi'i guddio. Os yw hafaliad yn cynnwys $x^4$ ac $x^2$, neu $x$ a $\sqrt{x}$, neu $2^{2x}$ a $2^x$, rhowch **lythyren newydd** am y rhan sy'n ailadrodd:

- $x^4 - 5x^2 + 4 = 0$: rhowch $u = x^2$, felly $u^2 - 5u + 4 = 0$.
- $x - 5\sqrt{x} + 6 = 0$: rhowch $u = \sqrt{x}$.
- $4^x - 3 \times 2^x + 2 = 0$: rhowch $u = 2^x$ (gan fod $4^x = (2^x)^2$).

Datryswch am $u$, yna **ewch yn ôl** i $x$, a gwiriwch fod pob ateb yn bosibl.`, R`Sometimes a quadratic is hidden. If an equation contains $x^4$ and $x^2$, or $x$ and $\sqrt{x}$, or $2^{2x}$ and $2^x$, use a **new letter** for the repeating part:

- $x^4 - 5x^2 + 4 = 0$: let $u = x^2$, so $u^2 - 5u + 4 = 0$.
- $x - 5\sqrt{x} + 6 = 0$: let $u = \sqrt{x}$.
- $4^x - 3 \times 2^x + 2 = 0$: let $u = 2^x$ (because $4^x = (2^x)^2$).

Solve for $u$, then **go back** to $x$, and check each answer is possible.`),
        EX(R`Datryswch $x - 5\sqrt{x} + 6 = 0$.`, R`Solve $x - 5\sqrt{x} + 6 = 0$.`,
          [R`Rhowch $u = \sqrt{x}$, felly $x = u^2$: $u^2 - 5u + 6 = 0$`, R`$(u - 2)(u - 3) = 0 \Rightarrow u = 2$ neu $3$`, R`$\sqrt{x} = 2 \Rightarrow x = 4$; $\sqrt{x} = 3 \Rightarrow x = 9$`],
          [R`Let $u = \sqrt{x}$, so $x = u^2$: $u^2 - 5u + 6 = 0$`, R`$(u - 2)(u - 3) = 0 \Rightarrow u = 2$ or $3$`, R`$\sqrt{x} = 2 \Rightarrow x = 4$; $\sqrt{x} = 3 \Rightarrow x = 9$`]),
        MC(R`Wrth ddatrys $4^x - 6 \times 2^x + 8 = 0$, beth yw'r amnewidiad gorau?`, R`When solving $4^x - 6 \times 2^x + 8 = 0$, what is the best substitution?`,
          [[R`$u = 2^x$`, R`$u = 2^x$`], [R`$u = 4^x$`, R`$u = 4^x$`], [R`$u = x^2$`, R`$u = x^2$`]],
          [R`$4^x = (2^x)^2 = u^2$, felly $u^2 - 6u + 8 = 0$.`, R`$4^x = (2^x)^2 = u^2$, so $u^2 - 6u + 8 = 0$.`]))
    ] },

    // ======================= SIMULTANEOUS EQUATIONS AND INEQUALITIES =======================
    simultaneous: { parts: [
      P("Hafaliadau cydamserol llinol", "Linear simultaneous equations",
        T(R`Mae **hafaliadau cydamserol** yn ddau hafaliad (neu fwy) sy'n gorfod bod yn wir **ar yr un pryd**. Gyda dau anhysbys, mae angen dau hafaliad. Yn graffigol, y datrysiad yw lle mae'r ddwy linell yn **croestorri**.

Dau ddull:
- **Dileu:** lluoswch yr hafaliadau fel bod gan un newidyn yr un cyfernod, yna adiwch neu tynnwch.
- **Amnewid:** gwnewch un newidyn yn destun un hafaliad, a'i roi yn y llall.`, R`**Simultaneous equations** are two (or more) equations that must be true **at the same time**. With two unknowns, you need two equations. On a graph, the solution is where the two lines **intersect**.

Two methods:
- **Elimination:** multiply the equations so one variable has the same coefficient, then add or subtract.
- **Substitution:** make one variable the subject of one equation, and put it into the other.`),
        EX(R`Datryswch $3x + 2y = 16$ a $5x - 3y = 14$.`, R`Solve $3x + 2y = 16$ and $5x - 3y = 14$.`,
          [R`Gwneud cyfernodau $y$ yn hafal: $\times 3$ a $\times 2$: $9x + 6y = 48$, $10x - 6y = 28$`, R`Adio (mae arwyddion $y$ yn wahanol): $19x = 76 \Rightarrow x = 4$`, R`Amnewid: $3(4) + 2y = 16 \Rightarrow y = 2$`, R`Gwirio yn yr ail: $5(4) - 3(2) = 14$ ✓`],
          [R`Make the $y$ coefficients equal: $\times 3$ and $\times 2$: $9x + 6y = 48$, $10x - 6y = 28$`, R`Add (the $y$ signs are different): $19x = 76 \Rightarrow x = 4$`, R`Substitute: $3(4) + 2y = 16 \Rightarrow y = 2$`, R`Check in the second: $5(4) - 3(2) = 14$ ✓`]),
        EX(R`Datryswch $2x + y = 7$ ac $x - 3y = 7$.`, R`Solve $2x + y = 7$ and $x - 3y = 7$.`,
          [R`O'r cyntaf: $y = 7 - 2x$`, R`Amnewid: $x - 3(7 - 2x) = 7 \Rightarrow x - 21 + 6x = 7$`, R`$7x = 28 \Rightarrow x = 4$`, R`$y = 7 - 8 = -1$. Gwirio: $4 - 3(-1) = 7$ ✓`],
          [R`From the first: $y = 7 - 2x$`, R`Substitute: $x - 3(7 - 2x) = 7 \Rightarrow x - 21 + 6x = 7$`, R`$7x = 28 \Rightarrow x = 4$`, R`$y = 7 - 8 = -1$. Check: $4 - 3(-1) = 7$ ✓`]),
        MC(R`Yn graffigol, beth yw datrysiad dau hafaliad cydamserol llinol?`, R`On a graph, what is the solution of two linear simultaneous equations?`,
          [["Pwynt croestorri'r ddwy linell", "The intersection point of the two lines"], ["Lle mae'r llinellau'n croesi'r echelin $x$", "Where the lines cross the $x$-axis"], ["Graddiant y llinellau", "The gradient of the lines"]],
          [R`Mae'r pwynt ar y ddwy linell, felly mae'n bodloni'r ddau hafaliad.`, R`The point lies on both lines, so it satisfies both equations.`])),
      P("Un llinol ac un cwadratig", "One linear and one quadratic",
        T(R`Pan mae un hafaliad yn gwadratig (e.e. cromlin neu gylch), **amnewidiwch** yr un llinol i mewn i'r un cwadratig. Byddwch chi'n cael cwadratig mewn un newidyn. Gall fod **dau**, **un** neu **ddim** datrysiad: mae llinell yn gallu croesi cromlin ddwywaith, ei chyffwrdd (tangiad), neu ei methu.

Mae'r **discriminant** yn dweud pa un: os $b^2 - 4ac = 0$, mae'r llinell yn **dangiad**.`, R`When one equation is quadratic (e.g. a curve or circle), **substitute** the linear one into the quadratic one. You get a quadratic in one variable. There can be **two**, **one** or **no** solutions: a line can cross a curve twice, touch it (a tangent), or miss it.

The **discriminant** tells you which: if $b^2 - 4ac = 0$, the line is a **tangent**.`,
          { g: AX({ x: [-3, 4], y: [-2, 9], xt: 1, yt: 1, fns: [{ f: (x) => x * x, c: 0 }, { f: (x) => x + 2, c: 1 }, { f: (x) => 2 * x - 1, c: 2, dash: 1 }], pts: [[-1, 1, "(−1, 1)", 1], [2, 4, "(2, 4)", 1], [1, 1, "", 2]], cap: [R`$y = x^2$ gyda $y = x + 2$ (coch: dau bwynt) ac $y = 2x - 1$ (glas: tangiad yn $(1, 1)$).`, R`$y = x^2$ with $y = x + 2$ (red: two points) and $y = 2x - 1$ (blue: a tangent at $(1, 1)$).`] }) }),
        EX(R`Datryswch $y = x + 2$ ac $y = x^2$.`, R`Solve $y = x + 2$ and $y = x^2$.`,
          [R`Amnewid: $x^2 = x + 2 \Rightarrow x^2 - x - 2 = 0$`, R`$(x - 2)(x + 1) = 0 \Rightarrow x = 2$ neu $x = -1$`, R`$y = 4$ neu $y = 1$: y pwyntiau yw $(2, 4)$ a $(-1, 1)$`],
          [R`Substitute: $x^2 = x + 2 \Rightarrow x^2 - x - 2 = 0$`, R`$(x - 2)(x + 1) = 0 \Rightarrow x = 2$ or $x = -1$`, R`$y = 4$ or $y = 1$: the points are $(2, 4)$ and $(-1, 1)$`]),
        EX(R`Datryswch $x + y = 5$ ac $x^2 + y^2 = 13$.`, R`Solve $x + y = 5$ and $x^2 + y^2 = 13$.`,
          [R`$y = 5 - x$: $x^2 + (5 - x)^2 = 13$`, R`$x^2 + 25 - 10x + x^2 = 13 \Rightarrow 2x^2 - 10x + 12 = 0$`, R`$x^2 - 5x + 6 = 0 \Rightarrow x = 2$ neu $3$`, R`$(2, 3)$ a $(3, 2)$`],
          [R`$y = 5 - x$: $x^2 + (5 - x)^2 = 13$`, R`$x^2 + 25 - 10x + x^2 = 13 \Rightarrow 2x^2 - 10x + 12 = 0$`, R`$x^2 - 5x + 6 = 0 \Rightarrow x = 2$ or $3$`, R`$(2, 3)$ and $(3, 2)$`]),
        MC(R`Mae amnewid llinell mewn cromlin yn rhoi cwadratig gyda discriminant $0$. Beth yw'r llinell?`, R`Substituting a line into a curve gives a quadratic with discriminant $0$. What is the line?`,
          [["Tangiad i'r gromlin", "A tangent to the curve"], ["Llinell sy'n croesi ddwywaith", "A line crossing twice"], ["Llinell sy'n methu'r gromlin", "A line missing the curve"]],
          [R`Un gwreiddyn dwbl: un pwynt cyffwrdd.`, R`One repeated root: one point of contact.`])),
      P("Anhafaleddau", "Inequalities",
        T(R`**Anhafaleddau llinol:** datryswch fel hafaliad, **ond** os ydych chi'n lluosi neu'n rhannu â rhif **negatif**, **trowch yr arwydd**. Pam? $3 > 2$, ond $-3 < -2$.

**Anhafaleddau cwadratig:** peidiwch byth â "chymryd isradd" ($x^2 > 9$ nid yw'n golygu $x > \pm 3$). Yn lle hynny:
1. Datryswch yr hafaliad i ddarganfod y **gwerthoedd critigol**.
2. **Brasluniwch** y parabola.
3. Darllenwch lle mae'r graff uwchben (> 0) neu o dan (< 0) yr echelin.`, R`**Linear inequalities:** solve like an equation, **but** if you multiply or divide by a **negative** number, **flip the sign**. Why? $3 > 2$, but $-3 < -2$.

**Quadratic inequalities:** never just "square-root" ($x^2 > 9$ does not mean $x > \pm 3$). Instead:
1. Solve the equation to find the **critical values**.
2. **Sketch** the parabola.
3. Read off where the graph is above (> 0) or below (< 0) the axis.`,
          { g: AX({ x: [-3, 6], y: [-7, 7], xt: 1, yt: 1, fns: [{ f: (x) => x * x - 3 * x - 4 }], shade: [{ f: (x) => x * x - 3 * x - 4, g: () => 0, from: -1, to: 4, c: 1 }], pts: [[-1, 0, "−1", 9], [4, 0, "4", 9]], cap: [R`$x^2 - 3x - 4 < 0$ rhwng y gwreiddiau: $-1 < x < 4$. Mae $> 0$ y tu allan: $x < -1$ neu $x > 4$.`, R`$x^2 - 3x - 4 < 0$ between the roots: $-1 < x < 4$. It is $> 0$ outside: $x < -1$ or $x > 4$.`] }) }),
        EX(R`Datryswch $x^2 - 3x - 4 > 0$.`, R`Solve $x^2 - 3x - 4 > 0$.`,
          [R`$(x - 4)(x + 1) = 0 \Rightarrow$ gwerthoedd critigol $-1$, $4$`, R`Parabola siâp U: uwchben yr echelin **y tu allan** i'r gwreiddiau`, R`$x < -1$ neu $x > 4$`],
          [R`$(x - 4)(x + 1) = 0 \Rightarrow$ critical values $-1$, $4$`, R`U-shaped parabola: above the axis **outside** the roots`, R`$x < -1$ or $x > 4$`]),
        T(R`**Rhanbarthau ar graff:** mae $y > x^2$ yn golygu'r ardal **uwchben** y gromlin. Mae llinell **doredig** yn golygu nad yw'r ffin wedi'i chynnwys ($<$ neu $>$); mae llinell **solet** yn golygu ei bod wedi'i chynnwys ($\le$ neu $\ge$). Gall cwestiwn ofyn i chi liwio rhanbarth sy'n bodloni sawl anhafaledd ar yr un pryd.`, R`**Regions on a graph:** $y > x^2$ means the area **above** the curve. A **dashed** line means the boundary isn't included ($<$ or $>$); a **solid** line means it is ($\le$ or $\ge$). A question may ask you to shade a region satisfying several inequalities at once.`),
        MC(R`Beth yw datrysiad $-2x < 6$?`, R`What is the solution of $-2x < 6$?`,
          [[R`$x > -3$`, R`$x > -3$`], [R`$x < -3$`, R`$x < -3$`], [R`$x < 3$`, R`$x < 3$`]],
          [R`Rhannu â $-2$ ac felly troi'r arwydd: $x > -3$.`, R`Divide by $-2$, so flip the sign: $x > -3$.`]))
    ] },

    // ======================= POLYNOMIALS =======================
    polynomials: { parts: [
      P("Beth yw polynomial?", "What is a polynomial?",
        T(R`Mae **polynomial** yn swm o dermau o'r ffurf $ax^n$, gyda $n$ yn gyfanrif positif (neu sero). Y **radd** yw'r pŵer uchaf:

- Gradd 1: llinol, $2x + 1$
- Gradd 2: cwadratig, $x^2 - 3x + 2$
- Gradd 3: ciwbig, $x^3 - 2x^2 - 5x + 6$

Mae gan bolynomial o radd $n$ **hyd at $n$** gwreiddyn real. Mae graff ciwbig gydag $a > 0$ yn mynd o'r gwaelod chwith i'r top dde, gyda hyd at ddau drobwynt.`, R`A **polynomial** is a sum of terms of the form $ax^n$, with $n$ a positive whole number (or zero). The **degree** is the highest power:

- Degree 1: linear, $2x + 1$
- Degree 2: quadratic, $x^2 - 3x + 2$
- Degree 3: cubic, $x^3 - 2x^2 - 5x + 6$

A polynomial of degree $n$ has **up to $n$** real roots. A cubic graph with $a > 0$ goes from bottom left to top right, with up to two turning points.`,
          { g: AX({ x: [-3.5, 4.5], y: [-8, 10], xt: 1, yt: 2, fns: [{ f: (x) => (x - 1) * (x - 3) * (x + 2) }], pts: [[-2, 0, "−2", 1], [1, 0, "1", 1], [3, 0, "3", 1], [0, 6, "6", 9]], cap: [R`$y = (x + 2)(x - 1)(x - 3) = x^3 - 2x^2 - 5x + 6$: tri gwreiddyn, rhyngdoriad $y$ $6$.`, R`$y = (x + 2)(x - 1)(x - 3) = x^3 - 2x^2 - 5x + 6$: three roots, $y$-intercept $6$.`] }) }),
        MC(R`Faint o wreiddiau real all ciwbig eu cael, ar y mwyaf?`, R`How many real roots can a cubic have, at most?`,
          [[R`$3$`, R`$3$`], [R`$2$`, R`$2$`], [R`$4$`, R`$4$`]],
          [R`Gradd $3$: hyd at $3$ gwreiddyn. (Mae gan bob ciwbig o leiaf $1$.)`, R`Degree $3$: up to $3$ roots. (Every cubic has at least $1$.)`])),
      P("Theorem y ffactor", "The factor theorem",
        T(R`Os ydych chi'n rhoi $x = a$ yn $f(x)$ ac yn cael **sero**, yna mae $x = a$ yn wreiddyn, ac felly mae $(x - a)$ yn **ffactor**:

$$f(a) = 0 \iff (x - a) \text{ yn ffactor o } f(x)$$

Pam? Os $f(x) = (x - a) \times g(x)$, yna $f(a) = 0 \times g(a) = 0$.

**Sut i ddod o hyd i ffactor:** rhowch gynnig ar ffactorau'r term cyson. Ar gyfer $x^3 - 2x^2 - 5x + 6$, rhowch gynnig ar $\pm 1, \pm 2, \pm 3, \pm 6$.`, R`If you put $x = a$ into $f(x)$ and get **zero**, then $x = a$ is a root, and so $(x - a)$ is a **factor**:

$$f(a) = 0 \iff (x - a) \text{ is a factor of } f(x)$$

Why? If $f(x) = (x - a) \times g(x)$, then $f(a) = 0 \times g(a) = 0$.

**How to find a factor:** try factors of the constant term. For $x^3 - 2x^2 - 5x + 6$, try $\pm 1, \pm 2, \pm 3, \pm 6$.`,
          { key: [["Theorem y ffactor", "Factor theorem", "$f(a) = 0 \\iff (x - a)$ yn ffactor", "$f(a) = 0 \\iff (x - a)$ is a factor"], ["Gwreiddyn", "Root", "Gwerth $x$ sy'n gwneud $f(x) = 0$", "A value of $x$ that makes $f(x) = 0$"]] }),
        EX(R`Dangoswch fod $(x - 1)$ yn ffactor o $f(x) = x^3 - 2x^2 - 5x + 6$, a ffactoriwch $f(x)$ yn llawn.`, R`Show that $(x - 1)$ is a factor of $f(x) = x^3 - 2x^2 - 5x + 6$, and factorise $f(x)$ fully.`,
          [R`$f(1) = 1 - 2 - 5 + 6 = 0$, felly mae $(x - 1)$ yn ffactor.`, R`Ysgrifennwch $f(x) = (x - 1)(x^2 + bx + c)$. Cymharu: $x^2$: $b - 1 = -2 \Rightarrow b = -1$; cyson: $-c = 6 \Rightarrow c = -6$.`, R`$f(x) = (x - 1)(x^2 - x - 6)$`, R`$= (x - 1)(x - 3)(x + 2)$`],
          [R`$f(1) = 1 - 2 - 5 + 6 = 0$, so $(x - 1)$ is a factor.`, R`Write $f(x) = (x - 1)(x^2 + bx + c)$. Compare: $x^2$: $b - 1 = -2 \Rightarrow b = -1$; constant: $-c = 6 \Rightarrow c = -6$.`, R`$f(x) = (x - 1)(x^2 - x - 6)$`, R`$= (x - 1)(x - 3)(x + 2)$`]),
        EX(R`Mae $(x + 2)$ yn ffactor o $2x^3 + px^2 - 7x - 6$. Darganfyddwch $p$.`, R`$(x + 2)$ is a factor of $2x^3 + px^2 - 7x - 6$. Find $p$.`,
          [R`Ffactor $(x + 2)$, felly $f(-2) = 0$`, R`$2(-8) + p(4) - 7(-2) - 6 = 0$`, R`$-16 + 4p + 14 - 6 = 0 \Rightarrow 4p = 8 \Rightarrow p = 2$`],
          [R`Factor $(x + 2)$, so $f(-2) = 0$`, R`$2(-8) + p(4) - 7(-2) - 6 = 0$`, R`$-16 + 4p + 14 - 6 = 0 \Rightarrow 4p = 8 \Rightarrow p = 2$`]),
        MC(R`Mae $f(-3) = 0$. Pa un sy'n ffactor?`, R`$f(-3) = 0$. Which is a factor?`,
          [[R`$(x + 3)$`, R`$(x + 3)$`], [R`$(x - 3)$`, R`$(x - 3)$`], [R`$(3x + 1)$`, R`$(3x + 1)$`]],
          [R`Gwreiddyn $x = -3$ yn rhoi'r ffactor $x - (-3) = x + 3$.`, R`Root $x = -3$ gives the factor $x - (-3) = x + 3$.`])),
      P("Rhannu algebraidd a'r gweddill", "Algebraic division and the remainder",
        T(R`Gallwch chi rannu polynomialau fel rhannu hir gyda rhifau. Neu, fel yn yr enghraifft uchod, ysgrifennwch y cyniferydd gyda chyfernodau anhysbys a **chymharu cyfernodau**.

**Theorem y gweddill:** pan mae $f(x)$ yn cael ei rannu â $(x - a)$, y **gweddill** yw $f(a)$. (Os yw'r gweddill yn sero, dyma theorem y ffactor eto.) Ar gyfer rhannu â $(ax - b)$, y gweddill yw $f\left(\dfrac{b}{a}\right)$.`, R`You can divide polynomials like long division with numbers. Or, as in the example above, write the quotient with unknown coefficients and **compare coefficients**.

**The remainder theorem:** when $f(x)$ is divided by $(x - a)$, the **remainder** is $f(a)$. (If the remainder is zero, this is the factor theorem again.) For dividing by $(ax - b)$, the remainder is $f\left(\dfrac{b}{a}\right)$.`),
        EX(R`Darganfyddwch y gweddill pan mae $x^3 + 4x^2 - 3x + 1$ yn cael ei rannu â $(x - 2)$.`, R`Find the remainder when $x^3 + 4x^2 - 3x + 1$ is divided by $(x - 2)$.`,
          [R`Gweddill $= f(2)$`, R`$= 8 + 16 - 6 + 1 = 19$`],
          [R`Remainder $= f(2)$`, R`$= 8 + 16 - 6 + 1 = 19$`]),
        EX(R`Rhannwch $x^3 + 2x^2 - 5x - 6$ ag $(x + 1)$ drwy rannu hir.`, R`Divide $x^3 + 2x^2 - 5x - 6$ by $(x + 1)$ using long division.`,
          [R`$x^3 \div x = x^2$; $x^2(x + 1) = x^3 + x^2$; tynnu: $x^2 - 5x$`, R`$x^2 \div x = x$; $x(x + 1) = x^2 + x$; tynnu: $-6x - 6$`, R`$-6x \div x = -6$; $-6(x + 1) = -6x - 6$; tynnu: $0$`, R`Cyniferydd $x^2 + x - 6 = (x + 3)(x - 2)$, gweddill $0$`],
          [R`$x^3 \div x = x^2$; $x^2(x + 1) = x^3 + x^2$; subtract: $x^2 - 5x$`, R`$x^2 \div x = x$; $x(x + 1) = x^2 + x$; subtract: $-6x - 6$`, R`$-6x \div x = -6$; $-6(x + 1) = -6x - 6$; subtract: $0$`, R`Quotient $x^2 + x - 6 = (x + 3)(x - 2)$, remainder $0$`]),
        MC(R`Beth yw'r gweddill pan mae $f(x)$ yn cael ei rannu â $(2x - 1)$?`, R`What is the remainder when $f(x)$ is divided by $(2x - 1)$?`,
          [[R`$f\left(\tfrac{1}{2}\right)$`, R`$f\left(\tfrac{1}{2}\right)$`], [R`$f(1)$`, R`$f(1)$`], [R`$f(-2)$`, R`$f(-2)$`]],
          [R`$2x - 1 = 0$ pan $x = \tfrac{1}{2}$.`, R`$2x - 1 = 0$ when $x = \tfrac{1}{2}$.`]))
    ] },

    // ======================= GRAPHS AND TRANSFORMATIONS =======================
    graphs: { parts: [
      P("Braslunio graffiau", "Sketching graphs",
        T(R`Nid oes angen papur graff ar gyfer **braslun**, ond mae angen dangos y **nodweddion allweddol**:
- lle mae'n croesi'r echelinau (rhowch $x = 0$ ac $y = 0$);
- y siâp cyffredinol;
- trobwyntiau, os ydynt yn hysbys;
- **asymptotau** (llinellau mae'r graff yn agosáu atynt heb eu cyffwrdd).

Ar gyfer polynomial wedi'i ffactorio, mae pob ffactor yn rhoi gwreiddyn. Os yw ffactor wedi'i **sgwario**, e.e. $(x - 2)^2$, mae'r graff yn **cyffwrdd** â'r echelin yn lle ei chroesi.`, R`A **sketch** doesn't need graph paper, but it must show the **key features**:
- where it crosses the axes (put $x = 0$ and $y = 0$);
- the general shape;
- turning points, if known;
- **asymptotes** (lines the graph approaches without touching).

For a factorised polynomial, each factor gives a root. If a factor is **squared**, e.g. $(x - 2)^2$, the graph **touches** the axis instead of crossing it.`),
        T(R`Mae angen adnabod graffiau **cilyddol**:
- $y = \dfrac{k}{x}$: dwy gangen, asymptotau $x = 0$ ac $y = 0$.
- $y = \dfrac{k}{x^2}$: y ddwy gangen uwchben yr echelin $x$ (os $k > 0$), gan fod $x^2 > 0$.`, R`You need to recognise **reciprocal** graphs:
- $y = \dfrac{k}{x}$: two branches, asymptotes $x = 0$ and $y = 0$.
- $y = \dfrac{k}{x^2}$: both branches above the $x$-axis (if $k > 0$), because $x^2 > 0$.`,
          { g: AX({ x: [-4, 4], y: [-4, 4], xt: 1, yt: 1, fns: [{ f: (x) => Math.abs(x) < 0.2 ? NaN : 1 / x, c: 0 }, { f: (x) => Math.abs(x) < 0.45 ? NaN : 1 / (x * x), c: 1, dash: 1 }], txt: [[2.4, 0.75, "1/x", 0], [-2.2, 0.55, "1/x²", 1]], cap: [R`$y = \dfrac{1}{x}$ (lliw) ac $y = \dfrac{1}{x^2}$ (coch): mae'r ddau'n agosáu at yr echelinau.`, R`$y = \dfrac{1}{x}$ (colour) and $y = \dfrac{1}{x^2}$ (red): both approach the axes.`] }) }),
        MC(R`Ble mae $y = x(x - 3)^2$ yn cyfarfod â'r echelin $x$?`, R`Where does $y = x(x - 3)^2$ meet the $x$-axis?`,
          [["Yn croesi ar $x = 0$ ac yn cyffwrdd ar $x = 3$", "Crosses at $x = 0$ and touches at $x = 3$"], ["Yn croesi ar $x = 0$ ac $x = 3$", "Crosses at $x = 0$ and $x = 3$"], ["Yn cyffwrdd ar $x = 0$ ac yn croesi ar $x = 3$", "Touches at $x = 0$ and crosses at $x = 3$"]],
          [R`Mae $(x - 3)^2$ yn wreiddyn dwbl: cyffwrdd.`, R`$(x - 3)^2$ is a repeated root: it touches.`])),
      P("Trawsffurfio graffiau", "Transforming graphs",
        T(R`Os ydych chi'n gwybod siâp $y = f(x)$, gallwch chi fraslunio graffiau cysylltiedig yn gyflym:

| Hafaliad | Effaith |
|---|---|
| $y = f(x) + a$ | trawsfudo **i fyny** $a$ |
| $y = f(x + a)$ | trawsfudo **i'r chwith** $a$ (y ffordd "anghywir"!) |
| $y = af(x)$ | estyniad **fertigol**, ffactor $a$ |
| $y = f(ax)$ | estyniad **llorweddol**, ffactor $\tfrac{1}{a}$ |
| $y = -f(x)$ | adlewyrchiad yn yr echelin $x$ |
| $y = f(-x)$ | adlewyrchiad yn yr echelin $y$ |

**Rheol syml:** mae newid **y tu allan** i'r ffwythiant yn effeithio ar $y$ fel y byddech chi'n disgwyl. Mae newid **y tu mewn** (gyda'r $x$) yn effeithio ar $x$ yn y ffordd **groes**.`, R`If you know the shape of $y = f(x)$, you can quickly sketch related graphs:

| Equation | Effect |
|---|---|
| $y = f(x) + a$ | translate **up** $a$ |
| $y = f(x + a)$ | translate **left** $a$ (the "wrong" way!) |
| $y = af(x)$ | **vertical** stretch, factor $a$ |
| $y = f(ax)$ | **horizontal** stretch, factor $\tfrac{1}{a}$ |
| $y = -f(x)$ | reflection in the $x$-axis |
| $y = f(-x)$ | reflection in the $y$-axis |

**Simple rule:** a change **outside** the function affects $y$ as you would expect. A change **inside** (with the $x$) affects $x$ the **opposite** way.`,
          { g: AX({ x: [-5, 4], y: [-1, 9], xt: 1, yt: 1, fns: [{ f: (x) => x * x, c: 3, dash: 1 }, { f: (x) => (x + 2) ** 2 + 1, c: 0 }], pts: [[0, 0, "(0, 0)", 3], [-2, 1, "(−2, 1)", 0]], cap: [R`Llwyd: $y = x^2$. Lliw: $y = (x + 2)^2 + 1$: $2$ i'r chwith ac $1$ i fyny.`, R`Grey: $y = x^2$. Colour: $y = (x + 2)^2 + 1$: $2$ left and $1$ up.`] }) }),
        EX(R`Mae gan $y = f(x)$ uchafbwynt yn $(2, 5)$. Darganfyddwch yr uchafbwynt ar (a) $y = f(x - 3)$, (b) $y = 2f(x)$, (c) $y = f(2x)$.`, R`$y = f(x)$ has a maximum at $(2, 5)$. Find the maximum on (a) $y = f(x - 3)$, (b) $y = 2f(x)$, (c) $y = f(2x)$.`,
          [R`(a) $3$ i'r dde: $(5, 5)$`, R`(b) lluosi $y$ â $2$: $(2, 10)$`, R`(c) rhannu $x$ â $2$: $(1, 5)$`],
          [R`(a) $3$ to the right: $(5, 5)$`, R`(b) multiply $y$ by $2$: $(2, 10)$`, R`(c) divide $x$ by $2$: $(1, 5)$`]),
        MC(R`Pa drawsffurfiad sy'n mapio $y = f(x)$ ar $y = f(x - 4)$?`, R`Which transformation maps $y = f(x)$ onto $y = f(x - 4)$?`,
          [["Trawsfudiad $4$ i'r dde", "Translation $4$ to the right"], ["Trawsfudiad $4$ i'r chwith", "Translation $4$ to the left"], ["Trawsfudiad $4$ i lawr", "Translation $4$ down"]],
          [R`Y tu mewn: y ffordd groes. Mae $-4$ yn symud $4$ i'r dde.`, R`Inside: the opposite way. $-4$ moves $4$ to the right.`])),
      P("Cyfrannedd", "Proportion",
        T(R`**Cyfrannedd union:** $y \propto x$ yn golygu $y = kx$. Mae'r graff yn llinell syth drwy'r tarddbwynt. Gall fod mewn cyfrannedd â phŵer: $y \propto x^2$ yn golygu $y = kx^2$.

**Cyfrannedd gwrthdro:** $y \propto \dfrac{1}{x}$ yn golygu $y = \dfrac{k}{x}$. Wrth i $x$ ddyblu, mae $y$ yn haneru.

**Dull:** ysgrifennwch yr hafaliad gyda $k$, defnyddiwch y gwerthoedd a roddir i ddarganfod $k$, yna defnyddiwch yr hafaliad.`, R`**Direct proportion:** $y \propto x$ means $y = kx$. The graph is a straight line through the origin. It can be proportional to a power: $y \propto x^2$ means $y = kx^2$.

**Inverse proportion:** $y \propto \dfrac{1}{x}$ means $y = \dfrac{k}{x}$. As $x$ doubles, $y$ halves.

**Method:** write the equation with $k$, use the given values to find $k$, then use the equation.`),
        EX(R`Mae $y$ mewn cyfrannedd gwrthdro ag $x^2$. Pan $x = 2$, $y = 10$. Darganfyddwch $y$ pan $x = 5$.`, R`$y$ is inversely proportional to $x^2$. When $x = 2$, $y = 10$. Find $y$ when $x = 5$.`,
          [R`$y = \dfrac{k}{x^2}$`, R`$10 = \dfrac{k}{4} \Rightarrow k = 40$`, R`$y = \dfrac{40}{25} = 1.6$`],
          [R`$y = \dfrac{k}{x^2}$`, R`$10 = \dfrac{k}{4} \Rightarrow k = 40$`, R`$y = \dfrac{40}{25} = 1.6$`]),
        MC(R`Mae $y \propto x^3$. Os yw $x$ yn dyblu, beth sy'n digwydd i $y$?`, R`$y \propto x^3$. If $x$ doubles, what happens to $y$?`,
          [["Mae'n cael ei luosi ag $8$", "It is multiplied by $8$"], ["Mae'n dyblu", "It doubles"], ["Mae'n cael ei luosi â $6$", "It is multiplied by $6$"]],
          [R`$k(2x)^3 = 8kx^3$.`, R`$k(2x)^3 = 8kx^3$.`]))
    ] },

    // ======================= COORDINATE GEOMETRY =======================
    coordgeom: { parts: [
      P("Llinellau syth", "Straight lines",
        T(R`Ar gyfer dau bwynt $(x_1, y_1)$ ac $(x_2, y_2)$:

- **Graddiant:** $m = \dfrac{y_2 - y_1}{x_2 - x_1}$ ("codiad dros rediad").
- **Canolbwynt:** $\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)$.
- **Pellter:** $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ (Pythagoras).

Hafaliad llinell: $y = mx + c$, neu, os ydych chi'n gwybod pwynt $(x_1, y_1)$ a'r graddiant:
$$y - y_1 = m(x - x_1)$$
Gallwch hefyd ei ysgrifennu yn y ffurf $ax + by + c = 0$ (cyfanrifau, fel arfer).`, R`For two points $(x_1, y_1)$ and $(x_2, y_2)$:

- **Gradient:** $m = \dfrac{y_2 - y_1}{x_2 - x_1}$ ("rise over run").
- **Midpoint:** $\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)$.
- **Distance:** $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ (Pythagoras).

Equation of a line: $y = mx + c$, or, if you know a point $(x_1, y_1)$ and the gradient:
$$y - y_1 = m(x - x_1)$$
You can also write it in the form $ax + by + c = 0$ (usually with integers).`),
        T(R`**Llinellau paralel** gyda'r un graddiant. **Llinellau perpendicwlar** (ar ongl sgwâr): mae lluoswm eu graddiannau'n $-1$, felly mae un yn **gilydd negatif** y llall: $m_2 = -\dfrac{1}{m_1}$. Er enghraifft, mae $2$ a $-\tfrac{1}{2}$ yn berpendicwlar.`, R`**Parallel lines** have the same gradient. **Perpendicular lines** (at right angles): the product of their gradients is $-1$, so one is the **negative reciprocal** of the other: $m_2 = -\dfrac{1}{m_1}$. For example, $2$ and $-\tfrac{1}{2}$ are perpendicular.`,
          { key: [["Graddiant", "Gradient", "Pa mor serth: newid yn $y$ ÷ newid yn $x$", "How steep: change in $y$ ÷ change in $x$"], ["Perpendicwlar", "Perpendicular", "Ar ongl sgwâr: $m_1 m_2 = -1$", "At right angles: $m_1 m_2 = -1$"], ["Hanerydd perpendicwlar", "Perpendicular bisector", "Llinell drwy'r canolbwynt, ar ongl sgwâr i'r segment", "A line through the midpoint, at right angles to the segment"]] }),
        EX(R`Darganfyddwch hafaliad y llinell drwy $(2, -1)$ sy'n berpendicwlar i $y = 3x + 4$. Rhowch yr ateb yn y ffurf $ax + by + c = 0$.`, R`Find the equation of the line through $(2, -1)$ perpendicular to $y = 3x + 4$. Give the answer in the form $ax + by + c = 0$.`,
          [R`Graddiant gwreiddiol $3$, felly perpendicwlar $m = -\tfrac{1}{3}$`, R`$y + 1 = -\tfrac{1}{3}(x - 2)$`, R`$\times 3$: $3y + 3 = -x + 2$`, R`$x + 3y + 1 = 0$`],
          [R`Original gradient $3$, so perpendicular $m = -\tfrac{1}{3}$`, R`$y + 1 = -\tfrac{1}{3}(x - 2)$`, R`$\times 3$: $3y + 3 = -x + 2$`, R`$x + 3y + 1 = 0$`]),
        MC(R`Beth yw graddiant llinell sy'n berpendicwlar i $2x + 5y = 7$?`, R`What is the gradient of a line perpendicular to $2x + 5y = 7$?`,
          [[R`$\dfrac{5}{2}$`, R`$\dfrac{5}{2}$`], [R`$-\dfrac{2}{5}$`, R`$-\dfrac{2}{5}$`], [R`$-\dfrac{5}{2}$`, R`$-\dfrac{5}{2}$`]],
          [R`$y = -\tfrac{2}{5}x + \tfrac{7}{5}$, graddiant $-\tfrac{2}{5}$; perpendicwlar: $\tfrac{5}{2}$.`, R`$y = -\tfrac{2}{5}x + \tfrac{7}{5}$, gradient $-\tfrac{2}{5}$; perpendicular: $\tfrac{5}{2}$.`])),
      P("Hafaliad cylch", "The equation of a circle",
        T(R`Mae pob pwynt ar gylch yr un pellter (y **radiws** $r$) o'r **canol** $(a, b)$. Gan ddefnyddio'r fformiwla pellter a sgwario:

$$(x - a)^2 + (y - b)^2 = r^2$$

Os yw'r hafaliad wedi'i ehangu, e.e. $x^2 + y^2 - 4x + 6y - 3 = 0$, **cwblhewch y sgwâr** yn $x$ ac yn $y$ i ddarganfod y canol a'r radiws.`, R`Every point on a circle is the same distance (the **radius** $r$) from the **centre** $(a, b)$. Using the distance formula and squaring:

$$(x - a)^2 + (y - b)^2 = r^2$$

If the equation is expanded, e.g. $x^2 + y^2 - 4x + 6y - 3 = 0$, **complete the square** in $x$ and in $y$ to find the centre and radius.`,
          { g: AX({ x: [-3, 7.5], y: [-7.6, 2.5], equal: 1, xt: 1, yt: 1, par: [{ p: (t) => [2 + 4 * Math.cos(t), -3 + 4 * Math.sin(t)], t: [0, 2 * Math.PI] }], lines: [[2, -3, 2 + 4 * Math.cos(0.6), -3 + 4 * Math.sin(0.6), 1]], pts: [[2, -3, "(2, −3)", 9]], txt: [[3.9, -1.5, "r = 4", 1, "start"]], cap: [R`$(x - 2)^2 + (y + 3)^2 = 16$: canol $(2, -3)$, radiws $4$.`, R`$(x - 2)^2 + (y + 3)^2 = 16$: centre $(2, -3)$, radius $4$.`] }) }),
        EX(R`Darganfyddwch ganol a radiws $x^2 + y^2 - 4x + 6y - 3 = 0$.`, R`Find the centre and radius of $x^2 + y^2 - 4x + 6y - 3 = 0$.`,
          [R`$x^2 - 4x = (x - 2)^2 - 4$; $y^2 + 6y = (y + 3)^2 - 9$`, R`$(x - 2)^2 - 4 + (y + 3)^2 - 9 - 3 = 0$`, R`$(x - 2)^2 + (y + 3)^2 = 16$`, R`Canol $(2, -3)$, radiws $\sqrt{16} = 4$`],
          [R`$x^2 - 4x = (x - 2)^2 - 4$; $y^2 + 6y = (y + 3)^2 - 9$`, R`$(x - 2)^2 - 4 + (y + 3)^2 - 9 - 3 = 0$`, R`$(x - 2)^2 + (y + 3)^2 = 16$`, R`Centre $(2, -3)$, radius $\sqrt{16} = 4$`]),
        MC(R`Beth yw canol $(x + 1)^2 + (y - 5)^2 = 49$?`, R`What is the centre of $(x + 1)^2 + (y - 5)^2 = 49$?`,
          [[R`$(-1, 5)$`, R`$(-1, 5)$`], [R`$(1, -5)$`, R`$(1, -5)$`], [R`$(-1, 5)$, radiws $49$`, R`$(-1, 5)$, radius $49$`]],
          [R`Mae'r arwyddion yn newid: $(x - a)$ gydag $a = -1$. Y radiws yw $7$.`, R`The signs change: $(x - a)$ with $a = -1$. The radius is $7$.`])),
      P("Priodweddau cylchoedd", "Circle properties",
        T(R`Tair ffaith o geometreg TGAU sy'n ddefnyddiol iawn gyda chyfesurynnau:

1. **Mae tangiad yn berpendicwlar i'r radiws** yn y pwynt cyffwrdd. Felly, i ddarganfod tangiad: darganfyddwch raddiant y radiws, yna'r cilydd negatif.
2. **Mae'r hanerydd perpendicwlar i gord yn mynd drwy'r canol.**
3. **Mae'r ongl mewn hanner cylch yn ongl sgwâr** (os yw $AB$ yn ddiamedr, yna mae $\angle ACB = 90°$ ar gyfer unrhyw $C$ ar y cylch).`, R`Three facts from GCSE geometry that are very useful with coordinates:

1. **A tangent is perpendicular to the radius** at the point of contact. So, to find a tangent: find the gradient of the radius, then its negative reciprocal.
2. **The perpendicular bisector of a chord passes through the centre.**
3. **The angle in a semicircle is a right angle** (if $AB$ is a diameter, then $\angle ACB = 90°$ for any $C$ on the circle).`),
        EX(R`Darganfyddwch hafaliad y tangiad i $(x - 2)^2 + (y + 3)^2 = 25$ yn y pwynt $(5, 1)$.`, R`Find the equation of the tangent to $(x - 2)^2 + (y + 3)^2 = 25$ at the point $(5, 1)$.`,
          [R`Canol $(2, -3)$. Graddiant y radiws: $\dfrac{1 - (-3)}{5 - 2} = \dfrac{4}{3}$`, R`Tangiad: $m = -\dfrac{3}{4}$`, R`$y - 1 = -\tfrac{3}{4}(x - 5)$`, R`$4y - 4 = -3x + 15 \Rightarrow 3x + 4y - 19 = 0$`],
          [R`Centre $(2, -3)$. Gradient of the radius: $\dfrac{1 - (-3)}{5 - 2} = \dfrac{4}{3}$`, R`Tangent: $m = -\dfrac{3}{4}$`, R`$y - 1 = -\tfrac{3}{4}(x - 5)$`, R`$4y - 4 = -3x + 15 \Rightarrow 3x + 4y - 19 = 0$`]),
        T(R`**Llinell a chylch:** i ddarganfod lle mae llinell yn cyfarfod â chylch, amnewidiwch hafaliad y llinell yn hafaliad y cylch. Mae'r discriminant yn dweud a yw'n croesi ddwywaith ($> 0$), yn dangiad ($= 0$), neu'n methu ($< 0$), yn union fel yn y wers hafaliadau cydamserol.`, R`**A line and a circle:** to find where a line meets a circle, substitute the line's equation into the circle's equation. The discriminant tells you whether it crosses twice ($> 0$), is a tangent ($= 0$), or misses ($< 0$), just as in the simultaneous equations lesson.`),
        MC(R`Mae $AB$ yn ddiamedr cylch ac mae $C$ ar y cylch. Beth yw $\angle ACB$?`, R`$AB$ is a diameter of a circle and $C$ is on the circle. What is $\angle ACB$?`,
          [[R`$90°$`, R`$90°$`], [R`$180°$`, R`$180°$`], [R`$45°$`, R`$45°$`]],
          [R`Yr ongl mewn hanner cylch. Gallwch ei wirio drwy ddangos bod $m_{AC} \times m_{BC} = -1$.`, R`The angle in a semicircle. You can check it by showing $m_{AC} \times m_{BC} = -1$.`]))
    ] }
  });
})();
