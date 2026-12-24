# usage: sfx.py out.wav radio_raw.mp3
# opening sound, all synthesised here (no film audio, no music): fall, impact, debris, frozen-pod hum + heartbeat, reactor power-up, hatch, step
import numpy as np, sys, wave
R=48000; N=int(R*6.9); t=np.arange(N)/R; o=np.zeros(N); rng=np.random.default_rng(7)
def lp(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/R); return np.fft.irfft(X/(1+(f/fc)**4),len(x))
def bp(x,a,b): return lp(x,b)-lp(x,a)
def add(at,x,g):
    i=int(at*R); n=min(len(x),N-i); o[i:i+n]+=g*x[:n]
nz=lambda d: rng.standard_normal(int(d*R)); T=lambda d: np.arange(int(d*R))/R
d=2.6; x=T(d); k=x/d; add(0,bp(nz(d),150,2600)*(0.25+0.75*k**2),0.34)                                   # roar
f=1500*np.exp(-1.1*k)-300*k; add(0,np.sin(2*np.pi*np.cumsum(f)/R)*(0.3+0.7*k)*(1-0*k)*(k<0.985),0.07)      # falling whistle
x=T(1.9); add(2.6,np.sin(2*np.pi*np.cumsum(38+75*np.exp(-x*9))/R)*np.exp(-x*2.6),1.0); add(2.6,lp(nz(1.9),900)*np.exp(-x*4.2),1.5); add(2.6,bp(nz(1.9),1500,7000)*np.exp(-x*16),0.6)
for q in range(16): h=T(0.12); add(2.95+rng.random()*0.75,bp(nz(0.12),500+900*rng.random(),4200)*np.exp(-h*38),0.28)   # debris
x=T(1.6); add(3.72,(np.sin(2*np.pi*58*x)+0.5*np.sin(2*np.pi*116.6*x))*np.minimum(1,x*8)*np.minimum(1,(1.6-x)*8),0.10)
for b in (3.85,4.05,4.25): h=T(0.2); add(b,np.sin(2*np.pi*(62-60*h)*h)*np.exp(-h*22),0.8)
x=T(0.95); fr=170*2**(x/0.95*2.6); ph=2*np.pi*np.cumsum(fr)/R; add(4.4,(np.sin(ph)+0.45*np.sin(2*ph)+0.25*np.sin(3*ph))*(x/0.95)**1.2*np.minimum(1,(0.95-x)*25),0.26)
x=T(0.3); add(4.45,np.sin(2*np.pi*1320*x)*np.exp(-x*18),0.22)
x=T(1.5); add(5.15,np.sin(2*np.pi*np.cumsum(46+90*np.exp(-x*12))/R)*np.exp(-x*4),0.95); add(5.15,bp(nz(1.5),900,9000)*np.exp(-x*2.7),0.42); add(5.15,lp(nz(1.5),1400)*np.exp(-x*9),0.9)
for b in (5.47,5.83): h=T(0.35); add(b,np.sin(2*np.pi*(80-90*h)*h)*np.exp(-h*16)+0.5*sum(np.sin(2*np.pi*v*h) for v in (523,811,1370))/3*np.exp(-h*22),0.7)
import os,subprocess   # radio call: trim, shorten the pause, 6% faster, telephone band + static; the crash cuts it
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[2],'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32)
v=np.concatenate([v[int(.19*R):int(1.04*R)],v[int(1.24*R):int(3.13*R)]]); v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(R),'-ac','1','-i','-','-af','atempo=1.06','-f','f32le','-'],input=v.astype('<f4').tobytes(),capture_output=True).stdout,np.float32)
print('radio ends',0.03+len(v)/R); v=np.tanh(bp(v/np.abs(v).max(),380,3000)*4)*0.62; n=int(2.6*R)-int(.03*R); add(0.03,v[:n],0.95); st=bp(nz(2.6),700,3800); add(0,st*(0.55+0.45*np.sign(np.sin(2*np.pi*7*T(2.6)))),0.035); h=T(0.07); add(2.55,nz(0.07),0.16)
for b in (4.5,4.95): h=T(0.22); add(b-0.7,np.sin(2*np.pi*(880-500*h)*h)*np.exp(-h*5),0.05)   # cockpit alarm, quiet
o=np.tanh(o*1.05); o*=10**(-1.5/20)/np.abs(o).max(); o[-2400:]*=np.linspace(1,0,2400)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((o*32767).astype('<i2').tobytes()); w.close()
