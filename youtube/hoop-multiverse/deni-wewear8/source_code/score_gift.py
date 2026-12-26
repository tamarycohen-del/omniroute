# sound for the film "The Present" (all synthesised) + free narration. usage: python3 score_gift.py <voice dir> out.wav
import os,sys; H=os.path.dirname(os.path.abspath(__file__)); src=open(H+'/score8.py').read()
exec(src[:src.index('# D major')].replace('DUR=32.4','DUR=59.9'))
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
# presents: a playful pulse; every hand takes one (whoosh) and lights one candle (a note, going up)
def match(): t=tt(.5); return hp(lp(rng.normal(size=len(t)),7000),1500)*np.minimum(1,t/.02)*np.exp(-t*9)*.5
def box(v=1): t=tt(.7); return np.tanh(1.8*(np.sin(2*np.pi*np.cumsum(58+80*np.exp(-t*26))/SR)*np.exp(-t*9)+lp(rng.normal(size=len(t)),1800)*np.exp(-t*34)*1.7))*.8*v
def jing(v=1): t=tt(.22); return (hp(rng.normal(size=len(t)),6000)*.25+sum(np.sin(2*np.pi*q*t+q) for q in(4100,5230,6470,7900))*.09)*np.exp(-t*22)*v
beat(0,2.95,.2063,.34); S([38,50,57,62,66],0,1.55,.8,.02,.1,2600,.2); S([43,50,59,62,67],1.55,1.45,.8,.05,.25,2600,.2)
for k in range(14): put(jing([1,.5,.75,.5][k%4]),k*.2063,.4,.35,.4)
for i,q in enumerate((.02,1.0,1.7,1.95,2.2,2.42,2.62,2.8)): put(whoosh(.3,400,3800,.3),q,.45,(-1)**i*.5); put(match(),q+.1,.35,-.3,.4); put(bell([74,76,78,79,81,83,85,86][i],1.3),q+.14,.3,-.3,.6)
# left alone, then the ninth hand, up and away
S([35,42,50,54],3.0,1.0,.55,.1,.2,1000); put(piano(66,2,.6),3.1,.5,0,.7); put(piano(62,2,.6),3.5,.5,0,.7)
put(whoosh(.5,300,3000,.9),4.05,.5); put(ding(86),4.55,.45); S([43,50,59,62,67,71],4.5,1.45,.95,.15,.1,3800,1.2); P([67,71,74,79,83],4.55,.16); put(whoosh(1.0,300,4600,.95),4.75,.6)
# dropped back in the snow, stamped, asleep; he wakes; the lid
put(whoosh(.95,4200,300,.95),6.05,.55); put(box(1.3),7.0,1.2,send=.6); put(boom(2.4,110,30,.5),7.0,.9,send=.6); put(slap(),7.73,1.3,send=.5); put(boom(1.2,120,36,.6),7.73,.7)
S([33,45,52,57],7.05,2.8,.5,.4,.2,900); P([81,76,72,76],8.95,.27,.3); put(ding(91),9.97,.45); put(slap(),9.97,.7); S([38,45,53,56],9.97,.9,.6,.03,.3,1100)
beat(10.95,13.0,.2063,.3); S([45,52,57,61],10.95,2.1,.7,.6,.03,1800,1.2); put(box(),12.05,.9); [put(tom([70,76,84,96,110][k]),12.35+.14*k,.4+.06*k) for k in range(5)]
put(boom(3,140,30,.9),13.09,1.3,send=.7); put(box(1.2),13.09,1.1); put(clap(),13.09,.6); S([38,50,57,62,66,69,74],13.09,1.4,1.1,.03,.1,4800); beat(13.09,16.2,.2063,.5); S([43,55,62,67,71,74],14.45,1.75,1.05,.05,.05,4800); put(whoosh(1.75,300,5000,.97),14.5,.7); P([74,78,81,86,90],14.5,.2063,.5)
# the comeback: D major, a pulse
for c,t,d in(([38,50,57,62,66],16.3,2.0),([50,62,66,69,74],18.33,1.65),([43,55,59,62,67],19.98,1.6)): S(c,t,d,.95,.05,.12,3600,.3)
beat(16.35,21.5,.2063,.34); P([62,66,69,74],16.35,.41); put(whoosh(1.6,300,4500,.96),16.75,.6); put(boom(2,120,34,.6),18.33,.6,send=.5); put(clap(),18.95,.45); P([78,81,86],18.35,.2); P([71,74,79,83],20.0,.3)
# seventh: it hangs
S([40,47,55,59],21.55,2.6,.6,.2,.3,1500); [put(tom(70),21.6+.31*k,.45) for k in range(8)]; put(boom(1.6,90,34,.4),23.3,.7); P([59,55],23.3,.4)
# the last door: low, huge
put(boom(3.5,90,26,.3),24.1,1.1,send=.9); S([26,38,45,50,57],24.1,3.4,.9,.9,.3,1500,.6); P([57,62,66,69],24.9,.5,.4); put(boom(3,100,28,.5),27.0,1.0,send=.9); put(ding(86),27.02,.35)
put(slap(),27.85,1.0); x=nz(1.6,60,380,.1,.3)*(1+.6*np.sin(2*np.pi*17*tt(1.6)))[:,None]; put(x,27.9,1.0); S([37,44,49,52],27.7,1.9,.55,.2,.3,1200); S([40,47,52,55],29.65,1.4,.5,.3,.3,1300); put(whoosh(.5,400,3500,.95),30.6,.5); put(boom(2,110,34,.4),31.1,.8,send=.6); S([45,52,57,61],31.1,.95,.8,.1,.1,2600,.6)
# the world votes: pulse in four chords
for c,t,d in(([38,50,57,62,66],32.08,1.96),([45,57,61,64,69],34.04,1.7),([47,59,62,66,71],35.74,2.2),([43,55,59,62,67],37.94,2.25)): S(c,t,d,.8,.05,.1,3000,.2); put(boom(1.2,110,36,.4),t,.75)
beat(32.1,40.1,.2063,.42); [P(m,t,.206,.42) for m,t in(([74,78,81,86],32.1),([73,76,81,85],34.05),([71,74,78,83],35.75),([71,74,79,83],37.95))]
put(ding(93),32.95,.45); [put(hat(.1),t,.9) for t in(34.12,34.25,34.4,34.72,35.2)]; put(ding(90),35.42,.6); put(ding(83),35.9,.45); put(hat(.1),38.72,1.0); put(ding(95),38.82,.6)
# hands on the door, then all of them
for k,h in enumerate((.12,1.02,1.42,1.72,1.96,2.14,2.28,2.40,2.50,2.58,2.66)): put(slap(),40.2+h,.62+.02*k,(0,-.6,.6,.4,-.4,0,-.7,.7,-.2,.2,0)[k],.45)
S([38,45,50,54],40.2,2.9,.6,.4,.1,1600,.9); P([62,64,66,69,71,74],40.4,.44,.4)
S([38,50,57,62,66],43.1,2.9,.8,.1,.05,2200,1.4); S([50,62,69,74],44.8,1.95,.8,1.0,.05,4500,1); beat(43.1,46.7,.1547,.55); x=nz(3.7,250,2600,2.2,.1); put(x,43.1,.75,0,.4); put(whoosh(2.4,200,5200,.97),44.3,.8); x=nz(1.6,50,320,.5,.2)*(1+.7*np.sin(2*np.pi*19*tt(1.6)))[:,None]; put(x,45.3,1.2)
# it opens; first; the floor
put(boom(4,140,28,1),46.95,1.35,send=.9); [S(c,t,d,1.1,.05,.12,5200) for c,t,d in(([38,50,57,62,66,69,74],46.95,1.3),([43,55,62,67,71,74],48.2,1.05))]; [put(bell(m,2),46.97+.09*i,.28,(-1)**i*.4,.7) for i,m in enumerate((74,78,81,86,90,93))]
put(whoosh(.95,300,5000,.95),48.25,.7); put(boom(2,140,34,.8),49.27,1.2,send=.6); put(door(.7),49.27,.7); put(slap(),50.11,1.2,send=.8); S([45,57,61,64,69],49.3,1.4,.8,.05,.2,3000)
x=nz(4.1,250,3400,.25,.6)*(1+.3*np.sin(2*np.pi*.8*tt(4.1)))[:,None]; put(x,50.6,.75,0,.4); [S(c,t,d,1.15,.05,.12,5200) for c,t,d in(([38,50,57,62,66,69,74],50.72,1.24),([43,55,62,67,71,74],51.96,1.24),([45,57,64,69,73,76],53.2,1.25))]; beat(50.72,54.4,.2063,.62); [put(clap(),50.72+.4126*(2*k+1),.55) for k in range(4)]; put(boom(2,140,34,.8),51.96,1.1); P([81,83,86,90],51.95,.21,.6)
# back under the tree, quiet; five tubs pop in; then eight hands come for him
def pop(m): t=tt(.16); return np.sin(2*np.pi*np.cumsum(m*(1+1.2*np.exp(-t*50)))/SR)*np.exp(-t*26)*.8
S([38,45,50,57],54.3,1.85,.7,.4,.1,1300,.3); P([74,73,69,66,69],54.4,.31,.42)
S([43,55,59,62,67,71],56.15,1.6,.85,.04,.08,3200,.3); beat(56.15,57.7,.2063,.4)
for i,q in enumerate((.12,.24,.36,.48,.62)): put(pop((330,370,415,494,587)[i]),56.17+q,.75,(-.5,.5,-.5,.5,0)[i],.3); put(bell((74,78,81,83,86)[i],1.2),56.19+q,.22,0,.6)
put(clap(),56.79,.5); put(ding(93),56.8,.4)
for i in range(8): put(whoosh(.24,400,3800,.6),57.8+.06*i,.35,(-1)**i*.5); put(bell([74,76,78,79,81,83,85,86][i],1.2),57.9+.06*i,.22,(-1)**i*.3,.6)
S([43,55,59,62,67],57.8,.7,.9,.06,.05,3400,.8); put(boom(2,130,32,.6),58.45,1.0,send=.6); S([38,50,57,62,66,69,74],58.45,1.4,1.1,.04,.4,5200); put(clap(),58.45,.6); [put(tom([84,96,110][k]),58.85+.2063*k,.45) for k in range(3)]; put(boom(1,130,36,.6),59.45,.7)
# Christmas: sleigh bells and a small music-box line
def jing(v=1): t=tt(.22); return (hp(rng.normal(size=len(t)),6000)*.25+sum(np.sin(2*np.pi*q*t+q) for q in(4100,5230,6470,7900))*.09)*np.exp(-t*22)*v
for a,b in((24.2,27.6),(43.1,46.7),(50.72,54.4),(54.4,59.4)):
    t0=a; k=0
    while t0<b: put(jing([1,.5,.75,.5][k%4]),t0,.5,.35,.4); t0+=.2063; k+=1
[put(bell(m,1.4),24.35+.31*i,.2,-.3,.7) for i,m in enumerate((86,85,81,78,81,85,86,90))]
t=tt(3); ir=np.stack([lp(rng.normal(size=len(t)),6000) for _ in 'lr'],1)*np.exp(-t*2.4)[:,None]*np.minimum(1,t/.02)[:,None]; ir/=np.sqrt((ir**2).sum(0)); y=hp(dry[:N]+.75*np.stack([fftconvolve(hp(wet[:,c],180),ir[:,c])[:N] for c in(0,1)],1),28); y/=np.abs(y).max()
v=np.zeros((N,2)); key=np.zeros(N)
for i,t0 in enumerate((.05,4.1,6.15,9.0,10.95,16.4,21.65,24.12,27.78,29.75,32.2,35.9,38.05,40.35,43.25,46.2,54.2,56.12,57.98)):
    sr,a=wavfile.read(f'{sys.argv[1]}/l{i:02d}.wav'); a=a.astype(np.float32); a/=np.abs(a).max();
    if i==17: e=np.convolve(np.abs(a),np.ones(sr//50)/(sr//50),'same'); z=np.where(e[int(.8*sr):int(1.7*sr)]<.02)[0]+int(.8*sr); z=max(np.split(z,np.where(np.diff(z)>1)[0]+1),key=len); print('pause',len(z)/sr); c0=max(0,len(z)-int(.12*sr)); a=np.delete(a,z[len(z)//2-c0//2:len(z)//2-c0//2+c0])  # shorter pause before the brand name
    a=hp(resample_poly(a,SR,sr),85); a=np.tanh(a*2)/np.tanh(2.); a/=np.sqrt((a[np.abs(a)>.05]**2).mean())/.20; k=int(t0*SR); n=min(len(a),N-k); v[k:k+n]+=a[:n,None]; key[k:k+n]=1
q=int(.18*SR); key=np.convolve(key,np.hanning(q)/np.hanning(q).sum(),'same'); m=np.tanh(y*2)*.8*(1-.62*key)[:,None]+v*.95; m=np.tanh(m*1.15)/np.tanh(1.15)*.86; m[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]; wavfile.write(sys.argv[2],SR,(np.clip(m,-1,1)*32767).astype(np.int16))
