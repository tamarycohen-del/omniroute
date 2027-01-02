"""The owner's song under the whole of part 3 (opening included). It plays from the first second, loops its verse, and its build-up and peak (0:41) come once, on the Sentry's flash, louder there. The song file is never committed.
Volume is set in the band a phone speaker really plays (350-7000 Hz): the slowed song is nearly all bass and vanished on a phone when it was set by plain loudness.
usage: p3_song.py <folder with s62.wav (first 62 s of the song), i48.wav, v48.wav (audio-separator stems at 48 kHz)> <film_mix.wav with the opening> <out.wav> [low=.67] [high=.85]   (owner, Dec 25: 65-70 from the start, 85 on the peak)"""
import os, sys,wave,numpy as np
from scipy.signal import butter,sosfiltfilt,fftconvolve
from scipy.ndimage import uniform_filter1d
R=48000; K=float(sys.argv[6]) if len(sys.argv)>6 else 1.0; SH=float(os.environ.get('SHIFT','0')); PK,AT=(41.05+SH)/K,83.182+121/30;   # K: the files were sped up by this much
UP=1.35   # peak in the song / Sentry flash in the film
def rd(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels())/32768.; assert w.getframerate()==R; return a if a.shape[1]==2 else np.repeat(a,2,1)
low=lambda x,f:sosfiltfilt(butter(2,f,'low',fs=R,output='sos'),x,axis=0); band=lambda x,a,b:sosfiltfilt(butter(2,[a,b],'band',fs=R,output='sos'),x,axis=0); PH=lambda x:band(x,350,7000); rms=lambda x:np.sqrt((x**2).mean())
CLEAN=os.environ.get('CLEAN')=='1'; D=sys.argv[1]; s,m=rd(D+'/i48.wav'),rd(sys.argv[2]); vo=rd(D+'/v48.wav'); o0=rd(D+'/s62.wav'); lo,hi=[float(x) for x in (sys.argv[4:6] or (.67,.85))]
n=min(len(s),len(vo),len(o0),int((PK+18)*R)); s,vo,o0=s[:n],vo[:n],o0[:n]; G=np.linalg.lstsq(np.stack([s[::7].ravel(),vo[::7].ravel()],1),o0[::7].ravel(),rcond=None)[0]; s,vo=s*G[0],vo*G[1]; print('stems fit',G.round(2))
# owner: messy to the ear and not enough bass. Bass back up, less boost in the voice's range, and the slowed singer stays low under the narrator until the build-up
eq=lambda x:1.35*low(x,150)+1.45*band(x,150,700)+1.7*band(x,700,3000)+2.2*band(x,3000,9000)
ts=np.arange(n)/R-SH/K; k0=rms(PH(m[int(9*R):]))/rms(PH(eq(o0[int(SH/K*R):])))   # SHIFT: seconds of the same song put in front by p3_song_arrange.py
FULL=(eq(s)+eq(vo)*np.interp(ts,[25/K,36.5/K],[.45,1])[:,None])*k0; LOOP=(eq(s)+.42*band(s,150,6000)+eq(vo)*(0 if CLEAN else .2))*k0*(1.08 if CLEAN else 1); s=FULL   # FULL only plays after the last loop
N=len(m); t=np.arange(N)/R; song=np.zeros((N,2))
# the build-up (0:25-0:41) may be heard only once, right into the peak (owner): before that the song goes back, on the beat and between two sung lines
BAR=4.735/K; g=s[:int(PK*R)].mean(1); ev=lambda f:np.maximum(0,np.diff(np.log(np.sqrt(uniform_filter1d(f**2,480))[::48]+2e-3),prepend=0)); en=ev(low(g,120))+ev(band(g,150,2500)); en=uniform_filter1d(en,12)
def back(b,n):   # jump from song time b back n bars, the length tuned to the drums (+-90 ms)
    q=lambda x:en[int(round((x-1.2)*1000)):int(round((x-1.2)*1000))+2600]; d=max(np.arange(n*BAR-.09,n*BAR+.09,.002),key=lambda d:float((q(b)[:2600]*q(b-d)[:2600]).sum()) if b-d>1.3 else -abs(d-n*BAR)); return b,b-d
J=[] if SH else [back(20.80/K,n) for n in ([4,4,2] if K<1.1 else [4,4,4,4])]   # whole pairs of lines, so the phrasing stays right
segs=[]; e=PK; T1=AT
for b,x in J[::-1]: segs.append((x,e,T1-(e-x))); T1-=e-x; e=b
segs.append((max(0,e-T1),e,max(0,T1-e))); segs=segs[::-1]; print('song from',[(round(p,2),round(q,2),'film',round(f0,2)) for p,q,f0 in segs]); assert all(q<=21/K for _,q,_ in segs[:-1])
xf=.05
for p,q,f0 in segs:
    last=q==PK; q2=len(s)/R if last else q+xf; mk=np.interp(ts,[21/K,25/K],[0,1])[:,None]; src=LOOP*(1-mk)+FULL*mk if last else LOOP; c=src[int(max(0,p-xf)*R):int(q2*R)].copy(); t0=f0-(p-max(0,p-xf)); nf=int(xf*2*R); i0=int(round(t0*R)); r1=np.sin(np.linspace(0,np.pi/2,nf))[:,None]
    if i0<0: c=c[-i0:]; i0=0
    c[:nf]*=r1
    if not last: c[-nf:]*=r1[::-1]
    c=c[:N-i0]; song[i0:i0+len(c)]+=c
vol=np.interp(t,[0,AT-.06,AT-.01,AT+1.9,AT+3.2,N/R-1.0,N/R-.05],[lo,lo,hi*1.25,hi*1.25,lo*.8,lo*.8,0])*UP
e=np.sqrt(np.maximum(0,uniform_filter1d((PH(m)**2).mean(1),int(.12*R)))); talk=uniform_filter1d((e>.03).astype(float),int((1.2 if CLEAN else .3)*R)); vol*=1-.15*talk*((t<AT)|(t>AT+1.9)); bed=song*vol[:,None]
if CLEAN:   # the bass of the song steps aside for our hits, so they do not pile up
    k=np.sqrt(np.maximum(0,uniform_filter1d((low(m,120)**2).mean(1),int(.08*R)))); k=uniform_filter1d(np.minimum(1,k/.08),int(.12*R)); bed-=low(bed,150)*(.35*k*(t<AT))[:,None]
y=m+bed; y=np.where(np.abs(y)>.75,np.sign(y)*(.75+.25*np.tanh((np.abs(y)-.75)/.25)),y)
w=wave.open(sys.argv[3],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((y*32000).astype(np.int16).tobytes())
r=lambda x:round(20*np.log10(rms(x)+1e-6),1); P1,P2=PH(bed),PH(m)
for q in range(0,int(N/R)-3,4): k=slice(q*R,(q+4)*R); print(q,'phone: song',r(P1[k]),'voice+fx',r(P2[k]),'| all: song',r(bed[k]),'voice+fx',r(m[k]))
