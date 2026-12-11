"""Tatum mix: narration + music pad + light beat + CC0 hits."""
import json, os, re, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', 'tools'))
from sfxkit import Kit
SR = 48000; HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets')
LINES = json.load(open(os.path.join(HERE, 'lines.json'))); WORDS = json.load(open(os.path.join(HERE, 'words.json'))); out_p = sys.argv[1]
TOTAL = LINES[-1]['e'] + 0.6; N = int(TOTAL * SR); t = np.arange(N) / SR
dec = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
V = np.zeros((N, 2)); x = dec(os.path.join(A, 'voice.wav')); V[:min(N, len(x))] = x[:N]
# real broadcast clip: 2017 draft call "The Boston Celtics select Jayson Tatum" (assets/sfx/draft_call.wav), placed at clips.json['draft']
CL = json.load(open(os.path.join(HERE, 'clips.json')))
if 'draft' in CL:
    c = dec(os.path.join(A, 'sfx', 'draft_call.wav'))[:int(4.3 * SR)] * 0.9
    f = int(0.08 * SR); c[:f] *= np.linspace(0, 1, f)[:, None]; c[-f:] *= np.linspace(1, 0, f)[:, None]
    i0 = int(CL['draft'] * SR); V[i0:i0 + len(c)] += c[:N - i0]
S = np.zeros((N, 2)); x = dec(os.path.join(A, 'song.wav')); S[:min(N, len(x))] = x[:N]
# soft pad: Am - F - C - G, slow, under the narration only
M = np.zeros(N); bar = 3.2; ch = [(110.0, [220.0, 261.6, 329.6]), (87.3, [174.6, 220.0, 261.6]), (130.8, [196.0, 261.6, 329.6]), (98.0, [196.0, 246.9, 293.7])]
for k in range(int(TOTAL / bar) + 1):
    r, tri = ch[k % 4]; i0 = int(k * bar * SR); i1 = min(N, int((k + 1) * bar * SR))
    if i0 >= N: break
    tt = t[i0:i1] - k * bar; env = np.minimum(1, tt / 0.8) * np.minimum(1, (bar - tt) / 0.8)
    M[i0:i1] += 0.25 * np.sin(2 * np.pi * r * tt) * env
    for j, f in enumerate(tri):
        a0 = int((k * bar + j * 0.4) * SR); n = int(2.2 * SR)
        if a0 + n < N: xx = np.arange(n) / SR; M[a0:a0 + n] += 0.12 * np.sin(2 * np.pi * f * xx) * np.exp(-xx * 1.6)
S0 = [l['s'] for l in LINES]
pad_env = np.interp(t, [0, 0.4, TOTAL - 0.6, TOTAL], [0.6, 1, 1, 0]) * np.where((t > LINES[6]['s']) & (t < LINES[6]['e'] + 0.2), 0.15, 1.0)
# soft kick + hat pulse at 92 bpm (no voice, so the music carries it); drops out in the memory part
beat = 60 / 92; KB = np.zeros(N)
for k in range(int(TOTAL / beat)):
    i0 = int(k * beat * SR); n = int(0.18 * SR); xx = np.arange(n) / SR
    if i0 + n >= N: break
    KB[i0:i0 + n] += np.sin(2 * np.pi * (55 + 60 * np.exp(-xx * 30)) * xx) * np.exp(-xx * 18) * (1.0 if k % 2 == 0 else 0.55)
    h0 = int((k + 0.5) * beat * SR); hn = int(0.04 * SR)
    if h0 + hn < N: KB[h0:h0 + hn] += np.random.RandomState(k).randn(hn) * np.exp(-np.arange(hn) / SR * 90) * 0.12
quiet = (t > LINES[5]['s']) & (t < LINES[6]['s'])
KB = KB / (np.abs(KB).max() + 1e-9) * 0.05 * np.where(quiet, 0.0, 1.0)
M = M / (np.abs(M).max() + 1e-9) * 0.07 * pad_env
L = S[:, 0] + M + KB; R = S[:, 1] + M + KB
kit = Kit(SR)
def wt(i, rx, d):
    a = LINES[i]['s'] - 0.05; b = LINES[i + 1]['s'] if i + 1 < len(LINES) else 1e9
    m = [w for w in WORDS if a <= w['s'] < b and re.match(rx, w['w'], re.I)]
    return m[0]['s'] if m else LINES[i]['s'] + d
kit.place(L, R, 'impact-deep-soft', 0.05, 0.45)
kit.place(L, R, 'impact-medium-firm', wt(0, r'^realistic', 2.4), 0.45)
kit.place(L, R, 'impact-medium-firm', wt(0, r'^big', 3.6), 0.45)
kit.place(L, R, 'impact-light-firm', wt(1, r'^tie', 3.0), 0.4)
kit.place(L, R, 'impact-light-firm', wt(3, r'^nba', 0.8), 0.3)
kit.place(L, R, 'impact-light-firm', wt(4, r'^pick', 1.0), 0.3)
kit.place(L, R, 'impact-light-firm', wt(4, r'^laughed', 4.4), 0.3)
kit.place(L, R, 'impact-light-firm', wt(5, r'^never', 3.2), 0.25)
kit.place(L, R, 'impact-deep-soft', LINES[6]['s'], 0.5)
kit.place(L, R, 'impact-light-firm', wt(7, r'^how', 3.2), 0.35)
kit.place(L, R, 'impact-medium-firm', wt(8, r'^forgot', 4.0), 0.4)
kit.place(L, R, 'impact-light-firm', wt(9, r'^learned', 2.2), 0.3)
kit.place(L, R, 'impact-medium-firm', wt(10, r'^number', 4.5), 0.35)
kit.place(L, R, 'impact-medium-firm', wt(10, r'^two$', 5.8), 0.35)
kit.place(L, R, 'impact-medium-firm', wt(10, r'^title', 7.3), 0.4)
kit.place(L, R, 'impact-medium-firm', wt(11, r'^million', 2.4), 0.45)
kit.place(L, R, 'impact-light-firm', LINES[12]['s'], 0.3)
env = np.convolve(np.abs(V[:, 0]), np.ones(int(0.25 * SR)) / int(0.25 * SR), mode='same'); duck = 1 - 0.35 * np.clip(env / (env.max() * 0.25 + 1e-9), 0, 1)
L = L * duck + V[:, 0] * 1.2; R = R * duck + V[:, 1] * 1.2
fo = int(0.35 * SR); L[-fo:] *= np.linspace(1, 0, fo); R[-fo:] *= np.linspace(1, 0, fo)
X = np.stack([L, R], 1).astype(np.float32)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'acompressor=threshold=-20dB:ratio=2.5:attack=15:release=250,loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.7:level=false', '-ar', str(SR), out_p], input=X.tobytes(), check=True)
print('mix', out_p, round(TOTAL, 2))
