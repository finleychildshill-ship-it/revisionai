from kit import *
import sys
def arr(im): return np.asarray(im).astype(float)/255
def img(a): return Image.fromarray((np.clip(a,0,1)*255).astype('uint8'))
def lin(a,b,t): return np.array(a)*(1-t[...,None])+np.array(b)*t[...,None]
def hx(c): return np.array([int(c[i:i+2],16)/255 for i in (1,3,5)])

def iceberg():
    scene(640,560,key=2.1,fill=.35,rim=1.3,world='#cfe3f5',ws=.55,keypos=(-.9,1.1,.55))
    ice=mat('#eef6fb',.32,.6,(.35,.7,1),coat=.25,bump=.9,bs=5,detail=12,dist=.6,col2='#b9dcee',cs=1.6)
    def ridg(seed,a,b):
        def f(X,Y):
            n=noise2(X.shape,20,seed,5); m=noise2(X.shape,30,seed+3,2); k=m*1.5+.12*X/20; q=np.floor(k)+np.clip((k%1-.0)*1.0,0,1)**5; return a*(-abs(n))+b*(q-.12*X/20*1.0/1.0)*.9
        return f
    inflate('M206,206 L232,146 L262,96 L278,86 L304,44 L326,62 L340,84 L366,92 L382,100 L404,140 L440,206 Z',ice,70,0,1,disp=ridg(3,9,8))
    inflate('M166,176 L240,168 L400,166 L480,186 L536,276 L524,330 L500,390 L462,440 L420,470 L372,520 L330,540 L286,520 L240,480 L190,446 L150,400 L122,350 L112,290 L136,226 Z',ice,130,0,1,disp=ridg(11,16,17))
    a=arr(render(px=1200,spp=64,raw=True)); H,W=a.shape[:2]; y,x=np.mgrid[0:H,0:W]; y=y/H*560; x=x/W*640
    sky=lin(hx('#8fbfe6'),hx('#f3e3d3'),np.clip(y/190,0,1)); cl=noise2((H,W),46,5,5); cl=np.clip((nd.zoom(cl[::3,:],(1,1))[np.minimum((np.arange(H)*.33).astype(int),cl[::3].shape[0]-1)] if 0 else cl)-.4,0,1)[...,None]*.45*np.clip(1-abs(y-90)/100,0,1)[...,None]; sky=sky*(1-cl)+cl*np.array([1,.98,.97])
    wl=184+3.2*np.sin(x/23+1)+2.2*np.sin(x/9.5)+1.2*np.sin(x/4.1+2)
    d=np.clip((y-184)/376,0,1); sea=lin(hx('#2f9fca'),hx('#04173d'),d**.62)
    ang=(x-250)/(y+260); ray=nd.gaussian_filter1d(np.random.default_rng(4).normal(size=900),5); ray=ray/ray.std(); r=np.interp((ang+1.2)*360,np.arange(900),ray); sea+= (np.clip(r,0,2)*.13*(1-d)**2.2)[...,None]*np.array([.7,1,1])
    al=a[...,3:]; c=a[...,:3]
    lum=c.mean(-1,keepdims=True); under=(lum**1.15)*lin(hx('#dcfbff'),hx('#58b4e6'),d)*1.5; fog=(np.clip(.06+.5*d,0,1))[...,None]; under=under*(1-fog)+sea*fog
    ca=noise2((H,W),13,9,2); ca=np.exp(-abs(ca)*5)*(1-d)**4*.35; under+=ca[...,None]*np.array([.7,1,1])
    top=sky*(1-al)+c*al; bot=sea*(1-al)+under*al
    m=nd.gaussian_filter((y>wl).astype(float),.8)[...,None]; out=top*(1-m)+bot*m
    # the skin of the water: bright line, then a soft darker band seen from just under
    line=np.exp(-((y-wl)/1.5)**2)[...,None]; out=out*(1-line*.85)+np.array([.93,.99,1])*line*.85
    band=np.exp(-np.clip(y-wl,0,99)/7)*(y>wl); out+=band[...,None]*np.array([.10,.2,.2])
    sh=np.exp(-np.clip(wl-y,0,99)/9)*(y<=wl); refl=noise2((H,W),5,2,2)[:, :]; out=out*(1-(sh*.55)[...,None])+lin(hx('#3c86b4'),hx('#a8d3e8'),np.clip(.5+refl*.25,0,1))*(sh*.55)[...,None]
    save(img(out),'iceberg',82)

BR=dict(f='M306,60 C200,48 84,110 66,214 C54,290 96,326 160,320 C190,318 204,300 214,282 C250,262 300,240 326,226 C318,170 322,110 340,62 C330,60 318,60 306,60 Z',p='M340,62 C430,60 510,104 548,170 C520,190 500,214 490,250 C440,256 390,240 326,226 C318,170 322,110 340,62 Z',o='M548,170 C590,226 594,300 556,344 C530,350 500,340 482,322 C476,296 480,270 490,250 C500,214 520,190 548,170 Z',t='M214,282 C250,262 300,240 326,226 C390,240 440,256 490,250 C480,270 476,296 482,322 C450,356 380,396 300,396 C230,396 180,370 178,330 C180,306 200,296 214,282 Z')
def gyri(seed,wl=17,it=160):
    """Reaction-diffusion folds, the pattern real cortex has."""
    r=np.random.default_rng(seed); a=r.normal(size=(300,330)); 
    for _ in range(it):
        b=nd.gaussian_filter(a,wl/2/6.2*1.0)-nd.gaussian_filter(a,wl/2/6.2*1.75); a=np.tanh(b/b.std()*1.5+.1)
    return a
def brain():
    scene(640,540,key=1.25,fill=.7,rim=.9)
    whole='M326,58 C200,40 80,110 64,214 C52,292 96,328 162,322 C176,322 176,326 178,340 C184,374 232,398 300,398 C380,398 450,360 484,326 C504,342 532,350 558,344 C596,300 592,226 548,168 C508,100 430,58 326,58 Z'
    gy=gyri(5,20); from skimage.morphology import skeletonize; big=nd.zoom(gy,4,order=1); q=nd.distance_transform_edt(~skeletonize(big<0))/2; q=nd.gaussian_filter(q,2)[::2,::2]; gy=2*np.clip(1-np.exp(-(q/3.4)**1.5),0,1)-1
    cols={'f':'#3f86e6','p':'#4fb63f','o':'#cf463f','t':'#e58a3c'}; M={}
    base=np.zeros((540,640)); lob={}
    for k,d in BR.items(): lob[k]=mask(d,0,0,640,540,1)
    dl=np.min([nd.distance_transform_edt(~lob[k])+nd.distance_transform_edt(lob[k]) for k in lob],0)
    def disp(X,Y):
        yi=np.clip(Y.astype(int),0,539); xi=np.clip(X.astype(int),0,639)
        return nd.map_coordinates(gy,[np.clip(Y,0,539),np.clip(X,0,639)],order=1)*8-10*np.exp(-(dl[yi,xi]/4.5)**2)
    o=inflate(whole,None,120,0,1,disp=disp)
    names=list(BR); near=np.stack([nd.distance_transform_edt(~lob[k]) for k in names]).argmin(0)
    ca=o.data.color_attributes.new('c','FLOAT_COLOR','POINT'); n=len(o.data.vertices); co=np.empty(n*3); o.data.vertices.foreach_get('co',co); co=co.reshape(-1,3); xi=np.clip((co[:,0]*S).astype(int),0,639); yi=np.clip((-co[:,1]*S).astype(int),0,539)
    pal=np.array([hexc(cols[k]) for k in names]); flesh=np.array(hexc('#e8a59b')); gv=gy[yi,xi]; mix=.86; c=pal[near[yi,xi]]*mix+flesh*(1-mix); c[:,:3]*=(.42+.62*np.clip(gv*.5+.5,0,1))[:,None]; c[:,3]=1; ca.data.foreach_set('color',c.ravel().astype('f'))
    m=mat('#ffffff',.36,.35,(1,.35,.25),coat=.45,bump=.25,bs=14); nt=m.node_tree; vc=nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name='c'; nt.links.new(vc.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color']); o.data.materials.append(m)
    stem=mat('#e3bf7c',.4,.4,coat=.4,bump=.35,bs=10); inflate('M340,372 C366,410 372,470 362,526 L424,526 C426,470 428,420 424,376 Z',stem,36,-10,1)
    cb=mat('#9a74cc',.38,.35,coat=.45,bump=.2,bs=14)
    inflate('M392,372 C400,340 520,326 556,352 C566,400 500,452 440,440 C408,434 390,408 392,372 Z',cb,62,4,1.6,disp=lambda X,Y:5.5*np.sign(np.sin((Y+.0009*(X-470)**2*2+.05*(X-470))/9.5*6.283*.5))*abs(np.sin((Y+.0009*(X-470)**2*2+.05*(X-470))/9.5*6.283*.5))**.6)
    render('brain',1200,64)

def fishmesh(dead=False,x=0,y=0,z=0,sc=1,flip=1):
    body='M-62,2 C-48,-14 -24,-27 6,-26 C34,-24 52,-10 68,-5 L68,7 C50,12 30,24 4,25 C-26,25 -50,14 -62,2 Z'
    sk=mat('#c98236' if not dead else '#8d9288',.28,.2,coat=.6,bump=.55,bs=26,kind='voronoi',col2='#8a4a16' if not dead else '#6b6f66',cs=1.3); fin=mat('#d8632c' if not dead else '#8a857a',.45,.3,bump=.5,bs=18); wh=mat('#f4f1e6',.2,coat=1); bk=mat('#0b0b0b',.08,coat=1); objs=[]
    objs.append(inflate(body,sk,15,0,1.6))
    for d,zz in(('M62,-3 L104,-32 C98,-14 96,-4 99,2 C96,10 98,20 104,34 L62,6 Z',0),('M-16,-22 C-4,-48 22,-46 40,-34 L46,-16 L0,-20 Z',0),('M4,20 L18,42 C26,40 30,30 30,18 Z',0),('M34,14 L50,30 L52,8 Z',0),('M-22,4 C-10,2 6,12 10,22 C-6,24 -20,16 -22,4 Z',13)):
        o=inflate(d,fin,2.6 if zz==0 else 2,zz,2); objs.append(o)
    for s_ in(1,): objs+= [ball(-44,-4,9,5,wh,sz=.6),ball(-45,-4,11.4,3,bk,sz=.6)]
    e=bpy.data.objects.new('e',None); g.s.collection.objects.link(e)
    for o in objs: o.parent=e
    e.location=V(x,y,z); e.scale=(sc*flip,sc*(-1 if dead else 1),sc); e.rotation_euler=(.12,random.uniform(-.3,.3),random.uniform(-.06,.06)); return e
def pond(n):
    random.seed(4); scene(640,420,persp=11,key=1.3 if n<5 else 1,fill=.5,rim=.8,world='#d6e8f7',ws=.8,keypos=(-.5,1.3,.7))
    soil=mat('#7a5232',.95,bump=1,bs=6,col2='#4c301b',cs=2.2,detail=12); 
    slab('M-60,146 C80,146 110,168 150,230 C200,320 260,384 700,392 L700,470 L-60,470 Z',soil,-420,0,3)
    peb=mat('#9b8f80',.8,bump=.5,bs=8,col2='#6d6257',cs=3)
    for _ in range(46):
        x=random.uniform(-10,640); yb=230 if x<150 else 0
        yy=random.uniform(400,418) if x>300 else random.uniform(260,410); 
        if x<230 and yy<190+x: yy=random.uniform(300,410)
        if x>150 and x<330 and yy<395: x-=140
        ball(max(0,x),yy,0,random.uniform(2,7),peb,1.3,.8,.5,random.uniform(0,90),2)
    gr=[mat(c,.6,.3,(.4,1,.2)) for c in('#4f8f2c','#6fae38','#3c7524')]
    def blade(x,y,z,h,l,m,w=1.7): tube([(x+l*t*t,y-h*t,z) for t in np.linspace(0,1,6)],lambda t:w*(1-t)+.15,m,bev=1)
    for _ in range(1500):
        z=random.uniform(-240,4); x=random.uniform(-40,132); blade(x,float(np.interp(x,[-60,20,60,100,120,135,150],[149,152,158,176,190,208,232])),z,random.uniform(12,30),random.uniform(-9,9),random.choice(gr))
    # reeds at the edge
    for _ in range(26): blade(random.uniform(128,176),205+random.uniform(-10,20),random.uniform(-160,-4),random.uniform(80,130),random.uniform(-14,18),gr[random.randrange(3)],2.6)
    if n<4:
        wd=[mat(c,.5,.4,(.4,1,.2)) for c in(('#3f8a3a','#5aa544') if n<3 else ('#a38a35','#86702c'))]
        for bx in(262,318,350,470,566,610):
            for k in range(5 if n<3 else 3):
                x=bx+random.uniform(-14,14); z=random.uniform(-170,-20); ht=random.uniform(70,150)*(1 if n<3 else .7); ph=random.uniform(0,6); m=random.choice(wd); P=[(x+9*math.sin(ph+t*5)*t+ (0 if n<3 else 34*t*t),392-ht*t,z) for t in np.linspace(0,1,14)]; tube(P,1.6,m,bev=2)
                for t in range(2,14):
                    for sgn in(-1,1): q=P[t]; tube([(q[0],q[1],q[2]),(q[0]+sgn*8,q[1]-7,q[2]+3),(q[0]+sgn*17,q[1]-8,q[2]+3)],lambda t:2.6*math.sin(math.pi*min(.95,t+.15)),m,bev=1)
    if n>=2:
        al=[mat(c,.5,.5,(.4,1,.2),bump=.8,bs=14) for c in(('#5fae2e','#7fc43c','#3f8a26') if n<4 else ('#7d8a2c','#5f6a22','#8a7a30'))]; a=ball(-900,0,0,7,al[0],1,.55,1,sub=2)
        for m in al:
            a=ball(-900,0,0,7,m,1.2,.5,1.1,sub=2); copies(a,[(random.uniform(140,660),177+random.uniform(-2,[0,0,3,16,17,14][n]),random.uniform(-300,2),random.uniform(.5,1.4),random.uniform(0,40)) for _ in range([0,0,110,420,420,300][n])])
        if n>=3:
            for _ in range(70): x=random.uniform(170,640); tube([(x+3*math.sin(t*7),184+t*random.uniform(20,46),random.uniform(-60,-2)) for t in np.linspace(0,1,7)],lambda t:1.4*(1-t)+.2,random.choice(al),bev=1)
    if n<5: random.seed(3); fishmesh(x=390,y=262,z=-40,sc=.78); fishmesh(x=520,y=318,z=-70,sc=.66,flip=-1 if n<4 else 1)
    else: random.seed(3); fishmesh(True,360,190,-6,.78); fishmesh(True,506,192,-20,.7,-1)
    a=arr(render(px=1100,spp=48,raw=True)); H,W=a.shape[:2]; y,x=np.mgrid[0:H,0:W]; y=y/H*420; x=x/W*640; al_=a[...,3:]; a[...,:3]=np.clip(a[...,:3],0,1)**.82
    sky=lin(hx('#7fb8e6'),hx('#eaf4fa'),np.clip(y/175,0,1)); cl=np.clip(noise2((H,W),40,7,5)-.5,0,1)[...,None]*.5; sky=sky*(1-cl)+cl
    T=[None,('#5fc3df','#0c5f8a'),('#6fc7b4','#17645a'),('#4f8f4a','#1c3f22'),('#6e7a3c','#2b2c14'),('#5d6350','#23251c')][n]; d=np.clip((y-176)/214,0,1)
    sea=lin(hx(T[0]),hx(T[1]),d**.8)
    ang=(x-200)/(y+200); ray=nd.gaussian_filter1d(np.random.default_rng(2).normal(size=900),6); ray/=ray.std(); r=np.interp((ang+1.2)*300,np.arange(900),ray); sea+=(np.clip(r,0,2)*[0,.16,.07,.015,.01,.01][n]*(1-d)**1.5)[...,None]
    if n>=4: mu=noise2((H,W),18,3,4); sea*= (1+.09*mu)[...,None]
    bgm=np.where((y>177)[...,None],sea,sky); wat=mask('M118,177 L640,177 L640,391 C260,391 200,320 150,230 C140,206 128,190 118,177 Z',0,0,W,H,W/640.0); wat=nd.gaussian_filter(wat.astype(float),1)[...,None]
    fog=[0,.24,.32,.5,.55,.42][n]+.12*d; c=a[...,:3]; tint=hx(T[0])*.45+.62; c2=(c*tint)*(1-fog[...,None])+sea*fog[...,None]; c=c*(1-wat)+c2*wat; out=bgm*(1-al_)+c*al_
    ln_=np.exp(-((y-177-1.3*np.sin(x/14)-.8*np.sin(x/5.3))/1.3)**2)*(x>124)*(.75 if n<3 else .15); out=out*(1-ln_[...,None])+ln_[...,None]
    save(img(out),'pond%d'%n,78)
if __name__=='__main__':
    for a in sys.argv[1:]: eval(a)
