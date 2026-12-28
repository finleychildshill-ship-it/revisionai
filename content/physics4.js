// WJEC A level Physics: A2 Unit 4 Fields and Options, and A2 Unit 5 Practical examination.
// ε0 = 8.85e-12, k = 1/(4πε0) = 8.99e9, G = 6.67e-11, μ0 = 4π×10^-7.
(window.UNITS = window.UNITS || []).push({
  id: "p4", subj: "physics", cy: "U2 Uned 4: Meysydd ac Opsiynau", en: "A2 Unit 4: Fields and Options", short: { cy: "Uned 4", en: "Unit 4" }, colour: "#c2410c",
  topics: [
    {
      id: "p-cap", cy: "Cynhwysiant", en: "Capacitance",
      n: [
        [R`$C = \dfrac{Q}{V}$ (farad, F). **Cynhwysydd platiau paralel:** $C = \dfrac{\varepsilon_0 A}{d}$ (mae dielectrig yn ei gynyddu). **Egni:** $U = \tfrac{1}{2}QV = \tfrac{1}{2}CV^2$.`, R`$C = \dfrac{Q}{V}$ (farad, F). **Parallel-plate capacitor:** $C = \dfrac{\varepsilon_0 A}{d}$ (a dielectric increases it). **Energy:** $U = \tfrac{1}{2}QV = \tfrac{1}{2}CV^2$.`],
        [R`**Paralel:** $C = C_1 + C_2$. **Cyfres:** $\dfrac{1}{C} = \dfrac{1}{C_1} + \dfrac{1}{C_2}$ (y gwrthwyneb i wrthyddion!).`, R`**Parallel:** $C = C_1 + C_2$. **Series:** $\dfrac{1}{C} = \dfrac{1}{C_1} + \dfrac{1}{C_2}$ (the opposite of resistors!).`],
        [R`**Dadwefru:** $Q = Q_0e^{-t/RC}$. **Gwefru:** $Q = Q_0(1 - e^{-t/RC})$. **Cysonyn amser** $RC$: ar ôl $RC$, mae $37\%$ ar ôl wrth ddadwefru.`, R`**Discharging:** $Q = Q_0e^{-t/RC}$. **Charging:** $Q = Q_0(1 - e^{-t/RC})$. **Time constant** $RC$: after $RC$, $37\%$ remains when discharging.`]
      ],
      q: [
        { id: "pq-cap-1", m: 1, q: [R`Mae cynhwysydd $470$ μF wedi'i wefru i $12$ V. Darganfyddwch y wefr.`, R`A $470$ μF capacitor is charged to $12$ V. Find the charge.`], a: [["C", 5.64e-3, 0.01e-3]], h: R`$Q = CV$`, s: [R`$470 \times 10^{-6} \times 12 = 5.64 \times 10^{-3}$ C`] },
        { id: "pq-cap-2", m: 1, q: [R`Darganfyddwch yr egni sydd wedi'i storio ynddo (4 lle degol).`, R`Find the energy stored in it (4 decimal places).`], a: [["J", 0.0338, 0.00005]], h: R`$\tfrac{1}{2}CV^2$`, s: [R`$\tfrac{1}{2} \times 470 \times 10^{-6} \times 144 = 0.0338$ J`] },
        { id: "pq-cap-3", m: 3, q: [R`Mae'r cynhwysydd yn dadwefru drwy wrthydd $10$ kΩ. Darganfyddwch y cysonyn amser, a'r foltedd ar ôl un cysonyn amser (2 le degol).`, R`The capacitor discharges through a $10$ kΩ resistor. Find the time constant, and the voltage after one time constant (2 decimal places).`],
          g: { x: [0, 10], y: [0, 6], equal: 1, axes: 0, comps: [["C", 2, 5, 2, 1, "470 μF"], ["R", 8, 5, 8, 1, "10 kΩ"], ["sw", 3.5, 5, 6.5, 5]], lines: [[2, 5, 3.5, 5, 9], [6.5, 5, 8, 5, 9], [2, 1, 8, 1, 9]], txt: [[0.6, 3, "12 V", 1]] },
          a: [["RC / s", 4.7, 0.001], ["V / V", 4.41, 0.005]], h: R`$V = V_0e^{-1}$`, s: [R`$RC = 10\,000 \times 470 \times 10^{-6} = 4.7$ s`, R`$V = 12e^{-1} = 4.41$ V`] },
        { id: "pq-cap-4", m: 2, q: [R`Darganfyddwch gynhwysiant cyfunol cynwysyddion $2.0$ μF a $3.0$ μF mewn cyfres.`, R`Find the combined capacitance of $2.0$ μF and $3.0$ μF capacitors in series.`], a: [["μF", 1.2, 0.001]], h: R`$\dfrac{1}{C} = \dfrac{1}{2} + \dfrac{1}{3}$`, s: [R`$\dfrac{1}{C} = \dfrac{5}{6} \Rightarrow C = 1.2$ μF`] },
        { id: "pq-cap-5", m: 2, q: [R`Mae gan gynhwysydd platiau paralel blatiau $0.010$ m$^2$ gyda bwlch aer $1.0$ mm. Darganfyddwch ei gynhwysiant.`, R`A parallel-plate capacitor has plates of $0.010$ m$^2$ with a $1.0$ mm air gap. Find its capacitance.`], a: [["F", 8.85e-11, 0.01e-11]], h: R`$C = \dfrac{\varepsilon_0 A}{d}$`, s: [R`$\dfrac{8.85 \times 10^{-12} \times 0.010}{1.0 \times 10^{-3}} = 8.85 \times 10^{-11}$ F`] }
      ],
      c: [["Cynhwysiant", "Capacitance", R`$C = \dfrac{Q}{V}$`, R`$C = \dfrac{Q}{V}$`], ["Egni mewn cynhwysydd", "Energy in a capacitor", R`$\tfrac{1}{2}QV = \tfrac{1}{2}CV^2$`, R`$\tfrac{1}{2}QV = \tfrac{1}{2}CV^2$`], ["Cysonyn amser", "Time constant", [R`$RC$ (37% ar ôl)`, R`$RC$ (37% left)`], R`$RC$ (37% left)`]]
    },
    {
      id: "p-fields", cy: "Meysydd electrostatig a disgyrchiant", en: "Electrostatic and gravitational fields",
      n: [
        [R`**Coulomb:** $F = \dfrac{Q_1Q_2}{4\pi\varepsilon_0 r^2}$. **Newton:** $F = \dfrac{GM_1M_2}{r^2}$. Mae'r ddau'n ddeddfau sgwâr gwrthdro.`, R`**Coulomb:** $F = \dfrac{Q_1Q_2}{4\pi\varepsilon_0 r^2}$. **Newton:** $F = \dfrac{GM_1M_2}{r^2}$. Both are inverse square laws.`],
        [R`**Maint cryfder maes:** $E = \dfrac{Q}{4\pi\varepsilon_0 r^2}$, $g = \dfrac{GM}{r^2}$. Cyfeiriad $E$ = cyfeiriad y grym ar wefr **bositif** (allan o $+Q$, i mewn i $-Q$); mae $g$ bob amser tuag at y màs. **Potensial:** $V_E = \dfrac{Q}{4\pi\varepsilon_0 r}$, $V_g = -\dfrac{GM}{r}$. Egni potensial $= qV$ neu $mV_g$.`, R`**Field strength magnitude:** $E = \dfrac{Q}{4\pi\varepsilon_0 r^2}$, $g = \dfrac{GM}{r^2}$. Direction of $E$ = direction of the force on a **positive** charge (out of $+Q$, into $-Q$); $g$ always points towards the mass. **Potential:** $V_E = \dfrac{Q}{4\pi\varepsilon_0 r}$, $V_g = -\dfrac{GM}{r}$. Potential energy $= qV$ or $mV_g$.`],
        [R`Cryfder maes = **minws graddiant** y graff potensial–pellter. Mae llinellau maes yn berpendicwlar i **gyhydbotensialau**.`, R`Field strength = **minus the gradient** of the potential–distance graph. Field lines are perpendicular to **equipotentials**.`]
      ],
      q: [
        { id: "pq-fld-1", m: 2, q: [R`Darganfyddwch y grym rhwng gwefrau $2.0$ μC a $3.0$ μC sydd $0.10$ m ar wahân (2 le degol).`, R`Find the force between charges of $2.0$ μC and $3.0$ μC that are $0.10$ m apart (2 decimal places).`], a: [["N", 5.39, 0.005]], h: R`$F = \dfrac{kQ_1Q_2}{r^2}$, $k = 8.99 \times 10^9$`, s: [R`$\dfrac{8.99 \times 10^9 \times 6.0 \times 10^{-12}}{0.010} = 5.39$ N`] },
        { id: "pq-fld-2", m: 2, q: [R`Darganfyddwch $g$ ar arwyneb y Ddaear ($M = 5.97 \times 10^{24}$ kg, $r = 6.37 \times 10^6$ m) (2 le degol).`, R`Find $g$ at the Earth's surface ($M = 5.97 \times 10^{24}$ kg, $r = 6.37 \times 10^6$ m) (2 decimal places).`], a: [["N kg$^{-1}$", 9.81, 0.005]], h: R`$g = \dfrac{GM}{r^2}$`, s: [R`$\dfrac{6.67 \times 10^{-11} \times 5.97 \times 10^{24}}{(6.37 \times 10^6)^2} = 9.81$ N kg$^{-1}$`] },
        { id: "pq-fld-3", m: 2, q: [R`Darganfyddwch y potensial $0.10$ m o wefr bwynt $1.0$ nC (1 lle degol).`, R`Find the potential $0.10$ m from a $1.0$ nC point charge (1 decimal place).`], a: [["V", 89.9, 0.05]], h: R`$V = \dfrac{kQ}{r}$`, s: [R`$\dfrac{8.99 \times 10^9 \times 1.0 \times 10^{-9}}{0.10} = 89.9$ V`] },
        { id: "pq-fld-4", m: 1, q: [R`Sut mae llinellau maes a chyhydbotensialau yn perthyn i'w gilydd?`, R`How are field lines and equipotentials related?`],
          g: { x: [-3, 3], y: [-3, 3], equal: 1, axes: 0, par: [{ p: (t) => [Math.cos(t), Math.sin(t)], t: [0, 2 * Math.PI], c: 2, dash: 1 }, { p: (t) => [2 * Math.cos(t), 2 * Math.sin(t)], t: [0, 2 * Math.PI], c: 2, dash: 1 }], lines: [[0.3, 0, 2.8, 0, 1, "arrow"], [-0.3, 0, -2.8, 0, 1, "arrow"], [0, 0.3, 0, 2.8, 1, "arrow"], [0, -0.3, 0, -2.8, 1, "arrow"], [0.21, 0.21, 1.98, 1.98, 1, "arrow"], [-0.21, -0.21, -1.98, -1.98, 1, "arrow"], [0.21, -0.21, 1.98, -1.98, 1, "arrow"], [-0.21, 0.21, -1.98, 1.98, 1, "arrow"]], pts: [[0, 0, "+", 1]] },
          o: [["Maen nhw bob amser yn berpendicwlar", "They are always perpendicular"], ["Maen nhw bob amser yn baralel", "They are always parallel"], ["Does dim perthynas", "There is no relationship"]], k: 0,
          h: [R`Dim gwaith wrth symud ar hyd cyhydbotensial.`, R`No work moving along an equipotential.`], s: [[R`Mae symud ar hyd cyhydbotensial yn golygu dim newid potensial, felly dim gwaith: rhaid i'r grym (y maes) fod ar ongl sgwâr.`], [R`Moving along an equipotential means no change of potential, so no work: the force (the field) must be at right angles.`]] }
      ],
      c: [["Deddf Coulomb", "Coulomb's law", R`$F = \dfrac{Q_1Q_2}{4\pi\varepsilon_0 r^2}$`, R`$F = \dfrac{Q_1Q_2}{4\pi\varepsilon_0 r^2}$`], ["Potensial disgyrchiant", "Gravitational potential", R`$V_g = -\dfrac{GM}{r}$`, R`$V_g = -\dfrac{GM}{r}$`], ["Cryfder maes o graff", "Field strength from a graph", R`$-$graddiant $V$–$r$`, R`$-$gradient of $V$–$r$`]]
    },
    {
      id: "p-orbits", cy: "Orbitau a'r bydysawd ehangach", en: "Orbits and the wider universe",
      n: [
        [R`**Deddfau Kepler:** (1) orbitau eliptig, yr Haul mewn ffocws; (2) llinell yn ysgubo arwynebeddau hafal mewn amseroedd hafal; (3) $T^2 \propto r^3$: $T^2 = \dfrac{4\pi^2 r^3}{GM}$.`, R`**Kepler's laws:** (1) elliptical orbits, Sun at a focus; (2) a line sweeps equal areas in equal times; (3) $T^2 \propto r^3$: $T^2 = \dfrac{4\pi^2 r^3}{GM}$.`],
        [R`**Mater tywyll:** mae cromliniau cylchdroi galaethau'n wastad, felly mae mwy o fàs nag sydd i'w weld. **Effaith Doppler:** $\dfrac{\Delta\lambda}{\lambda} = \dfrac{v}{c}$ (rhuddiad = symud i ffwrdd).`, R`**Dark matter:** galaxy rotation curves are flat, so there is more mass than we can see. **Doppler effect:** $\dfrac{\Delta\lambda}{\lambda} = \dfrac{v}{c}$ (redshift = moving away).`],
        [R`**Deddf Hubble:** $v = H_0D$. Oed y bydysawd $\approx \dfrac{1}{H_0}$. **Dwysedd critigol:** $\rho_c = \dfrac{3H_0^2}{8\pi G}$.`, R`**Hubble's law:** $v = H_0D$. Age of the universe $\approx \dfrac{1}{H_0}$. **Critical density:** $\rho_c = \dfrac{3H_0^2}{8\pi G}$.`]
      ],
      q: [
        { id: "pq-orb-1", m: 3, q: [R`Mae lloeren mewn orbit cylchol o radiws $4.22 \times 10^7$ m o amgylch y Ddaear ($M = 5.97 \times 10^{24}$ kg). Darganfyddwch ei chyfnod mewn oriau (1 lle degol).`, R`A satellite orbits the Earth ($M = 5.97 \times 10^{24}$ kg) in a circle of radius $4.22 \times 10^7$ m. Find its period in hours (1 decimal place).`], a: [["h", 24.0, 0.05]],
          h: R`$T = 2\pi\sqrt{\dfrac{r^3}{GM}}$`, s: [R`$T = 2\pi\sqrt{\dfrac{(4.22 \times 10^7)^3}{6.67 \times 10^{-11} \times 5.97 \times 10^{24}}} = 86\,300$ s`, [R`$\approx 24.0$ awr (geosefydlog)`, R`$\approx 24.0$ hours (geostationary)`]] },
        { id: "pq-orb-2", m: 1, q: [R`Gyda $H_0 = 2.2 \times 10^{-18}$ s$^{-1}$, darganfyddwch gyflymder galaeth $1.0 \times 10^{24}$ m i ffwrdd.`, R`With $H_0 = 2.2 \times 10^{-18}$ s$^{-1}$, find the speed of a galaxy $1.0 \times 10^{24}$ m away.`], a: [["m s$^{-1}$", 2.2e6, 0.01e6]], h: R`$v = H_0D$`, s: [R`$2.2 \times 10^{-18} \times 1.0 \times 10^{24} = 2.2 \times 10^6$ m s$^{-1}$`] },
        { id: "pq-orb-3", m: 2, q: [R`Mae llinell hydrogen $656.0$ nm yn cael ei gweld ar $662.6$ nm. Darganfyddwch gyflymder y seren (e.e. 3.02e6).`, R`A $656.0$ nm hydrogen line is observed at $662.6$ nm. Find the star's speed (e.g. 3.02e6).`], a: [["m s$^{-1}$", 3.02e6, 0.01e6]], h: R`$v = \dfrac{\Delta\lambda}{\lambda}c$`, s: [[R`$\dfrac{6.6}{656.0} \times 3.00 \times 10^8 = 3.02 \times 10^6$ m s$^{-1}$, i ffwrdd`, R`$\dfrac{6.6}{656.0} \times 3.00 \times 10^8 = 3.02 \times 10^6$ m s$^{-1}$, away`]] },
        { id: "pq-orb-4", m: 1, q: [R`Pa dystiolaeth sy'n awgrymu bod mater tywyll yn bodoli?`, R`What evidence suggests dark matter exists?`],
          g: { x: [0, 30], y: [0, 300], xt: 10, yt: 100, fns: [{ f: (r) => 230 * (1 - Math.exp(-r / 2.5)), c: 0 }, { f: (r) => r < 5 ? 46 * r : 230 * Math.sqrt(5 / r), c: 1, dash: 1 }], txt: [[25, 250, ["arsylwyd", "observed"], 0], [24, 120, ["disgwyliedig", "expected"], 1], [28, 15, "r / kpc", 3], [4, 290, "v / km s⁻¹", 3]] },
          o: [["Mae cromliniau cylchdroi galaethau'n wastad ymhell o'r canol", "Galaxy rotation curves are flat far from the centre"], ["Mae galaethau'n symud i ffwrdd oddi wrthym", "Galaxies are moving away from us"], ["Mae'r awyr yn dywyll yn y nos", "The sky is dark at night"]], k: 0,
          h: [R`Edrychwch ar y graff.`, R`Look at the graph.`], s: [[R`Dylai sêr pell symud yn arafach ($v \propto 1/\sqrt{r}$), ond dydyn nhw ddim: mae màs anweledig ychwanegol.`], [R`Distant stars should move slower ($v \propto 1/\sqrt{r}$), but they don't: there is extra invisible mass.`]] }
      ],
      c: [["Trydedd ddeddf Kepler", "Kepler's third law", R`$T^2 = \dfrac{4\pi^2 r^3}{GM}$`, R`$T^2 = \dfrac{4\pi^2 r^3}{GM}$`], ["Deddf Hubble", "Hubble's law", R`$v = H_0D$`, R`$v = H_0D$`], ["Doppler", "Doppler", R`$\dfrac{\Delta\lambda}{\lambda} = \dfrac{v}{c}$`, R`$\dfrac{\Delta\lambda}{\lambda} = \dfrac{v}{c}$`]]
    },
    {
      id: "p-mag", cy: "Meysydd magnetig", en: "Magnetic fields",
      n: [
        [R`**Grym ar gerrynt:** $F = BIl\sin\theta$ (rheol llaw chwith Fleming). **Grym ar wefr sy'n symud:** $F = Bqv\sin\theta$: mae'n achosi mudiant cylchol, $r = \dfrac{mv}{Bq}$.`, R`**Force on a current:** $F = BIl\sin\theta$ (Fleming's left-hand rule). **Force on a moving charge:** $F = Bqv\sin\theta$: it causes circular motion, $r = \dfrac{mv}{Bq}$.`],
        [R`**Gwifren hir:** $B = \dfrac{\mu_0 I}{2\pi a}$. **Solenoid:** $B = \mu_0 nI$ ($n$ = troadau y metr). Mae dau gerrynt paralel yn **atynnu**; dirgroes yn **gwrthyrru**.`, R`**Long wire:** $B = \dfrac{\mu_0 I}{2\pi a}$. **Solenoid:** $B = \mu_0 nI$ ($n$ = turns per metre). Two parallel currents **attract**; opposite currents **repel**.`],
        [R`**Effaith Hall:** foltedd ar draws dargludydd mewn maes, $V_H \propto B$: dyma sut mae chwiliedydd Hall yn mesur $B$. Cyflymyddion: seiclotron (maes $B$ + maes $E$ eiledol).`, R`**Hall effect:** a voltage across a conductor in a field, $V_H \propto B$: how a Hall probe measures $B$. Accelerators: cyclotron ($B$ field + alternating $E$ field).`]
      ],
      q: [
        { id: "pq-mag-1", m: 1, q: [R`Mae gwifren $0.050$ m gyda $3.0$ A ar ongl sgwâr i faes $0.20$ T. Darganfyddwch y grym.`, R`A $0.050$ m wire carrying $3.0$ A is at right angles to a $0.20$ T field. Find the force.`], a: [["N", 0.03, 0.0001]], h: R`$F = BIl$`, s: [R`$0.20 \times 3.0 \times 0.050 = 0.030$ N`] },
        { id: "pq-mag-2", m: 3, q: [R`Mae proton ($m = 1.67 \times 10^{-27}$ kg) yn symud ar $2.0 \times 10^6$ m s$^{-1}$ ar ongl sgwâr i faes $0.50$ T. Darganfyddwch y grym a radiws ei lwybr (mewn cm, 1 lle degol).`, R`A proton ($m = 1.67 \times 10^{-27}$ kg) moves at $2.0 \times 10^6$ m s$^{-1}$ at right angles to a $0.50$ T field. Find the force and the radius of its path (in cm, 1 decimal place).`], a: [["F / N", 1.6e-13, 0.01e-13], ["r / cm", 4.2, 0.05]],
          g: { x: [-3, 3], y: [-3, 3], equal: 1, axes: 0, par: [{ p: (t) => [2 * Math.cos(t), 2 * Math.sin(t)], t: [0, 2 * Math.PI], c: 2 }], lines: [[0, -2, 1.2, -2, 1, "arrow"], [0, -2, 0, -1, 0, "arrow"]], pts: [[0, -2, "p⁺", 1]], txt: [...[-2.5, -1.25, 0, 1.25, 2.5].flatMap((x) => [-2.5, -1.25, 0, 1.25, 2.5].filter((y) => Math.abs(Math.hypot(x, y) - 2) > 0.35 && !(Math.abs(x) < 0.6 && y < -0.8)).map((y) => [x, y, "×", 3])), [2.75, 2.75, ["B i mewn", "B into page"], 3, "end"], [1.5, -2.4, "v", 1], [0.35, -1.2, "F", 0]], fixed: 1 },
          h: R`$F = Bqv$, $r = \dfrac{mv}{Bq}$`, s: [R`$F = 0.50 \times 1.60 \times 10^{-19} \times 2.0 \times 10^6 = 1.6 \times 10^{-13}$ N`, R`$r = \dfrac{1.67 \times 10^{-27} \times 2.0 \times 10^6}{0.50 \times 1.60 \times 10^{-19}} = 0.042$ m $= 4.2$ cm`] },
        { id: "pq-mag-3", m: 2, q: [R`Darganfyddwch y maes $0.020$ m o wifren hir syth sy'n cario $10$ A.`, R`Find the field $0.020$ m from a long straight wire carrying $10$ A.`], a: [["T", 1e-4, 0.01e-4]], h: R`$B = \dfrac{\mu_0 I}{2\pi a}$`, s: [R`$\dfrac{4\pi \times 10^{-7} \times 10}{2\pi \times 0.020} = 1.0 \times 10^{-4}$ T`] },
        { id: "pq-mag-4", m: 2, q: [R`Mae gan solenoid $2000$ troad y metr a cherrynt $0.50$ A. Darganfyddwch y maes y tu mewn.`, R`A solenoid has $2000$ turns per metre and a current of $0.50$ A. Find the field inside.`], a: [["T", 1.257e-3, 0.002e-3]], h: R`$B = \mu_0 nI$`, s: [R`$4\pi \times 10^{-7} \times 2000 \times 0.50 = 1.26 \times 10^{-3}$ T`] }
      ],
      c: [["Grym ar gerrynt", "Force on a current", R`$F = BIl\sin\theta$`, R`$F = BIl\sin\theta$`], ["Grym ar wefr", "Force on a charge", R`$F = Bqv\sin\theta$`, R`$F = Bqv\sin\theta$`], ["Solenoid", "Solenoid", R`$B = \mu_0 nI$`, R`$B = \mu_0 nI$`]]
    },
    {
      id: "p-induct", cy: "Anwythiad electromagnetig", en: "Electromagnetic induction",
      n: [
        [R`**Fflwcs magnetig** $\Phi = AB\cos\theta$ (Wb). **Cysylltedd fflwcs** $= N\Phi$.`, R`**Magnetic flux** $\Phi = AB\cos\theta$ (Wb). **Flux linkage** $= N\Phi$.`],
        [R`**Deddf Faraday:** g.e.m. anwythol = cyfradd newid cysylltedd fflwcs. **Deddf Lenz:** mae'r g.e.m. yn gwrthwynebu'r newid sy'n ei achosi: $\mathcal{E} = -\dfrac{\Delta(N\Phi)}{\Delta t}$.`, R`**Faraday's law:** induced emf = rate of change of flux linkage. **Lenz's law:** the emf opposes the change causing it: $\mathcal{E} = -\dfrac{\Delta(N\Phi)}{\Delta t}$.`],
        [R`Rhoden yn symud: $\mathcal{E} = Blv$. Coil yn cylchdroi: g.e.m. sinwsoidaidd.`, R`Moving rod: $\mathcal{E} = Blv$. Rotating coil: sinusoidal emf.`]
      ],
      q: [
        { id: "pq-ind-1", m: 2, q: [R`Mae coil $200$ troad gydag arwynebedd $0.010$ m$^2$ ar ongl sgwâr i faes $0.50$ T. Darganfyddwch y fflwcs a'r cysylltedd fflwcs.`, R`A $200$-turn coil of area $0.010$ m$^2$ is at right angles to a $0.50$ T field. Find the flux and the flux linkage.`], a: [["Φ / Wb", 0.005, 0.00001], ["NΦ / Wb", 1, 0.001]], h: R`$\Phi = AB$`, s: [R`$\Phi = 0.010 \times 0.50 = 5.0 \times 10^{-3}$ Wb`, R`$N\Phi = 200 \times 5.0 \times 10^{-3} = 1.0$ Wb`] },
        { id: "pq-ind-2", m: 2, q: [R`Mae'r coil yn cael ei dynnu allan o'r maes mewn $0.20$ s. Darganfyddwch y g.e.m. cymedrig.`, R`The coil is pulled out of the field in $0.20$ s. Find the mean emf.`], a: [["V", 5, 0.001]], h: R`$\mathcal{E} = \dfrac{\Delta(N\Phi)}{\Delta t}$`, s: [R`$\dfrac{1.0}{0.20} = 5.0$ V`] },
        { id: "pq-ind-3", m: 2, q: [R`Mae rhoden $0.30$ m yn symud ar $4.0$ m s$^{-1}$ ar ongl sgwâr i faes $0.25$ T. Darganfyddwch y g.e.m.`, R`A $0.30$ m rod moves at $4.0$ m s$^{-1}$ at right angles to a $0.25$ T field. Find the emf.`], a: [["V", 0.3, 0.0001]], h: R`$\mathcal{E} = Blv$`, s: [R`$0.25 \times 0.30 \times 4.0 = 0.30$ V`] },
        { id: "pq-ind-4", m: 1, q: [R`Mae magnet yn cael ei wthio i mewn i coil. Beth mae deddf Lenz yn ei ddweud am y cerrynt anwythol?`, R`A magnet is pushed into a coil. What does Lenz's law say about the induced current?`], o: [["Mae'n creu maes sy'n gwrthwynebu'r magnet sy'n dod i mewn", "It creates a field that opposes the incoming magnet"], ["Mae'n helpu tynnu'r magnet i mewn", "It helps pull the magnet in"], ["Does dim cerrynt", "There is no current"]], k: 0,
          h: [R`Cadwraeth egni.`, R`Conservation of energy.`], s: [[R`Rhaid gwneud gwaith yn erbyn y gwrthwynebiad: dyna o ble mae'r egni trydanol yn dod.`], [R`Work must be done against the opposition: that's where the electrical energy comes from.`]] }
      ],
      c: [["Fflwcs", "Flux", R`$\Phi = AB\cos\theta$`, R`$\Phi = AB\cos\theta$`], ["Deddf Faraday", "Faraday's law", R`$\mathcal{E} = -\dfrac{\Delta(N\Phi)}{\Delta t}$`, R`$\mathcal{E} = -\dfrac{\Delta(N\Phi)}{\Delta t}$`], ["Deddf Lenz", "Lenz's law", "Mae'r g.e.m. yn gwrthwynebu'r newid", "The emf opposes the change"]]
    },
    // ---------- Options: choose one ----------
    {
      id: "p-optA", sec: "opt", cy: "Opsiwn A: Cerhyntau eiledol", en: "Option A: Alternating currents",
      n: [
        [R`**Gwerthoedd isradd sgwâr cymedrig:** $V_{\text{rms}} = \dfrac{V_0}{\sqrt{2}}$, $I_{\text{rms}} = \dfrac{I_0}{\sqrt{2}}$. Coil yn cylchdroi: $V = \omega BAN\sin\omega t$.`, R`**RMS values:** $V_{\text{rms}} = \dfrac{V_0}{\sqrt{2}}$, $I_{\text{rms}} = \dfrac{I_0}{\sqrt{2}}$. Rotating coil: $V = \omega BAN\sin\omega t$.`],
        [R`**Adweithedd:** $X_L = \omega L$, $X_C = \dfrac{1}{\omega C}$. **Rhwystriant** $Z = \sqrt{R^2 + (X_L - X_C)^2}$. Ffasorau ac ongl gwedd $\tan\phi = \dfrac{X_L - X_C}{R}$.`, R`**Reactance:** $X_L = \omega L$, $X_C = \dfrac{1}{\omega C}$. **Impedance** $Z = \sqrt{R^2 + (X_L - X_C)^2}$. Phasors and phase angle $\tan\phi = \dfrac{X_L - X_C}{R}$.`],
        [R`**Cyseiniant RCL:** $X_L = X_C$, $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$. **Ffactor Q** $= \dfrac{\omega_0 L}{R}$: miniogrwydd y gyseiniant.`, R`**RCL resonance:** $X_L = X_C$, $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$. **Q factor** $= \dfrac{\omega_0 L}{R}$: sharpness of resonance.`]
      ],
      q: [
        { id: "pq-oa-1", m: 1, q: [R`Mae gan y prif gyflenwad foltedd brig $325$ V. Darganfyddwch y foltedd isradd sgwâr cymedrig (1 lle degol).`, R`The mains has a peak voltage of $325$ V. Find the rms voltage (1 decimal place).`], a: [["V", 229.8, 0.05]], h: R`$V_0/\sqrt{2}$`, s: [R`$\dfrac{325}{\sqrt{2}} = 229.8$ V`] },
        { id: "pq-oa-2", m: 2, q: [R`Darganfyddwch adweithedd cynhwysydd $10$ μF ar $50$ Hz (1 lle degol).`, R`Find the reactance of a $10$ μF capacitor at $50$ Hz (1 decimal place).`], a: [["Ω", 318.3, 0.05]], h: R`$X_C = \dfrac{1}{2\pi fC}$`, s: [R`$\dfrac{1}{2\pi \times 50 \times 10 \times 10^{-6}} = 318.3$ Ω`] },
        { id: "pq-oa-3", m: 2, q: [R`Darganfyddwch amledd cyseiniant cylched gyda $L = 0.10$ H a $C = 10$ μF (1 lle degol).`, R`Find the resonant frequency of a circuit with $L = 0.10$ H and $C = 10$ μF (1 decimal place).`], a: [["Hz", 159.2, 0.05]], h: R`$f_0 = \dfrac{1}{2\pi\sqrt{LC}}$`, s: [R`$\dfrac{1}{2\pi\sqrt{0.10 \times 10^{-5}}} = 159.2$ Hz`] }
      ],
      c: [["Foltedd rms", "RMS voltage", R`$V_0/\sqrt{2}$`, R`$V_0/\sqrt{2}$`], ["Adweithedd cynhwysol", "Capacitive reactance", R`$X_C = \dfrac{1}{\omega C}$`, R`$X_C = \dfrac{1}{\omega C}$`], ["Amledd cyseiniant", "Resonant frequency", R`$\dfrac{1}{2\pi\sqrt{LC}}$`, R`$\dfrac{1}{2\pi\sqrt{LC}}$`]]
    },
    {
      id: "p-optB", sec: "opt", cy: "Opsiwn B: Ffiseg feddygol", en: "Option B: Medical physics",
      n: [
        [R`**Pelydrau X:** electronau cyflym yn taro targed. **Gwanhad:** $I = I_0e^{-\mu x}$. **Sganio CT:** llawer o sleisys o onglau gwahanol.`, R`**X-rays:** fast electrons hitting a target. **Attenuation:** $I = I_0e^{-\mu x}$. **CT scanning:** many slices from different angles.`],
        [R`**Uwchsain:** rhwystriant acwstig $Z = c\rho$; adlewyrchiad mawr pan fo $Z$ yn wahanol iawn (felly gel). Doppler ar gyfer llif gwaed. **MRI:** amledd Larmor $f = 42.6 \times 10^6 B$.`, R`**Ultrasound:** acoustic impedance $Z = c\rho$; large reflection when $Z$ differs a lot (hence gel). Doppler for blood flow. **MRI:** Larmor frequency $f = 42.6 \times 10^6 B$.`],
        [R`**Dos:** amsugnol (Gy), cywerth (Sv, $\times$ ffactor pwysoli pelydriad), effeithiol (Sv, $\times$ ffactor meinwe). Olinyddion, camera gama, PET.`, R`**Dose:** absorbed (Gy), equivalent (Sv, $\times$ radiation weighting), effective (Sv, $\times$ tissue weighting). Tracers, gamma camera, PET.`]
      ],
      q: [
        { id: "pq-ob-1", m: 2, q: [R`Mae gan ddefnydd $\mu = 0.50$ cm$^{-1}$. Pa ffracsiwn o'r pelydrau X sy'n mynd drwy $2.0$ cm? (3 lle degol)`, R`A material has $\mu = 0.50$ cm$^{-1}$. What fraction of X-rays passes through $2.0$ cm? (3 decimal places)`], a: [["", 0.368, 0.0005]], h: R`$\dfrac{I}{I_0} = e^{-\mu x}$`, s: [R`$e^{-0.50 \times 2.0} = e^{-1} = 0.368$`] },
        { id: "pq-ob-2", m: 1, q: [R`Darganfyddwch rwystriant acwstig meinwe gyda $\rho = 1000$ kg m$^{-3}$ a $c = 1500$ m s$^{-1}$.`, R`Find the acoustic impedance of tissue with $\rho = 1000$ kg m$^{-3}$ and $c = 1500$ m s$^{-1}$.`], a: [["kg m$^{-2}$ s$^{-1}$", 1.5e6, 0.001e6]], h: R`$Z = c\rho$`, s: [R`$1500 \times 1000 = 1.5 \times 10^6$ kg m$^{-2}$ s$^{-1}$`] },
        { id: "pq-ob-3", m: 1, q: [R`Darganfyddwch amledd Larmor protonau mewn sganiwr MRI $1.5$ T (mewn MHz, 1 lle degol).`, R`Find the Larmor frequency of protons in a $1.5$ T MRI scanner (in MHz, 1 decimal place).`], a: [["MHz", 63.9, 0.05]], h: R`$f = 42.6 \times 10^6 B$`, s: [R`$42.6 \times 1.5 = 63.9$ MHz`] }
      ],
      c: [["Gwanhad", "Attenuation", R`$I = I_0e^{-\mu x}$`, R`$I = I_0e^{-\mu x}$`], ["Rhwystriant acwstig", "Acoustic impedance", R`$Z = c\rho$`, R`$Z = c\rho$`], ["Amledd Larmor", "Larmor frequency", R`$f = 42.6 \times 10^6 B$`, R`$f = 42.6 \times 10^6 B$`]]
    },
    {
      id: "p-optC", sec: "opt", cy: "Opsiwn C: Ffiseg chwaraeon", en: "Option C: The physics of sports",
      n: [
        [R`**Sefydlogrwydd:** craidd disgyrchiant isel, sylfaen lydan. **Ysgogiad** $Ft = mv - mu$. **Cyfernod adfer** $e = \dfrac{\text{buanedd gwahanu}}{\text{buanedd nesáu}}$.`, R`**Stability:** low centre of gravity, wide base. **Impulse** $Ft = mv - mu$. **Coefficient of restitution** $e = \dfrac{\text{speed of separation}}{\text{speed of approach}}$.`],
        [R`**Cylchdroi:** moment inertia $I$, $\tau = I\alpha$, momentwm onglaidd $L = I\omega$ (wedi'i gadw), egni cinetig cylchdro $\tfrac{1}{2}I\omega^2$.`, R`**Rotation:** moment of inertia $I$, $\tau = I\alpha$, angular momentum $L = I\omega$ (conserved), rotational kinetic energy $\tfrac{1}{2}I\omega^2$.`],
        [R`**Bernoulli:** $p = p_0 - \tfrac{1}{2}\rho v^2$ (troelli pêl). **Grym llusg:** $F_D = \tfrac{1}{2}\rho v^2AC_D$.`, R`**Bernoulli:** $p = p_0 - \tfrac{1}{2}\rho v^2$ (ball spin). **Drag force:** $F_D = \tfrac{1}{2}\rho v^2AC_D$.`]
      ],
      q: [
        { id: "pq-oc-1", m: 2, q: [R`Mae pêl $0.45$ kg yn cael ei chicio o ddisymudedd i $25$ m s$^{-1}$, cyswllt $0.010$ s. Darganfyddwch y grym cymedrig.`, R`A $0.45$ kg ball is kicked from rest to $25$ m s$^{-1}$, contact $0.010$ s. Find the mean force.`], a: [["N", 1125, 0.5]], h: R`$F = \dfrac{mv - mu}{t}$`, s: [R`$\dfrac{0.45 \times 25}{0.010} = 1125$ N`] },
        { id: "pq-oc-2", m: 2, q: [R`Mae sglefriwr yn troelli ar $2.0$ rad s$^{-1}$ gyda $I = 4.0$ kg m$^2$. Mae'n tynnu ei breichiau i mewn i $I = 1.0$ kg m$^2$. Darganfyddwch y cyflymder onglaidd newydd.`, R`A skater spins at $2.0$ rad s$^{-1}$ with $I = 4.0$ kg m$^2$. She pulls her arms in to $I = 1.0$ kg m$^2$. Find the new angular velocity.`], a: [["rad s$^{-1}$", 8, 0.001]], h: R`$I_1\omega_1 = I_2\omega_2$`, s: [R`$4.0 \times 2.0 = 1.0\,\omega_2 \Rightarrow \omega_2 = 8.0$ rad s$^{-1}$`] },
        { id: "pq-oc-3", m: 2, q: [R`Darganfyddwch y llusg ar seiclwr: $\rho = 1.2$ kg m$^{-3}$, $v = 10$ m s$^{-1}$, $A = 0.50$ m$^2$, $C_D = 0.90$.`, R`Find the drag on a cyclist: $\rho = 1.2$ kg m$^{-3}$, $v = 10$ m s$^{-1}$, $A = 0.50$ m$^2$, $C_D = 0.90$.`], a: [["N", 27, 0.01]], h: R`$F_D = \tfrac{1}{2}\rho v^2AC_D$`, s: [R`$0.5 \times 1.2 \times 100 \times 0.50 \times 0.90 = 27$ N`] }
      ],
      c: [["Ysgogiad", "Impulse", R`$Ft = mv - mu$`, R`$Ft = mv - mu$`], ["Momentwm onglaidd", "Angular momentum", R`$L = I\omega$`, R`$L = I\omega$`], ["Llusg", "Drag", R`$F_D = \tfrac{1}{2}\rho v^2AC_D$`, R`$F_D = \tfrac{1}{2}\rho v^2AC_D$`]]
    },
    {
      id: "p-optD", sec: "opt", cy: "Opsiwn D: Egni a'r amgylchedd", en: "Option D: Energy and the environment",
      n: [
        [R`**Tymheredd y Ddaear:** cydbwysedd rhwng egni'r Haul i mewn ac egni wedi'i ail-belydru (isgoch), wedi'i effeithio gan CO$_2$. Wien a Stefan. Mae iâ tir yn toddi'n codi lefel y môr; nid yw mynyddoedd iâ yn gwneud hynny (Archimedes).`, R`**Earth's temperature:** balance between solar energy in and re-radiated energy (infrared), affected by CO$_2$. Wien and Stefan. Melting land ice raises sea level; icebergs don't (Archimedes).`],
        [R`**Gwynt:** $P = \tfrac{1}{2}\rho Av^3$. **Solar:** $I = \dfrac{P}{A}$, cadwyn proton–proton. **Hydro / llanw / storio pwmp:** $E_p \to E_k$. **Niwclear:** cyfoethogi, bridio; ymasiad yn anodd (y "lluoswm triphlyg").`, R`**Wind:** $P = \tfrac{1}{2}\rho Av^3$. **Solar:** $I = \dfrac{P}{A}$, proton–proton chain. **Hydro / tidal / pumped storage:** $E_p \to E_k$. **Nuclear:** enrichment, breeding; fusion is hard (the "triple product").`],
        [R`**Dargludiad thermol:** $\dfrac{Q}{\Delta t} = -kA\dfrac{\Delta\theta}{\Delta x}$. **Gwerth U:** cyfradd colli gwres $= UA\Delta\theta$. Celloedd tanwydd: hydrogen + ocsigen → trydan + dŵr.`, R`**Thermal conduction:** $\dfrac{Q}{\Delta t} = -kA\dfrac{\Delta\theta}{\Delta x}$. **U-value:** rate of heat loss $= UA\Delta\theta$. Fuel cells: hydrogen + oxygen → electricity + water.`]
      ],
      q: [
        { id: "pq-od-1", m: 2, q: [R`Mae gan dyrbin gwynt lafnau $20$ m o hyd. Darganfyddwch y pŵer yn y gwynt ar $10$ m s$^{-1}$ ($\rho = 1.2$ kg m$^{-3}$).`, R`A wind turbine has $20$ m blades. Find the power in the wind at $10$ m s$^{-1}$ ($\rho = 1.2$ kg m$^{-3}$).`], a: [["W", 7.54e5, 0.01e5]], h: R`$A = \pi r^2$, $P = \tfrac{1}{2}\rho Av^3$`, s: [R`$A = \pi(20)^2 = 1257$ m$^2$`, R`$P = 0.5 \times 1.2 \times 1257 \times 1000 = 7.54 \times 10^5$ W`] },
        { id: "pq-od-2", m: 1, q: [R`Mae gan wal $U = 0.30$ W m$^{-2}$ K$^{-1}$ ac arwynebedd $50$ m$^2$. Mae'r gwahaniaeth tymheredd yn $15$ K. Darganfyddwch gyfradd colli gwres.`, R`A wall has $U = 0.30$ W m$^{-2}$ K$^{-1}$ and area $50$ m$^2$. The temperature difference is $15$ K. Find the rate of heat loss.`], a: [["W", 225, 0.1]], h: R`$UA\Delta\theta$`, s: [R`$0.30 \times 50 \times 15 = 225$ W`] },
        { id: "pq-od-3", m: 1, q: [R`Os yw buanedd y gwynt yn dyblu, beth sy'n digwydd i'r pŵer?`, R`If the wind speed doubles, what happens to the power?`], o: [["Mae'n cynyddu $8$ gwaith", "It increases $8$ times"], ["Mae'n dyblu", "It doubles"], ["Mae'n cynyddu $4$ gwaith", "It increases $4$ times"]], k: 0,
          h: R`$P \propto v^3$`, s: [R`$2^3 = 8$`] }
      ],
      c: [["Pŵer gwynt", "Wind power", R`$P = \tfrac{1}{2}\rho Av^3$`, R`$P = \tfrac{1}{2}\rho Av^3$`], ["Gwerth U", "U-value", R`Cyfradd colli gwres $= UA\Delta\theta$`, R`Heat loss rate $= UA\Delta\theta$`], ["Dargludiad thermol", "Thermal conduction", R`$\dfrac{Q}{\Delta t} = -kA\dfrac{\Delta\theta}{\Delta x}$`, R`$\dfrac{Q}{\Delta t} = -kA\dfrac{\Delta\theta}{\Delta x}$`]]
    }
  ]
});

(window.UNITS = window.UNITS || []).push({
  id: "p5", subj: "physics", cy: "U2 Uned 5: Arholiad ymarferol", en: "A2 Unit 5: Practical examination", short: { cy: "Uned 5", en: "Unit 5" }, colour: "#475569",
  sub: ["Tasg arbrofol + tasg dadansoddi", "Experimental task + analysis task"],
  topics: [
    {
      id: "p-practical", cy: "Ansicrwydd a sgiliau ymarferol", en: "Uncertainties and practical skills",
      n: [
        [R`**Ansicrwydd absoliwt:** e.e. $2.50 \pm 0.05$ cm. **Canran ansicrwydd** $= \dfrac{\text{ansicrwydd}}{\text{gwerth}} \times 100\%$.`, R`**Absolute uncertainty:** e.g. $2.50 \pm 0.05$ cm. **Percentage uncertainty** $= \dfrac{\text{uncertainty}}{\text{value}} \times 100\%$.`],
        [R`**Cyfuno:** adio/tynnu → adiwch yr ansicrwyddau absoliwt. Lluosi/rhannu → adiwch y canrannau. Pŵer $n$ → lluoswch y ganran â $n$.`, R`**Combining:** add/subtract → add absolute uncertainties. Multiply/divide → add percentages. Power $n$ → multiply the percentage by $n$.`],
        [R`**Gwall hap:** gwasgariad mewn darlleniadau (lleihau drwy ailadrodd a chyfartaleddu). **Gwall systematig:** yr un gwyriad bob tro (e.e. gwall sero). Graff: llinell ffit orau, graddiant o driongl mawr, llinellau ffit waethaf ar gyfer ansicrwydd graddiant.`, R`**Random error:** scatter in readings (reduce by repeating and averaging). **Systematic error:** the same offset every time (e.g. zero error). Graph: line of best fit, gradient from a large triangle, worst-fit lines for gradient uncertainty.`]
      ],
      q: [
        { id: "pq-pr-1", m: 1, q: [R`Mae hyd yn $2.50 \pm 0.05$ cm. Beth yw'r ganran ansicrwydd?`, R`A length is $2.50 \pm 0.05$ cm. What is the percentage uncertainty?`], a: [["%", 2, 0.001]], h: R`$\dfrac{0.05}{2.50} \times 100$`, s: [R`$2\%$`] },
        { id: "pq-pr-2", m: 2, q: [R`Mae ochr sgwâr yn $2.0 \pm 0.1$ cm. Beth yw'r ganran ansicrwydd yn ei arwynebedd?`, R`A square's side is $2.0 \pm 0.1$ cm. What is the percentage uncertainty in its area?`], a: [["%", 10, 0.001]], h: [R`Pŵer $2$: dyblwch y ganran.`, R`Power $2$: double the percentage.`], s: [R`$\dfrac{0.1}{2.0} = 5\%$`, R`$A = s^2$: $2 \times 5\% = 10\%$`] },
        { id: "pq-pr-3", m: 2, q: [R`Darganfyddwch raddiant y llinell ffit orau.`, R`Find the gradient of the line of best fit.`],
          g: { x: [0, 6], y: [0, 15], xt: 1, yt: 5, fns: [{ f: (x) => 2 + 2 * x, c: 0 }], pts: [[0.5, 3.2, "", 1], [1.5, 4.8, "", 1], [2.5, 7.2, "", 1], [3.5, 8.8, "", 1], [4.5, 11.1, "", 1], [5.5, 12.9, "", 1]], lines: [[0, 2, 5, 2, 3, "dash"], [5, 2, 5, 12, 3, "dash"]], txt: [[5.6, 0.7, "t/s", 3], [0.6, 14.3, "v / m s⁻¹", 3]] },
          a: [["", 2, 0.05]], h: [R`Triongl mawr: o $(0, 2)$ i $(5, 12)$.`, R`Large triangle: from $(0, 2)$ to $(5, 12)$.`], s: [R`$\dfrac{12 - 2}{5 - 0} = 2.0$ m s$^{-2}$`] },
        { id: "pq-pr-4", m: 1, q: [R`Mae micromedr yn darllen $0.02$ mm pan fo ar gau. Pa fath o wall yw hwn?`, R`A micrometer reads $0.02$ mm when closed. What type of error is this?`], o: [["Gwall systematig (gwall sero)", "Systematic error (zero error)"], ["Gwall hap", "Random error"], ["Dim gwall", "No error"]], k: 0,
          h: [R`Yr un gwyriad bob tro.`, R`The same offset every time.`], s: [[R`Mae'n ychwanegu $0.02$ mm at bob darlleniad: tynnwch ef i gywiro.`], [R`It adds $0.02$ mm to every reading: subtract it to correct.`]] }
      ],
      c: [["Canran ansicrwydd", "Percentage uncertainty", R`$\dfrac{\Delta x}{x} \times 100\%$`, R`$\dfrac{\Delta x}{x} \times 100\%$`], ["Lluosi neu rannu", "Multiplying or dividing", "Adio'r canrannau", "Add the percentages"], ["Gwall systematig", "Systematic error", "Yr un gwyriad bob tro", "The same offset every time"]]
    }
  ]
});
