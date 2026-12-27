// GCSE Maths and Numeracy mock: Unit 1, Foundation tier, paper 1. Original questions in WJEC style. 65 marks, 1 h 30 min, calculator allowed.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u], P = 0.005;
  (window.MOCKS = window.MOCKS || []).push({
    id: "g1f-m1", gcse: true, subj: "maths", unit: "g1", mins: 90, kit: ["pen", "paper", "calc"], total: 65,
    t: ["Arholiad ffug 1: Uned 1, Haen Sylfaenol", "Mock exam 1: Unit 1, Foundation tier"],
    qs: [
      { topic: "g-round", q: [R`Talgrynnwch bob rhif.`, R`Round each number.`], p: [
        N("(a)", 1, R`$4.736$ i $1$ lle degol`, R`$4.736$ to $1$ decimal place`, [A("", 4.7, 1e-9)], [S(R`$4.7$`)]),
        N("(b)", 1, R`$28\,465$ i'r $1000$ agosaf`, R`$28\,465$ to the nearest $1000$`, [A("", 28000, 1e-9)], [S(R`$28\,000$`)]),
        N("(c)", 1, R`$0.0472$ i $1$ ffigur ystyrlon`, R`$0.0472$ to $1$ significant figure`, [A("", 0.05, 1e-9)], [S(R`$0.05$`)])] },

      { topic: "g-wages", q: [R`Mae Ffion yn gweithio ar ddydd Sadwrn o $09{:}00$ tan $16{:}30$. Mae'n cael $30$ munud i ginio, sydd ddim yn cael ei dalu. Mae'n cael £$9.60$ yr awr.`, R`Ffion works on Saturdays from $09{:}00$ until $16{:}30$. She has $30$ minutes for lunch, which is unpaid. She is paid £$9.60$ an hour.`], p: [
        N("(a)", 1, R`Am faint o oriau mae hi'n cael ei thalu bob dydd Sadwrn?`, R`How many hours is she paid for each Saturday?`, [A("", 7)], [S(R`$7.5 - 0.5 = 7$`)]),
        N("(b)", 1, R`Faint mae hi'n ei ennill bob dydd Sadwrn?`, R`How much does she earn each Saturday?`, [A("£", 67.2, P)], [S(R`$7 \times 9.60 = 67.20$`)]),
        N("(c)", 2, R`Mae hi'n gweithio $4$ dydd Sadwrn ac yn cynilo chwarter ei henillion. Faint mae hi'n ei gynilo?`, R`She works $4$ Saturdays and saves a quarter of her earnings. How much does she save?`, [A("£", 67.2, P)], [S(R`$4 \times 67.20 = 268.80$`), S(R`$268.80 \div 4 = 67.20$`)])] },

      { topic: "g-buying", q: [R`Mae Tomos yn prynu $3$ torth am £$1.45$ yr un, $2$ kg o afalau am £$2.20$ y kg, a llaeth am £$1.35$.`, R`Tomos buys $3$ loaves at £$1.45$ each, $2$ kg of apples at £$2.20$ per kg, and milk for £$1.35$.`], p: [
        N("(a)", 2, R`Faint mae'n ei wario i gyd?`, R`How much does he spend altogether?`, [A("£", 10.1, P)], [S(R`$4.35 + 4.40 + 1.35$`), S(R`$= 10.10$`)]),
        N("(b)", 1, R`Faint o newid mae'n ei gael o £$20$?`, R`How much change does he get from £$20$?`, [A("£", 9.9, P)], [S(R`$20 - 10.10 = 9.90$`)]),
        N("(c)", 2, R`Mae caws yn costio £$3.60$ yr un, gyda chynnig "$3$ am bris $2$". Faint mae $6$ caws yn ei gostio?`, R`Cheese costs £$3.60$ each, with a "$3$ for the price of $2$" offer. How much do $6$ cheeses cost?`, [A("£", 14.4, P)], [W(R`Talu am $4$`, R`Pay for $4$`), S(R`$4 \times 3.60 = 14.40$`)])] },

      { topic: "g-percent", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Cyfrifwch $15\%$ o £$80$.`, R`Work out $15\%$ of £$80$.`, [A("£", 12, P)], [S(R`$0.15 \times 80 = 12$`)]),
        N("(b)", 2, R`Pris siwmper yw £$36$. Mewn sêl, mae'r pris yn cael ei ostwng $25\%$. Beth yw pris y sêl?`, R`A jumper costs £$36$. In a sale, the price is reduced by $25\%$. What is the sale price?`, [A("£", 27, P)], [S(R`$0.25 \times 36 = 9$`), S(R`$36 - 9 = 27$`)]),
        N("(c)", 2, R`Cafodd Lleucu $18$ allan o $24$ mewn prawf. Beth yw hynny fel canran?`, R`Lleucu got $18$ out of $24$ in a test. What is that as a percentage?`, [A("%", 75)], [S(R`$\tfrac{18}{24}$`), S(R`$= 75\%$`)])] },

      { topic: "g-ratio", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        T("(a)", 1, R`Symleiddiwch y gymhareb $12 : 18$.`, R`Simplify the ratio $12 : 18$.`, [S(R`$2 : 3$`)]),
        N("(b)", 2, R`Mae Ben a Lili yn rhannu £$45$ yn y gymhareb $4 : 5$. Faint mae pob un yn ei gael?`, R`Ben and Lili share £$45$ in the ratio $4 : 5$. How much does each get?`, [A("Ben £", 20, P), A("Lili £", 25, P)], [S(R`$45 \div 9 = 5$`), S(R`$20$, $25$`)]),
        N("(c)", 2, R`Mae $5$ beiro yn costio £$3.40$. Faint mae $8$ beiro yn ei gostio?`, R`$5$ pens cost £$3.40$. How much do $8$ pens cost?`, [A("£", 5.44, P)], [S(R`$3.40 \div 5 = 0.68$`), S(R`$8 \times 0.68 = 5.44$`)])] },

      { topic: "g-exchange", q: [R`Y gyfradd gyfnewid yw £$1 = €1.15$.`, R`The exchange rate is £$1 = €1.15$.`], p: [
        N("(a)", 1, R`Newidiwch £$200$ yn ewros.`, R`Change £$200$ into euros.`, [A("€", 230, P)], [S(R`$200 \times 1.15 = 230$`)]),
        N("(b)", 2, R`Newidiwch €$69$ yn bunnoedd.`, R`Change €$69$ into pounds.`, [A("£", 60, P)], [S(R`$69 \div 1.15$`), S(R`$= 60$`)]),
        T("(c)", 2, R`Mae bag yn costio €$46$ yn Ffrainc a £$42$ yn y DU. Ble mae'r bag yn rhatach, a faint yn rhatach mewn punnoedd?`, R`A bag costs €$46$ in France and £$42$ in the UK. Where is the bag cheaper, and how much cheaper in pounds?`, [S(R`$46 \div 1.15 = 40$`), W(R`Ffrainc, £$2$ yn rhatach`, R`France, £$2$ cheaper`)])] },

      { topic: "g-info", q: [R`Mae bws yn gadael Bangor am $08{:}45$ ac yn cyrraedd Caernarfon am $10{:}10$. Mae bysiau'n gadael bob $25$ munud.`, R`A bus leaves Bangor at $08{:}45$ and arrives in Caernarfon at $10{:}10$. Buses leave every $25$ minutes.`], p: [
        N("(a)", 1, R`Faint o funudau mae'r daith yn eu cymryd?`, R`How many minutes does the journey take?`, [A("", 85)], [S(R`$1$ h $25$ min $= 85$`)]),
        N("(b)", 2, R`Am faint o'r gloch mae'r trydydd bws ar ôl y bws $08{:}45$ yn gadael?`, R`What time does the third bus after the $08{:}45$ bus leave?`, [A("awr|hour", 10), A("munud|minutes", 0)], [S(R`$09{:}10$, $09{:}35$`), S(R`$10{:}00$`)]),
        N("(c)", 2, R`Mae tocyn oedolyn yn £$4.80$ ac mae plant yn talu hanner pris. Faint mae $2$ oedolyn a $3$ phlentyn yn ei dalu?`, R`An adult ticket is £$4.80$ and children pay half price. How much do $2$ adults and $3$ children pay?`, [A("£", 16.8, P)], [S(R`$2 \times 4.80 = 9.60$, $3 \times 2.40 = 7.20$`), S(R`$16.80$`)])] },

      { topic: "g-interest", q: [R`Mae Alun yn buddsoddi £$600$.`, R`Alun invests £$600$.`], p: [
        N("(a)", 1, R`Ar log syml o $3\%$ y flwyddyn, faint o log mae'n ei ennill mewn $1$ flwyddyn?`, R`At $3\%$ per year simple interest, how much interest does he earn in $1$ year?`, [A("£", 18, P)], [S(R`$0.03 \times 600 = 18$`)]),
        N("(b)", 2, R`Faint fydd ganddo ar ôl $4$ blynedd ar log syml o $3\%$ y flwyddyn?`, R`How much will he have after $4$ years at $3\%$ per year simple interest?`, [A("£", 672, P)], [S(R`$4 \times 18 = 72$`), S(R`$600 + 72 = 672$`)]),
        N("(c)", 2, R`Faint fyddai ganddo ar ôl $2$ flynedd ar log cyfansawdd o $3\%$ y flwyddyn?`, R`How much would he have after $2$ years at $3\%$ per year compound interest?`, [A("£", 636.54, P)], [S(R`$600 \times 1.03 = 618$`), S(R`$618 \times 1.03 = 636.54$`)])] },

      { topic: "g-realgraphs", q: [R`Mae plymwr yn codi tâl galw allan o £$35$ ynghyd â £$28$ yr awr.`, R`A plumber charges a £$35$ call-out fee plus £$28$ per hour.`], p: [
        N("(a)", 1, R`Beth yw'r gost am $3$ awr o waith?`, R`What is the cost for $3$ hours of work?`, [A("£", 119, P)], [S(R`$35 + 3 \times 28 = 119$`)]),
        N("(b)", 2, R`Bil Mair yw £$189$. Am faint o oriau buodd y plymwr yn gweithio?`, R`Mair's bill is £$189$. How many hours did the plumber work?`, [A("", 5.5)], [S(R`$189 - 35 = 154$`), S(R`$154 \div 28 = 5.5$`)]),
        T("(c)", 2, R`Mae ail blymwr yn codi £$40$ yr awr heb dâl galw allan. Pa blymwr sy'n rhatach am $2$ awr o waith? Dangoswch eich gwaith.`, R`A second plumber charges £$40$ per hour with no call-out fee. Which plumber is cheaper for $2$ hours of work? Show your working.`, [S(R`$35 + 56 = 91$, $2 \times 40 = 80$`), W(R`Yr ail blymwr`, R`The second plumber`)])] },

      { topic: "g-percent", q: [R`Pris beic yw £$240$ cyn TAW.`, R`A bike costs £$240$ before VAT.`], p: [
        N("(a)", 2, R`Mae TAW yn $20\%$. Beth yw'r pris gyda TAW?`, R`VAT is $20\%$. What is the price with VAT?`, [A("£", 288, P)], [S(R`$0.2 \times 240 = 48$`), S(R`$240 + 48 = 288$`)]),
        N("(b)", 2, R`Mae pris beic arall yn codi o £$240$ i £$264$. Beth yw'r cynnydd canrannol?`, R`The price of another bike rises from £$240$ to £$264$. What is the percentage increase?`, [A("%", 10)], [S(R`$264 - 240 = 24$`), S(R`$\tfrac{24}{240} \times 100 = 10$`)]),
        N("(c)", 1, R`Ysgrifennwch $0.35$ fel canran.`, R`Write $0.35$ as a percentage.`, [A("%", 35)], [S(R`$35\%$`)])] },

      { topic: "g-buying", q: [R`Atebwch y ddwy ran.`, R`Answer both parts.`], p: [
        T("(a)", 3, R`Mae sudd oren ar werth mewn carton $1$ litr am £$1.30$ neu garton $1.5$ litr am £$1.80$. Pa garton yw'r gwerth gorau? Dangoswch eich gwaith.`, R`Orange juice is sold in a $1$ litre carton for £$1.30$ or a $1.5$ litre carton for £$1.80$. Which carton is the better value? Show your working.`,
          [W(R`Dull cymharu, e.e. cost y litr`, R`A method of comparing, e.g. cost per litre`), S(R`$1.80 \div 1.5 = 1.20$`), W(R`Y carton $1.5$ litr`, R`The $1.5$ litre carton`)]),
        N("(b)", 3, R`Mae bil trydan am $345$ uned ar $27$c yr uned, ynghyd â thâl sefydlog o £$15.20$. Beth yw cyfanswm y bil?`, R`An electricity bill is for $345$ units at $27$p per unit, plus a standing charge of £$15.20$. What is the total bill?`, [A("£", 108.35, P)], [S(R`$345 \times 27 = 9315$c`), S(R`$= 93.15$`), S(R`$93.15 + 15.20 = 108.35$`)])] },

      { topic: "g-ratio", q: [R`Mae rysáit fflapjacs ar gyfer $12$ darn yn defnyddio $150$ g o geirch, $100$ g o fenyn a $75$ g o siwgr.`, R`A flapjack recipe for $12$ pieces uses $150$ g of oats, $100$ g of butter and $75$ g of sugar.`], p: [
        N("(a)", 2, R`Faint o geirch sydd ei angen ar gyfer $18$ darn?`, R`How many oats are needed for $18$ pieces?`, [A("g", 225)], [S(R`$150 \div 12 \times 18$`), S(R`$= 225$`)]),
        N("(b)", 2, R`Faint o fenyn sydd ei angen ar gyfer $30$ darn?`, R`How much butter is needed for $30$ pieces?`, [A("g", 250)], [S(R`$100 \div 12 \times 30$`), S(R`$= 250$`)]),
        T("(c)", 2, R`Ysgrifennwch y gymhareb ceirch : siwgr yn ei ffurf symlaf.`, R`Write the ratio oats : sugar in its simplest form.`, [S(R`$150 : 75$`), S(R`$2 : 1$`)])] },

      { topic: "g-info", q: [R`Tymheredd am hanner dydd mewn pum dinas: Caerdydd $8°$C, Moscow $-12°$C, Oslo $-5°$C, Madrid $14°$C, Rhufain $11°$C.`, R`The temperature at midday in five cities: Cardiff $8°$C, Moscow $-12°$C, Oslo $-5°$C, Madrid $14°$C, Rome $11°$C.`], p: [
        N("(a)", 1, R`Beth yw'r gwahaniaeth rhwng y tymheredd ym Madrid a Moscow?`, R`What is the difference between the temperatures in Madrid and Moscow?`, [A("°C", 26)], [S(R`$14 - (-12) = 26$`)]),
        N("(b)", 1, R`Mae'r tymheredd yn Oslo yn codi $9$ gradd. Beth yw'r tymheredd newydd?`, R`The temperature in Oslo rises by $9$ degrees. What is the new temperature?`, [A("°C", 4)], [S(R`$-5 + 9 = 4$`)]),
        N("(c)", 2, R`Cyfrifwch dymheredd cymedrig y pum dinas.`, R`Work out the mean temperature of the five cities.`, [A("°C", 3.2)], [S(R`$8 - 12 - 5 + 14 + 11 = 16$`), S(R`$16 \div 5 = 3.2$`)]),
        N("(d)", 2, R`Defnyddiwch $F = 1.8C + 32$ i newid y tymheredd ym Madrid yn raddau Fahrenheit.`, R`Use $F = 1.8C + 32$ to change the temperature in Madrid into degrees Fahrenheit.`, [A("°F", 57.2)], [S(R`$1.8 \times 14 + 32$`), S(R`$= 57.2$`)])] }
    ]
  });
})();
