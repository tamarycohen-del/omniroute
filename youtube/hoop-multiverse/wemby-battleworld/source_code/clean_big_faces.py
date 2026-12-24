# owner's 3 big head pictures (1024 px, Gemini) -> clean, 2x, transparent sprites. usage: clean_big_faces.py <folder>; makes lbj/lb_*.png. The faces themselves are not changed
import cv2,numpy as np,sys
from scipy import ndimage as nd
U=sys.argv[1]; F={'sleep':'6d088673','woke':'219a2b4b','calm':'2f49b861'}
I={k:cv2.imread(f'{U}/{v}-image.png') for k,v in F.items()}
def den(a): 
    b=a
    for _ in range(3): b=cv2.bilateralFilter(b,7,9,3)
    return b
D={k:den(v) for k,v in I.items()}
def bgmask(d):
    bg=np.median(np.concatenate([d[:60].reshape(-1,3),d[-60:].reshape(-1,3)]),0); dist=np.abs(d.astype(float)-bg).max(2)
    m=dist<9; lab,_=nd.label(m); keep=np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]); b=np.isin(lab,keep[keep>0]); print('bg',bg,'cover',b.mean().round(3)); return ~b
M={}
for k,d in D.items():
    m=bgmask(d); lab,n=nd.label(m); m=lab==(1+np.argmax(nd.sum(m,lab,range(1,n+1)))); M[k]=nd.binary_fill_holes(m)
u=np.stack(list(M.values())); print('mask disagreement px',(u.max(0)&~u.min(0)).sum())
m=(u.sum(0)>=2)
m=nd.binary_opening(m,iterations=2); pocket=np.zeros_like(m); pocket[380:450]=np.stack([I[k].min(2) for k in F]).max(0)[380:450]>150; pocket[:,335:690]=False; pocket=nd.binary_dilation(pocket,iterations=3); print('pocket',pocket.sum())
Q=4; big=cv2.resize(m.astype(np.float32),None,fx=Q,fy=Q,interpolation=cv2.INTER_CUBIC); big=cv2.GaussianBlur(big,(0,0),13); A=np.clip((big-0.53)/0.055,0,1); A=cv2.resize(A,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)
ys,xs=np.where(A>0); x0,x1,y0,y1=xs.min()-4,xs.max()+5,ys.min()-4,ys.max()+5; print('crop',x0,y0,x1-x0,y1-y0)
core=nd.binary_erosion(m,iterations=5)&~pocket
for k in F:
    d=cv2.bilateralFilter(cv2.bilateralFilter(I[k],5,16,2),5,16,2)   # light clean-up only, keeps the original soft edge pixels
    idx=nd.distance_transform_edt(~core,return_distances=False,return_indices=True); f=d[idx[0],idx[1]]
    b=cv2.resize(f.astype(np.float32),None,fx=Q,fy=Q,interpolation=cv2.INTER_CUBIC); g1=cv2.GaussianBlur(b,(0,0),1.6); g2=cv2.GaussianBlur(b,(0,0),5.0); sh=g1+0.9*(g1-g2)
    K=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17)); lo=cv2.GaussianBlur(cv2.erode(g1,K),(0,0),2.5); hi=cv2.GaussianBlur(cv2.dilate(g1,K),(0,0),2.5); sh=np.clip(sh,lo,hi)
    b=cv2.resize(sh,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'lbj/lb_{k}.png',np.dstack([b,A*255])[y0:y1,x0:x1].round().clip(0,255).astype(np.uint8),[cv2.IMWRITE_PNG_COMPRESSION,9])
