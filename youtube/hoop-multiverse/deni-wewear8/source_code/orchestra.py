# real instruments for the score: FluidR3_GM (Frank Wen, MIT licence; apt: fluidsynth fluid-soundfont-gm). exec'd by score_choice.py after its own synths.
import struct,subprocess,tempfile
from scipy.io import wavfile as _wf
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'; _C={}
def _vl(n):
    o=[n&127]; n>>=7
    while n: o.insert(0,(n&127)|128); n>>=7
    return bytes(o)
def _need(L):
    # one midi file with every missing (program, note, velocity), 7 s apart; percussion = program -1
    L=[q for q in dict.fromkeys(L) if q not in _C]
    if not L: return
    D=7; b=b'\x00\xff\x51\x03'+(500000).to_bytes(3,'big'); gap=0
    for p,m,v in L:
        ch=9 if p<0 else 0
        if p>=0: b+=_vl(gap)+bytes([0xC0,p]); gap=0
        b+=_vl(gap)+bytes([0x90|ch,m,v])+_vl(960*5)+bytes([0x80|ch,m,0]); gap=960*(2*D)-960*5
    b+=_vl(gap)+b'\xff\x2f\x00'; d=tempfile.mkdtemp(); open(d+'/a.mid','wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,960)+b'MTrk'+struct.pack('>I',len(b))+b)
    subprocess.run(['fluidsynth','-ni','-R','0','-C','0','-g','0.6','-r',str(SR),'-F',d+'/a.wav',SF,d+'/a.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    a=_wf.read(d+'/a.wav')[1].astype(np.float32)/32768
    for q in ('a.mid','a.wav'): os.unlink(d+'/'+q)
    os.rmdir(d)
    for i,q in enumerate(L): _C[q]=a[int(i*D*SR):int((i+1)*D*SR)]
def note(p,m,v,d):
    _need([(p,m,v)]); x=_C[(p,m,v)]; n=int(d*SR); return np.pad(x[:n],((0,max(0,n-len(x))),(0,0))).copy()
_rms=lambda x: np.sqrt((x**2).mean())+1e-9
_strings,_piano,_bell,_boom,_tom=strings,piano,bell,boom,tom
def strings(ms,d,a=.5,r=.6,c=2600,sw=0):
    ref=_rms(_strings(ms,d,a,r,c,sw)); t=tt(d); v=int(np.clip(58+c/90,60,118)); y=np.zeros((len(t),2)); lay=[(48,1.)]+([(60,.7)] if c>=2000 else [])+([(61,.55),(52,.5)] if c>=3500 else [])
    L=[(p,m,v) for m in ms for p,_ in lay if m>=40]+[(43,m,v) for m in ms if m<48]; _need(L)
    for m in ms:
        for p,g in lay:
            if m>=40: y+=note(p,m,v,d)*g
        if m<48: y+=note(43,m,v,d)*.9
    e=np.minimum(1,t/max(a,.012))*np.minimum(1,(d-t)/r)*(1+sw*t/d); y=hp(lp(y,min(c*2.4,15000)),50)*e[:,None]; return y*ref/_rms(y)*1.12
def _like(y,ref,k): return y*np.abs(ref).max()/(np.abs(y).max()+1e-9)*k
def piano(m,d=3.2,v=1): t=tt(d); return _like(note(0,m,int(45+60*v),d)*np.minimum(1,(d-t)/.2)[:,None],_piano(m,d,v),1.15)
def bell(m,d=2.6): t=tt(d); return _like((note(9,m,84,d)+.8*note(8,m,84,d))*np.minimum(1,(d-t)/.2)[:,None],_bell(m,d),1.1)
def boom(d=2.2,q0=95,q1=38,n=.35):
    x=_boom(d,q0,q1,n); t=tt(d); k=_like((note(116,36,118,d)+note(-1,35,118,d)).mean(1)*np.minimum(1,(d-t)/.2),x,.75); return x*.72+k
def tom(q=88): m=int(np.clip(round(69+12*np.log2(q/440))+7,34,64)); x=_tom(q); return x*.45+_like(note(116,m,110,.8).mean(1)*np.minimum(1,(.8-tt(.8))/.1),x,.8)
def crash(d=3.2,v=112): t=tt(d); return note(-1,49,v,d)*np.minimum(1,(d-t)/.6)[:,None]*1.1
def horn(ms,t,step,g=.5,d=.7,ps=(60,48)):
    for i,m in enumerate(ms):
        dd=d*(1.9 if i==len(ms)-1 else 1); e=np.minimum(1,tt(dd)/.03)*np.minimum(1,(dd-tt(dd))/.18); y=sum(note(p,m,104,dd) for p in ps); put(_like(y*e[:,None],np.ones(1),.42),t+i*step,g,.1,.5)
def drive(t0,t1,b,g=.3): # short strings, sixteenths
    t=t0; k=0
    while t<t1-.02: y=note(48,b(t)+[24,31,36,31][k%4],112 if k%4==0 else 92,.16)*np.minimum(1,(.16-tt(.16))/.07)[:,None]; put(_like(hp(y,150),np.ones(1),.34),t,g*(1 if k%4==0 else .7),(-1)**k*.25,.25); t+=.125; k+=1
