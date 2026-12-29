from kit import *
import sys, json
from s1 import arr,img,lin,hx
def heart():
    random.seed(1); scene(860,930,key=1.3,fill=.7,rim=1.1)
    wet=dict(rough=.3,sss=.35,coat=.6,bump=.25,bs=9)
    W_='M196,352 C150,410 146,520 178,592 C206,700 330,812 470,866 C520,890 572,894 606,866 C680,800 716,690 706,580 C704,500 712,430 676,376 C640,330 560,326 520,352 C480,378 440,400 400,420 C370,400 350,370 330,350 C290,326 232,326 196,352 Z'
    RA='M214,372 C180,430 176,520 210,574 L332,502 C344,450 338,400 318,372 C286,350 246,350 214,372 Z'; RV='M222,592 C246,684 332,782 470,824 C490,829 493,812 484,794 C450,722 430,640 424,560 L420,500 L346,500 L338,516 Z'
    LA='M526,480 C504,440 510,384 550,367 C602,350 656,374 662,420 C664,456 652,482 636,494 Z'; LV='M447,506 C450,604 482,744 558,832 C606,800 652,700 650,600 C649,560 644,526 634,508 L532,498 L511,496 Z'
    red,blu,wall,out=lc('#b32a30'),lc('#3d5ea8'),lc('#e58f86'),lc('#b8433f')
    n1=noise2((500,460),9,3,4)
    def rip(X,Y): return 3.2*nd.map_coordinates(noise2((950,900),7,8,2),[np.clip(Y,0,949),np.clip(X,0,899)],order=1)
    def col(X,Y,Z,face,inh):
        sep=np.interp(Y,[340,420,500,600,700,800,860],[430,430,435,440,462,500,520]); c=np.where((X<sep)[:,None],blu,red); c=np.where(inh[:,None]&~face[:,None],c,np.where(face[:,None],wall,out)); return c
    m=mat('#ffffff',**wet); carve(W_,m,130,0,.6,30,[(RA,62),(RV,74),(LA,60),(LV,72)],col,ripple=rip,disp=lambda X,Y:3*noise2(X.shape,12,6,3))
    # smooth pale lining around each chamber, as in a real cut heart
    lin_=mat('#f6d6cd',.3,.4,coat=.6)
    for p in(RA,RV,LA,LV): tube(p,3.2,lin_,31,cyc=True,bev=4)
    A=mat('#c22a2a',**wet); B=mat('#3a6fc4',**wet); Ar=mat('#d4473f',**wet); Bo=mat('#0f2147',.5); Ro=mat('#4a0a0c',.5); fat=mat('#efc36a',.35,.5,coat=.5,bump=.6,bs=14)
    def vessel(p,r,m,z,dk,end=0,z2=None,hollow=True):
        P=pts(p,90)[0]; t=np.linspace(0,1,len(P)); Z=z+(t*(z2-z) if z2 is not None else 0*t); Q=np.c_[P,Z]; tube(Q,r,m,caps=True,bev=16)
        e=Q[end]; k=Q[min(3,len(Q)-1) if end==0 else 0]; v=(e-k)/np.linalg.norm(e-k); 
        # rim ring and dark bore at the cut end
        tube(np.array([e-v*2,e+v*3]),r*1.0,m,bev=16); tube(np.array([e+v*1,e+v*3.6]),r*.76,dk,bev=16)
    vessel('M206,900 L206,560',29,B,-40,Bo); vessel('M128,262 C260,272 430,280 530,306',23,B,-70,Bo); vessel('M96,356 L260,372',15,Ar,0,Ro); vessel('M92,424 L240,420',15,Ar,0,Ro); vessel('M772,372 L620,398',16,Ar,0,Ro); vessel('M776,444 L630,436',16,Ar,0,Ro)
    tube('M560,170 C606,200 612,270 606,360',30,A,-60)
    vessel('M388,52 C396,84 404,110 410,152',13,A,-8,Ro); vessel('M464,36 C462,70 462,96 462,132',12,A,-8,Ro); vessel('M540,54 C530,82 522,104 514,140',12,A,-8,Ro)
    vessel('M266,72 C262,180 262,280 266,386',33,B,0,Bo)
    P=pts('M479,500 C470,430 392,396 386,292 C380,176 458,124 530,152 C584,174 606,214 608,276',120)[0]; t=np.linspace(0,1,len(P)); tube(np.c_[P,12-60*t**2],34,A,bev=16)
    vessel('M706,236 C622,258 556,270 500,312 C430,366 386,430 383,502',36,B,30,Bo,0,34)
    # valves, tendons, papillary muscles
    vl=mat('#f8e6c8',.35,.5,coat=.6); pm=mat('#b9504c',**wet)
    for p,z in(('M210,574 C224,590 240,604 266,612 C264,592 250,572 232,560 Z',26),('M332,502 C334,532 328,562 312,590 C298,572 296,546 308,518 Z',26),('M534,494 C536,522 546,548 564,564 C574,546 570,516 560,496 Z',26),('M634,504 C634,528 624,552 604,566 C594,548 596,520 606,498 Z',26),
        ('M349,500 C352,474 378,474 383,496 C372,506 358,508 349,500 Z',68),('M417,500 C414,474 388,474 383,496 C394,506 408,508 417,500 Z',68),('M448,500 C451,474 474,474 479,496 C470,506 457,508 448,500 Z',48),('M510,498 C507,474 484,474 479,496 C488,506 501,506 510,498 Z',48)): inflate(p,vl,8,z,1.6)
    for p in('M256,604 Q278,647 292,690','M268,610 Q286,649 296,688','M306,588 Q307,637 300,686','M318,582 Q316,636 306,690','M556,558 Q555,609 546,660','M566,562 Q562,610 550,658','M600,562 Q612,611 616,660','M608,556 Q618,609 620,662'): tube(p,1.7,vl,24,bev=3)
    for p in('M282,726 C282,700 290,684 300,682 C311,684 318,704 324,752 C306,748 292,738 282,726 Z','M528,744 C532,690 538,658 548,654 C558,660 562,700 566,770 C550,764 538,756 528,744 Z','M606,752 C604,700 608,664 618,656 C630,664 634,690 632,700 C626,722 618,738 606,752 Z'): inflate(p,pm,15,10,1.2)
    render('heart',1250,56)

def flower():
    random.seed(2); scene(640,640,key=1.25,fill=.8,rim=1.3)
    def petal(d,z,axis,c0,c1,depth=7,bend=60,seed=0):
        m=mat('#ffffff',.42,.5,(1,.4,.5),coat=.15,bump=.18,bs=7); o=inflate(d,m,depth,z,1.1); n=len(o.data.vertices); co=np.empty(n*3); o.data.vertices.foreach_get('co',co); co=co.reshape(-1,3); X=co[:,0]*S; Y=-co[:,1]*S
        a,b=np.array(axis[0],float),np.array(axis[1],float); v=b-a; L=np.linalg.norm(v); v/=L; t=((X-a[0])*v[0]+(Y-a[1])*v[1])/L; s=((X-a[0])*-v[1]+(Y-a[1])*v[0]); wd=np.maximum(20,75*np.sin(np.pi*np.clip(t,.05,.95))); u=s/wd
        co[:,2]+=(bend*np.clip(t,0,1)**1.6+ -26*(1-u**2)*np.sin(np.pi*np.clip(t,0,1)) +3*np.sin(t*9+seed)*u*2)/S
        vein=abs(np.sin(u*9+np.sin(t*4)*.2))**6; co[:,2]-=.9*(1-vein)/S*0; o.data.vertices.foreach_set('co',co.ravel()); o.data.update(); fixn(o)
        k=np.clip(t,0,1)[:,None]; c=lc(c0)*(1-k)+lc(c1)*k; c=c*(1-.28*(1-abs(np.sin(u*11))**.35)[:,None]); vcol(o,c,m)
    petal('M282,470 C190,420 190,220 262,90 C320,170 330,340 306,470 Z',-70,((296,470),(262,90)),'#f2a3c6','#b3216c',6,-40,1); petal('M358,470 C450,420 450,220 378,90 C320,170 310,340 334,470 Z',-70,((344,470),(378,90)),'#f2a3c6','#b3216c',6,-40,2)
    petal('M300,480 C160,440 60,300 90,110 C190,150 290,290 312,470 Z',-10,((308,474),(92,112)),'#f8b9d3','#cf2f82',6,50,3); petal('M340,480 C480,440 580,300 550,110 C450,150 350,290 328,470 Z',-10,((332,474),(548,112)),'#f8b9d3','#cf2f82',6,50,4)
    gr=dict(rough=.45,sss=.4,sssr=(.4,1,.2),coat=.2,bump=.3,bs=9)
    for d,e in(('M320,500 C240,520 170,500 130,420 C200,430 280,450 320,500 Z',(130,420)),('M320,500 C400,520 470,500 510,420 C440,430 360,450 320,500 Z',(510,420))): petal(d,10,((320,500),e),'#7dbb4a','#3f8a30',7,40)
    st=mat('#69a83e',col2='#4f8d32',**gr); pal=mat('#b9d98a',col2='#a3cc70',**gr); tube('M320,640 L320,500',15,st,0,bev=12)
    fl=mat('#efe39a',.4,.5,coat=.3); an=mat('#e59a1f',.6,.3,bump=1,bs=22,col2='#c97712'); po=mat('#ffd23c',.6,.3,bump=.8,bs=30)
    for sgn in(-1,1):
        X=lambda x:320+sgn*(x-320); P=np.array([(X(x),y) for x,y in pts('M350,470 C380,400 404,320 414,220',60)[0]]); tube(P,4.6,fl,26,bev=8)
        for k,(zz,l) in enumerate(((-40,.86),(-52,.7))): q=np.array([(X(x-26-22*k),y+30+30*k) for x,y in pts('M350,440 C376,380 394,320 402,230',40)[0]]); tube(q,3.8,fl,zz,bev=6); [ball(q[-1][0]+i*8,q[-1][1]-8,zz,11,an,.9,2.1,.9,sgn*10) for i in(-1,1)]
        for i in(-1,1):
            b=ball(X(418)+i*9,200,28,13,an,.92,2.2,.95,sgn*14)
            for _ in range(46): a=random.uniform(0,6.28); r=random.uniform(0,1); ball(X(418)+i*9+12*r*math.cos(a)-sgn*(-1)*0,200+28*r*math.sin(a),28+13*math.sqrt(max(0,1-r*r)),1.7,po,sub=1)
    # carpel, sliced to show the ovule
    ov='M300,392 C262,402 262,500 292,512 L348,512 C378,500 378,402 340,392 C334,360 332,250 334,150 L306,150 C308,250 306,360 300,392 Z'
    cm=mat('#ffffff',**gr); carve(ov,cm,48,10,1.1,18,[('M320,414 C284,414 282,494 320,496 C358,494 356,414 320,414 Z',34)],lambda X,Y,Z,f,i:np.where((i&~f)[:,None],lc('#e9f2c4'),np.where(f[:,None],lc('#cfe6a0'),lc('#8fc257'))))
    ow=mat('#fbf3dc',.35,.6,coat=.5); eg=mat('#d8463c',.3,.5,coat=.7); inflate('M320,426 C296,428 294,482 320,484 C346,482 344,428 320,426 Z',ow,18,4,1.6); ball(308,454,22,7.5,eg)
    ball(320,454,8,1,ow)
    sg=mat('#7fb84a',**gr); inflate('M270,138 C276,118 304,112 320,118 C336,112 364,118 370,138 C360,154 334,152 320,154 C306,152 280,154 270,138 Z',sg,24,10,1.2,disp=lambda X,Y:2*noise2(X.shape,3,2,2))
    for _ in range(70): a=random.uniform(-1,1); ball(320+46*a,122+10*a*a+random.uniform(-5,14),10+random.uniform(6,22),random.uniform(2.6,4.4),po,sub=2)
    ne=mat('#f0b21e',.15,.4,coat=1); ball(372,494,22,9,ne); ball(268,494,22,9,ne)
    render('flower',1100,56)

def villus():
    random.seed(3); scene(640,600,key=1.3,fill=.8,rim=.9)
    core='M172,640 L172,236 C172,34 468,34 468,236 L468,640 Z'; inflate(core,mat('#f2b7a4',.5,.6,coat=.2,bump=.5,bs=6,col2='#e89f8e',cs=2),60,-90,.6,flat=60)
    cell=[mat(c,.4,.6,(1,.45,.35),coat=.35,bump=.35,bs=11) for c in('#efa58f','#e99a84','#f3b09b')]; nu=mat('#6b4bb0',.35,.4,coat=.5,bump=.5,bs=16,col2='#52358f'); mv=mat('#f7c9b8',.45,.6); gob=mat('#58c79a',.2,.4,(.6,1,.8),coat=.8,trans=.25)
    # walk round the outline, one column of cells after another
    P=[]; 
    for y in np.arange(592,236,-33): P.append((150,y,180))
    for a in np.linspace(180,0,17)[0:]: P.append((320-170*math.cos(math.radians(a))*-1*-1 if 0 else 320+170*math.cos(math.radians(a)),228-168*math.sin(math.radians(a)),a))
    for y in np.arange(262,600,33): P.append((490,y,0))
    for zl in(0,-34):
        for i,(x,y,a) in enumerate(P):
            c,s_=math.cos(math.radians(a)),-math.sin(math.radians(a)); g_=(abs(y-434)<17 and a==0) or i in(4,9,17,23)
            u=np.array([c,s_]); v=np.array([-s_,c]); o=np.array([x,y]); 
            def W(p,q): return o+u*p+v*q
            q=[W(8,-15),W(8,15),W(-42,13),W(-42,-13)]; d='M'+' L'.join('%f,%f'%tuple(k) for k in q)+' Z'; inflate(d,random.choice(cell),15,zl,1,flat=11)
            if zl==0:
                e=W(-26,0); ball(e[0],e[1],9,9,nu,.85,1.15,.9,-a)
                if g_: e=W(-3,0); ball(e[0],e[1],8,13,gob,1.25,.8,.95,-a)
            for q_ in np.linspace(-12.5,12.5,6):
                for zz in(zl-7,zl+6): e=W(6,q_); f=W(20,q_+random.uniform(-1,1)); tube([(e[0],e[1],zz),(f[0],f[1],zz)],1.75,mv,bev=2)
    R=mat('#d42d2d',.25,.4,coat=.7,bump=.1,bs=8); B=mat('#3568c4',.25,.4,coat=.7,bump=.1,bs=8); R2=mat('#c04a70',.25,.4,coat=.7); Y=mat('#f2c230',.28,.5,coat=.7,bump=.2,bs=6)
    tube('M240,640 L240,260 C240,176 400,176 402,262 L402,420',8,R,-6,bev=10); tube('M402,410 L402,640',8,B,-6,bev=10)
    for y in(286,340,392,448,500): 
        w=random.uniform(-14,14); tube([(240+162*t,y+w*math.sin(t*6.28)+16*math.sin(t*3.14),-6+ (34 if 1 else 0)*math.sin(t*3.14)) for t in np.linspace(0,1,24)],4.6,R if y<400 else R2,bev=8)
        tube([(240+162*t,y+24-w*math.sin(t*6.28),-6-34*math.sin(t*3.14)) for t in np.linspace(0,1,24)],4.2,R if y<400 else R2,bev=6)
    tube([(322+3*math.sin(t*9),640-400*t,-6) for t in np.linspace(0,1,120)],lambda t:(15+1.2*math.sin(t*40))*(1 if t<.96 else math.sqrt(max(.01,1-((t-.96)/.04)**2))),Y,bev=14)
    render('villus',1050,56)

def cap(x,y,w,h):
    r=h/2; return f'M{x+r},{y} L{x+w-r},{y} A{r},{r} 0 0 1 {x+w-r},{y+h} L{x+r},{y+h} A{r},{r} 0 0 1 {x+r},{y} Z'
def bacterium():
    random.seed(4); scene(640,440,key=1.3,fill=.8,rim=1.2)
    w=dict(rough=.35,sss=.5,coat=.4); 
    carve(cap(40,132,360,216),mat('#7fd3c0',bump=.5,bs=10,sssr=(.3,1,.8),**w),100,0,.9,12,[(cap(53,140,334,200),88)]); carve(cap(52,139,336,202),mat('#6cb54a',bump=.6,bs=16,sssr=(.4,1,.2),**w),92,0,.9,16,[(cap(65,147,310,186),82)]); carve(cap(64,146,312,188),mat('#d98a4e',bump=.3,bs=18,**w),86,0,.9,20,[(cap(71,152,298,176),78)],lambda X,Y,Z,f,i:np.where((i&~f)[:,None],lc('#f6e3bd'),lc('#c26a32')))
    pil=mat('#b98a63',.5,.4)
    for i in range(46):
        a=random.uniform(0,6.283); cx=292 if math.cos(a)>0 else 148; b=a; X=cx+106*math.cos(b); Y=240+106*math.sin(b)
        if i%2: X=random.uniform(150,290); Y=240+random.choice((-1,1))*107; b=math.copysign(math.pi/2,Y-240)
        l=random.uniform(16,30); z=random.uniform(-50,6); j=random.uniform(-.3,.3); tube([(X,Y,z),(X+l*.5*math.cos(b),Y+l*.5*math.sin(b),z),(X+l*math.cos(b+j),Y+l*math.sin(b+j),z)],1.3,pil,bev=2)
    P=pts('M392,246 C440,230 440,290 480,280 C510,270 500,330 534,342',160)[0]; tube(np.c_[P,np.sin(np.linspace(0,14,len(P)))*7-10],4.2,mat('#a8683a',.4,.4,coat=.4),bev=8)
    dn=mat('#8a63d8',.3,.4,coat=.7); base=pts('M150,240 C130,200 190,190 200,220 C210,250 240,180 260,210 C290,240 230,270 260,280 C220,300 210,260 180,280 C150,290 170,250 150,240 Z',90)[0]
    for q in range(3):
        t=np.linspace(0,2*np.pi,len(base)); r=np.random.default_rng(q); b=base+np.c_[sum(r.normal()*3.4*np.sin(k*t+r.random()*6) for k in range(2,9)),sum(r.normal()*3.4*np.cos(k*t+r.random()*6) for k in range(2,9))]*(q>0); tube(np.c_[b,-14+10*np.sin(t*5+q*2)-12*q],3.2,dn,cyc=True,bev=6)
    tube([(312+18*math.cos(t),222+18*math.sin(t),-6+4*math.sin(t*2)) for t in np.linspace(0,2*np.pi,48)],3.6,mat('#e0529a',.3,.4,coat=.7),cyc=True,bev=8)
    rb=mat('#3a4a5c',.4,.2,coat=.5,bump=.8,bs=20)
    for x,y in((110,210),(126,284),(310,280),(280,176),(330,262),(140,190),(200,304)): ball(x,y,4,6.4,rb,sub=3); ball(x+4,y-4,7,4,rb,sub=3)
    for _ in range(60): 
        a=random.uniform(0,6.28); r=random.random()**.5; ball(220+136*r*math.cos(a),240+76*r*math.sin(a),-40-20*(1-r),random.uniform(3,5),rb,sub=2)
    # virus
    cx,cy=520,140; C=f'M{cx-64},{cy} A64,64 0 0 1 {cx+64},{cy} A64,64 0 0 1 {cx-64},{cy} Z'; hexg=lambda r:'M'+' L'.join(f'{cx+r*math.cos(math.radians(60*i-90)):.2f},{cy+r*math.sin(math.radians(60*i-90)):.2f}' for i in range(6))+' Z'
    carve(C,mat('#e58a3a',bump=.7,bs=16,**w),64,0,1.1,8,[(C.replace('64','55').replace(str(cx-64),str(cx-55)).replace(str(cx+64),str(cx+55)) if 0 else f'M{cx-55},{cy} A55,55 0 0 1 {cx+55},{cy} A55,55 0 0 1 {cx-55},{cy} Z',54)],lambda X,Y,Z,f,i:np.where((i&~f)[:,None],lc('#f7c894'),lc('#d9742a')))
    carve(hexg(43),mat('#5f93d8',bump=.25,bs=14,**w),40,0,1.1,14,[(hexg(35),32)],lambda X,Y,Z,f,i:np.where((i&~f)[:,None],lc('#cfe0f7'),lc('#4d86d6')))
    for k,y0 in enumerate((-12,2,15)): tube([(cx-22+44*t,cy+y0+6*math.sin(t*10+k),4+5*math.cos(t*10+k)) for t in np.linspace(0,1,40)],3,dn,bev=6)
    sp=mat('#d23b34',.3,.4,coat=.6)
    for z in(0,-30,-50):
        n=16 if z==0 else 13; R0=math.sqrt(64*64-z*z)
        for i in range(n): a=6.283*(i+(z!=0)*.5)/n; c,s_=math.cos(a),math.sin(a); k=1.33; tube([(cx+R0*.97*c,cy+R0*.97*s_,z),(cx+R0*k*.98*c,cy+R0*k*.98*s_,z*k)],2.3,sp,bev=4); [ball(cx+R0*k*c+3.6*math.cos(q),cy+R0*k*s_+3.6*math.sin(q),z*k,4.6,sp,sub=3) for q in(a+1.57,a-1.57,a)]
    render('bacterium',1200,56)

def earth():
    random.seed(5); scene(640,620,key=2.0,fill=.35,rim=1.2,ws=.35,keypos=(-1,.55,.8))
    R=282; cx,cy=320,310; T=np.zeros((900,1800),bool)
    for r in json.load(open('/tmp/bl/land.json')):
        r=np.array(r); T^=skd.polygon2mask(T.shape,np.c_[(90-r[:,1])*5,(r[:,0]+180)*5])
    n=noise2(T.shape,30,1,6); n2=noise2(T.shape,14,2,5); lat=(90-np.arange(900)/5)[:,None]*np.ones((1,1800)); al=abs(lat)
    des=np.exp(-((al-23)/9)**2)+.25*n2; sn=np.clip((al-58+5*n2)/12,0,1); L=lc('#2f6b2a')*(1-np.clip(des,0,1))[...,None]+lc('#c9a366')*np.clip(des,0,1)[...,None]; L=L*(1+.18*n2)[...,None]; L=L*(1-sn[...,None])+lc('#f4f7fa')*sn[...,None]
    sd=nd.distance_transform_edt(~T); O=lc('#0b2f6b')+(lc('#2f8fc4')-lc('#0b2f6b'))*np.exp(-sd/7)[...,None]; ice=np.clip((lat-76+3*n2)/4,0,1); O=O*(1-ice[...,None])+lc('#eef4f8')*ice[...,None]
    M=np.where(T[...,None],L,O); cl=np.clip(noise2(T.shape,24,9,6)*.55+.5*np.exp(-(lat/9)**2)+.45*np.exp(-((al-52)/12)**2)-.55,0,1)[...,None]*.9; M=np.clip(M*(1-cl)+cl*.95,0,1)
    lon0,lat0=-28,18
    # polar mesh about the viewing axis; the slice runs from 12 o'clock to 150 degrees clockwise
    A0,A1=math.radians(150),math.radians(360); na,nr=620,300; a=np.linspace(A0,A1,na); q=np.sin(np.linspace(0,math.pi/2,nr)); rr=q*R
    X=np.outer(rr,np.sin(a)); Yv=np.outer(rr,np.cos(a)); Z=np.sqrt(np.maximum(0,R*R-X*X-Yv*Yv)); 
    p=np.stack([X,Yv,Z],-1)/R; t=math.radians(lat0); y=p[...,1]*math.cos(t)+p[...,2]*math.sin(t); z=-p[...,1]*math.sin(t)+p[...,2]*math.cos(t); la=np.degrees(np.arcsin(np.clip(y,-1,1))); lo=(np.degrees(np.arctan2(p[...,0],z))+lon0+180)%360
    c=np.stack([nd.map_coordinates(M[...,k],[np.clip((90-la)*5,0,899),np.clip(lo*5,0,1799)],order=1) for k in range(3)],-1).reshape(-1,3)
    v=[((cx+x_)/S,-(cy-y_)/S,z_/S) for x_,y_,z_ in zip(X.ravel(),Yv.ravel(),Z.ravel())]; f=[(i*na+j,i*na+j+1,(i+1)*na+j+1,(i+1)*na+j) for i in range(nr-1) for j in range(na-1)]
    m=mat('#ffffff',.45,coat=.25); o=obj(v,f,m); vcol(o,c,m); fixn(o)
    nn=noise2((640,640),16,4,5); nf=noise2((640,640),6,7,4)
    def lay(r,x,y): 
        k=nn[np.clip(y.astype(int),0,639),np.clip(x.astype(int),0,639)]; k2=nf[np.clip(y.astype(int),0,639),np.clip(x.astype(int),0,639)]
        c=np.where((r<72)[:,None],lc('#fff0a8'),np.where((r<150)[:,None],lc('#ff9a2a')*(1+.22*k)[:,None],np.where((r<268)[:,None],lc('#c23a1a')*(1+.25*k)[:,None],lc('#6b4a2e')*(1+.2*k2)[:,None]))); return np.clip(c,0,1)
    mi=mat('#ffffff',.6,bump=.5,bs=7,coat=.1); nt=mi.node_tree; 
    # the flat faces of the slice: the back wall facing us and the two sides
    a2=np.linspace(0,A0,300); r2=np.linspace(0,R,284); X=np.outer(r2,np.sin(a2)); Yv=np.outer(r2,np.cos(a2)); xx=cx+X.ravel(); yy=cy-Yv.ravel(); rad=np.hypot(X,Yv).ravel(); zz=nn[np.clip(yy.astype(int),0,639),np.clip(xx.astype(int),0,639)]*(1.2+1.5*(rad<268))+np.where(rad<72,9,np.where(rad<150,4,0)); o=obj(np.c_[xx/S,-yy/S,zz/S],[(i*300+j,i*300+j+1,(i+1)*300+j+1,(i+1)*300+j) for i in range(283) for j in range(299)],mi); vcol(o,lay(rad,xx,yy),mi); fixn(o)
    e=nt.nodes['Principled BSDF']; nt.links.new(nt.nodes['VC'].outputs[0],e.inputs['Emission Color']); e.inputs['Emission Strength'].default_value=.55
    ims=arr(render(px=1150,spp=48,raw=True)); H,Wd=ims.shape[:2]; y,x=np.mgrid[0:H,0:Wd]; d=np.hypot(x/Wd*640-cx,y/H*620-cy)-R; al_=np.exp(-np.clip(d,0,99)/8)*.28*(d>-1.5); a=ims[...,3]; oa=a+(1-a)*al_; rgb=(ims[...,:3]*a[...,None]+hx('#6fb6f0')*((1-a)*al_)[...,None])/np.maximum(oa,1e-4)[...,None]; save(img(np.dstack([rgb,oa])),'earth',80)

def glass(col='#ffffff',**k): 
    g.s.cycles.film_transparent_glass=True; g.s.cycles.film_transparent_roughness=0; return mat(col,.02,trans=1,ior=k.get('ior',1.45),coat=0)
def reflux():
    random.seed(6); scene(640,640,key=1.3,fill=.9,rim=1.4,ws=.9,world='#eef4fb')
    G=glass(); th=mat('#7cc0ec',.08,alpha=.28,coat=.5); liq=mat('#f0a044',.05,trans=.55,ior=1.36,sss=.3); st=mat('#c9ced6',.22,metal=1); dk=mat('#2b323c',.35,metal=.7,coat=.3); clo=mat('#8b929c',.85,bump=1,bs=30,sheen=.4)
    G2=mat('#cfe0ec',.05,alpha=.3,coat=1); lathe([(18,56),(18,308),(20,316),(18,322)],320,G2); lathe(smoothprof([(17,96),(36,102),(44,114),(44,190),(44,268),(36,279),(17,284)],8),320,G,solid=2.5); lathe(smoothprof([(20.6,100),(35,106),(41,116),(41,190),(41,266),(35,275),(20.6,280)],8),320,th)
    lathe(smoothprof([(20,308),(20,340),(20,376),(34,384),(62,402),(80,440),(82,466),(70,506),(42,526),(0,532)],10),320,G,solid=-3)
    lathe(np.r_[[(0,452)],smoothprof([(77,452),(78.5,466),(67,504),(40,522),(0,528)],10)],320,liq)
    bub=mat('#fff6e6',.05,trans=.7,ior=1.1)
    for _ in range(60): a=random.uniform(0,6.28); r=random.uniform(0,58); ball(320+r*math.cos(a),random.uniform(458,512)-abs(r)*.12,r*math.sin(a)*.8+10,random.uniform(1.6,5),bub,sub=2)
    for x,y in((314,160),(326,196),(313,226),(327,258),(312,292),(326,338),(316,362)): inflate(f'M{x},{y} q-6,10 0,14 q6,-4 0,-14',liq,3.4,10,3)
    rub=mat('#5d7fb8',.4,coat=.3,sss=.2); tube('M360,250 L392,250',6,G,0); tube('M280,128 L248,128',6,G,0); tube('M384,250 L436,250',8,rub,0,bev=10); tube('M256,128 L204,128',8,rub,0,bev=10); tube('M434,250 L438,250',5.5,th,0); tube('M206,128 L202,128',5.5,th,0)
    lathe(smoothprof([(0,548),(48,540),(84,512),(96,496),(100,490),(124,490),(127,496),(127,584),(120,592),(0,592)],8),320,clo,n=128); lathe([(127.6,540),(128.4,542),(128.4,552),(127.6,554)],320,dk)
    ball(400,572,100,7,mat('#ff4a3d',.2,emit=3,coat=1)); ball(240,572,103,11,dk,sz=.5); ball(240,572,107,7,st,sz=.5)
    tube('M560,616 L560,40',6,st,-30,bev=12); box(470,608,150,16,dk,-90,60,4); tube([(560,340,-30),(420,340,-20),(356,340,0)],4.5,st,bev=10); box(546,326,28,28,dk,-46,-10,4)
    for s_ in(1,-1): tube([(362,340,0),(346,340,20*s_),(322,340,25*s_),(302,340,14*s_)],4,dk,bev=8)
    render('reflux',1150,80)

def electrolysis():
    random.seed(7); scene(640,500,key=1.3,fill=.9,rim=1.3,ws=.9,world='#eef4fb')
    G=glass(); lathe(smoothprof([(202,166),(196,176),(196,300),(196,440),(186,468),(160,478),(0,480)],8),320,G,solid=-5,n=160)
    lathe(np.r_[[(0,231)],smoothprof([(190,230),(190,320),(190,440),(181,464),(158,473),(0,475)],8)],320,mat('#ffae00',.04,alpha=.42,coat=.4),n=160)
    gr=mat('#34383e',.38,metal=.35,bump=.5,bs=20,coat=.2); cu=mat('#d08a4c',.25,metal=1); 
    for x in(215,425): lathe([(0,108),(18,108),(20,111),(20,407),(17,410),(0,410)],x,gr); box(x-11,98,22,20,cu,-14,26,4)
    red=mat('#cf3030',.35,coat=.5); blk=mat('#20242b',.35,coat=.5); tube('M215,100 C215,60 224,50 250,50 L284,50',4.5,red,0,bev=8); tube('M425,100 C425,60 416,50 390,50 L356,50',4.5,blk,0,bev=8)
    br=mat('#c4571b',.05,trans=.35,ior=1.15,coat=.6)
    for i in range(26): y=random.uniform(240,400); ball(186+random.uniform(-16,8),y,random.uniform(14,40),random.uniform(3,6)+ (400-y)*.022,br,sub=3)
    ld=mat('#dfe5ee',.12,metal=1,emit=.12); inflate('M373,452 C376,434 400,430 425,432 C452,430 476,436 478,452 C474,468 450,472 425,471 C398,472 376,468 373,452 Z',ld,22,150,1.2)
    render('electrolysis',1150,72)

def blast():
    random.seed(8); scene(640,620,key=1.0,fill=.4,rim=.9,ws=.4); g.s.view_settings.view_transform='Standard'; g.s.view_settings.look='None'
    brick=mat('#9c4a36',.8,bump=1,bs=9,col2='#6f3224',cs=5); steel=mat('#7b838f',.35,metal=.8,bump=.2,bs=12); dk=mat('#3a4048',.4,metal=.7)
    o_='M250,60 L390,60 L450,330 L450,430 L420,480 L420,560 L220,560 L220,480 L190,430 L190,330 Z'; i_='M268,60 L372,60 L428,332 L428,424 L400,470 L400,540 L240,540 L240,470 L212,424 L212,332 Z'
    carve(o_,brick,95,0,.8,34,[(i_.replace('M268,60 L372,60','M268,52 L372,52'),74)],flat=95); 
    for d,x in(('M186,330 L186,432 L216,482 L216,564',0),('M246,58 L186,330',0),('M454,330 L454,432 L424,482 L424,564',0),('M394,58 L454,330',0)): tube(d,6,steel,22,bev=8)
    def T(y): return np.clip((y-90)/380,0,1)
    ms=[]
    for k in range(7):
        t=k/6; h=[('#3c3a3a',0),('#54403a',.0),('#8a2f12',.10),('#c2380a',.28),('#e84a06',.5),('#ff6a08',.75),('#ff9a1e',1.1)][k]; ms.append(mat(h[0],.8,bump=.8,bs=9,emit=h[1]))
    lime=mat('#d9cba4',.85,bump=.7,bs=9); ore=mat('#8a4326',.85,bump=.8,bs=9); coke=mat('#26272b',.6,bump=1,bs=10)
    base=[rock(m_,i) for i,m_ in enumerate([lime,ore,coke])]; hot=[rock(m_,9+i) for i,m_ in enumerate(ms)]; placed=[]
    for _ in range(9000):
        y=random.uniform(74,476); hw=np.interp(y,[60,332,424,470],[52,108,108,80]); x=random.uniform(320-hw+4,320+hw-4); r=random.uniform(8,13); 
        if any((x-a)**2+(y-b)**2<((r+c)*.72)**2 for a,b,c in placed): continue
        placed.append((x,y,r)); t=T(y); q=random.choice(base) if random.random()>t*1.25-.1 else hot[min(6,int(t*6+random.uniform(0,1.2)))]; put(q,x,y,random.uniform(-14,10),r)
    fire=mat('#ff5a08',.9,emit=.6); box(214,300,212,200,fire,-64,-58,0)
    lava=mat('#ff8a1c',.4,emit=.95,bump=.8,bs=5,col2='#ff6a08',cs=2); slag=mat('#e9b57a',.55,emit=.2,bump=1,bs=7,col2='#b5764a',cs=3); box(240,484,160,24,slag,-70,30,4); box(240,506,160,36,lava,-70,31,4)
    def spout(P,m2): 
        P=np.array(P,float); 
        for dy in(0,): 
            a,b=P; v=b-a; n=np.array([-v[1],v[0]])/np.linalg.norm(v)*(1 if v[0]>0 else -1); q=[a-n*2,b-n*2,b+n*16,a+n*16]; slab('M'+' L'.join('%f,%f'%tuple(k) for k in q)+' Z',steel,-26,30,2); q=[a-n*8,b-n*8,b-n*1,a-n*1]; slab('M'+' L'.join('%f,%f'%tuple(k) for k in q)+' Z',m2,-18,24,2)
    spout([(226,496),(138,514)],slag); spout([(412,524),(530,548)],lava); tube('M137,508 q-6,8 -5,40',6,slag,3); tube('M531,542 q8,10 7,44',7,lava,3)
    tube([(66,432,0),(196,432,0)],12,steel,bev=14); tube([(574,432,0),(444,432,0)],12,steel,bev=14)
    for x in(66,574): tube([(x-2,432,0),(x+2,432,0)],15,dk,bev=14)
    tube([(384,92,0),(486,92,0),(502,88,0),(509,76,0),(510,46,0)],11,steel,bev=14)
    lathe([(82,14),(74,20),(66,40),(66,60)],320,steel,solid=4); 
    for _ in range(60): a=random.uniform(0,6.28); r=random.uniform(0,58); put(random.choice(base),320+r*math.cos(a),random.uniform(12,24),r*math.sin(a),random.uniform(8,12))
    render('blast',1100,56)
if __name__=='__main__':
    for a in sys.argv[1:]:
        try: eval(a)
        except Exception: import traceback; traceback.print_exc()
