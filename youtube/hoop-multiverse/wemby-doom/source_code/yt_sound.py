"""Part 1, YouTube cut: the Instagram reel's own sound up to 54.9 s, then its music with the old voice taken out (sep.py, UVR-MDX, free/local),
the new last line (Clancy, 127 credits, owner approved Dec 24) and the film's crash sound under the landing. usage: python3 yt_sound.py <scratchpad> -> w2/y1/yt.wav"""
import subprocess, sys, numpy as np
from scipy.io import wavfile
SR = 44100; S = sys.argv[1] + '/'; Y = S + 'w2/y1/'; CUT = 54.9; T0, K = 54.95, 1.06; SHIP = 1723 / 30; END = 1799 / 30
def L(f, *a): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *a, '-i', f, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
n = int(END * SR); ig = L(S + 'wmyt/ig.m4a'); ins = wavfile.read(Y + 'ins.wav')[1]; voc = wavfile.read(Y + 'voc.wav')[1]; out = np.zeros((n, 2), np.float32)
c = int(CUT * SR); f = int(.04 * SR); out[:c + f] = ig[:c + f]; out[c:c + f] *= np.linspace(1, 0, f)[:, None]
m = ins[c - 44 * SR:].copy(); m[:f] *= np.linspace(0, 1, f)[:, None]; t = CUT + np.arange(len(m)) / SR; m *= np.interp(t, [SHIP - .05, SHIP + .45, SHIP + 1.6], [1, .35, 0])[:, None]; m = m[:n - c]; out[c:c + len(m)] += m
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', '5.24', '-i', Y + 'take.mp3', '-af', f'atempo={K}', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
sp = lambda x: np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)); old = voc[:int(10.5 * SR)].mean(1); v *= sp(old) / sp(v); v = np.tanh(v * 1.0 / .9) * .9; v[:300] *= np.linspace(0, 1, 300); a = int((T0 - .04 / K) * SR); v = v[:n - a]; out[a:a + len(v)] += v[:, None]
fx = L(S + 'ref/film_mix4.wav', '-ss', str(1.62 - .36))[:n - int(SHIP * SR)]; g = np.interp(np.arange(len(fx)) / SR, [0, .3, .8, 1.0, 1.85, 2.1, 2.45, len(fx) / SR], [.7, 1.0, .7, .28, .28, .8, .7, 0]); print('fx rms', fx.std(), 'voice rms', v.std(), 'music', m[:SR].std()); fx = fx * g[:, None] * min(3, .17 / fx.std()); a = int(SHIP * SR); out[a:a + len(fx)] += fx
wavfile.write(Y + 'raw.wav', SR, out); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', Y + 'raw.wav', '-af', 'alimiter=limit=0.93:level=false', Y + 'yt.wav'], check=True)
for q in range(50, 60): print(q, round(float(out[q * SR:(q + 1) * SR].std()), 3), end=' | ')
