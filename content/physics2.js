// WJEC A level Physics: AS Unit 2 Electricity and Light. e = 1.60e-19 C, h = 6.63e-34 J s, c = 3.00e8 m/s.
(window.UNITS = window.UNITS || []).push({
  id: "p2", subj: "physics", as: true, cy: "UG Uned 2: Trydan a Golau", en: "AS Unit 2: Electricity and Light", short: { cy: "Uned 2", en: "Unit 2" }, colour: "#0f766e",
  topics: [
    {
      id: "p-conduct", cy: "Dargludiad trydan", en: "Conduction of electricity",
      n: [
        [R`**Cerrynt** yw cyfradd llif gwefr: $I = \dfrac{\Delta Q}{\Delta t}$. Mae $1$ C yn llifo pan fo $1$ A am $1$ s.`, R`**Current** is the rate of flow of charge: $I = \dfrac{\Delta Q}{\Delta t}$. $1$ C flows when $1$ A flows for $1$ s.`],
        [R`Mewn metel, mae **electronau rhydd** yn drifftio'n araf: $I = nAve$, lle $n$ = dwysedd rhif yr electronau rhydd, $v$ = cyflymder drifft.`, R`In a metal, **free electrons** drift slowly: $I = nAve$, where $n$ = number density of free electrons, $v$ = drift velocity.`]
      ],
      q: [
        { id: "pq-con-1", m: 1, q: [R`Mae $120$ C yn llifo mewn $60$ s. Beth yw'r cerrynt?`, R`$120$ C flows in $60$ s. What is the current?`], a: [["A", 2, 0.001]], h: R`$I = \dfrac{Q}{t}$`, s: [R`$\dfrac{120}{60} = 2.0$ A`] },
        { id: "pq-con-2", m: 3, q: [R`Mae cerrynt $2.0$ A mewn gwifren gopr gydag arwynebedd $1.0 \times 10^{-6}$ m$^2$. Mae $n = 8.5 \times 10^{28}$ m$^{-3}$. Darganfyddwch y cyflymder drifft.`, R`A current of $2.0$ A flows in a copper wire of area $1.0 \times 10^{-6}$ m$^2$. $n = 8.5 \times 10^{28}$ m$^{-3}$. Find the drift velocity.`], a: [["m s$^{-1}$", 1.47e-4, 0.01e-4]],
          h: R`$v = \dfrac{I}{nAe}$`, s: [R`$v = \dfrac{2.0}{8.5 \times 10^{28} \times 1.0 \times 10^{-6} \times 1.60 \times 10^{-19}}$`, R`$= 1.47 \times 10^{-4}$ m s$^{-1}$`] },
        { id: "pq-con-3", m: 2, q: [R`Faint o electronau sy'n pasio pwynt bob eiliad pan fo'r cerrynt yn $1.6$ A?`, R`How many electrons pass a point each second when the current is $1.6$ A?`], a: [["", 1e19, 0.01e19]], h: R`$N = \dfrac{Q}{e}$`, s: [R`$\dfrac{1.6}{1.60 \times 10^{-19}} = 1.0 \times 10^{19}$`] }
      ],
      c: [["Cerrynt", "Current", R`$I = \dfrac{\Delta Q}{\Delta t}$`, R`$I = \dfrac{\Delta Q}{\Delta t}$`], ["Cyflymder drifft", "Drift velocity", R`$I = nAve$`, R`$I = nAve$`]]
    },
    {
      id: "p-resist", cy: "Gwrthiant", en: "Resistance",
      n: [
        [R`$V = IR$. **Pŵer** $P = IV = I^2R = \dfrac{V^2}{R}$. **Gwrthedd** $\rho = \dfrac{RA}{l}$ (Ω m).`, R`$V = IR$. **Power** $P = IV = I^2R = \dfrac{V^2}{R}$. **Resistivity** $\rho = \dfrac{RA}{l}$ (Ω m).`],
        [R`**Nodweddion $I$–$V$:** gwifren fetel ar dymheredd cyson: llinell syth (Ohmig). Ffilament lamp: cromlin yn gwastatáu, gan fod y gwrthiant yn codi gyda'r tymheredd (ïonau'n dirgrynu mwy).`, R`**$I$–$V$ characteristics:** metal wire at constant temperature: straight line (ohmic). Filament lamp: curve that flattens, as resistance rises with temperature (ions vibrate more).`],
        [R`**Uwchddargludydd:** gwrthiant sero o dan y **tymheredd critigol**. Defnydd: magnetau cryf (MRI, cyflymyddion gronynnau), ceblau pŵer.`, R`**Superconductor:** zero resistance below the **critical temperature**. Uses: strong magnets (MRI, particle accelerators), power cables.`]
      ],
      q: [
        { id: "pq-res-1", m: 1, q: [R`Mae $12$ V ar draws gwrthydd yn rhoi cerrynt $0.50$ A. Darganfyddwch y gwrthiant.`, R`$12$ V across a resistor gives a current of $0.50$ A. Find the resistance.`], a: [["Ω", 24, 0.01]], h: R`$R = \dfrac{V}{I}$`, s: [R`$\dfrac{12}{0.50} = 24$ Ω`] },
        { id: "pq-res-2", m: 3, q: [R`Mae gwifren gopr $2.0$ m o hyd gyda diamedr $0.50$ mm. $\rho = 1.7 \times 10^{-8}$ Ω m. Darganfyddwch ei gwrthiant (3 lle degol).`, R`A copper wire is $2.0$ m long with diameter $0.50$ mm. $\rho = 1.7 \times 10^{-8}$ Ω m. Find its resistance (3 decimal places).`], a: [["Ω", 0.173, 0.0005]],
          h: [R`$A = \pi r^2$ gyda $r = 0.25$ mm.`, R`$A = \pi r^2$ with $r = 0.25$ mm.`], s: [R`$A = \pi(0.25 \times 10^{-3})^2 = 1.96 \times 10^{-7}$ m$^2$`, R`$R = \dfrac{\rho l}{A} = \dfrac{1.7 \times 10^{-8} \times 2.0}{1.96 \times 10^{-7}} = 0.173$ Ω`] },
        { id: "pq-res-3", m: 1, q: [R`Mae $2.0$ A yn llifo drwy wrthydd $6.0$ Ω. Darganfyddwch y pŵer.`, R`$2.0$ A flows through a $6.0$ Ω resistor. Find the power.`], a: [["W", 24, 0.01]], h: R`$P = I^2R$`, s: [R`$2.0^2 \times 6.0 = 24$ W`] },
        { id: "pq-res-4", m: 1, q: [R`Mae'r graff yn dangos dwy nodwedd $I$–$V$. Pam mae llinell B yn crymu?`, R`The graph shows two $I$–$V$ characteristics. Why does line B curve?`],
          g: { x: [0, 6.5], y: [0, 3.2], xt: 1, yt: 1, fns: [{ f: (v) => v * 0.5 }, { f: (v) => 3.3 * Math.tanh(v / 3.3), c: 1 }], txt: [[5.6, 2.55, "A", 0], [5.6, 3.15, "B", 1], [6.2, 0.2, "V", 3], [0.25, 3.0, "I", 3]] },
          o: [["Mae tymheredd y ffilament yn codi, felly mae'r gwrthiant yn cynyddu", "The filament's temperature rises, so its resistance increases"], ["Mae'r gwrthiant yn lleihau wrth i'r foltedd gynyddu", "Resistance falls as voltage increases"], ["Mae'n uwchddargludydd", "It is a superconductor"]], k: 0,
          h: [R`$R = V/I$ ar bob pwynt.`, R`$R = V/I$ at each point.`], s: [[R`Mae B yn lamp ffilament: mae $V/I$ yn cynyddu, felly mae'r gwrthiant yn codi wrth i'r ffilament gynhesu.`], [R`B is a filament lamp: $V/I$ increases, so resistance rises as the filament heats up.`]] }
      ],
      c: [["Gwrthedd", "Resistivity", R`$\rho = \dfrac{RA}{l}$`, R`$\rho = \dfrac{RA}{l}$`], ["Pŵer", "Power", R`$IV = I^2R = V^2/R$`, R`$IV = I^2R = V^2/R$`], ["Uwchddargludedd", "Superconductivity", "Gwrthiant sero o dan y tymheredd critigol", "Zero resistance below the critical temperature"]]
    },
    {
      id: "p-dc", cy: "Cylchedau c.u.", en: "D.C. circuits",
      n: [
        [R`**Cyfres:** yr un cerrynt; $V$ yn rhannu; $R = R_1 + R_2$. **Paralel:** yr un foltedd; $I$ yn rhannu; $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$.`, R`**Series:** same current; $V$ shares; $R = R_1 + R_2$. **Parallel:** same voltage; $I$ splits; $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$.`],
        [R`**Rhannwr potensial:** $V_{\text{allan}} = \dfrac{R_2}{R_1 + R_2}V_{\text{i mewn}}$.`, R`**Potential divider:** $V_{\text{out}} = \dfrac{R_2}{R_1 + R_2}V_{\text{in}}$.`],
        [R`**G.e.m.** $E$ = egni a roddir i bob coulomb. **Gwrthiant mewnol** $r$: $V = E - Ir$, lle $V$ yw'r **foltedd terfynell**.`, R`**EMF** $E$ = energy given to each coulomb. **Internal resistance** $r$: $V = E - Ir$, where $V$ is the **terminal p.d.**`]
      ],
      q: [
        { id: "pq-dc-1", m: 2, q: [R`Darganfyddwch gyfanswm gwrthiant y gylched.`, R`Find the total resistance of the circuit.`],
          g: { x: [0, 10], y: [0, 6], equal: 1, axes: 0, comps: [["cell", 0, 3, 0, 0.6], ["R", 0, 5, 4, 5, "6 Ω"], ["R", 4, 5.6, 8, 5.6, "3 Ω"], ["R", 4, 3.6, 8, 3.6, "6 Ω"]], lines: [[0, 0.6, 0, 0, 9], [0, 0, 9, 0, 9], [9, 0, 9, 4.6, 9], [0, 3, 0, 5, 9], [4, 5.6, 4, 3.6, 9], [8, 5.6, 8, 3.6, 9], [8, 4.6, 9, 4.6, 9], [4, 5, 4, 5, 9]], txt: [[0.5, 1.8, "12 V", 9, "start"]] },
          a: [["Ω", 8, 0.01]], h: [R`Paralel yn gyntaf: $\dfrac{3 \times 6}{3 + 6}$.`, R`Parallel first: $\dfrac{3 \times 6}{3 + 6}$.`], s: [R`$3 \parallel 6 = 2$ Ω`, R`$6 + 2 = 8$ Ω`] },
        { id: "pq-dc-2", m: 2, q: [R`Yn yr un gylched gyda chyflenwad $12$ V (dim gwrthiant mewnol), beth yw'r cerrynt o'r gell, a'r cerrynt yn y gwrthydd $3$ Ω?`, R`In the same circuit with a $12$ V supply (no internal resistance), what is the current from the cell, and the current in the $3$ Ω resistor?`], a: [["$I$ / A", 1.5, 0.001], ["$I_3$ / A", 1, 0.001]],
          h: [R`$I = 12/8$. Mae'r foltedd ar draws y rhan baralel yn $1.5 \times 2$.`, R`$I = 12/8$. The p.d. across the parallel part is $1.5 \times 2$.`], s: [R`$I = 1.5$ A`, [R`$V_{\parallel} = 1.5 \times 2 = 3.0$ V, felly $I_3 = 3.0/3 = 1.0$ A`, R`$V_{\parallel} = 1.5 \times 2 = 3.0$ V, so $I_3 = 3.0/3 = 1.0$ A`]] },
        { id: "pq-dc-3", m: 2, q: [R`Darganfyddwch $V_{\text{allan}}$ yn y rhannwr potensial.`, R`Find $V_{\text{out}}$ in the potential divider.`],
          g: { x: [0, 8], y: [0, 7], equal: 1, axes: 0, comps: [["R", 3, 6, 3, 3.6, "2 kΩ"], ["R", 3, 3, 3, 0.6, "1 kΩ"]], lines: [[3, 6.6, 3, 6, 9], [3, 3.6, 3, 3, 9], [3, 0.6, 3, 0, 9], [3, 3.3, 6, 3.3, 9], [3, 0, 6, 0, 9]], pts: [[3, 6.6, "9.0 V", 9], [3, 0, "0 V", 9], [6, 3.3, ["Vallan", "Vout"], 1], [6, 0, "", 9]] },
          a: [["V", 3, 0.001]], h: R`$V_{\text{out}} = \dfrac{R_2}{R_1 + R_2}V_{\text{in}}$`, s: [R`$\dfrac{1}{2 + 1} \times 9.0 = 3.0$ V`] },
        { id: "pq-dc-4", m: 3, q: [R`Mae gan gell g.e.m. $6.0$ V a gwrthiant mewnol $0.50$ Ω. Mae wedi'i chysylltu â gwrthydd $2.5$ Ω. Darganfyddwch y cerrynt a'r foltedd terfynell.`, R`A cell has EMF $6.0$ V and internal resistance $0.50$ Ω. It is connected to a $2.5$ Ω resistor. Find the current and the terminal p.d.`], a: [["$I$ / A", 2, 0.001], ["$V$ / V", 5, 0.001]],
          h: R`$I = \dfrac{E}{R + r}$`, s: [R`$I = \dfrac{6.0}{3.0} = 2.0$ A`, R`$V = 6.0 - 2.0 \times 0.50 = 5.0$ V`] }
      ],
      c: [["Paralel", "Parallel", R`$\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$`, R`$\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$`], ["Rhannwr potensial", "Potential divider", R`$V_{\text{out}} = \dfrac{R_2}{R_1 + R_2}V_{\text{in}}$`, R`$V_{\text{out}} = \dfrac{R_2}{R_1 + R_2}V_{\text{in}}$`], ["Gwrthiant mewnol", "Internal resistance", R`$V = E - Ir$`, R`$V = E - Ir$`]]
    },
    {
      id: "p-waves", cy: "Natur tonnau", en: "The nature of waves",
      n: [
        [R`Mae ton gynyddol yn trosglwyddo **egni** heb drosglwyddo mater. **Ardraws:** dirgryniadau'n berpendicwlar i'r cyfeiriad teithio (golau). **Hydredol:** dirgryniadau'n baralel (sain).`, R`A progressive wave transfers **energy** without transferring matter. **Transverse:** oscillations perpendicular to the direction of travel (light). **Longitudinal:** oscillations parallel (sound).`],
        [R`$c = f\lambda$. **Gwahaniaeth gwedd:** $\dfrac{\Delta x}{\lambda} \times 360°$. **Polareiddio:** cyfyngu dirgryniadau i un plân: dim ond tonnau ardraws.`, R`$c = f\lambda$. **Phase difference:** $\dfrac{\Delta x}{\lambda} \times 360°$. **Polarisation:** restricting oscillations to one plane: transverse waves only.`]
      ],
      q: [
        { id: "pq-wav-1", m: 1, q: [R`Mae sain yn teithio ar $340$ m s$^{-1}$ gydag amledd $680$ Hz. Darganfyddwch y donfedd.`, R`Sound travels at $340$ m s$^{-1}$ with frequency $680$ Hz. Find the wavelength.`], a: [["m", 0.5, 0.001]], h: R`$\lambda = \dfrac{c}{f}$`, s: [R`$\dfrac{340}{680} = 0.50$ m`] },
        { id: "pq-wav-2", m: 1, q: [R`Mae dau bwynt ar don $\tfrac{1}{4}\lambda$ ar wahân. Beth yw'r gwahaniaeth gwedd mewn graddau?`, R`Two points on a wave are $\tfrac{1}{4}\lambda$ apart. What is the phase difference in degrees?`],
          g: { x: [0, 2.1], y: [-1.4, 1.4], xt: 0.5, yt: 1, fns: [{ f: (x) => Math.sin(2 * Math.PI * x) }], pts: [[0.25, 1, "P", 1], [0.5, 0, "Q", 2]], txt: [[1.95, -0.25, "x/λ", 3]] },
          a: [["°", 90, 0.5]], h: R`$\dfrac{1}{4} \times 360°$`, s: [R`$\tfrac{1}{4} \times 360° = 90°$`] },
        { id: "pq-wav-3", m: 1, q: [R`Pa don **na** ellir ei pholareiddio?`, R`Which wave **cannot** be polarised?`], o: [["Sain", "Sound"], ["Golau", "Light"], ["Microdonnau", "Microwaves"]], k: 0,
          h: [R`Dim ond tonnau ardraws.`, R`Transverse waves only.`], s: [[R`Mae sain yn hydredol, felly ni ellir ei pholareiddio.`], [R`Sound is longitudinal, so it can't be polarised.`]] }
      ],
      c: [["Hafaliad ton", "Wave equation", R`$c = f\lambda$`, R`$c = f\lambda$`], ["Polareiddio", "Polarisation", "Tonnau ardraws yn unig", "Transverse waves only"], ["Gwahaniaeth gwedd", "Phase difference", R`$\dfrac{\Delta x}{\lambda} \times 360°$`, R`$\dfrac{\Delta x}{\lambda} \times 360°$`]]
    },
    {
      id: "p-waveprop", cy: "Priodweddau tonnau", en: "Wave properties",
      n: [
        [R`**Arosodiad:** pan fo tonnau'n cyfarfod, mae'r dadleoliadau'n adio. **Cydlynol:** gwahaniaeth gwedd cyson. Gwahaniaeth llwybr $n\lambda$ → adeiladol; $(n + \tfrac{1}{2})\lambda$ → dinistriol.`, R`**Superposition:** when waves meet, displacements add. **Coherent:** constant phase difference. Path difference $n\lambda$ → constructive; $(n + \tfrac{1}{2})\lambda$ → destructive.`],
        [R`**Holltau dwbl Young:** $\lambda = \dfrac{a\Delta y}{D}$. **Gratin diffreithiant:** $d\sin\theta = n\lambda$.`, R`**Young's double slits:** $\lambda = \dfrac{a\Delta y}{D}$. **Diffraction grating:** $d\sin\theta = n\lambda$.`],
        [R`**Tonnau sefydlog:** nodau ac antinodau; pellter rhwng nodau = $\dfrac{\lambda}{2}$. Dim trosglwyddo egni.`, R`**Stationary waves:** nodes and antinodes; node spacing = $\dfrac{\lambda}{2}$. No energy transfer.`]
      ],
      q: [
        { id: "pq-wp-1", m: 2, q: [R`Mewn arbrawf holltau dwbl, $\lambda = 600$ nm, $D = 2.0$ m, $a = 0.40$ mm. Darganfyddwch y bwlch rhwng ymylon llachar mewn mm.`, R`In a double-slit experiment, $\lambda = 600$ nm, $D = 2.0$ m, $a = 0.40$ mm. Find the bright fringe spacing in mm.`],
          g: { x: [0, 10], y: [-3, 3], equal: 1, axes: 0, lines: [[1, -3, 1, -0.4, 9, "thick"], [1, -0.2, 1, 0.2, 9, "thick"], [1, 0.4, 1, 3, 9, "thick"], [9, -3, 9, 3, 9, "thick"], [1, 0.3, 9, 0, 3, "dash"], [1, -0.3, 9, 0, 3, "dash"], [1, -2.6, 9, -2.6, 2, "arrow"]], pts: [[9, -1.6, "", 1], [9, -0.8, "", 1], [9, 0, "", 1], [9, 0.8, "", 1], [9, 1.6, "", 1]], txt: [[5, -2.2, "D", 2], [0.3, 0.9, "a", 9], [9.6, 0.4, "Δy", 1]] },
          a: [["mm", 3, 0.01]], h: R`$\Delta y = \dfrac{\lambda D}{a}$`, s: [R`$\Delta y = \dfrac{600 \times 10^{-9} \times 2.0}{0.40 \times 10^{-3}} = 3.0 \times 10^{-3}$ m $= 3.0$ mm`] },
        { id: "pq-wp-2", m: 3, q: [R`Mae gan ratin $300$ llinell y mm. Golau $600$ nm. Darganfyddwch ongl yr ail drefn (1 lle degol) a'r drefn uchaf.`, R`A grating has $300$ lines per mm. Light of $600$ nm. Find the second-order angle (1 decimal place) and the highest order.`], a: [["θ / °", 21.1, 0.05], ["n", 5]],
          h: R`$d = \dfrac{1}{300\,000}$ m`, s: [R`$d = 3.33 \times 10^{-6}$ m`, R`$\sin\theta = \dfrac{2 \times 600 \times 10^{-9}}{3.33 \times 10^{-6}} = 0.36 \Rightarrow \theta = 21.1°$`, [R`$n \leq \dfrac{d}{\lambda} = 5.6$, felly $n_{\max} = 5$`, R`$n \leq \dfrac{d}{\lambda} = 5.6$, so $n_{\max} = 5$`]] },
        { id: "pq-wp-3", m: 2, q: [R`Mewn ton sefydlog sain ar $1000$ Hz, mae nodau $0.17$ m ar wahân. Darganfyddwch fuanedd y sain.`, R`In a stationary sound wave at $1000$ Hz, nodes are $0.17$ m apart. Find the speed of sound.`],
          g: { x: [0, 1.05], y: [-1.3, 1.3], axes: 0, fns: [{ f: (x) => Math.sin(3 * Math.PI * x), to: 1 }, { f: (x) => -Math.sin(3 * Math.PI * x), to: 1, dash: 1 }], lines: [[0, 0, 1, 0, 3]], pts: [[0, 0, "N", 1], [1 / 3, 0, "N", 1], [2 / 3, 0, "N", 1], [1, 0, "N", 1]], txt: [[1 / 6, 1.2, "A", 2], [0.5, 1.2, "A", 2], [5 / 6, 1.2, "A", 2]] },
          a: [["m s$^{-1}$", 340, 0.5]], h: R`$\lambda = 2 \times 0.17$`, s: [R`$\lambda = 0.34$ m`, R`$c = 1000 \times 0.34 = 340$ m s$^{-1}$`] }
      ],
      c: [["Holltau dwbl Young", "Young's double slits", R`$\lambda = \dfrac{a\Delta y}{D}$`, R`$\lambda = \dfrac{a\Delta y}{D}$`], ["Gratin diffreithiant", "Diffraction grating", R`$d\sin\theta = n\lambda$`, R`$d\sin\theta = n\lambda$`], ["Pellter rhwng nodau", "Node spacing", R`$\dfrac{\lambda}{2}$`, R`$\dfrac{\lambda}{2}$`]]
    },
    {
      id: "p-refract", cy: "Plygiant golau", en: "Refraction of light",
      n: [
        [R`**Indecs plygiant** $n = \dfrac{c}{v}$. **Deddf Snell:** $n_1\sin\theta_1 = n_2\sin\theta_2$. Mae golau'n plygu tuag at y normal wrth arafu.`, R`**Refractive index** $n = \dfrac{c}{v}$. **Snell's law:** $n_1\sin\theta_1 = n_2\sin\theta_2$. Light bends towards the normal when it slows down.`],
        [R`**Ongl gritigol:** $\sin C = \dfrac{n_2}{n_1}$. Uwchlaw $C$: **adlewyrchiad mewnol cyflawn** (o ddefnydd dwysach yn unig).`, R`**Critical angle:** $\sin C = \dfrac{n_2}{n_1}$. Above $C$: **total internal reflection** (from the denser material only).`],
        [R`**Ffibrau optegol:** craidd + cladin. **Gwasgariad amlfodd:** llwybrau gwahanol yn cymryd amseroedd gwahanol, felly mae pylsiau'n lledu. Ateb: ffibr **unfodd** (craidd cul iawn).`, R`**Optical fibres:** core + cladding. **Multimode dispersion:** different paths take different times, so pulses spread. Fix: **monomode** fibre (very narrow core).`]
      ],
      q: [
        { id: "pq-ref-1", m: 1, q: [R`Mae golau'n teithio ar $2.0 \times 10^8$ m s$^{-1}$ mewn gwydr. Darganfyddwch yr indecs plygiant.`, R`Light travels at $2.0 \times 10^8$ m s$^{-1}$ in glass. Find the refractive index.`], a: [["", 1.5, 0.001]], h: R`$n = \dfrac{c}{v}$`, s: [R`$\dfrac{3.00 \times 10^8}{2.0 \times 10^8} = 1.5$`] },
        { id: "pq-ref-2", m: 2, q: [R`Mae golau'n mynd o aer i wydr ($n = 1.5$) ar ongl drawiad $40°$. Darganfyddwch ongl plygiant (1 lle degol).`, R`Light goes from air into glass ($n = 1.5$) at an angle of incidence of $40°$. Find the angle of refraction (1 decimal place).`],
          g: { x: [-4, 4], y: [-4, 4], equal: 1, axes: 0, polys: [[[[-4, 0], [4, 0], [4, -4], [-4, -4]], 2, 0.12]], lines: [[0, 4, 0, -4, 3, "dash"], [-2.57, 3.06, 0, 0, 1, "arrow"], [0, 0, 1.72, -3.6, 1, "arrow"]], txt: [[-0.65, 1.6, "40°", 1], [0.55, -1.8, "r", 1], [-3.2, 0.4, ["aer", "air"], 3], [-3, -0.6, ["gwydr", "glass"], 2]] },
          a: [["°", 25.4, 0.05]], h: R`$1 \times \sin 40° = 1.5\sin r$`, s: [R`$\sin r = \dfrac{\sin 40°}{1.5} = 0.4285$`, R`$r = 25.4°$`] },
        { id: "pq-ref-3", m: 2, q: [R`Darganfyddwch yr ongl gritigol ar gyfer gwydr ($n = 1.5$) i aer (1 lle degol).`, R`Find the critical angle for glass ($n = 1.5$) to air (1 decimal place).`], a: [["°", 41.8, 0.05]], h: R`$\sin C = \dfrac{1}{1.5}$`, s: [R`$C = \sin^{-1}(0.667) = 41.8°$`] },
        { id: "pq-ref-4", m: 1, q: [R`Sut mae lleihau gwasgariad amlfodd mewn ffibr optegol?`, R`How can multimode dispersion in an optical fibre be reduced?`], o: [["Defnyddio ffibr unfodd gyda chraidd cul iawn", "Use a monomode fibre with a very narrow core"], ["Defnyddio craidd lletach", "Use a wider core"], ["Tynnu'r cladin", "Remove the cladding"]], k: 0,
          h: [R`Llai o lwybrau posibl.`, R`Fewer possible paths.`], s: [[R`Gyda chraidd cul, dim ond un llwybr sy'n bosibl, felly mae pob rhan o'r pwls yn cyrraedd gyda'i gilydd.`], [R`With a narrow core, only one path is possible, so every part of the pulse arrives together.`]] }
      ],
      c: [["Deddf Snell", "Snell's law", R`$n_1\sin\theta_1 = n_2\sin\theta_2$`, R`$n_1\sin\theta_1 = n_2\sin\theta_2$`], ["Ongl gritigol", "Critical angle", R`$\sin C = \dfrac{n_2}{n_1}$`, R`$\sin C = \dfrac{n_2}{n_1}$`], ["Ffibr unfodd", "Monomode fibre", "Craidd cul: dim gwasgariad amlfodd", "Narrow core: no multimode dispersion"]]
    },
    {
      id: "p-photons", cy: "Ffotonau", en: "Photons",
      n: [
        [R`Mae golau'n dod mewn pecynnau: **ffotonau** gydag egni $E = hf = \dfrac{hc}{\lambda}$.`, R`Light comes in packets: **photons** with energy $E = hf = \dfrac{hc}{\lambda}$.`],
        [R`**Effaith ffotodrydanol:** $E_{k\max} = hf - \phi$. O dan yr amledd trothwy, dim electronau, waeth pa mor ddwys yw'r golau. Prawf o natur gronynnol golau.`, R`**Photoelectric effect:** $E_{k\max} = hf - \phi$. Below the threshold frequency, no electrons, however intense the light. Evidence for the particle nature of light.`],
        [R`**Lefelau egni:** mae ffoton yn cael ei allyrru pan fo electron yn disgyn: $hf = E_1 - E_2$. $1$ eV $= 1.60 \times 10^{-19}$ J. **De Broglie:** $\lambda = \dfrac{h}{p}$: mae gan electronau donfedd (diffreithiant electronau).`, R`**Energy levels:** a photon is emitted when an electron drops: $hf = E_1 - E_2$. $1$ eV $= 1.60 \times 10^{-19}$ J. **De Broglie:** $\lambda = \dfrac{h}{p}$: electrons have a wavelength (electron diffraction).`]
      ],
      q: [
        { id: "pq-ph-1", m: 1, q: [R`Darganfyddwch egni ffoton gydag amledd $6.0 \times 10^{14}$ Hz.`, R`Find the energy of a photon of frequency $6.0 \times 10^{14}$ Hz.`], a: [["J", 3.98e-19, 0.01e-19]], h: R`$E = hf$`, s: [R`$6.63 \times 10^{-34} \times 6.0 \times 10^{14} = 3.98 \times 10^{-19}$ J`] },
        { id: "pq-ph-2", m: 2, q: [R`Mae'r golau hwn yn taro metel gyda ffwythiant gwaith $3.2 \times 10^{-19}$ J. Darganfyddwch egni cinetig mwyaf yr electronau.`, R`This light hits a metal with work function $3.2 \times 10^{-19}$ J. Find the maximum kinetic energy of the electrons.`], a: [["J", 7.8e-20, 0.1e-20]],
          g: { x: [0, 10], y: [-3.5, 4], xt: 2, yt: 1, fns: [{ f: (x) => 0.663 * x - 3.2, from: 4.8 }, { f: (x) => 0.663 * x - 3.2, to: 4.83, c: 3, dash: 1 }], pts: [[4.83, 0, "f₀", 1], [6, 0.78, "6.0", 2]], txt: [[9.2, -0.4, "f /10¹⁴ Hz", 3], [1.6, 3.6, "Ek max /10⁻¹⁹ J", 3]] },
          h: R`$E_{k\max} = hf - \phi$`, s: [R`$3.98 \times 10^{-19} - 3.2 \times 10^{-19} = 0.78 \times 10^{-19} = 7.8 \times 10^{-20}$ J`] },
        { id: "pq-ph-3", m: 2, q: [R`Darganfyddwch donfedd de Broglie electron ($m = 9.11 \times 10^{-31}$ kg) yn symud ar $2.0 \times 10^6$ m s$^{-1}$.`, R`Find the de Broglie wavelength of an electron ($m = 9.11 \times 10^{-31}$ kg) moving at $2.0 \times 10^6$ m s$^{-1}$.`], a: [["m", 3.64e-10, 0.01e-10]],
          h: R`$\lambda = \dfrac{h}{mv}$`, s: [R`$\dfrac{6.63 \times 10^{-34}}{9.11 \times 10^{-31} \times 2.0 \times 10^6} = 3.64 \times 10^{-10}$ m`] },
        { id: "pq-ph-4", m: 2, q: [R`Mae electron mewn atom hydrogen yn disgyn o'r lefel $-3.4$ eV i'r lefel $-13.6$ eV. Beth yw egni'r ffoton mewn eV?`, R`An electron in a hydrogen atom drops from the $-3.4$ eV level to the $-13.6$ eV level. What is the photon's energy in eV?`],
          g: { x: [0, 10], y: [-15, 1], axes: 0, lines: [[1, -13.6, 9, -13.6, 9, "thick"], [1, -3.4, 9, -3.4, 9], [1, -1.51, 9, -1.51, 9], [1, -0.85, 9, -0.85, 9], [1, 0, 9, 0, 3, "dash"], [5, -3.4, 5, -13.4, 1, "arrow"]], txt: [[0.4, -13.3, "−13.6", 9, "end"], [0.4, -3.1, "−3.4", 9, "end"], [0.4, -1.3, "−1.51", 9, "end"], [0.4, 0.3, "0 eV", 3, "end"], [6.2, -8.5, "hf", 1]] },
          a: [["eV", 10.2, 0.01]], h: R`$hf = E_1 - E_2$`, s: [R`$-3.4 - (-13.6) = 10.2$ eV`] }
      ],
      c: [["Egni ffoton", "Photon energy", R`$E = hf = \dfrac{hc}{\lambda}$`, R`$E = hf = \dfrac{hc}{\lambda}$`], ["Hafaliad Einstein", "Einstein's equation", R`$E_{k\max} = hf - \phi$`, R`$E_{k\max} = hf - \phi$`], ["De Broglie", "De Broglie", R`$\lambda = \dfrac{h}{p}$`, R`$\lambda = \dfrac{h}{p}$`]]
    },
    {
      id: "p-lasers", cy: "Laserau", en: "Lasers",
      n: [
        [R`**Allyriad ysgogol:** mae ffoton yn taro atom cynhyrfus, sy'n allyrru ail ffoton union yr un fath (yr un amledd, gwedd, cyfeiriad, polareiddiad).`, R`**Stimulated emission:** a photon hits an excited atom, which emits a second, identical photon (same frequency, phase, direction, polarisation).`],
        [R`**Gwrthdroad poblogaeth:** mwy o atomau yn y lefel uwch nag yn y lefel is: angen er mwyn i allyriad ysgogol drechu amsugno. Mae angen **pwmpio** (egni i mewn).`, R`**Population inversion:** more atoms in the upper level than the lower: needed so stimulated emission beats absorption. Needs **pumping** (energy in).`],
        [R`System **4 lefel** yn well na 3 lefel: mae'r lefel laser isaf yn gwagio'n gyflym, felly mae'n haws cadw'r gwrthdroad. Ceudod: drych llawn + drych rhannol. Laserau lled-ddargludydd: bach, rhad, effeithlon.`, R`A **4-level** system beats 3-level: the lower laser level empties quickly, so inversion is easier to keep. Cavity: full mirror + partial mirror. Semiconductor lasers: small, cheap, efficient.`]
      ],
      q: [
        { id: "pq-las-1", m: 1, q: [R`Beth yw allyriad ysgogol?`, R`What is stimulated emission?`], o: [["Ffoton yn achosi i atom cynhyrfus allyrru ffoton union yr un fath", "A photon causes an excited atom to emit an identical photon"], ["Atom yn amsugno ffoton ac yn cynhyrfu", "An atom absorbs a photon and is excited"], ["Atom yn allyrru ffoton ar hap", "An atom emits a photon at random"]], k: 0,
          h: [R`Mae'r ffoton yn "ysgogi" yr allyriad.`, R`The photon "stimulates" the emission.`], s: [[R`Mae'r ddau ffoton yn gydlynol: yr un amledd, gwedd a chyfeiriad.`], [R`The two photons are coherent: same frequency, phase and direction.`]] },
        { id: "pq-las-2", m: 1, q: [R`Beth yw gwrthdroad poblogaeth?`, R`What is a population inversion?`], o: [["Mwy o atomau yn y lefel egni uwch nag yn y lefel is", "More atoms in the upper energy level than the lower"], ["Pob atom yn y cyflwr isaf", "All atoms in the ground state"], ["Atomau'n symud tuag yn ôl", "Atoms moving backwards"]], k: 0,
          h: [R`Fel arfer mae'r rhan fwyaf yn y lefel isaf.`, R`Normally most are in the lower level.`], s: [[R`Mae'n "wrthdro" i'r sefyllfa arferol, ac mae ei angen er mwyn cael mwyhad.`], [R`It is the "inverse" of the normal situation, and is needed for amplification.`]] },
        { id: "pq-las-3", m: 1, q: [R`Pam mae system 4 lefel yn haws na system 3 lefel?`, R`Why is a 4-level system easier than a 3-level one?`], o: [["Mae'r lefel laser isaf yn gwagio'n gyflym, felly mae gwrthdroad yn haws", "The lower laser level empties quickly, so inversion is easier"], ["Mae'n defnyddio mwy o ddrychau", "It uses more mirrors"], ["Nid oes angen pwmpio", "It needs no pumping"]], k: 0,
          h: [R`Yn system 3 lefel, y lefel isaf yw'r cyflwr isaf.`, R`In a 3-level system, the lower level is the ground state.`], s: [[R`Mewn system 3 lefel, mae angen cynhyrfu dros hanner yr atomau i gyd; mewn system 4 lefel, mae'r lefel isaf bron yn wag.`], [R`In a 3-level system, over half of all atoms must be excited; in a 4-level system, the lower level is almost empty.`]] }
      ],
      c: [["Allyriad ysgogol", "Stimulated emission", "Ffoton yn ysgogi ffoton union yr un fath", "A photon triggers an identical photon"], ["Gwrthdroad poblogaeth", "Population inversion", "Mwy yn y lefel uwch na'r is", "More in the upper level than the lower"], ["Pwmpio", "Pumping", "Rhoi egni i mewn i gynhyrfu atomau", "Putting energy in to excite atoms"]]
    }
  ]
});
