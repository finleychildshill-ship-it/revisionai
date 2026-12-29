// Welsh–English psychology terms, built from the flashcards of every psychology topic that has loaded,
// so the glossary grows with the course. Welsh is a first draft: check against Termiadur Addysg.
(() => {
  const seen = new Set(), G = [];
  (window.UNITS || []).filter((u) => u.subj === "psych").forEach((u) => u.topics.forEach((t) => (t.c || []).forEach((c) => {
    const k = c[1].toLowerCase(); if (seen.has(k) || c[0] === c[1]) return; seen.add(k); G.push([c[0], c[1]]);
  })));
  window.GLOSSARY_PS = G.sort((a, b) => a[1].localeCompare(b[1]));
})();
