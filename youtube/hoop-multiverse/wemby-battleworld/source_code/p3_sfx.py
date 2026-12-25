"""Part 3 DRAFT sound: free voice + our own synthesised effects (functions from sfx2.py), no music. usage: p3_sfx.py <nar.wav> <out.wav>"""
import sys, os, wave, numpy as np
H=os.path.dirname(os.path.abspath(__file__)); src=open(os.path.join(H,'sfx2.py')).read()
src=src[:src.index('# Victor / the worlds')]; a=src.index('WA='); b=src.index('\n',a); src=src[:a]+'real=lambda t: t'+src[b:]; src=src.replace('END=real(54.9)','END=73.9'); __file__=os.path.join(H,'sfx2.py'); exec(src)
import json, re
P=json.load(open(os.path.join(H,'p3_words.json')))
def W(l,x,n=0): return [w['s'] for w in P if w['l']==l and re.match(x,w['w'],re.I)][n]
def L(l): return next(w['s'] for w in P if w['l']==l)
def hit(t,k=1.0): boom(t,k); zap(t,.22)
def glass(t,k=.5): clang(t,.3,1300,.4); x=T(.7); add(t,fl(nz(.7),2500,10000)*np.exp(-x*6),k)
# he loses on purpose, the rule, the vault
whoosh(.25,.45,.7); hit(.7,1.2); boom(W(0,'purpose'),.8); whoosh(L(1),.2,.6); boom(L(1)+.2,1.3); tone(L(1)+.2,1.2,(41,61),.18); whoosh(W(1,'you'),.9,.9,120,900)
boom(L(2)+.1,1.0,60,1.4); tone(L(2),2.9,(55,82,110),.14); zap(L(2)+.35,.3,.5); whoosh(W(2,'with'),.4,.5)
boom(L(3)+.42,1.3,55,1.2); riser(L(4)-.25,.5,.4); hit(L(4)+.3,1.4); glass(L(4)+.3,.6); hit(W(4,'breaks')+.12,1.2); glass(W(4,'breaks')+.12,.5)
for x in ('kd','tatum','spida'): boom(W(4,x),1.1); glass(W(4,x),.35)
# Shai, the sorcerers, one last game
[add(L(5)+k*.07,np.sin(2*np.pi*f*T(1.2))*np.exp(-T(1.2)*3),.1) for k,f in enumerate((523,659,784,1047))]; boom(W(5,'king'),.8); riser(W(5,'valhalla')-.5,.48,.4); boom(W(5,'valhalla'),1.4,70,1.4); zap(W(5,'valhalla'),.7,.6); zap(W(5,'valhalla')+.4,.4,.4)
tone(L(6),3.2,(41,58,82),.2); boom(W(6,'smiles'),.7); boom(W(6,'his'),1.0); boom(W(6,'sorc'),1.0); zap(W(6,'sorc'),.4,.5)
boom(L(7)+.45,1.2); crowd(L(7),1.6,.3); whoosh(W(7,'for'),.4,.5)
# the disaster
tone(L(8),1.1,(52,78),.18); boom(W(8,'disaster'),1.0); [bounce(W(8,'shai')+k*.4,.45) for k in range(3)]
for n in range(3): t=W(8,'blocked',n); whoosh(t-.4,.34,.6); hit(t,1.3)
boom(L(9)+.4,1.0,60,1.2); tone(L(9),1.0,(52,55),.16)
t=W(9,'timeout'); x=T(.5); add(t,(np.sin(2*np.pi*2900*x)+np.sin(2*np.pi*3100*x))*np.exp(-x*5),.12); boom(t,.6)
# Paris
whoosh(L(11)-.15,.3,.6); boom(L(11),1.0); crowd(L(11),4.2,.2); [bounce(L(11)+k*.3,.35) for k in range(2)]; whoosh(W(11,'victor')+.6,.8,.4); swish(W(11,'victor')+1.5,.5); boom(W(11,'twenty'),.9); boom(W(11,'and'),1.0); tone(W(11,'and'),1.0,(55,65),.14)
[bounce(L(12)+k*.45,.35) for k in range(4)]; whoosh(W(12,'passed'),.4,.8); swish(W(12,'passed')+1.05,.5); crowd(W(12,'passed')+1.0,1.2,.4); boom(W(12,'ten'),.8)
# the comeback
boom(L(13),1.1); crowd(L(13),6.0,.25); whoosh(W(13,'tatum')-.42,.36,.9); boom(W(13,'tatum')-.05,.5); whoosh(W(13,'spida')-.42,.36,.9); boom(W(13,'spida')-.05,.5)
for n in range(3): t=W(13,'down',n)+.36; boom(t,1.0+.15*n); swish(t,.6); crowd(t,.6,.35)
# captured, Luka, Steph
[tick(L(14)+k*.4,.35,1200) for k in range(3)]; t=W(14,'capture'); whoosh(t-.2,.9,1.0,120,900)
for k in range(4): zap(t+.3+k*.12,.35,.4)
boom(t+.3,1.3,60,1.3); tone(W(14,'only'),1.4,(110,165),.08)
t=W(15,'mic'); clang(t,.5,300,1.0); boom(t,.8); x=T(.8); add(t+.05,np.sin(2*np.pi*1900*x)*np.exp(-x*3),.1); riser(L(15)+1.45-.5,.45,.35); boom(W(15,'luka'),1.0); boom(W(15,'remember'),1.1)
[bounce(L(16)+k*.34,.4) for k in range(5)]; whoosh(W(16,'jumps')-.35,.6,.8); boom(W(16,'jumps'),.9)
tone(L(17),1.3,(52,78),.2); whoosh(W(17,'passes')-.1,.6,1.0,200,4200)
t=L(18)-.08; boom(t+.05,.6); whoosh(t+.5,.5,.4); riser(t+.95,1.2,.3); swish(t+2.24,.9); boom(t+2.24,1.4,80,1.4); crowd(t+2.24,2.6,.5); [boom(L(19)+.1+k*.12,.45,120,.3) for k in range(6)]
boom(W(19,'second'),1.1); boom(W(19,'again'),1.2); [bounce(L(20)+.1+k*.42,.45) for k in range(4)]; whoosh(L(21)-.1,.4,.4); tone(L(21),2.0,(41,61.5),.2); boom(L(21)+1.0,1.0,60,1.2)
w=wave.open(sys.argv[1]); v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.; i=int(.12*R); y=o/np.abs(o).max()*.34; n=min(len(v),N-i); y[i:i+n]+=v[:n]*1.0; y=np.tanh(y*1.15)
z=wave.open(sys.argv[2],'wb'); z.setnchannels(1); z.setsampwidth(2); z.setframerate(R); z.writeframes((np.clip(y,-1,1)*30000).astype(np.int16).tobytes()); print('ok',len(y)/R)
