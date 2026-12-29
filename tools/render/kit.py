import bpy, numpy as np, math, os, random
from mathutils import Vector
from svgpathtools import parse_path
from scipy import ndimage as nd
from scipy.sparse import csr_matrix
from scipy.sparse.linalg import spsolve
from skimage import measure, draw as skd
from PIL import Image
OUT='/home/claude/revisionai/img/r/'; os.makedirs(OUT,exist_ok=True)
S=100.0
TMPF='/tmp/bl/_t%d.png'%os.getpid()
class G: pass
g=G()
def hexc(c):
    c=c.lstrip('#'); v=[int(c[i:i+2],16)/255 for i in (0,2,4)]
    return [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in v]+[1]
def scene(w,h,persp=16,key=1,fill=1,rim=1,world='#dfe8f2',ws=.55,look='AgX - Medium High Contrast',keypos=None):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; g.s=s; g.w=w; g.h=h; g.m={}
    s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.use_denoising=True; s.cycles.max_bounces=20; s.cycles.transmission_bounces=20; s.cycles.diffuse_bounces=3; s.cycles.glossy_bounces=8; s.cycles.transparent_max_bounces=16
    s.render.film_transparent=True; s.view_settings.view_transform='AgX'
    try: s.view_settings.look=look
    except Exception: pass
    cam=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',cam); s.collection.objects.link(o); s.camera=o
    D=persp; o.location=(w/2/S,-h/2/S,D); cam.sensor_fit='HORIZONTAL' if w>=h else 'VERTICAL'
    cam.angle=2*math.atan(max(w,h)/2/S/D); g.cam=o; cam.clip_end=200
    W=bpy.data.worlds.new('w'); s.world=W; W.use_nodes=True; n=W.node_tree.nodes; l=W.node_tree.links
    # Studio sky: bright above, darker below, so glossy things get a readable gradient
    bg=n.get('Background') or n.new('ShaderNodeBackground'); tc=n.new('ShaderNodeTexCoord'); sp=n.new('ShaderNodeSeparateXYZ'); r=n.new('ShaderNodeValToRGB')
    mr=n.new('ShaderNodeMapRange'); mr.inputs[1].default_value=-1; mr.inputs[2].default_value=1
    l.new(tc.outputs['Generated'],sp.inputs[0]); l.new(sp.outputs[1],mr.inputs[0]); l.new(mr.outputs[0],r.inputs[0])
    r.color_ramp.elements[0].color=(.25,.23,.24,1); r.color_ramp.elements[1].color=hexc(world); l.new(r.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=ws
    m=max(w,h)/S; c=Vector((w/2/S,-h/2/S,0))
    def area(p,e,sz,col=(1,1,1)):
        L=bpy.data.lights.new('a','AREA'); L.energy=e*m*m*14; L.size=sz*m; L.color=col; q=bpy.data.objects.new('a',L); s.collection.objects.link(q)
        q.location=c+Vector(p)*m; q.rotation_euler=(c-q.location).to_track_quat('-Z','Y').to_euler(); return q
    if key: area(keypos or (-.75,.9,1.1),1.5*key,.55,(1,.965,.92))
    if fill: area((1.2,-.1,1),.35*fill,1.2,(.86,.92,1))
    if rim: area((.5,1.0,-.9),1.6*rim,.7,(1,1,1))
def V(x,y,z=0): return Vector((x/S,-y/S,z/S))
def mat(col='#cccccc',rough=.45,sss=0,sssr=(1,.35,.2),coat=0,bump=0,bs=8,metal=0,trans=0,ior=1.45,col2=None,cs=3,emit=0,alpha=1,name=None,detail=6,kind='noise',dist=0,sheen=0):
    M=bpy.data.materials.new('m'); M.use_nodes=True; n=M.node_tree.nodes; l=M.node_tree.links; b=n.get('Principled BSDF')
    I=b.inputs; I['Base Color'].default_value=hexc(col); I['Roughness'].default_value=rough; I['Metallic'].default_value=metal
    I['Transmission Weight'].default_value=trans; I['IOR'].default_value=ior; I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.12; I['Alpha'].default_value=alpha
    if sheen: I['Sheen Weight'].default_value=sheen
    if sss: I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=sssr; I['Subsurface Scale'].default_value=.12
    if emit: I['Emission Color'].default_value=hexc(col); I['Emission Strength'].default_value=emit
    tc=n.new('ShaderNodeTexCoord')
    if col2:
        t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=cs; t.inputs['Detail'].default_value=8; r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.35; r.color_ramp.elements[1].position=.65
        r.color_ramp.elements[0].color=hexc(col); r.color_ramp.elements[1].color=hexc(col2); l.new(tc.outputs['Object'],t.inputs['Vector']); l.new(t.outputs[0],r.inputs[0]); l.new(r.outputs[0],I['Base Color'])
    if bump:
        t=n.new('ShaderNodeTexVoronoi' if kind=='voronoi' else 'ShaderNodeTexNoise'); t.inputs['Scale'].default_value=bs
        if kind!='voronoi': t.inputs['Detail'].default_value=detail; t.inputs['Distortion'].default_value=dist
        u=n.new('ShaderNodeBump'); u.inputs['Strength'].default_value=bump; u.inputs['Distance'].default_value=.05; l.new(tc.outputs['Object'],t.inputs['Vector']); l.new(t.outputs[0],u.inputs['Height']); l.new(u.outputs[0],I['Normal'])
    return M
def obj(verts,faces,m,smooth=True):
    me=bpy.data.meshes.new('o'); me.from_pydata([tuple(v) for v in verts],[],[tuple(int(i) for i in f) for f in faces]); me.update()
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    o=bpy.data.objects.new('o',me); g.s.collection.objects.link(o)
    if m: me.materials.append(m)
    return o
def pts(d,n=400):
    """Sample every subpath of an SVG path string to polylines."""
    if not isinstance(d,str): return [np.array(d,float)]
    out=[]
    for sub in parse_path(d).continuous_subpaths():
        q=[]
        for seg in sub:
            k=2 if seg.__class__.__name__=='Line' else max(8,int(n/len(sub))); q+= [seg.point(t) for t in np.linspace(0,1,k,endpoint=False)]
        q.append(sub[-1].point(1)); out.append(np.array([(z.real,z.imag) for z in q]))
    return out
def mask(d,x0,y0,w,h,r):
    M=np.zeros((h,w),bool)
    for p in pts(d): M^=skd.polygon2mask((h,w),np.c_[(p[:,1]-y0)*r,(p[:,0]-x0)*r])
    return M
def dome(M,r,cap=None):
    """Poisson solve: u = 0 on the edge, smooth inside. sqrt(u) is a hemisphere for a disc."""
    ys,xs=np.nonzero(M); N=len(ys); ix=-np.ones(M.shape,int); ix[ys,xs]=np.arange(N); R=[];C=[]
    for dy,dx in((0,1),(0,-1),(1,0),(-1,0)):
        j=ix[np.clip(ys+dy,0,M.shape[0]-1),np.clip(xs+dx,0,M.shape[1]-1)]; k=j>=0; R.append(np.nonzero(k)[0]); C.append(j[k])
    R=np.concatenate(R);C=np.concatenate(C); A=csr_matrix((np.r_[-np.ones(len(R)),4*np.ones(N)],(np.r_[R,np.arange(N)],np.r_[C,np.arange(N)])),(N,N))
    u=np.zeros(M.shape); u[ys,xs]=spsolve(A.tocsc(),np.full(N,4/(r*r)))
    return u   # px^2 in diagram units; disc radius a gives a^2-r^2
def inflate(d,m,depth=None,z=0,res=.5,flat=0,disp=None,back=1,cut=None):
    """Turn a flat outline into a rounded solid. depth = half thickness at the thickest point. flat>0 gives a slab with rounded edges.
    disp(X,Y) -> height change; cut = z level (diagram units above centre) sliced flat."""
    P=np.concatenate(pts(d)); pad=6/res; x0,y0=P.min(0)-pad; x1,y1=P.max(0)+pad; w=int((x1-x0)*res)+1; h=int((y1-y0)*res)+1
    M=mask(d,x0,y0,w,h,res); u=dome(M,res); mx=u.max()
    H=np.sqrt(np.maximum(u,0)); 
    if flat: e=flat*flat; H=np.sqrt(np.maximum(0,1-np.maximum(0,1-u/e)**2))*flat
    if depth: H=H*depth/H.max()
    out=nd.distance_transform_edt(~M)/res; Y,X=np.mgrid[0:h,0:w]; X=X/res+x0; Y=Y/res+y0
    if disp is not None: H=np.maximum(H*.62,H+disp(X,Y)*np.clip(H/ (H.max()*.5),0,1)**1.5)
    top=H.max(); nz=max(24,int(top*2*res)+8); zs=np.linspace(-top*1.12,top*1.12,nz); dz=zs[1]-zs[0]
    F=(np.where(M,H*H,-(out+.4)*top*.7))[:,:,None]-np.where(zs<0,(zs/back)**2 if back else 1e9,zs**2)[None,None,:]
    if cut is not None: F=np.minimum(F,(cut-zs)[None,None,:]*top)
    v,f,_,_=measure.marching_cubes(F,0); W=np.c_[(v[:,1]/res+x0)/S,-(v[:,0]/res+y0)/S,(zs[0]+v[:,2]*dz+z)/S]
    o=obj(W,f[:,::1],m); fixn(o); return o
def fixn(o):
    import bmesh; b=bmesh.new(); b.from_mesh(o.data); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(o.data); b.free()
def tube(p,r,m,z=0,r2=None,caps=True,cyc=False,bev=8):
    """p: svg path, or list of (x,y[,z]). r may be a function of t in 0..1."""
    P=pts(p,120)[0] if isinstance(p,str) else np.array(p,float)
    if P.shape[1]==2: P=np.c_[P,np.full(len(P),z)]
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=1/S; c.bevel_resolution=bev; c.use_fill_caps=caps; s=c.splines.new('POLY'); s.points.add(len(P)-1); s.use_cyclic_u=cyc
    for i,q in enumerate(P):
        t=i/max(1,len(P)-1); s.points[i].co=(*V(*q),1); s.points[i].radius=r(t) if callable(r) else (r+(r2-r)*t if r2 is not None else r)
    s.use_smooth=True; o=bpy.data.objects.new('t',c); g.s.collection.objects.link(o); c.materials.append(m); return o
_ico={}
def ball(x,y,z,r,m,sx=1,sy=1,sz=1,rot=0,sub=4):
    k=sub
    if (id(g.s),k,m.name) not in _ico or True:
        import bmesh; me=bpy.data.meshes.new('b'); b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=sub,radius=1); b.to_mesh(me); b.free(); me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); me.materials.append(m)
    o=bpy.data.objects.new('b',me); o.location=V(x,y,z); o.scale=(r*sx/S,r*sy/S,r*sz/S); o.rotation_euler=(0,0,-math.radians(rot)); g.s.collection.objects.link(o); return o
def copies(o,places):
    """Linked copies: (x,y,z,scale,rotdeg)"""
    for x,y,z,sc,ro in places:
        q=bpy.data.objects.new('i',o.data); q.location=V(x,y,z); q.scale=tuple(k*sc for k in o.scale); q.rotation_euler=(random.random()*.6-.3,random.random()*.6-.3,-math.radians(ro)); g.s.collection.objects.link(q)
def box(x,y,w,h,m,z0=-20,z1=20,bev=3,rot=None,seg=3):
    import bmesh; me=bpy.data.meshes.new('b'); b=bmesh.new(); bmesh.ops.create_cube(b,size=1); b.to_mesh(me); b.free(); me.materials.append(m)
    o=bpy.data.objects.new('b',me); o.location=V(x+w/2,y+h/2,(z0+z1)/2); o.scale=(w/S,h/S,(z1-z0)/S); g.s.collection.objects.link(o)
    me.transform(__import__('mathutils').Matrix.Diagonal((*o.scale,1))); o.scale=(1,1,1)
    if bev: q=o.modifiers.new('v','BEVEL'); q.width=bev/S; q.segments=seg; me.polygons.foreach_set('use_smooth',[True]*6); 
    if rot: o.rotation_euler=rot
    return o
def lathe(prof,cx,m,cz=0,n=96,cy=None,solid=0,rot=None):
    """prof: list of (radius,y). Spun about a vertical axis at x=cx."""
    P=np.array(prof,float); a=np.linspace(0,2*np.pi,n,endpoint=False); v=[];f=[]
    for r,y in P:
        for t in a: v.append(V(cx+r*math.cos(t),y,cz+r*math.sin(t)))
    for i in range(len(P)-1):
        for j in range(n): k=(j+1)%n; f.append((i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j))
    o=obj(v,f,m); fixn(o)
    if solid: q=o.modifiers.new('s','SOLIDIFY'); q.thickness=solid/S; q.offset=1
    return o
def smoothprof(p,n=12):
    from scipy.interpolate import PchipInterpolator
    p=np.array(p,float); t=np.arange(len(p)); u=np.linspace(0,len(p)-1,(len(p)-1)*n+1); return np.c_[PchipInterpolator(t,p[:,0])(u),PchipInterpolator(t,p[:,1])(u)]
def slab(d,m,z0,z1,bev=2):
    """Straight-sided plate cut from an outline."""
    c=bpy.data.curves.new('s','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'
    for p in pts(d):
        s=c.splines.new('POLY'); q=p[:-1] if np.allclose(p[0],p[-1]) else p; s.points.add(len(q)-1); s.use_cyclic_u=True
        for i,k in enumerate(q): s.points[i].co=(k[0]/S,-k[1]/S,0,1)
    c.extrude=(z1-z0)/2/S; c.bevel_depth=bev/S; c.bevel_resolution=3; c.offset=-bev/S; o=bpy.data.objects.new('s',c); o.location=(0,0,(z0+z1)/2/S); g.s.collection.objects.link(o); c.materials.append(m); return o
def noise2(shape,sc,seed=0,oct=4):
    r=np.random.default_rng(seed); o=np.zeros(shape)
    for k in range(oct): 
        q=nd.gaussian_filter(r.normal(size=shape),sc/2**k,mode='wrap'); o+=q/q.std()/2**k
    return o
def render(name=None,px=1100,spp=48,raw=False):
    s=g.s; q=float(os.environ.get('Q','1')); px=int(px*q); spp=int(os.environ.get('SPP',26)); s.render.resolution_x=px; s.render.resolution_y=int(px*g.h/g.w); s.cycles.samples=spp
    s.render.filepath=TMPF; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    s.cycles.use_adaptive_sampling=True
    fd=os.dup(1); dn=os.open(os.devnull,1); os.dup2(dn,1); bpy.ops.render.render(write_still=True); os.dup2(fd,1); os.close(dn); os.close(fd)
    im=Image.open(TMPF).convert('RGBA')
    if raw: return im
    save(im,name)
def save(im,name,q=80):
    if im.mode=='RGBA' and im.getextrema()[3][0]==255: im=im.convert('RGB')
    im.save(OUT+name+'.webp',quality=q,method=6); print(name,im.size,os.path.getsize(OUT+name+'.webp')//1024,'KB',flush=True)

def carve(d,m,depth=None,z=0,res=.5,cut=0,holes=(),col=None,disp=None,flat=0,ripple=None):
    """A solid sliced open at height `cut`, with cavities scooped out behind the slice. holes: (path, depth). col(X,Y,Z,face)->linear rgb."""
    P=np.concatenate(pts(d)); pad=6/res; x0,y0=P.min(0)-pad; x1,y1=P.max(0)+pad; w=int((x1-x0)*res)+1; h=int((y1-y0)*res)+1
    def hh(dd,dp,fl=0):
        M=mask(dd,x0,y0,w,h,res); u=dome(M,res); H=np.sqrt(np.maximum(u,0))
        if fl: H=np.sqrt(np.maximum(0,1-np.maximum(0,1-u/(fl*fl))**2))*fl
        if dp: H=H*dp/H.max()
        return M,H,nd.distance_transform_edt(~M)/res
    M,H,o=hh(d,depth,flat); Y,X=np.mgrid[0:h,0:w]; X=X/res+x0; Y=Y/res+y0
    if disp is not None: H=np.maximum(H*.6,H+disp(X,Y)*np.clip(H/H.max()*2,0,1))
    top=H.max(); zs=np.arange(-top*1.05,cut+4/res,1/res); dz=1/res
    A=np.where(M,H,-(o+.5))[:,:,None]; F=np.where(A>0,A-abs(zs)[None,None,:],A); F=np.minimum(F,(cut-zs)[None,None,:])
    HM=np.zeros((h,w),bool)
    for q in holes:
        m2,h2,o2=hh(q[0],q[1],q[2] if len(q)>2 else 0)
        if ripple is not None: h2=np.maximum(h2*.7,h2+ripple(X,Y)*np.clip(h2/h2.max()*2,0,1))
        B=np.where(m2,h2,-(o2+.5))[:,:,None]; B=np.where(B>0,B-abs(zs-cut)[None,None,:],B); F=np.minimum(F,-B); HM|=m2
    v,f,_,_=measure.marching_cubes(F,0); X3=v[:,1]/res+x0; Y3=v[:,0]/res+y0; Z3=zs[0]+v[:,2]*dz
    ob=obj(np.c_[X3/S,-Y3/S,(Z3+z)/S],f,m); fixn(ob)
    if col is not None:
        inh=nd.map_coordinates(nd.binary_dilation(HM,iterations=1).astype(float),[v[:,0],v[:,1]],order=1); vcol(ob,col(X3,Y3,Z3,abs(Z3-cut)<.9,inh>.5),m)
    return ob
def vcol(o,rgb,m):
    c=np.ones((len(o.data.vertices),4),'f'); c[:,:3]=rgb; a=o.data.color_attributes.new('c','FLOAT_COLOR','POINT'); a.data.foreach_set('color',c.ravel()); nt=m.node_tree
    if not nt.nodes.get('VC'): vc=nt.nodes.new('ShaderNodeVertexColor'); vc.name='VC'; vc.layer_name='c'; nt.links.new(vc.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
def lc(c): return np.array(hexc(c)[:3])
def rock(m,seed=0,amp=.35,sub=3):
    import bmesh; r=np.random.default_rng(seed); me=bpy.data.meshes.new('r'); b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=sub,radius=1); K=r.normal(size=(7,3))*1.6; ph=r.random(7)*6
    for v in b.verts:
        q=np.array(v.co); v.co*=1+amp*np.mean(np.sin(K@q*1.3+ph))+amp*.4*np.mean(np.sin(K@q*4+ph))
    b.to_mesh(me); b.free(); me.materials.append(m); o=bpy.data.objects.new('r',me); o.location=(-50,0,0); g.s.collection.objects.link(o); return o
def put(o,x,y,z,s,rot=None):
    q=bpy.data.objects.new('i',o.data); q.location=V(x,y,z); q.scale=(s/S,)*3 if not hasattr(s,'__len__') else tuple(k/S for k in s); q.rotation_euler=rot or tuple(random.random()*6 for _ in range(3)); g.s.collection.objects.link(q); return q
