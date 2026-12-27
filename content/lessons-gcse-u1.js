// GCSE Maths and Numeracy, Unit 1 lessons: short steps, one idea at a time, worked examples and quick checks.
(() => {
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });
  const K = (...rows) => rows; // [cy term, en term, cy meaning, en meaning]

  L["g-round"] = { parts: [
    P("Lleoedd degol a ffigurau ystyrlon", "Decimal places and significant figures",
      T(R`Mae talgrynnu yn gwneud rhif yn haws i'w ddefnyddio. Yr un rheol bob tro: edrychwch ar y digid **nesaf** ar ôl yr un olaf rydych chi'n ei gadw. Os yw'n $5$ neu fwy, talgrynnwch i fyny. Os yw'n $4$ neu lai, gadewch y digid fel y mae.`, R`Rounding makes a number easier to use. The same rule every time: look at the **next** digit after the last one you keep. If it is $5$ or more, round up. If it is $4$ or less, leave the digit as it is.`,
        { key: K(["Lle degol", "Decimal place", "Safle digid ar ôl y pwynt degol", "The position of a digit after the decimal point"], ["Ffigur ystyrlon", "Significant figure", "Digid sy'n cyfrif, gan ddechrau o'r digid cyntaf nad yw'n sero", "A digit that counts, starting from the first non-zero digit"], ["Amcangyfrif", "Estimate", "Ateb bras wedi'i gyfrifo o rifau wedi'u talgrynnu", "A rough answer worked out from rounded numbers"]) }),
      T(R`Gyda **ffigurau ystyrlon**, mae'r seroau ar y dechrau ddim yn cyfrif: yn $0.004\,72$ y ffigur ystyrlon cyntaf yw'r $4$. Ond mewn rhif mawr, rhaid cadw'r seroau i ddal y gwerth: mae $38\,650$ i $2$ ff.y. yn $39\,000$, nid $39$.`, R`With **significant figures**, the zeros at the start don't count: in $0.004\,72$ the first significant figure is the $4$. But in a big number, you must keep the zeros to hold the value: $38\,650$ to $2$ s.f. is $39\,000$, not $39$.`),
      EX(R`Talgrynnwch $7.2951$ i (a) $1$ l.d. a (b) $3$ ff.y.`, R`Round $7.2951$ to (a) $1$ d.p. and (b) $3$ s.f.`,
        [R`(a) Cadw $7.2$; y digid nesaf yw $9$, felly i fyny: $7.3$`, R`(b) Cadw $7.29$; y digid nesaf yw $5$, felly i fyny: $7.30$`, R`Mae'r sero yn $7.30$ yn dangos ei fod yn gywir i $3$ ff.y.`],
        [R`(a) Keep $7.2$; the next digit is $9$, so up: $7.3$`, R`(b) Keep $7.29$; the next digit is $5$, so up: $7.30$`, R`The zero in $7.30$ shows it is correct to $3$ s.f.`]),
      MC(R`Beth yw $0.03058$ i $2$ ffigur ystyrlon?`, R`What is $0.03058$ to $2$ significant figures?`, [[R`$0.031$`, R`$0.031$`], [R`$0.03$`, R`$0.03$`], [R`$0.0306$`, R`$0.0306$`]],
        R`Y ffigurau ystyrlon yw $3, 0, 5, 8$. Cadw $3$ a $0$; y nesaf yw $5$, felly $0.031$.`, R`The significant figures are $3, 0, 5, 8$. Keep $3$ and $0$; the next is $5$, so $0.031$.`)),
    P("Amcangyfrif a gwirio", "Estimating and checking",
      T(R`Cyn defnyddio'r gyfrifiannell, mae'n werth gwybod tua beth ddylai'r ateb fod. Talgrynnwch **bob** rhif i $1$ ffigur ystyrlon, yna cyfrifwch yn eich pen. Os yw ateb y gyfrifiannell yn bell o'ch amcangyfrif, rydych chi wedi pwyso'r botwm anghywir.`, R`Before using the calculator, it is worth knowing roughly what the answer should be. Round **every** number to $1$ significant figure, then work it out in your head. If the calculator answer is far from your estimate, you've pressed the wrong button.`),
      EX(R`Amcangyfrifwch $\dfrac{612 \times 0.48}{3.9}$.`, R`Estimate $\dfrac{612 \times 0.48}{3.9}$.`,
        [R`$612 \approx 600$, $0.48 \approx 0.5$, $3.9 \approx 4$`, R`$\dfrac{600 \times 0.5}{4} = \dfrac{300}{4} = 75$`, R`(Yr ateb union yw $75.3$, felly mae'r amcangyfrif yn dda.)`],
        [R`$612 \approx 600$, $0.48 \approx 0.5$, $3.9 \approx 4$`, R`$\dfrac{600 \times 0.5}{4} = \dfrac{300}{4} = 75$`, R`(The exact answer is $75.3$, so the estimate is good.)`]),
      T(R`**Peidiwch â thalgrynnu yn y canol.** Mewn cyfrifiad sawl cam, cadwch y rhif llawn (neu defnyddiwch y botwm **Ans**) a thalgrynnwch yr ateb terfynol yn unig. Gall talgrynnu'n gynnar wneud eich ateb terfynol yn anghywir.`, R`**Don't round in the middle.** In a calculation with several steps, keep the full number (or use the **Ans** button) and round only the final answer. Rounding early can make your final answer wrong.`),
      MC(R`Mae Tomos yn cyfrifo $\dfrac{19.6 + 31.2}{4.1}$ ac yn cael $269.7$. Beth yw'r amcangyfrif gorau, a beth mae'n ei ddweud?`, R`Tomos works out $\dfrac{19.6 + 31.2}{4.1}$ and gets $269.7$. What is the best estimate, and what does it tell him?`, [[R`Tua $12.5$: mae ateb Tomos yn anghywir`, R`About $12.5$: Tomos's answer is wrong`], [R`Tua $270$: mae ateb Tomos yn iawn`, R`About $270$: Tomos's answer is right`], [R`Tua $1.25$: mae ateb Tomos yn anghywir`, R`About $1.25$: Tomos's answer is wrong`]],
        R`$\dfrac{20 + 30}{4} = 12.5$. Anghofiodd Tomos y cromfachau: rhaid adio'r top cyn rhannu.`, R`$\dfrac{20 + 30}{4} = 12.5$. Tomos forgot the brackets: the top must be added before dividing.`))
  ] };

  L["g-percent"] = { parts: [
    P("Y lluosydd", "The multiplier",
      T(R`Mae canran yn golygu "allan o $100$". Mae $35\%$ yn $\dfrac{35}{100} = 0.35$. Y degolyn hwn yw'r **lluosydd**: mae $35\%$ o unrhyw swm yn $0.35 \times$ y swm.`, R`Percent means "out of $100$". $35\%$ is $\dfrac{35}{100} = 0.35$. This decimal is the **multiplier**: $35\%$ of any amount is $0.35 \times$ the amount.`,
        { key: K(["Lluosydd", "Multiplier", "Y rhif rydych chi'n lluosi ag e i newid swm", "The number you multiply by to change an amount"], ["Canran wrthdro", "Reverse percentage", "Darganfod y gwerth gwreiddiol cyn y newid", "Finding the original value before the change"]) }),
      T(R`I **gynyddu** o $12\%$, mae gennych chi'r $100\%$ gwreiddiol a $12\%$ arall: $112\% = 1.12$. I **leihau** o $7\%$, mae $93\%$ ar ôl: $0.93$. Un lluosiad yn lle dau gam.`, R`To **increase** by $12\%$, you have the original $100\%$ plus another $12\%$: $112\% = 1.12$. To **decrease** by $7\%$, $93\%$ is left: $0.93$. One multiplication instead of two steps.`),
      EX(R`Mae ffôn yn costio £$240$. Mae'r pris yn codi $15\%$. Beth yw'r pris newydd?`, R`A phone costs £$240$. The price rises by $15\%$. What is the new price?`,
        [R`Lluosydd: $100\% + 15\% = 115\% = 1.15$`, R`$240 \times 1.15 = 276$`, R`Pris newydd: £$276$`],
        [R`Multiplier: $100\% + 15\% = 115\% = 1.15$`, R`$240 \times 1.15 = 276$`, R`New price: £$276$`]),
      MC(R`Pa luosydd sy'n cynyddu swm o $4\%$?`, R`Which multiplier increases an amount by $4\%$?`, [[R`$1.04$`, R`$1.04$`], [R`$1.4$`, R`$1.4$`], [R`$0.04$`, R`$0.04$`]],
        R`$104\% = 1.04$. Mae $1.4$ yn gynnydd o $40\%$.`, R`$104\% = 1.04$. $1.4$ is a $40\%$ increase.`)),
    P("Newid canrannol a chanrannau gwrthdro", "Percentage change and reverse percentages",
      T(R`**Newid canrannol** $= \dfrac{\text{newid}}{\text{gwreiddiol}} \times 100$. Mae'r gwreiddiol bob amser ar y gwaelod: os yw rhywbeth yn codi o £$40$ i £$50$, y newid yw $10$ allan o $40$, sef $25\%$.`, R`**Percentage change** $= \dfrac{\text{change}}{\text{original}} \times 100$. The original always goes on the bottom: if something goes up from £$40$ to £$50$, the change is $10$ out of $40$, which is $25\%$.`),
      T(R`**Canran wrthdro:** rydych chi'n gwybod y pris **ar ôl** y newid. Gan fod gwreiddiol $\times$ lluosydd $=$ newydd, mae gwreiddiol $=$ newydd $\div$ lluosydd. Camgymeriad cyffredin yw cymryd y ganran o'r pris newydd.`, R`**Reverse percentage:** you know the price **after** the change. Since original $\times$ multiplier $=$ new, original $=$ new $\div$ multiplier. A common mistake is to take the percentage of the new price.`),
      EX(R`Mewn sêl o $25\%$ i ffwrdd, mae pâr o esgidiau yn costio £$63$. Beth oedd y pris gwreiddiol?`, R`In a $25\%$ off sale, a pair of shoes costs £$63$. What was the original price?`,
        [R`Lluosydd: $100\% - 25\% = 0.75$`, R`Gwreiddiol $\times 0.75 = 63$`, R`$63 \div 0.75 = 84$, felly £$84$`, R`Gwirio: $84 \times 0.75 = 63$ ✓`],
        [R`Multiplier: $100\% - 25\% = 0.75$`, R`Original $\times 0.75 = 63$`, R`$63 \div 0.75 = 84$, so £$84$`, R`Check: $84 \times 0.75 = 63$ ✓`]),
      T(R`**Newid ailadroddus:** ar gyfer cynnydd o $5\%$ bob blwyddyn am $3$ blynedd, lluoswch â $1.05$ dair gwaith: $\times 1.05^3$. Mae pob blwyddyn yn dechrau o werth newydd y flwyddyn cynt.`, R`**Repeated change:** for a $5\%$ increase every year for $3$ years, multiply by $1.05$ three times: $\times 1.05^3$. Each year starts from the previous year's new value.`),
      MC(R`Ar ôl gostyngiad o $10\%$, mae beic yn £$270$. Beth oedd y pris gwreiddiol?`, R`After a $10\%$ reduction, a bike is £$270$. What was the original price?`, [[R`£$300$`, R`£$300$`], [R`£$297$`, R`£$297$`], [R`£$243$`, R`£$243$`]],
        R`$270 \div 0.9 = 300$. Mae £$297$ yn dod o adio $10\%$ o £$270$, sy'n anghywir.`, R`$270 \div 0.9 = 300$. £$297$ comes from adding $10\%$ of £$270$, which is wrong.`))
  ] };

  L["g-ratio"] = { parts: [
    P("Rhannu mewn cymhareb", "Sharing in a ratio",
      T(R`Mae cymhareb yn cymharu meintiau. Mae $5 : 3$ yn golygu bod $5$ rhan am bob $3$ rhan, felly $8$ rhan i gyd. I rannu swm: (1) adiwch y rhannau, (2) rhannwch y swm i gael un rhan, (3) lluoswch.`, R`A ratio compares amounts. $5 : 3$ means $5$ parts for every $3$ parts, so $8$ parts in total. To share an amount: (1) add the parts, (2) divide the amount to get one part, (3) multiply.`,
        { key: K(["Cymhareb", "Ratio", "Cymhariaeth rhwng meintiau, e.e. $5 : 3$", "A comparison between amounts, e.g. $5 : 3$"], ["Cyfrannedd union", "Direct proportion", "Mae'r ddau'n cynyddu ar yr un gyfradd", "Both increase at the same rate"], ["Cyfrannedd wrthdro", "Inverse proportion", "Mae un yn cynyddu wrth i'r llall leihau", "One increases as the other decreases"]) }),
      EX(R`Mae Alys a Bryn yn rhannu £$150$ yn y gymhareb $2 : 3$. Faint mae pob un yn ei gael?`, R`Alys and Bryn share £$150$ in the ratio $2 : 3$. How much does each get?`,
        [R`$2 + 3 = 5$ rhan`, R`$1$ rhan $= 150 \div 5 = £30$`, R`Alys: $2 \times 30 = £60$; Bryn: $3 \times 30 = £90$`, R`Gwirio: $60 + 90 = 150$ ✓`],
        [R`$2 + 3 = 5$ parts`, R`$1$ part $= 150 \div 5 = £30$`, R`Alys: $2 \times 30 = £60$; Bryn: $3 \times 30 = £90$`, R`Check: $60 + 90 = 150$ ✓`]),
      T(R`Weithiau mae'r cwestiwn yn rhoi **un rhan** yn lle'r cyfanswm: "mae gan Bryn £$90$". Yna $3$ rhan $= £90$, felly $1$ rhan $= £30$. Darllenwch yn ofalus: ai'r cyfanswm, neu un person, neu'r gwahaniaeth?`, R`Sometimes the question gives **one share** instead of the total: "Bryn has £$90$". Then $3$ parts $= £90$, so $1$ part $= £30$. Read carefully: is it the total, one person, or the difference?`),
      MC(R`Mae sudd a dŵr yn cael eu cymysgu yn y gymhareb $1 : 4$. Faint o sudd sydd mewn $750$ ml o ddiod?`, R`Juice and water are mixed in the ratio $1 : 4$. How much juice is in $750$ ml of drink?`, [[R`$150$ ml`, R`$150$ ml`], [R`$187.5$ ml`, R`$187.5$ ml`], [R`$600$ ml`, R`$600$ ml`]],
        R`$1 + 4 = 5$ rhan; $750 \div 5 = 150$ ml i bob rhan; sudd yw $1$ rhan.`, R`$1 + 4 = 5$ parts; $750 \div 5 = 150$ ml per part; juice is $1$ part.`)),
    P("Cyfrannedd", "Proportion",
      T(R`**Cyfrannedd union:** os yw $4$ person angen $300$ g, mae $1$ person angen $75$ g, felly mae $10$ person angen $750$ g. Dyma'r **dull unedol**: darganfyddwch werth $1$, yna lluoswch.`, R`**Direct proportion:** if $4$ people need $300$ g, $1$ person needs $75$ g, so $10$ people need $750$ g. This is the **unitary method**: find the value of $1$, then multiply.`),
      T(R`**Cyfrannedd wrthdro:** mwy o weithwyr, llai o amser. Mae cyfanswm y gwaith yn aros yr un fath: $6$ gweithiwr $\times 15$ diwrnod $= 90$ diwrnod gwaith. Gyda $9$ gweithiwr: $90 \div 9 = 10$ diwrnod.`, R`**Inverse proportion:** more workers, less time. The total work stays the same: $6$ workers $\times 15$ days $= 90$ worker-days. With $9$ workers: $90 \div 9 = 10$ days.`),
      EX(R`Mae $5$ pwmp yn gwagio tanc mewn $12$ awr. Pa mor hir byddai $3$ phwmp yn ei gymryd?`, R`$5$ pumps empty a tank in $12$ hours. How long would $3$ pumps take?`,
        [R`Llai o bympiau, mwy o amser: cyfrannedd wrthdro`, R`Cyfanswm $= 5 \times 12 = 60$ awr pwmp`, R`$60 \div 3 = 20$ awr`],
        [R`Fewer pumps, more time: inverse proportion`, R`Total $= 5 \times 12 = 60$ pump-hours`, R`$60 \div 3 = 20$ hours`]),
      MC(R`Mae $3$ llyfr nodiadau yn costio £$4.50$. Faint mae $7$ yn ei gostio?`, R`$3$ notebooks cost £$4.50$. How much do $7$ cost?`, [[R`£$10.50$`, R`£$10.50$`], [R`£$1.93$`, R`£$1.93$`], [R`£$31.50$`, R`£$31.50$`]],
        R`$1$ llyfr $= 4.50 \div 3 = £1.50$; $7 \times 1.50 = £10.50$.`, R`$1$ notebook $= 4.50 \div 3 = £1.50$; $7 \times 1.50 = £10.50$.`))
  ] };

  L["g-wages"] = { parts: [
    P("Ennill arian", "Earning money",
      T(R`Mae rhai swyddi'n talu **cyflog yr awr**: cyflog $=$ oriau $\times$ cyfradd. Mae eraill yn talu **cyflog blynyddol**, wedi'i rannu'n daliadau misol ($\div 12$) neu wythnosol ($\div 52$).`, R`Some jobs pay an **hourly rate**: pay $=$ hours $\times$ rate. Others pay an **annual salary**, split into monthly ($\div 12$) or weekly ($\div 52$) payments.`,
        { key: K(["Cyflog crynswth", "Gross pay", "Cyflog cyn didyniadau", "Pay before deductions"], ["Cyflog clir", "Net pay (take-home pay)", "Cyflog ar ôl treth a didyniadau eraill", "Pay after tax and other deductions"], ["Lwfans personol", "Personal allowance", "Yr incwm sy'n rhydd o dreth", "The income that is tax-free"], ["Goramser", "Overtime", "Oriau ychwanegol, yn aml ar gyfradd uwch", "Extra hours, often at a higher rate"]) }),
      T(R`**Goramser:** mae "amser a hanner" yn golygu $1.5 \times$ y gyfradd arferol, ac mae "amser dwbl" yn $2 \times$. Gweithiwch allan y gyfradd goramser yn gyntaf, yna lluoswch â'r oriau goramser.`, R`**Overtime:** "time and a half" means $1.5 \times$ the normal rate, and "double time" is $2 \times$. Work out the overtime rate first, then multiply by the overtime hours.`),
      EX(R`Mae Lowri yn ennill £$12$ yr awr am $35$ awr, ac amser a hanner am unrhyw oriau dros $35$. Un wythnos mae hi'n gweithio $41$ awr. Beth yw ei chyflog?`, R`Lowri earns £$12$ per hour for $35$ hours, and time and a half for any hours over $35$. One week she works $41$ hours. What is her pay?`,
        [R`Arferol: $35 \times 12 = £420$`, R`Goramser: $41 - 35 = 6$ awr ar $1.5 \times 12 = £18$`, R`$6 \times 18 = £108$`, R`Cyfanswm: $420 + 108 = £528$`],
        [R`Normal: $35 \times 12 = £420$`, R`Overtime: $41 - 35 = 6$ hours at $1.5 \times 12 = £18$`, R`$6 \times 18 = £108$`, R`Total: $420 + 108 = £528$`]),
      MC(R`Mae swydd yn talu £$31\,200$ y flwyddyn. Faint yw hynny bob wythnos?`, R`A job pays £$31\,200$ a year. How much is that per week?`, [[R`£$600$`, R`£$600$`], [R`£$2600$`, R`£$2600$`], [R`£$312$`, R`£$312$`]],
        R`$31\,200 \div 52 = 600$. Mae £$2600$ yn fisol ($\div 12$).`, R`$31\,200 \div 52 = 600$. £$2600$ is monthly ($\div 12$).`)),
    P("Treth incwm a chyllidebu", "Income tax and budgeting",
      T(R`Mae treth incwm yn cael ei thalu mewn **bandiau**. Does dim treth ar y lwfans personol. Mae'r **gyfradd sylfaenol** ar yr incwm yn y band nesaf, a'r **gyfradd uwch** ar yr incwm uwchben hynny yn unig. Peidiwch byth â chodi'r gyfradd uwch ar yr incwm i gyd.`, R`Income tax is paid in **bands**. There is no tax on the personal allowance. The **basic rate** is on the income in the next band, and the **higher rate** only on income above that. Never charge the higher rate on all of the income.`),
      EX(R`Lwfans personol £$12\,570$; $20\%$ hyd at £$50\,270$; $40\%$ uwchben hynny. Faint o dreth mae rhywun yn ei dalu ar £$55\,000$?`, R`Personal allowance £$12\,570$; $20\%$ up to £$50\,270$; $40\%$ above that. How much tax does someone pay on £$55\,000$?`,
        [R`Band sylfaenol: $50\,270 - 12\,570 = 37\,700$; $\times 0.2 = £7540$`, R`Band uwch: $55\,000 - 50\,270 = 4730$; $\times 0.4 = £1892$`, R`Cyfanswm: $7540 + 1892 = £9432$`],
        [R`Basic band: $50\,270 - 12\,570 = 37\,700$; $\times 0.2 = £7540$`, R`Higher band: $55\,000 - 50\,270 = 4730$; $\times 0.4 = £1892$`, R`Total: $7540 + 1892 = £9432$`]),
      T(R`**Cyllideb:** rhestrwch yr incwm a'r gwariant dros yr un cyfnod (y mis i gyd, neu'r wythnos i gyd). Os yw'r gwariant yn fwy na'r incwm, mae'r gyllideb mewn dyled ac mae angen torri costau.`, R`**Budget:** list income and spending over the same period (all monthly, or all weekly). If spending is more than income, the budget is in deficit and costs need cutting.`),
      MC(R`Lwfans personol £$12\,570$, yna $20\%$. Faint o dreth sydd ar incwm o £$12\,000$?`, R`Personal allowance £$12\,570$, then $20\%$. How much tax is there on an income of £$12\,000$?`, [[R`£$0$`, R`£$0$`], [R`£$2400$`, R`£$2400$`], [R`£$114$`, R`£$114$`]],
        R`Mae £$12\,000$ yn llai na'r lwfans personol, felly does dim treth.`, R`£$12\,000$ is less than the personal allowance, so there is no tax.`))
  ] };

  L["g-interest"] = { parts: [
    P("Llog syml a llog cyfansawdd", "Simple and compound interest",
      T(R`Mae banc yn talu **llog** i chi am gadw arian yno. Gyda **llog syml**, rydych chi'n cael yr un swm bob blwyddyn, wedi'i gyfrifo ar y swm gwreiddiol yn unig.`, R`A bank pays you **interest** for keeping money there. With **simple interest**, you get the same amount every year, worked out on the original amount only.`,
        { key: K(["Prif swm", "Principal", "Y swm gwreiddiol sy'n cael ei fuddsoddi neu ei fenthyg", "The original amount invested or borrowed"], ["Llog cyfansawdd", "Compound interest", "Llog ar y prif swm a'r llog blaenorol", "Interest on the principal and on previous interest"], ["Dibrisiant", "Depreciation", "Gwerth yn gostwng dros amser", "Value falling over time"], ["CCB / AER", "AER", "Cyfradd Cyfwerth Blynyddol: y llog go iawn dros flwyddyn", "Annual Equivalent Rate: the true interest over a year"], ["CYC / APR", "APR", "Cyfradd Ganrannol Flynyddol: cost go iawn benthyciad", "Annual Percentage Rate: the true cost of a loan"]) }),
      T(R`Gyda **llog cyfansawdd**, mae'r llog yn cael ei ychwanegu at y cyfrif, felly mae llog y flwyddyn nesaf ar swm mwy. Defnyddiwch y lluosydd: $P \times \left(1 + \dfrac{r}{100}\right)^n$.`, R`With **compound interest**, the interest is added to the account, so next year's interest is on a bigger amount. Use the multiplier: $P \times \left(1 + \dfrac{r}{100}\right)^n$.`),
      EX(R`Cymharwch £$1000$ ar $5\%$ y flwyddyn am $3$ blynedd: llog syml a llog cyfansawdd.`, R`Compare £$1000$ at $5\%$ per year for $3$ years: simple and compound interest.`,
        [R`Syml: $0.05 \times 1000 = £50$ y flwyddyn; $3 \times 50 = £150$; cyfanswm £$1150$`, R`Cyfansawdd: $1000 \times 1.05^3 = £1157.63$`, R`Mae cyfansawdd yn rhoi £$7.63$ yn fwy, oherwydd llog ar y llog.`],
        [R`Simple: $0.05 \times 1000 = £50$ a year; $3 \times 50 = £150$; total £$1150$`, R`Compound: $1000 \times 1.05^3 = £1157.63$`, R`Compound gives £$7.63$ more, because of interest on the interest.`]),
      MC(R`Pa gyfrifiad sy'n rhoi gwerth £$800$ ar ôl $4$ blynedd ar log cyfansawdd o $3\%$?`, R`Which calculation gives the value of £$800$ after $4$ years at $3\%$ compound interest?`, [[R`$800 \times 1.03^4$`, R`$800 \times 1.03^4$`], [R`$800 \times 1.12$`, R`$800 \times 1.12$`], [R`$800 \times 0.03 \times 4$`, R`$800 \times 0.03 \times 4$`]],
        R`Mae $800 \times 1.12$ yn llog syml ($4 \times 3\% = 12\%$); mae $800 \times 0.03 \times 4$ yn rhoi'r llog syml yn unig.`, R`$800 \times 1.12$ is simple interest ($4 \times 3\% = 12\%$); $800 \times 0.03 \times 4$ gives only the simple interest.`)),
    P("Dibrisiant, CCB a benthyciadau", "Depreciation, AER and loans",
      T(R`Mae **dibrisiant** fel llog cyfansawdd am yn ôl: mae'r gwerth yn gostwng canran o'r gwerth **presennol** bob blwyddyn. Ar gyfer $15\%$ y flwyddyn, y lluosydd yw $0.85$.`, R`**Depreciation** is like compound interest backwards: the value falls by a percentage of the **current** value each year. For $15\%$ a year, the multiplier is $0.85$.`),
      EX(R`Mae gliniadur yn costio £$900$ ac yn colli $20\%$ o'i werth bob blwyddyn. Beth yw ei werth ar ôl $3$ blynedd?`, R`A laptop costs £$900$ and loses $20\%$ of its value every year. What is it worth after $3$ years?`,
        [R`Lluosydd: $0.8$`, R`$900 \times 0.8^3 = 900 \times 0.512 = 460.80$`, R`£$460.80$ (nid £$360$: dydy e ddim yn colli $60\%$)`],
        [R`Multiplier: $0.8$`, R`$900 \times 0.8^3 = 900 \times 0.512 = 460.80$`, R`£$460.80$ (not £$360$: it doesn't lose $60\%$)`]),
      T(R`I gymharu cyfrifon, defnyddiwch y **CCB (AER)**. Os yw llog yn cael ei dalu'n fisol, cyfrifwch $(\text{lluosydd misol})^{12}$ i gael y twf dros flwyddyn. Ar gyfer benthyciad, cyfanswm y llog $=$ cyfanswm yr ad-daliadau $-$ y swm a fenthycwyd.`, R`To compare accounts, use the **AER**. If interest is paid monthly, work out $(\text{monthly multiplier})^{12}$ to get the growth over a year. For a loan, total interest $=$ total repayments $-$ amount borrowed.`),
      MC(R`Mae car yn werth £$10\,000$ ac yn dibrisio $10\%$ y flwyddyn. Beth yw ei werth ar ôl $2$ flynedd?`, R`A car is worth £$10\,000$ and depreciates by $10\%$ a year. What is it worth after $2$ years?`, [[R`£$8100$`, R`£$8100$`], [R`£$8000$`, R`£$8000$`], [R`£$12\,100$`, R`£$12\,100$`]],
        R`$10\,000 \times 0.9^2 = 8100$. Mae £$8000$ yn tynnu $20\%$ o'r gwerth gwreiddiol, sy'n anghywir.`, R`$10\,000 \times 0.9^2 = 8100$. £$8000$ takes $20\%$ off the original value, which is wrong.`))
  ] };

  L["g-buying"] = { parts: [
    P("TAW a gostyngiadau", "VAT and discounts",
      T(R`**TAW** (Treth ar Werth) yw treth ar bethau rydyn ni'n eu prynu. Ar $20\%$, pris gyda TAW $=$ pris heb TAW $\times 1.2$. I fynd am yn ôl, rhannwch â $1.2$: dyma ganran wrthdro.`, R`**VAT** (Value Added Tax) is a tax on things we buy. At $20\%$, price with VAT $=$ price without VAT $\times 1.2$. To go backwards, divide by $1.2$: this is a reverse percentage.`,
        { key: K(["TAW", "VAT", "Treth ar Werth, fel arfer $20\%$", "Value Added Tax, usually $20\%$"], ["Pris cost", "Cost price", "Faint mae'r siop yn ei dalu", "What the shop pays"], ["Pris gwerthu", "Selling price", "Faint mae'r cwsmer yn ei dalu", "What the customer pays"], ["Elw", "Profit", "Pris gwerthu $-$ pris cost", "Selling price $-$ cost price"]) }),
      T(R`**Dau ostyngiad yn olynol:** mae'r ail ostyngiad ar y pris sydd **eisoes** wedi'i leihau. Lluoswch y lluosyddion: $20\%$ ac yna $10\%$ i ffwrdd $= 0.8 \times 0.9 = 0.72$, sef $28\%$ i ffwrdd i gyd.`, R`**Two discounts in a row:** the second discount is on the price that is **already** reduced. Multiply the multipliers: $20\%$ then $10\%$ off $= 0.8 \times 0.9 = 0.72$, which is $28\%$ off altogether.`),
      EX(R`Mae teledu yn £$350$ heb TAW. Beth yw'r pris gyda TAW ar $20\%$?`, R`A TV is £$350$ without VAT. What is the price with VAT at $20\%$?`,
        [R`$350 \times 1.2 = 420$`, R`£$420$`],
        [R`$350 \times 1.2 = 420$`, R`£$420$`]),
      MC(R`Mae pris gyda TAW ar $20\%$ yn £$150$. Beth yw'r pris heb TAW?`, R`A price with VAT at $20\%$ is £$150$. What is the price without VAT?`, [[R`£$125$`, R`£$125$`], [R`£$120$`, R`£$120$`], [R`£$130$`, R`£$130$`]],
        R`$150 \div 1.2 = 125$. Mae £$120$ yn tynnu $20\%$ o £$150$, sy'n anghywir.`, R`$150 \div 1.2 = 125$. £$120$ takes $20\%$ off £$150$, which is wrong.`)),
    P("Elw, colled a phryniant gorau", "Profit, loss and best buys",
      T(R`**Canran elw** $= \dfrac{\text{elw}}{\text{pris cost}} \times 100$, a **canran colled** $= \dfrac{\text{colled}}{\text{pris cost}} \times 100$. Mae'r pris cost ar y gwaelod oherwydd dyna'r gwerth gwreiddiol.`, R`**Percentage profit** $= \dfrac{\text{profit}}{\text{cost price}} \times 100$, and **percentage loss** $= \dfrac{\text{loss}}{\text{cost price}} \times 100$. The cost price is on the bottom because it is the original value.`),
      EX(R`Mae caffi yn gwneud cacen am £$2.40$ ac yn ei gwerthu am £$3.60$. Beth yw'r ganran elw?`, R`A café makes a cake for £$2.40$ and sells it for £$3.60$. What is the percentage profit?`,
        [R`Elw $= 3.60 - 2.40 = £1.20$`, R`$\dfrac{1.20}{2.40} \times 100 = 50\%$`],
        [R`Profit $= 3.60 - 2.40 = £1.20$`, R`$\dfrac{1.20}{2.40} \times 100 = 50\%$`]),
      T(R`**Pryniant gorau:** darganfyddwch y gost am **un uned** ar gyfer pob opsiwn (am bob eitem, am bob $100$ g, am bob litr), neu faint rydych chi'n ei gael am £$1$. Yna cymharwch. Ysgrifennwch eich casgliad mewn geiriau.`, R`**Best buy:** find the cost of **one unit** for each option (per item, per $100$ g, per litre), or how much you get for £$1$. Then compare. Write your conclusion in words.`),
      MC(R`Pa un sy'n well gwerth: $2$ litr am £$1.70$ neu $3$ litr am £$2.40$?`, R`Which is better value: $2$ litres for £$1.70$ or $3$ litres for £$2.40$?`, [[R`$3$ litr am £$2.40$`, R`$3$ litres for £$2.40$`], [R`$2$ litr am £$1.70$`, R`$2$ litres for £$1.70$`], [R`Yr un gwerth`, R`The same value`]],
        R`$1.70 \div 2 = 85$c y litr; $2.40 \div 3 = 80$c y litr.`, R`$1.70 \div 2 = 85$p per litre; $2.40 \div 3 = 80$p per litre.`))
  ] };

  L["g-exchange"] = { parts: [
    P("Newid arian", "Changing money",
      T(R`Mae **cyfradd gyfnewid** yn dweud faint o arian tramor rydych chi'n ei gael am £$1$. Os yw £$1 =$ €$1.16$: punnoedd i ewros, **lluoswch** â $1.16$; ewros i bunnoedd, **rhannwch** â $1.16$.`, R`An **exchange rate** tells you how much foreign money you get for £$1$. If £$1 =$ €$1.16$: pounds to euros, **multiply** by $1.16$; euros to pounds, **divide** by $1.16$.`,
        { key: K(["Cyfradd gyfnewid", "Exchange rate", "Faint o arian tramor am £$1$", "How much foreign money for £$1$"], ["Comisiwn", "Commission", "Ffi am newid arian, yn aml canran", "A fee for changing money, often a percentage"], ["Parth amser", "Time zone", "Rhanbarth gyda'r un amser lleol", "A region with the same local time"]) }),
      T(R`**Gwiriad synnwyr:** gan fod £$1$ yn werth mwy nag €$1$, dylai swm mewn ewros fod yn rhif mwy na'r un swm mewn punnoedd. Os ydych chi'n cael rhif llai, rydych chi wedi lluosi yn lle rhannu (neu i'r gwrthwyneb).`, R`**Sense check:** because £$1$ is worth more than €$1$, an amount in euros should be a bigger number than the same amount in pounds. If you get a smaller number, you've multiplied instead of divided (or the other way round).`),
      EX(R`£$1 =$ €$1.16$. Mae gwesty yn costio €$290$. Faint yw hynny mewn punnoedd?`, R`£$1 =$ €$1.16$. A hotel costs €$290$. How much is that in pounds?`,
        [R`Ewros i bunnoedd: rhannu`, R`$290 \div 1.16 = 250$`, R`£$250$ (llai na $290$, sy'n gwneud synnwyr)`],
        [R`Euros to pounds: divide`, R`$290 \div 1.16 = 250$`, R`£$250$ (smaller than $290$, which makes sense)`]),
      MC(R`£$1 = 1.25\text{ USD}$. Faint o ddoleri yw £$80$?`, R`£$1 = 1.25\text{ USD}$. How many dollars is £$80$?`, [[R`$100\text{ USD}$`, R`$100\text{ USD}$`], [R`$64\text{ USD}$`, R`$64\text{ USD}$`], [R`$81.25\text{ USD}$`, R`$81.25\text{ USD}$`]],
        R`Punnoedd i ddoleri: $80 \times 1.25 = 100$.`, R`Pounds to dollars: $80 \times 1.25 = 100$.`)),
    P("Comisiwn a pharthau amser", "Commission and time zones",
      T(R`Mae llawer o swyddfeydd cyfnewid yn codi **comisiwn**. Tynnwch y comisiwn o'r punnoedd yn gyntaf, yna newidiwch y gweddill. Am $3\%$ o gomisiwn ar £$400$: $400 \times 0.97 = £388$ i'w newid.`, R`Many bureaux de change charge **commission**. Take the commission off the pounds first, then change the rest. For $3\%$ commission on £$400$: $400 \times 0.97 = £388$ to change.`),
      T(R`**Parthau amser:** gweithiwch allan yr amser cyrraedd yn amser y wlad gadael, yna addaswch. Os yw'r wlad arall **y tu ôl**, tynnwch oriau; os yw **o flaen**, adiwch oriau.`, R`**Time zones:** work out the arrival time in the departure country's time, then adjust. If the other country is **behind**, subtract hours; if it is **ahead**, add hours.`),
      EX(R`Mae awyren yn gadael Caerdydd am $22{:}15$ ac mae'r daith yn $4$ awr $20$ munud. Mae'r wlad sy'n cyrraedd $2$ awr **o flaen** y DU. Beth yw'r amser lleol wrth gyrraedd?`, R`A plane leaves Cardiff at $22{:}15$ and the flight takes $4$ hours $20$ minutes. The arrival country is $2$ hours **ahead** of the UK. What is the local time on arrival?`,
        [R`Amser y DU: $22{:}15 + 4$ awr $20$ munud $= 02{:}35$ (y diwrnod nesaf)`, R`O flaen: $02{:}35 + 2$ awr $= 04{:}35$ amser lleol`],
        [R`UK time: $22{:}15 + 4$ h $20$ min $= 02{:}35$ (the next day)`, R`Ahead: $02{:}35 + 2$ h $= 04{:}35$ local time`]),
      MC(R`Mae swyddfa yn codi $2\%$ o gomisiwn, yna £$1 =$ €$1.20$. Faint o ewros am £$300$?`, R`A bureau charges $2\%$ commission, then £$1 =$ €$1.20$. How many euros for £$300$?`, [[R`€$352.80$`, R`€$352.80$`], [R`€$360$`, R`€$360$`], [R`€$294$`, R`€$294$`]],
        R`$300 \times 0.98 = 294$; $294 \times 1.2 = 352.80$.`, R`$300 \times 0.98 = 294$; $294 \times 1.2 = 352.80$.`))
  ] };

  L["g-info"] = { parts: [
    P("Amserlenni ac amserlennu", "Timetables and scheduling",
      T(R`Mewn amserlen, mae pob **colofn** fel arfer yn un daith a phob **rhes** yn un stop. I ddarganfod amser taith, cyfrifwch i fyny: o $10{:}48$ i $11{:}00$ yw $12$ munud, yna ymlaen i $11{:}23$ yw $23$ munud arall: $35$ munud.`, R`In a timetable, each **column** is usually one journey and each **row** is one stop. To find a journey time, count up: from $10{:}48$ to $11{:}00$ is $12$ minutes, then on to $11{:}23$ is another $23$ minutes: $35$ minutes.`,
        { key: K(["Amserlen", "Timetable", "Tabl o amseroedd teithiau", "A table of journey times"], ["Tabl dwy ffordd", "Two-way table", "Tabl sy'n dosbarthu data mewn dwy ffordd", "A table that sorts data in two ways"], ["Diagram Venn", "Venn diagram", "Cylchoedd sy'n gorgyffwrdd i ddangos grwpiau", "Overlapping circles showing groups"]) }),
      T(R`Peidiwch â defnyddio'r gyfrifiannell i dynnu amseroedd: mae $11{:}23 - 10{:}48$ ar gyfrifiannell yn rhoi $0.75$, sy'n ddiystyr, oherwydd mae $60$ munud mewn awr, nid $100$.`, R`Don't use the calculator to subtract times: $11{:}23 - 10{:}48$ on a calculator gives $0.75$, which is meaningless, because there are $60$ minutes in an hour, not $100$.`),
      EX(R`Mae angen i Siôn gyrraedd y gwaith erbyn $09{:}00$. Mae'r daith gerdded i'r orsaf yn $12$ munud ac mae'r trên yn cymryd $38$ munud. Mae angen $5$ munud o'r orsaf i'r swyddfa. Beth yw'r amser hwyraf y gall adael y tŷ?`, R`Siôn needs to be at work by $09{:}00$. The walk to the station takes $12$ minutes and the train takes $38$ minutes. He needs $5$ minutes from the station to the office. What is the latest time he can leave home?`,
        [R`Cyfanswm: $12 + 38 + 5 = 55$ munud`, R`Cyfrif yn ôl o $09{:}00$: $55$ munud yn gynharach $= 08{:}05$`],
        [R`Total: $12 + 38 + 5 = 55$ minutes`, R`Count back from $09{:}00$: $55$ minutes earlier $= 08{:}05$`]),
      MC(R`Mae trên yn gadael am $14{:}52$ ac yn cyrraedd am $16{:}17$. Pa mor hir yw'r daith?`, R`A train leaves at $14{:}52$ and arrives at $16{:}17$. How long is the journey?`, [[R`$1$ awr $25$ munud`, R`$1$ hour $25$ minutes`], [R`$1$ awr $65$ munud`, R`$1$ hour $65$ minutes`], [R`$2$ awr $35$ munud`, R`$2$ hours $35$ minutes`]],
        R`$14{:}52 \to 15{:}00$ yw $8$ munud, $15{:}00 \to 16{:}17$ yw $1$ awr $17$ munud: $1$ awr $25$ munud.`, R`$14{:}52 \to 15{:}00$ is $8$ minutes, $15{:}00 \to 16{:}17$ is $1$ h $17$ min: $1$ h $25$ min.`)),
    P("Tablau dwy ffordd a diagramau Venn", "Two-way tables and Venn diagrams",
      T(R`Mewn **tabl dwy ffordd**, mae pob rhes a phob colofn yn adio i'w chyfanswm, ac mae'r cyfansymiau'n adio i'r cyfanswm mawr. Llenwch y bylchau un ar y tro drwy dynnu.`, R`In a **two-way table**, each row and each column adds up to its total, and the totals add up to the grand total. Fill the gaps one at a time by subtracting.`),
      T(R`Mewn **diagram Venn**, rhowch y rhif ar gyfer "y ddau" yn y canol yn gyntaf. Yna "A yn unig" $=$ cyfanswm A $-$ y ddau. Mae'r rhif y tu allan i'r cylchoedd ar gyfer "dim un".`, R`In a **Venn diagram**, put the number for "both" in the middle first. Then "A only" $=$ total A $-$ both. The number outside the circles is for "neither".`),
      EX(R`Mae $40$ person mewn arolwg. Mae $25$ yn hoffi te, $22$ yn hoffi coffi ac $11$ yn hoffi'r ddau. Faint sy'n hoffi coffi yn unig, a faint sy'n hoffi dim un?`, R`$40$ people are surveyed. $25$ like tea, $22$ like coffee and $11$ like both. How many like coffee only, and how many like neither?`,
        [R`Y ddau: $11$`, R`Te yn unig: $25 - 11 = 14$; coffi yn unig: $22 - 11 = 11$`, R`O leiaf un: $14 + 11 + 11 = 36$`, R`Dim un: $40 - 36 = 4$`],
        [R`Both: $11$`, R`Tea only: $25 - 11 = 14$; coffee only: $22 - 11 = 11$`, R`At least one: $14 + 11 + 11 = 36$`, R`Neither: $40 - 36 = 4$`]),
      MC(R`Mae $50$ disgybl: $28$ yn cymryd Ffrangeg, $20$ yn cymryd Sbaeneg, $6$ yn cymryd y ddau. Faint sy'n cymryd Ffrangeg yn unig?`, R`There are $50$ pupils: $28$ take French, $20$ take Spanish, $6$ take both. How many take French only?`, [[R`$22$`, R`$22$`], [R`$28$`, R`$28$`], [R`$8$`, R`$8$`]],
        R`$28 - 6 = 22$: rhaid tynnu'r rhai sy'n cymryd y ddau.`, R`$28 - 6 = 22$: you must take away those who take both.`))
  ] };

  L["g-realgraphs"] = { parts: [
    P("Graffiau trosi a graffiau cost", "Conversion and cost graphs",
      T(R`Mae **graff trosi** yn newid o un uned i'r llall, er enghraifft milltiroedd i gilometrau. Mae'n llinell syth drwy'r tarddbwynt, oherwydd mae $0$ milltir $= 0$ km.`, R`A **conversion graph** changes from one unit to another, for example miles to kilometres. It is a straight line through the origin, because $0$ miles $= 0$ km.`,
        { key: K(["Graddiant", "Gradient", "Pa mor serth yw llinell: newid fertigol $\\div$ newid llorweddol", "How steep a line is: vertical change $\\div$ horizontal change"], ["Rhyngdoriad", "Intercept", "Lle mae'r llinell yn croesi'r echelin fertigol", "Where the line crosses the vertical axis"], ["Llonydd", "Stationary", "Ddim yn symud", "Not moving"]) },
        ),
      { r: [R`Mae'r graff yn dangos taliad galw allan plymwr o £$45$ ac yna £$30$ yr awr: $C = 30h + 45$. Y **rhyngdoriad** ($45$) yw'r taliad sefydlog a'r **graddiant** ($30$) yw'r gost am bob awr ychwanegol.`, R`The graph shows a plumber's call-out charge of £$45$ then £$30$ per hour: $C = 30h + 45$. The **intercept** ($45$) is the fixed charge and the **gradient** ($30$) is the cost for each extra hour.`],
        g: { x: [0, 5], y: [0, 200], xt: 1, yt: 50, fns: [{ f: (h) => 30 * h + 45 }], pts: [[0, 45, "45", 0], [3, 135, "(3, 135)", 0]], txt: [[4.9, 10, "h", 3, "end"], [0.15, 190, "C", 3, "start"]], cap: [R`$C = 30h + 45$: £$45$ ar $h = 0$, yna £$30$ am bob awr.`, R`$C = 30h + 45$: £$45$ at $h = 0$, then £$30$ for each hour.`] } },
      EX(R`Mae $8$ km yn $5$ milltir. Newidiwch $72$ km yn filltiroedd.`, R`$8$ km is $5$ miles. Change $72$ km into miles.`,
        [R`$72 \div 8 = 9$`, R`$9 \times 5 = 45$ milltir`],
        [R`$72 \div 8 = 9$`, R`$9 \times 5 = 45$ miles`]),
      MC(R`Mae tacsi yn codi £$3$ ac yna £$2$ y filltir. Pa graff sy'n dangos hyn?`, R`A taxi charges £$3$ then £$2$ per mile. Which graph shows this?`, [[R`Llinell syth, rhyngdoriad $3$, graddiant $2$`, R`A straight line, intercept $3$, gradient $2$`], [R`Llinell syth drwy'r tarddbwynt, graddiant $3$`, R`A straight line through the origin, gradient $3$`], [R`Llinell syth, rhyngdoriad $2$, graddiant $3$`, R`A straight line, intercept $2$, gradient $3$`]],
        R`Y taliad sefydlog yw'r rhyngdoriad ($3$) a'r gost y filltir yw'r graddiant ($2$).`, R`The fixed charge is the intercept ($3$) and the cost per mile is the gradient ($2$).`)),
    P("Graffiau teithio", "Travel graphs",
      T(R`Ar **graff pellter–amser**, y graddiant yw'r **buanedd**: buanedd $=$ pellter $\div$ amser. Mae llinell fwy serth yn golygu buanedd uwch, ac mae llinell lorweddol yn golygu bod y gwrthrych yn **llonydd**.`, R`On a **distance–time graph**, the gradient is the **speed**: speed $=$ distance $\div$ time. A steeper line means a higher speed, and a horizontal line means the object is **stationary**.`),
      { r: [R`Taith Eira: $30$ km yn yr awr gyntaf, yna stop am hanner awr, yna $15$ km yn ôl tuag adref mewn $1$ awr.`, R`Eira's journey: $30$ km in the first hour, then a stop for half an hour, then $15$ km back towards home in $1$ hour.`],
        g: { x: [0, 3], y: [0, 40], xt: 0.5, yt: 10, fns: [{ f: (t) => t <= 1 ? 30 * t : t <= 1.5 ? 30 : 30 - 15 * (t - 1.5), to: 2.5 }], txt: [[2.95, 2, ["amser (awr)", "time (h)"], 3, "end"], [0.05, 38, ["pellter (km)", "distance (km)"], 3, "start"], [0.35, 24, ["30 km/awr", "30 km/h"], 0, "middle"], [1.25, 33.5, ["llonydd", "stationary"], 0, "middle"]], cap: [R`Graddiant $30$: buanedd $30$ km/awr. Llinell lorweddol: llonydd. Graddiant negatif: dod yn ôl.`, R`Gradient $30$: speed $30$ km/h. Horizontal line: stationary. Negative gradient: coming back.`] } },
      T(R`**Haen Uwch:** ar graff **cyflymder–amser**, y graddiant yw'r **cyflymiad** a'r **arwynebedd o dan y graff** yw'r pellter a deithiwyd. Rhannwch yr arwynebedd yn drionglau, petryalau a thrapesiymau. Ar gromlin, mae graddiant **tangiad** yn amcangyfrif y gyfradd newid ar un pwynt.`, R`**Higher tier:** on a **velocity–time** graph, the gradient is the **acceleration** and the **area under the graph** is the distance travelled. Split the area into triangles, rectangles and trapeziums. On a curve, the gradient of a **tangent** estimates the rate of change at one point.`),
      MC(R`Mae car yn teithio $90$ km mewn $1.5$ awr. Beth yw ei fuanedd cyfartalog?`, R`A car travels $90$ km in $1.5$ hours. What is its average speed?`, [[R`$60$ km/awr`, R`$60$ km/h`], [R`$135$ km/awr`, R`$135$ km/h`], [R`$75$ km/awr`, R`$75$ km/h`]],
        R`$90 \div 1.5 = 60$ km/awr.`, R`$90 \div 1.5 = 60$ km/h.`))
  ] };
})();
