"""The owner's song under the whole of part 3 (opening included). It plays from the first second, loops its verse, and its build-up and peak (0:41) come once, on the Sentry's flash, louder there. The song file is never committed.
Volume is set in the band a phone speaker really plays (350-7000 Hz): the slowed song is nearly all bass and vanished on a phone when it was set by plain loudness.
usage: p3_song.py <song48k.wav> <film_mix.wav with the opening> <out.wav> [low=.67] [high=.85]   (owner, Dec 25: 65-70 from the start, 85 on the peak)"""
import sys,wave,numpy as np
from scipy.signal import butter,sosfiltfilt,fftconvolve
from scipy.ndimage import uniform_filter1d
R=48000; PK,AT=41.05,83.182; UP=1.35   # peak in the song / Sentry flash in the film
def rd(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels())/32768.; assert w.getframerate()==R; return a if a.shape[1]==2 else np.repeat(a,2,1)
low=lambda x,f:sosfiltfilt(butter(2,f,'low',fs=R,output='sos'),x,axis=0); band=lambda x,a,b:sosfiltfilt(butter(2,[a,b],'band',fs=R,output='sos'),x,axis=0); PH=lambda x:band(x,350,7000); rms=lambda x:np.sqrt((x**2).mean())
s,m=rd(sys.argv[1]),rd(sys.argv[2]); lo,hi=[float(x) for x in (sys.argv[4:6] or (.67,.85))]
s=s[:int((PK+18)*R)]; s=.6*low(s,150)+1.6*band(s,150,700)+3.2*band(s,700,3000)+3.6*band(s,3000,9000)
env=np.sqrt(uniform_filter1d((PH(s)**2).mean(1),int(.6*R)))+1e-4; s=s*np.clip((np.median(env)/env)**.6,.6,1.6)[:,None]; s*=rms(PH(m[int(9*R):]))/rms(PH(s))   # 1.0 = as loud as the voice, on a phone
N=len(m); t=np.arange(N)/R; song=np.zeros((N,2))
# the build-up (0:25-0:41) may be heard only once, right into the peak (owner): before that the song goes back, on the beat and between two sung lines
BAR=4.735; g=s[:int(PK*R)].mean(1); ev=lambda f:np.maximum(0,np.diff(np.log(np.sqrt(uniform_filter1d(f**2,480))[::48]+2e-3),prepend=0)); en=ev(low(g,120))+ev(band(g,150,2500)); en=uniform_filter1d(en,12)
def back(b,n):   # jump from song time b back n bars, the length tuned to the drums (+-90 ms)
    q=lambda x:en[int(round((x-1.2)*1000)):int(round((x-1.2)*1000))+2600]; d=max(np.arange(n*BAR-.09,n*BAR+.09,.002),key=lambda d:float((q(b)[:2600]*q(b-d)[:2600]).sum()) if b-d>1.3 else -abs(d-n*BAR)); return b,b-d
J=[back(20.80,4),back(20.15,3),back(20.80,2)]; segs=[]; e=PK; T1=AT
for b,x in J[::-1]: segs.append((x,e,T1-(e-x))); T1-=e-x; e=b
segs.append((max(0,e-T1),e,max(0,T1-e))); segs=segs[::-1]; print('song from',[(round(p,2),round(q,2),'film',round(f0,2)) for p,q,f0 in segs]); assert all(q<=21 for _,q,_ in segs[:-1])
xf=.05
for p,q,f0 in segs:
    last=q==PK; q2=len(s)/R if last else q+xf; c=s[int(max(0,p-xf)*R):int(q2*R)].copy(); t0=f0-(p-max(0,p-xf)); nf=int(xf*2*R); i0=int(round(t0*R)); r1=np.sin(np.linspace(0,np.pi/2,nf))[:,None]
    if i0<0: c=c[-i0:]; i0=0
    c[:nf]*=r1
    if not last: c[-nf:]*=r1[::-1]
    c=c[:N-i0]; song[i0:i0+len(c)]+=c
vol=np.interp(t,[0,AT-.06,AT-.01,AT+1.9,AT+3.2,N/R-1.0,N/R-.05],[lo,lo,hi*1.25,hi*1.25,lo,lo,0])*UP
e=np.sqrt(np.maximum(0,uniform_filter1d((PH(m)**2).mean(1),int(.12*R)))); talk=uniform_filter1d((e>.03).astype(float),int(.3*R)); vol*=1-.2*talk*((t<AT)|(t>AT+1.9)); bed=song*vol[:,None]
y=m+bed; y=np.where(np.abs(y)>.75,np.sign(y)*(.75+.25*np.tanh((np.abs(y)-.75)/.25)),y)
w=wave.open(sys.argv[3],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((y*32000).astype(np.int16).tobytes())
r=lambda x:round(20*np.log10(rms(x)+1e-6),1); P1,P2=PH(bed),PH(m)
for q in range(0,int(N/R)-3,4): k=slice(q*R,(q+4)*R); print(q,'phone: song',r(P1[k]),'voice+fx',r(P2[k]),'| all: song',r(bed[k]),'voice+fx',r(m[k]))
