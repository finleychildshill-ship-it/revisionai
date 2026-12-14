// Physics flashcards, Units 1 and 2: ten per topic. Each card is [front cy, front en, back cy, back en].
// Definitions follow the wording WJEC mark schemes expect. Welsh is a first draft: check before sharing widely.
(() => {
  const T = (id) => (window.UNITS || []).flatMap((u) => u.topics).find((t) => t.id === id);
  const C = (id, cards) => { const t = T(id); if (t) t.c = cards; };

  C("p-basic", [
    ["Y saith uned sylfaenol SI", "The seven SI base units", "kg, m, s, A, K, mol, cd", "kg, m, s, A, K, mol, cd"],
    ["Hafaliad homogenaidd", "A homogeneous equation", "Mae gan bob term yr un unedau sylfaenol. (Nid yw hyn yn profi bod yr hafaliad yn gywir.)", "Every term has the same base units. (This doesn't prove the equation is correct.)"],
    ["Sgalar a fector", "Scalar and vector", "Sgalar: maint yn unig (e.e. màs, egni). Fector: maint a chyfeiriad (e.e. grym, cyflymder).", "Scalar: size only (e.g. mass, energy). Vector: size and direction (e.g. force, velocity)."],
    ["Cydrannu grym $F$ ar ongl $\\theta$ i'r llorwedd", "Resolving a force $F$ at angle $\\theta$ to the horizontal", "Llorweddol: $F\\cos\\theta$. Fertigol: $F\\sin\\theta$.", "Horizontal: $F\\cos\\theta$. Vertical: $F\\sin\\theta$."],
    ["Dwysedd", "Density", "Màs fesul uned cyfaint: $\\rho = \\dfrac{m}{V}$, mewn kg m$^{-3}$.", "Mass per unit volume: $\\rho = \\dfrac{m}{V}$, in kg m$^{-3}$."],
    ["Moment grym", "Moment of a force", "Grym × pellter perpendicwlar o'r colyn i linell weithredu'r grym. Uned: N m.", "Force × perpendicular distance from the pivot to the force's line of action. Unit: N m."],
    ["Egwyddor momentau", "Principle of moments", "Ar gyfer corff mewn cydbwysedd, cyfanswm y momentau clocwedd am unrhyw bwynt = cyfanswm y momentau gwrthglocwedd am yr un pwynt.", "For a body in equilibrium, the sum of the clockwise moments about any point = the sum of the anticlockwise moments about the same point."],
    ["Craidd disgyrchiant", "Centre of gravity", "Y pwynt lle gellir ystyried bod holl bwysau'r corff yn gweithredu.", "The point where the whole weight of the body can be considered to act."],
    ["Dau amod cydbwysedd", "The two conditions for equilibrium", "1. Grym cydeffaith = 0 (dim cyflymiad). 2. Moment cydeffaith = 0 (dim troi).", "1. Resultant force = 0 (no acceleration). 2. Resultant moment = 0 (no turning)."],
    ["Adio dau fector", "Adding two vectors", "Eu tynnu pen-wrth-gynffon; y cydeffaith yw'r llinell o'r gynffon gyntaf i'r pen olaf (triongl fectorau).", "Draw them tip-to-tail; the resultant is the line from the first tail to the last tip (vector triangle)."]
  ]);

  C("p-kin", [
    ["Dadleoliad", "Displacement", "Y pellter mewn cyfeiriad penodol o bwynt cychwyn (fector). Uned: m.", "The distance in a given direction from a starting point (vector). Unit: m."],
    ["Cyflymder", "Velocity", "Cyfradd newid dadleoliad: $v = \\dfrac{\\Delta x}{\\Delta t}$ (fector).", "Rate of change of displacement: $v = \\dfrac{\\Delta x}{\\Delta t}$ (vector)."],
    ["Cyflymiad", "Acceleration", "Cyfradd newid cyflymder: $a = \\dfrac{\\Delta v}{\\Delta t}$, mewn m s$^{-2}$ (fector).", "Rate of change of velocity: $a = \\dfrac{\\Delta v}{\\Delta t}$, in m s$^{-2}$ (vector)."],
    ["Yr hafaliadau cyflymiad cyson (suvat)", "The constant acceleration (suvat) equations", "$v = u + at$\n$x = ut + \\tfrac{1}{2}at^2$\n$v^2 = u^2 + 2ax$\n$x = \\tfrac{1}{2}(u + v)t$", "$v = u + at$\n$x = ut + \\tfrac{1}{2}at^2$\n$v^2 = u^2 + 2ax$\n$x = \\tfrac{1}{2}(u + v)t$"],
    ["Pryd gallwch chi ddefnyddio'r hafaliadau suvat?", "When can you use the suvat equations?", "Dim ond pan mae'r cyflymiad yn gyson (e.e. cwymp rhydd heb wrthiant aer).", "Only when the acceleration is constant (e.g. free fall without air resistance)."],
    ["Graddiant ac arwynebedd graff $v$–$t$", "Gradient and area of a $v$–$t$ graph", "Graddiant = cyflymiad. Arwynebedd o dan y graff = dadleoliad.", "Gradient = acceleration. Area under the graph = displacement."],
    ["Graddiant graff dadleoliad–amser", "Gradient of a displacement–time graph", "Cyflymder (tangiad ar gyfer cyflymder ar amrantiad).", "Velocity (a tangent for instantaneous velocity)."],
    ["Mudiant taflegryn", "Projectile motion", "Mae'r mudiant llorweddol (cyflymder cyson) a'r mudiant fertigol (cyflymiad $g$ i lawr) yn annibynnol. Mae'r amser yr un fath i'r ddau.", "Horizontal motion (constant velocity) and vertical motion (acceleration $g$ downwards) are independent. The time is the same for both."],
    ["Cyflymder terfynol", "Terminal velocity", "Y cyflymder cyson pan mae'r grym llusg (gwrthiant) yn hafal i'r pwysau, felly mae'r grym cydeffaith yn sero.", "The constant velocity reached when the drag force equals the weight, so the resultant force is zero."],
    ["Pellter a dadleoliad", "Distance and displacement", "Pellter: cyfanswm hyd y llwybr (sgalar). Dadleoliad: o'r dechrau i'r diwedd mewn llinell syth, gyda chyfeiriad (fector).", "Distance: total path length (scalar). Displacement: start to finish in a straight line, with direction (vector)."]
  ]);

  C("p-dyn", [
    ["Deddf mudiant gyntaf Newton", "Newton's first law of motion", "Mae corff yn aros yn ddisymud neu'n symud â chyflymder cyson oni bai bod grym cydeffaith yn gweithredu arno.", "A body stays at rest or moves at constant velocity unless a resultant force acts on it."],
    ["Ail ddeddf mudiant Newton", "Newton's second law of motion", "Mae'r grym cydeffaith yn hafal i gyfradd newid momentwm: $F = \\dfrac{\\Delta p}{\\Delta t}$. Ar gyfer màs cyson, $F = ma$.", "The resultant force equals the rate of change of momentum: $F = \\dfrac{\\Delta p}{\\Delta t}$. For constant mass, $F = ma$."],
    ["Trydedd ddeddf mudiant Newton", "Newton's third law of motion", "Os yw corff A yn rhoi grym ar gorff B, mae B yn rhoi grym hafal a dirgroes ar A. Mae'r ddau rym o'r un math ac yn gweithredu ar gyrff gwahanol.", "If body A exerts a force on body B, B exerts an equal and opposite force on A. Both forces are the same type and act on different bodies."],
    ["Momentwm", "Momentum", "Màs × cyflymder: $p = mv$, mewn kg m s$^{-1}$ (fector).", "Mass × velocity: $p = mv$, in kg m s$^{-1}$ (vector)."],
    ["Ysgogiad", "Impulse", "Grym × amser: $F\\Delta t = \\Delta p$. Uned: N s (= kg m s$^{-1}$).", "Force × time: $F\\Delta t = \\Delta p$. Unit: N s (= kg m s$^{-1}$)."],
    ["Arwynebedd o dan graff grym–amser", "Area under a force–time graph", "Ysgogiad, sy'n hafal i'r newid mewn momentwm.", "Impulse, which equals the change in momentum."],
    ["Egwyddor cadwraeth momentwm", "Principle of conservation of momentum", "Mewn system ynysig (dim grym allanol cydeffaith), mae cyfanswm y momentwm yn aros yn gyson.", "In an isolated system (no resultant external force), the total momentum stays constant."],
    ["Gwrthdrawiad elastig", "Elastic collision", "Gwrthdrawiad lle mae cyfanswm yr egni cinetig yn cael ei gadw (yn ogystal â momentwm).", "A collision in which the total kinetic energy is conserved (as well as momentum)."],
    ["Gwrthdrawiad anelastig", "Inelastic collision", "Mae momentwm yn cael ei gadw ond mae rhywfaint o egni cinetig yn cael ei drosglwyddo i ffurfiau eraill (gwres, sain).", "Momentum is conserved but some kinetic energy is transferred to other forms (heat, sound)."],
    ["Pwysau", "Weight", "Grym disgyrchiant ar fàs: $W = mg$, gyda $g = 9.81$ N kg$^{-1}$ ger arwyneb y Ddaear.", "The gravitational force on a mass: $W = mg$, with $g = 9.81$ N kg$^{-1}$ near the Earth's surface."]
  ]);

  C("p-energy", [
    ["Gwaith a wneir", "Work done", "Grym × dadleoliad i gyfeiriad y grym: $W = Fx\\cos\\theta$. Uned: J.", "Force × displacement in the direction of the force: $W = Fx\\cos\\theta$. Unit: J."],
    ["Egwyddor cadwraeth egni", "Principle of conservation of energy", "Nid yw egni'n cael ei greu na'i ddinistrio, dim ond ei drosglwyddo o un ffurf i ffurf arall. Mae'r cyfanswm yn gyson mewn system gaeedig.", "Energy cannot be created or destroyed, only transferred from one form to another. The total is constant in a closed system."],
    ["Egni cinetig", "Kinetic energy", "$E_k = \\tfrac{1}{2}mv^2$", "$E_k = \\tfrac{1}{2}mv^2$"],
    ["Newid mewn egni potensial disgyrchiant", "Change in gravitational potential energy", "$\\Delta E_p = mg\\Delta h$ (mewn maes unffurf, ger arwyneb y Ddaear).", "$\\Delta E_p = mg\\Delta h$ (in a uniform field, near the Earth's surface)."],
    ["Pŵer", "Power", "Cyfradd gwneud gwaith neu drosglwyddo egni: $P = \\dfrac{W}{t}$. Uned: W (= J s$^{-1}$).", "The rate of doing work or transferring energy: $P = \\dfrac{W}{t}$. Unit: W (= J s$^{-1}$)."],
    ["Pŵer grym sy'n symud ar gyflymder $v$", "Power of a force moving at velocity $v$", "$P = Fv$", "$P = Fv$"],
    ["Effeithlonrwydd", "Efficiency", "$\\dfrac{\\text{egni (neu bŵer) allbwn defnyddiol}}{\\text{egni (neu bŵer) mewnbwn}} \\times 100\\%$", "$\\dfrac{\\text{useful energy (or power) output}}{\\text{energy (or power) input}} \\times 100\\%$"],
    ["Arwynebedd o dan graff grym–estyniad", "Area under a force–extension graph", "Y gwaith a wneir i ymestyn y defnydd (egni potensial elastig os yw'n elastig).", "The work done stretching the material (elastic potential energy if it's elastic)."],
    ["Egni potensial elastig sbring", "Elastic potential energy of a spring", "$E = \\tfrac{1}{2}Fx = \\tfrac{1}{2}kx^2$ (o fewn terfan Hooke).", "$E = \\tfrac{1}{2}Fx = \\tfrac{1}{2}kx^2$ (within the Hooke's law limit)."],
    ["Joule", "The joule", "Y gwaith a wneir pan mae grym o $1$ N yn symud ei bwynt gweithredu $1$ m i gyfeiriad y grym.", "The work done when a force of $1$ N moves its point of application $1$ m in the direction of the force."]
  ]);

  C("p-solids", [
    ["Deddf Hooke", "Hooke's law", "Mae'r estyniad mewn cyfrannedd union â'r tyniant, hyd at derfan cyfrannedd: $F = kx$.", "The extension is directly proportional to the tension, up to the limit of proportionality: $F = kx$."],
    ["Cysonyn sbring $k$", "Spring constant $k$", "Grym fesul uned estyniad: $k = \\dfrac{F}{x}$, mewn N m$^{-1}$. Graddiant graff $F$–$x$.", "Force per unit extension: $k = \\dfrac{F}{x}$, in N m$^{-1}$. The gradient of an $F$–$x$ graph."],
    ["Straen", "Tensile stress", "Tyniant fesul uned arwynebedd trawstoriad: $\\sigma = \\dfrac{F}{A}$, mewn Pa.", "Tension per unit cross-sectional area: $\\sigma = \\dfrac{F}{A}$, in Pa."],
    ["Straen tynnol", "Tensile strain", "Estyniad fesul uned hyd gwreiddiol: $\\varepsilon = \\dfrac{\\Delta l}{l}$ (dim unedau).", "Extension per unit original length: $\\varepsilon = \\dfrac{\\Delta l}{l}$ (no units)."],
    ["Modwlws Young", "Young modulus", "$E = \\dfrac{\\text{straen}}{\\text{straen tynnol}} = \\dfrac{Fl}{A\\Delta l}$, mewn Pa. Graddiant rhan linol graff straen–straen tynnol.", "$E = \\dfrac{\\text{tensile stress}}{\\text{tensile strain}} = \\dfrac{Fl}{A\\Delta l}$, in Pa. The gradient of the linear part of a stress–strain graph."],
    ["Terfan elastig", "Elastic limit", "Y llwyth mwyaf y gall defnydd ei gymryd a dal i ddychwelyd i'w hyd gwreiddiol pan dynnir y llwyth.", "The largest load a material can take and still return to its original length when the load is removed."],
    ["Dadffurfiad plastig", "Plastic deformation", "Dadffurfiad parhaol: nid yw'r defnydd yn dychwelyd i'w siâp gwreiddiol. Mewn metelau, mae'n cael ei achosi gan ddadleoliadau'n symud.", "Permanent deformation: the material doesn't return to its original shape. In metals it is caused by dislocations moving."],
    ["Hydwyth a brau", "Ductile and brittle", "Hydwyth: gellir ei dynnu'n wifren; dadffurfiad plastig mawr cyn torri (e.e. copr). Brau: torri heb ddadffurfiad plastig (e.e. gwydr).", "Ductile: can be drawn into a wire; large plastic deformation before breaking (e.g. copper). Brittle: breaks with no plastic deformation (e.g. glass)."],
    ["Pwynt ildio", "Yield point", "Y pwynt lle mae'r defnydd yn sydyn yn ymestyn llawer heb fawr o gynnydd yn y llwyth, wrth iddo ddechrau anffurfio'n blastig.", "The point at which the material suddenly stretches a lot with little increase in load, as it starts to deform plastically."],
    ["Egni elastig fesul uned cyfaint", "Elastic energy per unit volume", "$\\tfrac{1}{2} \\times \\text{straen} \\times \\text{straen tynnol}$ = arwynebedd o dan graff straen–straen tynnol.", "$\\tfrac{1}{2} \\times \\text{stress} \\times \\text{strain}$ = area under the stress–strain graph."]
  ]);

  C("p-stars", [
    ["Pelydrydd corff du", "Black body", "Gwrthrych sy'n amsugno'r holl belydriad electromagnetig sy'n ei daro. Mae'n allyrru sbectrwm di-dor sy'n dibynnu ar ei dymheredd yn unig.", "An object that absorbs all the electromagnetic radiation falling on it. It emits a continuous spectrum that depends only on its temperature."],
    ["Deddf dadleoliad Wien", "Wien's displacement law", "$\\lambda_{\\max} = \\dfrac{W}{T}$, lle $W = 2.90 \\times 10^{-3}$ m K. Poethaf y seren, byrraf y donfedd frig.", "$\\lambda_{\\max} = \\dfrac{W}{T}$, where $W = 2.90 \\times 10^{-3}$ m K. The hotter the star, the shorter the peak wavelength."],
    ["Deddf Stefan", "Stefan's law", "Cyfanswm pŵer corff du: $P = A\\sigma T^4$, lle $\\sigma = 5.67 \\times 10^{-8}$ W m$^{-2}$ K$^{-4}$ ac $A$ yw arwynebedd yr arwyneb.", "Total power of a black body: $P = A\\sigma T^4$, where $\\sigma = 5.67 \\times 10^{-8}$ W m$^{-2}$ K$^{-4}$ and $A$ is the surface area."],
    ["Arwynebedd arwyneb seren", "Surface area of a star", "$A = 4\\pi r^2$", "$A = 4\\pi r^2$"],
    ["Arddwysedd", "Intensity", "Pŵer fesul uned arwynebedd: $I = \\dfrac{P}{A}$, mewn W m$^{-2}$.", "Power per unit area: $I = \\dfrac{P}{A}$, in W m$^{-2}$."],
    ["Deddf sgwâr gwrthdro ar gyfer seren", "Inverse square law for a star", "$I = \\dfrac{P}{4\\pi d^2}$: dyblu'r pellter, chwarter yr arddwysedd.", "$I = \\dfrac{P}{4\\pi d^2}$: double the distance, a quarter of the intensity."],
    ["Goleuedd", "Luminosity", "Cyfanswm y pŵer sy'n cael ei allyrru gan seren, mewn W.", "The total power emitted by a star, in W."],
    ["Sbectrwm llinell amsugno", "Absorption line spectrum", "Llinellau tywyll mewn sbectrwm di-dor. Mae atomau yn haenau allanol oerach y seren yn amsugno ffotonau ag egnïon penodol, gan ddangos pa elfennau sy'n bresennol.", "Dark lines in a continuous spectrum. Atoms in the star's cooler outer layers absorb photons of particular energies, showing which elements are present."],
    ["Pam defnyddio sawl tonfedd mewn seryddiaeth?", "Why use several wavelengths in astronomy?", "Mae gwrthrychau gwahanol (neu dymereddau gwahanol) yn allyrru'n bennaf mewn rhannau gwahanol o'r sbectrwm, felly mae pob band yn datgelu gwybodaeth wahanol.", "Different objects (or temperatures) emit mainly in different parts of the spectrum, so each band reveals different information."],
    ["Lliw a thymheredd seren", "A star's colour and temperature", "Mae seren las yn boethach na seren goch, oherwydd bod ei thonfedd frig yn fyrrach (deddf Wien).", "A blue star is hotter than a red star, because its peak wavelength is shorter (Wien's law)."]
  ]);

  C("p-particles", [
    ["Leptonau", "Leptons", "Gronynnau sylfaenol nad ydynt yn teimlo'r grym cryf: yr electron, y niwtrino electron a'u gwrthronynnau.", "Fundamental particles that don't feel the strong force: the electron, the electron neutrino and their antiparticles."],
    ["Hadronau", "Hadrons", "Gronynnau wedi'u gwneud o gwarciau sy'n teimlo'r grym cryf. Baryonau: 3 cwarc. Mesonau: cwarc + gwrthgwarc.", "Particles made of quarks that feel the strong force. Baryons: 3 quarks. Mesons: a quark + an antiquark."],
    ["Gwefrau'r cwarciau u a d", "Charges of the u and d quarks", "u: $+\\tfrac{2}{3}e$. d: $-\\tfrac{1}{3}e$.", "u: $+\\tfrac{2}{3}e$. d: $-\\tfrac{1}{3}e$."],
    ["Cyfansoddiad proton a niwtron", "Quark make-up of the proton and neutron", "Proton: uud (gwefr $+1$). Niwtron: udd (gwefr $0$).", "Proton: uud (charge $+1$). Neutron: udd (charge $0$)."],
    ["Meintiau sy'n cael eu cadw ym mhob rhyngweithiad", "Quantities conserved in every interaction", "Gwefr, rhif baryon a rhif lepton (a rhif lepton electron).", "Charge, baryon number and lepton number (electron lepton number)."],
    ["Dadfeiliad beta minws ar lefel cwarciau", "Beta-minus decay at quark level", "$d \\to u + e^- + \\bar{\\nu}_e$, felly $n \\to p + e^- + \\bar{\\nu}_e$. Rhyngweithiad gwan.", "$d \\to u + e^- + \\bar{\\nu}_e$, so $n \\to p + e^- + \\bar{\\nu}_e$. Weak interaction."],
    ["Y rhyngweithiad cryf", "The strong interaction", "Yn gweithredu ar gwarciau (hadronau) yn unig, amrediad byr iawn (tua $10^{-15}$ m). Mae'n dal niwclysau at ei gilydd. Dim newid blas cwarc.", "Acts only on quarks (hadrons), very short range (about $10^{-15}$ m). It holds nuclei together. No change of quark flavour."],
    ["Y rhyngweithiad gwan", "The weak interaction", "Yr unig ryngweithiad sy'n gallu newid blas cwarc (u ↔ d). Mae niwtrinos yn rhan ohono bob tro.", "The only interaction that can change quark flavour (u ↔ d). Neutrinos are always involved."],
    ["Gwrthronyn", "Antiparticle", "Yr un màs â'r gronyn, ond gwefr (a rhif baryon / lepton) dirgroes. Mae gronyn a'i wrthronyn yn difodi gan gynhyrchu ffotonau.", "Same mass as the particle, but opposite charge (and baryon / lepton number). A particle and its antiparticle annihilate, producing photons."],
    ["Y pedwar rhyngweithiad", "The four interactions", "Cryf, electromagnetig, gwan, disgyrchiant (o'r cryfaf i'r gwannaf).", "Strong, electromagnetic, weak, gravitational (strongest to weakest)."]
  ]);

  C("p-conduct", [
    ["Cerrynt trydanol", "Electric current", "Cyfradd llif gwefr: $I = \\dfrac{\\Delta Q}{\\Delta t}$, mewn A.", "The rate of flow of charge: $I = \\dfrac{\\Delta Q}{\\Delta t}$, in A."],
    ["Y coulomb", "The coulomb", "Y wefr sy'n llifo heibio pwynt pan mae cerrynt o $1$ A yn llifo am $1$ s.", "The charge that flows past a point when a current of $1$ A flows for $1$ s."],
    ["Gwefr electron", "Charge on an electron", "$e = 1.60 \\times 10^{-19}$ C (negatif).", "$e = 1.60 \\times 10^{-19}$ C (negative)."],
    ["Yr hafaliad cerrynt ar gyfer dargludydd", "The current equation for a conductor", "$I = nAve$: $n$ = rhif-ddwysedd cludyddion gwefr, $A$ = arwynebedd trawstoriad, $v$ = cyflymder drifft, $e$ = gwefr pob cludydd.", "$I = nAve$: $n$ = number density of charge carriers, $A$ = cross-sectional area, $v$ = drift velocity, $e$ = charge on each carrier."],
    ["Cyflymder drifft", "Drift velocity", "Cyflymder cyfartalog y cludyddion gwefr ar hyd y dargludydd (llai na mm s$^{-1}$ fel arfer).", "The average speed of the charge carriers along the conductor (usually less than a mm s$^{-1}$)."],
    ["Dargludyddion, lled-ddargludyddion ac ynysyddion", "Conductors, semiconductors and insulators", "Gwahaniaeth mawr yn $n$: metelau tua $10^{28}$ m$^{-3}$, lled-ddargludyddion llawer llai, ynysyddion bron dim.", "A big difference in $n$: metals about $10^{28}$ m$^{-3}$, semiconductors much less, insulators almost none."],
    ["Gwahaniaeth potensial", "Potential difference", "Yr egni sy'n cael ei drosglwyddo o drydanol i ffurfiau eraill fesul uned gwefr: $V = \\dfrac{W}{Q}$.", "The energy transferred from electrical to other forms per unit charge: $V = \\dfrac{W}{Q}$."],
    ["Y folt", "The volt", "Mae gp o $1$ V rhwng dau bwynt pan mae $1$ J o egni'n cael ei drosglwyddo fesul $1$ C sy'n pasio rhyngddynt.", "There is a pd of $1$ V between two points when $1$ J of energy is transferred per $1$ C passing between them."],
    ["Cludyddion gwefr mewn metel", "Charge carriers in a metal", "Electronau rhydd (dadleoledig).", "Free (delocalised) electrons."],
    ["Ffurfiau'r hafaliad egni trydanol", "Forms of the electrical energy equation", "$W = QV = VIt$", "$W = QV = VIt$"]
  ]);

  C("p-resist", [
    ["Gwrthiant", "Resistance", "$R = \\dfrac{V}{I}$, mewn Ω.", "$R = \\dfrac{V}{I}$, in Ω."],
    ["Deddf Ohm", "Ohm's law", "Ar gyfer dargludydd metel ar dymheredd cyson, mae'r cerrynt mewn cyfrannedd union â'r gp.", "For a metal conductor at constant temperature, the current is directly proportional to the pd."],
    ["Gwrthedd", "Resistivity", "$\\rho = \\dfrac{RA}{l}$, mewn Ω m. Priodwedd y defnydd, nid y wifren.", "$\\rho = \\dfrac{RA}{l}$, in Ω m. A property of the material, not the wire."],
    ["Graff $I$–$V$ lamp ffilament", "$I$–$V$ graph for a filament lamp", "Cromlin sy'n gwastatáu: wrth i'r ffilament gynhesu, mae ei wrthiant yn cynyddu.", "A curve that flattens: as the filament heats up, its resistance increases."],
    ["Pam mae gwrthiant metel yn cynyddu gyda thymheredd?", "Why does a metal's resistance increase with temperature?", "Mae'r ïonau'n dirgrynu mwy, felly mae'r electronau'n gwrthdaro â nhw'n amlach.", "The ions vibrate more, so the electrons collide with them more often."],
    ["Uwchddargludydd", "Superconductor", "Defnydd sydd â gwrthiant sero o dan ei dymheredd critigol.", "A material with zero resistance below its critical temperature."],
    ["Thermistor NTC", "NTC thermistor", "Mae'r gwrthiant yn lleihau wrth i'r tymheredd gynyddu (mwy o gludyddion gwefr yn cael eu rhyddhau).", "The resistance decreases as the temperature increases (more charge carriers are released)."],
    ["Graff $I$–$V$ deuod", "$I$–$V$ graph for a diode", "Bron dim cerrynt i'r cyfeiriad gwrthdro; yn dargludo ymlaen ar ôl tua $0.6$ V (silicon).", "Almost no current in reverse; conducts forwards after about $0.6$ V (silicon)."],
    ["Pŵer trydanol", "Electrical power", "$P = IV = I^2R = \\dfrac{V^2}{R}$", "$P = IV = I^2R = \\dfrac{V^2}{R}$"],
    ["Effaith dyblu hyd a dyblu diamedr gwifren", "Effect of doubling a wire's length and diameter", "Dyblu $l$: dyblu $R$. Dyblu $d$: $A$ ×4, felly $R$ ÷4. Gyda'i gilydd: $R$ ÷2.", "Double $l$: double $R$. Double $d$: $A$ ×4, so $R$ ÷4. Together: $R$ ÷2."]
  ]);

  C("p-dc", [
    ["Deddf gyntaf Kirchhoff", "Kirchhoff's first law", "Mae cyfanswm y cerrynt sy'n mynd i mewn i gyswllt yn hafal i'r cyfanswm sy'n gadael. (Cadwraeth gwefr.)", "The total current into a junction equals the total current out. (Conservation of charge.)"],
    ["Ail ddeddf Kirchhoff", "Kirchhoff's second law", "O gwmpas unrhyw ddolen gaeedig, mae swm yr g.e.m. yn hafal i swm y gp. (Cadwraeth egni.)", "Around any closed loop, the sum of the e.m.f.s equals the sum of the pds. (Conservation of energy.)"],
    ["Gwrthyddion mewn cyfres", "Resistors in series", "$R = R_1 + R_2 + \\dots$", "$R = R_1 + R_2 + \\dots$"],
    ["Gwrthyddion mewn paralel", "Resistors in parallel", "$\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dots$ (mae'r cyfanswm yn llai na'r lleiaf).", "$\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dots$ (the total is less than the smallest)."],
    ["Rhannwr potensial", "Potential divider", "$V_{\\text{allan}} = V_{\\text{mewn}} \\times \\dfrac{R_2}{R_1 + R_2}$: mae'r gp yn rhannu yn ôl cymhareb y gwrthiannau.", "$V_{\\text{out}} = V_{\\text{in}} \\times \\dfrac{R_2}{R_1 + R_2}$: the pd divides in the ratio of the resistances."],
    ["Grym electromotif (g.e.m.)", "Electromotive force (e.m.f.)", "Yr egni sy'n cael ei drosglwyddo i egni trydanol gan y ffynhonnell fesul uned gwefr sy'n mynd drwyddi.", "The energy converted into electrical energy by the source per unit charge passing through it."],
    ["Gwrthiant mewnol", "Internal resistance", "$V = E - Ir$: mae rhywfaint o'r g.e.m. yn cael ei 'golli' y tu mewn i'r gell.", "$V = E - Ir$: some of the e.m.f. is 'lost' inside the cell."],
    ["Darganfod $E$ ac $r$ o graff $V$–$I$", "Finding $E$ and $r$ from a $V$–$I$ graph", "Rhyngdoriad $V$ = g.e.m. $E$. Graddiant = $-r$.", "$V$-intercept = e.m.f. $E$. Gradient = $-r$."],
    ["Amedr a foltmedr delfrydol", "Ideal ammeter and voltmeter", "Amedr: gwrthiant sero, mewn cyfres. Foltmedr: gwrthiant anfeidraidd, mewn paralel.", "Ammeter: zero resistance, in series. Voltmeter: infinite resistance, in parallel."],
    ["Pam mae'r gp terfynell yn gostwng wrth i'r cerrynt gynyddu?", "Why does terminal pd fall as current increases?", "Mae'r 'folteddau coll' $Ir$ yn y gwrthiant mewnol yn cynyddu.", "The 'lost volts' $Ir$ across the internal resistance increase."]
  ]);

  C("p-waves", [
    ["Ton gynyddol", "Progressive wave", "Aflonyddiad sy'n trosglwyddo egni o un lle i le arall heb drosglwyddo mater.", "A disturbance that transfers energy from one place to another without transferring matter."],
    ["Ton ardraws", "Transverse wave", "Mae'r gronynnau'n dirgrynu ar ongl sgwâr i gyfeiriad teithio'r don (e.e. golau, tonnau ar linyn).", "The particles vibrate at right angles to the wave's direction of travel (e.g. light, waves on a string)."],
    ["Ton arhydol", "Longitudinal wave", "Mae'r gronynnau'n dirgrynu'n baralel i gyfeiriad teithio'r don, gan ffurfio cywasgiadau a theneuadau (e.e. sain).", "The particles vibrate parallel to the wave's direction of travel, forming compressions and rarefactions (e.g. sound)."],
    ["Polareiddio", "Polarisation", "Cyfyngu'r dirgryniadau i un plân. Dim ond tonnau ardraws y gellir eu polareiddio.", "Restricting the vibrations to one plane. Only transverse waves can be polarised."],
    ["Tonfedd", "Wavelength", "Y pellter lleiaf rhwng dau bwynt sy'n osgiliadu mewn cydwedd (e.e. brig i frig).", "The smallest distance between two points oscillating in phase (e.g. crest to crest)."],
    ["Amledd a chyfnod", "Frequency and period", "Amledd: nifer y tonnau sy'n pasio pwynt bob eiliad (Hz). Cyfnod: amser un osgiliad. $T = \\dfrac{1}{f}$.", "Frequency: the number of waves passing a point each second (Hz). Period: the time for one oscillation. $T = \\dfrac{1}{f}$."],
    ["Osgled", "Amplitude", "Y dadleoliad mwyaf o'r safle ecwilibriwm.", "The largest displacement from the equilibrium position."],
    ["Hafaliad y don", "The wave equation", "$v = f\\lambda$", "$v = f\\lambda$"],
    ["Gwahaniaeth gwedd", "Phase difference", "Pa mor bell mae un osgiliad o flaen un arall, mewn graddau neu radianau. Un donfedd = $360°$ = $2\\pi$ rad.", "How far one oscillation is ahead of another, in degrees or radians. One wavelength = $360°$ = $2\\pi$ rad."],
    ["Mewn gwrthwedd", "In antiphase", "Gwahaniaeth gwedd o $180°$ ($\\pi$ rad): un ar frig pan mae'r llall ar gafn.", "A phase difference of $180°$ ($\\pi$ rad): one at a crest when the other is at a trough."]
  ]);

  C("p-waveprop", [
    ["Diffreithiant", "Diffraction", "Tonnau'n lledaenu wrth basio drwy fwlch neu heibio rhwystr. Mwyaf amlwg pan mae'r bwlch tua'r un maint â'r donfedd.", "Waves spreading out as they pass through a gap or past an obstacle. Most noticeable when the gap is about the same size as the wavelength."],
    ["Egwyddor arosodiad", "Principle of superposition", "Lle mae dwy don yn cwrdd, y dadleoliad cydeffaith yw swm fectorol y dadleoliadau unigol.", "Where two waves meet, the resultant displacement is the vector sum of the individual displacements."],
    ["Ffynonellau cydlynol", "Coherent sources", "Ffynonellau sydd â gwahaniaeth gwedd cyson (a'r un amledd).", "Sources with a constant phase difference (and the same frequency)."],
    ["Amodau ar gyfer ymyriant adeiladol a dinistriol", "Conditions for constructive and destructive interference", "Adeiladol: gwahaniaeth llwybr $= n\\lambda$. Dinistriol: gwahaniaeth llwybr $= (n + \\tfrac{1}{2})\\lambda$ (ar gyfer ffynonellau mewn cydwedd).", "Constructive: path difference $= n\\lambda$. Destructive: path difference $= (n + \\tfrac{1}{2})\\lambda$ (for sources in phase)."],
    ["Hafaliad holltau dwbl Young", "Young's double-slit equation", "$\\lambda = \\dfrac{ay}{D}$: $a$ = gwahaniad holltau, $y$ = gwahaniad ymylon, $D$ = pellter i'r sgrin.", "$\\lambda = \\dfrac{ay}{D}$: $a$ = slit separation, $y$ = fringe separation, $D$ = distance to the screen."],
    ["Gratin diffreithiant", "Diffraction grating", "$d\\sin\\theta = n\\lambda$, lle $d$ yw'r pellter rhwng llinellau (1 ÷ llinellau fesul metr).", "$d\\sin\\theta = n\\lambda$, where $d$ is the line spacing (1 ÷ lines per metre)."],
    ["Trefn uchaf gratin", "Highest order from a grating", "$n_{\\max}$ = y rhif cyfan sy'n llai na $\\dfrac{d}{\\lambda}$ (gan fod $\\sin\\theta \\le 1$).", "$n_{\\max}$ = the whole number below $\\dfrac{d}{\\lambda}$ (since $\\sin\\theta \\le 1$)."],
    ["Ton unfan", "Stationary wave", "Arosodiad dwy don debyg yn teithio i gyfeiriadau dirgroes. Mae'n storio egni ond nid yw'n ei drosglwyddo.", "The superposition of two similar waves travelling in opposite directions. It stores energy but doesn't transfer it."],
    ["Nodau a gwrthnodau", "Nodes and antinodes", "Nod: dim osgiliad. Gwrthnod: osgled mwyaf. Pellter rhwng nodau cyfagos $= \\dfrac{\\lambda}{2}$.", "Node: no oscillation. Antinode: maximum amplitude. Distance between adjacent nodes $= \\dfrac{\\lambda}{2}$."],
    ["Gwedd mewn ton unfan", "Phase in a stationary wave", "Mae pob pwynt rhwng dau nod cyfagos mewn cydwedd; mae pwyntiau ar ddwy ochr nod mewn gwrthwedd.", "All points between two adjacent nodes are in phase; points on either side of a node are in antiphase."]
  ]);

  C("p-refract", [
    ["Plygiant", "Refraction", "Newid cyfeiriad ton wrth iddi groesi i gyfrwng lle mae ei buanedd yn wahanol.", "A change in a wave's direction as it crosses into a medium where its speed is different."],
    ["Indecs plygiant", "Refractive index", "$n = \\dfrac{c}{v}$: buanedd golau mewn gwactod ÷ buanedd golau yn y cyfrwng.", "$n = \\dfrac{c}{v}$: speed of light in a vacuum ÷ speed of light in the medium."],
    ["Deddf Snell", "Snell's law", "$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$ (onglau wedi'u mesur o'r normal).", "$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$ (angles measured from the normal)."],
    ["Ongl gritigol", "Critical angle", "Yr ongl drawiad lle mae'r ongl blygiant yn $90°$: $\\sin c = \\dfrac{n_2}{n_1}$.", "The angle of incidence at which the angle of refraction is $90°$: $\\sin c = \\dfrac{n_2}{n_1}$."],
    ["Amodau ar gyfer adlewyrchiad mewnol cyflawn", "Conditions for total internal reflection", "1. Golau'n mynd o gyfrwng $n$ uwch i gyfrwng $n$ is. 2. Ongl drawiad yn fwy na'r ongl gritigol.", "1. Light going from a higher-$n$ medium to a lower-$n$ medium. 2. Angle of incidence greater than the critical angle."],
    ["Pwrpas y cladin mewn ffibr optegol", "Purpose of the cladding in an optical fibre", "Mae ganddo indecs plygiant is na'r craidd, felly mae adlewyrchiad mewnol cyflawn yn bosibl; mae hefyd yn diogelu'r craidd ac yn atal croes-siarad.", "It has a lower refractive index than the core, so total internal reflection is possible; it also protects the core and prevents crosstalk."],
    ["Gwasgariad amlfodd", "Multimode dispersion", "Mae pelydrau'n teithio ar lwybrau o hydoedd gwahanol drwy'r ffibr, felly mae curiad yn lledaenu mewn amser.", "Rays travel along paths of different lengths through the fibre, so a pulse spreads out in time."],
    ["Ffibr monomodd", "Monomode fibre", "Craidd tenau iawn (ychydig o μm) fel mai dim ond un llwybr sy'n bosibl, felly mae gwasgariad amlfodd yn cael ei ddileu.", "A very thin core (a few μm) so only one path is possible, which removes multimode dispersion."],
    ["Beth sy'n newid pan mae golau'n plygu?", "What changes when light refracts?", "Mae'r buanedd a'r donfedd yn newid; mae'r amledd yn aros yr un fath.", "The speed and wavelength change; the frequency stays the same."],
    ["Plygu tuag at y normal neu oddi wrtho", "Bending towards or away from the normal", "I gyfrwng mwy dwys (n uwch): tuag at y normal. I gyfrwng llai dwys: oddi wrth y normal.", "Into a denser medium (higher n): towards the normal. Into a less dense medium: away from the normal."]
  ]);

  C("p-photons", [
    ["Ffoton", "Photon", "Cwantwm (pecyn arwahanol) o egni electromagnetig.", "A quantum (discrete packet) of electromagnetic energy."],
    ["Egni ffoton", "Photon energy", "$E = hf = \\dfrac{hc}{\\lambda}$, lle $h = 6.63 \\times 10^{-34}$ J s.", "$E = hf = \\dfrac{hc}{\\lambda}$, where $h = 6.63 \\times 10^{-34}$ J s."],
    ["Yr electronfolt", "The electronvolt", "Yr egni mae electron yn ei ennill wrth symud drwy gp o $1$ V: $1$ eV $= 1.60 \\times 10^{-19}$ J.", "The energy an electron gains moving through a pd of $1$ V: $1$ eV $= 1.60 \\times 10^{-19}$ J."],
    ["Effaith ffotodrydanol", "Photoelectric effect", "Allyrru electronau o arwyneb metel pan mae pelydriad electromagnetig o amledd digon uchel yn ei daro.", "The emission of electrons from a metal surface when electromagnetic radiation of high enough frequency falls on it."],
    ["Ffwythiant gwaith $\\phi$", "Work function $\\phi$", "Yr egni lleiaf sydd ei angen i ryddhau electron o arwyneb metel.", "The minimum energy needed to release an electron from a metal surface."],
    ["Amledd trothwy", "Threshold frequency", "Yr amledd lleiaf a fydd yn rhyddhau electronau: $f_0 = \\dfrac{\\phi}{h}$.", "The minimum frequency that will release electrons: $f_0 = \\dfrac{\\phi}{h}$."],
    ["Hafaliad ffotodrydanol Einstein", "Einstein's photoelectric equation", "$hf = \\phi + E_{k\\,\\max}$", "$hf = \\phi + E_{k\\,\\max}$"],
    ["Pam nad yw arddwysedd uwch yn rhoi electronau cyflymach?", "Why doesn't higher intensity give faster electrons?", "Mae pob electron yn amsugno un ffoton. Mae arddwysedd uwch yn golygu mwy o ffotonau (mwy o electronau), nid ffotonau ag egni uwch.", "Each electron absorbs one photon. Higher intensity means more photons (more electrons), not higher-energy photons."],
    ["Tonfedd de Broglie", "de Broglie wavelength", "$\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}$: mae gan ronynnau briodweddau tonnau (e.e. diffreithiant electronau).", "$\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}$: particles have wave properties (e.g. electron diffraction)."],
    ["Sbectrwm llinell allyrru", "Emission line spectrum", "Mae electronau'n disgyn rhwng lefelau egni arwahanol, gan allyrru ffotonau ag egni $hf = E_1 - E_2$.", "Electrons drop between discrete energy levels, emitting photons with energy $hf = E_1 - E_2$."]
  ]);

  C("p-lasers", [
    ["Allyriad digymell", "Spontaneous emission", "Mae electron cynhyrfol yn disgyn i lefel is ar hap, gan allyrru ffoton mewn cyfeiriad ar hap.", "An excited electron drops to a lower level at random, emitting a photon in a random direction."],
    ["Allyriad ysgogol", "Stimulated emission", "Mae ffoton sy'n pasio yn achosi i electron cynhyrfol ddisgyn, gan allyrru ail ffoton sydd â'r un amledd, gwedd, cyfeiriad a pholareiddiad.", "A passing photon causes an excited electron to drop, emitting a second photon with the same frequency, phase, direction and polarisation."],
    ["Gwrthdroad poblogaeth", "Population inversion", "Mwy o electronau mewn lefel egni uwch na'r lefel is oddi tani. Mae ei angen er mwyn i allyriad ysgogol drechu amsugno.", "More electrons in a higher energy level than in the lower level below it. It is needed so stimulated emission beats absorption."],
    ["Pwmpio", "Pumping", "Rhoi egni i mewn (e.e. golau neu gerrynt) i godi electronau i lefelau uwch a chreu gwrthdroad poblogaeth.", "Supplying energy (e.g. light or a current) to lift electrons to higher levels and create a population inversion."],
    ["Cyflwr metasefydlog", "Metastable state", "Lefel egni lle mae electronau'n aros yn gymharol hir, felly gall gwrthdroad poblogaeth gronni yno.", "An energy level where electrons stay a relatively long time, so a population inversion can build up there."],
    ["Pam mae laser pedair lefel yn fwy effeithlon na thair lefel?", "Why is a four-level laser more efficient than a three-level one?", "Mae lefel isaf y trawsnewidiad laser bron yn wag (mae electronau'n ei gadael yn gyflym), felly mae gwrthdroad poblogaeth yn haws i'w gyflawni.", "The lower laser level is almost empty (electrons leave it quickly), so a population inversion is easier to achieve."],
    ["Rôl y drychau (y ceudod optegol)", "Role of the mirrors (the optical cavity)", "Adlewyrchu ffotonau'n ôl ac ymlaen drwy'r cyfrwng mwyhau fel bod mwy o allyriadau ysgogol. Mae un drych yn rhannol drawsyrrol i ollwng y paladr.", "Reflect photons back and forth through the gain medium so there is more stimulated emission. One mirror is partly transmitting to let the beam out."],
    ["Priodweddau golau laser", "Properties of laser light", "Monocromatig, cydlynol, paralel (gwyriad bach) ac arddwysedd uchel.", "Monochromatic, coherent, parallel (low divergence) and high intensity."],
    ["Laser lled-ddargludydd", "Semiconductor laser", "Bach, rhad ac effeithlon; mae'n cael ei bwmpio gan gerrynt. Defnyddiau: chwaraewyr DVD, cyfathrebu ffibr optegol.", "Small, cheap and efficient; pumped by a current. Uses: DVD players, fibre-optic communication."],
    ["Ystyr 'laser'", "What 'laser' stands for", "Light Amplification by Stimulated Emission of Radiation (mwyhau golau drwy allyriad ysgogol o belydriad).", "Light Amplification by Stimulated Emission of Radiation."]
  ]);
})();
