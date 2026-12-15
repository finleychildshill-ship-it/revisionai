// Mock exams (Arholiadau ffug) for physics. Original papers written in the style of WJEC AS/A level
// papers: not WJEC papers, and not endorsed by WJEC. g = 9.81 m s^-2, as in the WJEC Data Booklet.
// Format: a paper has questions (qs); each question has an intro (q), optional figure (g) and parts (p).
// Part types: num (typed numbers, auto-marked: a = [[label, value, tol, unit]]), pick (tick every correct option:
// o = options, c = indices of correct ones; one mark lost per wrong or missing tick), text (written answer,
// self-marked against ms), qer (6-mark extended response, marked by level: ind = indicative content, lv = levels).
// kit = what to bring (pen, paper, calc or nocalc, data). ms = mark scheme points [[cy, en, marks]]; topic = site topic id for the revision link. Welsh is a first draft.
(() => {
  const ax = (x0, x1, y0, y1, xl, yl) => [[x1, y0, xl, 3, "end"], [x0, y1, yl, 3, "start"]];

  (window.MOCKS = window.MOCKS || []).push({
    id: "p1-m1", subj: "physics", unit: "p1", as: true, mins: 90, kit: ["pen", "paper", "calc", "data"],
    // Grade boundaries: mean raw boundaries for WJEC AS Unit 1 (2016–19, 2023–25; 2022 left out as it was graded leniently after Covid).
    gb: { A: 53, B: 45, C: 37, D: 30, E: 23 }, gbYears: "2016–2019, 2023–2025", total: 80, qerAt: "6(a)",
    t: ["Arholiad ffug 1: UG Uned 1, Mudiant, Egni a Mater", "Mock exam 1: AS Unit 1, Motion, Energy and Matter"],
    qs: [
      // ===================== Q1 (8) Basic physics =====================
      { topic: "p-basic",
        q: [R`Mae riwl fetr unffurf â màs $0.150$ kg wedi'i chydbwyso ar golyn wrth y marc $40.0$ cm. Mae ciwb metel bach yn hongian o'r marc $10.0$ cm, ac mae'r riwl yn llorweddol ac mewn ecwilibriwm.`,
          R`A uniform metre rule of mass $0.150$ kg is balanced on a pivot at the $40.0$ cm mark. A small metal cube hangs from the $10.0$ cm mark, and the rule is horizontal and in equilibrium.`],
        g: { x: [-4, 104], y: [-34, 14], axes: 0, fixed: 1, H: 260,
          polys: [[[[0, 0], [100, 0], [100, 4], [0, 4]], 3, 0.45], [[[36, 0], [44, 0], [40, -9]], 9, 0.85], [[[6, -24], [14, -24], [14, -16], [6, -16]], 0, 0.55]],
          lines: [[10, 0, 10, -16, 9], [50, 2, 50, -14, 1, "arrow"]],
          txt: [[0, 9, "0", 3], [10, 9, "10.0", 3], [40, 9, "40.0", 3], [50, 9, "50.0", 3], [100, 9, "100 cm", 3], [10, -30, ["ciwb", "cube"], 0], [52, -12, "W = mg", 1, "start"], [40, -14, ["colyn", "pivot"], 3]],
          cap: [R`Nid yw'r diagram wrth raddfa.`, R`The diagram is not to scale.`] },
        p: [
          { l: "(a)", ty: "text", m: 1,
            q: [R`Nodwch egwyddor momentau.`, R`State the principle of moments.`],
            ms: [[R`Ar gyfer corff mewn ecwilibriwm, swm y momentau clocwedd o gwmpas pwynt $=$ swm y momentau gwrthglocwedd o gwmpas yr un pwynt`, R`For a body in equilibrium, the sum of the clockwise moments about a point $=$ the sum of the anticlockwise moments about the same point`, 1]] },
          { l: "(b)(i)", ty: "num", m: 3,
            q: [R`Esboniwch pam mae pwysau'r riwl yn gweithredu wrth y marc $50.0$ cm, a chyfrifwch fàs y ciwb.`, R`Explain why the weight of the rule acts at the $50.0$ cm mark, and calculate the mass of the cube.`],
            a: [["màs y ciwb|mass of cube", 0.0500, 0.0006, "kg"]],
            ms: [[R`Riwl unffurf, felly mae'r craidd disgyrchiant yn y canol`, R`Uniform rule, so the centre of gravity is at the middle`, 1],
              [R`Momentau o gwmpas y colyn: $m \times 30.0 = 0.150 \times 10.0$ (gall $g$ ganslo)`, R`Moments about the pivot: $m \times 30.0 = 0.150 \times 10.0$ ($g$ may cancel)`, 1],
              [R`$m = 0.0500$ kg ($50.0$ g)`, R`$m = 0.0500$ kg ($50.0$ g)`, 1]] },
          { l: "(b)(ii)", ty: "num", m: 2,
            q: [R`Hyd ochr y ciwb yw $1.80$ cm. Defnyddiwch y tabl i ddarganfod o ba fetel mae'r ciwb wedi'i wneud.

| Metel | Dwysedd / g cm$^{-3}$ |
|---|---|
| alwminiwm | $2.7$ |
| haearn | $7.9$ |
| pres | $8.6$ |
| copr | $8.9$ |`, R`The side length of the cube is $1.80$ cm. Use the table to find which metal the cube is made from.

| Metal | Density / g cm$^{-3}$ |
|---|---|
| aluminium | $2.7$ |
| iron | $7.9$ |
| brass | $8.6$ |
| copper | $8.9$ |`],
            a: [["dwysedd|density", 8.57, 0.06, "g cm⁻³"]],
            ms: [[R`$V = 1.80^3 = 5.83$ cm$^3$ a $\rho = \dfrac{50.0}{5.83}$`, R`$V = 1.80^3 = 5.83$ cm$^3$ and $\rho = \dfrac{50.0}{5.83}$`, 1],
              [R`$\rho = 8.57$ g cm$^{-3}$, felly **pres** (dilyn gwall o (b)(i))`, R`$\rho = 8.57$ g cm$^{-3}$, so **brass** (follow through from (b)(i))`, 1]] },
          { l: "(c)", ty: "num", m: 2,
            q: [R`Mae hyd yr ochr yn cael ei fesur fel $(1.80 \pm 0.01)$ cm. Gan anwybyddu'r ansicrwydd yn y màs, cyfrifwch yr ansicrwydd canrannol yn y dwysedd.`, R`The side length is measured as $(1.80 \pm 0.01)$ cm. Ignoring the uncertainty in the mass, calculate the percentage uncertainty in the density.`],
            a: [["ansicrwydd|uncertainty", 1.67, 0.08, "%"]],
            ms: [[R`Ansicrwydd canrannol yn yr hyd $= \dfrac{0.01}{1.80} \times 100 = 0.56\%$`, R`Percentage uncertainty in the length $= \dfrac{0.01}{1.80} \times 100 = 0.56\%$`, 1],
              [R`Ciwbio, felly $\times 3$: $1.7\%$`, R`Cubed, so $\times 3$: $1.7\%$`, 1]] }
        ] },

      // ===================== Q2 (8) Kinematics, dynamics, energy =====================
      { topic: "p-kin",
        q: [R`Mae drôn â màs $1.5$ kg yn codi'n fertigol o'r ddaear. Mae'r graff yn dangos ei gyflymder fertigol am $12$ s.`,
          R`A drone of mass $1.5$ kg rises vertically from the ground. The graph shows its vertical velocity for $12$ s.`],
        g: { x: [0, 13], y: [0, 5.2], xt: 2, yt: 1, fns: [{ f: (t) => t < 2 ? 2 * t : t < 8 ? 4 : 4 - (t - 8), to: 12 }], txt: ax(0, 13, 0, 5.2, "t / s", "v / m s⁻¹"), cap: [R`Cyflymder fertigol y drôn.`, R`The drone's vertical velocity.`] },
        p: [
          { l: "(a)", ty: "num", m: 1,
            q: [R`Cyfrifwch gyflymiad y drôn yn ystod y $2$ s cyntaf.`, R`Calculate the acceleration of the drone during the first $2$ s.`],
            a: [["cyflymiad|acceleration", 2.0, 0.02, "m s⁻²"]],
            ms: [[R`$a = \dfrac{4.0}{2.0} = 2.0$ m s$^{-2}$`, R`$a = \dfrac{4.0}{2.0} = 2.0$ m s$^{-2}$`, 1]] },
          { l: "(b)", ty: "num", m: 3,
            q: [R`Darganfyddwch gyfanswm yr uchder mae'r drôn yn ei ennill.`, R`Determine the total height gained by the drone.`],
            a: [["uchder|height", 36, 0.3, "m"]],
            ms: [[R`Defnyddio'r arwynebedd o dan y graff`, R`Use of the area under the graph`, 1],
              [R`$\tfrac{1}{2}(2)(4) + 6(4) + \tfrac{1}{2}(4)(4)$ (neu drapesiwm)`, R`$\tfrac{1}{2}(2)(4) + 6(4) + \tfrac{1}{2}(4)(4)$ (or a trapezium)`, 1],
              [R`$= 36$ m`, R`$= 36$ m`, 1]] },
          { l: "(c)", ty: "num", m: 2,
            q: [R`Cyfrifwch y grym gwthiad i fyny ar y drôn yn ystod y $2$ s cyntaf. Anwybyddwch wrthiant aer.`, R`Calculate the upward thrust on the drone during the first $2$ s. Ignore air resistance.`],
            a: [["gwthiad|thrust", 17.7, 0.15, "N"]],
            ms: [[R`$T - mg = ma$`, R`$T - mg = ma$`, 1],
              [R`$T = 1.5(9.81 + 2.0) = 17.7$ N`, R`$T = 1.5(9.81 + 2.0) = 17.7$ N`, 1]] },
          { l: "(d)", ty: "num", m: 2,
            q: [R`Cyfrifwch yr egni potensial disgyrchiant mae'r drôn yn ei ennill dros y $12$ s, a'r pŵer cymedrig sydd ei angen i ddarparu'r egni hwn.`, R`Calculate the gravitational potential energy gained by the drone over the $12$ s, and the mean power needed to provide this energy.`],
            a: [["egni|energy", 530, 3, "J"], ["pŵer|power", 44.1, 0.4, "W"]],
            ms: [[R`$E_p = 1.5 \times 9.81 \times 36 = 530$ J (dilyn gwall o (b))`, R`$E_p = 1.5 \times 9.81 \times 36 = 530$ J (follow through from (b))`, 1],
              [R`$P = \dfrac{530}{12} = 44$ W`, R`$P = \dfrac{530}{12} = 44$ W`, 1]] }
        ] },

      // ===================== Q3 (13) Projectiles =====================
      { topic: "p-kin",
        q: [R`Mae pêl yn cael ei chicio o'r ddaear ar $15.0$ m s$^{-1}$ ar ongl $40°$ uwchben y llorwedd, tuag at wal $3.0$ m o uchder sydd $12.0$ m i ffwrdd. Anwybyddwch wrthiant aer oni bai bod y cwestiwn yn dweud fel arall.`,
          R`A ball is kicked from the ground at $15.0$ m s$^{-1}$ at an angle of $40°$ above the horizontal, towards a wall $3.0$ m high that is $12.0$ m away. Ignore air resistance unless the question says otherwise.`],
        g: { x: [-1, 24], y: [-0.9, 6.2], axes: 0, fixed: 1, H: 260,
          par: [{ p: (t) => [11.49 * t, 9.642 * t - 4.905 * t * t], t: [0, 1.966], c: 0, dash: 1 }],
          polys: [[[[12, 0], [12.5, 0], [12.5, 3], [12, 3]], 3, 0.6]],
          lines: [[-1, 0, 24, 0, 9], [0, 0, 3.06, 2.57, 1, "arrow"], [12.9, 0, 12.9, 3, 3, "arrow"], [0, -0.45, 12, -0.45, 3]],
          txt: [[3.4, 2.4, "15.0 m s⁻¹", 1, "start"], [1.5, 0.35, "40°", 9, "start"], [13.2, 1.5, "3.0 m", 3, "start"], [6, -0.25, "12.0 m", 3], [12.25, 3.4, ["wal", "wall"], 3]],
          cap: [R`Nid yw'r diagram wrth raddfa.`, R`The diagram is not to scale.`] },
        p: [
          { l: "(a)", ty: "text", m: 1,
            q: [R`Esboniwch pam mae cydran lorweddol cyflymder y bêl yn aros yn gyson.`, R`Explain why the horizontal component of the ball's velocity stays constant.`],
            ms: [[R`Does dim grym llorweddol (cydeffaith) ar y bêl (dim ond pwysau, sy'n fertigol), felly dim cyflymiad llorweddol`, R`There is no (resultant) horizontal force on the ball (only weight, which is vertical), so no horizontal acceleration`, 1]] },
          { l: "(b)(i)", ty: "num", m: 2,
            q: [R`Cyfrifwch gydrannau llorweddol a fertigol cyflymder cychwynnol y bêl.`, R`Calculate the horizontal and vertical components of the ball's initial velocity.`],
            a: [["llorweddol|horizontal", 11.49, 0.06, "m s⁻¹"], ["fertigol|vertical", 9.64, 0.06, "m s⁻¹"]],
            ms: [[R`$u_H = 15.0\cos 40° = 11.5$ m s$^{-1}$`, R`$u_H = 15.0\cos 40° = 11.5$ m s$^{-1}$`, 1], [R`$u_V = 15.0\sin 40° = 9.64$ m s$^{-1}$`, R`$u_V = 15.0\sin 40° = 9.64$ m s$^{-1}$`, 1]] },
          { l: "(b)(ii)", ty: "text", m: 1,
            q: [R`Dangoswch fod y bêl yn cyrraedd y wal ar ôl tua $1.0$ s.`, R`Show that the ball reaches the wall after about $1.0$ s.`],
            ms: [[R`$t = \dfrac{12.0}{11.49} = 1.04$ s`, R`$t = \dfrac{12.0}{11.49} = 1.04$ s`, 1]] },
          { l: "(b)(iii)", ty: "num", m: 3,
            q: [R`Darganfyddwch uchder y bêl pan mae'n cyrraedd y wal, a nodwch a yw'n clirio'r wal.`, R`Determine the height of the ball when it reaches the wall, and state whether it clears the wall.`],
            a: [["uchder|height", 4.72, 0.06, "m"]],
            ms: [[R`$s = u_Vt - \tfrac{1}{2}gt^2$ gyda $t = 1.04$`, R`$s = u_Vt - \tfrac{1}{2}gt^2$ with $t = 1.04$`, 1],
              [R`$s = 9.64(1.044) - 4.905(1.044)^2 = 4.7$ m`, R`$s = 9.64(1.044) - 4.905(1.044)^2 = 4.7$ m`, 1],
              [R`$4.7$ m $> 3.0$ m, felly mae'n **clirio**'r wal (o tua $1.7$ m)`, R`$4.7$ m $> 3.0$ m, so it **clears** the wall (by about $1.7$ m)`, 1]] },
          { l: "(b)(iv)", ty: "num", m: 2,
            q: [R`Cyfrifwch uchder mwyaf y bêl.`, R`Calculate the maximum height of the ball.`],
            a: [["uchder mwyaf|max height", 4.74, 0.05, "m"]],
            ms: [[R`$v_V = 0$ ar y brig: $0 = 9.64^2 - 2(9.81)s$`, R`$v_V = 0$ at the top: $0 = 9.64^2 - 2(9.81)s$`, 1], [R`$s = 4.74$ m`, R`$s = 4.74$ m`, 1]] },
          { l: "(c)", ty: "text", m: 2,
            q: [R`Heb wneud cyfrifiad pellach, nodwch fuanedd y bêl yn union cyn iddi lanio ar dir gwastad y tu hwnt i'r wal, ac esboniwch eich ateb.`, R`Without further calculation, state the speed of the ball just before it lands on level ground beyond the wall, and explain your answer.`],
            ms: [[R`$15.0$ m s$^{-1}$`, R`$15.0$ m s$^{-1}$`, 1], [R`Mae'n glanio ar yr un uchder, felly mae'r egni cinetig yr un fath (dim colledion egni) **neu** cydran lorweddol yr un fath a chydran fertigol yr un maint`, R`It lands at the same height, so its kinetic energy is the same (no energy losses) **or** the horizontal component is unchanged and the vertical component has the same size`, 1]] },
          { l: "(d)", ty: "text", m: 2,
            q: [R`Mewn gwirionedd, mae gwrthiant aer yn gweithredu ar y bêl. Nodwch ac esboniwch un effaith ar ei llwybr.`, R`In reality, air resistance acts on the ball. State and explain one effect on its path.`],
            ms: [[R`Effaith: uchder mwyaf llai **neu** amrediad llai **neu** llwybr anghymesur (disgyn yn fwy serth)`, R`Effect: lower maximum height **or** shorter range **or** an asymmetric path (steeper descent)`, 1], [R`Esboniad: mae gwrthiant aer yn gweithredu yn erbyn y cyflymder, felly mae'n lleihau'r cydrannau llorweddol a fertigol / mae'n trosglwyddo egni i ffwrdd`, R`Explanation: air resistance acts against the velocity, so it reduces both horizontal and vertical components / it transfers energy away`, 1]] }
        ] },

      // ===================== Q4 (15) Solids under stress (practical) =====================
      { topic: "p-solids",
        q: [R`Mae myfyriwr yn ymchwilio i lein bysgota. Mae'n hongian darn o'r lein $2.40$ m o hyd o glamp, ac yn ychwanegu llwythi at y pen isaf, gan fesur yr estyniad bob tro.

| Llwyth, $F$ / N | $0.0$ | $5.0$ | $10.0$ | $15.0$ | $20.0$ |
|---|---|---|---|---|---|
| Estyniad, $x$ / mm | $0.0$ | $9.8$ | $20.1$ | $30.0$ | $40.2$ |`,
          R`A student investigates fishing line. She hangs a $2.40$ m length of the line from a clamp, and adds loads to the lower end, measuring the extension each time.

| Load, $F$ / N | $0.0$ | $5.0$ | $10.0$ | $15.0$ | $20.0$ |
|---|---|---|---|---|---|
| Extension, $x$ / mm | $0.0$ | $9.8$ | $20.1$ | $30.0$ | $40.2$ |`],
        p: [
          { l: "(a)", ty: "text", m: 2,
            q: [R`Diffiniwch **straen tynnol** a **straen**.`, R`Define **tensile stress** and **strain**.`],
            ms: [[R`Straen tynnol $=$ grym ÷ arwynebedd trawstoriadol (ar ongl sgwâr i'r grym)`, R`Tensile stress $=$ force ÷ cross-sectional area (at right angles to the force)`, 1], [R`Straen $=$ estyniad ÷ hyd gwreiddiol`, R`Strain $=$ extension ÷ original length`, 1]] },
          { l: "(b)(i)", ty: "num", m: 2,
            q: [R`Mae graff $F$ yn erbyn $x$ yn llinell syth drwy'r tarddbwynt. Defnyddiwch y data i ddarganfod y cysonyn sbring, $k$, ar gyfer y lein.`, R`A graph of $F$ against $x$ is a straight line through the origin. Use the data to determine the spring constant, $k$, of the line.`],
            a: [["k", 498, 8, "N m⁻¹"]],
            ms: [[R`Graddiant, e.e. $\dfrac{20.0}{0.0402}$ (rhaid trosi mm i m)`, R`Gradient, e.g. $\dfrac{20.0}{0.0402}$ (must convert mm to m)`, 1], [R`$k = 498$ N m$^{-1}$ (derbyn $490$–$505$)`, R`$k = 498$ N m$^{-1}$ (accept $490$–$505$)`, 1]] },
          { l: "(b)(ii)", ty: "num", m: 4,
            q: [R`Diamedr y lein yw $0.50$ mm. Cyfrifwch fodwlws Young y lein mewn GPa, gan roi eich ateb i nifer priodol o ffigurau ystyrlon.`, R`The diameter of the line is $0.50$ mm. Calculate the Young modulus of the line in GPa, giving your answer to an appropriate number of significant figures.`],
            a: [["E", 6.1, 0.15, "GPa"]],
            ms: [[R`$A = \pi(0.25 \times 10^{-3})^2 = 1.96 \times 10^{-7}$ m$^2$`, R`$A = \pi(0.25 \times 10^{-3})^2 = 1.96 \times 10^{-7}$ m$^2$`, 1],
              [R`$E = \dfrac{kl}{A}$ neu $\dfrac{Fl}{Ax}$ wedi'i ddefnyddio`, R`$E = \dfrac{kl}{A}$ or $\dfrac{Fl}{Ax}$ used`, 1],
              [R`$E = 6.1 \times 10^9$ Pa $= 6.1$ GPa (dilyn gwall o (b)(i))`, R`$E = 6.1 \times 10^9$ Pa $= 6.1$ GPa (follow through from (b)(i))`, 1],
              [R`Wedi'i roi i $2$ ff.y. (fel y diamedr)`, R`Given to $2$ s.f. (as the diameter)`, 1]] },
          { l: "(b)(iii)", ty: "num", m: 2,
            q: [R`Cyfrifwch yr egni sydd wedi'i storio yn y lein pan mae'r llwyth yn $15.0$ N.`, R`Calculate the energy stored in the line when the load is $15.0$ N.`],
            a: [["egni|energy", 0.225, 0.004, "J"]],
            ms: [[R`$E = \tfrac{1}{2}Fx$ (arwynebedd o dan y graff)`, R`$E = \tfrac{1}{2}Fx$ (area under the graph)`, 1], [R`$= \tfrac{1}{2}(15.0)(0.0300) = 0.225$ J`, R`$= \tfrac{1}{2}(15.0)(0.0300) = 0.225$ J`, 1]] },
          { l: "(c)", ty: "text", m: 2,
            q: [R`Esboniwch pam mae'r myfyriwr yn defnyddio darn **hir** a **thenau** o'r lein.`, R`Explain why the student uses a **long** and **thin** length of the line.`],
            ms: [[R`Hir: estyniad mwy (mae $x \propto l$), felly ansicrwydd canrannol llai yn yr estyniad`, R`Long: larger extension ($x \propto l$), so a smaller percentage uncertainty in the extension`, 1], [R`Tenau: arwynebedd bach, felly straen mawr / estyniad mawr gyda llwythi bach`, R`Thin: small area, so a large stress / large extension with small loads`, 1]] },
          { l: "(d)", ty: "text", m: 3,
            q: [R`Mae'r myfyriwr wedyn yn ymestyn band rwber ac yn tynnu'r llwyth i ffwrdd. Disgrifiwch sut mae'r graff grym–estyniad wrth **ddadlwytho** yn wahanol i'r graff wrth **lwytho**, ac esboniwch beth mae hyn yn ei ddangos.`, R`The student then stretches a rubber band and removes the load. Describe how the force–extension graph when **unloading** differs from the graph when **loading**, and explain what this shows.`],
            ms: [[R`Mae'r gromlin ddadlwytho **o dan** y gromlin lwytho (hysteresis), ond mae'n dychwelyd i (bron) estyniad sero`, R`The unloading curve is **below** the loading curve (hysteresis), but it returns to (nearly) zero extension`, 1],
              [R`Mae'r arwynebedd rhwng y cromliniau yn cynrychioli egni sy'n cael ei drosglwyddo'n **wres** (egni thermol) yn y rwber`, R`The area between the curves represents energy transferred as **heat** (thermal energy) in the rubber`, 1],
              [R`Mae'r rwber yn **elastig** (mae'n dychwelyd i'w hyd gwreiddiol) er nad yw'n dilyn deddf Hooke`, R`The rubber is **elastic** (it returns to its original length) even though it doesn't obey Hooke's law`, 1]] }
        ] },

      // ===================== Q5 (16) Momentum =====================
      { topic: "p-dyn",
        q: [R`Mae car â màs $1200$ kg yn teithio ar $15.0$ m s$^{-1}$ ac yn taro cefn car llonydd â màs $800$ kg. Mae'r ddau gar yn symud ymlaen gyda'i gilydd yn syth ar ôl y gwrthdrawiad.`,
          R`A car of mass $1200$ kg travelling at $15.0$ m s$^{-1}$ hits the back of a stationary car of mass $800$ kg. The two cars move off together immediately after the collision.`],
        p: [
          { l: "(a)", ty: "text", m: 1,
            q: [R`Nodwch ail ddeddf Newton yn nhermau momentwm.`, R`State Newton's second law in terms of momentum.`],
            ms: [[R`Mae'r grym cydeffaith yn hafal i gyfradd newid momentwm (ac i'r un cyfeiriad)`, R`The resultant force is equal to the rate of change of momentum (and in the same direction)`, 1]] },
          { l: "(b)(i)", ty: "num", m: 3,
            q: [R`Cyfrifwch gyflymder y ddau gar yn syth ar ôl y gwrthdrawiad.`, R`Calculate the velocity of the two cars immediately after the collision.`],
            a: [["cyflymder|velocity", 9.0, 0.05, "m s⁻¹"]],
            ms: [[R`Cadwraeth momentwm wedi'i ddefnyddio`, R`Conservation of momentum used`, 1], [R`$1200 \times 15.0 = 2000v$`, R`$1200 \times 15.0 = 2000v$`, 1], [R`$v = 9.0$ m s$^{-1}$`, R`$v = 9.0$ m s$^{-1}$`, 1]] },
          { l: "(b)(ii)", ty: "num", m: 3,
            q: [R`Dangoswch fod y gwrthdrawiad yn anelastig drwy gyfrifo'r egni cinetig sy'n cael ei golli.`, R`Show that the collision is inelastic by calculating the kinetic energy lost.`],
            a: [["egni a gollwyd|energy lost", 54000, 600, "J"]],
            ms: [[R`$E_k$ cyn $= \tfrac{1}{2}(1200)(15.0)^2 = 135\,000$ J`, R`$E_k$ before $= \tfrac{1}{2}(1200)(15.0)^2 = 135\,000$ J`, 1], [R`$E_k$ ar ôl $= \tfrac{1}{2}(2000)(9.0)^2 = 81\,000$ J`, R`$E_k$ after $= \tfrac{1}{2}(2000)(9.0)^2 = 81\,000$ J`, 1], [R`Colled $= 54\,000$ J; mae egni cinetig yn cael ei golli felly mae'n anelastig`, R`Loss $= 54\,000$ J; kinetic energy is lost so it is inelastic`, 1]] },
          { l: "(b)(iii)", ty: "num", m: 2,
            q: [R`Mae'r gwrthdrawiad yn para $0.12$ s. Cyfrifwch y grym cymedrig ar y car $800$ kg.`, R`The collision lasts $0.12$ s. Calculate the mean force on the $800$ kg car.`],
            a: [["grym|force", 60000, 700, "N"]],
            ms: [[R`$\Delta p = 800 \times 9.0 = 7200$ kg m s$^{-1}$`, R`$\Delta p = 800 \times 9.0 = 7200$ kg m s$^{-1}$`, 1], [R`$F = \dfrac{7200}{0.12} = 6.0 \times 10^4$ N`, R`$F = \dfrac{7200}{0.12} = 6.0 \times 10^4$ N`, 1]] },
          { l: "(b)(iv)", ty: "pick", m: 2,
            q: [R`Ticiwch **bob** maint sy'n cael ei gadw yn y gwrthdrawiad hwn.`, R`Tick **every** quantity that is conserved in this collision.`],
            o: [["cyfanswm momentwm", "total momentum"], ["cyfanswm egni cinetig", "total kinetic energy"], ["cyfanswm egni", "total energy"], ["cyflymder y car $1200$ kg", "velocity of the $1200$ kg car"]], c: [0, 2],
            ms: [[R`Momentwm ac egni cyfan yn unig (colli $1$ marc am bob gwall)`, R`Momentum and total energy only (lose $1$ mark per error)`, 2]] },
          { l: "(c)", ty: "num", m: 3,
            q: [R`Yn y car cyntaf, mae bag aer yn dod â gyrrwr $70$ kg o $9.0$ m s$^{-1}$ i ddisymudedd. Mae'r graff yn dangos sut mae'r grym ar y gyrrwr yn newid gydag amser. Darganfyddwch y grym mwyaf, $F_{\max}$.`, R`In the first car, an airbag brings a $70$ kg driver from $9.0$ m s$^{-1}$ to rest. The graph shows how the force on the driver varies with time. Determine the maximum force, $F_{\max}$.`],
            g: { x: [0, 0.17], y: [0, 1.25], xt: 0.05, yt: 100, fns: [{ f: (t) => t < 0.05 ? t / 0.05 : t < 0.15 ? 1 - (t - 0.05) / 0.1 : 0, to: 0.16 }], lines: [[0, 1, 0.05, 1, 3, "dash"]], txt: ax(0, 0.17, 0, 1.25, "t / s", ["grym / N", "force / N"]).concat([[0.003, 1.04, "F max", 3, "start"]]), cap: [R`Grym ar y gyrrwr yn ystod y gwrthdrawiad.`, R`Force on the driver during the collision.`] },
            a: [["F max", 8400, 90, "N"]],
            ms: [[R`Newid momentwm $= 70 \times 9.0 = 630$ N s`, R`Change in momentum $= 70 \times 9.0 = 630$ N s`, 1], [R`Arwynebedd o dan y graff $= \tfrac{1}{2}(0.15)F_{\max}$`, R`Area under the graph $= \tfrac{1}{2}(0.15)F_{\max}$`, 1], [R`$F_{\max} = 8400$ N`, R`$F_{\max} = 8400$ N`, 1]] },
          { l: "(d)", ty: "text", m: 2,
            q: [R`Esboniwch, yn nhermau momentwm, pam mae bag aer yn lleihau'r risg o anaf.`, R`Explain, in terms of momentum, why an airbag reduces the risk of injury.`],
            ms: [[R`Mae'r newid momentwm yr un fath (mae'r gyrrwr yn stopio beth bynnag)`, R`The change in momentum is the same (the driver stops either way)`, 1], [R`Mae'r bag aer yn cynyddu'r amser, felly mae'r grym (cyfradd newid momentwm) yn llai`, R`The airbag increases the time, so the force (rate of change of momentum) is smaller`, 1]] }
        ] },

      // ===================== Q6 (9) Particles, with the QER =====================
      { topic: "p-particles",
        q: [R`Mae niwtron rhydd yn dadfeilio i broton, electron a gwrthniwtrino electron:
$$n \to p + e^- + \bar{\nu}_e$$`, R`A free neutron decays into a proton, an electron and an electron antineutrino:
$$n \to p + e^- + \bar{\nu}_e$$`],
        p: [
          { l: "(a)", ty: "qer", m: 6,
            q: [R`Rhowch ddisgrifiad manwl o'r dadfeiliad hwn. Dylech gynnwys y newid cwarc, y rhyngweithiad sy'n gyfrifol, a sut mae deddfau cadwraeth yn berthnasol.`, R`Give a detailed description of this decay. You should include the quark change, the interaction responsible, and how conservation laws apply.`],
            ind: [[R`Cyfansoddiad cwarc: niwtron $= udd$, proton $= uud$`, R`Quark composition: neutron $= udd$, proton $= uud$`],
              [R`Mae cwarc $d$ yn newid yn gwarc $u$ ($d \to u + e^- + \bar{\nu}_e$)`, R`A $d$ quark changes into a $u$ quark ($d \to u + e^- + \bar{\nu}_e$)`],
              [R`Y rhyngweithiad **gwan** sy'n gyfrifol: mae newid blas cwarc a niwtrino yn dangos hyn`, R`The **weak** interaction is responsible: a quark flavour change and a neutrino show this`],
              [R`Gwefr: $0 = +1 - 1 + 0$, wedi'i chadw`, R`Charge: $0 = +1 - 1 + 0$, conserved`],
              [R`Rhif baryon: $1 = 1 + 0 + 0$, wedi'i gadw`, R`Baryon number: $1 = 1 + 0 + 0$, conserved`],
              [R`Rhif lepton: $0 = 0 + 1 - 1$ (electron $+1$, gwrthniwtrino $-1$), wedi'i gadw`, R`Lepton number: $0 = 0 + 1 - 1$ (electron $+1$, antineutrino $-1$), conserved`],
              [R`Mae'r gwrthniwtrino yn angenrheidiol i gadw rhif lepton`, R`The antineutrino is needed to conserve lepton number`]],
            lv: [[R`**Lefel 3 (5–6 marc):** disgrifiad llawn o'r newid cwarc, y rhyngweithiad gwan **gyda rheswm**, a'r **tair** deddf gadwraeth wedi'u gwirio. Esboniad clir, wedi'i drefnu'n rhesymegol, gyda'r termau cywir.`, R`**Level 3 (5–6 marks):** a full description of the quark change, the weak interaction **with a reason**, and **all three** conservation laws checked. A clear, logically organised explanation using the correct terms.`],
              [R`**Lefel 2 (3–4 marc):** y newid cwarc a'r rhyngweithiad gwan, a **dwy** ddeddf gadwraeth wedi'u gwirio. Esboniad gyda rhywfaint o strwythur.`, R`**Level 2 (3–4 marks):** the quark change and the weak interaction, and **two** conservation laws checked. An explanation with some structure.`],
              [R`**Lefel 1 (1–2 marc):** un neu ddau bwynt cywir, e.e. y newid cwarc **neu** un ddeddf gadwraeth. Ychydig o strwythur.`, R`**Level 1 (1–2 marks):** one or two correct points, e.g. the quark change **or** one conservation law. Little structure.`],
              [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]] },
          { l: "(b)(i)", ty: "text", m: 2,
            q: [R`Mae'r baryon $\Delta^{++}$ yn cynnwys cwarciau cenhedlaeth gyntaf yn unig a'i wefr yw $+2e$. Darganfyddwch ei gyfansoddiad cwarc, gan ddangos eich rhesymu.`, R`The $\Delta^{++}$ baryon contains only first-generation quarks and its charge is $+2e$. Determine its quark composition, showing your reasoning.`],
            ms: [[R`Baryon, felly tri chwarc; gwefrau $u = +\tfrac{2}{3}e$, $d = -\tfrac{1}{3}e$`, R`Baryon, so three quarks; charges $u = +\tfrac{2}{3}e$, $d = -\tfrac{1}{3}e$`, 1], [R`$uuu$: $3 \times \tfrac{2}{3}e = +2e$`, R`$uuu$: $3 \times \tfrac{2}{3}e = +2e$`, 1]] },
          { l: "(b)(ii)", ty: "pick", m: 1,
            q: [R`Ticiwch **bob** term sy'n disgrifio pion â gwefr bositif, $\pi^+$.`, R`Tick **every** term that describes a positive pion, $\pi^+$.`],
            o: [["meson", "meson"], ["hadron", "hadron"], ["baryon", "baryon"], ["lepton", "lepton"]], c: [0, 1],
            ms: [[R`meson **a** hadron yn unig`, R`meson **and** hadron only`, 1]] }
        ] },

      // ===================== Q7 (11) Stars =====================
      { topic: "p-stars",
        q: [R`Mae Seren X yn gawr coch. Mae ei sbectrwm yn brig ar donfedd $920$ nm, a'i goleuedd yw $4.0 \times 10^{31}$ W.

(Wien: $\lambda_{\max}T = 2.90 \times 10^{-3}$ m K; Stefan: $\sigma = 5.67 \times 10^{-8}$ W m$^{-2}$ K$^{-4}$)`, R`Star X is a red giant. Its spectrum peaks at a wavelength of $920$ nm, and its luminosity is $4.0 \times 10^{31}$ W.

(Wien: $\lambda_{\max}T = 2.90 \times 10^{-3}$ m K; Stefan: $\sigma = 5.67 \times 10^{-8}$ W m$^{-2}$ K$^{-4}$)`],
        p: [
          { l: "(a)", ty: "num", m: 2,
            q: [R`Cyfrifwch dymheredd arwyneb Seren X.`, R`Calculate the surface temperature of Star X.`],
            a: [["T", 3150, 15, "K"]],
            ms: [[R`$T = \dfrac{2.90 \times 10^{-3}}{920 \times 10^{-9}}$`, R`$T = \dfrac{2.90 \times 10^{-3}}{920 \times 10^{-9}}$`, 1], [R`$T = 3150$ K`, R`$T = 3150$ K`, 1]] },
          { l: "(b)", ty: "num", m: 3,
            q: [R`Cyfrifwch radiws Seren X.`, R`Calculate the radius of Star X.`],
            a: [["r", 7.54e11, 0.15e11, "m"]],
            ms: [[R`$P = A\sigma T^4$ wedi'i ddefnyddio, gydag $A = 4\pi r^2$`, R`$P = A\sigma T^4$ used, with $A = 4\pi r^2$`, 1], [R`$A = \dfrac{4.0 \times 10^{31}}{5.67 \times 10^{-8} \times 3150^4} = 7.1 \times 10^{24}$ m$^2$`, R`$A = \dfrac{4.0 \times 10^{31}}{5.67 \times 10^{-8} \times 3150^4} = 7.1 \times 10^{24}$ m$^2$`, 1], [R`$r = 7.5 \times 10^{11}$ m (dilyn gwall o (a))`, R`$r = 7.5 \times 10^{11}$ m (follow through from (a))`, 1]] },
          { l: "(c)", ty: "num", m: 2,
            q: [R`Mae Seren X $6.0 \times 10^{18}$ m o'r Ddaear. Cyfrifwch arddwysedd ei phelydriad yn y Ddaear.`, R`Star X is $6.0 \times 10^{18}$ m from Earth. Calculate the intensity of its radiation at Earth.`],
            a: [["I", 8.84e-8, 0.1e-8, "W m⁻²"]],
            ms: [[R`$I = \dfrac{P}{4\pi d^2}$`, R`$I = \dfrac{P}{4\pi d^2}$`, 1], [R`$I = 8.8 \times 10^{-8}$ W m$^{-2}$`, R`$I = 8.8 \times 10^{-8}$ W m$^{-2}$`, 1]] },
          { l: "(d)", ty: "text", m: 3,
            q: [R`Mae sbectrwm Seren X yn dangos llinellau tywyll ar gefndir di-dor. Esboniwch sut mae'r llinellau hyn yn cael eu cynhyrchu a beth maen nhw'n ei ddweud wrthym.`, R`The spectrum of Star X shows dark lines on a continuous background. Explain how these lines are produced and what they tell us.`],
            ms: [[R`Mae'r arwyneb poeth yn allyrru sbectrwm di-dor (pelydriad corff du)`, R`The hot surface emits a continuous spectrum (black body radiation)`, 1], [R`Mae atomau yn yr haenau allanol oerach yn **amsugno** ffotonau ar donfeddau penodol, gan godi electronau rhwng lefelau egni ($\Delta E = hf$)`, R`Atoms in the cooler outer layers **absorb** photons at particular wavelengths, raising electrons between energy levels ($\Delta E = hf$)`, 1], [R`Mae'r tonfeddau'n unigryw i bob elfen, felly maen nhw'n dangos pa **elfennau** sydd yn atmosffer y seren`, R`The wavelengths are unique to each element, so they show which **elements** are in the star's atmosphere`, 1]] },
          { l: "(e)", ty: "text", m: 1,
            q: [R`Awgrymwch pam mae seryddwyr yn arsylwi sêr ar draws llawer o donfeddau gwahanol, nid golau gweladwy yn unig.`, R`Suggest why astronomers observe stars across many different wavelengths, not only visible light.`],
            ms: [[R`Mae gwrthrychau/prosesau gwahanol (e.e. llwch oer, nwy poeth iawn) yn allyrru'n bennaf mewn rhannau gwahanol o'r sbectrwm EM, felly mae pob tonfedd yn rhoi gwybodaeth wahanol`, R`Different objects/processes (e.g. cool dust, very hot gas) emit mainly in different parts of the EM spectrum, so each wavelength gives different information`, 1]] }
        ] }
    ]
  });
})();

// ---------- 6-mark questions (kind: "six") ----------
// One extended-response question each, marked simply: one mark per mark-scheme point in the answer, up to 6.
(() => {
  (window.MOCKS = window.MOCKS || []).push({
    id: "p1-six1", kind: "six", subj: "physics", unit: "p1", as: true, mins: 8, total: 6, kit: ["pen", "paper"],
    t: ["UG Uned 1: mesur $g$ drwy gwymp rhydd", "AS Unit 1: measuring $g$ by free fall"],
    qs: [{ topic: "p-kin",
      q: [R`Mae'r cyflymiad oherwydd disgyrchiant, $g$, yn cael ei fesur yn y labordy drwy ollwng gwrthrych o ddisymudedd.`, R`The acceleration due to gravity, $g$, is measured in the laboratory by dropping an object from rest.`],
      p: [{ l: "", ty: "qer", m: 6, perPoint: 1,
        q: [R`Disgrifiwch arbrawf i ddarganfod gwerth $g$ drwy gwymp rhydd. Dylech gynnwys y cyfarpar, y mesuriadau, sut i ddadansoddi'r canlyniadau gan ddefnyddio graff, a sut i leihau ansicrwydd.`, R`Describe an experiment to determine $g$ by free fall. You should include the apparatus, the measurements, how to analyse the results using a graph, and how to reduce uncertainty.`],
        ind: [
          [R`Cyfarpar: pêl ddur/gwrthrych bach dwys, electromagnet (neu ryddhau â llaw) a phad trap / clwydi golau wedi'u cysylltu ag amserydd electronig`, R`Apparatus: a steel ball/small dense object, an electromagnet (or hand release) and a trapdoor / light gates connected to an electronic timer`],
          [R`Mesur yr uchder $h$ (o waelod y bêl i'r pad) â riwl fetr`, R`Measure the height $h$ (from the bottom of the ball to the pad) with a metre rule`],
          [R`Mesur yr amser cwympo $t$ â'r amserydd (yn dechrau pan mae'r bêl yn cael ei rhyddhau)`, R`Measure the fall time $t$ with the timer (starting when the ball is released)`],
          [R`Ailadrodd ar gyfer amrediad o uchderau (o leiaf $5$), ac ailadrodd pob un a chymryd cymedr $t$`, R`Repeat for a range of heights (at least $5$), and repeat each one and take the mean $t$`],
          [R`O $s = ut + \tfrac{1}{2}at^2$ gydag $u = 0$: $h = \tfrac{1}{2}gt^2$`, R`From $s = ut + \tfrac{1}{2}at^2$ with $u = 0$: $h = \tfrac{1}{2}gt^2$`],
          [R`Plotio $h$ yn erbyn $t^2$: llinell syth drwy'r tarddbwynt`, R`Plot $h$ against $t^2$: a straight line through the origin`],
          [R`Graddiant $= \tfrac{1}{2}g$, felly $g = 2 \times$ graddiant`, R`Gradient $= \tfrac{1}{2}g$, so $g = 2 \times$ gradient`],
          [R`Lleihau ansicrwydd: defnyddio gwrthrych dwys (gwrthiant aer dibwys), uchderau mawr (ansicrwydd canrannol llai yn $t$ ac $h$), amserydd electronig yn hytrach na stopwats, osgoi gwall paralacs wrth fesur $h$`, R`Reducing uncertainty: use a dense object (negligible air resistance), large heights (smaller percentage uncertainty in $t$ and $h$), an electronic timer not a stopwatch, avoid parallax error when measuring $h$`]],
        lv: [[R`**Lefel 3 (5–6 marc):** cyfarpar, mesuriadau, dadansoddiad graff **llawn** (gan gynnwys $g = 2 \times$ graddiant) a **dau** ddull o leihau ansicrwydd. Esboniad clir, wedi'i drefnu'n rhesymegol.`, R`**Level 3 (5–6 marks):** apparatus, measurements, a **full** graph analysis (including $g = 2 \times$ gradient) and **two** ways to reduce uncertainty. A clear, logically organised account.`],
          [R`**Lefel 2 (3–4 marc):** cyfarpar a mesuriadau, a rhywfaint o ddadansoddiad (e.e. $h = \tfrac{1}{2}gt^2$ neu graff) **neu** un dull o leihau ansicrwydd. Rhywfaint o strwythur.`, R`**Level 2 (3–4 marks):** apparatus and measurements, with some analysis (e.g. $h = \tfrac{1}{2}gt^2$ or a graph) **or** one way to reduce uncertainty. Some structure.`],
          [R`**Lefel 1 (1–2 marc):** rhai pwyntiau perthnasol, e.e. gollwng pêl a'i hamseru. Ychydig o strwythur.`, R`**Level 1 (1–2 marks):** some relevant points, e.g. dropping a ball and timing it. Little structure.`],
          [R`**0 marc:** dim byd sy'n haeddu marc.`, R`**0 marks:** nothing worthy of credit.`]],
        model: [R`Mae pêl ddur yn cael ei dal gan electromagnet uwchben pad trap. Mae diffodd yr electromagnet yn rhyddhau'r bêl ac yn dechrau amserydd electronig; mae'r bêl yn taro'r pad, sy'n stopio'r amserydd. Rwy'n mesur yr uchder $h$ o waelod y bêl i'r pad â riwl fetr, gan edrych ar lefel y llygad i osgoi paralacs, ac yn cofnodi'r amser $t$.

Rwy'n ailadrodd ar gyfer o leiaf pum uchder rhwng tua $0.30$ m ac $1.5$ m, gan gymryd tri darlleniad ar gyfer pob uchder a chyfrifo'r cymedr. Gan fod $u = 0$, mae $s = ut + \tfrac{1}{2}at^2$ yn rhoi $h = \tfrac{1}{2}gt^2$, felly mae graff o $h$ yn erbyn $t^2$ yn llinell syth drwy'r tarddbwynt gyda graddiant $\tfrac{1}{2}g$. Rwy'n cyfrifo $g = 2 \times$ graddiant.

I leihau ansicrwydd, rwy'n defnyddio pêl ddur ddwys fel bod gwrthiant aer yn ddibwys, amserydd electronig yn lle stopwats (dim amser ymateb), ac uchderau mawr fel bod yr ansicrwydd canrannol yn $h$ a $t$ yn llai. Mae'r graff hefyd yn dangos unrhyw wall systematig (e.e. oedi wrth i'r electromagnet ryddhau) fel rhyngdoriad, heb effeithio ar y graddiant.`,
          R`A steel ball is held by an electromagnet above a trapdoor. Switching off the electromagnet releases the ball and starts an electronic timer; the ball hits the trapdoor, which stops the timer. I measure the height $h$ from the bottom of the ball to the trapdoor with a metre rule, looking at eye level to avoid parallax, and record the time $t$.

I repeat for at least five heights between about $0.30$ m and $1.5$ m, taking three readings at each height and working out the mean. Since $u = 0$, $s = ut + \tfrac{1}{2}at^2$ gives $h = \tfrac{1}{2}gt^2$, so a graph of $h$ against $t^2$ is a straight line through the origin with gradient $\tfrac{1}{2}g$. I calculate $g = 2 \times$ gradient.

To reduce uncertainty, I use a dense steel ball so that air resistance is negligible, an electronic timer instead of a stopwatch (no reaction time), and large heights so that the percentage uncertainty in $h$ and $t$ is smaller. The graph also shows any systematic error (e.g. a delay as the electromagnet releases) as an intercept, without affecting the gradient.`] }] }]
  });
})();
