# Free narration for the film "He Kept Walking" (Kokoro-82M, Apache-2.0: commercial use allowed). usage: MODEL=<dir with kokoro-v1.0.onnx + voices-v1.0.bin> python3 voice_link.py <outdir> [voice]
import sys, os, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
# (text, speed, voice, pitch): the hall announcer is an invented voice, not a copy of any real person
A='am_fenrir'; N='am_michael'
L=[("With the ninth pick...",.88,A),("/dˈɛni ɑvdˈiːjɑ!",.72,A),
("Ninth. Eight teams had already said no.",.95,N),("He kept walking.",.88,N),
("Four years later... they traded him while he slept.",.95,N),("He kept walking.",.86,N),
("Nineteen months later... All-Star. The first his country ever had.",.97,N),("He kept walking.",.84,N),
("Then came the fan vote. Seventh.",.92,N),("He stopped.",.85,N),
("Because the last step isn't his. It's yours.",.93,N),
("Tokyo. Paris. Rio. Every vote... one more gear.",.95,N),("Turbo!",.8,A),
("Sixth. Fourth. Second. First.",.88,N),("Now... walk him in.",.88,N),
("/nˈʌmbɚ ˈeɪt! dˈɛni ɑvdˈiːjɑ!",.76,A),("/vˈOt dˈɛni.",.88,N)]
out=sys.argv[1]; os.makedirs(out,exist_ok=True); M=os.environ['MODEL']; k=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin'); from faster_whisper import WhisperModel; w=WhisperModel(os.environ.get('WH','base.en'),compute_type='int8',cpu_threads=2); R=[]
for i,(t,s,v) in enumerate(L):
    a,sr=k.create(t.lstrip('/'),voice=v,speed=s,lang='en-us',is_phonemes=t[0]=='/'); e=np.where(np.abs(a)>.012)[0]; a=a[max(0,e[0]-400):e[-1]+1800]; sf.write(f'{out}/l{i:02d}.wav',a,sr)
    x=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32); ws=[(q.word.strip(),round(q.start,2),round(q.end,2)) for sg in w.transcribe(x,word_timestamps=True)[0] for q in sg.words]; R.append(dict(t=t,d=round(len(a)/sr,2),w=ws)); print(i,R[-1]['d'],' '.join(f'{a}@{b}' for a,b,_ in ws))
json.dump(R,open(out+'/lines.json','w')); print('total',sum(r['d'] for r in R))
