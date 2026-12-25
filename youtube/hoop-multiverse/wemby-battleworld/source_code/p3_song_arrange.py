"""Owner: no part of the song may loop over and over. Before the build-up play the 15 bars that come after the first chorus (one unbroken run), then the verse, the build-up and the peak: one join, on the beat.
usage: p3_song_arrange.py <song folder> <out folder>   needs full/I.npy, full/V.npy (44.1 kHz stems of the whole song), full/on.npy (10 ms onset curve), s62/i48/v48.wav. Prints how many seconds were put in front."""
import sys,wave,numpy as np
from scipy.signal import butter,sosfiltfilt,resample_poly
D,OUT=sys.argv[1:3]; R=48000; BAR=4.7375; PK=41.05; T0=PK-8*BAR
def rd(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels())/32768.; return a if a.shape[1]==2 else np.repeat(a,2,1)
def wr(p,a):
    w=wave.open(p,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(a,-1,1)*32767).astype(np.int16).tobytes())
on=np.maximum(0,np.load(D+'/full/on.npy')); at=lambda t,n=475:on[int(round(t*100)):int(round(t*100))+n]
def phase(t):   # move a bar line of the grid onto the real beat: same comb for both places
    c=[(sum(on[int(round((t+d+j*BAR/8)*100))-1:int(round((t+d+j*BAR/8)*100))+2].sum() for j in range(-8,16)),d) for d in np.arange(-.15,.15,.01)]; return t+max(c)[1]
t_end=phase(T0+32*BAR); t_in=phase(T0); t_pk=phase(PK); print('beat shift end %.2f in %.2f peak %.2f'%(t_end-T0-32*BAR,t_in-T0,t_pk-PK))
# finer: slide the onset curves of bar 32 (what would have come next) over the verse start
c=[(float((at(t_end-BAR)*at(t_in+3*BAR+d)).sum()+(at(t_end)*at(t_in+d)).sum()),d) for d in np.arange(-.12,.121,.01)]; d=max(c)[1]; t_in+=d; print('fine',round(d,2))
a0=T0+17*BAR-.3; i48,v48,s62=(rd(f'{D}/{n}.wav') for n in ('i48','v48','s62')); up=lambda n,a,b:resample_poly(np.load(D+f'/full/{n}.npy',mmap_mode='r')[int(a*44100):int(b*44100)].astype(np.float32)/32767.,160,147,axis=0)
xf=.03; I,V=up('I',a0,t_end+xf),up('V',a0,t_end+xf)
bnd=lambda x,a,b:sosfiltfilt(butter(2,[a,b],'band',fs=R,output='sos'),x,axis=0); rms=lambda x:np.sqrt((x**2).mean()); ref=i48[int(t_in*R):int((t_in+4*BAR)*R)]
J=0
for a,b in ((25,150),(150,700),(700,9000)): g=float(np.clip(rms(bnd(ref,a,b))/rms(bnd(I,a,b)),.5,1.3)); print('band',a,b,'gain',round(g,2)); J=J+bnd(I,a,b)*g
nx=int(2*xf*R)
def join(a,b): a=a.copy(); b=b[int((t_in-xf)*R):].copy(); r=np.sin(np.linspace(0,np.pi/2,nx))[:,None]; a[-nx:]*=r[::-1]; b[:nx]*=r; o=np.zeros((len(a)+len(b)-nx,2)); o[:len(a)]=a; o[len(a)-nx:]+=b; return o
i,v=join(J,i48),join(V*.75,v48); wr(OUT+'/i48.wav',i); wr(OUT+'/v48.wav',v); wr(OUT+'/s62.wav',i+v); print('SHIFT',round(len(i)/R-len(i48)/R,4))
