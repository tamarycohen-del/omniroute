# Original score for film 2 (stuck.js), same synthesised instruments as score8.py. usage: python3 score_stuck.py out.wav
# Idea: when the ball sticks, the music sticks too (one note stutters). The seven voters climb the scale, the eighth note is the viewer's tap.
import os; H=os.path.dirname(os.path.abspath(__file__)); src=open(H+'/score8.py').read()
exec(src[:src.index('# D major')].replace('DUR=32.4','DUR=29.4')); TAIL=src[src.index('t=tt(3.2); ir'):].replace('range(0,32,2)','range(0,29,2)')
def stick(t0,t1,m=74):   # a stuck record: the same sliver of sound, over and over, dying away
    k=0; t=t0
    while t<t1: y=piano(m,.11,1)+.5*bell(m+12,.11); put(y,t,.8*.93**k,.25*(-1)**k,.35); t+=.12; k+=1
def lift(t): put(strings([50,57,62,66],.42,.05,.02,3400,.8),t,1,send=.2); put(whoosh(.42,500,3500,.95),t,.7); [put(piano(m,.5,1),t+.1*i,.8) for i,m in enumerate([62,66,69,74])]; put(tom(),t,1)
def thunk(t): put(boom(1.8,150,40,.7),t,1,send=.5); put(clap(),t,.6); put(bell(86,1.2),t,.35,0,.7)
B=.475
def groove(t0,n,g=.6,full=False):
    for k in range(n):
        t=t0+k*B; put(boom(.45,105,44,.2),t,g,send=.08); put(tom(150),t+B*.5,g*.4,.3); put(tom(170),t+B*.75,g*.3,-.3)
        if k%2: put(clap(),t,g*.8)
        q=[38,38,41,36][(k//2)%4]; put(strings([q,q+12],B*.45,.01,.05,900),t,g*1.1,send=.05); put(strings([q,q+12],B*.2,.01,.04,1100),t+B*.75,g*.8,send=.05)
lift(0); thunk(.42); stick(.54,1.85)
put(strings([45,51],1.4,.2,.1,1100),1.9,.6,send=.5); put(bell(93,1.4),1.95,.4,0,.8); [put(lp(tom(190),900),1.95+.35*k,.4) for k in range(4)]
groove(3.3,6,.62)
for i in range(3): t=3.3+.95*i; put(boom(1.2,140,42,.8),t,.75,send=.4); put(piano([62,65,69][i]+12,1.2,1),t,.7); put(piano([62,65,69][i],1.2,1),t,.6); put(whoosh(.3,900,3000,.8),t-.28,.4)
put(boom(1.4,80,30,.4),6.15,.7,send=.6); put(whoosh(1.1,1400,200,.1),6.2,.4); [put(piano(m,1.4,.5),6.15+.42*i,.6,0,.5) for i,m in enumerate([69,65,62])]
put(strings([46,53,58,62,65],1.85,.5,.15,1700),7.6,.9,send=.5); [put(bell([86,89,93,98][k%4],.8),7.62+.1*k,.13+.006*k,.5*(-1)**k,.7) for k in range(12)]
put(boom(1.8,100,34,.6),7.95,.8,send=.5); put(boom(2,80,30,.5),9.35,.95,send=.6); put(strings([43,50,55,58],1.4,.1,.5,1200),9.35,.8,send=.5); put(piano(70,1.8,.6),9.7,.6,0,.6); put(piano(69,1.8,.6),10.1,.6,0,.6)
put(strings([45,57,61,64],1.65,.3,.05,2200,.7),10.7,.75,send=.4); [put(tom(90+6*k),11.75+.09*k,.28+.05*k) for k in range(6)]; put(whoosh(.7,400,4200,.96),11.65,.7)
thunk(12.42); put(strings([38,50,57,62,66],1.3,.02,.3,4200),12.42,.95,send=.4); [put(piano(m,1.6,1),12.42,.6) for m in(50,62,66,74)]
SC=[62,64,66,67,69,71,73]; CH=[[38,50],[40,52],[42,54],[43,55],[45,57],[47,59],[45,61]]
for i,m in enumerate(SC): t=13.7+.6*i; put(piano(m+12,1.6,.9),t,.95,0,.4); put(piano(m,1.4,.9),t,.55); put(bell(m+24,1.2),t,.32,.3*(-1)**i,.7); put(strings(CH[i]+[m],.62,.03,.08,1100+420*i),t,.6+.06*i,send=.3); put(boom(.5,110,45,.2),t,.5+.04*i,send=.1); put(clap(),t+.3,.25+.05*i); put(tom(130+8*i),t+.45,.3+.04*i)
put(strings([57,61,67,73],1.55,.05,.2,2600),17.9,.6,send=.5); [put(lp(tom(160),700),17.95+.24*k,.42,.4*(-1)**k) for k in range(6)]; put(piano(73,1.6,.6),17.95,.6,0,.6)
put(whoosh(.4,500,2500,.7),19.35,.4); put(strings([45,52,57],1.95,.6,.04,900,1.2),19.45,.7,send=.4); [put(boom(.35,70,44,.05),19.6+.5*k+d,.5,send=.2) for k in range(4) for d in(0,.14)]; put(piano(73,1.4,.6),20.45,.6,0,.6)
put(clap(),21.4,.7); put(piano(86,3,1),21.4,.9,0,.5); put(piano(74,3,1),21.4,.9,0,.5); put(bell(98,2.6),21.4,.5,0,.8)   # the eighth note = the tap
put(lp(hp(rng.normal(size=int(.35*SR)),1500),8000)*np.exp(-tt(.35)*9)*np.minimum(1,tt(.35)/.05),22.1,.5,.2,.4)   # net
D=22.17; put(boom(3.4,140,32,.9),D,1.25,send=.6); put(clap(),D,.9); put(glass(1.2),D,.4,0,.7); put(strings([38,50,57,62,66,74,81],1.7,.02,.3,5200),D,1.1,send=.5); [put(piano(m,3,1),D,.8,0,.5) for m in(38,50,62,69,74,78,86)]
for j,(t,ch) in enumerate([(23.7,[43,55,59,62,67,74]),(24.65,[45,57,61,64,69,76]),(25.6,[38,50,57,62,66,78])]): put(strings(ch,1.7 if j==2 else 1.1,.03,.3,4000),t,.95,send=.4)
for k in range(11):
    t=22.17+B*k; put(boom(.45,110,45,.2),t,.5 if k else 0,send=.1); put(clap(),t,.5*(k%2)); put(tom(120),t+B/2,.35)
    for j in range(4): put(piano([74,78,81,86][(j+k)%4],.8,.8),t+j*B/4,.3,.4*(-1)**j,.35)
lift(27.2); thunk(27.62); stick(27.74,29.3)
exec(TAIL)
