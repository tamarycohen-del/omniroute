# Free temporary narration (Kokoro-82M, Apache-2.0) + word times. usage: MODEL=<dir with kokoro-v1.0.onnx + voices-v1.0.bin> python3 voice.py <outdir>
# writes <outdir>/voice.wav (24 kHz) and lb_words.json next to this file: [{w,s,e,l}], l = narration line
import sys, os, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel
# (text, speed, pause after)
L = [("Klay Thompson just tore his knee in the NBA Finals.", 1.02, .15), ("So why is he walking back out?", 1.0, .3),
 ("Game six.", .95, .15), ("If the Warriors lose tonight, it's over.", 1.04, .22),
 ("And Kevin Durant is already out.", 1.05, .15), ("So Klay takes over.", 1.0, .2),
 ("Twenty-eight points.", .97, .15), ("And it's only the third quarter.", 1.05, .3),
 ("But then he goes up for a dunk...", 1.0, .25), ("and lands wrong.", .85, .4),
 ("They help him off the floor.", .98, .25), ("But there's a rule.", .95, .2),
 ("If he doesn't shoot his free throws, he can't come back in.", 1.05, .3),
 ("So he turns around.", .9, .25), ("And the whole arena loses its mind.", 1.03, .3),
 ("First one.", .92, .4), ("Good.", .9, .3), ("Second one.", .92, .5), ("Good.", .88, .35),
 ("Thirty points.", .97, .15), ("The last two, on a torn A C L.", .97, .3),
 ("But Klay didn't think he was done.", 1.0, .2), ("He told his coach he just needed two minutes.", .98, .45),
 ("It took nine hundred and forty-one days.", .92, .4),
 ("Part two:", .95, .15), ("the first thing he did when he came back.", 1.0, 1.0)]
out = sys.argv[1]; M = os.environ['MODEL']; k = Kokoro(M + '/kokoro-v1.0.onnx', M + '/voices-v1.0.bin'); wh = WhisperModel('base.en', compute_type='int8', cpu_threads=2)
A, W, t = [], [], .12; A.append(np.zeros(int(.12 * 24000)))
for i, (x, sp, pz) in enumerate(L):
    a, sr = k.create(x, voice=os.environ.get('VOICE', 'am_michael'), speed=sp, lang='en-us'); e = np.where(np.abs(a) > .012)[0]; a = a[max(0, e[0] - 300):e[-1] + 1500]
    y = np.interp(np.arange(0, len(a), sr / 16000), np.arange(len(a)), a).astype(np.float32)
    ws = [(q.start, q.end) for g in wh.transcribe(y, word_timestamps=True, initial_prompt='Klay Thompson, Warriors, Kevin Durant, ACL.')[0] for q in g.words]; tx = x.split(); d = len(a) / sr
    if len(ws) != len(tx): c = np.cumsum([0] + [len(q) + 1 for q in tx]) / sum(len(q) + 1 for q in tx) * d; ws = list(zip(c[:-1], c[1:])); print('spread', x)
    W += [dict(w=q, s=round(t + s, 2), e=round(t + min(e2, d), 2), l=i) for q, (s, e2) in zip(tx, ws)]
    n = int(pz * sr); A += [a, np.zeros(n)]; t += d + n / sr
sf.write(out + '/voice.wav', np.concatenate(A), 24000); H = os.path.dirname(os.path.abspath(__file__)); json.dump(W, open(H + '/kl_words.json', 'w'))
[w.__setitem__('w', w['w']) for w in W]
print('total', round(t, 2)); l = -1
for w in W: print(('\n' if w['l'] != l else '') + f"{w['w']}@{w['s']}", end=' '); l = w['l']
