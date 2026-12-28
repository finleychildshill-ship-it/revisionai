// Level 2 Additional Maths mock: Unit 5 Mechanics, paper 2. Original questions in WJEC style, not WJEC papers.
// 40 marks, 50 minutes, calculator allowed. Take g = 9.8 m/s². No grade boundaries.
(() => {
  const R = String.raw;
  const N = (l, m, cy, en, a, ms) => ({ l, ty: "num", m, q: [cy, en], a, ms }), T = (l, m, cy, en, ms) => ({ l, ty: "text", m, q: [cy, en], ms });
  const S = (x, k = 1) => [x, x, k], W = (cy, en, k = 1) => [cy, en, k], A = (lab, v, tol = 1e-6, u = "") => [lab, v, tol, u];
  const t2 = (-1 + Math.sqrt(37)) / 2;
  (window.MOCKS = window.MOCKS || []).push({
    id: "am5-m2", gcse: true, subj: "addmaths", unit: "am5", mins: 50, kit: ["pen", "paper", "calc"], total: 40,
    t: ["Arholiad ffug 2: Uned 5, Mecaneg", "Mock exam 2: Unit 5, Mechanics"],
    qs: [
      { topic: "am-forces", q: [R`Mae'r cwestiwn hwn yn ymwneud â meintiau a grymoedd.`, R`This question is about quantities and forces.`], p: [
        T("(a)", 2, R`Esboniwch y gwahaniaeth rhwng buanedd a chyflymder.`, R`Explain the difference between speed and velocity.`, [W(R`Sgalar yw buanedd (maint yn unig)`, R`Speed is a scalar (size only)`), W(R`Fector yw cyflymder (maint a chyfeiriad)`, R`Velocity is a vector (size and direction)`)]),
        N("(b)", 2, R`Cyfrifwch bwysau màs o $3.5$ kg.`, R`Work out the weight of a $3.5$ kg mass.`, [A("$W$ / N", 34.3)], [S(R`$3.5 \times 9.8$`), S(R`$= 34.3$ N`)])] },
      { topic: "am-newton", q: [R`Mae crât o fàs $20$ kg yn cael ei godi'n fertigol o ddisymudedd gan raff gyda thyniant $250$ N.`, R`A crate of mass $20$ kg is lifted vertically from rest by a rope with tension $250$ N.`], p: [
        N("(a)", 3, R`Darganfyddwch gyflymiad y crât.`, R`Find the acceleration of the crate.`, [A("$a$ / m/s²", 2.7)], [S(R`$250 - 196 = 20a$`), S(R`$54 = 20a$`), S(R`$a = 2.7$ m/s²`)]),
        N("(b)", 2, R`Darganfyddwch ei fuanedd ar ôl $3$ s.`, R`Find its speed after $3$ s.`, [A("$v$ / m/s", 8.1)], [S(R`$v = 0 + 2.7 \times 3$`), S(R`$= 8.1$ m/s`)]),
        N("(c)", 2, R`Darganfyddwch pa mor bell mae'n codi yn y $3$ s.`, R`Find how far it rises in the $3$ s.`, [A("$s$ / m", 12.15)], [S(R`$s = \tfrac12(2.7)(9)$`), S(R`$= 12.15$ m`)])] },
      { topic: "am-motion", q: [R`Mae person yn cerdded $600$ m o'i gartref mewn $8$ munud, yn aros $4$ munud, yna'n cerdded adref mewn $6$ munud.`, R`A person walks $600$ m from home in $8$ minutes, waits $4$ minutes, then walks home in $6$ minutes.`], p: [
        N("(a)", 2, R`Darganfyddwch ei gyflymder ar y ffordd allan, mewn m/s.`, R`Find their velocity on the way out, in m/s.`, [A("$v$ / m/s", 1.25)], [S(R`$600 \div 480$`), S(R`$= 1.25$ m/s`)]),
        N("(b)", 2, R`Darganfyddwch ei gyflymder ar y ffordd adref, mewn m/s, i $3$ ff.y.`, R`Find their velocity on the way home, in m/s, to $3$ s.f.`, [A("$v$ / m/s", -600 / 360, 0.005)], [S(R`$-600 \div 360$`), S(R`$= -1.67$ m/s`)]),
        N("(c)", 2, R`Nodwch y pellter cyfan a'r dadleoliad terfynol.`, R`State the total distance and the final displacement.`, [A("pellter|distance / m", 1200), A("dadleoliad|displacement / m", 0)], [S(R`$1200$ m`), W(R`$0$ m (yn ôl adref)`, R`$0$ m (back home)`)]),
        N("(d)", 1, R`Darganfyddwch y buanedd cymedrig dros yr $18$ munud, mewn m/s, i $3$ ff.y.`, R`Find the average speed over the $18$ minutes, in m/s, to $3$ s.f.`, [A("m/s", 1200 / 1080, 0.005)], [S(R`$1200 \div 1080 = 1.11$ m/s`)])] },
      { topic: "am-suvat", q: [R`Mae trên yn teithio ar $90$ km/h ac yn arafu'n unffurf ar $0.5$ m/s².`, R`A train travels at $90$ km/h and decelerates uniformly at $0.5$ m/s².`], p: [
        N("(a)", 3, R`Darganfyddwch yr amser i'r trên stopio.`, R`Find the time for the train to stop.`, [A("$t$ / s", 50)], [S(R`$90$ km/h $= 25$ m/s`), S(R`$0 = 25 - 0.5t$`), S(R`$t = 50$ s`)]),
        N("(b)", 2, R`Darganfyddwch y pellter stopio.`, R`Find the stopping distance.`, [A("$s$ / m", 625)], [S(R`$s = \tfrac12(25 + 0)(50)$`), S(R`$= 625$ m`)]),
        N("(c)", 3, R`Darganfyddwch fuanedd y trên ar ôl iddo deithio $400$ m wrth arafu.`, R`Find the train's speed after it has travelled $400$ m while slowing.`, [A("$v$ / m/s", 15)], [S(R`$v^2 = 25^2 - 2(0.5)(400)$`), S(R`$= 225$`), S(R`$v = 15$ m/s`)])] },
      { topic: "am-suvat", q: [R`Mae carreg yn cael ei gollwng o ddisymudedd o ben clogwyn $44.1$ m o uchder.`, R`A stone is dropped from rest from the top of a $44.1$ m cliff.`], p: [
        N("(a)", 3, R`Darganfyddwch yr amser i gyrraedd y gwaelod.`, R`Find the time to reach the bottom.`, [A("$t$ / s", 3)], [S(R`$44.1 = \tfrac12(9.8)t^2$`), S(R`$t^2 = 9$`), S(R`$t = 3$ s`)]),
        N("(b)", 2, R`Darganfyddwch ei fuanedd wrth daro'r gwaelod.`, R`Find its speed as it hits the bottom.`, [A("$v$ / m/s", 29.4)], [S(R`$v = 9.8 \times 3$`), S(R`$= 29.4$ m/s`)]),
        N("(c)", 2, R`Mae ail garreg yn cael ei thaflu i lawr ar $4.9$ m/s o'r un man. Darganfyddwch yr amser i gyrraedd y gwaelod, i $3$ ff.y.`, R`A second stone is thrown down at $4.9$ m/s from the same point. Find the time to reach the bottom, to $3$ s.f.`, [A("$t$ / s", t2, 0.005)], [S(R`$44.1 = 4.9t + 4.9t^2 \Rightarrow t^2 + t - 9 = 0$`), S(R`$t = \dfrac{-1 + \sqrt{37}}{2} = ${t2.toFixed(2)}$ s`)])] },
      { topic: "am-newton", q: [R`Mae car o fàs $1000$ kg yn dechrau o ddisymudedd. Grym gyriant yr injan yw $3000$ N ac mae gwrthiant cyson o $800$ N.`, R`A car of mass $1000$ kg starts from rest. The engine's driving force is $3000$ N and there is a constant resistance of $800$ N.`], p: [
        N("(a)", 2, R`Darganfyddwch gyflymiad y car.`, R`Find the car's acceleration.`, [A("$a$ / m/s²", 2.2)], [S(R`$3000 - 800 = 1000a$`), S(R`$a = 2.2$ m/s²`)]),
        N("(b)", 2, R`Darganfyddwch yr amser i gyrraedd $22$ m/s.`, R`Find the time to reach $22$ m/s.`, [A("$t$ / s", 10)], [S(R`$22 = 0 + 2.2t$`), S(R`$t = 10$ s`)]),
        N("(c)", 3, R`Ar $22$ m/s, mae'r grym gyriant yn cael ei dynnu. Mae'r gwrthiant yn aros. Darganfyddwch y pellter cyn i'r car stopio.`, R`At $22$ m/s, the driving force is removed. The resistance remains. Find the distance before the car stops.`, [A("$s$ / m", 302.5)], [S(R`$a = -\tfrac{800}{1000} = -0.8$ m/s²`), S(R`$0 = 22^2 - 2(0.8)s$`), S(R`$s = 302.5$ m`)])] }
    ]
  });
})();
