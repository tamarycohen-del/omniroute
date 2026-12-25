"""The owner's song under the whole of part 3 (opening included). It plays from the first second, starts again so that its peak (0:41) lands on the Sentry's flash, and is louder there. The song file is never committed.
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
N=len(m); t=np.arange(N)/R; song=np.zeros((N,2)); cut=AT-PK
a=int((PK-.12)*R); song[:a]+=s[:a]*np.interp(np.arange(a)/R,[0,.05,PK-1.0,PK-.12],[0,1,1,0])[:,None]
i0=int(round(cut*R)); n=N-i0; b=s[:n]*np.interp(np.arange(n)/R,[0,.4],[0,1])[:,None]; song[i0:i0+len(b)]+=b
vol=np.interp(t,[0,AT-.06,AT-.01,AT+1.9,AT+3.2,N/R-1.0,N/R-.05],[lo,lo,hi*1.25,hi*1.25,lo,lo,0])*UP
e=np.sqrt(np.maximum(0,uniform_filter1d((PH(m)**2).mean(1),int(.12*R)))); talk=uniform_filter1d((e>.03).astype(float),int(.3*R)); vol*=1-.2*talk*((t<AT)|(t>AT+1.9)); bed=song*vol[:,None]
y=m+bed; y=np.where(np.abs(y)>.75,np.sign(y)*(.75+.25*np.tanh((np.abs(y)-.75)/.25)),y)
w=wave.open(sys.argv[3],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((y*32000).astype(np.int16).tobytes())
r=lambda x:round(20*np.log10(rms(x)+1e-6),1); P1,P2=PH(bed),PH(m)
for q in range(0,int(N/R)-3,4): k=slice(q*R,(q+4)*R); print(q,'phone: song',r(P1[k]),'voice+fx',r(P2[k]),'| all: song',r(bed[k]),'voice+fx',r(m[k]))
