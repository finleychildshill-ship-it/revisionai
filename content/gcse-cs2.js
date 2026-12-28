// WJEC GCSE Computer Science, Unit 2: Computer Programming. On-screen exam, 2 h, 80 marks, set on a pre-released brief.
// Python 3 with IDLE and Tkinter. These topics teach the programming the exam needs; the brief itself changes each year.
// Original questions. Topic ids start "gk-py". Code is the same in both languages; only the words around it change. Welsh is a first draft.
(() => {
  const R = String.raw;
  const Qn = (id, m, q, a, h, s) => ({ id, m, q, a, h, s });
  const Qm = (id, m, q, o, h, s) => ({ id, m, q, o, k: 0, h, s });
  const code = (c) => "\n~~~\n" + c + "\n~~~";
  const out = (cy, en, c) => [R`${cy}` + code(c), R`${en}` + code(c)];
  const W = "Beth yw allbwn y cod hwn?", E = "What does this code output?";
  (window.UNITS = window.UNITS || []).push({
    id: "gk2", subj: "cs", gcse: true,
    cy: "Uned 2: Rhaglennu Cyfrifiadurol", en: "Unit 2: Computer Programming",
    short: { cy: "Uned 2", en: "Unit 2" },
    topics: [
      {
        id: "gk-pybasic", cy: "Python: newidynnau, mathau a gweithredwyr", en: "Python: variables, types and operators",
        n: [
          [R`**Newidyn:** enw ar gyfer gwerth: ⟦score = 0⟧. **Mathau:** ⟦int⟧ (cyfanrif), ⟦float⟧ (real), ⟦str⟧ (llinyn), ⟦bool⟧ (⟦True⟧/⟦False⟧). Mae ⟦input()⟧ bob amser yn rhoi **llinyn**, felly trosi: ⟦age = int(input("Oed: "))⟧.`, R`**Variable:** a name for a value: ⟦score = 0⟧. **Types:** ⟦int⟧ (integer), ⟦float⟧ (real), ⟦str⟧ (string), ⟦bool⟧ (⟦True⟧/⟦False⟧). ⟦input()⟧ always gives a **string**, so convert: ⟦age = int(input("Age: "))⟧.`],
          [R`**Gweithredwyr:** ⟦+ - * /⟧, ⟦//⟧ (rhannu cyfanrif, fel DIV), ⟦%⟧ (gweddill, fel MOD), ⟦**⟧ (pŵer). Mae ⟦/⟧ bob amser yn rhoi ⟦float⟧: ⟦7 / 2⟧ yw ⟦3.5⟧, ⟦7 // 2⟧ yw ⟦3⟧, ⟦7 % 2⟧ yw ⟦1⟧. **Cymharu:** ⟦== != < > <= >=⟧. **Rhesymeg:** ⟦and or not⟧.`, R`**Operators:** ⟦+ - * /⟧, ⟦//⟧ (integer division, like DIV), ⟦%⟧ (remainder, like MOD), ⟦**⟧ (power). ⟦/⟧ always gives a ⟦float⟧: ⟦7 / 2⟧ is ⟦3.5⟧, ⟦7 // 2⟧ is ⟦3⟧, ⟦7 % 2⟧ is ⟦1⟧. **Comparison:** ⟦== != < > <= >=⟧. **Logic:** ⟦and or not⟧.`],
          [R`**Allbwn:** ⟦print("Helo", name)⟧ (bwlch rhwng eitemau), ⟦print("a" + "b")⟧ (uno llinynnau, dim bwlch), **f-llinynnau**: ⟦print(f"Sgôr: {score}")⟧. Ni ellir uno llinyn a rhif heb ⟦str()⟧: ⟦"Oed " + str(16)⟧.`, R`**Output:** ⟦print("Hello", name)⟧ (space between items), ⟦print("a" + "b")⟧ (joins strings, no space), **f-strings**: ⟦print(f"Score: {score}")⟧. A string and a number can't be joined without ⟦str()⟧: ⟦"Age " + str(16)⟧.`],
          [R`**Arddull:** enwau sy'n hunan-ddogfennu (⟦total_cost⟧), cysonion mewn priflythrennau (⟦VAT_RATE = 0.2⟧), **sylwadau** gyda ⟦#⟧ i esbonio *pam*, mewnoliad cyson. Mae arholwyr yn rhoi marciau am god y gall **trydydd parti** ei ddeall.`, R`**Style:** self-documenting names (⟦total_cost⟧), constants in capitals (⟦VAT_RATE = 0.2⟧), **comments** with ⟦#⟧ to explain *why*, consistent indentation. Examiners give marks for code a **third party** can understand.`]
        ],
        q: [
          Qn("gkq-pb-1", 1, out(W, E, "print(17 // 5, 17 % 5)"), [["", "3 2"]], [R`Rhannu cyfanrif, yna gweddill.`, R`Integer division, then remainder.`], [[R`⟦17 // 5⟧ $= 3$, ⟦17 % 5⟧ $= 2$, gyda bwlch rhyngddyn nhw`], [R`⟦17 // 5⟧ $= 3$, ⟦17 % 5⟧ $= 2$, with a space between`]]),
          Qn("gkq-pb-2", 1, out(W, E, "x = 2 ** 3 + 1\nprint(x)"), [["", 9]], [R`Pŵer yn gyntaf.`, R`Power first.`], [[R`$2^3 + 1 = 9$`], [R`$2^3 + 1 = 9$`]]),
          Qm("gkq-pb-3", 2, [R`Mae'r cod hwn yn achosi gwall. Pam?` + code('age = input("Age: ")\nprint(age + 1)'), R`This code causes an error. Why?` + code('age = input("Age: ")\nprint(age + 1)')], [[R`Llinyn yw ⟦age⟧, felly ni ellir adio rhif ato`, R`⟦age⟧ is a string, so a number can't be added to it`], [R`Mae angen dyfynodau sengl`, R`Single quotes are needed`], [R`Ni all ⟦print⟧ ddangos rhifau`, R`⟦print⟧ can't show numbers`]], [R`Beth mae ⟦input⟧ yn ei roi?`, R`What does ⟦input⟧ give?`], [[R`Trwsio: ⟦age = int(input("Age: "))⟧`], [R`Fix: ⟦age = int(input("Age: "))⟧`]]),
          Qn("gkq-pb-4", 1, out(W, E, "print(7 / 2)"), [["", 3.5]], [R`Mae ⟦/⟧ yn rhoi float.`, R`⟦/⟧ gives a float.`], [[R`⟦3.5⟧`], [R`⟦3.5⟧`]]),
          Qn("gkq-pb-5", 2, out(W, E, 'a = "Bryn"\nb = 3\nprint(a + str(b) * 2)'), [["", "Bryn33"]], [R`Mae ⟦*⟧ ar linyn yn ei ailadrodd.`, R`⟦*⟧ on a string repeats it.`], [[R`⟦str(b) * 2⟧ $=$ ⟦"33"⟧, yna uno: ⟦Bryn33⟧`], [R`⟦str(b) * 2⟧ $=$ ⟦"33"⟧, then join: ⟦Bryn33⟧`]]),
          Qm("gkq-pb-6", 1, [R`Pa fath o ddata sydd orau ar gyfer storio a yw myfyriwr wedi talu?`, R`Which data type is best for storing whether a student has paid?`], [[R`⟦bool⟧`, R`⟦bool⟧`], [R`⟦str⟧`, R`⟦str⟧`], [R`⟦float⟧`, R`⟦float⟧`]], [R`Ie neu na.`, R`Yes or no.`], [[R`Dau werth yn unig: ⟦True⟧ neu ⟦False⟧.`], [R`Only two values: ⟦True⟧ or ⟦False⟧.`]])
        ],
        c: [
          ["Newidyn", "Variable", "Enw sy'n dal gwerth a all newid.", "A name holding a value that can change."],
          ["Cysonyn", "Constant", "Gwerth nad yw'n newid wrth i'r rhaglen redeg.", "A value that doesn't change while the program runs."],
          ["int", "int", "Math cyfanrif yn Python.", "Python's integer type."],
          ["float", "float", "Math rhif real (gyda degolion) yn Python.", "Python's real (decimal) number type."],
          ["str", "str", "Math llinyn: testun.", "String type: text."],
          ["Trosi math", "Casting", "Newid gwerth o un math i un arall, e.e. int().", "Changing a value from one type to another, e.g. int()."],
          ["//", "//", "Rhannu cyfanrif yn Python.", "Integer division in Python."],
          ["%", "%", "Gweddill (modwlws) yn Python.", "Remainder (modulus) in Python."]
        ]
      },
      {
        id: "gk-pyflow", cy: "Python: dewis ac iteru", en: "Python: selection and iteration",
        n: [
          [R`**Dewis:** ⟦if⟧, ⟦elif⟧, ⟦else⟧, gyda cholon a mewnoliad. Dim ond y gangen **gyntaf** sy'n wir sy'n rhedeg, felly rhowch yr amodau mwyaf penodol yn gyntaf (e.e. ⟦if mark >= 70⟧ cyn ⟦elif mark >= 50⟧).`, R`**Selection:** ⟦if⟧, ⟦elif⟧, ⟦else⟧, with a colon and indentation. Only the **first** true branch runs, so put the most specific conditions first (e.g. ⟦if mark >= 70⟧ before ⟦elif mark >= 50⟧).`],
          [R`**Dolen ⟦for⟧** (rheoli gan gyfrif): ⟦for i in range(5):⟧ yn rhoi $0, 1, 2, 3, 4$. ⟦range(2, 10, 3)⟧ yn rhoi $2, 5, 8$ (dechrau, stopio cyn, cam). Mae ⟦for letter in word:⟧ yn mynd drwy bob nod.`, R`**⟦for⟧ loop** (count-controlled): ⟦for i in range(5):⟧ gives $0, 1, 2, 3, 4$. ⟦range(2, 10, 3)⟧ gives $2, 5, 8$ (start, stop before, step). ⟦for letter in word:⟧ goes through every character.`],
          [R`**Dolen ⟦while⟧** (rheoli gan amod): yn rhedeg tra bo'r amod yn wir; rhaid i rywbeth y tu mewn newid yr amod neu bydd yn **ddolen ddiddiwedd**. Patrwm dilysu: ⟦while not 1 <= n <= 10:⟧ gofyn eto.`, R`**⟦while⟧ loop** (condition-controlled): runs while the condition is true; something inside must change the condition or it will be an **infinite loop**. Validation pattern: ⟦while not 1 <= n <= 10:⟧ ask again.`],
          [R`**Dolenni nythu:** dolen y tu mewn i ddolen; mae'r un fewnol yn rhedeg yn llawn ar gyfer pob tro o'r un allanol ($3 \times 4 = 12$ gwaith). ⟦break⟧ yn gadael y ddolen; mae **cownteri** (⟦count += 1⟧) a **chyfansymiau** (⟦total += x⟧) yn batrymau cyffredin.`, R`**Nested loops:** a loop inside a loop; the inner one runs fully for every turn of the outer one ($3 \times 4 = 12$ times). ⟦break⟧ leaves the loop; **counters** (⟦count += 1⟧) and **totals** (⟦total += x⟧) are common patterns.`]
        ],
        q: [
          Qn("gkq-pf-1", 1, out(W, E, "for i in range(2, 10, 3):\n    print(i, end=\" \")"), [["", "2 5 8"]], [R`Stopio cyn $10$.`, R`Stop before $10$.`], [[R`$2$, $5$, $8$ (mae $11$ yn rhy fawr)`], [R`$2$, $5$, $8$ ($11$ is too big)`]]),
          Qn("gkq-pf-2", 2, out(W, E, "total = 0\nfor n in range(1, 6):\n    if n % 2 == 1:\n        total += n\nprint(total)"), [["", 9]], [R`Odrifau o $1$ i $5$.`, R`Odd numbers from $1$ to $5$.`], [[R`$1 + 3 + 5 = 9$`], [R`$1 + 3 + 5 = 9$`]]),
          Qn("gkq-pf-3", 2, out(W, E, "n = 1\nwhile n < 40:\n    n = n * 3\nprint(n)"), [["", 81]], [R`$1, 3, 9, 27, …$`, R`$1, 3, 9, 27, …$`], [[R`$27 < 40$ felly un tro arall: $81$`], [R`$27 < 40$ so one more turn: $81$`]]),
          Qm("gkq-pf-4", 2, [R`Mae marc o $75$ yn rhoi "Teilyngdod" yn lle "Rhagoriaeth". Pam?` + code('if mark >= 50:\n    grade = "Merit"\nelif mark >= 70:\n    grade = "Distinction"'), R`A mark of $75$ gives "Merit" instead of "Distinction". Why?` + code('if mark >= 50:\n    grade = "Merit"\nelif mark >= 70:\n    grade = "Distinction"')], [[R`Mae'r amod cyntaf yn wir, felly dydy'r ⟦elif⟧ byth yn cael ei wirio`, R`The first condition is true, so the ⟦elif⟧ is never checked`], [R`Dylai fod yn ⟦>⟧ yn lle ⟦>=⟧`, R`It should be ⟦>⟧ instead of ⟦>=⟧`], [R`Mae ⟦elif⟧ yn anghywir yn Python`, R`⟦elif⟧ is wrong in Python`]], [R`Pa gangen sy'n rhedeg gyntaf?`, R`Which branch runs first?`], [[R`Gwall rhesymeg: rhowch ⟦>= 70⟧ yn gyntaf.`], [R`Logic error: put ⟦>= 70⟧ first.`]]),
          Qn("gkq-pf-5", 2, out(W, E, "count = 0\nfor a in range(3):\n    for b in range(4):\n        count += 1\nprint(count)"), [["", 12]], [R`Nythu.`, R`Nesting.`], [[R`$3 \times 4 = 12$`], [R`$3 \times 4 = 12$`]]),
          Qm("gkq-pf-6", 1, [R`Pam mae'r ddolen hon yn ddiddiwedd?` + code("i = 0\nwhile i < 5:\n    print(i)"), R`Why is this loop infinite?` + code("i = 0\nwhile i < 5:\n    print(i)")], [[R`Dydy ⟦i⟧ byth yn newid, felly mae ⟦i < 5⟧ bob amser yn wir`, R`⟦i⟧ never changes, so ⟦i < 5⟧ is always true`], [R`Mae angen ⟦for⟧`, R`A ⟦for⟧ is needed`], [R`Mae ⟦print⟧ yn y lle anghywir`, R`⟦print⟧ is in the wrong place`]], [R`Beth sy'n newid?`, R`What changes?`], [[R`Ychwanegwch ⟦i += 1⟧ y tu mewn i'r ddolen.`], [R`Add ⟦i += 1⟧ inside the loop.`]])
        ],
        c: [
          ["if / elif / else", "if / elif / else", "Dewis: dim ond y gangen wir gyntaf sy'n rhedeg.", "Selection: only the first true branch runs."],
          ["Dolen for", "for loop", "Dolen sy'n rhedeg nifer penodol o weithiau.", "A loop that runs a set number of times."],
          ["range()", "range()", "Yn cynhyrchu dilyniant o rifau: dechrau, stopio cyn, cam.", "Generates a sequence of numbers: start, stop before, step."],
          ["Dolen while", "while loop", "Dolen sy'n rhedeg tra bo amod yn wir.", "A loop that runs while a condition is true."],
          ["Dolen ddiddiwedd", "Infinite loop", "Dolen nad yw ei hamod byth yn dod yn gau.", "A loop whose condition never becomes false."],
          ["Dolenni nythu", "Nested loops", "Dolen y tu mewn i ddolen arall.", "A loop inside another loop."],
          ["Cownter", "Counter", "Newidyn sy'n cynyddu fesul un i gyfrif.", "A variable that increases by one to count."],
          ["break", "break", "Gadael dolen ar unwaith.", "Leave a loop immediately."]
        ]
      },
      {
        id: "gk-pydata", cy: "Python: llinynnau, rhestri a geiriaduron", en: "Python: strings, lists and dictionaries",
        n: [
          [R`**Llinynnau:** ⟦len(s)⟧, ⟦s.upper()⟧, ⟦s.lower()⟧, ⟦s.strip()⟧, ⟦s.split(",")⟧. **Mynegai** o $0$: ⟦s[0]⟧ yw'r nod cyntaf, ⟦s[-1]⟧ yr olaf. **Sleisio:** ⟦s[1:4]⟧ yw nodau $1$, $2$, $3$ (stopio cyn $4$); ⟦s[:3]⟧ y tri cyntaf.`, R`**Strings:** ⟦len(s)⟧, ⟦s.upper()⟧, ⟦s.lower()⟧, ⟦s.strip()⟧, ⟦s.split(",")⟧. **Index** from $0$: ⟦s[0]⟧ is the first character, ⟦s[-1]⟧ the last. **Slicing:** ⟦s[1:4]⟧ is characters $1$, $2$, $3$ (stop before $4$); ⟦s[:3]⟧ the first three.`],
          [R`**Rhestri:** ⟦scores = [12, 7, 19]⟧; ⟦scores.append(5)⟧, ⟦scores.remove(7)⟧, ⟦scores.pop()⟧, ⟦scores.sort()⟧, ⟦len(scores)⟧, ⟦max()⟧, ⟦min()⟧, ⟦sum()⟧. Gellir eu newid. **Rhestr 2D:** ⟦grid[r][c]⟧. **Tuplau** ⟦(3, 4)⟧: fel rhestr ond **ni ellir eu newid**.`, R`**Lists:** ⟦scores = [12, 7, 19]⟧; ⟦scores.append(5)⟧, ⟦scores.remove(7)⟧, ⟦scores.pop()⟧, ⟦scores.sort()⟧, ⟦len(scores)⟧, ⟦max()⟧, ⟦min()⟧, ⟦sum()⟧. They can be changed. **2D list:** ⟦grid[r][c]⟧. **Tuples** ⟦(3, 4)⟧: like a list but **can't be changed**.`],
          [R`**Geiriaduron:** parau **allwedd: gwerth**: ⟦stock = {"pen": 40, "pad": 12}⟧; ⟦stock["pen"]⟧ yw $40$; ⟦stock["ruler"] = 8⟧ yn ychwanegu; ⟦"pen" in stock⟧ yn gwirio; ⟦for item, qty in stock.items():⟧ yn mynd drwy bob pâr.`, R`**Dictionaries:** **key: value** pairs: ⟦stock = {"pen": 40, "pad": 12}⟧; ⟦stock["pen"]⟧ is $40$; ⟦stock["ruler"] = 8⟧ adds one; ⟦"pen" in stock⟧ checks; ⟦for item, qty in stock.items():⟧ goes through every pair.`],
          [R`**Cofnodion:** gellir modelu cofnod fel geiriadur (⟦{"name": "Elin", "age": 15}⟧) a ffeil o gofnodion fel **rhestr o eiriaduron**. **Cofnodion hyd sefydlog:** pob maes yn cael nifer penodol o nodau (wedi'u llenwi â bylchau), fel bod pob cofnod yr un hyd.`, R`**Records:** a record can be modelled as a dictionary (⟦{"name": "Elin", "age": 15}⟧) and a file of records as a **list of dictionaries**. **Fixed-length records:** every field gets a set number of characters (padded with spaces), so every record is the same length.`]
        ],
        q: [
          Qn("gkq-pd-1", 1, out(W, E, 'word = "Caerdydd"\nprint(word[1:4])'), [["", "aer"]], [R`Nodau $1$, $2$, $3$.`, R`Characters $1$, $2$, $3$.`], [[R`C($0$) a($1$) e($2$) r($3$): ⟦aer⟧`], [R`C($0$) a($1$) e($2$) r($3$): ⟦aer⟧`]]),
          Qn("gkq-pd-2", 1, out(W, E, 'nums = [4, 9, 2]\nnums.append(7)\nprint(len(nums), nums[-1])'), [["", "4 7"]], [R`Mae ⟦append⟧ yn ychwanegu at y diwedd.`, R`⟦append⟧ adds to the end.`], [[R`⟦[4, 9, 2, 7]⟧: hyd $4$, olaf $7$`], [R`⟦[4, 9, 2, 7]⟧: length $4$, last $7$`]]),
          Qn("gkq-pd-3", 2, out(W, E, 'stock = {"pen": 40, "pad": 12}\nstock["pad"] -= 5\nprint(stock["pen"] + stock["pad"])'), [["", 47]], [R`$12 - 5$.`, R`$12 - 5$.`], [[R`$40 + 7 = 47$`], [R`$40 + 7 = 47$`]]),
          Qn("gkq-pd-4", 2, out(W, E, 'grid = [[1, 2, 3], [4, 5, 6]]\nprint(grid[1][2] * grid[0][1])'), [["", 12]], [R`Rhes, yna colofn.`, R`Row, then column.`], [[R`⟦grid[1][2]⟧ $= 6$, ⟦grid[0][1]⟧ $= 2$: $12$`], [R`⟦grid[1][2]⟧ $= 6$, ⟦grid[0][1]⟧ $= 2$: $12$`]]),
          Qm("gkq-pd-5", 1, [R`Pa strwythur sydd orau i storio cyfesurynnau sefydlog sgwâr ar fwrdd gêm, ⟦(3, 5)⟧?`, R`Which structure is best for storing a fixed board square's coordinates, ⟦(3, 5)⟧?`], [[R`Tupl`, R`A tuple`], [R`Geiriadur`, R`A dictionary`], [R`Llinyn`, R`A string`]], [R`Ni ddylai newid.`, R`It shouldn't change.`], [[R`Mae tupl yn ddigyfnewid, felly ni ellir ei newid drwy gamgymeriad.`], [R`A tuple is immutable, so it can't be changed by mistake.`]]),
          Qn("gkq-pd-6", 2, out(W, E, 'line = "Elin,15,Bangor"\nparts = line.split(",")\nprint(parts[2].upper())'), [["", "BANGOR"]], [R`Tair rhan.`, R`Three parts.`], [[R`⟦["Elin", "15", "Bangor"]⟧, mynegai $2$, priflythrennau`], [R`⟦["Elin", "15", "Bangor"]⟧, index $2$, capitals`]])
        ],
        c: [
          ["Llinyn", "String", "Dilyniant o nodau.", "A sequence of characters."],
          ["Sleisio", "Slicing", "Cymryd rhan o linyn neu restr, e.e. s[1:4].", "Taking part of a string or list, e.g. s[1:4]."],
          ["Rhestr", "List", "Casgliad trefnus y gellir ei newid.", "An ordered collection that can be changed."],
          ["Tupl", "Tuple", "Casgliad trefnus na ellir ei newid.", "An ordered collection that can't be changed."],
          ["Geiriadur", "Dictionary", "Parau allwedd: gwerth.", "Key: value pairs."],
          ["append()", "append()", "Ychwanegu eitem at ddiwedd rhestr.", "Adds an item to the end of a list."],
          ["split()", "split()", "Rhannu llinyn yn rhestr.", "Splits a string into a list."],
          ["Cofnod hyd sefydlog", "Fixed-length record", "Cofnod lle mae gan bob maes nifer penodol o nodau.", "A record where every field has a set number of characters."]
        ]
      },
      {
        id: "gk-pyfunc", cy: "Python: ffwythiannau a modiwlau", en: "Python: functions and modules",
        n: [
          [R`**Ffwythiant:** bloc o god gydag enw: ⟦def area(w, h):⟧ … ⟦return w * h⟧. **Paramedrau** yw'r enwau yn y diffiniad; **arguments** yw'r gwerthoedd sy'n cael eu pasio: ⟦area(3, 4)⟧. Mae ⟦return⟧ yn anfon gwerth yn ôl ac yn gorffen y ffwythiant; heb ⟦return⟧, y gwerth yw ⟦None⟧.`, R`**Function:** a named block of code: ⟦def area(w, h):⟧ … ⟦return w * h⟧. **Parameters** are the names in the definition; **arguments** are the values passed: ⟦area(3, 4)⟧. ⟦return⟧ sends a value back and ends the function; without ⟦return⟧, the value is ⟦None⟧.`],
          [R`**Cwmpas:** mae newidyn a grëwyd y tu mewn i ffwythiant yn **lleol**: dim ond yno mae'n bodoli. Mae newidyn y tu allan i bob ffwythiant yn **fyd-eang**. Mae'n well pasio gwerthoedd i mewn a'u dychwelyd na newid newidynnau byd-eang.`, R`**Scope:** a variable created inside a function is **local**: it only exists there. A variable outside every function is **global**. It is better to pass values in and return them than to change global variables.`],
          [R`**Manteision is-raglenni:** dim ailadrodd cod, profi pob rhan ar wahân, timau'n gweithio ar rannau gwahanol, ailddefnyddio, haws ei ddarllen. **Rhyngwyneb clir:** enw, paramedrau a gwerth dychwelyd wedi'u dogfennu (e.e. mewn **docstring**).`, R`**Benefits of subroutines:** no repeated code, test each part separately, teams work on different parts, reuse, easier to read. **Clear interface:** name, parameters and return value documented (e.g. in a **docstring**).`],
          [R`**Modiwlau:** ⟦import random⟧ → ⟦random.randint(1, 6)⟧; ⟦import math⟧ → ⟦math.sqrt(16)⟧; ⟦from datetime import date⟧. Gallwch roi eich ffwythiannau eich hun mewn ffeil ⟦.py⟧ arall a'i mewnforio. **Methodau** yw ffwythiannau sy'n perthyn i wrthrych: ⟦name.upper()⟧.`, R`**Modules:** ⟦import random⟧ → ⟦random.randint(1, 6)⟧; ⟦import math⟧ → ⟦math.sqrt(16)⟧; ⟦from datetime import date⟧. You can put your own functions in another ⟦.py⟧ file and import it. **Methods** are functions that belong to an object: ⟦name.upper()⟧.`]
        ],
        q: [
          Qn("gkq-pu-1", 1, out(W, E, "def area(w, h):\n    return w * h\n\nprint(area(3, 4) + area(2, 5))"), [["", 22]], [R`Dau alwad.`, R`Two calls.`], [[R`$12 + 10 = 22$`], [R`$12 + 10 = 22$`]]),
          Qn("gkq-pu-2", 2, out(W, E, "def double(n):\n    n = n * 2\n    return n\n\nx = 5\ndouble(x)\nprint(x)"), [["", 5]], [R`Mae'r gwerth dychwelyd yn cael ei anwybyddu.`, R`The return value is ignored.`], [[R`Mae ⟦n⟧ yn lleol; dydy ⟦x⟧ ddim yn newid, ac ni chafodd y canlyniad ei gadw.`], [R`⟦n⟧ is local; ⟦x⟧ doesn't change, and the result wasn't kept.`]]),
          Qm("gkq-pu-3", 1, [R`Yn ⟦def greet(name):⟧, beth yw ⟦name⟧?`, R`In ⟦def greet(name):⟧, what is ⟦name⟧?`], [[R`Paramedr`, R`A parameter`], [R`Argument`, R`An argument`], [R`Modiwl`, R`A module`]], [R`Yn y diffiniad.`, R`In the definition.`], [[R`Paramedr yn y diffiniad; argument yn yr alwad.`], [R`Parameter in the definition; argument in the call.`]]),
          Qn("gkq-pu-4", 2, out(W, E, "def mystery(a, b):\n    if a > b:\n        return a - b\n    return b - a\n\nprint(mystery(3, 10) + mystery(8, 2))"), [["", 13]], [R`Gwahaniaeth positif.`, R`Positive difference.`], [[R`$7 + 6 = 13$`], [R`$7 + 6 = 13$`]]),
          Qm("gkq-pu-5", 1, [R`Pa linell sy'n rhoi rhif cyfan ar hap o $1$ i $6$?`, R`Which line gives a random whole number from $1$ to $6$?`], [[R`⟦random.randint(1, 6)⟧ ar ôl ⟦import random⟧`, R`⟦random.randint(1, 6)⟧ after ⟦import random⟧`], [R`⟦random(6)⟧`, R`⟦random(6)⟧`], [R`⟦math.random(1, 6)⟧`, R`⟦math.random(1, 6)⟧`]], [R`Y modiwl random.`, R`The random module.`], [[R`Mae ⟦randint⟧ yn cynnwys y ddau ben.`], [R`⟦randint⟧ includes both ends.`]]),
          Qm("gkq-pu-6", 2, [R`Pam mae'n well defnyddio ffwythiant ⟦vat(price)⟧ na theipio'r cyfrifiad TAW mewn pum lle?`, R`Why is it better to use a function ⟦vat(price)⟧ than to type the VAT calculation in five places?`], [[R`Dim ond un lle sydd i'w newid os yw'r gyfradd yn newid, a gellir ei brofi unwaith`, R`There is only one place to change if the rate changes, and it can be tested once`], [R`Mae ffwythiannau bob amser yn rhedeg yn gyflymach`, R`Functions always run faster`], [R`Mae'n cuddio'r cod rhag y defnyddiwr`, R`It hides the code from the user`]], [R`Cynaladwyedd.`, R`Maintainability.`], [[R`Llai o ailadrodd, haws ei gynnal.`], [R`Less repetition, easier to maintain.`]])
        ],
        c: [
          ["Ffwythiant", "Function", "Is-raglen gydag enw sy'n gallu dychwelyd gwerth.", "A named subroutine that can return a value."],
          ["Paramedr", "Parameter", "Enw yn niffiniad ffwythiant ar gyfer gwerth sy'n cael ei basio i mewn.", "A name in a function's definition for a value passed in."],
          ["Argument", "Argument", "Y gwerth sy'n cael ei basio wrth alw ffwythiant.", "The value passed when calling a function."],
          ["return", "return", "Anfon gwerth yn ôl o ffwythiant.", "Sends a value back from a function."],
          ["Newidyn lleol", "Local variable", "Newidyn sy'n bodoli y tu mewn i ffwythiant yn unig.", "A variable that exists only inside a function."],
          ["Newidyn byd-eang", "Global variable", "Newidyn sydd ar gael drwy'r rhaglen gyfan.", "A variable available across the whole program."],
          ["Modiwl", "Module", "Ffeil o god y gellir ei mewnforio.", "A file of code that can be imported."],
          ["Method", "Method", "Ffwythiant sy'n perthyn i wrthrych, e.e. .upper().", "A function that belongs to an object, e.g. .upper()."]
        ]
      },
      {
        id: "gk-pyfile", cy: "Python: ffeiliau, dilysu a dilysu hunaniaeth", en: "Python: files, validation and authentication",
        n: [
          [R`**Agor ffeil:** ⟦open("data.txt", "r")⟧ (darllen), ⟦"w"⟧ (ysgrifennu: **yn dileu'r** cynnwys), ⟦"a"⟧ (atodi at y diwedd). Mae ⟦with open(...) as f:⟧ yn cau'r ffeil yn awtomatig. **Darllen:** ⟦f.readline()⟧, ⟦f.readlines()⟧, ⟦for line in f:⟧. Tynnwch y llinell newydd gyda ⟦.strip()⟧.`, R`**Opening a file:** ⟦open("data.txt", "r")⟧ (read), ⟦"w"⟧ (write: **erases** the contents), ⟦"a"⟧ (append to the end). ⟦with open(...) as f:⟧ closes the file automatically. **Reading:** ⟦f.readline()⟧, ⟦f.readlines()⟧, ⟦for line in f:⟧. Remove the newline with ⟦.strip()⟧.`],
          [R`**Ysgrifennu:** ⟦f.write(name + "," + str(score) + "\n")⟧: rhaid troi rhifau'n llinynnau ac ychwanegu llinell newydd. **Ffeil CSV:** un cofnod fesul llinell, meysydd wedi'u gwahanu gan atalnodau; darllenwch gyda ⟦line.strip().split(",")⟧.`, R`**Writing:** ⟦f.write(name + "," + str(score) + "\n")⟧: numbers must be turned into strings and a newline added. **CSV file:** one record per line, fields separated by commas; read with ⟦line.strip().split(",")⟧.`],
          [R`**Arferion dilysu:** dolen ⟦while⟧ sy'n gofyn eto nes bod y mewnbwn yn iawn: gwiriad **amrediad**, **hyd** (⟦len(pw) >= 8⟧), **presenoldeb** (⟦!= ""⟧), **math** (⟦s.isdigit()⟧) a **fformat**. Mae ⟦try⟧/⟦except ValueError⟧ yn dal mewnbwn nad yw'n rhif heb i'r rhaglen chwalu.`, R`**Validation routines:** a ⟦while⟧ loop that asks again until the input is valid: **range**, **length** (⟦len(pw) >= 8⟧), **presence** (⟦!= ""⟧), **type** (⟦s.isdigit()⟧) and **format** checks. ⟦try⟧/⟦except ValueError⟧ catches non-numeric input without the program crashing.`],
          [R`**Dilysu hunaniaeth (mewngofnodi):** cymharu'r enw defnyddiwr a'r cyfrinair â'r rhai sydd wedi'u storio (e.e. mewn ffeil), cyfyngu ar nifer yr ymdrechion (e.e. $3$), peidio â dweud *pa un* oedd yn anghywir. Mewn system go iawn, dylid storio **stwnsh** (hash) o'r cyfrinair, nid y cyfrinair ei hun.`, R`**Authentication (login):** compare the username and password with the stored ones (e.g. in a file), limit the number of attempts (e.g. $3$), don't say *which* one was wrong. In a real system, store a **hash** of the password, not the password itself.`]
        ],
        q: [
          Qm("gkq-pi-1", 1, [R`Mae rhaglen yn agor ⟦scores.txt⟧ gyda modd ⟦"w"⟧ i ychwanegu sgôr newydd. Beth yw'r broblem?`, R`A program opens ⟦scores.txt⟧ with mode ⟦"w"⟧ to add a new score. What is the problem?`], [[R`Mae ⟦"w"⟧ yn dileu'r sgoriau sydd yno; dylai ddefnyddio ⟦"a"⟧`, R`⟦"w"⟧ erases the existing scores; it should use ⟦"a"⟧`], [R`Ni all ffeiliau ⟦.txt⟧ ddal rhifau`, R`⟦.txt⟧ files can't hold numbers`], [R`Rhaid defnyddio ⟦"r"⟧ i ysgrifennu`, R`⟦"r"⟧ must be used to write`]], [R`Atodi.`, R`Append.`], [[R`⟦"a"⟧ = atodi at y diwedd.`], [R`⟦"a"⟧ = append to the end.`]]),
          Qn("gkq-pi-2", 2, [R`Mae ⟦pupils.txt⟧ yn cynnwys tair llinell: ⟦Elin,72⟧, ⟦Huw,58⟧, ⟦Siân,90⟧. Beth yw'r allbwn?` + code('total = 0\nwith open("pupils.txt") as f:\n    for line in f:\n        total += int(line.strip().split(",")[1])\nprint(total)'), R`⟦pupils.txt⟧ holds three lines: ⟦Elin,72⟧, ⟦Huw,58⟧, ⟦Siân,90⟧. What is the output?` + code('total = 0\nwith open("pupils.txt") as f:\n    for line in f:\n        total += int(line.strip().split(",")[1])\nprint(total)')], [["", 220]], [R`Yr ail faes.`, R`The second field.`], [[R`$72 + 58 + 90 = 220$`], [R`$72 + 58 + 90 = 220$`]]),
          Qm("gkq-pi-3", 2, [R`Pa linell sy'n ysgrifennu ⟦Elin⟧ a'i sgôr ⟦score⟧ (cyfanrif) fel un llinell CSV?`, R`Which line writes ⟦Elin⟧ and her ⟦score⟧ (an integer) as one CSV line?`], [[R`⟦f.write("Elin," + str(score) + "\n")⟧`, R`⟦f.write("Elin," + str(score) + "\n")⟧`], [R`⟦f.write("Elin", score)⟧`, R`⟦f.write("Elin", score)⟧`], [R`⟦f.write("Elin," + score)⟧`, R`⟦f.write("Elin," + score)⟧`]], [R`Dim ond un llinyn mae ⟦write⟧ yn ei gymryd.`, R`⟦write⟧ takes only one string.`], [[R`Troi'n llinyn, uno, ychwanegu ⟦\n⟧.`], [R`Convert to string, join, add ⟦\n⟧.`]]),
          Qm("gkq-pi-4", 1, [R`Pa wiriad sy'n sicrhau bod cyfrinair o leiaf $8$ nod?`, R`Which check makes sure a password is at least $8$ characters?`], [[R`⟦len(pw) >= 8⟧`, R`⟦len(pw) >= 8⟧`], [R`⟦pw >= 8⟧`, R`⟦pw >= 8⟧`], [R`⟦pw.isdigit()⟧`, R`⟦pw.isdigit()⟧`]], [R`Hyd.`, R`Length.`], [[R`Gwiriad hyd gyda ⟦len()⟧.`], [R`A length check with ⟦len()⟧.`]]),
          Qm("gkq-pi-5", 2, [R`Pam na ddylai neges mewngofnodi ddweud "Cyfrinair anghywir" yn hytrach na "Enw defnyddiwr neu gyfrinair anghywir"?`, R`Why should a login message not say "Wrong password" rather than "Wrong username or password"?`], [[R`Byddai'n dweud wrth ymosodwr fod yr enw defnyddiwr yn bodoli`, R`It would tell an attacker that the username exists`], [R`Mae'n rhy hir`, R`It is too long`], [R`Ni all Python argraffu'r gair "cyfrinair"`, R`Python can't print the word "password"`]], [R`Peidio â rhoi cliwiau.`, R`Giving no clues.`], [[R`Mae neges gyffredinol yn ei gwneud yn anoddach dyfalu cyfrifon.`], [R`A general message makes accounts harder to guess.`]]),
          Qm("gkq-pi-6", 1, [R`Beth mae ⟦except ValueError⟧ yn ei ddal yn ⟦n = int(input())⟧?`, R`What does ⟦except ValueError⟧ catch in ⟦n = int(input())⟧?`], [[R`Mewnbwn na ellir ei droi'n gyfanrif, e.e. "deg"`, R`Input that can't be turned into an integer, e.g. "ten"`], [R`Rhifau negatif`, R`Negative numbers`], [R`Ffeiliau coll`, R`Missing files`]], [R`Gwerth anghywir.`, R`Wrong value.`], [[R`Mae ⟦int("deg")⟧ yn codi ⟦ValueError⟧.`], [R`⟦int("ten")⟧ raises ⟦ValueError⟧.`]])
        ],
        c: [
          ["Modd darllen", "Read mode", "Agor ffeil i'w darllen: \"r\".", "Opening a file to read it: \"r\"."],
          ["Modd ysgrifennu", "Write mode", "\"w\": creu neu ddileu cynnwys ffeil ac ysgrifennu.", "\"w\": creates or erases a file and writes."],
          ["Modd atodi", "Append mode", "\"a\": ysgrifennu at ddiwedd ffeil.", "\"a\": writes to the end of a file."],
          ["CSV", "CSV", "Gwerthoedd wedi'u gwahanu gan atalnodau, un cofnod fesul llinell.", "Comma-separated values, one record per line."],
          ["strip()", "strip()", "Tynnu bylchau a llinellau newydd o'r ddau ben.", "Removes spaces and newlines from both ends."],
          ["try / except", "try / except", "Dal gwall amser rhedeg heb chwalu.", "Catches a runtime error without crashing."],
          ["Dilysu hunaniaeth", "Authentication", "Cadarnhau pwy yw defnyddiwr, e.e. cyfrinair.", "Confirming who a user is, e.g. a password."],
          ["Stwnsh (hash)", "Hash", "Gwerth sefydlog wedi'i gyfrifo o ddata; ni ellir ei droi'n ôl.", "A fixed value calculated from data; it can't be reversed."]
        ]
      },
      {
        id: "gk-pygui", cy: "Python: rhyngwynebau Tkinter", en: "Python: Tkinter interfaces",
        n: [
          [R`**Strwythur:** ⟦import tkinter as tk⟧, ⟦root = tk.Tk()⟧ (y ffenestr), ⟦root.title("…")⟧, creu **teclynnau**, eu gosod, yna ⟦root.mainloop()⟧ (yn aros am ddigwyddiadau). Mae rhaglen GUI yn **cael ei gyrru gan ddigwyddiadau**: mae cod yn rhedeg pan fydd y defnyddiwr yn clicio.`, R`**Structure:** ⟦import tkinter as tk⟧, ⟦root = tk.Tk()⟧ (the window), ⟦root.title("…")⟧, create **widgets**, place them, then ⟦root.mainloop()⟧ (waits for events). A GUI program is **event-driven**: code runs when the user clicks.`],
          [R`**Teclynnau:** ⟦Label⟧ (testun), ⟦Entry⟧ (mewnbwn un llinell; ⟦e.get()⟧ yn rhoi'r testun), ⟦Button⟧ (⟦command=submit⟧: enw'r ffwythiant, **heb** gromfachau), ⟦Frame⟧ (grŵpio teclynnau), ⟦Listbox⟧, ⟦Checkbutton⟧, ⟦messagebox.showinfo()⟧.`, R`**Widgets:** ⟦Label⟧ (text), ⟦Entry⟧ (one-line input; ⟦e.get()⟧ gives the text), ⟦Button⟧ (⟦command=submit⟧: the function's name, **without** brackets), ⟦Frame⟧ (groups widgets), ⟦Listbox⟧, ⟦Checkbutton⟧, ⟦messagebox.showinfo()⟧.`],
          [R`**Rheolwyr geometreg:** ⟦pack()⟧ (pentyrru), ⟦grid(row=0, column=1)⟧ (tabl: gorau ar gyfer ffurflenni), ⟦place(x=…, y=…)⟧ (safle union). Peidiwch â chymysgu ⟦pack⟧ a ⟦grid⟧ yn yr un cynhwysydd. Newid label: ⟦lbl.config(text="…")⟧.`, R`**Geometry managers:** ⟦pack()⟧ (stacking), ⟦grid(row=0, column=1)⟧ (a table: best for forms), ⟦place(x=…, y=…)⟧ (exact position). Don't mix ⟦pack⟧ and ⟦grid⟧ in the same container. Change a label: ⟦lbl.config(text="…")⟧.`],
          [R`**Dylunio rhyngwyneb:** labeli clir wrth bob blwch, trefn resymegol (top i'r gwaelod), negeseuon gwall defnyddiol, dilysu'r mewnbwn cyn ei ddefnyddio, botwm sy'n dweud beth mae'n ei wneud ("Cadw", nid "Iawn"). Brasluniwch y sgrin a rhestrwch y teclynnau cyn codio.`, R`**Interface design:** clear labels by every box, a logical order (top to bottom), helpful error messages, validate input before using it, a button that says what it does ("Save", not "OK"). Sketch the screen and list the widgets before coding.`]
        ],
        q: [
          Qm("gkq-pg-1", 1, [R`Pa declyn sy'n gadael i'r defnyddiwr deipio ei enw?`, R`Which widget lets the user type their name?`], [[R`⟦Entry⟧`, R`⟦Entry⟧`], [R`⟦Label⟧`, R`⟦Label⟧`], [R`⟦Frame⟧`, R`⟦Frame⟧`]], [R`Mewnbwn un llinell.`, R`One-line input.`], [[R`⟦Entry⟧; darllenwch gyda ⟦.get()⟧.`], [R`⟦Entry⟧; read it with ⟦.get()⟧.`]]),
          Qm("gkq-pg-2", 2, [R`Mae'r ffwythiant yn rhedeg unwaith pan mae'r rhaglen yn dechrau, ond dim byd pan gliciwch y botwm. Pam?` + code('btn = tk.Button(root, text="Save", command=save())'), R`The function runs once when the program starts, but nothing happens when you click the button. Why?` + code('btn = tk.Button(root, text="Save", command=save())')], [[R`Mae ⟦save()⟧ yn galw'r ffwythiant ar unwaith; dylai fod yn ⟦command=save⟧`, R`⟦save()⟧ calls the function at once; it should be ⟦command=save⟧`], [R`Mae angen ⟦pack()⟧ ar y ffwythiant`, R`The function needs ⟦pack()⟧`], [R`Ni all botymau alw ffwythiannau`, R`Buttons can't call functions`]], [R`Y cromfachau.`, R`The brackets.`], [[R`Pasiwch enw'r ffwythiant, nid ei ganlyniad.`], [R`Pass the function's name, not its result.`]]),
          Qm("gkq-pg-3", 1, [R`Beth mae ⟦root.mainloop()⟧ yn ei wneud?`, R`What does ⟦root.mainloop()⟧ do?`], [[R`Dangos y ffenestr ac aros am ddigwyddiadau fel cliciau`, R`Shows the window and waits for events such as clicks`], [R`Cau'r ffenestr`, R`Closes the window`], [R`Ailadrodd y cod i gyd $100$ gwaith`, R`Repeats all the code $100$ times`]], [R`Wedi'i yrru gan ddigwyddiadau.`, R`Event-driven.`], [[R`Heb ⟦mainloop()⟧, mae'r rhaglen yn gorffen ar unwaith.`], [R`Without ⟦mainloop()⟧, the program ends at once.`]]),
          Qm("gkq-pg-4", 1, [R`Pa reolwr geometreg sydd orau ar gyfer ffurflen gyda labeli a blychau mewn rhesi?`, R`Which geometry manager is best for a form with labels and boxes in rows?`], [[R`⟦grid()⟧`, R`⟦grid()⟧`], [R`⟦place()⟧`, R`⟦place()⟧`], [R`⟦mainloop()⟧`, R`⟦mainloop()⟧`]], [R`Rhesi a cholofnau.`, R`Rows and columns.`], [[R`Mae ⟦grid⟧ yn alinio teclynnau mewn tabl.`], [R`⟦grid⟧ lines widgets up in a table.`]]),
          Qm("gkq-pg-5", 2, [R`Sut mae newid testun label ⟦msg⟧ i "Wedi'i gadw" ar ôl clicio?`, R`How do you change the text of label ⟦msg⟧ to "Saved" after a click?`], [[R`⟦msg.config(text="Saved")⟧ y tu mewn i ffwythiant y botwm`, R`⟦msg.config(text="Saved")⟧ inside the button's function`], [R`⟦msg = "Saved"⟧`, R`⟦msg = "Saved"⟧`], [R`⟦print("Saved")⟧`, R`⟦print("Saved")⟧`]], [R`config.`, R`config.`], [[R`Mae ⟦config⟧ yn newid priodwedd teclyn sy'n bodoli.`], [R`⟦config⟧ changes a property of an existing widget.`]]),
          Qm("gkq-pg-6", 2, [R`Mae defnyddiwr yn teipio "pymtheg" mewn blwch oed ac yn clicio Cadw. Beth ddylai'r rhaglen ei wneud?`, R`A user types "fifteen" in an age box and clicks Save. What should the program do?`], [[R`Dangos neges glir yn gofyn am rif, a pheidio â chadw`, R`Show a clear message asking for a number, and not save`], [R`Chwalu gyda ⟦ValueError⟧`, R`Crash with a ⟦ValueError⟧`], [R`Cadw "pymtheg" fel oed`, R`Save "fifteen" as the age`]], [R`Dilysu yn gyntaf.`, R`Validate first.`], [[R`Dilyswch y mewnbwn a rhowch adborth defnyddiol.`], [R`Validate the input and give helpful feedback.`]])
        ],
        c: [
          ["Tkinter", "Tkinter", "Llyfrgell Python ar gyfer rhyngwynebau graffigol.", "Python's library for graphical interfaces."],
          ["Teclyn", "Widget", "Elfen ar sgrin, e.e. botwm neu label.", "An element on screen, e.g. a button or label."],
          ["Entry", "Entry", "Blwch mewnbwn un llinell.", "A one-line input box."],
          ["Button", "Button", "Teclyn sy'n galw ffwythiant pan gaiff ei glicio.", "A widget that calls a function when clicked."],
          ["Frame", "Frame", "Cynhwysydd i grwpio teclynnau.", "A container to group widgets."],
          ["grid()", "grid()", "Gosod teclynnau mewn rhesi a cholofnau.", "Places widgets in rows and columns."],
          ["mainloop()", "mainloop()", "Dangos y ffenestr ac aros am ddigwyddiadau.", "Shows the window and waits for events."],
          ["Wedi'i yrru gan ddigwyddiadau", "Event-driven", "Cod sy'n rhedeg mewn ymateb i weithredoedd y defnyddiwr.", "Code that runs in response to the user's actions."]
        ]
      },
      {
        id: "gk-pytest", cy: "Profi, mireinio a gwerthuso", en: "Testing, refinement and evaluation",
        n: [
          [R`**Strategaeth brofi:** cynllun sy'n nodi beth i'w brofi, y **data prawf**, y **canlyniad disgwyliedig**, y canlyniad gwirioneddol a'r camau nesaf. Profi **yn ystod** datblygu (pob ffwythiant wrth ei ysgrifennu) ac **ar y diwedd** (y rhaglen gyfan yn erbyn y gofynion).`, R`**Test strategy:** a plan stating what to test, the **test data**, the **expected result**, the actual result and next steps. Test **during** development (each function as it's written) and **at the end** (the whole program against the requirements).`],
          [R`**Data prawf** ar gyfer marc $0$–$100$: **nodweddiadol** (normal: $57$), **eithafol** (ar y ffin, yn ddilys: $0$ a $100$), **gwallus** (dylai gael ei wrthod: $-5$, $101$, "deg"). Mae'r terfynau'n dal gwallau ⟦<⟧ yn lle ⟦<=⟧.`, R`**Test data** for a mark $0$–$100$: **typical** (normal: $57$), **extreme** (on the boundary, valid: $0$ and $100$), **erroneous** (should be rejected: $-5$, $101$, "ten"). The boundaries catch ⟦<⟧ instead of ⟦<=⟧ mistakes.`],
          [R`**Mireinio:** ymateb i **ofynion newydd** (e.e. "ychwanegwch ddisgownt i aelodau"), gwella **effeithlonrwydd** (dolen sy'n stopio'n gynnar, llai o ailadrodd), a **dangos y newidiadau**: hen god, cod newydd, pam. Ar ôl newid, **profwch eto** (gan gynnwys hen brofion).`, R`**Refinement:** respond to **new requirements** (e.g. "add a member discount"), improve **efficiency** (a loop that stops early, less repetition), and **show the changes**: old code, new code, why. After a change, **test again** (including old tests).`],
          [R`**Gwerthuso:** cymharu'r datrysiad â **phob gofyniad**, trafod **cryfderau a gwendidau**, esbonio dewisiadau gan ddefnyddio termau technegol (dilysu, modiwlaredd, strwythur data), ac awgrymu gwelliannau penodol. Osgoi "mae'n gweithio'n dda": rhowch dystiolaeth o'r profion.`, R`**Evaluation:** compare the solution with **every requirement**, discuss **strengths and weaknesses**, explain choices using technical terms (validation, modularity, data structure), and suggest specific improvements. Avoid "it works well": give evidence from the tests.`]
        ],
        q: [
          Qm("gkq-pt-1", 1, [R`Mae oed yn gorfod bod rhwng $11$ ac $18$. Pa werth yw data prawf **eithafol**?`, R`An age must be between $11$ and $18$. Which value is **extreme** test data?`], [[R`$18$`, R`$18$`], [R`$15$`, R`$15$`], [R`$19$`, R`$19$`]], [R`Ar y ffin, ond yn ddilys.`, R`On the boundary, but valid.`], [[R`$18$: eithafol; $15$: nodweddiadol; $19$: gwallus.`], [R`$18$: extreme; $15$: typical; $19$: erroneous.`]]),
          Qm("gkq-pt-2", 1, [R`Pa un yw data prawf **gwallus** ar gyfer nifer y tocynnau ($1$–$6$)?`, R`Which is **erroneous** test data for the number of tickets ($1$–$6$)?`], [[R`"dau"`, R`"two"`], [R`$1$`, R`$1$`], [R`$4$`, R`$4$`]], [R`Dylai gael ei wrthod.`, R`It should be rejected.`], [[R`Testun yn lle rhif: dylai'r rhaglen ei wrthod.`], [R`Text instead of a number: the program should reject it.`]]),
          Qm("gkq-pt-3", 2, [R`Mae'r cod ⟦if 0 < mark < 100:⟧ yn gwirio marc $0$–$100$. Pa ddata prawf sy'n datgelu'r gwall?`, R`The code ⟦if 0 < mark < 100:⟧ checks a mark $0$–$100$. Which test data reveals the error?`], [[R`$0$ a $100$`, R`$0$ and $100$`], [R`$50$`, R`$50$`], [R`$-10$`, R`$-10$`]], [R`Y terfynau.`, R`The boundaries.`], [[R`Mae $0$ a $100$ yn ddilys ond yn cael eu gwrthod: dylai fod yn ⟦<=⟧.`], [R`$0$ and $100$ are valid but get rejected: it should be ⟦<=⟧.`]]),
          Qm("gkq-pt-4", 1, [R`Ar ôl ychwanegu nodwedd newydd, pam ddylech chi redeg yr hen brofion eto?`, R`After adding a new feature, why should you run the old tests again?`], [[R`I wirio nad yw'r newid wedi torri rhywbeth oedd yn gweithio`, R`To check the change hasn't broken something that worked`], [R`Mae'r hen brofion yn dileu gwallau`, R`Old tests delete bugs`], [R`Does dim angen`, R`There is no need`]], [R`Effeithiau annisgwyl.`, R`Unexpected effects.`], [[R`Gall newid mewn un lle effeithio ar rannau eraill.`], [R`A change in one place can affect other parts.`]]),
          Qm("gkq-pt-5", 2, [R`Pa frawddeg werthuso sydd orau?`, R`Which evaluation sentence is best?`], [[R`Mae'r gwiriad amrediad yn gwrthod marciau y tu allan i $0$–$100$, fel y dangosodd profion $4$ i $6$; gellid ychwanegu gwiriad math`, R`The range check rejects marks outside $0$–$100$, as tests $4$ to $6$ showed; a type check could be added`], [R`Mae'r rhaglen yn gweithio'n dda iawn`, R`The program works very well`], [R`Roeddwn i'n hoffi ysgrifennu'r rhaglen`, R`I enjoyed writing the program`]], [R`Tystiolaeth a thermau.`, R`Evidence and terms.`], [[R`Mae'n cyfeirio at ofyniad, tystiolaeth brofi a gwelliant penodol.`], [R`It refers to a requirement, test evidence and a specific improvement.`]]),
          Qm("gkq-pt-6", 2, [R`Mae dolen yn chwilio rhestr am enw ac yn parhau ar ôl ei ddarganfod. Pa fireinio sy'n gwella effeithlonrwydd?`, R`A loop searches a list for a name and carries on after finding it. Which refinement improves efficiency?`], [[R`Stopio'r ddolen (⟦break⟧) cyn gynted ag y mae'r enw wedi'i ddarganfod`, R`Stop the loop (⟦break⟧) as soon as the name is found`], [R`Ychwanegu mwy o sylwadau`, R`Add more comments`], [R`Newid enwau'r newidynnau`, R`Rename the variables`]], [R`Llai o gamau.`, R`Fewer steps.`], [[R`Mae stopio'n gynnar yn osgoi cymariaethau diangen.`], [R`Stopping early avoids needless comparisons.`]])
        ],
        c: [
          ["Cynllun prawf", "Test plan", "Rhestr o brofion gyda data, canlyniad disgwyliedig a gwirioneddol.", "A list of tests with data, expected and actual results."],
          ["Data nodweddiadol", "Typical data", "Data normal, dilys.", "Normal, valid data."],
          ["Data eithafol", "Extreme data", "Data dilys ar ffin yr amrediad.", "Valid data on the boundary of the range."],
          ["Data gwallus", "Erroneous data", "Data annilys a ddylai gael ei wrthod.", "Invalid data that should be rejected."],
          ["Canlyniad disgwyliedig", "Expected result", "Beth ddylai ddigwydd os yw'r rhaglen yn gywir.", "What should happen if the program is correct."],
          ["Mireinio", "Refinement", "Gwella cod mewn ymateb i brofion neu ofynion newydd.", "Improving code in response to tests or new requirements."],
          ["Effeithlonrwydd", "Efficiency", "Defnyddio llai o gamau, amser neu gof.", "Using fewer steps, less time or memory."],
          ["Gwerthuso", "Evaluation", "Barnu'r datrysiad yn erbyn y gofynion gyda thystiolaeth.", "Judging the solution against the requirements with evidence."]
        ]
      }
    ]
  });
})();
