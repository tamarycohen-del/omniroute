"""One ElevenLabs take (Clancy, eleven_v4) -> phrases on the film's own caption times. usage: voice_el.py <take> <outdir>  -> pNN.wav + segs.json, read by score_choice.py (EL=<outdir>)
The film never moves: every phrase starts on its caption; a phrase longer than its slot is sped up a little (max 1.15)."""
import sys, json, re, difflib, subprocess, numpy as np
from scipy.io import wavfile
SR = 48000; TAKE, OUT = sys.argv[1:3]
SEG = ((0,3.15),(3.8,5.7),(6.1,8.95),(9.6,12.05),(16.1,19.5),(100,103.75),(20.1,21.85),(22.4,24.05),(24.8,26.6),(27.0,30.0),(30.85,32.95),(33.35,37.5),(38.5,40.9),(200,205.75),(300,301.9),(42.1,51.1),(53.1,54.2),(400,404.5),(54.3,55.6),(57.85,59.85))
def M(t):
    n = 0
    if 99 <= t < 100: return M(100) + t - 100
    for a, b in SEG:
        if a <= t < b: return n + t - a
        n += b - a
# phrase, old clock, hall
P = [("With the ninth pick",.15,1),("Deni Avdija",1.72,1),("But this almost never happened",3.95,0),("Years earlier this kid stopped playing basketball",6.35,0),("His back hurt",9.75,0),("The older boys were tougher",10.72,0),
("He thought about quitting",16.22,0),("But someone at home asked him not to",17.5,0),("So they brought him ice cream",100.2,0),("He ate it",101.67,0),("And it turned into a turbo",102.27,0),("So he had to choose",20.35,0),("He picked up the ball",22.72,0),("And the ninth team picked him",25.02,0),
("But four years later",27.2,0),("they traded him while he slept",28.5,0),("So he woke up",31.5,0),("Nineteen months later",33.52,0),("All-Star",35.05,0),("The first his country ever had",35.83,0),("But in the fan vote",38.68,0),("he finished only seventh",39.6,0),
("So he took his team to the playoffs",200.08,0),("Twenty-three points",202.05,0),("seven rebounds",203.05,0),("six assists",204.0,0),("a night",205.0,0),("He even chose onions on pizza",300.1,0),("But this time the choice isn't his",42.25,0),("It's yours",44.4,0),
("Tokyo",45.6,0),("Paris",46.7,0),("Tel Aviv",47.76,0),("Every vote one more gear",48.75,0),("Turbo",50.35,1),("He chose basketball",53.1,0),("Tonight another kid wanted to quit",400.08,0),("Then he saw Deni",402.1,0),("So he kept playing",403.3,0),("Now choose him",54.4,0),("Vote Deni",58.5,1)]
x = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',TAKE,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy(); x /= np.abs(x).max()
from faster_whisper import WhisperModel
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower().replace('twenty-three','23'))
W = [(norm(w.word), w.start, w.end) for sg in WhisperModel('base.en', compute_type='int8', cpu_threads=3).transcribe(np.interp(np.arange(0,len(x),3),np.arange(len(x)),x).astype(np.float32), word_timestamps=True)[0] for w in sg.words if norm(w.word)]
print('heard:', ' '.join(w[0] for w in W))
T = [(norm(w), i) for i, (p, *_) in enumerate(P) for w in p.split()]
D = {}; sm = difflib.SequenceMatcher(None, [w[0] for w in T], [w[0] for w in W], autojunk=False)
for tag, a, b, c, d in sm.get_opcodes():
    if tag == 'equal': D.update({a+k: (W[c+k][1], W[c+k][2]) for k in range(b-a)})
    elif tag == 'replace':
        s, e = W[c][1], W[d-1][2]; D.update({a+k: (s+(e-s)*k/(b-a), s+(e-s)*(k+1)/(b-a)) for k in range(b-a)})
        print('differs:', [w[0] for w in T[a:b]], '->', [w[0] for w in W[c:d]])
    elif tag == 'delete':   # a shout whisper skipped: the loudest stretch of sound between its neighbours
        g = int(W[c-1][2]*SR), int(W[c][1]*SR); e = np.sqrt(np.convolve(x[g[0]:g[1]]**2, np.ones(2400)/2400, 'same')); k = int(np.argmax(e)); q = k; r = k
        while q > 0 and e[q] > .008: q -= 1
        while r < len(e)-1 and e[r] > .008: r += 1
        D.update({a+j: ((g[0]+q+(r-q)*j/(b-a))/SR, (g[0]+q+(r-q)*(j+1)/(b-a))/SR) for j in range(b-a)}); print('found by sound:', [w[0] for w in T[a:b]], round((g[0]+q)/SR,2), round((g[0]+r)/SR,2))
    else: print(tag, [w[0] for w in T[a:b]], [w[0] for w in W[c:d]])
first = [next(k for k, t in enumerate(T) if t[1] == i) for i in range(len(P))]; last = [max(k for k, t in enumerate(T) if t[1] == i) for i in range(len(P))]
env = np.sqrt(np.convolve(x**2, np.ones(720)/720, 'same')); cut = [0]
for i in range(1, len(P)):   # the quietest point between two phrases
    a, b = D[last[i-1]], D[first[i]]; s, e = int((a[0]+(a[1]-a[0])*.6)*SR), int((b[0]+min(.18,(b[1]-b[0])*.5))*SR); cut.append(s + int(np.argmin(np.convolve(env[s:e], np.ones(1200)/1200, 'same'))) if e > s+2400 else int(b[0]*SR))
cut.append(len(x)); st = sorted((M(t), i) for i, (_, t, _h) in enumerate(P)); nxt = {i: st[k+1][0] if k+1 < len(st) else 59.7 for k, (t, i) in enumerate(st)}; S = []
for i, (p, t, h) in enumerate(P):
    y = x[cut[i]:cut[i+1]]; z = np.where(env[cut[i]:cut[i+1]] > .012)[0]; y = y[max(0, z[0]-500):z[-1]+1200].copy(); y[:200] *= np.linspace(0,1,200); y[-900:] *= np.linspace(1,0,900); room = nxt[i]-M(t)-.03; r = max(1, len(y)/SR/room)
    if r > 1.01: y = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={min(r,1.15):.4f}','-f','f32le','-'],input=y.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32)
    print(f"{M(t):6.2f} {len(y)/SR:5.2f}/{room:5.2f} {'x%.2f'%r if r>1.01 else ''}{' TOO LONG' if r>1.15 else ''} {p}"); wavfile.write(f'{OUT}/p{i:02d}.wav', SR, y.astype(np.float32)); S.append([i, t, h])
json.dump(S, open(OUT+'/segs.json','w'))
