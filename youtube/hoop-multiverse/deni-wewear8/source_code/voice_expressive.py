# Narration for "His Choice" with Chatterbox (MIT, free, local CPU, built-in voice). usage: [ONLY=2,3] python voice_expressive.py <outdir>. Then trim silence and check the words with whisper.
import sys,os,time,torch,numpy as np,soundfile as sf
torch.set_num_threads(3)
from chatterbox.tts import ChatterboxTTS
out=sys.argv[1]; ref=sys.argv[2] if len(sys.argv)>2 and sys.argv[2]!='-' else None; os.makedirs(out,exist_ok=True)
T=time.time(); m=ChatterboxTTS.from_pretrained('cpu'); print('load',round(time.time()-T),flush=True)
if ref: m.prepare_conditionals(ref,exaggeration=.6)
L={2:("But this... almost never happened.",.55),3:("Years earlier, this kid stopped playing basketball.",.5),4:("His back hurt. The older boys were tougher.",.5),6:("He thought about quitting. But someone at home asked him not to.",.5),19:("So they brought him ice cream.",.6),20:("He ate it.",.6),21:("And it turned into a turbo!",.8),7:("So he had to choose.",.6),8:("He picked up the ball.",.6),9:("And the ninth team picked him.",.65),10:("But four years later, they traded him while he slept.",.55),11:("So he woke up.",.65),12:("Nineteen months later... All-Star! The first his country ever had.",.75),13:("But in the fan vote, he finished seventh.",.5),22:("So he took his team to the playoffs!",.75),23:("Twenty-three points, seven rebounds, six assists... a night.",.7),14:("And this time, the choice isn't his. It's yours.",.65),16:("He chose basketball. Now... choose him.",.65),24:("He even chose onions on pizza.",.65),18:("Vote Denny!",.7),30:("Tokyo.",.6),31:("Paris.",.6),32:("Rio.",.6),33:("Every vote, one more gear.",.7),34:("Tokyo... Paris... Rio... Every vote, one more gear.",.65)}
O=[int(q) for q in os.environ.get('ONLY','').split(',') if q]
for i,(t,x) in L.items():
    if O and i not in O: continue
    torch.manual_seed(int(os.environ.get('SEED','7'))+i); T=time.time(); a=m.generate(t,exaggeration=x,cfg_weight=.4,temperature=.7).squeeze(0).numpy(); sf.write(f'{out}/l{i:02d}.wav',a,m.sr); print(i,round(len(a)/m.sr,2),'took',round(time.time()-T),flush=True)
