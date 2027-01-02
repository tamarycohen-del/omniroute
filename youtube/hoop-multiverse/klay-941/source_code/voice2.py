# Free temporary narration (Kokoro-82M, Apache-2.0) + word times. usage: MODEL=<dir with kokoro-v1.0.onnx + voices-v1.0.bin> python3 voice.py <outdir>
# writes <outdir>/voice.wav (24 kHz) and kl2_words.json next to this file: [{w,s,e,l}], l = narration line
import sys, os, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel
# (text, speed, pause after)
L = [("Klay Thompson tore his knee on a dunk.", 1.02, .12), ("Now he's going up for another one.", 1.02, .28),
 ("After that night, he missed the whole next season.", 1.03, .2),
 ("But one month before he was supposed to come back,", 1.05, .08), ("his other leg went.", .95, .2), ("The Achilles.", .9, .35),
 ("So he started again.", 1.0, .15), ("From zero.", .92, .3),
 ("Two seasons.", .95, .18), ("Not one game.", .92, .35),
 ("Then, January ninth, 2022.", 1.0, .18), ("The Warriors finally call his name.", 1.0, .35),
 ("Everybody is waiting for a three.", 1.03, .15), ("But he gets the ball and drives straight at the rim.", 1.08, .25),
 ("His first shot in nine hundred and forty-one days.", 1.0, .35), ("Good.", .9, .35),
 ("But he wasn't done.", 1.0, .15), ("Right before halftime, he sees the lane open up.", 1.05, .2),
 ("Two defenders.", .95, .15), ("Same jump.", .93, .15), ("Same knee.", .9, .3),
 ("So he goes up.", .95, .3), ("And this time...", .9, .45), ("he lands.", .85, .5),
 ("He asked for two minutes.", .97, .22), ("It took nine hundred and forty-one days.", .97, .4),
 ("But five months later, he was a champion again.", 1.0, .35),
 ("Send this to someone who's coming back from an injury.", 1.02, .7)]
out = sys.argv[1]; M = os.environ['MODEL']; k = Kokoro(M + '/kokoro-v1.0.onnx', M + '/voices-v1.0.bin'); wh = WhisperModel('base.en', compute_type='int8', cpu_threads=2)
A, W, t = [], [], .12; A.append(np.zeros(int(.12 * 24000)))
for i, (x, sp, pz) in enumerate(L):
    a, sr = k.create(x, voice=os.environ.get('VOICE', 'am_michael'), speed=sp, lang='en-us'); e = np.where(np.abs(a) > .012)[0]; a = a[max(0, e[0] - 300):e[-1] + 1500]
    y = np.interp(np.arange(0, len(a), sr / 16000), np.arange(len(a)), a).astype(np.float32)
    ws = [(q.start, q.end) for g in wh.transcribe(y, word_timestamps=True, initial_prompt='Klay Thompson, Warriors, Achilles.')[0] for q in g.words]; tx = x.split(); d = len(a) / sr
    if len(ws) != len(tx): c = np.cumsum([0] + [len(q) + 1 for q in tx]) / sum(len(q) + 1 for q in tx) * d; ws = list(zip(c[:-1], c[1:])); print('spread', x)
    W += [dict(w=q, s=round(t + s, 2), e=round(t + min(e2, d), 2), l=i) for q, (s, e2) in zip(tx, ws)]
    n = int(pz * sr); A += [a, np.zeros(n)]; t += d + n / sr
sf.write(out + '/voice.wav', np.concatenate(A), 24000); H = os.path.dirname(os.path.abspath(__file__)); json.dump(W, open(H + '/kl2_words.json', 'w'))
[w.__setitem__('w', w['w']) for w in W]
print('total', round(t, 2)); l = -1
for w in W: print(('\n' if w['l'] != l else '') + f"{w['w']}@{w['s']}", end=' '); l = w['l']
