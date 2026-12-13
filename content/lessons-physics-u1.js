// Physics AS Unit 1 lessons, rewritten from first principles (lesson format v2: parts → steps).
// Step fields: r (text), key ([[cy term, en term, cy meaning, en meaning]]), sym ([[symbol, cy, en, unit]]), g (diagram), ex + s, mc + o + k + w.
const ARROW = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
window.LESSONS = Object.assign(window.LESSONS || {}, {

  // ======================= 1.1 BASIC PHYSICS =======================
  "p-basic": { parts: [
    { t: ["Rhifau gydag unedau", "Numbers with units"], steps: [
      { r: [R`Mewn ffiseg, nid yw rhif ar ei ben ei hun yn golygu dim. Os ydw i'n dweud "mae'r bwrdd yn $2$", $2$ beth? $2$ fetr? $2$ gilogram? Felly mae pob mesuriad yn **rhif + uned**: $2$ m, $5$ kg, $10$ s.`, R`In physics, a number on its own means nothing. If I say "the table is $2$", $2$ what? $2$ metres? $2$ kilograms? So every measurement is a **number + a unit**: $2$ m, $5$ kg, $10$ s.`] },
      { r: [R`Mae gwyddonwyr ledled y byd wedi cytuno ar **saith uned sylfaenol**. Dyma'r "blociau adeiladu": mae pob uned arall yn cael ei gwneud ohonyn nhw. Dyma'r **unedau SI** (Système International).`, R`Scientists around the world have agreed on **seven base units**. These are the "building blocks": every other unit is made from them. They are the **SI units** (Système International).`],
        sym: [["m", "metr: hyd neu bellter", "metre: length or distance", "hyd / length"], ["kg", "cilogram: màs (faint o 'stwff')", "kilogram: mass (how much 'stuff')", "màs / mass"], ["s", "eiliad: amser", "second: time", "amser / time"], ["A", "ampère: cerrynt trydanol", "ampere: electric current", "cerrynt / current"], ["mol", "môl: nifer y gronynnau", "mole: amount of particles", "swm / amount"], ["K", "kelvin: tymheredd", "kelvin: temperature", "tymheredd / temp."], ["cd", "candela: dwysedd goleuol", "candela: luminous intensity", "dwysedd goleuol / lum. intensity"]] },
      { mc: [R`Pa un o'r rhain yw uned sylfaenol SI ar gyfer **amser**?`, R`Which of these is the SI base unit for **time**?`], o: [["s (eiliad)", "s (second)"], ["m (metr)", "m (metre)"], ["h (awr)", "h (hour)"]], k: 0, w: [R`Mae munudau ac oriau'n ddefnyddiol, ond yr eiliad yw'r uned sylfaenol.`, R`Minutes and hours are useful, but the second is the base unit.`] }
    ] },
    { t: ["Unedau deilliedig: adeiladu unedau newydd", "Derived units: building new units"], steps: [
      { r: [R`Mae unedau eraill yn cael eu **deillio** (eu hadeiladu) o'r saith sylfaenol. Er enghraifft, **buanedd** = pellter ÷ amser. Felly ei uned yw metrau ÷ eiliadau = **m/s**.

Mewn ffiseg rydyn ni'n ysgrifennu "÷ s" fel **s$^{-1}$**. Mae'r pŵer $-1$ yn golygu "rhannu â". Felly m/s $=$ m s$^{-1}$.`, R`Other units are **derived** (built) from the seven base units. For example, **speed** = distance ÷ time. So its unit is metres ÷ seconds = **m/s**.

In physics we write "÷ s" as **s$^{-1}$**. The power $-1$ means "divided by". So m/s $=$ m s$^{-1}$.`] },
      { r: [R`**Cyflymiad** yw faint mae'r buanedd yn newid bob eiliad: (m s$^{-1}$) ÷ s $=$ **m s$^{-2}$** ("metrau yr eiliad, bob eiliad").

**Grym** = màs × cyflymiad ($F = ma$). Felly uned grym yw kg × m s$^{-2}$ $=$ **kg m s$^{-2}$**. Rydyn ni'n rhoi enw byr i'r uned hon: y **newton (N)**.`, R`**Acceleration** is how much the speed changes each second: (m s$^{-1}$) ÷ s $=$ **m s$^{-2}$** ("metres per second, every second").

**Force** = mass × acceleration ($F = ma$). So the unit of force is kg × m s$^{-2}$ $=$ **kg m s$^{-2}$**. We give this unit a short name: the **newton (N)**.`],
        key: [["Uned sylfaenol", "Base unit", "Un o'r saith uned SI y mae popeth arall wedi'i adeiladu ohonynt", "One of the seven SI units everything else is built from"], ["Uned ddeilliedig", "Derived unit", "Uned wedi'i gwneud o unedau sylfaenol, e.e. N = kg m s⁻²", "A unit made from base units, e.g. N = kg m s⁻²"], [R`s$^{-1}$`, R`s$^{-1}$`, R`"yr eiliad" (÷ s)`, R`"per second" (÷ s)`]] },
      { ex: [R`Mae **egni** = grym × pellter. Beth yw uned egni (y joule, J) mewn unedau sylfaenol?`, R`**Energy** = force × distance. What is the unit of energy (the joule, J) in base units?`], s: [[R`Uned grym: kg m s$^{-2}$`, R`Lluosi â phellter (m): kg m s$^{-2}$ × m`, R`$=$ kg m$^2$ s$^{-2}$ (mae m × m $=$ m$^2$)`], [R`Unit of force: kg m s$^{-2}$`, R`Multiply by distance (m): kg m s$^{-2}$ × m`, R`$=$ kg m$^2$ s$^{-2}$ (m × m $=$ m$^2$)`]] },
      { r: [R`**Gwirio hafaliad:** rhaid i unedau'r ddwy ochr fod yr un fath. Os nad ydyn nhw, mae'r hafaliad yn anghywir. Dyma'r enw am hyn: mae hafaliad cywir yn **homogenaidd**.`, R`**Checking an equation:** the units on both sides must be the same. If they aren't, the equation is wrong. An equation that passes this test is **homogeneous**.`] },
      { mc: [R`Pa un sy'n uned sylfaenol, nid uned ddeilliedig?`, R`Which is a base unit, not a derived unit?`], o: [["ampère (A)", "ampere (A)"], ["newton (N)", "newton (N)"], ["joule (J)", "joule (J)"]], k: 0, w: [R`Mae N a J wedi'u hadeiladu o kg, m ac s. Mae'r ampère yn un o'r saith sylfaenol.`, R`N and J are built from kg, m and s. The ampere is one of the six base units.`] }
    ] },
    { t: ["Sgalarau a fectorau", "Scalars and vectors"], steps: [
      { r: [R`Mae rhai meintiau'n dweud **faint** yn unig: $5$ kg, $20$ °C, $3$ s. Dyma **sgalarau**.

Mae eraill yn dweud faint **ac i ba gyfeiriad**: "$5$ N **i'r dde**", "$10$ m s$^{-1}$ **i'r gogledd**". Dyma **fectorau**. Rydyn ni'n eu lluniadu fel **saethau**: hyd y saeth = maint, cyfeiriad y saeth = cyfeiriad.`, R`Some quantities only tell you **how much**: $5$ kg, $20$ °C, $3$ s. These are **scalars**.

Others tell you how much **and which way**: "$5$ N **to the right**", "$10$ m s$^{-1}$ **north**". These are **vectors**. We draw them as **arrows**: arrow length = size, arrow direction = direction.`],
        g: { x: [0, 10], y: [0, 4], equal: 1, axes: 0, lines: [ARROW(0.5, 2.5, 4.5, 2.5, 0), ARROW(5.5, 1, 8, 3.5, 2)], txt: [[2.5, 3.0, "5 N → i'r dde / right", 0], [7.6, 1.4, "10 m/s ↗", 2]], cap: [R`Fectorau: saethau gyda maint a chyfeiriad.`, R`Vectors: arrows with size and direction.`] },
        key: [["Sgalar", "Scalar", "Maint yn unig: màs, pellter, buanedd, amser, egni", "Size only: mass, distance, speed, time, energy"], ["Fector", "Vector", "Maint a chyfeiriad: grym, dadleoliad, cyflymder, cyflymiad, momentwm", "Size and direction: force, displacement, velocity, acceleration, momentum"]] },
      { r: [R`Gofal: **buanedd** yw sgalar ("$30$ m s$^{-1}$"), ond **cyflymder** yw fector ("$30$ m s$^{-1}$ i'r dwyrain"). Mae **momentwm** (màs × cyflymder) yn fector hefyd, gan fod cyflymder yn fector.`, R`Careful: **speed** is a scalar ("$30$ m s$^{-1}$"), but **velocity** is a vector ("$30$ m s$^{-1}$ east"). **Momentum** (mass × velocity) is also a vector, because velocity is a vector.`] },
      { mc: [R`Pa un sy'n fector?`, R`Which is a vector?`], o: [["Momentwm", "Momentum"], ["Màs", "Mass"], ["Egni", "Energy"]], k: 0, w: [R`Momentwm = màs × cyflymder, ac mae gan gyflymder gyfeiriad.`, R`Momentum = mass × velocity, and velocity has a direction.`] }
    ] },
    { t: ["Cydrannu fectorau: torri saeth yn ddau ddarn", "Resolving vectors: splitting an arrow into two pieces"], steps: [
      { r: [R`Dychmygwch dynnu cês ar olwynion gyda'r handlen ar ongl. Mae rhan o'ch grym yn tynnu'r cês **ymlaen** a rhan yn ei godi **i fyny**. **Cydrannu** yw torri un grym ar ongl yn ddau ddarn: un **llorweddol** (ar draws) ac un **fertigol** (i fyny).`, R`Imagine pulling a suitcase on wheels with the handle at an angle. Part of your force pulls the case **forwards** and part lifts it **upwards**. **Resolving** means splitting one angled force into two pieces: one **horizontal** (across) and one **vertical** (up).`] },
      { r: [R`Mae'r grym a'i ddau ddarn yn ffurfio **triongl ongl sgwâr**. Y grym yw'r ochr hiraf (yr hypotenws). Gan ddefnyddio SOH CAH TOA:

• darn **llorweddol** (wrth ymyl yr ongl) $= F\cos\theta$
• darn **fertigol** (gyferbyn â'r ongl) $= F\sin\theta$`, R`The force and its two pieces make a **right-angled triangle**. The force is the longest side (the hypotenuse). Using SOH CAH TOA:

• **horizontal** piece (next to the angle) $= F\cos\theta$
• **vertical** piece (opposite the angle) $= F\sin\theta$`],
        sym: [[R`$F$`, "maint y grym", "size of the force", "N"], [R`$\theta$`, "yr ongl rhwng y grym a'r llorwedd (llythyren Roeg 'theta')", "angle between the force and the horizontal (Greek letter 'theta')", "°"]],
        g: { x: [-0.5, 6], y: [-0.6, 4], equal: 1, axes: 0, polys: [[[[0, 0], [5, 0], [5, 3], [0, 0]], 0, 0.12]], lines: [ARROW(0, 0, 5, 3, 0), [0, 0, 5, 0, 2, "arrow"], [5, 0, 5, 3, 1, "arrow"]], txt: [[2.1, 1.85, "F", 0], [2.5, -0.4, "F cos θ", 2], [5.6, 1.5, "F sin θ", 1, "start"], [1.1, 0.25, "θ", 9]], cap: [R`Mae'r grym (lliw) = darn llorweddol (glas) + darn fertigol (coch).`, R`The force (colour) = horizontal piece (blue) + vertical piece (red).`] } },
      { ex: [R`Mae grym $80$ N yn tynnu ar $40°$ uwchben y llorwedd. Darganfyddwch y darnau llorweddol a fertigol.`, R`An $80$ N force pulls at $40°$ above the horizontal. Find the horizontal and vertical pieces.`], s: [[R`Llorweddol: $80\cos 40° = 80 \times 0.766 = 61.3$ N`, R`Fertigol: $80\sin 40° = 80 \times 0.643 = 51.4$ N`, R`Gwiriad: $\sqrt{61.3^2 + 51.4^2} = 80$ ✓`], [R`Horizontal: $80\cos 40° = 80 \times 0.766 = 61.3$ N`, R`Vertical: $80\sin 40° = 80 \times 0.643 = 51.4$ N`, R`Check: $\sqrt{61.3^2 + 51.4^2} = 80$ ✓`]] },
      { mc: [R`Mae grym ar $0°$ i'r llorwedd. Beth yw ei ddarn fertigol?`, R`A force is at $0°$ to the horizontal. What is its vertical piece?`], o: [["Sero", "Zero"], ["Yr un faint â'r grym", "The same as the force"], ["Hanner y grym", "Half the force"]], k: 0, w: [R`$\sin 0° = 0$: mae'r grym yn gwbl lorweddol.`, R`$\sin 0° = 0$: the force is completely horizontal.`] }
    ] },
    { t: ["Dwysedd", "Density"], steps: [
      { r: [R`Pam mae bloc o haearn yn drymach na bloc o bren o'r un maint? Oherwydd bod mwy o fàs wedi'i bacio i bob darn o'r gofod. **Dwysedd** yw faint o fàs sydd ym mhob metr ciwbig:

$$\rho = \frac{m}{V}$$`, R`Why is a block of iron heavier than a block of wood the same size? Because more mass is packed into each bit of space. **Density** is how much mass is in each cubic metre:

$$\rho = \frac{m}{V}$$`],
        sym: [[R`$\rho$`, "dwysedd (llythyren Roeg 'rho')", "density (Greek letter 'rho')", R`kg m$^{-3}$`], [R`$m$`, "màs", "mass", "kg"], [R`$V$`, "cyfaint: faint o le mae'n ei gymryd", "volume: how much space it takes up", R`m$^3$`]] },
      { ex: [R`Mae gan floc fàs $0.54$ kg a chyfaint $2.0 \times 10^{-4}$ m$^3$. Beth yw ei ddwysedd?`, R`A block has mass $0.54$ kg and volume $2.0 \times 10^{-4}$ m$^3$. What is its density?`], s: [[R`Ysgrifennwch yr hafaliad: $\rho = \dfrac{m}{V}$`, R`Rhowch y rhifau i mewn: $\rho = \dfrac{0.54}{2.0 \times 10^{-4}}$`, R`$= 2700$ kg m$^{-3}$ (alwminiwm)`], [R`Write the equation: $\rho = \dfrac{m}{V}$`, R`Put the numbers in: $\rho = \dfrac{0.54}{2.0 \times 10^{-4}}$`, R`$= 2700$ kg m$^{-3}$ (aluminium)`]] }
    ] },
    { t: ["Momentau a chydbwysedd", "Moments and balance"], steps: [
      { r: [R`Mae grym yn gallu gwneud i bethau **droi**, nid dim ond symud. Meddyliwch am si-so neu agor drws. Yr **effaith troi** yw'r **moment**:

$$\text{moment} = F \times d$$
lle $d$ yw'r pellter **perpendicwlar** (ar ongl sgwâr) o'r grym i'r **colyn** (y pwynt mae'n troi o'i gwmpas).`, R`A force can make things **turn**, not just move. Think of a see-saw or opening a door. The **turning effect** is the **moment**:

$$\text{moment} = F \times d$$
where $d$ is the **perpendicular** (right-angled) distance from the force to the **pivot** (the point it turns around).`],
        sym: [[R`$F$`, "grym", "force", "N"], [R`$d$`, "pellter perpendicwlar i'r colyn", "perpendicular distance to the pivot", "m"]], key: [["Colyn", "Pivot", "Y pwynt mae rhywbeth yn troi o'i gwmpas", "The point something turns around"], ["Moment", "Moment", "Grym × pellter perpendicwlar (uned: N m)", "Force × perpendicular distance (unit: N m)"]] },
      { r: [R`**Egwyddor momentau:** pan fo rhywbeth yn **gytbwys** (ddim yn troi), mae'r momentau sy'n ceisio ei droi'n **glocwedd** yn hafal i'r rhai sy'n ceisio ei droi'n **wrthglocwedd**.

Mae pwysau gwrthrych yn gweithredu drwy ei **graidd disgyrchiant**: ar gyfer riwl unffurf, dyma'r canol.`, R`**Principle of moments:** when something is **balanced** (not turning), the moments trying to turn it **clockwise** equal the ones trying to turn it **anticlockwise**.

An object's weight acts through its **centre of gravity**: for a uniform ruler, that's the middle.`],
        g: { x: [-0.5, 4.5], y: [-1.3, 1.3], equal: 1, axes: 0, lines: [[0, 0, 4, 0, 9, "thick"], ARROW(0.5, 0, 0.5, -0.95, 1), ARROW(3, 0, 3, -0.95, 2)], polys: [[[[2, -0.06], [1.8, -0.5], [2.2, -0.5]], 3, 0.8]], txt: [[0.5, -1.15, "300 N", 1], [3, -1.15, "450 N", 2], [1.25, 0.3, "1.5 m", 3], [2.5, 0.3, "d = ?", 3], [2, -0.75, "colyn / pivot", 3]], cap: [R`Gwrthglocwedd: $300 \times 1.5$. Clocwedd: $450 \times d$.`, R`Anticlockwise: $300 \times 1.5$. Clockwise: $450 \times d$.`] } },
      { ex: [R`Mae plentyn $300$ N yn eistedd $1.5$ m o golyn si-so. Ble mae'n rhaid i blentyn $450$ N eistedd ar yr ochr arall i gydbwyso?`, R`A $300$ N child sits $1.5$ m from a see-saw pivot. Where must a $450$ N child sit on the other side to balance?`], s: [[R`Moment gwrthglocwedd $= 300 \times 1.5 = 450$ N m`, R`Moment clocwedd $= 450 \times d$`, R`Cytbwys: $450d = 450 \Rightarrow d = 1.0$ m`, R`Mae'r plentyn trymach yn eistedd yn nes at y colyn.`], [R`Anticlockwise moment $= 300 \times 1.5 = 450$ N m`, R`Clockwise moment $= 450 \times d$`, R`Balanced: $450d = 450 \Rightarrow d = 1.0$ m`, R`The heavier child sits closer to the pivot.`]] },
      { mc: [R`Mae riwl fetr unffurf yn gytbwys ar ei chanol. Rydych chi'n hongian $2$ N ar y marc $10$ cm. Ble mae $2$ N arall yn ei chydbwyso?`, R`A uniform metre rule balances at its centre. You hang $2$ N at the $10$ cm mark. Where does another $2$ N balance it?`], o: [["Ar y marc $90$ cm", "At the $90$ cm mark"], ["Ar y marc $60$ cm", "At the $60$ cm mark"], ["Ar y marc $10$ cm", "At the $10$ cm mark"]], k: 0, w: [R`Yr un grym, felly yr un pellter ($40$ cm) ar yr ochr arall: $50 + 40 = 90$ cm.`, R`The same force, so the same distance ($40$ cm) on the other side: $50 + 40 = 90$ cm.`] }
    ] }
  ] },

  // ======================= 1.2 KINEMATICS =======================
  "p-kin": { parts: [
    { t: ["Disgrifio mudiant", "Describing motion"], steps: [
      { r: [R`Mae **cinemateg** yn disgrifio **sut** mae pethau'n symud: pa mor bell, pa mor gyflym, a sut mae hynny'n newid. (Nid **pam**: dyna ddynameg, y pwnc nesaf.)`, R`**Kinematics** describes **how** things move: how far, how fast, and how that changes. (Not **why**: that's dynamics, the next topic.)`],
        key: [["Pellter", "Distance", "Cyfanswm y llwybr a deithiwyd (sgalar)", "Total path travelled (scalar)"], ["Dadleoliad", "Displacement", "Pa mor bell o'r man cychwyn, mewn llinell syth, gyda chyfeiriad (fector)", "How far from the start, in a straight line, with direction (vector)"], ["Buanedd", "Speed", "Pellter ÷ amser (sgalar)", "Distance ÷ time (scalar)"], ["Cyflymder", "Velocity", "Dadleoliad ÷ amser: buanedd gyda chyfeiriad (fector)", "Displacement ÷ time: speed with direction (vector)"], ["Cyflymiad", "Acceleration", "Faint mae'r cyflymder yn newid bob eiliad (m s⁻²)", "How much the velocity changes each second (m s⁻²)"]] },
      { r: [R`Os ydych chi'n rhedeg un lap o drac $400$ m ac yn gorffen lle dechreuoch chi: **pellter** $= 400$ m, ond **dadleoliad** $= 0$ m!

**Cyflymiad:** os yw car yn mynd o $0$ i $10$ m s$^{-1}$ mewn $5$ s, mae'r cyflymder yn codi $2$ m s$^{-1}$ bob eiliad: cyflymiad $= 2$ m s$^{-2}$.`, R`If you run one lap of a $400$ m track and finish where you started: **distance** $= 400$ m, but **displacement** $= 0$ m!

**Acceleration:** if a car goes from $0$ to $10$ m s$^{-1}$ in $5$ s, its velocity rises by $2$ m s$^{-1}$ every second: acceleration $= 2$ m s$^{-2}$.`] },
      { mc: [R`Rydych chi'n cerdded $3$ m i'r dwyrain, yna $3$ m yn ôl i'r gorllewin. Beth yw eich dadleoliad?`, R`You walk $3$ m east, then $3$ m back west. What is your displacement?`], o: [[R`$0$ m`, R`$0$ m`], [R`$6$ m`, R`$6$ m`], [R`$3$ m`, R`$3$ m`]], k: 0, w: [R`Rydych chi'n ôl lle dechreuoch chi. Pellter $= 6$ m, ond dadleoliad $= 0$.`, R`You're back where you started. Distance $= 6$ m, but displacement $= 0$.`] }
    ] },
    { t: ["Graffiau cyflymder–amser", "Velocity–time graphs"], steps: [
      { r: [R`Mae graff $v$–$t$ yn dangos y cyflymder ($v$, i fyny) bob eiliad ($t$, ar draws). Dau beth i'w cofio:

• **Graddiant** (pa mor serth) = **cyflymiad**
• **Arwynebedd** o dan y llinell = **dadleoliad** (pa mor bell)`, R`A $v$–$t$ graph shows the velocity ($v$, up) at each second ($t$, across). Two things to remember:

• **Gradient** (how steep) = **acceleration**
• **Area** under the line = **displacement** (how far)`],
        g: { x: [0, 11], y: [0, 12], xt: 2, yt: 2, polys: [[[[0, 0], [4, 10], [10, 10], [10, 0]], 0, 0.2]], fns: [{ f: (t) => t < 4 ? 2.5 * t : 10, to: 10 }], txt: [[2.6, 2.2, ["serth = cyflymu", "steep = accelerating"], 1, "start"], [7, 11, ["gwastad = cyson", "flat = constant"], 2], [6.3, 4, ["arwynebedd = pellter", "area = distance"], 0], [10.6, 0.7, "t/s", 3], [1, 11.3, "v / m s⁻¹", 3]], cap: [R`Mae'r beic yn cyflymu am $4$ s, yna'n teithio ar $10$ m s$^{-1}$.`, R`The bike accelerates for $4$ s, then travels at $10$ m s$^{-1}$.`] } },
      { ex: [R`Ar y graff, pa mor bell mae'r beic yn teithio yn y $6$ s cyntaf?`, R`On the graph, how far does the bike travel in the first $6$ s?`], s: [[R`Rhannwch yr arwynebedd yn siapiau syml.`, R`Triongl ($0$–$4$ s): $\tfrac{1}{2} \times 4 \times 10 = 20$ m`, R`Petryal ($4$–$6$ s): $2 \times 10 = 20$ m`, R`Cyfanswm: $40$ m`], [R`Split the area into simple shapes.`, R`Triangle ($0$–$4$ s): $\tfrac{1}{2} \times 4 \times 10 = 20$ m`, R`Rectangle ($4$–$6$ s): $2 \times 10 = 20$ m`, R`Total: $40$ m`]] }
    ] },
    { t: ["Yr hafaliadau suvat", "The suvat equations"], steps: [
      { r: [R`Pan fo'r cyflymiad yn **gyson** (yr un fath drwy'r amser), mae pum maint yn cysylltu â'i gilydd. Rydyn ni'n eu galw'n **suvat** o'u llythrennau:`, R`When acceleration is **constant** (the same all the time), five quantities link together. We call them **suvat** from their letters:`],
        sym: [[R`$x$ / $s$`, "dadleoliad", "displacement", "m"], [R`$u$`, "cyflymder **cychwynnol** (ar y dechrau)", "**initial** velocity (at the start)", R`m s$^{-1}$`], [R`$v$`, "cyflymder **terfynol** (ar y diwedd)", "**final** velocity (at the end)", R`m s$^{-1}$`], [R`$a$`, "cyflymiad", "acceleration", R`m s$^{-2}$`], [R`$t$`, "amser", "time", "s"]] },
      { r: [R`Dyma'r pedwar hafaliad. Mae pob un yn gadael **un** maint allan:

$$v = u + at \quad (\text{dim } x)$$
$$x = ut + \tfrac{1}{2}at^2 \quad (\text{dim } v)$$
$$v^2 = u^2 + 2ax \quad (\text{dim } t)$$
$$x = \tfrac{1}{2}(u + v)t \quad (\text{dim } a)$$

**Dull:** ysgrifennwch $x, u, v, a, t$; llenwch y **tri** rydych chi'n eu gwybod; dewiswch yr hafaliad sydd heb yr un nad ydych chi ei eisiau.`, R`Here are the four equations. Each one leaves **one** quantity out:

$$v = u + at \quad (\text{no } x)$$
$$x = ut + \tfrac{1}{2}at^2 \quad (\text{no } v)$$
$$v^2 = u^2 + 2ax \quad (\text{no } t)$$
$$x = \tfrac{1}{2}(u + v)t \quad (\text{no } a)$$

**Method:** write down $x, u, v, a, t$; fill in the **three** you know; pick the equation without the one you don't want.`] },
      { ex: [R`Mae car yn cyflymu o ddisymudedd i $15$ m s$^{-1}$ mewn $6.0$ s. Darganfyddwch ei gyflymiad a'r pellter.`, R`A car accelerates from rest to $15$ m s$^{-1}$ in $6.0$ s. Find its acceleration and the distance.`], s: [[R`"O ddisymudedd" yn golygu $u = 0$. Felly $u = 0$, $v = 15$, $t = 6.0$.`, R`Cyflymiad: $v = u + at \Rightarrow 15 = 0 + 6a \Rightarrow a = 2.5$ m s$^{-2}$`, R`Pellter: $x = \tfrac{1}{2}(u + v)t = \tfrac{1}{2}(0 + 15)(6.0) = 45$ m`], [R`"From rest" means $u = 0$. So $u = 0$, $v = 15$, $t = 6.0$.`, R`Acceleration: $v = u + at \Rightarrow 15 = 0 + 6a \Rightarrow a = 2.5$ m s$^{-2}$`, R`Distance: $x = \tfrac{1}{2}(u + v)t = \tfrac{1}{2}(0 + 15)(6.0) = 45$ m`]] },
      { mc: [R`Rydych chi'n gwybod $u$, $a$ a $x$, ac eisiau $v$. Pa hafaliad?`, R`You know $u$, $a$ and $x$, and want $v$. Which equation?`], o: [[R`$v^2 = u^2 + 2ax$`, R`$v^2 = u^2 + 2ax$`], [R`$v = u + at$`, R`$v = u + at$`], [R`$x = ut + \tfrac{1}{2}at^2$`, R`$x = ut + \tfrac{1}{2}at^2$`]], k: 0, w: [R`Nid oes gennych chi $t$, felly dewiswch yr hafaliad heb $t$.`, R`You don't have $t$, so pick the equation without $t$.`] }
    ] },
    { t: ["Cwympo'n rhydd", "Free fall"], steps: [
      { r: [R`Os ydych chi'n gollwng rhywbeth (heb wrthiant aer), mae'n cyflymu tuag i lawr ar **$g = 9.81$ m s$^{-2}$**: mae'n mynd $9.81$ m s$^{-1}$ yn gyflymach bob eiliad. Mae hyn yr un fath i bêl fowlio ac i bluen (mewn gwactod).

"Gollwng" = $u = 0$. Defnyddiwch suvat gyda $a = 9.81$ (os yw i lawr yn bositif).`, R`If you drop something (no air resistance), it accelerates downwards at **$g = 9.81$ m s$^{-2}$**: it goes $9.81$ m s$^{-1}$ faster every second. This is the same for a bowling ball and a feather (in a vacuum).

"Dropped" = $u = 0$. Use suvat with $a = 9.81$ (taking down as positive).`] },
      { ex: [R`Mae pêl yn cael ei gollwng. Pa mor gyflym mae'n mynd ar ôl $2.0$ s, a pha mor bell mae wedi cwympo?`, R`A ball is dropped. How fast is it going after $2.0$ s, and how far has it fallen?`], s: [[R`$u = 0$, $a = 9.81$, $t = 2.0$`, R`$v = u + at = 0 + 9.81 \times 2.0 = 19.6$ m s$^{-1}$`, R`$x = ut + \tfrac{1}{2}at^2 = 0 + \tfrac{1}{2}(9.81)(2.0)^2 = 19.6$ m`], [R`$u = 0$, $a = 9.81$, $t = 2.0$`, R`$v = u + at = 0 + 9.81 \times 2.0 = 19.6$ m s$^{-1}$`, R`$x = ut + \tfrac{1}{2}at^2 = 0 + \tfrac{1}{2}(9.81)(2.0)^2 = 19.6$ m`]] },
      { r: [R`**Gwrthiant aer** (llusg) yn tyfu wrth i'r buanedd dyfu. Mae parasiwtydd yn cyflymu nes bod y llusg i fyny **yn hafal i'w bwysau** i lawr. Yna does dim grym cydeffaith, felly dim cyflymiad: mae'n cwympo ar fuanedd cyson, y **cyflymder terfynol**.`, R`**Air resistance** (drag) grows as speed grows. A skydiver speeds up until the drag upwards **equals their weight** downwards. Then there's no resultant force, so no acceleration: they fall at a steady speed, the **terminal velocity**.`],
        g: { x: [0, 12], y: [0, 60], xt: 2, yt: 10, fns: [{ f: (t) => 53 * (1 - Math.exp(-t / 2.8)) }], lines: [[0, 53, 12, 53, 3, "dash"]], txt: [[8, 56.5, ["cyflymder terfynol", "terminal velocity"], 3], [11.4, 3, "t/s", 3], [1.1, 58, "v", 3]], cap: [R`Mae'r cyflymder yn codi'n gyflym i ddechrau, yna'n lefelu wrth i'r llusg gyfateb i'r pwysau.`, R`Velocity rises quickly at first, then levels off as drag matches weight.`] } }
    ] },
    { t: ["Taflegrau: mudiant mewn dau gyfeiriad", "Projectiles: motion in two directions"], steps: [
      { r: [R`Mae pêl sy'n cael ei thaflu'n llorweddol yn symud **ymlaen** ac yn cwympo **i lawr** ar yr un pryd. Y tric: mae'r ddau gyfeiriad yn **annibynnol** (dydyn nhw ddim yn effeithio ar ei gilydd).

• **Llorweddol:** dim grym, felly buanedd **cyson**: pellter $=$ buanedd × amser.
• **Fertigol:** cwympo'n rhydd, $u = 0$, $a = 9.81$.

Yr **amser** yw'r unig beth sy'n cysylltu'r ddau.`, R`A ball thrown horizontally moves **forwards** and falls **down** at the same time. The trick: the two directions are **independent** (they don't affect each other).

• **Horizontal:** no force, so **constant** speed: distance $=$ speed × time.
• **Vertical:** free fall, $u = 0$, $a = 9.81$.

**Time** is the only thing linking the two.`],
        g: { x: [-0.3, 1.2], y: [-0.1, 1.1], equal: 1, axes: 0, polys: [[[[-0.3, 0.8], [0, 0.8], [0, 0], [-0.3, 0]], 3, 0.3]], fns: [{ f: (x) => 0.8 - 9.81 * x * x / 8, from: 0, to: 0.808 }], lines: [[-0.3, 0, 1.2, 0, 9], ARROW(0, 0.8, 0.4, 0.8, 1)], txt: [[0.22, 0.93, "2.0 m/s", 1], [-0.15, 0.4, "0.80 m", 9], [0.81, 0.12, "?", 2]], cap: [R`Mae'r bêl yn rholio oddi ar fwrdd $0.80$ m ar $2.0$ m s$^{-1}$.`, R`The ball rolls off a $0.80$ m table at $2.0$ m s$^{-1}$.`] } },
      { ex: [R`Pa mor bell o'r bwrdd mae'r bêl yn glanio?`, R`How far from the table does the ball land?`], s: [[R`**Fertigol yn gyntaf** (i gael yr amser): $0.80 = \tfrac{1}{2}(9.81)t^2$`, R`$t^2 = \dfrac{1.60}{9.81} = 0.163 \Rightarrow t = 0.40$ s`, R`**Llorweddol:** $x = 2.0 \times 0.404 = 0.81$ m`], [R`**Vertical first** (to get the time): $0.80 = \tfrac{1}{2}(9.81)t^2$`, R`$t^2 = \dfrac{1.60}{9.81} = 0.163 \Rightarrow t = 0.40$ s`, R`**Horizontal:** $x = 2.0 \times 0.404 = 0.81$ m`]] },
      { mc: [R`Mae dwy bêl yn gadael yr un bwrdd ar yr un pryd: un yn cael ei gollwng, un yn cael ei thaflu'n llorweddol. Pa un sy'n taro'r llawr gyntaf?`, R`Two balls leave the same table at the same time: one dropped, one thrown horizontally. Which hits the floor first?`], o: [["Y ddwy ar yr un pryd", "Both at the same time"], ["Yr un a ollyngwyd", "The dropped one"], ["Yr un a daflwyd", "The thrown one"]], k: 0, w: [R`Mae'r mudiant fertigol yr un fath i'r ddwy: yr un uchder, yr un $g$, $u = 0$ yn fertigol.`, R`The vertical motion is the same for both: same height, same $g$, vertical $u = 0$.`] }
    ] }
  ] },

  // ======================= 1.3 DYNAMICS =======================
  "p-dyn": { parts: [
    { t: ["Grymoedd a diagramau corff rhydd", "Forces and free-body diagrams"], steps: [
      { r: [R`Gwthiad neu dyniad yw **grym**, wedi'i fesur mewn newtonau (N). Mae grym yn gallu newid buanedd, cyfeiriad neu siâp gwrthrych.

I ddeall beth sy'n digwydd i wrthrych, lluniwch **ddiagram corff rhydd**: y gwrthrych ar ei ben ei hun, gyda saeth ar gyfer **pob** grym sy'n gweithredu **arno**.`, R`A **force** is a push or a pull, measured in newtons (N). A force can change an object's speed, direction or shape.

To understand what happens to an object, draw a **free-body diagram**: the object on its own, with an arrow for **every** force acting **on it**.`],
        g: { x: [-3, 3], y: [-2.6, 2.6], equal: 1, axes: 0, polys: [[[[-1, -0.6], [1, -0.6], [1, 0.6], [-1, 0.6]], 0, 0.3]], lines: [[-3, -0.6, 3, -0.6, 9], ARROW(0, 0, 0, -2.3, 1), ARROW(0, 0.6, 0, 2.3, 2), ARROW(1, 0, 2.6, 0, 0), ARROW(-1, -0.3, -2.4, -0.3, 3)], txt: [[0.45, -2.1, "pwysau / weight", 1, "start"], [0.35, 2.2, "adwaith / reaction", 2, "start"], [2.1, 0.35, "gwthiad / push", 0], [-2.1, 0.05, ["ffrithiant", "friction"], 3]], cap: [R`Bocs yn cael ei wthio ar draws llawr.`, R`A box being pushed across a floor.`] },
        key: [["Pwysau", "Weight", "Tyniad disgyrchiant ar wrthrych: $W = mg$", "The pull of gravity on an object: $W = mg$"], ["Grym adwaith", "Reaction force", "Gwthiad arwyneb ar wrthrych, ar ongl sgwâr i'r arwyneb", "A surface's push on an object, at right angles to the surface"], ["Tyniant", "Tension", "Tyniad mewn llinyn neu gebl", "The pull in a string or cable"], ["Grym cydeffaith", "Resultant force", "Yr un grym sy'n cael yr un effaith â'r holl rymoedd gyda'i gilydd", "The single force with the same effect as all the forces together"]] }
    ] },
    { t: ["Deddfau Newton", "Newton's laws"], steps: [
      { r: [R`**Deddf 1af:** heb rym cydeffaith, mae gwrthrych yn aros yn llonydd neu'n dal i symud ar yr **un cyflymder**. (Mae car ar fuanedd cyson mewn llinell syth: mae'r grymoedd yn gytbwys.)

**2il ddeddf:** mae grym cydeffaith yn achosi cyflymiad:
$$F = ma$$`, R`**1st law:** with no resultant force, an object stays still or keeps moving at the **same velocity**. (A car at steady speed in a straight line: the forces are balanced.)

**2nd law:** a resultant force causes acceleration:
$$F = ma$$`],
        sym: [[R`$F$`, "grym cydeffaith", "resultant force", "N"], [R`$m$`, "màs", "mass", "kg"], [R`$a$`, "cyflymiad", "acceleration", R`m s$^{-2}$`]] },
      { ex: [R`Mae car $800$ kg yn cyflymu ar $2.5$ m s$^{-2}$. Beth yw'r grym cydeffaith arno?`, R`An $800$ kg car accelerates at $2.5$ m s$^{-2}$. What is the resultant force on it?`], s: [R`$F = ma = 800 \times 2.5 = 2000$ N`] },
      { r: [R`**3edd ddeddf:** grymoedd yn dod mewn **parau**. Os yw A yn gwthio B, mae B yn gwthio A **yn ôl** gyda grym **hafal a dirgroes**. Rheolau'r pâr:

• yr un **math** o rym (disgyrchiant ↔ disgyrchiant)
• yn gweithredu ar **ddau wrthrych gwahanol**

Enghraifft: mae'r Ddaear yn tynnu llyfr i lawr ($5$ N, disgyrchiant) ↔ mae'r llyfr yn tynnu'r Ddaear i fyny ($5$ N, disgyrchiant).`, R`**3rd law:** forces come in **pairs**. If A pushes B, B pushes A **back** with an **equal and opposite** force. Rules for the pair:

• the same **type** of force (gravity ↔ gravity)
• acting on **two different objects**

Example: the Earth pulls a book down ($5$ N, gravity) ↔ the book pulls the Earth up ($5$ N, gravity).`] },
      { mc: [R`Mae llyfr yn gorffwys ar fwrdd. Pam **nad** yw'r adwaith o'r bwrdd yn bâr trydedd ddeddf â phwysau'r llyfr?`, R`A book rests on a table. Why is the table's reaction **not** the third-law pair of the book's weight?`], o: [["Maen nhw'n gweithredu ar yr un gwrthrych, ac yn fathau gwahanol", "They act on the same object, and are different types"], ["Dydyn nhw ddim yn hafal", "They aren't equal"], ["Mae'r bwrdd yn llonydd", "The table is still"]], k: 0, w: [R`Mae'r ddau ar y llyfr: disgyrchiant a gwthiad cyswllt. Mae pâr go iawn ar wrthrychau gwahanol.`, R`Both act on the book: gravity and a contact push. A real pair acts on different objects.`] }
    ] },
    { t: ["Momentwm", "Momentum"], steps: [
      { r: [R`Pa un sy'n anoddach i'w stopio: lori araf neu bêl dennis gyflym? Mae'n dibynnu ar y **màs** a'r **cyflymder**. **Momentwm** sy'n cyfuno'r ddau:

$$p = mv$$

Mae'n fector (mae ganddo gyfeiriad). Os yw i'r dde yn bositif, mae symud i'r chwith yn negatif.`, R`Which is harder to stop: a slow lorry or a fast tennis ball? It depends on **mass** and **velocity**. **Momentum** combines the two:

$$p = mv$$

It's a vector (it has direction). If right is positive, moving left is negative.`],
        sym: [[R`$p$`, "momentwm", "momentum", R`kg m s$^{-1}$`], [R`$m$`, "màs", "mass", "kg"], [R`$v$`, "cyflymder", "velocity", R`m s$^{-1}$`]] },
      { r: [R`Mae Newton wedi dweud y peth pwysicaf am rym: **grym = cyfradd newid momentwm**.

$$F = \frac{\Delta p}{\Delta t}$$

Mae $\Delta$ (delta) yn golygu "newid yn". Felly grym = (newid yn y momentwm) ÷ (amser mae'n ei gymryd). Dyma pam mae bagiau aer yn helpu: maen nhw'n gwneud $\Delta t$ yn hirach, felly mae'r grym yn llai.`, R`Newton said the most important thing about force: **force = rate of change of momentum**.

$$F = \frac{\Delta p}{\Delta t}$$

$\Delta$ (delta) means "change in". So force = (change in momentum) ÷ (time it takes). This is why airbags help: they make $\Delta t$ longer, so the force is smaller.`] },
      { ex: [R`Mae pêl $0.20$ kg yn taro wal ar $10$ m s$^{-1}$ ac yn bownsio'n ôl ar $8.0$ m s$^{-1}$. Mae'r cyswllt yn para $0.040$ s. Beth yw'r grym cymedrig?`, R`A $0.20$ kg ball hits a wall at $10$ m s$^{-1}$ and bounces back at $8.0$ m s$^{-1}$. Contact lasts $0.040$ s. What is the mean force?`], s: [[R`Dewiswch gyfeiriad: tuag at y wal $= +$. Felly $u = +10$, $v = -8.0$.`, R`Newid cyflymder: $v - u = -8.0 - 10 = -18$ m s$^{-1}$ (mae'n newid **18**, nid 2!)`, R`$\Delta p = 0.20 \times 18 = 3.6$ kg m s$^{-1}$`, R`$F = \dfrac{3.6}{0.040} = 90$ N`], [R`Pick a direction: towards the wall $= +$. So $u = +10$, $v = -8.0$.`, R`Change in velocity: $v - u = -8.0 - 10 = -18$ m s$^{-1}$ (it changes by **18**, not 2!)`, R`$\Delta p = 0.20 \times 18 = 3.6$ kg m s$^{-1}$`, R`$F = \dfrac{3.6}{0.040} = 90$ N`]] }
    ] },
    { t: ["Gwrthdrawiadau", "Collisions"], steps: [
      { r: [R`**Cadwraeth momentwm:** mewn **system gaeedig (ynysig)**, h.y. pan nad oes grym allanol cydeffaith (neu pan fo'r ysgogiad allanol yn ddibwys), mae cyfanswm y momentwm **cyn** = cyfanswm y momentwm **ar ôl**. Mae hyn yn wir ar gyfer **pob** gwrthdrawiad a ffrwydrad.

Ond mae **egni cinetig** (egni symud) yn wahanol:
• **Elastig:** egni cinetig yr un fath cyn ac ar ôl (prin: gwrthdrawiadau atomau).
• **Anelastig:** mae rhywfaint o'r egni cinetig yn cael ei **drosglwyddo** i ffurfiau eraill (gwres, sain, anffurfio). Mae **cyfanswm** yr egni'n dal wedi'i gadw.`, R`**Conservation of momentum:** in a **closed (isolated) system**, i.e. when there is no resultant external force (or the external impulse is negligible), total momentum **before** = total momentum **after**. This holds for **every** collision and explosion.

But **kinetic energy** (movement energy) is different:
• **Elastic:** kinetic energy is the same before and after (rare: atom collisions).
• **Inelastic:** some kinetic energy is **transferred** to other forms (heat, sound, deformation). The **total** energy is still conserved.`],
        g: { x: [0, 10], y: [0, 3], equal: 1, axes: 0, polys: [[[[1, 0.3], [3, 0.3], [3, 1.5], [1, 1.5]], 0, 0.6], [[[6, 0.3], [7.4, 0.3], [7.4, 1.3], [6, 1.3]], 2, 0.6]], lines: [[0, 0.3, 10, 0.3, 9], ARROW(3.2, 0.9, 5, 0.9, 1)], txt: [[2, 2.0, "3.0 kg", 0], [6.7, 1.8, "1.0 kg", 2], [4.1, 1.4, "4.0 m/s", 1]], cap: [R`Cyn: troli $3.0$ kg yn symud ar $4.0$ m s$^{-1}$, troli $1.0$ kg yn llonydd.`, R`Before: a $3.0$ kg trolley moving at $4.0$ m s$^{-1}$, a $1.0$ kg trolley at rest.`] } },
      { ex: [R`Mae'r trolïau'n glynu wrth ei gilydd. Beth yw eu cyflymder ar ôl? A yw'n elastig?`, R`The trolleys stick together. What is their velocity after? Is it elastic?`], s: [[R`Momentwm cyn: $3.0 \times 4.0 + 1.0 \times 0 = 12$ kg m s$^{-1}$`, R`Momentwm ar ôl: $(3.0 + 1.0)v = 4.0v$`, R`$4.0v = 12 \Rightarrow v = 3.0$ m s$^{-1}$`, R`Egni cinetig ($\tfrac{1}{2}mv^2$) cyn: $\tfrac{1}{2}(3.0)(4.0)^2 = 24$ J. Ar ôl: $\tfrac{1}{2}(4.0)(3.0)^2 = 18$ J`, R`Mae $6$ J o egni cinetig wedi'i drosglwyddo i ffurfiau eraill: **anelastig**.`], [R`Momentum before: $3.0 \times 4.0 + 1.0 \times 0 = 12$ kg m s$^{-1}$`, R`Momentum after: $(3.0 + 1.0)v = 4.0v$`, R`$4.0v = 12 \Rightarrow v = 3.0$ m s$^{-1}$`, R`Kinetic energy ($\tfrac{1}{2}mv^2$) before: $\tfrac{1}{2}(3.0)(4.0)^2 = 24$ J. After: $\tfrac{1}{2}(4.0)(3.0)^2 = 18$ J`, R`$6$ J of kinetic energy has been transferred to other forms: **inelastic**.`]] },
      { mc: [R`Mewn unrhyw wrthdrawiad mewn system gaeedig, beth sydd **bob amser** wedi'i gadw?`, R`In any collision in a closed system, what is **always** conserved?`], o: [["Momentwm", "Momentum"], ["Egni cinetig", "Kinetic energy"], ["Cyflymder", "Velocity"]], k: 0, w: [R`Mewn system gaeedig, mae momentwm bob amser wedi'i gadw; dim ond mewn gwrthdrawiadau elastig mae egni cinetig wedi'i gadw (ond mae cyfanswm yr egni bob amser wedi'i gadw).`, R`In a closed system momentum is always conserved; kinetic energy only in elastic collisions (but total energy is always conserved).`] }
    ] }
  ] },

  // ======================= 1.4 ENERGY =======================
  "p-energy": { parts: [
    { t: ["Gwaith: trosglwyddo egni", "Work: transferring energy"], steps: [
      { r: [R`Mewn ffiseg, mae **gwaith** yn cael ei wneud pan fo grym yn symud rhywbeth. Gwaith = egni wedi'i drosglwyddo. Uned: **joule (J)**.

$$W = Fx\cos\theta$$

Dim ond y darn o'r grym sydd **i gyfeiriad y symudiad** sy'n cyfrif. Os yw'r grym ar ongl $\theta$ i'r symudiad, y darn hwnnw yw $F\cos\theta$ (fel wrth gydrannu).`, R`In physics, **work** is done when a force moves something. Work = energy transferred. Unit: **joule (J)**.

$$W = Fx\cos\theta$$

Only the part of the force **in the direction of motion** counts. If the force is at angle $\theta$ to the motion, that part is $F\cos\theta$ (just like resolving).`],
        sym: [[R`$W$`, "gwaith a wneir", "work done", "J"], [R`$F$`, "grym", "force", "N"], [R`$x$`, "pellter a symudwyd", "distance moved", "m"], [R`$\theta$`, "ongl rhwng y grym a'r symudiad", "angle between force and motion", "°"]],
        g: { x: [0, 10], y: [0, 4.5], equal: 1, axes: 0, polys: [[[[1, 0.3], [3.4, 0.3], [3.4, 1.8], [1, 1.8]], 0, 0.3]], lines: [[0, 0.3, 10, 0.3, 9], ARROW(3.4, 1.05, 5.4, 4.5, 1), [3.4, 1.05, 6.2, 1.05, 3, "dash"], ARROW(3.6, -0.0, 8.8, 0, 2)], txt: [[4.9, 3.0, "30 N", 1], [4.2, 1.45, "60°", 9], [6.2, -0.4, "8.0 m", 2]], cap: [R`Tynnu bocs gyda grym ar ongl.`, R`Pulling a box with an angled force.`] } },
      { ex: [R`Mae grym $30$ N ar $60°$ i'r llorwedd yn tynnu bocs $8.0$ m. Faint o waith sy'n cael ei wneud?`, R`A $30$ N force at $60°$ to the horizontal pulls a box $8.0$ m. How much work is done?`], s: [R`$W = Fx\cos\theta = 30 \times 8.0 \times \cos 60°$`, R`$= 240 \times 0.5 = 120$ J`] }
    ] },
    { t: ["Mathau o egni", "Types of energy"], steps: [
      { r: [R`Tri math o egni mecanyddol:`, R`Three types of mechanical energy:`],
        key: [["Egni cinetig", "Kinetic energy", R`Egni symud: $E_k = \tfrac{1}{2}mv^2$`, R`Energy of movement: $E_k = \tfrac{1}{2}mv^2$`], ["Egni potensial disgyrchiant", "Gravitational potential energy", R`Egni o fod yn uchel: $\Delta E_p = mg\Delta h$`, R`Energy from being high up: $\Delta E_p = mg\Delta h$`], ["Egni potensial elastig", "Elastic potential energy", R`Egni wedi'i storio mewn sbring wedi'i ymestyn: $\tfrac{1}{2}kx^2$`, R`Energy stored in a stretched spring: $\tfrac{1}{2}kx^2$`]],
        sym: [[R`$m$`, "màs", "mass", "kg"], [R`$v$`, "buanedd", "speed", R`m s$^{-1}$`], [R`$g$`, "cryfder disgyrchiant, $9.81$", "gravitational field strength, $9.81$", R`N kg$^{-1}$`], [R`$\Delta h$`, "newid mewn uchder", "change in height", "m"], [R`$k$`, "cysonyn sbring: pa mor anystwyth", "spring constant: how stiff", R`N m$^{-1}$`], [R`$x$`, "estyniad: faint mae wedi ymestyn", "extension: how much it has stretched", "m"]] },
      { ex: [R`Mae sbring gyda $k = 400$ N m$^{-1}$ yn cael ei ymestyn $3.0$ cm. Faint o egni sydd wedi'i storio?`, R`A spring with $k = 400$ N m$^{-1}$ is stretched by $3.0$ cm. How much energy is stored?`], s: [[R`Trowch cm yn m **yn gyntaf**: $3.0$ cm $= 0.030$ m`, R`$\tfrac{1}{2}kx^2 = \tfrac{1}{2} \times 400 \times 0.030^2$`, R`$= 0.18$ J`], [R`Convert cm to m **first**: $3.0$ cm $= 0.030$ m`, R`$\tfrac{1}{2}kx^2 = \tfrac{1}{2} \times 400 \times 0.030^2$`, R`$= 0.18$ J`]] }
    ] },
    { t: ["Cadwraeth egni", "Conservation of energy"], steps: [
      { r: [R`Nid yw egni byth yn cael ei greu na'i ddinistrio: dim ond newid ffurf. Pan fo carreg yn cwympo, mae egni potensial yn troi'n egni cinetig. Heb wrthiant aer:

$$mgh = \tfrac{1}{2}mv^2$$`, R`Energy is never created or destroyed: it only changes form. When a stone falls, potential energy turns into kinetic energy. With no air resistance:

$$mgh = \tfrac{1}{2}mv^2$$`] },
      { ex: [R`Mae carreg yn cwympo $3.0$ m o ddisymudedd. Pa mor gyflym mae'n mynd ar y gwaelod?`, R`A stone falls $3.0$ m from rest. How fast is it going at the bottom?`], s: [[R`$mgh = \tfrac{1}{2}mv^2$: mae'r $m$ yn canslo!`, R`$v^2 = 2gh = 2 \times 9.81 \times 3.0 = 58.9$`, R`$v = 7.67$ m s$^{-1}$`], [R`$mgh = \tfrac{1}{2}mv^2$: the $m$ cancels!`, R`$v^2 = 2gh = 2 \times 9.81 \times 3.0 = 58.9$`, R`$v = 7.67$ m s$^{-1}$`]] }
    ] },
    { t: ["Pŵer ac effeithlonrwydd", "Power and efficiency"], steps: [
      { r: [R`**Pŵer** yw pa mor **gyflym** mae egni'n cael ei drosglwyddo. Uned: **wat (W)** $=$ joule yr eiliad.

$$P = \frac{W}{t}$$

**Effeithlonrwydd** yw pa ran o'r egni sy'n ddefnyddiol:
$$\text{effeithlonrwydd} = \frac{\text{egni defnyddiol allan}}{\text{cyfanswm egni i mewn}} \times 100\%$$`, R`**Power** is how **fast** energy is transferred. Unit: **watt (W)** $=$ joule per second.

$$P = \frac{W}{t}$$

**Efficiency** is how much of the energy is useful:
$$\text{efficiency} = \frac{\text{useful energy out}}{\text{total energy in}} \times 100\%$$`] },
      { ex: [R`Mae modur yn codi $15$ kg drwy $2.0$ m mewn $5.0$ s. Beth yw ei bŵer defnyddiol?`, R`A motor lifts $15$ kg through $2.0$ m in $5.0$ s. What is its useful power?`], s: [[R`Egni a enillwyd: $mgh = 15 \times 9.81 \times 2.0 = 294.3$ J`, R`$P = \dfrac{294.3}{5.0} = 58.9$ W`], [R`Energy gained: $mgh = 15 \times 9.81 \times 2.0 = 294.3$ J`, R`$P = \dfrac{294.3}{5.0} = 58.9$ W`]] },
      { mc: [R`Mae dau fodur yn codi'r un llwyth i'r un uchder. Mae A yn cymryd $2$ s a B yn cymryd $4$ s. Pa un sydd â mwy o bŵer?`, R`Two motors lift the same load to the same height. A takes $2$ s and B takes $4$ s. Which has more power?`], o: [["A: yr un egni mewn llai o amser", "A: the same energy in less time"], ["B", "B"], ["Yr un pŵer", "The same power"]], k: 0, w: [R`Yr un gwaith, ond mae A yn ei wneud ddwywaith mor gyflym: dwywaith y pŵer.`, R`The same work, but A does it twice as fast: twice the power.`] }
    ] }
  ] },

  // ======================= 1.5 SOLIDS UNDER STRESS =======================
  "p-solids": { parts: [
    { t: ["Ymestyn sbring: deddf Hooke", "Stretching a spring: Hooke's law"], steps: [
      { r: [R`Hongiwch bwysau ar sbring: mae'n ymestyn. Dyblwch y pwysau: mae'n ymestyn ddwywaith mor bell. Dyma **ddeddf Hooke**:

$$F = kx$$

Mae hyn yn wir hyd at y **terfan cyfrannedd**. Ar ôl hynny, mae'r graff yn crymu.`, R`Hang a weight on a spring: it stretches. Double the weight: it stretches twice as far. This is **Hooke's law**:

$$F = kx$$

This holds up to the **limit of proportionality**. After that, the graph curves.`],
        sym: [[R`$F$`, "grym (llwyth)", "force (load)", "N"], [R`$k$`, "cysonyn sbring: mawr = anystwyth", "spring constant: large = stiff", R`N m$^{-1}$`], [R`$x$`, "estyniad: hyd newydd − hyd gwreiddiol", "extension: new length − original length", "m"]] },
      { r: [R`**Elastig:** mae'n mynd yn ôl i'w siâp gwreiddiol pan fyddwch chi'n tynnu'r grym. **Plastig:** mae wedi newid siâp am byth. Y pwynt rhwng y ddau yw'r **terfan elastig**.

Mae'r egni sydd wedi'i storio = arwynebedd o dan graff grym–estyniad $= \tfrac{1}{2}Fx$.`, R`**Elastic:** it goes back to its original shape when you remove the force. **Plastic:** it has changed shape permanently. The point between the two is the **elastic limit**.

The energy stored = area under the force–extension graph $= \tfrac{1}{2}Fx$.`] }
    ] },
    { t: ["Straen, straen tynnol a modwlws Young", "Stress, strain and the Young modulus"], steps: [
      { r: [R`Problem: mae gwifren drwchus yn ymestyn llai na gwifren denau o'r un defnydd, ac mae gwifren hir yn ymestyn mwy nag un fer. Felly nid yw $k$ yn dweud wrthym am y **defnydd** ei hun. Ateb: rhannwch yn ôl maint.`, R`Problem: a thick wire stretches less than a thin wire of the same material, and a long wire stretches more than a short one. So $k$ doesn't tell us about the **material** itself. Solution: divide by size.`],
        key: [["Straen", "Stress", R`Grym ÷ arwynebedd trawstoriad: $\sigma = \dfrac{F}{A}$ (Pa)`, R`Force ÷ cross-sectional area: $\sigma = \dfrac{F}{A}$ (Pa)`], ["Straen tynnol", "Strain", R`Estyniad ÷ hyd gwreiddiol: $\varepsilon = \dfrac{\Delta l}{l}$ (dim uned)`, R`Extension ÷ original length: $\varepsilon = \dfrac{\Delta l}{l}$ (no unit)`], ["Modwlws Young", "Young modulus", R`Straen ÷ straen tynnol: $E = \dfrac{\sigma}{\varepsilon}$: pa mor anystwyth yw'r **defnydd**`, R`Stress ÷ strain: $E = \dfrac{\sigma}{\varepsilon}$: how stiff the **material** is`]],
        sym: [[R`$\sigma$`, "straen ('sigma')", "stress ('sigma')", R`Pa $=$ N m$^{-2}$`], [R`$A$`, "arwynebedd trawstoriad (y toriad ar draws)", "cross-sectional area (the cut across)", R`m$^2$`], [R`$\varepsilon$`, "straen tynnol ('epsilon')", "strain ('epsilon')", "—"], [R`$E$`, "modwlws Young", "Young modulus", "Pa"]] },
      { ex: [R`Mae gwifren $2.00$ m o hyd, arwynebedd $4.0 \times 10^{-7}$ m$^2$, yn ymestyn $2.0$ mm o dan $100$ N. Darganfyddwch y modwlws Young.`, R`A wire $2.00$ m long, area $4.0 \times 10^{-7}$ m$^2$, stretches $2.0$ mm under $100$ N. Find the Young modulus.`], s: [[R`Straen: $\sigma = \dfrac{100}{4.0 \times 10^{-7}} = 2.5 \times 10^8$ Pa`, R`Straen tynnol: $\varepsilon = \dfrac{2.0 \times 10^{-3}}{2.00} = 1.0 \times 10^{-3}$ (mm → m!)`, R`$E = \dfrac{2.5 \times 10^8}{1.0 \times 10^{-3}} = 2.5 \times 10^{11}$ Pa`], [R`Stress: $\sigma = \dfrac{100}{4.0 \times 10^{-7}} = 2.5 \times 10^8$ Pa`, R`Strain: $\varepsilon = \dfrac{2.0 \times 10^{-3}}{2.00} = 1.0 \times 10^{-3}$ (mm → m!)`, R`$E = \dfrac{2.5 \times 10^8}{1.0 \times 10^{-3}} = 2.5 \times 10^{11}$ Pa`]] },
      { mc: [R`Beth yw'r egni straen sydd wedi'i storio yn y wifren honno ($F = 100$ N, $x = 2.0$ mm)?`, R`What is the strain energy stored in that wire ($F = 100$ N, $x = 2.0$ mm)?`], o: [[R`$0.10$ J`, R`$0.10$ J`], [R`$0.20$ J`, R`$0.20$ J`], [R`$100$ J`, R`$100$ J`]], k: 0, w: [R`$\tfrac{1}{2}Fx = \tfrac{1}{2} \times 100 \times 0.0020 = 0.10$ J.`, R`$\tfrac{1}{2}Fx = \tfrac{1}{2} \times 100 \times 0.0020 = 0.10$ J.`] }
    ] },
    { t: ["Sut mae defnyddiau gwahanol yn ymddwyn", "How different materials behave"], steps: [
      { r: [R`**Metelau** (fel copr) yn **grisialog**: atomau mewn rhesi taclus. Mae ganddynt ddiffygion o'r enw **dadleoliadau**. Pan fo straen mawr, mae'r rhesi'n llithro dros ei gilydd drwy'r dadleoliadau: dyna **anffurfiad plastig**. Dyna pam mae copr yn **hydwyth** (gellir ei dynnu'n wifren).`, R`**Metals** (like copper) are **crystalline**: atoms in neat rows. They have defects called **dislocations**. Under large stress, rows slide over each other via the dislocations: that's **plastic deformation**. That's why copper is **ductile** (it can be drawn into wire).`],
        g: { x: [0, 10], y: [0, 10], xt: 2, yt: 2, fns: [{ f: (e) => e < 2 ? 3.5 * e : e < 2.5 ? 7 + 0.4 * (e - 2) : e < 8 ? 7.2 + 2.2 * Math.sqrt((e - 2.5) / 5.5) : 9.4 - 0.6 * (e - 8) ** 2, to: 9 }, { f: (e) => 3.6 * e, to: 2.2, c: 1 }], pts: [[2, 7, "", 0], [2.2, 7.92, "", 1], [8, 9.4, "", 0], [9, 8.8, "", 0]], txt: [[2.25, 6.35, ["terfan elastig", "elastic limit"], 0, "start"], [2.0, 8.55, ["brau: torri", "brittle: snaps"], 1, "end"], [8, 9.85, ["straen mwyaf", "max stress"], 0], [9.1, 8.15, ["torri", "breaks"], 0], [9.4, 0.5, ["straen tynnol", "strain"], 3, "end"], [0.4, 9.6, ["straen", "stress"], 3, "start"]], cap: [R`Lliw: metel hydwyth. Coch: defnydd brau fel gwydr, sy'n torri heb anffurfiad plastig.`, R`Colour: a ductile metal. Red: a brittle material like glass, which snaps with no plastic deformation.`] } },
      { r: [R`**Brau** (gwydr, ceramig): **amorffaidd** (atomau'n anhrefnus), dim dadleoliadau i symud. Mae crac bach yn lledu ac mae'n torri'n sydyn.

**Rwber:** **polymer**, cadwyni hir wedi'u plygu. Mae'n ymestyn yn hawdd wrth i'r cadwyni sythu. Pan fyddwch chi'n ei ddadlwytho, mae llai o egni'n dod allan nag a aeth i mewn: mae'r gwahaniaeth yn troi'n **wres**. Mae hyn yn ffurfio dolen ar y graff: **hysteresis**.`, R`**Brittle** (glass, ceramics): **amorphous** (atoms jumbled), no dislocations to move. A tiny crack spreads and it snaps suddenly.

**Rubber:** a **polymer**, long tangled chains. It stretches easily as the chains straighten. When you unload it, less energy comes out than went in: the difference becomes **heat**. This makes a loop on the graph: **hysteresis**.`] },
      { mc: [R`Mae'r ddolen ar graff llwytho–dadlwytho rwber yn cynrychioli…`, R`The loop on rubber's loading–unloading graph represents…`], o: [["Egni wedi'i drosglwyddo'n wres", "Energy transferred as heat"], ["Egni wedi'i storio yn y rwber", "Energy stored in the rubber"], ["Modwlws Young", "The Young modulus"]], k: 0, w: [R`Hysteresis: egni i mewn wrth lwytho − egni allan wrth ddadlwytho = gwres.`, R`Hysteresis: energy in when loading − energy out when unloading = heat.`] }
    ] }
  ] },

  // ======================= 1.6 STARS =======================
  "p-stars": { parts: [
    { t: ["Golau o wrthrychau poeth", "Light from hot objects"], steps: [
      { r: [R`Mae popeth poeth yn tywynnu. Mae hob trydan yn tywynnu'n goch tywyll; mae ffilament lamp yn felyn-gwyn; mae'r sêr poethaf yn las. **Po boethaf, y byrraf yw'r donfedd sy'n disgleirio fwyaf.**

**Corff du** yw gwrthrych delfrydol sy'n amsugno **pob** pelydriad sy'n ei daro, ac yn allyrru sbectrwm sy'n dibynnu ar ei **dymheredd yn unig**. Mae sêr yn ymddwyn yn debyg iawn i gyrff du.`, R`Everything hot glows. An electric hob glows dull red; a lamp filament is yellow-white; the hottest stars are blue. **The hotter it is, the shorter the wavelength that shines brightest.**

A **black body** is an ideal object that absorbs **all** radiation hitting it, and emits a spectrum that depends **only on its temperature**. Stars behave very like black bodies.`],
        g: { x: [0, 2.5], y: [0, 1.1], xt: 0.5, yt: 0.25, fns: [{ f: (l) => l < 0.05 ? NaN : planck(l, 6000) / planck(0.483, 6000), c: 2 }, { f: (l) => l < 0.05 ? NaN : planck(l, 4500) / planck(0.483, 6000), c: 1 }], pts: [[0.483, 1, "6000 K", 2], [0.644, 0.316, "4500 K", 1]], txt: [[2.4, 0.06, "λ / μm", 3, "end"], [0.05, 1.05, ["dwysedd", "intensity"], 3, "start"]], cap: [R`Mae'r seren boethach (glas) yn disgleirio mwy **ac** mae ei brig ar donfedd fyrrach.`, R`The hotter star (blue) shines more **and** its peak is at a shorter wavelength.`] } },
      { r: [R`**Deddf Wien** yn dweud ble mae'r brig:
$$\lambda_{\max} T = W, \quad W = 2.90 \times 10^{-3} \text{ m K}$$

Felly $T = \dfrac{2.90 \times 10^{-3}}{\lambda_{\max}}$.`, R`**Wien's law** tells you where the peak is:
$$\lambda_{\max} T = W, \quad W = 2.90 \times 10^{-3} \text{ m K}$$

So $T = \dfrac{2.90 \times 10^{-3}}{\lambda_{\max}}$.`],
        sym: [[R`$\lambda_{\max}$`, "y donfedd lle mae'r sbectrwm ar ei brig ('lambda')", "the wavelength where the spectrum peaks ('lambda')", "m"], [R`$T$`, "tymheredd arwyneb mewn **kelvin**", "surface temperature in **kelvin**", "K"], [R`$W$`, "cysonyn Wien", "Wien's constant", "m K"]] },
      { ex: [R`Mae brig sbectrwm seren ar $400$ nm. Beth yw ei thymheredd arwyneb?`, R`A star's spectrum peaks at $400$ nm. What is its surface temperature?`], s: [[R`$400$ nm $= 400 \times 10^{-9}$ m (mae "n" = nano = $10^{-9}$)`, R`$T = \dfrac{2.90 \times 10^{-3}}{400 \times 10^{-9}} = 7250$ K (poethach na'r Haul)`], [R`$400$ nm $= 400 \times 10^{-9}$ m ("n" = nano = $10^{-9}$)`, R`$T = \dfrac{2.90 \times 10^{-3}}{400 \times 10^{-9}} = 7250$ K (hotter than the Sun)`]] }
    ] },
    { t: ["Pa mor bwerus yw seren?", "How powerful is a star?"], steps: [
      { r: [R`**Goleuedd** ($P$) seren yw cyfanswm y pŵer mae'n ei allyrru (W). **Deddf Stefan:**

$$P = \sigma A T^4$$

Mae seren yn sffêr, felly $A = 4\pi r^2$. Sylwch ar y $T^4$: dyblwch y tymheredd → $2^4 = 16$ gwaith y pŵer!`, R`A star's **luminosity** ($P$) is the total power it emits (W). **Stefan's law:**

$$P = \sigma A T^4$$

A star is a sphere, so $A = 4\pi r^2$. Notice the $T^4$: double the temperature → $2^4 = 16$ times the power!`],
        sym: [[R`$P$`, "goleuedd (pŵer cyfan)", "luminosity (total power)", "W"], [R`$\sigma$`, R`cysonyn Stefan, $5.67 \times 10^{-8}$`, R`Stefan constant, $5.67 \times 10^{-8}$`, R`W m$^{-2}$ K$^{-4}$`], [R`$A$`, R`arwynebedd arwyneb $= 4\pi r^2$`, R`surface area $= 4\pi r^2$`, R`m$^2$`], [R`$T$`, "tymheredd arwyneb", "surface temperature", "K"]] },
      { ex: [R`Mae gan seren radiws $1.4 \times 10^9$ m a $T = 4000$ K. Darganfyddwch ei goleuedd.`, R`A star has radius $1.4 \times 10^9$ m and $T = 4000$ K. Find its luminosity.`], s: [[R`$A = 4\pi r^2 = 4\pi(1.4 \times 10^9)^2 = 2.46 \times 10^{19}$ m$^2$`, R`$P = 5.67 \times 10^{-8} \times 2.46 \times 10^{19} \times 4000^4$`, R`$= 3.58 \times 10^{26}$ W`], [R`$A = 4\pi r^2 = 4\pi(1.4 \times 10^9)^2 = 2.46 \times 10^{19}$ m$^2$`, R`$P = 5.67 \times 10^{-8} \times 2.46 \times 10^{19} \times 4000^4$`, R`$= 3.58 \times 10^{26}$ W`]] },
      { r: [R`Wrth i olau deithio i ffwrdd, mae'n lledu dros sffêr fwy a mwy. **Dwysedd** ($I$) yw'r pŵer sy'n taro pob m$^2$:

$$I = \frac{P}{4\pi d^2}$$

Dyma'r **ddeddf sgwâr gwrthdro**: dwywaith mor bell → $\tfrac{1}{4}$ mor ddisglair.`, R`As light travels away, it spreads over a bigger and bigger sphere. **Intensity** ($I$) is the power hitting each m$^2$:

$$I = \frac{P}{4\pi d^2}$$

This is the **inverse square law**: twice as far → $\tfrac{1}{4}$ as bright.`],
        sym: [[R`$I$`, "dwysedd", "intensity", R`W m$^{-2}$`], [R`$d$`, "pellter o'r seren", "distance from the star", "m"]] },
      { mc: [R`Mae seren $3$ gwaith ymhellach i ffwrdd. Sut mae ei dwysedd yn newid?`, R`A star is $3$ times further away. How does its intensity change?`], o: [[R`$\tfrac{1}{9}$`, R`$\tfrac{1}{9}$`], [R`$\tfrac{1}{3}$`, R`$\tfrac{1}{3}$`], [R`$\times 9$`, R`$\times 9$`]], k: 0, w: [R`Sgwâr gwrthdro: $\dfrac{1}{3^2} = \dfrac{1}{9}$.`, R`Inverse square: $\dfrac{1}{3^2} = \dfrac{1}{9}$.`] }
    ] },
    { t: ["Llinellau mewn sbectrwm", "Lines in a spectrum"], steps: [
      { r: [R`Mae sbectrwm seren yn enfys di-dor gyda **llinellau tywyll** arni. Pam? Mae'r golau o'r tu mewn poeth yn pasio drwy **nwy oerach** yn haenau allanol y seren. Mae atomau yn y nwy hwnnw'n **amsugno** tonfeddi penodol yn unig: un patrwm ar gyfer pob elfen, fel olion bysedd.

Felly mae'r llinellau'n dangos **o beth mae'r seren wedi'i gwneud**. Mae seryddwyr hefyd yn edrych ar yr holl sbectrwm (radio i belydrau X): **seryddiaeth aml-donfedd**.`, R`A star's spectrum is a continuous rainbow with **dark lines** across it. Why? Light from the hot inside passes through **cooler gas** in the star's outer layers. Atoms in that gas **absorb** only particular wavelengths: one pattern for each element, like fingerprints.

So the lines show **what the star is made of**. Astronomers also look across the whole spectrum (radio to X-rays): **multiwavelength astronomy**.`],
        g: { x: [370, 760], y: [-0.55, 1.2], H: 190, axes: 0, spectrum: [380, 750, 0.15, 0.75], lines: [[434, 0.15, 434, 0.75, 9], [486, 0.15, 486, 0.75, 9], [589, 0.15, 589, 0.75, 9], [656, 0.15, 656, 0.75, 9], [380, 0.02, 750, 0.02, 3], ...[400, 450, 500, 550, 600, 650, 700, 750].map((l) => [l, 0.02, l, -0.07, 3])], txt: [[434, 0.95, "Hγ", 9], [486, 0.95, "Hβ", 9], [589, 0.95, "Na", 9], [656, 0.95, "Hα", 9], ...[400, 500, 600, 700].map((l) => [l, -0.33, String(l), 3]), [750, -0.33, "λ / nm", 3, "end"]], cap: [R`Sbectrwm amsugno: llinellau tywyll lle mae hydrogen (434, 486, 656 nm) a sodiwm (589 nm) wedi amsugno golau.`, R`Absorption spectrum: dark lines where hydrogen (434, 486, 656 nm) and sodium (589 nm) have absorbed light.`] } },
      { mc: [R`Beth sy'n achosi'r llinellau tywyll?`, R`What causes the dark lines?`], o: [["Nwy oerach yn yr haenau allanol yn amsugno tonfeddi penodol", "Cooler gas in the outer layers absorbing particular wavelengths"], ["Y seren yn rhy boeth", "The star being too hot"], ["Llwch yn awyrgylch y Ddaear", "Dust in the Earth's atmosphere"]], k: 0, w: [R`Mae pob elfen yn amsugno ei thonfeddi ei hun.`, R`Each element absorbs its own wavelengths.`] }
    ] }
  ] },

  // ======================= 1.7 PARTICLES =======================
  "p-particles": { parts: [
    { t: ["Beth sydd y tu mewn i atom?", "What is inside an atom?"], steps: [
      { r: [R`Gadewch i ni chwyddo i mewn, gam wrth gam:

**1.** Mae popeth wedi'i wneud o **atomau**.
**2.** Mae gan atom **niwclews** bach yn y canol, gydag **electronau** yn symud o'i gwmpas.
**3.** Mae'r niwclews wedi'i wneud o **brotonau** (gwefr $+$) a **niwtronau** (dim gwefr).
**4.** Mae protonau a niwtronau eu hunain wedi'u gwneud o ronynnau llai fyth: **cwarciau**.

Mae'n ymddangos nad oes gan electronau a chwarciau unrhyw beth llai y tu mewn iddynt: maen nhw'n **ronynnau sylfaenol**.`, R`Let's zoom in, step by step:

**1.** Everything is made of **atoms**.
**2.** An atom has a tiny **nucleus** in the centre, with **electrons** moving around it.
**3.** The nucleus is made of **protons** (charge $+$) and **neutrons** (no charge).
**4.** Protons and neutrons are themselves made of even smaller particles: **quarks**.

Electrons and quarks seem to have nothing smaller inside: they are **fundamental particles**.`],
        g: { x: [0, 12], y: [0, 4.2], equal: 1, axes: 0, par: [{ p: (t) => [2 + 1.7 * Math.cos(t), 2 + 1.7 * Math.sin(t)], t: [0, 2 * Math.PI], c: 3, dash: 1 }, { p: (t) => [6.2 + 1.3 * Math.cos(t), 2 + 1.3 * Math.sin(t)], t: [0, 2 * Math.PI], c: 3 }, { p: (t) => [10 + 1.3 * Math.cos(t), 2 + 1.3 * Math.sin(t)], t: [0, 2 * Math.PI], c: 1 }], pts: [[2, 2, "", 1], [3.2, 3.2, "e⁻", 2], [0.6, 1.3, "e⁻", 2], [5.8, 2.3, "", 1], [6.5, 2.4, "", 3], [6.1, 1.6, "", 3], [6.6, 1.7, "", 1], [9.5, 2.4, "u", 1], [10.5, 2.4, "u", 1], [10, 1.4, "d", 2]], lines: [ARROW(3.8, 2, 4.8, 2, 9), ARROW(7.6, 2, 8.6, 2, 9)], txt: [[2, 0.05, "atom", 9], [6.2, 0.4, ["niwclews", "nucleus"], 9], [10, 0.4, "proton = uud", 1]], cap: [R`Atom → niwclews (protonau coch, niwtronau llwyd) → proton wedi'i wneud o dri chwarc.`, R`Atom → nucleus (red protons, grey neutrons) → a proton made of three quarks.`] } },
      { mc: [R`Pa un o'r rhain sy'n ronyn **sylfaenol** (dim byd llai y tu mewn)?`, R`Which of these is a **fundamental** particle (nothing smaller inside)?`], o: [["Electron", "Electron"], ["Proton", "Proton"], ["Niwtron", "Neutron"]], k: 0, w: [R`Mae protonau a niwtronau wedi'u gwneud o gwarciau. Mae'r electron yn sylfaenol.`, R`Protons and neutrons are made of quarks. The electron is fundamental.`] }
    ] },
    { t: ["Cwarciau", "Quarks"], steps: [
      { r: [R`Ar gyfer y cwrs hwn, mae angen dau gwarc arnoch chi. Mae gan bob un **wefr ffracsiynol**, wedi'i mesur mewn unedau o $e$ (gwefr y proton):`, R`For this course, you need two quarks. Each has a **fractional charge**, measured in units of $e$ (the proton's charge):`],
        sym: [[R`$u$`, "cwarc **i fyny** (up)", "**up** quark", R`$+\tfrac{2}{3}e$`], [R`$d$`, "cwarc **i lawr** (down)", "**down** quark", R`$-\tfrac{1}{3}e$`]] },
      { r: [R`I gael gwefr gronyn, **adiwch** wefrau ei gwarciau:

**Proton** $= uud$: $\;+\tfrac{2}{3} + \tfrac{2}{3} - \tfrac{1}{3} = +1$ ✓

**Niwtron** $= udd$: $\;+\tfrac{2}{3} - \tfrac{1}{3} - \tfrac{1}{3} = 0$ ✓`, R`To get a particle's charge, **add up** its quarks' charges:

**Proton** $= uud$: $\;+\tfrac{2}{3} + \tfrac{2}{3} - \tfrac{1}{3} = +1$ ✓

**Neutron** $= udd$: $\;+\tfrac{2}{3} - \tfrac{1}{3} - \tfrac{1}{3} = 0$ ✓`] },
      { ex: [R`Beth yw gwefr y gronyn $ddd$?`, R`What is the charge of the particle $ddd$?`], s: [R`$-\tfrac{1}{3} - \tfrac{1}{3} - \tfrac{1}{3} = -1$`, [R`Mae'n bodoli: y $\Delta^{-}$ ("delta minws").`, R`It exists: the $\Delta^{-}$ ("delta minus").`]] },
      { mc: [R`Pa gyfuniad o gwarciau sydd â gwefr sero?`, R`Which quark combination has zero charge?`], o: [[R`$udd$`, R`$udd$`], [R`$uud$`, R`$uud$`], [R`$uuu$`, R`$uuu$`]], k: 0, w: [R`$+\tfrac{2}{3} - \tfrac{1}{3} - \tfrac{1}{3} = 0$: dyna'r niwtron.`, R`$+\tfrac{2}{3} - \tfrac{1}{3} - \tfrac{1}{3} = 0$: that's the neutron.`] }
    ] },
    { t: ["Gwrthronynnau", "Antiparticles"], steps: [
      { r: [R`Mae gan bob gronyn **wrthronyn**: yr un màs, ond **gwefr ddirgroes** (a rhifau cwantwm dirgroes). Rydyn ni'n ysgrifennu gwrthronyn gyda llinell drosto: mae $\bar{u}$ ("gwrth-i-fyny") yn $-\tfrac{2}{3}e$.

• Gwrthronyn yr electron ($e^-$) yw'r **positron** ($e^+$).
• Pan fo gronyn a'i wrthronyn yn cyfarfod, maen nhw'n **difodi** ac yn troi'n egni (ffotonau).`, R`Every particle has an **antiparticle**: the same mass, but **opposite charge** (and opposite quantum numbers). We write an antiparticle with a bar over it: $\bar{u}$ ("anti-up") is $-\tfrac{2}{3}e$.

• The electron's ($e^-$) antiparticle is the **positron** ($e^+$).
• When a particle meets its antiparticle, they **annihilate** and turn into energy (photons).`] },
      { mc: [R`Beth yw gwefr gwrthgwarc i lawr, $\bar{d}$?`, R`What is the charge of an anti-down quark, $\bar{d}$?`], o: [[R`$+\tfrac{1}{3}e$`, R`$+\tfrac{1}{3}e$`], [R`$-\tfrac{1}{3}e$`, R`$-\tfrac{1}{3}e$`], [R`$-\tfrac{2}{3}e$`, R`$-\tfrac{2}{3}e$`]], k: 0, w: [R`$d$ yw $-\tfrac{1}{3}$, felly mae'r gwrthronyn yn $+\tfrac{1}{3}$.`, R`$d$ is $-\tfrac{1}{3}$, so the antiparticle is $+\tfrac{1}{3}$.`] }
    ] },
    { t: ["Teuluoedd gronynnau: hadronau a leptonau", "Particle families: hadrons and leptons"], steps: [
      { r: [R`Mae gronynnau'n cael eu rhannu'n deuluoedd:`, R`Particles are sorted into families:`],
        key: [["Hadronau", "Hadrons", "Gronynnau wedi'u gwneud o gwarciau. Maen nhw'n teimlo'r grym cryf.", "Particles made of quarks. They feel the strong force."], ["• Baryonau", "• Baryons", R`Hadronau gyda **3 chwarc**: proton ($uud$), niwtron ($udd$)`, R`Hadrons with **3 quarks**: proton ($uud$), neutron ($udd$)`], ["• Mesonau", "• Mesons", R`Hadronau gyda **cwarc + gwrthgwarc**: e.e. pion $\pi^+ = u\bar{d}$`, R`Hadrons with **quark + antiquark**: e.g. pion $\pi^+ = u\bar{d}$`], ["Leptonau", "Leptons", R`Gronynnau sylfaenol **heb** gwarciau: electron ($e^-$), niwtrino electron ($\nu_e$). Dydyn nhw ddim yn teimlo'r grym cryf.`, R`Fundamental particles **without** quarks: electron ($e^-$), electron neutrino ($\nu_e$). They don't feel the strong force.`]] },
      { r: [R`Mae'r **niwtrino** ($\nu$, "nw") yn lepton heb wefr a gyda bron dim màs. Mae biliynau'n pasio drwy eich corff bob eiliad heb gyffwrdd â dim!`, R`The **neutrino** ($\nu$, "nu") is a lepton with no charge and almost no mass. Billions pass through your body every second without touching anything!`] },
      { mc: [R`Beth yw meson?`, R`What is a meson?`], o: [["Cwarc + gwrthgwarc", "A quark + an antiquark"], ["Tri chwarc", "Three quarks"], ["Lepton", "A lepton"]], k: 0, w: [R`Baryon = 3 chwarc; meson = cwarc + gwrthgwarc.`, R`Baryon = 3 quarks; meson = quark + antiquark.`] }
    ] },
    { t: ["Y pedwar grym (rhyngweithiad)", "The four forces (interactions)"], steps: [
      { r: [R`Mae gronynnau'n gwthio, tynnu a newid ei gilydd drwy **bedwar rhyngweithiad** yn unig. ("Rhyngweithiad" yw'r gair mae ffisegwyr yn ei ddefnyddio am rym rhwng gronynnau.) Mae angen i chi wybod **pa ronynnau** mae pob un yn effeithio arnynt a **beth mae'n ei wneud**:`, R`Particles push, pull and change each other through only **four interactions**. ("Interaction" is the word physicists use for a force between particles.) You need to know **which particles** each one affects and **what it does**:`],
        key: [["Cryf", "Strong", R`**Y cryfaf**, ond pellter byr iawn. Yn dal cwarciau gyda'i gilydd mewn protonau a niwtronau, ac yn dal y niwclews gyda'i gilydd. Dim ond **hadronau** (cwarciau) sy'n ei deimlo.`, R`**The strongest**, but very short range. Holds quarks together inside protons and neutrons, and holds the nucleus together. Only **hadrons** (quarks) feel it.`], ["Electromagnetig (EM)", "Electromagnetic (EM)", R`Rhwng gronynnau **gyda gwefr**. Yn dal electronau mewn atomau, ac yn gyfrifol am gemeg, golau a thrydan.`, R`Between **charged** particles. Holds electrons in atoms, and is responsible for chemistry, light and electricity.`], ["Gwan", "Weak", R`**Yn newid un math o gwarc yn un arall** ($d \to u$). Dyma achos **dadfeiliad beta**. Yr unig ryngweithiad mae niwtrinos yn ei deimlo. Mae'n effeithio ar gwarciau **a** leptonau.`, R`**Changes one type of quark into another** ($d \to u$). This causes **beta decay**. The only interaction neutrinos feel. It affects quarks **and** leptons.`], ["Disgyrchiant", "Gravity", R`Rhwng popeth gyda màs. Mor wan ar raddfa gronynnau fel ein bod ni'n ei anwybyddu.`, R`Between everything with mass. So weak at particle scale that we ignore it.`]] },
      { r: [R`**Sut i ddewis:** gofynnwch "beth sy'n digwydd?"

• Mae cwarc yn **newid math** (e.e. niwtron → proton)? → **Gwan**
• Mae niwtrino yn rhan ohono? → **Gwan**
• Gronynnau gyda gwefr yn atynnu/gwrthyrru? → **EM**
• Cwarciau neu niwcleonau'n cael eu dal gyda'i gilydd? → **Cryf**`, R`**How to choose:** ask "what is happening?"

• A quark **changes type** (e.g. neutron → proton)? → **Weak**
• A neutrino is involved? → **Weak**
• Charged particles attracting/repelling? → **EM**
• Quarks or nucleons being held together? → **Strong**`] },
      { mc: [R`Beth sy'n dal y protonau gyda'i gilydd yn y niwclews, er bod eu gwefrau positif yn gwthio ar wahân?`, R`What holds protons together in the nucleus, even though their positive charges push apart?`], o: [["Y rhyngweithiad cryf", "The strong interaction"], ["Y rhyngweithiad gwan", "The weak interaction"], ["Disgyrchiant", "Gravity"]], k: 0, w: [R`Mae'r grym cryf yn llawer cryfach na'r gwrthyriad EM ar bellteroedd niwclear.`, R`The strong force is much stronger than the EM repulsion at nuclear distances.`] },
      { mc: [R`Mewn dadfeiliad beta, mae niwtron ($udd$) yn troi'n broton ($uud$). Pa ryngweithiad?`, R`In beta decay, a neutron ($udd$) turns into a proton ($uud$). Which interaction?`], o: [["Gwan", "Weak"], ["Cryf", "Strong"], ["Electromagnetig", "Electromagnetic"]], k: 0, w: [R`Mae cwarc $d$ wedi troi'n $u$: dim ond y rhyngweithiad gwan sy'n newid math cwarc.`, R`A $d$ quark has turned into a $u$: only the weak interaction changes quark type.`] }
    ] },
    { t: ["Rheolau cadwraeth: a all adwaith ddigwydd?", "Conservation rules: can a reaction happen?"], steps: [
      { r: [R`Mewn unrhyw adwaith gronynnau, mae tri rhif yn **aros yr un fath** cyn ac ar ôl. Os yw unrhyw un yn newid, ni all yr adwaith ddigwydd.`, R`In any particle reaction, three numbers **stay the same** before and after. If any of them changes, the reaction can't happen.`],
        key: [["Gwefr", "Charge", "Adiwch y gwefrau ar bob ochr", "Add up the charges on each side"], ["Rhif baryon", "Baryon number", R`Baryon $= +1$, gwrthfaryon $= -1$, popeth arall $= 0$ (pob cwarc $= +\tfrac{1}{3}$)`, R`Baryon $= +1$, antibaryon $= -1$, everything else $= 0$ (each quark $= +\tfrac{1}{3}$)`], ["Rhif lepton", "Lepton number", R`Lepton ($e^-$, $\nu_e$) $= +1$, gwrthlepton ($e^+$, $\bar{\nu}_e$) $= -1$, popeth arall $= 0$`, R`Lepton ($e^-$, $\nu_e$) $= +1$, antilepton ($e^+$, $\bar{\nu}_e$) $= -1$, everything else $= 0$`]] },
      { ex: [R`Mewn dadfeiliad beta **plws**, mae proton yn troi'n niwtron: $p \to n + e^+ + \,?$ Beth yw'r gronyn coll?`, R`In beta-**plus** decay, a proton turns into a neutron: $p \to n + e^+ + \,?$ What is the missing particle?`], s: [[R`**Gwefr:** $+1 = 0 + (+1) + ?$ → mae gan $?$ wefr $0$`, R`**Rhif baryon:** $1 = 1 + 0 + ?$ → mae gan $?$ rif baryon $0$`, R`**Rhif lepton:** mae'r positron yn wrthlepton ($-1$): $0 = 0 + (-1) + ?$ → mae gan $?$ rif lepton $+1$: **lepton**`, R`Lepton heb wefr: y **niwtrino electron** $\nu_e$`], [R`**Charge:** $+1 = 0 + (+1) + ?$ → $?$ has charge $0$`, R`**Baryon number:** $1 = 1 + 0 + ?$ → $?$ has baryon number $0$`, R`**Lepton number:** the positron is an antilepton ($-1$): $0 = 0 + (-1) + ?$ → $?$ has lepton number $+1$: a **lepton**`, R`A lepton with no charge: the **electron neutrino** $\nu_e$`]] },
      { mc: [R`A all yr adwaith $p \to n + e^+$ ddigwydd ar ei ben ei hun (heb y niwtrino)?`, R`Could the reaction $p \to n + e^+$ happen on its own (without the neutrino)?`], o: [["Na: nid yw rhif lepton wedi'i gadw", "No: lepton number isn't conserved"], ["Na: nid yw gwefr wedi'i chadw", "No: charge isn't conserved"], ["Gallai", "Yes"]], k: 0, w: [R`Gwefr: $+1 = 0 + 1$ ✓. Ond rhif lepton: $0 \ne -1$ ✗.`, R`Charge: $+1 = 0 + 1$ ✓. But lepton number: $0 \ne -1$ ✗.`] }
    ] }
  ] }
});
