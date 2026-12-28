// WJEC A level Physics: A2 Unit 3 Oscillations and Nuclei. R = 8.31, k = 1.38e-23, NA = 6.02e23.
(window.UNITS = window.UNITS || []).push({
  id: "p3", subj: "physics", cy: "U2 Uned 3: Osgiliadau a Niwclysau", en: "A2 Unit 3: Oscillations and Nuclei", short: { cy: "Uned 3", en: "Unit 3" }, colour: "#7c3aed",
  topics: [
    {
      id: "p-circ", cy: "Mudiant cylchol", en: "Circular motion",
      n: [
        [R`**Cyflymder onglaidd** $\omega = \dfrac{\Delta\theta}{\Delta t} = \dfrac{2\pi}{T} = 2\pi f$ (rad s$^{-1}$). $v = \omega r$.`, R`**Angular velocity** $\omega = \dfrac{\Delta\theta}{\Delta t} = \dfrac{2\pi}{T} = 2\pi f$ (rad s$^{-1}$). $v = \omega r$.`],
        [R`Mae gwrthrych mewn cylch yn cyflymu **tuag at y canol** (mae'r cyfeiriad yn newid): $a = \dfrac{v^2}{r} = \omega^2 r$. Grym mewngyrchol $F = \dfrac{mv^2}{r} = m\omega^2 r$, wedi'i ddarparu gan dyniant, disgyrchiant, ffrithiant….`, R`An object in a circle accelerates **towards the centre** (its direction changes): $a = \dfrac{v^2}{r} = \omega^2 r$. Centripetal force $F = \dfrac{mv^2}{r} = m\omega^2 r$, provided by tension, gravity, friction….`]
      ],
      q: [
        { id: "pq-cir-1", m: 1, q: [R`Mae olwyn yn troi $50$ gwaith mewn $10$ s. Darganfyddwch ei chyflymder onglaidd (2 le degol).`, R`A wheel turns $50$ times in $10$ s. Find its angular velocity (2 decimal places).`], a: [["rad s$^{-1}$", 31.42, 0.005]], h: R`$f = 5$ Hz, $\omega = 2\pi f$`, s: [R`$2\pi \times 5 = 31.42$ rad s$^{-1}$`] },
        { id: "pq-cir-2", m: 2, q: [R`Mae màs $0.20$ kg yn troi mewn cylch o radiws $0.50$ m ar $3.0$ m s$^{-1}$. Darganfyddwch y grym mewngyrchol.`, R`A $0.20$ kg mass moves in a circle of radius $0.50$ m at $3.0$ m s$^{-1}$. Find the centripetal force.`],
          g: { x: [-1.3, 1.3], y: [-1.3, 1.3], equal: 1, axes: 0, par: [{ p: (t) => [Math.cos(t), Math.sin(t)], t: [0, 2 * Math.PI], c: 3, dash: 1 }], lines: [[0.707, 0.707, 0.2, 0.2, 1, "arrow"], [0.707, 0.707, 0.2, 1.21, 2, "arrow"], [0, 0, 0.707, 0.707, 3, "dash"]], pts: [[0.707, 0.707, "", 0], [0, 0, "", 3]], txt: [[0.15, 0.48, "F", 1], [0.2, 1.3, "v", 2], [0.5, 0.25, "r", 3]] },
          a: [["N", 3.6, 0.001]], h: R`$F = \dfrac{mv^2}{r}$`, s: [R`$\dfrac{0.20 \times 9.0}{0.50} = 3.6$ N`] },
        { id: "pq-cir-3", m: 2, q: [R`Mae sedd ar reid yn troi mewn cylch o radiws $4.0$ m gyda chyfnod $2.0$ s. Darganfyddwch ei buanedd (2 le degol).`, R`A ride seat moves in a circle of radius $4.0$ m with period $2.0$ s. Find its speed (2 decimal places).`], a: [["m s$^{-1}$", 12.57, 0.005]], h: R`$v = \dfrac{2\pi r}{T}$`, s: [R`$\dfrac{2\pi \times 4.0}{2.0} = 12.57$ m s$^{-1}$`] },
        { id: "pq-cir-4", m: 1, q: [R`I ba gyfeiriad mae'r grym cydeffaith ar wrthrych sy'n symud ar fuanedd cyson mewn cylch?`, R`Which way does the resultant force on an object moving at constant speed in a circle act?`], o: [["Tuag at ganol y cylch", "Towards the centre of the circle"], ["Ar hyd y tangiad", "Along the tangent"], ["Allan o'r canol", "Away from the centre"]], k: 0,
          h: [R`Mae'r cyfeiriad yn newid, nid y buanedd.`, R`The direction changes, not the speed.`], s: [[R`Tuag at y canol: grym mewngyrchol. Nid oes "grym allgyrchol" go iawn.`], [R`Towards the centre: centripetal force. There is no real "centrifugal force".`]] }
      ],
      c: [["Cyflymder onglaidd", "Angular velocity", R`$\omega = \dfrac{2\pi}{T}$, $v = \omega r$`, R`$\omega = \dfrac{2\pi}{T}$, $v = \omega r$`], ["Cyflymiad mewngyrchol", "Centripetal acceleration", R`$a = \dfrac{v^2}{r} = \omega^2 r$`, R`$a = \dfrac{v^2}{r} = \omega^2 r$`]]
    },
    {
      id: "p-shm", cy: "Dirgryniadau", en: "Vibrations",
      n: [
        [R`**Mudiant harmonig syml (MHS):** $a = -\omega^2 x$: cyflymiad mewn cyfrannedd â'r dadleoliad ac i'r cyfeiriad dirgroes. $x = A\cos(\omega t + \varepsilon)$.`, R`**Simple harmonic motion (SHM):** $a = -\omega^2 x$: acceleration proportional to displacement and in the opposite direction. $x = A\cos(\omega t + \varepsilon)$.`],
        [R`$v_{\max} = \omega A$, $a_{\max} = \omega^2 A$. **Sbring:** $T = 2\pi\sqrt{\dfrac{m}{k}}$. **Pendil syml:** $T = 2\pi\sqrt{\dfrac{l}{g}}$.`, R`$v_{\max} = \omega A$, $a_{\max} = \omega^2 A$. **Spring:** $T = 2\pi\sqrt{\dfrac{m}{k}}$. **Simple pendulum:** $T = 2\pi\sqrt{\dfrac{l}{g}}$.`],
        [R`**Gwanychu:** osgled yn lleihau (gwanychu critigol: yn ôl i ecwilibriwm gyflymaf heb osgiliadu). **Cyseiniant:** amledd gyrru = amledd naturiol → osgled mwyaf.`, R`**Damping:** amplitude decreases (critical damping: back to equilibrium fastest without oscillating). **Resonance:** driving frequency = natural frequency → maximum amplitude.`]
      ],
      q: [
        { id: "pq-shm-1", m: 2, q: [R`Mae màs $0.50$ kg ar sbring gyda $k = 20$ N m$^{-1}$. Darganfyddwch gyfnod yr osgiliadau (3 lle degol).`, R`A $0.50$ kg mass is on a spring with $k = 20$ N m$^{-1}$. Find the period of oscillation (3 decimal places).`], a: [["s", 0.993, 0.0005]], h: R`$T = 2\pi\sqrt{m/k}$`, s: [R`$2\pi\sqrt{0.025} = 0.993$ s`] },
        { id: "pq-shm-2", m: 2, q: [R`Pa hyd o bendil syml sydd â chyfnod $2.00$ s? (3 lle degol)`, R`What length of simple pendulum has a period of $2.00$ s? (3 decimal places)`], a: [["m", 0.994, 0.0005]], h: R`$l = g\left(\dfrac{T}{2\pi}\right)^2$`, s: [R`$9.81 \times \left(\dfrac{2.00}{2\pi}\right)^2 = 0.994$ m`] },
        { id: "pq-shm-3", m: 3, q: [R`Mae gwrthrych yn osgiliadu gyda MHS, amledd $2.0$ Hz ac osgled $0.050$ m. Darganfyddwch y cyflymder mwyaf a'r cyflymiad mwyaf (2 le degol).`, R`An object oscillates in SHM with frequency $2.0$ Hz and amplitude $0.050$ m. Find the maximum velocity and maximum acceleration (2 decimal places).`],
          g: { x: [0, 1.05], y: [-0.07, 0.07], xt: 0.25, yt: 0.05, fns: [{ f: (t) => 0.05 * Math.cos(4 * Math.PI * t) }], txt: [[0.98, -0.008, "t/s", 3], [0.06, 0.066, "x/m", 3]] },
          a: [["$v_{\max}$", 0.63, 0.005], ["$a_{\max}$", 7.90, 0.005]], h: R`$\omega = 2\pi f = 4\pi$`, s: [R`$v_{\max} = 4\pi \times 0.050 = 0.63$ m s$^{-1}$`, R`$a_{\max} = (4\pi)^2 \times 0.050 = 7.90$ m s$^{-2}$`] },
        { id: "pq-shm-4", m: 1, q: [R`Beth yw cyseiniant?`, R`What is resonance?`], o: [["Osgled mawr pan fo'r amledd gyrru yn hafal i'r amledd naturiol", "Large amplitude when the driving frequency equals the natural frequency"], ["Osgled yn lleihau oherwydd ffrithiant", "Amplitude falling because of friction"], ["Osgiliadu heb unrhyw rym gyrru", "Oscillating with no driving force"]], k: 0,
          h: [R`Gwthio siglen ar yr adeg iawn.`, R`Pushing a swing at the right time.`], s: [[R`Mae egni'n cael ei drosglwyddo fwyaf effeithiol pan fo'r amleddau'n cyfateb.`], [R`Energy is transferred most effectively when the frequencies match.`]] }
      ],
      c: [["MHS", "SHM", R`$a = -\omega^2 x$`, R`$a = -\omega^2 x$`], ["Cyfnod sbring", "Spring period", R`$T = 2\pi\sqrt{m/k}$`, R`$T = 2\pi\sqrt{m/k}$`], ["Cyfnod pendil", "Pendulum period", R`$T = 2\pi\sqrt{l/g}$`, R`$T = 2\pi\sqrt{l/g}$`]]
    },
    {
      id: "p-kinetic", cy: "Damcaniaeth ginetig", en: "Kinetic theory",
      n: [
        [R`**Nwy delfrydol:** $pV = nRT = NkT$, $T$ mewn kelvin. $N = nN_A$. Màs molar: màs $1$ mol.`, R`**Ideal gas:** $pV = nRT = NkT$, $T$ in kelvin. $N = nN_A$. Molar mass: mass of $1$ mol.`],
        [R`**Damcaniaeth ginetig:** $p = \tfrac{1}{3}\rho\overline{c^2}$. Mae gwasgedd yn dod o foleciwlau'n gwrthdaro â'r waliau (newid momentwm).`, R`**Kinetic theory:** $p = \tfrac{1}{3}\rho\overline{c^2}$. Pressure comes from molecules colliding with the walls (change of momentum).`],
        [R`**Egni cinetig cymedrig** moleciwl: $\tfrac{1}{2}m\overline{c^2} = \tfrac{3}{2}kT$: mewn cyfrannedd â'r tymheredd absoliwt.`, R`**Mean kinetic energy** of a molecule: $\tfrac{1}{2}m\overline{c^2} = \tfrac{3}{2}kT$: proportional to absolute temperature.`]
      ],
      q: [
        { id: "pq-kt-1", m: 2, q: [R`Mae $2.0$ mol o nwy ar $300$ K mewn cyfaint $0.050$ m$^3$. Darganfyddwch y gwasgedd.`, R`$2.0$ mol of gas at $300$ K occupies $0.050$ m$^3$. Find the pressure.`], a: [["Pa", 99720, 50]], h: R`$p = \dfrac{nRT}{V}$`, s: [R`$\dfrac{2.0 \times 8.31 \times 300}{0.050} = 9.97 \times 10^4$ Pa`] },
        { id: "pq-kt-2", m: 1, q: [R`Darganfyddwch egni cinetig cymedrig moleciwl nwy ar $300$ K.`, R`Find the mean kinetic energy of a gas molecule at $300$ K.`], a: [["J", 6.21e-21, 0.01e-21]], h: R`$\tfrac{3}{2}kT$`, s: [R`$1.5 \times 1.38 \times 10^{-23} \times 300 = 6.21 \times 10^{-21}$ J`] },
        { id: "pq-kt-3", m: 2, q: [R`Sawl moleciwl sydd mewn $0.020$ kg o nitrogen (màs molar $0.028$ kg mol$^{-1}$)?`, R`How many molecules are in $0.020$ kg of nitrogen (molar mass $0.028$ kg mol$^{-1}$)?`], a: [["", 4.30e23, 0.01e23]], h: R`$n = \dfrac{0.020}{0.028}$`, s: [R`$n = 0.714$ mol`, R`$N = 0.714 \times 6.02 \times 10^{23} = 4.30 \times 10^{23}$`] },
        { id: "pq-kt-4", m: 3, q: [R`Darganfyddwch fuanedd isradd sgwâr cymedrig atom heliwm ($m = 6.64 \times 10^{-27}$ kg) ar $300$ K (i'r m s$^{-1}$ agosaf).`, R`Find the root mean square speed of a helium atom ($m = 6.64 \times 10^{-27}$ kg) at $300$ K (to the nearest m s$^{-1}$).`], a: [["m s$^{-1}$", 1368, 1]],
          h: R`$\tfrac{1}{2}mc_{\text{rms}}^2 = \tfrac{3}{2}kT$`, s: [R`$c_{\text{rms}} = \sqrt{\dfrac{3kT}{m}} = \sqrt{\dfrac{3 \times 1.38 \times 10^{-23} \times 300}{6.64 \times 10^{-27}}} = 1368$ m s$^{-1}$`] }
      ],
      c: [["Hafaliad nwy delfrydol", "Ideal gas equation", R`$pV = nRT = NkT$`, R`$pV = nRT = NkT$`], ["Egni cinetig cymedrig", "Mean kinetic energy", R`$\tfrac{3}{2}kT$`, R`$\tfrac{3}{2}kT$`], ["Gwasgedd (damcaniaeth ginetig)", "Pressure (kinetic theory)", R`$p = \tfrac{1}{3}\rho\overline{c^2}$`, R`$p = \tfrac{1}{3}\rho\overline{c^2}$`]]
    },
    {
      id: "p-thermal", cy: "Ffiseg thermol", en: "Thermal physics",
      n: [
        [R`**Egni mewnol** $U$: cyfanswm egni cinetig a photensial y moleciwlau ar hap. Ar gyfer nwy delfrydol: egni cinetig yn unig, $U = \tfrac{3}{2}nRT$. **Sero absoliwt:** $0$ K $= -273$ °C.`, R`**Internal energy** $U$: total random kinetic and potential energy of the molecules. For an ideal gas: kinetic only, $U = \tfrac{3}{2}nRT$. **Absolute zero:** $0$ K $= -273$ °C.`],
        [R`**Deddf gyntaf thermodynameg:** $\Delta U = Q - W$, $Q$ = gwres i mewn, $W$ = gwaith a wneir **gan** y nwy. Gwaith $W = p\Delta V$ = arwynebedd o dan graff $p$–$V$.`, R`**First law of thermodynamics:** $\Delta U = Q - W$, $Q$ = heat in, $W$ = work done **by** the gas. Work $W = p\Delta V$ = area under a $p$–$V$ graph.`],
        [R`**Cynhwysedd gwres sbesiffig:** $Q = mc\Delta\theta$.`, R`**Specific heat capacity:** $Q = mc\Delta\theta$.`]
      ],
      q: [
        { id: "pq-th-1", m: 1, q: [R`Faint o egni sydd ei angen i gynhesu $0.50$ kg o ddŵr ($c = 4200$ J kg$^{-1}$ K$^{-1}$) o $20$ °C i $80$ °C?`, R`How much energy is needed to heat $0.50$ kg of water ($c = 4200$ J kg$^{-1}$ K$^{-1}$) from $20$ °C to $80$ °C?`], a: [["J", 126000, 1]], h: R`$Q = mc\Delta\theta$`, s: [R`$0.50 \times 4200 \times 60 = 126\,000$ J`] },
        { id: "pq-th-2", m: 2, q: [R`Mae $500$ J o wres yn cael ei roi i nwy, ac mae'r nwy'n gwneud $200$ J o waith wrth ehangu. Darganfyddwch y newid yn yr egni mewnol.`, R`$500$ J of heat is given to a gas, and the gas does $200$ J of work expanding. Find the change in internal energy.`], a: [["J", 300, 0.1]], h: R`$\Delta U = Q - W$`, s: [R`$500 - 200 = 300$ J`] },
        { id: "pq-th-3", m: 2, q: [R`Mae nwy yn ehangu ar wasgedd cyson $1.0 \times 10^5$ Pa o $0.010$ m$^3$ i $0.030$ m$^3$. Darganfyddwch y gwaith a wneir gan y nwy.`, R`A gas expands at a constant pressure of $1.0 \times 10^5$ Pa from $0.010$ m$^3$ to $0.030$ m$^3$. Find the work done by the gas.`],
          g: { x: [0, 0.04], y: [0, 1.5], xt: 0.01, yt: 0.5, polys: [[[[0.01, 0], [0.01, 1], [0.03, 1], [0.03, 0]], 0, 0.2]], lines: [[0.01, 1, 0.03, 1, 0, "arrow"]], txt: [[0.037, 0.08, "V/m³", 3], [0.006, 1.42, "p/10⁵ Pa", 3], [0.02, 0.45, "W", 0]] },
          a: [["J", 2000, 0.5]], h: R`$W = p\Delta V$`, s: [R`$1.0 \times 10^5 \times 0.020 = 2000$ J`] },
        { id: "pq-th-4", m: 1, q: [R`Beth yw egni mewnol nwy delfrydol?`, R`What is the internal energy of an ideal gas?`], o: [["Cyfanswm egni cinetig ar hap y moleciwlau", "The total random kinetic energy of the molecules"], ["Egni potensial y moleciwlau yn unig", "The molecules' potential energy only"], ["Y gwres sydd ynddo", "The heat it contains"]], k: 0,
          h: [R`Dim grymoedd rhwng moleciwlau mewn nwy delfrydol.`, R`No forces between molecules in an ideal gas.`], s: [[R`Dim grymoedd rhyngfoleciwlaidd → dim egni potensial, felly egni cinetig yn unig.`], [R`No intermolecular forces → no potential energy, so kinetic energy only.`]] }
      ],
      c: [["Deddf gyntaf", "First law", R`$\Delta U = Q - W$`, R`$\Delta U = Q - W$`], ["Gwaith gan nwy", "Work by a gas", R`$W = p\Delta V$`, R`$W = p\Delta V$`], ["Cynhwysedd gwres sbesiffig", "Specific heat capacity", R`$Q = mc\Delta\theta$`, R`$Q = mc\Delta\theta$`]]
    },
    {
      id: "p-decay", cy: "Dadfeiliad niwclear", en: "Nuclear decay",
      n: [
        [R`**Alffa** ($^4_2\text{He}$): ïoneiddio cryf, ychydig cm mewn aer, papur yn ei atal. **Beta** ($e^-$): canolig, alwminiwm ychydig mm. **Gama**: ïoneiddio gwan, plwm trwchus.`, R`**Alpha** ($^4_2\text{He}$): strongly ionising, a few cm in air, stopped by paper. **Beta** ($e^-$): medium, a few mm of aluminium. **Gamma**: weakly ionising, thick lead.`],
        [R`**Hanner oes** $T_{1/2}$: amser i hanner y niwclysau ddadfeilio. **Actifedd** $A = \lambda N$, $\lambda = \dfrac{\ln 2}{T_{1/2}}$. $N = N_0e^{-\lambda t}$, $A = A_0e^{-\lambda t}$.`, R`**Half-life** $T_{1/2}$: time for half the nuclei to decay. **Activity** $A = \lambda N$, $\lambda = \dfrac{\ln 2}{T_{1/2}}$. $N = N_0e^{-\lambda t}$, $A = A_0e^{-\lambda t}$.`],
        [R`Cywirwch ar gyfer **pelydriad cefndir**: tynnwch y cyfrif cefndir o bob darlleniad.`, R`Correct for **background radiation**: subtract the background count from every reading.`]
      ],
      q: [
        { id: "pq-dec-1", m: 2, q: [R`Mae gan isotop hanner oes $8$ diwrnod. Pa ffracsiwn sydd ar ôl ar ôl $24$ diwrnod?`, R`An isotope has a half-life of $8$ days. What fraction remains after $24$ days?`],
          g: { x: [0, 34], y: [0, 1.1], xt: 8, yt: 0.25, fns: [{ f: (t) => Math.pow(0.5, t / 8) }], lines: [[8, 0, 8, 0.5, 3, "dash"], [16, 0, 16, 0.25, 3, "dash"], [24, 0, 24, 0.125, 3, "dash"]], pts: [[24, 0.125, "?", 1]], txt: [[32, 0.06, "t/dydd·days", 3], [3.5, 1.05, "N/N₀", 3]] },
          a: [["", 0.125, 0.001]], h: [R`$3$ hanner oes.`, R`$3$ half-lives.`], s: [R`$\left(\tfrac{1}{2}\right)^3 = \tfrac{1}{8} = 0.125$`] },
        { id: "pq-dec-2", m: 2, q: [R`Hanner oes carbon-14 yw $5730$ blwyddyn. Darganfyddwch ei gysonyn dadfeilio mewn blwyddyn$^{-1}$.`, R`Carbon-14 has a half-life of $5730$ years. Find its decay constant in year$^{-1}$.`], a: [["", 1.21e-4, 0.01e-4]], h: R`$\lambda = \dfrac{\ln 2}{T_{1/2}}$`, s: [[R`$\dfrac{0.693}{5730} = 1.21 \times 10^{-4}$ blwyddyn$^{-1}$`, R`$\dfrac{0.693}{5730} = 1.21 \times 10^{-4}$ year$^{-1}$`]] },
        { id: "pq-dec-3", m: 1, q: [R`Mae gan sampl $5.0 \times 10^{10}$ niwclews a $\lambda = 2.0 \times 10^{-3}$ s$^{-1}$. Darganfyddwch yr actifedd.`, R`A sample has $5.0 \times 10^{10}$ nuclei and $\lambda = 2.0 \times 10^{-3}$ s$^{-1}$. Find the activity.`], a: [["Bq", 1e8, 0.001e8]], h: R`$A = \lambda N$`, s: [R`$2.0 \times 10^{-3} \times 5.0 \times 10^{10} = 1.0 \times 10^8$ Bq`] },
        { id: "pq-dec-4", m: 2, q: [R`Mae wraniwm-238 ($^{238}_{92}\text{U}$) yn allyrru gronyn alffa. Beth yw rhif niwcleon a rhif proton y niwclews newydd?`, R`Uranium-238 ($^{238}_{92}\text{U}$) emits an alpha particle. What are the nucleon number and proton number of the new nucleus?`], a: [["A", 234], ["Z", 90]],
          h: R`$^4_2\text{He}$`, s: [R`$^{238}_{92}\text{U} \to {}^{234}_{90}\text{Th} + {}^4_2\text{He}$`] },
        { id: "pq-dec-5", m: 1, q: [R`Pa belydriad sy'n ïoneiddio fwyaf?`, R`Which radiation is the most ionising?`], o: [["Alffa", "Alpha"], ["Beta", "Beta"], ["Gama", "Gamma"]], k: 0,
          h: [R`Gwefr fwyaf, màs mwyaf.`, R`Largest charge, largest mass.`], s: [[R`Alffa: gwefr $+2e$ a màs mawr, felly mae'n colli ei egni'n gyflym.`], [R`Alpha: charge $+2e$ and large mass, so it loses its energy quickly.`]] }
      ],
      c: [["Actifedd", "Activity", R`$A = \lambda N$`, R`$A = \lambda N$`], ["Cysonyn dadfeilio", "Decay constant", R`$\lambda = \dfrac{\ln 2}{T_{1/2}}$`, R`$\lambda = \dfrac{\ln 2}{T_{1/2}}$`], ["Dadfeiliad alffa", "Alpha decay", R`$A - 4$, $Z - 2$`, R`$A - 4$, $Z - 2$`]]
    },
    {
      id: "p-nuclear", cy: "Egni niwclear", en: "Nuclear energy",
      n: [
        [R`$E = mc^2$. **Diffyg màs:** mae màs niwclews yn llai na màs ei niwcleonau ar wahân. **Egni clymu** = egni i wahanu'r niwclews yn niwcleonau.`, R`$E = mc^2$. **Mass defect:** a nucleus has less mass than its separate nucleons. **Binding energy** = energy to separate the nucleus into nucleons.`],
        [R`**Egni clymu fesul niwcleon** sydd uchaf ger haearn ($\approx 8.8$ MeV). **Ymasiad** niwclysau ysgafn a **ymholltiad** niwclysau trwm yn rhyddhau egni gan fod y cynhyrchion yn fwy sefydlog.`, R`**Binding energy per nucleon** is highest near iron ($\approx 8.8$ MeV). **Fusion** of light nuclei and **fission** of heavy nuclei release energy because the products are more stable.`],
        [R`$1$ u $= 931$ MeV. Pŵer niwclear: dim CO$_2$ wrth gynhyrchu, ond gwastraff ymbelydrol a risg damweiniau.`, R`$1$ u $= 931$ MeV. Nuclear power: no CO$_2$ when generating, but radioactive waste and accident risk.`]
      ],
      q: [
        { id: "pq-nuc-1", m: 1, q: [R`Faint o egni sy'n cyfateb i fàs $2.0 \times 10^{-30}$ kg?`, R`How much energy is equivalent to a mass of $2.0 \times 10^{-30}$ kg?`], a: [["J", 1.8e-13, 0.01e-13]], h: R`$E = mc^2$`, s: [R`$2.0 \times 10^{-30} \times (3.00 \times 10^8)^2 = 1.8 \times 10^{-13}$ J`] },
        { id: "pq-nuc-2", m: 1, q: [R`Egni clymu heliwm-4 yw $28.3$ MeV. Darganfyddwch yr egni clymu fesul niwcleon (2 le degol).`, R`The binding energy of helium-4 is $28.3$ MeV. Find the binding energy per nucleon (2 decimal places).`],
          g: { x: [0, 240], y: [0, 10], xt: 40, yt: 2, fns: [{ f: (A) => A < 1 ? NaN : 8.8 - 7.2 * Math.exp(-A / 12) - 0.0068 * Math.max(0, A - 56), from: 2 }], pts: [[4, 7.07, "⁴He", 1], [56, 8.8, "Fe", 2]], txt: [[226, 0.5, "A", 3], [22, 9.7, "BE/A (MeV)", 3]] },
          a: [["MeV", 7.08, 0.005]], h: [R`$4$ niwcleon.`, R`$4$ nucleons.`], s: [R`$\dfrac{28.3}{4} = 7.08$ MeV`] },
        { id: "pq-nuc-3", m: 1, q: [R`Pam mae ymholltiad wraniwm yn rhyddhau egni?`, R`Why does the fission of uranium release energy?`], o: [["Mae gan y cynhyrchion egni clymu fesul niwcleon uwch", "The products have a higher binding energy per nucleon"], ["Mae'r cynhyrchion yn drymach", "The products are heavier"], ["Mae protonau'n cael eu creu", "Protons are created"]], k: 0,
          h: [R`Edrychwch ar y gromlin egni clymu.`, R`Look at the binding energy curve.`], s: [[R`Mae'r niwclysau llai yn agosach at haearn ar y gromlin, felly maen nhw'n fwy sefydlog: mae'r gwahaniaeth yn cael ei ryddhau.`], [R`The smaller nuclei are nearer iron on the curve, so they are more stable: the difference is released.`]] }
      ],
      c: [["Egni clymu", "Binding energy", "Egni i wahanu niwclews yn niwcleonau", "Energy to split a nucleus into nucleons"], [R`$1$ u`, R`$1$ u`, R`$931$ MeV`, R`$931$ MeV`], ["Uchafswm egni clymu fesul niwcleon", "Peak binding energy per nucleon", "Haearn-56", "Iron-56"]]
    }
  ]
});
