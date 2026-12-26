# Free narration for the film "His Choice" (Kokoro-82M, Apache-2.0: commercial use allowed). usage: MODEL=<dir with kokoro-v1.0.onnx + voices-v1.0.bin> python3 voice_link.py <outdir> [voice]
import sys, os, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
# (text, speed, voice, pitch): the hall announcer is an invented voice, not a copy of any real person
A='am_fenrir'; N='am_michael'
L=[("With the ninth pick...",.88,A),("/dˈɛni ˌævdˈiːjɑ!",.72,A),
("But this almost never happened.",.95,N),
("Years earlier, this kid stopped playing basketball.",.97,N),
("His back hurt. The older boys were tougher.",.97,N),
("For about a month... no ball.",.9,N),
("He thought about quitting. But someone at home asked him not to.",.97,N),
("So he had to choose.",.9,N),("He picked up the ball.",.84,N),
("And the ninth team picked him.",.92,N),
("But four years later... they traded him while he slept.",.97,N),
("So he picked it up again.",.87,N),
("Nineteen months later... All-Star. The first his country ever had.",.97,N),
("But in the fan vote, he finished seventh.",.92,N),
("And this time, the choice isn't his. It's yours.",.9,N),
("Turbo!",.8,A),("He chose basketball. Now... choose him.",.9,N),
("/nˈʌmbɚ ˈeɪt! dˈɛni ˌævdˈiːjɑ!",.76,A),("/vˈOt dˈɛni.",.88,N),("So they brought him ice cream.",1.08,N),("He ate it.",1.0,N),("And it turned into a turbo.",1.0,N),("So he took his team to the playoffs.",1.0,N),("Twenty-three points, seven rebounds, six assists... a night.",1.15,N),("He even chose onions on pizza.",1.1,N)]
out=sys.argv[1]; os.makedirs(out,exist_ok=True); M=os.environ['MODEL']; k=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin'); from faster_whisper import WhisperModel; w=WhisperModel(os.environ.get('WH','base.en'),compute_type='int8',cpu_threads=2); R=[]; ONLY=[int(q) for q in os.environ.get('ONLY','').split(',') if q]
for i,(t,s,v) in enumerate(L):
    if ONLY and i not in ONLY: continue
    a,sr=k.create(t.lstrip('/'),voice=v,speed=s,lang='en-us',is_phonemes=t[0]=='/'); e=np.where(np.abs(a)>.012)[0]; a=a[max(0,e[0]-400):e[-1]+1800]; sf.write(f'{out}/l{i:02d}.wav',a,sr)
    x=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32); ws=[(q.word.strip(),round(q.start,2),round(q.end,2)) for sg in w.transcribe(x,word_timestamps=True)[0] for q in sg.words]; R.append(dict(t=t,d=round(len(a)/sr,2),w=ws)); print(i,R[-1]['d'],' '.join(f'{a}@{b}' for a,b,_ in ws))
json.dump(R,open(out+'/lines.json','w')); print('total',sum(r['d'] for r in R))
