# Rune King eyes: glowing blue-white eyes painted on Shai's three approved sprites (nothing else in the face changes)
import cv2, json, numpy as np, mediapipe as mp, sys
from mediapipe.tasks import python as T; from mediapipe.tasks.python import vision as V
S='../../wemby-doom/source_code/'; J=json.load(open('sprites.json'))
D=V.FaceLandmarker.create_from_options(V.FaceLandmarkerOptions(base_options=T.BaseOptions(model_asset_path=sys.argv[1])))
E=([33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7],[263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249])
for m in ('neu','hap','sad'):
    a=cv2.imread(S+f'sg_{m}.png',-1).astype(np.float32); al=a[...,3:]/255; w=a[...,:3]*al+255*(1-al); h,W=a.shape[:2]
    p=cv2.copyMakeBorder(w.astype(np.uint8),200,200,200,200,cv2.BORDER_CONSTANT,value=(235,200,150)); r=D.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=np.ascontiguousarray(p[...,::-1]))).face_landmarks
    assert r,m; q=np.array([[l.x*(W+400)-200,l.y*(h+400)-200] for l in r[0]]); k=np.zeros((h,W),np.float32)
    for e in E: c=q[e].mean(0); cv2.fillPoly(k,[((q[e]-c)*[1.06,1.25]+c).astype(np.int32)],1.)
    core=cv2.GaussianBlur(k,(0,0),1.6)[...,None]; hal=np.clip(cv2.GaussianBlur(k,(0,0),16)*1.5,0,.8)[...,None]
    c=a[...,:3]; c=c*(1-hal)+np.array([255,170,70])*hal; c=c*(1-core)+np.array([255,250,225])*core; a[...,:3]=c; cv2.imwrite(f'sgr_{m}.png',a.astype(np.uint8)); J[f'sgr_{m}']=J[f'sg_{m}']; print(m,k.sum())
json.dump(J,open('sprites.json','w'))
