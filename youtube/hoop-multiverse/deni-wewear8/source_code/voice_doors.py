# Free narration for the film "Eight Doors" (Kokoro-82M, Apache-2.0: commercial use allowed). usage: MODEL=<dir with kokoro-v1.0.onnx + voices-v1.0.bin> python3 voice_link.py <outdir> [voice]
import sys, os, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
L=[("Eight doors closed on him... in one night.",1.0),("Eight teams said no.",1.0),("The ninth... said yes.",.95),("But four years later... that door closed, too.",1.0),
("He was asleep when it happened. He woke up... traded.",1.0),("So he stopped knocking.",.97),("Nineteen months later... he was an All-Star. The first his country ever had.",1.0),
("But in the fan vote... he finished seventh.",1.0),("So this Christmas... there's one door left. Number one.",.98),("He pushed. It didn't move.",.97),("Because he can't open it. But you can.",.97),
("A girl in Tokyo scanned a poster.",1.03),("A friend in Paris opened a link.",1.03),("A grandmother in Rio tapped a story.",1.03),("Every vote... is one more hand on the door.",.97),
("Ten hands. A thousand. The whole world.",.93),("Until... it opens.",.88),("Eight doors closed on him.",.95),("You can open this one. Vote Deni.",.95)]
out=sys.argv[1]; v=sys.argv[2] if len(sys.argv)>2 else 'af_heart'; os.makedirs(out,exist_ok=True); M=os.environ['MODEL']; k=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin'); from faster_whisper import WhisperModel; w=WhisperModel(os.environ.get('WH','base.en'),compute_type='int8',cpu_threads=2); R=[]
for i,(t,s) in enumerate(L):
    a,sr=k.create(t,voice=v,speed=s,lang='en-us'); e=np.where(np.abs(a)>.012)[0]; a=a[max(0,e[0]-400):e[-1]+1800]; sf.write(f'{out}/l{i:02d}.wav',a,sr)
    x=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32); ws=[(q.word.strip(),round(q.start,2),round(q.end,2)) for sg in w.transcribe(x,word_timestamps=True)[0] for q in sg.words]; R.append(dict(t=t,d=round(len(a)/sr,2),w=ws)); print(i,R[-1]['d'],' '.join(f'{a}@{b}' for a,b,_ in ws))
json.dump(R,open(out+'/lines.json','w')); print('total',sum(r['d'] for r in R))
