// WJEC GCSE The Sciences (Double Award): the two biology units, as the subject "scibio" ("The Sciences: Biology").
// Unit 1: Biology – The Basis of Life (1 h 15 min, 56 marks). Unit 4: Biology – Continuity of Life (1 h 15 min, 64 marks).
// Higher and Foundation tiers. Topics shared with GCSE Biology are copied from gcse-b1.js / gcse-b2.js under new ids ("gs1-…", "gs4-…"),
// so progress and banks stay separate per course; the topic only in this course is written here. Original questions. Welsh is a first draft.
(() => {
  const R = String.raw;
  const all = (window.UNITS || []).flatMap((u) => u.topics);
  const copy = (from, id, cy, en) => {
    const t = all.find((x) => x.id === from);
    if (!t) return null;
    const c = JSON.parse(JSON.stringify({ n: t.n, q: t.q, c: t.c || [] }));
    c.q.forEach((q) => { q.id = "s" + id.slice(2) + "-" + q.id; });
    return Object.assign({ id, cy: cy || t.cy, en: en || t.en, from }, c);
  };
  const Qn = (id, m, q, a, h, s) => ({ id, m, q, a, h, s });
  const Qm = (id, m, q, o, h, s) => ({ id, m, q, o, k: 0, h, s });

  const planttrans = {
    id: "gs1-planttrans", cy: "Cludiant mewn planhigion", en: "Transport in plants",
    n: [
      [R`**Xylem:** tiwbiau gwag o gelloedd marw, wedi'u cryfhau â lignin. Maen nhw'n cludo **dŵr ac ïonau mwynol** o'r gwreiddiau **i fyny** i'r dail. **Ffloem:** celloedd byw sy'n cludo **siwgrau** (swcros) ac asidau amino **i fyny ac i lawr** y planhigyn, o'r dail i'r rhannau sy'n tyfu neu'n storio (**trawsleoli**).`, R`**Xylem:** hollow tubes of dead cells, strengthened with lignin. They carry **water and mineral ions** from the roots **up** to the leaves. **Phloem:** living cells that carry **sugars** (sucrose) and amino acids **up and down** the plant, from the leaves to growing or storage parts (**translocation**).`],
      [R`**Trydarthiad:** colli anwedd dŵr o'r dail drwy'r **stomata**. Mae hyn yn tynnu dŵr i fyny'r xylem mewn colofn ddi-dor (y **llif trydarthol**), gan ddod ag ïonau mwynol, cadw'r celloedd yn chwydd-dynn ac oeri'r ddeilen.`, R`**Transpiration:** the loss of water vapour from the leaves through the **stomata**. This pulls water up the xylem in an unbroken column (the **transpiration stream**), bringing mineral ions, keeping cells turgid and cooling the leaf.`],
      [R`**Cyfradd trydarthiad** yn **cynyddu** gyda: tymheredd uwch, golau mwy llachar (stomata'n agor), mwy o wynt, aer sychach (lleithder isel). Mae **celloedd gwarchod** yn cau'r stomata i arbed dŵr pan mae'r planhigyn yn brin o ddŵr.`, R`**Transpiration rate** **increases** with: higher temperature, brighter light (stomata open), more wind, drier air (low humidity). **Guard cells** close the stomata to save water when the plant is short of water.`],
      [R`**Potomedr:** mesur pa mor gyflym mae swigen aer yn symud ar hyd tiwb capilari wrth i'r cyffyn gymryd dŵr i mewn. Cyfaint $= \pi r^2 \times$ pellter. Rhaid torri'r cyffyn o dan ddŵr fel nad oes aer yn mynd i mewn i'r xylem.`, R`**Potometer:** measures how fast an air bubble moves along a capillary tube as the shoot takes in water. Volume $= \pi r^2 \times$ distance. The shoot must be cut under water so no air gets into the xylem.`]
    ],
    q: [
      Qm("gsbq-pt-1", 1, [R`Beth mae'r xylem yn ei gludo?`, R`What does the xylem carry?`], [[R`Dŵr ac ïonau mwynol`, R`Water and mineral ions`], [R`Siwgrau`, R`Sugars`], [R`Ocsigen yn unig`, R`Only oxygen`]], [R`I fyny o'r gwreiddiau.`, R`Up from the roots.`], [[R`Mae xylem yn cludo dŵr a mwynau i fyny.`], [R`Xylem carries water and minerals up.`]]),
      Qm("gsbq-pt-2", 1, [R`Beth yw trawsleoli?`, R`What is translocation?`], [[R`Symud siwgrau drwy'r ffloem`, R`Moving sugars through the phloem`], [R`Colli dŵr o'r dail`, R`Losing water from the leaves`], [R`Amsugno golau`, R`Absorbing light`]], [R`Ffloem.`, R`Phloem.`], [[R`Mae siwgrau'n symud o'r dail i rannau eraill.`], [R`Sugars move from the leaves to other parts.`]]),
      Qm("gsbq-pt-3", 2, [R`Pam mae trydarthiad yn gyflymach ar ddiwrnod gwyntog?`, R`Why is transpiration faster on a windy day?`], [[R`Mae'r gwynt yn symud anwedd dŵr i ffwrdd, gan gadw graddiant crynodiad serth`, R`The wind moves water vapour away, keeping a steep concentration gradient`], [R`Mae'r gwynt yn agor y stomata`, R`The wind opens the stomata`], [R`Mae'r gwynt yn oeri'r planhigyn`, R`The wind cools the plant`]], [R`Trylediad.`, R`Diffusion.`], [[R`Mae anwedd dŵr yn tryledu allan yn gyflymach.`], [R`Water vapour diffuses out faster.`]]),
      Qn("gsbq-pt-4", 2, [R`Mewn potomedr, mae swigen yn symud $24$ mm mewn $4$ munud. Cyfrifwch y gyfradd mewn mm/munud.`, R`In a potometer, a bubble moves $24$ mm in $4$ minutes. Calculate the rate in mm/min.`], [["mm/munud|mm/min", 6]], [R`Pellter $\div$ amser.`, R`Distance $\div$ time.`], [[R`$24 \div 4 = 6$`], [R`$24 \div 4 = 6$`]]),
      Qm("gsbq-pt-5", 2, [R`Pam mae'r cyffyn yn cael ei dorri o dan ddŵr wrth osod potomedr?`, R`Why is the shoot cut under water when setting up a potometer?`], [[R`I atal aer rhag mynd i mewn i'r xylem a thorri'r golofn ddŵr`, R`To stop air entering the xylem and breaking the water column`], [R`I'w gadw'n oer`, R`To keep it cool`], [R`I ladd bacteria`, R`To kill bacteria`]], [R`Swigod aer.`, R`Air bubbles.`], [[R`Byddai swigen aer yn atal llif dŵr.`], [R`An air bubble would stop water flow.`]]),
      Qm("gsbq-pt-6", 1, [R`Beth sy'n digwydd i'r stomata pan mae planhigyn yn brin o ddŵr?`, R`What happens to the stomata when a plant is short of water?`], [[R`Mae'r celloedd gwarchod yn eu cau`, R`The guard cells close them`], [R`Maen nhw'n agor yn lletach`, R`They open wider`], [R`Maen nhw'n diflannu`, R`They disappear`]], [R`Arbed dŵr.`, R`Saving water.`], [[R`Mae cau'r stomata'n lleihau trydarthiad.`], [R`Closing the stomata reduces transpiration.`]])
    ],
    c: [
      ["Xylem", "Xylem", "Cludo dŵr a mwynau i fyny o'r gwreiddiau.", "Carries water and minerals up from the roots."],
      ["Ffloem", "Phloem", "Cludo siwgrau i fyny ac i lawr y planhigyn.", "Carries sugars up and down the plant."],
      ["Trydarthiad", "Transpiration", "Colli anwedd dŵr o'r dail drwy'r stomata.", "Loss of water vapour from the leaves through the stomata."],
      ["Trawsleoli", "Translocation", "Symud siwgrau drwy'r ffloem.", "Moving sugars through the phloem."],
      ["Potomedr", "Potometer", "Offer i fesur faint o ddŵr mae cyffyn yn ei gymryd.", "Apparatus to measure how much water a shoot takes up."],
      ["Celloedd gwarchod", "Guard cells", "Agor a chau'r stomata.", "Open and close the stomata."],
      ["Lignin", "Lignin", "Sylwedd sy'n cryfhau waliau'r xylem.", "Substance that strengthens xylem walls."],
      ["Llif trydarthol", "Transpiration stream", "Dŵr yn llifo o'r gwreiddiau i'r dail.", "Water flowing from the roots to the leaves."]
    ]
  };

  const U1 = [copy("gb-cells", "gs1-cells"), copy("gb-resp", "gs1-resp"), copy("gb-digest", "gs1-digest"), copy("gb-circ", "gs1-circ"), copy("gb-photo", "gs1-photo"), planttrans, copy("gb-eco", "gs1-eco", "Ecosystemau, cadwyni bwyd a chylchredau", "Ecosystems, food chains and cycles")].filter(Boolean);
  const U4 = [copy("gb-impact", "gs4-biodiv", "Bioamrywiaeth, samplu ac effaith pobl", "Biodiversity, sampling and human impact"), copy("gb-division", "gs4-division"), copy("gb-dna", "gs4-dna"), copy("gb-evol", "gs4-evol"), copy("gb-nerve", "gs4-control", "Y system nerfol a hormonau", "The nervous system and hormones"), copy("gb-disease", "gs4-disease")].filter(Boolean);
  (window.UNITS = window.UNITS || []).push(
    { id: "gs1", subj: "scibio", gcse: true, cy: "Uned 1: Bioleg – Sylfaen Bywyd", en: "Unit 1: Biology – The Basis of Life", short: { cy: "Uned 1", en: "Unit 1" }, topics: U1 },
    { id: "gs4", subj: "scibio", gcse: true, cy: "Uned 4: Bioleg – Parhad Bywyd", en: "Unit 4: Biology – Continuity of Life", short: { cy: "Uned 4", en: "Unit 4" }, topics: U4 }
  );
})();
