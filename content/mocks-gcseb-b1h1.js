// GCSE Biology mock: Unit 1 (Cells, Organ Systems and Ecosystems), Higher tier, paper 1. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gb1h-m1", gcse: true, subj: "biology", unit: "gb1", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "8",
    t: ["Arholiad ffug 1: Uned 1, Haen Uwch", "Mock exam 1: Unit 1, Higher tier"],
    qs: [
      { topic: "gb-cells", q: [R`Mae'r cwestiwn hwn am gelloedd.`, R`This question is about cells.`], p: [
        PK("(a)", 1, R`Pa **un** o'r adeileddau hyn sydd i'w gael mewn bacteriwm **a** chell planhigyn?`, R`Which **one** of these structures is found in a bacterium **and** a plant cell?`, [[R`Cellfur`, R`Cell wall`], [R`Cnewyllyn`, R`Nucleus`], [R`Cloroplast`, R`Chloroplast`], [R`Mitocondria`, R`Mitochondria`]], [0], [W(R`Cellfur`, R`Cell wall`)]),
        T("(b)", 2, R`Rhowch ddau wahaniaeth rhwng y ffordd mae DNA yn cael ei storio mewn bacteriwm ac mewn cell anifail.`, R`Give two differences between the way DNA is stored in a bacterium and in an animal cell.`, [W(R`Bacteriwm: DNA mewn dolen rydd yn y cytoplasm; anifail: DNA mewn cnewyllyn`, R`Bacterium: DNA in a free loop in the cytoplasm; animal: DNA in a nucleus`), W(R`Mae gan facteria blasmidau; does gan gelloedd anifail ddim`, R`Bacteria have plasmids; animal cells don't`)]),
        N("(c)", 3, R`Mewn llun, mae cell foch yn $36$ mm o led. Y chwyddhad yw $\times 600$. Cyfrifwch led go iawn y gell mewn µm.`, R`In a drawing, a cheek cell is $36$ mm wide. The magnification is $\times 600$. Calculate the real width of the cell in µm.`, [A("µm", 60)], [W(R`maint go iawn $= 36 \div 600$`, R`real size $= 36 \div 600$`), S(R`$= 0.06$ mm`), S(R`$= 60$ µm`)]),
        T("(d)", 2, R`Mae celloedd cyhyr yn cynnwys llawer mwy o fitocondria na chelloedd croen. Esboniwch pam.`, R`Muscle cells contain many more mitochondria than skin cells. Explain why.`, [W(R`Mitocondria yw safle resbiradaeth aerobig, sy'n rhyddhau egni`, R`Mitochondria are the site of aerobic respiration, which releases energy`), W(R`Mae angen llawer o egni ar gelloedd cyhyr i gyfangu`, R`Muscle cells need lots of energy to contract`)])] },

      { topic: "gb-cells", q: [R`Mae myfyriwr yn torri pum silindr tatws ac yn rhoi pob un mewn hydoddiant swcros gwahanol am $24$ awr. Dyma ei chanlyniadau.

| Crynodiad / mol/dm³ | Màs cyn / g | Màs ar ôl / g |
|---|---|---|
| $0.0$ | $2.50$ | $2.80$ |
| $0.2$ | $2.40$ | $2.52$ |
| $0.4$ | $2.60$ | $2.60$ |
| $0.6$ | $2.50$ | $2.30$ |
| $0.8$ | $2.40$ | $2.04$ |`, R`A student cuts five potato cylinders and puts each one in a different sucrose solution for $24$ hours. These are her results.

| Concentration / mol/dm³ | Mass before / g | Mass after / g |
|---|---|---|
| $0.0$ | $2.50$ | $2.80$ |
| $0.2$ | $2.40$ | $2.52$ |
| $0.4$ | $2.60$ | $2.60$ |
| $0.6$ | $2.50$ | $2.30$ |
| $0.8$ | $2.40$ | $2.04$ |`], p: [
        N("(a)", 2, R`Cyfrifwch y newid canrannol mewn màs ar gyfer $0.8$ mol/dm³.`, R`Calculate the percentage change in mass for $0.8$ mol/dm³.`, [A("%", -15, 0.05)], [S(R`$\dfrac{2.04 - 2.40}{2.40} \times 100$`), S(R`$= -15\%$`)]),
        T("(b)", 3, R`Esboniwch y canlyniad ar gyfer $0.0$ mol/dm³.`, R`Explain the result for $0.0$ mol/dm³.`, [W(R`Mae'r màs wedi cynyddu`, R`The mass has increased`), W(R`Mae'r dŵr y tu allan yn fwy gwanedig na chynnwys y celloedd`, R`The water outside is more dilute than the cell contents`), W(R`Felly mae dŵr yn mynd i mewn i'r celloedd drwy osmosis, drwy'r bilen athraidd ddetholus`, R`So water enters the cells by osmosis, through the selectively permeable membrane`)]),
        N("(c)", 1, R`Amcangyfrifwch grynodiad hydoddiant y celloedd tatws, mewn mol/dm³.`, R`Estimate the concentration of the potato cells' solution, in mol/dm³.`, [A("mol/dm³", 0.4, 0.05)], [W(R`$0.4$ mol/dm³: dim newid màs`, R`$0.4$ mol/dm³: no change in mass`)]),
        T("(d)", 2, R`Rhowch ddau newidyn y dylai'r myfyriwr eu rheoli.`, R`Give two variables the student should control.`, [W(R`Maint / arwynebedd arwyneb y silindrau`, R`Size / surface area of the cylinders`), W(R`Tymheredd, amser, cyfaint yr hydoddiant neu'r math o daten (unrhyw un)`, R`Temperature, time, volume of solution or type of potato (any one)`)]),
        T("(e)", 1, R`Pam mae'n well cyfrifo newid canrannol yn hytrach na newid màs?`, R`Why is it better to calculate percentage change rather than mass change?`, [W(R`Doedd y silindrau ddim yn dechrau gyda'r un màs`, R`The cylinders didn't start with the same mass`)])] },

      { topic: "gb-cells", q: [R`Mae amylas yn torri startsh i lawr. Mae myfyriwr yn mesur yr amser i'r startsh ddiflannu ar dymereddau gwahanol.

| Tymheredd / °C | Amser / s |
|---|---|
| $20$ | $200$ |
| $30$ | $100$ |
| $40$ | $50$ |
| $50$ | $80$ |
| $60$ | dim adwaith |`, R`Amylase breaks down starch. A student measures the time for the starch to disappear at different temperatures.

| Temperature / °C | Time / s |
|---|---|
| $20$ | $200$ |
| $30$ | $100$ |
| $40$ | $50$ |
| $50$ | $80$ |
| $60$ | no reaction |`], p: [
        N("(a)", 1, R`Cyfrifwch y gyfradd ar $40\,°\mathrm{C}$ fel $\dfrac{1000}{\text{amser}}$.`, R`Calculate the rate at $40\,°\mathrm{C}$ as $\dfrac{1000}{\text{time}}$.`, [A("s⁻¹", 20)], [S(R`$1000 \div 50 = 20$`)]),
        T("(b)", 2, R`Disgrifiwch sut gallai'r myfyriwr ddarganfod pryd mae'r startsh wedi diflannu.`, R`Describe how the student could find when the starch has disappeared.`, [W(R`Rhoi diferyn o'r cymysgedd ar deil sbot gydag ïodin, bob $10$ s (neu gyfwng rheolaidd)`, R`Put a drop of the mixture on a spotting tile with iodine, every $10$ s (or regular interval)`), W(R`Mae'r startsh wedi mynd pan mae'r ïodin yn aros yn oren-frown`, R`The starch has gone when the iodine stays orange-brown`)]),
        T("(c)", 3, R`Esboniwch pam does dim adwaith ar $60\,°\mathrm{C}$. Defnyddiwch y model clo ac allwedd.`, R`Explain why there is no reaction at $60\,°\mathrm{C}$. Use the lock and key model.`, [W(R`Mae'r tymheredd uchel yn newid siâp y safle actif`, R`The high temperature changes the shape of the active site`), W(R`Dydy'r swbstrad (startsh) ddim yn ffitio'r safle actif mwyach`, R`The substrate (starch) no longer fits the active site`), W(R`Mae'r ensym wedi'i ddadnatureiddio (yn barhaol)`, R`The enzyme has been denatured (permanently)`)]),
        T("(d)", 1, R`Sut gallai'r myfyriwr ddod o hyd i'r tymheredd optimwm yn fwy manwl gywir?`, R`How could the student find the optimum temperature more precisely?`, [W(R`Profi tymereddau rhwng $30$ a $50\,°\mathrm{C}$ mewn camau llai, e.e. bob $2\,°\mathrm{C}$`, R`Test temperatures between $30$ and $50\,°\mathrm{C}$ in smaller steps, e.g. every $2\,°\mathrm{C}$`)])] },

      { topic: "gb-resp", q: [R`Mae'r cwestiwn hwn am resbiradaeth a'r ysgyfaint.`, R`This question is about respiration and the lungs.`], p: [
        T("(a)", 2, R`Ysgrifennwch yr hafaliad geiriau ar gyfer resbiradaeth aerobig.`, R`Write the word equation for aerobic respiration.`, [W(R`glwcos $+$ ocsigen`, R`glucose $+$ oxygen`), W(R`$\to$ carbon deuocsid $+$ dŵr`, R`$\to$ carbon dioxide $+$ water`)]),
        T("(b)", 3, R`Yn ystod sbrint, mae cyhyrau'n resbiradu'n anaerobig. Esboniwch pam mae'r rhedwr yn dal i anadlu'n gyflym ar ôl stopio.`, R`During a sprint, muscles respire anaerobically. Explain why the runner keeps breathing quickly after stopping.`, [W(R`Mae asid lactig wedi cronni yn y cyhyrau`, R`Lactic acid has built up in the muscles`), W(R`Mae angen ocsigen i dorri'r asid lactig i lawr`, R`Oxygen is needed to break down the lactic acid`), W(R`Dyma'r ddyled ocsigen yn cael ei thalu`, R`This is the oxygen debt being repaid`)]),
        T("(c)", 3, R`Disgrifiwch sut mae aer yn cael ei dynnu i mewn i'r ysgyfaint.`, R`Describe how air is drawn into the lungs.`, [W(R`Mae'r cyhyrau rhyngasennol yn cyfangu, gan symud yr asennau i fyny ac allan`, R`The intercostal muscles contract, moving the ribs up and out`), W(R`Mae'r llengig yn cyfangu ac yn gwastatáu`, R`The diaphragm contracts and flattens`), W(R`Mae cyfaint y thoracs yn cynyddu, felly mae'r gwasgedd yn gostwng ac mae aer yn llifo i mewn`, R`The thorax volume increases, so the pressure falls and air flows in`)]),
        N("(d)", 2, R`Wrth orffwys, mae person yn anadlu $0.5$ dm³ $14$ gwaith y funud. Yn ystod ymarfer, $2.0$ dm³ $28$ gwaith y funud. Faint o weithiau'n fwy o aer sy'n cael ei anadlu yn ystod ymarfer?`, R`At rest, a person breathes $0.5$ dm³ $14$ times a minute. During exercise, $2.0$ dm³ $28$ times a minute. How many times more air is breathed during exercise?`, [A("×", 8)], [S(R`$0.5 \times 14 = 7$; $2.0 \times 28 = 56$`), S(R`$56 \div 7 = 8$`)])] },

      { topic: "gb-digest", q: [R`Mae'r cwestiwn hwn am dreulio.`, R`This question is about digestion.`], p: [
        PK("(a)", 1, R`Pa organ sy'n gwneud bustl?`, R`Which organ makes bile?`, [[R`Yr afu`, R`The liver`], [R`Y goden fustl`, R`The gall bladder`], [R`Y pancreas`, R`The pancreas`], [R`Y stumog`, R`The stomach`]], [0], [W(R`Yr afu`, R`The liver`)]),
        T("(b)", 3, R`Esboniwch ddwy ffordd mae bustl yn helpu treulio braster.`, R`Explain two ways that bile helps fat digestion.`, [W(R`Mae'n emwlsio braster yn ddiferion bach`, R`It emulsifies fat into small droplets`), W(R`Mae hyn yn rhoi arwynebedd arwyneb mwy i lipas weithio arno`, R`This gives a larger surface area for lipase to work on`), W(R`Mae'n alcalïaidd, felly mae'n niwtralu asid y stumog ac yn rhoi'r pH optimwm i ensymau'r coluddyn bach`, R`It is alkaline, so it neutralises stomach acid and gives the optimum pH for small intestine enzymes`)]),
        T("(c)", 3, R`Mae gan y coluddyn bach filysau. Esboniwch sut mae'r filysau wedi'u haddasu ar gyfer amsugno.`, R`The small intestine has villi. Explain how the villi are adapted for absorption.`, [W(R`Arwynebedd arwyneb mawr`, R`A large surface area`), W(R`Wal un gell o drwch, felly pellter trylediad byr`, R`A wall one cell thick, so a short diffusion distance`), W(R`Cyflenwad gwaed da (capilarïau) sy'n cynnal y graddiant crynodiad`, R`A good blood supply (capillaries) that keeps the concentration gradient`)]),
        T("(d)", 2, R`Mae bwyd yn cael ei brofi. Mae Benedict yn aros yn las, ond mae Biuret yn troi'n borffor. Beth mae'r bwyd yn ei gynnwys, a beth nad yw'n ei gynnwys?`, R`A food is tested. Benedict's stays blue, but Biuret turns purple. What does the food contain, and what doesn't it contain?`, [W(R`Mae'n cynnwys protein`, R`It contains protein`), W(R`Does dim siwgr rhydwythol ynddo`, R`It contains no reducing sugar`)])] },

      { topic: "gb-circ", q: [R`Mae'r cwestiwn hwn am y galon a'r gwaed.`, R`This question is about the heart and blood.`], p: [
        T("(a)", 2, R`Enwch y bibell sy'n cludo gwaed (i) o'r fentrigl de, (ii) i mewn i'r atriwm chwith.`, R`Name the vessel that carries blood (i) out of the right ventricle, (ii) into the left atrium.`, [W(R`(i) rhydweli ysgyfeiniol`, R`(i) pulmonary artery`), W(R`(ii) gwythïen ysgyfeiniol`, R`(ii) pulmonary vein`)]),
        T("(b)", 2, R`Esboniwch pam mae gan y fentrigl chwith wal fwy trwchus na'r fentrigl de.`, R`Explain why the left ventricle has a thicker wall than the right ventricle.`, [W(R`Mae'r fentrigl chwith yn pwmpio gwaed i'r corff cyfan; mae'r de'n pwmpio i'r ysgyfaint yn unig`, R`The left ventricle pumps blood to the whole body; the right pumps only to the lungs`), W(R`Felly mae angen mwy o gyhyr i greu gwasgedd uwch`, R`So more muscle is needed to create a higher pressure`)]),
        N("(c)", 2, R`Mae allbwn cardiaidd athletwr yn $25.2$ dm³/munud a chyfradd curiad ei galon yn $180$ curiad y funud. Cyfrifwch ei gyfaint trawiad mewn cm³. [allbwn cardiaidd $=$ cyfradd curiad $\times$ cyfaint trawiad]`, R`An athlete's cardiac output is $25.2$ dm³/min and their heart rate is $180$ beats per minute. Calculate their stroke volume in cm³. [cardiac output $=$ heart rate $\times$ stroke volume]`, [A("cm³", 140)], [S(R`$25.2$ dm³ $= 25\,200$ cm³`), S(R`$25\,200 \div 180 = 140$ cm³`)]),
        T("(d)", 3, R`Mae gan glaf glefyd coronaidd y galon. Esboniwch pam gallai hyn achosi trawiad ar y galon, a disgrifiwch un driniaeth.`, R`A patient has coronary heart disease. Explain why this could cause a heart attack, and describe one treatment.`, [W(R`Mae dyddodion brasterog yn culhau'r rhydwelïau coronaidd`, R`Fatty deposits narrow the coronary arteries`), W(R`Mae llai o ocsigen yn cyrraedd cyhyr y galon, felly gall rhan ohono farw`, R`Less oxygen reaches the heart muscle, so part of it can die`), W(R`Triniaeth: stent i ddal y rhydweli ar agor / statinau / llawdriniaeth ddargyfeiriol`, R`Treatment: a stent to hold the artery open / statins / bypass surgery`)])] },

      { topic: "gb-photo", q: [R`Mae myfyriwr yn ymchwilio i effaith arddwysedd golau ar ffotosynthesis mewn dyfrllys. Mae hi'n cyfrif swigod y funud gyda'r lamp ar bellteroedd gwahanol.

| Pellter / cm | Swigod y funud |
|---|---|
| $10$ | $48$ |
| $20$ | $30$ |
| $30$ | $16$ |
| $40$ | $9$ |`, R`A student investigates the effect of light intensity on photosynthesis in pondweed. She counts bubbles per minute with the lamp at different distances.

| Distance / cm | Bubbles per minute |
|---|---|
| $10$ | $48$ |
| $20$ | $30$ |
| $30$ | $16$ |
| $40$ | $9$ |`], p: [
        T("(a)", 2, R`Disgrifiwch y patrwm yn y canlyniadau ac esboniwch ef.`, R`Describe the pattern in the results and explain it.`, [W(R`Wrth i'r pellter gynyddu, mae nifer y swigod yn gostwng`, R`As the distance increases, the number of bubbles falls`), W(R`Mae arddwysedd golau'n lleihau, felly llai o egni golau ar gyfer ffotosynthesis`, R`The light intensity falls, so less light energy for photosynthesis`)]),
        T("(b)", 2, R`Rhowch ddau newidyn y dylai'r myfyriwr eu rheoli, a sut.`, R`Give two variables the student should control, and how.`, [W(R`Tymheredd: bicer o ddŵr rhwng y lamp a'r planhigyn / baddon dŵr`, R`Temperature: a beaker of water between the lamp and the plant / water bath`), W(R`Crynodiad CO$_2$: yr un faint o hydrogencarbonad sodiwm`, R`CO$_2$ concentration: the same amount of sodium hydrogencarbonate`)]),
        T("(c)", 2, R`Awgrymwch welliant i wneud y mesuriad yn fwy manwl gywir, ac esboniwch pam.`, R`Suggest an improvement to make the measurement more accurate, and explain why.`, [W(R`Casglu'r nwy a mesur ei gyfaint (e.e. chwistrell nwy / tiwb capilari)`, R`Collect the gas and measure its volume (e.g. gas syringe / capillary tube)`), W(R`Gall swigod fod o feintiau gwahanol`, R`Bubbles may be different sizes`)]),
        N("(d)", 2, R`Mae arddwysedd golau $\propto \dfrac{1}{d^2}$. Faint o weithiau'n fwy yw'r arddwysedd ar $10$ cm nag ar $40$ cm?`, R`Light intensity $\propto \dfrac{1}{d^2}$. How many times greater is the intensity at $10$ cm than at $40$ cm?`, [A("×", 16)], [S(R`$\left(\dfrac{40}{10}\right)^2$`), S(R`$= 16$`)]),
        T("(e)", 1, R`Pam mae nifer y swigod ar $10$ cm yn llai na $16$ gwaith y nifer ar $40$ cm?`, R`Why is the number of bubbles at $10$ cm less than $16$ times the number at $40$ cm?`, [W(R`Mae ffactor arall (CO$_2$ neu dymheredd) yn dechrau cyfyngu ar y gyfradd`, R`Another factor (CO$_2$ or temperature) starts to limit the rate`)])] },

      { topic: "gb-impact", q: [R`Mae fferm ger afon yn chwistrellu gwrtaith nitrad ar ei chaeau. Ar ôl glaw trwm, mae pysgod yn yr afon yn marw.`, R`A farm near a river sprays nitrate fertiliser on its fields. After heavy rain, fish in the river die.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Esboniwch y gyfres o ddigwyddiadau sy'n arwain at farwolaeth y pysgod, ac awgrymwch sut gallai'r ffermwr leihau'r broblem.`, R`Explain the sequence of events that leads to the death of the fish, and suggest how the farmer could reduce the problem.`],
          ind: [[R`Glaw yn golchi nitradau i'r afon`, R`Rain washes nitrates into the river`], [R`Algâu'n tyfu'n gyflym ar yr wyneb (blŵm algaidd)`, R`Algae grow fast on the surface (algal bloom)`], [R`Algâu'n rhwystro golau, felly mae planhigion o dan y dŵr yn methu ffotosyntheseiddio ac yn marw`, R`Algae block light, so plants under the water can't photosynthesise and die`], [R`Bacteria'n dadelfennu'r planhigion marw ac yn cynyddu mewn nifer`, R`Bacteria decompose the dead plants and increase in number`], [R`Mae'r bacteria'n resbiradu'n aerobig ac yn defnyddio'r ocsigen yn y dŵr`, R`The bacteria respire aerobically and use up the oxygen in the water`], [R`Pysgod yn marw oherwydd diffyg ocsigen`, R`Fish die from lack of oxygen`], [R`Lleihau: peidio â chwistrellu cyn glaw / defnyddio llai o wrtaith / gadael ymyl heb ei chwistrellu wrth yr afon / defnyddio tail`, R`Reduce: don't spray before rain / use less fertiliser / leave an unsprayed strip by the river / use manure`]],
          lv: LV(R`esboniad cyflawn, yn y drefn gywir, o'r nitradau i farwolaeth y pysgod, gan gynnwys rôl y bacteria a'r ocsigen, **a** ffordd resymol o leihau'r broblem.`, R`a complete explanation, in the right order, from the nitrates to the death of the fish, including the role of bacteria and oxygen, **and** a sensible way to reduce the problem.`, R`y rhan fwyaf o'r gyfres, ond gyda bwlch (e.e. heb sôn am facteria'n defnyddio ocsigen), **neu** gyfres lawn heb ffordd o leihau'r broblem.`, R`most of the sequence, but with a gap (e.g. no mention of bacteria using oxygen), **or** a full sequence with no way of reducing the problem.`, R`un neu ddau gam, e.e. mae'r gwrtaith yn gwneud i algâu dyfu.`, R`one or two steps, e.g. the fertiliser makes algae grow.`) }] },

      { topic: "gb-eco", q: [R`Dyma gadwyn fwyd mewn coedwig: derwen $\to$ lindys $\to$ titw tomos las $\to$ gwalch glas. Mae'r egni ym mhob lefel wedi'i ddangos.

| Lefel | Egni / kJ/m²/blwyddyn |
|---|---|
| Derwen | $90\,000$ |
| Lindys | $9\,000$ |
| Titw | $720$ |
| Gwalch glas | $36$ |`, R`This is a food chain in a woodland: oak $\to$ caterpillars $\to$ blue tit $\to$ sparrowhawk. The energy at each level is shown.

| Level | Energy / kJ/m²/year |
|---|---|
| Oak | $90\,000$ |
| Caterpillars | $9\,000$ |
| Blue tit | $720$ |
| Sparrowhawk | $36$ |`], p: [
        N("(a)", 2, R`Cyfrifwch effeithlonrwydd y trosglwyddiad egni o'r titw i'r gwalch glas.`, R`Calculate the efficiency of energy transfer from the blue tit to the sparrowhawk.`, [A("%", 5)], [S(R`$\dfrac{36}{720} \times 100$`), S(R`$= 5\%$`)]),
        T("(b)", 2, R`Rhowch ddwy ffordd mae egni'n cael ei golli rhwng y lindys a'r titw.`, R`Give two ways energy is lost between the caterpillars and the blue tit.`, [W(R`Gwres o resbiradaeth (a chynnal tymheredd y corff)`, R`Heat from respiration (and keeping body temperature)`), W(R`Ysgarthion / symud / rhannau sydd heb eu bwyta (unrhyw un)`, R`Faeces / movement / uneaten parts (any one)`)]),
        T("(c)", 2, R`Byddai pyramid niferoedd y gadwyn hon yn edrych yn od. Esboniwch pam, a pham fyddai pyramid biomas ddim.`, R`The pyramid of numbers for this chain would look odd. Explain why, and why a pyramid of biomass would not.`, [W(R`Mae un dderwen yn bwydo miloedd o lindys, felly mae'r bar gwaelod yn fach`, R`One oak feeds thousands of caterpillars, so the bottom bar is small`), W(R`Mae biomas yn ystyried maint/màs yr organebau, felly mae'r dderwen yn fawr`, R`Biomass takes the size/mass of the organisms into account, so the oak is large`)]),
        T("(d)", 2, R`Mae ffermwr yn chwistrellu plaladdwr ar goed cyfagos. Esboniwch pam y gallai'r gwalch glas gael ei niweidio fwyaf.`, R`A farmer sprays pesticide on nearby trees. Explain why the sparrowhawk might be harmed most.`, [W(R`Dydy'r plaladdwr ddim yn cael ei dorri i lawr / mae'n aros yn y corff`, R`The pesticide isn't broken down / stays in the body`), W(R`Mae'n crynhoi ym mhob lefel droffig (biocronni), felly mae gan yr ysglyfaethwr ar y brig y crynodiad uchaf`, R`It concentrates at each trophic level (bioaccumulation), so the top predator has the highest concentration`)])] },

      { topic: "gb-impact", q: [R`Mae dosbarth yn amcangyfrif nifer y llygaid y dydd ar gae ysgol sy'n $60$ m wrth $50$ m.`, R`A class estimates the number of daisies on a school field that is $60$ m by $50$ m.`], p: [
        N("(a)", 3, R`Maen nhw'n defnyddio $10$ cwadrad $0.5$ m $\times$ $0.5$ m ac yn cyfrif cyfanswm o $45$ llygad y dydd. Amcangyfrifwch nifer y llygaid y dydd ar y cae.`, R`They use $10$ quadrats of $0.5$ m $\times$ $0.5$ m and count a total of $45$ daisies. Estimate the number of daisies on the field.`, [A("", 54000, 1)], [W(R`Cymedr $= 4.5$ fesul cwadrad; arwynebedd cwadrad $= 0.25$ m²`, R`Mean $= 4.5$ per quadrat; quadrat area $= 0.25$ m²`), W(R`$= 18$ fesul m²; arwynebedd cae $= 3000$ m²`, R`$= 18$ per m²; field area $= 3000$ m²`), S(R`$18 \times 3000 = 54\,000$`)]),
        T("(b)", 2, R`Esboniwch sut dylen nhw osod y cwadradau, a pham.`, R`Explain how they should place the quadrats, and why.`, [W(R`Ar hap, gan ddefnyddio cyfesurynnau o rifau ar hap`, R`At random, using coordinates from random numbers`), W(R`I osgoi tuedd, fel bod y sampl yn gynrychioliadol`, R`To avoid bias, so the sample is representative`)])] }
    ]
  });
})();
