"""The owner's song under the end of part 3: its peak lands on the moment the Sentry powers up. The song file is never committed.
usage: p3_song.py <song48k.wav> <mix.wav> <nar.wav> <out.wav> [peak in song] [peak in film] [song starts in film]"""
import sys,wave,numpy as np
from scipy.ndimage import uniform_filter1d
R=48000; GAIN=1.25*80/65   # owner, Dec 25: song volume from 65 to 80
def rd(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels())/32768.; a=a if a.shape[1]==2 else np.repeat(a,2,1); sr=w.getframerate()
    return a if sr==R else np.stack([np.interp(np.arange(int(len(a)*R/sr))/R,np.arange(len(a))/sr,a[:,c]) for c in (0,1)],1)
s,m,n=rd(sys.argv[1]),rd(sys.argv[2]),rd(sys.argv[3]); pk,at,st=[float(x) for x in (sys.argv[5:8] or (41.05,75.05,70.5))]
N=len(m); t=np.arange(N)/R; i0=int(st*R); a=int((pk-(at-st))*R); song=np.zeros((N,2)); song[i0:]=s[a:a+N-i0]
v=np.abs(n[:,0]); v=np.pad(v,(0,max(0,N-len(v))))[:N]; talk=np.clip(uniform_filter1d((uniform_filter1d(v,int(.05*R))>.012).astype(float),int(.24*R))*1.6,0,1)
build=np.interp(t,[st,st+.5,at-.3,at-.04,at,at+1.9,at+3.4,at+11,N/R-1.6,N/R-1.2],[0,.30,.55,.55,1,1,.62,.62,.72,.95])   # after the peak the song sits about 5 dB under the voice, like the music in the owner's last reel (measured)
duck=1-talk*np.interp(t,[at-.05,at,at+1.2,at+2.2],[.35,.12,.12,.62])   # the beat itself is never ducked
end=np.interp(t,[N/R-1.1,N/R-.05],[1,0]); y=m+song*(build*duck*end*GAIN)[:,None]; y=np.tanh(y*1.05); y*=.95/max(.95,np.abs(y).max())
w=wave.open(sys.argv[4],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((y*32000).astype(np.int16).tobytes())
r=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-6),1)
for q in np.arange(st,N/R-1,1): k=slice(int(q*R),int((q+1)*R)); print(round(q,1),'song',r((song*(build*duck*end*GAIN)[:,None])[k]),'voice+fx',r(m[k]))
