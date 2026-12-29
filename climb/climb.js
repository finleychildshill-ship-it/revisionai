// BRIG's mountain: a small WebGL scene drawn live on the home page. No libraries.
// The terrain is original: made and eroded by our own script, then lit here by a rising sun.
// Files: h.bin (heights, 255 x 255), nrm.webp (surface direction + horizon angle), mat.webp (shade, streams, height).
window.CLIMB = (() => {
  const M = 255, W = 10, HZ = 3.75, PATH = [0.513,0.8975,0.5152,0.8947,0.517,0.8916,0.5182,0.8882,0.5187,0.8846,0.5189,0.881,0.519,0.8774,0.5191,0.8738,0.5196,0.8702,0.5204,0.8667,0.5214,0.8632,0.5221,0.8597,0.5226,0.8561,0.5228,0.8525,0.5228,0.8489,0.5228,0.8453,0.5228,0.8417,0.5228,0.8381,0.5228,0.8345,0.5228,0.8309,0.5228,0.8273,0.5228,0.8236,0.5228,0.82,0.5229,0.8164,0.523,0.8128,0.5234,0.8092,0.5242,0.8057,0.5254,0.8023,0.5266,0.7989,0.5281,0.7956,0.5298,0.7925,0.5319,0.7895,0.5343,0.7868,0.5367,0.7842,0.5393,0.7816,0.5419,0.7791,0.5446,0.7767,0.5473,0.7743,0.5499,0.7719,0.5526,0.7694,0.5552,0.767,0.5579,0.7645,0.5604,0.7619,0.5628,0.7592,0.5648,0.7562,0.5665,0.753,0.568,0.7498,0.5697,0.7466,0.5717,0.7436,0.5737,0.7406,0.5758,0.7376,0.5777,0.7346,0.5796,0.7315,0.5814,0.7284,0.5832,0.7253,0.5848,0.722,0.5861,0.7186,0.5871,0.7152,0.5881,0.7117,0.5895,0.7084,0.5911,0.7052,0.5928,0.702,0.5947,0.6989,0.5968,0.696,0.599,0.6931,0.6011,0.6902,0.6031,0.6872,0.6046,0.6839,0.6059,0.6805,0.6072,0.6772,0.6087,0.6739,0.6103,0.6707,0.612,0.6675,0.6136,0.6643,0.6153,0.661,0.6168,0.6578,0.6184,0.6545,0.6201,0.6514,0.6221,0.6483,0.6242,0.6455,0.6264,0.6426,0.6284,0.6395,0.6301,0.6364,0.6313,0.633,0.632,0.6294,0.6323,0.6258,0.6323,0.6222,0.6323,0.6186,0.6323,0.615,0.6324,0.6114,0.6326,0.6078,0.6329,0.6042,0.6332,0.6006,0.6333,0.597,0.633,0.5934,0.6324,0.5899,0.6316,0.5863,0.6307,0.5829,0.6297,0.5794,0.6286,0.5759,0.6276,0.5725,0.6268,0.569,0.6262,0.5654,0.6259,0.5618,0.6257,0.5582,0.6252,0.5546,0.6243,0.5511,0.623,0.5478,0.6212,0.5446,0.6194,0.5415,0.6174,0.5385,0.6155,0.5355,0.6137,0.5323,0.6122,0.529,0.6112,0.5256,0.6106,0.522,0.6103,0.5184,0.6099,0.5148,0.6088,0.5114,0.6068,0.5084,0.6043,0.5059,0.6015,0.5036,0.5986,0.5014,0.5957,0.4992,0.5928,0.4971,0.5899,0.495,0.5871,0.4927,0.5843,0.4904,0.5815,0.4881,0.5787,0.4859,0.5757,0.4839,0.5726,0.4821,0.5693,0.4805,0.5661,0.479,0.5628,0.4774,0.5597,0.4756,0.5565,0.4739,0.5533,0.4723,0.55,0.4707,0.5467,0.4693,0.5434,0.4679,0.5401,0.4665,0.5368,0.465,0.5336,0.4633,0.5304,0.4616,0.5272,0.4601,0.5238,0.4588,0.5203,0.4581,0.5167,0.4583,0.5137,0.4602], PN = PATH.length / 2;
  const NOISE = `
    float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){float a=0.,b=.5;for(int i=0;i<4;i++){a+=b*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;b*=.5;}return a;}`;
  const COL = `
    uniform float uD; uniform vec3 uSun, uEye;
    vec3 zen(){return mix(vec3(.030,.055,.135),vec3(.055,.175,.430),uD);}
    vec3 mid(){return mix(vec3(.150,.175,.330),vec3(.270,.450,.700),uD);}
    vec3 hor(){return mix(vec3(.780,.390,.300),vec3(1.00,.600,.330),uD);}
    vec3 sunc(){return mix(vec3(2.3,.80,.42),vec3(2.7,1.65,.90),uD);}
    vec3 sky(vec3 d){float y=max(d.y,0.);vec3 c=mix(hor(),mid(),smoothstep(0.,.20,y));c=mix(c,zen(),smoothstep(.10,.62,y));
      float s=max(dot(d,normalize(uSun)),0.);vec2 a=normalize(d.xz),b=normalize(uSun.xz);float side=.5+.5*dot(a,b);
      c=mix(c,mix(zen(),mid(),.6),(1.-side)*.65*(1.-smoothstep(.25,.6,y)));
      c+=sunc()*(pow(s,9.)*.10+pow(s,60.)*.16);return c;}
    vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    vec4 outc(vec3 c,float a){c=pow(aces(c),vec3(1./2.2));return vec4(c*a,a);}`;
  const VS_T = `attribute vec3 p;uniform mat4 uM;varying vec3 vP;void main(){vP=p;gl_Position=uM*vec4(p,1.);}`;
  const FS_T = `precision highp float;varying vec3 vP;uniform sampler2D uN,uK;uniform float uT;${NOISE}${COL}
    void main(){vec2 uv=vP.xz/${W}.+.5;vec3 nt=texture2D(uN,uv).xyz,mt=texture2D(uK,uv).xyz;vec2 xy=nt.xy*2.-1.;
      vec3 n=normalize(vec3(xy.x,sqrt(max(.02,1.-dot(xy,xy))),xy.y));float dist=length(uEye-vP);
      float dt=clamp(1.-dist/11.,0.,1.);vec2 q=vP.xz*9.;float e=.35;
      float r0=fbm(q*2.2+vP.y*7.),r1=fbm((q+vec2(e,0))*2.2+vP.y*7.),r2=fbm((q+vec2(0,e))*2.2+vP.y*7.);
      float rock=smoothstep(.83,.66,n.y);n=normalize(n+vec3(r0-r1,0.,r0-r2)*(.35+1.5*rock)*(.35+dt));
      float ao=.25+.75*mt.x,flow=mt.y,y=vP.y;float big=fbm(vP.xz*1.7),fine=fbm(vP.xz*26.);
      vec3 grass=mix(vec3(.060,.115,.045),vec3(.155,.175,.062),big);grass=mix(grass,vec3(.205,.120,.070),smoothstep(.45,.72,fbm(vP.xz*3.1+9.))*smoothstep(.35,1.4,y));
      vec3 wood=vec3(.022,.055,.034)*(.6+.9*fine);float tl=.62+.55*(big-.5);grass=mix(wood,grass,smoothstep(tl-.10,tl+.05,y+.10*(fine-.5)));
      vec3 slate=mix(vec3(.150,.155,.170),vec3(.270,.262,.262),fine)*(.62+.6*r0);slate=mix(slate,slate*vec3(1.12,.98,.85),big);
      vec3 al=mix(grass,slate,clamp(rock+smoothstep(1.2,2.3,y)*.75,0.,1.));al=mix(al,al*.62,smoothstep(.45,.95,flow)*.7);
      float sl=1.95+.75*(big-.5)+.28*(fine-.5)-.35*flow;float snow=smoothstep(sl,sl+.34,y)*smoothstep(.36,.60,n.y+.12*(fine-.5)+.10*flow);
      al=mix(al,vec3(.80,.85,.93),snow);
      vec3 L=normalize(uSun);float el=asin(L.y),ha=nt.z*1.1,sh=smoothstep(-.035,.07,el-ha+.02);float nl=max(dot(n,L),0.);
      vec3 hemi=mix(hor()*.20,mix(mid(),zen(),.35)*1.05,.5+.5*n.y);
      vec3 c=al*(sunc()*nl*sh*1.55+hemi*ao*1.05+hor()*.10*max(dot(n,normalize(vec3(-L.x,.25,.6))),0.));
      vec3 v=normalize(uEye-vP);c+=snow*sunc()*sh*pow(max(dot(n,normalize(L+v)),0.),36.)*.18;
      vec3 rd=-v;vec3 fc=sky(normalize(vec3(rd.x,.035,rd.z)))*.92;
      float am=1.-exp(-dist*dist*.0036);float ms=exp(-max(y,0.)*4.4)*(.42+.55*fbm(vP.xz*.9+vec2(uT*.02,uT*.012)));
      c=mix(c,fc,clamp(am*.72+ms*.82*smoothstep(.8,4.5,dist),0.,1.));
      float ed=smoothstep(4.4,4.98,max(abs(vP.x),-vP.z));c=mix(c,fc,ed);
      gl_FragColor=outc(c,1.);}`;
  const VS_S = `attribute vec2 p;varying vec2 vQ;void main(){vQ=p;gl_Position=vec4(p,.99999,1.);}`;
  const FS_S = `precision highp float;varying vec2 vQ;uniform vec3 uF,uR,uU;uniform vec4 uL;uniform float uT;${NOISE}${COL}
    void main(){vec3 d=normalize(uF+uR*(vQ.x*uL.x-uL.z)+uU*(vQ.y*uL.y-uL.w));vec3 c=sky(d);
      if(d.y>.01){vec2 u=d.xz/(d.y+.16);float w=fbm(u*vec2(1.1,2.6)+vec2(uT*.006,0.));float cl=smoothstep(.52,.86,w)*smoothstep(.02,.16,d.y)*(1.-smoothstep(.5,.95,d.y));
        float s=max(dot(d,normalize(uSun)),0.);c=mix(c,mix(mid(),hor(),.55)*(1.05+.8*pow(s,4.)),cl*.55);
        vec2 g=floor(d.xz/(d.y+.35)*190.);float st=step(.9972,h21(g))*smoothstep(.22,.6,d.y)*(1.-smoothstep(0.,.55,uD))*(1.-cl);
        c+=st*(.35+.65*h21(g+3.))*(.75+.25*sin(uT*2.+h21(g)*40.));}
      float sd=dot(d,normalize(uSun));c+=sunc()*3.*smoothstep(.99955,.99985,sd)*smoothstep(.0,.03,uSun.y);
      gl_FragColor=outc(c,1.);}`;
  const VS_C = `attribute vec2 p;uniform mat4 uM;uniform float uY;varying vec3 vP;void main(){vP=vec3(p.x*9.,uY,p.y*9.-1.);gl_Position=uM*vec4(vP,1.);}`;
  const FS_C = `precision highp float;varying vec3 vP;uniform sampler2D uK;uniform float uT,uY,uA;${NOISE}${COL}
    void main(){vec2 uv=vP.xz/${W}.+.5;float h=texture2D(uK,clamp(uv,.002,.998)).z*${HZ};vec2 oo=max(abs(uv-.5)-.49,0.);h*=exp(-dot(oo,oo)*60.);
      float dp=vP.y-h;vec2 w=vP.xz*.75+vec2(uT*.018,uT*.007)+uY*3.;float n=fbm(w+.5*fbm(w*2.1));
      float a=smoothstep(.34,.66,n)*smoothstep(.0,.30,dp)*uA;float dist=length(uEye-vP);a*=smoothstep(.7,2.6,dist)*(1.-smoothstep(7.5,10.5,length(vP.xz)));
      float s=.5+.5*dot(normalize(vP.xz-uEye.xz),normalize(uSun.xz));vec3 lit=mix(mix(mid(),zen(),.25),hor()*1.15,.35+.45*s*(.4+n));
      vec3 c=lit*(.72+.55*n);c=mix(c,sky(normalize(vec3(vP.x-uEye.x,.03,vP.z-uEye.z))),1.-exp(-dist*dist*.006));gl_FragColor=outc(c,a);}`;
  const VS_P = `attribute vec4 p;uniform mat4 uM;varying vec2 vS;void main(){vS=vec2(p.w,0.);gl_Position=uM*vec4(p.xyz,1.);gl_Position.z-=.0035*gl_Position.w;}`;
  const FS_P = `precision mediump float;varying vec2 vS;uniform float uG,uT;void main(){float d=step(vS.x,uG);float k=fract(vS.x*46.);
      float a=mix(step(k,.52)*.72,1.,d);vec3 c=mix(vec3(1.),vec3(1.,.77,.22),d);gl_FragColor=vec4(c*a,a);}`;
  const v3 = { sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], nrm: (a) => { const l = Math.hypot(...a) || 1; return a.map((x) => x / l); }, crs: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]] };
  const mixv = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t), ss = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

  // Camera stops for climb = 0, 1/3, 2/3, 1: [eye, look-at]
  const WIDE = [[[1.55, .95, 6.9], [.15, 1.55, 0]], [[1.75, 1.35, 5.7], [.35, 1.7, 0]], [[1.95, 2.0, 4.5], [.25, 2.3, 0]], [[1.75, 3.35, 3.7], [.0, 3.25, -.6]]];
  const TALL = [[[1.35, 1.0, 8.1], [.2, 1.95, 0]], [[1.55, 1.5, 6.9], [.25, 1.95, 0]], [[1.75, 2.15, 5.5], [.2, 2.35, 0]], [[1.55, 3.5, 4.5], [.0, 3.15, -.4]]];

  function mount(host, opt = {}) {
    const cv = document.createElement("canvas"); cv.className = "cl-cv"; cv.setAttribute("aria-hidden", "true"); { const pic = host.querySelector(".cl-still"); if (pic) pic.after(cv); else host.prepend(cv); }
    const gl = cv.getContext("webgl", { antialias: true, alpha: false, powerPreference: "low-power" });
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!gl) { cv.remove(); return null; }
    const prog = (v, f) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }); gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
    const buf = (d, t = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; };
    let H = null, tN, tK, bT, bI, nI, bP, nP, P3 = [], T, SK, CL, PT, raf = 0, on = true, dead = false, last = 0, t0 = performance.now();
    const st = { climb: opt.climb || 0, to: opt.climb || 0, v: 0, px: 0, py: 0, tx: 0, ty: 0, vw: null };
    const tri = buf(new Float32Array([-1, -1, 3, -1, -1, 3])), quad = buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
    const hAt = (x, z) => { const u = Math.max(0, Math.min(M - 1.001, (x / W + .5) * (M - 1))), v = Math.max(0, Math.min(M - 1.001, (z / W + .5) * (M - 1))), i = u | 0, j = v | 0, a = u - i, b = v - j, g = (I, J) => H[J * M + I]; return ((g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b) * HZ; };
    const tex = (img, unit) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); return t; };
    const load = (s) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
    const build = (hb, n, k) => {
      H = new Float32Array(M * M); const u = new Uint16Array(hb); for (let i = 0; i < H.length; i++) H[i] = u[i] / 65535;
      tN = tex(n, 0); tK = tex(k, 1); T = prog(VS_T, FS_T); SK = prog(VS_S, FS_S); CL = prog(VS_C, FS_C); PT = prog(VS_P, FS_P);
      const V = new Float32Array(M * M * 3); for (let j = 0, q = 0; j < M; j++) for (let i = 0; i < M; i++) { V[q++] = (i / (M - 1) - .5) * W; V[q++] = H[j * M + i] * HZ; V[q++] = (j / (M - 1) - .5) * W; } bT = buf(V);
      const I = new Uint16Array((M - 1) * (M - 1) * 6); for (let j = 0, q = 0; j < M - 1; j++) for (let i = 0; i < M - 1; i++) { const a = j * M + i; I[q++] = a; I[q++] = a + M; I[q++] = a + 1; I[q++] = a + 1; I[q++] = a + M; I[q++] = a + M + 1; } nI = I.length; bI = buf(I, gl.ELEMENT_ARRAY_BUFFER);
      for (let i = 0; i < PN; i++) { const x = (PATH[2 * i] - .5) * W, z = (PATH[2 * i + 1] - .5) * W; P3.push([x, hAt(x, z) + .012, z]); }
      const R = []; for (let i = 0; i < PN; i++) { const a = P3[Math.max(0, i - 1)], b = P3[Math.min(PN - 1, i + 1)], dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1, w = .016, s = i / (PN - 1); [-1, 1].forEach((k) => { const x = P3[i][0] - dz / l * w * k, z = P3[i][2] + dx / l * w * k; R.push(x, Math.max(hAt(x, z), P3[i][1]) + .014, z, s); }); } nP = R.length / 4; bP = buf(new Float32Array(R));
      gl.enable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); size(); host.classList.add("cl-on"); if (still) draw(performance.now()); else start(); if (opt.ready) opt.ready();
    };
    let w = 1, h = 1, dpr = 1;
    const size = () => { const b = cv.getBoundingClientRect(); w = Math.max(1, b.width); h = Math.max(1, b.height); dpr = Math.min(devicePixelRatio || 1, w < 720 ? 1.75 : 1.5, opt.maxDpr || 9); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); st.vw = view(); if (H && (still || !on)) draw(performance.now()); };
    const at = (s) => { const q = Math.max(0, Math.min(1, s)) * (PN - 1), i = Math.min(PN - 2, q | 0); return mixv(P3[i], P3[i + 1], q - i); };
    let M4 = null;
    const project = (p) => { const m = M4, c = (r) => m[r] * p[0] + m[r + 4] * p[1] + m[r + 8] * p[2] + m[r + 12], k = c(3); return { x: (c(0) / k * .5 + .5) * w, y: (.5 - c(1) / k * .5) * h, z: k }; };
    // View: [move right, move up, zoom out, follow the climber 0-1]. It eases to a new value whenever the page changes it.
    const view = () => { const v = opt.view ? opt.view(w, h) : []; return [v[0] || 0, v[1] || 0, v[2] || (w / h > 1 ? .40 : .46), v[3] || 0]; };
    function draw(now) {
      const tm = still ? 8 : (now - t0) / 1000, wide = w / h > 1, K = wide ? WIDE : TALL, c = st.climb * 3, i = Math.min(2, c | 0), f = ss(c - i);
      const V = st.vw || (st.vw = view()); let eye = mixv(K[i][0], K[i + 1][0], f), at0 = mixv(K[i][1], K[i + 1][1], f); if (V[3] > .001) { const c0 = at(st.climb); at0 = mixv(at0, [c0[0], c0[1] + .16, c0[2]], V[3]); eye = mixv(eye, [c0[0] * .5 + 1.5, c0[1] + .75, Math.max(c0[2] + 3.1, 2.4)], V[3]); }
      const sway = still ? 0 : 1; eye = [eye[0] + st.px * .35 + Math.sin(tm * .13) * .10 * sway, eye[1] - st.py * .16 + Math.sin(tm * .17) * .03 * sway, eye[2]];
      const F = v3.nrm(v3.sub(at0, eye)), Rr = v3.nrm(v3.crs(F, [0, 1, 0])), U = v3.crs(Rr, F), asp = w / h, ty = V[2], txx = ty * asp, ox = V[0], oy = V[1], n = .05, fr = 40;
      const pr = [1 / txx, 0, 0, 0, 0, 1 / ty, 0, 0, -ox, -oy, -(fr + n) / (fr - n), -1, 0, 0, -2 * fr * n / (fr - n), 0];
      const vw = [Rr[0], U[0], -F[0], 0, Rr[1], U[1], -F[1], 0, Rr[2], U[2], -F[2], 0, -v3.dot(Rr, eye), -v3.dot(U, eye), v3.dot(F, eye), 1];
      M4 = new Array(16); for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { let s = 0; for (let k = 0; k < 4; k++) s += pr[k * 4 + a] * vw[b * 4 + k]; M4[b * 4 + a] = s; }
      const day = ss(st.climb), el = .085 + .21 * day, sx = .9905, sz = -.1373, sun = [Math.cos(el) * sx, Math.sin(el), Math.cos(el) * sz];
      gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const use = (p) => { gl.useProgram(p.p); const u = p.u; if (u.uM) gl.uniformMatrix4fv(u.uM, false, M4); if (u.uD) gl.uniform1f(u.uD, day); if (u.uSun) gl.uniform3fv(u.uSun, sun); if (u.uEye) gl.uniform3fv(u.uEye, eye); if (u.uT) gl.uniform1f(u.uT, tm); if (u.uN) gl.uniform1i(u.uN, 0); if (u.uK) gl.uniform1i(u.uK, 1); return u; };
      const bind = (b, k) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, k, gl.FLOAT, false, 0, 0); };
      use(T); bind(bT, 3); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bI); gl.disable(gl.BLEND); gl.depthMask(true); gl.drawElements(gl.TRIANGLES, nI, gl.UNSIGNED_SHORT, 0);
      let u = use(SK); gl.uniform3fv(u.uF, F); gl.uniform3fv(u.uR, Rr); gl.uniform3fv(u.uU, U); gl.uniform4f(u.uL, txx, ty, ox * txx, oy * ty); bind(tri, 2); gl.depthFunc(gl.LEQUAL); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND); gl.depthMask(false);
      u = use(PT); gl.uniform1f(u.uG, st.climb); bind(bP, 4); gl.drawArrays(gl.TRIANGLE_STRIP, 0, nP);
      u = use(CL); bind(quad, 2); [[.30, .85], [.46, .75], [.62, .55]].forEach(([y, a]) => { gl.uniform1f(u.uY, y); gl.uniform1f(u.uA, a); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); });
      gl.depthMask(true);
      if (opt.frame) opt.frame({ climber: project(at(st.climb)), camps: [1 / 3, 2 / 3, 1].map((s) => project(at(s))), w, h, day, moving: Math.abs(st.v) > .002 });
    }
    function tick(now) { raf = 0; if (dead || !on) return; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
      const a = (st.to - st.climb) * 3.4 - st.v * 3.7; st.v += a * dt; st.climb = Math.max(0, Math.min(1, st.climb + st.v * dt)); st.px += (st.tx - st.px) * dt * 2.2; st.py += (st.ty - st.py) * dt * 2.2; { const g = view(), k = 1 - Math.exp(-dt * 3); st.vw = st.vw ? st.vw.map((x, i) => x + (g[i] - x) * k) : g; }
      draw(now); raf = requestAnimationFrame(tick); }
    const start = () => { if (!raf && !dead && H && !still) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const io = new IntersectionObserver((e) => { on = e[0].isIntersecting && !document.hidden; if (on) start(); }); io.observe(cv);
    const vis = () => { on = !document.hidden; if (on) start(); }; document.addEventListener("visibilitychange", vis);
    const ro = new ResizeObserver(size); ro.observe(cv);
    const mv = (e) => { if (e.pointerType === "touch") return; st.tx = e.clientX / innerWidth * 2 - 1; st.ty = e.clientY / innerHeight * 2 - 1; }; addEventListener("pointermove", mv, { passive: true });
    const base = opt.base || "climb/";
    Promise.all([fetch(base + "h.bin").then((r) => { if (!r.ok) throw 0; return r.arrayBuffer(); }), load(base + "nrm.webp"), load(base + "mat.webp")]).then((a) => { if (!dead) build(...a); }).catch(() => { cv.remove(); });
    cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); dead = true; cv.remove(); host.classList.remove("cl-on"); });
    return { go: (v) => { st.to = v; if (still) { st.climb = v; if (H) draw(performance.now()); } else start(); }, jump: (v) => { st.to = st.climb = v; st.v = 0; if (H && (still || !on)) draw(performance.now()); }, refresh: () => { if (still && H) { st.vw = view(); draw(performance.now()); } }, get climb() { return st.climb; },
      destroy: () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener("pointermove", mv); document.removeEventListener("visibilitychange", vis); const x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); cv.remove(); } };
  }
  return { mount };
})();
