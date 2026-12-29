// Two recall questions per topic, built from each topic's flashcards (chemistry, biology, GCSE science and computer science).
// They draw a card at random, so they give new practice each time. Explicit ids so they never clash.
(() => {
  const want = { chemistry: 1, biology: 1, sciphys: 1, scibio: 1, scichem: 1, cs: 1, psych: 1, econ: 1 };
  const done = new Set();
  (window.UNITS || []).forEach((u) => {
    if (!(want[u.subj] || (u.gcse && u.subj === "physics"))) return;
    u.topics.forEach((t) => {
      const C = t.c || []; if (C.length < 4) return;
      const L = (window.BANK[t.id] = window.BANK[t.id] || []);
      if (done.has(L)) return; done.add(L);
      const pick3 = (r, k) => { const idx = r.shuffle(C.map((_, i) => i).filter((i) => i !== k)).slice(0, 2); return [k].concat(idx); };
      L.push({ id: t.id + "~cards-a", d: 1, m: 1, ty: "recall", gen: (r) => { const k = r.int(0, C.length - 1), ix = pick3(r, k); return { q: [`Pa ddisgrifiad sy'n cyfateb i: **${C[k][0]}**?`, `Which description matches: **${C[k][1]}**?`], o: ix.map((i) => [C[i][2], C[i][3]]), k: 0, s: [[C[k][2]], [C[k][3]]] }; } });
      L.push({ id: t.id + "~cards-b", d: 1, m: 1, ty: "recall", gen: (r) => { const k = r.int(0, C.length - 1), ix = pick3(r, k); return { q: [`Pa derm sy'n cyfateb i'r disgrifiad hwn? ${C[k][2]}`, `Which term matches this description? ${C[k][3]}`], o: ix.map((i) => [C[i][0], C[i][1]]), k: 0, s: [[C[k][0]], [C[k][1]]] }; } });
    });
  });
})();
