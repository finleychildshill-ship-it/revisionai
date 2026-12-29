from kit import *
import sys
from s1 import arr,img,lin,hx
def plug():
    random.seed(1); scene(640,540,key=1.3,fill=.8,rim=1)
    B='M200,60 Q320,20 440,60 L510,180 L510,400 Q510,440 470,440 L170,440 Q130,440 130,400 L130,180 Z'; I='M208,72 Q320,36 432,72 L498,184 L498,398 Q498,428 468,428 L172,428 Q142,428 142,398 L142,184 Z'
    pl=mat('#f3eee0',.35,.3,coat=.3); slab(B,pl,-70,-22,5); 
    c=carve(B,mat('#f6f2e6',.32,.3,coat=.35),40,-2,1,24,[(I,46,10)],flat=30)
    br=mat('#d9a93f',.22,metal=1,bump=.1,bs=30); st=mat('#c9ced6',.25,metal=1); dk=mat('#1a1c20',.5)
    def screw(x,y,z,r=11,a=.5): lathe_=ball(x,y,z,r,st,1,1,.45); s_=box(x-r*.95,y-1.7,r*1.9,3.4,dk,z+r*.28,z+r*.55,0); s_.rotation_euler=(0,0,a); return s_
    for x,y,w,h,sx,sy,a in((292,66,56,74,320,100,.4),(160,250,56,60,188,272,1.1),(424,286,56,54,452,322,-.4)): box(x,y,w,h,br,-20,26,5); box(x+8,y+h-20,w-16,14,mat('#8c6a22',.4,metal=1),22,28,2) if 0 else None; screw(sx,sy,28,13,a)
    def wire(d,m,z0,z1,m2=None):
        P=pts(d,120)[0]; t=np.linspace(0,1,len(P)); Z=z0+(z1-z0)*t+10*np.sin(t*3.14); Q=np.c_[P,Z]; k=int(len(Q)*.93); tube(Q[:k],8.5,m,bev=14); 
        for j in range(7): a=j*.9; tube(Q[k-2:]+np.array([3.4*math.cos(a),0,3.4*math.sin(a)]),2,mat('#c8743a',.25,metal=1),bev=4)
        if m2:
            for ph in(0,3.14): 
                H=[(Q[i][0]+9.0*math.cos(i*.28+ph),Q[i][1],Q[i][2]+9.0*math.sin(i*.28+ph)) for i in range(k)]; tube(H,3.6,m2,bev=6)
    wire('M320,420 C310,340 270,300 300,230 C310,200 320,180 320,124',mat('#2f9a3f',.3,.2,coat=.5),0,22,mat('#f5d327',.3,.2,coat=.5)); wire('M298,424 C280,370 230,360 206,300 L196,284',mat('#2a62c9',.3,.2,coat=.5),0,22); wire('M342,424 C360,390 420,390 446,340 L450,332',mat('#7a4522',.3,.2,coat=.5),0,22)
    fz=mat('#efe9dc',.3,.4,coat=.6); box(424,166,56,30,br,-20,14,4); tube([(452,196,18),(452,266,18)],21,fz,bev=20); [tube([(452,a,18),(452,b,18)],22.5,st,bev=20) for a,b in((168,198),(264,294))]
    cg=mat('#b9643a',.5,.2,bump=.3,bs=20); box(258,402,124,30,cg,14,34,7); screw(276,417,35,8,.7); screw(364,417,35,8,-.6)
    tube([(320,560,0),(320,436,0),(320,428,0)],27,mat('#e9e9ea',.35,.2,coat=.3),bev=20)
    render('plug',1100,30)
def motor():
    random.seed(2); scene(640,440,key=1.3,fill=.8,rim=1)
    R=mat('#c92f2b',.35,coat=.5,bump=.08,bs=20); B=mat('#2f62c4',.35,coat=.5,bump=.08,bs=20); st=mat('#b9bfc8',.3,metal=1)
    slab('M20,110 L130,110 C96,180 96,250 130,320 L20,320 Z',R,-60,40,5); slab('M510,110 L620,110 L620,320 L510,320 C544,250 544,180 510,110 Z',B,-60,40,5)
    cu=mat('#d9793a',.22,metal=1,bump=.1,bs=20)
    for k in range(3):
        o=(k-1)*7; z=6*(k-1); P=[(308+o*.3,300,z),(196+o,262+o*.3,z),(236+o*.8,140+o,z-20),(404-o*.8,140+o,z-20),(444-o,262+o*.3,z),(332-o*.3,300,z)]; 
        Q=[]; P=np.array(P,float)
        for i in range(len(P)):
            if i in(0,len(P)-1): Q.append(P[i]); continue
            a,b,c=P[i-1],P[i],P[i+1]; u=b+(a-b)/np.linalg.norm(a-b)*14; v=b+(c-b)/np.linalg.norm(c-b)*14
            Q+=[(1-t)**2*u+2*t*(1-t)*b+t*t*v for t in np.linspace(0,1,8)]
        tube(Q,4.4,cu,bev=8)
    br=mat('#d8a24a',.2,metal=1)
    # split ring: two half shells on the axle
    for s_ in(-1,1): 
        a=np.linspace(-1.35,1.35,24); slab('M'+' L'.join(f'{320+s_*(5+26*math.cos(q)):.2f},{312+28*math.sin(q):.2f}' for q in a)+' L'+' L'.join(f'{320+s_*(5+15*math.cos(q)):.2f},{312+17*math.sin(q):.2f}' for q in a[::-1])+' Z',br,-20,26,1.5)
    ax=mat('#7c838e',.25,metal=1); ball(320,312,16,13,ax,sz=.9)
    cb=mat('#2c2f35',.6,bump=.6,bs=24); box(254,301,34,24,cb,-14,20,3); box(352,301,34,24,cb,-14,20,3)
    for x,s_ in((250,1),(390,-1)): box(x-6 if s_>0 else x-6,296,12,34,st,-18,24,3)
    w=[mat('#c92f2b',.35,coat=.5),mat('#24272d',.35,coat=.5)]
    tube([(246,313,2),(222,313,2),(212,318,2),(210,330,2),(210,388,2),(214,398,2),(226,400,2),(284,400,2)],4,w[0],bev=8); tube([(394,313,2),(418,313,2),(428,318,2),(430,330,2),(430,388,2),(426,398,2),(414,400,2),(332,400,2)],4,w[1],bev=8)
    render('motor',1150,30)
def hdd():
    random.seed(3); scene(640,460,key=1.7,fill=.5,rim=.8,ws=.45,world='#f4f7fb')
    al=mat('#aab0ba',.42,metal=1,bump=.15,bs=60); st=mat('#d5dae1',.12,metal=1); dk=mat('#24282e',.4,metal=.6); 
    box(110,20,420,420,al,-40,-14,24,seg=8); 
    c=carve('M134,20 L506,20 Q530,20 530,44 L530,416 Q530,440 506,440 L134,440 Q110,440 110,416 L110,44 Q110,20 134,20 Z',al,30,0,.8,8,[('M300,30 C400,30 462,96 462,190 C462,220 520,250 520,300 L520,412 Q520,430 502,430 L380,430 C360,430 360,352 300,350 C200,350 136,280 136,190 C136,100 206,30 300,30 Z',20,8)],flat=24)
    # mirror platter: concentric micro-grooves give the real sweep of light
    pm=mat('#e4e9f0',.16,metal=1); nt=pm.node_tree; I=nt.nodes['Principled BSDF'].inputs; I['Anisotropic'].default_value=.85
    tg=nt.nodes.new('ShaderNodeTangent'); tg.direction_type='RADIAL'; tg.axis='Z'; nt.links.new(tg.outputs[0],I['Tangent'])
    def disc(r,z0,z1,m,x=300,y=190,b=1.5): 
        a=np.linspace(0,6.2832,161)[:-1]; import bmesh; me=bpy.data.meshes.new('d'); bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=180,radius1=r/S,radius2=r/S,depth=(z1-z0)/S); bm.to_mesh(me); bm.free(); me.materials.append(m); o=bpy.data.objects.new('d',me); o.location=V(x,y,(z0+z1)/2); g.s.collection.objects.link(o); q=o.modifiers.new('b','BEVEL'); q.width=b/S; q.segments=3; q.limit_method='ANGLE'; return o
    disc(150,-6,-2,pm); disc(150,6,10,pm)
    thin=mat('#5d6673',.4,metal=.5); 
    for r in(130,108,86,64): tube([(300+r*math.cos(t),190+r*math.sin(t),10.1) for t in np.linspace(0,6.283,140)],.7,thin,cyc=True,bev=2)
    yl=mat('#ffc21f',.35,emit=.25); a=np.linspace(math.pi,math.pi+.52,14); slab('M'+' L'.join(f'{300+107*math.cos(q):.2f},{190+107*math.sin(q):.2f}' for q in a)+' L'+' L'.join(f'{300+87*math.cos(q):.2f},{190+87*math.sin(q):.2f}' for q in a[::-1])+' Z',yl,10,11.2,.3)
    disc(38,10,20,al,b=3); disc(30,20,23,st,b=2)
    for q in range(6): x,y=300+21*math.cos(q*1.047),190+21*math.sin(q*1.047); disc(4.4,23,24.4,dk,x,y,.8)
    disc(9,23,25,dk)
    slab('M484,366 L424,404 L390,350 L332,266 L328,254 L340,250 L352,262 L424,330 Z M430,352 L446,342 L456,356 L440,366 Z',al,22,30,1.5); box(323,243,22,16,mat('#d2382f',.35,coat=.4),14,24,2).rotation_euler=(0,0,-.87)
    cu=mat('#c8692c',.25,metal=1); 
    for k in range(9): tube(np.c_[pts(f'M{412+k*2.4},{416-k*1.2} L{496-k*2.6},{364+k*2.2} L{506-k*2.2},{416-k*1.2} Z',30)[0],np.full(len(pts(f'M{412+k*2.4},{416-k*1.2} L{496-k*2.6},{364+k*2.2} L{506-k*2.2},{416-k*1.2} Z',30)[0]),24+k*.3)],1.3,cu,cyc=True,bev=3)
    disc(25,22,38,st,452,384,3); disc(15,38,42,al,452,384,2); disc(5,42,43,dk,452,384,.6)
    for x,y in((132,42),(508,42),(132,418),(508,418)): disc(9,6,13,st,x,y,1.5); disc(4.5,13,13.6,dk,x,y,.3)
    render('hdd',1150,36)
def hand(sk,nl):
    """A forearm and hand reaching left with the index finger out."""
    r=dict(depth=None)
    inflate('M352,340 C300,346 250,344 206,334 C180,328 168,326 150,330 C128,336 118,352 120,372 C122,392 140,404 164,410 C220,424 290,434 352,430 Z',sk,44,0,1,disp=lambda X,Y:1.0*noise2(X.shape,9,2,3))
    def fing(P,r0,r1,z): tube([(a,b,z) for a,b in pts(P,40)[0]],lambda t:(r0+(r1-r0)*t+1.6*math.exp(-((t-.45)/.09)**2)+1.2*math.exp(-((t-.76)/.07)**2))*(1 if t<.93 else math.sqrt(max(.03,1-((t-.93)/.07)**2))),sk,bev=16)
    fing('M168,350 C140,352 112,360 60,388',15,10.5,24); fing('M160,364 C130,372 112,392 122,408 C132,414 146,408 152,398',14.5,11,12); fing('M164,380 C138,388 124,404 134,416 C144,420 156,412 160,402',14,10.5,2); fing('M172,392 C150,400 138,410 146,420 C156,424 168,414 170,406',12.5,9.5,-10); fing('M190,350 C170,372 150,386 122,382',15,11,38)
    n=inflate('M56,382 C58,376 70,372 78,374 C80,380 72,388 62,390 C58,390 55,387 56,382 Z',nl,3,33,3)
def reflex():
    random.seed(4); scene(640,470,key=1.3,fill=.8,rim=1.1)
    sk=mat('#dba184',.45,.55,(1,.4,.25),coat=.08,bump=.35,bs=34,col2='#cf8f74',cs=3); hand(sk,mat('#f0c4b4',.2,.4,coat=.6))
    # window onto the muscle
    mu=mat('#b8343a',.35,.4,coat=.5,bump=.5,bs=5); 
    for k in range(7): u=(k-3)/3; tube([(236+100*t,374+u*13*math.sin(math.pi*(t*.86+.07))-9*math.sin(math.pi*t),44+7*(1-u*u)*math.sin(math.pi*t)) for t in np.linspace(0,1,26)],lambda t:1.5+5.2*math.sin(math.pi*min(.98,max(.02,t)))**.7,mu,bev=8)
    tn=mat('#f2e6d6',.3,.4,coat=.5); tube([(224,372,42),(240,373,44)],4,tn,r2=2.4); tube([(332,373,44),(348,378,40)],2.4,tn,r2=4)
    # flame
    for d,c,e,z in(('M34,462 C10,430 36,416 36,392 C52,404 56,410 60,424 C66,412 66,404 64,398 C92,420 90,452 70,464 C58,470 44,470 34,462 Z','#ff5a0a',.7,0),('M42,462 C28,440 44,430 46,412 C56,424 58,430 60,440 C64,432 66,426 66,422 C82,440 78,458 66,464 Z','#ffb31a',1.2,16)): inflate(d,mat(c,.6,emit=e),9,z,2)
    # spinal cord, sliced
    W='M530,58 C566,50 604,66 612,120 C616,150 612,176 606,196 C614,222 606,262 588,292 C566,328 512,334 484,302 C466,282 464,262 470,244 C452,214 452,176 468,146 C466,96 490,64 530,58 Z'
    G='M530,112 C546,100 566,106 566,128 C566,150 552,160 552,174 C556,188 584,188 590,208 C594,230 576,246 560,236 C548,228 548,216 538,216 C528,216 528,232 516,240 C500,248 486,232 490,212 C494,194 520,190 522,174 C520,160 512,152 512,136 C512,122 520,116 530,112 Z'
    def lerp(X,Y,Z,f,i): return np.where(i[:,None],lc('#8f8a94'),lc('#f1dfc0'))
    slab(W,mat('#f4e6cb',.4,.5,coat=.45,bump=.25,bs=12),-190,-4,8); slab(W,mat('#d9a98c',.4,.4,coat=.5),-150,-60,-1) if 0 else None; slab(G,mat('#b58f98',.45,.4,coat=.4,bump=.5,bs=16),-20,4,3)
    ball(541,178,6,3.4,mat('#4a2c36',.5))
    N=[mat(c,.25,.35,coat=.7) for c in('#2f6fd6','#35a04a','#e8782a')]; my=mat('#cfe0fa',.3,.4,coat=.6)
    P=pts('M66,386 C160,300 240,130 390,116 C440,112 480,130 516,140',200)[0]; t=np.linspace(0,1,len(P)); Z=40*(1-t)+6+8*np.sin(t*3.1); Q=np.c_[P,Z]; tube(Q,3.2,N[0],bev=8)
    def sheath(Q,m,n,r):
        L=len(Q); 
        for k in range(n): a=int(L*(.05+.9*k/n)); b=int(L*(.05+.9*(k+.84)/n)); tube(Q[a:b],lambda t:r*min(1,(math.sin(math.pi*min(.97,max(.03,t))))**.35),m,bev=10)
    sheath(Q,mat('#5b93ea',.3,.4,coat=.6),11,6.4)
    ball(420,100,18,16,N[0]); tube([(420,112,16),(420,118,14)],4,N[0]); ball(420,98,31,5.5,mat('#173a78',.3,coat=.6))
    for a in(-.9,-.45,0,.45,.9): tube([(66,386,46),(58+4*a,392+13*a,46),(50+3*a,392+20*a,45)],2,N[0],r2=.7,bev=4)
    R_=pts('M516,140 C532,150 540,162 532,186',60)[0]; tube(np.c_[R_,np.full(len(R_),12)],4,N[1],bev=8); ball(533,162,13,9.5,N[1]); [ball(516+3*math.cos(a),140+3*math.sin(a),13,3.6,N[1]) for a in(0,2,4)]
    M_=pts('M526,204 C480,300 400,250 350,320 C340,336 326,352 306,366',200)[0]; t=np.linspace(0,1,len(M_)); Q=np.c_[M_,10+44*t]; tube(Q,3.2,N[2],bev=8); sheath(Q,mat('#f5a262',.3,.4,coat=.6),8,6.2)
    ball(526,204,14,12.5,N[2]); [tube([(526,204,14),(526+16*math.cos(a),204+16*math.sin(a),14),(526+24*math.cos(a+.2),204+24*math.sin(a+.2),12)],4,N[2],r2=.8,bev=5) for a in(-2.3,-1.2,-.3,.5,1.4)]; ball(526,203,25,4.2,mat('#8a3a08',.3,coat=.6))
    for a in(-.8,0,.8): tube([(306,366,54),(296,370+8*a,54),(288,372+13*a,53)],2.4,N[2],r2=1.6,bev=4); ball(288,372+13*a,53,3.4,N[2])
    render('reflex',1200,36)
def kingdoms():
    random.seed(5); scene(640,470,key=1.4,fill=.8,rim=1.1,persp=22)
    # 1 bacteria
    b=mat('#e2703a',.35,.5,coat=.5,bump=.4,bs=16); hr=mat('#c98d68',.5)
    for x,y,a in((84,78,20),(148,100,-35),(88,132,65)):
        c,s_=math.cos(math.radians(a)),math.sin(math.radians(a)); tube([(x+t*24*c,y+t*24*s_,0) for t in(-1,-.5,0,.5,1)],15,b,bev=16); ball(x-24*c,y-24*s_,0,15,b); ball(x+24*c,y+24*s_,0,15,b)
        for _ in range(26): t=random.uniform(-1.2,1.2); w=random.uniform(0,6.28); q=np.array([x+t*24*c,y+t*24*s_,0]); n=np.array([-s_*math.cos(w),c*math.cos(w),math.sin(w)]); tube([q+n*14,q+n*21+np.array([random.uniform(-3,3)]*3),q+n*27],.7,hr,bev=1)
    # 2 amoeba with a glassy body
    am=mat('#4fc1ae',.18,.6,(.4,1,.8),coat=.8,alpha=.62,bump=.6,bs=6); inflate('M292,66 C312,44 332,66 348,58 C380,44 394,72 376,92 C402,104 396,142 368,138 C356,164 334,150 322,144 C296,166 264,150 280,122 C252,112 266,78 292,66 Z',am,26,0,1.4); inflate('M302,82 C316,70 350,72 358,92 C370,112 350,130 330,128 C306,132 288,106 302,82 Z',mat('#2f8f83',.4,.5,alpha=.5),12,0,1.4)
    ball(328,104,20,13,mat('#7a4fc4',.3,.4,coat=.6,bump=.4,bs=16)); ball(329,101,30,5,mat('#46247f',.3,coat=.6)); [ball(x,y,18,r,mat(c,.25,.5,coat=.8)) for x,y,r,c in((356,122,7,'#7cc04a'),(300,122,6,'#d9a83a'),(352,84,5,'#7cc04a'),(306,92,4,'#d9a83a'))]
    # 3 toadstool
    st=mat('#efe6cf',.55,.5,bump=.5,bs=9); lathe(smoothprof([(0,160),(18,160),(17,150),(12,136),(11,118),(12,100),(12,92)],8),525,st); lathe(smoothprof([(12,112),(22,114),(24,120),(23,122),(12,113)],6),525,st)
    lathe(smoothprof([(12,92),(40,92),(57,96),(62,90),(54,66),(32,46),(0,38)],10),525,mat('#c4231d',.22,.3,coat=.8,bump=.12,bs=20)); wt=mat('#f7f2e4',.6,.4,bump=.8,bs=30)
    for _ in range(40): 
        p=random.uniform(-1.4,1.4); h=random.random(); r=56*math.sqrt(1-h*h*.98)*.98; y=90-50*h; ball(525+r*math.sin(p),y,r*math.cos(p)*.98,random.uniform(2.4,5.4),wt,1,.7,1,sub=2)
    for _ in range(120): x=random.uniform(480,570); tube([(x,162,random.uniform(-26,26)),(x+random.uniform(-3,3),162-random.uniform(6,13),random.uniform(-24,24))],.9,mat('#6aa53a',.6) if _%9==0 else bpy.data.materials[-1],bev=1)
    # 4 daisy-like plant
    gr=dict(rough=.45,sss=.4,sssr=(.4,1,.2),bump=.4,bs=12); gm=mat('#4c9a34',col2='#3c7f2a',**gr); tube([(237+4*math.sin(t*4),402-104*t,0) for t in np.linspace(0,1,24)],4,gm,bev=8)
    def leaf(x,y,a,l,w,z,m): 
        c,s_=math.cos(math.radians(a)),math.sin(math.radians(a)); f=lambda u,v:(x+u*c-v*s_,y+u*s_+v*c); p=[f(l*t,w*math.sin(math.pi*t)**.8) for t in np.linspace(0,1,20)]+[f(l*t,-w*math.sin(math.pi*t)**.8) for t in np.linspace(1,0,20)]; o=inflate(p,m,2.6,z,2.2); tube([(*f(l*t,0),z+3) for t in(0,.5,.95)],.9,gm,bev=2)
    for x,y,a,l,w,z in((238,392,-158,50,12,10),(240,384,-28,54,13,8),(240,364,-150,46,11,14),(240,352,-34,44,11,12)): leaf(x,y,a,l,w,z,gm)
    pk=mat('#ee7fb6',.45,.5,coat=.1,bump=.15,bs=10,col2='#d9539b',cs=3); [leaf(240,290,360*k/14+8*(k%2),27,5.4,8+3*(k%2),pk) for k in range(14)]
    for _ in range(90): a=_*2.4; r=9.5*math.sqrt(_/90); ball(240+r*math.cos(a),290+r*math.sin(a),13+4*(1-(r/9.5)**2),1.6,mat('#f2b61c',.5,.3) if _==0 else mk,sub=2) if _ else globals().__setitem__('mk',mat('#f2b61c',.5,.3))
    # 5 fox-like dog
    before=set(bpy.data.objects)
    fu=mat('#b8622a',.75,.2,bump=1,bs=20,sheen=.6,col2='#9c4c1c',cs=5); wh=mat('#f3eadc',.75,.2,bump=1,bs=20,sheen=.6); dk=mat('#2a1a14',.6,bump=.6,bs=20); ey=mat('#120c08',.05,coat=1)
    inflate('M398,336 C404,322 426,320 444,322 C462,320 476,312 484,316 C494,330 492,352 484,360 C474,370 440,366 424,368 C404,370 392,352 398,336 Z',fu,22,0,1.6)
    for x,z,d in((410,-12,-3),(476,-12,2),(402,12,0),(482,12,0)): tube([(x+d,356,z),(x-3+d,372,z),(x+d,388,z),(x+2+d,402,z)],lambda t:8-3.6*t if t<.6 else 5.8,fu,bev=12); tube([(x+d,386,z),(x+2+d,403,z),(x+8+d,404,z)],5.8,dk,bev=12)
    tube([(400,338,0),(386,330,-4),(372,332,-6),(358,344,-6),(352,356,-4)],lambda t:6+9*math.sin(math.pi*min(1,t*.8+.12)),fu,bev=14); ball(351,358,-4,9,wh,.9,1.2,.9)
    tube([(478,332,4),(490,314,8)],15,fu,r2=13,bev=14); ball(494,302,10,17,fu,1.08,.96,1); tube([(500,304,12),(516,310,14),(526,313,14)],lambda t:12-6*t,wh,bev=12); tube([(500,300,14),(514,305,15),(524,309,15)],lambda t:10-5*t,fu,bev=12); ball(528,310,15,4.2,ey)
    for z,x in((0,484),(18,490)): inflate(f'M{x-6},{292} C{x-8},{276} {x-4},{268} {x},{264} C{x+8},{272} {x+10},{282} {x+10},{290} Z',fu,4,z,2.4); inflate(f'M{x-3},{289} C{x-4},{279} {x-2},{274} {x},{270} C{x+5},{276} {x+6},{283} {x+6},{288} Z',dk,2.4,z+3,2.6)
    ball(503,298,24,3,ey); ball(503.8,297,26.6,.8,wh)
    e_=bpy.data.objects.new('dog',None); g.s.collection.objects.link(e_); c_=V(436,404,0)
    bpy.context.view_layer.update()
    for o in bpy.data.objects:
        if o not in before and o is not e_ and o.parent is None: o.parent=e_
    e_.scale=(.80,)*3; e_.location=V(420,398,0)-c_*.80
    render('kingdoms',1200,36)
def carbon():
    random.seed(6); scene(640,520,key=1.6,fill=.5,rim=.8,persp=13,world='#d6e8f7',ws=.8,keypos=(-.7,1.3,.8))
    soil=mat('#6f4a2d',.95,bump=1,bs=6,col2='#46301d',cs=2,detail=12); grass=mat('#5f9438',.9,bump=1,bs=22,col2='#47782a',cs=4)
    slab('M-60,352 C160,332 420,368 700,342 L700,420 L-60,420 Z',soil,-500,0,2); slab('M-60,350 C160,330 420,366 700,340 L700,347 C420,373 160,337 -60,357 Z',grass,-900,1,1)
    box(-60,404,760,140,mat('#5b3b24',.95,bump=1,bs=5,col2='#38251a',cs=1.6,detail=12),-300,-1,0); box(-60,500,760,60,mat('#3b3634',.8,bump=1,bs=4,col2='#1c1a1a',cs=1.4,detail=12),-300,0,0)
    top=lambda x:float(np.interp(x,[-60,0,100,200,300,400,500,600,700],[350,347,343,345,350,353,351,346,340]))
    gr=[mat(c,.6,.3,(.4,1,.2)) for c in('#5c9a30','#78b440','#467f26')]
    for _ in range(1500): x=random.uniform(-40,680); z=random.uniform(-60,2); h=random.uniform(6,15); y=top(x); l=random.uniform(-5,5); tube([(x,y+2,z),(x+l*.4,y-h*.6,z),(x+l,y-h,z)],1.1,random.choice(gr),r2=.2,bev=1)
    pb=[rock(mat(c,.8,bump=.6,bs=8),i,.3,2) for i,c in enumerate(('#9b8c7a','#7a6c5e'))]
    for _ in range(70): put(random.choice(pb),random.uniform(0,640),random.uniform(365,515),0,random.uniform(2,7))
    # tree: trunk, branches, leaf clusters
    bk=mat('#6a4a30',.9,bump=1,bs=12,col2='#4b3321',cs=6); tube([(96,352,-14),(94,310,-14),(97,270,-14),(95,232,-14)],lambda t:13-6*t+(5*max(0,.12-t)/.12),bk,bev=14)
    for a,l in((-2.4,46),(-.7,48),(-1.9,40),(-1.2,42)): tube([(96,262,-14),(96+l*.5*math.cos(a),262+l*.6*math.sin(a),-10),(96+l*math.cos(a),262+l*math.sin(a),-8)],5.5,bk,r2=2,bev=8)
    lm=[mat(c,.5,.4,(.4,1,.2),coat=.15) for c in('#4f9a34','#67b045','#3b7d28','#86c257')]; L=[inflate([(-900+9*t-4.5,0+3.2*math.sin(math.pi*t)) for t in np.linspace(0,1,8)]+[(-900+9*t-4.5,-3.2*math.sin(math.pi*t)) for t in np.linspace(1,0,8)],m,.9,0,3) for m in lm]
    for o in L: 
        me=o.data; me.transform(__import__('mathutils').Matrix.Translation((9,0,0))); o.location=(-60,0,0)
    dk=mat('#2f6420',.9,.3); cl=[(95,196,-14,44),(58,222,-10,32),(132,222,-10,33),(76,174,-16,28),(118,178,-14,30)]
    for x,y,z,r in cl:
        ball(x,y,z,r*.86,dk,sub=3)
        for _ in range(int(r*21)): 
            v=np.random.default_rng(_+int(x*9)).normal(size=3); v/=np.linalg.norm(v); v[2]=abs(v[2]) if random.random()<.75 else v[2]; k=r*random.uniform(.86,1.07); q=bpy.data.objects.new('l',random.choice(L).data); q.location=V(x+v[0]*k,y+v[1]*k,z+v[2]*k); q.scale=(random.uniform(.7,1.15),)*3; q.rotation_euler=tuple(random.uniform(-1.2,1.2) for _ in range(2))+(random.random()*6,); g.s.collection.objects.link(q)
    # cow
    w=mat('#f1ece4',.7,.2,bump=.5,bs=14,sheen=.4); bl=mat('#221f20',.6,.1,bump=.5,bs=14,sheen=.4); pk=mat('#e3a79a',.45,.5,coat=.2)
    body='M250,294 C254,280 280,276 304,279 C326,276 344,274 352,284 C360,300 356,320 342,328 C318,338 280,338 262,330 C248,324 246,308 250,294 Z'; o=inflate(body,None,27,2,1.4); m=mat('#ffffff',.7,.2,bump=.5,bs=14,sheen=.4); o.data.materials.append(m); n=len(o.data.vertices); co=np.empty(n*3); o.data.vertices.foreach_get('co',co); co=co.reshape(-1,3); X=co[:,0]*S; Y=-co[:,1]*S; nn=noise2((520,640),17,12,2); k=nn[np.clip(Y.astype(int),0,519),np.clip(X.astype(int),0,639)]>.25; vcol(o,np.where(k[:,None],lc('#1f1c1d'),lc('#f3eee6')),m)
    for x,z,mm in((264,-10,w),(338,-10,bl),(260,18,w),(334,18,w)): tube([(x,318,z),(x+1,334,z),(x-1,346,z),(x,356,z)],lambda t:8.5-4.5*t if t<.5 else 5.6,mm,bev=12); tube([(x,353,z),(x+1,359,z)],6.4,bl,bev=10)
    ball(292,333,8,9,pk,1.2,.8,1); tube([(346,292,8),(362,280,12)],15,w,r2=11,bev=14); inflate('M352,268 C360,262 372,264 378,274 C386,288 392,296 390,302 C384,308 374,304 366,294 C356,286 348,278 352,268 Z',bl,11,14,1.8); ball(386,299,16,8.4,pk,1.05,.85,1); ball(367,274,24,2.4,mat('#0c0a0a',.05,coat=1)); inflate('M354,268 C344,262 336,264 332,270 C340,276 348,276 356,272 Z',bl,3,16,2.2); [tube([(360+d,264,14+d),(358+d,257,14+d),(361+d,252,14+d)],2.4,mat('#e8dcc2',.4,coat=.4),r2=.8) for d in(0,6)]; tube([(250,292,2),(243,304,2),(243,326,3)],2.2,w); ball(243,330,3,4.4,bl,.8,1.5,.8)
    # factory
    bw=mat('#a2583f',.85,bump=.8,bs=26,col2='#8a4731',cs=8); cc=mat('#b9b4aa',.8,bump=.4,bs=16); gl=mat('#ffe08a',.2,emit=.5,coat=.6); rf=mat('#59616c',.5,metal=.4)
    box(498,262,100,92,bw,-70,20,1); box(494,256,108,9,cc,-74,25,1.5)
    for x in(508,540): box(x,284,22,26,cc,18,23,1); box(x+3,287,16,20,gl,20,24,.5); box(x+10.2,287,1.6,20,rf,23,25,0); box(x+3,296,16,1.6,rf,23,25,0)
    box(572,300,20,54,rf,18,23,1); lathe([(16,258),(14.5,220),(12,170),(13.4,170),(13.4,164),(10,164)],575,bw,-24); [lathe([(12.5+.25*(y-170)/8+.6,y),(12.5+.25*(y-170)/8+.6,y+7)],575,cc,-24) for y in(178,206)]
    im=arr(render(px=1200,spp=30,raw=True)); H,W=im.shape[:2]; y,x=np.mgrid[0:H,0:W]; y=y/H*520; x=x/W*640; sky=lin(hx('#79b4e4'),hx('#e6f1f8'),np.clip(y/350,0,1)); c=np.clip(noise2((H,W),60,21,6)-.6,0,1)[...,None]*.55*np.clip(1-(y-60)/240,0,1)[...,None]; sky=sky*(1-c)+c
    sm=np.zeros((H,W)); 
    for i in range(26): t=i/25; sm+=np.exp(-(((x-(577+58*t**1.2+7*math.sin(i*1.7)))**2+(y-(160-92*t+5*math.sin(i*2.9)))**2)/(6+26*t)**2))*(.75*(1-t)**.6+.05)
    sm=np.clip(sm*(1+.25*noise2((H,W),14,3,5)),0,1)[...,None]*.82; sky=sky*(1-sm)+hx('#8b8f96')*sm; a=im[...,3:]; save(img(sky*(1-a)+im[...,:3]*a),'carbon',78)
if __name__=='__main__':
    for a in sys.argv[1:]:
        try: eval(a)
        except Exception: import traceback; traceback.print_exc()
