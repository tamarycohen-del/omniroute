"""Part 3 DRAFT sound: free voice + our own synthesised effects (functions from sfx2.py), no music. usage: p3_sfx.py <nar.wav> <out.wav>"""
import json, sys, os, wave, numpy as np
H=os.path.dirname(os.path.abspath(__file__)); src=open(os.path.join(H,'sfx2.py')).read()
src=src[:src.index('# Victor / the worlds')]; a=src.index('WA='); b=src.index('\n',a); src=src[:a]+'real=lambda t: t'+src[b:]; src=src.replace('END=real(54.9)','END=%.2f'%(json.load(open(os.path.join(H,'p3_words.json')))[-1]['e']+.72)); __file__=os.path.join(H,'sfx2.py'); exec(src)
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
# Shai the Rune King, the sorcerers, one last game
[add(L(5)+k*.07,np.sin(2*np.pi*f*T(1.2))*np.exp(-T(1.2)*3),.1) for k,f in enumerate((523,659,784,1047))]; t=W(5,'as'); riser(t-.5,.48,.4); boom(t,1.5,70,1.6); zap(t,.8,.7); zap(t+.45,.4,.4); tone(t,1.3,(110,165,220),.14)
tone(L(6),3.2,(41,58,82),.2); boom(W(6,'smiles'),.7); boom(W(6,'his'),1.0); boom(W(6,'sorc'),1.0); zap(W(6,'sorc'),.4,.5)
boom(L(7)+.45,1.2); t=W(7,'on$'); boom(t,.8); [(lambda x,f: add(t+n*.13,(np.sin(2*np.pi*f*x)+.5*np.sin(2*np.pi*f*2.76*x))*np.exp(-x*7),.07))(T(.6),f) for n,f in enumerate((1568,2093,1568,2093,1760,2349))]; crowd(L(7),1.6,.3); whoosh(W(7,'for'),.4,.5)
# the disaster
tone(L(8),1.1,(52,78),.18); boom(W(8,'disaster'),1.0); [bounce(W(8,'shai')+k*.4,.45) for k in range(3)]
for n in range(3): t=W(8,'blocked',n); whoosh(t-.4,.34,.6); hit(t,1.3)
boom(L(9)+.4,1.0,60,1.2); tone(L(9),1.0,(52,55),.16)
t=W(9,'timeout'); x=T(.5); add(t,(np.sin(2*np.pi*2900*x)+np.sin(2*np.pi*3100*x))*np.exp(-x*5),.12); boom(t,.6)
# Paris
whoosh(L(11)-.15,.3,.6); boom(L(11),1.0); crowd(L(11),4.2,.2); [bounce(L(11)+k*.3,.35) for k in range(2)]; whoosh(W(11,'victor')+.6,.8,.4); swish(W(11,'victor')+1.5,.5); boom(W(11,'twenty'),.9); boom(W(11,'and'),1.0); tone(W(11,'and'),1.0,(55,65),.14)
[bounce(L(12)+k*.45,.35) for k in range(4)]; whoosh(W(12,'passed'),.4,.8); swish(W(12,'passed')+1.05,.5); crowd(W(12,'passed')+1.0,1.2,.4); boom(W(12,'ten'),.8)
# everyone gets a moment
boom(L(13),1.1); crowd(L(13),6.6,.25); a=W(13,'and'); d=(W(13,'shai')-a)/4; whoosh(a,.3,.7,400,3000)
for n in range(1,3): boom(a+n*d+.26,.9); swish(a+n*d+.26,.5)
clang(a+3*d+.12,.4,1900,.9); boom(a+3*d+.12,.8)
for w in ('shai','spida','kd'): t=W(13,w)+.26; boom(t,1.2); swish(t,.6)
zap(W(13,'shai')+.2,.5,.6); t=W(13,'caitlin'); whoosh(t+.1,.35,.8,300,2600); swish(t+.45,.8); t=W(13,'a.ja')+.28; hit(t,1.3); boom(W(13,'down'),.9)
# the sorcerers guard, Brunson, the pass that brings Luka back, Steph
[tick(L(14)+n*.4,.35,1200) for n in range(3)]; t=W(14,'guard'); [(whoosh(t-.2+n*.08,.25,.6),zap(t+n*.08,.2,.25)) for n in range(4)]; boom(t+.1,1.1); tone(W(14,'nobody'),1.0,(55,58),.18)
riser(L(15)+.1,.9,.25); tone(L(15),1.6,(41,61),.18); m=W(15,'the'); boom(m,1.0); crowd(m,1.9,.45); boom((m+L(16))/2+.1,1.0)
t=W(16,'brunson'); boom(L(16),.9); boom(t,1.4,65,1.3); x=T(.7); add(t,(np.sign(np.sin(2*np.pi*140*x))*.5+np.sin(2*np.pi*70*x))*np.exp(-x*3),.22); zap(t,.6,.6)
[bounce(L(17)+n*.34,.45) for n in range(3)]; t=W(17,'finds'); whoosh(t+.1,L(18)-t,1.0,200,2600); hit(L(18)+.16,1.2); tone(L(18)+.16,1.4,(262,330,392),.1); clang(L(18)+.6,.4,300,.7)
t=W(18,'and'); boom(t,.8); crowd(t,.6,.4); boom(W(18,'remember'),1.3)
[bounce(L(19)+k*.34,.4) for k in range(5)]; whoosh(W(19,'jumps')-.35,.6,.8); boom(W(19,'jumps'),.9)
tone(L(20),1.3,(52,78),.2); whoosh(W(20,'passes')-.1,.6,1.0,200,4200)
t=L(21)-.08; boom(t+.05,.6); whoosh(t+.5,.5,.4); riser(t+.95,1.2,.3); swish(t+2.24,.9); boom(t+2.24,1.4,80,1.4); crowd(t+2.24,2.6,.5);
boom(W(22,'second'),1.1); boom(W(22,'again'),1.2); tone(L(23),1.9,(41,55),.18); boom(W(23,'gone'),1.0,55,1.2); whoosh(W(23,'pass')-.05,.7,1.0,200,3000)
hit(L(24)+.42,1.0); t=W(24,'bronny'); boom(t,1.5,70,1.5); crowd(t,3.6,.5); boom(W(25,'son'),.9); riser(L(26),W(26,'every')-L(26),.5); t=W(26,'every'); boom(t,1.5,60,1.6); [boom(t+.1+k*.12,.45,120,.3) for k in range(6)]; crowd(t,2.0,.5)
[bounce(L(27)+.1+k*.42,.45) for k in range(4)]; whoosh(L(28)-.1,.4,.4); tone(L(28),2.0,(41,61.5),.2); boom(L(28)+1.0,1.0,60,1.2)
w=wave.open(sys.argv[1]); v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.; i=int(.12*R); y=o/np.abs(o).max()*.34; n=min(len(v),N-i); y[i:i+n]+=v[:n]*1.0; y=np.tanh(y*1.15)
z=wave.open(sys.argv[2],'wb'); z.setnchannels(1); z.setsampwidth(2); z.setframerate(R); z.writeframes((np.clip(y,-1,1)*30000).astype(np.int16).tobytes()); print('ok',len(y)/R)
