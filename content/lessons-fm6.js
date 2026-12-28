// Further Maths A2 Unit 6 lessons (Further Mechanics B). g = 9.8. Builds on AS Unit 3, Unit 4 differential equations and A level Maths mechanics.
// Every worked example is checked by /tmp/les_u6.py. Welsh is a first draft.
(() => {
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen, g) => Object.assign({ ex: [cy, en], s: [scy, sen] }, g ? { g } : {});
  const MC = (cy, en, o, w, g) => Object.assign({ mc: [cy, en], o, k: 0, w }, g ? { g } : {});
  const AX = (o) => Object.assign({}, o, { txt: [[o.x[1] - (o.x[1] - o.x[0]) * 0.02, o.y[0] + (o.y[1] - o.y[0]) * 0.07, o.xl ?? "x", 3, "end"], [o.x[0] + (o.x[1] - o.x[0]) * 0.03, o.y[1] - (o.y[1] - o.y[0]) * 0.04, o.yl ?? "y", 3, "start"]].concat(o.txt || []) });
  const AR = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
  const c60 = Math.cos(Math.PI / 3), s60 = Math.sin(Math.PI / 3);

  window.LESSONS = Object.assign(window.LESSONS || {}, {

    // ======================= VARIABLE ACCELERATION =======================
    "fn-varacc": { parts: [
      P("Cyflymiad fel ffwythiant o amser", "Acceleration as a function of time",
        T(R`Mewn Mathemateg Safon Uwch, roedd $a$ yn ffwythiant o $t$, ac roeddech chi'n integru: $v = \int a\,dt$, $x = \int v\,dt$. Mae'r un peth yn wir yma, ond gall y ffwythiannau fod yn esbonyddol neu drigonometrig. **Cofiwch y cysonyn** bob tro, a'i ddarganfod o'r amodau cychwynnol.`, R`In A level Maths, $a$ was a function of $t$, and you integrated: $v = \int a\,dt$, $x = \int v\,dt$. The same is true here, but the functions can be exponential or trigonometric. **Remember the constant** every time, and find it from the initial conditions.`),
        EX(R`Mae $a = 4e^{-2t}$, ac mae'r gronyn yn dechrau o ddisymudedd yn y tarddbwynt. Darganfyddwch $v$ ac $x$ pan $t = 1$, a'r cyflymder terfynol.`, R`$a = 4e^{-2t}$, and the particle starts from rest at the origin. Find $v$ and $x$ when $t = 1$, and the limiting velocity.`,
          [R`$v = -2e^{-2t} + c$; $v(0) = 0 \Rightarrow c = 2$: $v = 2(1 - e^{-2t})$`, R`$v(1) = 2(1 - e^{-2}) = 1.73$ m s$^{-1}$; $v \to 2$ m s$^{-1}$`, R`$x = 2t + e^{-2t} - 1$; $x(1) = 1 + e^{-2} = 1.14$ m`], [R`$v = -2e^{-2t} + c$; $v(0) = 0 \Rightarrow c = 2$: $v = 2(1 - e^{-2t})$`, R`$v(1) = 2(1 - e^{-2}) = 1.73$ m s$^{-1}$; $v \to 2$ m s$^{-1}$`, R`$x = 2t + e^{-2t} - 1$; $x(1) = 1 + e^{-2} = 1.14$ m`]),
        MC(R`Pam mae angen cysonyn newydd wrth integru $v$ i gael $x$?`, R`Why is a new constant needed when integrating $v$ to get $x$?`, [["Mae'n dibynnu ar y safle cychwynnol", "It depends on the starting position"], ["Nid oes ei angen", "It isn't needed"], ["Mae bob amser yn $0$", "It is always $0$"]], [R`Mae $x(0)$ yn rhoi'r cysonyn.`, R`$x(0)$ gives the constant.`])),
      P("Cyflymiad fel ffwythiant o gyflymder", "Acceleration as a function of velocity",
        T(R`Mae gwrthiant aer neu ddŵr yn dibynnu ar y **cyflymder**, felly mae $a = f(v)$. Mae dau ddull:
- Angen **amser**: $\dfrac{dv}{dt} = f(v) \Rightarrow \displaystyle\int \frac{dv}{f(v)} = \int dt$.
- Angen **pellter**: $v\dfrac{dv}{dx} = f(v) \Rightarrow \displaystyle\int \frac{v\,dv}{f(v)} = \int dx$.

Mae **cyflymder terfynol** pan $f(v) = 0$: nid yw'r gronyn yn ei gyrraedd byth, ond mae'n agosáu ato.`, R`Air or water resistance depends on **velocity**, so $a = f(v)$. There are two methods:
- Need **time**: $\dfrac{dv}{dt} = f(v) \Rightarrow \displaystyle\int \frac{dv}{f(v)} = \int dt$.
- Need **distance**: $v\dfrac{dv}{dx} = f(v) \Rightarrow \displaystyle\int \frac{v\,dv}{f(v)} = \int dx$.

**Terminal velocity** is when $f(v) = 0$: the particle never reaches it, but approaches it.`,
          { g: AX({ x: [0, 30], y: [0, 55], xt: 5, yt: 10, xl: "t", yl: "v", fns: [{ f: (t) => 49 * (1 - Math.exp(-0.2 * t)), c: 0 }, { f: () => 49, c: 3, dash: 1 }], txt: [[25, 51.5, "v = 49", 3, "middle"]], cap: [R`Cwympo gyda gwrthiant $0.4v$ ($m = 2$ kg): mae $v$ yn agosáu at $49$ m s$^{-1}$.`, R`Falling with resistance $0.4v$ ($m = 2$ kg): $v$ approaches $49$ m s$^{-1}$.`] }) }),
        EX(R`Mae pêl $0.5$ kg yn cael ei thaflu'n fertigol i fyny ar $20$ m s$^{-1}$ gyda gwrthiant $0.1v^2$ N. Darganfyddwch yr uchder mwyaf (3 ff.y.).`, R`A $0.5$ kg ball is thrown vertically upwards at $20$ m s$^{-1}$ with resistance $0.1v^2$ N. Find the greatest height (3 s.f.).`,
          [R`I fyny: $0.5v\dfrac{dv}{dx} = -4.9 - 0.1v^2 \Rightarrow \dfrac{v\,dv}{49 + v^2} = -0.2\,dx$`, R`$\tfrac{1}{2}\ln\dfrac{49 + 400}{49} = 0.2H$`, R`$H = 2.5\ln\dfrac{449}{49} = 5.54$ m`], [R`Upwards: $0.5v\dfrac{dv}{dx} = -4.9 - 0.1v^2 \Rightarrow \dfrac{v\,dv}{49 + v^2} = -0.2\,dx$`, R`$\tfrac{1}{2}\ln\dfrac{49 + 400}{49} = 0.2H$`, R`$H = 2.5\ln\dfrac{449}{49} = 5.54$ m`]),
        MC(R`Ar y ffordd i fyny, pam mae pwysau a gwrthiant yn yr un cyfeiriad?`, R`On the way up, why are weight and resistance in the same direction?`, [["Mae'r gwrthiant yn erbyn y mudiant, sydd i fyny", "Resistance opposes the motion, which is upwards"], ["Mae'r gwrthiant bob amser i lawr", "Resistance is always downwards"], ["Nid ydynt", "They aren't"]], [R`Ar y ffordd i lawr, mae'r gwrthiant i fyny.`, R`On the way down, resistance is upwards.`])),
      P("Cyflymiad fel ffwythiant o safle", "Acceleration as a function of position",
        T(R`Os yw $a = f(x)$ (fel mewn sbringiau neu ddisgyrchiant pell), defnyddiwch
$$a = v\frac{dv}{dx} = \frac{d}{dx}\left(\tfrac{1}{2}v^2\right) \quad\Rightarrow\quad \tfrac{1}{2}v^2 = \int f(x)\,dx$$
Dyma, mewn gwirionedd, **egni**: mae $\int F\,dx$ yn waith a wnaed. Mae'r buanedd yn fwyaf lle $a = 0$.`, R`If $a = f(x)$ (as with springs or distant gravity), use
$$a = v\frac{dv}{dx} = \frac{d}{dx}\left(\tfrac{1}{2}v^2\right) \quad\Rightarrow\quad \tfrac{1}{2}v^2 = \int f(x)\,dx$$
This is really **energy**: $\int F\,dx$ is work done. The speed is greatest where $a = 0$.`),
        EX(R`Mae gronyn yn symud gyda $a = -\dfrac{9}{x^2}$ (am $x > 0$). Mae'n gadael $x = 1$ gyda $v = 5$ m s$^{-1}$ i ffwrdd o'r tarddbwynt. Darganfyddwch ei fuanedd pan fo $x = 3$, a'r buanedd terfynol wrth i $x \to \infty$.`, R`A particle moves with $a = -\dfrac{9}{x^2}$ (for $x > 0$). It leaves $x = 1$ with $v = 5$ m s$^{-1}$ away from the origin. Find its speed when $x = 3$, and the limiting speed as $x \to \infty$.`,
          [R`$\tfrac{1}{2}v^2 = \dfrac{9}{x} + c$; $\tfrac{25}{2} = 9 + c \Rightarrow c = 3.5$`, R`$x = 3$: $\tfrac{1}{2}v^2 = 3 + 3.5 \Rightarrow v = \sqrt{13} = 3.61$ m s$^{-1}$`, R`$x \to \infty$: $v^2 \to 7$, $v \to 2.65$ m s$^{-1}$`], [R`$\tfrac{1}{2}v^2 = \dfrac{9}{x} + c$; $\tfrac{25}{2} = 9 + c \Rightarrow c = 3.5$`, R`$x = 3$: $\tfrac{1}{2}v^2 = 3 + 3.5 \Rightarrow v = \sqrt{13} = 3.61$ m s$^{-1}$`, R`$x \to \infty$: $v^2 \to 7$, $v \to 2.65$ m s$^{-1}$`]),
        MC(R`Pam mae $a = v\dfrac{dv}{dx}$?`, R`Why is $a = v\dfrac{dv}{dx}$?`, [["Rheol gadwyn: $\\dfrac{dv}{dt} = \\dfrac{dv}{dx} \\cdot \\dfrac{dx}{dt}$", "Chain rule: $\\dfrac{dv}{dt} = \\dfrac{dv}{dx} \\cdot \\dfrac{dx}{dt}$"], ["Rheol lluoswm", "Product rule"], ["Diffiniad o $v$", "The definition of $v$"]], [R`$\tfrac{dx}{dt} = v$.`, R`$\tfrac{dx}{dt} = v$.`]))
    ] },

    // ======================= MOMENTUM 2D =======================
    "fn-imp2d": { parts: [
      P("Ysgogiad fel fector", "Impulse as a vector",
        T(R`Yn Uned 3 roedd momentwm mewn llinell syth. Nawr, mae cyflymderau'n fectorau $\mathbf{u} = u_x\mathbf{i} + u_y\mathbf{j}$, ac
$$\mathbf{I} = m\mathbf{v} - m\mathbf{u} = \int \mathbf{F}\,dt$$
Gweithiwch gyda'r cydrannau $\mathbf{i}$ a $\mathbf{j}$ ar wahân. Mae maint yr ysgogiad yn $\lvert\mathbf{I}\rvert$; mae ei gyfeiriad yr un fath â chyfeiriad **newid** y cyflymder, nid y cyflymder ei hun.`, R`In Unit 3, momentum was in a straight line. Now, velocities are vectors $\mathbf{u} = u_x\mathbf{i} + u_y\mathbf{j}$, and
$$\mathbf{I} = m\mathbf{v} - m\mathbf{u} = \int \mathbf{F}\,dt$$
Work with the $\mathbf{i}$ and $\mathbf{j}$ components separately. The magnitude of the impulse is $\lvert\mathbf{I}\rvert$; its direction is the same as the direction of the **change** in velocity, not the velocity itself.`),
        EX(R`Mae pêl $0.15$ kg yn teithio gyda $(12\mathbf{i} - 5\mathbf{j})$ m s$^{-1}$ ac yn cael ei tharo gan fat, gan adael gyda $(-15\mathbf{i} + 8\mathbf{j})$ m s$^{-1}$. Darganfyddwch faint yr ysgogiad a'r ongl rhwng yr ysgogiad a $\mathbf{i}$.`, R`A $0.15$ kg ball travels with $(12\mathbf{i} - 5\mathbf{j})$ m s$^{-1}$ and is hit by a bat, leaving with $(-15\mathbf{i} + 8\mathbf{j})$ m s$^{-1}$. Find the magnitude of the impulse and the angle between the impulse and $\mathbf{i}$.`,
          [R`$\mathbf{I} = 0.15(-27\mathbf{i} + 13\mathbf{j}) = -4.05\mathbf{i} + 1.95\mathbf{j}$`, R`$\lvert\mathbf{I}\rvert = 4.49$ N s`, [R`Ongl $= 180° - \tan^{-1}\tfrac{1.95}{4.05} = 154°$`, R`Angle $= 180° - \tan^{-1}\tfrac{1.95}{4.05} = 154°$`]], [R`$\mathbf{I} = 0.15(-27\mathbf{i} + 13\mathbf{j}) = -4.05\mathbf{i} + 1.95\mathbf{j}$`, R`$\lvert\mathbf{I}\rvert = 4.49$ N s`, R`Angle $= 180° - \tan^{-1}\tfrac{1.95}{4.05} = 154°$`]),
        MC(R`Mae gronyn yn mynd o $(3\mathbf{i})$ i $(3\mathbf{j})$ m s$^{-1}$. Ydy ei egni cinetig wedi newid?`, R`A particle goes from $(3\mathbf{i})$ to $(3\mathbf{j})$ m s$^{-1}$. Has its kinetic energy changed?`, [["Nac ydy, ond mae ysgogiad wedi gweithredu", "No, but an impulse has acted"], ["Ydy", "Yes"], ["Nac ydy, a dim ysgogiad", "No, and no impulse"]], [R`Yr un buanedd; cyflymder gwahanol.`, R`Same speed; different velocity.`])),
      P("Gwrthdrawiadau mewn 2D", "Collisions in 2D",
        T(R`Mae cyfanswm y **momentwm fector** yn cael ei gadw mewn gwrthdrawiad (dim grymoedd allanol):
$$m_1\mathbf{u}_1 + m_2\mathbf{u}_2 = m_1\mathbf{v}_1 + m_2\mathbf{v}_2$$
Mae hyn yn rhoi **dau** hafaliad (un ar gyfer $\mathbf{i}$, un ar gyfer $\mathbf{j}$). Os yw'r gronynnau'n glynu, mae $\mathbf{v}_1 = \mathbf{v}_2$.`, R`Total **vector momentum** is conserved in a collision (no external forces):
$$m_1\mathbf{u}_1 + m_2\mathbf{u}_2 = m_1\mathbf{v}_1 + m_2\mathbf{v}_2$$
This gives **two** equations (one for $\mathbf{i}$, one for $\mathbf{j}$). If the particles stick, $\mathbf{v}_1 = \mathbf{v}_2$.`),
        EX(R`Mae gronyn $3$ kg sy'n symud gyda $(4\mathbf{i} + \mathbf{j})$ yn ffrwydro'n ddau ddarn: $1$ kg gyda $(2\mathbf{i} + 5\mathbf{j})$ a $2$ kg. Darganfyddwch gyflymder y darn $2$ kg.`, R`A $3$ kg particle moving with $(4\mathbf{i} + \mathbf{j})$ explodes into two pieces: $1$ kg with $(2\mathbf{i} + 5\mathbf{j})$ and $2$ kg. Find the velocity of the $2$ kg piece.`,
          [R`$3(4\mathbf{i} + \mathbf{j}) = (2\mathbf{i} + 5\mathbf{j}) + 2\mathbf{v}$`, R`$2\mathbf{v} = 10\mathbf{i} - 2\mathbf{j} \Rightarrow \mathbf{v} = 5\mathbf{i} - \mathbf{j}$ m s$^{-1}$`], [R`$3(4\mathbf{i} + \mathbf{j}) = (2\mathbf{i} + 5\mathbf{j}) + 2\mathbf{v}$`, R`$2\mathbf{v} = 10\mathbf{i} - 2\mathbf{j} \Rightarrow \mathbf{v} = 5\mathbf{i} - \mathbf{j}$ m s$^{-1}$`]),
        MC(R`Mewn ffrwydrad, beth sy'n cael ei gadw?`, R`In an explosion, what is conserved?`, [["Momentwm", "Momentum"], ["Egni cinetig", "Kinetic energy"], ["Y ddau", "Both"]], [R`Mae egni cemegol yn troi'n EC.`, R`Chemical energy turns into KE.`])),
      P("Ardrawiad lletraws ar wal", "Oblique impact with a wall",
        T(R`Mae sffêr llyfn yn taro wal **lefn** ar ongl $\alpha$ i'r wal:
- Mae'r wal yn rhoi grym **perpendicwlar** iddi yn unig, felly mae'r gydran **baralel** yn aros: $v\cos\beta = u\cos\alpha$.
- Mae deddf adferiad Newton yn gweithio ar y gydran **berpendicwlar**: $v\sin\beta = eu\sin\alpha$.

Felly $\tan\beta = e\tan\alpha$: os yw $e < 1$, mae'r sffêr yn gadael yn agosach at y wal.`, R`A smooth sphere hits a **smooth** wall at angle $\alpha$ to the wall:
- The wall only gives a force **perpendicular** to it, so the **parallel** component stays: $v\cos\beta = u\cos\alpha$.
- Newton's law of restitution works on the **perpendicular** component: $v\sin\beta = eu\sin\alpha$.

So $\tan\beta = e\tan\alpha$: if $e < 1$, the sphere leaves closer to the wall.`,
          { g: { x: [-4.5, 4.5], y: [-0.6, 3.6], equal: 1, axes: 0, lines: [[-4.5, 0, 4.5, 0, 3], AR(-3.5, 3 * Math.tan(Math.PI / 6) * 3.5 / 3, 0, 0, 0), AR(0, 0, 3.5, 3.5 * Math.tan(Math.PI / 6) * 0.5, 1)], txt: [[-1.6, 0.25, "α", 0, "middle"], [1.7, 0.18, "β", 1, "middle"], [0, -0.4, ["wal", "wall"], 3, "middle"]], cap: [R`$\tan\beta = e\tan\alpha$: mae'r ongl yn lleihau.`, R`$\tan\beta = e\tan\alpha$: the angle gets smaller.`] } }),
        EX(R`Mae sffêr $0.2$ kg yn taro wal lefn ar $10$ m s$^{-1}$ ar $45°$ i'r wal, gydag $e = 0.6$. Darganfyddwch y buanedd ar ôl, yr ongl newydd, a'r ysgogiad ar y sffêr.`, R`A $0.2$ kg sphere hits a smooth wall at $10$ m s$^{-1}$ at $45°$ to the wall, with $e = 0.6$. Find the speed afterwards, the new angle, and the impulse on the sphere.`,
          [[R`Paralel: $10\cos 45° = 7.071$; perpendicwlar: $0.6 \times 7.071 = 4.243$`, R`Parallel: $10\cos 45° = 7.071$; perpendicular: $0.6 \times 7.071 = 4.243$`], R`$v = \sqrt{50 + 18} = 8.25$ m s$^{-1}$; $\beta = \tan^{-1}0.6 = 31.0°$`, [R`$I = 0.2(4.243 + 7.071) = 2.26$ N s, perpendicwlar i'r wal`, R`$I = 0.2(4.243 + 7.071) = 2.26$ N s, perpendicular to the wall`]], [R`Parallel: $10\cos 45° = 7.071$; perpendicular: $0.6 \times 7.071 = 4.243$`, R`$v = \sqrt{50 + 18} = 8.25$ m s$^{-1}$; $\beta = \tan^{-1}0.6 = 31.0°$`, R`$I = 0.2(4.243 + 7.071) = 2.26$ N s, perpendicular to the wall`]),
        MC(R`Pam nad yw'r gydran baralel yn newid?`, R`Why doesn't the parallel component change?`, [["Mae'r wal yn llyfn: dim grym paralel", "The wall is smooth: no parallel force"], ["Mae $e = 1$", "$e = 1$"], ["Mae momentwm yn cael ei gadw", "Momentum is conserved"]], [R`Dim ffrithiant.`, R`No friction.`]))
    ] },

    // ======================= CENTRE OF MASS =======================
    "fn-com": { parts: [
      P("Siapiau cyfansawdd", "Composite shapes",
        T(R`Mae'r **craidd màs** yn gyfartaledd pwysol o safleoedd: $\bar{x} = \dfrac{\sum m_ix_i}{\sum m_i}$. Ar gyfer lamina unffurf, mae màs mewn cyfrannedd ag arwynebedd. **Dull tabl:** rhestrwch bob rhan, ei arwynebedd a'i graidd màs, yna cyfrifwch. Ar gyfer twll, defnyddiwch arwynebedd **negatif**.`, R`The **centre of mass** is a weighted average of positions: $\bar{x} = \dfrac{\sum m_ix_i}{\sum m_i}$. For a uniform lamina, mass is proportional to area. **Table method:** list each part, its area and its centre of mass, then calculate. For a hole, use a **negative** area.`),
        EX(R`Mae twll crwn, radiws $1$ cm, canol $(1.5, 1.5)$, wedi'i dorri o sgwâr $4 \times 4$ ($0 \le x, y \le 4$). Darganfyddwch y craidd màs (3 ff.y.).`, R`A circular hole, radius $1$ cm, centre $(1.5, 1.5)$, is cut from a $4 \times 4$ square ($0 \le x, y \le 4$). Find the centre of mass (3 s.f.).`,
          [[R`Sgwâr: $A = 16$, $G = (2, 2)$; twll: $A = -\pi$, $G = (1.5, 1.5)$`, R`Square: $A = 16$, $G = (2, 2)$; hole: $A = -\pi$, $G = (1.5, 1.5)$`], R`$\bar{x} = \bar{y} = \dfrac{16(2) - \pi(1.5)}{16 - \pi} = 2.12$ cm`], [R`Square: $A = 16$, $G = (2, 2)$; hole: $A = -\pi$, $G = (1.5, 1.5)$`, R`$\bar{x} = \bar{y} = \dfrac{16(2) - \pi(1.5)}{16 - \pi} = 2.12$ cm`],
          { x: [-0.5, 4.5], y: [-0.5, 4.5], xt: 1, yt: 1, equal: 1, polys: [[[[0, 0], [4, 0], [4, 4], [0, 4]], 0, 0.25], [Array.from({ length: 41 }, (_, i) => [1.5 + Math.cos(i * Math.PI / 20), 1.5 + Math.sin(i * Math.PI / 20)]), 3, 1]], pts: [[2.122, 2.122, "G", 1]] }),
        MC(R`Pan dorrir twll allan, i ba gyfeiriad mae $G$ yn symud?`, R`When a hole is cut out, which way does $G$ move?`, [["I ffwrdd o'r twll", "Away from the hole"], ["Tuag at y twll", "Towards the hole"], ["Nid yw'n symud", "It doesn't move"]], [R`Mae llai o fàs ar ochr y twll.`, R`There is less mass on the hole's side.`])),
      P("Integru", "Integration",
        T(R`Ar gyfer siâp â ffin gromlin, torrwch ef yn stribedi tenau a **symio drwy integru**.
- **Lamina** o dan $y = f(x)$: stribed $y\,\delta x$ gyda chanol $(x, \tfrac{1}{2}y)$: $\bar{x} = \dfrac{\int xy\,dx}{\int y\,dx}$, $\bar{y} = \dfrac{\int \frac{1}{2}y^2\,dx}{\int y\,dx}$.
- **Solid cylchdro** o amgylch yr echelin $x$: disg $\pi y^2\,\delta x$: $\bar{x} = \dfrac{\int xy^2\,dx}{\int y^2\,dx}$ (ac $\bar{y} = 0$ oherwydd cymesuredd).`, R`For a shape with a curved boundary, cut it into thin strips and **sum by integrating**.
- **Lamina** under $y = f(x)$: strip $y\,\delta x$ with centre $(x, \tfrac{1}{2}y)$: $\bar{x} = \dfrac{\int xy\,dx}{\int y\,dx}$, $\bar{y} = \dfrac{\int \frac{1}{2}y^2\,dx}{\int y\,dx}$.
- **Solid of revolution** about the $x$-axis: disc $\pi y^2\,\delta x$: $\bar{x} = \dfrac{\int xy^2\,dx}{\int y^2\,dx}$ (and $\bar{y} = 0$ by symmetry).`),
        EX(R`Profwch fod craidd màs côn solet unffurf (uchder $h$, radiws $r$) yn $\tfrac{3}{4}h$ o'r fertig. (Defnyddiwch $y = \tfrac{r}{h}x$, $0 \le x \le h$.)`, R`Prove that the centre of mass of a uniform solid cone (height $h$, radius $r$) is $\tfrac{3}{4}h$ from the vertex. (Use $y = \tfrac{r}{h}x$, $0 \le x \le h$.)`,
          [R`$\int_0^h y^2\,dx = \tfrac{r^2}{h^2} \cdot \tfrac{h^3}{3}$; $\int_0^h xy^2\,dx = \tfrac{r^2}{h^2} \cdot \tfrac{h^4}{4}$`, [R`$\bar{x} = \dfrac{h^4/4}{h^3/3} = \tfrac{3}{4}h$ (h.y. $\tfrac{1}{4}h$ o'r gwaelod)`, R`$\bar{x} = \dfrac{h^4/4}{h^3/3} = \tfrac{3}{4}h$ (i.e. $\tfrac{1}{4}h$ from the base)`]], [R`$\int_0^h y^2\,dx = \tfrac{r^2}{h^2} \cdot \tfrac{h^3}{3}$; $\int_0^h xy^2\,dx = \tfrac{r^2}{h^2} \cdot \tfrac{h^4}{4}$`, R`$\bar{x} = \dfrac{h^4/4}{h^3/3} = \tfrac{3}{4}h$ (i.e. $\tfrac{1}{4}h$ from the base)`]),
        MC(R`Pam mae $\tfrac{1}{2}y$ yn $\bar{y}$ lamina, ond $\bar{y} = 0$ ar gyfer solid cylchdro?`, R`Why is there a $\tfrac{1}{2}y$ in a lamina's $\bar{y}$, but $\bar{y} = 0$ for a solid of revolution?`, [["Mae canol stribed hanner ffordd i fyny; mae solid yn gymesur o amgylch yr echelin", "A strip's centre is halfway up; a solid is symmetric about the axis"], ["Camgymeriad yn y fformiwlâu", "A mistake in the formulae"], ["Mae gan solidau fwy o fàs", "Solids have more mass"]], [R`Cymesuredd.`, R`Symmetry.`])),
      P("Hongian a dymchwel", "Suspending and toppling",
        T(R`**Hongian yn rhydd** o bwynt $P$: mewn ecwilibriwm, mae $G$ yn union o dan $P$ (fel arall, byddai moment o'r pwysau). Darganfyddwch yr ongl gyda thriongl sy'n defnyddio $P$, $G$ ac ymyl.

**Sefyll ar sylfaen:** mae'n aros i fyny tra bod y fertigol drwy $G$ yn disgyn **o fewn** y sylfaen; mae ar fin dymchwel pan fo'n mynd drwy ymyl.`, R`**Freely suspended** from a point $P$: in equilibrium, $G$ is directly below $P$ (otherwise the weight would have a moment). Find the angle with a triangle using $P$, $G$ and an edge.

**Standing on a base:** it stays up while the vertical through $G$ falls **within** the base; it is about to topple when it passes through an edge.`),
        EX(R`Mae côn solet, uchder $12$ cm a radiws $4$ cm, yn sefyll ar ei waelod ar blân garw sy'n cael ei ogwyddo'n araf. Ar ba ongl mae ar fin dymchwel (gan dybio nad yw'n llithro)?`, R`A solid cone, height $12$ cm and radius $4$ cm, stands on its base on a rough plane that is slowly tilted. At what angle is it about to topple (assuming it doesn't slide)?`,
          [[R`$G$ yw $\tfrac{1}{4}(12) = 3$ cm uwchben y gwaelod`, R`$G$ is $\tfrac{1}{4}(12) = 3$ cm above the base`], [R`Ar fin dymchwel: $\tan\theta = \tfrac{4}{3}$`, R`about to topple: $\tan\theta = \tfrac{4}{3}$`], R`$\theta = 53.1°$`], [R`$G$ is $\tfrac{1}{4}(12) = 3$ cm above the base`, R`About to topple: $\tan\theta = \tfrac{4}{3}$`, R`$\theta = 53.1°$`]),
        MC(R`Mae lamina sgwâr yn hongian o un cornel. Pa linell sy'n fertigol?`, R`A square lamina hangs from one corner. Which line is vertical?`, [["Y groeslin o'r cornel hwnnw", "The diagonal from that corner"], ["Un o'r ochrau", "One of the sides"], ["Dim un", "None"]], [R`Mae $G$ yn y canol, ar y groeslin.`, R`$G$ is at the centre, on the diagonal.`]))
    ] },

    // ======================= RIGID BODIES =======================
    "fn-rigid": { parts: [
      P("Dau amod ecwilibriwm", "Two conditions for equilibrium",
        T(R`Gall gronyn ond symud; gall **corff anhyblyg** hefyd **gylchdroi**. Felly mae angen dau amod:
1. **Cydeffaith sero:** $\sum F_x = 0$ a $\sum F_y = 0$.
2. **Moment sero** o amgylch **unrhyw** bwynt.

Mae hyn yn rhoi **tri** hafaliad mewn $2$D. **Tric:** cymerwch momentau o amgylch y pwynt lle mae'r mwyaf o rymoedd anhysbys yn gweithredu.`, R`A particle can only move; a **rigid body** can also **rotate**. So two conditions are needed:
1. **Zero resultant:** $\sum F_x = 0$ and $\sum F_y = 0$.
2. **Zero moment** about **any** point.

This gives **three** equations in $2$D. **Trick:** take moments about the point where the most unknown forces act.`),
        EX(R`Mae gwialen unffurf $AB$, $3$ m, pwysau $40$ N, yn gorwedd yn llorweddol ar gynhalydd yn $A$ ac yn cael ei dal gan linyn fertigol yn $C$, $2$ m o $A$. Mae llwyth $20$ N yn $B$. Darganfyddwch y tyniant a'r adwaith yn $A$.`, R`A uniform rod $AB$, $3$ m, weight $40$ N, rests horizontally on a support at $A$ and is held by a vertical string at $C$, $2$ m from $A$. A load of $20$ N is at $B$. Find the tension and the reaction at $A$.`,
          [[R`Momentau o amgylch $A$: $2T = 40(1.5) + 20(3) = 120 \Rightarrow T = 60$ N`, R`Moments about $A$: $2T = 40(1.5) + 20(3) = 120 \Rightarrow T = 60$ N`], [R`Fertigol: $R + 60 = 60 \Rightarrow R = 0$ N (mae'r wialen ar fin codi oddi ar $A$)`, R`Vertical: $R + 60 = 60 \Rightarrow R = 0$ N (the rod is about to lift off $A$)`]], [R`Moments about $A$: $2T = 40(1.5) + 20(3) = 120 \Rightarrow T = 60$ N`, R`Vertical: $R + 60 = 60 \Rightarrow R = 0$ N (the rod is about to lift off $A$)`]),
        MC(R`Mae dau rym hafal a dirgroes yn gweithredu ar gorff, ond nid ar hyd yr un llinell. Ydy'r corff mewn ecwilibriwm?`, R`Two equal and opposite forces act on a body, but not along the same line. Is the body in equilibrium?`, [["Nac ydy: mae cwpl yn ei droi", "No: a couple turns it"], ["Ydy", "Yes"], ["Dim ond os yw'n llyfn", "Only if it is smooth"]], [R`Cydeffaith sero, ond moment heb fod yn sero.`, R`Zero resultant, but a non-zero moment.`])),
      P("Ysgolion", "Ladders",
        T(R`Y broblem glasurol: ysgol ar **lawr garw** yn erbyn **wal lefn**.
- Wal: adwaith $S$ (llorweddol).
- Llawr: adwaith $R$ (fertigol) a ffrithiant $F$ (tuag at y wal).
- Datryswch: $R = $ cyfanswm pwysau; $F = S$; momentau o amgylch y **droed**.
- Ar fin llithro: $F = \mu R$.`, R`The classic problem: a ladder on **rough ground** against a **smooth wall**.
- Wall: reaction $S$ (horizontal).
- Ground: reaction $R$ (vertical) and friction $F$ (towards the wall).
- Solve: $R = $ total weight; $F = S$; moments about the **foot**.
- About to slip: $F = \mu R$.`,
          { g: { x: [-0.8, 4.2], y: [-0.6, 4.8], equal: 1, axes: 0, lines: [[0, 0, 4, 0, 3], [0, 0, 0, 4.7, 3], [2.5, 0, 0, 5 * s60, 0], AR(0, 5 * s60, 0.8, 5 * s60, 1), AR(2.5, 0, 2.5, 0.9, 1), AR(2.5, 0, 1.7, 0, 1), AR(1.25, 2.5 * s60, 1.25, 2.5 * s60 - 0.9, 2)], txt: [[0.9, 5 * s60 + 0.15, "S", 1, "start"], [2.6, 0.8, "R", 1, "start"], [1.9, -0.35, "F", 1, "middle"], [1.35, 1.5, "W", 2, "start"], [2.05, 0.22, "60°", 0, "end"]], cap: [R`Grymoedd ar ysgol: $S$ o'r wal, $R$ ac $F$ o'r llawr, $W$ yn y canol.`, R`Forces on a ladder: $S$ from the wall, $R$ and $F$ from the ground, $W$ at the middle.`] } }),
        EX(R`Mae ysgol unffurf, hyd $2l$, pwysau $W$, yn pwyso ar wal lefn ar ongl $\theta$ i'r llawr garw ($\mu$). Dangoswch ei bod ar fin llithro pan $\tan\theta = \dfrac{1}{2\mu}$.`, R`A uniform ladder, length $2l$, weight $W$, rests against a smooth wall at angle $\theta$ to the rough ground ($\mu$). Show that it is about to slip when $\tan\theta = \dfrac{1}{2\mu}$.`,
          [R`$R = W$, $F = S$`, [R`Momentau o amgylch y droed: $S \cdot 2l\sin\theta = Wl\cos\theta \Rightarrow S = \tfrac{W}{2\tan\theta}$`, R`moments about the foot: $S \cdot 2l\sin\theta = Wl\cos\theta \Rightarrow S = \tfrac{W}{2\tan\theta}$`], R`$F = \mu R$: $\tfrac{W}{2\tan\theta} = \mu W \Rightarrow \tan\theta = \tfrac{1}{2\mu}$`], [R`$R = W$, $F = S$`, R`Moments about the foot: $S \cdot 2l\sin\theta = Wl\cos\theta \Rightarrow S = \tfrac{W}{2\tan\theta}$`, R`$F = \mu R$: $\tfrac{W}{2\tan\theta} = \mu W \Rightarrow \tan\theta = \tfrac{1}{2\mu}$`]),
        MC(R`Wrth i berson ddringo'n uwch, beth sy'n digwydd i'r ffrithiant sydd ei angen?`, R`As a person climbs higher, what happens to the friction needed?`, [["Mae'n cynyddu", "It increases"], ["Mae'n lleihau", "It decreases"], ["Mae'n aros yr un fath", "It stays the same"]], [R`Mwy o foment o amgylch y droed, felly mwy o $S = F$.`, R`More moment about the foot, so more $S = F$.`])),
      P("Llithro neu ddymchwel", "Sliding or toppling",
        T(R`Ar gyfer bloc ar inclein sy'n cael ei ogwyddo'n raddol:
- **Llithro** pan fo'r gydran i lawr yr inclein yn fwy na'r ffrithiant mwyaf: $\tan\theta = \mu$.
- **Dymchwel** pan fo'r fertigol drwy $G$ yn mynd y tu allan i'r sylfaen: $\tan\theta = \dfrac{\text{hanner lled}}{\text{uchder } G}$ (ar gyfer ciwboid, $\dfrac{\text{lled}}{\text{uchder}}$).

Mae'r un gyda'r **ongl leiaf** yn digwydd gyntaf.`, R`For a block on an incline that is gradually tilted:
- **Slides** when the component down the incline exceeds the greatest friction: $\tan\theta = \mu$.
- **Topples** when the vertical through $G$ falls outside the base: $\tan\theta = \dfrac{\text{half width}}{\text{height of } G}$ (for a cuboid, $\dfrac{\text{width}}{\text{height}}$).

Whichever has the **smaller angle** happens first.`),
        EX(R`Mae bloc unffurf, lled $0.6$ m ac uchder $0.8$ m, ar inclein gydag $\mu = 0.7$. Ydy'n llithro neu'n dymchwel yn gyntaf?`, R`A uniform block, width $0.6$ m and height $0.8$ m, is on an incline with $\mu = 0.7$. Does it slide or topple first?`,
          [[R`Llithro: $\tan^{-1}0.7 = 35.0°$`, R`Slide: $\tan^{-1}0.7 = 35.0°$`], [R`Dymchwel: $\tan^{-1}\tfrac{0.6}{0.8} = 36.9°$`, R`Topple: $\tan^{-1}\tfrac{0.6}{0.8} = 36.9°$`], [R`Mae'n llithro gyntaf ($35.0° < 36.9°$)`, R`It slides first ($35.0° < 36.9°$)`]], [R`Slide: $\tan^{-1}0.7 = 35.0°$`, R`Topple: $\tan^{-1}\tfrac{0.6}{0.8} = 36.9°$`, R`It slides first ($35.0° < 36.9°$)`]),
        MC(R`Sut gallech chi wneud y bloc yn fwy tebygol o ddymchwel na llithro?`, R`How could you make the block more likely to topple than slide?`, [["Ei wneud yn dalach ac yn gulach", "Make it taller and narrower"], ["Ei wneud yn lletach", "Make it wider"], ["Gwneud yr arwyneb yn llyfnach", "Make the surface smoother"]], [R`Mae $\tfrac{\text{lled}}{\text{uchder}}$ yn lleihau.`, R`$\tfrac{\text{width}}{\text{height}}$ decreases.`]))
    ] },

    // ======================= SHM =======================
    "fn-shm": { parts: [
      P("Y diffiniad", "The definition",
        T(R`Mae gronyn yn symud gyda **mudiant harmonig syml** os
$$\ddot{x} = -\omega^2x$$
h.y. mae'r cyflymiad yn tynnu'n ôl at y canol, mewn cyfrannedd â'r pellter. Dyma'r hafaliad differol trefn ail o Uned 4 gyda gwreiddiau $\pm\omega i$, felly $x = A\cos\omega t + B\sin\omega t = a\sin(\omega t + \varepsilon)$.`, R`A particle moves with **simple harmonic motion** if
$$\ddot{x} = -\omega^2x$$
i.e. the acceleration pulls back towards the centre, proportional to the distance. This is the Unit 4 second-order differential equation with roots $\pm\omega i$, so $x = A\cos\omega t + B\sin\omega t = a\sin(\omega t + \varepsilon)$.`,
          { g: AX({ x: [0, 6.6], y: [-1.4, 1.4], xt: 1, yt: 0.5, xl: "t", yl: "x", fns: [{ f: (t) => Math.cos(2 * t), c: 0 }, { f: (t) => -2 * Math.sin(2 * t) / 2, c: 1, dash: 1 }], txt: [[1.0, -1.2, "v / ω", 1, "start"]], cap: [R`$x = a\cos\omega t$ (glas) a $\dfrac{v}{\omega}$ (coch): mae $v$ yn fwyaf pan fo $x = 0$.`, R`$x = a\cos\omega t$ (blue) and $\dfrac{v}{\omega}$ (red): $v$ is greatest when $x = 0$.`] }) }),
        EX(R`Mae $x = 0.2\cos 5t$. Darganfyddwch y cyfnod, y buanedd mwyaf, a'r cyflymder pan $t = 0.1$ (3 ff.y.).`, R`$x = 0.2\cos 5t$. Find the period, the greatest speed, and the velocity when $t = 0.1$ (3 s.f.).`,
          [R`$\omega = 5$: $T = \tfrac{2\pi}{5} = 1.26$ s`, R`$v_{\max} = 0.2 \times 5 = 1$ m s$^{-1}$`, R`$v = -\sin 5t$; $v(0.1) = -\sin 0.5 = -0.479$ m s$^{-1}$`], [R`$\omega = 5$: $T = \tfrac{2\pi}{5} = 1.26$ s`, R`$v_{\max} = 0.2 \times 5 = 1$ m s$^{-1}$`, R`$v = -\sin 5t$; $v(0.1) = -\sin 0.5 = -0.479$ m s$^{-1}$`]),
        MC(R`Ble mae'r cyflymiad mwyaf mewn MHS?`, R`Where is the acceleration greatest in SHM?`, [["Yn yr eithafion ($x = \\pm a$)", "At the extremes ($x = \\pm a$)"], ["Yn y canol", "At the centre"], ["Mae'n gyson", "It is constant"]], [R`$\lvert\ddot{x}\rvert = \omega^2\lvert x\rvert$.`, R`$\lvert\ddot{x}\rvert = \omega^2\lvert x\rvert$.`])),
      P("Buanedd a safle", "Speed and position",
        T(R`Gan ddefnyddio $\ddot{x} = v\dfrac{dv}{dx} = -\omega^2x$ ac integru (gyda $v = 0$ pan $x = \pm a$):
$$v^2 = \omega^2(a^2 - x^2)$$
Mae hyn yn rhoi'r buanedd mewn unrhyw safle heb amser. Ar gyfer **amser** rhwng safleoedd, defnyddiwch $x = a\cos\omega t$ (o'r eithaf) neu $x = a\sin\omega t$ (o'r canol).`, R`Using $\ddot{x} = v\dfrac{dv}{dx} = -\omega^2x$ and integrating (with $v = 0$ when $x = \pm a$):
$$v^2 = \omega^2(a^2 - x^2)$$
This gives the speed at any position without time. For **time** between positions, use $x = a\cos\omega t$ (from the extreme) or $x = a\sin\omega t$ (from the centre).`),
        EX(R`Mae gronyn mewn MHS gyda chyfnod $\pi$ s. Mae ei fuanedd yn $3$ m s$^{-1}$ pan $x = 2$ m. Darganfyddwch yr osgled a'r amser i fynd o'r canol i $x = 2$ m (3 ff.y.).`, R`A particle is in SHM with period $\pi$ s. Its speed is $3$ m s$^{-1}$ when $x = 2$ m. Find the amplitude and the time to go from the centre to $x = 2$ m (3 s.f.).`,
          [R`$\omega = \tfrac{2\pi}{\pi} = 2$`, R`$9 = 4(a^2 - 4) \Rightarrow a^2 = 6.25$, $a = 2.5$ m`, R`$2 = 2.5\sin 2t \Rightarrow t = \tfrac{1}{2}\sin^{-1}0.8 = 0.464$ s`], [R`$\omega = \tfrac{2\pi}{\pi} = 2$`, R`$9 = 4(a^2 - 4) \Rightarrow a^2 = 6.25$, $a = 2.5$ m`, R`$2 = 2.5\sin 2t \Rightarrow t = \tfrac{1}{2}\sin^{-1}0.8 = 0.464$ s`]),
        MC(R`Ydy'r cyfnod yn dibynnu ar yr osgled mewn MHS?`, R`Does the period depend on the amplitude in SHM?`, [["Nac ydy", "No"], ["Ydy, mae'n cynyddu", "Yes, it increases"], ["Ydy, mae'n lleihau", "Yes, it decreases"]], [R`$T = \tfrac{2\pi}{\omega}$ yn unig.`, R`$T = \tfrac{2\pi}{\omega}$ only.`])),
      P("Sbringiau a phendilau", "Springs and pendulums",
        T(R`**Gronyn ar sbring/llinyn elastig fertigol:** yn y safle ecwilibriwm, $mg = \dfrac{\lambda e}{l}$. Os yw $x$ yn ddadleoliad o'r safle hwnnw (i lawr),
$$m\ddot{x} = mg - \frac{\lambda(e + x)}{l} = -\frac{\lambda}{l}x \quad\Rightarrow\quad \omega^2 = \frac{\lambda}{ml}$$
Mae'n MHS **o amgylch y safle ecwilibriwm**. Ar gyfer llinyn (nid sbring), mae'n MHS dim ond tra bo'r llinyn yn dynn.

**Pendil syml:** $ml\ddot{\theta} = -mg\sin\theta \approx -mg\theta$ ar gyfer onglau bach, felly $\omega^2 = \tfrac{g}{l}$.`, R`**Particle on a vertical spring/elastic string:** in the equilibrium position, $mg = \dfrac{\lambda e}{l}$. If $x$ is the displacement from that position (downwards),
$$m\ddot{x} = mg - \frac{\lambda(e + x)}{l} = -\frac{\lambda}{l}x \quad\Rightarrow\quad \omega^2 = \frac{\lambda}{ml}$$
It is SHM **about the equilibrium position**. For a string (not a spring), it is SHM only while the string is taut.

**Simple pendulum:** $ml\ddot{\theta} = -mg\sin\theta \approx -mg\theta$ for small angles, so $\omega^2 = \tfrac{g}{l}$.`),
        EX(R`Mae gronyn $0.5$ kg ar linyn elastig, hyd naturiol $1$ m, modwlws $49$ N. Mae'n cael ei dynnu $0.05$ m o dan ei safle ecwilibriwm a'i ollwng. Darganfyddwch yr estyniad ecwilibriwm, y cyfnod, a'r buanedd mwyaf (3 ff.y.).`, R`A $0.5$ kg particle is on an elastic string, natural length $1$ m, modulus $49$ N. It is pulled $0.05$ m below its equilibrium position and released. Find the equilibrium extension, the period, and the greatest speed (3 s.f.).`,
          [[R`$4.9 = 49e \Rightarrow e = 0.1$ m (felly mae'r llinyn yn aros yn dynn, gan fod $0.05 < 0.1$)`, R`$4.9 = 49e \Rightarrow e = 0.1$ m (so the string stays taut, since $0.05 < 0.1$)`], R`$\omega^2 = \tfrac{49}{0.5} = 98$; $T = \tfrac{2\pi}{\sqrt{98}} = 0.635$ s`, R`$v_{\max} = 0.05\sqrt{98} = 0.495$ m s$^{-1}$`], [R`$4.9 = 49e \Rightarrow e = 0.1$ m (so the string stays taut, since $0.05 < 0.1$)`, R`$\omega^2 = \tfrac{49}{0.5} = 98$; $T = \tfrac{2\pi}{\sqrt{98}} = 0.635$ s`, R`$v_{\max} = 0.05\sqrt{98} = 0.495$ m s$^{-1}$`]),
        MC(R`Mae pendil yn cael ei gymryd i'r Lleuad ($g$ yn llai). Beth sy'n digwydd i'w gyfnod?`, R`A pendulum is taken to the Moon ($g$ smaller). What happens to its period?`, [["Mae'n mynd yn hirach", "It gets longer"], ["Mae'n mynd yn fyrrach", "It gets shorter"], ["Dim newid", "No change"]], [R`$T = 2\pi\sqrt{\tfrac{l}{g}}$.`, R`$T = 2\pi\sqrt{\tfrac{l}{g}}$.`]))
    ] },

    // ======================= DAMPING =======================
    "fn-damp": { parts: [
      P("Ychwanegu gwrthiant", "Adding resistance",
        T(R`Mewn bywyd go iawn, mae osgiliadau'n marw. Ychwanegwch wrthiant mewn cyfrannedd â'r cyflymder, $c\dot{x}$:
$$m\ddot{x} + c\dot{x} + kx = 0$$
Dyma hafaliad differol trefn ail gyda chyfernodau cyson, yr union fath o Uned 4. Mae'r **hafaliad ategol** $m\lambda^2 + c\lambda + k = 0$ yn penderfynu'r ymddygiad drwy'r **gwahanolyn** $c^2 - 4mk$.`, R`In real life, oscillations die away. Add resistance proportional to velocity, $c\dot{x}$:
$$m\ddot{x} + c\dot{x} + kx = 0$$
This is a second-order differential equation with constant coefficients, exactly the Unit 4 type. The **auxiliary equation** $m\lambda^2 + c\lambda + k = 0$ decides the behaviour through the **discriminant** $c^2 - 4mk$.`,
          { g: AX({ x: [0, 6], y: [-0.7, 1.1], xt: 1, yt: 0.5, xl: "t", yl: "x", fns: [{ f: (t) => Math.exp(-0.3 * t) * (Math.cos(3 * t) + 0.1 * Math.sin(3 * t)), c: 0 }, { f: (t) => (1 + 3 * t) * Math.exp(-3 * t), c: 1 }, { f: (t) => (4 * Math.exp(-t) - Math.exp(-4 * t)) / 3, c: 2, dash: 1 }], txt: [[1.1, -0.55, ["ysgafn", "light"], 0, "start"], [0.6, 0.45, ["critigol", "critical"], 1, "start"], [2.3, 0.42, ["gorwanychiad", "heavy"], 2, "start"]], cap: [R`Yr un safle cychwynnol, tri math o wanychiad.`, R`The same starting position, three kinds of damping.`] }) }),
        EX(R`Dosbarthwch $\ddot{x} + 2\dot{x} + 5x = 0$, $\ddot{x} + 4\dot{x} + 4x = 0$ ac $\ddot{x} + 5\dot{x} + 6x = 0$.`, R`Classify $\ddot{x} + 2\dot{x} + 5x = 0$, $\ddot{x} + 4\dot{x} + 4x = 0$ and $\ddot{x} + 5\dot{x} + 6x = 0$.`,
          [[R`$4 - 20 < 0$: ysgafn ($-1 \pm 2i$)`, R`$4 - 20 < 0$: light ($-1 \pm 2i$)`], [R`$16 - 16 = 0$: critigol ($-2$ ddwywaith)`, R`$16 - 16 = 0$: critical ($-2$ twice)`], [R`$25 - 24 > 0$: gorwanychiad ($-2$, $-3$)`, R`$25 - 24 > 0$: heavy ($-2$, $-3$)`]], [R`$4 - 20 < 0$: light ($-1 \pm 2i$)`, R`$16 - 16 = 0$: critical ($-2$ twice)`, R`$25 - 24 > 0$: heavy ($-2$, $-3$)`]),
        MC(R`Ar gyfer $m\ddot{x} + c\dot{x} + kx = 0$, pryd mae'r gwanychiad yn ysgafn?`, R`For $m\ddot{x} + c\dot{x} + kx = 0$, when is the damping light?`, [[R`$c^2 < 4mk$`, R`$c^2 < 4mk$`], [R`$c^2 = 4mk$`, R`$c^2 = 4mk$`], [R`$c^2 > 4mk$`, R`$c^2 > 4mk$`]], [R`Gwreiddiau cymhlyg.`, R`Complex roots.`])),
      P("Gwanychiad ysgafn", "Light damping",
        T(R`Gwreiddiau $-b \pm qi$: $x = e^{-bt}(A\cos qt + B\sin qt)$.
- Mae'n osgiladu gyda "chyfnod" $\tfrac{2\pi}{q}$ (ychydig yn hirach na heb wanychiad).
- Mae'r osgled yn lleihau fel $e^{-bt}$: mae pob osgiliad yn lluosi'r osgled â $e^{-2\pi b/q}$.`, R`Roots $-b \pm qi$: $x = e^{-bt}(A\cos qt + B\sin qt)$.
- It oscillates with "period" $\tfrac{2\pi}{q}$ (slightly longer than without damping).
- The amplitude decreases like $e^{-bt}$: each oscillation multiplies the amplitude by $e^{-2\pi b/q}$.`),
        EX(R`Mae $\ddot{x} + 0.4\dot{x} + 4.04x = 0$. Darganfyddwch "gyfnod" yr osgiliadau, a'r ffactor y mae'r osgled yn cael ei luosi ag ef bob osgiliad (3 ff.y.).`, R`$\ddot{x} + 0.4\dot{x} + 4.04x = 0$. Find the "period" of the oscillations, and the factor by which the amplitude is multiplied each oscillation (3 s.f.).`,
          [R`$\lambda = -0.2 \pm 2i$`, [R`Cyfnod $= \tfrac{2\pi}{2} = \pi = 3.14$ s`, R`Period $= \tfrac{2\pi}{2} = \pi = 3.14$ s`], [R`Ffactor $= e^{-0.2\pi} = 0.533$`, R`Factor $= e^{-0.2\pi} = 0.533$`]], [R`$\lambda = -0.2 \pm 2i$`, R`Period $= \tfrac{2\pi}{2} = \pi = 3.14$ s`, R`Factor $= e^{-0.2\pi} = 0.533$`]),
        MC(R`Pe bai'r gwanychiad yn cynyddu (ond yn aros yn ysgafn), beth fyddai'n digwydd i'r "cyfnod"?`, R`If the damping increased (but stayed light), what would happen to the "period"?`, [["Mae'n mynd yn hirach", "It gets longer"], ["Mae'n mynd yn fyrrach", "It gets shorter"], ["Dim newid", "No change"]], [R`Mae $q = \sqrt{\omega^2 - b^2}$ yn lleihau.`, R`$q = \sqrt{\omega^2 - b^2}$ decreases.`])),
      P("Critigol a gorwanychiad", "Critical and heavy damping",
        T(R`- **Critigol** ($c^2 = 4mk$): $x = (A + Bt)e^{-bt}$. Mae'n dychwelyd i'r ecwilibriwm **mor gyflym â phosibl heb saethu drosodd**. Dyna pam mae siocleddfwyr ceir yn cael eu cynllunio'n agos at gritigol.
- **Gorwanychiad** ($c^2 > 4mk$): $x = Ae^{\lambda_1t} + Be^{\lambda_2t}$ (y ddau'n negatif). Mae'n dychwelyd yn araf, heb osgiliadu; gall groesi'r ecwilibriwm unwaith ar y mwyaf.`, R`- **Critical** ($c^2 = 4mk$): $x = (A + Bt)e^{-bt}$. It returns to equilibrium **as fast as possible without overshooting**. That is why car shock absorbers are designed to be close to critical.
- **Heavy** ($c^2 > 4mk$): $x = Ae^{\lambda_1t} + Be^{\lambda_2t}$ (both negative). It returns slowly, without oscillating; it can cross equilibrium at most once.`),
        EX(R`Mae $\ddot{x} + 4\dot{x} + 4x = 0$ gydag $x(0) = 0$, $\dot{x}(0) = 3$. Darganfyddwch $x$, y dadleoliad mwyaf, a phryd mae'n digwydd (3 ff.y.).`, R`$\ddot{x} + 4\dot{x} + 4x = 0$ with $x(0) = 0$, $\dot{x}(0) = 3$. Find $x$, the greatest displacement, and when it happens (3 s.f.).`,
          [R`$x = (A + Bt)e^{-2t}$; $A = 0$, $B = 3$: $x = 3te^{-2t}$`, R`$\dot{x} = 3e^{-2t}(1 - 2t) = 0 \Rightarrow t = 0.5$ s`, R`$x_{\max} = 1.5e^{-1} = 0.552$`], [R`$x = (A + Bt)e^{-2t}$; $A = 0$, $B = 3$: $x = 3te^{-2t}$`, R`$\dot{x} = 3e^{-2t}(1 - 2t) = 0 \Rightarrow t = 0.5$ s`, R`$x_{\max} = 1.5e^{-1} = 0.552$`]),
        MC(R`Pam mae gwanychiad critigol yn ddefnyddiol ar gyfer drws sy'n cau ei hun?`, R`Why is critical damping useful for a self-closing door?`, [["Mae'n cau'n gyflym heb glepian a bownsio", "It closes quickly without slamming and bouncing"], ["Mae'n cau'n arafach na phob opsiwn arall", "It closes more slowly than every other option"], ["Mae'n osgiladu", "It oscillates"]], [R`Y cyflymaf heb saethu drosodd.`, R`The fastest without overshooting.`]))
    ] }
  });
})();
