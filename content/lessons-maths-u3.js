// Maths A2 Unit 3 lessons (pure). Lesson format v2: parts → steps. Builds on AS. Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const ARROW = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= FUNCTIONS =======================
    functions: { parts: [
      P("Ffwythiannau, parth ac amrediad", "Functions, domain and range",
        T(R`Mae **ffwythiant** yn rheol sy'n rhoi **un** allbwn yn union ar gyfer pob mewnbwn. Rydyn ni'n ei ysgrifennu fel $f(x) = x^2 + 1$ neu $f: x \mapsto x^2 + 1$.

- **Parth:** y set o fewnbynnau a ganiateir ($x$).
- **Amrediad:** y set o allbynnau posibl ($f(x)$). Defnyddiwch $f(x)$, nid $x$, wrth ei ysgrifennu: e.e. $f(x) \ge 1$.

Darganfyddwch yr amrediad drwy **fraslunio'r graff** dros y parth a darllen y gwerthoedd $y$.

**Unwaith-i-unwaith:** mae pob allbwn yn dod o un mewnbwn yn unig (llinell lorweddol yn croesi'r graff unwaith yn unig). **Llawer-i-unwaith:** mae rhai allbynnau'n dod o fwy nag un mewnbwn, e.e. $x^2$: $f(2) = f(-2)$.`, R`A **function** is a rule that gives exactly **one** output for each input. We write it as $f(x) = x^2 + 1$ or $f: x \mapsto x^2 + 1$.

- **Domain:** the set of allowed inputs ($x$).
- **Range:** the set of possible outputs ($f(x)$). Use $f(x)$, not $x$, when you write it: e.g. $f(x) \ge 1$.

Find the range by **sketching the graph** over the domain and reading off the $y$-values.

**One-to-one:** each output comes from only one input (a horizontal line crosses the graph only once). **Many-to-one:** some outputs come from more than one input, e.g. $x^2$: $f(2) = f(-2)$.`,
          { key: [["Parth", "Domain", "Y mewnbynnau a ganiateir", "The allowed inputs"], ["Amrediad", "Range", "Yr allbynnau posibl", "The possible outputs"], ["Unwaith-i-unwaith", "One-to-one", "Pob allbwn o un mewnbwn yn unig", "Each output from only one input"]] }),
        EX(R`Darganfyddwch amrediad $f(x) = x^2 - 4x + 7$, $x \in \mathbb{R}$.`, R`Find the range of $f(x) = x^2 - 4x + 7$, $x \in \mathbb{R}$.`,
          [R`Cwblhau'r sgwâr: $(x - 2)^2 + 3$`, R`Isafbwynt $(2, 3)$`, R`Amrediad: $f(x) \ge 3$`],
          [R`Complete the square: $(x - 2)^2 + 3$`, R`Minimum $(2, 3)$`, R`Range: $f(x) \ge 3$`]),
        MC(R`Beth yw amrediad $f(x) = e^x$?`, R`What is the range of $f(x) = e^x$?`,
          [[R`$f(x) > 0$`, R`$f(x) > 0$`], [R`$f(x) \ge 0$`, R`$f(x) \ge 0$`], [R`$f(x) \in \mathbb{R}$`, R`$f(x) \in \mathbb{R}$`]],
          [R`Mae $e^x$ bob amser yn bositif ond byth yn sero.`, R`$e^x$ is always positive but never zero.`])),
      P("Ffwythiannau cyfansawdd a gwrthdro", "Composite and inverse functions",
        T(R`**Cyfansawdd:** mae $fg(x)$ yn golygu $f(g(x))$: gwnewch $g$ **yn gyntaf**, yna $f$. Fel arfer, $fg(x) \ne gf(x)$.

**Gwrthdro** $f^{-1}$: mae'n **dadwneud** $f$. Dim ond ffwythiannau **unwaith-i-unwaith** sydd â gwrthdro.
1. Ysgrifennwch $y = f(x)$.
2. Aildrefnwch i wneud $x$ yn destun.
3. Cyfnewidiwch $x$ ac $y$.

- Parth $f^{-1}$ $=$ amrediad $f$; amrediad $f^{-1}$ $=$ parth $f$.
- Mae graff $y = f^{-1}(x)$ yn **adlewyrchiad** o $y = f(x)$ yn y llinell $y = x$.`, R`**Composite:** $fg(x)$ means $f(g(x))$: do $g$ **first**, then $f$. Usually $fg(x) \ne gf(x)$.

**Inverse** $f^{-1}$: it **undoes** $f$. Only **one-to-one** functions have an inverse.
1. Write $y = f(x)$.
2. Rearrange to make $x$ the subject.
3. Swap $x$ and $y$.

- Domain of $f^{-1}$ $=$ range of $f$; range of $f^{-1}$ $=$ domain of $f$.
- The graph of $y = f^{-1}(x)$ is the **reflection** of $y = f(x)$ in the line $y = x$.`,
          { g: AX({ x: [-1.5, 8], y: [-1.5, 8], xt: 1, yt: 1, equal: 1, fns: [{ f: (x) => Math.exp(x / 2) - 0.0, from: -1.5, to: 4.1, c: 0 }, { f: (x) => 2 * Math.log(x), from: 0.25, to: 8, c: 1 }, { f: (x) => x, from: -1.5, to: 8, c: 3, dash: 1 }], txt: [[3.3, 7, "f(x) = e^(x/2)", 0, "end"], [7.8, 3.4, "f⁻¹(x) = 2 ln x", 1, "end"], [7.2, 7.8, "y = x", 3]], cap: [R`Mae $f^{-1}$ yn adlewyrchiad o $f$ yn $y = x$.`, R`$f^{-1}$ is the reflection of $f$ in $y = x$.`] }) }),
        EX(R`Mae $f(x) = \dfrac{2x + 1}{x - 3}$, $x \ne 3$. Darganfyddwch $f^{-1}(x)$.`, R`$f(x) = \dfrac{2x + 1}{x - 3}$, $x \ne 3$. Find $f^{-1}(x)$.`,
          [R`$y(x - 3) = 2x + 1$`, R`$xy - 3y = 2x + 1 \Rightarrow xy - 2x = 3y + 1$`, R`$x(y - 2) = 3y + 1 \Rightarrow x = \dfrac{3y + 1}{y - 2}$`, R`$f^{-1}(x) = \dfrac{3x + 1}{x - 2}$, $x \ne 2$`],
          [R`$y(x - 3) = 2x + 1$`, R`$xy - 3y = 2x + 1 \Rightarrow xy - 2x = 3y + 1$`, R`$x(y - 2) = 3y + 1 \Rightarrow x = \dfrac{3y + 1}{y - 2}$`, R`$f^{-1}(x) = \dfrac{3x + 1}{x - 2}$, $x \ne 2$`]),
        MC(R`Mae $f(x) = 2x$ a $g(x) = x + 3$. Beth yw $fg(1)$?`, R`$f(x) = 2x$ and $g(x) = x + 3$. What is $fg(1)$?`,
          [[R`$8$`, R`$8$`], [R`$5$`, R`$5$`], [R`$6$`, R`$6$`]],
          [R`$g(1) = 4$, yna $f(4) = 8$.`, R`$g(1) = 4$, then $f(4) = 8$.`])),
      P("Y ffwythiant modwlws a thrawsffurfiadau", "The modulus function and transformations",
        T(R`Mae'r **modwlws** $|x|$ yn rhoi maint rhif heb ei arwydd: $|3| = 3$, $|-3| = 3$.

- **$y = |f(x)|$:** adlewyrchwch y rhannau o dan yr echelin $x$ i fyny (dim byd o dan yr echelin).
- **$y = f(|x|)$:** cymerwch y rhan ar gyfer $x \ge 0$ a'i hadlewyrchu yn yr echelin $y$.

**Datrys $|ax + b| = c$** neu hafaliadau tebyg: braslunio'r graffiau, yna datrys $ax + b = c$ **ac** $ax + b = -c$, a gwirio pob ateb.

**Trawsffurfiadau** (o Uned 1): $f(x) + a$ (i fyny), $f(x + a)$ (chwith $a$), $af(x)$ (ymestyn fertigol), $f(ax)$ (ymestyn llorweddol ffactor $\tfrac{1}{a}$), $-f(x)$ (adlewyrchu yn yr echelin $x$), $f(-x)$ (adlewyrchu yn yr echelin $y$). Ar gyfer cyfuniadau, gwnewch y newidiadau mewnol ($x$) cyn y rhai allanol.`, R`The **modulus** $|x|$ gives the size of a number without its sign: $|3| = 3$, $|-3| = 3$.

- **$y = |f(x)|$:** reflect the parts below the $x$-axis upwards (nothing below the axis).
- **$y = f(|x|)$:** take the part for $x \ge 0$ and reflect it in the $y$-axis.

**Solving $|ax + b| = c$** or similar equations: sketch the graphs, then solve $ax + b = c$ **and** $ax + b = -c$, and check each answer.

**Transformations** (from Unit 1): $f(x) + a$ (up), $f(x + a)$ (left $a$), $af(x)$ (vertical stretch), $f(ax)$ (horizontal stretch factor $\tfrac{1}{a}$), $-f(x)$ (reflect in the $x$-axis), $f(-x)$ (reflect in the $y$-axis). For combinations, do the inside ($x$) changes before the outside ones.`,
          { g: AX({ x: [-2, 6], y: [-4, 6], xt: 1, yt: 1, fns: [{ f: (x) => 2 * x - 4, from: -2, to: 5, c: 3, dash: 1 }, { f: (x) => Math.abs(2 * x - 4), from: -2, to: 5, c: 0 }, { f: () => 3, from: -2, to: 6, c: 1 }], pts: [[0.5, 3, "", 1], [3.5, 3, "", 1]], txt: [[0.5, 3.5, "x = 0.5", 1], [3.5, 3.5, "x = 3.5", 1], [5.8, 2.4, "y = 3", 1, "end"]], cap: [R`$y = |2x - 4|$: mae'r rhan o dan yr echelin wedi'i hadlewyrchu. Mae $|2x - 4| = 3$ yn rhoi $x = 0.5$ ac $x = 3.5$.`, R`$y = |2x - 4|$: the part below the axis is reflected. $|2x - 4| = 3$ gives $x = 0.5$ and $x = 3.5$.`] }) }),
        EX(R`Datryswch $|2x - 4| = 3$.`, R`Solve $|2x - 4| = 3$.`,
          [R`$2x - 4 = 3 \Rightarrow x = 3.5$`, R`$2x - 4 = -3 \Rightarrow x = 0.5$`],
          [R`$2x - 4 = 3 \Rightarrow x = 3.5$`, R`$2x - 4 = -3 \Rightarrow x = 0.5$`]),
        MC(R`Pa graff sydd byth o dan yr echelin $x$?`, R`Which graph is never below the $x$-axis?`,
          [[R`$y = |f(x)|$`, R`$y = |f(x)|$`], [R`$y = f(|x|)$`, R`$y = f(|x|)$`], [R`$y = -f(x)$`, R`$y = -f(x)$`]],
          [R`Mae modwlws yr allbwn bob amser $\ge 0$.`, R`The modulus of the output is always $\ge 0$.`]))
    ] },

    // ======================= PARAMETRIC EQUATIONS =======================
    parametric: { parts: [
      P("Beth yw hafaliadau parametrig?", "What are parametric equations?",
        T(R`Yn lle rhoi $y$ yn nhermau $x$, rydyn ni'n rhoi $x$ **ac** $y$ yn nhermau **trydydd** newidyn, y **paramedr** (fel arfer $t$ neu $\theta$):
$$x = f(t), \qquad y = g(t)$$
Meddyliwch am $t$ fel amser: wrth i $t$ newid, mae'r pwynt $(x, y)$ yn symud ac yn olrhain cromlin.

I **lunio** y gromlin, gwnewch dabl o werthoedd $t$, cyfrifwch $x$ ac $y$, a phlotiwch y pwyntiau.`, R`Instead of giving $y$ in terms of $x$, we give **both** $x$ and $y$ in terms of a **third** variable, the **parameter** (usually $t$ or $\theta$):
$$x = f(t), \qquad y = g(t)$$
Think of $t$ as time: as $t$ changes, the point $(x, y)$ moves and traces out a curve.

To **draw** the curve, make a table of $t$-values, work out $x$ and $y$, and plot the points.`,
          { g: AX({ x: [-1, 10], y: [-7, 7], xt: 1, yt: 1, par: [{ p: (t) => [t * t, 2 * t], t: [-3.1, 3.1], c: 0 }], pts: [[0, 0, "t = 0", 1], [1, 2, "t = 1", 1], [4, 4, "t = 2", 1], [1, -2, "t = −1", 1], [9, 6, "t = 3", 1]], cap: [R`$x = t^2$, $y = 2t$: parabola. Mewn ffurf Gartesaidd, $y^2 = 4x$.`, R`$x = t^2$, $y = 2t$: a parabola. In Cartesian form, $y^2 = 4x$.`] }) }),
        T(R`**Trosi i ffurf Gartesaidd** (dileu $t$):
- **Amnewid:** gwnewch $t$ yn destun un hafaliad a'i amnewid yn y llall.
- **Unfathiannau trig:** os oes $\sin\theta$ a $\cos\theta$, defnyddiwch $\sin^2\theta + \cos^2\theta = 1$ (neu $\sec^2\theta = 1 + \tan^2\theta$, ac ati).

Mae parth ac amrediad y ffurf Gartesaidd yn dod o werthoedd posibl $x$ ac $y$.`, R`**Converting to Cartesian form** (eliminating $t$):
- **Substitution:** make $t$ the subject of one equation and substitute it into the other.
- **Trig identities:** if there are $\sin\theta$ and $\cos\theta$, use $\sin^2\theta + \cos^2\theta = 1$ (or $\sec^2\theta = 1 + \tan^2\theta$, etc.).

The domain and range of the Cartesian form come from the possible values of $x$ and $y$.`),
        EX(R`Darganfyddwch hafaliad Cartesaidd $x = 3\cos\theta$, $y = 2\sin\theta$.`, R`Find the Cartesian equation of $x = 3\cos\theta$, $y = 2\sin\theta$.`,
          [R`$\cos\theta = \dfrac{x}{3}$, $\sin\theta = \dfrac{y}{2}$`, R`$\cos^2\theta + \sin^2\theta = 1$`, R`$\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$ (elips)`],
          [R`$\cos\theta = \dfrac{x}{3}$, $\sin\theta = \dfrac{y}{2}$`, R`$\cos^2\theta + \sin^2\theta = 1$`, R`$\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$ (an ellipse)`]),
        MC(R`Mae $x = t + 1$, $y = t^2$. Beth yw'r hafaliad Cartesaidd?`, R`$x = t + 1$, $y = t^2$. What is the Cartesian equation?`,
          [[R`$y = (x - 1)^2$`, R`$y = (x - 1)^2$`], [R`$y = x^2 + 1$`, R`$y = x^2 + 1$`], [R`$y = (x + 1)^2$`, R`$y = (x + 1)^2$`]],
          [R`$t = x - 1$.`, R`$t = x - 1$.`])),
      P("Differu parametrig", "Parametric differentiation",
        T(R`I ddarganfod graddiant cromlin barametrig, defnyddiwch y **rheol gadwyn**:
$$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$$
Mae'r ateb yn nhermau $t$. I ddarganfod tangiad neu normal ar bwynt, darganfyddwch werth $t$ yn gyntaf, yna'r pwynt $(x, y)$ a'r graddiant.

- **Tangiadau llorweddol:** $\dfrac{dy}{dt} = 0$.
- **Tangiadau fertigol:** $\dfrac{dx}{dt} = 0$.`, R`To find the gradient of a parametric curve, use the **chain rule**:
$$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$$
The answer is in terms of $t$. To find a tangent or normal at a point, find the value of $t$ first, then the point $(x, y)$ and the gradient.

- **Horizontal tangents:** $\dfrac{dy}{dt} = 0$.
- **Vertical tangents:** $\dfrac{dx}{dt} = 0$.`),
        EX(R`Darganfyddwch hafaliad y tangiad i $x = t^2$, $y = 2t$ ar y pwynt lle $t = 2$.`, R`Find the equation of the tangent to $x = t^2$, $y = 2t$ at the point where $t = 2$.`,
          [R`$\dfrac{dx}{dt} = 2t$, $\dfrac{dy}{dt} = 2$, felly $\dfrac{dy}{dx} = \dfrac{2}{2t} = \dfrac{1}{t}$`, R`$t = 2$: pwynt $(4, 4)$, graddiant $\tfrac{1}{2}$`, R`$y - 4 = \tfrac{1}{2}(x - 4) \Rightarrow y = \tfrac{1}{2}x + 2$`],
          [R`$\dfrac{dx}{dt} = 2t$, $\dfrac{dy}{dt} = 2$, so $\dfrac{dy}{dx} = \dfrac{2}{2t} = \dfrac{1}{t}$`, R`$t = 2$: point $(4, 4)$, gradient $\tfrac{1}{2}$`, R`$y - 4 = \tfrac{1}{2}(x - 4) \Rightarrow y = \tfrac{1}{2}x + 2$`]),
        MC(R`Mae $x = t^3$, $y = t^2$. Beth yw $\dfrac{dy}{dx}$?`, R`$x = t^3$, $y = t^2$. What is $\dfrac{dy}{dx}$?`,
          [[R`$\dfrac{2}{3t}$`, R`$\dfrac{2}{3t}$`], [R`$\dfrac{3t}{2}$`, R`$\dfrac{3t}{2}$`], [R`$6t^3$`, R`$6t^3$`]],
          [R`$\dfrac{2t}{3t^2} = \dfrac{2}{3t}$.`, R`$\dfrac{2t}{3t^2} = \dfrac{2}{3t}$.`]))
    ] },

    // ======================= SEQUENCES AND SERIES =======================
    series: { parts: [
      P("Dilyniannau", "Sequences",
        T(R`Mae **dilyniant** yn rhestr o dermau, $u_1, u_2, u_3, \ldots$ Mae dwy ffordd o'i ddiffinio:
- **Term $n$fed:** fformiwla, e.e. $u_n = 3n + 2$.
- **Perthynas dychweliad:** pob term o'r un blaenorol, e.e. $u_{n+1} = 2u_n - 1$, $u_1 = 3$.

Mae dilyniant yn **cynyddu** os $u_{n+1} > u_n$ bob tro, yn **lleihau** os $u_{n+1} < u_n$, ac yn **gyfnodol** os yw'n ailadrodd (e.e. $u_{n+1} = \dfrac{1}{u_n}$).

Mae **sigma** $\displaystyle\sum_{r=1}^{n} u_r$ yn golygu adio'r termau o $r = 1$ i $r = n$.`, R`A **sequence** is a list of terms, $u_1, u_2, u_3, \ldots$ There are two ways to define one:
- **$n$th term:** a formula, e.g. $u_n = 3n + 2$.
- **Recurrence relation:** each term from the one before, e.g. $u_{n+1} = 2u_n - 1$, $u_1 = 3$.

A sequence is **increasing** if $u_{n+1} > u_n$ every time, **decreasing** if $u_{n+1} < u_n$, and **periodic** if it repeats (e.g. $u_{n+1} = \dfrac{1}{u_n}$).

**Sigma** $\displaystyle\sum_{r=1}^{n} u_r$ means add the terms from $r = 1$ to $r = n$.`),
        MC(R`Mae $u_{n+1} = 2u_n - 1$ ac $u_1 = 3$. Beth yw $u_3$?`, R`$u_{n+1} = 2u_n - 1$ and $u_1 = 3$. What is $u_3$?`,
          [[R`$9$`, R`$9$`], [R`$5$`, R`$5$`], [R`$17$`, R`$17$`]],
          [R`$u_2 = 5$, $u_3 = 9$.`, R`$u_2 = 5$, $u_3 = 9$.`])),
      P("Dilyniannau rhifyddol", "Arithmetic sequences",
        T(R`Mewn dilyniant **rhifyddol**, rydych chi'n **adio'r un rhif**, y **gwahaniaeth cyffredin** $d$, bob tro: e.e. $5, 8, 11, 14, \ldots$ ($a = 5$, $d = 3$).

$$u_n = a + (n - 1)d$$
**Swm** $n$ term cyntaf (cyfres rifyddol):
$$S_n = \dfrac{n}{2}\left[2a + (n - 1)d\right] = \dfrac{n}{2}(a + l)$$
lle $l$ yw'r term olaf. (Mae'r syniad yn dod o Gauss: adiwch y gyfres iddi ei hun am yn ôl, ac mae pob pâr yn rhoi $a + l$.)`, R`In an **arithmetic** sequence, you **add the same number**, the **common difference** $d$, each time: e.g. $5, 8, 11, 14, \ldots$ ($a = 5$, $d = 3$).

$$u_n = a + (n - 1)d$$
**Sum** of the first $n$ terms (an arithmetic series):
$$S_n = \dfrac{n}{2}\left[2a + (n - 1)d\right] = \dfrac{n}{2}(a + l)$$
where $l$ is the last term. (The idea comes from Gauss: add the series to itself backwards, and each pair gives $a + l$.)`),
        EX(R`Darganfyddwch swm y $40$ term cyntaf o $5 + 8 + 11 + \ldots$`, R`Find the sum of the first $40$ terms of $5 + 8 + 11 + \ldots$`,
          [R`$a = 5$, $d = 3$, $n = 40$`, R`$S_{40} = \dfrac{40}{2}[10 + 39 \times 3] = 20 \times 127$`, R`$= 2540$`],
          [R`$a = 5$, $d = 3$, $n = 40$`, R`$S_{40} = \dfrac{40}{2}[10 + 39 \times 3] = 20 \times 127$`, R`$= 2540$`]),
        MC(R`Beth yw'r $20$fed term o $7, 4, 1, \ldots$?`, R`What is the $20$th term of $7, 4, 1, \ldots$?`,
          [[R`$-50$`, R`$-50$`], [R`$-53$`, R`$-53$`], [R`$67$`, R`$67$`]],
          [R`$7 + 19(-3) = -50$.`, R`$7 + 19(-3) = -50$.`])),
      P("Dilyniannau geometrig", "Geometric sequences",
        T(R`Mewn dilyniant **geometrig**, rydych chi'n **lluosi â'r un rhif**, y **gymhareb gyffredin** $r$, bob tro: e.e. $2, 6, 18, 54, \ldots$ ($a = 2$, $r = 3$).

$$u_n = ar^{n - 1} \qquad S_n = \dfrac{a(1 - r^n)}{1 - r}$$

**Swm i anfeidredd:** os $|r| < 1$, mae'r termau'n mynd yn llai ac yn llai, ac mae'r swm yn **cydgyfeirio**:
$$S_\infty = \dfrac{a}{1 - r}$$
Os $|r| \ge 1$, nid oes swm i anfeidredd (mae'n **dargyfeirio**).

I ddarganfod $n$ mewn cwestiwn fel "pryd mae'r term yn mynd yn fwy na...", defnyddiwch **logarithmau**. Gofal: mae rhannu â $\ln r$ pan $r < 1$ yn troi'r anhafaledd.`, R`In a **geometric** sequence, you **multiply by the same number**, the **common ratio** $r$, each time: e.g. $2, 6, 18, 54, \ldots$ ($a = 2$, $r = 3$).

$$u_n = ar^{n - 1} \qquad S_n = \dfrac{a(1 - r^n)}{1 - r}$$

**Sum to infinity:** if $|r| < 1$, the terms get smaller and smaller, and the sum **converges**:
$$S_\infty = \dfrac{a}{1 - r}$$
If $|r| \ge 1$, there is no sum to infinity (it **diverges**).

To find $n$ in a question like "when does the term first exceed...", use **logarithms**. Careful: dividing by $\ln r$ when $r < 1$ flips the inequality.`,
          { g: AX({ x: [0, 10.5], y: [0, 17], xt: 1, yt: 2, xl: "n", yl: "Sₙ", yleft: 1, bars: [...Array(10)].map((_, i) => [i + 0.65, i + 1.35, 8 * (1 - 0.5 ** (i + 1)) / 0.5, 0]), fns: [{ f: () => 16, from: 0, to: 10.5, c: 1, dash: 1 }], txt: [[10.3, 16.6, "S∞ = 16", 1, "end"]], cap: [R`$8 + 4 + 2 + 1 + \ldots$: mae $S_n$ yn agosáu at $\dfrac{8}{1 - 0.5} = 16$.`, R`$8 + 4 + 2 + 1 + \ldots$: $S_n$ approaches $\dfrac{8}{1 - 0.5} = 16$.`] }) }),
        EX(R`Mae ail derm cyfres geometrig yn $12$ a'r pumed yn $1.5$. Darganfyddwch $r$, $a$ ac $S_\infty$.`, R`The second term of a geometric series is $12$ and the fifth is $1.5$. Find $r$, $a$ and $S_\infty$.`,
          [R`$ar = 12$, $ar^4 = 1.5$`, R`Rhannu: $r^3 = \dfrac{1.5}{12} = 0.125 \Rightarrow r = 0.5$`, R`$a = 24$`, R`$S_\infty = \dfrac{24}{1 - 0.5} = 48$`],
          [R`$ar = 12$, $ar^4 = 1.5$`, R`Divide: $r^3 = \dfrac{1.5}{12} = 0.125 \Rightarrow r = 0.5$`, R`$a = 24$`, R`$S_\infty = \dfrac{24}{1 - 0.5} = 48$`]),
        MC(R`Ar gyfer pa werth $r$ mae $S_\infty$ yn bodoli?`, R`For which value of $r$ does $S_\infty$ exist?`,
          [[R`$-0.8$`, R`$-0.8$`], [R`$1.2$`, R`$1.2$`], [R`$-1$`, R`$-1$`]],
          [R`Mae angen $|r| < 1$.`, R`You need $|r| < 1$.`])),
      P("Ehangiad binomaidd cyffredinol", "General binomial expansion",
        T(R`Yn Uned 1, roedd $n$ yn gyfanrif positif. Nawr, ar gyfer **unrhyw** $n$ cymarebol (negatif neu ffracsiwn):
$$\begin{aligned}(1 + x)^n = 1 &+ nx + \dfrac{n(n - 1)}{2!}x^2 \\ &+ \dfrac{n(n - 1)(n - 2)}{3!}x^3 + \ldots\end{aligned}$$
Mae hyn yn gyfres **anfeidraidd**, ac mae'n ddilys **dim ond** pan $|x| < 1$.

Ar gyfer $(a + bx)^n$, tynnwch $a$ allan yn gyntaf:
$$(a + bx)^n = a^n\left(1 + \dfrac{b}{a}x\right)^n, \quad \text{dilys ar gyfer } \left|\dfrac{bx}{a}\right| < 1$$`, R`In Unit 1, $n$ was a positive whole number. Now, for **any** rational $n$ (negative or a fraction):
$$\begin{aligned}(1 + x)^n = 1 &+ nx + \dfrac{n(n - 1)}{2!}x^2 \\ &+ \dfrac{n(n - 1)(n - 2)}{3!}x^3 + \ldots\end{aligned}$$
This is an **infinite** series, and it is valid **only** when $|x| < 1$.

For $(a + bx)^n$, take $a$ out first:
$$(a + bx)^n = a^n\left(1 + \dfrac{b}{a}x\right)^n, \quad \text{valid for } \left|\dfrac{bx}{a}\right| < 1$$`),
        EX(R`Ehangwch $(1 - 2x)^{-1/2}$ hyd at y term $x^2$, a nodwch pryd mae'n ddilys.`, R`Expand $(1 - 2x)^{-1/2}$ up to the $x^2$ term, and state when it is valid.`,
          [R`$n = -\tfrac{1}{2}$, ac mae "$x$" yn $-2x$`, R`$1 + (-\tfrac{1}{2})(-2x) + \dfrac{(-\tfrac{1}{2})(-\tfrac{3}{2})}{2}(-2x)^2$`, R`$= 1 + x + \tfrac{3}{8}(4x^2) = 1 + x + \tfrac{3}{2}x^2$`, R`Dilys ar gyfer $|2x| < 1$, h.y. $|x| < \tfrac{1}{2}$`],
          [R`$n = -\tfrac{1}{2}$, and "$x$" is $-2x$`, R`$1 + (-\tfrac{1}{2})(-2x) + \dfrac{(-\tfrac{1}{2})(-\tfrac{3}{2})}{2}(-2x)^2$`, R`$= 1 + x + \tfrac{3}{8}(4x^2) = 1 + x + \tfrac{3}{2}x^2$`, R`Valid for $|2x| < 1$, i.e. $|x| < \tfrac{1}{2}$`]),
        MC(R`Pryd mae ehangiad $(4 + x)^{-1}$ yn ddilys?`, R`When is the expansion of $(4 + x)^{-1}$ valid?`,
          [[R`$|x| < 4$`, R`$|x| < 4$`], [R`$|x| < 1$`, R`$|x| < 1$`], [R`$|x| < \tfrac{1}{4}$`, R`$|x| < \tfrac{1}{4}$`]],
          [R`$4^{-1}(1 + \tfrac{x}{4})^{-1}$: mae angen $\left|\tfrac{x}{4}\right| < 1$.`, R`$4^{-1}(1 + \tfrac{x}{4})^{-1}$: you need $\left|\tfrac{x}{4}\right| < 1$.`]))
    ] },

    // ======================= FURTHER TRIGONOMETRY =======================
    trig2: { parts: [
      P("Radianau", "Radians",
        T(R`Mae **radian** yn ffordd arall o fesur onglau. Un radian yw'r ongl yng nghanol cylch pan mae hyd yr arc **yn hafal i'r radiws**. Gan fod y cylchedd yn $2\pi r$:
$$2\pi \text{ rad} = 360° \qquad \pi \text{ rad} = 180°$$
Trosi: lluoswch â $\dfrac{\pi}{180}$ (gradd i radian) neu $\dfrac{180}{\pi}$ (radian i radd). Onglau cyffredin: $\dfrac{\pi}{6} = 30°$, $\dfrac{\pi}{4} = 45°$, $\dfrac{\pi}{3} = 60°$, $\dfrac{\pi}{2} = 90°$.

Gydag onglau mewn radianau, mae fformiwlâu'r cylch yn symlach:
$$\text{hyd arc } s = r\theta \qquad \text{arwynebedd sector } A = \tfrac{1}{2}r^2\theta$$`, R`A **radian** is another way to measure angles. One radian is the angle at the centre of a circle when the arc length is **equal to the radius**. Since the circumference is $2\pi r$:
$$2\pi \text{ rad} = 360° \qquad \pi \text{ rad} = 180°$$
Converting: multiply by $\dfrac{\pi}{180}$ (degrees to radians) or $\dfrac{180}{\pi}$ (radians to degrees). Common angles: $\dfrac{\pi}{6} = 30°$, $\dfrac{\pi}{4} = 45°$, $\dfrac{\pi}{3} = 60°$, $\dfrac{\pi}{2} = 90°$.

With angles in radians, the circle formulas are simpler:
$$\text{arc length } s = r\theta \qquad \text{sector area } A = \tfrac{1}{2}r^2\theta$$`,
          { g: { x: [-0.9, 3.8], y: [-0.6, 3.3], equal: 1, axes: 0, fixed: 1, par: [{ p: (t) => [3 * Math.cos(t), 3 * Math.sin(t)], t: [0, 1.0], c: 1 }, { p: (t) => [3 * Math.cos(t), 3 * Math.sin(t)], t: [1.0, 1.75], c: 3 }, { p: (t) => [0.6 * Math.cos(t), 0.6 * Math.sin(t)], t: [0, 1.0], c: 9 }], polys: [[[[0, 0], ...[...Array(21)].map((_, i) => [3 * Math.cos(i / 20), 3 * Math.sin(i / 20)])], 0, 0.15]], lines: [[0, 0, 3, 0, 9], [0, 0, 3 * Math.cos(1), 3 * Math.sin(1), 9]], txt: [[1.5, -0.25, "r", 9], [0.65, 1.45, "r", 9, "end"], [3.05, 1.55, "s = r", 1, "start"], [0.85, 0.35, "1 rad", 9, "start"]], cap: [R`Pan mae'r arc yn hafal i'r radiws, yr ongl yw $1$ radian ($\approx 57.3°$).`, R`When the arc equals the radius, the angle is $1$ radian ($\approx 57.3°$).`] } }),
        T(R`**Brasamcanion onglau bach** (radianau yn unig, $\theta$ yn fach):
$$\sin\theta \approx \theta \qquad \tan\theta \approx \theta \qquad \cos\theta \approx 1 - \dfrac{\theta^2}{2}$$`, R`**Small angle approximations** (radians only, $\theta$ small):
$$\sin\theta \approx \theta \qquad \tan\theta \approx \theta \qquad \cos\theta \approx 1 - \dfrac{\theta^2}{2}$$`),
        EX(R`Mae gan sector radiws $8$ cm ac ongl $\dfrac{\pi}{4}$. Darganfyddwch hyd yr arc a'r arwynebedd.`, R`A sector has radius $8$ cm and angle $\dfrac{\pi}{4}$. Find the arc length and the area.`,
          [R`$s = 8 \times \dfrac{\pi}{4} = 2\pi = 6.28$ cm`, R`$A = \tfrac{1}{2} \times 64 \times \dfrac{\pi}{4} = 8\pi = 25.1$ cm$^2$`],
          [R`$s = 8 \times \dfrac{\pi}{4} = 2\pi = 6.28$ cm`, R`$A = \tfrac{1}{2} \times 64 \times \dfrac{\pi}{4} = 8\pi = 25.1$ cm$^2$`]),
        MC(R`Beth yw $120°$ mewn radianau?`, R`What is $120°$ in radians?`,
          [[R`$\dfrac{2\pi}{3}$`, R`$\dfrac{2\pi}{3}$`], [R`$\dfrac{3\pi}{2}$`, R`$\dfrac{3\pi}{2}$`], [R`$\dfrac{\pi}{3}$`, R`$\dfrac{\pi}{3}$`]],
          [R`$120 \times \dfrac{\pi}{180} = \dfrac{2\pi}{3}$.`, R`$120 \times \dfrac{\pi}{180} = \dfrac{2\pi}{3}$.`])),
      P("Sec, cosec, cot a ffwythiannau gwrthdro", "Sec, cosec, cot and inverse functions",
        T(R`Tri ffwythiant **cilyddol**:
$$\begin{gathered}\sec\theta = \dfrac{1}{\cos\theta} \qquad \operatorname{cosec}\theta = \dfrac{1}{\sin\theta} \\ \cot\theta = \dfrac{1}{\tan\theta} = \dfrac{\cos\theta}{\sin\theta}\end{gathered}$$
(Awgrym: mae'r **trydydd** llythyren yn dweud pa un: se**c** → **c**os, co**s**ec → **s**in, co**t** → **t**an.)

Rhannwch $\sin^2\theta + \cos^2\theta = 1$ â $\cos^2\theta$ neu â $\sin^2\theta$ i gael:
$$1 + \tan^2\theta = \sec^2\theta \qquad 1 + \cot^2\theta = \operatorname{cosec}^2\theta$$

**Ffwythiannau gwrthdro** $\arcsin x$, $\arccos x$, $\arctan x$: mae'r parthau wedi'u cyfyngu fel eu bod yn unwaith-i-unwaith. Amrediadau: $\arcsin$ a $\arctan$ yn $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$; $\arccos$ yn $[0, \pi]$.`, R`Three **reciprocal** functions:
$$\begin{gathered}\sec\theta = \dfrac{1}{\cos\theta} \qquad \operatorname{cosec}\theta = \dfrac{1}{\sin\theta} \\ \cot\theta = \dfrac{1}{\tan\theta} = \dfrac{\cos\theta}{\sin\theta}\end{gathered}$$
(Tip: the **third** letter tells you which: se**c** → **c**os, co**s**ec → **s**in, co**t** → **t**an.)

Divide $\sin^2\theta + \cos^2\theta = 1$ by $\cos^2\theta$ or by $\sin^2\theta$ to get:
$$1 + \tan^2\theta = \sec^2\theta \qquad 1 + \cot^2\theta = \operatorname{cosec}^2\theta$$

**Inverse functions** $\arcsin x$, $\arccos x$, $\arctan x$: the domains are restricted so they are one-to-one. Ranges: $\arcsin$ and $\arctan$ in $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$; $\arccos$ in $[0, \pi]$.`),
        EX(R`Datryswch $2\tan^2\theta + \sec\theta = 1$ ar gyfer $0 \le \theta < 360°$.`, R`Solve $2\tan^2\theta + \sec\theta = 1$ for $0 \le \theta < 360°$.`,
          [R`$2(\sec^2\theta - 1) + \sec\theta = 1 \Rightarrow 2\sec^2\theta + \sec\theta - 3 = 0$`, R`$(2\sec\theta + 3)(\sec\theta - 1) = 0$`, R`$\sec\theta = 1 \Rightarrow \cos\theta = 1 \Rightarrow \theta = 0°$`, R`$\sec\theta = -\tfrac{3}{2} \Rightarrow \cos\theta = -\tfrac{2}{3} \Rightarrow \theta = 131.8°, 228.2°$`],
          [R`$2(\sec^2\theta - 1) + \sec\theta = 1 \Rightarrow 2\sec^2\theta + \sec\theta - 3 = 0$`, R`$(2\sec\theta + 3)(\sec\theta - 1) = 0$`, R`$\sec\theta = 1 \Rightarrow \cos\theta = 1 \Rightarrow \theta = 0°$`, R`$\sec\theta = -\tfrac{3}{2} \Rightarrow \cos\theta = -\tfrac{2}{3} \Rightarrow \theta = 131.8°, 228.2°$`]),
        MC(R`Beth yw $1 + \tan^2\theta$?`, R`What is $1 + \tan^2\theta$?`,
          [[R`$\sec^2\theta$`, R`$\sec^2\theta$`], [R`$\operatorname{cosec}^2\theta$`, R`$\operatorname{cosec}^2\theta$`], [R`$\cos^2\theta$`, R`$\cos^2\theta$`]],
          [R`Rhannu $\sin^2 + \cos^2 = 1$ â $\cos^2\theta$.`, R`Divide $\sin^2 + \cos^2 = 1$ by $\cos^2\theta$.`])),
      P("Fformiwlâu adio ac ongl ddwbl", "Addition and double angle formulae",
        T(R`**Fformiwlâu adio** (yn y llyfryn fformiwlâu):
$$\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$$
$$\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$$
$$\tan(A \pm B) = \dfrac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$$
(Sylwch: mae'r arwydd yn **newid** yn y fformiwla $\cos$.)

Rhowch $B = A$ i gael yr **onglau dwbl**:
$$\sin 2A = 2\sin A\cos A$$
$$\begin{aligned}\cos 2A &= \cos^2 A - \sin^2 A \\ &= 2\cos^2 A - 1 \\ &= 1 - 2\sin^2 A\end{aligned}$$
$$\tan 2A = \dfrac{2\tan A}{1 - \tan^2 A}$$
Dewiswch y ffurf $\cos 2A$ sy'n gadael **un** ffwythiant yn unig yn yr hafaliad.`, R`**Addition formulae** (in the formula booklet):
$$\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$$
$$\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$$
$$\tan(A \pm B) = \dfrac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$$
(Note: the sign **flips** in the $\cos$ formula.)

Put $B = A$ to get the **double angles**:
$$\sin 2A = 2\sin A\cos A$$
$$\begin{aligned}\cos 2A &= \cos^2 A - \sin^2 A \\ &= 2\cos^2 A - 1 \\ &= 1 - 2\sin^2 A\end{aligned}$$
$$\tan 2A = \dfrac{2\tan A}{1 - \tan^2 A}$$
Choose the $\cos 2A$ form that leaves only **one** function in the equation.`),
        EX(R`Datryswch $\cos 2x = 3\sin x - 1$ ar gyfer $0 \le x < 360°$.`, R`Solve $\cos 2x = 3\sin x - 1$ for $0 \le x < 360°$.`,
          [R`Mae $\sin x$ yn y fformiwla, felly $\cos 2x = 1 - 2\sin^2 x$`, R`$1 - 2\sin^2 x = 3\sin x - 1 \Rightarrow 2\sin^2 x + 3\sin x - 2 = 0$`, R`$(2\sin x - 1)(\sin x + 2) = 0$`, R`$\sin x = \tfrac{1}{2}$ ($\sin x = -2$ yn amhosibl): $x = 30°, 150°$`],
          [R`There is $\sin x$ in the equation, so $\cos 2x = 1 - 2\sin^2 x$`, R`$1 - 2\sin^2 x = 3\sin x - 1 \Rightarrow 2\sin^2 x + 3\sin x - 2 = 0$`, R`$(2\sin x - 1)(\sin x + 2) = 0$`, R`$\sin x = \tfrac{1}{2}$ ($\sin x = -2$ is impossible): $x = 30°, 150°$`]),
        MC(R`Beth yw $\sin 75°$ yn union? (Defnyddiwch $45° + 30°$.)`, R`What is $\sin 75°$ exactly? (Use $45° + 30°$.)`,
          [[R`$\dfrac{\sqrt{6} + \sqrt{2}}{4}$`, R`$\dfrac{\sqrt{6} + \sqrt{2}}{4}$`], [R`$\dfrac{\sqrt{6} - \sqrt{2}}{4}$`, R`$\dfrac{\sqrt{6} - \sqrt{2}}{4}$`], [R`$\dfrac{\sqrt{3} + 1}{2}$`, R`$\dfrac{\sqrt{3} + 1}{2}$`]],
          [R`$\tfrac{\sqrt{2}}{2} \cdot \tfrac{\sqrt{3}}{2} + \tfrac{\sqrt{2}}{2} \cdot \tfrac{1}{2}$.`, R`$\tfrac{\sqrt{2}}{2} \cdot \tfrac{\sqrt{3}}{2} + \tfrac{\sqrt{2}}{2} \cdot \tfrac{1}{2}$.`])),
      P("Ffurf $R\\cos(\\theta - \\alpha)$", "The form $R\\cos(\\theta - \\alpha)$",
        T(R`Gellir ysgrifennu $a\cos\theta + b\sin\theta$ fel **un** ton:
$$a\cos\theta + b\sin\theta = R\cos(\theta - \alpha)$$
Ehangwch: $R\cos\theta\cos\alpha + R\sin\theta\sin\alpha$, a chymharwch y cyfernodau:
$$\begin{gathered}R\cos\alpha = a, \quad R\sin\alpha = b \\ \Rightarrow\quad R = \sqrt{a^2 + b^2}, \quad \tan\alpha = \dfrac{b}{a}\end{gathered}$$
Mae'r un dull yn gweithio ar gyfer $R\sin(\theta \pm \alpha)$ neu $R\cos(\theta + \alpha)$: ehangwch y ffurf a gofynnir amdani bob amser.

**Pam?** Mae'n gwneud hafaliadau'n hawdd i'w datrys, ac yn rhoi'r **mwyaf** ($R$) a'r **lleiaf** ($-R$) ar unwaith.`, R`$a\cos\theta + b\sin\theta$ can be written as **one** wave:
$$a\cos\theta + b\sin\theta = R\cos(\theta - \alpha)$$
Expand: $R\cos\theta\cos\alpha + R\sin\theta\sin\alpha$, and compare coefficients:
$$\begin{gathered}R\cos\alpha = a, \quad R\sin\alpha = b \\ \Rightarrow\quad R = \sqrt{a^2 + b^2}, \quad \tan\alpha = \dfrac{b}{a}\end{gathered}$$
The same method works for $R\sin(\theta \pm \alpha)$ or $R\cos(\theta + \alpha)$: always expand the form you are asked for.

**Why?** It makes equations easy to solve, and gives the **maximum** ($R$) and **minimum** ($-R$) straight away.`,
          { g: AX({ x: [0, 360], y: [-5.8, 5.8], xt: 60, yt: 1, xl: "θ°", fns: [{ f: (x) => 3 * Math.cos(x * Math.PI / 180) + 4 * Math.sin(x * Math.PI / 180), to: 360, c: 0 }, { f: () => 5, to: 360, c: 3, dash: 1 }, { f: () => -5, to: 360, c: 3, dash: 1 }], pts: [[53.13, 5, "(53.1°, 5)", 1]], cap: [R`$3\cos\theta + 4\sin\theta = 5\cos(\theta - 53.1°)$: mwyaf $5$, lleiaf $-5$.`, R`$3\cos\theta + 4\sin\theta = 5\cos(\theta - 53.1°)$: maximum $5$, minimum $-5$.`] }) }),
        EX(R`Ysgrifennwch $3\cos\theta + 4\sin\theta$ fel $R\cos(\theta - \alpha)$ a datryswch $3\cos\theta + 4\sin\theta = 2$ ar gyfer $0 \le \theta < 360°$.`, R`Write $3\cos\theta + 4\sin\theta$ as $R\cos(\theta - \alpha)$ and solve $3\cos\theta + 4\sin\theta = 2$ for $0 \le \theta < 360°$.`,
          [R`$R = \sqrt{9 + 16} = 5$, $\tan\alpha = \tfrac{4}{3} \Rightarrow \alpha = 53.13°$`, R`$5\cos(\theta - 53.13°) = 2 \Rightarrow \cos(\theta - 53.13°) = 0.4$`, R`$\theta - 53.13° = 66.42°$ neu $293.58°$ (neu $-66.42°$)`, R`$\theta = 119.6°$ neu $\theta = 346.7°$`],
          [R`$R = \sqrt{9 + 16} = 5$, $\tan\alpha = \tfrac{4}{3} \Rightarrow \alpha = 53.13°$`, R`$5\cos(\theta - 53.13°) = 2 \Rightarrow \cos(\theta - 53.13°) = 0.4$`, R`$\theta - 53.13° = 66.42°$ or $293.58°$ (or $-66.42°$)`, R`$\theta = 119.6°$ or $\theta = 346.7°$`]),
        MC(R`Beth yw gwerth mwyaf $5\sin\theta - 12\cos\theta$?`, R`What is the maximum value of $5\sin\theta - 12\cos\theta$?`,
          [[R`$13$`, R`$13$`], [R`$17$`, R`$17$`], [R`$7$`, R`$7$`]],
          [R`$R = \sqrt{25 + 144} = 13$.`, R`$R = \sqrt{25 + 144} = 13$.`]))
    ] },

    // ======================= FURTHER DIFFERENTIATION =======================
    diff2: { parts: [
      P("Deilliannau safonol", "Standard derivatives",
        T(R`Yn Uned 1, roeddech chi'n differu $x^n$. Dyma'r ffwythiannau newydd (gydag $x$ mewn **radianau** ar gyfer trig):

| $y$ | $\dfrac{dy}{dx}$ |
|---|---|
| $e^{kx}$ | $ke^{kx}$ |
| $\ln x$ | $\dfrac{1}{x}$ |
| $a^x$ | $a^x\ln a$ |
| $\sin kx$ | $k\cos kx$ |
| $\cos kx$ | $-k\sin kx$ |
| $\tan kx$ | $k\sec^2 kx$ |

Mae'r rhain yn dod o'r egwyddorion cyntaf; er enghraifft, mae $\sin x$ yn rhoi $\cos x$ gan ddefnyddio'r brasamcanion onglau bach. Dyna pam mae'n **rhaid** defnyddio radianau.`, R`In Unit 1, you differentiated $x^n$. Here are the new functions (with $x$ in **radians** for trig):

| $y$ | $\dfrac{dy}{dx}$ |
|---|---|
| $e^{kx}$ | $ke^{kx}$ |
| $\ln x$ | $\dfrac{1}{x}$ |
| $a^x$ | $a^x\ln a$ |
| $\sin kx$ | $k\cos kx$ |
| $\cos kx$ | $-k\sin kx$ |
| $\tan kx$ | $k\sec^2 kx$ |

These come from first principles; for example, $\sin x$ gives $\cos x$ using the small angle approximations. That's why you **must** use radians.`),
        MC(R`Beth yw $\dfrac{d}{dx}(\cos 3x)$?`, R`What is $\dfrac{d}{dx}(\cos 3x)$?`,
          [[R`$-3\sin 3x$`, R`$-3\sin 3x$`], [R`$3\sin 3x$`, R`$3\sin 3x$`], [R`$-\sin 3x$`, R`$-\sin 3x$`]],
          [R`Mae $\cos$ yn rhoi $-\sin$, ac mae'r $3$ yn dod allan.`, R`$\cos$ gives $-\sin$, and the $3$ comes out.`])),
      P("Y rheolau cadwyn, lluoswm a chyniferydd", "The chain, product and quotient rules",
        T(R`**Rheol gadwyn** (ffwythiant o ffwythiant): differwch y "tu allan", gan adael y tu mewn, yna lluoswch â deilliad y tu mewn:
$$\dfrac{dy}{dx} = \dfrac{dy}{du} \times \dfrac{du}{dx}$$
e.e. $y = (3x^2 + 1)^5$: $\dfrac{dy}{dx} = 5(3x^2 + 1)^4 \times 6x$.

**Rheol lluoswm** ($y = uv$, dau ffwythiant wedi'u lluosi):
$$\dfrac{dy}{dx} = u\dfrac{dv}{dx} + v\dfrac{du}{dx}$$

**Rheol cyniferydd** ($y = \dfrac{u}{v}$):
$$\dfrac{dy}{dx} = \dfrac{v\dfrac{du}{dx} - u\dfrac{dv}{dx}}{v^2}$$`, R`**Chain rule** (a function of a function): differentiate the "outside", leaving the inside alone, then multiply by the derivative of the inside:
$$\dfrac{dy}{dx} = \dfrac{dy}{du} \times \dfrac{du}{dx}$$
e.g. $y = (3x^2 + 1)^5$: $\dfrac{dy}{dx} = 5(3x^2 + 1)^4 \times 6x$.

**Product rule** ($y = uv$, two functions multiplied):
$$\dfrac{dy}{dx} = u\dfrac{dv}{dx} + v\dfrac{du}{dx}$$

**Quotient rule** ($y = \dfrac{u}{v}$):
$$\dfrac{dy}{dx} = \dfrac{v\dfrac{du}{dx} - u\dfrac{dv}{dx}}{v^2}$$`,
          { key: [["Rheol gadwyn", "Chain rule", "Ffwythiant o fewn ffwythiant", "A function inside a function"], ["Rheol lluoswm", "Product rule", "Dau ffwythiant wedi'u lluosi", "Two functions multiplied"], ["Rheol cyniferydd", "Quotient rule", "Un ffwythiant wedi'i rannu ag un arall", "One function divided by another"]] }),
        EX(R`Differwch $y = x^2e^{3x}$.`, R`Differentiate $y = x^2e^{3x}$.`,
          [R`$u = x^2$, $v = e^{3x}$; $u' = 2x$, $v' = 3e^{3x}$`, R`$\dfrac{dy}{dx} = x^2(3e^{3x}) + e^{3x}(2x)$`, R`$= xe^{3x}(3x + 2)$`],
          [R`$u = x^2$, $v = e^{3x}$; $u' = 2x$, $v' = 3e^{3x}$`, R`$\dfrac{dy}{dx} = x^2(3e^{3x}) + e^{3x}(2x)$`, R`$= xe^{3x}(3x + 2)$`]),
        EX(R`Differwch $y = \dfrac{\ln x}{x}$ a darganfyddwch y pwynt arhosol.`, R`Differentiate $y = \dfrac{\ln x}{x}$ and find the stationary point.`,
          [R`$\dfrac{dy}{dx} = \dfrac{x \cdot \tfrac{1}{x} - \ln x \cdot 1}{x^2} = \dfrac{1 - \ln x}{x^2}$`, R`$= 0$ pan $\ln x = 1$, h.y. $x = e$`, R`Pwynt arhosol $\left(e, \dfrac{1}{e}\right)$`],
          [R`$\dfrac{dy}{dx} = \dfrac{x \cdot \tfrac{1}{x} - \ln x \cdot 1}{x^2} = \dfrac{1 - \ln x}{x^2}$`, R`$= 0$ when $\ln x = 1$, i.e. $x = e$`, R`Stationary point $\left(e, \dfrac{1}{e}\right)$`]),
        MC(R`Beth yw $\dfrac{d}{dx}\ln(x^2 + 1)$?`, R`What is $\dfrac{d}{dx}\ln(x^2 + 1)$?`,
          [[R`$\dfrac{2x}{x^2 + 1}$`, R`$\dfrac{2x}{x^2 + 1}$`], [R`$\dfrac{1}{x^2 + 1}$`, R`$\dfrac{1}{x^2 + 1}$`], [R`$\dfrac{1}{2x}$`, R`$\dfrac{1}{2x}$`]],
          [R`Rheol gadwyn: $\dfrac{1}{u} \times u'$.`, R`Chain rule: $\dfrac{1}{u} \times u'$.`])),
      P("Differu ymhlyg a chyfraddau cysylltiedig", "Implicit differentiation and connected rates",
        T(R`**Differu ymhlyg:** pan nad yw'n hawdd gwneud $y$ yn destun (e.e. $x^2 + xy + y^2 = 7$), differwch bob term mewn perthynas ag $x$. Pan fyddwch chi'n differu term $y$, lluoswch â $\dfrac{dy}{dx}$ (rheol gadwyn):
$$\dfrac{d}{dx}(y^2) = 2y\dfrac{dy}{dx} \qquad \dfrac{d}{dx}(xy) = x\dfrac{dy}{dx} + y$$
Yna casglwch y termau $\dfrac{dy}{dx}$ a'i wneud yn destun.

**Cyfraddau cysylltiedig:** os yw $A$ yn dibynnu ar $r$, a $r$ yn newid gydag amser, yna:
$$\dfrac{dA}{dt} = \dfrac{dA}{dr} \times \dfrac{dr}{dt}$$

**Cynyddu a lleihau:** mae $f$ yn cynyddu lle mae $f'(x) > 0$. **Ceugrwm/amgrwm:** $f''(x) < 0$ yw ceugrwm, $f''(x) > 0$ yw amgrwm. Mae **pwynt ffurfdro** lle mae $f''(x)$ yn newid arwydd.`, R`**Implicit differentiation:** when it isn't easy to make $y$ the subject (e.g. $x^2 + xy + y^2 = 7$), differentiate every term with respect to $x$. When you differentiate a $y$ term, multiply by $\dfrac{dy}{dx}$ (chain rule):
$$\dfrac{d}{dx}(y^2) = 2y\dfrac{dy}{dx} \qquad \dfrac{d}{dx}(xy) = x\dfrac{dy}{dx} + y$$
Then collect the $\dfrac{dy}{dx}$ terms and make it the subject.

**Connected rates:** if $A$ depends on $r$, and $r$ changes with time, then:
$$\dfrac{dA}{dt} = \dfrac{dA}{dr} \times \dfrac{dr}{dt}$$

**Increasing and decreasing:** $f$ is increasing where $f'(x) > 0$. **Concave/convex:** $f''(x) < 0$ is concave, $f''(x) > 0$ is convex. A **point of inflection** is where $f''(x)$ changes sign.`),
        EX(R`Darganfyddwch raddiant $x^2 + xy + y^2 = 7$ yn $(1, 2)$.`, R`Find the gradient of $x^2 + xy + y^2 = 7$ at $(1, 2)$.`,
          [R`$2x + x\dfrac{dy}{dx} + y + 2y\dfrac{dy}{dx} = 0$`, R`$\dfrac{dy}{dx}(x + 2y) = -(2x + y)$`, R`$\dfrac{dy}{dx} = -\dfrac{2x + y}{x + 2y} = -\dfrac{4}{5}$`],
          [R`$2x + x\dfrac{dy}{dx} + y + 2y\dfrac{dy}{dx} = 0$`, R`$\dfrac{dy}{dx}(x + 2y) = -(2x + y)$`, R`$\dfrac{dy}{dx} = -\dfrac{2x + y}{x + 2y} = -\dfrac{4}{5}$`]),
        EX(R`Mae radiws cylch yn cynyddu ar $0.5$ cm s$^{-1}$. Pa mor gyflym mae'r arwynebedd yn cynyddu pan $r = 6$ cm?`, R`The radius of a circle increases at $0.5$ cm s$^{-1}$. How fast is the area increasing when $r = 6$ cm?`,
          [R`$A = \pi r^2 \Rightarrow \dfrac{dA}{dr} = 2\pi r$`, R`$\dfrac{dA}{dt} = 2\pi(6) \times 0.5 = 6\pi$`, R`$= 18.8$ cm$^2$ s$^{-1}$`],
          [R`$A = \pi r^2 \Rightarrow \dfrac{dA}{dr} = 2\pi r$`, R`$\dfrac{dA}{dt} = 2\pi(6) \times 0.5 = 6\pi$`, R`$= 18.8$ cm$^2$ s$^{-1}$`]),
        MC(R`Beth yw $\dfrac{d}{dx}(y^3)$?`, R`What is $\dfrac{d}{dx}(y^3)$?`,
          [[R`$3y^2\dfrac{dy}{dx}$`, R`$3y^2\dfrac{dy}{dx}$`], [R`$3y^2$`, R`$3y^2$`], [R`$3x^2$`, R`$3x^2$`]],
          [R`Rheol gadwyn: differu mewn perthynas ag $y$, yna lluosi â $\dfrac{dy}{dx}$.`, R`Chain rule: differentiate with respect to $y$, then multiply by $\dfrac{dy}{dx}$.`]))
    ] },

    // ======================= FURTHER INTEGRATION =======================
    int2: { parts: [
      P("Integrynnau safonol", "Standard integrals",
        T(R`Integru yw differu am yn ôl. Gwrthdrowch y tabl deilliadau (ac ychwanegwch $+ c$):

| $f(x)$ | $\int f(x)\,dx$ |
|---|---|
| $e^{kx}$ | $\dfrac{1}{k}e^{kx}$ |
| $\dfrac{1}{x}$ | $\ln\lvert x\rvert$ |
| $\cos kx$ | $\dfrac{1}{k}\sin kx$ |
| $\sin kx$ | $-\dfrac{1}{k}\cos kx$ |
| $\sec^2 kx$ | $\dfrac{1}{k}\tan kx$ |
| $(ax + b)^n$ | $\dfrac{(ax + b)^{n+1}}{a(n + 1)}$ |

**Rheol $\dfrac{f'(x)}{f(x)}$:** os yw'r rhifiadur yn ddeilliad yr enwadur:
$$\int \dfrac{f'(x)}{f(x)}\,dx = \ln|f(x)| + c$$`, R`Integration is differentiation backwards. Reverse the table of derivatives (and add $+ c$):

| $f(x)$ | $\int f(x)\,dx$ |
|---|---|
| $e^{kx}$ | $\dfrac{1}{k}e^{kx}$ |
| $\dfrac{1}{x}$ | $\ln\lvert x\rvert$ |
| $\cos kx$ | $\dfrac{1}{k}\sin kx$ |
| $\sin kx$ | $-\dfrac{1}{k}\cos kx$ |
| $\sec^2 kx$ | $\dfrac{1}{k}\tan kx$ |
| $(ax + b)^n$ | $\dfrac{(ax + b)^{n+1}}{a(n + 1)}$ |

**The $\dfrac{f'(x)}{f(x)}$ rule:** if the numerator is the derivative of the denominator:
$$\int \dfrac{f'(x)}{f(x)}\,dx = \ln|f(x)| + c$$`),
        EX(R`Darganfyddwch $\displaystyle\int \dfrac{6x}{3x^2 + 5}\,dx$ a $\displaystyle\int_0^{\pi/6} \cos 3x\,dx$.`, R`Find $\displaystyle\int \dfrac{6x}{3x^2 + 5}\,dx$ and $\displaystyle\int_0^{\pi/6} \cos 3x\,dx$.`,
          [R`$6x$ yw deilliad $3x^2 + 5$: $\ln(3x^2 + 5) + c$`, R`$\left[\tfrac{1}{3}\sin 3x\right]_0^{\pi/6} = \tfrac{1}{3}\sin\dfrac{\pi}{2} - 0 = \tfrac{1}{3}$`],
          [R`$6x$ is the derivative of $3x^2 + 5$: $\ln(3x^2 + 5) + c$`, R`$\left[\tfrac{1}{3}\sin 3x\right]_0^{\pi/6} = \tfrac{1}{3}\sin\dfrac{\pi}{2} - 0 = \tfrac{1}{3}$`]),
        T(R`**Integrynnau trig gyda sgwariau:** defnyddiwch unfathiannau i newid y ffurf:
- $\sin^2 x = \tfrac{1}{2}(1 - \cos 2x)$ a $\cos^2 x = \tfrac{1}{2}(1 + \cos 2x)$;
- $\tan^2 x = \sec^2 x - 1$.`, R`**Trig integrals with squares:** use identities to change the form:
- $\sin^2 x = \tfrac{1}{2}(1 - \cos 2x)$ and $\cos^2 x = \tfrac{1}{2}(1 + \cos 2x)$;
- $\tan^2 x = \sec^2 x - 1$.`),
        MC(R`Beth yw $\displaystyle\int e^{-2x}\,dx$?`, R`What is $\displaystyle\int e^{-2x}\,dx$?`,
          [[R`$-\tfrac{1}{2}e^{-2x} + c$`, R`$-\tfrac{1}{2}e^{-2x} + c$`], [R`$-2e^{-2x} + c$`, R`$-2e^{-2x} + c$`], [R`$e^{-2x} + c$`, R`$e^{-2x} + c$`]],
          [R`Rhannwch â $k = -2$.`, R`Divide by $k = -2$.`])),
      P("Ffracsiynau rhannol", "Partial fractions",
        T(R`Mae'n anodd integru $\dfrac{5x + 1}{(x - 1)(x + 2)}$ fel y mae, ond mae'n hawdd os ydym yn ei **hollti** yn ffracsiynau symlach:
$$\dfrac{5x + 1}{(x - 1)(x + 2)} = \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$$
Lluoswch y ddwy ochr â'r enwadur: $5x + 1 = A(x + 2) + B(x - 1)$. Yna rhowch werthoedd $x$ sy'n gwneud un term yn sero:
- $x = 1$: $6 = 3A \Rightarrow A = 2$
- $x = -2$: $-9 = -3B \Rightarrow B = 3$

**Ffactor wedi'i ailadrodd** $(x - a)^2$: defnyddiwch $\dfrac{A}{x - a} + \dfrac{B}{(x - a)^2}$, a chymharwch gyfernodau ar gyfer y cysonyn olaf.`, R`$\dfrac{5x + 1}{(x - 1)(x + 2)}$ is hard to integrate as it is, but it is easy if we **split** it into simpler fractions:
$$\dfrac{5x + 1}{(x - 1)(x + 2)} = \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$$
Multiply both sides by the denominator: $5x + 1 = A(x + 2) + B(x - 1)$. Then put in values of $x$ that make one term zero:
- $x = 1$: $6 = 3A \Rightarrow A = 2$
- $x = -2$: $-9 = -3B \Rightarrow B = 3$

**Repeated factor** $(x - a)^2$: use $\dfrac{A}{x - a} + \dfrac{B}{(x - a)^2}$, and compare coefficients for the last constant.`),
        EX(R`Darganfyddwch $\displaystyle\int_2^4 \dfrac{5x + 1}{(x - 1)(x + 2)}\,dx$.`, R`Find $\displaystyle\int_2^4 \dfrac{5x + 1}{(x - 1)(x + 2)}\,dx$.`,
          [R`$= \displaystyle\int_2^4 \left(\dfrac{2}{x - 1} + \dfrac{3}{x + 2}\right)dx$`, R`$= \left[2\ln(x - 1) + 3\ln(x + 2)\right]_2^4$`, R`$= (2\ln 3 + 3\ln 6) - (0 + 3\ln 4) = 2\ln 3 + 3\ln\tfrac{3}{2}$`, R`$= \ln\left(9 \times \tfrac{27}{8}\right) = \ln\dfrac{243}{8} = 3.41$`],
          [R`$= \displaystyle\int_2^4 \left(\dfrac{2}{x - 1} + \dfrac{3}{x + 2}\right)dx$`, R`$= \left[2\ln(x - 1) + 3\ln(x + 2)\right]_2^4$`, R`$= (2\ln 3 + 3\ln 6) - (0 + 3\ln 4) = 2\ln 3 + 3\ln\tfrac{3}{2}$`, R`$= \ln\left(9 \times \tfrac{27}{8}\right) = \ln\dfrac{243}{8} = 3.41$`]),
        MC(R`Pa ffurf sy'n gywir ar gyfer $\dfrac{3x}{(x + 1)(x - 2)^2}$?`, R`Which form is correct for $\dfrac{3x}{(x + 1)(x - 2)^2}$?`,
          [[R`$\dfrac{A}{x + 1} + \dfrac{B}{x - 2} + \dfrac{C}{(x - 2)^2}$`, R`$\dfrac{A}{x + 1} + \dfrac{B}{x - 2} + \dfrac{C}{(x - 2)^2}$`], [R`$\dfrac{A}{x + 1} + \dfrac{B}{(x - 2)^2}$`, R`$\dfrac{A}{x + 1} + \dfrac{B}{(x - 2)^2}$`], [R`$\dfrac{A}{x + 1} + \dfrac{Bx}{(x - 2)^2}$`, R`$\dfrac{A}{x + 1} + \dfrac{Bx}{(x - 2)^2}$`]],
          [R`Mae angen y ddau bŵer ar gyfer ffactor wedi'i ailadrodd.`, R`A repeated factor needs both powers.`])),
      P("Integru drwy amnewid", "Integration by substitution",
        T(R`Amnewid yw'r **rheol gadwyn am yn ôl**. Dewiswch $u$ (y "tu mewn" fel arfer), yna:
1. Darganfyddwch $\dfrac{du}{dx}$ ac ysgrifennwch $dx$ yn nhermau $du$.
2. Newidiwch **bopeth** i $u$ (gan gynnwys $dx$ a'r **terfannau**, os yw'n integryn pendant).
3. Integrwch mewn perthynas ag $u$.

Os ydych chi wedi newid y terfannau, nid oes angen newid yn ôl i $x$.`, R`Substitution is the **chain rule backwards**. Choose $u$ (usually the "inside"), then:
1. Find $\dfrac{du}{dx}$ and write $dx$ in terms of $du$.
2. Change **everything** to $u$ (including $dx$ and the **limits**, if it is a definite integral).
3. Integrate with respect to $u$.

If you have changed the limits, you don't need to change back to $x$.`),
        EX(R`Defnyddiwch $u = 2x + 1$ i ddarganfod $\displaystyle\int_0^4 x\sqrt{2x + 1}\,dx$.`, R`Use $u = 2x + 1$ to find $\displaystyle\int_0^4 x\sqrt{2x + 1}\,dx$.`,
          [R`$du = 2\,dx$, $x = \dfrac{u - 1}{2}$; terfannau $x = 0 \to u = 1$, $x = 4 \to u = 9$`, R`$\displaystyle\int_1^9 \dfrac{u - 1}{2}\,u^{1/2}\,\dfrac{du}{2} = \tfrac{1}{4}\int_1^9 (u^{3/2} - u^{1/2})\,du$`, R`$= \tfrac{1}{4}\left[\tfrac{2}{5}u^{5/2} - \tfrac{2}{3}u^{3/2}\right]_1^9 = \tfrac{1}{4}\left[(97.2 - 18) - (0.4 - 0.\dot{6})\right]$`, R`$= \tfrac{1}{4}\left(79.2 + \tfrac{4}{15}\right) = \dfrac{298}{15} = 19.87$`],
          [R`$du = 2\,dx$, $x = \dfrac{u - 1}{2}$; limits $x = 0 \to u = 1$, $x = 4 \to u = 9$`, R`$\displaystyle\int_1^9 \dfrac{u - 1}{2}\,u^{1/2}\,\dfrac{du}{2} = \tfrac{1}{4}\int_1^9 (u^{3/2} - u^{1/2})\,du$`, R`$= \tfrac{1}{4}\left[\tfrac{2}{5}u^{5/2} - \tfrac{2}{3}u^{3/2}\right]_1^9 = \tfrac{1}{4}\left[(97.2 - 18) - (0.4 - 0.\dot{6})\right]$`, R`$= \tfrac{1}{4}\left(79.2 + \tfrac{4}{15}\right) = \dfrac{298}{15} = 19.87$`]),
        MC(R`Wrth amnewid mewn integryn pendant, beth sy'n rhaid ei newid hefyd?`, R`When substituting in a definite integral, what must also change?`,
          [["Y terfannau", "The limits"], ["Y cysonyn $c$", "The constant $c$"], ["Dim byd", "Nothing"]],
          [R`Mae'r terfannau'n werthoedd $x$; trowch nhw'n werthoedd $u$.`, R`The limits are $x$-values; turn them into $u$-values.`])),
      P("Integru fesul rhan ac arwynebeddau", "Integration by parts and areas",
        T(R`**Integru fesul rhan** yw'r **rheol lluoswm am yn ôl**, ar gyfer lluoswm dau fath gwahanol o ffwythiant:
$$\int u\dfrac{dv}{dx}\,dx = uv - \int v\dfrac{du}{dx}\,dx$$
Dewiswch $u$ i fod y rhan sy'n mynd yn **symlach** wrth ei differu (polynomial fel arfer). **Eithriad:** os oes $\ln x$, rhowch $u = \ln x$.

**Arwynebedd rhwng dwy gromlin:** $\displaystyle\int_a^b (\text{uchaf} - \text{isaf})\,dx$.

**Arwynebedd o dan gromlin barametrig:** $\displaystyle\int y\dfrac{dx}{dt}\,dt$ (gyda therfannau $t$).`, R`**Integration by parts** is the **product rule backwards**, for a product of two different kinds of function:
$$\int u\dfrac{dv}{dx}\,dx = uv - \int v\dfrac{du}{dx}\,dx$$
Choose $u$ to be the part that gets **simpler** when differentiated (usually a polynomial). **Exception:** if there is $\ln x$, let $u = \ln x$.

**Area between two curves:** $\displaystyle\int_a^b (\text{upper} - \text{lower})\,dx$.

**Area under a parametric curve:** $\displaystyle\int y\dfrac{dx}{dt}\,dt$ (with $t$ limits).`,
          { g: AX({ x: [-0.5, 3.5], y: [-0.5, 4.8], xt: 0.5, yt: 1, fns: [{ f: (x) => 2 * x, from: -0.3, to: 2.4, c: 0 }, { f: (x) => x * x, from: -0.3, to: 2.2, c: 1 }], shade: [{ f: (x) => 2 * x, g: (x) => x * x, from: 0, to: 2, c: 0 }], txt: [[2.4, 4.6, "y = 2x", 0, "end"], [2.25, 3.3, "y = x²", 1, "start"], [1.25, 1.95, "4/3", 9]], cap: [R`Arwynebedd rhwng $y = 2x$ ac $y = x^2$: $\int_0^2 (2x - x^2)\,dx = \tfrac{4}{3}$.`, R`Area between $y = 2x$ and $y = x^2$: $\int_0^2 (2x - x^2)\,dx = \tfrac{4}{3}$.`] }) }),
        EX(R`Darganfyddwch $\displaystyle\int x\cos x\,dx$ a $\displaystyle\int \ln x\,dx$.`, R`Find $\displaystyle\int x\cos x\,dx$ and $\displaystyle\int \ln x\,dx$.`,
          [R`$u = x$, $v' = \cos x$: $u' = 1$, $v = \sin x$`, R`$\int x\cos x\,dx = x\sin x - \int \sin x\,dx = x\sin x + \cos x + c$`, R`$\ln x = \ln x \times 1$: $u = \ln x$, $v' = 1$, felly $u' = \tfrac{1}{x}$, $v = x$`, R`$\int \ln x\,dx = x\ln x - \int 1\,dx = x\ln x - x + c$`],
          [R`$u = x$, $v' = \cos x$: $u' = 1$, $v = \sin x$`, R`$\int x\cos x\,dx = x\sin x - \int \sin x\,dx = x\sin x + \cos x + c$`, R`$\ln x = \ln x \times 1$: $u = \ln x$, $v' = 1$, so $u' = \tfrac{1}{x}$, $v = x$`, R`$\int \ln x\,dx = x\ln x - \int 1\,dx = x\ln x - x + c$`]),
        MC(R`Ar gyfer $\displaystyle\int x^2 e^x\,dx$, beth ddylai $u$ fod?`, R`For $\displaystyle\int x^2 e^x\,dx$, what should $u$ be?`,
          [[R`$x^2$`, R`$x^2$`], [R`$e^x$`, R`$e^x$`], [R`$x^2e^x$`, R`$x^2e^x$`]],
          [R`Mae $x^2$ yn mynd yn symlach wrth ei differu (bydd angen dwy waith).`, R`$x^2$ gets simpler when differentiated (you'll need to do it twice).`]))
    ] },

    // ======================= NUMERICAL METHODS =======================
    numerical: { parts: [
      P("Lleoli gwreiddiau", "Locating roots",
        T(R`Ni ellir datrys rhai hafaliadau'n union (e.e. $x^3 - x - 3 = 0$ neu $e^x = 3x$). Yn lle hynny, rydyn ni'n darganfod **brasamcanion**.

**Newid arwydd:** os yw $f(x)$ yn **ddi-dor** ar $[a, b]$ ac mae $f(a)$ a $f(b)$ o arwyddion **gwahanol**, mae gwreiddyn rhwng $a$ a $b$.

I **ddangos** bod gwreiddyn yn $1.67$ i 2 l.d., cyfrifwch $f(1.665)$ a $f(1.675)$ a dangoswch fod newid arwydd.

**Gofal:** gall newid arwydd ddigwydd heb wreiddyn os oes **asymptot** (e.e. $\dfrac{1}{x}$ ar $x = 0$), a gall fod dau wreiddyn agos heb newid arwydd.`, R`Some equations can't be solved exactly (e.g. $x^3 - x - 3 = 0$ or $e^x = 3x$). Instead, we find **approximations**.

**Change of sign:** if $f(x)$ is **continuous** on $[a, b]$ and $f(a)$ and $f(b)$ have **different** signs, there is a root between $a$ and $b$.

To **show** that a root is $1.67$ to 2 d.p., work out $f(1.665)$ and $f(1.675)$ and show there is a change of sign.

**Careful:** a sign change can happen without a root if there is an **asymptote** (e.g. $\dfrac{1}{x}$ at $x = 0$), and two close roots can give no sign change.`,
          { g: AX({ x: [0, 2.6], y: [-4.5, 4.5], xt: 0.5, yt: 1, fns: [{ f: (x) => x ** 3 - x - 3, from: 0, to: 2.25, c: 0 }], pts: [[1, -3, "f(1) = −3", 1], [2, 3, "f(2) = 3", 0], [1.672, 0, "α", 9]], cap: [R`$f(x) = x^3 - x - 3$: newid arwydd rhwng $1$ a $2$, felly mae gwreiddyn $\alpha$ yno.`, R`$f(x) = x^3 - x - 3$: a sign change between $1$ and $2$, so there is a root $\alpha$ there.`] }) }),
        MC(R`Mae $f(1.5) = -0.4$ a $f(1.6) = 0.3$, ac mae $f$ yn ddi-dor. Beth allwch chi ei ddweud?`, R`$f(1.5) = -0.4$ and $f(1.6) = 0.3$, and $f$ is continuous. What can you say?`,
          [["Mae gwreiddyn rhwng $1.5$ a $1.6$", "There is a root between $1.5$ and $1.6$"], ["Y gwreiddyn yw $1.55$", "The root is $1.55$"], ["Does dim gwreiddyn", "There is no root"]],
          [R`Newid arwydd + di-dor.`, R`Sign change + continuous.`])),
      P("Iteru", "Iteration",
        T(R`Aildrefnwch $f(x) = 0$ i'r ffurf $x = g(x)$, yna defnyddiwch y **fformiwla iteru**:
$$x_{n+1} = g(x_n)$$
Dechreuwch gydag $x_0$ ger y gwreiddyn a chyfrifwch dro ar ôl tro (ar y gyfrifiannell, pwyswch "=" dro ar ôl tro gydag "ANS").

- Os yw'r dilyniant yn **cydgyfeirio**, mae'n cyrraedd y gwreiddyn. Ar ddiagram, mae'n edrych fel **grisiau** neu **we pry cop**.
- Nid yw pob aildrefniad yn gweithio: os $|g'(x)| > 1$ ger y gwreiddyn, mae'n **dargyfeirio**.`, R`Rearrange $f(x) = 0$ into the form $x = g(x)$, then use the **iteration formula**:
$$x_{n+1} = g(x_n)$$
Start with $x_0$ near the root and calculate again and again (on a calculator, press "=" repeatedly with "ANS").

- If the sequence **converges**, it reaches the root. On a diagram it looks like a **staircase** or a **cobweb**.
- Not every rearrangement works: if $|g'(x)| > 1$ near the root, it **diverges**.`,
          { g: AX({ x: [1.1, 1.85], y: [1.1, 1.85], xt: 0.1, yt: 0.1, equal: 1, fns: [{ f: (x) => Math.cbrt(x + 3), from: 1.1, to: 1.85, c: 0 }, { f: (x) => x, from: 1.1, to: 1.85, c: 3, dash: 1 }], lines: (() => { const L = []; let x = 1.2; for (let i = 0; i < 4; i++) { const y = Math.cbrt(x + 3); L.push([x, i ? x : 1.1, x, y, 1], [x, y, y, y, 1]); x = y; } return L; })(), txt: [[1.83, 1.62, "y = ∛(x + 3)", 0, "end"], [1.83, 1.8, "y = x", 3, "end"]], cap: [R`Diagram grisiau ar gyfer $x_{n+1} = \sqrt[3]{x_n + 3}$, o $x_0 = 1.2$: mae'n cydgyfeirio at $1.672$.`, R`Staircase diagram for $x_{n+1} = \sqrt[3]{x_n + 3}$, from $x_0 = 1.2$: it converges to $1.672$.`] }) }),
        EX(R`Defnyddiwch $x_{n+1} = \sqrt[3]{x_n + 3}$ gydag $x_0 = 1.5$ i ddarganfod gwreiddyn $x^3 - x - 3 = 0$ i 3 l.d.`, R`Use $x_{n+1} = \sqrt[3]{x_n + 3}$ with $x_0 = 1.5$ to find a root of $x^3 - x - 3 = 0$ to 3 d.p.`,
          [R`$x_1 = 1.6510$, $x_2 = 1.6692$, $x_3 = 1.6714$, $x_4 = 1.6717$, $x_5 = 1.6717$`, R`Gwreiddyn $\approx 1.672$`, R`Gwirio: $f(1.6715) < 0$ a $f(1.6725) > 0$`],
          [R`$x_1 = 1.6510$, $x_2 = 1.6692$, $x_3 = 1.6714$, $x_4 = 1.6717$, $x_5 = 1.6717$`, R`Root $\approx 1.672$`, R`Check: $f(1.6715) < 0$ and $f(1.6725) > 0$`]),
        MC(R`Pa fath o ddiagram sy'n dangos dilyniant sy'n osgiliadu ac yn cydgyfeirio?`, R`Which type of diagram shows a sequence that oscillates and converges?`,
          [["Gwe pry cop", "Cobweb"], ["Grisiau", "Staircase"], ["Histogram", "Histogram"]],
          [R`Mae gwe pry cop yn mynd o gwmpas y gwreiddyn; mae grisiau'n mynd tuag ato o un ochr.`, R`A cobweb goes round the root; a staircase approaches it from one side.`])),
      P("Newton–Raphson a'r rheol trapesiwm", "Newton–Raphson and the trapezium rule",
        T(R`**Dull Newton–Raphson:** defnyddiwch y **tangiad** ar $x_n$ i ddarganfod yr amcangyfrif nesaf (lle mae'r tangiad yn croesi'r echelin $x$):
$$x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$$
Mae'n gyflym iawn fel arfer, ond mae'n **methu** os yw $f'(x_n) \approx 0$ (tangiad bron yn llorweddol).

**Rheol trapesiwm:** amcangyfrif $\displaystyle\int_a^b y\,dx$ gydag $n$ stribed o led $h = \dfrac{b - a}{n}$:
$$\int_a^b y\,dx \approx \dfrac{h}{2}\left[y_0 + 2(y_1 + y_2 + \ldots + y_{n-1}) + y_n\right]$$
- Cromlin **amgrwm** (yn plygu i fyny): **gor**amcangyfrif.
- Cromlin **geugrwm** (yn plygu i lawr): **tan**amcangyfrif.
- Mwy o stribedi: amcangyfrif gwell.`, R`**Newton–Raphson method:** use the **tangent** at $x_n$ to find the next estimate (where the tangent crosses the $x$-axis):
$$x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$$
It is usually very fast, but it **fails** if $f'(x_n) \approx 0$ (a nearly horizontal tangent).

**Trapezium rule:** estimate $\displaystyle\int_a^b y\,dx$ with $n$ strips of width $h = \dfrac{b - a}{n}$:
$$\int_a^b y\,dx \approx \dfrac{h}{2}\left[y_0 + 2(y_1 + y_2 + \ldots + y_{n-1}) + y_n\right]$$
- **Convex** curve (bending up): an **over**estimate.
- **Concave** curve (bending down): an **under**estimate.
- More strips: a better estimate.`,
          { g: AX({ x: [-0.2, 2.3], y: [-0.4, 5.2], xt: 0.5, yt: 1, fns: [{ f: (x) => x * x + 1, from: -0.1, to: 2.15, c: 0 }], polys: [0, 0.5, 1, 1.5].map((a) => [[[a, 0], [a, a * a + 1], [a + 0.5, (a + 0.5) ** 2 + 1], [a + 0.5, 0]], 1, 0.15]), lines: [0.5, 1, 1.5].map((a) => [a, 0, a, a * a + 1, 1]), txt: [[2.15, 4.95, "y = x² + 1", 0, "end"]], cap: [R`Rheol trapesiwm ar $y = x^2 + 1$ o $0$ i $2$ gyda $4$ stribed: $4.75$ (gwir: $4.67$). Amgrwm, felly gor-amcangyfrif.`, R`Trapezium rule on $y = x^2 + 1$ from $0$ to $2$ with $4$ strips: $4.75$ (true: $4.67$). Convex, so an overestimate.`] }) }),
        EX(R`Defnyddiwch Newton–Raphson gydag $x_0 = 2$ ar $f(x) = x^3 - x - 3$.`, R`Use Newton–Raphson with $x_0 = 2$ on $f(x) = x^3 - x - 3$.`,
          [R`$f'(x) = 3x^2 - 1$`, R`$x_1 = 2 - \dfrac{3}{11} = 1.7273$`, R`$x_2 = 1.7273 - \dfrac{0.4260}{7.9508} = 1.6737$`, R`$x_3 = 1.6717$: tri cham yn unig`],
          [R`$f'(x) = 3x^2 - 1$`, R`$x_1 = 2 - \dfrac{3}{11} = 1.7273$`, R`$x_2 = 1.7273 - \dfrac{0.4260}{7.9508} = 1.6737$`, R`$x_3 = 1.6717$: only three steps`]),
        EX(R`Defnyddiwch y rheol trapesiwm gyda $4$ stribed i amcangyfrif $\displaystyle\int_0^2 (x^2 + 1)\,dx$.`, R`Use the trapezium rule with $4$ strips to estimate $\displaystyle\int_0^2 (x^2 + 1)\,dx$.`,
          [R`$h = 0.5$; $y$: $1, 1.25, 2, 3.25, 5$`, R`$\dfrac{0.5}{2}\left[1 + 2(1.25 + 2 + 3.25) + 5\right] = 0.25 \times 19 = 4.75$`, R`Mae'r gromlin yn amgrwm, felly gor-amcangyfrif yw hwn (gwir werth $\tfrac{14}{3} = 4.67$)`],
          [R`$h = 0.5$; $y$: $1, 1.25, 2, 3.25, 5$`, R`$\dfrac{0.5}{2}\left[1 + 2(1.25 + 2 + 3.25) + 5\right] = 0.25 \times 19 = 4.75$`, R`The curve is convex, so this is an overestimate (true value $\tfrac{14}{3} = 4.67$)`]),
        MC(R`Pryd mae dull Newton–Raphson yn methu?`, R`When does the Newton–Raphson method fail?`,
          [["Pan mae $f'(x_n)$ yn agos at sero", "When $f'(x_n)$ is close to zero"], ["Pan mae $f(x_n)$ yn negatif", "When $f(x_n)$ is negative"], ["Pan mae $x_0$ yn bositif", "When $x_0$ is positive"]],
          [R`Mae rhannu â rhif bach iawn yn rhoi naid fawr.`, R`Dividing by a very small number gives a big jump.`]))
    ] }
  });
})();
