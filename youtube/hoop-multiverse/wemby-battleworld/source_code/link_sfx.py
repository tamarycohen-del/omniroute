"""Sound of the linking scene (link.js, 8.6 s): our own synthesised bed and effects + two free-voice lines. usage: link_sfx.py <steph.wav> <lebron.wav> <out.wav>"""
import sys,os,wave,numpy as np,subprocess as sp
H=os.path.dirname(os.path.abspath(__file__)); src=open(os.path.join(H,'sfx2.py')).read(); src=src[:src.index('# Victor / the worlds')]; a=src.index('WA='); b=src.index('\n',a); src=src[:a]+'real=lambda t: t'+src[b:]; src=src.replace('END=real(54.9)','END=8.6')
__file__=os.path.join(H,'sfx2.py'); exec(src)
# bed: a low minor pulse that climbs towards the fight, so it is never empty
for k in range(17):
    t=.0+k*.5; x=T(.46); f=(55,55,55,55,65.4,65.4,58.3,58.3,49,49,55,55,65.4,65.4,73.4,73.4,82.4)[k]; gg=.55+.03*k
    for q in range(2): y=T(.22); add(t+q*.25,(np.sin(2*np.pi*f*y)+.6*np.sin(4*np.pi*f*y)+.35*np.sin(8*np.pi*f*y)+.2*np.sin(12*np.pi*f*y))*np.exp(-y*11),gg)
tone(0,4.9,(55,82.4,130.8),.5); tone(4.7,3.9,(65.4,98,155.6,196),.55)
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
y=np.tanh(o*.5)*.62; env=np.ones(N)
for p,at in ((sys.argv[1],1.95),(sys.argv[2],4.0)):
    i,e=voice(p,at); n=min(len(e),N-i); r=int(.08*R); d=np.ones(N); d[i:i+len(e)-R//2]=.36; d=np.convolve(d,np.ones(r)/r,'same'); d[:r]=1; d[-r:]=1; y*=d; y[i:i+n]+=e[:n]
y=np.tanh(y*1.35); z=wave.open(sys.argv[3],'wb'); z.setnchannels(1); z.setsampwidth(2); z.setframerate(R); z.writeframes((np.clip(y,-1,1)*30000).astype(np.int16).tobytes()); print(len(y)/R,'peak',np.abs(y).max())
