// A level Psychology, Unit 2 lessons: debates, key studies and research methods. Welsh is a first draft.
(() => {
  const R = String.raw;
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });
  // Shared plan for a 20-mark debate answer.
  const DEB = (cy, en) => EX(cy, en,
    [R`**Cyflwyniad:** esboniwch beth yw'r ddadl a pham mae'n bwysig heddiw.`, R`**Ochr 1:** dau neu dri phwynt gyda **thystiolaeth** (astudiaethau, enghreifftiau).`, R`**Ochr 2:** dau neu dri phwynt gyda thystiolaeth.`, R`**Goblygiadau:** moesegol, economaidd a chymdeithasol.`, R`**Casgliad rhesymegol:** pwyso a mesur, nid ailadrodd.`],
    [R`**Introduction:** explain what the debate is and why it matters today.`, R`**Side 1:** two or three points with **evidence** (studies, examples).`, R`**Side 2:** two or three points with evidence.`, R`**Implications:** ethical, economic and social.`, R`**Reasoned conclusion:** weigh up, don't just repeat.`]);

  L["yp-d-neuro"] = { parts: [
    P("Beth yw'r cwestiwn moesegol?", "What is the ethical question?",
      T(R`Gall niwrowyddoniaeth **weld** gweithgarwch yr ymennydd (fMRI, PET) a'i **newid** (cyffuriau, ysgogi). Mae'r ddadl am **ddefnyddiau**: diagnosis a thriniaeth (derbyniol iawn) yn erbyn canfod celwydd, rhagweld trosedd neu wella gallu pobl iach (dadleuol).`, R`Neuroscience can **see** brain activity (fMRI, PET) and **change** it (drugs, stimulation). The debate is about **uses**: diagnosis and treatment (widely acceptable) versus lie detection, predicting crime or enhancing healthy people (controversial).`),
      MC(R`Pa ddefnydd sydd fwyaf dadleuol?`, R`Which use is most controversial?`, [[R`Sganio pobl i ragweld a fyddant yn troseddu yn y dyfodol`, R`Scanning people to predict whether they will offend in the future`], [R`Canfod strôc`, R`Detecting a stroke`], [R`Cynllunio llawdriniaeth ar diwmor`, R`Planning surgery on a tumour`]], R`Labelu cyn gweithred.`, R`Labelling before any act.`)),
    P("Ysgrifennu'r ddadl", "Writing the debate",
      T(R`Defnyddiwch **Raine et al.** fel tystiolaeth bod gwahaniaethau'n bodoli, ond hefyd ei **gyfyngiadau** (cydberthynol, NGRI). Trafodwch **ewyllys rydd** a chyfrifoldeb yn y llys, **preifatrwydd** data ymennydd, ac **anghydraddoldeb** gwella gwybyddol.`, R`Use **Raine et al.** as evidence that differences exist, but also its **limitations** (correlational, NGRI). Discuss **free will** and responsibility in court, the **privacy** of brain data, and the **inequality** of cognitive enhancement.`),
      DEB(R`Trafodwch y ddadl am foeseg niwrowyddoniaeth. [$20$ marc]`, R`Discuss the debate about the ethics of neuroscience. [$20$ marks]`))
  ] };

  L["yp-d-mother"] = { parts: [
    P("Y ddwy ochr", "The two sides",
      T(R`**O blaid y fam:** monotropi Bowlby, amddifadedd mamol (44 o ladron), bwydo ar y fron, ocsitosin. **Yn erbyn:** ymlyniadau lluosog (Schaffer ac Emerson), tadau sensitif (Field), teuluoedd o'r un rhyw, gofal dydd o ansawdd.`, R`**For the mother:** Bowlby's monotropy, maternal deprivation (44 thieves), breastfeeding, oxytocin. **Against:** multiple attachments (Schaffer and Emerson), sensitive fathers (Field), same-sex families, quality daycare.`),
      MC(R`Pa ganfyddiad sy'n herio'r syniad bod rhaid i'r fam fod yn brif ofalwr?`, R`Which finding challenges the idea that the mother must be the primary caregiver?`, [[R`Mae sensitifrwydd y gofalwr yn bwysicach na'i rywedd`, R`The caregiver's sensitivity matters more than their gender`], [R`Mae babanod yn ffurfio un ymlyniad`, R`Babies form one attachment`], [R`Roedd lladron wedi'u gwahanu oddi wrth eu mam`, R`Thieves had been separated from their mother`]], R`Ansawdd, nid pwy.`, R`Quality, not who.`)),
    P("Goblygiadau", "Implications",
      T(R`**Economaidd:** cyflog a gyrfa mamau, cost gofal plant, angen yr economi am weithwyr. **Cymdeithasol:** rolau rhywedd, euogrwydd, absenoldeb rhiant a rennir. **Moesegol:** cyngor sy'n seiliedig ar ymchwil gyfyng.`, R`**Economic:** mothers' pay and careers, the cost of childcare, the economy's need for workers. **Social:** gender roles, guilt, shared parental leave. **Ethical:** advice based on limited research.`),
      DEB(R`Trafodwch a ddylai'r fam fod yn brif ofalwr baban. [$20$ marc]`, R`Discuss whether the mother should be an infant's primary caregiver. [$20$ marks]`))
  ] };

  L["yp-d-cond"] = { parts: [
    P("Technegau", "Techniques",
      T(R`**Economïau tocynnau**, siartiau sticeri, canmoliaeth (atgyfnerthu positif), amser allan (cosb negatif), colli breintiau. Maen nhw i gyd yn defnyddio **cyflyru gweithredol**.`, R`**Token economies**, sticker charts, praise (positive reinforcement), time out (negative punishment), losing privileges. They all use **operant conditioning**.`),
      MC(R`Pam y gallai siart sticeri leihau mwynhad plentyn o ddarllen?`, R`Why might a sticker chart reduce a child's enjoyment of reading?`, [[R`Effaith gor-gyfiawnhau: mae'r wobr allanol yn disodli'r cymhelliant mewnol`, R`The overjustification effect: the external reward replaces intrinsic motivation`], [R`Mae sticeri'n ddrud`, R`Stickers are expensive`], [R`Mae'n gosb`, R`It is a punishment`]], R`Lepper et al.`, R`Lepper et al.`)),
    P("Pwyso a mesur", "Weighing up",
      T(R`**O blaid:** effeithiol, cyson, rhad, defnyddiol ar gyfer anghenion ychwanegol. **Yn erbyn:** gor-gyfiawnhau, difodiant pan fydd gwobrau'n stopio, rheoli plant, anwybyddu achosion. **Casgliad:** offeryn tymor byr, gorau o'i gyfuno â dealltwriaeth.`, R`**For:** effective, consistent, cheap, useful for additional needs. **Against:** overjustification, extinction when rewards stop, controlling children, ignoring causes. **Conclusion:** a short-term tool, best combined with understanding.`),
      DEB(R`Trafodwch y defnydd o dechnegau cyflyru i reoli ymddygiad plant. [$20$ marc]`, R`Discuss the use of conditioning techniques to control children's behaviour. [$20$ marks]`))
  ] };

  L["yp-d-ewt"] = { parts: [
    P("Pa mor ddibynadwy?", "How reliable?",
      T(R`**Annibynadwy:** cwestiynau arweiniol (Loftus a Palmer), ffocws ar arf, gorbryder, amser, plant awgrymadwy, euogfarnau anghywir. **Dibynadwy:** tystion go iawn yn gywir (Yuille a Cutshall), cyfweliad gwybyddol, plant yn gywir gyda chwestiynau agored.`, R`**Unreliable:** leading questions (Loftus and Palmer), weapon focus, anxiety, time, suggestible children, wrongful convictions. **Reliable:** real witnesses accurate (Yuille and Cutshall), the cognitive interview, children accurate with open questions.`),
      MC(R`Sut y dylid cyfweld plentyn sy'n dyst?`, R`How should a child witness be interviewed?`, [[R`Gyda chwestiynau agored, heb bwysau, wedi'i ffilmio`, R`With open questions, without pressure, filmed`], [R`Gyda chwestiynau arweiniol i'w helpu`, R`With leading questions to help them`], [R`Yn y llys o flaen y diffynnydd`, R`In court in front of the defendant`]], R`Lleihau awgrymadwyedd.`, R`Reducing suggestibility.`)),
    P("Ysgrifennu'r ddadl", "Writing the debate",
      T(R`Cofiwch gynnwys **plant** yn benodol: mae'r fanyleb yn dweud "gan gynnwys plant". Defnyddiwch enghreifftiau o euogfarnau anghywir a'r gost i gymdeithas.`, R`Remember to include **children** specifically: the specification says "including children". Use examples of wrongful convictions and the cost to society.`),
      DEB(R`Trafodwch ddibynadwyedd tystiolaeth llygad-dystion, gan gynnwys plant. [$20$ marc]`, R`Discuss the reliability of eyewitness testimony, including children. [$20$ marks]`))
  ] };

  L["yp-d-pos"] = { parts: [
    P("Yn y gymdeithas heddiw", "In society today",
      T(R`Mae llesiant yn rhan o'r **Cwricwlwm i Gymru** ac yn cael ei fesur o dan **Ddeddf Llesiant Cenedlaethau'r Dyfodol**. Mae rhaglenni ymwybyddiaeth ofalgar mewn ysgolion a gweithleoedd. Ond mae beirniaid yn dweud bod hyn yn gallu **anwybyddu** tlodi ac anghydraddoldeb.`, R`Wellbeing is part of the **Curriculum for Wales** and is measured under the **Well-being of Future Generations Act**. There are mindfulness programmes in schools and workplaces. But critics say this can **ignore** poverty and inequality.`),
      MC(R`Pa feirniadaeth sy'n awgrymu bod seicoleg gadarnhaol yn gallu gwneud pethau'n waeth?`, R`Which criticism suggests positive psychology can make things worse?`, [[R`Gall pwysau i fod yn hapus o hyd wneud i bobl deimlo'n euog am emosiynau negyddol`, R`Pressure to be happy all the time can make people feel guilty about negative emotions`], [R`Mae'n rhy wyddonol`, R`It is too scientific`], [R`Mae'n defnyddio cyffuriau`, R`It uses drugs`]], R`Gormes meddwl yn bositif.`, R`The tyranny of positive thinking.`)),
    P("Ysgrifennu'r ddadl", "Writing the debate",
      T(R`Defnyddiwch **Myers a Diener** (beth sy'n gwneud pobl yn hapus) a thystiolaeth am **ymwybyddiaeth ofalgar**. Ar yr ochr arall, **hunan-adroddiadau**, **diwylliant** a **beio'r unigolyn**.`, R`Use **Myers and Diener** (what makes people happy) and evidence about **mindfulness**. On the other side, **self-reports**, **culture** and **blaming the individual**.`),
      DEB(R`Trafodwch berthnasedd seicoleg gadarnhaol yn y gymdeithas heddiw. [$20$ marc]`, R`Discuss the relevance of positive psychology in today's society. [$20$ marks]`))
  ] };

  L["yp-milgram"] = { parts: [
    P("Yr arbrawf", "The experiment",
      T(R`$40$ dyn, Prifysgol Yale, "athro" yn rhoi siociau ffug i "ddysgwr" (cydweithiwr). Aeth pawb i $300$ V; aeth $65\%$ i $450$ V. Roedd anogaethau safonol yn pwyso arnyn nhw i barhau.`, R`$40$ men, Yale University, a "teacher" giving fake shocks to a "learner" (confederate). All went to $300$ V; $65\%$ went to $450$ V. Standard prods pressed them to continue.`),
      MC(R`Pam roedd y siociau'n ffug?`, R`Why were the shocks fake?`, [[R`I osgoi niweidio'r dysgwr, sef cydweithiwr`, R`To avoid harming the learner, who was a confederate`], [R`Roedd siociau go iawn yn rhy ddrud`, R`Real shocks were too expensive`], [R`Doedd dim trydan`, R`There was no electricity`]], R`Ni chafodd neb sioc.`, R`Nobody was shocked.`)),
    P("Moeseg", "Ethics",
      T(R`**Twyll** (nod a siociau), **gofid**, **hawl i dynnu'n ôl** wedi'i thanseilio. **Ond:** ôl-drafodaeth, cyfarfod â'r dysgwr, $84\%$ yn falch. Gofynnwch: a oedd y buddion (deall ufudd-dod) yn cyfiawnhau'r costau?`, R`**Deception** (the aim and the shocks), **distress**, the **right to withdraw** undermined. **But:** debriefing, meeting the learner, $84\%$ glad. Ask: did the benefits (understanding obedience) justify the costs?`),
      EX(R`Mae Milgram yn cael ei feirniadu am dorri'r hawl i dynnu'n ôl. Esboniwch pam. [$3$ marc]`, R`Milgram is criticised for breaking the right to withdraw. Explain why. [$3$ marks]`,
        [R`Dywedwyd wrth y cyfranogwyr y gallent adael, ond roedd yr ymchwilydd yn defnyddio anogaethau i'w perswadio i barhau.`, R`Roedd yr anogaeth olaf ("Does gennych chi ddim dewis") yn awgrymu nad oedd modd stopio.`, R`Felly roedd yn anodd iawn tynnu'n ôl, yn enwedig mewn lleoliad mawreddog gyda ffigwr awdurdod.`],
        [R`Participants were told they could leave, but the experimenter used prods to persuade them to continue.`, R`The final prod ("You have no other choice") suggested stopping wasn't possible.`, R`So withdrawing was very hard, especially in a prestigious setting with an authority figure.`]))
  ] };

  L["yp-kohlberg"] = { parts: [
    P("Camau moesol", "Moral stages",
      T(R`**Cyn-gonfensiynol:** cosb a gwobr. **Confensiynol:** cymeradwyaeth eraill, cyfraith a threfn. **Ôl-gonfensiynol:** contract cymdeithasol, egwyddorion cyffredinol. Dilyniant **digyfnewid** ac yn **gyffredinol** ar draws diwylliannau.`, R`**Pre-conventional:** punishment and reward. **Conventional:** others' approval, law and order. **Post-conventional:** social contract, universal principles. An **invariant** sequence, **universal** across cultures.`),
      MC(R`"Ddylai Heinz ddim dwyn, oherwydd mae'n torri'r gyfraith ac mae angen i bawb ddilyn y gyfraith." Pa lefel?`, R`"Heinz shouldn't steal, because it breaks the law and everyone needs to follow the law." Which level?`, [[R`Confensiynol`, R`Conventional`], [R`Cyn-gonfensiynol`, R`Pre-conventional`], [R`Ôl-gonfensiynol`, R`Post-conventional`]], R`Cyfraith a threfn (cam 4).`, R`Law and order (stage 4).`)),
    P("Gwerthuso", "Evaluation",
      T(R`**Cryfder:** hydredol a thrawsddiwylliannol. **Gwendidau:** bechgyn yn unig (Gilligan), dilemâu damcaniaethol, gogwydd Gorllewinol, athreuliad.`, R`**Strength:** longitudinal and cross-cultural. **Weaknesses:** boys only (Gilligan), hypothetical dilemmas, Western bias, attrition.`),
      EX(R`Esboniwch un cryfder o ddefnyddio dull hydredol yn astudiaeth Kohlberg. [$3$ marc]`, R`Explain one strength of using a longitudinal method in Kohlberg's study. [$3$ marks]`,
        [R`Cafodd yr un bechgyn eu cyfweld bob tair blynedd.`, R`Felly gellid gweld sut roedd rhesymu **pob unigolyn** yn newid dros amser.`, R`Mae hyn yn rheoli gwahaniaethau unigol ac yn dangos bod y camau'n digwydd mewn trefn, sy'n cefnogi'r ddamcaniaeth.`],
        [R`The same boys were interviewed every three years.`, R`So it was possible to see how **each individual's** reasoning changed over time.`, R`This controls individual differences and shows the stages happen in order, supporting the theory.`]))
  ] };

  L["yp-rm-design"] = { parts: [
    P("Rhagdybiaethau", "Hypotheses",
      T(R`Mae rhagdybiaeth dda yn **brofadwy**, yn cynnwys y **ddau gyflwr** (neu'r ddau gyd-newidyn), ac mae'r newidynnau wedi'u **gweithredoli**. **Cyfeiriadol:** yn dweud pa ffordd. **Anghyfeiriadol:** dim ond y bydd gwahaniaeth. **Nwl:** dim gwahaniaeth.`, R`A good hypothesis is **testable**, includes **both conditions** (or both co-variables), and the variables are **operationalised**. **Directional:** says which way. **Non-directional:** only that there will be a difference. **Null:** no difference.`),
      MC(R`Pa ragdybiaeth sydd wedi'i gweithredoli'n dda?`, R`Which hypothesis is well operationalised?`, [[R`Bydd myfyrwyr sy'n cysgu $8$ awr yn cofio mwy o eiriau allan o $30$ na'r rhai sy'n cysgu $5$ awr`, R`Students who sleep $8$ hours will recall more words out of $30$ than those who sleep $5$ hours`], [R`Mae cwsg yn effeithio ar gof`, R`Sleep affects memory`], [R`Bydd pobl wedi blino'n anghofio pethau`, R`Tired people will forget things`]], R`Mesuradwy.`, R`Measurable.`)),
    P("Newidynnau a rheolaeth", "Variables and control",
      T(R`**IV** → newid; **DV** → mesur. **Allanol** → gallai effeithio; **dryslyd** → wedi effeithio ac yn newid gyda'r IV. Rheoli: cyfarwyddiadau safonol, yr un amgylchedd, gwrthbwyso, dyrannu ar hap.`, R`**IV** → change; **DV** → measure. **Extraneous** → could affect; **confounding** → has affected and varies with the IV. Control: standardised instructions, the same environment, counterbalancing, random allocation.`),
      EX(R`Mae ymchwilydd yn profi a yw cerddoriaeth yn effeithio ar ganolbwyntio. Mae'r grŵp cerddoriaeth yn cael ei brofi am $9$ y bore a'r grŵp tawelwch am $3$ y prynhawn. Nodwch y broblem ac awgrymwch ateb. [$3$ marc]`, R`A researcher tests whether music affects concentration. The music group is tested at $9$ am and the silence group at $3$ pm. Identify the problem and suggest a solution. [$3$ marks]`,
        [R`Mae amser y dydd yn **newidyn dryslyd**: mae'n newid gyda'r IV.`, R`Gallai blinder yn y prynhawn, nid cerddoriaeth, esbonio unrhyw wahaniaeth.`, R`Ateb: profi'r ddau grŵp ar yr un amser o'r dydd (neu ddyrannu amserau ar hap).`],
        [R`Time of day is a **confounding variable**: it varies with the IV.`, R`Afternoon tiredness, not music, could explain any difference.`, R`Solution: test both groups at the same time of day (or allocate times at random).`]))
  ] };

  L["yp-rm-methods"] = { parts: [
    P("Arbrofion", "Experiments",
      T(R`**Labordy:** rheolaeth uchel, artiffisial. **Maes:** lleoliad naturiol, IV wedi'i drin, llai o reolaeth. **Lled:** IV yn bodoli (rhywedd, oedran). **Naturiol:** IV yn newid yn naturiol. Dim ond mewn arbrofion labordy a maes y gall yr ymchwilydd **ddyrannu ar hap**.`, R`**Lab:** high control, artificial. **Field:** natural setting, IV manipulated, less control. **Quasi:** IV already exists (gender, age). **Natural:** IV changes naturally. Only in lab and field experiments can the researcher **allocate at random**.`),
      MC(R`Mae ymchwilwyr yn astudio ymddygiad plant cyn ac ar ôl i deledu gyrraedd ynys. Pa fath o arbrawf?`, R`Researchers study children's behaviour before and after TV arrives on an island. What kind of experiment?`, [[R`Naturiol`, R`Natural`], [R`Labordy`, R`Lab`], [R`Lled`, R`Quasi`]], R`Digwyddodd heb yr ymchwilydd.`, R`It happened without the researcher.`)),
    P("Dulliau eraill", "Other methods",
      T(R`**Arsylwi** (cyfranogol/anghyfranogol, cudd/agored), **hunan-adroddiadau** (holiaduron, cyfweliadau strwythuredig a lled-strwythuredig), **cydberthyniadau**, **astudiaethau achos**, **dadansoddi cynnwys**. Mae pob un yn addas i gwestiynau gwahanol.`, R`**Observation** (participant/non-participant, covert/overt), **self-reports** (questionnaires, structured and semi-structured interviews), **correlations**, **case studies**, **content analysis**. Each suits different questions.`),
      EX(R`Awgrymwch ddull i ymchwilio i sut mae disgyblion yn ymddwyn yn y ffreutur, ac esboniwch un cryfder. [$3$ marc]`, R`Suggest a method to investigate how pupils behave in the canteen, and explain one strength. [$3$ marks]`,
        [R`Arsylwi naturiol anghyfranogol cudd, gyda chategorïau ymddygiad (e.e. rhannu, gwthio, cau allan).`, R`Cryfder: mae'r disgyblion yn ymddwyn yn naturiol gan nad ydynt yn gwybod eu bod yn cael eu gwylio.`, R`Felly mae dilysrwydd ecolegol uchel a llai o nodweddion galw.`],
        [R`Covert non-participant naturalistic observation, with behavioural categories (e.g. sharing, pushing, excluding).`, R`Strength: pupils behave naturally because they don't know they're being watched.`, R`So there is high ecological validity and fewer demand characteristics.`]))
  ] };

  L["yp-rm-sampling"] = { parts: [
    P("Dulliau samplu", "Sampling methods",
      T(R`**Ar hap** (cyfle cyfartal), **cyfle** (pwy sydd ar gael), **systematig** (pob $n$fed), **haenedig** (cyfrannau + ar hap), **cwota** (cyfrannau, dim ar hap), **hunan-ddewisol** (gwirfoddolwyr), **pelen eira** (cyfranogwyr yn recriwtio eraill).`, R`**Random** (equal chance), **opportunity** (who is available), **systematic** (every $n$th), **stratified** (proportions + random), **quota** (proportions, not random), **self-selected** (volunteers), **snowball** (participants recruit others).`),
      MC(R`Mae ymchwilydd yn dewis pob $10$fed enw ar gofrestr yr ysgol. Pa ddull?`, R`A researcher picks every $10$th name on the school register. Which method?`, [[R`Systematig`, R`Systematic`], [R`Ar hap`, R`Random`], [R`Cwota`, R`Quota`]], R`Patrwm sefydlog.`, R`A fixed pattern.`)),
    P("Dyluniad arbrofol", "Experimental design",
      T(R`**Grwpiau annibynnol:** dim effeithiau trefn, ond gwahaniaethau unigol. **Mesurau ailadroddus:** dim gwahaniaethau unigol, ond effeithiau trefn (defnyddio **gwrthbwyso**). **Parau wedi'u paru:** cyfaddawd, ond yn cymryd amser.`, R`**Independent groups:** no order effects, but individual differences. **Repeated measures:** no individual differences, but order effects (use **counterbalancing**). **Matched pairs:** a compromise, but time-consuming.`),
      EX(R`Mae ysgol yn $1200$ disgybl: $300$ ym Mlwyddyn $7$. Faint o ddisgyblion Blwyddyn $7$ ddylai fod mewn sampl haenedig o $60$, a sut y dylid eu dewis? [$3$ marc]`, R`A school has $1200$ pupils: $300$ in Year $7$. How many Year $7$ pupils should be in a stratified sample of $60$, and how should they be chosen? [$3$ marks]`,
        [R`Cyfran Blwyddyn $7$: $\tfrac{300}{1200} = \tfrac{1}{4}$.`, R`$\tfrac{1}{4} \times 60 = 15$ disgybl.`, R`Dewis y $15$ **ar hap** o restr disgyblion Blwyddyn $7$ (e.e. generadur rhifau).`],
        [R`Year $7$ proportion: $\tfrac{300}{1200} = \tfrac{1}{4}$.`, R`$\tfrac{1}{4} \times 60 = 15$ pupils.`, R`Choose the $15$ **at random** from the Year $7$ list (e.g. a number generator).`]))
  ] };

  L["yp-rm-data"] = { parts: [
    P("Tuedd ganolog a gwasgariad", "Central tendency and spread",
      T(R`**Cymedr:** pob gwerth, ond eithafion yn effeithio arno. **Canolrif:** gwerth canol, gwell gydag eithafion. **Modd:** mwyaf cyffredin, ar gyfer data enwol. **Amrediad:** mwyaf $-$ lleiaf. **Gwyriad safonol:** gwasgariad o gwmpas y cymedr (mawr = sgorau wedi'u gwasgaru).`, R`**Mean:** every value, but affected by extremes. **Median:** the middle value, better with extremes. **Mode:** the most common, for nominal data. **Range:** largest $-$ smallest. **Standard deviation:** spread around the mean (large = scores spread out).`),
      MC(R`Mae gan grŵp A wyriad safonol $2.1$ a grŵp B $6.8$. Beth mae hyn yn ei ddangos?`, R`Group A has a standard deviation of $2.1$ and group B $6.8$. What does this show?`, [[R`Roedd sgorau grŵp B wedi'u gwasgaru'n llawer mwy`, R`Group B's scores were much more spread out`], [R`Cafodd grŵp B sgorau uwch`, R`Group B scored higher`], [R`Roedd grŵp A'n fwy`, R`Group A was larger`]], R`Gwasgariad, nid lefel.`, R`Spread, not level.`)),
    P("Graffiau a lefelau data", "Graphs and levels of data",
      T(R`**Siart bar:** cymharu cymedrau cyflyrau. **Histogram:** data di-dor. **Diagram gwasgariad:** cydberthyniadau. **Enwol** → modd; **trefnol** → canolrif; **cyfwng/cymarebol** → cymedr.`, R`**Bar chart:** comparing condition means. **Histogram:** continuous data. **Scatter diagram:** correlations. **Nominal** → mode; **ordinal** → median; **interval/ratio** → mean.`),
      EX(R`Cyfrifwch y cymedr, canolrif ac amrediad ar gyfer: $12, 15, 9, 15, 30, 11, 13$. Pa fesur o duedd ganolog sydd orau? [$4$ marc]`, R`Calculate the mean, median and range for: $12, 15, 9, 15, 30, 11, 13$. Which measure of central tendency is best? [$4$ marks]`,
        [R`Cymedr: $105 \div 7 = 15$.`, R`Trefn: $9, 11, 12, 13, 15, 15, 30$; canolrif $= 13$.`, R`Amrediad: $30 - 9 = 21$.`, R`Canolrif sydd orau, gan fod $30$ yn werth eithafol sy'n tynnu'r cymedr i fyny.`],
        [R`Mean: $105 \div 7 = 15$.`, R`Order: $9, 11, 12, 13, 15, 15, 30$; median $= 13$.`, R`Range: $30 - 9 = 21$.`, R`The median is best, because $30$ is an extreme value pulling the mean up.`]))
  ] };

  L["yp-rm-relval"] = { parts: [
    P("Dibynadwyedd yn erbyn dilysrwydd", "Reliability versus validity",
      T(R`**Dibynadwyedd** = cysondeb (yr un canlyniad eto). **Dilysrwydd** = cywirdeb (mesur y peth iawn). **Mewnol** a **allanol** ar gyfer y ddau. Mae dilysrwydd allanol yn cynnwys **ecolegol**, **poblogaeth** a **thymhorol**.`, R`**Reliability** = consistency (the same result again). **Validity** = accuracy (measuring the right thing). **Internal** and **external** for both. External validity includes **ecological**, **population** and **temporal**.`),
      MC(R`Mae astudiaeth o'r 1950au ar gydymffurfio efallai ddim yn wir heddiw. Pa ddilysrwydd sy'n broblem?`, R`A 1950s study on conformity may not hold true today. Which validity is a problem?`, [[R`Tymhorol`, R`Temporal`], [R`Ecolegol`, R`Ecological`], [R`Mewnol`, R`Internal`]], R`Amser.`, R`Time.`)),
    P("Bygythiadau a datrysiadau", "Threats and solutions",
      T(R`**Gogwydd ymchwilydd** → dall dwbl. **Nodweddion galw** → dall sengl, twyll bach. **Dymunoldeb cymdeithasol** → anhysbysrwydd. **Dibynadwyedd isel** → gweithdrefnau safonol, gweithredoli clir.`, R`**Researcher bias** → double-blind. **Demand characteristics** → single-blind, mild deception. **Social desirability** → anonymity. **Low reliability** → standardised procedures, clear operationalisation.`),
      EX(R`Mae holiadur am faint o alcohol mae myfyrwyr yn ei yfed yn cael ei roi wyneb yn wyneb gan athro. Esboniwch un broblem dilysrwydd ac un ffordd o'i datrys. [$3$ marc]`, R`A questionnaire about how much alcohol students drink is given face to face by a teacher. Explain one validity problem and one way to solve it. [$3$ marks]`,
        [R`**Dymunoldeb cymdeithasol**: efallai y bydd myfyrwyr yn dweud eu bod yn yfed llai er mwyn edrych yn dda o flaen athro.`, R`Felly ni fyddai'r data'n mesur yr yfed go iawn (dilysrwydd isel).`, R`Ateb: holiadur ar-lein **dienw**, heb i'r athro weld yr atebion.`],
        [R`**Social desirability**: students may say they drink less to look good in front of a teacher.`, R`So the data wouldn't measure real drinking (low validity).`, R`Solution: an **anonymous** online questionnaire, without the teacher seeing the answers.`]))
  ] };

  L["yp-rm-ethics"] = { parts: [
    P("Materion moesegol", "Ethical issues",
      T(R`**Cyfrinachedd**, **twyll**, **gofid/niwed**, **preifatrwydd**, **cydsyniad dilys**, **unigolion agored i niwed**, **hawl i dynnu'n ôl**. Mae **ôl-drafodaeth** a **phwyllgorau moeseg** yn ffyrdd o ddelio â nhw.`, R`**Confidentiality**, **deception**, **distress/harm**, **privacy**, **valid consent**, **vulnerable individuals**, **right to withdraw**. **Debriefing** and **ethics committees** are ways of dealing with them.`),
      MC(R`Mae ymchwilydd yn arsylwi pobl mewn caffi heb ddweud wrthynt. Pa fater moesegol sydd fwyaf perthnasol?`, R`A researcher observes people in a café without telling them. Which ethical issue is most relevant?`, [[R`Cydsyniad a phreifatrwydd`, R`Consent and privacy`], [R`Niwed corfforol`, R`Physical harm`], [R`Defnyddio anifeiliaid`, R`Using animals`]], R`Doedden nhw ddim yn gwybod.`, R`They didn't know.`)),
    P("Ateb cwestiwn senario", "Answering a scenario question",
      T(R`Defnyddiwch y patrwm **nodi → esbonio → datrys**: enwch y mater, esboniwch **pam** mae'n broblem **yn yr astudiaeth hon**, ac awgrymwch ffordd ymarferol o ddelio ag ef.`, R`Use the pattern **identify → explain → solve**: name the issue, explain **why** it is a problem **in this study**, and suggest a practical way to deal with it.`),
      EX(R`Mae myfyriwr eisiau profi a yw gwylio fideo trist yn newid hwyliau disgyblion Blwyddyn $9$. Nodwch ddau fater moesegol ac esboniwch sut i ddelio â nhw. [$4$ marc]`, R`A student wants to test whether watching a sad video changes Year $9$ pupils' mood. Identify two ethical issues and explain how to deal with them. [$4$ marks]`,
        [R`**Cydsyniad:** mae'r disgyblion o dan $16$ oed, felly mae angen cydsyniad **rhieni** a chytundeb y disgyblion.`, R`**Gofid:** gall y fideo eu gwneud yn drist; dewis fideo ysgafn a dangos fideo hapus wedyn.`, R`**Ôl-drafodaeth:** esbonio'r nod, gwirio eu bod yn iawn, a rhoi cyfle i dynnu eu data'n ôl.`, R`**Hawl i dynnu'n ôl:** dweud wrthynt y gallant stopio ar unrhyw adeg heb esbonio.`],
        [R`**Consent:** the pupils are under $16$, so **parental** consent and the pupils' agreement are needed.`, R`**Distress:** the video may make them sad; choose a mild video and show a happy one afterwards.`, R`**Debrief:** explain the aim, check they are fine, and give a chance to withdraw their data.`, R`**Right to withdraw:** tell them they can stop at any time without explaining.`]))
  ] };
})();
