// Mock exam 2, A2 Maths Unit 4 (Applied Mathematics B). Same format as mocks-physics.js (see the notes at its top).
// Original questions in WJEC style, not WJEC papers. 80 marks, 1 h 45 min: Section A Statistics (40), Section B Mechanics (40).
// Uneven like a real paper: no correlation test or projectile this time; a differential equation and 3D vectors instead. g = 9.8 m s⁻².
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "m4-m2", subj: "maths", unit: "u4", as: false, mins: 105, kit: ["pen", "paper", "calc", "formula", "tables"], total: 80,
    t: ["Arholiad ffug 2: U2 Uned 4, Mathemateg Gymhwysol B", "Mock exam 2: A2 Unit 4, Applied Mathematics B"],
    qs: [
      // ===== Q1 (7) The continuous uniform distribution =====
      { topic: "normal", q: [R`**Adran A: Ystadegaeth.** Mae'r cwestiwn hwn yn ymwneud â'r dosraniad unffurf di-dor.`, R`**Section A: Statistics.** This question is about the continuous uniform distribution.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Mae $X$ wedi'i ddosrannu'n unffurf dros y cyfwng $[2, 14]$. Darganfyddwch gymedr $X$, amrywiant $X$ a $P(X > 11)$.`, R`$X$ is uniformly distributed over the interval $[2, 14]$. Find the mean of $X$, the variance of $X$ and $P(X > 11)$.`],
            a: [["cymedr|mean", 8, 0.001, ""], ["amrywiant|variance", 12, 0.001, ""], ["P(X > 11)", 0.25, 0.001, ""]], ms: [same(R`$E(X) = \tfrac{2 + 14}{2} = 8$`, 1), same(R`$\text{Var}(X) = \tfrac{(14 - 2)^2}{12} = 12$`, 1), same(R`$P(X > 11) = \tfrac{3}{12} = 0.25$`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Mae ffon $30$ cm o hyd yn cael ei thorri mewn pwynt ar hap. Darganfyddwch y tebygolrwydd bod y darn hirach yn fwy na $20$ cm.`, R`A stick $30$ cm long is broken at a random point. Find the probability that the longer piece is more than $20$ cm.`],
            a: [["tebygolrwydd|probability", 0.3333, 0.0005, ""]], ms: [[R`Pwynt torri $Y \sim U[0, 30]$`, R`Break point $Y \sim U[0, 30]$`, 1], [R`Darn hirach $> 20$ pan $Y < 10$ neu $Y > 20$`, R`Longer piece $> 20$ when $Y < 10$ or $Y > 20$`, 1], same(R`$\tfrac{10}{30} + \tfrac{10}{30}$`, 1), [R`Ateb: $\tfrac23$`, R`Answer: $\tfrac23$`, 1]] }] },

      // ===== Q2 (11) Normal distribution and the sample mean =====
      { topic: "normalmean", q: [R`Mae'r amser, $T$ munud, mae oedolyn yn ei gymryd i gwblhau pos wedi'i ddosrannu'n normal gyda chymedr $14.0$ a gwyriad safonol $2.5$.`, R`The time, $T$ minutes, taken by an adult to complete a puzzle is normally distributed with mean $14.0$ and standard deviation $2.5$.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch $P(T < 10)$.`, R`Find $P(T < 10)$.`], a: [["P", 0.0548, 0.0005, ""]],
            ms: [same(R`$z = \dfrac{10 - 14}{2.5} = -1.6$`, 1), same(R`$P = 0.0548$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Mae tri oedolyn yn gwneud y pos yn annibynnol. Darganfyddwch y tebygolrwydd bod pob un yn cymryd mwy na $15$ munud.`, R`Three adults do the puzzle independently. Find the probability that each of them takes more than $15$ minutes.`],
            a: [["tebygolrwydd|probability", 0.0409, 0.0005, ""]], ms: [same(R`$P(T > 15) = P(Z > 0.4) = 0.3446$`, 1), same(R`$0.3446^3$`, 1), same(R`$= 0.0409$`, 1)] },
          { l: "(c)", ty: "num", m: 3, q: [R`Mae $25$ oedolyn yn gwneud y pos. Darganfyddwch y tebygolrwydd bod eu hamser cymedrig yn fwy na $15$ munud.`, R`$25$ adults do the puzzle. Find the probability that their mean time is more than $15$ minutes.`],
            a: [["tebygolrwydd|probability", 0.0228, 0.0005, ""]], ms: [same(R`$\bar{T} \sim N\left(14.0, \dfrac{2.5^2}{25}\right)$, $\sigma_{\bar T} = 0.5$`, 1), same(R`$z = 2$`, 1), same(R`$P = 0.0228$`, 1)] },
          { l: "(d)", ty: "text", m: 3, q: [R`Esboniwch pam mae'r ateb i (c) yn llawer llai na $P(T > 15)$, ac awgrymwch pam efallai nad yw'r model normal yn hollol addas ar gyfer amseroedd cwblhau.`, R`Explain why the answer to (c) is much smaller than $P(T > 15)$, and suggest why the normal model may not be entirely suitable for completion times.`],
            ms: [[R`Mae gan gymedr y sampl wyriad safonol llai ($\sigma/\sqrt{n}$)`, R`The sample mean has a smaller standard deviation ($\sigma/\sqrt{n}$)`, 1], [R`felly mae'n llawer llai tebygol o fod ymhell o $14$`, R`so it is much less likely to be far from $14$`, 1], [R`Mae amseroedd yn debygol o fod â sgiw positif (ychydig o bobl yn cymryd amser hir iawn); ni all amseroedd fod yn negatif`, R`Times are likely to be positively skewed (a few people take a very long time); times cannot be negative`, 1]] }] },

      // ===== Q3 (12) A two-tailed test for the mean =====
      { topic: "normalmean", q: [R`Mae peiriant yn llenwi cwpanau â chyfeintiau sydd wedi'u dosrannu'n normal gyda gwyriad safonol $4$ ml. Dylai'r cyfaint cymedrig fod yn $250$ ml. Mae sampl hap o $20$ cwpan yn rhoi cyfaint cymedrig o $252.1$ ml.`, R`A machine fills cups with volumes that are normally distributed with standard deviation $4$ ml. The mean volume should be $250$ ml. A random sample of $20$ cups gives a mean volume of $252.1$ ml.`],
        p: [
          { l: "(a)", ty: "text", m: 7, q: [R`Profwch, ar lefel arwyddocâd $5\%$, a yw'r cyfaint cymedrig wedi newid.`, R`Test, at the $5\%$ significance level, whether the mean volume has changed.`],
            ms: [same(R`$H_0: \mu = 250$, $H_1: \mu \neq 250$`, 1), same(R`$\bar{X} \sim N\left(250, \dfrac{16}{20}\right)$`, 1), same(R`$z = \dfrac{252.1 - 250}{0.894} = 2.35$`, 1), same(R`$P(Z > 2.35) = 0.0094$`, 1), [R`Prawf dwy gynffon: gwerth-$p = 0.019$ (neu cymharu $0.0094$ â $0.025$)`, R`Two-tailed test: $p$-value $= 0.019$ (or compare $0.0094$ with $0.025$)`, 1], [R`$0.019 < 0.05$, felly gwrthod $H_0$`, R`$0.019 < 0.05$, so reject $H_0$`, 1], [R`Mae tystiolaeth bod y cyfaint cymedrig wedi newid`, R`There is evidence that the mean volume has changed`, 1]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Beth fyddai'r casgliad ar lefel arwyddocâd $1\%$?`, R`What would the conclusion be at the $1\%$ significance level?`],
            ms: [same(R`$0.019 > 0.01$`, 1), [R`Peidio â gwrthod $H_0$: dim digon o dystiolaeth bod y cymedr wedi newid`, R`Do not reject $H_0$: not enough evidence that the mean has changed`, 1]] },
          { l: "(c)", ty: "text", m: 3, q: [R`Darganfyddwch y gwerthoedd o gymedr y sampl a fyddai'n arwain at wrthod $H_0$ ar lefel $5\%$.`, R`Find the values of the sample mean that would lead to rejecting $H_0$ at the $5\%$ level.`],
            ms: [same(R`$250 \pm 1.96 \times 0.894$`, 1), same(R`$\bar{x} < 248.25$`, 1), [R`neu $\bar{x} > 251.75$`, R`or $\bar{x} > 251.75$`, 1]] }] },

      // ===== Q4 (10) Conditional probability =====
      { topic: "condprob", q: [R`Mewn chweched dosbarth o $120$ myfyriwr, mae $70$ yn astudio Cymraeg, $40$ yn astudio Ffrangeg, ac mae $25$ yn astudio'r ddwy.`, R`In a sixth form of $120$ students, $70$ study Welsh, $40$ study French, and $25$ study both.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Mae myfyriwr sy'n astudio Cymraeg yn cael ei ddewis ar hap. Darganfyddwch y tebygolrwydd ei fod hefyd yn astudio Ffrangeg.`, R`A student who studies Welsh is chosen at random. Find the probability that they also study French.`], a: [["tebygolrwydd|probability", 0.357, 0.001, ""]],
            ms: [same(R`$\dfrac{25}{70}$`, 1), same(R`$= 0.357$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Penderfynwch a yw astudio Cymraeg ac astudio Ffrangeg yn ddigwyddiadau annibynnol.`, R`Determine whether studying Welsh and studying French are independent events.`],
            ms: [same(R`$P(F) = \tfrac{40}{120} = 0.333 \neq P(F \mid W) = 0.357$`, 1), [R`felly nid ydynt yn annibynnol`, R`so they are not independent`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Mae dau fyfyriwr yn cael eu dewis ar hap. Darganfyddwch y tebygolrwydd nad yw'r un ohonynt yn astudio Cymraeg na Ffrangeg.`, R`Two students are chosen at random. Find the probability that neither of them studies Welsh or French.`], a: [["tebygolrwydd|probability", 0.0833, 0.0005, ""]],
            ms: [[R`Dim un o'r ddwy iaith: $120 - (70 + 40 - 25) = 35$`, R`Neither language: $120 - (70 + 40 - 25) = 35$`, 1], same(R`$\dfrac{35}{120} \times \dfrac{34}{119}$`, 1), same(R`$= 0.0833$`, 1)] },
          { l: "(d)", ty: "num", m: 3, q: [R`Mae gan $2\%$ o boblogaeth gyflwr. Mae prawf yn bositif i $95\%$ o'r bobl sydd â'r cyflwr ac i $4\%$ o'r bobl sydd hebddo. Mae person yn cael canlyniad positif. Darganfyddwch y tebygolrwydd bod ganddo'r cyflwr.`, R`$2\%$ of a population have a condition. A test is positive for $95\%$ of people with the condition and for $4\%$ of people without it. A person tests positive. Find the probability that they have the condition.`],
            a: [["tebygolrwydd|probability", 0.326, 0.001, ""]], ms: [same(R`$P(+) = 0.02 \times 0.95 + 0.98 \times 0.04 = 0.0582$`, 1), same(R`$\dfrac{0.019}{0.0582}$`, 1), same(R`$= 0.326$`, 1)] }] },

      // ===================== SECTION B: MECHANICS =====================
      // ===== Q5 (9) Friction with an angled force =====
      { topic: "friction", q: [R`**Adran B: Mecaneg.** Mae bloc â màs $5$ kg yn gorffwys ar lawr llorweddol garw. Y cyfernod ffrithiant yw $0.4$. Mae grym $P$ N, ar $30^\circ$ uwchben y llorwedd, yn cael ei roi ar y bloc.`, R`**Section B: Mechanics.** A block of mass $5$ kg rests on a rough horizontal floor. The coefficient of friction is $0.4$. A force of $P$ N, at $30^\circ$ above the horizontal, is applied to the block.`],
        p: [
          { l: "(a)", ty: "num", m: 5, q: [R`Mae'r bloc ar fin symud. Darganfyddwch $P$.`, R`The block is on the point of moving. Find $P$.`], a: [["P", 18.4, 0.1, "N"]],
            ms: [same(R`$R = 5g - P\sin 30^\circ$`, 1), same(R`$P\cos 30^\circ = 0.4R$`, 1), same(R`$P\cos 30^\circ = 0.4(49 - 0.5P)$`, 1), same(R`$P(0.866 + 0.2) = 19.6$`, 1), same(R`$P = 18.4$ N`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Esboniwch pam mae angen grym llai i symud y bloc pan mae'n cael ei dynnu ar ongl nag wrth ei dynnu'n llorweddol.`, R`Explain why a smaller force is needed to move the block when it is pulled at an angle than when it is pulled horizontally.`],
            ms: [[R`Mae cydran fertigol y grym yn lleihau'r adwaith normal`, R`The vertical component of the force reduces the normal reaction`, 1], [R`felly mae'r ffrithiant mwyaf ($\mu R$) yn llai (llorweddol: $P = 19.6$ N)`, R`so the maximum friction ($\mu R$) is smaller (horizontal: $P = 19.6$ N)`, 1]] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch gyflymiad y bloc pan mae $P = 25$.`, R`Find the acceleration of the block when $P = 25$.`], a: [["cyflymiad|acceleration", 1.41, 0.01, "m s⁻²"]],
            ms: [same(R`$5a = 25\cos 30^\circ - 0.4(49 - 12.5)$`, 1), same(R`$a = 1.41$ m s$^{-2}$`, 1)] }] },

      // ===== Q6 (10) A particle on a smooth slope =====
      { topic: "inclines", q: [R`Mae gronyn â màs $3$ kg yn cael ei ddal mewn ecwilibriwm ar blân llyfn sydd ar oledd o $20^\circ$ i'r llorwedd gan rym llorweddol $H$ N.`, R`A particle of mass $3$ kg is held in equilibrium on a smooth plane inclined at $20^\circ$ to the horizontal by a horizontal force of $H$ N.`],
        p: [
          { l: "(a)", ty: "num", m: 5, q: [R`Darganfyddwch $H$ a'r adwaith normal.`, R`Find $H$ and the normal reaction.`], a: [["H", 10.7, 0.05, "N"], ["R", 31.3, 0.1, "N"]],
            ms: [[R`Ar hyd y plân: $H\cos 20^\circ = 3g\sin 20^\circ$`, R`Along the plane: $H\cos 20^\circ = 3g\sin 20^\circ$`, 1], same(R`$H = 3g\tan 20^\circ = 10.7$ N`, 1), [R`Yn berpendicwlar i'r plân: $R = 3g\cos 20^\circ + H\sin 20^\circ$`, R`Perpendicular to the plane: $R = 3g\cos 20^\circ + H\sin 20^\circ$`, 2], same(R`$R = 31.3$ N`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Mae'r grym llorweddol yn cael ei ddisodli gan rym yn baralel i'r plân sy'n dal y gronyn mewn ecwilibriwm. Darganfyddwch y grym hwn.`, R`The horizontal force is replaced by a force parallel to the plane which holds the particle in equilibrium. Find this force.`],
            a: [["grym|force", 10.06, 0.05, "N"]], ms: [same(R`$P = 3g\sin 20^\circ$`, 1), same(R`$P = 10.1$ N`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Cymharwch yr adwaith normal yn (b) â'r adwaith yn (a), ac esboniwch y gwahaniaeth.`, R`Compare the normal reaction in (b) with that in (a), and explain the difference.`],
            ms: [same(R`(b): $R = 3g\cos 20^\circ = 27.6$ N`, 1), [R`Mae'n llai nag yn (a)`, R`It is less than in (a)`, 1], [R`Yn (a), mae gan y grym llorweddol gydran sy'n gwthio'r gronyn i mewn i'r plân; yn (b), nid oes gan y grym gydran berpendicwlar`, R`In (a), the horizontal force has a component pushing the particle into the plane; in (b), the force has no perpendicular component`, 1]] }] },

      // ===== Q7 (11) A resistive force and a differential equation =====
      { topic: "diffeq", q: [R`Mae gronyn â màs $2$ kg yn symud ar hyd llinell syth lorweddol. Yr unig rym llorweddol arno yw gwrthiant o $4v$ N, lle $v$ m s$^{-1}$ yw ei fuanedd ar amser $t$ eiliad. Pan $t = 0$, $v = 10$.`, R`A particle of mass $2$ kg moves along a straight horizontal line. The only horizontal force on it is a resistance of $4v$ N, where $v$ m s$^{-1}$ is its speed at time $t$ seconds. When $t = 0$, $v = 10$.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Ysgrifennwch hafaliad differol ar gyfer $v$ a'i ddatrys i ddangos bod $v = 10e^{-2t}$.`, R`Write down a differential equation for $v$ and solve it to show that $v = 10e^{-2t}$.`],
            ms: [same(R`$2\dfrac{dv}{dt} = -4v$`, 1), same(R`$\displaystyle\int \frac{1}{v}\,dv = \int -2\,dt$`, 1), same(R`$\ln v = -2t + c$`, 1), same(R`$t = 0$, $v = 10$: $c = \ln 10$`, 1), same(R`$v = 10e^{-2t}$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch yr amser pan mae buanedd y gronyn yn $1$ m s$^{-1}$.`, R`Find the time when the particle's speed is $1$ m s$^{-1}$.`], a: [["amser|time", 1.15, 0.01, "s"]],
            ms: [same(R`$e^{-2t} = 0.1$, $t = \tfrac12\ln 10$`, 1), same(R`$t = 1.15$ s`, 1)] },
          { l: "(c)", ty: "num", m: 3, q: [R`Dangoswch nad yw'r gronyn byth yn teithio mwy na $5$ m.`, R`Show that the particle never travels more than $5$ m.`], a: [["pellter|distance", 5, 0.001, "m"]],
            ms: [same(R`$x = \displaystyle\int_0^t 10e^{-2t}\,dt = 5\left(1 - e^{-2t}\right)$`, 2), [R`Wrth i $t \to \infty$, $x \to 5$, felly mae $x < 5$ bob amser`, R`As $t \to \infty$, $x \to 5$, so $x < 5$ always`, 1]] },
          { l: "(d)", ty: "text", m: 1, q: [R`Awgrymwch pam nad yw'r model yn realistig ar gyfer buaneddau isel iawn.`, R`Suggest why the model is not realistic at very low speeds.`],
            ms: [[R`Mae'r model yn dweud nad yw'r gronyn byth yn stopio; mewn gwirionedd byddai ffrithiant (grym cyson) yn ei stopio`, R`The model says the particle never stops; in reality friction (a constant force) would stop it`, 1]] }] },

      // ===== Q8 (10) Vectors in three dimensions =====
      { topic: "vectors3d", q: [R`Cyfesurynnau'r pwyntiau $A$ a $B$ yw $(1, 2, -1)$ a $(4, -2, 4)$.`, R`The points $A$ and $B$ have coordinates $(1, 2, -1)$ and $(4, -2, 4)$.`],
        p: [
          { l: "(a)", ty: "text", m: 2, q: [R`Darganfyddwch $\overrightarrow{AB}$ ac union werth $|\overrightarrow{AB}|$.`, R`Find $\overrightarrow{AB}$ and the exact value of $|\overrightarrow{AB}|$.`],
            ms: [same(R`$\overrightarrow{AB} = 3\mathbf{i} - 4\mathbf{j} + 5\mathbf{k}$`, 1), same(R`$|\overrightarrow{AB}| = \sqrt{50} = 5\sqrt2$`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Darganfyddwch yr ongl rhwng $\overrightarrow{AB}$ ac $\overrightarrow{OA}$.`, R`Find the angle between $\overrightarrow{AB}$ and $\overrightarrow{OA}$.`], a: [["ongl|angle", 125.3, 0.1, "°"]],
            ms: [same(R`$\overrightarrow{AB} \cdot \overrightarrow{OA} = 3 - 8 - 5 = -10$`, 1), same(R`$|\overrightarrow{OA}| = \sqrt6$`, 1), same(R`$\cos\theta = \dfrac{-10}{\sqrt{50}\sqrt6}$`, 1), same(R`$\theta = 125.3^\circ$`, 1)] },
          { l: "(c)", ty: "num", m: 4, q: [R`Mae gronyn â màs $0.5$ kg yn cael ei weithredu arno gan y grymoedd $\mathbf{F}_1 = (2\mathbf{i} - \mathbf{j} + 3\mathbf{k})$ N a $\mathbf{F}_2 = (-\mathbf{i} + 4\mathbf{j} + \mathbf{k})$ N yn unig. Darganfyddwch faint ei gyflymiad.`, R`A particle of mass $0.5$ kg is acted on by the forces $\mathbf{F}_1 = (2\mathbf{i} - \mathbf{j} + 3\mathbf{k})$ N and $\mathbf{F}_2 = (-\mathbf{i} + 4\mathbf{j} + \mathbf{k})$ N only. Find the magnitude of its acceleration.`],
            a: [["cyflymiad|acceleration", 10.2, 0.05, "m s⁻²"]], ms: [same(R`$\mathbf{F} = \mathbf{i} + 3\mathbf{j} + 4\mathbf{k}$`, 1), same(R`$\mathbf{a} = \dfrac{\mathbf{F}}{0.5} = 2\mathbf{i} + 6\mathbf{j} + 8\mathbf{k}$`, 1), same(R`$|\mathbf{a}| = \sqrt{104}$`, 1), same(R`$= 10.2$ m s$^{-2}$`, 1)] }] }
    ]
  });
})();
