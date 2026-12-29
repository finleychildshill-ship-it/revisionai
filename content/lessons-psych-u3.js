// A level Psychology, Unit 3 lessons: behaviours (explanations and modification) and controversies. Welsh is a first draft.
(() => {
  const R = String.raw;
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });
  // Plan for a Section A part (b) evaluation answer (15 marks).
  const EVAL = (cy, en, pcy, pen) => EX(cy, en,
    [R`Dewiswch **ddau neu dri** esboniad o'r mathau gwahanol (biolegol, gwahaniaethau unigol, cymdeithasol).`, ...pcy, R`Cymharwch yr esboniadau (e.e. natur yn erbyn magwraeth, lleihaol yn erbyn holistig).`, R`Casgliad: pa esboniad sydd gryfaf, neu pam mai cyfuniad sydd orau (model diathesis-straen).`],
    [R`Choose **two or three** explanations of different types (biological, individual differences, social).`, ...pen, R`Compare the explanations (e.g. nature versus nurture, reductionist versus holistic).`, R`Conclusion: which explanation is strongest, or why a combination is best (a diathesis-stress model).`]);
  // Plan for a Section B controversy essay (25 marks).
  const ESSAY = (cy, en, pcy, pen) => EX(cy, en,
    [R`**Cyflwyniad:** diffiniwch y mater (AO1).`, ...pcy, R`**Gwerthuso** (AO3): dwy ochr, gyda dadleuon rhesymegol.`, R`**Casgliad:** atebwch y cwestiwn yn uniongyrchol.`],
    [R`**Introduction:** define the issue (AO1).`, ...pen, R`**Evaluate** (AO3): both sides, with reasoned arguments.`, R`**Conclusion:** answer the question directly.`]);

  L["yp-addict"] = { parts: [
    P("Pam mae pobl yn mynd yn gaeth?", "Why do people become addicted?",
      T(R`**Biolegol:** genynnau (DRD2), model clefyd yr ymennydd, dopamin yn y llwybr gwobrwyo. **Gwahaniaethau unigol:** gogwyddion gwybyddol, dibyniaeth ar y maes, personoliaeth gaethiwus Lang. **Cymdeithasol:** cyd-forbidrwydd, pwysau cyfoedion, y cyfryngau.`, R`**Biological:** genes (DRD2), the brain disease model, dopamine in the reward pathway. **Individual differences:** cognitive biases, field dependence, Lang's addictive personality. **Social:** co-morbidity, peer pressure, the media.`),
      MC(R`Mae Twm yn dechrau gamblo ar ôl gweld llawer o hysbysebion yn ystod gemau pêl-droed. Pa esboniad?`, R`Twm starts gambling after seeing many adverts during football matches. Which explanation?`, [[R`Rôl y cyfryngau (cymdeithasol)`, R`The role of the media (social)`], [R`Genynnau caethiwed`, R`Addiction genes`], [R`Dibyniaeth ar y maes`, R`Field dependence`]], R`Hysbysebion.`, R`Adverts.`)),
    P("Addasu ac ateb arholiad", "Modification and the exam answer",
      T(R`**Agonydd** (methadon) yn lleihau diddyfnu; **antagonydd** (naltrecson) yn rhwystro'r uchafbwynt; **therapi gwrthgas** (Antabuse) yn paru alcohol â chyfog. Mae pob un yn trin y **symptomau** yn fwy na'r achosion.`, R`An **agonist** (methadone) reduces withdrawal; an **antagonist** (naltrexone) blocks the high; **aversion therapy** (Antabuse) pairs alcohol with nausea. Each treats the **symptoms** more than the causes.`),
      EVAL(R`Gwerthuswch esboniadau o ymddygiad caethiwus. [$15$ marc]`, R`Evaluate explanations of addictive behaviour. [$15$ marks]`,
        [R`**Dopamin:** yn esbonio chwant ac ail-bylu; tystiolaeth o sganiau; ond lleihaol a chydberthynol.`, R`**Lang:** yn esbonio pam nad yw pawb yn mynd yn gaeth; ond gall caethiwed newid personoliaeth (cyfeiriad achos).`, R`**Pwysau cyfoedion:** yn esbonio dechrau defnyddio; llai da am esbonio pam mae'n parhau.`],
        [R`**Dopamine:** explains craving and relapse; evidence from scans; but reductionist and correlational.`, R`**Lang:** explains why not everyone becomes addicted; but addiction may change personality (direction of cause).`, R`**Peer pressure:** explains starting to use; less good at explaining why it continues.`]))
  ] };

  L["yp-autism"] = { parts: [
    P("Esboniadau", "Explanations",
      T(R`**Biolegol:** camweithrediad yr amygdala, ïonau clorid adeg geni (modelau anifeiliaid), rhagdueddiad genetig (cydgordiad MZ > DZ). **Gwahaniaethau unigol:** rhywedd, theori meddwl (Sally-Anne), cydlyniad canolog gwan. **Cymdeithasol:** ymddygiad gwrywaidd, empatheiddio-systemeiddio, y "fam oergell" (wedi'i gwrthod).`, R`**Biological:** amygdala dysfunction, chloride ions at birth (animal models), genetic predisposition (concordance MZ > DZ). **Individual differences:** gender, theory of mind (Sally-Anne), weak central coherence. **Social:** male behaviour, empathising-systemising, the "refrigerator mother" (rejected).`),
      MC(R`Pam mae astudiaethau gefeilliaid yn cefnogi esboniad genetig?`, R`Why do twin studies support a genetic explanation?`, [[R`Mae'r cyfraddau cydgordiad yn uwch mewn gefeilliaid MZ (sy'n rhannu $100\%$ o'u genynnau) na DZ`, R`Concordance rates are higher in MZ twins (who share $100\%$ of their genes) than DZ`], [R`Mae pob gefaill yn awtistig`, R`Every twin is autistic`], [R`Mae gefeilliaid DZ yn fwy tebyg`, R`DZ twins are more alike`]], R`Rhannu genynnau.`, R`Shared genes.`)),
    P("Cymorth ac ateb arholiad", "Support and the exam answer",
      T(R`**PECS:** cyfathrebu drwy gyfnewid lluniau (atgyfnerthu). **RDI:** rhieni'n datblygu hyblygrwydd a pherthnasoedd. Wrth werthuso, ystyriwch **effeithiolrwydd**, **cost**, **pwy sy'n elwa**, a **safbwynt niwroamrywiaeth**.`, R`**PECS:** communicating by exchanging pictures (reinforcement). **RDI:** parents developing flexibility and relationships. When evaluating, consider **effectiveness**, **cost**, **who benefits**, and the **neurodiversity perspective**.`),
      EVAL(R`Gwerthuswch esboniadau o ymddygiad ar y sbectrwm awtistig. [$15$ marc]`, R`Evaluate explanations of autistic spectrum behaviour. [$15$ marks]`,
        [R`**Genetig:** tystiolaeth gefeilliaid gref; ond nid $100\%$ mewn MZ, felly mae ffactorau eraill hefyd.`, R`**Theori meddwl:** yn esbonio anawsterau cymdeithasol; ond nid yw'n esbonio ymddygiadau ailadroddus, ac mae rhai'n pasio'r prawf.`, R`**E–S:** yn esbonio'r gwahaniaeth rhywedd; ond gall atgyfnerthu stereoteipiau a thanddiagnosio merched.`],
        [R`**Genetic:** strong twin evidence; but not $100\%$ in MZ, so other factors matter too.`, R`**Theory of mind:** explains social difficulties; but not repetitive behaviours, and some pass the test.`, R`**E–S:** explains the gender difference; but may reinforce stereotypes and under-diagnosis of girls.`]))
  ] };

  L["yp-bully"] = { parts: [
    P("Esboniadau", "Explanations",
      T(R`**Biolegol:** genynnau (gefeilliaid), gwahaniaethau rhywedd esblygiadol (corfforol/perthynol), hormonau (testosteron, cortisol). **Gwahaniaethau unigol:** gogwydd priodoli gelyniaethus, narsisiaeth, theori meddwl (trinwyr oer). **Cymdeithasol:** diwylliant, mewn-grŵp/allan-grŵp, ymddieithrio moesol.`, R`**Biological:** genes (twins), evolved gender differences (physical/relational), hormones (testosterone, cortisol). **Individual differences:** hostile attribution bias, narcissism, theory of mind (cool manipulators). **Social:** culture, in-group/out-group, moral disengagement.`),
      MC(R`Mae grŵp o ffrindiau'n troi yn erbyn disgybl newydd o ysgol arall. Pa esboniad sy'n cyd-fynd orau?`, R`A group of friends turns against a new pupil from another school. Which explanation fits best?`, [[R`Mewn-grŵp/allan-grŵp (hunaniaeth gymdeithasol)`, R`In-group/out-group (social identity)`], [R`Hormonau`, R`Hormones`], [R`Narsisiaeth`, R`Narcissism`]], R`"Ni" a "nhw".`, R`"Us" and "them".`)),
    P("Ymyriadau ac ateb arholiad", "Interventions and the exam answer",
      T(R`**Olweus:** ysgol, dosbarth, unigolyn (gostyngiadau mawr yn Norwy). **CAPSLE:** deinameg pŵer a rôl y gwyliwr. Mae'r ddau'n **ysgol gyfan**, sy'n adlewyrchu esboniadau **cymdeithasol**.`, R`**Olweus:** school, class, individual (large reductions in Norway). **CAPSLE:** power dynamics and the bystander's role. Both are **whole-school**, reflecting **social** explanations.`),
      EX(R`Gwerthuswch ddau ddull o addasu ymddygiad bwlio. [$15$ marc]`, R`Evaluate two methods of modifying bullying behaviour. [$15$ marks]`,
        [R`**Olweus:** tystiolaeth gref yn Norwy; yn targedu sawl lefel; ond llai llwyddiannus mewn rhai gwledydd eraill, angen llawer o amser staff.`, R`**CAPSLE:** yn cynnwys gwylwyr, sy'n bwysig gan fod bwlio'n aml yn digwydd o flaen eraill; ond llai o dystiolaeth, ac mae angen ymrwymiad pawb.`, R`**Cymharu:** mae'r ddau'n ddrutach nag ymyriadau unigol ond yn mynd i'r afael â diwylliant yr ysgol.`, R`**Moeseg:** gall labelu bwlis; dylid cynnwys cymorth i'r bwli hefyd.`, R`**Casgliad:** dulliau ysgol gyfan yn effeithiol os oes ymrwymiad, ac os ydynt wedi'u haddasu i'r diwylliant lleol.`],
        [R`**Olweus:** strong evidence in Norway; targets several levels; but less successful in some other countries, needs a lot of staff time.`, R`**CAPSLE:** involves bystanders, which matters because bullying often happens in front of others; but less evidence, and everyone needs to commit.`, R`**Compare:** both cost more than individual interventions but tackle the school culture.`, R`**Ethics:** may label bullies; support for the bully should be included too.`, R`**Conclusion:** whole-school methods are effective if there is commitment, and if adapted to the local culture.`]))
  ] };

  L["yp-crime"] = { parts: [
    P("Esboniadau", "Explanations",
      T(R`**Biolegol:** dad-ataliad (cortecs rhagflaenol), troseddoldeb etifeddol (gefeilliaid, mabwysiadu), yr amygdala. **Gwahaniaethau unigol:** personoliaeth Eysenck (E, N, P), deallusrwydd, seicopathi. **Cymdeithasol:** cysylltiad gwahaniaethol, cymdeithasoli rhywedd, normaleiddio.`, R`**Biological:** disinhibition (prefrontal cortex), inherited criminality (twins, adoption), the amygdala. **Individual differences:** Eysenck's personality (E, N, P), intelligence, psychopathy. **Social:** differential association, gender socialisation, normalisation.`),
      MC(R`Mae bachgen yn dechrau dwyn ceir ar ôl ymuno â grŵp o ffrindiau hŷn sy'n ei ddysgu sut. Pa esboniad?`, R`A boy starts stealing cars after joining a group of older friends who teach him how. Which explanation?`, [[R`Cysylltiad gwahaniaethol`, R`Differential association`], [R`Personoliaeth Eysenck`, R`Eysenck's personality`], [R`Troseddoldeb etifeddol`, R`Inherited criminality`]], R`Dysgu technegau.`, R`Learning techniques.`)),
    P("Addasu ac ateb arholiad", "Modification and the exam answer",
      T(R`**Rheoli dicter:** sgiliau gwybyddol ac ymddygiadol (Novaco). **Cyfiawnder adferol:** cwrdd â'r dioddefwr. Mae'r ddau'n edrych ar **ymddygiad yn y dyfodol** yn hytrach na chosb yn unig.`, R`**Anger management:** cognitive and behavioural skills (Novaco). **Restorative justice:** meeting the victim. Both focus on **future behaviour** rather than just punishment.`),
      EVAL(R`Gwerthuswch esboniadau o ymddygiad troseddol. [$15$ marc]`, R`Evaluate explanations of criminal behaviour. [$15$ marks]`,
        [R`**Etifeddol:** tystiolaeth mabwysiadu; ond nid yw'n $100\%$, ac mae plant yn aml yn cael eu mabwysiadu i deuluoedd tebyg.`, R`**Eysenck:** profadwy (holiaduron); ond astudiaethau ar garcharorion, a chanlyniadau cymysg ar gyfer alldroedd.`, R`**Cysylltiad gwahaniaethol:** yn esbonio trosedd mewn teuluoedd ac ardaloedd; ond anodd ei fesur, ac nid yw'n esbonio troseddau byrbwyll.`],
        [R`**Inherited:** adoption evidence; but not $100\%$, and children are often adopted into similar families.`, R`**Eysenck:** testable (questionnaires); but studies on prisoners, and mixed results for extraversion.`, R`**Differential association:** explains crime in families and areas; but hard to measure, and doesn't explain impulsive crimes.`]))
  ] };

  L["yp-schiz"] = { parts: [
    P("Esboniadau", "Explanations",
      T(R`**Biolegol:** canabis (yn enwedig yn yr arddegau), hypothesis dopamin (symptomau positif), fentriglau mwy (symptomau negyddol). **Gwahaniaethau unigol:** anhwylder meddwl, mam sgitsoffrenogenig (wedi'i gwrthod), gwahaniaethau rhyw. **Cymdeithasol:** normau diwylliannol, teuluoedd camweithredol (cwlwm dwbl), emosiwn wedi'i fynegi.`, R`**Biological:** cannabis (especially in the teenage years), the dopamine hypothesis (positive symptoms), enlarged ventricles (negative symptoms). **Individual differences:** thought disorder, the schizophrenogenic mother (rejected), sex differences. **Social:** cultural norms, dysfunctional families (double bind), expressed emotion.`),
      MC(R`Mae cyffur sy'n rhwystro dopamin yn lleihau rhithweledigaethau. Beth mae hyn yn ei gefnogi?`, R`A drug that blocks dopamine reduces hallucinations. What does this support?`, [[R`Yr hypothesis dopamin`, R`The dopamine hypothesis`], [R`Y fam sgitsoffrenogenig`, R`The schizophrenogenic mother`], [R`Emosiwn wedi'i fynegi`, R`Expressed emotion`]], R`Ond mae dadl "triniaeth-achos".`, R`But there is a "treatment-aetiology" argument.`)),
    P("Triniaethau ac ateb arholiad", "Treatments and the exam answer",
      T(R`**Gwrthseicotigau:** effeithiol ar gyfer symptomau positif, ond sgil-effeithiau. **CBT:** lleihau gofid, ond effeithiau cymedrol. Mae'r **model diathesis-straen** yn cyfuno: tueddiad biolegol + straen cymdeithasol.`, R`**Antipsychotics:** effective for positive symptoms, but side effects. **CBT:** reduces distress, but moderate effects. The **diathesis-stress model** combines: biological vulnerability + social stress.`),
      EVAL(R`Gwerthuswch esboniadau o sgitsoffrenia. [$15$ marc]`, R`Evaluate explanations of schizophrenia. [$15$ marks]`,
        [R`**Dopamin:** cefnogaeth o gyffuriau; ond nid yw'r ffaith bod cyffur yn gweithio yn profi'r achos, ac mae glwtamad hefyd yn bwysig.`, R`**Fentriglau:** tystiolaeth o sganiau; ond gallai meddyginiaeth hirdymor achosi'r newid.`, R`**Emosiwn wedi'i fynegi:** yn rhagfynegi ail-bylu ac wedi arwain at therapi teulu; ond nid yw'n esbonio'r cychwyn cyntaf.`],
        [R`**Dopamine:** support from drugs; but a drug working doesn't prove the cause, and glutamate matters too.`, R`**Ventricles:** evidence from scans; but long-term medication may cause the change.`, R`**Expressed emotion:** predicts relapse and has led to family therapy; but doesn't explain the first onset.`]))
  ] };

  L["yp-stress"] = { parts: [
    P("Esboniadau", "Explanations",
      T(R`**Biolegol:** adrenalin (SAM), addasiad esblygiadol (ymladd neu ffoi), genynnau straen (5-HTTLPR). **Gwahaniaethau unigol:** caledwch (3 C), hunan-effeithiolrwydd, Math A/B. **Cymdeithasol:** trafferthion dyddiol, digwyddiadau bywyd (SRRS), locws rheolaeth.`, R`**Biological:** adrenaline (SAM), evolutionary adaptation (fight or flight), stress genes (5-HTTLPR). **Individual differences:** hardiness (3 Cs), self-efficacy, Type A/B. **Social:** daily hassles, life events (SRRS), locus of control.`),
      MC(R`Mae Mari'n credu bod ei llwyddiant yn dibynnu ar lwc yn unig. Beth yw hyn?`, R`Mari believes her success depends only on luck. What is this?`, [[R`Locws rheolaeth allanol`, R`An external locus of control`], [R`Locws rheolaeth mewnol`, R`An internal locus of control`], [R`Caledwch uchel`, R`High hardiness`]], R`Allanol = y tu allan i mi.`, R`External = outside me.`)),
    P("Rheoli straen ac ateb arholiad", "Managing stress and the exam answer",
      T(R`**Beta-atalyddion:** cyflym, trin symptomau corfforol. **Hyfforddiant brechu rhag straen:** tri cham, sgiliau parhaol. Cymharwch ymagwedd **fiolegol** ag ymagwedd **seicolegol**.`, R`**Beta blockers:** fast, treat physical symptoms. **Stress inoculation training:** three stages, lasting skills. Compare a **biological** approach with a **psychological** one.`),
      EX(R`Gwerthuswch ddau ddull o reoli straen. [$15$ marc]`, R`Evaluate two methods of managing stress. [$15$ marks]`,
        [R`**Beta-atalyddion:** effeithiol yn gyflym (e.e. cerddorion cyn perfformio); hawdd; ond trin symptomau'n unig, sgil-effeithiau, ac nid yw'n dysgu sgiliau.`, R`**SIT:** yn mynd i'r afael â meddyliau, sgiliau ar gyfer y dyfodol; ond yn cymryd amser, angen ymrwymiad, ac yn ddrud.`, R`**Cymharu:** beta-atalyddion ar gyfer straen tymor byr; SIT ar gyfer straen hirdymor.`, R`**Moeseg:** cydsyniad a sgil-effeithiau cyffuriau; mae SIT yn rhoi rheolaeth i'r unigolyn.`, R`**Casgliad:** gall cyfuniad fod orau: beta-atalyddion i ddechrau, SIT ar gyfer y tymor hir.`],
        [R`**Beta blockers:** quickly effective (e.g. musicians before performing); easy; but treat symptoms only, side effects, and teach no skills.`, R`**SIT:** tackles thoughts, skills for the future; but takes time, needs commitment, and is expensive.`, R`**Compare:** beta blockers for short-term stress; SIT for long-term stress.`, R`**Ethics:** consent and drug side effects; SIT gives the individual control.`, R`**Conclusion:** a combination may be best: beta blockers to start, SIT for the long term.`]))
  ] };

  L["yp-c-culture"] = { parts: [
    P("Gogwydd diwylliannol", "Cultural bias",
      T(R`Mae llawer o seicoleg yn **WEIRD**. **Ethnoganoliaeth** = barnu drwy eich diwylliant eich hun. **Etic wedi'i orfodi** = defnyddio offer un diwylliant mewn un arall. **Gwahaniaeth ≠ gogwydd**: mae gogwydd yn trin un diwylliant fel y norm.`, R`Much psychology is **WEIRD**. **Ethnocentrism** = judging by your own culture. **Imposed etic** = using one culture's tools in another. **Difference ≠ bias**: bias treats one culture as the norm.`),
      MC(R`Pa enghraifft o'r fanyleb sy'n dangos gogwydd diwylliannol posibl mewn diagnosis?`, R`Which example from the specification shows possible cultural bias in diagnosis?`, [[R`Cyfraddau diagnosis sgitsoffrenia gwahanol ymhlith grwpiau ethnig yn y DU`, R`Different schizophrenia diagnosis rates among ethnic groups in the UK`], [R`Little Albert`, R`Little Albert`], [R`Loftus a Palmer`, R`Loftus and Palmer`]], R`Uned 3.`, R`Unit 3.`)),
    P("Y traethawd", "The essay",
      T(R`Mae'r traethawd yn **synoptig**: defnyddiwch enghreifftiau o **bob uned**. Ceisiwch o leiaf **pedair** enghraifft wahanol.`, R`The essay is **synoptic**: use examples from **every unit**. Aim for at least **four** different examples.`),
      ESSAY(R`"Mae seicoleg yn wyddoniaeth Orllewinol sy'n anwybyddu gweddill y byd." Aseswch pa mor bell rydych chi'n cytuno. [$25$ marc]`, R`"Psychology is a Western science that ignores the rest of the world." Assess how far you agree. [$25$ marks]`,
        [R`**Cymhwyso** (AO2): Milgram (dynion Americanaidd), Kohlberg (camau uwch Gorllewinol), Myers a Diener (ystyr hapusrwydd), bwlio yn Japan, diagnosis sgitsoffrenia.`],
        [R`**Apply** (AO2): Milgram (American men), Kohlberg (Western higher stages), Myers and Diener (the meaning of happiness), bullying in Japan, schizophrenia diagnosis.`]))
  ] };

  L["yp-c-ethics"] = { parts: [
    P("Costau a buddion", "Costs and benefits",
      T(R`**Buddion i gymdeithas** (gwybodaeth, triniaethau, polisïau) yn erbyn **costau i gyfranogwyr** (gofid, twyll, preifatrwydd) a **chanlyniadau negyddol i gymdeithas** (camddefnydd, labelu). Mae pwyllgorau moeseg yn pwyso'r rhain.`, R`**Benefits to society** (knowledge, treatments, policies) versus **costs to participants** (distress, deception, privacy) and **negative consequences for society** (misuse, labelling). Ethics committees weigh these up.`),
      MC(R`Pa astudiaeth sy'n dangos y gall ymchwil roi pwysau niweidiol ar grŵp yn y gymdeithas?`, R`Which study shows research can put harmful pressure on a group in society?`, [[R`Bowlby (1944): pwysau ar famau sy'n gweithio`, R`Bowlby (1944): pressure on working mothers`], [R`Myers a Diener (1995)`, R`Myers and Diener (1995)`], [R`Loftus a Palmer (1974)`, R`Loftus and Palmer (1974)`]], R`Polisi.`, R`Policy.`)),
    P("Y traethawd", "The essay",
      T(R`Cofiwch y **pedair** agwedd yn y fanyleb: buddion i gymdeithas, cyfranogwyr unigol, canlyniadau negyddol i gymdeithas, defnyddio canllawiau moesegol.`, R`Remember the **four** aspects in the specification: benefits to society, individual participants, negative consequences for society, using ethical guidelines.`),
      ESSAY(R`Aseswch a yw buddion ymchwil seicolegol yn cyfiawnhau ei chostau moesegol. [$25$ marc]`, R`Assess whether the benefits of psychological research justify its ethical costs. [$25$ marks]`,
        [R`**Cymhwyso** (AO2): Milgram (ufudd-dod vs gofid), Watson a Rayner (therapïau vs niwed), Bowlby (gofal plant vs pwysau ar famau), Raine (niwrowyddoniaeth vs labelu), Burger (2009) fel dewis moesegol.`],
        [R`**Apply** (AO2): Milgram (obedience vs distress), Watson and Rayner (therapies vs harm), Bowlby (childcare vs pressure on mothers), Raine (neuroscience vs labelling), Burger (2009) as an ethical alternative.`]))
  ] };

  L["yp-c-animals"] = { parts: [
    P("Anifeiliaid mewn seicoleg", "Animals in psychology",
      T(R`**Seicoleg gymharol** (anifeiliaid i ddeall pobl), **etholeg** (anifeiliaid yn eu cynefin), **anifeiliaid therapiwtig**, a **rhywogaeth-iaeth**. Mae canllawiau **BPS** a'r **3 R** yn rheoli ymchwil.`, R`**Comparative psychology** (animals to understand people), **ethology** (animals in their habitat), **therapeutic animals**, and **speciesism**. **BPS** guidelines and the **3 Rs** regulate research.`),
      MC(R`Pa ymagwedd yn Uned 1 sy'n dibynnu fwyaf ar ymchwil anifeiliaid?`, R`Which Unit 1 approach relies most on animal research?`, [[R`Ymddygiadol`, R`Behaviourist`], [R`Cadarnhaol`, R`Positive`], [R`Seicodynamig`, R`Psychodynamic`]], R`Pavlov a Skinner.`, R`Pavlov and Skinner.`)),
    P("Y traethawd", "The essay",
      T(R`Gwahaniaethwch rhwng **dadleuon gwyddonol** (a yw'n gyffredinoli?) a **dadleuon moesegol** (a yw'n iawn?). Mae'r ddau'n bwysig i'r ateb.`, R`Distinguish between **scientific arguments** (does it generalise?) and **ethical arguments** (is it right?). Both matter in the answer.`),
      ESSAY(R`Trafodwch y defnydd o anifeiliaid mewn seicoleg. [$25$ marc]`, R`Discuss the use of non-human animals in psychology. [$25$ marks]`,
        [R`**Cymhwyso** (AO2): Pavlov a Skinner (ymddygiadol), modelau anifeiliaid ar gyfer awtistiaeth (ïonau clorid), Lorenz (etholeg), cŵn therapi, dadleuon Singer a Regan.`],
        [R`**Apply** (AO2): Pavlov and Skinner (behaviourist), animal models for autism (chloride ions), Lorenz (ethology), therapy dogs, Singer's and Regan's arguments.`]))
  ] };

  L["yp-c-science"] = { parts: [
    P("A yw seicoleg yn wyddoniaeth?", "Is psychology a science?",
      T(R`**Nodweddion gwyddoniaeth:** empiriaeth, gwrthrychedd, rheolaeth, ailadrodd, ffalsifiadwyedd. **Kuhn:** cyn-wyddoniaeth (dim paradeim). **Argyfwng ailadrodd** a **gwyddoniaeth agored**.`, R`**Features of science:** empiricism, objectivity, control, replication, falsifiability. **Kuhn:** a pre-science (no paradigm). The **replication crisis** and **open science**.`),
      MC(R`Pa nodwedd o wyddoniaeth y mae Loftus a Palmer yn ei dangos yn dda?`, R`Which feature of science do Loftus and Palmer show well?`, [[R`Rheolaeth (dim ond y ferf yn newid)`, R`Control (only the verb changed)`], [R`Ffalsifiadwyedd yr anymwybod`, R`Falsifiability of the unconscious`], [R`Data ansoddol cyfoethog`, R`Rich qualitative data`]], R`Arbrawf labordy.`, R`A lab experiment.`)),
    P("Y traethawd", "The essay",
      T(R`Defnyddiwch **bob un o'r pum ymagwedd** fel tystiolaeth: maen nhw'n amrywio o wyddonol iawn (biolegol) i lai gwyddonol (seicodynamig).`, R`Use **all five approaches** as evidence: they range from very scientific (biological) to less scientific (psychodynamic).`),
      ESSAY(R`"Dylai seicoleg geisio bod yn wyddoniaeth." Aseswch pa mor bell rydych chi'n cytuno. [$25$ marc]`, R`"Psychology should try to be a science." Assess how far you agree. [$25$ marks]`,
        [R`**Cymhwyso** (AO2): Raine (sganiau), Watson a Rayner (rheolaeth), Freud (anffalsifiadwy), Myers a Diener (hunan-adroddiadau), CBT sy'n seiliedig ar dystiolaeth, yr argyfwng ailadrodd.`],
        [R`**Apply** (AO2): Raine (scans), Watson and Rayner (control), Freud (unfalsifiable), Myers and Diener (self-reports), evidence-based CBT, the replication crisis.`]))
  ] };

  L["yp-c-sexism"] = { parts: [
    P("Rhywiaeth", "Sexism",
      T(R`**Gogwydd alffa** (gorliwio gwahaniaethau) a **beta** (eu hanwybyddu), **androcentriaeth**, **heterorywiaeth**, "**anweledigrwydd**" menywod, a **chyd-destun** hanesyddol.`, R`**Alpha bias** (exaggerating differences) and **beta** (ignoring them), **androcentrism**, **heterosexism**, the "**invisibility**" of women, and historical **context**.`),
      MC(R`Mae Freud yn honni bod gan fenywod uwch-ego gwannach. Pa fath o ogwydd?`, R`Freud claims women have a weaker superego. What kind of bias?`, [[R`Gogwydd alffa`, R`Alpha bias`], [R`Gogwydd beta`, R`Beta bias`], [R`Heterorywiaeth`, R`Heterosexism`]], R`Gorliwio gwahaniaeth.`, R`Exaggerating a difference.`)),
    P("Y traethawd", "The essay",
      T(R`Dangoswch fod seicoleg wedi **newid**: mwy o fenywod yn ymchwilwyr, samplau cymysg, seicoleg ffeministaidd, ond bod gogwydd yn dal i fodoli mewn rhai meysydd.`, R`Show that psychology has **changed**: more women researchers, mixed samples, feminist psychology, but that bias still exists in some areas.`),
      ESSAY(R`Trafodwch i ba raddau mae seicoleg yn rhywiaethol. [$25$ marc]`, R`Discuss the extent to which psychology is sexist. [$25$ marks]`,
        [R`**Cymhwyso** (AO2): Milgram a Kohlberg (beta), Freud (alffa), Gilligan, Bowlby a'r "fam oergell" (beio mamau), tanddiagnosio awtistiaeth mewn merched, DSM a chyfunrywioldeb.`],
        [R`**Apply** (AO2): Milgram and Kohlberg (beta), Freud (alpha), Gilligan, Bowlby and the "refrigerator mother" (blaming mothers), under-diagnosis of autism in girls, the DSM and homosexuality.`]))
  ] };
})();
