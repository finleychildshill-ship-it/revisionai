// GCSE Maths and Numeracy mock: Unit 1 (Financial Mathematics and Other Applications of Numeracy), Higher tier, paper 1.
// Original questions in WJEC style, not WJEC papers. 80 marks, 1 h 45 min, calculator allowed. No grade boundaries.
// All tax rates, prices and exchange rates are invented for the question and given in it.
(() => {
  const R = String.raw, r2 = (x) => Math.round(x * 100) / 100, r1 = (x) => Math.round(x * 10) / 10;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u], P = 0.005;
  const c2 = 3500 * 1.032 ** 4, s2 = 3500 + 3500 * 0.034 * 4;
  const bill = (92 * 0.534 + 1240 * 0.245) * 1.05;
  const car4 = 14760 * 0.88 ** 3;
  const aer = (1.004 ** 12 - 1) * 100;
  let months = 0; while (2000 * 1.004 ** months <= 2300) months++;
  (window.MOCKS = window.MOCKS || []).push({
    id: "g1h-m1", gcse: true, subj: "maths", unit: "g1", mins: 105, kit: ["pen", "paper", "calc"], total: 80,
    t: ["Arholiad ffug 1: Uned 1, Haen Uwch", "Mock exam 1: Unit 1, Higher tier"],
    qs: [
      { topic: "g-percent", q: [R`Pris ffôn yw £$480$, gan gynnwys TAW ar $20\%$.`, R`A phone costs £$480$, including VAT at $20\%$.`], p: [
        N("(a)", 2, R`Beth oedd pris y ffôn cyn TAW?`, R`What was the price of the phone before VAT?`, [A("£", 400, P)], [S(R`$480 \div 1.2$`), S(R`$= 400$`)]),
        N("(b)", 2, R`Mewn sêl, mae pris £$480$ yn cael ei ostwng $15\%$. Beth yw pris y sêl?`, R`In a sale, the £$480$ price is reduced by $15\%$. What is the sale price?`, [A("£", 408, P)], [S(R`$480 \times 0.85$`), S(R`$= 408$`)])] },

      { topic: "g-interest", q: [R`Mae Rhys yn buddsoddi £$3500$ am $4$ blynedd ar log cyfansawdd o $3.2\%$ y flwyddyn. Mae Mererid yn buddsoddi £$3500$ am $4$ blynedd ar log syml o $3.4\%$ y flwyddyn.`, R`Rhys invests £$3500$ for $4$ years at $3.2\%$ per year compound interest. Mererid invests £$3500$ for $4$ years at $3.4\%$ per year simple interest.`], p: [
        N("(a)", 3, R`Faint fydd gan Rhys ar ôl $4$ blynedd? Rhowch eich ateb i'r geiniog agosaf.`, R`How much will Rhys have after $4$ years? Give your answer to the nearest penny.`, [A("£", r2(c2), P)], [S(R`$1.032$`), S(R`$3500 \times 1.032^4$`), S(R`$= ${r2(c2)}$`)]),
        N("(b)", 3, R`Faint yn fwy fydd gan Mererid na Rhys ar ôl $4$ blynedd?`, R`How much more will Mererid have than Rhys after $4$ years?`, [A("£", r2(s2 - c2), 0.011)], [S(R`$3500 \times 0.034 \times 4 = 476$`), S(R`$3500 + 476 = ${s2}$`), S(R`$${s2} - ${r2(c2)} = ${r2(s2 - c2)}$`)])] },

      { topic: "g-wages", q: [R`Cyflog Sioned yw £$31\,200$ y flwyddyn. Ar gyfer y cwestiwn hwn, y lwfans personol yw £$12\,570$ ac mae treth incwm o $20\%$ ar weddill ei chyflog.`, R`Sioned's salary is £$31\,200$ a year. For this question, the personal allowance is £$12\,570$ and income tax is $20\%$ of the rest of her salary.`], p: [
        N("(a)", 2, R`Faint o dreth incwm mae Sioned yn ei thalu mewn blwyddyn?`, R`How much income tax does Sioned pay in a year?`, [A("£", 3726, P)], [S(R`$31\,200 - 12\,570 = 18\,630$`), S(R`$0.2 \times 18\,630 = 3726$`)]),
        N("(b)", 2, R`Mae hi'n gweithio $37.5$ awr yr wythnos am $52$ wythnos. Beth yw ei chyfradd fesul awr cyn treth?`, R`She works $37.5$ hours a week for $52$ weeks. What is her hourly rate before tax?`, [A("£", 16, P)], [S(R`$37.5 \times 52 = 1950$`), S(R`$31\,200 \div 1950 = 16$`)]),
        N("(c)", 1, R`Mae goramser yn cael ei dalu ar gyfradd amser a hanner. Faint mae hi'n ei ennill am $6$ awr o oramser?`, R`Overtime is paid at time and a half. How much does she earn for $6$ hours of overtime?`, [A("£", 144, P)], [S(R`$6 \times 16 \times 1.5 = 144$`)])] },

      { topic: "g-exchange", q: [R`Y gyfradd gyfnewid yw £$1 = €1.16$.`, R`The exchange rate is £$1 = €1.16$.`], p: [
        N("(a)", 1, R`Newidiwch £$350$ yn ewros.`, R`Change £$350$ into euros.`, [A("€", 406, P)], [S(R`$350 \times 1.16 = 406$`)]),
        N("(b)", 3, R`Mae siaced yn costio €$89$ ym Mharis a £$79$ yng Nghaerdydd. Faint yn rhatach, mewn punnoedd, yw'r siaced yn y lle rhataf?`, R`A jacket costs €$89$ in Paris and £$79$ in Cardiff. How much cheaper, in pounds, is the jacket in the cheaper place?`, [A("£", r2(79 - 89 / 1.16), 0.011)],
          [S(R`$89 \div 1.16$`), S(R`$= ${r2(89 / 1.16)}$`), W(R`Paris yn rhatach o £$${r2(79 - 89 / 1.16)}$`, R`Paris is cheaper by £$${r2(79 - 89 / 1.16)}$`)]),
        N("(c)", 1, R`Faint o bunnoedd yw €$1$? Rhowch eich ateb i $2$ le degol.`, R`How many pounds is €$1$? Give your answer to $2$ decimal places.`, [A("£", 0.86, P)], [S(R`$1 \div 1.16 = 0.862\ldots$`)])] },

      { topic: "g-buying", q: [R`Mae grawnfwyd ar werth mewn tri maint: $500$ g am £$2.85$, $750$ g am £$4.20$ ac $1.2$ kg am £$6.60$.`, R`Cereal is sold in three sizes: $500$ g for £$2.85$, $750$ g for £$4.20$ and $1.2$ kg for £$6.60$.`], p: [
        T("(a)", 3, R`Pa faint yw'r gwerth gorau? Dangoswch eich gwaith.`, R`Which size is the best value? Show your working.`,
          [W(R`Dull cymharu addas, e.e. pris fesul $100$ g`, R`A suitable method of comparing, e.g. price per $100$ g`), S(R`$57$c, $56$c, $55$c`), W(R`$1.2$ kg yw'r gwerth gorau`, R`$1.2$ kg is the best value`)]),
        N("(b)", 3, R`Mae bil trydan am $92$ diwrnod yn cynnwys tâl sefydlog o $53.4$c y dydd, $1240$ kWh ar $24.5$c yr uned, a TAW o $5\%$ ar y cyfan. Cyfrifwch gyfanswm y bil.`, R`An electricity bill for $92$ days includes a standing charge of $53.4$p per day, $1240$ kWh at $24.5$p per unit, and VAT of $5\%$ on the whole amount. Work out the total bill.`,
          [A("£", r2(bill), 0.011)], [S(R`$92 \times 0.534 = 49.128$`), S(R`$1240 \times 0.245 = 303.80$`), S(R`$352.928 \times 1.05 = ${r2(bill)}$`)])] },

      { topic: "g-ratio", q: [R`Mae paent gwyrdd yn cael ei wneud drwy gymysgu paent glas a phaent melyn yn y gymhareb $3 : 5$.`, R`Green paint is made by mixing blue paint and yellow paint in the ratio $3 : 5$.`], p: [
        N("(a)", 2, R`Faint o baent glas sydd mewn $12$ litr o baent gwyrdd?`, R`How much blue paint is in $12$ litres of green paint?`, [A("l", 4.5)], [S(R`$12 \div 8 = 1.5$`), S(R`$3 \times 1.5 = 4.5$`)]),
        N("(b)", 2, R`Mae gan Dafydd $2.4$ litr o baent glas a digonedd o baent melyn. Beth yw'r mwyaf o baent gwyrdd y gall ei wneud?`, R`Dafydd has $2.4$ litres of blue paint and plenty of yellow paint. What is the most green paint he can make?`, [A("l", 6.4)], [S(R`$2.4 \div 3 = 0.8$`), S(R`$0.8 \times 8 = 6.4$`)]),
        N("(c)", 1, R`Pa ffracsiwn o'r paent gwyrdd sy'n felyn? Rhowch eich ateb fel degolyn.`, R`What fraction of the green paint is yellow? Give your answer as a decimal.`, [A("", 0.625)], [S(R`$\tfrac58 = 0.625$`)])] },

      { topic: "g-realgraphs", q: [R`Mae Ifan yn gadael ei gartref ar ei feic am $09{:}00$. Mae'n beicio $24$ km mewn $1$ awr $20$ munud, yn gorffwys am $25$ munud, ac yna'n beicio adref ar hyd yr un ffordd ar $18$ km/awr.`, R`Ifan leaves home on his bike at $09{:}00$. He cycles $24$ km in $1$ hour $20$ minutes, rests for $25$ minutes, then cycles home along the same route at $18$ km/h.`], p: [
        N("(a)", 2, R`Beth oedd ei fuanedd cyfartalog ar y daith allan?`, R`What was his average speed on the way out?`, [A("km/h", 18)], [S(R`$1$ h $20$ min $= \tfrac43$ h`), S(R`$24 \div \tfrac43 = 18$`)]),
        N("(b)", 2, R`Am faint o'r gloch mae'n cyrraedd adref?`, R`What time does he arrive home?`, [A("awr|hour", 12), A("munud|minutes", 5)], [S(R`$24 \div 18 = 1$ h $20$ min`), S(R`$10{:}45 + 1{:}20 = 12{:}05$`)]),
        N("(c)", 2, R`Cyfrifwch ei fuanedd cyfartalog am y daith gyfan, gan gynnwys y seibiant. Rhowch eich ateb yn gywir i $1$ lle degol.`, R`Work out his average speed for the whole trip, including the rest. Give your answer correct to $1$ decimal place.`, [A("km/h", 15.6, 0.051)], [S(R`$48 \div 3\tfrac{1}{12}$`), S(R`$= 15.56\ldots \approx 15.6$`)])] },

      { topic: "g-round", q: [R`Atebwch heb ddefnyddio cyfrifiannell yn rhan (c).`, R`Answer part (c) without using a calculator.`], p: [
        N("(a)", 2, R`Cyfrifwch $\dfrac{\sqrt{48.7}}{2.3^2 - 1.15}$. Rhowch eich ateb yn gywir i $3$ ffigur ystyrlon.`, R`Work out $\dfrac{\sqrt{48.7}}{2.3^2 - 1.15}$. Give your answer correct to $3$ significant figures.`, [A("", +(Math.sqrt(48.7) / (2.3 ** 2 - 1.15)).toPrecision(3), 1e-9)], [S(R`$\dfrac{6.978\ldots}{4.14}$`), S(R`$= ${+(Math.sqrt(48.7) / (2.3 ** 2 - 1.15)).toPrecision(3)}$`)]),
        N("(b)", 1, R`Talgrynnwch $0.0060749$ i $2$ ffigur ystyrlon.`, R`Round $0.0060749$ to $2$ significant figures.`, [A("", 0.0061, 1e-9)], [S(R`$0.0061$`)]),
        N("(c)", 2, R`Drwy dalgrynnu pob rhif i $1$ ffigur ystyrlon, amcangyfrifwch werth $\dfrac{612 \times 0.0487}{0.198}$.`, R`By rounding each number to $1$ significant figure, estimate the value of $\dfrac{612 \times 0.0487}{0.198}$.`, [A("", 150, 1e-9)], [S(R`$\dfrac{600 \times 0.05}{0.2}$`), S(R`$= 150$`)])] },

      { topic: "g-percent", q: [R`Mae car newydd yn colli $18\%$ o'i werth yn y flwyddyn gyntaf, ac yna $12\%$ o'i werth bob blwyddyn wedyn. Ar ôl $1$ flwyddyn, mae'n werth £$14\,760$.`, R`A new car loses $18\%$ of its value in the first year, then $12\%$ of its value each year after that. After $1$ year it is worth £$14\,760$.`], p: [
        N("(a)", 2, R`Beth oedd pris y car yn newydd?`, R`What was the price of the car when new?`, [A("£", 18000, P)], [S(R`$14\,760 \div 0.82$`), S(R`$= 18\,000$`)]),
        N("(b)", 2, R`Beth yw gwerth y car ar ôl $4$ blynedd? Rhowch eich ateb i'r geiniog agosaf.`, R`What is the car worth after $4$ years? Give your answer to the nearest penny.`, [A("£", r2(car4), 0.011)], [S(R`$14\,760 \times 0.88^3$`), S(R`$= ${r2(car4)}$`)]),
        N("(c)", 2, R`Beth yw'r gostyngiad canrannol cyfan ar ôl $4$ blynedd? Rhowch eich ateb yn gywir i $1$ lle degol.`, R`What is the overall percentage decrease after $4$ years? Give your answer correct to $1$ decimal place.`, [A("%", r1((1 - car4 / 18000) * 100), 0.051)], [S(R`$\dfrac{18\,000 - ${r2(car4)}}{18\,000} \times 100$`), S(R`$= ${r1((1 - car4 / 18000) * 100)}\%$`)])] },

      { topic: "g-info", q: [R`Mae trenau o Abertawe i Gaerdydd yn gadael am $07{:}14$ ac yna bob $30$ munud. Mae'r daith yn cymryd $54$ munud.`, R`Trains from Swansea to Cardiff leave at $07{:}14$ and then every $30$ minutes. The journey takes $54$ minutes.`], p: [
        N("(a)", 2, R`Mae Meinir angen bod yn ei gwaith erbyn $09{:}30$. Mae'n cymryd $12$ munud i gerdded o'r orsaf yng Nghaerdydd. Beth yw'r trên olaf y gall ei ddal?`, R`Meinir needs to be at work by $09{:}30$. It takes $12$ minutes to walk from the station in Cardiff. What is the latest train she can catch?`, [A("awr|hour", 8), A("munud|minutes", 14)], [S(R`$09{:}30 - 12 - 54 \text{ min} = 08{:}24$`), W(R`Trên $08{:}14$`, R`The $08{:}14$ train`)]),
        N("(b)", 3, R`Pris tocyn sengl yw £$14.60$. Mae cerdyn rheilffordd yn costio £$30$ y flwyddyn ac yn rhoi $\tfrac13$ oddi ar bob tocyn. Beth yw'r nifer lleiaf o docynnau sengl y mae'n rhaid iddi eu prynu mewn blwyddyn er mwyn i'r cerdyn arbed arian iddi?`, R`A single ticket costs £$14.60$. A railcard costs £$30$ a year and gives $\tfrac13$ off every ticket. What is the smallest number of single tickets she must buy in a year for the railcard to save her money?`,
          [A("", 7)], [S(R`$14.60 \div 3 = 4.866\ldots$`), S(R`$30 \div 4.866\ldots = 6.16\ldots$`), S(R`$7$`)])] },

      { topic: "g-interest", q: [R`Mae banc yn talu llog o $0.4\%$ y mis, wedi'i gyfansoddi'n fisol.`, R`A bank pays interest of $0.4\%$ per month, compounded monthly.`], p: [
        N("(a)", 3, R`Cyfrifwch y Gyfradd Gyfwerth Flynyddol (AER). Rhowch eich ateb yn gywir i $2$ le degol.`, R`Work out the Annual Equivalent Rate (AER). Give your answer correct to $2$ decimal places.`, [A("%", r2(aer), 0.0051)], [S(R`$1.004^{12}$`), S(R`$= 1.0490\ldots$`), S(R`$${r2(aer)}\%$`)]),
        N("(b)", 3, R`Mae Elin yn buddsoddi £$2000$. Ar ôl sawl mis cyfan y bydd ei buddsoddiad yn werth mwy na £$2300$ am y tro cyntaf?`, R`Elin invests £$2000$. After how many whole months will her investment first be worth more than £$2300$?`, [A("", months)],
          [S(R`$2000 \times 1.004^n > 2300$`), W(R`Rhoi cynnig ar werthoedd, e.e. $n = 35$ yn rhoi £$${r2(2000 * 1.004 ** 35)}$`, R`Trying values, e.g. $n = 35$ gives £$${r2(2000 * 1.004 ** 35)}$`), S(R`$n = ${months}$ (£$${r2(2000 * 1.004 ** months)}$)`)]),
        T("(c)", 1, R`Pam mae'r AER yn ddefnyddiol wrth ddewis cyfrif cynilo?`, R`Why is the AER useful when choosing a savings account?`, [W(R`Mae'n caniatáu cymharu cyfrifon sy'n talu llog dros gyfnodau gwahanol`, R`It lets you compare accounts that pay interest over different periods`)])] },

      { topic: "g-ratio", q: [R`Mae $6$ gweithiwr yn cymryd $15$ diwrnod i adeiladu wal. Mae pob gweithiwr yn gweithio ar yr un gyfradd.`, R`$6$ workers take $15$ days to build a wall. All the workers work at the same rate.`], p: [
        N("(a)", 2, R`Faint o ddiwrnodau byddai $9$ gweithiwr yn eu cymryd?`, R`How many days would $9$ workers take?`, [A("", 10)], [S(R`$6 \times 15 = 90$`), S(R`$90 \div 9 = 10$`)]),
        N("(b)", 4, R`Mae'r $6$ gweithiwr yn dechrau. Ar ôl $4$ diwrnod, mae $2$ weithiwr arall yn ymuno. Faint o ddiwrnodau mae'r wal yn eu cymryd i gyd?`, R`The $6$ workers start. After $4$ days, $2$ more workers join them. How many days does the wall take altogether?`, [A("", 12.25)],
          [S(R`$6 \times 4 = 24$`), S(R`$90 - 24 = 66$`), S(R`$66 \div 8 = 8.25$`), S(R`$4 + 8.25 = 12.25$`)])] },

      { topic: "g-buying", q: [R`Pris arian parod teledu yw £$1250$. Gyda chredyd, rhaid talu blaendal o $15\%$ ac yna $24$ taliad misol o £$49.50$.`, R`The cash price of a TV is £$1250$. On credit, you pay a $15\%$ deposit and then $24$ monthly payments of £$49.50$.`], p: [
        N("(a)", 2, R`Beth yw cyfanswm y gost gyda chredyd?`, R`What is the total cost on credit?`, [A("£", 1375.5, P)], [S(R`$0.15 \times 1250 = 187.50$`), S(R`$187.50 + 24 \times 49.50 = 1375.50$`)]),
        N("(b)", 2, R`Faint yn fwy, fel canran o bris arian parod, yw'r gost gyda chredyd?`, R`How much more, as a percentage of the cash price, is the cost on credit?`, [A("%", 10.04, 0.0051)], [S(R`$1375.50 - 1250 = 125.50$`), S(R`$\dfrac{125.50}{1250} \times 100 = 10.04$`)]),
        N("(c)", 2, R`Yn lle hynny, mae Gwen yn cynilo £$60$ y mis. Faint o fisoedd cyfan y bydd hi'n eu cymryd i gynilo pris arian parod?`, R`Instead, Gwen saves £$60$ a month. How many whole months will she take to save the cash price?`, [A("", 21)], [S(R`$1250 \div 60 = 20.83\ldots$`), S(R`$21$`)])] },

      { topic: "g-realgraphs", q: [R`Mae dau gynllun ffôn. Cynllun A: £$12$ y mis, gan gynnwys $200$ munud, yna $5$c y funud. Cynllun B: £$20$ y mis, munudau diderfyn.`, R`There are two phone plans. Plan A: £$12$ a month, including $200$ minutes, then $5$p per minute. Plan B: £$20$ a month, unlimited minutes.`], p: [
        N("(a)", 2, R`Beth yw cost Cynllun A mewn mis gyda $320$ munud?`, R`What is the cost of Plan A in a month with $320$ minutes?`, [A("£", 18, P)], [S(R`$120 \times 0.05 = 6$`), S(R`$12 + 6 = 18$`)]),
        N("(b)", 2, R`Ar gyfer faint o funudau mae'r ddau gynllun yn costio'r un faint?`, R`For how many minutes do the two plans cost the same?`, [A("", 360)], [S(R`$(20 - 12) \div 0.05 = 160$`), S(R`$200 + 160 = 360$`)]),
        T("(c)", 1, R`Mae Huw yn defnyddio tua $450$ munud y mis. Pa gynllun ddylai ei ddewis? Rhowch reswm.`, R`Huw uses about $450$ minutes a month. Which plan should he choose? Give a reason.`, [W(R`B, oherwydd mae $450 > 360$ (byddai A yn costio £$24.50$)`, R`B, because $450 > 360$ (A would cost £$24.50$)`)])] },

      { topic: "g-percent", q: [R`Tyfodd poblogaeth tref o $24\,500$ i $26\,950$ mewn blwyddyn.`, R`The population of a town grew from $24\,500$ to $26\,950$ in a year.`], p: [
        N("(a)", 2, R`Beth oedd y cynnydd canrannol?`, R`What was the percentage increase?`, [A("%", 10)], [S(R`$26\,950 - 24\,500 = 2450$`), S(R`$\dfrac{2450}{24\,500} \times 100 = 10$`)]),
        N("(b)", 1, R`Os yw'r boblogaeth yn tyfu ar yr un gyfradd am $2$ flynedd arall, beth fydd hi? Rhowch eich ateb i'r rhif cyfan agosaf.`, R`If the population grows at the same rate for $2$ more years, what will it be? Give your answer to the nearest whole number.`, [A("", 32610, 0.5)], [S(R`$26\,950 \times 1.1^2 = 32\,609.5 \approx 32\,610$`)])] }
    ]
  });
})();
