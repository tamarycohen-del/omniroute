# sound for the film 4 test (all synthesised) + free narration. usage: python3 score_wake.py <voice dir> out.wav
import os,sys; H=os.path.dirname(os.path.abspath(__file__)); src=open(H+'/score8.py').read()
exec(src[:src.index('# D major')].replace('DUR=32.4','DUR=13.2'))
from scipy.io import wavfile
from scipy.signal import resample_poly
def nz(d,lo,hi,a=.3,r=.3): t=tt(d); return np.stack([lp(hp(rng.normal(size=len(t)),lo),hi) for _ in 'lr'],1)*(np.minimum(1,t/a)*np.minimum(1,(d-t)/r))[:,None]
def buzz(d=.34): t=tt(d); return lp(np.sign(np.sin(2*np.pi*152*t))*.35+np.sin(2*np.pi*76*t)*.6,900)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.04)
put(nz(9.6,150,700,.4,.4),0,.05,send=.1)
for k in range(9): put(buzz(),.38+.70*k if k<3 else 2.3+.55*(k-3),(.32 if k<3 else .6)*(1 if k<6 else .5),.35,.1)
for k in range(5): put(bell(88+[0,3,5,7,10][k],.7),2.3+.26*k,.16,0,.4)
put(strings([45,52,57],4,.8,1,900),0,.45,send=.5); [put(piano(m,2.6,.6),t,.6,0,.6) for t,m in((.05,69),(1.5,72),(3.9,65),(4.7,69),(5.45,64),(6.55,62),(7.3,65),(8.1,69),(8.85,64))]
put(boom(2,80,32,.6),3.9,.7,send=.5); put(strings([41,48,53,57],2.6,.4,.5,1200),3.9,.55,send=.5); put(strings([38,45,50,57],3.2,.5,.2,1300),6.4,.6,send=.5); [put(boom(.4,66,42,.04),6.6+.85*k+d,.45,send=.3) for k in range(3) for d in(0,.16)]
put(whoosh(1.0,300,5000,.96),8.62,.75); put(boom(3,150,31,1),9.6,1.25,send=.6); x=nz(3.6,250,3200,.15,.9)*(1+.3*np.sin(2*np.pi*.8*tt(3.6)))[:,None]; put(x,9.6,.42,0,.3)
for i,c in enumerate(([38,50,57,62,66],[45,57,61,64,69],[50,62,66,69,74])): t=9.6+i*.952; put(strings(c,1.15,.04,.15,4600),t,1.05,send=.45); put(boom(.8,120,40,.5),t,.7); [put(tom([78,96,84,110][k]),t+k*.238,.5) for k in range(4)]; put(clap(),t+.476,.55); put(piano(c[-1]+12,1.4,1),t,.6)
t=tt(3); ir=np.stack([lp(rng.normal(size=len(t)),6000) for _ in 'lr'],1)*np.exp(-t*2.4)[:,None]*np.minimum(1,t/.02)[:,None]; ir/=np.sqrt((ir**2).sum(0)); y=hp(dry[:N]+.75*np.stack([fftconvolve(hp(wet[:,c],180),ir[:,c])[:N] for c in(0,1)],1),28); y/=np.abs(y).max()
v=np.zeros((N,2)); key=np.zeros(N)
for i,t0 in enumerate((.1,3.95,6.55,9.75)):
    sr,a=wavfile.read(f'{sys.argv[1]}/l{i:02d}.wav'); a=a.astype(np.float32); a/=np.abs(a).max(); a=hp(resample_poly(a,SR,sr),85); a=np.tanh(a*2)/np.tanh(2.); a/=np.sqrt((a[np.abs(a)>.05]**2).mean())/.20; k=int(t0*SR); n=min(len(a),N-k); v[k:k+n]+=a[:n,None]; key[k:k+n]=1
q=int(.18*SR); key=np.convolve(key,np.hanning(q)/np.hanning(q).sum(),'same'); m=np.tanh(y*2)*.8*(1-.62*key)[:,None]+v*.95; m=np.tanh(m*1.15)/np.tanh(1.15)*.86; m[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]; wavfile.write(sys.argv[2],SR,(np.clip(m,-1,1)*32767).astype(np.int16))
