// Further Maths AS Unit 3: Further Mechanics A. Original questions in WJEC style. g = 9.8 m s^-2 throughout.
// Every answer is checked by /tmp/ans_u3.py (sympy/scipy). Welsh is a first draft.
(window.UNITS = window.UNITS || []).push({
  id: "f3", subj: "fmaths", as: true, cy: "UG Uned 3: Mecaneg Bellach A", en: "AS Unit 3: Further Mechanics A", short: { cy: "Uned 3", en: "Unit 3" }, colour: "#b45309",
  topics: [
    {
      id: "fk-mom", cy: "Momentwm, ysgogiad ac adlamu", en: "Momentum, impulse and restitution",
      n: [
        [R`**Momentwm** $= mv$ (N s). **Ysgogiad** $= Ft = mv - mu$: y newid mewn momentwm. Cymerwch un cyfeiriad yn bositif a byddwch yn gyson.`, R`**Momentum** $= mv$ (N s). **Impulse** $= Ft = mv - mu$: the change in momentum. Take one direction as positive and stay consistent.`],
        [R`**Cadwraeth momentwm:** mewn gwrthdrawiad, cyfanswm y momentwm cyn = cyfanswm y momentwm ar ôl: $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$.`, R`**Conservation of momentum:** in a collision, total momentum before = total momentum after: $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$.`],
        [R`**Deddf arbrofol Newton:** $v_2 - v_1 = -e(u_2 - u_1)$, h.y. buanedd gwahanu $= e \times$ buanedd nesáu. $0 \le e \le 1$: $e = 1$ yn berffaith elastig, $e = 0$ yn glynu.`, R`**Newton's experimental law:** $v_2 - v_1 = -e(u_2 - u_1)$, i.e. speed of separation $= e \times$ speed of approach. $0 \le e \le 1$: $e = 1$ is perfectly elastic, $e = 0$ means they stick.`],
        [R`**Wal sefydlog:** buanedd adlamu $= e \times$ buanedd taro. Mae egni cinetig yn cael ei golli oni bai bod $e = 1$.`, R`**Fixed wall:** rebound speed $= e \times$ impact speed. Kinetic energy is lost unless $e = 1$.`]
      ],
      q: [
        { id: "q-fkmo-1", m: 2, q: [R`Mae pêl $0.2$ kg yn taro wal ar $15$ m s$^{-1}$ ac yn adlamu ar $10$ m s$^{-1}$. Darganfyddwch faint yr ysgogiad ar y bêl.`, R`A $0.2$ kg ball hits a wall at $15$ m s$^{-1}$ and rebounds at $10$ m s$^{-1}$. Find the magnitude of the impulse on the ball.`], a: [["N s", 5]],
          h: [R`Mae'r cyfeiriad yn newid: $u = 15$, $v = -10$.`, R`The direction changes: $u = 15$, $v = -10$.`],
          s: [[R`$I = m(v - u) = 0.2(-10 - 15) = -5$`, R`Maint: $5$ N s`], [R`$I = m(v - u) = 0.2(-10 - 15) = -5$`, R`Magnitude: $5$ N s`]] },
        { id: "q-fkmo-2", m: 2, q: [R`Mae gronyn $3$ kg sy'n symud ar $4$ m s$^{-1}$ yn taro gronyn $2$ kg sy'n llonydd. Maen nhw'n glynu. Darganfyddwch eu buanedd cyffredin.`, R`A $3$ kg particle moving at $4$ m s$^{-1}$ hits a $2$ kg particle at rest. They stick together. Find their common speed.`], a: [["m s⁻¹", 2.4]],
          h: [R`Cadwraeth momentwm.`, R`Conservation of momentum.`],
          s: [[R`$3(4) + 0 = 5v$`, R`$v = 2.4$ m s$^{-1}$`], [R`$3(4) + 0 = 5v$`, R`$v = 2.4$ m s$^{-1}$`]] },
        { id: "q-fkmo-3", m: 4, q: [R`Mae $A$ ($2$ kg, $6$ m s$^{-1}$) yn taro $B$ ($3$ kg, $1$ m s$^{-1}$ i'r un cyfeiriad). $e = 0.5$. Darganfyddwch eu cyflymderau ar ôl y gwrthdrawiad.`, R`$A$ ($2$ kg, $6$ m s$^{-1}$) hits $B$ ($3$ kg, $1$ m s$^{-1}$ in the same direction). $e = 0.5$. Find their velocities after the collision.`], a: [["$v_A$", 1.5], ["$v_B$", 4]],
          h: [R`Dau hafaliad: momentwm a DAN.`, R`Two equations: momentum and NEL.`],
          s: [[R`Momentwm: $12 + 3 = 2v_A + 3v_B$`, R`DAN: $v_B - v_A = 0.5(6 - 1) = 2.5$`, R`$2v_A + 3(v_A + 2.5) = 15 \Rightarrow v_A = 1.5$, $v_B = 4$ m s$^{-1}$`], [R`Momentum: $12 + 3 = 2v_A + 3v_B$`, R`NEL: $v_B - v_A = 0.5(6 - 1) = 2.5$`, R`$2v_A + 3(v_A + 2.5) = 15 \Rightarrow v_A = 1.5$, $v_B = 4$ m s$^{-1}$`]] },
        { id: "q-fkmo-4", m: 1, q: [R`Mae sffêr yn taro wal llyfn ar ongl sgwâr ar $8$ m s$^{-1}$. $e = 0.75$. Darganfyddwch ei buanedd adlamu.`, R`A sphere hits a smooth wall at right angles at $8$ m s$^{-1}$. $e = 0.75$. Find its rebound speed.`], a: [["m s⁻¹", 6]],
          h: [R`$v = eu$.`, R`$v = eu$.`],
          s: [[R`$0.75 \times 8 = 6$ m s$^{-1}$`], [R`$0.75 \times 8 = 6$ m s$^{-1}$`]] },
        { id: "q-fkmo-5", m: 3, q: [R`Ar gyfer y gwrthdrawiad yng nghwestiwn 3 ($A$: $2$ kg, $6 \to 1.5$; $B$: $3$ kg, $1 \to 4$), darganfyddwch yr egni cinetig a gollwyd.`, R`For the collision in question 3 ($A$: $2$ kg, $6 \to 1.5$; $B$: $3$ kg, $1 \to 4$), find the kinetic energy lost.`], a: [["J", 11.25]],
          h: [R`EC cyn llai EC ar ôl.`, R`KE before minus KE after.`],
          s: [[R`Cyn: $\tfrac{1}{2}(2)(36) + \tfrac{1}{2}(3)(1) = 37.5$ J`, R`Ar ôl: $\tfrac{1}{2}(2)(2.25) + \tfrac{1}{2}(3)(16) = 26.25$ J`, R`Colled $= 11.25$ J`], [R`Before: $\tfrac{1}{2}(2)(36) + \tfrac{1}{2}(3)(1) = 37.5$ J`, R`After: $\tfrac{1}{2}(2)(2.25) + \tfrac{1}{2}(3)(16) = 26.25$ J`, R`Loss $= 11.25$ J`]] },
        { id: "q-fkmo-6", m: 1, q: [R`Mae ysgogiad o $5$ N s yn gweithredu dros $0.02$ s. Darganfyddwch y grym cymedrig.`, R`An impulse of $5$ N s acts over $0.02$ s. Find the average force.`], a: [["N", 250]],
          h: [R`$I = Ft$.`, R`$I = Ft$.`],
          s: [[R`$F = \dfrac{5}{0.02} = 250$ N`], [R`$F = \dfrac{5}{0.02} = 250$ N`]] }
      ],
      c: [
        [R`Momentwm`, R`Momentum`, R`$mv$; fector (mae cyfeiriad yn bwysig); uned N s neu kg m s$^{-1}$.`, R`$mv$; a vector (direction matters); unit N s or kg m s$^{-1}$.`],
        [R`Ysgogiad`, R`Impulse`, R`$I = Ft = mv - mu$: newid mewn momentwm.`, R`$I = Ft = mv - mu$: change in momentum.`],
        [R`Cadwraeth momentwm`, R`Conservation of momentum`, R`Heb rymoedd allanol, mae cyfanswm y momentwm yn gyson.`, R`With no external forces, total momentum is constant.`],
        [R`Deddf arbrofol Newton`, R`Newton's experimental law`, R`Buanedd gwahanu $= e \times$ buanedd nesáu.`, R`Speed of separation $= e \times$ speed of approach.`],
        [R`Cyfernod adfer $e$`, R`Coefficient of restitution $e$`, R`$0 \le e \le 1$; $e = 1$ elastig perffaith, $e = 0$ hollol anelastig (glynu).`, R`$0 \le e \le 1$; $e = 1$ perfectly elastic, $e = 0$ perfectly inelastic (they stick).`],
        [R`Gwrthdrawiad â wal`, R`Collision with a wall`, R`$v = eu$; mae'r cyfeiriad yn gwrthdroi.`, R`$v = eu$; the direction reverses.`],
        [R`Colli egni cinetig`, R`Loss of kinetic energy`, R`EC cyn $-$ EC ar ôl; sero dim ond os yw $e = 1$.`, R`KE before $-$ KE after; zero only if $e = 1$.`],
        [R`Grym cymedrig`, R`Average force`, R`$F = \dfrac{\text{ysgogiad}}{\text{amser}}$.`, R`$F = \dfrac{\text{impulse}}{\text{time}}$.`],
        [R`Gwrthdrawiad uniongyrchol`, R`Direct collision`, R`Mae'r cyflymderau ar hyd y llinell sy'n uno'r canolau (1D).`, R`The velocities are along the line of centres (1D).`],
        [R`Gwiriad cyfeiriad`, R`Direction check`, R`Os yw $v$ yn negatif, mae'r gronyn yn symud y ffordd arall.`, R`If $v$ is negative, the particle moves the other way.`]
      ]
    },
    {
      id: "fk-energy", cy: "Gwaith, egni a phŵer", en: "Work, energy and power",
      n: [
        [R`**Gwaith** gan rym cyson $= Fd\cos\theta$ (J). **EC** $= \tfrac{1}{2}mv^2$; **EP** $= mgh$.`, R`**Work** by a constant force $= Fd\cos\theta$ (J). **KE** $= \tfrac{1}{2}mv^2$; **GPE** $= mgh$.`],
        [R`**Deddf Hooke:** $T = \dfrac{\lambda x}{l}$ ($\lambda$ = modwlws elastigedd, $l$ = hyd naturiol, $x$ = estyniad). **Egni potensial elastig** $= \dfrac{\lambda x^2}{2l}$.`, R`**Hooke's law:** $T = \dfrac{\lambda x}{l}$ ($\lambda$ = modulus of elasticity, $l$ = natural length, $x$ = extension). **Elastic potential energy** $= \dfrac{\lambda x^2}{2l}$.`],
        [R`**Egwyddor gwaith-egni:** cyfanswm egni ar y dechrau $-$ gwaith yn erbyn gwrthiant = cyfanswm egni ar y diwedd.`, R`**Work-energy principle:** total energy at the start $-$ work against resistance = total energy at the end.`],
        [R`**Pŵer** $= \dfrac{\text{gwaith}}{\text{amser}} = Fv$ (W). Ar y buanedd mwyaf, mae'r grym gyrru yn hafal i'r gwrthiant.`, R`**Power** $= \dfrac{\text{work}}{\text{time}} = Fv$ (W). At maximum speed, the driving force equals the resistance.`]
      ],
      q: [
        { id: "q-fken-1", m: 2, q: [R`Mae grym $20$ N ar ongl $30°$ i'r llorwedd yn tynnu bocs $5$ m ar hyd llawr llorweddol. Darganfyddwch y gwaith a wneir (3 ff.y.).`, R`A force of $20$ N at $30°$ to the horizontal pulls a box $5$ m along a horizontal floor. Find the work done (3 s.f.).`], a: [["J", 20 * 5 * Math.cos(Math.PI / 6)]],
          h: [R`Dim ond y gydran yn y cyfeiriad symud sy'n gwneud gwaith.`, R`Only the component in the direction of motion does work.`],
          s: [[R`$20 \times 5 \times \cos 30° = 86.6$ J`], [R`$20 \times 5 \times \cos 30° = 86.6$ J`]] },
        { id: "q-fken-2", m: 2, q: [R`Mae gan linyn elastig hyd naturiol $0.5$ m a modwlws $40$ N. Darganfyddwch yr EPE pan fo wedi'i estyn $0.2$ m.`, R`An elastic string has natural length $0.5$ m and modulus $40$ N. Find the EPE when it is stretched $0.2$ m.`], a: [["J", 1.6]],
          h: [R`$\dfrac{\lambda x^2}{2l}$.`, R`$\dfrac{\lambda x^2}{2l}$.`],
          s: [[R`$\dfrac{40 \times 0.2^2}{2 \times 0.5} = 1.6$ J`], [R`$\dfrac{40 \times 0.2^2}{2 \times 0.5} = 1.6$ J`]] },
        { id: "q-fken-3", m: 1, q: [R`Mae gan sbring hyd naturiol $1.2$ m a modwlws $30$ N. Darganfyddwch y tyniant pan fo'r estyniad yn $0.3$ m.`, R`A spring has natural length $1.2$ m and modulus $30$ N. Find the tension when the extension is $0.3$ m.`], a: [["N", 7.5]],
          h: [R`$T = \dfrac{\lambda x}{l}$.`, R`$T = \dfrac{\lambda x}{l}$.`],
          s: [[R`$\dfrac{30 \times 0.3}{1.2} = 7.5$ N`], [R`$\dfrac{30 \times 0.3}{1.2} = 7.5$ N`]] },
        { id: "q-fken-4", m: 2, q: [R`Mae gan gar $1200$ kg bŵer mwyaf $30$ kW. Mae'r gwrthiant yn gyson ar $600$ N. Darganfyddwch ei fuanedd mwyaf ar ffordd lorweddol.`, R`A $1200$ kg car has maximum power $30$ kW. The resistance is constant at $600$ N. Find its maximum speed on a horizontal road.`], a: [["m s⁻¹", 50]],
          h: [R`Ar y buanedd mwyaf, $F = 600$ N.`, R`At maximum speed, $F = 600$ N.`],
          s: [[R`$P = Fv \Rightarrow 30000 = 600v$`, R`$v = 50$ m s$^{-1}$`], [R`$P = Fv \Rightarrow 30000 = 600v$`, R`$v = 50$ m s$^{-1}$`]] },
        { id: "q-fken-5", m: 3, q: [R`Ar gyfer yr un car, darganfyddwch ei gyflymiad pan fo'n teithio ar $20$ m s$^{-1}$ gyda'r pŵer mwyaf.`, R`For the same car, find its acceleration when it is travelling at $20$ m s$^{-1}$ at maximum power.`], a: [["m s⁻²", 0.75]],
          h: [R`Grym gyrru $= \dfrac{P}{v}$.`, R`Driving force $= \dfrac{P}{v}$.`],
          s: [[R`$F = \dfrac{30000}{20} = 1500$ N`, R`$1500 - 600 = 1200a \Rightarrow a = 0.75$ m s$^{-2}$`], [R`$F = \dfrac{30000}{20} = 1500$ N`, R`$1500 - 600 = 1200a \Rightarrow a = 0.75$ m s$^{-2}$`]] },
        { id: "q-fken-6", m: 3, q: [R`Mae gronyn $2$ kg yn cael ei ollwng o ddisymudedd ac yn disgyn $5$ m. Mae gwrthiant aer yn gwneud $20$ J o waith yn ei erbyn. Darganfyddwch ei fuanedd (3 ff.y.).`, R`A $2$ kg particle is released from rest and falls $5$ m. Air resistance does $20$ J of work against it. Find its speed (3 s.f.).`], a: [["m s⁻¹", Math.sqrt(78)]],
          h: [R`EP a gollwyd $-$ gwaith yn erbyn gwrthiant $=$ EC a enillwyd.`, R`GPE lost $-$ work against resistance $=$ KE gained.`],
          s: [[R`$2(9.8)(5) - 20 = \tfrac{1}{2}(2)v^2$`, R`$78 = v^2 \Rightarrow v = 8.83$ m s$^{-1}$`], [R`$2(9.8)(5) - 20 = \tfrac{1}{2}(2)v^2$`, R`$78 = v^2 \Rightarrow v = 8.83$ m s$^{-1}$`]] }
      ],
      c: [
        [R`Gwaith`, R`Work`, R`$Fd\cos\theta$: grym $\times$ pellter yn y cyfeiriad (J).`, R`$Fd\cos\theta$: force $\times$ distance in its direction (J).`],
        [R`Egni cinetig`, R`Kinetic energy`, R`$\tfrac{1}{2}mv^2$.`, R`$\tfrac{1}{2}mv^2$.`],
        [R`Egni potensial disgyrchiant`, R`Gravitational potential energy`, R`$mgh$, $h$ uwchlaw lefel cyfeirio.`, R`$mgh$, $h$ above a reference level.`],
        [R`Deddf Hooke`, R`Hooke's law`, R`$T = \dfrac{\lambda x}{l}$.`, R`$T = \dfrac{\lambda x}{l}$.`],
        [R`Modwlws elastigedd $\lambda$`, R`Modulus of elasticity $\lambda$`, R`Y tyniant sydd ei angen i ddyblu'r hyd (N).`, R`The tension needed to double the length (N).`],
        [R`Egni potensial elastig`, R`Elastic potential energy`, R`$\dfrac{\lambda x^2}{2l}$.`, R`$\dfrac{\lambda x^2}{2l}$.`],
        [R`Egwyddor gwaith-egni`, R`Work-energy principle`, R`Newid yn yr egni mecanyddol = gwaith gan rymoedd heblaw disgyrchiant a thyniannau elastig.`, R`Change in mechanical energy = work done by forces other than gravity and elastic tensions.`],
        [R`Pŵer`, R`Power`, R`Cyfradd gwneud gwaith; $P = Fv$ (W).`, R`Rate of doing work; $P = Fv$ (W).`],
        [R`Buanedd mwyaf`, R`Maximum speed`, R`Grym gyrru $=$ cyfanswm gwrthiant (a chydran disgyrchiant ar lethr), felly $a = 0$.`, R`Driving force $=$ total resistance (and the weight component on a slope), so $a = 0$.`],
        [R`Llinyn llac`, R`Slack string`, R`Nid oes tyniant nac EPE pan fo llinyn yn fyrrach na'i hyd naturiol.`, R`There is no tension or EPE when a string is shorter than its natural length.`]
      ]
    },
    {
      id: "fk-hcirc", cy: "Mudiant crwn llorweddol", en: "Horizontal circular motion",
      n: [
        [R`**Buanedd onglaidd** $\omega$ (rad s$^{-1}$). $v = r\omega$. $1$ cylchdro $= 2\pi$ rad, felly $N$ cylchdro y funud $= \dfrac{2\pi N}{60}$ rad s$^{-1}$.`, R`**Angular speed** $\omega$ (rad s$^{-1}$). $v = r\omega$. $1$ revolution $= 2\pi$ rad, so $N$ revolutions per minute $= \dfrac{2\pi N}{60}$ rad s$^{-1}$.`],
        [R`Mewn cylch, mae cyflymiad tuag at y **canol**: $a = r\omega^2 = \dfrac{v^2}{r}$. Mae angen grym cydeffaith tuag at y canol: $F = mr\omega^2 = \dfrac{mv^2}{r}$.`, R`In a circle, the acceleration is towards the **centre**: $a = r\omega^2 = \dfrac{v^2}{r}$. A resultant force towards the centre is needed: $F = mr\omega^2 = \dfrac{mv^2}{r}$.`],
        [R`**Pendil conigol:** $T\cos\theta = mg$ (fertigol) a $T\sin\theta = mr\omega^2$ (llorweddol), lle $\theta$ yw'r ongl â'r fertigol a $r = l\sin\theta$.`, R`**Conical pendulum:** $T\cos\theta = mg$ (vertical) and $T\sin\theta = mr\omega^2$ (horizontal), where $\theta$ is the angle with the vertical and $r = l\sin\theta$.`],
        [R`**Trac ar oledd** (dim ffrithiant): $R\cos\theta = mg$ a $R\sin\theta = \dfrac{mv^2}{r}$, felly $\tan\theta = \dfrac{v^2}{rg}$. **Tro gwastad:** ffrithiant sy'n darparu'r grym: $\dfrac{mv^2}{r} \le \mu mg$.`, R`**Banked track** (no friction): $R\cos\theta = mg$ and $R\sin\theta = \dfrac{mv^2}{r}$, so $\tan\theta = \dfrac{v^2}{rg}$. **Flat bend:** friction provides the force: $\dfrac{mv^2}{r} \le \mu mg$.`]
      ],
      q: [
        { id: "q-fkhc-1", m: 2, q: [R`Mae gronyn yn symud mewn cylch radiws $0.5$ m gyda $\omega = 4$ rad s$^{-1}$. Darganfyddwch ei fuanedd a'i gyflymiad.`, R`A particle moves in a circle of radius $0.5$ m with $\omega = 4$ rad s$^{-1}$. Find its speed and acceleration.`], a: [["$v$", 2], ["$a$", 8]],
          h: [R`$v = r\omega$, $a = r\omega^2$.`, R`$v = r\omega$, $a = r\omega^2$.`],
          s: [[R`$v = 0.5 \times 4 = 2$ m s$^{-1}$`, R`$a = 0.5 \times 16 = 8$ m s$^{-2}$`], [R`$v = 0.5 \times 4 = 2$ m s$^{-1}$`, R`$a = 0.5 \times 16 = 8$ m s$^{-2}$`]] },
        { id: "q-fkhc-2", m: 1, q: [R`Trosi $60$ cylchdro y funud i rad s$^{-1}$ (3 ff.y.).`, R`Convert $60$ revolutions per minute to rad s$^{-1}$ (3 s.f.).`], a: [["rad s⁻¹", 2 * Math.PI]],
          h: [R`$1$ cylchdro $= 2\pi$ rad; $1$ munud $= 60$ s.`, R`$1$ revolution $= 2\pi$ rad; $1$ minute $= 60$ s.`],
          s: [[R`$\dfrac{60 \times 2\pi}{60} = 2\pi = 6.28$ rad s$^{-1}$`], [R`$\dfrac{60 \times 2\pi}{60} = 2\pi = 6.28$ rad s$^{-1}$`]] },
        { id: "q-fkhc-3", m: 3, q: [R`Mae car yn mynd o amgylch tro gwastad radiws $50$ m. $\mu = 0.4$. Darganfyddwch y buanedd mwyaf heb lithro.`, R`A car goes round a flat bend of radius $50$ m. $\mu = 0.4$. Find the greatest speed without slipping.`], a: [["m s⁻¹", 14]],
          h: [R`$\dfrac{mv^2}{r} = \mu mg$; mae $m$ yn canslo.`, R`$\dfrac{mv^2}{r} = \mu mg$; $m$ cancels.`],
          s: [[R`$v^2 = \mu gr = 0.4 \times 9.8 \times 50 = 196$`, R`$v = 14$ m s$^{-1}$`], [R`$v^2 = \mu gr = 0.4 \times 9.8 \times 50 = 196$`, R`$v = 14$ m s$^{-1}$`]] },
        { id: "q-fkhc-4", m: 4, q: [R`Mae pendil conigol: gronyn $0.2$ kg ar linyn $0.5$ m, sy'n gwneud $60°$ â'r fertigol. Darganfyddwch y tyniant ac $\omega$ (3 ff.y.).`, R`A conical pendulum: a $0.2$ kg particle on a $0.5$ m string, which makes $60°$ with the vertical. Find the tension and $\omega$ (3 s.f.).`], a: [["$T$", 3.92], ["$\\omega$", Math.sqrt(39.2)]],
          h: [R`Fertigol: $T\cos 60° = mg$. Llorweddol: $T\sin 60° = m(l\sin 60°)\omega^2$.`, R`Vertical: $T\cos 60° = mg$. Horizontal: $T\sin 60° = m(l\sin 60°)\omega^2$.`],
          s: [[R`$T = \dfrac{0.2 \times 9.8}{\cos 60°} = 3.92$ N`, R`$T = ml\omega^2 \Rightarrow \omega^2 = \dfrac{3.92}{0.2 \times 0.5} = 39.2$`, R`$\omega = 6.26$ rad s$^{-1}$`], [R`$T = \dfrac{0.2 \times 9.8}{\cos 60°} = 3.92$ N`, R`$T = ml\omega^2 \Rightarrow \omega^2 = \dfrac{3.92}{0.2 \times 0.5} = 39.2$`, R`$\omega = 6.26$ rad s$^{-1}$`]] },
        { id: "q-fkhc-5", m: 3, q: [R`Mae trac ar oledd ongl $\theta$ wedi'i ddylunio fel nad oes angen ffrithiant ar $20$ m s$^{-1}$ ar radiws $80$ m. Darganfyddwch $\theta$ (graddau, 1 ll.d.).`, R`A track banked at angle $\theta$ is designed so that no friction is needed at $20$ m s$^{-1}$ on a radius of $80$ m. Find $\theta$ (degrees, 1 d.p.).`], a: [["°", Math.atan(400 / 784) * 180 / Math.PI, 0.06]],
          h: [R`$\tan\theta = \dfrac{v^2}{rg}$.`, R`$\tan\theta = \dfrac{v^2}{rg}$.`],
          s: [[R`$\tan\theta = \dfrac{400}{80 \times 9.8} = 0.5102$`, R`$\theta = 27.0°$`], [R`$\tan\theta = \dfrac{400}{80 \times 9.8} = 0.5102$`, R`$\theta = 27.0°$`]] },
        { id: "q-fkhc-6", m: 2, q: [R`Mae gronyn $0.3$ kg ar fwrdd llyfn wedi'i glymu â llinyn $0.8$ m i bwynt sefydlog. Mae'n symud mewn cylch ar $4$ m s$^{-1}$. Darganfyddwch y tyniant.`, R`A $0.3$ kg particle on a smooth table is tied by a $0.8$ m string to a fixed point. It moves in a circle at $4$ m s$^{-1}$. Find the tension.`], a: [["N", 6]],
          h: [R`$T = \dfrac{mv^2}{r}$.`, R`$T = \dfrac{mv^2}{r}$.`],
          s: [[R`$\dfrac{0.3 \times 16}{0.8} = 6$ N`], [R`$\dfrac{0.3 \times 16}{0.8} = 6$ N`]] }
      ],
      c: [
        [R`Buanedd onglaidd`, R`Angular speed`, R`$\omega$, mewn rad s$^{-1}$; $v = r\omega$.`, R`$\omega$, in rad s$^{-1}$; $v = r\omega$.`],
        [R`Cyfnod`, R`Period`, R`Amser un cylchdro: $\dfrac{2\pi}{\omega}$.`, R`Time for one revolution: $\dfrac{2\pi}{\omega}$.`],
        [R`Cyflymiad mewngyrchol`, R`Centripetal acceleration`, R`$r\omega^2 = \dfrac{v^2}{r}$, tuag at y canol.`, R`$r\omega^2 = \dfrac{v^2}{r}$, towards the centre.`],
        [R`Grym cydeffaith mewn cylch`, R`Resultant force in a circle`, R`$mr\omega^2 = \dfrac{mv^2}{r}$ tuag at y canol: nid grym newydd, ond cydeffaith y grymoedd.`, R`$mr\omega^2 = \dfrac{mv^2}{r}$ towards the centre: not a new force, but the resultant of the forces.`],
        [R`Pendil conigol`, R`Conical pendulum`, R`$T\cos\theta = mg$, $T\sin\theta = mr\omega^2$; $r = l\sin\theta$.`, R`$T\cos\theta = mg$, $T\sin\theta = mr\omega^2$; $r = l\sin\theta$.`],
        [R`Pendil conigol: tyniant`, R`Conical pendulum: tension`, R`Mae $T = ml\omega^2$ (mae $\sin\theta$ yn canslo).`, R`$T = ml\omega^2$ (the $\sin\theta$ cancels).`],
        [R`Trac ar oledd`, R`Banked track`, R`Heb ffrithiant: $\tan\theta = \dfrac{v^2}{rg}$.`, R`Without friction: $\tan\theta = \dfrac{v^2}{rg}$.`],
        [R`Tro gwastad`, R`Flat bend`, R`Ffrithiant yw'r grym mewngyrchol: $v_{\max} = \sqrt{\mu gr}$.`, R`Friction is the centripetal force: $v_{\max} = \sqrt{\mu gr}$.`],
        [R`Dau linyn`, R`Two strings`, R`Datryswch yn fertigol (cydbwysedd) ac yn llorweddol (tuag at y canol).`, R`Resolve vertically (equilibrium) and horizontally (towards the centre).`],
        [R`Rad s$^{-1}$ o cyl/mun`, R`Rad s$^{-1}$ from rev/min`, R`$\omega = \dfrac{2\pi N}{60}$.`, R`$\omega = \dfrac{2\pi N}{60}$.`]
      ]
    },
    {
      id: "fk-vcirc", cy: "Mudiant crwn fertigol", en: "Vertical circular motion",
      n: [
        [R`Mewn cylch fertigol, mae'r buanedd yn **newid**. Defnyddiwch **gadwraeth egni**: $\tfrac{1}{2}mu^2 = \tfrac{1}{2}mv^2 + mgh$, lle $h$ yw'r uchder a enillwyd.`, R`In a vertical circle, the speed **changes**. Use **conservation of energy**: $\tfrac{1}{2}mu^2 = \tfrac{1}{2}mv^2 + mgh$, where $h$ is the height gained.`],
        [R`Yna datryswch yn **rheiddiol** ar y pwynt: ar y gwaelod $T - mg = \dfrac{mv^2}{r}$; ar y top $T + mg = \dfrac{mv^2}{r}$. Ar ongl $\theta$ i'r fertigol (o'r gwaelod): $T - mg\cos\theta = \dfrac{mv^2}{r}$.`, R`Then resolve **radially** at the point: at the bottom $T - mg = \dfrac{mv^2}{r}$; at the top $T + mg = \dfrac{mv^2}{r}$. At angle $\theta$ to the vertical (from the bottom): $T - mg\cos\theta = \dfrac{mv^2}{r}$.`],
        [R`**Llinyn:** mae'n cwblhau'r cylch os yw $T \ge 0$ ar y top, h.y. $v^2 \ge gr$ ar y top, sef $u^2 \ge 5gr$ ar y gwaelod.`, R`**String:** it completes the circle if $T \ge 0$ at the top, i.e. $v^2 \ge gr$ at the top, which is $u^2 \ge 5gr$ at the bottom.`],
        [R`**Rhoden** (gall wthio a thynnu): mae'n cwblhau'r cylch os yw $v > 0$ ar y top, h.y. $u^2 > 4gr$. Mae'r un rheolau'n wir am **glain ar wifren** (fel rhoden) a **gronyn y tu mewn i sffêr** (fel llinyn).`, R`**Rod** (can push and pull): it completes the circle if $v > 0$ at the top, i.e. $u^2 > 4gr$. The same rules hold for a **bead on a wire** (like a rod) and a **particle inside a sphere** (like a string).`]
      ],
      q: [
        { id: "q-fkvc-1", m: 2, q: [R`Mae gronyn ar linyn $0.8$ m yn symud mewn cylch fertigol. Ar y gwaelod, ei fuanedd yw $7$ m s$^{-1}$. Darganfyddwch ei fuanedd ar y top.`, R`A particle on a $0.8$ m string moves in a vertical circle. At the bottom, its speed is $7$ m s$^{-1}$. Find its speed at the top.`], a: [["m s⁻¹", 4.2]],
          h: [R`Mae'n codi $2r = 1.6$ m.`, R`It rises $2r = 1.6$ m.`],
          s: [[R`$v^2 = u^2 - 2g(2r) = 49 - 31.36 = 17.64$`, R`$v = 4.2$ m s$^{-1}$`], [R`$v^2 = u^2 - 2g(2r) = 49 - 31.36 = 17.64$`, R`$v = 4.2$ m s$^{-1}$`]] },
        { id: "q-fkvc-2", m: 2, q: [R`Ar gyfer yr un gronyn ($0.5$ kg, $r = 0.8$ m, $v = 4.2$ m s$^{-1}$ ar y top), darganfyddwch y tyniant ar y top (3 ff.y.).`, R`For the same particle ($0.5$ kg, $r = 0.8$ m, $v = 4.2$ m s$^{-1}$ at the top), find the tension at the top (3 s.f.).`], a: [["N", 6.125]],
          h: [R`Ar y top, mae $T$ a $mg$ ill dau'n pwyntio tuag at y canol.`, R`At the top, $T$ and $mg$ both point towards the centre.`],
          s: [[R`$T + 0.5(9.8) = \dfrac{0.5 \times 17.64}{0.8} = 11.025$`, R`$T = 6.13$ N`], [R`$T + 0.5(9.8) = \dfrac{0.5 \times 17.64}{0.8} = 11.025$`, R`$T = 6.13$ N`]] },
        { id: "q-fkvc-3", m: 3, q: [R`Darganfyddwch y buanedd lleiaf ar y gwaelod i ronyn ar linyn $0.8$ m gwblhau cylch fertigol (3 ff.y.).`, R`Find the least speed at the bottom for a particle on a $0.8$ m string to complete a vertical circle (3 s.f.).`], a: [["m s⁻¹", Math.sqrt(5 * 9.8 * 0.8)]],
          h: [R`$u^2 = 5gr$.`, R`$u^2 = 5gr$.`],
          s: [[R`Ar y top, $T = 0 \Rightarrow v^2 = gr$; egni: $u^2 = gr + 4gr = 5gr$`, R`$u = \sqrt{5 \times 9.8 \times 0.8} = 6.26$ m s$^{-1}$`], [R`At the top, $T = 0 \Rightarrow v^2 = gr$; energy: $u^2 = gr + 4gr = 5gr$`, R`$u = \sqrt{5 \times 9.8 \times 0.8} = 6.26$ m s$^{-1}$`]] },
        { id: "q-fkvc-4", m: 2, q: [R`Mae gronyn ar ben rhoden ysgafn $0.8$ m yn symud mewn cylch fertigol. Darganfyddwch y buanedd lleiaf ar y gwaelod er mwyn cyrraedd y top (3 ff.y.).`, R`A particle on the end of a light $0.8$ m rod moves in a vertical circle. Find the least speed at the bottom needed to reach the top (3 s.f.).`], a: [["m s⁻¹", Math.sqrt(4 * 9.8 * 0.8)]],
          h: [R`Gall y rhoden wthio: mae $v \ge 0$ ar y top yn ddigon.`, R`The rod can push: $v \ge 0$ at the top is enough.`],
          s: [[R`$u^2 = 4gr = 31.36$`, R`$u = 5.6$ m s$^{-1}$`], [R`$u^2 = 4gr = 31.36$`, R`$u = 5.6$ m s$^{-1}$`]] },
        { id: "q-fkvc-5", m: 2, q: [R`Mae gronyn $0.5$ kg ar linyn $0.8$ m yn symud ar $7$ m s$^{-1}$ ar waelod cylch fertigol. Darganfyddwch y tyniant ar y gwaelod (3 ff.y.).`, R`A $0.5$ kg particle on a $0.8$ m string moves at $7$ m s$^{-1}$ at the bottom of a vertical circle. Find the tension at the bottom (3 s.f.).`], a: [["N", 35.525]],
          h: [R`$T - mg = \dfrac{mv^2}{r}$.`, R`$T - mg = \dfrac{mv^2}{r}$.`],
          s: [[R`$T = 0.5(9.8) + \dfrac{0.5 \times 49}{0.8} = 4.9 + 30.625 = 35.5$ N`], [R`$T = 0.5(9.8) + \dfrac{0.5 \times 49}{0.8} = 4.9 + 30.625 = 35.5$ N`]] },
        { id: "q-fkvc-6", m: 2, q: [R`Ar gyfer yr un gronyn ($u = 7$ m s$^{-1}$ ar y gwaelod, $r = 0.8$ m), darganfyddwch ei fuanedd pan fo'r llinyn yn llorweddol (3 ff.y.).`, R`For the same particle ($u = 7$ m s$^{-1}$ at the bottom, $r = 0.8$ m), find its speed when the string is horizontal (3 s.f.).`], a: [["m s⁻¹", Math.sqrt(49 - 2 * 9.8 * 0.8)]],
          h: [R`Mae wedi codi $r = 0.8$ m.`, R`It has risen $r = 0.8$ m.`],
          s: [[R`$v^2 = 49 - 2(9.8)(0.8) = 33.32$`, R`$v = 5.77$ m s$^{-1}$`], [R`$v^2 = 49 - 2(9.8)(0.8) = 33.32$`, R`$v = 5.77$ m s$^{-1}$`]] }
      ],
      c: [
        [R`Egni mewn cylch fertigol`, R`Energy in a vertical circle`, R`$\tfrac{1}{2}mu^2 = \tfrac{1}{2}mv^2 + mgh$; mae $h = r(1 - \cos\theta)$ o'r gwaelod.`, R`$\tfrac{1}{2}mu^2 = \tfrac{1}{2}mv^2 + mgh$; $h = r(1 - \cos\theta)$ from the bottom.`],
        [R`Tyniant ar y gwaelod`, R`Tension at the bottom`, R`$T - mg = \dfrac{mv^2}{r}$: y tyniant mwyaf.`, R`$T - mg = \dfrac{mv^2}{r}$: the greatest tension.`],
        [R`Tyniant ar y top`, R`Tension at the top`, R`$T + mg = \dfrac{mv^2}{r}$: y tyniant lleiaf.`, R`$T + mg = \dfrac{mv^2}{r}$: the least tension.`],
        [R`Tyniant ar ongl $\theta$`, R`Tension at angle $\theta$`, R`$T - mg\cos\theta = \dfrac{mv^2}{r}$ ($\theta$ o'r fertigol isaf).`, R`$T - mg\cos\theta = \dfrac{mv^2}{r}$ ($\theta$ from the downward vertical).`],
        [R`Cwblhau'r cylch (llinyn)`, R`Completing the circle (string)`, R`$T \ge 0$ ar y top $\iff u^2 \ge 5gr$.`, R`$T \ge 0$ at the top $\iff u^2 \ge 5gr$.`],
        [R`Cwblhau'r cylch (rhoden)`, R`Completing the circle (rod)`, R`$v > 0$ ar y top $\iff u^2 > 4gr$.`, R`$v > 0$ at the top $\iff u^2 > 4gr$.`],
        [R`Llinyn yn mynd yn llac`, R`String goes slack`, R`Pan fo $T = 0$; wedyn mae'r gronyn yn symud fel tafl.`, R`When $T = 0$; after that the particle moves as a projectile.`],
        [R`Glain ar wifren`, R`Bead on a wire`, R`Fel rhoden: gall y wifren wthio i'r ddau gyfeiriad.`, R`Like a rod: the wire can push both ways.`],
        [R`Y tu mewn i sffêr`, R`Inside a sphere`, R`Fel llinyn: dim ond gwthio tuag i mewn y gall yr arwyneb (adwaith $\ge 0$).`, R`Like a string: the surface can only push inwards (reaction $\ge 0$).`],
        [R`Y tu allan i sffêr`, R`Outside a sphere`, R`$mg\cos\theta - R = \dfrac{mv^2}{r}$; mae'n gadael pan fo $R = 0$.`, R`$mg\cos\theta - R = \dfrac{mv^2}{r}$; it leaves when $R = 0$.`]
      ]
    },
    {
      id: "fk-vcalc", cy: "Calcwlws fector a mudiant cymharol", en: "Vector calculus and relative motion",
      n: [
        [R`Os yw $\mathbf{r}(t)$ yn safle, yna $\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$ ac $\mathbf{a} = \dfrac{d\mathbf{v}}{dt}$: differwch bob cydran ar wahân.`, R`If $\mathbf{r}(t)$ is the position, then $\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$ and $\mathbf{a} = \dfrac{d\mathbf{v}}{dt}$: differentiate each component separately.`],
        [R`I fynd yn ôl, integrwch bob cydran a defnyddiwch amod cychwynnol (fector) i ddarganfod y cysonyn: $\mathbf{r} = \int \mathbf{v}\,dt + \mathbf{c}$.`, R`To go back, integrate each component and use an initial condition (a vector) to find the constant: $\mathbf{r} = \int \mathbf{v}\,dt + \mathbf{c}$.`],
        [R`**Mudiant cymharol:** safle $B$ o $A$ yw $\,{}_B\mathbf{r}_A = \mathbf{r}_B - \mathbf{r}_A$; cyflymder $B$ o'i gymharu ag $A$ yw $\,{}_B\mathbf{v}_A = \mathbf{v}_B - \mathbf{v}_A$.`, R`**Relative motion:** the position of $B$ from $A$ is $\,{}_B\mathbf{r}_A = \mathbf{r}_B - \mathbf{r}_A$; the velocity of $B$ relative to $A$ is $\,{}_B\mathbf{v}_A = \mathbf{v}_B - \mathbf{v}_A$.`],
        [R`**Agosrwydd agosaf:** darganfyddwch $d^2 = |{}_B\mathbf{r}_A|^2$ fel ffwythiant $t$ ac **isafwch** ef (differwch, neu cwblhewch y sgwâr). Yn gyfatebol, mae $\,{}_B\mathbf{r}_A \cdot {}_B\mathbf{v}_A = 0$ ar yr adeg honno.`, R`**Closest approach:** find $d^2 = |{}_B\mathbf{r}_A|^2$ as a function of $t$ and **minimise** it (differentiate, or complete the square). Equivalently, $\,{}_B\mathbf{r}_A \cdot {}_B\mathbf{v}_A = 0$ at that moment.`]
      ],
      q: [
        { id: "q-fkvx-1", m: 2, q: [R`Mae $\mathbf{r} = (t^3 - 2t)\mathbf{i} + 4t^2\mathbf{j}$. Darganfyddwch $\mathbf{v}$ pan $t = 2$.`, R`$\mathbf{r} = (t^3 - 2t)\mathbf{i} + 4t^2\mathbf{j}$. Find $\mathbf{v}$ when $t = 2$.`], a: [["$\\mathbf{i}$", 10], ["$\\mathbf{j}$", 16]],
          h: [R`Differwch bob cydran.`, R`Differentiate each component.`],
          s: [[R`$\mathbf{v} = (3t^2 - 2)\mathbf{i} + 8t\mathbf{j}$`, R`$t = 2$: $10\mathbf{i} + 16\mathbf{j}$`], [R`$\mathbf{v} = (3t^2 - 2)\mathbf{i} + 8t\mathbf{j}$`, R`$t = 2$: $10\mathbf{i} + 16\mathbf{j}$`]] },
        { id: "q-fkvx-2", m: 2, q: [R`Ar gyfer yr un $\mathbf{r}$, darganfyddwch faint y cyflymiad pan $t = 2$ (3 ff.y.).`, R`For the same $\mathbf{r}$, find the magnitude of the acceleration when $t = 2$ (3 s.f.).`], a: [["m s⁻²", Math.sqrt(208)]],
          h: [R`$\mathbf{a} = 6t\mathbf{i} + 8\mathbf{j}$.`, R`$\mathbf{a} = 6t\mathbf{i} + 8\mathbf{j}$.`],
          s: [[R`$\mathbf{a} = 12\mathbf{i} + 8\mathbf{j}$`, R`$|\mathbf{a}| = \sqrt{144 + 64} = 14.4$ m s$^{-2}$`], [R`$\mathbf{a} = 12\mathbf{i} + 8\mathbf{j}$`, R`$|\mathbf{a}| = \sqrt{144 + 64} = 14.4$ m s$^{-2}$`]] },
        { id: "q-fkvx-3", m: 3, q: [R`Mae $\mathbf{v} = 6t\mathbf{i} + 4\mathbf{j}$ ac mae'r gronyn yn $\mathbf{i} + 2\mathbf{j}$ pan $t = 0$. Darganfyddwch ei safle pan $t = 1$.`, R`$\mathbf{v} = 6t\mathbf{i} + 4\mathbf{j}$ and the particle is at $\mathbf{i} + 2\mathbf{j}$ when $t = 0$. Find its position when $t = 1$.`], a: [["$\\mathbf{i}$", 4], ["$\\mathbf{j}$", 6]],
          h: [R`$\mathbf{r} = 3t^2\mathbf{i} + 4t\mathbf{j} + \mathbf{c}$.`, R`$\mathbf{r} = 3t^2\mathbf{i} + 4t\mathbf{j} + \mathbf{c}$.`],
          s: [[R`$\mathbf{r} = 3t^2\mathbf{i} + 4t\mathbf{j} + \mathbf{c}$, gyda $\mathbf{c} = \mathbf{i} + 2\mathbf{j}$`, R`$t = 1$: $4\mathbf{i} + 6\mathbf{j}$`], [R`$\mathbf{r} = 3t^2\mathbf{i} + 4t\mathbf{j} + \mathbf{c}$, with $\mathbf{c} = \mathbf{i} + 2\mathbf{j}$`, R`$t = 1$: $4\mathbf{i} + 6\mathbf{j}$`]] },
        { id: "q-fkvx-4", m: 1, q: [R`Mae $\mathbf{v}_A = 3\mathbf{i} + 4\mathbf{j}$ a $\mathbf{v}_B = -\mathbf{i} + 2\mathbf{j}$. Darganfyddwch gyflymder $A$ o'i gymharu â $B$.`, R`$\mathbf{v}_A = 3\mathbf{i} + 4\mathbf{j}$ and $\mathbf{v}_B = -\mathbf{i} + 2\mathbf{j}$. Find the velocity of $A$ relative to $B$.`], a: [["$\\mathbf{i}$", 4], ["$\\mathbf{j}$", 2]],
          h: [R`$\,{}_A\mathbf{v}_B = \mathbf{v}_A - \mathbf{v}_B$.`, R`$\,{}_A\mathbf{v}_B = \mathbf{v}_A - \mathbf{v}_B$.`],
          s: [[R`$(3\mathbf{i} + 4\mathbf{j}) - (-\mathbf{i} + 2\mathbf{j}) = 4\mathbf{i} + 2\mathbf{j}$`], [R`$(3\mathbf{i} + 4\mathbf{j}) - (-\mathbf{i} + 2\mathbf{j}) = 4\mathbf{i} + 2\mathbf{j}$`]] },
        { id: "q-fkvx-5", m: 3, q: [R`Mae $\mathbf{r}_A = (\mathbf{i} + 2\mathbf{j}) + t(3\mathbf{i} + 4\mathbf{j})$ ac $\mathbf{r}_B = 10\mathbf{i} + t(-\mathbf{i} + 2\mathbf{j})$. Darganfyddwch y pellter rhyngddynt pan $t = 1$ (3 ff.y.).`, R`$\mathbf{r}_A = (\mathbf{i} + 2\mathbf{j}) + t(3\mathbf{i} + 4\mathbf{j})$ and $\mathbf{r}_B = 10\mathbf{i} + t(-\mathbf{i} + 2\mathbf{j})$. Find the distance between them when $t = 1$ (3 s.f.).`], a: [["", Math.sqrt(41)]],
          h: [R`$\,{}_B\mathbf{r}_A = (9 - 4t)\mathbf{i} + (-2 - 2t)\mathbf{j}$.`, R`$\,{}_B\mathbf{r}_A = (9 - 4t)\mathbf{i} + (-2 - 2t)\mathbf{j}$.`],
          s: [[R`$t = 1$: $5\mathbf{i} - 4\mathbf{j}$`, R`$\sqrt{25 + 16} = \sqrt{41} = 6.40$`], [R`$t = 1$: $5\mathbf{i} - 4\mathbf{j}$`, R`$\sqrt{25 + 16} = \sqrt{41} = 6.40$`]] },
        { id: "q-fkvx-6", m: 4, q: [R`Ar gyfer yr un ddau ronyn, darganfyddwch yr amser pan maen nhw agosaf a'r pellter lleiaf (3 ff.y.).`, R`For the same two particles, find the time when they are closest and the least distance (3 s.f.).`], a: [["$t$", 1.6], ["$d$", Math.sqrt(33.8)]],
          h: [R`$d^2 = (9 - 4t)^2 + (2 + 2t)^2$; differwch.`, R`$d^2 = (9 - 4t)^2 + (2 + 2t)^2$; differentiate.`],
          s: [[R`$d^2 = 20t^2 - 64t + 85$`, R`$\dfrac{d}{dt}(d^2) = 40t - 64 = 0 \Rightarrow t = 1.6$`, R`$d^2 = 20(2.56) - 64(1.6) + 85 = 33.8$, $d = 5.81$`], [R`$d^2 = 20t^2 - 64t + 85$`, R`$\dfrac{d}{dt}(d^2) = 40t - 64 = 0 \Rightarrow t = 1.6$`, R`$d^2 = 20(2.56) - 64(1.6) + 85 = 33.8$, $d = 5.81$`]] }
      ],
      c: [
        [R`Cyflymder o safle`, R`Velocity from position`, R`$\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$ (differwch bob cydran).`, R`$\mathbf{v} = \dfrac{d\mathbf{r}}{dt}$ (differentiate each component).`],
        [R`Cyflymiad o gyflymder`, R`Acceleration from velocity`, R`$\mathbf{a} = \dfrac{d\mathbf{v}}{dt} = \dfrac{d^2\mathbf{r}}{dt^2}$.`, R`$\mathbf{a} = \dfrac{d\mathbf{v}}{dt} = \dfrac{d^2\mathbf{r}}{dt^2}$.`],
        [R`Integru fector`, R`Integrating a vector`, R`$\int \mathbf{v}\,dt + \mathbf{c}$; mae $\mathbf{c}$ yn fector cysonyn.`, R`$\int \mathbf{v}\,dt + \mathbf{c}$; $\mathbf{c}$ is a constant vector.`],
        [R`Buanedd`, R`Speed`, R`Maint y cyflymder: $|\mathbf{v}|$.`, R`The magnitude of the velocity: $|\mathbf{v}|$.`],
        [R`Grym o $\mathbf{a}$`, R`Force from $\mathbf{a}$`, R`$\mathbf{F} = m\mathbf{a}$ (fector).`, R`$\mathbf{F} = m\mathbf{a}$ (vector).`],
        [R`Safle cymharol`, R`Relative position`, R`$\,{}_B\mathbf{r}_A = \mathbf{r}_B - \mathbf{r}_A$ (o $A$ i $B$).`, R`$\,{}_B\mathbf{r}_A = \mathbf{r}_B - \mathbf{r}_A$ (from $A$ to $B$).`],
        [R`Cyflymder cymharol`, R`Relative velocity`, R`$\,{}_B\mathbf{v}_A = \mathbf{v}_B - \mathbf{v}_A$: sut mae $B$ yn edrych yn symud i rywun ar $A$.`, R`$\,{}_B\mathbf{v}_A = \mathbf{v}_B - \mathbf{v}_A$: how $B$ appears to move to someone on $A$.`],
        [R`Agosrwydd agosaf`, R`Closest approach`, R`Isafu $|{}_B\mathbf{r}_A|^2$ mewn perthynas â $t$.`, R`Minimise $|{}_B\mathbf{r}_A|^2$ with respect to $t$.`],
        [R`Amod agosaf`, R`Closest condition`, R`$\,{}_B\mathbf{r}_A \cdot {}_B\mathbf{v}_A = 0$: mae'r safle cymharol yn berpendicwlar i'r cyflymder cymharol.`, R`$\,{}_B\mathbf{r}_A \cdot {}_B\mathbf{v}_A = 0$: the relative position is perpendicular to the relative velocity.`],
        [R`Gwrthdrawiad`, R`Collision`, R`Mae dau ronyn yn gwrthdaro os yw $\mathbf{r}_A = \mathbf{r}_B$ ar yr un amser $t$ (y ddwy gydran).`, R`Two particles collide if $\mathbf{r}_A = \mathbf{r}_B$ at the same time $t$ (both components).`]
      ]
    }
  ]
});
