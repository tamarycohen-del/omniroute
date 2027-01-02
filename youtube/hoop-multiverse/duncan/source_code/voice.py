"""Tim Duncan 'The Promise': two ElevenLabs takes (Clancy) -> ../assets/voice.wav, song.wav (silent; music is the pad in mix.py), lines.json, words.json.
n0 = excited hook (ElevenLabs word timings), n1 = the story (faster-whisper word timings in n1_words.json), split into the script rows."""
import json, os, re, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000
N0 = [('Tim', .206, .24), ('Duncan', .32, .64), ('said', .72, .88), ('NO', 1.12, 1.44), ('to', 1.52, 1.6), ('being', 1.68, 1.76), ('the', 1.84, 1.92), ('number', 2, 2.16), ('one', 2.24, 2.4), ('pick', 2.48, 2.56), ('in', 2.6, 2.64), ('the', 2.68, 2.72), ('NBA', 2.8, 3.12), ('draft...', 3.2, 3.88), ('TWICE.', 3.92, 4.8), ('Because', 5.326, 5.36), ('of', 5.4, 5.44), ('a', 5.52, 5.6), ('promise', 5.68, 6.08), ('to', 6.16, 6.24), ('his', 6.36, 6.48), ('mom.', 6.56, 7.2)]
N1 = json.load(open(os.path.join(HERE, 'n1_words.json')))
# start time (in n1) of each script row 2..13
CUTS = [0.0, 8.52, 12.82, 19.52, 25.32, 33.26, 38.76, 42.94, 50.34, 53.9, 60.58, 64.26]
INTRO, GAP = 0.1, 0.7
dec = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
def trim(x):
    nz = np.where(np.abs(x[:, 0]) > 0.02)[0]; lead = nz[0] / SR; x = x[nz[0]:nz[-1] + 1]
    return x * (0.17 / (np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)) + 1e-9)), lead
x0, l0 = trim(dec(os.path.join(A, 'el', 'n0.mp3'))); x1, l1 = trim(dec(os.path.join(A, 'el', 'n1.mp3')))
t1 = INTRO + len(x0) / SR + GAP
lines = [{'emotion': 'x', 'text': ' '.join(w for w, _, _ in N0), 's': INTRO, 'e': round(INTRO + len(x0) / SR, 3)}]
words = []
tok = lambda w: re.sub(r"^[^\w']+|[^\w']+$", '', w)
for w, s, e in N0:
    if tok(w): words.append({'w': tok(w), 's': round(INTRO + s - l0, 3), 'e': round(INTRO + e - l0, 3)})
end1 = t1 + len(x1) / SR
for k, c in enumerate(CUTS):
    nxt = CUTS[k + 1] if k + 1 < len(CUTS) else 1e9
    ws = [w for w in N1 if c - 0.01 <= w[1] < nxt - 0.01]
    s = t1 + c - l1 if k else t1; e = min(end1, t1 + (ws[-1][2] if ws else c) - l1 + 0.15)
    lines.append({'emotion': 'x', 'text': ' '.join(w[0] for w in ws), 's': round(max(s, t1), 3), 'e': round(e, 3)})
for w, s, e in N1:
    if tok(w): words.append({'w': tok(w), 's': round(t1 + s - l1, 3), 'e': round(t1 + e - l1, 3)})
TOTAL = lines[-1]['e'] + 0.6; N = int(TOTAL * SR)
V = np.zeros((N, 2), np.float32)
for st, x in [(INTRO, x0), (t1, x1)]: i0 = int(st * SR); V[i0:i0 + len(x)] += x[:N - i0]
def wr(p, X):
    w_ = wave.open(p, 'wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes((np.clip(X, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
wr(os.path.join(A, 'voice.wav'), V); wr(os.path.join(A, 'song.wav'), np.zeros((N, 2), np.float32))
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:40])
print('total', round(TOTAL, 2))
