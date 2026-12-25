// Mock exam 1, A2 Maths Unit 4 (Applied Mathematics B). Same format as mocks-physics.js (see the notes at its top).
// Original questions in WJEC style, not WJEC papers. 80 marks, 1 h 45 min: Section A Statistics (40), Section B Mechanics (40).
// Take g = 9.8 m s⁻². No grade boundaries.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "m4-m1", subj: "maths", unit: "u4", as: false, mins: 105, kit: ["pen", "paper", "calc", "formula", "tables"], total: 80,
    t: ["Arholiad ffug 1: U2 Uned 4, Mathemateg Gymhwysol B", "Mock exam 1: A2 Unit 4, Applied Mathematics B"],
    qs: [
      // ===== Q1 (9) Conditional probability =====
      { topic: "condprob", q: [R`**Adran A: Ystadegaeth.** Mewn cwmni, mae $30\%$ o'r gweithwyr yn beicio i'r gwaith a'r gweddill yn gyrru. Mae $10\%$ o'r rhai sy'n beicio a $25\%$ o'r rhai sy'n gyrru yn cyrraedd yn hwyr ar ddiwrnod penodol.`, R`**Section A: Statistics.** In a company, $30\%$ of the workers cycle to work and the rest drive. $10\%$ of those who cycle and $25\%$ of those who drive arrive late on a particular day.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch y tebygolrwydd bod gweithiwr a ddewiswyd ar hap yn hwyr.`, R`Find the probability that a randomly chosen worker is late.`], a: [["tebygolrwydd|probability", 0.205, 0.0005, ""]],
            ms: [same(R`$0.3 \times 0.1 + 0.7 \times 0.25$`, 1), same(R`$= 0.205$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Mae gweithiwr yn hwyr. Darganfyddwch y tebygolrwydd ei fod wedi beicio.`, R`A worker is late. Find the probability that they cycled.`], a: [["tebygolrwydd|probability", 0.146, 0.001, ""]],
            ms: [same(R`$P(C \mid L) = \dfrac{P(C \cap L)}{P(L)}$`, 1), same(R`$= \dfrac{0.03}{0.205}$`, 1), same(R`$= 0.146$`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Mae $A$ a $B$ yn ddigwyddiadau lle mae $P(A) = 0.4$, $P(B) = 0.3$ a $P(B \mid A) = 0.25$. Darganfyddwch $P(A \cup B)$.`, R`$A$ and $B$ are events with $P(A) = 0.4$, $P(B) = 0.3$ and $P(B \mid A) = 0.25$. Find $P(A \cup B)$.`], a: [["P(A ∪ B)", 0.6, 0.001, ""]],
            ms: [same(R`$P(A \cap B) = 0.4 \times 0.25 = 0.1$`, 1), same(R`$P(A \cup B) = 0.4 + 0.3 - 0.1 = 0.6$`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Penderfynwch a yw $A$ a $B$ yn annibynnol, gan roi rheswm.`, R`Determine whether $A$ and $B$ are independent, giving a reason.`],
            ms: [same(R`$P(B \mid A) = 0.25 \neq P(B) = 0.3$`, 1), [R`felly nid ydynt yn annibynnol`, R`so they are not independent`, 1]] }] },

      // ===== Q2 (10) The normal distribution =====
      { topic: "normal", q: [R`Mae hydoedd bolltau, $X$ mm, sy'n cael eu gwneud gan beiriant wedi'u dosrannu'n normal gyda chymedr $50.0$ a gwyriad safonol $0.4$.`, R`The lengths of bolts, $X$ mm, made by a machine are normally distributed with mean $50.0$ and standard deviation $0.4$.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch $P(X > 50.5)$.`, R`Find $P(X > 50.5)$.`], a: [["P", 0.1056, 0.0005, ""]],
            ms: [same(R`$z = \dfrac{50.5 - 50.0}{0.4} = 1.25$`, 1), same(R`$P = 0.106$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch $P(49.5 < X < 50.3)$.`, R`Find $P(49.5 < X < 50.3)$.`], a: [["P", 0.6677, 0.0005, ""]],
            ms: [same(R`$P(-1.25 < Z < 0.75)$`, 1), same(R`$= 0.668$`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Mae $5\%$ o'r bolltau'n hirach na $k$ mm. Darganfyddwch $k$.`, R`$5\%$ of the bolts are longer than $k$ mm. Find $k$.`], a: [["k", 50.66, 0.005, "mm"]],
            ms: [same(R`$\dfrac{k - 50.0}{0.4} = 1.645$`, 1), same(R`$k = 50.66$`, 1)] },
          { l: "(d)", ty: "num", m: 4, q: [R`Ar gyfer ail beiriant, mae $10\%$ o'r bolltau'n fyrrach na $49.2$ mm ac mae $2\%$ yn hirach na $51.0$ mm. Gan dybio bod yr hydoedd wedi'u dosrannu'n normal, darganfyddwch y cymedr a'r gwyriad safonol.`, R`For a second machine, $10\%$ of the bolts are shorter than $49.2$ mm and $2\%$ are longer than $51.0$ mm. Assuming the lengths are normally distributed, find the mean and the standard deviation.`],
            a: [["μ", 49.89, 0.01, "mm"], ["σ", 0.540, 0.005, "mm"]], ms: [same(R`$\dfrac{49.2 - \mu}{\sigma} = -1.282$`, 1), same(R`$\dfrac{51.0 - \mu}{\sigma} = 2.054$`, 1), same(R`$\sigma = \dfrac{1.8}{3.335} = 0.540$`, 1), same(R`$\mu = 49.89$`, 1)] }] },

      // ===== Q3 (11) A test for a population mean =====
      { topic: "normalmean", q: [R`Mae masau bagiau o flawd wedi'u dosrannu'n normal gyda gwyriad safonol $3.0$ g. Mae'r gwneuthurwr yn honni mai'r màs cymedrig yw $500$ g. Mae swyddog safonau masnach yn amau bod y cymedr yn llai na hyn. Mae hi'n pwyso sampl hap o $16$ bag ac yn cael màs cymedrig o $498.4$ g.`, R`The masses of bags of flour are normally distributed with standard deviation $3.0$ g. The manufacturer claims that the mean mass is $500$ g. A trading standards officer suspects the mean is less than this. She weighs a random sample of $16$ bags and finds a mean mass of $498.4$ g.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Profwch honiad y gwneuthurwr ar lefel arwyddocâd $5\%$.`, R`Test the manufacturer's claim at the $5\%$ significance level.`],
            ms: [same(R`$H_0: \mu = 500$, $H_1: \mu < 500$`, 1), same(R`$\bar{X} \sim N\left(500, \dfrac{3.0^2}{16}\right)$`, 1), same(R`$z = \dfrac{498.4 - 500}{0.75} = -2.13$`, 1), same(R`$p$ $= P(Z < -2.13) = 0.0164$`, 1), [R`$0.0164 < 0.05$, felly gwrthod $H_0$`, R`$0.0164 < 0.05$, so reject $H_0$`, 1], [R`Mae tystiolaeth bod y màs cymedrig yn llai na $500$ g`, R`There is evidence that the mean mass is less than $500$ g`, 1]] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch werth critigol cymedr y sampl ar gyfer y prawf hwn.`, R`Find the critical value of the sample mean for this test.`], a: [["gwerth critigol|critical value", 498.77, 0.01, "g"]],
            ms: [same(R`$500 - 1.645 \times 0.75$`, 1), same(R`$= 498.77$ g`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Esboniwch pam mae'n bwysig bod y sampl yn cael ei ddewis ar hap, a nodwch un dybiaeth arall rydych wedi'i gwneud.`, R`Explain why it is important that the sample is chosen at random, and state one other assumption you have made.`],
            ms: [[R`Er mwyn i'r sampl fod yn gynrychiadol (osgoi tuedd)`, R`So that the sample is representative (to avoid bias)`, 1], [R`Mae'r gwyriad safonol yn dal yn $3.0$ g`, R`The standard deviation is still $3.0$ g`, 1]] },
          { l: "(d)", ty: "text", m: 1, q: [R`Esboniwch beth yw ystyr y lefel arwyddocâd $5\%$ yn y cyd-destun hwn.`, R`Explain what the $5\%$ significance level means in this context.`],
            ms: [[R`Y tebygolrwydd o ddod i'r casgliad bod y cymedr yn llai na $500$ g pan, mewn gwirionedd, mae'n $500$ g`, R`The probability of concluding that the mean is less than $500$ g when it is actually $500$ g`, 1]] }] },

      // ===== Q4 (10) A correlation test =====
      { topic: "corrtest", q: [R`Mae ymchwilydd yn casglu data ar gyfer $12$ tref ar nifer y bysiau bob awr, $x$, a chanran yr oedolion sy'n gyrru i'r gwaith, $y$. Cyfernod cydberthyniad moment lluoswm y sampl yw $-0.62$.`, R`A researcher collects data for $12$ towns on the number of buses per hour, $x$, and the percentage of adults who drive to work, $y$. The sample product moment correlation coefficient is $-0.62$.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Profwch, ar lefel arwyddocâd $5\%$, a oes tystiolaeth o gydberthyniad negatif yn y boblogaeth.`, R`Test, at the $5\%$ significance level, whether there is evidence of negative correlation in the population.`],
            ms: [same(R`$H_0: \rho = 0$, $H_1: \rho < 0$`, 1), [R`Gwerth critigol ar gyfer $n = 12$, $5\%$ un gynffon: $-0.4973$`, R`Critical value for $n = 12$, $5\%$ one-tailed: $-0.4973$`, 2], [R`$-0.62 < -0.4973$`, R`$-0.62 < -0.4973$`, 1], [R`Gwrthod $H_0$`, R`Reject $H_0$`, 1], [R`Mae tystiolaeth bod trefi â mwy o fysiau'n tueddu i gael canran is o yrwyr`, R`There is evidence that towns with more buses tend to have a lower percentage of drivers`, 1]] },
          { l: "(b)", ty: "text", m: 2, q: [R`Esboniwch pam dylai'r ymchwilydd edrych ar ddiagram gwasgariad o'r data cyn cynnal y prawf.`, R`Explain why the researcher should look at a scatter diagram of the data before carrying out the test.`],
            ms: [[R`I wirio bod y berthynas yn llinol (mae'r cyfernod yn mesur cydberthyniad llinol yn unig)`, R`To check that the relationship is linear (the coefficient measures only linear correlation)`, 1], [R`I chwilio am allanolion a allai effeithio'n fawr ar y cyfernod`, R`To look for outliers that could strongly affect the coefficient`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Mae papur newydd lleol yn dweud: "Mae'r ymchwil yn profi y bydd mwy o fysiau'n gwneud i bobl roi'r gorau i yrru." Rhowch sylw ar yr honiad hwn.`, R`A local newspaper says: "The research proves that more buses will make people stop driving." Comment on this claim.`],
            ms: [[R`Nid yw cydberthyniad yn profi achosiaeth`, R`Correlation does not prove causation`, 1], [R`Gallai ffactor arall (e.e. maint y dref, costau parcio) effeithio ar y ddau newidyn`, R`Another factor (e.g. town size, parking costs) could affect both variables`, 1]] }] },

      // ===================== SECTION B: MECHANICS =====================
      // ===== Q5 (10) Moments =====
      { topic: "moments", q: [R`**Adran B: Mecaneg.** Mae planc unffurf $AB$, $4.0$ m o hyd a màs $20$ kg, yn gorwedd yn llorweddol ar ddau gynhalbwynt, $C$ a $D$, lle mae $AC = 0.5$ m a $DB = 1.0$ m. Mae person â màs $60$ kg yn sefyll ar y planc.`, R`**Section B: Mechanics.** A uniform plank $AB$, $4.0$ m long and of mass $20$ kg, rests horizontally on two supports, $C$ and $D$, where $AC = 0.5$ m and $DB = 1.0$ m. A person of mass $60$ kg stands on the plank.`],
        p: [
          { l: "(a)", ty: "num", m: 5, q: [R`Mae'r person yn sefyll $2.5$ m o $A$. Darganfyddwch yr adweithiau yn $C$ ac yn $D$.`, R`The person stands $2.5$ m from $A$. Find the reactions at $C$ and at $D$.`],
            a: [["R_C", 196, 1, "N"], ["R_D", 588, 1, "N"]], ms: [[R`Momentau o gwmpas $C$: $R_D \times 2.5 = 20g \times 1.5 + 60g \times 2.0$`, R`Moments about $C$: $R_D \times 2.5 = 20g \times 1.5 + 60g \times 2.0$`, 2], same(R`$R_D = 60g = 588$ N`, 1), same(R`$R_C + R_D = 80g$`, 1), same(R`$R_C = 20g = 196$ N`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Mae'r person yn cerdded tuag at $B$. Darganfyddwch ei bellter o $A$ pan mae'r planc ar fin troi.`, R`The person walks towards $B$. Find their distance from $A$ when the plank is about to tip.`],
            a: [["pellter|distance", 3.33, 0.01, "m"]], ms: [[R`Ar fin troi: $R_C = 0$`, R`About to tip: $R_C = 0$`, 1], [R`Momentau o gwmpas $D$: $20g \times 1.0 = 60g \times d$`, R`Moments about $D$: $20g \times 1.0 = 60g \times d$`, 1], same(R`$d = \tfrac13$ m`, 1), [R`Pellter o $A = 3.0 + \tfrac13 = 3.33$ m`, R`Distance from $A = 3.0 + \tfrac13 = 3.33$ m`, 1]] },
          { l: "(c)", ty: "text", m: 1, q: [R`Esboniwch sut rydych wedi defnyddio'r ffaith bod y planc yn **unffurf**.`, R`Explain how you have used the fact that the plank is **uniform**.`],
            ms: [[R`Mae ei bwysau'n gweithredu yn ei ganolbwynt, $2.0$ m o $A$`, R`Its weight acts at its midpoint, $2.0$ m from $A$`, 1]] }] },

      // ===== Q6 (10) Friction on an inclined plane =====
      { topic: "friction", q: [R`Mae bocs â màs $8$ kg ar blân garw sydd ar oledd o $25^\circ$ i'r llorwedd. Y cyfernod ffrithiant rhwng y bocs a'r plân yw $0.3$.`, R`A box of mass $8$ kg is on a rough plane inclined at $25^\circ$ to the horizontal. The coefficient of friction between the box and the plane is $0.3$.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Dangoswch fod y bocs yn llithro i lawr y plân os yw'n cael ei ryddhau o ddisymudedd.`, R`Show that the box slides down the plane if it is released from rest.`],
            ms: [[R`Cydran y pwysau i lawr y plân $= 8g\sin 25^\circ = 33.1$ N`, R`Component of weight down the plane $= 8g\sin 25^\circ = 33.1$ N`, 1], same(R`$F_{\max} = \mu R = 0.3 \times 8g\cos 25^\circ = 21.3$ N`, 1), [R`$33.1 > 21.3$, felly mae'n llithro`, R`$33.1 > 21.3$, so it slides`, 1]] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch gyflymiad y bocs i lawr y plân.`, R`Find the acceleration of the box down the plane.`], a: [["cyflymiad|acceleration", 1.48, 0.01, "m s⁻²"]],
            ms: [same(R`$8a = 33.1 - 21.3$`, 1), same(R`$a = 1.48$ m s$^{-2}$`, 1)] },
          { l: "(c)", ty: "num", m: 3, q: [R`Darganfyddwch y grym, yn baralel i'r plân, sydd ei angen i wthio'r bocs i fyny'r plân ar fuanedd cyson.`, R`Find the force, parallel to the plane, needed to push the box up the plane at constant speed.`],
            a: [["grym|force", 54.4, 0.2, "N"]], ms: [[R`Mae ffrithiant nawr yn gweithredu i lawr y plân`, R`Friction now acts down the plane`, 1], same(R`$P = 8g\sin 25^\circ + 0.3 \times 8g\cos 25^\circ$`, 1), same(R`$P = 54.4$ N`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Esboniwch pam byddai angen grym gwahanol i symud y bocs ar fuanedd cyson pe bai'r grym yn llorweddol yn lle hynny.`, R`Explain why a different force would be needed to move the box at constant speed if the force were horizontal instead.`],
            ms: [[R`Byddai gan y grym llorweddol gydran yn berpendicwlar i'r plân, sy'n newid yr adwaith normal`, R`A horizontal force would have a component perpendicular to the plane, which changes the normal reaction`, 1], [R`Felly mae'r ffrithiant mwyaf yn wahanol, a dim ond cydran o'r grym sy'n gweithredu i fyny'r plân`, R`So the maximum friction is different, and only a component of the force acts up the plane`, 1]] }] },

      // ===== Q7 (11) A projectile and a wall =====
      { topic: "projectiles", q: [R`Mae pêl yn cael ei chicio o'r ddaear gyda buanedd $20$ m s$^{-1}$ ar $35^\circ$ uwchben y llorwedd, tuag at wal fertigol $3.0$ m o uchder sydd $30$ m i ffwrdd.`, R`A ball is kicked from the ground with speed $20$ m s$^{-1}$ at $35^\circ$ above the horizontal, towards a vertical wall $3.0$ m high which is $30$ m away.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Dangoswch fod y bêl yn clirio'r wal, a darganfyddwch o faint.`, R`Show that the ball clears the wall, and find by how much.`],
            ms: [same(R`$t = \dfrac{30}{20\cos 35^\circ} = 1.83$ s`, 2), same(R`$y = 20\sin 35^\circ \times 1.83 - 4.9 \times 1.83^2$`, 1), same(R`$y = 4.58$ m`, 1), [R`$4.58 > 3.0$: mae'n clirio o $1.58$ m`, R`$4.58 > 3.0$: it clears by $1.58$ m`, 1]] },
          { l: "(b)", ty: "num", m: 4, q: [R`Darganfyddwch fuanedd a chyfeiriad y bêl wrth iddi fynd dros y wal.`, R`Find the speed and direction of the ball as it passes over the wall.`],
            a: [["buanedd|speed", 17.6, 0.1, "m s⁻¹"], ["ongl o dan y llorwedd|angle below horizontal", 21.6, 0.2, "°"]],
            ms: [same(R`$v_x = 16.38$ m s$^{-1}$`, 1), same(R`$v_y = 11.47 - 9.8 \times 1.83 = -6.47$ m s$^{-1}$`, 1), same(R`$v = 17.6$ m s$^{-1}$`, 1), [R`$21.6^\circ$ o dan y llorwedd`, R`$21.6^\circ$ below the horizontal`, 1]] },
          { l: "(c)", ty: "text", m: 2, q: [R`Nodwch **ddwy** dybiaeth fodelu rydych wedi'u gwneud.`, R`State **two** modelling assumptions you have made.`],
            ms: [[R`Mae'r bêl yn ronyn`, R`The ball is a particle`, 1], [R`Dim gwrthiant aer / dim troelli`, R`No air resistance / no spin`, 1]] }] },

      // ===== Q8 (9) Kinematics with vectors =====
      { topic: "veckin", q: [R`Mae gronyn yn symud fel bod ei gyflymder, $\mathbf{v}$ m s$^{-1}$, ar amser $t$ eiliad yn cael ei roi gan $\mathbf{v} = (3t^2 - 4)\mathbf{i} + (6 - 2t)\mathbf{j}$. Ar $t = 0$, mae ei fector safle'n $(2\mathbf{i} + \mathbf{j})$ m.`, R`A particle moves so that its velocity, $\mathbf{v}$ m s$^{-1}$, at time $t$ seconds is given by $\mathbf{v} = (3t^2 - 4)\mathbf{i} + (6 - 2t)\mathbf{j}$. At $t = 0$, its position vector is $(2\mathbf{i} + \mathbf{j})$ m.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Darganfyddwch faint cyflymiad y gronyn pan $t = 2$.`, R`Find the magnitude of the acceleration of the particle when $t = 2$.`], a: [["cyflymiad|acceleration", 12.17, 0.02, "m s⁻²"]],
            ms: [same(R`$\mathbf{a} = 6t\,\mathbf{i} - 2\mathbf{j}$`, 1), same(R`$t = 2$: $12\mathbf{i} - 2\mathbf{j}$`, 1), same(R`$|\mathbf{a}| = \sqrt{148} = 12.2$ m s$^{-2}$`, 1)] },
          { l: "(b)", ty: "text", m: 4, q: [R`Darganfyddwch fector safle'r gronyn pan $t = 3$.`, R`Find the position vector of the particle when $t = 3$.`],
            ms: [same(R`$\mathbf{r} = (t^3 - 4t)\mathbf{i} + (6t - t^2)\mathbf{j} + \mathbf{c}$`, 1), same(R`$\mathbf{c} = 2\mathbf{i} + \mathbf{j}$`, 1), same(R`$\mathbf{r} = (t^3 - 4t + 2)\mathbf{i} + (6t - t^2 + 1)\mathbf{j}$`, 1), same(R`$t = 3$: $(17\mathbf{i} + 10\mathbf{j})$ m`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch yr amser pan mae'r gronyn yn symud yn baralel i $\mathbf{i}$.`, R`Find the time when the particle is moving parallel to $\mathbf{i}$.`], a: [["t", 3, 0.001, "s"]],
            ms: [same(R`$6 - 2t = 0$`, 1), same(R`$t = 3$`, 1)] }] }
    ]
  });
})();
