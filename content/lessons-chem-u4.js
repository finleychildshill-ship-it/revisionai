// A level Chemistry, A2 Unit 4 lessons: short steps, one idea at a time, worked examples and quick checks.
// Welsh is a first draft: check before sharing widely.
(() => {
  const R = String.raw;
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });

  L["c-stereo"] = { parts: [
    P("Isomerau yn y gofod", "Isomers in space",
      T(R`Yn Uned 2, gwelsoch chi **isomerau adeileddol** (atomau wedi'u cysylltu'n wahanol) ac **isomerau E–Z**. Mae isomerau E–Z yn **stereoisomerau**: yr un cysylltiadau, ond trefniant gwahanol yn y gofod. Mae ail fath o stereoisomeredd: **isomeredd optegol**.`, R`In Unit 2, you met **structural isomers** (atoms joined differently) and **E–Z isomers**. E–Z isomers are **stereoisomers**: the same connections, but a different arrangement in space. There is a second type of stereoisomerism: **optical isomerism**.`),
      T(R`Mae **canolfan girol** yn atom carbon gyda **phedwar grŵp gwahanol** wedi'u cysylltu. Mae'r grwpiau'n gallu cael eu trefnu mewn dwy ffordd sy'n **ddelweddau drych** ond **na ellir eu harosod** (fel eich llaw dde a chwith). Dyma'r ddau **enantiomer**. Mewn diagram, mae'r ganolfan girol yn aml wedi'i marcio â *.`, R`A **chiral centre** is a carbon atom with **four different groups** attached. The groups can be arranged in two ways that are **mirror images** but **can't be superimposed** (like your right and left hand). These are the two **enantiomers**. In a diagram, the chiral centre is often marked with *.`),
      EX(R`Ydy 2-bromobwtan yn girol? A beth am 2-bromopropan?`, R`Is 2-bromobutane chiral? And what about 2-bromopropane?`, [R`2-bromobwtan: C2 gyda H, Br, $\mathrm{CH_3}$, $\mathrm{C_2H_5}$: pedwar gwahanol, felly ciral`, R`2-bromopropan: C2 gyda H, Br, $\mathrm{CH_3}$, $\mathrm{CH_3}$: dau'r un fath, felly ddim yn girol`], [R`2-bromobutane: C2 with H, Br, $\mathrm{CH_3}$, $\mathrm{C_2H_5}$: four different, so chiral`, R`2-bromopropane: C2 with H, Br, $\mathrm{CH_3}$, $\mathrm{CH_3}$: two the same, so not chiral`]),
      MC(R`Faint o ganolfannau ciral sydd yn asid 2-hydrocsipropanoig, $\mathrm{CH_3CH(OH)COOH}$?`, R`How many chiral centres are in 2-hydroxypropanoic acid, $\mathrm{CH_3CH(OH)COOH}$?`, [[R`$1$`, R`$1$`], [R`$0$`, R`$0$`], [R`$2$`, R`$2$`]], R`C2: H, OH, $\mathrm{CH_3}$, COOH.`, R`C2: H, OH, $\mathrm{CH_3}$, COOH.`)),
    P("Gweithgaredd optegol", "Optical activity",
      T(R`Mae gan enantiomerau'r un ymdoddbwynt, berwbwynt a chemeg (gydag adweithyddion nad ydynt yn girol). Yr unig wahaniaeth: maen nhw'n **cylchdroi plân golau polar** yr un faint ond i **gyfeiriadau dirgroes**. Mae polarimedr yn mesur hyn. Mae cymysgedd **50:50** (rasemig) yn optegol anweithredol: mae'r ddau gylchdro'n canslo.`, R`Enantiomers have the same melting point, boiling point and chemistry (with non-chiral reagents). The only difference: they **rotate the plane of plane-polarised light** by the same amount but in **opposite directions**. A polarimeter measures this. A **50:50** (racemic) mixture is optically inactive: the two rotations cancel.`),
      T(R`Pan mae adwaith yn creu canolfan girol o foleciwl planar, mae'r ddau enantiomer yn ffurfio yr un mor aml. Er enghraifft, mae $\mathrm{CN^-}$ yn gallu ymosod ar y grŵp C=O planar o'r **top neu'r gwaelod**, felly mae'r cynnyrch yn **rasemig**. Mae ensymau yn girol, felly mae systemau byw yn aml yn gwneud un enantiomer yn unig.`, R`When a reaction creates a chiral centre from a planar molecule, both enantiomers form equally often. For example, $\mathrm{CN^-}$ can attack the planar C=O group from the **top or the bottom**, so the product is **racemic**. Enzymes are chiral, so living systems often make only one enantiomer.`),
      MC(R`Mae cyffur yn cael ei wneud fel cymysgedd rasemig, ond dim ond un enantiomer sy'n gweithio. Beth yw'r broblem?`, R`A drug is made as a racemic mixture, but only one enantiomer works. What is the problem?`, [[R`Mae hanner y dos yn ddiwerth ac efallai'n niweidiol`, R`Half the dose is useless and may be harmful`], [R`Mae'r cyffur yn rhy gryf`, R`The drug is too strong`], [R`Dydy cymysgeddau rasemig ddim yn hydoddi`, R`Racemic mixtures don't dissolve`]], R`Mae derbynyddion yn y corff yn girol.`, R`Receptors in the body are chiral.`)),
    P("Adnabod pob math o isomer", "Recognising every type of isomer",
      T(R`Gofynnwch dri chwestiwn:
1. Ydy'r atomau wedi'u cysylltu'n wahanol? $\to$ **adeileddol** (cadwyn, safle, grŵp gweithredol).
2. Os na: oes C=C gyda dau grŵp gwahanol ar bob C? $\to$ **E–Z**.
3. Oes C gyda phedwar grŵp gwahanol? $\to$ **optegol**.
Gall moleciwl ddangos E–Z ac isomeredd optegol.`, R`Ask three questions:
1. Are the atoms joined differently? $\to$ **structural** (chain, position, functional group).
2. If not: is there a C=C with two different groups on each C? $\to$ **E–Z**.
3. Is there a C with four different groups? $\to$ **optical**.
A molecule can show both E–Z and optical isomerism.`),
      MC(R`Pa fath o isomeredd sydd gan $\mathrm{CH_3CH{=}CHCH(OH)CH_3}$?`, R`Which type of isomerism does $\mathrm{CH_3CH{=}CHCH(OH)CH_3}$ show?`, [[R`E–Z ac optegol`, R`E–Z and optical`], [R`E–Z yn unig`, R`E–Z only`], [R`Optegol yn unig`, R`Optical only`]], R`C=C gyda grwpiau gwahanol, a C4 gyda phedwar grŵp gwahanol.`, R`A C=C with different groups, and C4 with four different groups.`))
  ] };

  L["c-arom"] = { parts: [
    P("Adeiledd bensen", "The structure of benzene",
      T(R`Awgrymodd Kekulé fod bensen yn gylch gyda bondiau sengl a dwbl am yn ail. Ond mae tystiolaeth yn dangos nad yw hyn yn wir:
- mae **pob** bond C–C yr un hyd ($0.139$ nm);
- dydy bensen **ddim** yn dadliwio dŵr bromin;
- mae enthalpi hydrogeniad bensen ($-208$) yn **llawer llai negatif** na thair gwaith cyclohecsen ($3 \times -120 = -360$ kJ mol$^{-1}$).`, R`Kekulé suggested benzene is a ring with alternating single and double bonds. But evidence shows this isn't true:
- **all** C–C bonds are the same length ($0.139$ nm);
- benzene does **not** decolourise bromine water;
- benzene's enthalpy of hydrogenation ($-208$) is **much less negative** than three times cyclohexene ($3 \times -120 = -360$ kJ mol$^{-1}$).`),
      T(R`**Y model dadleoledig:** mae pob C wedi'i fondio i ddau C ac un H (bondiau $\sigma$, $120°$, planar). Mae'r electron p sydd ar ôl ar bob C yn gorgyffwrdd ag electronau p y ddau gymydog, gan ffurfio **cylch o ddwysedd electronau** uwchben ac o dan y cylch. Mae'r $6$ electron hyn wedi'u **dadleoli**: dyna pam mae bensen yn sefydlog iawn.`, R`**The delocalised model:** each C is bonded to two C and one H ($\sigma$ bonds, $120°$, planar). The remaining p electron on each C overlaps with the p electrons of both neighbours, forming a **ring of electron density** above and below the ring. These $6$ electrons are **delocalised**: that is why benzene is very stable.`),
      EX(R`Defnyddiwch y data hydrogeniad i amcangyfrif yr egni sefydlogi.`, R`Use the hydrogenation data to estimate the stabilisation energy.`, [R`Kekulé (disgwyl): $3 \times -120 = -360$ kJ mol$^{-1}$`, R`Gwirioneddol: $-208$ kJ mol$^{-1}$`, R`Mae bensen $360 - 208 = 152$ kJ mol$^{-1}$ yn fwy sefydlog`], [R`Kekulé (expected): $3 \times -120 = -360$ kJ mol$^{-1}$`, R`Actual: $-208$ kJ mol$^{-1}$`, R`Benzene is $360 - 208 = 152$ kJ mol$^{-1}$ more stable`]),
      MC(R`Pam mae pob bond C–C mewn bensen yr un hyd?`, R`Why are all C–C bonds in benzene the same length?`, [[R`Mae'r electronau $\pi$ wedi'u dadleoli'n gyfartal o amgylch y cylch`, R`The $\pi$ electrons are delocalised equally around the ring`], [R`Mae'r bondiau'n newid yn gyflym rhwng sengl a dwbl`, R`The bonds switch quickly between single and double`], [R`Bondiau sengl ydyn nhw i gyd`, R`They are all single bonds`]], R`Hyd rhwng sengl a dwbl.`, R`A length between single and double.`)),
    P("Amnewid electroffilig", "Electrophilic substitution",
      T(R`Mae cylch electronau bensen yn atynnu **electroffilau**, ond mae adio'n torri'r dadleoliad sefydlog. Felly mae bensen yn dewis **amnewid**: mae electroffil yn disodli H. Mecanwaith:
1. Mae saeth o'r cylch yn mynd i'r electroffil, $\mathrm{E^+}$.
2. Mae rhyngolyn positif yn ffurfio (hanner cylch dadleoledig, gyda C–H ac C–E).
3. Mae saeth o'r bond C–H yn mynd yn ôl i'r cylch; mae $\mathrm{H^+}$ yn gadael, ac mae'r dadleoliad yn cael ei adfer.`, R`Benzene's electron ring attracts **electrophiles**, but addition would break the stable delocalisation. So benzene chooses **substitution**: an electrophile replaces H. Mechanism:
1. An arrow goes from the ring to the electrophile, $\mathrm{E^+}$.
2. A positive intermediate forms (a partial delocalised ring, with C–H and C–E).
3. An arrow goes from the C–H bond back into the ring; $\mathrm{H^+}$ leaves, and delocalisation is restored.`),
      T(R`Tri adwaith pwysig:
- **Nitradu:** asid nitrig crynodedig $+$ asid sylffwrig crynodedig, $< 55\,°\mathrm{C}$. $\mathrm{HNO_3 + 2H_2SO_4 \to NO_2^+ + H_3O^+ + 2HSO_4^-}$. Cynnyrch: nitrobensen (i wneud ffrwydron a llifynnau).
- **Halogeneiddio:** $\mathrm{Br_2}$ gyda $\mathrm{FeBr_3}$: $\mathrm{Br_2 + FeBr_3 \to Br^+ + FeBr_4^-}$.
- **Friedel–Crafts:** $\mathrm{CH_3Cl}$ neu $\mathrm{CH_3COCl}$ gydag $\mathrm{AlCl_3}$: yn gwneud bond C–C newydd.`, R`Three important reactions:
- **Nitration:** concentrated nitric acid $+$ concentrated sulfuric acid, $< 55\,°\mathrm{C}$. $\mathrm{HNO_3 + 2H_2SO_4 \to NO_2^+ + H_3O^+ + 2HSO_4^-}$. Product: nitrobenzene (for explosives and dyes).
- **Halogenation:** $\mathrm{Br_2}$ with $\mathrm{FeBr_3}$: $\mathrm{Br_2 + FeBr_3 \to Br^+ + FeBr_4^-}$.
- **Friedel–Crafts:** $\mathrm{CH_3Cl}$ or $\mathrm{CH_3COCl}$ with $\mathrm{AlCl_3}$: makes a new C–C bond.`),
      MC(R`Pam mae angen catalydd $\mathrm{FeBr_3}$ i fromineiddio bensen, ond nid i fromineiddio ethen?`, R`Why is an $\mathrm{FeBr_3}$ catalyst needed to brominate benzene, but not to brominate ethene?`, [[R`Mae'r electronau $\pi$ yn bensen wedi'u lledaenu, felly dydyn nhw ddim yn polareiddio $\mathrm{Br_2}$ ddigon`, R`The $\pi$ electrons in benzene are spread out, so they don't polarise $\mathrm{Br_2}$ enough`], [R`Mae bensen yn fwy adweithiol`, R`Benzene is more reactive`], [R`Does dim electronau $\pi$ gan bensen`, R`Benzene has no $\pi$ electrons`]], R`Mae angen electroffil cryfach, $\mathrm{Br^+}$.`, R`A stronger electrophile, $\mathrm{Br^+}$, is needed.`)),
    P("Grwpiau sy'n actifadu", "Activating groups",
      T(R`Mae grwpiau gyda phâr unig ar yr atom sydd wedi'i gysylltu â'r cylch (–OH, –$\mathrm{NH_2}$) yn rhoi'r pâr unig i'r system ddadleoledig. Mae'r cylch yn mynd yn **fwy cyfoethog o electronau**, felly mae'n adweithio'n gynt gydag electroffilau. Mae ffenol yn dadliwio dŵr bromin ar dymheredd ystafell, heb gatalydd, gan roi 2,4,6-tribromoffenol.`, R`Groups with a lone pair on the atom attached to the ring (–OH, –$\mathrm{NH_2}$) donate the lone pair into the delocalised system. The ring becomes **more electron-rich**, so it reacts faster with electrophiles. Phenol decolourises bromine water at room temperature, without a catalyst, giving 2,4,6-tribromophenol.`),
      MC(R`Pa gyfansoddyn sy'n adweithio gyflymaf gydag electroffil?`, R`Which compound reacts fastest with an electrophile?`, [[R`Ffenol`, R`Phenol`], [R`Bensen`, R`Benzene`], [R`Nitrobensen`, R`Nitrobenzene`]], R`Mae –OH yn actifadu; mae –$\mathrm{NO_2}$ yn dadactifadu.`, R`–OH activates; –$\mathrm{NO_2}$ deactivates.`))
  ] };

  L["c-phenols"] = { parts: [
    P("Gwneud alcoholau ac adweithiau'r grŵp –OH", "Making alcohols and reactions of –OH",
      T(R`Ffyrdd o wneud alcoholau:
- halogenoalcan $+$ NaOH dyfrllyd, adlifo (amnewid);
- alcen $+$ ager, catalydd $\mathrm{H_3PO_4}$ (adio);
- rhydwytho aldehyd (cynradd) neu geton (eilaidd) gydag $\mathrm{NaBH_4}$.`, R`Ways to make alcohols:
- halogenoalkane $+$ aqueous NaOH, reflux (substitution);
- alkene $+$ steam, $\mathrm{H_3PO_4}$ catalyst (addition);
- reduce an aldehyde (primary) or ketone (secondary) with $\mathrm{NaBH_4}$.`),
      T(R`Adweithiau'r grŵp –OH:
- **sodiwm:** $\mathrm{2C_2H_5OH + 2Na \to 2C_2H_5ONa + H_2}$ (swigod);
- **$\mathrm{PCl_5}$:** $\mathrm{C_2H_5OH + PCl_5 \to C_2H_5Cl + POCl_3 + HCl}$: tarth gwyn (prawf am –OH);
- **asyl clorid:** $\to$ ester $+$ HCl;
- **dadhydradu**, **ocsidio** (Uned 2).`, R`Reactions of the –OH group:
- **sodium:** $\mathrm{2C_2H_5OH + 2Na \to 2C_2H_5ONa + H_2}$ (bubbles);
- **$\mathrm{PCl_5}$:** $\mathrm{C_2H_5OH + PCl_5 \to C_2H_5Cl + POCl_3 + HCl}$: white fumes (test for –OH);
- **acyl chloride:** $\to$ ester $+$ HCl;
- **dehydration**, **oxidation** (Unit 2).`),
      MC(R`Pa gynnyrch organig sy'n ffurfio pan mae bwtanal yn cael ei rydwytho gydag $\mathrm{NaBH_4}$?`, R`Which organic product forms when butanal is reduced with $\mathrm{NaBH_4}$?`, [[R`Bwtan-1-ol`, R`Butan-1-ol`], [R`Bwtan-2-ol`, R`Butan-2-ol`], [R`Asid bwtanoig`, R`Butanoic acid`]], R`Aldehyd $\to$ alcohol cynradd.`, R`Aldehyde $\to$ primary alcohol.`)),
    P("Ffenol fel asid", "Phenol as an acid",
      T(R`Mae **ffenol** yn asid gwan: $\mathrm{C_6H_5OH \rightleftharpoons C_6H_5O^- + H^+}$. Mae'n fwy asidig nag ethanol oherwydd bod y wefr negatif ar yr ïon **ffenocsid** yn cael ei **dadleoli** i'r cylch bensen, gan sefydlogi'r ïon. Mewn ethocsid, mae'r wefr wedi'i chrynhoi ar O (ac mae'r grŵp ethyl yn gwthio electronau ato, gan ei wneud yn llai sefydlog).`, R`**Phenol** is a weak acid: $\mathrm{C_6H_5OH \rightleftharpoons C_6H_5O^- + H^+}$. It is more acidic than ethanol because the negative charge on the **phenoxide** ion is **delocalised** into the benzene ring, stabilising the ion. In ethoxide, the charge is concentrated on O (and the ethyl group pushes electrons towards it, making it less stable).`),
      T(R`Prawf yn y labordy: mae ffenol yn adweithio ag **NaOH** ond **nid** â sodiwm carbonad (dim eferwi). Mae asidau carbocsylig yn eferwi gyda charbonad. Felly mae'r gyfres yn: asid carbocsylig > ffenol > dŵr > ethanol.`, R`A lab test: phenol reacts with **NaOH** but **not** with sodium carbonate (no fizzing). Carboxylic acids fizz with carbonate. So the series is: carboxylic acid > phenol > water > ethanol.`),
      MC(R`Mae cyfansoddyn anhysbys yn hydoddi mewn NaOH ond dydy e ddim yn eferwi gyda $\mathrm{Na_2CO_3}$. Beth allai fod?`, R`An unknown compound dissolves in NaOH but doesn't fizz with $\mathrm{Na_2CO_3}$. What could it be?`, [[R`Ffenol`, R`A phenol`], [R`Asid carbocsylig`, R`A carboxylic acid`], [R`Alcohol`, R`An alcohol`]], R`Digon asidig i adweithio ag NaOH, ond ddim â charbonad.`, R`Acidic enough to react with NaOH, but not with carbonate.`)),
    P("Adweithiau eraill ffenol", "Other reactions of phenol",
      T(R`- **Dŵr bromin:** gwaddod gwyn o 2,4,6-tribromoffenol, dim catalydd: $\mathrm{C_6H_5OH + 3Br_2 \to C_6H_2Br_3OH + 3HBr}$.
- **Asyl clorid:** $\mathrm{C_6H_5OH + CH_3COCl \to CH_3COOC_6H_5 + HCl}$ (ester; dydy asidau carbocsylig ddim yn gweithio'n dda gyda ffenol).
- **Haearn(III) clorid niwtral:** lliw **porffor**: prawf penodol am ffenolau.`, R`- **Bromine water:** a white precipitate of 2,4,6-tribromophenol, no catalyst: $\mathrm{C_6H_5OH + 3Br_2 \to C_6H_2Br_3OH + 3HBr}$.
- **Acyl chloride:** $\mathrm{C_6H_5OH + CH_3COCl \to CH_3COOC_6H_5 + HCl}$ (ester; carboxylic acids don't work well with phenol).
- **Neutral iron(III) chloride:** a **purple** colour: a specific test for phenols.`),
      EX(R`Mae $0.940$ g o ffenol ($M_r = 94.0$) yn adweithio â dŵr bromin gormodol. Pa fàs o 2,4,6-tribromoffenol ($M_r = 330.7$) sy'n ffurfio?`, R`$0.940$ g of phenol ($M_r = 94.0$) reacts with excess bromine water. What mass of 2,4,6-tribromophenol ($M_r = 330.7$) forms?`, [R`$n = 0.940 \div 94.0 = 0.0100$ mol`, R`Cymhareb $1 : 1$: $m = 0.0100 \times 330.7 = 3.31$ g`], [R`$n = 0.940 \div 94.0 = 0.0100$ mol`, R`$1 : 1$ ratio: $m = 0.0100 \times 330.7 = 3.31$ g`]),
      MC(R`Faint o folau o $\mathrm{Br_2}$ sy'n adweithio ag $1$ mol o ffenol?`, R`How many moles of $\mathrm{Br_2}$ react with $1$ mol of phenol?`, [[R`$3$`, R`$3$`], [R`$1$`, R`$1$`], [R`$6$`, R`$6$`]], R`Tri atom H yn cael eu hamnewid.`, R`Three H atoms are substituted.`))
  ] };

  L["c-carbonyl"] = { parts: [
    P("Aldehydau, cetonau ac ocsidio", "Aldehydes, ketones and oxidation",
      T(R`Mae gan **aldehydau** y grŵp –CHO ar ben y gadwyn (propanal, $\mathrm{CH_3CH_2CHO}$); mae gan **getonau** C=O yng nghanol y gadwyn (propanon, $\mathrm{CH_3COCH_3}$). Mae aldehydau'n cael eu **hocsidio**'n hawdd i asidau carbocsylig; dydy cetonau ddim. Dyma sail profion i'w gwahaniaethu.`, R`**Aldehydes** have the –CHO group at the end of the chain (propanal, $\mathrm{CH_3CH_2CHO}$); **ketones** have C=O in the middle of the chain (propanone, $\mathrm{CH_3COCH_3}$). Aldehydes are easily **oxidised** to carboxylic acids; ketones aren't. This is the basis of tests to tell them apart.`),
      T(R`- **Adweithydd Tollens'** (arian nitrad mewn amonia), cynhesu mewn baddon dŵr: aldehyd $\to$ **drych arian** ($\mathrm{Ag^+ + e^- \to Ag}$).
- **Hydoddiant Fehling**, cynhesu: aldehyd $\to$ glas yn troi'n **waddod coch-frics** ($\mathrm{Cu_2O}$).
- **Deucromad asidiedig:** aldehyd $\to$ oren yn troi'n wyrdd.
Cetonau: dim newid ym mhob un.`, R`- **Tollens' reagent** (silver nitrate in ammonia), warm in a water bath: aldehyde $\to$ **silver mirror** ($\mathrm{Ag^+ + e^- \to Ag}$).
- **Fehling's solution**, warm: aldehyde $\to$ blue turns to a **brick-red precipitate** ($\mathrm{Cu_2O}$).
- **Acidified dichromate:** aldehyde $\to$ orange turns green.
Ketones: no change in each.`),
      MC(R`Mae cyfansoddyn yn rhoi gwaddod oren gyda 2,4-DNPH ond dim newid gydag adweithydd Tollens'. Beth ydyw?`, R`A compound gives an orange precipitate with 2,4-DNPH but no change with Tollens' reagent. What is it?`, [[R`Ceton`, R`A ketone`], [R`Aldehyd`, R`An aldehyde`], [R`Alcohol`, R`An alcohol`]], R`C=O, ond ddim yn cael ei ocsidio.`, R`C=O, but not oxidised.`)),
    P("Adio niwcleoffilig", "Nucleophilic addition",
      T(R`Mae'r bond C=O yn bolar: mae O yn fwy electronegatif, felly mae gan C wefr $\delta+$. Mae **niwcleoffilau** yn ymosod ar y C. Yn wahanol i C=C (adio **electroffilig**), mae C=O yn cael **adio niwcleoffilig**.`, R`The C=O bond is polar: O is more electronegative, so C has a $\delta+$ charge. **Nucleophiles** attack the C. Unlike C=C (**electrophilic** addition), C=O undergoes **nucleophilic addition**.`),
      T(R`**Gyda HCN** (o KCN $+$ asid gwanedig, er diogelwch):
1. Mae pâr unig ar $\mathrm{CN^-}$ yn ymosod ar y $\mathrm{C^{\delta+}}$; mae'r bond $\pi$ yn torri ac mae'r electronau'n symud i O.
2. Mae'r rhyngolyn $\mathrm{O^-}$ yn cymryd $\mathrm{H^+}$ (o HCN neu'r asid).
Cynnyrch: **hydrocsinitril**, gydag un C ychwanegol. **Gyda $\mathrm{NaBH_4}$:** mae $\mathrm{H^-}$ yn niwcleoffil, gan roi alcohol.`, R`**With HCN** (from KCN $+$ dilute acid, for safety):
1. A lone pair on $\mathrm{CN^-}$ attacks the $\mathrm{C^{\delta+}}$; the $\pi$ bond breaks and the electrons move onto O.
2. The $\mathrm{O^-}$ intermediate picks up $\mathrm{H^+}$ (from HCN or the acid).
Product: a **hydroxynitrile**, with one extra C. **With $\mathrm{NaBH_4}$:** $\mathrm{H^-}$ is the nucleophile, giving an alcohol.`),
      EX(R`Enwch y cynnyrch pan mae propanon yn adweithio â HCN.`, R`Name the product when propanone reacts with HCN.`, [R`$\mathrm{CH_3COCH_3 + HCN \to (CH_3)_2C(OH)CN}$`, R`2-hydrocsi-2-methylpropanonitril (dim canolfan girol: dau grŵp $\mathrm{CH_3}$)`], [R`$\mathrm{CH_3COCH_3 + HCN \to (CH_3)_2C(OH)CN}$`, R`2-hydroxy-2-methylpropanenitrile (no chiral centre: two $\mathrm{CH_3}$ groups)`]),
      MC(R`Pam mae adwaith HCN ag ethanal yn ddefnyddiol mewn synthesis?`, R`Why is the reaction of HCN with ethanal useful in synthesis?`, [[R`Mae'n ymestyn y gadwyn garbon un atom`, R`It extends the carbon chain by one atom`], [R`Mae'n gwneud alcen`, R`It makes an alkene`], [R`Mae'n ocsidio'r aldehyd`, R`It oxidises the aldehyde`]], R`Gellir hydrolysu'r nitril i asid wedyn.`, R`The nitrile can then be hydrolysed to an acid.`)),
    P("Profion 2,4-DNPH ac ïodofform", "The 2,4-DNPH and iodoform tests",
      T(R`**2,4-Deunitroffenylhydrasin (2,4-DNPH):** gwaddod **oren/melyn** gydag unrhyw aldehyd neu geton (adwaith cyddwyso). I adnabod y cyfansoddyn: hidlo, **ailgrisialu**, sychu, mesur yr **ymdoddbwynt**, a'i gymharu â thabl data.`, R`**2,4-Dinitrophenylhydrazine (2,4-DNPH):** an **orange/yellow** precipitate with any aldehyde or ketone (a condensation reaction). To identify the compound: filter, **recrystallise**, dry, measure the **melting point**, and compare with a data table.`),
      T(R`**Prawf ïodofform** ($\mathrm{I_2}$ mewn NaOH, cynhesu): gwaddod **melyn** o $\mathrm{CHI_3}$ (arogl antiseptig) gyda chyfansoddion sy'n cynnwys $\mathrm{CH_3CO{-}}$ (ethanal, cetonau methyl) neu $\mathrm{CH_3CH(OH){-}}$ (ethanol, alcoholau eilaidd methyl).`, R`**Iodoform test** ($\mathrm{I_2}$ in NaOH, warm): a **yellow** precipitate of $\mathrm{CHI_3}$ (antiseptic smell) with compounds containing $\mathrm{CH_3CO{-}}$ (ethanal, methyl ketones) or $\mathrm{CH_3CH(OH){-}}$ (ethanol, methyl secondary alcohols).`),
      MC(R`Pa alcohol sy'n rhoi prawf ïodofform positif?`, R`Which alcohol gives a positive iodoform test?`, [[R`Propan-2-ol`, R`Propan-2-ol`], [R`Propan-1-ol`, R`Propan-1-ol`], [R`Methanol`, R`Methanol`]], R`Mae angen $\mathrm{CH_3CH(OH){-}}$.`, R`$\mathrm{CH_3CH(OH){-}}$ is needed.`))
  ] };

  L["c-acids"] = { parts: [
    P("Cryfder asidau carbocsylig", "Strength of carboxylic acids",
      T(R`Mae asidau carbocsylig yn wan, ond yn gryfach na ffenol, oherwydd mae'r wefr negatif yn yr ïon carbocsylad wedi'i **dadleoli** dros ddau atom O. Mae atomau **electronegatif** (Cl) ar y gadwyn yn tynnu electronau, gan ledaenu'r wefr ymhellach a **chryfhau**'r asid. Mae grwpiau alcyl yn gwthio electronau ac yn gwanhau'r asid.`, R`Carboxylic acids are weak, but stronger than phenol, because the negative charge in the carboxylate ion is **delocalised** over two O atoms. **Electronegative** atoms (Cl) on the chain withdraw electrons, spreading the charge further and **strengthening** the acid. Alkyl groups push electrons and weaken the acid.`),
      MC(R`Rhowch y rhain yn nhrefn cryfder asid, y cryfaf yn gyntaf: asid ethanoig, asid deucloroethanoig, asid cloroethanoig.`, R`Put these in order of acid strength, strongest first: ethanoic acid, dichloroethanoic acid, chloroethanoic acid.`, [[R`Deucloro > cloro > ethanoig`, R`Dichloro > chloro > ethanoic`], [R`Ethanoig > cloro > deucloro`, R`Ethanoic > chloro > dichloro`], [R`Cloro > deucloro > ethanoig`, R`Chloro > dichloro > ethanoic`]], R`Mwy o Cl, mwy o dynnu electronau.`, R`More Cl, more electron withdrawal.`)),
    P("Asyl cloridau", "Acyl chlorides",
      T(R`**Gwneud:** $\mathrm{CH_3COOH + PCl_5 \to CH_3COCl + POCl_3 + HCl}$. Mae asyl cloridau'n adweithiol iawn, oherwydd mae dau atom electronegatif (O a Cl) yn gwneud y C yn $\delta+$ iawn, ac mae $\mathrm{Cl^-}$ yn grŵp gadael da. **Adio–dileu niwcleoffilig:**
- dŵr $\to$ asid carbocsylig $+$ HCl (tarth);
- alcohol neu ffenol $\to$ ester $+$ HCl;
- amonia $\to$ amid ($\mathrm{RCONH_2}$);
- amin cynradd $\to$ amid N-amnewidiedig ($\mathrm{RCONHR'}$).`, R`**Making:** $\mathrm{CH_3COOH + PCl_5 \to CH_3COCl + POCl_3 + HCl}$. Acyl chlorides are very reactive, because two electronegative atoms (O and Cl) make the C very $\delta+$, and $\mathrm{Cl^-}$ is a good leaving group. **Nucleophilic addition–elimination:**
- water $\to$ carboxylic acid $+$ HCl (fumes);
- alcohol or phenol $\to$ ester $+$ HCl;
- ammonia $\to$ amide ($\mathrm{RCONH_2}$);
- primary amine $\to$ N-substituted amide ($\mathrm{RCONHR'}$).`),
      EX(R`Ysgrifennwch yr hafaliad ar gyfer ethanoyl clorid $+$ methylamin.`, R`Write the equation for ethanoyl chloride $+$ methylamine.`, [R`$\mathrm{CH_3COCl + 2CH_3NH_2 \to CH_3CONHCH_3 + CH_3NH_3^+Cl^-}$`, R`Cynnyrch: N-methylethanamid (mae'r ail amin yn niwtralu'r HCl)`], [R`$\mathrm{CH_3COCl + 2CH_3NH_2 \to CH_3CONHCH_3 + CH_3NH_3^+Cl^-}$`, R`Product: N-methylethanamide (the second amine neutralises the HCl)`]),
      MC(R`Beth sy'n cael ei weld pan mae ethanoyl clorid yn cael ei ychwanegu at ddŵr?`, R`What is seen when ethanoyl chloride is added to water?`, [[R`Adwaith egnïol gyda tharth gwyn o HCl`, R`A vigorous reaction with white fumes of HCl`], [R`Gwaddod melyn`, R`A yellow precipitate`], [R`Dim adwaith`, R`No reaction`]], R`$\mathrm{CH_3COCl + H_2O \to CH_3COOH + HCl}$`, R`$\mathrm{CH_3COCl + H_2O \to CH_3COOH + HCl}$`)),
    P("Hydrolysis, nitrilau a rhydwytho", "Hydrolysis, nitriles and reduction",
      T(R`**Esterau:** hydrolysis gydag asid gwanedig, adlifo: cildroadwy $\to$ asid $+$ alcohol. Gydag NaOH, adlifo: cyflawn $\to$ halen sodiwm $+$ alcohol. Mae brasterau ac olewau'n driesterau glyserol: mae NaOH yn eu troi'n **sebon** (halwynau asidau brasterog) a glyserol.`, R`**Esters:** hydrolysis with dilute acid, reflux: reversible $\to$ acid $+$ alcohol. With NaOH, reflux: complete $\to$ sodium salt $+$ alcohol. Fats and oils are triesters of glycerol: NaOH turns them into **soap** (salts of fatty acids) and glycerol.`),
      T(R`**Nitrilau** (R–C≡N): o halogenoalcan $+$ KCN mewn ethanol (ymestyn y gadwyn). Hydrolysis gydag asid $\to$ asid carbocsylig; rhydwytho gydag $\mathrm{LiAlH_4}$ $\to$ amin cynradd. **$\mathrm{LiAlH_4}$** (mewn ether sych) hefyd yn rhydwytho asidau carbocsylig i alcoholau cynradd.`, R`**Nitriles** (R–C≡N): from halogenoalkane $+$ KCN in ethanol (extends the chain). Hydrolysis with acid $\to$ carboxylic acid; reduction with $\mathrm{LiAlH_4}$ $\to$ primary amine. **$\mathrm{LiAlH_4}$** (in dry ether) also reduces carboxylic acids to primary alcohols.`),
      EX(R`Awgrymwch lwybr dau gam o fromoethan i asid propanoig.`, R`Suggest a two-step route from bromoethane to propanoic acid.`, [R`1: KCN mewn ethanol, adlifo: $\mathrm{CH_3CH_2Br \to CH_3CH_2CN}$`, R`2: asid gwanedig, adlifo: $\mathrm{CH_3CH_2CN \to CH_3CH_2COOH}$`], [R`1: KCN in ethanol, reflux: $\mathrm{CH_3CH_2Br \to CH_3CH_2CN}$`, R`2: dilute acid, reflux: $\mathrm{CH_3CH_2CN \to CH_3CH_2COOH}$`]),
      MC(R`Beth sy'n ffurfio pan mae ethanonitril yn cael ei rydwytho gydag $\mathrm{LiAlH_4}$?`, R`What forms when ethanenitrile is reduced with $\mathrm{LiAlH_4}$?`, [[R`Ethylamin`, R`Ethylamine`], [R`Ethanol`, R`Ethanol`], [R`Asid ethanoig`, R`Ethanoic acid`]], R`$\mathrm{CH_3CN + 4[H] \to CH_3CH_2NH_2}$`, R`$\mathrm{CH_3CN + 4[H] \to CH_3CH_2NH_2}$`))
  ] };

  L["c-amines"] = { parts: [
    P("Gwneud aminau", "Making amines",
      T(R`Mae **aminau** yn ddeilliadau amonia lle mae grwpiau alcyl neu aryl wedi disodli atomau H. **Aminau alcyl:** halogenoalcan $+$ amonia **gormodol** mewn ethanol, wedi'i wresogi mewn tiwb wedi'i selio. Mae gormodedd yn lleihau amnewid pellach (aminau eilaidd a thrydyddol). Neu: rhydwytho nitril gydag $\mathrm{LiAlH_4}$ (dim cymysgedd).`, R`**Amines** are derivatives of ammonia where alkyl or aryl groups have replaced H atoms. **Alkyl amines:** halogenoalkane $+$ **excess** ammonia in ethanol, heated in a sealed tube. The excess reduces further substitution (secondary and tertiary amines). Or: reduce a nitrile with $\mathrm{LiAlH_4}$ (no mixture).`),
      T(R`**Ffenylamin:** rhydwytho nitrobensen gyda **thun ac asid hydroclorig crynodedig**, adlifo; mae'r cynnyrch yn halen ($\mathrm{C_6H_5NH_3^+}$), felly ychwanegwch NaOH i ryddhau'r amin, yna distyllu ag ager. $\mathrm{C_6H_5NO_2 + 6[H] \to C_6H_5NH_2 + 2H_2O}$.`, R`**Phenylamine:** reduce nitrobenzene with **tin and concentrated hydrochloric acid**, reflux; the product is a salt ($\mathrm{C_6H_5NH_3^+}$), so add NaOH to release the amine, then steam distil. $\mathrm{C_6H_5NO_2 + 6[H] \to C_6H_5NH_2 + 2H_2O}$.`),
      MC(R`Pam mae amonia gormodol yn cael ei ddefnyddio gyda halogenoalcan i wneud amin cynradd?`, R`Why is excess ammonia used with a halogenoalkane to make a primary amine?`, [[R`I leihau'r siawns y bydd yr amin cynradd yn adweithio ymhellach`, R`To reduce the chance that the primary amine reacts further`], [R`I gyflymu'r adwaith`, R`To speed up the reaction`], [R`Mae amonia'n gatalydd`, R`Ammonia is a catalyst`]], R`Mae'r amin hefyd yn niwcleoffil.`, R`The amine is also a nucleophile.`)),
    P("Basigrwydd", "Basicity",
      T(R`Mae'r **pâr unig ar N** yn gallu derbyn $\mathrm{H^+}$, felly mae aminau'n **fasau**: $\mathrm{CH_3NH_2 + H_2O \rightleftharpoons CH_3NH_3^+ + OH^-}$. Maen nhw'n adweithio ag asidau i wneud halwynau. Mae cryfder y bas yn dibynnu ar **pa mor hawdd yw cael gafael ar y pâr unig**:
- grwpiau alcyl yn **gwthio electronau** at N: methylamin yn gryfach nag amonia;
- mewn ffenylamin, mae'r pâr unig yn cael ei **dynnu i'r cylch**: gwannach nag amonia.`, R`The **lone pair on N** can accept $\mathrm{H^+}$, so amines are **bases**: $\mathrm{CH_3NH_2 + H_2O \rightleftharpoons CH_3NH_3^+ + OH^-}$. They react with acids to make salts. The strength of the base depends on **how available the lone pair is**:
- alkyl groups **push electrons** towards N: methylamine is stronger than ammonia;
- in phenylamine, the lone pair is **drawn into the ring**: weaker than ammonia.`),
      MC(R`Rhowch y rhain yn nhrefn cryfder bas, y cryfaf yn gyntaf: amonia, ffenylamin, ethylamin.`, R`Put these in order of base strength, strongest first: ammonia, phenylamine, ethylamine.`, [[R`Ethylamin > amonia > ffenylamin`, R`Ethylamine > ammonia > phenylamine`], [R`Ffenylamin > amonia > ethylamin`, R`Phenylamine > ammonia > ethylamine`], [R`Amonia > ethylamin > ffenylamin`, R`Ammonia > ethylamine > phenylamine`]], R`Effaith gwthio electronau yn erbyn dadleoli.`, R`Electron-pushing effect against delocalisation.`)),
    P("Asid nitrus a llifynnau aso", "Nitrous acid and azo dyes",
      T(R`Mae **asid nitrus**, $\mathrm{HNO_2}$, yn ansefydlog, felly mae'n cael ei wneud yn y fan a'r lle: $\mathrm{NaNO_2 + HCl \to HNO_2 + NaCl}$.
- **Aminau cynradd alcyl** $\to$ alcohol $+ \mathrm{N_2}$ (swigod) $+ \mathrm{H_2O}$.
- **Ffenylamin** islaw $10\,°\mathrm{C}$ $\to$ **ïon bensendeuasoniwm**, $\mathrm{C_6H_5N_2^+}$. Uwchben $10\,°\mathrm{C}$, mae'n dadelfennu i ffenol a $\mathrm{N_2}$.`, R`**Nitrous acid**, $\mathrm{HNO_2}$, is unstable, so it is made in situ: $\mathrm{NaNO_2 + HCl \to HNO_2 + NaCl}$.
- **Primary alkyl amines** $\to$ alcohol $+ \mathrm{N_2}$ (bubbles) $+ \mathrm{H_2O}$.
- **Phenylamine** below $10\,°\mathrm{C}$ $\to$ the **benzenediazonium ion**, $\mathrm{C_6H_5N_2^+}$. Above $10\,°\mathrm{C}$, it decomposes to phenol and $\mathrm{N_2}$.`),
      T(R`**Adwaith cyplu:** mae'r ïon deuasoniwm yn electroffil gwan sy'n ymosod ar gylch wedi'i actifadu, e.e. ffenol mewn NaOH: $\mathrm{C_6H_5N_2^+ + C_6H_5OH \to C_6H_5N{=}NC_6H_4OH + H^+}$. Mae'r cynnyrch yn **llifyn aso** oren-melyn. Mae'r grŵp –N=N– yn cysylltu dau gylch, gan wneud system ddadleoledig hir sy'n amsugno golau gweladwy.`, R`**Coupling reaction:** the diazonium ion is a weak electrophile that attacks an activated ring, e.g. phenol in NaOH: $\mathrm{C_6H_5N_2^+ + C_6H_5OH \to C_6H_5N{=}NC_6H_4OH + H^+}$. The product is an orange-yellow **azo dye**. The –N=N– group links two rings, making a long delocalised system that absorbs visible light.`),
      EX(R`Disgrifiwch sut i wneud llifyn aso o ffenylamin.`, R`Describe how to make an azo dye from phenylamine.`, [R`1: ffenylamin $+$ $\mathrm{NaNO_2}$ $+$ HCl, islaw $10\,°\mathrm{C}$ (bath iâ) $\to$ halen deuasoniwm`, R`2: ychwanegu at ffenol mewn NaOH, oer $\to$ gwaddod oren (llifyn aso)`], [R`1: phenylamine $+$ $\mathrm{NaNO_2}$ $+$ HCl, below $10\,°\mathrm{C}$ (ice bath) $\to$ diazonium salt`, R`2: add to phenol in NaOH, cold $\to$ orange precipitate (azo dye)`]),
      MC(R`Beth sy'n cael ei weld pan mae ethylamin yn adweithio ag asid nitrus?`, R`What is seen when ethylamine reacts with nitrous acid?`, [[R`Swigod nwy nitrogen`, R`Bubbles of nitrogen gas`], [R`Gwaddod oren`, R`An orange precipitate`], [R`Drych arian`, R`A silver mirror`]], R`Mae halwynau deuasoniwm alcyl yn ansefydlog iawn.`, R`Alkyl diazonium salts are very unstable.`))
  ] };

  L["c-amino"] = { parts: [
    P("Asidau amino a switerïonau", "Amino acids and zwitterions",
      T(R`Mae gan **asid α-amino** grŵp amin a grŵp carbocsylig ar yr un carbon: $\mathrm{H_2NCH(R)COOH}$. Mae gan bob un (ac eithrio glysin) ganolfan girol. Mae'r grŵp –COOH yn asid a'r grŵp –$\mathrm{NH_2}$ yn fas, felly mae $\mathrm{H^+}$ yn trosglwyddo o un i'r llall, gan wneud **switerïon**: $\mathrm{H_3N^+CH(R)COO^-}$.`, R`An **α-amino acid** has an amine group and a carboxylic acid group on the same carbon: $\mathrm{H_2NCH(R)COOH}$. Each one (except glycine) has a chiral centre. The –COOH group is an acid and the –$\mathrm{NH_2}$ group is a base, so $\mathrm{H^+}$ transfers from one to the other, making a **zwitterion**: $\mathrm{H_3N^+CH(R)COO^-}$.`),
      T(R`Oherwydd yr atyniadau ïonig cryf rhwng switerïonau, mae gan asidau amino **ymdoddbwyntiau uchel** (yn aml yn dadelfennu) ac maen nhw'n **hydawdd mewn dŵr**. Mewn asid, mae'r grŵp $\mathrm{COO^-}$ yn derbyn $\mathrm{H^+}$ (catïon); mewn alcali, mae'r grŵp $\mathrm{NH_3^+}$ yn colli $\mathrm{H^+}$ (anïon).`, R`Because of the strong ionic attractions between zwitterions, amino acids have **high melting points** (they often decompose) and are **soluble in water**. In acid, the $\mathrm{COO^-}$ group accepts $\mathrm{H^+}$ (cation); in alkali, the $\mathrm{NH_3^+}$ group loses $\mathrm{H^+}$ (anion).`),
      MC(R`Ar ba ffurf mae glysin yn bodoli mewn NaOH?`, R`In what form does glycine exist in NaOH?`, [[R`$\mathrm{H_2NCH_2COO^-}$`, R`$\mathrm{H_2NCH_2COO^-}$`], [R`$\mathrm{H_3N^+CH_2COOH}$`, R`$\mathrm{H_3N^+CH_2COOH}$`], [R`$\mathrm{H_3N^+CH_2COO^-}$`, R`$\mathrm{H_3N^+CH_2COO^-}$`]], R`Mae alcali'n tynnu $\mathrm{H^+}$ o'r $\mathrm{NH_3^+}$.`, R`Alkali removes $\mathrm{H^+}$ from the $\mathrm{NH_3^+}$.`)),
    P("Peptidau", "Peptides",
      T(R`Mae dau asid amino'n uno drwy **adwaith cyddwyso**: mae –COOH un yn adweithio ag –$\mathrm{NH_2}$ y llall, gan golli $\mathrm{H_2O}$ a ffurfio **bond peptid** (bond amid), –CO–NH–. Mae cadwyn o lawer o asidau amino yn **bolypeptid**; mae protein yn un neu fwy o bolypeptidau wedi'u plygu.`, R`Two amino acids join by a **condensation reaction**: the –COOH of one reacts with the –$\mathrm{NH_2}$ of the other, losing $\mathrm{H_2O}$ and forming a **peptide bond** (amide link), –CO–NH–. A chain of many amino acids is a **polypeptide**; a protein is one or more folded polypeptides.`),
      EX(R`Lluniwch fformiwla'r deupeptid Gly-Ala (glysin gyda'i –$\mathrm{NH_2}$ yn rhydd).`, R`Draw the formula of the dipeptide Gly-Ala (glycine with its –$\mathrm{NH_2}$ free).`, [R`Glysin: $\mathrm{H_2NCH_2COOH}$; alanin: $\mathrm{H_2NCH(CH_3)COOH}$`, R`$\mathrm{H_2NCH_2CO{-}NHCH(CH_3)COOH}$ $+ \mathrm{H_2O}$`], [R`Glycine: $\mathrm{H_2NCH_2COOH}$; alanine: $\mathrm{H_2NCH(CH_3)COOH}$`, R`$\mathrm{H_2NCH_2CO{-}NHCH(CH_3)COOH}$ $+ \mathrm{H_2O}$`]),
      T(R`**Hydrolysis:** HCl crynodedig ($6$ mol dm$^{-3}$), adlifo am $24$ awr, yn torri'r bondiau peptid i roi'r asidau amino (fel catïonau). Yna gellir eu hadnabod drwy gromatograffaeth a ninhydrin.`, R`**Hydrolysis:** concentrated HCl ($6$ mol dm$^{-3}$), reflux for $24$ hours, breaks the peptide bonds to give the amino acids (as cations). They can then be identified by chromatography and ninhydrin.`),
      MC(R`Faint o dripeptidau gwahanol sy'n bosibl o dri asid amino gwahanol, gan ddefnyddio pob un unwaith?`, R`How many different tripeptides are possible from three different amino acids, using each once?`, [[R`$6$`, R`$6$`], [R`$3$`, R`$3$`], [R`$9$`, R`$9$`]], R`$3 \times 2 \times 1$.`, R`$3 \times 2 \times 1$.`)),
    P("Adeiledd proteinau ac ensymau", "Protein structure and enzymes",
      T(R`- **Cynradd:** trefn yr asidau amino (bondiau peptid).
- **Eilaidd:** y gadwyn yn ffurfio **helics α** neu **ddalen β plethedig**, wedi'u dal gan **fondiau hydrogen** rhwng C=O un bond peptid ac N–H un arall.
- **Trydyddol:** y gadwyn gyfan yn plygu'n siâp 3D, wedi'i ddal gan fondiau hydrogen, **pontydd disylffid** (–S–S– rhwng grwpiau cystein), atyniadau ïonig a grymoedd van der Waals rhwng grwpiau R.`, R`- **Primary:** the sequence of amino acids (peptide bonds).
- **Secondary:** the chain forms an **α-helix** or **β-pleated sheet**, held by **hydrogen bonds** between the C=O of one peptide bond and the N–H of another.
- **Tertiary:** the whole chain folds into a 3D shape, held by hydrogen bonds, **disulfide bridges** (–S–S– between cysteine groups), ionic attractions and van der Waals forces between R groups.`),
      T(R`Mae **ensymau** yn gatalyddion protein. Mae'r siâp trydyddol yn creu **safle actif** penodol lle mae'r swbstrad yn ffitio. Mae tymheredd uchel neu pH eithafol yn torri'r bondiau trydyddol (ond nid y bondiau peptid), gan newid siâp y safle actif: **dadnatureiddio**.`, R`**Enzymes** are protein catalysts. The tertiary shape creates a specific **active site** where the substrate fits. High temperature or extreme pH breaks the tertiary bonds (but not the peptide bonds), changing the shape of the active site: **denaturing**.`),
      MC(R`Pa fondiau **sydd ddim** yn torri pan mae ensym yn dadnatureiddio?`, R`Which bonds are **not** broken when an enzyme is denatured?`, [[R`Bondiau peptid`, R`Peptide bonds`], [R`Bondiau hydrogen`, R`Hydrogen bonds`], [R`Atyniadau ïonig`, R`Ionic attractions`]], R`Mae'r adeiledd cynradd yn aros.`, R`The primary structure stays.`))
  ] };

  L["c-synthesis"] = { parts: [
    P("Cynllunio synthesis", "Planning a synthesis",
      T(R`I gynllunio llwybr, ewch **yn ôl** o'r cynnyrch: pa grŵp gweithredol sydd ei angen, a pha adwaith sy'n ei wneud? Cofiwch yr adweithiau allweddol:
- alcen $\to$ halogenoalcan (HBr), alcohol (ager);
- halogenoalcan $\to$ alcohol ($\mathrm{OH^-}$ dyfrllyd), amin ($\mathrm{NH_3}$), nitril (KCN), alcen ($\mathrm{OH^-}$ ethanolig);
- alcohol $\to$ aldehyd/ceton/asid (deucromad);
- asid $\to$ asyl clorid ($\mathrm{PCl_5}$) $\to$ ester, amid.`, R`To plan a route, work **backwards** from the product: which functional group is needed, and which reaction makes it? Remember the key reactions:
- alkene $\to$ halogenoalkane (HBr), alcohol (steam);
- halogenoalkane $\to$ alcohol (aqueous $\mathrm{OH^-}$), amine ($\mathrm{NH_3}$), nitrile (KCN), alkene (ethanolic $\mathrm{OH^-}$);
- alcohol $\to$ aldehyde/ketone/acid (dichromate);
- acid $\to$ acyl chloride ($\mathrm{PCl_5}$) $\to$ ester, amide.`),
      T(R`**Polymerau cyddwyso:** monomerau gyda **dau** grŵp gweithredol yn uno, gan golli moleciwl bach. **Polyester:** deuasid $+$ deuol (Terylene: asid bensen-1,4-deucarbocsylig $+$ ethan-1,2-deuol). **Polyamid:** deuasid $+$ deuamin (neilon-6,6). Maen nhw'n gallu cael eu hydrolysu, felly maen nhw'n fwy bioddiraddiadwy na pholymerau adio.`, R`**Condensation polymers:** monomers with **two** functional groups join, losing a small molecule. **Polyester:** diacid $+$ diol (Terylene: benzene-1,4-dicarboxylic acid $+$ ethane-1,2-diol). **Polyamide:** diacid $+$ diamine (nylon-6,6). They can be hydrolysed, so they are more biodegradable than addition polymers.`),
      EX(R`Awgrymwch lwybr o ethen i ethyl ethanoad, gan ddefnyddio ethen fel yr unig ffynhonnell garbon.`, R`Suggest a route from ethene to ethyl ethanoate, using ethene as the only carbon source.`, [R`1: ethen $+$ ager ($\mathrm{H_3PO_4}$) $\to$ ethanol`, R`2: rhan o'r ethanol $+$ deucromad gormodol, adlifo $\to$ asid ethanoig`, R`3: asid ethanoig $+$ ethanol, $\mathrm{H_2SO_4}$ crynodedig, adlifo $\to$ ethyl ethanoad`], [R`1: ethene $+$ steam ($\mathrm{H_3PO_4}$) $\to$ ethanol`, R`2: part of the ethanol $+$ excess dichromate, reflux $\to$ ethanoic acid`, R`3: ethanoic acid $+$ ethanol, concentrated $\mathrm{H_2SO_4}$, reflux $\to$ ethyl ethanoate`]),
      MC(R`Pa foleciwl bach sy'n cael ei golli wrth wneud neilon o ddeuasyl clorid a deuamin?`, R`Which small molecule is lost when making nylon from a diacyl chloride and a diamine?`, [[R`HCl`, R`HCl`], [R`$\mathrm{H_2O}$`, R`$\mathrm{H_2O}$`], [R`$\mathrm{NH_3}$`, R`$\mathrm{NH_3}$`]], R`Asyl clorid $+$ amin $\to$ amid $+$ HCl.`, R`Acyl chloride $+$ amine $\to$ amide $+$ HCl.`)),
    P("Puro a phrofi purdeb", "Purifying and testing purity",
      T(R`**Cynnyrch hylif:** twndis gwahanu i olchi (e.e. gyda $\mathrm{NaHCO_3}$ i dynnu asid, rhyddhau'r gwasgedd yn aml), tynnu'r haen ddyfrllyd, sychu gyda $\mathrm{MgSO_4}$ anhydrus, hidlo, yna **distyllu** a chasglu ar y berwbwynt cywir.`, R`**Liquid product:** a separating funnel to wash (e.g. with $\mathrm{NaHCO_3}$ to remove acid, releasing the pressure often), remove the aqueous layer, dry with anhydrous $\mathrm{MgSO_4}$, filter, then **distil** and collect at the right boiling point.`),
      T(R`**Cynnyrch solid — ailgrisialu:**
1. Hydoddi yn y **lleiafswm** o doddydd **poeth**.
2. Hidlo'n boeth (yn tynnu amhureddau anhydawdd).
3. Oeri'n araf: mae crisialau'n ffurfio; mae amhureddau hydawdd yn aros mewn hydoddiant.
4. Hidlo dan wasgedd isel (twndis Büchner), golchi gyda thoddydd **oer**, sychu.
Prawf purdeb: **ymdoddbwynt** miniog sy'n cyfateb i'r gwerth hysbys.`, R`**Solid product — recrystallisation:**
1. Dissolve in the **minimum** of **hot** solvent.
2. Filter hot (removes insoluble impurities).
3. Cool slowly: crystals form; soluble impurities stay in solution.
4. Filter under reduced pressure (Büchner funnel), wash with **cold** solvent, dry.
Purity test: a sharp **melting point** matching the known value.`),
      MC(R`Pam mae'r crisialau'n cael eu golchi gyda thoddydd **oer**?`, R`Why are the crystals washed with **cold** solvent?`, [[R`I dynnu amhureddau o'r arwyneb heb hydoddi llawer o'r cynnyrch`, R`To remove impurities from the surface without dissolving much product`], [R`I'w sychu'n gyflymach`, R`To dry them faster`], [R`I ostwng yr ymdoddbwynt`, R`To lower the melting point`]], R`Mae'r cynnyrch yn llai hydawdd mewn toddydd oer.`, R`The product is less soluble in cold solvent.`)),
    P("NMR cydraniad uchel a chromatograffaeth", "High-resolution NMR and chromatography",
      T(R`Mewn **NMR $^1$H cydraniad uchel**, mae brig yn **hollti** gan yr atomau H ar y carbonau **cyfagos**. **Rheol $n + 1$:** os oes $n$ H cyfagos, mae $n + 1$ brig. $0 \to$ singled, $1 \to$ dwbled, $2 \to$ tripled, $3 \to$ pedwarawd. Dydy H mewn O–H ddim fel arfer yn hollti nac yn cael ei hollti. Defnyddiwch y Llyfryn Data ar gyfer syfliadau cemegol.`, R`In **high-resolution $^1$H NMR**, a peak is **split** by the H atoms on **adjacent** carbons. **$n + 1$ rule:** if there are $n$ adjacent H, there are $n + 1$ peaks. $0 \to$ singlet, $1 \to$ doublet, $2 \to$ triplet, $3 \to$ quartet. H in O–H usually doesn't split or get split. Use the Data Booklet for chemical shifts.`),
      EX(R`Rhagfynegwch y sbectrwm NMR $^1$H cydraniad uchel ar gyfer ethyl ethanoad, $\mathrm{CH_3COOCH_2CH_3}$.`, R`Predict the high-resolution $^1$H NMR spectrum for ethyl ethanoate, $\mathrm{CH_3COOCH_2CH_3}$.`, [R`$\mathrm{CH_3CO}$: $3$H, singled (dim H cyfagos), $\delta \approx 2.0$`, R`$\mathrm{OCH_2}$: $2$H, pedwarawd ($3$ H cyfagos), $\delta \approx 4.1$`, R`$\mathrm{CH_2CH_3}$: $3$H, tripled ($2$ H cyfagos), $\delta \approx 1.3$`], [R`$\mathrm{CH_3CO}$: $3$H, singlet (no adjacent H), $\delta \approx 2.0$`, R`$\mathrm{OCH_2}$: $2$H, quartet ($3$ adjacent H), $\delta \approx 4.1$`, R`$\mathrm{CH_2CH_3}$: $3$H, triplet ($2$ adjacent H), $\delta \approx 1.3$`]),
      T(R`**Cromatograffaeth:** mae cydrannau'n gwahanu oherwydd bod ganddyn nhw hydoddedd gwahanol yn y wedd symudol ac atyniad gwahanol at y wedd sefydlog. $R_f = \dfrac{\text{pellter y smotyn}}{\text{pellter y toddydd}}$. Mae smotiau di-liw (asidau amino) yn cael eu datgelu gyda **ninhydrin**. **Dwy ffordd:** troi'r papur $90°$ a rhedeg mewn ail doddydd. **GC:** mae amser cadw'n adnabod cydrannau; mae arwynebedd y brig yn rhoi'r swm cymharol.`, R`**Chromatography:** components separate because they have different solubility in the mobile phase and different attraction to the stationary phase. $R_f = \dfrac{\text{spot distance}}{\text{solvent distance}}$. Colourless spots (amino acids) are revealed with **ninhydrin**. **Two-way:** turn the paper $90°$ and run in a second solvent. **GC:** retention time identifies components; peak area gives the relative amount.`),
      MC(R`Mewn NMR $^1$H cydraniad uchel, sut mae brig y $\mathrm{CH}$ yn 2-bromopropan, $\mathrm{(CH_3)_2CHBr}$, yn ymddangos?`, R`In high-resolution $^1$H NMR, how does the $\mathrm{CH}$ peak in 2-bromopropane, $\mathrm{(CH_3)_2CHBr}$, appear?`, [[R`Septed ($7$ brig)`, R`Septet ($7$ peaks)`], [R`Dwbled`, R`Doublet`], [R`Pedwarawd`, R`Quartet`]], R`$6$ H cyfagos: $6 + 1 = 7$.`, R`$6$ adjacent H: $6 + 1 = 7$.`))
  ] };
})();
