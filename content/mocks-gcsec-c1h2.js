// GCSE Chemistry mock: Unit 1, Higher tier, paper 2. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gc1h-m2", gcse: true, subj: "chemistry", unit: "gc1", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "5",
    t: ["Arholiad ffug 2: Uned 1, Haen Uwch", "Mock exam 2: Unit 1, Higher tier"],
    qs: [
      { topic: "gc-subst", q: [R`Mae'r cwestiwn hwn am fformiwlâu a chyfrifiadau.`, R`This question is about formulae and calculations.`], p: [
        N("(a)", 2, R`Cyfrifwch $M_r$ alwminiwm sylffad, $\mathrm{Al_2(SO_4)_3}$. ($A_r$: Al $= 27$, S $= 32$, O $= 16$)`, R`Calculate the $M_r$ of aluminium sulfate, $\mathrm{Al_2(SO_4)_3}$. ($A_r$: Al $= 27$, S $= 32$, O $= 16$)`, [A("$M_r$", 342)], [S(R`$2(27) + 3(32) + 12(16)$`), S(R`$= 54 + 96 + 192 = 342$`)]),
        N("(b)", 2, R`Cyfrifwch ganran yr ocsigen yn ôl màs yn $\mathrm{Al_2(SO_4)_3}$, i $1$ lle degol.`, R`Calculate the percentage by mass of oxygen in $\mathrm{Al_2(SO_4)_3}$, to $1$ decimal place.`, [A("%", 56.1, 0.06)], [S(R`$\dfrac{192}{342} \times 100$`), S(R`$= 56.1\%$`)]),
        T("(c)", 2, R`Cydbwyswch: $\mathrm{Al + O_2 \to Al_2O_3}$`, R`Balance: $\mathrm{Al + O_2 \to Al_2O_3}$`, [S(R`$\mathrm{4Al + 3O_2}$`), S(R`$\mathrm{\to 2Al_2O_3}$`)]),
        N("(d)", 3, R`Mae $10.0$ g o galsiwm carbonad yn adweithio ag asid hydroclorig gormodol. Cyfrifwch fàs y calsiwm clorid sy'n ffurfio. ($\mathrm{CaCO_3 + 2HCl \to CaCl_2 + H_2O + CO_2}$; $M_r$: CaCO$_3$ $= 100$, CaCl$_2$ $= 111$)`, R`$10.0$ g of calcium carbonate reacts with excess hydrochloric acid. Calculate the mass of calcium chloride formed. ($\mathrm{CaCO_3 + 2HCl \to CaCl_2 + H_2O + CO_2}$; $M_r$: CaCO$_3$ $= 100$, CaCl$_2$ $= 111$)`, [A("g", 11.1, 0.01)], [W(R`Molau CaCO$_3$ $= 0.1$`, R`Moles CaCO$_3$ $= 0.1$`), W(R`$1 : 1$, felly $0.1$ mol CaCl$_2$`, R`$1 : 1$, so $0.1$ mol CaCl$_2$`), S(R`$0.1 \times 111 = 11.1$ g`)])] },

      { topic: "gc-atoms", q: [R`Mae'r tabl yn dangos rhai priodweddau metelau grŵp 1.

| Metel | Ymdoddbwynt / °C | Adwaith â dŵr |
|---|---|---|
| Lithiwm | $181$ | eferwi'n araf |
| Sodiwm | $98$ | gwibio o gwmpas, toddi'n bêl |
| Potasiwm | $63$ | ? |`, R`The table shows some properties of group 1 metals.

| Metal | Melting point / °C | Reaction with water |
|---|---|---|
| Lithium | $181$ | fizzes slowly |
| Sodium | $98$ | darts around, melts into a ball |
| Potassium | $63$ | ? |`], p: [
        T("(a)", 2, R`Disgrifiwch y duedd mewn ymdoddbwynt, a rhagfynegwch ymdoddbwynt rwbidiwm.`, R`Describe the trend in melting point, and predict the melting point of rubidium.`, [W(R`Mae'n gostwng i lawr y grŵp`, R`It decreases down the group`), W(R`Unrhyw werth rhwng $30$ a $50\,°\mathrm{C}$`, R`Any value between $30$ and $50\,°\mathrm{C}$`)]),
        T("(b)", 2, R`Rhagfynegwch sut mae potasiwm yn adweithio â dŵr.`, R`Predict how potassium reacts with water.`, [W(R`Yn fwy ffyrnig na sodiwm / gwibio'n gyflym`, R`More vigorously than sodium / darts quickly`), W(R`Mae'r hydrogen yn llosgi gyda fflam lelog`, R`The hydrogen burns with a lilac flame`)]),
        T("(c)", 2, R`Ysgrifennwch hafaliad cytbwys ar gyfer lithiwm a dŵr.`, R`Write a balanced equation for lithium and water.`, [S(R`$\mathrm{2Li + 2H_2O}$`), S(R`$\mathrm{\to 2LiOH + H_2}$`)]),
        T("(d)", 1, R`Pa liw fyddai dangosydd cyffredinol yn troi yn yr hydoddiant sy'n ffurfio?`, R`What colour would universal indicator turn in the solution formed?`, [W(R`Porffor (alcalïaidd)`, R`Purple (alkaline)`)])] },

      { topic: "gc-water", q: [R`Mae tîm yn ymchwilio i galedwch dŵr o dair ardal yng Nghymru. Maen nhw'n mesur y cyfaint o hydoddiant sebon sydd ei angen i wneud trochion parhaol gyda $10$ cm³ o ddŵr.

| Sampl | Cyn berwi / cm³ | Ar ôl berwi / cm³ |
|---|---|---|
| Eryri | $1.0$ | $1.0$ |
| Bannau Brycheiniog | $9.5$ | $4.0$ |
| Bro Morgannwg | $12.0$ | $11.5$ |
| Dŵr distyll | $1.0$ | $1.0$ |`, R`A team investigates the hardness of water from three areas in Wales. They measure the volume of soap solution needed to make a lasting lather with $10$ cm³ of water.

| Sample | Before boiling / cm³ | After boiling / cm³ |
|---|---|---|
| Snowdonia | $1.0$ | $1.0$ |
| Brecon Beacons | $9.5$ | $4.0$ |
| Vale of Glamorgan | $12.0$ | $11.5$ |
| Distilled water | $1.0$ | $1.0$ |`], p: [
        T("(a)", 3, R`Defnyddiwch y data i ddisgrifio caledwch pob sampl.`, R`Use the data to describe the hardness of each sample.`, [W(R`Eryri: meddal (yr un fath â dŵr distyll)`, R`Snowdonia: soft (same as distilled water)`), W(R`Bannau: caled; caledwch dros dro yn bennaf (gostwng llawer wrth ferwi)`, R`Brecon Beacons: hard; mostly temporary hardness (falls a lot on boiling)`), W(R`Bro Morgannwg: caled iawn; caledwch parhaol yn bennaf`, R`Vale of Glamorgan: very hard; mostly permanent hardness`)]),
        T("(b)", 1, R`Pam mae dŵr distyll yn cael ei brofi?`, R`Why is distilled water tested?`, [W(R`Fel rheolydd / i ddangos faint o sebon sydd ei angen heb galedwch`, R`As a control / to show how much soap is needed with no hardness`)]),
        T("(c)", 2, R`Awgrymwch pam mae dŵr Eryri'n feddal ond dŵr Bro Morgannwg yn galed.`, R`Suggest why Snowdonia water is soft but Vale of Glamorgan water is hard.`, [W(R`Mae'r dŵr yn y Fro'n llifo drwy greigiau fel calchfaen sy'n hydoddi ïonau calsiwm`, R`The water in the Vale flows through rocks like limestone that dissolve calcium ions`), W(R`Mae creigiau Eryri (e.e. llechi, gwenithfaen) ddim yn hydoddi`, R`Snowdonia's rocks (e.g. slate, granite) don't dissolve`)]),
        T("(d)", 2, R`Esboniwch sut mae colofn cyfnewid ïonau'n meddalu dŵr.`, R`Explain how an ion-exchange column softens water.`, [W(R`Mae'r resin yn cynnwys ïonau sodiwm (neu hydrogen)`, R`The resin contains sodium (or hydrogen) ions`), W(R`Mae'n cyfnewid ïonau calsiwm a magnesiwm am y rhain`, R`It swaps calcium and magnesium ions for these`)])] },

      { topic: "gc-earth", q: [R`Mae'r cwestiwn hwn am yr atmosffer a nwyon.`, R`This question is about the atmosphere and gases.`], p: [
        N("(a)", 2, R`Mae $250$ cm³ o aer yn cael ei basio dros gopr poeth nes bod yr ocsigen wedi'i ddefnyddio. Mae $198$ cm³ ar ôl. Cyfrifwch ganran yr ocsigen.`, R`$250$ cm³ of air is passed over hot copper until the oxygen is used up. $198$ cm³ is left. Calculate the percentage of oxygen.`, [A("%", 20.8, 0.05)], [S(R`$\dfrac{250 - 198}{250} \times 100$`), S(R`$= 20.8\%$`)]),
        T("(b)", 2, R`Esboniwch pam mae'r copr yn troi o binc i ddu.`, R`Explain why the copper turns from pink to black.`, [W(R`Mae'n adweithio ag ocsigen`, R`It reacts with oxygen`), W(R`I ffurfio copr(II) ocsid du`, R`To form black copper(II) oxide`)]),
        T("(c)", 3, R`Esboniwch sut mae carbon deuocsid yn achosi'r effaith tŷ gwydr.`, R`Explain how carbon dioxide causes the greenhouse effect.`, [W(R`Mae'r Haul yn cynhesu'r Ddaear, sy'n allyrru pelydriad isgoch`, R`The Sun warms the Earth, which emits infrared radiation`), W(R`Mae CO$_2$ yn amsugno'r isgoch`, R`CO$_2$ absorbs the infrared`), W(R`Ac yn ei ail-belydru, gan gynnwys yn ôl at y Ddaear, felly mae'n cynhesu`, R`And re-radiates it, including back to the Earth, so it warms`)])] },

      { topic: "gc-rates", q: [R`Mae myfyriwr yn ymchwilio i effaith tymheredd ar gyfradd yr adwaith rhwng sodiwm thiosylffad ac asid hydroclorig.`, R`A student investigates the effect of temperature on the rate of the reaction between sodium thiosulfate and hydrochloric acid.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Disgrifiwch sut gallai'r myfyriwr gynnal yr ymchwiliad, gan gynnwys sut i fesur y gyfradd a gwneud y prawf yn deg, ac esboniwch y canlyniadau disgwyliedig gan ddefnyddio damcaniaeth gwrthdrawiadau.`, R`Describe how the student could carry out the investigation, including how to measure the rate and make it a fair test, and explain the expected results using collision theory.`],
          ind: [[R`Tynnu croes ar bapur a rhoi fflasg gonigol arno`, R`Draw a cross on paper and put a conical flask on it`], [R`Cynhesu'r thiosylffad i dymereddau gwahanol (baddon dŵr), mesur gyda thermomedr`, R`Warm the thiosulfate to different temperatures (water bath), measure with a thermometer`], [R`Ychwanegu'r asid, dechrau'r amserydd; stopio pan mae'r groes yn diflannu`, R`Add the acid, start the timer; stop when the cross disappears`], [R`Rheoli: cyfaint a chrynodiad y ddau hydoddiant, yr un groes, yr un fflasg, yr un person`, R`Control: volume and concentration of both solutions, the same cross, the same flask, the same person`], [R`Ailadrodd a chyfrifo cymedr; cyfradd $= 1/\text{amser}$`, R`Repeat and calculate a mean; rate $= 1/\text{time}$`], [R`Tymheredd uwch: gronynnau'n symud yn gyflymach, mwy o wrthdrawiadau, a mwy â'r egni actifadu, felly cyfradd uwch`, R`Higher temperature: particles move faster, more collisions, and more with the activation energy, so a higher rate`]],
          lv: LV(R`dull clir y gellir ei ddilyn, gyda mesur y gyfradd **a** rheoli newidynnau, **ac** esboniad cywir o'r canlyniadau gyda damcaniaeth gwrthdrawiadau.`, R`a clear method that could be followed, with measuring the rate **and** controlling variables, **and** a correct explanation of the results using collision theory.`, R`dull rhesymol gyda rhai newidynnau rheolydd, **neu** esboniad da gyda dull anghyflawn.`, R`a reasonable method with some control variables, **or** a good explanation with an incomplete method.`, R`un neu ddau bwynt, e.e. mae'n gyflymach pan mae'n boethach.`, R`one or two points, e.g. it is faster when hotter.`) }] },

      { topic: "gc-rates", q: [R`Mae hydrogen perocsid yn dadelfennu'n araf: $\mathrm{2H_2O_2 \to 2H_2O + O_2}$. Mae manganîs(IV) ocsid yn gatalydd.`, R`Hydrogen peroxide decomposes slowly: $\mathrm{2H_2O_2 \to 2H_2O + O_2}$. Manganese(IV) oxide is a catalyst.`], p: [
        T("(a)", 2, R`Esboniwch sut mae catalydd yn cynyddu cyfradd adwaith.`, R`Explain how a catalyst increases the rate of a reaction.`, [W(R`Mae'n rhoi llwybr arall ag egni actifadu is`, R`It provides another route with lower activation energy`), W(R`Felly mae mwy o wrthdrawiadau'n llwyddiannus`, R`So more collisions are successful`)]),
        T("(b)", 2, R`Sut gallech chi ddangos nad yw'r manganîs(IV) ocsid wedi'i ddefnyddio?`, R`How could you show that the manganese(IV) oxide is not used up?`, [W(R`Ei hidlo, ei sychu a'i bwyso ar y diwedd`, R`Filter it, dry it and weigh it at the end`), W(R`Mae'r màs yr un fath ag ar y dechrau`, R`The mass is the same as at the start`)]),
        N("(c)", 2, R`Mae tangiad i'r graff cyfaint–amser ar $30$ s yn mynd drwy $(0, 12)$ a $(60, 72)$. Cyfrifwch y gyfradd ar $30$ s.`, R`A tangent to the volume–time graph at $30$ s passes through $(0, 12)$ and $(60, 72)$. Calculate the rate at $30$ s.`, [A("cm³/s", 1)], [S(R`$\dfrac{72 - 12}{60 - 0}$`), S(R`$= 1$ cm³/s`)]),
        T("(d)", 1, R`Rhowch brawf am y nwy sy'n cael ei ryddhau.`, R`Give a test for the gas released.`, [W(R`Mae'n ailgynnau prennyn sy'n mudlosgi`, R`It relights a glowing splint`)])] },

      { topic: "gc-lime", q: [R`Mae'r diagram yn dangos cylchred y calchfaen: calsiwm carbonad $\to$ (gwresogi) $\to$ calsiwm ocsid $\to$ (dŵr) $\to$ calsiwm hydrocsid $\to$ (carbon deuocsid) $\to$ calsiwm carbonad.`, R`The diagram shows the limestone cycle: calcium carbonate $\to$ (heat) $\to$ calcium oxide $\to$ (water) $\to$ calcium hydroxide $\to$ (carbon dioxide) $\to$ calcium carbonate.`], p: [
        T("(a)", 3, R`Ysgrifennwch hafaliadau symbolau ar gyfer pob un o'r tri cham.`, R`Write symbol equations for each of the three stages.`, [S(R`$\mathrm{CaCO_3 \to CaO + CO_2}$`), S(R`$\mathrm{CaO + H_2O \to Ca(OH)_2}$`), S(R`$\mathrm{Ca(OH)_2 + CO_2 \to CaCO_3 + H_2O}$`)]),
        T("(b)", 2, R`Rhowch ddau ddefnydd o galsiwm hydrocsid.`, R`Give two uses of calcium hydroxide.`, [W(R`Niwtralu pridd asidig / llynnoedd`, R`Neutralising acidic soil / lakes`), W(R`Dŵr calch i brofi CO$_2$ / trin dŵr / morter`, R`Limewater to test for CO$_2$ / water treatment / mortar`)]),
        T("(c)", 2, R`Esboniwch pam mae copr carbonad yn dadelfennu'n haws na chalsiwm carbonad.`, R`Explain why copper carbonate decomposes more easily than calcium carbonate.`, [W(R`Mae copr yn llai adweithiol na chalsiwm`, R`Copper is less reactive than calcium`), W(R`Felly mae ei garbonad yn llai sefydlog`, R`So its carbonate is less stable`)]),
        N("(d)", 3, R`Mae $4.00$ g o gopr carbonad, $\mathrm{CuCO_3}$, yn cael ei wresogi nes bod y màs yn gyson. Cyfrifwch y màs terfynol. ($M_r$: CuCO$_3$ $= 123.5$, CuO $= 79.5$) Rhowch eich ateb i $3$ ffigur ystyrlon.`, R`$4.00$ g of copper carbonate, $\mathrm{CuCO_3}$, is heated until the mass is constant. Calculate the final mass. ($M_r$: CuCO$_3$ $= 123.5$, CuO $= 79.5$) Give your answer to $3$ significant figures.`, [A("g", 2.57, 0.006)], [W(R`Molau $= 4.00 \div 123.5 = 0.0324$`, R`Moles $= 4.00 \div 123.5 = 0.0324$`), S(R`$0.0324 \times 79.5$`), S(R`$= 2.57$ g`)])] },

      { topic: "gc-earth", q: [R`Mae'r Deyrnas Unedig wedi addo cyrraedd sero net erbyn 2050.`, R`The United Kingdom has pledged to reach net zero by 2050.`], p: [
        T("(a)", 2, R`Rhowch ddwy ffordd y gellir lleihau allyriadau carbon deuocsid.`, R`Give two ways carbon dioxide emissions can be reduced.`, [W(R`Defnyddio ynni adnewyddadwy (gwynt, solar) yn lle tanwyddau ffosil`, R`Use renewable energy (wind, solar) instead of fossil fuels`), W(R`Dal a storio carbon / inswleiddio cartrefi / ceir trydan / plannu coed`, R`Carbon capture and storage / insulate homes / electric cars / plant trees`)]),
        T("(b)", 2, R`Rhowch ddau o ganlyniadau posibl cynhesu byd-eang i Gymru.`, R`Give two possible consequences of global warming for Wales.`, [W(R`Lefel y môr yn codi / llifogydd arfordirol`, R`Sea level rising / coastal flooding`), W(R`Tywydd mwy eithafol (stormydd, sychder) / newid mewn cynefinoedd a chnydau`, R`More extreme weather (storms, drought) / changes in habitats and crops`)])] },
      { topic: "gc-water", q: [R`Mae'r tabl yn dangos hydoddedd potasiwm clorid.

| Tymheredd / °C | $0$ | $20$ | $40$ | $60$ | $80$ |
|---|---|---|---|---|---|
| Hydoddedd / g/100 g dŵr | $28$ | $34$ | $40$ | $46$ | $51$ |`, R`The table shows the solubility of potassium chloride.

| Temperature / °C | $0$ | $20$ | $40$ | $60$ | $80$ |
|---|---|---|---|---|---|
| Solubility / g/100 g water | $28$ | $34$ | $40$ | $46$ | $51$ |`], p: [
        T("(a)", 1, R`Disgrifiwch y duedd.`, R`Describe the trend.`, [W(R`Mae hydoddedd yn cynyddu gyda thymheredd`, R`Solubility increases with temperature`)]),
        N("(b)", 2, R`Pa fàs o botasiwm clorid sy'n hydoddi mewn $250$ g o ddŵr ar $40\,°\mathrm{C}$?`, R`What mass of potassium chloride dissolves in $250$ g of water at $40\,°\mathrm{C}$?`, [A("g", 100)], [S(R`$40 \times \dfrac{250}{100}$`), S(R`$= 100$ g`)]),
        N("(c)", 2, R`Mae hydoddiant dirlawn mewn $100$ g o ddŵr yn cael ei oeri o $80$ i $20\,°\mathrm{C}$. Pa fàs o grisialau sy'n ffurfio?`, R`A saturated solution in $100$ g of water is cooled from $80$ to $20\,°\mathrm{C}$. What mass of crystals forms?`, [A("g", 17)], [S(R`$51 - 34$`), S(R`$= 17$ g`)]),
        T("(d)", 3, R`Disgrifiwch sut i ddarganfod hydoddedd potasiwm clorid ar $40\,°\mathrm{C}$ mewn labordy.`, R`Describe how to find the solubility of potassium chloride at $40\,°\mathrm{C}$ in a lab.`, [W(R`Ychwanegu potasiwm clorid at ddŵr ar $40\,°\mathrm{C}$ (baddon dŵr) nes nad yw mwy'n hydoddi`, R`Add potassium chloride to water at $40\,°\mathrm{C}$ (water bath) until no more dissolves`), W(R`Pwyso basn anweddu, ychwanegu cyfaint hysbys o'r hydoddiant (heb solid), ei bwyso eto`, R`Weigh an evaporating basin, add a known volume of the solution (no solid), weigh again`), W(R`Anweddu i sychder a phwyso'r halen; cyfrifo g fesul $100$ g dŵr`, R`Evaporate to dryness and weigh the salt; calculate g per $100$ g water`)])] },
      { topic: "gc-water", q: [R`Mae cwmni dŵr yn ystyried adeiladu ffatri ddihalwyno ger Caerdydd.`, R`A water company is considering building a desalination plant near Cardiff.`], p: [
        T("(a)", 2, R`Enwch ddau ddull dihalwyno.`, R`Name two methods of desalination.`, [W(R`Distyllu`, R`Distillation`), W(R`Osmosis gwrthdro`, R`Reverse osmosis`)]),
        T("(b)", 3, R`Gwerthuswch a yw dihalwyno'n syniad da i Gymru.`, R`Evaluate whether desalination is a good idea for Wales.`, [W(R`O blaid: cyflenwad dibynadwy yn ystod sychder`, R`For: a reliable supply during drought`), W(R`Yn erbyn: defnyddio llawer o egni / costus / heli'n niweidio bywyd y môr; mae gan Gymru ddigon o law fel arfer`, R`Against: uses a lot of energy / costly / brine harms sea life; Wales usually has plenty of rain`), W(R`Casgliad wedi'i gyfiawnhau`, R`A justified conclusion`)]),
        T("(c)", 2, R`Pam mae dŵr potel o ffynnon ddim o reidrwydd yn ddŵr pur?`, R`Why is bottled spring water not necessarily pure water?`, [W(R`Mae'n cynnwys mwynau / ïonau wedi'u hydoddi`, R`It contains dissolved minerals / ions`), W(R`Mae dŵr pur yn cynnwys moleciwlau $\mathrm{H_2O}$ yn unig`, R`Pure water contains only $\mathrm{H_2O}$ molecules`)])] },
      { topic: "gc-subst", q: [R`Mae cyfansoddyn o garbon a hydrogen yn cynnwys $85.7\%$ carbon yn ôl màs. Ei $M_r$ yw $56$.`, R`A compound of carbon and hydrogen contains $85.7\%$ carbon by mass. Its $M_r$ is $56$.`], p: [
        T("(a)", 3, R`Dangoswch mai $\mathrm{CH_2}$ yw ei fformiwla empirig. ($A_r$: C $= 12$, H $= 1$)`, R`Show that its empirical formula is $\mathrm{CH_2}$. ($A_r$: C $= 12$, H $= 1$)`, [S(R`H $= 14.3\%$`), S(R`$85.7 \div 12 = 7.14$; $14.3 \div 1 = 14.3$`), S(R`$7.14 : 14.3 = 1 : 2$`)]),
        N("(b)", 2, R`Darganfyddwch ei fformiwla foleciwlaidd. Rhowch nifer yr atomau carbon.`, R`Find its molecular formula. Give the number of carbon atoms.`, [A("C", 4)], [S(R`$M_r(\mathrm{CH_2}) = 14$; $56 \div 14 = 4$`), S(R`$\mathrm{C_4H_8}$`)]),
        T("(c)", 2, R`Pam mae fformiwla empirig yn rhoi llai o wybodaeth na fformiwla foleciwlaidd?`, R`Why does an empirical formula give less information than a molecular formula?`, [W(R`Mae'n rhoi'r gymhareb symlaf yn unig`, R`It gives only the simplest ratio`), W(R`Nid nifer gwirioneddol yr atomau ym mhob moleciwl`, R`Not the actual number of atoms in each molecule`)])] }
    ]
  });
})();
