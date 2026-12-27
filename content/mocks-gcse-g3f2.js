// GCSE Maths and Numeracy mock: Unit 3 (calculator-allowed), Foundation tier, paper 2. Original questions in WJEC style. 75 marks, 1 h 45 min.
(() => {
  const R = String.raw, r1 = (x) => Math.round(x * 10) / 10, PI = Math.PI, rad = (d) => (d * PI) / 180, deg = (x) => (x * 180) / PI;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u], D1 = 0.051;
  const o2 = 12 * Math.tan(rad(28)), a2 = deg(Math.acos(13 / 20)), a3 = deg(Math.asin(0.4 / 3.5));
  (window.MOCKS = window.MOCKS || []).push({
    id: "g3f-m2", gcse: true, subj: "maths", unit: "g3", mins: 105, kit: ["pen", "paper", "calc"], total: 75,
    t: ["Arholiad ffug 2: Uned 3, Haen Sylfaenol", "Mock exam 2: Unit 3, Foundation tier"],
    qs: [
      { topic: "g-units", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Newidiwch $4.5$ kg yn gramau.`, R`Change $4.5$ kg into grams.`, [A("g", 4500)], [S(R`$4.5 \times 1000 = 4500$`)]),
        N("(b)", 1, R`Newidiwch $750$ cm yn fetrau.`, R`Change $750$ cm into metres.`, [A("m", 7.5)], [S(R`$750 \div 100 = 7.5$`)]),
        N("(c)", 2, R`Ysgrifennwch $2.25$ awr mewn oriau a munudau.`, R`Write $2.25$ hours in hours and minutes.`, [A("awr|hours", 2), A("munud|minutes", 15)], [S(R`$0.25 \times 60 = 15$`), S(R`$2$ h $15$ min`)])] },

      { topic: "g-area", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Perimedr sgwâr yw $36$ cm. Beth yw ei arwynebedd?`, R`The perimeter of a square is $36$ cm. What is its area?`, [A("cm²", 81)], [S(R`$36 \div 4 = 9$`), S(R`$9^2 = 81$`)]),
        N("(b)", 2, R`Darganfyddwch gylchedd cylch gyda diamedr $14$ cm, yn gywir i $1$ lle degol.`, R`Find the circumference of a circle with diameter $14$ cm, correct to $1$ decimal place.`, [A("cm", r1(14 * PI), D1)], [S(R`$\pi \times 14$`), S(R`$= ${r1(14 * PI)}$`)]),
        N("(c)", 1, R`Mae siâp L wedi'i wneud o betryal $10$ cm wrth $8$ cm gyda sgwâr $4$ cm wrth $3$ cm wedi'i dorri allan o un gornel. Darganfyddwch ei arwynebedd.`, R`An L shape is made from a $10$ cm by $8$ cm rectangle with a $4$ cm by $3$ cm rectangle cut out of one corner. Find its area.`, [A("cm²", 68)], [S(R`$80 - 12 = 68$`)])] },

      { topic: "g-volume", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Darganfyddwch gyfaint ciwb gydag ochrau $4$ cm.`, R`Find the volume of a cube with sides $4$ cm.`, [A("cm³", 64)], [S(R`$4^3 = 64$`)]),
        N("(b)", 2, R`Mae trawstoriad prism yn driongl gyda sail $6$ cm ac uchder $4$ cm. Mae'r prism yn $15$ cm o hyd. Darganfyddwch ei gyfaint.`, R`The cross-section of a prism is a triangle with base $6$ cm and height $4$ cm. The prism is $15$ cm long. Find its volume.`, [A("cm³", 180)], [S(R`$\tfrac12 \times 6 \times 4 = 12$`), S(R`$12 \times 15 = 180$`)]),
        N("(c)", 3, R`Mae tanc pysgod yn $60$ cm wrth $30$ cm wrth $40$ cm. Faint o litrau mae'n eu dal? ($1$ litr $= 1000$ cm³)`, R`A fish tank is $60$ cm by $30$ cm by $40$ cm. How many litres does it hold? ($1$ litre $= 1000$ cm³)`, [A("l", 72)], [S(R`$60 \times 30 \times 40$`), S(R`$= 72\,000$ cm³`), S(R`$72$ l`)])] },

      { topic: "g-units", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Màs gwrthrych yw $360$ g a'i gyfaint yw $45$ cm³. Beth yw ei ddwysedd mewn g/cm³?`, R`An object has mass $360$ g and volume $45$ cm³. What is its density in g/cm³?`, [A("g/cm³", 8)], [W(R`Dwysedd $=$ màs $\div$ cyfaint`, R`Density $=$ mass $\div$ volume`), S(R`$360 \div 45 = 8$`)]),
        N("(b)", 1, R`Dwysedd defnydd yw $2.5$ g/cm³. Beth yw màs $30$ cm³ ohono?`, R`A material has density $2.5$ g/cm³. What is the mass of $30$ cm³ of it?`, [A("g", 75)], [S(R`$2.5 \times 30 = 75$`)]),
        N("(c)", 2, R`Newidiwch $15$ m/s yn km/awr.`, R`Change $15$ m/s into km/h.`, [A("km/h", 54)], [S(R`$15 \times 3600 = 54\,000$ m`), S(R`$54$ km/h`)])] },

      { topic: "g-pythag", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Mae ochrau byrraf triongl ongl sgwâr yn $6$ cm ac $8$ cm. Darganfyddwch yr hypotenws.`, R`The shorter sides of a right-angled triangle are $6$ cm and $8$ cm. Find the hypotenuse.`, [A("cm", 10)], [S(R`$\sqrt{36 + 64} = 10$`)]),
        N("(b)", 2, R`Mae petryal yn $12$ cm wrth $5$ cm. Darganfyddwch hyd ei groeslin.`, R`A rectangle is $12$ cm by $5$ cm. Find the length of its diagonal.`, [A("cm", 13)], [S(R`$144 + 25 = 169$`), S(R`$\sqrt{169} = 13$`)]),
        N("(c)", 3, R`Mae ysgol $5$ m o hyd yn pwyso yn erbyn wal fertigol. Mae ei throed $1.4$ m o'r wal. Pa mor uchel i fyny'r wal mae'n cyrraedd?`, R`A $5$ m ladder leans against a vertical wall. Its foot is $1.4$ m from the wall. How far up the wall does it reach?`, [A("m", 4.8, 0.001)], [S(R`$5^2 - 1.4^2$`), S(R`$= 25 - 1.96 = 23.04$`), S(R`$\sqrt{23.04} = 4.8$`)])] },

      { topic: "g-trig", q: [R`Rhowch bob ateb yn gywir i $1$ lle degol.`, R`Give every answer correct to $1$ decimal place.`], p: [
        N("(a)", 2, R`Mewn triongl ongl sgwâr, mae ongl o $28°$ a'r ochr gyfagos iddi yn $12$ cm. Darganfyddwch yr ochr gyferbyn.`, R`In a right-angled triangle, there is an angle of $28°$ and the side adjacent to it is $12$ cm. Find the opposite side.`, [A("cm", r1(o2), D1)], [S(R`$12 \tan 28°$`), S(R`$= ${r1(o2)}$`)]),
        N("(b)", 2, R`Mewn triongl ongl sgwâr, yr hypotenws yw $20$ cm a'r ochr gyfagos i ongl $\theta$ yw $13$ cm. Darganfyddwch $\theta$.`, R`In a right-angled triangle, the hypotenuse is $20$ cm and the side adjacent to angle $\theta$ is $13$ cm. Find $\theta$.`, [A("°", r1(a2), D1)], [S(R`$\cos \theta = \tfrac{13}{20}$`), S(R`$\theta = ${r1(a2)}°$`)]),
        N("(c)", 2, R`Mae ramp $3.5$ m o hyd yn codi $0.4$ m yn fertigol. Darganfyddwch yr ongl rhwng y ramp a'r llawr.`, R`A ramp $3.5$ m long rises $0.4$ m vertically. Find the angle between the ramp and the ground.`, [A("°", r1(a3), D1)], [S(R`$\sin \theta = \tfrac{0.4}{3.5}$`), S(R`$\theta = ${r1(a3)}°$`)])] },

      { topic: "g-averages", q: [R`Mae'r tabl amlder yn dangos nifer y goliau mewn $20$ gêm: $0$ gôl: $3$ gêm; $1$ gôl: $7$; $2$ gôl: $5$; $3$ gôl: $4$; $4$ gôl: $1$.`, R`The frequency table shows the number of goals in $20$ matches: $0$ goals: $3$ matches; $1$ goal: $7$; $2$ goals: $5$; $3$ goals: $4$; $4$ goals: $1$.`], p: [
        N("(a)", 1, R`Beth yw'r modd?`, R`What is the mode?`, [A("", 1)], [S(R`$1$`)]),
        N("(b)", 2, R`Faint o goliau a sgoriwyd i gyd?`, R`How many goals were scored altogether?`, [A("", 33)], [S(R`$0 + 7 + 10 + 12 + 4$`), S(R`$= 33$`)]),
        N("(c)", 1, R`Cyfrifwch nifer cymedrig y goliau fesul gêm.`, R`Work out the mean number of goals per match.`, [A("", 1.65)], [S(R`$33 \div 20 = 1.65$`)]),
        N("(d)", 2, R`Darganfyddwch y canolrif.`, R`Find the median.`, [A("", 1.5)], [W(R`Y $10$fed a'r $11$eg gwerth: $1$ a $2$`, R`The $10$th and $11$th values: $1$ and $2$`), S(R`$1.5$`)])] },

      { topic: "g-charts", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Mae siart cylch yn dangos barn $90$ o bobl. Mae un sector yn $100°$. Faint o bobl mae'n eu cynrychioli?`, R`A pie chart shows the views of $90$ people. One sector is $100°$. How many people does it represent?`, [A("", 25)], [S(R`$360 \div 90 = 4°$`), S(R`$100 \div 4 = 25$`)]),
        N("(b)", 1, R`Mewn diagram coesyn a deilen, yr allwedd yw $3 \mid 4 = 34$. Mae gan y coesyn $4$ y dail $1,\ 5,\ 8$. Beth yw'r gwerth mwyaf yn y rhes hon?`, R`In a stem-and-leaf diagram, the key is $3 \mid 4 = 34$. The stem $4$ has the leaves $1,\ 5,\ 8$. What is the largest value in this row?`, [A("", 48)], [S(R`$48$`)]),
        N("(c)", 1, R`Ar ba werth mae'r dosbarth $10 \leqslant x < 20$ yn cael ei blotio mewn polygon amlder?`, R`At what value is the class $10 \leqslant x < 20$ plotted in a frequency polygon?`, [A("", 15)], [S(R`$15$`)]),
        N("(d)", 2, R`Mewn siart cylch arall, mae sector $120°$ yn cynrychioli $30$ o bobl. Faint o bobl oedd yn yr arolwg?`, R`In another pie chart, a $120°$ sector represents $30$ people. How many people were in the survey?`, [A("", 90)], [S(R`$120° = \tfrac13$`), S(R`$30 \times 3 = 90$`)])] },

      { topic: "g-scatter", q: [R`Mae diagram gwasgariad yn dangos tymheredd y tu allan ($x$ °C) a nifer y cotiau a werthwyd ($y$) mewn siop dros $15$ diwrnod, pan oedd y tymheredd rhwng $2$ °C ac $18$ °C. Hafaliad y llinell ffit orau yw $y = -2.5x + 60$.`, R`A scatter diagram shows the outside temperature ($x$ °C) and the number of coats sold ($y$) in a shop over $15$ days, when the temperature was between $2$ °C and $18$ °C. The equation of the line of best fit is $y = -2.5x + 60$.`], p: [
        T("(a)", 1, R`Pa fath o gydberthyniad sydd?`, R`What type of correlation is there?`, [W(R`Negatif`, R`Negative`)]),
        N("(b)", 1, R`Amcangyfrifwch nifer y cotiau a werthwyd pan mae'n $8$ °C.`, R`Estimate the number of coats sold when it is $8$ °C.`, [A("", 40)], [S(R`$-2.5 \times 8 + 60 = 40$`)]),
        N("(c)", 2, R`Ar ba dymheredd byddech chi'n disgwyl gwerthu $35$ cot?`, R`At what temperature would you expect to sell $35$ coats?`, [A("°C", 10)], [S(R`$-2.5x + 60 = 35$`), S(R`$x = 10$`)]),
        T("(d)", 1, R`Mae Elis yn dweud bod tywydd oer yn achosi i bobl brynu cotiau. Ydy'r diagram yn profi hyn? Rhowch reswm.`, R`Elis says cold weather causes people to buy coats. Does the diagram prove this? Give a reason.`, [W(R`Nac ydy: dydy cydberthyniad ddim yn profi achosiaeth`, R`No: correlation does not prove causation`)])] },

      { topic: "g-scale", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Mewn lluniad wrth raddfa, mae $1$ cm yn cynrychioli $2$ m. Mae ystafell yn $4.5$ cm o hyd yn y lluniad. Pa mor hir yw hi go iawn?`, R`In a scale drawing, $1$ cm represents $2$ m. A room is $4.5$ cm long in the drawing. How long is it in real life?`, [A("m", 9)], [S(R`$4.5 \times 2 = 9$`)]),
        N("(b)", 2, R`Graddfa map yw $1 : 100\,000$. Mae dwy dref $25$ km ar wahân. Pa mor bell ar wahân ydyn nhw ar y map, mewn cm?`, R`A map has scale $1 : 100\,000$. Two towns are $25$ km apart. How far apart are they on the map, in cm?`, [A("cm", 25)], [S(R`$25$ km $= 2\,500\,000$ cm`), S(R`$\div 100\,000 = 25$`)]),
        N("(c)", 1, R`Beth yw'r cyfeiriant ar gyfer y cyfeiriad de-orllewin?`, R`What is the bearing for the direction south-west?`, [A("°", 225)], [S(R`$225°$`)]),
        N("(d)", 1, R`Mae cyfeiriant $Q$ o $P$ yn $110°$. Beth yw cyfeiriant $P$ o $Q$?`, R`The bearing of $Q$ from $P$ is $110°$. What is the bearing of $P$ from $Q$?`, [A("°", 290)], [S(R`$110 + 180 = 290°$`)])] },

      { topic: "g-bounds", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Mae hyd yn $6.3$ cm, yn gywir i $1$ lle degol. Beth yw'r terfan isaf?`, R`A length is $6.3$ cm, correct to $1$ decimal place. What is the lower bound?`, [A("cm", 6.25)], [S(R`$6.25$`)]),
        N("(b)", 2, R`Mae $2400$ o bobl mewn cyngerdd, i'r $100$ agosaf. Ysgrifennwch y terfan isaf a'r terfan uchaf.`, R`There are $2400$ people at a concert, to the nearest $100$. Write down the lower bound and the upper bound.`, [A("isaf|lower", 2350), A("uchaf|upper", 2450)], [S(R`$2350$`), S(R`$2450$`)]),
        N("(c)", 3, R`Mae rhaff yn $15$ m o hyd, i'r m agosaf. Mae darn $5$ m o hyd, i'r m agosaf, yn cael ei dorri i ffwrdd. Beth yw'r hyd lleiaf posibl sydd ar ôl?`, R`A rope is $15$ m long, to the nearest m. A piece $5$ m long, to the nearest m, is cut off. What is the smallest possible length left?`, [A("m", 9)], [S(R`$14.5$`), S(R`$5.5$`), S(R`$14.5 - 5.5 = 9$`)])] },

      { topic: "g-datacollect", q: [R`Mae Nia eisiau holi sampl o $50$ o'r $800$ o bobl yn ei phentref.`, R`Nia wants to ask a sample of $50$ of the $800$ people in her village.`], p: [
        N("(a)", 1, R`Pa ganran o'r pentref yw'r sampl?`, R`What percentage of the village is the sample?`, [A("%", 6.25)], [S(R`$\tfrac{50}{800} \times 100 = 6.25$`)]),
        T("(b)", 2, R`Disgrifiwch sut gallai hi ddewis sampl hap.`, R`Describe how she could choose a random sample.`, [W(R`Rhifo pob person o $1$ i $800$`, R`Number every person from $1$ to $800$`), W(R`Defnyddio generadur rhifau hap i ddewis $50$ rhif`, R`Use a random number generator to choose $50$ numbers`)]),
        T("(c)", 2, R`Mae ei chwestiwn yn dweud "Mae'r parc newydd yn wych, on'd yw e?" Esboniwch beth sydd o'i le, ac ysgrifennwch gwestiwn gwell.`, R`Her question says "The new park is great, isn't it?" Explain what is wrong, and write a better question.`, [W(R`Mae'n gwestiwn arweiniol`, R`It is a leading question`), W(R`e.e. "Beth yw eich barn am y parc newydd?" gyda blychau ateb`, R`e.g. "What do you think of the new park?" with answer boxes`)])] },

      { topic: "g-cumfreq", q: [R`Mae cromlin amlder cronnus yn dangos taldra $40$ o bobl. O'r graff: amlder cronnus $10$ ar $152$ cm, $20$ ar $160$ cm, $30$ ar $167$ cm.`, R`A cumulative frequency curve shows the heights of $40$ people. From the graph: cumulative frequency $10$ at $152$ cm, $20$ at $160$ cm, $30$ at $167$ cm.`], p: [
        N("(a)", 1, R`Ar ba amlder cronnus ydych chi'n darllen y canolrif?`, R`At what cumulative frequency do you read the median?`, [A("", 20)], [S(R`$\tfrac12 \times 40 = 20$`)]),
        N("(b)", 1, R`Beth yw'r taldra canolrifol?`, R`What is the median height?`, [A("cm", 160)], [S(R`$160$`)]),
        N("(c)", 1, R`Darganfyddwch yr amrediad rhyngchwartel.`, R`Find the interquartile range.`, [A("cm", 15)], [S(R`$167 - 152 = 15$`)]),
        N("(d)", 2, R`Tua faint o bobl sy'n dalach na $167$ cm?`, R`About how many people are taller than $167$ cm?`, [A("", 10)], [S(R`$40 - 30$`), S(R`$= 10$`)])] },

      { topic: "g-area", q: [R`Rhowch eich atebion i rannau (a) a (b) yn gywir i $1$ lle degol.`, R`Give your answers to parts (a) and (b) correct to $1$ decimal place.`], p: [
        N("(a)", 2, R`Darganfyddwch arwynebedd cylch gyda radiws $3.5$ cm.`, R`Find the area of a circle with radius $3.5$ cm.`, [A("cm²", r1(12.25 * PI), D1)], [S(R`$\pi \times 3.5^2$`), S(R`$= ${r1(12.25 * PI)}$`)]),
        N("(b)", 2, R`Darganfyddwch arwynebedd chwarter cylch gyda radiws $8$ cm.`, R`Find the area of a quarter circle with radius $8$ cm.`, [A("cm²", r1(16 * PI), D1)], [S(R`$\tfrac14 \times \pi \times 8^2$`), S(R`$= ${r1(16 * PI)}$`)]),
        N("(c)", 1, R`Darganfyddwch berimedr sgwâr gydag ochrau $7.5$ cm.`, R`Find the perimeter of a square with sides $7.5$ cm.`, [A("cm", 30)], [S(R`$4 \times 7.5 = 30$`)])] }
    ]
  });
})();
