# Free narration for film 3 (Kokoro-82M, Apache-2.0: commercial use allowed). usage: MODEL=<dir with kokoro-v1.0.onnx + voices-v1.0.bin> python3 voice_link.py <outdir> [voice]
import sys, os, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
L=[("One girl in Tokyo... scanned a poster.",1.0),("She had never met him. But she voted.",1.0),("So she sent the link to Paris.",1.05),("Paris put it in a story. Rio tapped it.",1.08),("And by morning... it was everywhere.",1.02),
("Most of them have never been to his country.",1.0),("So why him?",.95),("Because nobody from there had ever been an All-Star. Then... he was.",1.0),("And everybody loves a long shot.",.95),
("Last year, he finished seventh.",1.0),("This year, the goal... is one.",.93),("He'll walk out there alone.",.92),("But he didn't get there alone.",.92),("Your turn.",.9)]
out=sys.argv[1]; v=sys.argv[2] if len(sys.argv)>2 else 'af_heart'; os.makedirs(out,exist_ok=True); M=os.environ['MODEL']; k=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin'); from faster_whisper import WhisperModel; w=WhisperModel(os.environ.get('WH','base.en'),compute_type='int8',cpu_threads=2); R=[]
for i,(t,s) in enumerate(L):
    a,sr=k.create(t,voice=v,speed=s,lang='en-us'); e=np.where(np.abs(a)>.012)[0]; a=a[max(0,e[0]-400):e[-1]+1800]; sf.write(f'{out}/l{i:02d}.wav',a,sr)
    x=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32); ws=[(q.word.strip(),round(q.start,2),round(q.end,2)) for sg in w.transcribe(x,word_timestamps=True)[0] for q in sg.words]; R.append(dict(t=t,d=round(len(a)/sr,2),w=ws)); print(i,R[-1]['d'],' '.join(f'{a}@{b}' for a,b,_ in ws))
json.dump(R,open(out+'/lines.json','w')); print('total',sum(r['d'] for r in R))
