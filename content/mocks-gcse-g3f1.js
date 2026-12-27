// GCSE Maths and Numeracy mock: Unit 3 (calculator-allowed), Foundation tier, paper 1. Original questions in WJEC style. 75 marks, 1 h 45 min.
(() => {
  const R = String.raw, r1 = (x) => Math.round(x * 10) / 10, PI = Math.PI, rad = (d) => (d * PI) / 180, deg = (x) => (x * 180) / PI;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u], D1 = 0.051;
  const o1 = 15 * Math.sin(rad(35)), th = deg(Math.atan(0.7)), h1 = 25 * Math.tan(rad(40));
  (window.MOCKS = window.MOCKS || []).push({
    id: "g3f-m1", gcse: true, subj: "maths", unit: "g3", mins: 105, kit: ["pen", "paper", "calc"], total: 75,
    t: ["Arholiad ffug 1: Uned 3, Haen Sylfaenol", "Mock exam 1: Unit 3, Foundation tier"],
    qs: [
      { topic: "g-units", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Newidiwch $3.5$ km yn fetrau.`, R`Change $3.5$ km into metres.`, [A("m", 3500)], [S(R`$3.5 \times 1000 = 3500$`)]),
        N("(b)", 1, R`Newidiwch $2400$ g yn gilogramau.`, R`Change $2400$ g into kilograms.`, [A("kg", 2.4)], [S(R`$2400 \div 1000 = 2.4$`)]),
        N("(c)", 2, R`Faint o gwpanau $250$ ml y gellir eu llenwi o $2$ litr o ddŵr?`, R`How many $250$ ml cups can be filled from $2$ litres of water?`, [A("", 8)], [S(R`$2$ l $= 2000$ ml`), S(R`$2000 \div 250 = 8$`)])] },

      { topic: "g-area", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Mae petryal yn $8$ cm wrth $5$ cm. Darganfyddwch ei berimedr a'i arwynebedd.`, R`A rectangle is $8$ cm by $5$ cm. Find its perimeter and its area.`, [A("perimedr|perimeter (cm)", 26), A("arwynebedd|area (cm²)", 40)], [S(R`$8 + 5 + 8 + 5 = 26$`), S(R`$8 \times 5 = 40$`)]),
        N("(b)", 1, R`Mae gan driongl sail $10$ cm ac uchder perpendicwlar $7$ cm. Darganfyddwch ei arwynebedd.`, R`A triangle has base $10$ cm and perpendicular height $7$ cm. Find its area.`, [A("cm²", 35)], [S(R`$\tfrac12 \times 10 \times 7 = 35$`)]),
        N("(c)", 2, R`Darganfyddwch arwynebedd cylch gyda radiws $6$ cm, yn gywir i $1$ lle degol.`, R`Find the area of a circle with radius $6$ cm, correct to $1$ decimal place.`, [A("cm²", r1(36 * PI), D1)], [S(R`$\pi \times 6^2$`), S(R`$= ${r1(36 * PI)}$`)])] },

      { topic: "g-volume", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Darganfyddwch gyfaint ciwboid $6$ cm wrth $4$ cm wrth $3$ cm.`, R`Find the volume of a $6$ cm by $4$ cm by $3$ cm cuboid.`, [A("cm³", 72)], [S(R`$6 \times 4 \times 3 = 72$`)]),
        N("(b)", 2, R`Darganfyddwch arwynebedd arwyneb yr un ciwboid.`, R`Find the surface area of the same cuboid.`, [A("cm²", 108)], [S(R`$24 + 18 + 12 = 54$`), S(R`$2 \times 54 = 108$`)]),
        N("(c)", 3, R`Mae gan silindr radiws $5$ cm ac uchder $12$ cm. Darganfyddwch ei gyfaint, yn gywir i $1$ lle degol.`, R`A cylinder has radius $5$ cm and height $12$ cm. Find its volume, correct to $1$ decimal place.`, [A("cm³", r1(300 * PI), D1)], [S(R`$\pi \times 5^2 = 78.54$`), S(R`$78.54 \times 12$`), S(R`$= ${r1(300 * PI)}$`)])] },

      { topic: "g-units", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Mae car yn teithio $180$ km mewn $2.5$ awr. Beth yw ei fuanedd cyfartalog mewn km/awr?`, R`A car travels $180$ km in $2.5$ hours. What is its average speed in km/h?`, [A("km/h", 72)], [S(R`$180 \div 2.5 = 72$`)]),
        N("(b)", 2, R`Pa mor bell mae car yn teithio mewn $45$ munud ar $72$ km/awr?`, R`How far does a car travel in $45$ minutes at $72$ km/h?`, [A("km", 54)], [S(R`$45$ min $= 0.75$ h`), S(R`$72 \times 0.75 = 54$`)]),
        N("(c)", 2, R`Faint o funudau mae'n eu cymryd i deithio $60$ km ar $48$ km/awr?`, R`How many minutes does it take to travel $60$ km at $48$ km/h?`, [A("", 75)], [S(R`$60 \div 48 = 1.25$ h`), S(R`$1.25 \times 60 = 75$`)])] },

      { topic: "g-pythag", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Mae ochrau byrraf triongl ongl sgwâr yn $9$ cm a $12$ cm. Darganfyddwch yr hypotenws.`, R`The shorter sides of a right-angled triangle are $9$ cm and $12$ cm. Find the hypotenuse.`, [A("cm", 15)], [S(R`$81 + 144 = 225$`), S(R`$\sqrt{225} = 15$`)]),
        N("(b)", 2, R`Hypotenws triongl ongl sgwâr yw $10$ cm ac un ochr yw $7$ cm. Darganfyddwch yr ochr arall, yn gywir i $1$ lle degol.`, R`The hypotenuse of a right-angled triangle is $10$ cm and one side is $7$ cm. Find the other side, correct to $1$ decimal place.`, [A("cm", r1(Math.sqrt(51)), D1)], [S(R`$100 - 49 = 51$`), S(R`$\sqrt{51} = ${r1(Math.sqrt(51))}$`)]),
        T("(c)", 2, R`Mae gan driongl ochrau $5$ cm, $11$ cm a $12$ cm. Ydy e'n driongl ongl sgwâr? Dangoswch eich gwaith.`, R`A triangle has sides $5$ cm, $11$ cm and $12$ cm. Is it right-angled? Show your working.`, [S(R`$5^2 + 11^2 = 146$, $12^2 = 144$`), W(R`Nac ydy, oherwydd $146 \neq 144$`, R`No, because $146 \neq 144$`)])] },

      { topic: "g-trig", q: [R`Rhowch bob ateb yn gywir i $1$ lle degol.`, R`Give every answer correct to $1$ decimal place.`], p: [
        N("(a)", 2, R`Mae hypotenws triongl ongl sgwâr yn $15$ cm ac mae un ongl yn $35°$. Darganfyddwch yr ochr gyferbyn â'r ongl hon.`, R`The hypotenuse of a right-angled triangle is $15$ cm and one angle is $35°$. Find the side opposite this angle.`, [A("cm", r1(o1), D1)], [S(R`$15 \sin 35°$`), S(R`$= ${r1(o1)}$`)]),
        N("(b)", 2, R`Mewn triongl ongl sgwâr, mae'r ochr gyferbyn ag ongl $\theta$ yn $7$ cm a'r ochr gyfagos yn $10$ cm. Darganfyddwch $\theta$.`, R`In a right-angled triangle, the side opposite angle $\theta$ is $7$ cm and the adjacent side is $10$ cm. Find $\theta$.`, [A("°", r1(th), D1)], [S(R`$\tan \theta = \tfrac{7}{10}$`), S(R`$\theta = ${r1(th)}°$`)]),
        N("(c)", 2, R`O bwynt $25$ m o waelod coeden, yr ongl godi i ben y goeden yw $40°$. Pa mor dal yw'r goeden?`, R`From a point $25$ m from the base of a tree, the angle of elevation to the top of the tree is $40°$. How tall is the tree?`, [A("m", r1(h1), D1)], [S(R`$25 \tan 40°$`), S(R`$= ${r1(h1)}$`)])] },

      { topic: "g-averages", q: [R`Dyma nifer y negeseuon a anfonodd Gwen bob dydd am wythnos: $4,\ 7,\ 7,\ 9,\ 12,\ 15,\ 2$.`, R`Here are the numbers of messages Gwen sent each day for a week: $4,\ 7,\ 7,\ 9,\ 12,\ 15,\ 2$.`], p: [
        N("(a)", 1, R`Beth yw'r modd?`, R`What is the mode?`, [A("", 7)], [S(R`$7$`)]),
        N("(b)", 1, R`Beth yw'r canolrif?`, R`What is the median?`, [A("", 7)], [S(R`$2, 4, 7, 7, 9, 12, 15$: $7$`)]),
        N("(c)", 2, R`Cyfrifwch y cymedr.`, R`Work out the mean.`, [A("", 8)], [S(R`$56$`), S(R`$56 \div 7 = 8$`)]),
        N("(d)", 1, R`Beth yw'r amrediad?`, R`What is the range?`, [A("", 13)], [S(R`$15 - 2 = 13$`)]),
        N("(e)", 1, R`Ar yr wythfed diwrnod, mae hi'n anfon nifer o negeseuon sy'n gwneud y cymedr yn $9$. Faint o negeseuon anfonodd hi ar yr wythfed diwrnod?`, R`On the eighth day, she sends a number of messages that makes the mean $9$. How many messages did she send on the eighth day?`, [A("", 16)], [S(R`$8 \times 9 - 56 = 16$`)])] },

      { topic: "g-charts", q: [R`Gofynnwyd i $60$ o ddisgyblion beth yw eu hoff ffrwyth: afal $18$, banana $15$, oren $12$, grawnwin $15$.`, R`$60$ pupils were asked their favourite fruit: apple $18$, banana $15$, orange $12$, grapes $15$.`], p: [
        N("(a)", 2, R`Cyfrifwch ongl afal mewn siart cylch.`, R`Work out the angle for apple in a pie chart.`, [A("°", 108)], [S(R`$360 \div 60 = 6$`), S(R`$18 \times 6 = 108$`)]),
        N("(b)", 1, R`Cyfrifwch ongl oren mewn siart cylch.`, R`Work out the angle for orange in a pie chart.`, [A("°", 72)], [S(R`$12 \times 6 = 72$`)]),
        N("(c)", 1, R`Pa ffracsiwn o'r disgyblion a ddewisodd banana? Rhowch eich ateb yn ei ffurf symlaf.`, R`What fraction of the pupils chose banana? Give your answer in its simplest form.`, [A("", 0.25, 0.001)], [S(R`$\tfrac{15}{60} = \tfrac14$`)]),
        N("(d)", 2, R`Mewn pictogram, mae un symbol yn cynrychioli $4$ disgybl. Faint o symbolau sydd eu hangen ar gyfer banana?`, R`In a pictogram, one symbol represents $4$ pupils. How many symbols are needed for banana?`, [A("", 3.75)], [S(R`$15 \div 4$`), S(R`$= 3\tfrac34$`)])] },

      { topic: "g-scatter", q: [R`Mae diagram gwasgariad yn dangos taldra ($x$ cm) a lled breichiau ($y$ cm) $20$ o oedolion, rhwng $150$ cm a $190$ cm o daldra. Hafaliad y llinell ffit orau yw $y = 0.9x + 8$.`, R`A scatter diagram shows the height ($x$ cm) and arm span ($y$ cm) of $20$ adults, between $150$ cm and $190$ cm tall. The equation of the line of best fit is $y = 0.9x + 8$.`], p: [
        T("(a)", 1, R`Pa fath o gydberthyniad sydd rhwng taldra a lled breichiau?`, R`What type of correlation is there between height and arm span?`, [W(R`Positif`, R`Positive`)]),
        N("(b)", 1, R`Amcangyfrifwch led breichiau person $160$ cm o daldra.`, R`Estimate the arm span of a person who is $160$ cm tall.`, [A("cm", 152)], [S(R`$0.9 \times 160 + 8 = 152$`)]),
        T("(c)", 1, R`Beth yw allanolyn?`, R`What is an outlier?`, [W(R`Gwerth sydd ddim yn dilyn patrwm y data`, R`A value that does not follow the pattern of the data`)]),
        T("(d)", 2, R`Pam na ddylech chi ddefnyddio'r llinell i amcangyfrif lled breichiau plentyn $100$ cm o daldra?`, R`Why should you not use the line to estimate the arm span of a child who is $100$ cm tall?`, [W(R`Mae $100$ cm y tu allan i ystod y data`, R`$100$ cm is outside the range of the data`), W(R`Allosod yw hyn, ac roedd y data ar gyfer oedolion yn unig`, R`This is extrapolation, and the data was for adults only`)])] },

      { topic: "g-scale", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Graddfa map yw $1 : 25\,000$. Mae dau bwynt $6$ cm ar wahân ar y map. Beth yw'r pellter go iawn mewn km?`, R`A map has scale $1 : 25\,000$. Two points are $6$ cm apart on the map. What is the real distance in km?`, [A("km", 1.5)], [S(R`$6 \times 25\,000 = 150\,000$ cm`), S(R`$= 1.5$ km`)]),
        N("(b)", 1, R`Mae cyfeiriant $B$ o $A$ yn $070°$. Beth yw cyfeiriant $A$ o $B$?`, R`The bearing of $B$ from $A$ is $070°$. What is the bearing of $A$ from $B$?`, [A("°", 250)], [S(R`$070 + 180 = 250°$`)]),
        N("(c)", 2, R`Mae model o gar wedi'i wneud wrth raddfa $1 : 20$. Mae'r car go iawn yn $4.2$ m o hyd. Pa mor hir yw'r model mewn cm?`, R`A model car is made to a scale of $1 : 20$. The real car is $4.2$ m long. How long is the model in cm?`, [A("cm", 21)], [S(R`$4.2$ m $= 420$ cm`), S(R`$420 \div 20 = 21$`)])] },

      { topic: "g-bounds", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Mae hyd yn $37$ cm, i'r cm agosaf. Ysgrifennwch y terfan isaf a'r terfan uchaf.`, R`A length is $37$ cm, to the nearest cm. Write down the lower bound and the upper bound.`, [A("isaf|lower", 36.5), A("uchaf|upper", 37.5)], [S(R`$36.5$`), S(R`$37.5$`)]),
        N("(b)", 2, R`Mae màs yn $2.4$ kg, yn gywir i $1$ lle degol. Ysgrifennwch y cyfwng gwall $a \leqslant m < b$.`, R`A mass is $2.4$ kg, correct to $1$ decimal place. Write the error interval $a \leqslant m < b$.`, [A("a", 2.35), A("b", 2.45)], [S(R`$2.35$`), S(R`$2.45$`)]),
        N("(c)", 2, R`Mae pob un o $8$ bocs yn pwyso $12$ kg, i'r kg agosaf. Beth yw'r cyfanswm màs mwyaf posibl?`, R`Each of $8$ boxes weighs $12$ kg, to the nearest kg. What is the greatest possible total mass?`, [A("kg", 100)], [S(R`$12.5$`), S(R`$8 \times 12.5 = 100$`)])] },

      { topic: "g-datacollect", q: [R`Mae Owain yn cynnal arolwg o ddisgyblion ei ysgol.`, R`Owain is doing a survey of the pupils in his school.`], p: [
        T("(a)", 1, R`Ydy maint esgidiau yn ddata arwahanol neu'n ddata di-dor?`, R`Is shoe size discrete or continuous data?`, [W(R`Arwahanol`, R`Discrete`)]),
        T("(b)", 1, R`Mae'n casglu'r data ei hun. Ydy hwn yn ddata cynradd neu'n ddata eilaidd?`, R`He collects the data himself. Is this primary or secondary data?`, [W(R`Cynradd`, R`Primary`)]),
        T("(c)", 2, R`Mae un cwestiwn yn gofyn "Faint o deledu ydych chi'n ei wylio?" gyda'r blychau "Llawer", "Peth", "Dim". Rhowch ddwy ffordd o wella'r cwestiwn.`, R`One question asks "How much TV do you watch?" with the boxes "A lot", "Some", "None". Give two ways to improve the question.`, [W(R`Rhoi cyfnod amser (e.e. bob dydd)`, R`Give a time period (e.g. each day)`), W(R`Defnyddio blychau rhifiadol heb orgyffwrdd (e.e. $0$–$1$ awr, mwy nag $1$ awr hyd at $2$ awr)`, R`Use numerical boxes that don't overlap (e.g. $0$–$1$ hour, more than $1$ up to $2$ hours)`)]),
        N("(d)", 1, R`Mae $820$ o ddisgyblion yn yr ysgol. Mae'n holi $\tfrac{1}{10}$ ohonyn nhw. Faint o ddisgyblion mae'n eu holi?`, R`There are $820$ pupils in the school. He asks $\tfrac{1}{10}$ of them. How many pupils does he ask?`, [A("", 82)], [S(R`$820 \div 10 = 82$`)])] },

      { topic: "g-cumfreq", q: [R`Mae plot blwch yn dangos sgorau grŵp A mewn prawf: lleiaf $18$, chwartel isaf $25$, canolrif $31$, chwartel uchaf $40$, mwyaf $52$.`, R`A box plot shows group A's scores in a test: minimum $18$, lower quartile $25$, median $31$, upper quartile $40$, maximum $52$.`], p: [
        N("(a)", 1, R`Ysgrifennwch y canolrif.`, R`Write down the median.`, [A("", 31)], [S(R`$31$`)]),
        N("(b)", 1, R`Darganfyddwch yr amrediad.`, R`Find the range.`, [A("", 34)], [S(R`$52 - 18 = 34$`)]),
        N("(c)", 1, R`Darganfyddwch yr amrediad rhyngchwartel.`, R`Find the interquartile range.`, [A("", 15)], [S(R`$40 - 25 = 15$`)]),
        T("(d)", 2, R`Canolrif grŵp B yw $35$ a'i amrediad rhyngchwartel yw $9$. Cymharwch y ddau grŵp.`, R`Group B's median is $35$ and its interquartile range is $9$. Compare the two groups.`, [W(R`Gwnaeth grŵp B yn well ar gyfartaledd (canolrif uwch)`, R`Group B did better on average (higher median)`), W(R`Roedd grŵp B yn fwy cyson (ARCh llai)`, R`Group B was more consistent (smaller IQR)`)])] },

      { topic: "g-area", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Darganfyddwch arwynebedd hanner cylch gyda diamedr $10$ cm, yn gywir i $1$ lle degol.`, R`Find the area of a semicircle with diameter $10$ cm, correct to $1$ decimal place.`, [A("cm²", r1(12.5 * PI), D1)], [S(R`$\tfrac12 \times \pi \times 5^2$`), S(R`$= ${r1(12.5 * PI)}$`)]),
        N("(b)", 2, R`Mae gan drapesiwm ochrau paralel $6$ cm a $10$ cm, ac uchder $4$ cm. Darganfyddwch ei arwynebedd.`, R`A trapezium has parallel sides $6$ cm and $10$ cm, and height $4$ cm. Find its area.`, [A("cm²", 32)], [S(R`$\tfrac12(6 + 10) \times 4$`), S(R`$= 32$`)]),
        N("(c)", 1, R`Mae gan baralelogram sail $9$ cm ac uchder perpendicwlar $5$ cm. Darganfyddwch ei arwynebedd.`, R`A parallelogram has base $9$ cm and perpendicular height $5$ cm. Find its area.`, [A("cm²", 45)], [S(R`$9 \times 5 = 45$`)])] }
    ]
  });
})();
