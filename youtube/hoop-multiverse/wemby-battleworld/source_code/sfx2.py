"""Effects for the story part (8.4 s to the end), all synthesised here. usage: sfx2.py <opening.wav> <nar.wav> <out.wav>
The opening's sound (any length) is put first as is, then the narration with effects at about half its level. No music: the owner adds it."""
import sys, wave, numpy as np
import json, os
WA=np.array(json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'p2_warp.json')))); real=lambda t: float(np.interp(t,WA[:,1],WA[:,0]))   # effects are written on the shot clock
R=48000; END=real(54.9); N=int(END*R); rng=np.random.default_rng(7); o=np.zeros(N)
def T(d): return np.arange(int(d*R))/R
def nz(d): return rng.standard_normal(int(d*R))
def fl(x,a,b):
    F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/R); return np.fft.irfft(F*(1/(1+(a/np.maximum(f,1))**4))*(1/(1+(f/b)**4)),len(x))
def add(t,x,g=1.0):
    i=int(real(t)*R); n=min(len(x),N-i); f=min(200,n//4); x=x[:n].copy(); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f); o[i:i+n]+=x*g
def sweep(f0,f1,d): x=T(d); return np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**(x/d))/R)
def whoosh(t,d=.34,g=.5,lo=300,hi=5200): x=T(d); add(t-d*.55,fl(nz(d),lo,hi)*np.sin(np.pi*(x/d)**.8)**2.2,g*.5)
def boom(t,g=1.,f=95,d=1.0): x=T(d); add(t,np.sin(2*np.pi*np.cumsum(36+f*np.exp(-x*13))/R)*np.exp(-x*4.6),g*.9); add(t,fl(nz(d),40,1400)*np.exp(-x*9),g*.55); add(t,fl(nz(.06),1500,9000)*np.exp(-T(.06)*70),g*.35)
def bounce(t,g=.5): x=T(.16); add(t,np.sin(2*np.pi*np.cumsum(90+120*np.exp(-x*60))/R)*np.exp(-x*26),g); add(t,fl(nz(.03),700,4000)*np.exp(-T(.03)*150),g*.3)
def zap(t,g=.4,d=.4): x=T(d); add(t,fl(nz(d)*(rng.random(len(x))>.55),900,7500)*np.exp(-x*8),g*.8); add(t,sweep(1500,120,d)*np.exp(-x*9),g*.25)
def clang(t,g=.4,f=420,d=1.1): x=T(d); add(t,sum(a*np.sin(2*np.pi*f*m*x)*np.exp(-x*k) for a,m,k in ((1,1,5),(.7,2.76,7),(.5,5.4,10),(.3,8.9,16)))*.4,g)
def swish(t,g=.4): x=T(.25); add(t,fl(nz(.25),2200,9000)*np.exp(-((x-.06)/.05)**2),g)
def tick(t,g=.2,f=1500): x=T(.04); add(t,np.sin(2*np.pi*f*x)*np.exp(-x*130),g)
def riser(t,d,g=.3): x=T(d); add(t,fl(nz(d),400,6000)*(x/d)**2.4,g*.6); add(t,sweep(90,360,d)*(x/d)**2,g*.3)
def crowd(t,d,g=.2): x=T(d); add(t,fl(nz(d),350,2200)*np.minimum(1,x*5)*np.minimum(1,(d-x)*3)*(1+.25*np.sin(2*np.pi*3.1*x)),g*.6)
def steps(t,n,p,g=.3):
    for k in range(n): x=T(.12); add(t+k*p,np.sin(2*np.pi*(70-60*x)*x)*np.exp(-x*34)+.3*fl(nz(.12),300,2500)*np.exp(-x*50),g)
def tone(t,d,fs,g): x=T(d); add(t,sum(np.sin(2*np.pi*f*x) for f in fs)*np.minimum(1,x*4)*np.minimum(1,(d-x)*3)/len(fs),g)
# Victor / the worlds
boom(8.4,.9); 
for b,g in ((9.32,.8),(9.76,.8),(10.01,.8),(10.35,.85),(10.52,1.3)): boom(b,g)
tone(8.4,2.7,(55,82.5,110),.10); whoosh(11.16,.4,.8); x=T(1.3); add(11.13,fl(nz(1.3),200,2600)*np.sin(np.pi*x/1.3),.28)
boom(12.42,.5); steps(12.5,5,.37,.35); x=T(.9); add(12.45,fl(nz(.9),2500,9000)*np.exp(-x*4),.14)
whoosh(13.48,.3,.7); crowd(13.45,1.45,.3); clang(14.31,.35,230); boom(14.31,.8)
tone(14.86,1.3,(523,659,784),.035); [tick(14.95+k*.16,.09,(1319,1568,1760,1319,2093,1568,1319,1760)[k]) for k in range(8)]
whoosh(16.14,.4,.6,120,2500); tone(16.2,2.6,(48,72),.14); boom(18.05,1.25,70,1.4)
whoosh(18.74,.3,.5); crowd(18.8,1.95,.12); steps(18.9,3,.4,.2); tick(20.14,.18,760); tick(20.2,.14,560)
boom(20.97,1.35,80,1.2); x=T(.7); add(20.99,fl(nz(.7),200,1800)*np.exp(-x*5),.35)
whoosh(21.78,.3,.6); [bounce(21.86+k*.2,.4) for k in range(3)]; riser(22.35,.4,.35); boom(22.76,1.2); zap(22.76,.4)
tone(23.25,3.3,(41,61.5,82),.18); boom(23.24,.7); x=T(.7); add(23.2,fl(nz(.7),120,1600)*(x/.7)**1.6,.7); zap(23.45,.18,.3); zap(23.72,.5,.5); clang(23.72,.3,640,1.2); boom(23.72,1.2); boom(24.2,.7,60); tone(24.2,2.35,(220,331,442),.035); tone(24.2,2.35,(55,82.5),.12); [(boom(24.2+k*.27,.55,70),zap(24.2+k*.27,.22,.25)) for k in range(4)]; whoosh(25.28,.75,.6); [clang(25.2+k*.1,.08,800+110*k,.5) for k in range(4)]; boom(26.12,1.1)
zap(26.62,.5); zap(26.82,.35); boom(27.04,1.3); whoosh(27.3,.35,.7,120,2500); boom(27.57,1.3,80); clang(27.62,.2,180); crowd(27.6,1.6,.16); [tick(27.6+k*.06,.07,900) for k in range(9)]
riser(29.72,.45,.35); whoosh(29.75,.5,.5); boom(29.74,.8,70,1.4)   # light takes Shai from the floor to Valhalla
for k,f in enumerate((523,659,784,1047)): x=T(1.0); add(29.74+k*.06,np.sin(2*np.pi*f*x)*np.exp(-x*3.2)*np.minimum(1,x*30),.1)
x=T(.9); add(30.0,fl(nz(.9),3000,10000)*np.sin(np.pi*x/.9)**2,.1)
for t in (31.15,31.73): whoosh(t-.04,.26,.8); boom(t+.05,.95)
whoosh(30.57,.3,.5); whoosh(32.38,.3,.4); crowd(32.4,1.2,.12); crowd(33.55,1.0,.42); boom(33.62,1.0); zap(33.62,.2)
whoosh(34.5,.3,.6); x=T(.3); add(34.62,fl(nz(.3),1800,8000)*np.exp(-x*16),.35); whoosh(35.0,.7,.75,200,3500)
[tick(35.44+k*.035,.12,700+45*k) for k in range(14)]; boom(35.92,1.15); 
x=T(1.0); add(36.9,fl(nz(1.0)*(rng.random(len(x))>.985)*7,1500,9000)*(.3+x),.5); add(36.9,fl(nz(1.0),2500,9000)*(x/1.0)**1.5,.13); clang(37.36,.22,1250,1.2); boom(37.36,.6); tone(37.4,1.2,(52,78),.13)
whoosh(38.64,.3,.5,120,2500); x=T(.6); add(38.72,sweep(260,1900,.6)*np.sin(np.pi*x/.6),.07); tick(39.35,.25,2100); boom(39.4,.45)
for t in (40.36,40.82,41.29): boom(t,.6); x=T(.22); add(t,fl(nz(.22),1200,7000)*np.exp(-x*14),.35)
tone(42.08,2.0,(46,69),.13); riser(42.2,1.7,.45); clang(43.95,.42,170,1.3); boom(43.95,.9)
crowd(44.7,1.5,.14); whoosh(45.22,.5,.4); swish(46.14,.6); crowd(46.15,.7,.36); boom(46.75,.8,60)
boom(47.27,.6); crowd(47.3,1.4,.42); clang(47.87,.3,900,1.3); tone(47.3,1.4,(392,494,587),.045)
clang(49.08,.25,520,.5); zap(49.06,.2,.25); clang(49.42,.5,120,1.2); x=T(.85); add(49.45,np.sin(2*np.pi*np.cumsum(170+45*np.sin(2*np.pi*2.3*x)+16*np.sin(2*np.pi*29*x))/R)*np.sin(np.pi*x/.85),.12); x=T(1.0); add(49.5,fl(nz(1.0),200,2600)*np.sin(np.pi*x),.16)
tone(50.3,1.4,(196,247,294),.055); boom(51.72,.5)
whoosh(53.05,.5,.3); swish(53.1,.12); riser(53.1,.57,.3); clang(53.68,.3,196,1.2); tone(53.6,1.25,(41,58,62),.24); boom(53.7,1.35,55,1.2); zap(53.8,.2)
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; return x.reshape(-1,w.getnchannels())
op=rd(sys.argv[1]); na=rd(sys.argv[2])[:,0]; v=np.zeros(N); i=int(8.4*R); n=min(len(na),N-i); v[i:i+n]=na[:n]
env=np.convolve(np.abs(v),np.ones(4800)/4800,'same'); duck=1-.42*np.clip(env/.05,0,1); o=np.tanh(o*.62)*duck; mono=np.tanh((v*2.05+o*.66)*1.0); out=np.stack([mono,mono],1)
m=len(op); op=op if op.shape[1]==2 else np.repeat(op,2,1); out=np.concatenate([op,out[i:]]); out[-4800:]*=np.linspace(1,0,4800)[:,None]; out*=10**(-1.3/20)/np.abs(out).max()
rms=lambda x: 20*np.log10(np.sqrt(np.mean(x**2))+1e-9); print('voice rms',round(rms(v[i:i+n]*2.05),1),'sfx rms',round(rms(o[i:]*.66),1))
w=wave.open(sys.argv[3],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((out*32767).astype('<i2').tobytes()); w.close()
