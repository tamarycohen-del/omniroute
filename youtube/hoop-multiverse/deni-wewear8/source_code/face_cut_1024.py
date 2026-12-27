# new sheets (Dec 27): all nine share one framing (1024 px); u_*.png = EDSR crop from (230,70), 2x
import cv2,json,sys,os,numpy as np
N='/tmp/claude-0/s/799467672445/scratchpad/w8/nf/'; F=os.environ.get('OUT',N+'out/'); os.makedirs(F,exist_ok=True); H='/home/user/omniroute/youtube/hoop-multiverse/deni-wewear8/source_code/faces/'
X=lambda x:(x-230)*2; Y=lambda y:(y-70)*2; SP=json.load(open(H+'sprites.json'))
def warp(a,D):   # D: (x,y,dx,dy,sigma) in sheet pixels; content at (x,y) moves by (dx,dy)
    h,w=a.shape[:2]; yy,xx=np.mgrid[0:h,0:w].astype(np.float32); mx,my=xx.copy(),yy.copy()
    for x,y,dx,dy,s in D: k=np.exp(-((xx-X(x))**2+(yy-Y(y))**2)/(2*(2*s)**2)); mx-=2*dx*k; my-=2*dy*k
    return cv2.remap(a,mx,my,cv2.INTER_CUBIC)
def bulge(a,C):   # C: (x,y,rx,ry,k) taller eyes
    h,w=a.shape[:2]; yy,xx=np.mgrid[0:h,0:w].astype(np.float32); my=yy.copy()
    for x,y,rx,ry,k in C: r=np.clip(1-((xx-X(x))/(2*rx))**4-((yy-Y(y))/(2*ry))**2,0,1); my=np.where(r>0,Y(y)+(my-Y(y))*(1-k*r**.7),my)
    return cv2.remap(a,xx,my.astype(np.float32),cv2.INTER_CUBIC)
def matte(a):   # flat grey sheet: flood from the corners on the difference, soft edge, colours refilled from inside
    bg=np.median(np.vstack([a[:30,:30].reshape(-1,3),a[:30,-30:].reshape(-1,3)]),0); d=np.linalg.norm(cv2.GaussianBlur(a,(3,3),0).astype(np.float32)-bg,axis=2); bgm=(d<34).astype(np.uint8); n,cc,st,_=cv2.connectedComponentsWithStats(bgm); h,w=bgm.shape
    out=np.zeros_like(bgm)
    for i in range(1,n):
        x,y,bw,bh,ar=st[i]
        if x==0 or y==0 or x+bw==w or y+bh==h or (y<Y(330) and ar>40): out|=(cc==i).astype(np.uint8)   # outside + gaps between curls
    out=cv2.dilate(out,np.ones((3,3))); al=1-out.astype(np.float32); al=np.clip((cv2.GaussianBlur(al,(0,0),1.6)-.5)*1.7+.5,0,1)
    solid=cv2.erode((al>.99).astype(np.uint8),np.ones((3,3))); g=a.astype(np.float32); k=cv2.GaussianBlur(solid.astype(np.float32),(0,0),4)[...,None]; f=cv2.GaussianBlur(g*solid[...,None],(0,0),4)/np.maximum(k,1e-3); return np.where((solid==0)[...,None]&(k>1e-3),f,g),al
def save(name,c,al,s):
    pm=np.dstack([c*al[...,None],al*255]).astype(np.float32); pm=cv2.resize(pm,None,fx=s,fy=s,interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC); A=np.clip(pm[...,3:],0,255); o=np.dstack([np.clip(pm[...,:3]/np.maximum(A/255,1e-3),0,255),A]).round().astype(np.uint8); cv2.imwrite(F+name+'.png',o); return o
def deni(name,a,chin):
    c,al=matte(a); h,w=al.shape; xs=np.arange(w)[None]; ys=np.arange(h)[:,None]; g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY); cx,fw=X(512),2*404
    dk=(g<75); low=np.full(w,-1.)
    for x in range(X(309),X(714)):
        q=np.where(dk[Y(500):Y(870),x])[0]; low[x]=Y(500)+q[-1] if len(q) else -1
    ok=np.where(low>0)[0]; low=np.interp(np.arange(w),ok,low[ok],left=1e6,right=1e6); m=(np.arange(w)>=X(309))&(np.arange(w)<=X(714)); low[m]=cv2.medianBlur(low[m].astype(np.float32).reshape(1,-1),5).ravel()
    head=np.clip(low[None]+2.5-ys,0,1); side=(np.arange(w)<X(309))|(np.arange(w)>X(714)); head[:,side]=1
    k=np.clip((.25*fw-abs(xs-cx))/(.05*fw),0,1)*np.clip((Y(chin)+.3*fw-ys)/(.3*fw),0,1)**1.3; al=al*np.maximum(head,k); al[Y(chin)+int(.3*fw):]=0
    yy,xx=np.where(al>.02); x0,x1,y0,y1=xx.min(),xx.max()+1,yy.min(),yy.max()+1; s=620/fw; o=save('d8_'+name,c[y0:y1,x0:x1],al[y0:y1,x0:x1],s)
    sk=np.median(np.vstack([a[Y(560):Y(580),X(385):X(405)].reshape(-1,3),a[Y(560):Y(580),X(620):X(640)].reshape(-1,3)]),0)[::-1].astype(int)
    SP['d8_'+name]=dict(cx=round((cx-x0)*s),chin=round((Y(chin)-y0)*s),headH=round((Y(chin)-y0)*s),eye=round((Y(463)-y0)*s),faceW=660,w=o.shape[1],h=o.shape[0],skin='#%02x%02x%02x'%tuple(sk)); print(name,SP['d8_'+name])
def u(n): a=cv2.imread(N+'l_'+n+'.png').astype(np.float32); return np.clip(a+.55*(a-cv2.GaussianBlur(a,(0,0),1.6)),0,255).astype(np.uint8)   # Lanczos 2x + light sharpen: the sheets are clean vector art
if __name__=='__main__':
    neu=u('neu')
    for n,c in (('neu',806),('det',806),('hap',808),('joy',820),('shut',806)): deni(n,u(n),c)
    wor=warp(neu,[(470,418,0,-15,26),(556,418,0,-15,26),(362,425,0,9,24),(664,425,0,9,24),(432,664,0,13,20),(592,664,0,13,20)]); deni('wor',wor,806)
    sho=warp(neu,[(415,415,0,-15,40),(611,415,0,-15,40)]); sho=bulge(sho,[(417,464,64,48,.13),(604,464,64,48,.13)]); deni('sho',sho,806)
    for a,b in (('prd','hap'),('win','joy'),('sad','wor')): cv2.imwrite(F+'d8_'+a+'.png',cv2.imread(F+'d8_'+b+'.png',-1)); SP['d8_'+a]=SP['d8_'+b]
    json.dump(SP,open(F+'sprites.json','w'),indent=1)
    for n,m in (('det','kdet'),('open','kopen'),('chew','kchew'),('choc','kchoc'),('face','kdet')):
        c,al=matte(u(m)); x0,x1=X(512-262),X(512+262); y0,y1=Y(90),Y(932); save('hb_'+n,c[y0:y1,x0:x1],al[y0:y1,x0:x1],720/(2*496))   # ears = 720 px wide, the curls stick out 20 px each side
    # the head from behind: his new curls over the old back (ears, neck, short fade stay)
    c,al=matte(neu); g=cv2.cvtColor(neu,cv2.COLOR_BGR2GRAY); h,w=g.shape
    dark=((g<105)&(np.arange(h)[:,None]<Y(392))).astype(np.float32)*al; top=al*(np.arange(h)[:,None]<Y(330)); 
    ys,xs=np.mgrid[0:h,0:w].astype(np.float32); sx=(xs/2+230); sy=(ys/2+70)
    base=np.array([26,29,38],np.float32)   # darkest hair (bgr)
    base=np.median(neu[Y(330):Y(420),X(285):X(305)].reshape(-1,3),0).astype(np.float32)
    nape=545-95*np.clip(abs(sx-512)/215,0,1)**2.2+9*np.sin(sx*.33)*np.cos(sx*.11)+6*np.sin(sx*.79); cap=np.clip((nape-sy)/1.2,0,1)*np.clip((228-abs(sx-512))/1.5,0,1)*(sy>255); sidec=al*(sy<455)*((sx<330)|(sx>690)); hair=np.maximum.reduce([np.where(sy<270,al,0),cap*np.where(sy<455,np.maximum(al,0),1),sidec])
    C=np.broadcast_to(base,neu.shape).copy(); hi=((g>38)&(g<105)&(sy<310)).astype(np.float32); lum=neu.astype(np.float32); up=(sy<268)[...,None]; C=np.where(up,c,C)
    curl=(np.clip((g.astype(np.float32)-g[Y(330):Y(420),X(285):X(305)].mean()-8)/14,0,1)*(g<110)*(sy>150)*(sy<300))
    for dx,dy,fl,am in ((0,118,1,.95),(26,212,0,.8),(-34,268,1,.55)):
        m=curl[:, ::-1] if fl else curl; q=neu[:, ::-1] if fl else neu; M=np.float32([[1,0,2*dx],[0,1,2*dy]]); m2=cv2.warpAffine(m,M,(w,h)); q2=cv2.warpAffine(q,M,(w,h)).astype(np.float32); m2=m2*am*(sy>262)*np.clip((nape-10-sy)/12,0,1); C=C*(1-m2[...,None])+q2*m2[...,None]
    for n in ('man','kid'):
        o=cv2.imread(H+'hb_'+n+'.png',-1) if not os.path.exists(N+'old_hb_'+n+'.png') else cv2.imread(N+'old_hb_'+n+'.png',-1); cv2.imwrite(N+'old_hb_'+n+'.png',o); S=o.shape[1]/(2*(482 if n=='man' else 496)); pad=round(26*2*S); x0,x1=512-(241 if n=='man' else 248)-26,512+(241 if n=='man' else 248)+26
        cw=o.shape[1]+2*pad; Cr=cv2.resize(C[Y(90):,X(x0):X(x1)].astype(np.float32),None,fx=S,fy=S,interpolation=cv2.INTER_AREA); Hr=cv2.resize(hair[Y(90):,X(x0):X(x1)].astype(np.float32),None,fx=S,fy=S,interpolation=cv2.INTER_AREA)
        T=np.zeros((o.shape[0],cw,4),np.float32); T[:,pad:pad+o.shape[1]]=o; hh,ww=min(T.shape[0],Hr.shape[0]),min(cw,Hr.shape[1]); Hm=np.zeros(T.shape[:2],np.float32); Hm[:hh,:ww]=Hr[:hh,:ww]; Cm=np.zeros(T.shape[:2]+(3,),np.float32); Cm[:hh,:ww]=Cr[:hh,:ww]
        yk=int(.38*T.shape[0]); T[:yk,:,3]=0; A=T[...,3]/255; A2=Hm+A*(1-Hm); T[...,:3]=(Cm*Hm[...,None]+T[...,:3]*(A*(1-Hm))[...,None])/np.maximum(A2,1e-3)[...,None]; T[...,3]=A2*255; cv2.imwrite(F+'hb_'+n+'.png',np.clip(T,0,255).round().astype(np.uint8)); print(n,T.shape,'pad',pad)
    I=[]
    for k in ['d8_'+q for q in ('neu','det','hap','joy','shut','wor','sho')]+['hb_'+q for q in ('det','open','chew','choc','man','kid')]:
        a=cv2.imread(F+k+'.png',-1).astype(np.float32); al=a[...,3:]/255; o=a[...,:3]*al+np.array([60,120,40])*(1-al); o=cv2.resize(o.astype(np.uint8),(round(520*o.shape[1]/o.shape[0]),520),interpolation=cv2.INTER_AREA); cv2.putText(o,k,(4,18),0,.6,(255,255,255),2); I.append(o)
    cv2.imwrite(N+'sheet.png',np.hstack(I[:7])); cv2.imwrite(N+'sheet2.png',np.hstack(I[7:]))
