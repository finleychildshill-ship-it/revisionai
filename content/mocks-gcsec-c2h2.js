// GCSE Chemistry mock: Unit 2, Higher tier, paper 2. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gc2h-m2", gcse: true, subj: "chemistry", unit: "gc2", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "7",
    t: ["Arholiad ffug 2: Uned 2, Haen Uwch", "Mock exam 2: Unit 2, Higher tier"],
    qs: [
      { topic: "gc-bonding", q: [R`Mae'r tabl yn dangos priodweddau pedwar sylwedd.

| Sylwedd | Ymdoddbwynt / °C | Dargludo fel solid | Dargludo fel hylif |
|---|---|---|---|
| A | $-182$ | ✗ | ✗ |
| B | $1083$ | ✓ | ✓ |
| C | $801$ | ✗ | ✓ |
| D | $3550$ | ✗ | ✗ |`, R`The table shows the properties of four substances.

| Substance | Melting point / °C | Conducts as a solid | Conducts as a liquid |
|---|---|---|---|
| A | $-182$ | ✗ | ✗ |
| B | $1083$ | ✓ | ✓ |
| C | $801$ | ✗ | ✓ |
| D | $3550$ | ✗ | ✗ |`], p: [
        T("(a)", 4, R`Nodwch adeiledd pob sylwedd (moleciwlau syml, ïonig enfawr, cofalent enfawr, metelig).`, R`State the structure of each substance (simple molecular, giant ionic, giant covalent, metallic).`, [W(R`A: moleciwlau syml`, R`A: simple molecular`), W(R`B: metelig`, R`B: metallic`), W(R`C: ïonig enfawr`, R`C: giant ionic`), W(R`D: cofalent enfawr`, R`D: giant covalent`)]),
        T("(b)", 2, R`Esboniwch pam mae C yn dargludo pan yn hylif ond nid fel solid.`, R`Explain why C conducts as a liquid but not as a solid.`, [W(R`Yn y solid, mae'r ïonau'n sownd mewn dellten`, R`In the solid, the ions are fixed in a lattice`), W(R`Yn yr hylif, mae'r ïonau'n rhydd i symud a chludo gwefr`, R`In the liquid, the ions are free to move and carry charge`)]),
        T("(c)", 2, R`Esboniwch pam mae gan A ymdoddbwynt mor isel.`, R`Explain why A has such a low melting point.`, [W(R`Dim ond grymoedd rhyngfoleciwlaidd gwan sydd rhwng y moleciwlau`, R`There are only weak intermolecular forces between the molecules`), W(R`Mae angen ychydig iawn o egni i'w goresgyn (dydy'r bondiau cofalent ddim yn torri)`, R`Very little energy is needed to overcome them (the covalent bonds don't break)`)])] },

      { topic: "gc-bonding", q: [R`Mae defnyddiau clyfar yn newid eu priodweddau gyda'u hamgylchedd.`, R`Smart materials change their properties with their environment.`], p: [
        T("(a)", 3, R`Cysylltwch bob defnydd â defnydd posibl: aloi cof siâp; pigment ffotocromig; pigment thermocromig.`, R`Match each material with a possible use: shape memory alloy; photochromic pigment; thermochromic pigment.`, [W(R`Aloi cof siâp: fframiau sbectol / stentiau / gwifrau dannedd`, R`Shape memory alloy: glasses frames / stents / dental braces`), W(R`Ffotocromig: lensys sbectol haul`, R`Photochromic: sunglasses lenses`), W(R`Thermocromig: thermomedrau / mygiau / llwyau babanod`, R`Thermochromic: thermometers / mugs / baby spoons`)]),
        T("(b)", 2, R`Rhowch ddwy briodwedd graffîn sy'n ei wneud yn ddefnyddiol.`, R`Give two properties of graphene that make it useful.`, [W(R`Cryf iawn / ysgafn`, R`Very strong / light`), W(R`Dargludo trydan yn dda / tryloyw / hyblyg`, R`Conducts electricity well / transparent / flexible`)])] },

      { topic: "gc-acids", q: [R`Mae'r cwestiwn hwn am asidau.`, R`This question is about acids.`], p: [
        T("(a)", 2, R`Mae gan asid hydroclorig $0.1$ mol/dm³ pH $1$, ac mae gan asid ethanöig $0.1$ mol/dm³ pH $3$. Esboniwch y gwahaniaeth.`, R`$0.1$ mol/dm³ hydrochloric acid has pH $1$, and $0.1$ mol/dm³ ethanoic acid has pH $3$. Explain the difference.`, [W(R`Mae asid hydroclorig yn gryf: wedi'i ïoneiddio'n llwyr`, R`Hydrochloric acid is strong: fully ionised`), W(R`Mae asid ethanöig yn wan: wedi'i ïoneiddio'n rhannol, felly llai o ïonau $\mathrm{H^+}$`, R`Ethanoic acid is weak: partly ionised, so fewer $\mathrm{H^+}$ ions`)]),
        T("(b)", 2, R`Ysgrifennwch hafaliad cytbwys ar gyfer sodiwm carbonad ac asid hydroclorig.`, R`Write a balanced equation for sodium carbonate and hydrochloric acid.`, [S(R`$\mathrm{Na_2CO_3 + 2HCl}$`), S(R`$\mathrm{\to 2NaCl + H_2O + CO_2}$`)]),
        N("(c)", 3, R`Mae $20.0$ cm³ o asid sylffwrig $0.050$ mol/dm³ yn niwtralu $25.0$ cm³ o sodiwm hydrocsid. Cyfrifwch grynodiad y sodiwm hydrocsid. ($\mathrm{H_2SO_4 + 2NaOH \to Na_2SO_4 + 2H_2O}$)`, R`$20.0$ cm³ of $0.050$ mol/dm³ sulfuric acid neutralises $25.0$ cm³ of sodium hydroxide. Calculate the concentration of the sodium hydroxide. ($\mathrm{H_2SO_4 + 2NaOH \to Na_2SO_4 + 2H_2O}$)`, [A("mol/dm³", 0.08, 0.0005)], [W(R`Molau asid $= 0.050 \times 0.0200 = 0.00100$`, R`Moles acid $= 0.050 \times 0.0200 = 0.00100$`), W(R`Molau NaOH $= 2 \times 0.00100 = 0.00200$`, R`Moles NaOH $= 2 \times 0.00100 = 0.00200$`), S(R`$0.00200 \div 0.0250 = 0.080$ mol/dm³`)])] },

      { topic: "gc-acids", q: [R`Mae myfyriwr eisiau gwneud crisialau copr sylffad o gopr(II) ocsid ac asid sylffwrig.`, R`A student wants to make copper sulfate crystals from copper(II) oxide and sulfuric acid.`], p: [
        T("(a)", 4, R`Disgrifiwch ddull i wneud crisialau sych, pur.`, R`Describe a method to make dry, pure crystals.`, [W(R`Cynhesu'r asid sylffwrig ac ychwanegu copr ocsid nes bod gormodedd (dim mwy'n hydoddi)`, R`Warm the sulfuric acid and add copper oxide until in excess (no more dissolves)`), W(R`Hidlo i gael gwared ar y copr ocsid gormodol`, R`Filter to remove the excess copper oxide`), W(R`Anweddu'r hidlif yn rhannol (e.e. dros faddon dŵr)`, R`Partly evaporate the filtrate (e.g. over a water bath)`), W(R`Gadael i oeri a chrisialu, yna hidlo a sychu rhwng papur hidlo`, R`Leave to cool and crystallise, then filter and dry between filter paper`)]),
        T("(b)", 1, R`Pa liw yw'r hydoddiant copr sylffad?`, R`What colour is the copper sulfate solution?`, [W(R`Glas`, R`Blue`)]),
        N("(c)", 2, R`Y cynnyrch damcaniaethol oedd $12.5$ g a'r cynnyrch gwirioneddol oedd $9.0$ g. Cyfrifwch y cynnyrch canrannol.`, R`The theoretical yield was $12.5$ g and the actual yield was $9.0$ g. Calculate the percentage yield.`, [A("%", 72)], [S(R`$\dfrac{9.0}{12.5} \times 100$`), S(R`$= 72\%$`)])] },

      { topic: "gc-metals", q: [R`Mae'r cwestiwn hwn am fetelau.`, R`This question is about metals.`], p: [
        T("(a)", 2, R`Esboniwch pam mae alwminiwm yn gwrthsefyll cyrydiad er ei fod yn fetel adweithiol.`, R`Explain why aluminium resists corrosion even though it is a reactive metal.`, [W(R`Mae haen denau o alwminiwm ocsid yn ffurfio ar yr arwyneb`, R`A thin layer of aluminium oxide forms on the surface`), W(R`Mae'n atal ocsigen a dŵr rhag cyrraedd y metel oddi tano`, R`It stops oxygen and water reaching the metal underneath`)]),
        T("(b)", 2, R`Ysgrifennwch yr hanner-hafaliadau ar gyfer yr electrodau wrth electrolysu alwminiwm ocsid.`, R`Write the half-equations for the electrodes in the electrolysis of aluminium oxide.`, [W(R`Catod: $\mathrm{Al^{3+} + 3e^- \to Al}$`, R`Cathode: $\mathrm{Al^{3+} + 3e^- \to Al}$`), W(R`Anod: $\mathrm{2O^{2-} \to O_2 + 4e^-}$`, R`Anode: $\mathrm{2O^{2-} \to O_2 + 4e^-}$`)]),
        N("(c)", 3, R`Cyfrifwch fàs yr alwminiwm a gynhyrchir o $204$ tunnell o alwminiwm ocsid, $\mathrm{Al_2O_3}$. ($A_r$: Al $= 27$, O $= 16$)`, R`Calculate the mass of aluminium produced from $204$ tonnes of aluminium oxide, $\mathrm{Al_2O_3}$. ($A_r$: Al $= 27$, O $= 16$)`, [A("tunnell|tonnes", 108)], [S(R`$M_r = 102$`), W(R`Mae $102$ tunnell yn cynnwys $54$ tunnell Al`, R`$102$ tonnes contains $54$ tonnes Al`), S(R`$204 \times \dfrac{54}{102} = 108$`)])] },

      { topic: "gc-energy", q: [R`Mae hydrogen yn cael ei ystyried yn danwydd y dyfodol.`, R`Hydrogen is being considered as a fuel of the future.`], p: [
        N("(a)", 3, R`$\mathrm{2H_2 + O_2 \to 2H_2O}$. Egnïon bond (kJ/mol): H–H $436$, O=O $498$, O–H $464$. Cyfrifwch $\Delta H$.`, R`$\mathrm{2H_2 + O_2 \to 2H_2O}$. Bond energies (kJ/mol): H–H $436$, O=O $498$, O–H $464$. Calculate $\Delta H$.`, [A("kJ/mol", -486)], [W(R`Torri: $2(436) + 498 = 1370$`, R`Broken: $2(436) + 498 = 1370$`), W(R`Gwneud: $4(464) = 1856$`, R`Made: $4(464) = 1856$`), S(R`$1370 - 1856 = -486$ kJ/mol`)]),
        T("(b)", 3, R`Rhowch un fantais a dwy anfantais o ddefnyddio hydrogen fel tanwydd ceir.`, R`Give one advantage and two disadvantages of using hydrogen as a car fuel.`, [W(R`Mantais: dim ond dŵr yw'r cynnyrch / dim CO$_2$`, R`Advantage: the only product is water / no CO$_2$`), W(R`Anfantais: anodd ei storio (nwy, angen gwasgedd uchel)`, R`Disadvantage: hard to store (a gas, needs high pressure)`), W(R`Anfantais: fflamadwy iawn / ychydig o orsafoedd llenwi / yn aml wedi'i wneud o danwyddau ffosil`, R`Disadvantage: very flammable / few filling stations / often made from fossil fuels`)])] },

      { topic: "gc-crude", q: [R`Mae plastigau'n bwysig iawn ond maen nhw'n achosi problemau.`, R`Plastics are very important but they cause problems.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Disgrifiwch sut mae poly(ethen) yn cael ei wneud o olew crai, gan gynnwys cracio a pholymeriad, a gwerthuswch ffyrdd o ddelio â gwastraff plastig.`, R`Describe how poly(ethene) is made from crude oil, including cracking and polymerisation, and evaluate ways of dealing with plastic waste.`],
          ind: [[R`Distyllu ffracsiynol yn gwahanu olew crai'n ffracsiynau`, R`Fractional distillation separates crude oil into fractions`], [R`Cracio: torri hydrocarbonau hir (e.e. o nafftha) gyda gwres a chatalydd i wneud alcanau llai ac alcenau fel ethen`, R`Cracking: breaking long hydrocarbons (e.g. from naphtha) with heat and a catalyst to make smaller alkanes and alkenes such as ethene`], [R`Polymeriad adio: bond dwbl C=C ethen yn agor, llawer o fonomerau'n uno`, R`Addition polymerisation: ethene's C=C double bond opens, many monomers join`], [R`Tirlenwi: hawdd ond mae plastig yn anfioddiraddadwy, yn cymryd lle am gannoedd o flynyddoedd`, R`Landfill: easy but plastic is non-biodegradable, takes up space for hundreds of years`], [R`Llosgi: rhyddhau egni ond CO$_2$ a nwyon gwenwynig`, R`Burning: releases energy but CO$_2$ and toxic gases`], [R`Ailgylchu: arbed olew crai ond rhaid didoli; plastigau bioddiraddadwy fel opsiwn arall`, R`Recycling: saves crude oil but must be sorted; biodegradable plastics as another option`]],
          lv: LV(R`disgrifiad cywir o gracio **a** pholymeriad adio, **a** gwerthusiad o o leiaf ddau ddull gwaredu gyda manteision ac anfanteision.`, R`a correct description of cracking **and** addition polymerisation, **and** an evaluation of at least two disposal methods with advantages and disadvantages.`, R`un o'r prosesau wedi'i disgrifio'n dda gydag un dull gwaredu, **neu** gwerthusiad da heb y prosesau.`, R`one of the processes described well with one disposal method, **or** a good evaluation without the processes.`, R`un neu ddau bwynt, e.e. mae plastig yn dod o olew.`, R`one or two points, e.g. plastic comes from oil.`) }] },

      { topic: "gc-crude", q: [R`Mae'r cwestiwn hwn am alcanau ac alcoholau.`, R`This question is about alkanes and alcohols.`], p: [
        T("(a)", 2, R`Rhowch fformiwla gyffredinol yr alcanau a fformiwla'r alcan gyda $7$ atom carbon.`, R`Give the general formula of the alkanes and the formula of the alkane with $7$ carbon atoms.`, [S(R`$\mathrm{C_nH_{2n+2}}$`), S(R`$\mathrm{C_7H_{16}}$`)]),
        T("(b)", 2, R`Cydbwyswch: $\mathrm{C_2H_6 + O_2 \to CO_2 + H_2O}$`, R`Balance: $\mathrm{C_2H_6 + O_2 \to CO_2 + H_2O}$`, [S(R`$\mathrm{2C_2H_6 + 7O_2}$`), S(R`$\mathrm{\to 4CO_2 + 6H_2O}$`)]),
        T("(c)", 2, R`Rhowch ddwy ffordd o wneud ethanol.`, R`Give two ways of making ethanol.`, [W(R`Eplesu siwgr gyda burum`, R`Fermenting sugar with yeast`), W(R`Hydradu ethen gydag ager a chatalydd`, R`Hydrating ethene with steam and a catalyst`)])] },

      { topic: "gc-revers", q: [R`Mae'r cwestiwn hwn am wrteithiau.`, R`This question is about fertilisers.`], p: [
        N("(a)", 2, R`Cyfrifwch ganran y nitrogen yn ôl màs yn amoniwm sylffad, $\mathrm{(NH_4)_2SO_4}$ ($M_r = 132$), i $1$ lle degol.`, R`Calculate the percentage of nitrogen by mass in ammonium sulfate, $\mathrm{(NH_4)_2SO_4}$ ($M_r = 132$), to $1$ decimal place.`, [A("%", 21.2, 0.06)], [S(R`$\dfrac{28}{132} \times 100$`), S(R`$= 21.2\%$`)]),
        T("(b)", 1, R`Mae amoniwm nitrad yn $35\%$ nitrogen. Pa wrtaith sy'n rhoi mwy o nitrogen fesul kg?`, R`Ammonium nitrate is $35\%$ nitrogen. Which fertiliser gives more nitrogen per kg?`, [W(R`Amoniwm nitrad`, R`Ammonium nitrate`)]),
        T("(c)", 2, R`Ysgrifennwch hafaliad cytbwys ar gyfer gwneud amoniwm sylffad o amonia ac asid sylffwrig.`, R`Write a balanced equation for making ammonium sulfate from ammonia and sulfuric acid.`, [S(R`$\mathrm{2NH_3 + H_2SO_4}$`), S(R`$\mathrm{\to (NH_4)_2SO_4}$`)]),
        T("(d)", 2, R`Pam mae angen i ffermwyr ddefnyddio gwrteithiau'n ofalus?`, R`Why do farmers need to use fertilisers carefully?`, [W(R`Gall gormodedd olchi i afonydd`, R`Excess can wash into rivers`), W(R`Gan achosi ewtroffigedd: twf algâu, diffyg ocsigen, pysgod yn marw`, R`Causing eutrophication: algal growth, lack of oxygen, fish dying`)])] },
      { topic: "gc-revers", q: [R`Mae'r graff yn dangos canran yr amonia ar ecwilibriwm: ar $200$ atm, $350\,°\mathrm{C}$ yn rhoi $45\%$, $450\,°\mathrm{C}$ yn rhoi $28\%$, $550\,°\mathrm{C}$ yn rhoi $15\%$.`, R`The graph shows the percentage of ammonia at equilibrium: at $200$ atm, $350\,°\mathrm{C}$ gives $45\%$, $450\,°\mathrm{C}$ gives $28\%$, $550\,°\mathrm{C}$ gives $15\%$.`], p: [
        T("(a)", 2, R`Disgrifiwch y duedd ac esboniwch hi gan ddefnyddio'r ffaith bod yr adwaith ymlaen yn ecsothermig.`, R`Describe the trend and explain it using the fact that the forward reaction is exothermic.`, [W(R`Mae cynnyrch yn gostwng wrth i'r tymheredd godi`, R`Yield falls as temperature rises`), W(R`Mae tymheredd uwch yn ffafrio'r adwaith endothermig (yn ôl)`, R`Higher temperature favours the endothermic (reverse) reaction`)]),
        T("(b)", 2, R`Pam mae'r diwydiant yn dewis $450\,°\mathrm{C}$ er bod $350\,°\mathrm{C}$ yn rhoi mwy?`, R`Why does industry choose $450\,°\mathrm{C}$ even though $350\,°\mathrm{C}$ gives more?`, [W(R`Ar $350\,°\mathrm{C}$ mae'r gyfradd yn rhy araf`, R`At $350\,°\mathrm{C}$ the rate is too slow`), W(R`Mae $450\,°\mathrm{C}$ yn rhoi cynnyrch derbyniol yn ddigon cyflym: cyfaddawd`, R`$450\,°\mathrm{C}$ gives an acceptable yield fast enough: a compromise`)]),
        T("(c)", 2, R`Esboniwch sut mae ailgylchu nwyon sydd heb adweithio'n gwneud y broses yn fwy effeithlon.`, R`Explain how recycling unreacted gases makes the process more efficient.`, [W(R`Dim ond tua $15\%$ sy'n troi'n amonia mewn un pasiad`, R`Only about $15\%$ turns into ammonia in one pass`), W(R`Mae'r nitrogen a'r hydrogen yn cael eu pasio drwy'r adweithydd eto, felly mae bron y cyfan yn troi'n amonia yn y pen draw`, R`The nitrogen and hydrogen are passed through the reactor again, so nearly all eventually becomes ammonia`)]),
        T("(d)", 1, R`Beth yw effaith y catalydd haearn ar y cynnyrch ar ecwilibriwm?`, R`What is the effect of the iron catalyst on the yield at equilibrium?`, [W(R`Dim effaith: mae'n cyflymu cyrraedd ecwilibriwm yn unig`, R`No effect: it only speeds up reaching equilibrium`)])] },
      { topic: "gc-acids", q: [R`Mae technegydd yn profi tri hydoddiant heb label, X, Y a Z.

| Prawf | X | Y | Z |
|---|---|---|---|
| Sodiwm hydrocsid | gwaddod glas | gwaddod gwyrdd | dim gwaddod; nwy â'r gwres |
| Bariwm clorid | gwaddod gwyn | dim | dim |
| Arian nitrad | dim | gwaddod gwyn | gwaddod hufen |`, R`A technician tests three unlabelled solutions, X, Y and Z.

| Test | X | Y | Z |
|---|---|---|---|
| Sodium hydroxide | blue precipitate | green precipitate | no precipitate; gas on warming |
| Barium chloride | white precipitate | none | none |
| Silver nitrate | none | white precipitate | cream precipitate |`], p: [
        T("(a)", 3, R`Enwch X, Y a Z.`, R`Name X, Y and Z.`, [W(R`X: copr(II) sylffad`, R`X: copper(II) sulfate`), W(R`Y: haearn(II) clorid`, R`Y: iron(II) chloride`), W(R`Z: amoniwm bromid`, R`Z: ammonium bromide`)]),
        T("(b)", 2, R`Disgrifiwch sut i brofi'r nwy o Z.`, R`Describe how to test the gas from Z.`, [W(R`Dal papur litmws coch llaith yn y nwy`, R`Hold damp red litmus paper in the gas`), W(R`Mae'n troi'n las (amonia)`, R`It turns blue (ammonia)`)]),
        T("(c)", 2, R`Ysgrifennwch hafaliad ïonig ar gyfer ffurfio'r gwaddod glas.`, R`Write an ionic equation for the formation of the blue precipitate.`, [S(R`$\mathrm{Cu^{2+}(aq) + 2OH^-(aq)}$`), S(R`$\mathrm{\to Cu(OH)_2(s)}$`)])] },
      { topic: "gc-metals", q: [R`Mae haearn yn rhydu pan mae mewn cysylltiad ag ocsigen a dŵr.`, R`Iron rusts when in contact with oxygen and water.`], p: [
        T("(a)", 2, R`Rhowch ddwy ffordd o atal rhydu.`, R`Give two ways of preventing rusting.`, [W(R`Paent / olew / plastig (rhwystr)`, R`Paint / oil / plastic (a barrier)`), W(R`Galfaneiddio gyda sinc / amddiffyniad aberthol`, R`Galvanising with zinc / sacrificial protection`)]),
        T("(b)", 2, R`Esboniwch pam mae sinc yn amddiffyn haearn hyd yn oed os yw'r haen sinc yn cael ei chrafu.`, R`Explain why zinc protects iron even if the zinc layer is scratched.`, [W(R`Mae sinc yn fwy adweithiol na haearn`, R`Zinc is more reactive than iron`), W(R`Felly mae'r sinc yn cael ei ocsidio yn lle'r haearn (amddiffyniad aberthol)`, R`So the zinc is oxidised instead of the iron (sacrificial protection)`)]),
        T("(c)", 1, R`Pam nad yw'r haearn yn y ffwrnais chwyth yn bur?`, R`Why is the iron from the blast furnace not pure?`, [W(R`Mae'n cynnwys tua $4\%$ carbon ac amhureddau eraill, sy'n ei wneud yn frau`, R`It contains about $4\%$ carbon and other impurities, which make it brittle`)]),
        T("(d)", 2, R`Mae dur yn aloi o haearn. Esboniwch pam mae aloi yn galetach na'r metel pur.`, R`Steel is an alloy of iron. Explain why an alloy is harder than the pure metal.`, [W(R`Mae atomau o feintiau gwahanol yn tarfu ar yr haenau rheolaidd`, R`Atoms of different sizes disrupt the regular layers`), W(R`Felly mae'n anoddach i'r haenau lithro dros ei gilydd`, R`So it is harder for the layers to slide over each other`)])] }
    ]
  });
})();
