// WJEC GCSE The Sciences (Double Award): the two chemistry units, as the subject "scichem" ("The Sciences: Chemistry").
// Unit 2: Chemistry – Chemical Substances and How They Behave (1 h 15 min, 56 marks). Unit 5: Chemistry – Chemical Bonding, Reactions and Resources (1 h 15 min, 64 marks).
// Higher and Foundation tiers. Topics are copied from gcse-c1.js / gcse-c2.js under new ids ("gs2-…", "gs5-…"), so progress and banks
// stay separate per course. Welsh is a first draft.
(() => {
  const all = (window.UNITS || []).flatMap((u) => u.topics);
  const copy = (from, id, cy, en) => {
    const t = all.find((x) => x.id === from);
    if (!t) return null;
    const c = JSON.parse(JSON.stringify({ n: t.n, q: t.q, c: t.c || [] }));
    c.q.forEach((q) => { q.id = "s" + id.slice(2) + "-" + q.id; });
    return Object.assign({ id, cy: cy || t.cy, en: en || t.en, from }, c);
  };
  const U2 = [copy("gc-subst", "gs2-matter"), copy("gc-atoms", "gs2-atoms"), copy("gc-water", "gs2-water"), copy("gc-earth", "gs2-earth", "Y Ddaear a'i hatmosffer", "The Earth and its atmosphere"), copy("gc-rates", "gs2-rates")].filter(Boolean);
  const U5 = [copy("gc-bonding", "gs5-bonding"), copy("gc-acids", "gs5-acids"), copy("gc-metals", "gs5-metals"), copy("gc-energy", "gs5-energy"), copy("gc-crude", "gs5-crude")].filter(Boolean);
  (window.UNITS = window.UNITS || []).push(
    { id: "gs2", subj: "scichem", gcse: true, cy: "Uned 2: Cemeg – Sylweddau Cemegol a Sut Maen nhw'n Ymddwyn", en: "Unit 2: Chemistry – Chemical Substances and How They Behave", short: { cy: "Uned 2", en: "Unit 2" }, topics: U2 },
    { id: "gs5", subj: "scichem", gcse: true, cy: "Uned 5: Cemeg – Bondio, Adweithiau ac Adnoddau", en: "Unit 5: Chemistry – Bonding, Reactions and Resources", short: { cy: "Uned 5", en: "Unit 5" }, topics: U5 }
  );
})();
