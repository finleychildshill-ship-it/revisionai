// GCSE Chemistry mock: Unit 1, Foundation tier, paper 1. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gc1f-m1", gcse: true, subj: "chemistry", unit: "gc1", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "8",
    t: ["Arholiad ffug 1: Uned 1, Haen Sylfaenol", "Mock exam 1: Unit 1, Foundation tier"],
    qs: [
      { topic: "gc-subst", q: [R`Mae'r cwestiwn hwn am sylweddau.`, R`This question is about substances.`], p: [
        PK("(a)", 1, R`Pa un sy'n elfen?`, R`Which one is an element?`, [[R`Haearn`, R`Iron`], [R`Dŵr`, R`Water`], [R`Aer`, R`Air`], [R`Halen`, R`Salt`]], [0], [W(R`Haearn`, R`Iron`)]),
        PK("(b)", 1, R`Pa un sy'n gymysgedd?`, R`Which one is a mixture?`, [[R`Aer`, R`Air`], [R`Ocsigen`, R`Oxygen`], [R`Carbon deuocsid`, R`Carbon dioxide`], [R`Copr`, R`Copper`]], [0], [W(R`Aer`, R`Air`)]),
        T("(c)", 2, R`Faint o atomau o bob elfen sydd yn $\mathrm{H_2SO_4}$?`, R`How many atoms of each element are in $\mathrm{H_2SO_4}$?`, [S(R`H: $2$, S: $1$`), S(R`O: $4$`)]),
        N("(d)", 2, R`Cyfrifwch $M_r$ $\mathrm{H_2SO_4}$. ($A_r$: H $= 1$, S $= 32$, O $= 16$)`, R`Calculate the $M_r$ of $\mathrm{H_2SO_4}$. ($A_r$: H $= 1$, S $= 32$, O $= 16$)`, [A("$M_r$", 98)], [S(R`$2 + 32 + 64$`), S(R`$= 98$`)]),
        T("(e)", 2, R`Cwblhewch yr hafaliad: \_\_ $\mathrm{H_2 + O_2 \to}$ \_\_ $\mathrm{H_2O}$`, R`Complete the equation: \_\_ $\mathrm{H_2 + O_2 \to}$ \_\_ $\mathrm{H_2O}$`, [S(R`$2\mathrm{H_2}$`), S(R`$2\mathrm{H_2O}$`)])] },

      { topic: "gc-subst", q: [R`Mae'r cwestiwn hwn am wahanu cymysgeddau.`, R`This question is about separating mixtures.`], p: [
        T("(a)", 3, R`Cysylltwch bob cymysgedd â'r dull gorau: tywod a dŵr; halen o ddŵr halen; lliwiau mewn inc.`, R`Match each mixture with the best method: sand and water; salt from salt water; dyes in ink.`, [W(R`Tywod a dŵr: hidlo`, R`Sand and water: filtration`), W(R`Halen o ddŵr halen: anweddu / crisialu`, R`Salt from salt water: evaporation / crystallisation`), W(R`Lliwiau mewn inc: cromatograffaeth`, R`Dyes in ink: chromatography`)]),
        T("(b)", 2, R`Disgrifiwch y gronynnau mewn solid ac mewn nwy.`, R`Describe the particles in a solid and in a gas.`, [W(R`Solid: yn agos at ei gilydd, mewn trefn, yn dirgrynu yn eu lle`, R`Solid: close together, in order, vibrating in place`), W(R`Nwy: ymhell oddi wrth ei gilydd, yn symud yn gyflym ar hap`, R`Gas: far apart, moving quickly at random`)])] },

      { topic: "gc-atoms", q: [R`Mae'r cwestiwn hwn am atomau.`, R`This question is about atoms.`], p: [
        T("(a)", 3, R`Cwblhewch: mae proton â gwefr \_\_\_, mae niwtron â gwefr \_\_\_, ac mae electron â gwefr \_\_\_.`, R`Complete: a proton has a charge of \_\_\_, a neutron has a charge of \_\_\_, and an electron has a charge of \_\_\_.`, [S(R`$+1$`), S(R`$0$`), S(R`$-1$`)]),
        N("(b)", 1, R`Mae gan atom carbon rif atomig $6$ a rhif màs $12$. Faint o niwtronau sydd ganddo?`, R`A carbon atom has atomic number $6$ and mass number $12$. How many neutrons does it have?`, [A("", 6)], [S(R`$12 - 6 = 6$`)]),
        T("(c)", 1, R`Rhowch ffurfwedd electronau sodiwm (rhif atomig $11$).`, R`Give the electronic configuration of sodium (atomic number $11$).`, [S(R`$2,8,1$`)]),
        T("(d)", 1, R`Ym mha grŵp mae sodiwm?`, R`Which group is sodium in?`, [W(R`Grŵp 1`, R`Group 1`)]),
        T("(e)", 2, R`Mae carbon-12 a charbon-14 yn isotopau. Beth yw ystyr isotopau?`, R`Carbon-12 and carbon-14 are isotopes. What does isotopes mean?`, [W(R`Yr un nifer o brotonau`, R`The same number of protons`), W(R`Nifer gwahanol o niwtronau`, R`A different number of neutrons`)])] },

      { topic: "gc-atoms", q: [R`Mae athro'n rhoi darn bach o sodiwm mewn dŵr.`, R`A teacher puts a small piece of sodium in water.`], p: [
        T("(a)", 2, R`Rhowch ddau beth y byddai'r dosbarth yn eu gweld.`, R`Give two things the class would see.`, [W(R`Mae'n arnofio / gwibio o gwmpas`, R`It floats / darts around`), W(R`Eferwi / toddi'n bêl / diflannu`, R`Fizzing / melts into a ball / disappears`)]),
        T("(b)", 2, R`Enwch y ddau gynnyrch.`, R`Name the two products.`, [W(R`Sodiwm hydrocsid`, R`Sodium hydroxide`), W(R`Hydrogen`, R`Hydrogen`)]),
        T("(c)", 1, R`Pam mae'r athro'n defnyddio darn bach yn unig?`, R`Why does the teacher use only a small piece?`, [W(R`Mae'r adwaith yn ffyrnig / peryglus`, R`The reaction is vigorous / dangerous`)]),
        PK("(d)", 1, R`Pa fetel grŵp 1 sydd fwyaf adweithiol?`, R`Which group 1 metal is most reactive?`, [[R`Potasiwm`, R`Potassium`], [R`Sodiwm`, R`Sodium`], [R`Lithiwm`, R`Lithium`]], [0], [W(R`Potasiwm`, R`Potassium`)])] },

      { topic: "gc-water", q: [R`Mae'r cwestiwn hwn am ddŵr yfed.`, R`This question is about drinking water.`], p: [
        T("(a)", 2, R`Mae dŵr yn cael ei hidlo drwy dywod. Beth mae hyn yn ei dynnu, a pham na all hidlo wneud dŵr yn ddiogel ar ei ben ei hun?`, R`Water is filtered through sand. What does this remove, and why can't filtering make water safe on its own?`, [W(R`Mae'n tynnu gronynnau anhydawdd`, R`It removes insoluble particles`), W(R`Dydy e ddim yn lladd microbau / tynnu sylweddau hydawdd`, R`It doesn't kill microbes / remove dissolved substances`)]),
        T("(b)", 1, R`Pa gemegyn sy'n cael ei ychwanegu i ladd microbau?`, R`Which chemical is added to kill microbes?`, [W(R`Clorin`, R`Chlorine`)]),
        T("(c)", 2, R`Beth yw dŵr caled? Rhowch un o'i broblemau.`, R`What is hard water? Give one of its problems.`, [W(R`Dŵr sy'n cynnwys ïonau calsiwm / magnesiwm`, R`Water that contains calcium / magnesium ions`), W(R`Mae'n gwneud llysnafedd gyda sebon / cen mewn tegelli`, R`It makes scum with soap / scale in kettles`)]),
        N("(d)", 2, R`Mewn cromatogram, mae smotyn yn teithio $3$ cm a'r hydoddydd yn teithio $10$ cm. Cyfrifwch $R_f$. [$R_f = \dfrac{\text{pellter y smotyn}}{\text{pellter y hydoddydd}}$]`, R`In a chromatogram, a spot travels $3$ cm and the solvent travels $10$ cm. Calculate $R_f$. [$R_f = \dfrac{\text{distance of spot}}{\text{distance of solvent}}$]`, [A("$R_f$", 0.3)], [S(R`$3 \div 10$`), S(R`$= 0.3$`)])] },

      { topic: "gc-earth", q: [R`Mae'r siart yn dangos y nwyon yn yr aer heddiw: nitrogen $78\%$, ocsigen $21\%$, eraill $1\%$.`, R`The chart shows the gases in the air today: nitrogen $78\%$, oxygen $21\%$, others $1\%$.`], p: [
        N("(a)", 1, R`Faint o nitrogen sydd mewn $200$ cm³ o aer?`, R`How much nitrogen is in $200$ cm³ of air?`, [A("cm³", 156)], [S(R`$200 \times 0.78 = 156$ cm³`)]),
        T("(b)", 2, R`Enwch ddau nwy yn y $1\%$ "eraill".`, R`Name two gases in the $1\%$ "others".`, [W(R`Argon`, R`Argon`), W(R`Carbon deuocsid / anwedd dŵr / neon`, R`Carbon dioxide / water vapour / neon`)]),
        T("(c)", 2, R`Roedd llawer mwy o garbon deuocsid yn yr atmosffer cynnar. Rhowch ddwy ffordd y gostyngodd.`, R`There was much more carbon dioxide in the early atmosphere. Give two ways it decreased.`, [W(R`Ffotosynthesis gan blanhigion`, R`Photosynthesis by plants`), W(R`Hydoddi yn y cefnforoedd / ffurfio creigiau carbonad`, R`Dissolving in the oceans / forming carbonate rocks`)]),
        T("(d)", 2, R`Pam mae carbon deuocsid yn yr atmosffer yn cynyddu heddiw?`, R`Why is carbon dioxide in the atmosphere increasing today?`, [W(R`Llosgi tanwyddau ffosil`, R`Burning fossil fuels`), W(R`Datgoedwigo`, R`Deforestation`)])] },

      { topic: "gc-rates", q: [R`Mae disgybl yn ychwanegu magnesiwm at asid ac yn casglu'r hydrogen.

| Amser / s | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ |
|---|---|---|---|---|---|---|
| Cyfaint / cm³ | $0$ | $24$ | $40$ | $48$ | $50$ | $50$ |`, R`A pupil adds magnesium to acid and collects the hydrogen.

| Time / s | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ |
|---|---|---|---|---|---|---|
| Volume / cm³ | $0$ | $24$ | $40$ | $48$ | $50$ | $50$ |`], p: [
        N("(a)", 2, R`Cyfrifwch y gyfradd gymedrig yn y $10$ s cyntaf.`, R`Calculate the mean rate in the first $10$ s.`, [A("cm³/s", 2.4)], [S(R`$24 \div 10$`), S(R`$= 2.4$ cm³/s`)]),
        T("(b)", 1, R`Ar ba amser y gorffennodd yr adwaith?`, R`At what time did the reaction finish?`, [S(R`$40$ s`)]),
        T("(c)", 2, R`Rhowch ddwy ffordd o wneud yr adwaith yn gyflymach.`, R`Give two ways to make the reaction faster.`, [W(R`Asid mwy crynodedig / asid cynhesach`, R`More concentrated acid / warmer acid`), W(R`Powdr magnesiwm / catalydd`, R`Magnesium powder / a catalyst`)]),
        T("(d)", 1, R`Pa offer sy'n cael ei ddefnyddio i gasglu a mesur y nwy?`, R`Which apparatus is used to collect and measure the gas?`, [W(R`Chwistrell nwy`, R`Gas syringe`)])] },

      { topic: "gc-lime", q: [R`Mae calchfaen yn ddefnyddiol iawn.`, R`Limestone is very useful.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Disgrifiwch beth sy'n digwydd pan mae calchfaen yn cael ei wresogi'n gryf ac yna'n cael dŵr wedi'i ychwanegu, a rhowch ddefnyddiau ar gyfer y cynhyrchion.`, R`Describe what happens when limestone is heated strongly and then has water added, and give uses for the products.`],
          ind: [[R`Calchfaen yw calsiwm carbonad`, R`Limestone is calcium carbonate`], [R`Wrth ei wresogi, mae'n dadelfennu i galsiwm ocsid (calch brwd) a charbon deuocsid`, R`When heated, it decomposes to calcium oxide (quicklime) and carbon dioxide`], [R`Ychwanegu dŵr: mae'n mynd yn boeth, yn hisian ac yn chwalu`, R`Adding water: it gets hot, hisses and crumbles`], [R`Mae'n ffurfio calsiwm hydrocsid (calch tawdd)`, R`It forms calcium hydroxide (slaked lime)`], [R`Defnyddiau calch tawdd: niwtralu pridd asidig neu lynnoedd; dŵr calch`, R`Uses of slaked lime: neutralising acidic soil or lakes; limewater`], [R`Defnyddiau calchfaen: sment, concrit, gwydr, adeiladu`, R`Uses of limestone: cement, concrete, glass, building`]],
          lv: LV(R`y ddau adwaith gyda'r cynhyrchion cywir **a** sylwadau **a** o leiaf dau ddefnydd.`, R`both reactions with the correct products **and** observations **and** at least two uses.`, R`un adwaith yn gywir gyda rhai defnyddiau, **neu** y ddau adwaith heb ddefnyddiau.`, R`one reaction correct with some uses, **or** both reactions without uses.`, R`un neu ddau bwynt, e.e. mae calchfaen yn cael ei ddefnyddio i adeiladu.`, R`one or two points, e.g. limestone is used for building.`) }] },

      { topic: "gc-lime", q: [R`Mae cwmni eisiau agor chwarel galchfaen.`, R`A company wants to open a limestone quarry.`], p: [
        T("(a)", 2, R`Rhowch ddwy fantais i'r ardal leol.`, R`Give two benefits to the local area.`, [W(R`Swyddi`, R`Jobs`), W(R`Busnes i siopau lleol / ffyrdd gwell / deunyddiau adeiladu`, R`Business for local shops / better roads / building materials`)]),
        T("(b)", 2, R`Rhowch ddwy anfantais.`, R`Give two drawbacks.`, [W(R`Sŵn / llwch`, R`Noise / dust`), W(R`Lorïau / difetha'r tirlun / colli cynefinoedd`, R`Lorries / spoiling the landscape / loss of habitats`)]),
        T("(c)", 1, R`Pa nwy sy'n troi dŵr calch yn llaethog?`, R`Which gas turns limewater milky?`, [W(R`Carbon deuocsid`, R`Carbon dioxide`)])] },
      { topic: "gc-atoms", q: [R`Mae'r cwestiwn hwn am grŵp 7, yr halogenau.`, R`This question is about group 7, the halogens.`], p: [
        T("(a)", 3, R`Cysylltwch bob halogen â'i olwg ar dymheredd ystafell: clorin, bromin, ïodin.`, R`Match each halogen with its appearance at room temperature: chlorine, bromine, iodine.`, [W(R`Clorin: nwy gwyrdd-melyn`, R`Chlorine: yellow-green gas`), W(R`Bromin: hylif oren-frown`, R`Bromine: orange-brown liquid`), W(R`Ïodin: solid llwyd-ddu`, R`Iodine: grey-black solid`)]),
        T("(b)", 1, R`Sut mae adweithedd yn newid i lawr grŵp 7?`, R`How does reactivity change down group 7?`, [W(R`Mae'n gostwng`, R`It decreases`)]),
        T("(c)", 2, R`Mae clorin yn cael ei ychwanegu at sodiwm bromid. Beth sy'n digwydd, a pham?`, R`Chlorine is added to sodium bromide. What happens, and why?`, [W(R`Mae bromin yn cael ei ddadleoli / mae'r hydoddiant yn troi'n oren`, R`Bromine is displaced / the solution turns orange`), W(R`Mae clorin yn fwy adweithiol na bromin`, R`Chlorine is more reactive than bromine`)]),
        PK("(d)", 1, R`Pam mae nwyon nobl yn anadweithiol?`, R`Why are noble gases unreactive?`, [[R`Mae ganddyn nhw blisgyn allanol llawn`, R`They have a full outer shell`], [R`Maen nhw'n nwyon`, R`They are gases`], [R`Maen nhw'n fetelau`, R`They are metals`]], [0], [W(R`Plisgyn allanol llawn`, R`Full outer shell`)]),
        T("(e)", 1, R`Rhowch un defnydd o glorin.`, R`Give one use of chlorine.`, [W(R`Trin dŵr / gwneud cannydd / plastig PVC`, R`Treating water / making bleach / PVC plastic`)])] },
      { topic: "gc-earth", q: [R`Mae'r cwestiwn hwn am y Ddaear.`, R`This question is about the Earth.`], p: [
        T("(a)", 3, R`Enwch dair haen y Ddaear, o'r tu allan i mewn.`, R`Name the three layers of the Earth, from the outside in.`, [W(R`Cramen`, R`Crust`), W(R`Mantell`, R`Mantle`), W(R`Craidd`, R`Core`)]),
        T("(b)", 2, R`Beth sy'n gallu digwydd lle mae platiau tectonig yn cwrdd?`, R`What can happen where tectonic plates meet?`, [W(R`Daeargrynfeydd`, R`Earthquakes`), W(R`Llosgfynyddoedd / mynyddoedd yn ffurfio`, R`Volcanoes / mountains forming`)]),
        T("(c)", 2, R`Cysylltwch bob nwy â'i brawf: ocsigen; carbon deuocsid.`, R`Match each gas with its test: oxygen; carbon dioxide.`, [W(R`Ocsigen: ailgynnau prennyn sy'n mudlosgi`, R`Oxygen: relights a glowing splint`), W(R`Carbon deuocsid: troi dŵr calch yn llaethog`, R`Carbon dioxide: turns limewater milky`)])] },
      { topic: "gc-rates", q: [R`Mae disgybl yn amseru pa mor hir mae'n ei gymryd i dabled eferw hydoddi mewn dŵr ar dymereddau gwahanol.

| Tymheredd / °C | $20$ | $30$ | $40$ | $50$ |
|---|---|---|---|---|
| Amser / s | $60$ | $42$ | $30$ | $21$ |`, R`A pupil times how long it takes an effervescent tablet to dissolve in water at different temperatures.

| Temperature / °C | $20$ | $30$ | $40$ | $50$ |
|---|---|---|---|---|
| Time / s | $60$ | $42$ | $30$ | $21$ |`], p: [
        T("(a)", 1, R`Disgrifiwch y patrwm.`, R`Describe the pattern.`, [W(R`Po uchaf yw'r tymheredd, cyflymaf yw'r adwaith (llai o amser)`, R`The higher the temperature, the faster the reaction (less time)`)]),
        T("(b)", 2, R`Esboniwch y patrwm gan ddefnyddio gronynnau.`, R`Explain the pattern using particles.`, [W(R`Mae gronynnau'n symud yn gyflymach ar dymheredd uwch`, R`Particles move faster at higher temperature`), W(R`Felly mae mwy o wrthdrawiadau, a mwy ohonyn nhw â digon o egni`, R`So there are more collisions, and more of them with enough energy`)]),
        T("(c)", 2, R`Rhowch ddau beth y dylai'r disgybl eu cadw'r un fath.`, R`Give two things the pupil should keep the same.`, [W(R`Cyfaint y dŵr`, R`Volume of water`), W(R`Yr un math / maint o dabled`, R`The same type / size of tablet`)]),
        T("(d)", 2, R`Mae'r disgybl yn malu'r dabled yn bowdr. Beth fydd yn digwydd i'r amser, a pham?`, R`The pupil crushes the tablet into a powder. What will happen to the time, and why?`, [W(R`Bydd yr amser yn fyrrach`, R`The time will be shorter`), W(R`Mae gan bowdr fwy o arwynebedd arwyneb`, R`A powder has more surface area`)])] }
    ]
  });
})();
