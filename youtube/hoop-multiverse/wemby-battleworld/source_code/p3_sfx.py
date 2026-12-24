"""Part 3 DRAFT sound: free voice + our own synthesised effects (functions from sfx2.py), no music. usage: p3_sfx.py <nar.wav> <out.wav>"""
import sys, os, wave, numpy as np
H=os.path.dirname(os.path.abspath(__file__)); src=open(os.path.join(H,'sfx2.py')).read()
src=src[:src.index('# Victor / the worlds')]; a=src.index('WA='); b=src.index('\n',a); src=src[:a]+'real=lambda t: t'+src[b:]; src=src.replace('END=real(54.9)','END=51.2'); __file__=os.path.join(H,'sfx2.py'); exec(src)
whoosh(.5,.5,.7); boom(1.0,1.2); zap(1.0,.3); boom(1.98,1.0); whoosh(3.2,.3,.5); tone(3.2,1.3,(220,331,442),.05)
boom(4.62,.6); crowd(4.65,1.9,.2); whoosh(7.6,.7,.4); swish(8.1,.4); [tick(6.95+k*.08,.1,700+45*k) for k in range(20)]; boom(8.72,.9); boom(9.68,.6); tone(9.68,1.2,(55,65),.14)
whoosh(12.8,.4,.8); swish(13.9,.45); crowd(13.9,.9,.4); boom(13.4,.6); whoosh(14.6,.3,.5); boom(16.24,.9); boom(16.99,1.0); crowd(16.2,1.5,.25)
boom(17.76,.8,60,1.4); tone(17.76,2.0,(41,61.5,82),.2); [zap(17.9+k*.5,.18,.3) for k in range(4)]; riser(19.9,.58,.45); boom(20.5,1.4); [clang(20.5+k*.045,.14,1100+230*(k%5),.6) for k in range(12)]; x=T(.9); add(20.5,fl(nz(.9),2500,10000)*np.exp(-x*5),.5); boom(20.98,.9)
[add(21.65+k*.07,np.sin(2*np.pi*f*T(1.0))*np.exp(-T(1.0)*3.2),.1) for k,f in enumerate((523,659,784,1047))]; riser(22.2,.6,.35); boom(22.82,1.4,70,1.4); zap(22.82,.7,.6); zap(23.2,.4,.4)
tone(23.82,2.4,(41,58,82),.22); boom(23.82,.8); boom(25.2,.9); boom(25.4,1.0); zap(25.25,.4,.5)
for t,h in ((26.45,.55),(27.54,.52),(28.6,.52)): whoosh(t+.15,.3,.6); boom(t+h,1.25); zap(t+h,.25)
[tick(29.9+k*.5,.3,1200) for k in range(4)]; boom(30.97,.7); whoosh(31.8,.3,.4); clang(33.16,.5,300,1.0); boom(33.16,.8); x=T(.8); add(33.2,np.sin(2*np.pi*1900*x)*np.exp(-x*3),.1)
riser(33.7,.55,.4); boom(34.24,1.0); tone(34.3,1.3,(110,165,220),.12); [bounce(35.8+k*.32,.4) for k in range(5)]; whoosh(37.5,.5,.8); boom(37.43,.7)
tone(38.71,1.2,(52,78),.2); [bounce(38.8+k*.45,.3) for k in range(2)]; whoosh(40.15,.5,1.0,200,4200); boom(40.45,.5); whoosh(41.6,.5,.4); riser(41.9,1.2,.3); swish(43.2,.9); boom(43.2,1.4,80,1.4); crowd(43.2,2.0,.5); [boom(43.3+k*.14,.35,120,.3) for k in range(5)]
boom(45.7,1.1); boom(46.3,1.2); [bounce(47.2+k*.42,.45) for k in range(5)]; whoosh(49.05,.4,.4); tone(49.05,2.0,(41,61.5),.2); boom(50.05,1.0,60,1.2); zap(50.05,.25)
w=wave.open(sys.argv[1]); v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.; i=int(.12*R); y=o/np.abs(o).max()*.34; n=min(len(v),N-i); y[i:i+n]+=v[:n]*1.0; y=np.tanh(y*1.15)
z=wave.open(sys.argv[2],'wb'); z.setnchannels(1); z.setsampwidth(2); z.setframerate(R); z.writeframes((np.clip(y,-1,1)*30000).astype(np.int16).tobytes()); print('ok',len(y)/R)
