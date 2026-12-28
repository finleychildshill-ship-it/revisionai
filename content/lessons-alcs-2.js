// A level Computer Science lessons, Units 3 and 4: short steps, worked examples and quick checks. Welsh is a first draft.
(() => {
  const R = String.raw;
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });
  const C = (c) => "\n~~~\n" + c + "\n~~~\n";

  L["ak-ds"] = { parts: [
    P("Pentyrrau a chiwiau", "Stacks and queues",
      T(R`**Pentwr:** dim ond y top y gellir ei gyrraedd. ⟦push⟧ yn cynyddu'r pwyntydd top ac yn ysgrifennu; ⟦pop⟧ yn darllen ac yn lleihau. Gwiriwch am **orlif** cyn push ac **is-lif** cyn pop. **Ciw:** ychwanegu yn y cefn, tynnu o'r blaen. Mewn **ciw cylchol**, mae'r pwyntyddion yn lapio: ⟦rear = (rear + 1) MOD size⟧.`, R`**Stack:** only the top can be reached. ⟦push⟧ increments the top pointer and writes; ⟦pop⟧ reads and decrements. Check for **overflow** before push and **underflow** before pop. **Queue:** add at the rear, remove from the front. In a **circular queue**, the pointers wrap: ⟦rear = (rear + 1) MOD size⟧.`),
      EX(R`Mae ciw cylchol o faint $5$ (mynegai $0$–$4$) gyda ⟦rear = 4⟧. Ble mae'r eitem nesaf yn mynd?`, R`A circular queue of size $5$ (index $0$–$4$) has ⟦rear = 4⟧. Where does the next item go?`,
        [R`⟦(4 + 1) MOD 5 = 0⟧.`, R`Mynegai $0$, os nad yw'r ciw yn llawn.`], [R`⟦(4 + 1) MOD 5 = 0⟧.`, R`Index $0$, if the queue isn't full.`])),
    P("Rhestri, coed a thablau stwnsh", "Lists, trees and hash tables",
      T(R`I fewnosod mewn **rhestr gysylltiedig** wedi'i threfnu: dod o hyd i'r nod blaenorol, gosod pwyntydd y nod newydd i'r nesaf, yna pwyntydd y blaenorol i'r newydd. Mewn **coeden ddeuaidd chwilio**, mae pob cymhariaeth yn mynd i'r chwith neu'r dde. Mewn **tabl stwnsh**, mae'r allwedd yn cael ei throi'n gyfeiriad; mae gwrthdrawiadau'n cael eu datrys drwy ymchwilio neu gadwyno.`, R`To insert in a sorted **linked list**: find the previous node, set the new node's pointer to the next, then the previous node's pointer to the new one. In a **binary search tree**, every comparison goes left or right. In a **hash table**, the key is turned into an address; collisions are resolved by probing or chaining.`),
      MC(R`Pa dramwyo sy'n rhoi gwerthoedd coeden ddeuaidd chwilio mewn trefn esgynnol?`, R`Which traversal gives a binary search tree's values in ascending order?`, [[R`Mewn-trefn`, R`In-order`], [R`Cyn-drefn`, R`Pre-order`], [R`Ôl-drefn`, R`Post-order`]],
        R`Chwith (llai), gwreiddyn, de (mwy).`, R`Left (smaller), root, right (larger).`))
  ] };

  L["ak-logic2"] = { parts: [
    P("NAND, NOR a De Morgan", "NAND, NOR and De Morgan",
      T(R`Mae **De Morgan** yn gadael i chi symud bar dros grŵp: $\overline{A \cdot B} = \bar{A} + \bar{B}$, $\overline{A + B} = \bar{A} \cdot \bar{B}$. Gan fod NAND a NOR yn **gyffredinol**, gellir adeiladu sglodion cyfan o un math o borth, sy'n rhatach i'w gynhyrchu.`, R`**De Morgan** lets you move a bar over a group: $\overline{A \cdot B} = \bar{A} + \bar{B}$, $\overline{A + B} = \bar{A} \cdot \bar{B}$. Because NAND and NOR are **universal**, whole chips can be built from one gate type, which is cheaper to make.`),
      EX(R`Dangoswch sut i wneud AND o byrth NAND.`, R`Show how to make AND from NAND gates.`,
        [R`$A$ NAND $B = \overline{A \cdot B}$.`, R`Rhowch hwnnw i borth NAND gyda'r ddau fewnbwn wedi'u cysylltu (NOT): $\overline{\overline{A \cdot B}} = A \cdot B$.`], [R`$A$ NAND $B = \overline{A \cdot B}$.`, R`Feed that into a NAND gate with both inputs joined (NOT): $\overline{\overline{A \cdot B}} = A \cdot B$.`])),
    P("Symleiddio a XOR", "Simplifying and XOR",
      T(R`Strategaeth: ehangu cromfachau, chwilio am $X + \bar{X}$ neu $X \cdot \bar{X}$, ffactorio, amsugno. Mae XOR yn ddefnyddiol mewn **amgryptio** gan ei fod yn wrthdroadwy: $(P \oplus K) \oplus K = P$.`, R`Strategy: expand brackets, look for $X + \bar{X}$ or $X \cdot \bar{X}$, factor, absorb. XOR is useful in **encryption** because it is reversible: $(P \oplus K) \oplus K = P$.`),
      MC(R`Beth yw $\overline{\bar{A} + \bar{B}}$?`, R`What is $\overline{\bar{A} + \bar{B}}$?`, [[R`$A \cdot B$`, R`$A \cdot B$`], [R`$A + B$`, R`$A + B$`], [R`$\bar{A} \cdot \bar{B}$`, R`$\bar{A} \cdot \bar{B}$`]],
        R`De Morgan: $\bar{\bar{A}} \cdot \bar{\bar{B}} = A \cdot B$.`, R`De Morgan: $\bar{\bar{A}} \cdot \bar{\bar{B}} = A \cdot B$.`))
  ] };

  L["ak-algo2"] = { parts: [
    P("Ailadrodd a threfnu cyflym", "Recursion and quicksort",
      T(R`Mae pob ffwythiant ailadroddus angen **achos sylfaenol** a **galwad ailadroddus** sy'n symud tuag ato:` + C("def power(b, n):\n    if n == 0:\n        return 1\n    return b * power(b, n - 1)") + R`Mae **trefnu cyflym** yn dewis colyn, yn rhoi'r llai ar y chwith a'r mwy ar y dde, yna'n trefnu pob ochr yn ailadroddus.`, R`Every recursive function needs a **base case** and a **recursive call** that moves towards it:` + C("def power(b, n):\n    if n == 0:\n        return 1\n    return b * power(b, n - 1)") + R`**Quicksort** picks a pivot, puts smaller items left and larger right, then sorts each side recursively.`),
      EX(R`Dangoswch y rhaniad cyntaf o drefnu cyflym ar ⟦[7, 2, 9, 4, 6]⟧ gyda'r eitem gyntaf yn golyn.`, R`Show the first partition of quicksort on ⟦[7, 2, 9, 4, 6]⟧ with the first item as pivot.`,
        [R`Colyn $7$.`, R`Llai: ⟦[2, 4, 6]⟧; mwy: ⟦[9]⟧.`, R`⟦[2, 4, 6]⟧ $+$ ⟦[7]⟧ $+$ ⟦[9]⟧; yna trefnu ⟦[2, 4, 6]⟧ yn ailadroddus.`], [R`Pivot $7$.`, R`Smaller: ⟦[2, 4, 6]⟧; larger: ⟦[9]⟧.`, R`⟦[2, 4, 6]⟧ $+$ ⟦[7]⟧ $+$ ⟦[9]⟧; then sort ⟦[2, 4, 6]⟧ recursively.`])),
    P("Big O a Dijkstra", "Big O and Dijkstra",
      T(R`Mae **Big O** yn disgrifio twf: dolen sengl $O(n)$, dolenni nythu $O(n^2)$, haneru $O(\log n)$. Mae **Dijkstra** yn rhoi pellter dros dro i bob nod, yn dewis y lleiaf heb ymweld ag ef, yn ei wneud yn barhaol ac yn diweddaru ei gymdogion.`, R`**Big O** describes growth: a single loop $O(n)$, nested loops $O(n^2)$, halving $O(\log n)$. **Dijkstra** gives each node a temporary distance, picks the smallest unvisited one, makes it permanent and updates its neighbours.`),
      MC(R`Mae algorithm yn cymharu pob pâr o eitemau mewn rhestr. Beth yw ei gymhlethdod?`, R`An algorithm compares every pair of items in a list. What is its complexity?`, [[R`$O(n^2)$`, R`$O(n^2)$`], [R`$O(n)$`, R`$O(n)$`], [R`$O(\log n)$`, R`$O(\log n)$`]],
        R`Tua $n^2 / 2$ pâr; mae Big O yn anwybyddu'r $\frac{1}{2}$.`, R`About $n^2 / 2$ pairs; Big O ignores the $\frac{1}{2}$.`))
  ] };

  L["ak-paradigm"] = { parts: [
    P("Gwrthrych-gyfeiriadol", "Object-oriented",
      T(R`Mae **amgáu** yn cuddio data y tu ôl i fethodau; mae **etifeddiaeth** yn ailddefnyddio cod uwch-ddosbarth; mae **amlffurfedd** yn gadael i'r un alwad weithio ar lawer o fathau:` + C("class Shape:\n    def area(self):\n        return 0\n\nclass Square(Shape):\n    def __init__(self, s):\n        self.s = s\n    def area(self):\n        return self.s ** 2") + R`Mae ⟦Square⟧ yn **disodli** ⟦area()⟧.`, R`**Encapsulation** hides data behind methods; **inheritance** reuses superclass code; **polymorphism** lets the same call work on many types:` + C("class Shape:\n    def area(self):\n        return 0\n\nclass Square(Shape):\n    def __init__(self, s):\n        self.s = s\n    def area(self):\n        return self.s ** 2") + R`⟦Square⟧ **overrides** ⟦area()⟧.`),
      MC(R`Beth yw ⟦Square(3).area()⟧?`, R`What is ⟦Square(3).area()⟧?`, [[R`$9$`, R`$9$`], [R`$0$`, R`$0$`], [R`$6$`, R`$6$`]],
        R`Mae'r fersiwn wedi'i disodli yn rhedeg: $3^2$.`, R`The overriding version runs: $3^2$.`)),
    P("BNF a diagramau cystrawen", "BNF and syntax diagrams",
      T(R`Mae BNF yn diffinio iaith gyda rheolau. E.e. ⟦<letter> ::= a|b|…|z⟧, ⟦<identifier> ::= <letter>|<identifier><letter>|<identifier><digit>⟧: mae dynodwr yn dechrau gyda llythyren ac yna unrhyw lythrennau neu ddigidau. Mae'r rheol **ailadroddus** yn caniatáu unrhyw hyd.`, R`BNF defines a language with rules. E.g. ⟦<letter> ::= a|b|…|z⟧, ⟦<identifier> ::= <letter>|<identifier><letter>|<identifier><digit>⟧: an identifier starts with a letter then any letters or digits. The **recursive** rule allows any length.`),
      EX(R`Gyda'r rheolau uchod, a yw ⟦x2y⟧ ac ⟦2xy⟧ yn ddynodwyr dilys?`, R`With the rules above, are ⟦x2y⟧ and ⟦2xy⟧ valid identifiers?`,
        [R`⟦x2y⟧: ⟦x⟧ yw ⟦<letter>⟧ → ⟦<identifier>⟧; $+$ ⟦2⟧ (⟦<digit>⟧); $+$ ⟦y⟧: dilys.`, R`⟦2xy⟧: rhaid dechrau gyda llythyren: annilys.`], [R`⟦x2y⟧: ⟦x⟧ is ⟦<letter>⟧ → ⟦<identifier>⟧; $+$ ⟦2⟧ (⟦<digit>⟧); $+$ ⟦y⟧: valid.`, R`⟦2xy⟧: must start with a letter: invalid.`]))
  ] };

  L["ak-sweng"] = { parts: [
    P("Modelau a dogfennaeth", "Models and documentation",
      T(R`Mae **rhaeadr** yn addas pan fydd gofynion yn sefydlog ac mae angen dogfennaeth lawn (contractau, diogelwch). Mae **ystwyth** yn addas pan fydd gofynion yn newid ac mae'r cleient ar gael. Ym mhob model: manyleb gofynion, dyluniad, cynllun prawf, dogfennaeth dechnegol a llawlyfr defnyddiwr.`, R`**Waterfall** suits fixed requirements needing full documentation (contracts, safety). **Agile** suits changing requirements with an available client. In every model: a requirements specification, design, test plan, technical documentation and user manual.`),
      MC(R`Pa ddogfen fyddai rhaglennydd newydd yn ei darllen i ddeall sut mae'r system yn gweithio?`, R`Which document would a new programmer read to understand how the system works?`, [[R`Dogfennaeth dechnegol`, R`Technical documentation`], [R`Llawlyfr defnyddiwr`, R`User manual`], [R`Taflen farchnata`, R`Marketing leaflet`]],
        R`Strwythurau data, algorithmau, rhyngwynebau.`, R`Data structures, algorithms, interfaces.`)),
    P("Offer ac ymddygiad proffesiynol", "Tools and professional conduct",
      T(R`Mae **rheoli fersiynau** yn cofnodi pob newid, yn gadael i dimau weithio ar **ganghennau** a'u **huno**, ac yn gallu mynd yn ôl. Mae **dadfygwyr** a **phroffilwyr** yn helpu i ddod o hyd i wallau a mannau araf. Mae codau ymddygiad (e.e. BCS) yn gofyn am weithio er **budd y cyhoedd**, gyda chymhwysedd ac uniondeb.`, R`**Version control** records every change, lets teams work on **branches** and **merge** them, and can roll back. **Debuggers** and **profilers** help find errors and slow spots. Codes of conduct (e.g. BCS) require working in the **public interest**, with competence and integrity.`),
      EX(R`Mae dau raglennydd yn newid yr un ffwythiant ar ganghennau gwahanol. Beth sy'n digwydd wrth uno?`, R`Two programmers change the same function on different branches. What happens when merging?`,
        [R`Mae'r system rheoli fersiynau'n canfod **gwrthdaro**.`, R`Mae person yn penderfynu pa newidiadau i'w cadw (neu'n eu cyfuno), yna'n profi eto.`], [R`The version control system detects a **conflict**.`, R`A person decides which changes to keep (or combines them), then tests again.`]))
  ] };

  L["ak-arch"] = { parts: [
    P("Iaith gydosod", "Assembly language",
      T(R`Rhaglen fach sy'n adio dau rif o'r mewnbwn:` + C("INP\nSTA first\nINP\nADD first\nOUT\nHLT\nfirst DAT 0") + R`Mae ⟦INP⟧ yn darllen i'r cronadur, ⟦STA⟧ yn ei storio, ⟦ADD⟧ yn adio cynnwys cyfeiriad, ⟦OUT⟧ yn allbynnu'r cronadur.`, R`A small program that adds two numbers from input:` + C("INP\nSTA first\nINP\nADD first\nOUT\nHLT\nfirst DAT 0") + R`⟦INP⟧ reads into the accumulator, ⟦STA⟧ stores it, ⟦ADD⟧ adds the contents of an address, ⟦OUT⟧ outputs the accumulator.`),
      MC(R`Yn ⟦LDA #7⟧, pa fodd cyfeirio sy'n cael ei ddefnyddio?`, R`In ⟦LDA #7⟧, which addressing mode is used?`, [[R`Uniongyrchol`, R`Immediate`], [R`Union`, R`Direct`], [R`Mynegeiedig`, R`Indexed`]],
        R`Mae ⟦#⟧ yn golygu'r gwerth $7$ ei hun.`, R`⟦#⟧ means the value $7$ itself.`)),
    P("Deddf Amdahl", "Amdahl's law",
      T(R`Os yw ffracsiwn $p$ yn gallu rhedeg yn baralel ar $N$ craidd: cyflymiad $= \dfrac{1}{(1 - p) + p / N}$. Mae'r rhan **ddilyniannol** $(1 - p)$ yn cyfyngu ar bopeth: hyd yn oed gyda miliwn o greiddiau, mae'r cyflymiad yn llai na $1 / (1 - p)$.`, R`If a fraction $p$ can run in parallel on $N$ cores: speed-up $= \dfrac{1}{(1 - p) + p / N}$. The **sequential** part $(1 - p)$ limits everything: even with a million cores, the speed-up stays below $1 / (1 - p)$.`),
      EX(R`Mae $75\%$ o dasg yn baralel. Cymharwch y cyflymiad ar $2$ ac $8$ craidd.`, R`$75\%$ of a task is parallel. Compare the speed-up on $2$ and $8$ cores.`,
        [R`$N = 2$: $1 / (0.25 + 0.375) = 1.6$.`, R`$N = 8$: $1 / (0.25 + 0.09375) \approx 2.91$.`, R`Pedair gwaith y creiddiau, llai na dwywaith y cyflymiad; terfyn $4$.`], [R`$N = 2$: $1 / (0.25 + 0.375) = 1.6$.`, R`$N = 8$: $1 / (0.25 + 0.09375) \approx 2.91$.`, R`Four times the cores, less than twice the speed-up; limit $4$.`]))
  ] };

  L["ak-transmit"] = { parts: [
    P("Cyfraddau trosglwyddo", "Transfer rates",
      T(R`Amser $=$ maint mewn **didau** $\div$ cyfradd mewn did/s. Troswch feitiau yn ddidau ($\times 8$) a chofiwch $1$ Mbps $= 10^6$ did/s. Mae **hwyrni** yn ychwanegu oedi cyn i'r data cyntaf gyrraedd.`, R`Time $=$ size in **bits** $\div$ rate in bits/s. Convert bytes to bits ($\times 8$) and remember $1$ Mbps $= 10^6$ bits/s. **Latency** adds a delay before the first data arrives.`),
      EX(R`Mae fideo $1.5$ GB yn cael ei lawrlwytho ar $40$ Mbps. Faint o funudau? ($1$ GB $= 10^9$ beit.)`, R`A $1.5$ GB video is downloaded at $40$ Mbps. How many minutes? ($1$ GB $= 10^9$ bytes.)`,
        [R`$1.5 \times 10^9 \times 8 = 1.2 \times 10^{10}$ did.`, R`$\div 4 \times 10^7 = 300$ s $= 5$ munud.`], [R`$1.5 \times 10^9 \times 8 = 1.2 \times 10^{10}$ bits.`, R`$\div 4 \times 10^7 = 300$ s $= 5$ minutes.`])),
    P("Seilwaith y rhyngrwyd", "Internet infrastructure",
      T(R`Mae'r rhyngrwyd yn **rhwydwaith o rwydweithiau**: ISPs wedi'u cysylltu mewn IXPs, ceblau ffibr ar draws cyfandiroedd a moroedd, a llwybryddion sy'n dewis llwybrau cost isaf. Mae **DNS** yn hierarchaidd ac wedi'i gadw mewn storfa gudd; mae **CDNs** yn rhoi copïau'n agos at ddefnyddwyr.`, R`The internet is a **network of networks**: ISPs joined at IXPs, fibre cables across continents and seas, and routers picking lowest-cost paths. **DNS** is hierarchical and cached; **CDNs** put copies near users.`),
      MC(R`Pam cafodd IPv6 ei gyflwyno?`, R`Why was IPv6 introduced?`, [[R`Roedd cyfeiriadau IPv4 ($2^{32}$) yn rhedeg allan`, R`IPv4 addresses ($2^{32}$) were running out`], [R`Roedd IPv4 yn rhy gyflym`, R`IPv4 was too fast`], [R`I gael gwared ar DNS`, R`To get rid of DNS`]],
        R`Mae $2^{128}$ yn ddigon i bob dyfais am byth, fwy neu lai.`, R`$2^{128}$ is enough for every device, more or less forever.`))
  ] };

  L["ak-numrep"] = { parts: [
    P("Normaleiddio", "Normalisation",
      T(R`Mae mantisa positif wedi'i normaleiddio'n dechrau ⟦01⟧; un negatif yn dechrau ⟦10⟧. I normaleiddio, syfliwch y mantisa i'r chwith nes bod hyn yn wir, gan **dynnu $1$ o'r esbonydd** am bob syfliad.`, R`A normalised positive mantissa starts ⟦01⟧; a negative one starts ⟦10⟧. To normalise, shift the mantissa left until this is true, **subtracting $1$ from the exponent** for each shift.`),
      EX(R`Normaleiddiwch fantisa $1.1101000$, esbonydd $0100$.`, R`Normalise mantissa $1.1101000$, exponent $0100$.`,
        [R`Mae'n dechrau ⟦11⟧: syflio $2$ le i'r chwith i gael $1.0100000$.`, R`Esbonydd $4 - 2 = 2 = 0010$.`, R`Gwirio: $1.1101 \times 2^4$ a $1.01 \times 2^2$: y ddau yn $-3$.`], [R`It starts ⟦11⟧: shift $2$ places left to get $1.0100000$.`, R`Exponent $4 - 2 = 2 = 0010$.`, R`Check: $1.1101 \times 2^4$ and $1.01 \times 2^2$: both $-3$.`])),
    P("Syfliadau a gwallau", "Shifts and errors",
      T(R`Mae syfliad **rhesymegol** yn llenwi â $0$; mae syfliad **rhifyddol** i'r dde yn copïo'r did arwydd; mae **cylchdroi** yn lapio. Mae talgrynnu a thorri'n creu **gwallau**: mae gwall cymharol yn dangos pa mor ddifrifol yw'r gwall o'i gymharu â'r gwerth.`, R`A **logical** shift fills with $0$; an **arithmetic** right shift copies the sign bit; a **rotate** wraps round. Rounding and truncation create **errors**: relative error shows how serious the error is compared with the value.`),
      MC(R`Beth yw $11110000$ ar ôl syfliad **rhesymegol** $2$ le i'r dde?`, R`What is $11110000$ after a **logical** shift of $2$ places right?`, [[R`$00111100$`, R`$00111100$`], [R`$11111100$`, R`$11111100$`], [R`$11000011$`, R`$11000011$`]],
        R`Llenwi â $0$ (rhifyddol fyddai'n rhoi $11111100$).`, R`Fill with $0$ (arithmetic would give $11111100$).`))
  ] };

  L["ak-fileorg"] = { parts: [
    P("Stwnsio", "Hashing",
      T(R`Mae ffwythiant stwnsh yn troi allwedd yn gyfeiriad mewn un cyfrifiad: mynediad uniongyrchol cyflym iawn. **Rhaniad-gweddill:** allwedd MOD $p$ (cysefin). **Plygu:** rhannu'r allwedd yn ddarnau, adio, yna MOD. Pan fydd dau allwedd yn gwrthdaro: ymchwilio llinol, ardal orlif neu gadwyno.`, R`A hash function turns a key into an address in one calculation: very fast direct access. **Division-remainder:** key MOD $p$ (prime). **Folding:** split the key into pieces, add, then MOD. When two keys collide: linear probing, an overflow area or chaining.`),
      EX(R`Tabl $10$ slot, stwnsh $=$ allwedd MOD $10$, ymchwilio llinol. Mewnosodwch $23$, $43$, $13$, $27$.`, R`A $10$-slot table, hash $=$ key MOD $10$, linear probing. Insert $23$, $43$, $13$, $27$.`,
        [R`$23 \to 3$. $43 \to 3$ (llawn) $\to 4$.`, R`$13 \to 3, 4$ (llawn) $\to 5$. $27 \to 7$.`], [R`$23 \to 3$. $43 \to 3$ (full) $\to 4$.`, R`$13 \to 3, 4$ (full) $\to 5$. $27 \to 7$.`])),
    P("Mynegeion a gorlif", "Indexes and overflow",
      T(R`Mewn ffeil **ddilyniannol fynegeiedig**, mae'r mynegai yn pwyntio at floc; o fewn y bloc, mae cofnodion mewn trefn. Mae cofnodion newydd nad ydyn nhw'n ffitio yn mynd i **ardal orlif**. Wrth i'r gorlif dyfu, mae mynediad yn arafu, felly mae'r ffeil yn cael ei **had-drefnu** o bryd i'w gilydd.`, R`In an **indexed sequential** file, the index points to a block; within the block, records are in order. New records that don't fit go to an **overflow area**. As the overflow grows, access slows, so the file is **reorganised** from time to time.`),
      MC(R`Pryd mae'n well ad-drefnu ffeil fawr?`, R`When is it best to reorganise a large file?`, [[R`Pan nad yw'n cael ei defnyddio, e.e. dros nos`, R`When it isn't in use, e.g. overnight`], [R`Yn ystod oriau prysuraf`, R`During the busiest hours`], [R`Byth`, R`Never`]],
        R`Mae ad-drefnu'n cymryd amser ac yn cloi'r ffeil.`, R`Reorganising takes time and locks the file.`))
  ] };

  L["ak-db2"] = { parts: [
    P("Normaleiddio i 3NF", "Normalising to 3NF",
      T(R`**1NF:** dim grwpiau sy'n ailadrodd; un gwerth ym mhob cell. **2NF:** pob priodoledd an-allweddol yn dibynnu ar yr allwedd **gyfan**. **3NF:** dim priodoledd an-allweddol yn dibynnu ar un arall. Ar bob cam, symudwch y priodoleddau problemus i dabl newydd gyda'u penderfynydd fel allwedd.`, R`**1NF:** no repeating groups; one value in each cell. **2NF:** every non-key attribute depends on the **whole** key. **3NF:** no non-key attribute depends on another. At each step, move the problem attributes to a new table with their determinant as the key.`),
      EX(R`Normaleiddiwch ⟦LOAN(BookID, MemberID, MemberName, Title, DateOut)⟧ gydag allwedd ⟦(BookID, MemberID)⟧.`, R`Normalise ⟦LOAN(BookID, MemberID, MemberName, Title, DateOut)⟧ with key ⟦(BookID, MemberID)⟧.`,
        [R`⟦MemberName⟧ yn dibynnu ar ⟦MemberID⟧; ⟦Title⟧ ar ⟦BookID⟧: dibyniaethau rhannol.`, R`⟦MEMBER(MemberID, MemberName)⟧, ⟦BOOK(BookID, Title)⟧, ⟦LOAN(BookID, MemberID, DateOut)⟧.`], [R`⟦MemberName⟧ depends on ⟦MemberID⟧; ⟦Title⟧ on ⟦BookID⟧: partial dependencies.`, R`⟦MEMBER(MemberID, MemberName)⟧, ⟦BOOK(BookID, Title)⟧, ⟦LOAN(BookID, MemberID, DateOut)⟧.`])),
    P("SQL", "SQL",
      T(R`Ymholiad gyda chysylltiad:` + C("SELECT Member.Name, Book.Title\nFROM Loan\nJOIN Member ON Loan.MemberID = Member.MemberID\nJOIN Book ON Loan.BookID = Book.BookID\nWHERE Loan.DateOut < '2026-12-01'\nORDER BY Member.Name;") + R`Mae ⟦JOIN … ON⟧ yn cyfateb allweddi estron i allweddi cynradd.`, R`A query with a join:` + C("SELECT Member.Name, Book.Title\nFROM Loan\nJOIN Member ON Loan.MemberID = Member.MemberID\nJOIN Book ON Loan.BookID = Book.BookID\nWHERE Loan.DateOut < '2026-12-01'\nORDER BY Member.Name;") + R`⟦JOIN … ON⟧ matches foreign keys to primary keys.`),
      MC(R`Pa orchymyn sy'n newid rhif ffôn aelod sy'n bodoli?`, R`Which command changes an existing member's phone number?`, [[R`⟦UPDATE Member SET Phone = '…' WHERE MemberID = 42⟧`, R`⟦UPDATE Member SET Phone = '…' WHERE MemberID = 42⟧`], [R`⟦INSERT INTO Member …⟧`, R`⟦INSERT INTO Member …⟧`], [R`⟦SELECT Phone FROM Member⟧`, R`⟦SELECT Phone FROM Member⟧`]],
        R`Heb ⟦WHERE⟧, byddai pob rhes yn newid.`, R`Without ⟦WHERE⟧, every row would change.`))
  ] };

  L["ak-os2"] = { parts: [
    P("Prosesau ac amserlennu", "Processes and scheduling",
      T(R`Mae proses yn symud rhwng **parod** → **rhedeg** (wedi'i hamserlennu) → **wedi'i rhwystro** (yn aros am I/O) → **parod**, neu o **rhedeg** yn ôl i **parod** pan ddaw ei sleis amser i ben. Mae **robin crwn** yn deg; mae **y swydd fyrraf yn gyntaf** yn lleihau'r amser aros cyfartalog ond gall lwgu swyddi hir.`, R`A process moves between **ready** → **running** (scheduled) → **blocked** (waiting for I/O) → **ready**, or from **running** back to **ready** when its time slice ends. **Round robin** is fair; **shortest job first** cuts average waiting time but can starve long jobs.`),
      EX(R`Swyddi A ($8$), B ($4$), C ($2$) yn cyrraedd ar $0$. Cymharwch yr amser aros cyfartalog ar gyfer FCFS (A, B, C) a SJF.`, R`Jobs A ($8$), B ($4$), C ($2$) arrive at $0$. Compare the average waiting time for FCFS (A, B, C) and SJF.`,
        [R`FCFS: aros $0, 8, 12$ → cymedr $20 / 3 \approx 6.7$.`, R`SJF (C, B, A): aros $0, 2, 6$ → cymedr $8 / 3 \approx 2.7$.`], [R`FCFS: waits $0, 8, 12$ → mean $20 / 3 \approx 6.7$.`, R`SJF (C, B, A): waits $0, 2, 6$ → mean $8 / 3 \approx 2.7$.`])),
    P("Ymyriadau, cof a byfferau", "Interrupts, memory and buffers",
      T(R`Ar ddiwedd pob cylch, mae'r CPU yn gwirio'r gofrestr ymyriadau. Os oes ymyriad â blaenoriaeth uwch na'r dasg bresennol, mae'n gwthio'r cofrestrau i'r pentwr ac yn neidio i'r ISR; wedyn mae'n eu tynnu'n ôl. Mae **tudalennu** yn rhannu cof yn ddarnau maint sefydlog; mae **byfferau** yn llyfnhau'r gwahaniaeth cyflymder rhwng dyfeisiau.`, R`At the end of each cycle, the CPU checks the interrupt register. If an interrupt has higher priority than the current task, it pushes the registers to the stack and jumps to the ISR; afterwards it pops them back. **Paging** splits memory into fixed-size pieces; **buffers** smooth the speed difference between devices.`),
      MC(R`Pam mae'r cofrestrau'n cael eu cadw ar y pentwr cyn rhedeg ISR?`, R`Why are the registers saved on the stack before running an ISR?`, [[R`Fel y gall y dasg wreiddiol ailddechrau'n union lle roedd hi`, R`So the original task can restart exactly where it was`], [R`I'w hamgryptio`, R`To encrypt them`], [R`I arbed pŵer`, R`To save power`]],
        R`Gall ymyriadau nythu hefyd, gan fod pentwr yn LIFO.`, R`Interrupts can also nest, since a stack is LIFO.`))
  ] };

  L["ak-apps"] = { parts: [
    P("Systemau a chymwysiadau", "Systems and applications",
      T(R`Mae angen **diswyddiad** (caledwedd dwbl), **methu'n ddiogel** a **phrofi trylwyr** ar systemau **diogelwch-hanfodol**. Mae **peiriannau chwilio**'n cropian, yn mynegeio ac yn rhestru (e.e. PageRank). Mae **awtomeiddio** yn newid swyddi a sgiliau.`, R`**Safety-critical** systems need **redundancy** (duplicate hardware), **failing safe** and **thorough testing**. **Search engines** crawl, index and rank (e.g. PageRank). **Automation** changes jobs and skills.`),
      MC(R`Beth mae "methu'n ddiogel" yn ei olygu ar gyfer goleuadau traffig?`, R`What does "fail safe" mean for traffic lights?`, [[R`Os oes nam, mae pob golau'n mynd i goch neu'n fflachio, nid i wyrdd ym mhob cyfeiriad`, R`If there is a fault, every light goes red or flashes, not green in every direction`], [R`Mae'r goleuadau'n diffodd`, R`The lights switch off`], [R`Mae'r goleuadau'n aros fel maen nhw`, R`The lights stay as they are`]],
        R`Y cyflwr lleiaf peryglus.`, R`The least dangerous state.`)),
    P("Cryptograffeg a diogelwch", "Cryptography and security",
      T(R`Mewn **cymesur**, mae'r ddau barti angen yr un allwedd gyfrinachol: anodd ei rhannu'n ddiogel. Mewn **anghymesur**, mae pawb yn cyhoeddi allwedd gyhoeddus; dim ond yr allwedd breifat sy'n dadgryptio. Yn ymarferol (e.e. HTTPS), defnyddir anghymesur i rannu allwedd sesiwn gymesur, sydd wedyn yn amgryptio'r data'n gyflym.`, R`In **symmetric**, both parties need the same secret key: hard to share safely. In **asymmetric**, everyone publishes a public key; only the private key decrypts. In practice (e.g. HTTPS), asymmetric is used to share a symmetric session key, which then encrypts the data quickly.`),
      EX(R`Sut mae porwr yn gwybod mai gwefan go iawn y banc sydd ganddo?`, R`How does a browser know it has the bank's real website?`,
        [R`Mae'r wefan yn anfon **tystysgrif ddigidol** gyda'i hallwedd gyhoeddus.`, R`Mae'r dystysgrif wedi'i llofnodi gan awdurdod tystysgrifau y mae'r porwr yn ymddiried ynddo; mae'r porwr yn gwirio'r llofnod a'r enw parth.`], [R`The site sends a **digital certificate** with its public key.`, R`The certificate is signed by a certificate authority the browser trusts; the browser checks the signature and the domain name.`]))
  ] };
})();
