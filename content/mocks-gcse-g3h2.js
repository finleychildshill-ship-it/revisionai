// GCSE Maths and Numeracy mock: Unit 3 (calculator-allowed), Higher tier, paper 2. Original questions in WJEC style. 90 marks, 2 h.
(() => {
  const R = String.raw, r1 = (x) => Math.round(x * 10) / 10, r2 = (x) => Math.round(x * 100) / 100, PI = Math.PI, rad = (d) => (d * PI) / 180, deg = (x) => (x * 180) / PI;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u], D1 = 0.051, D2 = 0.0051;
  const arc = (140 / 360) * 2 * PI * 9, sec = (140 / 360) * PI * 81, tri = 0.5 * 81 * Math.sin(rad(140));
  const vs = (4 / 3) * PI * 4.5 ** 3;
  const b = (15 * Math.sin(rad(71))) / Math.sin(rad(42)), ar = 0.5 * 15 * b * Math.sin(rad(67)), ht = b * Math.sin(rad(42));
  const ta = Math.tan(rad(32)), tb = Math.tan(rad(51)), H = (40 * ta * tb) / (tb - ta), dB = H / tb;
  const t1 = (20 - Math.sqrt(106)) / 9.8, t2 = (20 + Math.sqrt(106)) / 9.8;
  let lo = 2, hi = 3; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (m ** 3 + 2 * m < 20) lo = m; else hi = m; } const root = lo;
  const hd = 5 * Math.SQRT2, ph = Math.sqrt(169 - 50), pang = deg(Math.acos(hd / 13));
  (window.MOCKS = window.MOCKS || []).push({
    id: "g3h-m2", gcse: true, subj: "maths", unit: "g3", mins: 120, kit: ["pen", "paper", "calc"], total: 90,
    t: ["Arholiad ffug 2: Uned 3, Haen Uwch", "Mock exam 2: Unit 3, Higher tier"],
    qs: [
      { topic: "g-units", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Mae dŵr yn llifo o bibell ar $2.4$ litr yr eiliad. Faint o fetrau ciwbig sy'n llifo mewn awr? ($1$ m³ $= 1000$ litr)`, R`Water flows from a pipe at $2.4$ litres per second. How many cubic metres flow in an hour? ($1$ m³ $= 1000$ litres)`, [A("m³", 8.64)], [S(R`$2.4 \times 3600 = 8640$ l`), S(R`$8.64$ m³`)]),
        N("(b)", 1, R`Mae grym o $1800$ N yn gweithredu ar arwynebedd o $0.45$ m². Beth yw'r gwasgedd mewn N/m²?`, R`A force of $1800$ N acts on an area of $0.45$ m². What is the pressure in N/m²?`, [A("N/m²", 4000)], [S(R`$1800 \div 0.45 = 4000$`)]),
        N("(c)", 2, R`Dwysedd aur yw $19.3$ g/cm³. Darganfyddwch fàs ciwb aur gydag ochrau $2.5$ cm, mewn kg, yn gywir i $3$ lle degol.`, R`The density of gold is $19.3$ g/cm³. Find the mass of a gold cube with sides $2.5$ cm, in kg, correct to $3$ decimal places.`, [A("kg", 0.302, 0.00051)], [S(R`$2.5^3 = 15.625$`), S(R`$15.625 \times 19.3 = 301.6$ g $= 0.302$ kg`)])] },

      { topic: "g-area", q: [R`Mae gan sector o gylch radiws $9$ cm ac ongl $140°$.`, R`A sector of a circle has radius $9$ cm and angle $140°$.`], p: [
        N("(a)", 2, R`Darganfyddwch hyd yr arc, yn gywir i $1$ lle degol.`, R`Find the arc length, correct to $1$ decimal place.`, [A("cm", r1(arc), D1)], [S(R`$\dfrac{140}{360} \times 2\pi \times 9$`), S(R`$= ${r1(arc)}$`)]),
        N("(b)", 1, R`Darganfyddwch berimedr y sector, yn gywir i $1$ lle degol.`, R`Find the perimeter of the sector, correct to $1$ decimal place.`, [A("cm", r1(arc + 18), D1)], [S(R`$${r1(arc)} + 18 = ${r1(arc + 18)}$`)]),
        N("(c)", 2, R`Darganfyddwch arwynebedd y sector, yn gywir i $1$ lle degol.`, R`Find the area of the sector, correct to $1$ decimal place.`, [A("cm²", r1(sec), D1)], [S(R`$\dfrac{140}{360} \times \pi \times 81$`), S(R`$= ${r1(sec)}$`)]),
        N("(d)", 1, R`Darganfyddwch arwynebedd y segment rhwng yr arc a'r cord, yn gywir i $1$ lle degol.`, R`Find the area of the segment between the arc and the chord, correct to $1$ decimal place.`, [A("cm²", r1(sec - tri), D1)], [S(R`$${r2(sec)} - \tfrac12 \times 81 \sin 140° = ${r1(sec - tri)}$`)])] },

      { topic: "g-volume", q: [R`Mae gan sffêr fetel radiws $4.5$ cm.`, R`A metal sphere has radius $4.5$ cm.`], p: [
        N("(a)", 2, R`Darganfyddwch gyfaint y sffêr, yn gywir i $1$ lle degol.`, R`Find the volume of the sphere, correct to $1$ decimal place.`, [A("cm³", r1(vs), D1)], [S(R`$\tfrac43 \pi \times 4.5^3$`), S(R`$= ${r1(vs)}$`)]),
        N("(b)", 1, R`Darganfyddwch arwynebedd arwyneb y sffêr, yn gywir i $1$ lle degol.`, R`Find the surface area of the sphere, correct to $1$ decimal place.`, [A("cm²", r1(4 * PI * 4.5 ** 2), D1)], [S(R`$4\pi \times 4.5^2 = ${r1(4 * PI * 4.5 ** 2)}$`)]),
        N("(c)", 3, R`Mae'r sffêr yn cael ei thoddi a'i hail-lunio fel silindr gyda radiws $3$ cm. Darganfyddwch uchder y silindr.`, R`The sphere is melted down and recast as a cylinder with radius $3$ cm. Find the height of the cylinder.`, [A("cm", 13.5, 0.051)], [S(R`$\pi \times 3^2 \times h = ${r1(vs)}$`), S(R`$h = \dfrac{${r1(vs)}}{9\pi}$`), S(R`$= 13.5$`)])] },

      { topic: "g-sinecos", q: [R`Mewn triongl $ABC$, mae ongl $A = 42°$, ongl $B = 71°$ a $BC = 15$ cm.`, R`In triangle $ABC$, angle $A = 42°$, angle $B = 71°$ and $BC = 15$ cm.`], p: [
        N("(a)", 3, R`Darganfyddwch $AC$, yn gywir i $1$ lle degol.`, R`Find $AC$, correct to $1$ decimal place.`, [A("cm", r1(b), D1)], [S(R`$\dfrac{AC}{\sin 71°} = \dfrac{15}{\sin 42°}$`), S(R`$AC = \dfrac{15 \sin 71°}{\sin 42°}$`), S(R`$= ${r1(b)}$`)]),
        N("(b)", 2, R`Darganfyddwch arwynebedd y triongl, yn gywir i $1$ lle degol.`, R`Find the area of the triangle, correct to $1$ decimal place.`, [A("cm²", r1(ar), D1)], [S(R`$C = 67°$, $\tfrac12 \times 15 \times ${r2(b)} \sin 67°$`), S(R`$= ${r1(ar)}$`)]),
        N("(c)", 2, R`Darganfyddwch y pellter byrraf o $C$ i'r llinell $AB$, yn gywir i $1$ lle degol.`, R`Find the shortest distance from $C$ to the line $AB$, correct to $1$ decimal place.`, [A("cm", r1(ht), D1)], [S(R`$${r2(b)} \sin 42°$`), S(R`$= ${r1(ht)}$`)])] },

      { topic: "g-trig", q: [R`Mae $A$ a $B$ yn ddau bwynt ar dir gwastad, $40$ m ar wahân, mewn llinell syth â gwaelod tŵr. Mae $B$ yn agosach at y tŵr. Yr ongl godi i ben y tŵr yw $32°$ o $A$ a $51°$ o $B$.`, R`$A$ and $B$ are two points on level ground, $40$ m apart, in a straight line with the base of a tower. $B$ is closer to the tower. The angle of elevation to the top of the tower is $32°$ from $A$ and $51°$ from $B$.`], p: [
        N("(a)", 4, R`Darganfyddwch uchder y tŵr, yn gywir i $1$ lle degol.`, R`Find the height of the tower, correct to $1$ decimal place.`, [A("m", r1(H), D1)],
          [W(R`Gadewch i $d$ fod yn bellter $B$ o'r tŵr: $h = d \tan 51°$`, R`Let $d$ be the distance of $B$ from the tower: $h = d \tan 51°$`), S(R`$h = (d + 40) \tan 32°$`), S(R`$d = \dfrac{40 \tan 32°}{\tan 51° - \tan 32°} = ${r2(dB)}$`), S(R`$h = ${r1(H)}$`)]),
        N("(b)", 2, R`Pa mor bell yw $B$ o waelod y tŵr? Rhowch eich ateb yn gywir i $1$ lle degol.`, R`How far is $B$ from the base of the tower? Give your answer correct to $1$ decimal place.`, [A("m", r1(dB), D1)], [S(R`$d = \dfrac{h}{\tan 51°}$`), S(R`$= ${r1(dB)}$`)])] },

      { topic: "g-bounds", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Mae nifer y bobl mewn gêm yn $6400$, yn gywir i $2$ ffigur ystyrlon. Ysgrifennwch y cyfwng gwall $a \leqslant n < b$.`, R`The number of people at a match is $6400$, correct to $2$ significant figures. Write the error interval $a \leqslant n < b$.`, [A("a", 6350), A("b", 6450)], [S(R`$6350$`), S(R`$6450$`)]),
        N("(b)", 3, R`Màs gwrthrych yw $42$ kg, i'r kg agosaf. Ei gyfaint yw $0.0153$ m³, yn gywir i $3$ ffigur ystyrlon. Cyfrifwch derfan isaf ei ddwysedd, i'r kg/m³ agosaf.`, R`The mass of an object is $42$ kg, to the nearest kg. Its volume is $0.0153$ m³, correct to $3$ significant figures. Work out the lower bound of its density, to the nearest kg/m³.`, [A("kg/m³", Math.round(41.5 / 0.01535), 0.5)], [S(R`$41.5$`), S(R`$0.01535$`), S(R`$41.5 \div 0.01535 = ${Math.round(41.5 / 0.01535)}$`)]),
        N("(c)", 1, R`Hyd ochr sgwâr yw $5.2$ cm, yn gywir i $1$ lle degol. Cyfrifwch derfan uchaf ei arwynebedd.`, R`The side of a square is $5.2$ cm, correct to $1$ decimal place. Work out the upper bound of its area.`, [A("cm²", 27.5625, 0.0001)], [S(R`$5.25^2 = 27.5625$`)])] },

      { topic: "g-pythag", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Darganfyddwch y pellter rhwng $(-3, 4)$ a $(5, -2)$.`, R`Find the distance between $(-3, 4)$ and $(5, -2)$.`, [A("", 10)], [S(R`$\sqrt{8^2 + 6^2}$`), S(R`$= 10$`)]),
        N("(b)", 1, R`Mae ysgol $6.5$ m o hyd yn cyrraedd $6$ m i fyny wal fertigol. Pa mor bell yw troed yr ysgol o'r wal?`, R`A $6.5$ m ladder reaches $6$ m up a vertical wall. How far is the foot of the ladder from the wall?`, [A("m", 2.5)], [S(R`$\sqrt{6.5^2 - 6^2} = 2.5$`)]),
        N("(c)", 2, R`Mae gan driongl isosgeles ochrau $13$ cm, $13$ cm a $10$ cm. Darganfyddwch ei arwynebedd.`, R`An isosceles triangle has sides $13$ cm, $13$ cm and $10$ cm. Find its area.`, [A("cm²", 60)], [S(R`$h = \sqrt{13^2 - 5^2} = 12$`), S(R`$\tfrac12 \times 10 \times 12 = 60$`)])] },

      { topic: "g-cumfreq", q: [R`Mae tabl amlder cronnus ar gyfer màs $60$ o barseli: $m \leqslant 1$ kg: $6$; $m \leqslant 2$: $19$; $m \leqslant 3$: $38$; $m \leqslant 4$: $52$; $m \leqslant 5$: $60$.`, R`A cumulative frequency table for the masses of $60$ parcels: $m \leqslant 1$ kg: $6$; $m \leqslant 2$: $19$; $m \leqslant 3$: $38$; $m \leqslant 4$: $52$; $m \leqslant 5$: $60$.`], p: [
        N("(a)", 1, R`Faint o barseli sydd â màs rhwng $2$ kg a $3$ kg?`, R`How many parcels have a mass between $2$ kg and $3$ kg?`, [A("", 19)], [S(R`$38 - 19 = 19$`)]),
        N("(b)", 3, R`Amcangyfrifwch y màs canolrifol, yn gywir i $2$ le degol, gan dybio bod y parseli wedi'u gwasgaru'n wastad ym mhob dosbarth.`, R`Estimate the median mass, correct to $2$ decimal places, assuming the parcels are spread evenly within each class.`, [A("kg", r2(2 + 11 / 19), 0.011)], [W(R`Y $30$fed gwerth`, R`The $30$th value`), S(R`$2 + \dfrac{30 - 19}{19}$`), S(R`$= ${r2(2 + 11 / 19)}$`)]),
        N("(c)", 2, R`Amcangyfrifwch nifer y parseli sy'n drymach na $3.5$ kg.`, R`Estimate the number of parcels heavier than $3.5$ kg.`, [A("", 15)], [S(R`$38 + \tfrac12 \times 14 = 45$`), S(R`$60 - 45 = 15$`)]),
        T("(d)", 1, R`Pa wybodaeth arall sydd ei hangen i luniadu plot blwch?`, R`What other information is needed to draw a box plot?`, [W(R`Y chwartelau a'r gwerthoedd lleiaf a mwyaf`, R`The quartiles and the smallest and largest values`)])] },

      { topic: "g-histogram", q: [R`Oedrannau $171$ o bobl: $0 \leqslant a < 20$: $30$; $20 \leqslant a < 30$: $45$; $30 \leqslant a < 50$: $60$; $50 \leqslant a < 80$: $36$.`, R`The ages of $171$ people: $0 \leqslant a < 20$: $30$; $20 \leqslant a < 30$: $45$; $30 \leqslant a < 50$: $60$; $50 \leqslant a < 80$: $36$.`], p: [
        N("(a)", 3, R`Cyfrifwch ddwysedd amlder pob dosbarth.`, R`Work out the frequency density of each class.`, [A("0–20", 1.5), A("20–30", 4.5), A("30–50", 3), A("50–80", 1.2)], [W(R`Amlder $\div$ lled y dosbarth`, R`Frequency $\div$ class width`), S(R`$1.5,\ 4.5$`), S(R`$3,\ 1.2$`)]),
        N("(b)", 2, R`Amcangyfrifwch nifer y bobl rhwng $25$ a $40$ oed.`, R`Estimate the number of people aged between $25$ and $40$.`, [A("", 52.5, 0.5)], [S(R`$5 \times 4.5 = 22.5$, $10 \times 3 = 30$`), S(R`$52.5$`)]),
        T("(c)", 1, R`Pam mae histogram yn well na siart bar ar gyfer y data hwn?`, R`Why is a histogram better than a bar chart for this data?`, [W(R`Mae lled y dosbarthiadau'n anhafal`, R`The class widths are unequal`)])] },

      { topic: "g-averages", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Cymedr $5$ rhif yw $14$. Mae chweched rhif yn cael ei ychwanegu, ac mae'r cymedr yn dod yn $15$. Beth yw'r chweched rhif?`, R`The mean of $5$ numbers is $14$. A sixth number is added, and the mean becomes $15$. What is the sixth number?`, [A("", 20)], [S(R`$6 \times 15 - 5 \times 14$`), S(R`$= 20$`)]),
        N("(b)", 2, R`Mae gan $28$ disgybl sgôr cymedrig o $62$ ac mae gan $22$ disgybl sgôr cymedrig o $71$. Darganfyddwch y sgôr cymedrig i bob un o'r $50$, yn gywir i $1$ lle degol.`, R`$28$ pupils have a mean score of $62$ and $22$ pupils have a mean score of $71$. Find the mean score for all $50$, correct to $1$ decimal place.`, [A("", 66, D1)], [S(R`$1736 + 1562 = 3298$`), S(R`$3298 \div 50 = 66.0$`)]),
        T("(c)", 2, R`Mewn stryd, mae prisiau'r tai yn £$210\,000$, £$225\,000$, £$230\,000$, £$240\,000$ ac £$1\,200\,000$. Pa gyfartaledd sydd orau i ddisgrifio pris nodweddiadol? Rhowch reswm.`, R`In a street, the house prices are £$210\,000$, £$225\,000$, £$230\,000$, £$240\,000$ and £$1\,200\,000$. Which average best describes a typical price? Give a reason.`, [W(R`Y canolrif`, R`The median`), W(R`Mae'r pris £$1\,200\,000$ yn allanolyn sy'n effeithio ar y cymedr`, R`The £$1\,200\,000$ price is an outlier that affects the mean`)])] },

      { topic: "g-charts", q: [R`Mewn arolwg o $72$ o bobl am sut maen nhw'n teithio i'r gwaith, mae onglau'r siart cylch yn: bws $110°$, car $x°$, cerdded $80°$, beicio $50°$.`, R`In a survey of $72$ people about how they travel to work, the pie chart angles are: bus $110°$, car $x°$, walk $80°$, cycle $50°$.`], p: [
        N("(a)", 1, R`Darganfyddwch $x$.`, R`Find $x$.`, [A("x", 120)], [S(R`$360 - 240 = 120$`)]),
        N("(b)", 2, R`Faint o bobl sy'n cerdded?`, R`How many people walk?`, [A("", 16)], [S(R`$\tfrac{80}{360} \times 72$`), S(R`$= 16$`)]),
        T("(c)", 3, R`Mewn arolwg arall o $90$ o bobl, mae'r sector bws yn $100°$. Mae Cai yn dweud bod mwy o bobl yn teithio ar fws yn yr ail arolwg. Ydy e'n gywir? Dangoswch eich gwaith.`, R`In another survey of $90$ people, the bus sector is $100°$. Cai says more people travel by bus in the second survey. Is he correct? Show your working.`, [S(R`$\tfrac{110}{360} \times 72 = 22$`), S(R`$\tfrac{100}{360} \times 90 = 25$`), W(R`Ydy, mae $25 > 22$`, R`Yes, $25 > 22$`)])] },

      { topic: "g-quadratics", q: [R`Atebwch y ddwy ran.`, R`Answer both parts.`], p: [
        N("(a)", 3, R`Mae gan $x^3 + 2x = 20$ ddatrysiad rhwng $2$ a $3$. Defnyddiwch ddull cynnig a gwella i ddarganfod y datrysiad yn gywir i $1$ lle degol.`, R`$x^3 + 2x = 20$ has a solution between $2$ and $3$. Use trial and improvement to find the solution correct to $1$ decimal place.`, [A("x", r1(root), 1e-9)],
          [S(R`$2.4$: $18.62$, $2.5$: $20.63$`), S(R`$2.45$: $${r2(2.45 ** 3 + 4.9)}$`), S(R`$x = ${r1(root)}$`)]),
        N("(b)", 4, R`Uchder pêl, $h$ metr, ar ôl $t$ eiliad yw $h = 20t - 4.9t^2$. Darganfyddwch y ddau amser pan mae'r bêl $15$ m uwchben y ddaear, yn gywir i $2$ le degol.`, R`The height of a ball, $h$ metres, after $t$ seconds is $h = 20t - 4.9t^2$. Find the two times when the ball is $15$ m above the ground, correct to $2$ decimal places.`, [A("t₁", r2(t1), D2), A("t₂", r2(t2), D2)],
          [S(R`$4.9t^2 - 20t + 15 = 0$`), S(R`$t = \dfrac{20 \pm \sqrt{400 - 294}}{9.8}$`), S(R`$t = ${r2(t1)}$`), S(R`$t = ${r2(t2)}$`)])] },

      { topic: "g-scale", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Graddfa map yw $1 : 50\,000$. Mae dwy bentref $7.4$ cm ar wahân ar y map. Beth yw'r pellter go iawn mewn km?`, R`A map has scale $1 : 50\,000$. Two villages are $7.4$ cm apart on the map. What is the real distance in km?`, [A("km", 3.7)], [S(R`$7.4 \times 50\,000 = 370\,000$ cm $= 3.7$ km`)]),
        N("(b)", 2, R`Mae arwynebedd llyn ar yr un map yn $2.6$ cm². Beth yw ei arwynebedd go iawn mewn km²?`, R`The area of a lake on the same map is $2.6$ cm². What is its real area in km²?`, [A("km²", 0.65)], [S(R`$1$ cm² $= 0.5^2 = 0.25$ km²`), S(R`$2.6 \times 0.25 = 0.65$`)]),
        N("(c)", 1, R`Mae cyfeiriant $B$ o $A$ yn $245°$. Beth yw cyfeiriant $A$ o $B$?`, R`The bearing of $B$ from $A$ is $245°$. What is the bearing of $A$ from $B$?`, [A("°", 65)], [S(R`$245 - 180 = 065°$`)]),
        N("(d)", 2, R`Mae Sam yn cerdded $3$ km i'r gogledd ac yna $4$ km i'r gorllewin. Beth yw cyfeiriant ei fan cychwyn o'r fan lle mae e nawr? Rhowch eich ateb yn gywir i $1$ lle degol.`, R`Sam walks $3$ km north and then $4$ km west. What is the bearing of his starting point from where he is now? Give your answer correct to $1$ decimal place.`, [A("°", r1(90 + deg(Math.atan(3 / 4))), D1)], [S(R`$\tan^{-1}\left(\dfrac34\right) = 36.9°$`), S(R`$90 + 36.9 = ${r1(90 + deg(Math.atan(3 / 4)))}°$`)])] },

      { topic: "g-trig", q: [R`Mae gan byramid sylfaen sgwâr gydag ochrau $10$ cm. Mae'r apig yn union uwchben canol y sylfaen, ac mae pob ymyl goleddol yn $13$ cm.`, R`A pyramid has a square base with sides $10$ cm. The apex is directly above the centre of the base, and each sloping edge is $13$ cm.`], p: [
        N("(a)", 2, R`Darganfyddwch y pellter o gornel y sylfaen i'r canol, yn gywir i $2$ le degol.`, R`Find the distance from a corner of the base to the centre, correct to $2$ decimal places.`, [A("cm", r2(hd), D2)], [S(R`$\tfrac12 \sqrt{10^2 + 10^2}$`), S(R`$= ${r2(hd)}$`)]),
        N("(b)", 2, R`Darganfyddwch uchder perpendicwlar y pyramid, yn gywir i $2$ le degol.`, R`Find the perpendicular height of the pyramid, correct to $2$ decimal places.`, [A("cm", r2(ph), D2)], [S(R`$\sqrt{13^2 - 50}$`), S(R`$= ${r2(ph)}$`)]),
        N("(c)", 2, R`Darganfyddwch yr ongl rhwng ymyl goleddol a'r sylfaen, yn gywir i $1$ lle degol.`, R`Find the angle between a sloping edge and the base, correct to $1$ decimal place.`, [A("°", r1(pang), D1)], [S(R`$\cos^{-1}\left(\dfrac{${r2(hd)}}{13}\right)$`), S(R`$= ${r1(pang)}°$`)]),
        N("(d)", 1, R`Darganfyddwch gyfaint y pyramid, yn gywir i $1$ lle degol. (Cyfaint $= \tfrac13 \times$ arwynebedd y sylfaen $\times$ uchder)`, R`Find the volume of the pyramid, correct to $1$ decimal place. (Volume $= \tfrac13 \times$ base area $\times$ height)`, [A("cm³", r1((100 * ph) / 3), 0.06)], [S(R`$\tfrac13 \times 100 \times ${r2(ph)} = ${r1((100 * ph) / 3)}$`)])] },

      { topic: "g-datacollect", q: [R`Mae Tomos eisiau gwybod faint o ymarfer corff mae pobl yn ei wneud bob wythnos.`, R`Tomos wants to know how much exercise people do each week.`], p: [
        T("(a)", 1, R`Mae'n holi pobl mewn campfa. Pam gallai'r sampl hwn fod yn duedd?`, R`He asks people at a gym. Why might this sample be biased?`, [W(R`Mae pobl mewn campfa yn debygol o wneud mwy o ymarfer corff na'r rhan fwyaf o bobl`, R`People at a gym are likely to do more exercise than most people`)]),
        T("(b)", 1, R`Ydy nifer y munudau o ymarfer corff yn ddata arwahanol neu'n ddata di-dor?`, R`Is the number of minutes of exercise discrete or continuous data?`, [W(R`Di-dor (mae amser yn cael ei fesur)`, R`Continuous (time is measured)`)]),
        T("(c)", 1, R`Mae'n defnyddio data o adroddiad gan y llywodraeth hefyd. Pa fath o ddata yw hwn?`, R`He also uses data from a government report. What type of data is this?`, [W(R`Data eilaidd`, R`Secondary data`)]),
        T("(d)", 1, R`Mae un person yn dweud ei fod yn gwneud $200$ awr o ymarfer corff bob wythnos. Beth ddylai Tomos ei wneud â'r gwerth hwn?`, R`One person says they do $200$ hours of exercise each week. What should Tomos do with this value?`, [W(R`Ei anwybyddu neu ei wirio: mae'n amhosibl (mae $168$ awr mewn wythnos)`, R`Ignore or check it: it is impossible (there are $168$ hours in a week)`)])] }
    ]
  });
})();
