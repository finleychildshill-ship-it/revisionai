// A level Computer Science lessons, Units 1 and 2: short steps, worked examples and quick checks. Welsh is a first draft.
(() => {
  const R = String.raw;
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });
  const C = (c) => "\n~~~\n" + c + "\n~~~\n";

  L["ak-hw"] = { parts: [
    P("Von Neumann, Harvard a bysiau", "Von Neumann, Harvard and buses",
      T(R`Mewn peiriant **Von Neumann**, mae cyfarwyddiadau a data yn rhannu un cof ac un set o fysiau, felly ni ellir nôl y ddau ar yr un pryd: y **dagfa**. Mae gan **Harvard** gofion ar wahân, felly gall nôl cyfarwyddyd tra bo data'n cael ei ddarllen. Mae'r **bws cyfeiriad** yn unffordd (CPU → cof); mae'r **bws data** yn ddwyffordd; mae'r **bws rheoli** yn cario signalau darllen/ysgrifennu, cloc ac ymyriadau.`, R`In a **Von Neumann** machine, instructions and data share one memory and one set of buses, so both can't be fetched at once: the **bottleneck**. **Harvard** has separate memories, so it can fetch an instruction while data is read. The **address bus** is one-way (CPU → memory); the **data bus** is two-way; the **control bus** carries read/write, clock and interrupt signals.`),
      EX(R`Mae gan CPU fws cyfeiriad $20$ llinell a phob lleoliad yn $1$ beit. Faint o gof y gall ei gyfeirio?`, R`A CPU has a $20$-line address bus and each location is $1$ byte. How much memory can it address?`,
        [R`$2^{20} = 1\,048\,576$ cyfeiriad.`, R`$\times 1$ beit $= 1$ MiB.`], [R`$2^{20} = 1\,048\,576$ addresses.`, R`$\times 1$ byte $= 1$ MiB.`])),
    P("Paralel a storfa", "Parallelism and storage",
      T(R`Mae **piblinellu** yn gorgyffwrdd camau: tra bo cyfarwyddyd $1$ yn gweithredu, mae $2$ yn cael ei ddatgodio a $3$ yn cael ei nôl. Mae **canghennau** yn gallu gorfodi'r biblinell i gael ei fflysio. Mae **SIMD** yn cymhwyso un cyfarwyddyd i lawer o ddata (graffeg); mae **MIMD** yn rhedeg cyfarwyddiadau gwahanol ar greiddiau gwahanol.`, R`**Pipelining** overlaps stages: while instruction $1$ executes, $2$ is decoded and $3$ fetched. **Branches** can force the pipeline to be flushed. **SIMD** applies one instruction to many data items (graphics); **MIMD** runs different instructions on different cores.`),
      MC(R`Mae ffeil fawr ar HDD wedi'i storio mewn $300$ darn gwasgaredig. Beth fydd yn ei chyflymu fwyaf?`, R`A large file on an HDD is stored in $300$ scattered pieces. What will speed it up most?`, [[R`Dad-ddarnio`, R`Defragmenting`], [R`Mwy o RAM`, R`More RAM`], [R`Cloc cyflymach`, R`A faster clock`]],
        R`Mae'r darnau'n cael eu rhoi gyda'i gilydd, felly mae'r pen yn chwilio llai.`, R`The pieces are put together, so the head seeks less.`))
  ] };

  L["ak-comms"] = { parts: [
    P("Moddau trosglwyddo", "Transmission modes",
      T(R`**Paralel:** llawer o wifrau, llawer o ddidau ar yr un pryd: cyflym dros bellter byr, ond **gwyriad** a **chroes-siarad** dros bellter hir. **Cyfresol:** un did ar y tro: dibynadwy dros bellter. **Syml** (teledu), **hanner deublyg** (radio CB), **deublyg llawn** (galwad ffôn).`, R`**Parallel:** many wires, many bits at once: fast over a short distance, but **skew** and **crosstalk** over a long one. **Serial:** one bit at a time: reliable over distance. **Simplex** (TV), **half duplex** (CB radio), **full duplex** (phone call).`),
      MC(R`Pam mae USB yn gyfresol er bod angen cyflymder uchel?`, R`Why is USB serial even though high speed is needed?`, [[R`Gall cyfresol redeg ar amledd uwch o lawer heb broblemau gwyriad, ac mae'r cebl yn deneuach`, R`Serial can run at a much higher frequency without skew problems, and the cable is thinner`], [R`Mae paralel yn anghyfreithlon`, R`Parallel is illegal`], [R`Mae cyfresol yn defnyddio mwy o wifrau`, R`Serial uses more wires`]],
        R`Gwyriad sy'n cyfyngu ar baralel cyflym.`, R`Skew limits fast parallel.`)),
    P("Protocolau a gwrthdrawiadau", "Protocols and collisions",
      T(R`Mae **TCP** yn sefydlu cysylltiad (ysgwyd llaw tair ffordd), yn rhifo ac yn cadarnhau pecynnau ac yn ail-anfon rhai coll. Mae **UDP** yn anfon heb gadarnhad: cyflymach, ond gall pecynnau gael eu colli. Ar gyfrwng a rennir, mae **CSMA/CD** yn canfod gwrthdrawiadau ac yn aros amser **ar hap** cyn ail-drio.`, R`**TCP** sets up a connection (three-way handshake), numbers and acknowledges packets and resends lost ones. **UDP** sends without acknowledgement: faster, but packets can be lost. On a shared medium, **CSMA/CD** detects collisions and waits a **random** time before retrying.`),
      EX(R`Dewiswch TCP neu UDP ar gyfer (a) lawrlwytho diweddariad meddalwedd (b) galwad fideo fyw.`, R`Choose TCP or UDP for (a) downloading a software update (b) a live video call.`,
        [R`(a) TCP: rhaid i bob beit gyrraedd yn gywir.`, R`(b) UDP: mae oedi'n waeth na cholli ffrâm achlysurol.`], [R`(a) TCP: every byte must arrive correctly.`, R`(b) UDP: delay is worse than an occasional lost frame.`]))
  ] };

  L["ak-logic1"] = { parts: [
    P("Masgio", "Masking",
      T(R`Mae masg yn gadael i chi newid neu brofi didau penodol. **AND** â masg: mae $0$ yn clirio, mae $1$ yn cadw. **OR**: mae $1$ yn gosod, mae $0$ yn cadw. **XOR**: mae $1$ yn gwrthdroi, mae $0$ yn cadw.`, R`A mask lets you change or test specific bits. **AND** with a mask: $0$ clears, $1$ keeps. **OR**: $1$ sets, $0$ keeps. **XOR**: $1$ toggles, $0$ keeps.`),
      EX(R`Mae cofrestr statws yn $01101101$. Cliriwch y pedwar did uchaf.`, R`A status register is $01101101$. Clear the top four bits.`,
        [R`Masg $00001111$ gydag AND.`, R`$01101101$ AND $00001111 = 00001101$.`], [R`Mask $00001111$ with AND.`, R`$01101101$ AND $00001111 = 00001101$.`])),
    P("Symleiddio mynegiadau", "Simplifying expressions",
      T(R`Defnyddiwch reolau fel $A + \bar{A} = 1$, $A \cdot 1 = A$ ac **amsugno** ($A + A \cdot B = A$). Ffactoriwch dermau cyffredin yn gyntaf. Gwiriwch eich ateb gyda thabl gwirionedd bach.`, R`Use rules like $A + \bar{A} = 1$, $A \cdot 1 = A$ and **absorption** ($A + A \cdot B = A$). Factor common terms first. Check your answer with a small truth table.`),
      MC(R`Beth yw $A \cdot B + A \cdot B \cdot C$?`, R`What is $A \cdot B + A \cdot B \cdot C$?`, [[R`$A \cdot B$`, R`$A \cdot B$`], [R`$A \cdot B \cdot C$`, R`$A \cdot B \cdot C$`], [R`$C$`, R`$C$`]],
        R`Amsugno: $X + X \cdot C = X$ gyda $X = A \cdot B$.`, R`Absorption: $X + X \cdot C = X$ with $X = A \cdot B$.`))
  ] };

  L["ak-datarep"] = { parts: [
    P("Cyflenwad dau", "Two's complement",
      T(R`Mewn cyflenwad dau $8$ did, gwerth lle'r did uchaf yw $-128$. I ddarllen rhif: adio gwerthoedd y didau, gyda'r cyntaf yn negatif. I wneud rhif negatif: ysgrifennu'r positif, **gwrthdroi** pob did, **adio $1$**. I dynnu: adio'r negatif.`, R`In $8$-bit two's complement, the top bit's place value is $-128$. To read a number: add the bit values, with the first one negative. To make a negative: write the positive, **invert** every bit, **add $1$**. To subtract: add the negative.`),
      EX(R`Cyfrifwch $45 - 60$ mewn cyflenwad dau $8$ did.`, R`Work out $45 - 60$ in $8$-bit two's complement.`,
        [R`$45 = 00101101$; $60 = 00111100$ → $-60 = 11000100$.`, R`$00101101 + 11000100 = 11110001$.`, R`$-128 + 64 + 32 + 16 + 1 = -15$.`], [R`$45 = 00101101$; $60 = 00111100$ → $-60 = 11000100$.`, R`$00101101 + 11000100 = 11110001$.`, R`$-128 + 64 + 32 + 16 + 1 = -15$.`])),
    P("Pwynt arnawf", "Floating point",
      T(R`Mae rhif pwynt arnawf yn **mantisa** $\times 2^{\text{esbonydd}}$. Mae'r mantisa yn ffracsiwn cyflenwad dau gyda'r pwynt ar ôl y did cyntaf ($0.1\ldots$ yw $+\frac{1}{2}$, $1.\ldots$ yw $-1$). Mae'r esbonydd yn dweud faint o leoedd i symud y pwynt (positif: i'r dde).`, R`A floating-point number is **mantissa** $\times 2^{\text{exponent}}$. The mantissa is a two's complement fraction with the point after the first bit ($0.1\ldots$ is $+\frac{1}{2}$, $1.\ldots$ is $-1$). The exponent says how many places to move the point (positive: to the right).`),
      MC(R`Mantisa $0.1100000$, esbonydd $1111$ ($-1$). Beth yw'r gwerth?`, R`Mantissa $0.1100000$, exponent $1111$ ($-1$). What is the value?`, [[R`$0.375$`, R`$0.375$`], [R`$1.5$`, R`$1.5$`], [R`$0.75$`, R`$0.75$`]],
        R`$0.11_2 = 0.75$; $\times 2^{-1} = 0.375$.`, R`$0.11_2 = 0.75$; $\times 2^{-1} = 0.375$.`))
  ] };

  L["ak-files"] = { parts: [
    P("Ffeiliau a chofnodion", "Files and records",
      T(R`Mae ffeil yn gasgliad o **gofnodion**, pob un o **feysydd**. Gyda chofnodion **hyd sefydlog**, safle cofnod $n$ (o $1$) $=$ $(n - 1) \times$ maint y cofnod, felly gellir neidio'n syth ato. Gyda **hyd amrywiol**, mae angen darllen o'r dechrau neu ddefnyddio mynegai.`, R`A file is a collection of **records**, each of **fields**. With **fixed-length** records, the position of record $n$ (from $1$) $=$ $(n - 1) \times$ record size, so you can jump straight to it. With **variable length**, you must read from the start or use an index.`),
      MC(R`Mae cyfradd taro'n uchel (bron pob cofnod yn cael ei brosesu). Pa drefniadaeth sydd orau?`, R`The hit rate is high (almost every record is processed). Which organisation is best?`, [[R`Dilyniannol`, R`Sequential`], [R`Stwnsh`, R`Hashed`], [R`Ar hap heb fynegai`, R`Random without an index`]],
        R`Darllen o'r dechrau i'r diwedd unwaith.`, R`Read from start to end once.`)),
    P("Diweddaru a diogelu", "Updating and protecting",
      T(R`Mewn **diweddariad swp dilyniannol**, mae'r ffeil drafodion yn cael ei threfnu i'r un drefn â'r feistr; mae'r ddwy'n cael eu darllen gyda'i gilydd a feistr **newydd** yn cael ei hysgrifennu. Cadw'r hen feistr a'r trafodion = copi wrth gefn **taid–tad–mab**.`, R`In a **sequential batch update**, the transaction file is sorted into the same order as the master; both are read together and a **new** master is written. Keeping the old master and transactions = a **grandfather–father–son** backup.`),
      EX(R`Mae'r feistr fab yn cael ei llygru. Sut mae ei hail-greu?`, R`The son master gets corrupted. How is it recreated?`,
        [R`Cymryd y feistr dad.`, R`Ail-redeg y diweddariad gyda'r ffeil drafodion a ddefnyddiwyd i greu'r mab.`], [R`Take the father master.`, R`Re-run the update with the transaction file used to create the son.`]))
  ] };

  L["ak-db"] = { parts: [
    P("Tablau ac allweddi", "Tables and keys",
      T(R`Mae cronfa ddata berthynol yn cadw data mewn **tablau** cysylltiedig. Mae'r **allwedd gynradd** yn unigryw ar gyfer pob rhes; mae **allwedd estron** yn cyfeirio at allwedd gynradd tabl arall. Mae **cyfanrwydd cyfeiriadol** yn golygu na all allwedd estron gyfeirio at rywbeth nad yw'n bodoli.`, R`A relational database keeps data in linked **tables**. The **primary key** is unique for each row; a **foreign key** refers to another table's primary key. **Referential integrity** means a foreign key can't refer to something that doesn't exist.`),
      MC(R`Mewn ⟦BOOKING(BookingID, CustomerID, Date)⟧, beth yw ⟦CustomerID⟧?`, R`In ⟦BOOKING(BookingID, CustomerID, Date)⟧, what is ⟦CustomerID⟧?`, [[R`Allwedd estron`, R`A foreign key`], [R`Allwedd gynradd`, R`A primary key`], [R`Mynegai`, R`An index`]],
        R`Mae'n cysylltu â thabl ⟦CUSTOMER⟧.`, R`It links to the ⟦CUSTOMER⟧ table.`)),
    P("Modelu E–R", "E–R modelling",
      T(R`Lluniwch bob **endid** fel blwch a'u cysylltu â llinellau sy'n dangos y berthynas (un-i-un, un-i-lawer, llawer-i-lawer). Mae'r ochr "lawer" yn cael yr allwedd estron. Rhaid torri llawer-i-lawer gydag **endid cysylltu**.`, R`Draw each **entity** as a box and join them with lines showing the relationship (one-to-one, one-to-many, many-to-many). The "many" side gets the foreign key. Many-to-many must be resolved with a **link entity**.`),
      EX(R`Mae actorion yn ymddangos mewn llawer o ffilmiau ac mae gan bob ffilm lawer o actorion. Dyluniwch y tablau.`, R`Actors appear in many films and each film has many actors. Design the tables.`,
        [R`⟦ACTOR(ActorID, Name)⟧, ⟦FILM(FilmID, Title)⟧.`, R`Endid cysylltu ⟦ROLE(ActorID, FilmID, Character)⟧ gydag allwedd gyfansawdd; dwy berthynas un-i-lawer.`], [R`⟦ACTOR(ActorID, Name)⟧, ⟦FILM(FilmID, Title)⟧.`, R`Link entity ⟦ROLE(ActorID, FilmID, Character)⟧ with a composite key; two one-to-many relationships.`]))
  ] };

  L["ak-os1"] = { parts: [
    P("Rheoli adnoddau", "Managing resources",
      T(R`Mae'r **cnewyllyn** yn rhannu'r CPU rhwng prosesau, yn rhoi cof i bob un (a'i ddiogelu), yn delio â dyfeisiau drwy yrwyr ac yn rheoli'r system ffeiliau. Mae ffeiliau mewn **coeden** o gyfeiriaduron; mae gan bob ffeil **briodoleddau** (perchennog, caniatâd, maint, dyddiadau).`, R`The **kernel** shares the CPU between processes, gives each memory (and protects it), handles devices through drivers and manages the file system. Files sit in a **tree** of directories; each file has **attributes** (owner, permissions, size, dates).`),
      MC(R`Pa fodd sydd ei angen ar system rheoli awtobeilot awyren?`, R`Which mode does an aircraft autopilot control system need?`, [[R`Rheolaeth amser real`, R`Real-time control`], [R`Swp`, R`Batch`], [R`Trafodion amser real`, R`Real-time transaction`]],
        R`Rhaid ymateb o fewn terfyn amser pendant.`, R`It must respond within a definite time limit.`)),
    P("Dylunio rhyngwynebau", "Designing interfaces",
      T(R`Mae HCI da yn **gyson**, yn rhoi **adborth**, yn **atal gwallau** (e.e. dewislen yn lle teipio), yn gweddu i **lefel sgil** y defnyddiwr ac yn **hygyrch** (darllenwyr sgrin, testun mawr, peidio â dibynnu ar liw).`, R`Good HCI is **consistent**, gives **feedback**, **prevents errors** (e.g. a menu instead of typing), suits the user's **skill level** and is **accessible** (screen readers, large text, not relying on colour).`),
      EX(R`Mae peiriant tocynnau mewn gorsaf yn cael ei ddefnyddio gan bawb. Rhowch dair nodwedd dylunio.`, R`A station ticket machine is used by everyone. Give three design features.`,
        [R`Botymau mawr ar sgrin gyffwrdd gydag ychydig o gamau.`, R`Dewis iaith (Cymraeg/Saesneg) a sain ar gyfer pobl â nam ar y golwg.`, R`Uchder addas i ddefnyddwyr cadair olwyn a negeseuon gwall clir.`], [R`Large touchscreen buttons with few steps.`, R`Language choice (Welsh/English) and audio for people with sight loss.`, R`A height suitable for wheelchair users and clear error messages.`]))
  ] };

  L["ak-algo1"] = { parts: [
    P("Cwmpas a pharamedrau", "Scope and parameters",
      T(R`Mae **trwy werth** yn pasio copi: mae newidiadau y tu mewn yn aros y tu mewn. Mae **trwy gyfeirnod** yn pasio'r cyfeiriad: mae newidiadau'n effeithio ar y gwreiddiol. Mae newidyn **lleol** yn bodoli tra bo'i is-raglen yn rhedeg (ei **oes**); mae un **byd-eang** yn bodoli am y rhaglen gyfan.`, R`**By value** passes a copy: changes inside stay inside. **By reference** passes the address: changes affect the original. A **local** variable exists while its subroutine runs (its **lifetime**); a **global** one exists for the whole program.`),
      MC(R`Mae ⟦procedure addTen(x)⟧ yn gwneud ⟦x = x + 10⟧. Os yw ⟦n = 5⟧ a ⟦x⟧ trwy werth, beth yw ⟦n⟧ ar ôl ⟦addTen(n)⟧?`, R`⟦procedure addTen(x)⟧ does ⟦x = x + 10⟧. If ⟦n = 5⟧ and ⟦x⟧ is by value, what is ⟦n⟧ after ⟦addTen(n)⟧?`, [[R`$5$`, R`$5$`], [R`$15$`, R`$15$`], [R`$10$`, R`$10$`]],
        R`Copi a gafodd ei newid.`, R`A copy was changed.`)),
    P("DIV, MOD a chywasgu", "DIV, MOD and compression",
      T(R`Mae ⟦n MOD 10⟧ yn rhoi'r digid olaf ac mae ⟦n DIV 10⟧ yn ei dynnu: patrwm i fynd drwy ddigidau rhif. Mae **RLE** yn disodli rhediad o'r un gwerth gyda chyfrif a'r gwerth: da ar gyfer delweddau gydag ardaloedd mawr o'r un lliw, gwael ar gyfer data heb ailadrodd.`, R`⟦n MOD 10⟧ gives the last digit and ⟦n DIV 10⟧ removes it: a pattern to go through a number's digits. **RLE** replaces a run of the same value with a count and the value: good for images with large areas of one colour, bad for data with no repetition.`),
      EX(R`Ysgrifennwch algorithm sy'n cyfrif digidau ⟦n⟧ (positif).`, R`Write an algorithm that counts the digits of ⟦n⟧ (positive).`,
        [R`⟦count = 0⟧; ⟦repeat⟧ ⟦n = n DIV 10⟧, ⟦count = count + 1⟧ ⟦until n = 0⟧.`, R`E.e. $472$: $47$, $4$, $0$ → $3$ digid.`], [R`⟦count = 0⟧; ⟦repeat⟧ ⟦n = n DIV 10⟧, ⟦count = count + 1⟧ ⟦until n = 0⟧.`, R`E.g. $472$: $47$, $4$, $0$ → $3$ digits.`]))
  ] };

  L["ak-prog1"] = { parts: [
    P("Patrymau", "Paradigms",
      T(R`**Gweithdrefnol:** rhestr o gamau mewn is-raglenni. **Wedi'i yrru gan ddigwyddiadau:** trinwyr yn aros am gliciau, amseryddion, negeseuon. **Gweledol:** blociau llusgo. **Iaith farcio:** yn disgrifio strwythur. **Gwrthrych-gyfeiriadol:** **dosbarthiadau** (glasbrintiau) a **gwrthrychau** (enghreifftiau) gyda **phriodoleddau** a **methodau**.`, R`**Procedural:** a list of steps in subroutines. **Event-driven:** handlers waiting for clicks, timers, messages. **Visual:** drag blocks. **Mark-up:** describes structure. **Object-oriented:** **classes** (blueprints) and **objects** (instances) with **attributes** and **methods**.`),
      MC(R`Mewn gêm, mae ⟦enemy1⟧ ac ⟦enemy2⟧ wedi'u creu o ⟦Enemy⟧. Beth ydyn nhw?`, R`In a game, ⟦enemy1⟧ and ⟦enemy2⟧ are created from ⟦Enemy⟧. What are they?`, [[R`Gwrthrychau`, R`Objects`], [R`Dosbarthiadau`, R`Classes`], [R`Methodau`, R`Methods`]],
        R`⟦Enemy⟧ yw'r dosbarth.`, R`⟦Enemy⟧ is the class.`)),
    P("O god ffynhonnell i raglen sy'n rhedeg", "From source code to a running program",
      T(R`**Geirfaol:** tocynnau a'r tabl symbolau. **Cystrawen:** gwirio'r rheolau gramadeg a llunio coeden ddosrannu. **Semantig:** gwirio mathau a datganiadau. **Cynhyrchu cod** ac **optimeiddio**. Yna mae'r **cysylltydd** yn ychwanegu llyfrgelloedd a'r **llwythwr** yn rhoi'r rhaglen yn y cof.`, R`**Lexical:** tokens and the symbol table. **Syntax:** check the grammar rules and build a parse tree. **Semantic:** check types and declarations. **Code generation** and **optimisation**. Then the **linker** adds libraries and the **loader** puts the program in memory.`),
      EX(R`Mae ⟦total = "5" * price⟧ yn achosi gwall mewn iaith gyda mathau caeth. Ym mha gam?`, R`⟦total = "5" * price⟧ causes an error in a strongly typed language. At which stage?`,
        [R`Mae'r gystrawen yn iawn (newidyn = mynegiad).`, R`Dadansoddi semantig: ni ellir lluosi llinyn â rhif.`], [R`The syntax is fine (variable = expression).`, R`Semantic analysis: a string can't be multiplied by a number.`]))
  ] };

  L["ak-sysan"] = { parts: [
    P("Dichonoldeb ac ymchwilio", "Feasibility and investigation",
      T(R`Mae astudiaeth **dichonoldeb** yn gofyn: a yw'n bosibl yn **dechnegol**, a yw'n werth yr arian (**economaidd**), a yw'n **gyfreithlon**, a fydd pobl yn ei ddefnyddio (**gweithredol**), ac a ellir ei wneud mewn pryd? Yna mae **ymchwilio** (cyfweliadau, holiaduron, arsylwi, dogfennau) yn dod o hyd i'r gofynion.`, R`A **feasibility** study asks: is it **technically** possible, is it worth the money (**economic**), is it **legal**, will people use it (**operational**), and can it be done in time? Then **investigation** (interviews, questionnaires, observation, documents) finds the requirements.`),
      MC(R`Mae staff yn dweud eu bod yn dilyn y broses ond mae'r dadansoddwr eisiau gweld beth sy'n digwydd go iawn. Pa ddull?`, R`Staff say they follow the process but the analyst wants to see what really happens. Which method?`, [[R`Arsylwi`, R`Observation`], [R`Holiadur`, R`Questionnaire`], [R`Darllen y llawlyfr`, R`Reading the manual`]],
        R`Gall yr hyn mae pobl yn ei ddweud fod yn wahanol i'r hyn maen nhw'n ei wneud.`, R`What people say can differ from what they do.`)),
    P("Newid drosodd a phrofi", "Changeover and testing",
      T(R`**Uniongyrchol:** rhad, cyflym, risg uchaf. **Paralel:** diogel, drud. **Peilot:** un safle'n gyntaf. **Fesul cam:** un modiwl ar y tro. Profi: **alffa** (mewnol), **beta** (defnyddwyr go iawn), **derbyn** (y cleient yn cytuno bod y gofynion wedi'u bodloni).`, R`**Direct:** cheap, quick, highest risk. **Parallel:** safe, expensive. **Pilot:** one site first. **Phased:** one module at a time. Testing: **alpha** (in-house), **beta** (real users), **acceptance** (the client agrees the requirements are met).`),
      EX(R`Mae banc gyda $500$ cangen yn cyflwyno system newydd. Argymhellwch ddull newid drosodd.`, R`A bank with $500$ branches introduces a new system. Recommend a changeover method.`,
        [R`Peilot mewn ychydig o ganghennau (efallai gyda rhedeg paralel yno).`, R`Mae problemau'n cael eu darganfod yn gynnar heb beryglu'r banc cyfan; yna cyflwyno i'r gweddill.`], [R`A pilot in a few branches (perhaps with parallel running there).`, R`Problems are found early without risking the whole bank; then roll out to the rest.`]))
  ] };

  L["ak-issues"] = { parts: [
    P("Mathau o feddalwedd a chymwysiadau", "Types of software and applications",
      T(R`**Pwrpasol:** yn ffitio'n union, ond drud ac araf i'w ddatblygu. **Oddi ar y silff:** rhad, ar gael nawr, wedi'i phrofi gan lawer, ond efallai ddim yn ffitio. **Ffynhonnell agored:** cod ar gael, gellir ei addasu. **Systemau arbenigol:** sylfaen wybodaeth (ffeithiau a rheolau) + peiriant casglu + rhyngwyneb (e.e. diagnosis).`, R`**Bespoke:** fits exactly, but expensive and slow to develop. **Off-the-shelf:** cheap, available now, tested by many, but may not fit. **Open source:** code available, can be modified. **Expert systems:** knowledge base (facts and rules) + inference engine + interface (e.g. diagnosis).`),
      MC(R`Pam mae rhagolygon y tywydd yn defnyddio uwchgyfrifiaduron?`, R`Why does weather forecasting use supercomputers?`, [[R`Mae'r modelau'n gwneud biliynau o gyfrifiadau ar ddata o filoedd o synwyryddion, ac mae angen yr ateb yn gyflym`, R`The models do billions of calculations on data from thousands of sensors, and the answer is needed fast`], [R`Maen nhw'n rhatach`, R`They are cheaper`], [R`Dim ond nhw sy'n gallu dangos mapiau`, R`Only they can show maps`]],
        R`Rhagolwg hwyr = diwerth.`, R`A late forecast = useless.`)),
    P("Y gyfraith a moeseg", "Law and ethics",
      T(R`**Diogelu Data:** data personol yn deg, yn gyfreithlon, yn gywir, yn ddiogel, ddim yn cael ei gadw'n hirach nag sydd angen; hawl gwrthrych i'w weld. **Camddefnyddio Cyfrifiaduron:** mynediad heb awdurdod; gyda bwriad i droseddu ymhellach; addasu heb awdurdod. **Hawlfraint:** meddalwedd a chynnwys. **Rhyddid Gwybodaeth:** cyrff cyhoeddus.`, R`**Data Protection:** personal data fair, lawful, accurate, secure, not kept longer than needed; the subject's right to see it. **Computer Misuse:** unauthorised access; with intent to commit further offences; unauthorised modification. **Copyright:** software and content. **Freedom of Information:** public bodies.`),
      EX(R`Mae ap ffitrwydd yn gwerthu data lleoliad defnyddwyr i hysbysebwyr heb ddweud wrthyn nhw. Trafodwch.`, R`A fitness app sells users' location data to advertisers without telling them. Discuss.`,
        [R`Cyfreithiol: yn torri diogelu data (dim sail gyfreithlon na thryloywder).`, R`Moesegol: torri ymddiriedaeth; gall data lleoliad ddatgelu ble mae pobl yn byw ac yn mynd; risg i ddiogelwch.`], [R`Legal: breaks data protection (no lawful basis or transparency).`, R`Ethical: breaks trust; location data can reveal where people live and go; a safety risk.`]))
  ] };

  L["ak-code"] = { parts: [
    P("Darllen cod fel arholwr", "Reading code like an examiner",
      T(R`Wrth olrhain, ysgrifennwch golofn i bob newidyn a newidiwch un gwerth ar y tro. Gwyliwch y **terfynau dolen**, **ble mae newidynnau'n cael eu cychwyn**, a'r gwahaniaeth rhwng ⟦<⟧ a ⟦<=⟧:` + C("count = 0\nfor i in range(1, 10, 2):\n    count += i\nprint(count)") + R`Mae ⟦i⟧ yn cymryd $1, 3, 5, 7, 9$, felly'r allbwn yw $25$.`, R`When tracing, write a column for each variable and change one value at a time. Watch the **loop limits**, **where variables are initialised**, and the difference between ⟦<⟧ and ⟦<=⟧:` + C("count = 0\nfor i in range(1, 10, 2):\n    count += i\nprint(count)") + R`⟦i⟧ takes $1, 3, 5, 7, 9$, so the output is $25$.`),
      MC(R`Beth yw ⟦len("Bore da")⟧?`, R`What is ⟦len("Bore da")⟧?`, [[R`$7$`, R`$7$`], [R`$6$`, R`$6$`], [R`$2$`, R`$2$`]],
        R`Mae'r bwlch yn cyfrif.`, R`The space counts.`)),
    P("Ysgrifennu ac addasu", "Writing and modifying",
      T(R`Yn yr arholiad, mae'n aml yn haws **addasu** cod sy'n bodoli na dechrau eto. Darllenwch y cod cyfan yn gyntaf, newidiwch y lleiaf posibl, profwch ar ôl pob newid a thynnwch sgrinlun o'r dystiolaeth.`, R`In the exam, it is often easier to **modify** existing code than start again. Read the whole code first, change as little as possible, test after each change and screenshot the evidence.`),
      EX(R`Addaswch ⟦for m in marks: total += m⟧ fel ei fod hefyd yn cyfrif sawl marc sydd dros $70$.`, R`Modify ⟦for m in marks: total += m⟧ so it also counts how many marks are over $70$.`,
        [R`Cyn y ddolen: ⟦high = 0⟧.`, R`Y tu mewn: ⟦if m > 70: high += 1⟧.`, R`Ar ôl y ddolen: ⟦print(total, high)⟧; profi gyda $70$ a $71$ (ffiniol).`], [R`Before the loop: ⟦high = 0⟧.`, R`Inside: ⟦if m > 70: high += 1⟧.`, R`After the loop: ⟦print(total, high)⟧; test with $70$ and $71$ (boundary).`]))
  ] };

  L["ak-design"] = { parts: [
    P("Dylunio cyn codio", "Designing before coding",
      T(R`Torrwch y broblem yn **is-raglenni** gydag un dasg yr un, dewiswch **strwythurau data** sy'n cyfateb i'r data (rhestr o gofnodion, geiriadur, arae 2D) a nodwch y **rhyngwyneb** ar gyfer pob is-raglen: enw, paramedrau, gwerth dychwelyd.`, R`Break the problem into **subroutines** with one job each, choose **data structures** that match the data (a list of records, a dictionary, a 2D array) and note the **interface** for each subroutine: name, parameters, return value.`),
      MC(R`Pa ffordd sydd orau i brofi'r brif raglen cyn i'r is-raglen ⟦calculatePrice()⟧ gael ei hysgrifennu?`, R`What is the best way to test the main program before the subroutine ⟦calculatePrice()⟧ is written?`, [[R`Bonyn sy'n dychwelyd pris sefydlog`, R`A stub that returns a fixed price`], [R`Aros nes ei bod yn barod`, R`Wait until it is ready`], [R`Dileu'r alwad`, R`Delete the call`]],
        R`Mae bonion yn gadael i chi brofi'n gynnar.`, R`Stubs let you test early.`)),
    P("Profi a gwerthuso", "Testing and evaluating",
      T(R`Profwch bob is-raglen (**uned**), yna gyda'i gilydd (**integreiddio**), yna yn erbyn y gofynion (**system**). Defnyddiwch ddata normal, **ffiniol** ac annilys. Yn y gwerthusiad, cyfeiriwch at bob gofyniad, rhowch dystiolaeth, a soniwch am **effeithlonrwydd** a **chadernid**.`, R`Test each subroutine (**unit**), then together (**integration**), then against the requirements (**system**). Use normal, **boundary** and invalid data. In the evaluation, refer to each requirement, give evidence, and mention **efficiency** and **robustness**.`),
      EX(R`Gofyniad: "rhaid i'r cod cwsmer fod yn $2$ lythyren ac yna $4$ digid." Rhowch bedwar prawf.`, R`Requirement: "the customer code must be $2$ letters then $4$ digits." Give four tests.`,
        [R`⟦AB1234⟧: normal, derbyn.`, R`⟦AB123⟧: hyd anghywir, gwrthod.`, R`⟦A11234⟧: fformat anghywir, gwrthod.`, R`⟦ab1234⟧: priflythrennau? Penderfynu a dogfennu (derbyn ar ôl trosi).`], [R`⟦AB1234⟧: normal, accept.`, R`⟦AB123⟧: wrong length, reject.`, R`⟦A11234⟧: wrong format, reject.`, R`⟦ab1234⟧: capitals? Decide and document (accept after converting).`]))
  ] };
})();
