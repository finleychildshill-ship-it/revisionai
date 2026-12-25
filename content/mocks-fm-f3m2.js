// Mock exam 2, AS Further Maths Unit 3 (Further Mechanics A). Same format as mocks-physics.js (see its notes).
// Original questions in WJEC style, not WJEC papers. 70 marks, 1 h 30 min. Take g = 9.8 m s⁻².
// Mixed and uneven: momentum twice; no relative motion of two bodies this time.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "f3-m2", subj: "fmaths", unit: "f3", as: true, mins: 90, kit: ["pen", "paper", "calc", "formula"], total: 70,
    t: ["Arholiad ffug 2: UG Uned 3, Mecaneg Bellach A", "Mock exam 2: AS Unit 3, Further Mechanics A"],
    qs: [
      // ===== Q1 (9) Impulse as a vector =====
      { topic: "fk-mom", q: [R`Mae pêl â màs $0.15$ kg yn symud gyda chyflymder $(8\mathbf{i} + 6\mathbf{j})$ m s$^{-1}$ pan mae'n cael ei tharo gan fat. Yn syth ar ôl yr ergyd, ei chyflymder yw $(-12\mathbf{i} + 9\mathbf{j})$ m s$^{-1}$.`, R`A ball of mass $0.15$ kg is moving with velocity $(8\mathbf{i} + 6\mathbf{j})$ m s$^{-1}$ when it is struck by a bat. Immediately after the impact, its velocity is $(-12\mathbf{i} + 9\mathbf{j})$ m s$^{-1}$.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Darganfyddwch faint yr ysgogiad ar y bêl. Mae'r bat mewn cysylltiad â'r bêl am $0.02$ s; darganfyddwch faint y grym cymedrig.`, R`Find the magnitude of the impulse on the ball. The bat is in contact with the ball for $0.02$ s; find the magnitude of the mean force.`],
            a: [["ysgogiad|impulse", 3.03, 0.01, "N s"], ["grym|force", 152, 1, "N"]], ms: [same(R`$\mathbf{I} = 0.15\left[(-12\mathbf{i} + 9\mathbf{j}) - (8\mathbf{i} + 6\mathbf{j})\right]$`, 1), same(R`$= -3\mathbf{i} + 0.45\mathbf{j}$`, 1), same(R`$|\mathbf{I}| = 3.03$ N s`, 1), same(R`$F = \dfrac{3.03}{0.02} = 152$ N`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch y cynnydd yn egni cinetig y bêl.`, R`Find the increase in the kinetic energy of the ball.`], a: [["cynnydd|increase", 9.375, 0.005, "J"]],
            ms: [same(R`$\tfrac12(0.15)(100) = 7.5$ J`, 1), same(R`$\tfrac12(0.15)(225) = 16.875$ J`, 1), same(R`$9.375$ J`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch yr ongl y mae cyfeiriad mudiant y bêl yn newid drwyddi.`, R`Find the angle through which the ball's direction of motion is turned.`], a: [["ongl|angle", 106.3, 0.1, "°"]],
            ms: [same(R`$\cos\theta = \dfrac{(8)(-12) + (6)(9)}{10 \times 15}$`, 1), same(R`$\theta = 106.3^\circ$`, 1)] }] },

      // ===== Q2 (10) A collision in general =====
      { topic: "fk-mom", q: [R`Mae sffêr llyfn $A$, â màs $2m$, yn symud gyda buanedd $u$ ar arwyneb llorweddol llyfn ac yn gwrthdaro'n uniongyrchol â sffêr llyfn $B$, â màs $m$, sy'n llonydd. Mae gan y sfferau yr un radiws. Y cyfernod adfer yw $e$.`, R`A smooth sphere $A$, of mass $2m$, is moving with speed $u$ on a smooth horizontal surface and collides directly with a smooth sphere $B$, of mass $m$, which is at rest. The spheres have equal radii. The coefficient of restitution is $e$.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Dangoswch mai buaneddau $A$ a $B$ ar ôl y gwrthdrawiad yw $\dfrac{u(2 - e)}{3}$ a $\dfrac{2u(1 + e)}{3}$.`, R`Show that the speeds of $A$ and $B$ after the collision are $\dfrac{u(2 - e)}{3}$ and $\dfrac{2u(1 + e)}{3}$.`],
            ms: [same(R`$2mu = 2mv_A + mv_B$`, 1), same(R`$v_B - v_A = eu$`, 1), same(R`$2u = 2v_A + v_A + eu$`, 1), same(R`$v_A = \dfrac{u(2 - e)}{3}$`, 1), same(R`$v_B = \dfrac{u(2 - e)}{3} + eu = \dfrac{2u(1 + e)}{3}$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Mae $e = 0.5$. Darganfyddwch y ffracsiwn o'r egni cinetig gwreiddiol sy'n cael ei golli.`, R`$e = 0.5$. Find the fraction of the original kinetic energy that is lost.`], a: [["ffracsiwn|fraction", 0.25, 0.001, ""]],
            ms: [same(R`$v_A = \tfrac{u}{2}$, $v_B = u$`, 1), [R`$\tfrac12(2m)\tfrac{u^2}{4} + \tfrac12 mu^2 = \tfrac34 mu^2$ (o $mu^2$)`, R`$\tfrac12(2m)\tfrac{u^2}{4} + \tfrac12 mu^2 = \tfrac34 mu^2$ (from $mu^2$)`, 1], same(R`$\tfrac14$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Esboniwch beth fyddai'n wir am y gwrthdrawiad pe bai $e = 1$, a rhowch fuanedd $A$ yn yr achos hwn.`, R`Explain what would be true of the collision if $e = 1$, and give the speed of $A$ in this case.`],
            ms: [[R`Gwrthdrawiad hollol elastig: does dim egni cinetig yn cael ei golli`, R`A perfectly elastic collision: no kinetic energy is lost`, 1], same(R`$v_A = \tfrac{u}{3}$`, 1)] }] },

      // ===== Q3 (11) A cyclist on a slope =====
      { topic: "fk-energy", q: [R`Màs beiciwr a'i feic yw $80$ kg. Mae'n olwyno'n rhydd i lawr llethr sydd ar ongl $\theta$ i'r llorwedd, lle mae $\sin\theta = 0.04$. Ei fuanedd yw $3$ m s$^{-1}$ ar ben y llethr, ac ar ôl teithio $200$ m i lawr y llethr ei fuanedd yw $12$ m s$^{-1}$.`, R`A cyclist and bicycle have a combined mass of $80$ kg. He freewheels down a slope inclined at an angle $\theta$ to the horizontal, where $\sin\theta = 0.04$. His speed is $3$ m s$^{-1}$ at the top of the slope, and after travelling $200$ m down the slope his speed is $12$ m s$^{-1}$.`],
        p: [
          { l: "(a)", ty: "num", m: 5, q: [R`Defnyddiwch egwyddor gwaith–egni i ddarganfod y grym gwrthiannol cymedrig.`, R`Use the work–energy principle to find the mean resistive force.`], a: [["grym|force", 4.36, 0.01, "N"]],
            ms: [[R`Uchder $= 200 \times 0.04 = 8$ m; colled egni potensial $= 80 \times 9.8 \times 8 = 6272$ J`, R`Height $= 200 \times 0.04 = 8$ m; loss of potential energy $= 80 \times 9.8 \times 8 = 6272$ J`, 1], [R`Cynnydd egni cinetig $= \tfrac12 \times 80 \times (12^2 - 3^2) = 5400$ J`, R`Gain in kinetic energy $= \tfrac12 \times 80 \times (12^2 - 3^2) = 5400$ J`, 1], [R`Gwaith yn erbyn gwrthiant $= 6272 - 5400 = 872$ J`, R`Work against resistance $= 6272 - 5400 = 872$ J`, 1], same(R`$R \times 200 = 872$`, 1), same(R`$R = 4.36$ N`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Wrth feicio i fyny'r un llethr ar fuanedd cyson o $5$ m s$^{-1}$, mae'r gwrthiant yn $20$ N. Darganfyddwch y pŵer allbwn.`, R`When cycling up the same slope at a constant speed of $5$ m s$^{-1}$, the resistance is $20$ N. Find the power output.`], a: [["pŵer|power", 257, 1, "W"]],
            ms: [same(R`$F = 20 + 80 \times 9.8 \times 0.04 = 51.36$ N`, 1), same(R`$P = 51.36 \times 5$`, 1), same(R`$P = 257$ W`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Rhowch sylw ar **ddwy** o'r tybiaethau yn y model hwn.`, R`Comment on **two** of the assumptions in this model.`],
            ms: [[R`Mae'r gwrthiant yn cael ei drin fel grym cymedrig cyson, ond mae gwrthiant aer yn cynyddu gyda buanedd`, R`The resistance is treated as a constant mean force, but air resistance increases with speed`, 1], [R`Mae'r beiciwr a'r beic yn cael eu modelu fel gronyn (dim egni cylchdro yn yr olwynion)`, R`The cyclist and bicycle are modelled as a particle (no rotational energy in the wheels)`, 1], [R`Mae'r llethr yn cael ei thybio'n syth gydag ongl gyson`, R`The slope is assumed to be straight with a constant angle`, 1]] }] },

      // ===== Q4 (10) A spring on a table =====
      { topic: "fk-energy", q: [R`Mae gronyn â màs $0.5$ kg wedi'i glymu wrth un pen sbring ysgafn sydd â hyd naturiol $0.8$ m a modwlws elastigedd $40$ N. Mae pen arall y sbring wedi'i glymu wrth bwynt sefydlog ar fwrdd llorweddol. Mae'r gronyn yn cael ei dynnu nes bod hyd y sbring yn $1.1$ m, a'i ryddhau o ddisymudedd.`, R`A particle of mass $0.5$ kg is attached to one end of a light spring of natural length $0.8$ m and modulus of elasticity $40$ N. The other end of the spring is attached to a fixed point on a horizontal table. The particle is pulled until the spring's length is $1.1$ m, and released from rest.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch gyflymiad cychwynnol y gronyn.`, R`Find the initial acceleration of the particle.`], a: [["cyflymiad|acceleration", 30, 0.01, "m s⁻²"]],
            ms: [same(R`$T = \dfrac{40 \times 0.3}{0.8} = 15$ N`, 1), same(R`$a = \dfrac{15}{0.5} = 30$ m s$^{-2}$`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Mae'r bwrdd yn llyfn. Darganfyddwch fuanedd y gronyn pan mae'r sbring yn cyrraedd ei hyd naturiol.`, R`The table is smooth. Find the speed of the particle when the spring reaches its natural length.`], a: [["buanedd|speed", 3.0, 0.01, "m s⁻¹"]],
            ms: [same(R`$\text{EPE} = \dfrac{40 \times 0.3^2}{2 \times 0.8}$`, 1), same(R`$= 2.25$ J`, 1), same(R`$\tfrac12 \times 0.5 \times v^2 = 2.25$`, 1), same(R`$v = 3.0$ m s$^{-1}$`, 1)] },
          { l: "(c)", ty: "num", m: 4, q: [R`Mae'r arbrawf yn cael ei ailadrodd ar fwrdd garw, lle mae'r cyfernod ffrithiant yn $0.2$. Darganfyddwch fuanedd y gronyn pan mae'r sbring yn cyrraedd ei hyd naturiol.`, R`The experiment is repeated on a rough table, where the coefficient of friction is $0.2$. Find the speed of the particle when the spring reaches its natural length.`],
            a: [["buanedd|speed", 2.80, 0.01, "m s⁻¹"]], ms: [same(R`$F = 0.2 \times 0.5 \times 9.8 = 0.98$ N`, 1), [R`Gwaith yn erbyn ffrithiant $= 0.98 \times 0.3 = 0.294$ J`, R`Work against friction $= 0.98 \times 0.3 = 0.294$ J`, 1], same(R`$\tfrac12 \times 0.5 \times v^2 = 2.25 - 0.294$`, 1), same(R`$v = 2.80$ m s$^{-1}$`, 1)] }] },

      // ===== Q5 (10) Horizontal circles =====
      { topic: "fk-hcirc", q: [R`Mae'r cwestiwn hwn yn ymwneud â mudiant mewn cylch llorweddol.`, R`This question is about motion in a horizontal circle.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Mae darn arian yn gorwedd ar fwrdd tro llorweddol, $0.12$ m o'r canol. Y cyfernod ffrithiant rhwng y darn arian a'r bwrdd tro yw $0.4$. Darganfyddwch y nifer mwyaf o gylchdroeon y funud y gall y bwrdd tro eu gwneud heb i'r darn arian lithro.`, R`A coin lies on a horizontal turntable, $0.12$ m from the centre. The coefficient of friction between the coin and the turntable is $0.4$. Find the greatest number of revolutions per minute the turntable can make without the coin slipping.`],
            a: [["cylchdroeon y funud|rev per minute", 54.6, 0.2, ""]], ms: [same(R`$\mu mg = m\omega^2 r$`, 1), same(R`$\omega = \sqrt{\dfrac{0.4 \times 9.8}{0.12}} = 5.72$ rad s$^{-1}$`, 1), same(R`$\dfrac{5.72 \times 60}{2\pi}$`, 1), same(R`$= 54.6$`, 1)] },
          { l: "(b)", ty: "num", m: 6, q: [R`Mae gronyn $P$, â màs $2$ kg, wedi'i glymu wrth ddau linyn ysgafn anestynadwy, pob un $0.5$ m o hyd. Mae pennau eraill y llinynnau wedi'u clymu wrth bwyntiau sefydlog $A$ a $B$, lle mae $A$ yn $0.6$ m yn union uwchben $B$. Mae $P$ yn symud mewn cylch llorweddol gyda chyflymder onglaidd $8$ rad s$^{-1}$ ac mae'r ddau linyn yn dynn. Darganfyddwch y tyniant ym mhob llinyn.`, R`A particle $P$, of mass $2$ kg, is attached to two light inextensible strings, each $0.5$ m long. The other ends of the strings are attached to fixed points $A$ and $B$, where $A$ is $0.6$ m directly above $B$. $P$ moves in a horizontal circle with angular speed $8$ rad s$^{-1}$ and both strings are taut. Find the tension in each string.`],
            a: [["T_A", 48.3, 0.1, "N"], ["T_B", 15.7, 0.1, "N"]], ms: [[R`Mae pob llinyn yn gwneud ongl $\theta$ â'r fertigol lle $\cos\theta = 0.6$, $\sin\theta = 0.8$; radiws $= 0.4$ m`, R`Each string makes an angle $\theta$ with the vertical where $\cos\theta = 0.6$, $\sin\theta = 0.8$; radius $= 0.4$ m`, 1], same(R`$0.6T_A - 0.6T_B = 2 \times 9.8$`, 1), same(R`$0.8T_A + 0.8T_B = 2 \times 8^2 \times 0.4$`, 1), same(R`$T_A - T_B = 32.67$, $T_A + T_B = 64$`, 1), same(R`$T_A = 48.3$ N`, 1), same(R`$T_B = 15.7$ N`, 1)] }] },

      // ===== Q6 (10) Leaving a sphere =====
      { topic: "fk-vcirc", q: [R`Mae gronyn $P$ yn cael ei osod ar ben sffêr llyfn sefydlog â radiws $1.5$ m, ac yn cael ei ddadleoli ychydig fel ei fod yn dechrau llithro i lawr yr arwyneb allanol o ddisymudedd. Pan mae $OP$ yn gwneud ongl $\theta$ â'r fertigol tuag i fyny, lle $O$ yw canol y sffêr, buanedd $P$ yw $v$.`, R`A particle $P$ is placed on top of a fixed smooth sphere of radius $1.5$ m, and is slightly displaced so that it starts to slide down the outer surface from rest. When $OP$ makes an angle $\theta$ with the upward vertical, where $O$ is the centre of the sphere, the speed of $P$ is $v$.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Dangoswch fod $P$ yn gadael yr arwyneb pan $\cos\theta = \tfrac23$, a darganfyddwch ei fuanedd bryd hynny.`, R`Show that $P$ leaves the surface when $\cos\theta = \tfrac23$, and find its speed at that moment.`],
            ms: [same(R`$\tfrac12 mv^2 = mg(1.5)(1 - \cos\theta)$`, 1), same(R`$mg\cos\theta - R = \dfrac{mv^2}{1.5}$`, 1), [R`Yn gadael pan $R = 0$`, R`Leaves when $R = 0$`, 1], same(R`$g\cos\theta = 2g(1 - \cos\theta) \Rightarrow \cos\theta = \tfrac23$`, 1), same(R`$v^2 = 1.5g \times \tfrac23 = 9.8$, $v = 3.13$ m s$^{-1}$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch y pellter fertigol mae $P$ wedi'i ddisgyn pan mae'n gadael yr arwyneb.`, R`Find the vertical distance $P$ has fallen when it leaves the surface.`], a: [["pellter|distance", 0.5, 0.001, "m"]],
            ms: [same(R`$1.5(1 - \tfrac23)$`, 1), same(R`$= 0.5$ m`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Esboniwch, yn nhermau'r grymoedd, pam mae $P$ yn gadael yr arwyneb.`, R`Explain, in terms of the forces, why $P$ leaves the surface.`],
            ms: [[R`I symud mewn cylch mae angen grym cydeffaith $\dfrac{mv^2}{r}$ tuag at $O$`, R`To move in a circle a resultant force $\dfrac{mv^2}{r}$ towards $O$ is needed`, 1], [R`Wrth i $P$ gyflymu, mae'r grym sydd ei angen yn cynyddu, ond mae cydran y pwysau tuag at $O$ ($mg\cos\theta$) yn lleihau`, R`As $P$ speeds up, the force needed increases, but the component of the weight towards $O$ ($mg\cos\theta$) decreases`, 1], [R`Mae'r adwaith normal yn lleihau i sero; ni all fod yn negatif (ni all y sffêr dynnu), felly mae $P$ yn gadael`, R`The normal reaction decreases to zero; it cannot be negative (the sphere cannot pull), so $P$ leaves`, 1]] }] },

      // ===== Q7 (10) A force varying with time =====
      { topic: "fk-vcalc", q: [R`Mae gronyn â màs $3$ kg yn symud ar hyd llinell syth. Ar amser $t$ eiliad, yr unig rym arno yw $(12 - 6t)$ N i gyfeiriad $x$ positif. Mae'n dechrau o ddisymudedd yn y tarddbwynt.`, R`A particle of mass $3$ kg moves along a straight line. At time $t$ seconds, the only force on it is $(12 - 6t)$ N in the positive $x$-direction. It starts from rest at the origin.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Darganfyddwch fynegiad ar gyfer cyflymder y gronyn ar amser $t$.`, R`Find an expression for the velocity of the particle at time $t$.`],
            ms: [same(R`$a = \dfrac{12 - 6t}{3} = 4 - 2t$`, 1), same(R`$v = 4t - t^2 + c$`, 1), same(R`$c = 0$: $v = 4t - t^2$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch fuanedd mwyaf y gronyn i'r cyfeiriad $x$ positif.`, R`Find the greatest speed of the particle in the positive $x$-direction.`], a: [["buanedd|speed", 4, 0.001, "m s⁻¹"]],
            ms: [[R`$a = 0$ pan $t = 2$`, R`$a = 0$ when $t = 2$`, 1], same(R`$v = 4$ m s$^{-1}$`, 1)] },
          { l: "(c)", ty: "num", m: 3, q: [R`Darganfyddwch yr amser pan mae'r gronyn yn dychwelyd i'r tarddbwynt.`, R`Find the time when the particle returns to the origin.`], a: [["t", 6, 0.001, "s"]],
            ms: [same(R`$x = 2t^2 - \tfrac13 t^3$`, 1), same(R`$t^2\left(2 - \tfrac13 t\right) = 0$`, 1), same(R`$t = 6$`, 1)] },
          { l: "(d)", ty: "num", m: 2, q: [R`Darganfyddwch gyfanswm y pellter a deithiwyd yn y $6$ eiliad cyntaf.`, R`Find the total distance travelled in the first $6$ seconds.`], a: [["pellter|distance", 21.33, 0.01, "m"]],
            ms: [[R`Newid cyfeiriad pan $v = 0$, $t = 4$: $x(4) = \tfrac{32}{3}$`, R`Changes direction when $v = 0$, $t = 4$: $x(4) = \tfrac{32}{3}$`, 1], same(R`$2 \times \tfrac{32}{3} = 21.3$ m`, 1)] }] }
    ]
  });
})();
