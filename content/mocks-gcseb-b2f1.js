// GCSE Biology mock: Unit 2 (Variation, Homeostasis and Micro-organisms), Foundation tier, paper 1. Original questions in WJEC style, not WJEC papers.
// 80 marks, 1 h 45 min, calculator allowed. One 6-mark extended response (qer), marked by level. No grade boundaries. Welsh is a first draft.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const PK = (l, m, cy, en, o, c, ms) => ({ l, ty: "pick", m, q: [cy, en], o, c, ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const LV = (l3cy, l3en, l2cy, l2en, l1cy, l1en) => [[R`**Lefel 3 (5–6 marc):** ` + l3cy, R`**Level 3 (5–6 marks):** ` + l3en], [R`**Lefel 2 (3–4 marc):** ` + l2cy, R`**Level 2 (3–4 marks):** ` + l2en], [R`**Lefel 1 (1–2 marc):** ` + l1cy, R`**Level 1 (1–2 marks):** ` + l1en], [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]];
  (window.MOCKS = window.MOCKS || []).push({
    id: "gb2f-m1", gcse: true, subj: "biology", unit: "gb2", mins: 105, kit: ["pen", "paper", "calc"], total: 80, qerAt: "8",
    t: ["Arholiad ffug 1: Uned 2, Haen Sylfaenol", "Mock exam 1: Unit 2, Foundation tier"],
    qs: [
      { topic: "gb-classify", q: [R`Mae'r cwestiwn hwn am ddosbarthu anifeiliaid.`, R`This question is about classifying animals.`], p: [
        T("(a)", 3, R`Defnyddiwch yr allwedd.

$1$. Oes ganddo goesau? Oes: ewch i $2$. Nac oes: mwydyn.
$2$. Oes ganddo $8$ coes? Oes: corryn. Nac oes: ewch i $3$.
$3$. Oes ganddo adenydd? Oes: gwenynen. Nac oes: morgrugyn.

(i) Enwch yr anifail sydd â $6$ choes ac adenydd. (ii) Enwch yr anifail sydd â choesau, dim adenydd, ac sydd ddim yn gorryn. (iii) Ym mha grŵp mae gwenyn a morgrug?`, R`Use the key.

$1$. Does it have legs? Yes: go to $2$. No: worm.
$2$. Does it have $8$ legs? Yes: spider. No: go to $3$.
$3$. Does it have wings? Yes: bee. No: ant.

(i) Name the animal with $6$ legs and wings. (ii) Name the animal that has legs, no wings, and is not a spider. (iii) Which group are bees and ants in?`, [W(R`Gwenynen`, R`Bee`), W(R`Morgrugyn`, R`Ant`), W(R`Pryfed`, R`Insects`)]),
        PK("(b)", 1, R`Pa ddau nodwedd sydd gan bob arthropod?`, R`Which two features do all arthropods have?`, [[R`Coesau cymalog a sgerbwd allanol`, R`Jointed legs and an exoskeleton`], [R`Plu ac adenydd`, R`Feathers and wings`], [R`Asgwrn cefn a ffwr`, R`A backbone and fur`], [R`Cragen a thentaclau`, R`A shell and tentacles`]], [0], [W(R`Coesau cymalog a sgerbwd allanol`, R`Jointed legs and an exoskeleton`)]),
        T("(c)", 2, R`Beth yw rhywogaeth?`, R`What is a species?`, [W(R`Grŵp o organebau sy'n gallu bridio gyda'i gilydd`, R`A group of organisms that can breed together`), W(R`I gynhyrchu epil ffrwythlon`, R`To produce fertile offspring`)]),
        T("(d)", 2, R`Rhowch ddau beth sy'n bygwth bioamrywiaeth.`, R`Give two things that threaten biodiversity.`, [W(R`Colli cynefinoedd / datgoedwigo`, R`Habitat loss / deforestation`), W(R`Llygredd / newid hinsawdd / rhywogaethau goresgynnol`, R`Pollution / climate change / invasive species`)])] },

      { topic: "gb-division", q: [R`Mae'r cwestiwn hwn am gellraniad.`, R`This question is about cell division.`], p: [
        PK("(a)", 1, R`Pa fath o gellraniad sy'n gwneud celloedd newydd i dyfu?`, R`Which type of cell division makes new cells for growth?`, [[R`Mitosis`, R`Mitosis`], [R`Meiosis`, R`Meiosis`], [R`Ffrwythloni`, R`Fertilisation`], [R`Osmosis`, R`Osmosis`]], [0], [W(R`Mitosis`, R`Mitosis`)]),
        N("(b)", 1, R`Mae gan gelloedd corff dynol $46$ cromosom. Faint sydd mewn wy?`, R`Human body cells have $46$ chromosomes. How many are in an egg?`, [A("", 23)], [S(R`$46 \div 2 = 23$`)]),
        T("(c)", 2, R`Rhowch ddau wahaniaeth rhwng y celloedd sy'n cael eu gwneud gan fitosis a meiosis.`, R`Give two differences between the cells made by mitosis and by meiosis.`, [W(R`Mitosis: $2$ gell; meiosis: $4$`, R`Mitosis: $2$ cells; meiosis: $4$`), W(R`Mitosis: union yr un fath; meiosis: gwahanol / hanner nifer y cromosomau`, R`Mitosis: identical; meiosis: different / half the number of chromosomes`)]),
        T("(d)", 2, R`Beth yw bôn-gell, a rhowch un ffordd mae bôn-gelloedd yn gallu helpu cleifion.`, R`What is a stem cell, and give one way stem cells can help patients.`, [W(R`Cell heb ei harbenigo sy'n gallu troi'n fathau eraill o gell`, R`An unspecialised cell that can become other types of cell`), W(R`Trin clefydau, e.e. lewcemia / cymryd lle celloedd sydd wedi'u difrodi`, R`Treat diseases, e.g. leukaemia / replace damaged cells`)]),
        N("(e)", 2, R`Mae cell yn rhannu'n ddwy bob awr. Gan ddechrau gydag un gell, faint fydd ar ôl $5$ awr?`, R`A cell divides into two every hour. Starting with one cell, how many will there be after $5$ hours?`, [A("", 32)], [S(R`$2^5$`), S(R`$= 32$`)])] },

      { topic: "gb-dna", q: [R`Mae'r cwestiwn hwn am DNA ac etifeddiad.`, R`This question is about DNA and inheritance.`], p: [
        PK("(a)", 1, R`Pa fas sy'n paru â chytosin (C) mewn DNA?`, R`Which base pairs with cytosine (C) in DNA?`, [[R`Gwanin (G)`, R`Guanine (G)`], [R`Adenin (A)`, R`Adenine (A)`], [R`Thymin (T)`, R`Thymine (T)`], [R`Cytosin (C)`, R`Cytosine (C)`]], [0], [W(R`Gwanin (G)`, R`Guanine (G)`)]),
        T("(b)", 1, R`Beth yw genyn?`, R`What is a gene?`, [W(R`Darn o DNA sy'n codio ar gyfer protein / nodwedd`, R`A section of DNA that codes for a protein / characteristic`)]),
        T("(c)", 3, R`Mae llygaid brown ($B$) yn drechol dros lygaid glas ($b$). Mae gan fam $Bb$ a thad $bb$. Cwblhewch sgwâr Punnett a rhowch y genoteipiau posibl.`, R`Brown eyes ($B$) are dominant over blue eyes ($b$). A mother is $Bb$ and a father is $bb$. Complete a Punnett square and give the possible genotypes.`, [W(R`Gametau'r fam: $B$, $b$; gametau'r tad: $b$, $b$`, R`Mother's gametes: $B$, $b$; father's gametes: $b$, $b$`), W(R`$Bb$, $Bb$`, R`$Bb$, $Bb$`), W(R`$bb$, $bb$`, R`$bb$, $bb$`)]),
        N("(d)", 1, R`Beth yw'r tebygolrwydd, fel canran, y bydd gan y plentyn lygaid glas?`, R`What is the probability, as a percentage, that the child will have blue eyes?`, [A("%", 50)], [S(R`$2$ o $4 = 50\%$`)]),
        T("(e)", 2, R`Esboniwch pam mae'r tebygolrwydd o gael bachgen bob amser yn $50\%$.`, R`Explain why the probability of having a boy is always $50\%$.`, [W(R`Mae gan y fam XX, felly mae pob wy'n cario X`, R`The mother is XX, so every egg carries X`), W(R`Mae gan y tad XY, felly mae hanner y sberm yn cario X a hanner yn cario Y`, R`The father is XY, so half the sperm carry X and half carry Y`)])] },

      { topic: "gb-evol", q: [R`Mae'r cwestiwn hwn am amrywiad.`, R`This question is about variation.`], p: [
        T("(a)", 2, R`Mae grŵp gwaed yn amrywiad amharhaus. Mae taldra'n amrywiad di-dor. Beth yw'r gwahaniaeth?`, R`Blood group is discontinuous variation. Height is continuous variation. What is the difference?`, [W(R`Amharhaus: grwpiau ar wahân / categorïau`, R`Discontinuous: separate groups / categories`), W(R`Di-dor: gall fod yn unrhyw werth o fewn amrediad`, R`Continuous: can be any value within a range`)]),
        T("(b)", 1, R`Beth sy'n achosi amrywiad mewn grŵp gwaed?`, R`What causes variation in blood group?`, [W(R`Genynnau'n unig`, R`Genes only`)]),
        N("(c)", 2, R`Mae $30$ disgybl mewn dosbarth. Mae gan $12$ ohonyn nhw grŵp gwaed O. Pa ganran sydd â grŵp gwaed O?`, R`There are $30$ pupils in a class. $12$ of them have blood group O. What percentage have blood group O?`, [A("%", 40)], [S(R`$12 \div 30 \times 100$`), S(R`$= 40\%$`)]),
        T("(d)", 1, R`Pwy ddatblygodd ddamcaniaeth esblygiad drwy ddetholiad naturiol?`, R`Who developed the theory of evolution by natural selection?`, [W(R`Charles Darwin (ac Alfred Russel Wallace)`, R`Charles Darwin (and Alfred Russel Wallace)`)]),
        T("(e)", 2, R`Rhowch ddau fath o dystiolaeth ar gyfer esblygiad.`, R`Give two types of evidence for evolution.`, [W(R`Ffosiliau`, R`Fossils`), W(R`Bacteria'n dod yn ymwrthol i wrthfiotigau / tebygrwydd DNA`, R`Bacteria becoming resistant to antibiotics / DNA similarities`)])] },

      { topic: "gb-nerve", q: [R`Mae Elin yn cyffwrdd â phlât poeth ac yn tynnu ei llaw i ffwrdd ar unwaith.`, R`Elin touches a hot plate and pulls her hand away at once.`], p: [
        T("(a)", 1, R`Beth yw'r enw ar ymateb cyflym, awtomatig fel hwn?`, R`What is the name for a fast, automatic response like this?`, [W(R`Atgyrch`, R`Reflex`)]),
        T("(b)", 3, R`Rhowch y rhain yn y drefn gywir: niwron echddygol, derbynnydd, cyhyr, niwron synhwyraidd, niwron relái.`, R`Put these in the right order: motor neurone, receptor, muscle, sensory neurone, relay neurone.`, [W(R`derbynnydd, niwron synhwyraidd`, R`receptor, sensory neurone`), W(R`niwron relái`, R`relay neurone`), W(R`niwron echddygol, cyhyr`, R`motor neurone, muscle`)]),
        T("(c)", 1, R`Pam mae atgyrchion yn ddefnyddiol?`, R`Why are reflexes useful?`, [W(R`Maen nhw'n gyflym ac yn amddiffyn y corff rhag niwed`, R`They are fast and protect the body from harm`)]),
        PK("(d)", 1, R`Pa organ sy'n gwneud inswlin?`, R`Which organ makes insulin?`, [[R`Pancreas`, R`Pancreas`], [R`Afu`, R`Liver`], [R`Aren`, R`Kidney`], [R`Calon`, R`Heart`]], [0], [W(R`Pancreas`, R`Pancreas`)]),
        T("(e)", 2, R`Beth mae inswlin yn ei wneud?`, R`What does insulin do?`, [W(R`Gostwng glwcos yn y gwaed`, R`Lowers blood glucose`), W(R`Drwy wneud i'r afu storio glwcos fel glycogen`, R`By making the liver store glucose as glycogen`)]),
        T("(f)", 2, R`Mae gan Elin ddiabetes math 1. Sut mae'n cael ei drin?`, R`Elin has type 1 diabetes. How is it treated?`, [W(R`Pigiadau inswlin`, R`Insulin injections`), W(R`Monitro glwcos y gwaed / rheoli deiet`, R`Monitoring blood glucose / controlling diet`)])] },

      { topic: "gb-kidney", q: [R`Mae'r cwestiwn hwn am yr arennau.`, R`This question is about the kidneys.`], p: [
        T("(a)", 2, R`Rhowch ddwy swyddogaeth yr arennau.`, R`Give two functions of the kidneys.`, [W(R`Tynnu wrea o'r gwaed`, R`Remove urea from the blood`), W(R`Rheoli faint o ddŵr / halwynau sydd yn y gwaed`, R`Control the amount of water / salts in the blood`)]),
        PK("(b)", 1, R`Ble mae troeth yn cael ei storio?`, R`Where is urine stored?`, [[R`Y bledren`, R`The bladder`], [R`Yr aren`, R`The kidney`], [R`Yr afu`, R`The liver`], [R`Y coluddyn`, R`The intestine`]], [0], [W(R`Y bledren`, R`The bladder`)]),
        T("(c)", 2, R`Ar ddiwrnod poeth, mae troeth person yn dywyll ac mae ychydig ohono. Esboniwch pam.`, R`On a hot day, a person's urine is dark and there is little of it. Explain why.`, [W(R`Maen nhw wedi colli dŵr drwy chwysu`, R`They have lost water by sweating`), W(R`Mae'r arennau'n adamsugno mwy o ddŵr (mwy o ADH)`, R`The kidneys reabsorb more water (more ADH)`)]),
        T("(d)", 2, R`Rhowch un fantais ac un anfantais trawsblaniad aren o'i gymharu â dialysis.`, R`Give one advantage and one disadvantage of a kidney transplant compared with dialysis.`, [W(R`Mantais: dim angen sesiynau dialysis / bywyd mwy normal`, R`Advantage: no dialysis sessions / more normal life`), W(R`Anfantais: risg o wrthod / angen cyffuriau am oes / angen rhoddwr`, R`Disadvantage: risk of rejection / drugs needed for life / need a donor`)])] },

      { topic: "gb-micro", q: [R`Mae disgyblion yn tyfu bacteria ar blât agar.`, R`Pupils grow bacteria on an agar plate.`], p: [
        T("(a)", 2, R`Pam maen nhw'n gwresogi'r ddolen frechu mewn fflam?`, R`Why do they heat the inoculating loop in a flame?`, [W(R`I'w sterileiddio`, R`To sterilise it`), W(R`I ladd microbau eraill fel nad ydyn nhw'n halogi'r plât`, R`To kill other microbes so they don't contaminate the plate`)]),
        T("(b)", 1, R`Pam mae ysgolion yn deori platiau ar $25\,°\mathrm{C}$ ac nid $37\,°\mathrm{C}$?`, R`Why do schools incubate plates at $25\,°\mathrm{C}$ and not $37\,°\mathrm{C}$?`, [W(R`I leihau'r risg o dyfu bacteria sy'n achosi clefydau mewn pobl`, R`To reduce the risk of growing bacteria that cause disease in humans`)]),
        N("(c)", 2, R`Mae bacteriwm yn rhannu bob $20$ munud. Gan ddechrau gydag un, faint fydd ar ôl $1$ awr?`, R`A bacterium divides every $20$ minutes. Starting with one, how many will there be after $1$ hour?`, [A("", 8)], [W(R`$3$ chenhedlaeth`, R`$3$ generations`), S(R`$2^3 = 8$`)]),
        T("(d)", 2, R`Rhowch ddau ddefnydd o ficro-organebau mewn bwyd neu feddygaeth.`, R`Give two uses of micro-organisms in food or medicine.`, [W(R`Burum i wneud bara / cwrw`, R`Yeast to make bread / beer`), W(R`Penisilin o ffwng / mycoprotein / inswlin o facteria`, R`Penicillin from a fungus / mycoprotein / insulin from bacteria`)])] },

      { topic: "gb-disease", q: [R`Mae pobl yn gallu dal clefydau gan bathogenau.`, R`People can catch diseases from pathogens.`], p: [
        { l: "", ty: "qer", m: 6, q: [R`Disgrifiwch sut mae'r corff yn amddiffyn ei hun rhag pathogenau, a sut mae brechlyn yn helpu i atal rhywun rhag mynd yn sâl.`, R`Describe how the body defends itself against pathogens, and how a vaccine helps stop someone becoming ill.`],
          ind: [[R`Croen yn rhwystr; mwcws a chilia yn y trwyn a'r ysgyfaint; asid yn y stumog`, R`Skin is a barrier; mucus and cilia in the nose and lungs; acid in the stomach`], [R`Platennau'n ceulo gwaed i selio clwyfau`, R`Platelets clot blood to seal wounds`], [R`Celloedd gwyn: ffagocytau'n amlyncu pathogenau`, R`White cells: phagocytes engulf pathogens`], [R`Lymffocytau'n gwneud gwrthgyrff (ac antitocsinau)`, R`Lymphocytes make antibodies (and antitoxins)`], [R`Brechlyn: pathogen marw neu wan`, R`Vaccine: a dead or weak pathogen`], [R`Mae'r corff yn gwneud gwrthgyrff a chelloedd cof, felly mae'n ymateb yn gyflym os yw'r pathogen go iawn yn dod`, R`The body makes antibodies and memory cells, so it responds quickly if the real pathogen comes`]],
          lv: LV(R`o leiaf ddau amddiffyniad cyntaf **a** rôl celloedd gwyn **a** sut mae brechlyn yn gweithio gyda chelloedd cof.`, R`at least two first-line defences **and** the role of white cells **and** how a vaccine works with memory cells.`, R`rhai amddiffyniadau a rhywfaint am frechlynnau, ond heb fanylder (e.e. heb gelloedd cof).`, R`some defences and something about vaccines, but without detail (e.g. no memory cells).`, R`un neu ddau bwynt, e.e. mae celloedd gwyn yn ymladd germau.`, R`one or two points, e.g. white cells fight germs.`) }] },

      { topic: "gb-disease", q: [R`Mae'r cwestiwn hwn am wrthfiotigau.`, R`This question is about antibiotics.`], p: [
        PK("(a)", 1, R`Pa fath o bathogen mae gwrthfiotigau'n ei ladd?`, R`Which type of pathogen do antibiotics kill?`, [[R`Bacteria`, R`Bacteria`], [R`Firysau`, R`Viruses`], [R`Pob pathogen`, R`All pathogens`], [R`Dim un`, R`None`]], [0], [W(R`Bacteria`, R`Bacteria`)]),
        T("(b)", 2, R`Pam dylai cleifion orffen cwrs gwrthfiotigau, hyd yn oed os ydyn nhw'n teimlo'n well?`, R`Why should patients finish a course of antibiotics, even if they feel better?`, [W(R`I ladd yr holl facteria`, R`To kill all the bacteria`), W(R`Fel nad yw bacteria ymwrthol yn goroesi ac yn lledaenu`, R`So resistant bacteria don't survive and spread`)]),
        T("(c)", 1, R`Rhowch enw un math o facteria sy'n gwrthsefyll llawer o wrthfiotigau.`, R`Name one type of bacteria that resists many antibiotics.`, [W(R`MRSA`, R`MRSA`)]),
        N("(d)", 2, R`Mae radiws ardal glir o amgylch disg gwrthfiotig yn $5$ mm. Cyfrifwch yr arwynebedd i'r rhif cyfan agosaf. [arwynebedd $= \pi r^2$]`, R`The radius of a clear zone around an antibiotic disc is $5$ mm. Calculate the area to the nearest whole number. [area $= \pi r^2$]`, [A("mm²", 79, 0.5)], [S(R`$\pi \times 5^2 = 78.5$`), S(R`$= 79$ mm²`)]),
        T("(e)", 1, R`Beth mae ardal glir fwy yn ei ddangos?`, R`What does a larger clear zone show?`, [W(R`Mae'r gwrthfiotig yn fwy effeithiol yn erbyn y bacteria`, R`The antibiotic is more effective against the bacteria`)])] },
      { topic: "gb-nerve", q: [R`Mae Owen yn gwneud prawf dal pren mesur i fesur ei amser ymateb. Mae'n cael tair ymgais: $16$ cm, $12$ cm ac $14$ cm.`, R`Owen does a ruler-drop test to measure his reaction time. He has three attempts: $16$ cm, $12$ cm and $14$ cm.`], p: [
        N("(a)", 2, R`Cyfrifwch y pellter cymedrig.`, R`Calculate the mean distance.`, [A("cm", 14)], [S(R`$16 + 12 + 14 = 42$`), S(R`$42 \div 3 = 14$ cm`)]),
        T("(b)", 1, R`Beth mae pellter llai yn ei ddangos?`, R`What does a smaller distance show?`, [W(R`Amser ymateb cyflymach`, R`A faster reaction time`)]),
        T("(c)", 2, R`Rhowch ddau beth y dylai Owen eu cadw'r un fath i wneud y prawf yn deg.`, R`Give two things Owen should keep the same to make the test fair.`, [W(R`Yr un llaw`, R`The same hand`), W(R`Yr un pren mesur / yr un uchder dechrau / yr un person yn gollwng`, R`The same ruler / the same starting height / the same person dropping`)]),
        T("(d)", 1, R`Pam mae Owen yn gwneud tair ymgais?`, R`Why does Owen do three attempts?`, [W(R`I gyfrifo cymedr / gwneud y canlyniad yn fwy dibynadwy`, R`To calculate a mean / make the result more reliable`)])] },
      { topic: "gb-micro", q: [R`Mae burum yn cael ei ddefnyddio i wneud bara.`, R`Yeast is used to make bread.`], p: [
        T("(a)", 2, R`Pa nwy mae'r burum yn ei gynhyrchu, a sut mae hyn yn helpu'r bara?`, R`Which gas does the yeast produce, and how does this help the bread?`, [W(R`Carbon deuocsid`, R`Carbon dioxide`), W(R`Mae'n gwneud swigod sy'n gwneud i'r toes godi`, R`It makes bubbles that make the dough rise`)]),
        T("(b)", 1, R`Pam mae'r toes yn cael ei gadw mewn lle cynnes?`, R`Why is the dough kept somewhere warm?`, [W(R`Mae ensymau'r burum yn gweithio'n gyflymach, felly mwy o nwy`, R`The yeast's enzymes work faster, so more gas`)]),
        T("(c)", 2, R`Pam mae'r burum yn marw yn y popty?`, R`Why does the yeast die in the oven?`, [W(R`Mae'r tymheredd uchel`, R`The high temperature`), W(R`Yn dadnatureiddio ei ensymau`, R`Denatures its enzymes`)])] }
    ]
  });
})();
