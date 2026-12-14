// Question bank review (December 2026): drops later copies of questions that repeat an earlier one.
// Items are removed by ID after loading, so the IDs (and saved progress) of every other question stay the same.
(() => {
  const B = window.BANK || {};
  const drop = ["p-basic~18", "p-basic~33", "p-basic~34", "p-basic~35", "p-kin~34", "p-dyn~14", "p-dyn~16", "p-dyn~19", "p-dyn~32", "p-dyn~35",
    "p-energy~16", "p-energy~19", "p-solids~18", "p-solids~20", "p-stars~13", "p-stars~14", "p-stars~15", "p-stars~18", "p-waveprop~12",
    "p-refract~31", "p-photons~22", "p-lasers~13", "p-shm~17", "p-kinetic~16", "p-kinetic~19", "p-kinetic~36", "p-thermal~31",
    "p-practical~9", "p-orbits~8", "p-orbits~12", "p-orbits~42", "p-mag~14", "p-mag~15", "p-induct~12", "p-induct~14", "p-induct~15",
    "p-induct~22", "p-induct~30", "p-optA~9", "p-optA~10", "p-optA~12", "p-optB~8", "p-optB~20"];
  drop.forEach((id) => { const t = id.split("~")[0]; if (B[t]) B[t] = B[t].filter((x) => x.id !== id); });
})();
