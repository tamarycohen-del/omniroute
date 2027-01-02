# Free temporary narration (Kokoro-82M, Apache-2.0) + word times. usage: MODEL=<dir with kokoro-v1.0.onnx + voices-v1.0.bin> python3 voice.py <outdir>
# writes <outdir>/voice.wav (24 kHz) and lb_words.json next to this file: [{w,s,e,l}], l = narration line
import sys, os, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel
# (text, speed, pause after)
L = [("LeBron was up twenty-three points.", 1.0, .12), ("So why did he walk back in?", 1.0, .28),
 ("It was Christmas.", .98, .12), ("His Sixers were destroying the Lakers.", 1.04, .22),
 ("But then a Lakers guard came off the bench.", 1.04, .18), ("Bronny.", .85, .2), ("His son.", .85, .32),
 ("For two years, they wore the same jersey.", 1.03, .18), ("But in the entire history of the NBA, no father had ever played against his son.", 1.06, .3),
 ("So his coach yelled, You need to go guard that guy out there!", 1.06, .25),
 ("LeBron checked back in.", 1.0, .15), ("And he got the ball.", .97, .22), ("But Bronny was standing in front of him.", .98, .3),
 ("Over forty thousand career points...", 1.0, .15), ("against his own kid.", .92, .35),
 ("He turned.", .88, .25), ("He faded away.", .85, .75), ("And he missed.", .88, .45),
 ("The Sixers won by twenty-two.", 1.03, .15), ("But after the game, LeBron gave a different score.", 1.0, .4),
 ("One-zero...", .85, .3), ("Bronny.", .82, 1.3)]
out = sys.argv[1]; M = os.environ['MODEL']; k = Kokoro(M + '/kokoro-v1.0.onnx', M + '/voices-v1.0.bin'); wh = WhisperModel('base.en', compute_type='int8', cpu_threads=2)
A, W, t = [], [], .12; A.append(np.zeros(int(.12 * 24000)))
for i, (x, sp, pz) in enumerate(L):
    a, sr = k.create(x, voice=os.environ.get('VOICE', 'am_michael'), speed=sp, lang='en-us'); e = np.where(np.abs(a) > .012)[0]; a = a[max(0, e[0] - 300):e[-1] + 1500]
    y = np.interp(np.arange(0, len(a), sr / 16000), np.arange(len(a)), a).astype(np.float32)
    ws = [(q.start, q.end) for g in wh.transcribe(y, word_timestamps=True, initial_prompt='LeBron, Bronny, Sixers, Lakers.')[0] for q in g.words]; tx = x.split(); d = len(a) / sr
    if len(ws) != len(tx): c = np.cumsum([0] + [len(q) + 1 for q in tx]) / sum(len(q) + 1 for q in tx) * d; ws = list(zip(c[:-1], c[1:])); print('spread', x)
    W += [dict(w=q, s=round(t + s, 2), e=round(t + min(e2, d), 2), l=i) for q, (s, e2) in zip(tx, ws)]
    n = int(pz * sr); A += [a, np.zeros(n)]; t += d + n / sr
sf.write(out + '/voice.wav', np.concatenate(A), 24000); H = os.path.dirname(os.path.abspath(__file__)); json.dump(W, open(H + '/lb_words.json', 'w'))
print('total', round(t, 2)); l = -1
for w in W: print(('\n' if w['l'] != l else '') + f"{w['w']}@{w['s']}", end=' '); l = w['l']
