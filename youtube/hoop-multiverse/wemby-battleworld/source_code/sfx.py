# usage: sfx.py out.wav
# opening sound, all synthesised here (no film audio, no music). Same order as the film's last scene:
# fall 0 - crash 1.4 - smoke clears off the name 2.35 - window 3.45 - near silence - eyes open 4.9 (the owner's song starts here) - cut 6.15
import numpy as np, sys, wave
R=48000; N=int(R*6.4); o=np.zeros(N); rng=np.random.default_rng(7)
def lp(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/R); return np.fft.irfft(X/(1+(f/fc)**4),len(x))
def bp(x,a,b): return lp(x,b)-lp(x,a)
def add(at,x,g):
    i=int(at*R); n=min(len(x),N-i); o[i:i+n]+=g*x[:n]
nz=lambda d: rng.standard_normal(int(d*R)); T=lambda d: np.arange(int(d*R))/R
d=1.4; x=T(d); k=x/d; add(0,bp(nz(d),120,2600)*(0.35+0.65*k**2),0.4); add(0,np.sin(2*np.pi*np.cumsum(1300*np.exp(-1.2*k)-250*k)/R)*(0.3+0.7*k),0.06)       # roar + whistle
x=T(2.0); add(1.4,np.sin(2*np.pi*np.cumsum(36+80*np.exp(-x*9))/R)*np.exp(-x*2.4),1.1); add(1.4,lp(nz(2.0),900)*np.exp(-x*3.6),1.6); add(1.4,bp(nz(2.0),1500,7000)*np.exp(-x*15),0.6)   # crash
for q in range(18): h=T(0.12); add(1.7+rng.random()*0.8,bp(nz(0.12),500+900*rng.random(),4200)*np.exp(-h*38),0.26)   # stones
x=T(0.7); add(2.25,bp(nz(0.7),200,1800)*np.sin(np.pi*x/0.7)**2,0.42); x=T(0.5); add(2.37,np.sin(2*np.pi*np.cumsum(50+40*np.exp(-x*14))/R)*np.exp(-x*7),0.75)      # smoke sweeps off the name
x=T(0.75); add(2.75,(np.sin(2*np.pi*np.cumsum(190+45*np.sin(2*np.pi*2.1*x)+14*np.sin(2*np.pi*31*x))/R)*bp(nz(0.75),20,900))*np.sin(np.pi*x/0.75),0.3)   # hot metal creaks
for f,g in ((410,.1),(1130,.05),(2210,.03)): x=T(0.35); add(3.45,np.sin(2*np.pi*f*x)*np.exp(-x*17),g*2)                                               # knock on the hull
x=T(1.3); add(3.5,bp(nz(1.3),500,2400)*np.sin(np.pi*x/1.3)*0.7,0.1); add(3.5,(np.sin(2*np.pi*58*x)+0.5*np.sin(2*np.pi*116.6*x))*np.sin(np.pi*x/1.3),0.1)   # glass clears, ship hum
for b in (3.62,4.27):
    for z,g in ((0,.85),(.19,.6)): h=T(0.2); add(b+z,np.sin(2*np.pi*(62-60*h)*h)*np.exp(-h*22),g)     # heart
x=T(0.36); add(4.5,bp(nz(0.36),300,3000)*(x/0.36)**2.5,0.2)                                           # breath in, then a gap
x=T(1.2); add(4.9,np.sin(2*np.pi*np.cumsum(44+70*np.exp(-x*11))/R)*np.exp(-x*3.2),0.95); add(4.9,bp(nz(1.2),900,5000)*np.exp(-x*20),0.3)   # eyes open
o[int(6.15*R):]*=np.exp(-np.arange(N-int(6.15*R))/R*60); o=np.tanh(o*1.05); o*=10**(-1.5/20)/np.abs(o).max(); o[-2400:]*=np.linspace(1,0,2400)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((o*32767).astype('<i2').tobytes()); w.close()
