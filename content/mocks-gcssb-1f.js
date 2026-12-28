// The Sciences (Double Award) biology mock: Unit 1 (The Basis of Life), Foundation tier. 56 marks, 1 h 15 min.
// Original questions in WJEC style, not WJEC papers. No extended-response (QER) question. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gs1f-m1", gcse: true, subj: "scibio", unit: "gs1", mins: 75, kit: ["pen", "paper", "calc"], total: 56,
    t: ["Arholiad ffug: Uned 1, Haen Sylfaenol", "Mock exam: Unit 1, Foundation tier"],
    qs: [
      { topic: "gs1-cells", q: [R`Mae'r cwestiwn hwn am gelloedd.`, R`This question is about cells.`], p: [
        T("(a)", 3, R`Rhowch swyddogaeth y cnewyllyn, y gellbilen a'r mitocondria.`, R`Give the function of the nucleus, the cell membrane and the mitochondria.`, [W(R`Cnewyllyn: rheoli'r gell / cynnwys DNA`, R`Nucleus: controls the cell / contains DNA`), W(R`Cellbilen: rheoli beth sy'n mynd i mewn ac allan`, R`Cell membrane: controls what goes in and out`), W(R`Mitocondria: resbiradaeth aerobig / rhyddhau egni`, R`Mitochondria: aerobic respiration / release energy`)]),
        PK("(b)", 1, R`Pa adeiledd sydd mewn cell planhigyn yn unig?`, R`Which structure is only in a plant cell?`, [[R`Cloroplast`, R`Chloroplast`], [R`Cnewyllyn`, R`Nucleus`], [R`Cytoplasm`, R`Cytoplasm`], [R`Ribosom`, R`Ribosome`]], [0], [W(R`Cloroplast`, R`Chloroplast`)]),
        N("(c)", 2, R`Mae cell yn $0.05$ mm o led. Mae'r llun yn $20$ mm o led. Cyfrifwch y chwyddhad. [chwyddhad $= \dfrac{\text{maint y ddelwedd}}{\text{maint go iawn}}$]`, R`A cell is $0.05$ mm wide. The drawing is $20$ mm wide. Calculate the magnification. [magnification $= \dfrac{\text{image size}}{\text{actual size}}$]`, [A("×", 400)], [S(R`$20 \div 0.05$`), S(R`$= \times 400$`)]),
        T("(d)", 2, R`Mae ensymau'n gweithio orau ar dymheredd optimwm. Beth sy'n digwydd i ensym os yw'n mynd yn rhy boeth?`, R`Enzymes work best at an optimum temperature. What happens to an enzyme if it gets too hot?`, [W(R`Mae siâp y safle actif yn newid / mae wedi'i ddadnatureiddio`, R`The active site changes shape / it is denatured`), W(R`Dydy e ddim yn gweithio mwyach / dydy'r swbstrad ddim yn ffitio`, R`It no longer works / the substrate doesn't fit`)])] },

      { topic: "gs1-resp", q: [R`Mae'r cwestiwn hwn am resbiradaeth ac anadlu.`, R`This question is about respiration and breathing.`], p: [
        T("(a)", 2, R`Cwblhewch: glwcos $+$ ocsigen $\to$ \_\_\_\_\_ $+$ \_\_\_\_\_`, R`Complete: glucose $+$ oxygen $\to$ \_\_\_\_\_ $+$ \_\_\_\_\_`, [W(R`carbon deuocsid`, R`carbon dioxide`), W(R`dŵr`, R`water`)]),
        PK("(b)", 1, R`Beth sy'n cael ei wneud gan furum yn ystod resbiradaeth anaerobig?`, R`What does yeast make during anaerobic respiration?`, [[R`Ethanol a charbon deuocsid`, R`Ethanol and carbon dioxide`], [R`Asid lactig`, R`Lactic acid`], [R`Ocsigen a dŵr`, R`Oxygen and water`], [R`Startsh`, R`Starch`]], [0], [W(R`Ethanol a charbon deuocsid`, R`Ethanol and carbon dioxide`)]),
        N("(c)", 2, R`Mae rhedwr yn anadlu $2$ dm³ bob anadl, $30$ gwaith y funud. Faint o aer mae'n ei anadlu mewn munud?`, R`A runner breathes $2$ dm³ each breath, $30$ times a minute. How much air do they breathe in a minute?`, [A("dm³", 60)], [S(R`$2 \times 30$`), S(R`$= 60$ dm³`)]),
        T("(d)", 2, R`Rhowch ddwy ffordd mae'r alfeoli wedi'u haddasu.`, R`Give two ways the alveoli are adapted.`, [W(R`Arwynebedd arwyneb mawr / waliau tenau`, R`Large surface area / thin walls`), W(R`Cyflenwad gwaed da / llaith`, R`Good blood supply / moist`)])] },

      { topic: "gs1-digest", q: [R`Mae'r cwestiwn hwn am brofi bwyd.`, R`This question is about testing food.`], p: [
        T("(a)", 3, R`Cysylltwch bob prawf â'r hyn mae'n ei ganfod: ïodin, Benedict, Biuret.`, R`Match each test with what it detects: iodine, Benedict's, Biuret.`, [W(R`Ïodin: startsh`, R`Iodine: starch`), W(R`Benedict: siwgr`, R`Benedict's: sugar`), W(R`Biuret: protein`, R`Biuret: protein`)]),
        PK("(b)", 1, R`Pa ensym sy'n treulio startsh?`, R`Which enzyme digests starch?`, [[R`Amylas`, R`Amylase`], [R`Lipas`, R`Lipase`], [R`Proteas`, R`Protease`], [R`Ligas`, R`Ligase`]], [0], [W(R`Amylas`, R`Amylase`)]),
        T("(c)", 1, R`Pa organ sy'n gwneud bustl?`, R`Which organ makes bile?`, [W(R`Yr afu`, R`The liver`)])] },

      { topic: "gs1-circ", q: [R`Mae'r cwestiwn hwn am y gwaed a'r galon.`, R`This question is about the blood and the heart.`], p: [
        PK("(a)", 1, R`Pa bibell sydd â waliau trwchus a gwasgedd uchel?`, R`Which vessel has thick walls and high pressure?`, [[R`Rhydweli`, R`Artery`], [R`Gwythïen`, R`Vein`], [R`Capilari`, R`Capillary`], [R`Bronciolyn`, R`Bronchiole`]], [0], [W(R`Rhydweli`, R`Artery`)]),
        T("(b)", 2, R`Pa ran o'r gwaed sy'n (i) cludo ocsigen, (ii) helpu ceulo?`, R`Which part of the blood (i) carries oxygen, (ii) helps clotting?`, [W(R`(i) celloedd coch`, R`(i) red cells`), W(R`(ii) platennau`, R`(ii) platelets`)]),
        N("(c)", 2, R`Mae calon yn curo $20$ gwaith mewn $15$ eiliad. Cyfrifwch y gyfradd mewn curiadau y funud.`, R`A heart beats $20$ times in $15$ seconds. Calculate the rate in beats per minute.`, [A("curiad/munud|beats/min", 80)], [S(R`$20 \times 4$`), S(R`$= 80$`)]),
        T("(d)", 2, R`Pam mae ysmygu'n cynyddu'r risg o glefyd y galon?`, R`Why does smoking increase the risk of heart disease?`, [W(R`Mae'n helpu dyddodion brasterog i ffurfio / culhau rhydwelïau`, R`It helps fatty deposits form / narrows arteries`), W(R`Felly llai o ocsigen i gyhyr y galon / carbon monocsid yn lleihau ocsigen`, R`So less oxygen to the heart muscle / carbon monoxide reduces oxygen`)])] },

      { topic: "gs1-photo", q: [R`Mae disgybl yn rhoi lamp ar bellteroedd gwahanol o ddyfrllys ac yn cyfrif swigod mewn munud.

| Pellter / cm | $10$ | $20$ | $30$ | $40$ |
|---|---|---|---|---|
| Swigod | $40$ | $28$ | $15$ | $8$ |`, R`A pupil puts a lamp at different distances from pondweed and counts bubbles in a minute.

| Distance / cm | $10$ | $20$ | $30$ | $40$ |
|---|---|---|---|---|
| Bubbles | $40$ | $28$ | $15$ | $8$ |`], p: [
        T("(a)", 1, R`Pa nwy sydd yn y swigod?`, R`Which gas is in the bubbles?`, [W(R`Ocsigen`, R`Oxygen`)]),
        T("(b)", 2, R`Disgrifiwch ac esboniwch y patrwm.`, R`Describe and explain the pattern.`, [W(R`Po bellaf yw'r lamp, lleiaf o swigod`, R`The further the lamp, the fewer the bubbles`), W(R`Llai o olau, felly llai o ffotosynthesis`, R`Less light, so less photosynthesis`)]),
        N("(c)", 1, R`Faint yn llai o swigod oedd ar $40$ cm nag ar $10$ cm?`, R`How many fewer bubbles were there at $40$ cm than at $10$ cm?`, [A("", 32)], [S(R`$40 - 8 = 32$`)]),
        T("(d)", 1, R`Rhowch un peth y dylai'r disgybl ei gadw'r un fath.`, R`Give one thing the pupil should keep the same.`, [W(R`Tymheredd / yr un planhigyn / yr un lamp / yr amser`, R`Temperature / the same plant / the same lamp / the time`)])] },

      { topic: "gs1-planttrans", q: [R`Mae'r cwestiwn hwn am gludiant mewn planhigion.`, R`This question is about transport in plants.`], p: [
        T("(a)", 2, R`Beth mae'r xylem a'r ffloem yn eu cludo?`, R`What do the xylem and phloem carry?`, [W(R`Xylem: dŵr a mwynau`, R`Xylem: water and minerals`), W(R`Ffloem: siwgrau`, R`Phloem: sugars`)]),
        T("(b)", 1, R`Beth yw trydarthiad?`, R`What is transpiration?`, [W(R`Colli dŵr (anwedd dŵr) o'r dail`, R`Loss of water (water vapour) from the leaves`)]),
        T("(c)", 2, R`Rhowch ddau amod sy'n gwneud trydarthiad yn gyflymach.`, R`Give two conditions that make transpiration faster.`, [W(R`Poeth / golau llachar`, R`Hot / bright light`), W(R`Gwyntog / aer sych`, R`Windy / dry air`)]),
        N("(d)", 2, R`Mewn potomedr, mae'r swigen yn symud $30$ mm mewn $5$ munud. Cyfrifwch y gyfradd mewn mm/munud.`, R`In a potometer, the bubble moves $30$ mm in $5$ minutes. Calculate the rate in mm/min.`, [A("mm/munud|mm/min", 6)], [S(R`$30 \div 5$`), S(R`$= 6$`)])] },

      { topic: "gs1-eco", q: [R`Dyma gadwyn fwyd: algâu $\to$ malwod $\to$ pysgod $\to$ crëyr glas.`, R`This is a food chain: algae $\to$ snails $\to$ fish $\to$ heron.`], p: [
        T("(a)", 2, R`Enwch (i) y cynhyrchydd, (ii) yr ysydd cynradd.`, R`Name (i) the producer, (ii) the primary consumer.`, [W(R`(i) algâu`, R`(i) algae`), W(R`(ii) malwod`, R`(ii) snails`)]),
        N("(b)", 2, R`Mae'r malwod yn cael $800$ kJ. Mae'r pysgod yn cael $80$ kJ. Pa ganran o'r egni sy'n cael ei drosglwyddo?`, R`The snails get $800$ kJ. The fish get $80$ kJ. What percentage of the energy is transferred?`, [A("%", 10)], [S(R`$\dfrac{80}{800} \times 100$`), S(R`$= 10\%$`)]),
        T("(c)", 1, R`Rhowch un ffordd mae egni'n cael ei golli rhwng y malwod a'r pysgod.`, R`Give one way energy is lost between the snails and the fish.`, [W(R`Gwres o resbiradaeth / symud / ysgarthion`, R`Heat from respiration / movement / faeces`)]),
        T("(d)", 2, R`Rhowch un broses sy'n tynnu carbon deuocsid o'r aer ac un sy'n ei ryddhau.`, R`Give one process that removes carbon dioxide from the air and one that releases it.`, [W(R`Tynnu: ffotosynthesis`, R`Removes: photosynthesis`), W(R`Rhyddhau: resbiradaeth / hylosgi / dadelfennu`, R`Releases: respiration / combustion / decomposition`)])] },

      { topic: "gs1-eco", q: [R`Mae bacteria a ffyngau yn y pridd yn bwysig.`, R`Bacteria and fungi in the soil are important.`], p: [
        T("(a)", 1, R`Beth yw'r enw ar organebau sy'n torri defnydd marw i lawr?`, R`What is the name for organisms that break down dead material?`, [W(R`Dadelfenyddion`, R`Decomposers`)]),
        T("(b)", 2, R`Pam mae'r organebau hyn yn bwysig i blanhigion?`, R`Why are these organisms important to plants?`, [W(R`Maen nhw'n rhyddhau maetholion / nitradau yn ôl i'r pridd`, R`They release nutrients / nitrates back into the soil`), W(R`Mae planhigion yn eu hamsugno i dyfu`, R`Plants absorb them to grow`)])] },
      { topic: "gs1-cells", q: [R`Mae sleisen ciwcymbr yn cael ei rhoi mewn hydoddiant halen cryf am awr.`, R`A cucumber slice is put in a strong salt solution for an hour.`], p: [
        T("(a)", 1, R`Beth fydd yn digwydd i fàs y sleisen?`, R`What will happen to the slice's mass?`, [W(R`Bydd yn lleihau`, R`It will decrease`)]),
        T("(b)", 2, R`Esboniwch pam.`, R`Explain why.`, [W(R`Mae'r hydoddiant yn fwy crynodedig na'r celloedd`, R`The solution is more concentrated than the cells`), W(R`Felly mae dŵr yn gadael y celloedd drwy osmosis`, R`So water leaves the cells by osmosis`)]),
        N("(c)", 2, R`Màs y sleisen oedd $8.0$ g ac yna $6.8$ g. Cyfrifwch y gostyngiad canrannol.`, R`The slice's mass was $8.0$ g and then $6.8$ g. Calculate the percentage decrease.`, [A("%", 15)], [S(R`$\dfrac{1.2}{8.0} \times 100$`), S(R`$= 15\%$`)]),
        T("(d)", 2, R`Mae ocsigen yn mynd i mewn i gelloedd drwy drylediad. Mae ïonau mwynol yn mynd i mewn i wreiddflew drwy gludiant actif. Beth yw'r gwahaniaeth?`, R`Oxygen enters cells by diffusion. Mineral ions enter root hairs by active transport. What is the difference?`, [W(R`Trylediad: o grynodiad uchel i isel, dim egni`, R`Diffusion: high to low concentration, no energy`), W(R`Cludiant actif: o isel i uchel (yn erbyn y graddiant), angen egni`, R`Active transport: low to high (against the gradient), needs energy`)])] }
    ]
  });
})();
