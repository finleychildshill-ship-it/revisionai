// WJEC GCSE Physics (Wales), Unit 1: Electricity, Energy and Waves. Written exam, 1 h 45 min, 80 marks, Higher and Foundation tiers.
// Original questions in WJEC style. Topic ids start "gp-" so they never clash with A level ids. g = 10 N/kg at GCSE.
// Format as in gcse-u1.js, plus c = flashcards [front cy, front en, back cy, back en]. Labels use "quantity / unit" like the A level physics files.
(() => {
  const R = String.raw;
  // num question: answers a = [[label, value, tol?]]; mc question: options o, first option correct (k = 0).
  const Qn = (id, m, q, a, h, s) => ({ id, m, q, a, h, s });
  const Qm = (id, m, q, o, h, s) => ({ id, m, q, o, k: 0, h, s });
  (window.UNITS = window.UNITS || []).push({
    id: "gp1", subj: "physics", gcse: true,
    cy: "Uned 1: Trydan, Egni a Thonnau", en: "Unit 1: Electricity, Energy and Waves",
    short: { cy: "Uned 1", en: "Unit 1" }, colour: "#18737a",
    topics: [
      {
        id: "gp-circuits", cy: "Cylchedau trydanol", en: "Electric circuits",
        n: [
          [R`**Cyfres:** yr un cerrynt ym mhob man; mae'r foltedd yn rhannu rhwng y cydrannau. **Paralel:** yr un foltedd ar draws pob cangen; mae'r cerrynt yn rhannu rhwng y canghennau.`, R`**Series:** the same current everywhere; the voltage is shared between the components. **Parallel:** the same voltage across each branch; the current is shared between the branches.`],
          [R`**Foltedd $=$ cerrynt $\times$ gwrthiant:** $V = IR$. Amedr mewn **cyfres** (mesur cerrynt, A); foltmedr mewn **paralel** (mesur foltedd, V).`, R`**Voltage $=$ current $\times$ resistance:** $V = IR$. Ammeter in **series** (measures current, A); voltmeter in **parallel** (measures voltage, V).`],
          [R`**Gwrthiant cyfan:** cyfres $R = R_1 + R_2$; paralel $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$. Mae ychwanegu gwrthydd mewn paralel yn **lleihau** y gwrthiant cyfan.`, R`**Total resistance:** series $R = R_1 + R_2$; parallel $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$. Adding a resistor in parallel **lowers** the total resistance.`],
          [R`**Pŵer:** $P = VI = I^2R$, ac egni $E = Pt$. **Graffiau $I$–$V$:** gwrthydd sefydlog yn llinell syth drwy'r tarddbwynt; lamp ffilament yn crymu (gwrthiant yn codi wrth iddi gynhesu); deuod yn dargludo un ffordd yn unig. Mae gwrthiant thermistor NTC yn **gostwng** wrth gynhesu, a gwrthiant LDR yn **gostwng** mewn golau llachar.`, R`**Power:** $P = VI = I^2R$, and energy $E = Pt$. **$I$–$V$ graphs:** a fixed resistor is a straight line through the origin; a filament lamp curves (resistance rises as it heats up); a diode conducts one way only. An NTC thermistor's resistance **falls** as it warms, and an LDR's resistance **falls** in bright light.`]
        ],
        q: [
          Qn("gpq-cir-1", 1, [R`Mae cerrynt o $0.4$ A mewn gwrthydd $15\ \Omega$. Cyfrifwch y foltedd ar ei draws.`, R`A current of $0.4$ A flows in a $15\ \Omega$ resistor. Calculate the voltage across it.`], [["$V$ / V", 6]],
            [R`$V = IR$`, R`$V = IR$`], [[R`$V = 0.4 \times 15 = 6$ V`], [R`$V = 0.4 \times 15 = 6$ V`]]),
          Qn("gpq-cir-2", 1, [R`Mae gwrthyddion $12\ \Omega$ a $18\ \Omega$ mewn cyfres. Beth yw'r gwrthiant cyfan?`, R`Resistors of $12\ \Omega$ and $18\ \Omega$ are in series. What is the total resistance?`], [["$R$ / Ω", 30]],
            [R`Mewn cyfres, adiwch y gwrthiannau.`, R`In series, add the resistances.`], [[R`$12 + 18 = 30\ \Omega$`], [R`$12 + 18 = 30\ \Omega$`]]),
          Qn("gpq-cir-3", 2, [R`Mae gwrthyddion $6\ \Omega$ a $3\ \Omega$ mewn paralel. Cyfrifwch y gwrthiant cyfan.`, R`Resistors of $6\ \Omega$ and $3\ \Omega$ are in parallel. Calculate the total resistance.`], [["$R$ / Ω", 2]],
            [R`$\dfrac1R = \dfrac16 + \dfrac13$`, R`$\dfrac1R = \dfrac16 + \dfrac13$`], [[R`$\dfrac1R = \dfrac16 + \dfrac26 = \dfrac36$`, R`$R = 2\ \Omega$`], [R`$\dfrac1R = \dfrac16 + \dfrac26 = \dfrac36$`, R`$R = 2\ \Omega$`]]),
          Qn("gpq-cir-4", 2, [R`Mae cerrynt o $2$ A mewn gwrthydd $12\ \Omega$. Cyfrifwch y pŵer.`, R`A current of $2$ A flows in a $12\ \Omega$ resistor. Calculate the power.`], [["$P$ / W", 48]],
            [R`$P = I^2R$`, R`$P = I^2R$`], [[R`$P = 2^2 \times 12$`, R`$= 48$ W`], [R`$P = 2^2 \times 12$`, R`$= 48$ W`]]),
          Qm("gpq-cir-5", 1, [R`Mae tymheredd thermistor NTC yn codi. Beth sy'n digwydd i'w wrthiant?`, R`The temperature of an NTC thermistor rises. What happens to its resistance?`], [[R`Mae'n gostwng`, R`It falls`], [R`Mae'n codi`, R`It rises`], [R`Mae'n aros yr un fath`, R`It stays the same`]],
            [R`Ystyr NTC yw "cyfernod tymheredd negatif".`, R`NTC means "negative temperature coefficient".`], [[R`Mae gwrthiant thermistor NTC yn gostwng wrth iddo gynhesu.`], [R`An NTC thermistor's resistance falls as it warms up.`]]),
          Qn("gpq-cir-6", 2, [R`Mae bwlb $60$ W ymlaen am $2$ funud. Faint o egni mae'n ei drosglwyddo?`, R`A $60$ W bulb is on for $2$ minutes. How much energy does it transfer?`], [["$E$ / J", 7200]],
            [R`$E = Pt$, gydag amser mewn eiliadau.`, R`$E = Pt$, with time in seconds.`], [[R`$t = 120$ s`, R`$E = 60 \times 120 = 7200$ J`], [R`$t = 120$ s`, R`$E = 60 \times 120 = 7200$ J`]])
        ],
        c: [
          ["Cerrynt mewn cylched gyfres", "Current in a series circuit", "Yr un fath ym mhob man yn y gylched.", "The same everywhere in the circuit."],
          ["Foltedd mewn cylched baralel", "Voltage in a parallel circuit", "Yr un fath ar draws pob cangen.", "The same across each branch."],
          ["Ble mae amedr yn mynd?", "Where does an ammeter go?", "Mewn cyfres â'r gydran.", "In series with the component."],
          ["Ble mae foltmedr yn mynd?", "Where does a voltmeter go?", "Mewn paralel â'r gydran.", "In parallel with the component."],
          ["Hafaliad gwrthiant", "Resistance equation", "$V = IR$ (foltedd $=$ cerrynt $\\times$ gwrthiant)", "$V = IR$ (voltage $=$ current $\\times$ resistance)"],
          ["Graff $I$–$V$ lamp ffilament", "$I$–$V$ graph of a filament lamp", "Cromlin: mae'r gwrthiant yn codi wrth i'r ffilament gynhesu.", "A curve: the resistance rises as the filament heats up."],
          ["Deuod", "Diode", "Mae'n gadael i gerrynt lifo un ffordd yn unig.", "It lets current flow one way only."],
          ["LDR mewn golau llachar", "LDR in bright light", "Gwrthiant isel.", "Low resistance."]
        ]
      },
      {
        id: "gp-generate", cy: "Cynhyrchu trydan", en: "Generating electricity",
        n: [
          [R`**Gorsaf bŵer tanwydd:** llosgi tanwydd $\to$ berwi dŵr $\to$ ager yn troi **tyrbin** $\to$ tyrbin yn troi **generadur** $\to$ trydan. Mae'r un egwyddor gan orsaf niwclear (gwres o ymholltiad).`, R`**Fuel-based power station:** burn fuel $\to$ boil water $\to$ steam turns a **turbine** $\to$ the turbine turns a **generator** $\to$ electricity. A nuclear station works the same way (heat from fission).`],
          [R`**Adnewyddadwy** (gwynt, solar, trydan dŵr, llanw, tonnau, biomas): ni fydd yn rhedeg allan, dim CO$_2$ wrth gynhyrchu, ond yn aml yn llai dibynadwy. **Anadnewyddadwy** (glo, olew, nwy, niwclear): dibynadwy, ond bydd yn rhedeg allan; mae tanwyddau ffosil yn rhyddhau CO$_2$.`, R`**Renewable** (wind, solar, hydroelectric, tidal, wave, biomass): won't run out, no CO$_2$ while generating, but often less reliable. **Non-renewable** (coal, oil, gas, nuclear): reliable, but will run out; fossil fuels release CO$_2$.`],
          [R`**Effeithlonrwydd** $= \dfrac{\text{egni (neu bŵer) defnyddiol allan}}{\text{egni (neu bŵer) i mewn}} \times 100\%$. Mewn **diagram Sankey**, mae lled pob saeth yn dangos faint o egni.`, R`**Efficiency** $= \dfrac{\text{useful energy (or power) out}}{\text{energy (or power) in}} \times 100\%$. In a **Sankey diagram**, the width of each arrow shows the amount of energy.`],
          [R`**Y Grid Cenedlaethol:** newidydd **codi** yn codi'r foltedd i'w drawsyrru, felly mae'r cerrynt yn **isel** ac mae llai o egni yn cael ei golli fel gwres yn y ceblau. Newidydd **gostwng** yn gostwng y foltedd i $230$ V yn ddiogel ar gyfer cartrefi.`, R`**The National Grid:** a **step-up** transformer raises the voltage for transmission, so the current is **low** and less energy is lost as heat in the cables. A **step-down** transformer lowers the voltage to a safe $230$ V for homes.`]
        ],
        q: [
          Qn("gpq-gen-1", 1, [R`Mae dyfais yn derbyn $500$ J o egni ac yn rhoi $175$ J o egni defnyddiol. Cyfrifwch ei heffeithlonrwydd.`, R`A device takes in $500$ J of energy and gives out $175$ J of useful energy. Calculate its efficiency.`], [["effeithlonrwydd / %|efficiency / %", 35]],
            [R`Defnyddiol $\div$ i mewn $\times 100$`, R`Useful $\div$ in $\times 100$`], [[R`$\dfrac{175}{500} \times 100 = 35\%$`], [R`$\dfrac{175}{500} \times 100 = 35\%$`]]),
          Qn("gpq-gen-2", 2, [R`Mae gorsaf bŵer yn defnyddio $2000$ MW o bŵer tanwydd ac mae ei heffeithlonrwydd yn $38\%$. Faint o bŵer trydanol mae'n ei gynhyrchu?`, R`A power station uses $2000$ MW of fuel power and its efficiency is $38\%$. How much electrical power does it produce?`], [["$P$ / MW", 760]],
            [R`Pŵer defnyddiol $=$ effeithlonrwydd $\times$ pŵer i mewn`, R`Useful power $=$ efficiency $\times$ power in`], [[R`$0.38 \times 2000$`, R`$= 760$ MW`], [R`$0.38 \times 2000$`, R`$= 760$ MW`]]),
          Qn("gpq-gen-3", 2, [R`Mae diagram Sankey yn dangos $800$ J yn mynd i mewn a $600$ J yn cael eu gwastraffu. Cyfrifwch yr effeithlonrwydd.`, R`A Sankey diagram shows $800$ J going in and $600$ J wasted. Calculate the efficiency.`], [["effeithlonrwydd / %|efficiency / %", 25]],
            [R`Egni defnyddiol $=$ i mewn $-$ wedi'i wastraffu`, R`Useful energy $=$ in $-$ wasted`], [[R`$800 - 600 = 200$ J`, R`$\dfrac{200}{800} \times 100 = 25\%$`], [R`$800 - 600 = 200$ J`, R`$\dfrac{200}{800} \times 100 = 25\%$`]]),
          Qm("gpq-gen-4", 1, [R`Pam mae'r Grid Cenedlaethol yn trawsyrru trydan ar foltedd uchel iawn?`, R`Why does the National Grid transmit electricity at a very high voltage?`], [[R`Mae'r cerrynt yn isel, felly mae llai o egni yn cael ei golli fel gwres`, R`The current is low, so less energy is lost as heat`], [R`Mae'n gwneud y trydan yn fwy diogel i'w ddefnyddio gartref`, R`It makes the electricity safer to use at home`], [R`Mae'n cynyddu'r cerrynt yn y ceblau`, R`It increases the current in the cables`]],
            [R`Ar gyfer yr un pŵer, $P = VI$: foltedd uwch, cerrynt is.`, R`For the same power, $P = VI$: higher voltage, lower current.`], [[R`Mae cerrynt isel yn golygu llai o wresogi yn y ceblau.`], [R`A low current means less heating in the cables.`]]),
          Qm("gpq-gen-5", 1, [R`Pa un o'r rhain sy'n ffynhonnell egni adnewyddadwy?`, R`Which of these is a renewable energy source?`], [[R`Gwynt`, R`Wind`], [R`Nwy naturiol`, R`Natural gas`], [R`Wraniwm`, R`Uranium`]],
            [R`Pa un fydd ddim yn rhedeg allan?`, R`Which one won't run out?`], [[R`Mae gwynt yn cael ei adnewyddu'n naturiol.`], [R`Wind is replaced naturally.`]]),
          Qm("gpq-gen-6", 1, [R`Beth mae newidydd codi yn ei wneud?`, R`What does a step-up transformer do?`], [[R`Codi'r foltedd`, R`Increases the voltage`], [R`Codi'r cerrynt`, R`Increases the current`], [R`Codi'r pŵer`, R`Increases the power`]],
            [R`Mae "codi" yn cyfeirio at y foltedd.`, R`"Step-up" refers to the voltage.`], [[R`Mae'n codi'r foltedd (ac felly'n gostwng y cerrynt).`], [R`It increases the voltage (and so lowers the current).`]])
        ],
        c: [
          ["Trefn gorsaf bŵer tanwydd", "Order in a fuel power station", "Tanwydd $\\to$ boeler $\\to$ ager $\\to$ tyrbin $\\to$ generadur $\\to$ grid", "Fuel $\\to$ boiler $\\to$ steam $\\to$ turbine $\\to$ generator $\\to$ grid"],
          ["Hafaliad effeithlonrwydd", "Efficiency equation", "$\\dfrac{\\text{egni defnyddiol allan}}{\\text{egni i mewn}} \\times 100\\%$", "$\\dfrac{\\text{useful energy out}}{\\text{energy in}} \\times 100\\%$"],
          ["Diagram Sankey", "Sankey diagram", "Diagram llif egni: mae lled pob saeth yn dangos faint o egni.", "An energy flow diagram: the width of each arrow shows the amount of energy."],
          ["Egni adnewyddadwy", "Renewable energy", "Ffynhonnell sy'n cael ei hadnewyddu ac na fydd yn rhedeg allan, e.e. gwynt, solar, llanw.", "A source that is replaced and won't run out, e.g. wind, solar, tidal."],
          ["Anfantais gwynt a solar", "Disadvantage of wind and solar", "Annibynadwy: dim pŵer heb wynt neu heb haul.", "Unreliable: no power without wind or without sun."],
          ["Newidydd codi", "Step-up transformer", "Codi'r foltedd ar gyfer trawsyrru.", "Raises the voltage for transmission."],
          ["Pam foltedd uchel ar y grid?", "Why high voltage on the grid?", "Cerrynt isel, felly llai o egni yn cael ei golli fel gwres yn y ceblau.", "Low current, so less energy lost as heat in the cables."],
          ["Foltedd prif gyflenwad y DU", "UK mains voltage", "$230$ V a.c.", "$230$ V a.c."]
        ]
      },
      {
        id: "gp-heat", cy: "Defnyddio egni: trosglwyddo gwres a dwysedd", en: "Making use of energy: heat transfer and density",
        n: [
          [R`**Dargludiad:** gronynnau'n dirgrynu ac yn trosglwyddo egni i'w cymdogion; gorau mewn solidau. Mae metelau'n dargludo'n dda oherwydd **electronau rhydd**.`, R`**Conduction:** particles vibrate and pass energy to their neighbours; best in solids. Metals conduct well because of **free electrons**.`],
          [R`**Darfudiad:** mewn hylifau a nwyon yn unig. Mae'r hylif poeth yn ehangu, yn mynd yn llai dwys ac yn codi; mae'r hylif oer yn suddo, gan greu cerrynt darfudiad.`, R`**Convection:** in liquids and gases only. The hot fluid expands, becomes less dense and rises; the cooler fluid sinks, making a convection current.`],
          [R`**Pelydriad:** tonnau isgoch; does dim angen gronynnau, felly mae'n gallu teithio drwy wactod. Arwynebau du di-sglein yw'r allyrwyr a'r amsugnwyr gorau; arwynebau arian sgleiniog yw'r gwaethaf.`, R`**Radiation:** infrared waves; no particles needed, so it can travel through a vacuum. Dull black surfaces are the best emitters and absorbers; shiny silver surfaces are the worst.`],
          [R`**Dwysedd** $\rho = \dfrac{m}{V}$ (g/cm³ neu kg/m³). Cyfaint siâp afreolaidd: **dadleoli dŵr**. **Amser ad-dalu** $= \dfrac{\text{cost gosod}}{\text{arbediad y flwyddyn}}$.`, R`**Density** $\rho = \dfrac{m}{V}$ (g/cm³ or kg/m³). Volume of an irregular shape: **displacement of water**. **Payback time** $= \dfrac{\text{installation cost}}{\text{saving per year}}$.`]
        ],
        q: [
          Qn("gpq-heat-1", 1, [R`Màs bloc yw $540$ g a'i gyfaint yw $200$ cm³. Cyfrifwch ei ddwysedd.`, R`A block has a mass of $540$ g and a volume of $200$ cm³. Calculate its density.`], [["$\\rho$ / g/cm³", 2.7]],
            [R`$\rho = \dfrac{m}{V}$`, R`$\rho = \dfrac{m}{V}$`], [[R`$540 \div 200 = 2.7$ g/cm³`], [R`$540 \div 200 = 2.7$ g/cm³`]]),
          Qn("gpq-heat-2", 2, [R`Mae $0.004$ m³ o olew yn cael màs o $3.2$ kg. Cyfrifwch ddwysedd yr olew mewn kg/m³.`, R`$0.004$ m³ of oil has a mass of $3.2$ kg. Calculate the density of the oil in kg/m³.`], [["$\\rho$ / kg/m³", 800]],
            [R`$\rho = \dfrac{m}{V}$`, R`$\rho = \dfrac{m}{V}$`], [[R`$\rho = \dfrac{3.2}{0.004}$`, R`$= 800$ kg/m³`], [R`$\rho = \dfrac{3.2}{0.004}$`, R`$= 800$ kg/m³`]]),
          Qn("gpq-heat-3", 2, [R`Mae carreg $198$ g yn cael ei gollwng i silindr mesur. Mae lefel y dŵr yn codi o $50$ cm³ i $72$ cm³. Cyfrifwch ddwysedd y garreg.`, R`A $198$ g stone is dropped into a measuring cylinder. The water level rises from $50$ cm³ to $72$ cm³. Calculate the density of the stone.`], [["$\\rho$ / g/cm³", 9]],
            [R`Cyfaint y garreg $=$ y codiad yn lefel y dŵr.`, R`Volume of the stone $=$ the rise in the water level.`], [[R`$V = 72 - 50 = 22$ cm³`, R`$\rho = 198 \div 22 = 9$ g/cm³`], [R`$V = 72 - 50 = 22$ cm³`, R`$\rho = 198 \div 22 = 9$ g/cm³`]]),
          Qn("gpq-heat-4", 1, [R`Mae inswleiddio'r atig yn costio £$450$ ac yn arbed £$150$ y flwyddyn. Beth yw'r amser ad-dalu?`, R`Loft insulation costs £$450$ and saves £$150$ a year. What is the payback time?`], [["blynyddoedd|years", 3]],
            [R`Cost $\div$ arbediad y flwyddyn`, R`Cost $\div$ saving per year`], [[R`$450 \div 150 = 3$ blynedd`], [R`$450 \div 150 = 3$ years`]]),
          Qm("gpq-heat-5", 1, [R`Ym mha un o'r rhain mae darfudiad yn amhosibl?`, R`In which of these is convection impossible?`], [[R`Solid`, R`A solid`], [R`Hylif`, R`A liquid`], [R`Nwy`, R`A gas`]],
            [R`Rhaid i'r gronynnau allu symud o le i le.`, R`The particles must be able to move from place to place.`], [[R`Mewn solid, mae'r gronynnau'n dirgrynu yn eu lle ond ddim yn llifo.`], [R`In a solid, the particles vibrate in place but don't flow.`]]),
          Qm("gpq-heat-6", 1, [R`Pa arwyneb yw'r allyrrydd gorau o belydriad isgoch?`, R`Which surface is the best emitter of infrared radiation?`], [[R`Du di-sglein`, R`Dull black`], [R`Arian sgleiniog`, R`Shiny silver`], [R`Gwyn sgleiniog`, R`Shiny white`]],
            [R`Mae'r amsugnwyr gorau hefyd yn allyrwyr gorau.`, R`The best absorbers are also the best emitters.`], [[R`Arwynebau du di-sglein sy'n allyrru ac yn amsugno orau.`], [R`Dull black surfaces emit and absorb best.`]])
        ],
        c: [
          ["Dargludiad", "Conduction", "Trosglwyddo egni drwy ronynnau'n dirgrynu ac yn taro'i gilydd; gorau mewn solidau.", "Energy transfer by vibrating particles passing energy on; best in solids."],
          ["Pam mae metelau'n dargludo'n dda?", "Why do metals conduct well?", "Mae ganddyn nhw electronau rhydd sy'n cario egni yn gyflym.", "They have free electrons that carry energy quickly."],
          ["Darfudiad", "Convection", "Hylif neu nwy poeth yn codi (llai dwys) ac oer yn suddo, gan greu cerrynt darfudiad.", "Hot liquid or gas rises (less dense) and cool sinks, making a convection current."],
          ["Pelydriad", "Radiation", "Trosglwyddo egni gan donnau isgoch; dim angen gronynnau.", "Energy transfer by infrared waves; no particles needed."],
          ["Hafaliad dwysedd", "Density equation", "$\\rho = \\dfrac{m}{V}$", "$\\rho = \\dfrac{m}{V}$"],
          ["Cyfaint gwrthrych afreolaidd", "Volume of an irregular object", "Dadleoli dŵr: y codiad yn lefel y dŵr mewn silindr mesur.", "Displacement: the rise in the water level in a measuring cylinder."],
          ["Amser ad-dalu", "Payback time", "Cost gosod $\\div$ arbediad y flwyddyn.", "Installation cost $\\div$ saving per year."],
          ["Lleihau colli gwres o dŷ", "Reducing heat loss from a house", "Inswleiddio'r atig a waliau ceudod, gwydr dwbl, stribedi drafft.", "Loft and cavity wall insulation, double glazing, draught strips."]
        ]
      },
      {
        id: "gp-domestic", cy: "Trydan yn y cartref", en: "Domestic electricity",
        n: [
          [R`**Unedau (kWh)** $=$ pŵer (kW) $\times$ amser (h). **Cost** $=$ unedau $\times$ cost yr uned. Cofiwch newid W yn kW ($\div 1000$) a munudau yn oriau ($\div 60$).`, R`**Units (kWh)** $=$ power (kW) $\times$ time (h). **Cost** $=$ units $\times$ cost per unit. Remember to change W into kW ($\div 1000$) and minutes into hours ($\div 60$).`],
          [R`**Cerrynt eiledol (a.c.):** yn newid cyfeiriad yn gyson (prif gyflenwad y DU: $230$ V, $50$ Hz). **Cerrynt union (d.c.):** yn llifo un ffordd yn unig (batris, celloedd).`, R`**Alternating current (a.c.):** keeps changing direction (UK mains: $230$ V, $50$ Hz). **Direct current (d.c.):** flows one way only (batteries, cells).`],
          [R`**Gwifrau plwg:** byw (brown) yn cario'r foltedd; niwtral (glas) yn cwblhau'r gylched; daear (gwyrdd a melyn) yn ddiogelwch: llwybr gwrthiant isel i'r ddaear os yw'r cas yn mynd yn fyw.`, R`**Plug wires:** live (brown) carries the voltage; neutral (blue) completes the circuit; earth (green and yellow) is for safety: a low-resistance path to ground if the casing becomes live.`],
          [R`**Ffiws:** yn toddi os yw'r cerrynt yn rhy uchel; dewiswch y sgôr nesaf uwchben y cerrynt arferol ($I = P \div V$). **MCB:** switsh sy'n diffodd ac y gellir ei ailosod. **RCCB:** yn diffodd yn gyflym iawn os yw'r cerrynt yn y gwifrau byw a niwtral yn wahanol.`, R`**Fuse:** melts if the current is too high; choose the next rating above the normal current ($I = P \div V$). **MCB:** a switch that trips and can be reset. **RCCB:** cuts off very quickly if the current in the live and neutral wires is different.`]
        ],
        q: [
          Qn("gpq-dom-1", 1, [R`Mae gwresogydd $2$ kW ymlaen am $3$ awr. Faint o unedau (kWh) mae'n eu defnyddio?`, R`A $2$ kW heater is on for $3$ hours. How many units (kWh) does it use?`], [["unedau / kWh|units / kWh", 6]],
            [R`kWh $=$ kW $\times$ h`, R`kWh $=$ kW $\times$ h`], [[R`$2 \times 3 = 6$ kWh`], [R`$2 \times 3 = 6$ kWh`]]),
          Qn("gpq-dom-2", 2, [R`Mae trydan yn costio $30$c yr uned. Beth yw cost $6$ kWh, mewn punnoedd?`, R`Electricity costs $30$p per unit. What is the cost of $6$ kWh, in pounds?`], [["cost / £", 1.8, 0.005]],
            [R`Cost $=$ unedau $\times$ cost yr uned`, R`Cost $=$ units $\times$ cost per unit`], [[R`$6 \times 30 = 180$c`, R`$=$ £$1.80$`], [R`$6 \times 30 = 180$p`, R`$=$ £$1.80$`]]),
          Qm("gpq-dom-3", 2, [R`Mae tegell $2.3$ kW yn rhedeg ar $230$ V. Mae ffiwsiau $3$ A, $5$ A a $13$ A ar gael. Pa ffiws ddylai fod yn y plwg?`, R`A $2.3$ kW kettle runs on $230$ V. Fuses of $3$ A, $5$ A and $13$ A are available. Which fuse should be in the plug?`], [[R`$13$ A`, R`$13$ A`], [R`$5$ A`, R`$5$ A`], [R`$3$ A`, R`$3$ A`]],
            [R`$I = \dfrac{P}{V}$, yna dewiswch y sgôr nesaf uwchben.`, R`$I = \dfrac{P}{V}$, then choose the next rating above.`], [[R`$I = 2300 \div 230 = 10$ A`, R`Y ffiws nesaf uwchben yw $13$ A.`], [R`$I = 2300 \div 230 = 10$ A`, R`The next fuse above is $13$ A.`]]),
          Qn("gpq-dom-4", 2, [R`Mae sychwr gwallt $1500$ W ymlaen am $40$ munud. Faint o unedau (kWh) mae'n eu defnyddio?`, R`A $1500$ W hair dryer is on for $40$ minutes. How many units (kWh) does it use?`], [["unedau / kWh|units / kWh", 1]],
            [R`Newidiwch yn kW ac oriau yn gyntaf.`, R`Change to kW and hours first.`], [[R`$1.5$ kW $\times \tfrac{40}{60}$ h`, R`$= 1$ kWh`], [R`$1.5$ kW $\times \tfrac{40}{60}$ h`, R`$= 1$ kWh`]]),
          Qm("gpq-dom-5", 1, [R`Beth yw swydd y wifren ddaear?`, R`What is the job of the earth wire?`], [[R`Rhoi llwybr gwrthiant isel i'r ddaear os yw'r cas metel yn mynd yn fyw`, R`To give a low-resistance path to ground if the metal casing becomes live`], [R`Cario'r cerrynt i mewn i'r teclyn`, R`To carry the current into the appliance`], [R`Cwblhau'r gylched ar gyfer defnydd arferol`, R`To complete the circuit for normal use`]],
            [R`Mae'r wifren ddaear yn nodwedd diogelwch.`, R`The earth wire is a safety feature.`], [[R`Os yw'r cas yn mynd yn fyw, mae cerrynt mawr yn llifo i'r ddaear ac mae'r ffiws yn toddi.`], [R`If the casing becomes live, a large current flows to earth and the fuse melts.`]]),
          Qm("gpq-dom-6", 1, [R`Sut mae RCCB yn gwybod pryd i ddiffodd?`, R`How does an RCCB know when to cut off?`], [[R`Mae'r cerrynt yn y gwifrau byw a niwtral yn wahanol`, R`The current in the live and neutral wires is different`], [R`Mae'r ffiws wedi toddi`, R`The fuse has melted`], [R`Mae'r foltedd yn mynd yn uwch na $230$ V`, R`The voltage goes above $230$ V`]],
            [R`Mae'n cymharu dwy wifren.`, R`It compares two wires.`], [[R`Os yw cerrynt yn gollwng (e.e. drwy berson), mae'r cerrynt byw a niwtral yn wahanol, ac mae'r RCCB yn diffodd.`], [R`If current leaks (e.g. through a person), the live and neutral currents differ, and the RCCB cuts off.`]])
        ],
        c: [
          ["Cilowat-awr (kWh)", "Kilowatt-hour (kWh)", "Yr egni sy'n cael ei drosglwyddo gan ddyfais $1$ kW mewn $1$ awr.", "The energy transferred by a $1$ kW device in $1$ hour."],
          ["Cost trydan", "Cost of electricity", "Unedau (kWh) $\\times$ cost yr uned.", "Units (kWh) $\\times$ cost per unit."],
          ["a.c. a d.c.", "a.c. and d.c.", "a.c.: newid cyfeiriad yn gyson. d.c.: un cyfeiriad yn unig.", "a.c.: keeps changing direction. d.c.: one direction only."],
          ["Gwifren fyw", "Live wire", "Brown: yn cario'r foltedd uchel.", "Brown: carries the high voltage."],
          ["Gwifren niwtral", "Neutral wire", "Glas: yn cwblhau'r gylched.", "Blue: completes the circuit."],
          ["Gwifren ddaear", "Earth wire", "Gwyrdd a melyn: llwybr diogelwch i'r ddaear os yw'r cas yn mynd yn fyw.", "Green and yellow: a safety path to earth if the casing becomes live."],
          ["Ffiws", "Fuse", "Gwifren denau sy'n toddi ac yn torri'r gylched os yw'r cerrynt yn rhy uchel.", "A thin wire that melts and breaks the circuit if the current is too high."],
          ["RCCB", "RCCB", "Yn diffodd yn gyflym iawn os yw'r cerrynt byw a niwtral yn wahanol.", "Cuts off very quickly if the live and neutral currents are different."]
        ]
      },
      {
        id: "gp-waves", cy: "Nodweddion tonnau", en: "Features of waves",
        n: [
          [R`**Ton ardraws:** dirgryniadau ar ongl sgwâr i gyfeiriad teithio'r egni (golau, pob ton EM, tonnau dŵr). **Ton arhydol:** dirgryniadau'n baralel i gyfeiriad teithio (sain), gyda chywasgiadau a theneuadau.`, R`**Transverse wave:** vibrations at right angles to the direction the energy travels (light, all EM waves, water waves). **Longitudinal wave:** vibrations parallel to the direction of travel (sound), with compressions and rarefactions.`],
          [R`**Osgled:** dadleoliad mwyaf o'r safle gorffwys. **Tonfedd** $\lambda$: pellter un don gyfan. **Amledd** $f$: nifer y tonnau yr eiliad (Hz). **Buanedd ton:** $v = f\lambda$.`, R`**Amplitude:** the maximum displacement from the rest position. **Wavelength** $\lambda$: the length of one whole wave. **Frequency** $f$: the number of waves per second (Hz). **Wave speed:** $v = f\lambda$.`],
          [R`**Plygiant:** mae ton yn newid buanedd wrth fynd i gyfrwng newydd; os yw'n arafu, mae'r donfedd yn byrhau ac mae'n plygu **tuag at** y normal. Dydy'r amledd ddim yn newid.`, R`**Refraction:** a wave changes speed as it enters a new medium; if it slows down, the wavelength gets shorter and it bends **towards** the normal. The frequency doesn't change.`],
          [R`**Sbectrwm EM** (tonfedd hir $\to$ byr): radio, microdon, isgoch, gweladwy, uwchfioled, pelydr X, gama. Mae pob un yn teithio ar $3 \times 10^8$ m/s mewn gwactod. Mae UV, pelydrau X a gama yn **ïoneiddio** a gallant niweidio celloedd.`, R`**EM spectrum** (long $\to$ short wavelength): radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. All travel at $3 \times 10^8$ m/s in a vacuum. UV, X-rays and gamma are **ionising** and can damage cells.`]
        ],
        q: [
          Qn("gpq-wav-1", 1, [R`Mae gan don amledd $50$ Hz a thonfedd $0.4$ m. Cyfrifwch ei buanedd.`, R`A wave has a frequency of $50$ Hz and a wavelength of $0.4$ m. Calculate its speed.`], [["$v$ / m/s", 20]],
            [R`$v = f\lambda$`, R`$v = f\lambda$`], [[R`$v = 50 \times 0.4 = 20$ m/s`], [R`$v = 50 \times 0.4 = 20$ m/s`]]),
          Qn("gpq-wav-2", 2, [R`Mae sain yn teithio ar $340$ m/s. Cyfrifwch donfedd sain ag amledd $170$ Hz.`, R`Sound travels at $340$ m/s. Calculate the wavelength of a sound with frequency $170$ Hz.`], [["$\\lambda$ / m", 2]],
            [R`$\lambda = \dfrac{v}{f}$`, R`$\lambda = \dfrac{v}{f}$`], [[R`$\lambda = 340 \div 170$`, R`$= 2$ m`], [R`$\lambda = 340 \div 170$`, R`$= 2$ m`]]),
          Qn("gpq-wav-3", 2, [R`Tonfedd ton radio yw $1500$ m. Cyfrifwch ei hamledd. ($c = 3 \times 10^8$ m/s)`, R`A radio wave has a wavelength of $1500$ m. Calculate its frequency. ($c = 3 \times 10^8$ m/s)`], [["$f$ / Hz", 200000]],
            [R`$f = \dfrac{v}{\lambda}$`, R`$f = \dfrac{v}{\lambda}$`], [[R`$f = \dfrac{3 \times 10^8}{1500}$`, R`$= 2 \times 10^5$ Hz`], [R`$f = \dfrac{3 \times 10^8}{1500}$`, R`$= 2 \times 10^5$ Hz`]]),
          Qn("gpq-wav-4", 1, [R`Mae $12$ ton yn mynd heibio i bwynt mewn $4$ eiliad. Beth yw'r amledd?`, R`$12$ waves pass a point in $4$ seconds. What is the frequency?`], [["$f$ / Hz", 3]],
            [R`Amledd $=$ tonnau yr eiliad`, R`Frequency $=$ waves per second`], [[R`$12 \div 4 = 3$ Hz`], [R`$12 \div 4 = 3$ Hz`]]),
          Qm("gpq-wav-5", 1, [R`Pa don electromagnetig sydd â'r amledd uchaf?`, R`Which electromagnetic wave has the highest frequency?`], [[R`Gama`, R`Gamma`], [R`Radio`, R`Radio`], [R`Golau gweladwy`, R`Visible light`]],
            [R`Amledd uchaf $=$ tonfedd fyrraf.`, R`Highest frequency $=$ shortest wavelength.`], [[R`Pelydrau gama sydd â'r donfedd fyrraf a'r amledd uchaf.`], [R`Gamma rays have the shortest wavelength and the highest frequency.`]]),
          Qm("gpq-wav-6", 1, [R`Pa un o'r rhain yw ton arhydol?`, R`Which of these is a longitudinal wave?`], [[R`Sain`, R`Sound`], [R`Golau`, R`Light`], [R`Microdonnau`, R`Microwaves`]],
            [R`Mae pob ton EM yn ardraws.`, R`All EM waves are transverse.`], [[R`Mae sain yn don arhydol gyda chywasgiadau a theneuadau.`], [R`Sound is a longitudinal wave with compressions and rarefactions.`]])
        ],
        c: [
          ["Ton ardraws", "Transverse wave", "Dirgryniadau ar ongl sgwâr i gyfeiriad teithio, e.e. golau.", "Vibrations at right angles to the direction of travel, e.g. light."],
          ["Ton arhydol", "Longitudinal wave", "Dirgryniadau'n baralel i gyfeiriad teithio, e.e. sain.", "Vibrations parallel to the direction of travel, e.g. sound."],
          ["Osgled", "Amplitude", "Y dadleoliad mwyaf o'r safle gorffwys.", "The maximum displacement from the rest position."],
          ["Amledd", "Frequency", "Nifer y tonnau yr eiliad, mewn Hz.", "The number of waves per second, in Hz."],
          ["Hafaliad ton", "Wave equation", "$v = f\\lambda$", "$v = f\\lambda$"],
          ["Trefn y sbectrwm EM", "Order of the EM spectrum", "Radio, microdon, isgoch, gweladwy, UV, pelydr X, gama.", "Radio, microwave, infrared, visible, UV, X-ray, gamma."],
          ["Buanedd tonnau EM mewn gwactod", "Speed of EM waves in a vacuum", "$3 \\times 10^8$ m/s", "$3 \\times 10^8$ m/s"],
          ["Plygiant", "Refraction", "Ton yn newid buanedd a chyfeiriad wrth fynd i gyfrwng newydd.", "A wave changing speed and direction as it enters a new medium."]
        ]
      },
      {
        id: "gp-tir", cy: "Adlewyrchiad mewnol cyflawn", en: "Total internal reflection",
        n: [
          [R`**Adlewyrchiad mewnol cyflawn (TIR):** mae'r golau i gyd yn cael ei adlewyrchu yn ôl i mewn i'r defnydd. Mae angen **dau amod**: mae'r golau'n teithio o gyfrwng **mwy dwys** (e.e. gwydr) i gyfrwng **llai dwys** (e.e. aer), ac mae'r ongl drawiad yn **fwy na'r ongl gritigol**.`, R`**Total internal reflection (TIR):** all the light is reflected back into the material. **Two conditions** are needed: the light travels from a **denser** medium (e.g. glass) to a **less dense** one (e.g. air), and the angle of incidence is **greater than the critical angle**.`],
          [R`**Ffibrau optegol:** mae golau'n adlewyrchu'n fewnol yn gyflawn dro ar ôl tro i lawr ffibr gwydr tenau. Maen nhw'n cario llawer o wybodaeth, gyda cholledion isel, a does dim ymyriant trydanol.`, R`**Optical fibres:** light totally internally reflects again and again along a thin glass fibre. They carry lots of information, with low losses, and no electrical interference.`],
          [R`**Ffibrau neu loerennau:** mae lloeren geosefydlog tua $36\,000$ km i fyny, felly mae oedi amlwg mewn galwad. Mae ffibrau'n cael llai o oedi ond mae angen gosod ceblau o dan y môr.`, R`**Fibres or satellites:** a geostationary satellite is about $36\,000$ km up, so there is a noticeable delay in a call. Fibres have less delay but cables must be laid under the sea.`],
          [R`**Endosgop:** bwndel o ffibrau optegol i weld y tu mewn i'r corff heb lawdriniaeth fawr a **heb belydriad ïoneiddio**. Mae **sgan CT** yn defnyddio pelydrau X i wneud delwedd 3D, ond mae'n rhoi dos o belydriad.`, R`**Endoscope:** a bundle of optical fibres to see inside the body without major surgery and **without ionising radiation**. A **CT scan** uses X-rays to make a 3D image, but it gives a dose of radiation.`]
        ],
        q: [
          Qm("gpq-tir-1", 1, [R`Pa ddau amod sydd eu hangen ar gyfer adlewyrchiad mewnol cyflawn?`, R`Which two conditions are needed for total internal reflection?`], [[R`O gyfrwng mwy dwys i lai dwys, ac ongl drawiad yn fwy na'r ongl gritigol`, R`From a denser to a less dense medium, and angle of incidence greater than the critical angle`], [R`O gyfrwng llai dwys i fwy dwys, ac ongl drawiad yn fwy na'r ongl gritigol`, R`From a less dense to a denser medium, and angle of incidence greater than the critical angle`], [R`O gyfrwng mwy dwys i lai dwys, ac ongl drawiad yn llai na'r ongl gritigol`, R`From a denser to a less dense medium, and angle of incidence less than the critical angle`]],
            [R`Meddyliwch am olau yn gadael gwydr i aer.`, R`Think of light leaving glass into air.`], [[R`Rhaid i'r golau fod yn gadael y cyfrwng mwy dwys ar ongl sy'n fwy na'r ongl gritigol.`], [R`The light must be leaving the denser medium at an angle greater than the critical angle.`]]),
          Qm("gpq-tir-2", 1, [R`Yr ongl gritigol ar gyfer gwydr yw $42°$. Mae golau yn y gwydr yn taro'r arwyneb ar ongl drawiad o $50°$. Beth sy'n digwydd?`, R`The critical angle for glass is $42°$. Light inside the glass hits the surface at an angle of incidence of $50°$. What happens?`], [[R`Adlewyrchiad mewnol cyflawn`, R`Total internal reflection`], [R`Mae'n plygu allan ar hyd yr arwyneb`, R`It refracts out along the surface`], [R`Mae'n plygu allan i'r aer`, R`It refracts out into the air`]],
            [R`Cymharwch $50°$ â'r ongl gritigol.`, R`Compare $50°$ with the critical angle.`], [[R`$50° > 42°$, felly mae adlewyrchiad mewnol cyflawn.`], [R`$50° > 42°$, so there is total internal reflection.`]]),
          Qn("gpq-tir-3", 2, [R`Mae golau'n teithio ar $2 \times 10^8$ m/s mewn ffibr optegol. Faint o amser mae'n ei gymryd i deithio $3000$ km?`, R`Light travels at $2 \times 10^8$ m/s in an optical fibre. How long does it take to travel $3000$ km?`], [["$t$ / s", 0.015]],
            [R`$t = \dfrac{\text{pellter}}{\text{buanedd}}$, gyda'r pellter mewn metrau.`, R`$t = \dfrac{\text{distance}}{\text{speed}}$, with distance in metres.`], [[R`$3000$ km $= 3 \times 10^6$ m`, R`$t = \dfrac{3 \times 10^6}{2 \times 10^8} = 0.015$ s`], [R`$3000$ km $= 3 \times 10^6$ m`, R`$t = \dfrac{3 \times 10^6}{2 \times 10^8} = 0.015$ s`]]),
          Qn("gpq-tir-4", 2, [R`Mae signal yn teithio i fyny at loeren $36\,000$ km uwchben y Ddaear ac yn ôl i lawr ar $3 \times 10^8$ m/s. Cyfrifwch yr oedi.`, R`A signal travels up to a satellite $36\,000$ km above the Earth and back down at $3 \times 10^8$ m/s. Calculate the delay.`], [["$t$ / s", 0.24]],
            [R`Cyfanswm y pellter yw $2 \times 36\,000$ km.`, R`The total distance is $2 \times 36\,000$ km.`], [[R`$72\,000$ km $= 7.2 \times 10^7$ m`, R`$t = \dfrac{7.2 \times 10^7}{3 \times 10^8} = 0.24$ s`], [R`$72\,000$ km $= 7.2 \times 10^7$ m`, R`$t = \dfrac{7.2 \times 10^7}{3 \times 10^8} = 0.24$ s`]]),
          Qm("gpq-tir-5", 1, [R`Beth yw un fantais defnyddio endosgop yn lle sgan CT?`, R`What is one advantage of using an endoscope instead of a CT scan?`], [[R`Does dim pelydriad ïoneiddio`, R`There is no ionising radiation`], [R`Mae'n rhoi delwedd 3D o'r corff cyfan`, R`It gives a 3D image of the whole body`], [R`Does dim angen rhoi dim byd yn y corff`, R`Nothing needs to go into the body`]],
            [R`Mae sganiau CT yn defnyddio pelydrau X.`, R`CT scans use X-rays.`], [[R`Mae endosgop yn defnyddio golau gweladwy, felly does dim risg o belydriad ïoneiddio.`], [R`An endoscope uses visible light, so there is no ionising radiation risk.`]]),
          Qm("gpq-tir-6", 1, [R`Pam mae ffibrau optegol yn well na gwifrau copr ar gyfer cyfathrebu?`, R`Why are optical fibres better than copper wires for communication?`], [[R`Maen nhw'n cario mwy o wybodaeth gyda llai o golledion`, R`They carry more information with lower losses`], [R`Maen nhw'n defnyddio cerrynt trydanol`, R`They use an electric current`], [R`Maen nhw'n rhatach i'w gosod o dan y môr`, R`They are cheaper to lay under the sea`]],
            [R`Meddyliwch am faint o ddata a pha mor bell.`, R`Think about how much data and how far.`], [[R`Mae ffibrau'n cario llawer mwy o ddata, gyda llai o golledion a dim ymyriant.`], [R`Fibres carry much more data, with lower losses and no interference.`]])
        ],
        c: [
          ["Adlewyrchiad mewnol cyflawn", "Total internal reflection", "Y golau i gyd yn adlewyrchu'n ôl i mewn i'r defnydd.", "All the light reflecting back into the material."],
          ["Amodau TIR", "Conditions for TIR", "O gyfrwng mwy dwys i lai dwys; ongl drawiad > ongl gritigol.", "From denser to less dense; angle of incidence > critical angle."],
          ["Ongl gritigol", "Critical angle", "Yr ongl drawiad lle mae'r golau wedi'i blygu ar hyd yr arwyneb ($90°$).", "The angle of incidence at which the light is refracted along the surface ($90°$)."],
          ["Ffibr optegol", "Optical fibre", "Ffibr gwydr tenau sy'n cario golau drwy TIR dro ar ôl tro.", "A thin glass fibre that carries light by repeated TIR."],
          ["Mantais ffibrau optegol", "Advantage of optical fibres", "Llawer o ddata, colledion isel, dim ymyriant trydanol.", "Lots of data, low losses, no electrical interference."],
          ["Lloeren geosefydlog", "Geostationary satellite", "Uchder tua $36\\,000$ km; yn aros uwchben yr un pwynt; achosi oedi mewn galwadau.", "About $36\\,000$ km high; stays above the same point; causes delays in calls."],
          ["Endosgop", "Endoscope", "Ffibrau optegol i weld y tu mewn i'r corff, heb belydriad ïoneiddio.", "Optical fibres to see inside the body, without ionising radiation."],
          ["Sgan CT", "CT scan", "Pelydrau X i wneud delwedd 3D; yn rhoi dos o belydriad.", "X-rays to make a 3D image; gives a dose of radiation."]
        ]
      },
      {
        id: "gp-seismic", cy: "Tonnau seismig", en: "Seismic waves",
        n: [
          [R`**Tonnau P** (cynradd): **arhydol**, cyflymaf, yn teithio drwy solidau **a** hylifau. **Tonnau S** (eilaidd): **ardraws**, arafach, drwy **solidau'n unig**. **Tonnau arwyneb:** arafaf, ar hyd yr arwyneb, yn achosi'r difrod mwyaf.`, R`**P waves** (primary): **longitudinal**, fastest, travel through solids **and** liquids. **S waves** (secondary): **transverse**, slower, through **solids only**. **Surface waves:** slowest, along the surface, cause the most damage.`],
          [R`**Amser oedi:** y gwahaniaeth rhwng cyrraedd y tonnau P a S ar seismograff. Po fwyaf yw'r oedi, pellaf yw'r uwchganolbwynt.`, R`**Lag time:** the difference between the P and S waves arriving on a seismograph. The bigger the lag, the further away the epicentre.`],
          [R`**Lleoli'r uwchganolbwynt:** cyfrifo'r pellter o **dair** gorsaf, tynnu cylch o amgylch pob un; yr uwchganolbwynt yw lle mae'r tri chylch yn croesi.`, R`**Locating the epicentre:** work out the distance from **three** stations and draw a circle around each; the epicentre is where the three circles cross.`],
          [R`**Parth cysgod tonnau S:** does dim tonnau S yn cyrraedd ochr arall y Ddaear, felly mae'r **craidd allanol yn hylif**. Mae tonnau P yn plygu (plygiant) wrth i'w buanedd newid gyda dyfnder.`, R`**S-wave shadow zone:** no S waves reach the far side of the Earth, so the **outer core is liquid**. P waves bend (refract) as their speed changes with depth.`]
        ],
        q: [
          Qm("gpq-sei-1", 1, [R`Pa fath o don yw ton P?`, R`What type of wave is a P wave?`], [[R`Arhydol`, R`Longitudinal`], [R`Ardraws`, R`Transverse`], [R`Electromagnetig`, R`Electromagnetic`]],
            [R`Mae'n teithio drwy hylifau.`, R`It travels through liquids.`], [[R`Mae tonnau P yn arhydol.`], [R`P waves are longitudinal.`]]),
          Qm("gpq-sei-2", 1, [R`Pam nad yw tonnau S yn cyrraedd ochr bellaf y Ddaear?`, R`Why don't S waves reach the far side of the Earth?`], [[R`Dydyn nhw ddim yn gallu teithio drwy'r craidd allanol hylifol`, R`They can't travel through the liquid outer core`], [R`Maen nhw'n rhy araf`, R`They are too slow`], [R`Maen nhw'n cael eu hamsugno gan y gramen`, R`They are absorbed by the crust`]],
            [R`Mae tonnau S yn ardraws.`, R`S waves are transverse.`], [[R`Dydy tonnau S ddim yn teithio drwy hylifau, felly mae'r craidd allanol hylif yn eu hatal.`], [R`S waves don't travel through liquids, so the liquid outer core stops them.`]]),
          Qn("gpq-sei-3", 2, [R`Mae tonnau P yn teithio ar $8$ km/s a thonnau S ar $4.5$ km/s. Mae gorsaf $720$ km o'r uwchganolbwynt. Cyfrifwch yr amser oedi.`, R`P waves travel at $8$ km/s and S waves at $4.5$ km/s. A station is $720$ km from the epicentre. Calculate the lag time.`], [["$t$ / s", 70]],
            [R`Cyfrifwch amser teithio pob ton.`, R`Work out the travel time of each wave.`], [[R`P: $720 \div 8 = 90$ s; S: $720 \div 4.5 = 160$ s`, R`Oedi $= 160 - 90 = 70$ s`], [R`P: $720 \div 8 = 90$ s; S: $720 \div 4.5 = 160$ s`, R`Lag $= 160 - 90 = 70$ s`]]),
          Qn("gpq-sei-4", 3, [R`Mae tonnau P yn teithio ar $8$ km/s a thonnau S ar $4$ km/s. Yr amser oedi mewn gorsaf yw $50$ s. Pa mor bell yw'r orsaf o'r uwchganolbwynt?`, R`P waves travel at $8$ km/s and S waves at $4$ km/s. The lag time at a station is $50$ s. How far is the station from the epicentre?`], [["$d$ / km", 400]],
            [R`$\dfrac{d}{4} - \dfrac{d}{8} = 50$`, R`$\dfrac{d}{4} - \dfrac{d}{8} = 50$`], [[R`$\dfrac{d}{4} - \dfrac{d}{8} = \dfrac{d}{8}$`, R`$\dfrac{d}{8} = 50$`, R`$d = 400$ km`], [R`$\dfrac{d}{4} - \dfrac{d}{8} = \dfrac{d}{8}$`, R`$\dfrac{d}{8} = 50$`, R`$d = 400$ km`]]),
          Qn("gpq-sei-5", 1, [R`Mae ton P yn teithio $1200$ km mewn $150$ s. Cyfrifwch ei buanedd.`, R`A P wave travels $1200$ km in $150$ s. Calculate its speed.`], [["$v$ / km/s", 8]],
            [R`Buanedd $=$ pellter $\div$ amser`, R`Speed $=$ distance $\div$ time`], [[R`$1200 \div 150 = 8$ km/s`], [R`$1200 \div 150 = 8$ km/s`]]),
          Qm("gpq-sei-6", 1, [R`Sawl gorsaf sydd eu hangen i leoli uwchganolbwynt daeargryn?`, R`How many stations are needed to locate the epicentre of an earthquake?`], [[R`Tair`, R`Three`], [R`Un`, R`One`], [R`Dwy`, R`Two`]],
            [R`Mae dau gylch fel arfer yn croesi mewn dau bwynt.`, R`Two circles usually cross at two points.`], [[R`Mae tri chylch yn croesi mewn un pwynt yn unig: yr uwchganolbwynt.`], [R`Three circles cross at only one point: the epicentre.`]])
        ],
        c: [
          ["Tonnau P", "P waves", "Arhydol, cyflymaf, drwy solidau a hylifau.", "Longitudinal, fastest, through solids and liquids."],
          ["Tonnau S", "S waves", "Ardraws, arafach, drwy solidau'n unig.", "Transverse, slower, through solids only."],
          ["Tonnau arwyneb", "Surface waves", "Arafaf; teithio ar hyd yr arwyneb; achosi'r difrod mwyaf.", "Slowest; travel along the surface; cause the most damage."],
          ["Amser oedi", "Lag time", "Y gwahaniaeth rhwng amser cyrraedd y tonnau P a S.", "The difference between the arrival times of the P and S waves."],
          ["Uwchganolbwynt", "Epicentre", "Y pwynt ar yr arwyneb yn union uwchben tarddiad y daeargryn.", "The point on the surface directly above where the earthquake starts."],
          ["Lleoli uwchganolbwynt", "Locating an epicentre", "Pellter o dair gorsaf, tri chylch; lle maen nhw'n croesi.", "Distance from three stations, three circles; where they cross."],
          ["Parth cysgod tonnau S", "S-wave shadow zone", "Ardal lle nad oes tonnau S yn cyrraedd: tystiolaeth bod y craidd allanol yn hylif.", "Area where no S waves arrive: evidence that the outer core is liquid."],
          ["Pam mae tonnau P yn crymu?", "Why do P waves curve?", "Mae eu buanedd yn newid gyda dyfnder, felly maen nhw'n plygu (plygiant).", "Their speed changes with depth, so they bend (refraction)."]
        ]
      },
      {
        id: "gp-kinetic", cy: "Damcaniaeth ginetig", en: "Kinetic theory",
        n: [
          [R`**Gwasgedd** $p = \dfrac{F}{A}$ (Pa $=$ N/m²). Mewn nwy, mae gwasgedd yn dod o foleciwlau'n **gwrthdaro** â waliau'r cynhwysydd. Mae mwy o wrthdrawiadau, neu wrthdrawiadau cyflymach, yn rhoi gwasgedd uwch.`, R`**Pressure** $p = \dfrac{F}{A}$ (Pa $=$ N/m²). In a gas, pressure comes from molecules **colliding** with the walls of the container. More collisions, or faster collisions, give a higher pressure.`],
          [R`**Kelvin:** $T(\text{K}) = \theta(°\text{C}) + 273$. **Sero absoliwt** $= 0$ K $= -273$ °C, lle mae gan foleciwlau'r egni cinetig lleiaf posibl.`, R`**Kelvin:** $T(\text{K}) = \theta(°\text{C}) + 273$. **Absolute zero** $= 0$ K $= -273$ °C, where molecules have the least possible kinetic energy.`],
          [R`**Deddfau nwy** (màs sefydlog): $\dfrac{pV}{T} = \text{cysonyn}$, gyda $T$ mewn **kelvin**. Tymheredd cyson: $p_1V_1 = p_2V_2$. Cyfaint cyson: $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$.`, R`**Gas laws** (fixed mass): $\dfrac{pV}{T} = \text{constant}$, with $T$ in **kelvin**. Constant temperature: $p_1V_1 = p_2V_2$. Constant volume: $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$.`],
          [R`**Cynhwysedd gwres sbesiffig:** $Q = mc\Delta\theta$ (egni i godi tymheredd $1$ kg $1$ °C). **Gwres cudd sbesiffig:** $Q = mL$ (egni i newid cyflwr heb newid tymheredd: torri bondiau, nid cyflymu'r moleciwlau).`, R`**Specific heat capacity:** $Q = mc\Delta\theta$ (energy to raise $1$ kg by $1$ °C). **Specific latent heat:** $Q = mL$ (energy to change state without a temperature change: breaking bonds, not speeding up molecules).`]
        ],
        q: [
          Qn("gpq-kin-1", 1, [R`Mae grym o $600$ N yn gweithredu ar arwynebedd o $0.02$ m². Cyfrifwch y gwasgedd.`, R`A force of $600$ N acts on an area of $0.02$ m². Calculate the pressure.`], [["$p$ / Pa", 30000]],
            [R`$p = \dfrac{F}{A}$`, R`$p = \dfrac{F}{A}$`], [[R`$600 \div 0.02 = 30\,000$ Pa`], [R`$600 \div 0.02 = 30\,000$ Pa`]]),
          Qn("gpq-kin-2", 1, [R`Newidiwch $27$ °C yn kelvin.`, R`Change $27$ °C into kelvin.`], [["$T$ / K", 300]],
            [R`Adiwch $273$.`, R`Add $273$.`], [[R`$27 + 273 = 300$ K`], [R`$27 + 273 = 300$ K`]]),
          Qn("gpq-kin-3", 2, [R`Mae gan nwy wasgedd o $100$ kPa a chyfaint o $2.4$ m³. Mae'n cael ei gywasgu i $1.6$ m³ ar dymheredd cyson. Cyfrifwch y gwasgedd newydd.`, R`A gas has a pressure of $100$ kPa and a volume of $2.4$ m³. It is squashed to $1.6$ m³ at constant temperature. Calculate the new pressure.`], [["$p$ / kPa", 150]],
            [R`$p_1V_1 = p_2V_2$`, R`$p_1V_1 = p_2V_2$`], [[R`$100 \times 2.4 = p_2 \times 1.6$`, R`$p_2 = 150$ kPa`], [R`$100 \times 2.4 = p_2 \times 1.6$`, R`$p_2 = 150$ kPa`]]),
          Qn("gpq-kin-4", 2, [R`Mae gan nwy mewn cynhwysydd caeedig wasgedd o $120$ kPa ar $300$ K. Mae'n cael ei gynhesu i $400$ K. Cyfrifwch y gwasgedd newydd.`, R`A gas in a sealed container has a pressure of $120$ kPa at $300$ K. It is heated to $400$ K. Calculate the new pressure.`], [["$p$ / kPa", 160]],
            [R`$\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$`, R`$\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$`], [[R`$p_2 = 120 \times \dfrac{400}{300}$`, R`$= 160$ kPa`], [R`$p_2 = 120 \times \dfrac{400}{300}$`, R`$= 160$ kPa`]]),
          Qn("gpq-kin-5", 2, [R`Cyfrifwch yr egni sydd ei angen i gynhesu $0.5$ kg o ddŵr $20$ °C. ($c = 4200$ J/kg °C)`, R`Calculate the energy needed to heat $0.5$ kg of water by $20$ °C. ($c = 4200$ J/kg °C)`], [["$Q$ / J", 42000]],
            [R`$Q = mc\Delta\theta$`, R`$Q = mc\Delta\theta$`], [[R`$Q = 0.5 \times 4200 \times 20$`, R`$= 42\,000$ J`], [R`$Q = 0.5 \times 4200 \times 20$`, R`$= 42\,000$ J`]]),
          Qn("gpq-kin-6", 2, [R`Cyfrifwch yr egni sydd ei angen i doddi $0.2$ kg o iâ ar $0$ °C. ($L = 334\,000$ J/kg)`, R`Calculate the energy needed to melt $0.2$ kg of ice at $0$ °C. ($L = 334\,000$ J/kg)`], [["$Q$ / J", 66800]],
            [R`$Q = mL$`, R`$Q = mL$`], [[R`$Q = 0.2 \times 334\,000$`, R`$= 66\,800$ J`], [R`$Q = 0.2 \times 334\,000$`, R`$= 66\,800$ J`]])
        ],
        c: [
          ["Gwasgedd", "Pressure", "$p = \\dfrac{F}{A}$, mewn Pa (N/m²).", "$p = \\dfrac{F}{A}$, in Pa (N/m²)."],
          ["Gwasgedd nwy", "Gas pressure", "Moleciwlau'n gwrthdaro â waliau'r cynhwysydd.", "Molecules colliding with the walls of the container."],
          ["Sero absoliwt", "Absolute zero", "$0$ K $= -273$ °C; yr egni cinetig lleiaf posibl.", "$0$ K $= -273$ °C; the least possible kinetic energy."],
          ["°C i K", "°C to K", "Adio $273$.", "Add $273$."],
          ["Deddf nwy gyffredinol", "General gas law", "$\\dfrac{pV}{T} = \\text{cysonyn}$ ($T$ mewn K)", "$\\dfrac{pV}{T} = \\text{constant}$ ($T$ in K)"],
          ["Cynhwysedd gwres sbesiffig", "Specific heat capacity", "Yr egni i godi tymheredd $1$ kg o ddefnydd $1$ °C. $Q = mc\\Delta\\theta$", "The energy to raise the temperature of $1$ kg of a material by $1$ °C. $Q = mc\\Delta\\theta$"],
          ["Gwres cudd sbesiffig", "Specific latent heat", "Yr egni i newid cyflwr $1$ kg heb newid tymheredd. $Q = mL$", "The energy to change the state of $1$ kg without a temperature change. $Q = mL$"],
          ["Pam nad yw'r tymheredd yn codi wrth doddi?", "Why doesn't the temperature rise while melting?", "Mae'r egni'n torri'r bondiau rhwng moleciwlau, nid yn eu cyflymu.", "The energy breaks the bonds between molecules, not speeding them up."]
        ]
      },
      {
        id: "gp-em", cy: "Electromagnetedd", en: "Electromagnetism",
        n: [
          [R`**Meysydd magnetig:** magnet barrau, o N i S y tu allan. Gwifren syth: cylchoedd consentrig. **Solenoid:** maes fel magnet barrau; mae craidd haearn yn ei wneud yn gryfach (**electromagnet**).`, R`**Magnetic fields:** bar magnet, from N to S outside. Straight wire: concentric circles. **Solenoid:** a field like a bar magnet; an iron core makes it stronger (**electromagnet**).`],
          [R`**Effaith modur:** mae gwifren sy'n cario cerrynt mewn maes magnetig yn teimlo grym, $F = BIl$ (ongl sgwâr). **Rheol llaw chwith Fleming:** bys cyntaf $=$ Maes, ail fys $=$ Cerrynt, bawd $=$ Mudiant (grym).`, R`**Motor effect:** a current-carrying wire in a magnetic field feels a force, $F = BIl$ (at right angles). **Fleming's left-hand rule:** first finger $=$ Field, second finger $=$ Current, thumb $=$ Motion (force).`],
          [R`**Modur d.c.:** grymoedd cyferbyn ar ddwy ochr y coil yn ei droi; mae **cymudadur hollt** yn cildroi'r cerrynt bob hanner tro. Cyflymach gyda: mwy o gerrynt, maes cryfach, mwy o droadau.`, R`**d.c. motor:** opposite forces on the two sides of the coil turn it; a **split-ring commutator** reverses the current every half turn. Faster with: more current, a stronger field, more turns.`],
          [R`**Anwythiad electromagnetig:** symud gwifren drwy faes (neu newid y maes) yn anwytho foltedd. **Newidydd:** cerrynt eiledol yn y coil cynradd $\to$ maes newidiol yn y craidd haearn $\to$ foltedd yn y coil eilaidd. $\dfrac{V_p}{V_s} = \dfrac{N_p}{N_s}$. Dim ond gydag **a.c.** mae'n gweithio.`, R`**Electromagnetic induction:** moving a wire through a field (or changing the field) induces a voltage. **Transformer:** alternating current in the primary coil $\to$ a changing field in the iron core $\to$ a voltage in the secondary coil. $\dfrac{V_p}{V_s} = \dfrac{N_p}{N_s}$. It only works with **a.c.**`]
        ],
        q: [
          Qn("gpq-em-1", 1, [R`Mae gwifren $0.5$ m o hyd yn cario cerrynt o $3$ A ar ongl sgwâr i faes magnetig $0.2$ T. Cyfrifwch y grym arni.`, R`A $0.5$ m wire carries a current of $3$ A at right angles to a $0.2$ T magnetic field. Calculate the force on it.`], [["$F$ / N", 0.3]],
            [R`$F = BIl$`, R`$F = BIl$`], [[R`$F = 0.2 \times 3 \times 0.5 = 0.3$ N`], [R`$F = 0.2 \times 3 \times 0.5 = 0.3$ N`]]),
          Qn("gpq-em-2", 2, [R`Mae gan newidydd $2000$ tro ar y coil cynradd a $100$ tro ar y coil eilaidd. Y foltedd cynradd yw $230$ V. Cyfrifwch y foltedd eilaidd.`, R`A transformer has $2000$ turns on the primary coil and $100$ turns on the secondary coil. The primary voltage is $230$ V. Calculate the secondary voltage.`], [["$V_s$ / V", 11.5]],
            [R`$\dfrac{V_p}{V_s} = \dfrac{N_p}{N_s}$`, R`$\dfrac{V_p}{V_s} = \dfrac{N_p}{N_s}$`], [[R`$V_s = 230 \times \dfrac{100}{2000}$`, R`$= 11.5$ V`], [R`$V_s = 230 \times \dfrac{100}{2000}$`, R`$= 11.5$ V`]]),
          Qn("gpq-em-3", 2, [R`Mae newidydd yn newid $240$ V yn $12$ V. Mae gan y coil cynradd $1000$ tro. Faint o droadau sydd ar y coil eilaidd?`, R`A transformer changes $240$ V into $12$ V. The primary coil has $1000$ turns. How many turns are on the secondary coil?`], [["$N_s$", 50]],
            [R`$N_s = N_p \times \dfrac{V_s}{V_p}$`, R`$N_s = N_p \times \dfrac{V_s}{V_p}$`], [[R`$N_s = 1000 \times \dfrac{12}{240}$`, R`$= 50$`], [R`$N_s = 1000 \times \dfrac{12}{240}$`, R`$= 50$`]]),
          Qm("gpq-em-4", 1, [R`Yn rheol llaw chwith Fleming, beth mae'r bawd yn ei ddangos?`, R`In Fleming's left-hand rule, what does the thumb show?`], [[R`Cyfeiriad y grym (mudiant)`, R`The direction of the force (motion)`], [R`Cyfeiriad y maes`, R`The direction of the field`], [R`Cyfeiriad y cerrynt`, R`The direction of the current`]],
            [R`Bys cyntaf: Maes. Ail fys: Cerrynt.`, R`First finger: Field. Second finger: Current.`], [[R`Bawd $=$ Mudiant, h.y. cyfeiriad y grym.`], [R`Thumb $=$ Motion, i.e. the direction of the force.`]]),
          Qm("gpq-em-5", 1, [R`Pa newid fyddai'n gwneud i fodur d.c. droi'n gyflymach?`, R`Which change would make a d.c. motor turn faster?`], [[R`Cynyddu'r cerrynt`, R`Increasing the current`], [R`Cildroi'r cerrynt`, R`Reversing the current`], [R`Defnyddio magnet gwannach`, R`Using a weaker magnet`]],
            [R`$F = BIl$: beth sy'n gwneud y grym yn fwy?`, R`$F = BIl$: what makes the force bigger?`], [[R`Mae mwy o gerrynt yn rhoi grym mwy ar y coil.`], [R`More current gives a bigger force on the coil.`]]),
          Qm("gpq-em-6", 1, [R`Pam mai dim ond gyda cherrynt eiledol mae newidydd yn gweithio?`, R`Why does a transformer only work with alternating current?`], [[R`Mae angen maes magnetig sy'n newid i anwytho foltedd yn y coil eilaidd`, R`A changing magnetic field is needed to induce a voltage in the secondary coil`], [R`Mae cerrynt union yn rhy fawr`, R`Direct current is too large`], [R`Dydy'r craidd haearn ddim yn gweithio gyda d.c.`, R`The iron core doesn't work with d.c.`]],
            [R`Mae anwythiad yn digwydd pan mae'r maes yn newid.`, R`Induction happens when the field changes.`], [[R`Mae a.c. yn gwneud maes sy'n newid yn gyson, sy'n anwytho foltedd yn y coil eilaidd.`], [R`a.c. makes a constantly changing field, which induces a voltage in the secondary coil.`]])
        ],
        c: [
          ["Maes magnet barrau", "Bar magnet field", "Llinellau o N i S y tu allan i'r magnet.", "Lines from N to S outside the magnet."],
          ["Electromagnet", "Electromagnet", "Solenoid gyda chraidd haearn; magnet y gellir ei droi ymlaen ac i ffwrdd.", "A solenoid with an iron core; a magnet that can be switched on and off."],
          ["Effaith modur", "Motor effect", "Mae gwifren sy'n cario cerrynt mewn maes magnetig yn teimlo grym.", "A current-carrying wire in a magnetic field feels a force."],
          ["Rheol llaw chwith Fleming", "Fleming's left-hand rule", "Bys cyntaf: Maes; ail fys: Cerrynt; bawd: Mudiant.", "First finger: Field; second finger: Current; thumb: Motion."],
          ["Grym ar wifren", "Force on a wire", "$F = BIl$", "$F = BIl$"],
          ["Cymudadur hollt", "Split-ring commutator", "Yn cildroi'r cerrynt bob hanner tro fel bod modur d.c. yn dal i droi.", "Reverses the current every half turn so a d.c. motor keeps turning."],
          ["Anwythiad electromagnetig", "Electromagnetic induction", "Anwytho foltedd drwy symud gwifren mewn maes neu newid y maes.", "Inducing a voltage by moving a wire in a field or changing the field."],
          ["Hafaliad newidydd", "Transformer equation", "$\\dfrac{V_p}{V_s} = \\dfrac{N_p}{N_s}$", "$\\dfrac{V_p}{V_s} = \\dfrac{N_p}{N_s}$"]
        ]
      }
    ]
  });
})();
