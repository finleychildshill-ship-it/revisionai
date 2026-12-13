// A2 Physics lessons rebuilt as v2 notes with interactive graphs (ix: "shm" | "cap" | "field" | "material").
// Each lesson: concept → mathematical relationship → interpretation (symbols) → interactive graph → worked example → checks
// that test interpretation and evaluation, not only substitution.
window.LESSONS = Object.assign(window.LESSONS || {}, {
  // ======================= SIMPLE HARMONIC MOTION =======================
  "p-shm": { parts: [
    { t: ["Beth yw mudiant harmonig syml?", "What is simple harmonic motion?"], steps: [
      { h: ["Deall y cysonyn", "Understanding the concept"], r: [R`Tynnwch fàs ar sbring i lawr a'i ollwng. Mae'n symud i fyny ac i lawr o gwmpas ei **safle ecwilibriwm** (lle byddai'n gorffwys). Pryd bynnag mae'r màs wedi'i ddadleoli, mae **grym adfer** yn ei dynnu'n ôl tuag at y canol.

Mae'r mudiant yn **fudiant harmonig syml (MHS)** os yw dau beth yn wir:
1. mae'r cyflymiad mewn **cyfrannedd** â'r dadleoliad o'r safle ecwilibriwm;
2. mae'r cyflymiad bob amser yn pwyntio **tuag at** y safle ecwilibriwm (yn groes i'r dadleoliad).`, R`Pull a mass on a spring down and let go. It moves up and down about its **equilibrium position** (where it would rest). Whenever the mass is displaced, a **restoring force** pulls it back towards the centre.

The motion is **simple harmonic motion (SHM)** if two things are true:
1. the acceleration is **proportional** to the displacement from the equilibrium position;
2. the acceleration always points **towards** the equilibrium position (opposite to the displacement).`],
        key: [["dadleoliad", "displacement", "Pellter o'r safle ecwilibriwm, gyda chyfeiriad (fector).", "Distance from the equilibrium position, with a direction (vector)."], ["osgled", "amplitude", R`Y dadleoliad **mwyaf**, $A$.`, R`The **maximum** displacement, $A$.`], ["cyfnod", "period", R`Amser un osgiliad cyflawn, $T$.`, R`Time for one complete oscillation, $T$.`], ["grym adfer", "restoring force", "Grym sy'n pwyntio'n ôl tuag at y safle ecwilibriwm.", "A force pointing back towards the equilibrium position."]] },
      { h: ["Y berthynas fathemategol", "The mathematical relationship"], r: [R`Mae'r ddau amod yn un hafaliad:

$$a = -\omega^2 x$$

Mae'r arwydd minws yn dweud bod $a$ a $x$ bob amser mewn cyfeiriadau **dirgroes**. Mae $\omega^2$ yn gysonyn positif, felly mae $a \propto x$.`, R`Both conditions are one equation:

$$a = -\omega^2 x$$

The minus sign says $a$ and $x$ are always in **opposite** directions. $\omega^2$ is a positive constant, so $a \propto x$.`],
        sym: [[R`$a$`, "cyflymiad", "acceleration", R`m s$^{-2}$`], [R`$x$`, "dadleoliad o'r safle ecwilibriwm", "displacement from equilibrium", "m"], [R`$\omega$`, R`amledd onglaidd, $\omega = 2\pi f = \dfrac{2\pi}{T}$`, R`angular frequency, $\omega = 2\pi f = \dfrac{2\pi}{T}$`, R`rad s$^{-1}$`], [R`$T$`, "cyfnod", "period", "s"]] },
      { mc: [R`Pa un o'r rhain sy'n disgrifio MHS?`, R`Which of these describes SHM?`], o: [[R`$a = -25x$`, R`$a = -25x$`], [R`$a = 25x$`, R`$a = 25x$`], [R`$a = -25x^2$`, R`$a = -25x^2$`]], k: 0, w: [R`Rhaid i $a$ fod mewn cyfrannedd â $x$ **a** dirgroes iddo. Mae $a = 25x$ yn gwthio i ffwrdd; nid yw $x^2$ yn gyfrannedd. Yma $\omega^2 = 25$, felly $\omega = 5$ rad s$^{-1}$.`, R`$a$ must be proportional to $x$ **and** opposite to it. $a = 25x$ pushes away; $x^2$ is not proportional. Here $\omega^2 = 25$, so $\omega = 5$ rad s$^{-1}$.`] }
    ] },
    { t: ["Graffiau dadleoliad, cyflymder a chyflymiad", "Displacement, velocity and acceleration graphs"], steps: [
      { h: ["Yr hafaliadau", "The equations"], r: [R`Os yw'r màs yn cael ei ryddhau o $x = A$ ar $t = 0$:

$$x = A\cos\omega t \qquad v = -A\omega\sin\omega t \qquad a = -A\omega^2\cos\omega t$$

Mae'r tri'n donnau o'r **un cyfnod**. Mae $v$ **chwarter cylchred** ($\tfrac{\pi}{2}$) allan o gyfnod â $x$, ac mae $a$ **hanner cylchred** ($\pi$) allan o gyfnod â $x$.`, R`If the mass is released from $x = A$ at $t = 0$:

$$x = A\cos\omega t \qquad v = -A\omega\sin\omega t \qquad a = -A\omega^2\cos\omega t$$

All three are waves with the **same period**. $v$ is **a quarter of a cycle** ($\tfrac{\pi}{2}$) out of phase with $x$, and $a$ is **half a cycle** ($\pi$) out of phase with $x$.`] },
      { h: ["Archwiliwch y graffiau", "Explore the graphs"], r: [R`Llusgwch yr amser neu pwyswch **Chwarae**. Gwyliwch y tri dot yn symud gyda'i gilydd, a'r saethau uwchben y màs: glas = dadleoliad, coch = cyflymiad.`, R`Drag the time or press **Play**. Watch the three dots move together, and the arrows above the mass: blue = displacement, red = acceleration.`], ix: "shm" },
      { h: ["Beth mae hyn yn ei olygu?", "What does this mean?"], r: [R`- **Graddiant** y graff $x$–$t$ yw'r cyflymder. Lle mae $x$ ar ei uchaf (graddiant sero), $v = 0$.
- **Graddiant** y graff $v$–$t$ yw'r cyflymiad. Lle mae $v$ ar ei fwyaf, $a = 0$.
- Mae'r graff $a$–$t$ yn ddrych o'r graff $x$–$t$: dyna'r arwydd minws yn $a = -\omega^2 x$.

$$v_{\max} = A\omega \qquad a_{\max} = A\omega^2 \qquad v = \pm\omega\sqrt{A^2 - x^2}$$`, R`- The **gradient** of the $x$–$t$ graph is the velocity. Where $x$ is at a peak (zero gradient), $v = 0$.
- The **gradient** of the $v$–$t$ graph is the acceleration. Where $v$ is greatest, $a = 0$.
- The $a$–$t$ graph is a mirror image of the $x$–$t$ graph: that is the minus sign in $a = -\omega^2 x$.

$$v_{\max} = A\omega \qquad a_{\max} = A\omega^2 \qquad v = \pm\omega\sqrt{A^2 - x^2}$$`] },
      { mc: [R`Ar y graff $x$–$t$, mae'r graff yn croesi'r echelin $t$ ac yn mynd **i lawr**. Beth yw'r cyflymder a'r cyflymiad ar y foment honno?`, R`On the $x$–$t$ graph, the curve crosses the $t$-axis going **downwards**. What are the velocity and acceleration at that moment?`], o: [[R`$v$ negatif mwyaf, $a = 0$`, R`maximum negative $v$, $a = 0$`], [R`$v = 0$, $a$ negatif mwyaf`, R`$v = 0$, maximum negative $a$`], [R`$v = 0$, $a = 0$`, R`$v = 0$, $a = 0$`]], k: 0, w: [R`Mae $x = 0$, felly $a = -\omega^2 \times 0 = 0$. Y graddiant yw'r mwyaf serth ac yn negatif, felly $v$ yw'r negatif mwyaf.`, R`$x = 0$, so $a = -\omega^2 \times 0 = 0$. The gradient is steepest and negative, so $v$ is maximum negative.`] }
    ] },
    { t: ["Sbringiau, pendilau ac egni", "Springs, pendulums and energy"], steps: [
      { h: ["Dau osgiliadur pwysig", "Two important oscillators"], r: [R`$$T = 2\pi\sqrt{\frac{m}{k}} \qquad\qquad T = 2\pi\sqrt{\frac{l}{g}}$$

Màs ar sbring (chwith); pendil syml ar **onglau bach** (dde). Sylwch: **nid yw $T$ yn dibynnu ar yr osgled** (dyna ystyr *isocronaidd*). Nid yw cyfnod pendil yn dibynnu ar y màs chwaith.

**Cyfyngiad y model:** dim ond ar gyfer onglau bach (llai na tua $10°$) mae'r pendil yn MHS, gan fod $\sin\theta \approx \theta$ yno yn unig.`, R`$$T = 2\pi\sqrt{\frac{m}{k}} \qquad\qquad T = 2\pi\sqrt{\frac{l}{g}}$$

Mass on a spring (left); simple pendulum at **small angles** (right). Note: **$T$ does not depend on the amplitude** (that is what *isochronous* means). A pendulum's period doesn't depend on its mass either.

**Limitation of the model:** the pendulum is only SHM for small angles (less than about $10°$), because only there is $\sin\theta \approx \theta$.`] },
      { h: ["Egni mewn MHS", "Energy in SHM"], r: [R`Heb wanychu, mae cyfanswm yr egni yn **gyson**. Mae'n cael ei **drosglwyddo** yn ôl ac ymlaen rhwng egni cinetig ac egni potensial:

$$E_{\text{cyfanswm}} = \tfrac{1}{2}m\omega^2A^2$$

Yn y canol mae'r egni i gyd yn ginetig; ar yr osgled mae'r cyfan yn botensial. Mae'r egni cyfanswm mewn cyfrannedd ag $A^2$: dyblu'r osgled, pedair gwaith yr egni.`, R`With no damping, the total energy is **constant**. It is **transferred** back and forth between kinetic and potential energy:

$$E_{\text{total}} = \tfrac{1}{2}m\omega^2A^2$$

At the centre it is all kinetic; at the amplitude it is all potential. Total energy is proportional to $A^2$: double the amplitude, four times the energy.`] },
      { ex: [R`Mae màs $0.40$ kg ar sbring yn osgiliadu gydag osgled $0.050$ m a chyfnod $0.80$ s. Darganfyddwch (a) y buanedd mwyaf, (b) y cyflymiad mwyaf.`, R`A $0.40$ kg mass on a spring oscillates with amplitude $0.050$ m and period $0.80$ s. Find (a) the maximum speed, (b) the maximum acceleration.`], s: [[R`$\omega = \dfrac{2\pi}{T} = \dfrac{2\pi}{0.80} = 7.85$ rad s$^{-1}$`, R`(a) $v_{\max} = A\omega = 0.050 \times 7.85 = 0.39$ m s$^{-1}$`, R`(b) $a_{\max} = A\omega^2 = 0.050 \times 7.85^2 = 3.1$ m s$^{-2}$`, R`$v_{\max} = 0.39$ m s$^{-1}$, $a_{\max} = 3.1$ m s$^{-2}$`], [R`$\omega = \dfrac{2\pi}{T} = \dfrac{2\pi}{0.80} = 7.85$ rad s$^{-1}$`, R`(a) $v_{\max} = A\omega = 0.050 \times 7.85 = 0.39$ m s$^{-1}$`, R`(b) $a_{\max} = A\omega^2 = 0.050 \times 7.85^2 = 3.1$ m s$^{-2}$`, R`$v_{\max} = 0.39$ m s$^{-1}$, $a_{\max} = 3.1$ m s$^{-2}$`]] },
      { mc: [R`Mae myfyriwr yn mesur cyfnod pendil gydag osgled o $40°$ ac yn cael gwerth $g$ sy'n rhy isel. Beth yw'r esboniad gorau?`, R`A student times a pendulum with an amplitude of $40°$ and gets a value of $g$ that is too low. What is the best explanation?`], o: [["Ar ongl fawr nid yw'r mudiant yn MHS; mae'r cyfnod go iawn yn hirach na $2\\pi\\sqrt{l/g}$", "At a large angle the motion is not SHM; the real period is longer than $2\\pi\\sqrt{l/g}$"], ["Roedd màs y bob yn rhy fawr", "The bob's mass was too large"], ["Mae'r cyfnod yn dibynnu ar yr osgled ar onglau bach", "The period depends on amplitude at small angles"]], k: 0, w: [R`Mae $T$ mesuredig rhy fawr yn rhoi $g = \dfrac{4\pi^2 l}{T^2}$ rhy fach. Gwerthuso: defnyddiwch osgled llai na $10°$.`, R`A measured $T$ that is too large gives $g = \dfrac{4\pi^2 l}{T^2}$ too small. Evaluation: use an amplitude below $10°$.`] }
    ] },
    { t: ["Gwanychu a chyseiniant", "Damping and resonance"], steps: [
      { h: ["Gwanychu", "Damping"], r: [R`Mae **gwanychu** yn trosglwyddo egni o'r osgiliadur i'r amgylchedd (fel arfer yn egni thermol), felly mae'r osgled yn lleihau.
- **Gwanychu ysgafn:** llawer o osgiliadau, osgled yn lleihau'n raddol.
- **Gwanychu critigol:** dychwelyd i ecwilibriwm yn yr amser **byrraf** heb osgiliadu.
- **Gor-wanychu:** dim osgiliadu, ond yn dychwelyd yn araf.`, R`**Damping** transfers energy from the oscillator to the surroundings (usually as thermal energy), so the amplitude decreases.
- **Light damping:** many oscillations, amplitude falls gradually.
- **Critical damping:** returns to equilibrium in the **shortest** time without oscillating.
- **Overdamping:** no oscillation, but returns slowly.`] },
      { h: ["Osgiliadau gorfod a chyseiniant", "Forced oscillations and resonance"], r: [R`Os yw grym allanol yn gyrru'r system ar amledd $f$, mae'r osgled ar ei **fwyaf** pan fo $f$ yn hafal i'r **amledd naturiol** $f_0$. Dyma **gyseiniant**. Mae mwy o wanychu yn gwneud brig y gromlin yn **is ac yn lletach**, ac yn ei symud ychydig i amledd is.`, R`If an external force drives the system at frequency $f$, the amplitude is **greatest** when $f$ equals the **natural frequency** $f_0$. This is **resonance**. More damping makes the peak **lower and broader**, and shifts it slightly to a lower frequency.`] },
      { mc: [R`Pam mae siocleddfwyr car wedi'u gwanychu'n **gritigol** (yn fras)?`, R`Why are car shock absorbers (roughly) **critically** damped?`], o: [["I ddychwelyd i ecwilibriwm gyflymaf heb fownsio", "To return to equilibrium fastest without bouncing"], ["I gynyddu'r osgled ar gyseiniant", "To increase the amplitude at resonance"], ["I godi amledd naturiol y car", "To raise the car's natural frequency"]], k: 0, w: [R`Mae gwanychu ysgafn yn bownsio; mae gor-wanychu'n rhy araf i ddelio â'r twll nesaf.`, R`Light damping bounces; overdamping is too slow to cope with the next bump.`] }
    ] }
  ] },

  // ======================= CAPACITANCE =======================
  "p-cap": { parts: [
    { t: ["Storio gwefr", "Storing charge"], steps: [
      { h: ["Deall y cysyniad", "Understanding the concept"], r: [R`Dau blât dargludol gyda **deuelectrig** (ynysydd) rhyngddynt yw cynhwysydd. Pan fydd wedi'i gysylltu â batri, mae electronau'n cael eu gwthio **ar** un plât ac yn cael eu tynnu **oddi ar** y llall. Mae'r platiau'n cario gwefrau $+Q$ a $-Q$. Does dim gwefr yn croesi'r bwlch.

Mae'r gwefru'n stopio pan fo'r gp ar draws y cynhwysydd yn hafal i emg y batri.`, R`A capacitor is two conducting plates with a **dielectric** (insulator) between them. When connected to a battery, electrons are pushed **onto** one plate and pulled **off** the other. The plates carry charges $+Q$ and $-Q$. No charge crosses the gap.

Charging stops when the pd across the capacitor equals the battery's emf.`],
        key: [["cynhwysiant", "capacitance", R`Gwefr wedi'i storio fesul folt: $C = \dfrac{Q}{V}$.`, R`Charge stored per volt: $C = \dfrac{Q}{V}$.`], ["deuelectrig", "dielectric", "Ynysydd rhwng y platiau sy'n cynyddu'r cynhwysiant.", "An insulator between the plates that increases the capacitance."], ["ffarad", "farad", R`$1$ F $= 1$ C V$^{-1}$. Mae cynwysyddion go iawn yn aml yn μF neu nF.`, R`$1$ F $= 1$ C V$^{-1}$. Real capacitors are often μF or nF.`]] },
      { h: ["Y berthynas fathemategol", "The mathematical relationship"], r: [R`$$C = \frac{Q}{V} \qquad\qquad C = \frac{\varepsilon_0\varepsilon_r A}{d}$$

Mae platiau mwy a bwlch llai yn rhoi cynhwysiant mwy.

**Egni:** mae'r graff $Q$–$V$ yn llinell syth drwy'r tarddbwynt, ac mae'r egni sydd wedi'i storio = arwynebedd oddi tano:

$$U = \tfrac{1}{2}QV = \tfrac{1}{2}CV^2 = \frac{Q^2}{2C}$$`, R`$$C = \frac{Q}{V} \qquad\qquad C = \frac{\varepsilon_0\varepsilon_r A}{d}$$

Larger plates and a smaller gap give a larger capacitance.

**Energy:** the $Q$–$V$ graph is a straight line through the origin, and the energy stored = the area under it:

$$U = \tfrac{1}{2}QV = \tfrac{1}{2}CV^2 = \frac{Q^2}{2C}$$`],
        sym: [[R`$Q$`, "gwefr ar un plât", "charge on one plate", "C"], [R`$V$`, "gp ar draws y cynhwysydd", "pd across the capacitor", "V"], [R`$\varepsilon_0$`, "permitifedd gofod rhydd", "permittivity of free space", R`F m$^{-1}$`], [R`$\varepsilon_r$`, "permitifedd cymharol (dim uned)", "relative permittivity (no unit)", "—"], [R`$A$, $d$`, "arwynebedd gorgyffwrdd y platiau; bwlch", "overlapping plate area; gap", R`m$^2$, m`]] },
      { mc: [R`Pam $U = \tfrac{1}{2}QV$ ac nid $QV$?`, R`Why is $U = \tfrac{1}{2}QV$ and not $QV$?`], o: [["Wrth wefru, mae'r gp yn codi o $0$ i $V$, felly mae'r gp cymedrig yn $\\tfrac{1}{2}V$", "During charging the pd rises from $0$ to $V$, so the average pd is $\\tfrac{1}{2}V$"], ["Mae hanner yr egni'n cael ei golli fel gwres bob amser", "Half the energy is always lost as heat"], ["Dim ond un plât sy'n storio egni", "Only one plate stores energy"]], k: 0, w: [R`Arwynebedd triongl o dan y graff $Q$–$V$. (Mae'n wir hefyd bod yr un faint o egni'n cael ei drosglwyddo yn y gwrthydd wrth wefru o fatri, ond nid dyna'r rheswm dros y $\tfrac{1}{2}$ yn $U$.)`, R`The triangle's area under the $Q$–$V$ graph. (It is also true that the same amount of energy is transferred in the resistor when charging from a battery, but that is not why $U$ has the $\tfrac{1}{2}$.)`] }
    ] },
    { t: ["Gwefru a dadwefru drwy wrthydd", "Charging and discharging through a resistor"], steps: [
      { h: ["Pam mae'n esbonyddol?", "Why is it exponential?"], r: [R`Wrth **ddadwefru**, mae'r cerrynt $I = \dfrac{V}{R}$. Wrth i'r wefr leihau, mae $V$ yn lleihau, felly mae'r cerrynt yn lleihau, felly mae'r wefr yn lleihau'n **arafach**. Mae cyfradd y newid mewn cyfrannedd â'r swm sydd ar ôl: dyna ddiffiniad **dadfeiliad esbonyddol**.

$$Q = Q_0e^{-t/RC} \qquad V = V_0e^{-t/RC} \qquad I = I_0e^{-t/RC}$$`, R`When **discharging**, the current $I = \dfrac{V}{R}$. As the charge falls, $V$ falls, so the current falls, so the charge falls **more slowly**. The rate of change is proportional to the amount left: that is the definition of **exponential decay**.

$$Q = Q_0e^{-t/RC} \qquad V = V_0e^{-t/RC} \qquad I = I_0e^{-t/RC}$$`] },
      { h: ["Y cysonyn amser", "The time constant"], r: [R`Mae $RC$ ag unedau eiliadau, a'i enw yw'r **cysonyn amser** $\tau$.
- Ar ôl **un** $RC$ wrth ddadwefru, $e^{-1} = 0.37$: mae **37%** ar ôl.
- Ar ôl **un** $RC$ wrth wefru, mae'r gp wedi codi i **63%** o $V_0$: $V = V_0(1 - e^{-t/RC})$.
- Ar ôl tua $5RC$, mae'r broses wedi gorffen i bob pwrpas (llai nag 1% ar ôl).
- Amser hanner: $t_{1/2} = RC\ln 2 \approx 0.69RC$.`, R`$RC$ has units of seconds, and is called the **time constant** $\tau$.
- After **one** $RC$ when discharging, $e^{-1} = 0.37$: **37%** is left.
- After **one** $RC$ when charging, the pd has risen to **63%** of $V_0$: $V = V_0(1 - e^{-t/RC})$.
- After about $5RC$, the process is effectively finished (less than 1% left).
- Half-time: $t_{1/2} = RC\ln 2 \approx 0.69RC$.`] },
      { h: ["Archwiliwch y graff", "Explore the graph"], r: [R`Newidiwch $R$ a $C$. Sylwch mai dim ond y **lluoswm** $RC$ sy'n newid siâp y gromlin, a bod y pwynt $t = RC$ bob amser ar 37% (dadwefru) neu 63% (gwefru).`, R`Change $R$ and $C$. Notice that only the **product** $RC$ changes the shape of the curve, and the point $t = RC$ is always at 37% (discharging) or 63% (charging).`], ix: "cap" },
      { ex: [R`Mae cynhwysydd $470$ μF, wedi'i wefru i $9.0$ V, yn dadwefru drwy wrthydd $22$ kΩ. Darganfyddwch y gp ar ôl $15$ s.`, R`A $470$ μF capacitor, charged to $9.0$ V, discharges through a $22$ kΩ resistor. Find the pd after $15$ s.`], s: [[R`$RC = 22 \times 10^3 \times 470 \times 10^{-6} = 10.3$ s`, R`$V = 9.0\,e^{-15/10.3} = 9.0 \times 0.233$`, R`$V = 2.1$ V`], [R`$RC = 22 \times 10^3 \times 470 \times 10^{-6} = 10.3$ s`, R`$V = 9.0\,e^{-15/10.3} = 9.0 \times 0.233$`, R`$V = 2.1$ V`]] }
    ] },
    { t: ["Dadansoddi data arbrofol", "Analysing experimental data"], steps: [
      { h: ["Llinellu'r graff", "Making the graph linear"], r: [R`Mae'n anodd darllen $RC$ yn gywir o gromlin. Cymerwch log naturiol:

$$\ln V = \ln V_0 - \frac{t}{RC}$$

Plotiwch $\ln V$ (echelin $y$) yn erbyn $t$ (echelin $x$): llinell syth gyda **graddiant** $-\dfrac{1}{RC}$ a **rhyngdoriad** $\ln V_0$. Mae llinell syth yn eich galluogi i dynnu llinell ffit orau, gweld pwyntiau anomalaidd, a defnyddio barrau cyfeiliornad.`, R`It is hard to read $RC$ accurately from a curve. Take natural logs:

$$\ln V = \ln V_0 - \frac{t}{RC}$$

Plot $\ln V$ ($y$-axis) against $t$ ($x$-axis): a straight line with **gradient** $-\dfrac{1}{RC}$ and **intercept** $\ln V_0$. A straight line lets you draw a best-fit line, spot anomalous points, and use error bars.`] },
      { mc: [R`Mae graddiant y graff $\ln V$–$t$ yn $-0.050$ s$^{-1}$, a $R = 100$ kΩ. Beth yw $C$?`, R`The gradient of the $\ln V$–$t$ graph is $-0.050$ s$^{-1}$, and $R = 100$ kΩ. What is $C$?`], o: [["$200$ μF", "$200$ μF"], ["$5.0$ μF", "$5.0$ μF"], ["$20$ μF", "$20$ μF"]], k: 0, w: [R`$RC = \dfrac{1}{0.050} = 20$ s, felly $C = \dfrac{20}{100 \times 10^3} = 2.0 \times 10^{-4}$ F $= 200$ μF.`, R`$RC = \dfrac{1}{0.050} = 20$ s, so $C = \dfrac{20}{100 \times 10^3} = 2.0 \times 10^{-4}$ F $= 200$ μF.`] },
      { mc: [R`Mae myfyriwr yn defnyddio foltmedr gyda gwrthiant **isel** ar draws y cynhwysydd. Sut mae hyn yn effeithio ar y gwerth $RC$ mae'n ei fesur?`, R`A student uses a voltmeter with a **low** resistance across the capacitor. How does this affect the $RC$ value they measure?`], o: [["Mae'n rhy fach: mae'r cynhwysydd hefyd yn dadwefru drwy'r foltmedr", "Too small: the capacitor also discharges through the voltmeter"], ["Mae'n rhy fawr: mae'r foltmedr yn ychwanegu gwrthiant mewn cyfres", "Too large: the voltmeter adds series resistance"], ["Dim effaith: mae foltmedrau'n mesur yn unig", "No effect: voltmeters only measure"]], k: 0, w: [R`Mae'r foltmedr mewn **paralel** â $R$, felly mae'r gwrthiant effeithiol yn llai a'r dadwefru'n gyflymach. Cyfeiliornad **systematig** yw hwn: ni fydd ailadrodd yn ei ddileu.`, R`The voltmeter is in **parallel** with $R$, so the effective resistance is smaller and the discharge is faster. This is a **systematic** error: repeating won't remove it.`] }
    ] }
  ] },

  // ======================= FIELDS =======================
  "p-fields": { parts: [
    { t: ["Beth yw maes?", "What is a field?"], steps: [
      { h: ["Deall y cysyniad", "Understanding the concept"], r: [R`Mae **maes** yn rhanbarth lle mae gwrthrych yn teimlo grym heb gyffwrdd. Mae **màs** yn teimlo grym mewn maes disgyrchiant; mae **gwefr** yn teimlo grym mewn maes trydanol.

Rydym yn disgrifio maes â **chryfder maes**: y grym ar bob uned o'r peth sy'n "teimlo" y maes.

$$g = \frac{F}{m} \qquad\qquad E = \frac{F}{q}$$

Mae'r ddau'n **fectorau**: mae ganddynt faint **a** chyfeiriad.`, R`A **field** is a region where an object feels a force without contact. A **mass** feels a force in a gravitational field; a **charge** feels a force in an electric field.

We describe a field by its **field strength**: the force on each unit of the thing that "feels" the field.

$$g = \frac{F}{m} \qquad\qquad E = \frac{F}{q}$$

Both are **vectors**: they have magnitude **and** direction.`],
        key: [["cryfder maes trydanol", "electric field strength", R`Grym fesul uned gwefr **bositif**: $E = F/q$, N C$^{-1}$ (neu V m$^{-1}$).`, R`Force per unit **positive** charge: $E = F/q$, N C$^{-1}$ (or V m$^{-1}$).`], ["cryfder maes disgyrchiant", "gravitational field strength", R`Grym fesul uned màs: $g = F/m$, N kg$^{-1}$.`, R`Force per unit mass: $g = F/m$, N kg$^{-1}$.`], ["llinell maes", "field line", "Llwybr y byddai gwefr bositif fach (neu fàs bach) yn cael ei gwthio ar ei hyd.", "The path a small positive charge (or small mass) would be pushed along."]] },
      { h: ["Cyfeiriad: pam mae'r arwydd yn bwysig", "Direction: why the sign matters"], r: [R`Mae **cyfeiriad** $E$ wedi'i ddiffinio fel cyfeiriad y grym ar wefr **bositif**.
- Ar wefr bositif, mae'r grym **i'r un cyfeiriad** ag $E$.
- Ar wefr negatif (e.e. electron), mae'r grym **i'r cyfeiriad dirgroes** i $E$.

Felly mae $\vec{F} = q\vec{E}$ yn cynnwys arwydd $q$: mae $q$ negatif yn troi'r fector o chwith.

Mae llinellau maes trydanol yn mynd **allan o** wefrau positif ac **i mewn i** wefrau negatif. Mae llinellau maes disgyrchiant bob amser yn mynd **i mewn i** fasau, gan fod disgyrchiant bob amser yn atynnu.`, R`The **direction** of $E$ is defined as the direction of the force on a **positive** charge.
- On a positive charge, the force is **in the same direction** as $E$.
- On a negative charge (e.g. an electron), the force is **in the opposite direction** to $E$.

So $\vec{F} = q\vec{E}$ includes the sign of $q$: a negative $q$ reverses the vector.

Electric field lines go **out of** positive charges and **into** negative charges. Gravitational field lines always go **into** masses, because gravity always attracts.`] },
      { mc: [R`Mae electron mewn maes trydanol unffurf sy'n pwyntio **i'r dde**. I ba gyfeiriad mae'r grym ar yr electron?`, R`An electron is in a uniform electric field pointing **to the right**. Which way is the force on the electron?`], o: [["I'r chwith", "To the left"], ["I'r dde", "To the right"], ["Dim grym: mae'r maes yn unffurf", "No force: the field is uniform"]], k: 0, w: [R`Mae $E$ yn rhoi cyfeiriad y grym ar wefr **bositif**. Mae gwefr yr electron yn negatif, felly mae'r grym yn ddirgroes i $E$.`, R`$E$ gives the direction of the force on a **positive** charge. The electron's charge is negative, so the force is opposite to $E$.`] }
    ] },
    { t: ["Gwefrau pwynt a masau pwynt", "Point charges and point masses"], steps: [
      { h: ["Y berthynas fathemategol", "The mathematical relationship"], r: [R`**Maint** cryfder y maes, pellter $r$ o wefr bwynt $Q$ neu fàs pwynt $M$:

$$E = \frac{Q}{4\pi\varepsilon_0 r^2} \qquad\qquad g = \frac{GM}{r^2}$$

Deddfau **sgwâr gwrthdro** yw'r ddwy: dyblwch $r$, ac mae'r maes yn chwarter. Mae'r fformiwlâu hyn yn rhoi'r **maint**. Daw'r **cyfeiriad** o'r arwydd: os yw $Q$ yn bositif mae $E$ yn pwyntio'n **radial allan**; os yw $Q$ yn negatif mae'n pwyntio **i mewn**. Mae $g$ bob amser yn pwyntio i mewn tuag at y màs.

Mae'r fformiwlâu hefyd yn gweithio y tu allan i **sffêr** wefredig neu blaned, gan drin y cyfan fel pwynt yn y canol.`, R`The **magnitude** of the field strength, distance $r$ from a point charge $Q$ or point mass $M$:

$$E = \frac{Q}{4\pi\varepsilon_0 r^2} \qquad\qquad g = \frac{GM}{r^2}$$

Both are **inverse square** laws: double $r$ and the field is a quarter. These formulae give the **magnitude**. The **direction** comes from the sign: if $Q$ is positive, $E$ points **radially outwards**; if $Q$ is negative it points **inwards**. $g$ always points inwards towards the mass.

The formulae also work outside a charged **sphere** or a planet, treating it all as a point at the centre.`],
        sym: [[R`$Q$`, "gwefr sy'n creu'r maes", "charge creating the field", "C"], [R`$\varepsilon_0$`, "permitifedd gofod rhydd", "permittivity of free space", R`$8.85 \times 10^{-12}$ F m$^{-1}$`], [R`$G$`, "cysonyn disgyrchiant", "gravitational constant", R`$6.67 \times 10^{-11}$ N m$^2$ kg$^{-2}$`], [R`$r$`, "pellter o'r **canol**", "distance from the **centre**", "m"]] },
      { h: ["Archwiliwch y maes", "Explore the field"], r: [R`Llinellau du = llinellau maes; cylchoedd lliw = **cyhydbotensialau** (coch = potensial positif, glas = negatif). Cliciwch i osod y pwynt mesur: mae'r saeth oren yn dangos cyfeiriad a maint $E$. Rhowch gynnig ar wefrau o'r un arwydd ac o arwyddion gwahanol.`, R`Black lines = field lines; coloured rings = **equipotentials** (red = positive potential, blue = negative). Click to place the probe: the orange arrow shows the direction and size of $E$. Try charges of the same sign and of opposite signs.`], ix: "field" },
      { mc: [R`Mae dwy wefr $+Q$ hafal $0.20$ m ar wahân. Beth yw cryfder y maes trydanol hanner ffordd rhyngddynt?`, R`Two equal charges $+Q$ are $0.20$ m apart. What is the electric field strength halfway between them?`], o: [["Sero: mae'r ddau faes yr un maint ond mewn cyfeiriadau dirgroes", "Zero: the two fields are equal in size but in opposite directions"], ["Dwywaith maes un wefr", "Twice the field of one charge"], ["Ni ellir dweud heb wybod $Q$", "Can't tell without knowing $Q$"]], k: 0, w: [R`Rhaid adio meysydd fel **fectorau**. (Ond mae'r **potensial** yno'n bositif ac nid yn sero: mae potensialau'n adio fel sgalarau.)`, R`Fields must be added as **vectors**. (But the **potential** there is positive, not zero: potentials add as scalars.)`] }
    ] },
    { t: ["Potensial ac egni", "Potential and energy"], steps: [
      { h: ["Potensial", "Potential"], r: [R`**Potensial** mewn pwynt = y gwaith sydd ei angen fesul uned gwefr bositif (neu fesul kg) i ddod â gwrthrych o **anfeidredd** i'r pwynt hwnnw. Sgalar yw potensial.

$$V_E = \frac{Q}{4\pi\varepsilon_0 r} \qquad\qquad V_g = -\frac{GM}{r}$$

Mae $V_E$ yn cadw arwydd $Q$: positif ger gwefr bositif, negatif ger gwefr negatif. Mae $V_g$ **bob amser yn negatif**: mae angen gwaith i dynnu màs **allan** i anfeidredd, lle mae $V = 0$.

Egni potensial: $E_p = qV_E$ neu $E_p = mV_g$, gan gynnwys arwyddion.`, R`**Potential** at a point = the work needed per unit positive charge (or per kg) to bring an object from **infinity** to that point. Potential is a scalar.

$$V_E = \frac{Q}{4\pi\varepsilon_0 r} \qquad\qquad V_g = -\frac{GM}{r}$$

$V_E$ keeps the sign of $Q$: positive near a positive charge, negative near a negative charge. $V_g$ is **always negative**: work is needed to pull a mass **out** to infinity, where $V = 0$.

Potential energy: $E_p = qV_E$ or $E_p = mV_g$, including signs.`] },
      { h: ["Beth mae hyn yn ei olygu?", "What does this mean?"], r: [R`- Cryfder maes = **minws graddiant** y graff potensial–pellter: $E = -\dfrac{\Delta V}{\Delta r}$. Mae'r maes yn pwyntio i lawr y "llethr" potensial.
- Mae llinellau maes yn **berpendicwlar** i gyhydbotensialau, felly does dim gwaith wrth symud ar hyd cyhydbotensial.
- Mewn maes unffurf rhwng platiau: $E = \dfrac{V}{d}$.`, R`- Field strength = **minus the gradient** of the potential–distance graph: $E = -\dfrac{\Delta V}{\Delta r}$. The field points down the potential "slope".
- Field lines are **perpendicular** to equipotentials, so no work is done moving along an equipotential.
- In a uniform field between plates: $E = \dfrac{V}{d}$.`] },
      { ex: [R`Mae proton yn symud o bwynt lle mae $V = 200$ V i bwynt lle mae $V = 50$ V. Faint o egni cinetig mae'n ei ennill? ($e = 1.60 \times 10^{-19}$ C)`, R`A proton moves from a point where $V = 200$ V to a point where $V = 50$ V. How much kinetic energy does it gain? ($e = 1.60 \times 10^{-19}$ C)`], s: [[R`$\Delta E_p = q\Delta V = (+1.60 \times 10^{-19})(50 - 200)$`, R`$= -2.4 \times 10^{-17}$ J (egni potensial yn lleihau)`, R`Mae'r egni cinetig yn cynyddu $2.4 \times 10^{-17}$ J`], [R`$\Delta E_p = q\Delta V = (+1.60 \times 10^{-19})(50 - 200)$`, R`$= -2.4 \times 10^{-17}$ J (potential energy decreases)`, R`The kinetic energy increases by $2.4 \times 10^{-17}$ J`]] },
      { mc: [R`Pe bai **electron** yn gwneud yr un daith (o $200$ V i $50$ V), beth fyddai'n digwydd i'w egni cinetig?`, R`If an **electron** made the same journey (from $200$ V to $50$ V), what would happen to its kinetic energy?`], o: [["Byddai'n lleihau $2.4 \\times 10^{-17}$ J", "It would decrease by $2.4 \\times 10^{-17}$ J"], ["Byddai'n cynyddu $2.4 \\times 10^{-17}$ J", "It would increase by $2.4 \\times 10^{-17}$ J"], ["Dim newid", "No change"]], k: 0, w: [R`Mae $q$ yn negatif, felly $\Delta E_p = (-e)(-150) = +2.4 \times 10^{-17}$ J. Mae'r egni potensial yn **cynyddu**, felly mae'n rhaid i'r egni cinetig leihau. Mae electronau'n cael eu cyflymu tuag at botensial **uwch**.`, R`$q$ is negative, so $\Delta E_p = (-e)(-150) = +2.4 \times 10^{-17}$ J. Potential energy **increases**, so kinetic energy must decrease. Electrons are accelerated towards **higher** potential.`] }
    ] }
  ] }
});

// Add the interactive stress–strain explorer to the materials note of p-solids.
(function () {
  const L = window.LESSONS["p-solids"];
  if (!L || !L.parts) return;
  const part = L.parts.find((p) => /different materials/.test(p.t[1]));
  if (!part) return;
  const at = part.steps.findIndex((s) => s.mc);
  part.steps.splice(at < 0 ? part.steps.length : at, 0, { h: ["Archwiliwch y graff straen–straen tynnol", "Explore the stress–strain graph"], r: [R`Dewiswch ddefnydd a symudwch y straen tynnol. Mae'r panel yn esbonio beth sy'n digwydd i'r defnydd **ar y lefel atomig** ym mhob rhan o'r graff.`, R`Choose a material and move the strain. The panel explains what is happening to the material **at the atomic level** in each region of the graph.`], ix: "material" });
})();
