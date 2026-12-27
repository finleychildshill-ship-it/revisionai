// GCSE Maths and Numeracy mock: Unit 1, Foundation tier, paper 2. Original questions in WJEC style. 65 marks, 1 h 30 min, calculator allowed.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u], P = 0.005;
  (window.MOCKS = window.MOCKS || []).push({
    id: "g1f-m2", gcse: true, subj: "maths", unit: "g1", mins: 90, kit: ["pen", "paper", "calc"], total: 65,
    t: ["Arholiad ffug 2: Uned 1, Haen Sylfaenol", "Mock exam 2: Unit 1, Foundation tier"],
    qs: [
      { topic: "g-wages", q: [R`Mae Ceri yn cael cyflog o £$1850$ y mis.`, R`Ceri is paid £$1850$ a month.`], p: [
        N("(a)", 1, R`Faint mae Ceri yn ei ennill mewn blwyddyn?`, R`How much does Ceri earn in a year?`, [A("£", 22200, P)], [S(R`$12 \times 1850 = 22\,200$`)]),
        N("(b)", 2, R`Mae Ceri yn cael codiad cyflog o $4\%$. Beth yw ei gyflog misol newydd?`, R`Ceri gets a $4\%$ pay rise. What is the new monthly pay?`, [A("£", 1924, P)], [S(R`$0.04 \times 1850 = 74$`), S(R`$1850 + 74 = 1924$`)]),
        N("(c)", 1, R`Mae Ceri yn gweithio $160$ awr y mis. Beth yw'r gyfradd fesul awr ar y cyflog newydd, i'r geiniog agosaf?`, R`Ceri works $160$ hours a month. What is the hourly rate on the new pay, to the nearest penny?`, [A("£", 12.03, 0.011)], [S(R`$1924 \div 160 = 12.025 \approx 12.03$`)])] },

      { topic: "g-round", q: [R`Atebwch rhan (b) heb ddefnyddio cyfrifiannell.`, R`Answer part (b) without using a calculator.`], p: [
        N("(a)", 1, R`Talgrynnwch $6.0582$ i $2$ le degol.`, R`Round $6.0582$ to $2$ decimal places.`, [A("", 6.06, 1e-9)], [S(R`$6.06$`)]),
        N("(b)", 2, R`Drwy dalgrynnu pob rhif i $1$ ffigur ystyrlon, amcangyfrifwch $49.6 \times 3.12$.`, R`By rounding each number to $1$ significant figure, estimate $49.6 \times 3.12$.`, [A("", 150, 1e-9)], [S(R`$50 \times 3$`), S(R`$= 150$`)]),
        N("(c)", 1, R`Talgrynnwch $7049$ i $2$ ffigur ystyrlon.`, R`Round $7049$ to $2$ significant figures.`, [A("", 7000, 1e-9)], [S(R`$7000$`)])] },

      { topic: "g-buying", q: [R`Mewn sinema, mae tocyn oedolyn yn £$9.50$, tocyn plentyn yn £$6.25$ a phopcorn yn £$4.80$.`, R`At a cinema, an adult ticket is £$9.50$, a child ticket is £$6.25$ and popcorn is £$4.80$.`], p: [
        N("(a)", 2, R`Beth yw cost tocynnau ar gyfer $2$ oedolyn a $2$ blentyn?`, R`What is the cost of tickets for $2$ adults and $2$ children?`, [A("£", 31.5, P)], [S(R`$19 + 12.50$`), S(R`$= 31.50$`)]),
        N("(b)", 1, R`Maen nhw hefyd yn prynu $3$ phopcorn. Beth yw'r cyfanswm?`, R`They also buy $3$ popcorns. What is the total?`, [A("£", 45.9, P)], [S(R`$31.50 + 14.40 = 45.90$`)]),
        N("(c)", 2, R`Mae tocyn teulu ar gyfer $2$ oedolyn a $2$ blentyn yn costio £$27$. Beth yw'r arbediad fel canran o bris y tocynnau unigol? Rhowch eich ateb yn gywir i $1$ lle degol.`, R`A family ticket for $2$ adults and $2$ children costs £$27$. What is the saving as a percentage of the price of the separate tickets? Give your answer correct to $1$ decimal place.`, [A("%", 14.3, 0.051)], [S(R`$31.50 - 27 = 4.50$`), S(R`$\tfrac{4.50}{31.50} \times 100 = 14.3$`)])] },

      { topic: "g-percent", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 1, R`Cyfrifwch $40\%$ o $350$.`, R`Work out $40\%$ of $350$.`, [A("", 140)], [S(R`$0.4 \times 350 = 140$`)]),
        N("(b)", 2, R`Cynyddwch £$65$ $12\%$.`, R`Increase £$65$ by $12\%$.`, [A("£", 72.8, P)], [S(R`$65 \times 1.12$`), S(R`$= 72.80$`)]),
        N("(c)", 2, R`Mae $30$ disgybl mewn dosbarth. Mae $12$ ohonyn nhw'n cerdded i'r ysgol. Pa ganran sydd ddim yn cerdded?`, R`There are $30$ pupils in a class. $12$ of them walk to school. What percentage do not walk?`, [A("%", 60)], [S(R`$30 - 12 = 18$`), S(R`$\tfrac{18}{30} \times 100 = 60$`)])] },

      { topic: "g-exchange", q: [R`Y gyfradd gyfnewid yw £$1 = 188$ yen.`, R`The exchange rate is £$1 = 188$ yen.`], p: [
        N("(a)", 1, R`Newidiwch £$150$ yn yen.`, R`Change £$150$ into yen.`, [A("yen", 28200)], [S(R`$150 \times 188 = 28\,200$`)]),
        N("(b)", 2, R`Newidiwch $9400$ yen yn bunnoedd.`, R`Change $9400$ yen into pounds.`, [A("£", 50, P)], [S(R`$9400 \div 188$`), S(R`$= 50$`)]),
        T("(c)", 2, R`Mae camera'n costio $61\,100$ yen yn Japan a £$339$ yn y DU. Ble mae'n rhatach, a faint yn rhatach mewn punnoedd?`, R`A camera costs $61\,100$ yen in Japan and £$339$ in the UK. Where is it cheaper, and how much cheaper in pounds?`, [S(R`$61\,100 \div 188 = 325$`), W(R`Japan, £$14$ yn rhatach`, R`Japan, £$14$ cheaper`)])] },

      { topic: "g-ratio", q: [R`Mae diod oren yn cael ei gwneud drwy gymysgu sudd crynodedig a dŵr yn y gymhareb $1 : 6$.`, R`Orange drink is made by mixing concentrated juice and water in the ratio $1 : 6$.`], p: [
        N("(a)", 2, R`Faint o sudd crynodedig sydd mewn $350$ ml o ddiod?`, R`How much concentrated juice is in $350$ ml of drink?`, [A("ml", 50)], [S(R`$350 \div 7$`), S(R`$= 50$`)]),
        N("(b)", 1, R`Faint o ddŵr sydd ei angen gydag $80$ ml o sudd crynodedig?`, R`How much water is needed with $80$ ml of concentrated juice?`, [A("ml", 480)], [S(R`$80 \times 6 = 480$`)]),
        N("(c)", 2, R`Mae Gwen ac Elis yn rhannu $63$ o losin yn y gymhareb $2 : 5$. Faint yn fwy o losin mae Elis yn eu cael na Gwen?`, R`Gwen and Elis share $63$ sweets in the ratio $2 : 5$. How many more sweets does Elis get than Gwen?`, [A("", 27)], [S(R`$63 \div 7 = 9$`), S(R`$45 - 18 = 27$`)])] },

      { topic: "g-interest", q: [R`Mae Mali yn buddsoddi £$2500$ am $3$ blynedd.`, R`Mali invests £$2500$ for $3$ years.`], p: [
        N("(a)", 2, R`Faint o log fyddai hi'n ei ennill ar log syml o $2.5\%$ y flwyddyn?`, R`How much interest would she earn at $2.5\%$ per year simple interest?`, [A("£", 187.5, P)], [S(R`$0.025 \times 2500 = 62.50$`), S(R`$3 \times 62.50 = 187.50$`)]),
        N("(b)", 3, R`Faint fyddai ganddi ar ôl $3$ blynedd ar log cyfansawdd o $2.5\%$ y flwyddyn? Rhowch eich ateb i'r geiniog agosaf.`, R`How much would she have after $3$ years at $2.5\%$ per year compound interest? Give your answer to the nearest penny.`, [A("£", 2692.23, 0.011)], [S(R`$1.025$`), S(R`$2500 \times 1.025^3$`), S(R`$= 2692.23$`)])] },

      { topic: "g-realgraphs", q: [R`Mae Cwmni A yn llogi faniau am £$60$ ynghyd â £$0.35$ y filltir. Mae Cwmni B yn codi £$85$ ynghyd â £$0.25$ y filltir.`, R`Company A hires out vans for £$60$ plus £$0.35$ per mile. Company B charges £$85$ plus £$0.25$ per mile.`], p: [
        N("(a)", 1, R`Beth yw cost Cwmni A ar gyfer $120$ milltir?`, R`What is Company A's cost for $120$ miles?`, [A("£", 102, P)], [S(R`$60 + 120 \times 0.35 = 102$`)]),
        N("(b)", 2, R`Bil Cwmni A yw £$148.20$. Faint o filltiroedd a deithiwyd?`, R`A Company A bill is £$148.20$. How many miles were travelled?`, [A("", 252)], [S(R`$148.20 - 60 = 88.20$`), S(R`$88.20 \div 0.35 = 252$`)]),
        N("(c)", 2, R`Ar gyfer faint o filltiroedd mae'r ddau gwmni'n costio'r un faint?`, R`For how many miles do the two companies cost the same?`, [A("", 250)], [S(R`$0.10 \times \text{milltiroedd / miles} = 25$`), S(R`$250$`)])] },

      { topic: "g-info", q: [R`Mae gŵyl yn cael ei chynnal o $27$ Mehefin tan $4$ Gorffennaf, gan gynnwys y ddau ddyddiad.`, R`A festival runs from $27$ June until $4$ July, including both dates.`], p: [
        N("(a)", 2, R`Am faint o ddiwrnodau mae'r ŵyl yn para?`, R`How many days does the festival last?`, [A("", 8)], [W(R`$4$ diwrnod ym Mehefin`, R`$4$ days in June`), S(R`$4 + 4 = 8$`)]),
        T("(b)", 2, R`Mae tocyn diwrnod yn £$22$ ac mae tocyn i'r ŵyl gyfan yn £$135$. Mae Dyfan eisiau mynd am $7$ diwrnod. Pa docyn ddylai ei brynu? Dangoswch eich gwaith.`, R`A day ticket is £$22$ and a ticket for the whole festival is £$135$. Dyfan wants to go for $7$ days. Which ticket should he buy? Show your working.`, [S(R`$7 \times 22 = 154$`), W(R`Tocyn yr ŵyl gyfan (£$135 < $ £$154$)`, R`The whole-festival ticket (£$135 < $ £$154$)`)]),
        N("(c)", 1, R`Faint o wythnosau sydd mewn $63$ diwrnod?`, R`How many weeks are there in $63$ days?`, [A("", 9)], [S(R`$63 \div 7 = 9$`)])] },

      { topic: "g-percent", q: [R`Atebwch bob rhan.`, R`Answer every part.`], p: [
        N("(a)", 2, R`Poblogaeth pentref yw $1240$. Mae'n gostwng $5\%$. Beth yw'r boblogaeth newydd?`, R`The population of a village is $1240$. It falls by $5\%$. What is the new population?`, [A("", 1178)], [S(R`$0.05 \times 1240 = 62$`), S(R`$1240 - 62 = 1178$`)]),
        N("(b)", 2, R`Prynodd Iwan liniadur am £$650$ a'i werthu am £$520$. Beth oedd ei golled ganrannol?`, R`Iwan bought a laptop for £$650$ and sold it for £$520$. What was his percentage loss?`, [A("%", 20)], [S(R`$650 - 520 = 130$`), S(R`$\tfrac{130}{650} \times 100 = 20$`)]),
        N("(c)", 1, R`Ysgrifennwch $\tfrac38$ fel canran.`, R`Write $\tfrac38$ as a percentage.`, [A("%", 37.5)], [S(R`$37.5\%$`)])] },

      { topic: "g-buying", q: [R`Opsiwn 1: contract ffôn am £$18$ y mis am $24$ mis, ynghyd â £$120$ ar y dechrau. Opsiwn 2: prynu'r ffôn am £$499$ a cherdyn SIM am £$8$ y mis am $24$ mis.`, R`Option 1: a phone contract at £$18$ a month for $24$ months, plus £$120$ at the start. Option 2: buy the phone for £$499$ and a SIM card at £$8$ a month for $24$ months.`], p: [
        N("(a)", 2, R`Beth yw cyfanswm cost Opsiwn 1?`, R`What is the total cost of Option 1?`, [A("£", 552, P)], [S(R`$24 \times 18 = 432$`), S(R`$432 + 120 = 552$`)]),
        N("(b)", 2, R`Beth yw cyfanswm cost Opsiwn 2?`, R`What is the total cost of Option 2?`, [A("£", 691, P)], [S(R`$24 \times 8 = 192$`), S(R`$499 + 192 = 691$`)]),
        N("(c)", 1, R`Faint yn rhatach yw'r opsiwn rhataf?`, R`How much cheaper is the cheaper option?`, [A("£", 139, P)], [S(R`$691 - 552 = 139$`)]),
        T("(d)", 1, R`Pa opsiwn sy'n rhatach?`, R`Which option is cheaper?`, [W(R`Opsiwn 1`, R`Option 1`)])] },

      { topic: "g-wages", q: [R`Mae Rhian yn ennill £$280$ yr wythnos ynghyd â chomisiwn o $3\%$ ar werth ei gwerthiannau.`, R`Rhian earns £$280$ a week plus $3\%$ commission on the value of her sales.`], p: [
        N("(a)", 2, R`Mewn un wythnos, mae hi'n gwerthu gwerth £$4500$. Faint mae hi'n ei ennill?`, R`In one week, she sells £$4500$ worth. How much does she earn?`, [A("£", 415, P)], [S(R`$0.03 \times 4500 = 135$`), S(R`$280 + 135 = 415$`)]),
        N("(b)", 3, R`Mewn wythnos arall, mae hi'n ennill £$370$. Beth oedd gwerth ei gwerthiannau?`, R`In another week, she earns £$370$. What was the value of her sales?`, [A("£", 3000, P)], [S(R`$370 - 280 = 90$`), S(R`$90 \div 0.03$`), S(R`$= 3000$`)])] },

      { topic: "g-info", q: [R`Mae twrci'n cymryd $40$ munud y kg i'w goginio, ynghyd ag $20$ munud ychwanegol.`, R`A turkey takes $40$ minutes per kg to cook, plus an extra $20$ minutes.`], p: [
        N("(a)", 2, R`Faint o amser mae twrci $5$ kg yn ei gymryd? Rhowch eich ateb mewn oriau a munudau.`, R`How long does a $5$ kg turkey take? Give your answer in hours and minutes.`, [A("awr|hours", 3), A("munud|minutes", 40)], [S(R`$5 \times 40 + 20 = 220$ min`), S(R`$3$ h $40$ min`)]),
        N("(b)", 2, R`Rhaid i'r twrci $5$ kg fod yn barod am $13{:}30$. Am faint o'r gloch y dylai fynd i mewn i'r popty?`, R`The $5$ kg turkey must be ready at $13{:}30$. What time should it go into the oven?`, [A("awr|hour", 9), A("munud|minutes", 50)], [S(R`$13{:}30 - 3{:}40$`), S(R`$= 09{:}50$`)]),
        N("(c)", 2, R`Faint o funudau mae twrci $6.5$ kg yn ei gymryd?`, R`How many minutes does a $6.5$ kg turkey take?`, [A("", 280)], [S(R`$6.5 \times 40 = 260$`), S(R`$260 + 20 = 280$`)])] }
    ]
  });
})();
