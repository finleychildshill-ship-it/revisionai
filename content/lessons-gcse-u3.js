// GCSE Maths and Numeracy, Unit 3 (calculator) lessons: measures, Pythagoras and trigonometry, statistics.
(() => {
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });
  const O = (...xs) => xs.map((x) => (Array.isArray(x) ? x : [x, x]));
  const OB = (cy, en) => cy.map((c, i) => [c, en[i]]);
  const D = (o) => Object.assign({ axes: 0, equal: 1, fixed: 1 }, o);

  L["g-units"] = { parts: [
    P("Trosi unedau", "Converting units",
      T(R`I drosi o uned **fawr** i uned **fach** (km i m), **lluoswch**: mae angen mwy o'r unedau bach. O fach i fawr, **rhannwch**. Gwiriwch fod yr ateb yn gwneud synnwyr: mae $3.5$ km yn $3500$ m, nid $0.0035$ m.`, R`To convert from a **big** unit to a **small** unit (km to m), **multiply**: you need more of the small units. From small to big, **divide**. Check the answer makes sense: $3.5$ km is $3500$ m, not $0.0035$ m.`,
        { key: [["Mesur cyfansawdd", "Compound measure", "Mesur sy'n cyfuno dau fesur, e.e. buanedd", "A measure that combines two measures, e.g. speed"], ["Dwysedd", "Density", "Màs am bob uned o gyfaint", "Mass per unit of volume"], ["Gwasgedd", "Pressure", "Grym am bob uned o arwynebedd", "Force per unit of area"]] }),
      T(R`**Unedau arwynebedd a chyfaint:** mae sgwâr $1$ m wrth $1$ m yn $100$ cm wrth $100$ cm, felly $1$ m² $= 10\,000$ cm², nid $100$. Ar gyfer cyfaint, $1$ m³ $= 100 \times 100 \times 100 = 1\,000\,000$ cm³.`, R`**Area and volume units:** a $1$ m by $1$ m square is $100$ cm by $100$ cm, so $1$ m² $= 10\,000$ cm², not $100$. For volume, $1$ m³ $= 100 \times 100 \times 100 = 1\,000\,000$ cm³.`),
      EX(R`Newidiwch $2.75$ awr yn oriau a munudau.`, R`Change $2.75$ hours into hours and minutes.`,
        [R`$2$ awr cyfan; $0.75 \times 60 = 45$ munud`, R`$2$ awr $45$ munud (nid $2$ awr $75$ munud)`],
        [R`$2$ whole hours; $0.75 \times 60 = 45$ minutes`, R`$2$ hours $45$ minutes (not $2$ hours $75$ minutes)`]),
      MC(R`Faint o cm³ sydd mewn $2.5$ litr?`, R`How many cm³ are there in $2.5$ litres?`, O(R`$2500$`, R`$250$`, R`$25\,000$`),
        R`$1$ litr $= 1000$ cm³, felly $2.5 \times 1000 = 2500$.`, R`$1$ litre $= 1000$ cm³, so $2.5 \times 1000 = 2500$.`)),
    P("Buanedd, dwysedd a gwasgedd", "Speed, density and pressure",
      T(R`Mae pob mesur cyfansawdd yn "rhywbeth am bob rhywbeth": buanedd yw pellter am bob uned o amser. Mae triongl fformiwla yn helpu: $\text{pellter} = \text{buanedd} \times \text{amser}$, ac yn yr un ffordd $\text{màs} = \text{dwysedd} \times \text{cyfaint}$.`, R`Every compound measure is "something per something": speed is distance per unit of time. A formula triangle helps: $\text{distance} = \text{speed} \times \text{time}$, and in the same way $\text{mass} = \text{density} \times \text{volume}$.`),
      EX(R`Mae trên yn teithio $162$ km ar $72$ km/awr. Pa mor hir mae'r daith yn ei gymryd?`, R`A train travels $162$ km at $72$ km/h. How long does the journey take?`,
        [R`Amser $=$ pellter $\div$ buanedd $= 162 \div 72 = 2.25$ awr`, R`$0.25 \times 60 = 15$ munud, felly $2$ awr $15$ munud`],
        [R`Time $=$ distance $\div$ speed $= 162 \div 72 = 2.25$ hours`, R`$0.25 \times 60 = 15$ minutes, so $2$ hours $15$ minutes`]),
      EX(R`Mae dwysedd copr yn $8.96$ g/cm³. Beth yw màs bloc copr $25$ cm³?`, R`The density of copper is $8.96$ g/cm³. What is the mass of a $25$ cm³ copper block?`,
        [R`Màs $=$ dwysedd $\times$ cyfaint $= 8.96 \times 25 = 224$ g`],
        [R`Mass $=$ density $\times$ volume $= 8.96 \times 25 = 224$ g`]),
      MC(R`Mae grym o $600$ N yn gweithredu ar arwynebedd o $1.5$ m². Beth yw'r gwasgedd?`, R`A force of $600$ N acts on an area of $1.5$ m². What is the pressure?`, O(R`$400$ N/m²`, R`$900$ N/m²`, R`$0.0025$ N/m²`),
        R`Gwasgedd $=$ grym $\div$ arwynebedd $= 600 \div 1.5 = 400$.`, R`Pressure $=$ force $\div$ area $= 600 \div 1.5 = 400$.`))
  ] };

  L["g-area"] = { parts: [
    P("Arwynebedd siapiau syth", "Areas of straight-sided shapes",
      T(R`Mae arwynebedd yn mesur faint o le sydd y tu mewn i siâp, mewn unedau sgwâr. Mae pob fformiwla'n dod o'r petryal: mae triongl yn hanner petryal ($\tfrac12 bh$), ac mae trapesiwm fel cymedr y ddwy ochr baralel wedi'i luosi â'r uchder.`, R`Area measures how much space is inside a shape, in square units. Every formula comes from the rectangle: a triangle is half a rectangle ($\tfrac12 bh$), and a trapezium is like the mean of the two parallel sides times the height.`,
        { key: [["Perimedr", "Perimeter", "Y pellter o gwmpas y tu allan", "The distance around the outside"], ["Arwynebedd", "Area", "Y gofod y tu mewn, mewn unedau sgwâr", "The space inside, in square units"], ["Cylchedd", "Circumference", "Perimedr cylch", "The perimeter of a circle"], ["Sector", "Sector", "Darn o gylch rhwng dwy radiws", "A slice of a circle between two radii"]] }),
      { r: [R`Mae trapesiwm gydag ochrau paralel $a$ a $b$ ac uchder $h$ yn cael arwynebedd $\tfrac12(a + b)h$. Rhaid i'r uchder fod yn berpendicwlar, nid yr ochr ar oleddf.`, R`A trapezium with parallel sides $a$ and $b$ and height $h$ has area $\tfrac12(a + b)h$. The height must be perpendicular, not the sloping side.`],
        g: D({ x: [-1, 11], y: [-1, 5.5], polys: [[[[0, 0], [10, 0], [7, 4], [2, 4]], 0, 0.15]], lines: [[2, 0, 2, 4, 1, "dash"]], txt: [[5, -0.6, "b", 9], [4.5, 4.5, "a", 9], [1.6, 2, "h", 1, "end"]] }) },
      EX(R`Darganfyddwch arwynebedd trapesiwm gydag ochrau paralel $6.4$ cm a $9.2$ cm ac uchder $5$ cm.`, R`Find the area of a trapezium with parallel sides $6.4$ cm and $9.2$ cm and height $5$ cm.`,
        [R`$\tfrac12(6.4 + 9.2) \times 5 = \tfrac12 \times 15.6 \times 5 = 39$ cm²`],
        [R`$\tfrac12(6.4 + 9.2) \times 5 = \tfrac12 \times 15.6 \times 5 = 39$ cm²`]),
      MC(R`Mae gan baralelogram sail $8$ cm, ochr ar oleddf $5$ cm ac uchder perpendicwlar $4$ cm. Beth yw ei arwynebedd?`, R`A parallelogram has base $8$ cm, sloping side $5$ cm and perpendicular height $4$ cm. What is its area?`, O(R`$32$ cm²`, R`$40$ cm²`, R`$20$ cm²`),
        R`Sail $\times$ uchder perpendicwlar $= 8 \times 4$. Dydy'r ochr ar oleddf ddim yn cael ei defnyddio.`, R`Base $\times$ perpendicular height $= 8 \times 4$. The sloping side isn't used.`)),
    P("Cylchoedd, arcau a sectorau", "Circles, arcs and sectors",
      T(R`Ym mhob cylch, mae'r cylchedd tua $3.14$ gwaith y diamedr. Y rhif hwn yw $\pi$. Felly $C = \pi d$, ac arwynebedd $A = \pi r^2$. Gwyliwch: mae'r fformiwla arwynebedd yn defnyddio'r **radiws**, nid y diamedr.`, R`In every circle, the circumference is about $3.14$ times the diameter. This number is $\pi$. So $C = \pi d$, and area $A = \pi r^2$. Watch out: the area formula uses the **radius**, not the diameter.`),
      T(R`Mae **sector** yn ffracsiwn o'r cylch cyfan: $\dfrac{\theta}{360}$. Felly hyd arc $= \dfrac{\theta}{360} \times \pi d$ ac arwynebedd sector $= \dfrac{\theta}{360} \times \pi r^2$. Ar gyfer perimedr sector, adiwch y ddwy radiws at yr arc.`, R`A **sector** is a fraction of the whole circle: $\dfrac{\theta}{360}$. So arc length $= \dfrac{\theta}{360} \times \pi d$ and sector area $= \dfrac{\theta}{360} \times \pi r^2$. For the perimeter of a sector, add the two radii to the arc.`),
      EX(R`Mae gan sector radiws $8$ cm ac ongl $135°$. Darganfyddwch ei arwynebedd a'i berimedr, i $1$ l.d.`, R`A sector has radius $8$ cm and angle $135°$. Find its area and perimeter, to $1$ d.p.`,
        [R`Arwynebedd: $\dfrac{135}{360} \times \pi \times 64 = 75.4$ cm²`, R`Arc: $\dfrac{135}{360} \times \pi \times 16 = 18.85$ cm`, R`Perimedr: $18.85 + 8 + 8 = 34.8$ cm`],
        [R`Area: $\dfrac{135}{360} \times \pi \times 64 = 75.4$ cm²`, R`Arc: $\dfrac{135}{360} \times \pi \times 16 = 18.85$ cm`, R`Perimeter: $18.85 + 8 + 8 = 34.8$ cm`]),
      MC(R`Mae diamedr cylch yn $10$ cm. Beth yw ei arwynebedd, i $1$ l.d.?`, R`A circle has diameter $10$ cm. What is its area, to $1$ d.p.?`, O(R`$78.5$ cm²`, R`$314.2$ cm²`, R`$31.4$ cm²`),
        R`Radiws $5$: $\pi \times 25 = 78.5$. Mae $314.2$ yn defnyddio'r diamedr, a $31.4$ yw'r cylchedd.`, R`Radius $5$: $\pi \times 25 = 78.5$. $314.2$ uses the diameter, and $31.4$ is the circumference.`))
  ] };

  L["g-volume"] = { parts: [
    P("Prismau a silindrau", "Prisms and cylinders",
      T(R`Mae **prism** yr un siâp yr holl ffordd drwyddo: os ydych chi'n ei sleisio, mae pob sleisen yr un fath. Felly cyfaint $=$ arwynebedd y **trawstoriad** $\times$ hyd. Ciwboid: $l \times w \times h$. Silindr: $\pi r^2 \times h$.`, R`A **prism** is the same shape all the way through: if you slice it, every slice is the same. So volume $=$ area of the **cross-section** $\times$ length. Cuboid: $l \times w \times h$. Cylinder: $\pi r^2 \times h$.`,
        { key: [["Prism", "Prism", "Solid gyda'r un trawstoriad drwyddo", "A solid with the same cross-section throughout"], ["Trawstoriad", "Cross-section", "Siâp y sleisen", "The shape of a slice"], ["Arwynebedd arwyneb", "Surface area", "Cyfanswm arwynebedd yr holl wynebau", "The total area of all the faces"]] }),
      EX(R`Mae gan brism trionglog drawstoriad gyda sail $6$ cm ac uchder $4$ cm, ac mae'n $15$ cm o hyd. Darganfyddwch ei gyfaint.`, R`A triangular prism has a cross-section with base $6$ cm and height $4$ cm, and is $15$ cm long. Find its volume.`,
        [R`Trawstoriad: $\tfrac12 \times 6 \times 4 = 12$ cm²`, R`Cyfaint: $12 \times 15 = 180$ cm³`],
        [R`Cross-section: $\tfrac12 \times 6 \times 4 = 12$ cm²`, R`Volume: $12 \times 15 = 180$ cm³`]),
      T(R`**Arwynebedd arwyneb silindr:** dau gylch ($2\pi r^2$) a'r ochr grom. Agorwch yr ochr: mae'n betryal gyda hyd y cylchedd ($2\pi r$) ac uchder $h$. Cyfanswm: $2\pi r^2 + 2\pi r h$.`, R`**Surface area of a cylinder:** two circles ($2\pi r^2$) and the curved side. Unroll the side: it is a rectangle with length the circumference ($2\pi r$) and height $h$. Total: $2\pi r^2 + 2\pi r h$.`),
      MC(R`Mae tun silindr gyda radiws $4$ cm ac uchder $10$ cm. Beth yw ei gyfaint, i'r cm³ agosaf?`, R`A cylindrical tin has radius $4$ cm and height $10$ cm. What is its volume, to the nearest cm³?`, O(R`$503$ cm³`, R`$126$ cm³`, R`$251$ cm³`),
        R`$\pi \times 16 \times 10 = 502.65 \approx 503$.`, R`$\pi \times 16 \times 10 = 502.65 \approx 503$.`)),
    P("Conau, pyramidiau a sfferau", "Cones, pyramids and spheres",
      T(R`**Haen Uwch:** mae côn neu byramid yn union **un rhan o dair** o'r prism sydd â'r un sail a'r un uchder: $V = \tfrac13 \times \text{sail} \times h$. Cyfaint sffêr yw $\tfrac43 \pi r^3$. Mae'r fformiwlâu hyn yn cael eu rhoi yn yr arholiad.`, R`**Higher tier:** a cone or pyramid is exactly **one third** of the prism with the same base and height: $V = \tfrac13 \times \text{base} \times h$. The volume of a sphere is $\tfrac43 \pi r^3$. These formulae are given in the exam.`),
      EX(R`Mae hufen iâ yn gôn gyda radiws $3$ cm ac uchder $11$ cm, gyda hanner sffêr o hufen iâ ar ei ben. Darganfyddwch y cyfaint i gyd, i $1$ l.d.`, R`An ice cream is a cone with radius $3$ cm and height $11$ cm, with a hemisphere of ice cream on top. Find the total volume, to $1$ d.p.`,
        [R`Côn: $\tfrac13 \pi \times 9 \times 11 = 103.67$ cm³`, R`Hanner sffêr: $\tfrac12 \times \tfrac43 \pi \times 27 = 56.55$ cm³`, R`Cyfanswm: $103.67 + 56.55 = 160.2$ cm³`],
        [R`Cone: $\tfrac13 \pi \times 9 \times 11 = 103.67$ cm³`, R`Hemisphere: $\tfrac12 \times \tfrac43 \pi \times 27 = 56.55$ cm³`, R`Total: $103.67 + 56.55 = 160.2$ cm³`]),
      MC(R`Mae gan byramid sail sgwâr $6$ cm wrth $6$ cm ac uchder $10$ cm. Beth yw ei gyfaint?`, R`A pyramid has a $6$ cm by $6$ cm square base and height $10$ cm. What is its volume?`, O(R`$120$ cm³`, R`$360$ cm³`, R`$180$ cm³`),
        R`$\tfrac13 \times 36 \times 10 = 120$.`, R`$\tfrac13 \times 36 \times 10 = 120$.`))
  ] };

  L["g-scale"] = { parts: [
    P("Lluniadau wrth raddfa a mapiau", "Scale drawings and maps",
      T(R`Mae graddfa'n dweud faint yn llai yw'r lluniad na'r peth go iawn. Mae $1 : 50\,000$ yn golygu bod pob $1$ cm ar y map yn $50\,000$ cm go iawn. Lluoswch i fynd o'r map i fywyd go iawn, a rhannwch i fynd yn ôl. Newidiwch yr unedau ar y diwedd: $100$ cm $= 1$ m, $100\,000$ cm $= 1$ km.`, R`A scale tells you how much smaller the drawing is than the real thing. $1 : 50\,000$ means every $1$ cm on the map is $50\,000$ cm in real life. Multiply to go from the map to real life, and divide to go back. Change the units at the end: $100$ cm $= 1$ m, $100\,000$ cm $= 1$ km.`,
        { key: [["Graddfa", "Scale", "Y gymhareb rhwng hyd y lluniad a'r hyd go iawn", "The ratio between drawing length and real length"], ["Cyfeiriant", "Bearing", "Ongl clocwedd o'r Gogledd, tri digid", "An angle clockwise from North, three digits"], ["Cynllun", "Plan", "Golwg oddi uchod", "The view from above"], ["Golwg", "Elevation", "Golwg o'r blaen neu o'r ochr", "The view from the front or the side"]] }),
      EX(R`Ar fap $1 : 50\,000$, mae llwybr yn $8.4$ cm. Pa mor hir yw'r llwybr go iawn, mewn km?`, R`On a $1 : 50\,000$ map, a path is $8.4$ cm. How long is the real path, in km?`,
        [R`$8.4 \times 50\,000 = 420\,000$ cm`, R`$420\,000 \div 100\,000 = 4.2$ km`],
        [R`$8.4 \times 50\,000 = 420\,000$ cm`, R`$420\,000 \div 100\,000 = 4.2$ km`]),
      MC(R`Graddfa cynllun yw $1$ cm $: 5$ m. Mae gardd yn $8$ cm o hyd ar y cynllun. Pa mor hir yw hi go iawn?`, R`A plan's scale is $1$ cm $: 5$ m. A garden is $8$ cm long on the plan. How long is it in real life?`, O(R`$40$ m`, R`$1.6$ m`, R`$13$ m`),
        R`$8 \times 5 = 40$ m.`, R`$8 \times 5 = 40$ m.`)),
    P("Cyfeiriannau", "Bearings",
      T(R`Mae cyfeiriant yn ddisgrifiad manwl o gyfeiriad. Tair rheol: (1) dechreuwch o'r **Gogledd**, (2) mesurwch yn **glocwedd**, (3) ysgrifennwch **dri digid**. Mae "cyfeiriant $B$ **o** $A$" yn golygu sefyll ar $A$ ac edrych tuag at $B$.`, R`A bearing is an exact description of a direction. Three rules: (1) start from **North**, (2) measure **clockwise**, (3) write **three digits**. "The bearing of $B$ **from** $A$" means standing at $A$ and looking towards $B$.`),
      { r: [R`Mae $B$ ar gyfeiriant $065°$ o $A$. O $B$, rhaid troi $180°$ yn ychwanegol i edrych yn ôl at $A$: $065 + 180 = 245°$.`, R`$B$ is on a bearing of $065°$ from $A$. From $B$, you must turn an extra $180°$ to look back at $A$: $065 + 180 = 245°$.`],
        g: D({ x: [-1.5, 4.5], y: [-1, 3.6], lines: [[0, 0, 0, 2.2, 9, "arrow"], [0, 0, 3.17, 1.48, 0], [3.17, 1.48, 3.17, 3.4, 9, "arrow"]], pts: [[0, 0, "A", 9], [3.17, 1.48, "B", 9]], txt: [[0, 2.45, ["G", "N"], 9], [3.17, 3.55, ["G", "N"], 9], [0.6, 1.1, "065°", 0]] }) },
      EX(R`Mae llong yn hwylio $12$ km ar gyfeiriant $090°$ ac yna $5$ km ar gyfeiriant $180°$. Pa mor bell yw hi o'i man cychwyn?`, R`A ship sails $12$ km on a bearing of $090°$ then $5$ km on a bearing of $180°$. How far is it from its starting point?`,
        [R`Mae $090°$ yn ddwyrain a $180°$ yn dde: triongl ongl sgwâr`, R`$\sqrt{12^2 + 5^2} = \sqrt{169} = 13$ km`],
        [R`$090°$ is east and $180°$ is south: a right-angled triangle`, R`$\sqrt{12^2 + 5^2} = \sqrt{169} = 13$ km`]),
      MC(R`Mae cyfeiriant $Q$ o $P$ yn $310°$. Beth yw cyfeiriant $P$ o $Q$?`, R`The bearing of $Q$ from $P$ is $310°$. What is the bearing of $P$ from $Q$?`, O(R`$130°$`, R`$490°$`, R`$050°$`),
        R`Mae $310 + 180 = 490$, sy'n fwy na $360$, felly tynnwch $180$: $310 - 180 = 130°$.`, R`$310 + 180 = 490$, which is more than $360$, so subtract $180$: $310 - 180 = 130°$.`))
  ] };

  L["g-bounds"] = { parts: [
    P("Terfannau a chyfyngau gwall", "Bounds and error intervals",
      T(R`Mae pob mesuriad wedi'i dalgrynnu. Os yw hyd yn "$7.3$ cm i $1$ l.d.", gallai'r hyd go iawn fod yn unrhyw beth sy'n talgrynnu i $7.3$: o $7.25$ i fyny i (ond nid yn cynnwys) $7.35$. Ewch hanner yr uned talgrynnu i lawr ac i fyny.`, R`Every measurement is rounded. If a length is "$7.3$ cm to $1$ d.p.", the real length could be anything that rounds to $7.3$: from $7.25$ up to (but not including) $7.35$. Go half the rounding unit down and up.`,
        { key: [["Terfan isaf", "Lower bound", "Y gwerth lleiaf a allai dalgrynnu i'r rhif", "The smallest value that could round to the number"], ["Terfan uchaf", "Upper bound", "Y ffin uchaf (heb ei chynnwys)", "The upper limit (not included)"], ["Cyfwng gwall", "Error interval", "Yr amrediad o werthoedd posibl, e.e. $7.25 \\leqslant x < 7.35$", "The range of possible values, e.g. $7.25 \\leqslant x < 7.35$"], ["Blaendorri", "Truncate", "Torri digidau i ffwrdd heb dalgrynnu", "Chop digits off without rounding"]] }),
      EX(R`Mae poblogaeth tref yn $24\,000$, i'r $1000$ agosaf. Ysgrifennwch y cyfwng gwall.`, R`A town's population is $24\,000$, to the nearest $1000$. Write the error interval.`,
        [R`Hanner $1000$ yw $500$`, R`$23\,500 \leqslant P < 24\,500$`],
        [R`Half of $1000$ is $500$`, R`$23\,500 \leqslant P < 24\,500$`]),
      MC(R`Mae $x = 4.6$ wedi'i **flaendorri** i $1$ l.d. Beth yw'r cyfwng gwall?`, R`$x = 4.6$ **truncated** to $1$ d.p. What is the error interval?`, O(R`$4.6 \leqslant x < 4.7$`, R`$4.55 \leqslant x < 4.65$`, R`$4.5 \leqslant x < 4.7$`),
        R`Mae blaendorri'n torri i ffwrdd, felly gallai fod yn unrhyw beth o $4.6$ i fyny i $4.7$.`, R`Truncation chops off, so it could be anything from $4.6$ up to $4.7$.`)),
    P("Cyfrifo gyda therfannau", "Calculating with bounds",
      T(R`**Haen Uwch.** I gael y canlyniad **mwyaf** posibl, meddyliwch beth sy'n gwneud yr ateb yn fwy. Mae adio a lluosi rhifau mwy yn rhoi ateb mwy. Ond mae **rhannu** â rhif **llai** yn rhoi ateb mwy, ac mae **tynnu** rhif **llai** yn rhoi ateb mwy.`, R`**Higher tier.** To get the **largest** possible result, think about what makes the answer bigger. Adding and multiplying bigger numbers gives a bigger answer. But **dividing** by a **smaller** number gives a bigger answer, and **subtracting** a **smaller** number gives a bigger answer.`),
      EX(R`Mae car yn teithio $250$ km (i'r $10$ km agosaf) mewn $3.2$ awr (i'r $0.1$ awr agosaf). Darganfyddwch y buanedd lleiaf posibl.`, R`A car travels $250$ km (to the nearest $10$ km) in $3.2$ hours (to the nearest $0.1$ hour). Find the least possible speed.`,
        [R`Pellter: $245 \leqslant d < 255$; amser: $3.15 \leqslant t < 3.25$`, R`Buanedd lleiaf $=$ pellter lleiaf $\div$ amser mwyaf $= 245 \div 3.25$`, R`$= 75.4$ km/awr (i $1$ l.d.)`],
        [R`Distance: $245 \leqslant d < 255$; time: $3.15 \leqslant t < 3.25$`, R`Least speed $=$ least distance $\div$ greatest time $= 245 \div 3.25$`, R`$= 75.4$ km/h (to $1$ d.p.)`]),
      MC(R`$a = 20$ a $b = 6$, y ddau i'r rhif cyfan agosaf. Pa gyfrifiad sy'n rhoi'r gwerth mwyaf posibl o $a - b$?`, R`$a = 20$ and $b = 6$, both to the nearest whole number. Which calculation gives the largest possible value of $a - b$?`, O(R`$20.5 - 5.5$`, R`$20.5 - 6.5$`, R`$19.5 - 5.5$`),
        R`$a$ mwyaf a $b$ lleiaf: $20.5 - 5.5 = 15$.`, R`Largest $a$ and smallest $b$: $20.5 - 5.5 = 15$.`))
  ] };

  L["g-pythag"] = { parts: [
    P("Theorem Pythagoras", "Pythagoras' theorem",
      T(R`Mewn **triongl ongl sgwâr**, mae'r sgwâr ar yr ochr hiraf (yr **hypotenws**) yn hafal i swm y sgwariau ar y ddwy ochr arall: $a^2 + b^2 = c^2$. Mae'r hypotenws bob amser gyferbyn â'r ongl sgwâr, a dyma'r ochr hiraf.`, R`In a **right-angled triangle**, the square on the longest side (the **hypotenuse**) equals the sum of the squares on the other two sides: $a^2 + b^2 = c^2$. The hypotenuse is always opposite the right angle, and it is the longest side.`,
        { key: [["Hypotenws", "Hypotenuse", "Yr ochr hiraf, gyferbyn â'r ongl sgwâr", "The longest side, opposite the right angle"], ["Triongl ongl sgwâr", "Right-angled triangle", "Triongl gydag un ongl o $90°$", "A triangle with one $90°$ angle"]] }),
      { r: [R`Y triongl $3, 4, 5$: $3^2 + 4^2 = 9 + 16 = 25 = 5^2$. Mae'r sgwariau ar yr ochrau byrraf yn llenwi'r sgwâr ar yr hypotenws yn union.`, R`The $3, 4, 5$ triangle: $3^2 + 4^2 = 9 + 16 = 25 = 5^2$. The squares on the shorter sides exactly fill the square on the hypotenuse.`],
        g: D({ x: [-4.5, 8], y: [-3.5, 7.5], polys: [[[[0, 0], [4, 0], [4, 3]], 9, 0.25], [[[0, 0], [4, 0], [4, -4], [0, -4]], 0, 0.12], [[[4, 0], [7, 0], [7, 3], [4, 3]], 1, 0.12], [[[0, 0], [4, 3], [1, 7], [-3, 4]], 2, 0.12]], txt: [[2, -2, "9 + 16", 0], [5.5, 1.5, "", 1], [0.5, 3.6, "25", 2], [2, 0.35, "4", 9], [4.35, 1.5, "3", 9], [1.7, 1.9, "5", 9]] }) },
      EX(R`Darganfyddwch hyd ochr fyrraf triongl ongl sgwâr gyda hypotenws $17$ cm ac un ochr $8$ cm.`, R`Find the length of the shorter side of a right-angled triangle with hypotenuse $17$ cm and one side $8$ cm.`,
        [R`Ochr fyrrach: tynnwch. $17^2 - 8^2 = 289 - 64 = 225$`, R`$\sqrt{225} = 15$ cm`],
        [R`Shorter side: subtract. $17^2 - 8^2 = 289 - 64 = 225$`, R`$\sqrt{225} = 15$ cm`]),
      MC(R`Ydy triongl gydag ochrau $6$, $9$ a $11$ cm yn driongl ongl sgwâr?`, R`Is a triangle with sides $6$, $9$ and $11$ cm right-angled?`, OB([R`Nac ydy: $36 + 81 = 117 \neq 121$`, R`Ydy: $6 + 9 > 11$`, R`Ydy: mae $11$ yn odrif`], [R`No: $36 + 81 = 117 \neq 121$`, R`Yes: $6 + 9 > 11$`, R`Yes: $11$ is odd`]),
        R`Ar gyfer ongl sgwâr, rhaid i $a^2 + b^2 = c^2$ fod yn wir.`, R`For a right angle, $a^2 + b^2 = c^2$ must hold.`)),
    P("Pellteroedd a 3D", "Distances and 3D",
      T(R`I ddarganfod y pellter rhwng dau bwynt, lluniwch driongl ongl sgwâr: yr ochrau yw'r newid yn $x$ a'r newid yn $y$. Pellter $= \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`, R`To find the distance between two points, draw a right-angled triangle: the sides are the change in $x$ and the change in $y$. Distance $= \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`),
      EX(R`(Haen Uwch) Mae gan giwboid ddimensiynau $5$ cm, $6$ cm ac $8$ cm. Darganfyddwch hyd ei groeslin hiraf, i $1$ l.d.`, R`(Higher tier) A cuboid has dimensions $5$ cm, $6$ cm and $8$ cm. Find the length of its longest diagonal, to $1$ d.p.`,
        [R`Croeslin y sail: $\sqrt{6^2 + 8^2} = 10$`, R`Croeslin y gofod: $\sqrt{10^2 + 5^2} = \sqrt{125} = 11.2$ cm`, R`(Neu'n syth: $\sqrt{5^2 + 6^2 + 8^2}$)`],
        [R`Base diagonal: $\sqrt{6^2 + 8^2} = 10$`, R`Space diagonal: $\sqrt{10^2 + 5^2} = \sqrt{125} = 11.2$ cm`, R`(Or directly: $\sqrt{5^2 + 6^2 + 8^2}$)`]),
      MC(R`Beth yw'r pellter rhwng $(-2, 1)$ a $(4, 9)$?`, R`What is the distance between $(-2, 1)$ and $(4, 9)$?`, O(R`$10$`, R`$14$`, R`$\sqrt{14}$`),
        R`Newid yn $x$: $6$; newid yn $y$: $8$; $\sqrt{36 + 64} = 10$.`, R`Change in $x$: $6$; change in $y$: $8$; $\sqrt{36 + 64} = 10$.`))
  ] };

  L["g-trig"] = { parts: [
    P("Labelu a SOH CAH TOA", "Labelling and SOH CAH TOA",
      T(R`Mae trigonometreg yn cysylltu **onglau** ag **ochrau** mewn triongl ongl sgwâr. Yn gyntaf, labelwch yr ochrau mewn perthynas â'r ongl $\theta$: **hypotenws** (gyferbyn â'r ongl sgwâr), **cyferbyn** (gyferbyn â $\theta$) a **cyfagos** (wrth ymyl $\theta$). Yna dewiswch: $\sin = \dfrac{\text{cyf}}{\text{hyp}}$, $\cos = \dfrac{\text{cyfag}}{\text{hyp}}$, $\tan = \dfrac{\text{cyf}}{\text{cyfag}}$.`, R`Trigonometry links **angles** to **sides** in a right-angled triangle. First, label the sides relative to the angle $\theta$: **hypotenuse** (opposite the right angle), **opposite** (opposite $\theta$) and **adjacent** (next to $\theta$). Then choose: $\sin = \dfrac{\text{opp}}{\text{hyp}}$, $\cos = \dfrac{\text{adj}}{\text{hyp}}$, $\tan = \dfrac{\text{opp}}{\text{adj}}$.`,
        { key: [["Cyferbyn", "Opposite", "Yr ochr gyferbyn â'r ongl", "The side opposite the angle"], ["Cyfagos", "Adjacent", "Yr ochr wrth ymyl yr ongl (nid yr hypotenws)", "The side next to the angle (not the hypotenuse)"], ["Ongl godi", "Angle of elevation", "Ongl i fyny o'r llorwedd", "Angle up from the horizontal"], ["Ongl ostwng", "Angle of depression", "Ongl i lawr o'r llorwedd", "Angle down from the horizontal"]] }),
      { r: [R`Labelu mewn perthynas â $\theta$: hyp (gyferbyn â'r ongl sgwâr), cyf (gyferbyn â $\theta$), cyfag (wrth ymyl $\theta$).`, R`Labelling relative to $\theta$: hyp (opposite the right angle), opp (opposite $\theta$), adj (next to $\theta$).`],
        g: D({ x: [-0.8, 6.5], y: [-0.8, 4.2], polys: [[[[0, 0], [5, 0], [5, 3.5]], 0, 0.12]], lines: [[4.6, 0, 4.6, 0.4, 9], [4.6, 0.4, 5, 0.4, 9]], txt: [[0.9, 0.25, "θ", 0], [2.5, -0.45, ["cyfagos", "adjacent"], 9], [5.25, 1.75, ["cyferbyn", "opposite"], 9, "start"], [2.1, 2.1, ["hypotenws", "hypotenuse"], 9, "end"]] }) },
      EX(R`Mewn triongl ongl sgwâr, mae ongl o $28°$ a'r hypotenws yn $14$ cm. Darganfyddwch yr ochr gyferbyn â'r ongl $28°$.`, R`In a right-angled triangle, there is an angle of $28°$ and the hypotenuse is $14$ cm. Find the side opposite the $28°$ angle.`,
        [R`Mae gennym ni hyp, ac eisiau cyf: $\sin$`, R`$\sin 28° = \dfrac{x}{14}$`, R`$x = 14 \sin 28° = 6.57$ cm (i $2$ l.d.)`],
        [R`We have hyp, and want opp: $\sin$`, R`$\sin 28° = \dfrac{x}{14}$`, R`$x = 14 \sin 28° = 6.57$ cm (to $2$ d.p.)`]),
      MC(R`Rydych chi'n gwybod yr ochr gyfagos ac eisiau'r ochr gyferbyn. Pa gymhareb ddylech chi ei defnyddio?`, R`You know the adjacent side and want the opposite side. Which ratio should you use?`, O(R`$\tan$`, R`$\sin$`, R`$\cos$`),
        R`TOA: $\tan = \dfrac{\text{cyf}}{\text{cyfag}}$.`, R`TOA: $\tan = \dfrac{\text{opp}}{\text{adj}}$.`)),
    P("Darganfod onglau a phroblemau", "Finding angles and problems",
      T(R`I ddarganfod **ongl**, defnyddiwch y ffwythiant **gwrthdro** ($\sin^{-1}$, $\cos^{-1}$, $\tan^{-1}$), sydd fel arfer yn SHIFT ar y gyfrifiannell. Gwiriwch fod y gyfrifiannell mewn **graddau** (D ar y sgrin).`, R`To find an **angle**, use the **inverse** function ($\sin^{-1}$, $\cos^{-1}$, $\tan^{-1}$), usually SHIFT on the calculator. Check the calculator is in **degrees** (D on the screen).`),
      EX(R`Mae ramp yn codi $1.2$ m dros bellter llorweddol o $8$ m. Beth yw ongl y ramp gyda'r llawr?`, R`A ramp rises $1.2$ m over a horizontal distance of $8$ m. What is the angle of the ramp with the ground?`,
        [R`Cyf $= 1.2$, cyfag $= 8$: $\tan\theta = \dfrac{1.2}{8} = 0.15$`, R`$\theta = \tan^{-1}(0.15) = 8.5°$ (i $1$ l.d.)`],
        [R`Opp $= 1.2$, adj $= 8$: $\tan\theta = \dfrac{1.2}{8} = 0.15$`, R`$\theta = \tan^{-1}(0.15) = 8.5°$ (to $1$ d.p.)`]),
      T(R`Mewn problemau, lluniwch ddiagram a marciwch yr ongl sgwâr. Mae onglau **codi** a **gostwng** yn cael eu mesur o'r **llorwedd**, byth o'r fertigol. Mae'r ongl godi o'r llawr i ben tŵr yn hafal i'r ongl ostwng o ben y tŵr i'r llawr (onglau eiledol).`, R`In problems, draw a diagram and mark the right angle. Angles of **elevation** and **depression** are measured from the **horizontal**, never from the vertical. The angle of elevation from the ground to the top of a tower equals the angle of depression from the top of the tower to the ground (alternate angles).`),
      MC(R`Mae $\cos\theta = 0.5$. Beth yw $\theta$?`, R`$\cos\theta = 0.5$. What is $\theta$?`, O(R`$60°$`, R`$30°$`, R`$0.5°$`),
        R`$\cos^{-1}(0.5) = 60°$.`, R`$\cos^{-1}(0.5) = 60°$.`))
  ] };

  L["g-sinecos"] = { parts: [
    P("Y rheol sin a'r rheol cosin", "The sine rule and the cosine rule",
      T(R`**Haen Uwch.** Mae'r rheolau hyn yn gweithio mewn **unrhyw** driongl, nid dim ond rhai ongl sgwâr. Labelwch yr onglau'n $A$, $B$, $C$ a'r ochrau gyferbyn â nhw'n $a$, $b$, $c$.`, R`**Higher tier.** These rules work in **any** triangle, not just right-angled ones. Label the angles $A$, $B$, $C$ and the sides opposite them $a$, $b$, $c$.`,
        { key: [["Rheol sin", "Sine rule", "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$", "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$"], ["Rheol cosin", "Cosine rule", "$a^2 = b^2 + c^2 - 2bc\\cos A$", "$a^2 = b^2 + c^2 - 2bc\\cos A$"]] }),
      T(R`**Pa reol?** Os ydych chi'n gwybod **pâr** (ochr a'i hongl gyferbyn), defnyddiwch y **rheol sin**. Os ydych chi'n gwybod **dwy ochr a'r ongl rhyngddyn nhw**, neu **dair ochr**, defnyddiwch y **rheol cosin**.`, R`**Which rule?** If you know a **pair** (a side and its opposite angle), use the **sine rule**. If you know **two sides and the angle between them**, or **all three sides**, use the **cosine rule**.`),
      EX(R`Mewn triongl $PQR$, mae $PQ = 12$ cm, $PR = 15$ cm ac ongl $P = 70°$. Darganfyddwch $QR$.`, R`In triangle $PQR$, $PQ = 12$ cm, $PR = 15$ cm and angle $P = 70°$. Find $QR$.`,
        [R`Dwy ochr a'r ongl rhyngddyn nhw: rheol cosin`, R`$QR^2 = 12^2 + 15^2 - 2 \times 12 \times 15 \cos 70° = 369 - 123.13 = 245.87$`, R`$QR = 15.7$ cm (i $1$ l.d.)`],
        [R`Two sides and the angle between: cosine rule`, R`$QR^2 = 12^2 + 15^2 - 2 \times 12 \times 15 \cos 70° = 369 - 123.13 = 245.87$`, R`$QR = 15.7$ cm (to $1$ d.p.)`]),
      MC(R`Rydych chi'n gwybod tair ochr triongl ac eisiau ongl. Pa reol?`, R`You know all three sides of a triangle and want an angle. Which rule?`, OB([R`Y rheol cosin`, R`Y rheol sin`, R`SOH CAH TOA`], [R`The cosine rule`, R`The sine rule`, R`SOH CAH TOA`]),
        R`Does dim pâr hysbys, felly'r rheol cosin wedi'i had-drefnu: $\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}$.`, R`There is no known pair, so the rearranged cosine rule: $\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}$.`)),
    P("Arwynebedd a graffiau trig", "Area and trig graphs",
      T(R`**Arwynebedd** unrhyw driongl $= \tfrac12 ab\sin C$, lle mae $C$ yr ongl **rhwng** ochrau $a$ a $b$. Mae'n dod o $\tfrac12 \times$ sail $\times$ uchder, gydag uchder $= b\sin C$.`, R`The **area** of any triangle $= \tfrac12 ab\sin C$, where $C$ is the angle **between** sides $a$ and $b$. It comes from $\tfrac12 \times$ base $\times$ height, with height $= b\sin C$.`),
      { r: [R`$y = \sin x$ (glas) ac $y = \cos x$ (coch) ar gyfer $0° \leqslant x \leqslant 360°$: tonnau rhwng $-1$ ac $1$. Mae $\cos x$ fel $\sin x$ wedi'i symud $90°$ i'r chwith.`, R`$y = \sin x$ (blue) and $y = \cos x$ (red) for $0° \leqslant x \leqslant 360°$: waves between $-1$ and $1$. $\cos x$ is like $\sin x$ shifted $90°$ left.`],
        g: { x: [0, 360], y: [-1.3, 1.3], xt: 90, yt: 0.5, fns: [{ f: (x) => Math.sin(x * Math.PI / 180) }, { f: (x) => Math.cos(x * Math.PI / 180), c: 1 }] } },
      EX(R`Mae gan driongl ochrau $9$ cm a $13$ cm gydag ongl $118°$ rhyngddyn nhw. Darganfyddwch ei arwynebedd.`, R`A triangle has sides $9$ cm and $13$ cm with an angle of $118°$ between them. Find its area.`,
        [R`$\tfrac12 \times 9 \times 13 \times \sin 118° = 51.7$ cm² (i $1$ l.d.)`],
        [R`$\tfrac12 \times 9 \times 13 \times \sin 118° = 51.7$ cm² (to $1$ d.p.)`]),
      MC(R`Faint o atebion sydd gan $\sin x = 0.5$ ar gyfer $0° \leqslant x \leqslant 360°$?`, R`How many solutions does $\sin x = 0.5$ have for $0° \leqslant x \leqslant 360°$?`, O(R`$2$`, R`$1$`, R`$4$`),
        R`Mae'r llinell $y = 0.5$ yn croesi'r don sin ddwywaith: $30°$ a $150°$.`, R`The line $y = 0.5$ crosses the sine wave twice: $30°$ and $150°$.`))
  ] };

  L["g-datacollect"] = { parts: [
    P("Cynllunio a chasglu data", "Planning and collecting data",
      T(R`Mae ymchwiliad ystadegol yn dilyn cylch: **cynllunio** (gosod rhagdybiaeth fel "mae disgyblion hŷn yn cysgu llai"), **casglu** data, **prosesu a chynrychioli**, ac yna **dehongli** i weld a yw'r rhagdybiaeth yn wir. Yn aml, mae'r canlyniad yn arwain at gwestiwn newydd.`, R`A statistical investigation follows a cycle: **plan** (set a hypothesis like "older pupils sleep less"), **collect** data, **process and represent**, then **interpret** to see whether the hypothesis is true. Often, the result leads to a new question.`,
        { key: [["Rhagdybiaeth", "Hypothesis", "Gosodiad i'w brofi", "A statement to test"], ["Data cynradd", "Primary data", "Data rydych chi'n ei gasglu eich hun", "Data you collect yourself"], ["Data eilaidd", "Secondary data", "Data wedi'i gasglu gan rywun arall", "Data collected by someone else"], ["Tuedd", "Bias", "Rhywbeth sy'n gwneud y canlyniadau'n annheg", "Something that makes the results unfair"]] }),
      T(R`**Holiaduron da:** un cwestiwn ar y tro, geiriau clir, dim cwestiynau **arweiniol**, a blychau ateb sydd **ddim yn gorgyffwrdd** ac sy'n cynnwys **pob** ateb posibl (e.e. "$0$–$1$ awr, mwy nag $1$ awr hyd at $2$ awr, mwy na $2$ awr").`, R`**Good questionnaires:** one question at a time, clear words, no **leading** questions, and answer boxes that **don't overlap** and that include **every** possible answer (e.g. "$0$–$1$ hour, more than $1$ hour up to $2$ hours, more than $2$ hours").`),
      EX(R`Gwellwch y cwestiwn: "Faint o deledu ydych chi'n ei wylio? Ychydig / Llawer".`, R`Improve the question: "How much TV do you watch? A little / A lot".`,
        [R`Mae "ychydig" a "llawer" yn golygu pethau gwahanol i bobl wahanol`, R`Gwell: "Faint o oriau o deledu ydych chi'n eu gwylio mewn wythnos? $0$–$5$, $6$–$10$, $11$–$15$, mwy na $15$"`],
        [R`"A little" and "a lot" mean different things to different people`, R`Better: "How many hours of TV do you watch in a week? $0$–$5$, $6$–$10$, $11$–$15$, more than $15$"`]),
      MC(R`Pa un yw data arwahanol?`, R`Which is discrete data?`, OB([R`Nifer y ceir mewn maes parcio`, R`Taldra disgybl`, R`Amser i ddal bws`], [R`The number of cars in a car park`, R`A pupil's height`, R`The time to catch a bus`]),
        R`Mae nifer y ceir yn cael ei gyfrif, felly mae'n arwahanol. Mae taldra ac amser yn cael eu mesur: di-dor.`, R`The number of cars is counted, so it is discrete. Height and time are measured: continuous.`)),
    P("Samplu", "Sampling",
      T(R`Yn aml, mae'n rhy anodd holi pawb (y **boblogaeth**), felly rydyn ni'n holi **sampl**. Mewn **sampl ar hap**, mae gan bawb yr un siawns o gael eu dewis, felly does dim tuedd. Mae sampl mwy yn fwy dibynadwy, ond yn cymryd mwy o amser.`, R`Often, it's too hard to ask everyone (the **population**), so we ask a **sample**. In a **random sample**, everyone has the same chance of being chosen, so there is no bias. A bigger sample is more reliable, but takes more time.`),
      EX(R`Mae $800$ aelod mewn clwb: $320$ iau a $480$ hŷn. Mae angen sampl haenedig o $40$. Faint o bob grŵp?`, R`A club has $800$ members: $320$ junior and $480$ senior. A stratified sample of $40$ is needed. How many from each group?`,
        [R`Iau: $\dfrac{320}{800} \times 40 = 16$`, R`Hŷn: $\dfrac{480}{800} \times 40 = 24$`, R`Gwirio: $16 + 24 = 40$ ✓`],
        [R`Junior: $\dfrac{320}{800} \times 40 = 16$`, R`Senior: $\dfrac{480}{800} \times 40 = 24$`, R`Check: $16 + 24 = 40$ ✓`]),
      MC(R`Mae Tom eisiau gwybod barn pobl y dref am y ganolfan hamdden. Mae'n holi pobl yn y ganolfan hamdden. Beth yw'r broblem?`, R`Tom wants to know what the town's people think of the leisure centre. He asks people at the leisure centre. What is the problem?`, OB([R`Mae'r sampl yn duedd: mae'r bobl yno'n debygol o'i hoffi`, R`Mae'r sampl yn rhy fawr`, R`Does dim problem`], [R`The sample is biased: people there are likely to like it`, R`The sample is too big`, R`There is no problem`]),
        R`Dim ond defnyddwyr y ganolfan sy'n cael eu holi, felly dydy'r sampl ddim yn cynrychioli'r dref.`, R`Only users of the centre are asked, so the sample doesn't represent the town.`))
  ] };

  L["g-charts"] = { parts: [
    P("Siartiau cylch, siartiau bar a phictogramau", "Pie charts, bar charts and pictograms",
      T(R`Mewn **siart cylch**, mae'r cylch cyfan ($360°$) yn cynrychioli pawb. Ongl pob sector $= \dfrac{\text{amlder}}{\text{cyfanswm}} \times 360°$. Mae siart cylch yn dangos **cyfrannau**, nid niferoedd: gall sector mawr mewn grŵp bach fod yn llai o bobl na sector bach mewn grŵp mawr.`, R`In a **pie chart**, the whole circle ($360°$) represents everyone. Each sector's angle $= \dfrac{\text{frequency}}{\text{total}} \times 360°$. A pie chart shows **proportions**, not numbers: a big sector in a small group can be fewer people than a small sector in a big group.`,
        { key: [["Siart cylch", "Pie chart", "Cylch wedi'i rannu'n sectorau", "A circle split into sectors"], ["Polygon amlder", "Frequency polygon", "Pwyntiau ar ganolbwyntiau wedi'u huno â llinellau", "Points at midpoints joined with lines"], ["Coesyn a deilen", "Stem and leaf", "Diagram sy'n trefnu data yn ôl digidau", "A diagram that sorts data by digits"]] }),
      EX(R`Mae $60$ disgybl yn dewis eu hoff chwaraeon: pêl-droed $25$, rygbi $15$, hoci $12$, nofio $8$. Cyfrifwch onglau'r siart cylch.`, R`$60$ pupils choose their favourite sport: football $25$, rugby $15$, hockey $12$, swimming $8$. Work out the pie chart angles.`,
        [R`Mae pob disgybl yn $360 \div 60 = 6°$`, R`Pêl-droed $150°$, rygbi $90°$, hoci $72°$, nofio $48°$`, R`Gwirio: $150 + 90 + 72 + 48 = 360°$ ✓`],
        [R`Each pupil is $360 \div 60 = 6°$`, R`Football $150°$, rugby $90°$, hockey $72°$, swimming $48°$`, R`Check: $150 + 90 + 72 + 48 = 360°$ ✓`]),
      MC(R`Mewn siart cylch o $90$ person, mae sector yn $80°$. Faint o bobl yw hynny?`, R`In a pie chart of $90$ people, a sector is $80°$. How many people is that?`, O(R`$20$`, R`$80$`, R`$40$`),
        R`$\dfrac{80}{360} \times 90 = 20$.`, R`$\dfrac{80}{360} \times 90 = 20$.`)),
    P("Polygonau amlder a graffiau camarweiniol", "Frequency polygons and misleading graphs",
      T(R`Ar gyfer data di-dor wedi'i grwpio, mae **polygon amlder** yn plotio amlder pob dosbarth yn erbyn **canolbwynt** y dosbarth, ac yn uno'r pwyntiau â llinellau syth. Mae'n dda ar gyfer cymharu dau set o ddata ar yr un echelinau.`, R`For grouped continuous data, a **frequency polygon** plots each class's frequency against the class **midpoint**, and joins the points with straight lines. It's good for comparing two sets of data on the same axes.`),
      { r: [R`Polygon amlder: dosbarthiadau $0$–$10$, $10$–$20$, $20$–$30$, $30$–$40$ gydag amlderau $4, 10, 7, 3$, wedi'u plotio ar ganolbwyntiau $5, 15, 25, 35$.`, R`Frequency polygon: classes $0$–$10$, $10$–$20$, $20$–$30$, $30$–$40$ with frequencies $4, 10, 7, 3$, plotted at midpoints $5, 15, 25, 35$.`],
        g: { x: [0, 40], y: [0, 12], xt: 10, yt: 2, bars: [[0, 10, 4, 3], [10, 20, 10, 3], [20, 30, 7, 3], [30, 40, 3, 3]], fns: [{ f: (x) => (x <= 15 ? 4 + (x - 5) * 0.6 : x <= 25 ? 10 - (x - 15) * 0.3 : 7 - (x - 25) * 0.4), from: 5, to: 35 }], pts: [[5, 4, "", 0], [15, 10, "", 0], [25, 7, "", 0], [35, 3, "", 0]] } },
      T(R`**Gwyliwch am graffiau camarweiniol:** echelin fertigol sydd ddim yn dechrau ar $0$ (yn gorliwio gwahaniaethau), graddfeydd anghyson, dim labeli, neu luniau lle mae dyblu'r taldra hefyd yn dyblu'r lled, gan wneud iddo edrych bedair gwaith yn fwy.`, R`**Watch out for misleading graphs:** a vertical axis that doesn't start at $0$ (exaggerating differences), uneven scales, no labels, or pictures where doubling the height also doubles the width, making it look four times bigger.`),
      MC(R`Ar ba werth $x$ mae'r dosbarth $40 \leqslant t < 60$ yn cael ei blotio mewn polygon amlder?`, R`At what $x$ value is the class $40 \leqslant t < 60$ plotted in a frequency polygon?`, O(R`$50$`, R`$40$`, R`$60$`),
        R`Y canolbwynt: $\dfrac{40 + 60}{2} = 50$.`, R`The midpoint: $\dfrac{40 + 60}{2} = 50$.`))
  ] };

  L["g-averages"] = { parts: [
    P("Cymedr, canolrif, modd ac amrediad", "Mean, median, mode and range",
      T(R`Mae **cyfartaledd** yn rhoi un gwerth nodweddiadol. Mae'r **cymedr** yn defnyddio pob gwerth ond yn cael ei effeithio gan werthoedd eithafol. Mae'r **canolrif** (y canol) yn well os oes allanolion. Y **modd** yw'r unig gyfartaledd ar gyfer data categoreiddiol (e.e. hoff liw). Mae'r **amrediad** yn mesur y gwasgariad.`, R`An **average** gives one typical value. The **mean** uses every value but is affected by extreme values. The **median** (the middle) is better if there are outliers. The **mode** is the only average for categorical data (e.g. favourite colour). The **range** measures the spread.`,
        { key: [["Cymedr", "Mean", "Cyfanswm $\\div$ nifer", "Total $\\div$ number"], ["Canolrif", "Median", "Y gwerth canol mewn trefn", "The middle value in order"], ["Modd", "Mode", "Y gwerth mwyaf cyffredin", "The most common value"], ["Amrediad", "Range", "Mwyaf $-$ lleiaf", "Largest $-$ smallest"]] }),
      EX(R`Cyflogau $5$ gweithiwr (mewn £$1000$au): $22, 24, 25, 27, 92$. Pa gyfartaledd sydd orau, a pham?`, R`The salaries of $5$ workers (in £$1000$s): $22, 24, 25, 27, 92$. Which average is best, and why?`,
        [R`Cymedr: $190 \div 5 = 38$; canolrif: $25$`, R`Mae'r £$92\,000$ yn allanolyn sy'n tynnu'r cymedr i fyny`, R`Mae'r canolrif ($25$) yn fwy nodweddiadol o'r gweithwyr`],
        [R`Mean: $190 \div 5 = 38$; median: $25$`, R`The £$92\,000$ is an outlier that pulls the mean up`, R`The median ($25$) is more typical of the workers`]),
      MC(R`Beth yw modd $3, 7, 7, 2, 9, 3, 7$?`, R`What is the mode of $3, 7, 7, 2, 9, 3, 7$?`, O(R`$7$`, R`$3$`, R`$5.4$`),
        R`Mae $7$ yn ymddangos dair gwaith, yn fwy nag unrhyw werth arall.`, R`$7$ appears three times, more than any other value.`)),
    P("Cyfartaleddau o dablau", "Averages from tables",
      T(R`Mewn **tabl amlder**, mae'r amlder $f$ yn dweud sawl gwaith mae pob gwerth $x$ yn ymddangos. Cymedr $= \dfrac{\sum fx}{\sum f}$: lluoswch bob gwerth â'i amlder, adiwch y rhain, a rhannwch â chyfanswm yr amlder.`, R`In a **frequency table**, the frequency $f$ tells you how many times each value $x$ appears. Mean $= \dfrac{\sum fx}{\sum f}$: multiply each value by its frequency, add these up, and divide by the total frequency.`),
      T(R`Ar gyfer **data wedi'i grwpio**, dydyn ni ddim yn gwybod y gwerthoedd union, felly rydyn ni'n defnyddio **canolbwynt** pob dosbarth. Dyna pam mai **amcangyfrif** yw'r cymedr. Y **dosbarth moddol** yw'r dosbarth gyda'r amlder mwyaf.`, R`For **grouped data**, we don't know the exact values, so we use the **midpoint** of each class. That's why the mean is an **estimate**. The **modal class** is the class with the highest frequency.`),
      EX(R`Taldra $30$ planhigyn: $0 \leqslant h < 10$: $6$; $10 \leqslant h < 20$: $15$; $20 \leqslant h < 30$: $9$. Amcangyfrifwch y cymedr.`, R`Heights of $30$ plants: $0 \leqslant h < 10$: $6$; $10 \leqslant h < 20$: $15$; $20 \leqslant h < 30$: $9$. Estimate the mean.`,
        [R`Canolbwyntiau: $5, 15, 25$`, R`$\sum fx = 6 \times 5 + 15 \times 15 + 9 \times 25 = 30 + 225 + 225 = 480$`, R`$480 \div 30 = 16$ cm`],
        [R`Midpoints: $5, 15, 25$`, R`$\sum fx = 6 \times 5 + 15 \times 15 + 9 \times 25 = 30 + 225 + 225 = 480$`, R`$480 \div 30 = 16$ cm`]),
      MC(R`Pam mai amcangyfrif yw'r cymedr o ddata wedi'i grwpio?`, R`Why is the mean from grouped data an estimate?`, OB([R`Rydyn ni'n defnyddio canolbwyntiau, nid y gwerthoedd go iawn`, R`Mae'r cyfrifiannell yn talgrynnu`, R`Mae rhai gwerthoedd ar goll`], [R`We use midpoints, not the real values`, R`The calculator rounds`, R`Some values are missing`]),
        R`Dydyn ni ddim yn gwybod ble mae pob gwerth o fewn ei ddosbarth.`, R`We don't know where each value is within its class.`))
  ] };

  L["g-scatter"] = { parts: [
    P("Cydberthyniad", "Correlation",
      T(R`Mae **diagram gwasgariad** yn plotio dau newidyn yn erbyn ei gilydd i weld a oes perthynas. Mae **cydberthyniad positif** yn golygu bod y ddau'n cynyddu gyda'i gilydd; mae **cydberthyniad negatif** yn golygu bod un yn lleihau wrth i'r llall gynyddu.`, R`A **scatter diagram** plots two variables against each other to see if there is a relationship. **Positive correlation** means both increase together; **negative correlation** means one decreases as the other increases.`,
        { key: [["Cydberthyniad", "Correlation", "Perthynas rhwng dau newidyn", "A relationship between two variables"], ["Llinell ffit orau", "Line of best fit", "Llinell syth drwy ganol y pwyntiau", "A straight line through the middle of the points"], ["Allanolyn", "Outlier", "Pwynt sy'n bell o'r patrwm", "A point far from the pattern"]] }),
      { r: [R`Cydberthyniad positif cryf: oriau adolygu a sgôr prawf. Mae'r llinell ffit orau yn mynd drwy ganol y pwyntiau.`, R`Strong positive correlation: hours of revision and test score. The line of best fit goes through the middle of the points.`],
        g: { x: [0, 10], y: [0, 100], xt: 2, yt: 20, pts: [[1, 22], [2, 30], [2.5, 38], [3, 35], [4, 48], [4.5, 50], [5, 58], [6, 62], [6.5, 70], [7, 68], [8, 80], [9, 86]].map(([x, y]) => [x, y, "", 0]), fns: [{ f: (x) => 15 + 7.9 * x, c: 1, dash: 1 }], txt: [[9.9, 4, ["oriau", "hours"], 3, "end"], [0.2, 95, ["sgôr", "score"], 3, "start"]] } },
      T(R`**Pwysig:** dydy cydberthyniad **ddim** yn profi bod un peth yn **achosi** y llall. Gall trydydd peth achosi'r ddau, neu gall fod yn gyd-ddigwyddiad.`, R`**Important:** correlation does **not** prove that one thing **causes** the other. A third thing could cause both, or it could be a coincidence.`),
      MC(R`Mae cydberthyniad positif rhwng gwerthiant eli haul a gwerthiant hufen iâ. Pam?`, R`There is positive correlation between sun cream sales and ice-cream sales. Why?`, OB([R`Mae tywydd poeth yn achosi'r ddau`, R`Mae eli haul yn achosi i bobl brynu hufen iâ`, R`Mae hufen iâ yn achosi llosg haul`], [R`Hot weather causes both`, R`Sun cream causes people to buy ice cream`, R`Ice cream causes sunburn`]),
        R`Mae'r ddau'n cael eu hachosi gan drydydd ffactor: tywydd poeth.`, R`Both are caused by a third factor: hot weather.`)),
    P("Defnyddio llinell ffit orau", "Using a line of best fit",
      T(R`Lluniwch y **llinell ffit orau** yn syth, drwy ganol y pwyntiau, gyda thua'r un nifer bob ochr (does dim rhaid iddi fynd drwy'r tarddbwynt). Yna darllenwch i fyny ac ar draws i **amcangyfrif**.`, R`Draw the **line of best fit** straight, through the middle of the points, with about the same number on each side (it doesn't have to go through the origin). Then read up and across to **estimate**.`),
      T(R`Mae **rhyngosod** (amcangyfrif o fewn amrediad y data) yn eithaf dibynadwy. Mae **allosod** (y tu hwnt i'r data) yn annibynadwy, oherwydd efallai na fydd y patrwm yn parhau. Anwybyddwch allanolion wrth luniadu'r llinell.`, R`**Interpolation** (estimating within the range of the data) is fairly reliable. **Extrapolation** (beyond the data) is unreliable, because the pattern might not continue. Ignore outliers when drawing the line.`),
      EX(R`Llinell ffit orau ar gyfer y diagram yw $y = 15 + 7.9x$, lle $x$ yw oriau adolygu ($1$ i $9$). Amcangyfrifwch y sgôr ar gyfer $5.5$ awr, a rhowch sylw ar amcangyfrif ar gyfer $20$ awr.`, R`The line of best fit for the diagram is $y = 15 + 7.9x$, where $x$ is hours of revision ($1$ to $9$). Estimate the score for $5.5$ hours, and comment on an estimate for $20$ hours.`,
        [R`$15 + 7.9 \times 5.5 = 58.45$, tua $58$`, R`Mae $20$ awr ymhell y tu hwnt i'r data; byddai'n rhoi $173$, sy'n amhosibl os yw'r prawf allan o $100$. Allosod annibynadwy yw hyn.`],
        [R`$15 + 7.9 \times 5.5 = 58.45$, about $58$`, R`$20$ hours is far beyond the data; it would give $173$, which is impossible if the test is out of $100$. This is unreliable extrapolation.`]),
      MC(R`Beth yw rhyngosod?`, R`What is interpolation?`, OB([R`Amcangyfrif o fewn amrediad y data`, R`Amcangyfrif y tu hwnt i'r data`, R`Cael gwared ar allanolion`], [R`Estimating within the range of the data`, R`Estimating beyond the data`, R`Removing outliers`]),
        R`"Rhyng" yw "rhwng": o fewn y data.`, R`"Inter" means "between": within the data.`))
  ] };

  L["g-cumfreq"] = { parts: [
    P("Cromliniau amlder cronnus", "Cumulative frequency curves",
      T(R`Mae **amlder cronnus** yn gyfanswm rhedol: faint o werthoedd sydd hyd at bob terfan. Plotiwch bob cyfanswm rhedol yn erbyn **terfan uchaf** ei ddosbarth (nid y canolbwynt), a'u huno â chromlin lefn siâp S.`, R`**Cumulative frequency** is a running total: how many values there are up to each limit. Plot each running total against the **upper bound** of its class (not the midpoint), and join them with a smooth S-shaped curve.`,
        { key: [["Amlder cronnus", "Cumulative frequency", "Cyfanswm rhedol yr amlderau", "A running total of the frequencies"], ["Chwartel", "Quartile", "Gwerth chwarter neu dri chwarter ffordd drwy'r data", "The value a quarter or three quarters of the way through the data"], ["Amrediad rhyngchwartel", "Interquartile range", "CU $-$ CI: gwasgariad yr hanner canol", "UQ $-$ LQ: the spread of the middle half"]] }),
      { r: [R`Cromlin amlder cronnus ar gyfer $80$ gwerth. Canolrif ar $40$, CI ar $20$, CU ar $60$: darllenwch ar draws ac i lawr.`, R`A cumulative frequency curve for $80$ values. Median at $40$, LQ at $20$, UQ at $60$: read across and down.`],
        g: { x: [0, 100], y: [0, 85], xt: 20, yt: 20, fns: [{ f: (x) => 80 / (1 + Math.exp(-(x - 50) / 10)), from: 0, to: 100 }], lines: [[0, 40, 50, 40, 1, "dash"], [50, 40, 50, 0, 1, "dash"], [0, 20, 39, 20, 2, "dash"], [39, 20, 39, 0, 2, "dash"], [0, 60, 61, 60, 2, "dash"], [61, 60, 61, 0, 2, "dash"]], txt: [[50, 4, ["canolrif", "median"], 1], [39, -4, "CI|LQ".split("|"), 2], [61, -4, "CU|UQ".split("|"), 2]] } },
      EX(R`O'r gromlin uchod, darganfyddwch yr amrediad rhyngchwartel.`, R`From the curve above, find the interquartile range.`,
        [R`CI ar amlder cronnus $20$: tua $39$; CU ar $60$: tua $61$`, R`ARCh $= 61 - 39 = 22$`],
        [R`LQ at cumulative frequency $20$: about $39$; UQ at $60$: about $61$`, R`IQR $= 61 - 39 = 22$`]),
      MC(R`Wrth blotio amlder cronnus, ble ydych chi'n plotio'r dosbarth $20 \leqslant x < 30$?`, R`When plotting cumulative frequency, where do you plot the class $20 \leqslant x < 30$?`, O(R`Ar $30$`, R`Ar $25$`, R`Ar $20$`),
        R`Ar y terfan uchaf: erbyn $30$, mae pob gwerth yn y dosbarth wedi'i gyfrif.`, R`At the upper bound: by $30$, every value in the class has been counted.`)),
    P("Plotiau blwch a chymharu", "Box plots and comparing",
      T(R`Mae **plot blwch** yn crynhoi'r data gyda phum rhif: y lleiaf, y chwartel isaf, y canolrif, y chwartel uchaf a'r mwyaf. Mae'r blwch yn dangos yr hanner canol, ac mae'r llinell y tu mewn yn dangos y canolrif.`, R`A **box plot** summarises the data with five numbers: the minimum, lower quartile, median, upper quartile and maximum. The box shows the middle half, and the line inside shows the median.`),
      { r: [R`Dau blot blwch: mae gan A (glas) ganolrif uwch, ond mae gan B (coch) flwch culach, felly mae'n fwy cyson.`, R`Two box plots: A (blue) has a higher median, but B (red) has a narrower box, so it is more consistent.`],
        g: { x: [0, 60], y: [0, 4], xt: 10, yt: 1, H: 180, polys: [[[[22, 2.6], [40, 2.6], [40, 3.4], [22, 3.4]], 0, 0.2], [[[18, 0.6], [28, 0.6], [28, 1.4], [18, 1.4]], 1, 0.2]], lines: [[10, 3, 22, 3, 0], [40, 3, 52, 3, 0], [31, 2.6, 31, 3.4, 0, "thick"], [8, 1, 18, 1, 1], [28, 1, 45, 1, 1], [23, 0.6, 23, 1.4, 1, "thick"]], txt: [[3, 3, "A", 0], [3, 1, "B", 1]] } },
      EX(R`A: canolrif $31$, ARCh $18$. B: canolrif $23$, ARCh $10$. Cymharwch y ddau ddosraniad.`, R`A: median $31$, IQR $18$. B: median $23$, IQR $10$. Compare the two distributions.`,
        [R`Ar gyfartaledd, mae gwerthoedd A yn uwch (canolrif $31 > 23$)`, R`Mae B yn fwy cyson (ARCh $10 < 18$)`, R`Rhaid cymharu cyfartaledd **a** gwasgariad, yn y cyd-destun`],
        [R`On average, A's values are higher (median $31 > 23$)`, R`B is more consistent (IQR $10 < 18$)`, R`You must compare an average **and** a spread, in context`]),
      MC(R`Pam mae'r ARCh yn aml yn well na'r amrediad ar gyfer mesur gwasgariad?`, R`Why is the IQR often better than the range for measuring spread?`, OB([R`Dydy allanolion ddim yn effeithio arno`, R`Mae'n haws ei gyfrifo`, R`Mae bob amser yn fwy`], [R`Outliers don't affect it`, R`It is easier to work out`, R`It is always bigger`]),
        R`Mae'r ARCh yn defnyddio'r hanner canol yn unig, felly mae'n anwybyddu gwerthoedd eithafol.`, R`The IQR only uses the middle half, so it ignores extreme values.`))
  ] };

  L["g-histogram"] = { parts: [
    P("Dwysedd amlder", "Frequency density",
      T(R`**Haen Uwch.** Pan mae gan ddosbarthiadau **ledau gwahanol**, byddai siart bar arferol yn gamarweiniol: mae dosbarth llydan yn naturiol yn cynnwys mwy o werthoedd. Mewn **histogram**, yr **arwynebedd** sy'n cynrychioli'r amlder. Uchder pob bar yw'r **dwysedd amlder**: $\dfrac{\text{amlder}}{\text{lled y dosbarth}}$.`, R`**Higher tier.** When classes have **different widths**, an ordinary bar chart would be misleading: a wide class naturally holds more values. In a **histogram**, the **area** represents the frequency. The height of each bar is the **frequency density**: $\dfrac{\text{frequency}}{\text{class width}}$.`,
        { key: [["Histogram", "Histogram", "Diagram lle mae arwynebedd y barrau'n dangos amlder", "A diagram where bar area shows frequency"], ["Dwysedd amlder", "Frequency density", "Amlder $\\div$ lled y dosbarth", "Frequency $\\div$ class width"], ["Lled dosbarth", "Class width", "Terfan uchaf $-$ terfan isaf", "Upper bound $-$ lower bound"]] }),
      EX(R`Lluniwch y tabl ar gyfer histogram: $0 \leqslant t < 5$: $10$; $5 \leqslant t < 15$: $30$; $15 \leqslant t < 35$: $20$.`, R`Set up the table for a histogram: $0 \leqslant t < 5$: $10$; $5 \leqslant t < 15$: $30$; $15 \leqslant t < 35$: $20$.`,
        [R`Lledau: $5$, $10$, $20$`, R`Dwyseddau amlder: $10 \div 5 = 2$, $30 \div 10 = 3$, $20 \div 20 = 1$`],
        [R`Widths: $5$, $10$, $20$`, R`Frequency densities: $10 \div 5 = 2$, $30 \div 10 = 3$, $20 \div 20 = 1$`]),
      { r: [R`Yr histogram: mae gan y bar olaf yr amlder lleiaf ond un ($20$), ond dyma'r lletaf, felly mae'n isel.`, R`The histogram: the last bar has the second-lowest frequency ($20$), but it is the widest, so it is low.`],
        g: { x: [0, 35], y: [0, 3.5], xt: 5, yt: 0.5, bars: [[0, 5, 2, 0], [5, 15, 3, 0], [15, 35, 1, 0]], txt: [[34.5, 0.15, "t", 3, "end"], [0.4, 3.35, ["dwysedd amlder", "frequency density"], 3, "start"]] } },
      MC(R`Mae gan ddosbarth o led $8$ amlder $20$. Beth yw ei ddwysedd amlder?`, R`A class of width $8$ has frequency $20$. What is its frequency density?`, O(R`$2.5$`, R`$160$`, R`$0.4$`),
        R`$20 \div 8 = 2.5$.`, R`$20 \div 8 = 2.5$.`)),
    P("Darllen histogramau", "Reading histograms",
      T(R`I ddarganfod amlder o histogram, gweithiwch am yn ôl: **amlder $=$ dwysedd amlder $\times$ lled**, sef arwynebedd y bar. I amcangyfrif faint sydd mewn **rhan** o ddosbarth, tybiwch fod y gwerthoedd wedi'u gwasgaru'n gyfartal ar draws y bar.`, R`To find a frequency from a histogram, work backwards: **frequency $=$ frequency density $\times$ width**, which is the area of the bar. To estimate how many are in **part** of a class, assume the values are spread evenly across the bar.`),
      EX(R`O'r histogram uchod, amcangyfrifwch faint o werthoedd sydd rhwng $10$ a $25$.`, R`From the histogram above, estimate how many values are between $10$ and $25$.`,
        [R`$10$ i $15$: $3 \times 5 = 15$`, R`$15$ i $25$: $1 \times 10 = 10$`, R`Cyfanswm: tua $25$`],
        [R`$10$ to $15$: $3 \times 5 = 15$`, R`$15$ to $25$: $1 \times 10 = 10$`, R`Total: about $25$`]),
      MC(R`Mae bar histogram rhwng $40$ a $50$ gyda dwysedd amlder $1.8$. Beth yw'r amlder?`, R`A histogram bar is between $40$ and $50$ with frequency density $1.8$. What is the frequency?`, O(R`$18$`, R`$1.8$`, R`$0.18$`),
        R`$1.8 \times 10 = 18$.`, R`$1.8 \times 10 = 18$.`))
  ] };
})();
