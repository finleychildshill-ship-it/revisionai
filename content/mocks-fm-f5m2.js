// Mock exam 2, A2 Further Maths Unit 5 (Further Statistics B). Same format as mocks-physics.js (see its notes).
// Original questions in WJEC style, not WJEC papers. 80 marks, 1 h 45 min. Mixed and uneven: z-methods three times,
// one non-parametric test only. No grade boundaries.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "f5-m2", subj: "fmaths", unit: "f5", as: false, mins: 105, kit: ["pen", "paper", "calc", "formula", "tables"], total: 80,
    t: ["Arholiad ffug 2: U2 Uned 5, Ystadegaeth Bellach B", "Mock exam 2: A2 Unit 5, Further Statistics B"],
    qs: [
      // ===== Q1 (10) One-sample t-test and interval =====
      { topic: "fb-ttest", q: [R`Mae peiriant yn llenwi poteli â $5$ ml o feddyginiaeth. Mae sampl hap o $10$ potel yn rhoi'r cyfeintiau canlynol, mewn ml: $$4.8,\ 5.3,\ 5.1,\ 4.6,\ 4.9,\ 5.0,\ 4.7,\ 4.5,\ 5.2,\ 4.4$$ Gallwch dybio bod y cyfeintiau wedi'u dosrannu'n normal.`, R`A machine fills bottles with $5$ ml of medicine. A random sample of $10$ bottles gives the following volumes, in ml: $$4.8,\ 5.3,\ 5.1,\ 4.6,\ 4.9,\ 5.0,\ 4.7,\ 4.5,\ 5.2,\ 4.4$$ You may assume that the volumes are normally distributed.`],
        p: [
          { l: "(a)", ty: "text", m: 7, q: [R`Profwch, ar lefel arwyddocâd $5\%$, a yw'r peiriant yn tanlenwi'r poteli ar gyfartaledd.`, R`Test, at the $5\%$ significance level, whether the machine underfills the bottles on average.`],
            ms: [same(R`$H_0: \mu = 5$, $H_1: \mu < 5$`, 1), same(R`$\bar{x} = 4.85$`, 1), same(R`$s = 0.3028$`, 1), same(R`$t = \dfrac{4.85 - 5}{0.3028/\sqrt{10}} = -1.567$`, 1), [R`$9$ gradd rhyddid; gwerth critigol $-1.833$`, R`$9$ degrees of freedom; critical value $-1.833$`, 1], [R`$-1.567 > -1.833$, felly peidio â gwrthod $H_0$`, R`$-1.567 > -1.833$, so do not reject $H_0$`, 1], [R`Dim digon o dystiolaeth bod y peiriant yn tanlenwi`, R`Not enough evidence that the machine underfills`, 1]] },
          { l: "(b)", ty: "text", m: 3, q: [R`Cyfrifwch gyfwng hyder $95\%$ ar gyfer y cyfaint cymedrig.`, R`Calculate a $95\%$ confidence interval for the mean volume.`],
            ms: [same(R`$t_9 = 2.262$`, 1), same(R`$4.85 \pm 2.262 \times \dfrac{0.3028}{\sqrt{10}}$`, 1), same(R`$(4.633,\ 5.067)$`, 1)] }] },

      // ===== Q2 (13) Large samples: a two-sample z-test and interval =====
      { topic: "fb-ztest", q: [R`Mae ymchwilydd yn cymharu'r amser, mewn munudau, a dreulir ar waith cartref bob nos gan ddisgyblion mewn dwy ysgol. $$\text{Ysgol } P:\ n = 60,\ \bar{x} = 48.2,\ s = 6.5 \qquad \text{Ysgol } Q:\ n = 80,\ \bar{y} = 45.9,\ s = 7.2$$`, R`A researcher compares the time, in minutes, spent on homework each night by pupils in two schools. $$\text{School } P:\ n = 60,\ \bar{x} = 48.2,\ s = 6.5 \qquad \text{School } Q:\ n = 80,\ \bar{y} = 45.9,\ s = 7.2$$`],
        p: [
          { l: "(a)", ty: "text", m: 7, q: [R`Profwch, ar lefel arwyddocâd $5\%$, a oes gwahaniaeth rhwng yr amseroedd cymedrig.`, R`Test, at the $5\%$ significance level, whether there is a difference between the mean times.`],
            ms: [same(R`$H_0: \mu_P = \mu_Q$, $H_1: \mu_P 
eq \mu_Q$`, 1), same(R`$\text{SE} = \sqrt{\dfrac{6.5^2}{60} + \dfrac{7.2^2}{80}}$`, 1), same(R`$= 1.163$`, 1), same(R`$z = \dfrac{2.3}{1.163} = 1.98$`, 1), same(R`$p = 2 \times P(Z > 1.98) = 0.048$`, 1), [R`$0.048 < 0.05$, felly gwrthod $H_0$`, R`$0.048 < 0.05$, so reject $H_0$`, 1], [R`Mae tystiolaeth o wahaniaeth rhwng yr amseroedd cymedrig`, R`There is evidence of a difference between the mean times`, 1]] },
          { l: "(b)", ty: "text", m: 4, q: [R`Cyfrifwch gyfwng hyder $99\%$ ar gyfer $\mu_P - \mu_Q$. Esboniwch beth mae'r cyfwng hwn yn ei ddweud am brawf ar lefel arwyddocâd $1\%$.`, R`Calculate a $99\%$ confidence interval for $\mu_P - \mu_Q$. Explain what this interval tells you about a test at the $1\%$ significance level.`],
            ms: [same(R`$2.3 \pm 2.576 \times 1.163$`, 1), same(R`$(-0.70,\ 5.30)$`, 1), [R`Mae'r cyfwng yn cynnwys $0$`, R`The interval contains $0$`, 1], [R`felly ni fyddai $H_0$ yn cael ei wrthod ar lefel $1\%$`, R`so $H_0$ would not be rejected at the $1\%$ level`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Nid yw dosraniadau'r amseroedd yn hysbys. Esboniwch pam mae'r dadansoddiad yn dal yn ddilys.`, R`The distributions of the times are not known. Explain why the analysis is still valid.`],
            ms: [[R`Mae'r samplau'n fawr, felly yn ôl y theorem terfan canolog mae'r cymedrau sampl yn normal yn fras`, R`The samples are large, so by the central limit theorem the sample means are approximately normal`, 1], [R`ac mae amrywiannau'r samplau'n amcangyfrifon da o amrywiannau'r poblogaethau`, R`and the sample variances are good estimates of the population variances`, 1]] }] },

      // ===== Q3 (10) Combinations of normal variables =====
      { topic: "fb-comb", q: [R`Mae masau bagiau siwgr, mewn gramau, wedi'u dosrannu'n normal gyda chymedr $1005$ a gwyriad safonol $4$.`, R`The masses of bags of sugar, in grams, are normally distributed with mean $1005$ and standard deviation $4$.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Darganfyddwch y tebygolrwydd bod cyfanswm màs $10$ bag a ddewiswyd ar hap yn llai na $10\,020$ g.`, R`Find the probability that the total mass of $10$ randomly chosen bags is less than $10\,020$ g.`],
            a: [["tebygolrwydd|probability", 0.0089, 0.0004, ""]], ms: [same(R`$E = 10\,050$`, 1), same(R`$\text{Var} = 10 \times 16 = 160$`, 1), same(R`$z = \dfrac{-30}{\sqrt{160}} = -2.37$`, 1), same(R`$= 0.0089$`, 1)] },
          { l: "(b)", ty: "text", m: 6, q: [R`Mae Anwen yn pwyso un bag ac yn lluosi'r màs â $3$. Mae Ben yn pwyso tri bag gwahanol ac yn adio'r masau. Darganfyddwch y tebygolrwydd bod pob canlyniad yn fwy na $3030$ g, ac esboniwch pam mae'r atebion yn wahanol.`, R`Anwen weighs one bag and multiplies the mass by $3$. Ben weighs three different bags and adds the masses. Find the probability that each result is more than $3030$ g, and explain why the answers differ.`],
            ms: [same(R`$\text{Var}(3X) = 9 \times 16 = 144$`, 1), same(R`$P(3X > 3030) = P(Z > 1.25) = 0.106$`, 1), same(R`$\text{Var}(X_1 + X_2 + X_3) = 3 \times 16 = 48$`, 1), same(R`$P(Z > 2.17) = 0.015$`, 1), [R`Mae gan $3X$ amrywiant mwy`, R`$3X$ has a larger variance`, 1], [R`gan fod gwyriadau tri bag annibynnol yn tueddu i ganslo'i gilydd yn rhannol`, R`because the deviations of three independent bags tend partly to cancel out`, 1]] }] },

      // ===== Q4 (11) A known-variance confidence interval and sample size =====
      { topic: "fb-ci", q: [R`Mae hyd, mewn cm, dail planhigyn penodol wedi'u dosrannu'n normal gyda gwyriad safonol $2.5$ cm. Mae sampl hap o $20$ deilen yn rhoi hyd cymedrig o $31.6$ cm.`, R`The length, in cm, of the leaves of a particular plant is normally distributed with standard deviation $2.5$ cm. A random sample of $20$ leaves gives a mean length of $31.6$ cm.`],
        p: [
          { l: "(a)", ty: "text", m: 4, q: [R`Cyfrifwch gyfwng hyder $98\%$ ar gyfer hyd cymedrig y dail.`, R`Calculate a $98\%$ confidence interval for the mean length of the leaves.`],
            ms: [same(R`$z = 2.326$`, 1), same(R`$31.6 \pm 2.326 \times \dfrac{2.5}{\sqrt{20}}$`, 1), same(R`$= 31.6 \pm 1.30$`, 1), same(R`$(30.30,\ 32.90)$`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Darganfyddwch y maint sampl lleiaf sydd ei angen fel bod lled cyfwng hyder $98\%$ yn ddim mwy na $1.5$ cm.`, R`Find the smallest sample size needed so that the width of a $98\%$ confidence interval is no more than $1.5$ cm.`],
            a: [["n", 61, 0.001, ""]], ms: [same(R`$2 \times 2.326 \times \dfrac{2.5}{\sqrt{n}} \leqslant 1.5$`, 1), same(R`$\sqrt{n} \geqslant 7.754$`, 1), same(R`$n \geqslant 60.1$`, 1), same(R`$n = 61$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Mae biolegydd yn cyfrifo $15$ cyfwng hyder $98\%$ annibynnol o'r math hwn. Darganfyddwch y tebygolrwydd bod pob un ohonynt yn cynnwys y gwir gymedr.`, R`A biologist calculates $15$ independent $98\%$ confidence intervals of this type. Find the probability that all of them contain the true mean.`],
            ms: [[R`Mae pob cyfwng yn cynnwys y cymedr â thebygolrwydd $0.98$`, R`Each interval contains the mean with probability $0.98$`, 1], same(R`$0.98^{15}$`, 1), same(R`$= 0.739$`, 1)] }] },

      // ===== Q5 (12) A Wilcoxon test on paired data =====
      { topic: "fb-nonpar", q: [R`Mae $9$ disgybl yn sefyll prawf geirfa, yn defnyddio ap adolygu am wythnos, ac yna'n sefyll prawf tebyg. Eu sgoriau:

| Disgybl | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Cyn | 62 | 71 | 58 | 66 | 74 | 69 | 55 | 63 | 70 |
| Ar ôl | 65 | 70 | 63 | 72 | 73 | 75 | 61 | 62 | 78 |`, R`$9$ pupils sit a vocabulary test, use a revision app for a week, and then sit a similar test. Their scores:

| Pupil | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Before | 62 | 71 | 58 | 66 | 74 | 69 | 55 | 63 | 70 |
| After | 65 | 70 | 63 | 72 | 73 | 75 | 61 | 62 | 78 |`],
        p: [
          { l: "(a)", ty: "text", m: 9, q: [R`Defnyddiwch brawf rhengoedd arwyddedig Wilcoxon, ar lefel arwyddocâd $5\%$, i brofi a yw'r sgoriau'n tueddu i godi.`, R`Use a Wilcoxon signed-rank test, at the $5\%$ significance level, to test whether the scores tend to increase.`],
            ms: [[R`$H_0$: canolrif y gwahaniaethau $= 0$; $H_1$: canolrif $> 0$`, R`$H_0$: median difference $= 0$; $H_1$: median $> 0$`, 1], [R`Gwahaniaethau (ar ôl $-$ cyn): $3, -1, 5, 6, -1, 6, 6, -1, 8$`, R`Differences (after $-$ before): $3, -1, 5, 6, -1, 6, 6, -1, 8$`, 1], [R`Rhengoedd: y tri $1$ yn cael $2$ yr un; $3 \to 4$; $5 \to 5$; y tri $6$ yn cael $7$ yr un; $8 \to 9$`, R`Ranks: the three $1$s get $2$ each; $3 \to 4$; $5 \to 5$; the three $6$s get $7$ each; $8 \to 9$`, 2], same(R`$W_- = 2 + 2 + 2 = 6$`, 1), same(R`$W_+ = 45 - 6 = 39$`, 1), [R`Gwerth critigol ($n = 9$, $5\%$ un gynffon) $= 8$`, R`Critical value ($n = 9$, $5\%$ one-tailed) $= 8$`, 1], [R`$6 \leqslant 8$, felly gwrthod $H_0$`, R`$6 \leqslant 8$, so reject $H_0$`, 1], [R`Mae tystiolaeth bod y sgoriau'n tueddu i godi`, R`There is evidence that the scores tend to increase`, 1]] },
          { l: "(b)", ty: "text", m: 1, q: [R`A fyddai'r casgliad yr un fath gyda phrawf dwy gynffon ar lefel $5\%$? (Gwerth critigol $5$.)`, R`Would the conclusion be the same with a two-tailed test at the $5\%$ level? (Critical value $5$.)`],
            ms: [[R`Na: $6 > 5$, felly ni fyddai $H_0$ yn cael ei wrthod`, R`No: $6 > 5$, so $H_0$ would not be rejected`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Awgrymwch reswm, ar wahân i'r ap, pam gallai'r sgoriau fod wedi codi, a sut gellid gwella'r arbrawf.`, R`Suggest a reason, other than the app, why the scores might have increased, and how the experiment could be improved.`],
            ms: [[R`Er enghraifft: roedd y disgyblion wedi ymarfer y math o brawf, neu wedi dysgu mewn gwersi`, R`For example: the pupils had practised the type of test, or had learned in lessons`, 1], [R`Defnyddio grŵp rheoli nad yw'n defnyddio'r ap, wedi'i ddewis ar hap`, R`Use a randomly chosen control group that does not use the app`, 1]] }] },

      // ===== Q6 (10) Combining two estimators =====
      { topic: "fb-est", q: [R`Mae dau labordy'n mesur yr un swm $\mu$. Mae'r labordy cyntaf yn gwneud $10$ mesuriad a'r ail yn gwneud $15$, ac mae gan bob mesuriad amrywiant $\sigma^2$. Cymedrau'r samplau yw $\bar{X}_1$ a $\bar{X}_2$. Mae'r amcangyfrifydd $T = a\bar{X}_1 + (1 - a)\bar{X}_2$ yn cael ei ystyried, lle mae $a$ yn gysonyn.`, R`Two laboratories measure the same quantity $\mu$. The first laboratory makes $10$ measurements and the second makes $15$, and each measurement has variance $\sigma^2$. The sample means are $\bar{X}_1$ and $\bar{X}_2$. The estimator $T = a\bar{X}_1 + (1 - a)\bar{X}_2$ is considered, where $a$ is a constant.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Dangoswch fod $T$ yn amcangyfrifydd diduedd o $\mu$ ar gyfer pob gwerth $a$.`, R`Show that $T$ is an unbiased estimator of $\mu$ for all values of $a$.`],
            ms: [same(R`$E(T) = a\mu + (1 - a)\mu$`, 1), same(R`$= \mu$`, 1)] },
          { l: "(b)", ty: "text", m: 6, q: [R`Darganfyddwch werth $a$ sy'n gwneud $T$ yr amcangyfrifydd gorau o'r ffurf hon, a darganfyddwch amrywiant $T$ yn yr achos hwn.`, R`Find the value of $a$ which makes $T$ the best estimator of this form, and find the variance of $T$ in this case.`],
            ms: [same(R`$\text{Var}(T) = \sigma^2\left(\dfrac{a^2}{10} + \dfrac{(1 - a)^2}{15}\right)$`, 2), same(R`$\dfrac{d}{da}: \dfrac{a}{5} - \dfrac{2(1 - a)}{15} = 0$`, 1), same(R`$a = 0.4$`, 1), same(R`$\text{Var}(T) = \sigma^2(0.016 + 0.024)$`, 1), same(R`$= \dfrac{\sigma^2}{25}$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Esboniwch eich ateb i (b) yn nhermau'r holl fesuriadau.`, R`Interpret your answer to (b) in terms of all the measurements.`],
            ms: [[R`Mae $T$ yn hafal i gymedr pob un o'r $25$ mesuriad gyda'i gilydd`, R`$T$ is equal to the mean of all $25$ measurements together`, 1], [R`sydd â'r amrywiant $\dfrac{\sigma^2}{25}$`, R`which has variance $\dfrac{\sigma^2}{25}$`, 1]] }] },

      // ===== Q7 (14) A z-test with known variance =====
      { topic: "fb-ztest", q: [R`Mae'r amser, mewn munudau, y mae batri drôn yn para wedi'i ddosrannu'n normal gyda chymedr $10$ a gwyriad safonol $0.8$. Mae dyluniad newydd i fod i gynyddu'r amser cymedrig, heb newid y gwyriad safonol. Mae sampl hap o $12$ batri newydd yn rhoi cymedr o $10.42$ munud.`, R`The time, in minutes, that a drone battery lasts is normally distributed with mean $10$ and standard deviation $0.8$. A new design is meant to increase the mean time, without changing the standard deviation. A random sample of $12$ new batteries gives a mean of $10.42$ minutes.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Cyfrifwch y gwerth-$p$ ar gyfer prawf priodol, a nodwch eich casgliad ar lefel arwyddocâd $5\%$ ac ar lefel $1\%$.`, R`Calculate the $p$-value for a suitable test, and state your conclusion at the $5\%$ significance level and at the $1\%$ level.`],
            ms: [same(R`$H_0: \mu = 10$, $H_1: \mu > 10$`, 1), same(R`$z = \dfrac{10.42 - 10}{0.8/\sqrt{12}} = 1.82$`, 1), same(R`$p = 0.0345$`, 1), [R`$5\%$: $0.0345 < 0.05$, gwrthod $H_0$; tystiolaeth bod y cymedr wedi cynyddu`, R`$5\%$: $0.0345 < 0.05$, reject $H_0$; evidence that the mean has increased`, 2], [R`$1\%$: $0.0345 > 0.01$, peidio â gwrthod $H_0$`, R`$1\%$: $0.0345 > 0.01$, do not reject $H_0$`, 1]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Esboniwch pam mae prawf $z$, nid prawf $t$, yn briodol er bod y sampl yn fach.`, R`Explain why a $z$-test, not a $t$-test, is appropriate even though the sample is small.`],
            ms: [[R`Mae'r boblogaeth yn normal`, R`The population is normal`, 1], [R`ac mae'r gwyriad safonol yn hysbys, felly nid oes angen ei amcangyfrif`, R`and the standard deviation is known, so it does not need to be estimated`, 1]] },
          { l: "(c)", ty: "num", m: 4, q: [R`Ar gyfer prawf ar lefel $5\%$ gyda $12$ batri, darganfyddwch y gwerth lleiaf o $\bar{x}$ a fyddai'n arwain at wrthod $H_0$.`, R`For a test at the $5\%$ level with $12$ batteries, find the smallest value of $\bar{x}$ which would lead to $H_0$ being rejected.`],
            a: [["x̄", 10.38, 0.005, "min"]], ms: [same(R`$\dfrac{\bar{x} - 10}{0.8/\sqrt{12}} \geqslant 1.645$`, 1), same(R`$\bar{x} \geqslant 10 + 1.645 \times 0.2309$`, 2), same(R`$\bar{x} \geqslant 10.38$`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Mae'r gwneuthurwr yn honni bod y gwyriad safonol heb newid. Esboniwch effaith bosibl ar eich casgliad os yw'r honiad hwn yn anghywir.`, R`The manufacturer claims the standard deviation has not changed. Explain a possible effect on your conclusion if this claim is wrong.`],
            ms: [[R`Os yw'r gwyriad safonol newydd yn fwy, byddai'r gwerth $z$ yn llai`, R`If the new standard deviation is larger, the $z$ value would be smaller`, 1], [R`felly gallai'r canlyniad beidio â bod yn arwyddocaol (dylid defnyddio prawf $t$ gyda $s$)`, R`so the result might not be significant (a $t$-test with $s$ should be used)`, 1]] }] }
    ]
  });
})();
