// The Sciences (Double Award) chemistry: lessons and question banks reuse the GCSE Chemistry ones (loaded with flag k).
(() => {
  const L = (window.LESSONS = window.LESSONS || {}), B = (window.BANK = window.BANK || {});
  const map = { "gs2-matter": "gc-subst", "gs2-atoms": "gc-atoms", "gs2-water": "gc-water", "gs2-earth": "gc-earth", "gs2-rates": "gc-rates",
    "gs5-bonding": "gc-bonding", "gs5-acids": "gc-acids", "gs5-metals": "gc-metals", "gs5-energy": "gc-energy", "gs5-crude": "gc-crude" };
  Object.keys(map).forEach((k) => { if (L[map[k]]) L[k] = L[map[k]]; if (B[map[k]]) B[k] = B[map[k]]; });
})();
