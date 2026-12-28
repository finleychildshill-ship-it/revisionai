// GCSE Chemistry mock: Unit 2 (Chemical Bonding, Application of Chemical Reactions and Organic Chemistry), Higher tier, paper 1. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gc2h-m1", gcse: true, subj: "chemistry", unit: "gc2", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "4",
    t: ["Arholiad ffug 1: Uned 2, Haen Uwch", "Mock exam 1: Unit 2, Higher tier"],
    qs: [
      { topic: "gc-bonding", q: [R`Mae'r cwestiwn hwn am fondio.`, R`This question is about bonding.`], p: [
        T("(a)", 3, R`Disgrifiwch sut mae magnesiwm ($2,8,2$) a chlorin ($2,8,7$) yn bondio i ffurfio magnesiwm clorid.`, R`Describe how magnesium ($2,8,2$) and chlorine ($2,8,7$) bond to form magnesium chloride.`, [W(R`Mae magnesiwm yn colli dau electron i ffurfio $\mathrm{Mg^{2+}}$`, R`Magnesium loses two electrons to form $\mathrm{Mg^{2+}}$`), W(R`Mae dau atom clorin yn ennill un electron yr un i ffurfio $\mathrm{Cl^-}$`, R`Two chlorine atoms each gain one electron to form $\mathrm{Cl^-}$`), W(R`Mae'r ïonau cyferbyn yn atynnu (bond ïonig); fformiwla $\mathrm{MgCl_2}$`, R`The opposite ions attract (ionic bond); formula $\mathrm{MgCl_2}$`)]),
        T("(b)", 2, R`Esboniwch pam mae gan fagnesiwm clorid ymdoddbwynt uchel.`, R`Explain why magnesium chloride has a high melting point.`, [W(R`Dellten ïonig enfawr gyda grymoedd atyniad electrostatig cryf`, R`A giant ionic lattice with strong electrostatic forces of attraction`), W(R`Mae angen llawer o egni i'w goresgyn`, R`A lot of energy is needed to overcome them`)]),
        T("(c)", 2, R`Lluniwch ddiagram dot a chroes, mewn geiriau, ar gyfer amonia, $\mathrm{NH_3}$: faint o barau a rennir a pharau unig sydd ar y nitrogen?`, R`Describe, in words, a dot-and-cross diagram for ammonia, $\mathrm{NH_3}$: how many shared pairs and lone pairs are on the nitrogen?`, [W(R`Tri phâr a rennir (un gyda phob H)`, R`Three shared pairs (one with each H)`), W(R`Un pâr unig`, R`One lone pair`)]),
        T("(d)", 3, R`Cymharwch adeiledd a phriodweddau diemwnt a graffit.`, R`Compare the structure and properties of diamond and graphite.`, [W(R`Diemwnt: pob C wedi'i fondio i $4$ arall; dellten enfawr gref: caled iawn`, R`Diamond: each C bonded to $4$ others; strong giant lattice: very hard`), W(R`Graffit: pob C wedi'i fondio i $3$, mewn haenau gyda grymoedd gwan rhyngddynt: meddal, llithrig`, R`Graphite: each C bonded to $3$, in layers with weak forces between them: soft, slippery`), W(R`Mae gan graffit electronau dadleoledig, felly mae'n dargludo; dydy diemwnt ddim`, R`Graphite has delocalised electrons, so it conducts; diamond doesn't`)])] },

      { topic: "gc-bonding", q: [R`Mae nanoronynnau arian yn cael eu hychwanegu at rwymynnau i ladd bacteria.`, R`Silver nanoparticles are added to bandages to kill bacteria.`], p: [
        N("(a)", 2, R`Mae nanoronyn yn giwb $20$ nm ar bob ochr. Cyfrifwch ei gymhareb arwynebedd arwyneb i gyfaint (nm$^{-1}$).`, R`A nanoparticle is a cube $20$ nm on each side. Calculate its surface area to volume ratio (nm$^{-1}$).`, [A("nm⁻¹", 0.3)], [S(R`$SA = 2400$ nm²; $V = 8000$ nm³`), S(R`$2400 \div 8000 = 0.3$`)]),
        T("(b)", 2, R`Esboniwch pam mae nanoronynnau arian yn fwy effeithiol na darn o arian o'r un màs.`, R`Explain why silver nanoparticles are more effective than a piece of silver of the same mass.`, [W(R`Mae ganddyn nhw arwynebedd arwyneb llawer mwy`, R`They have a much larger surface area`), W(R`Felly mae mwy o atomau arian mewn cysylltiad â bacteria`, R`So more silver atoms are in contact with bacteria`)]),
        T("(c)", 2, R`Rhowch un risg posibl o ddefnyddio nanoronynnau.`, R`Give one possible risk of using nanoparticles.`, [W(R`Gallen nhw fynd i mewn i'r corff / celloedd`, R`They could get into the body / cells`), W(R`Mae'r effeithiau hirdymor ar iechyd / yr amgylchedd yn anhysbys`, R`The long-term effects on health / the environment are unknown`)])] },

      { topic: "gc-acids", q: [R`Mae myfyriwr yn gwneud titradiad i ddarganfod crynodiad hydoddiant potasiwm hydrocsid.

| Titradiad | Bras | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| Titr / cm³ | $24.60$ | $23.95$ | $24.05$ | $24.00$ |`, R`A student does a titration to find the concentration of a potassium hydroxide solution.

| Titration | Rough | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| Titre / cm³ | $24.60$ | $23.95$ | $24.05$ | $24.00$ |`], p: [
        N("(a)", 2, R`Cyfrifwch y titr cymedrig gan ddefnyddio canlyniadau cyson yn unig.`, R`Calculate the mean titre using concordant results only.`, [A("cm³", 24, 0.005)], [W(R`Peidio â chynnwys y titr bras`, R`Don't include the rough titre`), S(R`$\dfrac{23.95 + 24.05 + 24.00}{3} = 24.00$ cm³`)]),
        N("(b)", 3, R`Crynodiad yr asid hydroclorig oedd $0.100$ mol/dm³, a chafodd $25.0$ cm³ o KOH ei ddefnyddio. Cyfrifwch grynodiad y KOH. ($\mathrm{KOH + HCl \to KCl + H_2O}$)`, R`The hydrochloric acid concentration was $0.100$ mol/dm³, and $25.0$ cm³ of KOH was used. Calculate the KOH concentration. ($\mathrm{KOH + HCl \to KCl + H_2O}$)`, [A("mol/dm³", 0.096, 0.0006)], [W(R`Molau HCl $= 0.100 \times 0.0240 = 0.00240$`, R`Moles HCl $= 0.100 \times 0.0240 = 0.00240$`), W(R`Molau KOH $= 0.00240$ ($1 : 1$)`, R`Moles KOH $= 0.00240$ ($1 : 1$)`), S(R`$0.00240 \div 0.0250 = 0.096$ mol/dm³`)]),
        T("(c)", 3, R`Disgrifiwch sut i ddefnyddio canlyniadau'r titradiad i wneud crisialau pur o botasiwm clorid.`, R`Describe how to use the titration results to make pure crystals of potassium chloride.`, [W(R`Ailadrodd y titradiad gyda'r union gyfaint, heb ddangosydd`, R`Repeat the titration with the exact volume, without indicator`), W(R`Anweddu'r hydoddiant yn rhannol, yna gadael i grisialu`, R`Partly evaporate the solution, then leave to crystallise`), W(R`Hidlo a sychu'r crisialau`, R`Filter and dry the crystals`)])] },

      { topic: "gc-metals", q: [R`Mae haearn yn cael ei echdynnu yn y ffwrnais chwyth, ac alwminiwm drwy electrolysis.`, R`Iron is extracted in the blast furnace, and aluminium by electrolysis.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Cymharwch echdynnu haearn ac alwminiwm. Yn eich ateb, esboniwch pam mae'r dulliau'n wahanol, disgrifiwch y prif adweithiau, a thrafodwch pam mae ailgylchu alwminiwm mor bwysig.`, R`Compare the extraction of iron and aluminium. In your answer, explain why the methods are different, describe the main reactions, and discuss why recycling aluminium is so important.`],
          ind: [[R`Mae haearn islaw carbon yn y gyfres adweithedd, felly gall carbon ei rydwytho; mae alwminiwm uwchben carbon`, R`Iron is below carbon in the reactivity series, so carbon can reduce it; aluminium is above carbon`], [R`Ffwrnais chwyth: golosg yn llosgi i wneud carbon monocsid; $\mathrm{Fe_2O_3 + 3CO \to 2Fe + 3CO_2}$`, R`Blast furnace: coke burns to make carbon monoxide; $\mathrm{Fe_2O_3 + 3CO \to 2Fe + 3CO_2}$`], [R`Calchfaen yn tynnu amhureddau fel slag`, R`Limestone removes impurities as slag`], [R`Electrolysis alwminiwm ocsid tawdd mewn cryolit (ymdoddbwynt is)`, R`Electrolysis of molten aluminium oxide in cryolite (lower melting point)`], [R`Catod: $\mathrm{Al^{3+} + 3e^- \to Al}$; anod: ocsigen, sy'n llosgi'r anodau carbon`, R`Cathode: $\mathrm{Al^{3+} + 3e^- \to Al}$; anode: oxygen, which burns the carbon anodes`], [R`Ailgylchu: arbed llawer iawn o egni trydanol (tua $95\%$), arbed mwyn, llai o dirlenwi`, R`Recycling: saves a huge amount of electrical energy (about $95\%$), saves ore, less landfill`]],
          lv: LV(R`esboniad clir o'r gwahaniaeth mewn adweithedd **a** disgrifiad o'r ddau ddull gyda'r adweithiau allweddol **a** rhesymau dros ailgylchu.`, R`a clear explanation of the difference in reactivity **and** a description of both methods with the key reactions **and** reasons for recycling.`, R`disgrifiad da o un dull gyda rhywfaint am y llall, **neu** y ddau ddull heb esbonio'r gwahaniaeth.`, R`a good description of one method with some of the other, **or** both methods without explaining the difference.`, R`un neu ddau bwynt, e.e. mae alwminiwm yn cael ei wneud gyda thrydan.`, R`one or two points, e.g. aluminium is made with electricity.`) }] },

      { topic: "gc-metals", q: [R`Mae myfyriwr yn rhoi metelau mewn hydoddiannau o halwynau metel eraill. ✓ $=$ adwaith, ✗ $=$ dim adwaith.

| | Copr sylffad | Sinc sylffad | Magnesiwm sylffad |
|---|---|---|---|
| Copr | – | ✗ | ✗ |
| Sinc | ✓ | – | ✗ |
| Magnesiwm | ✓ | ✓ | – |`, R`A student puts metals in solutions of other metal salts. ✓ $=$ reaction, ✗ $=$ no reaction.

| | Copper sulfate | Zinc sulfate | Magnesium sulfate |
|---|---|---|---|
| Copper | – | ✗ | ✗ |
| Zinc | ✓ | – | ✗ |
| Magnesium | ✓ | ✓ | – |`], p: [
        T("(a)", 1, R`Rhowch y metelau yn nhrefn adweithedd, y mwyaf yn gyntaf.`, R`Put the metals in order of reactivity, most reactive first.`, [W(R`Magnesiwm, sinc, copr`, R`Magnesium, zinc, copper`)]),
        T("(b)", 2, R`Ysgrifennwch hafaliad ïonig ar gyfer sinc gyda chopr sylffad, a nodwch beth sy'n cael ei ocsidio.`, R`Write an ionic equation for zinc with copper sulfate, and state what is oxidised.`, [S(R`$\mathrm{Zn + Cu^{2+} \to Zn^{2+} + Cu}$`), W(R`Sinc sy'n cael ei ocsidio (colli electronau)`, R`Zinc is oxidised (loses electrons)`)]),
        T("(c)", 2, R`Beth fyddech chi'n ei weld pan mae magnesiwm yn cael ei roi mewn copr sylffad?`, R`What would you see when magnesium is put in copper sulfate?`, [W(R`Solid brown-coch (copr) yn ffurfio ar y magnesiwm`, R`A red-brown solid (copper) forms on the magnesium`), W(R`Mae'r hydoddiant glas yn pylu / mae'n cynhesu`, R`The blue solution fades / it gets warm`)])] },

      { topic: "gc-energy", q: [R`Mae methan yn llosgi: $\mathrm{CH_4 + 2O_2 \to CO_2 + 2H_2O}$.

| Bond | C–H | O=O | C=O | O–H |
|---|---|---|---|---|
| Egni / kJ/mol | $412$ | $496$ | $743$ | $463$ |`, R`Methane burns: $\mathrm{CH_4 + 2O_2 \to CO_2 + 2H_2O}$.

| Bond | C–H | O=O | C=O | O–H |
|---|---|---|---|---|
| Energy / kJ/mol | $412$ | $496$ | $743$ | $463$ |`], p: [
        N("(a)", 3, R`Cyfrifwch $\Delta H$ ar gyfer yr adwaith.`, R`Calculate $\Delta H$ for the reaction.`, [A("kJ/mol", -698)], [W(R`Torri: $4(412) + 2(496) = 2640$`, R`Broken: $4(412) + 2(496) = 2640$`), W(R`Gwneud: $2(743) + 4(463) = 3338$`, R`Made: $2(743) + 4(463) = 3338$`), S(R`$\Delta H = 2640 - 3338 = -698$ kJ/mol`)]),
        T("(b)", 2, R`Esboniwch, o ran bondiau, pam mae'r adwaith yn ecsothermig.`, R`Explain, in terms of bonds, why the reaction is exothermic.`, [W(R`Mae mwy o egni'n cael ei ryddhau wrth wneud y bondiau newydd`, R`More energy is released making the new bonds`), W(R`Nag sy'n cael ei gymryd i mewn i dorri'r hen fondiau`, R`Than is taken in to break the old bonds`)]),
        T("(c)", 2, R`Lluniwch, mewn geiriau, ddiagram lefel egni ar gyfer yr adwaith hwn.`, R`Describe, in words, an energy level diagram for this reaction.`, [W(R`Cynhyrchion yn is na'r adweithyddion, gyda $\Delta H$ yn saeth i lawr`, R`Products lower than the reactants, with $\Delta H$ as a downward arrow`), W(R`Twmpath egni actifadu rhwng yr adweithyddion a'r cynhyrchion`, R`An activation energy hump between reactants and products`)])] },

      { topic: "gc-crude", q: [R`Mae'r cwestiwn hwn am olew crai a pholymerau.`, R`This question is about crude oil and polymers.`], p: [
        T("(a)", 3, R`Esboniwch sut mae distyllu ffracsiynol yn gwahanu olew crai.`, R`Explain how fractional distillation separates crude oil.`, [W(R`Mae'r olew'n cael ei wresogi a'i anweddu`, R`The oil is heated and vaporised`), W(R`Mae'r anwedd yn codi i fyny colofn sy'n oerach ar y top`, R`The vapour rises up a column that is cooler at the top`), W(R`Mae ffracsiynau'n cyddwyso ar uchderau gwahanol yn ôl eu berwbwyntiau`, R`Fractions condense at different heights according to their boiling points`)]),
        T("(b)", 2, R`Ysgrifennwch hafaliad ar gyfer cracio decan, $\mathrm{C_{10}H_{22}}$, i wneud octan ac ethen.`, R`Write an equation for cracking decane, $\mathrm{C_{10}H_{22}}$, to make octane and ethene.`, [S(R`$\mathrm{C_{10}H_{22}}$`), S(R`$\mathrm{\to C_8H_{18} + C_2H_4}$`)]),
        T("(c)", 2, R`Disgrifiwch brawf i ddangos bod ethen yn annirlawn.`, R`Describe a test to show that ethene is unsaturated.`, [W(R`Ychwanegu dŵr bromin`, R`Add bromine water`), W(R`Mae'n troi o oren i ddi-liw`, R`It turns from orange to colourless`)]),
        T("(d)", 2, R`Disgrifiwch, mewn geiriau, sut mae ethen yn ffurfio poly(ethen).`, R`Describe, in words, how ethene forms poly(ethene).`, [W(R`Mae'r bond dwbl C=C yn agor`, R`The C=C double bond opens`), W(R`Mae llawer o fonomerau'n uno i wneud cadwyn hir (polymeriad adio)`, R`Many monomers join to make a long chain (addition polymerisation)`)])] },

      { topic: "gc-revers", q: [R`Mae amonia'n cael ei wneud yn y broses Haber: $\mathrm{N_2 + 3H_2 \rightleftharpoons 2NH_3}$ ($\Delta H$ negatif).`, R`Ammonia is made in the Haber process: $\mathrm{N_2 + 3H_2 \rightleftharpoons 2NH_3}$ ($\Delta H$ negative).`], p: [
        T("(a)", 2, R`Esboniwch pam mae'r broses yn defnyddio $450\,°\mathrm{C}$ yn hytrach na thymheredd is.`, R`Explain why the process uses $450\,°\mathrm{C}$ rather than a lower temperature.`, [W(R`Byddai tymheredd is yn rhoi cynnyrch uwch (mae'r adwaith ymlaen yn ecsothermig)`, R`A lower temperature would give a higher yield (the forward reaction is exothermic)`), W(R`Ond byddai'r gyfradd yn rhy araf; mae $450\,°\mathrm{C}$ yn gyfaddawd`, R`But the rate would be too slow; $450\,°\mathrm{C}$ is a compromise`)]),
        T("(b)", 2, R`Esboniwch pam mae gwasgedd uchel yn cynyddu'r cynnyrch.`, R`Explain why high pressure increases the yield.`, [W(R`Mae $4$ moleciwl nwy ar y chwith a $2$ ar y dde`, R`There are $4$ gas molecules on the left and $2$ on the right`), W(R`Mae gwasgedd uwch yn ffafrio'r ochr gyda llai o foleciwlau nwy`, R`Higher pressure favours the side with fewer gas molecules`)]),
        N("(c)", 3, R`Cyfrifwch fàs yr amonia y gellir ei wneud o $42$ kg o nitrogen. ($M_r$: N$_2$ $= 28$, NH$_3$ $= 17$)`, R`Calculate the mass of ammonia that can be made from $42$ kg of nitrogen. ($M_r$: N$_2$ $= 28$, NH$_3$ $= 17$)`, [A("kg", 51)], [W(R`$42 \div 28 = 1.5$ kmol N$_2$`, R`$42 \div 28 = 1.5$ kmol N$_2$`), W(R`$\times 2 = 3$ kmol NH$_3$`, R`$\times 2 = 3$ kmol NH$_3$`), S(R`$3 \times 17 = 51$ kg`)]),
        N("(d)", 2, R`Cyfrifwch ganran y nitrogen yn ôl màs mewn amoniwm nitrad, $\mathrm{NH_4NO_3}$ ($M_r = 80$).`, R`Calculate the percentage of nitrogen by mass in ammonium nitrate, $\mathrm{NH_4NO_3}$ ($M_r = 80$).`, [A("%", 35)], [S(R`$\dfrac{28}{80} \times 100$`), S(R`$= 35\%$`)])] },

      { topic: "gc-acids", q: [R`Mae'r cwestiwn hwn am brofion ar gyfer ïonau.`, R`This question is about tests for ions.`], p: [
        T("(a)", 3, R`Mae hydoddiant X yn rhoi gwaddod brown-coch gyda sodiwm hydrocsid a gwaddod melyn gydag arian nitrad. Enwch X ac ysgrifennwch ei fformiwla.`, R`Solution X gives a red-brown precipitate with sodium hydroxide and a yellow precipitate with silver nitrate. Name X and write its formula.`, [W(R`Ïonau $\mathrm{Fe^{3+}}$`, R`$\mathrm{Fe^{3+}}$ ions`), W(R`Ïonau ïodid`, R`Iodide ions`), W(R`Haearn(III) ïodid, $\mathrm{FeI_3}$`, R`Iron(III) iodide, $\mathrm{FeI_3}$`)]),
        T("(b)", 2, R`Disgrifiwch sut i brofi am ïonau sylffad.`, R`Describe how to test for sulfate ions.`, [W(R`Ychwanegu asid hydroclorig gwanedig, yna hydoddiant bariwm clorid`, R`Add dilute hydrochloric acid, then barium chloride solution`), W(R`Mae gwaddod gwyn yn ffurfio`, R`A white precipitate forms`)])] },
      { topic: "gc-energy", q: [R`Mae myfyriwr yn cymharu'r egni sy'n cael ei ryddhau gan ddau alcohol. Mae'n llosgi pob un o dan gan copr gyda $100$ g o ddŵr.

| Alcohol | Màs a losgwyd / g | Codiad tymheredd / °C |
|---|---|---|
| Methanol | $0.50$ | $24$ |
| Ethanol | $0.50$ | $32$ |`, R`A student compares the energy released by two alcohols. She burns each under a copper can with $100$ g of water.

| Alcohol | Mass burned / g | Temperature rise / °C |
|---|---|---|
| Methanol | $0.50$ | $24$ |
| Ethanol | $0.50$ | $32$ |`], p: [
        N("(a)", 3, R`Cyfrifwch yr egni a ryddhawyd fesul gram o ethanol, mewn kJ/g. [egni $= m \times 4.2 \times \Delta T$]`, R`Calculate the energy released per gram of ethanol, in kJ/g. [energy $= m \times 4.2 \times \Delta T$]`, [A("kJ/g", 26.88, 0.01)], [S(R`$100 \times 4.2 \times 32 = 13\,440$ J`), W(R`$\div 0.50 = 26\,880$ J/g`, R`$\div 0.50 = 26\,880$ J/g`), S(R`$= 26.88$ kJ/g`)]),
        T("(b)", 1, R`Pa alcohol yw'r tanwydd gorau? Rhowch reswm.`, R`Which alcohol is the better fuel? Give a reason.`, [W(R`Ethanol: mae'n rhyddhau mwy o egni fesul gram`, R`Ethanol: it releases more energy per gram`)]),
        T("(c)", 2, R`Mae'r gwerth mewn llyfr data ar gyfer ethanol yn $29.7$ kJ/g. Awgrymwch ddau reswm pam mae canlyniad y myfyriwr yn is.`, R`The data-book value for ethanol is $29.7$ kJ/g. Suggest two reasons why the student's result is lower.`, [W(R`Mae gwres yn cael ei golli i'r aer / i'r can`, R`Heat is lost to the air / to the can`), W(R`Hylosgi anghyflawn / peth alcohol yn anweddu`, R`Incomplete combustion / some alcohol evaporates`)]),
        T("(d)", 2, R`Rhowch ddwy ffordd o wneud yr arbrawf yn fwy manwl gywir.`, R`Give two ways to make the experiment more accurate.`, [W(R`Defnyddio sgrin / inswleiddio'r can / caead`, R`Use a draught shield / insulate the can / a lid`), W(R`Cadw'r pellter rhwng y fflam a'r can yr un fath / troi'r dŵr`, R`Keep the distance between the flame and the can the same / stir the water`)])] },
      { topic: "gc-revers", q: [R`Mae'r cwestiwn hwn am adweithiau cildroadwy.`, R`This question is about reversible reactions.`], p: [
        T("(a)", 2, R`Mae copr sylffad hydradol glas yn cael ei wresogi. Disgrifiwch beth sy'n digwydd ac ysgrifennwch hafaliad geiriau.`, R`Blue hydrated copper sulfate is heated. Describe what happens and write a word equation.`, [W(R`Mae'n troi'n wyn wrth i ager gael ei ryddhau`, R`It turns white as steam is given off`), W(R`copr sylffad hydradol $\rightleftharpoons$ copr sylffad anhydrus $+$ dŵr`, R`hydrated copper sulfate $\rightleftharpoons$ anhydrous copper sulfate $+$ water`)]),
        T("(b)", 2, R`Pan mae dŵr yn cael ei ychwanegu at y solid gwyn, mae'n mynd yn boeth. Esboniwch.`, R`When water is added to the white solid, it gets hot. Explain.`, [W(R`Mae'r adwaith yn ôl yn ecsothermig`, R`The reverse reaction is exothermic`), W(R`Gan fod yr adwaith ymlaen (gwresogi) yn endothermig, gyda'r un faint o egni`, R`Because the forward reaction (heating) is endothermic, with the same amount of energy`)]),
        T("(c)", 2, R`Beth sy'n wir am adwaith cildroadwy mewn ecwilibriwm dynamig?`, R`What is true about a reversible reaction at dynamic equilibrium?`, [W(R`Mae'r adweithiau ymlaen ac yn ôl yn digwydd ar yr un gyfradd`, R`The forward and reverse reactions happen at the same rate`), W(R`Felly dydy crynodiadau'r adweithyddion a'r cynhyrchion ddim yn newid`, R`So the concentrations of reactants and products don't change`)]),
        T("(d)", 1, R`Pam mae'n rhaid i'r system fod yn gaeedig i gyrraedd ecwilibriwm?`, R`Why must the system be closed to reach equilibrium?`, [W(R`Fel nad yw adweithyddion na chynhyrchion yn dianc`, R`So that no reactants or products escape`)])] }
    ]
  });
})();
