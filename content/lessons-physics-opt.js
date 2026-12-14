// A2 Unit 4 options (A–D) and Unit 5 practical skills, rebuilt to the full note standard.
(() => {
  const R = String.raw;
  const GR = (id, i = 0) => { const g = Object.assign({}, ((window.GRAPHS || {})[id] || [])[i] || null); delete g.step; return g.x ? g : undefined; };
  const AR = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
  const T = (h, r, extra) => Object.assign({ h, r }, extra || {});
  const EX = (q, s, g) => Object.assign({ ex: q, s }, g ? { g } : {});
  const MC = (q, o, w) => ({ mc: q, o, k: 0, w });

  window.LESSONS = Object.assign(window.LESSONS || {}, {
  // ======================= OPTION A: ALTERNATING CURRENTS =======================
  "p-optA": { parts: [
    { t: ["Disgrifio a.c.", "Describing a.c."], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mewn cerrynt eiledol, mae'r p.d. a'r cerrynt yn newid cyfeiriad yn gyson, fel ton sin:

$$V = V_0\sin(2\pi ft)$$

Mae'r gwerth **cymedrig** dros gylchred yn sero, felly rydym yn defnyddio'r gwerth **rms** (isradd cymedr sgwâr): y gwerth d.c. a fyddai'n rhoi'r **un pŵer cymedrig** mewn gwrthydd.

$$V_{\text{rms}} = \dfrac{V_0}{\sqrt{2}} \qquad I_{\text{rms}} = \dfrac{I_0}{\sqrt{2}} \qquad \bar{P} = I_{\text{rms}}V_{\text{rms}} = \tfrac{1}{2}I_0V_0$$

Mae'r prif gyflenwad "$230$ V" yn werth rms; y brig yw tua $325$ V. (Dim ond ar gyfer **ton sin** mae'r ffactor $\sqrt{2}$ yn gweithio.)`, R`In alternating current, the p.d. and current keep changing direction, like a sine wave:

$$V = V_0\sin(2\pi ft)$$

The **mean** value over a cycle is zero, so we use the **rms** (root mean square) value: the d.c. value that would give the **same mean power** in a resistor.

$$V_{\text{rms}} = \dfrac{V_0}{\sqrt{2}} \qquad I_{\text{rms}} = \dfrac{I_0}{\sqrt{2}} \qquad \bar{P} = I_{\text{rms}}V_{\text{rms}} = \tfrac{1}{2}I_0V_0$$

The "$230$ V" mains is an rms value; the peak is about $325$ V. (The $\sqrt{2}$ factor only works for a **sine wave**.)`]),
      T(["Yr osgilosgop", "The oscilloscope"], [R`Mae osgilosgop yn dangos y foltedd yn erbyn amser.
- **Gosodiad Y** (V/rhaniad): graddfa fertigol. Uchder brig i frig ÷ 2 × gosodiad Y $= V_0$.
- **Sail amser** (ms/rhaniad): graddfa lorweddol. Hyd un cylchred × sail amser $= T$, ac $f = \dfrac{1}{T}$.

Mesurwch dros **sawl** cylchred a rhaniad i leihau'r ansicrwydd.`, R`An oscilloscope shows voltage against time.
- **Y-gain** (V/div): the vertical scale. Peak-to-peak height ÷ 2 × Y-gain $= V_0$.
- **Time base** (ms/div): the horizontal scale. Length of one cycle × time base $= T$, and $f = \dfrac{1}{T}$.

Measure over **several** cycles and divisions to reduce the uncertainty.`]),
      EX([R`Ar osgilosgop ($5.0$ V/rhaniad, $2.0$ ms/rhaniad), mae ton sin yn $6.0$ rhaniad o frig i frig, ac mae dau gylchred llawn yn llenwi $8.0$ rhaniad. Cyfrifwch $V_0$, $V_{\text{rms}}$ ac $f$.`, R`On an oscilloscope ($5.0$ V/div, $2.0$ ms/div), a sine wave is $6.0$ divisions peak to peak, and two full cycles cover $8.0$ divisions. Calculate $V_0$, $V_{\text{rms}}$ and $f$.`],
        [[R`$V_0 = \dfrac{6.0}{2} \times 5.0 = 15$ V; $V_{\text{rms}} = \dfrac{15}{\sqrt{2}} = 10.6$ V`, R`Un cylchred $= 4.0$ rhaniad $\times 2.0$ ms $= 8.0$ ms`, R`$f = \dfrac{1}{8.0 \times 10^{-3}} = 125$ Hz`], [R`$V_0 = \dfrac{6.0}{2} \times 5.0 = 15$ V; $V_{\text{rms}} = \dfrac{15}{\sqrt{2}} = 10.6$ V`, R`One cycle $= 4.0$ div $\times 2.0$ ms $= 8.0$ ms`, R`$f = \dfrac{1}{8.0 \times 10^{-3}} = 125$ Hz`]]),
      MC([R`Mae gan don sgwâr werthoedd $+10$ V a $-10$ V. Beth yw ei werth rms?`, R`A square wave switches between $+10$ V and $-10$ V. What is its rms value?`], [["$10$ V", "$10$ V"], ["$7.1$ V", "$7.1$ V"], ["$0$ V", "$0$ V"]], [R`Mae $V^2 = 100$ bob amser, felly $V_{\text{rms}} = 10$ V. Mae $V_0/\sqrt{2}$ ar gyfer ton sin yn unig.`, R`$V^2 = 100$ at every instant, so $V_{\text{rms}} = 10$ V. $V_0/\sqrt{2}$ is for sine waves only.`])
    ] },
    { t: ["Gwrthiant, adweithedd a rhwystriant", "Resistance, reactance and impedance"], steps: [
      T(["Cynwysyddion ac anwythyddion", "Capacitors and inductors"], [R`- **Gwrthydd**: $V$ ac $I$ **mewn gwedd**. Mae'n afradloni pŵer.
- **Cynhwysydd**: mae'r cerrynt yn **arwain** y p.d. $90°$. Adweithedd $X_C = \dfrac{1}{2\pi fC}$: mawr ar amleddau **isel** (mae'n blocio d.c.).
- **Anwythydd**: mae'r p.d. yn **arwain** y cerrynt $90°$. Adweithedd $X_L = 2\pi fL$: mawr ar amleddau **uchel**.

Mae adweithedd, fel gwrthiant, mewn ohmau ($X = V_{\text{rms}}/I_{\text{rms}}$), ond **nid yw'n afradloni pŵer cymedrig**: mae'r egni sy'n cael ei storio mewn un hanner cylchred yn cael ei ddychwelyd yn yr hanner nesaf.`, R`- **Resistor**: $V$ and $I$ **in phase**. It dissipates power.
- **Capacitor**: the current **leads** the p.d. by $90°$. Reactance $X_C = \dfrac{1}{2\pi fC}$: large at **low** frequencies (it blocks d.c.).
- **Inductor**: the p.d. **leads** the current by $90°$. Reactance $X_L = 2\pi fL$: large at **high** frequencies.

Reactance, like resistance, is in ohms ($X = V_{\text{rms}}/I_{\text{rms}}$), but it **dissipates no mean power**: the energy stored in one half-cycle is returned in the next.`], { g: GR("p-optA") }),
      T(["Ffasorau a rhwystriant", "Phasors and impedance"], [R`Mewn cylched gyfres, mae'r un cerrynt ym mhobman, ond mae'r p.d.au allan o wedd, felly ni allwch eu hadio fel rhifau. Rydym yn eu tynnu fel **ffasorau** (saethau): $V_R$ ar hyd y cerrynt, $V_L$ $90°$ ymlaen, $V_C$ $90°$ yn ôl.

$$V = \sqrt{V_R^2 + (V_L - V_C)^2} \qquad Z = \sqrt{R^2 + (X_L - X_C)^2}$$

Yr ongl wedd rhwng y cerrynt a'r cyflenwad: $\tan\phi = \dfrac{X_L - X_C}{R}$.`, R`In a series circuit, the current is the same everywhere, but the p.d.s are out of phase, so you can't add them as numbers. We draw them as **phasors** (arrows): $V_R$ along the current, $V_L$ $90°$ ahead, $V_C$ $90°$ behind.

$$V = \sqrt{V_R^2 + (V_L - V_C)^2} \qquad Z = \sqrt{R^2 + (X_L - X_C)^2}$$

The phase angle between the current and the supply: $\tan\phi = \dfrac{X_L - X_C}{R}$.`],
        { g: { x: [-0.5, 6], y: [-0.8, 3.5], equal: 1, axes: 0, lines: [AR(0, 0, 4, 0, 0), AR(4, 0, 4, 3, 1), AR(0, 0, 4, 3, 2)], txt: [[2, -0.35, "V (R)", 0], [4.35, 1.5, "V (L) − V (C)", 1, "start"], [1.6, 1.85, "V", 2], [0.8, 0.25, "φ", 3]], cap: [R`Diagram ffasor ar gyfer cylched LCR gyfres pan fo $V_L > V_C$.`, R`Phasor diagram for a series LCR circuit when $V_L > V_C$.`] } }),
      EX([R`Mae gwrthydd $60\ \Omega$ mewn cyfres ag anwythydd $0.25$ H ar draws cyflenwad $12$ V rms, $50$ Hz. Cyfrifwch y rhwystriant, y cerrynt a'r ongl wedd.`, R`A $60\ \Omega$ resistor is in series with a $0.25$ H inductor across a $12$ V rms, $50$ Hz supply. Calculate the impedance, the current and the phase angle.`],
        [[R`$X_L = 2\pi \times 50 \times 0.25 = 78.5\ \Omega$`, R`$Z = \sqrt{60^2 + 78.5^2} = 98.8\ \Omega$`, R`$I = \dfrac{12}{98.8} = 0.121$ A`, R`$\tan\phi = \dfrac{78.5}{60}$, $\phi = 52.6°$ (p.d. yn arwain / p.d. leads)`], [R`$X_L = 2\pi \times 50 \times 0.25 = 78.5\ \Omega$`, R`$Z = \sqrt{60^2 + 78.5^2} = 98.8\ \Omega$`, R`$I = \dfrac{12}{98.8} = 0.121$ A`, R`$\tan\phi = \dfrac{78.5}{60}$, $\phi = 52.6°$ (p.d. leads)`]]),
      MC([R`Mewn cylched RC gyfres, mae $V_R = 6.0$ V a $V_C = 8.0$ V (rms). Beth yw p.d. y cyflenwad?`, R`In a series RC circuit, $V_R = 6.0$ V and $V_C = 8.0$ V (rms). What is the supply p.d.?`], [["$10$ V", "$10$ V"], ["$14$ V", "$14$ V"], ["$2.0$ V", "$2.0$ V"]], [R`Maent $90°$ allan o wedd: $\sqrt{6.0^2 + 8.0^2} = 10$ V.`, R`They are $90°$ out of phase: $\sqrt{6.0^2 + 8.0^2} = 10$ V.`])
    ] },
    { t: ["Cyseiniant", "Resonance"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mewn cylched LCR gyfres, mae $X_L$ yn codi gydag amledd ac mae $X_C$ yn disgyn. Ar un amledd, maent yn **hafal** ac yn canslo: $Z = R$ (lleiaf), ac mae'r cerrynt ar ei **fwyaf**. Dyna **gyseiniant**:

$$f_0 = \dfrac{1}{2\pi\sqrt{LC}}$$

Ar gyseiniant, mae'r cerrynt a'r p.d. **mewn gwedd**, ac mae $V_L$ a $V_C$ yn gallu bod **yn llawer mwy** na'r cyflenwad (maent yn canslo ei gilydd).`, R`In a series LCR circuit, $X_L$ rises with frequency and $X_C$ falls. At one frequency, they are **equal** and cancel: $Z = R$ (least), and the current is **greatest**. That's **resonance**:

$$f_0 = \dfrac{1}{2\pi\sqrt{LC}}$$

At resonance, the current and p.d. are **in phase**, and $V_L$ and $V_C$ can be **much larger** than the supply (they cancel each other).`]),
      T(["Ffactor $Q$ a thiwnio", "$Q$ factor and tuning"], [R`Mae miniogrwydd y gromlin gyseiniant yn cael ei fesur gan y **ffactor $Q$**:

$$Q = \dfrac{2\pi f_0L}{R} = \dfrac{1}{R}\sqrt{\dfrac{L}{C}} \qquad \text{lled band / bandwidth} = \dfrac{f_0}{Q}$$

$R$ llai → $Q$ uwch → cyseiniant mwy miniog. Mewn **radio**, mae cynhwysydd newidiol yn newid $f_0$ i gyd-fynd ag un orsaf; mae $Q$ uchel yn gwrthod gorsafoedd cyfagos.`, R`The sharpness of the resonance curve is measured by the **$Q$ factor**:

$$Q = \dfrac{2\pi f_0L}{R} = \dfrac{1}{R}\sqrt{\dfrac{L}{C}} \qquad \text{lled band / bandwidth} = \dfrac{f_0}{Q}$$

Smaller $R$ → higher $Q$ → a sharper resonance. In a **radio**, a variable capacitor changes $f_0$ to match one station; a high $Q$ rejects nearby stations.`],
        { g: { x: [0, 400], y: [0, 1.1], xt: 100, yt: 0.25, fns: [{ f: (f) => 1 / Math.sqrt(1 + 25 * (f / 200 - 200 / f) ** 2), from: 5 }, { f: (f) => 1 / Math.sqrt(1 + 2 * (f / 200 - 200 / f) ** 2), from: 5, c: 3, dash: 1 }], txt: [[200, 1.05, "f₀", 0], [300, 0.72, ["R mwy (Q is)", "larger R (low Q)"], 3], [380, 0.08, "f", 3]], cap: [R`Mae gwrthiant llai yn rhoi brig mwy miniog (ffactor $Q$ uwch).`, R`A smaller resistance gives a sharper peak (higher $Q$ factor).`] } }),
      EX([R`Mae gan gylched LCR $L = 40$ mH, $C = 0.25$ μF ac $R = 20\ \Omega$. Cyfrifwch yr amledd cyseiniant a'r ffactor $Q$.`, R`An LCR circuit has $L = 40$ mH, $C = 0.25$ μF and $R = 20\ \Omega$. Calculate the resonant frequency and the $Q$ factor.`],
        [[R`$f_0 = \dfrac{1}{2\pi\sqrt{0.040 \times 0.25 \times 10^{-6}}} = \dfrac{1}{2\pi \times 1.0 \times 10^{-4}} = 1590$ Hz`, R`$Q = \dfrac{1}{R}\sqrt{\dfrac{L}{C}} = \dfrac{1}{20}\sqrt{\dfrac{0.040}{0.25 \times 10^{-6}}} = \dfrac{400}{20} = 20$`], [R`$f_0 = \dfrac{1}{2\pi\sqrt{0.040 \times 0.25 \times 10^{-6}}} = \dfrac{1}{2\pi \times 1.0 \times 10^{-4}} = 1590$ Hz`, R`$Q = \dfrac{1}{R}\sqrt{\dfrac{L}{C}} = \dfrac{1}{20}\sqrt{\dfrac{0.040}{0.25 \times 10^{-6}}} = \dfrac{400}{20} = 20$`]]),
      MC([R`Mae'r amledd yn uwch na'r amledd cyseiniant mewn cylched LCR gyfres. Beth sy'n wir?`, R`The frequency is above the resonant frequency in a series LCR circuit. What is true?`], [["$X_L > X_C$ ac mae'r p.d. yn arwain y cerrynt", "$X_L > X_C$ and the p.d. leads the current"], ["$X_C > X_L$", "$X_C > X_L$"], ["$Z = R$", "$Z = R$"]], [R`Uwchben $f_0$, mae'r anwythydd yn drech: mae'r gylched yn ymddwyn yn anwythol.`, R`Above $f_0$, the inductor dominates: the circuit behaves inductively.`])
    ] }
  ] },

  // ======================= OPTION B: MEDICAL PHYSICS =======================
  "p-optB": { parts: [
    { t: ["Pelydrau X", "X-rays"], steps: [
      T(["Cynhyrchu pelydrau X", "Producing X-rays"], [R`Mewn **tiwb pelydr-X**, mae electronau'n cael eu cyflymu drwy p.d. uchel (e.e. $100$ kV) ac yn taro **anod twngsten**. Maent yn arafu'n sydyn, gan allyrru pelydrau X (**bremsstrahlung**: sbectrwm di-dor), ac yn cyffroi atomau'r targed (**llinellau nodweddiadol**).

- Egni ffoton mwyaf: $E_{\max} = eV$, felly $\lambda_{\min} = \dfrac{hc}{eV}$.
- Dim ond tua $1\%$ o'r egni sy'n troi'n belydrau X; mae'r gweddill yn **wres**. Mae'r anod yn **cylchdroi** i ledaenu'r gwres.
- Mae **hidlydd alwminiwm** yn amsugno pelydrau X egni isel a fyddai'n cael eu hamsugno gan y croen heb helpu'r ddelwedd: llai o ddos.`, R`In an **X-ray tube**, electrons are accelerated through a high p.d. (e.g. $100$ kV) and hit a **tungsten anode**. They decelerate suddenly, emitting X-rays (**bremsstrahlung**: a continuous spectrum), and excite the target atoms (**characteristic lines**).

- Maximum photon energy: $E_{\max} = eV$, so $\lambda_{\min} = \dfrac{hc}{eV}$.
- Only about $1\%$ of the energy becomes X-rays; the rest is **heat**. The anode **rotates** to spread the heat.
- An **aluminium filter** absorbs low-energy X-rays that would be absorbed by the skin without helping the image: less dose.`]),
      T(["Gwanhad", "Attenuation"], [R`Mae arddwysedd pelydr X yn lleihau'n **esbonyddol** wrth fynd drwy ddefnydd:

$$I = I_0e^{-\mu x} \qquad x_{1/2} = \dfrac{\ln 2}{\mu}$$

Mae $\mu$ (cyfernod gwanhad) yn fwy ar gyfer defnyddiau **dwys** â **rhif atomig uchel**, fel asgwrn. Dyna pam mae esgyrn yn ymddangos yn wyn: maent yn amsugno mwy, felly mae llai'n cyrraedd y canfodydd.

**Sgan CT**: mae'r tiwb yn troi o gwmpas y claf, gan gymryd llawer o ddelweddau; mae cyfrifiadur yn adeiladu **sleisys 3D**. Mwy o fanylder, ond **dos uwch**.`, R`An X-ray beam's intensity falls **exponentially** as it passes through a material:

$$I = I_0e^{-\mu x} \qquad x_{1/2} = \dfrac{\ln 2}{\mu}$$

$\mu$ (the attenuation coefficient) is larger for **dense** materials with a **high atomic number**, such as bone. That's why bones look white: they absorb more, so less reaches the detector.

**CT scan**: the tube rotates around the patient, taking many images; a computer builds **3D slices**. More detail, but a **higher dose**.`],
        { sym: [[R`$\mu$`, "cyfernod gwanhad", "attenuation coefficient", R`m$^{-1}$ (neu / or cm$^{-1}$)`], [R`$x$`, "trwch", "thickness", "m"], [R`$x_{1/2}$`, "trwch hanner gwerth", "half-value thickness", "m"]] }),
      EX([R`Mae pelydr X yn mynd drwy $3.0$ cm o gyhyr ($\mu = 0.18$ cm$^{-1}$). Pa ffracsiwn o'r arddwysedd sy'n dod allan? Beth yw trwch hanner gwerth y cyhyr?`, R`An X-ray beam passes through $3.0$ cm of muscle ($\mu = 0.18$ cm$^{-1}$). What fraction of the intensity emerges? What is the half-value thickness of muscle?`],
        [[R`$\dfrac{I}{I_0} = e^{-0.18 \times 3.0} = e^{-0.54} = 0.58$`, R`$x_{1/2} = \dfrac{\ln 2}{0.18} = 3.9$ cm`], [R`$\dfrac{I}{I_0} = e^{-0.18 \times 3.0} = e^{-0.54} = 0.58$`, R`$x_{1/2} = \dfrac{\ln 2}{0.18} = 3.9$ cm`]]),
      MC([R`Mae'r foltedd ar draws tiwb pelydr-X yn cynyddu. Beth sy'n digwydd i'r donfedd leiaf?`, R`The voltage across an X-ray tube increases. What happens to the minimum wavelength?`], [["Mae'n lleihau", "It decreases"], ["Mae'n cynyddu", "It increases"], ["Dim newid", "No change"]], [R`$\lambda_{\min} = \dfrac{hc}{eV}$: $V$ mwy → ffotonau ag egni uwch → tonfedd fyrrach.`, R`$\lambda_{\min} = \dfrac{hc}{eV}$: bigger $V$ → higher-energy photons → shorter wavelength.`])
    ] },
    { t: ["Uwchsain", "Ultrasound"], steps: [
      T(["Sut mae'n gweithio", "How it works"], [R`Mae **chwiliedydd piesodrydanol** yn anfon curiadau o uwchsain (amledd $1$–$15$ MHz) i'r corff ac yn canfod yr atseiniau. Mae'r un grisial yn anfon (p.d. → newid siâp) ac yn derbyn (newid siâp → p.d.).

Mae rhan o'r uwchsain yn cael ei hadlewyrchu ar bob ffin rhwng meinweoedd â **rhwystriannau acwstig** gwahanol:

$$Z = \rho c \qquad \dfrac{I_r}{I_0} = \left(\dfrac{Z_2 - Z_1}{Z_2 + Z_1}\right)^2$$

Mae'r gwahaniaeth rhwng croen ac aer mor enfawr fel bod bron y cyfan yn cael ei adlewyrchu: dyna pam mae **gel** yn cael ei ddefnyddio (**paru rhwystriant**).`, R`A **piezoelectric probe** sends pulses of ultrasound (frequency $1$–$15$ MHz) into the body and detects the echoes. The same crystal sends (p.d. → change of shape) and receives (change of shape → p.d.).

Part of the ultrasound is reflected at every boundary between tissues with different **acoustic impedances**:

$$Z = \rho c \qquad \dfrac{I_r}{I_0} = \left(\dfrac{Z_2 - Z_1}{Z_2 + Z_1}\right)^2$$

The difference between skin and air is so enormous that almost all is reflected: that's why **gel** is used (**impedance matching**).`]),
      T(["Sganiau A a B a Doppler", "A- and B-scans and Doppler"], [R`- **Sgan A**: mae amser dychwelyd pob atsain yn rhoi dyfnder y ffin: $d = \dfrac{vt}{2}$ (yno ac yn ôl).
- **Sgan B**: mae'r chwiliedydd yn cael ei symud neu ei sganio; mae llawer o linellau'n gwneud delwedd 2D (e.e. sganiau beichiogrwydd).
- **Doppler**: mae uwchsain sy'n adlewyrchu o gelloedd gwaed sy'n symud yn newid amledd: $\Delta f = \dfrac{2fv\cos\theta}{c}$. Mae'n mesur buanedd llif gwaed.

Mae amledd **uwch** yn rhoi mwy o fanylder (tonfedd fyrrach), ond mae'n cael ei wanhau mwy, felly nid yw'n cyrraedd mor ddwfn.`, R`- **A-scan**: the return time of each echo gives the depth of the boundary: $d = \dfrac{vt}{2}$ (there and back).
- **B-scan**: the probe is moved or swept; many lines make a 2D image (e.g. pregnancy scans).
- **Doppler**: ultrasound reflecting from moving blood cells changes frequency: $\Delta f = \dfrac{2fv\cos\theta}{c}$. It measures blood flow speed.

**Higher** frequency gives more detail (shorter wavelength), but it is attenuated more, so it doesn't reach as deep.`]),
      EX([R`Mae curiad uwchsain yn dychwelyd o ffin $65$ μs ar ôl cael ei anfon ($c = 1540$ m s$^{-1}$). Pa mor ddwfn yw'r ffin? Os mai $1.63 \times 10^6$ a $1.71 \times 10^6$ kg m$^{-2}$ s$^{-1}$ yw rhwystriannau'r ddwy feinwe, pa ffracsiwn sy'n cael ei adlewyrchu?`, R`An ultrasound pulse returns from a boundary $65$ μs after being sent ($c = 1540$ m s$^{-1}$). How deep is the boundary? If the two tissues' impedances are $1.63 \times 10^6$ and $1.71 \times 10^6$ kg m$^{-2}$ s$^{-1}$, what fraction is reflected?`],
        [[R`$d = \dfrac{vt}{2} = \dfrac{1540 \times 65 \times 10^{-6}}{2} = 0.050$ m ($5.0$ cm)`, R`$\dfrac{I_r}{I_0} = \left(\dfrac{1.71 - 1.63}{1.71 + 1.63}\right)^2 = \left(\dfrac{0.08}{3.34}\right)^2 = 5.7 \times 10^{-4}$`, R`Ffracsiwn bach iawn: mae'r rhan fwyaf yn mynd ymlaen i ffiniau dyfnach.`], [R`$d = \dfrac{vt}{2} = \dfrac{1540 \times 65 \times 10^{-6}}{2} = 0.050$ m ($5.0$ cm)`, R`$\dfrac{I_r}{I_0} = \left(\dfrac{1.71 - 1.63}{1.71 + 1.63}\right)^2 = \left(\dfrac{0.08}{3.34}\right)^2 = 5.7 \times 10^{-4}$`, R`A tiny fraction: most goes on to deeper boundaries.`]]),
      MC([R`Pam nad yw uwchsain yn addas i ddelweddu'r ysgyfaint?`, R`Why is ultrasound unsuitable for imaging the lungs?`], [["Maent yn llawn aer: mae bron y cyfan yn cael ei adlewyrchu ar y ffin meinwe–aer", "They are full of air: almost all is reflected at the tissue–air boundary"], ["Maent yn rhy ddwfn", "They are too deep"], ["Maent yn symud", "They move"]], [R`Gwahaniaeth rhwystriant enfawr → adlewyrchiad bron yn llwyr → dim delwedd y tu hwnt.`, R`A huge impedance difference → almost total reflection → no image beyond.`])
    ] },
    { t: ["MRI, olinyddion a dos", "MRI, tracers and dose"], steps: [
      T(["MRI", "MRI"], [R`Mewn **maes magnetig cryf** ($1$–$3$ T), mae protonau (niwclysau hydrogen) yn **presesu** ar **amledd Larmor**, sydd mewn cyfrannedd â $B$ ($42.6$ MHz T$^{-1}$). Mae curiad o **donnau radio** ar yr amledd hwnnw'n eu "troi"; wrth iddynt **ymlacio**'n ôl, maent yn allyrru tonnau radio sy'n cael eu canfod. Mae meinweoedd gwahanol yn ymlacio ar gyfraddau gwahanol: dyna'r cyferbyniad. Mae **graddiant** yn y maes yn dweud o ble mae'r signal yn dod.

Manteision: **dim ymbelydredd ïoneiddio**; cyferbyniad meinwe feddal ardderchog. Anfanteision: drud, araf, swnllyd, dim metel.`, R`In a **strong magnetic field** ($1$–$3$ T), protons (hydrogen nuclei) **precess** at the **Larmor frequency**, which is proportional to $B$ ($42.6$ MHz T$^{-1}$). A pulse of **radio waves** at that frequency "flips" them; as they **relax** back, they emit radio waves that are detected. Different tissues relax at different rates: that's the contrast. A **gradient** in the field tells you where the signal comes from.

Advantages: **no ionising radiation**; excellent soft-tissue contrast. Disadvantages: expensive, slow, noisy, no metal.`]),
      T(["Olinyddion a delweddu niwclear", "Tracers and nuclear imaging"], [R`Mae **olinydd** ymbelydrol yn cael ei chwistrellu ac yn casglu mewn organ benodol. Mae **camera gama** (cydaliniwr → grisial pefriad → tiwbiau ffotoluosi) yn dangos ble mae'r olinydd: mae'n dangos **swyddogaeth**, nid strwythur yn unig.

- **Olinydd delfrydol**: allyrrydd **gama** (yn gadael y corff), hanner oes o ychydig **oriau** (e.e. technetiwm-99m, $6$ h).
- **Hanner oes effeithiol**: $\dfrac{1}{T_E} = \dfrac{1}{T_P} + \dfrac{1}{T_B}$ (ffisegol + biolegol).
- **PET**: mae olinydd yn allyrru positronau, sy'n difodi gydag electronau, gan roi **dau ffoton gama i gyfeiriadau dirgroes**.`, R`A radioactive **tracer** is injected and collects in a particular organ. A **gamma camera** (collimator → scintillator crystal → photomultiplier tubes) shows where the tracer is: it shows **function**, not just structure.

- **Ideal tracer**: a **gamma** emitter (gets out of the body), half-life of a few **hours** (e.g. technetium-99m, $6$ h).
- **Effective half-life**: $\dfrac{1}{T_E} = \dfrac{1}{T_P} + \dfrac{1}{T_B}$ (physical + biological).
- **PET**: a tracer emits positrons, which annihilate with electrons, giving **two gamma photons in opposite directions**.`]),
      T(["Dos", "Dose"], [R`- **Dos wedi'i amsugno** $D = \dfrac{E}{m}$, mewn gray (Gy $=$ J kg$^{-1}$).
- **Dos cyfwerth** $H = Dw_R$, mewn sievert (Sv). Mae'r **ffactor pwysoli** $w_R$ yn $1$ ar gyfer pelydrau X, gama a beta, ond $20$ ar gyfer alffa (mae'n ïoneiddio'n llawer mwy dwys).

Rhaid i fudd y driniaeth bob amser fod yn fwy na'r risg.`, R`- **Absorbed dose** $D = \dfrac{E}{m}$, in grays (Gy $=$ J kg$^{-1}$).
- **Equivalent dose** $H = Dw_R$, in sieverts (Sv). The **weighting factor** $w_R$ is $1$ for X-rays, gamma and beta, but $20$ for alpha (it ionises much more densely).

The benefit of the procedure must always outweigh the risk.`]),
      EX([R`Mae gan olinydd hanner oes ffisegol $6.0$ h a hanner oes fiolegol $18$ h. Cyfrifwch yr hanner oes effeithiol, a'r actifedd yn y corff ar ôl $9.0$ h os mai $400$ MBq oedd yr actifedd cychwynnol.`, R`A tracer has a physical half-life of $6.0$ h and a biological half-life of $18$ h. Calculate the effective half-life, and the activity in the body after $9.0$ h if the initial activity was $400$ MBq.`],
        [[R`$\dfrac{1}{T_E} = \dfrac{1}{6.0} + \dfrac{1}{18} = \dfrac{4}{18}$, $T_E = 4.5$ h`, R`$9.0$ h $= 2$ hanner oes effeithiol`, R`$A = \dfrac{400}{2^2} = 100$ MBq`], [R`$\dfrac{1}{T_E} = \dfrac{1}{6.0} + \dfrac{1}{18} = \dfrac{4}{18}$, $T_E = 4.5$ h`, R`$9.0$ h $= 2$ effective half-lives`, R`$A = \dfrac{400}{2^2} = 100$ MBq`]]),
      MC([R`Pam mae'r ffactor pwysoli ar gyfer alffa ($20$) yn fwy nag ar gyfer gama ($1$)?`, R`Why is the weighting factor for alpha ($20$) larger than for gamma ($1$)?`], [["Mae alffa'n ïoneiddio'n fwy dwys, felly mae'r un egni'n achosi mwy o niwed biolegol", "Alpha ionises more densely, so the same energy causes more biological damage"], ["Mae alffa'n treiddio'n bellach", "Alpha penetrates further"], ["Mae alffa'n gyflymach", "Alpha is faster"]], [R`Mae'r dos cyfwerth yn cyfrif am y math o ymbelydredd, nid yr egni yn unig.`, R`The equivalent dose accounts for the type of radiation, not just the energy.`])
    ] }
  ] },

  // ======================= OPTION C: THE PHYSICS OF SPORTS =======================
  "p-optC": { parts: [
    { t: ["Sefydlogrwydd a chraidd disgyrchiant", "Stability and centre of gravity"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae corff yn **sefydlog** cyhyd ag y bo'r **llinell bwysau** (fertigol drwy'r craidd disgyrchiant) yn mynd drwy'r **sylfaen gynhaliol**. Os yw'n mynd heibio ymyl y sylfaen, mae'r pwysau'n rhoi moment sy'n ei droi drosodd.

Mwy sefydlog:
- **craidd disgyrchiant is** (plygu'r pengliniau);
- **sylfaen ehangach** (traed ar wahân).

Mae'r ongl gogwyddo fwyaf yn $\tan\theta = \dfrac{\text{hanner y sylfaen}}{\text{uchder y craidd disgyrchiant}}$.`, R`A body is **stable** as long as the **line of weight** (the vertical through the centre of gravity) passes through the **base of support**. If it passes beyond the edge of the base, the weight gives a moment that tips it over.

More stable:
- **lower centre of gravity** (bend the knees);
- **wider base** (feet apart).

The greatest tilt angle is $\tan\theta = \dfrac{\text{half the base}}{\text{height of the centre of gravity}}$.`]),
      EX([R`Mae chwaraewr rygbi'n sefyll â'i draed $0.40$ m ar wahân, â'i graidd disgyrchiant $1.0$ m uwchben y llawr. Wrth blygu ei bengliniau, mae'r craidd disgyrchiant yn disgyn i $0.70$ m. Cyfrifwch yr ongl gogwyddo fwyaf yn y ddau achos.`, R`A rugby player stands with feet $0.40$ m apart, with their centre of gravity $1.0$ m above the floor. Bending the knees lowers the centre of gravity to $0.70$ m. Calculate the greatest tilt angle in both cases.`],
        [[R`Sefyll: $\tan\theta = \dfrac{0.20}{1.0}$, $\theta = 11°$`, R`Plygu: $\tan\theta = \dfrac{0.20}{0.70}$, $\theta = 16°$`, R`Craidd disgyrchiant is → gall wrthsefyll mwy o wthio cyn disgyn.`], [R`Standing: $\tan\theta = \dfrac{0.20}{1.0}$, $\theta = 11°$`, R`Crouching: $\tan\theta = \dfrac{0.20}{0.70}$, $\theta = 16°$`, R`Lower centre of gravity → can resist more pushing before toppling.`]]),
      MC([R`Pam mae rhedwr yn pwyso ymlaen wrth gyflymu?`, R`Why does a sprinter lean forward when accelerating?`], [["Fel bod y grym cydeffaith o'r ddaear yn mynd drwy'r craidd disgyrchiant: dim moment yn eu troi'n ôl", "So the resultant force from the ground passes through the centre of gravity: no moment rotating them backwards"], ["I leihau llusg yn unig", "Only to reduce drag"], ["I gynyddu eu pwysau", "To increase their weight"]], [R`Mae'r grym ymlaen o'r ddaear wrth y traed; heb bwyso, byddai'n rhoi moment am yn ôl o gwmpas y craidd disgyrchiant.`, R`The forward force from the ground is at the feet; without leaning, it would give a backwards moment about the centre of gravity.`])
    ] },
    { t: ["Dynameg gylchdro", "Rotational dynamics"], steps: [
      T(["Moment inertia", "Moment of inertia"], [R`Mae **moment inertia** $I$ ar gyfer cylchdroi fel màs ar gyfer mudiant llinol: mae'n mesur pa mor anodd yw newid y cyflymder onglaidd. Mae'n dibynnu ar y màs **a ble mae wedi'i ddosbarthu**:

$$I = \sum mr^2$$

Mae màs ymhellach o'r echelin yn cyfrif llawer mwy (oherwydd $r^2$). Fformiwlâu: cylch $mr^2$; silindr solet $\tfrac{1}{2}mr^2$; sffêr solet $\tfrac{2}{5}mr^2$; rhoden am un pen $\tfrac{1}{3}mL^2$.`, R`**Moment of inertia** $I$ is to rotation what mass is to linear motion: it measures how hard it is to change the angular velocity. It depends on the mass **and where it is distributed**:

$$I = \sum mr^2$$

Mass further from the axis counts much more (because of $r^2$). Formulae: hoop $mr^2$; solid cylinder $\tfrac{1}{2}mr^2$; solid sphere $\tfrac{2}{5}mr^2$; rod about one end $\tfrac{1}{3}mL^2$.`]),
      T(["Hafaliadau cylchdro", "Rotational equations"], [R`Mae pob hafaliad llinol yn cyfateb i un cylchdro:

| Llinol / linear | Cylchdro / rotational |
|---|---|
| $F = ma$ | $\tau = I\alpha$ |
| $p = mv$ | $L = I\omega$ |
| $E_k = \tfrac{1}{2}mv^2$ | $E_k = \tfrac{1}{2}I\omega^2$ |

lle $\tau$ yw **torc** (grym × pellter perpendicwlar, N m) ac $\alpha$ yw cyflymiad onglaidd (rad s$^{-2}$). Mae hafaliadau mudiant ($\omega = \omega_0 + \alpha t$, ac ati) yn gweithio yn yr un ffordd.

Mae pêl sy'n **rholio** heb lithro'n cael egni cinetig llinol **a** chylchdro: $mgh = \tfrac{1}{2}mv^2 + \tfrac{1}{2}I\omega^2$, felly mae'n arafach na rhywbeth sy'n llithro heb ffrithiant.`, R`Every linear equation has a rotational partner:

| Llinol / linear | Cylchdro / rotational |
|---|---|
| $F = ma$ | $\tau = I\alpha$ |
| $p = mv$ | $L = I\omega$ |
| $E_k = \tfrac{1}{2}mv^2$ | $E_k = \tfrac{1}{2}I\omega^2$ |

where $\tau$ is **torque** (force × perpendicular distance, N m) and $\alpha$ is angular acceleration (rad s$^{-2}$). The equations of motion ($\omega = \omega_0 + \alpha t$, etc.) work in the same way.

A ball **rolling** without slipping has linear **and** rotational kinetic energy: $mgh = \tfrac{1}{2}mv^2 + \tfrac{1}{2}I\omega^2$, so it is slower than something sliding without friction.`]),
      T(["Cadwraeth momentwm onglaidd", "Conservation of angular momentum"], [R`Os nad oes **torc allanol**, mae momentwm onglaidd yn cael ei **gadw**: $I_1\omega_1 = I_2\omega_2$.

Mae sglefriwr yn tynnu ei breichiau i mewn: $I$ yn lleihau, felly $\omega$ yn cynyddu. Mae plymiwr yn cyrlio i fyny i droelli'n gyflym, yna'n ymestyn allan cyn taro'r dŵr. Mae'r egni cinetig cylchdro yn **cynyddu**: daw'r egni o'r gwaith mae'r cyhyrau'n ei wneud.`, R`If there is no **external torque**, angular momentum is **conserved**: $I_1\omega_1 = I_2\omega_2$.

A skater pulls her arms in: $I$ decreases, so $\omega$ increases. A diver tucks to spin fast, then stretches out before entering the water. The rotational kinetic energy **increases**: the energy comes from the work done by the muscles.`]),
      EX([R`Mae sglefriwr ($I = 4.0$ kg m$^2$) yn troelli ar $2.0$ rad s$^{-1}$ ac yn tynnu ei breichiau i mewn i $I = 1.6$ kg m$^2$. Cyfrifwch ei chyflymder onglaidd newydd a'r newid mewn egni cinetig.`, R`A skater ($I = 4.0$ kg m$^2$) spins at $2.0$ rad s$^{-1}$ and pulls her arms in to $I = 1.6$ kg m$^2$. Calculate her new angular velocity and the change in kinetic energy.`],
        [[R`$I_1\omega_1 = I_2\omega_2$: $\omega_2 = \dfrac{4.0 \times 2.0}{1.6} = 5.0$ rad s$^{-1}$`, R`$E_1 = \tfrac{1}{2} \times 4.0 \times 2.0^2 = 8.0$ J; $E_2 = \tfrac{1}{2} \times 1.6 \times 5.0^2 = 20$ J`, R`Cynnydd o $12$ J: o'r gwaith a wnaeth ei chyhyrau`], [R`$I_1\omega_1 = I_2\omega_2$: $\omega_2 = \dfrac{4.0 \times 2.0}{1.6} = 5.0$ rad s$^{-1}$`, R`$E_1 = \tfrac{1}{2} \times 4.0 \times 2.0^2 = 8.0$ J; $E_2 = \tfrac{1}{2} \times 1.6 \times 5.0^2 = 20$ J`, R`An increase of $12$ J: from the work done by her muscles`]]),
      MC([R`Mae silindr solet a chylch gwag â'r un màs a radiws yn rholio i lawr yr un llethr. Pa un sy'n cyrraedd y gwaelod gyntaf?`, R`A solid cylinder and a hollow hoop of the same mass and radius roll down the same slope. Which reaches the bottom first?`], [["Y silindr solet", "The solid cylinder"], ["Y cylch gwag", "The hollow hoop"], ["Gyda'i gilydd", "Together"]], [R`Mae gan y silindr $I$ llai ($\tfrac{1}{2}mr^2$ yn erbyn $mr^2$), felly mae llai o'r egni'n mynd i gylchdroi a mwy i fuanedd.`, R`The cylinder has a smaller $I$ ($\tfrac{1}{2}mr^2$ against $mr^2$), so less of the energy goes into rotation and more into speed.`])
    ] },
    { t: ["Gwrthdrawiadau a hylifau", "Collisions and fluids"], steps: [
      T(["Cyfernod adfer", "Coefficient of restitution"], [R`Mae'r **cyfernod adfer** $e$ yn mesur pa mor "fownslyd" yw gwrthdrawiad:

$$e = \dfrac{\text{buanedd gwahanu / speed of separation}}{\text{buanedd nesáu / speed of approach}}$$

$e = 1$: perffaith elastig; $e = 0$: glynu. Ar gyfer pêl wedi'i gollwng ar lawr: $e = \sqrt{\dfrac{h_2}{h_1}}$.

**Ysgogiad**: $F\Delta t = \Delta p$. Mae "dilyn drwodd" (golff, tennis) yn cynyddu'r amser cyswllt, felly'r ysgogiad a'r buanedd.`, R`The **coefficient of restitution** $e$ measures how "bouncy" a collision is:

$$e = \dfrac{\text{buanedd gwahanu / speed of separation}}{\text{buanedd nesáu / speed of approach}}$$

$e = 1$: perfectly elastic; $e = 0$: sticking. For a ball dropped on a floor: $e = \sqrt{\dfrac{h_2}{h_1}}$.

**Impulse**: $F\Delta t = \Delta p$. "Following through" (golf, tennis) increases the contact time, so the impulse and the speed.`]),
      T(["Llusg ac effaith Magnus", "Drag and the Magnus effect"], [R`Ar fuaneddau uchel, mae **llusg** mewn cyfrannedd â $v^2$:

$$F_D = \tfrac{1}{2}\rho C_DAv^2$$

Felly mae'r pŵer sydd ei angen yn erbyn llusg ($F_Dv$) mewn cyfrannedd â $v^3$: mae dyblu'r buanedd yn golygu **wyth gwaith** y pŵer. Mae beicwyr yn lleihau $A$ (plygu) a $C_D$ (dillad llyfn).

**Effaith Magnus**: mae pêl sy'n troelli'n llusgo aer o'i chwmpas, gan wneud i'r aer symud yn gyflymach ar un ochr: gwahaniaeth gwasgedd, felly grym ochr. Troelliad uchaf → pêl yn disgyn; troelliad cefn → codi.`, R`At high speeds, **drag** is proportional to $v^2$:

$$F_D = \tfrac{1}{2}\rho C_DAv^2$$

So the power needed against drag ($F_Dv$) is proportional to $v^3$: doubling the speed needs **eight times** the power. Cyclists reduce $A$ (crouching) and $C_D$ (smooth clothing).

**Magnus effect**: a spinning ball drags air around with it, making the air move faster on one side: a pressure difference, so a sideways force. Topspin → the ball dips; backspin → lift.`]),
      EX([R`Mae plymiwr awyr $80$ kg ($C_D = 1.0$, $A = 0.70$ m$^2$) yn disgyn yn yr aer ($\rho = 1.2$ kg m$^{-3}$). Cyfrifwch ei gyflymder terfynol.`, R`An $80$ kg skydiver ($C_D = 1.0$, $A = 0.70$ m$^2$) falls through air ($\rho = 1.2$ kg m$^{-3}$). Calculate their terminal velocity.`],
        [[R`Cyflymder terfynol: llusg = pwysau, $\tfrac{1}{2}\rho C_DAv^2 = mg$`, R`$v = \sqrt{\dfrac{2mg}{\rho C_DA}} = \sqrt{\dfrac{2 \times 80 \times 9.81}{1.2 \times 1.0 \times 0.70}}$`, R`$v = 43$ m s$^{-1}$`], [R`Terminal velocity: drag = weight, $\tfrac{1}{2}\rho C_DAv^2 = mg$`, R`$v = \sqrt{\dfrac{2mg}{\rho C_DA}} = \sqrt{\dfrac{2 \times 80 \times 9.81}{1.2 \times 1.0 \times 0.70}}$`, R`$v = 43$ m s$^{-1}$`]]),
      MC([R`Mae pêl yn cael ei gollwng o $2.0$ m ac yn bownsio i $1.28$ m. Beth yw'r cyfernod adfer?`, R`A ball is dropped from $2.0$ m and bounces to $1.28$ m. What is the coefficient of restitution?`], [["$0.80$", "$0.80$"], ["$0.64$", "$0.64$"], ["$1.56$", "$1.56$"]], [R`$e = \sqrt{\dfrac{1.28}{2.0}} = \sqrt{0.64} = 0.80$. (Mae $v \propto \sqrt{h}$.)`, R`$e = \sqrt{\dfrac{1.28}{2.0}} = \sqrt{0.64} = 0.80$. ($v \propto \sqrt{h}$.)`])
    ] }
  ] },

  // ======================= OPTION D: ENERGY AND THE ENVIRONMENT =======================
  "p-optD": { parts: [
    { t: ["Cydbwysedd egni'r Ddaear", "The Earth's energy balance"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae'r Ddaear yn derbyn pelydriad o'r Haul ($1361$ W m$^{-2}$ y tu allan i'r atmosffer) ac yn adlewyrchu tua $30\%$ ohono (yr **albedo**). Mae'n pelydru egni'n ôl i'r gofod fel corff du ($P = \sigma AT^4$). Mewn **ecwilibriwm**, pŵer i mewn = pŵer allan:

$$S(1 - a)\pi R^2 = 4\pi R^2\sigma T^4$$

Heb atmosffer, byddai hyn yn rhoi tua $255$ K ($-18$ °C). Y gwerth go iawn yw tua $288$ K: y gwahaniaeth yw'r **effaith tŷ gwydr**.`, R`The Earth receives radiation from the Sun ($1361$ W m$^{-2}$ outside the atmosphere) and reflects about $30\%$ of it (the **albedo**). It radiates energy back into space as a black body ($P = \sigma AT^4$). In **equilibrium**, power in = power out:

$$S(1 - a)\pi R^2 = 4\pi R^2\sigma T^4$$

Without an atmosphere, this gives about $255$ K ($-18$ °C). The real value is about $288$ K: the difference is the **greenhouse effect**.`]),
      T(["Yr effaith tŷ gwydr", "The greenhouse effect"], [R`Mae'r Haul yn boeth iawn, felly mae'n allyrru golau **gweladwy** yn bennaf (deddf Wien), sy'n mynd drwy'r atmosffer. Mae'r Ddaear yn llawer oerach, felly mae'n allyrru **isgoch**. Mae **nwyon tŷ gwydr** (CO$_2$, anwedd dŵr, methan) yn amsugno isgoch ac yn ei ail-allyrru i bob cyfeiriad, gan gynnwys **yn ôl i lawr**.

Mwy o CO$_2$ → llai o isgoch yn dianc → mae'r arwyneb yn cynhesu nes bod cydbwysedd newydd. **Adborth positif**: mae iâ'n toddi'n datgelu cefnfor tywyll (albedo is), sy'n amsugno mwy.

**Lefel y môr**: mae iâ ar **dir** yn toddi ac **ehangiad thermol** dŵr y môr yn ei godi; nid yw iâ'r môr sy'n arnofio'n newid llawer.`, R`The Sun is very hot, so it emits mainly **visible** light (Wien's law), which passes through the atmosphere. The Earth is much cooler, so it emits **infrared**. **Greenhouse gases** (CO$_2$, water vapour, methane) absorb infrared and re-emit it in all directions, including **back down**.

More CO$_2$ → less infrared escapes → the surface warms until a new balance. **Positive feedback**: melting ice exposes dark ocean (lower albedo), which absorbs more.

**Sea level**: melting **land** ice and **thermal expansion** of seawater raise it; floating sea ice doesn't change it much.`]),
      EX([R`Gan anwybyddu'r atmosffer, cyfrifwch dymheredd cymedrig y Ddaear ($S = 1361$ W m$^{-2}$, albedo $0.30$, $\sigma = 5.67 \times 10^{-8}$ W m$^{-2}$ K$^{-4}$).`, R`Ignoring the atmosphere, calculate the Earth's mean temperature ($S = 1361$ W m$^{-2}$, albedo $0.30$, $\sigma = 5.67 \times 10^{-8}$ W m$^{-2}$ K$^{-4}$).`],
        [[R`Mae $\pi R^2$ yn derbyn, $4\pi R^2$ yn pelydru: $T^4 = \dfrac{S(1 - a)}{4\sigma}$`, R`$T^4 = \dfrac{1361 \times 0.70}{4 \times 5.67 \times 10^{-8}} = 4.20 \times 10^9$`, R`$T = 255$ K ($-18$ °C): tua $33$ K yn is na'r gwir werth`], [R`$\pi R^2$ receives, $4\pi R^2$ radiates: $T^4 = \dfrac{S(1 - a)}{4\sigma}$`, R`$T^4 = \dfrac{1361 \times 0.70}{4 \times 5.67 \times 10^{-8}} = 4.20 \times 10^9$`, R`$T = 255$ K ($-18$ °C): about $33$ K below the real value`]]),
      MC([R`Pam mae'r Ddaear yn allyrru isgoch tra bo'r Haul yn allyrru golau gweladwy'n bennaf?`, R`Why does the Earth emit infrared while the Sun emits mainly visible light?`], [["Deddf Wien: mae'r Ddaear yn llawer oerach, felly mae ei brig ar donfedd hirach", "Wien's law: the Earth is much cooler, so its peak is at a longer wavelength"], ["Mae'r Ddaear yn fwy", "The Earth is larger"], ["Mae'r atmosffer yn newid y donfedd", "The atmosphere changes the wavelength"]], [R`$\lambda_{\max} = \dfrac{W}{T}$: Haul $\approx 500$ nm, Daear $\approx 10$ μm.`, R`$\lambda_{\max} = \dfrac{W}{T}$: Sun $\approx 500$ nm, Earth $\approx 10$ μm.`])
    ] },
    { t: ["Ffynonellau egni", "Energy sources"], steps: [
      T(["Gwynt a dŵr", "Wind and water"], [R`- **Gwynt**: mae'r màs o aer sy'n mynd drwy'r llafnau bob eiliad yn $\rho Av$, felly mae'r pŵer yn y gwynt
$$P = \tfrac{1}{2}\rho Av^3$$
Dyblu buanedd y gwynt → **wyth gwaith** y pŵer. Dim ond hyd at $59\%$ y gellir ei echdynnu (**terfyn Betz**): byddai'n rhaid i'r aer stopio'n llwyr fel arall.
- **Trydan dŵr**: $P = \eta\rho Qgh$ ($Q$ = cyfaint yr eiliad). Mae **storio wedi'i bwmpio** (e.e. Dinorwig) yn pwmpio dŵr i fyny pan fo'r galw'n isel.
- **Llanw**: rhagweladwy (orbitau'r Lleuad a'r Haul), ond yn amrywio yn ystod y dydd.`, R`- **Wind**: the mass of air passing through the blades each second is $\rho Av$, so the power in the wind is
$$P = \tfrac{1}{2}\rho Av^3$$
Doubling the wind speed → **eight times** the power. Only up to $59\%$ can be extracted (the **Betz limit**): otherwise the air would have to stop completely.
- **Hydroelectric**: $P = \eta\rho Qgh$ ($Q$ = volume per second). **Pumped storage** (e.g. Dinorwig) pumps water uphill when demand is low.
- **Tidal**: predictable (orbits of the Moon and Sun), but varies through the day.`]),
      T(["Solar, niwclear a chelloedd tanwydd", "Solar, nuclear and fuel cells"], [R`- **Solar ffotofoltaidd**: $P = \eta IA$, gydag effeithlonrwydd tua $20\%$. Dim allbwn yn y nos; llai yn y gaeaf.
- **Ymholltiad niwclear**: dim CO$_2$ wrth weithredu, allbwn mawr a chyson; ond gwastraff ymbelydrol hirhoedlog a chostau mawr.
- **Ymasiad**: tanwydd (deuteriwm) yn helaeth; llai o wastraff; ond mae angen tymheredd o filiynau o kelvin a chadw plasma'n dynn (ITER).
- **Cell danwydd hydrogen**: $\text{H}_2 + \tfrac{1}{2}\text{O}_2 \to \text{H}_2\text{O}$ + egni trydanol yn uniongyrchol. Nid yw'n beiriant gwres, felly gall fod yn effeithlon iawn; ond mae angen egni i gynhyrchu'r hydrogen.`, R`- **Solar photovoltaic**: $P = \eta IA$, with an efficiency of about $20\%$. No output at night; less in winter.
- **Nuclear fission**: no CO$_2$ in operation, large and steady output; but long-lived radioactive waste and large costs.
- **Fusion**: plentiful fuel (deuterium); less waste; but needs temperatures of millions of kelvin and plasma confinement (ITER).
- **Hydrogen fuel cell**: $\text{H}_2 + \tfrac{1}{2}\text{O}_2 \to \text{H}_2\text{O}$ + electrical energy directly. It isn't a heat engine, so it can be very efficient; but energy is needed to produce the hydrogen.`]),
      EX([R`Mae gan dyrbin gwynt lafnau $40$ m o hyd. Cyfrifwch y pŵer yn y gwynt ar $10$ m s$^{-1}$, a'r pŵer mwyaf y gall ei echdynnu ($\rho = 1.2$ kg m$^{-3}$).`, R`A wind turbine has blades $40$ m long. Calculate the power in the wind at $10$ m s$^{-1}$, and the greatest power it can extract ($\rho = 1.2$ kg m$^{-3}$).`],
        [[R`$A = \pi r^2 = \pi \times 40^2 = 5030$ m$^2$`, R`$P = \tfrac{1}{2} \times 1.2 \times 5030 \times 10^3 = 3.0 \times 10^6$ W`, R`Terfyn Betz: $0.59 \times 3.0 = 1.8$ MW`], [R`$A = \pi r^2 = \pi \times 40^2 = 5030$ m$^2$`, R`$P = \tfrac{1}{2} \times 1.2 \times 5030 \times 10^3 = 3.0 \times 10^6$ W`, R`Betz limit: $0.59 \times 3.0 = 1.8$ MW`]]),
      MC([R`Mae buanedd y gwynt yn cynyddu o $6$ m s$^{-1}$ i $9$ m s$^{-1}$. Gan ba ffactor mae'r pŵer yn cynyddu?`, R`The wind speed rises from $6$ m s$^{-1}$ to $9$ m s$^{-1}$. By what factor does the power increase?`], [["$3.4$", "$3.4$"], ["$1.5$", "$1.5$"], ["$2.25$", "$2.25$"]], [R`$P \propto v^3$: $1.5^3 = 3.375$.`, R`$P \propto v^3$: $1.5^3 = 3.375$.`])
    ] },
    { t: ["Dargludiad thermol ac inswleiddio", "Thermal conduction and insulation"], steps: [
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`Mae gwres yn llifo drwy wal o'r ochr boeth i'r ochr oer:

$$\dfrac{\Delta Q}{\Delta t} = -kA\dfrac{\Delta\theta}{\Delta x}$$

lle $k$ yw'r **dargludedd thermol** (W m$^{-1}$ K$^{-1}$). Mae metelau'n dargludo'n dda ($k \approx 200$); mae inswleiddiad yn dargludo'n wael ($k \approx 0.04$) oherwydd yr aer sydd wedi'i ddal ynddo.

Mae adeiladwyr yn defnyddio **gwerth U**: y gyfradd colli gwres fesul m$^2$ fesul kelvin, $P = UA\Delta T$. Gwerth U **is** = inswleiddiad **gwell**. Ar gyfer haen: $U = \dfrac{k}{\Delta x}$.`, R`Heat flows through a wall from the hot side to the cold side:

$$\dfrac{\Delta Q}{\Delta t} = -kA\dfrac{\Delta\theta}{\Delta x}$$

where $k$ is the **thermal conductivity** (W m$^{-1}$ K$^{-1}$). Metals conduct well ($k \approx 200$); insulation conducts poorly ($k \approx 0.04$) because of the trapped air in it.

Builders use the **U-value**: the rate of heat loss per m$^2$ per kelvin, $P = UA\Delta T$. **Lower** U-value = **better** insulation. For a layer: $U = \dfrac{k}{\Delta x}$.`],
        { sym: [[R`$k$`, "dargludedd thermol", "thermal conductivity", R`W m$^{-1}$ K$^{-1}$`], [R`$\Delta x$`, "trwch", "thickness", "m"], [R`$U$`, "gwerth U", "U-value", R`W m$^{-2}$ K$^{-1}$`]] }),
      EX([R`Mae gan wal $12$ m$^2$ werth U o $1.5$ W m$^{-2}$ K$^{-1}$. Mae'r tymheredd y tu mewn yn $20$ °C a'r tu allan yn $4$ °C. Cyfrifwch y gyfradd colli gwres. Ar ôl inswleiddio, mae'r gwerth U yn $0.30$: faint o egni (kW h) sy'n cael ei arbed mewn $24$ awr?`, R`A $12$ m$^2$ wall has a U-value of $1.5$ W m$^{-2}$ K$^{-1}$. Inside is $20$ °C and outside is $4$ °C. Calculate the rate of heat loss. After insulating, the U-value is $0.30$: how much energy (kW h) is saved in $24$ hours?`],
        [[R`$P = UA\Delta T = 1.5 \times 12 \times 16 = 288$ W`, R`Ar ôl: $0.30 \times 12 \times 16 = 57.6$ W; arbediad $= 230$ W`, R`Mewn $24$ h: $0.230$ kW $\times 24$ h $= 5.5$ kW h`], [R`$P = UA\Delta T = 1.5 \times 12 \times 16 = 288$ W`, R`After: $0.30 \times 12 \times 16 = 57.6$ W; saving $= 230$ W`, R`In $24$ h: $0.230$ kW $\times 24$ h $= 5.5$ kW h`]]),
      MC([R`Pam mae gan ffenestr wydr dwbl werth U is na gwydr sengl?`, R`Why does a double-glazed window have a lower U-value than single glazing?`], [["Mae'r haen o aer rhwng y cwareli'n ddargludydd thermol gwael", "The layer of air between the panes is a poor thermal conductor"], ["Mae'r gwydr yn adlewyrchu'r holl wres", "The glass reflects all the heat"], ["Mae'r gwydr yn fwy trwchus yn unig", "The glass is only thicker"]], [R`Mae $k$ aer yn isel iawn; mae'r bwlch yn ddigon cul i leihau darfudiad.`, R`Air's $k$ is very low; the gap is narrow enough to reduce convection.`])
    ] }
  ] },

  // ======================= UNIT 5: PRACTICAL SKILLS =======================
  "p-practical": { parts: [
    { t: ["Cyfeiliornadau ac ansicrwydd", "Errors and uncertainty"], steps: [
      T(["Mathau o gyfeiliornad", "Kinds of error"], [R`- **Cyfeiliornad hap**: yn amrywio'n anrhagweladwy o ddarlleniad i ddarlleniad (amser ymateb, amrywiadau bach). Mae'n achosi **gwasgariad**. Lleihau: **ailadrodd a chymryd cymedr**.
- **Cyfeiliornad systematig**: yr un maint a chyfeiriad bob tro (e.e. **cyfeiliornad sero**, offeryn wedi'i raddnodi'n anghywir). Nid yw ailadrodd yn helpu. Lleihau: graddnodi; gwirio'r sero; defnyddio graff (mae'n rhoi rhyngdoriad yn lle gwasgariad).

**Cywir** (accurate) = agos at y gwir werth. **Manwl gywir** (precise) = darlleniadau ailadroddol yn agos at ei gilydd. Gall mesuriad fod yn fanwl gywir ond yn anghywir (cyfeiliornad systematig).`, R`- **Random error**: varies unpredictably from reading to reading (reaction time, small fluctuations). It causes **scatter**. Reduce it: **repeat and take a mean**.
- **Systematic error**: the same size and direction every time (e.g. a **zero error**, a miscalibrated instrument). Repeating doesn't help. Reduce it: calibrate; check the zero; use a graph (it shows up as an intercept, not scatter).

**Accurate** = close to the true value. **Precise** = repeated readings close together. A measurement can be precise but inaccurate (systematic error).`]),
      T(["Ansicrwydd", "Uncertainty"], [R`- **Un darlleniad**: hanner y rhaniad lleiaf (e.e. riwl mm: $\pm 0.5$ mm; ond $\pm 1$ mm ar gyfer hyd rhwng dau ben). Mesurydd digidol: $\pm 1$ yn y digid olaf.
- **Darlleniadau ailadroddol**: hanner yr **amrediad** (mwyaf − lleiaf).
- **Ansicrwydd canrannol** $= \dfrac{\text{ansicrwydd}}{\text{gwerth}} \times 100\%$.

**Cyfuno:**
- Adio neu dynnu: **adio'r ansicrwyddau absoliwt**.
- Lluosi neu rannu: **adio'r ansicrwyddau canrannol**.
- Pŵer: **lluosi'r ansicrwydd canrannol â'r pŵer** (e.e. $d^2$: dwbl).`, R`- **A single reading**: half the smallest division (e.g. a mm rule: $\pm 0.5$ mm; but $\pm 1$ mm for a length between two ends). Digital meter: $\pm 1$ in the last digit.
- **Repeated readings**: half the **range** (largest − smallest).
- **Percentage uncertainty** $= \dfrac{\text{uncertainty}}{\text{value}} \times 100\%$.

**Combining:**
- Adding or subtracting: **add the absolute uncertainties**.
- Multiplying or dividing: **add the percentage uncertainties**.
- A power: **multiply the percentage uncertainty by the power** (e.g. $d^2$: double).`]),
      EX([R`Mewn arbrawf gwrthedd, $R = (4.6 \pm 0.1)\ \Omega$, $d = (0.38 \pm 0.01)$ mm, $l = (0.800 \pm 0.002)$ m. Cyfrifwch yr ansicrwydd canrannol yn $\rho = \dfrac{R\pi d^2}{4l}$.`, R`In a resistivity experiment, $R = (4.6 \pm 0.1)\ \Omega$, $d = (0.38 \pm 0.01)$ mm, $l = (0.800 \pm 0.002)$ m. Calculate the percentage uncertainty in $\rho = \dfrac{R\pi d^2}{4l}$.`],
        [[R`$\%R = \dfrac{0.1}{4.6} \times 100 = 2.2\%$`, R`$\%d = \dfrac{0.01}{0.38} \times 100 = 2.6\%$, felly $d^2$: $5.3\%$`, R`$\%l = \dfrac{0.002}{0.800} \times 100 = 0.25\%$`, R`Cyfanswm: $2.2 + 5.3 + 0.25 = 7.7\%$ (mae'r diamedr yn drech: mesurwch ef yn ofalus!)`], [R`$\%R = \dfrac{0.1}{4.6} \times 100 = 2.2\%$`, R`$\%d = \dfrac{0.01}{0.38} \times 100 = 2.6\%$, so $d^2$: $5.3\%$`, R`$\%l = \dfrac{0.002}{0.800} \times 100 = 0.25\%$`, R`Total: $2.2 + 5.3 + 0.25 = 7.7\%$ (the diameter dominates: measure it carefully!)`]]),
      MC([R`Mae $A = (50 \pm 2)$ a $B = (48 \pm 1)$. Beth yw $A - B$?`, R`$A = (50 \pm 2)$ and $B = (48 \pm 1)$. What is $A - B$?`], [[R`$2 \pm 3$`, R`$2 \pm 3$`], [R`$2 \pm 1$`, R`$2 \pm 1$`], [R`$2 \pm 2$`, R`$2 \pm 2$`]], [R`Tynnu: adio'r ansicrwyddau absoliwt. Mae tynnu gwerthoedd agos yn rhoi ansicrwydd canrannol enfawr ($150\%$).`, R`Subtracting: add the absolute uncertainties. Subtracting close values gives a huge percentage uncertainty ($150\%$).`])
    ] },
    { t: ["Graffiau", "Graphs"], steps: [
      T(["Llinellau syth", "Straight lines"], [R`Mae'n haws profi perthynas a darganfod cysonion o **linell syth** $y = mx + c$. Ad-drefnwch yr hafaliad yn gyntaf:

| Perthynas | Plotio | Graddiant | Rhyngdoriad |
|---|---|---|---|
| $T = 2\pi\sqrt{l/g}$ | $T^2$ yn erbyn $l$ | $4\pi^2/g$ | $0$ |
| $V = \mathcal{E} - Ir$ | $V$ yn erbyn $I$ | $-r$ | $\mathcal{E}$ |
| $A = A_0e^{-\lambda t}$ | $\ln A$ yn erbyn $t$ | $-\lambda$ | $\ln A_0$ |
| $y = kx^n$ | $\ln y$ yn erbyn $\ln x$ | $n$ | $\ln k$ |

Cyfrifwch y graddiant gan ddefnyddio **triongl mawr** (mwy na hanner y llinell), nid pwyntiau data.`, R`It's easier to test a relationship and find constants from a **straight line** $y = mx + c$. Rearrange the equation first:

| Relationship | Plot | Gradient | Intercept |
|---|---|---|---|
| $T = 2\pi\sqrt{l/g}$ | $T^2$ against $l$ | $4\pi^2/g$ | $0$ |
| $V = \mathcal{E} - Ir$ | $V$ against $I$ | $-r$ | $\mathcal{E}$ |
| $A = A_0e^{-\lambda t}$ | $\ln A$ against $t$ | $-\lambda$ | $\ln A_0$ |
| $y = kx^n$ | $\ln y$ against $\ln x$ | $n$ | $\ln k$ |

Work out the gradient using a **large triangle** (more than half the line), not data points.`]),
      T(["Barrau cyfeiliornad a'r llinell waethaf", "Error bars and the worst line"], [R`1. Plotiwch y pwyntiau â **barrau cyfeiliornad** (yr ansicrwydd ym mhob pwynt).
2. Tynnwch y **llinell ffit orau**: drwy ganol y pwyntiau, â thua'r un nifer bob ochr.
3. Tynnwch y **llinell waethaf**: y llinell fwyaf serth (neu fwyaf gwastad) sy'n dal i fynd drwy'r **holl** farrau cyfeiliornad.
4. Ansicrwydd y graddiant $= |m_{\text{gwaethaf}} - m_{\text{gorau}}|$.

Mae rhyngdoriad annisgwyl yn aml yn dangos **cyfeiliornad systematig**.`, R`1. Plot the points with **error bars** (the uncertainty in each point).
2. Draw the **best-fit line**: through the middle of the points, with roughly equal numbers either side.
3. Draw the **worst line**: the steepest (or shallowest) line that still passes through **all** the error bars.
4. Uncertainty in the gradient $= |m_{\text{worst}} - m_{\text{best}}|$.

An unexpected intercept often shows a **systematic error**.`], { g: GR("p-practical") }),
      EX([R`Mewn arbrawf pendil, graddiant y llinell ffit orau ar graff $T^2$–$l$ yw $4.05$ s$^2$ m$^{-1}$, a'r llinell waethaf yw $4.21$ s$^2$ m$^{-1}$. Cyfrifwch $g$ a'i ansicrwydd absoliwt.`, R`In a pendulum experiment, the best-fit gradient of a $T^2$–$l$ graph is $4.05$ s$^2$ m$^{-1}$, and the worst line is $4.21$ s$^2$ m$^{-1}$. Calculate $g$ and its absolute uncertainty.`],
        [[R`$g = \dfrac{4\pi^2}{\text{graddiant}} = \dfrac{39.48}{4.05} = 9.75$ m s$^{-2}$`, R`Ansicrwydd y graddiant: $\dfrac{4.21 - 4.05}{4.05} \times 100 = 4.0\%$`, R`Yr un ganran yn $g$: $\Delta g = 0.040 \times 9.75 = 0.4$; $g = (9.7 \pm 0.4)$ m s$^{-2}$ (yn gyson â $9.81$)`], [R`$g = \dfrac{4\pi^2}{\text{gradient}} = \dfrac{39.48}{4.05} = 9.75$ m s$^{-2}$`, R`Uncertainty in the gradient: $\dfrac{4.21 - 4.05}{4.05} \times 100 = 4.0\%$`, R`The same percentage in $g$: $\Delta g = 0.040 \times 9.75 = 0.4$; $g = (9.7 \pm 0.4)$ m s$^{-2}$ (consistent with $9.81$)`]]),
      MC([R`Pa graff fyddai'n rhoi llinell syth i ddarganfod $n$ os yw $y = kx^n$?`, R`Which graph would give a straight line to find $n$ if $y = kx^n$?`], [[R`$\ln y$ yn erbyn $\ln x$`, R`$\ln y$ against $\ln x$`], [R`$\ln y$ yn erbyn $x$`, R`$\ln y$ against $x$`], [R`$y$ yn erbyn $x$`, R`$y$ against $x$`]], [R`$\ln y = n\ln x + \ln k$: graddiant $= n$.`, R`$\ln y = n\ln x + \ln k$: gradient $= n$.`])
    ] },
    { t: ["Cynllunio a gwerthuso", "Planning and evaluating"], steps: [
      T(["Cynllunio arbrawf", "Planning an experiment"], [R`Mae cwestiynau cynllunio'n disgwyl:
- **newidyn annibynnol** (rydych chi'n ei newid), **dibynnol** (rydych chi'n ei fesur) a **rheolydd** (cadw'n gyson);
- **offer** a sut i'w ddefnyddio (e.e. micromedr ar gyfer diamedr, giatiau golau ar gyfer amser byr);
- **ystod eang** o werthoedd, o leiaf $5$–$6$ gwerth, wedi'u **hailadrodd**;
- sut i **ddadansoddi** (pa graff a beth yw'r graddiant);
- **diogelwch** sy'n benodol i'r arbrawf (gogls os gall gwifren dorri, peidio ag edrych i mewn i laser).`, R`Planning questions expect:
- the **independent** variable (you change it), the **dependent** one (you measure it) and **control** variables (keep constant);
- **apparatus** and how to use it (e.g. a micrometer for diameter, light gates for short times);
- a **wide range** of values, at least $5$–$6$ values, **repeated**;
- how to **analyse** (which graph and what the gradient means);
- **safety** specific to the experiment (goggles if a wire can snap, not looking into a laser).`]),
      T(["Gwerthuso", "Evaluating"], [R`I farnu canlyniad:
- **Cymharu â'r gwerth derbyniol**: a yw o fewn yr ansicrwydd? Os yw $g = (9.6 \pm 0.3)$ m s$^{-2}$, mae $9.81$ o fewn $9.3$–$9.9$: **cyson**.
- **Gwahaniaeth canrannol** $= \dfrac{|\text{mesur} - \text{derbyniol}|}{\text{derbyniol}} \times 100\%$.
- Nodi'r **ffynhonnell ansicrwydd fwyaf** (yr ansicrwydd canrannol mwyaf) ac awgrymu gwelliant **penodol** i honno.

Gwelliannau da: mesur pellteroedd mwy; amseru sawl osgiliad; amseru electronig; mesur diamedr mewn sawl lle; defnyddio graff i ddileu cyfeiliornad sero.`, R`To judge a result:
- **Compare with the accepted value**: is it within the uncertainty? If $g = (9.6 \pm 0.3)$ m s$^{-2}$, $9.81$ lies within $9.3$–$9.9$: **consistent**.
- **Percentage difference** $= \dfrac{|\text{measured} - \text{accepted}|}{\text{accepted}} \times 100\%$.
- Identify the **largest source of uncertainty** (the biggest percentage uncertainty) and suggest a **specific** improvement for that.

Good improvements: measure larger distances; time several oscillations; electronic timing; measure the diameter in several places; use a graph to remove a zero error.`]),
      EX([R`Mae myfyriwr yn amseru $10$ osgiliad pendil â stopwats llaw, gan gael $(16.2 \pm 0.3)$ s, a hyd $(0.650 \pm 0.002)$ m. Pa fesuriad sy'n cyfrannu fwyaf at yr ansicrwydd yn $g$, a sut gellid ei wella?`, R`A student times $10$ oscillations of a pendulum with a hand stopwatch, getting $(16.2 \pm 0.3)$ s, and a length of $(0.650 \pm 0.002)$ m. Which measurement contributes most to the uncertainty in $g$, and how could it be improved?`],
        [[R`$\%T = \dfrac{0.3}{16.2} \times 100 = 1.9\%$; yn $g \propto \dfrac{l}{T^2}$: $2 \times 1.9 = 3.7\%$`, R`$\%l = \dfrac{0.002}{0.650} \times 100 = 0.3\%$`, R`Yr amseru sy'n drech. Gwella: amseru $20$–$30$ osgiliad, defnyddio marc gosod yn y safle ecwilibriwm, neu giât golau.`], [R`$\%T = \dfrac{0.3}{16.2} \times 100 = 1.9\%$; in $g \propto \dfrac{l}{T^2}$: $2 \times 1.9 = 3.7\%$`, R`$\%l = \dfrac{0.002}{0.650} \times 100 = 0.3\%$`, R`The timing dominates. Improve: time $20$–$30$ oscillations, use a fiducial marker at the equilibrium position, or a light gate.`]]),
      MC([R`Mae mesuriadau'n fanwl gywir ond yn anghywir. Beth yw'r achos tebygol?`, R`Measurements are precise but inaccurate. What is the likely cause?`], [["Cyfeiliornad systematig", "A systematic error"], ["Cyfeiliornad hap", "A random error"], ["Rhy ychydig o ddarlleniadau", "Too few readings"]], [R`Gwasgariad bach (manwl gywir) ond i ffwrdd o'r gwir werth: mae rhywbeth yn symud pob darlleniad yr un ffordd.`, R`Small scatter (precise) but away from the true value: something shifts every reading the same way.`])
    ] }
  ] }
  });
})();
