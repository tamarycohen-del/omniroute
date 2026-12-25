"""The owner's song under part 3, like the volume slider in the app: it plays from its own start at LOW, its peak (0:41) lands on the Sentry's power-up at HIGH, then back to LOW. The song file is never committed.
usage: p3_song.py <song48k.wav> <mix.wav> <out.wav> [low=.67] [high=.85]   (owner, Dec 25: 65-70 from the start, 85 on the peak)"""
import sys,wave,numpy as np
R=48000; PK,AT=41.05,75.05   # peak in the song / Sentry flash in the film (without the opening)
def rd(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels())/32768.; assert w.getframerate()==R; return a if a.shape[1]==2 else np.repeat(a,2,1)
s,m=rd(sys.argv[1]),rd(sys.argv[2]); lo,hi=[float(x) for x in (sys.argv[4:6] or (.67,.85))]
N=len(m); t=np.arange(N)/R; i0=int(round((AT-PK)*R)); song=np.zeros((N,2)); song[i0:]=s[:N-i0]
vol=np.interp(t,[AT-.06,AT-.01,AT+1.9,AT+3.2,N/R-1.0,N/R-.05],[lo,hi,hi,lo,lo,0]); bed=song*vol[:,None]; y=m+bed; y=np.where(np.abs(y)>.8,np.sign(y)*(.8+.2*np.tanh((np.abs(y)-.8)/.2)),y)
w=wave.open(sys.argv[3],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((y*32000).astype(np.int16).tobytes())
r=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-6),1); print('song starts at',i0/R)
for q in range(int(i0/R),int(N/R)-1,3): k=slice(q*R,(q+3)*R); print(q,'song',r(bed[k]),'voice+fx',r(m[k]))
