// GCSE Chemistry mock: Unit 2, Foundation tier, paper 1. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gc2f-m1", gcse: true, subj: "chemistry", unit: "gc2", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "6",
    t: ["Arholiad ffug 1: Uned 2, Haen Sylfaenol", "Mock exam 1: Unit 2, Foundation tier"],
    qs: [
      { topic: "gc-bonding", q: [R`Mae'r cwestiwn hwn am fondio.`, R`This question is about bonding.`], p: [
        T("(a)", 3, R`Pa fath o fondio sydd ym mhob un: sodiwm clorid; methan; copr?`, R`What type of bonding is in each: sodium chloride; methane; copper?`, [W(R`Sodiwm clorid: ïonig`, R`Sodium chloride: ionic`), W(R`Methan: cofalent`, R`Methane: covalent`), W(R`Copr: metelig`, R`Copper: metallic`)]),
        T("(b)", 2, R`Mae sodiwm yn ffurfio ïon $\mathrm{Na^+}$. Esboniwch sut.`, R`Sodium forms a $\mathrm{Na^+}$ ion. Explain how.`, [W(R`Mae'n colli un electron`, R`It loses one electron`), W(R`O'i blisgyn allanol, felly mae ganddo fwy o brotonau nag electronau`, R`From its outer shell, so it has more protons than electrons`)]),
        T("(c)", 2, R`Rhowch ddwy briodwedd metelau.`, R`Give two properties of metals.`, [W(R`Dargludo trydan / gwres`, R`Conduct electricity / heat`), W(R`Hydrin / hydwyth / sgleiniog / ymdoddbwynt uchel`, R`Malleable / ductile / shiny / high melting point`)]),
        PK("(d)", 1, R`Pa un sy'n dargludo trydan?`, R`Which one conducts electricity?`, [[R`Graffit`, R`Graphite`], [R`Diemwnt`, R`Diamond`], [R`Sylffwr`, R`Sulfur`], [R`Dŵr pur`, R`Pure water`]], [0], [W(R`Graffit`, R`Graphite`)]),
        T("(e)", 2, R`Beth yw nanoronynnau, a rhowch un defnydd ohonyn nhw.`, R`What are nanoparticles, and give one use of them.`, [W(R`Gronynnau bach iawn ($1$–$100$ nm)`, R`Very small particles ($1$–$100$ nm)`), W(R`Eli haul / sanau gwrthfacteria / catalyddion`, R`Sunscreen / antibacterial socks / catalysts`)])] },

      { topic: "gc-acids", q: [R`Mae'r cwestiwn hwn am asidau ac alcalïau.`, R`This question is about acids and alkalis.`], p: [
        T("(a)", 3, R`Cysylltwch bob pH â'i ddisgrifiad: pH $1$; pH $7$; pH $13$.`, R`Match each pH with its description: pH $1$; pH $7$; pH $13$.`, [W(R`pH $1$: asid cryf`, R`pH $1$: strong acid`), W(R`pH $7$: niwtral`, R`pH $7$: neutral`), W(R`pH $13$: alcali cryf`, R`pH $13$: strong alkali`)]),
        T("(b)", 2, R`Cwblhewch: asid $+$ alcali $\to$ \_\_\_\_\_ $+$ \_\_\_\_\_`, R`Complete: acid $+$ alkali $\to$ \_\_\_\_\_ $+$ \_\_\_\_\_`, [W(R`halen`, R`salt`), W(R`dŵr`, R`water`)]),
        T("(c)", 2, R`Enwch yr halen sy'n cael ei wneud o asid nitrig a photasiwm hydrocsid, ac o asid sylffwrig a sinc.`, R`Name the salt made from nitric acid and potassium hydroxide, and from sulfuric acid and zinc.`, [W(R`Potasiwm nitrad`, R`Potassium nitrate`), W(R`Sinc sylffad`, R`Zinc sulfate`)]),
        T("(d)", 1, R`Pa nwy sy'n cael ei wneud pan mae metel yn adweithio ag asid?`, R`Which gas is made when a metal reacts with an acid?`, [W(R`Hydrogen`, R`Hydrogen`)])] },

      { topic: "gc-acids", q: [R`Mae technegydd yn ychwanegu sodiwm hydrocsid at hydoddiannau gwahanol.`, R`A technician adds sodium hydroxide to different solutions.`], p: [
        T("(a)", 3, R`Pa ïon metel sy'n rhoi gwaddod: glas; gwyrdd; brown-coch?`, R`Which metal ion gives a precipitate that is: blue; green; red-brown?`, [W(R`Glas: $\mathrm{Cu^{2+}}$`, R`Blue: $\mathrm{Cu^{2+}}$`), W(R`Gwyrdd: $\mathrm{Fe^{2+}}$`, R`Green: $\mathrm{Fe^{2+}}$`), W(R`Brown-coch: $\mathrm{Fe^{3+}}$`, R`Red-brown: $\mathrm{Fe^{3+}}$`)]),
        T("(b)", 2, R`Sut ydych chi'n profi am ïonau carbonad?`, R`How do you test for carbonate ions?`, [W(R`Ychwanegu asid: mae'n eferwi`, R`Add acid: it fizzes`), W(R`Mae'r nwy'n troi dŵr calch yn llaethog`, R`The gas turns limewater milky`)])] },

      { topic: "gc-metals", q: [R`Mae'r gyfres adweithedd yn dangos: potasiwm, sodiwm, calsiwm, magnesiwm, alwminiwm, (carbon), sinc, haearn, copr, aur.`, R`The reactivity series shows: potassium, sodium, calcium, magnesium, aluminium, (carbon), zinc, iron, copper, gold.`], p: [
        T("(a)", 2, R`Pa fetel yw'r mwyaf adweithiol, a pha un yw'r lleiaf?`, R`Which metal is the most reactive, and which is the least?`, [W(R`Mwyaf: potasiwm`, R`Most: potassium`), W(R`Lleiaf: aur`, R`Least: gold`)]),
        T("(b)", 2, R`Pa fetelau y gellir eu hechdynnu drwy wresogi gyda charbon? Rhowch ddau.`, R`Which metals can be extracted by heating with carbon? Give two.`, [W(R`Sinc / haearn`, R`Zinc / iron`), W(R`Copr`, R`Copper`)]),
        T("(c)", 2, R`Pam mae alwminiwm yn cael ei echdynnu drwy electrolysis?`, R`Why is aluminium extracted by electrolysis?`, [W(R`Mae'n fwy adweithiol na charbon`, R`It is more reactive than carbon`), W(R`Felly ni all carbon ei rydwytho`, R`So carbon can't reduce it`)]),
        T("(d)", 2, R`Mae haearn yn cael ei roi mewn copr sylffad. Beth fyddech chi'n ei weld?`, R`Iron is put in copper sulfate. What would you see?`, [W(R`Mae copr brown-coch yn ffurfio ar yr haearn`, R`Red-brown copper forms on the iron`), W(R`Mae'r glas yn pylu / troi'n wyrdd golau`, R`The blue fades / turns pale green`)]),
        T("(e)", 2, R`Rhowch ddau reswm dros ailgylchu caniau alwminiwm.`, R`Give two reasons for recycling aluminium cans.`, [W(R`Arbed egni (trydan)`, R`Saves energy (electricity)`), W(R`Arbed mwyn / llai o dirlenwi / llai o CO$_2$`, R`Saves ore / less landfill / less CO$_2$`)])] },

      { topic: "gc-energy", q: [R`Mae disgybl yn cymysgu hydoddiannau ac yn mesur y tymheredd.

| Adwaith | Cychwyn / °C | Diwedd / °C |
|---|---|---|
| A | $20$ | $34$ |
| B | $21$ | $14$ |
| C | $19$ | $27$ |`, R`A pupil mixes solutions and measures the temperature.

| Reaction | Start / °C | End / °C |
|---|---|---|
| A | $20$ | $34$ |
| B | $21$ | $14$ |
| C | $19$ | $27$ |`], p: [
        N("(a)", 1, R`Cyfrifwch y newid tymheredd ar gyfer A.`, R`Calculate the temperature change for A.`, [A("°C", 14)], [S(R`$34 - 20 = 14$`)]),
        T("(b)", 2, R`Pa adwaith sy'n endothermig? Rhowch reswm.`, R`Which reaction is endothermic? Give a reason.`, [S(R`B`), W(R`Mae'r tymheredd yn gostwng`, R`The temperature falls`)]),
        T("(c)", 1, R`Pa adwaith sy'n rhyddhau'r mwyaf o egni?`, R`Which reaction releases the most energy?`, [S(R`A`)]),
        T("(d)", 2, R`Pam mae'r disgybl yn defnyddio cwpan polystyren?`, R`Why does the pupil use a polystyrene cup?`, [W(R`Mae'n ynysydd`, R`It is an insulator`), W(R`Felly mae llai o wres yn cael ei golli neu ei ennill o'r amgylchedd`, R`So less heat is lost to or gained from the surroundings`)])] },

      { topic: "gc-crude", q: [R`Mae olew crai yn cael ei wahanu'n ffracsiynau defnyddiol.`, R`Crude oil is separated into useful fractions.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Disgrifiwch beth yw olew crai a sut mae'n cael ei wahanu, ac esboniwch sut mae priodweddau'r ffracsiynau'n newid i fyny'r golofn.`, R`Describe what crude oil is and how it is separated, and explain how the properties of the fractions change up the column.`],
          ind: [[R`Cymysgedd o hydrocarbonau (hydrogen a charbon yn unig)`, R`A mixture of hydrocarbons (hydrogen and carbon only)`], [R`Wedi'i ffurfio o organebau morol dros filiynau o flynyddoedd; anadnewyddadwy`, R`Formed from marine organisms over millions of years; non-renewable`], [R`Distyllu ffracsiynol: gwresogi'r olew i'w anweddu`, R`Fractional distillation: heating the oil to vaporise it`], [R`Mae'r anwedd yn codi ac yn cyddwyso ar uchderau gwahanol; mae'r golofn yn oerach ar y top`, R`The vapour rises and condenses at different heights; the column is cooler at the top`], [R`Ar y top: moleciwlau bach, berwbwynt isel, llifo'n hawdd, llosgi'n hawdd (nwy, petrol)`, R`At the top: small molecules, low boiling point, flow easily, burn easily (gas, petrol)`], [R`Ar y gwaelod: moleciwlau mawr, berwbwynt uchel, gludiog (bitwmen)`, R`At the bottom: large molecules, high boiling point, viscous (bitumen)`]],
          lv: LV(R`beth yw olew crai **a** sut mae distyllu ffracsiynol yn gweithio **a** sut mae o leiaf ddwy briodwedd yn newid.`, R`what crude oil is **and** how fractional distillation works **and** how at least two properties change.`, R`distyllu ffracsiynol wedi'i ddisgrifio gyda rhywfaint am y priodweddau.`, R`fractional distillation described with some of the properties.`, R`un neu ddau bwynt, e.e. mae olew crai yn cael ei wresogi.`, R`one or two points, e.g. crude oil is heated.`) }] },

      { topic: "gc-crude", q: [R`Mae'r cwestiwn hwn am alcanau ac alcenau.`, R`This question is about alkanes and alkenes.`], p: [
        T("(a)", 2, R`Beth yw'r gwahaniaeth rhwng alcan ac alcen?`, R`What is the difference between an alkane and an alkene?`, [W(R`Mae gan alcan fondiau sengl yn unig (dirlawn)`, R`An alkane has only single bonds (saturated)`), W(R`Mae gan alcen fond dwbl C=C (annirlawn)`, R`An alkene has a C=C double bond (unsaturated)`)]),
        T("(b)", 2, R`Beth sy'n digwydd pan mae dŵr bromin yn cael ei ysgwyd gydag ethen?`, R`What happens when bromine water is shaken with ethene?`, [W(R`Mae'n troi o oren`, R`It changes from orange`), W(R`I ddi-liw`, R`To colourless`)]),
        N("(c)", 1, R`Faint o atomau hydrogen sydd mewn bwtan, sydd â $4$ atom carbon? ($\mathrm{C_nH_{2n+2}}$)`, R`How many hydrogen atoms are in butane, which has $4$ carbon atoms? ($\mathrm{C_nH_{2n+2}}$)`, [A("", 10)], [S(R`$2 \times 4 + 2 = 10$`)]),
        T("(d)", 2, R`Pam mae hylosgi anghyflawn yn beryglus?`, R`Why is incomplete combustion dangerous?`, [W(R`Mae'n gwneud carbon monocsid`, R`It makes carbon monoxide`), W(R`Sy'n wenwynig ac heb arogl / lliw`, R`Which is toxic and has no smell / colour`)])] },

      { topic: "gc-revers", q: [R`Mae'r cwestiwn hwn am amonia.`, R`This question is about ammonia.`], p: [
        T("(a)", 2, R`Enwch y ddau nwy sy'n adweithio i wneud amonia, ac o ble maen nhw'n dod.`, R`Name the two gases that react to make ammonia, and where they come from.`, [W(R`Nitrogen, o'r aer`, R`Nitrogen, from the air`), W(R`Hydrogen, o nwy naturiol`, R`Hydrogen, from natural gas`)]),
        T("(b)", 1, R`Beth yw ystyr y symbol $\rightleftharpoons$?`, R`What does the symbol $\rightleftharpoons$ mean?`, [W(R`Mae'r adwaith yn gildroadwy`, R`The reaction is reversible`)]),
        T("(c)", 2, R`Rhowch ddau o'r amodau sy'n cael eu defnyddio yn y broses Haber.`, R`Give two of the conditions used in the Haber process.`, [W(R`$450\,°\mathrm{C}$ / $200$ atm`, R`$450\,°\mathrm{C}$ / $200$ atm`), W(R`Catalydd haearn`, R`Iron catalyst`)]),
        T("(d)", 1, R`Beth yw prif ddefnydd amonia?`, R`What is the main use of ammonia?`, [W(R`Gwneud gwrteithiau`, R`Making fertilisers`)])] },
      { topic: "gc-acids", q: [R`Mae disgybl yn gwneud crisialau copr sylffad.`, R`A pupil makes copper sulfate crystals.`], p: [
        T("(a)", 4, R`Rhowch y camau hyn yn y drefn gywir: hidlo; ychwanegu copr ocsid at asid cynnes nes nad yw mwy'n hydoddi; gadael i grisialu; anweddu'r hydoddiant yn rhannol.`, R`Put these steps in the right order: filter; add copper oxide to warm acid until no more dissolves; leave to crystallise; partly evaporate the solution.`, [W(R`1: ychwanegu copr ocsid at asid cynnes`, R`1: add copper oxide to warm acid`), W(R`2: hidlo`, R`2: filter`), W(R`3: anweddu'n rhannol`, R`3: partly evaporate`), W(R`4: gadael i grisialu`, R`4: leave to crystallise`)]),
        T("(b)", 1, R`Pam mae'r disgybl yn hidlo?`, R`Why does the pupil filter?`, [W(R`I gael gwared ar y copr ocsid sydd heb adweithio (gormodedd)`, R`To remove the unreacted (excess) copper oxide`)]),
        PK("(c)", 1, R`Pa liw yw crisialau copr sylffad?`, R`What colour are copper sulfate crystals?`, [[R`Glas`, R`Blue`], [R`Gwyn`, R`White`], [R`Coch`, R`Red`], [R`Gwyrdd`, R`Green`]], [0], [W(R`Glas`, R`Blue`)]),
        T("(d)", 2, R`Rhowch ddau fesur diogelwch.`, R`Give two safety measures.`, [W(R`Gwisgo sbectol ddiogelwch`, R`Wear safety glasses`), W(R`Peidio â berwi'n sych / gofalu am y fflam / sefyll i fyny`, R`Don't boil dry / take care with the flame / stand up`)])] },
      { topic: "gc-bonding", q: [R`Mae'r cwestiwn hwn am ddiemwnt a graffit, dwy ffurf ar garbon.`, R`This question is about diamond and graphite, two forms of carbon.`], p: [
        T("(a)", 2, R`Pam mae diemwnt yn cael ei ddefnyddio ar flaenau driliau?`, R`Why is diamond used on drill tips?`, [W(R`Mae'n galed iawn`, R`It is very hard`), W(R`Oherwydd bod pob atom carbon wedi'i fondio'n gryf i bedwar arall`, R`Because each carbon atom is strongly bonded to four others`)]),
        T("(b)", 2, R`Pam mae graffit yn feddal ac yn llithrig?`, R`Why is graphite soft and slippery?`, [W(R`Mae wedi'i wneud o haenau`, R`It is made of layers`), W(R`Gyda grymoedd gwan rhyngddynt, felly maen nhw'n llithro`, R`With weak forces between them, so they slide`)]),
        T("(c)", 2, R`Rhowch ddau ddefnydd o graffit.`, R`Give two uses of graphite.`, [W(R`Pensiliau`, R`Pencils`), W(R`Electrodau / iraid`, R`Electrodes / lubricant`)])] },
      { topic: "gc-energy", q: [R`Mae'r cwestiwn hwn am adweithiau ac egni.`, R`This question is about reactions and energy.`], p: [
        T("(a)", 2, R`Rhowch ddwy enghraifft o adweithiau ecsothermig.`, R`Give two examples of exothermic reactions.`, [W(R`Hylosgi / llosgi tanwydd`, R`Combustion / burning a fuel`), W(R`Niwtralu / resbiradaeth`, R`Neutralisation / respiration`)]),
        T("(b)", 2, R`Mae pecyn oer i anafiadau chwaraeon yn mynd yn oer. Esboniwch pam.`, R`A cold pack for sports injuries gets cold. Explain why.`, [W(R`Mae'r adwaith (hydoddi) y tu mewn yn endothermig`, R`The reaction (dissolving) inside is endothermic`), W(R`Mae'n cymryd egni o'r amgylchedd, felly mae'r tymheredd yn gostwng`, R`It takes energy from the surroundings, so the temperature falls`)]),
        N("(c)", 2, R`Mae tanwydd yn gwresogi $50$ g o ddŵr $20\,°\mathrm{C}$. Cyfrifwch yr egni. [egni $= m \times 4.2 \times \Delta T$]`, R`A fuel heats $50$ g of water by $20\,°\mathrm{C}$. Calculate the energy. [energy $= m \times 4.2 \times \Delta T$]`, [A("J", 4200)], [S(R`$50 \times 4.2 \times 20$`), S(R`$= 4200$ J`)]),
        T("(d)", 2, R`Rhowch un fantais ac un anfantais o ddefnyddio hydrogen fel tanwydd.`, R`Give one advantage and one disadvantage of using hydrogen as a fuel.`, [W(R`Mantais: dim ond dŵr yw'r cynnyrch`, R`Advantage: the only product is water`), W(R`Anfantais: anodd ei storio / fflamadwy`, R`Disadvantage: hard to store / flammable`)])] }
    ]
  });
})();
