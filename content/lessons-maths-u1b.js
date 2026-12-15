// Maths AS Unit 1 lessons (part 2): binomial, trigonometry, exponentials and logs, differentiation, integration, vectors.
// Lesson format v2: parts → steps. Written to start from GCSE. Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl || "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl || "y", 3, "start"]].concat(o.txt || []) });
  const ARROW = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
  const D = Math.PI / 180;

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= BINOMIAL EXPANSION =======================
    binomial: { parts: [
      P("Patrwm ehangu", "The pattern of expanding",
        T(R`Ar TGAU, rydych chi'n ehangu $(a + b)^2 = a^2 + 2ab + b^2$. Beth am $(a + b)^3$, $(a + b)^4$, neu $(a + b)^{10}$? Byddai lluosi braced wrth fraced yn cymryd am byth. Ond mae **patrwm**:

$$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$$
$$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$$

Sylwch: mae pŵer $a$ yn **lleihau** fesul un, mae pŵer $b$ yn **cynyddu** fesul un, ac mae'r pwerau bob amser yn adio i $n$. Mae'r **cyfernodau** ($1, 4, 6, 4, 1$) yn dod o **driongl Pascal**.`, R`At GCSE, you expand $(a + b)^2 = a^2 + 2ab + b^2$. What about $(a + b)^3$, $(a + b)^4$, or $(a + b)^{10}$? Multiplying bracket by bracket would take forever. But there is a **pattern**:

$$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$$
$$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$$

Notice: the power of $a$ **goes down** by one, the power of $b$ **goes up** by one, and the powers always add to $n$. The **coefficients** ($1, 4, 6, 4, 1$) come from **Pascal's triangle**.`),
        T(R`**Triongl Pascal:** mae pob rhif yn swm y ddau uwch ei ben.

| $n$ | cyfernodau |
|---|---|
| $1$ | $1 \quad 1$ |
| $2$ | $1 \quad 2 \quad 1$ |
| $3$ | $1 \quad 3 \quad 3 \quad 1$ |
| $4$ | $1 \quad 4 \quad 6 \quad 4 \quad 1$ |
| $5$ | $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$ |`, R`**Pascal's triangle:** each number is the sum of the two above it.

| $n$ | coefficients |
|---|---|
| $1$ | $1 \quad 1$ |
| $2$ | $1 \quad 2 \quad 1$ |
| $3$ | $1 \quad 3 \quad 3 \quad 1$ |
| $4$ | $1 \quad 4 \quad 6 \quad 4 \quad 1$ |
| $5$ | $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$ |`),
        MC(R`Pa res o driongl Pascal sy'n rhoi cyfernodau $(a + b)^5$?`, R`Which row of Pascal's triangle gives the coefficients of $(a + b)^5$?`,
          [[R`$1, 5, 10, 10, 5, 1$`, R`$1, 5, 10, 10, 5, 1$`], [R`$1, 4, 6, 4, 1$`, R`$1, 4, 6, 4, 1$`], [R`$1, 5, 5, 1$`, R`$1, 5, 5, 1$`]],
          [R`Mae gan $(a + b)^5$ chwe therm.`, R`$(a + b)^5$ has six terms.`])),
      P("Y nodiant $\\binom{n}{r}$", "The notation $\\binom{n}{r}$",
        T(R`Ar gyfer pwerau mawr, nid yw triongl Pascal yn ymarferol. Yn lle hynny, defnyddiwn
$$\dbinom{n}{r} = {}^nC_r = \dfrac{n!}{r!\,(n - r)!}$$
lle mae $n! = n \times (n - 1) \times \cdots \times 2 \times 1$ ("$n$ ffactoraidd"). Mae'r botwm $^nC_r$ ar eich cyfrifiannell. Er enghraifft, $\dbinom{5}{2} = \dfrac{5!}{2!\,3!} = \dfrac{120}{2 \times 6} = 10$, sef y trydydd rhif yn rhes $5$ triongl Pascal.

**Yr ehangiad binomaidd:**
$$(a + b)^n = a^n + \dbinom{n}{1}a^{n - 1}b + \dbinom{n}{2}a^{n - 2}b^2 + \cdots + b^n$$
Y **term cyffredinol** (y term gyda $b^r$) yw $\dbinom{n}{r}a^{n - r}b^r$.`, R`For large powers, Pascal's triangle isn't practical. Instead we use
$$\dbinom{n}{r} = {}^nC_r = \dfrac{n!}{r!\,(n - r)!}$$
where $n! = n \times (n - 1) \times \cdots \times 2 \times 1$ ("$n$ factorial"). The $^nC_r$ button is on your calculator. For example, $\dbinom{5}{2} = \dfrac{5!}{2!\,3!} = \dfrac{120}{2 \times 6} = 10$, the third number in row $5$ of Pascal's triangle.

**The binomial expansion:**
$$(a + b)^n = a^n + \dbinom{n}{1}a^{n - 1}b + \dbinom{n}{2}a^{n - 2}b^2 + \cdots + b^n$$
The **general term** (the term with $b^r$) is $\dbinom{n}{r}a^{n - r}b^r$.`,
          { key: [["Ffactoraidd", "Factorial", "$n! = n(n - 1)\\cdots 2 \\times 1$; $0! = 1$", "$n! = n(n - 1)\\cdots 2 \\times 1$; $0! = 1$"], ["Cyfernod binomaidd", "Binomial coefficient", "$\\binom{n}{r} = \\frac{n!}{r!(n - r)!}$", "$\\binom{n}{r} = \\frac{n!}{r!(n - r)!}$"]] }),
        EX(R`Ehangwch $(1 + 2x)^4$ yn llawn.`, R`Expand $(1 + 2x)^4$ fully.`,
          [R`Cyfernodau $1, 4, 6, 4, 1$; $a = 1$, $b = 2x$`, R`$1 + 4(2x) + 6(2x)^2 + 4(2x)^3 + (2x)^4$`, R`**Gofal:** mae $(2x)^2 = 4x^2$, nid $2x^2$`, R`$= 1 + 8x + 24x^2 + 32x^3 + 16x^4$`],
          [R`Coefficients $1, 4, 6, 4, 1$; $a = 1$, $b = 2x$`, R`$1 + 4(2x) + 6(2x)^2 + 4(2x)^3 + (2x)^4$`, R`**Careful:** $(2x)^2 = 4x^2$, not $2x^2$`, R`$= 1 + 8x + 24x^2 + 32x^3 + 16x^4$`]),
        EX(R`Darganfyddwch gyfernod $x^3$ yn ehangiad $(3 - x)^7$.`, R`Find the coefficient of $x^3$ in the expansion of $(3 - x)^7$.`,
          [R`Term gydag $x^3$: $\dbinom{7}{3}(3)^4(-x)^3$`, R`$= 35 \times 81 \times (-1)x^3$`, R`Cyfernod $= -2835$`],
          [R`Term with $x^3$: $\dbinom{7}{3}(3)^4(-x)^3$`, R`$= 35 \times 81 \times (-1)x^3$`, R`Coefficient $= -2835$`]),
        MC(R`Beth yw $\dbinom{6}{2}$?`, R`What is $\dbinom{6}{2}$?`,
          [[R`$15$`, R`$15$`], [R`$12$`, R`$12$`], [R`$30$`, R`$30$`]],
          [R`$\dfrac{6 \times 5}{2 \times 1} = 15$.`, R`$\dfrac{6 \times 5}{2 \times 1} = 15$.`])),
      P("Defnyddio'r ehangiad", "Using the expansion",
        T(R`Mae'r ehangiad yn ddefnyddiol ar gyfer **amcangyfrif**. Os yw $x$ yn fach, mae $x^2$, $x^3$ yn llai fyth, felly mae'r ychydig dermau cyntaf yn rhoi brasamcan da. Er enghraifft, $1.02^{10}$: rhowch $x = 0.02$ yn $(1 + x)^{10} \approx 1 + 10x + 45x^2$.

Gallwch hefyd **ddarganfod cysonyn anhysbys** o gyfernod a roddir: ysgrifennwch y term, gosodwch ef yn hafal i'r gwerth, a datryswch.`, R`The expansion is useful for **estimating**. If $x$ is small, $x^2$, $x^3$ are even smaller, so the first few terms give a good approximation. For example, $1.02^{10}$: put $x = 0.02$ into $(1 + x)^{10} \approx 1 + 10x + 45x^2$.

You can also **find an unknown constant** from a given coefficient: write the term, set it equal to the value, and solve.`),
        EX(R`Amcangyfrifwch $1.02^{10}$ gan ddefnyddio tri therm cyntaf $(1 + x)^{10}$.`, R`Estimate $1.02^{10}$ using the first three terms of $(1 + x)^{10}$.`,
          [R`$(1 + x)^{10} \approx 1 + 10x + 45x^2$`, R`$x = 0.02$: $1 + 0.2 + 45(0.0004) = 1 + 0.2 + 0.018$`, R`$\approx 1.218$ (gwir werth $1.2190$)`],
          [R`$(1 + x)^{10} \approx 1 + 10x + 45x^2$`, R`$x = 0.02$: $1 + 0.2 + 45(0.0004) = 1 + 0.2 + 0.018$`, R`$\approx 1.218$ (true value $1.2190$)`]),
        EX(R`Cyfernod $x^2$ yn $(1 + kx)^6$ yw $60$. Darganfyddwch werthoedd posibl $k$.`, R`The coefficient of $x^2$ in $(1 + kx)^6$ is $60$. Find the possible values of $k$.`,
          [R`Term $x^2$: $\dbinom{6}{2}(kx)^2 = 15k^2x^2$`, R`$15k^2 = 60 \Rightarrow k^2 = 4$`, R`$k = 2$ neu $k = -2$`],
          [R`$x^2$ term: $\dbinom{6}{2}(kx)^2 = 15k^2x^2$`, R`$15k^2 = 60 \Rightarrow k^2 = 4$`, R`$k = 2$ or $k = -2$`]),
        MC(R`Beth yw'r term cyntaf yn ehangiad $(2 + x)^5$?`, R`What is the first term in the expansion of $(2 + x)^5$?`,
          [[R`$32$`, R`$32$`], [R`$2$`, R`$2$`], [R`$10$`, R`$10$`]],
          [R`$2^5 = 32$. Peidiwch ag anghofio codi'r rhif i'r pŵer.`, R`$2^5 = 32$. Don't forget to raise the number to the power.`]))
    ] },

    // ======================= TRIGONOMETRY =======================
    trig1: { parts: [
      P("Rheol sin a rheol cosin", "The sine rule and the cosine rule",
        T(R`Mae SOHCAHTOA yn gweithio ar gyfer trionglau **ongl sgwâr** yn unig. Ar gyfer **unrhyw** driongl, labelwch yr ochrau'n $a$, $b$, $c$, gyda phob ochr **gyferbyn** â'r ongl o'r un llythyren ($A$, $B$, $C$).

**Rheol sin** (pan mae gennych chi ochr a'i hongl gyferbyn):
$$\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$$

**Rheol cosin** (dwy ochr a'r ongl rhyngddynt, neu dair ochr):
$$a^2 = b^2 + c^2 - 2bc\cos A$$
Os yw $A = 90°$, mae $\cos A = 0$ ac rydyn ni'n cael Pythagoras yn ôl.`, R`SOHCAHTOA only works for **right-angled** triangles. For **any** triangle, label the sides $a$, $b$, $c$, with each side **opposite** the angle of the same letter ($A$, $B$, $C$).

**Sine rule** (when you have a side and its opposite angle):
$$\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$$

**Cosine rule** (two sides and the angle between them, or three sides):
$$a^2 = b^2 + c^2 - 2bc\cos A$$
If $A = 90°$, $\cos A = 0$ and we get Pythagoras back.`,
          { g: { x: [-0.5, 7.5], y: [-0.8, 4.6], equal: 1, axes: 0, fixed: 1, polys: [[[[0, 0], [7, 0], [2.4, 4]], 0, 0.12]], txt: [[-0.25, -0.35, "A", 9], [7.25, -0.35, "B", 9], [2.4, 4.35, "C", 9], [3.5, -0.45, "c", 1], [5.1, 2.2, "a", 1], [0.9, 2.2, "b", 1]], cap: [R`Mae pob ochr gyferbyn â'i hongl: $a$ gyferbyn ag $A$.`, R`Each side is opposite its angle: $a$ opposite $A$.`] } }),
        EX(R`Yn y triongl $ABC$, $b = 8$ cm, $c = 11$ cm ac $A = 52°$. Darganfyddwch $a$.`, R`In triangle $ABC$, $b = 8$ cm, $c = 11$ cm and $A = 52°$. Find $a$.`,
          [R`Dwy ochr a'r ongl rhyngddynt: rheol cosin`, R`$a^2 = 8^2 + 11^2 - 2(8)(11)\cos 52°$`, R`$a^2 = 64 + 121 - 176(0.6157) = 76.64$`, R`$a = 8.75$ cm (3 ff.y.)`],
          [R`Two sides and the angle between: cosine rule`, R`$a^2 = 8^2 + 11^2 - 2(8)(11)\cos 52°$`, R`$a^2 = 64 + 121 - 176(0.6157) = 76.64$`, R`$a = 8.75$ cm (3 s.f.)`]),
        EX(R`Yn y triongl $PQR$, $p = 9$, $P = 40°$ a $Q = 75°$. Darganfyddwch $q$.`, R`In triangle $PQR$, $p = 9$, $P = 40°$ and $Q = 75°$. Find $q$.`,
          [R`Ochr a'i hongl gyferbyn: rheol sin`, R`$\dfrac{q}{\sin 75°} = \dfrac{9}{\sin 40°}$`, R`$q = \dfrac{9\sin 75°}{\sin 40°} = 13.5$ (3 ff.y.)`],
          [R`A side and its opposite angle: sine rule`, R`$\dfrac{q}{\sin 75°} = \dfrac{9}{\sin 40°}$`, R`$q = \dfrac{9\sin 75°}{\sin 40°} = 13.5$ (3 s.f.)`]),
        MC(R`Rydych chi'n gwybod y tair ochr. Pa reol sy'n rhoi ongl?`, R`You know all three sides. Which rule gives an angle?`,
          [["Rheol cosin (wedi'i haildrefnu)", "The cosine rule (rearranged)"], ["Rheol sin", "The sine rule"], ["SOHCAHTOA", "SOHCAHTOA"]],
          [R`$\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}$.`, R`$\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}$.`])),
      P("Arwynebedd a'r achos amwys", "Area and the ambiguous case",
        T(R`**Arwynebedd** unrhyw driongl, gyda dwy ochr a'r ongl rhyngddynt:
$$\text{Arwynebedd} = \tfrac{1}{2}ab\sin C$$
(Dyma $\tfrac{1}{2} \times$ sail $\times$ uchder, gydag uchder $= b\sin C$.)

**Yr achos amwys:** wrth ddefnyddio'r rheol sin i ddarganfod **ongl**, cofiwch fod $\sin\theta = \sin(180° - \theta)$. Felly gall fod **dwy** ongl bosibl, e.e. $\sin B = 0.8$ yn rhoi $B = 53.1°$ **neu** $126.9°$. Gwiriwch a yw'r ail ongl yn gadael lle i'r drydedd ongl (cyfanswm $< 180°$).`, R`The **area** of any triangle, with two sides and the angle between them:
$$\text{Area} = \tfrac{1}{2}ab\sin C$$
(This is $\tfrac{1}{2} \times$ base $\times$ height, with height $= b\sin C$.)

**The ambiguous case:** when using the sine rule to find an **angle**, remember that $\sin\theta = \sin(180° - \theta)$. So there can be **two** possible angles, e.g. $\sin B = 0.8$ gives $B = 53.1°$ **or** $126.9°$. Check whether the second angle leaves room for the third angle (total $< 180°$).`),
        EX(R`Darganfyddwch arwynebedd triongl gydag ochrau $7$ cm a $10$ cm a'r ongl rhyngddynt yn $35°$.`, R`Find the area of a triangle with sides $7$ cm and $10$ cm and the angle between them $35°$.`,
          [R`$\tfrac{1}{2}(7)(10)\sin 35°$`, R`$= 35 \times 0.5736 = 20.1$ cm$^2$ (3 ff.y.)`],
          [R`$\tfrac{1}{2}(7)(10)\sin 35°$`, R`$= 35 \times 0.5736 = 20.1$ cm$^2$ (3 s.f.)`]),
        MC(R`Mae $\sin B = 0.5$. Pa onglau sy'n bosibl ar gyfer $B$ mewn triongl?`, R`$\sin B = 0.5$. Which angles are possible for $B$ in a triangle?`,
          [[R`$30°$ neu $150°$`, R`$30°$ or $150°$`], [R`$30°$ yn unig`, R`$30°$ only`], [R`$30°$ neu $60°$`, R`$30°$ or $60°$`]],
          [R`$\sin 150° = \sin 30° = 0.5$.`, R`$\sin 150° = \sin 30° = 0.5$.`])),
      P("Graffiau trig a gwerthoedd union", "Trig graphs and exact values",
        T(R`Mae $\sin x$, $\cos x$ a $\tan x$ wedi'u diffinio ar gyfer **unrhyw** ongl, nid dim ond rhwng $0°$ a $90°$. Mae eu graffiau'n **gyfnodol** (yn ailadrodd):
- $y = \sin x$ a $y = \cos x$: cyfnod $360°$, gwerthoedd rhwng $-1$ ac $1$.
- $y = \tan x$: cyfnod $180°$, asymptotau ar $90°$, $270°$, ...

Mae angen gwybod y **gwerthoedd union** hyn (o drionglau $45$-$45$-$90$ a $30$-$60$-$90$):

| | $0°$ | $30°$ | $45°$ | $60°$ | $90°$ |
|---|---|---|---|---|---|
| $\sin$ | $0$ | $\tfrac{1}{2}$ | $\tfrac{\sqrt{2}}{2}$ | $\tfrac{\sqrt{3}}{2}$ | $1$ |
| $\cos$ | $1$ | $\tfrac{\sqrt{3}}{2}$ | $\tfrac{\sqrt{2}}{2}$ | $\tfrac{1}{2}$ | $0$ |
| $\tan$ | $0$ | $\tfrac{1}{\sqrt{3}}$ | $1$ | $\sqrt{3}$ | — |`, R`$\sin x$, $\cos x$ and $\tan x$ are defined for **any** angle, not just between $0°$ and $90°$. Their graphs are **periodic** (they repeat):
- $y = \sin x$ and $y = \cos x$: period $360°$, values between $-1$ and $1$.
- $y = \tan x$: period $180°$, asymptotes at $90°$, $270°$, ...

You need to know these **exact values** (from $45$-$45$-$90$ and $30$-$60$-$90$ triangles):

| | $0°$ | $30°$ | $45°$ | $60°$ | $90°$ |
|---|---|---|---|---|---|
| $\sin$ | $0$ | $\tfrac{1}{2}$ | $\tfrac{\sqrt{2}}{2}$ | $\tfrac{\sqrt{3}}{2}$ | $1$ |
| $\cos$ | $1$ | $\tfrac{\sqrt{3}}{2}$ | $\tfrac{\sqrt{2}}{2}$ | $\tfrac{1}{2}$ | $0$ |
| $\tan$ | $0$ | $\tfrac{1}{\sqrt{3}}$ | $1$ | $\sqrt{3}$ | — |`,
          { g: AX({ x: [0, 370], y: [-1.4, 1.4], xt: 90, yt: 0.5, xl: "x / °", fns: [{ f: (x) => Math.sin(x * D), c: 0, to: 360 }, { f: (x) => Math.cos(x * D), c: 1, to: 360, dash: 1 }], txt: [[100, 1.15, "sin x", 0], [330, 1.15, "cos x", 1]], cap: [R`$y = \sin x$ a $y = \cos x$: yr un siâp, gyda $\cos$ wedi'i symud $90°$ i'r chwith.`, R`$y = \sin x$ and $y = \cos x$: the same shape, with $\cos$ shifted $90°$ to the left.`] }) }),
        MC(R`Beth yw gwerth union $\cos 30°$?`, R`What is the exact value of $\cos 30°$?`,
          [[R`$\dfrac{\sqrt{3}}{2}$`, R`$\dfrac{\sqrt{3}}{2}$`], [R`$\dfrac{1}{2}$`, R`$\dfrac{1}{2}$`], [R`$\dfrac{\sqrt{2}}{2}$`, R`$\dfrac{\sqrt{2}}{2}$`]],
          [R`O driongl hafalochrog ochr $2$ wedi'i hollti: ochr agos $\sqrt{3}$, hypotenws $2$.`, R`From an equilateral triangle of side $2$ split in half: adjacent $\sqrt{3}$, hypotenuse $2$.`])),
      P("Unfathiannau a hafaliadau", "Identities and equations",
        T(R`Dau **unfathiant** (yn wir ar gyfer **pob** ongl):
$$\tan\theta \equiv \dfrac{\sin\theta}{\cos\theta} \qquad \sin^2\theta + \cos^2\theta \equiv 1$$
Daw'r ail o Pythagoras mewn cylch radiws $1$.

**Datrys hafaliadau trig** mewn amrediad (e.e. $0° \le x \le 360°$):
1. Darganfyddwch y gwerth cyntaf gyda'r cyfrifiannell ($\sin^{-1}$ ac ati).
2. Defnyddiwch gymesuredd y graff i ddarganfod y lleill:
   - $\sin x = k$: $x$ a $180° - x$
   - $\cos x = k$: $x$ a $360° - x$
   - $\tan x = k$: $x$ ac $x + 180°$
3. Os oes ongl fel $2x$, newidiwch yr amrediad yn gyntaf ($0° \le 2x \le 720°$).`, R`Two **identities** (true for **every** angle):
$$\tan\theta \equiv \dfrac{\sin\theta}{\cos\theta} \qquad \sin^2\theta + \cos^2\theta \equiv 1$$
The second comes from Pythagoras in a circle of radius $1$.

**Solving trig equations** in a range (e.g. $0° \le x \le 360°$):
1. Find the first value with the calculator ($\sin^{-1}$ etc.).
2. Use the symmetry of the graph to find the others:
   - $\sin x = k$: $x$ and $180° - x$
   - $\cos x = k$: $x$ and $360° - x$
   - $\tan x = k$: $x$ and $x + 180°$
3. If there is an angle like $2x$, change the range first ($0° \le 2x \le 720°$).`),
        EX(R`Datryswch $2\sin^2 x + \cos x = 1$ ar gyfer $0° \le x \le 360°$.`, R`Solve $2\sin^2 x + \cos x = 1$ for $0° \le x \le 360°$.`,
          [R`Defnyddiwch $\sin^2 x = 1 - \cos^2 x$: $2 - 2\cos^2 x + \cos x = 1$`, R`$2\cos^2 x - \cos x - 1 = 0 \Rightarrow (2\cos x + 1)(\cos x - 1) = 0$`, R`$\cos x = 1$: $x = 0°, 360°$`, R`$\cos x = -\tfrac{1}{2}$: $x = 120°, 240°$`],
          [R`Use $\sin^2 x = 1 - \cos^2 x$: $2 - 2\cos^2 x + \cos x = 1$`, R`$2\cos^2 x - \cos x - 1 = 0 \Rightarrow (2\cos x + 1)(\cos x - 1) = 0$`, R`$\cos x = 1$: $x = 0°, 360°$`, R`$\cos x = -\tfrac{1}{2}$: $x = 120°, 240°$`]),
        EX(R`Datryswch $\tan 2x = 1$ ar gyfer $0° \le x \le 180°$.`, R`Solve $\tan 2x = 1$ for $0° \le x \le 180°$.`,
          [R`Amrediad newydd: $0° \le 2x \le 360°$`, R`$2x = 45°$ neu $45° + 180° = 225°$`, R`$x = 22.5°$ neu $112.5°$`],
          [R`New range: $0° \le 2x \le 360°$`, R`$2x = 45°$ or $45° + 180° = 225°$`, R`$x = 22.5°$ or $112.5°$`]),
        MC(R`Datryswch $\sin x = 0.6$ yn $0° \le x \le 360°$. Mae $\sin^{-1} 0.6 = 36.9°$. Beth yw'r ateb arall?`, R`Solve $\sin x = 0.6$ in $0° \le x \le 360°$. $\sin^{-1} 0.6 = 36.9°$. What is the other answer?`,
          [[R`$143.1°$`, R`$143.1°$`], [R`$323.1°$`, R`$323.1°$`], [R`$216.9°$`, R`$216.9°$`]],
          [R`$180° - 36.9° = 143.1°$ (mae $\sin$ yn bositif yn y pedrantau cyntaf a'r ail).`, R`$180° - 36.9° = 143.1°$ ($\sin$ is positive in the first and second quadrants).`]))
    ] },

    // ======================= EXPONENTIALS AND LOGARITHMS =======================
    explog: { parts: [
      P("Ffwythiannau esbonyddol", "Exponential functions",
        T(R`Mewn ffwythiant **esbonyddol**, mae'r newidyn yn y **pŵer**: $y = a^x$ (gydag $a > 0$). Mae'n tyfu'n gyflym iawn: bob tro mae $x$ yn cynyddu $1$, mae $y$ yn cael ei **luosi** ag $a$ (o'i gymharu â llinell, lle rydych chi'n **adio**).

Nodweddion $y = a^x$ (ar gyfer $a > 1$):
- yn mynd drwy $(0, 1)$ bob amser, gan fod $a^0 = 1$;
- bob amser yn bositif: asymptot $y = 0$;
- yn cynyddu'n gyflymach ac yn gyflymach.

Ar gyfer $0 < a < 1$ (e.e. $\left(\tfrac{1}{2}\right)^x$), mae'n **lleihau**: dadfeiliad esbonyddol.`, R`In an **exponential** function, the variable is in the **power**: $y = a^x$ (with $a > 0$). It grows very fast: each time $x$ increases by $1$, $y$ is **multiplied** by $a$ (compared to a line, where you **add**).

Features of $y = a^x$ (for $a > 1$):
- always passes through $(0, 1)$, because $a^0 = 1$;
- always positive: asymptote $y = 0$;
- increases faster and faster.

For $0 < a < 1$ (e.g. $\left(\tfrac{1}{2}\right)^x$), it **decreases**: exponential decay.`),
        T(R`**Y rhif $e$:** mae $e \approx 2.718$ yn arbennig. Graddiant $y = e^x$ yw **$e^x$ ei hun** ym mhob pwynt. Dyna pam mae $e$ yn ymddangos ym mhobman mewn twf a dadfeiliad naturiol (poblogaethau, ymbelydredd, oeri). Mae $y = e^{kx}$ yn tyfu os $k > 0$ ac yn dadfeilio os $k < 0$.`, R`**The number $e$:** $e \approx 2.718$ is special. The gradient of $y = e^x$ is **$e^x$ itself** at every point. That is why $e$ appears everywhere in natural growth and decay (populations, radioactivity, cooling). $y = e^{kx}$ grows if $k > 0$ and decays if $k < 0$.`,
          { g: AX({ x: [-3, 5], y: [-3, 5], equal: 1, xt: 1, yt: 1, fns: [{ f: Math.exp, c: 0, to: 1.65 }, { f: (x) => x > 0.04 ? Math.log(x) : NaN, c: 1 }, { f: (x) => x, c: 3, dash: 1 }], pts: [[0, 1, "(0, 1)", 0], [1, 0, "(1, 0)", 1]], txt: [[1.2, 4.2, "eˣ", 0], [4.2, 1.7, "ln x", 1]], cap: [R`$y = e^x$ (lliw) a $y = \ln x$ (coch): adlewyrchiadau o'i gilydd yn $y = x$.`, R`$y = e^x$ (colour) and $y = \ln x$ (red): reflections of each other in $y = x$.`] }) }),
        MC(R`Pa bwynt sydd ar bob graff $y = a^x$?`, R`Which point is on every graph $y = a^x$?`,
          [[R`$(0, 1)$`, R`$(0, 1)$`], [R`$(1, 0)$`, R`$(1, 0)$`], [R`$(0, 0)$`, R`$(0, 0)$`]],
          [R`$a^0 = 1$.`, R`$a^0 = 1$.`])),
      P("Logarithmau", "Logarithms",
        T(R`Mae **logarithm** yn ateb y cwestiwn: "i ba bŵer ydw i'n codi $a$ i gael $x$?"
$$\log_a x = y \iff a^y = x$$
Er enghraifft, $\log_2 8 = 3$ gan fod $2^3 = 8$. Mae log yn **dadwneud** esbonyddol.

- $\log_{10}$ yw'r botwm "log" ar y cyfrifiannell.
- $\log_e x$ yw'r **logarithm naturiol**, ysgrifennwch $\ln x$.
- Gan fod $\ln$ ac $e^x$ yn wrthdroadau: $\ln(e^x) = x$ ac $e^{\ln x} = x$.`, R`A **logarithm** answers the question: "what power do I raise $a$ to, to get $x$?"
$$\log_a x = y \iff a^y = x$$
For example, $\log_2 8 = 3$ because $2^3 = 8$. A log **undoes** an exponential.

- $\log_{10}$ is the "log" button on the calculator.
- $\log_e x$ is the **natural logarithm**, written $\ln x$.
- Since $\ln$ and $e^x$ are inverses: $\ln(e^x) = x$ and $e^{\ln x} = x$.`),
        T(R`**Deddfau logiau** (yn dod o ddeddfau indecsau):
$$\begin{gathered}\log a + \log b = \log(ab) \qquad \log a - \log b = \log\dfrac{a}{b} \\ k\log a = \log a^k\end{gathered}$$
Hefyd: $\log_a a = 1$ a $\log_a 1 = 0$.

**Gofal:** nid oes rheol ar gyfer $\log(a + b)$.`, R`**Laws of logs** (they come from the laws of indices):
$$\begin{gathered}\log a + \log b = \log(ab) \qquad \log a - \log b = \log\dfrac{a}{b} \\ k\log a = \log a^k\end{gathered}$$
Also: $\log_a a = 1$ and $\log_a 1 = 0$.

**Careful:** there is no rule for $\log(a + b)$.`,
          { key: [["Logarithm", "Logarithm", "$\\log_a x$: y pŵer sydd ei angen ar $a$ i wneud $x$", "$\\log_a x$: the power $a$ needs to make $x$"], ["Logarithm naturiol", "Natural logarithm", "$\\ln x = \\log_e x$", "$\\ln x = \\log_e x$"]] }),
        EX(R`Ysgrifennwch $2\log 3 + \log 4 - \log 6$ fel un logarithm.`, R`Write $2\log 3 + \log 4 - \log 6$ as a single logarithm.`,
          [R`$2\log 3 = \log 9$`, R`$\log 9 + \log 4 = \log 36$`, R`$\log 36 - \log 6 = \log 6$`],
          [R`$2\log 3 = \log 9$`, R`$\log 9 + \log 4 = \log 36$`, R`$\log 36 - \log 6 = \log 6$`]),
        MC(R`Beth yw $\log_3 81$?`, R`What is $\log_3 81$?`,
          [[R`$4$`, R`$4$`], [R`$27$`, R`$27$`], [R`$3$`, R`$3$`]],
          [R`$3^4 = 81$.`, R`$3^4 = 81$.`])),
      P("Datrys hafaliadau", "Solving equations",
        T(R`**Pŵer anhysbys:** cymerwch logiau ar y ddwy ochr, yna defnyddiwch $\log a^x = x\log a$ i ddod â'r $x$ i lawr.

**$e$ yn y pŵer:** cymerwch $\ln$ ar y ddwy ochr.

**Hafaliadau gyda logiau:** cyfunwch y logiau yn un log, yna trowch yn ffurf esbonyddol. **Gwiriwch** bob ateb: ni allwch gymryd log o rif negatif neu sero.`, R`**Unknown power:** take logs of both sides, then use $\log a^x = x\log a$ to bring the $x$ down.

**$e$ in the power:** take $\ln$ of both sides.

**Equations with logs:** combine the logs into one log, then change to exponential form. **Check** every answer: you can't take the log of a negative number or zero.`),
        EX(R`Datryswch $5^{2x - 1} = 40$.`, R`Solve $5^{2x - 1} = 40$.`,
          [R`$(2x - 1)\log 5 = \log 40$`, R`$2x - 1 = \dfrac{\log 40}{\log 5} = 2.292$`, R`$x = 1.65$ (3 ff.y.)`],
          [R`$(2x - 1)\log 5 = \log 40$`, R`$2x - 1 = \dfrac{\log 40}{\log 5} = 2.292$`, R`$x = 1.65$ (3 s.f.)`]),
        EX(R`Datryswch $3e^{0.4t} = 15$.`, R`Solve $3e^{0.4t} = 15$.`,
          [R`$e^{0.4t} = 5$`, R`$0.4t = \ln 5$`, R`$t = \dfrac{\ln 5}{0.4} = 4.02$ (3 ff.y.)`],
          [R`$e^{0.4t} = 5$`, R`$0.4t = \ln 5$`, R`$t = \dfrac{\ln 5}{0.4} = 4.02$ (3 s.f.)`]),
        EX(R`Datryswch $\log_2 x + \log_2(x - 2) = 3$.`, R`Solve $\log_2 x + \log_2(x - 2) = 3$.`,
          [R`$\log_2[x(x - 2)] = 3 \Rightarrow x(x - 2) = 2^3 = 8$`, R`$x^2 - 2x - 8 = 0 \Rightarrow (x - 4)(x + 2) = 0$`, R`$x = -2$ yn amhosibl ($\log_2(-2)$ heb ei ddiffinio), felly $x = 4$`],
          [R`$\log_2[x(x - 2)] = 3 \Rightarrow x(x - 2) = 2^3 = 8$`, R`$x^2 - 2x - 8 = 0 \Rightarrow (x - 4)(x + 2) = 0$`, R`$x = -2$ is impossible ($\log_2(-2)$ is undefined), so $x = 4$`]),
        MC(R`Beth yw'r cam cyntaf i ddatrys $e^{3x} = 7$?`, R`What is the first step to solve $e^{3x} = 7$?`,
          [[R`Cymryd $\ln$: $3x = \ln 7$`, R`Take $\ln$: $3x = \ln 7$`], [R`Rhannu â $3$`, R`Divide by $3$`], [R`Cymryd isradd ciwb`, R`Take a cube root`]],
          [R`Mae $\ln$ yn dadwneud $e$.`, R`$\ln$ undoes $e$.`])),
      P("Modelu ac graffiau log", "Modelling and log graphs",
        T(R`**Modelau esbonyddol:** $P = P_0e^{kt}$, lle $P_0$ yw'r gwerth cychwynnol (pan $t = 0$) a $k$ yw'r gyfradd. I ddarganfod $k$ o ddata, amnewidiwch werth arall a datrys gyda $\ln$.

**Troi cromliniau'n llinellau:** os $y = ax^n$, cymerwch logiau:
$$\log y = \log a + n\log x$$
Felly mae graff $\log y$ yn erbyn $\log x$ yn **llinell syth**, gyda graddiant $n$ a rhyngdoriad $\log a$.

Os $y = ab^x$: $\log y = \log a + x\log b$, felly mae $\log y$ yn erbyn $x$ yn llinell syth, gyda graddiant $\log b$.`, R`**Exponential models:** $P = P_0e^{kt}$, where $P_0$ is the starting value (when $t = 0$) and $k$ is the rate. To find $k$ from data, substitute another value and solve using $\ln$.

**Turning curves into lines:** if $y = ax^n$, take logs:
$$\log y = \log a + n\log x$$
So a graph of $\log y$ against $\log x$ is a **straight line**, with gradient $n$ and intercept $\log a$.

If $y = ab^x$: $\log y = \log a + x\log b$, so $\log y$ against $x$ is a straight line, with gradient $\log b$.`),
        EX(R`Mae poblogaeth bacteria yn $P = 200e^{kt}$. Ar ôl $3$ awr, $P = 1000$. Darganfyddwch $k$.`, R`A bacteria population is $P = 200e^{kt}$. After $3$ hours, $P = 1000$. Find $k$.`,
          [R`$1000 = 200e^{3k} \Rightarrow e^{3k} = 5$`, R`$3k = \ln 5$`, R`$k = \dfrac{\ln 5}{3} = 0.536$ (3 ff.y.)`],
          [R`$1000 = 200e^{3k} \Rightarrow e^{3k} = 5$`, R`$3k = \ln 5$`, R`$k = \dfrac{\ln 5}{3} = 0.536$ (3 s.f.)`]),
        MC(R`Mae data'n dilyn $y = ax^n$. Pa graff fydd yn llinell syth?`, R`Data follow $y = ax^n$. Which graph will be a straight line?`,
          [[R`$\log y$ yn erbyn $\log x$`, R`$\log y$ against $\log x$`], [R`$\log y$ yn erbyn $x$`, R`$\log y$ against $x$`], [R`$y$ yn erbyn $x$`, R`$y$ against $x$`]],
          [R`$\log y = n\log x + \log a$: ffurf $Y = mX + c$.`, R`$\log y = n\log x + \log a$: the form $Y = mX + c$.`]))
    ] },

    // ======================= DIFFERENTIATION =======================
    differentiation: { parts: [
      P("Graddiant cromlin", "The gradient of a curve",
        T(R`Mae gan linell syth un graddiant. Ond mae graddiant **cromlin** yn newid: mae $y = x^2$ yn serth ar $x = 3$ ac yn wastad ar $x = 0$. Graddiant cromlin mewn pwynt yw graddiant y **tangiad** yno (y llinell sy'n cyffwrdd â'r gromlin heb ei chroesi).

**Differu** yw'r broses o ddarganfod fformiwla ar gyfer y graddiant. Ysgrifennwn y graddiant fel $\dfrac{dy}{dx}$ neu $f'(x)$ ("f dash").`, R`A straight line has one gradient. But the gradient of a **curve** changes: $y = x^2$ is steep at $x = 3$ and flat at $x = 0$. The gradient of a curve at a point is the gradient of the **tangent** there (the line that touches the curve without crossing it).

**Differentiation** is the process of finding a formula for the gradient. We write the gradient as $\dfrac{dy}{dx}$ or $f'(x)$ ("f dash").`,
          { g: AX({ x: [-1, 3.2], y: [-1.5, 6], xt: 1, yt: 1, fns: [{ f: (x) => x * x, c: 0 }, { f: (x) => 2 * x - 1, c: 1, from: -0.3, to: 3 }], pts: [[1, 1, "(1, 1)", 1]], cap: [R`Y tangiad i $y = x^2$ yn $(1, 1)$ sydd â graddiant $2$.`, R`The tangent to $y = x^2$ at $(1, 1)$ has gradient $2$.`] }) }),
        T(R`**O egwyddorion cyntaf:** cymerwch ddau bwynt agos ar y gromlin, $x$ ac $x + h$. Graddiant y cord yw $\dfrac{f(x + h) - f(x)}{h}$. Wrth i $h$ fynd yn llai ac yn llai, mae'r cord yn troi'n dangiad:
$$f'(x) = \lim_{h \to 0} \dfrac{f(x + h) - f(x)}{h}$$`, R`**From first principles:** take two close points on the curve, $x$ and $x + h$. The gradient of the chord is $\dfrac{f(x + h) - f(x)}{h}$. As $h$ gets smaller and smaller, the chord becomes the tangent:
$$f'(x) = \lim_{h \to 0} \dfrac{f(x + h) - f(x)}{h}$$`),
        EX(R`Differwch $f(x) = x^2$ o egwyddorion cyntaf.`, R`Differentiate $f(x) = x^2$ from first principles.`,
          [R`$\dfrac{(x + h)^2 - x^2}{h} = \dfrac{x^2 + 2xh + h^2 - x^2}{h}$`, R`$= \dfrac{2xh + h^2}{h} = 2x + h$`, R`Wrth i $h \to 0$: $f'(x) = 2x$`],
          [R`$\dfrac{(x + h)^2 - x^2}{h} = \dfrac{x^2 + 2xh + h^2 - x^2}{h}$`, R`$= \dfrac{2xh + h^2}{h} = 2x + h$`, R`As $h \to 0$: $f'(x) = 2x$`]),
        MC(R`Mae $f'(x) = 2x$ ar gyfer $y = x^2$. Beth yw'r graddiant yn $(3, 9)$?`, R`$f'(x) = 2x$ for $y = x^2$. What is the gradient at $(3, 9)$?`,
          [[R`$6$`, R`$6$`], [R`$9$`, R`$9$`], [R`$3$`, R`$3$`]],
          [R`Rhowch $x = 3$ yn $2x$.`, R`Put $x = 3$ into $2x$.`])),
      P("Y rheol pŵer", "The power rule",
        T(R`Mae'r un dull yn rhoi rheol gyffredinol:
$$y = x^n \Rightarrow \dfrac{dy}{dx} = nx^{n - 1}$$
"**Lluoswch â'r pŵer, yna tynnwch un o'r pŵer.**" Mae hyn yn gweithio ar gyfer **unrhyw** bŵer: negatif, ffracsiwn ...

Rheolau eraill:
- Mae cysonyn sy'n lluosi'n aros: $\dfrac{d}{dx}(5x^3) = 15x^2$.
- Differwch bob term ar wahân mewn swm.
- Mae cysonyn ar ei ben ei hun yn differu i **sero** (llinell lorweddol).

**Cyn differu**, ysgrifennwch bopeth fel pwerau o $x$: $\sqrt{x} = x^{\frac{1}{2}}$, $\dfrac{1}{x^2} = x^{-2}$.`, R`The same method gives a general rule:
$$y = x^n \Rightarrow \dfrac{dy}{dx} = nx^{n - 1}$$
"**Multiply by the power, then take one off the power.**" This works for **any** power: negative, fraction ...

Other rules:
- A multiplying constant stays: $\dfrac{d}{dx}(5x^3) = 15x^2$.
- Differentiate each term of a sum separately.
- A constant on its own differentiates to **zero** (a horizontal line).

**Before differentiating**, write everything as powers of $x$: $\sqrt{x} = x^{\frac{1}{2}}$, $\dfrac{1}{x^2} = x^{-2}$.`),
        EX(R`Differwch $y = 4x^3 - \dfrac{2}{x} + 6\sqrt{x} - 7$.`, R`Differentiate $y = 4x^3 - \dfrac{2}{x} + 6\sqrt{x} - 7$.`,
          [R`Ailysgrifennu: $y = 4x^3 - 2x^{-1} + 6x^{\frac{1}{2}} - 7$`, R`$\dfrac{dy}{dx} = 12x^2 + 2x^{-2} + 3x^{-\frac{1}{2}}$`, R`$= 12x^2 + \dfrac{2}{x^2} + \dfrac{3}{\sqrt{x}}$`],
          [R`Rewrite: $y = 4x^3 - 2x^{-1} + 6x^{\frac{1}{2}} - 7$`, R`$\dfrac{dy}{dx} = 12x^2 + 2x^{-2} + 3x^{-\frac{1}{2}}$`, R`$= 12x^2 + \dfrac{2}{x^2} + \dfrac{3}{\sqrt{x}}$`]),
        T(R`**Ail ddeilliad:** differwch eto i gael $\dfrac{d^2y}{dx^2}$ neu $f''(x)$. Mae'n dweud sut mae'r **graddiant** yn newid.`, R`**Second derivative:** differentiate again to get $\dfrac{d^2y}{dx^2}$ or $f''(x)$. It tells you how the **gradient** is changing.`),
        MC(R`Beth yw $\dfrac{d}{dx}\left(x^{-3}\right)$?`, R`What is $\dfrac{d}{dx}\left(x^{-3}\right)$?`,
          [[R`$-3x^{-4}$`, R`$-3x^{-4}$`], [R`$-3x^{-2}$`, R`$-3x^{-2}$`], [R`$3x^{-4}$`, R`$3x^{-4}$`]],
          [R`Tynnu un o $-3$ yn rhoi $-4$.`, R`Taking one from $-3$ gives $-4$.`])),
      P("Tangiadau a normalau", "Tangents and normals",
        T(R`I ddarganfod **hafaliad tangiad** mewn pwynt ar gromlin:
1. Darganfyddwch y pwynt $(x_1, y_1)$.
2. Differwch ac amnewidiwch $x_1$ i gael y graddiant $m$.
3. Defnyddiwch $y - y_1 = m(x - x_1)$.

Mae'r **normal** yn berpendicwlar i'r tangiad: ei raddiant yw $-\dfrac{1}{m}$.`, R`To find the **equation of a tangent** at a point on a curve:
1. Find the point $(x_1, y_1)$.
2. Differentiate and substitute $x_1$ to get the gradient $m$.
3. Use $y - y_1 = m(x - x_1)$.

The **normal** is perpendicular to the tangent: its gradient is $-\dfrac{1}{m}$.`),
        EX(R`Darganfyddwch hafaliadau'r tangiad a'r normal i $y = x^3 - 2x$ yn y pwynt lle $x = 2$.`, R`Find the equations of the tangent and normal to $y = x^3 - 2x$ at the point where $x = 2$.`,
          [R`Pwynt: $y = 8 - 4 = 4$, felly $(2, 4)$`, R`$\dfrac{dy}{dx} = 3x^2 - 2 = 12 - 2 = 10$`, R`Tangiad: $y - 4 = 10(x - 2) \Rightarrow y = 10x - 16$`, R`Normal: $m = -\tfrac{1}{10}$: $y - 4 = -\tfrac{1}{10}(x - 2) \Rightarrow x + 10y - 42 = 0$`],
          [R`Point: $y = 8 - 4 = 4$, so $(2, 4)$`, R`$\dfrac{dy}{dx} = 3x^2 - 2 = 12 - 2 = 10$`, R`Tangent: $y - 4 = 10(x - 2) \Rightarrow y = 10x - 16$`, R`Normal: $m = -\tfrac{1}{10}$: $y - 4 = -\tfrac{1}{10}(x - 2) \Rightarrow x + 10y - 42 = 0$`]),
        MC(R`Mae graddiant y tangiad yn $4$. Beth yw graddiant y normal?`, R`The gradient of the tangent is $4$. What is the gradient of the normal?`,
          [[R`$-\dfrac{1}{4}$`, R`$-\dfrac{1}{4}$`], [R`$-4$`, R`$-4$`], [R`$\dfrac{1}{4}$`, R`$\dfrac{1}{4}$`]],
          [R`Cilydd negatif.`, R`Negative reciprocal.`])),
      P("Pwyntiau arhosol ac optimeiddio", "Stationary points and optimisation",
        T(R`Mewn **pwynt arhosol**, mae'r graddiant yn **sero**: $\dfrac{dy}{dx} = 0$. I benderfynu ar ei natur, defnyddiwch yr ail ddeilliad:
- $\dfrac{d^2y}{dx^2} > 0$: **isafbwynt** (siâp U, mae'r graddiant yn cynyddu);
- $\dfrac{d^2y}{dx^2} < 0$: **uchafbwynt** (siâp ∩);
- $\dfrac{d^2y}{dx^2} = 0$: methu dweud; gwiriwch y graddiant bob ochr.

Mae ffwythiant yn **cynyddu** lle mae $\dfrac{dy}{dx} > 0$ ac yn **lleihau** lle mae $\dfrac{dy}{dx} < 0$.`, R`At a **stationary point**, the gradient is **zero**: $\dfrac{dy}{dx} = 0$. To decide its nature, use the second derivative:
- $\dfrac{d^2y}{dx^2} > 0$: a **minimum** (U shape, the gradient is increasing);
- $\dfrac{d^2y}{dx^2} < 0$: a **maximum** (∩ shape);
- $\dfrac{d^2y}{dx^2} = 0$: can't tell; check the gradient on each side.

A function is **increasing** where $\dfrac{dy}{dx} > 0$ and **decreasing** where $\dfrac{dy}{dx} < 0$.`,
          { g: AX({ x: [-2.6, 2.6], y: [-3, 3], xt: 1, yt: 1, fns: [{ f: (x) => x ** 3 - 3 * x }], pts: [[-1, 2, "uchaf / max (−1, 2)", 1], [1, -2, "isaf / min (1, −2)", 2]], cap: [R`$y = x^3 - 3x$: $\dfrac{dy}{dx} = 3x^2 - 3 = 0$ pan $x = \pm 1$.`, R`$y = x^3 - 3x$: $\dfrac{dy}{dx} = 3x^2 - 3 = 0$ when $x = \pm 1$.`] }) }),
        EX(R`Darganfyddwch bwyntiau arhosol $y = x^3 - 3x$ a phenderfynwch ar eu natur.`, R`Find the stationary points of $y = x^3 - 3x$ and determine their nature.`,
          [R`$\dfrac{dy}{dx} = 3x^2 - 3 = 0 \Rightarrow x = \pm 1$`, R`Pwyntiau: $(1, -2)$ a $(-1, 2)$`, R`$\dfrac{d^2y}{dx^2} = 6x$: ar $x = 1$, $6 > 0$: isafbwynt`, R`Ar $x = -1$, $-6 < 0$: uchafbwynt`],
          [R`$\dfrac{dy}{dx} = 3x^2 - 3 = 0 \Rightarrow x = \pm 1$`, R`Points: $(1, -2)$ and $(-1, 2)$`, R`$\dfrac{d^2y}{dx^2} = 6x$: at $x = 1$, $6 > 0$: minimum`, R`At $x = -1$, $-6 < 0$: maximum`]),
        T(R`**Optimeiddio:** i ddarganfod y gwerth mwyaf neu leiaf mewn problem go iawn (arwynebedd mwyaf, cost leiaf):
1. Ysgrifennwch y maint mewn termau **un** newidyn (defnyddiwch y wybodaeth arall i ddileu newidynnau eraill).
2. Differwch a gosodwch yn hafal i sero.
3. Gwiriwch ei fod yn uchafbwynt/isafbwynt gyda'r ail ddeilliad.`, R`**Optimisation:** to find the greatest or least value in a real problem (greatest area, least cost):
1. Write the quantity in terms of **one** variable (use the other information to remove other variables).
2. Differentiate and set equal to zero.
3. Check it is a maximum/minimum with the second derivative.`),
        EX(R`Mae gan flwch heb gaead sylfaen sgwâr $x$ cm wrth $x$ cm ac uchder $h$ cm, a'i gyfaint yn $32\,000$ cm$^3$. Darganfyddwch $x$ sy'n gwneud arwynebedd y defnydd yn lleiaf.`, R`An open box has a square base $x$ cm by $x$ cm and height $h$ cm, and its volume is $32\,000$ cm$^3$. Find the $x$ that makes the area of material least.`,
          [R`Cyfaint: $x^2h = 32\,000 \Rightarrow h = \dfrac{32\,000}{x^2}$`, R`Arwynebedd: $A = x^2 + 4xh = x^2 + \dfrac{128\,000}{x}$`, R`$\dfrac{dA}{dx} = 2x - \dfrac{128\,000}{x^2} = 0 \Rightarrow x^3 = 64\,000 \Rightarrow x = 40$`, R`$\dfrac{d^2A}{dx^2} = 2 + \dfrac{256\,000}{x^3} > 0$: isafbwynt. Felly $x = 40$ cm ($h = 20$ cm).`],
          [R`Volume: $x^2h = 32\,000 \Rightarrow h = \dfrac{32\,000}{x^2}$`, R`Area: $A = x^2 + 4xh = x^2 + \dfrac{128\,000}{x}$`, R`$\dfrac{dA}{dx} = 2x - \dfrac{128\,000}{x^2} = 0 \Rightarrow x^3 = 64\,000 \Rightarrow x = 40$`, R`$\dfrac{d^2A}{dx^2} = 2 + \dfrac{256\,000}{x^3} > 0$: a minimum. So $x = 40$ cm ($h = 20$ cm).`]),
        MC(R`Ar bwynt arhosol, mae $\dfrac{d^2y}{dx^2} = -5$. Beth yw'r pwynt?`, R`At a stationary point, $\dfrac{d^2y}{dx^2} = -5$. What is the point?`,
          [["Uchafbwynt", "A maximum"], ["Isafbwynt", "A minimum"], ["Pwynt ffurfdro", "A point of inflection"]],
          [R`Negatif: siâp ∩.`, R`Negative: ∩ shape.`]))
    ] },

    // ======================= INTEGRATION =======================
    integration: { parts: [
      P("Integru yw gwrthdroi differu", "Integration reverses differentiation",
        T(R`Os ydych chi'n gwybod y **graddiant** $\dfrac{dy}{dx}$ ac eisiau'r gromlin $y$, rhaid **gwrthdroi** differu. Dyna **integru**.

Gan fod differu'n "lluosi â'r pŵer, tynnu un", mae integru'n "**adio un at y pŵer, rhannu â'r pŵer newydd**":
$$\int x^n\,dx = \dfrac{x^{n + 1}}{n + 1} + c \qquad (n \ne -1)$$

Pam $+ c$? Mae $x^2$, $x^2 + 3$ ac $x^2 - 10$ i gyd yn differu i $2x$. Mae'r cysonyn wedi'i golli, felly rydyn ni'n ysgrifennu $+ c$ (y **cysonyn integru**).`, R`If you know the **gradient** $\dfrac{dy}{dx}$ and want the curve $y$, you must **reverse** differentiation. That is **integration**.

Since differentiating is "multiply by the power, take one off", integrating is "**add one to the power, divide by the new power**":
$$\int x^n\,dx = \dfrac{x^{n + 1}}{n + 1} + c \qquad (n \ne -1)$$

Why $+ c$? $x^2$, $x^2 + 3$ and $x^2 - 10$ all differentiate to $2x$. The constant has been lost, so we write $+ c$ (the **constant of integration**).`),
        EX(R`Darganfyddwch $\displaystyle\int \left(6x^2 - 4x + \dfrac{3}{x^2}\right)dx$.`, R`Find $\displaystyle\int \left(6x^2 - 4x + \dfrac{3}{x^2}\right)dx$.`,
          [R`Ailysgrifennu: $6x^2 - 4x + 3x^{-2}$`, R`$\dfrac{6x^3}{3} - \dfrac{4x^2}{2} + \dfrac{3x^{-1}}{-1} + c$`, R`$= 2x^3 - 2x^2 - \dfrac{3}{x} + c$`],
          [R`Rewrite: $6x^2 - 4x + 3x^{-2}$`, R`$\dfrac{6x^3}{3} - \dfrac{4x^2}{2} + \dfrac{3x^{-1}}{-1} + c$`, R`$= 2x^3 - 2x^2 - \dfrac{3}{x} + c$`]),
        EX(R`Mae gan gromlin $\dfrac{dy}{dx} = 3x^2 - 2$ ac mae'n mynd drwy $(1, 4)$. Darganfyddwch ei hafaliad.`, R`A curve has $\dfrac{dy}{dx} = 3x^2 - 2$ and passes through $(1, 4)$. Find its equation.`,
          [R`$y = x^3 - 2x + c$`, R`$(1, 4)$: $4 = 1 - 2 + c \Rightarrow c = 5$`, R`$y = x^3 - 2x + 5$`],
          [R`$y = x^3 - 2x + c$`, R`$(1, 4)$: $4 = 1 - 2 + c \Rightarrow c = 5$`, R`$y = x^3 - 2x + 5$`]),
        MC(R`Beth yw $\displaystyle\int x^4\,dx$?`, R`What is $\displaystyle\int x^4\,dx$?`,
          [[R`$\dfrac{x^5}{5} + c$`, R`$\dfrac{x^5}{5} + c$`], [R`$4x^3 + c$`, R`$4x^3 + c$`], [R`$5x^5 + c$`, R`$5x^5 + c$`]],
          [R`Adio un at y pŵer ($5$), rhannu â $5$.`, R`Add one to the power ($5$), divide by $5$.`])),
      P("Integrynnau pendant ac arwynebedd", "Definite integrals and area",
        T(R`Mae **integryn pendant** gyda **therfannau**:
$$\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$$
lle mae $F$ yn integru $f$. Mae'r $+ c$ yn canslo, felly nid oes ei angen.

**Ystyr:** mae'r integryn pendant yn rhoi'r **arwynebedd** rhwng y gromlin a'r echelin $x$, o $x = a$ i $x = b$.`, R`A **definite integral** has **limits**:
$$\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$$
where $F$ is the integral of $f$. The $+ c$ cancels, so it isn't needed.

**Meaning:** the definite integral gives the **area** between the curve and the $x$-axis, from $x = a$ to $x = b$.`,
          { g: AX({ x: [-0.5, 2.5], y: [-1, 14], xt: 0.5, yt: 2, fns: [{ f: (x) => 3 * x * x + 1, to: 2.15 }], shade: [{ f: (x) => 3 * x * x + 1, from: 0, to: 2, c: 0 }], txt: [[1.2, 3, "10", 9]], cap: [R`$\displaystyle\int_0^2 (3x^2 + 1)\,dx = \Big[x^3 + x\Big]_0^2 = 10$.`, R`$\displaystyle\int_0^2 (3x^2 + 1)\,dx = \Big[x^3 + x\Big]_0^2 = 10$.`] }) }),
        EX(R`Darganfyddwch yr arwynebedd rhwng $y = 3x^2 + 1$, yr echelin $x$, $x = 0$ ac $x = 2$.`, R`Find the area between $y = 3x^2 + 1$, the $x$-axis, $x = 0$ and $x = 2$.`,
          [R`$\displaystyle\int_0^2 (3x^2 + 1)\,dx = \Big[x^3 + x\Big]_0^2$`, R`$= (8 + 2) - (0 + 0) = 10$`],
          [R`$\displaystyle\int_0^2 (3x^2 + 1)\,dx = \Big[x^3 + x\Big]_0^2$`, R`$= (8 + 2) - (0 + 0) = 10$`]),
        T(R`**Gofal gydag arwynebedd o dan yr echelin:** os yw'r gromlin **o dan** yr echelin $x$, mae'r integryn yn **negatif**. Os yw'r gromlin yn croesi'r echelin, **holltwch** yr integryn yn y gwreiddiau a defnyddiwch faint pob rhan.

**Arwynebedd rhwng dwy gromlin:** $\displaystyle\int_a^b (\text{uchaf} - \text{isaf})\,dx$, lle $a$ a $b$ yw'r pwyntiau croestorri.`, R`**Careful with area below the axis:** if the curve is **below** the $x$-axis, the integral is **negative**. If the curve crosses the axis, **split** the integral at the roots and use the size of each part.

**Area between two curves:** $\displaystyle\int_a^b (\text{upper} - \text{lower})\,dx$, where $a$ and $b$ are the intersection points.`),
        EX(R`Darganfyddwch yr arwynebedd rhwng $y = x^2$ ac $y = 2x$.`, R`Find the area between $y = x^2$ and $y = 2x$.`,
          [R`Croestorri: $x^2 = 2x \Rightarrow x = 0$ neu $2$`, R`Rhwng $0$ a $2$, $2x \ge x^2$ (e.e. $x = 1$: $2 > 1$)`, R`$\displaystyle\int_0^2 (2x - x^2)\,dx = \left[x^2 - \dfrac{x^3}{3}\right]_0^2 = 4 - \dfrac{8}{3} = \dfrac{4}{3}$`],
          [R`Intersect: $x^2 = 2x \Rightarrow x = 0$ or $2$`, R`Between $0$ and $2$, $2x \ge x^2$ (e.g. $x = 1$: $2 > 1$)`, R`$\displaystyle\int_0^2 (2x - x^2)\,dx = \left[x^2 - \dfrac{x^3}{3}\right]_0^2 = 4 - \dfrac{8}{3} = \dfrac{4}{3}$`]),
        MC(R`Mae $\displaystyle\int_1^3 f(x)\,dx = -6$. Beth mae hyn yn ei ddweud wrthych chi?`, R`$\displaystyle\int_1^3 f(x)\,dx = -6$. What does this tell you?`,
          [["Mae mwy o arwynebedd o dan yr echelin nag uwch ei phen", "There is more area below the axis than above it"], ["Mae'r arwynebedd yn $-6$", "The area is $-6$"], ["Mae camgymeriad", "There is a mistake"]],
          [R`Ni all arwynebedd fod yn negatif; mae'r arwydd yn dangos ei fod o dan yr echelin.`, R`An area can't be negative; the sign shows it is below the axis.`]))
    ] },

    // ======================= VECTORS =======================
    vectors2d: { parts: [
      P("Beth yw fector?", "What is a vector?",
        T(R`Mae gan **fector** **faint** a **chyfeiriad** (e.e. "$5$ km i'r gogledd-ddwyrain"). Mae gan **sgalar** faint yn unig (e.e. "$5$ km").

Mewn 2D, rydyn ni'n ysgrifennu fectorau gan ddefnyddio'r **fectorau uned** $\mathbf{i}$ ($1$ i'r dde) a $\mathbf{j}$ ($1$ i fyny):
$$\mathbf{a} = 3\mathbf{i} + 4\mathbf{j} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$$

**Maint** (hyd) fector, gan Pythagoras: $|\mathbf{a}| = \sqrt{3^2 + 4^2} = 5$.

**Cyfeiriad:** yr ongl gyda $\mathbf{i}$: $\tan\theta = \dfrac{4}{3}$, $\theta = 53.1°$.`, R`A **vector** has **magnitude** and **direction** (e.g. "$5$ km north-east"). A **scalar** has magnitude only (e.g. "$5$ km").

In 2D, we write vectors using the **unit vectors** $\mathbf{i}$ ($1$ to the right) and $\mathbf{j}$ ($1$ up):
$$\mathbf{a} = 3\mathbf{i} + 4\mathbf{j} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$$

The **magnitude** (length) of a vector, by Pythagoras: $|\mathbf{a}| = \sqrt{3^2 + 4^2} = 5$.

**Direction:** the angle with $\mathbf{i}$: $\tan\theta = \dfrac{4}{3}$, $\theta = 53.1°$.`,
          { g: AX({ x: [-0.5, 4.5], y: [-0.5, 4.6], equal: 1, xt: 1, yt: 1, lines: [[0, 0, 3, 0, 3, "dash"], [3, 0, 3, 3.9, 3, "dash"], ARROW(0, 0, 3, 4, 0)], txt: [[1.35, 2.3, "a", 0, "end"], [1.5, -0.3, "3", 3], [3.2, 2, "4", 3, "start"], [0.65, 0.28, "θ", 3]], cap: [R`$\mathbf{a} = 3\mathbf{i} + 4\mathbf{j}$: maint $5$, ongl $53.1°$ gydag $\mathbf{i}$.`, R`$\mathbf{a} = 3\mathbf{i} + 4\mathbf{j}$: magnitude $5$, angle $53.1°$ with $\mathbf{i}$.`] }) }),
        MC(R`Beth yw maint $-5\mathbf{i} + 12\mathbf{j}$?`, R`What is the magnitude of $-5\mathbf{i} + 12\mathbf{j}$?`,
          [[R`$13$`, R`$13$`], [R`$7$`, R`$7$`], [R`$17$`, R`$17$`]],
          [R`$\sqrt{25 + 144} = 13$. Mae'r sgwâr yn cael gwared ar y minws.`, R`$\sqrt{25 + 144} = 13$. Squaring removes the minus.`])),
      P("Rhifyddeg fectorau", "Vector arithmetic",
        T(R`- **Adio:** adiwch y cydrannau. Yn graffigol, rhowch y saethau **pen-wrth-gynffon**; y **cydeffaith** yw o'r dechrau i'r diwedd.
- **Lluosi â sgalar:** mae $2\mathbf{a}$ yn yr un cyfeiriad, ddwywaith mor hir; mae $-\mathbf{a}$ yr un hyd, y cyfeiriad dirgroes.
- **Paralel:** mae dau fector yn baralel os yw un yn lluosrif o'r llall: $\mathbf{b} = k\mathbf{a}$.
- **Fector uned:** fector o hyd $1$ yn yr un cyfeiriad: $\hat{\mathbf{a}} = \dfrac{\mathbf{a}}{|\mathbf{a}|}$.`, R`- **Adding:** add the components. On a diagram, put the arrows **tip to tail**; the **resultant** is from the start to the end.
- **Multiplying by a scalar:** $2\mathbf{a}$ is in the same direction, twice as long; $-\mathbf{a}$ is the same length, the opposite direction.
- **Parallel:** two vectors are parallel if one is a multiple of the other: $\mathbf{b} = k\mathbf{a}$.
- **Unit vector:** a vector of length $1$ in the same direction: $\hat{\mathbf{a}} = \dfrac{\mathbf{a}}{|\mathbf{a}|}$.`),
        EX(R`Mae $\mathbf{a} = 2\mathbf{i} - \mathbf{j}$ a $\mathbf{b} = -\mathbf{i} + 3\mathbf{j}$. Darganfyddwch $3\mathbf{a} + 2\mathbf{b}$ a'i faint.`, R`$\mathbf{a} = 2\mathbf{i} - \mathbf{j}$ and $\mathbf{b} = -\mathbf{i} + 3\mathbf{j}$. Find $3\mathbf{a} + 2\mathbf{b}$ and its magnitude.`,
          [R`$3\mathbf{a} = 6\mathbf{i} - 3\mathbf{j}$, $2\mathbf{b} = -2\mathbf{i} + 6\mathbf{j}$`, R`$3\mathbf{a} + 2\mathbf{b} = 4\mathbf{i} + 3\mathbf{j}$`, R`Maint $= \sqrt{16 + 9} = 5$`],
          [R`$3\mathbf{a} = 6\mathbf{i} - 3\mathbf{j}$, $2\mathbf{b} = -2\mathbf{i} + 6\mathbf{j}$`, R`$3\mathbf{a} + 2\mathbf{b} = 4\mathbf{i} + 3\mathbf{j}$`, R`Magnitude $= \sqrt{16 + 9} = 5$`]),
        MC(R`Pa fector sy'n baralel i $2\mathbf{i} - 3\mathbf{j}$?`, R`Which vector is parallel to $2\mathbf{i} - 3\mathbf{j}$?`,
          [[R`$-4\mathbf{i} + 6\mathbf{j}$`, R`$-4\mathbf{i} + 6\mathbf{j}$`], [R`$3\mathbf{i} - 2\mathbf{j}$`, R`$3\mathbf{i} - 2\mathbf{j}$`], [R`$4\mathbf{i} + 6\mathbf{j}$`, R`$4\mathbf{i} + 6\mathbf{j}$`]],
          [R`$-4\mathbf{i} + 6\mathbf{j} = -2(2\mathbf{i} - 3\mathbf{j})$.`, R`$-4\mathbf{i} + 6\mathbf{j} = -2(2\mathbf{i} - 3\mathbf{j})$.`])),
      P("Fectorau safle a geometreg", "Position vectors and geometry",
        T(R`**Fector safle** pwynt $A$ yw'r fector o'r tarddbwynt $O$ i $A$: $\overrightarrow{OA} = \mathbf{a}$. Os yw $A$ yn $(3, 1)$, $\mathbf{a} = 3\mathbf{i} + \mathbf{j}$.

Y fector **o $A$ i $B$**:
$$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$$
("diwedd llai dechrau"). Y pellter $AB = |\mathbf{b} - \mathbf{a}|$.

Gallwch brofi ffeithiau geometregol: e.e. mae $ABCD$ yn baralelogram os $\overrightarrow{AB} = \overrightarrow{DC}$; mae $A$, $B$, $C$ ar linell syth (**cydlin**) os yw $\overrightarrow{AB}$ ac $\overrightarrow{BC}$ yn baralel.`, R`The **position vector** of a point $A$ is the vector from the origin $O$ to $A$: $\overrightarrow{OA} = \mathbf{a}$. If $A$ is $(3, 1)$, $\mathbf{a} = 3\mathbf{i} + \mathbf{j}$.

The vector **from $A$ to $B$**:
$$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$$
("end minus start"). The distance $AB = |\mathbf{b} - \mathbf{a}|$.

You can prove geometric facts: e.g. $ABCD$ is a parallelogram if $\overrightarrow{AB} = \overrightarrow{DC}$; $A$, $B$, $C$ lie on a straight line (**collinear**) if $\overrightarrow{AB}$ and $\overrightarrow{BC}$ are parallel.`,
          { key: [["Fector safle", "Position vector", "Y fector o'r tarddbwynt i bwynt", "The vector from the origin to a point"], ["Cydeffaith", "Resultant", "Swm fectorau", "The sum of vectors"], ["Cydlin", "Collinear", "Ar yr un llinell syth", "On the same straight line"]] }),
        EX(R`Mae $A(1, 2)$, $B(4, 6)$ ac $C(10, 14)$. Dangoswch fod $A$, $B$ ac $C$ yn gydlin.`, R`$A(1, 2)$, $B(4, 6)$ and $C(10, 14)$. Show that $A$, $B$ and $C$ are collinear.`,
          [R`$\overrightarrow{AB} = 3\mathbf{i} + 4\mathbf{j}$`, R`$\overrightarrow{BC} = 6\mathbf{i} + 8\mathbf{j} = 2\overrightarrow{AB}$`, R`Paralel, gyda phwynt cyffredin $B$: cydlin. ∎`],
          [R`$\overrightarrow{AB} = 3\mathbf{i} + 4\mathbf{j}$`, R`$\overrightarrow{BC} = 6\mathbf{i} + 8\mathbf{j} = 2\overrightarrow{AB}$`, R`Parallel, with a common point $B$: collinear. ∎`]),
        MC(R`Mae $A$ ar $(2, 5)$ a $B$ ar $(7, 1)$. Beth yw $\overrightarrow{AB}$?`, R`$A$ is at $(2, 5)$ and $B$ is at $(7, 1)$. What is $\overrightarrow{AB}$?`,
          [[R`$5\mathbf{i} - 4\mathbf{j}$`, R`$5\mathbf{i} - 4\mathbf{j}$`], [R`$-5\mathbf{i} + 4\mathbf{j}$`, R`$-5\mathbf{i} + 4\mathbf{j}$`], [R`$9\mathbf{i} + 6\mathbf{j}$`, R`$9\mathbf{i} + 6\mathbf{j}$`]],
          [R`$\mathbf{b} - \mathbf{a} = (7 - 2)\mathbf{i} + (1 - 5)\mathbf{j}$.`, R`$\mathbf{b} - \mathbf{a} = (7 - 2)\mathbf{i} + (1 - 5)\mathbf{j}$.`]))
    ] }
  });
})();
