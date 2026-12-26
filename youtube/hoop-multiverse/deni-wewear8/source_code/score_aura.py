# sound for the film "He Kept Walking" (all synthesised) + free narration. usage: python3 score_aura.py <voice dir> out.wav
import os,sys; H=os.path.dirname(os.path.abspath(__file__)); src=open(H+'/score8.py').read()
exec(src[:src.index('# D major')].replace('DUR=32.4','DUR=51.5'))
from scipy.io import wavfile
from scipy.signal import resample_poly
def nz(d,lo,hi,a=.3,r=.3): t=tt(d); return np.stack([lp(hp(rng.normal(size=len(t)),lo),hi) for _ in 'lr'],1)*(np.minimum(1,t/a)*np.minimum(1,(d-t)/r))[:,None]
def buzz(d=.34): t=tt(d); return lp(np.sign(np.sin(2*np.pi*152*t))*.35+np.sin(2*np.pi*76*t)*.6,900)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.04)
def door(v=1): t=tt(1.4); y=np.sin(2*np.pi*np.cumsum(46+74*np.exp(-t*20))/SR)*np.exp(-t*5)+lp(rng.normal(size=len(t)),1500)*np.exp(-t*30)*2.2+hp(lp(rng.normal(size=len(t)),4200),700)*np.exp(-t*60)*.9; u=np.maximum(0,t-.055); y+=(t>.055)*lp(rng.normal(size=len(t)),2600)*np.exp(-u*55)*.9; return np.tanh(1.7*y)*.85*v
P=lambda ms,t,s,g=.55: [put(piano(m,2.2,.75),t+i*s,g,(-1)**i*.2,.6) for i,m in enumerate(ms)]
S=lambda c,t,d,g=.7,a=.3,r=.4,lpf=2200,sw=0: put(strings(c,d,a,r,lpf,sw),t,g,send=.5)
def hat(d=.06): t=tt(d); return hp(rng.normal(size=len(t)),7000)*np.exp(-t*70)*.22
def ding(m=88): return bell(m,1.2)+bell(m+7,1.2)*.6
def slap(): t=tt(.5); return np.tanh(2*(np.sin(2*np.pi*np.cumsum(90+60*np.exp(-t*30))/SR)*np.exp(-t*12)+lp(hp(rng.normal(size=len(t)),300),3500)*np.exp(-t*60)*1.8))*.7
def beat(t0,t1,step,g=.5):
    t=t0; k=0
    while t<t1-.02: put(tom([84,0,96,84,0,110,84,96][k%8]) if [84,0,96,84,0,110,84,96][k%8] else hat(),t,g if [1,0,1,1,0,1,1,1][k%8] else g*.7,(-1)**k*.2,.25); put(hat(),t,.35,.3,.1); t+=step; k+=1
def match(): t=tt(.5); return hp(lp(rng.normal(size=len(t)),7000),1500)*np.minimum(1,t/.02)*np.exp(-t*9)*.5
def sub(m,d=.9): t=tt(d); q=f(m); return np.tanh(2.2*np.sin(2*np.pi*np.cumsum(q*(1+1.6*np.exp(-t*34)))/SR)*np.exp(-t*2.6))*np.minimum(1,(d-t)/.05)*.75
def step(v=1): t=tt(.6); return np.tanh(2*(np.sin(2*np.pi*np.cumsum(52+70*np.exp(-t*30))/SR)*np.exp(-t*8)+lp(rng.normal(size=len(t)),1100)*np.exp(-t*40)*1.4))*.8*v
def lampoff(): t=tt(.5); return np.tanh(2*(np.sin(2*np.pi*np.cumsum(70+90*np.exp(-t*40))/SR)*np.exp(-t*14)+hp(lp(rng.normal(size=len(t)),5000),900)*np.exp(-t*70)*1.4))*.8
def fire(d,g=.5): x=nz(d,120,1500,.3,.3); t=tt(d); put(x*(1+.35*np.sin(2*np.pi*7.3*t)+.25*np.sin(2*np.pi*11.7*t))[:,None],T0,g,0,.3)
def crowd(t,d,g=.8,a=.15): x=nz(d,250,3400,a,.5)*(1+.3*np.sin(2*np.pi*.8*tt(d)))[:,None]; put(x,t,g,0,.45)
# a walk: one step every half second (B minor), hats and a sub bass under it
def walk(t0,t1,L=1,bass=(35,35,31,33)):
    t=t0; k=0
    while t<t1-.02:
        put(step(),t,.75,(-1)**k*.15,.4)
        if L>1: put(hat(),t+.25,.7,.3,.1); put(hat(.03),t+.375,.4,-.3,.1)
        if L>1 and k%2==0: put(sub(bass[(k//2)%4]),t,.55,0,.1)
        if L>1 and k%4==2: put(clap(),t,.6,0,.4)
        if L>2: put(hat(.03),t+.125,.35,-.2,.1); put(tom(96),t+.375,.3,.3,.2)
        t+=.5; k+=1
# 0: the draft. eight lights slam off, a held breath, the name, the roar
S([23,35,47],0,1.7,.6,.02,.05,700,.6); [put(lampoff(),q,.55+.04*i,(-1)**i*.3,.5) for i,q in enumerate((.12,.28,.44,.6,.76,.92,1.08,1.24))]; put(whoosh(.6,300,4000,.95),1.1,.5); put(bell(83,2),1.3,.4,0,.7)
put(boom(3,130,30,.8),1.7,1.2,send=.8); S([35,47,54,59,62,66],1.7,2.1,1.0,.03,.4,3400); crowd(2.6,1.4,.5); T0=1.7; fire(2,.3); put(boom(2,110,34,.5),2.34,.8)
# eight backs, one note each
S([35,42,47],3.8,2.8,.5,.2,.3,800); [put(piano([59,62,61,59,57,55,54,54][i],1.6,.6),4.38+.2*i,.42,(-1)**i*.4,.6) for i in range(8)]; [put(tom(70),4.38+.2*i,.35) for i in range(8)]
walk(6.5,8.5,1); S([35,47,54,59],6.5,2.1,.7,.05,.2,1500,.5); T0=6.5; fire(2,.3)
# asleep; TRADED; the eyes open
S([31,43,50],8.5,1.6,.4,.3,.1,600); [put(piano(m,2,.4),8.55+.45*i,.35,.2,.8) for i,m in enumerate((74,71,66))]
put(slap(),10.12,1.5,send=.6); put(boom(2,120,32,.7),10.12,1.0,send=.7); S([30,37,42,43],10.12,1.1,.5,.02,.1,900)
put(boom(2,100,32,.4),11.07,.8); put(whoosh(.8,250,4200,.95),11.2,.6); T0=11.07; fire(.9,.45)
walk(12.0,14.0,2); S([35,47,54,59,62],12.0,2.0,.8,.03,.1,2200,.5); put(slap(),12.3,1.0); put(glass(1.2),12.3,.8,0,.5); T0=12; fire(2,.35)
# all-star
walk(14.0,18.5,2,(31,31,33,33)); S([43,50,55,59,62],14,1.6,.8,.05,.05,2400,.6); put(whoosh(1.2,300,5000,.96),14.4,.6); put(boom(3,130,30,.8),15.55,1.1,send=.7); S([33,45,52,57,61,64,69],15.55,1.0,1.0,.02,.1,4000); [put(bell(m,2),15.57+.07*i,.28,(-1)**i*.4,.7) for i,m in enumerate((81,85,88,93))]
S([38,50,57,62,66,69],16.5,2.0,.95,.05,.1,3800); crowd(16.3,2.4,.4,.8); P([74,78,81,86],16.5,.25,.5)
walk(18.5,22.45,3); S([35,47,54,59,62,66],18.5,2.0,1.0,.03,.1,3600,.3); put(boom(2,120,32,.6),18.6,.8); T0=18.6; fire(2.1,.45); S([31,43,50,55,59],20.5,1.95,.9,.05,.03,2600,.5); put(whoosh(1.2,300,4500,.96),21.3,.5)
# seventh. he stops. nothing.
put(boom(3.2,120,26,.8),22.43,1.4,send=.9); put(slap(),22.43,1.0,send=.8); S([30,37,42],22.45,1.2,.5,.02,.5,700); put(whoosh(1.3,3500,200,.1),22.6,.4); put(step(.8),23.62,.8,0,.9)
put(piano(59,3,.35),25.55,.4,0,.8); put(piano(66,3,.35),26.4,.35,0,.8); S([47,54,59],25.8,1.9,.35,.7,.3,1200); put(boom(1.6,80,34,.2),27.68,.6); S([43,55,59,62,66],27.68,1.5,.6,.1,.1,2200,.7); put(piano(74,3,.5),27.7,.45,0,.8)
# the world: the steps come back, one layer per city
walk(29.2,31.0,1); walk(31.0,32.75,2,(31,31,33,33)); walk(33.0,34.4,3,(33,33,33,33))
for c,t,d in(([35,47,54,59,62],29.2,1.8),([43,50,55,59,62],31.0,1.75),([45,52,57,61,64],32.75,1.65)): S(c,t,d,.7,.04,.06,2600,.4); put(whoosh(.35,500,4000,.7),t-.2,.4)
[put(ding(m),t,.5) for t,m in((30.55,90),(32.2,91),(34.1,93))]
for i in range(3): put(boom(1.6,110+14*i,34,.6),34.4+.62*i,.9); S([[35,47,54,59,62],[37,49,54,57,61],[38,50,57,62,66]][i],34.4+.62*i,.62,.8+.15*i,.02,.03,2400+900*i,.5); T0=34.4+.62*i; fire(.7,.3+.12*i)
put(whoosh(2.3,200,6000,.98),34.45,.9); t=34.4
while t<36.2: put(tom(90+20*(t-34.4)),t,.45+.12*(t-34.4),0,.2); t+=.125
# TURBO
put(boom(4,150,27,1),36.75,1.5,send=.9); put(slap(),36.75,.9); S([38,50,57,62,66,69,74],36.75,1.7,1.25,.02,.1,5400); T0=36.75; fire(1.7,.55); crowd(37.5,1.2,.4); [put(bell(m,2),36.77+.07*i,.26,(-1)**i*.4,.7) for i,m in enumerate((74,78,81,86,90))]; beat(37.0,38.3,.125,.45)
for i,q in enumerate((38.4,39.08,39.48,40.0)): put(boom(1.8,120+10*i,34,.7),q,1.0+.1*i); put(clap(),q,.6); S([[43,55,59,62,67],[45,57,61,64,69],[47,59,62,66,71],[38,50,57,62,66,69,74]][i],q,(.68,.4,.52,1.3)[i],1.05,.02,.04,4200,.3)
crowd(40.0,1.3,.6); beat(40.0,41.2,.125,.45)
# the tunnel: quiet, his steps, the crowd behind the wall, rising
[put(step(),41.5+.5*k,.8,(-1)**k*.15,.8) for k in range(6)]; x=nz(3.1,80,500,.8,.02)*np.linspace(.3,1.4,int(3.1*SR))[:,None]; put(x,41.3,1.0,0,.6); S([33,45,52,57],41.3,3.05,.8,.5,.02,1400,1.8); put(whoosh(1.9,250,6000,.98),42.45,.9)
# the arena
put(boom(4,140,28,1),44.4,1.4,send=.9); crowd(44.4,7.0,.85,.05); [S(c,t,d,1.15,.03,.1,5200) for c,t,d in(([38,50,57,62,66,69,74],44.4,1.5),([43,55,62,67,71,74],45.9,1.0),([45,57,64,69,73,76],46.9,1.1),([38,50,57,62,66,69,74],48.0,2.0),([43,55,59,62,67,71],50.0,.75),([38,50,57,62,66,69,74],50.75,.75))]; beat(45.9,50.7,.125,.5); [put(clap(),46.4+1.0*k,.55) for k in range(5)]; P([81,83,86,90],45.95,.25,.6)
def pop(m): t=tt(.16); return np.sin(2*np.pi*np.cumsum(m*(1+1.2*np.exp(-t*50)))/SR)*np.exp(-t*26)*.8
put(boom(2,130,32,.6),48.0,1.0); [(put(pop((370,415,494,587)[i]),48.77+.12*i,.8,(-.5,.5,-.5,.5)[i],.3),put(bell((78,81,83,86)[i],1.2),48.79+.12*i,.25,0,.6)) for i in range(4)]; put(boom(2.5,130,30,.7),50.75,1.1)
t=tt(3); ir=np.stack([lp(rng.normal(size=len(t)),6000) for _ in 'lr'],1)*np.exp(-t*2.4)[:,None]*np.minimum(1,t/.02)[:,None]; ir/=np.sqrt((ir**2).sum(0)); y=hp(dry[:N]+.75*np.stack([fftconvolve(hp(wet[:,c],180),ir[:,c])[:N] for c in(0,1)],1),28); y/=np.abs(y).max()
v=np.zeros((N,2)); key=np.zeros(N)
ED=lambda a,sr,t: next((k for k in sorted(range(int((t-.12)*sr),int((t+.12)*sr),sr//200),key=lambda k:np.abs(a[k:k+sr//100]).mean())),0)
L=[(i,t) for i,t in enumerate((.15,1.72,3.95,6.6,8.6,12.0,14.0,18.7,20.75,23.7,25.6,None,36.8,38.4,41.4,44.5,48.3)) if t is not None]+[((11,a,b),t) for a,b,t in((0,.5,29.35),(.5,1.12,31.1),(1.12,1.56,32.85),(1.56,9,34.45))]
for i,t0 in L:
    n0=i if isinstance(i,int) else i[0]; sr,a=wavfile.read(f'{sys.argv[1]}/l{n0:02d}.wav'); a=a.astype(np.float32); a/=np.abs(a).max()
    if n0!=i: a=a[(ED(a,sr,i[1]) if i[1] else 0):(ED(a,sr,i[2]) if i[2]<5 else None)]; z=np.where(np.abs(a)>.02)[0]; a=a[max(0,z[0]-200):z[-1]+400]; a[:120]*=np.linspace(0,1,120); a[-300:]*=np.linspace(1,0,300)
    hall=n0 in(0,1,12,15); a=hp(resample_poly(a,SR,sr),70 if hall else 85)
    a=np.tanh(a*2)/np.tanh(2.); a/=np.sqrt((a[np.abs(a)>.05]**2).mean())/.20
    if hall:
        a*=1.18 # a PA in a big hall
        z=np.zeros(len(a)+int(1.4*SR)); z[:len(a)]=a; w=lp(hp(z,250),3800)
        for d,gg in((.13,.2),(.27,.15),(.43,.1),(.66,.06)): z[int(d*SR):]+=w[:-int(d*SR)]*gg
        a=z; 
    k=int(t0*SR); n=min(len(a),N-k); v[k:k+n]+=a[:n,None]; key[k:k+min(n,int(len(a)-(1.1*SR if hall else 0)))]=1
q=int(.18*SR); key=np.convolve(key,np.hanning(q)/np.hanning(q).sum(),'same'); m=np.tanh(y*2)*.8*(1-.68*key)[:,None]+v*.95; m=np.tanh(m*1.15)/np.tanh(1.15)*.86; m[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]; wavfile.write(sys.argv[2],SR,(np.clip(m,-1,1)*32767).astype(np.int16))
