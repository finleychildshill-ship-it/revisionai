// WJEC GCSE Biology (Wales, 3400, legacy: Year 11 in 2026-27), Unit 2: Variation, Homeostasis and Micro-organisms.
// Written exam 1 h 45 min, 80 marks, Higher and Foundation tiers. Original questions in WJEC style. Welsh is a first draft.
(() => {
  const R = String.raw;
  const Qn = (id, m, q, a, h, s) => ({ id, m, q, a, h, s });
  const Qm = (id, m, q, o, h, s) => ({ id, m, q, o, k: 0, h, s });
  (window.UNITS = window.UNITS || []).push({
    id: "gb2", subj: "biology", gcse: true,
    cy: "Uned 2: Amrywiad, Homeostasis a Micro-organebau", en: "Unit 2: Variation, Homeostasis and Micro-organisms",
    short: { cy: "Uned 2", en: "Unit 2" },
    topics: [
      {
        id: "gb-classify", cy: "Dosbarthu a bioamrywiaeth", en: "Classification and biodiversity",
        n: [
          [R`**Dosbarthu:** grwpio organebau yn ôl nodweddion sy'n gyffredin, a fwyfwy yn ôl tystiolaeth DNA. Teyrnas $\to$ ffylwm $\to$ dosbarth $\to$ urdd $\to$ teulu $\to$ genws $\to$ rhywogaeth.`, R`**Classification:** grouping organisms by shared features, and increasingly by DNA evidence. Kingdom $\to$ phylum $\to$ class $\to$ order $\to$ family $\to$ genus $\to$ species.`],
          [R`**Rhywogaeth:** organebau sy'n gallu rhyngfridio i gynhyrchu epil **ffrwythlon**. **Enw binomaidd:** genws $+$ rhywogaeth, e.e. *Homo sapiens*. Mae'n osgoi dryswch rhwng enwau lleol.`, R`**Species:** organisms that can interbreed to produce **fertile** offspring. **Binomial name:** genus $+$ species, e.g. *Homo sapiens*. It avoids confusion between local names.`],
          [R`**Bioamrywiaeth:** amrywiaeth rhywogaethau mewn ardal. Mae'n cael ei bygwth gan golli cynefinoedd, llygredd, newid hinsawdd a rhywogaethau goresgynnol. **Cadwraeth:** gwarchodfeydd, bridio caeth, banciau hadau.`, R`**Biodiversity:** the variety of species in an area. It is threatened by habitat loss, pollution, climate change and invasive species. **Conservation:** reserves, captive breeding, seed banks.`],
          [R`**Allweddi:** mae allwedd ddeuol yn rhoi dau ddewis ym mhob cam i adnabod organeb. **Arthropodau:** coesau cymalog, sgerbwd allanol, e.e. pryfed (6 choes), corynnod (8 coes), cramenogion.`, R`**Keys:** a branching (dichotomous) key gives two choices at each step to identify an organism. **Arthropods:** jointed legs, exoskeleton, e.g. insects (6 legs), spiders (8 legs), crustaceans.`]
        ],
        q: [
          Qm("gbq-cf-1", 1, [R`Beth yw diffiniad rhywogaeth?`, R`What is the definition of a species?`], [[R`Organebau sy'n gallu rhyngfridio i gynhyrchu epil ffrwythlon`, R`Organisms that can interbreed to produce fertile offspring`], [R`Organebau sy'n edrych yr un fath`, R`Organisms that look the same`], [R`Organebau sy'n byw yn yr un lle`, R`Organisms that live in the same place`]], [R`Epil ffrwythlon.`, R`Fertile offspring.`], [[R`Mae mul yn anffrwythlon, felly mae ceffylau ac asynnod yn rhywogaethau gwahanol.`], [R`A mule is infertile, so horses and donkeys are different species.`]]),
          Qm("gbq-cf-2", 1, [R`Beth yw'r grŵp lleiaf yn y system ddosbarthu?`, R`What is the smallest group in the classification system?`], [[R`Rhywogaeth`, R`Species`], [R`Genws`, R`Genus`], [R`Teyrnas`, R`Kingdom`]], [R`Ar y gwaelod.`, R`At the bottom.`], [[R`Teyrnas yw'r mwyaf, rhywogaeth yw'r lleiaf.`], [R`Kingdom is the largest, species the smallest.`]]),
          Qm("gbq-cf-3", 2, [R`Pam mae enwau binomaidd yn ddefnyddiol?`, R`Why are binomial names useful?`], [[R`Maen nhw'n gyffredin i wyddonwyr ym mhob gwlad`, R`They are shared by scientists in every country`], [R`Maen nhw'n disgrifio lliw'r organeb`, R`They describe the organism's colour`], [R`Maen nhw'n fyrrach`, R`They are shorter`]], [R`Dryswch enwau lleol.`, R`Confusion of local names.`], [[R`Gall un anifail fod â llawer o enwau lleol, ond dim ond un enw binomaidd.`], [R`One animal may have many local names, but only one binomial name.`]]),
          Qm("gbq-cf-4", 1, [R`Mae gan anifail 8 coes a sgerbwd allanol. Beth yw e?`, R`An animal has 8 legs and an exoskeleton. What is it?`], [[R`Corryn (arachnid)`, R`A spider (arachnid)`], [R`Pryfyn`, R`An insect`], [R`Molwsg`, R`A mollusc`]], [R`Mae gan bryfed 6.`, R`Insects have 6.`], [[R`Mae gan arachnidau 8 coes.`], [R`Arachnids have 8 legs.`]]),
          Qm("gbq-cf-5", 2, [R`Sut mae DNA yn helpu dosbarthu?`, R`How does DNA help classification?`], [[R`Mae organebau sydd â DNA tebyg yn perthyn yn agos`, R`Organisms with similar DNA are closely related`], [R`Mae DNA yn dangos lliw`, R`DNA shows colour`], [R`Dim ond i fodau dynol mae DNA`, R`Only humans have DNA`]], [R`Tebygrwydd.`, R`Similarity.`], [[R`Mae cymharu dilyniannau DNA yn dangos pa mor agos mae rhywogaethau'n perthyn.`], [R`Comparing DNA sequences shows how closely species are related.`]]),
          Qm("gbq-cf-6", 2, [R`Pa un sy'n fygythiad i fioamrywiaeth?`, R`Which one is a threat to biodiversity?`], [[R`Colli cynefinoedd`, R`Habitat loss`], [R`Banciau hadau`, R`Seed banks`], [R`Gwarchodfeydd natur`, R`Nature reserves`]], [R`Mae'r lleill yn cadwraeth.`, R`The others are conservation.`], [[R`Mae colli cynefinoedd yn gyrru rhywogaethau i ddifodiant.`], [R`Habitat loss drives species to extinction.`]])
        ],
        c: [
          ["Rhywogaeth", "Species", "Yn gallu rhyngfridio i gynhyrchu epil ffrwythlon.", "Can interbreed to produce fertile offspring."],
          ["Enw binomaidd", "Binomial name", "Genws + rhywogaeth, e.e. Homo sapiens.", "Genus + species, e.g. Homo sapiens."],
          ["Bioamrywiaeth", "Biodiversity", "Amrywiaeth y rhywogaethau mewn ardal.", "The variety of species in an area."],
          ["Arthropod", "Arthropod", "Coesau cymalog a sgerbwd allanol.", "Jointed legs and an exoskeleton."],
          ["Allwedd ddeuol", "Dichotomous key", "Dau ddewis ym mhob cam i adnabod organeb.", "Two choices at each step to identify an organism."],
          ["Teyrnas", "Kingdom", "Y grŵp mwyaf wrth ddosbarthu.", "The largest group in classification."],
          ["Banc hadau", "Seed bank", "Storio hadau i warchod rhywogaethau planhigion.", "Storing seeds to protect plant species."],
          ["Bridio caeth", "Captive breeding", "Bridio anifeiliaid prin mewn sŵau i'w rhyddhau.", "Breeding rare animals in zoos for release."]
        ]
      },
      {
        id: "gb-division", cy: "Cellraniad a bôn-gelloedd", en: "Cell division and stem cells",
        n: [
          [R`**Mitosis:** un gellraniad sy'n gwneud **dwy** gell epil union yr un fath yn enetig, **diploid**. Ar gyfer twf, atgyweirio ac atgenhedlu anrhywiol. Mae'r cromosomau'n cael eu copïo yn gyntaf.`, R`**Mitosis:** one division making **two** genetically identical, **diploid** daughter cells. For growth, repair and asexual reproduction. The chromosomes are copied first.`],
          [R`**Meiosis:** dau gellraniad sy'n gwneud **pedair** gamet **haploid**, i gyd yn wahanol yn enetig. Mewn bodau dynol: celloedd corff $46$ cromosom ($23$ pâr); gametau $23$.`, R`**Meiosis:** two divisions making **four** genetically different, **haploid** gametes. In humans: body cells have $46$ chromosomes ($23$ pairs); gametes have $23$.`],
          [R`**Bôn-gelloedd:** celloedd heb eu harbenigo sy'n gallu troi'n sawl math o gell. **Embryonig:** yn gallu troi'n unrhyw gell. **Oedolyn** (e.e. mêr esgyrn): mathau cyfyngedig. **Planhigion:** meristemau yn y blaenau.`, R`**Stem cells:** unspecialised cells that can become many types of cell. **Embryonic:** can become any cell. **Adult** (e.g. bone marrow): limited types. **Plants:** meristems at the tips.`],
          [R`**Defnyddio bôn-gelloedd:** trin clefydau (e.e. lewcemia, diabetes efallai). **Materion moesegol:** dinistrio embryonau; risg o wrthod neu ganser. **Canser:** cellraniad heb ei reoli yn ffurfio tiwmor.`, R`**Using stem cells:** treating diseases (e.g. leukaemia, possibly diabetes). **Ethical issues:** destroying embryos; risk of rejection or cancer. **Cancer:** uncontrolled cell division forming a tumour.`]
        ],
        q: [
          Qm("gbq-dv-1", 1, [R`Faint o gelloedd epil sy'n cael eu gwneud mewn mitosis?`, R`How many daughter cells does mitosis make?`], [[R`$2$`, R`$2$`], [R`$4$`, R`$4$`], [R`$1$`, R`$1$`]], [R`Un rhaniad.`, R`One division.`], [[R`Dwy gell union yr un fath.`], [R`Two identical cells.`]]),
          Qn("gbq-dv-2", 1, [R`Mae gan gell corff ci $78$ cromosom. Faint sydd mewn gamet ci?`, R`A dog body cell has $78$ chromosomes. How many are in a dog gamete?`], [["", 39]], [R`Haploid.`, R`Haploid.`], [[R`$78 \div 2 = 39$`], [R`$78 \div 2 = 39$`]]),
          Qm("gbq-dv-3", 2, [R`Pam mae meiosis yn bwysig ar gyfer atgenhedlu rhywiol?`, R`Why is meiosis important for sexual reproduction?`], [[R`Mae'n haneru nifer y cromosomau, felly mae'r sygot yn ddiploid`, R`It halves the chromosome number, so the zygote is diploid`], [R`Mae'n gwneud celloedd union yr un fath`, R`It makes identical cells`], [R`Mae'n atgyweirio meinwe`, R`It repairs tissue`]], [R`Ffrwythloni.`, R`Fertilisation.`], [[R`$23 + 23 = 46$ yn y sygot.`], [R`$23 + 23 = 46$ in the zygote.`]]),
          Qm("gbq-dv-4", 1, [R`Ble mae bôn-gelloedd i'w cael mewn planhigion?`, R`Where are stem cells found in plants?`], [[R`Meristemau, ym mlaenau'r gwreiddiau a'r cyffion`, R`Meristems, at root and shoot tips`], [R`Yn y dail yn unig`, R`Only in the leaves`], [R`Yn y blodau yn unig`, R`Only in the flowers`]], [R`Lle mae tyfiant.`, R`Where growth happens.`], [[R`Mae meristemau'n gwneud celloedd newydd ar gyfer twf.`], [R`Meristems make new cells for growth.`]]),
          Qm("gbq-dv-5", 2, [R`Pam mae rhai pobl yn gwrthwynebu defnyddio bôn-gelloedd embryonig?`, R`Why do some people object to using embryonic stem cells?`], [[R`Mae'r embryo'n cael ei ddinistrio`, R`The embryo is destroyed`], [R`Maen nhw'n rhy ddrud`, R`They are too expensive`], [R`Dydyn nhw ddim yn gweithio`, R`They don't work`]], [R`Moeseg.`, R`Ethics.`], [[R`Mae rhai'n credu bod gan embryo hawl i fywyd.`], [R`Some believe an embryo has a right to life.`]]),
          Qm("gbq-dv-6", 2, [R`Beth sy'n achosi tiwmor?`, R`What causes a tumour?`], [[R`Cellraniad heb ei reoli`, R`Uncontrolled cell division`], [R`Bacteria`, R`Bacteria`], [R`Meiosis`, R`Meiosis`]], [R`Canser.`, R`Cancer.`], [[R`Mae celloedd yn rhannu drosodd a throsodd heb stopio.`], [R`Cells divide over and over without stopping.`]])
        ],
        c: [
          ["Mitosis", "Mitosis", "Dwy gell diploid union yr un fath; twf ac atgyweirio.", "Two identical diploid cells; growth and repair."],
          ["Meiosis", "Meiosis", "Pedair gamet haploid wahanol yn enetig.", "Four genetically different haploid gametes."],
          ["Diploid", "Diploid", "Dwy set o gromosomau (46 mewn bodau dynol).", "Two sets of chromosomes (46 in humans)."],
          ["Haploid", "Haploid", "Un set o gromosomau (23 mewn bodau dynol).", "One set of chromosomes (23 in humans)."],
          ["Bôn-gell", "Stem cell", "Cell heb ei harbenigo sy'n gallu troi'n gelloedd eraill.", "An unspecialised cell that can become other cells."],
          ["Meristem", "Meristem", "Meinwe bôn-gelloedd mewn planhigion.", "Stem cell tissue in plants."],
          ["Gamet", "Gamete", "Cell ryw: sberm neu wy.", "Sex cell: sperm or egg."],
          ["Tiwmor", "Tumour", "Màs o gelloedd yn rhannu heb reolaeth.", "A mass of cells dividing without control."]
        ]
      },
      {
        id: "gb-dna", cy: "DNA ac etifeddiad", en: "DNA and inheritance",
        n: [
          [R`**DNA:** helics dwbl wedi'i wneud o niwcleotidau. Pedwar bas: A, T, C, G. **Paru basau:** A gyda T, C gyda G. **Genyn:** darn o DNA sy'n codio ar gyfer protein; mae tri bas yn codio un asid amino.`, R`**DNA:** a double helix made of nucleotides. Four bases: A, T, C, G. **Base pairing:** A with T, C with G. **Gene:** a section of DNA that codes for a protein; three bases code for one amino acid.`],
          [R`**Termau:** **alelau** (ffurfiau gwahanol genyn), **trechol** (dangos gydag un copi), **enciliol** (angen dau gopi), **homosygaidd** (dau alel yr un fath), **heterosygaidd** (dau wahanol), **genoteip** (alelau) a **ffenoteip** (nodwedd).`, R`**Terms:** **alleles** (different forms of a gene), **dominant** (shows with one copy), **recessive** (needs two copies), **homozygous** (two alleles the same), **heterozygous** (two different), **genotype** (alleles) and **phenotype** (characteristic).`],
          [R`**Croes monohybrid:** defnyddiwch sgwâr Punnett. Mae $Bb \times Bb$ yn rhoi $BB : Bb : bb = 1 : 2 : 1$, felly cymhareb ffenoteip $3 : 1$. **Rhyw:** XX benyw, XY gwryw; tebygolrwydd $\tfrac12$ bachgen.`, R`**Monohybrid cross:** use a Punnett square. $Bb \times Bb$ gives $BB : Bb : bb = 1 : 2 : 1$, so a phenotype ratio of $3 : 1$. **Sex:** XX female, XY male; probability $\tfrac12$ of a boy.`],
          [R`**Clefydau genetig:** ffibrosis cystig (enciliol). **Mwtaniad:** newid yn nilyniant y basau; gall newid y protein. **Coed achau:** dangos sut mae nodwedd yn cael ei hetifeddu drwy deulu.`, R`**Genetic diseases:** cystic fibrosis (recessive). **Mutation:** a change in the base sequence; it can change the protein. **Pedigree charts:** show how a feature is inherited through a family.`]
        ],
        q: [
          Qm("gbq-dn-1", 1, [R`Pa fas sy'n paru ag adenin (A)?`, R`Which base pairs with adenine (A)?`], [[R`Thymin (T)`, R`Thymine (T)`], [R`Cytosin (C)`, R`Cytosine (C)`], [R`Gwanin (G)`, R`Guanine (G)`]], [R`A–T, C–G.`, R`A–T, C–G.`], [[R`Mae A bob amser yn paru â T.`], [R`A always pairs with T.`]]),
          Qn("gbq-dn-2", 2, [R`Mae dau riant heterosygaidd ($Ff$) yn cael plentyn. Ffibrosis cystig yw $ff$. Beth yw'r tebygolrwydd, fel canran, bod gan y plentyn ffibrosis cystig?`, R`Two heterozygous parents ($Ff$) have a child. Cystic fibrosis is $ff$. What is the probability, as a percentage, that the child has cystic fibrosis?`], [["%", 25]], [R`Sgwâr Punnett.`, R`Punnett square.`], [[R`$FF$, $Ff$, $Ff$, $ff$: $1$ o $4$`, R`$25\%$`], [R`$FF$, $Ff$, $Ff$, $ff$: $1$ in $4$`, R`$25\%$`]]),
          Qm("gbq-dn-3", 1, [R`Beth yw ystyr heterosygaidd?`, R`What does heterozygous mean?`], [[R`Dau alel gwahanol`, R`Two different alleles`], [R`Dau alel yr un fath`, R`Two identical alleles`], [R`Un cromosom`, R`One chromosome`]], [R`Hetero $=$ gwahanol.`, R`Hetero $=$ different.`], [[R`E.e. $Bb$.`], [R`E.g. $Bb$.`]]),
          Qn("gbq-dn-4", 2, [R`Mae genyn yn $360$ bas o hyd. Faint o asidau amino mae'n codio ar eu cyfer?`, R`A gene is $360$ bases long. How many amino acids does it code for?`], [["", 120]], [R`Tri bas fesul asid amino.`, R`Three bases per amino acid.`], [[R`$360 \div 3 = 120$`], [R`$360 \div 3 = 120$`]]),
          Qm("gbq-dn-5", 2, [R`Mae $Bb \times bb$. Beth yw'r gymhareb ffenoteip disgwyliedig?`, R`$Bb \times bb$. What is the expected phenotype ratio?`], [[R`$1 : 1$`, R`$1 : 1$`], [R`$3 : 1$`, R`$3 : 1$`], [R`$1 : 2 : 1$`, R`$1 : 2 : 1$`]], [R`Hanner $Bb$, hanner $bb$.`, R`Half $Bb$, half $bb$.`], [[R`$Bb$, $Bb$, $bb$, $bb$: $1 : 1$`], [R`$Bb$, $Bb$, $bb$, $bb$: $1 : 1$`]]),
          Qm("gbq-dn-6", 2, [R`Sut gall mwtaniad newid protein?`, R`How can a mutation change a protein?`], [[R`Mae'n newid dilyniant y basau, felly gall newid trefn yr asidau amino`, R`It changes the base sequence, so it can change the order of amino acids`], [R`Mae'n ychwanegu cromosom`, R`It adds a chromosome`], [R`Mae'n lladd y gell bob tro`, R`It always kills the cell`]], [R`Côd tripled.`, R`Triplet code.`], [[R`Gall siâp y protein newid, ac felly ei swyddogaeth.`], [R`The protein's shape may change, and so its function.`]])
        ],
        c: [
          ["Genyn", "Gene", "Darn o DNA sy'n codio ar gyfer protein.", "A section of DNA that codes for a protein."],
          ["Alel", "Allele", "Ffurf wahanol ar enyn.", "A different form of a gene."],
          ["Trechol", "Dominant", "Alel sy'n dangos gydag un copi.", "An allele that shows with one copy."],
          ["Enciliol", "Recessive", "Alel sy'n dangos gyda dau gopi yn unig.", "An allele that shows only with two copies."],
          ["Genoteip", "Genotype", "Yr alelau sydd gan organeb, e.e. Bb.", "The alleles an organism has, e.g. Bb."],
          ["Ffenoteip", "Phenotype", "Y nodwedd sy'n cael ei dangos.", "The characteristic that is shown."],
          ["Homosygaidd", "Homozygous", "Dau alel yr un fath, e.e. BB neu bb.", "Two identical alleles, e.g. BB or bb."],
          ["Mwtaniad", "Mutation", "Newid yn nilyniant basau DNA.", "A change in the DNA base sequence."]
        ]
      },
      {
        id: "gb-evol", cy: "Amrywiad, esblygiad a pheirianneg enetig", en: "Variation, evolution and genetic engineering",
        n: [
          [R`**Amrywiad:** **di-dor** (gwerthoedd ar raddfa, e.e. taldra; genynnau ac amgylchedd) neu **amharhaus** (categorïau, e.e. grŵp gwaed; genynnau yn unig). Mae mwtaniadau ac atgenhedlu rhywiol yn creu amrywiad genetig.`, R`**Variation:** **continuous** (values on a scale, e.g. height; genes and environment) or **discontinuous** (categories, e.g. blood group; genes only). Mutations and sexual reproduction create genetic variation.`],
          [R`**Detholiad naturiol:** amrywiad yn y boblogaeth $\to$ cystadleuaeth $\to$ y rhai sydd wedi'u haddasu orau'n goroesi ac yn atgenhedlu $\to$ maen nhw'n trosglwyddo eu halelau $\to$ dros genedlaethau, mae'r alelau hynny'n dod yn fwy cyffredin.`, R`**Natural selection:** variation in the population $\to$ competition $\to$ the best adapted survive and reproduce $\to$ they pass on their alleles $\to$ over generations, those alleles become more common.`],
          [R`**Tystiolaeth:** ffosiliau, bacteria'n datblygu ymwrthedd i wrthfiotigau, tebygrwydd DNA. **Difodiant:** pan na all rhywogaeth addasu i newid (ysglyfaethwyr newydd, clefydau, newid hinsawdd).`, R`**Evidence:** fossils, bacteria developing resistance to antibiotics, DNA similarities. **Extinction:** when a species can't adapt to change (new predators, diseases, climate change).`],
          [R`**Peirianneg enetig:** torri genyn allan ag ensym cyfyngu, ei uno â phlasmid â ligas, a'i roi mewn bacteria (e.e. i wneud inswlin). **Cnydau GM:** gwrthsefyll plâu, mwy o faeth. **Proffilio genetig:** cymharu darnau DNA ar gyfer fforensig a thadolaeth.`, R`**Genetic engineering:** cut a gene out with a restriction enzyme, join it into a plasmid with ligase, and put it into bacteria (e.g. to make insulin). **GM crops:** pest resistance, more nutrition. **Genetic profiling:** comparing DNA fragments for forensics and paternity.`]
        ],
        q: [
          Qm("gbq-ev-1", 1, [R`Pa un yw amrywiad amharhaus?`, R`Which one is discontinuous variation?`], [[R`Grŵp gwaed`, R`Blood group`], [R`Taldra`, R`Height`], [R`Màs`, R`Mass`]], [R`Categorïau.`, R`Categories.`], [[R`Mae grŵp gwaed yn A, B, AB neu O: dim gwerthoedd rhyngddyn nhw.`], [R`Blood group is A, B, AB or O: no values in between.`]]),
          Qm("gbq-ev-2", 2, [R`Sut mae bacteria'n datblygu ymwrthedd i wrthfiotig?`, R`How do bacteria develop resistance to an antibiotic?`], [[R`Mae mwtaniad yn rhoi ymwrthedd; mae'r bacteria hynny'n goroesi ac yn lluosi`, R`A mutation gives resistance; those bacteria survive and multiply`], [R`Mae'r gwrthfiotig yn eu dysgu`, R`The antibiotic teaches them`], [R`Maen nhw'n bwyta'r gwrthfiotig`, R`They eat the antibiotic`]], [R`Detholiad naturiol.`, R`Natural selection.`], [[R`Mae'r gwrthfiotig yn lladd y lleill, felly mae'r rhai ymwrthol yn cymryd drosodd.`], [R`The antibiotic kills the others, so the resistant ones take over.`]]),
          Qm("gbq-ev-3", 2, [R`Pa ensym sy'n torri genyn allan o DNA?`, R`Which enzyme cuts a gene out of DNA?`], [[R`Ensym cyfyngu`, R`Restriction enzyme`], [R`Ligas`, R`Ligase`], [R`Amylas`, R`Amylase`]], [R`Siswrn moleciwlaidd.`, R`Molecular scissors.`], [[R`Mae ensymau cyfyngu'n torri DNA mewn dilyniannau penodol.`], [R`Restriction enzymes cut DNA at specific sequences.`]]),
          Qm("gbq-ev-4", 2, [R`Beth yw un pryder am gnydau GM?`, R`What is one concern about GM crops?`], [[R`Gallai genynnau ledaenu i blanhigion gwyllt`, R`Genes could spread to wild plants`], [R`Maen nhw'n tyfu'n arafach bob tro`, R`They always grow more slowly`], [R`Dydyn nhw ddim yn cynnwys DNA`, R`They contain no DNA`]], [R`Effeithiau amgylcheddol.`, R`Environmental effects.`], [[R`Mae rhai'n poeni am effaith ar fioamrywiaeth ac ar iechyd.`], [R`Some worry about effects on biodiversity and on health.`]]),
          Qm("gbq-ev-5", 1, [R`Beth yw un math o dystiolaeth ar gyfer esblygiad?`, R`What is one type of evidence for evolution?`], [[R`Ffosiliau`, R`Fossils`], [R`Tywydd`, R`Weather`], [R`Ensymau treulio`, R`Digestive enzymes`]], [R`Olion hen organebau.`, R`Remains of old organisms.`], [[R`Mae ffosiliau'n dangos sut mae organebau wedi newid dros amser.`], [R`Fossils show how organisms have changed over time.`]]),
          Qm("gbq-ev-6", 2, [R`Pam mae proffilio genetig yn ddefnyddiol mewn achos llys?`, R`Why is genetic profiling useful in a court case?`], [[R`Mae DNA pob person (heblaw efeilliaid unfath) yn unigryw`, R`Every person's DNA (except identical twins) is unique`], [R`Mae'n dangos grŵp gwaed yn unig`, R`It only shows blood group`], [R`Mae'n newid dros amser`, R`It changes over time`]], [R`Unigryw.`, R`Unique.`], [[R`Gall gwaed neu wallt ar leoliad trosedd gael ei gymharu â DNA y sawl a amheuir.`], [R`Blood or hair at a crime scene can be compared with a suspect's DNA.`]])
        ],
        c: [
          ["Amrywiad di-dor", "Continuous variation", "Gwerthoedd ar raddfa, e.e. taldra.", "Values on a scale, e.g. height."],
          ["Amrywiad amharhaus", "Discontinuous variation", "Categorïau, e.e. grŵp gwaed.", "Categories, e.g. blood group."],
          ["Detholiad naturiol", "Natural selection", "Y rhai wedi'u haddasu orau'n goroesi ac yn trosglwyddo alelau.", "The best adapted survive and pass on alleles."],
          ["Difodiant", "Extinction", "Pan nad oes unrhyw unigolion o rywogaeth ar ôl.", "When no individuals of a species remain."],
          ["Ensym cyfyngu", "Restriction enzyme", "Torri DNA mewn dilyniant penodol.", "Cuts DNA at a specific sequence."],
          ["Ligas", "Ligase", "Uno darnau o DNA.", "Joins pieces of DNA."],
          ["Plasmid", "Plasmid", "Dolen fach o DNA mewn bacteria; fector.", "A small loop of DNA in bacteria; a vector."],
          ["Proffilio genetig", "Genetic profiling", "Cymharu patrymau DNA ar gyfer adnabod.", "Comparing DNA patterns for identification."]
        ]
      },
      {
        id: "gb-nerve", cy: "Ymateb a rheoli", en: "Response and regulation",
        n: [
          [R`**System nerfol:** derbynnydd $\to$ niwron synhwyraidd $\to$ CNS (ymennydd a madruddyn y cefn) $\to$ niwron echddygol $\to$ effeithydd (cyhyr neu chwarren). **Synaps:** bwlch rhwng niwronau; mae niwrodrosglwyddydd yn tryledu ar ei draws.`, R`**Nervous system:** receptor $\to$ sensory neurone $\to$ CNS (brain and spinal cord) $\to$ motor neurone $\to$ effector (muscle or gland). **Synapse:** a gap between neurones; a neurotransmitter diffuses across it.`],
          [R`**Atgyrch:** ymateb cyflym, awtomatig sy'n osgoi'r ymennydd, drwy **niwron relái** ym madruddyn y cefn. Mae'n diogelu'r corff (e.e. tynnu llaw oddi wrth wres).`, R`**Reflex:** a fast, automatic response that bypasses the brain, via a **relay neurone** in the spinal cord. It protects the body (e.g. pulling a hand away from heat).`],
          [R`**Glwcos yn y gwaed:** os yw'n rhy uchel, mae'r pancreas yn rhyddhau **inswlin** (glwcos $\to$ glycogen yn yr afu). Os yw'n rhy isel, mae'n rhyddhau **glwcagon** (glycogen $\to$ glwcos). **Diabetes math 1:** dim inswlin; pigiadau. **Math 2:** celloedd yn ymateb yn llai; deiet ac ymarfer.`, R`**Blood glucose:** if too high, the pancreas releases **insulin** (glucose $\to$ glycogen in the liver). If too low, it releases **glucagon** (glycogen $\to$ glucose). **Type 1 diabetes:** no insulin; injections. **Type 2:** cells respond less; diet and exercise.`],
          [R`**Tymheredd y corff:** rhy boeth $\to$ chwysu, **fasoymlediad** (mwy o waed ger y croen). Rhy oer $\to$ crynu, **fasogyfyngiad**, blew'n codi. **Planhigion:** awcsinau sy'n rheoli **ffototropedd** (tuag at olau) a **geotropedd**.`, R`**Body temperature:** too hot $\to$ sweating, **vasodilation** (more blood near the skin). Too cold $\to$ shivering, **vasoconstriction**, hairs rise. **Plants:** auxins control **phototropism** (towards light) and **geotropism**.`]
        ],
        q: [
          Qm("gbq-nv-1", 1, [R`Beth sy'n cludo ysgogiadau o'r derbynnydd i'r CNS?`, R`What carries impulses from the receptor to the CNS?`], [[R`Niwron synhwyraidd`, R`Sensory neurone`], [R`Niwron echddygol`, R`Motor neurone`], [R`Effeithydd`, R`Effector`]], [R`Synhwyro.`, R`Sensing.`], [[R`Mae'r niwron synhwyraidd yn cludo ysgogiadau i mewn.`], [R`The sensory neurone carries impulses in.`]]),
          Qm("gbq-nv-2", 2, [R`Pam mae atgyrchion yn gyflym?`, R`Why are reflexes fast?`], [[R`Dydyn nhw ddim yn mynd drwy ran ymwybodol yr ymennydd`, R`They don't go through the conscious part of the brain`], [R`Mae niwronau atgyrch yn hirach`, R`Reflex neurones are longer`], [R`Does dim synapsau`, R`There are no synapses`]], [R`Llwybr byr.`, R`A short pathway.`], [[R`Mae'r ysgogiad yn mynd drwy fadruddyn y cefn yn syth i'r effeithydd.`], [R`The impulse goes through the spinal cord straight to the effector.`]]),
          Qm("gbq-nv-3", 1, [R`Pa hormon sy'n gostwng glwcos yn y gwaed?`, R`Which hormone lowers blood glucose?`], [[R`Inswlin`, R`Insulin`], [R`Glwcagon`, R`Glucagon`], [R`Adrenalin`, R`Adrenaline`]], [R`O'r pancreas.`, R`From the pancreas.`], [[R`Mae inswlin yn troi glwcos yn glycogen.`], [R`Insulin turns glucose into glycogen.`]]),
          Qm("gbq-nv-4", 2, [R`Beth sy'n digwydd i bibellau gwaed yn y croen pan mae'r corff yn rhy boeth?`, R`What happens to blood vessels in the skin when the body is too hot?`], [[R`Maen nhw'n lledu (fasoymlediad) i golli mwy o wres`, R`They widen (vasodilation) to lose more heat`], [R`Maen nhw'n culhau`, R`They narrow`], [R`Dim newid`, R`No change`]], [R`Mwy o waed ger yr arwyneb.`, R`More blood near the surface.`], [[R`Mae mwy o wres yn cael ei belydru o'r croen.`], [R`More heat is radiated from the skin.`]]),
          Qm("gbq-nv-5", 2, [R`Pam mae cyffyn planhigyn yn plygu tuag at olau?`, R`Why does a plant shoot bend towards light?`], [[R`Mae awcsin yn casglu ar yr ochr gysgodol, gan wneud i'r celloedd hynny ymestyn mwy`, R`Auxin collects on the shaded side, making those cells elongate more`], [R`Mae'r golau'n tynnu'r cyffyn`, R`The light pulls the shoot`], [R`Mae celloedd yn marw ar yr ochr olau`, R`Cells die on the light side`]], [R`Ffototropedd.`, R`Phototropism.`], [[R`Mae'r ochr gysgodol yn tyfu'n gynt, felly mae'r cyffyn yn plygu at y golau.`], [R`The shaded side grows faster, so the shoot bends towards the light.`]]),
          Qm("gbq-nv-6", 2, [R`Sut mae diabetes math 1 fel arfer yn cael ei drin?`, R`How is type 1 diabetes usually treated?`], [[R`Pigiadau inswlin`, R`Insulin injections`], [R`Gwrthfiotigau`, R`Antibiotics`], [R`Deiet heb brotein`, R`A protein-free diet`]], [R`Dydy'r pancreas ddim yn gwneud inswlin.`, R`The pancreas doesn't make insulin.`], [[R`Mae pobl â diabetes math 1 yn chwistrellu inswlin.`], [R`People with type 1 diabetes inject insulin.`]])
        ],
        c: [
          ["Derbynnydd", "Receptor", "Yn canfod ysgogiad.", "Detects a stimulus."],
          ["Effeithydd", "Effector", "Cyhyr neu chwarren sy'n ymateb.", "A muscle or gland that responds."],
          ["Synaps", "Synapse", "Bwlch rhwng niwronau; niwrodrosglwyddydd yn tryledu.", "Gap between neurones; neurotransmitter diffuses."],
          ["Atgyrch", "Reflex", "Ymateb cyflym, awtomatig, drwy niwron relái.", "A fast, automatic response via a relay neurone."],
          ["Inswlin", "Insulin", "Gostwng glwcos yn y gwaed; glwcos → glycogen.", "Lowers blood glucose; glucose → glycogen."],
          ["Glwcagon", "Glucagon", "Codi glwcos yn y gwaed; glycogen → glwcos.", "Raises blood glucose; glycogen → glucose."],
          ["Fasoymlediad", "Vasodilation", "Pibellau'r croen yn lledu i golli gwres.", "Skin vessels widen to lose heat."],
          ["Awcsin", "Auxin", "Hormon planhigyn sy'n rheoli twf tuag at olau.", "Plant hormone controlling growth towards light."]
        ]
      },
      {
        id: "gb-kidney", cy: "Arennau a homeostasis", en: "Kidneys and homeostasis",
        n: [
          [R`**Homeostasis:** cadw amodau mewnol yn gyson (tymheredd, glwcos, dŵr). Mae'n defnyddio **adborth negatif**: mae newid yn achosi ymateb sy'n ei ddadwneud.`, R`**Homeostasis:** keeping internal conditions constant (temperature, glucose, water). It uses **negative feedback**: a change causes a response that reverses it.`],
          [R`**Arennau:** hidlo'r gwaed, cael gwared ar **wrea** (o dorri asidau amino i lawr yn yr afu), rheoli dŵr ac ïonau. **Neffron:** glomerwlws a chwpan Bowman (**uwch-hidlo**); tiwbyn (**adamsugno detholus** o'r holl glwcos, rhywfaint o ddŵr a halwynau).`, R`**Kidneys:** filter the blood, remove **urea** (from breaking down amino acids in the liver), control water and ions. **Nephron:** glomerulus and Bowman's capsule (**ultrafiltration**); tubule (**selective reabsorption** of all glucose, some water and salts).`],
          [R`**ADH** (o'r chwarren bitwidol): mae'n gwneud y tiwbynnau casglu'n fwy athraidd i ddŵr. Os yw'r gwaed yn rhy grynodedig $\to$ mwy o ADH $\to$ mwy o ddŵr yn cael ei adamsugno $\to$ troeth crynodedig, ychydig ohono.`, R`**ADH** (from the pituitary gland): makes the collecting ducts more permeable to water. If the blood is too concentrated $\to$ more ADH $\to$ more water reabsorbed $\to$ a small amount of concentrated urine.`],
          [R`**Methiant yr arennau:** **dialysis** (gwaed yn mynd heibio i bilen athraidd ddetholus; hylif dialysis gyda'r un crynodiad glwcos a halwynau, dim wrea) neu **drawsblaniad** (risg o wrthod; cyffuriau gwrthimiwnedd).`, R`**Kidney failure:** **dialysis** (blood flows past a selectively permeable membrane; dialysis fluid with the same glucose and salt concentration, no urea) or a **transplant** (risk of rejection; immunosuppressant drugs).`]
        ],
        q: [
          Qm("gbq-kd-1", 1, [R`Ble mae wrea'n cael ei wneud?`, R`Where is urea made?`], [[R`Yn yr afu`, R`In the liver`], [R`Yn yr arennau`, R`In the kidneys`], [R`Yn y bledren`, R`In the bladder`]], [R`Torri asidau amino i lawr.`, R`Breaking down amino acids.`], [[R`Mae'r afu'n gwneud wrea; mae'r arennau'n cael gwared arno.`], [R`The liver makes urea; the kidneys remove it.`]]),
          Qm("gbq-kd-2", 2, [R`Pam nad oes glwcos mewn troeth person iach?`, R`Why is there no glucose in a healthy person's urine?`], [[R`Mae'r holl glwcos yn cael ei adamsugno yn y tiwbyn`, R`All the glucose is reabsorbed in the tubule`], [R`Dydy glwcos ddim yn cael ei hidlo`, R`Glucose isn't filtered`], [R`Mae'r afu'n ei ddefnyddio`, R`The liver uses it`]], [R`Adamsugno detholus.`, R`Selective reabsorption.`], [[R`Mae glwcos yn cael ei hidlo ond yna i gyd yn cael ei adamsugno.`], [R`Glucose is filtered but then all reabsorbed.`]]),
          Qm("gbq-kd-3", 2, [R`Mae person wedi bod yn chwysu llawer. Beth sy'n digwydd i lefel ADH?`, R`A person has been sweating a lot. What happens to the ADH level?`], [[R`Mae'n codi, felly mae mwy o ddŵr yn cael ei adamsugno`, R`It rises, so more water is reabsorbed`], [R`Mae'n gostwng`, R`It falls`], [R`Dim newid`, R`No change`]], [R`Cadw dŵr.`, R`Conserving water.`], [[R`Mae'r troeth yn mynd yn fwy crynodedig.`], [R`The urine becomes more concentrated.`]]),
          Qm("gbq-kd-4", 2, [R`Pam does dim wrea yn yr hylif dialysis?`, R`Why is there no urea in the dialysis fluid?`], [[R`Felly mae wrea'n tryledu allan o'r gwaed i'r hylif`, R`So urea diffuses out of the blood into the fluid`], [R`Mae wrea'n rhy ddrud`, R`Urea is too expensive`], [R`Mae wrea'n wenwynig i'r peiriant`, R`Urea is toxic to the machine`]], [R`Graddiant crynodiad.`, R`Concentration gradient.`], [[R`Mae graddiant crynodiad mawr yn tynnu wrea o'r gwaed.`], [R`A steep concentration gradient draws urea out of the blood.`]]),
          Qm("gbq-kd-5", 1, [R`Beth yw ystyr homeostasis?`, R`What does homeostasis mean?`], [[R`Cadw amodau mewnol yn gyson`, R`Keeping internal conditions constant`], [R`Tyfu'n gyflym`, R`Growing quickly`], [R`Treulio bwyd`, R`Digesting food`]], [R`Homeo $=$ yr un fath.`, R`Homeo $=$ the same.`], [[R`E.e. tymheredd, glwcos a dŵr.`], [R`E.g. temperature, glucose and water.`]]),
          Qm("gbq-kd-6", 2, [R`Pam mae cleifion trawsblaniad aren yn cymryd cyffuriau gwrthimiwnedd?`, R`Why do kidney transplant patients take immunosuppressant drugs?`], [[R`I atal y system imiwnedd rhag gwrthod yr aren newydd`, R`To stop the immune system rejecting the new kidney`], [R`I ladd bacteria`, R`To kill bacteria`], [R`I wneud mwy o droeth`, R`To make more urine`]], [R`Antigenau dieithr.`, R`Foreign antigens.`], [[R`Mae'r corff yn gweld yr aren fel rhywbeth dieithr.`], [R`The body sees the kidney as foreign.`]])
        ],
        c: [
          ["Homeostasis", "Homeostasis", "Cadw amodau mewnol yn gyson.", "Keeping internal conditions constant."],
          ["Adborth negatif", "Negative feedback", "Newid yn achosi ymateb sy'n ei ddadwneud.", "A change causes a response that reverses it."],
          ["Wrea", "Urea", "Gwastraff o dorri asidau amino i lawr yn yr afu.", "Waste from breaking down amino acids in the liver."],
          ["Uwch-hidlo", "Ultrafiltration", "Hidlo dan wasgedd yn y glomerwlws.", "Filtering under pressure in the glomerulus."],
          ["Adamsugno detholus", "Selective reabsorption", "Adamsugno glwcos, dŵr a halwynau defnyddiol.", "Reabsorbing useful glucose, water and salts."],
          ["ADH", "ADH", "Hormon sy'n cynyddu adamsugno dŵr.", "Hormone that increases water reabsorption."],
          ["Dialysis", "Dialysis", "Tynnu wrea drwy bilen athraidd ddetholus.", "Removing urea through a selectively permeable membrane."],
          ["Neffron", "Nephron", "Uned hidlo'r aren.", "The kidney's filtering unit."]
        ]
      },
      {
        id: "gb-micro", cy: "Micro-organebau a'u defnyddiau", en: "Micro-organisms and their applications",
        n: [
          [R`**Twf bacteria:** maen nhw'n rhannu drwy **ymholltiad deuaidd**; mewn amodau delfrydol, bob $20$ munud. Ar ôl $n$ cenhedlaeth: $N = N_0 \times 2^n$. **Cromlin dwf:** oedi, logarithmig, sefydlog, marw.`, R`**Bacterial growth:** they divide by **binary fission**; in ideal conditions, every $20$ minutes. After $n$ generations: $N = N_0 \times 2^n$. **Growth curve:** lag, log, stationary, death.`],
          [R`**Techneg aseptig:** sterileiddio dolen mewn fflam, codi caead y ddysgl Petri cyn lleied â phosibl, tâp ar y caead (dim selio'n llwyr), deori ar $25\,°\mathrm{C}$ (i osgoi tyfu pathogenau dynol).`, R`**Aseptic technique:** sterilise a loop in a flame, lift the Petri dish lid as little as possible, tape the lid (not fully sealed), incubate at $25\,°\mathrm{C}$ (to avoid growing human pathogens).`],
          [R`**Eplesyddion diwydiannol:** gwneud penisilin, ensymau, mycoprotein. Rheoli tymheredd, pH, ocsigen a maetholion; cymysgu; amodau aseptig. **Burum:** bara (CO$_2$) a chwrw/gwin (ethanol).`, R`**Industrial fermenters:** making penicillin, enzymes, mycoprotein. Control temperature, pH, oxygen and nutrients; stirring; aseptic conditions. **Yeast:** bread (CO$_2$) and beer/wine (ethanol).`],
          [R`**Profi gwrthfiotigau:** disgiau ar lawnt o facteria; po fwyaf yw'r **ardal glir**, mwyaf effeithiol yw'r gwrthfiotig. Arwynebedd $= \pi r^2$.`, R`**Testing antibiotics:** discs on a lawn of bacteria; the larger the **clear zone**, the more effective the antibiotic. Area $= \pi r^2$.`]
        ],
        q: [
          Qn("gbq-mc-1", 2, [R`Mae bacteriwm yn rhannu bob $20$ munud. Faint o facteria sydd ar ôl $2$ awr, gan ddechrau o un?`, R`A bacterium divides every $20$ minutes. How many bacteria are there after $2$ hours, starting from one?`], [["", 64]], [R`$6$ chenhedlaeth.`, R`$6$ generations.`], [[R`$120 \div 20 = 6$`, R`$2^6 = 64$`], [R`$120 \div 20 = 6$`, R`$2^6 = 64$`]]),
          Qm("gbq-mc-2", 2, [R`Pam mae dysglau Petri'n cael eu deori ar $25\,°\mathrm{C}$ mewn ysgolion?`, R`Why are Petri dishes incubated at $25\,°\mathrm{C}$ in schools?`], [[R`I leihau'r risg o dyfu pathogenau dynol`, R`To reduce the risk of growing human pathogens`], [R`Mae bacteria'n marw ar $37\,°\mathrm{C}$`, R`Bacteria die at $37\,°\mathrm{C}$`], [R`I arbed trydan`, R`To save electricity`]], [R`Tymheredd y corff yw $37\,°\mathrm{C}$.`, R`Body temperature is $37\,°\mathrm{C}$.`], [[R`Mae pathogenau dynol yn tyfu orau ar $37\,°\mathrm{C}$.`], [R`Human pathogens grow best at $37\,°\mathrm{C}$.`]]),
          Qn("gbq-mc-3", 2, [R`Mae radiws ardal glir yn $6$ mm. Cyfrifwch ei harwynebedd mewn mm², i $3$ ff.y.`, R`A clear zone has a radius of $6$ mm. Calculate its area in mm², to $3$ s.f.`], [["mm²", Math.PI * 36, 0.6]], [R`$\pi r^2$`, R`$\pi r^2$`], [[R`$\pi \times 36 = 113$ mm²`], [R`$\pi \times 36 = 113$ mm²`]]),
          Qm("gbq-mc-4", 1, [R`Pam mae dolen frechu'n cael ei gwresogi mewn fflam?`, R`Why is an inoculating loop heated in a flame?`], [[R`I'w sterileiddio`, R`To sterilise it`], [R`I'w sychu`, R`To dry it`], [R`I wneud i'r bacteria dyfu`, R`To make the bacteria grow`]], [R`Lladd microbau.`, R`Kill microbes.`], [[R`Mae'r gwres yn lladd unrhyw ficrobau ar y ddolen.`], [R`The heat kills any microbes on the loop.`]]),
          Qm("gbq-mc-5", 2, [R`Pam mae eplesydd yn cael ei oeri?`, R`Why is a fermenter cooled?`], [[R`Mae resbiradaeth y microbau'n rhyddhau gwres a allai ddadnatureiddio ensymau`, R`The microbes' respiration releases heat that could denature enzymes`], [R`I ladd y microbau`, R`To kill the microbes`], [R`I atal cymysgu`, R`To stop mixing`]], [R`Tymheredd optimwm.`, R`Optimum temperature.`], [[R`Mae siaced ddŵr yn cadw'r tymheredd yn optimwm.`], [R`A water jacket keeps the temperature at the optimum.`]]),
          Qm("gbq-mc-6", 1, [R`Beth mae burum yn ei gynhyrchu sy'n gwneud i fara godi?`, R`What does yeast produce that makes bread rise?`], [[R`Carbon deuocsid`, R`Carbon dioxide`], [R`Ocsigen`, R`Oxygen`], [R`Asid lactig`, R`Lactic acid`]], [R`Swigod nwy.`, R`Gas bubbles.`], [[R`Mae CO$_2$ o eplesu'n gwneud swigod yn y toes.`], [R`CO$_2$ from fermentation makes bubbles in the dough.`]])
        ],
        c: [
          ["Ymholltiad deuaidd", "Binary fission", "Bacteriwm yn rhannu'n ddau.", "A bacterium splitting into two."],
          ["Techneg aseptig", "Aseptic technique", "Dulliau i atal halogi diwylliant.", "Methods to prevent contaminating a culture."],
          ["Eplesydd", "Fermenter", "Tanc i dyfu microbau ar raddfa fawr.", "A tank to grow microbes on a large scale."],
          ["Mycoprotein", "Mycoprotein", "Protein o ffwng, wedi'i dyfu mewn eplesydd.", "Protein from a fungus, grown in a fermenter."],
          ["Penisilin", "Penicillin", "Gwrthfiotig o ffwng.", "An antibiotic from a fungus."],
          ["Ardal glir", "Clear zone", "Lle mae gwrthfiotig wedi lladd bacteria.", "Where an antibiotic has killed bacteria."],
          ["Cyfnod oedi", "Lag phase", "Twf araf ar ddechrau cromlin dwf.", "Slow growth at the start of a growth curve."],
          ["Burum", "Yeast", "Ffwng ungellog; eplesu i wneud bara ac alcohol.", "A single-celled fungus; ferments to make bread and alcohol."]
        ]
      },
      {
        id: "gb-disease", cy: "Clefydau, amddiffyn a thriniaeth", en: "Disease, defence and treatment",
        n: [
          [R`**Pathogenau:** bacteria, firysau, ffyngau, protoctista. **Lledaenu:** aer, dŵr, cyswllt, bwyd, fectorau. **Clefydau anheintus** (e.e. clefyd y galon, canser): heb eu hachosi gan bathogen; ffactorau risg ffordd o fyw.`, R`**Pathogens:** bacteria, viruses, fungi, protoctists. **Spread:** air, water, contact, food, vectors. **Non-communicable diseases** (e.g. heart disease, cancer): not caused by a pathogen; lifestyle risk factors.`],
          [R`**Amddiffyn:** croen, mwcws a chilia, asid y stumog, clotiau gwaed. **Celloedd gwyn:** **ffagocytau** yn amlyncu pathogenau; **lymffocytau** yn gwneud **gwrthgyrff** sy'n ffitio **antigenau** penodol, ac antitocsinau.`, R`**Defence:** skin, mucus and cilia, stomach acid, blood clots. **White cells:** **phagocytes** engulf pathogens; **lymphocytes** make **antibodies** that fit specific **antigens**, and antitoxins.`],
          [R`**Brechu:** pathogen marw neu wan (antigenau) $\to$ lymffocytau'n gwneud gwrthgyrff a **chelloedd cof** $\to$ ail ymateb cyflymach a mwy. **Imiwnedd torfol:** os yw digon o bobl wedi'u brechu, mae'r clefyd yn methu lledaenu.`, R`**Vaccination:** dead or weakened pathogen (antigens) $\to$ lymphocytes make antibodies and **memory cells** $\to$ a faster, bigger second response. **Herd immunity:** if enough people are vaccinated, the disease can't spread.`],
          [R`**Gwrthfiotigau:** lladd bacteria, nid firysau. **Ymwrthedd:** gor-ddefnyddio yn dethol bacteria ymwrthol (e.e. MRSA); felly gorffen y cwrs a pheidio â rhagnodi ar gyfer firysau. **Profi cyffuriau:** labordy, profion ar bobl, **dwbl-ddall** gyda **plasebo**.`, R`**Antibiotics:** kill bacteria, not viruses. **Resistance:** overuse selects resistant bacteria (e.g. MRSA); so finish the course and don't prescribe for viruses. **Drug testing:** lab, human trials, **double-blind** with a **placebo**.`]
        ],
        q: [
          Qm("gbq-ds-1", 1, [R`Pam nad yw gwrthfiotigau'n gweithio yn erbyn annwyd?`, R`Why don't antibiotics work against a cold?`], [[R`Mae annwyd yn cael ei achosi gan firws`, R`A cold is caused by a virus`], [R`Mae annwyd yn rhy ysgafn`, R`A cold is too mild`], [R`Mae bacteria'n rhy fach`, R`Bacteria are too small`]], [R`Bacteria yn unig.`, R`Bacteria only.`], [[R`Mae gwrthfiotigau'n lladd bacteria, nid firysau.`], [R`Antibiotics kill bacteria, not viruses.`]]),
          Qm("gbq-ds-2", 2, [R`Sut mae brechlyn yn rhoi imiwnedd?`, R`How does a vaccine give immunity?`], [[R`Mae'n achosi i lymffocytau wneud celloedd cof`, R`It causes lymphocytes to make memory cells`], [R`Mae'n lladd y pathogen yn uniongyrchol`, R`It kills the pathogen directly`], [R`Mae'n cynnwys gwrthfiotig`, R`It contains an antibiotic`]], [R`Cof.`, R`Memory.`], [[R`Mae celloedd cof yn gwneud gwrthgyrff yn gyflym os yw'r pathogen go iawn yn dod.`], [R`Memory cells make antibodies quickly if the real pathogen arrives.`]]),
          Qm("gbq-ds-3", 1, [R`Beth mae ffagocytau'n ei wneud?`, R`What do phagocytes do?`], [[R`Amlyncu a threulio pathogenau`, R`Engulf and digest pathogens`], [R`Gwneud gwrthgyrff`, R`Make antibodies`], [R`Cludo ocsigen`, R`Carry oxygen`]], [R`Bwyta.`, R`Eating.`], [[R`Mae ffagocytau'n amgylchynu pathogenau ac yn eu treulio.`], [R`Phagocytes surround pathogens and digest them.`]]),
          Qm("gbq-ds-4", 2, [R`Beth yw prawf dwbl-ddall?`, R`What is a double-blind trial?`], [[R`Dydy'r cleifion na'r meddygon ddim yn gwybod pwy sy'n cael y cyffur`, R`Neither the patients nor the doctors know who gets the drug`], [R`Mae'r cleifion yn ddall`, R`The patients are blind`], [R`Mae'r cyffur yn cael ei roi ddwywaith`, R`The drug is given twice`]], [R`Osgoi tuedd.`, R`Avoiding bias.`], [[R`Mae hyn yn atal disgwyliadau rhag effeithio ar y canlyniadau.`], [R`This stops expectations affecting the results.`]]),
          Qm("gbq-ds-5", 2, [R`Pam y dylid gorffen cwrs o wrthfiotigau?`, R`Why should a course of antibiotics be finished?`], [[R`I ladd yr holl facteria, gan leihau'r siawns o ymwrthedd`, R`To kill all the bacteria, reducing the chance of resistance`], [R`I osgoi gwastraffu tabledi`, R`To avoid wasting tablets`], [R`I wneud brechlyn`, R`To make a vaccine`]], [R`Y goroeswyr.`, R`The survivors.`], [[R`Gall bacteria sy'n goroesi fod y rhai mwyaf ymwrthol.`], [R`Surviving bacteria may be the most resistant.`]]),
          Qm("gbq-ds-6", 1, [R`Pa un sy'n glefyd anheintus?`, R`Which one is a non-communicable disease?`], [[R`Clefyd coronaidd y galon`, R`Coronary heart disease`], [R`Ffliw`, R`Flu`], [R`Salmonela`, R`Salmonella`]], [R`Dim pathogen.`, R`No pathogen.`], [[R`Dydy clefyd y galon ddim yn lledaenu o berson i berson.`], [R`Heart disease doesn't spread from person to person.`]])
        ],
        c: [
          ["Pathogen", "Pathogen", "Microb sy'n achosi clefyd.", "A microbe that causes disease."],
          ["Antigen", "Antigen", "Moleciwl ar arwyneb pathogen sy'n sbarduno ymateb imiwn.", "A molecule on a pathogen's surface that triggers an immune response."],
          ["Gwrthgorff", "Antibody", "Protein sy'n ffitio antigen penodol.", "A protein that fits a specific antigen."],
          ["Ffagocyt", "Phagocyte", "Cell wen sy'n amlyncu pathogenau.", "A white cell that engulfs pathogens."],
          ["Cell gof", "Memory cell", "Yn cofio antigen am ymateb cyflymach.", "Remembers an antigen for a faster response."],
          ["Imiwnedd torfol", "Herd immunity", "Digon wedi'u brechu fel nad yw clefyd yn lledaenu.", "Enough people vaccinated that a disease can't spread."],
          ["Plasebo", "Placebo", "Triniaeth ffug heb gyffur.", "A fake treatment with no drug."],
          ["MRSA", "MRSA", "Bacteria sydd ag ymwrthedd i lawer o wrthfiotigau.", "Bacteria resistant to many antibiotics."]
        ]
      }
    ]
  });
})();
