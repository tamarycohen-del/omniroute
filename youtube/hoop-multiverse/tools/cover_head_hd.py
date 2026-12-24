"""Super-sharp head for covers: owner sheet with a flat blue background -> x4 (or x8) with the Real-ESRGAN anime model (free, local), background keyed out, face position saved as .json.
usage: FACE_TASK=face_landmarker.task python3 cover_head_hd.py <image> <x0> <y0> <x1> <cut_y> <passes 1|2> <out.png>   (needs anime6b.onnx next to where you run it)"""
import os,sys,json,cv2,numpy as np,onnxruntime as ort,time
src,x0,y0,x1,cut,passes,out=sys.argv[1],*map(int,sys.argv[2:7]),sys.argv[7]
o=ort.SessionOptions(); o.intra_op_num_threads=4; S=ort.InferenceSession('anime6b.onnx',o,providers=['CPUExecutionProvider']); I=S.get_inputs()[0]; print(I.name,I.shape,I.type,flush=True)
def up(a,T=192,P=12):
    h,w=a.shape[:2]; u=np.zeros((h*4,w*4,3),np.uint8); a2=cv2.copyMakeBorder(a,P,P+T,P,P+T,cv2.BORDER_REFLECT_101 if min(h,w)>P+T else cv2.BORDER_REPLICATE)
    for y in range(0,h,T):
        for x in range(0,w,T):
            t=a2[y:y+T+2*P,x:x+T+2*P,::-1].astype(np.float32).transpose(2,0,1)[None]/255
            r=np.clip(S.run(None,{I.name:t})[0][0].transpose(1,2,0)[...,::-1]*255,0,255).astype(np.uint8); hh,ww=min(T,h-y)*4,min(T,w-x)*4; u[y*4:y*4+hh,x*4:x*4+ww]=r[P*4:P*4+hh,P*4:P*4+ww]
    return u
t0=time.time(); im=cv2.imread(src); a=im[y0:cut+18,x0:x1]; X=4; u=up(a)
if passes==2: u=cv2.resize(u,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); u=up(u); X=8
print('up',u.shape,time.time()-t0,flush=True); c=u.astype(np.float32); h,w=u.shape[:2]; bg=np.median(im[y0:y0+8,x0:x1].reshape(-1,3),0); d=c[...,0]-c[...,2]; db=bg[0]-bg[2]
al=np.clip((.86-d/db)/.5,0,1); hard=(al<.5).astype(np.uint8); n,L=cv2.connectedComponents(hard); outs=np.isin(L,np.unique(np.concatenate([L[0],L[:,0],L[:,-1]])))&(hard>0)
near=cv2.dilate(outs.astype(np.uint8),np.ones((11,11),np.uint8))>0; al=np.where(near,al,1.); f=np.clip((c-(1-al[...,None])*bg)/np.maximum(al[...,None],.15),0,255); k=near&(al<1); f[k]=np.minimum(f[k],f[k][:,1:2]+8)
al*=np.clip(((cut-y0+14)*X-np.arange(h))/(14.*X),0,1)[:,None]; cv2.imwrite(out,np.dstack([f,al*255]).astype(np.uint8))
import mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
lm=vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path=os.environ['FACE_TASK']),num_faces=1)); s=1000/max(h,w); r=lm.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=np.ascontiguousarray(cv2.resize(u,None,fx=s,fy=s)[...,::-1]))).face_landmarks[0]; q=lambda i:np.array([r[i].x*w,r[i].y*h])
json.dump(dict(w=w,h=h,cx=float((q(454)+q(234))[0]/2),eye=float((q(159)+q(145)+q(386)+q(374))[1]/4),faceW=1.065*float(np.linalg.norm(q(454)-q(234)))),open(out[:-4]+'.json','w')); print(open(out[:-4]+'.json').read())
