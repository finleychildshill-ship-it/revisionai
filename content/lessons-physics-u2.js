// AS Unit 2 (Electricity and light) lessons, rebuilt to the full note standard:
// concept → relationship (with symbols) → meaning → worked examples → gated checks, split into parts.
(() => {
  const R = String.raw;
  const GR = (id, i = 0) => { const g = Object.assign({}, ((window.GRAPHS || {})[id] || [])[i] || null); delete g.step; return g.x ? g : undefined; };
  const AR = (x1, y1, x2, y2, c) => [x1, y1, x2, y2, c, "arrow"];
  const T = (h, r, extra) => Object.assign({ h, r }, extra || {});
  const EX = (q, s, g) => Object.assign({ ex: q, s }, g ? { g } : {});
  const MC = (q, o, w) => ({ mc: q, o, k: 0, w });

  window.LESSONS = Object.assign(window.LESSONS || {}, {
  // ======================= 2.1 CONDUCTION OF ELECTRICITY =======================
  "p-conduct": { parts: [
    { t: ["Gwefr a cherrynt", "Charge and current"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae **cerrynt trydan** yn llif o wefr. Mewn metel, mae'r wefr yn cael ei chario gan **electronau rhydd** (dadleoledig) sy'n symud rhwng yr ïonau positif. Mewn hydoddiant (electrolyt), mae **ïonau** positif a negatif yn symud.

**Cerrynt confensiynol** yn llifo o $+$ i $-$. Mae electronau'n symud y ffordd arall: dyna gonfensiwn a ddewiswyd cyn i neb wybod am electronau.`, R`An **electric current** is a flow of charge. In a metal, the charge is carried by **free (delocalised) electrons** moving between the positive ions. In a solution (electrolyte), positive and negative **ions** move.

**Conventional current** flows from $+$ to $-$. Electrons move the other way: the convention was chosen before anyone knew about electrons.`],
        { key: [["cerrynt", "current", "Cyfradd llif gwefr.", "The rate of flow of charge."], ["gwefr", "charge", R`Mesurir mewn coulombau (C). Gwefr electron yw $-e = -1.60 \times 10^{-19}$ C.`, R`Measured in coulombs (C). An electron's charge is $-e = -1.60 \times 10^{-19}$ C.`], ["cludydd gwefr", "charge carrier", "Gronyn gwefredig sy'n gallu symud: electron rhydd neu ïon.", "A charged particle that can move: a free electron or an ion."]] }),
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`$$I = \dfrac{\Delta Q}{\Delta t}$$

Mae'r **ampère** yn uned sylfaenol SI. Mae'r **coulomb** wedi'i ddiffinio ohono: $1$ C yw'r wefr sy'n llifo heibio pwynt pan fo cerrynt o $1$ A yn llifo am $1$ s ($1$ C $= 1$ A s).

Mae gwefr yn dod mewn darnau o $e$: gwefr $Q$ yw $N$ electron, $Q = Ne$.`, R`$$I = \dfrac{\Delta Q}{\Delta t}$$

The **ampere** is an SI base unit. The **coulomb** is defined from it: $1$ C is the charge that flows past a point when a current of $1$ A flows for $1$ s ($1$ C $= 1$ A s).

Charge comes in lumps of $e$: a charge $Q$ is $N$ electrons, $Q = Ne$.`],
        { sym: [[R`$I$`, "cerrynt", "current", "A"], [R`$\Delta Q$`, "gwefr sy'n llifo", "charge that flows", "C"], [R`$\Delta t$`, "amser", "time", "s"], [R`$e$`, "gwefr elfennol", "elementary charge", R`$1.60 \times 10^{-19}$ C`]] }),
      EX([R`Mae cerrynt o $0.40$ A yn llifo drwy lamp am $5.0$ munud. Faint o wefr sy'n llifo, a faint o electronau yw hynny?`, R`A current of $0.40$ A flows through a lamp for $5.0$ minutes. How much charge flows, and how many electrons is that?`],
        [[R`Amser mewn eiliadau: $5.0 \times 60 = 300$ s`, R`$Q = It = 0.40 \times 300 = 120$ C`, R`$N = \dfrac{Q}{e} = \dfrac{120}{1.60 \times 10^{-19}} = 7.5 \times 10^{20}$ electron`], [R`Time in seconds: $5.0 \times 60 = 300$ s`, R`$Q = It = 0.40 \times 300 = 120$ C`, R`$N = \dfrac{Q}{e} = \dfrac{120}{1.60 \times 10^{-19}} = 7.5 \times 10^{20}$ electrons`]]),
      T(["Cerrynt sy'n newid", "A changing current"], [R`Os nad yw'r cerrynt yn gyson, y wefr yw'r **arwynebedd o dan graff cerrynt–amser**. Er enghraifft, os yw'r cerrynt yn gostwng yn llinol o $6$ A i sero mewn $4$ s, mae'r wefr yn arwynebedd triongl: $\tfrac{1}{2} \times 4 \times 6 = 12$ C.`, R`If the current isn't steady, the charge is the **area under the current–time graph**. For example, if the current falls linearly from $6$ A to zero in $4$ s, the charge is a triangle's area: $\tfrac{1}{2} \times 4 \times 6 = 12$ C.`],
        { g: { x: [0, 5], y: [0, 7], xt: 1, yt: 2, fns: [{ f: (t) => 6 - 1.5 * t, to: 4 }], shade: [{ from: 0, to: 4, f: (t) => 6 - 1.5 * t }], txt: [[1.2, 1.5, "Q = 12 C", 0], [4.8, 0.4, "t / s", 3], [0.35, 6.6, "I / A", 3]], cap: [R`Arwynebedd o dan graff $I$–$t$ = gwefr.`, R`Area under an $I$–$t$ graph = charge.`] } }),
      MC([R`Mae $3.0 \times 10^{18}$ electron yn pasio pwynt bob eiliad. Beth yw'r cerrynt?`, R`$3.0 \times 10^{18}$ electrons pass a point every second. What is the current?`], [["$0.48$ A", "$0.48$ A"], ["$3.0$ A", "$3.0$ A"], [R`$1.9 \times 10^{37}$ A`, R`$1.9 \times 10^{37}$ A`]], [R`$I = \dfrac{Ne}{t} = 3.0 \times 10^{18} \times 1.60 \times 10^{-19} = 0.48$ A.`, R`$I = \dfrac{Ne}{t} = 3.0 \times 10^{18} \times 1.60 \times 10^{-19} = 0.48$ A.`])
    ] },
    { t: ["Cyflymder drifft", "Drift velocity"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae electronau rhydd mewn metel yn symud ar hap yn gyflym iawn (tua $10^5$ m s$^{-1}$), ond heb unrhyw lif net. Pan fydd p.d. ar draws y wifren, maent yn drifftio'n araf i un cyfeiriad, gan wrthdaro â'r ïonau drwy'r amser. Y buanedd cymedrig hwnnw ar hyd y wifren yw'r **cyflymder drifft**: dim ond tua milimetr yr eiliad!

Pam mae'r golau'n dod ymlaen ar unwaith, felly? Mae'r **maes trydanol** yn sefydlu drwy'r gylched bron ar fuanedd golau, felly mae'r electronau **ym mhobman** yn dechrau drifftio ar yr un pryd.`, R`Free electrons in a metal move randomly and very fast (around $10^5$ m s$^{-1}$), but with no net flow. When there is a p.d. across the wire, they drift slowly in one direction, colliding with the ions all the time. That mean speed along the wire is the **drift velocity**: only about a millimetre per second!

So why does the light come on at once? The **electric field** is set up through the circuit almost at the speed of light, so electrons **everywhere** start drifting at the same moment.`]),
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`Meddyliwch am ddarn o wifren ag arwynebedd trawstoriad $A$. Mewn amser $t$, mae'r electronau'n drifftio pellter $vt$, felly mae'r electronau mewn cyfaint $Avt$ yn pasio. Nifer yr electronau yw $nAvt$, a'r wefr yw $nAvte$. Rhannu ag amser:

$$I = nAve$$`, R`Think of a piece of wire of cross-sectional area $A$. In time $t$, the electrons drift a distance $vt$, so the electrons in a volume $Avt$ pass by. The number of electrons is $nAvt$, and the charge is $nAvte$. Divide by time:

$$I = nAve$$`],
        { sym: [[R`$n$`, "dwysedd cludyddion gwefr (nifer fesul m$^3$)", "charge carrier density (number per m$^3$)", R`m$^{-3}$`], [R`$A$`, "arwynebedd trawstoriad", "cross-sectional area", R`m$^2$`], [R`$v$`, "cyflymder drifft", "drift velocity", R`m s$^{-1}$`], [R`$e$`, "gwefr ar bob cludydd", "charge on each carrier", "C"]] }),
      EX([R`Mae gwifren gopr ($n = 8.5 \times 10^{28}$ m$^{-3}$) â diamedr $1.0$ mm yn cario $2.0$ A. Cyfrifwch y cyflymder drifft.`, R`A copper wire ($n = 8.5 \times 10^{28}$ m$^{-3}$) of diameter $1.0$ mm carries $2.0$ A. Calculate the drift velocity.`],
        [[R`Arwynebedd: $A = \pi r^2 = \pi (0.50 \times 10^{-3})^2 = 7.85 \times 10^{-7}$ m$^2$`, R`Ad-drefnu: $v = \dfrac{I}{nAe}$`, R`$v = \dfrac{2.0}{8.5 \times 10^{28} \times 7.85 \times 10^{-7} \times 1.60 \times 10^{-19}} = 1.9 \times 10^{-4}$ m s$^{-1}$`], [R`Area: $A = \pi r^2 = \pi (0.50 \times 10^{-3})^2 = 7.85 \times 10^{-7}$ m$^2$`, R`Rearrange: $v = \dfrac{I}{nAe}$`, R`$v = \dfrac{2.0}{8.5 \times 10^{28} \times 7.85 \times 10^{-7} \times 1.60 \times 10^{-19}} = 1.9 \times 10^{-4}$ m s$^{-1}$`]]),
      T(["Beth mae hyn yn ei olygu?", "What does this mean?"], [R`- **Gwifren yn culhau** (cyfres, yr un $I$): mae $A$ yn llai, felly mae $v$ yn **fwy** yn y rhan gul.
- **Metelau** ($n \approx 10^{29}$ m$^{-3}$): llawer o gludyddion, felly cyflymder drifft bach iawn.
- **Lled-ddargludyddion** ($n$ llawer llai): ar gyfer yr un cerrynt, rhaid i'r cludyddion symud yn llawer cyflymach. Mae gwresogi lled-ddargludydd yn rhyddhau mwy o gludyddion, felly mae $n$ yn cynyddu.
- **Ynysyddion**: bron dim cludyddion rhydd, felly $n \approx 0$.`, R`- **A wire that narrows** (series, same $I$): $A$ is smaller, so $v$ is **larger** in the narrow part.
- **Metals** ($n \approx 10^{29}$ m$^{-3}$): many carriers, so a very small drift velocity.
- **Semiconductors** (much smaller $n$): for the same current, the carriers must move much faster. Heating a semiconductor frees more carriers, so $n$ increases.
- **Insulators**: almost no free carriers, so $n \approx 0$.`]),
      MC([R`Mae dwy wifren o'r un metel mewn cyfres. Mae gan wifren Y hanner arwynebedd trawstoriad gwifren X. Beth yw $\dfrac{v_Y}{v_X}$?`, R`Two wires of the same metal are in series. Wire Y has half the cross-sectional area of wire X. What is $\dfrac{v_Y}{v_X}$?`], [["$2$", "$2$"], [R`$\tfrac{1}{2}$`, R`$\tfrac{1}{2}$`], ["$4$", "$4$"]], [R`Mewn cyfres, mae $I$ yr un fath. Mae $n$ ac $e$ yr un fath, felly $v \propto \dfrac{1}{A}$: hanner yr arwynebedd, dwbl y cyflymder.`, R`In series, $I$ is the same. $n$ and $e$ are the same, so $v \propto \dfrac{1}{A}$: half the area, double the speed.`])
    ] },
    { t: ["Gwahaniaeth potensial", "Potential difference"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae'r **gwahaniaeth potensial** (p.d.) rhwng dau bwynt yn dweud faint o egni sy'n cael ei drosglwyddo gan bob coulomb o wefr sy'n symud rhyngddynt:

$$V = \dfrac{W}{Q}$$

Felly $1$ V $= 1$ J C$^{-1}$. Mewn lamp â $6$ V ar ei draws, mae pob coulomb yn trosglwyddo $6$ J o egni (i olau a gwres).

Pan fydd electron yn cael ei gyflymu drwy p.d. $V$, mae'n ennill egni $eV$. Dyna'r **electronfolt**: $1$ eV $= 1.60 \times 10^{-19}$ J.`, R`The **potential difference** (p.d.) between two points tells you how much energy is transferred by each coulomb of charge moving between them:

$$V = \dfrac{W}{Q}$$

So $1$ V $= 1$ J C$^{-1}$. In a lamp with $6$ V across it, each coulomb transfers $6$ J of energy (to light and heat).

When an electron is accelerated through a p.d. $V$, it gains energy $eV$. That is the **electronvolt**: $1$ eV $= 1.60 \times 10^{-19}$ J.`]),
      EX([R`Mae electron yn cael ei gyflymu o orffwys drwy $2000$ V. Cyfrifwch ei egni cinetig a'i fuanedd ($m_e = 9.11 \times 10^{-31}$ kg).`, R`An electron is accelerated from rest through $2000$ V. Calculate its kinetic energy and its speed ($m_e = 9.11 \times 10^{-31}$ kg).`],
        [[R`$E_k = eV = 1.60 \times 10^{-19} \times 2000 = 3.2 \times 10^{-16}$ J ($= 2000$ eV)`, R`$\tfrac{1}{2}mv^2 = E_k$ → $v = \sqrt{\dfrac{2E_k}{m}}$`, R`$v = \sqrt{\dfrac{2 \times 3.2 \times 10^{-16}}{9.11 \times 10^{-31}}} = 2.7 \times 10^7$ m s$^{-1}$`], [R`$E_k = eV = 1.60 \times 10^{-19} \times 2000 = 3.2 \times 10^{-16}$ J ($= 2000$ eV)`, R`$\tfrac{1}{2}mv^2 = E_k$ → $v = \sqrt{\dfrac{2E_k}{m}}$`, R`$v = \sqrt{\dfrac{2 \times 3.2 \times 10^{-16}}{9.11 \times 10^{-31}}} = 2.7 \times 10^7$ m s$^{-1}$`]]),
      MC([R`Mae batri $9.0$ V yn gyrru $50$ C o wefr o gwmpas cylched. Faint o egni mae'r batri'n ei drosglwyddo?`, R`A $9.0$ V battery drives $50$ C of charge round a circuit. How much energy does the battery transfer?`], [["$450$ J", "$450$ J"], ["$5.6$ J", "$5.6$ J"], ["$0.18$ J", "$0.18$ J"]], [R`$W = QV = 50 \times 9.0 = 450$ J.`, R`$W = QV = 50 \times 9.0 = 450$ J.`])
    ] }
  ] },

  // ======================= 2.2 RESISTANCE =======================
  "p-resist": { parts: [
    { t: ["Gwrthiant a deddf Ohm", "Resistance and Ohm's law"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae **gwrthiant** yn mesur pa mor anodd yw hi i gerrynt lifo drwy gydran. Ar gyfer yr un p.d., mae gwrthiant mwy yn rhoi cerrynt llai. Mewn metel, mae gwrthiant yn dod o'r electronau rhydd yn **gwrthdaro** â'r ïonau sy'n dirgrynu yn y dellten.`, R`**Resistance** measures how hard it is for current to flow through a component. For the same p.d., a bigger resistance gives a smaller current. In a metal, resistance comes from the free electrons **colliding** with the vibrating ions in the lattice.`]),
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`$$R = \dfrac{V}{I}$$

Dyma **ddiffiniad** gwrthiant, ac mae'n wir am **bob** cydran ar unrhyw bwynt. Uned: yr ohm, $1\ \Omega = 1$ V A$^{-1}$.

**Deddf Ohm** yw rhywbeth gwahanol: mae'r cerrynt drwy **ddargludydd metelig** mewn cyfrannedd â'r p.d. ar ei draws, **os yw'r tymheredd yn gyson**. Dim ond cydrannau "Ohmig" sy'n ufuddhau iddi.`, R`$$R = \dfrac{V}{I}$$

This is the **definition** of resistance, and it is true for **every** component at any point. Unit: the ohm, $1\ \Omega = 1$ V A$^{-1}$.

**Ohm's law** is something different: the current through a **metallic conductor** is proportional to the p.d. across it, **provided the temperature is constant**. Only "ohmic" components obey it.`],
        { sym: [[R`$R$`, "gwrthiant", "resistance", R`$\Omega$`], [R`$V$`, "gwahaniaeth potensial", "potential difference", "V"], [R`$I$`, "cerrynt", "current", "A"]] }),
      T(["Nodweddion $I$–$V$", "$I$–$V$ characteristics"], [R`- **Gwifren fetel ar dymheredd cyson**: llinell syth drwy'r tarddbwynt. Ohmig: $R$ yn gyson.
- **Lamp ffilament**: siâp S. Wrth i'r cerrynt gynyddu, mae'r ffilament yn poethi, mae'r ïonau'n dirgrynu mwy, ac mae'r gwrthiant yn **cynyddu**, felly mae'r graff yn gwastatáu.
- **Deuod**: bron dim cerrynt mewn gogwydd gwrthdro; mewn gogwydd ymlaen mae'r cerrynt yn codi'n sydyn uwchben tua $0.6$ V.
- **Thermistor NTC**: wrth iddo gynhesu, mae ei wrthiant yn **lleihau**, felly mae'r graff yn mynd yn fwy serth.

**Gwyliwch:** mae $R = V/I$ ar bwynt, **nid** graddiant y tangiad.`, R`- **Metal wire at constant temperature**: a straight line through the origin. Ohmic: $R$ is constant.
- **Filament lamp**: S-shaped. As the current increases, the filament gets hotter, the ions vibrate more, and the resistance **increases**, so the graph flattens.
- **Diode**: almost no current in reverse bias; in forward bias the current rises sharply above about $0.6$ V.
- **NTC thermistor**: as it warms, its resistance **decreases**, so the graph gets steeper.

**Watch out:** $R = V/I$ at a point, **not** the gradient of the tangent.`], { g: GR("p-resist") }),
      MC([R`Ar graff $I$–$V$ lamp ffilament, mae $I = 0.25$ A pan fo $V = 6.0$ V. Mae graddiant y tangiad yno'n $0.02$ A V$^{-1}$. Beth yw'r gwrthiant?`, R`On a filament lamp's $I$–$V$ graph, $I = 0.25$ A when $V = 6.0$ V. The gradient of the tangent there is $0.02$ A V$^{-1}$. What is the resistance?`], [[R`$24\ \Omega$`, R`$24\ \Omega$`], [R`$50\ \Omega$`, R`$50\ \Omega$`], [R`$0.04\ \Omega$`, R`$0.04\ \Omega$`]], [R`$R = \dfrac{V}{I} = \dfrac{6.0}{0.25} = 24\ \Omega$. Nid yw'r tangiad yn cael ei ddefnyddio.`, R`$R = \dfrac{V}{I} = \dfrac{6.0}{0.25} = 24\ \Omega$. The tangent isn't used.`])
    ] },
    { t: ["Pŵer", "Power"], steps: [
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`Mae pŵer yn egni wedi'i drosglwyddo fesul eiliad. Mae pob coulomb yn trosglwyddo $V$ joule, ac mae $I$ coulomb yn llifo bob eiliad, felly:

$$P = IV = I^2R = \dfrac{V^2}{R}$$

Defnyddiwch $I^2R$ pan fo'r cerrynt yn hysbys (e.e. cydrannau mewn cyfres), a $V^2/R$ pan fo'r p.d. yn hysbys (e.e. cydrannau mewn paralel).`, R`Power is energy transferred per second. Each coulomb transfers $V$ joules, and $I$ coulombs flow every second, so:

$$P = IV = I^2R = \dfrac{V^2}{R}$$

Use $I^2R$ when the current is known (e.g. components in series), and $V^2/R$ when the p.d. is known (e.g. components in parallel).`],
        { sym: [[R`$P$`, "pŵer", "power", "W"], [R`$I$`, "cerrynt", "current", "A"], [R`$V$`, "p.d.", "p.d.", "V"], [R`$R$`, "gwrthiant", "resistance", R`$\Omega$`]] }),
      EX([R`Mae gwresogydd tegell wedi'i labelu "$230$ V, $2.3$ kW". Cyfrifwch (a) y cerrynt a (b) y gwrthiant. (c) Faint mae'n ei gostio i'w ddefnyddio am $6$ munud ar $28$c y kW h?`, R`A kettle element is labelled "$230$ V, $2.3$ kW". Calculate (a) the current and (b) the resistance. (c) How much does it cost to use for $6$ minutes at $28$p per kW h?`],
        [[R`(a) $I = \dfrac{P}{V} = \dfrac{2300}{230} = 10$ A`, R`(b) $R = \dfrac{V}{I} = \dfrac{230}{10} = 23\ \Omega$`, R`(c) Egni $= 2.3$ kW $\times 0.1$ h $= 0.23$ kW h; cost $= 0.23 \times 28 = 6.4$c`], [R`(a) $I = \dfrac{P}{V} = \dfrac{2300}{230} = 10$ A`, R`(b) $R = \dfrac{V}{I} = \dfrac{230}{10} = 23\ \Omega$`, R`(c) Energy $= 2.3$ kW $\times 0.1$ h $= 0.23$ kW h; cost $= 0.23 \times 28 = 6.4$p`]]),
      MC([R`Mae'r p.d. ar draws gwrthydd sefydlog yn cael ei ddyblu. Beth sy'n digwydd i'r pŵer?`, R`The p.d. across a fixed resistor is doubled. What happens to the power?`], [[R`Mae'n cynyddu ffactor o $4$`, R`It increases by a factor of $4$`], ["Mae'n dyblu", "It doubles"], ["Dim newid", "No change"]], [R`$P = \dfrac{V^2}{R}$: $2^2 = 4$. (Mae'r cerrynt hefyd yn dyblu, felly $P = IV$ yn rhoi $2 \times 2 = 4$.)`, R`$P = \dfrac{V^2}{R}$: $2^2 = 4$. (The current also doubles, so $P = IV$ gives $2 \times 2 = 4$.)`])
    ] },
    { t: ["Gwrthedd", "Resistivity"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae gwrthiant gwifren yn dibynnu ar dri pheth:
- **hyd** $l$: gwifren hirach, mwy o wrthdrawiadau → $R \propto l$;
- **arwynebedd trawstoriad** $A$: gwifren lletach, mwy o lwybrau → $R \propto \dfrac{1}{A}$;
- y **defnydd**: dyma'r **gwrthedd** $\rho$, priodwedd y defnydd ei hun (nid y darn penodol).`, R`A wire's resistance depends on three things:
- **length** $l$: a longer wire, more collisions → $R \propto l$;
- **cross-sectional area** $A$: a wider wire, more paths → $R \propto \dfrac{1}{A}$;
- the **material**: this is the **resistivity** $\rho$, a property of the material itself (not the particular piece).`]),
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`$$R = \dfrac{\rho l}{A}$$

Uned gwrthedd: $\Omega$ m. Gwerthoedd nodweddiadol: copr $1.7 \times 10^{-8}\ \Omega$ m, nicrom $1.1 \times 10^{-6}\ \Omega$ m, gwydr tua $10^{12}\ \Omega$ m.

Ar gyfer gwifren gron, $A = \dfrac{\pi d^2}{4}$: cofiwch drosi mm yn m.`, R`$$R = \dfrac{\rho l}{A}$$

Unit of resistivity: $\Omega$ m. Typical values: copper $1.7 \times 10^{-8}\ \Omega$ m, nichrome $1.1 \times 10^{-6}\ \Omega$ m, glass about $10^{12}\ \Omega$ m.

For a round wire, $A = \dfrac{\pi d^2}{4}$: remember to convert mm into m.`],
        { sym: [[R`$\rho$`, "gwrthedd", "resistivity", R`$\Omega$ m`], [R`$l$`, "hyd", "length", "m"], [R`$A$`, "arwynebedd trawstoriad", "cross-sectional area", R`m$^2$`]] }),
      EX([R`Mae angen gwrthydd $5.0\ \Omega$ o wifren nicrom ($\rho = 1.1 \times 10^{-6}\ \Omega$ m) â diamedr $0.40$ mm. Pa hyd o wifren sydd ei angen?`, R`A $5.0\ \Omega$ resistor is needed from nichrome wire ($\rho = 1.1 \times 10^{-6}\ \Omega$ m) of diameter $0.40$ mm. What length of wire is needed?`],
        [[R`$A = \dfrac{\pi (0.40 \times 10^{-3})^2}{4} = 1.26 \times 10^{-7}$ m$^2$`, R`$l = \dfrac{RA}{\rho} = \dfrac{5.0 \times 1.26 \times 10^{-7}}{1.1 \times 10^{-6}}$`, R`$l = 0.57$ m`], [R`$A = \dfrac{\pi (0.40 \times 10^{-3})^2}{4} = 1.26 \times 10^{-7}$ m$^2$`, R`$l = \dfrac{RA}{\rho} = \dfrac{5.0 \times 1.26 \times 10^{-7}}{1.1 \times 10^{-6}}$`, R`$l = 0.57$ m`]]),
      MC([R`Mae gwifren yn cael ei hymestyn i ddwywaith ei hyd (mae'r cyfaint yr un fath). Beth sy'n digwydd i'w gwrthiant?`, R`A wire is stretched to twice its length (its volume stays the same). What happens to its resistance?`], [[R`Mae'n cynyddu ffactor o $4$`, R`It increases by a factor of $4$`], ["Mae'n dyblu", "It doubles"], ["Dim newid: yr un defnydd", "No change: same material"]], [R`Yr un cyfaint: $l \times 2$ → $A \div 2$. $R = \dfrac{\rho l}{A}$: $2 \times 2 = 4$. (Nid yw'r gwrthedd yn newid.)`, R`Same volume: $l \times 2$ → $A \div 2$. $R = \dfrac{\rho l}{A}$: $2 \times 2 = 4$. (The resistivity doesn't change.)`])
    ] },
    { t: ["Tymheredd ac uwchddargludedd", "Temperature and superconductivity"], steps: [
      T(["Metelau a thymheredd", "Metals and temperature"], [R`Mewn metel, mae codi'r tymheredd yn gwneud i'r ïonau ddirgrynu â mwy o osgled. Mae'r electronau'n gwrthdaro'n amlach, felly mae'r **gwrthiant yn cynyddu**. Ar dymheredd cyffredin, mae graff $R$ yn erbyn $T$ ar gyfer metel bron yn llinell syth â graddiant positif bach.

(Mewn lled-ddargludydd fel thermistor NTC, mae gwresogi'n rhyddhau mwy o gludyddion gwefr, felly mae'r gwrthiant yn **lleihau**.)`, R`In a metal, raising the temperature makes the ions vibrate with a larger amplitude. The electrons collide more often, so the **resistance increases**. At ordinary temperatures, a graph of $R$ against $T$ for a metal is nearly a straight line with a small positive gradient.

(In a semiconductor such as an NTC thermistor, heating frees more charge carriers, so the resistance **decreases**.)`]),
      T(["Uwchddargludedd", "Superconductivity"], [R`Mae rhai defnyddiau, wrth gael eu hoeri islaw eu **tymheredd trawsnewid** $T_c$, yn colli eu gwrthiant yn **llwyr**: mae'n mynd yn sydyn i **sero**. Dyna **uwchddargludydd**.

- Dim gwrthiant → dim gwresogi $I^2R$ → gall cerrynt lifo heb golli egni.
- Defnyddiau: magnetau cryf iawn (sganwyr MRI, cyflymyddion gronynnau fel y LHC), ceblau pŵer heb golledion, trenau maglev.
- Yr her: mae $T_c$ yn isel iawn (yn aml islaw $-150$ °C), felly mae angen oeri drud (heliwm neu nitrogen hylifol).`, R`Some materials, when cooled below their **transition temperature** $T_c$, lose their resistance **completely**: it drops suddenly to **zero**. That is a **superconductor**.

- No resistance → no $I^2R$ heating → current can flow without losing energy.
- Uses: very strong magnets (MRI scanners, particle accelerators such as the LHC), loss-free power cables, maglev trains.
- The challenge: $T_c$ is very low (often below $-150$ °C), so expensive cooling (liquid helium or nitrogen) is needed.`],
        { g: { x: [0, 10], y: [0, 5], xt: 2, yt: 1, axes: 1, fns: [{ f: (t) => 1.5 + 0.3 * t, from: 4 }], lines: [[0, 0.02, 4, 0.02, 0, "thick"], [4, 0.02, 4, 2.7, 0, "dash"]], txt: [[4, 3.1, "Tc", 1], [9.5, 0.35, "T", 3], [0.4, 4.7, "R", 3]], cap: [R`Mae'r gwrthiant yn disgyn i sero islaw'r tymheredd trawsnewid $T_c$.`, R`The resistance drops to zero below the transition temperature $T_c$.`] } }),
      MC([R`Pam mae gwrthiant gwifren fetel yn cynyddu wrth iddi gynhesu?`, R`Why does a metal wire's resistance increase as it warms up?`], [["Mae'r ïonau'n dirgrynu mwy, felly mae'r electronau'n gwrthdaro'n amlach", "The ions vibrate more, so the electrons collide more often"], ["Mae llai o electronau rhydd", "There are fewer free electrons"], ["Mae'r wifren yn mynd yn fyrrach", "The wire gets shorter"]], [R`Mewn metel, mae nifer yr electronau rhydd bron yn gyson; y dirgryniadau sy'n newid.`, R`In a metal, the number of free electrons is almost constant; it is the vibrations that change.`])
    ] }
  ] },

  // ======================= 2.3 D.C. CIRCUITS =======================
  "p-dc": { parts: [
    { t: ["Deddfau Kirchhoff", "Kirchhoff's laws"], steps: [
      T(["Deddf gyntaf Kirchhoff", "Kirchhoff's first law"], [R`**Mae cyfanswm y cerrynt sy'n mynd i mewn i gyswllt yn hafal i gyfanswm y cerrynt sy'n gadael.** Mae hyn yn dod o **gadwraeth gwefr**: nid yw gwefr yn cronni mewn gwifren nac yn diflannu.

Felly mewn cyfres, mae'r cerrynt yr un fath ym mhobman; mewn paralel, mae'r cerrynt yn rhannu rhwng y canghennau.`, R`**The total current going into a junction equals the total current leaving it.** This comes from **conservation of charge**: charge doesn't build up in a wire or vanish.

So in series, the current is the same everywhere; in parallel, the current splits between the branches.`]),
      T(["Ail ddeddf Kirchhoff", "Kirchhoff's second law"], [R`**O gwmpas unrhyw ddolen gaeedig, mae swm y g.e.m.au yn hafal i swm y p.d.au.** Mae hyn yn dod o **gadwraeth egni**: mae pob coulomb sy'n mynd yr holl ffordd o gwmpas dolen yn cael yr un egni ag y mae'n ei roi.

Felly mewn cyfres, mae p.d. y cyflenwad yn rhannu rhwng y cydrannau; mewn paralel, mae gan bob cangen yr un p.d.`, R`**Around any closed loop, the sum of the e.m.f.s equals the sum of the p.d.s.** This comes from **conservation of energy**: each coulomb going all the way round a loop gains as much energy as it gives out.

So in series, the supply p.d. is shared between the components; in parallel, every branch has the same p.d.`]),
      T(["Gwrthyddion mewn cyfres a pharalel", "Resistors in series and parallel"], [R`$$\text{Cyfres: } R = R_1 + R_2 + \dots \qquad \text{Paralel: } \dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$$

Mewn paralel, mae'r cyfanswm bob amser **yn llai na'r gwrthydd lleiaf**. Ar gyfer dau wrthydd, gallwch ddefnyddio $R = \dfrac{R_1R_2}{R_1 + R_2}$.`, R`$$\text{Series: } R = R_1 + R_2 + \dots \qquad \text{Parallel: } \dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$$

In parallel, the total is always **less than the smallest resistor**. For two resistors, you can use $R = \dfrac{R_1R_2}{R_1 + R_2}$.`]),
      EX([R`Mae gwrthydd $4.0\ \Omega$ mewn cyfres â chyfuniad paralel o $6.0\ \Omega$ a $12\ \Omega$, ar draws cyflenwad $12$ V (dim gwrthiant mewnol). Cyfrifwch y cerrynt o'r cyflenwad a'r cerrynt drwy'r gwrthydd $6.0\ \Omega$.`, R`A $4.0\ \Omega$ resistor is in series with a parallel combination of $6.0\ \Omega$ and $12\ \Omega$, across a $12$ V supply (no internal resistance). Calculate the current from the supply and the current through the $6.0\ \Omega$ resistor.`],
        [[R`Paralel: $\dfrac{6.0 \times 12}{6.0 + 12} = 4.0\ \Omega$; cyfanswm $= 4.0 + 4.0 = 8.0\ \Omega$`, R`$I = \dfrac{12}{8.0} = 1.5$ A`, R`p.d. ar draws y paralel: $1.5 \times 4.0 = 6.0$ V`, R`Drwy'r $6.0\ \Omega$: $\dfrac{6.0}{6.0} = 1.0$ A (a $0.5$ A drwy'r $12\ \Omega$: $1.0 + 0.5 = 1.5$ ✓)`], [R`Parallel: $\dfrac{6.0 \times 12}{6.0 + 12} = 4.0\ \Omega$; total $= 4.0 + 4.0 = 8.0\ \Omega$`, R`$I = \dfrac{12}{8.0} = 1.5$ A`, R`p.d. across the parallel part: $1.5 \times 4.0 = 6.0$ V`, R`Through the $6.0\ \Omega$: $\dfrac{6.0}{6.0} = 1.0$ A (and $0.5$ A through the $12\ \Omega$: $1.0 + 0.5 = 1.5$ ✓)`]],
        { x: [0, 10], y: [0, 6], equal: 1, axes: 0, comps: [["cell", 1, 5, 4, 5, "12 V"], ["R", 4, 5, 7, 5, "4.0 Ω"], ["R", 7.5, 3.6, 9.5, 3.6, "6.0 Ω"], ["R", 7.5, 1.4, 9.5, 1.4, "12 Ω"]], lines: [[7, 5, 7.5, 5, 9], [7.5, 5, 7.5, 1.4, 9], [9.5, 3.6, 9.5, 0.6, 9], [9.5, 0.6, 1, 0.6, 9], [1, 0.6, 1, 5, 9]], cap: [R`Cyfrifwch y rhan baralel yn gyntaf.`, R`Work out the parallel part first.`] }),
      MC([R`Mae tri gwrthydd $30\ \Omega$ mewn paralel. Beth yw'r gwrthiant cyfan?`, R`Three $30\ \Omega$ resistors are in parallel. What is the total resistance?`], [[R`$10\ \Omega$`, R`$10\ \Omega$`], [R`$90\ \Omega$`, R`$90\ \Omega$`], [R`$30\ \Omega$`, R`$30\ \Omega$`]], [R`$\dfrac{1}{R} = 3 \times \dfrac{1}{30} = \dfrac{1}{10}$, felly $R = 10\ \Omega$. Mae'n llai na $30\ \Omega$, fel y dylai fod.`, R`$\dfrac{1}{R} = 3 \times \dfrac{1}{30} = \dfrac{1}{10}$, so $R = 10\ \Omega$. It's less than $30\ \Omega$, as it should be.`])
    ] },
    { t: ["Rhanwyr potensial", "Potential dividers"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae dau wrthydd mewn cyfres ar draws cyflenwad yn **rhannu'r p.d.** yn ôl cymhareb eu gwrthiannau: mae'r gwrthydd mwyaf yn cael y gyfran fwyaf.

$$V_{\text{allan}} = V_{\text{mewn}} \times \dfrac{R_2}{R_1 + R_2}$$

lle mae $V_{\text{allan}}$ ar draws $R_2$.`, R`Two resistors in series across a supply **share the p.d.** in the ratio of their resistances: the bigger resistor gets the bigger share.

$$V_{\text{out}} = V_{\text{in}} \times \dfrac{R_2}{R_1 + R_2}$$

where $V_{\text{out}}$ is across $R_2$.`]),
      T(["Synwyryddion", "Sensors"], [R`Rhowch **thermistor** neu **LDR** yn lle un o'r gwrthyddion i wneud synhwyrydd:
- **Thermistor NTC**: poethach → gwrthiant llai → llai o'r p.d. ar ei draws.
- **LDR**: mwy o olau → gwrthiant llai → llai o'r p.d. ar ei draws.

I gael allbwn sy'n **codi** gyda thymheredd, cymerwch yr allbwn ar draws y **gwrthydd sefydlog**, nid y thermistor.

**Llwyth:** os ydych chi'n cysylltu llwyth ar draws $R_2$, mae $R_2$ a'r llwyth mewn paralel, felly mae'r gwrthiant yno'n **lleihau** ac mae $V_{\text{out}}$ yn disgyn.`, R`Replace one of the resistors with a **thermistor** or **LDR** to make a sensor:
- **NTC thermistor**: hotter → smaller resistance → less of the p.d. across it.
- **LDR**: more light → smaller resistance → less of the p.d. across it.

To get an output that **rises** with temperature, take the output across the **fixed resistor**, not the thermistor.

**Loading:** if you connect a load across $R_2$, $R_2$ and the load are in parallel, so the resistance there **decreases** and $V_{\text{out}}$ falls.`]),
      EX([R`Mae LDR ($2.0$ kΩ yn y golau, $50$ kΩ yn y tywyllwch) mewn cyfres â gwrthydd $10$ kΩ ar draws $9.0$ V. Cyfrifwch y p.d. ar draws yr LDR yn y golau ac yn y tywyllwch.`, R`An LDR ($2.0$ kΩ in the light, $50$ kΩ in the dark) is in series with a $10$ kΩ resistor across $9.0$ V. Calculate the p.d. across the LDR in the light and in the dark.`],
        [[R`Golau: $9.0 \times \dfrac{2.0}{2.0 + 10} = 1.5$ V`, R`Tywyllwch: $9.0 \times \dfrac{50}{50 + 10} = 7.5$ V`, R`Felly mae'r allbwn ar draws yr LDR yn codi wrth iddi dywyllu: gallai droi golau stryd ymlaen.`], [R`Light: $9.0 \times \dfrac{2.0}{2.0 + 10} = 1.5$ V`, R`Dark: $9.0 \times \dfrac{50}{50 + 10} = 7.5$ V`, R`So the output across the LDR rises as it gets dark: it could switch a street light on.`]]),
      MC([R`Mae thermistor NTC yn y safle **uchaf** mewn rhannwr potensial, ac mae'r allbwn ar draws y gwrthydd sefydlog isaf. Beth sy'n digwydd i'r allbwn wrth iddi boethi?`, R`An NTC thermistor is in the **top** position of a potential divider, and the output is across the fixed resistor at the bottom. What happens to the output as it gets hotter?`], [["Mae'n codi", "It rises"], ["Mae'n disgyn", "It falls"], ["Dim newid", "No change"]], [R`Poethach → gwrthiant y thermistor yn llai → mwy o'r p.d. ar draws y gwrthydd sefydlog.`, R`Hotter → the thermistor's resistance falls → more of the p.d. is across the fixed resistor.`])
    ] },
    { t: ["G.e.m. a gwrthiant mewnol", "E.m.f. and internal resistance"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae'r **g.e.m.** ($\mathcal{E}$) yn egni sy'n cael ei drosglwyddo **i** egni trydanol fesul coulomb gan y ffynhonnell. Ond mae gan bob batri go iawn **wrthiant mewnol** $r$: mae rhywfaint o'r egni'n cael ei drosglwyddo y tu mewn i'r batri ei hun (mae'n cynhesu).

Y p.d. ar draws terfynellau'r batri yw'r **p.d. terfynol** $V$. Y gwahaniaeth yw'r **"foltiau coll"** $Ir$.`, R`The **e.m.f.** ($\mathcal{E}$) is the energy transferred **into** electrical energy per coulomb by the source. But every real battery has an **internal resistance** $r$: some of the energy is transferred inside the battery itself (it warms up).

The p.d. across the battery's terminals is the **terminal p.d.** $V$. The difference is the **"lost volts"** $Ir$.`], { g: GR("p-dc") }),
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`$$\mathcal{E} = V + Ir \qquad \text{felly} \qquad V = \mathcal{E} - Ir$$

ac oherwydd bod $V = IR$ ar gyfer y gwrthiant allanol: $\mathcal{E} = I(R + r)$.

**Graff:** plotiwch $V$ yn erbyn $I$. Mae'n llinell syth: **rhyngdoriad** $= \mathcal{E}$, **graddiant** $= -r$.`, R`$$\mathcal{E} = V + Ir \qquad \text{so} \qquad V = \mathcal{E} - Ir$$

and because $V = IR$ for the external resistance: $\mathcal{E} = I(R + r)$.

**Graph:** plot $V$ against $I$. It's a straight line: **intercept** $= \mathcal{E}$, **gradient** $= -r$.`],
        { sym: [[R`$\mathcal{E}$`, "g.e.m.", "e.m.f.", "V"], [R`$V$`, "p.d. terfynol", "terminal p.d.", "V"], [R`$r$`, "gwrthiant mewnol", "internal resistance", R`$\Omega$`], [R`$R$`, "gwrthiant allanol (llwyth)", "external (load) resistance", R`$\Omega$`]] }),
      EX([R`Mae gan fatri g.e.m. $9.0$ V a gwrthiant mewnol $1.0\ \Omega$. Mae wedi'i gysylltu â gwrthydd $8.0\ \Omega$. Cyfrifwch (a) y cerrynt, (b) y p.d. terfynol, (c) y pŵer sy'n cael ei wastraffu yn y batri.`, R`A battery has e.m.f. $9.0$ V and internal resistance $1.0\ \Omega$. It is connected to an $8.0\ \Omega$ resistor. Calculate (a) the current, (b) the terminal p.d., (c) the power wasted in the battery.`],
        [[R`(a) $I = \dfrac{\mathcal{E}}{R + r} = \dfrac{9.0}{8.0 + 1.0} = 1.0$ A`, R`(b) $V = \mathcal{E} - Ir = 9.0 - 1.0 \times 1.0 = 8.0$ V`, R`(c) $P = I^2r = 1.0^2 \times 1.0 = 1.0$ W`], [R`(a) $I = \dfrac{\mathcal{E}}{R + r} = \dfrac{9.0}{8.0 + 1.0} = 1.0$ A`, R`(b) $V = \mathcal{E} - Ir = 9.0 - 1.0 \times 1.0 = 8.0$ V`, R`(c) $P = I^2r = 1.0^2 \times 1.0 = 1.0$ W`]]),
      MC([R`Pam mae goleuadau car yn pylu am eiliad pan fydd y modur cychwyn yn troi?`, R`Why do a car's lights dim for a moment when the starter motor turns?`], [["Mae'r modur yn tynnu cerrynt mawr, felly mae'r foltiau coll $Ir$ yn fawr ac mae'r p.d. terfynol yn disgyn", "The motor draws a large current, so the lost volts $Ir$ are large and the terminal p.d. falls"], ["Mae'r g.e.m. yn disgyn i sero", "The e.m.f. drops to zero"], ["Mae'r goleuadau'n oeri", "The lights cool down"]], [R`$V = \mathcal{E} - Ir$: $I$ mawr → $V$ llai ar draws popeth sydd wedi'i gysylltu.`, R`$V = \mathcal{E} - Ir$: large $I$ → smaller $V$ across everything connected.`])
    ] }
  ] },

  // ======================= 2.4 THE NATURE OF WAVES =======================
  "p-waves": { parts: [
    { t: ["Tonnau cynyddol", "Progressive waves"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae **ton gynyddol** yn trosglwyddo **egni** (a gwybodaeth) o un lle i'r llall **heb drosglwyddo mater**. Mae gronynnau'r cyfrwng yn osgiliadu o gwmpas eu safleoedd ecwilibriwm; nid ydynt yn teithio gyda'r don.

- **Ton ardraws**: mae'r osgiliadau **ar ongl sgwâr** i gyfeiriad trosglwyddo egni (golau, tonnau ar linyn, tonnau S).
- **Ton hydredol**: mae'r osgiliadau **yn baralel** i gyfeiriad trosglwyddo egni, gan ffurfio **cywasgiadau** a **theneuadau** (sain, tonnau P).`, R`A **progressive wave** transfers **energy** (and information) from one place to another **without transferring matter**. The particles of the medium oscillate about their equilibrium positions; they don't travel with the wave.

- **Transverse wave**: the oscillations are **at right angles** to the direction of energy transfer (light, waves on a string, S-waves).
- **Longitudinal wave**: the oscillations are **parallel** to the direction of energy transfer, forming **compressions** and **rarefactions** (sound, P-waves).`],
        { key: [["osgled", "amplitude", R`Y dadleoliad mwyaf o'r safle ecwilibriwm, $A$.`, R`The maximum displacement from the equilibrium position, $A$.`], ["tonfedd", "wavelength", R`Y pellter lleiaf rhwng dau bwynt sy'n osgiliadu mewn gwedd, $\lambda$.`, R`The smallest distance between two points oscillating in phase, $\lambda$.`], ["amledd", "frequency", R`Nifer yr osgiliadau bob eiliad, $f$ (Hz).`, R`The number of oscillations per second, $f$ (Hz).`], ["cyfnod", "period", R`Amser un osgiliad, $T = \dfrac{1}{f}$.`, R`The time for one oscillation, $T = \dfrac{1}{f}$.`]] }),
      T(["Hafaliad y don", "The wave equation"], [R`Mewn un cyfnod, mae'r don yn symud ymlaen un donfedd. Felly buanedd $= \dfrac{\lambda}{T}$:

$$c = f\lambda$$

Mae'r **amledd** yn cael ei osod gan y ffynhonnell. Pan fydd ton yn mynd i gyfrwng newydd, mae ei **buanedd** a'i **thonfedd** yn newid, ond **nid ei hamledd**.`, R`In one period, the wave moves forward one wavelength. So speed $= \dfrac{\lambda}{T}$:

$$c = f\lambda$$

The **frequency** is set by the source. When a wave enters a new medium, its **speed** and **wavelength** change, but **not its frequency**.`], { g: GR("p-waves"),
        sym: [[R`$c$`, "buanedd y don", "wave speed", R`m s$^{-1}$`], [R`$f$`, "amledd", "frequency", "Hz"], [R`$\lambda$`, "tonfedd", "wavelength", "m"]] }),
      EX([R`Mae gorsaf radio'n darlledu ar $97.4$ MHz. Cyfrifwch y donfedd.`, R`A radio station broadcasts at $97.4$ MHz. Calculate the wavelength.`],
        [[R`Tonnau radio: $c = 3.00 \times 10^8$ m s$^{-1}$`, R`$\lambda = \dfrac{c}{f} = \dfrac{3.00 \times 10^8}{97.4 \times 10^6}$`, R`$\lambda = 3.08$ m`], [R`Radio waves: $c = 3.00 \times 10^8$ m s$^{-1}$`, R`$\lambda = \dfrac{c}{f} = \dfrac{3.00 \times 10^8}{97.4 \times 10^6}$`, R`$\lambda = 3.08$ m`]]),
      MC([R`Mae sain yn mynd o aer i ddŵr, lle mae'n teithio'n gyflymach. Beth sy'n digwydd?`, R`Sound goes from air into water, where it travels faster. What happens?`], [["Mae'r donfedd yn cynyddu; mae'r amledd yr un fath", "The wavelength increases; the frequency stays the same"], ["Mae'r amledd yn cynyddu; mae'r donfedd yr un fath", "The frequency increases; the wavelength stays the same"], ["Mae'r ddau'n cynyddu", "Both increase"]], [R`Mae'r ffynhonnell yn gosod $f$. $\lambda = \dfrac{c}{f}$: $c$ mwy → $\lambda$ mwy.`, R`The source sets $f$. $\lambda = \dfrac{c}{f}$: bigger $c$ → bigger $\lambda$.`])
    ] },
    { t: ["Gwedd a graffiau", "Phase and graphs"], steps: [
      T(["Gwedd", "Phase"], [R`Mae **gwedd** yn dweud pa ran o'i gylchred mae pwynt ynddi. Mae'r **gwahaniaeth gwedd** rhwng dau bwynt pellter $x$ ar wahân ar don:

$$\phi = \dfrac{x}{\lambda} \times 360° = \dfrac{x}{\lambda} \times 2\pi \text{ rad}$$

- **Mewn gwedd** ($0$ neu $360°$): yn symud gyda'i gilydd; un donfedd ar wahân.
- **Gwrthwedd** ($180°$ neu $\pi$ rad): yn symud yn ddirgroes; hanner tonfedd ar wahân.`, R`**Phase** tells you which part of its cycle a point is in. The **phase difference** between two points a distance $x$ apart on a wave:

$$\phi = \dfrac{x}{\lambda} \times 360° = \dfrac{x}{\lambda} \times 2\pi \text{ rad}$$

- **In phase** ($0$ or $360°$): moving together; one wavelength apart.
- **In antiphase** ($180°$ or $\pi$ rad): moving oppositely; half a wavelength apart.`]),
      T(["Dau fath o graff", "Two kinds of graph"], [R`- Graff **dadleoliad–pellter**: ciplun o'r don gyfan ar un foment. Y pellter rhwng dau frig yw'r **donfedd**.
- Graff **dadleoliad–amser**: un pwynt dros amser. Yr amser rhwng dau frig yw'r **cyfnod**.

Gwiriwch yr echelin lorweddol bob tro cyn darllen y graff!`, R`- A **displacement–distance** graph: a snapshot of the whole wave at one moment. The distance between two peaks is the **wavelength**.
- A **displacement–time** graph: one point over time. The time between two peaks is the **period**.

Always check the horizontal axis before reading the graph!`]),
      EX([R`Mae gan don donfedd $0.80$ m. Cyfrifwch y gwahaniaeth gwedd rhwng dau bwynt $0.30$ m ar wahân, mewn graddau ac mewn radianau.`, R`A wave has wavelength $0.80$ m. Calculate the phase difference between two points $0.30$ m apart, in degrees and in radians.`],
        [[R`Ffracsiwn o donfedd: $\dfrac{0.30}{0.80} = 0.375$`, R`$\phi = 0.375 \times 360° = 135°$`, R`$\phi = 0.375 \times 2\pi = 2.36$ rad ($= \tfrac{3\pi}{4}$)`], [R`Fraction of a wavelength: $\dfrac{0.30}{0.80} = 0.375$`, R`$\phi = 0.375 \times 360° = 135°$`, R`$\phi = 0.375 \times 2\pi = 2.36$ rad ($= \tfrac{3\pi}{4}$)`]]),
      MC([R`Ar graff dadleoliad–**amser** ar gyfer pwynt ar don, mae $4$ cylchred llawn yn cymryd $0.020$ s. Beth yw'r amledd?`, R`On a displacement–**time** graph for a point on a wave, $4$ full cycles take $0.020$ s. What is the frequency?`], [["$200$ Hz", "$200$ Hz"], ["$50$ Hz", "$50$ Hz"], ["$80$ Hz", "$80$ Hz"]], [R`$T = \dfrac{0.020}{4} = 0.005$ s, $f = \dfrac{1}{T} = 200$ Hz.`, R`$T = \dfrac{0.020}{4} = 0.005$ s, $f = \dfrac{1}{T} = 200$ Hz.`])
    ] },
    { t: ["Polareiddio a'r sbectrwm EM", "Polarisation and the EM spectrum"], steps: [
      T(["Polareiddio", "Polarisation"], [R`Mewn golau **heb ei bolareiddio**, mae'r maes trydanol yn osgiliadu ym mhob cyfeiriad ar ongl sgwâr i gyfeiriad y teithio. Mae **polaroid** yn gadael dim ond un plân o osgiliad drwodd: mae'r golau sy'n dod allan yn **blân-bolar** (ac mae ei arddwysedd wedi haneru).

Dim ond **tonnau ardraws** sy'n gallu cael eu polareiddio. Dyna **dystiolaeth bod golau'n ardraws**: rhowch ddau bolaroid ar ben ei gilydd a throi un; mae'r golau'n diflannu bob $90°$.

Pan fydd golau polar yn mynd drwy bolaroid ar ongl $\theta$: $I = I_0\cos^2\theta$.`, R`In **unpolarised** light, the electric field oscillates in every direction at right angles to the direction of travel. A **polaroid** only lets one plane of oscillation through: the light that comes out is **plane-polarised** (and its intensity has halved).

Only **transverse waves** can be polarised. That is the **evidence that light is transverse**: put two polaroids on top of each other and rotate one; the light disappears every $90°$.

When polarised light passes through a polaroid at angle $\theta$: $I = I_0\cos^2\theta$.`]),
      T(["Defnyddiau polareiddio", "Uses of polarisation"], [R`- Mae golau wedi'i adlewyrchu o ddŵr neu ffyrdd yn rhannol bolar (llorweddol), felly mae **sbectol haul polaroid** (fertigol) yn lleihau'r llacharedd.
- Mae **sgriniau LCD** yn defnyddio polaroidau.
- Mae **tonnau radio a theledu** wedi'u polareiddio: rhaid i'r erial fod yn baralel i'r maes trydanol.`, R`- Light reflected from water or roads is partly polarised (horizontally), so **polaroid sunglasses** (vertical) reduce glare.
- **LCD screens** use polaroids.
- **Radio and TV waves** are polarised: the aerial must be parallel to the electric field.`]),
      T(["Y sbectrwm electromagnetig", "The electromagnetic spectrum"], [R`Mae pob ton EM yn ardraws ac yn teithio ar $c = 3.00 \times 10^8$ m s$^{-1}$ mewn gwactod. O'r donfedd hiraf i'r fyrraf:

**radio** (> $10^{-1}$ m) → **microdonnau** ($10^{-1}$–$10^{-3}$ m) → **isgoch** ($10^{-3}$–$7 \times 10^{-7}$ m) → **gweladwy** ($700$–$400$ nm) → **uwchfioled** ($400$–$10$ nm) → **pelydrau X** a **gama** (< $10^{-9}$ m)

Gwybod trefn maint pob rhan: mae cwestiynau'n aml yn gofyn i chi adnabod rhan o'r sbectrwm o'i thonfedd.`, R`All EM waves are transverse and travel at $c = 3.00 \times 10^8$ m s$^{-1}$ in a vacuum. From longest wavelength to shortest:

**radio** (> $10^{-1}$ m) → **microwaves** ($10^{-1}$–$10^{-3}$ m) → **infrared** ($10^{-3}$–$7 \times 10^{-7}$ m) → **visible** ($700$–$400$ nm) → **ultraviolet** ($400$–$10$ nm) → **X-rays** and **gamma** (< $10^{-9}$ m)

Know the order of magnitude of each region: questions often ask you to identify part of the spectrum from its wavelength.`]),
      EX([R`Mae golau heb ei bolareiddio ag arddwysedd $80$ W m$^{-2}$ yn mynd drwy ddau bolaroid y mae eu hechelinau $60°$ ar wahân. Cyfrifwch yr arddwysedd terfynol.`, R`Unpolarised light of intensity $80$ W m$^{-2}$ passes through two polaroids whose axes are $60°$ apart. Calculate the final intensity.`],
        [[R`Polaroid cyntaf: hanner yn mynd drwodd → $40$ W m$^{-2}$`, R`Ail bolaroid: $I = 40\cos^2 60° = 40 \times 0.25$`, R`$I = 10$ W m$^{-2}$`], [R`First polaroid: half gets through → $40$ W m$^{-2}$`, R`Second polaroid: $I = 40\cos^2 60° = 40 \times 0.25$`, R`$I = 10$ W m$^{-2}$`]]),
      MC([R`Pam na ellir polareiddio sain?`, R`Why can't sound be polarised?`], [["Mae'n donnau hydredol: mae'r osgiliadau ar hyd cyfeiriad y teithio", "It is longitudinal: the oscillations are along the direction of travel"], ["Mae'n rhy araf", "It is too slow"], ["Mae angen cyfrwng arno", "It needs a medium"]], [R`Mae polareiddio'n dewis un plân o osgiliad ar ongl sgwâr i'r teithio; nid oes un gan don hydredol.`, R`Polarisation selects one plane of oscillation at right angles to the travel; a longitudinal wave doesn't have one.`])
    ] }
  ] },

  // ======================= 2.5 WAVE PROPERTIES =======================
  "p-waveprop": { parts: [
    { t: ["Diffreithiant ac arosodiad", "Diffraction and superposition"], steps: [
      T(["Diffreithiant", "Diffraction"], [R`**Diffreithiant** yw ton yn **lledaenu** wrth fynd drwy fwlch neu heibio ymyl. Mae'r effaith ar ei mwyaf pan fydd lled y bwlch **tua'r un maint â'r donfedd**. Mae bwlch llawer lletach na'r donfedd yn rhoi bron dim lledaenu.

Dyna pam rydych chi'n clywed sgwrs o gwmpas cornel (tonfedd sain $\approx 1$ m, tebyg i ddrws) ond nid yn ei gweld (tonfedd golau $\approx 500$ nm).`, R`**Diffraction** is a wave **spreading out** as it passes through a gap or round an edge. The effect is greatest when the gap width is **about the same size as the wavelength**. A gap much wider than the wavelength gives almost no spreading.

That's why you hear a conversation round a corner (sound wavelength $\approx 1$ m, similar to a doorway) but don't see it (light wavelength $\approx 500$ nm).`]),
      T(["Egwyddor arosodiad", "The principle of superposition"], [R`Pan fydd dwy don yn cwrdd, **y dadleoliad cydeffaith yw swm (fector) y dadleoliadau unigol**.

- **Ymyriant adeiladol**: brig yn cwrdd â brig (mewn gwedd) → osgled mwy.
- **Ymyriant dinistriol**: brig yn cwrdd â chafn (gwrthwedd) → osgled llai (sero os yw'r osgledau'n hafal).

I gael patrwm **sefydlog** y gellir ei weld, rhaid i'r ffynonellau fod yn **gydlynol**: gwahaniaeth gwedd cyson (felly yr un amledd).`, R`When two waves meet, **the resultant displacement is the (vector) sum of the individual displacements**.

- **Constructive interference**: crest meets crest (in phase) → bigger amplitude.
- **Destructive interference**: crest meets trough (antiphase) → smaller amplitude (zero if the amplitudes are equal).

To get a **steady** pattern you can see, the sources must be **coherent**: a constant phase difference (so the same frequency).`], { g: GR("p-waveprop") }),
      T(["Gwahaniaeth llwybr", "Path difference"], [R`Ar gyfer dwy ffynhonnell **mewn gwedd**:
- **Mwyafswm** (adeiladol) pan fo'r gwahaniaeth llwybr $= n\lambda$ ($0, \lambda, 2\lambda, \dots$)
- **Lleiafswm** (dinistriol) pan fo'r gwahaniaeth llwybr $= (n + \tfrac{1}{2})\lambda$ ($\tfrac{1}{2}\lambda, \tfrac{3}{2}\lambda, \dots$)`, R`For two sources **in phase**:
- **Maximum** (constructive) when the path difference $= n\lambda$ ($0, \lambda, 2\lambda, \dots$)
- **Minimum** (destructive) when the path difference $= (n + \tfrac{1}{2})\lambda$ ($\tfrac{1}{2}\lambda, \tfrac{3}{2}\lambda, \dots$)`]),
      MC([R`Mae dau seinydd mewn gwedd yn allyrru sain $\lambda = 0.40$ m. Mae pwynt P $3.0$ m o un a $3.6$ m o'r llall. Beth sy'n digwydd yn P?`, R`Two loudspeakers in phase emit sound with $\lambda = 0.40$ m. Point P is $3.0$ m from one and $3.6$ m from the other. What happens at P?`], [["Lleiafswm: gwahaniaeth llwybr $= 1.5\\lambda$", "Minimum: path difference $= 1.5\\lambda$"], ["Mwyafswm: gwahaniaeth llwybr $= 1.5\\lambda$", "Maximum: path difference $= 1.5\\lambda$"], ["Mwyafswm: gwahaniaeth llwybr $= 0.6$ m", "Maximum: path difference $= 0.6$ m"]], [R`$\dfrac{0.6}{0.40} = 1.5$: hanner tonfedd ychwanegol, felly ymyriant dinistriol.`, R`$\dfrac{0.6}{0.40} = 1.5$: an extra half wavelength, so destructive interference.`])
    ] },
    { t: ["Holltau Young", "Young's double slit"], steps: [
      T(["Yr arbrawf", "The experiment"], [R`Mae golau laser (cydlynol, monocromatig) yn disgleirio ar ddau holt cul, agos at ei gilydd. Mae pob holt yn diffreithio'r golau, ac mae'r ddwy don yn gorgyffwrdd ac yn ymyrryd. Ar sgrin bell, mae **ymylon** golau a thywyll bob yn ail, wedi'u gwahanu'n gyfartal.

Hanesyddol: dangosodd yr arbrawf hwn (Young, 1801) fod golau'n ymddwyn fel **ton**.`, R`Laser light (coherent, monochromatic) shines on two narrow slits close together. Each slit diffracts the light, and the two waves overlap and interfere. On a distant screen, there are alternate bright and dark **fringes**, equally spaced.

Historically: this experiment (Young, 1801) showed that light behaves as a **wave**.`]),
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`$$\lambda = \dfrac{ay}{D}$$

Mae'r hafaliad hwn yn gweithio pan fo $D \gg a$. I leihau'r ansicrwydd, mesurwch ar draws **sawl** ymyl (e.e. $10$ bwlch) a rhannwch.

- $a$ llai → ymylon **ymhellach** ar wahân.
- $\lambda$ hirach (coch yn lle glas) → ymylon **ymhellach** ar wahân.`, R`$$\lambda = \dfrac{ay}{D}$$

This equation works when $D \gg a$. To reduce the uncertainty, measure across **several** fringes (e.g. $10$ spacings) and divide.

- Smaller $a$ → fringes **further** apart.
- Longer $\lambda$ (red instead of blue) → fringes **further** apart.`],
        { sym: [[R`$a$`, "gwahaniad yr holltau", "slit separation", "m"], [R`$y$`, "bwlch rhwng ymylon", "fringe spacing", "m"], [R`$D$`, "pellter holltau–sgrin", "slit–screen distance", "m"], [R`$\lambda$`, "tonfedd", "wavelength", "m"]] }),
      EX([R`Mae $10$ bwlch ymyl yn mesur $24$ mm ar sgrin $2.5$ m o holltau $0.50$ mm ar wahân. Cyfrifwch donfedd y golau.`, R`$10$ fringe spacings measure $24$ mm on a screen $2.5$ m from slits $0.50$ mm apart. Calculate the wavelength of the light.`],
        [[R`$y = \dfrac{24}{10} = 2.4$ mm $= 2.4 \times 10^{-3}$ m`, R`$\lambda = \dfrac{ay}{D} = \dfrac{0.50 \times 10^{-3} \times 2.4 \times 10^{-3}}{2.5}$`, [R`$\lambda = 4.8 \times 10^{-7}$ m $= 480$ nm (glas)`, R`$\lambda = 4.8 \times 10^{-7}$ m $= 480$ nm (blue)`]], [R`$y = \dfrac{24}{10} = 2.4$ mm $= 2.4 \times 10^{-3}$ m`, R`$\lambda = \dfrac{ay}{D} = \dfrac{0.50 \times 10^{-3} \times 2.4 \times 10^{-3}}{2.5}$`, R`$\lambda = 4.8 \times 10^{-7}$ m $= 480$ nm (blue)`]]),
      MC([R`Mae'r sgrin yn cael ei symud ddwywaith mor bell o'r holltau. Beth sy'n digwydd i'r bwlch rhwng ymylon?`, R`The screen is moved twice as far from the slits. What happens to the fringe spacing?`], [["Mae'n dyblu", "It doubles"], ["Mae'n haneru", "It halves"], ["Dim newid", "No change"]], [R`$y = \dfrac{\lambda D}{a}$, felly $y \propto D$.`, R`$y = \dfrac{\lambda D}{a}$, so $y \propto D$.`])
    ] },
    { t: ["Gratin diffreithiant", "The diffraction grating"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae gan **gratin diffreithiant** gannoedd o holltau fesul milimetr. Mae'r mwyafsymiau'n **llawer mwy disglair a miniog** nag ar gyfer dau holt, ac ar onglau mawr, felly mae mesur yn llawer mwy manwl gywir.

$$d\sin\theta = n\lambda$$

lle $d$ yw'r bwlch rhwng llinellau. Os oes $N$ llinell fesul metr, $d = \dfrac{1}{N}$. (Gofalwch: mae "$600$ llinell fesul mm" yn golygu $N = 6.0 \times 10^5$ m$^{-1}$.)`, R`A **diffraction grating** has hundreds of slits per millimetre. The maxima are **much brighter and sharper** than for two slits, and at large angles, so measurement is much more precise.

$$d\sin\theta = n\lambda$$

where $d$ is the line spacing. If there are $N$ lines per metre, $d = \dfrac{1}{N}$. (Careful: "$600$ lines per mm" means $N = 6.0 \times 10^5$ m$^{-1}$.)`],
        { sym: [[R`$d$`, "bwlch rhwng llinellau", "line spacing", "m"], [R`$\theta$`, "ongl i'r mwyafswm", "angle to the maximum", "°"], [R`$n$`, "trefn (0, 1, 2…)", "order (0, 1, 2…)", "—"]] }),
      EX([R`Mae gratin â $500$ llinell fesul mm yn cael ei oleuo â golau $600$ nm. (a) Ar ba ongl mae'r mwyafswm trefn gyntaf? (b) Beth yw'r drefn uchaf sy'n weladwy?`, R`A grating with $500$ lines per mm is lit with $600$ nm light. (a) At what angle is the first-order maximum? (b) What is the highest order visible?`],
        [[R`$d = \dfrac{1}{500 \times 10^3} = 2.0 \times 10^{-6}$ m`, R`(a) $\sin\theta = \dfrac{\lambda}{d} = \dfrac{600 \times 10^{-9}}{2.0 \times 10^{-6}} = 0.30$, $\theta = 17.5°$`, R`(b) $\sin\theta \le 1$: $n \le \dfrac{d}{\lambda} = 3.3$, felly $n = 3$ yw'r uchaf`], [R`$d = \dfrac{1}{500 \times 10^3} = 2.0 \times 10^{-6}$ m`, R`(a) $\sin\theta = \dfrac{\lambda}{d} = \dfrac{600 \times 10^{-9}}{2.0 \times 10^{-6}} = 0.30$, $\theta = 17.5°$`, R`(b) $\sin\theta \le 1$: $n \le \dfrac{d}{\lambda} = 3.3$, so $n = 3$ is the highest`]]),
      MC([R`Mae golau gwyn yn mynd drwy gratin. Ym mhob trefn, pa liw sy'n cael ei wyro fwyaf?`, R`White light passes through a grating. In each order, which colour is deviated most?`], [["Coch (y donfedd hiraf)", "Red (the longest wavelength)"], ["Fioled", "Violet"], ["Maent i gyd yr un fath", "They are all the same"]], [R`$\sin\theta = \dfrac{n\lambda}{d}$: $\lambda$ mwy → $\theta$ mwy. (Y gwrthwyneb i brism.)`, R`$\sin\theta = \dfrac{n\lambda}{d}$: bigger $\lambda$ → bigger $\theta$. (The opposite of a prism.)`])
    ] },
    { t: ["Tonnau sefydlog", "Stationary waves"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae **ton sefydlog** yn ffurfio pan fydd dwy don â'r **un amledd ac osgled** yn teithio mewn **cyfeiriadau dirgroes** ac yn arosod, e.e. ton ar linyn yn adlewyrchu o'r pen.

- **Nodau**: pwyntiau â dadleoliad sero bob amser.
- **Antinodau**: pwyntiau ag osgled mwyaf.
- Pellter nod–nod (neu antinod–antinod) $= \tfrac{\lambda}{2}$; nod–antinod $= \tfrac{\lambda}{4}$.

**Yn wahanol i don gynyddol:** nid yw'n trosglwyddo egni; mae'r osgled yn amrywio o bwynt i bwynt; mae pob pwynt rhwng dau nod cyfagos **mewn gwedd**.`, R`A **stationary wave** forms when two waves with the **same frequency and amplitude** travel in **opposite directions** and superpose, e.g. a wave on a string reflecting from the end.

- **Nodes**: points with zero displacement at all times.
- **Antinodes**: points with maximum amplitude.
- Node–node (or antinode–antinode) distance $= \tfrac{\lambda}{2}$; node–antinode $= \tfrac{\lambda}{4}$.

**Unlike a progressive wave:** it transfers no energy; the amplitude varies from point to point; all points between two adjacent nodes are **in phase**.`]),
      T(["Llinynnau a harmonigau", "Strings and harmonics"], [R`Ar linyn â hyd $L$ wedi'i sefydlogi ar y ddau ben, rhaid cael **nod ar bob pen**. Felly rhaid i nifer cyfan o hanner tonfeddi ffitio:

$$L = n\dfrac{\lambda}{2} \qquad f_n = \dfrac{nc}{2L}$$

Yr **harmonig cyntaf** (sylfaenol) yw $n = 1$: un ddolen, $\lambda = 2L$.`, R`On a string of length $L$ fixed at both ends, there must be a **node at each end**. So a whole number of half wavelengths must fit:

$$L = n\dfrac{\lambda}{2} \qquad f_n = \dfrac{nc}{2L}$$

The **first harmonic** (fundamental) is $n = 1$: one loop, $\lambda = 2L$.`],
        { g: { x: [0, 4], y: [-1.6, 1.6], xt: 1, yt: 1, fns: [{ f: (x) => Math.sin(Math.PI * x / 2) }, { f: (x) => -Math.sin(Math.PI * x / 2), dash: 1 }], txt: [[0, -0.35, "N", 1], [2, -0.35, "N", 1], [4, -0.35, "N", 1], [1, 1.3, "A", 2], [3, 1.3, "A", 2]], cap: [R`Ail harmonig: $L = \lambda$; tri nod (N) a dau antinod (A).`, R`Second harmonic: $L = \lambda$; three nodes (N) and two antinodes (A).`] } }),
      EX([R`Mae llinyn gitâr $0.65$ m o hyd yn dirgrynu yn ei harmonig cyntaf ar $196$ Hz. Cyfrifwch (a) buanedd y tonnau ar y llinyn a (b) amledd y trydydd harmonig.`, R`A $0.65$ m guitar string vibrates in its first harmonic at $196$ Hz. Calculate (a) the speed of waves on the string and (b) the frequency of the third harmonic.`],
        [[R`(a) $\lambda = 2L = 1.30$ m; $c = f\lambda = 196 \times 1.30 = 255$ m s$^{-1}$`, R`(b) $f_3 = 3f_1 = 3 \times 196 = 588$ Hz`], [R`(a) $\lambda = 2L = 1.30$ m; $c = f\lambda = 196 \times 1.30 = 255$ m s$^{-1}$`, R`(b) $f_3 = 3f_1 = 3 \times 196 = 588$ Hz`]]),
      MC([R`Mae synhwyrydd microdon yn symud rhwng trosglwyddydd a phlât metel. Mae'r lleiafsymiau $1.4$ cm ar wahân. Beth yw'r donfedd?`, R`A microwave detector moves between a transmitter and a metal plate. The minima are $1.4$ cm apart. What is the wavelength?`], [["$2.8$ cm", "$2.8$ cm"], ["$1.4$ cm", "$1.4$ cm"], ["$0.7$ cm", "$0.7$ cm"]], [R`Lleiafsymiau = nodau, ac mae nodau $\tfrac{\lambda}{2}$ ar wahân: $\lambda = 2 \times 1.4 = 2.8$ cm.`, R`Minima = nodes, and nodes are $\tfrac{\lambda}{2}$ apart: $\lambda = 2 \times 1.4 = 2.8$ cm.`])
    ] }
  ] },

  // ======================= 2.6 REFRACTION OF LIGHT =======================
  "p-refract": { parts: [
    { t: ["Plygiant a deddf Snell", "Refraction and Snell's law"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae golau'n **plygu** pan fydd yn croesi ffin rhwng dau ddefnydd oherwydd bod ei **fuanedd yn newid**. Mae'r **indecs plygiant** yn dweud faint yn arafach yw golau yn y defnydd:

$$n = \dfrac{c}{v}$$

Mae $n$ bob amser $\ge 1$ ($n_{\text{gwactod}} = 1$, aer $\approx 1.00$, dŵr $1.33$, gwydr $\approx 1.5$, diemwnt $2.42$).

- I mewn i ddefnydd ag $n$ **mwy** (arafach): plygu **tuag at** y normal.
- I mewn i ddefnydd ag $n$ **llai** (cyflymach): plygu **oddi wrth** y normal.`, R`Light **bends** when it crosses a boundary between two materials because its **speed changes**. The **refractive index** tells you how much slower light is in the material:

$$n = \dfrac{c}{v}$$

$n$ is always $\ge 1$ ($n_{\text{vacuum}} = 1$, air $\approx 1.00$, water $1.33$, glass $\approx 1.5$, diamond $2.42$).

- Into a material with **larger** $n$ (slower): bends **towards** the normal.
- Into a material with **smaller** $n$ (faster): bends **away from** the normal.`]),
      T(["Deddf Snell", "Snell's law"], [R`$$n_1\sin\theta_1 = n_2\sin\theta_2$$

Mae'r onglau'n cael eu mesur **o'r normal**, nid o'r arwyneb. Mae'r amledd yn aros yr un fath, felly mae'r donfedd yn y defnydd yn $\lambda = \dfrac{\lambda_0}{n}$.`, R`$$n_1\sin\theta_1 = n_2\sin\theta_2$$

The angles are measured **from the normal**, not from the surface. The frequency stays the same, so the wavelength in the material is $\lambda = \dfrac{\lambda_0}{n}$.`],
        { g: { x: [-3, 3], y: [-2.5, 2.5], equal: 1, axes: 0, polys: [[[[-3, 0], [3, 0], [3, -2.5], [-3, -2.5]], 2, 0.18]], lines: [[0, 2.5, 0, -2.5, 3, "dash"], AR(-1.6, 2.2, 0, 0, 0), AR(0, 0, 0.95, -2.2, 0)], txt: [[-0.45, 0.85, "θ₁", 0], [0.32, -0.85, "θ₂", 0], [-2.4, 0.3, ["aer, n₁", "air, n₁"], 3, "start"], [-2.4, -0.4, ["gwydr, n₂", "glass, n₂"], 2, "start"], [0.15, 2.3, "normal", 3, "start"]], cap: [R`I mewn i'r gwydr, mae'r golau'n arafu ac yn plygu tuag at y normal.`, R`Into the glass, the light slows down and bends towards the normal.`] } }),
      EX([R`Mae golau'n mynd o ddŵr ($n = 1.33$) i wydr ($n = 1.52$) ag ongl drawiad o $50°$. Cyfrifwch yr ongl plygiant a buanedd golau yn y gwydr.`, R`Light goes from water ($n = 1.33$) into glass ($n = 1.52$) at an angle of incidence of $50°$. Calculate the angle of refraction and the speed of light in the glass.`],
        [[R`$1.33\sin 50° = 1.52\sin\theta_2$`, R`$\sin\theta_2 = \dfrac{1.33 \times 0.766}{1.52} = 0.670$, $\theta_2 = 42.1°$`, R`$v = \dfrac{c}{n} = \dfrac{3.00 \times 10^8}{1.52} = 1.97 \times 10^8$ m s$^{-1}$`], [R`$1.33\sin 50° = 1.52\sin\theta_2$`, R`$\sin\theta_2 = \dfrac{1.33 \times 0.766}{1.52} = 0.670$, $\theta_2 = 42.1°$`, R`$v = \dfrac{c}{n} = \dfrac{3.00 \times 10^8}{1.52} = 1.97 \times 10^8$ m s$^{-1}$`]]),
      MC([R`Mae pelydryn yn mynd i mewn i floc gwydr ar hyd y normal ($0°$). Beth sy'n digwydd?`, R`A ray enters a glass block along the normal ($0°$). What happens?`], [["Mae'n arafu ond nid yw'n newid cyfeiriad", "It slows down but doesn't change direction"], ["Mae'n plygu tuag at y normal", "It bends towards the normal"], ["Mae'n cael ei adlewyrchu'n llwyr", "It is totally reflected"]], [R`$\sin 0° = 0$, felly $\theta_2 = 0$. Mae'r buanedd yn dal i newid.`, R`$\sin 0° = 0$, so $\theta_2 = 0$. The speed still changes.`])
    ] },
    { t: ["Adlewyrchiad mewnol cyflawn", "Total internal reflection"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Pan fydd golau'n mynd o ddefnydd ag $n$ **uwch** i un ag $n$ **is**, mae'n plygu oddi wrth y normal. Wrth i'r ongl drawiad gynyddu, mae'r pelydryn wedi'i blygu'n dod yn nes at yr arwyneb. Ar yr **ongl gritigol** $C$, mae'r ongl plygiant yn $90°$. Uwchlaw $C$, nid oes plygiant o gwbl: mae'r golau i gyd yn cael ei adlewyrchu. Dyna **adlewyrchiad mewnol cyflawn (TIR)**.

Dau amod:
1. golau'n mynd o $n$ **uwch** i $n$ **is**;
2. ongl drawiad **yn fwy na'r** ongl gritigol.`, R`When light goes from a material with **higher** $n$ into one with **lower** $n$, it bends away from the normal. As the angle of incidence increases, the refracted ray gets closer to the surface. At the **critical angle** $C$, the angle of refraction is $90°$. Above $C$, there is no refraction at all: all the light is reflected. That is **total internal reflection (TIR)**.

Two conditions:
1. light going from **higher** $n$ to **lower** $n$;
2. angle of incidence **greater than** the critical angle.`]),
      T(["Y berthynas fathemategol", "The mathematical relationship"], [R`Rhowch $\theta_2 = 90°$ yn neddf Snell:

$$\sin C = \dfrac{n_2}{n_1}$$

Ar gyfer ffin ag aer ($n_2 = 1$): $\sin C = \dfrac{1}{n}$. Indecs mwy → ongl gritigol **llai** (dyna pam mae diemwnt yn disgleirio).`, R`Put $\theta_2 = 90°$ into Snell's law:

$$\sin C = \dfrac{n_2}{n_1}$$

For a boundary with air ($n_2 = 1$): $\sin C = \dfrac{1}{n}$. Bigger index → **smaller** critical angle (that's why diamonds sparkle).`]),
      EX([R`Cyfrifwch yr ongl gritigol ar gyfer golau'n mynd o wydr ($n = 1.50$) i ddŵr ($n = 1.33$). A yw pelydryn ar $65°$ yn cael ei adlewyrchu'n fewnol yn gyflawn?`, R`Calculate the critical angle for light going from glass ($n = 1.50$) into water ($n = 1.33$). Is a ray at $65°$ totally internally reflected?`],
        [[R`$\sin C = \dfrac{1.33}{1.50} = 0.887$`, R`$C = 62.5°$`, R`$65° > 62.5°$, felly ydy: adlewyrchiad mewnol cyflawn`], [R`$\sin C = \dfrac{1.33}{1.50} = 0.887$`, R`$C = 62.5°$`, R`$65° > 62.5°$, so yes: total internal reflection`]]),
      MC([R`A all adlewyrchiad mewnol cyflawn ddigwydd pan fydd golau'n mynd o aer i ddŵr?`, R`Can total internal reflection happen when light goes from air into water?`], [["Na: rhaid i'r golau fynd o $n$ uwch i $n$ is", "No: the light must go from higher $n$ to lower $n$"], ["Gall, ar onglau mawr", "Yes, at large angles"], ["Gall, bob amser", "Yes, always"]], [R`O aer i ddŵr, mae'r golau'n plygu **tuag at** y normal, felly ni all byth gyrraedd $90°$.`, R`From air to water, the light bends **towards** the normal, so it can never reach $90°$.`])
    ] },
    { t: ["Ffibrau optegol", "Optical fibres"], steps: [
      T(["Sut maen nhw'n gweithio", "How they work"], [R`Mae gan ffibr optegol **graidd** gwydr tenau ag indecs uchel, wedi'i amgylchynu gan **gladin** ag indecs ychydig yn is. Mae'r golau'n taro ffin y craidd a'r cladin ar onglau **mwy na'r ongl gritigol**, felly mae'n cael ei adlewyrchu'n fewnol yn gyflawn dro ar ôl tro ar hyd y ffibr.

Mae'r cladin yn:
- gwneud TIR yn bosibl (mae angen $n_{\text{craidd}} > n_{\text{cladin}}$);
- amddiffyn y craidd rhag crafiadau;
- atal golau rhag croesi o un ffibr i'r llall.`, R`An optical fibre has a thin glass **core** with a high index, surrounded by **cladding** with a slightly lower index. The light hits the core–cladding boundary at angles **greater than the critical angle**, so it is totally internally reflected again and again along the fibre.

The cladding:
- makes TIR possible (needs $n_{\text{core}} > n_{\text{cladding}}$);
- protects the core from scratches;
- stops light crossing from one fibre to another.`]),
      T(["Gwasgariad amlfoddol", "Multipath (multimode) dispersion"], [R`Mewn ffibr **amlfodd** (craidd llydan), mae rhai pelydrau'n mynd yn syth ar hyd yr echelin, tra bo eraill yn igam-ogamu ar onglau mawr ac yn teithio'n **bellach**. Mae curiad byr o olau'n **lledaenu** wrth iddo deithio. Os yw'r curiadau'n gorgyffwrdd, mae'r signal yn cael ei golli.

Ffyrdd o'i leihau:
- **ffibr unfodd**: craidd tenau iawn (ychydig o ficrometrau), felly dim ond un llwybr sydd;
- cladin ag indecs **ychydig yn unig** yn is na'r craidd: mae $C$ yn fawr, felly dim ond pelydrau bron yn baralel i'r echelin sy'n cael eu cario;
- anfon curiadau ymhellach ar wahân (cyfradd ddata is).`, R`In a **multimode** fibre (wide core), some rays go straight along the axis, while others zigzag at large angles and travel **further**. A short pulse of light **spreads out** as it travels. If pulses overlap, the signal is lost.

Ways to reduce it:
- **single-mode fibre**: a very thin core (a few micrometres), so there is only one path;
- cladding with an index only **slightly** lower than the core: $C$ is large, so only rays nearly parallel to the axis are carried;
- send pulses further apart (lower data rate).`]),
      EX([R`Mae gan ffibr amlfodd $2.0$ km o hyd graidd $n_1 = 1.50$ a chladin $n_2 = 1.48$. Cyfrifwch yr amser ar gyfer y llwybr syth, a'r gwahaniaeth amser rhyngddo a'r llwybr hiraf (sy'n taro'r ffin ar yr ongl gritigol).`, R`A $2.0$ km multimode fibre has core $n_1 = 1.50$ and cladding $n_2 = 1.48$. Calculate the time for the straight path, and the time difference between it and the longest path (which hits the boundary at the critical angle).`],
        [[R`$v = \dfrac{c}{n_1} = 2.00 \times 10^8$ m s$^{-1}$; $t_{\text{syth}} = \dfrac{2000}{2.00 \times 10^8} = 1.00 \times 10^{-5}$ s`, R`Llwybr hiraf: hyd $= \dfrac{L}{\sin C} = L\dfrac{n_1}{n_2} = 2000 \times \dfrac{1.50}{1.48} = 2027$ m`, R`$t_{\text{hir}} = \dfrac{2027}{2.00 \times 10^8} = 1.0135 \times 10^{-5}$ s; $\Delta t = 1.4 \times 10^{-7}$ s ($140$ ns)`], [R`$v = \dfrac{c}{n_1} = 2.00 \times 10^8$ m s$^{-1}$; $t_{\text{straight}} = \dfrac{2000}{2.00 \times 10^8} = 1.00 \times 10^{-5}$ s`, R`Longest path: length $= \dfrac{L}{\sin C} = L\dfrac{n_1}{n_2} = 2000 \times \dfrac{1.50}{1.48} = 2027$ m`, R`$t_{\text{long}} = \dfrac{2027}{2.00 \times 10^8} = 1.0135 \times 10^{-5}$ s; $\Delta t = 1.4 \times 10^{-7}$ s ($140$ ns)`]]),
      MC([R`Pam mae ffibrau unfodd yn well ar gyfer cyfathrebu dros bellteroedd hir?`, R`Why are single-mode fibres better for long-distance communication?`], [["Dim ond un llwybr sydd, felly dim gwasgariad amlfoddol", "There is only one path, so no multipath dispersion"], ["Mae golau'n teithio'n gyflymach ynddynt", "Light travels faster in them"], ["Maent yn rhatach", "They are cheaper"]], [R`Heb wasgariad, gall y curiadau fod yn agosach at ei gilydd: cyfradd ddata uwch dros bellteroedd hir.`, R`Without dispersion, pulses can be closer together: a higher data rate over long distances.`])
    ] }
  ] },

  // ======================= 2.7 PHOTONS =======================
  "p-photons": { parts: [
    { t: ["Yr effaith ffotodrydanol", "The photoelectric effect"], steps: [
      T(["Yr arsylwadau", "The observations"], [R`Pan fydd golau uwchfioled yn disgleirio ar fetel glân, mae electronau'n cael eu hallyrru (**ffotoelectronau**). Mae'r arbrofion yn dangos:
1. Mae **amledd trothwy** $f_0$: islaw iddo, **dim** electronau, waeth pa mor ddisglair yw'r golau.
2. Mae egni cinetig **mwyaf** yr electronau'n dibynnu ar yr **amledd**, nid ar yr arddwysedd.
3. Mae golau mwy disglair yn rhoi **mwy** o electronau (cerrynt mwy), nid rhai cyflymach.
4. Mae'r allyriad yn **syth**: dim oedi.

Ni all model **ton** esbonio hyn: byddai golau disglair o unrhyw amledd yn rhoi digon o egni ar ôl ychydig.`, R`When ultraviolet light shines on a clean metal, electrons are emitted (**photoelectrons**). The experiments show:
1. There is a **threshold frequency** $f_0$: below it, **no** electrons, however bright the light.
2. The **maximum** kinetic energy of the electrons depends on the **frequency**, not the intensity.
3. Brighter light gives **more** electrons (a bigger current), not faster ones.
4. The emission is **instant**: no delay.

A **wave** model can't explain this: bright light of any frequency would give enough energy after a while.`]),
      T(["Y model ffoton", "The photon model"], [R`Mae Einstein yn esbonio'r cyfan: mae golau'n dod mewn pecynnau, **ffotonau**, pob un ag egni

$$E = hf = \dfrac{hc}{\lambda}$$

Mae **un ffoton** yn rhoi **ei holl egni** i **un electron**. Mae angen o leiaf y **ffwythiant gwaith** $\phi$ i ryddhau'r electron o'r arwyneb; mae'r gweddill yn egni cinetig:

$$E_{k\max} = hf - \phi$$

Trothwy: $hf_0 = \phi$. Mae golau mwy disglair = mwy o ffotonau, felly mwy o electronau.`, R`Einstein explains it all: light comes in packets, **photons**, each with energy

$$E = hf = \dfrac{hc}{\lambda}$$

**One photon** gives **all its energy** to **one electron**. At least the **work function** $\phi$ is needed to free the electron from the surface; the rest is kinetic energy:

$$E_{k\max} = hf - \phi$$

Threshold: $hf_0 = \phi$. Brighter light = more photons, so more electrons.`],
        { sym: [[R`$h$`, "cysonyn Planck", "Planck constant", R`$6.63 \times 10^{-34}$ J s`], [R`$f$`, "amledd y golau", "frequency of the light", "Hz"], [R`$\phi$`, "ffwythiant gwaith", "work function", ["J (neu eV)", "J (or eV)"]], [R`$E_{k\max}$`, "egni cinetig mwyaf yr electronau", "maximum kinetic energy of the electrons", "J"]] }),
      EX([R`Mae golau $250$ nm yn disgleirio ar fetel â ffwythiant gwaith $3.2$ eV. Cyfrifwch egni cinetig mwyaf y ffotoelectronau mewn eV a'r potensial atal.`, R`$250$ nm light shines on a metal with work function $3.2$ eV. Calculate the maximum kinetic energy of the photoelectrons in eV and the stopping potential.`],
        [[R`Egni ffoton: $E = \dfrac{hc}{\lambda} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{250 \times 10^{-9}} = 7.96 \times 10^{-19}$ J`, R`Mewn eV: $\dfrac{7.96 \times 10^{-19}}{1.60 \times 10^{-19}} = 4.97$ eV`, R`$E_{k\max} = 4.97 - 3.2 = 1.77$ eV`, R`Potensial atal: $eV_s = E_{k\max}$, felly $V_s = 1.77$ V`], [R`Photon energy: $E = \dfrac{hc}{\lambda} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{250 \times 10^{-9}} = 7.96 \times 10^{-19}$ J`, R`In eV: $\dfrac{7.96 \times 10^{-19}}{1.60 \times 10^{-19}} = 4.97$ eV`, R`$E_{k\max} = 4.97 - 3.2 = 1.77$ eV`, R`Stopping potential: $eV_s = E_{k\max}$, so $V_s = 1.77$ V`]]),
      T(["Graff $E_{k\max}$–$f$", "The $E_{k\max}$–$f$ graph"], [R`Mae $E_{k\max} = hf - \phi$ ar ffurf $y = mx + c$:
- **graddiant** $= h$ (yr un fath i bob metel);
- **rhyngdoriad-$f$** $= f_0$ (amledd trothwy);
- **rhyngdoriad-$y$** $= -\phi$.

Ar gyfer metelau gwahanol: llinellau **paralel** â rhyngdoriadau gwahanol.`, R`$E_{k\max} = hf - \phi$ has the form $y = mx + c$:
- **gradient** $= h$ (the same for every metal);
- **$f$-intercept** $= f_0$ (threshold frequency);
- **$y$-intercept** $= -\phi$.

For different metals: **parallel** lines with different intercepts.`],
        { g: { x: [0, 12], y: [-4, 6], xt: 2, yt: 2, fns: [{ f: (f) => 0.8 * f - 3.2, from: 4 }, { f: (f) => 0.8 * f - 3.2, to: 4, dash: 1 }], txt: [[4, 0.7, "f₀", 1], [0.8, -3.6, "−φ", 2, "start"], [11.3, -0.6, "f", 3], [0.6, 5.6, ["Ek max", "Ek max"], 3, "start"]], cap: [R`Graddiant $= h$; rhyngdoriad ar yr echelin $f$ $= f_0$.`, R`Gradient $= h$; intercept on the $f$-axis $= f_0$.`] } }),
      MC([R`Mae arddwysedd golau uwchfioled ar fetel yn dyblu. Beth sy'n digwydd?`, R`The intensity of ultraviolet light on a metal doubles. What happens?`], [["Mae nifer y ffotoelectronau'n dyblu; nid yw $E_{k\\max}$ yn newid", "The number of photoelectrons doubles; $E_{k\\max}$ doesn't change"], ["Mae $E_{k\\max}$ yn dyblu", "$E_{k\\max}$ doubles"], ["Mae'r ffwythiant gwaith yn haneru", "The work function halves"]], [R`Mwy o ffotonau o'r **un** egni: mwy o electronau, yr un egni mwyaf.`, R`More photons of the **same** energy: more electrons, same maximum energy.`])
    ] },
    { t: ["Lefelau egni a sbectra llinell", "Energy levels and line spectra"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Dim ond **lefelau egni penodol** (arwahanol) all electronau mewn atom eu cael. Mae'r lefelau'n negatif: $0$ eV yw'r electron yn rhydd (**ïoneiddio**). Y lefel isaf yw'r **cyflwr sylfaenol**.

- **Cyffroi**: mae electron yn neidio i fyny drwy amsugno union egni'r bwlch (gan ffoton neu wrthdrawiad ag electron).
- **Dad-gyffroi**: mae'n disgyn yn ôl ac yn allyrru ffoton ag union egni'r bwlch:

$$hf = E_1 - E_2$$`, R`Electrons in an atom can only have **specific (discrete) energy levels**. The levels are negative: $0$ eV is the electron being free (**ionisation**). The lowest level is the **ground state**.

- **Excitation**: an electron jumps up by absorbing exactly the gap energy (from a photon or a collision with an electron).
- **De-excitation**: it drops back and emits a photon with exactly the gap energy:

$$hf = E_1 - E_2$$`],
        { g: { x: [0, 10], y: [-14.5, 1], axes: 0, lines: [[1, -13.6, 7, -13.6, 9, "thick"], [1, -3.4, 7, -3.4, 9, "thick"], [1, -1.51, 7, -1.51, 9, "thick"], [1, 0, 7, 0, 3, "dash"], AR(3, -3.4, 3, -13.3, 1), AR(5, -1.51, 5, -3.1, 2)], txt: [[7.3, -13.6, "−13.6 eV", 9, "start"], [7.3, -3.4, "−3.4 eV", 9, "start"], [7.3, -1.51, "−1.51 eV", 9, "start"], [7.3, 0.2, ["0 (ïoneiddio)", "0 (ionised)"], 3, "start"], [2.6, -8.5, "10.2 eV", 1, "end"], [5.3, -2.3, "1.89 eV", 2, "start"]], cap: [R`Lefelau egni hydrogen: mae pob disgyniad yn rhoi ffoton ag egni penodol, felly llinell benodol.`, R`Hydrogen energy levels: each drop gives a photon with a particular energy, so a particular line.`] } }),
      T(["Sbectra llinell", "Line spectra"], [R`- **Sbectrwm allyrru**: llinellau lliw llachar ar gefndir tywyll, o nwy poeth. Mae pob llinell yn un disgyniad.
- **Sbectrwm amsugno**: llinellau tywyll mewn sbectrwm di-dor, pan fydd golau gwyn yn mynd drwy nwy oerach. Mae'r atomau'n amsugno'r un egnïon ag y byddent yn eu hallyrru, felly mae'r llinellau ar yr **un tonfeddi**.

Mae gan bob elfen ei "hôl bys" o linellau: dyna sut rydym yn gwybod beth sydd yn y sêr.`, R`- **Emission spectrum**: bright coloured lines on a dark background, from a hot gas. Each line is one drop.
- **Absorption spectrum**: dark lines in a continuous spectrum, when white light passes through a cooler gas. The atoms absorb the same energies they would emit, so the lines are at the **same wavelengths**.

Each element has its own "fingerprint" of lines: that's how we know what's in the stars.`]),
      EX([R`Mae electron mewn hydrogen yn disgyn o $-1.51$ eV i $-3.40$ eV. Cyfrifwch donfedd y ffoton. Ym mha ran o'r sbectrwm mae?`, R`An electron in hydrogen falls from $-1.51$ eV to $-3.40$ eV. Calculate the photon's wavelength. Which part of the spectrum is it in?`],
        [[R`$\Delta E = -1.51 - (-3.40) = 1.89$ eV $= 1.89 \times 1.60 \times 10^{-19} = 3.02 \times 10^{-19}$ J`, R`$\lambda = \dfrac{hc}{\Delta E} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{3.02 \times 10^{-19}}$`, R`$\lambda = 6.58 \times 10^{-7}$ m $= 658$ nm: golau gweladwy coch`], [R`$\Delta E = -1.51 - (-3.40) = 1.89$ eV $= 1.89 \times 1.60 \times 10^{-19} = 3.02 \times 10^{-19}$ J`, R`$\lambda = \dfrac{hc}{\Delta E} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{3.02 \times 10^{-19}}$`, R`$\lambda = 6.58 \times 10^{-7}$ m $= 658$ nm: red visible light`]]),
      MC([R`Mae atom hydrogen yn y lefel $n = 3$. Faint o donfeddi gwahanol all eu hallyrru wrth ddychwelyd i'r cyflwr sylfaenol?`, R`A hydrogen atom is in the $n = 3$ level. How many different wavelengths can it emit returning to the ground state?`], [["$3$", "$3$"], ["$2$", "$2$"], ["$1$", "$1$"]], [R`$3 \to 1$, $3 \to 2$, $2 \to 1$: tair llinell.`, R`$3 \to 1$, $3 \to 2$, $2 \to 1$: three lines.`])
    ] },
    { t: ["Deuoliaeth ton–gronyn", "Wave–particle duality"], steps: [
      T(["Deall y cysyniad", "Understanding the concept"], [R`Mae golau'n ymddwyn fel **ton** (diffreithiant, ymyriant) **ac** fel **gronynnau** (yr effaith ffotodrydanol). Awgrymodd de Broglie fod **gronynnau** hefyd yn ymddwyn fel tonnau, â thonfedd:

$$\lambda = \dfrac{h}{p} = \dfrac{h}{mv}$$

**Tystiolaeth:** mae electronau'n **diffreithio** drwy grisial (mae'r bylchau rhwng atomau tua'r un maint â thonfedd yr electronau), gan wneud cylchoedd ar sgrin, yn union fel golau.`, R`Light behaves as a **wave** (diffraction, interference) **and** as **particles** (the photoelectric effect). De Broglie suggested that **particles** also behave as waves, with wavelength:

$$\lambda = \dfrac{h}{p} = \dfrac{h}{mv}$$

**Evidence:** electrons **diffract** through a crystal (the spacing between atoms is about the same as the electrons' wavelength), making rings on a screen, just like light.`],
        { sym: [[R`$\lambda$`, "tonfedd de Broglie", "de Broglie wavelength", "m"], [R`$p$`, "momentwm", "momentum", R`kg m s$^{-1}$`], [R`$m$, $v$`, "màs a chyflymder", "mass and velocity", R`kg, m s$^{-1}$`]] }),
      EX([R`Mae electron yn cael ei gyflymu o orffwys drwy $150$ V. Cyfrifwch ei donfedd de Broglie ($m_e = 9.11 \times 10^{-31}$ kg).`, R`An electron is accelerated from rest through $150$ V. Calculate its de Broglie wavelength ($m_e = 9.11 \times 10^{-31}$ kg).`],
        [[R`$E_k = eV = 1.60 \times 10^{-19} \times 150 = 2.40 \times 10^{-17}$ J`, R`$p = \sqrt{2mE_k} = \sqrt{2 \times 9.11 \times 10^{-31} \times 2.40 \times 10^{-17}} = 6.61 \times 10^{-24}$ kg m s$^{-1}$`, R`$\lambda = \dfrac{h}{p} = \dfrac{6.63 \times 10^{-34}}{6.61 \times 10^{-24}} = 1.0 \times 10^{-10}$ m (tua maint atom)`], [R`$E_k = eV = 1.60 \times 10^{-19} \times 150 = 2.40 \times 10^{-17}$ J`, R`$p = \sqrt{2mE_k} = \sqrt{2 \times 9.11 \times 10^{-31} \times 2.40 \times 10^{-17}} = 6.61 \times 10^{-24}$ kg m s$^{-1}$`, R`$\lambda = \dfrac{h}{p} = \dfrac{6.63 \times 10^{-34}}{6.61 \times 10^{-24}} = 1.0 \times 10^{-10}$ m (about the size of an atom)`]]),
      MC([R`Pam nad ydym yn gweld pêl griced yn diffreithio drwy ddrws?`, R`Why don't we see a cricket ball diffract through a doorway?`], [["Mae ei thonfedd de Broglie'n llawer rhy fach (tua $10^{-34}$ m)", "Its de Broglie wavelength is far too small (about $10^{-34}$ m)"], ["Nid oes ganddi fomentwm", "It has no momentum"], ["Mae'n rhy araf", "It is too slow"]], [R`$\lambda = \dfrac{h}{mv}$: mae $m$ mawr yn rhoi $\lambda$ llawer llai nag unrhyw fwlch.`, R`$\lambda = \dfrac{h}{mv}$: a large $m$ gives a $\lambda$ far smaller than any gap.`])
    ] }
  ] },

  // ======================= 2.8 LASERS =======================
  "p-lasers": { parts: [
    { t: ["Allyriad ysgogol", "Stimulated emission"], steps: [
      T(["Tair proses", "Three processes"], [R`Pan fydd ffoton ag egni sy'n hafal i fwlch rhwng dwy lefel yn cwrdd ag atom, gall tri pheth ddigwydd:
1. **Amsugniad**: mae electron yn y lefel isaf yn amsugno'r ffoton ac yn neidio i fyny.
2. **Allyriad digymell**: mae electron wedi'i gyffroi'n disgyn ar hap ar ei ben ei hun, gan allyrru ffoton i gyfeiriad ar hap.
3. **Allyriad ysgogol**: mae ffoton sy'n pasio'n **sbarduno** electron wedi'i gyffroi i ddisgyn. Mae'r ffoton newydd yn **union yr un fath**: yr un amledd, gwedd, cyfeiriad a pholareiddiad. Un ffoton i mewn, **dau** allan: mwyhad!`, R`When a photon with energy equal to the gap between two levels meets an atom, three things can happen:
1. **Absorption**: an electron in the lower level absorbs the photon and jumps up.
2. **Spontaneous emission**: an excited electron drops randomly on its own, emitting a photon in a random direction.
3. **Stimulated emission**: a passing photon **triggers** an excited electron to drop. The new photon is **identical**: same frequency, phase, direction and polarisation. One photon in, **two** out: amplification!`],
        { key: [["LASER", "LASER", "Light Amplification by Stimulated Emission of Radiation.", "Light Amplification by Stimulated Emission of Radiation."]] }),
      T(["Gwrthdroad poblogaeth", "Population inversion"], [R`Fel arfer, mae llawer mwy o electronau yn y lefel **isaf**, felly mae ffoton yn llawer mwy tebygol o gael ei **amsugno** na sbarduno allyriad ysgogol. I gael mwyhad, mae angen **mwy o electronau yn y lefel uchaf nag yn y lefel isaf**: **gwrthdroad poblogaeth**.

Mae **pwmpio** (golau llachar, cerrynt trydan neu wrthdrawiadau) yn cyflenwi egni i godi electronau. Mae'n rhaid cael **lefel fetasefydlog**: lefel lle mae electronau'n aros yn hirach (tua milieiliad yn lle nanoeiliad), felly gallant gronni yno.`, R`Normally, there are far more electrons in the **lower** level, so a photon is much more likely to be **absorbed** than to trigger stimulated emission. For amplification, there must be **more electrons in the upper level than in the lower level**: a **population inversion**.

**Pumping** (bright light, an electric current or collisions) supplies energy to raise electrons. There must be a **metastable level**: a level where electrons stay longer (around a millisecond instead of a nanosecond), so they can build up there.`]),
      MC([R`Pam na all laser dwy lefel weithio?`, R`Why can't a two-level laser work?`], [["Wrth bwmpio, mae amsugniad ac allyriad ysgogol yr un mor debygol, felly ni ellir cael gwrthdroad poblogaeth", "When pumping, absorption and stimulated emission are equally likely, so a population inversion can't be achieved"], ["Mae'r lefelau'n rhy agos", "The levels are too close"], ["Mae'n mynd yn rhy boeth", "It gets too hot"]], [R`Ar y gorau, byddai'r ddwy lefel â'r un nifer o electronau: dim mwyhad net.`, R`At best, the two levels would have equal numbers of electrons: no net amplification.`])
    ] },
    { t: ["Systemau tair a phedair lefel", "Three- and four-level systems"], steps: [
      T(["System tair lefel", "Three-level system"], [R`1. Mae electronau'n cael eu pwmpio o'r **cyflwr sylfaenol** i lefel uchel.
2. Maent yn disgyn yn **gyflym** i'r **lefel fetasefydlog** islaw.
3. Mae'r trawsnewid laser o'r lefel fetasefydlog **i'r cyflwr sylfaenol**.

Problem: mae'r lefel isaf yn y cyflwr sylfaenol, sydd fel arfer yn llawn. Rhaid pwmpio **mwy na hanner** yr electronau i fyny i gael gwrthdroad: mae angen pwmpio cryf iawn.`, R`1. Electrons are pumped from the **ground state** to a high level.
2. They drop **quickly** to the **metastable level** below.
3. The laser transition is from the metastable level **to the ground state**.

Problem: the lower level is the ground state, which is normally full. **More than half** the electrons must be pumped up to get an inversion: very strong pumping is needed.`]),
      T(["System pedair lefel", "Four-level system"], [R`Mae'r trawsnewid laser o'r lefel fetasefydlog i **lefel isaf sydd uwchben y cyflwr sylfaenol**. Mae'r lefel isaf honno'n **gwagio'n gyflym iawn** i'r cyflwr sylfaenol, felly mae bron bob amser yn wag.

Felly mae **ychydig iawn** o electronau yn y lefel fetasefydlog yn ddigon i roi gwrthdroad poblogaeth: llawer mwy effeithlon.`, R`The laser transition is from the metastable level to a **lower level that is above the ground state**. That lower level **empties very quickly** to the ground state, so it is almost always empty.

So **very few** electrons in the metastable level are enough for a population inversion: much more efficient.`],
        { g: { x: [0, 10], y: [-0.5, 5], axes: 0, lines: [[0.5, 0, 5.5, 0, 9, "thick"], [0.5, 1, 5.5, 1, 9, "thick"], [0.5, 3, 5.5, 3, 9, "thick"], [0.5, 4.4, 5.5, 4.4, 9, "thick"], AR(1.3, 0.1, 1.3, 4.3, 2), AR(2.5, 4.3, 2.5, 3.1, 3), AR(3.7, 2.9, 3.7, 1.1, 1), AR(4.9, 0.9, 4.9, 0.1, 3)], txt: [[5.8, 0, ["cyflwr sylfaenol", "ground state"], 9, "start"], [5.8, 1, ["lefel isaf (gwagio'n gyflym)", "lower level (empties fast)"], 9, "start"], [5.8, 3, ["metasefydlog", "metastable"], 9, "start"], [5.8, 4.4, ["lefel bwmpio", "pump level"], 9, "start"], [1.1, 2.2, ["pwmpio", "pump"], 2, "end"], [3.9, 2, "laser", 1, "start"]], cap: [R`System pedair lefel: mae'r lefel isaf bron bob amser yn wag, felly mae gwrthdroad yn hawdd.`, R`Four-level system: the lower laser level is almost always empty, so inversion is easy.`] } }),
      EX([R`Mewn laser, mae'r trawsnewid laser rhwng lefelau ar $2.11$ eV a $0.15$ eV (uwchben y cyflwr sylfaenol). Cyfrifwch donfedd y golau.`, R`In a laser, the laser transition is between levels at $2.11$ eV and $0.15$ eV (above the ground state). Calculate the wavelength of the light.`],
        [[R`$\Delta E = 2.11 - 0.15 = 1.96$ eV $= 3.14 \times 10^{-19}$ J`, R`$\lambda = \dfrac{hc}{\Delta E} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{3.14 \times 10^{-19}}$`, [R`$\lambda = 6.34 \times 10^{-7}$ m $= 634$ nm (coch)`, R`$\lambda = 6.34 \times 10^{-7}$ m $= 634$ nm (red)`]], [R`$\Delta E = 2.11 - 0.15 = 1.96$ eV $= 3.14 \times 10^{-19}$ J`, R`$\lambda = \dfrac{hc}{\Delta E} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{3.14 \times 10^{-19}}$`, R`$\lambda = 6.34 \times 10^{-7}$ m $= 634$ nm (red)`]]),
      MC([R`Mewn system pedair lefel, pam mae'n rhaid i'r lefel laser isaf wagio'n gyflym?`, R`In a four-level system, why must the lower laser level empty quickly?`], [["Fel ei bod yn aros bron yn wag, felly mae gwrthdroad poblogaeth yn hawdd ei gynnal", "So it stays almost empty, so a population inversion is easy to keep"], ["I allyrru'r golau laser", "To emit the laser light"], ["I oeri'r laser", "To cool the laser"]], [R`Gwrthdroad = mwy yn y lefel uchaf na'r isaf. Lefel isaf wag → gwrthdroad gydag ychydig o electronau'n unig.`, R`Inversion = more in the upper level than the lower. Empty lower level → inversion with only a few electrons.`])
    ] },
    { t: ["Strwythur a defnyddiau", "Structure and uses"], steps: [
      T(["Y ceudod laser", "The laser cavity"], [R`Mae'r **cyfrwng mwyhau** (lle mae'r gwrthdroad a'r allyriad ysgogol yn digwydd) rhwng dau **ddrych** paralel. Mae ffotonau'n mynd yn ôl ac ymlaen drwy'r cyfrwng, gan sbarduno mwy o allyriad ysgogol bob tro: **mwyhad**.

Mae un drych yn adlewyrchu'n **rhannol** (tua $99\%$), gan adael i ran o'r golau ddianc fel y **paladr allbwn**. Dim ond ffotonau sy'n teithio ar hyd yr echelin sy'n cael eu mwyhau, felly mae'r paladr yn **gul a pharalel**.`, R`The **gain medium** (where the inversion and stimulated emission happen) is between two parallel **mirrors**. Photons go back and forth through the medium, triggering more stimulated emission each time: **amplification**.

One mirror is **partially** reflecting (about $99\%$), letting part of the light escape as the **output beam**. Only photons travelling along the axis are amplified, so the beam is **narrow and parallel**.`]),
      T(["Laserau lled-ddargludydd a defnyddiau", "Semiconductor lasers and uses"], [R`Mewn **laser lled-ddargludydd** (deuod laser), mae cerrynt drwy gyffordd p–n yn chwistrellu electronau a thyllau i'r rhanbarth actif: dyna'r pwmpio. Maent yn **fach, rhad ac effeithlon**.

Priodweddau golau laser a'u defnyddiau:
- **monocromatig**: cyfathrebu ffibr optegol, sbectrosgopeg;
- **cydlynol**: holograffeg, ymyriant;
- **paladr cul, paralel**: darllenwyr cod bar, mesur pellter;
- **arddwysedd uchel**: torri, llawdriniaeth llygaid.

**Diogelwch:** gall hyd yn oed laser $1$ mW gael ei ffocysu gan lens y llygad i fan bach iawn ar y retina: peidiwch byth ag edrych i mewn i'r paladr.`, R`In a **semiconductor laser** (laser diode), a current through a p–n junction injects electrons and holes into the active region: that is the pumping. They are **small, cheap and efficient**.

Properties of laser light and their uses:
- **monochromatic**: optical fibre communication, spectroscopy;
- **coherent**: holography, interference;
- **narrow, parallel beam**: barcode readers, measuring distance;
- **high intensity**: cutting, eye surgery.

**Safety:** even a $1$ mW laser can be focused by the eye's lens to a tiny spot on the retina: never look into the beam.`]),
      EX([R`Mae pwyntydd laser $5.0$ mW yn allyrru golau $650$ nm mewn paladr $1.5$ mm o ddiamedr. Cyfrifwch (a) arddwysedd y paladr a (b) nifer y ffotonau bob eiliad.`, R`A $5.0$ mW laser pointer emits $650$ nm light in a beam $1.5$ mm in diameter. Calculate (a) the beam intensity and (b) the number of photons per second.`],
        [[R`(a) $A = \pi (0.75 \times 10^{-3})^2 = 1.77 \times 10^{-6}$ m$^2$; $I = \dfrac{5.0 \times 10^{-3}}{1.77 \times 10^{-6}} = 2800$ W m$^{-2}$ (yn fwy disglair na golau haul!)`, R`(b) $E_{\text{ffoton}} = \dfrac{hc}{\lambda} = 3.06 \times 10^{-19}$ J`, R`$N = \dfrac{5.0 \times 10^{-3}}{3.06 \times 10^{-19}} = 1.6 \times 10^{16}$ s$^{-1}$`], [R`(a) $A = \pi (0.75 \times 10^{-3})^2 = 1.77 \times 10^{-6}$ m$^2$; $I = \dfrac{5.0 \times 10^{-3}}{1.77 \times 10^{-6}} = 2800$ W m$^{-2}$ (brighter than sunlight!)`, R`(b) $E_{\text{photon}} = \dfrac{hc}{\lambda} = 3.06 \times 10^{-19}$ J`, R`$N = \dfrac{5.0 \times 10^{-3}}{3.06 \times 10^{-19}} = 1.6 \times 10^{16}$ s$^{-1}$`]]),
      MC([R`Pam mae un o ddrychau'r ceudod laser yn adlewyrchu'n rhannol yn unig?`, R`Why is one of the laser cavity's mirrors only partially reflecting?`], [["I adael i ran o'r golau ddianc fel y paladr allbwn", "To let part of the light escape as the output beam"], ["I bwmpio'r laser", "To pump the laser"], ["I newid y donfedd", "To change the wavelength"]], [R`Mae'r drych arall yn adlewyrchu bron $100\%$; mae'r un rhannol yn rhoi'r paladr.`, R`The other mirror reflects nearly $100\%$; the partial one provides the beam.`])
    ] }
  ] }
  });
})();
