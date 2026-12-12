// A2 Unit 3: Pure Mathematics B.
// Shorthand: if s is a flat list of strings, the same steps are shown in both languages.
(window.UNITS = window.UNITS || []).push({
  id: "u3", cy: "U2 Uned 3: Mathemateg Bur B", en: "A2 Unit 3: Pure Mathematics B", short: { cy: "Uned 3", en: "Unit 3" }, colour: "#ff7a45",
  topics: [
    {
      id: "functions", cy: "Ffwythiannau", en: "Functions",
      n: [
        [R`**Ffwythiant cyfansawdd:** $fg(x) = f(g(x))$: gwnewch $g$ yn gyntaf.`, R`**Composite function:** $fg(x) = f(g(x))$: do $g$ first.`],
        [R`**Ffwythiant gwrthdro** $f^{-1}$: ysgrifennwch $y = f(x)$, gwnewch $x$ yn destun. Parth $f^{-1}$ = amrediad $f$. Mae'r graff yn adlewyrchiad yn $y = x$.`, R`**Inverse function** $f^{-1}$: write $y = f(x)$, make $x$ the subject. Domain of $f^{-1}$ = range of $f$. The graph is a reflection in $y = x$.`],
        [R`**Modwlws:** $|x|$ yw maint $x$. I ddatrys $|ax + b| = c$: $ax + b = c$ neu $ax + b = -c$.`, R`**Modulus:** $|x|$ is the size of $x$. To solve $|ax + b| = c$: $ax + b = c$ or $ax + b = -c$.`],
        [R`**Ffracsiynau rhannol:** $\dfrac{px + q}{(x - a)(x - b)} = \dfrac{A}{x - a} + \dfrac{B}{x - b}$.`, R`**Partial fractions:** $\dfrac{px + q}{(x - a)(x - b)} = \dfrac{A}{x - a} + \dfrac{B}{x - b}$.`]
      ],
      q: [
        { id: "q-fun-1", m: 3, q: [R`Mae $f(x) = 2x + 3$ a $g(x) = x^2$. Darganfyddwch $fg(2)$, $gf(2)$ a $f^{-1}(11)$.`, R`$f(x) = 2x + 3$ and $g(x) = x^2$. Find $fg(2)$, $gf(2)$ and $f^{-1}(11)$.`], a: [["$fg(2) =$", 11], ["$gf(2) =$", 49], ["$f^{-1}(11) =$", 4]],
          h: [R`Ar gyfer $fg(2)$: $g(2)$ yn gyntaf.`, R`For $fg(2)$: $g(2)$ first.`], s: [R`$fg(2) = f(4) = 11$`, R`$gf(2) = g(7) = 49$`, R`$f^{-1}(x) = \dfrac{x - 3}{2}$, so/felly $f^{-1}(11) = 4$`] },
        { id: "q-fun-2", m: 3, q: [R`Datryswch $|2x - 1| = 5$.`, R`Solve $|2x - 1| = 5$.`], a: [["$x =$", 3], ["$x =$", -2]], u: 1,
          h: [R`$2x - 1 = 5$ neu $2x - 1 = -5$`, R`$2x - 1 = 5$ or $2x - 1 = -5$`], s: [R`$2x - 1 = 5 \Rightarrow x = 3$`, R`$2x - 1 = -5 \Rightarrow x = -2$`] },
        { id: "q-fun-3", m: 3, q: [R`Ysgrifennwch $\dfrac{5x + 1}{(x - 1)(x + 1)}$ yn y ffurf $\dfrac{A}{x - 1} + \dfrac{B}{x + 1}$.`, R`Write $\dfrac{5x + 1}{(x - 1)(x + 1)}$ in the form $\dfrac{A}{x - 1} + \dfrac{B}{x + 1}$.`], a: [["$A =$", 3], ["$B =$", 2]],
          h: [R`$5x + 1 = A(x + 1) + B(x - 1)$; rhowch $x = 1$ ac $x = -1$.`, R`$5x + 1 = A(x + 1) + B(x - 1)$; put $x = 1$ and $x = -1$.`], s: [R`$x = 1$: $6 = 2A \Rightarrow A = 3$`, R`$x = -1$: $-4 = -2B \Rightarrow B = 2$`] }
      ],
      c: [
        [R`$fg(x)$`, R`$fg(x)$`, R`$f(g(x))$: $g$ yn gyntaf`, R`$f(g(x))$: $g$ first`],
        [R`Parth $f^{-1}$`, R`Domain of $f^{-1}$`, R`Amrediad $f$`, R`Range of $f$`],
        [R`Graff $y = f^{-1}(x)$`, R`Graph of $y = f^{-1}(x)$`, R`Adlewyrchiad $y = f(x)$ yn $y = x$`, R`Reflection of $y = f(x)$ in $y = x$`]
      ]
    },
    {
      id: "parametric", cy: "Hafaliadau parametrig", en: "Parametric equations",
      n: [
        [R`Cromlin $x = f(t)$, $y = g(t)$. I gael hafaliad Cartesaidd, dilëwch $t$.`, R`Curve $x = f(t)$, $y = g(t)$. To get a Cartesian equation, eliminate $t$.`],
        [R`$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$`, R`$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$`]
      ],
      q: [
        { id: "q-par-1", m: 3, q: [R`Mae cromlin wedi'i diffinio gan $x = t^2$, $y = 2t$. Darganfyddwch y graddiant pan fo $t = 2$.`, R`A curve is defined by $x = t^2$, $y = 2t$. Find the gradient when $t = 2$.`], a: [["", 0.5, 0.001]],
          h: [R`$\dfrac{dy}{dt} = 2$, $\dfrac{dx}{dt} = 2t$`, R`$\dfrac{dy}{dt} = 2$, $\dfrac{dx}{dt} = 2t$`], s: [R`$\dfrac{dy}{dx} = \dfrac{2}{2t} = \dfrac{1}{t}$`, R`$t = 2$: $\dfrac{1}{2}$`] },
        { id: "q-par-2", m: 2, q: [R`Ar gyfer yr un gromlin, mae'r hafaliad Cartesaidd yn $y^2 = kx$. Darganfyddwch $k$.`, R`For the same curve, the Cartesian equation is $y^2 = kx$. Find $k$.`], a: [["$k =$", 4]],
          h: [R`$t = \dfrac{y}{2}$`, R`$t = \dfrac{y}{2}$`], s: [R`$x = \left(\dfrac{y}{2}\right)^2 \Rightarrow y^2 = 4x$`] }
      ],
      c: [[R`$\dfrac{dy}{dx}$ (parametrig)`, R`$\dfrac{dy}{dx}$ (parametric)`, R`$\dfrac{dy/dt}{dx/dt}$`, R`$\dfrac{dy/dt}{dx/dt}$`]]
    },
    {
      id: "series", cy: "Dilyniannau a chyfresi", en: "Sequences and series",
      n: [
        [R`**Rhifyddol:** $u_n = a + (n - 1)d$, $\;S_n = \dfrac{n}{2}[2a + (n - 1)d]$.`, R`**Arithmetic:** $u_n = a + (n - 1)d$, $\;S_n = \dfrac{n}{2}[2a + (n - 1)d]$.`],
        [R`**Geometrig:** $u_n = ar^{n-1}$, $\;S_n = \dfrac{a(1 - r^n)}{1 - r}$, $\;S_\infty = \dfrac{a}{1 - r}$ os yw $|r| < 1$.`, R`**Geometric:** $u_n = ar^{n-1}$, $\;S_n = \dfrac{a(1 - r^n)}{1 - r}$, $\;S_\infty = \dfrac{a}{1 - r}$ if $|r| < 1$.`],
        [R`**Binomaidd ar gyfer unrhyw $n$:** $(1 + x)^n = 1 + nx + \dfrac{n(n-1)}{2!}x^2 + \cdots$, dilys pan fo $|x| < 1$.`, R`**Binomial for any $n$:** $(1 + x)^n = 1 + nx + \dfrac{n(n-1)}{2!}x^2 + \cdots$, valid when $|x| < 1$.`]
      ],
      q: [
        { id: "q-ser-1", m: 3, q: [R`Mae gan ddilyniant rhifyddol $a = 3$ a $d = 4$. Darganfyddwch yr 20fed term a swm yr 20 term cyntaf.`, R`An arithmetic sequence has $a = 3$ and $d = 4$. Find the 20th term and the sum of the first 20 terms.`], a: [["$u_{20} =$", 79], ["$S_{20} =$", 820]],
          h: [R`$u_{20} = 3 + 19 \times 4$`, R`$u_{20} = 3 + 19 \times 4$`], s: [R`$u_{20} = 3 + 76 = 79$`, R`$S_{20} = \dfrac{20}{2}(3 + 79) = 820$`] },
        { id: "q-ser-2", m: 2, q: [R`Darganfyddwch swm i anfeidredd y gyfres geometrig $12 + 6 + 3 + \cdots$.`, R`Find the sum to infinity of the geometric series $12 + 6 + 3 + \cdots$.`], a: [["", 24]],
          h: [R`$r = \dfrac{1}{2}$`, R`$r = \dfrac{1}{2}$`], s: [R`$S_\infty = \dfrac{12}{1 - 0.5} = 24$`] },
        { id: "q-ser-3", m: 2, q: [R`Enrhifwch $\displaystyle\sum_{r=1}^{10} (2r + 1)$.`, R`Evaluate $\displaystyle\sum_{r=1}^{10} (2r + 1)$.`], a: [["", 120]],
          h: [R`Rhifyddol gyda $a = 3$, $d = 2$, $n = 10$.`, R`Arithmetic with $a = 3$, $d = 2$, $n = 10$.`], s: [R`$S_{10} = \dfrac{10}{2}(3 + 21) = 120$`] },
        { id: "q-ser-4", m: 3, q: [R`Darganfyddwch gyfernod $x^2$ yn ehangiad $(1 + x)^{1/2}$.`, R`Find the coefficient of $x^2$ in the expansion of $(1 + x)^{1/2}$.`], a: [["", -0.125, 0.0001]],
          h: [R`$\dfrac{n(n-1)}{2}$ gydag $n = \tfrac{1}{2}$.`, R`$\dfrac{n(n-1)}{2}$ with $n = \tfrac{1}{2}$.`], s: [R`$\dfrac{\frac{1}{2} \times \left(-\frac{1}{2}\right)}{2} = -\dfrac{1}{8}$`] }
      ],
      c: [
        [R`$S_\infty$ geometrig`, R`Geometric $S_\infty$`, R`$\dfrac{a}{1 - r}$, $|r| < 1$`, R`$\dfrac{a}{1 - r}$, $|r| < 1$`],
        [R`$S_n$ rhifyddol`, R`Arithmetic $S_n$`, R`$\dfrac{n}{2}(a + l)$`, R`$\dfrac{n}{2}(a + l)$`],
        [R`Dilysrwydd $(1 + x)^n$, $n$ ddim yn gyfanrif`, R`Validity of $(1 + x)^n$, $n$ not an integer`, R`$|x| < 1$`, R`$|x| < 1$`]
      ]
    },
    {
      id: "trig2", cy: "Trigonometreg bellach", en: "Further trigonometry",
      n: [
        [R`**Radianau:** $\pi$ rad $= 180°$. Hyd arc $= r\theta$; arwynebedd sector $= \tfrac{1}{2}r^2\theta$.`, R`**Radians:** $\pi$ rad $= 180°$. Arc length $= r\theta$; sector area $= \tfrac{1}{2}r^2\theta$.`],
        [R`**Onglau dwbl:** $\sin 2A = 2\sin A\cos A$, $\;\cos 2A = 2\cos^2 A - 1 = 1 - 2\sin^2 A$.`, R`**Double angles:** $\sin 2A = 2\sin A\cos A$, $\;\cos 2A = 2\cos^2 A - 1 = 1 - 2\sin^2 A$.`],
        [R`**Ffurf R:** $a\sin x + b\cos x = R\sin(x + \alpha)$, lle $R = \sqrt{a^2 + b^2}$, $\tan\alpha = \dfrac{b}{a}$.`, R`**R form:** $a\sin x + b\cos x = R\sin(x + \alpha)$, where $R = \sqrt{a^2 + b^2}$, $\tan\alpha = \dfrac{b}{a}$.`],
        [R`$\sec x = \dfrac{1}{\cos x}$, $\;1 + \tan^2 x = \sec^2 x$. Onglau bach: $\sin\theta \approx \theta$, $\cos\theta \approx 1 - \tfrac{\theta^2}{2}$.`, R`$\sec x = \dfrac{1}{\cos x}$, $\;1 + \tan^2 x = \sec^2 x$. Small angles: $\sin\theta \approx \theta$, $\cos\theta \approx 1 - \tfrac{\theta^2}{2}$.`]
      ],
      q: [
        { id: "q-trig2-1", m: 2, q: [R`Mae gan sector radiws $6$ cm ac ongl $1.2$ rad. Darganfyddwch hyd yr arc a'r arwynebedd.`, R`A sector has radius $6$ cm and angle $1.2$ rad. Find the arc length and the area.`], a: [["Arc", 7.2, 0.001], ["Arwynebedd|Area", 21.6, 0.001]],
          h: [R`$r\theta$ a $\tfrac{1}{2}r^2\theta$`, R`$r\theta$ and $\tfrac{1}{2}r^2\theta$`], s: [R`$6 \times 1.2 = 7.2$ cm`, R`$\tfrac{1}{2} \times 36 \times 1.2 = 21.6$ cm$^2$`] },
        { id: "q-trig2-2", m: 3, q: [R`Mae $\cos x = 0.6$ ac mae $x$ yn llym. Darganfyddwch $\sin 2x$ a $\cos 2x$.`, R`$\cos x = 0.6$ and $x$ is acute. Find $\sin 2x$ and $\cos 2x$.`], a: [[R`$\sin 2x =$`, 0.96, 0.001], [R`$\cos 2x =$`, -0.28, 0.001]],
          h: [R`$\sin x = 0.8$ (triongl 3–4–5).`, R`$\sin x = 0.8$ (3–4–5 triangle).`], s: [R`$\sin 2x = 2(0.8)(0.6) = 0.96$`, R`$\cos 2x = 2(0.36) - 1 = -0.28$`] },
        { id: "q-trig2-3", m: 4, q: [R`Ysgrifennwch $3\sin x + 4\cos x$ yn y ffurf $R\sin(x + \alpha)$, gydag $\alpha$ mewn radianau i 3 lle degol. Nodwch y gwerth mwyaf.`, R`Write $3\sin x + 4\cos x$ in the form $R\sin(x + \alpha)$, with $\alpha$ in radians to 3 decimal places. State the maximum value.`], a: [["$R =$", 5], [R`$\alpha =$`, 0.927, 0.0005], ["Macs|Max", 5]],
          h: [R`$R\cos\alpha = 3$, $R\sin\alpha = 4$`, R`$R\cos\alpha = 3$, $R\sin\alpha = 4$`], s: [R`$R = \sqrt{9 + 16} = 5$`, R`$\tan\alpha = \dfrac{4}{3} \Rightarrow \alpha \approx 0.927$`, R`Max $= R = 5$`] }
      ],
      c: [
        [R`$\sin 2A$`, R`$\sin 2A$`, R`$2\sin A\cos A$`, R`$2\sin A\cos A$`],
        [R`$\cos 2A$`, R`$\cos 2A$`, R`$\cos^2 A - \sin^2 A$`, R`$\cos^2 A - \sin^2 A$`],
        ["Arwynebedd sector", "Sector area", R`$\tfrac{1}{2}r^2\theta$`, R`$\tfrac{1}{2}r^2\theta$`],
        [R`$1 + \tan^2 x$`, R`$1 + \tan^2 x$`, R`$\sec^2 x$`, R`$\sec^2 x$`]
      ]
    },
    {
      id: "diff2", cy: "Differu pellach", en: "Further differentiation",
      n: [
        [R`$\dfrac{d}{dx}e^{kx} = ke^{kx}$, $\;\dfrac{d}{dx}\ln x = \dfrac{1}{x}$, $\;\dfrac{d}{dx}\sin x = \cos x$, $\;\dfrac{d}{dx}\cos x = -\sin x$.`, R`$\dfrac{d}{dx}e^{kx} = ke^{kx}$, $\;\dfrac{d}{dx}\ln x = \dfrac{1}{x}$, $\;\dfrac{d}{dx}\sin x = \cos x$, $\;\dfrac{d}{dx}\cos x = -\sin x$.`],
        [R`**Rheol y gadwyn:** $\dfrac{dy}{dx} = \dfrac{dy}{du} \times \dfrac{du}{dx}$. **Lluoswm:** $(uv)' = u'v + uv'$. **Cyniferydd:** $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.`, R`**Chain rule:** $\dfrac{dy}{dx} = \dfrac{dy}{du} \times \dfrac{du}{dx}$. **Product:** $(uv)' = u'v + uv'$. **Quotient:** $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.`],
        [R`**Differu ymhlyg:** differwch bob term o ran $x$; mae $y^2$ yn rhoi $2y\dfrac{dy}{dx}$.`, R`**Implicit differentiation:** differentiate every term with respect to $x$; $y^2$ gives $2y\dfrac{dy}{dx}$.`],
        [R`**Pwynt ffurfdro:** $\dfrac{d^2y}{dx^2} = 0$ ac mae'n newid arwydd.`, R`**Point of inflection:** $\dfrac{d^2y}{dx^2} = 0$ and it changes sign.`]
      ],
      q: [
        { id: "q-diff2-1", m: 2, q: [R`Mae $y = (3x + 1)^4$. Darganfyddwch $\dfrac{dy}{dx}$ pan fo $x = 0$.`, R`$y = (3x + 1)^4$. Find $\dfrac{dy}{dx}$ when $x = 0$.`], a: [["", 12]],
          h: [R`Rheol y gadwyn.`, R`Chain rule.`], s: [R`$\dfrac{dy}{dx} = 4(3x + 1)^3 \times 3 = 12(3x + 1)^3$`, R`$x = 0$: $12$`] },
        { id: "q-diff2-2", m: 3, q: [R`Mae $y = x^2 e^x$. Darganfyddwch $\dfrac{dy}{dx}$ pan fo $x = 1$, yn gywir i 2 le degol.`, R`$y = x^2 e^x$. Find $\dfrac{dy}{dx}$ when $x = 1$, correct to 2 decimal places.`], a: [["", 8.15, 0.005]],
          h: [R`Rheol y lluoswm.`, R`Product rule.`], s: [R`$\dfrac{dy}{dx} = 2xe^x + x^2e^x$`, R`$x = 1$: $3e \approx 8.15$`] },
        { id: "q-diff2-3", m: 3, q: [R`Mae $y = \dfrac{\ln x}{x}$. Darganfyddwch $\dfrac{dy}{dx}$ pan fo $x = 1$.`, R`$y = \dfrac{\ln x}{x}$. Find $\dfrac{dy}{dx}$ when $x = 1$.`], a: [["", 1]],
          h: [R`Rheol y cyniferydd.`, R`Quotient rule.`], s: [R`$\dfrac{dy}{dx} = \dfrac{\frac{1}{x} \cdot x - \ln x}{x^2} = \dfrac{1 - \ln x}{x^2}$`, R`$x = 1$: $\dfrac{1 - 0}{1} = 1$`] },
        { id: "q-diff2-4", m: 3, q: [R`Darganfyddwch raddiant y cylch $x^2 + y^2 = 25$ yn y pwynt $(3, 4)$.`, R`Find the gradient of the circle $x^2 + y^2 = 25$ at the point $(3, 4)$.`], a: [["", -0.75, 0.001]],
          h: [R`$2x + 2y\dfrac{dy}{dx} = 0$`, R`$2x + 2y\dfrac{dy}{dx} = 0$`], s: [R`$\dfrac{dy}{dx} = -\dfrac{x}{y} = -\dfrac{3}{4}$`] }
      ],
      c: [
        [R`$\dfrac{d}{dx}\ln x$`, R`$\dfrac{d}{dx}\ln x$`, R`$\dfrac{1}{x}$`, R`$\dfrac{1}{x}$`],
        ["Rheol y lluoswm", "Product rule", R`$u'v + uv'$`, R`$u'v + uv'$`],
        ["Rheol y cyniferydd", "Quotient rule", R`$\dfrac{u'v - uv'}{v^2}$`, R`$\dfrac{u'v - uv'}{v^2}$`],
        [R`$\dfrac{d}{dx}(y^2)$`, R`$\dfrac{d}{dx}(y^2)$`, R`$2y\dfrac{dy}{dx}$`, R`$2y\dfrac{dy}{dx}$`]
      ]
    },
    {
      id: "int2", cy: "Integru pellach", en: "Further integration",
      n: [
        [R`$\displaystyle\int e^{kx}dx = \tfrac{1}{k}e^{kx} + c$, $\;\displaystyle\int \tfrac{1}{x}dx = \ln|x| + c$, $\;\displaystyle\int \cos x\,dx = \sin x + c$.`, R`$\displaystyle\int e^{kx}dx = \tfrac{1}{k}e^{kx} + c$, $\;\displaystyle\int \tfrac{1}{x}dx = \ln|x| + c$, $\;\displaystyle\int \cos x\,dx = \sin x + c$.`],
        [R`**Integru fesul rhan:** $\displaystyle\int u\frac{dv}{dx}dx = uv - \int v\frac{du}{dx}dx$.`, R`**Integration by parts:** $\displaystyle\int u\frac{dv}{dx}dx = uv - \int v\frac{du}{dx}dx$.`],
        [R`**Amnewid:** dewiswch $u$, newidiwch $dx$ a'r terfannau.`, R`**Substitution:** choose $u$, change $dx$ and the limits.`],
        [R`**Hafaliadau differol gwahanadwy:** $\dfrac{dy}{dx} = f(x)g(y) \Rightarrow \displaystyle\int \frac{1}{g(y)}dy = \int f(x)\,dx$.`, R`**Separable differential equations:** $\dfrac{dy}{dx} = f(x)g(y) \Rightarrow \displaystyle\int \frac{1}{g(y)}dy = \int f(x)\,dx$.`]
      ],
      q: [
        { id: "q-int2-1", m: 2, q: [R`Enrhifwch $\displaystyle\int_0^1 e^{2x}\,dx$ yn gywir i 2 le degol.`, R`Evaluate $\displaystyle\int_0^1 e^{2x}\,dx$ correct to 2 decimal places.`], a: [["", 3.19, 0.005]],
          h: R`$\left[\tfrac{1}{2}e^{2x}\right]_0^1$`, s: [R`$\tfrac{1}{2}(e^2 - 1) \approx 3.19$`] },
        { id: "q-int2-2", m: 4, q: [R`Defnyddiwch integru fesul rhan i enrhifo $\displaystyle\int_0^1 xe^x\,dx$.`, R`Use integration by parts to evaluate $\displaystyle\int_0^1 xe^x\,dx$.`], a: [["", 1]],
          h: R`$u = x$, $\dfrac{dv}{dx} = e^x$`, s: [R`$[xe^x]_0^1 - \displaystyle\int_0^1 e^x\,dx = e - (e - 1)$`, R`$= 1$`] },
        { id: "q-int2-3", m: 4, q: [R`Defnyddiwch yr amnewid $u = x^2 + 1$ i enrhifo $\displaystyle\int_0^1 2x(x^2 + 1)^3\,dx$.`, R`Use the substitution $u = x^2 + 1$ to evaluate $\displaystyle\int_0^1 2x(x^2 + 1)^3\,dx$.`], a: [["", 3.75, 0.001]],
          h: R`$du = 2x\,dx$; terfannau/limits $1 \to 2$`, s: [R`$\displaystyle\int_1^2 u^3\,du = \left[\tfrac{u^4}{4}\right]_1^2$`, R`$= 4 - \tfrac{1}{4} = 3.75$`] },
        { id: "q-int2-4", m: 4, q: [R`Datryswch $\dfrac{dy}{dx} = 2y$ gyda $y = 3$ pan fo $x = 0$. Darganfyddwch $y$ pan fo $x = 1$, yn gywir i 2 le degol.`, R`Solve $\dfrac{dy}{dx} = 2y$ with $y = 3$ when $x = 0$. Find $y$ when $x = 1$, correct to 2 decimal places.`], a: [["$y =$", 22.17, 0.005]],
          h: R`$\displaystyle\int \frac{1}{y}dy = \int 2\,dx$`, s: [R`$\ln y = 2x + c \Rightarrow y = Ae^{2x}$`, R`$A = 3$`, R`$y = 3e^2 \approx 22.17$`] }
      ],
      c: [
        [R`$\displaystyle\int \tfrac{1}{x}dx$`, R`$\displaystyle\int \tfrac{1}{x}dx$`, R`$\ln|x| + c$`, R`$\ln|x| + c$`],
        ["Integru fesul rhan", "Integration by parts", R`$uv - \displaystyle\int v\,u'\,dx$`, R`$uv - \displaystyle\int v\,u'\,dx$`],
        [R`$\displaystyle\int \sin x\,dx$`, R`$\displaystyle\int \sin x\,dx$`, R`$-\cos x + c$`, R`$-\cos x + c$`]
      ]
    },
    {
      id: "numerical", cy: "Dulliau rhifiadol", en: "Numerical methods",
      n: [
        [R`**Newid arwydd:** os yw $f(a)$ a $f(b)$ â gwahanol arwyddion ac mae $f$ yn ddi-dor, mae gwreiddyn rhwng $a$ a $b$.`, R`**Change of sign:** if $f(a)$ and $f(b)$ have different signs and $f$ is continuous, there is a root between $a$ and $b$.`],
        [R`**Iteriad:** $x_{n+1} = g(x_n)$. Diagramau grisiau a gwe pry cop.`, R`**Iteration:** $x_{n+1} = g(x_n)$. Staircase and cobweb diagrams.`],
        [R`**Newton–Raphson:** $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$.`, R`**Newton–Raphson:** $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$.`],
        [R`**Rheol trapesiwm:** $\displaystyle\int_a^b y\,dx \approx \tfrac{h}{2}[y_0 + 2(y_1 + \cdots + y_{n-1}) + y_n]$.`, R`**Trapezium rule:** $\displaystyle\int_a^b y\,dx \approx \tfrac{h}{2}[y_0 + 2(y_1 + \cdots + y_{n-1}) + y_n]$.`]
      ],
      q: [
        { id: "q-num-1", m: 3, q: [R`Mae $f(x) = x^3 - x - 1$. Defnyddiwch Newton–Raphson gydag $x_0 = 1.5$ i ddarganfod $x_1$ yn gywir i 4 lle degol.`, R`$f(x) = x^3 - x - 1$. Use Newton–Raphson with $x_0 = 1.5$ to find $x_1$ correct to 4 decimal places.`], a: [["$x_1 =$", 1.3478, 0.00005]],
          h: R`$f'(x) = 3x^2 - 1$`, s: [R`$f(1.5) = 0.875$, $f'(1.5) = 5.75$`, R`$x_1 = 1.5 - \dfrac{0.875}{5.75} \approx 1.3478$`] },
        { id: "q-num-2", m: 3, q: [R`Defnyddiwch $x_{n+1} = \sqrt[3]{x_n + 1}$ gydag $x_0 = 1$ i ddarganfod $x_3$ yn gywir i 4 lle degol.`, R`Use $x_{n+1} = \sqrt[3]{x_n + 1}$ with $x_0 = 1$ to find $x_3$ correct to 4 decimal places.`], a: [["$x_3 =$", 1.3224, 0.00005]],
          h: R`$x_1 = \sqrt[3]{2}$`, s: [R`$x_1 = 1.2599$, $x_2 = 1.3123$, $x_3 = 1.3224$`] },
        { id: "q-num-3", m: 3, q: [R`Defnyddiwch y rheol trapesiwm gyda $4$ stribed i amcangyfrif $\displaystyle\int_0^2 x^2\,dx$.`, R`Use the trapezium rule with $4$ strips to estimate $\displaystyle\int_0^2 x^2\,dx$.`], a: [["", 2.75, 0.001]],
          h: R`$h = 0.5$; $y = 0, 0.25, 1, 2.25, 4$`, s: [R`$\tfrac{0.5}{2}[0 + 2(0.25 + 1 + 2.25) + 4]$`, R`$= 0.25 \times 11 = 2.75$`] }
      ],
      c: [
        ["Newton–Raphson", "Newton–Raphson", R`$x_n - \dfrac{f(x_n)}{f'(x_n)}$`, R`$x_n - \dfrac{f(x_n)}{f'(x_n)}$`],
        ["Rheol trapesiwm", "Trapezium rule", R`$\tfrac{h}{2}[y_0 + 2(\ldots) + y_n]$`, R`$\tfrac{h}{2}[y_0 + 2(\ldots) + y_n]$`]
      ]
    }
  ]
});
