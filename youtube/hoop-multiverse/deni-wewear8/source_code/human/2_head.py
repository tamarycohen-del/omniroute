# head: bend the free MakeHuman head so that its front view IS the approved drawn face, then project the drawing on it
import json,numpy as np,cv2,sys,os
import mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
from scipy.interpolate import RBFInterpolator
z=np.load('base.npz'); V=z['V'].copy(); w=z['w']; J=json.load(open('base.json')); F=J['F']; DV=os.environ.get('DENI','../../deni-avdija/source_code/')+''
det=vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=BaseOptions(model_asset_path=os.environ.get('FACE_TASK','face_landmarker.task'))))
def lm(rgb):
    r=det.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=np.ascontiguousarray(rgb))); assert r.face_landmarks,'no face'; h,wd=rgb.shape[:2]; return np.array([[p.x*wd,p.y*h] for p in r.face_landmarks[0]])
tri=[]
for g,f in F:
    if g=='body' or 'eye' in g and 'lash' not in g: tri+= [f[:3]]+([[f[0],f[2],f[3]]] if len(f)>3 else [])
tri=np.array(tri); eyeV=set(range(14598,14742))
def raster(V,S=70,cy=13.0):
    H=640;im=np.full((H,H,3),200,np.uint8);zb=np.full((H,H),-1e9);P=np.c_[V[:,0]*S+H/2,(cy-V[:,1])*S+H/2,V[:,2]]
    n=np.cross(V[tri[:,1]]-V[tri[:,0]],V[tri[:,2]]-V[tri[:,0]]);n/=np.linalg.norm(n,axis=1)[:,None]+1e-9
    idx=np.zeros((H,H),int)-1
    for k,t in enumerate(tri):
        p=P[t]
        if n[k,2]<=0 or p[:,1].min()<0 or p[:,1].max()>H-1: continue
        x0,x1=int(p[:,0].min()),int(p[:,0].max())+2;y0,y1=int(p[:,1].min()),int(p[:,1].max())+2
        X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1));d=(p[1,1]-p[2,1])*(p[0,0]-p[2,0])+(p[2,0]-p[1,0])*(p[0,1]-p[2,1])
        if abs(d)<1e-9: continue
        a=((p[1,1]-p[2,1])*(X-p[2,0])+(p[2,0]-p[1,0])*(Y-p[2,1]))/d;b=((p[2,1]-p[0,1])*(X-p[2,0])+(p[0,0]-p[2,0])*(Y-p[2,1]))/d;c=1-a-b
        m=(a>=-.01)&(b>=-.01)&(c>=-.01); Z=a*p[0,2]+b*p[1,2]+c*p[2,2]; m&=(X<H)&(Y<H)&(X>=0)
        yy,xx=Y[m],X[m];zz=Z[m];o=zz>zb[yy,xx];yy,xx,zz=yy[o],xx[o],zz[o];zb[yy,xx]=zz;idx[yy,xx]=k
        s=max(0,n[k]@np.array([.25,.45,.85]));col=np.array([225,175,145])*(.35+.65*s)
        if t[0] in eyeV: 
            ec=V[14598:14670].mean(0) if t[0]<14670 else V[14670:14742].mean(0); r=np.hypot(V[t,0].mean()-ec[0],V[t,1].mean()-ec[1]); col=np.array([60,40,30]) if r<.12 else np.array([245,245,245])
        im[yy,xx]=col
    return im,zb,idx,S,cy
im,zb,idx,S,cy=raster(V); cv2.imwrite('head0.png',im[...,::-1]); L0=lm(im)
a=cv2.imread(DV+'dp_neu.png',-1); A=a[...,3:]/255.; rgb=(a[...,2::-1]*A+225*(1-A)).astype(np.uint8); pad=120; big=cv2.copyMakeBorder(rgb,pad,pad,pad,pad,cv2.BORDER_CONSTANT,value=(225,225,225)); L1=lm(big)-pad
h2=cv2.imread(DV+'dp_hap.png',-1); A=h2[...,3:]/255.; rgb2=(h2[...,2::-1]*A+225*(1-A)).astype(np.uint8); L2=lm(cv2.copyMakeBorder(rgb2,pad,pad,pad,pad,cv2.BORDER_CONSTANT,value=(225,225,225)))-pad
# mesh landmark position in dm + depth
H=640;mx=np.c_[(L0[:,0]-H/2)/S,cy-(L0[:,1]-H/2)/S]; zi=np.array([zb[min(H-1,max(0,int(y))),min(H-1,max(0,int(x)))] for x,y in L0]); ok=zi>-50
# sprite px -> dm: same eye centres
E=[33,133,263,362]; e0=mx[E].mean(0); e1=L1[E].mean(0); face0=mx[152]-mx[10]; face1=L1[152]-L1[10]; k=np.linalg.norm(face0)/np.linalg.norm(face1)
T=lambda P:np.c_[(P[:,0]-e1[0])*k+e0[0]*0,(e1[1]-P[:,1])*k+e0[1]]
tg=T(L1); print('k dm/px',k,'landmarks',ok.sum(),'max move',np.abs(tg-mx).max(0))
src=np.c_[mx,zi][ok]; mv=(tg-mx)[ok]
# anchors: back of the skull and the neck do not move
bodyI=np.arange(13380); hd=bodyI[(V[:13380,1]>11.2)]; anc=hd[((V[hd,2]<.2))|(V[hd,1]<11.6)][::9]
rb=RBFInterpolator(np.r_[src,V[anc]],np.r_[mv,np.zeros((len(anc),2))],smoothing=.004,neighbors=120,kernel='thin_plate_spline')
allh=np.where((V[:,1]>11.2))[0]; d=rb(V[allh]); d=np.clip(d,-.7,.7); f=np.clip((V[allh,1]-11.25)/.5,0,1)[:,None]; V[allh,:2]+=d*f
im2,*_=raster(V); cv2.imwrite('head1.png',im2[...,::-1])
uv=np.c_[((V[:,0]-0)/k+e1[0])/a.shape[1],(e1[1]-(V[:,1]-e0[1])/k)/a.shape[0]]
np.savez('head.npz',V=V,uv=uv); json.dump({'k':k,'e1':e1.tolist(),'e0y':float(e0[1]),'L1':L1.tolist(),'L2':L2.tolist(),'size':a.shape[:2]},open('head.json','w'))
v=cv2.cvtColor(rgb,cv2.COLOR_RGB2BGR); [cv2.circle(v,(int(x),int(y)),1,(0,0,255),-1) for x,y in L1]; q=cv2.resize(v,(int(v.shape[1]*640/v.shape[0]),640)); cv2.imwrite('head_cmp.png',np.hstack([im[...,::-1],im2[...,::-1],q]))
