import os
import json,numpy as np,base64,cv2
from scipy.sparse import csr_matrix,diags
z=np.load('head.npz');V=z['V'];uv=z['uv'];w=np.load('base.npz')['w'];w=w/np.maximum(w.sum(1),1e-6)[:,None];J=json.load(open('base.json'));H=json.load(open('head.json'));BN=[b['n'] for b in J['bones']];F=J['F'];jt={b['n']:np.array(b['h']) for b in J['bones']}
rng=np.random.default_rng(8)
def group(*n): return [f for g,f in F if g in n]
def lap(faces,V,it,mask=None):
    e=np.array([(f[i],f[(i+1)%len(f)]) for f in faces for i in range(len(f))]);A=csr_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(len(V),)*2);A.data[:]=1;d=np.asarray(A.sum(1)).ravel();A=diags(1/np.maximum(d,1))@A;V=V.copy();u=d>0
    if mask is not None:u&=mask
    for _ in range(it): V[u]=.5*V[u]+.5*(A@V)[u]
    return V
def norms(faces,V):
    n=np.zeros_like(V)
    for f in faces:
        a=np.cross(V[f[1]]-V[f[0]],V[f[-1]]-V[f[0]])
        for i in f:n[i]+=a
    return n/(np.linalg.norm(n,axis=1)[:,None]+1e-9)
wn=lambda *p:sum(w[:,[i for i,b in enumerate(BN) if any(b.startswith(q) for q in p)]].T)
def part(name,faces,P,W=None,uvs=None,extra=None,clip=None):
    W=w if W is None else W; ids=sorted({i for f in faces for i in f});m={v:i for i,v in enumerate(ids)};T=[]
    for f in faces:
        T+=[m[f[0]],m[f[1]],m[f[2]]]
        if len(f)>3:T+=[m[f[0]],m[f[2]],m[f[3]]]
    ww=W[ids];o=np.argsort(-ww,axis=1)[:,:4];q=np.take_along_axis(ww,o,1);q/=q.sum(1)[:,None]+1e-9
    out={'n':name,'p':P[ids].astype('f4'),'i':np.array(T,'u4'),'b':o.astype('u1'),'w':q.astype('f4')}
    if uvs is not None: out['uv']=uvs[ids].astype('f4')
    if extra is not None: out['x']=extra[ids].astype('f4')
    if clip is not None: out['c']=clip[ids].astype('f4')
    if name in('jersey','shorts'): out['r']=V[ids].astype('f4')
    return out
body=group('body');ti=group('helper-tights');y=V[:,1];ax=np.abs(V[:,0]);arm=wn('upperarm','lowerarm','wrist','finger');leg=wn('upperleg','lowerleg','foot');uarm=wn('upperarm','shoulder01');fore=wn('lowerarm','wrist','finger');foot=wn('foot');hand=wn('wrist','finger')
nb=norms(body,V);allf=lambda faces,c:[f for f in faces if all(c[i] for i in f)];anyf=lambda faces,c:[f for f in faces if any(c[i] for i in f)]
P=[]
# ---- head and skin
HY=10.9; head=anyf(body,y>HY); headset={tuple(f) for f in head}; skin=[f for f in body if tuple(f) not in headset]
eyes=group('helper-l-eye','helper-r-eye'); eyV=V.copy()
for a,b in((14598,14670),(14670,14742)): eyV[a:b,2]-=.0
front=np.clip((nb[:,2]-.16)/.30,0,1);front=np.maximum(front,np.clip((V[:,2]-1.02)/.22,0,1)*(nb[:,1]>-.93));front[14598:14742]=1;front*=1-np.clip((uv[:,1]-.95)/.035,0,1)
HEADF=head+eyes; 
knee=jt['lowerleg01.L'][1];hip=jt['upperleg01.L'][1];ank=jt['foot.L'][1];sh=jt['upperarm01.L']
# ---- clothes are cut by smooth fields, so every edge is clean
Vs=lap(ti,V,14);ns=norms(ti,Vs);zc=V[:,2];K=lambda x:np.clip(x,0,1)
rs=np.minimum.reduce
def fields(Y,AX,Z):
    fr=K((Z-.1)/.7); n_f=10.05+.62*(AX/.95)**2; n_b=10.72+.10*(AX/.95)**2; neck=np.where(AX<1.35,(n_f*fr+n_b*(1-fr))-Y,1); t_f=10.55+.35*(AX/.8)**2; tn=np.where(AX<1.2,(t_f*fr+(10.95)*(1-fr))-Y,1)
    hole=1.98-AX+.45*K((9.3-Y)/1.2)-.10*K((Y-10.2)/.5)
    P3=np.c_[AX,Y,Z]; al=(P3-sh)@da/np.linalg.norm(el-sh)
    return {'jersey':rs([Y-hem,neck,hole]),'shorts':rs([hip+.45-Y,Y-bot]),'tee':rs([Y-hem,tn]),'pants':rs([hip+.35-Y,Y-(ank+.55)]),'sleeve':rs([al-1.12,(1.93-al)])*1.6,'band':rs([al-1.86,(2.03-al)])*1.6,'shoe':ank+.5-Y,'sock':ank+1.25-Y}
knee=jt['lowerleg01.L'][1];hip=jt['upperleg01.L'][1];ank=jt['foot.L'][1];sh=jt['upperarm01.L'];el=jt['lowerarm01.L'];wr=jt['wrist.L'];da=(el-sh)/np.linalg.norm(el-sh);hem=hip-.95;bot=knee+.30
C=fields(y,ax,zc)
# along the bent arm the forearm needs its own axis
df=(wr-el)/np.linalg.norm(wr-el);Q=np.c_[ax,y,zc];af=(Q-el)@df/np.linalg.norm(wr-el);inF=fore>.5
C['sleeve']=np.where(arm>.6,rs([(af-.02)*2.2,(.86-af)*2.2]),-1);C['band']=np.where(arm>.6,rs([(af-.84)*2.2,(1.0-af)*2.2]),-1)
arm_t=(Q-sh)@da/np.linalg.norm(el-sh);C['tee']=np.where(arm>.5,(.66-arm_t)*2.4,C['tee']);C['jersey']=np.where(arm>.9,np.minimum(C['jersey'],-.05),C['jersey']);C['shorts']=np.where(arm>.4,-1,C['shorts']);C['pants']=np.where(arm>.4,-1,C['pants'])
for k_ in('shoe','sock'): C[k_]=np.where(arm>.4,-1,C[k_])
near=lambda c,g=ti:[f for f in g if max(c[i] for i in f)>-.02]
wr_=lambda a,ph:(np.sin(y*3.1+ax*1.7+ph)*.5+np.sin(y*1.7-V[:,0]*2.9+zc*2+ph*2)*.5)
def cloth(off): return Vs+ns*np.asarray(off)[...,None] if np.ndim(off) else Vs+ns*off
def hang(P_,mn,pw=1.0):
    b=K((8.8-y)/2.4)*(arm<.3);R=np.hypot(P_[:,0],(P_[:,2]-.25)/.72)+1e-6;s_=1+(np.maximum(R,mn)/R-1)*b;P_=P_.copy();P_[:,0]*=s_;P_[:,2]=.25+(P_[:,2]-.25)*s_;return P_
Pj=hang(cloth(.15+.12*K((9.5-y)/4)+.14*K((hip+.6-y)/1.2)+.035*wr_(1,.4)*K((9-y)/2)),1.62);P.append(part('jersey',near(C['jersey']),Pj,clip=C['jersey']))
def wide(P_,amt):
    P_=P_.copy();k=K((hip+.2-y)/(hip-bot))
    for sd in(1,-1):
        a,c=jt['upperleg01.L'].copy(),jt['lowerleg01.L'].copy();a[0]*=sd;c[0]*=sd;tt=K((a[1]-y)/(a[1]-c[1]))[:,None];axs=a+(c-a)*tt;d=P_-axs;d[:,1]=0;m=(V[:,0]*sd>=0)&(y<hip+.2)&(arm<.4);P_[m]+=(d*(amt*k[:,None]))[m]
    return P_
Wl=w.copy()
for l_,u_ in zip([BN.index('lowerleg01.L'),BN.index('lowerleg01.R')],[BN.index('upperleg02.L'),BN.index('upperleg02.R')]): Wl[:,u_]+=Wl[:,l_]*.85;Wl[:,l_]*=.15
P.append(part('shorts',near(C['shorts']),wide(cloth(.15+.05*wr_(1,2.)*K((hip-y)/3)),.40),W=Wl,clip=C['shorts']))
Pt=hang(cloth(.15+.12*K(arm_t)*(arm>.3)+.14*K((9.5-y)/4)+.14*K((hip+.6-y)/1.2)+.05*wr_(1,1.)*K((9.4-y)/2)),1.66);P.append(part('tee',near(C['tee']),Pt,clip=C['tee']))
P.append(part('pants',near(C['pants']),cloth(.14+.12*K((hip-y)/6)+.05*wr_(1,3.)*K((hip+.5-y)/2)),clip=C['pants']))
P.append(part('sock',near(C['sock']),cloth(.05),clip=C['sock']))
q=lap(ti,V,26,y<ank+1);n=norms(ti,q);q=q+n*(.12+.12*K((ank+.1-y)/.4))[:,None];q[:,2]+=.18*K((zc-1.4)/1.2)*(y<ank);fi=[i for f in ti for i in f if y[i]<ank];fl=V[fi,1].min();q[:,1]=np.maximum(q[:,1],fl-.02);P.append(part('shoe',near(C['shoe']),q,clip=C['shoe']))
so=np.where(y<ank+.6,fl+.44-q[:,1],-1);qs=q+n*np.array([1,0,1])*.075;qs[:,1]=np.clip(qs[:,1]-.16,fl-.2,None);P.append(part('sole',[f for f in ti if any(so[i]>0 for i in f) and all(y[i]<ank+1 for i in f)],qs,clip=so))
P.append(part('sleeve',near(C['sleeve'],body),V+nb*.045,clip=C['sleeve']));P.append(part('band',near(C['band'],body),V+nb*.085,clip=C['band']))
game=-rs([np.full(len(V),9.)]+[]) ; cov=lambda *n_:np.maximum.reduce([C[k_] for k_ in n_])
P.append(part('skin',skin,V,clip=.10-cov('jersey','shorts','sleeve','sock')));P.append(part('skinH',skin,V,clip=.10-cov('tee','pants')))
P.append(part('head',HEADF,V,uvs=uv,extra=front,clip=.06-C['jersey']));P.append(part('headH',HEADF,V,uvs=uv,extra=front,clip=.06-C['tee']))
# ---- hair: a scalp shell plus locks that follow a direction
hc=np.array([0,V[head and [i for f in head for i in f],1].max()-.95,.45]);tex=cv2.imread(os.environ.get('DENI','../../deni-avdija/source_code/')+'dp_neu.png',-1)
px=np.clip(uv[:,0]*tex.shape[1],0,tex.shape[1]-1).astype(int);py=np.clip(uv[:,1]*tex.shape[0],0,tex.shape[0]-1).astype(int);dark=(tex[py,px,:3].mean(1)<95)
eyey=H['e0y'];th=np.arctan2(ax,V[:,2]-.35) # 0 front .. pi back
line=np.interp(th,[0,.55,.9,1.25,1.5,1.9,2.4,3.14],[eyey+.62,eyey+.60,eyey+.42,eyey+.15,eyey+.1,eyey-.05,eyey-.55,eyey-.75])
sc=(y>line)&(np.arange(len(V))<13380)&(y>11.6);hs=allf(body,sc);Vh=lap(body,V,6,sc);nh=norms(body,Vh);edge=np.clip((y-line)/.45,0,1);Vh=Vh+nh*(.02+.13*edge)[:,None]+np.array([0,.10,0])*edge[:,None]
P.append(part('hair',hs,Vh))
ids=np.array(sorted({i for f in hs for i in f}));vv=[];ii=[];vw=[];hi=BN.index('head')
for k_ in range(620):
    i=rng.choice(ids);o=Vh[i]-nh[i]*.05;nn=nh[i];t=th[i];
    fl_=np.array([np.sign(V[i,0]+1e-3)*(.22+.25*rng.random()),-.85,.3 if t<1 else -.45]);
    if t<.9: fl_=np.array([rng.normal(.25,.5),-.15,.9]) if y[i]>eyey+1.0 else np.array([rng.normal(0,.55),-.75,.35])
    fl_=fl_-nn*(fl_@nn);fl_/=np.linalg.norm(fl_)+1e-6;L=rng.uniform(.5,.95)*(.62 if t<.9 else 1)*((1 if t>1.7 else .72) if y[i]>eyey+.7 else .5);sd=np.cross(nn,fl_);wd=rng.uniform(.08,.15);cu=rng.uniform(-.34,.34);lift=rng.uniform(.05,.17)*(1.5 if y[i]>eyey+.9 else .6);b0=len(vv);N=7
    for s_ in range(N):
        u=s_/(N-1);c_=o+fl_*L*u+nn*(lift*np.sin(u*2.6)*.8)+sd*cu*u*u;r_=wd*(np.sin(np.pi*min(1,u*.75+.25))**.8)*(1-u**4)+.004
        for a_ in(-1,0,1,2): vv.append(c_+{-1:-sd*r_,0:nn*r_*.38,1:sd*r_,2:-nn*r_*.3}[a_])
    for s_ in range(N-1):
        for a_ in range(4):
            p,q_=b0+s_*4+a_,b0+s_*4+(a_+1)%4;ii+=[p,q_,p+4,q_,q_+4,p+4]
vv=np.array(vv,'f4');P.append({'n':'locks','p':vv,'i':np.array(ii,'u4'),'b':np.tile(np.array([[hi,0,0,0]],'u1'),(len(vv),1)),'w':np.tile(np.array([[1,0,0,0]],'f4'),(len(vv),1)),'x':np.repeat(rng.random(620),28).astype('f4')})
e64=lambda a:base64.b64encode(a.tobytes()).decode()
json.dump({'bones':J['bones'],'parts':[{k:(v if k=='n' else e64(v)) for k,v in p.items()} for p in P],'floor':float(fl-.2)},open('human.json','w'));print([(p['n'],len(p['p']),len(p['i'])//3) for p in P],'floor',fl)
# ---- face textures: fill outside with skin; eyes shut version
SK=(np.median(tex[330:380,90:130,:3].reshape(-1,3),0)).astype(np.uint8);print('skin bgr',SK)
def full(n):
    t=cv2.imread(os.environ.get('DENI','../../deni-avdija/source_code/')+''+n,-1);t=t[:595] if t.shape[0]>595 else cv2.copyMakeBorder(t,0,595-t.shape[0],0,0,cv2.BORDER_REPLICATE);t=t[:,:434];t=cv2.copyMakeBorder(t,0,0,0,437-t.shape[1],cv2.BORDER_CONSTANT,value=(0,0,0,0));a=cv2.erode(t[...,3],np.ones((7,7)));a=cv2.GaussianBlur(a,(5,5),0)[...,None]/255.;bg=np.full(t[...,:3].shape,SK,np.uint8);bg[:300]=(24,30,46)
    ys=np.arange(595)[:,None,None];m=np.clip((ys-300)/40,0,1);bg=(np.array((24,30,46))*(1-m)+SK*m)*np.ones((595,437,1));return np.clip(t[...,:3]*a+bg*(1-a),0,255).astype(np.uint8)
neu=full('dp_neu.png');hap=full('dp_hap.png');sad=full('dp_sad.png')
def shut(t,L):
    t=cv2.resize(t,None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC);L=np.array(L)*4
    for up_,lo_ in(([33,246,161,160,159,158,157,173,133],[33,7,163,144,145,153,154,155,133]),([362,398,384,385,386,387,388,466,263],[362,382,381,380,374,373,390,249,263])):
        poly=np.r_[L[up_],L[lo_][::-1]];c=poly.mean(0);g=c+(poly-c)*np.array([1.22,1.95]);m=np.zeros(t.shape[:2],np.uint8);cv2.fillPoly(m,[g.astype(int)],255);m=cv2.GaussianBlur(m,(21,21),0)[...,None]/255.;col=np.array(SK)*np.array([.93,.93,.95]);t=(t*(1-m)+col*m).astype(np.uint8);ln=L[lo_].copy();ln[:,1]+=6;ln=np.c_[np.linspace(ln[0,0],ln[-1,0],30),np.interp(np.linspace(0,1,30),np.linspace(0,1,9),ln[:,1])];ln[:,1]+=5*np.sin(np.linspace(0,np.pi,30))
        for th_,c_ in((17,(48,56,86)),(11,(20,22,32))): cv2.polylines(t,[ln.astype(int)],False,c_,th_,cv2.LINE_AA)
        cv2.polylines(t,[(L[up_]+[0,-10]).astype(int)],False,(120,150,205),4,cv2.LINE_AA)
    return t
for n,t,L in(('neu',neu,H['L1']),('hap',hap,H['L2'])): cv2.imwrite(f'tx_{n}.png',cv2.resize(t,None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC));cv2.imwrite(f'tx_{n}_shut.png',shut(t,L))
cv2.imwrite('tx_sad.png',cv2.resize(sad,None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC))

m=(np.arange(len(V))<13380)&(ax<.3)&(y>11.3)&(y<13);o=np.argsort(-V[m,2])[:14];print('chin',np.round(np.c_[V[m][o],front[m][o],uv[m][o]*[437,595]],2).tolist())
