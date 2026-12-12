// Content for the test site. All questions are original, written in the style of
// WJEC AS Mathematics Unit 1 (Pure). Welsh is a first draft and must be checked
// by a fluent speaker before anyone else uses it.
//
// Answer fields: each question has `answers`, a list of boxes the student fills in.
// `unordered: true` means the boxes can be filled in any order (e.g. two roots).
// `tol` is the allowed difference from the exact value.

const R = String.raw;

window.CONTENT = {
  topics: [
    {
      id: "quadratics",
      title: { cy: "Hafaliadau cwadratig", en: "Quadratic equations" },
      spec: { cy: "Uned 1: Algebra a ffwythiannau", en: "Unit 1: Algebra and functions" },
      notes: {
        cy: [
          R`Mae gan bob hafaliad cwadratig y ffurf $ax^2 + bx + c = 0$, lle mae $a \neq 0$.`,
          R`**Ffactorio:** os yw $(x-p)(x-q)=0$, yna $x = p$ neu $x = q$.`,
          R`**Y fformiwla:** $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.`,
          R`**Cwblhau'r sgwâr:** $x^2 + bx + c = \left(x + \tfrac{b}{2}\right)^2 + c - \tfrac{b^2}{4}$. Mae'r ffurf hon yn rhoi'r pwynt troi.`,
          R`**Y gwahanolyn** yw $b^2 - 4ac$. Os yw'n bositif mae dau wreiddyn real gwahanol; os yw'n sero mae un gwreiddyn (ailadroddus); os yw'n negatif does dim gwreiddiau real.`
        ],
        en: [
          R`Every quadratic equation has the form $ax^2 + bx + c = 0$, where $a \neq 0$.`,
          R`**Factorising:** if $(x-p)(x-q)=0$, then $x = p$ or $x = q$.`,
          R`**The formula:** $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.`,
          R`**Completing the square:** $x^2 + bx + c = \left(x + \tfrac{b}{2}\right)^2 + c - \tfrac{b^2}{4}$. This form gives the turning point.`,
          R`**The discriminant** is $b^2 - 4ac$. If it is positive there are two distinct real roots; if it is zero there is one (repeated) root; if it is negative there are no real roots.`
        ]
      },
      questions: [
        {
          id: "q-quad-1", marks: 2,
          q: { cy: R`Datryswch yr hafaliad $x^2 - 5x + 6 = 0$.`, en: R`Solve the equation $x^2 - 5x + 6 = 0$.` },
          answers: [
            { label: { cy: "$x =$", en: "$x =$" }, value: 2, tol: 0 },
            { label: { cy: "neu $x =$", en: "or $x =$" }, value: 3, tol: 0 }
          ],
          unordered: true,
          hint: { cy: R`Chwiliwch am ddau rif sy'n lluosi i roi $6$ ac yn adio i roi $-5$.`, en: R`Look for two numbers that multiply to $6$ and add to $-5$.` },
          solution: {
            cy: [R`$x^2 - 5x + 6 = (x-2)(x-3)$`, R`Felly $(x-2)(x-3) = 0$`, R`$x = 2$ neu $x = 3$`],
            en: [R`$x^2 - 5x + 6 = (x-2)(x-3)$`, R`So $(x-2)(x-3) = 0$`, R`$x = 2$ or $x = 3$`]
          }
        },
        {
          id: "q-quad-2", marks: 2,
          q: {
            cy: R`Darganfyddwch werth gwahanolyn $2x^2 + 3x - 5$. Faint o wreiddiau real sydd gan $2x^2 + 3x - 5 = 0$?`,
            en: R`Find the value of the discriminant of $2x^2 + 3x - 5$. How many real roots does $2x^2 + 3x - 5 = 0$ have?`
          },
          answers: [
            { label: { cy: "Gwahanolyn $=$", en: "Discriminant $=$" }, value: 49, tol: 0 },
            { label: { cy: "Nifer y gwreiddiau real", en: "Number of real roots" }, value: 2, tol: 0 }
          ],
          hint: { cy: R`Defnyddiwch $b^2 - 4ac$ gydag $a = 2$, $b = 3$, $c = -5$.`, en: R`Use $b^2 - 4ac$ with $a = 2$, $b = 3$, $c = -5$.` },
          solution: {
            cy: [R`$b^2 - 4ac = 3^2 - 4(2)(-5) = 9 + 40 = 49$`, R`Mae $49 > 0$, felly mae **dau** wreiddyn real gwahanol.`],
            en: [R`$b^2 - 4ac = 3^2 - 4(2)(-5) = 9 + 40 = 49$`, R`$49 > 0$, so there are **two** distinct real roots.`]
          }
        },
        {
          id: "q-quad-3", marks: 3,
          q: {
            cy: R`Ysgrifennwch $x^2 + 6x + 11$ yn y ffurf $(x + a)^2 + b$, lle mae $a$ a $b$ yn gysonion. Yna nodwch werth lleiaf $x^2 + 6x + 11$.`,
            en: R`Write $x^2 + 6x + 11$ in the form $(x + a)^2 + b$, where $a$ and $b$ are constants. Then state the minimum value of $x^2 + 6x + 11$.`
          },
          answers: [
            { label: { cy: "$a =$", en: "$a =$" }, value: 3, tol: 0 },
            { label: { cy: "$b =$", en: "$b =$" }, value: 2, tol: 0 },
            { label: { cy: "Gwerth lleiaf $=$", en: "Minimum value $=$" }, value: 2, tol: 0 }
          ],
          hint: { cy: R`Haneriwch gyfernod $x$: $(x + 3)^2 = x^2 + 6x + 9$.`, en: R`Halve the coefficient of $x$: $(x + 3)^2 = x^2 + 6x + 9$.` },
          solution: {
            cy: [R`$(x+3)^2 = x^2 + 6x + 9$`, R`Felly $x^2 + 6x + 11 = (x+3)^2 + 2$, sef $a = 3$, $b = 2$`, R`Mae $(x+3)^2 \geq 0$, felly'r gwerth lleiaf yw $2$, pan fo $x = -3$.`],
            en: [R`$(x+3)^2 = x^2 + 6x + 9$`, R`So $x^2 + 6x + 11 = (x+3)^2 + 2$, giving $a = 3$, $b = 2$`, R`$(x+3)^2 \geq 0$, so the minimum value is $2$, when $x = -3$.`]
          }
        },
        {
          id: "q-quad-4", marks: 4,
          q: {
            cy: R`Mae gan yr hafaliad $x^2 + kx + 9 = 0$ ddim gwreiddiau real. Darganfyddwch amrediad gwerthoedd posibl $k$.`,
            en: R`The equation $x^2 + kx + 9 = 0$ has no real roots. Find the range of possible values of $k$.`
          },
          answers: [
            { label: { cy: "Mae $k$ yn fwy na", en: "$k$ is greater than" }, value: -6, tol: 0 },
            { label: { cy: "ac yn llai na", en: "and less than" }, value: 6, tol: 0 }
          ],
          hint: { cy: R`Dim gwreiddiau real: $b^2 - 4ac < 0$.`, en: R`No real roots: $b^2 - 4ac < 0$.` },
          solution: {
            cy: [R`Dim gwreiddiau real, felly $k^2 - 4(1)(9) < 0$`, R`$k^2 < 36$`, R`$-6 < k < 6$`],
            en: [R`No real roots, so $k^2 - 4(1)(9) < 0$`, R`$k^2 < 36$`, R`$-6 < k < 6$`]
          }
        },
        {
          id: "q-quad-5", marks: 3,
          q: {
            cy: R`Datryswch $3x^2 - 2x - 4 = 0$. Rhowch eich atebion yn gywir i 2 le degol.`,
            en: R`Solve $3x^2 - 2x - 4 = 0$. Give your answers correct to 2 decimal places.`
          },
          answers: [
            { label: { cy: "$x =$", en: "$x =$" }, value: 1.54, tol: 0.005 },
            { label: { cy: "neu $x =$", en: "or $x =$" }, value: -0.87, tol: 0.005 }
          ],
          unordered: true,
          hint: { cy: R`Nid yw'n ffactorio'n daclus, felly defnyddiwch y fformiwla gydag $a = 3$, $b = -2$, $c = -4$.`, en: R`It doesn't factorise neatly, so use the formula with $a = 3$, $b = -2$, $c = -4$.` },
          solution: {
            cy: [R`$x = \dfrac{2 \pm \sqrt{(-2)^2 - 4(3)(-4)}}{2(3)} = \dfrac{2 \pm \sqrt{52}}{6}$`, R`$\sqrt{52} \approx 7.2111$`, R`$x \approx \dfrac{9.2111}{6} = 1.54$ neu $x \approx \dfrac{-5.2111}{6} = -0.87$`],
            en: [R`$x = \dfrac{2 \pm \sqrt{(-2)^2 - 4(3)(-4)}}{2(3)} = \dfrac{2 \pm \sqrt{52}}{6}$`, R`$\sqrt{52} \approx 7.2111$`, R`$x \approx \dfrac{9.2111}{6} = 1.54$ or $x \approx \dfrac{-5.2111}{6} = -0.87$`]
          }
        }
      ],
      cards: [
        { front: { cy: "Y fformiwla gwadratig", en: "The quadratic formula" }, back: { cy: R`$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$`, en: R`$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$` } },
        { front: { cy: "Y gwahanolyn", en: "The discriminant" }, back: { cy: R`$b^2 - 4ac$`, en: R`$b^2 - 4ac$` } },
        { front: { cy: R`$b^2 - 4ac < 0$ yn golygu…`, en: R`$b^2 - 4ac < 0$ means…` }, back: { cy: "Dim gwreiddiau real", en: "No real roots" } },
        { front: { cy: R`$b^2 - 4ac = 0$ yn golygu…`, en: R`$b^2 - 4ac = 0$ means…` }, back: { cy: "Un gwreiddyn ailadroddus", en: "One repeated root" } },
        { front: { cy: R`Cwblhewch y sgwâr: $x^2 + 2px$`, en: R`Complete the square: $x^2 + 2px$` }, back: { cy: R`$(x + p)^2 - p^2$`, en: R`$(x + p)^2 - p^2$` } }
      ]
    },
    {
      id: "differentiation",
      title: { cy: "Differu", en: "Differentiation" },
      spec: { cy: "Uned 1: Differu", en: "Unit 1: Differentiation" },
      notes: {
        cy: [
          R`**Y rheol sylfaenol:** os yw $y = ax^n$, yna $\dfrac{dy}{dx} = nax^{n-1}$. Mae hyn yn wir i unrhyw bŵer $n$, gan gynnwys ffracsiynau a rhifau negatif.`,
          R`Mae $\dfrac{dy}{dx}$ yn rhoi **graddiant** y gromlin ar unrhyw bwynt.`,
          R`**Tangiad:** darganfyddwch y graddiant $m$ ar y pwynt, yna defnyddiwch $y - y_1 = m(x - x_1)$.`,
          R`**Pwyntiau arhosol:** lle mae $\dfrac{dy}{dx} = 0$. Os yw $\dfrac{d^2y}{dx^2} < 0$ mae'n bwynt macsimwm; os yw $\dfrac{d^2y}{dx^2} > 0$ mae'n bwynt minimwm.`,
          R`Ysgrifennwch israddau fel pwerau cyn differu: $\sqrt{x} = x^{1/2}$.`
        ],
        en: [
          R`**The basic rule:** if $y = ax^n$, then $\dfrac{dy}{dx} = nax^{n-1}$. This holds for any power $n$, including fractions and negative numbers.`,
          R`$\dfrac{dy}{dx}$ gives the **gradient** of the curve at any point.`,
          R`**Tangent:** find the gradient $m$ at the point, then use $y - y_1 = m(x - x_1)$.`,
          R`**Stationary points:** where $\dfrac{dy}{dx} = 0$. If $\dfrac{d^2y}{dx^2} < 0$ it is a maximum; if $\dfrac{d^2y}{dx^2} > 0$ it is a minimum.`,
          R`Write roots as powers before differentiating: $\sqrt{x} = x^{1/2}$.`
        ]
      },
      questions: [
        {
          id: "q-diff-1", marks: 3,
          q: {
            cy: R`O wybod bod $y = 4x^3 - 2x^2 + 7x - 1$, darganfyddwch werth $\dfrac{dy}{dx}$ pan fo $x = 2$.`,
            en: R`Given that $y = 4x^3 - 2x^2 + 7x - 1$, find the value of $\dfrac{dy}{dx}$ when $x = 2$.`
          },
          answers: [{ label: { cy: R`$\dfrac{dy}{dx} =$`, en: R`$\dfrac{dy}{dx} =$` }, value: 47, tol: 0 }],
          hint: { cy: R`Differwch bob term ar wahân, yna amnewidiwch $x = 2$.`, en: R`Differentiate each term separately, then substitute $x = 2$.` },
          solution: {
            cy: [R`$\dfrac{dy}{dx} = 12x^2 - 4x + 7$`, R`Pan fo $x = 2$: $12(4) - 4(2) + 7 = 48 - 8 + 7 = 47$`],
            en: [R`$\dfrac{dy}{dx} = 12x^2 - 4x + 7$`, R`When $x = 2$: $12(4) - 4(2) + 7 = 48 - 8 + 7 = 47$`]
          }
        },
        {
          id: "q-diff-2", marks: 4,
          q: {
            cy: R`Mae'r gromlin $C$ â'r hafaliad $y = x^2 - 3x$. Darganfyddwch hafaliad y tangiad i $C$ ar y pwynt lle mae $x = 5$, yn y ffurf $y = mx + c$.`,
            en: R`The curve $C$ has equation $y = x^2 - 3x$. Find the equation of the tangent to $C$ at the point where $x = 5$, in the form $y = mx + c$.`
          },
          answers: [
            { label: { cy: "$m =$", en: "$m =$" }, value: 7, tol: 0 },
            { label: { cy: "$c =$", en: "$c =$" }, value: -25, tol: 0 }
          ],
          hint: { cy: R`Darganfyddwch y graddiant ($\dfrac{dy}{dx}$ pan fo $x = 5$) a chyfesuryn-$y$ y pwynt yn gyntaf.`, en: R`First find the gradient ($\dfrac{dy}{dx}$ when $x = 5$) and the $y$-coordinate of the point.` },
          solution: {
            cy: [R`$\dfrac{dy}{dx} = 2x - 3$, felly pan fo $x = 5$, $m = 7$`, R`Pan fo $x = 5$, $y = 25 - 15 = 10$`, R`$y - 10 = 7(x - 5)$`, R`$y = 7x - 25$`],
            en: [R`$\dfrac{dy}{dx} = 2x - 3$, so when $x = 5$, $m = 7$`, R`When $x = 5$, $y = 25 - 15 = 10$`, R`$y - 10 = 7(x - 5)$`, R`$y = 7x - 25$`]
          }
        },
        {
          id: "q-diff-3", marks: 4,
          q: {
            cy: R`Darganfyddwch gyfesurynnau-$x$ pwyntiau arhosol y gromlin $y = x^3 - 3x^2 - 9x + 2$.`,
            en: R`Find the $x$-coordinates of the stationary points of the curve $y = x^3 - 3x^2 - 9x + 2$.`
          },
          answers: [
            { label: { cy: "$x =$", en: "$x =$" }, value: 3, tol: 0 },
            { label: { cy: "a $x =$", en: "and $x =$" }, value: -1, tol: 0 }
          ],
          unordered: true,
          hint: { cy: R`Gosodwch $\dfrac{dy}{dx} = 0$ a ffactoriwch.`, en: R`Set $\dfrac{dy}{dx} = 0$ and factorise.` },
          solution: {
            cy: [R`$\dfrac{dy}{dx} = 3x^2 - 6x - 9$`, R`$3x^2 - 6x - 9 = 0 \Rightarrow x^2 - 2x - 3 = 0$`, R`$(x - 3)(x + 1) = 0$`, R`$x = 3$ neu $x = -1$`],
            en: [R`$\dfrac{dy}{dx} = 3x^2 - 6x - 9$`, R`$3x^2 - 6x - 9 = 0 \Rightarrow x^2 - 2x - 3 = 0$`, R`$(x - 3)(x + 1) = 0$`, R`$x = 3$ or $x = -1$`]
          }
        },
        {
          id: "q-diff-4", marks: 3,
          q: {
            cy: R`Ar gyfer yr un gromlin, $y = x^3 - 3x^2 - 9x + 2$, darganfyddwch gyfesuryn-$y$ y pwynt macsimwm.`,
            en: R`For the same curve, $y = x^3 - 3x^2 - 9x + 2$, find the $y$-coordinate of the maximum point.`
          },
          answers: [{ label: { cy: "$y =$", en: "$y =$" }, value: 7, tol: 0 }],
          hint: { cy: R`Defnyddiwch $\dfrac{d^2y}{dx^2}$ i ddewis pa bwynt arhosol yw'r macsimwm.`, en: R`Use $\dfrac{d^2y}{dx^2}$ to decide which stationary point is the maximum.` },
          solution: {
            cy: [R`$\dfrac{d^2y}{dx^2} = 6x - 6$`, R`Pan fo $x = -1$: $6(-1) - 6 = -12 < 0$, felly pwynt macsimwm yw hwn`, R`$y = (-1)^3 - 3(-1)^2 - 9(-1) + 2 = -1 - 3 + 9 + 2 = 7$`],
            en: [R`$\dfrac{d^2y}{dx^2} = 6x - 6$`, R`When $x = -1$: $6(-1) - 6 = -12 < 0$, so this is the maximum`, R`$y = (-1)^3 - 3(-1)^2 - 9(-1) + 2 = -1 - 3 + 9 + 2 = 7$`]
          }
        },
        {
          id: "q-diff-5", marks: 3,
          q: {
            cy: R`O wybod bod $y = 6\sqrt{x}$, darganfyddwch werth $\dfrac{dy}{dx}$ pan fo $x = 9$.`,
            en: R`Given that $y = 6\sqrt{x}$, find the value of $\dfrac{dy}{dx}$ when $x = 9$.`
          },
          answers: [{ label: { cy: R`$\dfrac{dy}{dx} =$`, en: R`$\dfrac{dy}{dx} =$` }, value: 1, tol: 0 }],
          hint: { cy: R`Ysgrifennwch $6\sqrt{x}$ fel $6x^{1/2}$.`, en: R`Write $6\sqrt{x}$ as $6x^{1/2}$.` },
          solution: {
            cy: [R`$y = 6x^{1/2}$`, R`$\dfrac{dy}{dx} = 3x^{-1/2} = \dfrac{3}{\sqrt{x}}$`, R`Pan fo $x = 9$: $\dfrac{3}{3} = 1$`],
            en: [R`$y = 6x^{1/2}$`, R`$\dfrac{dy}{dx} = 3x^{-1/2} = \dfrac{3}{\sqrt{x}}$`, R`When $x = 9$: $\dfrac{3}{3} = 1$`]
          }
        }
      ],
      cards: [
        { front: { cy: R`Differwch $ax^n$`, en: R`Differentiate $ax^n$` }, back: { cy: R`$nax^{n-1}$`, en: R`$nax^{n-1}$` } },
        { front: { cy: "Beth mae $\\dfrac{dy}{dx}$ yn ei roi?", en: "What does $\\dfrac{dy}{dx}$ give?" }, back: { cy: "Graddiant y gromlin", en: "The gradient of the curve" } },
        { front: { cy: "Pwynt arhosol", en: "Stationary point" }, back: { cy: R`Lle mae $\dfrac{dy}{dx} = 0$`, en: R`Where $\dfrac{dy}{dx} = 0$` } },
        { front: { cy: R`$\dfrac{d^2y}{dx^2} < 0$ ar bwynt arhosol`, en: R`$\dfrac{d^2y}{dx^2} < 0$ at a stationary point` }, back: { cy: "Pwynt macsimwm", en: "Maximum point" } },
        { front: { cy: "Hafaliad llinell syth trwy $(x_1, y_1)$", en: "Equation of a straight line through $(x_1, y_1)$" }, back: { cy: R`$y - y_1 = m(x - x_1)$`, en: R`$y - y_1 = m(x - x_1)$` } }
      ]
    },
    {
      id: "integration",
      title: { cy: "Integru", en: "Integration" },
      spec: { cy: "Uned 1: Integru", en: "Unit 1: Integration" },
      notes: {
        cy: [
          R`**Y rheol sylfaenol:** $\displaystyle\int ax^n \, dx = \dfrac{ax^{n+1}}{n+1} + c$, ar gyfer $n \neq -1$.`,
          R`Peidiwch ag anghofio'r **cysonyn integru** $+\,c$ ar gyfer integrynnau amhendant.`,
          R`**Integryn pendant:** $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$, lle mae $F$ yn integryn i $f$.`,
          R`Mae integryn pendant yn rhoi'r **arwynebedd** rhwng y gromlin a'r echelin-$x$, ond mae arwynebedd o dan yr echelin yn cyfrif yn negatif.`,
          R`Os ydych yn gwybod $\dfrac{dy}{dx}$ ac un pwynt ar y gromlin, integrwch, yna defnyddiwch y pwynt i ddarganfod $c$.`
        ],
        en: [
          R`**The basic rule:** $\displaystyle\int ax^n \, dx = \dfrac{ax^{n+1}}{n+1} + c$, for $n \neq -1$.`,
          R`Don't forget the **constant of integration** $+\,c$ for indefinite integrals.`,
          R`**Definite integral:** $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$, where $F$ is an integral of $f$.`,
          R`A definite integral gives the **area** between the curve and the $x$-axis, but area below the axis counts as negative.`,
          R`If you know $\dfrac{dy}{dx}$ and one point on the curve, integrate, then use the point to find $c$.`
        ]
      },
      questions: [
        {
          id: "q-int-1", marks: 3,
          q: { cy: R`Enrhifwch $\displaystyle\int_1^3 (3x^2 + 2x)\,dx$.`, en: R`Evaluate $\displaystyle\int_1^3 (3x^2 + 2x)\,dx$.` },
          answers: [{ label: { cy: "Ateb", en: "Answer" }, value: 34, tol: 0 }],
          hint: { cy: R`Integrwch i gael $x^3 + x^2$, yna amnewidiwch y terfannau.`, en: R`Integrate to get $x^3 + x^2$, then substitute the limits.` },
          solution: {
            cy: [R`$\displaystyle\int (3x^2 + 2x)\,dx = x^3 + x^2$`, R`$[x^3 + x^2]_1^3 = (27 + 9) - (1 + 1)$`, R`$= 36 - 2 = 34$`],
            en: [R`$\displaystyle\int (3x^2 + 2x)\,dx = x^3 + x^2$`, R`$[x^3 + x^2]_1^3 = (27 + 9) - (1 + 1)$`, R`$= 36 - 2 = 34$`]
          }
        },
        {
          id: "q-int-2", marks: 5,
          q: {
            cy: R`Darganfyddwch arwynebedd y rhanbarth sydd wedi'i ffinio gan y gromlin $y = 4x - x^2$ a'r echelin-$x$. Gallwch roi ffracsiwn, e.e. 7/2.`,
            en: R`Find the area of the region bounded by the curve $y = 4x - x^2$ and the $x$-axis. You can give a fraction, e.g. 7/2.`
          },
          answers: [{ label: { cy: "Arwynebedd $=$", en: "Area $=$" }, value: 32 / 3, tol: 0.005 }],
          hint: { cy: R`Darganfyddwch lle mae'r gromlin yn croesi'r echelin-$x$ i gael y terfannau.`, en: R`Find where the curve crosses the $x$-axis to get the limits.` },
          solution: {
            cy: [R`$4x - x^2 = x(4 - x) = 0$, felly $x = 0$ neu $x = 4$`, R`$\displaystyle\int_0^4 (4x - x^2)\,dx = \left[2x^2 - \dfrac{x^3}{3}\right]_0^4$`, R`$= 32 - \dfrac{64}{3} = \dfrac{32}{3} \approx 10.67$`],
            en: [R`$4x - x^2 = x(4 - x) = 0$, so $x = 0$ or $x = 4$`, R`$\displaystyle\int_0^4 (4x - x^2)\,dx = \left[2x^2 - \dfrac{x^3}{3}\right]_0^4$`, R`$= 32 - \dfrac{64}{3} = \dfrac{32}{3} \approx 10.67$`]
          }
        },
        {
          id: "q-int-3", marks: 4,
          q: {
            cy: R`Mae gan gromlin y graddiant $\dfrac{dy}{dx} = 6x^2 - 4$, ac mae'n mynd trwy'r pwynt $(1, 5)$. Darganfyddwch werth $y$ pan fo $x = 2$.`,
            en: R`A curve has gradient $\dfrac{dy}{dx} = 6x^2 - 4$ and passes through the point $(1, 5)$. Find the value of $y$ when $x = 2$.`
          },
          answers: [{ label: { cy: "$y =$", en: "$y =$" }, value: 15, tol: 0 }],
          hint: { cy: R`Integrwch, yna defnyddiwch $(1, 5)$ i ddarganfod $c$.`, en: R`Integrate, then use $(1, 5)$ to find $c$.` },
          solution: {
            cy: [R`$y = 2x^3 - 4x + c$`, R`Pan fo $x = 1$, $y = 5$: $2 - 4 + c = 5$, felly $c = 7$`, R`$y = 2x^3 - 4x + 7$`, R`Pan fo $x = 2$: $y = 16 - 8 + 7 = 15$`],
            en: [R`$y = 2x^3 - 4x + c$`, R`When $x = 1$, $y = 5$: $2 - 4 + c = 5$, so $c = 7$`, R`$y = 2x^3 - 4x + 7$`, R`When $x = 2$: $y = 16 - 8 + 7 = 15$`]
          }
        },
        {
          id: "q-int-4", marks: 3,
          q: { cy: R`Enrhifwch $\displaystyle\int_1^4 \dfrac{3}{\sqrt{x}}\,dx$.`, en: R`Evaluate $\displaystyle\int_1^4 \dfrac{3}{\sqrt{x}}\,dx$.` },
          answers: [{ label: { cy: "Ateb", en: "Answer" }, value: 6, tol: 0 }],
          hint: { cy: R`Ysgrifennwch $\dfrac{3}{\sqrt{x}}$ fel $3x^{-1/2}$.`, en: R`Write $\dfrac{3}{\sqrt{x}}$ as $3x^{-1/2}$.` },
          solution: {
            cy: [R`$\displaystyle\int 3x^{-1/2}\,dx = 6x^{1/2}$`, R`$[6\sqrt{x}]_1^4 = 6(2) - 6(1)$`, R`$= 6$`],
            en: [R`$\displaystyle\int 3x^{-1/2}\,dx = 6x^{1/2}$`, R`$[6\sqrt{x}]_1^4 = 6(2) - 6(1)$`, R`$= 6$`]
          }
        },
        {
          id: "q-int-5", marks: 3,
          q: {
            cy: R`Enrhifwch $\displaystyle\int_0^2 (x^3 - 2x)\,dx$. Esboniwch pam nad yw'r ateb yn rhoi'r arwynebedd rhwng y gromlin a'r echelin-$x$.`,
            en: R`Evaluate $\displaystyle\int_0^2 (x^3 - 2x)\,dx$. Explain why the answer does not give the area between the curve and the $x$-axis.`
          },
          answers: [{ label: { cy: "Ateb", en: "Answer" }, value: 0, tol: 0 }],
          hint: { cy: R`Ar ôl cyfrifo, meddyliwch ble mae'r gromlin o dan yr echelin-$x$ rhwng $0$ a $2$.`, en: R`After calculating, think about where the curve is below the $x$-axis between $0$ and $2$.` },
          solution: {
            cy: [R`$\left[\dfrac{x^4}{4} - x^2\right]_0^2 = (4 - 4) - 0 = 0$`, R`Mae'r gromlin o dan yr echelin-$x$ ar gyfer $0 < x < \sqrt{2}$ ac uwch ei phen ar gyfer $\sqrt{2} < x < 2$.`, R`Mae'r rhan negatif a'r rhan bositif yn canslo, felly nid $0$ yw'r arwynebedd.`],
            en: [R`$\left[\dfrac{x^4}{4} - x^2\right]_0^2 = (4 - 4) - 0 = 0$`, R`The curve is below the $x$-axis for $0 < x < \sqrt{2}$ and above it for $\sqrt{2} < x < 2$.`, R`The negative and positive parts cancel, so the area is not $0$.`]
          }
        }
      ],
      cards: [
        { front: { cy: R`Integrwch $ax^n$`, en: R`Integrate $ax^n$` }, back: { cy: R`$\dfrac{ax^{n+1}}{n+1} + c$`, en: R`$\dfrac{ax^{n+1}}{n+1} + c$` } },
        { front: { cy: "Integryn amhendant: beth sydd ar goll yn aml?", en: "Indefinite integral: what's often forgotten?" }, back: { cy: "Y cysonyn integru, $+\\,c$", en: "The constant of integration, $+\\,c$" } },
        { front: { cy: R`$\displaystyle\int_a^b f(x)\,dx =$`, en: R`$\displaystyle\int_a^b f(x)\,dx =$` }, back: { cy: R`$F(b) - F(a)$`, en: R`$F(b) - F(a)$` } },
        { front: { cy: "Arwynebedd o dan yr echelin-$x$", en: "Area below the $x$-axis" }, back: { cy: "Mae'r integryn yn rhoi gwerth negatif", en: "The integral gives a negative value" } },
        { front: { cy: R`Ysgrifennwch $\dfrac{1}{\sqrt{x}}$ fel pŵer`, en: R`Write $\dfrac{1}{\sqrt{x}}$ as a power` }, back: { cy: R`$x^{-1/2}$`, en: R`$x^{-1/2}$` } }
      ]
    }
  ],
  glossary: [
    ["hafaliad cwadratig", "quadratic equation"],
    ["gwreiddyn / gwreiddiau", "root / roots"],
    ["gwahanolyn", "discriminant"],
    ["ffactorio", "factorise"],
    ["cwblhau'r sgwâr", "complete the square"],
    ["cyfernod", "coefficient"],
    ["cysonyn", "constant"],
    ["amrediad", "range"],
    ["differu", "differentiate"],
    ["graddiant", "gradient"],
    ["tangiad", "tangent"],
    ["pwynt arhosol", "stationary point"],
    ["pwynt macsimwm / minimwm", "maximum / minimum point"],
    ["cyfesuryn", "coordinate"],
    ["integru", "integrate"],
    ["integryn pendant / amhendant", "definite / indefinite integral"],
    ["terfannau", "limits"],
    ["arwynebedd", "area"],
    ["echelin-x", "x-axis"],
    ["enrhifo", "evaluate"]
  ]
};
