// WJEC GCSE The Sciences (Double Award): the two physics units, as the subject "sciphys" ("The Sciences: Physics").
// Unit 3: Physics – Forces, Motion and the Universe (1 h 15 min, 56 marks). Unit 6: Physics – Waves, Electricity and Energy (1 h 15 min, 64 marks).
// Higher and Foundation tiers. Topics shared with GCSE Physics are copied from gcse-p1.js / gcse-p2.js under new ids ("gs…"),
// so progress and banks stay separate per course; topics only in The Sciences are written here. Original questions; g = 10 N/kg.
(() => {
  const R = String.raw;
  const all = (window.UNITS || []).flatMap((u) => u.topics);
  const copy = (from, id, cy, en) => {
    const t = all.find((x) => x.id === from);
    if (!t) return null;
    const c = JSON.parse(JSON.stringify({ n: t.n, q: t.q, c: t.c || [] }));
    c.q.forEach((q) => { q.id = "s" + id.slice(2) + "-" + q.id; });
    return Object.assign({ id, cy: cy || t.cy, en: en || t.en, from }, c);
  };
  const Qn = (id, m, q, a, h, s) => ({ id, m, q, a, h, s });
  const Qm = (id, m, q, o, h, s) => ({ id, m, q, o, k: 0, h, s });

  const stores = {
    id: "gs3-stores", cy: "Egni: storau, pŵer, cost a storio", en: "Energy: stores, power, cost and storage",
    n: [
      [R`**Storau egni:** cinetig, potensial disgyrchiant, elastig, thermol, cemegol, niwclear, magnetig, electrostatig. **Pedwar llwybr** trosglwyddo: mecanyddol (grym), trydanol, gwresogi, pelydriad. Mae cyfanswm yr egni'n gyson; mae egni sy'n cael ei "wastraffu" yn mynd i'r amgylchedd, fel arfer yn wres.`, R`**Energy stores:** kinetic, gravitational potential, elastic, thermal, chemical, nuclear, magnetic, electrostatic. **Four pathways** of transfer: mechanical (a force), electrical, heating, radiation. The total energy stays constant; "wasted" energy goes to the surroundings, usually as heat.`],
      [R`**Pŵer** $=$ egni wedi'i drosglwyddo $\div$ amser (W $=$ J/s). **Unedau (kWh)** $=$ pŵer (kW) $\times$ amser (h); **cost** $=$ unedau $\times$ cost yr uned.`, R`**Power** $=$ energy transferred $\div$ time (W $=$ J/s). **Units (kWh)** $=$ power (kW) $\times$ time (h); **cost** $=$ units $\times$ cost per unit.`],
      [R`**Inswleiddio ac ad-dalu:** mae inswleiddio'n lleihau trosglwyddo egni drwy wresogi. **Amser ad-dalu** $=$ cost gosod $\div$ arbediad y flwyddyn.`, R`**Insulation and payback:** insulation reduces energy transfer by heating. **Payback time** $=$ installation cost $\div$ saving per year.`],
      [R`**Storio egni ar gyfer y grid:** **batris** mawr; **storfa bwmp** (pwmpio dŵr i fyny i gronfa pan mae galw'n isel, ei ryddhau drwy dyrbinau pan mae galw'n uchel). **Tanwyddau amgen:** biodanwyddau, hydrogen. **Niwclear:** dim CO$_2$ ond gwastraff hirdymor a chwestiynau moesegol.`, R`**Storing energy for the grid:** large **batteries**; **pumped storage** (pump water up to a reservoir when demand is low, release it through turbines when demand is high). **Alternative fuels:** biofuels, hydrogen. **Nuclear:** no CO$_2$ but long-term waste and ethical questions.`]
    ],
    q: [
      Qn("gsq-st-1", 1, [R`Mae modur yn trosglwyddo $3000$ J mewn $60$ s. Cyfrifwch ei bŵer.`, R`A motor transfers $3000$ J in $60$ s. Calculate its power.`], [["$P$ / W", 50]], [R`Pŵer $=$ egni $\div$ amser`, R`Power $=$ energy $\div$ time`], [[R`$3000 \div 60 = 50$ W`], [R`$3000 \div 60 = 50$ W`]]),
      Qn("gsq-st-2", 2, [R`Mae gwresogydd $2$ kW ymlaen am $5$ awr. Mae trydan yn costio $30$c yr uned. Cyfrifwch y gost mewn punnoedd.`, R`A $2$ kW heater is on for $5$ hours. Electricity costs $30$p per unit. Calculate the cost in pounds.`], [["cost / £", 3, 0.005]], [R`Unedau $=$ kW $\times$ h`, R`Units $=$ kW $\times$ h`], [[R`$2 \times 5 = 10$ kWh`, R`$10 \times 30 = 300$c $=$ £$3.00$`], [R`$2 \times 5 = 10$ kWh`, R`$10 \times 30 = 300$p $=$ £$3.00$`]]),
      Qm("gsq-st-3", 1, [R`Ym mha storfa egni mae sbring wedi'i ymestyn yn storio egni?`, R`In which energy store does a stretched spring store energy?`], [[R`Elastig`, R`Elastic`], [R`Cinetig`, R`Kinetic`], [R`Thermol`, R`Thermal`]], [R`Mae wedi newid siâp.`, R`It has changed shape.`], [[R`Mae gwrthrych wedi'i ymestyn neu wedi'i wasgu yn storio egni elastig.`], [R`A stretched or squashed object stores elastic energy.`]]),
      Qm("gsq-st-4", 1, [R`Beth yw pwrpas gorsaf storfa bwmp?`, R`What is the purpose of a pumped storage station?`], [[R`Storio egni pan mae galw'n isel a'i ryddhau pan mae galw'n uchel`, R`To store energy when demand is low and release it when demand is high`], [R`Cynhyrchu trydan o wynt`, R`To generate electricity from wind`], [R`Lleihau'r foltedd ar gyfer cartrefi`, R`To lower the voltage for homes`]], [R`Meddyliwch am ddŵr yn cael ei bwmpio i fyny'r mynydd.`, R`Think of water being pumped up the mountain.`], [[R`Mae dŵr yn cael ei bwmpio i fyny pan mae trydan dros ben, a'i ryddhau drwy dyrbinau pan mae angen trydan yn gyflym.`], [R`Water is pumped up when there is spare electricity, and released through turbines when electricity is needed quickly.`]]),
      Qn("gsq-st-5", 2, [R`Mae tegell $1.5$ kW ymlaen am $2$ funud. Cyfrifwch yr egni mae'n ei drosglwyddo mewn jouleau.`, R`A $1.5$ kW kettle is on for $2$ minutes. Calculate the energy it transfers in joules.`], [["$E$ / J", 180000]], [R`$E = Pt$, gyda W ac eiliadau.`, R`$E = Pt$, with W and seconds.`], [[R`$1500 \times 120$`, R`$= 180\,000$ J`], [R`$1500 \times 120$`, R`$= 180\,000$ J`]]),
      Qm("gsq-st-6", 1, [R`Mae tegell trydan yn berwi dŵr. Pa ddau lwybr trosglwyddo egni sy'n digwydd?`, R`An electric kettle boils water. Which two energy transfer pathways happen?`], [[R`Trydanol, yna gwresogi`, R`Electrical, then heating`], [R`Mecanyddol, yna pelydriad`, R`Mechanical, then radiation`], [R`Pelydriad, yna trydanol`, R`Radiation, then electrical`]], [R`Mae cerrynt yn llifo, yna mae'r elfen yn cynhesu'r dŵr.`, R`A current flows, then the element heats the water.`], [[R`Trydanol i'r elfen, yna gwresogi i'r dŵr (storfa thermol).`], [R`Electrical to the element, then heating to the water (thermal store).`]])
    ],
    c: [
      ["Storau egni", "Energy stores", "Cinetig, potensial disgyrchiant, elastig, thermol, cemegol, niwclear, magnetig, electrostatig.", "Kinetic, gravitational potential, elastic, thermal, chemical, nuclear, magnetic, electrostatic."],
      ["Llwybrau trosglwyddo egni", "Energy transfer pathways", "Mecanyddol, trydanol, gwresogi, pelydriad.", "Mechanical, electrical, heating, radiation."],
      ["Cadwraeth egni", "Conservation of energy", "Dydy egni ddim yn cael ei greu na'i ddinistrio, dim ond ei drosglwyddo.", "Energy is not created or destroyed, only transferred."],
      ["Pŵer", "Power", "Egni wedi'i drosglwyddo $\\div$ amser (W).", "Energy transferred $\\div$ time (W)."],
      ["Cost trydan", "Cost of electricity", "Unedau (kWh) $\\times$ cost yr uned.", "Units (kWh) $\\times$ cost per unit."],
      ["Amser ad-dalu", "Payback time", "Cost gosod $\\div$ arbediad y flwyddyn.", "Installation cost $\\div$ saving per year."],
      ["Storfa bwmp", "Pumped storage", "Pwmpio dŵr i fyny pan mae galw'n isel; ei ryddhau drwy dyrbinau pan mae galw'n uchel.", "Pump water up when demand is low; release it through turbines when demand is high."],
      ["Tanwyddau amgen", "Alternative fuels", "E.e. biodanwyddau a hydrogen, yn lle tanwyddau ffosil.", "E.g. biofuels and hydrogen, instead of fossil fuels."]
    ]
  };

  const ultra = {
    id: "gs3-ultrasound", cy: "Cyfnod, uwchsain a radar", en: "Period, ultrasound and radar",
    n: [
      [R`**Cyfnod** $T$: yr amser ar gyfer un don gyfan (s). **Cyfnod** $= \dfrac{1}{\text{amledd}}$, $T = \dfrac1f$. Ar graff dadleoliad–amser, darllenwch y cyfnod o frig i frig.`, R`**Period** $T$: the time for one whole wave (s). **Period** $= \dfrac{1}{\text{frequency}}$, $T = \dfrac1f$. On a displacement–time graph, read the period from peak to peak.`],
      [R`**Uwchsain:** sain ag amledd uwch na $20\,000$ Hz ($20$ kHz), sy'n rhy uchel i bobl ei chlywed. Mae'n adlewyrchu wrth ffiniau rhwng defnyddiau.`, R`**Ultrasound:** sound with a frequency above $20\,000$ Hz ($20$ kHz), too high for people to hear. It reflects at boundaries between materials.`],
      [R`**Adleisiau:** pellter $= \dfrac{\text{buanedd} \times \text{amser}}{2}$, oherwydd bod y don yn teithio yno **ac yn ôl**. Defnyddiau: canfod craciau mewn metel, mesur dyfnder gwely'r môr (sonar), ac ecoleoli (ystlumod, dolffiniaid).`, R`**Echoes:** distance $= \dfrac{\text{speed} \times \text{time}}{2}$, because the wave travels there **and back**. Uses: detecting cracks in metal, measuring the depth of the seabed (sonar), and echolocation (bats, dolphins).`],
      [R`**Radar:** mae tonnau radio neu ficrodonnau'n cael eu hanfon allan ac yn adlewyrchu oddi ar awyrennau neu longau. Mae amser yr adlais (ar $3 \times 10^8$ m/s) yn rhoi'r pellter.`, R`**Radar:** radio waves or microwaves are sent out and reflect off aircraft or ships. The echo time (at $3 \times 10^8$ m/s) gives the distance.`]
    ],
    q: [
      Qn("gsq-us-1", 1, [R`Amledd ton yw $50$ Hz. Cyfrifwch ei chyfnod.`, R`A wave has a frequency of $50$ Hz. Calculate its period.`], [["$T$ / s", 0.02]], [R`$T = \dfrac1f$`, R`$T = \dfrac1f$`], [[R`$T = 1 \div 50 = 0.02$ s`], [R`$T = 1 \div 50 = 0.02$ s`]]),
      Qn("gsq-us-2", 1, [R`Cyfnod ton yw $0.004$ s. Cyfrifwch ei hamledd.`, R`A wave has a period of $0.004$ s. Calculate its frequency.`], [["$f$ / Hz", 250]], [R`$f = \dfrac1T$`, R`$f = \dfrac1T$`], [[R`$f = 1 \div 0.004 = 250$ Hz`], [R`$f = 1 \div 0.004 = 250$ Hz`]]),
      Qn("gsq-us-3", 2, [R`Mae llong yn anfon pwls uwchsain i lawr. Mae'r adlais yn dod yn ôl ar ôl $0.8$ s. Buanedd sain mewn dŵr y môr yw $1500$ m/s. Cyfrifwch ddyfnder y môr.`, R`A ship sends an ultrasound pulse down. The echo returns after $0.8$ s. The speed of sound in seawater is $1500$ m/s. Calculate the depth of the sea.`], [["$d$ / m", 600]], [R`Rhannwch â $2$: yno ac yn ôl.`, R`Divide by $2$: there and back.`], [[R`$1500 \times 0.8 = 1200$ m`, R`$1200 \div 2 = 600$ m`], [R`$1500 \times 0.8 = 1200$ m`, R`$1200 \div 2 = 600$ m`]]),
      Qn("gsq-us-4", 2, [R`Mae pwls radar yn dod yn ôl o awyren ar ôl $0.0002$ s. Cyfrifwch bellter yr awyren. ($c = 3 \times 10^8$ m/s)`, R`A radar pulse returns from an aircraft after $0.0002$ s. Calculate the distance of the aircraft. ($c = 3 \times 10^8$ m/s)`], [["$d$ / m", 30000]], [R`Pellter $=$ buanedd $\times$ amser $\div 2$`, R`Distance $=$ speed $\times$ time $\div 2$`], [[R`$3 \times 10^8 \times 0.0002 = 60\,000$ m`, R`$\div 2 = 30\,000$ m`], [R`$3 \times 10^8 \times 0.0002 = 60\,000$ m`, R`$\div 2 = 30\,000$ m`]]),
      Qm("gsq-us-5", 1, [R`Beth yw uwchsain?`, R`What is ultrasound?`], [[R`Sain ag amledd uwch na $20\,000$ Hz`, R`Sound with a frequency above $20\,000$ Hz`], [R`Golau uwchfioled`, R`Ultraviolet light`], [R`Sain uchel iawn ei sŵn`, R`Very loud sound`]], [R`Mae'n ymwneud ag amledd, nid cryfder.`, R`It is about frequency, not loudness.`], [[R`Uwchsain: amledd uwchlaw terfyn clyw dynol ($20$ kHz).`], [R`Ultrasound: frequency above the limit of human hearing ($20$ kHz).`]]),
      Qm("gsq-us-6", 1, [R`Wrth gyfrifo pellter o adlais, pam rydych chi'n rhannu â $2$?`, R`When working out a distance from an echo, why do you divide by $2$?`], [[R`Mae'r don yn teithio yno ac yn ôl`, R`The wave travels there and back`], [R`Mae hanner y don yn cael ei amsugno`, R`Half the wave is absorbed`], [R`Mae'r buanedd yn haneru ar ôl adlewyrchu`, R`The speed halves after reflecting`]], [R`Meddyliwch am lwybr y pwls.`, R`Think about the path of the pulse.`], [[R`Mae'r amser yn cynnwys y daith allan a'r daith yn ôl.`], [R`The time includes the journey out and the journey back.`]])
    ],
    c: [
      ["Cyfnod", "Period", "Yr amser ar gyfer un don gyfan; $T = \\dfrac1f$.", "The time for one whole wave; $T = \\dfrac1f$."],
      ["Uwchsain", "Ultrasound", "Sain ag amledd uwch na $20\\,000$ Hz.", "Sound with a frequency above $20\\,000$ Hz."],
      ["Pellter o adlais", "Distance from an echo", "Buanedd $\\times$ amser $\\div 2$.", "Speed $\\times$ time $\\div 2$."],
      ["Sonar", "Sonar", "Uwchsain i fesur dyfnder y môr neu ganfod gwrthrychau o dan y dŵr.", "Ultrasound to measure the depth of the sea or find objects underwater."],
      ["Canfod craciau", "Detecting cracks", "Mae uwchsain yn adlewyrchu oddi ar grac y tu mewn i fetel, gan roi adlais cynnar.", "Ultrasound reflects off a crack inside metal, giving an early echo."],
      ["Ecoleoli", "Echolocation", "Ystlumod a dolffiniaid yn defnyddio adleisiau uwchsain i ddod o hyd i bethau.", "Bats and dolphins using ultrasound echoes to find things."],
      ["Radar", "Radar", "Tonnau radio neu ficrodonnau'n adlewyrchu oddi ar awyrennau i fesur eu pellter.", "Radio waves or microwaves reflecting off aircraft to measure their distance."],
      ["Terfyn clyw dynol", "Limit of human hearing", "Tua $20$ Hz i $20\\,000$ Hz.", "About $20$ Hz to $20\\,000$ Hz."]
    ]
  };

  const observe = {
    id: "gs3-observe", cy: "Arsylwi'r Bydysawd", en: "Observing the Universe",
    n: [
      [R`Mae **telesgopau** yn casglu golau a phelydriad EM arall o wrthrychau pell. Mae drych neu lens mwy yn casglu mwy o olau, felly gallwn weld gwrthrychau pylach.`, R`**Telescopes** collect light and other EM radiation from distant objects. A bigger mirror or lens collects more light, so we can see fainter objects.`],
      [R`**Telesgopau ar y ddaear:** rhatach, yn gallu bod yn fawr iawn, yn hawdd eu cynnal. Ond mae'r atmosffer yn **aneglur** y ddelwedd (sêr yn "pefrio"), yn **amsugno** rhai tonfeddi (pelydrau X, UV, llawer o isgoch), ac mae cymylau a thywydd yn amharu.`, R`**Ground-based telescopes:** cheaper, can be very large, easy to maintain. But the atmosphere **blurs** the image (stars "twinkle"), **absorbs** some wavelengths (X-rays, UV, much infrared), and clouds and weather get in the way.`],
      [R`**Telesgopau yn y gofod:** dim aneglurder atmosfferig, dim tywydd, ac yn gallu arsylwi tonfeddi sy'n cael eu hamsugno gan yr atmosffer. Ond maen nhw'n ddrud iawn i'w lansio ac yn anodd eu trwsio.`, R`**Space telescopes:** no atmospheric blurring, no weather, and can observe wavelengths absorbed by the atmosphere. But they are very expensive to launch and hard to repair.`],
      [R`**Llygredd golau:** golau o drefi'n gwasgaru yn yr awyr, gan guddio sêr pŵl. Felly mae arsyllfeydd yn cael eu hadeiladu ar fynyddoedd uchel, pell, sych (uwchben llawer o'r atmosffer a'r cymylau).`, R`**Light pollution:** light from towns scatters in the sky, hiding faint stars. So observatories are built on high, remote, dry mountains (above much of the atmosphere and the clouds).`]
    ],
    q: [
      Qm("gsq-ob-1", 1, [R`Beth yw prif fantais telesgop yn y gofod?`, R`What is the main advantage of a telescope in space?`], [[R`Does dim aneglurder gan yr atmosffer`, R`There is no blurring by the atmosphere`], [R`Mae'n rhatach i'w adeiladu`, R`It is cheaper to build`], [R`Mae'n haws ei drwsio`, R`It is easier to repair`]], [R`Beth sydd rhwng telesgop ar y ddaear a'r sêr?`, R`What is between a telescope on the ground and the stars?`], [[R`Mae'r atmosffer yn aneglur delweddau ac yn amsugno rhai tonfeddi.`], [R`The atmosphere blurs images and absorbs some wavelengths.`]]),
      Qm("gsq-ob-2", 1, [R`Pam mae telesgopau pelydr X yn gorfod bod yn y gofod?`, R`Why do X-ray telescopes have to be in space?`], [[R`Mae atmosffer y Ddaear yn amsugno pelydrau X`, R`The Earth's atmosphere absorbs X-rays`], [R`Mae pelydrau X yn rhy araf`, R`X-rays are too slow`], [R`Mae llygredd golau'n eu cuddio`, R`Light pollution hides them`]], [R`Nid yw pob ton EM yn cyrraedd y ddaear.`, R`Not every EM wave reaches the ground.`], [[R`Mae'r atmosffer yn ein hamddiffyn rhag pelydrau X, ond felly ni all telesgop ar y ddaear eu canfod.`], [R`The atmosphere protects us from X-rays, but so a telescope on the ground can't detect them.`]]),
      Qm("gsq-ob-3", 1, [R`Beth yw llygredd golau?`, R`What is light pollution?`], [[R`Golau artiffisial yn yr awyr sy'n ei gwneud yn anodd gweld sêr pŵl`, R`Artificial light in the sky that makes it hard to see faint stars`], [R`Golau'r Haul yn adlewyrchu oddi ar y Lleuad`, R`Sunlight reflecting off the Moon`], [R`Mwg o ffatrïoedd`, R`Smoke from factories`]], [R`Pam mae'n haws gweld sêr yng nghefn gwlad?`, R`Why is it easier to see stars in the countryside?`], [[R`Mae golau o strydoedd ac adeiladau'n gwasgaru yn yr atmosffer.`], [R`Light from streets and buildings scatters in the atmosphere.`]]),
      Qm("gsq-ob-4", 1, [R`Pam mae arsyllfeydd yn aml ar ben mynyddoedd uchel?`, R`Why are observatories often on top of high mountains?`], [[R`Maen nhw uwchben llawer o'r atmosffer a'r cymylau, ac ymhell o oleuadau trefi`, R`They are above much of the atmosphere and the clouds, and far from town lights`], [R`Maen nhw'n agosach at y sêr`, R`They are closer to the stars`], [R`Mae'r aer yn gynhesach yno`, R`The air is warmer there`]], [R`Meddyliwch am yr aer, y cymylau a'r golau.`, R`Think about the air, the clouds and the light.`], [[R`Llai o atmosffer i aneglur y ddelwedd, llai o gymylau, a llai o lygredd golau.`], [R`Less atmosphere to blur the image, fewer clouds, and less light pollution.`]]),
      Qn("gsq-ob-5", 1, [R`Mae diamedr drych telesgop yn dyblu. Sawl gwaith yn fwy o olau mae'n ei gasglu?`, R`The diameter of a telescope's mirror doubles. How many times more light does it collect?`], [["", 4]], [R`Mae golau'n cael ei gasglu gan yr arwynebedd.`, R`Light is collected by the area.`], [[R`Arwynebedd $\propto d^2$, felly $2^2 = 4$`], [R`Area $\propto d^2$, so $2^2 = 4$`]]),
      Qn("gsq-ob-6", 2, [R`Mae golau'n cymryd $500$ s i gyrraedd o'r Haul. Cyfrifwch bellter yr Haul. ($c = 3 \times 10^8$ m/s)`, R`Light takes $500$ s to arrive from the Sun. Calculate the distance to the Sun. ($c = 3 \times 10^8$ m/s)`], [["$d$ / m", 1.5e11, 1e8]], [R`Pellter $=$ buanedd $\times$ amser`, R`Distance $=$ speed $\times$ time`], [[R`$3 \times 10^8 \times 500$`, R`$= 1.5 \times 10^{11}$ m`], [R`$3 \times 10^8 \times 500$`, R`$= 1.5 \times 10^{11}$ m`]])
    ],
    c: [
      ["Telesgop", "Telescope", "Offeryn sy'n casglu golau neu belydriad EM arall o wrthrychau pell.", "An instrument that collects light or other EM radiation from distant objects."],
      ["Mantais telesgop ar y ddaear", "Advantage of a ground-based telescope", "Rhatach, mwy, ac yn haws ei gynnal a'i uwchraddio.", "Cheaper, bigger, and easier to maintain and upgrade."],
      ["Anfantais telesgop ar y ddaear", "Disadvantage of a ground-based telescope", "Mae'r atmosffer yn aneglur ac yn amsugno rhai tonfeddi; tywydd a chymylau.", "The atmosphere blurs and absorbs some wavelengths; weather and clouds."],
      ["Mantais telesgop yn y gofod", "Advantage of a space telescope", "Dim aneglurder atmosfferig; yn gallu gweld pob tonfedd.", "No atmospheric blurring; can see all wavelengths."],
      ["Anfantais telesgop yn y gofod", "Disadvantage of a space telescope", "Drud iawn i'w lansio ac anodd ei drwsio.", "Very expensive to launch and hard to repair."],
      ["Llygredd golau", "Light pollution", "Golau artiffisial yn yr awyr sy'n cuddio sêr pŵl.", "Artificial light in the sky that hides faint stars."],
      ["Pam mae sêr yn pefrio?", "Why do stars twinkle?", "Mae'r atmosffer symudol yn plygu'r golau mewn ffyrdd sy'n newid o hyd.", "The moving atmosphere bends the light in constantly changing ways."],
      ["Ble mae arsyllfeydd?", "Where are observatories?", "Ar fynyddoedd uchel, pell a sych.", "On high, remote, dry mountains."]
    ]
  };

  const colour = {
    id: "gs6-colour", cy: "Golau, lliw a hidlyddion", en: "Light, colour and filters",
    n: [
      [R`Pan mae golau'n taro arwyneb, gall gael ei **adlewyrchu**, ei **amsugno** neu ei **drawsyrru** (mynd drwodd). Mae'n **plygu** (plygiant) wrth newid buanedd mewn cyfrwng newydd.`, R`When light hits a surface, it can be **reflected**, **absorbed** or **transmitted** (go through). It **bends** (refraction) when it changes speed in a new medium.`],
      [R`Mae golau gwyn yn gymysgedd o bob lliw. Mae gwrthrych yn edrych yn **goch** oherwydd ei fod yn **adlewyrchu golau coch** ac yn amsugno'r lliwiau eraill. Mae gwrthrych gwyn yn adlewyrchu pob lliw; mae gwrthrych du yn amsugno pob lliw.`, R`White light is a mixture of all colours. An object looks **red** because it **reflects red light** and absorbs the other colours. A white object reflects all colours; a black object absorbs all colours.`],
      [R`**Hidlydd** lliw yn **trawsyrru** ei liw ei hun yn unig ac yn amsugno'r gweddill. Mae golau gwyn drwy hidlydd glas yn dod allan yn las.`, R`A colour **filter** **transmits** only its own colour and absorbs the rest. White light through a blue filter comes out blue.`],
      [R`**Lliwiau mewn golau lliw:** mae crys coch mewn golau glas yn edrych yn **ddu** (does dim golau coch i'w adlewyrchu). Mae gwrthrych gwyn mewn golau coch yn edrych yn goch. **Adlewyrchiad mewnol cyflawn:** o gyfrwng mwy dwys i lai dwys, ongl drawiad > ongl gritigol.`, R`**Colours in coloured light:** a red shirt in blue light looks **black** (there is no red light to reflect). A white object in red light looks red. **Total internal reflection:** from denser to less dense medium, angle of incidence > critical angle.`]
    ],
    q: [
      Qm("gsq-col-1", 1, [R`Pam mae crys coch yn edrych yn goch mewn golau gwyn?`, R`Why does a red shirt look red in white light?`], [[R`Mae'n adlewyrchu golau coch ac yn amsugno'r lliwiau eraill`, R`It reflects red light and absorbs the other colours`], [R`Mae'n amsugno golau coch`, R`It absorbs red light`], [R`Mae'n allyrru golau coch`, R`It gives out red light`]], [R`Y lliw rydych chi'n ei weld yw'r lliw sy'n cyrraedd eich llygad.`, R`The colour you see is the colour that reaches your eye.`], [[R`Dim ond golau coch sy'n cael ei adlewyrchu i'r llygad.`], [R`Only red light is reflected to the eye.`]]),
      Qm("gsq-col-2", 1, [R`Sut mae crys coch yn edrych mewn golau glas?`, R`What does a red shirt look like in blue light?`], [[R`Du`, R`Black`], [R`Coch`, R`Red`], [R`Porffor`, R`Purple`]], [R`Pa olau sydd ar gael iddo ei adlewyrchu?`, R`What light is there for it to reflect?`], [[R`Mae'n amsugno'r golau glas a does dim golau coch i'w adlewyrchu, felly mae'n edrych yn ddu.`], [R`It absorbs the blue light and there is no red light to reflect, so it looks black.`]]),
      Qm("gsq-col-3", 1, [R`Mae golau gwyn yn mynd drwy hidlydd gwyrdd. Pa olau sy'n dod allan?`, R`White light passes through a green filter. What light comes out?`], [[R`Gwyrdd yn unig`, R`Green only`], [R`Gwyn`, R`White`], [R`Pob lliw ac eithrio gwyrdd`, R`Every colour except green`]], [R`Mae hidlydd yn trawsyrru ei liw ei hun.`, R`A filter transmits its own colour.`], [[R`Mae'r hidlydd yn amsugno'r lliwiau eraill ac yn trawsyrru gwyrdd.`], [R`The filter absorbs the other colours and transmits green.`]]),
      Qm("gsq-col-4", 1, [R`Sut mae darn o bapur gwyn yn edrych mewn golau coch?`, R`What does a piece of white paper look like in red light?`], [[R`Coch`, R`Red`], [R`Gwyn`, R`White`], [R`Du`, R`Black`]], [R`Mae gwyn yn adlewyrchu pob lliw sy'n ei daro.`, R`White reflects every colour that hits it.`], [[R`Dim ond golau coch sy'n ei daro, felly dim ond coch sy'n cael ei adlewyrchu.`], [R`Only red light hits it, so only red is reflected.`]]),
      Qm("gsq-col-5", 1, [R`Beth sy'n achosi plygiant?`, R`What causes refraction?`], [[R`Golau'n newid buanedd wrth fynd i gyfrwng newydd`, R`Light changing speed as it enters a new medium`], [R`Golau'n adlewyrchu oddi ar ddrych`, R`Light reflecting off a mirror`], [R`Golau'n cael ei amsugno`, R`Light being absorbed`]], [R`Meddyliwch am olau'n mynd o aer i wydr.`, R`Think of light going from air into glass.`], [[R`Mae newid buanedd yn gwneud i'r golau newid cyfeiriad.`], [R`A change of speed makes the light change direction.`]]),
      Qm("gsq-col-6", 1, [R`Ongl gritigol gwydr yw $42°$. Mae golau yn y gwydr yn taro'r arwyneb ar $55°$. Beth sy'n digwydd?`, R`The critical angle of glass is $42°$. Light inside the glass hits the surface at $55°$. What happens?`], [[R`Adlewyrchiad mewnol cyflawn`, R`Total internal reflection`], [R`Mae'n plygu allan i'r aer`, R`It refracts out into the air`], [R`Mae'n cael ei amsugno`, R`It is absorbed`]], [R`Cymharwch â'r ongl gritigol.`, R`Compare with the critical angle.`], [[R`$55° > 42°$, felly adlewyrchiad mewnol cyflawn.`], [R`$55° > 42°$, so total internal reflection.`]])
    ],
    c: [
      ["Adlewyrchu, amsugno, trawsyrru", "Reflect, absorb, transmit", "Y tri pheth all ddigwydd i olau wrth daro defnydd.", "The three things that can happen to light hitting a material."],
      ["Pam mae gwrthrych yn goch?", "Why is an object red?", "Mae'n adlewyrchu golau coch ac yn amsugno'r lliwiau eraill.", "It reflects red light and absorbs the other colours."],
      ["Gwrthrych gwyn", "White object", "Adlewyrchu pob lliw.", "Reflects all colours."],
      ["Gwrthrych du", "Black object", "Amsugno pob lliw.", "Absorbs all colours."],
      ["Hidlydd lliw", "Colour filter", "Trawsyrru ei liw ei hun yn unig.", "Transmits only its own colour."],
      ["Coch mewn golau glas", "Red in blue light", "Edrych yn ddu.", "Looks black."],
      ["Plygiant", "Refraction", "Golau'n plygu wrth newid buanedd mewn cyfrwng newydd.", "Light bending as it changes speed in a new medium."],
      ["Amodau adlewyrchiad mewnol cyflawn", "Conditions for total internal reflection", "O gyfrwng mwy dwys i lai dwys; ongl drawiad > ongl gritigol.", "From denser to less dense; angle of incidence > critical angle."]
    ]
  };

  const imaging = {
    id: "gs6-imaging", cy: "Delweddu meddygol", en: "Medical imaging",
    n: [
      [R`**Pelydrau X:** maen nhw'n mynd drwy feinwe meddal ond yn cael eu **hamsugno gan esgyrn**, felly mae esgyrn yn gwneud "cysgod" gwyn ar y ddelwedd. Maen nhw'n ïoneiddio, felly mae dos bach o risg.`, R`**X-rays:** they pass through soft tissue but are **absorbed by bone**, so bones make a white "shadow" on the image. They are ionising, so there is a small dose risk.`],
      [R`**Sgan CT:** llawer o ddelweddau pelydr X o onglau gwahanol, wedi'u cyfuno gan gyfrifiadur i wneud **delwedd 3D** fanwl. Dos llawer **uwch** na phelydr X sengl.`, R`**CT scan:** many X-ray images from different angles, combined by a computer to make a detailed **3D image**. A much **higher** dose than a single X-ray.`],
      [R`**Camera gama:** mae'r claf yn cael **olinydd** sy'n allyrru gama (hanner oes fer). Mae'r camera'n canfod ble mae'r olinydd yn casglu, gan ddangos **sut mae organ yn gweithio**, nid dim ond ei siâp.`, R`**Gamma camera:** the patient is given a gamma-emitting **tracer** (short half-life). The camera detects where the tracer collects, showing **how an organ is working**, not just its shape.`],
      [R`**Uwchsain:** adleisiau o ffiniau meinwe; **dim pelydriad ïoneiddio**, felly mae'n ddiogel ar gyfer babanod yn y groth. **Endosgop:** ffibrau optegol i weld y tu mewn heb lawdriniaeth fawr. Mae dewis y dull yn pwyso a mesur y manylder yn erbyn y risg.`, R`**Ultrasound:** echoes from tissue boundaries; **no ionising radiation**, so it is safe for babies in the womb. **Endoscope:** optical fibres to see inside without major surgery. Choosing a method weighs the detail against the risk.`]
    ],
    q: [
      Qm("gsq-img-1", 1, [R`Pam mae esgyrn yn edrych yn wyn ar ddelwedd pelydr X?`, R`Why do bones look white on an X-ray image?`], [[R`Mae esgyrn yn amsugno pelydrau X`, R`Bones absorb X-rays`], [R`Mae esgyrn yn allyrru golau`, R`Bones give out light`], [R`Mae pelydrau X yn mynd yn syth drwy esgyrn`, R`X-rays go straight through bones`]], [R`Ble mae'r pelydrau X yn cyrraedd y synhwyrydd?`, R`Where do the X-rays reach the detector?`], [[R`Mae llai o belydrau X yn cyrraedd y synhwyrydd y tu ôl i esgyrn, gan adael ardal wen.`], [R`Fewer X-rays reach the detector behind bones, leaving a white area.`]]),
      Qm("gsq-img-2", 1, [R`Pa ddull delweddu sydd orau i weld babi yn y groth?`, R`Which imaging method is best for seeing a baby in the womb?`], [[R`Uwchsain`, R`Ultrasound`], [R`Sgan CT`, R`CT scan`], [R`Pelydr X`, R`X-ray`]], [R`Mae angen dull heb belydriad ïoneiddio.`, R`A method with no ionising radiation is needed.`], [[R`Dydy uwchsain ddim yn ïoneiddio, felly mae'n ddiogel i'r babi.`], [R`Ultrasound is not ionising, so it is safe for the baby.`]]),
      Qm("gsq-img-3", 1, [R`Pa fath o olinydd sy'n cael ei roi i glaf cyn defnyddio camera gama?`, R`What kind of tracer is given to a patient before using a gamma camera?`], [[R`Allyrrydd gama gyda hanner oes fer`, R`A gamma emitter with a short half-life`], [R`Allyrrydd alffa gyda hanner oes hir`, R`An alpha emitter with a long half-life`], [R`Allyrrydd beta gyda hanner oes hir`, R`A beta emitter with a long half-life`]], [R`Rhaid iddo ddod allan o'r corff a diflannu'n gyflym.`, R`It must get out of the body and fade quickly.`], [[R`Mae gama'n gallu cael ei ganfod y tu allan i'r corff; mae hanner oes fer yn lleihau'r dos.`], [R`Gamma can be detected outside the body; a short half-life reduces the dose.`]]),
      Qm("gsq-img-4", 1, [R`Beth yw prif anfantais sgan CT o'i gymharu â phelydr X sengl?`, R`What is the main disadvantage of a CT scan compared with a single X-ray?`], [[R`Dos llawer uwch o belydriad ïoneiddio`, R`A much higher dose of ionising radiation`], [R`Mae'n rhoi llai o fanylder`, R`It gives less detail`], [R`Dydy e ddim yn gallu dangos esgyrn`, R`It can't show bones`]], [R`Mae CT yn defnyddio llawer o ddelweddau pelydr X.`, R`CT uses many X-ray images.`], [[R`Mae llawer o ddelweddau'n golygu dos llawer mwy.`], [R`Many images mean a much bigger dose.`]]),
      Qn("gsq-img-5", 1, [R`Dos pelydr X o'r frest yw $0.02$ mSv a dos sgan CT yw $7$ mSv. Sawl gwaith yn fwy yw dos y sgan CT?`, R`A chest X-ray dose is $0.02$ mSv and a CT scan dose is $7$ mSv. How many times bigger is the CT dose?`], [["", 350]], [R`Rhannwch.`, R`Divide.`], [[R`$7 \div 0.02 = 350$`], [R`$7 \div 0.02 = 350$`]]),
      Qn("gsq-img-6", 2, [R`Mae gan olinydd actifedd o $400$ MBq a hanner oes o $6$ awr. Beth yw'r actifedd ar ôl $24$ awr?`, R`A tracer has an activity of $400$ MBq and a half-life of $6$ hours. What is the activity after $24$ hours?`], [["$A$ / MBq", 25]], [R`Sawl hanner oes yw $24$ awr?`, R`How many half-lives is $24$ hours?`], [[R`$4$ hanner oes`, R`$400 \to 200 \to 100 \to 50 \to 25$ MBq`], [R`$4$ half-lives`, R`$400 \to 200 \to 100 \to 50 \to 25$ MBq`]])
    ],
    c: [
      ["Pelydr X", "X-ray image", "Esgyrn yn amsugno pelydrau X ac yn gwneud cysgod gwyn.", "Bones absorb X-rays and make a white shadow."],
      ["Sgan CT", "CT scan", "Llawer o ddelweddau pelydr X yn gwneud delwedd 3D; dos uchel.", "Many X-ray images make a 3D image; high dose."],
      ["Camera gama", "Gamma camera", "Canfod olinydd sy'n allyrru gama i ddangos sut mae organ yn gweithio.", "Detects a gamma-emitting tracer to show how an organ is working."],
      ["Olinydd ar gyfer camera gama", "Tracer for a gamma camera", "Allyrrydd gama, hanner oes fer.", "Gamma emitter, short half-life."],
      ["Uwchsain mewn meddygaeth", "Ultrasound in medicine", "Adleisiau o ffiniau meinwe; dim pelydriad ïoneiddio.", "Echoes from tissue boundaries; no ionising radiation."],
      ["Endosgop", "Endoscope", "Ffibrau optegol i weld y tu mewn i'r corff.", "Optical fibres to see inside the body."],
      ["Pa ddull sy'n ddiogel ar gyfer babanod heb eu geni?", "Which method is safe for unborn babies?", "Uwchsain.", "Ultrasound."],
      ["Pwyso a mesur dull delweddu", "Weighing up an imaging method", "Faint o fanylder sydd ei angen yn erbyn y risg o'r dos.", "How much detail is needed against the risk of the dose."]
    ]
  };

  const U3 = [copy("gp-motion", "gs3-motion"), copy("gp-generate", "gs3-generate"), stores, copy("gp-newton", "gs3-forces", "Grymoedd a deddfau Newton", "Forces and Newton's laws"), copy("gp-waves", "gs3-waves"), ultra, copy("gp-stars", "gs3-stars"), observe].filter(Boolean);
  const U6 = [copy("gp-radiation", "gs6-radiation"), copy("gp-halflife", "gs6-halflife"), copy("gp-tir", "gs6-tir"), colour, imaging, copy("gp-circuits", "gs6-circuits"), copy("gp-work", "gs6-work"), copy("gp-em", "gs6-em"), copy("gp-universe", "gs6-universe")].filter(Boolean);
  (window.UNITS = window.UNITS || []).push(
    { id: "gs3", subj: "sciphys", gcse: true, cy: "Uned 3: Ffiseg – Grymoedd, Mudiant a'r Bydysawd", en: "Unit 3: Physics – Forces, Motion and the Universe", short: { cy: "Uned 3", en: "Unit 3" }, topics: U3 },
    { id: "gs6", subj: "sciphys", gcse: true, cy: "Uned 6: Ffiseg – Tonnau, Trydan ac Egni", en: "Unit 6: Physics – Waves, Electricity and Energy", short: { cy: "Uned 6", en: "Unit 6" }, topics: U6 }
  );
})();
