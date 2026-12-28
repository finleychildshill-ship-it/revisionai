// Level 2 Additional Maths mock: Unit 5 Mechanics, paper 1. Original questions in WJEC style, not WJEC papers.
// 40 marks, 50 minutes, calculator allowed. Take g = 9.8 m/s². No grade boundaries.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  (window.MOCKS = window.MOCKS || []).push({
    id: "am5-m1", gcse: true, subj: "addmaths", unit: "am5", mins: 50, kit: ["pen", "paper", "calc"], total: 40,
    t: ["Arholiad ffug 1: Uned 5, Mecaneg", "Mock exam 1: Unit 5, Mechanics"],
    qs: [
      { topic: "am-forces", q: [R`Mae blwch o fàs $15$ kg ar lawr llorweddol. Mae grym llorweddol o $60$ N yn ei wthio yn erbyn ffrithiant o $25$ N. Cymerwch $g = 9.8$ m/s².`, R`A $15$ kg box is on a horizontal floor. A horizontal force of $60$ N pushes it against friction of $25$ N. Take $g = 9.8$ m/s².`], p: [
        N("(a)", 2, R`Darganfyddwch bwysau'r blwch a'r adwaith normal.`, R`Find the weight of the box and the normal reaction.`, [A("$W$ / N", 147), A("$R$ / N", 147)], [S(R`$W = 15 \times 9.8 = 147$ N`), W(R`Dim mudiant fertigol: $R = 147$ N`, R`No vertical motion: $R = 147$ N`)]),
        N("(b)", 3, R`Darganfyddwch gyflymiad y blwch i $3$ ff.y.`, R`Find the acceleration of the box to $3$ s.f.`, [A("$a$ / m/s²", 35 / 15, 0.005)], [S(R`$F = 60 - 25 = 35$ N`), S(R`$35 = 15a$`), S(R`$a = 2.33$ m/s²`)])] },
      { topic: "am-newton", q: [R`Mae lifft o fàs $700$ kg yn cael ei godi gan gebl.`, R`A lift of mass $700$ kg is raised by a cable.`], p: [
        N("(a)", 3, R`Darganfyddwch y tyniant pan mae'r lifft yn cyflymu i fyny ar $1.5$ m/s².`, R`Find the tension when the lift accelerates upwards at $1.5$ m/s².`, [A("$T$ / N", 7910)], [S(R`$T - 700g = 700 \times 1.5$`), S(R`$T = 6860 + 1050$`), S(R`$= 7910$ N`)]),
        N("(b)", 1, R`Darganfyddwch y tyniant pan mae'r lifft yn symud ar fuanedd cyson.`, R`Find the tension when the lift moves at constant speed.`, [A("$T$ / N", 6860)], [S(R`$T = 700 \times 9.8 = 6860$ N`)]),
        N("(c)", 3, R`Mae person o fàs $60$ kg yn y lifft pan mae'n cyflymu i lawr ar $0.8$ m/s². Darganfyddwch y grym o'r llawr ar y person.`, R`A $60$ kg person is in the lift when it accelerates downwards at $0.8$ m/s². Find the force from the floor on the person.`, [A("$R$ / N", 540)], [S(R`$60g - R = 60 \times 0.8$`), S(R`$R = 588 - 48$`), S(R`$= 540$ N`)])] },
      { topic: "am-suvat", q: [R`Mae car yn teithio ar $4$ m/s ac yna'n cyflymu'n unffurf ar $2.5$ m/s² am $6$ s.`, R`A car travels at $4$ m/s and then accelerates uniformly at $2.5$ m/s² for $6$ s.`], p: [
        N("(a)", 2, R`Darganfyddwch ei gyflymder ar ddiwedd y $6$ s.`, R`Find its velocity at the end of the $6$ s.`, [A("$v$ / m/s", 19)], [S(R`$v = 4 + 2.5 \times 6$`), S(R`$= 19$ m/s`)]),
        N("(b)", 2, R`Darganfyddwch y pellter mae'n ei deithio yn y $6$ s.`, R`Find the distance it travels in the $6$ s.`, [A("$s$ / m", 69)], [S(R`$s = 4(6) + \tfrac12(2.5)(36)$`), S(R`$= 69$ m`)]),
        N("(c)", 2, R`Yna mae'r car yn brecio'n unffurf ac yn stopio mewn $38$ m. Darganfyddwch y cyflymiad.`, R`The car then brakes uniformly and stops in $38$ m. Find the acceleration.`, [A("$a$ / m/s²", -4.75)], [S(R`$0 = 19^2 + 2a(38)$`), S(R`$a = -4.75$ m/s²`)]),
        N("(d)", 2, R`Darganfyddwch yr amser i stopio.`, R`Find the time to stop.`, [A("$t$ / s", 4)], [S(R`$0 = 19 - 4.75t$`), S(R`$t = 4$ s`)])] },
      { topic: "am-suvat", q: [R`Mae pêl yn cael ei thaflu'n fertigol i fyny ar $14.7$ m/s o ben tŵr sydd $19.6$ m uwchben y ddaear.`, R`A ball is thrown vertically upwards at $14.7$ m/s from the top of a tower $19.6$ m above the ground.`], p: [
        N("(a)", 2, R`Darganfyddwch uchder mwyaf y bêl uwchben pen y tŵr.`, R`Find the greatest height of the ball above the top of the tower.`, [A("$s$ / m", 11.025, 0.01)], [S(R`$0 = 14.7^2 - 2(9.8)s$`), S(R`$s = 11.0$ m`)]),
        N("(b)", 2, R`Darganfyddwch yr amser i gyrraedd yr uchder hwn.`, R`Find the time to reach this height.`, [A("$t$ / s", 1.5)], [S(R`$0 = 14.7 - 9.8t$`), S(R`$t = 1.5$ s`)]),
        N("(c)", 3, R`Darganfyddwch yr amser nes i'r bêl daro'r ddaear.`, R`Find the time until the ball hits the ground.`, [A("$t$ / s", 4)], [W(R`I fyny positif: $-19.6 = 14.7t - 4.9t^2$`, R`Up positive: $-19.6 = 14.7t - 4.9t^2$`), S(R`$t^2 - 3t - 4 = 0$`), S(R`$(t - 4)(t + 1) = 0$: $t = 4$ s`)])] },
      { topic: "am-motion", q: [R`Mae beiciwr yn cyflymu'n unffurf o ddisymudedd i $8$ m/s mewn $4$ s, yn teithio ar $8$ m/s am $T$ eiliad, yna'n arafu'n unffurf i stop mewn $6$ s. Y pellter cyfan yw $200$ m.`, R`A cyclist accelerates uniformly from rest to $8$ m/s in $4$ s, travels at $8$ m/s for $T$ seconds, then decelerates uniformly to rest in $6$ s. The total distance is $200$ m.`], p: [
        N("(a)", 4, R`Darganfyddwch $T$.`, R`Find $T$.`, [A("$T$ / s", 20)], [W(R`Arwynebedd o dan y graff cyflymder–amser`, R`Area under the velocity–time graph`), S(R`$\tfrac12(4)(8) + 8T + \tfrac12(6)(8) = 200$`), S(R`$16 + 8T + 24 = 200$`), S(R`$T = 20$ s`)]),
        N("(b)", 1, R`Darganfyddwch yr arafiad, i $3$ ff.y.`, R`Find the deceleration, to $3$ s.f.`, [A("m/s²", 8 / 6, 0.005)], [S(R`$8 \div 6 = 1.33$ m/s²`)]),
        N("(c)", 2, R`Darganfyddwch y buanedd cymedrig ar gyfer y daith gyfan, i $3$ ff.y.`, R`Find the average speed for the whole journey, to $3$ s.f.`, [A("m/s", 200 / 30, 0.005)], [W(R`Amser $= 4 + 20 + 6 = 30$ s`, R`Time $= 4 + 20 + 6 = 30$ s`), S(R`$200 \div 30 = 6.67$ m/s`)])] },
      { topic: "am-newton", q: [R`Mae car o fàs $1200$ kg yn brecio o $25$ m/s i ddisymudedd dros $50$ m.`, R`A car of mass $1200$ kg brakes from $25$ m/s to rest over $50$ m.`], p: [
        N("(a)", 4, R`Darganfyddwch faint y grym brecio cydeffaith, gan dybio ei fod yn gyson.`, R`Find the size of the resultant braking force, assuming it is constant.`, [A("$F$ / N", 7500)], [S(R`$0 = 625 + 2a(50)$`), S(R`$a = -6.25$ m/s²`), S(R`$F = 1200 \times 6.25$`), S(R`$= 7500$ N`)]),
        T("(b)", 2, R`Mae'r car yn gwthio ar y ffordd. Disgrifiwch y grym pâr trydedd ddeddf i'r grym hwn.`, R`The car pushes on the road. Describe the third-law pair to this force.`, [W(R`Mae'r ffordd yn gwthio ar y car`, R`The road pushes on the car`), W(R`Gyda grym hafal a dirgroes (mae'r grymoedd ar wrthrychau gwahanol)`, R`With an equal and opposite force (the forces act on different objects)`)])] }
    ]
  });
})();
