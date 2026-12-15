// Spec check (December 2026): fills the gaps found when the maths lessons were mapped against the
// WJEC GCE AS/A Level Mathematics specification (teaching from 2017), and trims content that the spec leaves out.
// Loaded after the lesson files; it edits window.LESSONS in place. Welsh is a first draft.
(() => {
  const L = window.LESSONS || {};
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w) => ({ mc: [cy, en], o, k: 0, w });
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const part = (id, i) => L[id] && L[id].parts && L[id].parts[i];
  const addSteps = (id, i, at, ...steps) => { const p = part(id, i); if (p) p.steps.splice(at < 0 ? p.steps.length + at + 1 : at, 0, ...steps); };
  const addPart = (id, at, p) => { if (L[id] && L[id].parts) L[id].parts.splice(at < 0 ? L[id].parts.length + at + 1 : at, 0, p); };

  // ---- Unit 1: proof by contradiction is examined in Unit 3 (A2) ----
  addSteps("proof", 4, 0, T(R`**Nodyn:** mae prawf drwy wrthddywediad yn cael ei asesu yn **Uned 3** (U2), nid yn Uned 1. Mae prawf uniongyrchol, dihysbyddu a gwrthenghreifftiau yn Uned 1.`, R`**Note:** proof by contradiction is assessed in **Unit 3** (A2), not Unit 1. Direct proof, exhaustion and counter-examples are Unit 1.`));

  // ---- Unit 1: set notation for inequalities ----
  addSteps("simultaneous", 2, -2, T(R`**Nodiant set:** mae'r fanyleb yn disgwyl i chi ysgrifennu datrysiadau fel hyn hefyd:
- $\{x : x < 2\} \cup \{x : x > 5\}$ yw "$x < 2$ **neu** $x > 5$" ($\cup$ = uniad, "neu");
- $\{x : 2 < x < 5\}$, neu $\{x : x > 2\} \cap \{x : x < 5\}$ ($\cap$ = croestoriad, "a").

Mae **dau ranbarth ar wahân** bob amser yn defnyddio $\cup$; mae **un rhanbarth rhwng dau werth** yn un anhafaledd dwbl.`, R`**Set notation:** the spec expects you to write solutions like this too:
- $\{x : x < 2\} \cup \{x : x > 5\}$ means "$x < 2$ **or** $x > 5$" ($\cup$ = union, "or");
- $\{x : 2 < x < 5\}$, or $\{x : x > 2\} \cap \{x : x < 5\}$ ($\cap$ = intersection, "and").

**Two separate regions** always use $\cup$; **one region between two values** is a single double inequality.`));

  // ---- Unit 2: sampling methods the spec names ----
  addSteps("sampling", 2, -1, T(R`**Beth mae CBAC yn ei ofyn:** mae'r fanyleb yn enwi samplu **hap syml**, **systematig** a **chyfle**, a beirniadu dulliau samplu. Mae samplu haenedig a chwota yn ddefnyddiol ar gyfer beirniadu (e.e. "byddai sampl haenedig yn fwy cynrychioliadol"), ond does dim angen eu cofio'n fanwl.`, R`**What WJEC asks for:** the spec names **simple random**, **systematic** and **opportunity** sampling, and critiquing sampling methods. Stratified and quota sampling are useful for critiquing (e.g. "a stratified sample would be more representative"), but you don't need to learn them in detail.`));

  // ---- Unit 2: Type I and Type II errors ----
  addPart("hyptest", -1, P("Gwallau Math I a Math II", "Type I and Type II errors",
    T(R`Mae prawf rhagdybiaeth yn gwneud penderfyniad ar sail sampl, felly gall fod yn **anghywir**. Mae dau fath o gamgymeriad:

| | $H_0$ yn wir | $H_0$ yn anghywir |
|---|---|---|
| Gwrthod $H_0$ | **Gwall Math I** | Cywir |
| Peidio â gwrthod $H_0$ | Cywir | **Gwall Math II** |

- **Gwall Math I:** gwrthod $H_0$ pan mae'n **wir** (galwad ffug). Ei debygolrwydd yw'r tebygolrwydd o fod yn y rhanbarth critigol pan mae $H_0$ yn wir, h.y. y **lefel arwyddocâd wirioneddol**.
- **Gwall Math II:** peidio â gwrthod $H_0$ pan mae'n **anghywir** (methu newid go iawn). I'w gyfrifo, mae angen gwerth newydd $p$.

Mae lleihau'r lefel arwyddocâd yn lleihau'r siawns o wall Math I ond yn **cynyddu**'r siawns o wall Math II.`, R`A hypothesis test makes a decision from a sample, so it can be **wrong**. There are two kinds of mistake:

| | $H_0$ true | $H_0$ false |
|---|---|---|
| Reject $H_0$ | **Type I error** | Correct |
| Do not reject $H_0$ | Correct | **Type II error** |

- **Type I error:** rejecting $H_0$ when it is **true** (a false alarm). Its probability is the probability of landing in the critical region when $H_0$ is true, i.e. the **actual significance level**.
- **Type II error:** not rejecting $H_0$ when it is **false** (missing a real change). To work it out, you need a new value of $p$.

Lowering the significance level makes a Type I error less likely but a Type II error **more** likely.`,
      { key: [["Gwall Math I", "Type I error", "Gwrthod $H_0$ pan mae'n wir", "Rejecting $H_0$ when it is true"], ["Gwall Math II", "Type II error", "Peidio â gwrthod $H_0$ pan mae'n anghywir", "Not rejecting $H_0$ when it is false"]] }),
    EX(R`Mae'r rhanbarth critigol ar gyfer $H_0: p = 0.4$, $H_1: p < 0.4$ gyda $n = 20$ yn $X \le 3$. (a) Beth yw'r tebygolrwydd o wall Math I? (b) Os mai $p = 0.2$ mewn gwirionedd, beth yw'r tebygolrwydd o wall Math II?`, R`The critical region for $H_0: p = 0.4$, $H_1: p < 0.4$ with $n = 20$ is $X \le 3$. (a) What is the probability of a Type I error? (b) If in fact $p = 0.2$, what is the probability of a Type II error?`,
      [R`(a) $P(X \le 3 \mid p = 0.4) = 0.0160$`, R`(b) Gwall Math II: **nid** yw $X$ yn y rhanbarth critigol, er mai $p = 0.2$`, R`$X \sim B(20, 0.2)$: $P(X \ge 4) = 1 - P(X \le 3) = 1 - 0.4114 = 0.5886$`],
      [R`(a) $P(X \le 3 \mid p = 0.4) = 0.0160$`, R`(b) Type II error: $X$ is **not** in the critical region, even though $p = 0.2$`, R`$X \sim B(20, 0.2)$: $P(X \ge 4) = 1 - P(X \le 3) = 1 - 0.4114 = 0.5886$`]),
    MC(R`Mae prawf yn dod i'r casgliad bod darn arian yn duedd, ond mae'n deg mewn gwirionedd. Pa wall yw hwn?`, R`A test concludes that a coin is biased, but it is actually fair. Which error is this?`,
      [["Gwall Math I", "Type I error"], ["Gwall Math II", "Type II error"], ["Dim gwall", "No error"]],
      [R`Gwrthodwyd $H_0$ ($p = 0.5$) er ei bod yn wir.`, R`$H_0$ ($p = 0.5$) was rejected even though it was true.`])));

  // ---- Unit 3: simplifying rational expressions ----
  addSteps("functions", 0, -2, T(R`**Symleiddio mynegiadau cymarebol:** ffactoriwch y rhifiadur a'r enwadur yn llawn, yna canslwch **ffactorau** cyffredin (byth dermau unigol):
$$\dfrac{x^2 - 9}{x^2 + x - 6} = \dfrac{(x - 3)(x + 3)}{(x + 3)(x - 2)} = \dfrac{x - 3}{x - 2}$$
I adio neu dynnu ffracsiynau algebraidd, defnyddiwch **enwadur cyffredin**, yn union fel gyda rhifau.`, R`**Simplifying rational expressions:** factorise the numerator and denominator fully, then cancel common **factors** (never single terms):
$$\dfrac{x^2 - 9}{x^2 + x - 6} = \dfrac{(x - 3)(x + 3)}{(x + 3)(x - 2)} = \dfrac{x - 3}{x - 2}$$
To add or subtract algebraic fractions, use a **common denominator**, just as with numbers.`));

  // ---- Unit 3: area of a segment ----
  addSteps("trig2", 0, 2, T(R`**Arwynebedd segment** (y rhan rhwng cord ac arc): arwynebedd y sector **llai** arwynebedd y triongl:
$$A = \tfrac{1}{2}r^2\theta - \tfrac{1}{2}r^2\sin\theta = \tfrac{1}{2}r^2(\theta - \sin\theta)$$
(gyda $\theta$ mewn radianau).`, R`**Area of a segment** (the part between a chord and an arc): the area of the sector **minus** the area of the triangle:
$$A = \tfrac{1}{2}r^2\theta - \tfrac{1}{2}r^2\sin\theta = \tfrac{1}{2}r^2(\theta - \sin\theta)$$
(with $\theta$ in radians).`,
    { g: { x: [-0.6, 3.6], y: [-0.5, 3.2], equal: 1, axes: 0, fixed: 1, polys: [[[...Array(21)].map((_, i) => [3 * Math.cos(i * 1.2 / 20), 3 * Math.sin(i * 1.2 / 20)]), 1, 0.3], [[[0, 0], [3, 0], [3 * Math.cos(1.2), 3 * Math.sin(1.2)]], 3, 0.12]], par: [{ p: (t) => [3 * Math.cos(t), 3 * Math.sin(t)], t: [0, 1.2], c: 9 }], lines: [[0, 0, 3, 0, 9], [0, 0, 3 * Math.cos(1.2), 3 * Math.sin(1.2), 9], [3, 0, 3 * Math.cos(1.2), 3 * Math.sin(1.2), 1]], txt: [[0.5, 0.25, "θ", 9, "start"], [2.35, 1.6, ["segment", "segment"], 1, "start"]], cap: [R`Segment (coch) = sector $-$ triongl.`, R`Segment (red) = sector $-$ triangle.`] } }));

  // ---- Unit 3: differentiating inverse functions, and first principles for sin x ----
  addSteps("diff2", 0, 1, T(R`**O egwyddorion cyntaf:** mae angen dangos bod $\dfrac{d}{dx}\sin x = \cos x$. Gan ddefnyddio'r fformiwla adio a'r brasamcanion onglau bach ($\sin h \approx h$, $\cos h \approx 1 - \tfrac{h^2}{2}$):
$$\dfrac{\sin(x + h) - \sin x}{h} = \dfrac{\sin x\cos h + \cos x\sin h - \sin x}{h} \approx \dfrac{-\tfrac{h^2}{2}\sin x + h\cos x}{h} \to \cos x$$
wrth i $h \to 0$. Mae'r un dull yn dangos bod $\dfrac{d}{dx}\cos x = -\sin x$.`, R`**From first principles:** you need to show that $\dfrac{d}{dx}\sin x = \cos x$. Using the addition formula and the small angle approximations ($\sin h \approx h$, $\cos h \approx 1 - \tfrac{h^2}{2}$):
$$\dfrac{\sin(x + h) - \sin x}{h} = \dfrac{\sin x\cos h + \cos x\sin h - \sin x}{h} \approx \dfrac{-\tfrac{h^2}{2}\sin x + h\cos x}{h} \to \cos x$$
as $h \to 0$. The same method shows that $\dfrac{d}{dx}\cos x = -\sin x$.`));
  addSteps("diff2", 2, -2, T(R`**Ffwythiannau gwrthdro:** os yw'n haws differu $x$ mewn perthynas ag $y$, defnyddiwch:
$$\dfrac{dy}{dx} = \dfrac{1}{dx/dy}$$
Er enghraifft, $y = \arcsin x$: $x = \sin y$, felly $\dfrac{dx}{dy} = \cos y$ ac $\dfrac{dy}{dx} = \dfrac{1}{\cos y} = \dfrac{1}{\sqrt{1 - x^2}}$.`, R`**Inverse functions:** if it is easier to differentiate $x$ with respect to $y$, use:
$$\dfrac{dy}{dx} = \dfrac{1}{dx/dy}$$
For example, $y = \arcsin x$: $x = \sin y$, so $\dfrac{dx}{dy} = \cos y$ and $\dfrac{dy}{dx} = \dfrac{1}{\cos y} = \dfrac{1}{\sqrt{1 - x^2}}$.`));

  // ---- Unit 3: integration as the limit of a sum ----
  addSteps("int2", 3, -2, T(R`**Integru fel terfan swm:** rhannwch yr arwynebedd yn stribedi tenau o led $\delta x$. Mae pob stribed tua $y\,\delta x$, felly:
$$\int_a^b y\,dx = \lim_{\delta x \to 0}\sum_{x = a}^{b} y\,\delta x$$
Dyma pam mae integryn pendant yn rhoi arwynebedd, a pham mae'r rheol trapesiwm yn gwella gyda mwy o stribedi.`, R`**Integration as the limit of a sum:** split the area into thin strips of width $\delta x$. Each strip is about $y\,\delta x$, so:
$$\int_a^b y\,dx = \lim_{\delta x \to 0}\sum_{x = a}^{b} y\,\delta x$$
This is why a definite integral gives an area, and why the trapezium rule improves with more strips.`));

  // ---- Unit 4: the continuous uniform distribution ----
  addPart("models", 1, P("Y dosraniad unffurf di-dor", "The continuous uniform distribution",
    T(R`Os yw newidyn **di-dor** yr un mor debygol o fod yn **unrhyw le** rhwng $a$ a $b$ (e.e. yr amser aros am fws sy'n dod bob $10$ munud, os ydych chi'n cyrraedd ar hap), mae'n dilyn y **dosraniad unffurf di-dor** (neu **petryal**), $X \sim U(a, b)$.

Mae'r graff dwysedd yn **betryal** o led $b - a$ ac uchder $\dfrac{1}{b - a}$ (felly arwynebedd $1$). Mae tebygolrwyddau'n **arwynebeddau petryal**:
$$P(c < X < d) = \dfrac{d - c}{b - a} \qquad E(X) = \dfrac{a + b}{2} \qquad \text{Var}(X) = \dfrac{(b - a)^2}{12}$$`, R`If a **continuous** variable is equally likely to be **anywhere** between $a$ and $b$ (e.g. the waiting time for a bus that comes every $10$ minutes, if you arrive at random), it follows the **continuous uniform** (or **rectangular**) **distribution**, $X \sim U(a, b)$.

The density graph is a **rectangle** of width $b - a$ and height $\dfrac{1}{b - a}$ (so area $1$). Probabilities are **rectangle areas**:
$$P(c < X < d) = \dfrac{d - c}{b - a} \qquad E(X) = \dfrac{a + b}{2} \qquad \text{Var}(X) = \dfrac{(b - a)^2}{12}$$`,
      { g: AX({ x: [-1, 12], y: [0, 0.16], xt: 2, yt: 0.05, xl: ["t / munud", "t / min"], yl: "f(t)", yleft: 1, polys: [[[[0, 0], [10, 0], [10, 0.1], [0, 0.1]], 0, 0.15], [[[3, 0], [7, 0], [7, 0.1], [3, 0.1]], 1, 0.35]], lines: [[0, 0.1, 10, 0.1, 0], [0, 0, 0, 0.1, 0, "dash"], [10, 0, 10, 0.1, 0, "dash"]], txt: [[5, 0.05, "0.4", 9], [10.3, 0.11, "1/10", 0, "start"]], cap: [R`$U(0, 10)$: $P(3 < T < 7) = \dfrac{4}{10} = 0.4$.`, R`$U(0, 10)$: $P(3 < T < 7) = \dfrac{4}{10} = 0.4$.`] }) }),
    EX(R`Mae bws yn dod bob $10$ munud, ac rydych chi'n cyrraedd ar hap. Darganfyddwch y tebygolrwydd o aros rhwng $3$ a $7$ munud, a'r amser aros cymedrig.`, R`A bus comes every $10$ minutes, and you arrive at random. Find the probability of waiting between $3$ and $7$ minutes, and the mean waiting time.`,
      [R`$T \sim U(0, 10)$`, R`$P(3 < T < 7) = \dfrac{7 - 3}{10} = 0.4$`, R`$E(T) = \dfrac{0 + 10}{2} = 5$ munud`],
      [R`$T \sim U(0, 10)$`, R`$P(3 < T < 7) = \dfrac{7 - 3}{10} = 0.4$`, R`$E(T) = \dfrac{0 + 10}{2} = 5$ minutes`]),
    MC(R`Mae $X \sim U(2, 8)$. Beth yw $P(X > 6.5)$?`, R`$X \sim U(2, 8)$. What is $P(X > 6.5)$?`,
      [[R`$0.25$`, R`$0.25$`], [R`$0.65$`, R`$0.65$`], [R`$0.5$`, R`$0.5$`]],
      [R`$\dfrac{8 - 6.5}{8 - 2} = \dfrac{1.5}{6} = 0.25$.`, R`$\dfrac{8 - 6.5}{8 - 2} = \dfrac{1.5}{6} = 0.25$.`])));

  // ---- Unit 4: interpreting and criticising differential equation models ----
  addSteps("diffeq", 1, -2, T(R`**Beirniadu'r model:** gofynnir yn aml am **gyfyngiadau**. Er enghraifft, mae twf esbonyddol $P = P_0e^{kt}$ yn tyfu am byth, ond mae poblogaethau go iawn yn cael eu cyfyngu gan fwyd a lle. Gwiriwch beth mae'r model yn ei ragfynegi ar gyfer $t$ mawr, a gofynnwch a yw hynny'n realistig.`, R`**Criticising the model:** you are often asked for **limitations**. For example, exponential growth $P = P_0e^{kt}$ grows for ever, but real populations are limited by food and space. Check what the model predicts for large $t$, and ask whether that is realistic.`));

  // ---- Unit 4: moments are for parallel forces only in A level Maths ----
  if (L.moments && L.moments.parts && L.moments.parts.length > 2) L.moments.parts.splice(2, 1);
  addSteps("moments", 1, -1, T(R`**Nodyn:** yn Safon Uwch Mathemateg CBAC, mae cwestiynau momentau'n defnyddio **grymoedd paralel** yn unig (fel arfer i gyd yn fertigol). Mae grymoedd ar ongl ac ysgolion yn perthyn i Fathemateg Bellach.`, R`**Note:** in WJEC A level Maths, moments questions use **parallel forces** only (usually all vertical). Forces at an angle and ladders belong to Further Maths.`));
})();
