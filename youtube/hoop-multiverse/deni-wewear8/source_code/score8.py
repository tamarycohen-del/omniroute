# Original score + SFX for the WE WEAR 8 film, all synthesised here (no samples). usage: python3 score8.py out.wav
# Idea: the seven strangers play the seven notes of a scale (it hangs, unfinished); the kid plays the eighth, and it resolves.
import sys, numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
SR=48000; DUR=32.4; N=int(DUR*SR); rng=np.random.default_rng(8); dry=np.zeros((N+SR*6,2)); wet=np.zeros_like(dry)
f=lambda m:440*2**((m-69)/12)
def lp(x,c,o=2): return sosfilt(butter(o,min(c,SR*.45)/(SR/2),output='sos'),x,axis=0)
def hp(x,c,o=2): return sosfilt(butter(o,c/(SR/2),'high',output='sos'),x,axis=0)
def put(x,t,g=1,pan=0,send=.3):
    if x.ndim==1: a=(pan+1)*np.pi/4; x=np.stack([x*np.cos(a),x*np.sin(a)],1)*1.2
    i=int(t*SR); o=max(0,-i); x=x[o:]; i=max(0,i); n=min(len(x),len(dry)-i); dry[i:i+n]+=x[:n]*g; wet[i:i+n]+=x[:n]*g*send
def tt(d): return np.arange(int(d*SR))/SR
def piano(m,d=3.2,v=1):
    t=tt(d); q=f(m); y=0
    for k in range(1,12):
        fk=q*k*np.sqrt(1+.0004*k*k)
        if fk>15000: break
        y=y+np.sin(2*np.pi*fk*t+k)*np.exp(-t*(.9+.5*k*(q/300)**.5))/k**(1.25+.5*(1-v))
    y+=lp(rng.normal(size=len(t)),1800)*np.exp(-t*90)*.25
    return y*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.2)*.33
def bell(m,d=2.6):
    t=tt(d); q=f(m); return sum(a*np.sin(2*np.pi*q*r*t)*np.exp(-t*e) for r,a,e in((1,1,1.6),(2.76,.45,3.2),(5.4,.22,6),(8.9,.1,11)))*.25
def strings(ms,d,a=.5,r=.6,c=2600,sw=0):
    t=tt(d); L=np.zeros((len(t),2))
    for m in ms:
        for v in range(6):
            q=f(m)*2**(rng.normal()*7/1200); vib=1+.0035*np.sin(2*np.pi*(5+rng.random())*t+v)*np.minimum(1,t/.7); ph=np.cumsum(q*vib)/SR+rng.random(); s=2*(ph%1)-1; p=rng.random(); L[:,0]+=s*(1-p); L[:,1]+=s*p
    e=np.minimum(1,t/a)*np.minimum(1,(d-t)/r); e=e*(1+sw*t/d); return hp(lp(L,c),90)*e[:,None]*.05
def boom(d=2.2,q0=95,q1=38,n=.35):
    t=tt(d); q=q1+(q0-q1)*np.exp(-t*16); y=np.sin(2*np.pi*np.cumsum(q)/SR)*np.exp(-t*2.6)+lp(rng.normal(size=len(t)),700)*np.exp(-t*13)*n*3; return np.tanh(1.5*y)*.8
def tom(q=88): t=tt(.8); w=q*(1+.55*np.exp(-t*26)); return np.tanh(1.6*(np.sin(2*np.pi*np.cumsum(w)/SR)*np.exp(-t*7)+lp(rng.normal(size=len(t)),1400)*np.exp(-t*42)*.8))*.6
def clap(): t=tt(.35); y=hp(rng.normal(size=len(t)),900); return lp(y,7000)*(np.exp(-t*26)+.6*np.exp(-((t-.014)*260)**2))*.35
def whoosh(d,c0,c1,pk=.6):
    t=tt(d); x=rng.normal(size=len(t)); o=np.zeros(len(t)); B=24; H=len(t)//B+1
    for b in range(-1,B+1):
        i0=max(0,(b-1)*H); i1=min(len(t),(b+2)*H)
        if i1-i0<64: continue
        c=c0*(c1/c0)**(max(0,b)/B); seg=sosfilt(butter(2,[c*.6/(SR/2),min(.95,c*1.6/(SR/2))],'band',output='sos'),x[i0:i1]); o[i0:i1]+=seg*np.hanning(i1-i0)
    k=t/d; return o*np.where(k<pk,(k/pk)**2,np.maximum(0,(1-k)/(1-pk))**1.4)*1.1
def glass(d=1.6):
    y=np.zeros(int(d*SR))
    for _ in range(46):
        i=int(rng.random()**2*.7*SR); t=tt(.35); q=2200+6500*rng.random(); g=np.sin(2*np.pi*q*t)*np.exp(-t*(18+30*rng.random()))*rng.random(); y[i:i+len(g)]+=g[:len(y)-i]*.16
    return y
# D major. 0-2.3 rising flight, 2.85 the break
put(strings([50,57,62,66],2.95,.15,.05,3000,.8),0,.9,send=.4); put(whoosh(2.8,300,2600,.92),0,.5)
for i,m in enumerate([62,66,69,74,78,81]): put(piano(m,2,.9),i*.46,.75,-.3+.12*i)
put(tom(),0,.9); put(tom(),1.15,.8); put(tom(96),1.9,.7); put(tom(104),2.3,.8)
put(boom(2.6,120,34,.6),2.85,1.0,send=.5); put(glass(),2.85,1.0,.1,.6); put(whoosh(1.2,3000,300,.1),2.9,.45)
# 4.1-6.5 the pieces fall: seven falling chimes
for i in range(7): put(bell([93,90,88,86,85,83,81][i],1.6),4.2+i*.2,.36,-.8+.27*i,.7)
put(whoosh(2.4,2400,250,.7),4.1,.4); put(strings([47,54,59,62],2.6,.3,.7,1500),4.1,.75,send=.5); put(boom(1.6,70,34,.5),6.45,.5,send=.6)
# 6.5-8.7 alone: two piano notes
put(strings([43,50],2.6,.8,.6,700),6.5,.7,send=.5); put(piano(66,3,.4),6.9,.62,-.1,.6); put(piano(64,3,.4),7.75,.58,.1,.6)
# seven strangers = seven notes of the scale; each one adds a layer
SC=[62,64,66,67,69,71,73]; CH=[[38,50,57],[40,52,55],[42,54,57],[43,55,59],[45,57,61],[47,59,62],[45,55,61]]
for i,m in enumerate(SC):
    t0=8.7+.95*i; put(piano(m+12,2.8,.9),t0,.95,0,.45); put(piano(m,2.8,.8),t0,.55,0,.4); put(bell(m+24,2),t0,.28,.3*(-1)**i,.7); put(strings(CH[i]+([m] if i>2 else []),1.25,.12,.32,900+330*i),t0,.55+.07*i,send=.4)
    if i>1: put(tom(80),t0,.5+.05*i)
    if i>3: put(tom(100),t0+.475,.45); put(clap(),t0+.475,.3)
    if i>4: [put(tom(120),t0+.2375*k,.3) for k in(1,3)]
# 15.35 they gather: the 7th note keeps hanging, unresolved
put(strings([45,57,61,67,73],3.0,.1,.9,3000,.4),15.35,.95,send=.45)
for i in range(6): put(bell(SC[i]+24,1.4),15.7+.14*i+.45,.26,-.6+.24*i,.6)
for k in range(3): put(tom(82),15.35+.475*k,.65)
put(whoosh(.8,900,250,.2),17.1,.35); [put(clap()*.6,17.2+.07*k,.25,.3*(-1)**k) for k in range(5)]; put(piano(73,2.6,.5),17.5,.6,0,.6)
# 18.6 the kid: almost silence, small steps
for k in range(4): put(lp(tom(150),500),18.7+.24*k,.22,-.6+.15*k)
put(strings([45,57],1.7,.5,.12,800),18.6,.45,send=.5); put(piano(73,1.4,.4),19.45,.5,0,.6); put(whoosh(.55,500,4200,.95),19.8,.4)
# 20.35 the eighth note. it resolves, then the drop
B=.48; L0=20.35
put(boom(3,130,36,.7),L0,1.05,send=.5); put(clap(),L0,.8); [put(piano(m,4,1),L0,.8,p,.5) for m,p in((50,-.2),(62,0),(74,0),(86,.1),(78,.2))]; put(bell(98,3),L0,.5,0,.8)
PR=[[38,50,57,62,66,74],[43,55,59,62,67,74],[47,54,59,62,66,78],[45,57,61,64,69,76]]
for b,(t0,d,ch) in enumerate([(L0,1.92,0),(L0+1.92,1.0,1),(L0+2.92,.96,3)]): put(strings(PR[ch],d+.25,.06,.25,4200,.3),t0,.95,send=.4)
for k in range(8):
    t0=L0+B*k; put(boom(.5,110,45,.2),t0,.5,send=.1)
    if k%2: put(clap(),t0,.55)
    put(tom(120),t0+B/2,.35); put(tom(140),t0+B*.75,.25)
    for j in range(4): put(piano([74,78,81,86][(j+k)%4]+(0 if k<4 else 2)*0,.9,.8),t0+j*B/4,.32,.4*(-1)**j,.35)
# breath, then the dunk at 25.15
put(whoosh(.95,400,5000,.97),24.2,.75); put(boom(3.6,140,32,.9),25.15,1.25,send=.6); put(tom(70),25.15,1.0); put(clap(),25.15,.9); put(glass(1.2),25.17,.4,0,.7)
put(strings(PR[0]+[81,86],1.9,.02,.4,5200),25.15,1.1,send=.5); [put(piano(m,3.5,1),25.15,.8,0,.5) for m in(38,50,62,69,74,78,86)]
for k in range(1,4): put(boom(.5,110,45,.2),25.15+B*k,.5); put(clap(),25.15+B*k,.4 if k%2 else 0)
# outro: the scale once more, soft, the eighth note lands on THAT MAKES 8
for i,m in enumerate(SC): put(piano(m+12,2.4,.6),26.85+.26*i,.55,-.3+.1*i,.55); put(bell(m+24,1.4),26.85+.26*i,.16,.3*(-1)**i,.7)
put(strings([43,55,59,62,71],2.1,.4,.25,2600),26.75,.7,send=.5); put(strings([38,50,57,62,66,74],3.7,.05,2.4,3400),28.7,.9,send=.5)
put(boom(2.6,110,36,.4),28.7,.8,send=.5); put(clap(),28.7,.45); [put(piano(m,3.6,.9),28.7,.75,0,.5) for m in(50,62,66,74,86)]; put(bell(98,3),28.7,.4,0,.8)
put(tom(80),30.2,.7,send=.5); put(piano(74,2.2,.6),30.2,.6,0,.6); put(piano(86,2.2,.6),30.2,.4,0,.6)
t=tt(3.2); ir=np.stack([lp(rng.normal(size=len(t)),6000) for _ in 'lr'],1)*np.exp(-t*2.3)[:,None]*np.minimum(1,t/.02)[:,None]; ir/=np.sqrt((ir**2).sum(0)); rv=np.stack([fftconvolve(hp(wet[:,c],180),ir[:,c])[:N] for c in(0,1)],1)
y=dry[:N]+rv*.75; y=hp(y,28); y=y/np.abs(y).max()*1.9; y=np.tanh(y); y[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]**1.2
from scipy.io import wavfile; wavfile.write(sys.argv[1],SR,(y*.9*32767).astype(np.int16))
for a in range(0,32,2): print(a,round(20*np.log10(np.sqrt((y[a*SR:(a+2)*SR]**2).mean())+1e-9),1),end=' | ')
