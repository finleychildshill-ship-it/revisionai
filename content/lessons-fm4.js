// Further Maths A2 Unit 4 lessons (Further Pure B). Builds on Unit 1 and A level Maths.
// Every worked example is checked by /tmp/les_u4.py (sympy). Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const S2 = (a) => [a, a]; // identical steps in both languages (pure maths lines)
  const polar = (f, a, b, c) => ({ p: (t) => { const r = f(t); return [r * Math.cos(t), r * Math.sin(t)]; }, t: [a, b], c });

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= DE MOIVRE =======================
    "fp-demoivre": { parts: [
      P("Theorem de Moivre", "De Moivre's theorem",
        T(R`Yn Uned 1, gwelsoch fod lluosi rhifau cymhlyg yn **lluosi modwli ac yn adio argiau**. Lluoswch $z = \cos\theta + i\sin\theta$ gydag ef ei hun $n$ gwaith ac mae'r arg yn adio $n$ gwaith:
$$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$$
Dyma **theorem de Moivre**. Mae'n cael ei brofi drwy **anwythiad** ar gyfer $n \in \mathbb{Z}^+$ (gan ddefnyddio fformiwlâu adio $\cos(A + B)$ a $\sin(A + B)$), ac mae'n wir ar gyfer $n$ negatif hefyd.

**Defnydd:** i godi $x + iy$ i bŵer mawr, trowch i ffurf modwlws-arg yn gyntaf: $[r(\cos\theta + i\sin\theta)]^n = r^n(\cos n\theta + i\sin n\theta)$.`, R`In Unit 1, you saw that multiplying complex numbers **multiplies moduli and adds arguments**. Multiply $z = \cos\theta + i\sin\theta$ by itself $n$ times and the argument adds $n$ times:
$$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$$
This is **de Moivre's theorem**. It is proved by **induction** for $n \in \mathbb{Z}^+$ (using the addition formulae for $\cos(A + B)$ and $\sin(A + B)$), and it is true for negative $n$ too.

**Use:** to raise $x + iy$ to a large power, convert to modulus-argument form first: $[r(\cos\theta + i\sin\theta)]^n = r^n(\cos n\theta + i\sin n\theta)$.`),
        EX(R`Darganfyddwch $(1 + \sqrt{3}i)^5$ yn y ffurf $a + bi$.`, R`Find $(1 + \sqrt{3}i)^5$ in the form $a + bi$.`,
          [R`$|z| = 2$, $\arg z = \tfrac{\pi}{3}$`, R`$z^5 = 32\left(\cos\tfrac{5\pi}{3} + i\sin\tfrac{5\pi}{3}\right)$`, R`$= 32\left(\tfrac{1}{2} - \tfrac{\sqrt{3}}{2}i\right) = 16 - 16\sqrt{3}i$`],
          [R`$|z| = 2$, $\arg z = \tfrac{\pi}{3}$`, R`$z^5 = 32\left(\cos\tfrac{5\pi}{3} + i\sin\tfrac{5\pi}{3}\right)$`, R`$= 32\left(\tfrac{1}{2} - \tfrac{\sqrt{3}}{2}i\right) = 16 - 16\sqrt{3}i$`]),
        MC(R`Beth yw $(\cos\theta + i\sin\theta)^{-2}$?`, R`What is $(\cos\theta + i\sin\theta)^{-2}$?`, [[R`$\cos 2\theta - i\sin 2\theta$`, R`$\cos 2\theta - i\sin 2\theta$`], [R`$\cos 2\theta + i\sin 2\theta$`, R`$\cos 2\theta + i\sin 2\theta$`], [R`$-\cos 2\theta - i\sin 2\theta$`, R`$-\cos 2\theta - i\sin 2\theta$`]],
          [R`$\cos(-2\theta) = \cos 2\theta$, $\sin(-2\theta) = -\sin 2\theta$.`, R`$\cos(-2\theta) = \cos 2\theta$, $\sin(-2\theta) = -\sin 2\theta$.`])),
      P("Onglau lluosog", "Multiple angles",
        T(R`Ysgrifennwch $c = \cos\theta$, $s = \sin\theta$. Yna $\cos n\theta + i\sin n\theta = (c + is)^n$. **Ehangwch yn binomial**, yna hafalwch:
- **rhannau real** i gael $\cos n\theta$;
- **rhannau dychmygol** i gael $\sin n\theta$.

Defnyddiwch $s^2 = 1 - c^2$ (neu $c^2 = 1 - s^2$) i gael y cyfan yn nhermau un ffwythiant. Mae $\tan n\theta = \dfrac{\sin n\theta}{\cos n\theta}$, wedi'i rannu drwodd gan $c^n$.`, R`Write $c = \cos\theta$, $s = \sin\theta$. Then $\cos n\theta + i\sin n\theta = (c + is)^n$. **Expand binomially**, then equate:
- **real parts** to get $\cos n\theta$;
- **imaginary parts** to get $\sin n\theta$.

Use $s^2 = 1 - c^2$ (or $c^2 = 1 - s^2$) to get everything in terms of one function. $\tan n\theta = \dfrac{\sin n\theta}{\cos n\theta}$, divided through by $c^n$.`),
        EX(R`Mynegwch $\sin 3\theta$ yn nhermau $\sin\theta$.`, R`Express $\sin 3\theta$ in terms of $\sin\theta$.`,
          [R`$(c + is)^3 = c^3 + 3ic^2s - 3cs^2 - is^3$`, R`$\sin 3\theta = \text{Im} = 3c^2s - s^3$`, R`$= 3(1 - s^2)s - s^3 = 3s - 4s^3$`],
          [R`$(c + is)^3 = c^3 + 3ic^2s - 3cs^2 - is^3$`, R`$\sin 3\theta = \text{Im} = 3c^2s - s^3$`, R`$= 3(1 - s^2)s - s^3 = 3s - 4s^3$`]),
        MC(R`Wrth ddarganfod $\cos 4\theta$, pa ran o $(c + is)^4$ ydych chi'n ei chymryd?`, R`When finding $\cos 4\theta$, which part of $(c + is)^4$ do you take?`, [["Y rhan real", "The real part"], ["Y rhan ddychmygol", "The imaginary part"], ["Y modwlws", "The modulus"]], [R`$\cos 4\theta = \text{Re}(c + is)^4$.`, R`$\cos 4\theta = \text{Re}(c + is)^4$.`])),
      P("Pwerau o $\\cos$ a $\\sin$", "Powers of $\\cos$ and $\\sin$",
        T(R`Y cyfeiriad arall: mynegi $\cos^n\theta$ fel swm o $\cos k\theta$ (defnyddiol ar gyfer **integru**). Gyda $z = \cos\theta + i\sin\theta$:
$$z + \frac{1}{z} = 2\cos\theta, \qquad z^n + \frac{1}{z^n} = 2\cos n\theta$$
$$z - \frac{1}{z} = 2i\sin\theta, \qquad z^n - \frac{1}{z^n} = 2i\sin n\theta$$
Ehangwch $\left(z + \tfrac{1}{z}\right)^n$, parwch y termau $z^k$ a $z^{-k}$, a throwch nhw'n ôl yn $\cos k\theta$.`, R`The other direction: write $\cos^n\theta$ as a sum of $\cos k\theta$ (useful for **integration**). With $z = \cos\theta + i\sin\theta$:
$$z + \frac{1}{z} = 2\cos\theta, \qquad z^n + \frac{1}{z^n} = 2\cos n\theta$$
$$z - \frac{1}{z} = 2i\sin\theta, \qquad z^n - \frac{1}{z^n} = 2i\sin n\theta$$
Expand $\left(z + \tfrac{1}{z}\right)^n$, pair the $z^k$ and $z^{-k}$ terms, and turn them back into $\cos k\theta$.`),
        EX(R`Dangoswch fod $\cos^4\theta = \tfrac{1}{8}(\cos 4\theta + 4\cos 2\theta + 3)$ a gwerthuswch $\displaystyle\int_0^{\pi/2}\cos^4\theta\,d\theta$.`, R`Show that $\cos^4\theta = \tfrac{1}{8}(\cos 4\theta + 4\cos 2\theta + 3)$ and evaluate $\displaystyle\int_0^{\pi/2}\cos^4\theta\,d\theta$.`,
          [R`$(2\cos\theta)^4 = \left(z + \tfrac{1}{z}\right)^4 = \left(z^4 + \tfrac{1}{z^4}\right) + 4\left(z^2 + \tfrac{1}{z^2}\right) + 6$`, R`$16\cos^4\theta = 2\cos 4\theta + 8\cos 2\theta + 6$ ✓`, R`$\displaystyle\int_0^{\pi/2} = \tfrac{1}{8}\left[\tfrac{\sin 4\theta}{4} + 2\sin 2\theta + 3\theta\right]_0^{\pi/2} = \tfrac{3\pi}{16}$`],
          [R`$(2\cos\theta)^4 = \left(z + \tfrac{1}{z}\right)^4 = \left(z^4 + \tfrac{1}{z^4}\right) + 4\left(z^2 + \tfrac{1}{z^2}\right) + 6$`, R`$16\cos^4\theta = 2\cos 4\theta + 8\cos 2\theta + 6$ ✓`, R`$\displaystyle\int_0^{\pi/2} = \tfrac{1}{8}\left[\tfrac{\sin 4\theta}{4} + 2\sin 2\theta + 3\theta\right]_0^{\pi/2} = \tfrac{3\pi}{16}$`]),
        MC(R`Beth yw $z^3 - \dfrac{1}{z^3}$ os yw $z = \cos\theta + i\sin\theta$?`, R`What is $z^3 - \dfrac{1}{z^3}$ if $z = \cos\theta + i\sin\theta$?`, [[R`$2i\sin 3\theta$`, R`$2i\sin 3\theta$`], [R`$2\cos 3\theta$`, R`$2\cos 3\theta$`], [R`$2\sin 3\theta$`, R`$2\sin 3\theta$`]], [R`Mae'r rhannau real yn canslo.`, R`The real parts cancel.`]))
    ] },

    // ======================= EXPONENTIAL FORM AND ROOTS =======================
    "fp-nroots": { parts: [
      P("Ffurf esbonyddol", "Exponential form",
        T(R`Mae **fformiwla Euler** yn cysylltu esbonyddion a thrigonometreg:
$$e^{i\theta} = \cos\theta + i\sin\theta$$
(cymharwch gyfresi Maclaurin $e^x$, $\cos x$ a $\sin x$). Felly gellir ysgrifennu unrhyw rif cymhlyg fel $z = re^{i\theta}$. Mae'r rheolau indecs arferol yn gweithio:
$$r_1e^{i\theta_1} \times r_2e^{i\theta_2} = r_1r_2e^{i(\theta_1 + \theta_2)}, \qquad (re^{i\theta})^n = r^ne^{in\theta}$$
sef theorem de Moivre mewn llinell. Achos arbennig enwog: $e^{i\pi} + 1 = 0$.`, R`**Euler's formula** links exponentials and trigonometry:
$$e^{i\theta} = \cos\theta + i\sin\theta$$
(compare the Maclaurin series of $e^x$, $\cos x$ and $\sin x$). So any complex number can be written as $z = re^{i\theta}$. The usual index rules work:
$$r_1e^{i\theta_1} \times r_2e^{i\theta_2} = r_1r_2e^{i(\theta_1 + \theta_2)}, \qquad (re^{i\theta})^n = r^ne^{in\theta}$$
which is de Moivre's theorem in one line. A famous special case: $e^{i\pi} + 1 = 0$.`),
        EX(R`Cyfrifwch $2e^{i\pi/6} \times 3e^{i\pi/3}$ yn y ffurf $a + bi$.`, R`Work out $2e^{i\pi/6} \times 3e^{i\pi/3}$ in the form $a + bi$.`,
          [R`$6e^{i(\pi/6 + \pi/3)} = 6e^{i\pi/2}$`, R`$= 6\left(\cos\tfrac{\pi}{2} + i\sin\tfrac{\pi}{2}\right) = 6i$`], [R`$6e^{i(\pi/6 + \pi/3)} = 6e^{i\pi/2}$`, R`$= 6\left(\cos\tfrac{\pi}{2} + i\sin\tfrac{\pi}{2}\right) = 6i$`]),
        MC(R`Beth yw $e^{i\pi}$?`, R`What is $e^{i\pi}$?`, [[R`$-1$`, R`$-1$`], [R`$1$`, R`$1$`], [R`$i$`, R`$i$`]], [R`$\cos\pi + i\sin\pi = -1$.`, R`$\cos\pi + i\sin\pi = -1$.`])),
      P("Gwreiddiau rhif cymhlyg", "Roots of a complex number",
        T(R`I ddatrys $z^n = w$, ysgrifennwch $w$ yn ffurf esbonyddol **gyda'r holl argiau posibl**: $w = Re^{i(\phi + 2k\pi)}$. Yna:
$$z = R^{1/n}e^{i(\phi + 2k\pi)/n}, \qquad k = 0, 1, \ldots, n - 1$$
Mae **$n$ gwreiddyn** gwahanol (ar ôl $n$, maen nhw'n ailadrodd). Mae ganddynt i gyd yr un modwlws $R^{1/n}$ ac maen nhw'n $\dfrac{2\pi}{n}$ ar wahân: **fertigau polygon rheolaidd**.`, R`To solve $z^n = w$, write $w$ in exponential form **with all possible arguments**: $w = Re^{i(\phi + 2k\pi)}$. Then:
$$z = R^{1/n}e^{i(\phi + 2k\pi)/n}, \qquad k = 0, 1, \ldots, n - 1$$
There are **$n$ distinct roots** (after $n$ they repeat). They all have the same modulus $R^{1/n}$ and are $\dfrac{2\pi}{n}$ apart: **the vertices of a regular polygon**.`),
        EX(R`Datryswch $z^3 = 8i$.`, R`Solve $z^3 = 8i$.`,
          [R`$8i = 8e^{i(\pi/2 + 2k\pi)}$`, R`$z = 2e^{i(\pi/6 + 2k\pi/3)}$, $k = 0, 1, 2$`, R`$2e^{i\pi/6} = \sqrt{3} + i$, $2e^{5i\pi/6} = -\sqrt{3} + i$, $2e^{3i\pi/2} = -2i$`],
          [R`$8i = 8e^{i(\pi/2 + 2k\pi)}$`, R`$z = 2e^{i(\pi/6 + 2k\pi/3)}$, $k = 0, 1, 2$`, R`$2e^{i\pi/6} = \sqrt{3} + i$, $2e^{5i\pi/6} = -\sqrt{3} + i$, $2e^{3i\pi/2} = -2i$`],
          AX({ x: [-3, 3], y: [-2.8, 2.5], xt: 1, yt: 1, equal: 1, xl: "Re", yl: "Im", par: [{ p: (t) => [2 * Math.cos(t), 2 * Math.sin(t)], t: [0, 2 * Math.PI], c: 3, dash: 1 }], polys: [[[[Math.sqrt(3), 1], [-Math.sqrt(3), 1], [0, -2]], 0, 0.2]], pts: [[Math.sqrt(3), 1, "√3 + i", 0], [-Math.sqrt(3), 1, "−√3 + i", 0], [0, -2, "−2i", 0]], cap: [R`Mae'r tri gwreiddyn yn ffurfio triongl hafalochrog ar gylch radiws $2$.`, R`The three roots form an equilateral triangle on a circle of radius $2$.`] })),
        MC(R`Sawl gwreiddyn gwahanol sydd gan $z^6 = 1 + i$?`, R`How many distinct roots does $z^6 = 1 + i$ have?`, [[R`$6$`, R`$6$`], [R`$1$`, R`$1$`], [R`$2$`, R`$2$`]], [R`$n$ gwreiddyn ar gyfer $z^n = w$.`, R`$n$ roots for $z^n = w$.`])),
      P("Gwreiddiau undod", "Roots of unity",
        T(R`Datrysiadau $z^n = 1$ yw $1, \omega, \omega^2, \ldots, \omega^{n-1}$ gyda $\omega = e^{2\pi i/n}$.
- Eu **swm yw $0$** (ar gyfer $n \ge 2$): cyfernod $z^{n-1}$ yn $z^n - 1$ yw $0$. Yn geometrig, mae'r fertigau'n cydbwyso o amgylch $O$.
- **Gwreiddiau ciwb undod:** $1 + \omega + \omega^2 = 0$, $\omega^3 = 1$, $\omega^* = \omega^2$.
- Mae gwreiddiau $z^n = w$ yn hafal i **un gwreiddyn** wedi'i luosi â phob gwreiddyn undod: $z_k = z_0\omega^k$.`, R`The solutions of $z^n = 1$ are $1, \omega, \omega^2, \ldots, \omega^{n-1}$ with $\omega = e^{2\pi i/n}$.
- Their **sum is $0$** (for $n \ge 2$): the coefficient of $z^{n-1}$ in $z^n - 1$ is $0$. Geometrically, the vertices balance about $O$.
- **Cube roots of unity:** $1 + \omega + \omega^2 = 0$, $\omega^3 = 1$, $\omega^* = \omega^2$.
- The roots of $z^n = w$ equal **one root** multiplied by each root of unity: $z_k = z_0\omega^k$.`),
        EX(R`Mae $\omega$ yn wreiddyn ciwb anreal undod. Symleiddiwch $(1 + \omega^2)^3$.`, R`$\omega$ is a non-real cube root of unity. Simplify $(1 + \omega^2)^3$.`,
          [R`$1 + \omega + \omega^2 = 0 \Rightarrow 1 + \omega^2 = -\omega$`, R`$(-\omega)^3 = -\omega^3 = -1$`], [R`$1 + \omega + \omega^2 = 0 \Rightarrow 1 + \omega^2 = -\omega$`, R`$(-\omega)^3 = -\omega^3 = -1$`]),
        MC(R`Beth yw $\omega^{10}$ os yw $\omega = e^{2\pi i/3}$?`, R`What is $\omega^{10}$ if $\omega = e^{2\pi i/3}$?`, [[R`$\omega$`, R`$\omega$`], [R`$1$`, R`$1$`], [R`$\omega^2$`, R`$\omega^2$`]], [R`$\omega^{10} = (\omega^3)^3\omega = \omega$.`, R`$\omega^{10} = (\omega^3)^3\omega = \omega$.`]))
    ] },

    // ======================= TRIG EQUATIONS =======================
    "fp-trig": { parts: [
      P("Datrysiadau cyffredinol", "General solutions",
        T(R`Mewn Mathemateg Safon Uwch, roeddech chi'n darganfod datrysiadau mewn amrediad. Mae **datrysiad cyffredinol** yn rhoi **pob** datrysiad gydag $n \in \mathbb{Z}$:
- $\cos x = \cos\alpha \Rightarrow x = 2n\pi \pm \alpha$
- $\sin x = \sin\alpha \Rightarrow x = n\pi + (-1)^n\alpha$
- $\tan x = \tan\alpha \Rightarrow x = n\pi + \alpha$

Ar gyfer $\cos kx = \ldots$, datryswch ar gyfer $kx$ yn gyntaf, **yna** rhannwch â $k$ (mae'r cyfnod yn mynd yn $\tfrac{2\pi}{k}$).`, R`In A level Maths, you found solutions in a range. A **general solution** gives **every** solution with $n \in \mathbb{Z}$:
- $\cos x = \cos\alpha \Rightarrow x = 2n\pi \pm \alpha$
- $\sin x = \sin\alpha \Rightarrow x = n\pi + (-1)^n\alpha$
- $\tan x = \tan\alpha \Rightarrow x = n\pi + \alpha$

For $\cos kx = \ldots$, solve for $kx$ first, **then** divide by $k$ (the period becomes $\tfrac{2\pi}{k}$).`),
        EX(R`Darganfyddwch ddatrysiad cyffredinol $\cos 2x = -\tfrac{1}{2}$.`, R`Find the general solution of $\cos 2x = -\tfrac{1}{2}$.`,
          [R`$\alpha = \cos^{-1}\left(-\tfrac{1}{2}\right) = \tfrac{2\pi}{3}$`, R`$2x = 2n\pi \pm \tfrac{2\pi}{3}$`, R`$x = n\pi \pm \tfrac{\pi}{3}$`], [R`$\alpha = \cos^{-1}\left(-\tfrac{1}{2}\right) = \tfrac{2\pi}{3}$`, R`$2x = 2n\pi \pm \tfrac{2\pi}{3}$`, R`$x = n\pi \pm \tfrac{\pi}{3}$`]),
        MC(R`Beth yw datrysiad cyffredinol $\sin x = 1$?`, R`What is the general solution of $\sin x = 1$?`, [[R`$x = 2n\pi + \tfrac{\pi}{2}$`, R`$x = 2n\pi + \tfrac{\pi}{2}$`], [R`$x = n\pi + \tfrac{\pi}{2}$`, R`$x = n\pi + \tfrac{\pi}{2}$`], [R`$x = 2n\pi \pm \tfrac{\pi}{2}$`, R`$x = 2n\pi \pm \tfrac{\pi}{2}$`]], [R`Mae $n\pi + (-1)^n\tfrac{\pi}{2}$ yn rhoi $\tfrac{\pi}{2}, \tfrac{\pi}{2}, \tfrac{5\pi}{2}, \ldots$: dim ond $2n\pi + \tfrac{\pi}{2}$.`, R`$n\pi + (-1)^n\tfrac{\pi}{2}$ gives $\tfrac{\pi}{2}, \tfrac{\pi}{2}, \tfrac{5\pi}{2}, \ldots$: only $2n\pi + \tfrac{\pi}{2}$.`])),
      P("Fformiwlâu ffactor", "Factor formulae",
        T(R`Mae'r **fformiwlâu ffactor** yn troi swm yn lluoswm (sy'n hawdd ei ddatrys gan fod rhaid i un ffactor fod yn $0$):
$$\sin A + \sin B = 2\sin\tfrac{A + B}{2}\cos\tfrac{A - B}{2}, \qquad \sin A - \sin B = 2\cos\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$$
$$\cos A + \cos B = 2\cos\tfrac{A + B}{2}\cos\tfrac{A - B}{2}, \qquad \cos A - \cos B = -2\sin\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$$
Maen nhw'n dod o adio/tynnu'r fformiwlâu adio. Mae'r arwydd minws yn yr un olaf yn gamgymeriad cyffredin.`, R`The **factor formulae** turn a sum into a product (which is easy to solve, since one factor must be $0$):
$$\sin A + \sin B = 2\sin\tfrac{A + B}{2}\cos\tfrac{A - B}{2}, \qquad \sin A - \sin B = 2\cos\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$$
$$\cos A + \cos B = 2\cos\tfrac{A + B}{2}\cos\tfrac{A - B}{2}, \qquad \cos A - \cos B = -2\sin\tfrac{A + B}{2}\sin\tfrac{A - B}{2}$$
They come from adding/subtracting the addition formulae. The minus sign in the last one is a common slip.`),
        EX(R`Datryswch $\cos 3x + \cos x = 0$ ar gyfer $0 \le x \le \pi$.`, R`Solve $\cos 3x + \cos x = 0$ for $0 \le x \le \pi$.`,
          [R`$2\cos 2x\cos x = 0$`, R`$\cos 2x = 0$: $2x = \tfrac{\pi}{2}, \tfrac{3\pi}{2} \Rightarrow x = \tfrac{\pi}{4}, \tfrac{3\pi}{4}$`, R`$\cos x = 0$: $x = \tfrac{\pi}{2}$`, R`$x = \tfrac{\pi}{4}, \tfrac{\pi}{2}, \tfrac{3\pi}{4}$`],
          [R`$2\cos 2x\cos x = 0$`, R`$\cos 2x = 0$: $2x = \tfrac{\pi}{2}, \tfrac{3\pi}{2} \Rightarrow x = \tfrac{\pi}{4}, \tfrac{3\pi}{4}$`, R`$\cos x = 0$: $x = \tfrac{\pi}{2}$`, R`$x = \tfrac{\pi}{4}, \tfrac{\pi}{2}, \tfrac{3\pi}{4}$`]),
        MC(R`Beth yw $\cos 5x - \cos x$?`, R`What is $\cos 5x - \cos x$?`, [[R`$-2\sin 3x\sin 2x$`, R`$-2\sin 3x\sin 2x$`], [R`$2\sin 3x\sin 2x$`, R`$2\sin 3x\sin 2x$`], [R`$-2\cos 3x\cos 2x$`, R`$-2\cos 3x\cos 2x$`]], [R`$\tfrac{A + B}{2} = 3x$, $\tfrac{A - B}{2} = 2x$, gyda minws.`, R`$\tfrac{A + B}{2} = 3x$, $\tfrac{A - B}{2} = 2x$, with a minus.`])),
      P("Yr amnewidiad $t$", "The $t$-substitution",
        T(R`Gyda $t = \tan\tfrac{x}{2}$, mae fformiwlâu ongl ddwbl yn rhoi:
$$\sin x = \frac{2t}{1 + t^2}, \qquad \cos x = \frac{1 - t^2}{1 + t^2}, \qquad \tan x = \frac{2t}{1 - t^2}$$
Mae hyn yn troi $a\sin x + b\cos x = c$ yn **gwadratig yn $t$**.

**Gofal:** pan $x = \pi$, mae $\tan\tfrac{\pi}{2}$ yn anfeidraidd, felly gall datrysiad $x = \pi$ gael ei **golli**. Gwiriwch ef bob tro.`, R`With $t = \tan\tfrac{x}{2}$, the double-angle formulae give:
$$\sin x = \frac{2t}{1 + t^2}, \qquad \cos x = \frac{1 - t^2}{1 + t^2}, \qquad \tan x = \frac{2t}{1 - t^2}$$
This turns $a\sin x + b\cos x = c$ into a **quadratic in $t$**.

**Careful:** when $x = \pi$, $\tan\tfrac{\pi}{2}$ is infinite, so a solution $x = \pi$ can be **lost**. Always check it.`),
        EX(R`Datryswch $2\sin x - \cos x = 1$ ar gyfer $0 < x < 2\pi$ (3 ff.y.).`, R`Solve $2\sin x - \cos x = 1$ for $0 < x < 2\pi$ (3 s.f.).`,
          [R`$\dfrac{4t}{1 + t^2} - \dfrac{1 - t^2}{1 + t^2} = 1 \Rightarrow 4t - 1 + t^2 = 1 + t^2$`, R`$4t = 2 \Rightarrow t = \tfrac{1}{2} \Rightarrow x = 2\tan^{-1}\tfrac{1}{2} = 0.927$`, R`Gwirio $x = \pi$: $2(0) - (-1) = 1$ ✓, felly mae $x = \pi$ hefyd yn ddatrysiad!`],
          [R`$\dfrac{4t}{1 + t^2} - \dfrac{1 - t^2}{1 + t^2} = 1 \Rightarrow 4t - 1 + t^2 = 1 + t^2$`, R`$4t = 2 \Rightarrow t = \tfrac{1}{2} \Rightarrow x = 2\tan^{-1}\tfrac{1}{2} = 0.927$`, R`Check $x = \pi$: $2(0) - (-1) = 1$ ✓, so $x = \pi$ is also a solution!`]),
        MC(R`Pam mae angen gwirio $x = \pi$ ar wahân?`, R`Why do you need to check $x = \pi$ separately?`, [["Nid yw $t = \\tan\\tfrac{x}{2}$ wedi'i ddiffinio yno", "$t = \\tan\\tfrac{x}{2}$ isn't defined there"], ["Mae $\\sin\\pi = 1$", "$\\sin\\pi = 1$"], ["Mae'r cwadratig bob amser yn colli un gwreiddyn", "The quadratic always loses a root"]], [R`$\tan\tfrac{\pi}{2}$ yn anfeidraidd.`, R`$\tan\tfrac{\pi}{2}$ is infinite.`]))
    ] },

    // ======================= 3x3 MATRICES =======================
    "fp-mat3": { parts: [
      P("Penderfynyddion $3 \\times 3$", "$3 \\times 3$ determinants",
        T(R`Ehangwch ar hyd y rhes gyntaf, gan ddefnyddio **lleiafion** $2 \times 2$ a'r patrwm arwyddion $+ - +$:
$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = a\begin{vmatrix} e & f \\ h & i \end{vmatrix} - b\begin{vmatrix} d & f \\ g & i \end{vmatrix} + c\begin{vmatrix} d & e \\ g & h \end{vmatrix}$$
Gallwch ehangu ar hyd **unrhyw** res neu golofn (dewiswch un gyda sero). $|\det\mathbf{M}|$ yw'r **ffactor graddfa cyfaint**; mae $\det\mathbf{M} < 0$ yn golygu bod y gyfeiriadaeth wedi'i gwrthdroi; mae $\det = 0$ yn gwasgu gofod i blân neu linell.`, R`Expand along the first row, using $2 \times 2$ **minors** and the sign pattern $+ - +$:
$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = a\begin{vmatrix} e & f \\ h & i \end{vmatrix} - b\begin{vmatrix} d & f \\ g & i \end{vmatrix} + c\begin{vmatrix} d & e \\ g & h \end{vmatrix}$$
You can expand along **any** row or column (choose one with zeros). $|\det\mathbf{M}|$ is the **volume scale factor**; $\det\mathbf{M} < 0$ means the orientation is reversed; $\det = 0$ squashes space onto a plane or line.`),
        EX(R`Darganfyddwch $\det\begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$.`, R`Find $\det\begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$.`,
          [R`$2(6 - 1) - 1(2 - 0) + 0 = 10 - 2 = 8$`], [R`$2(6 - 1) - 1(2 - 0) + 0 = 10 - 2 = 8$`]),
        MC(R`Mae dwy res matrics $3 \times 3$ yn union yr un fath. Beth yw'r penderfynydd?`, R`Two rows of a $3 \times 3$ matrix are identical. What is the determinant?`, [[R`$0$`, R`$0$`], [R`$1$`, R`$1$`], [R`Mae'n dibynnu ar yr elfennau`, R`It depends on the entries`]], [R`Mae cyfnewid y rhesi'n newid yr arwydd ond yn gadael y matrics yr un fath, felly $\det = -\det$.`, R`Swapping the rows changes the sign but leaves the matrix the same, so $\det = -\det$.`])),
      P("Y gwrthdro $3 \\times 3$", "The $3 \\times 3$ inverse",
        T(R`1. Darganfyddwch **matrics y lleiafion** (penderfynydd $2 \times 2$ ar gyfer pob elfen).
2. Rhowch yr arwyddion $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$ i gael y **cyfactorau**.
3. **Trawsddodwch** i gael yr **adjwgad**.
4. $\mathbf{M}^{-1} = \dfrac{1}{\det\mathbf{M}}\text{adj}(\mathbf{M})$.

Gwiriwch drwy luosi: $\mathbf{MM}^{-1} = \mathbf{I}$. Fel gyda $2 \times 2$: $(\mathbf{AB})^{-1} = \mathbf{B}^{-1}\mathbf{A}^{-1}$.`, R`1. Find the **matrix of minors** (a $2 \times 2$ determinant for each entry).
2. Apply the signs $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$ to get the **cofactors**.
3. **Transpose** to get the **adjugate**.
4. $\mathbf{M}^{-1} = \dfrac{1}{\det\mathbf{M}}\text{adj}(\mathbf{M})$.

Check by multiplying: $\mathbf{MM}^{-1} = \mathbf{I}$. As with $2 \times 2$: $(\mathbf{AB})^{-1} = \mathbf{B}^{-1}\mathbf{A}^{-1}$.`),
        EX(R`Darganfyddwch wrthdro $\mathbf{M} = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$.`, R`Find the inverse of $\mathbf{M} = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$.`,
          [R`Lleiafion: $\begin{pmatrix} 5 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 5 \end{pmatrix}$`, R`Cyfactorau (ac adjwgad, gan fod $\mathbf{M}$ yn gymesur): $\begin{pmatrix} 5 & -2 & 1 \\ -2 & 4 & -2 \\ 1 & -2 & 5 \end{pmatrix}$`, R`$\mathbf{M}^{-1} = \tfrac{1}{8}\begin{pmatrix} 5 & -2 & 1 \\ -2 & 4 & -2 \\ 1 & -2 & 5 \end{pmatrix}$`],
          [R`Minors: $\begin{pmatrix} 5 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 5 \end{pmatrix}$`, R`Cofactors (and adjugate, since $\mathbf{M}$ is symmetric): $\begin{pmatrix} 5 & -2 & 1 \\ -2 & 4 & -2 \\ 1 & -2 & 5 \end{pmatrix}$`, R`$\mathbf{M}^{-1} = \tfrac{1}{8}\begin{pmatrix} 5 & -2 & 1 \\ -2 & 4 & -2 \\ 1 & -2 & 5 \end{pmatrix}$`]),
        MC(R`Pa gam sy'n hawdd ei anghofio?`, R`Which step is easy to forget?`, [["Trawsddodi matrics y cyfactorau", "Transposing the matrix of cofactors"], ["Cyfrifo'r penderfynydd", "Working out the determinant"], ["Lluosi â $\\mathbf{I}$", "Multiplying by $\\mathbf{I}$"]], [R`Heb drawsddodi, mae'r ateb yn anghywir (oni bai bod y matrics yn gymesur).`, R`Without transposing, the answer is wrong (unless the matrix is symmetric).`])),
      P("Systemau o hafaliadau", "Systems of equations",
        T(R`Mae tri hafaliad llinol mewn $x, y, z$ yn dri **phlân**. Ysgrifennwch fel $\mathbf{M}\mathbf{x} = \mathbf{b}$.
- $\det\mathbf{M} \ne 0$: **datrysiad unigryw** $\mathbf{x} = \mathbf{M}^{-1}\mathbf{b}$: y planau'n cwrdd mewn **pwynt**.
- $\det\mathbf{M} = 0$: defnyddiwch **ddileu rhesi** (ffurf echelon). Os cewch $0 = 0$: **cyson**, nifer anfeidraidd o ddatrysiadau (**ysgub**, neu'r un plân). Os cewch $0 = k \ne 0$: **anghyson**: **prism** triongl, neu o leiaf dau blân paralel.`, R`Three linear equations in $x, y, z$ are three **planes**. Write them as $\mathbf{M}\mathbf{x} = \mathbf{b}$.
- $\det\mathbf{M} \ne 0$: a **unique solution** $\mathbf{x} = \mathbf{M}^{-1}\mathbf{b}$: the planes meet at a **point**.
- $\det\mathbf{M} = 0$: use **row elimination** (echelon form). If you get $0 = 0$: **consistent**, infinitely many solutions (a **sheaf**, or the same plane). If you get $0 = k \ne 0$: **inconsistent**: a triangular **prism**, or at least two parallel planes.`),
        EX(R`Ystyriwch $x + y + z = 1$, $x + 2y + 3z = 2$, $2x + 3y + 4z = k$. Darganfyddwch y gwerth o $k$ sy'n gwneud y system yn gyson, a disgrifiwch y geometreg.`, R`Consider $x + y + z = 1$, $x + 2y + 3z = 2$, $2x + 3y + 4z = k$. Find the value of $k$ that makes the system consistent, and describe the geometry.`,
          [R`$\det = 1(8 - 9) - 1(4 - 6) + 1(3 - 4) = 0$`, R`Rhes 3 $-$ rhes 1 $-$ rhes 2: $0 = k - 3$`, R`$k = 3$: cyson, ysgub (llinell gyffredin). $k \ne 3$: anghyson; nid oes dau blân paralel, felly prism`],
          [R`$\det = 1(8 - 9) - 1(4 - 6) + 1(3 - 4) = 0$`, R`Row 3 $-$ row 1 $-$ row 2: $0 = k - 3$`, R`$k = 3$: consistent, a sheaf (common line). $k \ne 3$: inconsistent; no two planes are parallel, so a prism`]),
        MC(R`Mae $\det\mathbf{M} \ne 0$. Faint o ddatrysiadau sydd gan $\mathbf{M}\mathbf{x} = \mathbf{b}$?`, R`$\det\mathbf{M} \ne 0$. How many solutions does $\mathbf{M}\mathbf{x} = \mathbf{b}$ have?`, [["Yn union un", "Exactly one"], ["Dim", "None"], ["Anfeidraidd", "Infinitely many"]], [R`$\mathbf{x} = \mathbf{M}^{-1}\mathbf{b}$.`, R`$\mathbf{x} = \mathbf{M}^{-1}\mathbf{b}$.`]))
    ] },

    // ======================= MACLAURIN =======================
    "fp-maclaurin": { parts: [
      P("Cyfres Maclaurin", "The Maclaurin series",
        T(R`Mae **cyfres Maclaurin** yn ysgrifennu ffwythiant fel polynomial anfeidraidd sy'n cyfateb i'r ffwythiant a'i holl ddeilliadau yn $x = 0$:
$$f(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \frac{f'''(0)}{3!}x^3 + \cdots$$
**Dull:** differwch dro ar ôl tro, rhowch $x = 0$, a rhannwch â $r!$.

Mae'r gyfres yn ddilys mewn amrediad cydgyfeirio yn unig: $e^x$, $\sin x$, $\cos x$ ar gyfer pob $x$; $\ln(1 + x)$ ar gyfer $-1 < x \le 1$.`, R`A **Maclaurin series** writes a function as an infinite polynomial that matches the function and all its derivatives at $x = 0$:
$$f(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \frac{f'''(0)}{3!}x^3 + \cdots$$
**Method:** differentiate repeatedly, put $x = 0$, and divide by $r!$.

The series is only valid in its range of convergence: $e^x$, $\sin x$, $\cos x$ for all $x$; $\ln(1 + x)$ for $-1 < x \le 1$.`,
          { g: AX({ x: [-4, 4], y: [-2, 2], xt: 1, yt: 1, fns: [{ f: Math.sin, c: 0 }, { f: (x) => x, c: 3, dash: 1 }, { f: (x) => x - x ** 3 / 6, c: 1, dash: 1 }, { f: (x) => x - x ** 3 / 6 + x ** 5 / 120, c: 2 }], txt: [[2.2, 1.4, "x − x³/6 + x⁵/120", 2, "start"]], cap: [R`$\sin x$ (glas) a'i bolynomialau Maclaurin: mae mwy o dermau'n cyfateb dros amrediad ehangach.`, R`$\sin x$ (blue) and its Maclaurin polynomials: more terms match over a wider range.`] }) }),
        EX(R`Darganfyddwch gyfres Maclaurin $\sin x$ hyd at $x^5$.`, R`Find the Maclaurin series of $\sin x$ up to $x^5$.`,
          [R`$f = \sin x$, $f' = \cos x$, $f'' = -\sin x$, $f''' = -\cos x$, $f^{(4)} = \sin x$, $f^{(5)} = \cos x$`, R`Yn $x = 0$: $0, 1, 0, -1, 0, 1$`, R`$\sin x = x - \dfrac{x^3}{6} + \dfrac{x^5}{120} - \cdots$`],
          [R`$f = \sin x$, $f' = \cos x$, $f'' = -\sin x$, $f''' = -\cos x$, $f^{(4)} = \sin x$, $f^{(5)} = \cos x$`, R`At $x = 0$: $0, 1, 0, -1, 0, 1$`, R`$\sin x = x - \dfrac{x^3}{6} + \dfrac{x^5}{120} - \cdots$`]),
        MC(R`Pam nad oes gan $\ln x$ gyfres Maclaurin?`, R`Why doesn't $\ln x$ have a Maclaurin series?`, [["Nid yw wedi'i ddiffinio yn $x = 0$", "It isn't defined at $x = 0$"], ["Nid yw'n bosibl ei differu", "It can't be differentiated"], ["Mae ei holl ddeilliadau'n $0$", "All its derivatives are $0$"]], [R`Defnyddiwch $\ln(1 + x)$ yn lle hynny.`, R`Use $\ln(1 + x)$ instead.`])),
      P("Cyfresi safonol a brasamcanion", "Standard series and approximations",
        T(R`Dysgwch y rhain (maen nhw yn y llyfryn): $e^x$, $\sin x$, $\cos x$, $\ln(1 + x)$, $(1 + x)^n$. Defnyddiwch nhw i **amcangyfrif** gwerthoedd: po leiaf yw $x$, y cyflymaf y mae'r termau'n mynd yn fach.

**Tric:** $\ln\dfrac{1 + x}{1 - x} = \ln(1 + x) - \ln(1 - x) = 2\left(x + \dfrac{x^3}{3} + \dfrac{x^5}{5} + \cdots\right)$, sy'n cydgyfeirio'n gyflymach.`, R`Learn these (they are in the booklet): $e^x$, $\sin x$, $\cos x$, $\ln(1 + x)$, $(1 + x)^n$. Use them to **approximate** values: the smaller $x$ is, the faster the terms become small.

**Trick:** $\ln\dfrac{1 + x}{1 - x} = \ln(1 + x) - \ln(1 - x) = 2\left(x + \dfrac{x^3}{3} + \dfrac{x^5}{5} + \cdots\right)$, which converges faster.`),
        EX(R`Defnyddiwch $\ln\dfrac{1 + x}{1 - x}$ gydag $x = \tfrac{1}{3}$ i amcangyfrif $\ln 2$ (tri therm, 4 ll.d.).`, R`Use $\ln\dfrac{1 + x}{1 - x}$ with $x = \tfrac{1}{3}$ to estimate $\ln 2$ (three terms, 4 d.p.).`,
          [R`$\dfrac{1 + 1/3}{1 - 1/3} = 2$`, R`$2\left(\tfrac{1}{3} + \tfrac{1}{81} + \tfrac{1}{1215}\right) = 0.6930$`, R`(Gwir werth: $0.6931$)`], [R`$\dfrac{1 + 1/3}{1 - 1/3} = 2$`, R`$2\left(\tfrac{1}{3} + \tfrac{1}{81} + \tfrac{1}{1215}\right) = 0.6930$`, R`(True value: $0.6931$)`]),
        MC(R`Pam mae $\ln(1 + x)$ gydag $x = 1$ yn ffordd wael o amcangyfrif $\ln 2$?`, R`Why is $\ln(1 + x)$ with $x = 1$ a poor way to estimate $\ln 2$?`, [["Mae'r termau'n lleihau'n araf iawn", "The terms decrease very slowly"], ["Nid yw'n ddilys yn $x = 1$", "It isn't valid at $x = 1$"], ["Mae'n rhoi ateb negatif", "It gives a negative answer"]], [R`$1 - \tfrac{1}{2} + \tfrac{1}{3} - \cdots$: angen miloedd o dermau.`, R`$1 - \tfrac{1}{2} + \tfrac{1}{3} - \cdots$: thousands of terms are needed.`])),
      P("Cyfuno cyfresi", "Combining series",
        T(R`Peidiwch â differu o'r dechrau bob tro. Yn lle hynny:
- **Amnewid:** $e^{-x^2}$: rhowch $-x^2$ yn lle $x$ yng nghyfres $e^x$.
- **Lluosi:** $e^x\cos x$: lluoswch y ddwy gyfres, gan gadw termau hyd at y pŵer sydd ei angen.
- **Differu/integru fesul term**.

**Terfannau:** ar gyfer $\dfrac{0}{0}$, ehangwch y top a'r gwaelod; mae'r pwerau isaf yn rhoi'r terfan.`, R`Don't differentiate from scratch every time. Instead:
- **Substitute:** $e^{-x^2}$: put $-x^2$ for $x$ in the series for $e^x$.
- **Multiply:** $e^x\cos x$: multiply the two series, keeping terms up to the power needed.
- **Differentiate/integrate term by term**.

**Limits:** for $\dfrac{0}{0}$, expand top and bottom; the lowest powers give the limit.`),
        EX(R`Darganfyddwch gyfres $e^x\cos x$ hyd at $x^3$.`, R`Find the series for $e^x\cos x$ up to $x^3$.`,
          [R`$\left(1 + x + \tfrac{x^2}{2} + \tfrac{x^3}{6}\right)\left(1 - \tfrac{x^2}{2}\right)$`, R`$= 1 + x + \left(\tfrac{1}{2} - \tfrac{1}{2}\right)x^2 + \left(\tfrac{1}{6} - \tfrac{1}{2}\right)x^3$`, R`$= 1 + x - \tfrac{1}{3}x^3$`],
          [R`$\left(1 + x + \tfrac{x^2}{2} + \tfrac{x^3}{6}\right)\left(1 - \tfrac{x^2}{2}\right)$`, R`$= 1 + x + \left(\tfrac{1}{2} - \tfrac{1}{2}\right)x^2 + \left(\tfrac{1}{6} - \tfrac{1}{2}\right)x^3$`, R`$= 1 + x - \tfrac{1}{3}x^3$`]),
        MC(R`Beth yw cyfernod $x^4$ yn $e^{-x^2}$?`, R`What is the coefficient of $x^4$ in $e^{-x^2}$?`, [[R`$\tfrac{1}{2}$`, R`$\tfrac{1}{2}$`], [R`$-\tfrac{1}{2}$`, R`$-\tfrac{1}{2}$`], [R`$\tfrac{1}{24}$`, R`$\tfrac{1}{24}$`]], [R`$\dfrac{(-x^2)^2}{2!} = \dfrac{x^4}{2}$.`, R`$\dfrac{(-x^2)^2}{2!} = \dfrac{x^4}{2}$.`]))
    ] },

    // ======================= FURTHER CALCULUS =======================
    "fp-calc": { parts: [
      P("Integrynnau amhriodol", "Improper integrals",
        T(R`Mae integryn yn **amhriodol** os yw terfan yn anfeidraidd, neu os yw'r integrand yn anfeidraidd yn rhywle yn yr amrediad. Disodlwch y broblem â $t$ a chymerwch derfan:
$$\int_a^\infty f(x)\,dx = \lim_{t \to \infty}\int_a^t f(x)\,dx$$
Os yw'r terfan yn bodoli (meidraidd), mae'r integryn yn **cydgyfeirio**; fel arall mae'n **dargyfeirio**. Terfannau defnyddiol: $\lim_{t \to \infty} t^ke^{-t} = 0$, $\lim_{t \to 0} t\ln t = 0$.`, R`An integral is **improper** if a limit is infinite, or if the integrand is infinite somewhere in the range. Replace the problem with $t$ and take a limit:
$$\int_a^\infty f(x)\,dx = \lim_{t \to \infty}\int_a^t f(x)\,dx$$
If the limit exists (finite), the integral **converges**; otherwise it **diverges**. Useful limits: $\lim_{t \to \infty} t^ke^{-t} = 0$, $\lim_{t \to 0} t\ln t = 0$.`),
        EX(R`Gwerthuswch $\displaystyle\int_0^\infty xe^{-x}\,dx$, a dangoswch fod $\displaystyle\int_1^\infty \dfrac{1}{x}\,dx$ yn dargyfeirio.`, R`Evaluate $\displaystyle\int_0^\infty xe^{-x}\,dx$, and show that $\displaystyle\int_1^\infty \dfrac{1}{x}\,dx$ diverges.`,
          [R`Rhannau: $\displaystyle\int_0^t xe^{-x}\,dx = \left[-xe^{-x} - e^{-x}\right]_0^t = 1 - te^{-t} - e^{-t} \to 1$`, R`$\displaystyle\int_1^t \dfrac{1}{x}\,dx = \ln t \to \infty$: dargyfeirio`],
          [R`Parts: $\displaystyle\int_0^t xe^{-x}\,dx = \left[-xe^{-x} - e^{-x}\right]_0^t = 1 - te^{-t} - e^{-t} \to 1$`, R`$\displaystyle\int_1^t \dfrac{1}{x}\,dx = \ln t \to \infty$: diverges`]),
        MC(R`Pa un sy'n cydgyfeirio?`, R`Which one converges?`, [[R`$\int_1^\infty x^{-1.5}\,dx$`, R`$\int_1^\infty x^{-1.5}\,dx$`], [R`$\int_1^\infty x^{-0.5}\,dx$`, R`$\int_1^\infty x^{-0.5}\,dx$`], [R`$\int_1^\infty 1\,dx$`, R`$\int_1^\infty 1\,dx$`]], [R`$\int_1^\infty x^{-p}$ yn cydgyfeirio ar gyfer $p > 1$ yn unig.`, R`$\int_1^\infty x^{-p}$ converges only for $p > 1$.`])),
      P("Cyfeintiau cylchdro a gwerth cymedrig", "Volumes of revolution and mean value",
        T(R`Cylchdrowch ranbarth $2\pi$ o amgylch echelin. Mae pob sleisen denau yn ddisg o radiws $y$ (neu $x$):
$$\text{o amgylch } x: \; V = \pi\int_a^b y^2\,dx \qquad \text{o amgylch } y: \; V = \pi\int_c^d x^2\,dy$$
Ar gyfer yr echelin $y$, mynegwch $x^2$ yn nhermau $y$ a defnyddiwch derfannau $y$.

**Gwerth cymedrig** $f$ ar $[a, b]$: $\bar{f} = \dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,dx$, sef uchder y petryal sydd â'r un arwynebedd.`, R`Rotate a region $2\pi$ about an axis. Each thin slice is a disc of radius $y$ (or $x$):
$$\text{about } x: \; V = \pi\int_a^b y^2\,dx \qquad \text{about } y: \; V = \pi\int_c^d x^2\,dy$$
For the $y$-axis, express $x^2$ in terms of $y$ and use $y$ limits.

**Mean value** of $f$ on $[a, b]$: $\bar{f} = \dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,dx$, the height of the rectangle with the same area.`),
        EX(R`Mae'r rhanbarth o dan $y = e^x$ o $x = 0$ i $x = 1$ yn cael ei gylchdroi o amgylch yr echelin $x$. Darganfyddwch y cyfaint (3 ff.y.).`, R`The region under $y = e^x$ from $x = 0$ to $x = 1$ is rotated about the $x$-axis. Find the volume (3 s.f.).`,
          [R`$V = \pi\displaystyle\int_0^1 e^{2x}\,dx = \pi\left[\tfrac{1}{2}e^{2x}\right]_0^1$`, R`$= \tfrac{\pi}{2}(e^2 - 1) = 10.0$`], [R`$V = \pi\displaystyle\int_0^1 e^{2x}\,dx = \pi\left[\tfrac{1}{2}e^{2x}\right]_0^1$`, R`$= \tfrac{\pi}{2}(e^2 - 1) = 10.0$`],
          AX({ x: [-0.3, 1.6], y: [-3.2, 3.2], xt: 0.5, yt: 1, fns: [{ f: Math.exp, from: 0, to: 1, c: 0 }, { f: (x) => -Math.exp(x), from: 0, to: 1, c: 0, dash: 1 }], shade: [{ f: Math.exp, g: () => 0, from: 0, to: 1, c: 0 }], par: [{ p: (t) => [1 + 0.07 * Math.cos(t), Math.E * Math.sin(t)], t: [0, 2 * Math.PI], c: 0, dash: 1 }, { p: (t) => [0.03 * Math.cos(t), Math.sin(t)], t: [0, 2 * Math.PI], c: 0, dash: 1 }], cap: [R`Mae cylchdroi'r rhanbarth wedi'i liwio yn rhoi solid (toredig).`, R`Rotating the shaded region gives a solid (dashed).`] })),
        MC(R`Beth yw gwerth cymedrig $x^2$ ar $[0, 3]$?`, R`What is the mean value of $x^2$ on $[0, 3]$?`, [[R`$3$`, R`$3$`], [R`$9$`, R`$9$`], [R`$4.5$`, R`$4.5$`]], [R`$\tfrac{1}{3}\int_0^3 x^2\,dx = \tfrac{1}{3} \times 9 = 3$.`, R`$\tfrac{1}{3}\int_0^3 x^2\,dx = \tfrac{1}{3} \times 9 = 3$.`])),
      P("Ffracsiynau rhannol pellach", "Further partial fractions",
        T(R`Mewn Mathemateg Safon Uwch, roedd y ffactorau'n llinol. Nawr:
- **Ffactor cwadratig** na ellir ei ffactorio: $\dfrac{\cdots}{(x - a)(x^2 + b)} = \dfrac{A}{x - a} + \dfrac{Bx + C}{x^2 + b}$.
- **Ffactor ailadroddus:** $\dfrac{\cdots}{(x - a)(cx + d)^2} = \dfrac{A}{x - a} + \dfrac{B}{cx + d} + \dfrac{C}{(cx + d)^2}$.

Wrth integru $\dfrac{Bx + C}{x^2 + b}$, holltwch: $\dfrac{Bx}{x^2 + b}$ yn rhoi $\tfrac{B}{2}\ln(x^2 + b)$, a $\dfrac{C}{x^2 + b}$ yn rhoi $\tan^{-1}$.`, R`In A level Maths, the factors were linear. Now:
- An irreducible **quadratic factor**: $\dfrac{\cdots}{(x - a)(x^2 + b)} = \dfrac{A}{x - a} + \dfrac{Bx + C}{x^2 + b}$.
- A **repeated factor:** $\dfrac{\cdots}{(x - a)(cx + d)^2} = \dfrac{A}{x - a} + \dfrac{B}{cx + d} + \dfrac{C}{(cx + d)^2}$.

When integrating $\dfrac{Bx + C}{x^2 + b}$, split it: $\dfrac{Bx}{x^2 + b}$ gives $\tfrac{B}{2}\ln(x^2 + b)$, and $\dfrac{C}{x^2 + b}$ gives $\tan^{-1}$.`),
        EX(R`Gwerthuswch $\displaystyle\int_0^1 \dfrac{x + 3}{(x + 1)(x^2 + 1)}\,dx$ (4 ll.d.).`, R`Evaluate $\displaystyle\int_0^1 \dfrac{x + 3}{(x + 1)(x^2 + 1)}\,dx$ (4 d.p.).`,
          [R`$\dfrac{x + 3}{(x + 1)(x^2 + 1)} = \dfrac{1}{x + 1} + \dfrac{-x + 2}{x^2 + 1}$`, R`$\left[\ln(x + 1) - \tfrac{1}{2}\ln(x^2 + 1) + 2\tan^{-1}x\right]_0^1$`, R`$= \ln 2 - \tfrac{1}{2}\ln 2 + \tfrac{\pi}{2} = 1.9174$`],
          [R`$\dfrac{x + 3}{(x + 1)(x^2 + 1)} = \dfrac{1}{x + 1} + \dfrac{-x + 2}{x^2 + 1}$`, R`$\left[\ln(x + 1) - \tfrac{1}{2}\ln(x^2 + 1) + 2\tan^{-1}x\right]_0^1$`, R`$= \ln 2 - \tfrac{1}{2}\ln 2 + \tfrac{\pi}{2} = 1.9174$`]),
        MC(R`Pa ffurf sy'n gywir ar gyfer $\dfrac{1}{x(x^2 + 4)}$?`, R`Which form is correct for $\dfrac{1}{x(x^2 + 4)}$?`, [[R`$\dfrac{A}{x} + \dfrac{Bx + C}{x^2 + 4}$`, R`$\dfrac{A}{x} + \dfrac{Bx + C}{x^2 + 4}$`], [R`$\dfrac{A}{x} + \dfrac{B}{x^2 + 4}$`, R`$\dfrac{A}{x} + \dfrac{B}{x^2 + 4}$`], [R`$\dfrac{A}{x} + \dfrac{B}{x + 2} + \dfrac{C}{x - 2}$`, R`$\dfrac{A}{x} + \dfrac{B}{x + 2} + \dfrac{C}{x - 2}$`]], [R`Rhifiadur llinol dros gwadratig.`, R`A linear numerator over a quadratic.`]))
    ] },

    // ======================= INVERSE TRIG =======================
    "fp-invtrig": { parts: [
      P("Differu ffwythiannau trig gwrthdro", "Differentiating inverse trig functions",
        T(R`Ar gyfer $y = \tan^{-1}x$: ysgrifennwch $\tan y = x$ a differwch yn ymhlyg:
$$\sec^2y\frac{dy}{dx} = 1 \Rightarrow \frac{dy}{dx} = \frac{1}{\sec^2y} = \frac{1}{1 + \tan^2y} = \frac{1}{1 + x^2}$$
Yn yr un modd: $\dfrac{d}{dx}\sin^{-1}x = \dfrac{1}{\sqrt{1 - x^2}}$, $\dfrac{d}{dx}\cos^{-1}x = -\dfrac{1}{\sqrt{1 - x^2}}$ (defnyddio $\cos y \ge 0$ ar gyfer $-\tfrac{\pi}{2} \le y \le \tfrac{\pi}{2}$).

Gyda'r **rheol gadwyn**: $\dfrac{d}{dx}\sin^{-1}(kx) = \dfrac{k}{\sqrt{1 - k^2x^2}}$.`, R`For $y = \tan^{-1}x$: write $\tan y = x$ and differentiate implicitly:
$$\sec^2y\frac{dy}{dx} = 1 \Rightarrow \frac{dy}{dx} = \frac{1}{\sec^2y} = \frac{1}{1 + \tan^2y} = \frac{1}{1 + x^2}$$
Similarly: $\dfrac{d}{dx}\sin^{-1}x = \dfrac{1}{\sqrt{1 - x^2}}$, $\dfrac{d}{dx}\cos^{-1}x = -\dfrac{1}{\sqrt{1 - x^2}}$ (using $\cos y \ge 0$ for $-\tfrac{\pi}{2} \le y \le \tfrac{\pi}{2}$).

With the **chain rule**: $\dfrac{d}{dx}\sin^{-1}(kx) = \dfrac{k}{\sqrt{1 - k^2x^2}}$.`),
        EX(R`Differwch $y = x\tan^{-1}x$, a darganfyddwch y graddiant pan $x = 1$.`, R`Differentiate $y = x\tan^{-1}x$, and find the gradient when $x = 1$.`,
          [R`Rheol lluoswm: $\dfrac{dy}{dx} = \tan^{-1}x + \dfrac{x}{1 + x^2}$`, R`$x = 1$: $\tfrac{\pi}{4} + \tfrac{1}{2} = 1.285$`], [R`Product rule: $\dfrac{dy}{dx} = \tan^{-1}x + \dfrac{x}{1 + x^2}$`, R`$x = 1$: $\tfrac{\pi}{4} + \tfrac{1}{2} = 1.285$`]),
        MC(R`Beth yw $\dfrac{d}{dx}(\sin^{-1}x + \cos^{-1}x)$?`, R`What is $\dfrac{d}{dx}(\sin^{-1}x + \cos^{-1}x)$?`, [[R`$0$`, R`$0$`], [R`$\dfrac{2}{\sqrt{1 - x^2}}$`, R`$\dfrac{2}{\sqrt{1 - x^2}}$`], [R`$1$`, R`$1$`]], [R`Mae $\sin^{-1}x + \cos^{-1}x = \tfrac{\pi}{2}$, cysonyn.`, R`$\sin^{-1}x + \cos^{-1}x = \tfrac{\pi}{2}$, a constant.`])),
      P("Integrynnau safonol", "Standard integrals",
        T(R`Darllenwch y deilliadau yn ôl:
$$\int \frac{1}{\sqrt{a^2 - x^2}}\,dx = \sin^{-1}\frac{x}{a} + c, \qquad \int \frac{1}{a^2 + x^2}\,dx = \frac{1}{a}\tan^{-1}\frac{x}{a} + c$$
Sylwch ar y $\dfrac{1}{a}$ yn yr ail un yn unig. Mae'r rhain yn dod o'r amnewidiadau $x = a\sin u$ ac $x = a\tan u$.`, R`Read the derivatives backwards:
$$\int \frac{1}{\sqrt{a^2 - x^2}}\,dx = \sin^{-1}\frac{x}{a} + c, \qquad \int \frac{1}{a^2 + x^2}\,dx = \frac{1}{a}\tan^{-1}\frac{x}{a} + c$$
Notice the $\dfrac{1}{a}$ in the second one only. These come from the substitutions $x = a\sin u$ and $x = a\tan u$.`),
        EX(R`Gwerthuswch $\displaystyle\int_0^{\sqrt{3}} \dfrac{1}{3 + x^2}\,dx$ yn union.`, R`Evaluate $\displaystyle\int_0^{\sqrt{3}} \dfrac{1}{3 + x^2}\,dx$ exactly.`,
          [R`$a = \sqrt{3}$: $\left[\tfrac{1}{\sqrt{3}}\tan^{-1}\tfrac{x}{\sqrt{3}}\right]_0^{\sqrt{3}}$`, R`$= \tfrac{1}{\sqrt{3}} \times \tfrac{\pi}{4} = \dfrac{\pi}{4\sqrt{3}} \approx 0.453$`], [R`$a = \sqrt{3}$: $\left[\tfrac{1}{\sqrt{3}}\tan^{-1}\tfrac{x}{\sqrt{3}}\right]_0^{\sqrt{3}}$`, R`$= \tfrac{1}{\sqrt{3}} \times \tfrac{\pi}{4} = \dfrac{\pi}{4\sqrt{3}} \approx 0.453$`]),
        MC(R`Beth yw $\displaystyle\int \dfrac{1}{\sqrt{25 - x^2}}\,dx$?`, R`What is $\displaystyle\int \dfrac{1}{\sqrt{25 - x^2}}\,dx$?`, [[R`$\sin^{-1}\tfrac{x}{5} + c$`, R`$\sin^{-1}\tfrac{x}{5} + c$`], [R`$\tfrac{1}{5}\sin^{-1}\tfrac{x}{5} + c$`, R`$\tfrac{1}{5}\sin^{-1}\tfrac{x}{5} + c$`], [R`$\tfrac{1}{5}\tan^{-1}\tfrac{x}{5} + c$`, R`$\tfrac{1}{5}\tan^{-1}\tfrac{x}{5} + c$`]], [R`Dim ffactor $\tfrac{1}{a}$ ar gyfer $\sin^{-1}$.`, R`No $\tfrac{1}{a}$ factor for $\sin^{-1}$.`])),
      P("Cwblhau'r sgwâr", "Completing the square",
        T(R`Os nad yw'r cwadratig yn y ffurf safonol, **cwblhewch y sgwâr** i'w gael felly:
- $x^2 + 2x + 5 = (x + 1)^2 + 4$ → $\tan^{-1}$ gydag $a = 2$, $u = x + 1$;
- $5 + 4x - x^2 = 9 - (x - 2)^2$ → $\sin^{-1}$ gydag $a = 3$, $u = x - 2$.

Gan fod $\dfrac{du}{dx} = 1$, mae'r integryn yr un fath gydag $u$ yn lle $x$.`, R`If the quadratic isn't in standard form, **complete the square** to get it that way:
- $x^2 + 2x + 5 = (x + 1)^2 + 4$ → $\tan^{-1}$ with $a = 2$, $u = x + 1$;
- $5 + 4x - x^2 = 9 - (x - 2)^2$ → $\sin^{-1}$ with $a = 3$, $u = x - 2$.

Since $\dfrac{du}{dx} = 1$, the integral is the same with $u$ in place of $x$.`),
        EX(R`Gwerthuswch $\displaystyle\int_2^{3.5} \dfrac{1}{\sqrt{5 + 4x - x^2}}\,dx$.`, R`Evaluate $\displaystyle\int_2^{3.5} \dfrac{1}{\sqrt{5 + 4x - x^2}}\,dx$.`,
          [R`$5 + 4x - x^2 = 9 - (x - 2)^2$`, R`$\left[\sin^{-1}\tfrac{x - 2}{3}\right]_2^{3.5} = \sin^{-1}0.5 - 0 = \tfrac{\pi}{6}$`], [R`$5 + 4x - x^2 = 9 - (x - 2)^2$`, R`$\left[\sin^{-1}\tfrac{x - 2}{3}\right]_2^{3.5} = \sin^{-1}0.5 - 0 = \tfrac{\pi}{6}$`]),
        MC(R`Beth yw $x^2 - 6x + 13$ wedi'i gwblhau'n sgwâr?`, R`What is $x^2 - 6x + 13$ with the square completed?`, [[R`$(x - 3)^2 + 4$`, R`$(x - 3)^2 + 4$`], [R`$(x - 6)^2 + 13$`, R`$(x - 6)^2 + 13$`], [R`$(x + 3)^2 + 4$`, R`$(x + 3)^2 + 4$`]], [R`$(x - 3)^2 = x^2 - 6x + 9$.`, R`$(x - 3)^2 = x^2 - 6x + 9$.`]))
    ] },

    // ======================= POLAR =======================
    "fp-polar": { parts: [
      P("Cyfesurynnau polar", "Polar coordinates",
        T(R`Mae **cyfesurynnau polar** $(r, \theta)$ yn rhoi pellter $r$ o'r **pôl** $O$ ac ongl $\theta$ yn wrthglocwedd o'r **llinell gychwynnol** (yr echelin $x$ bositif). Trosi:
$$x = r\cos\theta, \quad y = r\sin\theta, \quad r^2 = x^2 + y^2, \quad \tan\theta = \tfrac{y}{x}$$
Mae llawer o gromliniau'n llawer symlach mewn polar: mae $r = 2$ yn gylch, ac mae $r = \theta$ yn droell. Yn y cwrs hwn, $r \ge 0$.

**Brasluniwch** drwy wneud tabl $\theta$ a $r$, a nodi ble mae $r$ fwyaf a lleiaf.`, R`**Polar coordinates** $(r, \theta)$ give a distance $r$ from the **pole** $O$ and an angle $\theta$ anticlockwise from the **initial line** (the positive $x$-axis). Converting:
$$x = r\cos\theta, \quad y = r\sin\theta, \quad r^2 = x^2 + y^2, \quad \tan\theta = \tfrac{y}{x}$$
Many curves are much simpler in polar: $r = 2$ is a circle, and $r = \theta$ is a spiral. In this course, $r \ge 0$.

**Sketch** by making a table of $\theta$ and $r$, and noting where $r$ is greatest and least.`,
          { g: AX({ x: [-1.2, 2.4], y: [-1.6, 1.6], xt: 0.5, yt: 0.5, equal: 1, par: [polar((t) => 1 + Math.cos(t), 0, 2 * Math.PI, 0), polar((t) => Math.max(0, Math.cos(2 * t)), 0, 2 * Math.PI, 1)], txt: [[1.6, 1.2, "r = 1 + cos θ", 0, "start"], [0.55, -0.15, "r = cos 2θ", 1, "start"]], cap: [R`Cardioid (glas) a rhosyn pedair petal (coch).`, R`A cardioid (blue) and a four-petal rose (red).`] }) }),
        EX(R`Darganfyddwch hafaliad Cartesaidd $r = 4\sin\theta$.`, R`Find the Cartesian equation of $r = 4\sin\theta$.`,
          [R`Lluosi â $r$: $r^2 = 4r\sin\theta$`, R`$x^2 + y^2 = 4y \Rightarrow x^2 + (y - 2)^2 = 4$`, R`Cylch, canol $(0, 2)$, radiws $2$`], [R`Multiply by $r$: $r^2 = 4r\sin\theta$`, R`$x^2 + y^2 = 4y \Rightarrow x^2 + (y - 2)^2 = 4$`, R`A circle, centre $(0, 2)$, radius $2$`]),
        MC(R`Beth yw'r gromlin $\theta = \tfrac{\pi}{4}$ (gydag $r \ge 0$)?`, R`What is the curve $\theta = \tfrac{\pi}{4}$ (with $r \ge 0$)?`, [["Hanner llinell o'r pôl", "A half-line from the pole"], ["Cylch", "A circle"], ["Llinell syth gyfan", "A whole straight line"]], [R`Pob pwynt ar ongl $\tfrac{\pi}{4}$.`, R`Every point at angle $\tfrac{\pi}{4}$.`])),
      P("Arwynebeddau", "Areas",
        T(R`Mewn polar, mae'r arwynebedd yn cael ei ysgubo gan sectorau tenau, pob un $\approx \tfrac{1}{2}r^2\delta\theta$:
$$A = \frac{1}{2}\int_\alpha^\beta r^2\,d\theta$$
Mae angen hunaniaethau'n aml: $\cos^2\theta = \tfrac{1}{2}(1 + \cos 2\theta)$, $\sin^2\theta = \tfrac{1}{2}(1 - \cos 2\theta)$.

**Terfannau:** dewiswch nhw o'r braslun: ar gyfer dolen, o un $\theta$ lle mae $r = 0$ i'r nesaf.`, R`In polar, area is swept out by thin sectors, each $\approx \tfrac{1}{2}r^2\delta\theta$:
$$A = \frac{1}{2}\int_\alpha^\beta r^2\,d\theta$$
You often need identities: $\cos^2\theta = \tfrac{1}{2}(1 + \cos 2\theta)$, $\sin^2\theta = \tfrac{1}{2}(1 - \cos 2\theta)$.

**Limits:** choose them from the sketch: for a loop, from one $\theta$ where $r = 0$ to the next.`),
        EX(R`Darganfyddwch yr arwynebedd y tu mewn i $r = 1 + \cos\theta$ (3 ff.y.).`, R`Find the area inside $r = 1 + \cos\theta$ (3 s.f.).`,
          [R`$\tfrac{1}{2}\displaystyle\int_0^{2\pi}(1 + 2\cos\theta + \cos^2\theta)\,d\theta$`, R`$= \tfrac{1}{2}\left(2\pi + 0 + \pi\right) = \tfrac{3\pi}{2} = 4.71$`], [R`$\tfrac{1}{2}\displaystyle\int_0^{2\pi}(1 + 2\cos\theta + \cos^2\theta)\,d\theta$`, R`$= \tfrac{1}{2}\left(2\pi + 0 + \pi\right) = \tfrac{3\pi}{2} = 4.71$`]),
        MC(R`Beth yw'r arwynebedd y tu mewn i $r = a$ gan ddefnyddio'r fformiwla polar?`, R`What is the area inside $r = a$ using the polar formula?`, [[R`$\pi a^2$`, R`$\pi a^2$`], [R`$2\pi a^2$`, R`$2\pi a^2$`], [R`$\tfrac{1}{2}\pi a^2$`, R`$\tfrac{1}{2}\pi a^2$`]], [R`$\tfrac{1}{2}\int_0^{2\pi} a^2\,d\theta = \pi a^2$ ✓`, R`$\tfrac{1}{2}\int_0^{2\pi} a^2\,d\theta = \pi a^2$ ✓`])),
      P("Tangiadau", "Tangents",
        T(R`Ysgrifennwch y gromlin fel $x = r\cos\theta$, $y = r\sin\theta$ (paramedrig yn $\theta$).
- Tangiad **paralel** i'r llinell gychwynnol (llorweddol): $\dfrac{dy}{d\theta} = \dfrac{d}{d\theta}(r\sin\theta) = 0$.
- Tangiad **perpendicwlar** i'r llinell gychwynnol (fertigol): $\dfrac{dx}{d\theta} = \dfrac{d}{d\theta}(r\cos\theta) = 0$.

Gwiriwch y gwreiddiau yn erbyn y braslun (e.e. gall $\theta$ sy'n rhoi $r = 0$ fod yn bigyn yn hytrach na thangiad).`, R`Write the curve as $x = r\cos\theta$, $y = r\sin\theta$ (parametric in $\theta$).
- Tangent **parallel** to the initial line (horizontal): $\dfrac{dy}{d\theta} = \dfrac{d}{d\theta}(r\sin\theta) = 0$.
- Tangent **perpendicular** to the initial line (vertical): $\dfrac{dx}{d\theta} = \dfrac{d}{d\theta}(r\cos\theta) = 0$.

Check the roots against the sketch (e.g. a $\theta$ giving $r = 0$ may be a cusp rather than a tangent).`),
        EX(R`Darganfyddwch y pwyntiau ar $r = 1 + \cos\theta$ lle mae'r tangiad yn berpendicwlar i'r llinell gychwynnol.`, R`Find the points on $r = 1 + \cos\theta$ where the tangent is perpendicular to the initial line.`,
          [R`$x = (1 + \cos\theta)\cos\theta$; $\dfrac{dx}{d\theta} = -\sin\theta - 2\sin\theta\cos\theta = -\sin\theta(1 + 2\cos\theta)$`, R`$\sin\theta = 0$: $\theta = 0$ ($r = 2$) neu $\theta = \pi$ ($r = 0$, y pigyn)`, R`$\cos\theta = -\tfrac{1}{2}$: $\theta = \pm\tfrac{2\pi}{3}$, $r = \tfrac{1}{2}$`],
          [R`$x = (1 + \cos\theta)\cos\theta$; $\dfrac{dx}{d\theta} = -\sin\theta - 2\sin\theta\cos\theta = -\sin\theta(1 + 2\cos\theta)$`, R`$\sin\theta = 0$: $\theta = 0$ ($r = 2$) or $\theta = \pi$ ($r = 0$, the cusp)`, R`$\cos\theta = -\tfrac{1}{2}$: $\theta = \pm\tfrac{2\pi}{3}$, $r = \tfrac{1}{2}$`]),
        MC(R`Ar gyfer tangiad llorweddol, beth ydych chi'n ei osod yn sero?`, R`For a horizontal tangent, what do you set to zero?`, [[R`$\dfrac{d}{d\theta}(r\sin\theta)$`, R`$\dfrac{d}{d\theta}(r\sin\theta)$`], [R`$\dfrac{dr}{d\theta}$`, R`$\dfrac{dr}{d\theta}$`], [R`$\dfrac{d}{d\theta}(r\cos\theta)$`, R`$\dfrac{d}{d\theta}(r\cos\theta)$`]], [R`Llorweddol: $y$ ddim yn newid, $\dfrac{dy}{d\theta} = 0$.`, R`Horizontal: $y$ not changing, $\dfrac{dy}{d\theta} = 0$.`]))
    ] },

    // ======================= HYPERBOLIC =======================
    "fp-hyp": { parts: [
      P("Diffiniadau a graffiau", "Definitions and graphs",
        T(R`Mae'r **ffwythiannau hyperbolig** wedi'u hadeiladu o $e^x$:
$$\sinh x = \frac{e^x - e^{-x}}{2}, \qquad \cosh x = \frac{e^x + e^{-x}}{2}, \qquad \tanh x = \frac{\sinh x}{\cosh x}$$
- Mae $\cosh$ yn **eilrif**, $\ge 1$ (siâp cadwyn yn hongian); mae $\sinh$ a $\tanh$ yn **odrif**.
- Mae $\tanh x$ rhwng $-1$ a $1$.
- $\text{sech}\,x = \dfrac{1}{\cosh x}$, $\text{cosech}\,x = \dfrac{1}{\sinh x}$, $\coth x = \dfrac{1}{\tanh x}$.`, R`The **hyperbolic functions** are built from $e^x$:
$$\sinh x = \frac{e^x - e^{-x}}{2}, \qquad \cosh x = \frac{e^x + e^{-x}}{2}, \qquad \tanh x = \frac{\sinh x}{\cosh x}$$
- $\cosh$ is **even**, $\ge 1$ (the shape of a hanging chain); $\sinh$ and $\tanh$ are **odd**.
- $\tanh x$ lies between $-1$ and $1$.
- $\text{sech}\,x = \dfrac{1}{\cosh x}$, $\text{cosech}\,x = \dfrac{1}{\sinh x}$, $\coth x = \dfrac{1}{\tanh x}$.`,
          { g: AX({ x: [-3, 3], y: [-3.5, 4.5], xt: 1, yt: 1, fns: [{ f: Math.cosh, c: 0 }, { f: Math.sinh, c: 1 }, { f: Math.tanh, c: 2 }, { f: () => 1, c: 3, dash: 1 }, { f: () => -1, c: 3, dash: 1 }], txt: [[1.9, 4, "cosh x", 0, "end"], [2.6, 2.6, "sinh x", 1, "end"], [2.8, 0.7, "tanh x", 2, "end"]] }) }),
        EX(R`Dangoswch fod $\cosh^2x - \sinh^2x = 1$.`, R`Show that $\cosh^2x - \sinh^2x = 1$.`,
          [R`$\cosh^2x = \tfrac{1}{4}(e^{2x} + 2 + e^{-2x})$, $\sinh^2x = \tfrac{1}{4}(e^{2x} - 2 + e^{-2x})$`, R`Tynnu: $\tfrac{1}{4}(4) = 1$`], [R`$\cosh^2x = \tfrac{1}{4}(e^{2x} + 2 + e^{-2x})$, $\sinh^2x = \tfrac{1}{4}(e^{2x} - 2 + e^{-2x})$`, R`Subtract: $\tfrac{1}{4}(4) = 1$`]),
        MC(R`Beth yw $\cosh 0$?`, R`What is $\cosh 0$?`, [[R`$1$`, R`$1$`], [R`$0$`, R`$0$`], [R`$2$`, R`$2$`]], [R`$\tfrac{1 + 1}{2} = 1$.`, R`$\tfrac{1 + 1}{2} = 1$.`])),
      P("Unfathiannau a hafaliadau", "Identities and equations",
        T(R`**Rheol Osborn:** cymerwch unfathiant trig, newidiwch $\cos \to \cosh$, $\sin \to \sinh$, a **newidiwch arwydd** pob lluoswm (neu sgwâr) o ddau $\sin$:
- $\cos^2 + \sin^2 = 1 \;\to\; \cosh^2x - \sinh^2x = 1$
- $\cos 2x = 1 - 2\sin^2x \;\to\; \cosh 2x = 1 + 2\sinh^2x$
- $\sin 2x = 2\sin x\cos x \;\to\; \sinh 2x = 2\sinh x\cosh x$

**Hafaliadau** fel $a\cosh x + b\sinh x = c$: amnewidiwch y diffiniadau esbonyddol, lluoswch ag $e^x$, a datryswch gwadratig yn $e^x$.`, R`**Osborn's rule:** take a trig identity, change $\cos \to \cosh$, $\sin \to \sinh$, and **change the sign** of every product (or square) of two $\sin$s:
- $\cos^2 + \sin^2 = 1 \;\to\; \cosh^2x - \sinh^2x = 1$
- $\cos 2x = 1 - 2\sin^2x \;\to\; \cosh 2x = 1 + 2\sinh^2x$
- $\sin 2x = 2\sin x\cos x \;\to\; \sinh 2x = 2\sinh x\cosh x$

**Equations** like $a\cosh x + b\sinh x = c$: substitute the exponential definitions, multiply by $e^x$, and solve a quadratic in $e^x$.`),
        EX(R`Datryswch $2\cosh x + \sinh x = 2$.`, R`Solve $2\cosh x + \sinh x = 2$.`,
          [R`$(e^x + e^{-x}) + \tfrac{1}{2}(e^x - e^{-x}) = 2 \Rightarrow \tfrac{3}{2}e^x + \tfrac{1}{2}e^{-x} = 2$`, R`$\times 2e^x$: $3e^{2x} - 4e^x + 1 = 0 \Rightarrow (3e^x - 1)(e^x - 1) = 0$`, R`$e^x = 1$ neu $\tfrac{1}{3}$: $x = 0$ neu $x = -\ln 3$`],
          [R`$(e^x + e^{-x}) + \tfrac{1}{2}(e^x - e^{-x}) = 2 \Rightarrow \tfrac{3}{2}e^x + \tfrac{1}{2}e^{-x} = 2$`, R`$\times 2e^x$: $3e^{2x} - 4e^x + 1 = 0 \Rightarrow (3e^x - 1)(e^x - 1) = 0$`, R`$e^x = 1$ or $\tfrac{1}{3}$: $x = 0$ or $x = -\ln 3$`]),
        MC(R`Beth yw $\cosh 2x$ yn nhermau $\cosh x$?`, R`What is $\cosh 2x$ in terms of $\cosh x$?`, [[R`$2\cosh^2x - 1$`, R`$2\cosh^2x - 1$`], [R`$1 - 2\cosh^2x$`, R`$1 - 2\cosh^2x$`], [R`$2\cosh^2x + 1$`, R`$2\cosh^2x + 1$`]], [R`O $\cos 2x = 2\cos^2x - 1$: dim $\sin^2$, felly dim newid arwydd.`, R`From $\cos 2x = 2\cos^2x - 1$: no $\sin^2$, so no sign change.`])),
      P("Calcwlws a ffwythiannau gwrthdro", "Calculus and inverse functions",
        T(R`$\dfrac{d}{dx}\sinh x = \cosh x$, $\dfrac{d}{dx}\cosh x = \sinh x$ (**dim minws**, yn wahanol i $\cos$), $\dfrac{d}{dx}\tanh x = \text{sech}^2x$.

**Gwrthdroeon** (fel logarithmau, gan fod $\sinh$ wedi'i adeiladu o $e^x$):
$$\sinh^{-1}x = \ln\left(x + \sqrt{x^2 + 1}\right), \quad \cosh^{-1}x = \ln\left(x + \sqrt{x^2 - 1}\right), \quad \tanh^{-1}x = \tfrac{1}{2}\ln\frac{1 + x}{1 - x}$$
**Integrynnau:** $\displaystyle\int \frac{dx}{\sqrt{x^2 + a^2}} = \sinh^{-1}\frac{x}{a} + c$, $\displaystyle\int \frac{dx}{\sqrt{x^2 - a^2}} = \cosh^{-1}\frac{x}{a} + c$ ($x > a$).`, R`$\dfrac{d}{dx}\sinh x = \cosh x$, $\dfrac{d}{dx}\cosh x = \sinh x$ (**no minus**, unlike $\cos$), $\dfrac{d}{dx}\tanh x = \text{sech}^2x$.

**Inverses** (as logarithms, since $\sinh$ is built from $e^x$):
$$\sinh^{-1}x = \ln\left(x + \sqrt{x^2 + 1}\right), \quad \cosh^{-1}x = \ln\left(x + \sqrt{x^2 - 1}\right), \quad \tanh^{-1}x = \tfrac{1}{2}\ln\frac{1 + x}{1 - x}$$
**Integrals:** $\displaystyle\int \frac{dx}{\sqrt{x^2 + a^2}} = \sinh^{-1}\frac{x}{a} + c$, $\displaystyle\int \frac{dx}{\sqrt{x^2 - a^2}} = \cosh^{-1}\frac{x}{a} + c$ ($x > a$).`),
        EX(R`Gwerthuswch $\displaystyle\int_0^2 \dfrac{dx}{\sqrt{x^2 + 4}}$ ac $\displaystyle\int_2^4 \dfrac{dx}{\sqrt{x^2 - 4}}$ fel logarithmau.`, R`Evaluate $\displaystyle\int_0^2 \dfrac{dx}{\sqrt{x^2 + 4}}$ and $\displaystyle\int_2^4 \dfrac{dx}{\sqrt{x^2 - 4}}$ as logarithms.`,
          [R`$\left[\sinh^{-1}\tfrac{x}{2}\right]_0^2 = \sinh^{-1}1 = \ln(1 + \sqrt{2}) = 0.881$`, R`$\left[\cosh^{-1}\tfrac{x}{2}\right]_2^4 = \cosh^{-1}2 - \cosh^{-1}1 = \ln(2 + \sqrt{3}) = 1.32$`], [R`$\left[\sinh^{-1}\tfrac{x}{2}\right]_0^2 = \sinh^{-1}1 = \ln(1 + \sqrt{2}) = 0.881$`, R`$\left[\cosh^{-1}\tfrac{x}{2}\right]_2^4 = \cosh^{-1}2 - \cosh^{-1}1 = \ln(2 + \sqrt{3}) = 1.32$`]),
        MC(R`Beth yw $\displaystyle\int \cosh 2x\,dx$?`, R`What is $\displaystyle\int \cosh 2x\,dx$?`, [[R`$\tfrac{1}{2}\sinh 2x + c$`, R`$\tfrac{1}{2}\sinh 2x + c$`], [R`$-\tfrac{1}{2}\sinh 2x + c$`, R`$-\tfrac{1}{2}\sinh 2x + c$`], [R`$2\sinh 2x + c$`, R`$2\sinh 2x + c$`]], [R`Integru: $\sinh$, a rhannu â $2$.`, R`Integrate: $\sinh$, and divide by $2$.`]))
    ] },

    // ======================= DE FIRST ORDER =======================
    "fp-de1": { parts: [
      P("Y ffactor integru", "The integrating factor",
        T(R`Mewn Mathemateg Safon Uwch, roeddech chi'n datrys hafaliadau differol drwy **wahanu newidynnau**. Nid yw hynny'n gweithio i $\dfrac{dy}{dx} + P(x)y = Q(x)$ yn gyffredinol. Y tric yw lluosi â'r **ffactor integru** $I = e^{\int P\,dx}$:
$$I\frac{dy}{dx} + IPy = \frac{d}{dx}(Iy) \quad\text{(rheol lluoswm, gan fod } I' = IP\text{)}$$
Felly $\dfrac{d}{dx}(Iy) = IQ$, a $Iy = \displaystyle\int IQ\,dx + c$.

**Camau:** (1) ffurf safonol (cyfernod $\dfrac{dy}{dx}$ yn $1$); (2) $I$; (3) $Iy = \int IQ$; (4) $+ c$; (5) rhannu â $I$.`, R`In A level Maths, you solved differential equations by **separating variables**. That doesn't work for $\dfrac{dy}{dx} + P(x)y = Q(x)$ in general. The trick is to multiply by the **integrating factor** $I = e^{\int P\,dx}$:
$$I\frac{dy}{dx} + IPy = \frac{d}{dx}(Iy) \quad\text{(product rule, since } I' = IP\text{)}$$
So $\dfrac{d}{dx}(Iy) = IQ$, and $Iy = \displaystyle\int IQ\,dx + c$.

**Steps:** (1) standard form (coefficient of $\dfrac{dy}{dx}$ is $1$); (2) $I$; (3) $Iy = \int IQ$; (4) $+ c$; (5) divide by $I$.`,
          { key: [["Ffurf safonol", "Standard form", "$y' + P(x)y = Q(x)$", "$y' + P(x)y = Q(x)$"], ["Ffactor integru", "Integrating factor", "$e^{\\int P\\,dx}$", "$e^{\\int P\\,dx}$"]] }),
        EX(R`Datryswch $x\dfrac{dy}{dx} + 2y = x^3$ ($x > 0$) gydag $y(1) = 1$, a darganfyddwch $y(2)$.`, R`Solve $x\dfrac{dy}{dx} + 2y = x^3$ ($x > 0$) with $y(1) = 1$, and find $y(2)$.`,
          [R`Ffurf safonol: $\dfrac{dy}{dx} + \dfrac{2}{x}y = x^2$; $I = e^{2\ln x} = x^2$`, R`$\dfrac{d}{dx}(x^2y) = x^4 \Rightarrow x^2y = \tfrac{x^5}{5} + c$`, R`$1 = \tfrac{1}{5} + c \Rightarrow c = \tfrac{4}{5}$; $y = \tfrac{x^3}{5} + \tfrac{4}{5x^2}$`, R`$y(2) = \tfrac{8}{5} + \tfrac{1}{5} = 1.8$`],
          [R`Standard form: $\dfrac{dy}{dx} + \dfrac{2}{x}y = x^2$; $I = e^{2\ln x} = x^2$`, R`$\dfrac{d}{dx}(x^2y) = x^4 \Rightarrow x^2y = \tfrac{x^5}{5} + c$`, R`$1 = \tfrac{1}{5} + c \Rightarrow c = \tfrac{4}{5}$; $y = \tfrac{x^3}{5} + \tfrac{4}{5x^2}$`, R`$y(2) = \tfrac{8}{5} + \tfrac{1}{5} = 1.8$`]),
        MC(R`Beth yw'r ffactor integru ar gyfer $\dfrac{dy}{dx} - 3y = x$?`, R`What is the integrating factor for $\dfrac{dy}{dx} - 3y = x$?`, [[R`$e^{-3x}$`, R`$e^{-3x}$`], [R`$e^{3x}$`, R`$e^{3x}$`], [R`$-3x$`, R`$-3x$`]], [R`$P = -3$, $\int P = -3x$.`, R`$P = -3$, $\int P = -3x$.`])),
      P("Modelu", "Modelling",
        T(R`Mae hafaliadau trefn gyntaf yn modelu **cyfraddau newid**:
- **Oeri Newton:** $\dfrac{dT}{dt} = -k(T - T_{\text{ystafell}})$.
- **Cymysgu:** cyfradd newid y swm $=$ cyfradd i mewn $-$ cyfradd allan, lle mae'r gyfradd allan yn dibynnu ar y crynodiad.
- **Poblogaeth** gyda mewnfudo/allfudo.

Dehonglwch: beth sy'n digwydd wrth i $t \to \infty$? Pa ragdybiaethau sydd yn y model?`, R`First-order equations model **rates of change**:
- **Newton's cooling:** $\dfrac{dT}{dt} = -k(T - T_{\text{room}})$.
- **Mixing:** rate of change of amount $=$ rate in $-$ rate out, where the rate out depends on the concentration.
- **Population** with immigration/emigration.

Interpret: what happens as $t \to \infty$? What assumptions are in the model?`),
        EX(R`Mae tanc yn cynnwys $1000$ L o ddŵr pur. Mae heli ($0.1$ kg L$^{-1}$) yn llifo i mewn ar $20$ L y funud, ac mae'r cymysgedd yn llifo allan ar yr un gyfradd. Os yw $x$ kg yn halen ar amser $t$, dangoswch fod $\dfrac{dx}{dt} = 2 - \dfrac{x}{50}$, a darganfyddwch $x$ pan $t = 50$ (3 ff.y.).`, R`A tank holds $1000$ L of pure water. Brine ($0.1$ kg L$^{-1}$) flows in at $20$ L per minute, and the mixture flows out at the same rate. If there are $x$ kg of salt at time $t$, show that $\dfrac{dx}{dt} = 2 - \dfrac{x}{50}$, and find $x$ when $t = 50$ (3 s.f.).`,
          [R`I mewn: $20 \times 0.1 = 2$ kg/mun; allan: $20 \times \dfrac{x}{1000} = \dfrac{x}{50}$`, R`$\dfrac{dx}{dt} + \dfrac{x}{50} = 2$; $I = e^{t/50}$; $xe^{t/50} = 100e^{t/50} + c$`, R`$x(0) = 0 \Rightarrow c = -100$; $x = 100(1 - e^{-t/50})$`, R`$x(50) = 100(1 - e^{-1}) = 63.2$ kg (yn agosáu at $100$ kg)`],
          [R`In: $20 \times 0.1 = 2$ kg/min; out: $20 \times \dfrac{x}{1000} = \dfrac{x}{50}$`, R`$\dfrac{dx}{dt} + \dfrac{x}{50} = 2$; $I = e^{t/50}$; $xe^{t/50} = 100e^{t/50} + c$`, R`$x(0) = 0 \Rightarrow c = -100$; $x = 100(1 - e^{-t/50})$`, R`$x(50) = 100(1 - e^{-1}) = 63.2$ kg (tending to $100$ kg)`],
          AX({ x: [0, 260], y: [0, 115], xt: 50, yt: 20, xl: "t", yl: "x", fns: [{ f: (t) => 100 * (1 - Math.exp(-t / 50)), c: 0 }, { f: () => 100, c: 3, dash: 1 }], pts: [[50, 63.2, "(50, 63.2)", 0]], cap: [R`Mae'r halen yn agosáu at $100$ kg, sef $1000$ L $\times 0.1$ kg L$^{-1}$.`, R`The salt approaches $100$ kg, which is $1000$ L $\times 0.1$ kg L$^{-1}$.`] })),
        MC(R`Ym model oeri Newton, beth yw $T$ wrth i $t \to \infty$?`, R`In Newton's cooling model, what is $T$ as $t \to \infty$?`, [["Tymheredd yr ystafell", "Room temperature"], ["$0$", "$0$"], ["Y tymheredd cychwynnol", "The initial temperature"]], [R`$T = T_0 + Ae^{-kt} \to T_0$.`, R`$T = T_0 + Ae^{-kt} \to T_0$.`]))
    ] },

    // ======================= DE SECOND ORDER =======================
    "fp-de2": { parts: [
      P("Y ffwythiant cyflenwol", "The complementary function",
        T(R`Ar gyfer $ay'' + by' + cy = 0$, rhowch gynnig ar $y = e^{mx}$: mae'n rhoi'r **hafaliad ategol** $am^2 + bm + c = 0$. Tri achos:
| Gwreiddiau | FfC |
|---|---|
| real gwahanol $m_1, m_2$ | $Ae^{m_1x} + Be^{m_2x}$ |
| ailadroddus $m$ | $(A + Bx)e^{mx}$ |
| cymhlyg $p \pm qi$ | $e^{px}(A\cos qx + B\sin qx)$ |

Mae gan bob un ddau gysonyn, $A$ a $B$, sy'n cael eu darganfod o ddau amod.`, R`For $ay'' + by' + cy = 0$, try $y = e^{mx}$: it gives the **auxiliary equation** $am^2 + bm + c = 0$. Three cases:
| Roots | CF |
|---|---|
| distinct real $m_1, m_2$ | $Ae^{m_1x} + Be^{m_2x}$ |
| repeated $m$ | $(A + Bx)e^{mx}$ |
| complex $p \pm qi$ | $e^{px}(A\cos qx + B\sin qx)$ |

Each has two constants, $A$ and $B$, found from two conditions.`),
        EX(R`Datryswch $y'' + 2y' + 5y = 0$ gydag $y(0) = 0$, $y'(0) = 2$.`, R`Solve $y'' + 2y' + 5y = 0$ with $y(0) = 0$, $y'(0) = 2$.`,
          [R`$m^2 + 2m + 5 = 0 \Rightarrow m = -1 \pm 2i$`, R`$y = e^{-x}(A\cos 2x + B\sin 2x)$; $y(0) = A = 0$`, R`$y = Be^{-x}\sin 2x$, $y'(0) = 2B = 2 \Rightarrow B = 1$`, R`$y = e^{-x}\sin 2x$`],
          [R`$m^2 + 2m + 5 = 0 \Rightarrow m = -1 \pm 2i$`, R`$y = e^{-x}(A\cos 2x + B\sin 2x)$; $y(0) = A = 0$`, R`$y = Be^{-x}\sin 2x$, $y'(0) = 2B = 2 \Rightarrow B = 1$`, R`$y = e^{-x}\sin 2x$`],
          AX({ x: [0, 6.5], y: [-0.4, 0.6], xt: 1, yt: 0.2, fns: [{ f: (x) => Math.exp(-x) * Math.sin(2 * x), c: 0 }, { f: (x) => Math.exp(-x), c: 3, dash: 1 }, { f: (x) => -Math.exp(-x), c: 3, dash: 1 }], cap: [R`Osgiliad gwanychol: $e^{-x}\sin 2x$ rhwng $\pm e^{-x}$.`, R`A damped oscillation: $e^{-x}\sin 2x$ between $\pm e^{-x}$.`] })),
        MC(R`Mae gwreiddiau'r HA yn $\pm 4i$. Beth yw'r FfC?`, R`The AE roots are $\pm 4i$. What is the CF?`, [[R`$A\cos 4x + B\sin 4x$`, R`$A\cos 4x + B\sin 4x$`], [R`$Ae^{4x} + Be^{-4x}$`, R`$Ae^{4x} + Be^{-4x}$`], [R`$(A + Bx)e^{4x}$`, R`$(A + Bx)e^{4x}$`]], [R`$p = 0$, $q = 4$.`, R`$p = 0$, $q = 4$.`])),
      P("Yr integryn penodol", "The particular integral",
        T(R`Ar gyfer $ay'' + by' + cy = f(x)$, mae'r **datrysiad cyffredinol** $= $ FfC $+$ IP, lle mae'r **IP** yn unrhyw ddatrysiad o'r hafaliad llawn. Rhowch gynnig ar ffurf fel $f(x)$:
| $f(x)$ | Cynnig |
|---|---|
| $k$ | $\lambda$ |
| $ax + b$ | $\lambda x + \mu$ |
| $ax^2 + \cdots$ | $\lambda x^2 + \mu x + \nu$ |
| $ke^{px}$ | $\lambda e^{px}$ |
| $k\cos qx$ neu $k\sin qx$ | $\lambda\cos qx + \mu\sin qx$ |

**Os yw'r cynnig eisoes yn y FfC, lluoswch ag $x$.** Darganfyddwch $A$ a $B$ **ar ôl** adio'r IP.`, R`For $ay'' + by' + cy = f(x)$, the **general solution** $= $ CF $+$ PI, where the **PI** is any solution of the full equation. Try a form like $f(x)$:
| $f(x)$ | Trial |
|---|---|
| $k$ | $\lambda$ |
| $ax + b$ | $\lambda x + \mu$ |
| $ax^2 + \cdots$ | $\lambda x^2 + \mu x + \nu$ |
| $ke^{px}$ | $\lambda e^{px}$ |
| $k\cos qx$ or $k\sin qx$ | $\lambda\cos qx + \mu\sin qx$ |

**If the trial is already in the CF, multiply by $x$.** Find $A$ and $B$ **after** adding the PI.`),
        EX(R`Darganfyddwch ddatrysiad cyffredinol $y'' - y' - 2y = 4x$, ac IP ar gyfer $y'' - 3y' + 2y = e^x$.`, R`Find the general solution of $y'' - y' - 2y = 4x$, and a PI for $y'' - 3y' + 2y = e^x$.`,
          [R`HA $m^2 - m - 2 = 0$: $m = 2, -1$; FfC $Ae^{2x} + Be^{-x}$`, R`IP $\lambda x + \mu$: $-\lambda - 2\lambda x - 2\mu = 4x \Rightarrow \lambda = -2$, $\mu = 1$`, R`$y = Ae^{2x} + Be^{-x} - 2x + 1$`, R`Ail: $m = 1, 2$, felly mae $e^x$ yn y FfC: cynnig $\lambda xe^x$, sy'n rhoi $-\lambda e^x = e^x$, IP $= -xe^x$`],
          [R`AE $m^2 - m - 2 = 0$: $m = 2, -1$; CF $Ae^{2x} + Be^{-x}$`, R`PI $\lambda x + \mu$: $-\lambda - 2\lambda x - 2\mu = 4x \Rightarrow \lambda = -2$, $\mu = 1$`, R`$y = Ae^{2x} + Be^{-x} - 2x + 1$`, R`Second: $m = 1, 2$, so $e^x$ is in the CF: try $\lambda xe^x$, which gives $-\lambda e^x = e^x$, PI $= -xe^x$`]),
        MC(R`Beth yw'r cynnig IP ar gyfer $y'' + 4y = 3\sin x$?`, R`What is the PI trial for $y'' + 4y = 3\sin x$?`, [[R`$\lambda\cos x + \mu\sin x$`, R`$\lambda\cos x + \mu\sin x$`], [R`$\lambda\sin x$`, R`$\lambda\sin x$`], [R`$\lambda x\sin 2x$`, R`$\lambda x\sin 2x$`]], [R`Cynhwyswch $\cos$ a $\sin$ (er bod $\mu = 1$ a $\lambda = 0$ yma).`, R`Include both $\cos$ and $\sin$ (although $\lambda = 0$ and $\mu = 1$ here).`])),
      P("Systemau cypledig", "Coupled systems",
        T(R`Mae **system gypledig** yn cysylltu dau newidyn, e.e. $\dot{x} = ax + by$, $\dot{y} = cx + dy$ (lle mae'r dot yn golygu $\tfrac{d}{dt}$). I'w datrys:
1. Gwnewch $y$ yn destun yr hafaliad cyntaf: $y = \dfrac{\dot{x} - ax}{b}$.
2. Differwch: $\dot{y} = \dfrac{\ddot{x} - a\dot{x}}{b}$.
3. Amnewidiwch i'r ail hafaliad: hafaliad trefn ail yn $x$ yn unig.
4. Datryswch ar gyfer $x$, yna defnyddiwch gam 1 i gael $y$ (peidiwch ag ailddatrys ar gyfer $y$, neu bydd gennych ormod o gysonion).`, R`A **coupled system** links two variables, e.g. $\dot{x} = ax + by$, $\dot{y} = cx + dy$ (where the dot means $\tfrac{d}{dt}$). To solve it:
1. Make $y$ the subject of the first equation: $y = \dfrac{\dot{x} - ax}{b}$.
2. Differentiate: $\dot{y} = \dfrac{\ddot{x} - a\dot{x}}{b}$.
3. Substitute into the second equation: a second-order equation in $x$ only.
4. Solve for $x$, then use step 1 to get $y$ (don't re-solve for $y$, or you will have too many constants).`),
        EX(R`Datryswch $\dot{x} = y$, $\dot{y} = -4x$ gydag $x(0) = 1$, $y(0) = 0$.`, R`Solve $\dot{x} = y$, $\dot{y} = -4x$ with $x(0) = 1$, $y(0) = 0$.`,
          [R`$\ddot{x} = \dot{y} = -4x \Rightarrow \ddot{x} + 4x = 0$`, R`$x = A\cos 2t + B\sin 2t$; $x(0) = 1 \Rightarrow A = 1$`, R`$y = \dot{x} = -2\sin 2t + 2B\cos 2t$; $y(0) = 0 \Rightarrow B = 0$`, R`$x = \cos 2t$, $y = -2\sin 2t$`],
          [R`$\ddot{x} = \dot{y} = -4x \Rightarrow \ddot{x} + 4x = 0$`, R`$x = A\cos 2t + B\sin 2t$; $x(0) = 1 \Rightarrow A = 1$`, R`$y = \dot{x} = -2\sin 2t + 2B\cos 2t$; $y(0) = 0 \Rightarrow B = 0$`, R`$x = \cos 2t$, $y = -2\sin 2t$`]),
        MC(R`Pam na ddylech chi ddatrys ar gyfer $y$ yn annibynnol?`, R`Why shouldn't you solve for $y$ independently?`, [["Byddai'n cyflwyno cysonion newydd sydd ddim yn gyson â $x$", "It would bring in new constants that aren't consistent with $x$"], ["Nid oes gan $y$ ddatrysiad", "$y$ has no solution"], ["Mae $y$ bob amser yn sero", "$y$ is always zero"]], [R`Mae $y$ wedi'i bennu gan $x$ drwy'r hafaliad cyntaf.`, R`$y$ is fixed by $x$ through the first equation.`]))
    ] }
  });
})();
