"""Film-poster lettering for "THE END / OF THE WORLD", every letter drawn here as a polygon (owner, Jan 1: as close as possible to the letters of the superhero poster he sent): tall slanted steel letters with cut corners, a huge first letter that hangs down, a thin green rim, wide green letters between two steel rules. No logo is copied.
usage: metal_title.py <picture> <out.jpg> [centre x] [top y of the letters] [cap height] (pixels of a 1920 wide picture)"""
import sys,numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import distance_transform_edt as edt,gaussian_filter as gf
src,out=sys.argv[1:3]; cx,top,cap=[float(v) for v in (sys.argv[3:6] or (960,786,186))]; SH=.27
K=2; W,H=1920*K,1080*K; rng=np.random.default_rng(4); im=Image.open(src).convert('RGB').resize((W,H),Image.LANCZOS)
BIG={'T':([(0,-.33),(1.10,-.33),(1.10,-.10),(.69,-.10),(.69,1.44),(.37,1.44),(.37,-.10),(0,-.10)],[],.79),
 'H':([(0,0),(.27,0),(.27,.39),(.46,.39),(.46,0),(.73,0),(.73,1),(.46,1),(.46,.59),(.27,.59),(.27,1),(0,1)],[],.73),
 'E':([(.07,0),(.66,0),(.61,.19),(.27,.19),(.27,.385),(.56,.385),(.47,.585),(.27,.585),(.27,.81),(.60,.81),(.55,1),(.07,1),(0,.94),(0,.06)],[],.60),
 'N':([(0,0),(.29,0),(.53,.60),(.53,0),(.79,0),(.79,1),(.51,1),(.26,.40),(.26,1),(0,1)],[],.79),
 'D':([(0,0),(.61,0),(.73,.09),(.73,.89),(.60,1),(0,1)],[[(.27,.19),(.43,.19),(.46,.22),(.46,.77),(.42,.81),(.27,.81)]],.73)}
SM={'O':([(.16,0),(1.06,0),(1.2,.15),(1.2,.85),(1.04,1),(.14,1),(0,.85),(0,.15)],[[(.31,.25),(.89,.25),(.89,.75),(.31,.75)]],1.2),
 'F':([(0,0),(1.14,0),(1.14,.25),(.31,.25),(.31,.41),(1.0,.41),(1.0,.65),(.31,.65),(.31,1),(0,1)],[],1.1),
 'T':([(0,0),(1.2,0),(1.2,.25),(.755,.25),(.755,1),(.445,1),(.445,.25),(0,.25)],[],1.2),
 'H':([(0,0),(.31,0),(.31,.38),(.87,.38),(.87,0),(1.18,0),(1.18,1),(.87,1),(.87,.63),(.31,.63),(.31,1),(0,1)],[],1.18),
 'E':([(0,0),(1.14,0),(1.14,.25),(.31,.25),(.31,.39),(1.02,.39),(1.02,.62),(.31,.62),(.31,.75),(1.14,.75),(1.14,1),(0,1)],[],1.14),
 'W':([(0,0),(.30,0),(.30,.66),(.60,.20),(.88,.20),(1.18,.66),(1.18,0),(1.48,0),(1.48,.85),(1.34,1),(1.06,1),(.74,.52),(.42,1),(.14,1),(0,.85)],[],1.48),
 'R':([(0,0),(1.06,0),(1.2,.14),(1.2,.50),(1.06,.66),(.98,.66),(1.22,1),(.84,1),(.60,.67),(.31,.67),(.31,1),(0,1)],[[(.31,.25),(.89,.25),(.89,.43),(.31,.43)]],1.2),
 'L':([(0,0),(.31,0),(.31,.75),(1.10,.75),(1.10,1),(0,1)],[],1.1),
 'D':([(0,0),(1.02,0),(1.2,.18),(1.2,.82),(1.02,1),(0,1)],[[(.31,.25),(.89,.25),(.89,.75),(.31,.75)]],1.2)}
def lay(txt,G,track,space):
    x=0; o=[]
    for c in txt:
        if c==' ': x+=space-track; continue
        o.append((c,x)); x+=G[c][2]+track
    return o,x-track
def draw(o,G,x0,y0,h,sx,r):
    m=Image.new('L',(W,H)); d=ImageDraw.Draw(m); f=lambda p,x:[((x0+(px+x)*h*sx+(1-py)*h*SH)*K,(y0+py*h)*K) for px,py in p]
    for c,x in o:
        d.polygon(f(G[c][0],x),fill=255)
        for q in G[c][1]: d.polygon(f(q,x),fill=0)
    return np.clip((gf(np.asarray(m,float)/255,r)-.5)*r*1.6+.5,0,1)            # slightly rounded corners
o,w=lay('THE END',BIG,.085,.36); wT=w*cap; x0=cx-(wT+cap*SH)/2; B=draw(o,BIG,x0,top,cap,1,2.6)
yy,xx=np.mgrid[0:H,0:W].astype(float); sc=cap*.245; r1=top+cap+cap*.085; y2=r1+cap*.065; r2=y2+sc+cap*.065
tx=lambda y:x0+.69*cap+(1-(y-top)/cap)*cap*SH                                    # right edge of the hanging stem
L0=tx(y2+sc)+cap*.16; R0=x0+wT+.02*cap; o2,w2=lay('OF THE WORLD',SM,.40,.98); S=draw(o2,SM,L0,y2,sc,(R0-L0-sc*SH-cap*.06)/(w2*sc),1.6)
rule=np.zeros((H,W))
for y,a,b in ((r1,tx(r1)+cap*.13,R0+cap*.0),(r2,tx(r2)+cap*.13,R0-cap*.05)): rule=np.maximum(rule,np.clip(2.6*K-np.abs(yy-y*K),0,1)*np.clip(xx-a*K,0,1)*np.clip(b*K-xx,0,1))
n=rng.standard_normal((H,W)); nrm=lambda a:a/a.std(); cloud=nrm(gf(n,46*K/2)+.0); cloud2=nrm(gf(rng.standard_normal((H,W)),11*K/2)); grit=nrm(gf(n,1.3)); pit=nrm(gf(n,3.2))
scr=Image.new('L',(W,H)); ds=ImageDraw.Draw(scr)
for _ in range(2600):
    x,y=x0*K+rng.random()*wT*1.1*K,(top-.4*cap)*K+rng.random()*cap*2*K; l=rng.gamma(2,34); a=rng.normal(-.35,.7); ds.line((x,y,x+l*np.cos(a),y+l*np.sin(a)),fill=int(rng.uniform(40,215)),width=1)
scr=gf(np.asarray(scr,float)/255,.55)
def normals(M,d):
    D=np.minimum(edt(M>.5),d)/d; gy,gx=np.gradient(gf(D*d*.9,.8)); nz=1/np.sqrt(1+gx**2+gy**2); return -gx*nz,-gy*nz,nz
def steel(M,d,y0,h):
    nx,ny,nz=normals(M,d); v=np.clip((yy/K-y0)/h,0,1); e=np.clip(1-nz,0,1)/.29; e=np.clip(e,0,1)
    f=np.interp(v,[0,.35,.62,.80,1],[.80,.70,.58,.40,.34])+.055*cloud+.018*cloud2; f*=1+.07*grit-.07*np.clip(pit-1.4,0,2); f+=scr*.24
    cold=np.clip(1-v*1.25+.18*cloud,0,1)[...,None]; tint=cold*np.array([.88,1.0,1.10])+(1-cold)*np.array([1.03,1.0,.97])
    lit=np.clip(nx*.62+ny*.50,-1,1); shine=np.clip(.75+.45*cloud2,.15,1.4); bev=f*.55+np.clip(lit,0,1)*1.65*shine+np.clip(-lit,0,1)*.22       # the bright inner edge faces right and down, like the poster
    return np.clip(f*(1-e)+bev*e,0,1.15)[...,None]*(tint*(1-e[...,None])+e[...,None]*np.array([.95,1.0,1.02]))
pic=np.asarray(im,float)/255; allm=np.maximum(np.maximum(B,rule),S); dA=edt(allm<.5); dB=edt(B<.5)
pic*=(1-.72*gf((dA<15*K).astype(float),9*K))[...,None]
halo=np.exp(-np.maximum(dB-6*K,0)/(5.5*K))*.34; pic+=(1-pic)*halo[...,None]*np.array([.55,.95,.72])
def over(M,c): global pic; pic=pic*(1-M[...,None])+c*M[...,None]
ramp=lambda a:np.clip(a+.5,0,1); over(ramp(6.2*K-dB),np.array([.02,.11,.05])); hot=np.clip(.62+.30*cloud2+.25*np.sin(xx/K/70+yy/K/45),.35,1.35)
ring=ramp(5.6*K-dB)*ramp(dB-3.0*K); over(ring,np.array([.13,.92,.32])*hot[...,None]+np.clip(hot-1,0,1)[...,None]*np.array([.9,.9,.9]))
over(B,steel(B,5.2*K,top-.33*cap,cap*1.45)); over(rule,(np.interp((xx/K-L0)/(R0-L0),[0,.12,.5,.85,1],[.55,.85,.50,.80,.45])*(1+.1*grit))[...,None]*np.array([.97,1,.98]))
nx,ny,nz=normals(S,2.6*K); dS=edt(S<.5); over(ramp(1.8*K-dS),np.array([.01,.12,.04])); v=np.clip((yy/K-y2)/sc,0,1); g=(.70-.20*v+.075*cloud2+.05*grit+scr*.12); e=np.clip((1-nz)/.29,0,1); lit=np.clip(-nx*.5-ny*.7,-1,1)
over(S,(g*(1-e)+(g*.7+np.clip(lit,0,1)*.75)*e)[...,None]*np.array([.16,1.12,.30])+(np.clip(lit,0,1)*e)[...,None]*.22)
Image.fromarray((np.clip(pic,0,1)*255).astype(np.uint8)).resize((1920,1080),Image.LANCZOS).save(out,quality=95,subsampling=0)
