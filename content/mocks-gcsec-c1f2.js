// GCSE Chemistry mock: Unit 1, Foundation tier, paper 2. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gc1f-m2", gcse: true, subj: "chemistry", unit: "gc1", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "4",
    t: ["Arholiad ffug 2: Uned 1, Haen Sylfaenol", "Mock exam 2: Unit 1, Foundation tier"],
    qs: [
      { topic: "gc-atoms", q: [R`Mae'r cwestiwn hwn am y tabl cyfnodol.`, R`This question is about the periodic table.`], p: [
        T("(a)", 2, R`Beth yw ystyr y rhif grŵp a'r rhif cyfnod?`, R`What do the group number and period number mean?`, [W(R`Grŵp: nifer yr electronau yn y plisgyn allanol`, R`Group: number of electrons in the outer shell`), W(R`Cyfnod: nifer y plisg electronau`, R`Period: number of electron shells`)]),
        T("(b)", 2, R`Mae gan fagnesiwm ffurfwedd $2,8,2$. Ym mha grŵp a chyfnod mae e?`, R`Magnesium has the configuration $2,8,2$. Which group and period is it in?`, [W(R`Grŵp 2`, R`Group 2`), W(R`Cyfnod 3`, R`Period 3`)]),
        PK("(c)", 1, R`Pa liw fflam mae sodiwm yn ei roi?`, R`What flame colour does sodium give?`, [[R`Oren-felyn`, R`Yellow-orange`], [R`Lelog`, R`Lilac`], [R`Coch`, R`Red`], [R`Gwyrdd`, R`Green`]], [0], [W(R`Oren-felyn`, R`Yellow-orange`)]),
        T("(d)", 2, R`Rhowch ddwy briodwedd sydd gan fetelau trosiannol fel haearn a chopr.`, R`Give two properties that transition metals such as iron and copper have.`, [W(R`Ffurfio cyfansoddion lliw`, R`Form coloured compounds`), W(R`Catalyddion da / caled / ymdoddbwynt uchel`, R`Good catalysts / hard / high melting point`)]),
        T("(e)", 2, R`Mae arian nitrad yn cael ei ychwanegu at sodiwm clorid. Beth fyddech chi'n ei weld, a pha ïon mae'n ei ddangos?`, R`Silver nitrate is added to sodium chloride. What would you see, and which ion does it show?`, [W(R`Gwaddod gwyn`, R`A white precipitate`), W(R`Clorid`, R`Chloride`)])] },

      { topic: "gc-subst", q: [R`Mae magnesiwm yn cael ei wresogi mewn crwsibl gyda chaead.

| | Màs / g |
|---|---|
| Crwsibl $+$ caead | $25.40$ |
| Crwsibl $+$ caead $+$ magnesiwm | $25.64$ |
| Crwsibl $+$ caead $+$ magnesiwm ocsid | $25.80$ |`, R`Magnesium is heated in a crucible with a lid.

| | Mass / g |
|---|---|
| Crucible $+$ lid | $25.40$ |
| Crucible $+$ lid $+$ magnesium | $25.64$ |
| Crucible $+$ lid $+$ magnesium oxide | $25.80$ |`], p: [
        N("(a)", 1, R`Cyfrifwch fàs y magnesiwm.`, R`Calculate the mass of magnesium.`, [A("g", 0.24, 0.005)], [S(R`$25.64 - 25.40 = 0.24$ g`)]),
        N("(b)", 1, R`Cyfrifwch fàs y magnesiwm ocsid.`, R`Calculate the mass of magnesium oxide.`, [A("g", 0.4, 0.005)], [S(R`$25.80 - 25.40 = 0.40$ g`)]),
        N("(c)", 1, R`Cyfrifwch fàs yr ocsigen a gyfunodd.`, R`Calculate the mass of oxygen that combined.`, [A("g", 0.16, 0.005)], [S(R`$0.40 - 0.24 = 0.16$ g`)]),
        T("(d)", 2, R`Pam mae'r caead yn cael ei godi weithiau, a pham dim ond ychydig?`, R`Why is the lid lifted sometimes, and why only a little?`, [W(R`I adael ocsigen i mewn`, R`To let oxygen in`), W(R`Heb adael i fwg magnesiwm ocsid ddianc`, R`Without letting magnesium oxide smoke escape`)])] },

      { topic: "gc-water", q: [R`Mae'r cwestiwn hwn am gromatograffaeth.`, R`This question is about chromatography.`], p: [
        T("(a)", 3, R`Disgrifiwch sut i wneud cromatogram o inc.`, R`Describe how to make a chromatogram of ink.`, [W(R`Tynnu llinell bensil ger gwaelod y papur a rhoi smotyn o inc arni`, R`Draw a pencil line near the bottom of the paper and put a spot of ink on it`), W(R`Rhoi'r papur mewn bicer gyda hydoddydd (dŵr) yn is na'r llinell`, R`Put the paper in a beaker with solvent (water) below the line`), W(R`Gadael i'r hydoddydd godi, yna tynnu'r papur allan a'i sychu`, R`Let the solvent rise, then take the paper out and dry it`)]),
        T("(b)", 1, R`Mae inc yn rhoi un smotyn yn unig. Beth mae hyn yn ei ddangos?`, R`An ink gives only one spot. What does this show?`, [W(R`Mae'n bur / un lliw`, R`It is pure / one dye`)]),
        N("(c)", 2, R`Mae smotyn yn teithio $4.5$ cm a'r hydoddydd $9.0$ cm. Cyfrifwch $R_f$.`, R`A spot travels $4.5$ cm and the solvent $9.0$ cm. Calculate $R_f$.`, [A("$R_f$", 0.5)], [S(R`$4.5 \div 9.0$`), S(R`$= 0.5$`)])] },

      { topic: "gc-water", q: [R`Dŵr yw un o'n hadnoddau pwysicaf.`, R`Water is one of our most important resources.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Disgrifiwch sut mae dŵr o afon yn cael ei wneud yn ddiogel i'w yfed, a thrafodwch fanteision ac anfanteision dŵr caled.`, R`Describe how water from a river is made safe to drink, and discuss the advantages and disadvantages of hard water.`],
          ind: [[R`Gwaddodi: gadael i ronynnau mawr suddo`, R`Sedimentation: letting large particles sink`], [R`Hidlo drwy dywod i dynnu gronynnau mân`, R`Filtering through sand to remove fine particles`], [R`Clorineiddio i ladd microbau / bacteria`, R`Chlorination to kill microbes / bacteria`], [R`Dŵr caled: ïonau calsiwm / magnesiwm`, R`Hard water: calcium / magnesium ions`], [R`Manteision: calsiwm yn dda i'r dannedd a'r esgyrn / blas gwell`, R`Advantages: calcium is good for teeth and bones / better taste`], [R`Anfanteision: llysnafedd gyda sebon, angen mwy o sebon; cen mewn tegelli a phibellau`, R`Disadvantages: scum with soap, more soap needed; scale in kettles and pipes`]],
          lv: LV(R`y tri cham trin **a** mantais **ac** anfantais dŵr caled, wedi'u hesbonio'n glir.`, R`all three treatment stages **and** an advantage **and** a disadvantage of hard water, clearly explained.`, R`dau gam trin gyda rhywbeth am ddŵr caled, **neu** dŵr caled wedi'i drafod yn dda gydag un cam.`, R`two treatment stages with something about hard water, **or** hard water discussed well with one stage.`, R`un neu ddau bwynt, e.e. mae clorin yn lladd germau.`, R`one or two points, e.g. chlorine kills germs.`) }] },

      { topic: "gc-earth", q: [R`Mae'r cwestiwn hwn am newid hinsawdd.`, R`This question is about climate change.`], p: [
        PK("(a)", 1, R`Pa nwy yw'r prif nwy tŷ gwydr o losgi tanwyddau ffosil?`, R`Which gas is the main greenhouse gas from burning fossil fuels?`, [[R`Carbon deuocsid`, R`Carbon dioxide`], [R`Ocsigen`, R`Oxygen`], [R`Nitrogen`, R`Nitrogen`], [R`Argon`, R`Argon`]], [0], [W(R`Carbon deuocsid`, R`Carbon dioxide`)]),
        T("(b)", 1, R`Rhowch enw un nwy tŷ gwydr arall.`, R`Name one other greenhouse gas.`, [W(R`Methan / anwedd dŵr`, R`Methane / water vapour`)]),
        T("(c)", 2, R`Rhowch ddwy effaith cynhesu byd-eang.`, R`Give two effects of global warming.`, [W(R`Iâ'n toddi / lefel y môr yn codi`, R`Ice melting / sea level rising`), W(R`Tywydd mwy eithafol / newid mewn cynefinoedd`, R`More extreme weather / changes in habitats`)]),
        T("(d)", 2, R`Rhowch ddau beth y gall teulu eu gwneud i leihau eu hallyriadau carbon.`, R`Give two things a family can do to reduce their carbon emissions.`, [W(R`Inswleiddio'r tŷ / troi'r gwres i lawr`, R`Insulate the house / turn the heating down`), W(R`Cerdded / beicio / defnyddio car trydan / paneli solar`, R`Walk / cycle / use an electric car / solar panels`)])] },

      { topic: "gc-rates", q: [R`Mae'r cwestiwn hwn am gyfradd adweithiau.`, R`This question is about the rate of reactions.`], p: [
        T("(a)", 1, R`Beth sy'n rhaid digwydd i ronynnau er mwyn iddyn nhw adweithio?`, R`What must happen to particles for them to react?`, [W(R`Rhaid iddyn nhw wrthdaro gyda digon o egni`, R`They must collide with enough energy`)]),
        T("(b)", 1, R`Beth yw catalydd?`, R`What is a catalyst?`, [W(R`Sylwedd sy'n cyflymu adwaith heb gael ei ddefnyddio`, R`A substance that speeds up a reaction without being used up`)]),
        N("(c)", 2, R`Mae fflasg yn colli $0.9$ g mewn $3$ munud. Cyfrifwch y gyfradd gymedrig mewn g/munud.`, R`A flask loses $0.9$ g in $3$ minutes. Calculate the mean rate in g/min.`, [A("g/munud|g/min", 0.3)], [S(R`$0.9 \div 3$`), S(R`$= 0.3$`)]),
        T("(d)", 1, R`Pam mae màs y fflasg yn gostwng?`, R`Why does the mass of the flask fall?`, [W(R`Mae nwy (carbon deuocsid) yn dianc`, R`A gas (carbon dioxide) escapes`)]),
        T("(e)", 2, R`Pam mae pobl yn cadw llaeth mewn oergell? Defnyddiwch syniadau am gyfradd.`, R`Why do people keep milk in a fridge? Use ideas about rate.`, [W(R`Mae'r tymheredd isel yn arafu'r adweithiau`, R`The low temperature slows down the reactions`), W(R`Felly mae'n cymryd yn hirach i'r llaeth fynd yn sur / mae bacteria'n tyfu'n arafach`, R`So it takes longer for the milk to go sour / bacteria grow more slowly`)])] },

      { topic: "gc-lime", q: [R`Mae'r cwestiwn hwn am galchfaen.`, R`This question is about limestone.`], p: [
        PK("(a)", 1, R`Beth yw'r enw cemegol ar galchfaen?`, R`What is the chemical name for limestone?`, [[R`Calsiwm carbonad`, R`Calcium carbonate`], [R`Calsiwm ocsid`, R`Calcium oxide`], [R`Sodiwm clorid`, R`Sodium chloride`]], [0], [W(R`Calsiwm carbonad`, R`Calcium carbonate`)]),
        T("(b)", 2, R`Cwblhewch: calsiwm carbonad $\to$ \_\_\_\_\_ $+$ \_\_\_\_\_`, R`Complete: calcium carbonate $\to$ \_\_\_\_\_ $+$ \_\_\_\_\_`, [W(R`calsiwm ocsid`, R`calcium oxide`), W(R`carbon deuocsid`, R`carbon dioxide`)]),
        N("(c)", 2, R`Mae $10$ g o galsiwm carbonad yn cael ei wresogi. Mae $5.6$ g o galsiwm ocsid ar ôl. Pa fàs o garbon deuocsid sydd wedi'i golli?`, R`$10$ g of calcium carbonate is heated. $5.6$ g of calcium oxide is left. What mass of carbon dioxide has been lost?`, [A("g", 4.4)], [S(R`$10 - 5.6$`), S(R`$= 4.4$ g`)]),
        T("(d)", 2, R`Rhowch ddau beth sy'n cael eu gwneud o galchfaen.`, R`Give two things that are made from limestone.`, [W(R`Sment / concrit`, R`Cement / concrete`), W(R`Gwydr / calch`, R`Glass / lime`)])] },
      { topic: "gc-subst", q: [R`Mae'r cwestiwn hwn am elfennau, cyfansoddion a chymysgeddau.`, R`This question is about elements, compounds and mixtures.`], p: [
        T("(a)", 3, R`Dosbarthwch bob un fel elfen, cyfansoddyn neu gymysgedd: ocsigen, carbon deuocsid, dŵr môr.`, R`Classify each as an element, compound or mixture: oxygen, carbon dioxide, seawater.`, [W(R`Ocsigen: elfen`, R`Oxygen: element`), W(R`Carbon deuocsid: cyfansoddyn`, R`Carbon dioxide: compound`), W(R`Dŵr môr: cymysgedd`, R`Seawater: mixture`)]),
        T("(b)", 2, R`Beth yw'r gwahaniaeth rhwng cyfansoddyn a chymysgedd?`, R`What is the difference between a compound and a mixture?`, [W(R`Mewn cyfansoddyn, mae'r elfennau wedi'u bondio'n gemegol`, R`In a compound, the elements are chemically bonded`), W(R`Mewn cymysgedd, does dim bondiau a gellir eu gwahanu'n ffisegol`, R`In a mixture, there are no bonds and they can be separated physically`)]),
        N("(c)", 2, R`Cyfrifwch $M_r$ calsiwm carbonad, $\mathrm{CaCO_3}$. ($A_r$: Ca $= 40$, C $= 12$, O $= 16$)`, R`Calculate the $M_r$ of calcium carbonate, $\mathrm{CaCO_3}$. ($A_r$: Ca $= 40$, C $= 12$, O $= 16$)`, [A("$M_r$", 100)], [S(R`$40 + 12 + 3 \times 16$`), S(R`$= 100$`)]),
        T("(d)", 2, R`Beth yw ystyr y symbolau cyflwr (s) a (g)?`, R`What do the state symbols (s) and (g) mean?`, [W(R`(s): solid`, R`(s): solid`), W(R`(g): nwy`, R`(g): gas`)])] },
      { topic: "gc-atoms", q: [R`Mae'r cwestiwn hwn am adeiledd atomig.`, R`This question is about atomic structure.`], p: [
        T("(a)", 2, R`Ble mae'r protonau a'r electronau mewn atom?`, R`Where are the protons and electrons in an atom?`, [W(R`Protonau: yn y cnewyllyn`, R`Protons: in the nucleus`), W(R`Electronau: mewn plisg o amgylch y cnewyllyn`, R`Electrons: in shells around the nucleus`)]),
        N("(b)", 1, R`Mae gan atom alwminiwm $13$ proton a $14$ niwtron. Beth yw ei rif màs?`, R`An aluminium atom has $13$ protons and $14$ neutrons. What is its mass number?`, [A("", 27)], [S(R`$13 + 14 = 27$`)]),
        N("(c)", 1, R`Faint o electronau sydd ganddo?`, R`How many electrons does it have?`, [A("", 13)], [W(R`Yr un nifer â phrotonau: $13$`, R`The same number as protons: $13$`)]),
        T("(d)", 1, R`Rhowch ffurfwedd electronau alwminiwm.`, R`Give the electronic configuration of aluminium.`, [S(R`$2,8,3$`)]),
        T("(e)", 3, R`Pam mae gan atom ddim gwefr gyffredinol, ond mae gan ïon?`, R`Why does an atom have no overall charge, but an ion does?`, [W(R`Mewn atom, mae nifer y protonau yn hafal i nifer yr electronau`, R`In an atom, the number of protons equals the number of electrons`), W(R`Mae ïon wedi ennill neu golli electronau`, R`An ion has gained or lost electrons`), W(R`Felly dydy'r gwefrau ddim yn cydbwyso mwyach`, R`So the charges no longer balance`)])] },
      { topic: "gc-earth", q: [R`Mae'r cwestiwn hwn am atmosffer cynnar y Ddaear.`, R`This question is about the Earth's early atmosphere.`], p: [
        T("(a)", 2, R`Pa ddau nwy oedd yn bennaf yn yr atmosffer cynnar, ac o ble daethon nhw?`, R`Which two gases were mainly in the early atmosphere, and where did they come from?`, [W(R`Carbon deuocsid ac anwedd dŵr`, R`Carbon dioxide and water vapour`), W(R`O losgfynyddoedd`, R`From volcanoes`)]),
        T("(b)", 2, R`Sut ffurfiodd y cefnforoedd?`, R`How did the oceans form?`, [W(R`Oerodd y Ddaear`, R`The Earth cooled`), W(R`Cyddwysodd yr anwedd dŵr`, R`The water vapour condensed`)]),
        T("(c)", 2, R`O ble daeth yr ocsigen yn yr atmosffer?`, R`Where did the oxygen in the atmosphere come from?`, [W(R`Ffotosynthesis`, R`Photosynthesis`), W(R`Gan blanhigion / algâu cynnar`, R`By early plants / algae`)]),
        T("(d)", 3, R`Pwy awgrymodd fod y cyfandiroedd yn symud, a pham na chafodd ei syniad ei dderbyn am amser hir?`, R`Who suggested that the continents move, and why wasn't his idea accepted for a long time?`, [W(R`Alfred Wegener`, R`Alfred Wegener`), W(R`Ni allai esbonio sut roedd y cyfandiroedd yn symud`, R`He couldn't explain how the continents moved`), W(R`Doedd dim tystiolaeth o'r mecanwaith tan yr 1960au`, R`There was no evidence of the mechanism until the 1960s`)])] },
      { topic: "gc-rates", q: [R`Mae disgybl yn profi effaith crynodiad asid ar gyfradd yr adwaith gyda magnesiwm.

| Crynodiad / mol/dm³ | $0.5$ | $1.0$ | $1.5$ | $2.0$ |
|---|---|---|---|---|
| Amser i'r Mg ddiflannu / s | $120$ | $60$ | $40$ | $30$ |`, R`A pupil tests the effect of acid concentration on the rate of the reaction with magnesium.

| Concentration / mol/dm³ | $0.5$ | $1.0$ | $1.5$ | $2.0$ |
|---|---|---|---|---|
| Time for Mg to disappear / s | $120$ | $60$ | $40$ | $30$ |`], p: [
        T("(a)", 1, R`Beth yw'r newidyn annibynnol?`, R`What is the independent variable?`, [W(R`Crynodiad yr asid`, R`The concentration of the acid`)]),
        T("(b)", 2, R`Disgrifiwch y patrwm ac esboniwch ef.`, R`Describe the pattern and explain it.`, [W(R`Crynodiad uwch, amser byrrach (cyfradd uwch)`, R`Higher concentration, shorter time (faster rate)`), W(R`Mwy o ronynnau asid, felly mwy o wrthdrawiadau`, R`More acid particles, so more collisions`)]),
        N("(c)", 2, R`Rhagfynegwch yr amser ar $3.0$ mol/dm³.`, R`Predict the time at $3.0$ mol/dm³.`, [A("s", 20, 1)], [W(R`Mae dyblu'r crynodiad yn haneru'r amser`, R`Doubling the concentration halves the time`), S(R`$60 \div 3 = 20$ s`)]),
        T("(d)", 1, R`Rhowch un mesur diogelwch.`, R`Give one safety measure.`, [W(R`Gwisgo sbectol ddiogelwch`, R`Wear safety glasses`)]),
        T("(e)", 2, R`Pam dylai'r disgybl ddefnyddio darnau o fagnesiwm sydd yr un hyd?`, R`Why should the pupil use pieces of magnesium that are the same length?`, [W(R`Fel bod yr arwynebedd a'r màs yr un fath`, R`So the surface area and mass are the same`), W(R`Felly dim ond y crynodiad sy'n newid: prawf teg`, R`So only the concentration changes: a fair test`)])] }
    ]
  });
})();
