// Further Maths A2 Unit 4: Further Pure Mathematics B. Original questions in WJEC style. Format as fm1.js.
// Every answer is checked by /tmp/ans_u4.py (sympy). Welsh is a first draft.
(() => {
  const Q = (id, m, q, a, h, s, x) => Object.assign({ id, m, q, a, h, s: Array.isArray(s[0]) ? s : [s, s.slice()] }, x || {});
  (window.UNITS = window.UNITS || []).push({
    id: "f4", subj: "fmaths", cy: "U2 Uned 4: Mathemateg Bur Bellach B", en: "A2 Unit 4: Further Pure Mathematics B", short: { cy: "Uned 4", en: "Unit 4" }, colour: "#be185d",
    topics: [
      {
        id: "fp-demoivre", cy: "Theorem de Moivre", en: "De Moivre's theorem",
        n: [
          [R`**Theorem de Moivre:** $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$ ar gyfer pob cyfanrif $n$ (wedi'i brofi drwy anwythiad ar gyfer $n \in \mathbb{Z}^+$).`, R`**De Moivre's theorem:** $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$ for every integer $n$ (proved by induction for $n \in \mathbb{Z}^+$).`],
          [R`I godi $r(\cos\theta + i\sin\theta)$ i bŵer: $r^n(\cos n\theta + i\sin n\theta)$. Trowch $x + iy$ i ffurf modwlws-arg yn gyntaf.`, R`To raise $r(\cos\theta + i\sin\theta)$ to a power: $r^n(\cos n\theta + i\sin n\theta)$. Convert $x + iy$ to modulus-argument form first.`],
          [R`**Onglau lluosog:** ehangwch $(c + is)^n$ yn binomial a hafalwch rannau real/dychmygol, e.e. $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$.`, R`**Multiple angles:** expand $(c + is)^n$ binomially and equate real/imaginary parts, e.g. $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$.`],
          [R`**Pwerau o $\cos$ a $\sin$:** gyda $z = \cos\theta + i\sin\theta$, mae $z^n + z^{-n} = 2\cos n\theta$ a $z^n - z^{-n} = 2i\sin n\theta$.`, R`**Powers of $\cos$ and $\sin$:** with $z = \cos\theta + i\sin\theta$, $z^n + z^{-n} = 2\cos n\theta$ and $z^n - z^{-n} = 2i\sin n\theta$.`]
        ],
        q: [
          Q("q-fpdm-1", 2, [R`Ysgrifennwch $\left(\cos\tfrac{\pi}{6} + i\sin\tfrac{\pi}{6}\right)^4$ yn y ffurf $x + iy$ (3 ff.y.).`, R`Write $\left(\cos\tfrac{\pi}{6} + i\sin\tfrac{\pi}{6}\right)^4$ in the form $x + iy$ (3 s.f.).`], [["$x$", -0.5, 0.002], ["$y$", Math.sqrt(3) / 2, 0.002]], [R`Lluoswch yr ongl â $4$.`, R`Multiply the angle by $4$.`], [R`$\cos\tfrac{4\pi}{6} + i\sin\tfrac{4\pi}{6} = \cos\tfrac{2\pi}{3} + i\sin\tfrac{2\pi}{3} = -0.5 + 0.866i$`]),
          Q("q-fpdm-2", 2, [R`Defnyddiwch de Moivre i ddarganfod $(1 + i)^8$.`, R`Use de Moivre to find $(1 + i)^8$.`], [["$x$", 16, 0.001], ["$y$", 0, 0.001]], [R`$1 + i = \sqrt{2}\left(\cos\tfrac{\pi}{4} + i\sin\tfrac{\pi}{4}\right)$.`, R`$1 + i = \sqrt{2}\left(\cos\tfrac{\pi}{4} + i\sin\tfrac{\pi}{4}\right)$.`], [R`$(\sqrt{2})^8(\cos 2\pi + i\sin 2\pi) = 16$`]),
          Q("q-fpdm-3", 3, [R`Mae $\cos 3\theta = a\cos^3\theta + b\cos\theta$. Darganfyddwch $a$ a $b$.`, R`$\cos 3\theta = a\cos^3\theta + b\cos\theta$. Find $a$ and $b$.`], [["$a$", 4, 0.001], ["$b$", -3, 0.001]], [R`Rhan real $(c + is)^3$, gyda $s^2 = 1 - c^2$.`, R`Real part of $(c + is)^3$, with $s^2 = 1 - c^2$.`], [R`$\text{Re}(c + is)^3 = c^3 - 3cs^2$`, R`$= c^3 - 3c(1 - c^2) = 4c^3 - 3c$`]),
          Q("q-fpdm-4", 3, [R`Mae $\sin^3\theta = a\sin\theta + b\sin 3\theta$. Darganfyddwch $a$ a $b$.`, R`$\sin^3\theta = a\sin\theta + b\sin 3\theta$. Find $a$ and $b$.`], [["$a$", 0.75, 0.001], ["$b$", -0.25, 0.001]], [R`$(2i\sin\theta)^3 = (z - z^{-1})^3$.`, R`$(2i\sin\theta)^3 = (z - z^{-1})^3$.`], [R`$-8i\sin^3\theta = (z^3 - z^{-3}) - 3(z - z^{-1}) = 2i\sin 3\theta - 6i\sin\theta$`, R`$\sin^3\theta = \tfrac{3}{4}\sin\theta - \tfrac{1}{4}\sin 3\theta$`]),
          Q("q-fpdm-5", 2, [R`Darganfyddwch $(\sqrt{3} + i)^6$.`, R`Find $(\sqrt{3} + i)^6$.`], [["$x$", -64, 0.001], ["$y$", 0, 0.001]], [R`Modwlws $2$, arg $\tfrac{\pi}{6}$.`, R`Modulus $2$, argument $\tfrac{\pi}{6}$.`], [R`$2^6(\cos\pi + i\sin\pi) = -64$`]),
          Q("q-fpdm-6", 2, [R`Ysgrifennwch $\dfrac{1}{\left(\cos\tfrac{\pi}{6} + i\sin\tfrac{\pi}{6}\right)^3}$ yn y ffurf $x + iy$.`, R`Write $\dfrac{1}{\left(\cos\tfrac{\pi}{6} + i\sin\tfrac{\pi}{6}\right)^3}$ in the form $x + iy$.`], [["$x$", 0, 0.001], ["$y$", -1, 0.001]], [R`Mae $n = -3$ hefyd yn gweithio.`, R`$n = -3$ works too.`], [R`$\cos\left(-\tfrac{\pi}{2}\right) + i\sin\left(-\tfrac{\pi}{2}\right) = -i$`])
        ],
        c: [
          [R`Theorem de Moivre`, R`De Moivre's theorem`, R`$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.`, R`$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.`],
          [R`Pŵer ffurf mod-arg`, R`Power of mod-arg form`, R`$[r(\cos\theta + i\sin\theta)]^n = r^n(\cos n\theta + i\sin n\theta)$.`, R`$[r(\cos\theta + i\sin\theta)]^n = r^n(\cos n\theta + i\sin n\theta)$.`],
          [R`Pŵer negatif`, R`Negative power`, R`$(\cos\theta + i\sin\theta)^{-1} = \cos\theta - i\sin\theta$.`, R`$(\cos\theta + i\sin\theta)^{-1} = \cos\theta - i\sin\theta$.`],
          [R`$z^n + z^{-n}$`, R`$z^n + z^{-n}$`, R`$= 2\cos n\theta$ os yw $|z| = 1$.`, R`$= 2\cos n\theta$ if $|z| = 1$.`],
          [R`$z^n - z^{-n}$`, R`$z^n - z^{-n}$`, R`$= 2i\sin n\theta$ os yw $|z| = 1$.`, R`$= 2i\sin n\theta$ if $|z| = 1$.`],
          [R`$\cos 3\theta$`, R`$\cos 3\theta$`, R`$4\cos^3\theta - 3\cos\theta$.`, R`$4\cos^3\theta - 3\cos\theta$.`],
          [R`$\sin 3\theta$`, R`$\sin 3\theta$`, R`$3\sin\theta - 4\sin^3\theta$.`, R`$3\sin\theta - 4\sin^3\theta$.`],
          [R`Ongl luosog`, R`Multiple angle`, R`Ehangu $(c + is)^n$ yn binomial a chymryd y rhan real neu ddychmygol.`, R`Expand $(c + is)^n$ binomially and take the real or imaginary part.`],
          [R`Pŵer o $\cos$`, R`Power of $\cos$`, R`$(2\cos\theta)^n = (z + z^{-1})^n$: ehangu a pharu termau.`, R`$(2\cos\theta)^n = (z + z^{-1})^n$: expand and pair terms.`],
          [R`Prawf de Moivre`, R`Proof of de Moivre`, R`Anwythiad, gan ddefnyddio'r fformiwlâu adio ar gyfer $\cos(A + B)$ a $\sin(A + B)$.`, R`Induction, using the addition formulae for $\cos(A + B)$ and $\sin(A + B)$.`]
        ]
      },
      {
        id: "fp-nroots", cy: "Ffurf esbonyddol a gwreiddiau rhif cymhlyg", en: "Exponential form and roots of complex numbers",
        n: [
          [R`**Ffurf esbonyddol:** $e^{i\theta} = \cos\theta + i\sin\theta$, felly $z = re^{i\theta}$. Mae lluosi'n hawdd: $r_1e^{i\theta_1}r_2e^{i\theta_2} = r_1r_2e^{i(\theta_1 + \theta_2)}$.`, R`**Exponential form:** $e^{i\theta} = \cos\theta + i\sin\theta$, so $z = re^{i\theta}$. Multiplying is easy: $r_1e^{i\theta_1}r_2e^{i\theta_2} = r_1r_2e^{i(\theta_1 + \theta_2)}$.`],
          [R`**Gwreiddiau $n$fed:** i ddatrys $z^n = Re^{i\phi}$, ysgrifennwch $Re^{i(\phi + 2k\pi)}$; yna $z = R^{1/n}e^{i(\phi + 2k\pi)/n}$, $k = 0, 1, \ldots, n - 1$.`, R`**$n$th roots:** to solve $z^n = Re^{i\phi}$, write $Re^{i(\phi + 2k\pi)}$; then $z = R^{1/n}e^{i(\phi + 2k\pi)/n}$, $k = 0, 1, \ldots, n - 1$.`],
          [R`Mae'r $n$ gwreiddyn yn fertigau **polygon rheolaidd** ar gylch radiws $R^{1/n}$, $\dfrac{2\pi}{n}$ ar wahân.`, R`The $n$ roots are the vertices of a **regular polygon** on a circle of radius $R^{1/n}$, $\dfrac{2\pi}{n}$ apart.`],
          [R`**Gwreiddiau undod:** $z^n = 1$ sydd â gwreiddiau $1, \omega, \omega^2, \ldots, \omega^{n-1}$ gyda $\omega = e^{2\pi i/n}$. Eu swm yw $0$ (ar gyfer $n \ge 2$).`, R`**Roots of unity:** $z^n = 1$ has roots $1, \omega, \omega^2, \ldots, \omega^{n-1}$ with $\omega = e^{2\pi i/n}$. Their sum is $0$ (for $n \ge 2$).`]
        ],
        q: [
          Q("q-fpnr-1", 1, [R`Ysgrifennwch $2e^{i\pi/3}$ yn y ffurf $x + iy$ (3 ff.y.).`, R`Write $2e^{i\pi/3}$ in the form $x + iy$ (3 s.f.).`], [["$x$", 1, 0.001], ["$y$", Math.sqrt(3), 0.002]], [R`$re^{i\theta} = r\cos\theta + ir\sin\theta$.`, R`$re^{i\theta} = r\cos\theta + ir\sin\theta$.`], [R`$2\cos\tfrac{\pi}{3} + 2i\sin\tfrac{\pi}{3} = 1 + 1.73i$`]),
          Q("q-fpnr-2", 3, [R`Datryswch $z^3 = 8$. Rhowch y gwreiddyn gyda $\text{Im}(z) > 0$ yn y ffurf $x + iy$ (3 ff.y.).`, R`Solve $z^3 = 8$. Give the root with $\text{Im}(z) > 0$ in the form $x + iy$ (3 s.f.).`], [["$x$", -1, 0.001], ["$y$", Math.sqrt(3), 0.002]], [R`$8 = 8e^{2k\pi i}$.`, R`$8 = 8e^{2k\pi i}$.`], [R`$z = 2e^{2k\pi i/3}$, $k = 0, 1, 2$`, R`$k = 1$: $2e^{2\pi i/3} = -1 + \sqrt{3}i$`]),
          Q("q-fpnr-3", 3, [R`Datryswch $z^4 = 16i$. Rhowch y gwreiddyn sydd â'r arg lleiaf positif, yn y ffurf $x + iy$ (3 ff.y.).`, R`Solve $z^4 = 16i$. Give the root with the smallest positive argument, in the form $x + iy$ (3 s.f.).`], [["$x$", 2 * Math.cos(Math.PI / 8), 0.002], ["$y$", 2 * Math.sin(Math.PI / 8), 0.002]], [R`$16i = 16e^{i(\pi/2 + 2k\pi)}$.`, R`$16i = 16e^{i(\pi/2 + 2k\pi)}$.`], [R`$z = 2e^{i(\pi/8 + k\pi/2)}$`, R`$k = 0$: $2\cos\tfrac{\pi}{8} + 2i\sin\tfrac{\pi}{8} = 1.85 + 0.765i$`]),
          Q("q-fpnr-4", 1, [R`Beth yw swm y pum gwreiddyn $z^5 = 1$?`, R`What is the sum of the five roots of $z^5 = 1$?`], [["", 0, 0.001]], [R`Cyfernod $z^4$ yn $z^5 - 1$.`, R`The coefficient of $z^4$ in $z^5 - 1$.`], [[R`$\sum\alpha = -\dfrac{0}{1} = 0$ (neu: mae fertigau polygon rheolaidd yn cydbwyso)`], [R`$\sum\alpha = -\dfrac{0}{1} = 0$ (or: the vertices of a regular polygon balance)`]]),
          Q("q-fpnr-5", 2, [R`Mae $\omega = e^{2\pi i/3}$. Cyfrifwch $(1 + \omega)(1 + \omega^2)$.`, R`$\omega = e^{2\pi i/3}$. Work out $(1 + \omega)(1 + \omega^2)$.`], [["", 1, 0.001]], [R`$\omega^3 = 1$ ac $1 + \omega + \omega^2 = 0$.`, R`$\omega^3 = 1$ and $1 + \omega + \omega^2 = 0$.`], [R`$1 + \omega + \omega^2 + \omega^3 = 0 + 1 = 1$`]),
          Q("q-fpnr-6", 3, [R`Mae gwreiddiau $z^6 = 64$ yn ffurfio hecsagon rheolaidd. Darganfyddwch ei arwynebedd (3 ff.y.).`, R`The roots of $z^6 = 64$ form a regular hexagon. Find its area (3 s.f.).`], [["", 6 * Math.sqrt(3), 0.01]], [R`Radiws $2$; chwe thriongl hafalochrog ochr $2$.`, R`Radius $2$; six equilateral triangles of side $2$.`], [R`$|z| = 2$`, R`$6 \times \tfrac{1}{2}(2)(2)\sin\tfrac{\pi}{3} = 6\sqrt{3} = 10.4$`])
        ],
        c: [
          [R`Fformiwla Euler`, R`Euler's formula`, R`$e^{i\theta} = \cos\theta + i\sin\theta$.`, R`$e^{i\theta} = \cos\theta + i\sin\theta$.`],
          [R`Ffurf esbonyddol`, R`Exponential form`, R`$z = re^{i\theta}$ gyda $r = |z|$, $\theta = \arg z$.`, R`$z = re^{i\theta}$ with $r = |z|$, $\theta = \arg z$.`],
          [R`Cyfiau esbonyddol`, R`Exponential conjugate`, R`$(re^{i\theta})^* = re^{-i\theta}$.`, R`$(re^{i\theta})^* = re^{-i\theta}$.`],
          [R`Gwreiddiau $n$fed`, R`$n$th roots`, R`$z^n = Re^{i\phi}$: $z = R^{1/n}e^{i(\phi + 2k\pi)/n}$, $k = 0, \ldots, n - 1$.`, R`$z^n = Re^{i\phi}$: $z = R^{1/n}e^{i(\phi + 2k\pi)/n}$, $k = 0, \ldots, n - 1$.`],
          [R`Polygon rheolaidd`, R`Regular polygon`, R`Mae'r gwreiddiau $n$fed yn fertigau polygon rheolaidd, canol $O$.`, R`The $n$th roots are the vertices of a regular polygon, centre $O$.`],
          [R`Gwreiddiau undod`, R`Roots of unity`, R`Datrysiadau $z^n = 1$: $e^{2k\pi i/n}$.`, R`Solutions of $z^n = 1$: $e^{2k\pi i/n}$.`],
          [R`$\omega$`, R`$\omega$`, R`$\omega = e^{2\pi i/n}$; mae'r gwreiddiau i gyd yn bwerau o $\omega$.`, R`$\omega = e^{2\pi i/n}$; the roots are all powers of $\omega$.`],
          [R`Swm gwreiddiau undod`, R`Sum of roots of unity`, R`$1 + \omega + \cdots + \omega^{n-1} = 0$ ar gyfer $n \ge 2$.`, R`$1 + \omega + \cdots + \omega^{n-1} = 0$ for $n \ge 2$.`],
          [R`Gwreiddiau ciwb undod`, R`Cube roots of unity`, R`$1, \omega, \omega^2$ gyda $\omega^3 = 1$, $1 + \omega + \omega^2 = 0$.`, R`$1, \omega, \omega^2$ with $\omega^3 = 1$, $1 + \omega + \omega^2 = 0$.`],
          [R`Symud y polygon`, R`Moving the polygon`, R`Datrysiadau $(z - a)^n = w$: polygon canol $a$.`, R`Solutions of $(z - a)^n = w$: a polygon centred at $a$.`]
        ]
      },
      {
        id: "fp-trig", cy: "Hafaliadau trigonometrig", en: "Trigonometric equations",
        n: [
          [R`**Datrysiadau cyffredinol** ($n \in \mathbb{Z}$): $\sin x = \sin\alpha \Rightarrow x = n\pi + (-1)^n\alpha$; $\cos x = \cos\alpha \Rightarrow x = 2n\pi \pm \alpha$; $\tan x = \tan\alpha \Rightarrow x = n\pi + \alpha$.`, R`**General solutions** ($n \in \mathbb{Z}$): $\sin x = \sin\alpha \Rightarrow x = n\pi + (-1)^n\alpha$; $\cos x = \cos\alpha \Rightarrow x = 2n\pi \pm \alpha$; $\tan x = \tan\alpha \Rightarrow x = n\pi + \alpha$.`],
          [R`**Ffactor:** $\sin A + \sin B = 2\sin\tfrac{A + B}{2}\cos\tfrac{A - B}{2}$, $\sin A - \sin B = 2\cos\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$.`, R`**Factor formulae:** $\sin A + \sin B = 2\sin\tfrac{A + B}{2}\cos\tfrac{A - B}{2}$, $\sin A - \sin B = 2\cos\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$.`],
          [R`$\cos A + \cos B = 2\cos\tfrac{A + B}{2}\cos\tfrac{A - B}{2}$, $\cos A - \cos B = -2\sin\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$.`, R`$\cos A + \cos B = 2\cos\tfrac{A + B}{2}\cos\tfrac{A - B}{2}$, $\cos A - \cos B = -2\sin\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$.`],
          [R`**Amnewidiad $t$:** $t = \tan\tfrac{x}{2}$ sy'n rhoi $\sin x = \dfrac{2t}{1 + t^2}$, $\cos x = \dfrac{1 - t^2}{1 + t^2}$. Gwiriwch $x = \pi$ ar wahân (lle nad yw $t$ wedi'i ddiffinio).`, R`**$t$-substitution:** $t = \tan\tfrac{x}{2}$ gives $\sin x = \dfrac{2t}{1 + t^2}$, $\cos x = \dfrac{1 - t^2}{1 + t^2}$. Check $x = \pi$ separately (where $t$ is undefined).`]
        ],
        q: [
          Q("q-fptr-1", 2, [R`Ysgrifennwch ddatrysiad cyffredinol $\sin x = 0.5$. Rhowch y trydydd datrysiad positif lleiaf (3 ff.y.).`, R`Write the general solution of $\sin x = 0.5$. Give the third smallest positive solution (3 s.f.).`], [["", (13 * Math.PI) / 6]], [R`$x = n\pi + (-1)^n\tfrac{\pi}{6}$.`, R`$x = n\pi + (-1)^n\tfrac{\pi}{6}$.`], [R`$\tfrac{\pi}{6}, \tfrac{5\pi}{6}, \tfrac{13\pi}{6}, \ldots$`, R`$\tfrac{13\pi}{6} = 6.81$`]),
          Q("q-fptr-2", 2, [R`Datryswch $\cos 2x = 0.5$. Rhowch y datrysiad lleiaf sy'n fwy na $\pi$ (3 ff.y.).`, R`Solve $\cos 2x = 0.5$. Give the smallest solution greater than $\pi$ (3 s.f.).`], [["", (7 * Math.PI) / 6]], [R`$2x = 2n\pi \pm \tfrac{\pi}{3}$.`, R`$2x = 2n\pi \pm \tfrac{\pi}{3}$.`], [R`$x = n\pi \pm \tfrac{\pi}{6}$`, R`$x = \pi + \tfrac{\pi}{6} = \tfrac{7\pi}{6} = 3.67$`]),
          Q("q-fptr-3", 2, [R`Faint o ddatrysiadau sydd gan $\tan 3x = 1$ yn $0 \le x < \pi$?`, R`How many solutions does $\tan 3x = 1$ have in $0 \le x < \pi$?`], [["", 3, 0.001]], [R`$3x = n\pi + \tfrac{\pi}{4}$.`, R`$3x = n\pi + \tfrac{\pi}{4}$.`], [[R`$x = \tfrac{\pi}{12} + \tfrac{n\pi}{3}$: $\tfrac{\pi}{12}, \tfrac{5\pi}{12}, \tfrac{9\pi}{12}$: $3$ datrysiad`], [R`$x = \tfrac{\pi}{12} + \tfrac{n\pi}{3}$: $\tfrac{\pi}{12}, \tfrac{5\pi}{12}, \tfrac{9\pi}{12}$: $3$ solutions`]]),
          Q("q-fptr-4", 3, [R`Datryswch $\sin 3x + \sin x = 0$ ar gyfer $0 < x < \pi$ (3 ff.y.).`, R`Solve $\sin 3x + \sin x = 0$ for $0 < x < \pi$ (3 s.f.).`], [["", Math.PI / 2]], [R`$\sin A + \sin B = 2\sin\tfrac{A + B}{2}\cos\tfrac{A - B}{2}$.`, R`$\sin A + \sin B = 2\sin\tfrac{A + B}{2}\cos\tfrac{A - B}{2}$.`], [R`$2\sin 2x\cos x = 0$`, R`$\sin 2x = 0 \Rightarrow x = \tfrac{\pi}{2}$; $\cos x = 0 \Rightarrow x = \tfrac{\pi}{2}$`, R`$x = \tfrac{\pi}{2} = 1.57$`]),
          Q("q-fptr-5", 4, [R`Defnyddiwch $t = \tan\tfrac{x}{2}$ i ddatrys $3\sin x + 4\cos x = 4$ ar gyfer $0 < x < 2\pi$ (3 ff.y.).`, R`Use $t = \tan\tfrac{x}{2}$ to solve $3\sin x + 4\cos x = 4$ for $0 < x < 2\pi$ (3 s.f.).`], [["", 2 * Math.atan(0.75)]], [R`Lluoswch â $1 + t^2$.`, R`Multiply by $1 + t^2$.`], [[R`$6t + 4(1 - t^2) = 4(1 + t^2) \Rightarrow 6t - 8t^2 = 0$`, R`$t = 0$ ($x = 0$, nid yn yr amrediad) neu $t = \tfrac{3}{4}$`, R`$x = 2\tan^{-1}\tfrac{3}{4} = 1.29$ (ac nid yw $x = \pi$ yn gweithio: $-4 \ne 4$)`], [R`$6t + 4(1 - t^2) = 4(1 + t^2) \Rightarrow 6t - 8t^2 = 0$`, R`$t = 0$ ($x = 0$, not in the range) or $t = \tfrac{3}{4}$`, R`$x = 2\tan^{-1}\tfrac{3}{4} = 1.29$ (and $x = \pi$ doesn't work: $-4 \ne 4$)`]]),
          Q("q-fptr-6", 2, [R`Mae $\cos 5x + \cos x = 2\cos ax\cos bx$ gydag $a > b > 0$. Darganfyddwch $a$ a $b$.`, R`$\cos 5x + \cos x = 2\cos ax\cos bx$ with $a > b > 0$. Find $a$ and $b$.`], [["$a$", 3, 0.001], ["$b$", 2, 0.001]], [R`$\tfrac{A + B}{2}$ a $\tfrac{A - B}{2}$.`, R`$\tfrac{A + B}{2}$ and $\tfrac{A - B}{2}$.`], [R`$2\cos 3x\cos 2x$`])
        ],
        c: [
          [R`Datrysiad cyffredinol $\sin$`, R`General solution $\sin$`, R`$x = n\pi + (-1)^n\alpha$.`, R`$x = n\pi + (-1)^n\alpha$.`],
          [R`Datrysiad cyffredinol $\cos$`, R`General solution $\cos$`, R`$x = 2n\pi \pm \alpha$.`, R`$x = 2n\pi \pm \alpha$.`],
          [R`Datrysiad cyffredinol $\tan$`, R`General solution $\tan$`, R`$x = n\pi + \alpha$.`, R`$x = n\pi + \alpha$.`],
          [R`$\sin A + \sin B$`, R`$\sin A + \sin B$`, R`$2\sin\tfrac{A + B}{2}\cos\tfrac{A - B}{2}$.`, R`$2\sin\tfrac{A + B}{2}\cos\tfrac{A - B}{2}$.`],
          [R`$\sin A - \sin B$`, R`$\sin A - \sin B$`, R`$2\cos\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$.`, R`$2\cos\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$.`],
          [R`$\cos A + \cos B$`, R`$\cos A + \cos B$`, R`$2\cos\tfrac{A + B}{2}\cos\tfrac{A - B}{2}$.`, R`$2\cos\tfrac{A + B}{2}\cos\tfrac{A - B}{2}$.`],
          [R`$\cos A - \cos B$`, R`$\cos A - \cos B$`, R`$-2\sin\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$.`, R`$-2\sin\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$.`],
          [R`Amnewidiad $t$`, R`$t$-substitution`, R`$t = \tan\tfrac{x}{2}$: $\sin x = \dfrac{2t}{1 + t^2}$, $\cos x = \dfrac{1 - t^2}{1 + t^2}$.`, R`$t = \tan\tfrac{x}{2}$: $\sin x = \dfrac{2t}{1 + t^2}$, $\cos x = \dfrac{1 - t^2}{1 + t^2}$.`],
          [R`$\tan x$ yn nhermau $t$`, R`$\tan x$ in terms of $t$`, R`$\tan x = \dfrac{2t}{1 - t^2}$.`, R`$\tan x = \dfrac{2t}{1 - t^2}$.`],
          [R`Gofal gydag amnewidiad $t$`, R`Care with $t$-substitution`, R`Gall golli $x = \pi$ (lle mae $t$ yn anfeidraidd): gwiriwch ef ar wahân.`, R`It can lose $x = \pi$ (where $t$ is infinite): check it separately.`]
        ]
      },
      {
        id: "fp-mat3", cy: "Matricsau $3 \\times 3$ a hafaliadau", en: "$3 \\times 3$ matrices and equations",
        n: [
          [R`**Penderfynydd $3 \times 3$:** ehangu ar hyd rhes 1: $\det\mathbf{A} = a(ei - fh) - b(di - fg) + c(dh - eg)$. Mae $|\det|$ yn ffactor graddfa **cyfaint**; mae $\det < 0$ yn gwrthdroi cyfeiriadaeth.`, R`**$3 \times 3$ determinant:** expand along row 1: $\det\mathbf{A} = a(ei - fh) - b(di - fg) + c(dh - eg)$. $|\det|$ is the **volume** scale factor; $\det < 0$ reverses orientation.`],
          [R`**Gwrthdro:** $\mathbf{A}^{-1} = \dfrac{1}{\det\mathbf{A}}\text{adj}(\mathbf{A})$, lle adj yw trawsddodiad matrics y **cyfactorau** (arwyddion $\begin{smallmatrix} + & - & + \\ - & + & - \\ + & - & + \end{smallmatrix}$).`, R`**Inverse:** $\mathbf{A}^{-1} = \dfrac{1}{\det\mathbf{A}}\text{adj}(\mathbf{A})$, where adj is the transpose of the matrix of **cofactors** (signs $\begin{smallmatrix} + & - & + \\ - & + & - \\ + & - & + \end{smallmatrix}$).`],
          [R`**Tri hafaliad, tri anhysbys:** os yw $\det \ne 0$, mae datrysiad unigryw $\mathbf{x} = \mathbf{A}^{-1}\mathbf{b}$: tri phlân yn cwrdd mewn pwynt.`, R`**Three equations, three unknowns:** if $\det \ne 0$, there is a unique solution $\mathbf{x} = \mathbf{A}^{-1}\mathbf{b}$: three planes meet at a point.`],
          [R`Os yw $\det = 0$: defnyddiwch **ffurf echelon** (dileu rhes). Cyson: llinell gyffredin (**ysgub**) neu'r un plân; anghyson: **prism** triongl neu blanau paralel.`, R`If $\det = 0$: use **echelon form** (row elimination). Consistent: a common line (**sheaf**) or the same plane; inconsistent: a triangular **prism** or parallel planes.`]
        ],
        q: [
          Q("q-fpm3-1", 2, [R`Darganfyddwch $\det\begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 2 \\ 1 & 0 & 1 \end{pmatrix}$.`, R`Find $\det\begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 2 \\ 1 & 0 & 1 \end{pmatrix}$.`], [["", -3, 0.001]], [R`Ehangwch ar hyd rhes 1.`, R`Expand along row 1.`], [R`$1(-1 - 0) - 2(3 - 2) + 0 = -1 - 2 = -3$`]),
          Q("q-fpm3-2", 2, [R`Darganfyddwch $k$ fel bod $\begin{pmatrix} 1 & 2 & 3 \\ 0 & k & 1 \\ 2 & 1 & 4 \end{pmatrix}$ yn unigol.`, R`Find $k$ so that $\begin{pmatrix} 1 & 2 & 3 \\ 0 & k & 1 \\ 2 & 1 & 4 \end{pmatrix}$ is singular.`], [["$k$", 1.5, 0.001]], [R`$\det = 0$.`, R`$\det = 0$.`], [R`$1(4k - 1) - 2(0 - 2) + 3(0 - 2k) = 3 - 2k = 0$`, R`$k = 1.5$`]),
          Q("q-fpm3-3", 3, [R`Mae $\mathbf{A} = \begin{pmatrix} 2 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$. Darganfyddwch yr elfennau yn rhes 1 o $\mathbf{A}^{-1}$ (3 ff.y.).`, R`$\mathbf{A} = \begin{pmatrix} 2 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$. Find the entries in row 1 of $\mathbf{A}^{-1}$ (3 s.f.).`], [["(1,1)", 1 / 3, 0.002], ["(1,2)", 1 / 3, 0.002], ["(1,3)", -1 / 3, 0.002]], [R`Rhes 1 o'r adjwgad $=$ colofn 1 o'r cyfactorau.`, R`Row 1 of the adjugate $=$ column 1 of the cofactors.`], [[R`$\det\mathbf{A} = 2(1) - 0 + 1(1) = 3$`, R`Cyfactorau colofn 1: $C_{11} = 1$, $C_{21} = -(0 - 1) = 1$, $C_{31} = 0 - 1 = -1$`, R`Rhes 1 o $\mathbf{A}^{-1}$: $\tfrac{1}{3}(1, 1, -1)$`], [R`$\det\mathbf{A} = 2(1) - 0 + 1(1) = 3$`, R`Column 1 cofactors: $C_{11} = 1$, $C_{21} = -(0 - 1) = 1$, $C_{31} = 0 - 1 = -1$`, R`Row 1 of $\mathbf{A}^{-1}$: $\tfrac{1}{3}(1, 1, -1)$`]]),
          Q("q-fpm3-4", 3, [R`Datryswch $x + y + z = 6$, $2x - y + z = 3$, $x + 2y - z = 2$.`, R`Solve $x + y + z = 6$, $2x - y + z = 3$, $x + 2y - z = 2$.`], [["$x$", 1, 0.001], ["$y$", 2, 0.001], ["$z$", 3, 0.001]], [R`Dileu: adiwch hafaliadau 1 a 3.`, R`Eliminate: add equations 1 and 3.`], [R`(1) + (3): $2x + 3y = 8$; (2) + (3): $3x + y = 5$`, R`$x = 1$, $y = 2$, $z = 3$`]),
          Q("q-fpm3-5", 1, [R`Mae gan dedrahedron gyfaint $2$. Darganfyddwch gyfaint ei ddelwedd o dan y matrics yng nghwestiwn 1 ($\det = -3$).`, R`A tetrahedron has volume $2$. Find the volume of its image under the matrix in question 1 ($\det = -3$).`], [["", 6, 0.001]], [R`Ffactor graddfa cyfaint $= |\det|$.`, R`Volume scale factor $= |\det|$.`], [R`$|-3| \times 2 = 6$`]),
          Q("q-fpm3-6", 1, [R`Mae $\det = 0$ ar gyfer tri hafaliad plân, ac mae'r hafaliadau'n **gyson** (heb fod yr un plân). Beth yw'r geometreg?`, R`$\det = 0$ for three plane equations, and the equations are **consistent** (not the same plane). What is the geometry?`], [], [R`Mae datrysiadau anfeidraidd.`, R`There are infinitely many solutions.`], [[R`Mae'r tri phlân yn cwrdd mewn llinell: ysgub.`], [R`The three planes meet in a line: a sheaf.`]], { o: [["Ysgub: mae'r planau'n cwrdd mewn llinell", "A sheaf: the planes meet in a line"], ["Prism triongl", "A triangular prism"], ["Pwynt unigryw", "A unique point"], ["Dim pwynt cyffredin", "No common point"]], k: 0, a: undefined })
        ],
        c: [
          [R`Penderfynydd $3 \times 3$`, R`$3 \times 3$ determinant`, R`$a(ei - fh) - b(di - fg) + c(dh - eg)$.`, R`$a(ei - fh) - b(di - fg) + c(dh - eg)$.`],
          [R`Ystyr y penderfynydd`, R`Meaning of the determinant`, R`$|\det|$ = ffactor graddfa cyfaint; arwydd = cyfeiriadaeth.`, R`$|\det|$ = volume scale factor; sign = orientation.`],
          [R`Lleiafyn`, R`Minor`, R`Penderfynydd $2 \times 2$ ar ôl dileu rhes a cholofn elfen.`, R`The $2 \times 2$ determinant left after deleting an entry's row and column.`],
          [R`Cyfactor`, R`Cofactor`, R`Lleiafyn gydag arwydd $(-1)^{i + j}$.`, R`A minor with sign $(-1)^{i + j}$.`],
          [R`Adjwgad`, R`Adjugate`, R`Trawsddodiad matrics y cyfactorau.`, R`The transpose of the matrix of cofactors.`],
          [R`Gwrthdro $3 \times 3$`, R`$3 \times 3$ inverse`, R`$\mathbf{A}^{-1} = \dfrac{1}{\det\mathbf{A}}\text{adj}(\mathbf{A})$.`, R`$\mathbf{A}^{-1} = \dfrac{1}{\det\mathbf{A}}\text{adj}(\mathbf{A})$.`],
          [R`Datrysiad unigryw`, R`Unique solution`, R`$\det \ne 0$: tri phlân yn cwrdd mewn un pwynt.`, R`$\det \ne 0$: three planes meet at one point.`],
          [R`Ysgub`, R`Sheaf`, R`$\det = 0$, cyson: planau'n rhannu llinell.`, R`$\det = 0$, consistent: the planes share a line.`],
          [R`Prism`, R`Prism`, R`$\det = 0$, anghyson: pob pâr yn cwrdd mewn llinell, ond dim pwynt cyffredin i'r tri.`, R`$\det = 0$, inconsistent: each pair meets in a line, but no point is common to all three.`],
          [R`Ffurf echelon`, R`Echelon form`, R`Dileu rhesi i gael sero o dan y groeslin; mae rhes $0 = k \ne 0$ yn golygu anghyson.`, R`Row elimination to get zeros below the diagonal; a row $0 = k \ne 0$ means inconsistent.`]
        ]
      },
      {
        id: "fp-maclaurin", cy: "Cyfresi Maclaurin", en: "Maclaurin series",
        n: [
          [R`**Cyfres Maclaurin:** $f(x) = f(0) + f'(0)x + \dfrac{f''(0)}{2!}x^2 + \dfrac{f'''(0)}{3!}x^3 + \cdots$ (lle mae'n cydgyfeirio).`, R`**Maclaurin series:** $f(x) = f(0) + f'(0)x + \dfrac{f''(0)}{2!}x^2 + \dfrac{f'''(0)}{3!}x^3 + \cdots$ (where it converges).`],
          [R`**Safonol:** $e^x = 1 + x + \dfrac{x^2}{2!} + \cdots$ (pob $x$); $\sin x = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots$; $\cos x = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots$`, R`**Standard:** $e^x = 1 + x + \dfrac{x^2}{2!} + \cdots$ (all $x$); $\sin x = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots$; $\cos x = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots$`],
          [R`$\ln(1 + x) = x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots$ ($-1 < x \le 1$); $(1 + x)^n = 1 + nx + \dfrac{n(n - 1)}{2!}x^2 + \cdots$ ($|x| < 1$).`, R`$\ln(1 + x) = x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots$ ($-1 < x \le 1$); $(1 + x)^n = 1 + nx + \dfrac{n(n - 1)}{2!}x^2 + \cdots$ ($|x| < 1$).`],
          [R`**Cyfuno:** amnewidiwch (e.e. $e^{2x}$: rhowch $2x$ yn lle $x$), lluoswch gyfresi, neu differwch/integrwch fesul term. Defnyddiol ar gyfer brasamcanion a therfannau.`, R`**Combining:** substitute (e.g. $e^{2x}$: put $2x$ for $x$), multiply series, or differentiate/integrate term by term. Useful for approximations and limits.`]
        ],
        q: [
          Q("q-fpmc-1", 1, [R`Darganfyddwch gyfernod $x^3$ yng nghyfres Maclaurin $e^{2x}$ (3 ff.y.).`, R`Find the coefficient of $x^3$ in the Maclaurin series of $e^{2x}$ (3 s.f.).`], [["", 8 / 6]], [R`$\dfrac{(2x)^3}{3!}$.`, R`$\dfrac{(2x)^3}{3!}$.`], [R`$\dfrac{8}{6} = \tfrac{4}{3} = 1.33$`]),
          Q("q-fpmc-2", 1, [R`Beth yw cyfernod $x^4$ yng nghyfres $\ln(1 + x)$?`, R`What is the coefficient of $x^4$ in the series for $\ln(1 + x)$?`], [["", -0.25, 0.001]], [R`Arwyddion bob yn ail.`, R`Alternating signs.`], [R`$-\dfrac{x^4}{4}$: $-0.25$`]),
          Q("q-fpmc-3", 2, [R`Defnyddiwch dermau hyd at $x^4$ i amcangyfrif $\cos 0.2$ (5 ll.d.).`, R`Use terms up to $x^4$ to estimate $\cos 0.2$ (5 d.p.).`], [["", 1 - 0.02 + 0.0016 / 24, 0.000006]], [R`$1 - \dfrac{x^2}{2} + \dfrac{x^4}{24}$.`, R`$1 - \dfrac{x^2}{2} + \dfrac{x^4}{24}$.`], [R`$1 - 0.02 + 0.0000667 = 0.98007$`]),
          Q("q-fpmc-4", 3, [R`Darganfyddwch gyfernod $x^3$ yng nghyfres $e^x\sin x$ (3 ff.y.).`, R`Find the coefficient of $x^3$ in the series for $e^x\sin x$ (3 s.f.).`], [["", 1 / 3]], [R`Lluoswch $\left(1 + x + \tfrac{x^2}{2}\right)\left(x - \tfrac{x^3}{6}\right)$.`, R`Multiply $\left(1 + x + \tfrac{x^2}{2}\right)\left(x - \tfrac{x^3}{6}\right)$.`], [[R`Termau $x^3$: $-\tfrac{1}{6} + \tfrac{1}{2} = \tfrac{1}{3}$`, R`$e^x\sin x = x + x^2 + \tfrac{1}{3}x^3 + \cdots$`], [R`$x^3$ terms: $-\tfrac{1}{6} + \tfrac{1}{2} = \tfrac{1}{3}$`, R`$e^x\sin x = x + x^2 + \tfrac{1}{3}x^3 + \cdots$`]]),
          Q("q-fpmc-5", 2, [R`Darganfyddwch gyfernod $x^2$ yng nghyfres Maclaurin $\sqrt{1 + x}$.`, R`Find the coefficient of $x^2$ in the Maclaurin series of $\sqrt{1 + x}$.`], [["", -0.125, 0.001]], [R`$n = \tfrac{1}{2}$: $\dfrac{n(n - 1)}{2}$.`, R`$n = \tfrac{1}{2}$: $\dfrac{n(n - 1)}{2}$.`], [R`$\dfrac{\tfrac{1}{2}(-\tfrac{1}{2})}{2} = -\tfrac{1}{8}$`]),
          Q("q-fpmc-6", 2, [R`Defnyddiwch gyfres $\sin x$ i ddarganfod $\displaystyle\lim_{x \to 0}\dfrac{\sin x - x}{x^3}$ (3 ff.y.).`, R`Use the series for $\sin x$ to find $\displaystyle\lim_{x \to 0}\dfrac{\sin x - x}{x^3}$ (3 s.f.).`], [["", -1 / 6]], [R`$\sin x - x = -\dfrac{x^3}{6} + \cdots$`, R`$\sin x - x = -\dfrac{x^3}{6} + \cdots$`], [R`$\dfrac{-\tfrac{x^3}{6} + \tfrac{x^5}{120} - \cdots}{x^3} \to -\tfrac{1}{6} = -0.167$`])
        ],
        c: [
          [R`Cyfres Maclaurin`, R`Maclaurin series`, R`$\sum \dfrac{f^{(r)}(0)}{r!}x^r$.`, R`$\sum \dfrac{f^{(r)}(0)}{r!}x^r$.`],
          [R`$e^x$`, R`$e^x$`, R`$1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots$, pob $x$.`, R`$1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots$, all $x$.`],
          [R`$\sin x$`, R`$\sin x$`, R`$x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots$ (pwerau odrif).`, R`$x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots$ (odd powers).`],
          [R`$\cos x$`, R`$\cos x$`, R`$1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots$ (pwerau eilrif).`, R`$1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots$ (even powers).`],
          [R`$\ln(1 + x)$`, R`$\ln(1 + x)$`, R`$x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots$, $-1 < x \le 1$.`, R`$x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots$, $-1 < x \le 1$.`],
          [R`$(1 + x)^n$`, R`$(1 + x)^n$`, R`$1 + nx + \dfrac{n(n - 1)}{2!}x^2 + \cdots$, $|x| < 1$.`, R`$1 + nx + \dfrac{n(n - 1)}{2!}x^2 + \cdots$, $|x| < 1$.`],
          [R`Amnewid i gyfres`, R`Substituting into a series`, R`$e^{2x}$: rhowch $2x$ yn lle $x$ ym mhob term (ac addaswch yr amrediad dilys).`, R`$e^{2x}$: put $2x$ for $x$ in every term (and adjust the valid range).`],
          [R`Lluosi cyfresi`, R`Multiplying series`, R`Cadwch dermau hyd at y pŵer sydd ei angen yn unig.`, R`Keep terms up to the power needed only.`],
          [R`Terfannau drwy gyfresi`, R`Limits via series`, R`Ehangu'r rhifiadur a'r enwadur, canslo'r pŵer isaf.`, R`Expand numerator and denominator, cancel the lowest power.`],
          [R`Ffwythiant odrif/eilrif`, R`Odd/even function`, R`Mae gan ffwythiant odrif bwerau odrif yn unig; eilrif, pwerau eilrif yn unig.`, R`An odd function has only odd powers; an even function, only even powers.`]
        ]
      },
      {
        id: "fp-calc", cy: "Calcwlws pellach", en: "Further calculus",
        n: [
          [R`**Integryn amhriodol:** terfan anfeidraidd neu integrand anfeidraidd. Ysgrifennwch fel terfan: $\displaystyle\int_1^\infty f\,dx = \lim_{t \to \infty}\int_1^t f\,dx$. Os yw'r terfan yn bodoli, mae'n **cydgyfeirio**.`, R`**Improper integral:** an infinite limit or an infinite integrand. Write it as a limit: $\displaystyle\int_1^\infty f\,dx = \lim_{t \to \infty}\int_1^t f\,dx$. If the limit exists, it **converges**.`],
          [R`**Cyfaint cylchdro:** o amgylch yr echelin $x$: $V = \pi\displaystyle\int_a^b y^2\,dx$; o amgylch yr echelin $y$: $V = \pi\displaystyle\int_c^d x^2\,dy$.`, R`**Volume of revolution:** about the $x$-axis: $V = \pi\displaystyle\int_a^b y^2\,dx$; about the $y$-axis: $V = \pi\displaystyle\int_c^d x^2\,dy$.`],
          [R`**Gwerth cymedrig** $f$ ar $[a, b]$: $\dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,dx$.`, R`**Mean value** of $f$ on $[a, b]$: $\dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,dx$.`],
          [R`**Ffracsiynau rhannol** gyda ffactor cwadratig: $\dfrac{\ldots}{(x - a)(x^2 + b)} = \dfrac{A}{x - a} + \dfrac{Bx + C}{x^2 + b}$; ar gyfer ffactor ailadroddus $(cx + d)^2$: $\dfrac{B}{cx + d} + \dfrac{C}{(cx + d)^2}$.`, R`**Partial fractions** with a quadratic factor: $\dfrac{\ldots}{(x - a)(x^2 + b)} = \dfrac{A}{x - a} + \dfrac{Bx + C}{x^2 + b}$; for a repeated factor $(cx + d)^2$: $\dfrac{B}{cx + d} + \dfrac{C}{(cx + d)^2}$.`]
        ],
        q: [
          Q("q-fpca-1", 2, [R`Gwerthuswch $\displaystyle\int_1^\infty \dfrac{1}{x^2}\,dx$.`, R`Evaluate $\displaystyle\int_1^\infty \dfrac{1}{x^2}\,dx$.`], [["", 1, 0.001]], [R`$\left[-\tfrac{1}{x}\right]_1^t$, yna $t \to \infty$.`, R`$\left[-\tfrac{1}{x}\right]_1^t$, then $t \to \infty$.`], [R`$\lim_{t \to \infty}\left(1 - \tfrac{1}{t}\right) = 1$`]),
          Q("q-fpca-2", 2, [R`Gwerthuswch $\displaystyle\int_0^1 \dfrac{1}{\sqrt{x}}\,dx$.`, R`Evaluate $\displaystyle\int_0^1 \dfrac{1}{\sqrt{x}}\,dx$.`], [["", 2, 0.001]], [R`Mae'r integrand yn anfeidraidd yn $x = 0$.`, R`The integrand is infinite at $x = 0$.`], [R`$\lim_{t \to 0}\left[2\sqrt{x}\right]_t^1 = 2 - 0 = 2$`]),
          Q("q-fpca-3", 2, [R`Mae'r rhanbarth o dan $y = \sqrt{x}$ o $x = 0$ i $x = 4$ yn cael ei gylchdroi $2\pi$ o amgylch yr echelin $x$. Darganfyddwch y cyfaint (3 ff.y.).`, R`The region under $y = \sqrt{x}$ from $x = 0$ to $x = 4$ is rotated $2\pi$ about the $x$-axis. Find the volume (3 s.f.).`], [["", 8 * Math.PI]], [R`$\pi\int y^2\,dx = \pi\int x\,dx$.`, R`$\pi\int y^2\,dx = \pi\int x\,dx$.`], [R`$\pi\left[\tfrac{x^2}{2}\right]_0^4 = 8\pi = 25.1$`]),
          Q("q-fpca-4", 3, [R`Mae'r rhanbarth rhwng $y = x^3$, yr echelin $y$ ac $y = 8$ yn cael ei gylchdroi o amgylch yr echelin $y$. Darganfyddwch y cyfaint (3 ff.y.).`, R`The region between $y = x^3$, the $y$-axis and $y = 8$ is rotated about the $y$-axis. Find the volume (3 s.f.).`], [["", 19.2 * Math.PI]], [R`$x^2 = y^{2/3}$.`, R`$x^2 = y^{2/3}$.`], [R`$\pi\displaystyle\int_0^8 y^{2/3}\,dy = \pi\left[\tfrac{3}{5}y^{5/3}\right]_0^8 = \tfrac{96}{5}\pi = 60.3$`]),
          Q("q-fpca-5", 2, [R`Darganfyddwch werth cymedrig $\sin x$ ar $[0, \pi]$ (3 ff.y.).`, R`Find the mean value of $\sin x$ on $[0, \pi]$ (3 s.f.).`], [["", 2 / Math.PI]], [R`$\dfrac{1}{\pi}\int_0^\pi \sin x\,dx$.`, R`$\dfrac{1}{\pi}\int_0^\pi \sin x\,dx$.`], [R`$\dfrac{1}{\pi}[-\cos x]_0^\pi = \dfrac{2}{\pi} = 0.637$`]),
          Q("q-fpca-6", 3, [R`Mae $\dfrac{3x^2 + x + 2}{(x + 1)(x^2 + 1)} = \dfrac{A}{x + 1} + \dfrac{Bx + C}{x^2 + 1}$. Darganfyddwch $A$, $B$ ac $C$.`, R`$\dfrac{3x^2 + x + 2}{(x + 1)(x^2 + 1)} = \dfrac{A}{x + 1} + \dfrac{Bx + C}{x^2 + 1}$. Find $A$, $B$ and $C$.`], [["$A$", 2, 0.001], ["$B$", 1, 0.001], ["$C$", 0, 0.001]], [R`Rhowch $x = -1$ yn gyntaf.`, R`Put $x = -1$ first.`], [R`$3x^2 + x + 2 = A(x^2 + 1) + (Bx + C)(x + 1)$`, R`$x = -1$: $4 = 2A \Rightarrow A = 2$`, R`$x^2$: $3 = A + B \Rightarrow B = 1$; $x^0$: $2 = A + C \Rightarrow C = 0$`])
        ],
        c: [
          [R`Integryn amhriodol (terfan)`, R`Improper integral (limit)`, R`$\int_a^\infty f\,dx = \lim_{t \to \infty}\int_a^t f\,dx$.`, R`$\int_a^\infty f\,dx = \lim_{t \to \infty}\int_a^t f\,dx$.`],
          [R`Integryn amhriodol (integrand)`, R`Improper integral (integrand)`, R`Os yw $f$ yn anfeidraidd yn $a$: $\lim_{t \to a^+}\int_t^b f\,dx$.`, R`If $f$ is infinite at $a$: $\lim_{t \to a^+}\int_t^b f\,dx$.`],
          [R`Cydgyfeirio`, R`Convergence`, R`Mae'r integryn yn cydgyfeirio os oes gan y terfan werth meidraidd.`, R`The integral converges if the limit has a finite value.`],
          [R`$\int_1^\infty x^{-p}\,dx$`, R`$\int_1^\infty x^{-p}\,dx$`, R`Cydgyfeirio os $p > 1$ yn unig.`, R`Converges only if $p > 1$.`],
          [R`$\lim x^ne^{-x}$`, R`$\lim x^ne^{-x}$`, R`$\to 0$ wrth i $x \to \infty$: mae'r esbonyddol yn ennill.`, R`$\to 0$ as $x \to \infty$: the exponential wins.`],
          [R`Cyfaint o amgylch $x$`, R`Volume about $x$`, R`$\pi\int_a^b y^2\,dx$.`, R`$\pi\int_a^b y^2\,dx$.`],
          [R`Cyfaint o amgylch $y$`, R`Volume about $y$`, R`$\pi\int_c^d x^2\,dy$.`, R`$\pi\int_c^d x^2\,dy$.`],
          [R`Gwerth cymedrig`, R`Mean value`, R`$\dfrac{1}{b - a}\int_a^b f(x)\,dx$.`, R`$\dfrac{1}{b - a}\int_a^b f(x)\,dx$.`],
          [R`Ffactor cwadratig`, R`Quadratic factor`, R`Rhifiadur llinol $Bx + C$ dros $x^2 + b$.`, R`A linear numerator $Bx + C$ over $x^2 + b$.`],
          [R`Ffactor ailadroddus`, R`Repeated factor`, R`$(cx + d)^2$: $\dfrac{B}{cx + d} + \dfrac{C}{(cx + d)^2}$.`, R`$(cx + d)^2$: $\dfrac{B}{cx + d} + \dfrac{C}{(cx + d)^2}$.`]
        ]
      },
      {
        id: "fp-invtrig", cy: "Ffwythiannau trig gwrthdro mewn calcwlws", en: "Inverse trigonometric functions in calculus",
        n: [
          [R`$\dfrac{d}{dx}\sin^{-1}x = \dfrac{1}{\sqrt{1 - x^2}}$, $\dfrac{d}{dx}\cos^{-1}x = -\dfrac{1}{\sqrt{1 - x^2}}$, $\dfrac{d}{dx}\tan^{-1}x = \dfrac{1}{1 + x^2}$.`, R`$\dfrac{d}{dx}\sin^{-1}x = \dfrac{1}{\sqrt{1 - x^2}}$, $\dfrac{d}{dx}\cos^{-1}x = -\dfrac{1}{\sqrt{1 - x^2}}$, $\dfrac{d}{dx}\tan^{-1}x = \dfrac{1}{1 + x^2}$.`],
          [R`**Prawf:** $y = \sin^{-1}x \Rightarrow \sin y = x \Rightarrow \cos y\dfrac{dy}{dx} = 1 \Rightarrow \dfrac{dy}{dx} = \dfrac{1}{\cos y} = \dfrac{1}{\sqrt{1 - x^2}}$.`, R`**Proof:** $y = \sin^{-1}x \Rightarrow \sin y = x \Rightarrow \cos y\dfrac{dy}{dx} = 1 \Rightarrow \dfrac{dy}{dx} = \dfrac{1}{\cos y} = \dfrac{1}{\sqrt{1 - x^2}}$.`],
          [R`**Integrynnau safonol:** $\displaystyle\int \dfrac{1}{\sqrt{a^2 - x^2}}\,dx = \sin^{-1}\dfrac{x}{a} + c$, $\displaystyle\int \dfrac{1}{a^2 + x^2}\,dx = \dfrac{1}{a}\tan^{-1}\dfrac{x}{a} + c$.`, R`**Standard integrals:** $\displaystyle\int \dfrac{1}{\sqrt{a^2 - x^2}}\,dx = \sin^{-1}\dfrac{x}{a} + c$, $\displaystyle\int \dfrac{1}{a^2 + x^2}\,dx = \dfrac{1}{a}\tan^{-1}\dfrac{x}{a} + c$.`],
          [R`**Cwblhau'r sgwâr** i gael y ffurfiau hyn: e.e. $x^2 + 2x + 2 = (x + 1)^2 + 1$. Defnyddiwch y rheol gadwyn ar gyfer $\sin^{-1}(kx)$ ac ati.`, R`**Complete the square** to get these forms: e.g. $x^2 + 2x + 2 = (x + 1)^2 + 1$. Use the chain rule for $\sin^{-1}(kx)$ and so on.`]
        ],
        q: [
          Q("q-fpit-1", 1, [R`Darganfyddwch werth $\dfrac{d}{dx}\sin^{-1}x$ pan $x = 0.6$.`, R`Find the value of $\dfrac{d}{dx}\sin^{-1}x$ when $x = 0.6$.`], [["", 1.25, 0.001]], [R`$\dfrac{1}{\sqrt{1 - x^2}}$.`, R`$\dfrac{1}{\sqrt{1 - x^2}}$.`], [R`$\dfrac{1}{\sqrt{0.64}} = 1.25$`]),
          Q("q-fpit-2", 2, [R`Darganfyddwch werth $\dfrac{d}{dx}\tan^{-1}(2x)$ pan $x = 1$.`, R`Find the value of $\dfrac{d}{dx}\tan^{-1}(2x)$ when $x = 1$.`], [["", 0.4, 0.001]], [R`Rheol gadwyn: $\dfrac{2}{1 + 4x^2}$.`, R`Chain rule: $\dfrac{2}{1 + 4x^2}$.`], [R`$\dfrac{2}{1 + 4} = 0.4$`]),
          Q("q-fpit-3", 1, [R`Gwerthuswch $\displaystyle\int_0^1 \dfrac{1}{1 + x^2}\,dx$ (4 ll.d.).`, R`Evaluate $\displaystyle\int_0^1 \dfrac{1}{1 + x^2}\,dx$ (4 d.p.).`], [["", Math.PI / 4, 0.00006]], [R`$[\tan^{-1}x]_0^1$.`, R`$[\tan^{-1}x]_0^1$.`], [R`$\tfrac{\pi}{4} = 0.7854$`]),
          Q("q-fpit-4", 2, [R`Gwerthuswch $\displaystyle\int_0^{1.5} \dfrac{1}{\sqrt{9 - x^2}}\,dx$ (4 ll.d.).`, R`Evaluate $\displaystyle\int_0^{1.5} \dfrac{1}{\sqrt{9 - x^2}}\,dx$ (4 d.p.).`], [["", Math.PI / 6, 0.00006]], [R`$a = 3$.`, R`$a = 3$.`], [R`$\left[\sin^{-1}\tfrac{x}{3}\right]_0^{1.5} = \sin^{-1}0.5 = \tfrac{\pi}{6} = 0.5236$`]),
          Q("q-fpit-5", 2, [R`Gwerthuswch $\displaystyle\int_0^2 \dfrac{1}{4 + x^2}\,dx$ (4 ll.d.).`, R`Evaluate $\displaystyle\int_0^2 \dfrac{1}{4 + x^2}\,dx$ (4 d.p.).`], [["", Math.PI / 8, 0.00006]], [R`$a = 2$: peidiwch ag anghofio $\tfrac{1}{a}$.`, R`$a = 2$: don't forget $\tfrac{1}{a}$.`], [R`$\left[\tfrac{1}{2}\tan^{-1}\tfrac{x}{2}\right]_0^2 = \tfrac{1}{2} \times \tfrac{\pi}{4} = 0.3927$`]),
          Q("q-fpit-6", 3, [R`Gwerthuswch $\displaystyle\int_0^1 \dfrac{1}{x^2 + 2x + 2}\,dx$ (4 ll.d.).`, R`Evaluate $\displaystyle\int_0^1 \dfrac{1}{x^2 + 2x + 2}\,dx$ (4 d.p.).`], [["", Math.atan(2) - Math.PI / 4, 0.00006]], [R`$(x + 1)^2 + 1$.`, R`$(x + 1)^2 + 1$.`], [R`$[\tan^{-1}(x + 1)]_0^1 = \tan^{-1}2 - \tan^{-1}1 = 0.3218$`])
        ],
        c: [
          [R`Deilliad $\sin^{-1}x$`, R`Derivative of $\sin^{-1}x$`, R`$\dfrac{1}{\sqrt{1 - x^2}}$.`, R`$\dfrac{1}{\sqrt{1 - x^2}}$.`],
          [R`Deilliad $\cos^{-1}x$`, R`Derivative of $\cos^{-1}x$`, R`$-\dfrac{1}{\sqrt{1 - x^2}}$.`, R`$-\dfrac{1}{\sqrt{1 - x^2}}$.`],
          [R`Deilliad $\tan^{-1}x$`, R`Derivative of $\tan^{-1}x$`, R`$\dfrac{1}{1 + x^2}$.`, R`$\dfrac{1}{1 + x^2}$.`],
          [R`$\int \dfrac{1}{\sqrt{a^2 - x^2}}\,dx$`, R`$\int \dfrac{1}{\sqrt{a^2 - x^2}}\,dx$`, R`$\sin^{-1}\dfrac{x}{a} + c$ ($|x| < a$).`, R`$\sin^{-1}\dfrac{x}{a} + c$ ($|x| < a$).`],
          [R`$\int \dfrac{1}{a^2 + x^2}\,dx$`, R`$\int \dfrac{1}{a^2 + x^2}\,dx$`, R`$\dfrac{1}{a}\tan^{-1}\dfrac{x}{a} + c$.`, R`$\dfrac{1}{a}\tan^{-1}\dfrac{x}{a} + c$.`],
          [R`Cwblhau'r sgwâr`, R`Completing the square`, R`$x^2 + bx + c = \left(x + \tfrac{b}{2}\right)^2 + \left(c - \tfrac{b^2}{4}\right)$.`, R`$x^2 + bx + c = \left(x + \tfrac{b}{2}\right)^2 + \left(c - \tfrac{b^2}{4}\right)$.`],
          [R`Rheol gadwyn gyda $\tan^{-1}$`, R`Chain rule with $\tan^{-1}$`, R`$\dfrac{d}{dx}\tan^{-1}(kx) = \dfrac{k}{1 + k^2x^2}$.`, R`$\dfrac{d}{dx}\tan^{-1}(kx) = \dfrac{k}{1 + k^2x^2}$.`],
          [R`Amrediad $\sin^{-1}$`, R`Range of $\sin^{-1}$`, R`$-\tfrac{\pi}{2} \le \sin^{-1}x \le \tfrac{\pi}{2}$, felly mae $\cos y \ge 0$.`, R`$-\tfrac{\pi}{2} \le \sin^{-1}x \le \tfrac{\pi}{2}$, so $\cos y \ge 0$.`],
          [R`Amrediad $\tan^{-1}$`, R`Range of $\tan^{-1}$`, R`$-\tfrac{\pi}{2} < \tan^{-1}x < \tfrac{\pi}{2}$.`, R`$-\tfrac{\pi}{2} < \tan^{-1}x < \tfrac{\pi}{2}$.`],
          [R`$\int_0^\infty \dfrac{1}{1 + x^2}\,dx$`, R`$\int_0^\infty \dfrac{1}{1 + x^2}\,dx$`, R`$\dfrac{\pi}{2}$ (integryn amhriodol).`, R`$\dfrac{\pi}{2}$ (an improper integral).`]
        ]
      },
      {
        id: "fp-polar", cy: "Cyfesurynnau polar", en: "Polar coordinates",
        n: [
          [R`Mae'r pwynt $(r, \theta)$ bellter $r$ o'r **pôl** $O$, ar ongl $\theta$ o'r **llinell gychwynnol**. $x = r\cos\theta$, $y = r\sin\theta$, $r^2 = x^2 + y^2$.`, R`The point $(r, \theta)$ is a distance $r$ from the **pole** $O$, at angle $\theta$ from the **initial line**. $x = r\cos\theta$, $y = r\sin\theta$, $r^2 = x^2 + y^2$.`],
          [R`**Brasluniau:** $r = a$ (cylch), $\theta = \alpha$ (hanner llinell), $r = a(b + c\cos\theta)$ (cardioid os $b = c$; siâp wy/pant fel arall), $r = a\cos n\theta$ (rhosyn). Rydym yn cymryd $r \ge 0$.`, R`**Sketches:** $r = a$ (circle), $\theta = \alpha$ (half-line), $r = a(b + c\cos\theta)$ (cardioid if $b = c$; egg/dimpled otherwise), $r = a\cos n\theta$ (rose). We take $r \ge 0$.`],
          [R`**Arwynebedd:** $A = \tfrac{1}{2}\displaystyle\int_\alpha^\beta r^2\,d\theta$.`, R`**Area:** $A = \tfrac{1}{2}\displaystyle\int_\alpha^\beta r^2\,d\theta$.`],
          [R`**Tangiadau:** paralel i'r llinell gychwynnol: $\dfrac{d}{d\theta}(r\sin\theta) = 0$; perpendicwlar: $\dfrac{d}{d\theta}(r\cos\theta) = 0$.`, R`**Tangents:** parallel to the initial line: $\dfrac{d}{d\theta}(r\sin\theta) = 0$; perpendicular: $\dfrac{d}{d\theta}(r\cos\theta) = 0$.`]
        ],
        q: [
          Q("q-fppo-1", 1, [R`Troswch y cyfesurynnau polar $\left(4, \tfrac{\pi}{3}\right)$ i rai Cartesaidd (3 ff.y.).`, R`Convert the polar coordinates $\left(4, \tfrac{\pi}{3}\right)$ to Cartesian (3 s.f.).`], [["$x$", 2, 0.001], ["$y$", 2 * Math.sqrt(3), 0.003]], [R`$x = r\cos\theta$, $y = r\sin\theta$.`, R`$x = r\cos\theta$, $y = r\sin\theta$.`], [R`$(4\cos\tfrac{\pi}{3}, 4\sin\tfrac{\pi}{3}) = (2, 3.46)$`]),
          Q("q-fppo-2", 2, [R`Troswch $(-3, 3)$ i gyfesurynnau polar ($r > 0$, $-\pi < \theta \le \pi$, 3 ff.y.).`, R`Convert $(-3, 3)$ to polar coordinates ($r > 0$, $-\pi < \theta \le \pi$, 3 s.f.).`], [["$r$", 3 * Math.SQRT2, 0.005], ["$\\theta$", (3 * Math.PI) / 4, 0.005]], [R`Ail bedrant.`, R`Second quadrant.`], [R`$r = \sqrt{18} = 4.24$, $\theta = \tfrac{3\pi}{4} = 2.36$`]),
          Q("q-fppo-3", 3, [R`Darganfyddwch yr arwynebedd y tu mewn i'r cardioid $r = 2(1 + \cos\theta)$ (3 ff.y.).`, R`Find the area inside the cardioid $r = 2(1 + \cos\theta)$ (3 s.f.).`], [["", 6 * Math.PI]], [R`$\cos^2\theta = \tfrac{1}{2}(1 + \cos 2\theta)$.`, R`$\cos^2\theta = \tfrac{1}{2}(1 + \cos 2\theta)$.`], [R`$\tfrac{1}{2}\displaystyle\int_0^{2\pi} 4(1 + 2\cos\theta + \cos^2\theta)\,d\theta = 2(2\pi + 0 + \pi) = 6\pi = 18.8$`]),
          Q("q-fppo-4", 3, [R`Darganfyddwch arwynebedd un ddolen o $r = \cos 2\theta$ (3 ff.y.).`, R`Find the area of one loop of $r = \cos 2\theta$ (3 s.f.).`], [["", Math.PI / 8]], [R`Un ddolen: $-\tfrac{\pi}{4} \le \theta \le \tfrac{\pi}{4}$.`, R`One loop: $-\tfrac{\pi}{4} \le \theta \le \tfrac{\pi}{4}$.`], [R`$\tfrac{1}{2}\displaystyle\int_{-\pi/4}^{\pi/4} \cos^2 2\theta\,d\theta = \tfrac{1}{2} \times \tfrac{\pi}{4} = \tfrac{\pi}{8} = 0.393$`]),
          Q("q-fppo-5", 2, [R`Mae $r = 4\cos\theta$ yn gylch. Darganfyddwch ei radiws a chyfesuryn $x$ ei ganol.`, R`$r = 4\cos\theta$ is a circle. Find its radius and the $x$-coordinate of its centre.`], [["radiws|radius", 2, 0.001], ["$x$", 2, 0.001]], [R`Lluoswch â $r$: $r^2 = 4r\cos\theta$.`, R`Multiply by $r$: $r^2 = 4r\cos\theta$.`], [R`$x^2 + y^2 = 4x \Rightarrow (x - 2)^2 + y^2 = 4$`]),
          Q("q-fppo-6", 3, [R`Darganfyddwch werth $\theta$ yn $0 < \theta < \tfrac{\pi}{2}$ lle mae'r tangiad i $r = 1 + \cos\theta$ yn baralel i'r llinell gychwynnol (3 ff.y.).`, R`Find the value of $\theta$ in $0 < \theta < \tfrac{\pi}{2}$ where the tangent to $r = 1 + \cos\theta$ is parallel to the initial line (3 s.f.).`], [["", Math.PI / 3]], [R`$y = (1 + \cos\theta)\sin\theta$; differwch.`, R`$y = (1 + \cos\theta)\sin\theta$; differentiate.`], [R`$\dfrac{dy}{d\theta} = \cos\theta + \cos 2\theta = 2\cos^2\theta + \cos\theta - 1 = 0$`, R`$(2\cos\theta - 1)(\cos\theta + 1) = 0 \Rightarrow \cos\theta = \tfrac{1}{2}$, $\theta = \tfrac{\pi}{3} = 1.05$`])
        ],
        c: [
          [R`Cyfesurynnau polar`, R`Polar coordinates`, R`$(r, \theta)$: pellter o'r pôl ac ongl o'r llinell gychwynnol.`, R`$(r, \theta)$: distance from the pole and angle from the initial line.`],
          [R`Polar i Gartesaidd`, R`Polar to Cartesian`, R`$x = r\cos\theta$, $y = r\sin\theta$.`, R`$x = r\cos\theta$, $y = r\sin\theta$.`],
          [R`Cartesaidd i bolar`, R`Cartesian to polar`, R`$r = \sqrt{x^2 + y^2}$; $\theta$ o'r pedrant cywir.`, R`$r = \sqrt{x^2 + y^2}$; $\theta$ from the right quadrant.`],
          [R`Arwynebedd polar`, R`Polar area`, R`$\tfrac{1}{2}\int_\alpha^\beta r^2\,d\theta$.`, R`$\tfrac{1}{2}\int_\alpha^\beta r^2\,d\theta$.`],
          [R`Cardioid`, R`Cardioid`, R`$r = a(1 + \cos\theta)$: siâp calon, pigyn yn y pôl.`, R`$r = a(1 + \cos\theta)$: heart shape, cusp at the pole.`],
          [R`Rhosyn`, R`Rose curve`, R`$r = a\cos n\theta$: dolenni petal (gyda $r \ge 0$, $n$ dolen ar gyfer $n$ odrif, $n$ ar gyfer $n$ eilrif yn yr amrediad lle mae $r \ge 0$).`, R`$r = a\cos n\theta$: petal loops (with $r \ge 0$, $n$ loops for odd $n$; for even $n$ count the intervals where $r \ge 0$).`],
          [R`Tangiad paralel`, R`Parallel tangent`, R`Paralel i'r llinell gychwynnol: $\dfrac{d}{d\theta}(r\sin\theta) = 0$.`, R`Parallel to the initial line: $\dfrac{d}{d\theta}(r\sin\theta) = 0$.`],
          [R`Tangiad perpendicwlar`, R`Perpendicular tangent`, R`Perpendicwlar i'r llinell gychwynnol: $\dfrac{d}{d\theta}(r\cos\theta) = 0$.`, R`Perpendicular to the initial line: $\dfrac{d}{d\theta}(r\cos\theta) = 0$.`],
          [R`Cylch polar`, R`Polar circle`, R`$r = 2a\cos\theta$: cylch canol $(a, 0)$, radiws $a$.`, R`$r = 2a\cos\theta$: circle centre $(a, 0)$, radius $a$.`],
          [R`$r = a(b + c\cos\theta)$`, R`$r = a(b + c\cos\theta)$`, R`$b \ge 2c$: siâp wy (amgrwm); $c < b < 2c$: pant; $b = c$: cardioid.`, R`$b \ge 2c$: egg-shaped (convex); $c < b < 2c$: dimpled; $b = c$: cardioid.`]
        ]
      },
      {
        id: "fp-hyp", cy: "Ffwythiannau hyperbolig", en: "Hyperbolic functions",
        n: [
          [R`$\sinh x = \dfrac{e^x - e^{-x}}{2}$, $\cosh x = \dfrac{e^x + e^{-x}}{2}$, $\tanh x = \dfrac{\sinh x}{\cosh x}$. $\cosh^2x - \sinh^2x = 1$.`, R`$\sinh x = \dfrac{e^x - e^{-x}}{2}$, $\cosh x = \dfrac{e^x + e^{-x}}{2}$, $\tanh x = \dfrac{\sinh x}{\cosh x}$. $\cosh^2x - \sinh^2x = 1$.`],
          [R`**Rheol Osborn:** mae unfathiannau trig yn troi'n rhai hyperbolig, gan newid arwydd unrhyw luoswm o ddau $\sin$ (e.e. $\cosh 2x = 1 + 2\sinh^2x$).`, R`**Osborn's rule:** trig identities become hyperbolic ones, changing the sign of any product of two $\sin$s (e.g. $\cosh 2x = 1 + 2\sinh^2x$).`],
          [R`$\dfrac{d}{dx}\sinh x = \cosh x$, $\dfrac{d}{dx}\cosh x = \sinh x$ (dim minws!), $\dfrac{d}{dx}\tanh x = \text{sech}^2x$.`, R`$\dfrac{d}{dx}\sinh x = \cosh x$, $\dfrac{d}{dx}\cosh x = \sinh x$ (no minus!), $\dfrac{d}{dx}\tanh x = \text{sech}^2x$.`],
          [R`**Gwrthdro:** $\sinh^{-1}x = \ln\left(x + \sqrt{x^2 + 1}\right)$, $\cosh^{-1}x = \ln\left(x + \sqrt{x^2 - 1}\right)$ ($x \ge 1$). $\displaystyle\int \dfrac{dx}{\sqrt{x^2 + a^2}} = \sinh^{-1}\dfrac{x}{a}$, $\displaystyle\int \dfrac{dx}{\sqrt{x^2 - a^2}} = \cosh^{-1}\dfrac{x}{a}$.`, R`**Inverses:** $\sinh^{-1}x = \ln\left(x + \sqrt{x^2 + 1}\right)$, $\cosh^{-1}x = \ln\left(x + \sqrt{x^2 - 1}\right)$ ($x \ge 1$). $\displaystyle\int \dfrac{dx}{\sqrt{x^2 + a^2}} = \sinh^{-1}\dfrac{x}{a}$, $\displaystyle\int \dfrac{dx}{\sqrt{x^2 - a^2}} = \cosh^{-1}\dfrac{x}{a}$.`]
        ],
        q: [
          Q("q-fphy-1", 1, [R`Darganfyddwch $\sinh 1$ (4 ll.d.).`, R`Find $\sinh 1$ (4 d.p.).`], [["", Math.sinh(1), 0.00006]], [R`$\dfrac{e - e^{-1}}{2}$.`, R`$\dfrac{e - e^{-1}}{2}$.`], [R`$\dfrac{2.71828 - 0.36788}{2} = 1.1752$`]),
          Q("q-fphy-2", 2, [R`Datryswch $\cosh x = 2$ ar gyfer $x > 0$ (4 ll.d.).`, R`Solve $\cosh x = 2$ for $x > 0$ (4 d.p.).`], [["", Math.acosh(2), 0.00006]], [R`$x = \cosh^{-1}2 = \ln(2 + \sqrt{3})$.`, R`$x = \cosh^{-1}2 = \ln(2 + \sqrt{3})$.`], [R`$\ln(2 + \sqrt{3}) = 1.3170$`]),
          Q("q-fphy-3", 2, [R`Darganfyddwch $\dfrac{d}{dx}\cosh 3x$ pan $x = 0.5$ (3 ff.y.).`, R`Find $\dfrac{d}{dx}\cosh 3x$ when $x = 0.5$ (3 s.f.).`], [["", 3 * Math.sinh(1.5)]], [R`$3\sinh 3x$.`, R`$3\sinh 3x$.`], [R`$3\sinh 1.5 = 6.39$`]),
          Q("q-fphy-4", 2, [R`Gwerthuswch $\displaystyle\int_0^1 \sinh x\,dx$ (4 ll.d.).`, R`Evaluate $\displaystyle\int_0^1 \sinh x\,dx$ (4 d.p.).`], [["", Math.cosh(1) - 1, 0.00006]], [R`$[\cosh x]_0^1$.`, R`$[\cosh x]_0^1$.`], [R`$\cosh 1 - 1 = 0.5431$`]),
          Q("q-fphy-5", 2, [R`Ysgrifennwch $\sinh^{-1}1$ fel logarithm a'i werthuso (4 ll.d.).`, R`Write $\sinh^{-1}1$ as a logarithm and evaluate it (4 d.p.).`], [["", Math.asinh(1), 0.00006]], [R`$\ln(x + \sqrt{x^2 + 1})$.`, R`$\ln(x + \sqrt{x^2 + 1})$.`], [R`$\ln(1 + \sqrt{2}) = 0.8814$`]),
          Q("q-fphy-6", 3, [R`Gwerthuswch $\displaystyle\int_0^4 \dfrac{1}{\sqrt{x^2 + 9}}\,dx$ yn union, yna fel degolyn (4 ll.d.).`, R`Evaluate $\displaystyle\int_0^4 \dfrac{1}{\sqrt{x^2 + 9}}\,dx$ exactly, then as a decimal (4 d.p.).`], [["", Math.log(3), 0.00006]], [R`$\left[\sinh^{-1}\tfrac{x}{3}\right]_0^4$.`, R`$\left[\sinh^{-1}\tfrac{x}{3}\right]_0^4$.`], [R`$\sinh^{-1}\tfrac{4}{3} = \ln\left(\tfrac{4}{3} + \tfrac{5}{3}\right) = \ln 3 = 1.0986$`])
        ],
        c: [
          [R`$\sinh x$`, R`$\sinh x$`, R`$\dfrac{e^x - e^{-x}}{2}$ (odrif).`, R`$\dfrac{e^x - e^{-x}}{2}$ (odd).`],
          [R`$\cosh x$`, R`$\cosh x$`, R`$\dfrac{e^x + e^{-x}}{2}$ (eilrif, $\ge 1$).`, R`$\dfrac{e^x + e^{-x}}{2}$ (even, $\ge 1$).`],
          [R`$\tanh x$`, R`$\tanh x$`, R`$\dfrac{e^{2x} - 1}{e^{2x} + 1}$; asymptotau $y = \pm 1$.`, R`$\dfrac{e^{2x} - 1}{e^{2x} + 1}$; asymptotes $y = \pm 1$.`],
          [R`Unfathiant sylfaenol`, R`Basic identity`, R`$\cosh^2x - \sinh^2x = 1$.`, R`$\cosh^2x - \sinh^2x = 1$.`],
          [R`Rheol Osborn`, R`Osborn's rule`, R`Newid arwydd lluoswm dau $\sinh$ wrth drosi unfathiant trig.`, R`Change the sign of a product of two $\sinh$s when converting a trig identity.`],
          [R`Deilliadau`, R`Derivatives`, R`$(\sinh x)' = \cosh x$, $(\cosh x)' = \sinh x$, $(\tanh x)' = \text{sech}^2x$.`, R`$(\sinh x)' = \cosh x$, $(\cosh x)' = \sinh x$, $(\tanh x)' = \text{sech}^2x$.`],
          [R`$\sinh^{-1}x$`, R`$\sinh^{-1}x$`, R`$\ln(x + \sqrt{x^2 + 1})$; deilliad $\dfrac{1}{\sqrt{x^2 + 1}}$.`, R`$\ln(x + \sqrt{x^2 + 1})$; derivative $\dfrac{1}{\sqrt{x^2 + 1}}$.`],
          [R`$\cosh^{-1}x$`, R`$\cosh^{-1}x$`, R`$\ln(x + \sqrt{x^2 - 1})$, $x \ge 1$; deilliad $\dfrac{1}{\sqrt{x^2 - 1}}$.`, R`$\ln(x + \sqrt{x^2 - 1})$, $x \ge 1$; derivative $\dfrac{1}{\sqrt{x^2 - 1}}$.`],
          [R`$\tanh^{-1}x$`, R`$\tanh^{-1}x$`, R`$\tfrac{1}{2}\ln\dfrac{1 + x}{1 - x}$, $|x| < 1$.`, R`$\tfrac{1}{2}\ln\dfrac{1 + x}{1 - x}$, $|x| < 1$.`],
          [R`Integrynnau hyperbolig`, R`Hyperbolic integrals`, R`$\int \dfrac{dx}{\sqrt{x^2 + a^2}} = \sinh^{-1}\tfrac{x}{a}$; $\int \dfrac{dx}{\sqrt{x^2 - a^2}} = \cosh^{-1}\tfrac{x}{a}$.`, R`$\int \dfrac{dx}{\sqrt{x^2 + a^2}} = \sinh^{-1}\tfrac{x}{a}$; $\int \dfrac{dx}{\sqrt{x^2 - a^2}} = \cosh^{-1}\tfrac{x}{a}$.`]
        ]
      },
      {
        id: "fp-de1", cy: "Hafaliadau differol trefn gyntaf", en: "First-order differential equations",
        n: [
          [R`**Llinol trefn gyntaf:** $\dfrac{dy}{dx} + P(x)y = Q(x)$. **Ffactor integru** $I = e^{\int P\,dx}$.`, R`**First-order linear:** $\dfrac{dy}{dx} + P(x)y = Q(x)$. **Integrating factor** $I = e^{\int P\,dx}$.`],
          [R`Lluoswch drwy â $I$: mae'r ochr chwith yn troi'n $\dfrac{d}{dx}(Iy)$. Felly $Iy = \displaystyle\int IQ\,dx + c$. **Peidiwch ag anghofio $c$**, a rhannwch $c$ hefyd wrth wneud $y$ yn destun.`, R`Multiply through by $I$: the left side becomes $\dfrac{d}{dx}(Iy)$. So $Iy = \displaystyle\int IQ\,dx + c$. **Don't forget $c$**, and divide $c$ too when making $y$ the subject.`],
          [R`Os oes cyfernod o flaen $\dfrac{dy}{dx}$, rhannwch drwyddo'n gyntaf i gael y ffurf safonol.`, R`If there is a coefficient in front of $\dfrac{dy}{dx}$, divide through by it first to get the standard form.`],
          [R`**Modelu:** cyfraddau newid (oeri Newton $\dfrac{dT}{dt} = -k(T - T_0)$, cymysgu, poblogaeth). Defnyddiwch amodau cychwynnol i ddarganfod $c$, ac ystyriwch ystyr y canlyniad.`, R`**Modelling:** rates of change (Newton's cooling $\dfrac{dT}{dt} = -k(T - T_0)$, mixing, population). Use initial conditions to find $c$, and consider what the result means.`]
        ],
        q: [
          Q("q-fpd1-1", 2, [R`Datryswch $\dfrac{dy}{dx} + 2y = 0$ gydag $y(0) = 3$, a darganfyddwch $y(1)$ (3 ff.y.).`, R`Solve $\dfrac{dy}{dx} + 2y = 0$ with $y(0) = 3$, and find $y(1)$ (3 s.f.).`], [["", 3 * Math.exp(-2)]], [R`$y = Ae^{-2x}$.`, R`$y = Ae^{-2x}$.`], [R`$y = 3e^{-2x}$`, R`$y(1) = 3e^{-2} = 0.406$`]),
          Q("q-fpd1-2", 3, [R`Datryswch $\dfrac{dy}{dx} + \dfrac{y}{x} = x$ ($x > 0$) gydag $y(1) = 1$. Darganfyddwch $y(2)$ (3 ff.y.).`, R`Solve $\dfrac{dy}{dx} + \dfrac{y}{x} = x$ ($x > 0$) with $y(1) = 1$. Find $y(2)$ (3 s.f.).`], [["", 5 / 3]], [R`$I = e^{\ln x} = x$.`, R`$I = e^{\ln x} = x$.`], [R`$\dfrac{d}{dx}(xy) = x^2 \Rightarrow xy = \tfrac{x^3}{3} + c$`, R`$1 = \tfrac{1}{3} + c \Rightarrow c = \tfrac{2}{3}$`, R`$y(2) = \dfrac{\tfrac{8}{3} + \tfrac{2}{3}}{2} = \tfrac{5}{3} = 1.67$`]),
          Q("q-fpd1-3", 1, [R`Darganfyddwch y ffactor integru ar gyfer $\dfrac{dy}{dx} + 3x^2y = x^2$, a'i werth pan $x = 1$ (3 ff.y.).`, R`Find the integrating factor for $\dfrac{dy}{dx} + 3x^2y = x^2$, and its value when $x = 1$ (3 s.f.).`], [["", Math.E]], [R`$e^{\int 3x^2\,dx}$.`, R`$e^{\int 3x^2\,dx}$.`], [R`$I = e^{x^3}$; $x = 1$: $e = 2.72$`]),
          Q("q-fpd1-4", 3, [R`Mae $\dfrac{dT}{dt} = -0.1(T - 20)$ gyda $T(0) = 80$. Darganfyddwch $T(5)$ (3 ff.y.).`, R`$\dfrac{dT}{dt} = -0.1(T - 20)$ with $T(0) = 80$. Find $T(5)$ (3 s.f.).`], [["", 20 + 60 * Math.exp(-0.5)]], [R`$T - 20 = Ae^{-0.1t}$.`, R`$T - 20 = Ae^{-0.1t}$.`], [R`$T = 20 + 60e^{-0.1t}$`, R`$T(5) = 20 + 60e^{-0.5} = 56.4$`]),
          Q("q-fpd1-5", 3, [R`Datryswch $\dfrac{dy}{dx} - y = e^{2x}$ gydag $y(0) = 0$. Darganfyddwch $y(1)$ (3 ff.y.).`, R`Solve $\dfrac{dy}{dx} - y = e^{2x}$ with $y(0) = 0$. Find $y(1)$ (3 s.f.).`], [["", Math.exp(2) - Math.E]], [R`$I = e^{-x}$.`, R`$I = e^{-x}$.`], [R`$\dfrac{d}{dx}(ye^{-x}) = e^x \Rightarrow ye^{-x} = e^x + c$`, R`$c = -1$: $y = e^{2x} - e^x$`, R`$y(1) = e^2 - e = 4.67$`]),
          Q("q-fpd1-6", 4, [R`Datryswch $\dfrac{dy}{dx} + y\tan x = \cos x$ ($0 \le x < \tfrac{\pi}{2}$) gydag $y(0) = 2$. Darganfyddwch $y\left(\tfrac{\pi}{3}\right)$ (3 ff.y.).`, R`Solve $\dfrac{dy}{dx} + y\tan x = \cos x$ ($0 \le x < \tfrac{\pi}{2}$) with $y(0) = 2$. Find $y\left(\tfrac{\pi}{3}\right)$ (3 s.f.).`], [["", (Math.PI / 3 + 2) / 2]], [R`$I = e^{\int \tan x\,dx} = \sec x$.`, R`$I = e^{\int \tan x\,dx} = \sec x$.`], [R`$\dfrac{d}{dx}(y\sec x) = 1 \Rightarrow y = (x + c)\cos x$`, R`$c = 2$`, R`$y\left(\tfrac{\pi}{3}\right) = \left(\tfrac{\pi}{3} + 2\right) \times \tfrac{1}{2} = 1.52$`])
        ],
        c: [
          [R`Ffurf safonol`, R`Standard form`, R`$\dfrac{dy}{dx} + P(x)y = Q(x)$.`, R`$\dfrac{dy}{dx} + P(x)y = Q(x)$.`],
          [R`Ffactor integru`, R`Integrating factor`, R`$I = e^{\int P\,dx}$ (dim angen cysonyn).`, R`$I = e^{\int P\,dx}$ (no constant needed).`],
          [R`Pam mae'n gweithio`, R`Why it works`, R`$I\dfrac{dy}{dx} + IPy = \dfrac{d}{dx}(Iy)$ gan fod $I' = IP$.`, R`$I\dfrac{dy}{dx} + IPy = \dfrac{d}{dx}(Iy)$ since $I' = IP$.`],
          [R`Datrysiad`, R`Solution`, R`$Iy = \int IQ\,dx + c$.`, R`$Iy = \int IQ\,dx + c$.`],
          [R`Datrysiad cyffredinol`, R`General solution`, R`Yn cynnwys cysonyn anhysbys $c$.`, R`Contains an unknown constant $c$.`],
          [R`Datrysiad penodol`, R`Particular solution`, R`Mae amod cychwynnol yn pennu $c$.`, R`An initial condition fixes $c$.`],
          [R`$e^{\ln f(x)}$`, R`$e^{\ln f(x)}$`, R`$= f(x)$: e.e. $P = \tfrac{1}{x}$ yn rhoi $I = x$.`, R`$= f(x)$: e.g. $P = \tfrac{1}{x}$ gives $I = x$.`],
          [R`Oeri Newton`, R`Newton's cooling`, R`$\dfrac{dT}{dt} = -k(T - T_0)$: $T = T_0 + (T_1 - T_0)e^{-kt}$.`, R`$\dfrac{dT}{dt} = -k(T - T_0)$: $T = T_0 + (T_1 - T_0)e^{-kt}$.`],
          [R`Gwahanu newidynnau`, R`Separating variables`, R`Os yw $Q = 0$, gallwch wahanu hefyd: $\int \dfrac{dy}{y} = -\int P\,dx$.`, R`If $Q = 0$, you can also separate: $\int \dfrac{dy}{y} = -\int P\,dx$.`],
          [R`Cyfernod $\dfrac{dy}{dx}$`, R`Coefficient of $\dfrac{dy}{dx}$`, R`Rhannwch drwyddo cyn darganfod $I$.`, R`Divide through by it before finding $I$.`]
        ]
      },
      {
        id: "fp-de2", cy: "Hafaliadau differol trefn ail", en: "Second-order differential equations",
        n: [
          [R`$a\dfrac{d^2y}{dx^2} + b\dfrac{dy}{dx} + cy = f(x)$. **Hafaliad ategol (HA):** $am^2 + bm + c = 0$. **Ffwythiant cyflenwol (FfC):** gwreiddiau real gwahanol $Ae^{m_1x} + Be^{m_2x}$; ailadroddus $(A + Bx)e^{mx}$; cymhlyg $p \pm qi$: $e^{px}(A\cos qx + B\sin qx)$.`, R`$a\dfrac{d^2y}{dx^2} + b\dfrac{dy}{dx} + cy = f(x)$. **Auxiliary equation (AE):** $am^2 + bm + c = 0$. **Complementary function (CF):** distinct real roots $Ae^{m_1x} + Be^{m_2x}$; repeated $(A + Bx)e^{mx}$; complex $p \pm qi$: $e^{px}(A\cos qx + B\sin qx)$.`],
          [R`**Integryn penodol (IP)** ar gyfer $f(x)$: polynomial $\to$ polynomial o'r un gradd; $ke^{px} \to \lambda e^{px}$; $\cos/\sin qx \to \lambda\cos qx + \mu\sin qx$. Os yw'r cynnig yn rhan o'r FfC, lluoswch ag $x$.`, R`**Particular integral (PI)** for $f(x)$: polynomial $\to$ polynomial of the same degree; $ke^{px} \to \lambda e^{px}$; $\cos/\sin qx \to \lambda\cos qx + \mu\sin qx$. If the trial is part of the CF, multiply by $x$.`],
          [R`**Datrysiad cyffredinol** $= $ FfC $+$ IP. Defnyddiwch ddau amod (e.e. $y(0)$ ac $y'(0)$) i ddarganfod $A$ a $B$ **ar ôl** ychwanegu'r IP.`, R`**General solution** $= $ CF $+$ PI. Use two conditions (e.g. $y(0)$ and $y'(0)$) to find $A$ and $B$ **after** adding the PI.`],
          [R`**Systemau cypledig:** $\dot{x} = ax + by$, $\dot{y} = cx + dy$. Gwnewch $y$ yn destun yr hafaliad cyntaf, differwch, ac amnewidiwch i gael un hafaliad trefn ail yn $x$.`, R`**Coupled systems:** $\dot{x} = ax + by$, $\dot{y} = cx + dy$. Make $y$ the subject of the first equation, differentiate, and substitute to get one second-order equation in $x$.`]
        ],
        q: [
          Q("q-fpd2-1", 4, [R`Datryswch $y'' - 5y' + 6y = 0$ gydag $y(0) = 2$, $y'(0) = 5$. Darganfyddwch $y(1)$ (3 ff.y.).`, R`Solve $y'' - 5y' + 6y = 0$ with $y(0) = 2$, $y'(0) = 5$. Find $y(1)$ (3 s.f.).`], [["", Math.exp(2) + Math.exp(3)]], [R`HA: $m^2 - 5m + 6 = 0$.`, R`AE: $m^2 - 5m + 6 = 0$.`], [R`$m = 2, 3$: $y = Ae^{2x} + Be^{3x}$`, R`$A + B = 2$, $2A + 3B = 5 \Rightarrow A = B = 1$`, R`$y(1) = e^2 + e^3 = 27.5$`]),
          Q("q-fpd2-2", 3, [R`Datryswch $y'' + 4y' + 4y = 0$ gydag $y(0) = 1$, $y'(0) = 0$. Darganfyddwch $y(1)$ (3 ff.y.).`, R`Solve $y'' + 4y' + 4y = 0$ with $y(0) = 1$, $y'(0) = 0$. Find $y(1)$ (3 s.f.).`], [["", 3 * Math.exp(-2)]], [R`Gwreiddyn ailadroddus $m = -2$.`, R`Repeated root $m = -2$.`], [R`$y = (A + Bx)e^{-2x}$, $A = 1$`, R`$y' = Be^{-2x} - 2(A + Bx)e^{-2x}$: $0 = B - 2 \Rightarrow B = 2$`, R`$y(1) = 3e^{-2} = 0.406$`]),
          Q("q-fpd2-3", 3, [R`Datryswch $y'' + 9y = 0$ gydag $y(0) = 2$, $y'(0) = 3$. Darganfyddwch $y\left(\tfrac{\pi}{6}\right)$.`, R`Solve $y'' + 9y = 0$ with $y(0) = 2$, $y'(0) = 3$. Find $y\left(\tfrac{\pi}{6}\right)$.`], [["", 1, 0.001]], [R`$m = \pm 3i$.`, R`$m = \pm 3i$.`], [R`$y = A\cos 3x + B\sin 3x$; $A = 2$, $3B = 3 \Rightarrow B = 1$`, R`$y\left(\tfrac{\pi}{6}\right) = 2\cos\tfrac{\pi}{2} + \sin\tfrac{\pi}{2} = 1$`]),
          Q("q-fpd2-4", 1, [R`Darganfyddwch integryn penodol cysonyn ar gyfer $y'' - 3y' + 2y = 4$.`, R`Find a constant particular integral for $y'' - 3y' + 2y = 4$.`], [["", 2, 0.001]], [R`Rhowch $y = k$.`, R`Put $y = k$.`], [R`$0 - 0 + 2k = 4 \Rightarrow k = 2$`]),
          Q("q-fpd2-5", 2, [R`Darganfyddwch $\lambda$ fel bod $y = \lambda e^x$ yn integryn penodol ar gyfer $y'' + y = 2e^x$.`, R`Find $\lambda$ so that $y = \lambda e^x$ is a particular integral for $y'' + y = 2e^x$.`], [["$\\lambda$", 1, 0.001]], [R`Amnewidiwch.`, R`Substitute.`], [R`$\lambda e^x + \lambda e^x = 2e^x \Rightarrow \lambda = 1$`]),
          Q("q-fpd2-6", 3, [R`Mae $\dot{x} = 2x + y$ ac $\dot{y} = x + 2y$. Dangoswch fod $\ddot{x} - 4\dot{x} + 3x = 0$, a darganfyddwch wreiddiau'r hafaliad ategol.`, R`$\dot{x} = 2x + y$ and $\dot{y} = x + 2y$. Show that $\ddot{x} - 4\dot{x} + 3x = 0$, and find the roots of the auxiliary equation.`], [["lleiaf|smaller", 1, 0.001], ["mwyaf|larger", 3, 0.001]], [R`$y = \dot{x} - 2x$.`, R`$y = \dot{x} - 2x$.`], [R`$\ddot{x} = 2\dot{x} + \dot{y} = 2\dot{x} + x + 2(\dot{x} - 2x)$`, R`$\ddot{x} - 4\dot{x} + 3x = 0$; $m^2 - 4m + 3 = 0 \Rightarrow m = 1, 3$`])
        ],
        c: [
          [R`Hafaliad ategol`, R`Auxiliary equation`, R`$am^2 + bm + c = 0$ ar gyfer $ay'' + by' + cy = 0$.`, R`$am^2 + bm + c = 0$ for $ay'' + by' + cy = 0$.`],
          [R`Gwreiddiau real gwahanol`, R`Distinct real roots`, R`$y = Ae^{m_1x} + Be^{m_2x}$.`, R`$y = Ae^{m_1x} + Be^{m_2x}$.`],
          [R`Gwreiddyn ailadroddus`, R`Repeated root`, R`$y = (A + Bx)e^{mx}$.`, R`$y = (A + Bx)e^{mx}$.`],
          [R`Gwreiddiau cymhlyg`, R`Complex roots`, R`$p \pm qi$: $y = e^{px}(A\cos qx + B\sin qx)$.`, R`$p \pm qi$: $y = e^{px}(A\cos qx + B\sin qx)$.`],
          [R`Ffwythiant cyflenwol`, R`Complementary function`, R`Datrysiad yr hafaliad gyda'r ochr dde yn $0$.`, R`The solution of the equation with right side $0$.`],
          [R`Integryn penodol`, R`Particular integral`, R`Unrhyw ddatrysiad unigol o'r hafaliad llawn.`, R`Any single solution of the full equation.`],
          [R`Cynnig IP`, R`PI trial`, R`Yr un ffurf â $f(x)$ (polynomial, esbonyddol, $\cos$/$\sin$ gyda'i gilydd).`, R`The same form as $f(x)$ (polynomial, exponential, $\cos$/$\sin$ together).`],
          [R`Cynnig sy'n gwrthdaro`, R`Clashing trial`, R`Os yw'r cynnig yn y FfC, lluoswch ag $x$.`, R`If the trial is in the CF, multiply by $x$.`],
          [R`Datrysiad cyffredinol`, R`General solution`, R`FfC $+$ IP; dau gysonyn.`, R`CF $+$ PI; two constants.`],
          [R`Systemau cypledig`, R`Coupled systems`, R`Dileu un newidyn i gael un hafaliad trefn ail.`, R`Eliminate one variable to get one second-order equation.`]
        ]
      }
    ]
  });
})();
