// Further Maths AS Unit 3 lessons (Further Mechanics A). g = 9.8. Starts from A level Maths mechanics.
// Every worked example is checked by /tmp/les_u3.py (sympy). Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const AR = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
  const circ = (cx, cy, r, c, dash) => ({ p: (t) => [cx + r * Math.cos(t), cy + r * Math.sin(t)], t: [0, 2 * Math.PI], c, dash });
  const disc = (cx, cy, r, c) => [Array.from({ length: 41 }, (_, i) => [cx + r * Math.cos((i * Math.PI) / 20), cy + r * Math.sin((i * Math.PI) / 20)]), c, 0.35];
  const D = (o) => Object.assign({ equal: 1, axes: 0, fixed: 1 }, o);

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= MOMENTUM AND RESTITUTION =======================
    "fk-mom": { parts: [
      P("Momentwm ac ysgogiad", "Momentum and impulse",
        T(R`Mewn Mathemateg Safon Uwch, roedd $F = ma$ yn disgrifio grymoedd dros amser. Pan fo grym mawr yn gweithredu am amser byr (cic, gwrthdrawiad), mae'n haws defnyddio **momentwm**:
$$\text{momentwm} = mv \qquad \text{ysgogiad } I = Ft = mv - mu$$
Mae'r ddau'n **fectorau**: dewiswch gyfeiriad positif. Os yw pêl yn adlamu, mae ei chyflymder yn newid arwydd, felly mae'r newid mewn momentwm yn **fwy** nag os yw'n stopio.

Uned: N s (yr un peth â kg m s$^{-1}$).`, R`In A level Maths, $F = ma$ described forces over time. When a big force acts for a short time (a kick, a collision), it is easier to use **momentum**:
$$\text{momentum} = mv \qquad \text{impulse } I = Ft = mv - mu$$
Both are **vectors**: choose a positive direction. If a ball bounces back, its velocity changes sign, so the change in momentum is **bigger** than if it just stopped.

Unit: N s (the same as kg m s$^{-1}$).`),
        EX(R`Mae pêl $0.15$ kg yn taro'r llawr ar $8$ m s$^{-1}$ ac yn adlamu ar $6$ m s$^{-1}$. Mae'r cyswllt yn para $0.05$ s. Darganfyddwch yr ysgogiad a'r grym cymedrig gan y llawr (gan anwybyddu pwysau yn ystod y cyswllt).`, R`A $0.15$ kg ball hits the floor at $8$ m s$^{-1}$ and rebounds at $6$ m s$^{-1}$. The contact lasts $0.05$ s. Find the impulse and the average force from the floor (ignoring weight during the contact).`,
          [R`I fyny'n bositif: $u = -8$, $v = 6$`, R`$I = 0.15(6 - (-8)) = 2.1$ N s i fyny`, R`$F = \dfrac{2.1}{0.05} = 42$ N`],
          [R`Up positive: $u = -8$, $v = 6$`, R`$I = 0.15(6 - (-8)) = 2.1$ N s upwards`, R`$F = \dfrac{2.1}{0.05} = 42$ N`]),
        MC(R`Pa un sy'n cael y newid **mwyaf** mewn momentwm: pêl $1$ kg sy'n stopio o $5$ m s$^{-1}$, neu un sy'n adlamu o $5$ i $3$ m s$^{-1}$?`, R`Which has the **bigger** change in momentum: a $1$ kg ball that stops from $5$ m s$^{-1}$, or one that bounces from $5$ back at $3$ m s$^{-1}$?`,
          [["Yr un sy'n adlamu ($8$ N s)", "The one that bounces ($8$ N s)"], ["Yr un sy'n stopio ($5$ N s)", "The one that stops ($5$ N s)"], ["Yr un fath", "The same"]],
          [R`$1(5 - (-3)) = 8$ yn erbyn $5$.`, R`$1(5 - (-3)) = 8$ against $5$.`])),
      P("Cadwraeth momentwm", "Conservation of momentum",
        T(R`Mewn gwrthdrawiad, mae'r grymoedd rhwng y ddau wrthrych yn hafal ac yn ddirgroes (trydedd ddeddf Newton), felly mae eu hysgogiadau'n canslo. Heb rym allanol:
$$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$$
**Dulliau gweithio:** lluniwch ddiagram "cyn" ac "ar ôl", marciwch bob cyflymder gyda saeth i'r **un** cyfeiriad positif, a gadewch i'r algebra roi'r arwyddion.`, R`In a collision, the forces between the two objects are equal and opposite (Newton's third law), so their impulses cancel. With no external force:
$$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$$
**How to work:** draw a "before" and "after" diagram, mark every velocity with an arrow in the **same** positive direction, and let the algebra give the signs.`),
        EX(R`Mae gronyn $4$ kg ar $5$ m s$^{-1}$ yn taro gronyn $1$ kg sy'n symud tuag ato ar $3$ m s$^{-1}$. Maen nhw'n glynu. Darganfyddwch eu cyflymder.`, R`A $4$ kg particle at $5$ m s$^{-1}$ hits a $1$ kg particle moving towards it at $3$ m s$^{-1}$. They stick together. Find their velocity.`,
          [R`I'r dde'n bositif: $4(5) + 1(-3) = 5v$`, R`$v = \dfrac{17}{5} = 3.4$ m s$^{-1}$ i'r dde`],
          [R`Right positive: $4(5) + 1(-3) = 5v$`, R`$v = \dfrac{17}{5} = 3.4$ m s$^{-1}$ to the right`],
          D({ x: [-0.5, 9], y: [-0.4, 2.8], polys: [disc(1.5, 0.8, 0.7, 0), disc(5, 0.8, 0.45, 1)], lines: [AR(1, 2, 2.8, 2, 0), AR(5.6, 2, 4.4, 2, 1)], txt: [[1.5, 0.8, "4 kg", 9, "middle"], [5, 0.8, "1 kg", 9, "middle"], [1.9, 2.35, "5 m/s", 0, "middle"], [5, 2.35, "3 m/s", 1, "middle"], [7.5, 0.8, ["cyn", "before"], 3, "middle"]], cap: [R`Cyn y gwrthdrawiad: saethau'n dangos y cyfeiriadau.`, R`Before the collision: arrows show the directions.`] })),
        MC(R`Mae dau sglefriwr llonydd ($60$ kg a $40$ kg) yn gwthio ar wahân. Mae'r un $40$ kg yn symud ar $3$ m s$^{-1}$. Beth yw buanedd yr un $60$ kg?`, R`Two stationary skaters ($60$ kg and $40$ kg) push apart. The $40$ kg one moves at $3$ m s$^{-1}$. What is the speed of the $60$ kg one?`,
          [[R`$2$ m s$^{-1}$`, R`$2$ m s$^{-1}$`], [R`$3$ m s$^{-1}$`, R`$3$ m s$^{-1}$`], [R`$4.5$ m s$^{-1}$`, R`$4.5$ m s$^{-1}$`]], [R`$0 = 40(3) + 60v \Rightarrow v = -2$.`, R`$0 = 40(3) + 60v \Rightarrow v = -2$.`])),
      P("Deddf arbrofol Newton", "Newton's experimental law",
        T(R`Mae cadwraeth momentwm yn rhoi **un** hafaliad, ond mae dau anhysbys ($v_1$, $v_2$). Mae'r ail hafaliad yn dod o **ddeddf arbrofol Newton (DAN)**:
$$\text{buanedd gwahanu} = e \times \text{buanedd nesáu} \qquad v_2 - v_1 = -e(u_2 - u_1)$$
lle $0 \le e \le 1$ yw'r **cyfernod adfer**. Mae $e = 1$ yn **berffaith elastig** (dim colled EC); mae $e = 0$ yn golygu eu bod yn **glynu**.

**Colled egni:** cyfrifwch $\sum \tfrac{1}{2}mv^2$ cyn ac ar ôl. Mae momentwm bob amser wedi'i gadw; nid yw egni cinetig (oni bai $e = 1$).`, R`Conservation of momentum gives **one** equation, but there are two unknowns ($v_1$, $v_2$). The second equation comes from **Newton's experimental law (NEL)**:
$$\text{speed of separation} = e \times \text{speed of approach} \qquad v_2 - v_1 = -e(u_2 - u_1)$$
where $0 \le e \le 1$ is the **coefficient of restitution**. $e = 1$ is **perfectly elastic** (no KE lost); $e = 0$ means they **stick**.

**Energy loss:** work out $\sum \tfrac{1}{2}mv^2$ before and after. Momentum is always conserved; kinetic energy isn't (unless $e = 1$).`,
          { key: [["Momentwm", "Momentum", "$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$", "$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$"], ["DAN", "NEL", "$v_2 - v_1 = e(u_1 - u_2)$", "$v_2 - v_1 = e(u_1 - u_2)$"]] }),
        EX(R`Mae $A$ ($1$ kg, $4$ m s$^{-1}$) a $B$ ($2$ kg, $2$ m s$^{-1}$) yn symud tuag at ei gilydd. $e = 0.5$. Darganfyddwch eu cyflymderau ar ôl, a'r EC a gollwyd.`, R`$A$ ($1$ kg, $4$ m s$^{-1}$) and $B$ ($2$ kg, $2$ m s$^{-1}$) move towards each other. $e = 0.5$. Find their velocities afterwards, and the KE lost.`,
          [R`Cyfeiriad $A$ yn bositif: $u_A = 4$, $u_B = -2$`, R`Momentwm: $4 - 4 = 0 = v_A + 2v_B$`, R`DAN: $v_B - v_A = 0.5(4 - (-2)) = 3$`, R`$v_B = 1$, $v_A = -2$: mae $A$ yn adlamu ar $2$ m s$^{-1}$`, R`EC: $(8 + 4) - (2 + 1) = 9$ J wedi'u colli`],
          [R`Direction of $A$ positive: $u_A = 4$, $u_B = -2$`, R`Momentum: $4 - 4 = 0 = v_A + 2v_B$`, R`NEL: $v_B - v_A = 0.5(4 - (-2)) = 3$`, R`$v_B = 1$, $v_A = -2$: $A$ bounces back at $2$ m s$^{-1}$`, R`KE: $(8 + 4) - (2 + 1) = 9$ J lost`]),
        MC(R`Mewn gwrthdrawiad, mae $e = 0$. Beth sy'n digwydd?`, R`In a collision, $e = 0$. What happens?`, [["Maen nhw'n symud gyda'i gilydd ar ôl y gwrthdrawiad", "They move together after the collision"], ["Mae'r ddau'n stopio", "They both stop"], ["Nid oes egni'n cael ei golli", "No energy is lost"]],
          [R`Buanedd gwahanu $= 0$: maen nhw'n glynu (gyda'r golled EC fwyaf).`, R`Speed of separation $= 0$: they stick (with the greatest KE loss).`])),
      P("Gwrthdrawiadau â wal", "Collisions with a wall",
        T(R`Mae wal (neu'r llawr) yn sefydlog, felly dim ond DAN sydd ei angen: **buanedd adlamu $= e \times$ buanedd taro**. Nid yw momentwm wedi'i gadw (mae'r wal yn rhoi ysgogiad).

Ar gyfer pêl sy'n cael ei gollwng: darganfyddwch y buanedd taro gyda $v^2 = 2gh$, lluoswch ag $e$, yna'r uchder adlamu yw $\dfrac{(ev)^2}{2g} = e^2h$.`, R`A wall (or the floor) is fixed, so only NEL is needed: **rebound speed $= e \times$ impact speed**. Momentum isn't conserved (the wall gives an impulse).

For a dropped ball: find the impact speed with $v^2 = 2gh$, multiply by $e$, then the rebound height is $\dfrac{(ev)^2}{2g} = e^2h$.`),
        EX(R`Mae pêl yn cael ei gollwng o $2.5$ m ar lawr llorweddol. $e = 0.8$. Darganfyddwch uchder yr adlam gyntaf.`, R`A ball is dropped from $2.5$ m onto a horizontal floor. $e = 0.8$. Find the height of the first bounce.`,
          [R`Taro: $v = \sqrt{2(9.8)(2.5)} = 7$ m s$^{-1}$`, R`Adlamu: $0.8 \times 7 = 5.6$ m s$^{-1}$`, R`Uchder $= \dfrac{5.6^2}{2 \times 9.8} = 1.6$ m (sef $0.8^2 \times 2.5$)`],
          [R`Impact: $v = \sqrt{2(9.8)(2.5)} = 7$ m s$^{-1}$`, R`Rebound: $0.8 \times 7 = 5.6$ m s$^{-1}$`, R`Height $= \dfrac{5.6^2}{2 \times 9.8} = 1.6$ m (which is $0.8^2 \times 2.5$)`]),
        MC(R`Mae pêl yn taro wal ar $10$ m s$^{-1}$ ac yn adlamu ar $4$ m s$^{-1}$. Beth yw $e$?`, R`A ball hits a wall at $10$ m s$^{-1}$ and rebounds at $4$ m s$^{-1}$. What is $e$?`, [[R`$0.4$`, R`$0.4$`], [R`$2.5$`, R`$2.5$`], [R`$0.6$`, R`$0.6$`]], [R`$e = \dfrac{4}{10}$.`, R`$e = \dfrac{4}{10}$.`]))
    ] },

    // ======================= WORK, ENERGY AND POWER =======================
    "fk-energy": { parts: [
      P("Gwaith ac egni", "Work and energy",
        T(R`Mae **gwaith** yn cael ei wneud pan fo grym yn symud ei bwynt gweithredu: $W = Fd\cos\theta$, lle $\theta$ yw'r ongl rhwng y grym a'r symudiad. Mae grym ar ongl sgwâr i'r symudiad (fel yr adwaith normal) yn gwneud **dim** gwaith.

**Egwyddor gwaith-egni:** mae'r gwaith a wneir gan rymoedd allanol (heblaw disgyrchiant) yn newid yr egni mecanyddol:
$$\text{EC} + \text{EP ar y dechrau} + \text{gwaith gan rymoedd gyrru} - \text{gwaith yn erbyn gwrthiant} = \text{EC} + \text{EP ar y diwedd}$$`, R`**Work** is done when a force moves its point of application: $W = Fd\cos\theta$, where $\theta$ is the angle between the force and the motion. A force at right angles to the motion (like the normal reaction) does **no** work.

**Work-energy principle:** the work done by external forces (other than gravity) changes the mechanical energy:
$$\text{KE} + \text{PE at the start} + \text{work by driving forces} - \text{work against resistance} = \text{KE} + \text{PE at the end}$$`),
        EX(R`Mae bocs $5$ kg yn cael ei dynnu o ddisymudedd $10$ m ar draws llawr llorweddol gan rym $40$ N ar $20°$ i'r llorwedd. Mae'r ffrithiant yn $25$ N. Darganfyddwch y buanedd terfynol (3 ff.y.).`, R`A $5$ kg box is pulled from rest $10$ m across a horizontal floor by a $40$ N force at $20°$ to the horizontal. Friction is $25$ N. Find the final speed (3 s.f.).`,
          [R`Gwaith gan y grym: $40 \times 10 \times \cos 20° = 375.9$ J`, R`Gwaith yn erbyn ffrithiant: $25 \times 10 = 250$ J`, R`$\tfrac{1}{2}(5)v^2 = 125.9 \Rightarrow v = 7.10$ m s$^{-1}$`],
          [R`Work by the force: $40 \times 10 \times \cos 20° = 375.9$ J`, R`Work against friction: $25 \times 10 = 250$ J`, R`$\tfrac{1}{2}(5)v^2 = 125.9 \Rightarrow v = 7.10$ m s$^{-1}$`]),
        MC(R`Mae lloeren yn symud mewn cylch o amgylch y Ddaear. Faint o waith mae disgyrchiant yn ei wneud mewn un orbit?`, R`A satellite moves in a circle around the Earth. How much work does gravity do in one orbit?`, [["Dim: mae'r grym ar ongl sgwâr i'r symudiad", "None: the force is at right angles to the motion"], ["$mgh$", "$mgh$"], ["$\\tfrac{1}{2}mv^2$", "$\\tfrac{1}{2}mv^2$"]],
          [R`$\cos 90° = 0$, felly mae'r buanedd yn aros yn gyson.`, R`$\cos 90° = 0$, so the speed stays constant.`])),
      P("Llinynnau a sbringiau elastig", "Elastic strings and springs",
        T(R`**Deddf Hooke:** $T = \dfrac{\lambda x}{l}$, lle $l$ yw'r **hyd naturiol**, $x$ yr **estyniad** (neu gywasgiad ar gyfer sbring), a $\lambda$ y **modwlws elastigedd** (N).

Mae'r gwaith i estyn yn arwynebedd o dan graff $T$–$x$ (triongl):
$$\text{EPE} = \frac{\lambda x^2}{2l}$$
**Gofal:** mae llinyn yn mynd yn **llac** pan nad yw wedi'i estyn (dim tyniant, dim EPE), ond gall sbring gael ei gywasgu.`, R`**Hooke's law:** $T = \dfrac{\lambda x}{l}$, where $l$ is the **natural length**, $x$ the **extension** (or compression for a spring), and $\lambda$ the **modulus of elasticity** (N).

The work to stretch it is the area under the $T$–$x$ graph (a triangle):
$$\text{EPE} = \frac{\lambda x^2}{2l}$$
**Careful:** a string goes **slack** when it isn't stretched (no tension, no EPE), but a spring can be compressed.`,
          { g: D({ x: [-1, 4], y: [-0.3, 4.5], lines: [[-0.6, 4.2, 1.6, 4.2, 9, "thick"], [0.5, 4.2, 0.5, 1.4, 0], AR(0.5, 1.2, 0.5, 0.2, 1), AR(0.5, 1.4, 0.5, 2.4, 2)], polys: [disc(0.5, 1.3, 0.2, 9)], txt: [[0.7, 2.6, "T = λx/l", 2, "start"], [0.7, 0.5, "mg", 1, "start"], [0.7, 3.4, ["hyd l + x", "length l + x"], 0, "start"]], cap: [R`Ecwilibriwm: $\dfrac{\lambda x}{l} = mg$.`, R`Equilibrium: $\dfrac{\lambda x}{l} = mg$.`] }) }),
        EX(R`Mae gronyn $0.5$ kg ynghlwm wrth linyn elastig (hyd naturiol $0.8$ m, $\lambda = 19.6$ N) i bwynt sefydlog $O$. Mae'n cael ei ollwng o ddisymudedd yn $O$. Darganfyddwch yr estyniad mwyaf.`, R`A $0.5$ kg particle is attached by an elastic string (natural length $0.8$ m, $\lambda = 19.6$ N) to a fixed point $O$. It is released from rest at $O$. Find the greatest extension.`,
          [R`Ar y pwynt isaf mae'n llonydd: EP a gollwyd = EPE`, R`$0.5(9.8)(0.8 + x) = \dfrac{19.6x^2}{2(0.8)} \Rightarrow 12.25x^2 - 4.9x - 3.92 = 0$`, R`$x = \dfrac{4.9 + \sqrt{24.01 + 192.08}}{24.5} = \dfrac{4.9 + 14.7}{24.5} = 0.8$ m`],
          [R`At the lowest point it is at rest: GPE lost = EPE`, R`$0.5(9.8)(0.8 + x) = \dfrac{19.6x^2}{2(0.8)} \Rightarrow 12.25x^2 - 4.9x - 3.92 = 0$`, R`$x = \dfrac{4.9 + \sqrt{24.01 + 192.08}}{24.5} = \dfrac{4.9 + 14.7}{24.5} = 0.8$ m`]),
        MC(R`Mae llinyn elastig yn cael ei estyn i ddwywaith ei hyd naturiol. Beth yw'r tyniant?`, R`An elastic string is stretched to twice its natural length. What is the tension?`, [[R`$\lambda$`, R`$\lambda$`], [R`$2\lambda$`, R`$2\lambda$`], [R`$\tfrac{1}{2}\lambda$`, R`$\tfrac{1}{2}\lambda$`]], [R`$x = l$, felly $T = \dfrac{\lambda l}{l} = \lambda$.`, R`$x = l$, so $T = \dfrac{\lambda l}{l} = \lambda$.`])),
      P("Pŵer", "Power",
        T(R`**Pŵer** yw cyfradd gwneud gwaith: $P = \dfrac{W}{t}$ (W). Ar gyfer grym gyrru $F$ ar fuanedd $v$:
$$P = Fv \qquad\Rightarrow\qquad F = \frac{P}{v}$$
Felly ar bŵer cyson, mae'r grym gyrru'n **lleihau** wrth i'r buanedd gynyddu.

- **Buanedd mwyaf:** $a = 0$, felly grym gyrru $=$ gwrthiant (+ $mg\sin\alpha$ i fyny llethr).
- **Cyflymiad:** $\dfrac{P}{v} - \text{gwrthiant} = ma$.`, R`**Power** is the rate of doing work: $P = \dfrac{W}{t}$ (W). For a driving force $F$ at speed $v$:
$$P = Fv \qquad\Rightarrow\qquad F = \frac{P}{v}$$
So at constant power, the driving force **decreases** as the speed increases.

- **Maximum speed:** $a = 0$, so driving force $=$ resistance (+ $mg\sin\alpha$ up a slope).
- **Acceleration:** $\dfrac{P}{v} - \text{resistance} = ma$.`),
        EX(R`Mae car $1000$ kg yn gyrru i fyny llethr ($\sin\alpha = \tfrac{1}{20}$) ar fuanedd cyson $15$ m s$^{-1}$. Mae'r gwrthiant yn $400$ N. Darganfyddwch y pŵer.`, R`A $1000$ kg car drives up a slope ($\sin\alpha = \tfrac{1}{20}$) at a constant $15$ m s$^{-1}$. The resistance is $400$ N. Find the power.`,
          [R`Buanedd cyson: $F = 400 + 1000(9.8)\tfrac{1}{20} = 400 + 490 = 890$ N`, R`$P = 890 \times 15 = 13350$ W $= 13.35$ kW`],
          [R`Constant speed: $F = 400 + 1000(9.8)\tfrac{1}{20} = 400 + 490 = 890$ N`, R`$P = 890 \times 15 = 13350$ W $= 13.35$ kW`]),
        MC(R`Mae injan $24$ kW yn gyrru ar $12$ m s$^{-1}$. Beth yw'r grym gyrru?`, R`A $24$ kW engine drives at $12$ m s$^{-1}$. What is the driving force?`, [[R`$2000$ N`, R`$2000$ N`], [R`$288$ N`, R`$288$ N`], [R`$2$ N`, R`$2$ N`]], [R`$\dfrac{24000}{12} = 2000$.`, R`$\dfrac{24000}{12} = 2000$.`]))
    ] },

    // ======================= HORIZONTAL CIRCLES =======================
    "fk-hcirc": { parts: [
      P("Buanedd onglaidd a chyflymiad", "Angular speed and acceleration",
        T(R`Mae gronyn sy'n symud mewn cylch radiws $r$ yn troi drwy ongl $\theta$ (radianau). Y **buanedd onglaidd** yw $\omega = \dfrac{d\theta}{dt}$, a'r buanedd yw $v = r\omega$.

Hyd yn oed ar fuanedd cyson, mae'r **cyfeiriad** yn newid, felly mae cyflymiad, tuag at y **canol**:
$$a = r\omega^2 = \frac{v^2}{r}$$
Yn ôl $F = ma$, mae angen **grym cydeffaith** $mr\omega^2$ tuag at y canol. Nid grym newydd mo hwn: rhaid iddo ddod o dyniant, ffrithiant, adwaith ac ati.`, R`A particle moving in a circle of radius $r$ turns through angle $\theta$ (radians). The **angular speed** is $\omega = \dfrac{d\theta}{dt}$, and the speed is $v = r\omega$.

Even at constant speed, the **direction** changes, so there is an acceleration, towards the **centre**:
$$a = r\omega^2 = \frac{v^2}{r}$$
By $F = ma$, a **resultant force** $mr\omega^2$ towards the centre is needed. This isn't a new force: it must come from tension, friction, reaction and so on.`),
        EX(R`Mae olwyn radiws $0.3$ m yn troi ar $45$ cylchdro y funud. Darganfyddwch $\omega$, buanedd pwynt ar yr ymyl, a'i gyflymiad.`, R`A wheel of radius $0.3$ m turns at $45$ revolutions per minute. Find $\omega$, the speed of a point on the rim, and its acceleration.`,
          [R`$\omega = \dfrac{45 \times 2\pi}{60} = 1.5\pi = 4.71$ rad s$^{-1}$`, R`$v = 0.3 \times 4.71 = 1.41$ m s$^{-1}$`, R`$a = 0.3 \times 4.71^2 = 6.66$ m s$^{-2}$ tuag at y canol`],
          [R`$\omega = \dfrac{45 \times 2\pi}{60} = 1.5\pi = 4.71$ rad s$^{-1}$`, R`$v = 0.3 \times 4.71 = 1.41$ m s$^{-1}$`, R`$a = 0.3 \times 4.71^2 = 6.66$ m s$^{-2}$ towards the centre`]),
        MC(R`Mae buanedd gronyn mewn cylch yn dyblu. Beth sy'n digwydd i'r grym mewngyrchol sydd ei angen?`, R`The speed of a particle in a circle doubles. What happens to the centripetal force needed?`, [["Mae'n cael ei luosi â $4$", "It is multiplied by $4$"], ["Mae'n dyblu", "It doubles"], ["Dim newid", "No change"]], [R`$F = \dfrac{mv^2}{r}$.`, R`$F = \dfrac{mv^2}{r}$.`])),
      P("Y pendil conigol", "The conical pendulum",
        T(R`Mae gronyn ar linyn hyd $l$ yn symud mewn cylch llorweddol, gyda'r llinyn yn gwneud ongl $\theta$ â'r fertigol. Radiws y cylch yw $r = l\sin\theta$.

Dau rym: tyniant $T$ (ar hyd y llinyn) a phwysau $mg$. Datryswch:
- **Yn fertigol** (dim cyflymiad): $T\cos\theta = mg$
- **Yn llorweddol** (tuag at y canol): $T\sin\theta = mr\omega^2 = m(l\sin\theta)\omega^2$, felly $T = ml\omega^2$.`, R`A particle on a string of length $l$ moves in a horizontal circle, with the string making angle $\theta$ with the vertical. The radius of the circle is $r = l\sin\theta$.

Two forces: tension $T$ (along the string) and weight $mg$. Resolve:
- **Vertically** (no acceleration): $T\cos\theta = mg$
- **Horizontally** (towards the centre): $T\sin\theta = mr\omega^2 = m(l\sin\theta)\omega^2$, so $T = ml\omega^2$.`,
          { g: D({ x: [-2.6, 2.8], y: [-0.4, 3.4], lines: [[-0.6, 3, 0.6, 3, 9, "thick"], [0, 3, 1.5, 0.8, 9], [0, 3, 0, 0.8, 3, "dash"], [0, 0.8, 1.5, 0.8, 3, "dash"], AR(1.5, 0.8, 1.08, 1.42, 2), AR(1.5, 0.8, 1.5, 0, 1)], par: [{ p: (t) => [1.5 * Math.cos(t), 0.8 + 0.3 * Math.sin(t)], t: [0, 2 * Math.PI], c: 0, dash: 1 }, { p: (t) => [0.5 * Math.sin(t), 3 - 0.5 * Math.cos(t)], t: [0, Math.atan2(1.5, 2.2)], c: 9 }], polys: [disc(1.5, 0.8, 0.1, 0)], txt: [[0.25, 2.25, "θ", 9, "start"], [0.95, 1.6, "T", 2, "end"], [1.62, 0.15, "mg", 1, "start"], [0.75, 0.55, "r", 3, "middle"], [0.9, 2.1, "l", 9, "start"]], cap: [R`Pendil conigol: $T$ a $mg$ yw'r unig rymoedd.`, R`Conical pendulum: $T$ and $mg$ are the only forces.`] }) }),
        EX(R`Mae gronyn $0.4$ kg ar linyn $1.5$ m yn troi fel pendil conigol gydag $\omega = 3$ rad s$^{-1}$. Darganfyddwch y tyniant a'r ongl â'r fertigol.`, R`A $0.4$ kg particle on a $1.5$ m string turns as a conical pendulum with $\omega = 3$ rad s$^{-1}$. Find the tension and the angle with the vertical.`,
          [R`$T = ml\omega^2 = 0.4 \times 1.5 \times 9 = 5.4$ N`, R`$\cos\theta = \dfrac{mg}{T} = \dfrac{3.92}{5.4} = 0.7259 \Rightarrow \theta = 43.5°$`],
          [R`$T = ml\omega^2 = 0.4 \times 1.5 \times 9 = 5.4$ N`, R`$\cos\theta = \dfrac{mg}{T} = \dfrac{3.92}{5.4} = 0.7259 \Rightarrow \theta = 43.5°$`]),
        MC(R`Mewn pendil conigol, mae $\omega$ yn cynyddu. Beth sy'n digwydd i'r ongl $\theta$?`, R`In a conical pendulum, $\omega$ increases. What happens to the angle $\theta$?`, [["Mae'n cynyddu", "It increases"], ["Mae'n lleihau", "It decreases"], ["Dim newid", "No change"]], [R`$\cos\theta = \dfrac{g}{l\omega^2}$ yn lleihau.`, R`$\cos\theta = \dfrac{g}{l\omega^2}$ decreases.`])),
      P("Troeon a thraciau ar oledd", "Bends and banked tracks",
        T(R`**Tro gwastad:** ffrithiant yw'r unig rym llorweddol, felly $\dfrac{mv^2}{r} \le \mu mg$, sy'n rhoi $v_{\max} = \sqrt{\mu gr}$ (dim dibyniaeth ar $m$).

**Trac ar oledd** ar ongl $\theta$, heb ffrithiant: mae'r adwaith $R$ yn berpendicwlar i'r trac. Datryswch yn **fertigol** a **llorweddol** (nid ar hyd y llethr):
$$R\cos\theta = mg, \qquad R\sin\theta = \frac{mv^2}{r} \qquad\Rightarrow\qquad \tan\theta = \frac{v^2}{rg}$$
Os yw'r car yn mynd yn gyflymach, mae ffrithiant yn gweithredu i lawr y llethr; os yn arafach, i fyny'r llethr.`, R`**Flat bend:** friction is the only horizontal force, so $\dfrac{mv^2}{r} \le \mu mg$, giving $v_{\max} = \sqrt{\mu gr}$ (independent of $m$).

**Banked track** at angle $\theta$, no friction: the reaction $R$ is perpendicular to the track. Resolve **vertically** and **horizontally** (not along the slope):
$$R\cos\theta = mg, \qquad R\sin\theta = \frac{mv^2}{r} \qquad\Rightarrow\qquad \tan\theta = \frac{v^2}{rg}$$
If the car goes faster, friction acts down the slope; if slower, up the slope.`,
          { g: D({ x: [-0.5, 5], y: [-0.3, 3.4], polys: [[[[0, 0], [4.5, 0], [4.5, 1.6]], 3, 0.25], disc(2.6, 1.17, 0.22, 0)], lines: [AR(2.6, 1.17, 2.04, 2.71, 2), AR(2.6, 1.17, 2.6, 0.15, 1), [2.6, 1.17, 2.6, 2.6, 3, "dash"]], par: [{ p: (t) => [0.9 * Math.cos(t), 0.9 * Math.sin(t)], t: [0, 0.342], c: 9 }], txt: [[1.05, 0.15, "θ", 9, "start"], [1.95, 2.85, "R", 2, "end"], [2.72, 0.35, "mg", 1, "start"], [4.6, 2.4, ["canol →", "centre →"], 3, "end"]], cap: [R`Trac ar oledd: mae cydran lorweddol $R$ yn darparu'r grym mewngyrchol.`, R`Banked track: the horizontal component of $R$ provides the centripetal force.`] }) }),
        EX(R`Mae trac ar oledd $15°$ gyda radiws $60$ m. Darganfyddwch y buanedd lle nad oes angen ffrithiant (3 ff.y.).`, R`A track is banked at $15°$ with radius $60$ m. Find the speed at which no friction is needed (3 s.f.).`,
          [R`$v^2 = rg\tan\theta = 60 \times 9.8 \times \tan 15° = 157.6$`, R`$v = 12.6$ m s$^{-1}$`],
          [R`$v^2 = rg\tan\theta = 60 \times 9.8 \times \tan 15° = 157.6$`, R`$v = 12.6$ m s$^{-1}$`]),
        MC(R`Ar drac ar oledd, mae car yn mynd yn **arafach** na'r buanedd dylunio. Pa ffordd mae'r ffrithiant yn gweithredu?`, R`On a banked track, a car goes **slower** than the design speed. Which way does friction act?`, [["I fyny'r llethr", "Up the slope"], ["I lawr y llethr", "Down the slope"], ["Nid oes ffrithiant", "There is no friction"]],
          [R`Heb ffrithiant byddai'n llithro i lawr tuag at y canol.`, R`Without friction it would slide down towards the centre.`]))
    ] },

    // ======================= VERTICAL CIRCLES =======================
    "fk-vcirc": { parts: [
      P("Egni a grymoedd mewn cylch fertigol", "Energy and forces in a vertical circle",
        T(R`Mewn cylch **fertigol**, mae disgyrchiant yn arafu'r gronyn wrth iddo godi, felly nid yw'r buanedd yn gyson. Dau gam ar gyfer pob cwestiwn:
1. **Egni** i ddarganfod $v$ yn y pwynt: $\tfrac{1}{2}mu^2 = \tfrac{1}{2}mv^2 + mgh$, gydag $h = r(1 - \cos\theta)$ ar ongl $\theta$ o'r gwaelod.
2. **Datrys yn rheiddiol** (tuag at y canol) ar y pwynt: $T - mg\cos\theta = \dfrac{mv^2}{r}$.

Ar y gwaelod ($\theta = 0$): $T - mg = \dfrac{mv^2}{r}$. Ar y top ($\theta = 180°$): $T + mg = \dfrac{mv^2}{r}$.`, R`In a **vertical** circle, gravity slows the particle as it rises, so the speed isn't constant. Two steps for every question:
1. **Energy** to find $v$ at the point: $\tfrac{1}{2}mu^2 = \tfrac{1}{2}mv^2 + mgh$, with $h = r(1 - \cos\theta)$ at angle $\theta$ from the bottom.
2. **Resolve radially** (towards the centre) at the point: $T - mg\cos\theta = \dfrac{mv^2}{r}$.

At the bottom ($\theta = 0$): $T - mg = \dfrac{mv^2}{r}$. At the top ($\theta = 180°$): $T + mg = \dfrac{mv^2}{r}$.`,
          { g: D({ x: [-2.6, 2.6], y: [-2.6, 2.6], par: [{ p: (t) => [1.8 * Math.cos(t), 1.8 * Math.sin(t)], t: [0, 2 * Math.PI], c: 3, dash: 1 }], lines: [[0, 0, 0, -1.8, 9], [0, 0, 0, 1.8, 9], AR(0, -1.8, 0, -1.0, 2), AR(0, -1.8, 0, -2.5, 1), AR(0, 1.8, 0, 1.0, 2), AR(0, 1.8, 0, 2.5, 1)].map((l, i) => (i >= 4 ? l : l)), polys: [disc(0, -1.8, 0.1, 0), disc(0, 1.8, 0.1, 0)], txt: [[0.15, -1.25, "T", 2, "start"], [0.15, -2.4, "mg", 1, "start"], [0.15, 1.25, "T", 2, "start"], [0.15, 2.4, "mg", 1, "start"], [0.1, 0.1, "O", 9, "start"]], cap: [R`Ar y top mae $T$ a $mg$ ill dau'n pwyntio tuag at y canol; ar y gwaelod maen nhw'n ddirgroes.`, R`At the top $T$ and $mg$ both point towards the centre; at the bottom they are opposite.`] }) }),
        EX(R`Mae gronyn $0.3$ kg ar linyn $1.2$ m. Ar y gwaelod, ei fuanedd yw $8$ m s$^{-1}$. Darganfyddwch ei fuanedd a'r tyniant pan fo'r llinyn wedi troi $60°$ o'r fertigol isaf.`, R`A $0.3$ kg particle is on a $1.2$ m string. At the bottom, its speed is $8$ m s$^{-1}$. Find its speed and the tension when the string has turned $60°$ from the downward vertical.`,
          [R`$h = 1.2(1 - \cos 60°) = 0.6$ m; $v^2 = 64 - 2(9.8)(0.6) = 52.24$, $v = 7.23$ m s$^{-1}$`, R`$T = \dfrac{0.3 \times 52.24}{1.2} + 0.3(9.8)\cos 60° = 13.06 + 1.47 = 14.5$ N`],
          [R`$h = 1.2(1 - \cos 60°) = 0.6$ m; $v^2 = 64 - 2(9.8)(0.6) = 52.24$, $v = 7.23$ m s$^{-1}$`, R`$T = \dfrac{0.3 \times 52.24}{1.2} + 0.3(9.8)\cos 60° = 13.06 + 1.47 = 14.5$ N`]),
        MC(R`Ble mae'r tyniant yn y llinyn **fwyaf**?`, R`Where is the tension in the string **greatest**?`, [["Ar y gwaelod", "At the bottom"], ["Ar y top", "At the top"], ["Pan fo'r llinyn yn llorweddol", "When the string is horizontal"]], [R`Mae $v$ yn fwyaf ac mae $T$ yn gorfod cynnal $mg$ hefyd.`, R`$v$ is greatest and $T$ must also support $mg$.`])),
      P("Cwblhau'r cylch", "Completing the circle",
        T(R`**Llinyn** (neu'r tu mewn i sffêr): gall dynnu ond nid gwthio. Os yw $T$ yn cyrraedd $0$ cyn y top, mae'r llinyn yn mynd yn llac a'r gronyn yn gadael y cylch. Amod: $T \ge 0$ ar y top:
$$mg \le \frac{mv^2}{r} \Rightarrow v^2 \ge gr \text{ ar y top} \Rightarrow u^2 \ge 5gr \text{ ar y gwaelod}$$
**Rhoden** (neu lain ar wifren): gall wthio hefyd, felly'r unig amod yw cyrraedd y top: $v > 0$ yno, h.y. $u^2 > 4gr$.`, R`**String** (or inside a sphere): it can pull but not push. If $T$ reaches $0$ before the top, the string goes slack and the particle leaves the circle. Condition: $T \ge 0$ at the top:
$$mg \le \frac{mv^2}{r} \Rightarrow v^2 \ge gr \text{ at the top} \Rightarrow u^2 \ge 5gr \text{ at the bottom}$$
**Rod** (or bead on a wire): it can push too, so the only condition is reaching the top: $v > 0$ there, i.e. $u^2 > 4gr$.`),
        EX(R`Darganfyddwch y buanedd lleiaf ar y gwaelod i gwblhau cylch fertigol radiws $0.5$ m (a) ar linyn, (b) ar rhoden ysgafn (3 ff.y.).`, R`Find the least speed at the bottom to complete a vertical circle of radius $0.5$ m (a) on a string, (b) on a light rod (3 s.f.).`,
          [R`(a) $u = \sqrt{5gr} = \sqrt{5 \times 9.8 \times 0.5} = 4.95$ m s$^{-1}$`, R`(b) $u = \sqrt{4gr} = \sqrt{19.6} = 4.43$ m s$^{-1}$`],
          [R`(a) $u = \sqrt{5gr} = \sqrt{5 \times 9.8 \times 0.5} = 4.95$ m s$^{-1}$`, R`(b) $u = \sqrt{4gr} = \sqrt{19.6} = 4.43$ m s$^{-1}$`]),
        MC(R`Mae glain yn llithro ar wifren gylchol fertigol llyfn. Beth yw'r amod i gyrraedd y top?`, R`A bead slides on a smooth vertical circular wire. What is the condition to reach the top?`, [[R`$u^2 > 4gr$`, R`$u^2 > 4gr$`], [R`$u^2 \ge 5gr$`, R`$u^2 \ge 5gr$`], [R`$u^2 > 2gr$`, R`$u^2 > 2gr$`]], [R`Gall y wifren wthio, fel rhoden.`, R`The wire can push, like a rod.`])),
      P("Gadael arwyneb", "Leaving a surface",
        T(R`Mae gronyn ar **y tu allan** i sffêr llyfn (neu arwyneb crwn) yn aros mewn cysylltiad cyhyd â bod yr adwaith $R \ge 0$. Gydag $\theta$ wedi'i fesur o'r **top**:
$$mg\cos\theta - R = \frac{mv^2}{r}$$
Mae'n **gadael** yr arwyneb pan fo $R = 0$. Defnyddiwch egni hefyd: o ddisymudedd ar y top, $v^2 = 2gr(1 - \cos\theta)$.`, R`A particle on the **outside** of a smooth sphere (or curved surface) stays in contact as long as the reaction $R \ge 0$. With $\theta$ measured from the **top**:
$$mg\cos\theta - R = \frac{mv^2}{r}$$
It **leaves** the surface when $R = 0$. Use energy too: from rest at the top, $v^2 = 2gr(1 - \cos\theta)$.`),
        EX(R`Mae gronyn yn cychwyn o ddisymudedd (bron) ar ben hemisffer llyfn. Darganfyddwch yr ongl o'r fertigol lle mae'n gadael yr arwyneb.`, R`A particle starts from (almost) rest on top of a smooth hemisphere. Find the angle from the vertical at which it leaves the surface.`,
          [R`Egni: $v^2 = 2gr(1 - \cos\theta)$`, R`$R = 0$: $mg\cos\theta = \dfrac{mv^2}{r} = 2mg(1 - \cos\theta)$`, R`$3\cos\theta = 2 \Rightarrow \cos\theta = \tfrac{2}{3} \Rightarrow \theta = 48.2°$`],
          [R`Energy: $v^2 = 2gr(1 - \cos\theta)$`, R`$R = 0$: $mg\cos\theta = \dfrac{mv^2}{r} = 2mg(1 - \cos\theta)$`, R`$3\cos\theta = 2 \Rightarrow \cos\theta = \tfrac{2}{3} \Rightarrow \theta = 48.2°$`]),
        MC(R`Ar ôl i'r gronyn adael yr arwyneb, sut mae'n symud?`, R`After the particle leaves the surface, how does it move?`, [["Fel tafl (dim ond disgyrchiant)", "As a projectile (gravity only)"], ["Mewn cylch o hyd", "Still in a circle"], ["Yn syth i lawr", "Straight down"]], [R`Dim adwaith, dim ond $mg$.`, R`No reaction, only $mg$.`]))
    ] },

    // ======================= VECTOR CALCULUS AND RELATIVE MOTION =======================
    "fk-vcalc": { parts: [
      P("Differu fectorau", "Differentiating vectors",
        T(R`Mewn Mathemateg Safon Uwch, gwelsoch $v = \dfrac{ds}{dt}$ mewn 1D. Mewn 2D neu 3D, mae safle'n **fector** sy'n dibynnu ar $t$: $\mathbf{r} = x(t)\mathbf{i} + y(t)\mathbf{j} + z(t)\mathbf{k}$. Differwch **bob cydran**:
$$\mathbf{v} = \frac{d\mathbf{r}}{dt} = \dot{x}\mathbf{i} + \dot{y}\mathbf{j} + \dot{z}\mathbf{k}, \qquad \mathbf{a} = \frac{d\mathbf{v}}{dt}$$
- Buanedd $= |\mathbf{v}|$.
- "Symud yn baralel i $\mathbf{i}$": cydran $\mathbf{j}$ y cyflymder yn $0$.
- Grym: $\mathbf{F} = m\mathbf{a}$.`, R`In A level Maths, you met $v = \dfrac{ds}{dt}$ in 1D. In 2D or 3D, position is a **vector** depending on $t$: $\mathbf{r} = x(t)\mathbf{i} + y(t)\mathbf{j} + z(t)\mathbf{k}$. Differentiate **each component**:
$$\mathbf{v} = \frac{d\mathbf{r}}{dt} = \dot{x}\mathbf{i} + \dot{y}\mathbf{j} + \dot{z}\mathbf{k}, \qquad \mathbf{a} = \frac{d\mathbf{v}}{dt}$$
- Speed $= |\mathbf{v}|$.
- "Moving parallel to $\mathbf{i}$": the $\mathbf{j}$ component of the velocity is $0$.
- Force: $\mathbf{F} = m\mathbf{a}$.`),
        EX(R`Mae $\mathbf{r} = 2t^2\mathbf{i} + (t^3 - 3t)\mathbf{j}$. Darganfyddwch pryd mae'r gronyn yn symud yn baralel i $\mathbf{i}$ ($t > 0$) a'i fuanedd bryd hynny.`, R`$\mathbf{r} = 2t^2\mathbf{i} + (t^3 - 3t)\mathbf{j}$. Find when the particle moves parallel to $\mathbf{i}$ ($t > 0$) and its speed then.`,
          [R`$\mathbf{v} = 4t\mathbf{i} + (3t^2 - 3)\mathbf{j}$`, R`$3t^2 - 3 = 0 \Rightarrow t = 1$`, R`$\mathbf{v} = 4\mathbf{i}$, buanedd $= 4$ m s$^{-1}$`],
          [R`$\mathbf{v} = 4t\mathbf{i} + (3t^2 - 3)\mathbf{j}$`, R`$3t^2 - 3 = 0 \Rightarrow t = 1$`, R`$\mathbf{v} = 4\mathbf{i}$, speed $= 4$ m s$^{-1}$`]),
        MC(R`Mae $\mathbf{r} = 5\cos t\,\mathbf{i} + 5\sin t\,\mathbf{j}$. Beth yw'r buanedd?`, R`$\mathbf{r} = 5\cos t\,\mathbf{i} + 5\sin t\,\mathbf{j}$. What is the speed?`, [[R`$5$`, R`$5$`], [R`$25$`, R`$25$`], [R`$5t$`, R`$5t$`]], [R`$\mathbf{v} = -5\sin t\,\mathbf{i} + 5\cos t\,\mathbf{j}$, $|\mathbf{v}| = 5$: mudiant crwn.`, R`$\mathbf{v} = -5\sin t\,\mathbf{i} + 5\cos t\,\mathbf{j}$, $|\mathbf{v}| = 5$: circular motion.`])),
      P("Integru fectorau", "Integrating vectors",
        T(R`I fynd o gyflymiad i gyflymder, neu o gyflymder i safle, **integrwch bob cydran** ac ychwanegwch **fector** cysonyn:
$$\mathbf{v} = \int \mathbf{a}\,dt + \mathbf{c}, \qquad \mathbf{r} = \int \mathbf{v}\,dt + \mathbf{d}$$
Defnyddiwch yr amodau cychwynnol (e.e. $\mathbf{v}$ ac $\mathbf{r}$ pan $t = 0$) i ddarganfod $\mathbf{c}$ a $\mathbf{d}$.`, R`To go from acceleration to velocity, or velocity to position, **integrate each component** and add a constant **vector**:
$$\mathbf{v} = \int \mathbf{a}\,dt + \mathbf{c}, \qquad \mathbf{r} = \int \mathbf{v}\,dt + \mathbf{d}$$
Use the initial conditions (e.g. $\mathbf{v}$ and $\mathbf{r}$ when $t = 0$) to find $\mathbf{c}$ and $\mathbf{d}$.`),
        EX(R`Mae $\mathbf{a} = (2 - 6t)\mathbf{i} + 4\mathbf{j}$. Pan $t = 0$, mae $\mathbf{v} = 3\mathbf{i}$ ac mae'r gronyn yn y tarddbwynt. Darganfyddwch ei safle pan $t = 1$.`, R`$\mathbf{a} = (2 - 6t)\mathbf{i} + 4\mathbf{j}$. When $t = 0$, $\mathbf{v} = 3\mathbf{i}$ and the particle is at the origin. Find its position when $t = 1$.`,
          [R`$\mathbf{v} = (2t - 3t^2 + 3)\mathbf{i} + 4t\mathbf{j}$`, R`$\mathbf{r} = (t^2 - t^3 + 3t)\mathbf{i} + 2t^2\mathbf{j}$ (cysonyn $\mathbf{0}$)`, R`$t = 1$: $\mathbf{r} = 3\mathbf{i} + 2\mathbf{j}$`],
          [R`$\mathbf{v} = (2t - 3t^2 + 3)\mathbf{i} + 4t\mathbf{j}$`, R`$\mathbf{r} = (t^2 - t^3 + 3t)\mathbf{i} + 2t^2\mathbf{j}$ (constant $\mathbf{0}$)`, R`$t = 1$: $\mathbf{r} = 3\mathbf{i} + 2\mathbf{j}$`]),
        MC(R`Mae $\mathbf{v} = 2\mathbf{i} + 6t\mathbf{j}$ ac $\mathbf{r} = \mathbf{j}$ pan $t = 0$. Beth yw $\mathbf{r}$?`, R`$\mathbf{v} = 2\mathbf{i} + 6t\mathbf{j}$ and $\mathbf{r} = \mathbf{j}$ when $t = 0$. What is $\mathbf{r}$?`, [[R`$2t\mathbf{i} + (3t^2 + 1)\mathbf{j}$`, R`$2t\mathbf{i} + (3t^2 + 1)\mathbf{j}$`], [R`$2t\mathbf{i} + 3t^2\mathbf{j}$`, R`$2t\mathbf{i} + 3t^2\mathbf{j}$`], [R`$6\mathbf{j}$`, R`$6\mathbf{j}$`]], [R`Integru, yna $\mathbf{d} = \mathbf{j}$.`, R`Integrate, then $\mathbf{d} = \mathbf{j}$.`])),
      P("Mudiant cymharol ac agosrwydd agosaf", "Relative motion and closest approach",
        T(R`Mae **safle $B$ o'i gymharu ag $A$** yn $\,{}_B\mathbf{r}_A = \mathbf{r}_B - \mathbf{r}_A$ (y fector o $A$ i $B$), a'r **cyflymder cymharol** yn $\,{}_B\mathbf{v}_A = \mathbf{v}_B - \mathbf{v}_A$. I rywun ar $A$, mae $B$ yn ymddangos yn symud gyda $\,{}_B\mathbf{v}_A$.

**Agosrwydd agosaf:**
1. Ysgrifennwch $\,{}_B\mathbf{r}_A$ yn nhermau $t$.
2. $d^2 = |{}_B\mathbf{r}_A|^2$: cwadratig yn $t$.
3. Isafwch: $\dfrac{d}{dt}(d^2) = 0$ (neu cwblhewch y sgwâr).
4. Rhowch y $t$ hwnnw yn $d$.`, R`The **position of $B$ relative to $A$** is $\,{}_B\mathbf{r}_A = \mathbf{r}_B - \mathbf{r}_A$ (the vector from $A$ to $B$), and the **relative velocity** is $\,{}_B\mathbf{v}_A = \mathbf{v}_B - \mathbf{v}_A$. To someone on $A$, $B$ appears to move with $\,{}_B\mathbf{v}_A$.

**Closest approach:**
1. Write $\,{}_B\mathbf{r}_A$ in terms of $t$.
2. $d^2 = |{}_B\mathbf{r}_A|^2$: a quadratic in $t$.
3. Minimise: $\dfrac{d}{dt}(d^2) = 0$ (or complete the square).
4. Put that $t$ into $d$.`),
        EX(R`Mae llong $A$ yn y tarddbwynt gyda chyflymder $(4\mathbf{i} + 3\mathbf{j})$ km h$^{-1}$; mae llong $B$ yn $(20\mathbf{i} + 5\mathbf{j})$ km gyda chyflymder $(-2\mathbf{i} + 4\mathbf{j})$ km h$^{-1}$. Darganfyddwch y pellter lleiaf rhyngddynt a phryd mae'n digwydd (3 ff.y.).`, R`Ship $A$ is at the origin with velocity $(4\mathbf{i} + 3\mathbf{j})$ km h$^{-1}$; ship $B$ is at $(20\mathbf{i} + 5\mathbf{j})$ km with velocity $(-2\mathbf{i} + 4\mathbf{j})$ km h$^{-1}$. Find the least distance between them and when it happens (3 s.f.).`,
          [R`$\,{}_B\mathbf{r}_A = (20 - 6t)\mathbf{i} + (5 + t)\mathbf{j}$`, R`$d^2 = (20 - 6t)^2 + (5 + t)^2 = 37t^2 - 230t + 425$`, R`$74t - 230 = 0 \Rightarrow t = 3.11$ h`, R`$d^2 = 425 - \dfrac{230^2}{148} = 67.6 \Rightarrow d = 8.22$ km`],
          [R`$\,{}_B\mathbf{r}_A = (20 - 6t)\mathbf{i} + (5 + t)\mathbf{j}$`, R`$d^2 = (20 - 6t)^2 + (5 + t)^2 = 37t^2 - 230t + 425$`, R`$74t - 230 = 0 \Rightarrow t = 3.11$ h`, R`$d^2 = 425 - \dfrac{230^2}{148} = 67.6 \Rightarrow d = 8.22$ km`],
          AX({ x: [-2, 30], y: [-2, 26], xt: 5, yt: 5, equal: 1, xl: "km", yl: "km", lines: [[0, 0, 4 * 5, 3 * 5, 0, "dash"], [20, 5, 20 - 2 * 5, 5 + 4 * 5, 1, "dash"], [4 * 3.108, 3 * 3.108, 20 - 2 * 3.108, 5 + 4 * 3.108, 9]], pts: [[0, 0, "A (t = 0)", 0], [20, 5, "B (t = 0)", 1], [4 * 3.108, 3 * 3.108, "", 0], [20 - 2 * 3.108, 5 + 4 * 3.108, "", 1]], txt: [[11, 14.5, "d = 8.22", 9, "end"]], cap: [R`Llwybrau'r ddwy long; y llinell ddu yw'r pellter lleiaf, pan $t = 3.11$.`, R`The two ships' paths; the black line is the least distance, when $t = 3.11$.`] })),
        MC(R`Mae $\,{}_B\mathbf{r}_A = (3 - t)\mathbf{i} + (4 - 2t)\mathbf{j}$. A ydynt yn gwrthdaro?`, R`$\,{}_B\mathbf{r}_A = (3 - t)\mathbf{i} + (4 - 2t)\mathbf{j}$. Do they collide?`, [["Nac ydynt: mae $\\mathbf{i}$ yn sero pan $t = 3$ ond $\\mathbf{j}$ pan $t = 2$", "No: $\\mathbf{i}$ is zero when $t = 3$ but $\\mathbf{j}$ when $t = 2$"], ["Ydynt, pan $t = 2$", "Yes, when $t = 2$"], ["Ydynt, pan $t = 3$", "Yes, when $t = 3$"]],
          [R`Rhaid i'r ddwy gydran fod yn sero ar yr un amser.`, R`Both components must be zero at the same time.`]))
    ] }
  });
})();
