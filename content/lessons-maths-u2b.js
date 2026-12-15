// Maths AS Unit 2 lessons (mechanics). Lesson format v2: parts → steps. g = 9.8 m s^-2. Written to start from GCSE.
// Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const ARROW = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
  const box = (x, y, w, h, c = 3) => [[[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, 0.35];
  const pw = (pts) => (x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0] + 1e-9) { const [a, b] = pts[i - 1], [c, d] = pts[i]; return b + (d - b) * (x - a) / (c - a); } return NaN; };

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= QUANTITIES, UNITS AND MODELLING =======================
    units: { parts: [
      P("Unedau SI", "SI units",
        T(R`Mae mecaneg yn defnyddio tair **uned sylfaenol SI**: **cilogram** (kg) ar gyfer màs, **metr** (m) ar gyfer hyd, ac **eiliad** (s) ar gyfer amser. Mae pob uned arall wedi'i hadeiladu ohonynt:

| Maint | Uned | Mewn unedau sylfaenol |
|---|---|---|
| Buanedd / cyflymder | m s$^{-1}$ | m s$^{-1}$ |
| Cyflymiad | m s$^{-2}$ | m s$^{-2}$ |
| Grym | newton (N) | kg m s$^{-2}$ |

Mae "s$^{-1}$" yn golygu "yr eiliad". **Trosi:** $1$ km h$^{-1}$ $= \dfrac{1000}{3600}$ m s$^{-1}$, felly **rhannwch â $3.6$** i fynd o km h$^{-1}$ i m s$^{-1}$.`, R`Mechanics uses three **SI base units**: the **kilogram** (kg) for mass, the **metre** (m) for length, and the **second** (s) for time. Every other unit is built from them:

| Quantity | Unit | In base units |
|---|---|---|
| Speed / velocity | m s$^{-1}$ | m s$^{-1}$ |
| Acceleration | m s$^{-2}$ | m s$^{-2}$ |
| Force | newton (N) | kg m s$^{-2}$ |

"s$^{-1}$" means "per second". **Converting:** $1$ km h$^{-1}$ $= \dfrac{1000}{3600}$ m s$^{-1}$, so **divide by $3.6$** to go from km h$^{-1}$ to m s$^{-1}$.`),
        T(R`**Màs a phwysau:** **màs** (kg) yw faint o fater sydd mewn gwrthrych; nid yw'n newid. **Pwysau** (N) yw'r **grym** disgyrchiant arno:
$$W = mg, \qquad g = 9.8 \text{ m s}^{-2}$$
Ar y Lleuad, mae eich màs yr un fath ond mae eich pwysau'n llai.`, R`**Mass and weight:** **mass** (kg) is how much matter is in an object; it doesn't change. **Weight** (N) is the gravitational **force** on it:
$$W = mg, \qquad g = 9.8 \text{ m s}^{-2}$$
On the Moon, your mass is the same but your weight is smaller.`,
          { key: [["Màs", "Mass", "Faint o fater (kg)", "Amount of matter (kg)"], ["Pwysau", "Weight", "Grym disgyrchiant, $W = mg$ (N)", "Gravitational force, $W = mg$ (N)"], ["Newton", "Newton", "$1$ N $= 1$ kg m s$^{-2}$", "$1$ N $= 1$ kg m s$^{-2}$"]] }),
        MC(R`Beth yw pwysau màs $5$ kg?`, R`What is the weight of a $5$ kg mass?`,
          [[R`$49$ N`, R`$49$ N`], [R`$5$ N`, R`$5$ N`], [R`$5$ kg`, R`$5$ kg`]],
          [R`$5 \times 9.8 = 49$ N. Grym yw pwysau, felly mae ei uned yn N.`, R`$5 \times 9.8 = 49$ N. Weight is a force, so its unit is N.`])),
      P("Modelu", "Modelling",
        T(R`Mae'r byd go iawn yn gymhleth. I wneud mathemateg, rydyn ni'n **symleiddio** drwy wneud **tybiaethau**. Dyma'r geiriau allweddol:

- **Gronyn:** mae maint y gwrthrych yn cael ei anwybyddu (mae'r holl fàs mewn un pwynt): dim cylchdroi, dim gwrthiant aer.
- **Llyfn:** dim ffrithiant.
- **Garw:** mae ffrithiant.
- **Llinyn ysgafn:** màs dibwys, felly mae'r **tyniant** yr un fath ar hyd y llinyn.
- **Anestynadwy:** nid yw'n ymestyn, felly mae gwrthrychau sydd wedi'u cysylltu'n symud gyda'r **un cyflymiad**.
- **Gwialen anhyblyg:** nid yw'n plygu.
- **Unffurf:** mae'r màs wedi'i wasgaru'n wastad, felly mae'r pwysau'n gweithredu yn y canol.`, R`The real world is complicated. To do maths, we **simplify** by making **assumptions**. Here are the key words:

- **Particle:** the object's size is ignored (all the mass is at one point): no rotation, no air resistance.
- **Smooth:** no friction.
- **Rough:** there is friction.
- **Light string:** negligible mass, so the **tension** is the same all along the string.
- **Inextensible:** it doesn't stretch, so connected objects move with the **same acceleration**.
- **Rigid rod:** it doesn't bend.
- **Uniform:** the mass is spread evenly, so the weight acts at the middle.`),
        T(R`Wrth ateb cwestiwn "beth yw effaith y dybiaeth hon?", meddyliwch beth fyddai'n wahanol yn y byd go iawn. Er enghraifft, mae modelu pêl fel gronyn yn anwybyddu gwrthiant aer, felly bydd y bêl go iawn yn teithio ychydig yn llai pell nag y mae'r model yn ei ragfynegi.`, R`When answering "what is the effect of this assumption?", think about what would be different in the real world. For example, modelling a ball as a particle ignores air resistance, so the real ball will travel slightly less far than the model predicts.`),
        MC(R`Mae dau focs wedi'u cysylltu gan linyn **anestynadwy**. Beth mae hyn yn ei olygu?`, R`Two boxes are joined by an **inextensible** string. What does this mean?`,
          [["Mae ganddynt yr un maint cyflymiad", "They have the same size of acceleration"], ["Mae'r tyniant yn sero", "The tension is zero"], ["Does dim ffrithiant", "There is no friction"]],
          [R`Nid yw'r llinyn yn ymestyn, felly maent yn symud gyda'i gilydd.`, R`The string doesn't stretch, so they move together.`]))
    ] },

    // ======================= MOTION GRAPHS =======================
    motiongraphs: { parts: [
      P("Dadleoliad, cyflymder a chyflymiad", "Displacement, velocity and acceleration",
        T(R`Mae mecaneg yn gwahaniaethu rhwng meintiau **sgalar** (maint yn unig) a **fector** (maint a chyfeiriad):

| Sgalar | Fector |
|---|---|
| **pellter**: faint rydych chi wedi'i deithio | **dadleoliad**: pa mor bell o'r dechrau, ac i ba gyfeiriad |
| **buanedd** | **cyflymder**: buanedd i gyfeiriad penodol |

**Cyflymiad** yw cyfradd newid cyflymder: faint mae'r cyflymder yn newid bob eiliad (m s$^{-2}$). Mae **arafiad** yn gyflymiad negatif.

Mewn un dimensiwn, rydyn ni'n dewis un cyfeiriad yn **bositif**. Mae cyflymder negatif yn golygu symud y ffordd arall.`, R`Mechanics distinguishes between **scalar** quantities (size only) and **vector** quantities (size and direction):

| Scalar | Vector |
|---|---|
| **distance**: how far you have travelled | **displacement**: how far from the start, and in which direction |
| **speed** | **velocity**: speed in a particular direction |

**Acceleration** is the rate of change of velocity: how much the velocity changes each second (m s$^{-2}$). A **deceleration** is a negative acceleration.

In one dimension, we choose one direction as **positive**. A negative velocity means moving the other way.`),
        MC(R`Mae person yn cerdded $3$ m ymlaen ac yna $5$ m yn ôl. Beth yw ei ddadleoliad?`, R`A person walks $3$ m forwards and then $5$ m back. What is their displacement?`,
          [[R`$-2$ m`, R`$-2$ m`], [R`$8$ m`, R`$8$ m`], [R`$2$ m`, R`$2$ m`]],
          [R`$3 - 5 = -2$: $2$ m y tu ôl i'r dechrau. (Y pellter yw $8$ m.)`, R`$3 - 5 = -2$: $2$ m behind the start. (The distance is $8$ m.)`])),
      P("Graffiau dadleoliad–amser", "Displacement–time graphs",
        T(R`Ar graff **dadleoliad–amser** ($s$–$t$):
- **graddiant = cyflymder**;
- llinell **lorweddol** = disymud;
- llinell syth ar oleddf = cyflymder cyson;
- cromlin = cyflymder yn newid.

Graddiant negatif: symud yn ôl tuag at y dechrau.`, R`On a **displacement–time** graph ($s$–$t$):
- **gradient = velocity**;
- a **horizontal** line = at rest;
- a sloping straight line = constant velocity;
- a curve = changing velocity.

Negative gradient: moving back towards the start.`,
          { g: AX({ x: [0, 13], y: [-1, 45], xt: 1, yt: 5, xl: "t / s", yl: "s / m", fns: [{ f: pw([[0, 0], [4, 20], [7, 20], [12, 0]]), to: 12 }], txt: [[1.6, 14, "5 m s⁻¹", 1], [5.5, 23, ["disymud", "at rest"], 3], [10.2, 14, "−4 m s⁻¹", 2]], cap: [R`Ymlaen ar $5$ m s$^{-1}$, aros am $3$ s, yna'n ôl ar $4$ m s$^{-1}$.`, R`Forwards at $5$ m s$^{-1}$, rest for $3$ s, then back at $4$ m s$^{-1}$.`] }) }),
        MC(R`Ar graff $s$–$t$, mae rhan o $(2, 10)$ i $(6, 30)$. Beth yw'r cyflymder?`, R`On an $s$–$t$ graph, a section goes from $(2, 10)$ to $(6, 30)$. What is the velocity?`,
          [[R`$5$ m s$^{-1}$`, R`$5$ m s$^{-1}$`], [R`$20$ m s$^{-1}$`, R`$20$ m s$^{-1}$`], [R`$4$ m s$^{-1}$`, R`$4$ m s$^{-1}$`]],
          [R`$\dfrac{30 - 10}{6 - 2} = 5$.`, R`$\dfrac{30 - 10}{6 - 2} = 5$.`])),
      P("Graffiau cyflymder–amser", "Velocity–time graphs",
        T(R`Ar graff **cyflymder–amser** ($v$–$t$):
- **graddiant = cyflymiad**;
- **arwynebedd o dan y graff = dadleoliad**;
- llinell lorweddol = cyflymder cyson (cyflymiad sero).

Mae arwynebedd **o dan** yr echelin $t$ yn ddadleoliad **negatif** (symud yn ôl). I gael y **pellter** cyfan, adiwch bob arwynebedd fel rhif positif. Ar gyfer y **dadleoliad**, tynnwch yr arwynebedd o dan yr echelin.

**Buanedd cyfartalog** $= \dfrac{\text{cyfanswm pellter}}{\text{cyfanswm amser}}$.`, R`On a **velocity–time** graph ($v$–$t$):
- **gradient = acceleration**;
- **area under the graph = displacement**;
- a horizontal line = constant velocity (zero acceleration).

Area **below** the $t$-axis is **negative** displacement (moving backwards). For the total **distance**, add every area as a positive number. For the **displacement**, subtract the area below the axis.

**Average speed** $= \dfrac{\text{total distance}}{\text{total time}}$.`,
          { g: AX({ x: [0, 22], y: [0, 15], xt: 2, yt: 2, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: pw([[0, 0], [4, 12], [14, 12], [20, 0]]), to: 20 }], polys: [[[[0, 0], [4, 12], [14, 12], [20, 0]], 0, 0.15]], txt: [[10, 6, "180 m", 9], [1.2, 7.5, "a = 3", 1], [18.2, 7.5, "a = −2", 1]], cap: [R`Cyflymu am $4$ s, cyson am $10$ s, arafu am $6$ s. Arwynebedd $= \tfrac{1}{2}(10 + 20) \times 12 = 180$ m.`, R`Accelerate for $4$ s, constant for $10$ s, decelerate for $6$ s. Area $= \tfrac{1}{2}(10 + 20) \times 12 = 180$ m.`] }) }),
        EX(R`Mae car yn cyflymu o ddisymudedd i $12$ m s$^{-1}$ mewn $4$ s, yn teithio ar y buanedd hwnnw am $10$ s, ac yna'n arafu i ddisymudedd mewn $6$ s. Darganfyddwch y cyflymiad, yr arafiad, a'r pellter cyfan.`, R`A car accelerates from rest to $12$ m s$^{-1}$ in $4$ s, travels at that speed for $10$ s, then slows to rest in $6$ s. Find the acceleration, the deceleration, and the total distance.`,
          [R`Cyflymiad: $\dfrac{12}{4} = 3$ m s$^{-2}$`, R`Arafiad: $\dfrac{12}{6} = 2$ m s$^{-2}$`, R`Pellter $=$ arwynebedd trapesiwm $= \tfrac{1}{2}(10 + 20) \times 12 = 180$ m`],
          [R`Acceleration: $\dfrac{12}{4} = 3$ m s$^{-2}$`, R`Deceleration: $\dfrac{12}{6} = 2$ m s$^{-2}$`, R`Distance $=$ trapezium area $= \tfrac{1}{2}(10 + 20) \times 12 = 180$ m`]),
        MC(R`Beth mae arwynebedd o dan graff $v$–$t$ yn ei roi?`, R`What does the area under a $v$–$t$ graph give?`,
          [["Y dadleoliad", "The displacement"], ["Y cyflymiad", "The acceleration"], ["Y cyflymder", "The velocity"]],
          [R`Cyflymder × amser = dadleoliad.`, R`Velocity × time = displacement.`]))
    ] },

    // ======================= CONSTANT ACCELERATION =======================
    suvat: { parts: [
      P("Yr hafaliadau suvat", "The suvat equations",
        T(R`Pan mae'r cyflymiad yn **gyson**, mae pum maint yn gysylltiedig:
- $s$: dadleoliad (m)
- $u$: cyflymder cychwynnol (m s$^{-1}$)
- $v$: cyflymder terfynol (m s$^{-1}$)
- $a$: cyflymiad (m s$^{-2}$)
- $t$: amser (s)

Mae pum hafaliad, pob un yn hepgor **un** maint:
$$v = u + at \qquad s = ut + \tfrac{1}{2}at^2 \qquad s = vt - \tfrac{1}{2}at^2$$
$$v^2 = u^2 + 2as \qquad s = \tfrac{1}{2}(u + v)t$$

Daw'r rhain o'r graff $v$–$t$ (llinell syth): mae'r graddiant yn rhoi $v = u + at$, ac mae'r arwynebedd trapesiwm yn rhoi $s = \tfrac{1}{2}(u + v)t$.`, R`When the acceleration is **constant**, five quantities are linked:
- $s$: displacement (m)
- $u$: initial velocity (m s$^{-1}$)
- $v$: final velocity (m s$^{-1}$)
- $a$: acceleration (m s$^{-2}$)
- $t$: time (s)

There are five equations, each leaving out **one** quantity:
$$v = u + at \qquad s = ut + \tfrac{1}{2}at^2 \qquad s = vt - \tfrac{1}{2}at^2$$
$$v^2 = u^2 + 2as \qquad s = \tfrac{1}{2}(u + v)t$$

These come from the $v$–$t$ graph (a straight line): the gradient gives $v = u + at$, and the trapezium area gives $s = \tfrac{1}{2}(u + v)t$.`),
        T(R`**Dull:** ysgrifennwch $s, u, v, a, t$ mewn rhestr. Ticiwch y **tri** rydych chi'n eu gwybod a chylchwch yr un rydych chi ei eisiau. Dewiswch yr hafaliad sy'n hepgor y pumed.

Geiriau cudd: "**o ddisymudedd**" yw $u = 0$; "**yn stopio**" yw $v = 0$; "**arafu**" yw $a$ negatif.`, R`**Method:** write $s, u, v, a, t$ in a list. Tick the **three** you know and circle the one you want. Choose the equation that leaves out the fifth.

Hidden words: "**from rest**" is $u = 0$; "**comes to rest**" is $v = 0$; "**decelerates**" is $a$ negative.`),
        EX(R`Mae car yn teithio ar $25$ m s$^{-1}$ ac yn brecio, gan arafu ar $5$ m s$^{-2}$. Darganfyddwch y pellter stopio a'r amser stopio.`, R`A car travels at $25$ m s$^{-1}$ and brakes, decelerating at $5$ m s$^{-2}$. Find the stopping distance and the stopping time.`,
          [R`$u = 25$, $v = 0$, $a = -5$; eisiau $s$ a $t$`, R`$v^2 = u^2 + 2as$: $0 = 625 - 10s \Rightarrow s = 62.5$ m`, R`$v = u + at$: $0 = 25 - 5t \Rightarrow t = 5$ s`],
          [R`$u = 25$, $v = 0$, $a = -5$; want $s$ and $t$`, R`$v^2 = u^2 + 2as$: $0 = 625 - 10s \Rightarrow s = 62.5$ m`, R`$v = u + at$: $0 = 25 - 5t \Rightarrow t = 5$ s`]),
        MC(R`Rydych chi'n gwybod $u$, $a$ a $t$, ac eisiau $s$. Pa hafaliad?`, R`You know $u$, $a$ and $t$, and want $s$. Which equation?`,
          [[R`$s = ut + \tfrac{1}{2}at^2$`, R`$s = ut + \tfrac{1}{2}at^2$`], [R`$v^2 = u^2 + 2as$`, R`$v^2 = u^2 + 2as$`], [R`$v = u + at$`, R`$v = u + at$`]],
          [R`Mae'n hepgor $v$, nad ydych chi'n ei wybod.`, R`It leaves out $v$, which you don't know.`])),
      P("Symudiad fertigol o dan ddisgyrchiant", "Vertical motion under gravity",
        T(R`Mae gwrthrych sy'n cael ei daflu neu ei ollwng (heb wrthiant aer) yn cyflymu ar $g = 9.8$ m s$^{-2}$ **tuag i lawr**, p'un ai a yw'n mynd i fyny neu i lawr.

- Dewiswch **un cyfeiriad yn bositif**. Os yw i fyny'n bositif, mae $a = -9.8$.
- Ar y **pwynt uchaf**, mae $v = 0$ (am eiliad).
- Os yw'n dod yn ôl i'r **un uchder**, mae $s = 0$.
- Wrth daro'r llawr islaw'r man cychwyn, mae $s$ yn **negatif** (os yw i fyny'n bositif).`, R`An object thrown or dropped (with no air resistance) accelerates at $g = 9.8$ m s$^{-2}$ **downwards**, whether it is going up or down.

- Choose **one direction as positive**. If up is positive, $a = -9.8$.
- At the **highest point**, $v = 0$ (for an instant).
- If it comes back to the **same height**, $s = 0$.
- When it hits the ground below the starting point, $s$ is **negative** (if up is positive).`,
          { g: AX({ x: [0, 4.2], y: [-25, 22], xt: 0.5, yt: 5, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: (t) => 19.6 - 9.8 * t, to: 4 }], pts: [[2, 0, ["brig", "top"], 1]], cap: [R`Taflu i fyny ar $19.6$ m s$^{-1}$: llinell syth â graddiant $-9.8$. Ar y brig ($t = 2$), $v = 0$.`, R`Thrown up at $19.6$ m s$^{-1}$: a straight line with gradient $-9.8$. At the top ($t = 2$), $v = 0$.`] }) }),
        EX(R`Mae pêl yn cael ei thaflu'n fertigol i fyny ar $14$ m s$^{-1}$ o uchder $2$ m uwchben y llawr. Darganfyddwch yr uchder mwyaf uwchben y llawr a'r amser i daro'r llawr.`, R`A ball is thrown vertically up at $14$ m s$^{-1}$ from $2$ m above the ground. Find the greatest height above the ground and the time to hit the ground.`,
          [R`I fyny'n bositif: $u = 14$, $a = -9.8$`, R`Brig: $0 = 14^2 - 19.6s \Rightarrow s = 10$ m, felly $12$ m uwchben y llawr`, R`Llawr: $s = -2$: $-2 = 14t - 4.9t^2 \Rightarrow 4.9t^2 - 14t - 2 = 0$`, R`$t = \dfrac{14 + \sqrt{196 + 39.2}}{9.8} = 2.99$ s (gan wrthod y gwreiddyn negatif)`],
          [R`Up positive: $u = 14$, $a = -9.8$`, R`Top: $0 = 14^2 - 19.6s \Rightarrow s = 10$ m, so $12$ m above the ground`, R`Ground: $s = -2$: $-2 = 14t - 4.9t^2 \Rightarrow 4.9t^2 - 14t - 2 = 0$`, R`$t = \dfrac{14 + \sqrt{196 + 39.2}}{9.8} = 2.99$ s (rejecting the negative root)`]),
        MC(R`Mae pêl yn cael ei thaflu i fyny. Beth yw ei chyflymiad ar y pwynt uchaf?`, R`A ball is thrown up. What is its acceleration at the highest point?`,
          [[R`$9.8$ m s$^{-2}$ i lawr`, R`$9.8$ m s$^{-2}$ down`], [R`Sero`, R`Zero`], [R`$9.8$ m s$^{-2}$ i fyny`, R`$9.8$ m s$^{-2}$ up`]],
          [R`Mae'r cyflymder yn sero, ond mae disgyrchiant yn dal i weithredu.`, R`The velocity is zero, but gravity still acts.`]))
    ] },

    // ======================= VARIABLE ACCELERATION =======================
    varacc: { parts: [
      P("Defnyddio differu", "Using differentiation",
        T(R`Pan **nad** yw'r cyflymiad yn gyson, nid yw suvat yn gweithio. Yn lle hynny, defnyddiwch galcwlws. Gan fod cyflymder yn **gyfradd newid** dadleoliad, a chyflymiad yn gyfradd newid cyflymder:
$$v = \dfrac{ds}{dt} \qquad a = \dfrac{dv}{dt} = \dfrac{d^2s}{dt^2}$$
Dyma'r un syniad â "graddiant graff $s$–$t$ yw cyflymder", ond nawr gyda fformiwlâu.

- **Disymud ar amrantiad:** $v = 0$.
- **Dadleoliad mwyaf/lleiaf:** $v = 0$ (pwynt arhosol $s$).
- **Cyflymder mwyaf/lleiaf:** $a = 0$.`, R`When the acceleration is **not** constant, suvat doesn't work. Instead, use calculus. Since velocity is the **rate of change** of displacement, and acceleration is the rate of change of velocity:
$$v = \dfrac{ds}{dt} \qquad a = \dfrac{dv}{dt} = \dfrac{d^2s}{dt^2}$$
This is the same idea as "the gradient of an $s$–$t$ graph is velocity", but now with formulas.

- **Instantaneously at rest:** $v = 0$.
- **Greatest/least displacement:** $v = 0$ (a stationary point of $s$).
- **Greatest/least velocity:** $a = 0$.`),
        EX(R`Mae $s = t^3 - 6t^2 + 9t$ (m) ar gyfer $t \ge 0$. Darganfyddwch pryd mae'r gronyn yn ddisymud ar amrantiad, a'i gyflymiad bryd hynny.`, R`$s = t^3 - 6t^2 + 9t$ (m) for $t \ge 0$. Find when the particle is instantaneously at rest, and its acceleration then.`,
          [R`$v = \dfrac{ds}{dt} = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$`, R`$v = 0$ pan $t = 1$ s a $t = 3$ s`, R`$a = \dfrac{dv}{dt} = 6t - 12$`, R`$t = 1$: $a = -6$ m s$^{-2}$; $t = 3$: $a = 6$ m s$^{-2}$`],
          [R`$v = \dfrac{ds}{dt} = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$`, R`$v = 0$ when $t = 1$ s and $t = 3$ s`, R`$a = \dfrac{dv}{dt} = 6t - 12$`, R`$t = 1$: $a = -6$ m s$^{-2}$; $t = 3$: $a = 6$ m s$^{-2}$`]),
        MC(R`Mae $v = 8t - 2t^2$. Pryd mae'r cyflymder ar ei fwyaf?`, R`$v = 8t - 2t^2$. When is the velocity greatest?`,
          [[R`$t = 2$`, R`$t = 2$`], [R`$t = 4$`, R`$t = 4$`], [R`$t = 0$`, R`$t = 0$`]],
          [R`$a = 8 - 4t = 0 \Rightarrow t = 2$.`, R`$a = 8 - 4t = 0 \Rightarrow t = 2$.`])),
      P("Defnyddio integru", "Using integration",
        T(R`I fynd y ffordd arall (o $a$ i $v$, neu o $v$ i $s$), **integrwch**:
$$v = \int a\,dt \qquad s = \int v\,dt$$
Peidiwch ag anghofio'r **cysonyn**: defnyddiwch yr **amodau cychwynnol** (e.e. "yn dechrau o ddisymudedd yn y tarddbwynt" yw $v = 0$ ac $s = 0$ pan $t = 0$).

**Dadleoliad rhwng dau amser:** $\displaystyle\int_{t_1}^{t_2} v\,dt$ (arwynebedd o dan y graff $v$–$t$).

**Pellter:** os yw $v$ yn newid arwydd, holltwch yr integryn lle mae $v = 0$ ac adiwch **faint** pob rhan.`, R`To go the other way (from $a$ to $v$, or from $v$ to $s$), **integrate**:
$$v = \int a\,dt \qquad s = \int v\,dt$$
Don't forget the **constant**: use the **initial conditions** (e.g. "starts from rest at the origin" means $v = 0$ and $s = 0$ when $t = 0$).

**Displacement between two times:** $\displaystyle\int_{t_1}^{t_2} v\,dt$ (the area under the $v$–$t$ graph).

**Distance:** if $v$ changes sign, split the integral where $v = 0$ and add the **size** of each part.`,
          { g: AX({ x: [0, 6.5], y: [-13, 5.5], xt: 1, yt: 2, xl: "t / s", yl: "v / m s⁻¹", fns: [{ f: (t) => 4 * t - t * t, to: 6 }], shade: [{ f: (t) => 4 * t - t * t, from: 0, to: 4, c: 0 }, { f: () => 0, g: (t) => 4 * t - t * t, from: 4, to: 6, c: 1 }], txt: [[2, 1.5, "32/3", 9], [5.1, -3.2, "−32/3", 9]], cap: [R`$v = 4t - t^2$: o $t = 0$ i $6$, dadleoliad $= \tfrac{32}{3} - \tfrac{32}{3} = 0$, ond pellter $= \tfrac{64}{3}$.`, R`$v = 4t - t^2$: from $t = 0$ to $6$, displacement $= \tfrac{32}{3} - \tfrac{32}{3} = 0$, but distance $= \tfrac{64}{3}$.`] }) }),
        EX(R`Mae $v = 4t - t^2$. Darganfyddwch y pellter a deithiwyd o $t = 0$ i $t = 6$.`, R`$v = 4t - t^2$. Find the distance travelled from $t = 0$ to $t = 6$.`,
          [R`$v = 0$ pan $t = 0$ neu $4$, felly mae'n newid cyfeiriad ar $t = 4$`, R`$\displaystyle\int_0^4 (4t - t^2)\,dt = \left[2t^2 - \dfrac{t^3}{3}\right]_0^4 = 32 - \dfrac{64}{3} = \dfrac{32}{3}$`, R`$\displaystyle\int_4^6 (4t - t^2)\,dt = (72 - 72) - \left(32 - \dfrac{64}{3}\right) = -\dfrac{32}{3}$`, R`Pellter $= \dfrac{32}{3} + \dfrac{32}{3} = \dfrac{64}{3} = 21.3$ m`],
          [R`$v = 0$ when $t = 0$ or $4$, so it changes direction at $t = 4$`, R`$\displaystyle\int_0^4 (4t - t^2)\,dt = \left[2t^2 - \dfrac{t^3}{3}\right]_0^4 = 32 - \dfrac{64}{3} = \dfrac{32}{3}$`, R`$\displaystyle\int_4^6 (4t - t^2)\,dt = (72 - 72) - \left(32 - \dfrac{64}{3}\right) = -\dfrac{32}{3}$`, R`Distance $= \dfrac{32}{3} + \dfrac{32}{3} = \dfrac{64}{3} = 21.3$ m`]),
        EX(R`Mae $a = 6t - 4$ ac mae gronyn yn dechrau o ddisymudedd yn y tarddbwynt. Darganfyddwch $s$ pan $t = 3$.`, R`$a = 6t - 4$ and a particle starts from rest at the origin. Find $s$ when $t = 3$.`,
          [R`$v = 3t^2 - 4t + c$; $v(0) = 0 \Rightarrow c = 0$`, R`$s = t^3 - 2t^2 + d$; $s(0) = 0 \Rightarrow d = 0$`, R`$s(3) = 27 - 18 = 9$ m`],
          [R`$v = 3t^2 - 4t + c$; $v(0) = 0 \Rightarrow c = 0$`, R`$s = t^3 - 2t^2 + d$; $s(0) = 0 \Rightarrow d = 0$`, R`$s(3) = 27 - 18 = 9$ m`]),
        MC(R`Mae $v = 3t^2$ a $s = 5$ pan $t = 0$. Beth yw $s$?`, R`$v = 3t^2$ and $s = 5$ when $t = 0$. What is $s$?`,
          [[R`$t^3 + 5$`, R`$t^3 + 5$`], [R`$t^3$`, R`$t^3$`], [R`$6t + 5$`, R`$6t + 5$`]],
          [R`Integru: $t^3 + c$, ac mae $c = 5$.`, R`Integrate: $t^3 + c$, and $c = 5$.`]))
    ] },

    // ======================= NEWTON'S LAWS =======================
    newton: { parts: [
      P("Deddfau Newton", "Newton's laws",
        T(R`**Deddf gyntaf:** mae gwrthrych yn aros yn ddisymud, neu'n symud gyda **chyflymder cyson**, oni bai bod **grym cydeffaith** yn gweithredu arno. (Nid oes angen grym i gadw rhywbeth i symud; mae angen grym i **newid** ei symudiad.)

**Ail ddeddf:**
$$F = ma$$
lle $F$ yw'r **grym cydeffaith** (y grym net, ar ôl cyfuno pob grym). Mae'r cyflymiad i'r un cyfeiriad â'r grym cydeffaith.

**Trydedd ddeddf:** os yw corff A yn rhoi grym ar gorff B, mae B yn rhoi grym **hafal a dirgroes** ar A. Mae'r ddau rym ar **gyrff gwahanol**.`, R`**First law:** an object stays at rest, or moves with **constant velocity**, unless a **resultant force** acts on it. (You don't need a force to keep something moving; you need a force to **change** its motion.)

**Second law:**
$$F = ma$$
where $F$ is the **resultant force** (the net force, after combining all the forces). The acceleration is in the same direction as the resultant force.

**Third law:** if body A exerts a force on body B, then B exerts an **equal and opposite** force on A. The two forces act on **different bodies**.`),
        T(R`**Grymoedd cyffredin:**
- **Pwysau** $W = mg$, yn syth i lawr.
- **Adwaith normal** $R$: o arwyneb, ar ongl sgwâr iddo.
- **Tyniant** $T$: mewn llinyn, yn tynnu **oddi wrth** y gwrthrych ar hyd y llinyn.
- **Gwthiad**: mewn gwialen, yn gwthio.
- **Ffrithiant** a **gwrthiant**: yn gwrthwynebu'r symudiad.

**Dull pob tro:** lluniadwch **ddiagram grymoedd** clir, dewiswch gyfeiriad y cyflymiad yn bositif, ac ysgrifennwch $F = ma$.`, R`**Common forces:**
- **Weight** $W = mg$, straight down.
- **Normal reaction** $R$: from a surface, at right angles to it.
- **Tension** $T$: in a string, pulling **away** from the object along the string.
- **Thrust**: in a rod, pushing.
- **Friction** and **resistance**: oppose the motion.

**Method every time:** draw a clear **force diagram**, take the direction of the acceleration as positive, and write $F = ma$.`,
          { g: { x: [-4, 4], y: [-2.6, 2.8], equal: 1, axes: 0, fixed: 1, polys: [box(-1, 0, 2, 1.2)], lines: [[-4, 0, 4, 0, 9], ARROW(1, 0.6, 3.4, 0.6, 0), ARROW(-1, 0.6, -2.6, 0.6, 1), ARROW(0, 1.2, 0, 2.5, 2), ARROW(0, 0.6, 0, -2.2, 1)], txt: [[2.3, 1.0, "D", 0], [-1.9, 1.0, "F", 1], [0.25, 2.3, "R", 2, "start"], [0.25, -2.0, "mg", 1, "start"]], cap: [R`Diagram grymoedd: grym gyrru $D$, gwrthiant $F$, adwaith $R$, pwysau $mg$.`, R`Force diagram: driving force $D$, resistance $F$, reaction $R$, weight $mg$.`] } }),
        EX(R`Mae car $1200$ kg yn gyrru gyda grym gyrru $3000$ N yn erbyn gwrthiant $600$ N. Darganfyddwch y cyflymiad.`, R`A $1200$ kg car drives with a driving force of $3000$ N against a resistance of $600$ N. Find the acceleration.`,
          [R`Grym cydeffaith: $3000 - 600 = 2400$ N`, R`$2400 = 1200a$`, R`$a = 2$ m s$^{-2}$`],
          [R`Resultant force: $3000 - 600 = 2400$ N`, R`$2400 = 1200a$`, R`$a = 2$ m s$^{-2}$`]),
        MC(R`Mae awyren yn hedfan ar gyflymder cyson. Beth yw'r grym cydeffaith?`, R`A plane flies at constant velocity. What is the resultant force?`,
          [["Sero", "Zero"], ["Ymlaen", "Forwards"], ["I lawr", "Downwards"]],
          [R`Deddf gyntaf: dim cyflymiad, felly dim grym cydeffaith.`, R`First law: no acceleration, so no resultant force.`])),
      P("Symud yn fertigol: lifftiau a rhaffau", "Vertical motion: lifts and ropes",
        T(R`Mewn **lifft**, mae'r llawr yn rhoi adwaith $R$ i fyny ar y person, ac mae'r pwysau $mg$ i lawr.
- Lifft yn cyflymu **i fyny** ar $a$: $R - mg = ma$, felly $R = m(g + a)$. Rydych chi'n teimlo'n **drymach**.
- Lifft yn cyflymu **i lawr** ar $a$: $mg - R = ma$, felly $R = m(g - a)$. Rydych chi'n teimlo'n **ysgafnach**.
- Cyflymder cyson (i unrhyw gyfeiriad): $R = mg$.

**Gofal:** mae "symud i lawr ac yn arafu" yn golygu cyflymiad **i fyny**.`, R`In a **lift**, the floor gives an upward reaction $R$ on the person, and the weight $mg$ is down.
- Lift accelerating **up** at $a$: $R - mg = ma$, so $R = m(g + a)$. You feel **heavier**.
- Lift accelerating **down** at $a$: $mg - R = ma$, so $R = m(g - a)$. You feel **lighter**.
- Constant velocity (either way): $R = mg$.

**Careful:** "moving down and slowing down" means an **upward** acceleration.`),
        EX(R`Mae person $70$ kg mewn lifft sy'n symud i lawr ac yn arafu ar $1.2$ m s$^{-2}$. Darganfyddwch yr adwaith o'r llawr.`, R`A $70$ kg person is in a lift moving down and slowing at $1.2$ m s$^{-2}$. Find the reaction from the floor.`,
          [R`Arafu wrth fynd i lawr: cyflymiad **i fyny** $1.2$`, R`I fyny'n bositif: $R - 70(9.8) = 70(1.2)$`, R`$R = 686 + 84 = 770$ N`],
          [R`Slowing while going down: acceleration **upwards** $1.2$`, R`Up positive: $R - 70(9.8) = 70(1.2)$`, R`$R = 686 + 84 = 770$ N`]),
        MC(R`Mae lifft yn symud **i fyny** ar gyflymder cyson. Sut mae $R$ yn cymharu ag $mg$?`, R`A lift moves **up** at constant velocity. How does $R$ compare with $mg$?`,
          [[R`$R = mg$`, R`$R = mg$`], [R`$R > mg$`, R`$R > mg$`], [R`$R < mg$`, R`$R < mg$`]],
          [R`Dim cyflymiad, felly mae'r grymoedd yn cydbwyso.`, R`No acceleration, so the forces balance.`]))
    ] },

    // ======================= CONNECTED PARTICLES =======================
    connected: { parts: [
      P("Gronynnau ar linyn dros bwli", "Particles on a string over a pulley",
        T(R`Pan mae dau ronyn wedi'u cysylltu gan **linyn ysgafn anestynadwy** dros **bwli llyfn**:
- mae'r **tyniant** $T$ yr un fath ar y ddwy ochr (llinyn ysgafn, pwli llyfn);
- mae gan y ddau'r **un maint cyflymiad** $a$ (anestynadwy).

**Dull:** ysgrifennwch $F = ma$ ar gyfer **pob** gronyn ar wahân, i gyfeiriad ei **symudiad ei hun**, yna datryswch y ddau hafaliad gyda'i gilydd (mae adio'n aml yn dileu $T$).`, R`When two particles are joined by a **light inextensible string** over a **smooth pulley**:
- the **tension** $T$ is the same on both sides (light string, smooth pulley);
- both have the **same size of acceleration** $a$ (inextensible).

**Method:** write $F = ma$ for **each** particle separately, in **its own** direction of motion, then solve the two equations together (adding often removes $T$).`,
          { g: { x: [-3, 3], y: [-3.4, 1.6], equal: 1, axes: 0, fixed: 1, par: [{ p: (t) => [0.6 * Math.cos(t), 0.6 * Math.sin(t)], t: [0, 2 * Math.PI], c: 3 }], lines: [[-0.6, 0, -0.6, -1.6, 9], [0.6, 0, 0.6, -2.2, 9], [0, 0, 0, 1.4, 9], ARROW(-1.5, -2.6, -1.5, -1.6, 0), ARROW(1.5, -2.2, 1.5, -3.2, 1)], polys: [box(-1.1, -2.6, 1, 1, 0), box(0.1, -3.2, 1, 1, 1)], txt: [[-0.6, -2.1, "3 kg", 9], [0.6, -2.7, "5 kg", 9], [-0.8, -0.9, "T", 9, "end"], [0.8, -0.9, "T", 9, "start"], [-1.7, -2.1, "a", 0, "end"], [1.7, -2.7, "a", 1, "start"]], cap: [R`Mae'r màs trymach yn disgyn; mae'r ysgafnaf yn codi gyda'r un $a$.`, R`The heavier mass falls; the lighter one rises with the same $a$.`] } }),
        EX(R`Mae masau $3$ kg a $5$ kg yn hongian dros bwli llyfn ac yn cael eu rhyddhau. Darganfyddwch y cyflymiad a'r tyniant.`, R`Masses of $3$ kg and $5$ kg hang over a smooth pulley and are released. Find the acceleration and the tension.`,
          [R`$5$ kg (i lawr): $5g - T = 5a$`, R`$3$ kg (i fyny): $T - 3g = 3a$`, R`Adio: $2g = 8a \Rightarrow a = \dfrac{2 \times 9.8}{8} = 2.45$ m s$^{-2}$`, R`$T = 3(9.8 + 2.45) = 36.75 \approx 36.8$ N`],
          [R`$5$ kg (down): $5g - T = 5a$`, R`$3$ kg (up): $T - 3g = 3a$`, R`Add: $2g = 8a \Rightarrow a = \dfrac{2 \times 9.8}{8} = 2.45$ m s$^{-2}$`, R`$T = 3(9.8 + 2.45) = 36.75 \approx 36.8$ N`]),
        MC(R`Pam mae'r tyniant yr un fath ar ddwy ochr y pwli?`, R`Why is the tension the same on both sides of the pulley?`,
          [["Mae'r llinyn yn ysgafn a'r pwli'n llyfn", "The string is light and the pulley is smooth"], ["Mae'r masau'n hafal", "The masses are equal"], ["Mae'r llinyn yn anestynadwy", "The string is inextensible"]],
          [R`Anestynadwy sy'n rhoi'r un cyflymiad; ysgafn a llyfn sy'n rhoi'r un tyniant.`, R`Inextensible gives the same acceleration; light and smooth give the same tension.`])),
      P("Ceir, trelars a blociau", "Cars, trailers and blocks",
        T(R`Ar gyfer car yn tynnu trelar (neu flociau'n gwthio ei gilydd), mae dau ddull defnyddiol:
1. **Y system gyfan** fel un gwrthrych: mae grymoedd mewnol (tyniant yn y bar tynnu) yn canslo. Mae hyn yn rhoi $a$ yn gyflym.
2. **Un rhan yn unig** (e.e. y trelar): mae hyn yn rhoi'r grym mewnol.

Os yw'r car yn **brecio**, gall y bar tynnu fod mewn **gwthiad** (yn gwthio'r trelar yn ôl) yn lle tyniant.`, R`For a car towing a trailer (or blocks pushing each other), two methods are useful:
1. **The whole system** as one object: internal forces (the tension in the tow bar) cancel. This gives $a$ quickly.
2. **One part only** (e.g. the trailer): this gives the internal force.

If the car **brakes**, the tow bar can be in **thrust** (pushing the trailer back) instead of tension.`,
          { g: { x: [-6, 6.5], y: [-1, 2.6], equal: 1, axes: 0, fixed: 1, polys: [box(0.5, 0.2, 2.8, 1.1, 0), box(-4, 0.2, 2.2, 0.9, 3)], lines: [[-6, 0, 6.5, 0, 9], [-1.8, 0.6, 0.5, 0.6, 9], ARROW(3.3, 0.75, 5.8, 0.75, 0), ARROW(-4, 0.65, -5.6, 0.65, 1), ARROW(0.5, 1.5, -0.6, 1.5, 1)], txt: [[4.5, 1.2, "2500 N", 0], [-4.8, 1.15, "200 N", 1], [0.1, 1.95, "300 N", 1], [1.9, 0.75, "1000 kg", 9], [-2.9, 0.65, "400 kg", 9], [-0.65, 0.95, "T", 9]], cap: [R`Car $1000$ kg (gwrthiant $300$ N) yn tynnu trelar $400$ kg (gwrthiant $200$ N).`, R`A $1000$ kg car (resistance $300$ N) towing a $400$ kg trailer (resistance $200$ N).`] } }),
        EX(R`Mae car $1000$ kg (gwrthiant $300$ N) yn tynnu trelar $400$ kg (gwrthiant $200$ N) gyda grym gyrru $2500$ N. Darganfyddwch y cyflymiad a'r tyniant yn y bar tynnu.`, R`A $1000$ kg car (resistance $300$ N) tows a $400$ kg trailer (resistance $200$ N) with a driving force of $2500$ N. Find the acceleration and the tension in the tow bar.`,
          [R`System: $2500 - 300 - 200 = 1400a \Rightarrow a = \dfrac{2000}{1400} = 1.43$ m s$^{-2}$`, R`Trelar: $T - 200 = 400a$`, R`$T = 200 + 400 \times \dfrac{10}{7} = 771$ N (3 ff.y.)`],
          [R`System: $2500 - 300 - 200 = 1400a \Rightarrow a = \dfrac{2000}{1400} = 1.43$ m s$^{-2}$`, R`Trailer: $T - 200 = 400a$`, R`$T = 200 + 400 \times \dfrac{10}{7} = 771$ N (3 s.f.)`]),
        MC(R`Wrth drin y car a'r trelar fel un system, pam nad yw'r tyniant yn ymddangos?`, R`When treating the car and trailer as one system, why doesn't the tension appear?`,
          [["Mae'n rym mewnol: mae'r ddau rym tyniant yn canslo", "It is an internal force: the two tension forces cancel"], ["Mae'r tyniant yn sero", "The tension is zero"], ["Mae'r bar tynnu'n ysgafn", "The tow bar is light"]],
          [R`Mae'r bar yn tynnu'r trelar ymlaen a'r car yn ôl â'r un grym.`, R`The bar pulls the trailer forward and the car back with the same force.`])),
      P("Bwrdd a phwli, a llinyn yn torri", "Table and pulley, and a string breaking",
        T(R`**Gronyn ar fwrdd llyfn**, wedi'i gysylltu dros bwli ar yr ymyl â gronyn sy'n hongian: dim ond pwysau'r gronyn sy'n hongian sy'n gyrru'r system.
- Gronyn sy'n hongian ($m_2$): $m_2g - T = m_2a$
- Gronyn ar y bwrdd ($m_1$): $T = m_1a$

**Os yw'r llinyn yn torri** (neu'r màs yn taro'r llawr), mae'r tyniant yn diflannu. Mae pob gronyn yn parhau o dan y grymoedd sy'n weddill yn unig, e.e. gronyn sy'n symud i fyny yn parhau i fyny am ychydig, yn arafu ar $g$.`, R`**A particle on a smooth table**, joined over a pulley at the edge to a hanging particle: only the hanging particle's weight drives the system.
- Hanging particle ($m_2$): $m_2g - T = m_2a$
- Particle on the table ($m_1$): $T = m_1a$

**If the string breaks** (or the mass hits the floor), the tension disappears. Each particle carries on under the remaining forces only, e.g. a particle moving up carries on upwards for a while, slowing at $g$.`),
        EX(R`Mae bloc $4$ kg ar fwrdd llyfn wedi'i gysylltu ag un $1$ kg sy'n hongian. Darganfyddwch $a$ a $T$.`, R`A $4$ kg block on a smooth table is joined to a hanging $1$ kg mass. Find $a$ and $T$.`,
          [R`$1g - T = 1a$ a $T = 4a$`, R`Adio: $g = 5a \Rightarrow a = 1.96$ m s$^{-2}$`, R`$T = 4 \times 1.96 = 7.84$ N`],
          [R`$1g - T = 1a$ and $T = 4a$`, R`Add: $g = 5a \Rightarrow a = 1.96$ m s$^{-2}$`, R`$T = 4 \times 1.96 = 7.84$ N`]),
        MC(R`Mae llinyn sy'n tynnu bloc ar fwrdd **llyfn** yn torri. Beth sy'n digwydd i'r bloc?`, R`A string pulling a block on a **smooth** table breaks. What happens to the block?`,
          [["Mae'n parhau ar y buanedd oedd ganddo", "It carries on at the speed it had"], ["Mae'n stopio ar unwaith", "It stops immediately"], ["Mae'n arafu'n raddol", "It slows down gradually"]],
          [R`Dim grym llorweddol: deddf gyntaf Newton.`, R`No horizontal force: Newton's first law.`]))
    ] },

    // ======================= FORCES AS VECTORS =======================
    forcevectors: { parts: [
      P("Grymoedd fel fectorau", "Forces as vectors",
        T(R`Mae gan rym faint a chyfeiriad, felly gallwn ei ysgrifennu fel fector: $\mathbf{F} = (3\mathbf{i} + 4\mathbf{j})$ N. Mae $\mathbf{i}$ ac $\mathbf{j}$ yn fectorau uned llorweddol a fertigol (neu tua'r dwyrain a'r gogledd).

- **Grym cydeffaith:** adiwch y cydrannau $\mathbf{i}$ a'r cydrannau $\mathbf{j}$ ar wahân.
- **Maint:** $|\mathbf{F}| = \sqrt{a^2 + b^2}$.
- **Cyfeiriad:** $\tan\theta = \dfrac{b}{a}$ (gwiriwch y pedrant gyda braslun).`, R`A force has magnitude and direction, so we can write it as a vector: $\mathbf{F} = (3\mathbf{i} + 4\mathbf{j})$ N. $\mathbf{i}$ and $\mathbf{j}$ are horizontal and vertical (or east and north) unit vectors.

- **Resultant force:** add the $\mathbf{i}$ components and the $\mathbf{j}$ components separately.
- **Magnitude:** $|\mathbf{F}| = \sqrt{a^2 + b^2}$.
- **Direction:** $\tan\theta = \dfrac{b}{a}$ (check the quadrant with a sketch).`,
          { g: AX({ x: [-0.6, 7], y: [-0.6, 5.5], xt: 1, yt: 1, equal: 1, lines: [ARROW(0, 0, 4, 1, 0), ARROW(4, 1, 6, 5, 2), ARROW(0, 0, 6, 5, 1)], txt: [[2, 0.15, "F₁", 0], [5.3, 2.9, "F₂", 2, "start"], [2.6, 2.7, "R", 1, "end"]], cap: [R`$\mathbf{F}_1 = 4\mathbf{i} + \mathbf{j}$, $\mathbf{F}_2 = 2\mathbf{i} + 4\mathbf{j}$: pen-wrth-gynffon, $\mathbf{R} = 6\mathbf{i} + 5\mathbf{j}$.`, R`$\mathbf{F}_1 = 4\mathbf{i} + \mathbf{j}$, $\mathbf{F}_2 = 2\mathbf{i} + 4\mathbf{j}$: tip to tail, $\mathbf{R} = 6\mathbf{i} + 5\mathbf{j}$.`] }) }),
        EX(R`Mae $\mathbf{F}_1 = (4\mathbf{i} + \mathbf{j})$ N ac $\mathbf{F}_2 = (2\mathbf{i} + 4\mathbf{j})$ N. Darganfyddwch faint a chyfeiriad y grym cydeffaith.`, R`$\mathbf{F}_1 = (4\mathbf{i} + \mathbf{j})$ N and $\mathbf{F}_2 = (2\mathbf{i} + 4\mathbf{j})$ N. Find the magnitude and direction of the resultant force.`,
          [R`$\mathbf{R} = 6\mathbf{i} + 5\mathbf{j}$`, R`$|\mathbf{R}| = \sqrt{36 + 25} = \sqrt{61} = 7.81$ N`, R`$\tan\theta = \dfrac{5}{6} \Rightarrow \theta = 39.8°$ uwchben $\mathbf{i}$`],
          [R`$\mathbf{R} = 6\mathbf{i} + 5\mathbf{j}$`, R`$|\mathbf{R}| = \sqrt{36 + 25} = \sqrt{61} = 7.81$ N`, R`$\tan\theta = \dfrac{5}{6} \Rightarrow \theta = 39.8°$ above $\mathbf{i}$`]),
        MC(R`Beth yw maint $(-6\mathbf{i} + 8\mathbf{j})$ N?`, R`What is the magnitude of $(-6\mathbf{i} + 8\mathbf{j})$ N?`,
          [[R`$10$ N`, R`$10$ N`], [R`$2$ N`, R`$2$ N`], [R`$14$ N`, R`$14$ N`]],
          [R`$\sqrt{36 + 64} = 10$.`, R`$\sqrt{36 + 64} = 10$.`])),
      P("Ecwilibriwm a $\\mathbf{F} = m\\mathbf{a}$", "Equilibrium and $\\mathbf{F} = m\\mathbf{a}$",
        T(R`**Ecwilibriwm:** mae'r grym cydeffaith yn sero, $\sum\mathbf{F} = \mathbf{0}$: **y ddwy** gydran yn sero. Os yw un grym ar goll, mae'n **ddirgroes** i swm y lleill.

**Ail ddeddf Newton fel fector:**
$$\mathbf{F} = m\mathbf{a}$$
Mae'r cyflymiad i gyfeiriad y grym cydeffaith. Os yw'r grym yn gyson, mae'r cyflymiad yn gyson, felly gallwn ddefnyddio suvat **fector**: $\mathbf{v} = \mathbf{u} + \mathbf{a}t$.`, R`**Equilibrium:** the resultant force is zero, $\sum\mathbf{F} = \mathbf{0}$: **both** components are zero. If one force is missing, it is the **negative** of the sum of the others.

**Newton's second law as a vector:**
$$\mathbf{F} = m\mathbf{a}$$
The acceleration is in the direction of the resultant force. If the force is constant, the acceleration is constant, so we can use **vector** suvat: $\mathbf{v} = \mathbf{u} + \mathbf{a}t$.`),
        EX(R`Mae grymoedd $(2\mathbf{i} - 5\mathbf{j})$ N, $(-3\mathbf{i} + \mathbf{j})$ N ac $(a\mathbf{i} + b\mathbf{j})$ N yn gweithredu ar ronyn mewn ecwilibriwm. Darganfyddwch $a$ a $b$.`, R`Forces $(2\mathbf{i} - 5\mathbf{j})$ N, $(-3\mathbf{i} + \mathbf{j})$ N and $(a\mathbf{i} + b\mathbf{j})$ N act on a particle in equilibrium. Find $a$ and $b$.`,
          [R`$\mathbf{i}$: $2 - 3 + a = 0 \Rightarrow a = 1$`, R`$\mathbf{j}$: $-5 + 1 + b = 0 \Rightarrow b = 4$`],
          [R`$\mathbf{i}$: $2 - 3 + a = 0 \Rightarrow a = 1$`, R`$\mathbf{j}$: $-5 + 1 + b = 0 \Rightarrow b = 4$`]),
        EX(R`Mae grym cyson $(6\mathbf{i} - 8\mathbf{j})$ N yn gweithredu ar ronyn $2$ kg sy'n dechrau o ddisymudedd. Darganfyddwch ei gyflymder a'i fuanedd ar ôl $3$ s.`, R`A constant force of $(6\mathbf{i} - 8\mathbf{j})$ N acts on a $2$ kg particle that starts from rest. Find its velocity and speed after $3$ s.`,
          [R`$\mathbf{a} = \dfrac{1}{2}(6\mathbf{i} - 8\mathbf{j}) = 3\mathbf{i} - 4\mathbf{j}$`, R`$\mathbf{v} = \mathbf{0} + 3(3\mathbf{i} - 4\mathbf{j}) = 9\mathbf{i} - 12\mathbf{j}$`, R`Buanedd $= \sqrt{81 + 144} = 15$ m s$^{-1}$`],
          [R`$\mathbf{a} = \dfrac{1}{2}(6\mathbf{i} - 8\mathbf{j}) = 3\mathbf{i} - 4\mathbf{j}$`, R`$\mathbf{v} = \mathbf{0} + 3(3\mathbf{i} - 4\mathbf{j}) = 9\mathbf{i} - 12\mathbf{j}$`, R`Speed $= \sqrt{81 + 144} = 15$ m s$^{-1}$`]),
        MC(R`Mae gronyn mewn ecwilibriwm. Beth sy'n rhaid bod yn wir?`, R`A particle is in equilibrium. What must be true?`,
          [["Mae'r cydrannau $\\mathbf{i}$ a $\\mathbf{j}$ yn adio i sero", "The $\\mathbf{i}$ and $\\mathbf{j}$ components add to zero"], ["Mae pob grym yr un maint", "Every force is the same size"], ["Does dim grymoedd", "There are no forces"]],
          [R`$\sum\mathbf{F} = \mathbf{0}$.`, R`$\sum\mathbf{F} = \mathbf{0}$.`]))
    ] }
  });
})();
