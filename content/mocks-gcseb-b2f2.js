// GCSE Biology mock: Unit 2 (Variation, Homeostasis and Micro-organisms), Foundation tier, paper 2. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gb2f-m2", gcse: true, subj: "biology", unit: "gb2", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "4",
    t: ["Arholiad ffug 2: Uned 2, Haen Sylfaenol", "Mock exam 2: Unit 2, Foundation tier"],
    qs: [
      { topic: "gb-classify", q: [R`Mae'r cwestiwn hwn am grwpio pethau byw.`, R`This question is about grouping living things.`], p: [
        T("(a)", 2, R`Rhowch y grwpiau hyn yn eu trefn o'r mwyaf i'r lleiaf: rhywogaeth, teyrnas, genws, teulu.`, R`Put these groups in order from largest to smallest: species, kingdom, genus, family.`, [W(R`teyrnas, teulu`, R`kingdom, family`), W(R`genws, rhywogaeth`, R`genus, species`)]),
        PK("(b)", 1, R`Faint o goesau sydd gan gorryn?`, R`How many legs does a spider have?`, [[R`$8$`, R`$8$`], [R`$6$`, R`$6$`], [R`$10$`, R`$10$`], [R`$4$`, R`$4$`]], [0], [S(R`$8$`)]),
        T("(c)", 2, R`Rhowch ddwy ffordd mae pobl yn gwarchod rhywogaethau sydd mewn perygl.`, R`Give two ways people protect endangered species.`, [W(R`Gwarchodfeydd natur / gwarchod cynefinoedd`, R`Nature reserves / protecting habitats`), W(R`Bridio mewn sŵau / banciau hadau / gwahardd hela`, R`Breeding in zoos / seed banks / banning hunting`)])] },

      { topic: "gb-dna", q: [R`Mae'r cwestiwn hwn am DNA.`, R`This question is about DNA.`], p: [
        PK("(a)", 1, R`Pa siâp yw DNA?`, R`What shape is DNA?`, [[R`Helics dwbl`, R`Double helix`], [R`Cylch`, R`Circle`], [R`Ciwb`, R`Cube`], [R`Llinell syth`, R`Straight line`]], [0], [W(R`Helics dwbl`, R`Double helix`)]),
        T("(b)", 2, R`Ysgrifennwch yr edefyn cyflenwol i: A T T G C A`, R`Write the complementary strand to: A T T G C A`, [S(R`T A A C`), S(R`G T`)]),
        T("(c)", 2, R`Beth yw ystyr **trechol** ac **enciliol**?`, R`What do **dominant** and **recessive** mean?`, [W(R`Trechol: mae'n dangos os oes un copi`, R`Dominant: it shows if there is one copy`), W(R`Enciliol: mae'n dangos dim ond os oes dau gopi`, R`Recessive: it shows only if there are two copies`)]),
        N("(d)", 2, R`Mae dau riant $Tt$ yn cael plant. Mae $tt$ yn achosi nodwedd. Beth yw'r tebygolrwydd, fel canran, y bydd gan blentyn y nodwedd?`, R`Two $Tt$ parents have children. $tt$ causes a feature. What is the probability, as a percentage, that a child will have the feature?`, [A("%", 25)], [W(R`$TT$, $Tt$, $Tt$, $tt$`, R`$TT$, $Tt$, $Tt$, $tt$`), S(R`$1$ o $4 = 25\%$`)]),
        T("(e)", 1, R`Beth yw mwtaniad?`, R`What is a mutation?`, [W(R`Newid yn y DNA / genyn`, R`A change in the DNA / gene`)])] },

      { topic: "gb-evol", q: [R`Mae'r cwestiwn hwn am beirianneg enetig.`, R`This question is about genetic engineering.`], p: [
        T("(a)", 1, R`Beth yw peirianneg enetig?`, R`What is genetic engineering?`, [W(R`Symud genyn o un organeb i un arall`, R`Moving a gene from one organism to another`)]),
        T("(b)", 2, R`Mae bacteria wedi cael y genyn dynol ar gyfer inswlin. Pam mae hyn yn ddefnyddiol?`, R`Bacteria have been given the human gene for insulin. Why is this useful?`, [W(R`Mae'r bacteria'n gwneud llawer o inswlin`, R`The bacteria make lots of insulin`), W(R`I drin pobl â diabetes`, R`To treat people with diabetes`)]),
        T("(c)", 2, R`Rhowch un fantais ac un pryder am gnydau wedi'u haddasu'n enetig (GM).`, R`Give one advantage and one concern about genetically modified (GM) crops.`, [W(R`Mantais: gwrthsefyll plâu / mwy o gnwd / mwy o faeth`, R`Advantage: pest resistance / bigger yield / more nutrition`), W(R`Pryder: genynnau'n lledaenu i blanhigion gwyllt / effaith ar fywyd gwyllt / effeithiau anhysbys ar iechyd`, R`Concern: genes spreading to wild plants / effect on wildlife / unknown health effects`)]),
        T("(d)", 2, R`Mae'r heddlu'n dod o hyd i waed mewn lleoliad trosedd. Sut gallai proffilio genetig helpu?`, R`The police find blood at a crime scene. How could genetic profiling help?`, [W(R`Gwneud proffil DNA o'r gwaed`, R`Make a DNA profile from the blood`), W(R`Ei gymharu â phroffil y sawl a amheuir: os yw'n cyfateb, roedd yno`, R`Compare it with the suspect's profile: if it matches, they were there`)])] },

      { topic: "gb-evol", q: [R`Mae llygod mawr mewn tref wedi dod yn ymwrthol i wenwyn llygod.`, R`Rats in a town have become resistant to rat poison.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Esboniwch sut mae'r llygod mawr wedi dod yn ymwrthol, gan ddefnyddio syniadau am amrywiad a detholiad naturiol.`, R`Explain how the rats have become resistant, using ideas about variation and natural selection.`],
          ind: [[R`Mae amrywiad yn y boblogaeth o lygod mawr`, R`There is variation in the rat population`], [R`Roedd gan rai llygod mawr alel / mwtaniad oedd yn rhoi ymwrthedd`, R`Some rats had an allele / mutation that gave resistance`], [R`Lladdodd y gwenwyn y llygod mawr heb ymwrthedd`, R`The poison killed the rats without resistance`], [R`Goroesodd y rhai ymwrthol`, R`The resistant ones survived`], [R`Fe wnaethon nhw atgenhedlu a phasio'r alel i'w hepil`, R`They reproduced and passed the allele to their offspring`], [R`Dros lawer o genedlaethau, daeth y rhan fwyaf o'r llygod mawr yn ymwrthol`, R`Over many generations, most of the rats became resistant`]],
          lv: LV(R`esboniad cyflawn mewn trefn: amrywiad, rhai'n ymwrthol, y lleill yn marw, goroesi ac atgenhedlu, pasio'r alel ymlaen, newid dros genedlaethau.`, R`a complete explanation in order: variation, some resistant, the others die, survive and reproduce, pass the allele on, change over generations.`, R`y rhan fwyaf o'r camau, ond heb sôn am basio'r alel ymlaen neu am genedlaethau.`, R`most of the steps, but without mentioning passing the allele on or generations.`, R`un neu ddau bwynt, e.e. mae rhai llygod mawr yn goroesi'r gwenwyn.`, R`one or two points, e.g. some rats survive the poison.`) }] },

      { topic: "gb-nerve", q: [R`Mae'r cwestiwn hwn am y system nerfol.`, R`This question is about the nervous system.`], p: [
        T("(a)", 2, R`Enwch ddwy ran o'r system nerfol ganolog.`, R`Name two parts of the central nervous system.`, [W(R`Ymennydd`, R`Brain`), W(R`Madruddyn y cefn`, R`Spinal cord`)]),
        PK("(b)", 1, R`Ble mae derbynyddion golau i'w cael?`, R`Where are light receptors found?`, [[R`Yn y llygaid`, R`In the eyes`], [R`Yn y clustiau`, R`In the ears`], [R`Yn y croen`, R`In the skin`], [R`Yn y tafod`, R`In the tongue`]], [0], [W(R`Yn y llygaid`, R`In the eyes`)]),
        T("(c)", 1, R`Beth yw'r enw ar y bwlch rhwng dau niwron?`, R`What is the name of the gap between two neurones?`, [W(R`Synaps`, R`Synapse`)]),
        T("(d)", 2, R`Rhowch ddwy ffordd mae'r corff yn oeri pan mae'n rhy boeth.`, R`Give two ways the body cools down when it is too hot.`, [W(R`Chwysu`, R`Sweating`), W(R`Mwy o waed yn llifo ger y croen (fasoymlediad)`, R`More blood flows near the skin (vasodilation)`)]),
        T("(e)", 1, R`Beth yw tymheredd normal y corff?`, R`What is normal body temperature?`, [W(R`Tua $37\,°\mathrm{C}$`, R`About $37\,°\mathrm{C}$`)]),
        T("(f)", 2, R`Mae planhigyn ar silff ffenestr yn tyfu tuag at y golau. Beth yw'r enw ar hyn, a pha hormon sy'n ei reoli?`, R`A plant on a windowsill grows towards the light. What is the name for this, and which hormone controls it?`, [W(R`Ffototropedd`, R`Phototropism`), W(R`Awcsin`, R`Auxin`)])] },

      { topic: "gb-kidney", q: [R`Mae'r arennau'n hidlo'r gwaed.`, R`The kidneys filter the blood.`], p: [
        PK("(a)", 1, R`Pa wastraff sy'n cael ei dynnu o'r gwaed gan yr arennau?`, R`Which waste is removed from the blood by the kidneys?`, [[R`Wrea`, R`Urea`], [R`Ocsigen`, R`Oxygen`], [R`Glwcos`, R`Glucose`], [R`Protein`, R`Protein`]], [0], [W(R`Wrea`, R`Urea`)]),
        T("(b)", 1, R`Pam does dim glwcos yn nhroeth person iach?`, R`Why is there no glucose in a healthy person's urine?`, [W(R`Mae'r holl glwcos yn cael ei adamsugno yn ôl i'r gwaed`, R`All the glucose is reabsorbed back into the blood`)]),
        T("(c)", 2, R`Mae arennau claf wedi methu. Rhowch ddwy driniaeth bosibl.`, R`A patient's kidneys have failed. Give two possible treatments.`, [W(R`Dialysis`, R`Dialysis`), W(R`Trawsblaniad aren`, R`Kidney transplant`)]),
        N("(d)", 2, R`Mae claf yn cael dialysis am $4$ awr, $3$ gwaith yr wythnos. Faint o oriau mae'n eu treulio ar ddialysis mewn $52$ wythnos?`, R`A patient has dialysis for $4$ hours, $3$ times a week. How many hours do they spend on dialysis in $52$ weeks?`, [A("awr|h", 624)], [S(R`$4 \times 3 = 12$`), S(R`$12 \times 52 = 624$`)]),
        T("(e)", 1, R`Pam mae'n rhaid i bobl sy'n cael trawsblaniad gymryd cyffuriau am weddill eu bywydau?`, R`Why must people who have a transplant take drugs for the rest of their lives?`, [W(R`I atal y corff rhag gwrthod yr aren newydd`, R`To stop the body rejecting the new kidney`)])] },

      { topic: "gb-micro", q: [R`Mae disgybl yn profi pa mor dda mae tri math o olch ceg yn lladd bacteria. Mae hi'n mesur diamedr yr ardal glir o amgylch disg sydd wedi'i socian ym mhob un.

| Golch ceg | Diamedr / mm |
|---|---|
| X | $12$ |
| Y | $6$ |
| Z | $18$ |
| Dŵr | $0$ |`, R`A pupil tests how well three mouthwashes kill bacteria. She measures the diameter of the clear zone around a disc soaked in each one.

| Mouthwash | Diameter / mm |
|---|---|
| X | $12$ |
| Y | $6$ |
| Z | $18$ |
| Water | $0$ |`], p: [
        T("(a)", 1, R`Pa olch ceg sydd orau am ladd bacteria?`, R`Which mouthwash is best at killing bacteria?`, [S(R`Z`)]),
        T("(b)", 1, R`Pam roedd hi'n defnyddio disg gyda dŵr?`, R`Why did she use a disc with water?`, [W(R`Fel rheolydd / i ddangos nad y disg sy'n lladd y bacteria`, R`As a control / to show the disc doesn't kill the bacteria`)]),
        N("(c)", 2, R`Cyfrifwch radiws ac arwynebedd yr ardal glir o amgylch X, i'r rhif cyfan agosaf. [arwynebedd $= \pi r^2$]`, R`Calculate the radius and area of the clear zone around X, to the nearest whole number. [area $= \pi r^2$]`, [A("$r$ / mm", 6), A("mm²", 113, 0.5)], [S(R`$r = 12 \div 2 = 6$ mm`), S(R`$\pi \times 6^2 = 113$ mm²`)]),
        T("(d)", 2, R`Rhowch ddau beth y dylai'r disgybl eu cadw'r un fath.`, R`Give two things the pupil should keep the same.`, [W(R`Maint y disg / faint o amser socian`, R`Disc size / soaking time`), W(R`Yr un bacteria / tymheredd deori / amser deori`, R`The same bacteria / incubation temperature / incubation time`)])] },

      { topic: "gb-disease", q: [R`Mae'r cwestiwn hwn am glefydau.`, R`This question is about diseases.`], p: [
        T("(a)", 3, R`Cysylltwch bob clefyd â'r math o bathogen sy'n ei achosi: ffliw, salmonela, malaria.`, R`Match each disease with the type of pathogen that causes it: flu, salmonella, malaria.`, [W(R`Ffliw: firws`, R`Flu: virus`), W(R`Salmonela: bacteriwm`, R`Salmonella: bacterium`), W(R`Malaria: protoctist`, R`Malaria: protoctist`)]),
        T("(b)", 1, R`Sut mae malaria'n lledaenu?`, R`How is malaria spread?`, [W(R`Gan fosgitos`, R`By mosquitoes`)]),
        T("(c)", 2, R`Rhowch ddwy ffordd o atal lledaeniad ffliw.`, R`Give two ways of stopping the spread of flu.`, [W(R`Golchi dwylo / defnyddio hancesi papur`, R`Washing hands / using tissues`), W(R`Brechu / aros adref pan yn sâl`, R`Vaccination / staying at home when ill`)]),
        N("(d)", 2, R`Cafodd $800$ o bobl mewn tref y brechlyn ffliw. Daliodd $16$ ohonyn nhw'r ffliw. Pa ganran ddaliodd y ffliw?`, R`$800$ people in a town had the flu vaccine. $16$ of them caught flu. What percentage caught flu?`, [A("%", 2)], [S(R`$16 \div 800 \times 100$`), S(R`$= 2\%$`)]),
        T("(e)", 2, R`Mewn prawf cyffur, mae rhai cleifion yn cael plasebo. Beth yw plasebo, a pham mae'n cael ei ddefnyddio?`, R`In a drug trial, some patients get a placebo. What is a placebo, and why is it used?`, [W(R`Tabled ffug heb gyffur ynddi`, R`A fake tablet with no drug in it`), W(R`I weld a yw'r cyffur yn gweithio go iawn, o'i gymharu â dim triniaeth`, R`To see if the drug really works, compared with no treatment`)])] },
      { topic: "gb-division", q: [R`Mae'r cwestiwn hwn am gelloedd yn rhannu.`, R`This question is about cells dividing.`], p: [
        PK("(a)", 1, R`Pa fath o gellraniad sy'n gwneud sberm ac wyau?`, R`Which type of cell division makes sperm and eggs?`, [[R`Meiosis`, R`Meiosis`], [R`Mitosis`, R`Mitosis`], [R`Ymholltiad deuaidd`, R`Binary fission`], [R`Osmosis`, R`Osmosis`]], [0], [W(R`Meiosis`, R`Meiosis`)]),
        N("(b)", 1, R`Mae gan gelloedd corff ceffyl $64$ cromosom. Faint sydd mewn sberm ceffyl?`, R`Horse body cells have $64$ chromosomes. How many are in a horse sperm?`, [A("", 32)], [S(R`$64 \div 2 = 32$`)]),
        T("(c)", 2, R`Pam mae'n bwysig bod gan sberm ac wyau hanner nifer y cromosomau?`, R`Why is it important that sperm and eggs have half the number of chromosomes?`, [W(R`Pan maen nhw'n uno wrth ffrwythloni`, R`When they join at fertilisation`), W(R`Mae gan y sygot y nifer arferol eto ($46$ mewn bodau dynol)`, R`The zygote has the normal number again ($46$ in humans)`)]),
        T("(d)", 2, R`Mae croen yn tyfu'n ôl dros doriad. Pa fath o gellraniad sy'n digwydd? Pam mae'n rhaid i'r celloedd newydd fod yr un fath?`, R`Skin grows back over a cut. Which type of cell division happens? Why must the new cells be identical?`, [W(R`Mitosis`, R`Mitosis`), W(R`Fel eu bod yn gweithio fel y celloedd croen gwreiddiol`, R`So they work like the original skin cells`)]),
        T("(e)", 2, R`Beth yw canser?`, R`What is cancer?`, [W(R`Celloedd yn rhannu heb reolaeth`, R`Cells dividing without control`), W(R`Gan ffurfio lwmp / tiwmor`, R`Forming a lump / tumour`)])] },
      { topic: "gb-evol", q: [R`Mae disgyblion yn mesur taldra $40$ disgybl ym Mlwyddyn $11$.

| Taldra / cm | $140$–$149$ | $150$–$159$ | $160$–$169$ | $170$–$179$ | $180$–$189$ |
|---|---|---|---|---|---|
| Nifer | $3$ | $9$ | $15$ | $10$ | $3$ |`, R`Pupils measure the height of $40$ pupils in Year $11$.

| Height / cm | $140$–$149$ | $150$–$159$ | $160$–$169$ | $170$–$179$ | $180$–$189$ |
|---|---|---|---|---|---|
| Number | $3$ | $9$ | $15$ | $10$ | $3$ |`], p: [
        T("(a)", 1, R`Pa grŵp sydd â'r nifer mwyaf o ddisgyblion?`, R`Which group has the most pupils?`, [S(R`$160$–$169$ cm`)]),
        N("(b)", 2, R`Pa ganran o'r disgyblion sy'n $170$ cm neu'n dalach?`, R`What percentage of the pupils are $170$ cm or taller?`, [A("%", 32.5, 0.06)], [S(R`$10 + 3 = 13$`), S(R`$13 \div 40 \times 100 = 32.5\%$`)]),
        T("(c)", 2, R`Rhowch un ffactor genetig ac un ffactor amgylcheddol sy'n effeithio ar daldra.`, R`Give one genetic factor and one environmental factor that affect height.`, [W(R`Genetig: genynnau gan y rhieni`, R`Genetic: genes from the parents`), W(R`Amgylcheddol: deiet / iechyd / ymarfer`, R`Environmental: diet / health / exercise`)]),
        T("(d)", 2, R`Pam mae histogram yn addas ar gyfer y data hwn?`, R`Why is a histogram suitable for this data?`, [W(R`Mae taldra'n amrywiad di-dor`, R`Height is continuous variation`), W(R`Felly does dim bylchau rhwng y grwpiau`, R`So there are no gaps between the groups`)])] },
      { topic: "gb-nerve", q: [R`Mae'r tabl yn dangos glwcos gwaed dau berson ar ôl diod siwgr.

| Amser / munud | $0$ | $30$ | $60$ | $90$ | $120$ |
|---|---|---|---|---|---|
| Person A / mmol/L | $5$ | $8$ | $6$ | $5$ | $5$ |
| Person B / mmol/L | $6$ | $12$ | $14$ | $13$ | $12$ |`, R`The table shows two people's blood glucose after a sugary drink.

| Time / min | $0$ | $30$ | $60$ | $90$ | $120$ |
|---|---|---|---|---|---|
| Person A / mmol/L | $5$ | $8$ | $6$ | $5$ | $5$ |
| Person B / mmol/L | $6$ | $12$ | $14$ | $13$ | $12$ |`], p: [
        T("(a)", 1, R`Pam mae glwcos y gwaed yn codi ar ôl y ddiod?`, R`Why does blood glucose rise after the drink?`, [W(R`Mae'r siwgr yn cael ei amsugno i'r gwaed`, R`The sugar is absorbed into the blood`)]),
        T("(b)", 2, R`Pa berson sy'n debygol o fod â diabetes? Rhowch reswm o'r data.`, R`Which person is likely to have diabetes? Give a reason from the data.`, [S(R`B`), W(R`Mae ei glwcos yn aros yn uchel / dydy e ddim yn dod yn ôl i normal ar ôl $120$ munud`, R`Their glucose stays high / doesn't return to normal after $120$ minutes`)]),
        N("(c)", 1, R`Faint gododd glwcos Person A rhwng $0$ a $30$ munud?`, R`How much did Person A's glucose rise between $0$ and $30$ minutes?`, [A("mmol/L", 3)], [S(R`$8 - 5 = 3$`)]),
        T("(d)", 1, R`Pa hormon wnaeth ddod â glwcos Person A yn ôl i lawr?`, R`Which hormone brought Person A's glucose back down?`, [W(R`Inswlin`, R`Insulin`)]),
        T("(e)", 2, R`Rhowch ddwy ffordd gall rhywun leihau'r risg o gael diabetes math 2.`, R`Give two ways someone can reduce the risk of getting type 2 diabetes.`, [W(R`Bwyta deiet iach / llai o siwgr`, R`Eat a healthy diet / less sugar`), W(R`Ymarfer yn rheolaidd / cadw pwysau iach`, R`Exercise regularly / keep a healthy weight`)])] }
    ]
  });
})();
