// GCSE Computer Science, Unit 1 lessons: short steps, one idea at a time, worked examples and quick checks. Welsh is a first draft.
(() => {
  const R = String.raw;
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });
  const K = (...rows) => rows;

  L["gk-arch"] = { parts: [
    P("Y tu mewn i'r cyfrifiadur", "Inside the computer",
      T(R`Mae'r **famfwrdd** yn cysylltu pob rhan. Mae'r **CPU** yn gweithredu cyfarwyddiadau, mae'r **PSU** yn rhoi pŵer, mae'r **GPU** yn tynnu graffeg, ac mae **cardiau ehangu** yn ychwanegu nodweddion fel sain neu rwydweithio diwifr. Mae **porthladdoedd** (USB, HDMI, Ethernet) yn cysylltu dyfeisiau allanol.`, R`The **motherboard** connects every part. The **CPU** executes instructions, the **PSU** supplies power, the **GPU** draws graphics, and **expansion cards** add features such as sound or wireless networking. **Ports** (USB, HDMI, Ethernet) connect external devices.`,
        { key: K(["Mamfwrdd", "Motherboard", "Yn cysylltu'r cydrannau", "Connects the components"], ["PSU", "PSU", "Cyflenwad pŵer", "Power supply"], ["GPU", "GPU", "Prosesydd graffeg", "Graphics processor"]) }),
      T(R`Ym **mhensaernïaeth Von Neumann**, mae'r rhaglen a'r data yn rhannu'r un cof. Y tu mewn i'r CPU: yr **ALU** (cyfrifo a chymharu), y **CU** (rheoli a datgodio), y **storfa gudd** a'r **cofrestrau**: lleoliadau storio bach iawn, cyflym iawn.`, R`In **Von Neumann architecture**, the program and data share the same memory. Inside the CPU: the **ALU** (calculates and compares), the **CU** (controls and decodes), the **cache** and the **registers**: tiny, very fast storage locations.`),
      MC(R`Beth sy'n cael ei storio yn yr un cof mewn pensaernïaeth Von Neumann?`, R`What is stored in the same memory in Von Neumann architecture?`, [[R`Cyfarwyddiadau a data`, R`Instructions and data`], [R`Y GPU a'r PSU`, R`The GPU and the PSU`], [R`Y storfa gudd a ROM yn unig`, R`Only the cache and ROM`]],
        R`Dyma'r cysyniad rhaglen wedi'i storio.`, R`This is the stored-program concept.`)),
    P("Y cylch nôl–datgodio–gweithredu", "The fetch–decode–execute cycle",
      T(R`**Nôl:** mae'r cyfeiriad yn y **PC** yn cael ei gopïo i'r **MAR**; mae'r cyfarwyddyd yn y cyfeiriad hwnnw'n dod i'r **MDR**; mae'r PC yn cynyddu $1$; mae'r cyfarwyddyd yn symud i'r **CIR**. **Datgodio:** mae'r CU yn gweithio allan beth i'w wneud. **Gweithredu:** e.e. mae'r ALU yn adio ac mae'r canlyniad yn mynd i'r **ACC**.`, R`**Fetch:** the address in the **PC** is copied to the **MAR**; the instruction at that address comes into the **MDR**; the PC increments by $1$; the instruction moves to the **CIR**. **Decode:** the CU works out what to do. **Execute:** e.g. the ALU adds and the result goes into the **ACC**.`),
      T(R`**Perfformiad:** mae cloc cyflymach yn rhoi mwy o gylchoedd yr eiliad; mae mwy o **greiddiau** yn helpu dim ond os gellir rhannu'r gwaith; mae **storfa gudd** fwy yn golygu llai o aros am RAM. Mae cyflymder uwch yn defnyddio mwy o egni ac yn creu mwy o wres.`, R`**Performance:** a faster clock gives more cycles per second; more **cores** only help if the work can be split; a bigger **cache** means less waiting for RAM. Higher speed uses more energy and makes more heat.`),
      EX(R`Mae gan ddau liniadur yr un CPU $4$ craidd, ond mae gan un $8$ MB o storfa gudd a'r llall $16$ MB. Pa un sy'n debygol o fod yn gyflymach, a pham?`, R`Two laptops have the same $4$-core CPU, but one has $8$ MB of cache and the other $16$ MB. Which is likely to be faster, and why?`,
        [R`Yr un gyda $16$ MB.`, R`Gall ddal mwy o ddata a chyfarwyddiadau sy'n cael eu defnyddio'n aml yn agos at y CPU.`, R`Felly mae'n rhaid nôl o RAM arafach yn llai aml.`], [R`The one with $16$ MB.`, R`It can hold more frequently used data and instructions close to the CPU.`, R`So it has to fetch from slower RAM less often.`]))
  ] };

  L["gk-storage"] = { parts: [
    P("Cof cynradd", "Primary memory",
      T(R`Mae **RAM** yn dal y system weithredu, y rhaglenni sydd ar agor a'u data. Mae'n **anweddol**: mae'n colli popeth pan mae'r pŵer i ffwrdd. Mae **ROM** yn **anweddol** ac yn dal y rhaglen gychwyn. Pan fydd RAM yn llawn, mae'r system yn defnyddio **cof rhithwir** ar y ddisg, sy'n llawer arafach.`, R`**RAM** holds the operating system, open programs and their data. It is **volatile**: it loses everything when the power is off. **ROM** is **non-volatile** and holds the start-up program. When RAM is full, the system uses **virtual memory** on the disk, which is much slower.`),
      MC(R`Mae cyfrifiadur yn arafu'n fawr pan mae llawer o dabiau ar agor. Beth yw'r esboniad tebygol?`, R`A computer slows down a lot when many tabs are open. What is the likely explanation?`, [[R`Mae RAM yn llawn, felly mae'n defnyddio cof rhithwir`, R`RAM is full, so it is using virtual memory`], [R`Mae ROM wedi'i ddileu`, R`ROM has been erased`], [R`Mae'r cloc wedi stopio`, R`The clock has stopped`]],
        R`Mae symud data i'r ddisg ac yn ôl yn araf.`, R`Moving data to the disk and back is slow.`)),
    P("Storfa eilaidd", "Secondary storage",
      T(R`**Magnetig** (HDD): platiau'n troelli a phen darllen; rhad am bob GB, capasiti mawr, ond yn fregus. **Cyflwr solet** (SSD, cardiau SD, cofion USB): dim rhannau symudol, cyflym, gwydn, ond drutach. **Optegol**: laser yn darllen disg; rhad i'w ddosbarthu ond capasiti bach. **Cwmwl**: hygyrch o unrhyw le ond yn dibynnu ar y rhyngrwyd a chwmni arall.`, R`**Magnetic** (HDD): spinning platters and a read head; cheap per GB, large capacity, but fragile. **Solid state** (SSD, SD cards, USB sticks): no moving parts, fast, durable, but more expensive. **Optical**: a laser reads a disc; cheap to distribute but small capacity. **Cloud**: accessible from anywhere but relies on the internet and another company.`,
        { key: K(["Capasiti", "Capacity", "Faint mae'n ei ddal", "How much it holds"], ["Gwydnwch", "Durability", "Gallu goroesi traul", "Surviving wear"], ["Cost am bob GB", "Cost per GB", "Pris $\\div$ capasiti", "Price $\\div$ capacity"]) }),
      EX(R`Mae ffotograffydd bywyd gwyllt yn gweithio yn yr awyr agored ac angen storio $256$ GB ar y camera. Pa storfa sy'n addas? Rhowch ddau reswm.`, R`A wildlife photographer works outdoors and needs to store $256$ GB in the camera. Which storage is suitable? Give two reasons.`,
        [R`Cerdyn SD (cyflwr solet).`, R`Gwydn: dim rhannau symudol, felly mae'n goroesi cael ei daro.`, R`Bach ac ysgafn, gyda digon o gapasiti ac yn gyflym i ysgrifennu lluniau.`], [R`An SD card (solid state).`, R`Durable: no moving parts, so it survives knocks.`, R`Small and light, with enough capacity and fast to write photos.`]))
  ] };

  L["gk-data"] = { parts: [
    P("Deuaidd a hecsadegol", "Binary and hexadecimal",
      T(R`Mewn beit, gwerthoedd lle'r didau yw $128, 64, 32, 16, 8, 4, 2, 1$. I drawsnewid **deuaidd → degol**, adiwch werthoedd y didau sy'n $1$. I fynd **degol → deuaidd**, tynnwch y gwerthoedd mwyaf sy'n ffitio, o'r chwith.`, R`In a byte, the bits' place values are $128, 64, 32, 16, 8, 4, 2, 1$. To convert **binary → denary**, add the values of the bits that are $1$. To go **denary → binary**, subtract the biggest values that fit, from the left.`),
      T(R`**Hecs** yn defnyddio $0$–$9$ ac A–F. Mae pob digid hecs yn cyfateb i **bedwar did**. Felly i fynd o ddeuaidd i hecs, rhannwch yn niblau o'r dde; i fynd o hecs i ddeuaidd, ysgrifennwch bob digid fel $4$ did.`, R`**Hex** uses $0$–$9$ and A–F. Each hex digit matches **four bits**. So to go from binary to hex, split into nibbles from the right; to go from hex to binary, write every digit as $4$ bits.`),
      EX(R`Trawsnewidiwch $201$ yn ddeuaidd $8$ did ac yna'n hecs.`, R`Convert $201$ to $8$-bit binary and then to hex.`,
        [R`$201 - 128 = 73$; $73 - 64 = 9$; $9 - 8 = 1$; $1 - 1 = 0$.`, R`Deuaidd: $11001001$.`, R`Niblau $1100 = \text{C}$, $1001 = 9$: hecs $\text{C9}$.`], [R`$201 - 128 = 73$; $73 - 64 = 9$; $9 - 8 = 1$; $1 - 1 = 0$.`, R`Binary: $11001001$.`, R`Nibbles $1100 = \text{C}$, $1001 = 9$: hex $\text{C9}$.`])),
    P("Adio, syflio ac unedau", "Addition, shifts and units",
      T(R`Adio deuaidd o'r dde, gan gario: $1 + 1 = 10$, $1 + 1 + 1 = 11$. Os oes cario allan o'r did chwith mewn rhif $8$ did, mae **gorlif** wedi digwydd: mae'r ateb dros $255$.`, R`Add binary from the right, carrying: $1 + 1 = 10$, $1 + 1 + 1 = 11$. If there is a carry out of the leftmost bit in an $8$-bit number, **overflow** has happened: the answer is over $255$.`),
      T(R`Mae **syfliad i'r chwith** o $1$ lle yn lluosi â $2$; mae **syfliad i'r dde** yn rhannu â $2$ (mae didau sy'n disgyn oddi ar y pen yn cael eu colli, felly mae'r ateb yn cael ei dalgrynnu i lawr). **Unedau:** $1$ KiB $= 1024$ beit, $1$ MiB $= 1024$ KiB, ac ati.`, R`A **left shift** of $1$ place multiplies by $2$; a **right shift** divides by $2$ (bits that fall off the end are lost, so the answer rounds down). **Units:** $1$ KiB $= 1024$ bytes, $1$ MiB $= 1024$ KiB, and so on.`),
      MC(R`Beth yw $00011100$ ar ôl syfliad rhifyddol $2$ le i'r dde?`, R`What is $00011100$ after an arithmetic shift of $2$ places right?`, [[R`$00000111$`, R`$00000111$`], [R`$01110000$`, R`$01110000$`], [R`$00001110$`, R`$00001110$`]],
        R`$28 \div 4 = 7$.`, R`$28 \div 4 = 7$.`))
  ] };

  L["gk-media"] = { parts: [
    P("Nodau a delweddau", "Characters and images",
      T(R`Mae pob nod yn cael ei storio fel cod rhif. Mae **ASCII** yn defnyddio $7$ did ar gyfer $128$ nod Saesneg; mae **Unicode** yn defnyddio mwy o ddidau i gynnwys llythrennau pob iaith, symbolau ac emoji. Mae'r codau ar gyfer llythrennau mewn **trefn**, felly gellir cyfrifo un cod o un arall.`, R`Every character is stored as a number code. **ASCII** uses $7$ bits for $128$ English characters; **Unicode** uses more bits to include every language's letters, symbols and emoji. The codes for letters are in **order**, so one code can be worked out from another.`),
      T(R`Mae delwedd **ddidfap** yn grid o bicseli. Maint $=$ **lled $\times$ uchder $\times$ dyfnder lliw** (mewn did). Mae dyblu'r dyfnder lliw yn dyblu'r maint; mae dyblu'r lled a'r uchder yn ei **bedairplygu**.`, R`A **bitmap** image is a grid of pixels. Size $=$ **width $\times$ height $\times$ colour depth** (in bits). Doubling the colour depth doubles the size; doubling the width and height **quadruples** it.`),
      EX(R`Mae eicon yn $32 \times 32$ picsel gyda $256$ lliw. Beth yw ei faint mewn beitiau?`, R`An icon is $32 \times 32$ pixels with $256$ colours. What is its size in bytes?`,
        [R`$256 = 2^8$, felly dyfnder lliw $= 8$ did.`, R`$32 \times 32 \times 8 = 8192$ did.`, R`$8192 \div 8 = 1024$ beit $= 1$ KiB.`], [R`$256 = 2^8$, so colour depth $= 8$ bits.`, R`$32 \times 32 \times 8 = 8192$ bits.`, R`$8192 \div 8 = 1024$ bytes $= 1$ KiB.`])),
    P("Sain a chywasgu", "Sound and compression",
      T(R`Mae sain yn cael ei **samplu**: mae uchder y don yn cael ei fesur lawer gwaith yr eiliad (**cyfradd samplu**) a'i storio gyda nifer penodol o ddidau (**dyfnder didau**). Maint $=$ cyfradd $\times$ dyfnder didau $\times$ amser.`, R`Sound is **sampled**: the wave's height is measured many times a second (**sample rate**) and stored with a set number of bits (**bit depth**). Size $=$ rate $\times$ bit depth $\times$ time.`),
      T(R`Mae **cywasgu colledus** yn tynnu manylion na fydd pobl yn sylwi arnyn nhw (JPEG, MP3), felly mae ffeiliau'n llawer llai ond ni ellir cael y gwreiddiol yn ôl. Mae **cywasgu di-golled** yn dod o hyd i batrymau sy'n ailadrodd (ZIP, PNG) ac yn ail-greu'r ffeil yn union.`, R`**Lossy compression** removes detail people won't notice (JPEG, MP3), so files are much smaller but the original can't be got back. **Lossless compression** finds repeating patterns (ZIP, PNG) and rebuilds the file exactly.`),
      MC(R`Mae ffeil $12$ MB yn cael ei chywasgu i $3$ MB. Beth yw'r gymhareb cywasgu?`, R`A $12$ MB file is compressed to $3$ MB. What is the compression ratio?`, [[R`$4 : 1$`, R`$4 : 1$`], [R`$1 : 4$`, R`$1 : 4$`], [R`$9 : 1$`, R`$9 : 1$`]],
        R`Gwreiddiol $\div$ cywasgedig $= 12 \div 3 = 4$.`, R`Original $\div$ compressed $= 12 \div 3 = 4$.`))
  ] };

  L["gk-struct"] = { parts: [
    P("Araeau a chofnodion", "Arrays and records",
      T(R`Mae **arae** yn dal llawer o werthoedd o'r **un math** o dan un enw, gyda mynegai o $0$. Mae arae **2D** fel tabl: ⟦marks[pupil][test]⟧. Mae **cofnod** yn grwpio **meysydd** gwahanol am un peth: enw (llinyn), oed (cyfanrif), wedi talu (Boolean).`, R`An **array** holds many values of the **same type** under one name, with an index from $0$. A **2D** array is like a table: ⟦marks[pupil][test]⟧. A **record** groups different **fields** about one thing: name (string), age (integer), paid (Boolean).`),
      EX(R`Dyluniwch gofnod ar gyfer llyfr mewn llyfrgell ysgol.`, R`Design a record for a book in a school library.`,
        [R`⟦ISBN⟧: llinyn ($13$ nod, gan y gall ddechrau gyda $0$).`, R`⟦Title⟧: llinyn; ⟦Year⟧: cyfanrif; ⟦OnLoan⟧: Boolean.`], [R`⟦ISBN⟧: string ($13$ characters, as it can start with $0$).`, R`⟦Title⟧: string; ⟦Year⟧: integer; ⟦OnLoan⟧: Boolean.`])),
    P("Systemau awtomataidd", "Automated systems",
      T(R`Mae system awtomataidd yn **synhwyro** (synwyryddion), yn **penderfynu** (prosesydd yn cymharu â gwerth targed), ac yn **gweithredu** (actiwaduron). Mae'r effaith yn cael ei mesur eto: **adborth**. E.e. thermostat: synhwyrydd tymheredd → rheolydd → gwresogydd → tymheredd newydd.`, R`An automated system **senses** (sensors), **decides** (a processor compares with a target value), and **acts** (actuators). The effect is measured again: **feedback**. E.g. a thermostat: temperature sensor → controller → heater → new temperature.`),
      T(R`Mae **AI** yn gadael i systemau ddysgu o ddata. Materion: **rhagfarn** yn y data, **atebolrwydd** (pwy sy'n gyfrifol am gamgymeriad car heb yrrwr?), **swyddi**, **preifatrwydd** a **thryloywder** (pam gwnaeth y system y penderfyniad?).`, R`**AI** lets systems learn from data. Issues: **bias** in the data, **accountability** (who is responsible for a driverless car's mistake?), **jobs**, **privacy** and **transparency** (why did the system make the decision?).`),
      MC(R`Mewn system dyfrhau awtomatig, beth yw'r synhwyrydd lleithder pridd?`, R`In an automatic watering system, what is the soil moisture sensor?`, [[R`Mewnbwn`, R`An input`], [R`Actiwadur`, R`An actuator`], [R`Rheolydd`, R`A controller`]],
        R`Mae'n mesur, nid yn gweithredu.`, R`It measures, it doesn't act.`))
  ] };

  L["gk-net"] = { parts: [
    P("Mathau o rwydweithiau a thopolegau", "Network types and topologies",
      T(R`**LAN**: ardal fach, caledwedd yn eiddo i'r sefydliad. **WAN**: dros ardal eang, yn defnyddio llinellau cwmnïau telathrebu (y rhyngrwyd yw'r WAN mwyaf). **Topoleg seren**: pob dyfais â chebl i **switsh**; os yw un cebl yn torri, dim ond un ddyfais sy'n cael ei heffeithio. **Rhwyll**: llawer o lwybrau, felly mae'n parhau i weithio os yw cysylltiad yn methu.`, R`**LAN**: small area, hardware owned by the organisation. **WAN**: over a wide area, using telecoms companies' lines (the internet is the biggest WAN). **Star topology**: every device cabled to a **switch**; if one cable breaks, only one device is affected. **Mesh**: many routes, so it keeps working if a link fails.`),
      MC(R`Pa ddyfais sy'n anfon data i'r ddyfais gywir yn unig mewn LAN seren, yn lle i bawb?`, R`Which device sends data only to the right device in a star LAN, instead of to everyone?`, [[R`Switsh`, R`A switch`], [R`Both`, R`A hub`], [R`Modem`, R`A modem`]],
        R`Mae switsh yn dysgu cyfeiriadau'r dyfeisiau; mae both yn darlledu i bawb.`, R`A switch learns the devices' addresses; a hub broadcasts to everyone.`)),
    P("Protocolau a phecynnau", "Protocols and packets",
      T(R`**Protocol** yw set o reolau cytûn. Mae **TCP** yn rhannu data'n becynnau ac yn eu gwirio; mae **IP** yn rhoi cyfeiriad ac yn llwybro; mae **HTTPS** yn anfon tudalennau gwe wedi'u hamgryptio; mae **DNS** yn troi enwau'n gyfeiriadau IP.`, R`A **protocol** is a set of agreed rules. **TCP** splits data into packets and checks them; **IP** addresses and routes; **HTTPS** sends encrypted web pages; **DNS** turns names into IP addresses.`),
      T(R`Mewn **newid pecynnau**, mae pob pecyn yn teithio ar ei ben ei hun. Mae llwybryddion yn dewis y llwybr **cost isaf** ar y pryd (cost $=$ e.e. oedi neu draffig). Ar y diwedd, mae TCP yn ail-drefnu'r pecynnau ac yn gofyn am rai coll eto.`, R`In **packet switching**, each packet travels on its own. Routers pick the **lowest-cost** route at the time (cost $=$ e.g. delay or traffic). At the end, TCP reorders the packets and asks again for any missing ones.`),
      EX(R`Llwybrau o A i E: A–B ($2$), B–E ($6$), A–C ($3$), C–D ($1$), D–E ($2$), A–E ($9$). Beth yw'r llwybr cost isaf?`, R`Routes from A to E: A–B ($2$), B–E ($6$), A–C ($3$), C–D ($1$), D–E ($2$), A–E ($9$). What is the lowest-cost route?`,
        [R`A–B–E: $2 + 6 = 8$.`, R`A–C–D–E: $3 + 1 + 2 = 6$.`, R`A–E: $9$. Y gorau yw A–C–D–E, cost $6$.`], [R`A–B–E: $2 + 6 = 8$.`, R`A–C–D–E: $3 + 1 + 2 = 6$.`, R`A–E: $9$. The best is A–C–D–E, cost $6$.`]))
  ] };

  L["gk-cyber"] = { parts: [
    P("Bygythiadau", "Threats",
      T(R`**Maleiswedd** yw meddalwedd niweidiol: firysau, mwydod, ceffylau Troea, meddalwedd wystlo ac ysbïwedd. **Peirianneg gymdeithasol** yn twyllo **pobl** yn hytrach na thorri'r dechnoleg: gwe-rwydo, esgus, abwyd, dynwared. Pobl yw'r rhan wannaf o lawer o systemau.`, R`**Malware** is harmful software: viruses, worms, trojans, ransomware and spyware. **Social engineering** tricks **people** rather than breaking the technology: phishing, pretexting, baiting, impersonation. People are the weakest part of many systems.`),
      T(R`Mae **grym llwyr** yn rhoi cynnig ar gyfrineiriau dro ar ôl tro; mae **stwffio manylion** yn defnyddio cyfrineiriau wedi'u dwyn o wefan arall. Mae **DDoS** yn gorlwytho gweinydd. Mae **chwistrellu SQL** yn rhoi gorchmynion SQL mewn blwch mewnbwn. Mae **dyn yn y canol** yn rhyng-gipio traffig rhwng dau barti.`, R`**Brute force** tries passwords over and over; **credential stuffing** uses passwords stolen from another site. **DDoS** floods a server. **SQL injection** puts SQL commands in an input box. **Man-in-the-middle** intercepts traffic between two parties.`),
      MC(R`Mae cof USB gyda'r label "Cyflogau 2027" yn cael ei adael ym maes parcio cwmni. Pa ymosodiad yw hwn?`, R`A USB stick labelled "Salaries 2027" is left in a company car park. Which attack is this?`, [[R`Abwyd`, R`Baiting`], [R`DDoS`, R`DDoS`], [R`Grym llwyr`, R`Brute force`]],
        R`Mae'n dibynnu ar chwilfrydedd i wneud i rywun ei blygio i mewn.`, R`It relies on curiosity to get someone to plug it in.`)),
    P("Amddiffyn", "Protection",
      T(R`**Technegol:** wal dân, gwrth-faleiswedd, amgryptio, diweddariadau, lefelau mynediad (dim ond beth sydd ei angen ar bob defnyddiwr), dilysu aml-ffactor, copïau wrth gefn rheolaidd (gan gynnwys copi oddi ar y safle). **Proses:** profion treiddio, fforensig rhwydwaith ar ôl ymosodiad, **diogel o'r dechrau** wrth ddylunio. **Pobl:** hyfforddiant.`, R`**Technical:** firewall, anti-malware, encryption, updates, access levels (only what each user needs), multi-factor authentication, regular backups (including an off-site copy). **Process:** penetration testing, network forensics after an attack, **secure by design** when designing. **People:** training.`),
      EX(R`Mae ysgol yn poeni am feddalwedd wystlo. Rhowch ddau fesur ac esboniwch sut mae pob un yn helpu.`, R`A school is worried about ransomware. Give two measures and explain how each helps.`,
        [R`Copïau wrth gefn rheolaidd, oddi ar y rhwydwaith: gellir adfer ffeiliau heb dalu.`, R`Hyfforddiant gwe-rwydo i staff: llai tebygol o agor yr atodiad sy'n gosod y maleiswedd.`], [R`Regular backups, off the network: files can be restored without paying.`, R`Phishing training for staff: less likely to open the attachment that installs the malware.`]))
  ] };

  L["gk-algo"] = { parts: [
    P("Ffug-god a siartiau llif", "Pseudocode and flowcharts",
      T(R`Mae pob algorithm wedi'i adeiladu o **ddilyniant**, **dewis** ac **iteru**. Mewn ffug-god:
~~~
input mark
if mark >= 50 then
    output "Pass"
else
    output "Fail"
end if
~~~
Mewn siart lif: paralelogram ar gyfer mewnbwn ac allbwn, diemwnt ar gyfer y penderfyniad.`, R`Every algorithm is built from **sequence**, **selection** and **iteration**. In pseudocode:
~~~
input mark
if mark >= 50 then
    output "Pass"
else
    output "Fail"
end if
~~~
In a flowchart: a parallelogram for input and output, a diamond for the decision.`),
      MC(R`Rydych chi'n gwybod bod angen gofyn am $30$ marc yn union. Pa ddolen sydd orau?`, R`You know exactly $30$ marks need to be asked for. Which loop is best?`, [[R`⟦for i = 1 to 30⟧`, R`⟦for i = 1 to 30⟧`], [R`⟦while mark <> -1⟧`, R`⟦while mark <> -1⟧`], [R`⟦if mark > 30⟧`, R`⟦if mark > 30⟧`]],
        R`Nifer hysbys: dolen wedi'i rheoli gan gyfrif.`, R`A known number: a count-controlled loop.`)),
    P("Olrhain algorithm", "Tracing an algorithm",
      T(R`Mae **tabl olrhain** yn rhoi colofn i bob newidyn. Ewch drwy'r algorithm un llinell ar y tro ac ysgrifennwch werth newydd bob tro mae newidyn yn newid. Mae'n dangos beth yw'r allbwn ac yn dal gwallau rhesymeg.`, R`A **trace table** gives each variable a column. Go through the algorithm one line at a time and write a new value each time a variable changes. It shows what the output is and catches logic errors.`),
      EX(R`Olrheiniwch: ⟦x = 1⟧, ⟦repeat⟧ ⟦x = x * 2 + 1⟧ ⟦until x > 20⟧, ⟦output x⟧.`, R`Trace: ⟦x = 1⟧, ⟦repeat⟧ ⟦x = x * 2 + 1⟧ ⟦until x > 20⟧, ⟦output x⟧.`,
        [R`x: $1 \to 3 \to 7 \to 15 \to 31$.`, R`$31 > 20$, felly mae'r ddolen yn stopio. Allbwn: $31$.`], [R`x: $1 \to 3 \to 7 \to 15 \to 31$.`, R`$31 > 20$, so the loop stops. Output: $31$.`]))
  ] };

  L["gk-search"] = { parts: [
    P("Chwilio", "Searching",
      T(R`Mae **chwiliad llinol** yn gwirio o'r dechrau hyd nes iddo ddod o hyd i'r eitem neu gyrraedd y diwedd. Mae **chwiliad deuaidd** ar restr **wedi'i threfnu**: cymharu â'r canol; os yw'r targed yn llai, cadw'r hanner chwith; os yn fwy, y dde; ailadrodd. Mae pob cam yn haneru'r rhestr.`, R`A **linear search** checks from the start until it finds the item or reaches the end. A **binary search** is on a **sorted** list: compare with the middle; if the target is smaller, keep the left half; if bigger, the right; repeat. Each step halves the list.`),
      MC(R`Ar y mwyaf, faint o gymariaethau sydd eu hangen mewn chwiliad deuaidd o $1000$ eitem?`, R`At most, how many comparisons does a binary search of $1000$ items need?`, [[R`Tua $10$`, R`About $10$`], [R`$500$`, R`$500$`], [R`$1000$`, R`$1000$`]],
        R`$2^{10} = 1024$, felly mae $10$ haneriad yn ddigon.`, R`$2^{10} = 1024$, so $10$ halvings are enough.`)),
    P("Trefnu a dilysu", "Sorting and validation",
      T(R`**Swigod**: cyfnewid parau drws nesaf; mae'r mwyaf yn "swigo" i'r diwedd bob tramwyfa. **Dewis**: chwilio am y lleiaf a'i roi yn ei le. **Mewnosod**: fel trefnu cardiau yn eich llaw: cymryd y nesaf a'i lithro i'w le.`, R`**Bubble**: swap neighbouring pairs; the largest "bubbles" to the end each pass. **Selection**: search for the smallest and put it in place. **Insertion**: like sorting cards in your hand: take the next and slide it into place.`),
      T(R`Mae **dilysu** yn gwirio bod data'n **rhesymol** (amrediad, math, hyd, presenoldeb, fformat). Mae **gwirio** yn gwirio bod data wedi'i **gopïo'n gywir** (mewnbynnu dwbl, gwirio ar y sgrin). Gall oed o $16$ basio dilysu ond bod yn anghywir o hyd.`, R`**Validation** checks data is **reasonable** (range, type, length, presence, format). **Verification** checks data was **copied correctly** (double entry, screen check). An age of $16$ can pass validation but still be wrong.`),
      EX(R`Dangoswch drefnu mewnosod ar ⟦[6, 2, 9, 4]⟧.`, R`Show insertion sort on ⟦[6, 2, 9, 4]⟧.`,
        [R`Mewnosod 2: ⟦[2, 6, 9, 4]⟧.`, R`Mewnosod 9: ⟦[2, 6, 9, 4]⟧ (eisoes yn ei le).`, R`Mewnosod 4: ⟦[2, 4, 6, 9]⟧.`], [R`Insert 2: ⟦[2, 6, 9, 4]⟧.`, R`Insert 9: ⟦[2, 6, 9, 4]⟧ (already in place).`, R`Insert 4: ⟦[2, 4, 6, 9]⟧.`]))
  ] };

  L["gk-soft"] = { parts: [
    P("Ysgrifennu cod da", "Writing good code",
      T(R`Mae cod da yn **ddarllenadwy** (enwau clir, mewnoliad, sylwadau), yn **fodiwlaidd** (is-raglenni bach), yn **estynadwy** (hawdd ychwanegu ato) ac yn **gynaliadwy** (hawdd ei drwsio). Bydd rhywun arall, neu chi mewn chwe mis, yn ei ddarllen.`, R`Good code is **readable** (clear names, indentation, comments), **modular** (small subroutines), **extensible** (easy to add to) and **maintainable** (easy to fix). Someone else, or you in six months, will read it.`),
      MC(R`Pa enw newidyn sy'n hunan-ddogfennu orau?`, R`Which variable name is the most self-documenting?`, [[R`⟦ticketPrice⟧`, R`⟦ticketPrice⟧`], [R`⟦tp⟧`, R`⟦tp⟧`], [R`⟦x2⟧`, R`⟦x2⟧`]],
        R`Mae'r enw'n dweud beth mae'n ei ddal.`, R`The name says what it holds.`)),
    P("O god i gyfarwyddiadau peiriant", "From code to machine instructions",
      T(R`Dim ond **cod peiriant** mae'r CPU yn ei ddeall. Mae **casglydd** yn cyfieithu'r rhaglen gyfan unwaith; mae **dehonglydd** yn cyfieithu a rhedeg fesul llinell; mae **cydosodydd** yn cyfieithu iaith gydosod. Camau casglu: geirfaol → cystrawen → semantig → cynhyrchu cod → optimeiddio.`, R`The CPU only understands **machine code**. A **compiler** translates the whole program once; an **interpreter** translates and runs line by line; an **assembler** translates assembly language. Compilation stages: lexical → syntax → semantic → code generation → optimisation.`),
      EX(R`Nodwch y math o wall: (a) ⟦prnt("Helo")⟧ (b) rhannu â newidyn sy'n sero (c) ⟦area = width + height⟧ ar gyfer petryal.`, R`Identify the type of error: (a) ⟦prnt("Hello")⟧ (b) dividing by a variable that is zero (c) ⟦area = width + height⟧ for a rectangle.`,
        [R`(a) cystrawen: gair allweddol wedi'i gamsillafu.`, R`(b) amser rhedeg: mae'n chwalu wrth redeg.`, R`(c) rhesymeg: mae'n rhedeg ond yr ateb yn anghywir (dylai fod ⟦*⟧).`], [R`(a) syntax: misspelled keyword.`, R`(b) runtime: it crashes while running.`, R`(c) logic: it runs but the answer is wrong (should be ⟦*⟧).`]))
  ] };

  L["gk-logic"] = { parts: [
    P("AND, OR, NOT ac XOR", "AND, OR, NOT and XOR",
      T(R`Mae gweithredwyr rhesymegol yn gweithio ar werthoedd **gwir** ($1$) a **gau** ($0$). **AND**: y ddau yn wir. **OR**: o leiaf un yn wir. **NOT**: y gwrthwyneb. **XOR**: un neu'r llall, **ond nid y ddau**.`, R`Logical operators work on **true** ($1$) and **false** ($0$) values. **AND**: both true. **OR**: at least one true. **NOT**: the opposite. **XOR**: one or the other, **but not both**.`,
        { key: K(["AND", "AND", "1 os yw'r ddau yn 1", "1 if both are 1"], ["OR", "OR", "1 os yw un o leiaf yn 1", "1 if at least one is 1"], ["XOR", "XOR", "1 os ydyn nhw'n wahanol", "1 if they differ"]) }),
      MC(R`Pa weithredwr sy'n rhoi $1$ ar gyfer $(0, 1)$ a $(1, 0)$ yn unig?`, R`Which operator gives $1$ for $(0, 1)$ and $(1, 0)$ only?`, [[R`XOR`, R`XOR`], [R`OR`, R`OR`], [R`AND`, R`AND`]],
        R`Mae OR hefyd yn rhoi $1$ ar gyfer $(1, 1)$.`, R`OR also gives $1$ for $(1, 1)$.`)),
    P("Tablau gwirionedd ar gyfer mynegiadau", "Truth tables for expressions",
      T(R`Ysgrifennwch bob cyfuniad o fewnbynnau yn nhrefn gyfrif ddeuaidd ($00, 01, 10, 11$), yna gwnewch golofn ar gyfer pob rhan o'r mynegiad, o'r tu mewn allan.`, R`Write every input combination in binary counting order ($00, 01, 10, 11$), then make a column for each part of the expression, from the inside out.`),
      EX(R`Cwblhewch y tabl gwirionedd ar gyfer ⟦NOT A AND B⟧.`, R`Complete the truth table for ⟦NOT A AND B⟧.`,
        [R`| A | B | NOT A | NOT A AND B |
|---|---|---|---|
| 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 |`, R`Mae'n wir dim ond pan fo A $= 0$ a B $= 1$.`], [R`| A | B | NOT A | NOT A AND B |
|---|---|---|---|
| 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 |`, R`It is true only when A $= 0$ and B $= 1$.`]))
  ] };

  L["gk-os"] = { parts: [
    P("Beth mae'r system weithredu'n ei wneud", "What the operating system does",
      T(R`Mae'r system weithredu'n eistedd rhwng y defnyddiwr, y rhaglenni a'r caledwedd. Mae'n rheoli'r **CPU** (amserlennu ac amldasgio), y **cof** (pa raglen sy'n cael pa ran o RAM), y **storfa** (ffeiliau a ffolderi), **dyfeisiau ymylol** (drwy yrwyr), y **rhyngwyneb** a **diogelwch** (cyfrifon a chaniatâd).`, R`The operating system sits between the user, the programs and the hardware. It manages the **CPU** (scheduling and multitasking), **memory** (which program gets which part of RAM), **storage** (files and folders), **peripherals** (through drivers), the **interface** and **security** (accounts and permissions).`),
      MC(R`Mae'r bysellfwrdd yn anfon signal i'r CPU pan mae allwedd yn cael ei phwyso. Beth yw enw'r signal?`, R`The keyboard sends a signal to the CPU when a key is pressed. What is the signal called?`, [[R`Ymyriad`, R`An interrupt`], [R`Gyrrwr`, R`A driver`], [R`Cyfleustod`, R`A utility`]],
        R`Mae'r CPU yn oedi i ddelio â'r digwyddiad.`, R`The CPU pauses to deal with the event.`)),
    P("Meddalwedd cyfleustod", "Utility software",
      T(R`Mae **cyfleustodau** yn cadw'r system yn iach: **gwrth-faleiswedd** (sganio a chwarantîn), **dad-ddarnio** (ar HDD yn unig), **cywasgu**, **copïau wrth gefn** (**llawn**: popeth; **cynyddol**: dim ond yr hyn sydd wedi newid: cyflymach ond angen y gadwyn gyfan i adfer), **amgryptio** a **glanhau disg**.`, R`**Utilities** keep the system healthy: **anti-malware** (scan and quarantine), **defragmentation** (on an HDD only), **compression**, **backups** (**full**: everything; **incremental**: only what has changed: faster but needs the whole chain to restore), **encryption** and **disk clean-up**.`),
      EX(R`Mae busnes yn gwneud copi llawn ar ddydd Sul a chopïau cynyddol bob dydd arall. Mae'r ddisg yn methu ddydd Mercher. Beth sydd ei angen i adfer?`, R`A business makes a full backup on Sunday and incremental backups every other day. The disk fails on Wednesday. What is needed to restore?`,
        [R`Copi llawn dydd Sul.`, R`Yna cynyddol dydd Llun, dydd Mawrth (a dydd Mercher os oedd wedi'i wneud), yn eu trefn.`], [R`Sunday's full backup.`, R`Then Monday's, Tuesday's (and Wednesday's if it was made) incrementals, in order.`]))
  ] };

  L["gk-sdlc"] = { parts: [
    P("Camau'r cylch bywyd", "The stages of the life cycle",
      T(R`Mae system yn fwy na meddalwedd: mae'n cynnwys caledwedd, **pobl**, **prosesau** a **data**. Camau: **dichonoldeb** → **dadansoddi** (beth sydd ei angen?) → **dylunio** (sgriniau, data, algorithmau) → **gweithredu** (codio) → **profi** → **lleoli** (gosod a hyfforddi) → **cynnal a chadw**.`, R`A system is more than software: it includes hardware, **people**, **processes** and **data**. Stages: **feasibility** → **analysis** (what is needed?) → **design** (screens, data, algorithms) → **implementation** (coding) → **testing** → **deployment** (installing and training) → **maintenance**.`),
      MC(R`Pa ddull ymchwilio sy'n cyrraedd y nifer fwyaf o ddefnyddwyr yn gyflym?`, R`Which investigation method reaches the most users quickly?`, [[R`Holiadur`, R`A questionnaire`], [R`Cyfweliad`, R`An interview`], [R`Arsylwi`, R`Observation`]],
        R`Ond mae'r atebion yn llai manwl na chyfweliad.`, R`But the answers are less detailed than an interview.`)),
    P("Modelau datblygu", "Development models",
      T(R`**Rhaeadr**: camau mewn trefn, dogfennaeth dda, ond newidiadau'n ddrud yn hwyr. **Ystwyth**: sbrintiau o $1$–$4$ wythnos, fersiwn sy'n gweithio ar ôl pob un, y cleient yn rhoi adborth. **Iterus**: adeiladu–profi–gwella dro ar ôl tro. **Troellog**: iterus gyda **dadansoddi risg** ym mhob cylch.`, R`**Waterfall**: stages in order, good documentation, but late changes are expensive. **Agile**: sprints of $1$–$4$ weeks, a working version after each, the client gives feedback. **Iterative**: build–test–improve repeatedly. **Spiral**: iterative with **risk analysis** every loop.`),
      EX(R`Mae ysbyty eisiau system i reoli dosau meddyginiaeth. Mae'r gofynion yn sefydlog a rhaid i bob cam gael ei gofnodi'n llawn. Pa fodel ac am ba reswm?`, R`A hospital wants a system to manage medicine doses. The requirements are fixed and every stage must be fully recorded. Which model and why?`,
        [R`Rhaeadr.`, R`Gofynion clir a sefydlog; mae pob cam yn cael ei gwblhau a'i ddogfennu cyn y nesaf, sy'n bwysig ar gyfer system lle mae diogelwch yn hanfodol.`], [R`Waterfall.`, R`Clear, fixed requirements; each stage is finished and documented before the next, which matters for a safety-critical system.`]))
  ] };
})();
