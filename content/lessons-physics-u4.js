// A2 Unit 4 (Fields and options) core lessons rebuilt to the full note standard: orbits, magnetic fields, induction.
(() => {
  const R = String.raw;
  const GR = (id, i = 0) => { const g = Object.assign({}, ((window.GRAPHS || {})[id] || [])[i] || null); delete g.step; return g.x ? g : undefined; };
  const AR = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
  const T = (h, r, extra) => Object.assign({ h, r }, extra || {});
  const EX = (q, s, g) => Object.assign({ ex: q, s }, g ? { g } : {});
  const MC = (q, o, w) => ({ mc: q, o, k: 0, w });

  window.LESSONS = Object.assign(window.LESSONS || {}, {
  // ======================= 4.3 ORBITS AND THE WIDER UNIVERSE =======================
  "p-orbits": { parts: [
    { t: ["Deddfau Kepler ac orbitau", "Kepler's laws and orbits"], steps: [
      T(["Deddfau Kepler", "Kepler's laws"], [R`1. Mae planedau'n symud mewn **elipsau**, â'r Haul yn un **ffocws**.
2. Mae llinell o'r Haul i'r blaned yn ysgubo **arwynebeddau hafal mewn amseroedd hafal**: mae'r blaned yn symud **gyflymaf pan fydd agosaf** at yr Haul.
3. Mae $T^2 \propto r^3$ (sgwâr y cyfnod mewn cyfrannedd â chiwb y radiws cymedrig).

Mae llawer o orbitau bron yn gylchol, felly rydym yn eu trin fel cylchoedd.`, R`1. Planets move in **ellipses**, with the Sun at one **focus**.
2. A line from the Sun to the planet sweeps out **equal areas in equal times**: the planet moves **fastest when closest** to the Sun.
3. $T^2 \propto r^3$ (the square of the period is proportional to the cube of the mean radius).

Many orbits are nearly circular, so we treat them as circles.`]),
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`Ar gyfer orbit cylchol, **disgyrchiant sy'n darparu'r grym mewngyrchol**:

$$\dfrac{GMm}{r^2} = \dfrac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\dfrac{GM}{r}}$$

Gan ddefnyddio $v = \dfrac{2\pi r}{T}$:

$$T^2 = \dfrac{4\pi^2}{GM}r^3$$

Dyna drydedd ddeddf Kepler, ac mae'n gadael i ni **fesur màs** seren neu blaned o orbit unrhyw beth sy'n ei chylchdroi. Nid yw màs y lloeren $m$ yn bwysig: mae'n canslo.`, R`For a circular orbit, **gravity provides the centripetal force**:

$$\dfrac{GMm}{r^2} = \dfrac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\dfrac{GM}{r}}$$

Using $v = \dfrac{2\pi r}{T}$:

$$T^2 = \dfrac{4\pi^2}{GM}r^3$$

That is Kepler's third law, and it lets us **measure the mass** of a star or planet from the orbit of anything around it. The satellite's mass $m$ doesn't matter: it cancels.`],
        { sym: [[R`$G$`, "cysonyn disgyrchiant", "gravitational constant", R`$6.67 \times 10^{-11}$ N m$^2$ kg$^{-2}$`], [R`$M$`, "màs y corff canolog", "mass of the central body", "kg"], [R`$r$`, "radiws yr orbit (o'r canol)", "orbit radius (from the centre)", "m"], [R`$T$`, "cyfnod", "period", "s"]] }),
      EX([R`Cyfrifwch uchder lloeren **geosefydlog** uwchben y Ddaear (cyfnod $= 24$ h $= 86\,400$ s; $M_E = 5.97 \times 10^{24}$ kg; $R_E = 6.37 \times 10^6$ m).`, R`Calculate the height of a **geostationary** satellite above the Earth (period $= 24$ h $= 86\,400$ s; $M_E = 5.97 \times 10^{24}$ kg; $R_E = 6.37 \times 10^6$ m).`],
        [[R`$r^3 = \dfrac{GMT^2}{4\pi^2} = \dfrac{6.67 \times 10^{-11} \times 5.97 \times 10^{24} \times 86\,400^2}{4\pi^2}$`, R`$r^3 = 7.53 \times 10^{22}$, $r = 4.22 \times 10^7$ m`, R`Uchder $= r - R_E = 4.22 \times 10^7 - 0.64 \times 10^7 = 3.58 \times 10^7$ m (tua $36\,000$ km)`], [R`$r^3 = \dfrac{GMT^2}{4\pi^2} = \dfrac{6.67 \times 10^{-11} \times 5.97 \times 10^{24} \times 86\,400^2}{4\pi^2}$`, R`$r^3 = 7.53 \times 10^{22}$, $r = 4.22 \times 10^7$ m`, R`Height $= r - R_E = 4.22 \times 10^7 - 0.64 \times 10^7 = 3.58 \times 10^7$ m (about $36\,000$ km)`]]),
      MC([R`Mae lloeren yn symud i orbit is. Beth sy'n digwydd i'w buanedd a'i chyfnod?`, R`A satellite moves to a lower orbit. What happens to its speed and period?`], [["Buanedd yn cynyddu, cyfnod yn lleihau", "Speed increases, period decreases"], ["Buanedd yn lleihau, cyfnod yn cynyddu", "Speed decreases, period increases"], ["Dim newid", "No change"]], [R`$v = \sqrt{GM/r}$: $r$ llai → $v$ mwy. $T^2 \propto r^3$: $r$ llai → $T$ llai.`, R`$v = \sqrt{GM/r}$: smaller $r$ → bigger $v$. $T^2 \propto r^3$: smaller $r$ → smaller $T$.`])
    ] },
    { t: ["Egni mewn orbit", "Energy in orbit"], steps: [
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`Ar gyfer lloeren mewn orbit cylchol:

$$E_k = \dfrac{GMm}{2r} \qquad E_p = -\dfrac{GMm}{r} \qquad E_{\text{cyfan / total}} = -\dfrac{GMm}{2r}$$

Mae'r egni cyfan yn **negatif**: mae'r lloeren wedi'i chlymu. I symud i orbit uwch, rhaid **ychwanegu** egni (mae $E$ yn mynd yn llai negatif), ond mae'r egni **cinetig yn lleihau**: mae lloerennau uchel yn arafach.

**Cyflymder dianc** o arwyneb: $\tfrac{1}{2}mv^2 = \dfrac{GMm}{R}$, felly $v_{\text{dianc}} = \sqrt{\dfrac{2GM}{R}}$.`, R`For a satellite in a circular orbit:

$$E_k = \dfrac{GMm}{2r} \qquad E_p = -\dfrac{GMm}{r} \qquad E_{\text{cyfan / total}} = -\dfrac{GMm}{2r}$$

The total energy is **negative**: the satellite is bound. To move to a higher orbit, energy must be **added** ($E$ becomes less negative), but the **kinetic energy decreases**: high satellites are slower.

**Escape velocity** from a surface: $\tfrac{1}{2}mv^2 = \dfrac{GMm}{R}$, so $v_{\text{esc}} = \sqrt{\dfrac{2GM}{R}}$.`]),
      EX([R`Cyfrifwch y cyflymder dianc o arwyneb y Lleuad ($M = 7.35 \times 10^{22}$ kg, $R = 1.74 \times 10^6$ m).`, R`Calculate the escape velocity from the Moon's surface ($M = 7.35 \times 10^{22}$ kg, $R = 1.74 \times 10^6$ m).`],
        [[R`$v = \sqrt{\dfrac{2GM}{R}} = \sqrt{\dfrac{2 \times 6.67 \times 10^{-11} \times 7.35 \times 10^{22}}{1.74 \times 10^6}}$`, R`$v = 2.37 \times 10^3$ m s$^{-1}$ (tua $2.4$ km s$^{-1}$; $11.2$ km s$^{-1}$ ar gyfer y Ddaear)`], [R`$v = \sqrt{\dfrac{2GM}{R}} = \sqrt{\dfrac{2 \times 6.67 \times 10^{-11} \times 7.35 \times 10^{22}}{1.74 \times 10^6}}$`, R`$v = 2.37 \times 10^3$ m s$^{-1}$ (about $2.4$ km s$^{-1}$; $11.2$ km s$^{-1}$ for the Earth)`]]),
      MC([R`Pam mae gofodwyr ar yr ISS yn teimlo'n "ddibwysau" er bod $g$ yno tua $90\%$ o'i werth ar yr arwyneb?`, R`Why do astronauts on the ISS feel "weightless" even though $g$ there is about $90\%$ of its surface value?`], [["Maent yn disgyn yn rhydd gyda'r orsaf: dim grym adwaith arnynt", "They are in free fall with the station: no reaction force on them"], ["Nid oes disgyrchiant yn y gofod", "There is no gravity in space"], ["Mae'r Lleuad yn eu tynnu i fyny", "The Moon pulls them up"]], [R`Mae disgyrchiant yn darparu'r grym mewngyrchol ar gyfer y gofodwyr a'r orsaf fel ei gilydd.`, R`Gravity provides the centripetal force for the astronauts and the station alike.`])
    ] },
    { t: ["Sêr deuaidd, planedau a mater tywyll", "Binary stars, planets and dark matter"], steps: [
      T(["Canol màs", "Centre of mass"], [R`Mewn system **ddeuaidd** (dwy seren) neu seren â phlaned, mae'r ddau gorff yn cylchdroi o gwmpas eu **canol màs cyffredin**, â'r **un cyfnod**. Mae'r corff trymaf yn nes at y canol:

$$m_1r_1 = m_2r_2$$

Mae seren â phlaned yn "siglo" ychydig. Pan fydd yn symud tuag atom, mae ei golau'n **las-symud**; i ffwrdd, mae'n **rhuddiad**. Effaith Doppler:

$$\dfrac{\Delta\lambda}{\lambda} = \dfrac{v}{c}$$

Mae'r siglo'n rhoi cyfnod a màs y blaned: dyma sut mae llawer o **allblanedau** wedi'u darganfod.`, R`In a **binary** system (two stars) or a star with a planet, both bodies orbit their **common centre of mass**, with the **same period**. The heavier body is nearer the centre:

$$m_1r_1 = m_2r_2$$

A star with a planet "wobbles" slightly. When it moves towards us, its light is **blueshifted**; away, it is **redshifted**. The Doppler effect:

$$\dfrac{\Delta\lambda}{\lambda} = \dfrac{v}{c}$$

The wobble gives the planet's period and mass: this is how many **exoplanets** have been found.`]),
      T(["Mater tywyll", "Dark matter"], [R`Mewn galaeth, os oedd y màs i gyd yn y canol gweladwy, byddai sêr pell yn symud yn **arafach** ($v = \sqrt{GM/r}$ yn lleihau gyda $r$). Ond mae **cromliniau cylchdroi** yn dangos bod $v$ **bron yn gyson** ar radiysau mawr.

Felly mae'n rhaid bod llawer o **fàs anweledig** wedi'i wasgaru ymhell allan: **mater tywyll**. Nid ydym yn gwybod beth ydyw eto.`, R`In a galaxy, if all the mass were in the visible centre, distant stars would move **more slowly** ($v = \sqrt{GM/r}$ falling with $r$). But **rotation curves** show that $v$ is **almost constant** at large radii.

So there must be a lot of **invisible mass** spread far out: **dark matter**. We don't yet know what it is.`],
        { g: { x: [0, 30], y: [0, 260], xt: 5, yt: 50, fns: [{ f: (r) => 220 * (1 - Math.exp(-r / 3)) }, { f: (r) => r < 5 ? 220 * (1 - Math.exp(-r / 3)) : 177 * Math.sqrt(5 / r), dash: 1, c: 3 }], txt: [[22, 235, ["mesur", "measured"], 0], [22, 95, ["disgwyl (màs gweladwy)", "expected (visible mass)"], 3], [28, 15, "r / kpc", 3], [3.5, 250, "v / km s⁻¹", 3, "start"]], cap: [R`Mae'r gromlin gylchdroi'n aros yn wastad: tystiolaeth o fater tywyll.`, R`The rotation curve stays flat: evidence for dark matter.`] } }),
      EX([R`Mae llinell sbectrol $656.3$ nm yn sbectrwm seren yn amrywio rhwng $656.2985$ nm a $656.3015$ nm gyda chyfnod o $4.2$ diwrnod. Cyfrifwch fuanedd mwyaf y seren a radiws ei horbit o gwmpas y canol màs.`, R`A $656.3$ nm spectral line in a star's spectrum varies between $656.2985$ nm and $656.3015$ nm with a period of $4.2$ days. Calculate the star's maximum speed and the radius of its orbit about the centre of mass.`],
        [[R`$\Delta\lambda = 0.0015$ nm; $v = c\dfrac{\Delta\lambda}{\lambda} = 3.00 \times 10^8 \times \dfrac{0.0015}{656.3} = 690$ m s$^{-1}$`, R`$T = 4.2 \times 86\,400 = 3.63 \times 10^5$ s`, R`$r = \dfrac{vT}{2\pi} = \dfrac{690 \times 3.63 \times 10^5}{2\pi} = 4.0 \times 10^7$ m`], [R`$\Delta\lambda = 0.0015$ nm; $v = c\dfrac{\Delta\lambda}{\lambda} = 3.00 \times 10^8 \times \dfrac{0.0015}{656.3} = 690$ m s$^{-1}$`, R`$T = 4.2 \times 86\,400 = 3.63 \times 10^5$ s`, R`$r = \dfrac{vT}{2\pi} = \dfrac{690 \times 3.63 \times 10^5}{2\pi} = 4.0 \times 10^7$ m`]]),
      MC([R`Mewn system ddeuaidd, mae seren A deirgwaith màs seren B. Sut mae eu radiysau orbitol yn cymharu?`, R`In a binary system, star A has three times the mass of star B. How do their orbital radii compare?`], [[R`$r_B = 3r_A$`, R`$r_B = 3r_A$`], [R`$r_A = 3r_B$`, R`$r_A = 3r_B$`], ["Yr un radiws", "The same radius"]], [R`$m_Ar_A = m_Br_B$: mae'r seren drymach yn nes at y canol màs.`, R`$m_Ar_A = m_Br_B$: the heavier star is nearer the centre of mass.`])
    ] },
    { t: ["Y bydysawd yn ehangu", "The expanding universe"], steps: [
      T(["Deddf Hubble", "Hubble's law"], [R`Mae golau o alaethau pell wedi'i **ruddo**: maent yn symud oddi wrthym. Mae'r rhai **pellaf** yn symud **gyflymaf**:

$$v = H_0D$$

Mae $H_0$ (tua $70$ km s$^{-1}$ Mpc$^{-1}$) yn **gysonyn Hubble**. Mae'r bydysawd yn **ehangu**. Os ydym yn rhedeg yr ehangu'n ôl, roedd popeth gyda'i gilydd tua $\dfrac{1}{H_0}$ yn ôl: amcangyfrif o **oed y bydysawd** (tua $14$ biliwn blwyddyn). Mae hyn, a'r **pelydriad cefndir microdon cosmig**, yn dystiolaeth o'r **Glec Fawr**.`, R`Light from distant galaxies is **redshifted**: they are moving away from us. The **furthest** ones move **fastest**:

$$v = H_0D$$

$H_0$ (about $70$ km s$^{-1}$ Mpc$^{-1}$) is the **Hubble constant**. The universe is **expanding**. Running the expansion backwards, everything was together about $\dfrac{1}{H_0}$ ago: an estimate of the **age of the universe** (about $14$ billion years). This, and the **cosmic microwave background radiation**, are evidence for the **Big Bang**.`], { g: GR("p-orbits") }),
      T(["Dwysedd critigol", "Critical density"], [R`Mae dyfodol yr ehangu'n dibynnu ar ddwysedd cymedrig y bydysawd o'i gymharu â'r **dwysedd critigol**:

$$\rho_c = \dfrac{3H_0^2}{8\pi G}$$

Heb egni tywyll: dwysedd uwch → byddai'r ehangu'n arafu ac yn troi'n gyfangiad; dwysedd is → ehangu am byth. (Mae arsylwadau'n dangos bod yr ehangu'n **cyflymu**, felly mae'r stori'n fwy cymhleth.)`, R`The future of the expansion depends on the universe's mean density compared with the **critical density**:

$$\rho_c = \dfrac{3H_0^2}{8\pi G}$$

Without dark energy: higher density → the expansion would slow and turn into contraction; lower density → expand forever. (Observations show the expansion is **accelerating**, so the story is more complicated.)`]),
      EX([R`Gyda $H_0 = 70$ km s$^{-1}$ Mpc$^{-1}$, amcangyfrifwch oed y bydysawd mewn blynyddoedd. ($1$ Mpc $= 3.09 \times 10^{22}$ m; $1$ blwyddyn $= 3.15 \times 10^7$ s)`, R`With $H_0 = 70$ km s$^{-1}$ Mpc$^{-1}$, estimate the age of the universe in years. ($1$ Mpc $= 3.09 \times 10^{22}$ m; $1$ year $= 3.15 \times 10^7$ s)`],
        [[R`Unedau SI: $H_0 = \dfrac{70 \times 10^3}{3.09 \times 10^{22}} = 2.27 \times 10^{-18}$ s$^{-1}$`, R`$t \approx \dfrac{1}{H_0} = 4.41 \times 10^{17}$ s`, R`$t = \dfrac{4.41 \times 10^{17}}{3.15 \times 10^7} = 1.4 \times 10^{10}$ blwyddyn`], [R`SI units: $H_0 = \dfrac{70 \times 10^3}{3.09 \times 10^{22}} = 2.27 \times 10^{-18}$ s$^{-1}$`, R`$t \approx \dfrac{1}{H_0} = 4.41 \times 10^{17}$ s`, R`$t = \dfrac{4.41 \times 10^{17}}{3.15 \times 10^7} = 1.4 \times 10^{10}$ years`]]),
      MC([R`Os yw $H_0$ yn cael ei fesur yn fwy, beth sy'n digwydd i'r amcangyfrif o oed y bydysawd?`, R`If $H_0$ is measured to be larger, what happens to the estimate of the age of the universe?`], [["Mae'n lleihau", "It decreases"], ["Mae'n cynyddu", "It increases"], ["Dim newid", "No change"]], [R`$t \approx \dfrac{1}{H_0}$: ehangu cyflymach → llai o amser i gyrraedd y maint presennol.`, R`$t \approx \dfrac{1}{H_0}$: faster expansion → less time to reach today's size.`])
    ] }
  ] },

  // ======================= 4.4 MAGNETIC FIELDS =======================
  "p-mag": { parts: [
    { t: ["Grym ar wifren", "Force on a wire"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae gwifren sy'n cario cerrynt mewn maes magnetig yn teimlo **grym**. Mae'r grym ar ei fwyaf pan fo'r wifren **ar ongl sgwâr** i'r maes, ac yn sero pan fo'n **baralel** iddo.

**Rheol llaw chwith Fleming**: bawd = **grym (mudiant)**, bys cyntaf = **maes** (G → D), ail fys = **cerrynt** (confensiynol).`, R`A current-carrying wire in a magnetic field feels a **force**. The force is greatest when the wire is **at right angles** to the field, and zero when it is **parallel** to it.

**Fleming's left-hand rule**: thumb = **force (motion)**, first finger = **field** (N → S), second finger = **current** (conventional).`]),
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`$$F = BIl\sin\theta$$

lle $\theta$ yw'r ongl rhwng y wifren a'r maes. Mae hyn yn **diffinio** dwysedd fflwcs magnetig $B$: $1$ tesla yw'r maes sy'n rhoi grym o $1$ N ar $1$ m o wifren sy'n cario $1$ A ar ongl sgwâr iddo ($1$ T $= 1$ N A$^{-1}$ m$^{-1}$).`, R`$$F = BIl\sin\theta$$

where $\theta$ is the angle between the wire and the field. This **defines** magnetic flux density $B$: $1$ tesla is the field that gives a force of $1$ N on $1$ m of wire carrying $1$ A at right angles to it ($1$ T $= 1$ N A$^{-1}$ m$^{-1}$).`],
        { sym: [[R`$B$`, "dwysedd fflwcs magnetig", "magnetic flux density", "T"], [R`$I$`, "cerrynt", "current", "A"], [R`$l$`, "hyd y wifren yn y maes", "length of wire in the field", "m"], [R`$\theta$`, "ongl rhwng y wifren a'r maes", "angle between wire and field", "°"]] }),
      EX([R`Mae gwifren lorweddol $0.20$ m o hyd, màs $5.0$ g, ar ongl sgwâr i faes magnetig llorweddol $0.40$ T. Pa gerrynt sydd ei angen i'r grym magnetig ddal y wifren i fyny?`, R`A horizontal wire $0.20$ m long, mass $5.0$ g, is at right angles to a horizontal $0.40$ T magnetic field. What current is needed for the magnetic force to hold the wire up?`],
        [[R`Grym magnetig i fyny = pwysau: $BIl = mg$`, R`$I = \dfrac{mg}{Bl} = \dfrac{5.0 \times 10^{-3} \times 9.81}{0.40 \times 0.20}$`, R`$I = 0.61$ A`], [R`Magnetic force up = weight: $BIl = mg$`, R`$I = \dfrac{mg}{Bl} = \dfrac{5.0 \times 10^{-3} \times 9.81}{0.40 \times 0.20}$`, R`$I = 0.61$ A`]]),
      MC([R`Mae gwifren sy'n cario cerrynt yn cael ei throi o fod ar ongl sgwâr i'r maes i fod ar $30°$ iddo. Beth sy'n digwydd i'r grym?`, R`A current-carrying wire is turned from being at right angles to the field to being at $30°$ to it. What happens to the force?`], [["Mae'n haneru", "It halves"], ["Mae'n dyblu", "It doubles"], ["Mae'n mynd i sero", "It drops to zero"]], [R`$F \propto \sin\theta$: $\sin 30° = 0.5$.`, R`$F \propto \sin\theta$: $\sin 30° = 0.5$.`])
    ] },
    { t: ["Gwefrau'n symud", "Moving charges"], steps: [
      T(["Y grym ar wefr", "The force on a charge"], [R`Cerrynt yw gwefrau'n symud, felly mae pob gwefr sy'n symud mewn maes magnetig yn teimlo grym:

$$F = Bqv\sin\theta$$

Mae'r grym bob amser **ar ongl sgwâr i'r cyflymder**, felly:
- nid yw'n gwneud **gwaith**: mae'r buanedd yn aros yn gyson;
- mae'n newid y **cyfeiriad** yn unig: mae'r gronyn yn symud mewn **cylch** (os yw'n mynd i mewn ar ongl sgwâr i'r maes).`, R`A current is moving charges, so every charge moving in a magnetic field feels a force:

$$F = Bqv\sin\theta$$

The force is always **at right angles to the velocity**, so:
- it does no **work**: the speed stays constant;
- it only changes the **direction**: the particle moves in a **circle** (if it enters at right angles to the field).`], { g: GR("p-mag") }),
      T(["Radiws y cylch", "The radius of the circle"], [R`Y grym magnetig yw'r grym mewngyrchol:

$$Bqv = \dfrac{mv^2}{r} \quad\Rightarrow\quad r = \dfrac{mv}{Bq} = \dfrac{p}{Bq}$$

- Gronynnau **trymach** neu **gyflymach** → cylchoedd **mwy**.
- Mae gwefrau **dirgroes** yn crymu i gyfeiriadau **dirgroes**.
- Mae'r cyfnod $T = \dfrac{2\pi m}{Bq}$ yn **annibynnol ar y buanedd**: dyma sail y **cyclotron**.

Mewn **sbectromedr màs**, mae ïonau â'r un buanedd a gwefr yn gwahanu yn ôl eu màs.`, R`The magnetic force is the centripetal force:

$$Bqv = \dfrac{mv^2}{r} \quad\Rightarrow\quad r = \dfrac{mv}{Bq} = \dfrac{p}{Bq}$$

- **Heavier** or **faster** particles → **bigger** circles.
- **Opposite** charges curve in **opposite** directions.
- The period $T = \dfrac{2\pi m}{Bq}$ is **independent of speed**: this is the basis of the **cyclotron**.

In a **mass spectrometer**, ions with the same speed and charge separate according to their mass.`]),
      EX([R`Mae electronau'n cael eu cyflymu drwy $3000$ V ac yna'n mynd i mewn i faes magnetig $2.0$ mT ar ongl sgwâr. Cyfrifwch radiws eu llwybr.`, R`Electrons are accelerated through $3000$ V and then enter a $2.0$ mT magnetic field at right angles. Calculate the radius of their path.`],
        [[R`$\tfrac{1}{2}mv^2 = eV$: $v = \sqrt{\dfrac{2 \times 1.60 \times 10^{-19} \times 3000}{9.11 \times 10^{-31}}} = 3.25 \times 10^7$ m s$^{-1}$`, R`$r = \dfrac{mv}{Be} = \dfrac{9.11 \times 10^{-31} \times 3.25 \times 10^7}{2.0 \times 10^{-3} \times 1.60 \times 10^{-19}}$`, R`$r = 0.093$ m ($9.3$ cm)`], [R`$\tfrac{1}{2}mv^2 = eV$: $v = \sqrt{\dfrac{2 \times 1.60 \times 10^{-19} \times 3000}{9.11 \times 10^{-31}}} = 3.25 \times 10^7$ m s$^{-1}$`, R`$r = \dfrac{mv}{Be} = \dfrac{9.11 \times 10^{-31} \times 3.25 \times 10^7}{2.0 \times 10^{-3} \times 1.60 \times 10^{-19}}$`, R`$r = 0.093$ m ($9.3$ cm)`]]),
      T(["Yr effaith Hall", "The Hall effect"], [R`Mewn stribed sy'n cario cerrynt mewn maes magnetig, mae'r cludyddion gwefr yn cael eu gwthio i un ochr. Mae gwefr yn cronni ar draws y stribed, gan greu **foltedd Hall** $V_H$ a maes trydanol sy'n gwrthwynebu. Ecwilibriwm pan $qE = Bqv$:

$$V_H = \dfrac{BI}{nqt}$$

($t$ = trwch y stribed.) Mae **chwiliedydd Hall** yn mesur $B$. Maent yn defnyddio **lled-ddargludyddion**: mae $n$ bach yn rhoi $V_H$ mwy, haws ei fesur.`, R`In a strip carrying a current in a magnetic field, the charge carriers are pushed to one side. Charge builds up across the strip, creating a **Hall voltage** $V_H$ and an opposing electric field. Equilibrium when $qE = Bqv$:

$$V_H = \dfrac{BI}{nqt}$$

($t$ = thickness of the strip.) A **Hall probe** measures $B$. They use **semiconductors**: a small $n$ gives a bigger $V_H$, easier to measure.`]),
      MC([R`Mae electron a phroton yn mynd i mewn i'r un maes magnetig ar yr un buanedd. Pa un sy'n wir?`, R`An electron and a proton enter the same magnetic field at the same speed. Which is true?`], [["Maent yn crymu i gyfeiriadau dirgroes; mae radiws y proton tua 1800 gwaith yn fwy", "They curve in opposite directions; the proton's radius is about 1800 times larger"], ["Yr un radiws, yr un cyfeiriad", "Same radius, same direction"], ["Nid yw'r proton yn crymu", "The proton doesn't curve"]], [R`$r = \dfrac{mv}{Bq}$: yr un maint o wefr, ond $m_p \approx 1840\,m_e$.`, R`$r = \dfrac{mv}{Bq}$: the same size of charge, but $m_p \approx 1840\,m_e$.`])
    ] },
    { t: ["Meysydd o geryntau", "Fields from currents"], steps: [
      T(["Gwifren syth a solenoid", "Straight wire and solenoid"], [R`Mae cerrynt yn creu maes magnetig:
- **Gwifren syth hir**: llinellau maes yn **gylchoedd** o'i chwmpas (rheol gafael llaw dde). Mae'r maes yn lleihau gyda phellter:
$$B = \dfrac{\mu_0I}{2\pi a}$$
- **Solenoid hir**: maes **unffurf** y tu mewn, fel magnet bar y tu allan:
$$B = \mu_0nI$$
lle $n$ yw nifer y troeon **fesul metr**, a $\mu_0 = 4\pi \times 10^{-7}$ H m$^{-1}$.`, R`A current creates a magnetic field:
- **Long straight wire**: field lines are **circles** around it (right-hand grip rule). The field falls with distance:
$$B = \dfrac{\mu_0I}{2\pi a}$$
- **Long solenoid**: a **uniform** field inside, like a bar magnet outside:
$$B = \mu_0nI$$
where $n$ is the number of turns **per metre**, and $\mu_0 = 4\pi \times 10^{-7}$ H m$^{-1}$.`]),
      T(["Grymoedd rhwng gwifrau", "Forces between wires"], [R`Mae dwy wifren baralel yn rhoi grym ar ei gilydd: mae pob un ym maes y llall.
- Ceryntau **i'r un cyfeiriad**: **atynnu**.
- Ceryntau **i gyfeiriadau dirgroes**: **gwrthyrru**.

Mae'r grymoedd yn hafal ac yn ddirgroes (trydedd ddeddf Newton), hyd yn oed os yw'r ceryntau'n wahanol. Grym fesul metr: $\dfrac{F}{l} = \dfrac{\mu_0I_1I_2}{2\pi a}$.`, R`Two parallel wires exert forces on each other: each is in the other's field.
- Currents **in the same direction**: **attract**.
- Currents **in opposite directions**: **repel**.

The forces are equal and opposite (Newton's third law), even if the currents are different. Force per metre: $\dfrac{F}{l} = \dfrac{\mu_0I_1I_2}{2\pi a}$.`]),
      EX([R`Mae gan solenoid $0.30$ m o hyd $600$ tro ac mae'n cario $2.5$ A. Cyfrifwch y maes y tu mewn iddo.`, R`A solenoid $0.30$ m long has $600$ turns and carries $2.5$ A. Calculate the field inside it.`],
        [[R`$n = \dfrac{600}{0.30} = 2000$ m$^{-1}$`, R`$B = \mu_0nI = 4\pi \times 10^{-7} \times 2000 \times 2.5$`, R`$B = 6.3 \times 10^{-3}$ T ($6.3$ mT)`], [R`$n = \dfrac{600}{0.30} = 2000$ m$^{-1}$`, R`$B = \mu_0nI = 4\pi \times 10^{-7} \times 2000 \times 2.5$`, R`$B = 6.3 \times 10^{-3}$ T ($6.3$ mT)`]]),
      T(["Cyflymyddion gronynnau", "Particle accelerators"], [R`- **Cyflymydd llinol (linac)**: cyfres o diwbiau drifft â foltedd a.c. Mae gronynnau'n cael eu cyflymu ym mhob bwlch. Mae'r tiwbiau'n mynd yn **hirach** wrth i'r gronynnau gyflymu, fel eu bod yn treulio'r un amser (hanner cyfnod) ym mhob tiwb.
- **Cyclotron**: dau "D" mewn maes magnetig. Mae'r gronynnau'n troi mewn hanner cylchoedd, gan gael eu cyflymu bob tro maent yn croesi'r bwlch. Mae'r radiws yn tyfu, ond mae'r cyfnod yn aros yr un fath, felly mae amledd y cyflenwad a.c. yn gyson.
- **Syncrotron**: radiws cyson; mae $B$ yn cynyddu wrth i'r momentwm gynyddu.`, R`- **Linear accelerator (linac)**: a series of drift tubes with an a.c. voltage. Particles are accelerated at every gap. The tubes get **longer** as the particles speed up, so they spend the same time (half a period) in each tube.
- **Cyclotron**: two "dees" in a magnetic field. The particles turn in semicircles, being accelerated each time they cross the gap. The radius grows, but the period stays the same, so the a.c. supply frequency is constant.
- **Synchrotron**: constant radius; $B$ increases as the momentum increases.`]),
      MC([R`Mae dwy wifren baralel yn cario ceryntau i gyfeiriadau dirgroes. Beth sy'n digwydd?`, R`Two parallel wires carry currents in opposite directions. What happens?`], [["Maent yn gwrthyrru", "They repel"], ["Maent yn atynnu", "They attract"], ["Dim grym", "No force"]], [R`Yr un cyfeiriad: atynnu; dirgroes: gwrthyrru. (Y gwrthwyneb i wefrau!)`, R`Same direction: attract; opposite: repel. (The opposite of charges!)`])
    ] }
  ] },

  // ======================= 4.5 ELECTROMAGNETIC INDUCTION =======================
  "p-induct": { parts: [
    { t: ["Fflwcs a chysylltedd fflwcs", "Flux and flux linkage"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Meddyliwch am **fflwcs magnetig** $\Phi$ fel "faint o'r maes sy'n mynd drwy" arwynebedd:

$$\Phi = BA\cos\theta$$

lle $\theta$ yw'r ongl rhwng y maes a'r **normal** i'r arwyneb. Uned: y weber, $1$ Wb $= 1$ T m$^2$.

Ar gyfer coil ag $N$ tro, mae'r fflwcs yn mynd drwy bob tro: y **cysylltedd fflwcs** yw $N\Phi$.`, R`Think of **magnetic flux** $\Phi$ as "how much of the field passes through" an area:

$$\Phi = BA\cos\theta$$

where $\theta$ is the angle between the field and the **normal** to the surface. Unit: the weber, $1$ Wb $= 1$ T m$^2$.

For a coil of $N$ turns, the flux passes through every turn: the **flux linkage** is $N\Phi$.`],
        { sym: [[R`$\Phi$`, "fflwcs magnetig", "magnetic flux", "Wb"], [R`$N\Phi$`, "cysylltedd fflwcs", "flux linkage", "Wb (tro / turns)"], [R`$A$`, "arwynebedd", "area", R`m$^2$`], [R`$\theta$`, "ongl rhwng y maes a'r normal", "angle between field and normal", "°"]] }),
      EX([R`Mae coil ag $50$ tro, arwynebedd $4.0 \times 10^{-3}$ m$^2$, mewn maes $0.20$ T. Cyfrifwch y cysylltedd fflwcs pan fo'r normal i'r coil (a) yn baralel i'r maes a (b) ar $60°$ i'r maes.`, R`A coil of $50$ turns, area $4.0 \times 10^{-3}$ m$^2$, is in a $0.20$ T field. Calculate the flux linkage when the normal to the coil is (a) parallel to the field and (b) at $60°$ to the field.`],
        [[R`(a) $N\Phi = NBA = 50 \times 0.20 \times 4.0 \times 10^{-3} = 0.040$ Wb`, R`(b) $N\Phi = NBA\cos 60° = 0.040 \times 0.5 = 0.020$ Wb`, R`Pan fo'r normal ar $90°$ (plân y coil yn baralel i'r maes), mae'r cysylltedd fflwcs yn sero.`], [R`(a) $N\Phi = NBA = 50 \times 0.20 \times 4.0 \times 10^{-3} = 0.040$ Wb`, R`(b) $N\Phi = NBA\cos 60° = 0.040 \times 0.5 = 0.020$ Wb`, R`When the normal is at $90°$ (plane of the coil parallel to the field), the flux linkage is zero.`]]),
      MC([R`Mae dolen mewn maes magnetig. Pryd mae'r fflwcs drwyddi ar ei fwyaf?`, R`A loop is in a magnetic field. When is the flux through it greatest?`], [["Pan fo plân y ddolen ar ongl sgwâr i'r maes", "When the plane of the loop is at right angles to the field"], ["Pan fo plân y ddolen yn baralel i'r maes", "When the plane of the loop is parallel to the field"], ["Mae bob amser yr un fath", "It is always the same"]], [R`Plân ar ongl sgwâr = normal yn baralel i'r maes, $\theta = 0$, $\cos\theta = 1$.`, R`Plane at right angles = normal parallel to the field, $\theta = 0$, $\cos\theta = 1$.`])
    ] },
    { t: ["Deddfau Faraday a Lenz", "Faraday's and Lenz's laws"], steps: [
      T(["Deddf Faraday", "Faraday's law"], [R`Mae e.m.f. yn cael ei **anwytho** pryd bynnag mae'r **cysylltedd fflwcs yn newid**: drwy symud magnet, symud y coil, newid y cerrynt mewn coil arall, neu droi'r coil.

$$\mathcal{E} = -\dfrac{\Delta(N\Phi)}{\Delta t}$$

**Deddf Faraday**: mae'r e.m.f. anwythol mewn cyfrannedd â **chyfradd newid** y cysylltedd fflwcs. Dim newid = dim e.m.f. (mae magnet llonydd mewn coil yn rhoi sero).`, R`An e.m.f. is **induced** whenever the **flux linkage changes**: by moving a magnet, moving the coil, changing the current in another coil, or rotating the coil.

$$\mathcal{E} = -\dfrac{\Delta(N\Phi)}{\Delta t}$$

**Faraday's law**: the induced e.m.f. is proportional to the **rate of change** of flux linkage. No change = no e.m.f. (a stationary magnet in a coil gives zero).`]),
      T(["Deddf Lenz", "Lenz's law"], [R`Mae'r arwydd minws yn **ddeddf Lenz**: mae'r cerrynt anwythol yn llifo i'r cyfeiriad sy'n **gwrthwynebu'r newid** a'i hachosodd.

Gwthiwch begwn y gogledd i mewn i coil: mae'r cerrynt anwythol yn gwneud pegwn **gogledd** ar y pen hwnnw, sy'n ei **wrthyrru**. Rhaid i chi wneud **gwaith** yn erbyn y grym hwnnw: dyna'r egni sy'n troi'n egni trydanol. Mae deddf Lenz yn ganlyniad **cadwraeth egni**: pe bai'r cerrynt yn helpu'r newid, byddech yn cael egni am ddim.`, R`The minus sign is **Lenz's law**: the induced current flows in the direction that **opposes the change** that caused it.

Push a north pole into a coil: the induced current makes a **north** pole at that end, which **repels** it. You must do **work** against that force: that is the energy that becomes electrical energy. Lenz's law is a consequence of **conservation of energy**: if the current helped the change, you'd get energy for free.`]),
      EX([R`Mae coil ag $200$ tro, arwynebedd $3.0 \times 10^{-3}$ m$^2$, ar ongl sgwâr i faes $0.50$ T. Mae'r maes yn cael ei ddiffodd mewn $0.025$ s. Cyfrifwch yr e.m.f. cymedrig.`, R`A coil of $200$ turns, area $3.0 \times 10^{-3}$ m$^2$, is at right angles to a $0.50$ T field. The field is switched off in $0.025$ s. Calculate the mean e.m.f.`],
        [[R`Cysylltedd fflwcs cychwynnol: $N\Phi = NBA = 200 \times 0.50 \times 3.0 \times 10^{-3} = 0.30$ Wb`, R`Mae'n mynd i sero: $\Delta(N\Phi) = 0.30$ Wb`, R`$\mathcal{E} = \dfrac{0.30}{0.025} = 12$ V`], [R`Initial flux linkage: $N\Phi = NBA = 200 \times 0.50 \times 3.0 \times 10^{-3} = 0.30$ Wb`, R`It goes to zero: $\Delta(N\Phi) = 0.30$ Wb`, R`$\mathcal{E} = \dfrac{0.30}{0.025} = 12$ V`]]),
      MC([R`Mae magnet yn cael ei ollwng drwy diwb copr fertigol. Pam mae'n disgyn yn araf?`, R`A magnet is dropped through a vertical copper tube. Why does it fall slowly?`], [["Mae ceryntau trolif yn y tiwb yn creu meysydd sy'n gwrthwynebu ei fudiant (Lenz)", "Eddy currents in the tube create fields that oppose its motion (Lenz)"], ["Mae copr yn fagnetig", "Copper is magnetic"], ["Mae'r aer yn y tiwb yn ei arafu", "The air in the tube slows it"]], [R`Mae'r fflwcs drwy bob rhan o'r tiwb yn newid; mae'r ceryntau anwythol yn gwrthwynebu'r newid. Mae egni potensial yn troi'n wres yn y tiwb.`, R`The flux through every part of the tube changes; the induced currents oppose the change. Potential energy becomes heat in the tube.`])
    ] },
    { t: ["Dargludyddion sy'n symud", "Moving conductors"], steps: [
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`Mae rhoden o hyd $l$ sy'n symud ar fuanedd $v$ ar ongl sgwâr i faes $B$ yn **ysgubo** arwynebedd $lv$ bob eiliad. Felly mae'r fflwcs mae'n ei dorri bob eiliad yn $Blv$:

$$\mathcal{E} = Blv$$

Os yw'r rhoden yn rhan o gylched gyflawn, mae cerrynt yn llifo, ac mae'r maes yn rhoi grym $BIl$ ar y rhoden sy'n **gwrthwynebu** ei mudiant (Lenz). I'w chadw i symud ar fuanedd cyson, rhaid gwthio â grym hafal: mae'r gwaith a wneir yn dod yn egni trydanol.`, R`A rod of length $l$ moving at speed $v$ at right angles to a field $B$ **sweeps out** an area $lv$ every second. So the flux it cuts per second is $Blv$:

$$\mathcal{E} = Blv$$

If the rod is part of a complete circuit, a current flows, and the field exerts a force $BIl$ on the rod that **opposes** its motion (Lenz). To keep it moving at constant speed, you must push with an equal force: the work done becomes electrical energy.`]),
      EX([R`Mae rhoden $0.50$ m yn llithro ar $4.0$ m s$^{-1}$ ar hyd rheiliau mewn maes $0.30$ T. Mae gwrthydd $2.0\ \Omega$ yn cwblhau'r gylched. Cyfrifwch (a) yr e.m.f., (b) y cerrynt, (c) y grym sydd ei angen i'w chadw i symud, a (d) dangos bod y pŵer mecanyddol yn hafal i'r pŵer trydanol.`, R`A $0.50$ m rod slides at $4.0$ m s$^{-1}$ along rails in a $0.30$ T field. A $2.0\ \Omega$ resistor completes the circuit. Calculate (a) the e.m.f., (b) the current, (c) the force needed to keep it moving, and (d) show that the mechanical power equals the electrical power.`],
        [[R`(a) $\mathcal{E} = Blv = 0.30 \times 0.50 \times 4.0 = 0.60$ V`, R`(b) $I = \dfrac{0.60}{2.0} = 0.30$ A`, R`(c) $F = BIl = 0.30 \times 0.30 \times 0.50 = 0.045$ N`, R`(d) $Fv = 0.045 \times 4.0 = 0.18$ W; $I^2R = 0.30^2 \times 2.0 = 0.18$ W ✓`], [R`(a) $\mathcal{E} = Blv = 0.30 \times 0.50 \times 4.0 = 0.60$ V`, R`(b) $I = \dfrac{0.60}{2.0} = 0.30$ A`, R`(c) $F = BIl = 0.30 \times 0.30 \times 0.50 = 0.045$ N`, R`(d) $Fv = 0.045 \times 4.0 = 0.18$ W; $I^2R = 0.30^2 \times 2.0 = 0.18$ W ✓`]],
        { x: [0, 10], y: [0, 5], equal: 1, axes: 0, lines: [[1, 4, 9, 4, 9], [1, 1, 9, 1, 9], [6, 0.6, 6, 4.4, 0, "thick"], AR(6.2, 2.5, 8, 2.5, 1)], comps: [["R", 1, 1, 1, 4, "2.0 Ω"]], txt: [[8.6, 2.9, "v", 1], [6.4, 4.5, "l = 0.50 m", 0, "start"], [3.5, 2.5, "B (×)", 3]], cap: [R`Rhoden yn llithro ar reiliau mewn maes magnetig (i mewn i'r dudalen).`, R`A rod sliding on rails in a magnetic field (into the page).`] }),
      MC([R`Mae awyren yn hedfan yn llorweddol. Pam mae e.m.f. rhwng blaenau ei hadenydd?`, R`A plane flies horizontally. Why is there an e.m.f. between its wing tips?`], [["Mae'r adenydd yn torri cydran fertigol maes magnetig y Ddaear", "The wings cut the vertical component of the Earth's magnetic field"], ["Mae'r injan yn ei greu", "The engine creates it"], ["Ffrithiant aer", "Air friction"]], [R`$\mathcal{E} = Blv$ gyda $B$ = cydran fertigol maes y Ddaear: dim ond ffracsiwn o folt fel arfer.`, R`$\mathcal{E} = Blv$ with $B$ = the vertical component of the Earth's field: usually only a fraction of a volt.`])
    ] },
    { t: ["Generaduron a thrawsnewidyddion", "Generators and transformers"], steps: [
      T(["Y generadur a.c.", "The a.c. generator"], [R`Mae coil yn cylchdroi ar $\omega$ cyson mewn maes unffurf. Mae'r cysylltedd fflwcs yn amrywio fel $N\Phi = NBA\cos\omega t$, felly yr e.m.f. yw:

$$\mathcal{E} = NBA\omega\sin\omega t \qquad \mathcal{E}_0 = NBA\omega$$

Mae'r e.m.f. ar ei **fwyaf** pan fo'r cysylltedd fflwcs yn **sero** (plân y coil yn baralel i'r maes): dyna pryd mae'r fflwcs yn **newid gyflymaf**. Mae'r e.m.f. yn **sero** pan fo'r cysylltedd fflwcs ar ei fwyaf.`, R`A coil rotates at constant $\omega$ in a uniform field. The flux linkage varies as $N\Phi = NBA\cos\omega t$, so the e.m.f. is:

$$\mathcal{E} = NBA\omega\sin\omega t \qquad \mathcal{E}_0 = NBA\omega$$

The e.m.f. is **greatest** when the flux linkage is **zero** (plane of the coil parallel to the field): that's when the flux is **changing fastest**. The e.m.f. is **zero** when the flux linkage is greatest.`],
        { g: { x: [0, 6.3], y: [-1.4, 1.4], xt: 1.5708, yt: 1, xfmt: "pi", fns: [{ f: (t) => Math.cos(t), c: 3, dash: 1 }, { f: (t) => Math.sin(t) }], txt: [[0.5, 1.2, "NΦ", 3], [1.9, 1.15, "ℰ", 0], [6.1, -0.25, "ωt", 3]], cap: [R`Mae'r e.m.f. (lliw) yn raddiant y cysylltedd fflwcs (llwyd): $90°$ allan o wedd.`, R`The e.m.f. (colour) is the gradient of the flux linkage (grey): $90°$ out of phase.`] } }),
      T(["Trawsnewidyddion", "Transformers"], [R`Mae cerrynt **a.c.** yn y coil cynradd yn creu fflwcs sy'n **newid** yn y craidd haearn, sy'n anwytho e.m.f. yn y coil eilaidd. (Nid yw'n gweithio gyda d.c. cyson: dim newid fflwcs.)

$$\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p} \qquad \text{delfrydol / ideal: } V_pI_p = V_sI_s$$

Colledion a sut i'w lleihau: **ceryntau trolif** yn y craidd (craidd wedi'i lamineiddio), **gwresogi** yn y coiliau (gwifren gopr drwchus), **gollyngiad fflwcs** (dirwyn y ddau coil ar yr un craidd).`, R`An **a.c.** current in the primary coil creates a **changing** flux in the iron core, which induces an e.m.f. in the secondary coil. (It doesn't work with steady d.c.: no change of flux.)

$$\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p} \qquad \text{delfrydol / ideal: } V_pI_p = V_sI_s$$

Losses and how to reduce them: **eddy currents** in the core (laminated core), **heating** in the coils (thick copper wire), **flux leakage** (wind both coils on the same core).`]),
      EX([R`Mae generadur ag $150$ tro, arwynebedd $0.020$ m$^2$, yn cylchdroi ar $50$ Hz mewn maes $0.12$ T. Cyfrifwch yr e.m.f. brig ac rms.`, R`A generator with $150$ turns, area $0.020$ m$^2$, rotates at $50$ Hz in a $0.12$ T field. Calculate the peak and rms e.m.f.`],
        [[R`$\omega = 2\pi f = 314$ rad s$^{-1}$`, R`$\mathcal{E}_0 = NBA\omega = 150 \times 0.12 \times 0.020 \times 314 = 113$ V`, R`$\mathcal{E}_{\text{rms}} = \dfrac{113}{\sqrt{2}} = 80$ V`], [R`$\omega = 2\pi f = 314$ rad s$^{-1}$`, R`$\mathcal{E}_0 = NBA\omega = 150 \times 0.12 \times 0.020 \times 314 = 113$ V`, R`$\mathcal{E}_{\text{rms}} = \dfrac{113}{\sqrt{2}} = 80$ V`]]),
      MC([R`Mae buanedd cylchdroi generadur yn dyblu. Beth sy'n digwydd?`, R`A generator's rotation speed doubles. What happens?`], [["Mae'r e.m.f. brig a'r amledd ill dau'n dyblu", "The peak e.m.f. and the frequency both double"], ["Mae'r e.m.f. brig yn cynyddu ffactor o 4", "The peak e.m.f. increases by a factor of 4"], ["Dim ond yr amledd sy'n newid", "Only the frequency changes"]], [R`$\mathcal{E}_0 = NBA\omega$ ac $f = \dfrac{\omega}{2\pi}$: mae'r ddau mewn cyfrannedd ag $\omega$.`, R`$\mathcal{E}_0 = NBA\omega$ and $f = \dfrac{\omega}{2\pi}$: both are proportional to $\omega$.`])
    ] }
  ] }
  });
})();
