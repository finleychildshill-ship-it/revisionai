// The Sciences (Double Award) biology mock: Unit 1 (The Basis of Life), Higher tier. 56 marks, 1 h 15 min.
// Original questions in WJEC style, not WJEC papers. No extended-response (QER) question, in line with The Sciences. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gs1h-m1", gcse: true, subj: "scibio", unit: "gs1", mins: 75, kit: ["pen", "paper", "calc"], total: 56,
    t: ["Arholiad ffug: Uned 1, Haen Uwch", "Mock exam: Unit 1, Higher tier"],
    qs: [
      { topic: "gs1-cells", q: [R`Mae'r cwestiwn hwn am gelloedd ac ensymau.`, R`This question is about cells and enzymes.`], p: [
        T("(a)", 2, R`Esboniwch pam mae gan gelloedd planhigyn gellfur ond does gan gelloedd anifail ddim.`, R`Explain why plant cells have a cell wall but animal cells don't.`, [W(R`Mae'r cellfur yn cynnal y gell ac yn ei hatal rhag byrstio pan mae'n llawn dŵr`, R`The cell wall supports the cell and stops it bursting when full of water`), W(R`Mae anifeiliaid yn cael eu cynnal gan sgerbwd / does dim gwagolyn mawr`, R`Animals are supported by a skeleton / have no large vacuole`)]),
        N("(b)", 3, R`Mae bacteriwm yn $2$ µm o hyd. Mewn ffotograff, mae'n $30$ mm o hyd. Cyfrifwch y chwyddhad.`, R`A bacterium is $2$ µm long. In a photograph, it is $30$ mm long. Calculate the magnification.`, [A("×", 15000)], [W(R`$30$ mm $= 30\,000$ µm`, R`$30$ mm $= 30\,000$ µm`), S(R`$30\,000 \div 2$`), S(R`$= \times 15\,000$`)]),
        T("(c)", 3, R`Mae ensym o facteria sy'n byw mewn ffynhonnau poeth yn gweithio orau ar $75\,°\mathrm{C}$. Esboniwch pam byddai amylas dynol yn methu gweithio ar y tymheredd hwn, gan ddefnyddio syniadau am y safle actif.`, R`An enzyme from bacteria living in hot springs works best at $75\,°\mathrm{C}$. Explain why human amylase would fail to work at this temperature, using ideas about the active site.`, [W(R`Mae'r tymheredd uchel yn newid siâp safle actif yr amylas`, R`The high temperature changes the shape of the amylase's active site`), W(R`Dydy'r swbstrad ddim yn ffitio mwyach / dim cymhlygion ensym–swbstrad`, R`The substrate no longer fits / no enzyme–substrate complexes`), W(R`Mae'r amylas wedi'i ddadnatureiddio; mae siâp safle actif ensym y bacteria'n sefydlog ar $75\,°\mathrm{C}$`, R`The amylase is denatured; the bacterial enzyme's active site shape is stable at $75\,°\mathrm{C}$`)])] },

      { topic: "gs1-cells", q: [R`Mae myfyriwr yn rhoi stribedi tatws mewn hydoddiannau halen am $30$ munud ac yn mesur eu hyd.

| Halen / % | Hyd cyn / mm | Hyd ar ôl / mm |
|---|---|---|
| $0$ | $50$ | $54$ |
| $1$ | $50$ | $50$ |
| $2$ | $50$ | $47$ |
| $4$ | $50$ | $44$ |`, R`A student puts potato strips in salt solutions for $30$ minutes and measures their length.

| Salt / % | Length before / mm | Length after / mm |
|---|---|---|
| $0$ | $50$ | $54$ |
| $1$ | $50$ | $50$ |
| $2$ | $50$ | $47$ |
| $4$ | $50$ | $44$ |`], p: [
        N("(a)", 2, R`Cyfrifwch y newid canrannol mewn hyd ar gyfer $4\%$ (defnyddiwch arwydd minws).`, R`Calculate the percentage change in length for $4\%$ (use a minus sign).`, [A("%", -12)], [S(R`$\dfrac{44 - 50}{50} \times 100$`), S(R`$= -12\%$`)]),
        T("(b)", 3, R`Esboniwch y canlyniadau ar gyfer $0\%$ a $4\%$.`, R`Explain the results for $0\%$ and $4\%$.`, [W(R`$0\%$: mae dŵr yn mynd i mewn i'r celloedd drwy osmosis, felly mae'r stribed yn hirach`, R`$0\%$: water enters the cells by osmosis, so the strip gets longer`), W(R`$4\%$: mae'r hydoddiant yn fwy crynodedig na'r celloedd`, R`$4\%$: the solution is more concentrated than the cells`), W(R`Felly mae dŵr yn gadael drwy osmosis ac mae'r stribed yn byrhau`, R`So water leaves by osmosis and the strip gets shorter`)]),
        T("(c)", 1, R`Awgrymwch pam gallai mesur màs fod yn well na mesur hyd.`, R`Suggest why measuring mass might be better than measuring length.`, [W(R`Mae newid màs yn fwy ac yn haws ei fesur yn fanwl gywir / mae'r stribed yn newid ym mhob dimensiwn`, R`Mass change is larger and easier to measure precisely / the strip changes in every dimension`)])] },

      { topic: "gs1-resp", q: [R`Mae'r cwestiwn hwn am resbiradaeth.`, R`This question is about respiration.`], p: [
        T("(a)", 2, R`Cymharwch resbiradaeth anaerobig mewn cyhyrau ac mewn burum.`, R`Compare anaerobic respiration in muscles and in yeast.`, [W(R`Cyhyrau: glwcos $\to$ asid lactig`, R`Muscles: glucose $\to$ lactic acid`), W(R`Burum: glwcos $\to$ ethanol $+$ carbon deuocsid`, R`Yeast: glucose $\to$ ethanol $+$ carbon dioxide`)]),
        T("(b)", 2, R`Mewn resbiromedr, mae'r diferyn lliw'n symud tuag at y pys sy'n egino. Mae calch soda'n amsugno CO$_2$. Esboniwch pam mae'r diferyn yn symud.`, R`In a respirometer, the coloured drop moves towards germinating peas. Soda lime absorbs CO$_2$. Explain why the drop moves.`, [W(R`Mae'r pys yn defnyddio ocsigen ar gyfer resbiradaeth aerobig`, R`The peas use oxygen for aerobic respiration`), W(R`Mae'r CO$_2$ yn cael ei amsugno, felly mae cyfaint y nwy'n lleihau`, R`The CO$_2$ is absorbed, so the gas volume falls`)]),
        T("(c)", 1, R`Pa reolydd dylai'r myfyriwr ei ddefnyddio?`, R`What control should the student use?`, [W(R`Yr un offer gyda gleiniau gwydr / pys wedi'u berwi (marw) yn lle pys byw`, R`The same apparatus with glass beads / boiled (dead) peas instead of live peas`)]),
        N("(d)", 2, R`Mae'r diferyn yn symud $18$ mm mewn $6$ munud mewn tiwb â thrawstoriad $1.2$ mm². Cyfrifwch gyfradd y defnydd o ocsigen mewn mm³/munud.`, R`The drop moves $18$ mm in $6$ minutes in a tube with a cross-section of $1.2$ mm². Calculate the rate of oxygen use in mm³/min.`, [A("mm³/munud|mm³/min", 3.6)], [S(R`$18 \times 1.2 = 21.6$ mm³`), S(R`$21.6 \div 6 = 3.6$`)])] },

      { topic: "gs1-circ", q: [R`Mae'r cwestiwn hwn am y system cylchrediad.`, R`This question is about the circulatory system.`], p: [
        T("(a)", 3, R`Disgrifiwch y llwybr mae cell goch y gwaed yn ei ddilyn o'r fena cafa i'r aorta.`, R`Describe the route a red blood cell takes from the vena cava to the aorta.`, [W(R`Atriwm de $\to$ fentrigl de`, R`Right atrium $\to$ right ventricle`), W(R`Rhydweli ysgyfeiniol $\to$ ysgyfaint $\to$ gwythïen ysgyfeiniol`, R`Pulmonary artery $\to$ lungs $\to$ pulmonary vein`), W(R`Atriwm chwith $\to$ fentrigl chwith $\to$ aorta`, R`Left atrium $\to$ left ventricle $\to$ aorta`)]),
        N("(b)", 2, R`Cyfradd curiad y galon yw $75$ y funud a chyfaint trawiad yw $68$ cm³. Cyfrifwch yr allbwn cardiaidd mewn dm³/munud.`, R`The heart rate is $75$ per minute and the stroke volume is $68$ cm³. Calculate the cardiac output in dm³/min.`, [A("dm³/munud|dm³/min", 5.1)], [S(R`$75 \times 68 = 5100$ cm³`), S(R`$= 5.1$ dm³`)]),
        T("(c)", 2, R`Esboniwch pam mae cyfradd curiad y galon yn codi yn ystod ymarfer.`, R`Explain why the heart rate rises during exercise.`, [W(R`Mae'r cyhyrau'n resbiradu'n gyflymach, felly mae angen mwy o ocsigen a glwcos`, R`The muscles respire faster, so they need more oxygen and glucose`), W(R`Ac mae angen tynnu mwy o CO$_2$`, R`And more CO$_2$ must be removed`)])] },

      { topic: "gs1-photo", q: [R`Mae'r cwestiwn hwn am ffotosynthesis.`, R`This question is about photosynthesis.`], p: [
        T("(a)", 2, R`Mae'r graff o gyfradd ffotosynthesis yn erbyn crynodiad CO$_2$ yn uwch ar $25\,°\mathrm{C}$ nag ar $15\,°\mathrm{C}$, ond mae'r ddwy linell yn gwastatáu. Esboniwch pam mae'r llinell $25\,°\mathrm{C}$ yn uwch.`, R`The graph of photosynthesis rate against CO$_2$ concentration is higher at $25\,°\mathrm{C}$ than at $15\,°\mathrm{C}$, but both lines level off. Explain why the $25\,°\mathrm{C}$ line is higher.`, [W(R`Mae tymheredd yn ffactor cyfyngol ar $15\,°\mathrm{C}$`, R`Temperature is a limiting factor at $15\,°\mathrm{C}$`), W(R`Mae ensymau ffotosynthesis yn gweithio'n gyflymach ar $25\,°\mathrm{C}$`, R`Photosynthesis enzymes work faster at $25\,°\mathrm{C}$`)]),
        N("(b)", 2, R`Mae lamp yn cael ei symud o $5$ cm i $15$ cm o ddyfrllys. Faint o weithiau'n llai yw'r arddwysedd golau? [arddwysedd $\propto \dfrac{1}{d^2}$]`, R`A lamp is moved from $5$ cm to $15$ cm from pondweed. How many times smaller is the light intensity? [intensity $\propto \dfrac{1}{d^2}$]`, [A("×", 9)], [S(R`$\left(\dfrac{15}{5}\right)^2$`), S(R`$= 9$`)]),
        T("(c)", 2, R`Esboniwch pam mae planhigion yn storio glwcos fel startsh.`, R`Explain why plants store glucose as starch.`, [W(R`Mae startsh yn anhydawdd`, R`Starch is insoluble`), W(R`Felly dydy e ddim yn effeithio ar osmosis / dydy e ddim yn gadael y gell`, R`So it doesn't affect osmosis / doesn't leave the cell`)])] },

      { topic: "gs1-planttrans", q: [R`Mae myfyriwr yn defnyddio potomedr i fesur cymeriant dŵr cyffyn deiliog mewn amodau gwahanol.

| Amodau | Pellter y swigen mewn $5$ munud / mm |
|---|---|
| Aer llonydd | $15$ |
| Ffan | $40$ |
| Bag plastig dros y dail | $4$ |`, R`A student uses a potometer to measure water uptake by a leafy shoot in different conditions.

| Conditions | Bubble distance in $5$ minutes / mm |
|---|---|
| Still air | $15$ |
| Fan | $40$ |
| Plastic bag over the leaves | $4$ |`], p: [
        N("(a)", 2, R`Radiws y tiwb capilari yw $0.5$ mm. Cyfrifwch gyfaint y dŵr a gymerwyd mewn aer llonydd, mewn mm³, i $1$ lle degol.`, R`The capillary tube's radius is $0.5$ mm. Calculate the volume of water taken up in still air, in mm³, to $1$ decimal place.`, [A("mm³", 11.8, 0.06)], [S(R`$\pi \times 0.5^2 \times 15$`), S(R`$= 11.8$ mm³`)]),
        T("(b)", 2, R`Esboniwch effaith y ffan.`, R`Explain the effect of the fan.`, [W(R`Mae'r ffan yn chwythu anwedd dŵr i ffwrdd o'r ddeilen`, R`The fan blows water vapour away from the leaf`), W(R`Mae hyn yn cynnal graddiant crynodiad serth, felly mae mwy o drylediad allan drwy'r stomata`, R`This keeps a steep concentration gradient, so more diffuses out through the stomata`)]),
        T("(c)", 2, R`Esboniwch effaith y bag plastig.`, R`Explain the effect of the plastic bag.`, [W(R`Mae'r aer yn y bag yn mynd yn llaith`, R`The air in the bag becomes humid`), W(R`Felly mae'r graddiant crynodiad yn fach ac mae trydarthiad yn arafu`, R`So the concentration gradient is small and transpiration slows`)]),
        T("(d)", 2, R`Rhowch ddwy ffordd o wneud yn siŵr bod y potomedr yn gweithio'n iawn.`, R`Give two ways of making sure the potometer works properly.`, [W(R`Torri'r cyffyn o dan ddŵr fel nad oes aer yn mynd i'r xylem`, R`Cut the shoot under water so no air gets into the xylem`), W(R`Selio'r cysylltiadau â jeli petroliwm / sychu'r dail / gadael iddo setlo cyn dechrau`, R`Seal the joints with petroleum jelly / dry the leaves / let it settle before starting`)])] },

      { topic: "gs1-eco", q: [R`Mae'r cwestiwn hwn am ecosystemau.`, R`This question is about ecosystems.`], p: [
        N("(a)", 2, R`Mae gwair yn cynnwys $25\,000$ kJ/m². Mae defaid yn cael $1\,500$ kJ/m². Cyfrifwch effeithlonrwydd y trosglwyddiad.`, R`Grass contains $25\,000$ kJ/m². Sheep get $1\,500$ kJ/m². Calculate the efficiency of the transfer.`, [A("%", 6)], [S(R`$\dfrac{1500}{25\,000} \times 100$`), S(R`$= 6\%$`)]),
        T("(b)", 2, R`Esboniwch pam mae'r effeithlonrwydd yn is i famaliaid fel defaid nag i bryfed.`, R`Explain why the efficiency is lower for mammals like sheep than for insects.`, [W(R`Mae mamaliaid yn cadw tymheredd eu corff yn gyson`, R`Mammals keep their body temperature constant`), W(R`Felly maen nhw'n colli llawer mwy o egni fel gwres o resbiradaeth`, R`So they lose much more energy as heat from respiration`)]),
        T("(c)", 3, R`Disgrifiwch rôl micro-organebau yn y gylchred nitrogen.`, R`Describe the role of micro-organisms in the nitrogen cycle.`, [W(R`Dadelfenyddion: protein mewn pethau marw $\to$ amoniwm`, R`Decomposers: protein in dead things $\to$ ammonium`), W(R`Bacteria nitreiddio: amoniwm $\to$ nitradau`, R`Nitrifying bacteria: ammonium $\to$ nitrates`), W(R`Bacteria sefydlogi nitrogen: N$_2$ $\to$ cyfansoddion nitrogen; bacteria dadnitreiddio: nitradau $\to$ N$_2$`, R`Nitrogen-fixing bacteria: N$_2$ $\to$ nitrogen compounds; denitrifying bacteria: nitrates $\to$ N$_2$`)])] },

      { topic: "gs1-digest", q: [R`Mae'r cwestiwn hwn am dreulio.`, R`This question is about digestion.`], p: [
        T("(a)", 3, R`Esboniwch sut mae'r coluddyn bach wedi'i addasu i amsugno bwyd wedi'i dreulio.`, R`Explain how the small intestine is adapted to absorb digested food.`, [W(R`Hir, gyda filysau: arwynebedd arwyneb mawr`, R`Long, with villi: a large surface area`), W(R`Waliau un gell o drwch: pellter trylediad byr`, R`Walls one cell thick: short diffusion distance`), W(R`Rhwydwaith o gapilarïau: cynnal y graddiant crynodiad`, R`Network of capillaries: maintains the concentration gradient`)]),
        T("(b)", 2, R`Mae claf wedi cael tynnu'r goden fustl. Esboniwch pam mae'n cael ei gynghori i fwyta llai o fraster.`, R`A patient has had their gall bladder removed. Explain why they are advised to eat less fat.`, [W(R`Mae llai o fustl yn cael ei ryddhau ar y tro, felly llai o emwlsio braster`, R`Less bile is released at once, so less emulsifying of fat`), W(R`Arwynebedd llai i lipas, felly mae braster yn cael ei dreulio'n arafach`, R`A smaller surface area for lipase, so fat is digested more slowly`)]),
        T("(c)", 2, R`Pa brawf fyddech chi'n ei ddefnyddio i ddangos bod sampl o fwyd yn cynnwys protein, a beth yw'r canlyniad positif?`, R`Which test would you use to show that a food sample contains protein, and what is the positive result?`, [W(R`Hydoddiant Biuret`, R`Biuret solution`), W(R`Yn troi o las i borffor`, R`Turns from blue to purple`)])] }
    ]
  });
})();
