// GCSE Biology mock: Unit 1 (Cells, Organ Systems and Ecosystems), Foundation tier, paper 2. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gb1f-m2", gcse: true, subj: "biology", unit: "gb1", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "6",
    t: ["Arholiad ffug 2: Uned 1, Haen Sylfaenol", "Mock exam 2: Unit 1, Foundation tier"],
    qs: [
      { topic: "gb-cells", q: [R`Mae'r cwestiwn hwn am gelloedd arbenigol.`, R`This question is about specialised cells.`], p: [
        PK("(a)", 1, R`Pa gell sydd heb gnewyllyn?`, R`Which cell has no nucleus?`, [[R`Cell goch y gwaed`, R`Red blood cell`], [R`Cell gwreiddflew`, R`Root hair cell`], [R`Cell boch`, R`Cheek cell`], [R`Cell palis`, R`Palisade cell`]], [0], [W(R`Cell goch y gwaed`, R`Red blood cell`)]),
        T("(b)", 2, R`Mae gan gell gwreiddflew estyniad hir. Sut mae hyn yn ei helpu?`, R`A root hair cell has a long extension. How does this help it?`, [W(R`Mae'n rhoi arwynebedd arwyneb mawr`, R`It gives a large surface area`), W(R`I amsugno mwy o ddŵr a mwynau`, R`To absorb more water and minerals`)]),
        T("(c)", 2, R`Mae gan gelloedd palis lawer o gloroplastau. Pam?`, R`Palisade cells have many chloroplasts. Why?`, [W(R`Mae cloroplastau'n gwneud ffotosynthesis`, R`Chloroplasts carry out photosynthesis`), W(R`Mae mwy o gloroplastau'n amsugno mwy o olau`, R`More chloroplasts absorb more light`)]),
        N("(d)", 2, R`Mae cell yn $40$ mm yn y llun. Y chwyddhad yw $\times 200$. Cyfrifwch y maint go iawn mewn mm. [maint go iawn $= \dfrac{\text{maint y ddelwedd}}{\text{chwyddhad}}$]`, R`A cell is $40$ mm in the drawing. The magnification is $\times 200$. Calculate the real size in mm. [actual size $= \dfrac{\text{image size}}{\text{magnification}}$]`, [A("mm", 0.2)], [S(R`$40 \div 200$`), S(R`$= 0.2$ mm`)])] },

      { topic: "gb-cells", q: [R`Mae disgybl yn profi amylas ar wahanol dymereddau. Mae'n mesur yr amser mae'n ei gymryd i'r startsh i gyd gael ei dreulio.

| Tymheredd / °C | Amser / munud |
|---|---|
| $10$ | $12$ |
| $20$ | $8$ |
| $30$ | $4$ |
| $40$ | $2$ |
| $50$ | $6$ |`, R`A pupil tests amylase at different temperatures. She measures the time it takes for all the starch to be digested.

| Temperature / °C | Time / min |
|---|---|
| $10$ | $12$ |
| $20$ | $8$ |
| $30$ | $4$ |
| $40$ | $2$ |
| $50$ | $6$ |`], p: [
        T("(a)", 1, R`Ar ba dymheredd roedd yr ensym yn gweithio gyflymaf?`, R`At which temperature did the enzyme work fastest?`, [W(R`$40\,°\mathrm{C}$`, R`$40\,°\mathrm{C}$`)]),
        T("(b)", 1, R`Beth yw'r newidyn annibynnol?`, R`What is the independent variable?`, [W(R`Tymheredd`, R`Temperature`)]),
        T("(c)", 2, R`Pa gemegyn mae'r disgybl yn ei ddefnyddio i wirio am startsh, a pha liw mae'n ei droi os yw startsh yn bresennol?`, R`Which chemical does the pupil use to check for starch, and what colour does it turn if starch is present?`, [W(R`Ïodin`, R`Iodine`), W(R`Glas-ddu`, R`Blue-black`)]),
        T("(d)", 2, R`Pam roedd yr ensym yn arafach ar $50\,°\mathrm{C}$ nag ar $40\,°\mathrm{C}$?`, R`Why was the enzyme slower at $50\,°\mathrm{C}$ than at $40\,°\mathrm{C}$?`, [W(R`Mae'r safle actif yn dechrau newid siâp`, R`The active site starts to change shape`), W(R`Mae rhai o'r ensymau wedi'u dadnatureiddio`, R`Some of the enzymes are denatured`)]),
        T("(e)", 2, R`Rhowch ddau beth y dylai'r disgybl eu cadw'r un fath.`, R`Give two things the pupil should keep the same.`, [W(R`Cyfaint / crynodiad y startsh`, R`Volume / concentration of starch`), W(R`Cyfaint / crynodiad yr amylas / pH`, R`Volume / concentration of amylase / pH`)])] },

      { topic: "gb-resp", q: [R`Mae'r cwestiwn hwn am anadlu a'r ysgyfaint.`, R`This question is about breathing and the lungs.`], p: [
        T("(a)", 3, R`Rhowch y rhannau hyn yn y drefn mae aer yn mynd drwyddyn nhw: alfeoli, tracea, bronciolynnau, bronci.`, R`Put these parts in the order air passes through them: alveoli, trachea, bronchioles, bronchi.`, [W(R`tracea`, R`trachea`), W(R`bronci, bronciolynnau`, R`bronchi, bronchioles`), W(R`alfeoli`, R`alveoli`)]),
        PK("(b)", 1, R`Pa nwy sy'n mynd o'r gwaed i'r alfeoli?`, R`Which gas goes from the blood into the alveoli?`, [[R`Carbon deuocsid`, R`Carbon dioxide`], [R`Ocsigen`, R`Oxygen`], [R`Nitrogen`, R`Nitrogen`], [R`Hydrogen`, R`Hydrogen`]], [0], [W(R`Carbon deuocsid`, R`Carbon dioxide`)]),
        T("(c)", 2, R`Rhowch ddwy ffordd mae'r alfeoli wedi'u haddasu ar gyfer cyfnewid nwyon.`, R`Give two ways the alveoli are adapted for gas exchange.`, [W(R`Arwynebedd arwyneb mawr / waliau tenau (un gell o drwch)`, R`Large surface area / thin walls (one cell thick)`), W(R`Cyflenwad gwaed da / llaith (unrhyw un arall)`, R`Good blood supply / moist (any other)`)]),
        N("(d)", 2, R`Cyfradd curiad calon disgybl yw $70$ wrth orffwys a $147$ ar ôl ymarfer. Cyfrifwch y cynnydd canrannol.`, R`A pupil's heart rate is $70$ at rest and $147$ after exercise. Calculate the percentage increase.`, [A("%", 110)], [S(R`$\dfrac{147 - 70}{70} \times 100$`), S(R`$= 110\%$`)]),
        T("(e)", 2, R`Pam mae cyfradd curiad y galon yn codi yn ystod ymarfer?`, R`Why does the heart rate rise during exercise?`, [W(R`Mae angen mwy o ocsigen a glwcos ar y cyhyrau`, R`The muscles need more oxygen and glucose`), W(R`Ar gyfer mwy o resbiradaeth / i ryddhau mwy o egni`, R`For more respiration / to release more energy`)])] },

      { topic: "gb-digest", q: [R`Mae'r cwestiwn hwn am y system dreulio.`, R`This question is about the digestive system.`], p: [
        PK("(a)", 1, R`Ble mae asid hydroclorig yn cael ei wneud?`, R`Where is hydrochloric acid made?`, [[R`Y stumog`, R`The stomach`], [R`Y ceg`, R`The mouth`], [R`Y coluddyn bach`, R`The small intestine`], [R`Y pancreas`, R`The pancreas`]], [0], [W(R`Y stumog`, R`The stomach`)]),
        T("(b)", 1, R`Rhowch un rheswm pam mae angen asid yn y stumog.`, R`Give one reason why acid is needed in the stomach.`, [W(R`Lladd bacteria / rhoi pH addas i'r proteas`, R`Kill bacteria / give a suitable pH for the protease`)]),
        T("(c)", 2, R`Mae bwyd yn cael ei brofi gyda Benedict a'i wresogi. Mae'n troi'n oren-goch. Beth mae hyn yn ei ddangos? Pa liw oedd e ar y dechrau?`, R`A food is tested with Benedict's and heated. It turns orange-red. What does this show? What colour was it at the start?`, [W(R`Mae siwgr yn bresennol`, R`Sugar is present`), W(R`Glas`, R`Blue`)]),
        PK("(d)", 1, R`Pa brawf sy'n cael ei ddefnyddio ar gyfer protein?`, R`Which test is used for protein?`, [[R`Biuret`, R`Biuret`], [R`Ïodin`, R`Iodine`], [R`Benedict`, R`Benedict's`], [R`Dŵr calch`, R`Limewater`]], [0], [W(R`Biuret`, R`Biuret`)]),
        T("(e)", 2, R`Mae bustl yn cael ei wneud yn yr afu. Beth mae'n ei wneud?`, R`Bile is made in the liver. What does it do?`, [W(R`Mae'n torri braster yn ddiferion bach (emwlsio)`, R`It breaks fat into small droplets (emulsifies)`), W(R`Mae'n niwtralu asid y stumog`, R`It neutralises stomach acid`)])] },

      { topic: "gb-circ", q: [R`Mae'r cwestiwn hwn am y galon.`, R`This question is about the heart.`], p: [
        T("(a)", 2, R`Mae gan y galon bedair siambr. Enwch y ddwy siambr isaf.`, R`The heart has four chambers. Name the two lower chambers.`, [W(R`Fentrigl de`, R`Right ventricle`), W(R`Fentrigl chwith`, R`Left ventricle`)]),
        PK("(b)", 1, R`I ble mae'r ochr dde yn pwmpio gwaed?`, R`Where does the right side pump blood to?`, [[R`Yr ysgyfaint`, R`The lungs`], [R`Y corff`, R`The body`], [R`Yr ymennydd yn unig`, R`Only the brain`], [R`Yr arennau`, R`The kidneys`]], [0], [W(R`Yr ysgyfaint`, R`The lungs`)]),
        T("(c)", 2, R`Mae gan y galon ei rhydwelïau ei hun: y rhydwelïau coronaidd. Pam?`, R`The heart has its own arteries: the coronary arteries. Why?`, [W(R`Mae cyhyr y galon angen ocsigen a glwcos`, R`The heart muscle needs oxygen and glucose`), W(R`Ar gyfer resbiradaeth / i gyfangu`, R`For respiration / to contract`)]),
        T("(d)", 2, R`Rhowch ddau wahaniaeth rhwng rhydweli a gwythïen.`, R`Give two differences between an artery and a vein.`, [W(R`Rhydweli: wal drwchus; gwythïen: wal denau`, R`Artery: thick wall; vein: thin wall`), W(R`Mae gan wythiennau falfiau / rhydweli'n cludo gwaed o'r galon, gwythïen i'r galon`, R`Veins have valves / artery carries blood from the heart, vein to the heart`)])] },

      { topic: "gb-digest", q: [R`Mae deiet cytbwys yn bwysig ar gyfer iechyd.`, R`A balanced diet is important for health.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Mae brechdan caws yn cynnwys startsh (bara), protein a braster (caws). Disgrifiwch sut mae pob un o'r rhain yn cael ei dreulio, a beth sy'n digwydd i'r cynhyrchion.`, R`A cheese sandwich contains starch (bread), protein and fat (cheese). Describe how each of these is digested, and what happens to the products.`],
          ind: [[R`Startsh yn cael ei dorri'n siwgrau gan amylas (yn y ceg a'r coluddyn bach)`, R`Starch broken into sugars by amylase (in the mouth and small intestine)`], [R`Protein yn cael ei dorri'n asidau amino gan broteas (yn y stumog a'r coluddyn bach)`, R`Protein broken into amino acids by protease (in the stomach and small intestine)`], [R`Braster yn cael ei dorri'n asidau brasterog a glyserol gan lipas`, R`Fat broken into fatty acids and glycerol by lipase`], [R`Bustl yn emwlsio'r braster yn gyntaf`, R`Bile emulsifies the fat first`], [R`Y pancreas yn gwneud yr ensymau`, R`The pancreas makes the enzymes`], [R`Y cynhyrchion bach yn cael eu hamsugno i'r gwaed drwy filysau'r coluddyn bach`, R`The small products are absorbed into the blood through the villi of the small intestine`]],
          lv: LV(R`y tri ensym gyda'u swbstradau a'u cynhyrchion, ble maen nhw'n gweithio, **a** sut mae'r cynhyrchion yn cael eu hamsugno.`, R`all three enzymes with their substrates and products, where they work, **and** how the products are absorbed.`, R`dau ensym gyda'u swbstradau a'u cynhyrchion, **neu** dri heb amsugno.`, R`two enzymes with their substrates and products, **or** all three without absorption.`, R`un neu ddau bwynt, e.e. mae ensymau'n torri bwyd i lawr.`, R`one or two points, e.g. enzymes break down food.`) }] },

      { topic: "gb-photo", q: [R`Mae'r cwestiwn hwn am blanhigion.`, R`This question is about plants.`], p: [
        T("(a)", 2, R`Ysgrifennwch yr hafaliad geiriau ar gyfer ffotosynthesis.`, R`Write the word equation for photosynthesis.`, [W(R`carbon deuocsid $+$ dŵr`, R`carbon dioxide $+$ water`), W(R`$\to$ glwcos $+$ ocsigen`, R`$\to$ glucose $+$ oxygen`)]),
        PK("(b)", 1, R`Beth yw'r enw ar y tyllau bach ar ochr isaf deilen?`, R`What is the name of the small holes on the underside of a leaf?`, [[R`Stomata`, R`Stomata`], [R`Alfeoli`, R`Alveoli`], [R`Filysau`, R`Villi`], [R`Cloroplastau`, R`Chloroplasts`]], [0], [W(R`Stomata`, R`Stomata`)]),
        T("(c)", 2, R`Rhowch ddau beth sy'n gallu cyfyngu ar gyfradd ffotosynthesis.`, R`Give two things that can limit the rate of photosynthesis.`, [W(R`Golau / arddwysedd golau`, R`Light / light intensity`), W(R`Crynodiad carbon deuocsid / tymheredd`, R`Carbon dioxide concentration / temperature`)]),
        T("(d)", 1, R`Pam mae tyfwyr yn defnyddio tai gwydr?`, R`Why do growers use greenhouses?`, [W(R`I gadw'r planhigion yn gynnes / rheoli'r amodau, fel eu bod yn tyfu'n gynt`, R`To keep the plants warm / control the conditions, so they grow faster`)]),
        PK("(e)", 1, R`Pa fwyn sydd ei angen ar blanhigion i wneud proteinau?`, R`Which mineral do plants need to make proteins?`, [[R`Nitrad`, R`Nitrate`], [R`Magnesiwm`, R`Magnesium`], [R`Haearn`, R`Iron`], [R`Sodiwm`, R`Sodium`]], [0], [W(R`Nitrad`, R`Nitrate`)])] },

      { topic: "gb-eco", q: [R`Mae'r cwestiwn hwn am y gylchred garbon.`, R`This question is about the carbon cycle.`], p: [
        PK("(a)", 1, R`Pa broses sy'n tynnu carbon deuocsid o'r aer?`, R`Which process removes carbon dioxide from the air?`, [[R`Ffotosynthesis`, R`Photosynthesis`], [R`Resbiradaeth`, R`Respiration`], [R`Hylosgi`, R`Combustion`], [R`Dadelfennu`, R`Decomposition`]], [0], [W(R`Ffotosynthesis`, R`Photosynthesis`)]),
        T("(b)", 2, R`Rhowch ddwy broses sy'n rhyddhau carbon deuocsid i'r aer.`, R`Give two processes that release carbon dioxide into the air.`, [W(R`Resbiradaeth`, R`Respiration`), W(R`Hylosgi (llosgi) / dadelfennu`, R`Combustion (burning) / decomposition`)]),
        T("(c)", 2, R`Mae coedwigoedd yn cael eu torri a'u llosgi. Rhowch ddau reswm pam mae hyn yn cynyddu carbon deuocsid yn yr aer.`, R`Forests are cut down and burned. Give two reasons why this increases carbon dioxide in the air.`, [W(R`Llai o goed yn gwneud ffotosynthesis`, R`Fewer trees carrying out photosynthesis`), W(R`Mae llosgi'n rhyddhau carbon deuocsid`, R`Burning releases carbon dioxide`)]),
        T("(d)", 1, R`Pa effaith mae mwy o garbon deuocsid yn ei chael ar yr hinsawdd?`, R`What effect does more carbon dioxide have on the climate?`, [W(R`Cynhesu byd-eang / effaith tŷ gwydr`, R`Global warming / greenhouse effect`)])] },

      { topic: "gb-impact", q: [R`Mae disgyblion yn defnyddio dal-ail-ddal i amcangyfrif nifer y malwod mewn gardd.`, R`Pupils use capture-recapture to estimate the number of snails in a garden.`], p: [
        T("(a)", 2, R`Disgrifiwch y dull.`, R`Describe the method.`, [W(R`Dal malwod, eu marcio (e.e. dot o baent) a'u rhyddhau`, R`Catch snails, mark them (e.g. a dot of paint) and release them`), W(R`Dal sampl arall yn nes ymlaen a chyfrif faint sydd wedi'u marcio`, R`Catch another sample later and count how many are marked`)]),
        N("(b)", 2, R`Maen nhw'n marcio $20$ malwoden. Yn yr ail sampl o $30$, mae $6$ wedi'u marcio. Amcangyfrifwch y boblogaeth. [$N = \dfrac{n_1 \times n_2}{m}$]`, R`They mark $20$ snails. In the second sample of $30$, $6$ are marked. Estimate the population. [$N = \dfrac{n_1 \times n_2}{m}$]`, [A("$N$", 100)], [S(R`$\dfrac{20 \times 30}{6}$`), S(R`$= 100$`)]),
        T("(c)", 1, R`Pam dylai'r marc fod yn fach ac yn ddiwenwyn?`, R`Why should the mark be small and non-toxic?`, [W(R`Fel nad yw'n niweidio'r falwen / ei gwneud yn haws i ysglyfaethwyr ei gweld`, R`So it doesn't harm the snail / make it easier for predators to see`)])] },
      { topic: "gb-cells", q: [R`Mae disgybl yn rhoi darnau o daten mewn hydoddiannau siwgr gwahanol am awr ac yn eu pwyso cyn ac ar ôl.

| Hydoddiant | Màs cyn / g | Màs ar ôl / g | Newid / g |
|---|---|---|---|
| Dŵr pur | $5.0$ | $5.5$ | $+0.5$ |
| Siwgr gwan | $5.0$ | $5.0$ | $0.0$ |
| Siwgr cryf | $5.0$ | $4.4$ | $-0.6$ |`, R`A pupil puts pieces of potato in different sugar solutions for an hour and weighs them before and after.

| Solution | Mass before / g | Mass after / g | Change / g |
|---|---|---|---|
| Pure water | $5.0$ | $5.5$ | $+0.5$ |
| Weak sugar | $5.0$ | $5.0$ | $0.0$ |
| Strong sugar | $5.0$ | $4.4$ | $-0.6$ |`], p: [
        N("(a)", 2, R`Cyfrifwch y newid canrannol mewn màs ar gyfer y siwgr cryf (defnyddiwch arwydd minws).`, R`Calculate the percentage change in mass for the strong sugar (use a minus sign).`, [A("%", -12, 0.05)], [S(R`$\dfrac{-0.6}{5.0} \times 100$`), S(R`$= -12\%$`)]),
        T("(b)", 2, R`Esboniwch pam collodd y daten fàs yn y siwgr cryf.`, R`Explain why the potato lost mass in the strong sugar.`, [W(R`Roedd yr hydoddiant yn fwy crynodedig na'r celloedd`, R`The solution was more concentrated than the cells`), W(R`Felly gadawodd dŵr y celloedd drwy osmosis`, R`So water left the cells by osmosis`)]),
        T("(c)", 1, R`Pam doedd dim newid yn y siwgr gwan?`, R`Why was there no change in the weak sugar?`, [W(R`Roedd y crynodiad yr un fath y tu mewn a'r tu allan i'r celloedd`, R`The concentration was the same inside and outside the cells`)]),
        T("(d)", 1, R`Pam roedd y disgybl yn defnyddio darnau o'r un màs?`, R`Why did the pupil use pieces with the same mass?`, [W(R`I wneud y prawf yn deg`, R`To make the test fair`)]),
        T("(e)", 1, R`Pam dylai'r disgybl sychu'r darnau cyn eu pwyso?`, R`Why should the pupil dry the pieces before weighing them?`, [W(R`I gael gwared ar ddŵr ar yr arwyneb, a fyddai'n newid y màs`, R`To remove surface water, which would change the mass`)]),
        PK("(f)", 1, R`Pa offer sydd orau i fesur y màs?`, R`Which equipment is best for measuring the mass?`, [[R`Clorian ddigidol`, R`Digital balance`], [R`Pren mesur`, R`Ruler`], [R`Silindr mesur`, R`Measuring cylinder`], [R`Thermomedr`, R`Thermometer`]], [0], [W(R`Clorian ddigidol`, R`Digital balance`)]),
        T("(g)", 1, R`Rhowch un newidyn arall y dylai'r disgybl ei gadw'r un fath.`, R`Give one other variable the pupil should keep the same.`, [W(R`Amser / tymheredd / cyfaint yr hydoddiant / yr un math o daten`, R`Time / temperature / volume of solution / same type of potato`)])] },
      { topic: "gb-eco", q: [R`Dyma gadwyn fwyd mewn pwll: algâu $\to$ chwilod dŵr $\to$ brithyll $\to$ crëyr glas.`, R`This is a food chain in a pond: algae $\to$ water beetles $\to$ trout $\to$ heron.`], p: [
        T("(a)", 1, R`Beth yw'r ysglyfaethwr ar frig y gadwyn?`, R`What is the top predator in the chain?`, [W(R`Crëyr glas`, R`Heron`)]),
        T("(b)", 1, R`Beth yw'r ysydd cynradd?`, R`What is the primary consumer?`, [W(R`Chwilod dŵr`, R`Water beetles`)]),
        T("(c)", 2, R`Pam mae llai o egni ar gael i'r crëyr glas nag i'r brithyll?`, R`Why is less energy available to the heron than to the trout?`, [W(R`Mae egni'n cael ei golli ar bob lefel`, R`Energy is lost at each level`), W(R`Fel gwres o resbiradaeth / mewn symud / ysgarthion`, R`As heat from respiration / in movement / faeces`)]),
        T("(d)", 2, R`Mae cemegyn gwenwynig yn mynd i'r pwll. Pam mae'r crëyr glas yn cael y dos mwyaf?`, R`A poisonous chemical gets into the pond. Why does the heron get the biggest dose?`, [W(R`Mae'r cemegyn yn crynhoi ym mhob lefel / dydy e ddim yn cael ei dorri i lawr`, R`The chemical builds up at each level / isn't broken down`), W(R`Mae'r crëyr glas yn bwyta llawer o frithyll, pob un â llawer o'r cemegyn`, R`The heron eats many trout, each with lots of the chemical`)]),
        T("(e)", 2, R`Rhowch un ffactor biotig ac un ffactor anfiotig a allai effeithio ar nifer y brithyll.`, R`Give one biotic factor and one abiotic factor that could affect the number of trout.`, [W(R`Biotig: bwyd / ysglyfaethwyr / clefyd / cystadleuaeth`, R`Biotic: food / predators / disease / competition`), W(R`Anfiotig: ocsigen / tymheredd / pH / llygredd`, R`Abiotic: oxygen / temperature / pH / pollution`)])] }
    ]
  });
})();
