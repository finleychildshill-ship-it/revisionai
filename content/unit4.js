// A2 Unit 4: Applied Mathematics B (Statistics, differential equations, mechanics). g = 9.8 m s^-2.
(window.UNITS = window.UNITS || []).push({
  id: "u4", cy: "U2 Uned 4: Mathemateg Gymhwysol B", en: "A2 Unit 4: Applied Mathematics B", short: { cy: "Uned 4", en: "Unit 4" }, colour: "#0984e3",
  topics: [
    {
      id: "condprob", cy: "Tebygolrwydd amodol", en: "Conditional probability",
      n: [
        [R`$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. Defnyddiwch ddiagram coeden, Venn neu dabl dwyffordd.`, R`$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. Use a tree diagram, Venn diagram or two-way table.`],
        [R`Mae $A$ a $B$ yn annibynnol os yw $P(A \mid B) = P(A)$.`, R`$A$ and $B$ are independent if $P(A \mid B) = P(A)$.`]
      ],
      q: [
        { id: "q-cond-1", m: 4, q: [R`Mae peiriant $A$ yn gwneud $30\%$ o'r rhannau; mae $40\%$ ohonynt yn ddiffygiol. Mae peiriant $B$ yn gwneud y gweddill; mae $10\%$ ohonynt yn ddiffygiol. Mae rhan ddiffygiol yn cael ei dewis. Darganfyddwch y tebygolrwydd iddi ddod o $A$ (4 lle degol).`, R`Machine $A$ makes $30\%$ of the parts; $40\%$ of them are faulty. Machine $B$ makes the rest; $10\%$ of them are faulty. A faulty part is chosen. Find the probability it came from $A$ (4 decimal places).`], a: [["", 0.6316, 0.00005]],
          h: [R`$P(D) = 0.3 \times 0.4 + 0.7 \times 0.1$`, R`$P(D) = 0.3 \times 0.4 + 0.7 \times 0.1$`], s: [R`$P(D) = 0.12 + 0.07 = 0.19$`, R`$P(A \mid D) = \dfrac{0.12}{0.19} \approx 0.6316$`] },
        { id: "q-cond-2", m: 2, q: [R`Mae $P(A) = 0.5$, $P(B) = 0.4$ a $P(A \cap B) = 0.1$. Darganfyddwch $P(A \mid B)$.`, R`$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cap B) = 0.1$. Find $P(A \mid B)$.`], a: [["", 0.25, 0.001]],
          h: R`$\dfrac{P(A \cap B)}{P(B)}$`, s: [R`$\dfrac{0.1}{0.4} = 0.25$`] }
      ],
      c: [
        [R`$P(A \mid B)$`, R`$P(A \mid B)$`, R`$\dfrac{P(A \cap B)}{P(B)}$`, R`$\dfrac{P(A \cap B)}{P(B)}$`],
        ["Annibyniaeth (amodol)", "Independence (conditional)", R`$P(A \mid B) = P(A)$`, R`$P(A \mid B) = P(A)$`]
      ]
    },
    {
      id: "normal", cy: "Y dosraniad Normal ac unffurf di-dor", en: "Normal and continuous uniform distributions",
      n: [
        [R`$X \sim N(\mu, \sigma^2)$. Safoni: $Z = \dfrac{X - \mu}{\sigma}$, $Z \sim N(0, 1)$. Mae'n gymesur o amgylch $\mu$; tua $95\%$ o fewn $2\sigma$.`, R`$X \sim N(\mu, \sigma^2)$. Standardise: $Z = \dfrac{X - \mu}{\sigma}$, $Z \sim N(0, 1)$. Symmetric about $\mu$; about $95\%$ within $2\sigma$.`],
        [R`**Unffurf di-dor** $U(a, b)$: cymedr $\dfrac{a + b}{2}$, amrywiant $\dfrac{(b - a)^2}{12}$.`, R`**Continuous uniform** $U(a, b)$: mean $\dfrac{a + b}{2}$, variance $\dfrac{(b - a)^2}{12}$.`]
      ],
      q: [
        { id: "q-norm-1", m: 2, q: [R`$X \sim N(50, 16)$. Darganfyddwch $P(X < 56)$ yn gywir i 4 lle degol.`, R`$X \sim N(50, 16)$. Find $P(X < 56)$ correct to 4 decimal places.`], a: [["", 0.9332, 0.00005]],
          h: [R`$\sigma = 4$, felly $z = 1.5$.`, R`$\sigma = 4$, so $z = 1.5$.`], s: [R`$z = \dfrac{56 - 50}{4} = 1.5$`, R`$\Phi(1.5) \approx 0.9332$`] },
        { id: "q-norm-2", m: 3, q: [R`$X \sim N(50, 16)$. Darganfyddwch $a$ fel bod $P(X < a) = 0.9$, yn gywir i 2 le degol.`, R`$X \sim N(50, 16)$. Find $a$ such that $P(X < a) = 0.9$, correct to 2 decimal places.`], a: [["$a =$", 55.13, 0.01]],
          h: R`$z = 1.2816$`, s: [R`$a = 50 + 1.2816 \times 4 \approx 55.13$`] },
        { id: "q-norm-3", m: 3, q: [R`$Y \sim U(2, 10)$. Darganfyddwch y cymedr, yr amrywiant (2 le degol) a $P(3 < Y < 5)$.`, R`$Y \sim U(2, 10)$. Find the mean, the variance (2 decimal places) and $P(3 < Y < 5)$.`], a: [["Cymedr|Mean", 6], ["Amrywiant|Variance", 5.33, 0.005], [R`$P$`, 0.25, 0.001]],
          h: R`$\dfrac{(10 - 2)^2}{12}$`, s: [R`$\dfrac{2 + 10}{2} = 6$`, R`$\dfrac{64}{12} \approx 5.33$`, R`$\dfrac{5 - 3}{8} = 0.25$`] }
      ],
      c: [
        ["Safoni", "Standardise", R`$Z = \dfrac{X - \mu}{\sigma}$`, R`$Z = \dfrac{X - \mu}{\sigma}$`],
        [R`Amrywiant $U(a, b)$`, R`Variance of $U(a, b)$`, R`$\dfrac{(b - a)^2}{12}$`, R`$\dfrac{(b - a)^2}{12}$`]
      ]
    },
    {
      id: "hyptest2", cy: "Profion rhagdybiaeth pellach", en: "Further hypothesis tests",
      n: [
        [R`**Cymedr Normal, amrywiant hysbys:** $\bar{X} \sim N\left(\mu, \dfrac{\sigma^2}{n}\right)$, $\;z = \dfrac{\bar{x} - \mu}{\sigma / \sqrt{n}}$.`, R`**Normal mean, known variance:** $\bar{X} \sim N\left(\mu, \dfrac{\sigma^2}{n}\right)$, $\;z = \dfrac{\bar{x} - \mu}{\sigma / \sqrt{n}}$.`],
        [R`**Cydberthyniad:** $H_0: \rho = 0$. Cymharwch $r$ â'r gwerth critigol o'r tablau.`, R`**Correlation:** $H_0: \rho = 0$. Compare $r$ with the critical value from tables.`]
      ],
      q: [
        { id: "q-hyp2-1", m: 4, q: [R`Mae $X \sim N(\mu, 25)$. Mae sampl o $25$ yn rhoi $\bar{x} = 52$. Profwch $H_0: \mu = 50$ yn erbyn $H_1: \mu > 50$ ar lefel $5\%$. Darganfyddwch y gwerth-p (4 lle degol). Gwrthod $H_0$? (1 = ydw, 0 = nac ydw)`, R`$X \sim N(\mu, 25)$. A sample of $25$ gives $\bar{x} = 52$. Test $H_0: \mu = 50$ against $H_1: \mu > 50$ at the $5\%$ level. Find the p-value (4 decimal places). Reject $H_0$? (1 = yes, 0 = no)`], a: [["Gwerth-p|p-value", 0.0228, 0.00005], ["1/0", 1]],
          h: R`$z = \dfrac{52 - 50}{5/5}$`, s: [R`$z = 2$`, R`$P(Z > 2) \approx 0.0228 < 0.05$`, R`Gwrthod $H_0$ / Reject $H_0$`] },
        { id: "q-hyp2-2", m: 2, q: [R`Ar gyfer $n = 12$, mae $r = 0.62$. Y gwerth critigol unochrog $5\%$ yw $0.4973$. A oes tystiolaeth o gydberthyniad positif? (1 = oes, 0 = nac oes)`, R`For $n = 12$, $r = 0.62$. The one-tailed $5\%$ critical value is $0.4973$. Is there evidence of positive correlation? (1 = yes, 0 = no)`], a: [["1/0", 1]],
          h: [R`A yw $r$ yn fwy na'r gwerth critigol?`, R`Is $r$ bigger than the critical value?`], s: [[R`$0.62 > 0.4973$, felly gwrthodwch $H_0$: mae tystiolaeth o gydberthyniad positif.`], [R`$0.62 > 0.4973$, so reject $H_0$: there is evidence of positive correlation.`]] }
      ],
      c: [
        [R`Dosraniad $\bar{X}$`, R`Distribution of $\bar{X}$`, R`$N\left(\mu, \dfrac{\sigma^2}{n}\right)$`, R`$N\left(\mu, \dfrac{\sigma^2}{n}\right)$`],
        ["Prawf cydberthyniad", "Correlation test", R`$H_0: \rho = 0$`, R`$H_0: \rho = 0$`]
      ]
    },
    {
      id: "diffeq", cy: "Hafaliadau differol mewn cyd-destun", en: "Differential equations in context",
      n: [
        [R`"Mae cyfradd newid $N$ mewn cyfrannedd ag $N$": $\dfrac{dN}{dt} = kN \Rightarrow N = N_0e^{kt}$.`, R`"The rate of change of $N$ is proportional to $N$": $\dfrac{dN}{dt} = kN \Rightarrow N = N_0e^{kt}$.`],
        [R`Gwahanwch y newidynnau, integrwch, yna defnyddiwch yr amodau cychwynnol i ddarganfod y cysonyn.`, R`Separate the variables, integrate, then use the initial conditions to find the constant.`]
      ],
      q: [
        { id: "q-de-1", m: 4, q: [R`Mae poblogaeth yn bodloni $\dfrac{dN}{dt} = 0.5N$, gydag $N = 500$ pan fo $t = 0$. Darganfyddwch $N$ pan fo $t = 4$, i'r cyfanrif agosaf.`, R`A population satisfies $\dfrac{dN}{dt} = 0.5N$, with $N = 500$ when $t = 0$. Find $N$ when $t = 4$, to the nearest whole number.`], a: [["$N =$", 3695, 0.5]],
          h: R`$N = 500e^{0.5t}$`, s: [R`$N = 500e^{2} \approx 3694.5$`, R`$\approx 3695$`] },
        { id: "q-de-2", m: 4, q: [R`Mae cyflymder gronyn yn bodloni $\dfrac{dv}{dt} = -0.2v$, gyda $v = 20$ pan fo $t = 0$. Darganfyddwch $v$ pan fo $t = 5$, yn gywir i 2 le degol.`, R`A particle's velocity satisfies $\dfrac{dv}{dt} = -0.2v$, with $v = 20$ when $t = 0$. Find $v$ when $t = 5$, correct to 2 decimal places.`], a: [["$v =$", 7.36, 0.005]],
          h: R`$v = 20e^{-0.2t}$`, s: [R`$v = 20e^{-1} \approx 7.36$`] }
      ],
      c: [[R`$\dfrac{dN}{dt} = kN$`, R`$\dfrac{dN}{dt} = kN$`, R`$N = N_0e^{kt}$`, R`$N = N_0e^{kt}$`]]
    },
    {
      id: "projectiles", cy: "Taflegrau a cinemateg fector", en: "Projectiles and vector kinematics",
      n: [
        [R`Rhannwch y cyflymder: llorweddol $u\cos\theta$ (cyson), fertigol $u\sin\theta$ (cyflymiad $-g$).`, R`Split the velocity: horizontal $u\cos\theta$ (constant), vertical $u\sin\theta$ (acceleration $-g$).`],
        [R`Amser hedfan $= \dfrac{2u\sin\theta}{g}$, uchder mwyaf $= \dfrac{u^2\sin^2\theta}{2g}$, amrediad $= \dfrac{u^2\sin 2\theta}{g}$.`, R`Time of flight $= \dfrac{2u\sin\theta}{g}$, greatest height $= \dfrac{u^2\sin^2\theta}{2g}$, range $= \dfrac{u^2\sin 2\theta}{g}$.`],
        [R`Fectorau: $\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$, $\;\mathbf{r} = \mathbf{r}_0 + \mathbf{u}t + \tfrac{1}{2}\mathbf{a}t^2$.`, R`Vectors: $\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$, $\;\mathbf{r} = \mathbf{r}_0 + \mathbf{u}t + \tfrac{1}{2}\mathbf{a}t^2$.`]
      ],
      q: [
        { id: "q-proj-1", m: 5, q: [R`Mae pêl yn cael ei chicio o'r llawr ar $20$ m s$^{-1}$ ar $30°$ i'r llorwedd. Darganfyddwch yr amser hedfan, yr uchder mwyaf a'r amrediad (2 le degol).`, R`A ball is kicked from the ground at $20$ m s$^{-1}$ at $30°$ to the horizontal. Find the time of flight, the greatest height and the range (2 decimal places).`], a: [["Amser|Time", 2.04, 0.005], ["Uchder|Height", 5.10, 0.005], ["Amrediad|Range", 35.35, 0.005]],
          h: R`$u\sin\theta = 10$, $u\cos\theta = 10\sqrt{3}$`, s: [R`$t = \dfrac{2 \times 10}{9.8} \approx 2.04$ s`, R`$H = \dfrac{10^2}{2 \times 9.8} \approx 5.10$ m`, R`$R = 10\sqrt{3} \times 2.0408 \approx 35.35$ m`] },
        { id: "q-proj-2", m: 3, q: [R`Mae $\mathbf{r} = (t^2 + 1)\mathbf{i} + (4t - 3)\mathbf{j}$. Darganfyddwch fuanedd y gronyn pan fo $t = 1.5$.`, R`$\mathbf{r} = (t^2 + 1)\mathbf{i} + (4t - 3)\mathbf{j}$. Find the speed of the particle when $t = 1.5$.`], a: [["", 5]],
          h: R`$\mathbf{v} = 2t\,\mathbf{i} + 4\mathbf{j}$`, s: [R`$\mathbf{v} = 3\mathbf{i} + 4\mathbf{j}$`, R`$|\mathbf{v}| = 5$ m s$^{-1}$`] }
      ],
      c: [
        ["Amser hedfan", "Time of flight", R`$\dfrac{2u\sin\theta}{g}$`, R`$\dfrac{2u\sin\theta}{g}$`],
        ["Cydran lorweddol", "Horizontal component", R`$u\cos\theta$, cyson`, R`$u\cos\theta$, constant`]
      ]
    },
    {
      id: "forces2", cy: "Grymoedd, ffrithiant a chydbwysedd", en: "Forces, friction and equilibrium",
      n: [
        [R`**Cydrannu:** cydran grym $F$ ar ongl $\theta$ yw $F\cos\theta$ a $F\sin\theta$. **Cydbwysedd:** grym cydeffaith sero.`, R`**Resolving:** the components of force $F$ at angle $\theta$ are $F\cos\theta$ and $F\sin\theta$. **Equilibrium:** zero resultant force.`],
        [R`**Ffrithiant:** $F \leq \mu R$; $F = \mu R$ wrth symud neu ar fin symud.`, R`**Friction:** $F \leq \mu R$; $F = \mu R$ when moving or about to move.`],
        [R`**Plân ar oledd:** $R = mg\cos\theta$, cydran i lawr y plân $= mg\sin\theta$.`, R`**Inclined plane:** $R = mg\cos\theta$, component down the plane $= mg\sin\theta$.`]
      ],
      q: [
        { id: "q-for2-1", m: 3, q: [R`Mae bloc $5$ kg ar fwrdd garw ($\mu = 0.3$) yn cael ei dynnu gan rym llorweddol $20$ N. Darganfyddwch y cyflymiad.`, R`A $5$ kg block on a rough table ($\mu = 0.3$) is pulled by a horizontal force of $20$ N. Find the acceleration.`], a: [["$a =$", 1.06, 0.005]],
          h: R`$F = 0.3 \times 5g = 14.7$ N`, s: [R`$20 - 14.7 = 5a$`, R`$a = 1.06$ m s$^{-2}$`] },
        { id: "q-for2-2", m: 4, q: [R`Mae gronyn yn llithro i lawr plân garw ar $30°$ gyda $\mu = 0.2$. Darganfyddwch y cyflymiad (2 le degol).`, R`A particle slides down a rough plane at $30°$ with $\mu = 0.2$. Find the acceleration (2 decimal places).`], a: [["$a =$", 3.20, 0.005]],
          h: R`$a = g(\sin 30° - 0.2\cos 30°)$`, s: [R`$mg\sin 30° - 0.2\,mg\cos 30° = ma$`, R`$a = 9.8(0.5 - 0.1732) \approx 3.20$ m s$^{-2}$`] },
        { id: "q-for2-3", m: 3, q: [R`Mae grymoedd $4\mathbf{i}$ N a $6\mathbf{j}$ N yn gweithredu ar ronyn. Darganfyddwch faint y grym cydeffaith (2 le degol) a'i ongl â $\mathbf{i}$ mewn graddau (2 le degol).`, R`Forces $4\mathbf{i}$ N and $6\mathbf{j}$ N act on a particle. Find the magnitude of the resultant (2 decimal places) and its angle with $\mathbf{i}$ in degrees (2 decimal places).`], a: [["Maint|Magnitude", 7.21, 0.005], ["Ongl|Angle", 56.31, 0.005]],
          h: R`$\sqrt{4^2 + 6^2}$, $\tan^{-1}\tfrac{6}{4}$`, s: [R`$\sqrt{52} \approx 7.21$ N`, R`$\tan^{-1}(1.5) \approx 56.31°$`] }
      ],
      c: [
        ["Ffrithiant", "Friction", R`$F \leq \mu R$`, R`$F \leq \mu R$`],
        ["Adwaith ar blân ar oledd", "Reaction on an inclined plane", R`$mg\cos\theta$`, R`$mg\cos\theta$`]
      ]
    },
    {
      id: "moments", cy: "Momentau", en: "Moments",
      n: [
        [R`**Moment** $=$ grym $\times$ pellter perpendicwlar o'r pwynt.`, R`**Moment** $=$ force $\times$ perpendicular distance from the point.`],
        [R`Mewn cydbwysedd: swm y momentau clocwedd = swm y momentau gwrthglocwedd, a chyfanswm y grymoedd i fyny = i lawr. Mae pwysau rhoden unffurf yn gweithredu yn ei chanol.`, R`In equilibrium: sum of clockwise moments = sum of anticlockwise moments, and total upward force = downward. A uniform rod's weight acts at its centre.`]
      ],
      q: [
        { id: "q-mom-1", m: 4, q: [R`Mae trawst unffurf $AB$, $4$ m o hyd a màs $20$ kg, ar ddau gynhalydd yn $A$ a $B$. Mae plentyn $30$ kg yn sefyll $1$ m o $A$. Darganfyddwch y grymoedd adwaith yn $A$ a $B$.`, R`A uniform beam $AB$, $4$ m long with mass $20$ kg, rests on supports at $A$ and $B$. A $30$ kg child stands $1$ m from $A$. Find the reaction forces at $A$ and $B$.`], a: [[R`$R_A =$`, 318.5, 0.05], [R`$R_B =$`, 171.5, 0.05]],
          h: R`Momentau o amgylch $A$ / Moments about $A$: $4R_B = 20g \times 2 + 30g \times 1$`, s: [R`$4R_B = 70g \Rightarrow R_B = 171.5$ N`, R`$R_A = 50g - 171.5 = 318.5$ N`] }
      ],
      c: [["Moment", "Moment", "Grym × pellter perpendicwlar", "Force × perpendicular distance"]]
    },
    {
      id: "vectors3d", cy: "Fectorau 3D", en: "3D vectors",
      n: [[R`$a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$, maint $\sqrt{a^2 + b^2 + c^2}$. Pellter rhwng pwyntiau: $|\mathbf{b} - \mathbf{a}|$.`, R`$a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$, magnitude $\sqrt{a^2 + b^2 + c^2}$. Distance between points: $|\mathbf{b} - \mathbf{a}|$.`]],
      q: [
        { id: "q-v3-1", m: 2, q: [R`Darganfyddwch $|2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}|$.`, R`Find $|2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}|$.`], a: [["", 7]],
          h: R`$\sqrt{4 + 9 + 36}$`, s: [R`$\sqrt{49} = 7$`] },
        { id: "q-v3-2", m: 2, q: [R`Darganfyddwch y pellter rhwng $(1, 2, 3)$ a $(3, 5, 9)$.`, R`Find the distance between $(1, 2, 3)$ and $(3, 5, 9)$.`], a: [["", 7]],
          h: R`$2\mathbf{i} + 3\mathbf{j} + 6\mathbf{k}$`, s: [R`$\sqrt{4 + 9 + 36} = 7$`] }
      ],
      c: [[R`Maint $a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$`, R`Magnitude of $a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$`, R`$\sqrt{a^2 + b^2 + c^2}$`, R`$\sqrt{a^2 + b^2 + c^2}$`]]
    }
  ]
});
