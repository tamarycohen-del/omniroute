# sound for the film "Eight Doors", opening (all synthesised) + free narration. usage: python3 score_doors.py <voice dir> out.wav
import os,sys; H=os.path.dirname(os.path.abspath(__file__)); src=open(H+'/score8.py').read()
exec(src[:src.index('# D major')].replace('DUR=32.4','DUR=11.6'))
from scipy.io import wavfile
from scipy.signal import resample_poly
def nz(d,lo,hi,a=.3,r=.3): t=tt(d); return np.stack([lp(hp(rng.normal(size=len(t)),lo),hi) for _ in 'lr'],1)*(np.minimum(1,t/a)*np.minimum(1,(d-t)/r))[:,None]
def buzz(d=.34): t=tt(d); return lp(np.sign(np.sin(2*np.pi*152*t))*.35+np.sin(2*np.pi*76*t)*.6,900)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.04)
def door(v=1): t=tt(1.4); y=np.sin(2*np.pi*np.cumsum(46+74*np.exp(-t*20))/SR)*np.exp(-t*5)+lp(rng.normal(size=len(t)),1500)*np.exp(-t*30)*2.2+hp(lp(rng.normal(size=len(t)),4200),700)*np.exp(-t*60)*.9; u=np.maximum(0,t-.055); y+=(t>.055)*lp(rng.normal(size=len(t)),2600)*np.exp(-u*55)*.9; return np.tanh(1.7*y)*.85*v
# running steps, then the first door; seven more, faster and faster
for k in range(4): put(lp(rng.normal(size=4800),900)*np.exp(-np.arange(4800)/700)*1.2,.06+.19*k,.7,(-1)**k*.3,.35)
put(strings([38,45,50],1.0,.02,.1,1500),0,.7,send=.3); put(whoosh(.42,300,2600,.95),.42,.8); put(door(),.82,1.2,send=.6)
for i,d in enumerate((0,.42,.78,1.08,1.34,1.57,1.78)): put(door(),2.0+d,.85+.05*i,(-1)**i*.45,.45); put(piano([50,51,53,54,56,57,59][i],.9,1),2.0+d,.5); put(whoosh(.16,500,2500,.9),1.84+d,.35,(-1)**i*.5)
put(boom(3,110,30,.5),3.95,.9,send=.8); put(strings([38,45,53],2.0,.5,.5,1000),3.95,.55,send=.6); put(piano(65,2.5,.5),4.3,.5,0,.7); put(piano(64,2.5,.5),5.0,.5,0,.7)
# the ninth opens: light, a warm chord; then it shuts and the chord is cut
put(whoosh(1.2,250,3200,.8),5.9,.4); [put(strings(c,d,.35,r,3600,.4),t,.95,send=.5) for c,t,d,r in(([50,57,62,66,69],6.05,1.9,.3),([43,55,59,62,71],7.8,1.70,.02))]; [put(bell(m,1.6),6.2+.22*i,.22,.2,.6) for i,m in enumerate((74,78,81,86))]; [put(piano(m,1.8,.8),t,.6) for m,t in((62,6.1),(66,6.6),(69,7.1),(67,7.8),(71,8.4),(74,8.95))]
put(door(),9.5,1.5,send=.7); put(boom(3,130,30,.8),9.5,.9,send=.7); put(strings([38,41,45],2.0,.3,.5,800),9.6,.6,send=.5); put(piano(57,2.2,.6),10.3,.55,0,.7)
t=tt(3); ir=np.stack([lp(rng.normal(size=len(t)),6000) for _ in 'lr'],1)*np.exp(-t*2.4)[:,None]*np.minimum(1,t/.02)[:,None]; ir/=np.sqrt((ir**2).sum(0)); y=hp(dry[:N]+.75*np.stack([fftconvolve(hp(wet[:,c],180),ir[:,c])[:N] for c in(0,1)],1),28); y/=np.abs(y).max()
v=np.zeros((N,2)); key=np.zeros(N)
for i,t0 in enumerate((.05,4.05,5.95,7.95)):
    sr,a=wavfile.read(f'{sys.argv[1]}/l{i:02d}.wav'); a=a.astype(np.float32); a/=np.abs(a).max(); a=hp(resample_poly(a,SR,sr),85); a=np.tanh(a*2)/np.tanh(2.); a/=np.sqrt((a[np.abs(a)>.05]**2).mean())/.20; k=int(t0*SR); n=min(len(a),N-k); v[k:k+n]+=a[:n,None]; key[k:k+n]=1
q=int(.18*SR); key=np.convolve(key,np.hanning(q)/np.hanning(q).sum(),'same'); m=np.tanh(y*2)*.8*(1-.62*key)[:,None]+v*.95; m=np.tanh(m*1.15)/np.tanh(1.15)*.86; m[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]; wavfile.write(sys.argv[2],SR,(np.clip(m,-1,1)*32767).astype(np.int16))
