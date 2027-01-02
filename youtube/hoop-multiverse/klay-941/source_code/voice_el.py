"""One ElevenLabs take -> voice.wav on the film's own caption times (kl_words.json). usage: voice_el.py <take> <out.wav>
The film never moves: every phrase starts where its caption starts; a phrase longer than its slot is sped up a little (warns above 1.15)."""
import sys, os, json, re, difflib, subprocess, numpy as np
from scipy.io import wavfile
from faster_whisper import WhisperModel
SR = 48000; TAKE, OUT = sys.argv[1:3]; H = os.path.dirname(os.path.abspath(__file__)); L = {}
for w in json.load(open(H + '/kl_words.json')): L.setdefault(w['l'], []).append(w)
P = [(' '.join(w['w'] for w in v), v[0]['s']) for v in L.values()]; END = 50.4
NUM = {'941': 'ninehundredandfortyone', '28': 'twentyeight', '30': 'thirty'}
norm = lambda s: NUM.get(re.sub(r"[^a-z0-9]", "", s.lower()), re.sub(r"[^a-z0-9]", "", s.lower()))
ff = lambda a, i=None: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error'] + a + ['-f', 'f32le', '-'], input=i, capture_output=True, check=True).stdout, np.float32).copy()
x = ff(['-i', TAKE, '-ac', '1', '-ar', str(SR)]); x /= np.abs(x).max()
wh = WhisperModel('base.en', compute_type='int8', cpu_threads=3)
hear = lambda y: [(norm(w.word), w.start, w.end) for g in wh.transcribe(np.interp(np.arange(0, len(y), 3), np.arange(len(y)), y).astype(np.float32), word_timestamps=True, initial_prompt='Klay Thompson, Warriors, Kevin Durant, ACL.')[0] for w in g.words if norm(w.word)]
W = hear(x); print('take', round(len(x) / SR, 2), 'heard:', ' '.join(w[0] for w in W))
T = [(norm(w), i) for i, (p, _) in enumerate(P) for w in p.split()]
def align(W):   # script word number -> (start, end)
    D = {}
    for tag, a, b, c, d in difflib.SequenceMatcher(None, [w[0] for w in T], [w[0] for w in W], autojunk=False).get_opcodes():
        if tag == 'equal': D.update({a + k: W[c + k][1:] for k in range(b - a)}); continue
        print(tag, [w[0] for w in T[a:b]], '->', [w[0] for w in W[c:d]])
        if tag != 'insert': s, e = (W[c][1], W[d - 1][2]) if d > c else (W[c - 1][2], W[c][1]); D.update({a + k: (s + (e - s) * k / (b - a), s + (e - s) * (k + 1) / (b - a)) for k in range(b - a)})
    return D
D = align(W)
env = np.sqrt(np.convolve(x ** 2, np.ones(720) / 720, 'same')); sm = np.convolve(env, np.ones(1200) / 1200, 'same'); cut = [0]
idx = [[k for k, t in enumerate(T) if t[1] == i] for i in range(len(P))]
for i in range(1, len(P)):   # the quietest point between two phrases
    a, b = D[idx[i - 1][-1]], D[idx[i][0]]; s, e = int((a[0] + (a[1] - a[0]) * .6) * SR), int((b[0] + min(.18, (b[1] - b[0]) * .5)) * SR); cut.append(s + int(np.argmin(sm[s:e])) if e > s + 2400 else int(b[0] * SR))
cut.append(len(x)); o = np.zeros(int(50.9 * SR), np.float32)
for i, (p, t) in enumerate(P):
    y = x[cut[i]:cut[i + 1]]; z = np.where(env[cut[i]:cut[i + 1]] > .012)[0]; y = y[max(0, z[0] - 500):z[-1] + 1200].copy(); y[:200] *= np.linspace(0, 1, 200); y[-900:] *= np.linspace(1, 0, 900)
    room = (P[i + 1][1] if i + 1 < len(P) else END) - t - .05; r = max(1, len(y) / SR / room); raw = len(y) / SR
    if r > 1.01: y = ff(['-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={r:.4f}'], y.astype(np.float32).tobytes())
    print(f"{t:6.2f} {raw:5.2f}/{room:5.2f} {'x%.2f' % r if r > 1.01 else ''}{' TOO FAST' if r > 1.15 else ''} {p}"); n = int(t * SR); y = y[:len(o) - n]; o[n:n + len(y)] += y
print('voice peak', np.abs(o).max()); wavfile.write(OUT, SR, (np.clip(o / np.abs(o).max() * .95, -1, 1) * 32767).astype(np.int16))
R = hear(o); print('result:', ' '.join(w[0] for w in R)); D = align(R); k = 0   # captions follow the new voice; phrase starts (the cuts) stay
for v in L.values():
    t = v[0]['s']
    for j, w in enumerate(v): a, e = D[k]; w['s'] = t if j == 0 else round(max(float(a), v[j - 1]['s'] + .06), 2); w['e'] = round(max(float(e), w['s'] + .06), 2); k += 1
json.dump([w for v in L.values() for w in v], open(H + '/kl_words.json', 'w'))
