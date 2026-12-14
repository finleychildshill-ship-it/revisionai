// The specified-practical scenarios now live in the question bank as data questions, under the topic each
// experiment belongs to. Each question carries the scenario (aim, apparatus, method) and the results table.
// Explicit IDs, so these never collide with the numbered bank IDs.
(() => {
  const TOPIC = { young: "p-solids", resistivity: "p-resist", planck: "p-photons", spring: "p-shm", capacitor: "p-cap" };
  (window.PRACTICALS || []).forEach((p) => {
    const t = TOPIC[p.id]; if (!t) return;
    window.BANK_ADD(t, p.qs.map((q, n) => Object.assign({}, q, {
      id: `${t}~prac-${p.id}-${n + 1}`, ty: "data", d: q.m >= 3 ? 3 : 2, tbl: q.tbl || p.tbl,
      pre: { t: [`Arbrawf: ${p.t[0]}`, `Experiment: ${p.t[1]}`], aim: p.aim, svg: p.app, m: p.method }
    })));
  });
})();
