from kit import *
import sys, json
def J(k): return json.load(open(f'/tmp/bl/{k}.json'))
def nm(col,rough=.35,sss=.45,coat=.4,bump=.3,bs=12,**k): return mat(col,rough,sss,coat=coat,bump=bump,bs=bs,**k)
def sweep(P,a,b,m,z=0,cyc=False,n=20,sq=2.6,wob=None):
    """A folded sheet: a = half thickness in the picture, b = half depth into it."""
    P=np.array(P,float); 
    if cyc and np.allclose(P[0],P[-1],atol=.5): P=P[:-1]
    t=(np.roll(P,-1,0)-np.roll(P,1,0)) if cyc else np.gradient(P,axis=0); t/=np.linalg.norm(t,axis=1)[:,None]+1e-9; N=np.c_[-t[:,1],t[:,0]]; L=len(P); th=np.linspace(0,2*np.pi,n,endpoint=False); c=np.sign(np.cos(th))*abs(np.cos(th))**(2/sq); s_=np.sign(np.sin(th))*abs(np.sin(th))**(2/sq); v=[]
    for i in range(L):
        e=1 if cyc else math.sqrt(max(.004,1-max(0,1-min(i,L-1-i)*np.linalg.norm(P[1]-P[0])/a)**2)); zz=z+(wob(i/L) if wob else 0)
        for k in range(n): v.append(V(P[i][0]+N[i][0]*a*e*c[k],P[i][1]+N[i][1]*a*e*c[k],zz+b*(.55+.45*e)*s_[k]))
    f=[]; R=L if cyc else L-1
    for i in range(R):
        q=(i+1)%L
        for k in range(n): f.append((i*n+k,i*n+(k+1)%n,q*n+(k+1)%n,q*n+k))
    if not cyc: f+= [tuple(range(n)),tuple(range((L-1)*n,L*n))]
    o=obj(v,f,m); fixn(o); return o
def ell(c,r,a=0,n=90):
    t=np.linspace(0,2*np.pi,n); k=math.radians(a); x=r[0]*np.cos(t); y=r[1]*np.sin(t); return np.c_[c[0]+x*math.cos(k)-y*math.sin(k),c[1]+x*math.sin(k)+y*math.cos(k)]
def inset(P,d):
    """Shrink an outline by d all round."""
    P=np.array(P,float); x0,y0=P.min(0)-8; w,h=(P.max(0)-P.min(0)+16)*2; M=skd.polygon2mask((int(h),int(w)),np.c_[(P[:,1]-y0)*2,(P[:,0]-x0)*2]); D=nd.gaussian_filter(nd.distance_transform_edt(M)/2,1.2); c=max(measure.find_contours(D,d),key=len); return np.c_[c[:,1]/2+x0,c[:,0]/2+y0]
def two(inn,rim,out=None): 
    a,b,c=lc(inn),lc(rim),lc(out or rim); return lambda X,Y,Z,f,i:np.where((i&~f)[:,None],a,np.where(f[:,None],b,c))
def eb(it,z,sz,m,k=1,sub=4): return ball(it['c'][0],it['c'][1],z,1,m,it['r'][0]*k,it['r'][1]*k,sz,it['a'],sub)
def ringpipe(x,y,r,w,m,z0,z1): [tube([(x+r*math.cos(t),y+r*math.sin(t),z) for t in np.linspace(0,6.283,30)],w,m,cyc=True,bev=6) for z in np.arange(z1,z0,-w*1.1)]
def mito(o,i,z,dp,cut=0):
    m=nm('#ffffff',bump=.2); carve(o['p'],m,dp,z,1.3,cut,[(i['p'],dp*.72)],two('#ffe0a3','#d9752a','#e08a3c'))
def nucleus(c,R,z,Rn,cn,cut=12,ry=None,res=.7):
    m=nm('#ffffff',bump=.3,bs=10); ry=ry or R; dp=min(R,ry)*.85; carve(ell(c,(R,ry)),m,dp,z,res,cut,[(ell(c,(R*.93,ry*.93)),dp*.86)],two('#8ea4e6','#e2e9fb','#5f78c8')); ball(cn[0],cn[1],z+cut-dp*.35,Rn,nm('#4b2f94',bump=.7,bs=14))
def animal():
    random.seed(1); D=J('animal-cell'); scene(920,740,key=1.35,fill=.8,rim=1.1)
    m=nm('#ffffff',bump=.25,bs=5); P=np.array(D[0]['p']); carve(P,m,130,-10,.5,14,[(inset(P,9),112)],two('#f7dcb8','#d99a63','#d08f5a'))
    nucleus((430,350),122,-14,37,(420,346),cut=26)
    ch=nm('#5c78cf',bump=.6,bs=16)
    for it in D[12:17]: q=np.array(it['p']); tube(np.c_[q,-34+10*np.sin(np.linspace(0,7,len(q)))],5.5,ch,bev=8)
    for _ in range(16): 
        a=random.uniform(0,6.28); r=random.uniform(45,95); w=[(430+r*math.cos(a)+16*t*math.cos(a*3+t*2),350+r*math.sin(a)+20*t*math.sin(a*2+t*3),-62+random.uniform(0,14)) for t in np.linspace(-1,1,14)]; tube(w,3.4,ch,bev=5)
    po=nm('#b9c8f2'); [eb(it,8,7,po,1,3) for it in D[4:12]]
    er=nm('#8a6fd6',bump=.25,bs=10); rb=mat('#5b3a2a',.4,.2,coat=.4,bump=.6,bs=20)
    for k,it in enumerate(D[18:21]): sweep(it['p'],7,36,er,-14+4*k)
    for it in D[21:52]+D[52:]: 
        if it['f']=='grib': ball(*it['c'],random.uniform(16,26),it['r'][0]*1.05,rb,sub=2)
    se=nm('#3aa7ab',bump=.2); 
    for k,it in enumerate(D[52:57]): q=np.array(it['p']); tube(np.c_[q,2+9*np.sin(np.linspace(0,8,len(q))+k)],7,se,bev=12)
    go=nm('#e0559a',bump=.2); 
    for k,it in enumerate(D[57:62]): sweep(it['p'],6.6,34-k*2,go,-8)
    vs=nm('#ee78b2',coat=.8,bump=0); [ball(*it['c'],4,it['r'][0],vs) for it in D[62:68]]
    mito(D[68],D[69],-6,34,14); mito(D[70],D[71],-6,26,10); mito(D[72],D[73],-6,26,10)
    ball(*D[74]['c'],-4,D[74]['r'][0],nm('#8fc13c',alpha=.8,coat=.8)); [ball(*it['c'],20,it['r'][0]*1.1,nm('#4d7a16')) for it in D[75:79]]
    ce=nm('#e6cf86',bump=.1); q=np.array(D[79]['p']); (x0,y0),(x1,y1)=q.min(0),q.max(0)
    for a in np.linspace(0,6.283,9,endpoint=False): cy=(y0+y1)/2+math.cos(a)*(y1-y0)*.4; cz=4+math.sin(a)*(y1-y0)*.4; [tube([(x0,cy+j*3.2*math.cos(a+1),cz+j*3.2*math.sin(a+1)),(x1,cy+j*3.2*math.cos(a+1),cz+j*3.2*math.sin(a+1))],2.2,ce,bev=5) for j in(-1,0,1)]
    c=D[84]; 
    for a in np.linspace(0,6.283,9,endpoint=False): [tube([(c['c'][0]+(c['r'][0]*.78)*math.cos(a)+j*4*math.cos(a+1.2),c['c'][1]+c['r'][0]*.78*math.sin(a)+j*4*math.sin(a+1.2),z) for z in(-24,20)],2.4,ce,bev=5) for j in(-1,0,1)]
    render('animalcell',1300,30)
def chlor(it,rects,z=0,s=1):
    m=nm('#ffffff',bump=.2); carve(ell(it['c'],it['r'],it['a']),m,it['r'][1]*.95,z,1.4,6,[(ell(it['c'],(it['r'][0]*.88,it['r'][1]*.80),it['a']),it['r'][1]*.7)],two('#bfe88f','#4f9f3a','#3f8f33'))
    g_=[bpy.data.materials['g1'],bpy.data.materials['g2']]
    for k,r in enumerate(rects):
        q=np.array(r['p']); c=(q.max(0)+q.min(0))/2; L=np.ptp(q@np.array([math.cos(math.radians(it['a'])),math.sin(math.radians(it['a']))])); ball(c[0],c[1],z+2,1,g_[k%2],L*.52,2.7*s,L*.5,it['a'],3)
def plant():
    random.seed(2); D=J('plant-cell'); scene(900,650,key=1.35,fill=.8,rim=1.1)
    for i,c in((1,'#2f9a3c'),(2,'#58bf4e')): m=nm(c); m.name='g%d'%i
    w=nm('#ffffff',bump=.7,bs=6); O='M68,42 L832,42 Q868,42 868,78 L868,572 Q868,608 832,608 L68,608 Q32,608 32,572 L32,78 Q32,42 68,42 Z'; H='M88,60 L812,60 Q850,60 850,98 L850,552 Q850,590 812,590 L88,590 Q50,590 50,552 L50,98 Q50,60 88,60 Z'
    carve(O,w,60,-20,.6,44,[(H,56,18)],two('#eef2cf','#7fbf55','#6cae46'),flat=24)
    sweep(inset(np.array(D[5]['p']),2)[::2],3,30,nm('#c98a4a'),-6,cyc=True)
    pl=nm('#a3703a'); 
    for y,x0,x1 in((220,28,72),(420,828,872)): box(x0,y-7,x1-x0,14,nm('#f0eecb'),14,28,2); [tube([(x0,y+j,29),(x1,y+j,29)],1.6,pl) for j in(-3.5,3.5)]
    inflate(D[6]['p'],mat('#8fd0f0',.06,.2,coat=1,alpha=.62,bump=.06,bs=3),58,-6,.6); sweep(np.array(D[6]['p'])[::2],3.2,16,nm('#2f8fbf',coat=.8),0,cyc=True)
    nucleus((152,372),58,-8,20,(146,362),cut=14,ry=72,res=1.1)
    cur=None; R=[]; L=[]
    for it in D[11:195]:
        if it['f']=='pchl': cur=it; L.append((it,[]))
        elif it['t']=='rect': L[-1][1].append(it)
    for it,r in L: chlor(it,r,2)
    mito(D[195],D[196],2,14,6); mito(D[197],D[198],2,14,6)
    st=nm('#f2ede0',coat=.7,bump=.15); eb(D[199],2,18,st); rb=mat('#5b3a2a',.4,.2,coat=.4)
    for _ in range(46): 
        a=random.uniform(0,6.28); x=450+random.uniform(-370,370); y=random.choice((random.uniform(84,128),random.uniform(530,562))); ball(x,y,-14,3,rb,sub=2)
    render('plantcell',1250,30)
def leaf():
    random.seed(3); D=J('leaf'); scene(900,700,key=1.45,fill=.7,rim=1,persp=18)
    ep=nm('#e2eec0',.25,.5,coat=.6,bump=.12,bs=7,sssr=(.6,1,.4)); pa=[nm(c,.28,.5,coat=.6,bump=.15,bs=9,sssr=(.4,1,.2)) for c in('#9fd07a','#93c86e','#a9d886')]; ch=nm('#2f8f35',coat=.5,bump=.3,bs=20); nu=nm('#5e79cf',coat=.6); back=mat('#dfeccb',.9); box(62,70,776,496,back,-140,-110,0)
    wax=mat('#e9c95a',.08,.3,coat=1); 
    def bb(it): q=np.array(it['p']); return q.min(0),q.max(0)
    for it in D:
        z=0
        if it['t']=='rect' and it['f']=='lepi': 
            (a,b),(c,d)=bb(it); 
            for z in(-62,0): box(a+1,b+1,c-a-2,d-b-2,ep,z-28,z+26,11,seg=5)
        elif it['t']=='rect' and it['f']=='lpal':
            (a,b),(c,d)=bb(it); r=(c-a)/2; 
            for z in(-52,0): m=random.choice(pa); tube([((a+c)/2,b+r,z),((a+c)/2,(b+d)/2,z),((a+c)/2,d-r,z)],r-1,m,bev=14); ball((a+c)/2,b+r,z,r-1,m); ball((a+c)/2,d-r,z,r-1,m)
        elif it['f']=='lspo': 
            m=random.choice(pa); eb(it,0,it['r'][1]*.9,m); eb(dict(it,c=[it['c'][0]+random.uniform(-20,20),it['c'][1]+random.uniform(-14,14)]),-72,it['r'][1],m)
        elif it['f']=='lnuc': ball(*it['c'],17,7,nu,sub=3)
    spo=[it for it in D if it['f'] in('lspo',)]; pals=[bb(it) for it in D if it['f']=='lpal' and it['t']=='rect']
    for it in D:
        if it['f']!='lchl': continue
        x,y=it['c']; z=None
        for (a,b),(c,d) in pals:
            if a<=x<=c and b<=y<=d: u=(x-(a+c)/2)/((c-a)/2); z=(c-a)/2*math.sqrt(max(.1,1-min(1,abs(u))**2)); 
        if z is None:
            for s_ in spo:
                q=((x-s_['c'][0])/s_['r'][0])**2+((y-s_['c'][1])/s_['r'][1])**2
                if q<1.15: z=s_['r'][1]*.9*math.sqrt(max(.08,1-q))
        eb(it,z if z is not None else 22,5,ch,1.08,3)
    v=D[415]; o=nm('#f3ecb6',bump=.2); eb(v,-70,60,o); 
    for it in D[416:438]: 
        for z in(-44,0): eb(it,z,20,nm('#e6e3a4',.3,coat=.5) if z==-44 and it is D[416] else bpy.data.materials[-1],.97,3)
    xy=nm('#a8322a',.35,.2,coat=.4); dk=mat('#d9edf7',.5)
    for a,b in zip(D[438:452:2],D[439:452:2]): ringpipe(*a['c'],a['r'][0],3.6,xy,-44,16); ball(*a['c'],-30,a['r'][0],dk,sz=.2)
    ph=nm('#5b8fdc',.3,.4,coat=.6); [ball(*it['c'],4,it['r'][0]*.98,ph,sz=1.4,sub=3) for it in D[452:482] if it['f']=='lphl']; c2=nm('#34589f'); [ball(*it['c'],14,it['r'][0],c2,sub=3) for it in D[452:482] if it['f']=='#5f86c9']
    for i in(482,486): inflate(D[i]['p'],nm('#74b84c',.28,.5,coat=.6,bump=.15,sssr=(.4,1,.2)),17,6,2)
    for i in(483,487): tube(np.c_[np.array(D[i]['p']),np.full(len(D[i]['p']),20)],2.6,nm('#2c6a26'))
    for it in D[482:490]:
        if it['f']=='lchl': eb(it,22,5,ch,1.05,3)
    for i,r in((490,5.5),(492,4)): 
        q=np.array(D[i]['p']); g_=np.linalg.norm(np.diff(q,axis=0),axis=1); cutp=np.nonzero(g_>12)[0]; s0=0
        for e in list(cutp+1)+[len(q)]: sweep(q[s0:e],r,58,wax,-24) if e-s0>2 else None; s0=e
    render('leaf',1300,30)
def digest():
    random.seed(4); D=J('digestive'); scene(800,1010,key=1.35,fill=.75,rim=1.1); P=lambda i:np.array(D[i]['p']); wet=dict(rough=.28,sss=.4,coat=.65)
    pk=mat('#d97a80',bump=.3,bs=7,**wet); tube(np.c_[P(0),np.linspace(0,-6,len(P(0)))],16,pk,bev=16); tube([(432,18,0),(432,22,0)],17,pk,bev=16); tube([(432,16,0),(432,17.5,0)],12,mat('#5e1f2a',.5),bev=12)
    nn=noise2((1010,800),6,4,2); inflate(D[3]['p'],mat('#e3b84f',bump=.4,bs=10,**wet),18,-6,1,disp=lambda X,Y:3.2*nd.map_coordinates(nn,[np.clip(Y,0,1009),np.clip(X,0,799)],order=1))
    co=mat('#d78a62',bump=.35,bs=7,**wet); q=P(14); tube(np.c_[q,np.full(len(q),-20)],[lambda t:23+2.5*math.sin(t*16)][0],co,bev=16); tube([(398,949,-20),(398,953,-20)],16,mat('#4a1f12',.5),bev=12)
    H=D[15:46]
    for it in H: eb(it,-8,30,co,1.02)
    tk=P(46); tube(np.c_[tk,np.full(len(tk),21)],3,mat('#f3cdae',.3,.4,coat=.6)); q=P(48); tube(np.c_[q,np.full(len(q),-8)],7.4,co,bev=10)
    si=mat('#e58a8c',bump=.3,bs=9,**wet); q=P(49); L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))]; t=np.linspace(0,1,900); Q=np.c_[np.interp(t*L[-1],L,q[:,0]),np.interp(t*L[-1],L,q[:,1]),12+18*np.clip(t*4,0,1)+5*np.sin(t*60)]; tube(Q,lambda u:15.8+.35*math.sin(u*L[-1]/2.6),si,bev=14)
    li=mat('#8e3626',bump=.18,bs=8,**wet); fz=P(51); 
    def ld(X,Y): 
        d=np.min(np.hypot(X[...,None]-fz[:,0],Y[...,None]-fz[:,1]),-1); return -9*np.exp(-(d/5)**2)
    inflate(D[50]['p'],li,62,10,.5,disp=ld); gr=mat('#7fa62f',**wet); q=P(52); tube(np.c_[q,np.full(len(q),26)],4.4,gr); eb(D[53],34,18,gr)
    fo=[P(i) for i in(55,56,57)]
    def sd(X,Y): return sum(-5*np.exp(-(np.min(np.hypot(X[...,None]-f[::2,0],Y[...,None]-f[::2,1]),-1)/6)**2) for f in fo)+1.2*noise2(X.shape,9,3,2)
    inflate(D[54]['p'],mat('#dc7f86',bump=.25,bs=7,**wet),52,16,.6,disp=sd); render('digestive',1100,30)
def lungs():
    random.seed(5); D=J('gas-exchange'); scene(860,1080,key=1.35,fill=.8,rim=1.1); P=lambda i:np.array(D[i]['p']); wet=dict(rough=.32,sss=.45,coat=.5)
    mu=mat('#b5463d',bump=.5,bs=9,**wet); st=mat('#e39a8a',**wet); bo=mat('#efe3c4',.45,.3,coat=.3,bump=.3,bs=10); mw=mat('#c9796a',.6,bump=.8,bs=24)
    for i in(0,53): q=P(i); sweep(q,16,26,mu,-20)
    for it in D[1:106]:
        if it['s']=='#e58d7f': a,b=np.array(it['p'][0]),np.array(it['p'][-1]); tube([(*(a+(b-a)*t),-20+26*math.sin(math.pi*t)**.6) for t in np.linspace(.02,.98,9)],1.5,st,bev=3)
        elif it['f']=='gbone': eb(it,-6,34,bo,1.05)
        elif it['f']=='#dba89a': eb(it,24,6,mw,1)
    m=mat('#ffffff',bump=.9,bs=16,**wet); 
    for i in(106,107):
        q=P(i); L_=max([q],key=len); carve(q,m,78,-30,.5,20,[(inset(q,8),62)],two('#e48f93','#f7cfc9','#d9777d')); sweep(inset(q,-0+.6)[::3],2.6,30,mat('#fbe3dc',.25,.4,coat=.8),-6,cyc=True)
    air=mat('#b9cdd8',.28,.3,coat=.7,bump=.12,bs=10); 
    from matplotlib.path import Path as MP; LP=[MP(inset(P(i),13)) for i in(106,107)]
    for it in D[111:331]:
        q=np.array(it['p'])
        if it['w']<9 and not any(l.contains_point(q[-1]) for l in LP): continue
        tube(np.c_[q,np.full(len(q),-8)],max(1.5,it['w']/2),air,bev=8 if it['w']>8 else 4)
        if it['w']>4: ball(*q[-1],-8,it['w']/2*.98,air,sub=2)
    for i in(331,332,333,334): q=P(i); tube(np.c_[q,np.full(len(q),0 if i>332 else -3)],D[i]['w']/2,air,bev=20)
    ca=mat('#f4f8fa',.22,.4,coat=.9); 
    for i in range(337,353):
        if D[i]['f']=='none' and D[i]['w']>8: q=P(i); mx=(q[0][0]+q[-1][0])/2; hw=abs(q[-1][0]-q[0][0])/2+.01; tube([(x,y,30.5*math.sqrt(max(0,1-min(1,abs((x-mx)/hw))**2))) for x,y in q],5,ca,bev=8)
    e=D[335]; tube([(e['c'][0],e['c'][1]-2,0),(e['c'][0],e['c'][1]+3,0)],30.5,air,bev=20); eb(D[336],8,24,mat('#1f2c36',.6),1)
    dm=mat('#a8342e',bump=.4,bs=8,**wet); sweep(P(353),13,60,dm,-20); 
    # the magnified cluster of alveoli
    c=D[355]; ball(*c['c'],-70,c['r'][0],mat('#fbf6f3',.8),sz=.05); tube([(*c['c'],-60)]*0 or [(c['c'][0]+c['r'][0]*math.cos(t),c['c'][1]+c['r'][0]*math.sin(t),-50) for t in np.linspace(0,6.283,90)],4,mat('#c8d0d6',.3,coat=.6),cyc=True); q=P(357); tube(np.c_[q,np.full(len(q),-20)],15,air,bev=16)
    sa=mat('#ee9a9d',bump=.35,bs=12,**wet); [ball(*it['c'],-10+random.uniform(-6,6),it['r'][0]*1.02,sa) for it in D[358:368]]
    for i,h in((368,'#7a4aa8'),(369,'#7a4aa8'),(370,'#2f6fd0'),(371,'#d3302e')): q=P(i); tube(np.c_[q,np.full(len(q),32)],5.4,mat(h,bump=.1,**wet),bev=10)
    render('lungs',1150,30)
def nephron():
    random.seed(6); D=J('nephron'); scene(860,920,key=1.35,fill=.8,rim=1.1); P=lambda i:np.array(D[i]['p']); w=dict(rough=.28,sss=.4,coat=.65,bump=.15,bs=8)
    ye=mat('#e8bd45',**w); br=mat('#d98a48',**w); bl=mat('#3f78cf',**w); pu=mat('#8a58b8',**w); rd=mat('#cf3230',**w); dk=mat('#4f0c0c',.5)
    q=P(3); tube(np.c_[q,-26+20*np.sin(np.linspace(0,3.14,len(q)))*0],5.6,bl,bev=10)
    for i in(4,5,6): q=P(i); t=np.linspace(0,1,len(q)); tube(np.c_[q,-26+54*np.sin(t*3.14)],3.6,pu,bev=8)
    q=P(7); tube(np.c_[q,np.zeros(len(q))],23,br,bev=20); [tube([(750,y,0),(750,y+3,0)],r,m,bev=20) for y,r,m in((78,23.6,br),(879,23.6,br),(75.5,17,mat('#57290a',.5)),(882,17,mat('#57290a',.5)))]
    q=P(12); tube(np.c_[q,8*np.sin(np.linspace(0,9,len(q)))],[lambda t:15.6+.5*math.sin(t*150)][0],ye,bev=18); q=P(13); tube(np.c_[q,np.zeros(len(q))],8.8,ye,bev=14); q=P(14); tube(np.c_[q,6*np.sin(np.linspace(0,8,len(q)))],13.8,ye,bev=18)
    m=nm('#ffffff',.3,bump=.25,bs=8,coat=.6); carve(ell((176,196),(88,88)),m,88,-12,.8,20,[(ell((172,196),(75,75)),72)],two('#fbf0c4','#e9c65a','#e0b544'))
    q=P(17); tube(np.c_[q,np.full(len(q),16)],13,rd,bev=14); q=P(20); tube(np.c_[q,np.full(len(q),16)],8.5,rd,bev=12); tube([(38,150,16),(41,150,16)],9.4,dk,bev=10); tube([(38,236,16),(41,236,16)],6,dk,bev=10)
    q=P(23); s_=np.linspace(0,1,len(q)); tube(np.c_[q,8+14*np.sin(s_*26)],6.6,rd,bev=12); c=np.array([172,196.]); 
    for k in range(3): 
        t=np.linspace(0,1,160); a=t*22+k*2; r=20+24*abs(np.sin(t*9+k)); tube(np.c_[c[0]+r*np.cos(a*.9+k),c[1]+r*np.sin(a*.8),-26+22*np.sin(t*17+k)],5.4,rd,bev=8)
    render('nephron',1150,30)
def neurone():
    random.seed(7); D=J('neurone'); scene(900,810,key=1.35,fill=.8,rim=1.1); P=lambda i:np.array(D[i]['p']); w=dict(rough=.3,sss=.45,coat=.55)
    go=mat('#e3ac42',bump=.35,bs=9,**w)
    for i in range(4,46):
        it=D[i]; q=P(i); r=it['w']/2; z={24:0,14.4:0,8.6:0}.get(it['w'],0); a,b=(q[0],q[-1]); k=.72; tube(np.c_[q,np.zeros(len(q))],lambda t,r=r:r*(.74+.36*t),go,bev=12); ball(*q[-1],0,r*1.1,go,sub=3); ball(*q[0],0,r*.74,go,sub=3)
    c=D[73]; m=nm('#ffffff',.3,coat=.55,bump=.35,bs=9); carve(ell(c['c'],(c['r'][0]*1.02,)*2),nm('#ffffff',.3,coat=.55,bump=.35,bs=9),c['r'][0]*.9,0,1,20,[(ell(c['c'],(c['r'][0]*.9,)*2),c['r'][0]*.8)],two('#f8dc97','#e3ac42','#dba237')); nucleus(D[75]['c'],D[75]['r'][0],-2,D[76]['r'][0],D[76]['c'],cut=16,res=1.4)
    q=P(46); q=np.r_[[q[0]+(np.array(c['c'])-q[0])*.12],q] if 0 else q; cc=np.array(c['c'],float); dv=(q[0]-cc)/np.linalg.norm(q[0]-cc); q=np.r_[[cc+dv*c['r'][0]*.96],q]; tube(np.c_[q,np.zeros(len(q))],lambda t:7+7*max(0,1-t*14),go,bev=12); my=mat('#8fc0ea',bump=.15,bs=8,**w); nn=mat('#5a48b0',**w)
    for i in(63,65,67,69,71): 
        q=P(i); 
        for r,k in((19,0),(15,.04),(11,.075)): 
            n=len(q); e=(q[-1]-q[0])*k; Q=np.r_[[q[0]-e],q,[q[-1]+e]]; tube(np.c_[Q,np.zeros(len(Q))],lambda t,r=r:r*min(1,(math.sin(math.pi*min(.985,max(.015,t)))+.02)**.22),my,bev=16)
        eb(D[i+1],14,9,nn,1.05)
    for i in(48,53,58): q=P(i); tube(np.c_[q,np.zeros(len(q))],5.6,go,bev=10)
    for i in(49,54,59): inflate(D[i]['p'],go,14,0,2)
    vv=mat('#d9486e',**w); [ball(*it['c'],14,it['r'][0]*1.15,vv,sub=3) for it in D[48:63] if it['t']=='circle']
    mu=mat('#b5403c',bump=.5,bs=6,**w); q=P(0); a,b=q.min(0),q.max(0)
    for k in range(6): 
        for l in(0,1): u=(k+.5*l)/6; tube([(a[0]+(b[0]-a[0])*t,a[1]+7+u*(b[1]-a[1]-14)+10*(abs(t-.5)*2)**2-3,(-6 if l else 5)+0*t) for t in np.linspace(0,1,30)],lambda t:6.4+.35*math.sin(t*190),mu,bev=10)
    render('neurone',1200,30)
def chloroplast():
    random.seed(8); D=J('chloroplast'); scene(640,440,key=1.4,fill=.8,rim=1.1); o=nm('#ffffff',bump=.25,bs=6,sssr=(.4,1,.2)); c=(320,221)
    carve(ell(c,(270,152)),o,110,0,.9,16,[(ell(c,(258,141)),98)],two('#8fce62','#4c9c38','#3b8a30')); carve(ell(c,(255,138)),nm('#ffffff',bump=.25,bs=6),94,0,.9,20,[(ell(c,(246,130)),84)],two('#dcf3b8','#79bf4e','#79bf4e'))
    g_=[nm(q,.3,.4,coat=.6,bump=.12,bs=9,sssr=(.4,1,.2)) for q in('#3a9a3c','#2f8733')]
    for k,it in enumerate(i for i in D if i['f']=='kb-green'): eb(it,-14,38,g_[k%2],1,4); 
    for it in D[3:7]: sweep(it['p'],3.6,22,g_[0],-16)
    eb(D[53],4,20,nm('#f3ecda',coat=.7,bump=.1)); rb=mat('#3c2a22',.4,coat=.5,bump=.6,bs=20); [ball(*it['c'],6,it['r'][0],rb,sub=3) for it in D[54:58]]
    q=np.array(D[58]['p']); tube(np.c_[q,8+4*np.sin(np.linspace(0,9,len(q)))],2.6,nm('#8a63d8',coat=.7)); ball(*D[59]['c'],8,D[59]['r'][0],nm('#f0bb22',coat=1,bump=0))
    for _ in range(60): a=random.uniform(0,6.28); r=random.random()**.5; ball(320+225*r*math.cos(a),221+112*r*math.sin(a),-46,random.uniform(2,3.4),rb,sub=2)
    render('chloroplast',1150,30)
def mitochondrion():
    random.seed(9); D=J('mitochondrion'); scene(640,420,key=1.4,fill=.8,rim=1.1); q=np.array(D[1]['p']); q[:,1]=80+(q[:,1]-80)*1.03
    carve(q,nm('#ffffff',bump=.4,bs=8),112,0,.9,16,[(inset(q,10),100)],two('#f3a765','#d9702a','#cf6a28')); p=np.array(D[2]['p']); slab(p,nm('#ffe7b0',.5,bump=.3,bs=9),-60,-52,1); sweep(p,4,44,nm('#e2792e',.3,coat=.55,bump=.25,bs=10),-22,cyc=True)
    rb=mat('#3c2a22',.4,coat=.5,bump=.6,bs=20); [ball(*it['c'],8,it['r'][0],rb,sub=3) for it in D[3:8]]; q=np.array(D[8]['p']); tube(np.c_[q,10+4*np.sin(np.linspace(0,9,len(q)))],2.8,nm('#8a63d8',coat=.7))
    render('mitochondrion',1150,30)
def rootstem():
    random.seed(10); D=J('rootstem'); scene(640,380,key=1.5,fill=.8,rim=1,persp=14); w=dict(rough=.35,sss=.45,coat=.4)
    cy=lambda it,z,m,k=.98,dz=1.1:ball(*it['c'],z,it['r'][0]*k,m,sz=dz,sub=3)
    def disc(c,r,m,z0,z1): slab(ell(c,(r,r),0,120),m,z0,z1,2)
    c1,c2=D[0],D[192]; disc(c1['c'],c1['r'][0],mat('#b9895a',.6,bump=.8,bs=9),-60,-2); disc(c2['c'],c2['r'][0],mat('#cfe6ae',.5,bump=.4,bs=9),-60,-4)
    hr=mat('#d9bd8c',.4,.5); 
    for it in D[1:11]: a,b=np.array(it['p'][0]),np.array(it['p'][-1]); v=b-a; tube([(*a,-10),(*(a+v*.6),-9),(*(a+v*1.05+np.array([v[1],-v[0]])*.12),-6)],3.4,hr,r2=2.4,bev=8)
    n=52; ep=mat('#c08a56',bump=.4,bs=12,**w)
    for k in range(n): a=6.2832*k/n; ball(c1['c'][0]+(c1['r'][0]-6)*math.cos(a),c1['c'][1]+(c1['r'][0]-6)*math.sin(a),-1,1,ep,6,8.6,7,math.degrees(a),3)
    cr=[mat(q,bump=.2,bs=14,**w) for q in('#f2e2b6','#ecd9a6','#f6eac6')]
    for it in D[12:174]: cy(it,-1,random.choice(cr)) if it['t']=='circle' else 0
    en=D[174]; m=mat('#8b6bd6',**w); N=26; R=en['r'][0]
    for k in range(N): a=6.2832*k/N; ball(en['c'][0]+R*math.cos(a),en['c'][1]+R*math.sin(a),1,1,m,5,5.4,7,math.degrees(a),3)
    disc(D[175]['c'],D[175]['r'][0],mat('#e9ecc6',.6,bump=.6,bs=20),-20,1); xy=mat('#b0302a',**w); ph=mat('#4a86dc',**w)
    for it in D[176:192]+D[194:]:
        if it['s']=='#8a1c1c': ringpipe(*it['c'],it['r'][0],max(1.4,it['w']*.5),xy,-4,6); ball(*it['c'],1.4,it['r'][0],mat('#5e1512',.7) if it is D[176] else bpy.data.materials[-1],sz=.1,sub=2)
        elif it['t']=='ellipse' and it['f']=='kb-blue': eb(it,1,7,ph,1,3)
        elif it['t']=='path' and it['f']=='#fffdf0': slab(it['p'],mat('#f5ecc4',.5,bump=.5,bs=20),-6,-1,1)
        elif it['t']=='path' and it['f']=='#9ca3af': inflate(it['p'],mat('#8d95a3',.5,bump=.8,bs=30),5,0,3)
        elif it['t']=='path' and it['s']=='#58b04a': sweep(it['p'],2.1,5,mat('#3fa53c',**w),2)
        elif it['t']=='circle' and it['f']=='kp-cream': cy(it,-1,random.choice(cr))
    gp=mat('#4f9a3a',bump=.3,bs=12,**w); n=60
    for k in range(n): a=6.2832*k/n; ball(c2['c'][0]+(c2['r'][0]-3)*math.cos(a),c2['c'][1]+(c2['r'][0]-3)*math.sin(a),0,1,gp,5,7.4,7,math.degrees(a),3)
    pc=[mat(q,bump=.2,bs=14,**w) for q in('#cfe7a4','#c2de94','#d9edb4')]; T=[it for it in D[193:] if it['t']!='path' and it['f']!='#f3fae6']; W_=[skd.polygon2mask((380,640),np.array(it['p'])[:,::-1]) for it in D[240:] if it['f']=='#fffdf0']; WM=nd.binary_dilation(np.any(W_,0),iterations=5); used=[(it['c'][0],it['c'][1],it['r'][0]) for it in D[193:] if it['t']=='circle' and it['f']=='kp-cream']; cx,cy_=c2['c']; R=c2['r'][0]-10
    for _ in range(14000):
        r=random.uniform(5.4,9); a=random.uniform(0,6.28); q=(R-r)*random.random()**.5; x,y=cx+q*math.cos(a),cy_+q*math.sin(a)
        if WM[int(y),int(x)] or any((x-p)**2+(y-s_)**2<((r+t)*.93)**2 for p,s_,t in used): continue
        used.append((x,y,r)); ball(x,y,0,r,random.choice(pc),sub=3)
    render('rootstem',1200,30)
if __name__=='__main__':
    for a in sys.argv[1:]:
        try: eval(a)
        except Exception: import traceback; traceback.print_exc()
