import numpy as np,wave,subprocess as sp,glob
R=48000
def rd(f): w=wave.open(f); return np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float32).mean(1)/32768
def dec(f): return np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32)
def on(x,h=480):
    n=2048; F=np.lib.stride_tricks.sliding_window_view(np.pad(x,(n//2,n//2)),n)[::h]; out=[]
    for i in range(0,len(F),2000): out.append(np.log1p(200*np.abs(np.fft.rfft(F[i:i+2000]*np.hanning(n)))[:,2:400]))
    M=np.concatenate(out); d=np.maximum(np.diff(M,axis=0,prepend=M[:1]),0).sum(1); return d-np.convolve(d,np.ones(80)/80,'same')
def tempo(o,lo=80,hi=104):
    best=(0,)
    t=np.arange(len(o))*.01
    for b in np.arange(lo,hi,.05):
        z=sum(abs((o*np.exp(-2j*np.pi*t*b/60*m)).sum())*w for m,w in((1,1),(2,.7),(4,.5)))
        if z>best[0]: best=(z,b)
    return best[1]
if __name__=='__main__':
    a,b=rd('full/a1.wav'),rd('full/a0.wav'); r=np.zeros(len(a),np.float32)
    for s in range(60,113): x,y=a[s*R:(s+1)*R],b[s*R:(s+1)*R]; r[s*R:(s+1)*R]=x-(x@y)/(y@y+1e-9)*y
    np.save('full/res.npy',r); q=r[60*R:113*R]; e=[10*np.log10((q[i:i+4800]**2).mean()+1e-9) for i in range(0,5*R,4800)]; print('start',' '.join('%.0f'%v for v in e)); o=on(r[61*R:112*R]); print('song bpm',tempo(o))
    for f in sorted(glob.glob('rock/*.mp3')):
        x=dec(f); o=on(x); l=[10*np.log10((x[i*R*4:(i+1)*R*4]**2).mean()+1e-9) for i in range(len(x)//R//4)]; S=np.abs(np.fft.rfft(x[30*R:60*R])); fr=np.fft.rfftfreq(30*R,1/R); print(f,len(x)//R,'bpm %.2f'%tempo(o),'centroid %.0f'%((S*fr).sum()/S.sum()),'lvl/4s',' '.join('%.0f'%v for v in l))
