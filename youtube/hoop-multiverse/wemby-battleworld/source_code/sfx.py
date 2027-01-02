# usage: sfx.py out.wav
# opening sound, all synthesised here (no film audio, no music), timed to CUE in open.js
import numpy as np, sys, wave
R=48000; N=int(R*8.4); o=np.zeros(N); rng=np.random.default_rng(7)
def lp(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/R); return np.fft.irfft(X/(1+(f/fc)**4),len(x))
def bp(x,a,b): return lp(x,b)-lp(x,a)
def add(at,x,g):
    i=int(at*R); n=min(len(x),N-i); o[i:i+n]+=g*x[:n]
nz=lambda d: rng.standard_normal(int(d*R)); T=lambda d: np.arange(int(d*R))/R
# space: a low bed that swells; the streak
d=1.12; x=T(d); k=x/d; add(0,np.sin(2*np.pi*46*x)*0.5*(0.4+0.6*k)+lp(nz(d),160)*0.5,0.3); add(0,bp(nz(d),500,2600)*k**1.6,0.2)
# the ship tears over the plain, hits at 1.62, skids
d=0.54; x=T(d); k=x/d; add(1.08,bp(nz(d),150,3000)*(0.3+0.7*k**2),0.6); add(1.08,np.sin(2*np.pi*np.cumsum(900*np.exp(-0.9*k))/R)*k,0.07)
x=T(1.9); add(1.62,np.sin(2*np.pi*np.cumsum(34+85*np.exp(-x*9))/R)*np.exp(-x*2.4),1.15); add(1.62,lp(nz(1.9),900)*np.exp(-x*3.4),1.7); add(1.62,bp(nz(1.9),1500,7000)*np.exp(-x*15),0.6)
x=T(1.0); add(1.75,bp(nz(1.0),200,1500)*np.exp(-x*2.6)*(0.7+0.3*np.sin(2*np.pi*17*x)),0.5)
for q in range(18): h=T(0.12); add(1.85+rng.random()*0.9,bp(nz(0.12),500+900*rng.random(),4200)*np.exp(-h*38),0.22)
# after the hit it goes almost quiet: wind, small fire (this is where the owner's music is heard)
x=T(3.2); add(2.9,bp(nz(3.2),180,900)*(0.6+0.4*np.sin(2*np.pi*0.7*x))*np.minimum(1,x*3)*np.minimum(1,(3.2-x)*2),0.09)
for q in range(22): h=T(0.03); add(3.0+rng.random()*2.3,bp(nz(0.03),1800,7000)*np.exp(-h*160),0.07+0.1*rng.random())
x=T(0.8); add(3.75,np.sin(2*np.pi*np.cumsum(48+30*np.exp(-x*12))/R)*np.exp(-x*5),0.5)               # the name
x=T(0.7); add(4.6,(np.sin(2*np.pi*np.cumsum(190+45*np.sin(2*np.pi*2.1*x)+14*np.sin(2*np.pi*31*x))/R)*bp(nz(0.7),20,900))*np.sin(np.pi*x/0.7),0.22)   # hot metal
x=T(2.3); add(5.25,(np.sin(2*np.pi*58*x)+0.5*np.sin(2*np.pi*116.6*x))*np.minimum(1,x*4),0.07)
for b in (5.45,6.1): 
    for z,g in ((0,.6),(.19,.42)): h=T(0.2); add(b+z,np.sin(2*np.pi*(62-60*h)*h)*np.exp(-h*22),g)
x=T(0.3); add(6.45,bp(nz(0.3),300,3000)*(x/0.3)**2.2,0.17)                                             # breath in, eyes open 6.75
o[int(7.5*R):int(7.6*R)]*=np.linspace(1,0,int(7.6*R)-int(7.5*R)); o[int(7.6*R):]=0
x=T(0.8); add(7.6,np.sin(2*np.pi*np.cumsum(42+70*np.exp(-x*11))/R)*np.exp(-x*3.6),0.9)                 # cut to black: the first guitar hit of the owner's song goes here
o=np.tanh(o*1.05); o*=10**(-1.5/20)/np.abs(o).max(); o[-2400:]*=np.linspace(1,0,2400)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((o*32767).astype('<i2').tobytes()); w.close()
