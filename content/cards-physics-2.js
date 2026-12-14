// Physics flashcards, Units 3, 4, options A–D and practical skills: ten per topic. [front cy, front en, back cy, back en].
// Welsh is a first draft: check before sharing widely.
(() => {
  const T = (id) => (window.UNITS || []).flatMap((u) => u.topics).find((t) => t.id === id);
  const C = (id, cards) => { const t = T(id); if (t) t.c = cards; };

  C("p-circ", [
    ["Y radian", "The radian", "Yr ongl a gynhelir yng nghanol cylch gan arc sydd â'r un hyd â'r radiws. $2\\pi$ rad $= 360°$.", "The angle subtended at the centre of a circle by an arc equal in length to the radius. $2\\pi$ rad $= 360°$."],
    ["Cyflymder onglaidd", "Angular velocity", "Cyfradd newid ongl: $\\omega = \\dfrac{\\Delta\\theta}{\\Delta t}$, mewn rad s$^{-1}$.", "The rate of change of angle: $\\omega = \\dfrac{\\Delta\\theta}{\\Delta t}$, in rad s$^{-1}$."],
    ["Cyswllt rhwng $v$ ac $\\omega$", "Link between $v$ and $\\omega$", "$v = \\omega r$", "$v = \\omega r$"],
    ["Cyfnod ac amledd mudiant cylchol", "Period and frequency of circular motion", "$T = \\dfrac{2\\pi}{\\omega}$ ac $f = \\dfrac{1}{T}$, felly $\\omega = 2\\pi f$.", "$T = \\dfrac{2\\pi}{\\omega}$ and $f = \\dfrac{1}{T}$, so $\\omega = 2\\pi f$."],
    ["Cyflymiad mewngyrchol", "Centripetal acceleration", "$a = \\dfrac{v^2}{r} = \\omega^2 r$, tuag at ganol y cylch.", "$a = \\dfrac{v^2}{r} = \\omega^2 r$, towards the centre of the circle."],
    ["Grym mewngyrchol", "Centripetal force", "Y grym cydeffaith tuag at y canol sydd ei angen ar gyfer mudiant cylchol: $F = \\dfrac{mv^2}{r} = m\\omega^2 r$.", "The resultant force towards the centre needed for circular motion: $F = \\dfrac{mv^2}{r} = m\\omega^2 r$."],
    ["Pam mae gwrthrych sy'n symud mewn cylch ar fuanedd cyson yn cyflymu?", "Why is an object moving in a circle at constant speed accelerating?", "Mae ei gyfeiriad yn newid drwy'r amser, felly mae ei gyflymder (fector) yn newid.", "Its direction is always changing, so its velocity (a vector) is changing."],
    ["A yw'r grym mewngyrchol yn gwneud gwaith?", "Does the centripetal force do work?", "Nac ydy. Mae'n berpendicwlar i'r mudiant, felly nid yw'r buanedd na'r egni cinetig yn newid.", "No. It is perpendicular to the motion, so the speed and kinetic energy don't change."],
    ["Beth sy'n darparu'r grym mewngyrchol?", "What provides the centripetal force?", "Grym go iawn: tyniant (pêl ar linyn), ffrithiant (car yn troi), disgyrchiant (lloeren). Nid yw'n rym ychwanegol.", "A real force: tension (ball on a string), friction (car cornering), gravity (satellite). It is not an extra force."],
    ["Màs ar linyn mewn cylch fertigol: ble mae'r tyniant fwyaf?", "Mass on a string in a vertical circle: where is the tension greatest?", "Ar y gwaelod: $T = \\dfrac{mv^2}{r} + mg$. Ar y brig: $T = \\dfrac{mv^2}{r} - mg$.", "At the bottom: $T = \\dfrac{mv^2}{r} + mg$. At the top: $T = \\dfrac{mv^2}{r} - mg$."]
  ]);

  C("p-shm", [
    ["Mudiant harmonig syml (MHS)", "Simple harmonic motion (SHM)", "Mudiant lle mae'r cyflymiad mewn cyfrannedd union â'r dadleoliad o bwynt sefydlog, ac wedi'i gyfeirio tuag at y pwynt hwnnw: $a = -\\omega^2 x$.", "Motion where the acceleration is directly proportional to the displacement from a fixed point and directed towards that point: $a = -\\omega^2 x$."],
    ["Hafaliad dadleoliad MHS", "SHM displacement equation", "$x = A\\cos(\\omega t + \\varepsilon)$, lle $\\varepsilon$ yw'r gysonyn gwedd.", "$x = A\\cos(\\omega t + \\varepsilon)$, where $\\varepsilon$ is the phase constant."],
    ["Cyflymder mwyaf mewn MHS", "Maximum velocity in SHM", "$v_{\\max} = \\omega A$, wrth basio'r safle ecwilibriwm.", "$v_{\\max} = \\omega A$, when passing the equilibrium position."],
    ["Cyflymiad mwyaf mewn MHS", "Maximum acceleration in SHM", "$a_{\\max} = \\omega^2 A$, ar y dadleoliad mwyaf.", "$a_{\\max} = \\omega^2 A$, at maximum displacement."],
    ["Cyfnod màs ar sbring", "Period of a mass on a spring", "$T = 2\\pi\\sqrt{\\dfrac{m}{k}}$", "$T = 2\\pi\\sqrt{\\dfrac{m}{k}}$"],
    ["Cyfnod pendil syml", "Period of a simple pendulum", "$T = 2\\pi\\sqrt{\\dfrac{l}{g}}$ (osgiliadau bach yn unig, llai na tua $10°$).", "$T = 2\\pi\\sqrt{\\dfrac{l}{g}}$ (small oscillations only, less than about $10°$)."],
    ["Egni mewn MHS", "Energy in SHM", "Mae egni'n cyfnewid rhwng $E_k$ ac $E_p$; mae'r cyfanswm yn gyson (heb wanychiad). $E_k$ yn fwyaf yn y canol.", "Energy swaps between $E_k$ and $E_p$; the total is constant (without damping). $E_k$ is greatest in the middle."],
    ["Gwanychiad", "Damping", "Grymoedd gwrthiannol (e.e. ffrithiant, gwrthiant aer) sy'n trosglwyddo egni o'r osgiliadur, felly mae'r osgled yn lleihau.", "Resistive forces (e.g. friction, air resistance) that transfer energy away from the oscillator, so the amplitude decreases."],
    ["Osgiliadau rhydd a gorfod", "Free and forced oscillations", "Rhydd: osgiliadu ar ei amledd naturiol ar ôl cael ei ddadleoli. Gorfod: grym cyfnodol allanol yn ei yrru ar amledd y grym hwnnw.", "Free: oscillates at its natural frequency after being displaced. Forced: an external periodic force drives it at that force's frequency."],
    ["Cyseiniant", "Resonance", "Pan mae amledd y grym gyrru yn hafal i'r amledd naturiol, mae'r osgled yn fwyaf. Mae mwy o wanychiad yn rhoi brig is a lletach.", "When the driving frequency equals the natural frequency, the amplitude is greatest. More damping gives a lower, broader peak."]
  ]);

  C("p-kinetic", [
    ["Hafaliad nwy delfrydol", "Ideal gas equation", "$pV = nRT$, lle $n$ = nifer y molau, $R = 8.31$ J mol$^{-1}$ K$^{-1}$, $T$ mewn kelvin.", "$pV = nRT$, where $n$ = number of moles, $R = 8.31$ J mol$^{-1}$ K$^{-1}$, $T$ in kelvin."],
    ["Hafaliad nwy delfrydol gyda nifer y moleciwlau", "Ideal gas equation with number of molecules", "$pV = NkT$, lle $k = 1.38 \\times 10^{-23}$ J K$^{-1}$ (cysonyn Boltzmann).", "$pV = NkT$, where $k = 1.38 \\times 10^{-23}$ J K$^{-1}$ (Boltzmann constant)."],
    ["Y mol", "The mole", "Y swm o sylwedd sy'n cynnwys $N_A = 6.02 \\times 10^{23}$ gronyn.", "The amount of substance containing $N_A = 6.02 \\times 10^{23}$ particles."],
    ["Cyswllt rhwng $k$, $R$ ac $N_A$", "Link between $k$, $R$ and $N_A$", "$k = \\dfrac{R}{N_A}$", "$k = \\dfrac{R}{N_A}$"],
    ["Rhagdybiaethau damcaniaeth ginetig", "Kinetic theory assumptions", "Nifer mawr o foleciwlau mewn mudiant ar hap; gwrthdrawiadau elastig; cyfaint y moleciwlau'n ddibwys; dim grymoedd rhwng moleciwlau ac eithrio yn ystod gwrthdrawiadau; amser gwrthdrawiad yn ddibwys.", "A large number of molecules in random motion; elastic collisions; molecules' volume negligible; no forces between molecules except during collisions; collision time negligible."],
    ["Sut mae nwy yn rhoi gwasgedd?", "How does a gas exert pressure?", "Mae moleciwlau'n gwrthdaro â'r waliau ac yn newid momentwm; mae cyfradd newid momentwm yn rhoi grym ar y wal.", "Molecules collide with the walls and change momentum; the rate of change of momentum gives a force on the wall."],
    ["Gwasgedd o ddamcaniaeth ginetig", "Pressure from kinetic theory", "$p = \\tfrac{1}{3}\\rho\\overline{c^2}$", "$p = \\tfrac{1}{3}\\rho\\overline{c^2}$"],
    ["Egni cinetig cymedrig moleciwl", "Mean kinetic energy of a molecule", "$\\tfrac{1}{2}m\\overline{c^2} = \\tfrac{3}{2}kT$: mewn cyfrannedd union â'r tymheredd absoliwt.", "$\\tfrac{1}{2}m\\overline{c^2} = \\tfrac{3}{2}kT$: directly proportional to the absolute temperature."],
    ["Sero absoliwt", "Absolute zero", "$0$ K $= -273$ °C: y tymheredd lle byddai gan nwy delfrydol egni cinetig moleciwlaidd sero.", "$0$ K $= -273$ °C: the temperature at which an ideal gas would have zero molecular kinetic energy."],
    ["Buanedd isradd sgwâr cymedrig (rms)", "Root mean square (rms) speed", "$c_{\\text{rms}} = \\sqrt{\\overline{c^2}} = \\sqrt{\\dfrac{3kT}{m}}$", "$c_{\\text{rms}} = \\sqrt{\\overline{c^2}} = \\sqrt{\\dfrac{3kT}{m}}$"]
  ]);

  C("p-thermal", [
    ["Egni mewnol", "Internal energy", "Swm egnïon cinetig a photensial ar hap holl foleciwlau system.", "The sum of the random kinetic and potential energies of all the molecules in a system."],
    ["Egni mewnol nwy delfrydol", "Internal energy of an ideal gas", "Egni cinetig yn unig (dim grymoedd rhwng moleciwlau): $U = \\tfrac{3}{2}nRT$ (nwy monatomig).", "Kinetic energy only (no forces between molecules): $U = \\tfrac{3}{2}nRT$ (monatomic gas)."],
    ["Deddf gyntaf thermodynameg", "First law of thermodynamics", "$\\Delta U = Q - W$: $Q$ = gwres i mewn i'r system, $W$ = gwaith a wneir gan y system.", "$\\Delta U = Q - W$: $Q$ = heat into the system, $W$ = work done by the system."],
    ["Gwaith a wneir gan nwy", "Work done by a gas", "$W = p\\Delta V$ (gwasgedd cyson) = arwynebedd o dan graff $p$–$V$.", "$W = p\\Delta V$ (constant pressure) = area under a $p$–$V$ graph."],
    ["Gwres", "Heat", "Egni sy'n llifo o le poethach i le oerach oherwydd gwahaniaeth tymheredd.", "Energy that flows from a hotter place to a colder place because of a temperature difference."],
    ["Cynhwysedd gwres sbesiffig", "Specific heat capacity", "Yr egni sydd ei angen i godi tymheredd $1$ kg o sylwedd $1$ K: $Q = mc\\Delta\\theta$. Uned: J kg$^{-1}$ K$^{-1}$.", "The energy needed to raise the temperature of $1$ kg of a substance by $1$ K: $Q = mc\\Delta\\theta$. Unit: J kg$^{-1}$ K$^{-1}$."],
    ["Ecwilibriwm thermol", "Thermal equilibrium", "Pan nad oes llif gwres net rhwng dau gorff, oherwydd eu bod ar yr un tymheredd.", "When there is no net heat flow between two bodies, because they are at the same temperature."],
    ["Newid isothermol", "Isothermal change", "Tymheredd cyson, felly $\\Delta U = 0$ ar gyfer nwy delfrydol a $Q = W$.", "Constant temperature, so $\\Delta U = 0$ for an ideal gas and $Q = W$."],
    ["Newid cyfaint cyson", "Constant-volume change", "Dim newid cyfaint, felly $W = 0$ ac $\\Delta U = Q$.", "No volume change, so $W = 0$ and $\\Delta U = Q$."],
    ["Cylchred gaeedig ar graff $p$–$V$", "Closed cycle on a $p$–$V$ graph", "Ar ôl cylchred lawn, $\\Delta U = 0$. Y gwaith net = yr arwynebedd y tu mewn i'r ddolen.", "After a full cycle, $\\Delta U = 0$. The net work = the area inside the loop."]
  ]);

  C("p-decay", [
    ["Gronyn alffa", "Alpha particle", "Niwclews heliwm ($^4_2$He): ïoneiddio cryf, amrediad ychydig o cm mewn aer, papur yn ei atal.", "A helium nucleus ($^4_2$He): strongly ionising, range a few cm in air, stopped by paper."],
    ["Gronyn beta minws", "Beta-minus particle", "Electron cyflym o'r niwclews: ïoneiddio cymedrol, ychydig o mm o alwminiwm yn ei atal.", "A fast electron from the nucleus: moderately ionising, stopped by a few mm of aluminium."],
    ["Pelydriad gama", "Gamma radiation", "Ffoton EM egni uchel: ïoneiddio gwan, sawl cm o blwm i'w leihau'n fawr.", "A high-energy EM photon: weakly ionising, several cm of lead to reduce it greatly."],
    ["Natur dadfeiliad ymbelydrol", "Nature of radioactive decay", "Ar hap (ni ellir rhagfynegi pa niwclews fydd yn dadfeilio nesaf) a digymell (nid yw'n cael ei effeithio gan amodau allanol).", "Random (you can't predict which nucleus decays next) and spontaneous (not affected by external conditions)."],
    ["Actifedd", "Activity", "Nifer y niwclysau sy'n dadfeilio bob eiliad: $A = \\lambda N$, mewn Bq.", "The number of nuclei decaying per second: $A = \\lambda N$, in Bq."],
    ["Cysonyn dadfeilio $\\lambda$", "Decay constant $\\lambda$", "Y tebygolrwydd y bydd niwclews unigol yn dadfeilio fesul uned amser, mewn s$^{-1}$.", "The probability that an individual nucleus will decay per unit time, in s$^{-1}$."],
    ["Hanner oes", "Half-life", "Yr amser cyfartalog i hanner y niwclysau mewn sampl ddadfeilio: $T_{1/2} = \\dfrac{\\ln 2}{\\lambda}$.", "The average time for half the nuclei in a sample to decay: $T_{1/2} = \\dfrac{\\ln 2}{\\lambda}$."],
    ["Hafaliad dadfeiliad esbonyddol", "Exponential decay equation", "$N = N_0 e^{-\\lambda t}$ ac $A = A_0 e^{-\\lambda t}$. Hefyd $N = N_0 \\left(\\tfrac{1}{2}\\right)^{t/T_{1/2}}$.", "$N = N_0 e^{-\\lambda t}$ and $A = A_0 e^{-\\lambda t}$. Also $N = N_0 \\left(\\tfrac{1}{2}\\right)^{t/T_{1/2}}$."],
    ["Pelydriad cefndir", "Background radiation", "Pelydriad sydd bob amser yn bresennol (creigiau, radon, pelydrau cosmig). Tynnwch ef o bob darlleniad.", "Radiation that is always present (rocks, radon, cosmic rays). Subtract it from every reading."],
    ["Newidiadau yn $A$ a $Z$", "Changes in $A$ and $Z$", "Alffa: $A - 4$, $Z - 2$. Beta minws: $A$ heb newid, $Z + 1$. Gama: dim newid.", "Alpha: $A - 4$, $Z - 2$. Beta-minus: $A$ unchanged, $Z + 1$. Gamma: no change."]
  ]);

  C("p-nuclear", [
    ["Diffyg màs", "Mass defect", "Y gwahaniaeth rhwng cyfanswm màs y niwcleonau ar wahân a màs y niwclews.", "The difference between the total mass of the separate nucleons and the mass of the nucleus."],
    ["Egni clymu", "Binding energy", "Yr egni sydd ei angen i wahanu niwclews yn ei niwcleonau unigol (sy'n hafal i'r egni sy'n cael ei ryddhau pan mae'n ffurfio).", "The energy needed to separate a nucleus into its individual nucleons (equal to the energy released when it forms)."],
    ["Cywerthedd màs-egni", "Mass–energy equivalence", "$E = mc^2$; $1$ u $= 931$ MeV.", "$E = mc^2$; $1$ u $= 931$ MeV."],
    ["Uned màs atomig", "Atomic mass unit", "$1$ u $= 1.66 \\times 10^{-27}$ kg ($\\tfrac{1}{12}$ o fàs atom carbon-12).", "$1$ u $= 1.66 \\times 10^{-27}$ kg ($\\tfrac{1}{12}$ of the mass of a carbon-12 atom)."],
    ["Cromlin egni clymu fesul niwcleon", "Binding energy per nucleon curve", "Brig o tua $8.8$ MeV ger haearn-56 (y niwclysau mwyaf sefydlog). Mae ymasiad yn rhyddhau egni i'r chwith o'r brig, ymholltiad i'r dde.", "A peak of about $8.8$ MeV near iron-56 (the most stable nuclei). Fusion releases energy left of the peak, fission to the right."],
    ["Ymholltiad", "Fission", "Niwclews trwm yn hollti'n ddau niwclews canolig (a niwtronau) ar ôl amsugno niwtron, gan ryddhau egni.", "A heavy nucleus splitting into two medium nuclei (and neutrons) after absorbing a neutron, releasing energy."],
    ["Ymasiad", "Fusion", "Dau niwclews ysgafn yn uno i ffurfio niwclews trymach, gan ryddhau egni.", "Two light nuclei joining to form a heavier nucleus, releasing energy."],
    ["Pam mae angen tymheredd uchel iawn ar gyfer ymasiad?", "Why does fusion need a very high temperature?", "Mae'r niwclysau'n bositif ac yn gwrthyrru. Mae angen egni cinetig mawr arnynt i ddod yn ddigon agos i'r grym cryf weithredu.", "The nuclei are positive and repel. They need a lot of kinetic energy to get close enough for the strong force to act."],
    ["Pam mae egni'n cael ei ryddhau mewn adwaith niwclear?", "Why is energy released in a nuclear reaction?", "Mae'r cynhyrchion yn fwy sefydlog (mwy o egni clymu fesul niwcleon), felly mae cyfanswm eu màs yn llai.", "The products are more stable (more binding energy per nucleon), so their total mass is less."],
    ["Adwaith cadwynol", "Chain reaction", "Mae'r niwtronau o un ymholltiad yn achosi ymholltiadau pellach. Mae angen màs critigol.", "Neutrons from one fission cause further fissions. A critical mass is needed."]
  ]);

  C("p-cap", [
    ["Cynhwysiant", "Capacitance", "Y wefr sy'n cael ei storio fesul uned gp: $C = \\dfrac{Q}{V}$.", "The charge stored per unit pd: $C = \\dfrac{Q}{V}$."],
    ["Y ffarad", "The farad", "Cynhwysiant cynhwysydd sy'n storio $1$ C pan mae gp o $1$ V ar ei draws.", "The capacitance of a capacitor that stores $1$ C when the pd across it is $1$ V."],
    ["Egni sy'n cael ei storio mewn cynhwysydd", "Energy stored in a capacitor", "$U = \\tfrac{1}{2}QV = \\tfrac{1}{2}CV^2 = \\dfrac{Q^2}{2C}$ (arwynebedd o dan graff $V$–$Q$).", "$U = \\tfrac{1}{2}QV = \\tfrac{1}{2}CV^2 = \\dfrac{Q^2}{2C}$ (area under a $V$–$Q$ graph)."],
    ["Cynhwysydd platiau paralel", "Parallel-plate capacitor", "$C = \\dfrac{\\varepsilon_0 A}{d}$ (gwactod/aer), $\\varepsilon_0 = 8.85 \\times 10^{-12}$ F m$^{-1}$.", "$C = \\dfrac{\\varepsilon_0 A}{d}$ (vacuum/air), $\\varepsilon_0 = 8.85 \\times 10^{-12}$ F m$^{-1}$."],
    ["Effaith deuelectrig", "Effect of a dielectric", "Mae'n cynyddu'r cynhwysiant: $C = \\dfrac{\\varepsilon A}{d}$ gydag $\\varepsilon > \\varepsilon_0$.", "It increases the capacitance: $C = \\dfrac{\\varepsilon A}{d}$ with $\\varepsilon > \\varepsilon_0$."],
    ["Cynwysyddion mewn paralel", "Capacitors in parallel", "$C = C_1 + C_2 + \\dots$", "$C = C_1 + C_2 + \\dots$"],
    ["Cynwysyddion mewn cyfres", "Capacitors in series", "$\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} + \\dots$ (mae gan bob un yr un wefr).", "$\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} + \\dots$ (each has the same charge)."],
    ["Cysonyn amser", "Time constant", "$RC$, mewn eiliadau: yr amser i'r wefr ddisgyn i $\\dfrac{1}{e}$ (tua $37\\%$) o'i gwerth cychwynnol wrth ddadwefru.", "$RC$, in seconds: the time for the charge to fall to $\\dfrac{1}{e}$ (about $37\\%$) of its starting value when discharging."],
    ["Hafaliad dadwefru", "Discharge equation", "$Q = Q_0 e^{-t/RC}$ (yr un siâp ar gyfer $V$ ac $I$).", "$Q = Q_0 e^{-t/RC}$ (the same shape for $V$ and $I$)."],
    ["Hafaliad gwefru", "Charging equation", "$Q = Q_0\\left(1 - e^{-t/RC}\\right)$; mae'r cerrynt yn dal i ddadfeilio: $I = I_0 e^{-t/RC}$.", "$Q = Q_0\\left(1 - e^{-t/RC}\\right)$; the current still decays: $I = I_0 e^{-t/RC}$."]
  ]);

  C("p-fields", [
    ["Deddf Coulomb", "Coulomb's law", "$F = \\dfrac{Q_1 Q_2}{4\\pi\\varepsilon_0 r^2}$ rhwng dwy wefr bwynt.", "$F = \\dfrac{Q_1 Q_2}{4\\pi\\varepsilon_0 r^2}$ between two point charges."],
    ["Cryfder maes trydanol", "Electric field strength", "Grym fesul uned gwefr bositif: $E = \\dfrac{F}{q}$, mewn N C$^{-1}$ (= V m$^{-1}$).", "Force per unit positive charge: $E = \\dfrac{F}{q}$, in N C$^{-1}$ (= V m$^{-1}$)."],
    ["Maes rhwng platiau paralel", "Field between parallel plates", "Unffurf: $E = \\dfrac{V}{d}$.", "Uniform: $E = \\dfrac{V}{d}$."],
    ["Maes gwefr bwynt", "Field of a point charge", "$E = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2}$ (rheiddiol, sgwâr gwrthdro).", "$E = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2}$ (radial, inverse square)."],
    ["Potensial trydanol", "Electric potential", "Y gwaith a wneir fesul uned gwefr bositif i ddod â gwefr o anfeidredd i'r pwynt: $V = \\dfrac{Q}{4\\pi\\varepsilon_0 r}$.", "The work done per unit positive charge bringing a charge from infinity to the point: $V = \\dfrac{Q}{4\\pi\\varepsilon_0 r}$."],
    ["Llinell gyfbotensial", "Equipotential", "Llinell neu arwyneb o botensial cyson. Dim gwaith yn cael ei wneud wrth symud ar ei hyd; mae'n berpendicwlar i linellau maes.", "A line or surface of constant potential. No work is done moving along it; it is perpendicular to field lines."],
    ["Deddf disgyrchiant Newton", "Newton's law of gravitation", "$F = \\dfrac{GMm}{r^2}$, $G = 6.67 \\times 10^{-11}$ N m$^2$ kg$^{-2}$ (atyniadol bob amser).", "$F = \\dfrac{GMm}{r^2}$, $G = 6.67 \\times 10^{-11}$ N m$^2$ kg$^{-2}$ (always attractive)."],
    ["Cryfder maes disgyrchiant", "Gravitational field strength", "Grym fesul uned màs: $g = \\dfrac{GM}{r^2}$, mewn N kg$^{-1}$.", "Force per unit mass: $g = \\dfrac{GM}{r^2}$, in N kg$^{-1}$."],
    ["Potensial disgyrchiant", "Gravitational potential", "$V_g = -\\dfrac{GM}{r}$: y gwaith a wneir fesul uned màs i ddod â màs o anfeidredd. Negatif bob amser.", "$V_g = -\\dfrac{GM}{r}$: the work done per unit mass bringing a mass from infinity. Always negative."],
    ["Graddiant graff potensial–pellter", "Gradient of a potential–distance graph", "Mae'n rhoi cryfder y maes: $E = -\\dfrac{\\Delta V}{\\Delta r}$.", "It gives the field strength: $E = -\\dfrac{\\Delta V}{\\Delta r}$."]
  ]);

  C("p-orbits", [
    ["Deddf gyntaf Kepler", "Kepler's first law", "Mae pob planed yn symud mewn elips gyda'r Haul ar un ffocws.", "Each planet moves in an ellipse with the Sun at one focus."],
    ["Ail ddeddf Kepler", "Kepler's second law", "Mae'r llinell o'r Haul i'r blaned yn ysgubo arwynebeddau hafal mewn amseroedd hafal (cyflymach yn agos at yr Haul).", "The line from the Sun to the planet sweeps out equal areas in equal times (faster near the Sun)."],
    ["Trydedd ddeddf Kepler", "Kepler's third law", "$T^2 \\propto r^3$; ar gyfer orbit cylchol, $T^2 = \\dfrac{4\\pi^2}{GM}r^3$.", "$T^2 \\propto r^3$; for a circular orbit, $T^2 = \\dfrac{4\\pi^2}{GM}r^3$."],
    ["Buanedd orbitol", "Orbital speed", "$v = \\sqrt{\\dfrac{GM}{r}}$ (disgyrchiant yn darparu'r grym mewngyrchol).", "$v = \\sqrt{\\dfrac{GM}{r}}$ (gravity provides the centripetal force)."],
    ["Buanedd dianc", "Escape speed", "$v = \\sqrt{\\dfrac{2GM}{r}}$: y buanedd lleiaf i ddianc o faes disgyrchiant heb yrru pellach.", "$v = \\sqrt{\\dfrac{2GM}{r}}$: the minimum speed to escape a gravitational field without further propulsion."],
    ["Rhuddiad Doppler", "Doppler shift", "$\\dfrac{\\Delta\\lambda}{\\lambda} = \\dfrac{v}{c}$ (ar gyfer $v \\ll c$). Rhuddiad: symud oddi wrthym.", "$\\dfrac{\\Delta\\lambda}{\\lambda} = \\dfrac{v}{c}$ (for $v \\ll c$). Redshift: moving away from us."],
    ["Deddf Hubble", "Hubble's law", "$v = H_0 D$: mae buanedd encilio galaeth mewn cyfrannedd union â'i phellter.", "$v = H_0 D$: a galaxy's recession speed is directly proportional to its distance."],
    ["Amcangyfrif oed y bydysawd", "Estimating the age of the universe", "$t \\approx \\dfrac{1}{H_0}$ ($H_0$ mewn s$^{-1}$).", "$t \\approx \\dfrac{1}{H_0}$ ($H_0$ in s$^{-1}$)."],
    ["Tystiolaeth am fater tywyll", "Evidence for dark matter", "Mae cromliniau cylchdroi galaethau'n wastad: mae sêr pell yn symud yn gyflymach nag y mae'r mater gweladwy yn ei ragfynegi.", "Galaxy rotation curves are flat: distant stars move faster than the visible matter predicts."],
    ["Dwysedd critigol y bydysawd", "Critical density of the universe", "$\\rho_c = \\dfrac{3H_0^2}{8\\pi G}$", "$\\rho_c = \\dfrac{3H_0^2}{8\\pi G}$"]
  ]);

  C("p-mag", [
    ["Grym ar ddargludydd mewn maes magnetig", "Force on a conductor in a magnetic field", "$F = BIl\\sin\\theta$; cyfeiriad gan reol llaw chwith Fleming.", "$F = BIl\\sin\\theta$; direction by Fleming's left-hand rule."],
    ["Y tesla", "The tesla", "Mae $B = 1$ T pan mae gwifren $1$ m sy'n cludo $1$ A ar ongl sgwâr i'r maes yn teimlo grym o $1$ N.", "$B = 1$ T when a $1$ m wire carrying $1$ A at right angles to the field feels a force of $1$ N."],
    ["Rheol llaw chwith Fleming", "Fleming's left-hand rule", "Bys cyntaf: Maes. Ail fys: Cerrynt (confensiynol). Bawd: Mudiant (grym).", "First finger: Field. Second finger: Current (conventional). Thumb: Motion (force)."],
    ["Grym ar wefr sy'n symud", "Force on a moving charge", "$F = Bqv\\sin\\theta$; perpendicwlar i'r cyflymder bob amser.", "$F = Bqv\\sin\\theta$; always perpendicular to the velocity."],
    ["Radiws llwybr gronyn wedi'i wefru mewn maes $B$", "Radius of a charged particle's path in a $B$ field", "$r = \\dfrac{mv}{Bq}$ (mae'r grym magnetig yn darparu'r grym mewngyrchol).", "$r = \\dfrac{mv}{Bq}$ (the magnetic force provides the centripetal force)."],
    ["Maes o amgylch gwifren hir syth", "Field around a long straight wire", "$B = \\dfrac{\\mu_0 I}{2\\pi a}$; cylchoedd consentrig (rheol gafael llaw dde).", "$B = \\dfrac{\\mu_0 I}{2\\pi a}$; concentric circles (right-hand grip rule)."],
    ["Maes y tu mewn i solenoid hir", "Field inside a long solenoid", "$B = \\mu_0 nI$, lle $n$ = troadau fesul metr. Unffurf y tu mewn.", "$B = \\mu_0 nI$, where $n$ = turns per metre. Uniform inside."],
    ["Grym rhwng dwy wifren baralel", "Force between two parallel wires", "Ceryntau i'r un cyfeiriad: atynnu. Cyfeiriadau dirgroes: gwrthyrru.", "Currents in the same direction: attract. Opposite directions: repel."],
    ["Effaith Hall", "Hall effect", "Mae gp $V_H$ yn ymddangos ar draws dargludydd sy'n cludo cerrynt mewn maes $B$: $V_H = \\dfrac{BI}{nqt}$. Mwy mewn lled-ddargludyddion ($n$ bach).", "A pd $V_H$ appears across a current-carrying conductor in a $B$ field: $V_H = \\dfrac{BI}{nqt}$. Larger in semiconductors (small $n$)."],
    ["$\\mu_0$", "$\\mu_0$", "Athreiddedd gwactod: $\\mu_0 = 4\\pi \\times 10^{-7}$ H m$^{-1}$.", "Permeability of free space: $\\mu_0 = 4\\pi \\times 10^{-7}$ H m$^{-1}$."]
  ]);

  C("p-induct", [
    ["Fflwcs magnetig", "Magnetic flux", "$\\Phi = BA\\cos\\theta$, mewn Wb ($\\theta$ = ongl rhwng $B$ a'r normal i'r arwynebedd).", "$\\Phi = BA\\cos\\theta$, in Wb ($\\theta$ = angle between $B$ and the normal to the area)."],
    ["Cysylltedd fflwcs", "Flux linkage", "$N\\Phi$: fflwcs × nifer y troadau. Uned: Wb (neu Wb-troad).", "$N\\Phi$: flux × number of turns. Unit: Wb (or Wb-turn)."],
    ["Deddf Faraday", "Faraday's law", "Mae'r g.e.m. anwythol yn hafal i gyfradd newid cysylltedd fflwcs: $E = -\\dfrac{\\Delta(N\\Phi)}{\\Delta t}$.", "The induced e.m.f. equals the rate of change of flux linkage: $E = -\\dfrac{\\Delta(N\\Phi)}{\\Delta t}$."],
    ["Deddf Lenz", "Lenz's law", "Mae cyfeiriad y cerrynt anwythol yn gwrthwynebu'r newid sy'n ei achosi.", "The direction of the induced current opposes the change that causes it."],
    ["Pam mae deddf Lenz yn wir?", "Why is Lenz's law true?", "Cadwraeth egni: pe bai'r cerrynt yn cynorthwyo'r newid, byddech chi'n cael egni am ddim.", "Conservation of energy: if the current helped the change, you would get energy for nothing."],
    ["G.e.m. mewn rhoden sy'n symud", "e.m.f. in a moving rod", "$E = Blv$ (rhoden o hyd $l$ yn symud ar fuanedd $v$ ar ongl sgwâr i $B$).", "$E = Blv$ (a rod of length $l$ moving at speed $v$ at right angles to $B$)."],
    ["Y weber", "The weber", "$1$ Wb $= 1$ T m$^2$: y fflwcs drwy $1$ m$^2$ ar ongl sgwâr i faes o $1$ T.", "$1$ Wb $= 1$ T m$^2$: the flux through $1$ m$^2$ at right angles to a $1$ T field."],
    ["G.e.m. generadur sy'n cylchdroi", "e.m.f. of a rotating generator", "$E = BAN\\omega\\sin\\omega t$; mwyaf pan mae plân y coil yn baralel i'r maes.", "$E = BAN\\omega\\sin\\omega t$; greatest when the plane of the coil is parallel to the field."],
    ["Tri ffordd o anwytho g.e.m.", "Three ways to induce an e.m.f.", "Newid $B$, newid yr arwynebedd, neu newid yr ongl rhwng y coil a'r maes.", "Change $B$, change the area, or change the angle between the coil and the field."],
    ["Graddiant graff $N\\Phi$–$t$", "Gradient of an $N\\Phi$–$t$ graph", "Maint y g.e.m. anwythol.", "The size of the induced e.m.f."]
  ]);

  C("p-optA", [
    ["Gwerth isradd sgwâr cymedrig (rms)", "Root mean square (rms) value", "Y gwerth c.u. a fyddai'n rhoi'r un pŵer cymedrig mewn gwrthydd: $V_{\\text{rms}} = \\dfrac{V_0}{\\sqrt{2}}$, $I_{\\text{rms}} = \\dfrac{I_0}{\\sqrt{2}}$.", "The d.c. value that would give the same mean power in a resistor: $V_{\\text{rms}} = \\dfrac{V_0}{\\sqrt{2}}$, $I_{\\text{rms}} = \\dfrac{I_0}{\\sqrt{2}}$."],
    ["Pŵer cymedrig mewn gwrthydd (c.e.)", "Mean power in a resistor (a.c.)", "$P = I_{\\text{rms}}V_{\\text{rms}} = \\tfrac{1}{2}I_0V_0$", "$P = I_{\\text{rms}}V_{\\text{rms}} = \\tfrac{1}{2}I_0V_0$"],
    ["Adweithedd cynhwysydd", "Reactance of a capacitor", "$X_C = \\dfrac{1}{2\\pi fC}$: lleihau wrth i'r amledd gynyddu.", "$X_C = \\dfrac{1}{2\\pi fC}$: decreases as frequency increases."],
    ["Adweithedd anwythydd", "Reactance of an inductor", "$X_L = 2\\pi fL$: cynyddu wrth i'r amledd gynyddu.", "$X_L = 2\\pi fL$: increases as frequency increases."],
    ["Gwedd mewn cylched c.e.", "Phase in an a.c. circuit", "Gwrthydd: $V$ ac $I$ mewn cydwedd. Anwythydd: $V$ ar y blaen i $I$ gan $90°$. Cynhwysydd: $V$ ar ei hôl hi gan $90°$.", "Resistor: $V$ and $I$ in phase. Inductor: $V$ leads $I$ by $90°$. Capacitor: $V$ lags by $90°$."],
    ["Rhwystriant cylched RCL cyfres", "Impedance of a series RCL circuit", "$Z = \\sqrt{R^2 + (X_L - X_C)^2}$, ac $I = \\dfrac{V}{Z}$.", "$Z = \\sqrt{R^2 + (X_L - X_C)^2}$, and $I = \\dfrac{V}{Z}$."],
    ["Amledd cyseiniant", "Resonant frequency", "$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$: lle $X_L = X_C$, felly $Z = R$ ac mae'r cerrynt fwyaf.", "$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$: where $X_L = X_C$, so $Z = R$ and the current is greatest."],
    ["Ongl wedd mewn cylched RCL", "Phase angle in an RCL circuit", "$\\tan\\phi = \\dfrac{X_L - X_C}{R}$", "$\\tan\\phi = \\dfrac{X_L - X_C}{R}$"],
    ["Ffactor Q", "Q factor", "$Q = \\dfrac{V_L}{V_R}$ ar gyseiniant: mesur o ba mor finiog yw'r brig cyseiniant. Gwrthiant llai: Q uwch.", "$Q = \\dfrac{V_L}{V_R}$ at resonance: a measure of how sharp the resonance peak is. Less resistance: higher Q."],
    ["Darllen osgilosgop", "Reading an oscilloscope", "gp = nifer y sgwariau fertigol × V/div. Cyfnod = nifer y sgwariau llorweddol × s/div, yna $f = \\dfrac{1}{T}$.", "pd = vertical squares × V/div. Period = horizontal squares × s/div, then $f = \\dfrac{1}{T}$."]
  ]);

  C("p-optB", [
    ["Cynhyrchu pelydrau X", "Producing X-rays", "Electronau cyflym yn taro targed metel (twngsten). Mae arafu (bremsstrahlung) yn rhoi sbectrwm di-dor; mae trawsnewidiadau electronau mewnol yn rhoi llinellau nodweddiadol.", "Fast electrons hit a metal (tungsten) target. Slowing down (bremsstrahlung) gives a continuous spectrum; inner electron transitions give characteristic lines."],
    ["Egni ffoton pelydr X mwyaf", "Maximum X-ray photon energy", "$hf_{\\max} = eV$, lle $V$ yw'r foltedd cyflymu.", "$hf_{\\max} = eV$, where $V$ is the accelerating voltage."],
    ["Gwanhad pelydrau X", "X-ray attenuation", "$I = I_0 e^{-\\mu x}$, lle $\\mu$ yw'r cyfernod gwanhad.", "$I = I_0 e^{-\\mu x}$, where $\\mu$ is the attenuation coefficient."],
    ["Rhwystriant acwstig", "Acoustic impedance", "$Z = \\rho c$ (dwysedd × buanedd sain).", "$Z = \\rho c$ (density × speed of sound)."],
    ["Cyfernod adlewyrchu uwchsain", "Ultrasound reflection coefficient", "$\\dfrac{I_r}{I_0} = \\left(\\dfrac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2$: gwahaniaeth mawr yn $Z$, adlewyrchiad mawr.", "$\\dfrac{I_r}{I_0} = \\left(\\dfrac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2$: big difference in $Z$, big reflection."],
    ["Pam defnyddio gel cyplu?", "Why use coupling gel?", "Mae'n cael gwared ar aer rhwng y trawsddygiadur a'r croen. Byddai bron yr holl uwchsain yn cael ei adlewyrchu wrth ffin aer–croen.", "It removes the air between the transducer and skin. Almost all the ultrasound would be reflected at an air–skin boundary."],
    ["Sgan A a sgan B", "A-scan and B-scan", "Sgan A: un llinell, dyfnder o amser yr adlais. Sgan B: llawer o linellau o wahanol onglau yn gwneud delwedd 2D.", "A-scan: one line, depth from the echo time. B-scan: many lines from different angles building a 2D image."],
    ["Uwchsain Doppler", "Doppler ultrasound", "Mesur buanedd gwaed o'r newid amledd yn yr adlais: $\\dfrac{\\Delta f}{f} = \\dfrac{2v\\cos\\theta}{c}$.", "Measures blood speed from the frequency shift of the echo: $\\dfrac{\\Delta f}{f} = \\dfrac{2v\\cos\\theta}{c}$."],
    ["Dos wedi'i amsugno a dos cywerth", "Absorbed dose and equivalent dose", "Dos wedi'i amsugno: egni fesul kg (Gy). Dos cywerth: dos wedi'i amsugno × ffactor pwysoli'r pelydriad (Sv).", "Absorbed dose: energy per kg (Gy). Equivalent dose: absorbed dose × radiation weighting factor (Sv)."],
    ["Sgan PET", "PET scan", "Olinydd sy'n allyrru positronau; mae positron ac electron yn difodi gan allyrru dau ffoton gama i gyfeiriadau dirgroes, sy'n cael eu canfod gyda'i gilydd.", "A positron-emitting tracer; a positron and electron annihilate, emitting two gamma photons in opposite directions, which are detected together."]
  ]);

  C("p-optC", [
    ["Moment inertia", "Moment of inertia", "$I = \\sum mr^2$, mewn kg m$^2$: gwrthiant gwrthrych i newid yn ei gylchdro.", "$I = \\sum mr^2$, in kg m$^2$: an object's resistance to a change in its rotation."],
    ["Trorym", "Torque", "Effaith droi grym: $\\tau = Fr = I\\alpha$, mewn N m.", "The turning effect of a force: $\\tau = Fr = I\\alpha$, in N m."],
    ["Momentwm onglaidd", "Angular momentum", "$L = I\\omega$, mewn kg m$^2$ s$^{-1}$.", "$L = I\\omega$, in kg m$^2$ s$^{-1}$."],
    ["Cadwraeth momentwm onglaidd", "Conservation of angular momentum", "Heb drorym allanol, mae $I\\omega$ yn gyson. Mae sglefriwr sy'n tynnu ei breichiau i mewn yn lleihau $I$, felly mae $\\omega$ yn cynyddu.", "With no external torque, $I\\omega$ is constant. A skater pulling her arms in reduces $I$, so $\\omega$ increases."],
    ["Egni cinetig cylchdro", "Rotational kinetic energy", "$E_k = \\tfrac{1}{2}I\\omega^2$", "$E_k = \\tfrac{1}{2}I\\omega^2$"],
    ["Cyfernod adfer", "Coefficient of restitution", "$e = \\dfrac{\\text{buanedd gwahanu}}{\\text{buanedd nesáu}}$. $e = 1$: elastig. Ar gyfer pêl wedi'i gollwng, $e = \\sqrt{\\dfrac{h_2}{h_1}}$.", "$e = \\dfrac{\\text{speed of separation}}{\\text{speed of approach}}$. $e = 1$: elastic. For a dropped ball, $e = \\sqrt{\\dfrac{h_2}{h_1}}$."],
    ["Grym llusg", "Drag force", "$F_D = \\tfrac{1}{2}\\rho C_D A v^2$: dyblu'r buanedd, pedair gwaith y llusg.", "$F_D = \\tfrac{1}{2}\\rho C_D A v^2$: double the speed, four times the drag."],
    ["Effaith Magnus", "Magnus effect", "Mae pêl sy'n troelli yn llusgo aer o'i chwmpas, gan greu gwahaniaeth gwasgedd a grym ar ongl sgwâr i'w mudiant (e.e. pêl yn gwyro).", "A spinning ball drags air around it, creating a pressure difference and a force at right angles to its motion (e.g. a ball curving)."],
    ["Pam 'dilyn drwodd' wrth daro pêl?", "Why 'follow through' when hitting a ball?", "Mae'n cynyddu amser y cyffyrddiad, felly mae'r ysgogiad $F\\Delta t$ (a newid momentwm y bêl) yn fwy.", "It increases the contact time, so the impulse $F\\Delta t$ (and the ball's change of momentum) is larger."],
    ["Sefydlogrwydd", "Stability", "Mae gwrthrych yn sefydlog os yw ei graidd disgyrchiant uwchben ei sylfaen. Sylfaen letach a chraidd disgyrchiant is: mwy sefydlog.", "An object is stable if its centre of gravity is above its base. Wider base and lower centre of gravity: more stable."]
  ]);

  C("p-optD", [
    ["Effaith tŷ gwydr", "Greenhouse effect", "Mae arwyneb y Ddaear yn allyrru isgoch; mae nwyon tŷ gwydr (CO$_2$, CH$_4$, H$_2$O) yn ei amsugno a'i ailallyrru, gan gynhesu'r atmosffer isaf.", "The Earth's surface emits infrared; greenhouse gases (CO$_2$, CH$_4$, H$_2$O) absorb and re-emit it, warming the lower atmosphere."],
    ["Effaith tŷ gwydr ychwanegol", "Enhanced greenhouse effect", "Mwy o nwyon tŷ gwydr o weithgarwch dynol (llosgi tanwyddau ffosil) yn achosi cynhesu ychwanegol.", "More greenhouse gases from human activity (burning fossil fuels) causing extra warming."],
    ["Cysonyn solar", "Solar constant", "Arddwysedd pelydriad yr Haul ar frig atmosffer y Ddaear, tua $1.37$ kW m$^{-2}$.", "The intensity of the Sun's radiation at the top of the Earth's atmosphere, about $1.37$ kW m$^{-2}$."],
    ["Pŵer tyrbin gwynt", "Power from a wind turbine", "$P = \\tfrac{1}{2}\\rho A v^3$ (uchafswm damcaniaethol, cyn effeithlonrwydd). Dyblu $v$: wyth gwaith y pŵer.", "$P = \\tfrac{1}{2}\\rho A v^3$ (theoretical maximum, before efficiency). Double $v$: eight times the power."],
    ["Pŵer trydan dŵr", "Hydroelectric power", "$P = \\rho g h \\times \\dfrac{V}{t}$: cyfradd colli egni potensial y dŵr.", "$P = \\rho g h \\times \\dfrac{V}{t}$: the rate the water loses potential energy."],
    ["Dargludiad thermol", "Thermal conduction", "$\\dfrac{\\Delta Q}{\\Delta t} = -AK\\dfrac{\\Delta\\theta}{\\Delta x}$, lle $K$ yw'r dargludedd thermol (W m$^{-1}$ K$^{-1}$).", "$\\dfrac{\\Delta Q}{\\Delta t} = -AK\\dfrac{\\Delta\\theta}{\\Delta x}$, where $K$ is the thermal conductivity (W m$^{-1}$ K$^{-1}$)."],
    ["Pam mae lefel y môr yn codi?", "Why is sea level rising?", "Ehangiad thermol y môr wrth iddo gynhesu, a rhew ar dir yn toddi (nid yw rhew sy'n arnofio'n codi'r lefel wrth doddi).", "Thermal expansion of the sea as it warms, and land ice melting (floating ice doesn't raise the level when it melts)."],
    ["Cell danwydd", "Fuel cell", "Mae'n cyfuno hydrogen ac ocsigen i gynhyrchu trydan yn uniongyrchol; dŵr yw'r unig gynnyrch.", "It combines hydrogen and oxygen to produce electricity directly; water is the only product."],
    ["Pam mae ymasiad yn anodd ar y Ddaear?", "Why is fusion hard on Earth?", "Mae angen tymereddau o tua $10^8$ K a dal y plasma (gyda meysydd magnetig mewn tokamak) yn ddigon hir.", "It needs temperatures of about $10^8$ K and confining the plasma (with magnetic fields in a tokamak) for long enough."],
    ["Effeithlonrwydd cell solar", "Efficiency of a solar cell", "$\\dfrac{\\text{pŵer trydanol allbwn}}{\\text{arddwysedd} \\times \\text{arwynebedd}} \\times 100\\%$ (tua $20\\%$ fel arfer).", "$\\dfrac{\\text{electrical power output}}{\\text{intensity} \\times \\text{area}} \\times 100\\%$ (typically about $20\\%$)."]
  ]);

  C("p-practical", [
    ["Ansicrwydd absoliwt", "Absolute uncertainty", "Yr amrediad o gwmpas gwerth lle mae'r gwerth cywir yn debygol o fod, e.e. $2.40 \\pm 0.05$ m. Yr un unedau â'r mesuriad.", "The range around a value in which the true value is likely to lie, e.g. $2.40 \\pm 0.05$ m. Same units as the measurement."],
    ["Ansicrwydd canrannol", "Percentage uncertainty", "$\\dfrac{\\text{ansicrwydd absoliwt}}{\\text{gwerth}} \\times 100\\%$", "$\\dfrac{\\text{absolute uncertainty}}{\\text{value}} \\times 100\\%$"],
    ["Cyfuno ansicrwydd: adio a thynnu", "Combining uncertainties: adding and subtracting", "Adiwch yr ansicrwydd absoliwt.", "Add the absolute uncertainties."],
    ["Cyfuno ansicrwydd: lluosi a rhannu", "Combining uncertainties: multiplying and dividing", "Adiwch yr ansicrwydd canrannol.", "Add the percentage uncertainties."],
    ["Ansicrwydd mewn pŵer", "Uncertainty in a power", "Lluoswch yr ansicrwydd canrannol gyda'r pŵer, e.e. $\\%U(d^2) = 2 \\times \\%U(d)$.", "Multiply the percentage uncertainty by the power, e.g. $\\%U(d^2) = 2 \\times \\%U(d)$."],
    ["Ansicrwydd o ddarlleniadau wedi'u hailadrodd", "Uncertainty from repeated readings", "Hanner yr amrediad: $\\dfrac{\\text{mwyaf} - \\text{lleiaf}}{2}$ (ar ôl anwybyddu canlyniadau afreolaidd).", "Half the range: $\\dfrac{\\text{max} - \\text{min}}{2}$ (after ignoring anomalous results)."],
    ["Cyfeiliornad hap a chyfeiliornad systematig", "Random and systematic error", "Hap: gwasgariad o gwmpas y gwerth cywir; lleihau drwy ailadrodd a chyfartaleddu. Systematig: pob darlleniad wedi'i symud yr un ffordd (e.e. cyfeiliornad sero); nid yw ailadrodd yn helpu.", "Random: scatter around the true value; reduced by repeating and averaging. Systematic: every reading shifted the same way (e.g. zero error); repeating doesn't help."],
    ["Manwl gywir a chywir", "Precise and accurate", "Manwl gywir: darlleniadau'n agos at ei gilydd (gwasgariad bach). Cywir: agos at y gwerth cywir.", "Precise: readings close to each other (small scatter). Accurate: close to the true value."],
    ["Ansicrwydd mewn graddiant", "Uncertainty in a gradient", "Tynnwch y llinell orau a'r llinell waethaf (mwyaf neu leiaf serth) drwy'r barrau cyfeiliornad: ansicrwydd = graddiant gorau − graddiant gwaethaf.", "Draw the best line and the worst line (steepest or shallowest) through the error bars: uncertainty = best gradient − worst gradient."],
    ["Cydraniad", "Resolution", "Y newid lleiaf y gall offeryn ei ddangos, e.e. $1$ mm ar riwl fetr, $0.01$ mm ar ficromedr.", "The smallest change an instrument can show, e.g. $1$ mm on a metre rule, $0.01$ mm on a micrometer."]
  ]);
})();
