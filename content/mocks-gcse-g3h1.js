// GCSE Maths and Numeracy mock: Unit 3 (calculator-allowed), Higher tier, paper 1. Original questions in WJEC style. 90 marks, 2 h.
(() => {
  const R = String.raw, r1 = (x) => Math.round(x * 10) / 10, r2 = (x) => Math.round(x * 100) / 100, PI = Math.PI, rad = (d) => (d * PI) / 180, deg = (x) => (x * 180) / PI;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u], D1 = 0.051, D2 = 0.0051;
  const per = 200 + 60 * PI, area = 6000 + PI * 900, vc = 96 * PI, vh = 144 * PI;
  const bc = 7.4 * Math.tan(rad(38)), ac = 7.4 / Math.cos(rad(38)), bdc = deg(Math.atan(bc / 3));
  const qr = Math.sqrt(144 + 81 - 216 * Math.cos(rad(110))), ar = 0.5 * 12 * 9 * Math.sin(rad(110)), pq = deg(Math.asin((9 * Math.sin(rad(110))) / qr));
  const dist = Math.hypot(18, 25), brg = 60 + deg(Math.atan(25 / 18));
  const x1 = (5 + Math.sqrt(73)) / 6, x2 = (5 - Math.sqrt(73)) / 6, xr = (-3 + Math.sqrt(209)) / 2;
  const cap = PI * 0.64 * 1.5 * 1000, mins = cap / 12;
  (window.MOCKS = window.MOCKS || []).push({
    id: "g3h-m1", gcse: true, subj: "maths", unit: "g3", mins: 120, kit: ["pen", "paper", "calc"], total: 90,
    t: ["Arholiad ffug 1: Uned 3, Haen Uwch", "Mock exam 1: Unit 3, Higher tier"],
    qs: [
      { topic: "g-units", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Mae car yn teithio $150$ km mewn $1$ awr $48$ munud. Beth yw ei fuanedd cyfartalog mewn km/awr, yn gywir i $1$ lle degol?`, R`A car travels $150$ km in $1$ hour $48$ minutes. What is its average speed in km/h, correct to $1$ decimal place?`, [A("km/h", 83.3, D1)], [S(R`$1$ h $48$ min $= 1.8$ h`), S(R`$150 \div 1.8 = 83.3$`)]),
        N("(b)", 1, R`Newidiwch y buanedd hwn yn fetrau yr eiliad, yn gywir i $1$ lle degol.`, R`Change this speed into metres per second, correct to $1$ decimal place.`, [A("m/s", 23.1, D1)], [S(R`$150\,000 \div 6480 = 23.1$`)]),
        N("(c)", 2, R`Mae bloc yn mesur $4.2$ cm wrth $3$ cm wrth $2.5$ cm ac mae ei fàs yn $85$ g. Darganfyddwch ei ddwysedd mewn g/cm³, yn gywir i $2$ le degol.`, R`A block measures $4.2$ cm by $3$ cm by $2.5$ cm and its mass is $85$ g. Find its density in g/cm³, correct to $2$ decimal places.`, [A("g/cm³", 2.7, D2)], [S(R`$4.2 \times 3 \times 2.5 = 31.5$`), S(R`$85 \div 31.5 = 2.70$`)])] },

      { topic: "g-area", q: [R`Mae trac rhedeg wedi'i wneud o betryal $100$ m wrth $60$ m, gyda hanner cylch ar bob un o'r ddwy ochr $60$ m.`, R`A running track is made of a $100$ m by $60$ m rectangle, with a semicircle on each of the two $60$ m sides.`], p: [
        N("(a)", 3, R`Darganfyddwch berimedr y trac, yn gywir i $1$ lle degol.`, R`Find the perimeter of the track, correct to $1$ decimal place.`, [A("m", r1(per), D1)], [S(R`$2 \times 100 = 200$`), S(R`$\pi \times 60 = 188.5$`), S(R`$= ${r1(per)}$`)]),
        N("(b)", 3, R`Darganfyddwch yr arwynebedd y tu mewn i'r trac, yn gywir i $1$ lle degol.`, R`Find the area inside the track, correct to $1$ decimal place.`, [A("m²", r1(area), D1)], [S(R`$100 \times 60 = 6000$`), S(R`$\pi \times 30^2 = 2827.4$`), S(R`$= ${r1(area)}$`)])] },

      { topic: "g-volume", q: [R`Mae gan gôn radiws $6$ cm ac uchder perpendicwlar $8$ cm.`, R`A cone has radius $6$ cm and perpendicular height $8$ cm.`], p: [
        N("(a)", 1, R`Darganfyddwch hyd goledd y côn.`, R`Find the slant height of the cone.`, [A("cm", 10)], [S(R`$\sqrt{36 + 64} = 10$`)]),
        N("(b)", 2, R`Darganfyddwch gyfaint y côn, yn gywir i $1$ lle degol.`, R`Find the volume of the cone, correct to $1$ decimal place.`, [A("cm³", r1(vc), D1)], [S(R`$\tfrac13 \pi \times 36 \times 8$`), S(R`$= ${r1(vc)}$`)]),
        N("(c)", 1, R`Darganfyddwch arwynebedd arwyneb crwm y côn, yn gywir i $1$ lle degol.`, R`Find the curved surface area of the cone, correct to $1$ decimal place.`, [A("cm²", r1(60 * PI), D1)], [S(R`$\pi \times 6 \times 10 = ${r1(60 * PI)}$`)]),
        N("(d)", 2, R`Mae hanner sffêr gyda radiws $6$ cm yn cael ei osod ar waelod y côn. Darganfyddwch gyfanswm cyfaint y solid, yn gywir i $1$ lle degol.`, R`A hemisphere of radius $6$ cm is fixed to the base of the cone. Find the total volume of the solid, correct to $1$ decimal place.`, [A("cm³", r1(vc + vh), D1)], [S(R`$\tfrac23 \pi \times 6^3 = ${r1(vh)}$`), S(R`$${r1(vc)} + ${r1(vh)} = ${r1(vc + vh)}$`)])] },

      { topic: "g-trig", q: [R`Mewn triongl $ABC$, mae ongl $ABC = 90°$, $AB = 7.4$ cm ac ongl $BAC = 38°$.`, R`In triangle $ABC$, angle $ABC = 90°$, $AB = 7.4$ cm and angle $BAC = 38°$.`], p: [
        N("(a)", 2, R`Darganfyddwch $BC$, yn gywir i $2$ le degol.`, R`Find $BC$, correct to $2$ decimal places.`, [A("cm", r2(bc), D2)], [S(R`$BC = 7.4 \tan 38°$`), S(R`$= ${r2(bc)}$`)]),
        N("(b)", 2, R`Darganfyddwch $AC$, yn gywir i $2$ le degol.`, R`Find $AC$, correct to $2$ decimal places.`, [A("cm", r2(ac), D2)], [S(R`$AC = \dfrac{7.4}{\cos 38°}$`), S(R`$= ${r2(ac)}$`)]),
        N("(c)", 2, R`Mae $D$ ar $AB$ gyda $BD = 3$ cm. Darganfyddwch ongl $BDC$, yn gywir i $1$ lle degol.`, R`$D$ is on $AB$ with $BD = 3$ cm. Find angle $BDC$, correct to $1$ decimal place.`, [A("°", r1(bdc), D1)], [S(R`$\tan BDC = \dfrac{${r2(bc)}}{3}$`), S(R`$= ${r1(bdc)}°$`)])] },

      { topic: "g-sinecos", q: [R`Mewn triongl $PQR$, mae $PQ = 12$ cm, $PR = 9$ cm ac ongl $QPR = 110°$.`, R`In triangle $PQR$, $PQ = 12$ cm, $PR = 9$ cm and angle $QPR = 110°$.`], p: [
        N("(a)", 3, R`Darganfyddwch $QR$, yn gywir i $1$ lle degol.`, R`Find $QR$, correct to $1$ decimal place.`, [A("cm", r1(qr), D1)], [S(R`$QR^2 = 12^2 + 9^2 - 2 \times 12 \times 9 \cos 110°$`), S(R`$= ${r2(qr * qr)}$`), S(R`$QR = ${r1(qr)}$`)]),
        N("(b)", 2, R`Darganfyddwch arwynebedd y triongl, yn gywir i $1$ lle degol.`, R`Find the area of the triangle, correct to $1$ decimal place.`, [A("cm²", r1(ar), D1)], [S(R`$\tfrac12 \times 12 \times 9 \sin 110°$`), S(R`$= ${r1(ar)}$`)]),
        N("(c)", 2, R`Darganfyddwch ongl $PQR$, yn gywir i $1$ lle degol.`, R`Find angle $PQR$, correct to $1$ decimal place.`, [A("°", r1(pq), D1)], [S(R`$\sin Q = \dfrac{9 \sin 110°}{${r2(qr)}}$`), S(R`$Q = ${r1(pq)}°$`)])] },

      { topic: "g-bounds", q: [R`Mae hyd petryal yn $12.4$ cm a'i led yn $7.8$ cm, y ddau'n gywir i $1$ lle degol.`, R`The length of a rectangle is $12.4$ cm and its width is $7.8$ cm, both correct to $1$ decimal place.`], p: [
        N("(a)", 1, R`Ysgrifennwch derfan uchaf y hyd.`, R`Write down the upper bound of the length.`, [A("cm", 12.45)], [S(R`$12.45$`)]),
        N("(b)", 2, R`Cyfrifwch derfan isaf arwynebedd y petryal.`, R`Work out the lower bound of the area of the rectangle.`, [A("cm²", 95.7125, 0.0001)], [S(R`$12.35 \times 7.75$`), S(R`$= 95.7125$`)]),
        N("(c)", 3, R`Mae rhedwr yn rhedeg $250$ m, yn gywir i'r $10$ m agosaf, mewn $31.6$ eiliad, yn gywir i'r $0.1$ eiliad agosaf. Cyfrifwch derfan uchaf ei buanedd, yn gywir i $2$ le degol.`, R`A runner runs $250$ m, correct to the nearest $10$ m, in $31.6$ seconds, correct to the nearest $0.1$ second. Work out the upper bound of her speed, correct to $2$ decimal places.`, [A("m/s", r2(255 / 31.55), D2)], [S(R`$255$`), S(R`$31.55$`), S(R`$255 \div 31.55 = ${r2(255 / 31.55)}$`)])] },

      { topic: "g-scale", q: [R`Mae llong yn hwylio $18$ km ar gyfeiriant $060°$, ac yna $25$ km ar gyfeiriant $150°$.`, R`A ship sails $18$ km on a bearing of $060°$, then $25$ km on a bearing of $150°$.`], p: [
        N("(a)", 3, R`Pa mor bell yw'r llong o'i man cychwyn? Rhowch eich ateb yn gywir i $1$ lle degol.`, R`How far is the ship from its starting point? Give your answer correct to $1$ decimal place.`, [A("km", r1(dist), D1)], [W(R`Mae'r ongl rhwng y ddwy daith yn $90°$`, R`The angle between the two legs is $90°$`), S(R`$\sqrt{18^2 + 25^2}$`), S(R`$= ${r1(dist)}$`)]),
        N("(b)", 3, R`Darganfyddwch gyfeiriant y llong o'i man cychwyn, yn gywir i $1$ lle degol.`, R`Find the bearing of the ship from its starting point, correct to $1$ decimal place.`, [A("°", r1(brg), D1)], [S(R`$\tan^{-1}\left(\dfrac{25}{18}\right) = ${r1(brg - 60)}°$`), S(R`$60 + ${r1(brg - 60)}$`), S(R`$= ${r1(brg)}°$`)])] },

      { topic: "g-averages", q: [R`Mae'r amseroedd (munudau) a dreuliodd $40$ o ddisgyblion ar waith cartref wedi'u grwpio: $0 \leqslant t < 10$: $4$; $10 \leqslant t < 20$: $11$; $20 \leqslant t < 30$: $15$; $30 \leqslant t < 40$: $7$; $40 \leqslant t < 60$: $3$.`, R`The times (minutes) that $40$ pupils spent on homework are grouped: $0 \leqslant t < 10$: $4$; $10 \leqslant t < 20$: $11$; $20 \leqslant t < 30$: $15$; $30 \leqslant t < 40$: $7$; $40 \leqslant t < 60$: $3$.`], p: [
        N("(a)", 3, R`Amcangyfrifwch yr amser cymedrig, yn gywir i $1$ lle degol.`, R`Estimate the mean time, correct to $1$ decimal place.`, [A("min", 23.9, D1)], [W(R`Canolbwyntiau $5, 15, 25, 35, 50$`, R`Midpoints $5, 15, 25, 35, 50$`), S(R`$\sum fx = 955$`), S(R`$955 \div 40 = 23.9$`)]),
        T("(b)", 1, R`Ym mha ddosbarth mae'r canolrif?`, R`Which class contains the median?`, [S(R`$20 \leqslant t < 30$`)]),
        N("(c)", 1, R`Darganfyddwch ddwysedd amlder y dosbarth $40 \leqslant t < 60$.`, R`Find the frequency density of the class $40 \leqslant t < 60$.`, [A("", 0.15)], [S(R`$3 \div 20 = 0.15$`)]),
        N("(d)", 2, R`Pa ganran o'r disgyblion a dreuliodd $30$ munud neu fwy?`, R`What percentage of the pupils spent $30$ minutes or more?`, [A("%", 25)], [S(R`$7 + 3 = 10$`), S(R`$\tfrac{10}{40} \times 100 = 25$`)])] },

      { topic: "g-histogram", q: [R`Mae histogram yn dangos y dwyseddau amlder hyn: $0 \leqslant x < 5$: $2.4$; $5 \leqslant x < 10$: $4.0$; $10 \leqslant x < 20$: $3.1$; $20 \leqslant x < 40$: $0.9$.`, R`A histogram shows these frequency densities: $0 \leqslant x < 5$: $2.4$; $5 \leqslant x < 10$: $4.0$; $10 \leqslant x < 20$: $3.1$; $20 \leqslant x < 40$: $0.9$.`], p: [
        N("(a)", 3, R`Darganfyddwch gyfanswm yr amlder.`, R`Find the total frequency.`, [A("", 81)], [S(R`$12,\ 20,\ 31,\ 18$`), W(R`Amlder $=$ dwysedd $\times$ lled`, R`Frequency $=$ density $\times$ width`), S(R`$81$`)]),
        N("(b)", 2, R`Amcangyfrifwch nifer y gwerthoedd rhwng $8$ a $15$.`, R`Estimate the number of values between $8$ and $15$.`, [A("", 23.5, 0.5)], [S(R`$2 \times 4.0 = 8$, $5 \times 3.1 = 15.5$`), S(R`$23.5$`)]),
        T("(c)", 2, R`Ym mha ddosbarth mae'r canolrif? Dangoswch eich gwaith.`, R`Which class contains the median? Show your working.`, [W(R`$41$fed gwerth; amlderau cronnus $12, 32, 63$`, R`$41$st value; cumulative frequencies $12, 32, 63$`), S(R`$10 \leqslant x < 20$`)])] },

      { topic: "g-scatter", q: [R`Hafaliad y llinell ffit orau ar gyfer sgôr prawf ($y$) yn erbyn oriau adolygu ($x$) yw $y = 1.8x + 12$. Roedd y data ar gyfer rhwng $2$ a $25$ awr.`, R`The equation of the line of best fit for test score ($y$) against hours of revision ($x$) is $y = 1.8x + 12$. The data was for between $2$ and $25$ hours.`], p: [
        N("(a)", 1, R`Amcangyfrifwch y sgôr ar gyfer $15$ awr o adolygu.`, R`Estimate the score for $15$ hours of revision.`, [A("", 39)], [S(R`$1.8 \times 15 + 12 = 39$`)]),
        T("(b)", 1, R`Pam byddai'n annibynadwy amcangyfrif sgôr ar gyfer $60$ awr?`, R`Why would it be unreliable to estimate a score for $60$ hours?`, [W(R`Mae'n allosod y tu hwnt i'r data`, R`It is extrapolating beyond the data`)]),
        T("(c)", 1, R`Pa fath o gydberthyniad sydd?`, R`What type of correlation is there?`, [W(R`Positif`, R`Positive`)]),
        T("(d)", 2, R`Esboniwch beth mae'r graddiant $1.8$ yn ei olygu yn y cyd-destun hwn.`, R`Explain what the gradient $1.8$ means in this context.`, [W(R`Am bob awr ychwanegol o adolygu`, R`For each extra hour of revision`), W(R`mae'r sgôr yn codi tua $1.8$ marc`, R`the score goes up by about $1.8$ marks`)])] },

      { topic: "g-quadratics", q: [R`Atebwch y ddwy ran.`, R`Answer both parts.`], p: [
        N("(a)", 3, R`Datryswch $3x^2 - 5x - 4 = 0$. Rhowch eich atebion yn gywir i $2$ le degol.`, R`Solve $3x^2 - 5x - 4 = 0$. Give your answers correct to $2$ decimal places.`, [A("lleiaf|smaller", r2(x2), D2), A("mwyaf|larger", r2(x1), D2)], [S(R`$x = \dfrac{5 \pm \sqrt{25 + 48}}{6}$`), S(R`$x = ${r2(x1)}$`), S(R`$x = ${r2(x2)}$`)]),
        N("(b)", 4, R`Mae gan betryal hyd $(x + 3)$ cm a lled $x$ cm. Ei arwynebedd yw $50$ cm². Darganfyddwch $x$, yn gywir i $2$ le degol.`, R`A rectangle has length $(x + 3)$ cm and width $x$ cm. Its area is $50$ cm². Find $x$, correct to $2$ decimal places.`, [A("x", r2(xr), D2)],
          [S(R`$x(x + 3) = 50$`), S(R`$x^2 + 3x - 50 = 0$`), S(R`$x = \dfrac{-3 + \sqrt{209}}{2}$`), S(R`$= ${r2(xr)}$`)])] },

      { topic: "g-datacollect", q: [R`Mae $750$ o ddisgyblion mewn ysgol: Bl. $7$: $180$, Bl. $8$: $165$, Bl. $9$: $150$, Bl. $10$: $135$, Bl. $11$: $120$. Mae'r pennaeth yn cymryd sampl haenedig o $50$ disgybl.`, R`A school has $750$ pupils: Yr $7$: $180$, Yr $8$: $165$, Yr $9$: $150$, Yr $10$: $135$, Yr $11$: $120$. The head takes a stratified sample of $50$ pupils.`], p: [
        N("(a)", 2, R`Faint o ddisgyblion Blwyddyn $8$ ddylai fod yn y sampl?`, R`How many Year $8$ pupils should be in the sample?`, [A("", 11)], [S(R`$\tfrac{165}{750} \times 50$`), S(R`$= 11$`)]),
        T("(b)", 2, R`Pam mae sampl haenedig yn well na sampl hap syml yma?`, R`Why is a stratified sample better than a simple random sample here?`, [W(R`Mae pob blwyddyn yn cael ei chynrychioli`, R`Every year group is represented`), W(R`yn ôl ei maint`, R`in proportion to its size`)]),
        T("(c)", 1, R`Mae un cwestiwn yn gofyn: "Ydych chi'n cytuno bod gwaith cartref yn wastraff amser?" Beth sydd o'i le ar y cwestiwn hwn?`, R`One question asks: "Do you agree that homework is a waste of time?" What is wrong with this question?`, [W(R`Mae'n gwestiwn arweiniol / tueddol`, R`It is a leading / biased question`)])] },

      { topic: "g-volume", q: [R`Mae tanc dŵr ar ffurf silindr gyda radiws $0.8$ m ac uchder $1.5$ m. ($1$ m³ $= 1000$ litr)`, R`A water tank is a cylinder with radius $0.8$ m and height $1.5$ m. ($1$ m³ $= 1000$ litres)`], p: [
        N("(a)", 3, R`Faint o litrau mae'r tanc yn eu dal? Rhowch eich ateb i'r litr agosaf.`, R`How many litres does the tank hold? Give your answer to the nearest litre.`, [A("l", Math.round(cap), 0.5)], [S(R`$\pi \times 0.8^2 \times 1.5$`), S(R`$= 3.016$ m³`), S(R`$${Math.round(cap)}$`)]),
        N("(b)", 3, R`Mae'r tanc gwag yn llenwi ar $12$ litr y funud. Faint o amser mae'n ei gymryd i'w lenwi? Rhowch eich ateb mewn oriau a munudau, i'r funud agosaf.`, R`The empty tank fills at $12$ litres per minute. How long does it take to fill? Give your answer in hours and minutes, to the nearest minute.`, [A("awr|hours", 4), A("munud|minutes", 11, 0.5)],
          [S(R`$${Math.round(cap)} \div 12$`), S(R`$= ${r1(mins)}$ min`), S(R`$4$ h $11$ min`)])] },

      { topic: "g-pythag", q: [R`Mae ciwboid yn mesur $8$ cm wrth $6$ cm wrth $5$ cm.`, R`A cuboid measures $8$ cm by $6$ cm by $5$ cm.`], p: [
        N("(a)", 2, R`Darganfyddwch hyd croeslin y sylfaen $8$ cm wrth $6$ cm.`, R`Find the length of the diagonal of the $8$ cm by $6$ cm base.`, [A("cm", 10)], [S(R`$\sqrt{64 + 36}$`), S(R`$= 10$`)]),
        N("(b)", 2, R`Darganfyddwch hyd croeslin hiraf y ciwboid, yn gywir i $1$ lle degol.`, R`Find the length of the longest diagonal of the cuboid, correct to $1$ decimal place.`, [A("cm", r1(Math.sqrt(125)), D1)], [S(R`$\sqrt{10^2 + 5^2}$`), S(R`$= ${r1(Math.sqrt(125))}$`)]),
        N("(c)", 3, R`Darganfyddwch yr ongl rhwng y groeslin hiraf a'r sylfaen, yn gywir i $1$ lle degol.`, R`Find the angle between the longest diagonal and the base, correct to $1$ decimal place.`, [A("°", r1(deg(Math.atan(0.5))), D1)], [W(R`Triongl ongl sgwâr gydag ochrau $10$ a $5$`, R`Right-angled triangle with sides $10$ and $5$`), S(R`$\tan^{-1}\left(\dfrac{5}{10}\right)$`), S(R`$= ${r1(deg(Math.atan(0.5)))}°$`)])] },

      { topic: "g-cumfreq", q: [R`Ar gyfer $80$ o fyfyrwyr, mae cromlin amlder cronnus yn rhoi: lleiaf $12$, chwartel isaf $34$, canolrif $47$, chwartel uchaf $58$, mwyaf $81$.`, R`For $80$ students, a cumulative frequency curve gives: minimum $12$, lower quartile $34$, median $47$, upper quartile $58$, maximum $81$.`], p: [
        N("(a)", 1, R`Darganfyddwch yr amrediad rhyngchwartel.`, R`Find the interquartile range.`, [A("", 24)], [S(R`$58 - 34 = 24$`)]),
        T("(b)", 2, R`Mewn grŵp arall, y canolrif yw $52$ a'r amrediad rhyngchwartel yw $15$. Cymharwch y ddau grŵp.`, R`In another group, the median is $52$ and the interquartile range is $15$. Compare the two groups.`, [W(R`Roedd yr ail grŵp wedi gwneud yn well ar gyfartaledd (canolrif uwch)`, R`The second group did better on average (higher median)`), W(R`Roedd yr ail grŵp yn fwy cyson (ARCh llai)`, R`The second group was more consistent (smaller IQR)`)]),
        N("(c)", 1, R`Tua faint o fyfyrwyr gafodd fwy na $58$?`, R`About how many students scored more than $58$?`, [A("", 20)], [S(R`$\tfrac14 \times 80 = 20$`)])] }
    ]
  });
})();
