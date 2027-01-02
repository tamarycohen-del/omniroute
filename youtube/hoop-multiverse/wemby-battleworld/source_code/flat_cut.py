"""Cut heads from a flat-background face sheet when the subject has WHITE parts (headband, hood) that rembg drops.
The background is flood-filled from the border by colour, so white next to light grey survives. LeBron sheet version: 3 front heads, narrow soft neck.
usage: flat_cut.py <sheet.png> <EDSR_x4.pb> <out_dir>"""
import sys,json,numpy as np,cv2
cv2.setNumThreads(4); im=cv2.imread(sys.argv[1])[:,:,:3]; sr=cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel(sys.argv[2]); sr.setModel('edsr',4); M={}
def up(c,t=160,p=12):   # tiles: small memory, same result
    h,w=c.shape[:2]; o=np.zeros((h*4,w*4,3),np.uint8); q=cv2.copyMakeBorder(c,p,p,p,p,cv2.BORDER_REFLECT)
    for y in range(0,h,t):
        for x in range(0,w,t):
            hh,ww=min(t,h-y),min(t,w-x); r=sr.upsample(q[y:y+hh+2*p,x:x+ww+2*p]); o[y*4:(y+hh)*4,x*4:(x+ww)*4]=r[p*4:(p+hh)*4,p*4:(p+ww)*4]
    return o
for k,n in enumerate(('neu','talk','grit')):
    x0,y0,x1,y1=46+421*k,70,456+421*k,690; b=up(im[y0:y1,x0:x1]); H,W=b.shape[:2]; bg=b[4:40,4:40].reshape(-1,3).mean(0)
    d=np.abs(cv2.GaussianBlur(b,(0,0),1.5).astype(float)-bg).max(2); _,lab=cv2.connectedComponents((d<8).astype(np.uint8),connectivity=4)
    e=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]); e.discard(0); fg=(~np.isin(lab,list(e))).astype(np.uint8); _,lab,st,_=cv2.connectedComponentsWithStats(fg); fg=(lab==1+st[1:,4].argmax()).astype(np.uint8)
    fg=cv2.erode(cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((7,7),np.uint8)),np.ones((5,5),np.uint8)); a=cv2.GaussianBlur(fg.astype(np.float32),(0,0),2)
    cx=(250-46)*4; yy,xx=np.mgrid[:H,:W]; dark=cv2.morphologyEx((b.max(2)<92).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((25,25),np.uint8)); low=yy>(560-70)*4
    neck=low&(dark==0)&(np.abs(xx-cx)<400); neck=neck&(yy>(585-70)*4); strip=np.clip((60*4-np.abs(xx-cx))/40,0,1)*np.clip(((655-70)*4-yy)/80,0,1); a=np.where(neck,a*strip,a)
    lo=cv2.GaussianBlur(a.astype(np.float32),(0,0),2); a=np.where(low,np.minimum(a,lo),a); o=cv2.resize(np.dstack([b,(a*255).astype(np.uint8)]),None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); cv2.imwrite(f'{sys.argv[3]}/lba_{n}.png',o)
    f=lambda v:int((v-70)*2); M['lba_'+n]={'cx':cx//2,'chin':f(612),'headH':f(612),'w':o.shape[1],'h':o.shape[0],'eye':f(327),'faceW':640,'skin':'#a3512f'}; print(n,o.shape,flush=True)
json.dump(M,open(sys.argv[3]+'/lba.json','w'))
# no pale halo: the outer band takes its colour from the solid inside
for n in ('neu','talk','grit'):
    p=f'{sys.argv[3]}/lba_{n}.png'; a=cv2.imread(p,-1); s=cv2.erode((a[...,3]>250).astype(np.uint8),np.ones((9,9),np.uint8)); _,lb=cv2.distanceTransformWithLabels(1-s,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ys,xs=np.nonzero(s); t=np.zeros((lb.max()+1,2),int); t[lb[ys,xs]]=np.stack([ys,xs],1); q=t[lb]; o=a.copy(); m=s==0; o[...,:3][m]=a[q[...,0],q[...,1],:3][m]; cv2.imwrite(p,o)
