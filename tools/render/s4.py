from kit import *
import sys, json
from s1 import arr,img,lin,hx
W0,H0=960,615   # star scenes: 640 x 410
def grid(w=W0,h=H0,s=1.5): y,x=np.mgrid[0:h,0:w]; return x/s,y/s
def stars(w=W0,h=H0,seed=3,n=520,s=1.5):
    r=np.random.default_rng(seed); a=np.zeros((h,w,3)); neb=noise2((h,w),110,seed+1,6); neb2=noise2((h,w),150,seed+2,6)
    a+=np.array([.012,.018,.05])+np.clip(neb*.5+.2,0,2)[...,None]*np.array([.02,.022,.07])+np.clip(neb2*.5,0,2)[...,None]*np.array([.045,.014,.05]); x,y=np.mgrid[0:h,0:w][::-1]
    for _ in range(n):
        cx,cy=r.random()*w,r.random()*h; b=r.random()**5*1.6+.12; c=np.array([[1,.85,.7],[1,1,1],[.72,.84,1]][r.integers(3)]); R=1+b*1.1; x0,x1,y0,y1=int(max(0,cx-14)),int(min(w,cx+14)),int(max(0,cy-14)),int(min(h,cy+14)); d2=(x[y0:y1,x0:x1]-cx)**2+(y[y0:y1,x0:x1]-cy)**2; a[y0:y1,x0:x1]+=(b*(np.exp(-d2/R)+.10*np.exp(-d2/(R*14))*(b>.8)))[...,None]*c
    return a
def tone(a): return 1-np.exp(-a*1.55)
def sphere(cx,cy,R,w=W0,h=H0,s=1.5):
    x,y=grid(w,h,s); X=(x-cx)/R; Y=(y-cy)/R; r2=X*X+Y*Y; Z=np.sqrt(np.clip(1-r2,0,1)); return X,Y,Z,np.sqrt(r2)
def onball(tex,X,Y,Z,spin=0):
    h,w=tex.shape[:2]; la=np.arcsin(np.clip(Y,-1,1))/math.pi+.5; lo=(np.arctan2(X,np.maximum(Z,1e-6))/(2*math.pi)+.5+spin)%1; f=lambda t:nd.map_coordinates(t,[la*(h-1),lo*(w-1)],order=1,mode='wrap'); return f(tex) if tex.ndim==2 else np.stack([f(tex[...,k]) for k in range(3)],-1)
def star(name,R,core,mid,edge,glow,gr=9,contrast=.35,pro=0,rays=0,back=None):
    X,Y,Z,r=sphere(320,205,R); a=stars() if back is None else back
    t=noise2((700,1400),gr,5,5)*.6+noise2((700,1400),gr*5,8,4)*.7; T=onball(t,X,Y,Z); limb=Z**.55; v=np.clip(limb*.62+.08+contrast*.62*T*(.4+.6*Z),0,1.05)[...,None]
    c=np.where(v<.55,lin(hx(edge),hx(mid),np.clip(v[...,0]/.55,0,1)),lin(hx(mid),hx(core),np.clip((v[...,0]-.55)/.5,0,1))); c=-np.log(1-np.clip(c,0,.985))/1.55
    aa=np.clip((1-r)*R*1.5+.5,0,1)[...,None]; ang=np.arctan2(Y,X); an=np.interp((ang+math.pi)/(2*math.pi)*720,np.arange(721),np.r_[(q:=nd.gaussian_filter1d(np.random.default_rng(4).normal(size=720),5,mode='wrap')),q[0]]); an/=an.std(); d=np.maximum(r-1,0); g_=np.exp(-d*R/ (R*.16+7))*.95+np.exp(-d*R/(R*.55+22))*.32*(1+.35*an*np.clip(d*4,0,1))
    a=a*(1-aa)+c*aa+g_[...,None]*hx(glow)*(1-aa)*1.25
    if pro: # prominences: loops of plasma at the limb
        rr=np.random.default_rng(pro)
        for _ in range(5):
            th=rr.random()*6.28; k=rr.uniform(.05,.11); px,py=1.0*math.cos(th),1.0*math.sin(th); q=np.hypot(X-px,Y-py); a+=(np.exp(-((q-k)/.012)**2)*(r>.985)*.9)[...,None]*hx(mid)
    return a
def out(a,n,q=80):
    im=img(tone(a)); save(im,n,q)
def cloud(seed,sc,ax=1,ay=1,warp=60):
    n=noise2((H0,W0),sc,seed,7); wx=noise2((H0,W0),90,seed+50,3); wy=noise2((H0,W0),90,seed+51,3); y,x=np.mgrid[0:H0,0:W0]; return nd.map_coordinates(n,[y+wy*warp,x+wx*warp],order=1,mode='reflect')
def space():
    x,y=grid(); dx,dy=x-320,y-205; r=np.hypot(dx,dy)
    # 1 nebula with a protostar inside
    a=stars(); n1,n2,n3=cloud(1,60),cloud(2,60),cloud(3,45); f=np.exp(-(r/175)**2.2); dens=np.clip(.55+.55*n1,0,3)*f; dens2=np.clip(.35+.6*n2,0,3)*f; dust=np.clip(n3*.9-.15,0,1.4)*np.exp(-(r/160)**2)
    a+=dens[...,None]*np.array([.95,.22,.42])*.95+dens2[...,None]*np.array([.22,.35,1.0])*.8; fil=np.exp(-abs(cloud(5,40))*6)*f; a+=fil[...,None]*np.array([1,.55,.45])*.45; a*=(1-.72*np.clip(dust,0,1))[...,None]; a+=(np.exp(-(r/16)**2)*3+np.exp(-r/26)*1.3+np.exp(-r/80)*.4)[...,None]*np.array([1,.78,.5]); out(a,'star1',82)
    out(star('sun',88,'#fff3b8','#ffb01f','#e0560a','#ff9a24',8,.30,pro=3),'star2')
    out(star('blue',128,'#f4faff','#9cc6ff','#3f7cf0','#6aa5ff',10,.20),'star2b')
    out(star('rg',160,'#ffd9a0','#ff8436','#b8300c','#ff6a26',26,.42,pro=5),'star3')
    out(star('rsg',196,'#ffc08a','#f2501f','#8f1508','#f23a18',40,.55,pro=7),'star3b')
    # planetary nebula
    a=stars(); ang=np.arctan2(dy*1.18,dx); re=np.hypot(dx,dy*1.18)*(1+.05*np.sin(2*ang+.6)+.025*cloud(9,40)); tx_=1+.38*cloud(11,28,warp=30); 
    for R,w,c in((62,16,(.25,.75,1.1)),(96,17,(.2,1.0,.75)),(126,14,(1.15,.55,.25)),(150,20,(.9,.16,.2))): a+=(np.exp(-((re-R)/w)**2)*tx_)[...,None]*np.array(c)*.62
    a+=(np.exp(-(re/60)**2)*.3)[...,None]*np.array([.4,.7,1]); a+=(np.exp(-(r/5)**2)*5+np.exp(-r/9)*1.2)[...,None]*np.array([.85,.93,1]); out(a,'star4',82)
    # supernova: turbulent shell plus rays
    a=stars(); re=r*(1+.16*cloud(21,60)+.05*cloud(22,18)); f1=np.exp(-abs(cloud(23,34,warp=40))*5); f2=np.exp(-abs(cloud(24,24,warp=40))*5); sh=np.exp(-((re-140)/42)**2); a+=(sh*f1)[...,None]*np.array([1.4,.45,.16])*1.3+(np.exp(-((re-105)/45)**2)*f2)[...,None]*np.array([.35,.6,1.3])*1.1+(np.exp(-(re/110)**2)*.55)[...,None]*np.array([1.2,.75,.4])
    ang=np.arctan2(dy,dx); q=nd.gaussian_filter1d(np.random.default_rng(6).normal(size=1440),3,mode='wrap'); q/=q.std(); ry=np.interp((ang+math.pi)/(2*math.pi)*1439,np.arange(1440),q); a+=(np.clip(ry,0,3)*np.exp(-r/95)*.55)[...,None]*np.array([1,.85,.6]); a+=(np.exp(-(r/24)**2)*6+np.exp(-r/36)*1.6)[...,None]*np.array([1,.95,.86])
    for th in(0,math.pi/2): u=dx*math.cos(th)+dy*math.sin(th); v=-dx*math.sin(th)+dy*math.cos(th); a+=(np.exp(-abs(u)/70-(v/1.6)**2)*2)[...,None]
    out(a,'star4b',84)
    out(star('wd',24,'#ffffff','#dcebff','#8db9ff','#9cc4ff',30,.05),'star5')
    # neutron star: tilted beams and magnetic field lines
    a=stars(); t=math.radians(57); u=dx*math.cos(t)+dy*math.sin(t); v=-dx*math.sin(t)+dy*math.cos(t); wd=3+abs(u)*.11; a+=(np.exp(-(v/wd)**2)*np.exp(-abs(u)/210)*1.7*(1+.12*cloud(31,30)))[...,None]*np.array([.45,.75,1.25])
    m=np.hypot(dx,dy); co=(u/np.maximum(m,1)); s2=1-co**2
    for L in(55,95,150): a+=(np.exp(-((m/np.maximum(s2,.02)-L)/ (2.2*L/60))**2)*(m>18)*.35)[...,None]*np.array([.4,.6,1.2])
    out(star('ns',17,'#ffffff','#cfe4ff','#6fa6ff','#74aaff',30,.05,back=a),'star5b')
    # black hole: rays bent through the disc (Schwarzschild), traced for every pixel
    w,h=W0//2*2,H0; bh=np.zeros((h,w,3)); X=(x-320)/33.0; Y=-(y-205)/33.0; cam=np.array([0,1.9,-22.0]); cz=-cam/np.linalg.norm(cam); rt=np.cross([0,1,0],cz); rt/=np.linalg.norm(rt); up=np.cross(cz,rt); fl=22.0
    d=cz[None,None]*fl+rt*X[...,None]+up*Y[...,None]; d/=np.linalg.norm(d,axis=-1,keepdims=True); p=np.broadcast_to(cam,d.shape).copy(); vel=d.copy(); L2=(np.cross(p,vel)**2).sum(-1); alive=np.ones((h,w),bool); tr=np.ones((h,w)); st_=stars(seed=8); tn=noise2((512,1024),6,4,4)
    for i in range(420):
        r2=(p**2).sum(-1); rr=np.sqrt(r2); dt=np.clip(rr*.06,.03,.5)[...,None]; acc=-1.5*L2[...,None]*p/(r2**2.5)[...,None]; vn=vel+acc*dt; pn=p+vn*dt; cr=(p[...,1]*pn[...,1]<0)&alive; k=np.where(cr,p[...,1]/(p[...,1]-pn[...,1]+1e-9),0)[...,None]; hit=p+(pn-p)*k; R=np.hypot(hit[...,0],hit[...,2]); on=cr&(R>2.7)&(R<8.2)
        if on.any():
            ph=np.arctan2(hit[...,2],hit[...,0]); tex=nd.map_coordinates(tn,[np.clip((R-2.6)/5.8*511,0,511),((ph/(2*math.pi)+.5+1.1/np.maximum(R,1))%1)*1023],order=1); b=np.clip((R-2.7)/.5,0,1)*np.clip((8.2-R)/3.2,0,1)*(3.4/np.maximum(R,1))**1.7*(1+.38*tex); dop=(1+.52*np.sin(0)-.5*hit[...,0]/np.maximum(R,1)*np.sqrt(1.5/np.maximum(R,1.5))*1.2)**3; T=np.clip((R-2.7)/5,0,1); col=lin([1.5,1.25,.95],[1.35,.42,.08],T); e=(np.clip(b,0,3)*dop*on*tr*2.0); bh+=e[...,None]*col; tr=np.where(on,tr*(1-np.clip(b*.8,0,.85)),tr)
        alive&=~(rr<1.02); p=np.where(alive[...,None],pn,p); vel=np.where(alive[...,None],vn,vel)
    dd=vel/np.linalg.norm(vel,axis=-1,keepdims=True); sx=(dd@rt)/(dd@cz)*fl*33+320; sy=205-(dd@up)/(dd@cz)*fl*33; bgk=np.stack([nd.map_coordinates(st_[...,c],[np.clip(sy*1.5,0,h-1),np.clip(sx*1.5,0,w-1)],order=1) for c in range(3)],-1); esc=alive&((dd@cz)>.2); bh+=bgk*(esc*tr)[...,None]; gl=sum(np.stack([nd.gaussian_filter(np.clip(bh[...,c],0,3),s_) for c in range(3)],-1)*w_ for s_,w_ in((6,.18),(22,.16))); out(bh+gl,'star5c',84)
def planets():
    N=240; land=np.zeros((450,900),bool)
    for r in json.load(open('/tmp/bl/land.json')): r=np.array(r); land^=skd.polygon2mask(land.shape,np.c_[(90-r[:,1])*2.5,(r[:,0]+180)*2.5])
    sh=(450,900); la=np.linspace(-1,1,450)[:,None]*np.ones((1,900)); n=lambda s,k,o=5:noise2(sh,s,k,o)
    def bands(cols,k,amp,f=1): 
        q=np.clip((la+amp*n(16,k,5)*(1-abs(la)))*.5+.5,0,1); c=np.array([hx(v) for v in cols]); t=q*(len(c)-1); return np.stack([np.interp(t,np.arange(len(c)),c[:,j]) for j in range(3)],-1)
    def crat(b,k,m=140):
        r=np.random.default_rng(k); h=.35*n(9,k); y,x=np.mgrid[0:450,0:900]
        for _ in range(m): cy,cx,R=r.uniform(40,410),r.uniform(0,900),r.uniform(3,17); d=np.hypot(x-cx,y-cy)/R; h+=np.where(d<1,-.9*(1-d*d)+.2,0)+.8*np.exp(-((d-1)/.16)**2)
        return np.clip(np.array(hx(b))[None,None]*(1+.17*h)[...,None],0,1)
    ice=np.clip((abs(la)-.82)*9,0,1)[...,None]; cl=np.clip(n(18,9,6)*.6-.25,0,.9)[...,None]; ea=np.where(land[...,None],hx('#5f8a45')*(1+.2*n(8,3))[...,None],hx('#1c57a5')); ea=(ea*(1-ice)+.95*ice)*(1-cl)+cl
    ma=np.where((n(50,4,4)>.55)[...,None],hx('#8a4527'),hx('#d0703f'))*(1+.12*n(10,5))[...,None]; mi=np.clip((abs(la)-.88)*12,0,1)[...,None]; ma=ma*(1-mi)+.95*mi
    ju=bands(['#a88b70','#c9a987','#e9dcc4','#b5744a','#efe6d5','#f4ecdc','#c08355','#e8d6b8','#a9714c','#d8c2a2','#9c8068','#c9a987','#a0826a'],6,.018); y,x=np.mgrid[0:450,0:900]; sp=np.exp(-(((x-520)/42)**2+((y-300)/20)**2)**1.6)[...,None]; ju=ju*(1-sp)+hx('#c2502c')*sp
    T=dict(mercury=crat('#a39a90',2),venus=bands(['#e8cf94','#d9a95c','#f2dfae','#cf9a4c','#eed39a','#dcb068'],7,.16),earth=ea,mars=ma,jupiter=ju,saturn=bands(['#b99d6c','#dcc48f','#ead9ab','#d5b981','#f0e2bb','#cdb27c','#e0cb98'],8,.012),uranus=bands(['#9fd8df','#b8e8ec','#a6dfe6','#c4eef0'],9,.01),neptune=bands(['#2d4fc0','#3f6ee0','#2f58cf','#5a8cf0','#3560d4'],10,.05))
    s=N/2.2
    for k,t in T.items():
        X,Y,Z,r=sphere(1.1,1.1,1,N,N,s); tl=.4 if k in('saturn','earth','mars') else .06 if k!='uranus' else 1.5; X2=X*math.cos(tl)+Y*math.sin(tl); Y2=-X*math.sin(tl)+Y*math.cos(tl); c=onball(t,X2,Y2,Z,.08)**1.6; li=np.clip(X*-.55+Y*-.5+Z*.72,0,1)[...,None]; c=c*(li*1.12+.04); rim=np.clip(1-Z,0,1)[...,None]**3*li*({'earth':.8,'venus':.4,'neptune':.4,'uranus':.3}.get(k,.05)); c=c+rim*hx('#9fd0ff'); al=np.clip((1-r)*s+.5,0,1); im=np.dstack([np.clip(c,0,1)**(1/1.6),al])
        if k=='saturn':
            M=560; o=np.zeros((M,M//2,4)); o=np.zeros((M//2,M,4)); y,x=np.mgrid[0:M//2,0:M]; u=(x-M/2)/s; v=(y-M/4)/s; a=-.22; U=u*math.cos(a)-v*math.sin(a); V_=(u*math.sin(a)+v*math.cos(a))/.27; R=np.hypot(U,V_); q=np.interp(R,np.linspace(1.2,2.3,220),nd.gaussian_filter1d(np.random.default_rng(5).normal(size=220),2)*.5+.78); al=((R>1.25)&(R<2.28))*np.where((R>1.95)&(R<2.03),.12,1)*np.where(R<1.5,.45,.92); al=nd.gaussian_filter(al,.8); rc=hx('#dcc79a')*np.clip(q,.4,1.1)[...,None]; shd=np.where((np.hypot(u-.35,v-.32)<1)&(V_<0),.25,1)[...,None]; ring=np.dstack([np.clip(rc*shd,0,1),al])
            oy,ox=M//4-N//2,M//2-N//2; pl=np.zeros((M//2,M,4)); pl[oy:oy+N,ox:ox+N]=im; ov=lambda t_,b_:np.dstack([(t_[...,:3]*t_[...,3:]+b_[...,:3]*b_[...,3:]*(1-t_[...,3:]))/np.maximum(t_[...,3:]+b_[...,3:]*(1-t_[...,3:]),1e-4),t_[...,3:]+b_[...,3:]*(1-t_[...,3:])]); fr=ring.copy(); fr[...,3]*=(V_>0); bk=ring.copy(); bk[...,3]*=(V_<=0); im=ov(fr,ov(pl,bk))
        save(img(im),'pl-'+k,82)
    a=stars(960,660,12,600); save(img(tone(a)),'space',78)
    X,Y,Z,r=sphere(80,80,34,320,320,2); t=noise2((400,800),7,5,5); v=np.clip(Z**.5*.8+.2+.25*onball(t,X,Y,Z),0,1.6); c=lin(hx('#ff8a12'),hx('#fff2b0'),np.clip(v,0,1)); aa=np.clip((1-r)*68+.5,0,1); d=np.maximum(r-1,0); gl=np.exp(-d*3.2)*.85; A=np.clip(aa+gl*(1-aa),0,1)*np.clip((2.3-r)*3,0,1); save(img(np.dstack([c*aa[...,None]+hx('#ffb03a')*(1-aa[...,None]),A])),'pl-sun',84)

def sky(H,W,h,w,seed,a='#6fb0e4',b='#e9f3fa',hor=300,s=70):
    y,x=np.mgrid[0:H,0:W]; y=y/H*h; q=lin(hx(a),hx(b),np.clip(y/hor,0,1)); c=np.clip(noise2((H,W),s,seed,7)-.35,0,1.2); c=nd.gaussian_filter(c,1.2)[...,None]*.7*np.clip(1.1-y/hor,0,1)[...,None]; return q*(1-c)+c*hx('#ffffff')
def comp(im,sk): a=im[...,3:]; return img(sk*(1-a)+im[...,:3]*a)
def hills(m,y,amp,z0,z1,seed,col,col2,n=170,tree=0):
    """A rolling strip of ground running back into the picture."""
    r=np.random.default_rng(seed); X=np.linspace(-500,1140,n); Z=np.linspace(z1,z0,60); f=nd.gaussian_filter(r.normal(size=(60,n)),(6,11)); f/=f.std(); v=[V(a,y-amp*f[i,j]-(z1-q)*.02,q) for i,q in enumerate(Z) for j,a in enumerate(X)]; F=[(i*n+j,i*n+j+1,(i+1)*n+j+1,(i+1)*n+j) for i in range(59) for j in range(n-1)]; o=obj(v,F,m); return lambda x,z:y-amp*float(nd.map_coordinates(f,[[np.interp(z,[z0,z1],[59,0])],[np.interp(x,[-500,1140],[0,n-1])]],order=1)[0])-(z1-z)*.02
def tree(x,y,z,s,lm,bk):
    tube([(x,y+2,z),(x+1,y-14*s,z)],1.8*s,bk,bev=4)
    for k in range(7): put(random.choice(lm),x+random.uniform(-7,7)*s,y-(18+random.uniform(-5,9))*s,z+random.uniform(-6,6)*s,random.uniform(6,10)*s)
def land_mats():
    g1=mat('#6d9c45',.95,bump=.8,bs=9,col2='#8db55a',cs=1.1); lm=[rock(mat(c,.85,.2,(.4,1,.2),bump=1,bs=14),i,.5) for i,c in enumerate(('#4a7d33','#5d9440','#3c6a2a'))]; return g1,lm,mat('#5b4030',.9)
def windbg():
    random.seed(1); scene(640,420,persp=14,key=1.7,fill=.4,rim=.6,world='#cfe3f5',ws=.9,keypos=(-1,1.0,.7)); g1,lm,bk=land_mats(); w=mat('#f0f2f4',.35,coat=.3)
    f=hills(g1,392,9,-900,640,4,0,0)
    for _ in range(46): z=random.uniform(-880,-260); x=random.uniform(-150,800); tree(x,f(x,z),z,random.uniform(.8,1.3),lm,bk)
    for x,z in((96,-800),(560,-840)): 
        y0=f(x,z); tube([(x,y0,z),(x,y0-150,z)],3.6,w,r2=2.2); [tube([(x,y0-150,z+3),(x+62*math.sin(a+x),y0-150-62*math.cos(a+x),z+3)],2.2,w,r2=.6,bev=3) for a in(0,2.094,4.189)]
    lathe(smoothprof([(9.6,392),(8,320),(6.6,250),(5.4,190)],8),320,w); lathe([(13,392),(13,384),(10,384)],320,mat('#b8b4ac',.8)); box(311,178,18,17,w,-26,8,6); 
    im=arr(render(px=1150,raw=True)); H,W=im.shape[:2]; save(comp(im,sky(H,W,420,640,5,hor=330)),'windbg',80)
def rotor():
    scene(400,400,persp=30,key=1.5,fill=.5,rim=.8,ws=.8,keypos=(-1,1.0,.8)); w=mat('#f4f5f7',.32,coat=.4); tip=mat('#d43a2f',.35,coat=.4)
    for a in(0,120,240):
        def P(u,v): r=math.radians(a); return (200+u*math.cos(r)+v*math.sin(r),200+u*math.sin(r)-v*math.cos(r))
        out_=[(-4,8),(-5,22),(-11,44),(-9,90),(-5,150),(-1.5,193),(1,196),(3,190),(4,150),(5,90),(6,44),(5,22),(4,8)]; q=smoothprof(out_,6) if 0 else np.array(out_,float); from scipy.interpolate import splprep,splev; tck,_=splprep(q.T,s=0,k=3); q=np.array(splev(np.linspace(0,1,90),tck)).T; inflate([P(*k) for k in q],w,5,0,1.6)
    ball(200,200,3,14,w,1,1,1.1); render('rotor',900)
def car(name,c):
    scene(200,90,persp=9,key=1.6,fill=.7,rim=1,ws=.9,keypos=(-.6,1.3,.9)); pt=mat(c,.22,coat=1,metal=.15); gl=mat('#17212c',.05,coat=1); tr=mat('#17181b',.75,bump=.3,bs=40); al=mat('#d3d8df',.18,metal=1); blk=mat('#15161a',.4); lt=mat('#fff6dc',.05,coat=1,emit=.8); rd=mat('#d11a1a',.1,coat=1,emit=.25)
    B='M10,62 C8,54 10,47 18,44 C30,40 42,38 54,36 C66,24 80,17 104,17 C126,17 140,24 154,37 C170,39 184,42 190,50 C194,56 193,64 190,67 L172,67 A17,17 0 0 0 138,67 L66,67 A17,17 0 0 0 32,67 L14,67 Z'; inflate(B,pt,34,0,2.2,flat=17,disp=lambda X,Y:-10*np.clip((38-Y)/20,0,1)**1.2*1.0)
    inflate('M62,37 C72,27 84,22 100,22 L100,38 Z',gl,3,23,3,flat=3); inflate('M105,22 C124,22 134,27 146,38 L105,38 Z',gl,3,23,3,flat=3)
    tube([(102.5,20,24),(102.5,64,34)],.35,blk,bev=2); tube([(60,40,33),(60,62,35)],.3,blk,bev=2); tube([(150,40,33),(148,52,35)],.3,blk,bev=2); box(92,43,9,2,al,33,36,.8); box(136,43,9,2,al,33,36,.8); box(62,64,80,3.5,blk,20,35,1)
    ball(16,49,22,5.2,lt,1.3,.8,1.4); ball(188,50,20,4,rd,.8,1.2,1.6); inflate('M58,36 L66,32 L68,39 L60,40 Z',pt,3,36,3)
    for x in(49,155):
        import bmesh
        for r,z0,z1,m in((15.5,14,33,tr),(11,30,34.4,al),(9.4,33,34.8,blk)): 
            me=bpy.data.meshes.new('d'); bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=64,radius1=r/S,radius2=r/S,depth=(z1-z0)/S); bm.to_mesh(me); bm.free(); me.materials.append(m); o=bpy.data.objects.new('d',me); o.location=V(x,68,(z0+z1)/2); g.s.collection.objects.link(o); q=o.modifiers.new('b','BEVEL'); q.width=1.6/S; q.segments=3; q.limit_method='ANGLE'
        for k in range(5): a=k*1.2566; tube([(x,68,35),(x+10*math.cos(a),68+10*math.sin(a),34.6)],1.7,al,r2=1.2,bev=4)
        ball(x,68,35.4,2.6,al)
    render(name,640)
def cart():
    scene(120,100,persp=9,key=1.6,fill=.7,rim=1,ws=.9,keypos=(-.6,1.3,.9)); b=mat('#1f62d0',.22,coat=1); y=mat('#ffc62a',.3,coat=.8); dk=mat('#1b1d22',.6); st=mat('#c5cbd4',.2,metal=1); sk=mat('#d79a78',.45,.5); hr=[mat(c,.7,bump=1,bs=30) for c in('#3a2416','#7a4a22')]; sh=[mat(c,.7,bump=.3,bs=30) for c in('#d8413a','#36a072')]
    for k,x in enumerate((42,74)): inflate(f'M{x-11},72 C{x-12},54 {x-8},47 {x},47 C{x+8},47 {x+12},54 {x+11},72 Z',sh[k],9,0,2); ball(x,38,0,9.4,sk,.92,1.08,.95); ball(x-1.5,34.5,-1,10,hr[k],1,.86,1); tube([(x+3,54,8),(x+10,46,12),(x+14,36,12),(x+14,28,12)],3,sk,bev=6)
    inflate('M8,60 C8,54 14,54 20,56 L94,56 C104,54 114,62 114,72 C114,80 108,83 100,83 L18,83 C10,83 8,76 8,60 Z',b,20,4,2,flat=9); tube([(14,68,24),(60,69,25),(108,71,21)],2.2,y,bev=6)
    for x in(28,92): ball(x,88,14,7,dk,sz=.6); ball(x,88,18.5,3.4,st,sz=.5)
    render('cart',420)
def coastbg():
    random.seed(8); scene(640,440,persp=14,key=1.7,fill=.4,rim=.6,world='#cfe3f5',ws=.9,keypos=(-1,1.0,.7)); g1,lm,bk=land_mats(); f=hills(g1,370,3,-900,640,7,0,0); 
    for _ in range(70): z=random.uniform(-880,-200); x=random.uniform(-150,800); tree(x,f(x,z),z,random.uniform(.9,1.7),lm,bk)
    im=arr(render(px=1100,raw=True)); H,W=im.shape[:2]; save(comp(im,sky(H,W,440,640,14,hor=330)),'coastbg',78)
def house():
    random.seed(9); scene(640,500,persp=13,key=1.8,fill=.5,rim=.7,world='#d6e8f7',ws=.8,keypos=(-.8,1.1,.9)); g1,lm,bk=land_mats(); box(-300,430,1240,120,mat('#6b4a30',.95,bump=1,bs=6,col2='#4a321f',cs=2),-400,-3,0); box(-300,428,1240,9,mat('#5f9438',.95,bump=1,bs=16,col2='#77ab48',cs=3),-900,0,1)
    gr=[mat(c,.6,.3,(.4,1,.2)) for c in('#5c9a30','#78b440')]
    for _ in range(900): x=random.uniform(-20,660); z=random.uniform(-40,60 if (x<136 or x>504) else 4); tube([(x,431,z),(x+random.uniform(-3,3),431-random.uniform(4,10),z)],.9,random.choice(gr),r2=.2,bev=1)
    # brickwork
    m=mat('#b0563c',.85); nt=m.node_tree; b=nt.nodes.new('ShaderNodeTexBrick'); tc=nt.nodes['Texture Coordinate'] if 'Texture Coordinate' in nt.nodes else nt.nodes.new('ShaderNodeTexCoord'); b.inputs['Color1'].default_value=hexc('#b45a3f'); b.inputs['Color2'].default_value=hexc('#96432e'); b.inputs['Mortar'].default_value=hexc('#d3c7b4'); b.inputs['Scale'].default_value=1; b.inputs['Brick Width'].default_value=.20; b.inputs['Row Height'].default_value=.075; b.inputs['Mortar Size'].default_value=.007; nt.links.new(tc.outputs['Object'],b.inputs['Vector']); nt.links.new(b.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color']); bu=nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.6; bu.inputs['Distance'].default_value=.02; bu.invert=True; nt.links.new(b.outputs[1],bu.inputs['Height']); nt.links.new(bu.outputs[0],nt.nodes['Principled BSDF'].inputs['Normal'])
    box(140,200,360,234,m,-180,0,1); wh=mat('#f3f1ea',.4,coat=.2); 
    tl=[mat(c,.7,bump=.5,bs=14) for c in('#8f3b2b','#a34934','#7f3426')]; 
    # a roof of overlapping tiles, sloping back from the eaves
    slab('M104,204 L320,58 L536,204 Z',tl[2],-190,-6,1)
    rows=13
    for i in range(rows):
        y=203-i*10.8; hw=(y-58)/146*216+4; n=int(hw*2/17)
        for j in range(n+1): 
            x=320-hw+j*(2*hw/n)-8.5+(4 if i%2 else -4) if n else 320-8; x=max(320-hw-2,min(320+hw-15,x)); q=box(x,y-13,16.6,14.5,random.choice(tl),-5+0*i,2,1.6); q.rotation_euler=(.10,0,random.uniform(-.01,.01))
    for s_ in(-1,1): tube([(320+s_*-0,56,2),(320+s_*218,205,4)],4.4,wh,bev=4)
    box(96,202,448,9,wh,-10,16,2); box(410,70,40,66,m,-60,-14,1); box(405,64,50,9,mat('#b8b2a6',.8),-64,-10,1.5); [lathe([(6,46),(7,64)],x,mat('#b5603f',.8),-36,solid=1.5) for x in(421,440)]
    gl=mat('#8fc3e8',.03,coat=1,metal=.0,col2='#d6ebf8',cs=1); fr=mat('#fbfaf6',.35,coat=.3)
    box(186,246,108,88,fr,-4,7,2); box(194,254,92,72,gl,6,8,0); box(237,252,6,76,fr,6,12,1); box(194,276,92,4,fr,6,11,1); box(180,332,120,8,mat('#cfc8bb',.8),-4,16,2)
    dr=mat('#23584a',.3,coat=.6); box(362,292,92,142,fr,-4,6,2); box(370,300,76,134,dr,2,9,1); [box(x,y,28,h,mat('#1c4a3e',.35,coat=.6),8,11,2) for x in(376,412) for y,h in((312,44),(366,56))]; ball(436,370,14,4.4,mat('#e7b83c',.15,metal=1)); box(356,430,104,8,mat('#bdb6a8',.8),-4,34,2)
    for x,y,z,r in((116,424,10,20),(90,430,20,14),(528,426,8,20),(556,430,18,15)): [put(random.choice(lm),x+random.uniform(-9,9),y-random.uniform(0,14),z+random.uniform(-8,8),r*random.uniform(.5,.85)) for _ in range(7)]
    im=arr(render(px=1150,raw=True)); H,W=im.shape[:2]; save(comp(im,sky(H,W,500,640,23,hor=430)),'house',78)
def gridbg():
    random.seed(10); scene(640,520,persp=15,key=1.8,fill=.45,rim=.7,world='#d6e8f7',ws=.8,keypos=(-.8,1.1,.9)); g1,lm,bk=land_mats(); f=hills(g1,392,2.4,-900,640,3,0,0)
    for _ in range(40): z=random.uniform(-880,-260); x=random.uniform(-150,800); tree(x,f(x,z),z,random.uniform(.8,1.4),lm,bk)
    cc=mat('#cfcac0',.8,bump=.5,bs=9,col2='#bab4a8',cs=2); st=mat('#8f98a5',.35,metal=.8); bl=mat('#3f7fc9',.35,coat=.5); 
    for x,z,s_ in((68,0,1),(28,-90,.8)): lathe(smoothprof([(30*s_,386),(26*s_,340),(19*s_,270),(17.5*s_,230),(20*s_,190)],8),x,cc,z,solid=1.5)
    box(18,336,100,50,mat('#a9b2bd',.6,metal=.3,bump=.2,bs=8),24,60,2); [box(x,346,14,8,mat('#25303c',.1,coat=1),58,61,1) for x in(26,46,66,86)]
    for x in(140,438):
        box(x,326,62,58,bl,-20,24,5); [box(x+5+k*7.8,332,3.2,46,mat('#2d62a3',.4,coat=.4) if k==0 else bpy.data.materials[-1],22,32,1) for k in range(7)]
        for d in(14,31,48): [ball(x+d,323-j*4.6,2,5.2-.35*j,mat('#8c4a2c',.12,coat=1) if j==0 else bpy.data.materials[-1],1,.5,1,sub=3) for j in range(5)]; tube([(x+d,326,2),(x+d,299,2)],1.4,st)
    sl=mat('#aeb6c0',.4,metal=.7)
    def py(x):
        L=lambda a,b,r=1.5:tube([a,b],r,sl,bev=3); W=[(386,25),(330,17),(276,11),(216,7),(186,2)]
        for k in range(4):
            (y0,w0),(y1,w1)=W[k],W[k+1]
            for sx in(-1,1):
                for sz in(-1,1): L((x+sx*w0,y0,sz*w0),(x+sx*w1,y1,sz*w1),2)
                L((x+sx*w0,y0,w0),(x-sx*w1,y1,w1)); L((x+sx*w0,y0,-w0),(x-sx*w1,y1,-w1),1); L((x+sx*w0,y0,w0),(x+sx*w1,y1,-w1),1)
            L((x-w1,y1,w1),(x+w1,y1,w1)); L((x-w1,y1,-w1),(x+w1,y1,-w1))
        for y,w in((216,44),(250,34)): 
            L((x-w,y,0),(x+w,y,0),2); [L((x+s_*w,y,0),(x+s_*6,y-13,0),1.4) for s_ in(-1,1)]; 
            for s_ in(-1,1): [ball(x+s_*w,y+2+j*2.4,0,2.3,bpy.data.materials['ins'],1,.5,1,sub=2) for j in range(4)] if y==250 else None
    i_=mat('#7fb0a5',.1,coat=1); i_.name='ins'; py(262); py(378)
    m=mat('#b0563c',.85,bump=.6,bs=20,col2='#96432e',cs=7); rf=mat('#5d3a34',.7,bump=.7,bs=16); wn=mat('#ffe19a',.1,emit=.5,coat=1); box(534,322,82,62,m,-50,10,1); 
    o=slab('M524,324 L575,282 L626,324 Z',rf,-58,18,1.5); box(566,348,18,36,mat('#2c5b4e',.3,coat=.5),8,13,1); [box(x,336,17,16,wn,8,12,1) for x in(543,592)]
    im=arr(render(px=1200,raw=True)); H,W=im.shape[:2]; k=sky(H,W,520,640,31,hor=380); y,x=np.mgrid[0:H,0:W]; y=y/H*520; x=x/W*640; sm=np.zeros((H,W))
    for i in range(22): t=i/21; sm+=np.exp(-(((x-(68+58*t+5*math.sin(i*1.9)))**2+(y-(186-120*t+5*math.sin(i*2.7)))**2)/(15+30*t)**2))*(.6*(1-t)**.5+.05)
    sm=np.clip(sm*(1+.22*noise2((H,W),16,3,5)),0,1)[...,None]*.92; k=k*(1-sm)+hx('#ffffff')*sm; out_=np.asarray(comp(im,k)); save(Image.fromarray(out_[:int(H*410/520)]),'gridbg',78)
if __name__=='__main__':
    for a in sys.argv[1:]:
        try: eval(a)
        except Exception: import traceback; traceback.print_exc()
