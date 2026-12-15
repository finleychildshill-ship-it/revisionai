// Spec check (December 2026): fills the gaps found when the physics lessons were mapped against the
// WJEC GCE AS/A Level Physics specification (teaching from 2015). Loaded after the lesson files; it edits
// window.LESSONS in place. g = 9.81 m s^-2 in physics. Welsh is a first draft.
(() => {
  const L = window.LESSONS || {};
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (cy, en, scy, sen) => ({ ex: [cy, en], s: [scy, sen] });
  const MC = (cy, en, o, w) => ({ mc: [cy, en], o, k: 0, w });
  const addSteps = (id, i, at, ...steps) => { const p = L[id] && L[id].parts && L[id].parts[i]; if (p) p.steps.splice(at < 0 ? p.steps.length + at + 1 : at, 0, ...steps); };

  // 1.1(b) prefixes
  addSteps("p-basic", 0, -2, T(R`**Rhagddodiaid:** mae rhagddodiad o flaen uned yn ei lluosi â phŵer o $10$:

| Rhagddodiad | Symbol | Lluosydd |
|---|---|---|
| tera | T | $10^{12}$ |
| giga | G | $10^{9}$ |
| mega | M | $10^{6}$ |
| cilo | k | $10^{3}$ |
| centi | c | $10^{-2}$ |
| mili | m | $10^{-3}$ |
| micro | μ | $10^{-6}$ |
| nano | n | $10^{-9}$ |
| pico | p | $10^{-12}$ |
| femto | f | $10^{-15}$ |

Gofal gydag unedau **sgwâr** a **chiwb**: $1$ mm$^2 = (10^{-3})^2$ m$^2 = 10^{-6}$ m$^2$.`, R`**Prefixes:** a prefix in front of a unit multiplies it by a power of $10$:

| Prefix | Symbol | Multiplier |
|---|---|---|
| tera | T | $10^{12}$ |
| giga | G | $10^{9}$ |
| mega | M | $10^{6}$ |
| kilo | k | $10^{3}$ |
| centi | c | $10^{-2}$ |
| milli | m | $10^{-3}$ |
| micro | μ | $10^{-6}$ |
| nano | n | $10^{-9}$ |
| pico | p | $10^{-12}$ |
| femto | f | $10^{-15}$ |

Careful with **squared** and **cubed** units: $1$ mm$^2 = (10^{-3})^2$ m$^2 = 10^{-6}$ m$^2$.`),
    MC(R`Beth yw $0.36$ mm$^2$ mewn m$^2$?`, R`What is $0.36$ mm$^2$ in m$^2$?`,
      [[R`$3.6 \times 10^{-7}$ m$^2$`, R`$3.6 \times 10^{-7}$ m$^2$`], [R`$3.6 \times 10^{-4}$ m$^2$`, R`$3.6 \times 10^{-4}$ m$^2$`], [R`$3.6 \times 10^{-5}$ m$^2$`, R`$3.6 \times 10^{-5}$ m$^2$`]],
      [R`$1$ mm$^2 = 10^{-6}$ m$^2$, felly $0.36 \times 10^{-6}$.`, R`$1$ mm$^2 = 10^{-6}$ m$^2$, so $0.36 \times 10^{-6}$.`]));

  // 2(a), 2(c) mean and instantaneous speed; non-uniform acceleration
  addSteps("p-kin", 0, -2, T(R`**Buanedd cymedrig** $= \dfrac{\text{cyfanswm pellter}}{\text{cyfanswm amser}}$. **Buanedd ar amrantiad** yw'r buanedd ar un eiliad benodol: **graddiant y tangiad** i'r graff pellter–amser ar yr amser hwnnw.`, R`**Mean speed** $= \dfrac{\text{total distance}}{\text{total time}}$. **Instantaneous speed** is the speed at one particular moment: the **gradient of the tangent** to the distance–time graph at that time.`));
  addSteps("p-kin", 1, -1, T(R`**Cyflymiad sydd ddim yn unffurf:** os yw'r graff $v$–$t$ yn **gromlin**, mae'r cyflymiad yn newid. Y cyflymiad ar amser penodol yw graddiant y **tangiad** ar yr amser hwnnw, ac mae'r dadleoliad yn dal i fod yn **arwynebedd** o dan y gromlin (cyfrwch sgwariau neu defnyddiwch drapesiymau).`, R`**Non-uniform acceleration:** if the $v$–$t$ graph is a **curve**, the acceleration is changing. The acceleration at a given time is the gradient of the **tangent** at that time, and the displacement is still the **area** under the curve (count squares or use trapezia).`));

  // 4(f) dissipative forces
  addSteps("p-energy", 2, -1, T(R`**Grymoedd afradlon:** mae ffrithiant a gwrthiant aer yn gwneud gwaith **yn erbyn** y symudiad. Mae'r egni hwn yn mynd yn **egni thermol** (gwres) ac nid yw'n ddefnyddiol. Felly, gyda grymoedd afradlon:
$$\text{egni cychwynnol} = \text{egni terfynol} + \text{gwaith yn erbyn ffrithiant}$$
e.e. $mgh = \tfrac{1}{2}mv^2 + Fd$, lle $F$ yw'r grym gwrtheddol cymedrig a $d$ yw'r pellter.`, R`**Dissipative forces:** friction and air resistance do work **against** the motion. This energy becomes **thermal energy** (heat) and is not useful. So, with dissipative forces:
$$\text{starting energy} = \text{final energy} + \text{work against friction}$$
e.g. $mgh = \tfrac{1}{2}mv^2 + Fd$, where $F$ is the mean resistive force and $d$ is the distance.`),
    EX(R`Mae sled $40$ kg yn llithro o ddisymudedd i lawr llethr, gan ddisgyn $5.0$ m yn fertigol. Ar y gwaelod, ei buanedd yw $8.0$ m s$^{-1}$. Mae'r llethr yn $25$ m o hyd. Darganfyddwch y grym gwrtheddol cymedrig.`, R`A $40$ kg sled slides from rest down a slope, dropping $5.0$ m vertically. At the bottom, its speed is $8.0$ m s$^{-1}$. The slope is $25$ m long. Find the mean resistive force.`,
      [R`$E_p = 40 \times 9.81 \times 5.0 = 1962$ J`, R`$E_k = \tfrac{1}{2} \times 40 \times 8.0^2 = 1280$ J`, R`Gwaith yn erbyn gwrthiant $= 682$ J $= F \times 25$`, R`$F = 27$ N`],
      [R`$E_p = 40 \times 9.81 \times 5.0 = 1962$ J`, R`$E_k = \tfrac{1}{2} \times 40 \times 8.0^2 = 1280$ J`, R`Work against resistance $= 682$ J $= F \times 25$`, R`$F = 27$ N`]));

  // 2.4(h) wavefronts and rays
  addSteps("p-waves", 0, -2, T(R`**Blaen ton:** llinell (neu arwyneb) sy'n cysylltu pwyntiau sydd **mewn gwedd** (e.e. pob crib). **Pelydryn:** llinell sy'n dangos y cyfeiriad mae'r don yn teithio. Mae pelydrau bob amser **ar ongl sgwâr** i flaenau ton.`, R`**Wavefront:** a line (or surface) joining points that are **in phase** (e.g. all the crests). **Ray:** a line showing the direction the wave travels. Rays are always **at right angles** to wavefronts.`));

  // 2.7(n) radiation pressure
  addSteps("p-photons", 2, -2, T(R`**Pwysedd pelydriad:** mae gan ffoton **fomentwm** $p = \dfrac{h}{\lambda} = \dfrac{E}{c}$. Pan mae golau'n cael ei amsugno neu ei adlewyrchu gan arwyneb, mae momentwm yn newid, felly mae **grym** ar yr arwyneb (grym $=$ cyfradd newid momentwm). Ar gyfer pelydriad pŵer $P$ sy'n cael ei amsugno'n llwyr:
$$F = \dfrac{P}{c}$$
(mae'n dyblu os yw'n cael ei adlewyrchu'n llwyr). Pwysedd $= \dfrac{F}{A}$. Dyma'r syniad y tu ôl i **hwyliau solar**.`, R`**Radiation pressure:** a photon has **momentum** $p = \dfrac{h}{\lambda} = \dfrac{E}{c}$. When light is absorbed or reflected by a surface, its momentum changes, so there is a **force** on the surface (force $=$ rate of change of momentum). For radiation of power $P$ that is completely absorbed:
$$F = \dfrac{P}{c}$$
(it doubles if it is completely reflected). Pressure $= \dfrac{F}{A}$. This is the idea behind **solar sails**.`));

  // 4.3(f) Higgs boson and dark matter
  addSteps("p-orbits", 2, -2, T(R`**Gronyn Higgs a mater tywyll:** mae'r **boson Higgs** (a ddarganfuwyd yn CERN yn 2012) yn gysylltiedig â sut mae gronynnau sylfaenol yn cael **màs**. Mae ffisegwyr yn gobeithio y bydd ymchwil i'r Higgs a gronynnau newydd yn esbonio beth yw **mater tywyll**: gallai fod yn fath newydd o ronyn sydd â màs ond nad yw'n rhyngweithio â golau.`, R`**The Higgs boson and dark matter:** the **Higgs boson** (discovered at CERN in 2012) is linked to how fundamental particles get their **mass**. Physicists hope that research into the Higgs and new particles will explain what **dark matter** is: it could be a new kind of particle that has mass but doesn't interact with light.`));
})();
