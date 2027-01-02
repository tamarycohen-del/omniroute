"""Durant mix: Clancy narration + a slow, soft piano-like pad (C - G - Am - F; no beat, no song) + a few soft CC0 hits.
The pad sits ~20 dB under the voice, ducks while he talks and comes up for the silent end card."""
import json, os, re, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', 'tools'))
from sfxkit import Kit
SR = 48000; HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets')
LINES = json.load(open(os.path.join(HERE, 'lines.json'))); WORDS = json.load(open(os.path.join(HERE, 'words.json'))); out_p = sys.argv[1]
TOTAL = LINES[-1]['e'] + 2.4; N = int(TOTAL * SR); t = np.arange(N) / SR
dec = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
V = np.zeros((N, 2)); x = dec(os.path.join(A, 'voice.wav')); V[:min(N, len(x))] = x[:N]
M = np.zeros(N); bar = 4.0
ch = [(65.4, [261.6, 329.6, 392.0]), (98.0, [246.9, 293.7, 392.0]), (110.0, [261.6, 329.6, 440.0]), (87.3, [261.6, 349.2, 440.0])]
for k in range(int(TOTAL / bar) + 1):
    r, tri = ch[k % 4]; i0 = int(k * bar * SR); i1 = min(N, int((k + 1) * bar * SR))
    if i0 >= N: break
    tt = t[i0:i1] - k * bar; env = np.minimum(1, tt / 1.0) * np.minimum(1, (bar - tt) / 1.0)
    M[i0:i1] += 0.22 * np.sin(2 * np.pi * r * tt) * env
    for j, f in enumerate(tri + [tri[1] * 2]):
        a0 = int((k * bar + j * 0.5) * SR); n = int(3.0 * SR)
        if a0 + n < N: xx = np.arange(n) / SR; M[a0:a0 + n] += 0.1 * (np.sin(2 * np.pi * f * xx) + 0.3 * np.sin(4 * np.pi * f * xx)) * np.exp(-xx * 1.3)
M = M / (np.abs(M).max() + 1e-9) * 0.09 * np.interp(t, [0, 0.5, TOTAL - 1.0, TOTAL], [0.5, 1, 1, 0])
L = M.copy(); R = M.copy()
if os.environ.get('MUSIC'):  # optional real music bed (kept out of the repo): MUSIC=<file> OFFSET=<s>; level ~16 dB under the voice
    mx = dec(os.environ['MUSIC']); o = int(float(os.environ.get('OFFSET', '0')) * SR); mx = mx[o:o + N]; mm = np.zeros((N, 2)); mm[:len(mx)] = mx
    vr = np.sqrt(np.mean(V[np.abs(V[:, 0]) > 0.01] ** 2)) if (np.abs(V[:, 0]) > 0.01).any() else 0.1; mr = np.sqrt(np.mean(mm ** 2)) + 1e-9
    mm *= (vr * 10 ** (-float(os.environ.get('MDB', '15')) / 20) / mr) * np.interp(t, [0, 1.0, TOTAL - 1.5, TOTAL], [0, 1, 1, 0])[:, None]; L = mm[:, 0].copy(); R = mm[:, 1].copy()
kit = Kit(SR)
def wt(rx, d):
    m = [w for w in WORDS if re.match(rx, w['w'], re.I)]
    return m[0]['s'] if m else d
kit.place(L, R, 'impact-deep-soft', wt(r'^broke$', 5.1), 0.4)
kit.place(L, R, 'impact-light-firm', wt(r'^mvp$', 11.0), 0.25)
kit.place(L, R, 'impact-deep-soft', wt(r'^breaks$', 32.3), 0.35)
kit.place(L, R, 'impact-deep-soft', wt(r"^you're$", 53.5), 0.45)
env = np.convolve(np.abs(V[:, 0]), np.ones(int(0.25 * SR)) / int(0.25 * SR), mode='same'); duck = 1 - 0.45 * np.clip(env / (env.max() * 0.25 + 1e-9), 0, 1)
L = L * duck + V[:, 0] * 1.2; R = R * duck + V[:, 1] * 1.2
fo = int(0.8 * SR); L[-fo:] *= np.linspace(1, 0, fo); R[-fo:] *= np.linspace(1, 0, fo)
X = np.stack([L, R], 1).astype(np.float32)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'acompressor=threshold=-20dB:ratio=2.5:attack=15:release=250,loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.7:level=false', '-ar', str(SR), out_p], input=X.tobytes(), check=True)
print('mix', out_p, round(TOTAL, 2))
