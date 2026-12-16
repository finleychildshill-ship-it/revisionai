// Shared helpers for the Further Maths question banks: formatting, complex numbers, matrices, vectors,
// and an independent polynomial root-finder used by the chk() functions that verify every generated answer.
(() => {
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  // reduced fraction as LaTeX: fr(6, 4) -> "\tfrac{3}{2}", fr(-4, 2) -> "-2"
  const fr = (p, q = 1, big) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q); p /= g; q /= g; if (q === 1) return `${p}`; const f = big ? "\\dfrac" : "\\tfrac"; return p < 0 ? `-${f}{${-p}}{${q}}` : `${f}{${p}}{${q}}`; };
  // polynomial from [[coef, "x^2"], ...]
  const poly = (t) => { let o = ""; t.forEach(([c, s]) => { if (!c) return; const a = Math.abs(c), b = a === 1 && s ? s : `${a}${s}`; o += o ? (c < 0 ? ` - ${b}` : ` + ${b}`) : (c < 0 ? `-${b}` : b); }); return o || "0"; };
  // polynomial in v from coefficient list, highest power first: pc([1, -3, 0, 2], "z") -> "z^3 - 3z^2 + 2"
  const pc = (cs, v = "x") => { const n = cs.length - 1; return poly(cs.map((c, i) => [c, n - i === 0 ? "" : n - i === 1 ? v : `${v}^{${n - i}}`])); };
  const cx = (a, b) => (b === 0 ? `${a}` : a === 0 ? (b === 1 ? "i" : b === -1 ? "-i" : `${b}i`) : `${a} ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}i`);
  const pn = (v) => (v < 0 ? `(${v})` : `${v}`);
  const sg = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
  const mat = (m) => `\\begin{pmatrix} ${m.map((r) => r.join(" & ")).join(" \\\\ ")} \\end{pmatrix}`;
  const col = (v) => `\\begin{pmatrix} ${v.join(" \\\\ ")} \\end{pmatrix}`;
  const nz = (r, a, b) => { let x = 0; while (x === 0) x = r.int(a, b); return x; };
  const near = (a, b, t = 1e-6) => Math.abs(a - b) <= t * Math.max(1, Math.abs(b));
  // complex numbers as [re, im]
  const C = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    div: (a, b) => { const d = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; },
    abs: (a) => Math.hypot(a[0], a[1]), arg: (a) => Math.atan2(a[1], a[0]),
    pow: (a, n) => { let o = [1, 0]; for (let i = 0; i < n; i++) o = C.mul(o, a); return o; },
    ev: (cs, z) => cs.reduce((acc, c) => C.add(C.mul(acc, z), [c, 0]), [0, 0]), // Horner, real coefficients, highest first
    near: (a, b, t = 1e-6) => Math.abs(a[0] - b[0]) < t && Math.abs(a[1] - b[1]) < t
  };
  // Durand-Kerner roots of a real polynomial (highest power first): an independent route to the roots
  const roots = (cs) => { const a0 = cs[0], c = cs.map((x) => x / a0), n = c.length - 1; let z = Array.from({ length: n }, (_, k) => C.pow([0.4, 0.9], k));
    for (let it = 0; it < 500; it++) z = z.map((zi, i) => { let d = [1, 0]; z.forEach((zj, j) => { if (j !== i) d = C.mul(d, C.sub(zi, zj)); }); return C.sub(zi, C.div(C.ev(c, zi), d)); });
    return z; };
  const M = {
    mul: (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0))),
    vec: (A, v) => A.map((r) => r.reduce((s, x, k) => s + x * v[k], 0)),
    det2: (A) => A[0][0] * A[1][1] - A[0][1] * A[1][0],
    det3: (A) => A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]),
    inv2: (A) => { const d = A[0][0] * A[1][1] - A[0][1] * A[1][0]; return [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]]; },
    isI: (A, t = 1e-9) => A.every((r, i) => r.every((x, j) => Math.abs(x - (i === j ? 1 : 0)) < t)),
    eq: (A, B, t = 1e-9) => A.every((r, i) => r.every((x, j) => Math.abs(x - B[i][j]) < t))
  };
  const V = {
    add: (a, b) => a.map((x, i) => x + b[i]), sub: (a, b) => a.map((x, i) => x - b[i]), sc: (k, a) => a.map((x) => k * x),
    dot: (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), norm: (a) => Math.hypot(...a),
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
  };
  // brute-force minimum of f over a box (for independent distance checks)
  const argmin2 = (f, lo, hi) => { let best = [Infinity, 0, 0]; for (let rep = 0, a0 = lo, a1 = hi, b0 = lo, b1 = hi; rep < 6; rep++) { const st = (a1 - a0) / 40, st2 = (b1 - b0) / 40; let bb = best;
      for (let i = 0; i <= 40; i++) for (let j = 0; j <= 40; j++) { const x = a0 + i * st, y = b0 + j * st2, v = f(x, y); if (v < bb[0]) bb = [v, x, y]; }
      best = bb; a0 = bb[1] - 2 * st; a1 = bb[1] + 2 * st; b0 = bb[2] - 2 * st2; b1 = bb[2] + 2 * st2; } return best; };
  const argmin1 = (f, lo, hi) => argmin2((x) => f(x), lo, hi);
  const deg = (x) => (x * 180) / Math.PI, rad = (x) => (x * Math.PI) / 180;
  // simple numerical integration (Simpson) for checks
  const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
  window.FMH = { gcd, fr, poly, pc, cx, pn, sg, mat, col, nz, near, C, roots, M, V, argmin1, argmin2, deg, rad, simpson };
})();
