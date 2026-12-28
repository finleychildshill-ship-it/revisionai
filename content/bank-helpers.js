// Shared helpers for compact question banks. M(d, q, ok, w1, w2, why): each text is "Welsh|English" (or one string used for both).
(() => {
  const sp = (x) => { const i = x.indexOf("|"); return i < 0 ? [x, x] : [x.slice(0, i), x.slice(i + 1)]; };
  window.BK = {
    sp,
    M: (d, q, ok, w1, w2, why) => ({ d, m: 1, q: sp(q), o: [sp(ok), sp(w1), sp(w2)], k: 0, s: [[sp(why)[0]], [sp(why)[1]]] }),
    N: (d, m, q, lab, v, tol, sol) => ({ d, m, q: sp(q), a: [[lab, v, tol || 0]], s: sol.map(sp).reduce((a, [c, e]) => (a[0].push(c), a[1].push(e), a), [[], []]) }),
    s3: (v) => { if (v === 0) return "0"; const e = Math.floor(Math.log10(Math.abs(v))); if (e >= 3 && e < 6) return String(Math.round(v)); if (e >= -3 && e < 3) return v.toPrecision(3); const m = +(v / 10 ** e).toPrecision(3); return `${m} \\times 10^{${e}}`; }
  };
})();
