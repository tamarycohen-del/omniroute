"""Sound for the four part-3 openings: our own effects + the normal part-3 mix moved to where the narration starts. usage: open_sfx.py <mix.wav> <lebron_line.wav> <outdir>"""
import sys,os
H=os.path.dirname(os.path.abspath(__file__)); hd=open(os.path.join(H,'p3_sfx.py')).read(); hd=hd[:hd.index('# he loses on purpose')]; F=os.path.join(H,'p3_sfx.py')
def rd48(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
    if w.getnchannels()==2: a=a.reshape(-1,2).mean(1)
    return a if w.getframerate()==R else np.interp(np.arange(int(len(a)*R/w.getframerate()))/R,np.arange(len(a))/w.getframerate(),a)
NS={1:2.3,2:2.0,3:2.5,4:3.3}
for k in NS:
    __file__=F; exec(hd); _w=whoosh; whoosh=lambda t,d=.34,g=.5,lo=300,hi=5200: _w(max(t,d*.55+.01),d,g,lo,hi)
    if k==1:
        whoosh(.3,.6,1.2,150,3500); riser(0.02,.46,.4); hit(.5,1.9); boom(.5,2.2,45,2.0); clang(.5,.6,520,1.0); zap(.5,.8,.7); tone(.62,.7,(41,62),.16)
        boom(1.3,1.0,60,1.0); tone(1.3,.5,(98,104),.12); zap(1.8,.5,.3); riser(1.75,.36,.5); hit(2.13,1.8); whoosh(2.2,.35,1.2,300,5200); boom(2.13,1.6,60,1.2)
    if k==2:
        tone(0.02,1.3,(41,55,58),.22); whoosh(.35,.7,1.1,80,900); riser(.3,.52,.5); zap(.55,.5,.4); hit(.85,1.6); boom(.85,1.8,48,1.8); tone(1.35,1.5,(82,110,165),.16); boom(1.35,1.0,55,1.3); zap(1.4,.3,.5)
    if k==3:
        whoosh(.28,.5,1.2,150,3000); riser(.02,.38,.4); hit(.42,2.0); boom(.42,2.2,45,2.0); clang(.42,1.1,310,1.6); clang(.5,.5,780,1.0); [clang(.85+n*.13,.25,900+260*n,.5) for n in range(4)]
        tone(1.14,1.3,(41,58,61),.24); boom(1.14,1.2,55,1.4); [clang(1.6+n*.1,.16,1200+300*n,.4) for n in range(3)]; boom(1.6,.7); riser(2.0,.5,.35)
    if k==4:
        tone(.02,2.1,(55,82,110),.18); boom(.22,1.6,55,1.6); zap(.22,.5,.5); boom(.95,1.2); [(boom(1.05+n*.09,.45,90,.4),zap(1.05+n*.09,.15,.2)) for n in range(7)]; riser(1.4,.72,.6); hit(2.15,2.0); boom(2.15,2.2,45,2.2); [glass(2.15+n*.07,.8) for n in range(4)]; [boom(2.35+n*.12,.6,80,.3) for n in range(8)]; crowd(2.2,1.2,.4)
    n=int((NS[k]+5.4)*R); y=o/max(1e-6,np.abs(o).max())*.5; y=np.pad(y,(0,max(0,n-len(y))))[:n].copy(); m=rd48(sys.argv[1]); a=int(NS[k]*R); y[a:]+=m[:n-a]
    if k==4: v=rd48(sys.argv[2]); p1=v[:int(.45*R)]; p2=v[int(1.41*R):int(2.5*R)]; [y.__setitem__(slice(int(t0*R),int(t0*R)+len(p)),y[int(t0*R):int(t0*R)+len(p)]+p*1.2) for t0,p in ((.5,p1),(1.0,p2))]
    y=np.tanh(y*1.1); y[-int(.25*R):]*=np.linspace(1,0,int(.25*R)); z=wave.open(os.path.join(sys.argv[3],f'open{k}.wav'),'wb'); z.setnchannels(1); z.setsampwidth(2); z.setframerate(R); z.writeframes((np.clip(y,-1,1)*30000).astype(np.int16).tobytes()); print(k,len(y)/R)
