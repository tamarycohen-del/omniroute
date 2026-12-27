# soft narrow neck + smaller sprites (from w8/fin4.py)
import json,numpy as np,cv2
B='/tmp/claude-0/s/799467672445/scratchpad/bronny/'; F='/home/user/omniroute/youtube/hoop-multiverse/lebron-bronny/source_code/faces/'; SP={}
for d,p,n in [('f1','lj','neu'),('f1','lj','ser'),('f1','lj','wow'),('f2','lj','hap'),('f2','lj','lau'),('f3','br','neu'),('f3','br','ser'),('f4','br','wow'),('f4','br','hap'),('f5','ar','neu'),('f5','ar','sad'),('f6','nn','neu'),('f6','nn','yel')]:
    K=f'{p}_{n}'
    import os
    if not os.path.exists(f'{B}{d}/sprites.json') or not os.path.exists(f'{B}{d}/{K}.png'): print('wait',K); continue
    a=cv2.imread(f'{B}{d}/{K}.png',-1); m=json.load(open(f'{B}{d}/sprites.json'))[K]; h,w=a.shape[:2]; fw=m['faceW']/1.065; cx,ch=m['cx'],m['chin']
    if K in ('br_wow','br_hap'):   # the second Bronny sheet came out redder: same skin tone as the first one
        lb=lambda c:cv2.cvtColor(np.uint8([[c]]),cv2.COLOR_BGR2LAB)[0,0].astype(np.float32); hx=lambda q:[int(q[i:i+2],16) for i in (5,3,1)]; s0=lb(hx(m['skin'])); s1=lb(hx(json.load(open(B+'f3/sprites.json'))['br_neu']['skin'])); L=cv2.cvtColor(a[...,:3],cv2.COLOR_BGR2LAB).astype(np.float32); wt=np.clip((np.hypot(L[...,1]-128,L[...,2]-128)-8)/(np.hypot(*(s0[1:]-128))-8),0,1.25)[...,None]; print(K,m['skin']); a[...,:3]=cv2.cvtColor(np.clip(L+wt*(s1-s0),0,255).astype(np.uint8),cv2.COLOR_LAB2BGR); m['skin']=json.load(open(B+'f3/sprites.json'))['br_neu']['skin']
    al=a[...,3].astype(np.float32)/255; lab=cv2.cvtColor(a[...,:3],cv2.COLOR_BGR2LAB).astype(np.float32); rgb=m['skin'].lstrip('#'); sk=np.uint8([[[int(rgb[i:i+2],16) for i in (4,2,0)]]]); sl=cv2.cvtColor(sk,cv2.COLOR_BGR2LAB)[0,0].astype(np.float32)
    xs=np.arange(w)[None]; ys=np.arange(h)[:,None]; b0=.19 if p=='lj' else 0; n0,n1=ch+(b0-.05)*fw,ch+(b0+.28)*fw; k=np.clip((.25*fw-abs(xs-cx))/(.05*fw),0,1)*np.clip((n1-ys)/(n1-n0),0,1)**1.3
    neck=(np.linalg.norm(lab-sl,axis=2)<45)&(lab[...,1]>134)&(ys>ch+(b0-.02 if p in('lj','br') else .012)*fw); neck=cv2.dilate(neck.astype(np.uint8),np.ones((5,5)))>0; al=np.where(neck,np.minimum(al,k),al)
    # sheet neck beside the jaw: from the outside in, skin goes until the first beard pixel
    drk=lab[...,0]<62; vis=al>.3
    for y in range(int(ch-.36*fw) if p in ('lj','br') else 10**6,min(h,int(ch+(b0+.02)*fw))):
        for sd in (1,-1):
            R=range(0,int(cx-.12*fw)) if sd>0 else range(w-1,int(cx+.12*fw),-1); R=np.array(R); hit=np.where(drk[y,R]&vis[y,R])[0]
            if len(hit) and hit[0]>0 and vis[y,R[:hit[0]]].sum()>10: al[y,R[:max(0,hit[0]-1)]]=0
    if p in ('ar','nn'):   # loose specks along the jaw
        y0=int(ch-.45*fw); al[y0:]=np.minimum(al[y0:],cv2.GaussianBlur(cv2.morphologyEx(al,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(41,41))),(0,0),2)[y0:])
    if p=='lj': al[int(ch-.14*fw):int(ch+.12*fw),int(cx-.2*fw):int(cx+.2*fw)]=1
    if p=='lj':   # the cut keyed out the white headband (too close to the sheet's grey): put it back from the sheet, under the sprite
        sh=cv2.imread(B+('lebron1' if d=='f1' else 'lebron2')+'_fixed.png'); fx,fy=int(fw*.3),int(fw*.3); ey=m['eye']; pt=a[ey-20:ey+2*fy,cx-fx:cx+fx,:3]; q=cv2.resize(pt,(pt.shape[1]//4,pt.shape[0]//4),interpolation=cv2.INTER_AREA); r=cv2.matchTemplate(sh,q,cv2.TM_SQDIFF); _,_,l0,_=cv2.minMaxLoc(r); ox,oy=l0[0]-(cx-fx)/4,l0[1]-(ey-20)/4
        g0=cv2.GaussianBlur(sh,(3,3),0); mk=np.zeros((sh.shape[0]+2,sh.shape[1]+2),np.uint8); cv2.floodFill(g0.copy(),mk,(3,3),0,(5,5,5),(5,5,5),4|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8)); hd=(mk[1:-1,1:-1]==0).astype(np.uint8); hd=cv2.morphologyEx(hd,cv2.MORPH_OPEN,np.ones((3,3))); hd=cv2.erode(hd,np.ones((3,3)),iterations=2)
        MX=np.float32([[.25,0,ox],[0,.25,oy]]); W2=lambda z:cv2.warpAffine(z,MX,(w,h),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP); u=np.clip(W2(sh.astype(np.float32)),0,255); hm=np.clip((cv2.GaussianBlur(W2(hd.astype(np.float32)),(0,0),6)-.5)*2.6+.5,0,1)*(ys<m['eye']-.12*fw)
        al2=al+hm*(1-al); a=a.astype(np.float32); a[...,:3]=(a[...,:3]*al[...,None]+u*(hm*(1-al))[...,None])/np.maximum(al2,1e-3)[...,None]; al=al2; print('band',K,round(ox,1),round(oy,1))
    s=660/m['faceW']; pm=np.dstack([a[...,:3].astype(np.float32)*al[...,None],al*255]); pm=cv2.resize(pm,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); A=np.clip(pm[...,3:],0,255); o=np.dstack([np.clip(pm[...,:3]/np.maximum(A/255,1e-3),0,255),A]).round().astype(np.uint8)
    cv2.imwrite(f'{F}{K}.png',o); SP[K]={**{q:round(m[q]*s) for q in ('cx','chin','headH','eye','faceW')},'w':o.shape[1],'h':o.shape[0],'skin':m['skin']}; print(K,SP[K])
json.dump(SP,open(F+'sprites.json','w'),indent=1)
