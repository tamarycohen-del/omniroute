"""Background of the full film's cover: an incursion, two Earths crashing into each other. Real coastlines (Natural Earth, public domain, land-50m.json from the npm package world-atlas), everything else computed here. Owner: fire in the crash (not green), space in the colour of space.
usage: incursion_bg.py <land-50m.json> <out.png> [width=2160]"""
import sys,json,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import map_coordinates,gaussian_filter
W=int(sys.argv[3]) if len(sys.argv)>3 else 2160; H=W*9//16; rng=np.random.default_rng(5); k=W/1920
# coastline mask
t=json.load(open(sys.argv[1])); sx,sy=t['transform']['scale']; tx,ty=t['transform']['translate']; arcs=[np.cumsum(np.array(a),0)*[sx,sy]+[tx,ty] for a in t['arcs']]
MW,MH=4096,2048; m=Image.new('L',(MW,MH)); d=ImageDraw.Draw(m); px=lambda r:[((x+180)/360*MW,(90-y)/180*MH) for x,y in r]
def ring(r):
    p=[]
    for a in r: q=arcs[a] if a>=0 else arcs[~a][::-1]; p+=list(map(tuple,q if not p else q[1:]))
    return p
for G in t['objects']['land']['geometries']:
    for poly in (G['arcs'] if G['type']=='MultiPolygon' else [G['arcs']]):
        d.polygon(px(ring(poly[0])),fill=255)
        for h in poly[1:]: d.polygon(px(ring(h)),fill=0)
land=np.asarray(m,float)/255; shelf=gaussian_filter(land,14,mode=('nearest','wrap')); land=gaussian_filter(land,.8)
# 3D noise
V=gaussian_filter(rng.standard_normal((96,96,96)),1.15,mode='wrap'); V/=V.std()
def fbm(P,f,o=5,s=0): return sum(map_coordinates(V,[(P[...,i]*f*2**j+s+17*j+i*31)%96 for i in range(3)],order=1,mode='grid-wrap')*.55**j for j in range(o))/1.6
yy,xx=np.mgrid[0:H,0:W].astype(float); img=np.zeros((H,W,3))
A=(np.array([1000.,590.]),345.,-95,12); B=(np.array([1560.,250.]),365.,22,8)   # centre, radius, longitude and latitude facing us
ax=B[0]-A[0]; D=np.hypot(*ax); ax/=D; hit=A[0]+ax*(A[1]+(D-A[1]-B[1])/2); perp=np.array([-ax[1],ax[0]])
# space: dark green haze and stars
hx,hy=hit*k; R=np.hypot(xx-hx,yy-hy)/k; img+=np.array([.003,.005,.014]); N2=np.stack([xx/k/260,yy/k/260,xx*0+3],-1); neb=np.clip(fbm(N2,1.0,6)*.5+.45,0,1)**2
img+=neb[...,None]*np.array([.030,.055,.135])*(.35+1.3*np.exp(-(R/620)**2))[...,None]
st=rng.random((H,W)); s=np.where(st>.9993,rng.random((H,W))**3*1.3,0); img+=(s+gaussian_filter(s,1.2*k)*5)[...,None]*np.array([.92,.96,1])
sun=np.array([-.62,-.52,.59]); sun/=np.linalg.norm(sun)
def glowl(a,c): 
    global img; img=img+a[...,None]*np.array(c)
def earth(C,r,lon0,lat0,to,seed):
    global img; c=C*k; r=r*k; X=(xx-c[0])/r; Y=(yy-c[1])/r; q=X*X+Y*Y; rr=np.sqrt(q)
    halo=np.where(rr>1,np.exp(-(rr-1)*17),0)*np.clip(.45-.75*(X*-sun[0]*-1*-1+Y*sun[1]*-1)*-1,0.12,1.2); glowl(halo*.55,(.25,.75,1.0))
    ins=rr<1; Z=np.sqrt(np.clip(1-q,0,1)); N=np.stack([X,Y,Z],-1)
    la=np.radians(lat0); y=-Y; y1=y*np.cos(la)+Z*np.sin(la); z1=-y*np.sin(la)+Z*np.cos(la); lat=np.arcsin(np.clip(y1,-1,1)); lon=(np.degrees(np.arctan2(X,z1))+lon0+180)%360
    P=np.stack([X,y1,z1],-1); co=[(90-np.degrees(lat))/180*MH-.5,lon/360*MW]; L=map_coordinates(land,co,order=1,mode='grid-wrap'); SH=map_coordinates(shelf,co,order=1,mode='grid-wrap')
    n=fbm(P,7,6,seed); al=np.abs(np.degrees(lat)); dry=np.clip(1-np.abs(al-23)/13,0,1)*.9+n*.22
    oc=np.array([.012,.07,.20])+np.clip(SH*2.1,0,1)[...,None]*np.array([.01,.15,.20]); gr=np.array([.07,.20,.06]); ds=np.array([.50,.38,.20]); ic=np.array([.85,.92,.95])
    ld=gr*(1+.4*n[...,None]); w=np.clip(dry,0,1)[...,None]; ld=ld*(1-w)+ds*(1+.22*n[...,None])*w; w=np.clip((al+n*5-62)/9,0,1)[...,None]; ld=ld*(1-w)+ic*w; col=oc*(1-L[...,None])+ld*L[...,None]
    w=np.clip((al+n*3-76)/5,0,1)[...,None]; col=col*(1-w)+ic*w
    wp=P+.10*np.stack([fbm(P,4,3,seed+5),fbm(P,4,3,seed+9),fbm(P,4,3,seed+13)],-1); cl=np.clip(fbm(wp*[1,1.9,1],5,6,seed+40)*.8-.12,0,1)**.8; 
    dif=np.clip((N*sun).sum(-1),0,1); bump=np.clip(1+.35*(n-np.roll(n,int(3*k),1))*L,.5,1.6)
    c3=np.clip((col*bump[...,None])*(1-.85*cl[...,None])+cl[...,None]*.92,0,1)*(dif**.85*1.75+.035)[...,None]
    hv=np.clip(2*(N*sun).sum(-1)[...,None]*N-sun,-1,1)[...,2]; c3+=(np.clip(hv,0,1)**40*.45*(1-L)*(1-cl))[...,None]
    fr=(1-Z)**2.6; c3+=(fr*(dif*1.1+.10))[...,None]*np.array([.25,.62,1.0])
    # heat and cracks around the point of contact
    e=np.array([to[0],to[1],0]); ca=(N*e).sum(-1); an=np.degrees(np.arccos(np.clip(ca,-1,1))); ec=np.array([to[0],to[1],.42]); ec/=np.linalg.norm(ec); ac=np.degrees(np.arccos(np.clip((N*ec).sum(-1),-1,1))); heat=np.exp(-(an/32)**2); rim=np.exp(-(an/13)**2)
    n1=np.abs(fbm(P,4.2,4,seed+60)); n2=np.abs(fbm(P,9,3,seed+80)); w1=.075*np.clip(1-ac/88,0,1)**.8; w2=.07*np.clip(1-ac/58,0,1); ck=np.clip(1-n1/np.maximum(w1,1e-4),0,1)**.7+.75*np.clip(1-n2/np.maximum(w2,1e-4),0,1); ck=np.clip(ck,0,1)*np.clip((92-ac)/30,0,1)
    c3*=(1-.6*np.clip(1-ac/75,0,1)*(1-ck))[...,None]; c3+=(heat*.55)[...,None]*np.array([1.15,.26,.05]); c3+=rim[...,None]*np.array([1.7,.95,.62]); c3+=ck[...,None]*np.array([2.3,.72,.20])
    a=np.clip((1-rr)*r/1.2,0,1)[...,None]; img=img*(1-a)+c3*a; g=np.where(ins,ck,0); gl=gaussian_filter(g,7*k)*1.5+gaussian_filter(g,2.2*k)*.7; glowl(gl*.8,(1.0,.22,.04))
earth(*B,-ax,20); earth(*A,ax,3)
# the shock ring in the contact plane (edge-on ellipse), then debris, then the burst
u=((xx/k-hit[0])*ax[0]+(yy/k-hit[1])*ax[1]); v=((xx/k-hit[0])*perp[0]+(yy/k-hit[1])*perp[1])
for a,b,wd,I in ((330,62,3.2,1.3),(455,96,2.0,.6)):
    q=np.sqrt((v/a)**2+(u/b)**2); gq=np.hypot(v/a**2,u/b**2)/np.maximum(q,1e-6); ds_=np.abs(q-1)/np.maximum(gq,1e-6); glowl((np.exp(-(ds_/wd)**2)*I+np.exp(-ds_/16)*.28*I)*np.clip(1.2-np.abs(v)/a*.35,0,1),(1.0,.46,.24))
glowl(np.exp(-(u/9)**2)*np.exp(-(np.abs(v)/250)**2)*1.5,(1.25,.95,.80)); glowl(np.exp(-np.abs(u)/46)*np.exp(-(v/300)**2)*.75,(1.0,.26,.06)); glowl(np.exp(-(R/80)**2)*1.9+np.exp(-R/135)*.6,(1.25,.80,.58))
th=np.arctan2(v,u); ray=np.clip(np.cos(th*2+np.pi),0,1)**7*(.55+.45*np.sin(th*57)*np.sin(th*23+1)); glowl(np.clip(ray,0,1)*np.exp(-R/300)*.75,(1.0,.30,.09))
big=Image.fromarray((np.clip(1-np.exp(-np.clip(img,0,None)*1.55),0,1)**.80*255).astype(np.uint8)); dr=ImageDraw.Draw(big,'RGBA')
for i in range(230):
    sd=rng.choice([-1,1]); far=rng.random()**.8; vv=sd*(40+560*far); uu=rng.normal(0,18+95*far); p=(hit+perp*vv+ax*uu)*k; s=(1.5+rng.random()**4*25*(1-.3*far))*k; n=rng.integers(6,10); an=np.sort(rng.random(n)*6.283); ra=s*(.65+.5*rng.random(n)); q=np.stack([np.cos(an)*ra,np.sin(an)*ra*.8],1)+p; L=(hit*k-p); L/=np.hypot(*L)+1e-6
    if s>3*k: tail=-L*s*rng.uniform(2,4); w=np.array([-L[1],L[0]])*s*.55; dr.polygon([tuple(p+w),tuple(p-w),tuple(p-tail*-1*-1)],fill=(255,110,40,40))
    dr.polygon([tuple(z) for z in q],fill=(26,20,20,255)); lit=q+(q-p)*-.28+L*s*.18
    if s>3*k: dr.polygon([tuple(z) for z in lit],fill=(74,58,54,255)); e=sorted(range(n),key=lambda j:-(q[j]-p)@L)[:3]; e.sort(); dr.line([tuple(q[j]) for j in e],fill=(255,186,140,255),width=max(1,int(s*.13)))
a=np.asarray(big,float); bl=gaussian_filter(np.clip(a-165,0,None),(16*k,16*k,0)); a=255-(255-a)*(255-np.clip(bl*1.0,0,255))/255; Image.fromarray(a.astype(np.uint8)).save(sys.argv[2])
