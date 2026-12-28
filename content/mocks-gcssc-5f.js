// The Sciences (Double Award) chemistry mock: Unit 5, Foundation tier. 64 marks, 1 h 15 min.
// Original questions in WJEC style, not WJEC papers. No extended-response (QER) question. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gs5f-m1", gcse: true, subj: "scichem", unit: "gs5", mins: 75, kit: ["pen", "paper", "calc"], total: 64,
    t: ["Arholiad ffug: Uned 5, Haen Sylfaenol", "Mock exam: Unit 5, Foundation tier"],
    qs: [
      { topic: "gs5-bonding", q: [R`Mae'r cwestiwn hwn am fondio.`, R`This question is about bonding.`], p: [
        T("(a)", 3, R`Pa fath o fondio sydd ym mhob un: magnesiwm ocsid; dŵr; haearn?`, R`What type of bonding is in each: magnesium oxide; water; iron?`, [W(R`Magnesiwm ocsid: ïonig`, R`Magnesium oxide: ionic`), W(R`Dŵr: cofalent`, R`Water: covalent`), W(R`Haearn: metelig`, R`Iron: metallic`)]),
        T("(b)", 2, R`Mae clorin yn ennill un electron. Beth yw gwefr yr ïon clorid, a pham?`, R`Chlorine gains one electron. What is the charge on the chloride ion, and why?`, [S(R`$-1$`), W(R`Mae ganddo un electron yn fwy na phrotonau`, R`It has one more electron than protons`)]),
        T("(c)", 2, R`Rhowch ddwy briodwedd cyfansoddion ïonig.`, R`Give two properties of ionic compounds.`, [W(R`Ymdoddbwynt uchel`, R`High melting point`), W(R`Dargludo pan yn dawdd neu wedi hydoddi`, R`Conduct when molten or dissolved`)]),
        PK("(d)", 1, R`Pa ddefnydd sy'n newid lliw gyda thymheredd?`, R`Which material changes colour with temperature?`, [[R`Thermocromig`, R`Thermochromic`], [R`Ffotocromig`, R`Photochromic`], [R`Graffîn`, R`Graphene`]], [0], [W(R`Thermocromig`, R`Thermochromic`)])] },

      { topic: "gs5-acids", q: [R`Mae'r cwestiwn hwn am asidau a halwynau.`, R`This question is about acids and salts.`], p: [
        T("(a)", 2, R`Cwblhewch: asid $+$ metel $\to$ \_\_\_\_\_ $+$ \_\_\_\_\_`, R`Complete: acid $+$ metal $\to$ \_\_\_\_\_ $+$ \_\_\_\_\_`, [W(R`halen`, R`salt`), W(R`hydrogen`, R`hydrogen`)]),
        T("(b)", 2, R`Enwch yr halen o: (i) asid hydroclorig a sodiwm hydrocsid; (ii) asid sylffwrig a chopr ocsid.`, R`Name the salt from: (i) hydrochloric acid and sodium hydroxide; (ii) sulfuric acid and copper oxide.`, [W(R`(i) sodiwm clorid`, R`(i) sodium chloride`), W(R`(ii) copr sylffad`, R`(ii) copper sulfate`)]),
        T("(c)", 2, R`Beth yw pH asid a pH alcali?`, R`What is the pH of an acid and of an alkali?`, [W(R`Asid: llai na $7$`, R`Acid: less than $7$`), W(R`Alcali: mwy na $7$`, R`Alkali: more than $7$`)]),
        T("(d)", 2, R`Pa liw gwaddod sy'n ffurfio gyda sodiwm hydrocsid ar gyfer $\mathrm{Cu^{2+}}$ a $\mathrm{Fe^{2+}}$?`, R`What colour precipitate forms with sodium hydroxide for $\mathrm{Cu^{2+}}$ and $\mathrm{Fe^{2+}}$?`, [W(R`$\mathrm{Cu^{2+}}$: glas`, R`$\mathrm{Cu^{2+}}$: blue`), W(R`$\mathrm{Fe^{2+}}$: gwyrdd`, R`$\mathrm{Fe^{2+}}$: green`)])] },

      { topic: "gs5-metals", q: [R`Mae'r cwestiwn hwn am fetelau.`, R`This question is about metals.`], p: [
        T("(a)", 2, R`Pam mae haearn yn cael ei echdynnu gyda charbon ond mae alwminiwm yn cael ei echdynnu drwy electrolysis?`, R`Why is iron extracted with carbon but aluminium is extracted by electrolysis?`, [W(R`Mae haearn yn llai adweithiol na charbon`, R`Iron is less reactive than carbon`), W(R`Mae alwminiwm yn fwy adweithiol na charbon`, R`Aluminium is more reactive than carbon`)]),
        T("(b)", 2, R`Mae sinc yn cael ei roi mewn copr sylffad. Beth fyddech chi'n ei weld?`, R`Zinc is put in copper sulfate. What would you see?`, [W(R`Copr brown-coch yn ffurfio`, R`Red-brown copper forms`), W(R`Y glas yn pylu`, R`The blue fades`)]),
        T("(c)", 2, R`Rhowch ddefnydd a rheswm ar gyfer alwminiwm.`, R`Give a use and a reason for aluminium.`, [W(R`Awyrennau / caniau / fframiau ffenestri`, R`Aircraft / cans / window frames`), W(R`Ysgafn / dydy e ddim yn cyrydu`, R`Light / doesn't corrode`)]),
        T("(d)", 1, R`Beth yw ystyr ocsidiad?`, R`What does oxidation mean?`, [W(R`Ennill ocsigen (neu golli electronau)`, R`Gain of oxygen (or loss of electrons)`)])] },

      { topic: "gs5-energy", q: [R`Mae disgybl yn mesur newidiadau tymheredd.

| Adwaith | Tymheredd cychwyn / °C | Tymheredd terfynol / °C |
|---|---|---|
| Asid $+$ alcali | $20$ | $29$ |
| Hydoddi amoniwm nitrad | $20$ | $12$ |`, R`A pupil measures temperature changes.

| Reaction | Start temperature / °C | Final temperature / °C |
|---|---|---|
| Acid $+$ alkali | $20$ | $29$ |
| Dissolving ammonium nitrate | $20$ | $12$ |`], p: [
        N("(a)", 1, R`Beth yw'r newid tymheredd ar gyfer asid $+$ alcali?`, R`What is the temperature change for acid $+$ alkali?`, [A("°C", 9)], [S(R`$29 - 20 = 9$`)]),
        T("(b)", 2, R`Pa un sy'n ecsothermig a pha un sy'n endothermig?`, R`Which is exothermic and which is endothermic?`, [W(R`Ecsothermig: asid $+$ alcali`, R`Exothermic: acid $+$ alkali`), W(R`Endothermig: hydoddi amoniwm nitrad`, R`Endothermic: dissolving ammonium nitrate`)]),
        T("(c)", 1, R`Rhowch un defnydd o adwaith endothermig.`, R`Give one use of an endothermic reaction.`, [W(R`Pecynnau oer ar gyfer anafiadau chwaraeon`, R`Cold packs for sports injuries`)]),
        N("(d)", 2, R`Mae tanwydd yn gwresogi $200$ g o ddŵr $10\,°\mathrm{C}$. Cyfrifwch yr egni. [egni $= m \times 4.2 \times \Delta T$]`, R`A fuel heats $200$ g of water by $10\,°\mathrm{C}$. Calculate the energy. [energy $= m \times 4.2 \times \Delta T$]`, [A("J", 8400)], [S(R`$200 \times 4.2 \times 10$`), S(R`$= 8400$ J`)])] },

      { topic: "gs5-crude", q: [R`Mae'r cwestiwn hwn am olew crai.`, R`This question is about crude oil.`], p: [
        T("(a)", 2, R`Beth yw olew crai, a pham mae'n anadnewyddadwy?`, R`What is crude oil, and why is it non-renewable?`, [W(R`Cymysgedd o hydrocarbonau`, R`A mixture of hydrocarbons`), W(R`Mae'n cymryd miliynau o flynyddoedd i ffurfio`, R`It takes millions of years to form`)]),
        T("(b)", 3, R`Mae ffracsiynau'n cael eu casglu ar wahanol uchderau mewn colofn. Cwblhewch: mae ffracsiynau ar y top yn cynnwys moleciwlau \_\_\_ , â berwbwyntiau \_\_\_ , ac maen nhw'n \_\_\_ gludiog.`, R`Fractions are collected at different heights in a column. Complete: fractions at the top contain \_\_\_ molecules, with \_\_\_ boiling points, and they are \_\_\_ viscous.`, [W(R`bach`, R`small`), W(R`isel`, R`low`), W(R`llai`, R`less`)]),
        T("(c)", 2, R`Mae dŵr bromin yn cael ei ychwanegu at ddau hydrocarbon. Mae un yn troi'n ddi-liw. Pa un yw'r alcen, a beth mae hyn yn ei ddangos?`, R`Bromine water is added to two hydrocarbons. One turns colourless. Which is the alkene, and what does this show?`, [W(R`Yr un sy'n troi'n ddi-liw`, R`The one that turns colourless`), W(R`Mae ganddo fond dwbl C=C (annirlawn)`, R`It has a C=C double bond (unsaturated)`)]),
        N("(d)", 1, R`Faint o atomau hydrogen sydd mewn pentan ($5$ atom carbon)? ($\mathrm{C_nH_{2n+2}}$)`, R`How many hydrogen atoms are in pentane ($5$ carbon atoms)? ($\mathrm{C_nH_{2n+2}}$)`, [A("", 12)], [S(R`$2 \times 5 + 2 = 12$`)])] },

      { topic: "gs5-crude", q: [R`Mae'r cwestiwn hwn am blastigau.`, R`This question is about plastics.`], p: [
        T("(a)", 2, R`Beth yw monomer a pholymer?`, R`What are a monomer and a polymer?`, [W(R`Monomer: moleciwl bach`, R`Monomer: a small molecule`), W(R`Polymer: cadwyn hir o lawer o fonomerau wedi'u huno`, R`Polymer: a long chain of many monomers joined`)]),
        T("(b)", 2, R`Rhowch ddwy broblem gyda phlastigau.`, R`Give two problems with plastics.`, [W(R`Dydyn nhw ddim yn bioddiraddio / maen nhw'n aros mewn tirlenwi`, R`They don't biodegrade / they stay in landfill`), W(R`Llygru'r môr / niweidio anifeiliaid / gwneud o olew crai`, R`Pollute the sea / harm animals / made from crude oil`)]),
        T("(c)", 2, R`Rhowch ddwy ffordd o leihau gwastraff plastig.`, R`Give two ways of reducing plastic waste.`, [W(R`Ailgylchu`, R`Recycling`), W(R`Ailddefnyddio / defnyddio llai / plastigau bioddiraddadwy`, R`Reusing / using less / biodegradable plastics`)])] },

      { topic: "gs5-bonding", q: [R`Mae'r cwestiwn hwn am ddiemwnt a graffit.`, R`This question is about diamond and graphite.`], p: [
        T("(a)", 2, R`Pam mae diemwnt yn galed?`, R`Why is diamond hard?`, [W(R`Mae pob atom carbon wedi'i fondio i bedwar arall`, R`Each carbon atom is bonded to four others`), W(R`Gyda bondiau cofalent cryf mewn dellten enfawr`, R`With strong covalent bonds in a giant lattice`)]),
        T("(b)", 2, R`Pam mae graffit yn dargludo trydan?`, R`Why does graphite conduct electricity?`, [W(R`Mae ganddo electronau rhydd / dadleoledig`, R`It has free / delocalised electrons`), W(R`Sy'n gallu symud rhwng yr haenau`, R`Which can move between the layers`)])] },

      { topic: "gs5-acids", q: [R`Mae'r cwestiwn hwn am niwtralu.`, R`This question is about neutralisation.`], p: [
        T("(a)", 2, R`Pam mae ffermwyr yn rhoi calch ar bridd asidig?`, R`Why do farmers put lime on acidic soil?`, [W(R`Mae calch yn fas / alcali`, R`Lime is a base / alkali`), W(R`Mae'n niwtralu'r asid fel bod cnydau'n tyfu'n well`, R`It neutralises the acid so crops grow better`)]),
        T("(b)", 2, R`Pa nwy sy'n cael ei ffurfio pan mae asid yn adweithio â charbonad, a sut ydych chi'n ei brofi?`, R`Which gas forms when an acid reacts with a carbonate, and how do you test for it?`, [W(R`Carbon deuocsid`, R`Carbon dioxide`), W(R`Mae'n troi dŵr calch yn llaethog`, R`It turns limewater milky`)])] },
      { topic: "gs5-metals", q: [R`Mae disgybl yn rhoi pedwar metel mewn asid hydroclorig ac yn cofnodi faint o swigod sy'n ffurfio.

| Metel | Swigod |
|---|---|
| Copr | dim |
| Haearn | ychydig |
| Magnesiwm | llawer, yn gyflym |
| Sinc | rhai |`, R`A pupil puts four metals in hydrochloric acid and records how many bubbles form.

| Metal | Bubbles |
|---|---|
| Copper | none |
| Iron | a few |
| Magnesium | many, quickly |
| Zinc | some |`], p: [
        T("(a)", 2, R`Rhowch y metelau yn nhrefn adweithedd, y mwyaf yn gyntaf.`, R`Put the metals in order of reactivity, most reactive first.`, [W(R`Magnesiwm, sinc`, R`Magnesium, zinc`), W(R`Haearn, copr`, R`Iron, copper`)]),
        T("(b)", 1, R`Pa nwy sydd yn y swigod?`, R`Which gas is in the bubbles?`, [W(R`Hydrogen`, R`Hydrogen`)]),
        T("(c)", 2, R`Rhowch ddau beth y dylai'r disgybl eu cadw'r un fath.`, R`Give two things the pupil should keep the same.`, [W(R`Maint / màs y darn metel`, R`Size / mass of the metal piece`), W(R`Cyfaint / crynodiad / tymheredd yr asid`, R`Volume / concentration / temperature of the acid`)]),
        T("(d)", 1, R`Pam dydy copr ddim yn adweithio?`, R`Why doesn't copper react?`, [W(R`Mae'n llai adweithiol na hydrogen`, R`It is less reactive than hydrogen`)])] },
      { topic: "gs5-energy", q: [R`Mae'r cwestiwn hwn am egni mewn adweithiau.`, R`This question is about energy in reactions.`], p: [
        T("(a)", 2, R`Ar ddiagram lefel egni ar gyfer adwaith endothermig, ble mae'r cynhyrchion? Esboniwch.`, R`On an energy level diagram for an endothermic reaction, where are the products? Explain.`, [W(R`Yn uwch na'r adweithyddion`, R`Higher than the reactants`), W(R`Mae egni wedi'i gymryd i mewn o'r amgylchedd`, R`Energy has been taken in from the surroundings`)]),
        T("(b)", 2, R`Rhowch un fantais ac un anfantais o hydrogen fel tanwydd.`, R`Give one advantage and one disadvantage of hydrogen as a fuel.`, [W(R`Mantais: dim ond dŵr sy'n cael ei gynhyrchu`, R`Advantage: only water is produced`), W(R`Anfantais: anodd ei storio / ffrwydrol`, R`Disadvantage: hard to store / explosive`)]),
        T("(c)", 1, R`Beth mae catalydd yn ei wneud i'r egni actifadu?`, R`What does a catalyst do to the activation energy?`, [W(R`Mae'n ei ostwng`, R`It lowers it`)]),
        T("(d)", 2, R`Pam mae'r disgybl yn defnyddio cwpan polystyren gyda chaead?`, R`Why does the pupil use a polystyrene cup with a lid?`, [W(R`I leihau colli gwres`, R`To reduce heat loss`), W(R`Felly mae'r newid tymheredd a fesurir yn fwy manwl gywir`, R`So the measured temperature change is more accurate`)])] }
    ]
  });
})();
