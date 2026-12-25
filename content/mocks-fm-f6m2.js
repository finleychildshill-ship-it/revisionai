// Mock exam 2, A2 Further Maths Unit 6 (Further Mechanics B). Same format as mocks-physics.js (see its notes).
// Original questions in WJEC style, not WJEC papers. 80 marks, 1 h 45 min, g = 9.8. Mixed and uneven:
// equilibrium of rigid bodies twice (a solid and a hinged rod). No grade boundaries.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "f6-m2", subj: "fmaths", unit: "f6", as: false, mins: 105, kit: ["pen", "paper", "calc", "formula"], total: 80,
    t: ["Arholiad ffug 2: U2 Uned 6, Mecaneg Bellach B", "Mock exam 2: A2 Unit 6, Further Mechanics B"],
    qs: [
      // ===== Q1 (14) Damped oscillations =====
      { topic: "fn-damp", q: [R`Mae gronyn, màs $0.4$ kg, wedi'i gysylltu â sbring ac yn symud ar hyd llinell syth lorweddol. Ar amser $t$ eiliad, ei ddadleoliad o'r safle ecwilibriwm $O$ yw $x$ m. Mae'r sbring yn rhoi grym adfer o $10x$ N, ac mae gwrthiant o $kv$ N, lle $v$ m s$^{-1}$ yw'r cyflymder.`, R`A particle, of mass $0.4$ kg, is attached to a spring and moves along a horizontal straight line. At time $t$ seconds, its displacement from the equilibrium position $O$ is $x$ m. The spring exerts a restoring force of $10x$ N, and there is a resistance of $kv$ N, where $v$ m s$^{-1}$ is the velocity.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch werth $k$ ar gyfer gwanychu critigol.`, R`Find the value of $k$ for critical damping.`],
            a: [["k", 4, 0.001, ""]], ms: [same(R`$0.4\ddot{x} + k\dot{x} + 10x = 0$, $k^2 = 4 \times 0.4 \times 10$`, 1), same(R`$k = 4$`, 1)] },
          { l: "(b)", ty: "text", m: 7, q: [R`Yn achos $k = 2.4$, mae'r gronyn yn cael ei ryddhau o orffwys pan $x = 0.25$. Dangoswch fod $x = e^{-3t}\left(\dfrac14\cos 4t + \dfrac{3}{16}\sin 4t\right)$.`, R`In the case $k = 2.4$, the particle is released from rest when $x = 0.25$. Show that $x = e^{-3t}\left(\dfrac14\cos 4t + \dfrac{3}{16}\sin 4t\right)$.`],
            ms: [same(R`$\ddot{x} + 6\dot{x} + 25x = 0$`, 1), same(R`$m^2 + 6m + 25 = 0$, $m = -3 \pm 4i$`, 1), same(R`$x = e^{-3t}(A\cos 4t + B\sin 4t)$`, 1), same(R`$A = \tfrac14$`, 1), same(R`$\dot{x} = -3e^{-3t}(A\cos 4t + B\sin 4t) + e^{-3t}(-4A\sin 4t + 4B\cos 4t)$`, 1), same(R`$-3A + 4B = 0$`, 1), same(R`$B = \tfrac{3}{16}$`, 1)] },
          { l: "(c)", ty: "text", m: 3, q: [R`Disgrifiwch y mudiant, a darganfyddwch y cyfnod rhwng pasio $O$ yn yr un cyfeiriad ddwywaith yn olynol.`, R`Describe the motion, and find the time between successive passes through $O$ in the same direction.`],
            ms: [[R`Osgiliadau gyda'r osgled yn lleihau'n esbonyddol (gwanychu ysgafn)`, R`Oscillations with exponentially decreasing amplitude (light damping)`, 1], same(R`$\dfrac{2\pi}{4}$`, 1), same(R`$= \dfrac{\pi}{2} = 1.57$ s`, 1)] },
          { l: "(d)", ty: "num", m: 2, q: [R`Darganfyddwch ddadleoliad y gronyn pan $t = 0.5$.`, R`Find the displacement of the particle when $t = 0.5$.`],
            a: [["x", 0.0148, 0.0003, "m"]], ms: [same(R`$e^{-1.5}\left(\tfrac14\cos 2 + \tfrac{3}{16}\sin 2\right)$`, 1), same(R`$= 0.0148$ m`, 1)] }] },

      // ===== Q2 (13) A boat coasting against a v² resistance =====
      { topic: "fn-varacc", q: [R`Mae cwch, màs $250$ kg, yn symud ar draws dŵr llonydd. Pan mae'n symud ar $6$ m s$^{-1}$, mae'r injan yn cael ei diffodd. Wedi hynny, yr unig rym llorweddol ar y cwch yw gwrthiant o $10v^2$ N, lle $v$ m s$^{-1}$ yw ei fuanedd.`, R`A boat, of mass $250$ kg, is moving across still water. When it is moving at $6$ m s$^{-1}$, the engine is switched off. After that, the only horizontal force on the boat is a resistance of $10v^2$ N, where $v$ m s$^{-1}$ is its speed.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Dangoswch fod $v = 6e^{-0.04x}$, lle $x$ m yw'r pellter a deithiwyd ers diffodd yr injan.`, R`Show that $v = 6e^{-0.04x}$, where $x$ m is the distance travelled since the engine was switched off.`],
            ms: [same(R`$250v\dfrac{dv}{dx} = -10v^2$`, 1), same(R`$\displaystyle\int \frac{dv}{v} = -\int 0.04\,dx$`, 1), same(R`$\ln v = -0.04x + c$`, 1), same(R`$c = \ln 6$`, 1), same(R`$v = 6e^{-0.04x}$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch y pellter mae'r cwch yn ei deithio wrth i'w fuanedd ostwng i $2$ m s$^{-1}$.`, R`Find the distance the boat travels as its speed falls to $2$ m s$^{-1}$.`],
            a: [["pellter|distance", 27.5, 0.1, "m"]], ms: [same(R`$2 = 6e^{-0.04x} \Rightarrow x = 25\ln 3$`, 1), same(R`$= 27.5$ m`, 1)] },
          { l: "(c)", ty: "num", m: 4, q: [R`Darganfyddwch yr amser mae'n ei gymryd i'r buanedd ostwng o $6$ m s$^{-1}$ i $2$ m s$^{-1}$.`, R`Find the time it takes for the speed to fall from $6$ m s$^{-1}$ to $2$ m s$^{-1}$.`],
            a: [["amser|time", 8.33, 0.02, "s"]], ms: [same(R`$250\dfrac{dv}{dt} = -10v^2$`, 1), same(R`$\dfrac1v = 0.04t + c$, $c = \dfrac16$`, 1), same(R`$\dfrac12 - \dfrac16 = 0.04t$`, 1), same(R`$t = 8.33$ s`, 1)] },
          { l: "(d)", ty: "text", m: 2, q: [R`Yn ôl y model, a yw'r cwch byth yn stopio? Rhowch sylw ar realaeth y model.`, R`According to the model, does the boat ever stop? Comment on the realism of the model.`],
            ms: [[R`Na: mae $v = 6e^{-0.04x} > 0$ bob amser, ac mae'r pellter yn tyfu heb derfyn`, R`No: $v = 6e^{-0.04x} > 0$ always, and the distance grows without limit`, 1], [R`Mewn gwirionedd, ar fuaneddau isel mae'r gwrthiant yn agosach at fod mewn cyfrannedd â $v$, a byddai'r cwch yn stopio`, R`In reality, at low speeds the resistance is closer to being proportional to $v$, and the boat would stop`, 1]] }] },

      // ===== Q3 (12) Oblique collision of two spheres =====
      { topic: "fn-imp2d", q: [R`Mae dau sffêr llyfn unffurf, $A$ a $B$, o'r un radiws, yn symud ar fwrdd llorweddol llyfn. Mae gan $A$ fàs $2$ kg a chyflymder $(5\mathbf{i} + 2\mathbf{j})$ m s$^{-1}$; mae gan $B$ fàs $3$ kg a chyflymder $(-2\mathbf{i} + 3\mathbf{j})$ m s$^{-1}$. Maen nhw'n gwrthdaro pan mae'r llinell rhwng eu canolau'n baralel i $\mathbf{i}$. Y cyfernod adfer yw $0.6$.`, R`Two smooth uniform spheres, $A$ and $B$, of equal radius, move on a smooth horizontal table. $A$ has mass $2$ kg and velocity $(5\mathbf{i} + 2\mathbf{j})$ m s$^{-1}$; $B$ has mass $3$ kg and velocity $(-2\mathbf{i} + 3\mathbf{j})$ m s$^{-1}$. They collide when the line of their centres is parallel to $\mathbf{i}$. The coefficient of restitution is $0.6$.`],
        p: [
          { l: "(a)", ty: "text", m: 7, q: [R`Darganfyddwch gyflymder $A$ a chyflymder $B$ yn syth ar ôl y gwrthdrawiad.`, R`Find the velocity of $A$ and the velocity of $B$ immediately after the collision.`],
            ms: [[R`Cydrannau-$\mathbf{j}$ heb newid: $2$ a $3$`, R`$\mathbf{j}$-components unchanged: $2$ and $3$`, 1], same(R`$2 \times 5 + 3 \times (-2) = 2a + 3b$`, 1), same(R`$2a + 3b = 4$`, 1), same(R`$b - a = 0.6 \times 7 = 4.2$`, 1), same(R`$a = -1.72$, $b = 2.48$`, 1), same(R`$\mathbf{v}_A = (-1.72\mathbf{i} + 2\mathbf{j})$ m s$^{-1}$`, 1), same(R`$\mathbf{v}_B = (2.48\mathbf{i} + 3\mathbf{j})$ m s$^{-1}$`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch faint yr ysgogiad ar $B$.`, R`Find the magnitude of the impulse on $B$.`],
            a: [["ysgogiad|impulse", 13.44, 0.01, "Ns"]], ms: [same(R`$3(2.48 - (-2))$`, 1), [R`$= 13.44$ N s`, R`$= 13.44$ N s`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Darganfyddwch y golled egni cinetig.`, R`Find the loss of kinetic energy.`],
            a: [["colled|loss", 18.8, 0.05, "J"]], ms: [same(R`$\tfrac12(2)(29) + \tfrac12(3)(13) = 48.5$`, 1), same(R`$\tfrac12(2)(1.72^2 + 4) + \tfrac12(3)(2.48^2 + 9) = 29.68$`, 1), same(R`$48.5 - 29.68 = 18.8$ J`, 1)] }] },

      // ===== Q4 (14) A top made of a cone and a hemisphere =====
      { topic: "fn-com", q: [R`Mae tegan wedi'i wneud o gôn solet unffurf, uchder $h$ cm a radiws gwaelod $4$ cm, wedi'i osod ar hemisffêr solet unffurf, radiws $4$ cm, gyda'u hwynebau gwastad yn cyd-fynd. Mae'r ddau wedi'u gwneud o'r un defnydd. Gadewch i $O$ fod yn ganol yr wyneb gwastad cyffredin.`, R`A toy is made from a uniform solid cone, of height $h$ cm and base radius $4$ cm, fixed to a uniform solid hemisphere, of radius $4$ cm, with their plane faces coinciding. Both are made of the same material. Let $O$ be the centre of the common plane face.`],
        p: [
          { l: "(a)", ty: "text", m: 7, q: [R`Pan $h = 6$, dangoswch fod canol màs y tegan $\dfrac{3}{14}$ cm o $O$, a nodwch ar ba ochr i $O$ mae.`, R`When $h = 6$, show that the centre of mass of the toy is $\dfrac{3}{14}$ cm from $O$, and state on which side of $O$ it lies.`],
            ms: [[R`Cyfaint y côn $= \tfrac13\pi(16)(6) = 32\pi$`, R`Volume of cone $= \tfrac13\pi(16)(6) = 32\pi$`, 1], [R`Cyfaint yr hemisffêr $= \tfrac23\pi(64) = \tfrac{128}{3}\pi$`, R`Volume of hemisphere $= \tfrac23\pi(64) = \tfrac{128}{3}\pi$`, 1], [R`Pellteroedd o $O$: côn $\tfrac{h}{4} = 1.5$ i fyny; hemisffêr $\tfrac{3r}{8} = 1.5$ i lawr`, R`Distances from $O$: cone $\tfrac{h}{4} = 1.5$ up; hemisphere $\tfrac{3r}{8} = 1.5$ down`, 2], same(R`$\left(32\pi + \tfrac{128}{3}\pi\right)\bar{y} = 32\pi(1.5) - \tfrac{128}{3}\pi(1.5)$`, 1), same(R`$\bar{y} = -\dfrac{16}{224/3} = -\dfrac{3}{14}$`, 1), [R`Felly $\tfrac{3}{14}$ cm o $O$, y tu mewn i'r hemisffêr`, R`So $\tfrac{3}{14}$ cm from $O$, inside the hemisphere`, 1]] },
          { l: "(b)", ty: "text", m: 3, q: [R`Mae'r tegan yn sefyll ar ei arwyneb crwm ar fwrdd llorweddol, ac yn cael ei wthio ychydig i un ochr. Esboniwch pam mae'n dychwelyd i'r safle unionsyth.`, R`The toy stands on its curved surface on a horizontal table, and is pushed slightly to one side. Explain why it returns to the upright position.`],
            ms: [[R`Mae'r adwaith normal bob amser yn mynd drwy $O$ (canol yr hemisffêr)`, R`The normal reaction always passes through $O$ (the centre of the hemisphere)`, 1], [R`Mae'r canol màs o dan $O$`, R`The centre of mass is below $O$`, 1], [R`felly mae moment y pwysau o gwmpas y pwynt cyffwrdd yn troi'r tegan yn ôl`, R`so the moment of the weight about the point of contact turns the toy back`, 1]] },
          { l: "(c)", ty: "text", m: 4, q: [R`Darganfyddwch werth mwyaf $h$ lle mae'r tegan yn dal i ddychwelyd i'r safle unionsyth.`, R`Find the greatest value of $h$ for which the toy still returns to the upright position.`],
            ms: [[R`Angen canol màs o dan $O$: moment y côn $<$ moment yr hemisffêr`, R`Need centre of mass below $O$: moment of cone $<$ moment of hemisphere`, 1], same(R`$\tfrac13\pi(16)h \times \tfrac{h}{4} < \tfrac{128}{3}\pi \times 1.5$`, 1), same(R`$h^2 < 48$`, 1), same(R`$h < 4\sqrt3 = 6.93$`, 1)] }] },

      // ===== Q5 (13) A hinged rod held by a string =====
      { topic: "fn-rigid", q: [R`Mae rhoden unffurf $AB$, hyd $2$ m a phwysau $40$ N, wedi'i cholfachu wrth wal fertigol yn $A$. Mae'r rhoden yn cael ei dal yn llorweddol gan linyn ysgafn sy'n cysylltu $B$ â phwynt $C$ ar y wal, $1.5$ m yn union uwchben $A$. Mae llwyth o $60$ N yn hongian o $B$.`, R`A uniform rod $AB$, of length $2$ m and weight $40$ N, is hinged to a vertical wall at $A$. The rod is held horizontal by a light string joining $B$ to a point $C$ on the wall, $1.5$ m vertically above $A$. A load of $60$ N hangs from $B$.`],
        p: [
          { l: "(a)", ty: "num", m: 4, q: [R`Darganfyddwch y tyniant yn y llinyn.`, R`Find the tension in the string.`],
            a: [["tyniant|tension", 133.3, 0.2, "N"]], ms: [same(R`$BC = 2.5$, $\sin A\hat{B}C = 0.6$`, 1), [R`Moment o gwmpas $A$: $T \times 0.6 \times 2 = 40 \times 1 + 60 \times 2$`, R`Moments about $A$: $T \times 0.6 \times 2 = 40 \times 1 + 60 \times 2$`, 2], same(R`$T = 133.3$ N`, 1)] },
          { l: "(b)", ty: "text", m: 6, q: [R`Darganfyddwch faint a chyfeiriad y grym mae'r colfach yn ei roi ar y rhoden.`, R`Find the magnitude and direction of the force exerted by the hinge on the rod.`],
            ms: [[R`Llorweddol: $X = T \times 0.8 = 106.7$ N (i ffwrdd o'r wal)`, R`Horizontal: $X = T \times 0.8 = 106.7$ N (away from the wall)`, 2], [R`Fertigol: $Y + T \times 0.6 = 100$, $Y = 20$ N i fyny`, R`Vertical: $Y + T \times 0.6 = 100$, $Y = 20$ N upwards`, 2], same(R`$\sqrt{106.7^2 + 20^2} = 108.5$ N`, 1), [R`ar $\tan^{-1}\dfrac{20}{106.7} = 10.6°$ uwchben y llorwedd`, R`at $\tan^{-1}\dfrac{20}{106.7} = 10.6°$ above the horizontal`, 1]] },
          { l: "(c)", ty: "text", m: 3, q: [R`Mae'r llwyth yn cael ei symud i bwynt $P$ ar y rhoden, $x$ m o $A$, lle $0 \leqslant x \leqslant 2$. Dangoswch mai cydran fertigol grym y colfach yw $(80 - 30x)$ N, a diddwythwch ei bod hi'n gweithredu tuag i fyny ar gyfer pob safle'r llwyth.`, R`The load is moved to a point $P$ on the rod, $x$ m from $A$, where $0 \leqslant x \leqslant 2$. Show that the vertical component of the hinge force is $(80 - 30x)$ N, and deduce that it acts upwards for every position of the load.`],
            ms: [same(R`$1.2T = 40 + 60x \Rightarrow 0.6T = 20 + 30x$`, 1), same(R`$Y = 100 - 0.6T = 80 - 30x$`, 1), [R`Gan fod $x \leqslant 2$, $Y \geqslant 20 > 0$, felly tuag i fyny bob amser`, R`Since $x \leqslant 2$, $Y \geqslant 20 > 0$, so it is always upwards`, 1]] }] },

      // ===== Q6 (14) Simple harmonic motion from two speeds =====
      { topic: "fn-shm", q: [R`Mae gronyn $P$ yn symud ar hyd llinell syth â mudiant harmonig syml o gwmpas canol $O$. Pan mae $P$ yn $2$ m o $O$, ei fuanedd yw $3$ m s$^{-1}$. Pan mae $P$ yn $3$ m o $O$, ei fuanedd yw $2$ m s$^{-1}$.`, R`A particle $P$ moves along a straight line with simple harmonic motion about a centre $O$. When $P$ is $2$ m from $O$, its speed is $3$ m s$^{-1}$. When $P$ is $3$ m from $O$, its speed is $2$ m s$^{-1}$.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Darganfyddwch y cyfnod a'r osgled.`, R`Find the period and the amplitude.`],
            ms: [same(R`$9 = \omega^2(a^2 - 4)$`, 1), same(R`$4 = \omega^2(a^2 - 9)$`, 1), same(R`$5 = 5\omega^2 \Rightarrow \omega = 1$`, 1), same(R`$T = 2\pi = 6.28$ s`, 1), same(R`$a^2 = 13$, $a = \sqrt{13} = 3.61$ m`, 1)] },
          { l: "(b)", ty: "num", m: 2, q: [R`Darganfyddwch faint mwyaf cyflymiad $P$.`, R`Find the greatest magnitude of the acceleration of $P$.`],
            a: [["cyflymiad|acceleration", 3.61, 0.01, "m/s²"]], ms: [same(R`$\omega^2 a = \sqrt{13}$`, 1), same(R`$= 3.61$ m s$^{-2}$`, 1)] },
          { l: "(c)", ty: "num", m: 4, q: [R`Darganfyddwch yr amser mae $P$ yn ei gymryd i deithio'n uniongyrchol o bwynt $2$ m o $O$ i bwynt $3$ m o $O$, ar yr un ochr i $O$.`, R`Find the time $P$ takes to travel directly from a point $2$ m from $O$ to a point $3$ m from $O$, on the same side of $O$.`],
            a: [["amser|time", 0.395, 0.002, "s"]], ms: [same(R`$x = \sqrt{13}\sin t$`, 1), same(R`$t_1 = \sin^{-1}\dfrac{2}{\sqrt{13}} = 0.5880$`, 1), same(R`$t_2 = \sin^{-1}\dfrac{3}{\sqrt{13}} = 0.9828$`, 1), same(R`$t_2 - t_1 = 0.395$ s`, 1)] },
          { l: "(d)", ty: "num", m: 3, q: [R`Darganfyddwch y gyfran o bob cylchred y mae $P$ yn ei threulio'n fwy na $3$ m o $O$.`, R`Find the fraction of each cycle that $P$ spends more than $3$ m from $O$.`],
            a: [["cyfran|fraction", 0.374, 0.002, ""]], ms: [[R`Mewn chwarter cylchred, mae'r amser y tu hwnt i $3$ m yn $\tfrac{\pi}{2} - 0.9828 = 0.5880$`, R`In a quarter cycle, the time beyond $3$ m is $\tfrac{\pi}{2} - 0.9828 = 0.5880$`, 1], same(R`$\dfrac{4 \times 0.5880}{2\pi}$`, 1), same(R`$= 0.374$`, 1)] }] }
    ]
  });
})();
