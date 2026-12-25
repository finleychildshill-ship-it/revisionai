// Mock exam 1, A2 Further Maths Unit 6 (Further Mechanics B). Same format as mocks-physics.js (see its notes).
// Original questions in WJEC style, not WJEC papers. 80 marks, 1 h 45 min, g = 9.8. Mixed and uneven:
// oscillations appear twice (simple and damped). No grade boundaries.
(() => {
  const R = String.raw;
  const same = (s, m) => [s, s, m];
  (window.MOCKS = window.MOCKS || []).push({
    id: "f6-m1", subj: "fmaths", unit: "f6", as: false, mins: 105, kit: ["pen", "paper", "calc", "formula"], total: 80,
    t: ["Arholiad ffug 1: U2 Uned 6, Mecaneg Bellach B", "Mock exam 1: A2 Unit 6, Further Mechanics B"],
    qs: [
      // ===== Q1 (13) Uniform lamina with a semicircle removed =====
      { topic: "fn-com", q: [R`Mae lamina unffurf wedi'i wneud o betryal $ABCD$, lle mae $AB = 40$ cm ac $AD = 30$ cm. Mae hanner cylch, radiws $10$ cm, wedi'i dorri allan; mae ei ddiamedr ar hyd $DC$, a'i ganol yng nghanolbwynt $DC$. Defnyddiwch echelinau gydag $A$ yn y tarddbwynt, $AB$ ar hyd yr echelin-$x$ ac $AD$ ar hyd yr echelin-$y$.`, R`A uniform lamina is made from a rectangle $ABCD$, where $AB = 40$ cm and $AD = 30$ cm. A semicircle, of radius $10$ cm, has been cut out; its diameter lies along $DC$, with its centre at the midpoint of $DC$. Use axes with $A$ at the origin, $AB$ along the $x$-axis and $AD$ along the $y$-axis.`],
        p: [
          { l: "(a)", ty: "text", m: 8, q: [R`Dangoswch fod canol màs y lamina $13.38$ cm o $AB$, i $2$ le degol, a nodwch ei bellter o $AD$.`, R`Show that the centre of mass of the lamina is $13.38$ cm from $AB$, to $2$ decimal places, and state its distance from $AD$.`],
            ms: [[R`Arwynebeddau: petryal $1200$, hanner cylch $50\pi$`, R`Areas: rectangle $1200$, semicircle $50\pi$`, 1], [R`Canol màs y petryal: $15$ o $AB$`, R`Centre of mass of rectangle: $15$ from $AB$`, 1], [R`Canol màs yr hanner cylch: $\dfrac{4r}{3\pi} = \dfrac{40}{3\pi}$ o $DC$`, R`Centre of mass of semicircle: $\dfrac{4r}{3\pi} = \dfrac{40}{3\pi}$ from $DC$`, 1], same(R`$y = 30 - \dfrac{40}{3\pi} = 25.756$`, 1), same(R`$(1200 - 50\pi)\bar{y} = 1200 \times 15 - 50\pi \times 25.756$`, 2), same(R`$\bar{y} = 13.38$`, 1), [R`Yn ôl cymesuredd, $20$ cm o $AD$`, R`By symmetry, $20$ cm from $AD$`, 1]] },
          { l: "(b)", ty: "num", m: 3, q: [R`Mae'r lamina'n cael ei hongian yn rhydd o $A$ ac mae'n hongian mewn ecwilibriwm. Darganfyddwch yr ongl rhwng $AB$ a'r fertigol.`, R`The lamina is freely suspended from $A$ and hangs in equilibrium. Find the angle between $AB$ and the vertical.`],
            a: [["ongl|angle", 33.8, 0.1, "°"]], ms: [[R`Mae $AG$ yn fertigol`, R`$AG$ is vertical`, 1], same(R`$\tan\theta = \dfrac{13.38}{20}$`, 1), same(R`$\theta = 33.8°$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Mae'r hanner cylch a dorrwyd allan yn cael ei osod yn ôl yn ei le, ond mae wedi'i wneud o ddefnydd ddwywaith mor drwchus. Heb gyfrifo, esboniwch a fydd y canol màs newydd yn uwch neu'n is na $15$ cm uwchben $AB$.`, R`The semicircle that was cut out is put back in place, but it is made of material twice as thick. Without calculating, explain whether the new centre of mass will be above or below $15$ cm above $AB$.`],
            ms: [[R`Mae màs ychwanegol yn cael ei ychwanegu y tu hwnt i $15$ cm (mae canol yr hanner cylch $25.76$ cm o $AB$)`, R`Extra mass is added beyond $15$ cm (the semicircle's centre is $25.76$ cm from $AB$)`, 1], [R`felly bydd y canol màs yn uwch na $15$ cm`, R`so the centre of mass will be above $15$ cm`, 1]] }] },

      // ===== Q2 (12) Falling with resistance proportional to speed =====
      { topic: "fn-varacc", q: [R`Mae gronyn, màs $5$ kg, yn cael ei ollwng o orffwys ac yn disgyn yn fertigol. Mae'n profi gwrthiant o $2v$ N, lle $v$ m s$^{-1}$ yw ei fuanedd ar amser $t$ eiliad.`, R`A particle, of mass $5$ kg, is released from rest and falls vertically. It experiences a resistance of $2v$ N, where $v$ m s$^{-1}$ is its speed at time $t$ seconds.`],
        p: [
          { l: "(a)", ty: "text", m: 6, q: [R`Dangoswch fod $v = 24.5\left(1 - e^{-0.4t}\right)$.`, R`Show that $v = 24.5\left(1 - e^{-0.4t}\right)$.`],
            ms: [same(R`$5\dfrac{dv}{dt} = 49 - 2v$`, 1), same(R`$\displaystyle\int \frac{dv}{24.5 - v} = \int 0.4\,dt$`, 1), same(R`$-\ln(24.5 - v) = 0.4t + c$`, 1), same(R`$t = 0, v = 0 \Rightarrow c = -\ln 24.5$`, 1), same(R`$\ln\dfrac{24.5}{24.5 - v} = 0.4t$`, 1), same(R`$v = 24.5\left(1 - e^{-0.4t}\right)$`, 1)] },
          { l: "(b)", ty: "text", m: 2, q: [R`Nodwch y buanedd terfynol, ac esboniwch pam nad yw'r gronyn yn ei gyrraedd.`, R`State the terminal speed, and explain why the particle never reaches it.`],
            ms: [same(R`$24.5$ m s$^{-1}$`, 1), [R`Mae $e^{-0.4t} > 0$ ar gyfer pob $t$, felly $v < 24.5$ bob amser`, R`$e^{-0.4t} > 0$ for all $t$, so $v < 24.5$ always`, 1]] },
          { l: "(c)", ty: "text", m: 4, q: [R`Dangoswch mai'r pellter mae'r gronyn yn ei ddisgyn yn y $5$ eiliad cyntaf yw $61.25\left(1 + e^{-2}\right)$ m.`, R`Show that the distance the particle falls in the first $5$ seconds is $61.25\left(1 + e^{-2}\right)$ m.`],
            ms: [same(R`$\displaystyle\int_0^5 24.5\left(1 - e^{-0.4t}\right)dt$`, 1), same(R`$= \left[24.5t + 61.25e^{-0.4t}\right]_0^5$`, 1), same(R`$= 122.5 + 61.25e^{-2} - 61.25$`, 1), same(R`$= 61.25\left(1 + e^{-2}\right)$`, 1)] }] },

      // ===== Q3 (14) Equilibrium of a ladder =====
      { topic: "fn-rigid", q: [R`Mae ysgol unffurf $AB$, hyd $5$ m a màs $15$ kg, yn pwyso â'i phen $A$ ar dir garw llorweddol a'i phen $B$ yn erbyn wal fertigol lefn. Mae'r ysgol yn gwneud ongl o $70°$ â'r llorwedd. Cyfernod ffrithiant rhwng yr ysgol a'r tir yw $0.3$. Mae dyn, màs $75$ kg, yn dringo'r ysgol. Modelwch y dyn fel gronyn.`, R`A uniform ladder $AB$, of length $5$ m and mass $15$ kg, rests with its end $A$ on rough horizontal ground and its end $B$ against a smooth vertical wall. The ladder makes an angle of $70°$ with the horizontal. The coefficient of friction between the ladder and the ground is $0.3$. A man, of mass $75$ kg, climbs the ladder. Model the man as a particle.`],
        p: [
          { l: "(a)", ty: "text", m: 8, q: [R`Darganfyddwch pa mor bell i fyny'r ysgol y gall y dyn ddringo cyn i'r ysgol ddechrau llithro.`, R`Find how far up the ladder the man can climb before the ladder starts to slip.`],
            ms: [same(R`$R = 90g$`, 1), same(R`$F = 0.3 \times 90g = 27g$`, 1), [R`Grym y wal $S = F = 27g$`, R`Wall reaction $S = F = 27g$`, 1], [R`Moment o gwmpas $A$: $S \times 5\sin 70° = 15g \times 2.5\cos 70° + 75g \times d\cos 70°$`, R`Moments about $A$: $S \times 5\sin 70° = 15g \times 2.5\cos 70° + 75g \times d\cos 70°$`, 3], same(R`$135\sin 70° = 37.5\cos 70° + 75d\cos 70°$`, 1), same(R`$d = 4.45$ m`, 1)] },
          { l: "(b)", ty: "num", m: 4, q: [R`Darganfyddwch werth lleiaf y cyfernod ffrithiant a fyddai'n caniatáu i'r dyn gyrraedd pen yr ysgol.`, R`Find the least value of the coefficient of friction that would allow the man to reach the top of the ladder.`],
            a: [["μ", 0.334, 0.003, ""]], ms: [same(R`$S \times 5\sin 70° = 37.5g\cos 70° + 375g\cos 70°$`, 1), same(R`$S = 82.5g\cot 70°$`, 1), same(R`$\mu \times 90g \geqslant 82.5g\cot 70°$`, 1), same(R`$\mu \geqslant 0.334$`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Nodwch ddau dybiaeth fodelu yn y cwestiwn hwn, a sut byddai newid un ohonynt yn effeithio ar eich ateb i (a).`, R`State two modelling assumptions in this question, and how changing one of them would affect your answer to (a).`],
            ms: [[R`Er enghraifft: mae'r wal yn llyfn; mae'r ysgol yn anhyblyg; mae'r dyn yn ronyn`, R`For example: the wall is smooth; the ladder is rigid; the man is a particle`, 1], [R`Pe bai'r wal yn arw, byddai ffrithiant y wal yn helpu, felly gallai'r dyn ddringo'n uwch`, R`If the wall were rough, friction at the wall would help, so the man could climb higher`, 1]] }] },

      // ===== Q4 (11) An oblique impact with a wall =====
      { topic: "fn-imp2d", q: [R`Mae sffêr llyfn, màs $0.2$ kg, yn symud ar draws llawr llorweddol llyfn â buanedd $8$ m s$^{-1}$. Mae'n taro wal fertigol lefn, a'i gyfeiriad yn gwneud ongl o $60°$ â'r wal. Y cyfernod adfer rhwng y sffêr a'r wal yw $0.5$.`, R`A smooth sphere, of mass $0.2$ kg, moves across a smooth horizontal floor with speed $8$ m s$^{-1}$. It strikes a smooth vertical wall, its direction making an angle of $60°$ with the wall. The coefficient of restitution between the sphere and the wall is $0.5$.`],
        p: [
          { l: "(a)", ty: "text", m: 5, q: [R`Darganfyddwch fuanedd y sffêr ar ôl yr ardrawiad a'r ongl mae ei gyfeiriad yn ei gwneud â'r wal.`, R`Find the speed of the sphere after the impact and the angle its direction makes with the wall.`],
            ms: [[R`Cydran baralel i'r wal heb newid: $8\cos 60° = 4$`, R`Component parallel to the wall unchanged: $8\cos 60° = 4$`, 1], [R`Cydran berpendicwlar: $0.5 \times 8\sin 60° = 2\sqrt3$`, R`Perpendicular component: $0.5 \times 8\sin 60° = 2\sqrt3$`, 1], same(R`$\sqrt{16 + 12} = \sqrt{28} = 5.29$ m s$^{-1}$`, 1), same(R`$\tan\alpha = \dfrac{2\sqrt3}{4}$`, 1), same(R`$\alpha = 40.9°$`, 1)] },
          { l: "(b)", ty: "num", m: 3, q: [R`Darganfyddwch faint yr ysgogiad ar y sffêr.`, R`Find the magnitude of the impulse on the sphere.`],
            a: [["ysgogiad|impulse", 2.08, 0.01, "Ns"]], ms: [[R`Ysgogiad yn berpendicwlar i'r wal`, R`Impulse perpendicular to the wall`, 1], same(R`$0.2\left(2\sqrt3 + 4\sqrt3\right)$`, 1), [R`$= 1.2\sqrt3 = 2.08$ N s`, R`$= 1.2\sqrt3 = 2.08$ N s`, 1]] },
          { l: "(c)", ty: "num", m: 3, q: [R`Darganfyddwch y golled egni cinetig.`, R`Find the loss of kinetic energy.`],
            a: [["colled|loss", 3.6, 0.01, "J"]], ms: [same(R`$\tfrac12 \times 0.2 \times 64 = 6.4$`, 1), same(R`$\tfrac12 \times 0.2 \times 28 = 2.8$`, 1), same(R`$6.4 - 2.8 = 3.6$ J`, 1)] }] },

      // ===== Q5 (14) Vertical SHM on an elastic string =====
      { topic: "fn-shm", q: [R`Mae un pen llinyn elastig ysgafn, hyd naturiol $0.6$ m a modwlws $24.5$ N, wedi'i osod wrth bwynt sefydlog $O$. Mae gronyn, màs $0.5$ kg, wedi'i gysylltu â'r pen arall ac yn hongian mewn ecwilibriwm.`, R`One end of a light elastic string, of natural length $0.6$ m and modulus $24.5$ N, is attached to a fixed point $O$. A particle, of mass $0.5$ kg, is attached to the other end and hangs in equilibrium.`],
        p: [
          { l: "(a)", ty: "num", m: 2, q: [R`Darganfyddwch estyniad y llinyn yn yr ecwilibriwm.`, R`Find the extension of the string in equilibrium.`],
            a: [["estyniad|extension", 0.12, 0.001, "m"]], ms: [same(R`$\dfrac{24.5e}{0.6} = 0.5 \times 9.8$`, 1), same(R`$e = 0.12$ m`, 1)] },
          { l: "(b)", ty: "text", m: 5, q: [R`Mae'r gronyn yn cael ei dynnu i lawr $0.1$ m pellach a'i ryddhau o orffwys. Dangoswch fod y gronyn yn symud â mudiant harmonig syml, a darganfyddwch y cyfnod.`, R`The particle is pulled down a further $0.1$ m and released from rest. Show that the particle moves with simple harmonic motion, and find the period.`],
            ms: [[R`Ar ddadleoliad $x$ o dan yr ecwilibriwm: $0.5\ddot{x} = 0.5g - \dfrac{24.5(0.12 + x)}{0.6}$`, R`At displacement $x$ below equilibrium: $0.5\ddot{x} = 0.5g - \dfrac{24.5(0.12 + x)}{0.6}$`, 2], same(R`$\ddot{x} = -\dfrac{245}{3}x$`, 1), [R`Ffurf $\ddot{x} = -\omega^2 x$, felly MHS gydag $\omega = 9.04$`, R`Of the form $\ddot{x} = -\omega^2 x$, so SHM with $\omega = 9.04$`, 1], same(R`$T = \dfrac{2\pi}{\omega} = 0.695$ s`, 1)] },
          { l: "(c)", ty: "text", m: 2, q: [R`Esboniwch pam mae'r llinyn yn aros yn dynn drwy gydol y mudiant.`, R`Explain why the string remains taut throughout the motion.`],
            ms: [[R`Osgled $0.1$ m $<$ estyniad ecwilibriwm $0.12$ m`, R`Amplitude $0.1$ m $<$ equilibrium extension $0.12$ m`, 1], [R`felly yn y pwynt uchaf mae'r estyniad yn $0.02$ m o hyd`, R`so at the highest point the extension is still $0.02$ m`, 1]] },
          { l: "(d)", ty: "num", m: 2, q: [R`Darganfyddwch fuanedd mwyaf y gronyn.`, R`Find the maximum speed of the particle.`],
            a: [["buanedd|speed", 0.904, 0.003, "m/s"]], ms: [same(R`$a\omega = 0.1 \times 9.037$`, 1), same(R`$= 0.904$ m s$^{-1}$`, 1)] },
          { l: "(e)", ty: "num", m: 3, q: [R`Darganfyddwch yr amser o'r rhyddhau nes bod y gronyn gyntaf $0.05$ m uwchben y safle ecwilibriwm.`, R`Find the time from release until the particle is first $0.05$ m above the equilibrium position.`],
            a: [["amser|time", 0.232, 0.002, "s"]], ms: [same(R`$x = 0.1\cos\omega t$`, 1), same(R`$-0.05 = 0.1\cos\omega t \Rightarrow \omega t = \dfrac{2\pi}{3}$`, 1), same(R`$t = 0.232$ s`, 1)] }] },

      // ===== Q6 (16) Damped oscillations =====
      { topic: "fn-damp", q: [R`Mae gronyn, màs $2$ kg, yn symud ar hyd llinell syth o dan weithred grym adfer $8x$ N tuag at $O$ a gwrthiant $kv$ N, lle $x$ m yw ei ddadleoliad o $O$ a $v$ m s$^{-1}$ yw ei gyflymder.`, R`A particle, of mass $2$ kg, moves along a straight line under the action of a restoring force of $8x$ N towards $O$ and a resistance of $kv$ N, where $x$ m is its displacement from $O$ and $v$ m s$^{-1}$ is its velocity.`],
        p: [
          { l: "(a)", ty: "text", m: 3, q: [R`Ysgrifennwch hafaliad differol ar gyfer $x$, a darganfyddwch werth $k$ ar gyfer gwanychu critigol.`, R`Write down a differential equation for $x$, and find the value of $k$ for critical damping.`],
            ms: [same(R`$2\ddot{x} + k\dot{x} + 8x = 0$`, 1), same(R`$k^2 = 4 \times 2 \times 8$`, 1), same(R`$k = 8$`, 1)] },
          { l: "(b)", ty: "text", m: 8, q: [R`Yn achos $k = 10$, mae'r gronyn yn cael ei ryddhau o orffwys pan $x = 0.3$. Darganfyddwch $x$ yn nhermau $t$.`, R`In the case $k = 10$, the particle is released from rest when $x = 0.3$. Find $x$ in terms of $t$.`],
            ms: [same(R`$\ddot{x} + 5\dot{x} + 4x = 0$`, 1), same(R`$m^2 + 5m + 4 = 0$, $m = -1, -4$`, 1), same(R`$x = Ae^{-t} + Be^{-4t}$`, 1), same(R`$A + B = 0.3$`, 1), same(R`$-A - 4B = 0$`, 1), same(R`$A = 0.4$, $B = -0.1$`, 2), same(R`$x = 0.4e^{-t} - 0.1e^{-4t}$`, 1)] },
          { l: "(c)", ty: "num", m: 2, q: [R`Darganfyddwch ddadleoliad y gronyn pan $t = 1$.`, R`Find the displacement of the particle when $t = 1$.`],
            a: [["x", 0.145, 0.002, "m"]], ms: [same(R`$0.4e^{-1} - 0.1e^{-4}$`, 1), same(R`$= 0.145$ m`, 1)] },
          { l: "(d)", ty: "text", m: 3, q: [R`Dangoswch nad yw'r gronyn byth yn cyrraedd $O$, a disgrifiwch y math o wanychu.`, R`Show that the particle never reaches $O$, and describe the type of damping.`],
            ms: [same(R`$x = 0 \Rightarrow e^{3t} = \tfrac14$`, 1), [R`sy'n rhoi $t < 0$, felly nid yw'n cyrraedd $O$ ar gyfer $t > 0$`, R`which gives $t < 0$, so it does not reach $O$ for $t > 0$`, 1], [R`Gorwanychu (mae $k = 10 > 8$), heb osgiliadau`, R`Overdamping ($k = 10 > 8$), with no oscillations`, 1]] }] }
    ]
  });
})();
