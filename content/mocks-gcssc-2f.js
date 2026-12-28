// The Sciences (Double Award) chemistry mock: Unit 2, Foundation tier. 56 marks, 1 h 15 min.
// Original questions in WJEC style, not WJEC papers. No extended-response (QER) question. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gs2f-m1", gcse: true, subj: "scichem", unit: "gs2", mins: 75, kit: ["pen", "paper", "calc"], total: 56,
    t: ["Arholiad ffug: Uned 2, Haen Sylfaenol", "Mock exam: Unit 2, Foundation tier"],
    qs: [
      { topic: "gs2-matter", q: [R`Mae'r cwestiwn hwn am sylweddau.`, R`This question is about substances.`], p: [
        T("(a)", 3, R`Dosbarthwch bob un fel elfen, cyfansoddyn neu gymysgedd: copr; sodiwm clorid; aer.`, R`Classify each as an element, compound or mixture: copper; sodium chloride; air.`, [W(R`Copr: elfen`, R`Copper: element`), W(R`Sodiwm clorid: cyfansoddyn`, R`Sodium chloride: compound`), W(R`Aer: cymysgedd`, R`Air: mixture`)]),
        N("(b)", 2, R`Cyfrifwch $M_r$ magnesiwm ocsid, MgO. ($A_r$: Mg $= 24$, O $= 16$)`, R`Calculate the $M_r$ of magnesium oxide, MgO. ($A_r$: Mg $= 24$, O $= 16$)`, [A("$M_r$", 40)], [S(R`$24 + 16$`), S(R`$= 40$`)]),
        T("(c)", 2, R`Cwblhewch: \_\_ $\mathrm{Mg + O_2 \to}$ \_\_ $\mathrm{MgO}$`, R`Complete: \_\_ $\mathrm{Mg + O_2 \to}$ \_\_ $\mathrm{MgO}$`, [S(R`$2\mathrm{Mg}$`), S(R`$2\mathrm{MgO}$`)]),
        T("(d)", 2, R`Sut byddech chi'n cael halen o ddŵr halen?`, R`How would you get salt from salt water?`, [W(R`Gwresogi i anweddu'r dŵr`, R`Heat to evaporate the water`), W(R`Mae'r halen yn cael ei adael ar ôl / yn crisialu`, R`The salt is left behind / crystallises`)])] },

      { topic: "gs2-atoms", q: [R`Mae'r cwestiwn hwn am atomau a'r tabl cyfnodol.`, R`This question is about atoms and the periodic table.`], p: [
        T("(a)", 2, R`Mae gan atom ocsigen $8$ proton ac $8$ niwtron. Beth yw ei rif atomig a'i rif màs?`, R`An oxygen atom has $8$ protons and $8$ neutrons. What are its atomic number and mass number?`, [W(R`Rhif atomig: $8$`, R`Atomic number: $8$`), W(R`Rhif màs: $16$`, R`Mass number: $16$`)]),
        T("(b)", 1, R`Rhowch ffurfwedd electronau ocsigen.`, R`Give the electronic configuration of oxygen.`, [S(R`$2,6$`)]),
        PK("(c)", 1, R`Pa grŵp sy'n cynnwys y nwyon nobl?`, R`Which group contains the noble gases?`, [[R`Grŵp 0`, R`Group 0`], [R`Grŵp 1`, R`Group 1`], [R`Grŵp 7`, R`Group 7`]], [0], [W(R`Grŵp 0`, R`Group 0`)]),
        T("(d)", 2, R`Rhowch ddau beth y byddech chi'n eu gweld pan mae lithiwm yn cael ei roi mewn dŵr.`, R`Give two things you would see when lithium is put in water.`, [W(R`Mae'n arnofio`, R`It floats`), W(R`Mae'n eferwi / symud o gwmpas yn araf / diflannu`, R`It fizzes / moves around slowly / disappears`)]),
        T("(e)", 2, R`Sut mae adweithedd yn newid i lawr grŵp 1 ac i lawr grŵp 7?`, R`How does reactivity change down group 1 and down group 7?`, [W(R`Grŵp 1: cynyddu`, R`Group 1: increases`), W(R`Grŵp 7: lleihau`, R`Group 7: decreases`)])] },

      { topic: "gs2-water", q: [R`Mae'r cwestiwn hwn am ddŵr.`, R`This question is about water.`], p: [
        T("(a)", 2, R`Rhowch ddau gam wrth drin dŵr yfed.`, R`Give two stages in treating drinking water.`, [W(R`Hidlo / gwaddodi`, R`Filtration / sedimentation`), W(R`Clorineiddio`, R`Chlorination`)]),
        T("(b)", 2, R`Beth sy'n gwneud dŵr yn galed, a pha broblem mae'n ei hachosi?`, R`What makes water hard, and what problem does it cause?`, [W(R`Ïonau calsiwm / magnesiwm wedi'u hydoddi`, R`Dissolved calcium / magnesium ions`), W(R`Llysnafedd gyda sebon / cen`, R`Scum with soap / scale`)]),
        N("(c)", 2, R`Mae smotyn yn teithio $2$ cm ac mae'r hydoddydd yn teithio $8$ cm. Cyfrifwch $R_f$.`, R`A spot travels $2$ cm and the solvent travels $8$ cm. Calculate $R_f$.`, [A("$R_f$", 0.25)], [S(R`$2 \div 8$`), S(R`$= 0.25$`)])] },

      { topic: "gs2-earth", q: [R`Mae'r cwestiwn hwn am y Ddaear a'i hatmosffer.`, R`This question is about the Earth and its atmosphere.`], p: [
        T("(a)", 2, R`Pa ddau nwy sy'n gwneud y rhan fwyaf o'r aer heddiw?`, R`Which two gases make up most of the air today?`, [W(R`Nitrogen`, R`Nitrogen`), W(R`Ocsigen`, R`Oxygen`)]),
        T("(b)", 2, R`O ble daeth yr ocsigen yn yr atmosffer?`, R`Where did the oxygen in the atmosphere come from?`, [W(R`Ffotosynthesis`, R`Photosynthesis`), W(R`Gan blanhigion / algâu`, R`By plants / algae`)]),
        T("(c)", 2, R`Rhowch ddau achos o'r cynnydd mewn carbon deuocsid yn yr atmosffer.`, R`Give two causes of the increase in carbon dioxide in the atmosphere.`, [W(R`Llosgi tanwyddau ffosil`, R`Burning fossil fuels`), W(R`Datgoedwigo`, R`Deforestation`)]),
        T("(d)", 1, R`Beth sy'n achosi i blatiau tectonig symud?`, R`What causes tectonic plates to move?`, [W(R`Ceryntau darfudiad yn y fantell`, R`Convection currents in the mantle`)])] },

      { topic: "gs2-rates", q: [R`Mae disgybl yn ychwanegu sglodion marmor at asid ac yn casglu'r nwy.

| Amser / s | $0$ | $20$ | $40$ | $60$ | $80$ |
|---|---|---|---|---|---|
| Cyfaint / cm³ | $0$ | $30$ | $50$ | $60$ | $60$ |`, R`A pupil adds marble chips to acid and collects the gas.

| Time / s | $0$ | $20$ | $40$ | $60$ | $80$ |
|---|---|---|---|---|---|
| Volume / cm³ | $0$ | $30$ | $50$ | $60$ | $60$ |`], p: [
        N("(a)", 2, R`Cyfrifwch y gyfradd gymedrig yn yr $20$ s cyntaf.`, R`Calculate the mean rate in the first $20$ s.`, [A("cm³/s", 1.5)], [S(R`$30 \div 20$`), S(R`$= 1.5$ cm³/s`)]),
        T("(b)", 1, R`Pa nwy sy'n cael ei gasglu?`, R`Which gas is collected?`, [W(R`Carbon deuocsid`, R`Carbon dioxide`)]),
        T("(c)", 2, R`Rhowch ddwy ffordd o wneud yr adwaith yn gyflymach.`, R`Give two ways of making the reaction faster.`, [W(R`Sglodion llai / powdr`, R`Smaller chips / powder`), W(R`Asid poethach / mwy crynodedig`, R`Hotter / more concentrated acid`)]),
        T("(d)", 1, R`Pam mae'r cyfaint yn stopio cynyddu?`, R`Why does the volume stop increasing?`, [W(R`Mae un adweithydd wedi'i ddefnyddio i gyd`, R`One reactant has been used up`)])] },

      { topic: "gs2-atoms", q: [R`Mae'r cwestiwn hwn am brofion nwy.`, R`This question is about gas tests.`], p: [
        T("(a)", 3, R`Rhowch y prawf am bob nwy: hydrogen; ocsigen; carbon deuocsid.`, R`Give the test for each gas: hydrogen; oxygen; carbon dioxide.`, [W(R`Hydrogen: "pop" gwichlyd gyda phrennyn yn llosgi`, R`Hydrogen: squeaky "pop" with a lighted splint`), W(R`Ocsigen: ailgynnau prennyn sy'n mudlosgi`, R`Oxygen: relights a glowing splint`), W(R`Carbon deuocsid: troi dŵr calch yn llaethog`, R`Carbon dioxide: turns limewater milky`)])] },

      { topic: "gs2-matter", q: [R`Mae'r cwestiwn hwn am y model gronynnau.`, R`This question is about the particle model.`], p: [
        T("(a)", 3, R`Disgrifiwch drefniant a symudiad y gronynnau mewn solid, hylif a nwy.`, R`Describe the arrangement and movement of the particles in a solid, a liquid and a gas.`, [W(R`Solid: agos, mewn trefn, dirgrynu yn eu lle`, R`Solid: close, in order, vibrating in place`), W(R`Hylif: agos, ar hap, llithro heibio i'w gilydd`, R`Liquid: close, random, sliding past each other`), W(R`Nwy: pell oddi wrth ei gilydd, symud yn gyflym i bob cyfeiriad`, R`Gas: far apart, moving quickly in all directions`)]),
        T("(b)", 2, R`Pam mae nwyon yn hawdd eu cywasgu ond dydy solidau ddim?`, R`Why are gases easy to compress but solids are not?`, [W(R`Mae bylchau mawr rhwng gronynnau nwy`, R`There are big gaps between gas particles`), W(R`Mae gronynnau solid eisoes yn cyffwrdd`, R`Solid particles are already touching`)])] },
      { topic: "gs2-water", q: [R`Mae disgybl yn gwneud cromatogram o bedwar inc: A, B, C ac inc o lythyr dirgel, X.`, R`A pupil makes a chromatogram of four inks: A, B, C and ink from a mystery letter, X.`], p: [
        T("(a)", 2, R`Mae gan X ddau smotyn ar yr un uchder â'r smotiau yn A. Mae gan B ac C smotiau ar uchderau gwahanol. Pa inc oedd yn y llythyr? Esboniwch.`, R`X has two spots at the same height as the spots in A. B and C have spots at different heights. Which ink was in the letter? Explain.`, [S(R`A`), W(R`Mae'r smotiau'n cyfateb / yr un gwerthoedd $R_f$`, R`The spots match / the same $R_f$ values`)]),
        T("(b)", 1, R`Pam mae'r llinell gychwyn yn cael ei thynnu mewn pensil?`, R`Why is the start line drawn in pencil?`, [W(R`Fydd pensil ddim yn hydoddi yn y hydoddydd`, R`Pencil won't dissolve in the solvent`)]),
        T("(c)", 1, R`Faint o liwiau sydd yn inc A?`, R`How many dyes are in ink A?`, [S(R`$2$`)])] },
      { topic: "gs2-rates", q: [R`Mae'r cwestiwn hwn am gyfraddau.`, R`This question is about rates.`], p: [
        T("(a)", 2, R`Pam mae llaeth yn mynd yn sur yn gyflymach ar ddiwrnod poeth?`, R`Why does milk go sour faster on a hot day?`, [W(R`Mae'r adweithiau'n gyflymach ar dymheredd uwch`, R`The reactions are faster at higher temperature`), W(R`Mae gronynnau'n symud yn gyflymach ac yn gwrthdaro'n amlach`, R`Particles move faster and collide more often`)]),
        T("(b)", 2, R`Beth yw catalydd, a rhowch un enghraifft o gatalydd biolegol.`, R`What is a catalyst, and give one example of a biological catalyst.`, [W(R`Sylwedd sy'n cyflymu adwaith heb gael ei ddefnyddio`, R`A substance that speeds up a reaction without being used up`), W(R`Ensym`, R`An enzyme`)]),
        N("(c)", 2, R`Mae fflasg yn colli $1.6$ g mewn $4$ munud. Cyfrifwch y gyfradd gymedrig.`, R`A flask loses $1.6$ g in $4$ minutes. Calculate the mean rate.`, [A("g/munud|g/min", 0.4)], [S(R`$1.6 \div 4$`), S(R`$= 0.4$`)]),
        T("(d)", 2, R`Pam mae màs y fflasg yn gostwng?`, R`Why does the mass of the flask fall?`, [W(R`Mae nwy'n cael ei gynhyrchu`, R`A gas is produced`), W(R`Ac mae'n dianc o'r fflasg`, R`And it escapes from the flask`)])] }
    ]
  });
})();
