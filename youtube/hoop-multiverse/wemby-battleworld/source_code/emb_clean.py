"""After face_cut.py: Embiid's beard hides the jaw, so ragged neck skin stays under it. Keep only a narrow soft neck strip that melts into the rig's neck."""
import json,numpy as np,cv2
from PIL import Image
m=json.load(open('sprites.json'))
for n in ('emb_neu','emb_gold','emb_yell'):
    a=np.array(Image.open(n+'.png')).astype(np.float32); M=m[n]; h,w=a.shape[:2]; L=a[...,:3].max(2); fw=M['faceW']; cx=M['cx']
    dark=cv2.morphologyEx(((L<62)&(a[...,3]>120)).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)); y0=int(M['eye']+.36*fw)
    k,lab=cv2.connectedComponents(((a[...,3]>0)&(dark==0)&(np.arange(h)[:,None]>y0)).astype(np.uint8),connectivity=4)
    face=set(np.unique(lab[y0+1,int(cx-.25*fw):int(cx+.25*fw)]))-{0}; face|=set(np.unique(lab[int(M['eye']+.45*fw):int(M['eye']+.62*fw),int(cx-.17*fw):int(cx+.17*fw)]))-{0}; out=(lab>0)&~np.isin(lab,list(face)); ear=np.abs(np.arange(w)-cx)[None,:]>.38*fw
    out&=~(ear&(np.arange(h)[:,None]<M['eye']+.42*fw))
    strip=np.clip((.185*fw-np.abs(np.arange(w)-cx))/(.03*fw),0,1)[None,:]*np.ones((h,1)); al=a[...,3]/255; full=cv2.morphologyEx((al*255).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((41,41),np.uint8))/255.; neck=(np.arange(h)[:,None]>M['chin']-.16*fw); al=np.where(out,al*strip,al); al=np.where(neck,np.maximum(al,np.minimum(full,strip)),al)
    lo=(np.arange(h)[:,None]>y0+.25*fw); s=cv2.GaussianBlur(al.astype(np.float32),(0,0),2.2); al=np.where(lo&(al<.99),np.minimum(al,s),al)
    a[...,3]=al*255; Image.fromarray(a.astype(np.uint8)).save(n+'.png'); print(n,int(out.sum()))
