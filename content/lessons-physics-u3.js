// A2 Unit 3 (Oscillations and nuclei) lessons rebuilt to the full note standard.
(() => {
  const R = String.raw;
  const GR = (id, i = 0) => { const g = Object.assign({}, ((window.GRAPHS || {})[id] || [])[i] || null); delete g.step; return g.x ? g : undefined; };
  const AR = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
  const T = (h, r, extra) => Object.assign({ h, r }, extra || {});
  const EX = (q, s, g) => Object.assign({ ex: q, s }, g ? { g } : {});
  const MC = (q, o, w) => ({ mc: q, o, k: 0, w });

  window.LESSONS = Object.assign(window.LESSONS || {}, {
  // ======================= 3.1 CIRCULAR MOTION =======================
  "p-circ": { parts: [
    { t: ["Disgrifio mudiant cylchol", "Describing circular motion"], steps: [
      T(["Radianau", "Radians"], [R`Mewn mudiant cylchol, rydym yn mesur onglau mewn **radianau**. Un radian yw'r ongl yn y canol pan fydd hyd yr arc yn hafal i'r radiws:

$$\theta = \dfrac{s}{r} \qquad 2\pi \text{ rad} = 360°$$

Felly $\pi$ rad $= 180°$, ac $1$ rad $\approx 57.3°$.`, R`In circular motion, we measure angles in **radians**. One radian is the angle at the centre when the arc length equals the radius:

$$\theta = \dfrac{s}{r} \qquad 2\pi \text{ rad} = 360°$$

So $\pi$ rad $= 180°$, and $1$ rad $\approx 57.3°$.`]),
      T(["Cyflymder onglaidd", "Angular velocity"], [R`Mae **cyflymder onglaidd** $\omega$ yn dweud pa mor gyflym mae'r ongl yn newid. Mewn un cyfnod $T$, mae'r gwrthrych yn mynd $2\pi$ rad:

$$\omega = \dfrac{\Delta\theta}{\Delta t} = \dfrac{2\pi}{T} = 2\pi f \qquad v = \omega r$$

Mae gan bob pwynt ar gorff sy'n cylchdroi yr **un** $\omega$, ond mae pwyntiau ymhellach allan yn symud yn **gyflymach** ($v = \omega r$).`, R`**Angular velocity** $\omega$ tells you how fast the angle changes. In one period $T$, the object goes through $2\pi$ rad:

$$\omega = \dfrac{\Delta\theta}{\Delta t} = \dfrac{2\pi}{T} = 2\pi f \qquad v = \omega r$$

Every point on a rotating body has the **same** $\omega$, but points further out move **faster** ($v = \omega r$).`],
        { sym: [[R`$\omega$`, "cyflymder onglaidd", "angular velocity", R`rad s$^{-1}$`], [R`$T$`, "cyfnod", "period", "s"], [R`$f$`, "amledd", "frequency", "Hz"], [R`$v$`, "buanedd", "speed", R`m s$^{-1}$`], [R`$r$`, "radiws", "radius", "m"]] }),
      EX([R`Mae chwaraewr recordiau'n troi ar $33\tfrac{1}{3}$ tro y funud. Cyfrifwch $\omega$ a buanedd pwynt $0.15$ m o'r canol.`, R`A record player turns at $33\tfrac{1}{3}$ revolutions per minute. Calculate $\omega$ and the speed of a point $0.15$ m from the centre.`],
        [[R`$f = \dfrac{33.3}{60} = 0.556$ Hz`, R`$\omega = 2\pi f = 3.49$ rad s$^{-1}$`, R`$v = \omega r = 3.49 \times 0.15 = 0.52$ m s$^{-1}$`], [R`$f = \dfrac{33.3}{60} = 0.556$ Hz`, R`$\omega = 2\pi f = 3.49$ rad s$^{-1}$`, R`$v = \omega r = 3.49 \times 0.15 = 0.52$ m s$^{-1}$`]]),
      MC([R`Mae plentyn ar ymyl cylchfan, a ffrind hanner ffordd i'r canol. Pa un sy'n wir?`, R`A child is at the edge of a roundabout, and a friend is halfway to the centre. Which is true?`], [["Yr un $\\omega$; mae gan y plentyn ar yr ymyl ddwywaith y buanedd", "Same $\\omega$; the child at the edge has twice the speed"], ["Yr un buanedd; mae $\\omega$ yn wahanol", "Same speed; $\\omega$ is different"], ["Mae gan y ffrind fwy o $\\omega$", "The friend has more $\\omega$"]], [R`Mae'r ddau'n cwblhau tro yn yr un amser, felly'r un $\omega$. $v = \omega r$: radiws dwbl, buanedd dwbl.`, R`Both complete a turn in the same time, so the same $\omega$. $v = \omega r$: double radius, double speed.`])
    ] },
    { t: ["Cyflymiad a grym mewngyrchol", "Centripetal acceleration and force"], steps: [
      T(["Pam mae'n cyflymu?", "Why is it accelerating?"], [R`Mae gwrthrych sy'n symud mewn cylch ar **fuanedd cyson** yn dal i **gyflymu**, oherwydd mae ei **gyflymder** (fector) yn newid cyfeiriad drwy'r amser. Mae'r cyflymiad yn pwyntio **tuag at ganol** y cylch: y **cyflymiad mewngyrchol**.

Felly mae'n rhaid cael **grym cydeffaith tuag at y canol**: y **grym mewngyrchol**. Nid yw'n rym newydd: mae'n cael ei ddarparu gan rywbeth arall (tyniant, ffrithiant, disgyrchiant…).`, R`An object moving in a circle at **constant speed** is still **accelerating**, because its **velocity** (a vector) is changing direction all the time. The acceleration points **towards the centre** of the circle: the **centripetal acceleration**.

So there must be a **resultant force towards the centre**: the **centripetal force**. It isn't a new force: it is provided by something else (tension, friction, gravity…).`],
        { g: { x: [-3, 3], y: [-3, 3], equal: 1, axes: 0, par: [{ p: (t) => [2 * Math.cos(t), 2 * Math.sin(t)], t: [0, 2 * Math.PI], c: 3, dash: 1 }], lines: [AR(1.41, 1.41, 0.2, 2.6, 0), AR(1.41, 1.41, 0.55, 0.55, 1)], txt: [[0.1, 2.85, "v", 0], [0.2, 0.25, ["F, a (i'r canol)", "F, a (to centre)"], 1, "start"]], cap: [R`Mae'r cyflymder yn dangiadol; mae'r grym a'r cyflymiad tuag at y canol.`, R`The velocity is tangential; the force and acceleration are towards the centre.`] } }),
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`$$a = \dfrac{v^2}{r} = \omega^2 r \qquad F = \dfrac{mv^2}{r} = m\omega^2 r$$

Mae'r grym mewngyrchol bob amser **ar ongl sgwâr** i'r cyflymder, felly **nid yw'n gwneud gwaith**: mae'r buanedd a'r egni cinetig yn aros yn gyson.

Os yw'r grym yn diflannu (e.e. llinyn yn torri), mae'r gwrthrych yn symud **ar hyd tangiad** (deddf gyntaf Newton), nid tuag allan.`, R`$$a = \dfrac{v^2}{r} = \omega^2 r \qquad F = \dfrac{mv^2}{r} = m\omega^2 r$$

The centripetal force is always **at right angles** to the velocity, so it **does no work**: the speed and kinetic energy stay constant.

If the force disappears (e.g. a string breaks), the object moves off **along a tangent** (Newton's first law), not outwards.`],
        { sym: [[R`$a$`, "cyflymiad mewngyrchol", "centripetal acceleration", R`m s$^{-2}$`], [R`$F$`, "grym mewngyrchol (cydeffaith)", "centripetal (resultant) force", "N"], [R`$m$`, "màs", "mass", "kg"]] }),
      EX([R`Mae car $1200$ kg yn mynd o gwmpas tro gwastad â radiws $50$ m. Y grym ffrithiant mwyaf yw $0.70$ gwaith y pwysau. Beth yw'r buanedd mwyaf heb sgidio?`, R`A $1200$ kg car goes round a flat bend of radius $50$ m. The maximum friction force is $0.70$ times the weight. What is the maximum speed without skidding?`],
        [[R`Ffrithiant sy'n darparu'r grym mewngyrchol: $\dfrac{mv^2}{r} = 0.70mg$`, R`Mae $m$ yn canslo: $v^2 = 0.70gr = 0.70 \times 9.81 \times 50 = 343$`, R`$v = 18.5$ m s$^{-1}$ (annibynnol ar y màs!)`], [R`Friction provides the centripetal force: $\dfrac{mv^2}{r} = 0.70mg$`, R`$m$ cancels: $v^2 = 0.70gr = 0.70 \times 9.81 \times 50 = 343$`, R`$v = 18.5$ m s$^{-1}$ (independent of the mass!)`]]),
      MC([R`Mae'r buanedd mewn cylch yn dyblu (yr un radiws). Beth sy'n digwydd i'r grym mewngyrchol sydd ei angen?`, R`The speed in a circle doubles (same radius). What happens to the centripetal force needed?`], [[R`Mae'n cynyddu ffactor o $4$`, R`It increases by a factor of $4$`], ["Mae'n dyblu", "It doubles"], ["Dim newid", "No change"]], [R`$F = \dfrac{mv^2}{r} \propto v^2$.`, R`$F = \dfrac{mv^2}{r} \propto v^2$.`])
    ] },
    { t: ["Cylchoedd fertigol", "Vertical circles"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mewn cylch fertigol (bwced ar raff, reid ffair), mae pwysau'n gweithredu hefyd. Tynnwch ddiagram grym bob tro, a chofiwch: **grym cydeffaith tuag at y canol** $= \dfrac{mv^2}{r}$.

- **Ar y gwaelod**: tyniant i fyny, pwysau i lawr. $T - mg = \dfrac{mv^2}{r}$, felly $T = mg + \dfrac{mv^2}{r}$ (mwyaf).
- **Ar y brig**: tyniant a phwysau i lawr. $T + mg = \dfrac{mv^2}{r}$, felly $T = \dfrac{mv^2}{r} - mg$ (lleiaf).

Os yw $\dfrac{mv^2}{r} < mg$ ar y brig, mae angen tyniant negatif: mae'r rhaff yn llacio. Y buanedd lleiaf ar y brig yw pan fo $T = 0$: $v_{\min} = \sqrt{gr}$.`, R`In a vertical circle (a bucket on a rope, a fairground ride), weight acts too. Draw a force diagram every time, and remember: **resultant force towards the centre** $= \dfrac{mv^2}{r}$.

- **At the bottom**: tension up, weight down. $T - mg = \dfrac{mv^2}{r}$, so $T = mg + \dfrac{mv^2}{r}$ (greatest).
- **At the top**: tension and weight both down. $T + mg = \dfrac{mv^2}{r}$, so $T = \dfrac{mv^2}{r} - mg$ (least).

If $\dfrac{mv^2}{r} < mg$ at the top, you would need negative tension: the rope goes slack. The minimum speed at the top is when $T = 0$: $v_{\min} = \sqrt{gr}$.`]),
      EX([R`Mae bwced $2.0$ kg o ddŵr yn cael ei siglo mewn cylch fertigol $0.80$ m o radiws ar $4.0$ m s$^{-1}$ cyson. Cyfrifwch y tyniant ar y brig ac ar y gwaelod.`, R`A $2.0$ kg bucket of water is swung in a vertical circle of radius $0.80$ m at a constant $4.0$ m s$^{-1}$. Calculate the tension at the top and at the bottom.`],
        [[R`$\dfrac{mv^2}{r} = \dfrac{2.0 \times 4.0^2}{0.80} = 40$ N; $mg = 19.6$ N`, R`Brig: $T = 40 - 19.6 = 20$ N`, R`Gwaelod: $T = 40 + 19.6 = 60$ N`], [R`$\dfrac{mv^2}{r} = \dfrac{2.0 \times 4.0^2}{0.80} = 40$ N; $mg = 19.6$ N`, R`Top: $T = 40 - 19.6 = 20$ N`, R`Bottom: $T = 40 + 19.6 = 60$ N`]]),
      MC([R`Ar ben pont grom, mae car yn teimlo'n "ysgafnach". Pam?`, R`On top of a curved bridge, a car feels "lighter". Why?`], [["Mae angen grym cydeffaith i lawr, felly mae'r grym adwaith yn llai na'r pwysau", "A downward resultant force is needed, so the reaction force is less than the weight"], ["Mae disgyrchiant yn wannach", "Gravity is weaker"], ["Mae grym allgyrchol yn ei godi", "A centrifugal force lifts it"]], [R`$mg - R = \dfrac{mv^2}{r}$, felly $R = mg - \dfrac{mv^2}{r} < mg$. Nid oes "grym allgyrchol" go iawn.`, R`$mg - R = \dfrac{mv^2}{r}$, so $R = mg - \dfrac{mv^2}{r} < mg$. There is no real "centrifugal force".`])
    ] }
  ] },

  // ======================= 3.3 KINETIC THEORY =======================
  "p-kinetic": { parts: [
    { t: ["Deddf y nwy delfrydol", "The ideal gas law"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae tair deddf nwy (gwasgedd, cyfaint a thymheredd **absoliwt**) yn cyfuno'n un hafaliad ar gyfer **nwy delfrydol**:

$$pV = nRT = NkT$$

**Rhaid** i $T$ fod mewn kelvin: $T/\text{K} = \theta/°\text{C} + 273$. Ar sero absoliwt ($0$ K, $-273$ °C), byddai gwasgedd nwy delfrydol yn sero.`, R`The three gas laws (pressure, volume and **absolute** temperature) combine into one equation for an **ideal gas**:

$$pV = nRT = NkT$$

$T$ **must** be in kelvin: $T/\text{K} = \theta/°\text{C} + 273$. At absolute zero ($0$ K, $-273$ °C), an ideal gas would have zero pressure.`],
        { g: GR("p-kinetic"), sym: [[R`$p$`, "gwasgedd", "pressure", "Pa"], [R`$V$`, "cyfaint", "volume", R`m$^3$`], [R`$n$`, "nifer y molau", "number of moles", "mol"], [R`$R$`, "cysonyn molar y nwy", "molar gas constant", R`$8.31$ J mol$^{-1}$ K$^{-1}$`], [R`$N$`, "nifer y moleciwlau", "number of molecules", "—"], [R`$k$`, "cysonyn Boltzmann", "Boltzmann constant", R`$1.38 \times 10^{-23}$ J K$^{-1}$`]] }),
      T(["Molau a moleciwlau", "Moles and molecules"], [R`Mae **mol** yn cynnwys $N_A = 6.02 \times 10^{23}$ gronyn (cysonyn Avogadro). Felly $N = nN_A$ ac $R = kN_A$.

**Màs molar** $M$: màs un mol (e.e. ocsigen $\text{O}_2$: $0.032$ kg mol$^{-1}$). Nifer y molau mewn màs $m$: $n = \dfrac{m}{M}$.

Ar gyfer swm sefydlog o nwy, mae $\dfrac{pV}{T}$ yn gyson:
$$\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$$`, R`A **mole** contains $N_A = 6.02 \times 10^{23}$ particles (the Avogadro constant). So $N = nN_A$ and $R = kN_A$.

**Molar mass** $M$: the mass of one mole (e.g. oxygen $\text{O}_2$: $0.032$ kg mol$^{-1}$). Number of moles in a mass $m$: $n = \dfrac{m}{M}$.

For a fixed amount of gas, $\dfrac{pV}{T}$ is constant:
$$\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$$`]),
      EX([R`Mae teiar yn cynnwys aer ar $2.5 \times 10^5$ Pa a $12$ °C. Ar ôl taith, mae'r tymheredd yn $35$ °C. Gan dybio bod y cyfaint yn gyson, beth yw'r gwasgedd newydd?`, R`A tyre contains air at $2.5 \times 10^5$ Pa and $12$ °C. After a journey, the temperature is $35$ °C. Assuming the volume is constant, what is the new pressure?`],
        [[R`Kelvin: $T_1 = 285$ K, $T_2 = 308$ K`, R`$V$ cyson: $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$`, R`$p_2 = 2.5 \times 10^5 \times \dfrac{308}{285} = 2.7 \times 10^5$ Pa`], [R`Kelvin: $T_1 = 285$ K, $T_2 = 308$ K`, R`Constant $V$: $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$`, R`$p_2 = 2.5 \times 10^5 \times \dfrac{308}{285} = 2.7 \times 10^5$ Pa`]]),
      MC([R`Mae tymheredd nwy'n codi o $20$ °C i $40$ °C ar gyfaint cyson. Beth sy'n digwydd i'r gwasgedd?`, R`A gas's temperature rises from $20$ °C to $40$ °C at constant volume. What happens to the pressure?`], [[R`Mae'n cynyddu tua $7\%$`, R`It increases by about $7\%$`], ["Mae'n dyblu", "It doubles"], ["Mae'n haneru", "It halves"]], [R`Defnyddiwch kelvin: $\dfrac{313}{293} = 1.07$. Nid yw dyblu °C yn dyblu'r tymheredd absoliwt.`, R`Use kelvin: $\dfrac{313}{293} = 1.07$. Doubling °C doesn't double the absolute temperature.`])
    ] },
    { t: ["Theori ginetig", "Kinetic theory"], steps: [
      T(["Rhagdybiaethau", "Assumptions"], [R`Mae theori ginetig yn esbonio ymddygiad nwy o symudiad ei foleciwlau. Ar gyfer nwy delfrydol:
1. mae'r moleciwlau'n symud **ar hap**;
2. mae cyfaint y moleciwlau eu hunain yn **ddibwys** o'i gymharu â chyfaint y cynhwysydd;
3. **dim grymoedd** rhwng moleciwlau ac eithrio yn ystod gwrthdrawiadau;
4. mae gwrthdrawiadau'n **berffaith elastig**;
5. mae amser pob gwrthdrawiad yn ddibwys o'i gymharu â'r amser rhyngddynt.`, R`Kinetic theory explains a gas's behaviour from the motion of its molecules. For an ideal gas:
1. the molecules move **randomly**;
2. the volume of the molecules themselves is **negligible** compared with the container's volume;
3. **no forces** between molecules except during collisions;
4. collisions are **perfectly elastic**;
5. the time of each collision is negligible compared with the time between them.`]),
      T(["O ble mae gwasgedd yn dod?", "Where does pressure come from?"], [R`Pan fydd moleciwl yn taro wal ac yn bownsio'n ôl, mae ei **fomentwm yn newid** ($2mu$). Mae'r wal yn rhoi grym arno, ac felly mae'n rhoi grym ar y wal (trydedd ddeddf Newton). Mae biliynau o wrthdrawiadau bob eiliad yn rhoi grym cyson; grym ÷ arwynebedd = **gwasgedd**:

$$p = \tfrac{1}{3}\rho\overline{c^2}$$

lle mae $\overline{c^2}$ yn gymedr sgwâr y buaneddau. Y **buanedd isradd cymedr sgwâr** yw $c_{\text{rms}} = \sqrt{\overline{c^2}}$.`, R`When a molecule hits a wall and bounces back, its **momentum changes** ($2mu$). The wall exerts a force on it, so it exerts a force on the wall (Newton's third law). Billions of collisions every second give a steady force; force ÷ area = **pressure**:

$$p = \tfrac{1}{3}\rho\overline{c^2}$$

where $\overline{c^2}$ is the mean of the squared speeds. The **root mean square speed** is $c_{\text{rms}} = \sqrt{\overline{c^2}}$.`]),
      T(["Tymheredd ac egni cinetig", "Temperature and kinetic energy"], [R`Cyfuno $p = \tfrac{1}{3}\rho\overline{c^2}$ ag $pV = NkT$:

$$\tfrac{1}{2}m\overline{c^2} = \tfrac{3}{2}kT$$

Mae **egni cinetig cymedrig moleciwl mewn cyfrannedd â'r tymheredd absoliwt**. Dyna ystyr tymheredd ar lefel foleciwlaidd!

Mewn nwy delfrydol monatomig, egni cinetig yw'r **egni mewnol** i gyd: $U = \tfrac{3}{2}NkT = \tfrac{3}{2}nRT$.`, R`Combine $p = \tfrac{1}{3}\rho\overline{c^2}$ with $pV = NkT$:

$$\tfrac{1}{2}m\overline{c^2} = \tfrac{3}{2}kT$$

**The mean kinetic energy of a molecule is proportional to the absolute temperature.** That's what temperature means at the molecular level!

In a monatomic ideal gas, kinetic energy is all of the **internal energy**: $U = \tfrac{3}{2}NkT = \tfrac{3}{2}nRT$.`]),
      EX([R`Cyfrifwch fuanedd rms moleciwlau nitrogen ($M = 0.028$ kg mol$^{-1}$) ar $300$ K.`, R`Calculate the rms speed of nitrogen molecules ($M = 0.028$ kg mol$^{-1}$) at $300$ K.`],
        [[R`Màs un moleciwl: $m = \dfrac{M}{N_A} = \dfrac{0.028}{6.02 \times 10^{23}} = 4.65 \times 10^{-26}$ kg`, R`$\tfrac{1}{2}m\overline{c^2} = \tfrac{3}{2}kT$ → $c_{\text{rms}} = \sqrt{\dfrac{3kT}{m}}$`, R`$c_{\text{rms}} = \sqrt{\dfrac{3 \times 1.38 \times 10^{-23} \times 300}{4.65 \times 10^{-26}}} = 517$ m s$^{-1}$`], [R`Mass of one molecule: $m = \dfrac{M}{N_A} = \dfrac{0.028}{6.02 \times 10^{23}} = 4.65 \times 10^{-26}$ kg`, R`$\tfrac{1}{2}m\overline{c^2} = \tfrac{3}{2}kT$ → $c_{\text{rms}} = \sqrt{\dfrac{3kT}{m}}$`, R`$c_{\text{rms}} = \sqrt{\dfrac{3 \times 1.38 \times 10^{-23} \times 300}{4.65 \times 10^{-26}}} = 517$ m s$^{-1}$`]]),
      MC([R`Mae tymheredd absoliwt nwy'n cynyddu ffactor o $4$. Beth sy'n digwydd i'r buanedd rms?`, R`A gas's absolute temperature increases by a factor of $4$. What happens to the rms speed?`], [["Mae'n dyblu", "It doubles"], [R`Mae'n cynyddu ffactor o $4$`, R`It increases by a factor of $4$`], [R`Mae'n cynyddu ffactor o $16$`, R`It increases by a factor of $16$`]], [R`$\overline{c^2} \propto T$, felly $c_{\text{rms}} \propto \sqrt{T}$: $\sqrt{4} = 2$.`, R`$\overline{c^2} \propto T$, so $c_{\text{rms}} \propto \sqrt{T}$: $\sqrt{4} = 2$.`])
    ] }
  ] },

  // ======================= 3.4 THERMAL PHYSICS =======================
  "p-thermal": { parts: [
    { t: ["Egni mewnol a gwres", "Internal energy and heat"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`- **Egni mewnol** $U$: swm egnïon cinetig a photensial **ar hap** holl ronynnau sylwedd. (Mewn nwy delfrydol, dim ond egni cinetig.)
- **Gwres** $Q$: egni sy'n cael ei **drosglwyddo** oherwydd **gwahaniaeth tymheredd**. Nid yw gwrthrych yn "cynnwys" gwres; mae'n cynnwys egni mewnol.
- **Tymheredd**: mesur o egni cinetig cymedrig y gronynnau. Mae gwres yn llifo o dymheredd uwch i dymheredd is nes bod **ecwilibriwm thermol**.`, R`- **Internal energy** $U$: the sum of the **random** kinetic and potential energies of all the particles in a substance. (In an ideal gas, kinetic energy only.)
- **Heat** $Q$: energy **transferred** because of a **temperature difference**. An object doesn't "contain" heat; it contains internal energy.
- **Temperature**: a measure of the mean kinetic energy of the particles. Heat flows from higher to lower temperature until there is **thermal equilibrium**.`]),
      T(["Cynhwysedd gwres sbesiffig", "Specific heat capacity"], [R`Yr egni sydd ei angen i godi tymheredd $1$ kg o sylwedd $1$ K:

$$Q = mc\Delta\theta$$

Mae gan ddŵr $c$ mawr iawn ($4200$ J kg$^{-1}$ K$^{-1}$): mae'n storio llawer o egni, felly mae'n cael ei ddefnyddio mewn systemau gwresogi.

**Gwres cudd**: wrth newid cyflwr (toddi, berwi), mae egni'n cael ei gyflenwi heb newid tymheredd: $Q = mL$. Mae'r egni'n cynyddu egni **potensial** y gronynnau (torri bondiau), nid eu hegni cinetig.`, R`The energy needed to raise the temperature of $1$ kg of a substance by $1$ K:

$$Q = mc\Delta\theta$$

Water has a very large $c$ ($4200$ J kg$^{-1}$ K$^{-1}$): it stores a lot of energy, so it is used in heating systems.

**Latent heat**: during a change of state (melting, boiling), energy is supplied without the temperature changing: $Q = mL$. The energy increases the particles' **potential** energy (breaking bonds), not their kinetic energy.`],
        { sym: [[R`$Q$`, "egni wedi'i drosglwyddo", "energy transferred", "J"], [R`$c$`, "cynhwysedd gwres sbesiffig", "specific heat capacity", R`J kg$^{-1}$ K$^{-1}$`], [R`$\Delta\theta$`, "newid tymheredd", "temperature change", ["K (neu °C)", "K (or °C)"]], [R`$L$`, "gwres cudd sbesiffig", "specific latent heat", R`J kg$^{-1}$`]] }),
      EX([R`Mae bloc alwminiwm $0.50$ kg ar $90$ °C yn cael ei ollwng i $0.40$ kg o ddŵr ar $20$ °C. Gan anwybyddu colledion, beth yw'r tymheredd terfynol? ($c_{\text{Al}} = 900$, $c_{\text{dŵr}} = 4200$ J kg$^{-1}$ K$^{-1}$)`, R`A $0.50$ kg aluminium block at $90$ °C is dropped into $0.40$ kg of water at $20$ °C. Ignoring losses, what is the final temperature? ($c_{\text{Al}} = 900$, $c_{\text{water}} = 4200$ J kg$^{-1}$ K$^{-1}$)`],
        [[R`Egni a gollir gan yr alwminiwm = egni a enillir gan y dŵr`, R`$0.50 \times 900 \times (90 - \theta) = 0.40 \times 4200 \times (\theta - 20)$`, R`$40\,500 - 450\theta = 1680\theta - 33\,600$`, R`$2130\theta = 74\,100$, $\theta = 34.8$ °C`], [R`Energy lost by the aluminium = energy gained by the water`, R`$0.50 \times 900 \times (90 - \theta) = 0.40 \times 4200 \times (\theta - 20)$`, R`$40\,500 - 450\theta = 1680\theta - 33\,600$`, R`$2130\theta = 74\,100$, $\theta = 34.8$ °C`]]),
      MC([R`Mae iâ yn toddi ar $0$ °C. Beth sy'n digwydd i egni mewnol yr iâ a'r dŵr?`, R`Ice is melting at $0$ °C. What happens to the internal energy of the ice and water?`], [["Mae'n cynyddu: mae egni potensial y moleciwlau'n cynyddu", "It increases: the molecules' potential energy increases"], ["Dim newid: mae'r tymheredd yn gyson", "No change: the temperature is constant"], ["Mae'n lleihau", "It decreases"]], [R`Tymheredd cyson = egni cinetig cymedrig cyson, ond mae'r bondiau'n torri: mwy o egni potensial.`, R`Constant temperature = constant mean kinetic energy, but bonds are breaking: more potential energy.`])
    ] },
    { t: ["Deddf gyntaf thermodynameg", "The first law of thermodynamics"], steps: [
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`Dyma gadwraeth egni ar gyfer nwy (neu unrhyw system):

$$\Delta U = Q - W$$

Gofalwch gyda'r arwyddion:
- $Q$: gwres a gyflenwir **i'r** system (positif i mewn);
- $W$: gwaith a wneir **gan** y system (positif wrth ehangu);
- $\Delta U$: newid yn yr egni mewnol.

Os yw gwaith yn cael ei wneud **ar** y nwy (cywasgu), mae $W$ yn **negatif**.`, R`This is conservation of energy for a gas (or any system):

$$\Delta U = Q - W$$

Be careful with the signs:
- $Q$: heat supplied **to** the system (positive in);
- $W$: work done **by** the system (positive when expanding);
- $\Delta U$: change in internal energy.

If work is done **on** the gas (compression), $W$ is **negative**.`]),
      T(["Gwaith a graffiau $p$–$V$", "Work and $p$–$V$ graphs"], [R`Ar wasgedd cyson, mae'r gwaith a wneir gan nwy sy'n ehangu:

$$W = p\Delta V$$

Yn gyffredinol, $W$ = **arwynebedd o dan y graff $p$–$V$**. Ar gyfer cylchred gaeedig, y gwaith net = **arwynebedd y ddolen**.

Achosion arbennig:
- **cyfaint cyson**: $W = 0$, felly $\Delta U = Q$;
- **isothermol** (tymheredd cyson, nwy delfrydol): $\Delta U = 0$, felly $Q = W$;
- **adiabatig** (dim llif gwres): $Q = 0$, felly $\Delta U = -W$.`, R`At constant pressure, the work done by an expanding gas is:

$$W = p\Delta V$$

In general, $W$ = **area under the $p$–$V$ graph**. For a closed cycle, the net work = **area of the loop**.

Special cases:
- **constant volume**: $W = 0$, so $\Delta U = Q$;
- **isothermal** (constant temperature, ideal gas): $\Delta U = 0$, so $Q = W$;
- **adiabatic** (no heat flow): $Q = 0$, so $\Delta U = -W$.`],
        { g: { x: [0, 6], y: [0, 5], xt: 1, yt: 1, polys: [[[[1, 0], [1, 4], [5, 4], [5, 0]], 0, 0.15]], lines: [AR(1, 4, 5, 4, 0)], txt: [[3, 2, "W = pΔV", 0], [5.7, 0.3, "V", 3], [0.3, 4.7, "p", 3]], cap: [R`Ar wasgedd cyson, yr arwynebedd petryal yw'r gwaith a wneir gan y nwy.`, R`At constant pressure, the rectangular area is the work done by the gas.`] } }),
      EX([R`Mae nwy'n derbyn $800$ J o wres ac yn ehangu o $2.0 \times 10^{-3}$ m$^3$ i $5.0 \times 10^{-3}$ m$^3$ ar wasgedd cyson o $1.5 \times 10^5$ Pa. Cyfrifwch y newid yn ei egni mewnol.`, R`A gas receives $800$ J of heat and expands from $2.0 \times 10^{-3}$ m$^3$ to $5.0 \times 10^{-3}$ m$^3$ at a constant pressure of $1.5 \times 10^5$ Pa. Calculate the change in its internal energy.`],
        [[R`$W = p\Delta V = 1.5 \times 10^5 \times 3.0 \times 10^{-3} = 450$ J (gan y nwy)`, R`$\Delta U = Q - W = 800 - 450 = 350$ J`, R`Mae'r egni mewnol yn cynyddu, felly mae'r tymheredd yn codi.`], [R`$W = p\Delta V = 1.5 \times 10^5 \times 3.0 \times 10^{-3} = 450$ J (by the gas)`, R`$\Delta U = Q - W = 800 - 450 = 350$ J`, R`The internal energy increases, so the temperature rises.`]]),
      MC([R`Mae nwy'n cael ei gywasgu'n gyflym iawn (dim amser i wres lifo). Beth sy'n digwydd i'w dymheredd?`, R`A gas is compressed very quickly (no time for heat to flow). What happens to its temperature?`], [["Mae'n codi: gwaith yn cael ei wneud arno ac $Q = 0$", "It rises: work is done on it and $Q = 0$"], ["Mae'n disgyn", "It falls"], ["Dim newid", "No change"]], [R`Adiabatig: $Q = 0$, $W < 0$ (gwaith arno), felly $\Delta U = -W > 0$. (Dyna pam mae pwmp beic yn cynhesu.)`, R`Adiabatic: $Q = 0$, $W < 0$ (work on it), so $\Delta U = -W > 0$. (That's why a bike pump gets warm.)`])
    ] }
  ] },

  // ======================= 3.5 NUCLEAR DECAY =======================
  "p-decay": { parts: [
    { t: ["Ymbelydredd", "Radiation"], steps: [
      T(["Tri math", "Three types"], [R`Mae niwclysau ansefydlog yn dadfeilio drwy allyrru ymbelydredd:

| | Beth yw e? | Gwefr | Ïoneiddio | Atal gan |
|---|---|---|---|---|
| $\alpha$ | niwclews heliwm $^4_2$He | $+2e$ | cryf iawn | papur / ychydig cm o aer |
| $\beta^-$ | electron cyflym | $-e$ | canolig | ychydig mm o alwminiwm |
| $\gamma$ | ffoton EM | $0$ | gwan | sawl cm o blwm (lleihau) |

Mae ïoneiddio a threiddio'n mynd yn **groes** i'w gilydd: mae alffa'n colli ei egni'n gyflym drwy ïoneiddio llawer, felly nid yw'n mynd yn bell.`, R`Unstable nuclei decay by emitting radiation:

| | What is it? | Charge | Ionising | Stopped by |
|---|---|---|---|---|
| $\alpha$ | helium nucleus $^4_2$He | $+2e$ | very strong | paper / a few cm of air |
| $\beta^-$ | fast electron | $-e$ | moderate | a few mm of aluminium |
| $\gamma$ | EM photon | $0$ | weak | several cm of lead (reduced) |

Ionising and penetrating go **opposite** ways: alpha loses its energy quickly by ionising a lot, so it doesn't go far.`]),
      T(["Hafaliadau dadfeilio", "Decay equations"], [R`Mae rhif nucleon ($A$) a rhif proton ($Z$) yn cael eu cadw:

- **Alffa**: $^A_Z\text{X} \to ^{A-4}_{Z-2}\text{Y} + ^4_2\alpha$
- **Beta minws**: $^A_Z\text{X} \to ^A_{Z+1}\text{Y} + ^0_{-1}\beta + \bar{\nu}_e$ (niwtron → proton)
- **Beta plws**: $^A_Z\text{X} \to ^A_{Z-1}\text{Y} + ^0_{+1}\beta + \nu_e$ (proton → niwtron)
- **Gama**: dim newid yn $A$ na $Z$: mae'r niwclews yn colli egni yn unig.`, R`Nucleon number ($A$) and proton number ($Z$) are conserved:

- **Alpha**: $^A_Z\text{X} \to ^{A-4}_{Z-2}\text{Y} + ^4_2\alpha$
- **Beta minus**: $^A_Z\text{X} \to ^A_{Z+1}\text{Y} + ^0_{-1}\beta + \bar{\nu}_e$ (neutron → proton)
- **Beta plus**: $^A_Z\text{X} \to ^A_{Z-1}\text{Y} + ^0_{+1}\beta + \nu_e$ (proton → neutron)
- **Gamma**: no change in $A$ or $Z$: the nucleus just loses energy.`]),
      EX([R`Mae wraniwm-238 ($^{238}_{92}$U) yn dadfeilio drwy allyriad alffa, ac yna mae'r cynnyrch yn dadfeilio drwy allyriad beta minws. Beth yw $A$ a $Z$ y niwclews terfynol?`, R`Uranium-238 ($^{238}_{92}$U) decays by alpha emission, then the product decays by beta-minus emission. What are $A$ and $Z$ of the final nucleus?`],
        [[R`Alffa: $A = 238 - 4 = 234$, $Z = 92 - 2 = 90$ (thoriwm)`, R`Beta minws: $A = 234$, $Z = 90 + 1 = 91$`, R`Terfynol: $^{234}_{91}$Pa (protactiniwm)`], [R`Alpha: $A = 238 - 4 = 234$, $Z = 92 - 2 = 90$ (thorium)`, R`Beta minus: $A = 234$, $Z = 90 + 1 = 91$`, R`Final: $^{234}_{91}$Pa (protactinium)`]]),
      MC([R`Pa ymbelydredd sydd orau i fonitro trwch papur mewn ffatri?`, R`Which radiation is best for monitoring paper thickness in a factory?`], [["Beta: mae newid bach yn y trwch yn newid faint sy'n mynd drwodd yn amlwg", "Beta: a small change in thickness noticeably changes how much gets through"], ["Alffa", "Alpha"], ["Gama", "Gamma"]], [R`Byddai alffa'n cael ei atal yn llwyr; byddai gama'n mynd drwodd bron heb newid.`, R`Alpha would be stopped completely; gamma would go through almost unchanged.`])
    ] },
    { t: ["Dadfeiliad esbonyddol", "Exponential decay"], steps: [
      T(["Hap ond rhagweladwy", "Random but predictable"], [R`Mae dadfeilio'n **hap**: ni ellir rhagweld **pryd** bydd un niwclews penodol yn dadfeilio. Ond mae gan bob niwclews yr un **tebygolrwydd** o ddadfeilio bob eiliad: dyna'r **cysonyn dadfeilio** $\lambda$. Gyda niferoedd enfawr, mae'r ystadegaeth yn rhoi patrwm rhagweladwy.

Mae'r **actifedd** (nifer y dadfeiliadau bob eiliad, mewn becquerel, Bq) mewn cyfrannedd â nifer y niwclysau:

$$A = \lambda N$$

Nid yw dadfeiliad yn dibynnu ar dymheredd na chyflwr cemegol: mae'n digwydd yn y niwclews.`, R`Decay is **random**: you can't predict **when** a particular nucleus will decay. But every nucleus has the same **probability** of decaying each second: that is the **decay constant** $\lambda$. With huge numbers, the statistics give a predictable pattern.

The **activity** (number of decays per second, in becquerels, Bq) is proportional to the number of nuclei:

$$A = \lambda N$$

Decay doesn't depend on temperature or chemical state: it happens in the nucleus.`]),
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`$$N = N_0e^{-\lambda t} \qquad A = A_0e^{-\lambda t} \qquad T_{1/2} = \dfrac{\ln 2}{\lambda}$$

Yr **hanner oes** $T_{1/2}$: yr amser i nifer y niwclysau (neu'r actifedd) haneru. Ar ôl $n$ hanner oes, mae $\left(\tfrac{1}{2}\right)^n$ ar ôl.

**Graff llinell syth**: $\ln A = \ln A_0 - \lambda t$. Plotiwch $\ln A$ yn erbyn $t$: graddiant $= -\lambda$.`, R`$$N = N_0e^{-\lambda t} \qquad A = A_0e^{-\lambda t} \qquad T_{1/2} = \dfrac{\ln 2}{\lambda}$$

The **half-life** $T_{1/2}$: the time for the number of nuclei (or the activity) to halve. After $n$ half-lives, $\left(\tfrac{1}{2}\right)^n$ is left.

**Straight-line graph**: $\ln A = \ln A_0 - \lambda t$. Plot $\ln A$ against $t$: gradient $= -\lambda$.`], { g: GR("p-decay"),
        sym: [[R`$N$`, "nifer y niwclysau sydd heb ddadfeilio", "number of undecayed nuclei", "—"], [R`$\lambda$`, "cysonyn dadfeilio", "decay constant", R`s$^{-1}$`], [R`$A$`, "actifedd", "activity", "Bq"], [R`$T_{1/2}$`, "hanner oes", "half-life", "s"]] }),
      EX([R`Mae gan sampl o ïodin-131 (hanner oes $8.0$ diwrnod) actifedd o $4.0$ MBq. Cyfrifwch yr actifedd ar ôl $20$ diwrnod.`, R`A sample of iodine-131 (half-life $8.0$ days) has an activity of $4.0$ MBq. Calculate the activity after $20$ days.`],
        [[R`$\lambda = \dfrac{\ln 2}{8.0} = 0.0866$ diwrnod$^{-1}$ (gallwch aros mewn diwrnodau os yw $t$ mewn diwrnodau)`, R`$A = 4.0e^{-0.0866 \times 20} = 4.0e^{-1.733}$`, R`$A = 0.71$ MBq`], [R`$\lambda = \dfrac{\ln 2}{8.0} = 0.0866$ day$^{-1}$ (you can stay in days if $t$ is in days)`, R`$A = 4.0e^{-0.0866 \times 20} = 4.0e^{-1.733}$`, R`$A = 0.71$ MBq`]]),
      EX([R`Mae $2.0$ mg o gobalt-60 ($M = 0.060$ kg mol$^{-1}$, $T_{1/2} = 1.66 \times 10^8$ s). Cyfrifwch ei actifedd.`, R`There is $2.0$ mg of cobalt-60 ($M = 0.060$ kg mol$^{-1}$, $T_{1/2} = 1.66 \times 10^8$ s). Calculate its activity.`],
        [[R`$N = \dfrac{m}{M}N_A = \dfrac{2.0 \times 10^{-6}}{0.060} \times 6.02 \times 10^{23} = 2.0 \times 10^{19}$`, R`$\lambda = \dfrac{\ln 2}{1.66 \times 10^8} = 4.18 \times 10^{-9}$ s$^{-1}$`, R`$A = \lambda N = 8.4 \times 10^{10}$ Bq`], [R`$N = \dfrac{m}{M}N_A = \dfrac{2.0 \times 10^{-6}}{0.060} \times 6.02 \times 10^{23} = 2.0 \times 10^{19}$`, R`$\lambda = \dfrac{\ln 2}{1.66 \times 10^8} = 4.18 \times 10^{-9}$ s$^{-1}$`, R`$A = \lambda N = 8.4 \times 10^{10}$ Bq`]]),
      MC([R`Mae gan sampl A ddwywaith cymaint o niwclysau â sampl B o'r un isotop. Pa un sy'n wir?`, R`Sample A has twice as many nuclei as sample B of the same isotope. Which is true?`], [["Yr un hanner oes; mae actifedd A yn ddwbl", "Same half-life; A's activity is double"], ["Hanner oes A yn ddwbl", "A's half-life is double"], ["Yr un actifedd", "Same activity"]], [R`Mae $\lambda$ (felly $T_{1/2}$) yn briodwedd yr isotop. $A = \lambda N$.`, R`$\lambda$ (so $T_{1/2}$) is a property of the isotope. $A = \lambda N$.`])
    ] },
    { t: ["Mesur a defnyddio", "Measuring and using"], steps: [
      T(["Ymbelydredd cefndir", "Background radiation"], [R`Mae ymbelydredd o'n cwmpas ni bob amser: radon o greigiau, pelydrau cosmig, bwyd, ffynonellau meddygol. Mewn arbrawf, mesurwch y **cyfrif cefndir** am amser hir yn gyntaf, a'i **dynnu** o bob darlleniad.

Mae'r cyfrif yn amrywio ar hap: ansicrwydd cyfrif $N$ yw tua $\sqrt{N}$. Mae cyfrif am amser hirach yn rhoi ansicrwydd canrannol llai.`, R`There is always radiation around us: radon from rocks, cosmic rays, food, medical sources. In an experiment, measure the **background count** for a long time first, and **subtract** it from every reading.

The count varies randomly: the uncertainty in a count $N$ is about $\sqrt{N}$. Counting for longer gives a smaller percentage uncertainty.`]),
      T(["Defnyddiau", "Uses"], [R`Mae'r dewis o isotop yn dibynnu ar y **math** o ymbelydredd a'r **hanner oes**:
- **Olinydd meddygol**: allyrrydd gama (yn mynd allan o'r corff i'r camera), hanner oes o ychydig oriau (e.e. technetiwm-99m, $6$ awr).
- **Synhwyrydd mwg**: alffa (ïoneiddio cryf, amrediad byr), hanner oes hir (americiwm-241, $430$ blwyddyn).
- **Sterileiddio**: gama cryf (yn treiddio i'r pecynnau).
- **Dyddio carbon**: mae cymhareb C-14 mewn defnydd marw'n lleihau gyda hanner oes o $5700$ blwyddyn.`, R`The choice of isotope depends on the **type** of radiation and the **half-life**:
- **Medical tracer**: a gamma emitter (gets out of the body to the camera), half-life of a few hours (e.g. technetium-99m, $6$ hours).
- **Smoke detector**: alpha (strongly ionising, short range), long half-life (americium-241, $430$ years).
- **Sterilising**: strong gamma (penetrates the packaging).
- **Carbon dating**: the C-14 ratio in dead material falls with a half-life of $5700$ years.`]),
      EX([R`Mae gan bren hynafol $25\%$ o actifedd C-14 pren byw. Amcangyfrifwch ei oed ($T_{1/2} = 5700$ blwyddyn).`, R`Ancient wood has $25\%$ of the C-14 activity of living wood. Estimate its age ($T_{1/2} = 5700$ years).`],
        [[R`$25\% = \tfrac{1}{4} = \left(\tfrac{1}{2}\right)^2$: dau hanner oes`, R`Oed $= 2 \times 5700 = 11\,400$ blwyddyn`], [R`$25\% = \tfrac{1}{4} = \left(\tfrac{1}{2}\right)^2$: two half-lives`, R`Age $= 2 \times 5700 = 11\,400$ years`]]),
      MC([R`Pam mae ffynhonnell alffa'n ddiogel y tu allan i'r corff ond yn beryglus iawn os caiff ei llyncu?`, R`Why is an alpha source safe outside the body but very dangerous if swallowed?`], [["Mae'r croen yn ei hatal, ond y tu mewn mae'n ïoneiddio celloedd byw cyfagos yn gryf", "Skin stops it, but inside it strongly ionises nearby living cells"], ["Mae'n troi'n gama y tu mewn", "It turns into gamma inside"], ["Mae'n fwy ymbelydrol y tu mewn", "It becomes more radioactive inside"]], [R`Amrediad byr + ïoneiddio cryf: diniwed o'r tu allan, niweidiol iawn o'r tu mewn.`, R`Short range + strong ionisation: harmless from outside, very harmful from inside.`])
    ] }
  ] },

  // ======================= 3.6 NUCLEAR ENERGY =======================
  "p-nuclear": { parts: [
    { t: ["Màs ac egni", "Mass and energy"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Dangosodd Einstein fod **màs ac egni'n gyfwerth**:

$$E = mc^2$$

Mae $c^2$ yn enfawr ($9 \times 10^{16}$), felly mae ychydig o fàs yn werth llawer iawn o egni. Mewn adwaith niwclear, mae'r cynhyrchion yn **ysgafnach** na'r adweithyddion; mae'r màs "coll" wedi troi'n egni (egni cinetig y cynhyrchion yn bennaf).

Unedau defnyddiol:
- **uned màs atomig**: $1$ u $= 1.66 \times 10^{-27}$ kg, ac mae $1$ u yn gyfwerth â $931$ MeV;
- $1$ MeV $= 1.60 \times 10^{-13}$ J.`, R`Einstein showed that **mass and energy are equivalent**:

$$E = mc^2$$

$c^2$ is enormous ($9 \times 10^{16}$), so a little mass is worth a great deal of energy. In a nuclear reaction, the products are **lighter** than the reactants; the "missing" mass has become energy (mainly the kinetic energy of the products).

Useful units:
- **atomic mass unit**: $1$ u $= 1.66 \times 10^{-27}$ kg, and $1$ u is equivalent to $931$ MeV;
- $1$ MeV $= 1.60 \times 10^{-13}$ J.`]),
      T(["Diffyg màs ac egni clymu", "Mass defect and binding energy"], [R`Mae màs niwclews **yn llai** na chyfanswm màs ei brotonau a'i niwtronau ar wahân. Y gwahaniaeth yw'r **diffyg màs** $\Delta m$:

$$\Delta m = Zm_p + (A - Z)m_n - m_{\text{niwclews}}$$

Yr **egni clymu** yw'r egni sydd ei angen i **wahanu** niwclews yn niwcleonau unigol: $E_B = \Delta m\,c^2$. Mae'n bositif: rhaid **ychwanegu** egni i dynnu'r niwclews ar wahân (a dyna pam mae'r darnau ar wahân yn drymach).`, R`A nucleus's mass is **less** than the total mass of its separate protons and neutrons. The difference is the **mass defect** $\Delta m$:

$$\Delta m = Zm_p + (A - Z)m_n - m_{\text{nucleus}}$$

The **binding energy** is the energy needed to **separate** a nucleus into individual nucleons: $E_B = \Delta m\,c^2$. It's positive: energy must be **added** to pull the nucleus apart (which is why the separate pieces are heavier).`]),
      EX([R`Màs niwclews heliwm-4 yw $4.001\,506$ u. ($m_p = 1.007\,276$ u, $m_n = 1.008\,665$ u.) Cyfrifwch yr egni clymu fesul niwcleon.`, R`The mass of a helium-4 nucleus is $4.001\,506$ u. ($m_p = 1.007\,276$ u, $m_n = 1.008\,665$ u.) Calculate the binding energy per nucleon.`],
        [[R`Màs y niwcleonau: $2(1.007\,276) + 2(1.008\,665) = 4.031\,882$ u`, R`$\Delta m = 4.031\,882 - 4.001\,506 = 0.030\,376$ u`, R`$E_B = 0.030\,376 \times 931 = 28.3$ MeV`, R`Fesul niwcleon: $\dfrac{28.3}{4} = 7.07$ MeV`], [R`Mass of the nucleons: $2(1.007\,276) + 2(1.008\,665) = 4.031\,882$ u`, R`$\Delta m = 4.031\,882 - 4.001\,506 = 0.030\,376$ u`, R`$E_B = 0.030\,376 \times 931 = 28.3$ MeV`, R`Per nucleon: $\dfrac{28.3}{4} = 7.07$ MeV`]]),
      MC([R`Beth yw ystyr egni clymu?`, R`What does binding energy mean?`], [["Yr egni sydd ei angen i wahanu niwclews yn ei niwcleonau unigol", "The energy needed to separate a nucleus into its individual nucleons"], ["Yr egni sydd wedi'i storio yn yr electronau", "The energy stored in the electrons"], ["Egni cinetig y niwcleonau", "The kinetic energy of the nucleons"]], [R`$E_B = \Delta m\,c^2$: mwy o egni clymu fesul niwcleon = niwclews mwy sefydlog.`, R`$E_B = \Delta m\,c^2$: more binding energy per nucleon = a more stable nucleus.`])
    ] },
    { t: ["Ymholltiad ac ymasiad", "Fission and fusion"], steps: [
      T(["Y gromlin egni clymu", "The binding energy curve"], [R`Plotiwch **egni clymu fesul niwcleon** yn erbyn rhif nucleon $A$. Mae'n codi'n serth ar gyfer niwclysau ysgafn, yn cyrraedd **brig ger haearn-56** (tua $8.8$ MeV), ac yna'n disgyn yn araf.

Mae egni'n cael ei ryddhau pan fydd niwclysau'n symud **i fyny'r gromlin** (tuag at haearn):
- **ymasiad**: uno niwclysau **ysgafn** (ochr chwith);
- **ymholltiad**: hollti niwclysau **trwm** (ochr dde).

Yn y ddau achos, mae cyfanswm yr egni clymu'n **cynyddu**, ac mae'r cynnydd yn cael ei ryddhau.`, R`Plot **binding energy per nucleon** against nucleon number $A$. It rises steeply for light nuclei, reaches a **peak near iron-56** (about $8.8$ MeV), then falls slowly.

Energy is released when nuclei move **up the curve** (towards iron):
- **fusion**: joining **light** nuclei (left side);
- **fission**: splitting **heavy** nuclei (right side).

In both cases, the total binding energy **increases**, and the increase is released.`],
        { g: { x: [0, 240], y: [0, 10], xt: 40, yt: 2, fns: [{ f: (A) => A < 2 ? 1.1 * A : A < 56 ? 8.8 - 7.4 * Math.exp(-(A - 2) / 9) : 8.8 - (A - 56) * 0.0063, from: 1 }], lines: [AR(25, 4.5, 50, 8.2, 1), AR(230, 6.8, 150, 7.9, 2)], txt: [[20, 3.7, ["ymasiad", "fusion"], 1], [215, 6.1, ["ymholltiad", "fission"], 2], [56, 9.4, "Fe-56", 9], [225, 0.6, "A", 3], [24, 9.6, ["Egni clymu / niwcleon (MeV)", "Binding energy / nucleon (MeV)"], 3, "start"]], cap: [R`Mae ymasiad ac ymholltiad ill dau'n symud niwclysau tuag at y brig ger haearn.`, R`Fusion and fission both move nuclei towards the peak near iron.`] } }),
      T(["Ymholltiad", "Fission"], [R`Mae niwtron araf yn cael ei amsugno gan wraniwm-235, sy'n mynd yn ansefydlog ac yn hollti'n ddau niwclews canolig, gan ryddhau **dau neu dri niwtron** a tua $200$ MeV.

Gall y niwtronau hynny achosi ymholltiadau pellach: **adwaith cadwynol**. Mewn adweithydd:
- mae'r **cymedrolydd** (dŵr, graffit) yn **arafu** niwtronau fel eu bod yn fwy tebygol o achosi ymholltiad;
- mae'r **rhodenni rheoli** (boron, cadmiwm) yn **amsugno** niwtronau i reoli'r gyfradd;
- mae'r **oerydd** yn cario'r egni thermol i ffwrdd i gynhyrchu stêm.`, R`A slow neutron is absorbed by uranium-235, which becomes unstable and splits into two medium nuclei, releasing **two or three neutrons** and about $200$ MeV.

Those neutrons can cause further fissions: a **chain reaction**. In a reactor:
- the **moderator** (water, graphite) **slows** neutrons so they are more likely to cause fission;
- the **control rods** (boron, cadmium) **absorb** neutrons to control the rate;
- the **coolant** carries the thermal energy away to make steam.`]),
      T(["Ymasiad", "Fusion"], [R`Mae niwclysau ysgafn (e.e. deuteriwm a thritiwm) yn uno i wneud niwclews trymach. Dyna sy'n pweru'r Haul.

Mae angen **tymheredd enfawr** (miliynau o kelvin): mae'r niwclysau'n bositif ac yn gwrthyrru, felly mae angen egni cinetig mawr iawn iddyn nhw ddod yn ddigon agos i'r **grym cryf** (amrediad byr) weithredu.`, R`Light nuclei (e.g. deuterium and tritium) join to make a heavier nucleus. That's what powers the Sun.

**Enormous temperatures** (millions of kelvin) are needed: the nuclei are positive and repel, so they need a very large kinetic energy to get close enough for the **strong force** (short range) to act.`]),
      EX([R`Yn yr adwaith $^2_1\text{H} + ^3_1\text{H} \to ^4_2\text{He} + ^1_0\text{n}$, y masau yw $2.014\,102$ u, $3.016\,049$ u, $4.002\,603$ u a $1.008\,665$ u. Cyfrifwch yr egni sy'n cael ei ryddhau mewn MeV.`, R`In the reaction $^2_1\text{H} + ^3_1\text{H} \to ^4_2\text{He} + ^1_0\text{n}$, the masses are $2.014\,102$ u, $3.016\,049$ u, $4.002\,603$ u and $1.008\,665$ u. Calculate the energy released in MeV.`],
        [[R`Cyn: $2.014\,102 + 3.016\,049 = 5.030\,151$ u`, R`Ar ôl: $4.002\,603 + 1.008\,665 = 5.011\,268$ u`, R`$\Delta m = 0.018\,883$ u; $E = 0.018\,883 \times 931 = 17.6$ MeV`], [R`Before: $2.014\,102 + 3.016\,049 = 5.030\,151$ u`, R`After: $4.002\,603 + 1.008\,665 = 5.011\,268$ u`, R`$\Delta m = 0.018\,883$ u; $E = 0.018\,883 \times 931 = 17.6$ MeV`]]),
      MC([R`Pam mae ymholltiad niwclysau trwm ac ymasiad niwclysau ysgafn ill dau'n rhyddhau egni?`, R`Why do fission of heavy nuclei and fusion of light nuclei both release energy?`], [["Mae gan y cynhyrchion egni clymu fesul niwcleon uwch", "The products have a higher binding energy per nucleon"], ["Mae màs yn cael ei greu", "Mass is created"], ["Mae electronau'n cael eu rhyddhau", "Electrons are released"]], [R`Mae'r ddau'n symud tuag at frig y gromlin: mwy o egni clymu, llai o fàs, egni'n cael ei ryddhau.`, R`Both move towards the peak of the curve: more binding energy, less mass, energy released.`])
    ] }
  ] }
  });
})();
