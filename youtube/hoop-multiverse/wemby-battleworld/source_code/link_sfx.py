"""Sound of the linking scene (link.js, 8.6 s): our own synthesised bed and effects + two free-voice lines. + part 3's own song, so it runs on into part 3 without a seam. usage: link_sfx.py <steph> <lebron> <out.wav> <song folder with i48.wav, 1.25x> """
import sys,os,wave,numpy as np,subprocess as sp
H=os.path.dirname(os.path.abspath(__file__)); src=open(os.path.join(H,'sfx2.py')).read(); src=src[:src.index('# Victor / the worlds')]; a=src.index('WA='); b=src.index('\n',a); src=src[:a]+'real=lambda t: t'+src[b:]; src=src.replace('END=real(54.9)','END=8.6')
__file__=os.path.join(H,'sfx2.py'); exec(src)
# no tuned bed of our own: part 3's song plays here (it clashed with the song's key before)
boom(.02,1.1,60,1.2); [boom(.12+k*.37,.45,120,.25) for k in range(4)]; whoosh(1.7,.3,.8); zap(.5,.2,.7); zap(1.2,.2,.5)
whoosh(3.55,.3,.8); boom(3.35,.8,55,1.0); boom(4.2,.7,60,.8)
for h in (.34,.68,1.02): whoosh(4.85+h-.03,.24,1.0,500,6000); boom(4.85+h,1.3,110,.6); clang(4.85+h,.55,(330,392,294)[int(h*3)%3],.7); tick(4.85+h+.07,.3,2400); tick(4.85+h+.12,.25,2900)
riser(5.35,.72,.5); t=6.07; boom(t,1.9,55,1.6); zap(t,.5,.6); x=T(.9); add(t,(np.sin(2*np.pi*np.cumsum(180+720*(x/.9)**.5)/R)+.5*np.sin(2*np.pi*np.cumsum(360+1440*(x/.9)**.5)/R))*np.exp(-x*3),.16)
t=6.92; x=T(1.5); add(t,fl(nz(1.5),90,2600)*np.exp(-x*1.7),1.0); boom(t,1.8,70,1.3); whoosh(t+.5,.8,1.0,300,5200)
x=T(.95); add(7.65,fl(nz(.95),250,4200)*(x/.95)**2.2,1.8); riser(7.7,.88,.5); boom(7.72,.8,50,1.0)
def rd(p):
    return np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
def voice(p,at):
    v=rd(p); v=v/np.sqrt((v[np.abs(v)>.02]**2).mean())*.19; e=np.zeros(len(v)+R//2); e[:len(v)]=v
    for d,gn in ((.045,.16),(.09,.1),(.16,.07)): k=int(d*R); e[k:k+len(v)]+=v*gn   # a little hall
    return int(at*R),e
y=np.tanh(o*.5)*.46; mus=np.ones(N)
for p,at in ((sys.argv[1],1.8),(sys.argv[2],4.0)):
    i,e=voice(p,at); n=min(len(e),N-i); r=int(.08*R); d=np.ones(N); d[i:i+len(e)-R//2]=.36; d=np.convolve(d,np.ones(r)/r,'same'); d[:r]=1; d[-r:]=1; y*=d; mus*=1-(1-d)*.42; y[i:i+n]+=e[:n]
# the song: part 3 enters it at 6.18673 s, so its first 6.19 s play here right up to the cut; before that, the last 2.4 s of its first bar (music under the walk, it drops for Steph's line and the beat is back on "I know")
from scipy.signal import butter,sosfiltfilt
lw=lambda x,f:sosfiltfilt(butter(2,f,'low',fs=R,output='sos'),x,axis=0); bd=lambda x,a,b:sosfiltfilt(butter(2,[a,b],'band',fs=R,output='sos'),x,axis=0)
w=wave.open(sys.argv[4]+'/i48.wav'); q=np.frombuffer(w.readframes(22*R),np.int16).reshape(-1,2)/32768.; q=(1.35*lw(q,150)+1.45*bd(q,150,700)+1.7*bd(q,700,3000)+2.2*bd(q,3000,9000)+.42*bd(q,150,6000))*.6156
K=296963; BAR=int(3.788*R); H=N-K; x=int(.03*R); r=np.sin(np.linspace(0,np.pi/2,2*x))[:,None]; song=np.zeros((N,2)); song[H:]=q[:K]; h=q[BAR-H:BAR+x].copy(); h[-2*x:]*=r[::-1]; h[:int(.02*R)]*=np.linspace(0,1,int(.02*R))[:,None]; song[:H+x]+=h
y=np.tanh(y*1.25)[:,None]+song*mus[:,None]; y=np.where(np.abs(y)>.75,np.sign(y)*(.75+.2*np.tanh((np.abs(y)-.75)/.2)),y)
z=wave.open(sys.argv[3],'wb'); z.setnchannels(2); z.setsampwidth(2); z.setframerate(R); z.writeframes((y*32767).astype(np.int16).tobytes()); print(N/R,'peak',np.abs(y).max())
