// GCSE Chemistry mock: Unit 2, Foundation tier, paper 2. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gc2f-m2", gcse: true, subj: "chemistry", unit: "gc2", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "5",
    t: ["Arholiad ffug 2: Uned 2, Haen Sylfaenol", "Mock exam 2: Unit 2, Foundation tier"],
    qs: [
      { topic: "gc-bonding", q: [R`Mae'r cwestiwn hwn am ïonau.`, R`This question is about ions.`], p: [
        T("(a)", 2, R`Mae magnesiwm yng ngrŵp 2. Faint o electronau mae'n eu colli, a beth yw gwefr ei ïon?`, R`Magnesium is in group 2. How many electrons does it lose, and what is the charge on its ion?`, [S(R`$2$`), S(R`$2+$`)]),
        T("(b)", 2, R`Mae ocsigen yng ngrŵp 6. Faint o electronau mae'n eu hennill, a beth yw gwefr ei ïon?`, R`Oxygen is in group 6. How many electrons does it gain, and what is the charge on its ion?`, [S(R`$2$`), S(R`$2-$`)]),
        T("(c)", 1, R`Beth yw fformiwla magnesiwm ocsid?`, R`What is the formula of magnesium oxide?`, [S(R`$\mathrm{MgO}$`)]),
        T("(d)", 2, R`Pam mae sodiwm clorid yn hydoddi mewn dŵr yn dargludo trydan?`, R`Why does sodium chloride dissolved in water conduct electricity?`, [W(R`Mae'r ïonau'n rhydd i symud`, R`The ions are free to move`), W(R`Ac maen nhw'n cludo gwefr`, R`And they carry charge`)])] },

      { topic: "gc-acids", q: [R`Mae disgybl yn ychwanegu asid hydroclorig at sodiwm hydrocsid gyda dangosydd cyffredinol.

| Cyfaint asid / cm³ | $0$ | $5$ | $10$ | $15$ | $20$ |
|---|---|---|---|---|---|
| pH | $13$ | $12$ | $11$ | $7$ | $2$ |`, R`A pupil adds hydrochloric acid to sodium hydroxide with universal indicator.

| Volume of acid / cm³ | $0$ | $5$ | $10$ | $15$ | $20$ |
|---|---|---|---|---|---|
| pH | $13$ | $12$ | $11$ | $7$ | $2$ |`], p: [
        T("(a)", 1, R`Pa gyfaint o asid wnaeth niwtralu'r alcali?`, R`Which volume of acid neutralised the alkali?`, [S(R`$15$ cm³`)]),
        T("(b)", 2, R`Pa liw oedd y dangosydd ar y dechrau ac ar $15$ cm³?`, R`What colour was the indicator at the start and at $15$ cm³?`, [W(R`Dechrau: porffor`, R`Start: purple`), W(R`$15$ cm³: gwyrdd`, R`$15$ cm³: green`)]),
        T("(c)", 2, R`Enwch yr halen sy'n cael ei wneud ac ysgrifennwch yr hafaliad geiriau.`, R`Name the salt made and write the word equation.`, [W(R`Sodiwm clorid`, R`Sodium chloride`), W(R`sodiwm hydrocsid $+$ asid hydroclorig $\to$ sodiwm clorid $+$ dŵr`, R`sodium hydroxide $+$ hydrochloric acid $\to$ sodium chloride $+$ water`)]),
        T("(d)", 2, R`Pa offer sydd orau i ychwanegu'r asid yn fanwl gywir, fesul diferyn?`, R`Which apparatus is best to add the acid accurately, drop by drop?`, [W(R`Bwred`, R`Burette`), W(R`Mae'n mesur i $0.05$ cm³ ac yn gadael ychwanegu diferion`, R`It measures to $0.05$ cm³ and allows adding drops`)])] },

      { topic: "gc-metals", q: [R`Mae'r cwestiwn hwn am haearn.`, R`This question is about iron.`], p: [
        T("(a)", 2, R`Enwch fwyn haearn a'r prif gyfansoddyn ynddo.`, R`Name an iron ore and the main compound in it.`, [W(R`Haematit`, R`Haematite`), W(R`Haearn(III) ocsid`, R`Iron(III) oxide`)]),
        T("(b)", 2, R`Yn y ffwrnais chwyth, beth yw rôl golosg (carbon) a chalchfaen?`, R`In the blast furnace, what is the role of coke (carbon) and limestone?`, [W(R`Golosg: tanwydd ac i wneud carbon monocsid sy'n rhydwytho'r ocsid`, R`Coke: fuel and to make carbon monoxide that reduces the oxide`), W(R`Calchfaen: tynnu amhureddau fel slag`, R`Limestone: removes impurities as slag`)]),
        T("(c)", 1, R`Beth yw ystyr rhydwytho?`, R`What does reduction mean?`, [W(R`Colli ocsigen (neu ennill electronau)`, R`Loss of oxygen (or gain of electrons)`)]),
        T("(d)", 2, R`Mae dur yn aloi. Beth yw aloi, a pham mae'n ddefnyddiol?`, R`Steel is an alloy. What is an alloy, and why is it useful?`, [W(R`Cymysgedd o fetel gydag elfennau eraill`, R`A mixture of a metal with other elements`), W(R`Mae'n galetach / cryfach na'r metel pur`, R`It is harder / stronger than the pure metal`)])] },

      { topic: "gc-energy", q: [R`Mae disgybl yn cymharu dau danwydd drwy wresogi $100$ g o ddŵr.

| Tanwydd | Codiad tymheredd / °C |
|---|---|
| X | $15$ |
| Y | $25$ |`, R`A pupil compares two fuels by heating $100$ g of water.

| Fuel | Temperature rise / °C |
|---|---|
| X | $15$ |
| Y | $25$ |`], p: [
        N("(a)", 2, R`Cyfrifwch yr egni o danwydd Y. [egni $= m \times 4.2 \times \Delta T$]`, R`Calculate the energy from fuel Y. [energy $= m \times 4.2 \times \Delta T$]`, [A("J", 10500)], [S(R`$100 \times 4.2 \times 25$`), S(R`$= 10\,500$ J`)]),
        T("(b)", 2, R`Rhowch ddau beth y dylai'r disgybl eu cadw'r un fath.`, R`Give two things the pupil should keep the same.`, [W(R`Màs y tanwydd a losgwyd`, R`Mass of fuel burned`), W(R`Màs y dŵr / pellter i'r fflam / yr un can`, R`Mass of water / distance to the flame / the same can`)]),
        T("(c)", 1, R`Pa fath o adwaith yw llosgi tanwydd?`, R`What type of reaction is burning a fuel?`, [W(R`Ecsothermig`, R`Exothermic`)])] },

      { topic: "gc-crude", q: [R`Mae llawer o blastig yn cael ei ddefnyddio bob dydd.`, R`A lot of plastic is used every day.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Disgrifiwch sut mae plastig poly(ethen) yn cael ei wneud o ethen, a thrafodwch broblemau plastig a ffyrdd o'u lleihau.`, R`Describe how poly(ethene) plastic is made from ethene, and discuss the problems of plastic and ways of reducing them.`],
          ind: [[R`Daw ethen o gracio hydrocarbonau mawr o olew crai`, R`Ethene comes from cracking large hydrocarbons from crude oil`], [R`Mae gan ethen fond dwbl; mae llawer o foleciwlau ethen (monomerau) yn uno`, R`Ethene has a double bond; many ethene molecules (monomers) join`], [R`Mae'n gwneud cadwyn hir: polymer`, R`It makes a long chain: a polymer`], [R`Problemau: ddim yn bydru (anfioddiraddadwy), tirlenwi, llygredd yn y môr, niweidio anifeiliaid`, R`Problems: don't rot (non-biodegradable), landfill, pollution in the sea, harming animals`], [R`Mae'n defnyddio olew crai sy'n anadnewyddadwy`, R`It uses crude oil, which is non-renewable`], [R`Atebion: ailgylchu, ailddefnyddio, defnyddio llai, plastigau bioddiraddadwy`, R`Solutions: recycle, reuse, use less, biodegradable plastics`]],
          lv: LV(R`sut mae'r polymer yn ffurfio **a** o leiaf ddwy broblem **a** dwy ffordd o'u lleihau.`, R`how the polymer forms **and** at least two problems **and** two ways of reducing them.`, R`rhai problemau ac atebion gyda rhywfaint am sut mae'n cael ei wneud.`, R`some problems and solutions with something about how it is made.`, R`un neu ddau bwynt, e.e. dylen ni ailgylchu plastig.`, R`one or two points, e.g. we should recycle plastic.`) }] },

      { topic: "gc-crude", q: [R`Mae'r cwestiwn hwn am danwyddau.`, R`This question is about fuels.`], p: [
        T("(a)", 2, R`Cwblhewch: methan $+$ ocsigen $\to$ \_\_\_\_\_ $+$ \_\_\_\_\_`, R`Complete: methane $+$ oxygen $\to$ \_\_\_\_\_ $+$ \_\_\_\_\_`, [W(R`carbon deuocsid`, R`carbon dioxide`), W(R`dŵr`, R`water`)]),
        T("(b)", 2, R`Beth yw dau gynnyrch hylosgi anghyflawn?`, R`What are two products of incomplete combustion?`, [W(R`Carbon monocsid`, R`Carbon monoxide`), W(R`Carbon (huddygl) / dŵr`, R`Carbon (soot) / water`)]),
        T("(c)", 1, R`Pam mae olew crai yn cael ei alw'n anadnewyddadwy?`, R`Why is crude oil called non-renewable?`, [W(R`Mae'n cymryd miliynau o flynyddoedd i ffurfio, felly bydd yn rhedeg allan`, R`It takes millions of years to form, so it will run out`)]),
        T("(d)", 2, R`Pam mae cracio'n ddefnyddiol?`, R`Why is cracking useful?`, [W(R`Mae'n troi moleciwlau mawr nad oes llawer o alw amdanynt yn rhai llai, mwy defnyddiol (petrol)`, R`It turns large molecules with little demand into smaller, more useful ones (petrol)`), W(R`Mae hefyd yn gwneud alcenau i wneud plastigau`, R`It also makes alkenes for making plastics`)])] },

      { topic: "gc-revers", q: [R`Mae'r cwestiwn hwn am wrteithiau.`, R`This question is about fertilisers.`], p: [
        T("(a)", 3, R`Mae gwrtaith NPK yn rhoi tair elfen i blanhigion. Enwch nhw.`, R`An NPK fertiliser gives plants three elements. Name them.`, [W(R`Nitrogen`, R`Nitrogen`), W(R`Ffosfforws`, R`Phosphorus`), W(R`Potasiwm`, R`Potassium`)]),
        T("(b)", 2, R`Pam mae ffermwyr yn defnyddio gwrteithiau?`, R`Why do farmers use fertilisers?`, [W(R`I roi maetholion i blanhigion`, R`To give plants nutrients`), W(R`Felly maen nhw'n tyfu'n well ac mae'r cnwd yn fwy`, R`So they grow better and the crop is bigger`)]),
        N("(c)", 2, R`Mae bag $50$ kg o wrtaith yn $35\%$ nitrogen. Faint o nitrogen sydd ynddo?`, R`A $50$ kg bag of fertiliser is $35\%$ nitrogen. How much nitrogen does it contain?`, [A("kg", 17.5)], [S(R`$50 \times 0.35$`), S(R`$= 17.5$ kg`)])] },

      { topic: "gc-metals", q: [R`Mae'r cwestiwn hwn am ddefnyddiau metelau.`, R`This question is about uses of metals.`], p: [
        T("(a)", 3, R`Cysylltwch bob metel â defnydd ac un rheswm: copr; alwminiwm; titaniwm.`, R`Match each metal with a use and one reason: copper; aluminium; titanium.`, [W(R`Copr: gwifrau, dargludydd da`, R`Copper: wires, good conductor`), W(R`Alwminiwm: awyrennau / caniau, ysgafn ac nid yw'n cyrydu`, R`Aluminium: aircraft / cans, light and doesn't corrode`), W(R`Titaniwm: cymalau artiffisial, cryf ac nid yw'n adweithio yn y corff`, R`Titanium: artificial joints, strong and doesn't react in the body`)]),
        T("(b)", 2, R`Mae magnesiwm yn adweithio ag asid hydroclorig. Rhowch ddau sylw.`, R`Magnesium reacts with hydrochloric acid. Give two observations.`, [W(R`Eferwi / swigod`, R`Fizzing / bubbles`), W(R`Mae'r magnesiwm yn diflannu / mae'n cynhesu`, R`The magnesium disappears / it gets warm`)])] },
      { topic: "gc-bonding", q: [R`Mae'r cwestiwn hwn am fondio cofalent.`, R`This question is about covalent bonding.`], p: [
        T("(a)", 2, R`Beth yw bond cofalent, a rhwng pa fath o atomau mae'n ffurfio?`, R`What is a covalent bond, and between which type of atoms does it form?`, [W(R`Pâr o electronau a rennir`, R`A shared pair of electrons`), W(R`Rhwng atomau anfetel`, R`Between non-metal atoms`)]),
        T("(b)", 2, R`Faint o barau a rennir sydd mewn moleciwl o ddŵr, $\mathrm{H_2O}$, a moleciwl o fethan, $\mathrm{CH_4}$?`, R`How many shared pairs are in a molecule of water, $\mathrm{H_2O}$, and a molecule of methane, $\mathrm{CH_4}$?`, [W(R`Dŵr: $2$`, R`Water: $2$`), W(R`Methan: $4$`, R`Methane: $4$`)]),
        T("(c)", 2, R`Pam mae gan ddŵr ferwbwynt isel?`, R`Why does water have a low boiling point?`, [W(R`Mae'n foleciwl syml`, R`It is a simple molecule`), W(R`Mae'r grymoedd rhwng y moleciwlau'n wan`, R`The forces between the molecules are weak`)]),
        T("(d)", 2, R`Rhowch ddau ddefnydd o ddefnyddiau clyfar.`, R`Give two uses of smart materials.`, [W(R`Lensys sy'n tywyllu yn yr haul (ffotocromig)`, R`Lenses that darken in the sun (photochromic)`), W(R`Mwg sy'n newid lliw pan mae'n boeth (thermocromig) / fframiau sbectol cof siâp`, R`A mug that changes colour when hot (thermochromic) / shape memory glasses frames`)])] },
      { topic: "gc-acids", q: [R`Mae'r cwestiwn hwn am wneud halwynau.`, R`This question is about making salts.`], p: [
        T("(a)", 3, R`Cwblhewch yr hafaliadau geiriau: (i) magnesiwm $+$ asid sylffwrig; (ii) calsiwm carbonad $+$ asid hydroclorig.`, R`Complete the word equations: (i) magnesium $+$ sulfuric acid; (ii) calcium carbonate $+$ hydrochloric acid.`, [W(R`(i) magnesiwm sylffad $+$ hydrogen`, R`(i) magnesium sulfate $+$ hydrogen`), W(R`(ii) calsiwm clorid $+$ dŵr`, R`(ii) calcium chloride $+$ water`), W(R`$+$ carbon deuocsid`, R`$+$ carbon dioxide`)]),
        T("(b)", 2, R`Sut ydych chi'n profi am hydrogen?`, R`How do you test for hydrogen?`, [W(R`Dal prennyn yn llosgi wrth geg y tiwb`, R`Hold a lighted splint at the mouth of the tube`), W(R`Mae'n gwneud "pop" gwichlyd`, R`It makes a squeaky "pop"`)]),
        T("(c)", 1, R`Pa ïon sy'n gwneud hydoddiant yn asidig?`, R`Which ion makes a solution acidic?`, [S(R`$\mathrm{H^+}$`)])] },
      { topic: "gc-revers", q: [R`Mae'r cwestiwn hwn am adweithiau cildroadwy.`, R`This question is about reversible reactions.`], p: [
        T("(a)", 2, R`Mae copr sylffad glas yn cael ei wresogi. Beth sy'n digwydd i'w liw, a pham?`, R`Blue copper sulfate is heated. What happens to its colour, and why?`, [W(R`Mae'n troi'n wyn`, R`It turns white`), W(R`Mae'n colli dŵr`, R`It loses water`)]),
        T("(b)", 2, R`Beth sy'n digwydd pan mae dŵr yn cael ei ychwanegu at y solid gwyn?`, R`What happens when water is added to the white solid?`, [W(R`Mae'n troi'n las eto`, R`It turns blue again`), W(R`Mae'n cynhesu`, R`It gets warm`)]),
        T("(c)", 1, R`Beth mae'r adwaith hwn yn cael ei ddefnyddio i'w brofi?`, R`What is this reaction used to test for?`, [W(R`Dŵr`, R`Water`)]),
        T("(d)", 2, R`Beth yw adwaith cildroadwy? Rhowch symbol sy'n ei ddangos.`, R`What is a reversible reaction? Give a symbol that shows it.`, [W(R`Adwaith sy'n gallu mynd ymlaen ac yn ôl`, R`A reaction that can go forwards and backwards`), S(R`$\rightleftharpoons$`)])] },
      { topic: "gc-energy", q: [R`Mae'r cwestiwn hwn am ddiagramau lefel egni.`, R`This question is about energy level diagrams.`], p: [
        T("(a)", 2, R`Ar ddiagram lefel egni ar gyfer adwaith ecsothermig, ble mae'r cynhyrchion o'u cymharu â'r adweithyddion? Pam?`, R`On an energy level diagram for an exothermic reaction, where are the products compared with the reactants? Why?`, [W(R`Yn is`, R`Lower`), W(R`Mae egni wedi'i ryddhau i'r amgylchedd`, R`Energy has been released to the surroundings`)]),
        T("(b)", 1, R`Beth yw egni actifadu?`, R`What is activation energy?`, [W(R`Yr egni lleiaf sydd ei angen i ddechrau adwaith`, R`The minimum energy needed to start a reaction`)]),
        T("(c)", 2, R`Beth mae catalydd yn ei wneud i'r egni actifadu, a beth yw effaith hyn?`, R`What does a catalyst do to the activation energy, and what is the effect of this?`, [W(R`Mae'n ei ostwng`, R`It lowers it`), W(R`Felly mae'r adwaith yn gyflymach`, R`So the reaction is faster`)]),
        PK("(d)", 1, R`Pa un sy'n adwaith endothermig?`, R`Which one is an endothermic reaction?`, [[R`Ffotosynthesis`, R`Photosynthesis`], [R`Llosgi coed`, R`Burning wood`], [R`Resbiradaeth`, R`Respiration`], [R`Niwtralu`, R`Neutralisation`]], [0], [W(R`Ffotosynthesis`, R`Photosynthesis`)]),
        T("(e)", 2, R`Mae angen egni i dorri bondiau. Ydy gwneud bondiau'n rhyddhau neu'n cymryd egni? Beth mae hyn yn ei olygu i adwaith ecsothermig?`, R`Energy is needed to break bonds. Does making bonds release or take in energy? What does this mean for an exothermic reaction?`, [W(R`Mae gwneud bondiau'n rhyddhau egni`, R`Making bonds releases energy`), W(R`Mewn adwaith ecsothermig, mae mwy o egni'n cael ei ryddhau wrth wneud bondiau nag sydd ei angen i'w torri`, R`In an exothermic reaction, more energy is released making bonds than is needed to break them`)])] }
    ]
  });
})();
