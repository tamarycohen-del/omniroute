"""Sound of opening 5: the parts of the owner's recording that the picture follows, joined, then the normal part-3 mix from the narration start.
usage: open5_sfx.py <recording48k.wav> <mix.wav> <out.wav>   (the recording is never committed)"""
import sys,wave,numpy as np
R=48000; NS=7.45; SEG=[(8.45,0.0,4.30),(14.50,4.30,2.5),(20.97,6.80,1.28)]
def rd(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
    if w.getnchannels()==2: a=a.reshape(-1,2).mean(1)
    return a if w.getframerate()==R else np.interp(np.arange(int(len(a)*R/w.getframerate()))/R,np.arange(len(a))/w.getframerate(),a)
f,m=rd(sys.argv[1]),rd(sys.argv[2]); n=int((NS+5.4)*R); y=np.zeros(n); x=int(.03*R)
for k,(s,t,d) in enumerate(SEG):   # 30 ms cross-fades, no clicks
    a=int(max(0,s*R-(x if k else 0))); b=int((s+d)*R); p=f[a:b+x].copy(); i=int(t*R)-(x if k else 0); lo=x if k else 240; p[:lo]*=np.linspace(0,1,lo)
    e=x if k<2 else int(.55*R); p[-e:]*=np.linspace(1,0,e); y[i:i+len(p)]+=p
y*=.72/np.abs(y).max(); STOP=float(sys.argv[4]) if len(sys.argv)>4 else 0; tt=np.arange(n)/R; y*=10**(np.interp(tt,[3.98,4.08,6.70,6.85],[0,STOP,STOP,0])/20);   # owner: the two-finger stop a little quieter (dB)
a=int(NS*R); y[a:]+=m[:n-a]; y=np.tanh(y*1.1); y[-int(.25*R):]*=np.linspace(1,0,int(.25*R))
z=wave.open(sys.argv[3],'wb'); z.setnchannels(1); z.setsampwidth(2); z.setframerate(R); z.writeframes((np.clip(y,-1,1)*31000).astype(np.int16).tobytes()); print(len(y)/R)
