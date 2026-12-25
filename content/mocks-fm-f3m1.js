// Mock exam 1, AS Further Maths Unit 3 (Further Mechanics A). Same format as mocks-physics.js (see its notes).
// Original questions in WJEC style, not WJEC papers. 70 marks, 1 h 30 min. Take g = 9.8 m s⁻².
// Mixed and uneven: circular motion twice (horizontal and vertical).
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "f3-m1", subj: "fmaths", unit: "f3", as: true, mins: 90, kit: ["pen", "paper", "calc", "formula"], total: 70,
    t: ["Arholiad ffug 1: UG Uned 3, Mecaneg Bellach A", "Mock exam 1: AS Unit 3, Further Mechanics A"],
    qs: [
      // ===== Q1 (9) Motion using vectors and calculus =====
      { topic: "fk-vcalc", q: [R`Mae gronyn â màs $2$ kg yn symud fel bod ei fector safle, $\mathbf{r}$ m, ar amser $t$ eiliad yn $\mathbf{r} = (t^3 - 3t)\mathbf{i} + (2t^2 + 1)\mathbf{j}$.`, R`A particle of mass $2$ kg moves so that its position vector, $\mathbf{r}$ m, at time $t$ seconds is $\mathbf{r} = (t^3 - 3t)\mathbf{i} + (2t^2 + 1)\mathbf{j}$.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Darganfyddwch faint y grym sy'n gweithredu ar y gronyn pan $t = 2$.`, R`Find the magnitude of the force acting on the particle when $t = 2$.`], a: [["grym|force", 25.3, 0.1, "N"]],
            ms: [same(R`$\mathbf{v} = (3t^2 - 3)\mathbf{i} + 4t\,\mathbf{j}$`, 1), same(R`$\mathbf{a} = 6t\,\mathbf{i} + 4\mathbf{j}$`, 1), same(R`$\mathbf{F} = 2(12\mathbf{i} + 4\mathbf{j}) = 24\mathbf{i} + 8\mathbf{j}$`, 1), same(R`$|\mathbf{F}| = 25.3$ N`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch y gwerth positif $t$ pan mae'r cyflymder yn berpendicwlar i'r cyflymiad.`, R`Find the positive value of $t$ when the velocity is perpendicular to the acceleration.`], a: [["t", 0.3333, 0.0005, "s"]],
            ms: [same(R`$\mathbf{v} \cdot \mathbf{a} = 6t(3t^2 - 3) + 16t = 0$`, 1), same(R`$2t(9t^2 - 1) = 0$`, 1), same(R`$t = \tfrac13$`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch egni cinetig y gronyn pan $t = 1$.`, R`Find the kinetic energy of the particle when $t = 1$.`], a: [["egni cinetig|kinetic energy", 16, 0.001, "J"]],
            ms: [same(R`$t = 1$: $\mathbf{v} = 0\mathbf{i} + 4\mathbf{j}$`, 1), same(R`$\tfrac12 \times 2 \times 4^2 = 16$ J`, 1)] }] },

      // ===== Q2 (11) Collisions =====
      { topic: "fk-mom", q: [R`Mae dau sffêr llyfn, $A$ a $B$, â'r un radiws, yn symud yn yr un cyfeiriad ar hyd llinell syth ar arwyneb llorweddol llyfn. Mae gan $A$ fàs $3$ kg a buanedd $4$ m s$^{-1}$; mae gan $B$ fàs $2$ kg a buanedd $1$ m s$^{-1}$. Mae $A$ yn gwrthdaro'n uniongyrchol â $B$. Y cyfernod adfer rhwng $A$ a $B$ yw $0.5$.`, R`Two smooth spheres, $A$ and $B$, of equal radius, are moving in the same direction along a straight line on a smooth horizontal surface. $A$ has mass $3$ kg and speed $4$ m s$^{-1}$; $B$ has mass $2$ kg and speed $1$ m s$^{-1}$. $A$ collides directly with $B$. The coefficient of restitution between $A$ and $B$ is $0.5$.`],
        p: [
          { l: "(a)", ty: "num", m: 5, q: [R`Darganfyddwch fuanedd $A$ a buanedd $B$ yn syth ar ôl y gwrthdrawiad.`, R`Find the speeds of $A$ and $B$ immediately after the collision.`], a: [["v_A", 2.2, 0.01, "m s⁻¹"], ["v_B", 3.7, 0.01, "m s⁻¹"]],
            ms: [[R`Cadwraeth momentwm: $3(4) + 2(1) = 3v_A + 2v_B$`, R`Conservation of momentum: $3(4) + 2(1) = 3v_A + 2v_B$`, 1], [R`Deddf arbrofol Newton: $v_B - v_A = 0.5(4 - 1)$`, R`Newton's experimental law: $v_B - v_A = 0.5(4 - 1)$`, 1], [R`Datrys yn gydamserol`, R`Solve simultaneously`, 1], same(R`$v_A = 2.2$ m s$^{-1}$`, 1), same(R`$v_B = 3.7$ m s$^{-1}$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch yr egni cinetig sy'n cael ei golli yn y gwrthdrawiad.`, R`Find the kinetic energy lost in the collision.`], a: [["egni a gollwyd|energy lost", 4.05, 0.01, "J"]],
            ms: [same(R`$\tfrac12(3)(4^2) + \tfrac12(2)(1^2) = 25$ J`, 1), same(R`$\tfrac12(3)(2.2^2) + \tfrac12(2)(3.7^2) = 20.95$ J`, 1), same(R`$4.05$ J`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Mae $B$ wedyn yn taro wal fertigol lefn sy'n berpendicwlar i'w gyfeiriad mudiant. Y cyfernod adfer rhwng $B$ a'r wal yw $0.6$. Dangoswch y bydd $A$ a $B$ yn gwrthdaro eto.`, R`$B$ then strikes a smooth vertical wall that is perpendicular to its direction of motion. The coefficient of restitution between $B$ and the wall is $0.6$. Show that $A$ and $B$ will collide again.`],
            ms: [same(R`$0.6 \times 3.7 = 2.22$ m s$^{-1}$`, 1), [R`Mae $B$ nawr yn symud tuag at $A$`, R`$B$ is now moving towards $A$`, 1], [R`Mae $A$ yn dal i symud tuag at y wal ($2.2$ m s$^{-1}$), felly maen nhw'n symud tuag at ei gilydd a byddant yn gwrthdaro eto`, R`$A$ is still moving towards the wall ($2.2$ m s$^{-1}$), so they are moving towards each other and will collide again`, 1]] }] },

      // ===== Q3 (10) Work, energy and power =====
      { topic: "fk-energy", q: [R`Mae car â màs $1200$ kg yn wynebu gwrthiant cyson o $600$ N. Pŵer mwyaf ei injan yw $30$ kW.`, R`A car of mass $1200$ kg experiences a constant resistance of $600$ N. The maximum power of its engine is $30$ kW.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch fuanedd mwyaf y car ar ffordd lorweddol.`, R`Find the maximum speed of the car on a horizontal road.`], a: [["buanedd|speed", 50, 0.01, "m s⁻¹"]],
            ms: [same(R`$\dfrac{30\,000}{v} = 600$`, 1), same(R`$v = 50$ m s$^{-1}$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch gyflymiad mwyaf y car ar ffordd lorweddol pan mae ei fuanedd yn $20$ m s$^{-1}$.`, R`Find the maximum acceleration of the car on a horizontal road when its speed is $20$ m s$^{-1}$.`], a: [["cyflymiad|acceleration", 0.75, 0.001, "m s⁻²"]],
            ms: [same(R`$F = \dfrac{30\,000}{20} = 1500$ N`, 1), same(R`$1500 - 600 = 1200a$`, 1), same(R`$a = 0.75$ m s$^{-2}$`, 1)] },
          { l: "(c)", ty: "num", m: 3, q: [R`Mae'r car yn gyrru i fyny rhiw sydd ar ongl $\theta$ i'r llorwedd, lle mae $\sin\theta = \tfrac{1}{20}$. Darganfyddwch ei fuanedd mwyaf ar y rhiw.`, R`The car drives up a hill inclined at an angle $\theta$ to the horizontal, where $\sin\theta = \tfrac{1}{20}$. Find its maximum speed on the hill.`],
            a: [["buanedd|speed", 25.3, 0.1, "m s⁻¹"]], ms: [same(R`$\dfrac{30\,000}{v} = 600 + 1200 \times 9.8 \times \tfrac{1}{20}$`, 1), same(R`$= 1188$`, 1), same(R`$v = 25.3$ m s$^{-1}$`, 1)] },
          { l: "(d)", ty: "num", m: 2, q: [R`Darganfyddwch y gwaith sy'n cael ei wneud yn erbyn y gwrthiant wrth i'r car deithio $2$ km.`, R`Find the work done against the resistance as the car travels $2$ km.`], a: [["gwaith|work", 1.2e6, 0.01e6, "J"]],
            ms: [same(R`$600 \times 2000$`, 1), same(R`$= 1.2 \times 10^6$ J`, 1)] }] },

      // ===== Q4 (10) An elastic string =====
      { topic: "fk-energy", q: [R`Mae un pen llinyn elastig ysgafn, sydd â hyd naturiol $1.2$ m a modwlws elastigedd $98$ N, wedi'i glymu wrth bwynt sefydlog $O$. Mae gronyn â màs $2$ kg wedi'i glymu wrth y pen arall ac yn hongian mewn ecwilibriwm yn union o dan $O$.`, R`One end of a light elastic string, of natural length $1.2$ m and modulus of elasticity $98$ N, is attached to a fixed point $O$. A particle of mass $2$ kg is attached to the other end and hangs in equilibrium directly below $O$.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Darganfyddwch estyniad y llinyn yn y safle ecwilibriwm.`, R`Find the extension of the string in the equilibrium position.`], a: [["estyniad|extension", 0.24, 0.001, "m"]],
            ms: [same(R`$T = \dfrac{\lambda x}{l}$`, 1), same(R`$2 \times 9.8 = \dfrac{98x}{1.2}$`, 1), same(R`$x = 0.24$ m`, 1)] },
          { l: "(b)", ty: "num", m: 5, q: [R`Mae'r gronyn yn cael ei dynnu i lawr $0.30$ m arall o'r safle ecwilibriwm a'i ryddhau o ddisymudedd. Defnyddiwch egwyddor cadwraeth egni i ddarganfod buanedd y gronyn wrth iddo fynd drwy'r safle ecwilibriwm.`, R`The particle is pulled down a further $0.30$ m from the equilibrium position and released from rest. Use the principle of conservation of energy to find the speed of the particle as it passes through the equilibrium position.`],
            a: [["buanedd|speed", 1.92, 0.01, "m s⁻¹"]], ms: [same(R`$\text{EPE}_1 = \dfrac{98 \times 0.54^2}{2 \times 1.2} = 11.907$ J`, 1), same(R`$\text{EPE}_2 = \dfrac{98 \times 0.24^2}{2 \times 1.2} = 2.352$ J`, 1), [R`Cynnydd mewn egni potensial disgyrchiant $= 2 \times 9.8 \times 0.30 = 5.88$ J`, R`Gain in gravitational potential energy $= 2 \times 9.8 \times 0.30 = 5.88$ J`, 1], same(R`$\tfrac12 \times 2 \times v^2 = 11.907 - 2.352 - 5.88$`, 1), same(R`$v = 1.92$ m s$^{-1}$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Dangoswch fod y llinyn yn mynd yn llac yn ystod y mudiant.`, R`Show that the string becomes slack during the motion.`],
            ms: [[R`I gyrraedd yr hyd naturiol, mae'r gronyn yn codi $0.54$ m: egni potensial disgyrchiant $= 2 \times 9.8 \times 0.54 = 10.584$ J`, R`To reach the natural length, the particle rises $0.54$ m: gravitational potential energy $= 2 \times 9.8 \times 0.54 = 10.584$ J`, 1], [R`$10.584 < 11.907$, felly mae ganddo egni cinetig o hyd ar yr hyd naturiol, ac mae'r llinyn yn mynd yn llac`, R`$10.584 < 11.907$, so it still has kinetic energy at the natural length, and the string becomes slack`, 1]] }] },

      // ===== Q5 (10) Motion in a horizontal circle =====
      { topic: "fk-hcirc", q: [R`Mae'r cwestiwn hwn yn ymwneud â mudiant mewn cylch llorweddol.`, R`This question is about motion in a horizontal circle.`],
        p: [
          { l: "(a)", ty: "num", m: 6, q: [R`Mae gronyn â màs $0.5$ kg wedi'i glymu wrth un pen llinyn ysgafn anestynadwy $0.8$ m o hyd. Mae pen arall y llinyn wedi'i glymu wrth bwynt sefydlog. Mae'r gronyn yn symud mewn cylch llorweddol gyda'r llinyn yn gwneud ongl o $30^\circ$ â'r fertigol. Darganfyddwch y tyniant yn y llinyn, cyflymder onglaidd y gronyn, ac amser un cylchdro.`, R`A particle of mass $0.5$ kg is attached to one end of a light inextensible string $0.8$ m long. The other end of the string is attached to a fixed point. The particle moves in a horizontal circle with the string making an angle of $30^\circ$ with the vertical. Find the tension in the string, the angular speed of the particle, and the time for one revolution.`],
            a: [["tyniant|tension", 5.66, 0.02, "N"], ["ω", 3.76, 0.02, "rad s⁻¹"], ["amser|time", 1.67, 0.01, "s"]],
            ms: [same(R`$T\cos 30^\circ = 0.5 \times 9.8$`, 1), same(R`$T = 5.66$ N`, 1), [R`Radiws $= 0.8\sin 30^\circ = 0.4$ m`, R`Radius $= 0.8\sin 30^\circ = 0.4$ m`, 1], same(R`$T\sin 30^\circ = 0.5 \times \omega^2 \times 0.4$`, 1), same(R`$\omega = 3.76$ rad s$^{-1}$`, 1), same(R`$\dfrac{2\pi}{3.76} = 1.67$ s`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Mae car yn teithio mewn cylch llorweddol â radiws $80$ m ar drac sydd ar ogwydd o $15^\circ$ i'r llorwedd. Darganfyddwch y buanedd lle does dim tuedd i'r car lithro i fyny nac i lawr y trac.`, R`A car travels in a horizontal circle of radius $80$ m on a track banked at $15^\circ$ to the horizontal. Find the speed at which there is no tendency for the car to slip up or down the track.`],
            a: [["buanedd|speed", 14.5, 0.1, "m s⁻¹"]], ms: [same(R`$R\cos 15^\circ = mg$`, 1), same(R`$R\sin 15^\circ = \dfrac{mv^2}{80}$`, 1), same(R`$v^2 = 80 \times 9.8 \times \tan 15^\circ$`, 1), same(R`$v = 14.5$ m s$^{-1}$`, 1)] }] },

      // ===== Q6 (10) Motion in a vertical circle =====
      { topic: "fk-vcirc", q: [R`Mae gronyn â màs $0.3$ kg wedi'i glymu wrth un pen llinyn ysgafn anestynadwy $0.6$ m o hyd. Mae'r pen arall wedi'i glymu wrth bwynt sefydlog $O$. Mae'r gronyn yn symud mewn cylch fertigol o gwmpas $O$. Ei fuanedd ar waelod y cylch yw $6$ m s$^{-1}$.`, R`A particle of mass $0.3$ kg is attached to one end of a light inextensible string $0.6$ m long. The other end is attached to a fixed point $O$. The particle moves in a vertical circle about $O$. Its speed at the bottom of the circle is $6$ m s$^{-1}$.`],
        p: [
          { l: "(a)", ty: "num", m: 3, q: [R`Darganfyddwch fuanedd y gronyn ar frig y cylch.`, R`Find the speed of the particle at the top of the circle.`], a: [["buanedd|speed", 3.53, 0.01, "m s⁻¹"]],
            ms: [same(R`$\tfrac12 m(6^2) = \tfrac12 mv^2 + mg(1.2)$`, 1), same(R`$v^2 = 36 - 23.52 = 12.48$`, 1), same(R`$v = 3.53$ m s$^{-1}$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch y tyniant yn y llinyn ar frig y cylch.`, R`Find the tension in the string at the top of the circle.`], a: [["tyniant|tension", 3.30, 0.01, "N"]],
            ms: [same(R`$T + mg = \dfrac{mv^2}{r}$`, 1), same(R`$T = \dfrac{0.3 \times 12.48}{0.6} - 0.3 \times 9.8$`, 1), same(R`$T = 3.30$ N`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch y buanedd lleiaf ar y gwaelod er mwyn i'r gronyn gwblhau cylchoedd llawn.`, R`Find the least speed at the bottom for the particle to complete full circles.`], a: [["buanedd|speed", 5.42, 0.01, "m s⁻¹"]],
            ms: [[R`Ar y brig mae angen $T \geqslant 0$: $v_{\text{brig}}^2 \geqslant gr$`, R`At the top $T \geqslant 0$ is needed: $v_{\text{top}}^2 \geqslant gr$`, 1], same(R`$u^2 = 5gr$, $u = \sqrt{29.4} = 5.42$ m s$^{-1}$`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Pe bai'r gronyn yn lain ar wifren gylchol lefn yn lle bod ar linyn, esboniwch sut byddai'r ateb i (c) yn newid.`, R`If the particle were a bead on a smooth circular wire instead of on a string, explain how the answer to (c) would change.`],
            ms: [[R`Gall y wifren wthio i mewn neu allan, felly does dim angen i'r tyniant aros yn bositif`, R`The wire can push inwards or outwards, so there is no need for the tension to stay positive`, 1], [R`Dim ond buanedd $\geqslant 0$ ar y brig sydd ei angen: $u^2 = 4gr$, $u = 4.85$ m s$^{-1}$`, R`Only a speed $\geqslant 0$ at the top is needed: $u^2 = 4gr$, $u = 4.85$ m s$^{-1}$`, 1]] }] },

      // ===== Q7 (10) Two ships =====
      { topic: "fk-vcalc", q: [R`Ar hanner dydd, mae llong $P$ yn y tarddbwynt ac mae llong $Q$ yn $(20\mathbf{i} + 5\mathbf{j})$ km, lle mae $\mathbf{i}$ a $\mathbf{j}$ yn fectorau uned i'r dwyrain ac i'r gogledd. Mae $P$ yn hwylio gyda chyflymder cyson $(4\mathbf{i} + 3\mathbf{j})$ km h$^{-1}$ ac mae $Q$ yn hwylio gyda chyflymder cyson $(-2\mathbf{i} + 4\mathbf{j})$ km h$^{-1}$.`, R`At noon, ship $P$ is at the origin and ship $Q$ is at $(20\mathbf{i} + 5\mathbf{j})$ km, where $\mathbf{i}$ and $\mathbf{j}$ are unit vectors east and north. $P$ sails with constant velocity $(4\mathbf{i} + 3\mathbf{j})$ km h$^{-1}$ and $Q$ sails with constant velocity $(-2\mathbf{i} + 4\mathbf{j})$ km h$^{-1}$.`],
        p: [
          { l: "(a)", ty: "num", m: 6, q: [R`Darganfyddwch y pellter lleiaf rhwng y llongau, a'r amser pan mae hyn yn digwydd.`, R`Find the least distance between the ships, and the time when this happens.`], a: [["amser ar ôl hanner dydd|time after noon", 3.11, 0.01, "h"], ["pellter|distance", 8.22, 0.02, "km"]],
            ms: [same(R`$\overrightarrow{PQ} = (20 - 6t)\mathbf{i} + (5 + t)\mathbf{j}$`, 2), same(R`$d^2 = (20 - 6t)^2 + (5 + t)^2$`, 1), same(R`$\dfrac{d(d^2)}{dt} = -12(20 - 6t) + 2(5 + t) = 0$`, 1), same(R`$t = \dfrac{230}{74} = 3.11$ h`, 1), same(R`$d = 8.22$ km`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Dangoswch na fydd $Q$ byth yn union i'r dwyrain o $P$ ar ôl hanner dydd.`, R`Show that $Q$ will never be due east of $P$ after noon.`],
            ms: [[R`Union i'r dwyrain: cydrannau $\mathbf{j}$ yn hafal, $5 + 4t = 3t$`, R`Due east: equal $\mathbf{j}$ components, $5 + 4t = 3t$`, 1], [R`$t = -5$, sydd cyn hanner dydd, felly byth ar ôl hanner dydd`, R`$t = -5$, which is before noon, so never after noon`, 1]] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch fuanedd $Q$ o'i gymharu â $P$.`, R`Find the speed of $Q$ relative to $P$.`], a: [["buanedd|speed", 6.08, 0.01, "km h⁻¹"]],
            ms: [same(R`$\mathbf{v}_Q - \mathbf{v}_P = -6\mathbf{i} + \mathbf{j}$`, 1), same(R`$\sqrt{37} = 6.08$ km h$^{-1}$`, 1)] }] }
    ]
  });
})();
