# Film 3 (link.js): original score + effects + free narration. usage: python3 score_link.py <voice dir from voice_link.py> out.wav
# Every tap on the way is the next note of a scale; the eighth note is Deni's first step on the floor.
import os,sys,json,re; H=os.path.dirname(os.path.abspath(__file__)); src=open(H+'/score8.py').read()
exec(src[:src.index('# D major')].replace('DUR=32.4','DUR=41.6'))
from scipy.io import wavfile
from scipy.signal import resample_poly
VO=json.loads(re.search(r'VO3 = (\[.*?\])',open(H+'/link.js').read()).group(1)); VD,OUT=sys.argv[1],sys.argv[2]
def nz(d,lo,hi,a=.05,r=.2): t=tt(d); x=np.stack([lp(hp(rng.normal(size=len(t)),lo),hi) for _ in 'lr'],1); return x*(np.minimum(1,t/a)*np.minimum(1,(d-t)/r))[:,None]
def tick(q=2400,g=.3): t=tt(.05); return np.sin(2*np.pi*q*t)*np.exp(-t*130)*g+hp(rng.normal(size=len(t)),4000)*np.exp(-t*400)*g
def tap(t,m): put(tick(900,.8),t,.6); put(lp(tom(180),1200),t,.5); put(piano(m+12,1.8,1),t,.85,0,.45); put(bell(m+24,1.4),t,.42,0,.7); put(piano(m,1.6,1),t,.5)
def roar(d,c,g,t0): t=tt(d); x=nz(d,220,c,.4,.5)*(1+.35*np.sin(2*np.pi*.7*t)+.25*np.sin(2*np.pi*1.9*t+1))[:,None]; put(x,t0,g,0,.35)
def rain(t0,d,g): put(nz(d,1200,8500,.25,.3),t0,g*.5,0,.1); [put(tick(2600+3000*rng.random(),.2),t0+rng.random()*d,.35*g*4,rng.random()*2-1,.4) for _ in range(int(d*14))]
B=.476
def pulse(t0,t1,ch,g=.5,hat=True):
    k=0; t=t0
    while t<t1-.05:
        c=ch[int((t-t0)/(B*4))%len(ch)]; put(lp(piano(c[k%len(c)]+12,.7,.7),3500),t,g*.55,.45*(-1)**k,.4)
        if k%2==0: put(strings([c[0]-12,c[0]],B*.42,.01,.06,700),t,g*.9,send=.05)
        if k%4==0: put(boom(.45,95,42,.12),t,g*.75,send=.08)
        if hat and k%2: put(tick(5200,.12),t,g*.7,.3)
        if k%8==4: put(clap(),t,g*.55)
        k+=1; t+=B/2
BM=[47,54,59,62,66]; G_=[43,50,55,59,62]; D_=[50,57,62,66,69]; A_=[45,52,57,61,64]
# Tokyo
rain(0,3.1,.10); put(strings([47,54,59,66],3.2,.05,.3,1500),0,.75,send=.5); put(boom(1.6,90,36,.5),0,.7,send=.5); put(piano(78,2,.7),.02,.5,0,.6); put(whoosh(.4,500,2500,.6),.02,.4)
for i in range(3): put(tick(1900,.5),1.0+.1*i,.5)
tap(1.15,62); put(whoosh(.75,350,4200,.93),2.4,.7)
pulse(3.1,7.2,[BM,G_],.62); [put(tick(3100+200*i,.4),3.35+.095*i,.5,.2*(-1)**i) for i in range(4)]; put(tick(1300,.5),3.74,.5); put(whoosh(.25,900,3000,.7),4.28,.25)
put(tick(900,.8),4.25,.6); tap(4.74,64); put(bell(88,1.6),4.88,.4,0,.8); put(bell(93,1.6),4.98,.35,0,.8); tap(5.7,66); put(whoosh(.35,600,3800,.7),5.9,.45)
for t in (6.47,6.77,6.97): put(tom(260),t,.28); put(tick(1500,.4),t,.5)
put(whoosh(.6,400,5000,.95),6.6,.55); put(boom(1,100,40,.4),7.2,.55,send=.4)
pulse(7.2,9.8,[D_,A_],.66); put(whoosh(.35,700,2800,.6),7.92,.35); tap(8.0,67); put(boom(.8,110,42,.4),8.55,.5); tap(8.92,69); put(bell(93,1.4),9.06,.4,0,.8)
# everywhere: a rain of taps
tap(9.9,71); [put(bell([74,78,81,83,86,90,93,95][int(rng.random()*8)]+(0 if k<40 else 12)*0,.9),9.95+2.0*(k/70)**.75,.10+.10*k/70,rng.random()*2-1,.6) for k in range(70)]; pulse(9.85,12.1,[G_],.75); put(whoosh(2.2,250,4200,.96),9.9,.6); [put(tom(90+6*k),11.15+.119*k,.3+.05*k) for k in range(8)]
put(boom(3,110,33,.7),12.1,1.05,send=.6); put(strings([43,50,55,59,66,71],2.9,.05,.7,3600),12.1,1,send=.6); [put(piano(m,2.6,.9),12.1+.238*i,.5,.5*(-1)**i,.5) for i,m in enumerate([67,71,74,78,83,78,74,71,67,74])]; [put(lp(boom(.5,90,40,.2),400),12.1+B*k,.45) for k in range(1,6)]
# why him: almost nothing
[put(boom(.4,66,42,.04),14.95+.55*k+d,.55,send=.3) for k in range(2) for d in(0,.15)]
put(strings([47,54],2.9,.7,.4,800),16,.55,send=.5); [put(piano(m,2.2,.5),t,.6,p,.6) for t,m,p in((16.0,74,-.1),(16.7,73,.1),(17.3,69,-.1),(17.9,66,.1),(18.35,71,0))]
put(whoosh(.6,400,4200,.96),18.2,.6); put(boom(2.6,130,34,.8),18.8,1.0,send=.6); put(clap(),18.8,.7); put(strings([38,50,57,62,66,74],1.7,.02,.4,4200),18.8,1,send=.5); [put(piano(m,2.4,1),18.8,.65) for m in(50,62,66,74,78)]
put(whoosh(1.5,300,1800,.5),20.35,.5); put(strings([43,55,62,67,71],1.55,.3,.05,2600,.6),20.35,.8,send=.5); [put(bell(m,1),20.45+.17*i,.2,.4*(-1)**i,.8) for i,m in enumerate([86,90,93,95,98,102,105,107])]
put(nz(.4,1600,7500,.05,.3),21.78,.35); put(boom(1.4,130,38,.6),21.8,.9,send=.5); put(clap(),21.8,.7); put(piano(86,1.4,1),21.8,.6)
# the board
put(strings([45,52,57],2.2,.3,.05,1100),22.4,.7,send=.4); put(boom(1.4,80,34,.5),22.45,.6,send=.5); [put(lp(tom(150),900),22.4+B*k,.4) for k in range(1,5)]
for i in range(6): t=24.5+1.32*(i/6)**.8; put(piano([69,71,73,74,76,78][i],.7,1),t,.6); put(tom(110+16*i),t,.55); put(clap(),t,.25+.06*i)
put(whoosh(1.35,300,5200,.97),24.45,.75); put(strings([45,57,61,64,69],1.35,.3,.03,3600,1),24.48,.8,send=.3); put(boom(2,140,34,.9),25.82,1.1,send=.6); put(clap(),25.82,.8); put(piano(73+12,1.3,1),25.82,.7); put(piano(73,1.3,1),25.82,.6); put(bell(97,1.6),25.82,.4,0,.8)
# the tunnel: the crowd is still behind a wall; his steps
roar(3.1,420,.55,26.5); roar(1.6,1500,.20,28.0); put(strings([45,57,61,67],3.1,1.2,.05,1500,1),26.5,.7,send=.5)
for k in range(1,5): t=26.5+k*np.pi/4.6-.05; put(boom(.35,120,55,.6),t,.55,0,.5); put(tick(1500,.5),t,.35,0,.6)
put(lp(nz(.78,200,900,.02,.3),900),29.6,.3); put(piano(73,1,.5),29.65,.45,0,.8); put(whoosh(.7,300,2600,.95),29.66,.45)
# the eighth note
S=30.38; put(boom(3.4,150,31,1),S,1.35,send=.65); put(boom(.3,240,90,1),S,.7); [put(piano(m,4,1),S,.8,0,.5) for m in(38,50,62,69,74,86)]; put(bell(98,3),S,.5,0,.8); put(strings([38,50,57,62],1.1,.3,.05,1800,1),S,.7,send=.5)
roar(7.95,2600,.42,30.5); roar(3.6,3600,.35,34.7); E=31.4
for i,(c,ex) in enumerate([(D_,74),(A_,73),(BM,78),(G_,79),(D_,81),(A_,85),(D_,86)]):
    t=E+i*B*2; put(strings([c[0]-12]+c+[ex],B*2+.15,.04,.15,4600,.2),t,1.05,send=.45); put(boom(.8,120,40,.5),t,.75,send=.2); [put(piano(m,1.8,1),t,.4) for m in (c[0],ex)]; put(piano([81,81,83,83,86,88,90][i],1.4,.9),t+B,.45)
    for k in (1,3): put(clap(),t+k*B/2,.55 if k==1 else .3)
    for k in range(4): put(tom([78,96,84,110][k]),t+k*B/2,.5); put(piano(c[k%5]+24,.7,.8),t+k*B/2,.25,.5*(-1)**k,.4)
put(whoosh(1.4,2500,250,.15),37.9,.5); put(boom(1.8,90,34,.5),38.05,.8,send=.7)
# back in the rain
rain(38.2,3.4,.10); put(strings([50,57,62,66],3.3,.6,1.4,1700),38.2,.6,send=.6); [put(piano(m,2.4,.6),t,.6,0,.6) for t,m in((38.35,78),(38.9,81),(39.7,86))]; [put(tick(1900,.5),40.05+.1*i,.45) for i in range(3)]; put(tick(900,.8),40.35,.5); put(piano(86,1.6,.8),40.35,.6,0,.6); put(piano(74,1.6,.8),40.35,.5,0,.6); put(bell(98,1.4),40.35,.4,0,.8)
t=tt(3); ir=np.stack([lp(rng.normal(size=len(t)),6000) for _ in 'lr'],1)*np.exp(-t*2.4)[:,None]*np.minimum(1,t/.02)[:,None]; ir/=np.sqrt((ir**2).sum(0)); y=hp(dry[:N]+.75*np.stack([fftconvolve(hp(wet[:,c],180),ir[:,c])[:N] for c in(0,1)],1),28); y/=np.abs(y).max()
v=np.zeros((N,2)); key=np.zeros(N)
for i,t0 in enumerate(VO):
    sr,a=wavfile.read(f'{VD}/l{i:02d}.wav'); a=a.astype(np.float32); a/=np.abs(a).max(); a=hp(resample_poly(a,SR,sr),85); a=np.tanh(a*2.0)/np.tanh(2.0); a/=np.sqrt((a[np.abs(a)>.05]**2).mean())/.20; k=int(t0*SR); n=min(len(a),N-k); w=np.repeat(a[:n,None],2,1); v[k:k+n]+=w; key[k:k+n]=1.27 if i in(5,12) else 1
    if i in(11,12,13): r=np.stack([fftconvolve(a,ir[:,c])*.10 for c in(0,1)],1); m=min(len(r),N-k); v[k:k+m]+=r[:m]
q=int(.18*SR); key=np.convolve(key,np.hanning(q)/np.hanning(q).sum(),'same'); mus=np.tanh(y*2.0)*.86; m=mus*(1-.62*key)[:,None]+v*.95; pk=np.abs(m).max(); m=np.tanh(m*1.15)/np.tanh(1.15)*.86; m[-int(.35*SR):]*=np.linspace(1,0,int(.35*SR))[:,None]
wavfile.write(OUT,SR,(np.clip(m,-1,1)*32767).astype(np.int16)); rms=lambda z:20*np.log10(np.sqrt((z**2).mean())+1e-9)
for i,t0 in enumerate(VO): a,b=int(t0*SR),int((t0+.8)*SR); print(i,'voice over music dB',round(rms(v[a:b]*.95)-rms(mus[a:b]*(1-.62*key[a:b])[:,None]),1),end=' | ')
