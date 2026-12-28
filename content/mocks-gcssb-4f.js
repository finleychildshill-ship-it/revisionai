// The Sciences (Double Award) biology mock: Unit 4 (Continuity of Life), Foundation tier. 64 marks, 1 h 15 min.
// Original questions in WJEC style, not WJEC papers. No extended-response (QER) question. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gs4f-m1", gcse: true, subj: "scibio", unit: "gs4", mins: 75, kit: ["pen", "paper", "calc"], total: 64,
    t: ["Arholiad ffug: Uned 4, Haen Sylfaenol", "Mock exam: Unit 4, Foundation tier"],
    qs: [
      { topic: "gs4-biodiv", q: [R`Mae dosbarth yn amcangyfrif nifer y dant y llew ar gae.`, R`A class estimates the number of dandelions on a field.`], p: [
        N("(a)", 3, R`Maen nhw'n defnyddio $10$ cwadrad $1$ m² ac yn cyfrif $30$ dant y llew i gyd. Mae'r cae'n $500$ m². Amcangyfrifwch y nifer ar y cae.`, R`They use $10$ quadrats of $1$ m² and count $30$ dandelions in total. The field is $500$ m². Estimate the number on the field.`, [A("", 1500)], [W(R`Cymedr $= 30 \div 10 = 3$`, R`Mean $= 30 \div 10 = 3$`), W(R`$3$ fesul m²`, R`$3$ per m²`), S(R`$3 \times 500 = 1500$`)]),
        T("(b)", 1, R`Pam dylen nhw ddefnyddio mwy o gwadradau?`, R`Why should they use more quadrats?`, [W(R`I gael amcangyfrif mwy dibynadwy / cynrychioliadol`, R`To get a more reliable / representative estimate`)]),
        T("(c)", 2, R`Rhowch ddwy ffordd mae pobl yn lleihau bioamrywiaeth.`, R`Give two ways people reduce biodiversity.`, [W(R`Datgoedwigo / dinistrio cynefinoedd`, R`Deforestation / destroying habitats`), W(R`Llygredd / plaladdwyr / newid hinsawdd`, R`Pollution / pesticides / climate change`)]),
        PK("(d)", 1, R`Pa organeb sy'n dangos bod aer yn lân?`, R`Which organism shows that air is clean?`, [[R`Cennau prysglog`, R`Bushy lichens`], [R`Llyngyr llaid`, R`Sludge worms`], [R`Algâu`, R`Algae`], [R`Mosgitos`, R`Mosquitoes`]], [0], [W(R`Cennau prysglog`, R`Bushy lichens`)])] },

      { topic: "gs4-biodiv", q: [R`Mae carthion yn gollwng i afon.`, R`Sewage leaks into a river.`], p: [
        T("(a)", 1, R`Beth sy'n digwydd i nifer yr algâu yn yr afon?`, R`What happens to the number of algae in the river?`, [W(R`Mae'n cynyddu`, R`It increases`)]),
        T("(b)", 2, R`Mae lefel yr ocsigen yn y dŵr yn gostwng. Esboniwch pam.`, R`The oxygen level in the water falls. Explain why.`, [W(R`Mae bacteria'n dadelfennu'r carthion / planhigion marw`, R`Bacteria decompose the sewage / dead plants`), W(R`Mae'r bacteria'n defnyddio'r ocsigen i resbiradu`, R`The bacteria use the oxygen to respire`)]),
        T("(c)", 1, R`Pa anifail fyddai'n dal i fyw yn y dŵr llygredig?`, R`Which animal would still live in the polluted water?`, [W(R`Llyngyr llaid / larfau gwybed coch`, R`Sludge worms / bloodworms`)])] },

      { topic: "gs4-division", q: [R`Mae'r cwestiwn hwn am gellraniad.`, R`This question is about cell division.`], p: [
        T("(a)", 2, R`Cwblhewch: mae mitosis yn gwneud \_\_\_\_\_ gell sy'n union yr un fath; mae meiosis yn gwneud \_\_\_\_\_ cell sy'n wahanol.`, R`Complete: mitosis makes \_\_\_\_\_ identical cells; meiosis makes \_\_\_\_\_ different cells.`, [W(R`dwy`, R`two`), W(R`pedair`, R`four`)]),
        N("(b)", 1, R`Mae gan gell corff cath $38$ cromosom. Faint sydd mewn wy cath?`, R`A cat body cell has $38$ chromosomes. How many are in a cat egg?`, [A("", 19)], [S(R`$38 \div 2 = 19$`)]),
        T("(c)", 2, R`Rhowch ddau ddefnydd o fitosis yn y corff.`, R`Give two uses of mitosis in the body.`, [W(R`Twf`, R`Growth`), W(R`Atgyweirio / cymryd lle celloedd`, R`Repair / replacing cells`)]),
        T("(d)", 1, R`Ble mae bôn-gelloedd i'w cael mewn oedolion?`, R`Where are stem cells found in adults?`, [W(R`Mêr esgyrn`, R`Bone marrow`)])] },

      { topic: "gs4-dna", q: [R`Mae gwallt cyrliog ($C$) yn drechol dros wallt syth ($c$).`, R`Curly hair ($C$) is dominant over straight hair ($c$).`], p: [
        T("(a)", 2, R`Beth yw ffenoteip person $Cc$ a pherson $cc$?`, R`What is the phenotype of a $Cc$ person and a $cc$ person?`, [W(R`$Cc$: cyrliog`, R`$Cc$: curly`), W(R`$cc$: syth`, R`$cc$: straight`)]),
        T("(b)", 2, R`Mae rhiant $Cc$ yn cael plant gyda rhiant $cc$. Rhowch y genoteipiau posibl.`, R`A $Cc$ parent has children with a $cc$ parent. Give the possible genotypes.`, [W(R`$Cc$`, R`$Cc$`), W(R`$cc$`, R`$cc$`)]),
        N("(c)", 1, R`Beth yw'r tebygolrwydd, fel canran, y bydd gan y plentyn wallt syth?`, R`What is the probability, as a percentage, that the child will have straight hair?`, [A("%", 50)], [S(R`$50\%$`)]),
        PK("(d)", 1, R`Pa fas sy'n paru ag adenin?`, R`Which base pairs with adenine?`, [[R`Thymin`, R`Thymine`], [R`Gwanin`, R`Guanine`], [R`Cytosin`, R`Cytosine`], [R`Adenin`, R`Adenine`]], [0], [W(R`Thymin`, R`Thymine`)]),
        T("(e)", 1, R`Pa gromosomau rhyw sydd gan fenyw?`, R`Which sex chromosomes does a female have?`, [S(R`XX`)])] },

      { topic: "gs4-evol", q: [R`Mae'r cwestiwn hwn am amrywiad ac esblygiad.`, R`This question is about variation and evolution.`], p: [
        T("(a)", 2, R`Rhowch un enghraifft o amrywiad di-dor ac un o amrywiad amharhaus.`, R`Give one example of continuous variation and one of discontinuous variation.`, [W(R`Di-dor: taldra / màs / hyd troed`, R`Continuous: height / mass / foot length`), W(R`Amharhaus: grŵp gwaed / lliw llygaid / rholio tafod`, R`Discontinuous: blood group / eye colour / tongue rolling`)]),
        T("(b)", 3, R`Mae gan arth wen ffwr gwyn trwchus. Esboniwch sut gallai detholiad naturiol fod wedi arwain at hyn.`, R`A polar bear has thick white fur. Explain how natural selection could have led to this.`, [W(R`Roedd amrywiad yn y ffwr; roedd gan rai eirth ffwr golauach / trwchusach`, R`There was variation in the fur; some bears had lighter / thicker fur`), W(R`Roedd y rhain yn cuddio'n well / cadw'n gynhesach, felly roedden nhw'n goroesi ac yn atgenhedlu`, R`These hid better / kept warmer, so they survived and reproduced`), W(R`Fe wnaethon nhw basio'r alelau i'w cenawon`, R`They passed the alleles to their cubs`)]),
        T("(c)", 1, R`Beth yw ffosil?`, R`What is a fossil?`, [W(R`Olion organeb o amser maith yn ôl mewn craig`, R`The remains of an organism from long ago in rock`)]),
        T("(d)", 2, R`Mae bacteria wedi cael y genyn ar gyfer inswlin dynol. Pam mae hyn yn ddefnyddiol?`, R`Bacteria have been given the gene for human insulin. Why is this useful?`, [W(R`Mae'r bacteria'n gwneud llawer o inswlin`, R`The bacteria make lots of insulin`), W(R`Ar gyfer pobl â diabetes`, R`For people with diabetes`)])] },

      { topic: "gs4-control", q: [R`Mae'r cwestiwn hwn am y system nerfol a hormonau.`, R`This question is about the nervous system and hormones.`], p: [
        T("(a)", 3, R`Rhowch y rhain yn y drefn gywir ar gyfer atgyrch: effeithydd, derbynnydd, niwron synhwyraidd, niwron echddygol, niwron relái.`, R`Put these in the right order for a reflex: effector, receptor, sensory neurone, motor neurone, relay neurone.`, [W(R`derbynnydd, niwron synhwyraidd`, R`receptor, sensory neurone`), W(R`niwron relái`, R`relay neurone`), W(R`niwron echddygol, effeithydd`, R`motor neurone, effector`)]),
        PK("(b)", 1, R`Pa hormon sy'n gostwng glwcos yn y gwaed?`, R`Which hormone lowers blood glucose?`, [[R`Inswlin`, R`Insulin`], [R`Glwcagon`, R`Glucagon`], [R`Adrenalin`, R`Adrenaline`], [R`ADH`, R`ADH`]], [0], [W(R`Inswlin`, R`Insulin`)]),
        T("(c)", 2, R`Rhowch ddwy ffordd i gadw'n gynnes pan mae'r corff yn rhy oer.`, R`Give two ways of keeping warm when the body is too cold.`, [W(R`Crynu`, R`Shivering`), W(R`Llai o waed yn llifo ger y croen / blew'n codi`, R`Less blood flowing near the skin / hairs rising`)]),
        T("(d)", 1, R`Pa hormon planhigyn sy'n gwneud i gyffion dyfu tuag at olau?`, R`Which plant hormone makes shoots grow towards light?`, [W(R`Awcsin`, R`Auxin`)])] },

      { topic: "gs4-disease", q: [R`Mae'r cwestiwn hwn am glefydau.`, R`This question is about diseases.`], p: [
        T("(a)", 2, R`Rhowch ddwy ffordd mae'r corff yn atal pathogenau rhag mynd i mewn.`, R`Give two ways the body stops pathogens getting in.`, [W(R`Croen`, R`Skin`), W(R`Mwcws / asid y stumog / clotiau gwaed`, R`Mucus / stomach acid / blood clots`)]),
        T("(b)", 2, R`Beth mae celloedd gwyn y gwaed yn ei wneud i ymladd pathogenau?`, R`What do white blood cells do to fight pathogens?`, [W(R`Amlyncu pathogenau`, R`Engulf pathogens`), W(R`Gwneud gwrthgyrff / antitocsinau`, R`Make antibodies / antitoxins`)]),
        T("(c)", 2, R`Sut mae brechlyn yn helpu i'ch atal rhag mynd yn sâl?`, R`How does a vaccine help stop you becoming ill?`, [W(R`Mae'n cynnwys pathogen marw neu wan`, R`It contains a dead or weak pathogen`), W(R`Mae'r corff yn gwneud gwrthgyrff / celloedd cof, felly mae'n ymateb yn gyflym y tro nesaf`, R`The body makes antibodies / memory cells, so it responds quickly next time`)]),
        N("(d)", 2, R`Mewn ysgol o $600$ disgybl, cafodd $570$ y brechlyn. Pa ganran gafodd eu brechu?`, R`In a school of $600$ pupils, $570$ had the vaccine. What percentage were vaccinated?`, [A("%", 95)], [S(R`$570 \div 600 \times 100$`), S(R`$= 95\%$`)]),
        PK("(e)", 1, R`Pa fath o bathogen sy'n achosi annwyd?`, R`What type of pathogen causes a cold?`, [[R`Firws`, R`Virus`], [R`Bacteriwm`, R`Bacterium`], [R`Ffwng`, R`Fungus`], [R`Protoctist`, R`Protoctist`]], [0], [W(R`Firws`, R`Virus`)]),
        T("(f)", 1, R`Pam na fydd gwrthfiotigau'n gwella annwyd?`, R`Why won't antibiotics cure a cold?`, [W(R`Dim ond bacteria mae gwrthfiotigau'n eu lladd, nid firysau`, R`Antibiotics only kill bacteria, not viruses`)])] },
      { topic: "gs4-evol", q: [R`Mae disgyblion yn cofnodi grwpiau gwaed $50$ o bobl.

| Grŵp gwaed | O | A | B | AB |
|---|---|---|---|---|
| Nifer | $22$ | $20$ | $6$ | $2$ |`, R`Pupils record the blood groups of $50$ people.

| Blood group | O | A | B | AB |
|---|---|---|---|---|
| Number | $22$ | $20$ | $6$ | $2$ |`], p: [
        T("(a)", 1, R`Pa grŵp gwaed yw'r mwyaf cyffredin?`, R`Which blood group is the most common?`, [S(R`O`)]),
        N("(b)", 2, R`Pa ganran o'r bobl sydd â grŵp gwaed A?`, R`What percentage of the people have blood group A?`, [A("%", 40)], [S(R`$20 \div 50 \times 100$`), S(R`$= 40\%$`)]),
        T("(c)", 2, R`Pa fath o graff sydd orau ar gyfer y data hwn? Pam?`, R`Which type of graph is best for this data? Why?`, [W(R`Siart bar`, R`Bar chart`), W(R`Mae grŵp gwaed yn amrywiad amharhaus / categorïau ar wahân`, R`Blood group is discontinuous variation / separate categories`)]),
        T("(d)", 1, R`Beth sy'n achosi amrywiad mewn grŵp gwaed?`, R`What causes variation in blood group?`, [W(R`Genynnau yn unig`, R`Genes only`)])] },
      { topic: "gs4-control", q: [R`Mae Ceri yn gwneud prawf dal pren mesur bum gwaith: $14$, $12$, $13$, $10$ ac $11$ cm.`, R`Ceri does a ruler-drop test five times: $14$, $12$, $13$, $10$ and $11$ cm.`], p: [
        N("(a)", 2, R`Cyfrifwch y pellter cymedrig.`, R`Calculate the mean distance.`, [A("cm", 12)], [S(R`$14 + 12 + 13 + 10 + 11 = 60$`), S(R`$60 \div 5 = 12$ cm`)]),
        T("(b)", 1, R`Disgrifiwch y patrwm yn y canlyniadau.`, R`Describe the pattern in the results.`, [W(R`Mae'r pellter yn tueddu i ostwng / mae hi'n mynd yn gyflymach`, R`The distance tends to fall / she gets faster`)]),
        T("(c)", 2, R`Mae Ceri yn yfed diod egni gyda chaffein ac yn gwneud y prawf eto. Rhowch ddau beth y dylai hi eu cadw'r un fath.`, R`Ceri drinks an energy drink with caffeine and does the test again. Give two things she should keep the same.`, [W(R`Yr un llaw`, R`The same hand`), W(R`Yr un pren mesur / yr un person yn ei ollwng / yr un nifer o ymgeisiau`, R`The same ruler / the same person dropping it / the same number of attempts`)]),
        T("(d)", 1, R`Beth yw'r enw ar y bwlch rhwng dau niwron?`, R`What is the name of the gap between two neurones?`, [W(R`Synaps`, R`Synapse`)])] },
      { topic: "gs4-division", q: [R`Mae canser yn glefyd sy'n effeithio ar gelloedd.`, R`Cancer is a disease that affects cells.`], p: [
        T("(a)", 2, R`Beth sy'n digwydd i gelloedd mewn tiwmor?`, R`What happens to cells in a tumour?`, [W(R`Maen nhw'n rhannu heb reolaeth`, R`They divide without control`), W(R`Gan ffurfio lwmp`, R`Forming a lump`)]),
        T("(b)", 1, R`Rhowch un ffactor sy'n cynyddu'r risg o ganser.`, R`Give one factor that increases the risk of cancer.`, [W(R`Ysmygu / gormod o haul (UV) / alcohol / gordewdra`, R`Smoking / too much sun (UV) / alcohol / obesity`)])] }
    ]
  });
})();
