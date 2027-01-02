"""Takes the empty moments out (owner, Jan 1: about 6 s). Every cut runs from just after a phrase to the next shot change, so picture, captions and voice stay together.
usage: trim.py <voice.wav> <out.wav>   writes kl_warp.json (film time -> shot clock) and the shorter voice"""
import sys, json, math, numpy as np
from scipy.io import wavfile
CUT = [(3.23, 3.68), (10.93, 11.2), (17.54, 17.86), (19.05, 19.5), (20.75, 21.28), (22.17, 22.6), (25.45, 26.2), (27.62, 27.92), (32.4, 32.78), (34.85, 35.2), (40.28, 40.58), (43.42, 43.72), (46.3, 46.72), (51.75, 52.5)]
F = [(round(a * 30), math.ceil(b * 30 - 1e-6)) for a, b in CUT]; W = [[0, 0]]; gone = 0
for a, b in F: W += [[(a - gone) / 30, a / 30], [(a - gone) / 30, b / 30]]; gone += b - a
W.append([(1800 - gone) / 30, 60]); json.dump(W, open('kl_warp.json', 'w'))
R, v = wavfile.read(sys.argv[1]); out = []; p = 0
for a, b in F + [(1575, 1575)]:
    s = v[p * R // 30:a * R // 30].astype(float); k = min(240, len(s)); s[:k] *= np.linspace(0, 1, k); s[-k:] *= np.linspace(1, 0, k) if k else 1; out.append(s); p = b
o = np.concatenate(out); wavfile.write(sys.argv[2], R, o.astype(np.int16)); print('frames', 1575 - gone, 'cut', round(gone / 30, 2), 's, length', len(o) / R)
for a, b in F: x = v[a * R // 30:b * R // 30] / 32768.; print(a / 30, round(float(abs(x).max()), 3), end=' | ')
