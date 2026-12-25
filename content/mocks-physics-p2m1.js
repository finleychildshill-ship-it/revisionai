// Mock exam 1, AS Physics Unit 2 (Electricity and Light). Same format as mocks-physics.js (see the notes at its top).
// Original questions in WJEC style, not WJEC papers. 80 marks, 1 h 30 min. Topics mixed and uneven, like a real paper.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "p2-m1", subj: "physics", unit: "p2", as: true, mins: 90, kit: ["pen", "paper", "calc", "data"], total: 80, qerAt: "7(a)",
    t: ["Arholiad ffug 1: UG Uned 2, Trydan a Golau", "Mock exam 1: AS Unit 2, Electricity and Light"],
    qs: [
      // ===== Q1 (10) A heating element =====
      { topic: "p-resist", q: [R`Mae elfen wresogi wedi'i gwneud o wifren nicrom sydd â hyd $1.20$ m a diamedr $0.32$ mm. Ei gwrthiant ar ei thymheredd gweithio yw $16.0\ \Omega$.`, R`A heating element is made from nichrome wire of length $1.20$ m and diameter $0.32$ mm. Its resistance at its working temperature is $16.0\ \Omega$.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Cyfrifwch wrthedd nicrom ar y tymheredd hwn.`, R`Calculate the resistivity of nichrome at this temperature.`], a: [["gwrthedd|resistivity", 1.07e-6, 0.02e-6, "Ω m"]],
            ms: [same(R`$A = \pi(0.16 \times 10^{-3})^2 = 8.04 \times 10^{-8}$ m$^2$`, 1), same(R`$\rho = \dfrac{RA}{l} = \dfrac{16.0 \times 8.04 \times 10^{-8}}{1.20}$`, 1), same(R`$\rho = 1.07 \times 10^{-6}\ \Omega$ m`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Cyfrifwch bŵer yr elfen pan mae wedi'i chysylltu â chyflenwad $230$ V.`, R`Calculate the power of the element when it is connected to a $230$ V supply.`], a: [["pŵer|power", 3310, 20, "W"]],
            ms: [same(R`$P = \dfrac{V^2}{R} = \dfrac{230^2}{16.0}$`, 1), same(R`$P = 3.3 \times 10^3$ W`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Esboniwch, yn nhermau electronau rhydd ac ïonau'r dellten, pam mae gwrthiant metel yn cynyddu wrth i'w dymheredd gynyddu.`, R`Explain, in terms of free electrons and lattice ions, why the resistance of a metal increases as its temperature increases.`],
            ms: [[R`Mae'r ïonau'n dirgrynu ag osgled mwy ar dymheredd uwch`, R`The ions vibrate with greater amplitude at higher temperature`, 1], [R`Felly mae'r electronau rhydd yn gwrthdaro â'r ïonau'n amlach`, R`So the free electrons collide with the ions more often`, 1], [R`Mae'r cyflymder drifft cymedrig yn llai, felly llai o gerrynt am yr un gp ($R = V/I$ yn fwy)`, R`The mean drift velocity is smaller, so less current for the same pd ($R = V/I$ is larger)`, 1]] },
          { l: "(d)", ty: "text", m: 2, q: [R`Mae rhai defnyddiau'n dod yn uwchddargludyddion. Esboniwch beth yw ystyr **tymheredd critigol** uwchddargludydd, a rhowch un defnydd o uwchddargludyddion.`, R`Some materials become superconductors. Explain what is meant by the **critical temperature** of a superconductor, and give one use of superconductors.`],
            ms: [[R`Y tymheredd y mae gwrthiant y defnydd yn disgyn i sero oddi tano`, R`The temperature below which the material's resistance falls to zero`, 1], [R`E.e. electromagnetau cryf mewn sganwyr MRI / cyflymyddion gronynnau / ceblau pŵer`, R`E.g. strong electromagnets in MRI scanners / particle accelerators / power cables`, 1]] }] },

      // ===== Q2 (13) The photoelectric effect =====
      { topic: "p-photons", q: [R`Gweithffwythiant arwyneb metel yw $2.30$ eV. Mae golau â thonfedd $420$ nm yn disgyn ar yr arwyneb.`, R`The work function of a metal surface is $2.30$ eV. Light of wavelength $420$ nm falls on the surface.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Esboniwch beth yw ystyr **gweithffwythiant**.`, R`Explain what is meant by the **work function**.`],
            ms: [[R`Yr egni lleiaf sydd ei angen`, R`The minimum energy needed`, 1], [R`i dynnu electron o arwyneb y metel`, R`to remove an electron from the surface of the metal`, 1]] },
          { l: "(b)", ty: "num", m: 3, q: [R`Cyfrifwch egni cinetig mwyaf yr electronau sy'n cael eu hallyrru, mewn jouleau.`, R`Calculate the maximum kinetic energy of the emitted electrons, in joules.`], a: [["egni cinetig mwyaf|maximum kinetic energy", 1.06e-19, 0.03e-19, "J"]],
            ms: [same(R`$E = \dfrac{hc}{\lambda} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{420 \times 10^{-9}} = 4.74 \times 10^{-19}$ J`, 1), same(R`$\phi = 2.30 \times 1.60 \times 10^{-19} = 3.68 \times 10^{-19}$ J`, 1), same(R`$E_{k\,\text{max}} = 1.06 \times 10^{-19}$ J`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Cyfrifwch amledd trothwy'r metel.`, R`Calculate the threshold frequency of the metal.`], a: [["amledd trothwy|threshold frequency", 5.55e14, 0.03e14, "Hz"]],
            ms: [same(R`$f_0 = \dfrac{\phi}{h} = \dfrac{3.68 \times 10^{-19}}{6.63 \times 10^{-34}}$`, 1), same(R`$f_0 = 5.55 \times 10^{14}$ Hz`, 1)] },
          { l: "(d)", ty: "num", m: 2, q: [R`Cyfrifwch y potensial atal ar gyfer yr electronau hyn.`, R`Calculate the stopping potential for these electrons.`], a: [["potensial atal|stopping potential", 0.66, 0.02, "V"]],
            ms: [same(R`$eV_s = E_{k\,\text{max}}$`, 1), same(R`$V_s = 0.66$ V`, 1)] },
          { l: "(e)", ty: "text", m: 4, q: [R`Mae arddwysedd y golau'n cael ei ddyblu. Esboniwch, gan ddefnyddio'r model ffoton, beth sy'n digwydd i nifer yr electronau sy'n cael eu hallyrru bob eiliad ac i'w hegni cinetig mwyaf, a pham nad yw'r model ton yn gallu esbonio hyn.`, R`The intensity of the light is doubled. Explain, using the photon model, what happens to the number of electrons emitted per second and to their maximum kinetic energy, and why the wave model cannot explain this.`],
            ms: [[R`Dwywaith cymaint o ffotonau bob eiliad, felly dwywaith cymaint o electronau bob eiliad`, R`Twice as many photons per second, so twice as many electrons per second`, 1], [R`Mae egni pob ffoton yn dibynnu ar yr amledd yn unig, felly mae $E_{k\,\text{max}}$ yr un peth`, R`Each photon's energy depends only on frequency, so $E_{k\,\text{max}}$ is unchanged`, 1], [R`Un ffoton yn rhyngweithio ag un electron`, R`One photon interacts with one electron`, 1], [R`Byddai'r model ton yn rhagfynegi bod arddwysedd uwch yn rhoi egni cinetig mwy (ac allyriad ar unrhyw amledd ar ôl digon o amser)`, R`The wave model would predict that higher intensity gives more kinetic energy (and emission at any frequency after enough time)`, 1]] }] },

      // ===== Q3 (7) Polarisation =====
      { topic: "p-waves", q: [R`Mae'r cwestiwn hwn yn ymwneud â natur tonnau.`, R`This question is about the nature of waves.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Esboniwch y gwahaniaeth rhwng ton ardraws a thon arhydol.`, R`Explain the difference between a transverse wave and a longitudinal wave.`],
            ms: [[R`Ardraws: dirgryniadau'n berpendicwlar i gyfeiriad trosglwyddo egni`, R`Transverse: vibrations perpendicular to the direction of energy transfer`, 1], [R`Arhydol: dirgryniadau'n baralel i gyfeiriad trosglwyddo egni`, R`Longitudinal: vibrations parallel to the direction of energy transfer`, 1]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Mae golau'n mynd drwy ddwy ddalen Polaroid. Mae'r ail ddalen yn cael ei chylchdroi drwy $180^\circ$. Disgrifiwch sut mae arddwysedd y golau sy'n dod allan yn newid.`, R`Light passes through two Polaroid sheets. The second sheet is rotated through $180^\circ$. Describe how the intensity of the emerging light changes.`],
            ms: [[R`Mae'n lleihau o uchafswm i sero (pan mae'r echelinau ar $90^\circ$)`, R`It decreases from a maximum to zero (when the axes are at $90^\circ$)`, 1], [R`ac yna'n cynyddu'n ôl i uchafswm ar $180^\circ$`, R`and then increases back to a maximum at $180^\circ$`, 1]] },
          { l: "(c)", ty: "text", m: 3, q: [R`Mae golau sy'n cael ei adlewyrchu oddi ar wyneb dŵr wedi'i bolaru'n rhannol yn llorweddol. Esboniwch sut mae sbectol haul Polaroid yn lleihau'r llacharedd, a pham na fyddai'r un syniad yn gweithio ar gyfer sain.`, R`Light reflected from a water surface is partially polarised horizontally. Explain how Polaroid sunglasses reduce the glare, and why the same idea could not work for sound.`],
            ms: [[R`Mae echelin drawsyrru'r lensys yn fertigol`, R`The transmission axis of the lenses is vertical`, 1], [R`felly maen nhw'n amsugno'r rhan fwyaf o'r golau sydd wedi'i bolaru'n llorweddol`, R`so they absorb most of the horizontally polarised light`, 1], [R`Mae sain yn don arhydol, felly ni all gael ei pholaru`, R`Sound is a longitudinal wave, so it cannot be polarised`, 1]] }] },

      // ===== Q4 (12) Circuits =====
      { topic: "p-dc", q: [R`Mae'r cwestiwn hwn yn ymwneud â chylchedau cerrynt union.`, R`This question is about direct current circuits.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Mae batri â g.e.m. $9.0$ V a gwrthiant mewnol bach iawn wedi'i gysylltu ar draws gwrthydd $2.2\ \text{k}\Omega$ mewn cyfres â thermistor. Ar $20\ ^\circ$C, gwrthiant y thermistor yw $3.3\ \text{k}\Omega$. Cyfrifwch y cerrynt yn y gylched a'r gp ar draws y thermistor.`, R`A battery of emf $9.0$ V and very small internal resistance is connected across a $2.2\ \text{k}\Omega$ resistor in series with a thermistor. At $20\ ^\circ$C, the thermistor's resistance is $3.3\ \text{k}\Omega$. Calculate the current in the circuit and the pd across the thermistor.`],
            a: [["cerrynt|current", 1.64e-3, 0.01e-3, "A"], ["gp|pd", 5.4, 0.05, "V"]],
            ms: [same(R`$R = 2.2 + 3.3 = 5.5\ \text{k}\Omega$`, 1), same(R`$I = \dfrac{9.0}{5500} = 1.64 \times 10^{-3}$ A`, 1), same(R`$V = IR = 1.64 \times 10^{-3} \times 3300$`, 1), same(R`$V = 5.4$ V`, 1)] },
          { l: "(b)", ty: "text", m: 3, q: [R`Mae tymheredd y thermistor yn codi. Esboniwch beth sy'n digwydd i'r gp ar draws y thermistor.`, R`The temperature of the thermistor rises. Explain what happens to the pd across the thermistor.`],
            ms: [[R`Mae gwrthiant y thermistor yn lleihau`, R`The thermistor's resistance decreases`, 1], [R`Mae'n cael cyfran lai o gyfanswm y gwrthiant`, R`It has a smaller share of the total resistance`, 1], [R`felly mae'r gp ar ei draws yn lleihau (mae'r gp ar draws y gwrthydd yn cynyddu)`, R`so the pd across it decreases (the pd across the resistor increases)`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Mae batri arall, sydd â g.e.m. $E$ a gwrthiant mewnol $r$, yn cael ei gysylltu â gwrthydd $4.0\ \Omega$ ac mae'r cerrynt yn $1.50$ A. Gyda gwrthydd $10.0\ \Omega$ yn lle hwnnw, mae'r cerrynt yn $0.75$ A. Darganfyddwch $E$ ac $r$.`, R`A different battery, of emf $E$ and internal resistance $r$, is connected to a $4.0\ \Omega$ resistor and the current is $1.50$ A. With a $10.0\ \Omega$ resistor instead, the current is $0.75$ A. Find $E$ and $r$.`],
            a: [["E", 9.0, 0.05, "V"], ["r", 2.0, 0.05, "Ω"]],
            ms: [[R`$E = 1.50(4.0 + r)$ a $E = 0.75(10.0 + r)$`, R`$E = 1.50(4.0 + r)$ and $E = 0.75(10.0 + r)$`, 1], [R`$6.0 + 1.5r = 7.5 + 0.75r$, felly $r = 2.0\ \Omega$`, R`$6.0 + 1.5r = 7.5 + 0.75r$, so $r = 2.0\ \Omega$`, 1], same(R`$E = 9.0$ V`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Esboniwch, gan gyfeirio at yr arbrawf yn (c), beth yw ystyr **foltiau coll**, a pham mae'r gp terfynol yn llai pan mae'r cerrynt yn fwy.`, R`Explain, with reference to the experiment in (c), what is meant by **lost volts**, and why the terminal pd is smaller when the current is larger.`],
            ms: [[R`Foltiau coll $= Ir$: yr egni fesul uned gwefr sy'n cael ei drosglwyddo yn y gwrthiant mewnol`, R`Lost volts $= Ir$: the energy per unit charge transferred in the internal resistance`, 1], [R`$V = E - Ir$, felly mae cerrynt mwy yn rhoi mwy o foltiau coll a gp terfynol llai`, R`$V = E - Ir$, so a larger current gives more lost volts and a smaller terminal pd`, 1]] }] },

      // ===== Q5 (13) Young's slits and a grating =====
      { topic: "p-waveprop", q: [R`Mae myfyriwr yn disgleirio golau laser coch ar ddwy hollt sydd $0.50$ mm ar wahân. Mae ymylon yn ymddangos ar sgrin $2.40$ m i ffwrdd. Mae hi'n mesur bod $10$ bwlch rhwng ymylon yn rhychwantu $30.5$ mm.`, R`A student shines red laser light onto two slits $0.50$ mm apart. Fringes appear on a screen $2.40$ m away. She measures that $10$ fringe spacings span $30.5$ mm.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Esboniwch pam mae'n rhaid i'r ddwy ffynhonnell fod yn gydlynol er mwyn gweld patrwm ymyriant sefydlog.`, R`Explain why the two sources must be coherent to see a steady interference pattern.`],
            ms: [[R`Cydlynol: gwahaniaeth gwedd cyson (yr un amledd)`, R`Coherent: constant phase difference (same frequency)`, 1], [R`Fel arall byddai safleoedd yr ymylon llachar a thywyll yn newid drwy'r amser`, R`Otherwise the positions of the bright and dark fringes would keep changing`, 1]] },
          { l: "(b)", ty: "num", m: 3, q: [R`Cyfrifwch donfedd y golau.`, R`Calculate the wavelength of the light.`], a: [["tonfedd|wavelength", 635, 3, "nm"]],
            ms: [same(R`$\Delta y = 3.05$ mm`, 1), same(R`$\lambda = \dfrac{a\Delta y}{D} = \dfrac{0.50 \times 10^{-3} \times 3.05 \times 10^{-3}}{2.40}$`, 1), same(R`$\lambda = 6.35 \times 10^{-7}$ m`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Pam wnaeth y myfyriwr fesur ar draws $10$ bwlch rhwng ymylon yn hytrach nag un?`, R`Why did the student measure across $10$ fringe spacings rather than one?`],
            ms: [[R`Mae'r pellter yn fwy, felly mae'r ansicrwydd canrannol yn llai`, R`The distance is larger, so the percentage uncertainty is smaller`, 1], [R`Mae'r ansicrwydd absoliwt (e.e. $\pm 0.5$ mm) yr un peth ond yn cael ei rannu â $10$`, R`The absolute uncertainty (e.g. $\pm 0.5$ mm) is the same but is divided by $10$`, 1]] },
          { l: "(d)", ty: "num", m: 4, q: [R`Mae'r hollt ddwbl yn cael ei disodli gan gratin diffreithiant â $300$ llinell y mm. Cyfrifwch ongl yr uchafbwynt ail drefn, a'r drefn uchaf sy'n bosibl.`, R`The double slit is replaced by a diffraction grating with $300$ lines per mm. Calculate the angle of the second-order maximum, and the highest possible order.`],
            a: [["ongl|angle", 22.4, 0.2, "°"], ["trefn uchaf|highest order", 5, 0.001, ""]],
            ms: [same(R`$d = \dfrac{1}{300 \times 10^3} = 3.33 \times 10^{-6}$ m`, 1), same(R`$\sin\theta = \dfrac{2\lambda}{d}$, $\theta = 22.4^\circ$`, 1), same(R`$n_{\max} = \dfrac{d}{\lambda} = 5.2$`, 1), [R`felly $5$ (rhaid i $\sin\theta < 1$)`, R`so $5$ ($\sin\theta$ must be $< 1$)`, 1]] },
          { l: "(e)", ty: "text", m: 2, q: [R`Rhowch **ddau** reswm pam mae gratin yn rhoi mesur mwy manwl gywir o'r donfedd na'r hollt ddwbl.`, R`Give **two** reasons why a grating gives a more precise measurement of the wavelength than the double slit.`],
            ms: [[R`Mae'r uchafbwyntiau'n fwy llachar ac yn fwy miniog`, R`The maxima are brighter and sharper`, 1], [R`Mae'r onglau'n fwy, felly llai o ansicrwydd canrannol`, R`The angles are larger, so a smaller percentage uncertainty`, 1]] }] },

      // ===== Q6 (11) Optical fibres =====
      { topic: "p-refract", q: [R`Mae gan ffibr optegol amlfodd graidd ag indecs plygiant $1.48$ a chladin ag indecs plygiant $1.46$.`, R`A multimode optical fibre has a core of refractive index $1.48$ and cladding of refractive index $1.46$.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Cyfrifwch yr ongl gritigol yn y ffin rhwng y craidd a'r cladin.`, R`Calculate the critical angle at the core–cladding boundary.`], a: [["ongl gritigol|critical angle", 80.6, 0.2, "°"]],
            ms: [same(R`$\sin c = \dfrac{1.46}{1.48}$`, 1), same(R`$c = 80.6^\circ$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Rhowch **ddau** reswm pam mae gan y ffibr gladin.`, R`Give **two** reasons why the fibre has cladding.`],
            ms: [[R`Yn amddiffyn y craidd rhag crafiadau (a fyddai'n achosi i olau ddianc)`, R`Protects the core from scratches (which would let light escape)`, 1], [R`Yn atal golau rhag croesi i ffibrau cyfagos / yn lleihau gwasgariad amlfodd drwy wneud yr ongl gritigol yn fawr`, R`Stops light crossing into neighbouring fibres / reduces multimode dispersion by making the critical angle large`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Mae'r ffibr yn $2.0$ km o hyd. Cyfrifwch y gwahaniaeth amser rhwng pelydryn sy'n teithio ar hyd yr echelin a phelydryn sy'n taro'r ffin ar yr ongl gritigol bob tro.`, R`The fibre is $2.0$ km long. Calculate the time difference between a ray travelling along the axis and a ray that strikes the boundary at the critical angle every time.`],
            a: [["gwahaniaeth amser|time difference", 135, 2, "ns"]],
            ms: [same(R`$t_1 = \dfrac{nL}{c} = \dfrac{1.48 \times 2000}{3.00 \times 10^8} = 9.87\ \mu$s`, 1), same(R`$t_2 = \dfrac{t_1}{\sin c} = 10.00\ \mu$s`, 1), same(R`$\Delta t = 1.35 \times 10^{-7}$ s ($135$ ns)`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Esboniwch sut mae'r gwahaniaeth amser hwn yn cyfyngu ar gyfradd anfon data, a sut mae ffibr monomodd yn datrys y broblem.`, R`Explain how this time difference limits the rate of sending data, and how a monomode fibre solves the problem.`],
            ms: [[R`Mae pylsiau'n lledu ac yn gorgyffwrdd os ydynt yn rhy agos at ei gilydd`, R`Pulses spread out and overlap if they are too close together`, 1], [R`Mae craidd monomodd yn gul iawn, felly dim ond un llwybr sy'n bosibl (dim gwasgariad amlfodd)`, R`A monomode core is very narrow, so only one path is possible (no multimode dispersion)`, 1]] },
          { l: "(e)", ty: "num", m: 2, q: [R`Mae pelydryn yn yr aer yn taro bloc gwydr ($n = 1.50$) ar ongl drawiad o $35^\circ$. Cyfrifwch yr ongl plygiant.`, R`A ray in air strikes a glass block ($n = 1.50$) at an angle of incidence of $35^\circ$. Calculate the angle of refraction.`],
            a: [["ongl plygiant|angle of refraction", 22.5, 0.2, "°"]], ms: [same(R`$\sin r = \dfrac{\sin 35^\circ}{1.50}$`, 1), same(R`$r = 22.5^\circ$`, 1)] }] },

      // ===== Q7 (8) Lasers, with the QER =====
      { topic: "p-lasers", q: [R`Mae laserau'n cael eu defnyddio mewn darllenwyr cod bar, llawdriniaeth llygaid a chyfathrebu ffibr optegol.`, R`Lasers are used in barcode readers, eye surgery and optical fibre communication.`],
        p: [
          { l: "(a)", ty: "qer", m: 6, q: [R`Esboniwch sut mae laser yn cynhyrchu paladr o olau cydlynol. Dylech gyfeirio at wrthdroad poblogaeth, pwmpio, allyriad ysgogol a rôl y drychau.`, R`Explain how a laser produces a beam of coherent light. You should refer to population inversion, pumping, stimulated emission and the role of the mirrors.`],
            ind: [[R`Mae pwmpio (e.e. cerrynt trydanol neu olau) yn cyffroi electronau i lefelau egni uwch`, R`Pumping (e.g. an electric current or light) excites electrons to higher energy levels`],
              [R`Mae electronau'n disgyn i lefel fetasefydlog lle maen nhw'n aros am amser cymharol hir`, R`Electrons drop to a metastable level where they stay for a relatively long time`],
              [R`Gwrthdroad poblogaeth: mwy o electronau yn y lefel uwch nag yn y lefel is`, R`Population inversion: more electrons in the upper level than in the lower level`],
              [R`Mae ffoton sy'n pasio yn achosi allyriad ysgogol: ffoton arall â'r un egni, gwedd a chyfeiriad`, R`A passing photon causes stimulated emission: another photon with the same energy, phase and direction`],
              [R`Heb wrthdroad poblogaeth, byddai mwy o ffotonau'n cael eu hamsugno nag sy'n cael eu hallyrru`, R`Without population inversion, more photons would be absorbed than emitted`],
              [R`Mae drychau ar y ddau ben yn adlewyrchu ffotonau'n ôl ac ymlaen, gan achosi mwy o allyriad ysgogol (mwyhau)`, R`Mirrors at both ends reflect photons back and forth, causing more stimulated emission (amplification)`],
              [R`Mae un drych yn adlewyrchu'n rhannol, gan adael i ran o'r golau ddod allan fel y paladr`, R`One mirror is partially reflecting, letting some of the light out as the beam`]],
            lv: [[R`**Lefel 3 (5–6 marc):** esboniad cyflawn sy'n cysylltu pwmpio, lefel fetasefydlog, gwrthdroad poblogaeth, allyriad ysgogol (yr un wedd) **a** rôl y ddau ddrych. Esboniad clir, wedi'i drefnu'n rhesymegol.`, R`**Level 3 (5–6 marks):** a complete explanation linking pumping, the metastable level, population inversion, stimulated emission (same phase) **and** the role of both mirrors. A clear, logically organised explanation.`],
              [R`**Lefel 2 (3–4 marc):** y rhan fwyaf o'r syniadau, ond gyda bylchau yn y cysylltiadau rhyngddynt. Rhywfaint o strwythur.`, R`**Level 2 (3–4 marks):** most of the ideas, but with gaps in the links between them. Some structure.`],
              [R`**Lefel 1 (1–2 marc):** un neu ddau syniad cywir, e.e. mae electronau'n cael eu cyffroi ac yn allyrru ffotonau. Ychydig o strwythur.`, R`**Level 1 (1–2 marks):** one or two correct ideas, e.g. electrons are excited and emit photons. Little structure.`],
              [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Esboniwch pam mae'n haws cael gwrthdroad poblogaeth mewn system pedair lefel nag mewn system tair lefel.`, R`Explain why it is easier to achieve a population inversion in a four-level system than in a three-level system.`],
            ms: [[R`Mewn system pedair lefel, nid y lefel is yw'r lefel ddaear, ac mae'n gwagio'n gyflym`, R`In a four-level system, the lower level is not the ground state, and it empties quickly`, 1], [R`Felly does dim angen pwmpio dros hanner yr holl electronau i gael gwrthdroad`, R`So there is no need to pump over half of all the electrons to get an inversion`, 1]] }] },

      // ===== Q8 (6) Stationary waves on a string =====
      { topic: "p-waveprop", q: [R`Mae tant gitâr yn $0.65$ m o hyd rhwng ei ddau ben sefydlog. Amledd ei harmonig cyntaf (sylfaenol) yw $196$ Hz.`, R`A guitar string is $0.65$ m long between its two fixed ends. The frequency of its first harmonic (fundamental) is $196$ Hz.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Esboniwch sut mae ton sefydlog yn ffurfio ar y tant.`, R`Explain how a stationary wave forms on the string.`],
            ms: [[R`Mae tonnau'n teithio ar hyd y tant ac yn cael eu hadlewyrchu wrth y pennau sefydlog`, R`Waves travel along the string and are reflected at the fixed ends`, 1], [R`Mae'r tonnau sy'n teithio i gyfeiriadau dirgroes (yr un amledd ac osgled) yn arosod`, R`The waves travelling in opposite directions (same frequency and amplitude) superpose`, 1], [R`Nodau lle maen nhw'n canslo bob amser (wrth y pennau); gwrthnodau lle mae'r osgled yn fwyaf`, R`Nodes where they always cancel (at the ends); antinodes where the amplitude is greatest`, 1]] },
          { l: "(b)", ty: "num", m: 2, q: [R`Cyfrifwch fuanedd tonnau ar y tant.`, R`Calculate the speed of waves on the string.`], a: [["buanedd|speed", 255, 1, "m s⁻¹"]],
            ms: [same(R`$\lambda = 2 \times 0.65 = 1.30$ m`, 1), same(R`$v = f\lambda = 196 \times 1.30 = 255$ m s$^{-1}$`, 1)] },
          { l: "(c)", ty: "num", m: 1, q: [R`Ysgrifennwch amledd y trydydd harmonig.`, R`Write down the frequency of the third harmonic.`], a: [["amledd|frequency", 588, 0.5, "Hz"]],
            ms: [same(R`$3 \times 196 = 588$ Hz`, 1)] }] }
    ]
  });
})();
