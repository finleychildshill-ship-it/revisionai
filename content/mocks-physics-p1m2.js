// DRAFT, not loaded yet: Mock exam 2, AS Physics Unit 1. Same format as mocks-physics.js (see the notes at its top).
// Original questions in WJEC style; scenarios chosen not to repeat the question bank or mock 1.
// Plan (80 marks): Q1 (9) basic physics: equilibrium of a hanging sign · Q2 (12) kinematics: lift v-t graph ·
// Q3 (10) energy and power · Q4 (14) Young modulus practical · Q5 (13) Newton's laws and momentum ·
// Q6 (11) stars, with the QER · Q7 (11) particles. Q1–Q2 written; continue from Q3.
(() => {
  (window.MOCKS = window.MOCKS || []).push({
    id: "p1-m2", subj: "physics", unit: "p1", as: true, mins: 90, kit: ["pen", "paper", "calc", "data"],
    gb: { A: 53, B: 45, C: 37, D: 30, E: 23 }, gbYears: "2016–2019, 2023–2025", total: 80, qerAt: "6(b)",
    t: ["Arholiad ffug 2: UG Uned 1, Mudiant, Egni a Mater", "Mock exam 2: AS Unit 1, Motion, Energy and Matter"],
    qs: [
      // ===================== Q1 (9) Basic physics: a sign hanging from two cables =====================
      { topic: "p-basic",
        q: [R`Mae arwydd â màs $22.0$ kg yn hongian o bwynt P. Mae P wedi'i ddal gan ddau gebl, A a B, sy'n gwneud onglau o $35^\circ$ a $50^\circ$ â'r llorwedd. Mae'r system mewn ecwilibriwm.`,
          R`A sign of mass $22.0$ kg hangs from a point P. P is held by two cables, A and B, which make angles of $35^\circ$ and $50^\circ$ with the horizontal. The system is in equilibrium.`],
        g: { x: [-60, 60], y: [-46, 34], axes: 0, fixed: 1, H: 280,
          polys: [[[[-58, 30], [-54, 30], [-54, 34], [-58, 34]], 3, 0.6], [[[54, 30], [58, 30], [58, 34], [54, 34]], 3, 0.6], [[[-14, -40], [14, -40], [14, -22], [-14, -22]], 0, 0.55]],
          lines: [[-56, 30, 0, -9, 9], [56, 30, 0, -9, 9], [0, -9, -10, -22, 9], [0, -9, 10, -22, 9], [-30, -9, 30, -9, 3, "dash"]],
          txt: [[-30, 14, "A", 9], [30, 14, "B", 9], [0, -4, "P", 3], [-22, -6, "35°", 3], [22, -6, "50°", 3], [0, -31, ["ARWYDD", "SIGN"], 3]],
          cap: [R`Nid yw'r diagram wrth raddfa.`, R`The diagram is not to scale.`] },
        p: [
          { l: "(a)", ty: "pick", m: 2,
            q: [R`Ticiwch **bob** maint fector yn y rhestr.`, R`Tick **every** vector quantity in the list.`],
            o: [["dadleoliad", "displacement"], ["buanedd", "speed"], ["pwysau", "weight"], ["egni", "energy"], ["momentwm", "momentum"]], c: [0, 2, 4],
            ms: [[R`Dadleoliad, pwysau a momentwm yn unig (colli $1$ marc am bob gwall)`, R`Displacement, weight and momentum only (lose $1$ mark per error)`, 2]] },
          { l: "(b)(i)", ty: "num", m: 4,
            q: [R`Drwy ystyried cydrannau llorweddol a fertigol y grymoedd ar P, cyfrifwch y tyniant ym mhob cebl.`, R`By considering the horizontal and vertical components of the forces at P, calculate the tension in each cable.`],
            a: [["tyniant yn A|tension in A", 139, 2, "N"], ["tyniant yn B|tension in B", 177, 2, "N"]],
            ms: [[R`Pwysau $= 22.0 \times 9.81 = 216$ N`, R`Weight $= 22.0 \times 9.81 = 216$ N`, 1],
              [R`Llorweddol: $T_A \cos 35^\circ = T_B \cos 50^\circ$`, R`Horizontal: $T_A \cos 35^\circ = T_B \cos 50^\circ$`, 1],
              [R`Fertigol: $T_A \sin 35^\circ + T_B \sin 50^\circ = 216$`, R`Vertical: $T_A \sin 35^\circ + T_B \sin 50^\circ = 216$`, 1],
              [R`$T_A = 139$ N a $T_B = 177$ N (derbyn dull triongl grymoedd wrth raddfa, $\pm 5$ N)`, R`$T_A = 139$ N and $T_B = 177$ N (accept a scale drawing of the triangle of forces, $\pm 5$ N)`, 1]] },
          { l: "(b)(ii)", ty: "text", m: 2,
            q: [R`Mae peiriannydd yn awgrymu tynhau'r ceblau nes eu bod yn hollol lorweddol. Esboniwch pam nad yw hyn yn bosibl.`, R`An engineer suggests tightening the cables until they are completely horizontal. Explain why this is not possible.`],
            ms: [[R`Rhaid i gydrannau fertigol y tyniannau gydbwyso pwysau'r arwydd`, R`The vertical components of the tensions must balance the weight of the sign`, 1],
              [R`Mae gan gebl llorweddol gydran fertigol sero, felly byddai angen tyniant anfeidraidd (neu: nid oes dim i gydbwyso'r pwysau)`, R`A horizontal cable has zero vertical component, so an infinite tension would be needed (or: nothing would balance the weight)`, 1]] },
          { l: "(c)", ty: "text", m: 1,
            q: [R`Ar wahân i'r grym cydeffaith fod yn sero, nodwch yr amod arall sy'n angenrheidiol er mwyn i gorff fod mewn ecwilibriwm.`, R`Apart from the resultant force being zero, state the other condition needed for a body to be in equilibrium.`],
            ms: [[R`Mae'r moment cydeffaith o gwmpas unrhyw bwynt yn sero`, R`The resultant moment about any point is zero`, 1]] }
        ] },

      // ===================== Q2 (12) Kinematics: a lift =====================
      { topic: "p-kin",
        q: [R`Mae'r graff yn dangos sut mae cyflymder lifft yn newid wrth iddo symud i fyny rhwng dau lawr mewn adeilad.`,
          R`The graph shows how the velocity of a lift changes as it moves upwards between two floors of a building.`],
        g: { x: [-2.5, 16.5], y: [-0.6, 3.1], axes: 0, fixed: 1, H: 280,
          lines: [[0, 0, 16, 0, 3, "arrow"], [0, 0, 0, 3.0, 3, "arrow"], [0, 0, 3, 2.4, 9], [3, 2.4, 11, 2.4, 9], [11, 2.4, 15, 0, 9],
            [3, 0, 3, 2.4, 1, "dash"], [11, 0, 11, 2.4, 1, "dash"], [0, 2.4, 3, 2.4, 1, "dash"]],
          txt: [[3, -0.3, "3.0", 3], [11, -0.3, "11.0", 3], [15, -0.3, "15.0", 3], [-0.3, 2.4, "2.4", 3, "end"], [16, -0.45, "t / s", 3, "end"], [0.3, 2.95, "v / m s⁻¹", 3, "start"]] },
        p: [
          { l: "(a)", ty: "num", m: 2,
            q: [R`Cyfrifwch gyflymiad y lifft yn ystod y $3.0$ s cyntaf.`, R`Calculate the acceleration of the lift during the first $3.0$ s.`],
            a: [["cyflymiad|acceleration", 0.80, 0.01, "m s⁻²"]],
            ms: [[R`$a = \dfrac{\Delta v}{\Delta t} = \dfrac{2.4}{3.0}$`, R`$a = \dfrac{\Delta v}{\Delta t} = \dfrac{2.4}{3.0}$`, 1], [R`$a = 0.80$ m s$^{-2}$`, R`$a = 0.80$ m s$^{-2}$`, 1]] },
          { l: "(b)", ty: "num", m: 3,
            q: [R`Defnyddiwch y graff i gyfrifo'r pellter rhwng y ddau lawr.`, R`Use the graph to calculate the distance between the two floors.`],
            a: [["pellter|distance", 27.6, 0.2, "m"]],
            ms: [[R`Pellter $=$ arwynebedd o dan y graff`, R`Distance $=$ area under the graph`, 1],
              [R`$\tfrac12(2.4)(3.0) + (2.4)(8.0) + \tfrac12(2.4)(4.0) = 3.6 + 19.2 + 4.8$`, R`$\tfrac12(2.4)(3.0) + (2.4)(8.0) + \tfrac12(2.4)(4.0) = 3.6 + 19.2 + 4.8$`, 1],
              [R`$27.6$ m`, R`$27.6$ m`, 1]] },
          { l: "(c)", ty: "num", m: 3,
            q: [R`Mae teithiwr â màs $65.0$ kg yn sefyll ar glorian yn y lifft. Cyfrifwch y darlleniad ar y glorian, mewn newtonau, yn ystod y $3.0$ s cyntaf.`, R`A passenger of mass $65.0$ kg stands on a set of scales in the lift. Calculate the reading on the scales, in newtons, during the first $3.0$ s.`],
            a: [["darlleniad|reading", 690, 3, "N"]],
            ms: [[R`$R - mg = ma$ (grym cydeffaith i fyny)`, R`$R - mg = ma$ (resultant force upwards)`, 1],
              [R`$R = 65.0(9.81 + 0.80)$`, R`$R = 65.0(9.81 + 0.80)$`, 1], [R`$R = 690$ N (dilyn gwall o (a))`, R`$R = 690$ N (follow through from (a))`, 1]] },
          { l: "(d)", ty: "text", m: 2,
            q: [R`Esboniwch pam mae'r darlleniad ar y glorian yn llai na phwysau'r teithiwr rhwng $t = 11.0$ s a $t = 15.0$ s.`, R`Explain why the reading on the scales is less than the passenger's weight between $t = 11.0$ s and $t = 15.0$ s.`],
            ms: [[R`Mae'r lifft (a'r teithiwr) yn arafu wrth symud i fyny, felly mae'r cyflymiad tuag i lawr`, R`The lift (and passenger) is slowing down while moving up, so the acceleration is downwards`, 1],
              [R`Felly mae'r grym cydeffaith tuag i lawr: $mg > R$ (neu $R = m(g - a) = 599$ N)`, R`So the resultant force is downwards: $mg > R$ (or $R = m(g - a) = 599$ N)`, 1]] },
          { l: "(e)", ty: "num", m: 2,
            q: [R`Cyfrifwch fuanedd cyfartalog y lifft ar gyfer y daith gyfan.`, R`Calculate the average speed of the lift for the whole journey.`],
            a: [["buanedd cyfartalog|average speed", 1.84, 0.02, "m s⁻¹"]],
            ms: [[R`Buanedd cyfartalog $= \dfrac{27.6}{15.0}$`, R`Average speed $= \dfrac{27.6}{15.0}$`, 1], [R`$1.84$ m s$^{-1}$ (dilyn gwall o (b))`, R`$1.84$ m s$^{-1}$ (follow through from (b))`, 1]] }
        ] }
      // ===== Q3–Q7 to be written =====
    ]
  });
})();
