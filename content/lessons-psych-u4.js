// A level Psychology, Unit 4 lessons: personal investigations, further methods and inferential statistics. Welsh is a first draft.
(() => {
  const R = String.raw;
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });

  L["yp-inv1"] = { parts: [
    P("Cynllunio'r dadansoddiad cynnwys", "Planning the content analysis",
      T(R`Penderfynwch ar **gwestiwn** (e.e. a yw chwaraewyr yn beio ffactorau allanol yn fwy ar ôl colli?), **sampl** o gyfweliadau, a **chategorïau** wedi'u gweithredoli gydag enghreifftiau. Codiwch drwy **gyfrif** pob tro mae categori'n digwydd.`, R`Decide on a **question** (e.g. do players blame external factors more after losing?), a **sample** of interviews, and operationalised **categories** with examples. Code by **counting** each time a category occurs.`),
      MC(R`Pam mae'n bwysig cael yr un nifer o gyfweliadau ar ôl ennill ac ar ôl colli?`, R`Why is it important to have the same number of interviews after winning and after losing?`, [[R`Fel bod modd cymharu'r amlderau'n deg`, R`So the frequencies can be compared fairly`], [R`Mae'n ofyniad moesegol`, R`It is an ethical requirement`], [R`I wneud y dadansoddiad yn gyflymach`, R`To make the analysis faster`]], R`Cymhariaeth deg.`, R`A fair comparison.`)),
    P("Dadansoddi a gwerthuso", "Analysing and evaluating",
      T(R`Data enwol mewn **tabl $2 \times 2$** (ennill/colli × mewnol/allanol) → **chi-sgwâr**. Gwiriwch **ddibynadwyedd rhyng-raddiwr** gyda chodiwr arall.`, R`Nominal data in a **$2 \times 2$ table** (win/lose × internal/external) → **chi-squared**. Check **inter-rater reliability** with another coder.`),
      EX(R`Disgrifiwch sut y gwnaethoch sicrhau bod eich codio'n ddibynadwy, ac awgrymwch un gwelliant. [$5$ marc]`, R`Describe how you made sure your coding was reliable, and suggest one improvement. [$5$ marks]`,
        [R`Gwnaethom ddiffinio pob categori'n glir gydag enghreifftiau cyn dechrau (gweithredoli).`, R`Codiodd dau berson yr un $10$ cyfweliad yn annibynnol.`, R`Cymharwyd y cyfrifon a chyfrifwyd cydberthyniad (e.e. $+0.85$), sy'n dangos dibynadwyedd rhyng-raddiwr da.`, R`Gwelliant: hyfforddi'r codwyr ar gyfweliadau ymarfer yn gyntaf, ac ychwanegu categori ar gyfer datganiadau "cymysg" a achosodd anghytuno.`],
        [R`We defined each category clearly with examples before starting (operationalisation).`, R`Two people coded the same $10$ interviews independently.`, R`The counts were compared and a correlation calculated (e.g. $+0.85$), showing good inter-rater reliability.`, R`Improvement: train the coders on practice interviews first, and add a category for "mixed" statements that caused disagreement.`]))
  ] };

  L["yp-inv2"] = { parts: [
    P("Cynllunio'r arbrawf", "Planning the experiment",
      T(R`**IV:** ar eich pen eich hun / gyda chynulleidfa. **DV:** sgôr wedi'i weithredoli (e.e. symiau cywir mewn $60$ eiliad). **Tasg:** dewiswch dasg **syml** os ydych yn disgwyl hwyluso, neu cymharwch dasg syml ac anodd. **Dyluniad:** mesurau ailadroddus gyda gwrthbwyso, neu grwpiau annibynnol.`, R`**IV:** alone / with an audience. **DV:** an operationalised score (e.g. sums correct in $60$ seconds). **Task:** choose a **simple** task if you expect facilitation, or compare a simple and a hard task. **Design:** repeated measures with counterbalancing, or independent groups.`),
      MC(R`Mewn mesurau ailadroddus, mae hanner y cyfranogwyr yn gwneud "ar eu pen eu hunain" yn gyntaf a'r hanner arall "gyda chynulleidfa" yn gyntaf. Pam?`, R`In repeated measures, half the participants do "alone" first and half do "audience" first. Why?`, [[R`Gwrthbwyso i gydbwyso effeithiau trefn`, R`Counterbalancing to balance order effects`], [R`I wneud yr arbrawf yn foesegol`, R`To make the experiment ethical`], [R`I gynyddu'r sampl`, R`To increase the sample`]], R`ABBA.`, R`ABBA.`)),
    P("Dadansoddi a gwerthuso", "Analysing and evaluating",
      T(R`Data **perthynol** a **threfnol** (neu uwch) → **Wilcoxon**. Data **annibynnol** → **Mann-Whitney U**. Adroddwch y **gwerth a arsylwyd**, y **gwerth critigol**, $N$, y lefel arwyddocâd, a nifer y cynffonau.`, R`**Related** and **ordinal** (or higher) data → **Wilcoxon**. **Independent** data → **Mann-Whitney U**. Report the **observed value**, the **critical value**, $N$, the significance level, and the number of tails.`),
      EX(R`Nodwch un newidyn allanol yn eich arbrawf hwyluso cymdeithasol, ac esboniwch sut y gwnaethoch ei reoli. [$3$ marc]`, R`Identify one extraneous variable in your social facilitation experiment, and explain how you controlled it. [$3$ marks]`,
        [R`Newidyn allanol: anhawster y symiau yn y ddau gyflwr.`, R`Pe bai un set yn haws, gallai hynny (nid y gynulleidfa) esbonio'r gwahaniaeth.`, R`Rheolaeth: defnyddiwyd dwy set o symiau wedi'u paru'n ofalus ar anhawster (un-digid, yr un gweithrediadau), a gwrthbwyso pa set ddaeth gyntaf.`],
        [R`Extraneous variable: the difficulty of the sums in the two conditions.`, R`If one set were easier, that (not the audience) could explain the difference.`, R`Control: two sets of sums carefully matched for difficulty (single-digit, the same operations), with counterbalancing of which set came first.`]))
  ] };

  L["yp-rm-adv"] = { parts: [
    P("Sganiau", "Scans",
      T(R`**fMRI:** ble (gofodol da), dim ymbelydredd. **EEG:** pryd (amser da), rhad. **PET:** metaboledd, ymbelydredd. **CT/MRI:** strwythur. Dewiswch y sgan sy'n **cyd-fynd â'r cwestiwn**.`, R`**fMRI:** where (good spatial), no radiation. **EEG:** when (good temporal), cheap. **PET:** metabolism, radiation. **CT/MRI:** structure. Choose the scan that **fits the question**.`),
      MC(R`Mae ymchwilydd eisiau gweld pa ran o'r ymennydd sy'n actif wrth adnabod wynebau. Pa sgan sydd orau?`, R`A researcher wants to see which part of the brain is active when recognising faces. Which scan is best?`, [[R`fMRI`, R`fMRI`], [R`EEG`, R`EEG`], [R`CT`, R`CT`]], R`Lleoliad gweithgarwch.`, R`The location of activity.`)),
    P("Hydredol a thrawsdoriadol", "Longitudinal and cross-sectional",
      T(R`**Hydredol:** yr un bobl, dros amser; athreuliad. **Trawsdoriadol:** grwpiau gwahanol, un adeg; effeithiau cohort.`, R`**Longitudinal:** the same people, over time; attrition. **Cross-sectional:** different groups, one time; cohort effects.`),
      EX(R`Mae ymchwilydd eisiau gwybod a yw defnydd cyfryngau cymdeithasol yn newid rhwng $11$ a $18$ oed. Cymharwch ddull hydredol a thrawsdoriadol ar gyfer yr astudiaeth hon. [$4$ marc]`, R`A researcher wants to know whether social media use changes between ages $11$ and $18$. Compare a longitudinal and a cross-sectional method for this study. [$4$ marks]`,
        [R`**Hydredol:** dilyn yr un disgyblion o $11$ i $18$ oed; yn dangos newid o fewn pob person.`, R`Ond yn cymryd $7$ mlynedd, gall disgyblion adael (athreuliad), a gall yr apiau newid erbyn y diwedd.`, R`**Trawsdoriadol:** cymharu grwpiau $11$, $14$ ac $18$ oed ar yr un pryd; cyflym a rhad.`, R`Ond gall gwahaniaethau fod oherwydd effeithiau cohort (e.e. cafodd plant iau ffôn yn gynharach), nid oedran.`],
        [R`**Longitudinal:** follow the same pupils from $11$ to $18$; shows change within each person.`, R`But takes $7$ years, pupils may drop out (attrition), and apps may change by the end.`, R`**Cross-sectional:** compare $11$-, $14$- and $18$-year-old groups at the same time; quick and cheap.`, R`But differences may be due to cohort effects (e.g. younger children got phones earlier), not age.`]))
  ] };

  L["yp-rm-relval2"] = { parts: [
    P("Mathau o ddibynadwyedd", "Types of reliability",
      T(R`**Rhyng-raddiwr:** dau berson yn cytuno. **Prawf-ailbrawf:** yr un prawf eto ar ôl amser. **Hollti'n hanner:** cymharu dau hanner prawf. Pob un yn defnyddio **cydberthyniad** (tua $+0.8$ = da).`, R`**Inter-rater:** two people agree. **Test-retest:** the same test again after a time. **Split-half:** comparing two halves of a test. Each uses a **correlation** (about $+0.8$ = good).`),
      MC(R`Mae dau seicolegydd yn gwylio'r un fideo ac yn cyfrif gweithredoedd ymosodol. Pa ddibynadwyedd sy'n cael ei wirio?`, R`Two psychologists watch the same video and count aggressive acts. Which reliability is being checked?`, [[R`Rhyng-raddiwr`, R`Inter-rater`], [R`Prawf-ailbrawf`, R`Test-retest`], [R`Hollti'n hanner`, R`Split-half`]], R`Dau raddiwr.`, R`Two raters.`)),
    P("Mathau o ddilysrwydd", "Types of validity",
      T(R`**Wyneb** (edrych yn iawn), **cynnwys** (pob agwedd; arbenigwyr), **cydamserol** (cydberthyn â mesur sefydledig), **rhagfynegol** (rhagweld y dyfodol), **lluniad** (mesur y cysyniad damcaniaethol).`, R`**Face** (looks right), **content** (every aspect; experts), **concurrent** (correlates with an established measure), **predictive** (predicts the future), **construct** (measures the theoretical concept).`),
      EX(R`Mae ysgol yn creu prawf newydd o hunan-barch. Esboniwch sut y gallai wirio dilysrwydd cydamserol a dibynadwyedd prawf-ailbrawf. [$4$ marc]`, R`A school creates a new self-esteem test. Explain how it could check concurrent validity and test-retest reliability. [$4$ marks]`,
        [R`**Cydamserol:** rhoi'r prawf newydd a phrawf hunan-barch sefydledig (e.e. graddfa Rosenberg) i'r un disgyblion ar yr un pryd.`, R`Cydberthyn y sgorau: cydberthyniad positif cryf = dilysrwydd cydamserol da.`, R`**Prawf-ailbrawf:** rhoi'r prawf newydd i'r un disgyblion eto ar ôl tua pythefnos.`, R`Cydberthyn y ddau set o sgorau: tua $+0.8$ neu fwy = dibynadwy.`],
        [R`**Concurrent:** give the new test and an established self-esteem test (e.g. the Rosenberg scale) to the same pupils at the same time.`, R`Correlate the scores: a strong positive correlation = good concurrent validity.`, R`**Test-retest:** give the new test to the same pupils again after about two weeks.`, R`Correlate the two sets of scores: about $+0.8$ or more = reliable.`]))
  ] };

  L["yp-rm-distrib"] = { parts: [
    P("Siapiau dosraniadau", "Shapes of distributions",
      T(R`**Normal:** cymesur, siâp cloch, cymedr = canolrif = modd. **Gogwydd positif:** cynffon i'r **dde**, modd < canolrif < cymedr (prawf anodd). **Gogwydd negatif:** cynffon i'r **chwith**, cymedr < canolrif < modd (prawf hawdd).`, R`**Normal:** symmetrical, bell-shaped, mean = median = mode. **Positive skew:** tail to the **right**, mode < median < mean (a hard test). **Negative skew:** tail to the **left**, mean < median < mode (an easy test).`),
      MC(R`Cymedr $= 45$, canolrif $= 40$, modd $= 36$. Pa siâp?`, R`Mean $= 45$, median $= 40$, mode $= 36$. Which shape?`, [[R`Gogwydd positif`, R`Positive skew`], [R`Gogwydd negatif`, R`Negative skew`], [R`Normal`, R`Normal`]], R`Cymedr yw'r mwyaf.`, R`The mean is the largest.`)),
    P("Defnyddio'r dosraniad normal", "Using the normal distribution",
      T(R`$68\%$ o fewn $\pm 1$ gwyriad safonol, $95\%$ o fewn $\pm 2$, $99.7\%$ o fewn $\pm 3$. Felly mae tua $2.5\%$ uwchlaw $+2$ wyriad safonol.`, R`$68\%$ within $\pm 1$ standard deviation, $95\%$ within $\pm 2$, $99.7\%$ within $\pm 3$. So about $2.5\%$ are above $+2$ standard deviations.`),
      EX(R`Mae sgorau ar brawf cof yn ddosraniad normal gyda chymedr $60$ a gwyriad safonol $5$. Tua pha ganran o gyfranogwyr sy'n sgorio rhwng $55$ a $70$?`, R`Scores on a memory test are normally distributed with mean $60$ and standard deviation $5$. About what percentage of participants score between $55$ and $70$?`,
        [R`$55 = 60 - 1 \times 5$ (un gwyriad safonol o dan y cymedr).`, R`$70 = 60 + 2 \times 5$ (dau wyriad safonol uwchlaw).`, R`O $-1$ i $0$: $34\%$; o $0$ i $+2$: $47.5\%$.`, R`Cyfanswm: tua $81.5\%$.`],
        [R`$55 = 60 - 1 \times 5$ (one standard deviation below the mean).`, R`$70 = 60 + 2 \times 5$ (two standard deviations above).`, R`From $-1$ to $0$: $34\%$; from $0$ to $+2$: $47.5\%$.`, R`Total: about $81.5\%$.`]))
  ] };

  L["yp-stats-choose"] = { parts: [
    P("Dewis y prawf cywir", "Choosing the right test",
      T(R`Gofynnwch dri chwestiwn: **gwahaniaeth neu gydberthyniad? dyluniad annibynnol neu berthynol? data enwol neu drefnol?** Yna: annibynnol + enwol → chi-sgwâr; perthynol + enwol → arwydd; annibynnol + trefnol → Mann-Whitney; perthynol + trefnol → Wilcoxon; cydberthyniad → Spearman.`, R`Ask three questions: **difference or correlation? independent or related design? nominal or ordinal data?** Then: independent + nominal → chi-squared; related + nominal → sign; independent + ordinal → Mann-Whitney; related + ordinal → Wilcoxon; correlation → Spearman.`),
      MC(R`Mae'r un cyfranogwyr yn graddio poen ($1$–$10$) cyn ac ar ôl ymarfer ymlacio. Pa brawf?`, R`The same participants rate pain ($1$–$10$) before and after a relaxation exercise. Which test?`, [[R`Wilcoxon`, R`Wilcoxon`], [R`Mann-Whitney U`, R`Mann-Whitney U`], [R`Chi-sgwâr`, R`Chi-squared`]], R`Perthynol + trefnol.`, R`Related + ordinal.`)),
    P("Dehongli canlyniadau", "Interpreting results",
      T(R`**R yn yr enw** (Spearman, chi-sgwâr) → gwerth a arsylwyd **$\ge$** critigol. **Dim R** (arwydd, Mann-Whitney, Wilcoxon) → **$\le$** critigol. Os yn arwyddocaol, **gwrthod** y rhagdybiaeth nwl.`, R`**R in the name** (Spearman, chi-squared) → observed value **$\ge$** critical. **No R** (sign, Mann-Whitney, Wilcoxon) → **$\le$** critical. If significant, **reject** the null hypothesis.`),
      EX(R`Mae $r_s = 0.62$; y gwerth critigol yw $0.564$ ($N = 10$, $p \le 0.05$, un gynffon). Ysgrifennwch gasgliad. [$3$ marc]`, R`$r_s = 0.62$; the critical value is $0.564$ ($N = 10$, $p \le 0.05$, one-tailed). Write a conclusion. [$3$ marks]`,
        [R`Mae'r gwerth a arsylwyd ($0.62$) yn **fwy na** neu'n hafal i'r gwerth critigol ($0.564$).`, R`Felly mae'r cydberthyniad positif yn arwyddocaol ar $p \le 0.05$.`, R`Gellir gwrthod y rhagdybiaeth nwl a derbyn y rhagdybiaeth amgen.`],
        [R`The observed value ($0.62$) is **greater than** or equal to the critical value ($0.564$).`, R`So the positive correlation is significant at $p \le 0.05$.`, R`The null hypothesis can be rejected and the alternative hypothesis accepted.`]))
  ] };

  L["yp-stats-calc"] = { parts: [
    P("Prawf arwydd a Spearman", "Sign test and Spearman",
      T(R`**Arwydd:** cyfrif $+$ a $-$, hepgor sero, $S$ = y lleiaf. **Spearman:** rhoi rheng i bob newidyn, $d$ = gwahaniaeth rhengoedd, $r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$.`, R`**Sign:** count $+$ and $-$, leave out zeros, $S$ = the smaller. **Spearman:** rank each variable, $d$ = rank difference, $r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$.`),
      EX(R`Mae $5$ myfyriwr yn cael sgorau adolygu (oriau) a sgorau prawf. Rhengoedd: A ($1, 2$), B ($2, 1$), C ($3, 3$), D ($4, 5$), E ($5, 4$). Cyfrifwch $r_s$.`, R`$5$ students have revision (hours) and test scores. Ranks: A ($1, 2$), B ($2, 1$), C ($3, 3$), D ($4, 5$), E ($5, 4$). Calculate $r_s$.`,
        [R`$d$: $-1, 1, 0, -1, 1$; $d^2$: $1, 1, 0, 1, 1$.`, R`$\sum d^2 = 4$.`, R`$r_s = 1 - \dfrac{6 \times 4}{5 \times 24} = 1 - \dfrac{24}{120}$.`, R`$= 1 - 0.2 = 0.8$ (cydberthyniad positif cryf).`],
        [R`$d$: $-1, 1, 0, -1, 1$; $d^2$: $1, 1, 0, 1, 1$.`, R`$\sum d^2 = 4$.`, R`$r_s = 1 - \dfrac{6 \times 4}{5 \times 24} = 1 - \dfrac{24}{120}$.`, R`$= 1 - 0.2 = 0.8$ (a strong positive correlation).`])),
    P("Chi-sgwâr", "Chi-squared",
      T(R`**Gwerth disgwyliedig** $E = \dfrac{\text{rhes} \times \text{colofn}}{\text{cyfanswm}}$, yna $\chi^2 = \sum \dfrac{(O - E)^2}{E}$, a $df = (r - 1)(c - 1)$.`, R`**Expected value** $E = \dfrac{\text{row} \times \text{column}}{\text{total}}$, then $\chi^2 = \sum \dfrac{(O - E)^2}{E}$, and $df = (r - 1)(c - 1)$.`),
      EX(R`Ar ôl ennill: $10$ priodoliad mewnol, $10$ allanol. Ar ôl colli: $4$ mewnol, $16$ allanol. Cyfrifwch $\chi^2$. ($df = 1$, gwerth critigol $3.84$.)`, R`After winning: $10$ internal attributions, $10$ external. After losing: $4$ internal, $16$ external. Calculate $\chi^2$. ($df = 1$, critical value $3.84$.)`,
        [R`Cyfansymiau: rhesi $20$ a $20$; colofnau mewnol $14$, allanol $26$; cyfanswm $40$.`, R`$E$: mewnol $= \tfrac{20 \times 14}{40} = 7$; allanol $= \tfrac{20 \times 26}{40} = 13$ (ar gyfer y ddwy res).`, R`$\tfrac{(10 - 7)^2}{7} + \tfrac{(10 - 13)^2}{13} + \tfrac{(4 - 7)^2}{7} + \tfrac{(16 - 13)^2}{13}$`, R`$= 1.286 + 0.692 + 1.286 + 0.692 = 3.96$`, R`$3.96 \ge 3.84$, felly mae'n arwyddocaol ar $p \le 0.05$.`],
        [R`Totals: rows $20$ and $20$; columns internal $14$, external $26$; total $40$.`, R`$E$: internal $= \tfrac{20 \times 14}{40} = 7$; external $= \tfrac{20 \times 26}{40} = 13$ (for both rows).`, R`$\tfrac{(10 - 7)^2}{7} + \tfrac{(10 - 13)^2}{13} + \tfrac{(4 - 7)^2}{7} + \tfrac{(16 - 13)^2}{13}$`, R`$= 1.286 + 0.692 + 1.286 + 0.692 = 3.96$`, R`$3.96 \ge 3.84$, so it is significant at $p \le 0.05$.`]))
  ] };
})();
