// GCSE Computer Science, Unit 2 lessons (Python 3, IDLE, Tkinter). Code is the same in both languages. Welsh is a first draft.
(() => {
  const R = String.raw;
  const L = (window.LESSONS = window.LESSONS || {});
  const P = (cy, en, ...steps) => ({ t: [cy, en], steps });
  const T = (cy, en, x) => Object.assign({ r: [cy, en] }, x || {});
  const EX = (qcy, qen, scy, sen) => ({ ex: [qcy, qen], s: [scy, sen] });
  const MC = (cy, en, o, wcy, wen) => ({ mc: [cy, en], o, k: 0, w: [wcy, wen] });
  const C = (c) => "\n~~~\n" + c + "\n~~~\n";

  L["gk-pybasic"] = { parts: [
    P("Newidynnau, mewnbwn ac allbwn", "Variables, input and output",
      T(R`Mae newidyn yn cael ei greu y tro cyntaf rydych chi'n rhoi gwerth iddo. Mae ⟦input()⟧ bob amser yn rhoi **llinyn**, felly troswch i rif cyn gwneud mathemateg:` + C('name = input("Enw: ")\nage = int(input("Oed: "))\nprint(f"Helo {name}, blwyddyn nesaf byddi di\'n {age + 1}")'), R`A variable is created the first time you give it a value. ⟦input()⟧ always gives a **string**, so convert to a number before doing maths:` + C('name = input("Name: ")\nage = int(input("Age: "))\nprint(f"Hello {name}, next year you will be {age + 1}")')),
      MC(R`Beth mae ⟦print("5" + "5")⟧ yn ei ddangos?`, R`What does ⟦print("5" + "5")⟧ show?`, [[R`⟦55⟧`, R`⟦55⟧`], [R`⟦10⟧`, R`⟦10⟧`], [R`Gwall`, R`An error`]],
        R`Llinynnau: mae ⟦+⟧ yn eu huno.`, R`Strings: ⟦+⟧ joins them.`)),
    P("Gweithredwyr", "Operators",
      T(R`⟦/⟧ yn rhoi ⟦float⟧ bob amser; ⟦//⟧ yn rhannu cyfanrif; ⟦%⟧ yn rhoi'r gweddill; ⟦**⟧ yw pŵer. Patrwm defnyddiol: mae ⟦n % 2 == 0⟧ yn wir ar gyfer eilrifau. Trefn: cromfachau, pŵer, ⟦* / // %⟧, yna ⟦+ -⟧.`, R`⟦/⟧ always gives a ⟦float⟧; ⟦//⟧ is integer division; ⟦%⟧ gives the remainder; ⟦**⟧ is power. Useful pattern: ⟦n % 2 == 0⟧ is true for even numbers. Order: brackets, power, ⟦* / // %⟧, then ⟦+ -⟧.`),
      EX(R`Mae ⟦mins = 135⟧. Ysgrifennwch god sy'n dangos ⟦2 awr 15 munud⟧.`, R`⟦mins = 135⟧. Write code that shows ⟦2 h 15 min⟧.`,
        [R`⟦hours = mins // 60⟧ → $2$; ⟦left = mins % 60⟧ → $15$.`, R`⟦print(hours, "awr", left, "munud")⟧`], [R`⟦hours = mins // 60⟧ → $2$; ⟦left = mins % 60⟧ → $15$.`, R`⟦print(hours, "h", left, "min")⟧`]))
  ] };

  L["gk-pyflow"] = { parts: [
    P("if, elif ac else", "if, elif and else",
      T(R`Mae Python yn gwirio'r amodau o'r top i lawr ac yn rhedeg y gangen **wir gyntaf** yn unig. Mae'r mewnoliad yn dangos pa linellau sydd y tu mewn:` + C('if mark >= 70:\n    grade = "A"\nelif mark >= 50:\n    grade = "C"\nelse:\n    grade = "U"'), R`Python checks the conditions from the top down and runs only the **first true** branch. The indentation shows which lines are inside:` + C('if mark >= 70:\n    grade = "A"\nelif mark >= 50:\n    grade = "C"\nelse:\n    grade = "U"')),
      MC(R`Beth yw ⟦grade⟧ os yw ⟦mark = 70⟧?`, R`What is ⟦grade⟧ if ⟦mark = 70⟧?`, [[R`⟦"A"⟧`, R`⟦"A"⟧`], [R`⟦"C"⟧`, R`⟦"C"⟧`], [R`⟦"A"⟧ ac yna ⟦"C"⟧`, R`⟦"A"⟧ and then ⟦"C"⟧`]],
        R`Mae ⟦70 >= 70⟧ yn wir, a dim ond un gangen sy'n rhedeg.`, R`⟦70 >= 70⟧ is true, and only one branch runs.`)),
    P("Dolenni", "Loops",
      T(R`Defnyddiwch ⟦for⟧ pan fyddwch yn gwybod sawl gwaith; ⟦while⟧ pan fydd yn dibynnu ar amod. Patrwm dilysu:` + C('n = int(input("1-10: "))\nwhile n < 1 or n > 10:\n    n = int(input("Rhaid bod rhwng 1 a 10: "))'), R`Use ⟦for⟧ when you know how many times; ⟦while⟧ when it depends on a condition. Validation pattern:` + C('n = int(input("1-10: "))\nwhile n < 1 or n > 10:\n    n = int(input("Must be between 1 and 10: "))')),
      EX(R`Ysgrifennwch ddolen sy'n argraffu tabl $7$ o $7 \times 1$ i $7 \times 12$.`, R`Write a loop that prints the $7$ times table from $7 \times 1$ to $7 \times 12$.`,
        [R`⟦for i in range(1, 13):⟧`, R`⟦    print(7, "x", i, "=", 7 * i)⟧`, R`Mae ⟦range(1, 13)⟧ yn stopio cyn $13$, felly mae $12$ wedi'i gynnwys.`], [R`⟦for i in range(1, 13):⟧`, R`⟦    print(7, "x", i, "=", 7 * i)⟧`, R`⟦range(1, 13)⟧ stops before $13$, so $12$ is included.`]))
  ] };

  L["gk-pydata"] = { parts: [
    P("Llinynnau", "Strings",
      T(R`Mae llinyn yn ddilyniant o nodau gyda mynegai o $0$. ⟦s[0]⟧ yw'r cyntaf, ⟦s[-1]⟧ yw'r olaf, ⟦s[2:5]⟧ yw nodau $2$ i $4$. Methodau defnyddiol: ⟦.upper()⟧, ⟦.lower()⟧, ⟦.strip()⟧, ⟦.split()⟧, ⟦.replace()⟧, a ⟦len()⟧.`, R`A string is a sequence of characters with an index from $0$. ⟦s[0]⟧ is the first, ⟦s[-1]⟧ is the last, ⟦s[2:5]⟧ is characters $2$ to $4$. Useful methods: ⟦.upper()⟧, ⟦.lower()⟧, ⟦.strip()⟧, ⟦.split()⟧, ⟦.replace()⟧, and ⟦len()⟧.`),
      EX(R`Gwnewch god defnyddiwr o'r tair llythyren gyntaf o'r cyfenw (priflythrennau) a'r flwyddyn: ⟦"Jones"⟧, $2011$ → ⟦JON2011⟧.`, R`Make a username from the first three letters of the surname (capitals) and the year: ⟦"Jones"⟧, $2011$ → ⟦JON2011⟧.`,
        [R`⟦code = surname[:3].upper() + str(year)⟧`, R`Rhaid defnyddio ⟦str()⟧ i uno'r flwyddyn.`], [R`⟦code = surname[:3].upper() + str(year)⟧`, R`⟦str()⟧ is needed to join the year.`])),
    P("Rhestri a geiriaduron", "Lists and dictionaries",
      T(R`Mae **rhestr** yn cadw eitemau mewn trefn: ⟦scores.append(8)⟧, ⟦max(scores)⟧, ⟦sum(scores) / len(scores)⟧ (cymedr). Mae **geiriadur** yn edrych i fyny gwerth wrth **allwedd**: ⟦prices = {"tea": 1.2, "cake": 2.5}⟧, ⟦prices["cake"]⟧ → $2.5$. Defnyddiwch ⟦if key in prices:⟧ cyn edrych i fyny i osgoi gwall.`, R`A **list** keeps items in order: ⟦scores.append(8)⟧, ⟦max(scores)⟧, ⟦sum(scores) / len(scores)⟧ (mean). A **dictionary** looks up a value by **key**: ⟦prices = {"tea": 1.2, "cake": 2.5}⟧, ⟦prices["cake"]⟧ → $2.5$. Use ⟦if key in prices:⟧ before looking up to avoid an error.`),
      MC(R`Pa strwythur sydd orau i edrych i fyny pris eitem o'i henw?`, R`Which structure is best for looking up an item's price from its name?`, [[R`Geiriadur`, R`A dictionary`], [R`Tupl`, R`A tuple`], [R`Rhestr o rifau`, R`A list of numbers`]],
        R`Enw → pris yw pâr allwedd: gwerth.`, R`Name → price is a key: value pair.`))
  ] };

  L["gk-pyfunc"] = { parts: [
    P("Diffinio a galw ffwythiannau", "Defining and calling functions",
      T(R`Mae ffwythiant yn cymryd **paramedrau** ac yn **dychwelyd** canlyniad:` + C('def vat(price, rate=0.2):\n    """Return the price including VAT."""\n    return round(price * (1 + rate), 2)\n\ntotal = vat(10)      # 12.0') + R`Mae'r **docstring** yn dogfennu'r rhyngwyneb. Cadwch y canlyniad mewn newidyn, neu bydd yn cael ei golli.`, R`A function takes **parameters** and **returns** a result:` + C('def vat(price, rate=0.2):\n    """Return the price including VAT."""\n    return round(price * (1 + rate), 2)\n\ntotal = vat(10)      # 12.0') + R`The **docstring** documents the interface. Keep the result in a variable, or it is lost.`),
      MC(R`Beth yw ⟦vat(50, 0.05)⟧?`, R`What is ⟦vat(50, 0.05)⟧?`, [[R`$52.5$`, R`$52.5$`], [R`$60.0$`, R`$60.0$`], [R`$2.5$`, R`$2.5$`]],
        R`$50 \times 1.05 = 52.5$; mae'r gyfradd a basiwyd yn disodli'r rhagosodiad.`, R`$50 \times 1.05 = 52.5$; the rate passed replaces the default.`)),
    P("Cwmpas a modiwlau", "Scope and modules",
      T(R`Mae newidynnau a grëwyd y tu mewn i ffwythiant yn **lleol**. I gael gwerth allan, **dychwelwch** ef. I ddefnyddio cod parod, **mewnforiwch** fodiwl: ⟦import random⟧, ⟦random.choice(names)⟧, ⟦random.randint(1, 6)⟧.`, R`Variables created inside a function are **local**. To get a value out, **return** it. To use ready-made code, **import** a module: ⟦import random⟧, ⟦random.choice(names)⟧, ⟦random.randint(1, 6)⟧.`),
      EX(R`Ysgrifennwch ffwythiant ⟦is_valid_mark(m)⟧ sy'n dychwelyd ⟦True⟧ os yw ⟦m⟧ rhwng $0$ a $100$.`, R`Write a function ⟦is_valid_mark(m)⟧ that returns ⟦True⟧ if ⟦m⟧ is between $0$ and $100$.`,
        [R`⟦def is_valid_mark(m):⟧`, R`⟦    return 0 <= m <= 100⟧`, R`Mae'r cymhariaeth ei hun yn werth Boole, felly does dim angen ⟦if⟧.`], [R`⟦def is_valid_mark(m):⟧`, R`⟦    return 0 <= m <= 100⟧`, R`The comparison itself is a Boolean value, so no ⟦if⟧ is needed.`]))
  ] };

  L["gk-pyfile"] = { parts: [
    P("Darllen ac ysgrifennu ffeiliau", "Reading and writing files",
      T(R`Defnyddiwch ⟦with⟧ fel bod y ffeil yn cau ei hun. Ysgrifennu un cofnod CSV fesul llinell, a'i ddarllen yn ôl:` + C('with open("scores.txt", "a") as f:\n    f.write(name + "," + str(score) + "\\n")\n\nwith open("scores.txt") as f:\n    for line in f:\n        name, score = line.strip().split(",")\n        print(name, int(score))'), R`Use ⟦with⟧ so the file closes itself. Write one CSV record per line, and read it back:` + C('with open("scores.txt", "a") as f:\n    f.write(name + "," + str(score) + "\\n")\n\nwith open("scores.txt") as f:\n    for line in f:\n        name, score = line.strip().split(",")\n        print(name, int(score))')),
      MC(R`Pam mae ⟦.strip()⟧ yn bwysig wrth ddarllen?`, R`Why is ⟦.strip()⟧ important when reading?`, [[R`Mae'n tynnu'r ⟦\n⟧ o ddiwedd pob llinell`, R`It removes the ⟦\n⟧ from the end of each line`], [R`Mae'n trefnu'r llinellau`, R`It sorts the lines`], [R`Mae'n cau'r ffeil`, R`It closes the file`]],
        R`Heb hynny, byddai ⟦int("72\n")⟧ yn dal i weithio, ond byddai cymharu enwau'n methu.`, R`Without it, ⟦int("72\n")⟧ would still work, but comparing names would fail.`)),
    P("Dilysu a mewngofnodi", "Validation and logging in",
      T(R`Arfer mewngofnodi syml gyda **thri chynnig**:` + C('attempts = 0\nok = False\nwhile attempts < 3 and not ok:\n    u = input("Username: ")\n    p = input("Password: ")\n    ok = (u, p) in users\n    attempts += 1\nprint("Welcome" if ok else "Locked")') + R`Mae ⟦users⟧ yn rhestr o duplau ⟦(enw, cyfrinair)⟧ wedi'u darllen o ffeil.`, R`A simple login routine with **three tries**:` + C('attempts = 0\nok = False\nwhile attempts < 3 and not ok:\n    u = input("Username: ")\n    p = input("Password: ")\n    ok = (u, p) in users\n    attempts += 1\nprint("Welcome" if ok else "Locked")') + R`⟦users⟧ is a list of ⟦(name, password)⟧ tuples read from a file.`),
      EX(R`Sut byddech chi'n gwneud y mewngofnodi'n fwy diogel?`, R`How would you make the login more secure?`,
        [R`Storio **stwnsh** o bob cyfrinair, nid y cyfrinair ei hun.`, R`Neges gyffredinol ("enw defnyddiwr neu gyfrinair anghywir"), cyfyngu ar gynigion a gofyn am gyfrineiriau hir.`], [R`Store a **hash** of each password, not the password itself.`, R`A general message ("wrong username or password"), limit tries and require long passwords.`]))
  ] };

  L["gk-pygui"] = { parts: [
    P("Ffenestr gyntaf", "A first window",
      T(R`Rhaglen Tkinter fach gyda label, blwch mewnbwn a botwm:` + C('import tkinter as tk\n\ndef greet():\n    out.config(text="Helo " + entry.get())\n\nroot = tk.Tk()\nroot.title("Cyfarch")\ntk.Label(root, text="Enw:").grid(row=0, column=0)\nentry = tk.Entry(root)\nentry.grid(row=0, column=1)\ntk.Button(root, text="Cyfarch", command=greet).grid(row=1, column=1)\nout = tk.Label(root, text="")\nout.grid(row=2, column=0, columnspan=2)\nroot.mainloop()'), R`A small Tkinter program with a label, an input box and a button:` + C('import tkinter as tk\n\ndef greet():\n    out.config(text="Hello " + entry.get())\n\nroot = tk.Tk()\nroot.title("Greeter")\ntk.Label(root, text="Name:").grid(row=0, column=0)\nentry = tk.Entry(root)\nentry.grid(row=0, column=1)\ntk.Button(root, text="Greet", command=greet).grid(row=1, column=1)\nout = tk.Label(root, text="")\nout.grid(row=2, column=0, columnspan=2)\nroot.mainloop()')),
      MC(R`Pryd mae ⟦greet⟧ yn rhedeg?`, R`When does ⟦greet⟧ run?`, [[R`Pan gaiff y botwm ei glicio`, R`When the button is clicked`], [R`Unwaith, wrth ddechrau'r rhaglen`, R`Once, when the program starts`], [R`Bob eiliad`, R`Every second`]],
        R`Wedi'i yrru gan ddigwyddiadau: mae ⟦command=greet⟧ yn ei gysylltu â'r clic.`, R`Event-driven: ⟦command=greet⟧ links it to the click.`)),
    P("Dylunio sgrin dda", "Designing a good screen",
      T(R`Cyn codio, **brasluniwch** y sgrin: pa wybodaeth sy'n mynd i mewn, pa wybodaeth sy'n dod allan, ym mha drefn. Defnyddiwch ⟦Frame⟧ i grwpio rhannau, ⟦grid⟧ i alinio ffurflenni, a label i ddangos negeseuon gwall wrth ymyl y blwch dan sylw.`, R`Before coding, **sketch** the screen: what information goes in, what comes out, in what order. Use ⟦Frame⟧ to group parts, ⟦grid⟧ to line up forms, and a label to show error messages beside the box concerned.`),
      EX(R`Mae ffurflen archebu yn gofyn am enw a nifer y tocynnau ($1$–$6$). Disgrifiwch y teclynnau a'r dilysu.`, R`A booking form asks for a name and the number of tickets ($1$–$6$). Describe the widgets and the validation.`,
        [R`Dau ⟦Label⟧ a dau ⟦Entry⟧ mewn ⟦grid⟧, botwm "Archebu", label ar gyfer negeseuon.`, R`Yn ffwythiant y botwm: gwirio presenoldeb yr enw, gwirio mai rhif yw'r tocynnau (⟦isdigit()⟧) a'i fod rhwng $1$ a $6$; os na, dangos neges a pheidio ag archebu.`], [R`Two ⟦Label⟧s and two ⟦Entry⟧s in a ⟦grid⟧, a "Book" button, a label for messages.`, R`In the button's function: presence check on the name, check the tickets are a number (⟦isdigit()⟧) and between $1$ and $6$; if not, show a message and don't book.`]))
  ] };

  L["gk-pytest"] = { parts: [
    P("Cynllunio profion", "Planning tests",
      T(R`Ar gyfer pob gofyniad, cynlluniwch brofion gyda data **nodweddiadol**, **eithafol** a **gwallus**, a'r **canlyniad disgwyliedig**. Rhedwch nhw, cofnodwch y canlyniad gwirioneddol, ac os ydyn nhw'n wahanol, trwsiwch a phrofwch eto.`, R`For each requirement, plan tests with **typical**, **extreme** and **erroneous** data, and the **expected result**. Run them, record the actual result, and if they differ, fix and test again.`),
      EX(R`Cynlluniwch dri phrawf ar gyfer mewnbwn "oed" sy'n gorfod bod rhwng $11$ ac $18$.`, R`Plan three tests for an "age" input that must be between $11$ and $18$.`,
        [R`| Data | Math | Disgwyliedig |
|---|---|---|
| 14 | Nodweddiadol | Derbyn |
| 11 | Eithafol | Derbyn |
| 19 | Gwallus | Gwrthod, neges gwall |`], [R`| Data | Type | Expected |
|---|---|---|
| 14 | Typical | Accept |
| 11 | Extreme | Accept |
| 19 | Erroneous | Reject, error message |`])),
    P("Mireinio a gwerthuso", "Refining and evaluating",
      T(R`Pan fydd y gofynion yn newid, **dangoswch** yr hen god, y cod newydd a pham. Wrth werthuso, cyfeiriwch at **ofynion penodol** a **thystiolaeth brofi**, a defnyddiwch dermau fel *dilysu*, *modiwlaredd*, *strwythur data* ac *effeithlonrwydd*.`, R`When the requirements change, **show** the old code, the new code and why. When evaluating, refer to **specific requirements** and **test evidence**, and use terms such as *validation*, *modularity*, *data structure* and *efficiency*.`),
      MC(R`Pa un sy'n dystiolaeth gryfaf mewn gwerthusiad?`, R`Which is the strongest evidence in an evaluation?`, [[R`Prawf $7$: gwrthodwyd "abc" a dangoswyd neges, felly mae gofyniad $3$ wedi'i fodloni`, R`Test $7$: "abc" was rejected and a message shown, so requirement $3$ is met`], [R`Mae'r rhaglen yn edrych yn dda`, R`The program looks good`], [R`Ni chwalodd y rhaglen pan ddefnyddiais i hi`, R`The program didn't crash when I used it`]],
        R`Gofyniad penodol a thystiolaeth.`, R`A specific requirement and evidence.`))
  ] };
})();
