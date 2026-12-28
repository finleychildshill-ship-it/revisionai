// Level 2 Additional Maths lessons, Units 3-6 (Geometry and Trigonometry, Statistics, Mechanics, Discrete and Decision).
(() => {
  const R = String.raw;
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });
  const K = (...rows) => rows;

  // ---------- Unit 3 ----------
  L["am-lines"] = { parts: [
    P("Graddiant, canolbwynt a hyd", "Gradient, midpoint and length",
      T(R`Mae pob un o'r tri fformiwla'n dod o lun syml. Lluniwch driongl ongl sgwâr rhwng y ddau bwynt: y **graddiant** yw'r ochr fertigol dros yr ochr lorweddol; yr **hyd** yw'r hypotenws (Pythagoras); y **canolbwynt** yw hanner ffordd ar hyd pob ochr.`, R`All three formulae come from one simple picture. Draw a right-angled triangle between the two points: the **gradient** is the vertical side over the horizontal side; the **length** is the hypotenuse (Pythagoras); the **midpoint** is halfway along each side.`,
        { key: K(["Graddiant", "Gradient", "Serthrwydd: newid $y$ $\\div$ newid $x$", "Steepness: change in $y$ $\\div$ change in $x$"], ["Paralel", "Parallel", "Yr un graddiant", "The same gradient"], ["Perpendicwlar", "Perpendicular", "Ar ongl sgwâr: $m_1 m_2 = -1$", "At right angles: $m_1 m_2 = -1$"]) }),
      EX(R`Darganfyddwch hyd a chanolbwynt $AB$, gydag $A(-2, 5)$ a $B(4, -3)$.`, R`Find the length and midpoint of $AB$, with $A(-2, 5)$ and $B(4, -3)$.`,
        [R`$\Delta x = 6$, $\Delta y = -8$`, R`Hyd $\sqrt{36 + 64} = 10$`, R`Canolbwynt $(1, 1)$`],
        [R`$\Delta x = 6$, $\Delta y = -8$`, R`Length $\sqrt{36 + 64} = 10$`, R`Midpoint $(1, 1)$`]),
      MC(R`Beth yw'r graddiant perpendicwlar i $m = -\tfrac34$?`, R`What is the gradient perpendicular to $m = -\tfrac34$?`, [[R`$\tfrac43$`, R`$\tfrac43$`], [R`$\tfrac34$`, R`$\tfrac34$`], [R`$-\tfrac43$`, R`$-\tfrac43$`]],
        R`Troi drosodd a newid yr arwydd.`, R`Flip and change the sign.`)),
    P("Hafaliadau llinellau a siapiau", "Equations of lines and shapes",
      T(R`I ysgrifennu hafaliad llinell, mae angen graddiant a phwynt. Mae llinell baralel yn rhannu'r graddiant; mae llinell berpendicwlar yn defnyddio $-\tfrac1m$. I brofi siâp, cyfrifwch raddiannau a hydoedd **pob** ochr a nodwch pa rai sy'n baralel, yn berpendicwlar neu'n hafal.`, R`To write a line's equation, you need a gradient and a point. A parallel line shares the gradient; a perpendicular line uses $-\tfrac1m$. To prove a shape, work out the gradients and lengths of **every** side and say which are parallel, perpendicular or equal.`),
      EX(R`Mae $P(1, 2)$, $Q(5, 4)$, $R(6, 2)$, $S(2, 0)$. Dangoswch fod $PQRS$ yn baralelogram.`, R`$P(1, 2)$, $Q(5, 4)$, $R(6, 2)$, $S(2, 0)$. Show that $PQRS$ is a parallelogram.`,
        [R`$m_{PQ} = \tfrac24 = \tfrac12$, $m_{SR} = \tfrac24 = \tfrac12$: paralel`, R`$m_{QR} = \tfrac{-2}{1} = -2$, $m_{PS} = \tfrac{-2}{1} = -2$: paralel`, R`Dau bâr o ochrau dirgroes paralel: paralelogram (a $\tfrac12 \times -2 = -1$, felly petryal hefyd)`],
        [R`$m_{PQ} = \tfrac24 = \tfrac12$, $m_{SR} = \tfrac24 = \tfrac12$: parallel`, R`$m_{QR} = \tfrac{-2}{1} = -2$, $m_{PS} = \tfrac{-2}{1} = -2$: parallel`, R`Two pairs of opposite sides parallel: a parallelogram (and $\tfrac12 \times -2 = -1$, so a rectangle too)`]),
      MC(R`Ysgrifennwch $y = \tfrac23x - 4$ yn y ffurf $ax + by + c = 0$.`, R`Write $y = \tfrac23x - 4$ in the form $ax + by + c = 0$.`, [[R`$2x - 3y - 12 = 0$`, R`$2x - 3y - 12 = 0$`], [R`$2x + 3y - 12 = 0$`, R`$2x + 3y - 12 = 0$`], [R`$3x - 2y - 4 = 0$`, R`$3x - 2y - 4 = 0$`]],
        R`Lluoswch â $3$: $3y = 2x - 12$.`, R`Multiply by $3$: $3y = 2x - 12$.`))
  ] };

  L["am-circles"] = { parts: [
    P("Hafaliad cylch", "The equation of a circle",
      T(R`Mae pob pwynt $(x, y)$ ar gylch yr un pellter $r$ o'r canol $(a, b)$. Mae Pythagoras yn rhoi $(x - a)^2 + (y - b)^2 = r^2$. Felly nid fformiwla i'w dysgu ar gof yn unig yw hon: mae'n dweud "pellter o'r canol $= r$".`, R`Every point $(x, y)$ on a circle is the same distance $r$ from the centre $(a, b)$. Pythagoras gives $(x - a)^2 + (y - b)^2 = r^2$. So this isn't just a formula to memorise: it says "distance from the centre $= r$".`,
        { key: K(["Canol", "Centre", "Y pwynt yng nghanol y cylch", "The point in the middle of the circle"], ["Radiws", "Radius", "Pellter o'r canol i'r cylch", "Distance from the centre to the circle"], ["Cyffwrdd yn allanol", "Touch externally", "$d = r_1 + r_2$", "$d = r_1 + r_2$"]) }),
      EX(R`Mae diamedr cylch o $(1, 2)$ i $(7, 10)$. Darganfyddwch ei hafaliad.`, R`A circle's diameter runs from $(1, 2)$ to $(7, 10)$. Find its equation.`,
        [R`Canol $=$ canolbwynt $= (4, 6)$`, R`Diamedr $= \sqrt{36 + 64} = 10$, $r = 5$`, R`$(x - 4)^2 + (y - 6)^2 = 25$`],
        [R`Centre $=$ midpoint $= (4, 6)$`, R`Diameter $= \sqrt{36 + 64} = 10$, $r = 5$`, R`$(x - 4)^2 + (y - 6)^2 = 25$`]),
      MC(R`Ydy $(3, 4)$ y tu mewn, ar, neu'r tu allan i $x^2 + y^2 = 30$?`, R`Is $(3, 4)$ inside, on, or outside $x^2 + y^2 = 30$?`, [[R`Y tu mewn`, R`Inside`], [R`Ar y cylch`, R`On the circle`], [R`Y tu allan`, R`Outside`]],
        R`$9 + 16 = 25 < 30$`, R`$9 + 16 = 25 < 30$`)),
    P("Dau gylch", "Two circles",
      T(R`Cyfrifwch y pellter $d$ rhwng y canolau, yna ei gymharu â'r radiysau. Os $d = r_1 + r_2$, maen nhw'n cyffwrdd o'r tu allan. Os $d = r_1 - r_2$ (y mwyaf minws y lleiaf), mae'r cylch bach yn cyffwrdd â'r mawr o'r tu mewn. Os $d > r_1 + r_2$, mae bwlch: y pellter byrraf yw $d - r_1 - r_2$.`, R`Work out the distance $d$ between the centres, then compare it with the radii. If $d = r_1 + r_2$, they touch on the outside. If $d = r_1 - r_2$ (larger minus smaller), the small circle touches the large one from the inside. If $d > r_1 + r_2$, there is a gap: the shortest distance is $d - r_1 - r_2$.`),
      EX(R`Mae $C_1$: canol $(0, 0)$, $r = 10$. $C_2$: canol $(3, 4)$, $r = 5$. Beth yw'r berthynas?`, R`$C_1$: centre $(0, 0)$, $r = 10$. $C_2$: centre $(3, 4)$, $r = 5$. What is the relationship?`,
        [R`$d = \sqrt{9 + 16} = 5$`, R`$r_1 - r_2 = 10 - 5 = 5 = d$`, R`Maen nhw'n cyffwrdd yn fewnol`],
        [R`$d = \sqrt{9 + 16} = 5$`, R`$r_1 - r_2 = 10 - 5 = 5 = d$`, R`They touch internally`]),
      MC(R`Mae $d = 15$, $r_1 = 6$, $r_2 = 4$. Beth yw'r pellter byrraf rhwng y cylchoedd?`, R`$d = 15$, $r_1 = 6$, $r_2 = 4$. What is the shortest distance between the circles?`, [[R`$5$`, R`$5$`], [R`$15$`, R`$15$`], [R`$25$`, R`$25$`]],
        R`$15 - 6 - 4 = 5$`, R`$15 - 6 - 4 = 5$`))
  ] };

  L["am-tgraphs"] = { parts: [
    P("O'r cylch uned i'r graff", "From the unit circle to the graph",
      T(R`Dychmygwch bwynt yn mynd o amgylch cylch o radiws $1$. Ar ongl $x$, ei uchder yw $\sin x$ a'i bellter llorweddol yw $\cos x$. Wrth iddo fynd o amgylch, mae'r uchder yn codi i $1$, yn disgyn i $-1$ ac yn dychwelyd: dyna'r don sin, gyda chyfnod $360°$.`, R`Imagine a point going round a circle of radius $1$. At angle $x$, its height is $\sin x$ and its horizontal distance is $\cos x$. As it goes round, the height rises to $1$, falls to $-1$ and returns: that is the sine wave, with period $360°$.`,
        { key: K(["Cyfnod", "Period", "Lled un patrwm llawn", "The width of one full pattern"], ["Osgled", "Amplitude", "Uchder mwyaf o'r canol: $1$ ar gyfer $\\sin$ a $\\cos$", "Greatest height from the middle: $1$ for $\\sin$ and $\\cos$"], ["Asymptot", "Asymptote", "Llinell nad yw'r graff yn ei chyrraedd", "A line the graph never reaches"]) }),
      T(R`Mae $\tan x = \dfrac{\sin x}{\cos x}$. Lle mae $\cos x = 0$ (ar $90°$ a $270°$), mae rhannu â sero'n amhosibl: mae $\tan$ yn saethu i anfeidredd, gan roi **asymptotau**. Mae $\tan$ yn ailadrodd bob $180°$.`, R`$\tan x = \dfrac{\sin x}{\cos x}$. Where $\cos x = 0$ (at $90°$ and $270°$), dividing by zero is impossible: $\tan$ shoots off to infinity, giving **asymptotes**. $\tan$ repeats every $180°$.`),
      MC(R`Beth yw $\sin 270°$?`, R`What is $\sin 270°$?`, [[R`$-1$`, R`$-1$`], [R`$0$`, R`$0$`], [R`$1$`, R`$1$`]],
        R`Ar $270°$ mae'r pwynt ar waelod y cylch.`, R`At $270°$ the point is at the bottom of the circle.`)),
    P("Defnyddio cymesuredd", "Using symmetry",
      T(R`Ar gyfer unrhyw werth rhwng $-1$ ac $1$, mae llinell lorweddol yn croesi'r graff sin **ddwywaith** rhwng $0°$ a $360°$. Mae'r graff yn gymesur o amgylch $x = 90°$, felly mae'r ail groesfan yn $180° - x$. Mae'r graff cos yn gymesur o amgylch $x = 180°$, felly'r ail yw $360° - x$.`, R`For any value between $-1$ and $1$, a horizontal line crosses the sine graph **twice** between $0°$ and $360°$. The graph is symmetric about $x = 90°$, so the second crossing is $180° - x$. The cosine graph is symmetric about $x = 180°$, so the second is $360° - x$.`),
      EX(R`Mae $\cos 25° \approx 0.906$. Darganfyddwch bob $x$ yn $0° \le x \le 720°$ gyda $\cos x \approx 0.906$.`, R`$\cos 25° \approx 0.906$. Find every $x$ in $0° \le x \le 720°$ with $\cos x \approx 0.906$.`,
        [R`$25°$ a $360° - 25° = 335°$`, R`Adio $360°$: $385°$ a $695°$`, R`$25°, 335°, 385°, 695°$`],
        [R`$25°$ and $360° - 25° = 335°$`, R`Add $360°$: $385°$ and $695°$`, R`$25°, 335°, 385°, 695°$`]),
      MC(R`Mae $\sin 50° = \sin x$ ac mae $90° < x < 180°$. Beth yw $x$?`, R`$\sin 50° = \sin x$ and $90° < x < 180°$. What is $x$?`, [[R`$130°$`, R`$130°$`], [R`$230°$`, R`$230°$`], [R`$310°$`, R`$310°$`]],
        R`$180° - 50° = 130°$`, R`$180° - 50° = 130°$`))
  ] };

  L["am-tident"] = { parts: [
    P("Pam mae'r unfathiannau'n wir", "Why the identities are true",
      T(R`Mewn triongl ongl sgwâr gyda hypotenws $1$, yr ochrau eraill yw $\sin\theta$ a $\cos\theta$. Mae Pythagoras yn rhoi $\sin^2\theta + \cos^2\theta = 1$. Ac mae $\tan\theta = \dfrac{\text{gyferbyn}}{\text{cyfagos}} = \dfrac{\sin\theta}{\cos\theta}$.`, R`In a right-angled triangle with hypotenuse $1$, the other sides are $\sin\theta$ and $\cos\theta$. Pythagoras gives $\sin^2\theta + \cos^2\theta = 1$. And $\tan\theta = \dfrac{\text{opposite}}{\text{adjacent}} = \dfrac{\sin\theta}{\cos\theta}$.`,
        { key: K(["Unfathiant", "Identity", "Gwir ar gyfer pob ongl", "True for every angle"], ["Cyfwng", "Interval", "Yr ystod o onglau i chwilio ynddi", "The range of angles to search"], ["$\\sin^2\\theta$", "$\\sin^2\\theta$", "Yn golygu $(\\sin\\theta)^2$", "Means $(\\sin\\theta)^2$"]) }),
      EX(R`Profwch fod $\dfrac{\sin^2\theta}{1 - \sin^2\theta} \equiv \tan^2\theta$.`, R`Prove that $\dfrac{\sin^2\theta}{1 - \sin^2\theta} \equiv \tan^2\theta$.`,
        [R`$1 - \sin^2\theta = \cos^2\theta$`, R`$\dfrac{\sin^2\theta}{\cos^2\theta} = \left(\dfrac{\sin\theta}{\cos\theta}\right)^2$`, R`$= \tan^2\theta$`],
        [R`$1 - \sin^2\theta = \cos^2\theta$`, R`$\dfrac{\sin^2\theta}{\cos^2\theta} = \left(\dfrac{\sin\theta}{\cos\theta}\right)^2$`, R`$= \tan^2\theta$`]),
      MC(R`Mae $\cos\theta = 0.6$ ac mae $\theta$ yn llym. Beth yw $\tan\theta$?`, R`$\cos\theta = 0.6$ and $\theta$ is acute. What is $\tan\theta$?`, [[R`$\tfrac43$`, R`$\tfrac43$`], [R`$\tfrac34$`, R`$\tfrac34$`], [R`$0.4$`, R`$0.4$`]],
        R`$\sin\theta = 0.8$; $0.8 \div 0.6 = \tfrac43$.`, R`$\sin\theta = 0.8$; $0.8 \div 0.6 = \tfrac43$.`)),
    P("Datrys hafaliadau aml-gam", "Solving multi-step equations",
      T(R`Y cynllun: (1) cael **un** ffwythiant trig (defnyddiwch yr unfathiannau os oes angen); (2) ei wneud yn destun, neu ffactorio os yw'n gwadratig; (3) darganfod y gwerth cyntaf; (4) defnyddio cymesuredd ar gyfer y lleill yn y cyfwng. Peidiwch byth â rhannu â $\sin x$ neu $\cos x$: gallech chi golli atebion.`, R`The plan: (1) get **one** trig function (use the identities if needed); (2) make it the subject, or factorise if it is a quadratic; (3) find the first value; (4) use symmetry for the others in the interval. Never divide by $\sin x$ or $\cos x$: you could lose solutions.`),
      EX(R`Datryswch $2\cos^2 x + \sin x - 1 = 0$ ar gyfer $0° \le x \le 360°$.`, R`Solve $2\cos^2 x + \sin x - 1 = 0$ for $0° \le x \le 360°$.`,
        [R`$2(1 - \sin^2 x) + \sin x - 1 = 0 \Rightarrow 2\sin^2 x - \sin x - 1 = 0$`, R`$(2\sin x + 1)(\sin x - 1) = 0$`, R`$\sin x = 1$: $90°$; $\sin x = -\tfrac12$: $210°, 330°$`],
        [R`$2(1 - \sin^2 x) + \sin x - 1 = 0 \Rightarrow 2\sin^2 x - \sin x - 1 = 0$`, R`$(2\sin x + 1)(\sin x - 1) = 0$`, R`$\sin x = 1$: $90°$; $\sin x = -\tfrac12$: $210°, 330°$`]),
      MC(R`Mae $\sin x \cos x = \sin x$. Beth yw'r cam cyntaf gorau?`, R`$\sin x \cos x = \sin x$. What is the best first step?`, [[R`$\sin x(\cos x - 1) = 0$`, R`$\sin x(\cos x - 1) = 0$`], [R`Rhannu â $\sin x$`, R`Divide by $\sin x$`], [R`Sgwario'r ddwy ochr`, R`Square both sides`]],
        R`Mae rhannu'n colli'r atebion $\sin x = 0$.`, R`Dividing loses the solutions $\sin x = 0$.`))
  ] };

  L["am-triangles"] = { parts: [
    P("Dewis y rheol", "Choosing the rule",
      T(R`Labelwch yr ochrau'n $a$, $b$, $c$ gyferbyn â'r onglau $A$, $B$, $C$. Os ydych chi'n gwybod ochr **a'i hongl ddirgroes**, defnyddiwch y rheol sin. Os ydych chi'n gwybod dwy ochr a'r ongl **rhyngddyn nhw**, neu'r tair ochr, defnyddiwch y rheol cosin.`, R`Label the sides $a$, $b$, $c$ opposite the angles $A$, $B$, $C$. If you know a side **and its opposite angle**, use the sine rule. If you know two sides and the angle **between them**, or all three sides, use the cosine rule.`,
        { key: K(["Rheol sin", "Sine rule", "$\\tfrac{a}{\\sin A} = \\tfrac{b}{\\sin B}$", "$\\tfrac{a}{\\sin A} = \\tfrac{b}{\\sin B}$"], ["Rheol cosin", "Cosine rule", "$a^2 = b^2 + c^2 - 2bc\\cos A$", "$a^2 = b^2 + c^2 - 2bc\\cos A$"], ["Ongl gynwysedig", "Included angle", "Yr ongl rhwng dwy ochr hysbys", "The angle between two known sides"]) }),
      EX(R`Mae dau gwch yn gadael harbwr. Mae un yn teithio $8$ km, y llall $11$ km, gydag ongl $72°$ rhwng eu llwybrau. Pa mor bell ydyn nhw oddi wrth ei gilydd?`, R`Two boats leave a harbour. One travels $8$ km, the other $11$ km, with $72°$ between their routes. How far apart are they?`,
        [R`Dwy ochr a'r ongl gynwysedig: rheol cosin`, R`$d^2 = 64 + 121 - 176\cos72° = 130.6$`, R`$d = 11.4$ km`],
        [R`Two sides and the included angle: cosine rule`, R`$d^2 = 64 + 121 - 176\cos72° = 130.6$`, R`$d = 11.4$ km`]),
      MC(R`Rydych chi'n gwybod $A = 50°$, $B = 60°$ ac $a = 9$. Pa reol sy'n darganfod $b$?`, R`You know $A = 50°$, $B = 60°$ and $a = 9$. Which rule finds $b$?`, [[R`Rheol sin`, R`Sine rule`], [R`Rheol cosin`, R`Cosine rule`], [R`Pythagoras`, R`Pythagoras`]],
        R`Mae $a$ ac $A$ yn bâr dirgroes.`, R`$a$ and $A$ are an opposite pair.`)),
    P("Arwynebedd a'r achos amwys", "Area and the ambiguous case",
      T(R`Mae arwynebedd $= \tfrac12 \times \text{sail} \times \text{uchder}$, a'r uchder yw $b\sin C$, felly arwynebedd $= \tfrac12ab\sin C$. **Yr achos amwys:** gan fod $\sin(180° - B) = \sin B$, gall y rheol sin roi ongl lem $B$ **neu** ongl aflem $180° - B$. Gwiriwch a yw'r ail un yn ffitio (onglau'n adio i lai na $180°$).`, R`Area $= \tfrac12 \times \text{base} \times \text{height}$, and the height is $b\sin C$, so area $= \tfrac12ab\sin C$. **The ambiguous case:** since $\sin(180° - B) = \sin B$, the sine rule can give an acute angle $B$ **or** an obtuse angle $180° - B$. Check whether the second fits (angles adding to less than $180°$).`),
      EX(R`Mae $b = 10$, $c = 7$ ac $C = 40°$. Darganfyddwch werthoedd posibl $B$.`, R`$b = 10$, $c = 7$ and $C = 40°$. Find the possible values of $B$.`,
        [R`$\sin B = \dfrac{10\sin40°}{7} = 0.918$`, R`$B = 66.7°$ neu $180° - 66.7° = 113.3°$`, R`$113.3° + 40° < 180°$, felly mae'r ddau'n bosibl`],
        [R`$\sin B = \dfrac{10\sin40°}{7} = 0.918$`, R`$B = 66.7°$ or $180° - 66.7° = 113.3°$`, R`$113.3° + 40° < 180°$, so both are possible`]),
      MC(R`Mae gan driongl arwynebedd $20$ cm², gydag ochrau $8$ a $10$ cm. Beth yw $\sin C$?`, R`A triangle has area $20$ cm², with sides $8$ and $10$ cm. What is $\sin C$?`, [[R`$0.5$`, R`$0.5$`], [R`$0.25$`, R`$0.25$`], [R`$2$`, R`$2$`]],
        R`$20 = \tfrac12 \times 80 \times \sin C$`, R`$20 = \tfrac12 \times 80 \times \sin C$`))
  ] };

  // ---------- Unit 4 ----------
  L["am-prob"] = { parts: [
    P("Diagramau Venn a nodiant set", "Venn diagrams and set notation",
      T(R`Mae diagram Venn yn dangos pa ganlyniadau sydd ym mhob digwyddiad. Mae'r croestoriad $A \cap B$ yn y ddau gylch; mae'r uniad $A \cup B$ yn unrhyw le yn y cylchoedd; mae $A'$ y tu allan i $A$. Dechreuwch o'r **canol**, oherwydd mae'r rhifau yn y cylchoedd cyfan yn ei gynnwys.`, R`A Venn diagram shows which outcomes are in each event. The intersection $A \cap B$ is in both circles; the union $A \cup B$ is anywhere in the circles; $A'$ is outside $A$. Start from the **middle**, because the totals for each circle include it.`,
        { key: K(["Croestoriad", "Intersection", "$A \\cap B$: A a B", "$A \\cap B$: A and B"], ["Uniad", "Union", "$A \\cup B$: A neu B neu'r ddau", "$A \\cup B$: A or B or both"], ["Cyflenwad", "Complement", "$A'$: nid A", "$A'$: not A"]) }),
      EX(R`$P(A) = 0.6$, $P(B) = 0.3$, $P(A \cap B) = 0.1$. Darganfyddwch $P(A \cap B')$ a $P(A' \cap B')$.`, R`$P(A) = 0.6$, $P(B) = 0.3$, $P(A \cap B) = 0.1$. Find $P(A \cap B')$ and $P(A' \cap B')$.`,
        [R`Canol $0.1$; $A$ yn unig $0.5$; $B$ yn unig $0.2$`, R`$P(A \cap B') = 0.5$`, R`Y tu allan: $1 - 0.8 = 0.2$`],
        [R`Middle $0.1$; $A$ only $0.5$; $B$ only $0.2$`, R`$P(A \cap B') = 0.5$`, R`Outside: $1 - 0.8 = 0.2$`]),
      MC(R`Beth mae $A' \cap B$ yn ei olygu?`, R`What does $A' \cap B$ mean?`, [[R`$B$ ond nid $A$`, R`$B$ but not $A$`], [R`$A$ ond nid $B$`, R`$A$ but not $B$`], [R`Nid $A$ a nid $B$`, R`Neither $A$ nor $B$`]],
        R`Nid $A$ **a** $B$.`, R`Not $A$ **and** $B$.`)),
    P("Y deddfau adio a lluosi", "The addition and multiplication laws",
      T(R`Wrth adio $P(A) + P(B)$, mae'r croestoriad wedi'i gyfrif ddwywaith, felly tynnwch ef unwaith: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Os yw'r digwyddiadau'n **gyd-anghynhwysol**, mae'r croestoriad yn sero. Os ydyn nhw'n **annibynnol**, mae $P(A \cap B) = P(A)P(B)$.`, R`When adding $P(A) + P(B)$, the intersection has been counted twice, so subtract it once: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. If the events are **mutually exclusive**, the intersection is zero. If they are **independent**, $P(A \cap B) = P(A)P(B)$.`),
      EX(R`Mae $A$ a $B$ yn annibynnol, $P(A) = 0.2$, $P(B) = 0.5$. Darganfyddwch $P(A \cup B)$.`, R`$A$ and $B$ are independent, $P(A) = 0.2$, $P(B) = 0.5$. Find $P(A \cup B)$.`,
        [R`$P(A \cap B) = 0.2 \times 0.5 = 0.1$`, R`$0.2 + 0.5 - 0.1$`, R`$= 0.6$`],
        [R`$P(A \cap B) = 0.2 \times 0.5 = 0.1$`, R`$0.2 + 0.5 - 0.1$`, R`$= 0.6$`]),
      MC(R`Gall digwyddiadau cyd-anghynhwysol (gyda thebygolrwydd positif) fod yn annibynnol?`, R`Can mutually exclusive events (with positive probabilities) be independent?`, [[R`Na: byddai $P(A \cap B) = 0$ ond $P(A)P(B) > 0$`, R`No: $P(A \cap B) = 0$ but $P(A)P(B) > 0$`], [R`Gallan, bob tro`, R`Yes, always`], [R`Dim ond os ydyn nhw'n hafal`, R`Only if they are equal`]],
        R`Os yw un yn digwydd, dydy'r llall ddim yn gallu: mae hynny'n effaith.`, R`If one happens, the other can't: that is an effect.`))
  ] };

  L["am-spread"] = { parts: [
    P("Cyfartaleddau", "Averages",
      T(R`Mae'r **cymedr** yn defnyddio pob gwerth, felly mae un gwerth eithafol yn ei dynnu. Mae'r **canolrif** yn edrych ar y safle canol yn unig, felly mae'n well pan mae allanolion. Mewn tabl amlder, $\bar x = \dfrac{\sum fx}{\sum f}$: lluoswch bob gwerth â'i amlder.`, R`The **mean** uses every value, so one extreme value pulls it. The **median** looks only at the middle position, so it is better when there are outliers. In a frequency table, $\bar x = \dfrac{\sum fx}{\sum f}$: multiply each value by its frequency.`,
        { key: K(["Cymedr", "Mean", "$\\sum x \\div n$", "$\\sum x \\div n$"], ["Gwyriad safonol", "Standard deviation", "Mesur o ledaeniad o amgylch y cymedr", "A measure of spread about the mean"], ["Amrywiant", "Variance", "Sgwâr y gwyriad safonol", "The square of the standard deviation"]) }),
      EX(R`Cyflogau $5$ gweithiwr (£ mil): $18, 20, 21, 23, 98$. Pa gyfartaledd sy'n fwy addas?`, R`Salaries of $5$ workers (£ thousand): $18, 20, 21, 23, 98$. Which average is more suitable?`,
        [R`Cymedr $= 180 \div 5 = 36$`, R`Canolrif $= 21$`, R`Mae $98$ yn allanolyn, felly mae'r canolrif yn fwy nodweddiadol`],
        [R`Mean $= 180 \div 5 = 36$`, R`Median $= 21$`, R`$98$ is an outlier, so the median is more typical`]),
      MC(R`Mae $\sum fx = 156$ a $\sum f = 40$. Beth yw'r cymedr?`, R`$\sum fx = 156$ and $\sum f = 40$. What is the mean?`, [[R`$3.9$`, R`$3.9$`], [R`$0.26$`, R`$0.26$`], [R`$116$`, R`$116$`]],
        R`$156 \div 40 = 3.9$`, R`$156 \div 40 = 3.9$`)),
    P("Gwyriad safonol", "Standard deviation",
      T(R`Mae'r gwyriad safonol yn mesur pa mor bell, ar gyfartaledd, mae'r gwerthoedd o'r cymedr. Y fformiwla hawsaf: amrywiant $= \dfrac{\sum x^2}{n} - \bar x^2$ ("cymedr y sgwariau minws sgwâr y cymedr"), yna cymerwch yr ail isradd. Mae gwyriad safonol bach yn golygu data **cyson**.`, R`The standard deviation measures how far, on average, the values are from the mean. The easiest formula: variance $= \dfrac{\sum x^2}{n} - \bar x^2$ ("mean of the squares minus the square of the mean"), then take the square root. A small standard deviation means **consistent** data.`),
      EX(R`Darganfyddwch wyriad safonol $3, 5, 6, 8, 8$.`, R`Find the standard deviation of $3, 5, 6, 8, 8$.`,
        [R`$\bar x = 30 \div 5 = 6$`, R`$\sum x^2 = 9 + 25 + 36 + 64 + 64 = 198$`, R`Amrywiant $= 39.6 - 36 = 3.6$; $\sigma = 1.90$`],
        [R`$\bar x = 30 \div 5 = 6$`, R`$\sum x^2 = 9 + 25 + 36 + 64 + 64 = 198$`, R`Variance $= 39.6 - 36 = 3.6$; $\sigma = 1.90$`]),
      MC(R`Mae pob gwerth mewn set ddata'n cynyddu $5$. Beth sy'n digwydd i'r gwyriad safonol?`, R`Every value in a data set increases by $5$. What happens to the standard deviation?`, [[R`Dim newid`, R`No change`], [R`Mae'n cynyddu $5$`, R`It increases by $5$`], [R`Mae'n cynyddu $25$`, R`It increases by $25$`]],
        R`Mae'r data i gyd yn symud gyda'i gilydd; dydy'r lledaeniad ddim yn newid.`, R`The data all move together; the spread doesn't change.`))
  ] };

  L["am-sdiag"] = { parts: [
    P("Diagramau blwch ac amlder cronnus", "Box plots and cumulative frequency",
      T(R`Mae cromlin amlder cronnus yn dangos faint o werthoedd sydd **hyd at** bob pwynt. Plotiwch ar ffiniau **uchaf** y grwpiau oherwydd dim ond erbyn diwedd grŵp mae ei holl werthoedd wedi'u cyfrif. Darllenwch y chwartelau ar draws o $\tfrac n4$, $\tfrac n2$ a $\tfrac{3n}{4}$, yna i lawr.`, R`A cumulative frequency curve shows how many values are **up to** each point. Plot at the groups' **upper** boundaries because only by the end of a group have all its values been counted. Read the quartiles across from $\tfrac n4$, $\tfrac n2$ and $\tfrac{3n}{4}$, then down.`,
        { key: K(["Chwartel", "Quartile", "Yn rhannu'r data'n bedwar", "Splits the data into four"], ["Allanolyn", "Outlier", "Gwerth anarferol o bell", "An unusually distant value"], ["Dwysedd amlder", "Frequency density", "Amlder $\\div$ lled y grŵp", "Frequency $\\div$ group width"]) }),
      EX(R`Mae $Q_1 = 24$, canolrif $= 30$, $Q_3 = 34$. Ydy $50$ yn allanolyn?`, R`$Q_1 = 24$, median $= 30$, $Q_3 = 34$. Is $50$ an outlier?`,
        [R`ABCh $= 10$`, R`Ffin uchaf: $34 + 15 = 49$`, R`$50 > 49$, felly ydy`],
        [R`IQR $= 10$`, R`Upper fence: $34 + 15 = 49$`, R`$50 > 49$, so yes`]),
      MC(R`Ar ddiagram blwch, beth sy'n dangos hanner canol y data?`, R`On a box plot, what shows the middle half of the data?`, [[R`Y blwch`, R`The box`], [R`Y wisgers`, R`The whiskers`], [R`Y llinell ganolrif`, R`The median line`]],
        R`Mae'r blwch o $Q_1$ i $Q_3$.`, R`The box goes from $Q_1$ to $Q_3$.`)),
    P("Histogramau a sgiw", "Histograms and skew",
      T(R`Mewn histogram gyda grwpiau o **ledau gwahanol**, byddai uchder $=$ amlder yn camarwain: mae grŵp llydan yn edrych yn fawr. Felly'r uchder yw **dwysedd amlder** ac mae'r **arwynebedd** yn rhoi'r amlder. Mae **sgiw bositif** yn golygu cynffon hir tua'r gwerthoedd uchel.`, R`In a histogram with groups of **different widths**, height $=$ frequency would mislead: a wide group looks big. So the height is **frequency density** and the **area** gives the frequency. **Positive skew** means a long tail towards high values.`),
      EX(R`Grwpiau: $0$–$10$ ($f = 20$), $10$–$15$ ($f = 30$), $15$–$30$ ($f = 15$). Darganfyddwch y dwyseddau amlder.`, R`Groups: $0$–$10$ ($f = 20$), $10$–$15$ ($f = 30$), $15$–$30$ ($f = 15$). Find the frequency densities.`,
        [R`$20 \div 10 = 2$`, R`$30 \div 5 = 6$`, R`$15 \div 15 = 1$`],
        [R`$20 \div 10 = 2$`, R`$30 \div 5 = 6$`, R`$15 \div 15 = 1$`]),
      MC(R`Mae'r cymedr yn llawer mwy na'r canolrif. Pa sgiw sy'n debygol?`, R`The mean is much larger than the median. Which skew is likely?`, [[R`Positif`, R`Positive`], [R`Negatif`, R`Negative`], [R`Dim sgiw`, R`No skew`]],
        R`Mae'r gynffon uchel yn tynnu'r cymedr i fyny.`, R`The high tail pulls the mean up.`))
  ] };

  L["am-bivar"] = { parts: [
    P("Diagramau gwasgariad", "Scatter diagrams",
      T(R`Mae data **deunewidyn** yn rhoi dau fesuriad ar gyfer pob eitem, e.e. taldra a hyd troed. Mae diagram gwasgariad yn dangos a oes **perthynas**. Po agosaf yw'r pwyntiau at linell syth, cryfaf yw'r cydberthyniad.`, R`**Bivariate** data gives two measurements for each item, e.g. height and foot length. A scatter diagram shows whether there is a **relationship**. The closer the points are to a straight line, the stronger the correlation.`,
        { key: K(["Cydberthyniad", "Correlation", "Pa mor gryf mae dau newidyn yn gysylltiedig", "How strongly two variables are linked"], ["Rhyngosod", "Interpolation", "Rhagfynegi o fewn ystod y data", "Predicting within the data's range"], ["Allosod", "Extrapolation", "Rhagfynegi y tu allan i'r ystod", "Predicting outside the range"]) }),
      T(R`Hyd yn oed gyda chydberthyniad cryf, dydyn ni ddim yn gwybod bod un yn **achosi'r** llall. Gall fod trydydd ffactor, neu gyd-ddigwyddiad. Dim ond arbrawf rheoledig sy'n gallu dangos achosiaeth.`, R`Even with strong correlation, we don't know that one **causes** the other. There may be a third factor, or coincidence. Only a controlled experiment can show causation.`),
      MC(R`Mae cydberthyniad positif rhwng gwerthiant ymbaréls a nifer y bobl yn yr amgueddfa. Beth sy'n debygol?`, R`There is positive correlation between umbrella sales and museum visitors. What is likely?`, [[R`Mae tywydd glawog yn achosi'r ddau`, R`Rainy weather causes both`], [R`Mae ymbaréls yn achosi ymweliadau`, R`Umbrellas cause visits`], [R`Mae amgueddfeydd yn gwerthu ymbaréls`, R`Museums sell umbrellas`]],
        R`Trydydd ffactor.`, R`A third factor.`)),
    P("Llinellau atchweliad", "Regression lines",
      T(R`Mewn $y = a + bx$, $b$ yw'r **graddiant**: faint mae $y$ yn newid pan mae $x$ yn cynyddu $1$. $a$ yw'r **croestorfan**: gwerth $y$ pan $x = 0$, a all fod yn ddiystyr os yw $x = 0$ ymhell o'r data. Rhagfynegwch drwy amnewid, ond dim ond o fewn ystod y data.`, R`In $y = a + bx$, $b$ is the **gradient**: how much $y$ changes when $x$ increases by $1$. $a$ is the **intercept**: the value of $y$ when $x = 0$, which may be meaningless if $x = 0$ is far from the data. Predict by substituting, but only within the data's range.`),
      EX(R`Mae $y = 1.5 + 0.12x$ yn rhagfynegi pris tŷ $y$ (£ can mil) o arwynebedd llawr $x$ (m²), ar gyfer $x$ rhwng $60$ a $150$. Rhagfynegwch ar gyfer $x = 100$ a sylwch ar $x = 300$.`, R`$y = 1.5 + 0.12x$ predicts a house price $y$ (£ hundred thousand) from floor area $x$ (m²), for $x$ between $60$ and $150$. Predict for $x = 100$ and comment on $x = 300$.`,
        [R`$1.5 + 12 = 13.5$: £$1\,350\,000$`, R`$x = 300$ y tu allan i'r ystod`, R`Allosod: annibynadwy`],
        [R`$1.5 + 12 = 13.5$: £$1\,350\,000$`, R`$x = 300$ is outside the range`, R`Extrapolation: unreliable`]),
      MC(R`Beth mae $b = 0.12$ yn ei olygu yn yr enghraifft?`, R`What does $b = 0.12$ mean in the example?`, [[R`Mae'r pris yn codi tua £$12\,000$ am bob m² ychwanegol`, R`The price rises about £$12\,000$ for each extra m²`], [R`Y pris lleiaf yw £$12\,000$`, R`The lowest price is £$12\,000$`], [R`Mae $12\%$ o dai'n ddrud`, R`$12\%$ of houses are expensive`]],
        R`$0.12 \times £100\,000 = £12\,000$ am bob uned o $x$.`, R`$0.12 \times £100\,000 = £12\,000$ for each unit of $x$.`))
  ] };

  L["am-drv"] = { parts: [
    P("Dosraniadau tebygolrwydd", "Probability distributions",
      T(R`Mae **newidyn hap** yn rhif sy'n dibynnu ar siawns, fel sgôr dis. Mae **dosraniad tebygolrwydd** yn rhestru pob gwerth posibl a'i debygolrwydd. Gan fod un o'r gwerthoedd yn sicr o ddigwydd, mae'r tebygolrwyddau'n adio i $1$.`, R`A **random variable** is a number that depends on chance, like a dice score. A **probability distribution** lists every possible value and its probability. Since one of the values is certain to happen, the probabilities add to $1$.`,
        { key: K(["Newidyn hap", "Random variable", "Rhif sy'n dibynnu ar siawns", "A number that depends on chance"], ["Gwerth disgwyliedig", "Expected value", "Y cymedr tymor hir, $E(X)$", "The long-run mean, $E(X)$"], ["Ffwythiant tebygolrwydd", "Probability function", "Fformiwla ar gyfer $P(X = x)$", "A formula for $P(X = x)$"]) }),
      EX(R`Mae $P(X = x) = k(x + 1)$ ar gyfer $x = 0, 1, 2, 3$. Darganfyddwch $k$ a $P(X \ge 2)$.`, R`$P(X = x) = k(x + 1)$ for $x = 0, 1, 2, 3$. Find $k$ and $P(X \ge 2)$.`,
        [R`$k(1 + 2 + 3 + 4) = 1 \Rightarrow k = \tfrac1{10}$`, R`$P(X = 2) = 0.3$, $P(X = 3) = 0.4$`, R`$P(X \ge 2) = 0.7$`],
        [R`$k(1 + 2 + 3 + 4) = 1 \Rightarrow k = \tfrac1{10}$`, R`$P(X = 2) = 0.3$, $P(X = 3) = 0.4$`, R`$P(X \ge 2) = 0.7$`]),
      MC(R`Mae dis teg yn cael ei daflu. Beth yw $P(X = 4)$?`, R`A fair dice is rolled. What is $P(X = 4)$?`, [[R`$\tfrac16$`, R`$\tfrac16$`], [R`$\tfrac46$`, R`$\tfrac46$`], [R`$4$`, R`$4$`]],
        R`Chwe chanlyniad yr un mor debygol.`, R`Six equally likely outcomes.`)),
    P("Cymedr ac amrywiant", "Mean and variance",
      T(R`Dros lawer o dreialon, mae pob gwerth yn ymddangos tua $P(X = x)$ o'r amser, felly'r cyfartaledd yw $E(X) = \sum xP(X = x)$. Ar gyfer yr amrywiant, yr un syniad â data: cymedr y sgwariau minws sgwâr y cymedr, $E(X^2) - [E(X)]^2$.`, R`Over many trials, each value appears about $P(X = x)$ of the time, so the average is $E(X) = \sum xP(X = x)$. For the variance, the same idea as data: mean of the squares minus the square of the mean, $E(X^2) - [E(X)]^2$.`),
      EX(R`Darganfyddwch $E(X)$ a $\text{Var}(X)$ ar gyfer sgôr dis teg.`, R`Find $E(X)$ and $\text{Var}(X)$ for a fair dice score.`,
        [R`$E(X) = \tfrac{21}{6} = 3.5$`, R`$E(X^2) = \tfrac{91}{6}$`, R`$\text{Var}(X) = \tfrac{91}{6} - 12.25 = 2.92$`],
        [R`$E(X) = \tfrac{21}{6} = 3.5$`, R`$E(X^2) = \tfrac{91}{6}$`, R`$\text{Var}(X) = \tfrac{91}{6} - 12.25 = 2.92$`]),
      MC(R`Pam nad yw $E(X) = 3.5$ yn bosibl ar un tafliad?`, R`Why can't $E(X) = 3.5$ happen on one roll?`, [[R`Cyfartaledd tymor hir yw e, nid canlyniad unigol`, R`It is a long-run average, not a single outcome`], [R`Mae'r dis yn annheg`, R`The dice is unfair`], [R`Mae camgymeriad yn y fformiwla`, R`There is a mistake in the formula`]],
        R`Gwerth disgwyliedig $=$ cymedr dros lawer o dreialon.`, R`Expected value $=$ the mean over many trials.`))
  ] };

  // ---------- Unit 5 ----------
  L["am-forces"] = { parts: [
    P("Sgalarau a fectorau", "Scalars and vectors",
      T(R`Mae rhai meintiau angen cyfeiriad i wneud synnwyr. "Cerddwch $3$ km" ddim yn dweud ble rydych chi'n gorffen; "cerddwch $3$ km tua'r dwyrain" yn gwneud. Y cyntaf yw **pellter** (sgalar), yr ail yw **dadleoliad** (fector). Mewn un dimensiwn, mae'r arwydd ($+$ neu $-$) yn dangos y cyfeiriad.`, R`Some quantities need a direction to make sense. "Walk $3$ km" doesn't say where you end up; "walk $3$ km east" does. The first is **distance** (scalar), the second is **displacement** (vector). In one dimension, the sign ($+$ or $-$) shows the direction.`,
        { key: K(["Sgalar", "Scalar", "Maint yn unig", "Size only"], ["Fector", "Vector", "Maint a chyfeiriad", "Size and direction"], ["Grym cydeffaith", "Resultant force", "Effaith yr holl rymoedd gyda'i gilydd", "The combined effect of all the forces"]) }),
      MC(R`Pa bâr sy'n sgalar a'r fector cyfatebol?`, R`Which pair is a scalar and its matching vector?`, [[R`Buanedd a chyflymder`, R`Speed and velocity`], [R`Màs a phwysau`, R`Mass and weight`], [R`Amser a chyflymiad`, R`Time and acceleration`]],
        R`Mae buanedd yn sgalar; cyflymder yw buanedd gyda chyfeiriad.`, R`Speed is a scalar; velocity is speed with direction.`),
      T(R`Mae **màs** (kg) yn faint o fater ac nid yw'n newid. **Pwysau** (N) yw'r grym disgyrchiant arno, $W = mg$, ac mae'n dibynnu ar $g$. Byddai gofodwr $70$ kg yn dal i fod yn $70$ kg ar y Lleuad, ond yn pwyso llai.`, R`**Mass** (kg) is an amount of matter and doesn't change. **Weight** (N) is the gravity force on it, $W = mg$, and depends on $g$. A $70$ kg astronaut would still be $70$ kg on the Moon, but weigh less.`)),
    P("Diagramau grym ac ecwilibriwm", "Force diagrams and equilibrium",
      T(R`Lluniwch y gwrthrych ar ei ben ei hun, ac ychwanegwch saeth ar gyfer **pob** grym arno. Gwiriwch: pwysau (i lawr bob tro), adwaith normal (o bob arwyneb mae'n cyffwrdd), tyniant (o bob rhaff), ffrithiant (yn erbyn y mudiant), grym gyriant. Os yw'r grymoedd yn cydbwyso, mae'r gwrthrych mewn **ecwilibriwm**.`, R`Draw the object on its own, and add an arrow for **every** force on it. Check: weight (always down), normal reaction (from each surface it touches), tension (from each rope), friction (against motion), driving force. If the forces balance, the object is in **equilibrium**.`),
      EX(R`Mae bocs o fàs $3$ kg yn hongian ar raff ac mae dyn yn gwthio i fyny arno gyda $10$ N. Mae'n llonydd. Darganfyddwch y tyniant. ($g = 9.8$)`, R`A $3$ kg box hangs on a rope and a man pushes up on it with $10$ N. It is at rest. Find the tension. ($g = 9.8$)`,
        [R`I fyny: $T + 10$; i lawr: $29.4$`, R`Ecwilibriwm: $T + 10 = 29.4$`, R`$T = 19.4$ N`],
        [R`Up: $T + 10$; down: $29.4$`, R`Equilibrium: $T + 10 = 29.4$`, R`$T = 19.4$ N`]),
      MC(R`Mae awyren yn hedfan yn llorweddol ar gyflymder cyson. Beth sy'n wir?`, R`A plane flies horizontally at constant velocity. What is true?`, [[R`Mae'r grym cydeffaith yn sero`, R`The resultant force is zero`], [R`Mae'r gwthiad yn fwy na'r llusgiad`, R`The thrust is more than the drag`], [R`Does dim grymoedd arni`, R`There are no forces on it`]],
        R`Cyflymder cyson $=$ dim cyflymiad.`, R`Constant velocity $=$ no acceleration.`))
  ] };

  L["am-newton"] = { parts: [
    P("$F = ma$", "$F = ma$",
      T(R`Mae'r ail ddeddf yn cysylltu grym a mudiant: mae grym cydeffaith yn rhoi cyflymiad, ac mae màs mwy yn cyflymu'n llai am yr un grym. Mae $1$ N yn rhoi cyflymiad o $1$ m/s² i $1$ kg. Y camau: lluniwch ddiagram, darganfyddwch y grym **cydeffaith** yng nghyfeiriad y cyflymiad, yna $F = ma$.`, R`The second law links force and motion: a resultant force gives an acceleration, and a bigger mass accelerates less for the same force. $1$ N gives $1$ kg an acceleration of $1$ m/s². The steps: draw a diagram, find the **resultant** force in the direction of the acceleration, then $F = ma$.`,
        { key: K(["Newton (N)", "Newton (N)", "Y grym sy'n cyflymu $1$ kg ar $1$ m/s²", "The force that accelerates $1$ kg at $1$ m/s²"], ["Syrthni", "Inertia", "Tueddiad gwrthrych i aros yr un fath", "An object's tendency to stay the same"], ["Pâr trydedd ddeddf", "Third-law pair", "Grymoedd hafal a dirgroes ar ddau wrthrych", "Equal and opposite forces on two objects"]) }),
      EX(R`Mae cwch o fàs $800$ kg yn cael ei yrru gyda $2000$ N yn erbyn gwrthiant dŵr o $400$ N. Darganfyddwch y cyflymiad.`, R`An $800$ kg boat is driven with $2000$ N against water resistance of $400$ N. Find the acceleration.`,
        [R`$F = 2000 - 400 = 1600$ N`, R`$a = 1600 \div 800$`, R`$= 2$ m/s²`],
        [R`$F = 2000 - 400 = 1600$ N`, R`$a = 1600 \div 800$`, R`$= 2$ m/s²`]),
      MC(R`Pa rym sydd ei angen i gyflymu $50$ kg ar $0.4$ m/s²?`, R`What force is needed to accelerate $50$ kg at $0.4$ m/s²?`, [[R`$20$ N`, R`$20$ N`], [R`$125$ N`, R`$125$ N`], [R`$50.4$ N`, R`$50.4$ N`]],
        R`$50 \times 0.4 = 20$`, R`$50 \times 0.4 = 20$`)),
    P("Lifftiau a mudiant fertigol", "Lifts and vertical motion",
      T(R`Mewn lifft, mae dau rym ar y lifft: tyniant $T$ i fyny a phwysau $mg$ i lawr. Cymerwch gyfeiriad y **cyflymiad** fel positif. Yn cyflymu i fyny: $T - mg = ma$, felly $T > mg$. Yn cyflymu i lawr: $mg - T = ma$, felly $T < mg$. Ar gyflymder cyson: $T = mg$.`, R`In a lift, two forces act on the lift: tension $T$ up and weight $mg$ down. Take the direction of the **acceleration** as positive. Accelerating up: $T - mg = ma$, so $T > mg$. Accelerating down: $mg - T = ma$, so $T < mg$. At constant velocity: $T = mg$.`),
      EX(R`Mae person $60$ kg yn sefyll mewn lifft sy'n cyflymu i fyny ar $0.5$ m/s². Darganfyddwch y grym o'r llawr arno. ($g = 9.8$)`, R`A $60$ kg person stands in a lift accelerating upwards at $0.5$ m/s². Find the force from the floor on them. ($g = 9.8$)`,
        [R`$R - 60g = 60 \times 0.5$`, R`$R = 588 + 30$`, R`$= 618$ N`],
        [R`$R - 60g = 60 \times 0.5$`, R`$R = 588 + 30$`, R`$= 618$ N`]),
      MC(R`Mae lifft yn symud i fyny ond yn arafu. Ym mha gyfeiriad mae'r cyflymiad?`, R`A lift moves up but is slowing down. In which direction is the acceleration?`, [[R`I lawr`, R`Down`], [R`I fyny`, R`Up`], [R`Does dim cyflymiad`, R`There is no acceleration`]],
        R`Mae arafu'n golygu cyflymiad yn erbyn y cyflymder.`, R`Slowing means acceleration against the velocity.`))
  ] };

  L["am-motion"] = { parts: [
    P("Graffiau dadleoliad–amser", "Displacement–time graphs",
      T(R`Mae graddiant graff dadleoliad–amser yn dangos pa mor gyflym mae'r dadleoliad yn newid: dyna'r **cyflymder**. Graddiant serth $=$ cyflym; graddiant negatif $=$ symud yn ôl; llorweddol $=$ llonydd. Mae cromlin yn golygu bod y cyflymder yn newid.`, R`The gradient of a displacement–time graph shows how fast the displacement is changing: that is the **velocity**. Steep gradient $=$ fast; negative gradient $=$ moving back; horizontal $=$ at rest. A curve means the velocity is changing.`,
        { key: K(["Dadleoliad", "Displacement", "Pellter a chyfeiriad o'r man cychwyn", "Distance and direction from the start"], ["Cyflymder", "Velocity", "Buanedd mewn cyfeiriad", "Speed in a direction"], ["Cyflymiad", "Acceleration", "Cyfradd newid cyflymder", "Rate of change of velocity"]) }),
      EX(R`Mae person yn cerdded $600$ m mewn $5$ munud, yn aros $3$ munud, yna'n dychwelyd mewn $4$ munud. Darganfyddwch y cyflymder ar y ffordd yn ôl, mewn m/s.`, R`A person walks $600$ m in $5$ minutes, waits $3$ minutes, then returns in $4$ minutes. Find the velocity on the way back, in m/s.`,
        [R`$4$ munud $= 240$ s`, R`$-600 \div 240$`, R`$= -2.5$ m/s (yn ôl)`],
        [R`$4$ minutes $= 240$ s`, R`$-600 \div 240$`, R`$= -2.5$ m/s (backwards)`]),
      MC(R`Beth yw'r **buanedd** ar y ffordd yn ôl uchod?`, R`What is the **speed** on the way back above?`, [[R`$2.5$ m/s`, R`$2.5$ m/s`], [R`$-2.5$ m/s`, R`$-2.5$ m/s`], [R`$0$ m/s`, R`$0$ m/s`]],
        R`Mae buanedd yn sgalar: dim arwydd.`, R`Speed is a scalar: no sign.`)),
    P("Graffiau cyflymder–amser", "Velocity–time graphs",
      T(R`Ar graff cyflymder–amser, mae'r graddiant yn dangos y **cyflymiad**. Mae'r arwynebedd o dan y graff yn rhoi'r **dadleoliad**, gan fod cyflymder $\times$ amser $=$ dadleoliad ar gyfer pob stribed tenau. Holltwch yr arwynebedd yn siapiau syml.`, R`On a velocity–time graph, the gradient shows the **acceleration**. The area under the graph gives the **displacement**, since velocity $\times$ time $=$ displacement for each thin strip. Split the area into simple shapes.`),
      EX(R`Mae trên yn cyflymu o $0$ i $20$ m/s mewn $10$ s, yn teithio ar $20$ m/s am $60$ s, yna'n arafu i stop mewn $20$ s. Darganfyddwch y pellter a'r arafiad.`, R`A train accelerates from $0$ to $20$ m/s in $10$ s, travels at $20$ m/s for $60$ s, then slows to a stop in $20$ s. Find the distance and the deceleration.`,
        [R`Trapesiwm: $\tfrac12(90 + 60) \times 20 = 1500$ m`, R`Arafiad: $20 \div 20 = 1$ m/s²`, R`(Cyflymiad $= -1$ m/s²)`],
        [R`Trapezium: $\tfrac12(90 + 60) \times 20 = 1500$ m`, R`Deceleration: $20 \div 20 = 1$ m/s²`, R`(Acceleration $= -1$ m/s²)`]),
      MC(R`Ar graff cyflymder–amser, mae'r llinell yn llorweddol ar $8$ m/s. Beth yw'r cyflymiad?`, R`On a velocity–time graph, the line is horizontal at $8$ m/s. What is the acceleration?`, [[R`$0$`, R`$0$`], [R`$8$ m/s²`, R`$8$ m/s²`], [R`Does dim modd gwybod`, R`It can't be known`]],
        R`Graddiant sero.`, R`Zero gradient.`))
  ] };

  L["am-suvat"] = { parts: [
    P("Dewis hafaliad", "Choosing an equation",
      T(R`Mae pob hafaliad cyflymiad cyson yn cynnwys pedwar o'r pum maint $s, u, v, a, t$. Felly rhestrwch y tri sy'n hysbys a'r un rydych chi ei eisiau: mae'r maint sydd ddim yn eich rhestr yn dweud pa hafaliad i'w ddefnyddio. Er enghraifft, heb $t$: $v^2 = u^2 + 2as$.`, R`Each constant-acceleration equation contains four of the five quantities $s, u, v, a, t$. So list the three you know and the one you want: the quantity not on your list tells you which equation to use. For example, with no $t$: $v^2 = u^2 + 2as$.`,
        { key: K(["$u$", "$u$", "Cyflymder cychwynnol", "Initial velocity"], ["$v$", "$v$", "Cyflymder terfynol", "Final velocity"], ["$s$", "$s$", "Dadleoliad", "Displacement"]) }),
      EX(R`Mae car yn arafu o $25$ m/s ar $5$ m/s². Pa mor bell mae'n teithio cyn stopio?`, R`A car decelerates from $25$ m/s at $5$ m/s². How far does it travel before stopping?`,
        [R`$u = 25$, $v = 0$, $a = -5$, $s = ?$ (dim $t$)`, R`$0 = 625 - 10s$`, R`$s = 62.5$ m`],
        [R`$u = 25$, $v = 0$, $a = -5$, $s = ?$ (no $t$)`, R`$0 = 625 - 10s$`, R`$s = 62.5$ m`]),
      MC(R`Rydych chi'n gwybod $u$, $a$, $t$ ac eisiau $s$. Pa hafaliad?`, R`You know $u$, $a$, $t$ and want $s$. Which equation?`, [[R`$s = ut + \tfrac12at^2$`, R`$s = ut + \tfrac12at^2$`], [R`$v^2 = u^2 + 2as$`, R`$v^2 = u^2 + 2as$`], [R`$v = u + at$`, R`$v = u + at$`]],
        R`Does dim $v$ yn y rhestr.`, R`$v$ isn't on the list.`)),
    P("Mudiant fertigol o dan ddisgyrchiant", "Vertical motion under gravity",
      T(R`Ger arwyneb y Ddaear, heb wrthiant aer, mae pob gwrthrych yn cyflymu tuag i lawr ar $g = 9.8$ m/s². Os ydych chi'n cymryd **i fyny** fel positif, mae $a = -9.8$. Ar y pwynt uchaf, mae'r cyflymder yn sero am eiliad (ond nid y cyflymiad).`, R`Near the Earth's surface, without air resistance, every object accelerates downwards at $g = 9.8$ m/s². If you take **up** as positive, $a = -9.8$. At the highest point, the velocity is zero for a moment (but not the acceleration).`),
      EX(R`Mae carreg yn cael ei thaflu i fyny ar $19.6$ m/s o ben clogwyn $24.5$ m o uchder. Pa mor hir cyn iddi daro'r môr islaw?`, R`A stone is thrown up at $19.6$ m/s from the top of a $24.5$ m cliff. How long before it hits the sea below?`,
        [R`I fyny positif: $s = -24.5$, $u = 19.6$, $a = -9.8$`, R`$-24.5 = 19.6t - 4.9t^2 \Rightarrow t^2 - 4t - 5 = 0$`, R`$(t - 5)(t + 1) = 0$: $t = 5$ s`],
        [R`Up positive: $s = -24.5$, $u = 19.6$, $a = -9.8$`, R`$-24.5 = 19.6t - 4.9t^2 \Rightarrow t^2 - 4t - 5 = 0$`, R`$(t - 5)(t + 1) = 0$: $t = 5$ s`]),
      MC(R`Beth yw cyflymiad pêl ar y pwynt uchaf?`, R`What is a ball's acceleration at the highest point?`, [[R`$9.8$ m/s² tuag i lawr`, R`$9.8$ m/s² downwards`], [R`Sero`, R`Zero`], [R`$9.8$ m/s² tuag i fyny`, R`$9.8$ m/s² upwards`]],
        R`Mae disgyrchiant yn dal i weithredu.`, R`Gravity still acts.`))
  ] };

  // ---------- Unit 6 ----------
  L["am-graphs"] = { parts: [
    P("Fertigau, ymylon a graddau", "Vertices, edges and degrees",
      T(R`Mewn mathemateg arwahanol, mae **graff** yn rhwydwaith, nid siart. Mae'n modelu pethau sydd wedi'u cysylltu: trefi a ffyrdd, cyfrifiaduron a cheblau, pobl a chyfeillgarwch. Mae pob ymyl yn ychwanegu $1$ at radd y **ddau** fertig ar ei phen, felly mae swm y graddau'n $2 \times$ (nifer yr ymylon).`, R`In discrete maths, a **graph** is a network, not a chart. It models connected things: towns and roads, computers and cables, people and friendships. Each edge adds $1$ to the degree of **both** vertices at its ends, so the sum of the degrees is $2 \times$ (the number of edges).`,
        { key: K(["Fertig", "Vertex", "Pwynt (nod) yn y graff", "A point (node) in the graph"], ["Ymyl", "Edge", "Llinell sy'n uno dau fertig", "A line joining two vertices"], ["Gradd", "Degree", "Nifer yr ymylon wrth fertig", "The number of edges at a vertex"]) }),
      EX(R`Mae gan graff $6$ fertig, pob un o radd $3$. Faint o ymylon sydd?`, R`A graph has $6$ vertices, each of degree $3$. How many edges are there?`,
        [R`Swm y graddau $= 18$`, R`$18 \div 2$`, R`$= 9$ ymyl`],
        [R`Sum of degrees $= 18$`, R`$18 \div 2$`, R`$= 9$ edges`]),
      MC(R`Pam mae nifer y fertigau o radd odrif bob amser yn eilrif?`, R`Why is the number of odd-degree vertices always even?`, [[R`Mae swm y graddau'n eilrif`, R`The sum of the degrees is even`], [R`Mae pob gradd yn eilrif`, R`Every degree is even`], [R`Mae dolenni'n cyfrif $2$`, R`Loops count $2$`]],
        R`Mae odrif o odrifau'n rhoi swm odrif.`, R`An odd number of odd numbers gives an odd sum.`)),
    P("Teithiau, llwybrau a choed", "Walks, paths and trees",
      T(R`Mae'r geiriau'n mynd yn fwy caeth: **taith gerdded** (unrhyw ddilyniant o ymylon), **trail** (dim ymyl ddwywaith), **path** (dim fertig ddwywaith). Mae **cylched** yn path sy'n dychwelyd i'r dechrau. Mae **coeden** yn cysylltu popeth heb unrhyw gylched: gydag $n$ fertig mae angen $n - 1$ ymyl yn union.`, R`The words get stricter: **walk** (any sequence of edges), **trail** (no edge twice), **path** (no vertex twice). A **cycle** is a path that returns to the start. A **tree** connects everything without any cycle: with $n$ vertices it needs exactly $n - 1$ edges.`),
      EX(R`Mae gan graff cysylltiedig $8$ fertig a $12$ ymyl. Faint o ymylon sy'n rhaid eu tynnu i adael coeden rychwantu?`, R`A connected graph has $8$ vertices and $12$ edges. How many edges must be removed to leave a spanning tree?`,
        [R`Coeden rychwantu: $8 - 1 = 7$ ymyl`, R`$12 - 7$`, R`$= 5$`],
        [R`Spanning tree: $8 - 1 = 7$ edges`, R`$12 - 7$`, R`$= 5$`]),
      MC(R`Pa ddisgrifiad sy'n disgrifio graff cyflawn?`, R`Which describes a complete graph?`, [[R`Mae pob pâr o fertigau wedi'u huno gan un ymyl`, R`Every pair of vertices is joined by one edge`], [R`Does dim cylchedau`, R`There are no cycles`], [R`Mae pob gradd yn eilrif`, R`Every degree is even`]],
        R`$K_n$.`, R`$K_n$.`))
  ] };

  L["am-euler"] = { parts: [
    P("Pam mae graddau'n bwysig", "Why degrees matter",
      T(R`Ar lwybr sy'n defnyddio pob ymyl unwaith, bob tro rydych chi'n **cyrraedd** fertig rydych chi hefyd yn ei **adael**. Felly mae ymylon yn dod mewn parau ym mhob fertig canol: rhaid i'r radd fod yn **eilrif**. Dim ond y fertigau dechrau a diwedd all fod yn odrif, ac os yw'r llwybr yn caeedig, mae'r rheini'n eilrif hefyd.`, R`On a trail using every edge once, every time you **arrive** at a vertex you also **leave** it. So edges come in pairs at each middle vertex: the degree must be **even**. Only the start and end vertices can be odd, and if the trail is closed, those are even too.`,
        { key: K(["Ewleraidd", "Eulerian", "Pob gradd yn eilrif: llwybr caeedig drwy bob ymyl", "Every degree even: a closed trail through every edge"], ["Lled-Ewleraidd", "Semi-Eulerian", "Dau fertig odrif: llwybr agored drwy bob ymyl", "Two odd vertices: an open trail through every edge"], ["Cysylltiedig", "Connected", "Mae llwybr rhwng pob pâr o fertigau", "There is a path between every pair of vertices"]) }),
      EX(R`Mae gan graff cysylltiedig raddau $2, 3, 4, 3, 2, 2$. Ydy e'n Ewleraidd?`, R`A connected graph has degrees $2, 3, 4, 3, 2, 2$. Is it Eulerian?`,
        [R`Fertigau odrif: dau (y ddau $3$)`, R`Felly lled-Ewleraidd, nid Ewleraidd`, R`Mae llwybr agored o un fertig $3$ i'r llall`],
        [R`Odd vertices: two (both $3$s)`, R`So semi-Eulerian, not Eulerian`, R`There is an open trail from one degree-$3$ vertex to the other`]),
      MC(R`Mae gan graff $4$ fertig odrif. Ydy'n bosibl tynnu pob ymyl heb godi'r pensil?`, R`A graph has $4$ odd vertices. Is it possible to draw every edge without lifting the pencil?`, [[R`Nac ydy`, R`No`], [R`Ydy, gan ddechrau ar fertig odrif`, R`Yes, starting at an odd vertex`], [R`Ydy, bob tro`, R`Yes, always`]],
        R`Mwy na dau fertig odrif: dim un.`, R`More than two odd vertices: neither.`)),
    P("Gwneud graff yn Ewleraidd", "Making a graph Eulerian",
      T(R`I droi graff yn Ewleraidd, rhaid gwneud pob gradd odrif yn eilrif. Mae ymyl newydd rhwng **dau** fertig odrif yn trwsio'r ddau ar unwaith. Felly gyda $2k$ fertig odrif, mae angen o leiaf $k$ ymyl newydd. Mewn graff syml, gwiriwch nad yw'r ymyl newydd yn dyblu ymyl sy'n bodoli.`, R`To make a graph Eulerian, every odd degree must become even. A new edge between **two** odd vertices fixes both at once. So with $2k$ odd vertices, at least $k$ new edges are needed. In a simple graph, check the new edge doesn't double an existing one.`),
      EX(R`Mae gan graff fertigau odrif $A$, $B$, $C$, $D$. Mae $AB$ ac $CD$ eisoes yn ymylon. Pa ymylon allech chi eu hychwanegu (gan aros yn syml)?`, R`A graph has odd vertices $A$, $B$, $C$, $D$. $AB$ and $CD$ are already edges. Which edges could you add (staying simple)?`,
        [R`Ni ellir ychwanegu $AB$ na $CD$ eto`, R`Parau eraill: $AC$ a $BD$, neu $AD$ a $BC$`, R`Dau ymyl newydd`],
        [R`$AB$ and $CD$ can't be added again`, R`Other pairings: $AC$ and $BD$, or $AD$ and $BC$`, R`Two new edges`]),
      MC(R`Beth yw'r gwahaniaeth rhwng Ewleraidd a lled-Ewleraidd ar gyfer postmon?`, R`What is the difference between Eulerian and semi-Eulerian for a postman?`, [[R`Ewleraidd: gall ddychwelyd i'r dechrau; lled: mae'n gorffen yn rhywle arall`, R`Eulerian: he can return to the start; semi: he finishes somewhere else`], [R`Does dim gwahaniaeth`, R`No difference`], [R`Lled-Ewleraidd sy'n dychwelyd`, R`Semi-Eulerian returns`]],
        R`Llwybr caeedig yn erbyn llwybr agored.`, R`A closed trail versus an open trail.`))
  ] };

  L["am-algo"] = { parts: [
    P("Beth sy'n gwneud algorithm", "What makes an algorithm",
      T(R`Mae rysáit yn fath o algorithm: camau mewn trefn i gyrraedd canlyniad. Ond mewn mathemateg, rhaid i bob cam fod yn **ddiamwys** (heb "ychwanegwch ychydig o halen"), rhaid i'r broses **orffen**, a rhaid iddi roi'r ateb **cywir** ar gyfer pob mewnbwn dilys.`, R`A recipe is a kind of algorithm: steps in order to reach a result. But in maths, every step must be **unambiguous** (no "add a little salt"), the process must **stop**, and it must give the **correct** answer for every valid input.`,
        { key: K(["Algorithm", "Algorithm", "Cyfarwyddiadau manwl gywir, cyfyngedig", "Precise, finite instructions"], ["Tabl olrhain", "Trace table", "Cofnod o'r newidynnau ar bob cam", "A record of the variables at each step"], ["Colyn", "Pivot", "Yr eitem mae didoli cyflym yn rhannu o'i hamgylch", "The item quick sort splits around"]) }),
      EX(R`Algorithm: (1) $A = 48$, $B = 18$. (2) Os $B = 0$, allbwn $A$. (3) $R =$ gweddill $A \div B$; $A = B$; $B = R$; ewch i (2). Beth yw'r allbwn?`, R`Algorithm: (1) $A = 48$, $B = 18$. (2) If $B = 0$, output $A$. (3) $R =$ remainder of $A \div B$; $A = B$; $B = R$; go to (2). What is the output?`,
        [R`$(48, 18) \to R = 12 \to (18, 12)$`, R`$\to R = 6 \to (12, 6) \to R = 0 \to (6, 0)$`, R`Allbwn $6$ (y ffactor cyffredin mwyaf)`],
        [R`$(48, 18) \to R = 12 \to (18, 12)$`, R`$\to R = 6 \to (12, 6) \to R = 0 \to (6, 0)$`, R`Output $6$ (the highest common factor)`]),
      MC(R`Pa siâp siart llif yw "Mewnbwn $n$"?`, R`Which flowchart shape is "Input $n$"?`, [[R`Paralelogram`, R`Parallelogram`], [R`Diemwnt`, R`Diamond`], [R`Hirgrwn`, R`Oval`]],
        R`Mewnbwn ac allbwn: paralelogram.`, R`Input and output: parallelogram.`)),
    P("Didoli swigod a didoli cyflym", "Bubble sort and quick sort",
      T(R`**Swigod:** mae'r gwerthoedd mawr yn "codi" i'r diwedd fel swigod, un dramwyfa ar y tro. Mae'n syml ond yn araf ar restrau hir. **Cyflym:** mae pob colyn yn mynd yn syth i'w safle terfynol, ac mae'r rhestr yn hollti'n ddwy ran lai. Ysgrifennwch y rhestr ar ôl **pob** tramwyfa.`, R`**Bubble:** large values "rise" to the end like bubbles, one pass at a time. It is simple but slow on long lists. **Quick:** each pivot goes straight to its final place, and the list splits into two smaller parts. Write out the list after **every** pass.`),
      EX(R`Didolwch $8, 3, 6, 1, 7$ yn esgynnol gyda didoli cyflym (colyn: yr eitem ganol, neu'r un i'r dde o'r canol).`, R`Sort $8, 3, 6, 1, 7$ into ascending order with quick sort (pivot: the middle item, or the one right of the middle).`,
        [R`Colyn $6$: $3, 1, \mathbf{6}, 8, 7$`, R`Colynnau $1$ (o $3, 1$) ac $7$ (o $8, 7$): $1, 3, 6, 7, 8$`, R`Mae pob eitem wedi bod yn golyn neu ar ei phen ei hun: wedi'i didoli`],
        [R`Pivot $6$: $3, 1, \mathbf{6}, 8, 7$`, R`Pivots $1$ (from $3, 1$) and $7$ (from $8, 7$): $1, 3, 6, 7, 8$`, R`Every item has been a pivot or is alone: sorted`]),
      MC(R`Pryd mae didoli swigod yn stopio?`, R`When does bubble sort stop?`, [[R`Ar ôl tramwyfa heb unrhyw gyfnewid`, R`After a pass with no swaps`], [R`Ar ôl un dramwyfa`, R`After one pass`], [R`Pan mae'r eitem gyntaf yn y lle iawn`, R`When the first item is in place`]],
        R`Dim cyfnewid $=$ mae'r rhestr mewn trefn.`, R`No swaps $=$ the list is in order.`))
  ] };

  L["am-mst"] = { parts: [
    P("Algorithm Kruskal", "Kruskal's algorithm",
      T(R`Mae Kruskal yn **farus**: mae'n cymryd yr ymyl rataf sydd ar gael bob tro, cyhyd â'i bod ddim yn gwneud cylched. Mae cylched yn golygu bod y ddau fertig eisoes wedi'u cysylltu, felly byddai'r ymyl yn wastraff. Stopiwch ar $n - 1$ ymyl.`, R`Kruskal is **greedy**: it takes the cheapest available edge each time, as long as it doesn't make a cycle. A cycle means the two vertices are already connected, so the edge would be wasted. Stop at $n - 1$ edges.`,
        { key: K(["Coeden rychwantu leiaf", "Minimum spanning tree", "Coeden rychwantu gyda'r cyfanswm pwysau lleiaf", "A spanning tree with the least total weight"], ["Barus", "Greedy", "Dewis y gorau ar unwaith bob tro", "Choosing the best immediate option each time"], ["Matrics pellter", "Distance matrix", "Tabl o bwysau rhwng pob pâr", "A table of weights between every pair"]) }),
      EX(R`Ymylon: $AB = 5$, $AC = 3$, $AD = 7$, $BC = 4$, $BD = 2$, $CD = 6$. Darganfyddwch y CRhL gyda Kruskal.`, R`Edges: $AB = 5$, $AC = 3$, $AD = 7$, $BC = 4$, $BD = 2$, $CD = 6$. Find the MST with Kruskal.`,
        [R`Trefn: $BD$ 2, $AC$ 3, $BC$ 4, $AB$ 5, $CD$ 6, $AD$ 7`, R`Derbyn $BD$, $AC$, $BC$ (mae $A$–$C$–$B$–$D$ nawr wedi'u cysylltu)`, R`Cyfanswm $2 + 3 + 4 = 9$`],
        [R`Order: $BD$ 2, $AC$ 3, $BC$ 4, $AB$ 5, $CD$ 6, $AD$ 7`, R`Accept $BD$, $AC$, $BC$ ($A$–$C$–$B$–$D$ now connected)`, R`Total $2 + 3 + 4 = 9$`]),
      MC(R`Yn yr enghraifft, pam mae $AB$ yn cael ei wrthod?`, R`In the example, why is $AB$ rejected?`, [[R`Mae $A$ a $B$ eisoes wedi'u cysylltu drwy $C$`, R`$A$ and $B$ are already connected via $C$`], [R`Mae'n rhy hir`, R`It is too long`], [R`Mae gennym ddigon o ymylon yn barod`, R`We already have enough edges`]],
        R`Byddai'n gwneud y gylched $A$–$C$–$B$–$A$.`, R`It would make the cycle $A$–$C$–$B$–$A$.`)),
    P("Algorithm Prim", "Prim's algorithm",
      T(R`Mae Prim yn **tyfu** un goeden o fertig cychwyn. Bob cam, edrychwch ar bob ymyl o'r goeden i fertig newydd, a dewiswch y rataf. Gan eich bod chi bob amser yn ychwanegu fertig **newydd**, does dim modd gwneud cylched. Ar fatrics, croeswch res y fertig newydd allan a chwiliwch yn ei golofn.`, R`Prim **grows** one tree from a starting vertex. At each step, look at every edge from the tree to a new vertex, and pick the cheapest. Since you always add a **new** vertex, you can't make a cycle. On a matrix, cross out the new vertex's row and search in its column.`),
      EX(R`Defnyddiwch Prim o $A$ ar yr un graff.`, R`Use Prim from $A$ on the same graph.`,
        [R`O $A$: $AC$ 3 (lleiaf o $5, 3, 7$)`, R`O $\{A, C\}$: $CB$ 4; o $\{A, B, C\}$: $BD$ 2`, R`Yr un goeden, cyfanswm $9$`],
        [R`From $A$: $AC$ 3 (least of $5, 3, 7$)`, R`From $\{A, C\}$: $CB$ 4; from $\{A, B, C\}$: $BD$ 2`, R`The same tree, total $9$`]),
      MC(R`Pam nad yw Prim yn ychwanegu $BD$ yn gyntaf, er mai dyma'r ymyl rataf?`, R`Why doesn't Prim add $BD$ first, even though it is the cheapest edge?`, [[R`Dydy hi ddim yn cyffwrdd â'r goeden eto`, R`It doesn't touch the tree yet`], [R`Mae'n gwneud cylched`, R`It makes a cycle`], [R`Mae Prim yn dewis yr ymyl hiraf`, R`Prim picks the longest edge`]],
        R`Mae Prim yn ehangu o'r fertigau sydd eisoes yn y goeden.`, R`Prim expands from the vertices already in the tree.`))
  ] };

  L["am-dijkstra"] = { parts: [
    P("Labeli parhaol a dros dro", "Permanent and temporary labels",
      T(R`Syniad Dijkstra: y fertig dros dro gyda'r label **lleiaf** sydd wedi cael ei bellter byrraf, oherwydd byddai unrhyw lwybr arall yn mynd drwy fertig sydd eisoes yn bellach. Felly gwnewch ef yn barhaol, a defnyddiwch ef i ddiweddaru ei gymdogion.`, R`Dijkstra's idea: the temporary vertex with the **smallest** label has its shortest distance, because any other route would go through a vertex that is already further. So make it permanent, and use it to update its neighbours.`,
        { key: K(["Label parhaol", "Permanent label", "Y pellter byrraf terfynol", "The final shortest distance"], ["Label dros dro", "Temporary label", "Y pellter gorau hyd yma", "The best distance so far"], ["Olrhain yn ôl", "Trace back", "Dilyn y llwybr o'r diwedd i'r dechrau", "Follow the route from end to start"]) }),
      EX(R`Ymylon: $SA = 7$, $SB = 3$, $BA = 2$, $AC = 4$, $BC = 9$, $CT = 1$, $AT = 8$. Darganfyddwch y llwybr byrraf o $S$ i $T$.`, R`Edges: $SA = 7$, $SB = 3$, $BA = 2$, $AC = 4$, $BC = 9$, $CT = 1$, $AT = 8$. Find the shortest path from $S$ to $T$.`,
        [R`$S$ 0; $B$ 3; $A = \min(7, 5) = 5$`, R`$C = \min(12, 9) = 9$; $T = \min(13, 10) = 10$`, R`Llwybr $S B A C T$, hyd $10$`],
        [R`$S$ 0; $B$ 3; $A = \min(7, 5) = 5$`, R`$C = \min(12, 9) = 9$; $T = \min(13, 10) = 10$`, R`Route $S B A C T$, length $10$`]),
      MC(R`Pam mae Dijkstra'n methu gyda phwysau negatif?`, R`Why does Dijkstra fail with negative weights?`, [[R`Gall llwybr hirach ddod yn fyrrach yn nes ymlaen, felly mae label parhaol yn anghywir`, R`A longer route could become shorter later, so a permanent label is wrong`], [R`Mae'n mynd yn rhy araf`, R`It gets too slow`], [R`Does dim fertigau`, R`There are no vertices`]],
        R`Mae'r algorithm yn tybio bod ychwanegu ymyl byth yn lleihau'r pellter.`, R`The algorithm assumes adding an edge never reduces the distance.`)),
    P("Dangos y gwaith ac olrhain y llwybr", "Showing working and tracing the route",
      T(R`Ym mhob blwch, ysgrifennwch drefn y label parhaol, y label parhaol ei hun, a phob label dros dro (wedi'u croesi allan pan gân nhw eu disodli). I ddarganfod y llwybr, dechreuwch yn y diwedd: mae ymyl ar y llwybr pan **gwahaniaeth y labeli parhaol $=$ pwysau'r ymyl**.`, R`In each box, write the order of the permanent label, the permanent label itself, and every temporary label (crossed out when replaced). To find the route, start at the end: an edge is on the route when **the difference in permanent labels $=$ the edge weight**.`),
      EX(R`Labeli parhaol: $S$ 0, $P$ 4, $Q$ 6, $R$ 9, $T$ 11. Ymylon: $SP = 4$, $PQ = 2$, $SQ = 7$, $QR = 3$, $RT = 2$, $QT = 6$. Darganfyddwch y llwybr.`, R`Permanent labels: $S$ 0, $P$ 4, $Q$ 6, $R$ 9, $T$ 11. Edges: $SP = 4$, $PQ = 2$, $SQ = 7$, $QR = 3$, $RT = 2$, $QT = 6$. Find the route.`,
        [R`$T$: $11 - 9 = 2 = RT$ ✓ ($11 - 6 = 5 \ne 6$)`, R`$R$: $9 - 6 = 3 = QR$ ✓; $Q$: $6 - 4 = 2 = PQ$ ✓`, R`$P$: $4 - 0 = 4 = SP$ ✓: $S P Q R T$`],
        [R`$T$: $11 - 9 = 2 = RT$ ✓ ($11 - 6 = 5 \ne 6$)`, R`$R$: $9 - 6 = 3 = QR$ ✓; $Q$: $6 - 4 = 2 = PQ$ ✓`, R`$P$: $4 - 0 = 4 = SP$ ✓: $S P Q R T$`]),
      MC(R`Beth mae Dijkstra'n ei roi i chi, ar wahân i'r llwybr i $T$?`, R`What does Dijkstra give you, apart from the route to $T$?`, [[R`Y pellter byrraf o'r dechrau i bob fertig`, R`The shortest distance from the start to every vertex`], [R`Coeden rychwantu leiaf`, R`A minimum spanning tree`], [R`Llwybr Ewleraidd`, R`An Eulerian trail`]],
        R`Mae pob label parhaol yn bellter byrraf.`, R`Every permanent label is a shortest distance.`))
  ] };

  L["am-cpa"] = { parts: [
    P("Adeiladu'r rhwydwaith", "Building the network",
      T(R`Mae prosiect (adeiladu tŷ, trefnu gŵyl) yn cynnwys gweithgareddau sy'n dibynnu ar ei gilydd. Mae'r **tabl rhagflaenu** yn dweud pa rai sy'n gorfod gorffen yn gyntaf. Yn y rhwydwaith, mae pob **arc** yn weithgaredd a phob **nod** yn foment pan mae rhai gweithgareddau'n gorffen ac eraill yn gallu dechrau.`, R`A project (building a house, running a festival) is made of activities that depend on each other. The **precedence table** says which must finish first. In the network, each **arc** is an activity and each **node** is a moment when some activities finish and others can start.`,
        { key: K(["Gweithgaredd critigol", "Critical activity", "Arnawf sero: bydd oedi'n gohirio'r prosiect", "Zero float: a delay holds up the project"], ["Arnawf", "Float", "Faint gall gweithgaredd gael ei oedi", "How much an activity can be delayed"], ["Siart Gantt", "Gantt chart", "Barrau ar linell amser", "Bars on a timeline"]) }),
      EX(R`Tabl: $A$ (4, dim), $B$ (6, dim), $C$ (3, $A$), $D$ (5, $A$ a $B$), $E$ (2, $C$ a $D$). Darganfyddwch yr amser cwblhau lleiaf.`, R`Table: $A$ (4, none), $B$ (6, none), $C$ (3, $A$), $D$ (5, $A$ and $B$), $E$ (2, $C$ and $D$). Find the least completion time.`,
        [R`$C$ yn dechrau ar $4$, yn gorffen ar $7$`, R`$D$ yn dechrau ar $\max(4, 6) = 6$, yn gorffen ar $11$`, R`$E$ yn dechrau ar $\max(7, 11) = 11$: cwblhau ar $13$`],
        [R`$C$ starts at $4$, finishes at $7$`, R`$D$ starts at $\max(4, 6) = 6$, finishes at $11$`, R`$E$ starts at $\max(7, 11) = 11$: complete at $13$`]),
      MC(R`Pam mae'r pas ymlaen yn cymryd y **mwyaf**?`, R`Why does the forward pass take the **largest**?`, [[R`Rhaid aros i'r holl weithgareddau blaenorol orffen`, R`You must wait for all previous activities to finish`], [R`I wneud y prosiect yn hirach`, R`To make the project longer`], [R`Mae'n rheol fympwyol`, R`It is an arbitrary rule`]],
        R`Dydy gweithgaredd ddim yn gallu dechrau nes bod pob un o'i ragflaenwyr wedi gorffen.`, R`An activity can't start until all its predecessors have finished.`)),
    P("Arnawf a'r llwybr critigol", "Float and the critical path",
      T(R`Mae'r pas yn ôl yn gofyn: beth yw'r amser **hwyraf** y gall pob digwyddiad ddigwydd heb ohirio'r diwedd? Cymerwch y **lleiaf** wrth fynd yn ôl. Mae **arnawf** yn mesur y llacrwydd: arnawf $=$ hwyraf diwedd $-$ cynharaf dechrau $-$ hyd. Arnawf sero $=$ critigol.`, R`The backward pass asks: what is the **latest** each event can happen without delaying the end? Take the **smallest** going back. **Float** measures the slack: float $=$ latest finish $-$ earliest start $-$ duration. Zero float $=$ critical.`),
      EX(R`Yn yr enghraifft uchod, darganfyddwch arnawf $C$ ac $A$, a'r llwybr critigol.`, R`In the example above, find the float of $C$ and $A$, and the critical path.`,
        [R`Rhaid i $E$ ddechrau erbyn $11$, felly rhaid i $C$ orffen erbyn $11$: arnawf $11 - 4 - 3 = 4$`, R`Rhaid i $A$ orffen erbyn $\min(11 - 3, 11 - 5) = 6$: arnawf $6 - 0 - 4 = 2$`, R`Critigol: $B$, $D$, $E$ ($6 + 5 + 2 = 13$)`],
        [R`$E$ must start by $11$, so $C$ must finish by $11$: float $11 - 4 - 3 = 4$`, R`$A$ must finish by $\min(11 - 3, 11 - 5) = 6$: float $6 - 0 - 4 = 2$`, R`Critical: $B$, $D$, $E$ ($6 + 5 + 2 = 13$)`]),
      MC(R`Mae gweithgaredd critigol yn cael ei oedi $2$ ddiwrnod. Beth sy'n digwydd?`, R`A critical activity is delayed by $2$ days. What happens?`, [[R`Mae'r prosiect yn gorffen $2$ ddiwrnod yn hwyrach`, R`The project finishes $2$ days later`], [R`Dim byd, oherwydd yr arnawf`, R`Nothing, because of the float`], [R`Mae'r prosiect yn gorffen yn gynt`, R`The project finishes sooner`]],
        R`Dim arnawf i amsugno'r oedi.`, R`No float to absorb the delay.`))
  ] };

  L["am-lp"] = { parts: [
    P("Llunio problem", "Formulating a problem",
      T(R`Mae rhaglennu llinol yn ateb cwestiynau fel "faint o bob cynnyrch ddylai ffatri ei wneud i wneud yr elw mwyaf?". Tri chynhwysyn: **newidynnau** (beth rydych chi'n ei benderfynu), **cyfyngiadau** (terfynau ar amser, deunydd, arian, fel anhafaleddau), ac **amcan** (beth i'w wneud yn fwyaf neu'n lleiaf).`, R`Linear programming answers questions like "how many of each product should a factory make for the most profit?". Three ingredients: **variables** (what you decide), **constraints** (limits on time, material, money, as inequalities), and an **objective** (what to maximise or minimise).`,
        { key: K(["Cyfyngiad", "Constraint", "Terfyn wedi'i ysgrifennu fel anhafaledd", "A limit written as an inequality"], ["Ffwythiant amcan", "Objective function", "Y mynegiad i'w wneud yn fwyaf neu'n lleiaf", "The expression to maximise or minimise"], ["Rhanbarth dichonadwy", "Feasible region", "Pwyntiau sy'n bodloni pob cyfyngiad", "Points satisfying every constraint"]) }),
      EX(R`Mae pobydd yn gwneud $x$ bara ac $y$ cacen. Mae bara'n defnyddio $500$ g o flawd, cacen $300$ g, ac mae $15$ kg o flawd. Mae angen o leiaf $10$ bara. Elw: £$1.20$ y bara, £$2$ y gacen. Lluniwch y broblem.`, R`A baker makes $x$ loaves and $y$ cakes. A loaf uses $500$ g of flour, a cake $300$ g, and there are $15$ kg of flour. At least $10$ loaves are needed. Profit: £$1.20$ per loaf, £$2$ per cake. Formulate the problem.`,
        [R`Blawd: $500x + 300y \le 15\,000 \Rightarrow 5x + 3y \le 150$`, R`$x \ge 10$, $y \ge 0$`, R`Gwneud $P = 1.2x + 2y$ yn fwyaf`],
        [R`Flour: $500x + 300y \le 15\,000 \Rightarrow 5x + 3y \le 150$`, R`$x \ge 10$, $y \ge 0$`, R`Maximise $P = 1.2x + 2y$`]),
      MC(R`"Rhaid gwneud o leiaf dwywaith cymaint o $x$ ag $y$." Pa anhafaledd?`, R`"At least twice as many $x$ as $y$ must be made." Which inequality?`, [[R`$x \ge 2y$`, R`$x \ge 2y$`], [R`$2x \ge y$`, R`$2x \ge y$`], [R`$x + y \ge 2$`, R`$x + y \ge 2$`]],
        R`Profwch: $x = 10$, $y = 5$ yn bodloni.`, R`Test: $x = 10$, $y = 5$ satisfies it.`)),
    P("Datrys yn graffigol", "Solving graphically",
      T(R`Lluniwch bob cyfyngiad fel llinell, a lliwiwch yr ochr **sydd ddim** ei hangen. Mae'r rhanbarth gwyn sydd ar ôl yn ddichonadwy. Gan fod yr amcan yn llinol, mae ei werth mwyaf neu leiaf mewn **cornel**. Naill ai profwch bob cornel, neu llithrwch linell amcan ar draws y rhanbarth.`, R`Draw each constraint as a line, and shade the side that **isn't** needed. The unshaded region left is feasible. Since the objective is linear, its largest or least value is at a **corner**. Either test every corner, or slide an objective line across the region.`),
      EX(R`Gyda $5x + 3y \le 150$, $x \ge 10$, $y \ge 0$, gwnewch $P = 1.2x + 2y$ yn fwyaf.`, R`With $5x + 3y \le 150$, $x \ge 10$, $y \ge 0$, maximise $P = 1.2x + 2y$.`,
        [R`Corneli: $(10, 0)$, $(30, 0)$, $(10, \tfrac{100}{3})$`, R`$P$: $12$, $36$, $12 + 66.7 = 78.7$`, R`Cyfanrifau: $(10, 33)$ yn rhoi £$78$ ($5 \cdot 10 + 3 \cdot 33 = 149 \le 150$ ✓)`],
        [R`Corners: $(10, 0)$, $(30, 0)$, $(10, \tfrac{100}{3})$`, R`$P$: $12$, $36$, $12 + 66.7 = 78.7$`, R`Integers: $(10, 33)$ gives £$78$ ($5 \cdot 10 + 3 \cdot 33 = 149 \le 150$ ✓)`]),
      MC(R`Pam mae'r optimwm mewn cornel?`, R`Why is the optimum at a corner?`, [[R`Mae llinell amcan sy'n llithro'n gadael y rhanbarth ar gornel olaf`, R`A sliding objective line leaves the region at a last corner`], [R`Dyna lle mae'r cyfyngiadau i gyd yn sero`, R`That is where all the constraints are zero`], [R`Mae'n rheol o'r gyfrifiannell`, R`It is a calculator rule`]],
        R`Mae'r amcan yn llinol, felly does dim brig y tu mewn i'r rhanbarth.`, R`The objective is linear, so there is no peak inside the region.`))
  ] };
})();
