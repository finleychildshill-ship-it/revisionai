// WJEC A level Physics: AS Unit 1 Motion, Energy and Matter. g = 9.81 m s^-2.
// Questions may include a diagram (g: plot spec). Welsh is a first draft: check before sharing widely.
(window.UNITS = window.UNITS || []).push({
  id: "p1", subj: "physics", as: true, cy: "UG Uned 1: Mudiant, Egni a Mater", en: "AS Unit 1: Motion, Energy and Matter", short: { cy: "Uned 1", en: "Unit 1" }, colour: "#0369a1",
  topics: [
    {
      id: "p-basic", cy: "Ffiseg sylfaenol", en: "Basic physics",
      n: [
        [R`**Unedau sylfaenol SI (saith):** kg, m, s, A, mol, K, cd. Gwiriwch fod hafaliad yn **homogenaidd**: yr un unedau ar y ddwy ochr.`, R`**SI base units (seven):** kg, m, s, A, mol, K, cd. Check an equation is **homogeneous**: the same units on both sides.`],
        [R`**Sgalar:** maint yn unig (màs, egni, buanedd). **Fector:** maint a chyfeiriad (grym, cyflymder, momentwm). Cydrannu: $F\cos\theta$ a $F\sin\theta$.`, R`**Scalar:** size only (mass, energy, speed). **Vector:** size and direction (force, velocity, momentum). Resolving: $F\cos\theta$ and $F\sin\theta$.`],
        [R`**Dwysedd** $\rho = \dfrac{m}{V}$. **Egwyddor momentau:** mewn cydbwysedd, momentau clocwedd = momentau gwrthglocwedd. **Craidd disgyrchiant:** lle mae'r pwysau i'w weld yn gweithredu.`, R`**Density** $\rho = \dfrac{m}{V}$. **Principle of moments:** in equilibrium, clockwise moments = anticlockwise moments. **Centre of gravity:** where the weight appears to act.`]
      ],
      q: [
        { id: "pq-bas-1", m: 2, q: [R`Mae gan floc fàs $0.20$ kg a chyfaint $2.5 \times 10^{-5}$ m$^3$. Darganfyddwch ei ddwysedd.`, R`A block has mass $0.20$ kg and volume $2.5 \times 10^{-5}$ m$^3$. Find its density.`], a: [["$\rho$ / kg m$^{-3}$", 8000, 1]],
          h: R`$\rho = \dfrac{m}{V}$`, s: [R`$\rho = \dfrac{0.20}{2.5 \times 10^{-5}} = 8000$ kg m$^{-3}$`] },
        { id: "pq-bas-2", m: 3, q: [R`Mae riwl fetr unffurf wedi'i chydbwyso ar ei chanol (marc $50$ cm). Mae pwysau $2.0$ N ar y marc $20$ cm. Ble mae'n rhaid gosod pwysau $3.0$ N i'w chydbwyso? Rhowch y marc mewn cm.`, R`A uniform metre rule is balanced at its centre (the $50$ cm mark). A $2.0$ N weight hangs at the $20$ cm mark. Where must a $3.0$ N weight hang to balance it? Give the mark in cm.`],
          g: { x: [-5, 105], y: [-30, 40], axes: 0, lines: [[0, 0, 100, 0, 9, "thick"], [20, 0, 20, -22, 1, "arrow"], [70, 0, 70, -22, 2, "arrow"]], polys: [[[[50, -2], [46, -14], [54, -14]], 3, 0.7]], txt: [[20, -27, "2.0 N", 1], [70, -27, "3.0 N ?", 2], [50, 10, "50 cm", 3], [20, 10, "20 cm", 3], [0, 10, "0", 3], [100, 10, "100", 3]] },
          a: [["cm", 70, 0.5]], h: [R`Momentau o amgylch y colyn: $2.0 \times 0.30 = 3.0 \times d$`, R`Moments about the pivot: $2.0 \times 0.30 = 3.0 \times d$`],
          s: [[R`$2.0 \times 0.30 = 3.0d \Rightarrow d = 0.20$ m`, R`Ar yr ochr arall i'r colyn: $50 + 20 = 70$ cm`], [R`$2.0 \times 0.30 = 3.0d \Rightarrow d = 0.20$ m`, R`On the other side of the pivot: $50 + 20 = 70$ cm`]] },
        { id: "pq-bas-3", m: 2, q: [R`Mae grym $50$ N yn gweithredu ar $30°$ uwchben y llorwedd. Darganfyddwch y cydrannau llorweddol a fertigol (1 lle degol).`, R`A $50$ N force acts at $30°$ above the horizontal. Find the horizontal and vertical components (1 decimal place).`], a: [["Llorweddol|Horizontal", 43.3, 0.05], ["Fertigol|Vertical", 25, 0.05]],
          h: R`$50\cos 30°$, $50\sin 30°$`, s: [R`$50\cos 30° = 43.3$ N`, R`$50\sin 30° = 25.0$ N`] },
        { id: "pq-bas-4", m: 1, q: [R`Pa un sy'n uned sylfaenol SI?`, R`Which is an SI base unit?`], o: [["ampère (A)", "ampere (A)"], ["newton (N)", "newton (N)"], ["joule (J)", "joule (J)"], ["folt (V)", "volt (V)"]], k: 0,
          h: [R`Mae'r lleill yn deillio o kg, m, s, A.`, R`The others are derived from kg, m, s, A.`], s: [[R`Yr ampère. Mae N, J a V i gyd yn unedau deilliedig.`], [R`The ampere. N, J and V are all derived units.`]] },
        { id: "pq-bas-5", m: 1, q: [R`Pa un sy'n fector?`, R`Which is a vector?`], o: [["Momentwm", "Momentum"], ["Buanedd", "Speed"], ["Màs", "Mass"], ["Egni", "Energy"]], k: 0,
          h: [R`Oes ganddo gyfeiriad?`, R`Does it have a direction?`], s: [[R`Momentwm $= mv$, ac mae gan gyflymder gyfeiriad.`], [R`Momentum $= mv$, and velocity has a direction.`]] }
      ],
      c: [["Dwysedd", "Density", R`$\rho = \dfrac{m}{V}$`, R`$\rho = \dfrac{m}{V}$`], ["Egwyddor momentau", "Principle of moments", "Momentau clocwedd = gwrthglocwedd", "Clockwise moments = anticlockwise moments"], ["Unedau sylfaenol SI", "SI base units", "kg, m, s, A, mol, K", "kg, m, s, A, mol, K"]]
    },
    {
      id: "p-kin", cy: "Cinemateg", en: "Kinematics",
      n: [
        [R`**Dadleoliad** (fector) yn erbyn **pellter** (sgalar); **cyflymder** yn erbyn **buanedd**. Cyflymiad $a = \dfrac{\Delta v}{\Delta t}$.`, R`**Displacement** (vector) vs **distance** (scalar); **velocity** vs **speed**. Acceleration $a = \dfrac{\Delta v}{\Delta t}$.`],
        [R`Cyflymiad unffurf: $v = u + at$, $\;x = ut + \tfrac{1}{2}at^2$, $\;v^2 = u^2 + 2ax$, $\;x = \tfrac{1}{2}(u + v)t$. Cwymp rhydd: $a = g = 9.81$ m s$^{-2}$.`, R`Uniform acceleration: $v = u + at$, $\;x = ut + \tfrac{1}{2}at^2$, $\;v^2 = u^2 + 2ax$, $\;x = \tfrac{1}{2}(u + v)t$. Free fall: $a = g = 9.81$ m s$^{-2}$.`],
        [R`Graff $v$–$t$: graddiant = cyflymiad, arwynebedd = dadleoliad. Mae mudiant llorweddol a fertigol taflegryn yn **annibynnol**. **Cyflymder terfynol:** llusg = pwysau.`, R`$v$–$t$ graph: gradient = acceleration, area = displacement. A projectile's horizontal and vertical motion are **independent**. **Terminal velocity:** drag = weight.`]
      ],
      q: [
        { id: "pq-kin-1", m: 2, q: [R`Mae car yn cyflymu'n unffurf o ddisymudedd i $20$ m s$^{-1}$ mewn $8.0$ s. Darganfyddwch y cyflymiad a'r pellter.`, R`A car accelerates uniformly from rest to $20$ m s$^{-1}$ in $8.0$ s. Find the acceleration and the distance.`], a: [["$a$ / m s$^{-2}$", 2.5, 0.01], ["$x$ / m", 80, 0.1]],
          h: R`$a = \dfrac{v - u}{t}$`, s: [R`$a = \dfrac{20}{8.0} = 2.5$ m s$^{-2}$`, R`$x = \tfrac{1}{2}(0 + 20)(8.0) = 80$ m`] },
        { id: "pq-kin-2", m: 3, q: [R`Mae pêl yn cael ei gollwng o ddisymudedd. Darganfyddwch ei chyflymder a'r pellter mae wedi'i gwympo ar ôl $1.5$ s (2 le degol).`, R`A ball is dropped from rest. Find its velocity and the distance fallen after $1.5$ s (2 decimal places).`], a: [["$v$ / m s$^{-1}$", 14.72, 0.01], ["$x$ / m", 11.04, 0.01]],
          h: R`$u = 0$, $a = 9.81$`, s: [R`$v = 9.81 \times 1.5 = 14.72$ m s$^{-1}$`, R`$x = \tfrac{1}{2}(9.81)(1.5)^2 = 11.04$ m`] },
        { id: "pq-kin-3", m: 4, q: [R`Mae pêl yn rholio oddi ar fwrdd $1.20$ m o uchder ar $3.0$ m s$^{-1}$. Darganfyddwch yr amser i daro'r llawr a'r pellter llorweddol (2 le degol).`, R`A ball rolls off a $1.20$ m high table at $3.0$ m s$^{-1}$. Find the time to hit the floor and the horizontal distance (2 decimal places).`],
          g: { x: [-0.3, 2], y: [-0.1, 1.5], equal: 1, axes: 0, polys: [[[[-0.3, 1.2], [0, 1.2], [0, 0], [-0.3, 0]], 3, 0.25]], fns: [{ f: (x) => 1.2 - 9.81 * x * x / 18, from: 0, to: 1.484, dash: 1 }], lines: [[-0.3, 0, 2, 0, 9], [0, 1.2, 0.45, 1.2, 1, "arrow"]], txt: [[0.25, 1.32, "3.0 m/s", 1], [-0.15, 0.6, "1.20 m", 3], [1.48, 0.1, "?", 2]] },
          a: [["$t$ / s", 0.49, 0.005], ["$x$ / m", 1.48, 0.005]],
          h: [R`Fertigol: $1.20 = \tfrac{1}{2}(9.81)t^2$. Llorweddol: $x = 3.0t$.`, R`Vertical: $1.20 = \tfrac{1}{2}(9.81)t^2$. Horizontal: $x = 3.0t$.`], s: [R`$t = \sqrt{\dfrac{2 \times 1.20}{9.81}} = 0.49$ s`, R`$x = 3.0 \times 0.4946 = 1.48$ m`] },
        { id: "pq-kin-4", m: 2, q: [R`Mae'r graff yn dangos mudiant beic. Darganfyddwch y pellter a deithiwyd mewn $10$ s.`, R`The graph shows a bike's motion. Find the distance travelled in $10$ s.`],
          g: { x: [0, 11], y: [0, 12], xt: 2, yt: 2, polys: [[[[0, 0], [4, 10], [10, 10], [10, 0]], 0, 0.15]], fns: [{ f: (t) => t < 4 ? 2.5 * t : 10, to: 10 }], txt: [[10.6, 0.6, "t/s", 3], [0.9, 11.2, "v / m s⁻¹", 3]] },
          a: [["m", 80, 0.1]], h: [R`Arwynebedd o dan y graff.`, R`Area under the graph.`], s: [R`$\tfrac{1}{2}(4)(10) + 6 \times 10 = 20 + 60 = 80$ m`] },
        { id: "pq-kin-5", m: 1, q: [R`Pryd mae parasiwtydd yn cyrraedd cyflymder terfynol?`, R`When does a skydiver reach terminal velocity?`], o: [["Pan fo'r llusg yn hafal i'r pwysau", "When drag equals weight"], ["Pan fo'r pwysau'n sero", "When weight is zero"], ["Pan fo'r cyflymiad yn $g$", "When acceleration is $g$"]], k: 0,
          h: [R`Grym cydeffaith sero → cyflymiad sero.`, R`Zero resultant force → zero acceleration.`], s: [[R`Llusg = pwysau, felly grym cydeffaith sero a buanedd cyson.`], [R`Drag = weight, so zero resultant force and constant speed.`]] }
      ],
      c: [["suvat heb $t$", "suvat without $t$", R`$v^2 = u^2 + 2ax$`, R`$v^2 = u^2 + 2ax$`], ["Arwynebedd graff $v$–$t$", "Area under $v$–$t$", "Dadleoliad", "Displacement"], ["Taflegrau", "Projectiles", "Llorweddol a fertigol yn annibynnol", "Horizontal and vertical are independent"]]
    },
    {
      id: "p-dyn", cy: "Dynameg", en: "Dynamics",
      n: [
        [R`**Ail ddeddf Newton:** $\sum F = ma$, neu'n fwy cyffredinol, grym = cyfradd newid momentwm: $F = \dfrac{\Delta p}{\Delta t}$. Lluniwch **ddiagram corff rhydd**.`, R`**Newton's second law:** $\sum F = ma$, or more generally, force = rate of change of momentum: $F = \dfrac{\Delta p}{\Delta t}$. Draw a **free-body diagram**.`],
        [R`**Trydedd ddeddf:** os yw A yn gwthio B, mae B yn gwthio A gyda grym hafal a dirgroes, **o'r un math**.`, R`**Third law:** if A pushes B, B pushes A with an equal and opposite force, **of the same type**.`],
        [R`**Momentwm** $p = mv$ wedi'i gadw mewn gwrthdrawiad. **Elastig:** egni cinetig wedi'i gadw hefyd. **Anelastig:** rhywfaint o egni cinetig yn cael ei drosglwyddo i ffurfiau eraill (cyfanswm yr egni wedi'i gadw). Mae momentwm wedi'i gadw mewn system gaeedig.`, R`**Momentum** $p = mv$ is conserved in a collision. **Elastic:** kinetic energy is also conserved. **Inelastic:** kinetic energy is lost.`]
      ],
      q: [
        { id: "pq-dyn-1", m: 1, q: [R`Darganfyddwch y grym cydeffaith ar gar $1500$ kg sy'n cyflymu ar $3.0$ m s$^{-2}$.`, R`Find the resultant force on a $1500$ kg car accelerating at $3.0$ m s$^{-2}$.`], a: [["N", 4500, 0.5]],
          h: R`$F = ma$`, s: [R`$1500 \times 3.0 = 4500$ N`] },
        { id: "pq-dyn-2", m: 3, q: [R`Mae troli $2.0$ kg ar $3.0$ m s$^{-1}$ yn taro troli $1.0$ kg llonydd ac maen nhw'n glynu. Darganfyddwch eu cyflymder ar ôl y gwrthdrawiad.`, R`A $2.0$ kg trolley at $3.0$ m s$^{-1}$ hits a stationary $1.0$ kg trolley and they stick together. Find their velocity after the collision.`],
          g: { x: [0, 10], y: [0, 3], equal: 1, axes: 0, polys: [[[[1, 0.3], [3, 0.3], [3, 1.5], [1, 1.5]], 0, 0.5], [[[6, 0.3], [7.4, 0.3], [7.4, 1.3], [6, 1.3]], 2, 0.5]], lines: [[0, 0.3, 10, 0.3, 9], [3.2, 0.9, 5, 0.9, 1, "arrow"]], txt: [[2, 2.0, "2.0 kg", 0], [6.7, 1.8, "1.0 kg", 2], [4.1, 1.4, "3.0 m/s", 1]] },
          a: [["m s$^{-1}$", 2, 0.01]], h: [R`Momentwm cyn = momentwm ar ôl.`, R`Momentum before = momentum after.`], s: [R`$2.0 \times 3.0 = (2.0 + 1.0)v$`, R`$v = 2.0$ m s$^{-1}$`] },
        { id: "pq-dyn-3", m: 2, q: [R`Yn y gwrthdrawiad uchod, a yw'n elastig?`, R`In the collision above, is it elastic?`], o: [["Nac ydy: mae egni cinetig yn mynd o $9.0$ J i $6.0$ J", "No: kinetic energy goes from $9.0$ J to $6.0$ J"], ["Ydy: mae momentwm wedi'i gadw", "Yes: momentum is conserved"], ["Ydy: does dim grym allanol", "Yes: there is no external force"]], k: 0,
          h: [R`Cymharwch $\tfrac{1}{2}mv^2$ cyn ac ar ôl.`, R`Compare $\tfrac{1}{2}mv^2$ before and after.`], s: [[R`Cyn: $\tfrac{1}{2}(2.0)(3.0)^2 = 9.0$ J. Ar ôl: $\tfrac{1}{2}(3.0)(2.0)^2 = 6.0$ J. Mae $3.0$ J o egni cinetig wedi'i drosglwyddo i ffurfiau eraill: anelastig. Mae momentwm wedi'i gadw oherwydd bod y system yn gaeedig.`], [R`Before: $\tfrac{1}{2}(2.0)(3.0)^2 = 9.0$ J. After: $\tfrac{1}{2}(3.0)(2.0)^2 = 6.0$ J. 3.0 J of kinetic energy is transferred to other forms (total energy is conserved): inelastic. Momentum is conserved because the system is closed.`]] },
        { id: "pq-dyn-4", m: 3, q: [R`Mae pêl $0.15$ kg yn taro wal ar $20$ m s$^{-1}$ ac yn bownsio'n ôl ar $15$ m s$^{-1}$. Y cyswllt yw $0.050$ s. Darganfyddwch y grym cymedrig.`, R`A $0.15$ kg ball hits a wall at $20$ m s$^{-1}$ and rebounds at $15$ m s$^{-1}$. Contact lasts $0.050$ s. Find the mean force.`], a: [["N", 105, 0.5]],
          h: [R`Gofal gyda'r arwyddion: $\Delta v = 15 - (-20)$.`, R`Careful with signs: $\Delta v = 15 - (-20)$.`], s: [R`$\Delta p = 0.15 \times 35 = 5.25$ kg m s$^{-1}$`, R`$F = \dfrac{5.25}{0.050} = 105$ N`] },
        { id: "pq-dyn-5", m: 1, q: [R`Mae'r Ddaear yn tynnu llyfr i lawr gyda grym $5$ N. Beth yw pâr trydedd ddeddf Newton?`, R`The Earth pulls a book down with a $5$ N force. What is the Newton's third law pair?`], o: [["Mae'r llyfr yn tynnu'r Ddaear i fyny gyda $5$ N", "The book pulls the Earth up with $5$ N"], ["Mae'r bwrdd yn gwthio'r llyfr i fyny gyda $5$ N", "The table pushes the book up with $5$ N"], ["Does dim pâr", "There is no pair"]], k: 0,
          h: [R`Yr un math o rym, ar y gwrthrych arall.`, R`Same type of force, on the other object.`], s: [[R`Disgyrchiant ar y Ddaear oherwydd y llyfr. Mae grym y bwrdd ar yr un gwrthrych, felly nid dyna'r pâr.`], [R`Gravity on the Earth due to the book. The table's force acts on the same object, so it isn't the pair.`]] }
      ],
      c: [["Momentwm", "Momentum", R`$p = mv$ (kg m s$^{-1}$)`, R`$p = mv$ (kg m s$^{-1}$)`], ["Grym", "Force", R`$F = \dfrac{\Delta p}{\Delta t}$`, R`$F = \dfrac{\Delta p}{\Delta t}$`], ["Gwrthdrawiad elastig", "Elastic collision", "Egni cinetig wedi'i gadw", "Kinetic energy conserved"]]
    },
    {
      id: "p-energy", cy: "Cysyniadau egni", en: "Energy concepts",
      n: [
        [R`**Gwaith** $W = Fx\cos\theta$. **Egni potensial disgyrchiant** $\Delta E_p = mg\Delta h$. **Egni cinetig** $E_k = \tfrac{1}{2}mv^2$. **Egni potensial elastig** $\tfrac{1}{2}kx^2$.`, R`**Work** $W = Fx\cos\theta$. **Gravitational potential energy** $\Delta E_p = mg\Delta h$. **Kinetic energy** $E_k = \tfrac{1}{2}mv^2$. **Elastic potential energy** $\tfrac{1}{2}kx^2$.`],
        [R`Gwaith a wneir = newid egni. Egni wedi'i gadw: cyfanswm yr egni cyn = cyfanswm ar ôl (gan gynnwys egni a gollir fel gwres).`, R`Work done = energy change. Energy is conserved: total before = total after (including energy lost as heat).`],
        [R`**Pŵer** $P = \dfrac{W}{t} = Fv$. **Effeithlonrwydd** $= \dfrac{\text{egni defnyddiol allan}}{\text{egni i mewn}} \times 100\%$.`, R`**Power** $P = \dfrac{W}{t} = Fv$. **Efficiency** $= \dfrac{\text{useful energy out}}{\text{energy in}} \times 100\%$.`]
      ],
      q: [
        { id: "pq-en-1", m: 1, q: [R`Darganfyddwch egni cinetig pêl $0.50$ kg sy'n symud ar $12$ m s$^{-1}$.`, R`Find the kinetic energy of a $0.50$ kg ball moving at $12$ m s$^{-1}$.`], a: [["J", 36, 0.01]], h: R`$\tfrac{1}{2}mv^2$`, s: [R`$\tfrac{1}{2}(0.50)(144) = 36$ J`] },
        { id: "pq-en-2", m: 2, q: [R`Mae carreg yn cwympo $5.0$ m o ddisymudedd. Gan anwybyddu gwrthiant aer, darganfyddwch ei buanedd (2 le degol).`, R`A stone falls $5.0$ m from rest. Ignoring air resistance, find its speed (2 decimal places).`], a: [["m s$^{-1}$", 9.90, 0.005]],
          h: R`$mgh = \tfrac{1}{2}mv^2$`, s: [R`$v = \sqrt{2gh} = \sqrt{2 \times 9.81 \times 5.0} = 9.90$ m s$^{-1}$`] },
        { id: "pq-en-3", m: 2, q: [R`Mae grym $40$ N ar $60°$ i'r llorwedd yn tynnu bocs $10$ m ar hyd y llawr. Darganfyddwch y gwaith a wneir.`, R`A $40$ N force at $60°$ to the horizontal pulls a box $10$ m along the floor. Find the work done.`], a: [["J", 200, 0.1]],
          h: R`$W = Fx\cos\theta$`, s: [R`$40 \times 10 \times \cos 60° = 200$ J`] },
        { id: "pq-en-4", m: 3, q: [R`Mae modur yn codi màs $20$ kg drwy $3.0$ m mewn $4.0$ s. Darganfyddwch y pŵer defnyddiol (i'r wat agosaf).`, R`A motor lifts a $20$ kg mass through $3.0$ m in $4.0$ s. Find the useful power (to the nearest watt).`], a: [["W", 147, 0.5]],
          h: R`$P = \dfrac{mgh}{t}$`, s: [R`$mgh = 20 \times 9.81 \times 3.0 = 588.6$ J`, R`$P = \dfrac{588.6}{4.0} = 147$ W`] },
        { id: "pq-en-5", m: 2, q: [R`Mae sbring gyda $k = 200$ N m$^{-1}$ yn cael ei ymestyn $5.0$ cm. Darganfyddwch yr egni potensial elastig.`, R`A spring with $k = 200$ N m$^{-1}$ is stretched by $5.0$ cm. Find the elastic potential energy.`], a: [["J", 0.25, 0.001]],
          h: [R`Trowch cm yn m.`, R`Convert cm to m.`], s: [R`$\tfrac{1}{2}(200)(0.050)^2 = 0.25$ J`] }
      ],
      c: [["Gwaith", "Work", R`$W = Fx\cos\theta$`, R`$W = Fx\cos\theta$`], ["Pŵer", "Power", R`$P = \dfrac{W}{t} = Fv$`, R`$P = \dfrac{W}{t} = Fv$`], ["Egni potensial elastig", "Elastic potential energy", R`$\tfrac{1}{2}kx^2 = \tfrac{1}{2}Fx$`, R`$\tfrac{1}{2}kx^2 = \tfrac{1}{2}Fx$`]]
    },
    {
      id: "p-solids", cy: "Solidau dan straen", en: "Solids under stress",
      n: [
        [R`**Deddf Hooke:** $F = kx$ hyd at y terfan cyfrannedd. **Straen** $\sigma = \dfrac{F}{A}$ (Pa), **straen tynnol** $\varepsilon = \dfrac{\Delta l}{l}$ (dim uned).`, R`**Hooke's law:** $F = kx$ up to the limit of proportionality. **Stress** $\sigma = \dfrac{F}{A}$ (Pa), **strain** $\varepsilon = \dfrac{\Delta l}{l}$ (no unit).`],
        [R`**Modwlws Young** $E = \dfrac{\sigma}{\varepsilon}$. **Egni straen** $= \tfrac{1}{2}Fx$ = arwynebedd o dan graff grym–estyniad.`, R`**Young modulus** $E = \dfrac{\sigma}{\varepsilon}$. **Strain energy** $= \tfrac{1}{2}Fx$ = area under the force–extension graph.`],
        [R`**Metelau:** grisialog, hydwyth (anffurfiad plastig drwy **ddadleoliadau**). **Brau** (gwydr): dim anffurfiad plastig, craciau'n lledu. **Rwber:** polymer, dolen **hysteresis**: egni wedi'i golli fel gwres.`, R`**Metals:** crystalline, ductile (plastic deformation by **dislocations**). **Brittle** (glass): no plastic deformation, cracks spread. **Rubber:** polymer, **hysteresis** loop: energy lost as heat.`]
      ],
      q: [
        { id: "pq-sol-1", m: 2, q: [R`Mae grym $200$ N yn gweithredu ar wifren gydag arwynebedd trawstoriad $1.0 \times 10^{-6}$ m$^2$. Darganfyddwch y straen.`, R`A $200$ N force acts on a wire with cross-sectional area $1.0 \times 10^{-6}$ m$^2$. Find the stress.`], a: [["Pa", 2e8, 1e5]],
          h: R`$\sigma = \dfrac{F}{A}$`, s: [R`$\dfrac{200}{1.0 \times 10^{-6}} = 2.0 \times 10^8$ Pa`] },
        { id: "pq-sol-2", m: 4, q: [R`Mae gwifren $1.50$ m o hyd ac arwynebedd $2.0 \times 10^{-7}$ m$^2$ yn ymestyn $1.5$ mm o dan lwyth $50$ N. Darganfyddwch y modwlws Young.`, R`A wire $1.50$ m long with area $2.0 \times 10^{-7}$ m$^2$ extends by $1.5$ mm under a $50$ N load. Find the Young modulus.`], a: [["Pa", 2.5e11, 1e9]],
          h: R`$E = \dfrac{F/A}{\Delta l / l}$`, s: [R`$\sigma = \dfrac{50}{2.0 \times 10^{-7}} = 2.5 \times 10^8$ Pa`, R`$\varepsilon = \dfrac{1.5 \times 10^{-3}}{1.50} = 1.0 \times 10^{-3}$`, R`$E = 2.5 \times 10^{11}$ Pa`] },
        { id: "pq-sol-3", m: 2, q: [R`Ar gyfer y wifren uchod, darganfyddwch yr egni straen sydd wedi'i storio.`, R`For the wire above, find the strain energy stored.`], a: [["J", 0.0375, 0.0001]],
          h: R`$\tfrac{1}{2}Fx$`, s: [R`$\tfrac{1}{2}(50)(1.5 \times 10^{-3}) = 0.0375$ J`] },
        { id: "pq-sol-4", m: 1, q: [R`Mae llwytho a dadlwytho rwber yn rhoi dolen ar y graff grym–estyniad. Beth mae arwynebedd y ddolen yn ei gynrychioli?`, R`Loading and unloading rubber gives a loop on the force–extension graph. What does the area of the loop represent?`], o: [["Egni wedi'i drosglwyddo'n wres", "Energy transferred as heat"], ["Egni wedi'i storio yn y rwber", "Energy stored in the rubber"], ["Modwlws Young", "The Young modulus"]], k: 0,
          h: [R`Hysteresis.`, R`Hysteresis.`], s: [[R`Mae llai o egni'n dod allan wrth ddadlwytho nag a aeth i mewn: mae'r gwahaniaeth yn wres.`], [R`Less energy comes out on unloading than went in: the difference is heat.`]] }
      ],
      c: [["Straen", "Stress", R`$\sigma = \dfrac{F}{A}$`, R`$\sigma = \dfrac{F}{A}$`], ["Straen tynnol", "Strain", R`$\varepsilon = \dfrac{\Delta l}{l}$`, R`$\varepsilon = \dfrac{\Delta l}{l}$`], ["Modwlws Young", "Young modulus", R`$E = \dfrac{\sigma}{\varepsilon}$`, R`$E = \dfrac{\sigma}{\varepsilon}$`]]
    },
    {
      id: "p-stars", cy: "Defnyddio pelydriad i ymchwilio i sêr", en: "Using radiation to investigate stars",
      n: [
        [R`**Pelydrydd cyrff du:** yn amsugno pob pelydriad ac yn allyrru sbectrwm di-dor sy'n dibynnu ar y tymheredd yn unig.`, R`**Black body:** absorbs all radiation and emits a continuous spectrum that depends only on temperature.`],
        [R`**Deddf Wien:** $\lambda_{\max} T = W$, $W = 2.90 \times 10^{-3}$ m K. **Deddf Stefan:** $P = \sigma A T^4$. **Deddf sgwâr gwrthdro:** $I = \dfrac{P}{4\pi d^2}$.`, R`**Wien's law:** $\lambda_{\max} T = W$, $W = 2.90 \times 10^{-3}$ m K. **Stefan's law:** $P = \sigma A T^4$. **Inverse square law:** $I = \dfrac{P}{4\pi d^2}$.`],
        [R`**Llinellau amsugno:** nwy oerach yn haenau allanol seren yn amsugno tonfeddi penodol, sy'n dangos yr elfennau sy'n bresennol. Mae seryddiaeth aml-donfedd yn defnyddio'r sbectrwm cyfan.`, R`**Absorption lines:** cooler gas in a star's outer layers absorbs particular wavelengths, showing which elements are present. Multiwavelength astronomy uses the whole spectrum.`]
      ],
      q: [
        { id: "pq-star-1", m: 2, q: [R`Mae brig sbectrwm seren ar $500$ nm. Darganfyddwch ei thymheredd arwyneb.`, R`A star's spectrum peaks at $500$ nm. Find its surface temperature.`], a: [["K", 5800, 1]],
          h: R`$T = \dfrac{W}{\lambda_{\max}}$`, s: [R`$T = \dfrac{2.90 \times 10^{-3}}{500 \times 10^{-9}} = 5800$ K`] },
        { id: "pq-star-2", m: 3, q: [R`Mae gan seren radiws $7.0 \times 10^8$ m a thymheredd arwyneb $5800$ K. Darganfyddwch ei goleuedd ($\sigma = 5.67 \times 10^{-8}$ W m$^{-2}$ K$^{-4}$).`, R`A star has radius $7.0 \times 10^8$ m and surface temperature $5800$ K. Find its luminosity ($\sigma = 5.67 \times 10^{-8}$ W m$^{-2}$ K$^{-4}$).`], a: [["W", 3.95e26, 0.01e26]],
          h: R`$A = 4\pi r^2$`, s: [R`$A = 4\pi(7.0 \times 10^8)^2 = 6.16 \times 10^{18}$ m$^2$`, R`$P = 5.67 \times 10^{-8} \times 6.16 \times 10^{18} \times 5800^4 = 3.95 \times 10^{26}$ W`] },
        { id: "pq-star-3", m: 2, q: [R`Mae'r Haul yn allyrru $3.8 \times 10^{26}$ W. Darganfyddwch y dwysedd ar bellter $1.5 \times 10^{11}$ m (i'r W m$^{-2}$ agosaf).`, R`The Sun emits $3.8 \times 10^{26}$ W. Find the intensity at a distance of $1.5 \times 10^{11}$ m (to the nearest W m$^{-2}$).`], a: [["W m$^{-2}$", 1344, 1]],
          h: R`$I = \dfrac{P}{4\pi d^2}$`, s: [R`$I = \dfrac{3.8 \times 10^{26}}{4\pi(1.5 \times 10^{11})^2} = 1344$ W m$^{-2}$`] },
        { id: "pq-star-4", m: 1, q: [R`Beth sy'n achosi llinellau tywyll mewn sbectrwm seren?`, R`What causes dark lines in a star's spectrum?`], o: [["Nwy oerach yn yr haenau allanol yn amsugno tonfeddi penodol", "Cooler gas in the outer layers absorbing particular wavelengths"], ["Y seren yn rhy boeth i allyrru'r tonfeddi hynny", "The star being too hot to emit those wavelengths"], ["Llwch yn yr awyrgylch", "Dust in the atmosphere"]], k: 0,
          h: [R`Sbectrwm amsugno.`, R`Absorption spectrum.`], s: [[R`Mae atomau yn y nwy oerach yn amsugno ffotonau gydag egni sy'n cyfateb i'w lefelau egni.`], [R`Atoms in the cooler gas absorb photons with energies matching their energy levels.`]] }
      ],
      c: [["Deddf Wien", "Wien's law", R`$\lambda_{\max} T = 2.90 \times 10^{-3}$ m K`, R`$\lambda_{\max} T = 2.90 \times 10^{-3}$ m K`], ["Deddf Stefan", "Stefan's law", R`$P = \sigma A T^4$`, R`$P = \sigma A T^4$`], ["Deddf sgwâr gwrthdro", "Inverse square law", R`$I = \dfrac{P}{4\pi d^2}$`, R`$I = \dfrac{P}{4\pi d^2}$`]]
    },
    {
      id: "p-particles", cy: "Gronynnau ac adeiledd niwclear", en: "Particles and nuclear structure",
      n: [
        [R`**Leptonau:** electron, niwtrino (a'u gwrthronynnau). **Cwarciau:** i fyny $u$ ($+\tfrac{2}{3}e$), i lawr $d$ ($-\tfrac{1}{3}e$).`, R`**Leptons:** electron, neutrino (and their antiparticles). **Quarks:** up $u$ ($+\tfrac{2}{3}e$), down $d$ ($-\tfrac{1}{3}e$).`],
        [R`**Hadronau:** baryonau (3 chwarc: proton $uud$, niwtron $udd$) a mesonau (cwarc + gwrthgwarc, e.e. $\pi^+ = u\bar{d}$).`, R`**Hadrons:** baryons (3 quarks: proton $uud$, neutron $udd$) and mesons (quark + antiquark, e.g. $\pi^+ = u\bar{d}$).`],
        [R`Pedwar rhyngweithiad: cryf, gwan, electromagnetig, disgyrchiant. Wedi'u cadw: **gwefr**, **rhif lepton**, **rhif baryon**. Mae'r rhyngweithiad gwan yn newid blas cwarc (dadfeiliad $\beta$).`, R`Four interactions: strong, weak, electromagnetic, gravitational. Conserved: **charge**, **lepton number**, **baryon number**. The weak interaction changes quark flavour ($\beta$ decay).`]
      ],
      q: [
        { id: "pq-par-1", m: 1, q: [R`Beth yw cyfansoddiad cwarc proton?`, R`What is the quark composition of a proton?`], o: [[R`$uud$`, R`$uud$`], [R`$udd$`, R`$udd$`], [R`$u\bar{d}$`, R`$u\bar{d}$`]], k: 0,
          h: [R`Gwefr $+1$.`, R`Charge $+1$.`], s: [R`$\tfrac{2}{3} + \tfrac{2}{3} - \tfrac{1}{3} = +1$`] },
        { id: "pq-par-2", m: 1, q: [R`Beth yw gwefr y gronyn $uuu$ (mewn unedau $e$)?`, R`What is the charge of the particle $uuu$ (in units of $e$)?`], a: [["", 2]], h: R`$3 \times \tfrac{2}{3}$`, s: [R`$+2e$ (y baryon $\Delta^{++}$)`] },
        { id: "pq-par-3", m: 2, q: [R`Cwblhewch ddadfeiliad beta minws: $n \to p + e^- + \,?$`, R`Complete beta-minus decay: $n \to p + e^- + \,?$`], o: [[R`$\bar{\nu}_e$ (gwrthniwtrino electron)`, R`$\bar{\nu}_e$ (electron antineutrino)`], [R`$\nu_e$ (niwtrino electron)`, R`$\nu_e$ (electron neutrino)`], [R`$e^+$`, R`$e^+$`]], k: 0,
          h: [R`Rhif lepton: $0 = 0 + 1 + ?$`, R`Lepton number: $0 = 0 + 1 + ?$`], s: [[R`Mae angen rhif lepton $-1$ i gydbwyso'r electron: gwrthniwtrino.`], [R`A lepton number of $-1$ is needed to balance the electron: an antineutrino.`]] },
        { id: "pq-par-4", m: 1, q: [R`Pa ryngweithiad sy'n gyfrifol am ddadfeiliad beta?`, R`Which interaction is responsible for beta decay?`], o: [["Gwan", "Weak"], ["Cryf", "Strong"], ["Electromagnetig", "Electromagnetic"]], k: 0,
          h: [R`Mae cwarc $d$ yn troi'n $u$.`, R`A $d$ quark turns into a $u$.`], s: [[R`Y rhyngweithiad gwan yw'r unig un sy'n newid blas cwarc.`], [R`The weak interaction is the only one that changes quark flavour.`]] }
      ],
      c: [["Proton", "Proton", R`$uud$`, R`$uud$`], ["Niwtron", "Neutron", R`$udd$`, R`$udd$`], ["Wedi'u cadw", "Conserved", "Gwefr, rhif lepton, rhif baryon", "Charge, lepton number, baryon number"]]
    }
  ]
});
