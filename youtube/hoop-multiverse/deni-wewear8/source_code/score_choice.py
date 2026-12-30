# sound for the film "His Choice" (all synthesised) + free narration. usage: python3 score_choice.py <voice dir> <voice dir of version 4, for the city names> out.wav
import os,sys; H=os.path.dirname(os.path.abspath(__file__)); src=open(H+'/score8.py').read()
exec(src[:src.index('# D major')].replace('DUR=32.4','DUR=59.9'))
from scipy.io import wavfile
from scipy.signal import resample_poly
def nz(d,lo,hi,a=.3,r=.3): t=tt(d); return np.stack([lp(hp(rng.normal(size=len(t)),lo),hi) for _ in 'lr'],1)*(np.minimum(1,t/a)*np.minimum(1,(d-t)/r))[:,None]
def buzz(d=.34): t=tt(d); return lp(np.sign(np.sin(2*np.pi*152*t))*.35+np.sin(2*np.pi*76*t)*.6,900)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.04)
def door(v=1): t=tt(1.4); y=np.sin(2*np.pi*np.cumsum(46+74*np.exp(-t*20))/SR)*np.exp(-t*5)+lp(rng.normal(size=len(t)),1500)*np.exp(-t*30)*2.2+hp(lp(rng.normal(size=len(t)),4200),700)*np.exp(-t*60)*.9; u=np.maximum(0,t-.055); y+=(t>.055)*lp(rng.normal(size=len(t)),2600)*np.exp(-u*55)*.9; return np.tanh(1.7*y)*.85*v
exec(open(H+'/orchestra.py').read())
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
    if L>1: drive(t0,t1,lambda t:bass[int((t-t0+1e-6)//1)%4],.26 if L==2 else .34)
    t=t0; k=0
    while t<t1-.02:
        put(step(),t,.75,(-1)**k*.15,.4)
        if L>1: put(hat(),t+.25,.7,.3,.1); put(hat(.03),t+.375,.4,-.3,.1)
        if L>1 and k%2==0: put(sub(bass[(k//2)%4]),t,.55,0,.1)
        if L>1 and k%4==2: put(clap(),t,.6,0,.4)
        if L>2: put(hat(.03),t+.125,.35,-.2,.1); put(tom(96),t+.375,.3,.3,.2)
        t+=.5; k+=1
# old time -> film time (same cuts as in choice.js); 100+u = the ice cream beat
SEG=((0,3.15),(3.8,5.7),(6.1,8.95),(9.6,12.05),(16.1,19.5),(100,103.75),(20.1,21.85),(22.4,24.05),(24.8,26.6),(27.0,30.0),(30.85,32.95),(33.35,37.5),(38.5,40.9),(200,205.75),(300,301.9),(42.1,51.1),(53.1,54.2),(400,404.5),(54.3,55.6),(57.85,59.85))
def M(t):
    if 99<=t<100: t0=M(100); return t0+t-100
    n=0; best=None
    for a,b in SEG:
        if a<=t<b: return n+t-a
        n+=b-a
    # inside a cut: the start of the next piece
    n=0
    for a,b in SEG:
        if a>t and a<100: return n
        n+=b-a
    return 59.9
DROP=((3.16,3.7),(5.75,6.05),(12.06,16.05),(26.66,26.99),(51.09,53.09),(54.21,54.29),(55.65,57.8))
put0=put
def put(x,t,*a,**k):
    if not any(a0<t<b0 for a0,b0 in DROP): put0(x,M(t),*a,**k)
MUS=os.environ.get('MUS') # a licensed track, already cut to 59.9 s (music_cut.py): only our effects stay, every note and beat of our own score is silent
if MUS:
    S=P=horn=beat=lambda *a,**k: None
    piano=bell=ding=tom=clap=hat=sub=crash=lambda *a,**k: np.zeros(480)
    def walk(t0,t1,*a,**k): [put(step(),t0+.5*i,.75,(-1)**i*.15,.4) for i in range(int((t1-t0+.45)/.5))]
# 0: the draft. eight lights slam off, a held breath, the name, the roar
S([23,35,47],0,1.7,.6,.02,.05,700,.6); [put(lampoff(),q,.55+.04*i,(-1)**i*.3,.5) for i,q in enumerate((.12,.28,.44,.6,.76,.92,1.08,1.24))]; put(whoosh(.6,300,4000,.95),1.1,.5); put(bell(83,2),1.3,.4,0,.7)
put(boom(3,130,30,.8),1.7,1.2,send=.8); S([35,47,54,59,62,66],1.7,2.1,1.0,.03,.4,3400); crowd(2.6,1.4,.5); T0=1.7; fire(2,.3); put(boom(2,110,34,.5),2.34,.8)
# the picture runs backwards
put(whoosh(1.5,5000,250,.15),4.1,.9); x=nz(1.4,250,3000,1.2,.05); put(x,4.2,.7,0,.4); S([35,42,47],4.1,1.9,.5,.8,.1,900); put(piano(66,2,.4),5.6,.3,0,.8)
# the old gym: the ball bounces out, a small piano
def bounce(v=1): t=tt(.4); return (np.sin(2*np.pi*np.cumsum(105+95*np.exp(-t*50))/SR)*np.exp(-t*15)+lp(rng.normal(size=len(t)),2400)*np.exp(-t*95)*.7)*v
[put(bounce(v),6.1+q,.95,0,.55) for q,v in((.0,.8),(.62,1),(1.1,.75),(1.46,.5),(1.72,.32),(1.9,.2))]
[put(piano(m,2.6,.5),6.3+.55*i,.42,(-1)**i*.25,.8) for i,m in enumerate((71,74,78,76,74,71))]; S([47,54,59],6.2,3.4,.32,.6,.3,1300)
[put(boom(.7,70,40,.2),9.65+.526*i,.75) for i in range(2)]; S([42,48,54],9.6,1.1,.45,.05,.1,800)
[put(step(1),10.65+.08*i,.8,(-1)**i*.4,.6) for i in range(5)]; S([31,38,43,46],10.65,1.6,.55,.05,.1,700,.5); S([30,37,42],12.2,1.4,.6,.1,.3,600,.4); put(boom(1.8,90,30,.3),12.25,.8,send=.7)
# a month: thirty small scratches
[put(hat(.05),13.75+1.75*i/30,1.1,(-1)**i*.4,.2) for i in range(30)]; [put(piano(m,1.6,.4),13.65+.6*i,.36,.2,.7) for i,m in enumerate((66,64,62,59))]; S([43,50],13.6,2.4,.3,.3,.3,900)
# the dark room; the door opens and the chords turn warm
S([40,47,55],16.1,1.6,.35,.3,.2,800); put(piano(59,2.5,.35),16.2,.35,0,.8); S([43,50,55,59,62],17.6,2.5,.75,.6,.15,2000,.7); [put(piano(m,2.4,.55),17.75+.4*i,.42,(-1)**i*.25,.7) for i,m in enumerate((67,71,74,79,78))]; put(whoosh(1,250,1500,.6),17.6,.3)
# ice cream: a small tune, the spoon, then the spark
[put(bell(m,1.4),100.05+.18*i,.32,(-1)**i*.35,.5) for i,m in enumerate((79,83,86,91,88,86,91))]; S([43,55,59,62,67],100,2.3,.55,.05,.05,2400,.7); put(ding(95),100.75,.35); put(whoosh(.7,300,5000,.95),100.85,.6)
put(whoosh(.95,250,6000,.97),102.2,.8); S([45,52,57,61,64],102.2,.93,.7,.7,.02,3000,1.2); [put(boom(.6,75,42,.2),102.3+.27*i,.6+.15*i) for i in range(3)]; put(boom(4,150,27,1),103.13,1.4,send=.8); put(slap(),103.13,.9); S([38,50,57,62,66,69,74],103.13,.85,1.15,.02,.05,5000); [put(bell(m,2),103.15+.06*i,.26,(-1)**i*.4,.7) for i,m in enumerate((74,78,81,86,90))]; T0=103.13; fire(.85,.5)
# choose
[put(boom(.6,75,42,.2),20.15+.5*i,.7+.1*i) for i in range(4)]; S([45,52,57,59],20.1,1.95,.6,.2,.02,1400,1.2); put(whoosh(.8,300,4500,.97),21.45,.5)
# he picks it up
put(slap(),22.42,.7); put(boom(3,130,30,.8),22.62,1.2,send=.8); S([38,50,57,62,66,69],22.62,1.95,1.05,.02,.1,3600); [put(bell(m,2),22.64+.07*i,.26,(-1)**i*.4,.7) for i,m in enumerate((78,81,86))]
walk(24.5,27.0,2); S([35,47,54,59],24.5,1.25,.7,.04,.05,1800,.5); put(whoosh(.7,300,4500,.95),25.05,.4); put(boom(2.5,130,30,.7),25.7,1.0,send=.7); S([43,50,55,59,62,67],25.7,1.35,1.0,.02,.05,3600)
# asleep; TRADED; the ball falls
walk(27.0,28.5,1); put(whoosh(.4,400,4500,.8),27.4,.5); put(bell(83,1.6),27.75,.35,0,.6); put(boom(1.6,120,32,.6),27.75,.8)
S([31,43,50],27.0,1.6,.4,.2,.1,600); [put(piano(m,2,.4),27.05+.45*i,.35,.2,.8) for i,m in enumerate((74,71,66))]; put(slap(),28.68,1.5,send=.6); put(boom(2,120,32,.7),28.68,1.1,send=.7); S([30,37,42,43],28.68,1.7,.5,.02,.3,900)
[put(boom(.6,75,42,.2),30.87+.38*i,.8,0,.4) for i in range(3)]
put(slap(),32.38,1.0); put(boom(1.6,120,32,.6),32.38,.9); put(boom(3.2,140,30,.9),31.85,1.35,send=.8); S([35,47,54,59,62,66,71],31.85,1.6,1.15,.02,.1,4200); put(glass(1.2),31.87,.6,0,.5); T0=31.85; fire(1.5,.4)
# all-star
walk(33.5,35.0,2,(31,31,33,33)); S([43,50,55,59,62],33.2,1.85,.8,.05,.05,2400,.6); put(whoosh(1.2,300,5000,.96),33.9,.6); put(boom(3,130,30,.8),35.05,1.2,send=.7); S([45,52,57,61,64,69],35.05,.75,1.0,.02,.08,4000); [put(bell(m,2),35.07+.07*i,.28,(-1)**i*.4,.7) for i,m in enumerate((81,85,88,93))]
S([38,50,57,62,66,69],35.8,2.5,1.0,.04,.1,3900); crowd(35.6,2.6,.45,.7); walk(35.5,38.3,3,(38,38,33,33)); P([74,78,81,86],36.0,.25,.5)
walk(38.5,39.7,2); S([35,47,54,59,62],38.3,1.6,.9,.03,.03,2800,.5); put(boom(3.2,120,26,.8),39.92,1.4,send=.9); put(slap(),39.92,1.0,send=.8); S([30,37,42],39.95,1.5,.5,.02,.5,700); [put(bounce(v),39.92+q,1.0,.2,.9) for q,v in((.75,1),(1.2,.5),(1.4,.25))]
# the season: 41 points, the playoffs, 23 / 7 / 6
put(slap(),200.0,.9); put(boom(3,130,30,.8),200.0,1.3,send=.8); S([38,50,57,62,66,69],200.0,2.05,1.1,.02,.05,4600); crowd(200.1,2.0,.5,.3); walk(200.0,202.0,3,(38,38,33,33)); put(boom(1.4,110,34,.6),200.68,.8); T0=200.0; fire(2,.35)
for i,q in enumerate((202.05,203.05,204.0,205.0)): put(boom(1.6,120+10*i,34,.7),q,1.05+.08*i); put(clap(),q,.6); put(slap(),q,.5); S([[43,55,59,62,67],[45,57,61,64,69],[47,59,62,66,71],[50,57,62,66,69,74]][i],q,(.93,.68,.96,.75)[i],1.05,.02,.04,4400,.3); put(bell((79,81,83,86)[i],1.6),q,.3)
# the ball rolls to you
roll=nz(2.5,70,420,.6,.1)*(1+.5*np.sin(2*np.pi*np.cumsum(np.linspace(7,1.5,int(2.5*SR)))/SR))[:,None]; put(roll,41.4,.8,0,.5); [put(piano(m,3,.42),t,.4,0,.8) for m,t in((59,41.5),(62,42.1),(66,42.7),(69,43.3))]; S([43,50,55,59],42.4,1.9,.4,.9,.1,1400,.8)
put(boom(2,95,34,.3),44.42,.9,send=.6); S([43,55,59,62,66,71],44.42,1.1,.8,.05,.05,2600,.7); put(whoosh(.6,400,4500,.9),44.95,.4)
# the world: one more layer per city
walk(45.5,46.6,1); walk(46.6,47.7,2,(31,31,33,33)); walk(47.7,48.6,3,(33,33,33,33))
for c,t in(([35,47,54,59,62],45.5),([43,50,55,59,62],46.6),([45,52,57,61,64],47.7)): S(c,t,1.08,.8,.03,.05,2800,.4); put(whoosh(.35,500,4000,.7),t-.2,.4)
[put(ding(m),t,.5) for t,m in((46.35,90),(47.35,91),(48.45,93))]
[put(tom(100+8*i),48.7+q,.6,(-1)**i*.3,.3) for i,q in enumerate((.1,.16,.22,.28,.34,.4))]; put(slap(),49.1,1.0); put(boom(1.8,130,32,.7),49.1,1.0); S([45,57,61,64,69],48.7,1.5,.95,.05,.02,3400,.9); put(whoosh(1.4,200,6000,.98),48.9,.85); t=49.1
while t<50.2: put(tom(90+30*(t-49.1)),t,.5+.2*(t-49.1),0,.2); t+=.125
# TURBO
put(boom(4,150,27,1),50.3,1.5,send=.9); put(slap(),50.3,.9); S([38,50,57,62,66,69,74],50.3,1.4,1.25,.02,.05,5400); T0=50.3; fire(1.4,.55); crowd(50.9,.9,.4); [put(bell(m,2),50.32+.07*i,.26,(-1)**i*.4,.7) for i,m in enumerate((74,78,81,86,90))]; beat(50.6,51.6,.125,.45)
for i in range(4): q=51.7+.36*i; put(boom(1.6,120+10*i,34,.7),q,1.0+.1*i); put(clap(),q,.6); S([[43,55,59,62,67],[45,57,61,64,69],[47,59,62,66,71],[50,57,62,66,69,74]][i],q,.36,1.05,.02,.03,4200,.3)
# the boy, then the man, into the light
[put(step(),53.1+.5*k,.75,(-1)**k*.15,.8) for k in range(5)]; x=nz(2.7,80,500,.6,.02)*np.linspace(.3,1.4,int(2.7*SR))[:,None]; put(x,53.1,1.0,0,.6); S([43,50,55,59],53.1,1.2,.6,.2,.05,1600,.6); S([33,45,52,57,61],54.3,1.55,.9,.05,.02,2200,1.4); put(boom(1.6,100,34,.4),54.3,.8); put(whoosh(1.4,250,6000,.98),54.4,.9); [put(piano(m,2,.5),53.15+.38*i,.4,0,.7) for i,m in enumerate((67,71,74))]
# the onions: the music stops, a cheeky pluck, then they all land
[put(bell(m,.5),300.02+.12*i,.5,(-1)**i*.3,.15) for i,m in enumerate((74,78,81))]; put(ding(93),300.5,.7); [put(tom(150-10*i),300.8+.1*i,.5,0,.1) for i in range(2)]
put(slap(),301.03,.8); put(boom(1.2,120,40,.5),301.03,.9); [put(tom(190+60*(i%4)),301.1+.05*i,.32,(-1)**i*.5,.1) for i in range(12)]; S([43,55,59,62,67],301.03,.9,.8,.02,.05,4200,.3)
# the arena
put(boom(4,140,28,1),55.85,1.4,send=.9); crowd(55.85,4.0,.85,.05); [S(c,t,d,1.15,.03,.1,5200) for c,t,d in(([38,50,57,62,66,69,74],55.85,1.05),([43,55,62,67,71,74],56.9,.95),([45,57,64,69,73,76],57.85,.65),([38,50,57,62,66,69,74],58.5,1.35))]; beat(56.4,58.45,.125,.5); [put(clap(),56.9+.5*k,.5) for k in range(4)]
# the next kid: the first piano again, then the light of the TV, then the ball
put(bounce(.6),400.0,.9,0,.6); [put(piano(m,2.4,.45),400.12+.44*i,.42,(-1)**i*.2,.85) for i,m in enumerate((71,74,78,73))]; S([35,47,54],400.0,1.95,.4,.3,.15,900)
put(slap(),402.03,.8); put(boom(3,130,30,.8),402.03,1.2,send=.8); S([38,50,57,62,66,69],402.03,1.38,1.05,.02,.08,4600); crowd(402.03,1.9,.55,.08); put(crash(2.4),402.03,.35,0,.4)
S([45,57,61,64,69],403.35,1.13,.95,.03,.02,4200,.7); put(slap(),403.67,1.0); put(boom(2.4,130,32,.7),403.67,1.2,send=.7); put(whoosh(.6,300,5000,.95),403.5,.5)
# one theme for every choice: A D E F#. alone in the gym, on horns when a ball is picked up, everyone at the end
horn((57,62,64,66),22.64,.3,.42); horn((62,66,69,74),32.4,.13,.4,.35); horn((57,62,64,66),200.05,.42,.45); horn((69,74,76,78),50.32,.18,.5,.4,(61,48)); horn((57,62,64,66),402.1,.36,.45); horn((69,74,76,78),57.9,.2,.5,.55,(61,48))
for t,g in((1.7,.45),(22.62,.35),(31.85,.4),(35.05,.14),(200.0,.4),(50.3,.55),(57.87,.5)): put(crash(),t,g,.1,.4)
def pop(m): t=tt(.16); return np.sin(2*np.pi*np.cumsum(m*(1+1.2*np.exp(-t*50)))/SR)*np.exp(-t*26)*.8
[put(pop((370,415,494,587)[i]),58.36+.08*i,.8,(-.5,.5,-.5,.5)[i],.3) for i in range(4)]; put(boom(2.5,130,30,.7),58.5,1.1)
t=tt(3); ir=np.stack([lp(rng.normal(size=len(t)),6000) for _ in 'lr'],1)*np.exp(-t*2.4)[:,None]*np.minimum(1,t/.02)[:,None]; ir/=np.sqrt((ir**2).sum(0)); y=hp(dry[:N]+.75*np.stack([fftconvolve(hp(wet[:,c],180),ir[:,c])[:N] for c in(0,1)],1),28); y/=np.abs(y).max()
if MUS: mu=wavfile.read(MUS)[1][:N]/32768; mu=mu/np.sqrt((mu**2).mean())*.115; y*=.5; y[:len(mu)]+=mu
v=np.zeros((N,2)); key=np.zeros(N)
ED=lambda a,sr,t: next((k for k in sorted(range(int((t-.12)*sr),int((t+.12)*sr),sr//200),key=lambda k:np.abs(a[k:k+sr//100]).mean())),0)
CITY=((0,.62,45.6),(.62,1.34,46.7),(1.34,2.15,47.76),(2.15,9,48.75)) # "Tokyo... Paris... Tel Aviv... Every vote, one more gear."
# whole lines, then lines cut at a pause (line, from, to) so that every phrase lands on its picture and its caption
L=[(0,.15),(1,1.72),(2,3.95),(3,6.35),(6,16.22),(8,22.75),(9,25.02),(11,31.5),(14,42.25),(15,50.35),(25,400.08),(26,402.12),((27,0,.38),403.32),((27,.52,9),403.72),(18,58.5),(20,101.67),(21,102.27),(22,200.08),(24,300.26)]
L+=[((4,0,.75),9.75),((4,.75,9),10.72),((7,0,.35),20.35),((7,.5,9),20.72),((10,0,.85),27.2),((10,.85,9),28.5),((12,0,.85),33.52),((12,.85,1.45),35.05),((12,1.45,9),35.83),((13,0,.97),38.68),((13,.97,9),39.6),((16,0,1.05),53.1),((16,1.05,9),54.5),((19,0,.35),100.2),((19,.45,9),100.53)]
L+=[((23,0,.87),202.05),((23,.87,1.62),203.05),((23,1.62,2.5),204.0),((23,2.5,9),205.0)]
L+=[((11,a,b),t) for a,b,t in CITY]
EL=os.environ.get('EL')   # the ElevenLabs take, already cut to phrases (voice_el.py)
if EL: import json; L=[(('el',q,h),t) for q,t,h in json.load(open(EL+'/segs.json'))]
for i,t0 in L:
    if any(a0<t0<b0 for a0,b0 in DROP): continue # a line that was cut
    if EL: n0=0; sr,a=wavfile.read(f'{EL}/p{i[1]:02d}.wav')
    else: n0=i if isinstance(i,int) else i[0]; sr,a=wavfile.read(f'{sys.argv[1 if isinstance(i,int) or n0!=11 else 2]}/l{n0:02d}.wav'); a=a.astype(np.float32); a/=np.abs(a).max()
    if n0!=i and not EL: a=a[(ED(a,sr,i[1]) if i[1] else 0):(ED(a,sr,i[2]) if i[2]<5 else None)]; z=np.where(np.abs(a)>.02)[0]; a=a[max(0,z[0]-200):z[-1]+400]; a[:120]*=np.linspace(0,1,120); a[-300:]*=np.linspace(1,0,300)
    hall=(isinstance(i,int) or n0==15) and n0 in(0,1,15,17); hall=bool(i[2]) if EL else hall; a=hp(resample_poly(a,SR,sr),70 if hall else 85)
    a=np.tanh(a*2)/np.tanh(2.); a/=np.sqrt((a[np.abs(a)>.05]**2).mean())/.20
    if hall:
        a*=1.18 # a PA in a big hall
        z=np.zeros(len(a)+int(1.4*SR)); z[:len(a)]=a; w=lp(hp(z,250),3800)
        for d,gg in((.13,.2),(.27,.15),(.43,.1),(.66,.06)): z[int(d*SR):]+=w[:-int(d*SR)]*gg
        a=z; 
    k=int(M(t0)*SR); n=min(len(a),N-k); v[k:k+n]+=a[:n,None]; key[k:k+min(n,int(len(a)-(1.1*SR if hall else 0)))]=1
q=int(.18*SR); key=np.convolve(key,np.hanning(q)/np.hanning(q).sum(),'same'); m=np.tanh(y*2)*.8*(1-.68*key)[:,None]+v*.95; m=np.tanh(m*1.15)/np.tanh(1.15)*.86; m[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]; wavfile.write(sys.argv[3],SR,(np.clip(m,-1,1)*32767).astype(np.int16))
