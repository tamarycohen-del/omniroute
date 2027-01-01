"""Film-poster lettering, drawn by us: scratched metal letters with a green rim, a wide green line under them between two steel rules (owner, Jan 1: the look of a superhero film's poster; no logo is copied).
usage: metal_title.py <picture> <out.jpg> <big font.ttf> <small font.ttf> "<BIG>" "<SMALL>" [centre x] [top y] [cap height] (in pixels of a 1920 wide picture)"""
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import distance_transform_edt as edt,gaussian_filter as gf
src,out,F1,F2,BIG,SMALL=sys.argv[1:7]; cx,top,cap=[float(v) for v in (sys.argv[7:10] or (960,770,150))]
im=Image.open(src).convert('RGB').resize((1920,1080),Image.LANCZOS); K=2; W,H=1920*K,1080*K; rng=np.random.default_rng(4)
def line(txt,font,cap,sx,first=1.0,track=0.05,shear=0.0):
    """mask of one line: cap height in px, horizontal stretch sx, a bigger first letter that hangs below the line"""
    parts=[]; x=0
    for i,c in enumerate(txt):
        k=first if i==0 else 1; f=ImageFont.truetype(font,1000); b=f.getbbox('H'); s=cap*K/(b[3]-b[1])*k; f=ImageFont.truetype(font,int(1000*s))
        if c==' ': x+=cap*K*.42*sx; continue
        bb=f.getbbox(c); m=Image.new('L',(bb[2]-bb[0]+8,bb[3]-bb[1]+8)); ImageDraw.Draw(m).text((4-bb[0],4-bb[1]),c,fill=255,font=f); m=m.resize((int(m.width*sx),m.height),Image.LANCZOS); parts.append((x,m)); x+=m.width+cap*K*track
    w=int(x-cap*K*track); h=max(m.height for _,m in parts); L=Image.new('L',(w,h))
    for px,m in parts: L.paste(255,(int(px),0),m)
    if shear: L=L.transform((int(w+h*shear),h),Image.AFFINE,(1,shear,-h*shear,0,1,0),Image.BICUBIC)
    return L
def put(L,x,y): m=Image.new('L',(W,H)); m.paste(L,(int(x),int(y))); return np.asarray(m,float)/255
big=line(BIG,F1,cap,1.02,1.0,.035,.13); bw=big.width; B=put(big,cx*K-bw/2,top*K); y2=top+cap+cap*.20; sc=cap*.34
small=line(SMALL,F2,sc,1.0,1.0,.24,.13); small=small.resize((int(bw*.965),small.height),Image.LANCZOS); S=put(small,cx*K-small.width/2,(y2+7)*K)
yy,xx=np.mgrid[0:H,0:W]; rule=np.zeros((H,W))
for y,wd in ((y2-5,bw),(y2+sc+20,bw)): rule=np.maximum(rule,((np.abs(yy-y*K)<2.2*K)&(np.abs(xx-cx*K)<wd/2)).astype(float))
def bevel(M,d):
    D=np.minimum(edt(M>.5),d)/d; D=gf(1-(1-D)**2,.9); gy,gx=np.gradient(D); g=d*.55; nz=1/np.sqrt(1+(gx*g)**2+(gy*g)**2); return -gx*g*nz,-gy*g*nz,nz,D
noise=rng.standard_normal((H,W)); brush=gf(noise,(.7,26)); brush/=brush.std(); blot=gf(noise,34); blot/=blot.std(); fine=gf(noise,1.1); fine/=fine.std()
scr=Image.new('L',(W,H)); ds=ImageDraw.Draw(scr)
for _ in range(900): x,y,l,a=rng.random()*W,rng.random()*H,rng.uniform(20,130),rng.normal(-.5,.5); ds.line((x,y,x+l*np.cos(a),y+l*np.sin(a)),fill=int(rng.uniform(40,170)),width=1)
scr=gf(np.asarray(scr,float)/255,.6)
def metal(M,d,y0,h,base):
    nx,ny,nz,D=bevel(M,d); v=np.clip((yy/K-y0)/h,0,1); refl=np.interp(v,[0,.30,.46,.50,.72,1],[.95,.70,.50,.24,.42,.72]); face=refl*(1+.10*brush+.16*blot*(.6+v*.6)+.05*fine)+scr*.28-.10*np.clip(blot-.7,0,1)
    lit=np.clip(nx*-.45+ny*-.80+nz*.25,-1,1); edge=1-np.clip(nz,0,1)**3; L=face*(1-edge*.75)+np.clip(lit,0,1)**1.3*edge*1.25+edge*.06
    return np.clip(L,0,1.3)[...,None]*base
pic=np.asarray(im.resize((W,H),Image.LANCZOS),float)/255
solid=np.maximum(B,rule); allm=np.maximum(solid,S); dist=edt(allm<.5)
pic*=(1-.80*gf((dist<16*K).astype(float),9*K))[...,None]                           # a dark bed, so the letters stand off the picture
G=np.array([.10,1.0,.36]); glow=np.exp(-np.maximum(dist-4*K,0)/(9*K))*.42; pic+=(1-pic)*glow[...,None]*G
def over(M,c): global pic; pic=pic*(1-M[...,None])+c*M[...,None]
dB=edt(B<.5); rim=gf((dB<5.2*K).astype(float),.8); over(rim,np.array([.02,.10,.05])); ring=gf(((dB>2.0*K)&(dB<4.3*K)).astype(float),.8); over(ring,np.array([.22,.95,.45])*(.75+.25*np.sin(xx/K/90+yy/K/40))[...,None])
over(B,metal(B,9*K,top,cap,np.array([.90,.97,1.0])))
over(rule,np.interp(np.abs(xx-cx*K)/(bw/2),[0,1],[.95,.45])[...,None]*np.array([.9,1,.97]))
nx,ny,nz,D=bevel(S,4*K); v=np.clip((yy/K-y2-7)/sc,0,1); dS=edt(S<.5); over(gf((dS<2.4*K).astype(float),.8),np.array([.0,.13,.05])); g=(.62-.22*v+.05*brush+scr*.2)*(nz**2)+np.clip(-ny*.8-nx*.4,0,1)*.8; over(S,g[...,None]*np.array([.30,1.35,.50])+np.clip(-ny,0,1)[...,None]**2*.35)
Image.fromarray((np.clip(pic,0,1)*255).astype(np.uint8)).resize((1920,1080),Image.LANCZOS).save(out,quality=94,subsampling=0)
