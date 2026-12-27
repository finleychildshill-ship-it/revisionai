// GCSE Maths and Numeracy mock: Unit 1, Higher tier, paper 2. Original questions in WJEC style. 80 marks, 1 h 45 min, calculator allowed.
(() => {
  const R = String.raw, r2 = (x) => Math.round(x * 100) / 100, r1 = (x) => Math.round(x * 10) / 10;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u], P = 0.005;
  const hotel = (145 * 6 * 1.085) / 1.27, accA = 12000 * 1.028 ** 5, accB = 12000 * 1.035 ** 2 * 1.022 ** 3;
  const mpg = (100 / 1.609) / (6.2 / 4.546), sal3 = 26400 * 1.035 ** 3, mach = 45000 * 0.86 ** 3;
  let yrs = 0; while (0.86 ** yrs >= 0.5) yrs++;
  const e1 = 2.48 ** 3 - Math.sqrt(19.6) / 0.42;
  (window.MOCKS = window.MOCKS || []).push({
    id: "g1h-m2", gcse: true, subj: "maths", unit: "g1", mins: 105, kit: ["pen", "paper", "calc"], total: 80,
    t: ["Arholiad ffug 2: Uned 1, Haen Uwch", "Mock exam 2: Unit 1, Higher tier"],
    qs: [
      { topic: "g-wages", q: [R`Mae Owain yn cael £$11.44$ yr awr ac mae'n gweithio $35$ awr yr wythnos. Ar gyfer y cwestiwn hwn, mae Yswiriant Gwladol yn $8\%$ o'r enillion wythnosol dros £$242$.`, R`Owain is paid £$11.44$ an hour and works $35$ hours a week. For this question, National Insurance is $8\%$ of weekly earnings over £$242$.`], p: [
        N("(a)", 1, R`Beth yw ei gyflog gros wythnosol?`, R`What is his gross weekly pay?`, [A("£", 400.4, P)], [S(R`$11.44 \times 35 = 400.40$`)]),
        N("(b)", 2, R`Faint o Yswiriant Gwladol mae'n ei dalu bob wythnos?`, R`How much National Insurance does he pay each week?`, [A("£", 12.67, 0.011)], [S(R`$400.40 - 242 = 158.40$`), S(R`$0.08 \times 158.40 = 12.67$`)]),
        N("(c)", 1, R`Mae'n talu $5\%$ o'i gyflog gros i bensiwn. Faint yw hynny bob wythnos?`, R`He pays $5\%$ of his gross pay into a pension. How much is that each week?`, [A("£", 20.02, P)], [S(R`$0.05 \times 400.40 = 20.02$`)])] },

      { topic: "g-exchange", q: [R`Mae teulu'n mynd ar wyliau i UDA. Y gyfradd gyfnewid yw £$1 = 1.27\text{ USD}$.`, R`A family goes on holiday to the USA. The exchange rate is £$1 = 1.27\text{ USD}$.`], p: [
        N("(a)", 1, R`Maen nhw'n newid £$800$ yn ddoleri. Faint o ddoleri maen nhw'n eu cael?`, R`They change £$800$ into dollars. How many dollars do they get?`, [A("USD", 1016)], [S(R`$800 \times 1.27 = 1016$`)]),
        N("(b)", 2, R`Maen nhw'n gwario $870\text{ USD}$ ac yn newid y gweddill yn ôl yn bunnoedd ar £$1 = 1.31\text{ USD}$. Faint o bunnoedd maen nhw'n eu cael?`, R`They spend $870\text{ USD}$ and change the rest back into pounds at £$1 = 1.31\text{ USD}$. How many pounds do they get?`, [A("£", r2(146 / 1.31), 0.011)], [S(R`$1016 - 870 = 146$`), S(R`$146 \div 1.31 = ${r2(146 / 1.31)}$`)]),
        N("(c)", 2, R`Mae gwesty'n costio $145\text{ USD}$ y noson am $6$ noson, ynghyd â threth o $8.5\%$. Beth yw'r gost mewn punnoedd, ar £$1 = 1.27\text{ USD}$?`, R`A hotel costs $145\text{ USD}$ a night for $6$ nights, plus $8.5\%$ tax. What is the cost in pounds, at £$1 = 1.27\text{ USD}$?`, [A("£", r2(hotel), 0.011)], [S(R`$145 \times 6 \times 1.085 = 943.95$`), S(R`$943.95 \div 1.27 = ${r2(hotel)}$`)])] },

      { topic: "g-interest", q: [R`Mae gan Lowri £$12\,000$ i'w fuddsoddi am $5$ mlynedd. Cyfrif A: $2.8\%$ y flwyddyn, llog cyfansawdd. Cyfrif B: $3.5\%$ y flwyddyn am y $2$ flynedd gyntaf, yna $2.2\%$ y flwyddyn am $3$ blynedd, llog cyfansawdd.`, R`Lowri has £$12\,000$ to invest for $5$ years. Account A: $2.8\%$ per year, compound interest. Account B: $3.5\%$ per year for the first $2$ years, then $2.2\%$ per year for $3$ years, compound interest.`], p: [
        N("(a)", 2, R`Faint fyddai ganddi yng Nghyfrif A ar ôl $5$ mlynedd? Rhowch eich ateb i'r geiniog agosaf.`, R`How much would she have in Account A after $5$ years? Give your answer to the nearest penny.`, [A("£", r2(accA), 0.011)], [S(R`$12\,000 \times 1.028^5$`), S(R`$= ${r2(accA)}$`)]),
        T("(b)", 3, R`Pa gyfrif sy'n rhoi'r mwyaf o arian ar ôl $5$ mlynedd? Dangoswch eich gwaith.`, R`Which account gives more money after $5$ years? Show your working.`, [S(R`$12\,000 \times 1.035^2 \times 1.022^3$`), S(R`$= ${r2(accB)}$`), W(R`Cyfrif A (£$${r2(accA)} > $ £$${r2(accB)}$)`, R`Account A (£$${r2(accA)} > $ £$${r2(accB)}$)`)]),
        N("(c)", 1, R`Faint o log fyddai hi'n ei ennill yng Nghyfrif A?`, R`How much interest would she earn in Account A?`, [A("£", r2(accA - 12000), 0.011)], [S(R`$${r2(accA)} - 12\,000 = ${r2(accA - 12000)}$`)])] },

      { topic: "g-percent", q: [R`Atebwch y ddwy ran.`, R`Answer both parts.`], p: [
        N("(a)", 2, R`Ar ôl gostyngiad o $35\%$, pris soffa yw £$780$. Beth oedd y pris gwreiddiol?`, R`After a $35\%$ discount, a sofa costs £$780$. What was the original price?`, [A("£", 1200, P)], [S(R`$780 \div 0.65$`), S(R`$= 1200$`)]),
        N("(b)", 2, R`Mae siop yn codi pris $20\%$, ac yna'n gostwng y pris newydd $20\%$. Beth yw'r gostyngiad canrannol cyfan?`, R`A shop increases a price by $20\%$, then reduces the new price by $20\%$. What is the overall percentage decrease?`, [A("%", 4)], [S(R`$1.2 \times 0.8 = 0.96$`), W(R`Gostyngiad o $4\%$`, R`A $4\%$ decrease`)]),
        T("(c)", 1, R`Esboniwch pam nad yw'r pris yn dychwelyd i'r pris gwreiddiol yn rhan (b).`, R`Explain why the price does not return to the original price in part (b).`, [W(R`Mae'r gostyngiad o $20\%$ yn cael ei gyfrifo ar bris mwy, felly mae'n fwy na'r cynnydd`, R`The $20\%$ decrease is worked out on a bigger price, so it is bigger than the increase`)])] },

      { topic: "g-ratio", q: [R`Mae rysáit crempogau ar gyfer $6$ pherson yn defnyddio $450$ g o flawd, $300$ ml o laeth a $3$ wy.`, R`A pancake recipe for $6$ people uses $450$ g of flour, $300$ ml of milk and $3$ eggs.`], p: [
        N("(a)", 2, R`Faint o flawd sydd ei angen ar gyfer $10$ person?`, R`How much flour is needed for $10$ people?`, [A("g", 750)], [S(R`$450 \div 6 = 75$`), S(R`$75 \times 10 = 750$`)]),
        N("(b)", 3, R`Mae gan Siân $1$ kg o flawd, $600$ ml o laeth a $7$ wy. Beth yw'r nifer mwyaf o bobl y gall hi wneud crempogau ar eu cyfer?`, R`Siân has $1$ kg of flour, $600$ ml of milk and $7$ eggs. What is the greatest number of people she can make pancakes for?`, [A("", 12)],
          [S(R`$1000 \div 75 = 13.3\ldots$`), S(R`$600 \div 50 = 12$, $7 \div 0.5 = 14$`), W(R`$12$ (y llaeth sy'n cyfyngu)`, R`$12$ (the milk limits it)`)]),
        T("(c)", 1, R`Ysgrifennwch y gymhareb blawd (g) : llaeth (ml) yn ei ffurf symlaf.`, R`Write the ratio flour (g) : milk (ml) in its simplest form.`, [S(R`$3 : 2$`)])] },

      { topic: "g-buying", q: [R`Mae tacsi'n codi £$3.20$ ynghyd â £$1.85$ y filltir.`, R`A taxi charges £$3.20$ plus £$1.85$ per mile.`], p: [
        N("(a)", 2, R`Beth yw cost taith o $7$ milltir?`, R`What is the cost of a $7$ mile journey?`, [A("£", 16.15, P)], [S(R`$7 \times 1.85 = 12.95$`), S(R`$3.20 + 12.95 = 16.15$`)]),
        N("(b)", 1, R`Mae Deio'n rhoi cildwrn o $15\%$ ar ben cost y daith yn rhan (a). Faint mae'n ei dalu i gyd?`, R`Deio adds a $15\%$ tip to the cost of the journey in part (a). How much does he pay altogether?`, [A("£", 18.57, 0.011)], [S(R`$16.15 \times 1.15 = 18.57$`)]),
        N("(c)", 2, R`Beth yw'r nifer mwyaf o filltiroedd cyfan y gall rhywun deithio am £$25$ (heb gildwrn)?`, R`What is the greatest whole number of miles someone can travel for £$25$ (no tip)?`, [A("", 11)], [S(R`$(25 - 3.20) \div 1.85 = 11.78\ldots$`), S(R`$11$`)])] },

      { topic: "g-info", q: [R`Mae car yn defnyddio $6.2$ litr o danwydd am bob $100$ km. Mae tanwydd yn costio $142.9$c y litr.`, R`A car uses $6.2$ litres of fuel for every $100$ km. Fuel costs $142.9$p per litre.`], p: [
        N("(a)", 3, R`Beth yw cost y tanwydd ar gyfer taith o $350$ km?`, R`What is the cost of the fuel for a $350$ km journey?`, [A("£", 31.01, 0.011)], [S(R`$350 \div 100 \times 6.2 = 21.7$ l`), S(R`$21.7 \times 1.429$`), S(R`$= 31.01$`)]),
        N("(b)", 3, R`Defnyddiwch $1$ filltir $= 1.609$ km ac $1$ galwyn $= 4.546$ litr i gyfrifo nifer y milltiroedd y galwyn. Rhowch eich ateb yn gywir i $1$ lle degol.`, R`Use $1$ mile $= 1.609$ km and $1$ gallon $= 4.546$ litres to work out the number of miles per gallon. Give your answer correct to $1$ decimal place.`, [A("mpg", r1(mpg), 0.051)],
          [W(R`$100 \div 1.609 = 62.15$ milltir`, R`$100 \div 1.609 = 62.15$ miles`), W(R`$6.2 \div 4.546 = 1.364$ galwyn`, R`$6.2 \div 4.546 = 1.364$ gallons`), S(R`$62.15 \div 1.364 = ${r1(mpg)}$`)])] },

      { topic: "g-round", q: [R`Atebwch heb ddefnyddio cyfrifiannell yn rhan (b).`, R`Answer part (b) without using a calculator.`], p: [
        N("(a)", 2, R`Cyfrifwch $2.48^3 - \dfrac{\sqrt{19.6}}{0.42}$. Rhowch eich ateb yn gywir i $2$ le degol.`, R`Work out $2.48^3 - \dfrac{\sqrt{19.6}}{0.42}$. Give your answer correct to $2$ decimal places.`, [A("", r2(e1), 1e-9)], [S(R`$15.253\ldots - 10.540\ldots$`), S(R`$= ${r2(e1)}$`)]),
        N("(b)", 2, R`Amcangyfrifwch werth $\dfrac{19.8^2 \times 0.512}{4.03}$.`, R`Estimate the value of $\dfrac{19.8^2 \times 0.512}{4.03}$.`, [A("", 50, 1e-9)], [S(R`$\dfrac{20^2 \times 0.5}{4}$`), S(R`$= 50$`)]),
        N("(c)", 1, R`Talgrynnwch $3\,469\,800$ i $3$ ffigur ystyrlon.`, R`Round $3\,469\,800$ to $3$ significant figures.`, [A("", 3470000, 1e-9)], [S(R`$3\,470\,000$`)])] },

      { topic: "g-realgraphs", q: [R`Mae tanc yn dal $2400$ litr o ddŵr. Mae'n llenwi ar $60$ litr y funud ac yn gwagio ar $40$ litr y funud.`, R`A tank holds $2400$ litres of water. It fills at $60$ litres per minute and empties at $40$ litres per minute.`], p: [
        N("(a)", 1, R`Faint o funudau mae'n eu cymryd i lenwi'r tanc gwag?`, R`How many minutes does it take to fill the empty tank?`, [A("", 40)], [S(R`$2400 \div 60 = 40$`)]),
        T("(b)", 2, R`Mae'r tanc llawn yn dechrau gwagio. Ysgrifennwch fformiwla ar gyfer $V$, nifer y litrau yn y tanc ar ôl $t$ munud.`, R`The full tank starts to empty. Write a formula for $V$, the number of litres in the tank after $t$ minutes.`, [S(R`$V = 2400 \ldots$`), S(R`$V = 2400 - 40t$`)]),
        N("(c)", 3, R`Ar ôl faint o funudau mae'r tanc yn $35\%$ llawn?`, R`After how many minutes is the tank $35\%$ full?`, [A("", 39)], [S(R`$0.35 \times 2400 = 840$`), S(R`$2400 - 840 = 1560$`), S(R`$1560 \div 40 = 39$`)])] },

      { topic: "g-wages", q: [R`Cyflog Gareth yw £$26\,400$ y flwyddyn. Mae'n cael codiad cyflog o $3.5\%$ ar ddiwedd pob blwyddyn.`, R`Gareth's salary is £$26\,400$ a year. He gets a $3.5\%$ pay rise at the end of each year.`], p: [
        N("(a)", 1, R`Beth fydd ei gyflog ar ôl $1$ flwyddyn?`, R`What will his salary be after $1$ year?`, [A("£", 27324, P)], [S(R`$26\,400 \times 1.035 = 27\,324$`)]),
        N("(b)", 2, R`Beth fydd ei gyflog ar ôl $3$ blynedd? Rhowch eich ateb i'r bunt agosaf.`, R`What will his salary be after $3$ years? Give your answer to the nearest pound.`, [A("£", Math.round(sal3), 0.5)], [S(R`$26\,400 \times 1.035^3$`), S(R`$= ${Math.round(sal3)}$`)]),
        N("(c)", 3, R`Ar ôl $3$ blynedd, mae $22\%$ o'i gyflog gros yn cael ei dynnu ar gyfer treth a didyniadau eraill. Beth yw ei gyflog net bob mis?`, R`After $3$ years, $22\%$ of his gross salary is taken for tax and other deductions. What is his net pay each month?`, [A("£", r2((sal3 * 0.78) / 12), 0.1)],
          [S(R`$${r2(sal3)} \times 0.78$`), S(R`$= ${r2(sal3 * 0.78)}$`), S(R`$\div 12 = ${r2((sal3 * 0.78) / 12)}$`)])] },

      { topic: "g-percent", q: [R`Mae peiriant yn costio £$45\,000$. Mae ei werth yn gostwng $14\%$ bob blwyddyn.`, R`A machine costs £$45\,000$. Its value falls by $14\%$ each year.`], p: [
        N("(a)", 3, R`Beth yw gwerth y peiriant ar ôl $3$ blynedd?`, R`What is the machine worth after $3$ years?`, [A("£", r2(mach), 0.011)], [S(R`$0.86$`), S(R`$45\,000 \times 0.86^3$`), S(R`$= ${r2(mach)}$`)]),
        N("(b)", 3, R`Ar ôl sawl blwyddyn gyfan y bydd y peiriant werth llai na hanner ei bris gwreiddiol am y tro cyntaf?`, R`After how many whole years will the machine first be worth less than half its original price?`, [A("", yrs)],
          [S(R`$0.86^n < 0.5$`), S(R`$0.86^4 = 0.547$, $0.86^5 = 0.470$`), S(R`$${yrs}$`)])] },

      { topic: "g-interest", q: [R`Mae Nia'n benthyg £$4000$. Ar ddiwedd pob blwyddyn, mae llog o $6\%$ yn cael ei ychwanegu at y swm sy'n ddyledus, ac yna mae hi'n ad-dalu £$1500$.`, R`Nia borrows £$4000$. At the end of each year, interest of $6\%$ is added to the amount owed, and then she repays £$1500$.`], p: [
        N("(a)", 4, R`Faint mae hi'n ei ddyled ar ôl yr ad-daliad ar ddiwedd yr ail flwyddyn?`, R`How much does she owe after the repayment at the end of the second year?`, [A("£", 1404.4, P)],
          [S(R`$4000 \times 1.06 = 4240$`), S(R`$4240 - 1500 = 2740$`), S(R`$2740 \times 1.06 = 2904.40$`), S(R`$2904.40 - 1500 = 1404.40$`)]),
        N("(b)", 2, R`Mae hi'n talu'r gweddill ar ddiwedd y drydedd flwyddyn, ar ôl i'r llog gael ei ychwanegu. Faint yw'r taliad olaf?`, R`She pays off the rest at the end of the third year, after the interest is added. How much is the final payment?`, [A("£", 1488.66, 0.011)], [S(R`$1404.40 \times 1.06$`), S(R`$= 1488.66$`)]),
        N("(c)", 1, R`Faint o log mae hi'n ei dalu i gyd?`, R`How much interest does she pay altogether?`, [A("£", 488.66, 0.011)], [S(R`$1500 + 1500 + 1488.66 - 4000 = 488.66$`)])] },

      { topic: "g-buying", q: [R`Mae Gwyneth yn prynu $15$ g o aur am £$1035$.`, R`Gwyneth buys $15$ g of gold for £$1035$.`], p: [
        N("(a)", 1, R`Beth yw'r gost fesul gram?`, R`What is the cost per gram?`, [A("£", 69, P)], [S(R`$1035 \div 15 = 69$`)]),
        N("(b)", 2, R`Mae pris aur yn codi $8\%$ ac mae hi'n gwerthu'r aur. Faint o elw mae hi'n ei wneud?`, R`The price of gold rises by $8\%$ and she sells the gold. How much profit does she make?`, [A("£", 82.8, P)], [S(R`$0.08 \times 1035$`), S(R`$= 82.80$`)]),
        N("(c)", 2, R`Mae aur $18$ carat yn $\tfrac{18}{24}$ aur pur. Faint o aur pur sydd mewn modrwy $18$ carat sydd â màs o $7.2$ g?`, R`$18$-carat gold is $\tfrac{18}{24}$ pure gold. How much pure gold is in an $18$-carat ring with a mass of $7.2$ g?`, [A("g", 5.4)], [S(R`$\tfrac{18}{24} \times 7.2$`), S(R`$= 5.4$`)])] },

      { topic: "g-info", q: [R`Mae amser lleol yn Sbaen $1$ awr o flaen amser y DU.`, R`Local time in Spain is $1$ hour ahead of UK time.`], p: [
        N("(a)", 2, R`Mae awyren yn gadael Caerdydd am $14{:}35$ (amser y DU). Mae'r daith yn cymryd $2$ awr $50$ munud. Beth yw'r amser lleol yn Sbaen pan mae'n glanio?`, R`A plane leaves Cardiff at $14{:}35$ (UK time). The flight takes $2$ hours $50$ minutes. What is the local time in Spain when it lands?`, [A("awr|hour", 18), A("munud|minutes", 25)], [S(R`$14{:}35 + 2{:}50 = 17{:}25$`), S(R`$17{:}25 + 1 = 18{:}25$`)]),
        N("(b)", 2, R`Mae'r awyren yn ôl yn gadael Sbaen am $19{:}10$ (amser lleol) ac yn glanio yng Nghaerdydd am $21{:}05$ (amser y DU). Faint o funudau mae'r daith yn eu cymryd?`, R`The return plane leaves Spain at $19{:}10$ (local time) and lands in Cardiff at $21{:}05$ (UK time). How many minutes does the flight take?`, [A("", 175)], [W(R`$19{:}10$ yn Sbaen $= 18{:}10$ yn y DU`, R`$19{:}10$ in Spain $= 18{:}10$ in the UK`), S(R`$2$ h $55$ min $= 175$`)])] },

      { topic: "g-ratio", q: [R`Mae £$7200$ yn cael ei rannu rhwng Alys, Bethan a Cai yn y gymhareb $2 : 3 : 4$.`, R`£$7200$ is shared between Alys, Bethan and Cai in the ratio $2 : 3 : 4$.`], p: [
        N("(a)", 3, R`Mae Cai yn rhoi chwarter ei arian i Alys. Faint sydd gan Alys nawr?`, R`Cai gives a quarter of his money to Alys. How much does Alys have now?`, [A("£", 2400, P)], [S(R`$7200 \div 9 = 800$`), S(R`$1600$, $3200$`), S(R`$1600 + 800 = 2400$`)]),
        T("(b)", 1, R`Ysgrifennwch y gymhareb newydd Alys : Bethan : Cai yn ei ffurf symlaf.`, R`Write the new ratio Alys : Bethan : Cai in its simplest form.`, [S(R`$1 : 1 : 1$`)])] }
    ]
  });
})();
