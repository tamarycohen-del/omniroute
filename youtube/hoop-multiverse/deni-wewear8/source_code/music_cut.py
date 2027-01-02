# cuts 59.9 s out of a licensed track so its accents fall on the film's big moments. usage: music_cut.py <track.mp3> <from s> <to s> <out.wav>
import sys, subprocess, re, numpy as np
from scipy.io import wavfile
SR = 48000; N = int(59.9 * SR); src = open('score_choice.py').read(); g = {}
i = src.index('SEG=(('); exec(src[i:src.index('DROP=', i)], g); M = g['M']
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
h = 480; e = np.sqrt((x[:len(x) // h * h].mean(1).reshape(-1, h) ** 2).mean(1)); L = np.log(e + 1e-3); on = np.maximum(0, L[8:] - L[:-8]); on = np.convolve(on, np.ones(5) / 5, 'same')
HIT = [(1.7, 1), (103.13, 2), (22.62, 2), (28.68, 1), (31.85, 1.5), (35.05, 1), (200.0, 1.5), (50.3, 3), (57.87, 1.5)]
lo, hi = float(sys.argv[2]), float(sys.argv[3]); best = max(np.arange(lo, hi, .02), key=lambda o: sum(w * on[max(0, int((o + M(t)) * 100) - 7):][:9].max(initial=0) for t, w in HIT))
print('from', round(best, 2), 'hits', [(round(M(t), 1), round(float(on[int((best + M(t)) * 100) - 7:][:9].max(initial=0)), 2)) for t, w in HIT], 'typical', round(float(np.percentile(on, 80)), 2))
y = x[int(best * SR):][:N].copy(); y = np.pad(y, ((0, N - len(y)), (0, 0))); t = np.arange(N) / SR; a, b = M(300.02), M(301.0)  # the music stops for the onions
y *= (1 - .97 * np.clip((t - a) / .06, 0, 1) * np.clip((b - t) / .03, 0, 1))[:, None]; y[:480] *= np.linspace(0, 1, 480)[:, None]; k = int(1.1 * SR); y[-k:] *= np.linspace(1, 0, k)[:, None] ** 1.5
wavfile.write(sys.argv[4], SR, (np.clip(y / np.abs(y).max(), -1, 1) * 32700).astype(np.int16))
