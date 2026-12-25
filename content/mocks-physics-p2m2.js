// Mock exam 2, AS Physics Unit 2 (Electricity and Light). Same format as mocks-physics.js (see the notes at its top).
// Original questions in WJEC style, not WJEC papers. 80 marks, 1 h 30 min. Mixed and uneven: no polarisation question this time.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "p2-m2", subj: "physics", unit: "p2", as: true, mins: 90, kit: ["pen", "paper", "calc", "data"], total: 80, qerAt: "7(a)",
    t: ["Arholiad ffug 2: UG Uned 2, Trydan a Golau", "Mock exam 2: AS Unit 2, Electricity and Light"],
    qs: [
      // ===== Q1 (9) Drift velocity =====
      { topic: "p-conduct", q: [R`Mae cerrynt o $3.0$ A mewn gwifren gopr sydd ag arwynebedd trawstoriadol o $1.5$ mm$^2$. Dwysedd y cludyddion gwefr mewn copr yw $8.5 \times 10^{28}$ m$^{-3}$.`, R`There is a current of $3.0$ A in a copper wire of cross-sectional area $1.5$ mm$^2$. The charge carrier density in copper is $8.5 \times 10^{28}$ m$^{-3}$.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Cyfrifwch gyflymder drifft cymedrig yr electronau.`, R`Calculate the mean drift velocity of the electrons.`], a: [["cyflymder drifft|drift velocity", 1.47e-4, 0.02e-4, "m s⁻¹"]],
            ms: [same(R`$I = nAve$`, 1), same(R`$v = \dfrac{3.0}{8.5 \times 10^{28} \times 1.5 \times 10^{-6} \times 1.60 \times 10^{-19}}$`, 1), same(R`$v = 1.5 \times 10^{-4}$ m s$^{-1}$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Mae'r cyflymder drifft yn fach iawn, ond mae lamp yn goleuo bron yn syth pan gaiff y switsh ei gau. Esboniwch pam.`, R`The drift velocity is very small, yet a lamp lights almost immediately when the switch is closed. Explain why.`],
            ms: [[R`Mae'r wifren eisoes yn llawn electronau rhydd`, R`The wire is already full of free electrons`, 1], [R`Mae'r maes trydanol yn sefydlu drwy'r gylched bron yn syth, felly mae electronau ym mhobman (gan gynnwys yn y lamp) yn dechrau drifftio ar yr un pryd`, R`The electric field is set up through the circuit almost instantly, so electrons everywhere (including in the lamp) start drifting at the same time`, 1]] },
          { l: "(c)", ty: "num", m: 2, q: [R`Mae'r wifren wedi'i chysylltu mewn cyfres â gwifren gopr arall sydd ag arwynebedd trawstoriadol o $0.50$ mm$^2$. Cyfrifwch y cyflymder drifft yn y wifren deneuach.`, R`The wire is connected in series with another copper wire of cross-sectional area $0.50$ mm$^2$. Calculate the drift velocity in the thinner wire.`],
            a: [["cyflymder drifft|drift velocity", 4.41e-4, 0.05e-4, "m s⁻¹"]], ms: [[R`Yr un cerrynt, $A$ yn draean, felly $v$ dair gwaith yn fwy`, R`Same current, $A$ is a third, so $v$ is three times larger`, 1], same(R`$v = 4.4 \times 10^{-4}$ m s$^{-1}$`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Mae dwysedd cludyddion gwefr mewn lled-ddargludydd yn llawer llai nag mewn copr. Esboniwch beth mae hyn yn ei olygu i'r cyflymder drifft mewn sampl lled-ddargludydd â'r un maint a'r un cerrynt.`, R`The charge carrier density in a semiconductor is much less than in copper. Explain what this means for the drift velocity in a semiconductor sample of the same size carrying the same current.`],
            ms: [[R`$v = \dfrac{I}{nAe}$: gyda'r un $I$ ac $A$, mae $v$ mewn cyfrannedd gwrthdro ag $n$`, R`$v = \dfrac{I}{nAe}$: with the same $I$ and $A$, $v$ is inversely proportional to $n$`, 1], [R`felly mae'r cyflymder drifft yn llawer mwy`, R`so the drift velocity is much greater`, 1]] }] },

      // ===== Q2 (12) I–V characteristics and a network =====
      { topic: "p-dc", q: [R`Mae'r cwestiwn hwn yn ymwneud â gwrthiant a chylchedau.`, R`This question is about resistance and circuits.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Disgrifiwch y nodwedd $I$–$V$ ar gyfer lamp ffilament ac esboniwch ei siâp.`, R`Describe the $I$–$V$ characteristic of a filament lamp and explain its shape.`],
            ms: [[R`Cromlin drwy'r tarddbwynt sy'n mynd yn llai serth wrth i $V$ gynyddu (cymesur yn y ddau gyfeiriad)`, R`A curve through the origin that becomes less steep as $V$ increases (symmetrical in both directions)`, 1], [R`Mae cerrynt mwy yn gwresogi'r ffilament`, R`A larger current heats the filament`, 1], [R`Mae'r gwrthiant yn cynyddu gyda thymheredd, felly mae $V/I$ yn cynyddu`, R`Resistance increases with temperature, so $V/I$ increases`, 1]] },
          { l: "(b)", ty: "num", m: 4, q: [R`Mae cyflenwad $12$ V (gwrthiant mewnol dibwys) wedi'i gysylltu â gwrthydd $6.0\ \Omega$ mewn cyfres â chyfuniad paralel o wrthyddion $4.0\ \Omega$ a $12.0\ \Omega$. Cyfrifwch y cerrynt o'r cyflenwad a'r cerrynt yn y gwrthydd $12.0\ \Omega$.`, R`A $12$ V supply (negligible internal resistance) is connected to a $6.0\ \Omega$ resistor in series with a parallel combination of $4.0\ \Omega$ and $12.0\ \Omega$ resistors. Calculate the current from the supply and the current in the $12.0\ \Omega$ resistor.`],
            a: [["cerrynt cyflenwad|supply current", 1.33, 0.01, "A"], ["cerrynt yn 12 Ω|current in 12 Ω", 0.333, 0.005, "A"]],
            ms: [same(R`$\dfrac{1}{R_p} = \dfrac14 + \dfrac{1}{12}$, $R_p = 3.0\ \Omega$`, 1), same(R`$R = 9.0\ \Omega$, $I = \dfrac{12}{9.0} = 1.33$ A`, 1), same(R`$V_p = 1.33 \times 3.0 = 4.0$ V`, 1), same(R`$I_{12} = \dfrac{4.0}{12} = 0.33$ A`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Nodwch ddeddfau Kirchhoff, ac ar gyfer pob un, nodwch pa faint sy'n cael ei gadw.`, R`State Kirchhoff's laws, and for each one, state which quantity is conserved.`],
            ms: [[R`Deddf 1: mae cyfanswm y cerrynt i mewn i gyswllt yn hafal i gyfanswm y cerrynt allan; cadwraeth gwefr`, R`Law 1: the total current into a junction equals the total current out; conservation of charge`, 1], [R`Deddf 2: o gwmpas unrhyw ddolen gaeedig, swm y g.e.m. $=$ swm y gp`, R`Law 2: around any closed loop, the sum of emfs $=$ the sum of pds`, 1], [R`Cadwraeth egni`, R`Conservation of energy`, 1]] },
          { l: "(d)", ty: "num", m: 2, q: [R`Cyfrifwch y pŵer sy'n cael ei ddatblygu yn y gwrthydd $6.0\ \Omega$.`, R`Calculate the power dissipated in the $6.0\ \Omega$ resistor.`], a: [["pŵer|power", 10.7, 0.1, "W"]],
            ms: [same(R`$P = I^2R = 1.33^2 \times 6.0$`, 1), same(R`$P = 10.7$ W`, 1)] }] },

      // ===== Q3 (12) Energy levels =====
      { topic: "p-photons", q: [R`Rhai o lefelau egni atom hydrogen yw: $n = 1$: $-13.6$ eV; $n = 2$: $-3.40$ eV; $n = 3$: $-1.51$ eV; $n = 4$: $-0.85$ eV.`, R`Some energy levels of a hydrogen atom are: $n = 1$: $-13.6$ eV; $n = 2$: $-3.40$ eV; $n = 3$: $-1.51$ eV; $n = 4$: $-0.85$ eV.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Esboniwch pam mae'r lefelau egni'n negatif.`, R`Explain why the energy levels are negative.`],
            ms: [[R`Mae sero egni'n cael ei ddiffinio fel electron rhydd (wedi'i ïoneiddio, yn bell iawn i ffwrdd)`, R`Zero energy is defined as a free electron (ionised, infinitely far away)`, 1], [R`Mae angen gwneud gwaith i dynnu'r electron yn rhydd, felly mae ganddo lai nag egni sero pan mae wedi'i rwymo`, R`Work must be done to free the electron, so it has less than zero energy when bound`, 1]] },
          { l: "(b)", ty: "num", m: 3, q: [R`Cyfrifwch donfedd y ffoton sy'n cael ei allyrru pan mae electron yn symud o $n = 3$ i $n = 2$.`, R`Calculate the wavelength of the photon emitted when an electron moves from $n = 3$ to $n = 2$.`], a: [["tonfedd|wavelength", 658, 3, "nm"]],
            ms: [same(R`$\Delta E = 3.40 - 1.51 = 1.89$ eV $= 3.02 \times 10^{-19}$ J`, 1), same(R`$\lambda = \dfrac{hc}{\Delta E}$`, 1), same(R`$\lambda = 6.58 \times 10^{-7}$ m`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Esboniwch pam mae hydrogen poeth yn allyrru sbectrwm llinell yn hytrach na sbectrwm di-dor.`, R`Explain why hot hydrogen emits a line spectrum rather than a continuous spectrum.`],
            ms: [[R`Mae lefelau egni'r electronau'n arwahanol, felly dim ond rhai gwahaniaethau egni penodol sy'n bosibl`, R`The electron energy levels are discrete, so only certain energy differences are possible`, 1], [R`Mae $E = hf$ yn golygu mai dim ond amleddau/tonfeddi penodol sy'n cael eu hallyrru`, R`$E = hf$ means only particular frequencies/wavelengths are emitted`, 1]] },
          { l: "(d)", ty: "num", m: 2, q: [R`Cyfrifwch amledd lleiaf ffoton sy'n gallu ïoneiddio atom hydrogen yn ei gyflwr sylfaenol.`, R`Calculate the minimum frequency of a photon that can ionise a hydrogen atom in its ground state.`], a: [["amledd|frequency", 3.28e15, 0.03e15, "Hz"]],
            ms: [same(R`$f = \dfrac{13.6 \times 1.60 \times 10^{-19}}{6.63 \times 10^{-34}}$`, 1), same(R`$f = 3.28 \times 10^{15}$ Hz`, 1)] },
          { l: "(e)", ty: "text", m: 3, q: [R`Mae electron ag egni cinetig $12.5$ eV yn gwrthdaro ag atom hydrogen yn ei gyflwr sylfaenol. I ba lefelau gall yr atom gael ei gyffroi? Esboniwch eich ateb.`, R`An electron with kinetic energy $12.5$ eV collides with a hydrogen atom in its ground state. To which levels can the atom be excited? Explain your answer.`],
            ms: [[R`I $n = 2$ ($10.2$ eV) neu $n = 3$ ($12.09$ eV)`, R`To $n = 2$ ($10.2$ eV) or $n = 3$ ($12.09$ eV)`, 1], [R`Nid i $n = 4$, sydd angen $12.75$ eV $> 12.5$ eV`, R`Not to $n = 4$, which needs $12.75$ eV $> 12.5$ eV`, 1], [R`Gall electron sy'n gwrthdaro roi rhan o'i egni yn unig (yn wahanol i ffoton, sy'n gorfod rhoi'r cyfan)`, R`A colliding electron can give up just part of its energy (unlike a photon, which must give all of it)`, 1]] }] },

      // ===== Q4 (10) Stationary waves =====
      { topic: "p-waveprop", q: [R`Mae trosglwyddydd microdonnau yn wynebu plât metel. Mae'r tonnau sy'n cael eu hadlewyrchu yn ffurfio ton sefydlog. Mae synhwyrydd sy'n cael ei symud rhwng y trosglwyddydd a'r plât yn dod o hyd i nodau sydd $1.4$ cm ar wahân.`, R`A microwave transmitter faces a metal plate. The reflected waves form a stationary wave. A detector moved between the transmitter and the plate finds nodes $1.4$ cm apart.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Cyfrifwch amledd y microdonnau.`, R`Calculate the frequency of the microwaves.`], a: [["amledd|frequency", 1.07e10, 0.02e10, "Hz"]],
            ms: [[R`Pellter rhwng nodau $= \tfrac{\lambda}{2}$, felly $\lambda = 2.8$ cm`, R`Node spacing $= \tfrac{\lambda}{2}$, so $\lambda = 2.8$ cm`, 1], same(R`$f = \dfrac{c}{\lambda} = \dfrac{3.00 \times 10^8}{0.028}$`, 1), same(R`$f = 1.1 \times 10^{10}$ Hz`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Esboniwch pam mae'r synhwyrydd yn darllen bron sero ar nod.`, R`Explain why the detector reads almost zero at a node.`],
            ms: [[R`Mae'r don sy'n cael ei hadlewyrchu a'r don wreiddiol yn cyrraedd allan o wedd ($180^\circ$) bob amser`, R`The reflected and original waves always arrive out of phase ($180^\circ$)`, 1], [R`felly maen nhw'n canslo (ymyriant distrywiol); ddim yn hollol sero oherwydd nid yw'r ddwy don â'r un osgled`, R`so they cancel (destructive interference); not quite zero because the two waves do not have equal amplitude`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Mae tiwb $0.32$ m o hyd ar gau ar un pen ac ar agor ar y pen arall. Buanedd sain yw $340$ m s$^{-1}$. Gan anwybyddu cywiriad y pen, cyfrifwch amledd sylfaenol y tiwb.`, R`A tube $0.32$ m long is closed at one end and open at the other. The speed of sound is $340$ m s$^{-1}$. Ignoring the end correction, calculate the fundamental frequency of the tube.`],
            a: [["amledd|frequency", 266, 1, "Hz"]], ms: [[R`Nod wrth y pen caeedig, gwrthnod wrth y pen agored: $L = \tfrac{\lambda}{4}$`, R`Node at the closed end, antinode at the open end: $L = \tfrac{\lambda}{4}$`, 1], same(R`$\lambda = 1.28$ m`, 1), same(R`$f = \dfrac{340}{1.28} = 266$ Hz`, 1)] },
          { l: "(d)", ty: "num", m: 2, q: [R`Cyfrifwch amledd yr harmonig nesaf sy'n bosibl ar gyfer y tiwb.`, R`Calculate the frequency of the next possible harmonic for the tube.`], a: [["amledd|frequency", 797, 2, "Hz"]],
            ms: [[R`Dim ond harmonigau odrif sy'n bosibl: $L = \tfrac{3\lambda}{4}$`, R`Only odd harmonics are possible: $L = \tfrac{3\lambda}{4}$`, 1], same(R`$f = 3 \times 266 = 797$ Hz`, 1)] }] },

      // ===== Q5 (11) Spectra with a grating =====
      { topic: "p-waveprop", q: [R`Mae golau gwyn, sy'n cynnwys tonfeddi o $400$ nm i $700$ nm, yn disgyn yn normal ar gratin diffreithiant sydd â $600$ llinell y mm.`, R`White light, containing wavelengths from $400$ nm to $700$ nm, falls normally on a diffraction grating with $600$ lines per mm.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Cyfrifwch onglau dau ben y sbectrwm trefn gyntaf.`, R`Calculate the angles of the two ends of the first-order spectrum.`],
            a: [["ongl 400 nm|angle 400 nm", 13.9, 0.2, "°"], ["ongl 700 nm|angle 700 nm", 24.8, 0.2, "°"]],
            ms: [same(R`$d = 1.67 \times 10^{-6}$ m`, 1), same(R`$400$ nm: $\sin\theta = \dfrac{400 \times 10^{-9}}{1.67 \times 10^{-6}}$, $\theta = 13.9^\circ$`, 1), same(R`$700$ nm: $\theta = 24.8^\circ$`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Dangoswch fod y sbectra ail drefn a thrydedd drefn yn gorgyffwrdd.`, R`Show that the second-order and third-order spectra overlap.`],
            ms: [same(R`$n = 2$, $700$ nm: $\sin\theta = 0.84$, $\theta = 57.1^\circ$`, 1), same(R`$n = 3$, $400$ nm: $\sin\theta = 0.72$, $\theta = 46.1^\circ$`, 1), [R`$46.1^\circ < 57.1^\circ$, felly mae fioled y drydedd drefn yn ymddangos cyn coch yr ail drefn: maen nhw'n gorgyffwrdd`, R`$46.1^\circ < 57.1^\circ$, so third-order violet appears before second-order red: they overlap`, 1]] },
          { l: "(c)", ty: "text", m: 3, q: [R`Disgrifiwch yr hyn sy'n cael ei weld ar sgrin y tu ôl i'r gratin, gan gynnwys canol y patrwm.`, R`Describe what is seen on a screen behind the grating, including the centre of the pattern.`],
            ms: [[R`Uchafbwynt gwyn yn y canol (trefn sero: pob tonfedd yn yr un lle)`, R`A white maximum at the centre (zero order: every wavelength in the same place)`, 1], [R`Sbectrwm ar bob ochr, gyda fioled agosaf at y canol a choch bellaf`, R`A spectrum on each side, with violet nearest the centre and red furthest`, 1], [R`Mae'r trefnau uwch yn fwy lledaenedig, yn wannach ac yn gorgyffwrdd`, R`Higher orders are more spread out, dimmer and overlap`, 1]] },
          { l: "(d)", ty: "text", m: 2, q: [R`Mae'r golau gwyn yn cael ei ddisodli gan lamp sodiwm. Esboniwch pam mae'r patrwm yn newid i linellau unigol.`, R`The white light is replaced by a sodium lamp. Explain why the pattern changes to separate lines.`],
            ms: [[R`Mae sodiwm yn allyrru tonfeddi arwahanol yn unig (sbectrwm llinell)`, R`Sodium emits only discrete wavelengths (a line spectrum)`, 1], [R`Mae pob tonfedd yn rhoi uchafbwynt ar ongl wahanol, felly llinell ym mhob trefn yn lle sbectrwm di-dor`, R`Each wavelength gives a maximum at a different angle, so a line in each order instead of a continuous spectrum`, 1]] }] },

      // ===== Q6 (12) Refraction and total internal reflection =====
      { topic: "p-refract", q: [R`Mae'r cwestiwn hwn yn ymwneud â phlygiant.`, R`This question is about refraction.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Diffiniwch **indecs plygiant** defnydd.`, R`Define the **refractive index** of a material.`],
            ms: [[R`$n = \dfrac{c}{v}$`, R`$n = \dfrac{c}{v}$`, 1], [R`lle $c$ yw buanedd golau mewn gwactod a $v$ yw buanedd golau yn y defnydd`, R`where $c$ is the speed of light in a vacuum and $v$ is the speed of light in the material`, 1]] },
          { l: "(b)", ty: "num", m: 2, q: [R`Indecs plygiant diemwnt yw $2.42$. Cyfrifwch fuanedd golau mewn diemwnt.`, R`The refractive index of diamond is $2.42$. Calculate the speed of light in diamond.`], a: [["buanedd|speed", 1.24e8, 0.01e8, "m s⁻¹"]],
            ms: [same(R`$v = \dfrac{3.00 \times 10^8}{2.42}$`, 1), same(R`$v = 1.24 \times 10^8$ m s$^{-1}$`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Cyfrifwch yr ongl gritigol ar gyfer y ffin rhwng diemwnt ac aer.`, R`Calculate the critical angle for the diamond–air boundary.`], a: [["ongl gritigol|critical angle", 24.4, 0.2, "°"]],
            ms: [same(R`$\sin c = \dfrac{1}{2.42}$`, 1), same(R`$c = 24.4^\circ$`, 1)] },
          { l: "(d)", ty: "text", m: 3, q: [R`Esboniwch pam mae diemwnt wedi'i dorri'n dda yn "disgleirio" yn fwy na darn o wydr sydd wedi'i dorri i'r un siâp ($n = 1.50$).`, R`Explain why a well-cut diamond "sparkles" more than a piece of glass cut to the same shape ($n = 1.50$).`],
            ms: [[R`Mae ongl gritigol diemwnt yn llawer llai ($24^\circ$ o'i gymharu â $42^\circ$)`, R`Diamond's critical angle is much smaller ($24^\circ$ compared with $42^\circ$)`, 1], [R`felly mae mwy o olau'n cael ei adlewyrchu'n fewnol gyflawn, sawl gwaith, cyn dianc drwy'r top`, R`so more light is totally internally reflected, several times, before escaping through the top`, 1], [R`Mae $n$ uchel hefyd yn plygu (gwasgaru) y lliwiau'n fwy, felly fflachiadau o liw`, R`The high $n$ also bends (disperses) the colours more, so flashes of colour`, 1]] },
          { l: "(e)", ty: "text", m: 3, q: [R`Mae pelydryn mewn gwydr ($n = 1.52$) yn taro ffin rhwng gwydr a dŵr ($n = 1.33$) ar ongl drawiad o $65^\circ$. Penderfynwch a yw'r pelydryn yn cael ei adlewyrchu'n fewnol gyflawn.`, R`A ray in glass ($n = 1.52$) strikes a glass–water boundary ($n = 1.33$) at an angle of incidence of $65^\circ$. Determine whether the ray is totally internally reflected.`],
            ms: [same(R`$\sin c = \dfrac{1.33}{1.52}$`, 1), same(R`$c = 61.0^\circ$`, 1), [R`$65^\circ > 61.0^\circ$, felly mae'n cael ei adlewyrchu'n fewnol gyflawn`, R`$65^\circ > 61.0^\circ$, so it is totally internally reflected`, 1]] }] },

      // ===== Q7 (8) Measuring resistivity, with the QER =====
      { topic: "p-resist", q: [R`Mae myfyriwr eisiau darganfod gwrthedd metel ar ffurf gwifren denau.`, R`A student wants to determine the resistivity of a metal in the form of a thin wire.`],
        p: [
          { l: "(a)", ty: "qer", m: 6, q: [R`Disgrifiwch arbrawf i ddarganfod gwerth cywir ar gyfer gwrthedd y metel. Dylech gynnwys y gylched a'r offer, y mesuriadau, sut i leihau ansicrwydd a sut i ddadansoddi'r canlyniadau gan ddefnyddio graff.`, R`Describe an experiment to obtain an accurate value for the resistivity of the metal. You should include the circuit and apparatus, the measurements, how to reduce uncertainty and how to analyse the results using a graph.`],
            ind: [[R`Gwifren wedi'i thapio ar hyd riwl fetr; cylched gydag amedr mewn cyfres a foltmedr ar draws hyd y wifren (neu ohmmedr)`, R`Wire taped along a metre rule; circuit with an ammeter in series and a voltmeter across the length of wire (or an ohmmeter)`],
              [R`Mesur y gwrthiant ($R = V/I$) ar gyfer sawl hyd $l$ gwahanol gyda chlip crocodeil`, R`Measure the resistance ($R = V/I$) for several different lengths $l$ using a crocodile clip`],
              [R`Mesur y diamedr gyda micromedr mewn sawl lle a sawl cyfeiriad, cymryd y cymedr`, R`Measure the diameter with a micrometer at several places and orientations, take the mean`],
              [R`Cadw'r cerrynt yn fach / diffodd rhwng darlleniadau fel nad yw'r wifren yn cynhesu (mae $\rho$ yn dibynnu ar dymheredd)`, R`Keep the current small / switch off between readings so the wire does not heat up ($\rho$ depends on temperature)`],
              [R`Ailadrodd ac osgoi gwall sero ar y micromedr`, R`Repeat readings and allow for zero error on the micrometer`],
              [R`Plotio $R$ yn erbyn $l$: llinell syth; graddiant $= \dfrac{\rho}{A}$`, R`Plot $R$ against $l$: straight line; gradient $= \dfrac{\rho}{A}$`],
              [R`$\rho = $ graddiant $\times A$, lle $A = \dfrac{\pi d^2}{4}$; mae'r graff hefyd yn dileu effaith gwrthiant y cysylltiadau (rhyngdoriad)`, R`$\rho = $ gradient $\times A$, where $A = \dfrac{\pi d^2}{4}$; the graph also removes the effect of contact resistance (intercept)`]],
            lv: [[R`**Lefel 3 (5–6 marc):** cylched a mesuriadau cyflawn, **o leiaf dau** ffordd o leihau ansicrwydd, a'r dadansoddiad drwy raddiant graff. Disgrifiad clir, wedi'i drefnu'n rhesymegol.`, R`**Level 3 (5–6 marks):** a complete circuit and measurements, **at least two** ways of reducing uncertainty, and the analysis using a graph gradient. A clear, logically organised description.`],
              [R`**Lefel 2 (3–4 marc):** y prif fesuriadau gydag offer addas, un ffordd o leihau ansicrwydd, a rhyw ddull o gyfrifo $\rho$. Rhywfaint o strwythur.`, R`**Level 2 (3–4 marks):** the main measurements with suitable instruments, one way of reducing uncertainty, and some way of calculating $\rho$. Some structure.`],
              [R`**Lefel 1 (1–2 marc):** rhai mesuriadau perthnasol, heb ddull clir o gyfrifo $\rho$. Ychydig o strwythur.`, R`**Level 1 (1–2 marks):** some relevant measurements, without a clear way of calculating $\rho$. Little structure.`],
              [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]] },
          { l: "(b)", ty: "num", m: 2, q: [R`Graddiant graff $R$ yn erbyn $l$ y myfyriwr yw $12.5\ \Omega$ m$^{-1}$, a diamedr cymedrig y wifren yw $0.27$ mm. Cyfrifwch y gwrthedd.`, R`The gradient of the student's graph of $R$ against $l$ is $12.5\ \Omega$ m$^{-1}$, and the mean diameter of the wire is $0.27$ mm. Calculate the resistivity.`],
            a: [["gwrthedd|resistivity", 7.16e-7, 0.05e-7, "Ω m"]], ms: [same(R`$A = \pi(0.135 \times 10^{-3})^2 = 5.73 \times 10^{-8}$ m$^2$`, 1), same(R`$\rho = 12.5 \times 5.73 \times 10^{-8} = 7.2 \times 10^{-7}\ \Omega$ m`, 1)] }] },

      // ===== Q8 (6) A laser pointer =====
      { topic: "p-lasers", q: [R`Mae pwyntydd laser gwyrdd yn allyrru golau â thonfedd $532$ nm gyda phŵer allbwn o $1.0$ mW.`, R`A green laser pointer emits light of wavelength $532$ nm with an output power of $1.0$ mW.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Cyfrifwch nifer y ffotonau sy'n cael eu hallyrru bob eiliad.`, R`Calculate the number of photons emitted per second.`], a: [["ffotonau bob eiliad|photons per second", 2.67e15, 0.03e15, "s⁻¹"]],
            ms: [same(R`$E = \dfrac{hc}{\lambda} = 3.74 \times 10^{-19}$ J`, 1), same(R`$N = \dfrac{1.0 \times 10^{-3}}{3.74 \times 10^{-19}} = 2.7 \times 10^{15}$ s$^{-1}$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Rhowch **ddwy** fantais laser lled-ddargludydd o'i gymharu â laser nwy.`, R`Give **two** advantages of a semiconductor laser compared with a gas laser.`],
            ms: [[R`Bach iawn / rhad i'w gynhyrchu`, R`Very small / cheap to produce`, 1], [R`Effeithlon, yn gweithio ar foltedd isel (batri)`, R`Efficient, works at low voltage (battery)`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Esboniwch pam mae'n rhaid i laser gael ei bwmpio'n barhaus er mwyn cynhyrchu paladr di-dor.`, R`Explain why a laser must be pumped continuously to produce a continuous beam.`],
            ms: [[R`Mae allyriad ysgogol yn dod ag electronau'n ôl i'r lefel is drwy'r amser`, R`Stimulated emission keeps returning electrons to the lower level`, 1], [R`Heb bwmpio, byddai'r gwrthdroad poblogaeth yn cael ei golli`, R`Without pumping, the population inversion would be lost`, 1]] }] }
    ]
  });
})();
