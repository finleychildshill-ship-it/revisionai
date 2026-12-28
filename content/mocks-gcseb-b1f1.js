// GCSE Biology mock: Unit 1 (Cells, Organ Systems and Ecosystems), Foundation tier, paper 1. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gb1f-m1", gcse: true, subj: "biology", unit: "gb1", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "7",
    t: ["Arholiad ffug 1: Uned 1, Haen Sylfaenol", "Mock exam 1: Unit 1, Foundation tier"],
    qs: [
      { topic: "gb-cells", q: [R`Mae'r cwestiwn hwn am gelloedd anifail a phlanhigyn.`, R`This question is about animal and plant cells.`], p: [
        T("(a)", 3, R`Rhowch dri adeiledd sydd mewn cell planhigyn ond nid mewn cell anifail.`, R`Give three structures that are in a plant cell but not in an animal cell.`, [W(R`Cellfur`, R`Cell wall`), W(R`Cloroplastau`, R`Chloroplasts`), W(R`Gwagolyn parhaol`, R`Permanent vacuole`)]),
        PK("(b)", 1, R`Pa adeiledd sy'n rheoli gweithgareddau'r gell?`, R`Which structure controls the cell's activities?`, [[R`Cnewyllyn`, R`Nucleus`], [R`Cytoplasm`, R`Cytoplasm`], [R`Cellbilen`, R`Cell membrane`], [R`Gwagolyn`, R`Vacuole`]], [0], [W(R`Cnewyllyn`, R`Nucleus`)]),
        PK("(c)", 1, R`Ble mae resbiradaeth aerobig yn digwydd?`, R`Where does aerobic respiration happen?`, [[R`Mitocondria`, R`Mitochondria`], [R`Ribosomau`, R`Ribosomes`], [R`Cloroplastau`, R`Chloroplasts`], [R`Cnewyllyn`, R`Nucleus`]], [0], [W(R`Mitocondria`, R`Mitochondria`)]),
        N("(d)", 2, R`Mae cell yn $0.1$ mm o hyd. O dan ficrosgop, mae'n edrych yn $40$ mm o hyd. Cyfrifwch y chwyddhad. [chwyddhad $= \dfrac{\text{maint y ddelwedd}}{\text{maint go iawn}}$]`, R`A cell is $0.1$ mm long. Under a microscope, it looks $40$ mm long. Calculate the magnification. [magnification $= \dfrac{\text{image size}}{\text{actual size}}$]`, [A("×", 400)], [S(R`$40 \div 0.1$`), S(R`$= \times 400$`)]),
        T("(e)", 1, R`Rhowch drefn y rhain o'r lleiaf i'r mwyaf: organ, cell, system organau, meinwe.`, R`Put these in order from smallest to largest: organ, cell, organ system, tissue.`, [W(R`cell, meinwe, organ, system organau`, R`cell, tissue, organ, organ system`)])] },

      { topic: "gb-cells", q: [R`Mae'r cwestiwn hwn am symud sylweddau i mewn ac allan o gelloedd.`, R`This question is about moving substances into and out of cells.`], p: [
        PK("(a)", 1, R`Beth yw'r enw ar symudiad dŵr drwy bilen athraidd ddetholus?`, R`What is the name for the movement of water through a selectively permeable membrane?`, [[R`Osmosis`, R`Osmosis`], [R`Trylediad`, R`Diffusion`], [R`Cludiant actif`, R`Active transport`], [R`Resbiradaeth`, R`Respiration`]], [0], [W(R`Osmosis`, R`Osmosis`)]),
        T("(b)", 2, R`Mae sleisen datws yn cael ei rhoi mewn dŵr pur am awr. Beth sy'n digwydd i'w màs? Esboniwch pam.`, R`A potato slice is put in pure water for an hour. What happens to its mass? Explain why.`, [W(R`Mae'r màs yn cynyddu`, R`The mass increases`), W(R`Mae dŵr yn mynd i mewn i'r celloedd drwy osmosis`, R`Water goes into the cells by osmosis`)]),
        N("(c)", 2, R`Màs y sleisen oedd $4.0$ g ar y dechrau a $4.6$ g ar y diwedd. Cyfrifwch y newid canrannol.`, R`The slice's mass was $4.0$ g at the start and $4.6$ g at the end. Calculate the percentage change.`, [A("%", 15)], [S(R`$\dfrac{0.6}{4.0} \times 100$`), S(R`$= 15\%$`)]),
        T("(d)", 2, R`Mae ocsigen yn symud i mewn i gelloedd drwy drylediad. Beth yw trylediad?`, R`Oxygen moves into cells by diffusion. What is diffusion?`, [W(R`Symudiad gronynnau o grynodiad uchel i grynodiad isel`, R`Movement of particles from a high concentration to a low concentration`), W(R`Heb ddefnyddio egni`, R`Without using energy`)])] },

      { topic: "gb-cells", q: [R`Mae ensymau'n helpu adweithiau yn y corff.`, R`Enzymes help reactions in the body.`], p: [
        PK("(a)", 1, R`O beth mae ensymau wedi'u gwneud?`, R`What are enzymes made of?`, [[R`Protein`, R`Protein`], [R`Braster`, R`Fat`], [R`Startsh`, R`Starch`], [R`Siwgr`, R`Sugar`]], [0], [W(R`Protein`, R`Protein`)]),
        T("(b)", 2, R`Defnyddiwch y geiriau **safle actif** a **swbstrad** i ddisgrifio sut mae ensym yn gweithio.`, R`Use the words **active site** and **substrate** to describe how an enzyme works.`, [W(R`Mae'r swbstrad yn ffitio i mewn i'r safle actif (fel clo ac allwedd)`, R`The substrate fits into the active site (like a lock and key)`), W(R`Mae'r ensym yn torri'r swbstrad i lawr / yn cyflymu'r adwaith`, R`The enzyme breaks the substrate down / speeds up the reaction`)]),
        T("(c)", 2, R`Mae ensym yn stopio gweithio ar $70\,°\mathrm{C}$. Esboniwch pam.`, R`An enzyme stops working at $70\,°\mathrm{C}$. Explain why.`, [W(R`Mae siâp y safle actif yn newid / mae'r ensym wedi'i ddadnatureiddio`, R`The active site changes shape / the enzyme is denatured`), W(R`Felly dydy'r swbstrad ddim yn ffitio mwyach`, R`So the substrate no longer fits`)])] },

      { topic: "gb-resp", q: [R`Mae'r cwestiwn hwn am resbiradaeth.`, R`This question is about respiration.`], p: [
        T("(a)", 2, R`Cwblhewch yr hafaliad: glwcos $+$ \_\_\_\_\_ $\to$ carbon deuocsid $+$ \_\_\_\_\_`, R`Complete the equation: glucose $+$ \_\_\_\_\_ $\to$ carbon dioxide $+$ \_\_\_\_\_`, [W(R`ocsigen`, R`oxygen`), W(R`dŵr`, R`water`)]),
        PK("(b)", 1, R`Beth sy'n cael ei wneud yn y cyhyrau yn ystod resbiradaeth anaerobig?`, R`What is made in muscles during anaerobic respiration?`, [[R`Asid lactig`, R`Lactic acid`], [R`Ethanol`, R`Ethanol`], [R`Ocsigen`, R`Oxygen`], [R`Startsh`, R`Starch`]], [0], [W(R`Asid lactig`, R`Lactic acid`)]),
        T("(c)", 2, R`Rhowch ddau beth mae'r corff yn defnyddio egni o resbiradaeth ar eu cyfer.`, R`Give two things the body uses energy from respiration for.`, [W(R`Cyfangu cyhyrau / symud`, R`Muscle contraction / movement`), W(R`Cadw'n gynnes / adeiladu moleciwlau mawr / cludiant actif (unrhyw un)`, R`Keeping warm / building large molecules / active transport (any one)`)]),
        N("(d)", 2, R`Mae person yn anadlu $0.5$ dm³ bob anadl. Mae'n anadlu $16$ gwaith y funud. Faint o aer mae'n ei anadlu mewn munud?`, R`A person breathes $0.5$ dm³ each breath. They breathe $16$ times a minute. How much air do they breathe in a minute?`, [A("dm³", 8)], [S(R`$0.5 \times 16$`), S(R`$= 8$ dm³`)]),
        PK("(e)", 1, R`Ble yn yr ysgyfaint mae ocsigen yn mynd i mewn i'r gwaed?`, R`Where in the lungs does oxygen enter the blood?`, [[R`Alfeoli`, R`Alveoli`], [R`Tracea`, R`Trachea`], [R`Bronci`, R`Bronchi`], [R`Llengig`, R`Diaphragm`]], [0], [W(R`Alfeoli`, R`Alveoli`)]),
        T("(f)", 2, R`Rhowch ddau sylwedd mewn mwg sigaréts a beth maen nhw'n ei wneud.`, R`Give two substances in cigarette smoke and what they do.`, [W(R`Tar: achosi canser`, R`Tar: causes cancer`), W(R`Nicotin: caethiwus / carbon monocsid: lleihau ocsigen yn y gwaed`, R`Nicotine: addictive / carbon monoxide: reduces oxygen in the blood`)])] },

      { topic: "gb-digest", q: [R`Mae'r cwestiwn hwn am dreulio bwyd.`, R`This question is about digesting food.`], p: [
        T("(a)", 3, R`Cysylltwch bob ensym â'r hyn mae'n ei dorri i lawr: amylas, proteas, lipas.`, R`Match each enzyme with what it breaks down: amylase, protease, lipase.`, [W(R`Amylas: startsh`, R`Amylase: starch`), W(R`Proteas: protein`, R`Protease: protein`), W(R`Lipas: braster`, R`Lipase: fat`)]),
        T("(b)", 2, R`Pam mae'n rhaid i fwyd gael ei dreulio?`, R`Why does food have to be digested?`, [W(R`Mae moleciwlau mawr yn cael eu torri'n rhai bach, hydawdd`, R`Large molecules are broken into small, soluble ones`), W(R`Fel eu bod yn gallu cael eu hamsugno i'r gwaed`, R`So they can be absorbed into the blood`)]),
        T("(c)", 3, R`Disgrifiwch sut i brofi bwyd am startsh. Rhowch y canlyniad positif.`, R`Describe how to test a food for starch. Give the positive result.`, [W(R`Ychwanegu ychydig ddiferion o hydoddiant ïodin`, R`Add a few drops of iodine solution`), W(R`Positif: yn troi o oren-frown`, R`Positive: changes from orange-brown`), W(R`i las-ddu`, R`to blue-black`)]),
        PK("(d)", 1, R`Ble mae'r rhan fwyaf o ddŵr yn cael ei amsugno?`, R`Where is most water absorbed?`, [[R`Y coluddyn mawr`, R`The large intestine`], [R`Y stumog`, R`The stomach`], [R`Y ceg`, R`The mouth`], [R`Yr afu`, R`The liver`]], [0], [W(R`Y coluddyn mawr`, R`The large intestine`)])] },

      { topic: "gb-circ", q: [R`Mae'r cwestiwn hwn am y gwaed.`, R`This question is about the blood.`], p: [
        T("(a)", 3, R`Rhowch swyddogaeth celloedd coch, celloedd gwyn a phlatennau.`, R`Give the function of red cells, white cells and platelets.`, [W(R`Celloedd coch: cludo ocsigen`, R`Red cells: carry oxygen`), W(R`Celloedd gwyn: ymladd clefydau / pathogenau`, R`White cells: fight disease / pathogens`), W(R`Platennau: ceulo gwaed`, R`Platelets: clot the blood`)]),
        PK("(b)", 1, R`Pa bibell sy'n cludo gwaed i ffwrdd o'r galon?`, R`Which vessel carries blood away from the heart?`, [[R`Rhydweli`, R`Artery`], [R`Gwythïen`, R`Vein`], [R`Capilari`, R`Capillary`], [R`Falf`, R`Valve`]], [0], [W(R`Rhydweli`, R`Artery`)]),
        T("(c)", 1, R`Beth yw swyddogaeth y falfiau yn y galon?`, R`What is the function of the valves in the heart?`, [W(R`Atal gwaed rhag llifo am yn ôl`, R`Stop blood flowing backwards`)]),
        N("(d)", 2, R`Mae calon disgybl yn curo $18$ gwaith mewn $15$ eiliad. Cyfrifwch gyfradd curiad ei galon mewn curiadau y funud.`, R`A pupil's heart beats $18$ times in $15$ seconds. Calculate their heart rate in beats per minute.`, [A("curiad/munud|beats/min", 72)], [S(R`$18 \times 4$`), S(R`$= 72$`)]),
        T("(e)", 2, R`Rhowch ddwy ffordd o leihau'r risg o glefyd y galon.`, R`Give two ways of reducing the risk of heart disease.`, [W(R`Peidio ag ysmygu`, R`Not smoking`), W(R`Ymarfer yn rheolaidd / bwyta llai o fraster dirlawn / cadw pwysau iach`, R`Exercising regularly / eating less saturated fat / keeping a healthy weight`)])] },

      { topic: "gb-photo", q: [R`Mae planhigion yn gwneud eu bwyd eu hunain.`, R`Plants make their own food.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Disgrifiwch ffotosynthesis. Yn eich ateb, dylech chi enwi'r hyn sydd ei angen ar y planhigyn, y cynhyrchion, ble mae'n digwydd, a sut mae rhannau'r ddeilen yn helpu.`, R`Describe photosynthesis. In your answer, you should name what the plant needs, the products, where it happens, and how parts of the leaf help.`],
          ind: [[R`Mae angen carbon deuocsid a dŵr`, R`Carbon dioxide and water are needed`], [R`Mae angen golau (egni golau)`, R`Light (light energy) is needed`], [R`Cynhyrchion: glwcos ac ocsigen`, R`Products: glucose and oxygen`], [R`Mae'n digwydd yn y cloroplastau; mae cloroffyl yn amsugno golau`, R`It happens in the chloroplasts; chlorophyll absorbs light`], [R`Mae stomata'n gadael CO$_2$ i mewn ac ocsigen allan`, R`Stomata let CO$_2$ in and oxygen out`], [R`Mae dail yn llydan a gwastad i ddal golau; mae xylem yn dod â dŵr`, R`Leaves are broad and flat to catch light; xylem brings water`]],
          lv: LV(R`yr adweithyddion, y cynhyrchion a golau wedi'u henwi, cloroplastau/cloroffyl, **a** dwy ffordd mae'r ddeilen yn helpu. Ateb clir.`, R`the reactants, the products and light named, chloroplasts/chlorophyll, **and** two ways the leaf helps. A clear answer.`, R`y rhan fwyaf o'r adweithyddion a'r cynhyrchion, gyda naill ai ble mae'n digwydd neu un ffordd mae'r ddeilen yn helpu.`, R`most of the reactants and products, with either where it happens or one way the leaf helps.`, R`un neu ddau bwynt, e.e. mae planhigion angen golau.`, R`one or two points, e.g. plants need light.`) }] },

      { topic: "gb-photo", q: [R`Mae disgybl yn rhoi dyfrllys mewn dŵr ac yn cyfrif y swigod o ocsigen sy'n dod ohono.

| Pellter y lamp / cm | Swigod mewn $5$ munud |
|---|---|
| $10$ | $60$ |
| $20$ | $40$ |
| $30$ | $25$ |
| $40$ | $15$ |`, R`A pupil puts pondweed in water and counts the oxygen bubbles that come from it.

| Lamp distance / cm | Bubbles in $5$ minutes |
|---|---|
| $10$ | $60$ |
| $20$ | $40$ |
| $30$ | $25$ |
| $40$ | $15$ |`], p: [
        T("(a)", 1, R`Disgrifiwch y patrwm.`, R`Describe the pattern.`, [W(R`Po bellaf yw'r lamp, lleiaf o swigod`, R`The further the lamp, the fewer the bubbles`)]),
        N("(b)", 2, R`Cyfrifwch y gyfradd ar $20$ cm mewn swigod y funud.`, R`Calculate the rate at $20$ cm in bubbles per minute.`, [A("swigod/munud|bubbles/min", 8)], [S(R`$40 \div 5$`), S(R`$= 8$`)]),
        T("(c)", 2, R`Rhowch ddau beth y dylai'r disgybl eu cadw'r un fath.`, R`Give two things the pupil should keep the same.`, [W(R`Tymheredd y dŵr`, R`Water temperature`), W(R`Yr un planhigyn / maint y planhigyn / yr un lamp / yr amser (unrhyw un)`, R`The same plant / plant size / same lamp / the time (any one)`)]),
        T("(d)", 1, R`Pam mae'r disgybl yn ailadrodd yr arbrawf?`, R`Why does the pupil repeat the experiment?`, [W(R`I wirio'r canlyniadau / gwneud y canlyniadau'n fwy dibynadwy / cyfrifo cymedr`, R`To check the results / make the results more reliable / calculate a mean`)])] },

      { topic: "gb-eco", q: [R`Dyma gadwyn fwyd: gwair $\to$ cwningen $\to$ llwynog.`, R`This is a food chain: grass $\to$ rabbit $\to$ fox.`], p: [
        T("(a)", 2, R`Enwch (i) y cynhyrchydd, (ii) yr ysydd eilaidd.`, R`Name (i) the producer, (ii) the secondary consumer.`, [W(R`(i) gwair`, R`(i) grass`), W(R`(ii) llwynog`, R`(ii) fox`)]),
        T("(b)", 1, R`Beth mae'r saethau'n ei ddangos?`, R`What do the arrows show?`, [W(R`Cyfeiriad llif yr egni`, R`The direction of energy flow`)]),
        N("(c)", 2, R`Mae'r gwair yn cynnwys $10\,000$ kJ. Mae'r cwningod yn cael $1\,000$ kJ. Cyfrifwch ganran yr egni sy'n cael ei drosglwyddo.`, R`The grass contains $10\,000$ kJ. The rabbits get $1\,000$ kJ. Calculate the percentage of energy transferred.`, [A("%", 10)], [S(R`$\dfrac{1000}{10\,000} \times 100$`), S(R`$= 10\%$`)]),
        T("(d)", 2, R`Mae llawer o gwningod yn marw o glefyd. Beth fydd yn digwydd i nifer y llwynogod a'r gwair?`, R`Many rabbits die of a disease. What will happen to the numbers of foxes and grass?`, [W(R`Llwynogod: gostwng (llai o fwyd)`, R`Foxes: decrease (less food)`), W(R`Gwair: cynyddu (llai yn ei fwyta)`, R`Grass: increase (less eating it)`)]),
        PK("(e)", 1, R`Pa organebau sy'n torri anifeiliaid a phlanhigion marw i lawr?`, R`Which organisms break down dead animals and plants?`, [[R`Dadelfenyddion`, R`Decomposers`], [R`Cynhyrchwyr`, R`Producers`], [R`Ysglyfaethwyr`, R`Predators`], [R`Llysysyddion`, R`Herbivores`]], [0], [W(R`Dadelfenyddion`, R`Decomposers`)])] },

      { topic: "gb-impact", q: [R`Mae dosbarth eisiau gwybod faint o feillion sydd ar gae.`, R`A class wants to know how many clover plants there are on a field.`], p: [
        PK("(a)", 1, R`Pa offer dylen nhw ei ddefnyddio i samplu'r planhigion?`, R`Which equipment should they use to sample the plants?`, [[R`Cwadrad`, R`Quadrat`], [R`Rhwyd ysgubo`, R`Sweep net`], [R`Pooter`, R`Pooter`], [R`Microsgop`, R`Microscope`]], [0], [W(R`Cwadrad`, R`Quadrat`)]),
        N("(b)", 3, R`Maen nhw'n defnyddio $5$ cwadrad $1$ m² ac yn cyfrif $4$, $6$, $3$, $5$ a $7$ meillionen. Mae'r cae'n $200$ m². Amcangyfrifwch nifer y meillion ar y cae.`, R`They use $5$ quadrats of $1$ m² and count $4$, $6$, $3$, $5$ and $7$ clover plants. The field is $200$ m². Estimate the number of clover plants on the field.`, [A("", 1000)], [W(R`Cyfanswm $= 25$`, R`Total $= 25$`), W(R`Cymedr $= 25 \div 5 = 5$ fesul m²`, R`Mean $= 25 \div 5 = 5$ per m²`), S(R`$5 \times 200 = 1000$`)]),
        T("(c)", 1, R`Pam dylen nhw osod y cwadradau ar hap?`, R`Why should they place the quadrats at random?`, [W(R`Fel bod y sampl yn deg / heb duedd`, R`So the sample is fair / unbiased`)]),
        T("(d)", 2, R`Mae cennau'n tyfu ar goed ger yr ysgol. Beth mae hyn yn ei ddweud am yr aer? Esboniwch.`, R`Lichens grow on trees near the school. What does this tell us about the air? Explain.`, [W(R`Mae'r aer yn lân`, R`The air is clean`), W(R`Mae cennau'n sensitif i sylffwr deuocsid (llygredd)`, R`Lichens are sensitive to sulfur dioxide (pollution)`)])] },
      { topic: "gb-impact", q: [R`Mae gwrtaith o fferm yn golchi i mewn i lyn. Ar ôl rhai wythnosau, mae'r dŵr yn wyrdd ac mae pysgod yn marw.`, R`Fertiliser from a farm washes into a lake. After a few weeks, the water is green and fish are dying.`], p: [
        T("(a)", 1, R`Beth sy'n gwneud y dŵr yn wyrdd?`, R`What makes the water green?`, [W(R`Algâu'n tyfu'n gyflym`, R`Algae growing quickly`)]),
        T("(b)", 2, R`Mae planhigion o dan y dŵr yn marw. Esboniwch pam.`, R`Plants under the water die. Explain why.`, [W(R`Mae'r algâu'n rhwystro'r golau`, R`The algae block the light`), W(R`Felly dydy'r planhigion ddim yn gallu ffotosyntheseiddio`, R`So the plants can't photosynthesise`)]),
        T("(c)", 2, R`Esboniwch pam mae'r pysgod yn marw.`, R`Explain why the fish die.`, [W(R`Mae bacteria'n dadelfennu'r planhigion marw ac yn defnyddio'r ocsigen`, R`Bacteria decompose the dead plants and use up the oxygen`), W(R`Does dim digon o ocsigen i'r pysgod`, R`There isn't enough oxygen for the fish`)])] }
    ]
  });
})();
