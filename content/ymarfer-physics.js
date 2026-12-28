// Guided practice top-up: brings every physics topic to six Ymarfer questions (easiest first once sorted by marks).
// Same format as the topic questions. Welsh is a first draft: check before sharing widely.
(() => {
  const T = (id) => (window.UNITS || []).flatMap((u) => u.topics).find((t) => t.id === id);
  const Q = (id, qs) => { const t = T(id); if (t) qs.forEach((q, i) => t.q.push(Object.assign({ id: `pq-x-${id.slice(2)}-${i + 1}` }, q))); };
  const R = String.raw;

  Q("p-basic", [
    { m: 3, q: [R`Mae planc unffurf $4.0$ m o hyd â phwysau $120$ N yn gorffwys ar ddau gynhalydd, un ym mhob pen. Mae person $300$ N yn sefyll $1.0$ m o'r pen chwith. Cyfrifwch y grym ar bob cynhalydd.`, R`A uniform plank $4.0$ m long of weight $120$ N rests on two supports, one at each end. A $300$ N person stands $1.0$ m from the left end. Calculate the force on each support.`],
      g: { x: [-0.4, 4.4], y: [-2.1, 0.9], axes: 0, lines: [[0, 0, 4, 0, 9, "thick"], [0, -1.4, 0, -0.06, 3, "arrow"], [4, -1.4, 4, -0.06, 3, "arrow"], [1, 0, 1, -1.3, 1, "arrow"], [2, 0, 2, -1.0, 2, "arrow"]],
        txt: [[0, -1.75, "R₁ ?", 3], [4, -1.75, "R₂ ?", 3], [1, -1.65, "300 N", 1], [2, -1.35, "120 N", 2], [2, 0.5, "4.0 m", 3], [0.5, 0.25, "1.0 m", 3]] },
      a: [["$R_1$ (chwith) / N|$R_1$ (left) / N", 285, 0.5], ["$R_2$ (de) / N|$R_2$ (right) / N", 135, 0.5]],
      h: [R`Cymerwch foment am y pen de i gael gwared ar $R_2$. Mae pwysau'r planc yn gweithredu yn ei ganol.`, R`Take moments about the right end to get rid of $R_2$. The plank's weight acts at its middle.`],
      s: [[R`Momentau am y pen de: $4.0R_1 = 120 \times 2.0 + 300 \times 3.0 = 1140$`, R`$R_1 = 285$ N`, R`Grymoedd fertigol: $R_2 = 420 - 285 = 135$ N`], [R`Moments about the right end: $4.0R_1 = 120 \times 2.0 + 300 \times 3.0 = 1140$`, R`$R_1 = 285$ N`, R`Vertical forces: $R_2 = 420 - 285 = 135$ N`]] }
  ]);

  Q("p-kin", [
    { m: 4, q: [R`Mae carreg yn cael ei thaflu'n fertigol i fyny ar $15$ m s$^{-1}$ o ymyl clogwyn $20$ m uwchben y môr. Cyfrifwch faint o amser mae'n ei gymryd i daro'r môr a'i buanedd bryd hynny (2 le degol). Anwybyddwch wrthiant aer.`, R`A stone is thrown vertically upwards at $15$ m s$^{-1}$ from the edge of a cliff $20$ m above the sea. Calculate how long it takes to hit the sea and its speed then (2 decimal places). Ignore air resistance.`],
      a: [["$t$ / s", 4.06, 0.006], ["$v$ / m s$^{-1}$", 24.85, 0.006]],
      h: [R`Cymerwch i fyny yn bositif: $x = -20$ m, $u = +15$, $a = -9.81$. Defnyddiwch $v^2 = u^2 + 2ax$ yn gyntaf.`, R`Take up as positive: $x = -20$ m, $u = +15$, $a = -9.81$. Use $v^2 = u^2 + 2ax$ first.`],
      s: [[R`$v^2 = 15^2 + 2(-9.81)(-20) = 617.4 \Rightarrow v = -24.85$ m s$^{-1}$ (24.85 m s$^{-1}$ i lawr)`, R`$v^2 = 15^2 + 2(-9.81)(-20) = 617.4 \Rightarrow v = -24.85$ m s$^{-1}$ (24.85 m s$^{-1}$ down)`], R`$t = \dfrac{v - u}{a} = \dfrac{-24.85 - 15}{-9.81} = 4.06$ s`] }
  ]);

  Q("p-dyn", [
    { m: 3, q: [R`Mae troli A ($0.50$ kg) yn symud ar $0.60$ m s$^{-1}$ ac yn taro troli B ($0.30$ kg), sy'n ddisymud. Maen nhw'n glynu at ei gilydd. Cyfrifwch eu cyflymder cyffredin a'r egni cinetig a gollwyd.`, R`Trolley A ($0.50$ kg) moves at $0.60$ m s$^{-1}$ and hits trolley B ($0.30$ kg), which is at rest. They stick together. Calculate their common velocity and the kinetic energy lost.`],
      a: [["$v$ / m s$^{-1}$", 0.375, 0.002], ["$\\Delta E_k$ / J", 0.0338, 0.0004]],
      h: [R`Cadwraeth momentwm: $m_A u_A = (m_A + m_B)v$. Yna cymharwch $\tfrac{1}{2}mv^2$ cyn ac ar ôl.`, R`Conservation of momentum: $m_A u_A = (m_A + m_B)v$. Then compare $\tfrac{1}{2}mv^2$ before and after.`],
      s: [R`$0.50 \times 0.60 = 0.80v \Rightarrow v = 0.375$ m s$^{-1}$`, R`$E_k$: $\tfrac{1}{2}(0.50)(0.60)^2 = 0.0900$ J $\to \tfrac{1}{2}(0.80)(0.375)^2 = 0.0563$ J`, R`$\Delta E_k = 0.0900 - 0.0563 = 0.0338$ J`] }
  ]);

  Q("p-energy", [
    { m: 3, q: [R`Mae car yn teithio ar fuanedd cyson o $25$ m s$^{-1}$ yn erbyn grymoedd gwrthiannol o $600$ N. Cyfrifwch y pŵer defnyddiol o'r injan. Os yw'r injan $30\%$ yn effeithlon, beth yw'r pŵer mewnbwn?`, R`A car travels at a constant $25$ m s$^{-1}$ against resistive forces of $600$ N. Calculate the useful power from the engine. If the engine is $30\%$ efficient, what is the input power?`],
      a: [["$P_{\\text{defnyddiol}}$ / kW|$P_{\\text{useful}}$ / kW", 15, 0.05], ["$P_{\\text{mewn}}$ / kW|$P_{\\text{in}}$ / kW", 50, 0.1]],
      h: [R`Buanedd cyson, felly grym gyrru = grym gwrthiannol. $P = Fv$.`, R`Constant speed, so driving force = resistive force. $P = Fv$.`],
      s: [R`$P = Fv = 600 \times 25 = 15\,000$ W $= 15$ kW`, R`$P_{\text{in}} = \dfrac{15}{0.30} = 50$ kW`] }
  ]);

  Q("p-solids", [
    { m: 1, q: [R`Pa un sy'n disgrifio defnydd brau?`, R`Which describes a brittle material?`],
      o: [["Mae'n torri heb fawr ddim dadffurfiad plastig", "It breaks with little or no plastic deformation"], ["Gellir ei dynnu'n wifrau", "It can be drawn into wires"], ["Mae'n dadffurfio'n blastig yn fawr cyn torri", "It deforms plastically a lot before breaking"], ["Mae ganddo fodwlws Young isel", "It has a low Young modulus"]], k: 0,
      h: [R`Meddyliwch am wydr yn torri.`, R`Think of glass breaking.`], s: [[R`Mae defnydd brau'n torri heb ddadffurfiad plastig (e.e. gwydr).`], [R`A brittle material breaks with no plastic deformation (e.g. glass).`]] },
    { m: 3, q: [R`Mae gwifren ddur $2.5$ m o hyd a diamedr $0.50$ mm yn cario llwyth o $80$ N. Modwlws Young dur yw $2.0 \times 10^{11}$ Pa. Cyfrifwch y diriant yn y wifren a'r estyniad mewn mm.`, R`A steel wire $2.5$ m long with diameter $0.50$ mm carries a load of $80$ N. The Young modulus of steel is $2.0 \times 10^{11}$ Pa. Calculate the stress in the wire and the extension in mm.`],
      a: [["$\\sigma$ / Pa", 4.07e8, 0.02e8], ["$\\Delta l$ / mm", 5.09, 0.03]],
      h: [R`$A = \dfrac{\pi d^2}{4}$ gyda $d$ mewn metrau. Yna $\Delta l = \dfrac{\sigma l}{E}$.`, R`$A = \dfrac{\pi d^2}{4}$ with $d$ in metres. Then $\Delta l = \dfrac{\sigma l}{E}$.`],
      s: [R`$A = \dfrac{\pi (0.50 \times 10^{-3})^2}{4} = 1.96 \times 10^{-7}$ m$^2$`, R`$\sigma = \dfrac{80}{1.96 \times 10^{-7}} = 4.07 \times 10^8$ Pa`, R`$\Delta l = \dfrac{\sigma l}{E} = \dfrac{4.07 \times 10^8 \times 2.5}{2.0 \times 10^{11}} = 5.09 \times 10^{-3}$ m $= 5.09$ mm`] }
  ]);

  Q("p-stars", [
    { m: 2, q: [R`Tymheredd arwyneb Sirius yw $9900$ K. Cyfrifwch donfedd brig ei sbectrwm mewn nm. ($W = 2.90 \times 10^{-3}$ m K)`, R`The surface temperature of Sirius is $9900$ K. Calculate the peak wavelength of its spectrum in nm. ($W = 2.90 \times 10^{-3}$ m K)`],
      a: [["$\\lambda_{\\max}$ / nm", 293, 1]], h: [R`$\lambda_{\max} = \dfrac{W}{T}$`, R`$\lambda_{\max} = \dfrac{W}{T}$`],
      s: [R`$\lambda_{\max} = \dfrac{2.90 \times 10^{-3}}{9900} = 2.93 \times 10^{-7}$ m $= 293$ nm`] },
    { m: 4, q: [R`Mae gan seren radiws $2.0 \times 10^9$ m a thymheredd arwyneb $6000$ K. Cyfrifwch ei goleuedd, a'r arddwysedd ar bellter o $4.0 \times 10^{17}$ m. ($\sigma = 5.67 \times 10^{-8}$ W m$^{-2}$ K$^{-4}$)`, R`A star has radius $2.0 \times 10^9$ m and surface temperature $6000$ K. Calculate its luminosity, and the intensity at a distance of $4.0 \times 10^{17}$ m. ($\sigma = 5.67 \times 10^{-8}$ W m$^{-2}$ K$^{-4}$)`],
      a: [["$L$ / W", 3.69e27, 0.02e27], ["$I$ / W m$^{-2}$", 1.84e-9, 0.01e-9]],
      h: [R`$L = 4\pi r^2 \sigma T^4$, yna $I = \dfrac{L}{4\pi d^2}$.`, R`$L = 4\pi r^2 \sigma T^4$, then $I = \dfrac{L}{4\pi d^2}$.`],
      s: [R`$L = 4\pi (2.0 \times 10^9)^2 \times 5.67 \times 10^{-8} \times 6000^4 = 3.69 \times 10^{27}$ W`, R`$I = \dfrac{3.69 \times 10^{27}}{4\pi (4.0 \times 10^{17})^2} = 1.84 \times 10^{-9}$ W m$^{-2}$`] }
  ]);

  Q("p-particles", [
    { m: 1, q: [R`Beth yw cyfansoddiad cwarciau gwrthbroton?`, R`What is the quark make-up of an antiproton?`],
      o: [[R`$\bar{u}\bar{u}\bar{d}$`, R`$\bar{u}\bar{u}\bar{d}$`], ["uud", "uud"], ["udd", "udd"], [R`$\bar{u}\bar{d}\bar{d}$`, R`$\bar{u}\bar{d}\bar{d}$`]], k: 0,
      h: [R`Mae gwrthronyn wedi'i wneud o wrthgwarciau'r gronyn.`, R`An antiparticle is made of the particle's antiquarks.`],
      s: [[R`Proton = uud, felly gwrthbroton = $\bar{u}\bar{u}\bar{d}$ (gwefr $-1$).`], [R`Proton = uud, so antiproton = $\bar{u}\bar{u}\bar{d}$ (charge $-1$).`]] },
    { m: 2, q: [R`Pa un o'r rhyngweithiadau hyn sy'n amhosibl?`, R`Which of these interactions is impossible?`],
      o: [[R`$p + e^- \to n + \bar{\nu}_e$`, R`$p + e^- \to n + \bar{\nu}_e$`], [R`$n \to p + e^- + \bar{\nu}_e$`, R`$n \to p + e^- + \bar{\nu}_e$`], [R`$p + e^- \to n + \nu_e$`, R`$p + e^- \to n + \nu_e$`], [R`$p + p \to p + p + \pi^0$`, R`$p + p \to p + p + \pi^0$`]], k: 0,
      h: [R`Gwiriwch rif lepton bob ochr: $e^-$ a $\nu_e$ yn $+1$, $\bar{\nu}_e$ yn $-1$.`, R`Check lepton number on each side: $e^-$ and $\nu_e$ are $+1$, $\bar{\nu}_e$ is $-1$.`],
      s: [[R`Rhif lepton: chwith $0 + 1 = +1$, de $0 + (-1) = -1$. Nid yw'n cael ei gadw, felly mae'n amhosibl.`], [R`Lepton number: left $0 + 1 = +1$, right $0 + (-1) = -1$. It isn't conserved, so it's impossible.`]] }
  ]);

  Q("p-conduct", [
    { m: 1, q: [R`Pa un yw'r diffiniad o gerrynt trydanol?`, R`Which is the definition of electric current?`],
      o: [["Cyfradd llif gwefr", "The rate of flow of charge"], ["Llif electronau", "The flow of electrons"], ["Egni fesul uned gwefr", "Energy per unit charge"], ["Gwefr fesul uned arwynebedd", "Charge per unit area"]], k: 0,
      h: [R`$I = \dfrac{\Delta Q}{\Delta t}$`, R`$I = \dfrac{\Delta Q}{\Delta t}$`], s: [[R`Cerrynt yw cyfradd llif gwefr. Nid electronau yw'r cludyddion bob amser (e.e. ïonau mewn hylif).`], [R`Current is the rate of flow of charge. The carriers aren't always electrons (e.g. ions in a liquid).`]] },
    { m: 2, q: [R`Mae $360$ C o wefr yn llifo drwy lamp mewn $2.0$ munud. Cyfrifwch y cerrynt a nifer yr electronau sy'n pasio bob eiliad.`, R`$360$ C of charge flows through a lamp in $2.0$ minutes. Calculate the current and the number of electrons passing each second.`],
      a: [["$I$ / A", 3.0, 0.01], ["$N$ / s$^{-1}$", 1.875e19, 0.01e19]],
      h: [R`Trowch y munudau'n eiliadau. Electronau bob eiliad $= \dfrac{I}{e}$.`, R`Convert minutes to seconds. Electrons per second $= \dfrac{I}{e}$.`],
      s: [R`$I = \dfrac{360}{120} = 3.0$ A`, R`$N = \dfrac{3.0}{1.60 \times 10^{-19}} = 1.88 \times 10^{19}$ s$^{-1}$`] },
    { m: 3, q: [R`Mae gwifren gopr ag arwynebedd trawstoriad $1.0$ mm$^2$ yn cludo $2.0$ A. Ar gyfer copr, $n = 8.5 \times 10^{28}$ m$^{-3}$. Cyfrifwch y cyflymder drifft mewn mm s$^{-1}$.`, R`A copper wire with cross-sectional area $1.0$ mm$^2$ carries $2.0$ A. For copper, $n = 8.5 \times 10^{28}$ m$^{-3}$. Calculate the drift velocity in mm s$^{-1}$.`],
      a: [["$v$ / mm s$^{-1}$", 0.147, 0.002]],
      h: [R`$v = \dfrac{I}{nAe}$, a $1.0$ mm$^2 = 1.0 \times 10^{-6}$ m$^2$.`, R`$v = \dfrac{I}{nAe}$, and $1.0$ mm$^2 = 1.0 \times 10^{-6}$ m$^2$.`],
      s: [R`$v = \dfrac{2.0}{8.5 \times 10^{28} \times 1.0 \times 10^{-6} \times 1.60 \times 10^{-19}} = 1.47 \times 10^{-4}$ m s$^{-1}$`, R`$= 0.147$ mm s$^{-1}$`] }
  ]);

  Q("p-resist", [
    { m: 3, q: [R`Mae gwifren nicrom $1.5$ m o hyd a diamedr $0.40$ mm. Gwrthedd nicrom yw $1.1 \times 10^{-6}$ Ω m. Cyfrifwch ei gwrthiant a'r cerrynt pan mae $6.0$ V ar ei thraws.`, R`A nichrome wire is $1.5$ m long with diameter $0.40$ mm. The resistivity of nichrome is $1.1 \times 10^{-6}$ Ω m. Calculate its resistance and the current when $6.0$ V is across it.`],
      a: [["$R$ / Ω", 13.1, 0.06], ["$I$ / A", 0.457, 0.003]],
      h: [R`$R = \dfrac{\rho l}{A}$ gydag $A = \dfrac{\pi d^2}{4}$.`, R`$R = \dfrac{\rho l}{A}$ with $A = \dfrac{\pi d^2}{4}$.`],
      s: [R`$A = \dfrac{\pi (0.40 \times 10^{-3})^2}{4} = 1.26 \times 10^{-7}$ m$^2$`, R`$R = \dfrac{1.1 \times 10^{-6} \times 1.5}{1.26 \times 10^{-7}} = 13.1$ Ω`, R`$I = \dfrac{6.0}{13.1} = 0.457$ A`] },
    { m: 3, q: [R`Mae lamp wedi'i graddio'n $12$ V, $36$ W. Cyfrifwch y cerrynt drwyddi, ei gwrthiant wrth weithio, a'r egni mae'n ei drosglwyddo mewn $5.0$ munud mewn kJ.`, R`A lamp is rated $12$ V, $36$ W. Calculate the current through it, its working resistance, and the energy it transfers in $5.0$ minutes in kJ.`],
      a: [["$I$ / A", 3.0, 0.01], ["$R$ / Ω", 4.0, 0.01], ["$E$ / kJ", 10.8, 0.02]],
      h: [R`$P = IV$, $R = \dfrac{V}{I}$, $E = Pt$.`, R`$P = IV$, $R = \dfrac{V}{I}$, $E = Pt$.`],
      s: [R`$I = \dfrac{36}{12} = 3.0$ A`, R`$R = \dfrac{12}{3.0} = 4.0$ Ω`, R`$E = 36 \times 300 = 10\,800$ J $= 10.8$ kJ`] }
  ]);

  Q("p-dc", [
    { m: 3, q: [R`Mae gwrthyddion $6.0$ Ω a $12$ Ω mewn paralel, ac mae'r cyfuniad mewn cyfres â gwrthydd $2.0$ Ω a chyflenwad $12$ V (gwrthiant mewnol dibwys). Cyfrifwch gyfanswm y cerrynt a'r cerrynt yn y gwrthydd $12$ Ω.`, R`$6.0$ Ω and $12$ Ω resistors are in parallel, and the combination is in series with a $2.0$ Ω resistor and a $12$ V supply (negligible internal resistance). Calculate the total current and the current in the $12$ Ω resistor.`],
      g: { x: [0, 10], y: [0, 6], axes: 0, comps: [["cell", 1, 5, 4, 5, "12 V"], ["R", 6, 5, 9, 5, "2.0 Ω"], ["R", 3.5, 2.6, 6.5, 2.6, "6.0 Ω"], ["R", 3.5, 0.8, 6.5, 0.8, "12 Ω"]],
        lines: [[1, 5, 0.5, 5, 9], [0.5, 5, 0.5, 1.7, 9], [9, 5, 9.5, 5, 9], [9.5, 5, 9.5, 1.7, 9], [4, 5, 6, 5, 9], [0.5, 1.7, 2.5, 1.7, 9], [2.5, 0.8, 2.5, 2.6, 9], [2.5, 2.6, 3.5, 2.6, 9], [2.5, 0.8, 3.5, 0.8, 9], [6.5, 2.6, 7.5, 2.6, 9], [6.5, 0.8, 7.5, 0.8, 9], [7.5, 0.8, 7.5, 2.6, 9], [7.5, 1.7, 9.5, 1.7, 9]] },
      a: [["$I$ / A", 2.0, 0.01], ["$I_{12}$ / A", 0.667, 0.003]],
      h: [R`Cyfunwch y pâr paralel yn gyntaf, yna adiwch y $2.0$ Ω.`, R`Combine the parallel pair first, then add the $2.0$ Ω.`],
      s: [R`$\dfrac{1}{R_p} = \dfrac{1}{6.0} + \dfrac{1}{12} \Rightarrow R_p = 4.0$ Ω; $R = 4.0 + 2.0 = 6.0$ Ω`, R`$I = \dfrac{12}{6.0} = 2.0$ A`, R`$V_p = 2.0 \times 4.0 = 8.0$ V, $I_{12} = \dfrac{8.0}{12} = 0.667$ A`] },
    { m: 3, q: [R`Mewn rhannwr potensial, mae gwrthydd $10$ kΩ a thermistor mewn cyfres â chyflenwad $9.0$ V. Mae $V_{\text{allan}}$ ar draws y thermistor. Cyfrifwch $V_{\text{allan}}$ pan mae'r thermistor yn $5.0$ kΩ, ac eto pan mae'n cynhesu a'i wrthiant yn disgyn i $2.0$ kΩ.`, R`In a potential divider, a $10$ kΩ resistor and a thermistor are in series with a $9.0$ V supply. $V_{\text{out}}$ is across the thermistor. Calculate $V_{\text{out}}$ when the thermistor is $5.0$ kΩ, and again when it warms up and its resistance falls to $2.0$ kΩ.`],
      a: [["$V_{5\\,\\text{k}\\Omega}$ / V", 3.0, 0.01], ["$V_{2\\,\\text{k}\\Omega}$ / V", 1.5, 0.01]],
      h: [R`$V_{\text{allan}} = V_{\text{mewn}} \times \dfrac{R_{\text{th}}}{R_{\text{th}} + 10}$`, R`$V_{\text{out}} = V_{\text{in}} \times \dfrac{R_{\text{th}}}{R_{\text{th}} + 10}$`],
      s: [R`$9.0 \times \dfrac{5.0}{15} = 3.0$ V`, R`$9.0 \times \dfrac{2.0}{12} = 1.5$ V`] }
  ]);

  Q("p-waves", [
    { m: 1, q: [R`Pa un o'r tonnau hyn na ellir ei pholareiddio?`, R`Which of these waves cannot be polarised?`],
      o: [["Sain", "Sound"], ["Golau", "Light"], ["Microdonnau", "Microwaves"], ["Tonnau radio", "Radio waves"]], k: 0,
      h: [R`Dim ond tonnau ardraws y gellir eu polareiddio.`, R`Only transverse waves can be polarised.`], s: [[R`Mae sain yn don arhydol, felly ni ellir ei pholareiddio. Mae'r lleill i gyd yn donnau EM ardraws.`], [R`Sound is longitudinal, so it can't be polarised. The others are all transverse EM waves.`]] },
    { m: 2, q: [R`Mae gan don sain amledd $250$ Hz a thonfedd $1.36$ m. Cyfrifwch ei buanedd a'i chyfnod mewn ms.`, R`A sound wave has frequency $250$ Hz and wavelength $1.36$ m. Calculate its speed and its period in ms.`],
      a: [["$v$ / m s$^{-1}$", 340, 0.5], ["$T$ / ms", 4.0, 0.01]],
      h: [R`$v = f\lambda$ a $T = \dfrac{1}{f}$.`, R`$v = f\lambda$ and $T = \dfrac{1}{f}$.`], s: [R`$v = 250 \times 1.36 = 340$ m s$^{-1}$`, R`$T = \dfrac{1}{250} = 0.004$ s $= 4.0$ ms`] },
    { m: 2, q: [R`Mae dau bwynt ar don gynyddol $0.15$ m ar wahân ar hyd cyfeiriad y don. Y donfedd yw $0.60$ m. Beth yw'r gwahaniaeth gwedd rhyngddynt mewn graddau?`, R`Two points on a progressive wave are $0.15$ m apart along the wave's direction. The wavelength is $0.60$ m. What is the phase difference between them in degrees?`],
      a: [["$\\phi$ / °", 90, 0.5]], h: [R`Gwahaniaeth gwedd $= \dfrac{\text{gwahaniad}}{\lambda} \times 360°$`, R`Phase difference $= \dfrac{\text{separation}}{\lambda} \times 360°$`],
      s: [R`$\dfrac{0.15}{0.60} \times 360° = 90°$ ($\tfrac{\pi}{2}$ rad)`] }
  ]);

  Q("p-waveprop", [
    { m: 2, q: [R`Mewn arbrawf holltau dwbl, $a = 0.50$ mm, $D = 2.0$ m a'r gwahaniad ymylon yw $2.6$ mm. Cyfrifwch y donfedd mewn nm.`, R`In a double-slit experiment, $a = 0.50$ mm, $D = 2.0$ m and the fringe separation is $2.6$ mm. Calculate the wavelength in nm.`],
      a: [["$\\lambda$ / nm", 650, 1]], h: [R`$\lambda = \dfrac{ay}{D}$, popeth mewn metrau.`, R`$\lambda = \dfrac{ay}{D}$, everything in metres.`],
      s: [R`$\lambda = \dfrac{0.50 \times 10^{-3} \times 2.6 \times 10^{-3}}{2.0} = 6.5 \times 10^{-7}$ m $= 650$ nm`] },
    { m: 2, q: [R`Mae ton unfan ar linyn $1.2$ m o hyd rhwng dau ben sefydlog yn dangos $3$ dolen. Yr amledd yw $120$ Hz. Cyfrifwch y donfedd a buanedd y tonnau ar y llinyn.`, R`A stationary wave on a $1.2$ m string between two fixed ends shows $3$ loops. The frequency is $120$ Hz. Calculate the wavelength and the speed of waves on the string.`],
      a: [["$\\lambda$ / m", 0.8, 0.005], ["$v$ / m s$^{-1}$", 96, 0.5]],
      h: [R`Mae pob dolen yn hanner tonfedd.`, R`Each loop is half a wavelength.`], s: [R`$3 \times \dfrac{\lambda}{2} = 1.2 \Rightarrow \lambda = 0.80$ m`, R`$v = f\lambda = 120 \times 0.80 = 96$ m s$^{-1}$`] },
    { m: 3, q: [R`Mae golau $589$ nm yn disgleirio ar ratin sydd â $300$ llinell fesul mm. Cyfrifwch ongl y drefn gyntaf a'r drefn uchaf sy'n bosibl.`, R`Light of $589$ nm shines on a grating with $300$ lines per mm. Calculate the first-order angle and the highest order possible.`],
      a: [["$\\theta_1$ / °", 10.18, 0.03], ["$n_{\\max}$", 5, 0.01]],
      h: [R`$d = \dfrac{1}{300 \times 10^3}$ m. Ar gyfer $n_{\max}$, rhowch $\sin\theta = 1$.`, R`$d = \dfrac{1}{300 \times 10^3}$ m. For $n_{\max}$, put $\sin\theta = 1$.`],
      s: [R`$d = 3.33 \times 10^{-6}$ m`, R`$\sin\theta_1 = \dfrac{589 \times 10^{-9}}{3.33 \times 10^{-6}} = 0.177 \Rightarrow \theta_1 = 10.18°$`, R`$\dfrac{d}{\lambda} = 5.66 \Rightarrow n_{\max} = 5$`] }
  ]);

  Q("p-refract", [
    { m: 2, q: [R`Indecs plygiant gwydr yw $1.52$. Cyfrifwch fuanedd golau yn y gwydr a'r ongl gritigol ar gyfer ffin gwydr–aer.`, R`The refractive index of glass is $1.52$. Calculate the speed of light in the glass and the critical angle for a glass–air boundary.`],
      a: [["$v$ / m s$^{-1}$", 1.97e8, 0.01e8], ["$c$ / °", 41.1, 0.1]],
      h: [R`$v = \dfrac{c}{n}$ a $\sin c = \dfrac{1}{n}$.`, R`$v = \dfrac{c}{n}$ and $\sin c = \dfrac{1}{n}$.`],
      s: [R`$v = \dfrac{3.00 \times 10^8}{1.52} = 1.97 \times 10^8$ m s$^{-1}$`, R`$\sin c = \dfrac{1}{1.52} \Rightarrow c = 41.1°$`] },
    { m: 2, q: [R`Mae golau'n mynd o ddŵr ($n = 1.33$) i wydr ($n = 1.52$) gydag ongl drawiad o $40°$. Cyfrifwch yr ongl blygiant.`, R`Light passes from water ($n = 1.33$) into glass ($n = 1.52$) with an angle of incidence of $40°$. Calculate the angle of refraction.`],
      a: [["$\\theta_2$ / °", 34.2, 0.1]], h: [R`$n_1 \sin\theta_1 = n_2 \sin\theta_2$`, R`$n_1 \sin\theta_1 = n_2 \sin\theta_2$`],
      s: [[R`$\sin\theta_2 = \dfrac{1.33 \sin 40°}{1.52} = 0.562 \Rightarrow \theta_2 = 34.2°$ (tuag at y normal)`, R`$\sin\theta_2 = \dfrac{1.33 \sin 40°}{1.52} = 0.562 \Rightarrow \theta_2 = 34.2°$ (towards the normal)`]] }
  ]);

  Q("p-photons", [
    { m: 2, q: [R`Cyfrifwch egni ffoton o olau $450$ nm mewn joules ac mewn electronfoltiau.`, R`Calculate the energy of a photon of $450$ nm light in joules and in electronvolts.`],
      a: [["$E$ / J", 4.42e-19, 0.02e-19], ["$E$ / eV", 2.76, 0.01]],
      h: [R`$E = \dfrac{hc}{\lambda}$, yna rhannwch â $1.60 \times 10^{-19}$.`, R`$E = \dfrac{hc}{\lambda}$, then divide by $1.60 \times 10^{-19}$.`],
      s: [R`$E = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{450 \times 10^{-9}} = 4.42 \times 10^{-19}$ J`, R`$\dfrac{4.42 \times 10^{-19}}{1.60 \times 10^{-19}} = 2.76$ eV`] },
    { m: 3, q: [R`Ffwythiant gwaith metel yw $2.3$ eV. Mae golau $400$ nm yn ei daro. Cyfrifwch egni cinetig mwyaf y ffotoelectronau a'r potensial atal.`, R`A metal has a work function of $2.3$ eV. Light of $400$ nm falls on it. Calculate the maximum kinetic energy of the photoelectrons and the stopping potential.`],
      a: [["$E_{k\\,\\max}$ / J", 1.29e-19, 0.01e-19], ["$V_s$ / V", 0.81, 0.01]],
      h: [R`$E_{k\,\max} = hf - \phi$, gyda $\phi$ mewn joules. Yna $eV_s = E_{k\,\max}$.`, R`$E_{k\,\max} = hf - \phi$, with $\phi$ in joules. Then $eV_s = E_{k\,\max}$.`],
      s: [R`$hf = \dfrac{hc}{\lambda} = 4.97 \times 10^{-19}$ J; $\phi = 2.3 \times 1.60 \times 10^{-19} = 3.68 \times 10^{-19}$ J`, R`$E_{k\,\max} = 4.97 \times 10^{-19} - 3.68 \times 10^{-19} = 1.29 \times 10^{-19}$ J`, R`$V_s = \dfrac{1.29 \times 10^{-19}}{1.60 \times 10^{-19}} = 0.81$ V`] }
  ]);

  Q("p-lasers", [
    { m: 1, q: [R`Sut mae ffoton sy'n cael ei gynhyrchu drwy allyriad ysgogol yn cymharu â'r ffoton a'i hysgogodd?`, R`How does a photon produced by stimulated emission compare with the photon that stimulated it?`],
      o: [["Yr un amledd, gwedd a chyfeiriad", "Same frequency, phase and direction"], ["Yr un amledd ond gwedd ar hap", "Same frequency but random phase"], ["Hanner yr egni", "Half the energy"], ["Dwbl yr egni", "Twice the energy"]], k: 0,
      h: [R`Dyma pam mae golau laser yn gydlynol.`, R`This is why laser light is coherent.`], s: [[R`Mae'r ffoton newydd yn union fel y gwreiddiol: yr un amledd, gwedd, cyfeiriad a pholareiddiad.`], [R`The new photon is identical to the original: same frequency, phase, direction and polarisation.`]] },
    { m: 1, q: [R`Pam mae angen gwrthdroad poblogaeth mewn laser?`, R`Why does a laser need a population inversion?`],
      o: [["Fel bod allyriad ysgogol yn digwydd yn amlach nag amsugno", "So that stimulated emission happens more often than absorption"], ["I atal allyriad digymell", "To stop spontaneous emission"], ["I oeri'r cyfrwng mwyhau", "To cool the gain medium"], ["I wneud y paladr yn baralel", "To make the beam parallel"]], k: 0,
      h: [R`Mae ffoton sy'n pasio naill ai'n cael ei amsugno gan electron isel neu'n ysgogi electron uchel.`, R`A passing photon is either absorbed by a low electron or stimulates a high one.`],
      s: [[R`Gyda mwy o electronau yn y lefel uchaf, mae ffoton yn fwy tebygol o achosi allyriad ysgogol na chael ei amsugno, felly mae'r golau'n cael ei fwyhau.`], [R`With more electrons in the upper level, a photon is more likely to cause stimulated emission than be absorbed, so the light is amplified.`]] },
    { m: 3, q: [R`Mewn laser, mae'r trawsnewidiad laser rhwng dwy lefel $1.85$ eV ar wahân. Cyfrifwch y donfedd mewn nm, a nifer y ffotonau sy'n cael eu hallyrru bob eiliad os yw pŵer y paladr yn $5.0$ mW.`, R`In a laser, the laser transition is between two levels $1.85$ eV apart. Calculate the wavelength in nm, and the number of photons emitted per second if the beam power is $5.0$ mW.`],
      a: [["$\\lambda$ / nm", 672, 2], ["$N$ / s$^{-1}$", 1.69e16, 0.01e16]],
      h: [R`$E = 1.85 \times 1.60 \times 10^{-19}$ J, $\lambda = \dfrac{hc}{E}$, $N = \dfrac{P}{E}$.`, R`$E = 1.85 \times 1.60 \times 10^{-19}$ J, $\lambda = \dfrac{hc}{E}$, $N = \dfrac{P}{E}$.`],
      s: [R`$E = 2.96 \times 10^{-19}$ J`, R`$\lambda = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{2.96 \times 10^{-19}} = 6.72 \times 10^{-7}$ m $= 672$ nm`, R`$N = \dfrac{5.0 \times 10^{-3}}{2.96 \times 10^{-19}} = 1.69 \times 10^{16}$ s$^{-1}$`] }
  ]);

  Q("p-circ", [
    { m: 2, q: [R`Mae olwyn â radiws $0.35$ m yn troi ar $4.0$ cylchdro yr eiliad. Cyfrifwch ei chyflymder onglaidd a buanedd pwynt ar yr ymyl.`, R`A wheel of radius $0.35$ m turns at $4.0$ revolutions per second. Calculate its angular velocity and the speed of a point on the rim.`],
      a: [["$\\omega$ / rad s$^{-1}$", 25.1, 0.06], ["$v$ / m s$^{-1}$", 8.80, 0.03]],
      h: [R`$\omega = 2\pi f$, $v = \omega r$.`, R`$\omega = 2\pi f$, $v = \omega r$.`], s: [R`$\omega = 2\pi \times 4.0 = 25.1$ rad s$^{-1}$`, R`$v = 25.1 \times 0.35 = 8.80$ m s$^{-1}$`] },
    { m: 3, q: [R`Mae car $900$ kg yn mynd rownd tro gwastad â radiws $50$ m ar $15$ m s$^{-1}$. Cyfrifwch y grym mewngyrchol. Os yw'r grym ffrithiant mwyaf rhwng y teiars a'r ffordd yn $6000$ N, beth yw'r buanedd mwyaf posibl rownd y tro?`, R`A $900$ kg car goes round a flat bend of radius $50$ m at $15$ m s$^{-1}$. Calculate the centripetal force. If the maximum friction force between the tyres and road is $6000$ N, what is the highest possible speed round the bend?`],
      a: [["$F$ / N", 4050, 5], ["$v_{\\max}$ / m s$^{-1}$", 18.3, 0.06]],
      h: [R`$F = \dfrac{mv^2}{r}$. Ar y buanedd mwyaf, ffrithiant sy'n darparu'r grym mewngyrchol i gyd.`, R`$F = \dfrac{mv^2}{r}$. At the highest speed, friction provides all the centripetal force.`],
      s: [R`$F = \dfrac{900 \times 15^2}{50} = 4050$ N`, R`$6000 = \dfrac{900 v^2}{50} \Rightarrow v = \sqrt{333} = 18.3$ m s$^{-1}$`] }
  ]);

  Q("p-shm", [
    { m: 2, q: [R`Mae màs $0.40$ kg yn osgiliadu ar sbring sydd â $k = 25$ N m$^{-1}$. Cyfrifwch y cyfnod a'r amledd.`, R`A $0.40$ kg mass oscillates on a spring with $k = 25$ N m$^{-1}$. Calculate the period and the frequency.`],
      a: [["$T$ / s", 0.795, 0.003], ["$f$ / Hz", 1.26, 0.005]],
      h: [R`$T = 2\pi\sqrt{\dfrac{m}{k}}$`, R`$T = 2\pi\sqrt{\dfrac{m}{k}}$`], s: [R`$T = 2\pi\sqrt{\dfrac{0.40}{25}} = 0.795$ s`, R`$f = \dfrac{1}{0.795} = 1.26$ Hz`] },
    { m: 3, q: [R`Mae gwrthrych yn symud â MHS gydag osgled $0.050$ m ac amledd $2.0$ Hz. Cyfrifwch ei gyflymder mwyaf a'i gyflymiad mwyaf.`, R`An object moves with SHM of amplitude $0.050$ m and frequency $2.0$ Hz. Calculate its maximum velocity and maximum acceleration.`],
      a: [["$v_{\\max}$ / m s$^{-1}$", 0.628, 0.003], ["$a_{\\max}$ / m s$^{-2}$", 7.90, 0.03]],
      h: [R`$\omega = 2\pi f$, $v_{\max} = \omega A$, $a_{\max} = \omega^2 A$.`, R`$\omega = 2\pi f$, $v_{\max} = \omega A$, $a_{\max} = \omega^2 A$.`],
      s: [R`$\omega = 4\pi = 12.6$ rad s$^{-1}$`, R`$v_{\max} = 12.6 \times 0.050 = 0.628$ m s$^{-1}$`, R`$a_{\max} = (12.6)^2 \times 0.050 = 7.90$ m s$^{-2}$`] }
  ]);

  Q("p-kinetic", [
    { m: 2, q: [R`Mae $0.050$ mol o nwy ar $300$ K mewn cynhwysydd $1.2 \times 10^{-3}$ m$^3$. Cyfrifwch y gwasgedd a nifer y moleciwlau.`, R`$0.050$ mol of gas at $300$ K is in a $1.2 \times 10^{-3}$ m$^3$ container. Calculate the pressure and the number of molecules.`],
      a: [["$p$ / Pa", 1.04e5, 0.01e5], ["$N$", 3.01e22, 0.01e22]],
      h: [R`$pV = nRT$ ac $N = nN_A$.`, R`$pV = nRT$ and $N = nN_A$.`],
      s: [R`$p = \dfrac{0.050 \times 8.31 \times 300}{1.2 \times 10^{-3}} = 1.04 \times 10^5$ Pa`, R`$N = 0.050 \times 6.02 \times 10^{23} = 3.01 \times 10^{22}$`] },
    { m: 3, q: [R`Cyfrifwch egni cinetig cymedrig moleciwl nitrogen ar $27$ °C, a'i fuanedd isradd sgwâr cymedrig. (màs moleciwl $= 4.65 \times 10^{-26}$ kg)`, R`Calculate the mean kinetic energy of a nitrogen molecule at $27$ °C, and its root mean square speed. (molecule mass $= 4.65 \times 10^{-26}$ kg)`],
      a: [["$\\bar{E}_k$ / J", 6.21e-21, 0.02e-21], ["$c_{\\text{rms}}$ / m s$^{-1}$", 517, 2]],
      h: [R`Trowch i kelvin. $\tfrac{1}{2}m\overline{c^2} = \tfrac{3}{2}kT$.`, R`Convert to kelvin. $\tfrac{1}{2}m\overline{c^2} = \tfrac{3}{2}kT$.`],
      s: [R`$T = 300$ K; $\bar{E}_k = \tfrac{3}{2} \times 1.38 \times 10^{-23} \times 300 = 6.21 \times 10^{-21}$ J`, R`$c_{\text{rms}} = \sqrt{\dfrac{2 \times 6.21 \times 10^{-21}}{4.65 \times 10^{-26}}} = 517$ m s$^{-1}$`] }
  ]);

  Q("p-thermal", [
    { m: 2, q: [R`Faint o egni sydd ei angen i gynhesu $0.50$ kg o ddŵr o $20$ °C i $80$ °C? Pa mor hir fyddai gwresogydd $2.0$ kW yn ei gymryd (dim colledion)? ($c = 4200$ J kg$^{-1}$ K$^{-1}$)`, R`How much energy is needed to heat $0.50$ kg of water from $20$ °C to $80$ °C? How long would a $2.0$ kW heater take (no losses)? ($c = 4200$ J kg$^{-1}$ K$^{-1}$)`],
      a: [["$Q$ / kJ", 126, 0.5], ["$t$ / s", 63, 0.5]],
      h: [R`$Q = mc\Delta\theta$, $t = \dfrac{Q}{P}$.`, R`$Q = mc\Delta\theta$, $t = \dfrac{Q}{P}$.`], s: [R`$Q = 0.50 \times 4200 \times 60 = 126\,000$ J $= 126$ kJ`, R`$t = \dfrac{126\,000}{2000} = 63$ s`] },
    { m: 3, q: [R`Mae $500$ J o wres yn cael ei roi i nwy, sy'n ehangu ar wasgedd cyson o $1.0 \times 10^5$ Pa o $2.0 \times 10^{-3}$ m$^3$. Cyfrifwch y gwaith a wneir gan y nwy a'r newid yn ei egni mewnol.`, R`$500$ J of heat is supplied to a gas, which expands at a constant pressure of $1.0 \times 10^5$ Pa by $2.0 \times 10^{-3}$ m$^3$. Calculate the work done by the gas and the change in its internal energy.`],
      a: [["$W$ / J", 200, 0.5], ["$\\Delta U$ / J", 300, 0.5]],
      h: [R`$W = p\Delta V$ a $\Delta U = Q - W$.`, R`$W = p\Delta V$ and $\Delta U = Q - W$.`], s: [R`$W = 1.0 \times 10^5 \times 2.0 \times 10^{-3} = 200$ J`, R`$\Delta U = 500 - 200 = 300$ J`] }
  ]);

  Q("p-decay", [
    { m: 3, q: [R`Hanner oes ïodin-131 yw $8.0$ diwrnod. Mae gan sampl actifedd cychwynnol o $4.0 \times 10^6$ Bq. Cyfrifwch y cysonyn dadfeilio mewn s$^{-1}$ a'r actifedd ar ôl $20$ diwrnod.`, R`The half-life of iodine-131 is $8.0$ days. A sample has an initial activity of $4.0 \times 10^6$ Bq. Calculate the decay constant in s$^{-1}$ and the activity after $20$ days.`],
      a: [["$\\lambda$ / s$^{-1}$", 1.00e-6, 0.01e-6], ["$A$ / Bq", 7.07e5, 0.03e5]],
      h: [R`$\lambda = \dfrac{\ln 2}{T_{1/2}}$ gyda $T_{1/2}$ mewn eiliadau. $20$ diwrnod $= 2.5$ hanner oes.`, R`$\lambda = \dfrac{\ln 2}{T_{1/2}}$ with $T_{1/2}$ in seconds. $20$ days $= 2.5$ half-lives.`],
      s: [R`$T_{1/2} = 8.0 \times 86\,400 = 6.91 \times 10^5$ s; $\lambda = \dfrac{0.693}{6.91 \times 10^5} = 1.00 \times 10^{-6}$ s$^{-1}$`, R`$A = 4.0 \times 10^6 \times \left(\tfrac{1}{2}\right)^{2.5} = 7.07 \times 10^5$ Bq`] }
  ]);

  Q("p-nuclear", [
    { m: 1, q: [R`Pa niwclid sydd â'r egni clymu fesul niwcleon mwyaf?`, R`Which nuclide has the greatest binding energy per nucleon?`],
      o: [[R`$^{56}$Fe`, R`$^{56}$Fe`], [R`$^{235}$U`, R`$^{235}$U`], [R`$^{4}$He`, R`$^{4}$He`], [R`$^{2}$H`, R`$^{2}$H`]], k: 0,
      h: [R`Meddyliwch am frig y gromlin.`, R`Think of the peak of the curve.`], s: [[R`Mae niwclysau ger haearn-56 ar frig y gromlin, felly nhw yw'r mwyaf sefydlog.`], [R`Nuclei near iron-56 are at the peak of the curve, so they are the most stable.`]] },
    { m: 2, q: [R`Diffyg màs niwclews heliwm-4 yw $0.0304$ u. Cyfrifwch ei egni clymu a'i egni clymu fesul niwcleon mewn MeV. ($1$ u $= 931$ MeV)`, R`The mass defect of a helium-4 nucleus is $0.0304$ u. Calculate its binding energy and its binding energy per nucleon in MeV. ($1$ u $= 931$ MeV)`],
      a: [["$E_B$ / MeV", 28.3, 0.05], ["$E_B / A$ / MeV", 7.08, 0.02]],
      h: [R`Lluoswch â $931$, yna rhannwch â nifer y niwcleonau.`, R`Multiply by $931$, then divide by the number of nucleons.`], s: [R`$E_B = 0.0304 \times 931 = 28.3$ MeV`, R`$\dfrac{28.3}{4} = 7.08$ MeV`] },
    { m: 3, q: [R`Mae pob ymholltiad U-235 yn rhyddhau tua $200$ MeV. Cyfrifwch hyn mewn joules, a nifer yr ymholltiadau bob eiliad sydd eu hangen ar gyfer allbwn thermol o $500$ MW.`, R`Each U-235 fission releases about $200$ MeV. Calculate this in joules, and the number of fissions per second needed for a thermal output of $500$ MW.`],
      a: [["$E$ / J", 3.2e-11, 0.01e-11], ["$N$ / s$^{-1}$", 1.56e19, 0.01e19]],
      h: [R`$1$ MeV $= 1.60 \times 10^{-13}$ J. $N = \dfrac{P}{E}$.`, R`$1$ MeV $= 1.60 \times 10^{-13}$ J. $N = \dfrac{P}{E}$.`],
      s: [R`$E = 200 \times 10^6 \times 1.60 \times 10^{-19} = 3.2 \times 10^{-11}$ J`, R`$N = \dfrac{5.0 \times 10^8}{3.2 \times 10^{-11}} = 1.56 \times 10^{19}$ s$^{-1}$`] }
  ]);

  Q("p-cap", [
    { m: 3, q: [R`Mae cynhwysydd $220$ μF wedi'i wefru i $12$ V yn dadwefru drwy wrthydd $47$ kΩ. Cyfrifwch y cysonyn amser a'r gp ar ôl $15$ s.`, R`A $220$ μF capacitor charged to $12$ V discharges through a $47$ kΩ resistor. Calculate the time constant and the pd after $15$ s.`],
      a: [["$RC$ / s", 10.3, 0.05], ["$V$ / V", 2.81, 0.02]],
      h: [R`$V = V_0 e^{-t/RC}$`, R`$V = V_0 e^{-t/RC}$`], s: [R`$RC = 47 \times 10^3 \times 220 \times 10^{-6} = 10.3$ s`, R`$V = 12e^{-15/10.34} = 2.81$ V`] }
  ]);

  Q("p-fields", [
    { m: 2, q: [R`Mae dau blât paralel $4.0$ cm ar wahân gyda gp o $600$ V rhyngddynt. Cyfrifwch gryfder y maes a'r grym ar electron rhwng y platiau.`, R`Two parallel plates are $4.0$ cm apart with a pd of $600$ V between them. Calculate the field strength and the force on an electron between the plates.`],
      a: [["$E$ / V m$^{-1}$", 15000, 10], ["$F$ / N", 2.4e-15, 0.01e-15]],
      h: [R`$E = \dfrac{V}{d}$ a $F = Eq$.`, R`$E = \dfrac{V}{d}$ and $F = Eq$.`], s: [R`$E = \dfrac{600}{0.040} = 15\,000$ V m$^{-1}$`, R`$F = 15\,000 \times 1.60 \times 10^{-19} = 2.4 \times 10^{-15}$ N`] },
    { m: 3, q: [R`Cyfrifwch gryfder y maes disgyrchiant a'r potensial disgyrchiant $400$ km uwchben arwyneb y Ddaear. ($M = 5.97 \times 10^{24}$ kg, $R_E = 6.37 \times 10^6$ m)`, R`Calculate the gravitational field strength and the gravitational potential $400$ km above the Earth's surface. ($M = 5.97 \times 10^{24}$ kg, $R_E = 6.37 \times 10^6$ m)`],
      a: [["$g$ / N kg$^{-1}$", 8.69, 0.03], ["$V_g$ / J kg$^{-1}$", -5.88e7, 0.02e7]],
      h: [R`Mesurwch $r$ o ganol y Ddaear: $r = 6.77 \times 10^6$ m.`, R`Measure $r$ from the Earth's centre: $r = 6.77 \times 10^6$ m.`],
      s: [R`$g = \dfrac{6.67 \times 10^{-11} \times 5.97 \times 10^{24}}{(6.77 \times 10^6)^2} = 8.69$ N kg$^{-1}$`, R`$V_g = -\dfrac{GM}{r} = -5.88 \times 10^7$ J kg$^{-1}$`] }
  ]);

  Q("p-orbits", [
    { m: 3, q: [R`Mae llinell sbectrol $656.3$ nm o alaeth yn cael ei harsylwi ar $669.4$ nm. Cyfrifwch fuanedd encilio'r alaeth a'i phellter. ($H_0 = 2.2 \times 10^{-18}$ s$^{-1}$)`, R`A $656.3$ nm spectral line from a galaxy is observed at $669.4$ nm. Calculate the galaxy's recession speed and its distance. ($H_0 = 2.2 \times 10^{-18}$ s$^{-1}$)`],
      a: [["$v$ / m s$^{-1}$", 5.99e6, 0.02e6], ["$D$ / m", 2.72e24, 0.02e24]],
      h: [R`$v = \dfrac{\Delta\lambda}{\lambda}c$, yna $D = \dfrac{v}{H_0}$.`, R`$v = \dfrac{\Delta\lambda}{\lambda}c$, then $D = \dfrac{v}{H_0}$.`],
      s: [R`$v = \dfrac{13.1}{656.3} \times 3.00 \times 10^8 = 5.99 \times 10^6$ m s$^{-1}$`, R`$D = \dfrac{5.99 \times 10^6}{2.2 \times 10^{-18}} = 2.72 \times 10^{24}$ m`] },
    { m: 3, q: [R`Mae lloeren mewn orbit cylchol â radiws $4.22 \times 10^7$ m o gwmpas y Ddaear. Cyfrifwch ei buanedd orbitol a'i chyfnod mewn oriau. ($M = 5.97 \times 10^{24}$ kg)`, R`A satellite is in a circular orbit of radius $4.22 \times 10^7$ m around the Earth. Calculate its orbital speed and its period in hours. ($M = 5.97 \times 10^{24}$ kg)`],
      a: [["$v$ / m s$^{-1}$", 3070, 10], ["$T$ / h", 24.0, 0.1]],
      h: [R`$v = \sqrt{\dfrac{GM}{r}}$ a $T = \dfrac{2\pi r}{v}$.`, R`$v = \sqrt{\dfrac{GM}{r}}$ and $T = \dfrac{2\pi r}{v}$.`],
      s: [R`$v = \sqrt{\dfrac{6.67 \times 10^{-11} \times 5.97 \times 10^{24}}{4.22 \times 10^7}} = 3070$ m s$^{-1}$`, [R`$T = \dfrac{2\pi \times 4.22 \times 10^7}{3070} = 8.63 \times 10^4$ s $= 24.0$ h (geosefydlog)`, R`$T = \dfrac{2\pi \times 4.22 \times 10^7}{3070} = 8.63 \times 10^4$ s $= 24.0$ h (geostationary)`]] }
  ]);

  Q("p-mag", [
    { m: 2, q: [R`Mae gwifren $0.25$ m o hyd yn cludo $3.0$ A mewn maes magnetig $0.080$ T. Cyfrifwch y grym arni pan mae ar $90°$ i'r maes, ac ar $30°$ i'r maes.`, R`A $0.25$ m wire carries $3.0$ A in a $0.080$ T magnetic field. Calculate the force on it when it is at $90°$ to the field, and at $30°$ to the field.`],
      a: [["$F_{90°}$ / N", 0.06, 0.0005], ["$F_{30°}$ / N", 0.03, 0.0005]],
      h: [R`$F = BIl\sin\theta$`, R`$F = BIl\sin\theta$`], s: [R`$F = 0.080 \times 3.0 \times 0.25 = 0.060$ N`, R`$F = 0.060 \times \sin 30° = 0.030$ N`] },
    { m: 3, q: [R`Mae proton yn symud ar $2.0 \times 10^6$ m s$^{-1}$ ar ongl sgwâr i faes magnetig $0.50$ T. Cyfrifwch y grym arno a radiws ei lwybr. ($m_p = 1.67 \times 10^{-27}$ kg)`, R`A proton moves at $2.0 \times 10^6$ m s$^{-1}$ at right angles to a $0.50$ T magnetic field. Calculate the force on it and the radius of its path. ($m_p = 1.67 \times 10^{-27}$ kg)`],
      a: [["$F$ / N", 1.6e-13, 0.01e-13], ["$r$ / m", 0.0418, 0.0002]],
      h: [R`$F = Bqv$ a $r = \dfrac{mv}{Bq}$.`, R`$F = Bqv$ and $r = \dfrac{mv}{Bq}$.`],
      s: [R`$F = 0.50 \times 1.60 \times 10^{-19} \times 2.0 \times 10^6 = 1.6 \times 10^{-13}$ N`, R`$r = \dfrac{1.67 \times 10^{-27} \times 2.0 \times 10^6}{0.50 \times 1.60 \times 10^{-19}} = 0.0418$ m`] }
  ]);

  Q("p-induct", [
    { m: 1, q: [R`Mae pegwn gogledd magnet yn cael ei wthio i mewn i un pen coil. Pa begwn sy'n ffurfio ar y pen hwnnw o'r coil?`, R`The north pole of a magnet is pushed into one end of a coil. Which pole forms at that end of the coil?`],
      o: [["Pegwn gogledd", "A north pole"], ["Pegwn de", "A south pole"], ["Dim pegwn", "No pole"], ["Mae'n dibynnu ar y buanedd", "It depends on the speed"]], k: 0,
      h: [R`Deddf Lenz: mae'r cerrynt anwythol yn gwrthwynebu'r newid.`, R`Lenz's law: the induced current opposes the change.`], s: [[R`Mae pegwn gogledd yn ffurfio i wrthyrru'r magnet sy'n nesáu.`], [R`A north pole forms to repel the approaching magnet.`]] },
    { m: 2, q: [R`Mae gan goil $200$ troad ac arwynebedd $4.0 \times 10^{-3}$ m$^2$. Mae'r maes drwyddo'n disgyn o $0.30$ T i sero mewn $0.050$ s. Cyfrifwch y cysylltedd fflwcs cychwynnol a'r g.e.m. anwythol.`, R`A coil has $200$ turns and area $4.0 \times 10^{-3}$ m$^2$. The field through it falls from $0.30$ T to zero in $0.050$ s. Calculate the initial flux linkage and the induced e.m.f.`],
      a: [["$N\\Phi$ / Wb", 0.24, 0.001], ["$E$ / V", 4.8, 0.01]],
      h: [R`$N\Phi = NBA$, $E = \dfrac{\Delta(N\Phi)}{\Delta t}$.`, R`$N\Phi = NBA$, $E = \dfrac{\Delta(N\Phi)}{\Delta t}$.`], s: [R`$N\Phi = 200 \times 0.30 \times 4.0 \times 10^{-3} = 0.24$ Wb`, R`$E = \dfrac{0.24}{0.050} = 4.8$ V`] }
  ]);

  Q("p-optA", [
    { m: 2, q: [R`Gwerth rms y prif gyflenwad yw $230$ V. Cyfrifwch y foltedd brig, a'r cerrynt rms mewn tegell $1.5$ kW.`, R`The rms mains voltage is $230$ V. Calculate the peak voltage, and the rms current in a $1.5$ kW kettle.`],
      a: [["$V_0$ / V", 325, 0.5], ["$I_{\\text{rms}}$ / A", 6.52, 0.02]],
      h: [R`$V_0 = \sqrt{2}V_{\text{rms}}$, $P = I_{\text{rms}}V_{\text{rms}}$.`, R`$V_0 = \sqrt{2}V_{\text{rms}}$, $P = I_{\text{rms}}V_{\text{rms}}$.`], s: [R`$V_0 = \sqrt{2} \times 230 = 325$ V`, R`$I_{\text{rms}} = \dfrac{1500}{230} = 6.52$ A`] },
    { m: 2, q: [R`Cyfrifwch adweithedd cynhwysydd $10$ μF ar $50$ Hz ac ar $500$ Hz.`, R`Calculate the reactance of a $10$ μF capacitor at $50$ Hz and at $500$ Hz.`],
      a: [["$X_{50}$ / Ω", 318, 1], ["$X_{500}$ / Ω", 31.8, 0.1]],
      h: [R`$X_C = \dfrac{1}{2\pi fC}$`, R`$X_C = \dfrac{1}{2\pi fC}$`], s: [R`$X_C = \dfrac{1}{2\pi \times 50 \times 10 \times 10^{-6}} = 318$ Ω`, [R`Deg gwaith yr amledd: $\dfrac{318}{10} = 31.8$ Ω`, R`Ten times the frequency: $\dfrac{318}{10} = 31.8$ Ω`]] },
    { m: 3, q: [R`Mae cylched RCL cyfres yn cynnwys $R = 40$ Ω, $L = 0.20$ H a $C = 50$ μF, gyda chyflenwad $12$ V rms. Cyfrifwch yr amledd cyseiniant a'r cerrynt rms ar gyseiniant.`, R`A series RCL circuit has $R = 40$ Ω, $L = 0.20$ H and $C = 50$ μF, with a $12$ V rms supply. Calculate the resonant frequency and the rms current at resonance.`],
      a: [["$f_0$ / Hz", 50.3, 0.1], ["$I$ / A", 0.30, 0.002]],
      h: [R`$f_0 = \dfrac{1}{2\pi\sqrt{LC}}$. Ar gyseiniant, $Z = R$.`, R`$f_0 = \dfrac{1}{2\pi\sqrt{LC}}$. At resonance, $Z = R$.`],
      s: [R`$f_0 = \dfrac{1}{2\pi\sqrt{0.20 \times 50 \times 10^{-6}}} = 50.3$ Hz`, R`$I = \dfrac{12}{40} = 0.30$ A`] }
  ]);

  Q("p-optB", [
    { m: 2, q: [R`Ar gyfer meinwe meddal, $\rho = 1060$ kg m$^{-3}$ a $c = 1540$ m s$^{-1}$. Cyfrifwch ei rwystriant acwstig. Rhwystriant asgwrn yw $7.8 \times 10^6$ kg m$^{-2}$ s$^{-1}$: pa ffracsiwn o'r arddwysedd sy'n cael ei adlewyrchu wrth y ffin meinwe–asgwrn?`, R`For soft tissue, $\rho = 1060$ kg m$^{-3}$ and $c = 1540$ m s$^{-1}$. Calculate its acoustic impedance. Bone's impedance is $7.8 \times 10^6$ kg m$^{-2}$ s$^{-1}$: what fraction of the intensity is reflected at the tissue–bone boundary?`],
      a: [["$Z$ / kg m$^{-2}$ s$^{-1}$", 1.63e6, 0.01e6], ["$I_r / I_0$", 0.43, 0.005]],
      h: [R`$Z = \rho c$; $\dfrac{I_r}{I_0} = \left(\dfrac{Z_2 - Z_1}{Z_2 + Z_1}\right)^2$.`, R`$Z = \rho c$; $\dfrac{I_r}{I_0} = \left(\dfrac{Z_2 - Z_1}{Z_2 + Z_1}\right)^2$.`],
      s: [R`$Z = 1060 \times 1540 = 1.63 \times 10^6$ kg m$^{-2}$ s$^{-1}$`, R`$\left(\dfrac{7.8 - 1.63}{7.8 + 1.63}\right)^2 = 0.43$`] },
    { m: 2, q: [R`Mae tiwb pelydr X yn gweithio ar $80$ kV. Cyfrifwch egni mwyaf ffoton pelydr X a'r donfedd leiaf.`, R`An X-ray tube operates at $80$ kV. Calculate the maximum X-ray photon energy and the minimum wavelength.`],
      a: [["$E$ / J", 1.28e-14, 0.01e-14], ["$\\lambda_{\\min}$ / m", 1.55e-11, 0.01e-11]],
      h: [R`$E = eV$, yna $\lambda = \dfrac{hc}{E}$.`, R`$E = eV$, then $\lambda = \dfrac{hc}{E}$.`],
      s: [R`$E = 1.60 \times 10^{-19} \times 80 \times 10^3 = 1.28 \times 10^{-14}$ J`, R`$\lambda_{\min} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{1.28 \times 10^{-14}} = 1.55 \times 10^{-11}$ m`] },
    { m: 2, q: [R`Cyfernod gwanhad meinwe ar gyfer paladr pelydr X yw $0.35$ cm$^{-1}$. Pa ganran o'r arddwysedd sy'n mynd drwy $4.0$ cm o feinwe? Beth yw'r trwch hanner gwerth?`, R`The attenuation coefficient of tissue for an X-ray beam is $0.35$ cm$^{-1}$. What percentage of the intensity passes through $4.0$ cm of tissue? What is the half-value thickness?`],
      a: [["Canran / %|Percentage / %", 24.7, 0.2], ["$x_{1/2}$ / cm", 1.98, 0.01]],
      h: [R`$I = I_0 e^{-\mu x}$; trwch hanner gwerth $= \dfrac{\ln 2}{\mu}$.`, R`$I = I_0 e^{-\mu x}$; half-value thickness $= \dfrac{\ln 2}{\mu}$.`],
      s: [R`$e^{-0.35 \times 4.0} = e^{-1.4} = 0.247 \Rightarrow 24.7\%$`, R`$x_{1/2} = \dfrac{0.693}{0.35} = 1.98$ cm`] }
  ]);

  Q("p-optC", [
    { m: 2, q: [R`Mae pêl yn cael ei gollwng o $2.0$ m ac yn bownsio i $1.28$ m. Cyfrifwch y cyfernod adfer a buanedd y bêl yn syth ar ôl y bownsio.`, R`A ball is dropped from $2.0$ m and bounces to $1.28$ m. Calculate the coefficient of restitution and the ball's speed just after the bounce.`],
      a: [["$e$", 0.8, 0.005], ["$v$ / m s$^{-1}$", 5.01, 0.02]],
      h: [R`$e = \sqrt{\dfrac{h_2}{h_1}}$; $v = \sqrt{2gh_2}$.`, R`$e = \sqrt{\dfrac{h_2}{h_1}}$; $v = \sqrt{2gh_2}$.`], s: [R`$e = \sqrt{\dfrac{1.28}{2.0}} = 0.80$`, R`$v = \sqrt{2 \times 9.81 \times 1.28} = 5.01$ m s$^{-1}$`] },
    { m: 2, q: [R`Mae seiclwr yn teithio ar $12$ m s$^{-1}$. $\rho_{\text{aer}} = 1.2$ kg m$^{-3}$, $C_D = 0.90$ ac $A = 0.45$ m$^2$. Cyfrifwch y grym llusg a'r pŵer sydd ei angen i'w oresgyn.`, R`A cyclist travels at $12$ m s$^{-1}$. $\rho_{\text{air}} = 1.2$ kg m$^{-3}$, $C_D = 0.90$ and $A = 0.45$ m$^2$. Calculate the drag force and the power needed to overcome it.`],
      a: [["$F_D$ / N", 35.0, 0.1], ["$P$ / W", 420, 1]],
      h: [R`$F_D = \tfrac{1}{2}\rho C_D A v^2$ a $P = Fv$.`, R`$F_D = \tfrac{1}{2}\rho C_D A v^2$ and $P = Fv$.`], s: [R`$F_D = \tfrac{1}{2} \times 1.2 \times 0.90 \times 0.45 \times 12^2 = 35.0$ N`, R`$P = 35.0 \times 12 = 420$ W`] },
    { m: 3, q: [R`Mae sglefrwraig â moment inertia $3.0$ kg m$^2$ yn troelli ar $2.0$ cylchdro yr eiliad. Mae'n tynnu ei breichiau i mewn nes bod $I = 1.2$ kg m$^2$. Cyfrifwch ei chyfradd troelli newydd a'r cynnydd yn ei hegni cinetig cylchdro.`, R`A skater with moment of inertia $3.0$ kg m$^2$ spins at $2.0$ revolutions per second. She pulls her arms in until $I = 1.2$ kg m$^2$. Calculate her new spin rate and the increase in her rotational kinetic energy.`],
      a: [["$f$ / cylchdro s$^{-1}$|$f$ / rev s$^{-1}$", 5.0, 0.02], ["$\\Delta E_k$ / J", 355, 2]],
      h: [R`Cadwraeth momentwm onglaidd: $I_1\omega_1 = I_2\omega_2$. $E_k = \tfrac{1}{2}I\omega^2$.`, R`Conservation of angular momentum: $I_1\omega_1 = I_2\omega_2$. $E_k = \tfrac{1}{2}I\omega^2$.`],
      s: [R`$3.0 \times 2.0 = 1.2f_2 \Rightarrow f_2 = 5.0$ s$^{-1}$`, R`$\omega_1 = 4\pi$, $\omega_2 = 10\pi$ rad s$^{-1}$`, R`$\Delta E_k = \tfrac{1}{2}(1.2)(10\pi)^2 - \tfrac{1}{2}(3.0)(4\pi)^2 = 592 - 237 = 355$ J`] }
  ]);

  Q("p-optD", [
    { m: 2, q: [R`Mae gan dyrbin gwynt lafnau $40$ m o hyd. Buanedd y gwynt yw $10$ m s$^{-1}$ a $\rho_{\text{aer}} = 1.2$ kg m$^{-3}$. Cyfrifwch y pŵer yn y gwynt sy'n pasio drwy'r llafnau mewn MW, a'r allbwn os yw'r tyrbin $40\%$ yn effeithlon.`, R`A wind turbine has $40$ m blades. The wind speed is $10$ m s$^{-1}$ and $\rho_{\text{air}} = 1.2$ kg m$^{-3}$. Calculate the power in the wind passing through the blades in MW, and the output if the turbine is $40\%$ efficient.`],
      a: [["$P$ / MW", 3.02, 0.01], ["$P_{\\text{allan}}$ / MW|$P_{\\text{out}}$ / MW", 1.21, 0.01]],
      h: [R`$P = \tfrac{1}{2}\rho A v^3$ gydag $A = \pi r^2$.`, R`$P = \tfrac{1}{2}\rho A v^3$ with $A = \pi r^2$.`], s: [R`$A = \pi \times 40^2 = 5030$ m$^2$`, R`$P = \tfrac{1}{2} \times 1.2 \times 5030 \times 10^3 = 3.02 \times 10^6$ W`, R`$0.40 \times 3.02 = 1.21$ MW`] },
    { m: 2, q: [R`Mae dŵr yn llifo drwy orsaf trydan dŵr ar $20$ m$^3$ s$^{-1}$ gydag uchder disgyn o $50$ m. Cyfrifwch y pŵer mewnbwn mewn MW, a'r allbwn ar $85\%$ effeithlonrwydd. ($\rho = 1000$ kg m$^{-3}$)`, R`Water flows through a hydroelectric station at $20$ m$^3$ s$^{-1}$ with a head of $50$ m. Calculate the input power in MW, and the output at $85\%$ efficiency. ($\rho = 1000$ kg m$^{-3}$)`],
      a: [["$P$ / MW", 9.81, 0.02], ["$P_{\\text{allan}}$ / MW|$P_{\\text{out}}$ / MW", 8.34, 0.02]],
      h: [R`Màs bob eiliad $= \rho \times 20$; $P = \dfrac{m}{t}gh$.`, R`Mass per second $= \rho \times 20$; $P = \dfrac{m}{t}gh$.`], s: [R`$P = 1000 \times 20 \times 9.81 \times 50 = 9.81 \times 10^6$ W`, R`$0.85 \times 9.81 = 8.34$ MW`] },
    { m: 2, q: [R`Mae gan wal arwynebedd $12$ m$^2$, trwch $0.25$ m a dargludedd thermol $0.80$ W m$^{-1}$ K$^{-1}$. Y gwahaniaeth tymheredd ar ei thraws yw $15$ K. Cyfrifwch gyfradd llif gwres a'r egni sy'n cael ei golli mewn diwrnod.`, R`A wall has area $12$ m$^2$, thickness $0.25$ m and thermal conductivity $0.80$ W m$^{-1}$ K$^{-1}$. The temperature difference across it is $15$ K. Calculate the rate of heat flow and the energy lost in a day.`],
      a: [["$P$ / W", 576, 1], ["$E$ / J", 4.98e7, 0.02e7]],
      h: [R`$\dfrac{\Delta Q}{\Delta t} = AK\dfrac{\Delta\theta}{\Delta x}$; $1$ diwrnod $= 86\,400$ s.`, R`$\dfrac{\Delta Q}{\Delta t} = AK\dfrac{\Delta\theta}{\Delta x}$; $1$ day $= 86\,400$ s.`],
      s: [R`$\dfrac{\Delta Q}{\Delta t} = 12 \times 0.80 \times \dfrac{15}{0.25} = 576$ W`, R`$E = 576 \times 86\,400 = 4.98 \times 10^7$ J`] }
  ]);

  Q("p-practical", [
    { m: 2, q: [R`Diamedr gwifren yw $0.38 \pm 0.01$ mm. Cyfrifwch yr ansicrwydd canrannol yn y diamedr ac yn yr arwynebedd trawstoriad.`, R`A wire's diameter is $0.38 \pm 0.01$ mm. Calculate the percentage uncertainty in the diameter and in the cross-sectional area.`],
      a: [["$\\%U(d)$ / %", 2.63, 0.02], ["$\\%U(A)$ / %", 5.26, 0.03]],
      h: [R`$A \propto d^2$, felly dyblwch yr ansicrwydd canrannol.`, R`$A \propto d^2$, so double the percentage uncertainty.`], s: [R`$\dfrac{0.01}{0.38} \times 100 = 2.63\%$`, R`$2 \times 2.63 = 5.26\%$`] },
    { m: 2, q: [R`Mae dau hyd yn cael eu mesur fel $1.250 \pm 0.002$ m a $0.840 \pm 0.002$ m. Cyfrifwch yr ansicrwydd absoliwt yn eu gwahaniaeth a'r ansicrwydd canrannol.`, R`Two lengths are measured as $1.250 \pm 0.002$ m and $0.840 \pm 0.002$ m. Calculate the absolute uncertainty in their difference and the percentage uncertainty.`],
      a: [["$\\Delta$ / m", 0.004, 0.0001], ["Canran / %|Percentage / %", 0.98, 0.01]],
      h: [R`Wrth dynnu, adiwch yr ansicrwydd absoliwt.`, R`When subtracting, add the absolute uncertainties.`],
      s: [R`$1.250 - 0.840 = 0.410$ m, $\pm (0.002 + 0.002) = \pm 0.004$ m`, R`$\dfrac{0.004}{0.410} \times 100 = 0.98\%$`] }
  ]);
})();
