// Further Maths AS Unit 1 question bank, part 3: tops up matrix transformations and angles/vectors to 18 items each.
// Original questions. Every generated item returns chk(): an independent check run over many seeds. Welsh is a first draft.
(() => {
  const H = window.FMH, A = window.BANK_ADD;
  const { fr, mat, col, nz, near, M, V } = H;
  const N = (d, m, f) => ({ d, m, gen: (r) => { const o = f(r); return Object.assign({ q: [o[0], o[1]], a: o[2], s: o[3], h: o[4] }, o[5] || {}); } });

  // Find a transformation matrix from the images of two points.
  A("fm-transform", [
    N(3, 4, (r) => {
      let m, P;
      do { m = [[nz(r, -4, 4), r.int(-4, 4)], [r.int(-4, 4), nz(r, -4, 4)]]; P = [[nz(r, -3, 3), nz(r, -3, 3)], [nz(r, -3, 3), nz(r, -3, 3)]]; } while (M.det2(m) === 0 || M.det2(P) === 0 || P[0][0] === P[0][1] && P[1][0] === P[1][1]);
      const p1 = [P[0][0], P[1][0]], p2 = [P[0][1], P[1][1]], q1 = M.vec(m, p1), q2 = M.vec(m, p2), Q = [[q1[0], q2[0]], [q1[1], q2[1]]], dP = M.det2(P);
      return [`Mae'r trawsffurfiad $\\mathbf{M}$ yn mapio $(${p1.join(", ")})$ i $(${q1.join(", ")})$ ac $(${p2.join(", ")})$ i $(${q2.join(", ")})$. Darganfyddwch $\\mathbf{M} = ${mat([["a", "b"], ["c", "d"]])}$.`,
        `The transformation $\\mathbf{M}$ maps $(${p1.join(", ")})$ to $(${q1.join(", ")})$ and $(${p2.join(", ")})$ to $(${q2.join(", ")})$. Find $\\mathbf{M} = ${mat([["a", "b"], ["c", "d"]])}$.`,
        [["$a$", m[0][0], 0.001], ["$b$", m[0][1], 0.001], ["$c$", m[1][0], 0.001], ["$d$", m[1][1], 0.001]],
        [[`Rhowch y pwyntiau fel colofnau: $\\mathbf{M}${mat(P)} = ${mat(Q)}$`, `Put the points as columns: $\\mathbf{M}${mat(P)} = ${mat(Q)}$`],
          `$\\det = ${dP}$, $${mat(P)}^{-1} = \\dfrac{1}{${dP}}${mat([[P[1][1], -P[0][1]], [-P[1][0], P[0][0]]])}$`,
          `$\\mathbf{M} = ${mat(Q)}${mat(P)}^{-1} = ${mat(m)}$`],
        [`Lluoswch y ddwy ochr ar y dde â gwrthdro matrics y pwyntiau.`, `Multiply both sides on the right by the inverse of the points matrix.`],
        { chk: () => { const W = M.mul(Q, M.inv2(P)); return W.every((row, i) => row.every((v, j) => near(v, m[i][j], 1e-9))) && M.vec(m, p2).every((v, i) => v === q2[i]); } }];
    })
  ]);

  // Perpendicular vectors: find the unknown component.
  A("fm-vecangle", [
    N(1, 2, (r) => {
      let a1, a3, b1, b2, b3, k;
      do { a1 = nz(r, -5, 5); b1 = nz(r, -5, 5); b2 = nz(r, -4, 4); b3 = nz(r, -4, 4); k = nz(r, -6, 6); a3 = -(a1 * b1 + k * b2) / b3; } while (!Number.isInteger(a3) || a3 === 0 || Math.abs(a3) > 9);
      const u = [a1, "k", a3], v = [b1, b2, b3];
      return [`Mae'r fectorau $${col(u)}$ a $${col(v)}$ yn berpendicwlar. Darganfyddwch $k$.`, `The vectors $${col(u)}$ and $${col(v)}$ are perpendicular. Find $k$.`,
        [["$k$", k, 0.001]],
        [[`Perpendicwlar, felly mae'r lluoswm sgalar yn sero:`, `Perpendicular, so the scalar product is zero:`],
          `$(${a1})(${b1}) + (${b2})k + (${a3})(${b3}) = 0$`, `$${H.poly([[a1 * b1 + a3 * b3, ""], [b2, "k"]])} = 0 \\Rightarrow k = ${fr(-(a1 * b1 + a3 * b3), b2)}$`],
        [`$\\mathbf{a} \\cdot \\mathbf{b} = 0$ ar gyfer fectorau perpendicwlar.`, `$\\mathbf{a} \\cdot \\mathbf{b} = 0$ for perpendicular vectors.`],
        { chk: () => V.dot([a1, k, a3], v) === 0 && near(k, -(a1 * b1 + a3 * b3) / b2, 1e-12) }];
    })
  ]);
})();
