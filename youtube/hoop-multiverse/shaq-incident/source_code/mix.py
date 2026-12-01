"""Shaq Jupiter 2011 mix: voice + ORIGINAL numpy music (hype beat, bass, pad, arp) + synthesized swish/crowd/whistle/bounces + CC0 sfx-kit.
Everything is free. Timings come from lines.json / words.json, so swapping the voice (e.g. to ElevenLabs) only needs those two files regenerated.
usage: python mix.py <voice.(wav|mp3)> <lines.json> <words.json> <out.wav>
"""
import json, os, re, subprocess, sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', 'tools'))
from sfxkit import Kit

SR = 48000
lines_p, words_p, out_p = sys.argv[1:4]; voice_p = sys.argv[4] if len(sys.argv) > 4 else None
LINES = json.load(open(lines_p)); WORDS = json.load(open(words_p))
TOTAL = 50.0
N = int(TOTAL * SR); t = np.arange(N) / SR
rng = np.random.default_rng(11)
S0 = [0.0] + [l['s'] for l in LINES[1:]]           # shot starts
ST = lambda i, u=0.0: S0[i] + u                      # time inside shot i
def wt(i, rx, nth=0, dflt=0.0):
    a = LINES[i]['s'] - 0.05; b = LINES[i + 1]['s'] if i + 1 < len(LINES) else 1e9
    ms = [w for w in WORDS if a <= w['s'] < b and re.match(rx, w['w'], re.I)]
    if not ms or (nth >= 0 and len(ms) <= nth): return dflt
    return ms[nth]['s'] - S0[i]





# ---------------- music: Dm - Bb - F - C, kick/clap/hat, sub bass, pad, arp; drops out for the injury, comes back for the "what if" ----------------
BPM = 96; beat = 60 / BPM
chords = [(82.41, [164.81, 196.0, 246.94]), (65.41, [130.81, 164.81, 196.0]), (55.0, [110.0, 130.81, 164.81]), (61.74, [123.47, 155.56, 185.0])]
M = np.zeros(N); bar = beat * 4
for k in range(int(TOTAL / bar) + 1):
    root, tri = chords[k % 4]; i0 = int(k * bar * SR); i1 = min(N, int((k + 1) * bar * SR))
    if i0 >= N: break
    tt = t[i0:i1] - k * bar; env = np.minimum(1, tt / 0.05) * np.minimum(1, (bar - tt) / 0.1)
    M[i0:i1] += 0.55 * np.sin(2 * np.pi * root * tt) * env
    for f in tri: M[i0:i1] += 0.10 * (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 2.003 * tt)) * env
    for j in range(8):
        a0 = int((k * bar + j * beat / 2) * SR); n = int(0.22 * SR)
        if a0 + n >= N: break
        f = tri[j % 3] * (2 if j % 4 == 3 else 1); x = np.arange(n) / SR
        M[a0:a0 + n] += 0.12 * np.sign(np.sin(2 * np.pi * f * x)) * np.exp(-x * 14) * 0.5 + 0.10 * np.sin(2 * np.pi * f * 2 * x) * np.exp(-x * 12)
for q in range(int(TOTAL / beat) + 1):
    at = q * beat; i0 = int(at * SR)
    if i0 >= N: break
    n = int(0.3 * SR); tt = np.arange(n) / SR; b = min(N, i0 + n)
    M[i0:b] += 0.95 * (np.sin(2 * np.pi * (52 + 100 * np.exp(-tt * 28)) * tt) * np.exp(-tt * 8))[:b - i0]
    if q % 2 == 1:
        nn = int(0.14 * SR); cl = rng.standard_normal(nn) * np.exp(-np.arange(nn) / nn * 7); bb = min(N, i0 + nn); M[i0:bb] += 0.22 * np.diff(np.concatenate([[0], cl]))[:bb - i0]
    for h in (0, 1):
        hi = i0 + int(h * beat / 2 * SR); nn = int(0.05 * SR)
        if hi + nn < N: hat = rng.standard_normal(nn) * np.exp(-np.arange(nn) / nn * 7); M[hi:hi + nn] += (0.07 if h == 0 else 0.12) * np.diff(np.concatenate([[0], hat]))
kit = Kit(SR)
tK = S0[3] + wt(3, r"^keis", 0, 0.2); tW = S0[6] + wt(6, r"^wait", 0, 4.0)
energy = np.interp(t, [0, S0[1] - 0.1, S0[1], S0[2], S0[3] - 0.1, tK, S0[4] - 0.1, S0[4] + 0.3, S0[5] - 0.2, S0[5] + 0.3, S0[6] + 0.5, tW - 0.1, tW, S0[7], TOTAL], [0.9, 0.9, 0.45, 0.3, 0.25, 0.25, 0.3, 0.9, 0.9, 0.2, 0.15, 0.1, 0.0, 0.2, 0.3])
M *= energy; M /= np.max(np.abs(M)) + 1e-9
L = M * 0.15; R = M * 0.15
def put(x, at, g=1.0):
    i0 = int(at * SR)
    if i0 >= N or i0 < 0: return
    b = min(N, i0 + len(x)); L[i0:b] += x[:b - i0] * g; R[i0:b] += x[:b - i0] * g


def beep(at, f=880, dur=0.16, g=0.12):
    n = int(dur * SR); tt = np.arange(n) / SR; put(np.sign(np.sin(2 * np.pi * f * tt)) * np.exp(-tt * 6) * np.minimum(1, tt / 0.005), at, g)


def crowd(at, dur, g=0.4):
    n = int(dur * SR); tt = np.arange(n) / SR; x = rng.standard_normal(n); x = np.convolve(x, np.ones(40) / 40, mode='same') - np.convolve(x, np.ones(400) / 400, mode='same')
    put(x * np.minimum(1, tt / 0.25) * np.exp(-np.maximum(0, tt - dur * 0.35) * 2.2) * 2.2, at, g)


def hum(at, dur, f=55, g=0.3):
    n = int(dur * SR); tt = np.arange(n) / SR; put((np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * f * 1.5 * tt)) * np.minimum(1, tt / 0.3) * np.minimum(1, (dur - tt) / 0.3), at, g)


def static(at, dur, g=0.2, fade=0.2):
    n = int(dur * SR); tt = np.arange(n) / SR; x = rng.standard_normal(n); x = np.convolve(x, np.ones(6) / 6, mode='same') * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 13 * tt)))
    put(x * np.minimum(1, tt / fade) * np.minimum(1, (dur - tt) / fade), at, g)



for s_ in S0[1:]: kit.place(L, R, 'whoosh-fast-soft', s_, 0.25)
kit.place(L, R, 'impact-heavy-hard', S0[0] + 0.1, 0.7); static(S0[0], 0.5, 0.15); crowd(S0[0] + 0.4, 3.0, 0.35); kit.place(L, R, 'impact-heavy-hard', S0[0] + 3.4, 0.8); kit.place(L, R, 'faller-2s-soft', S0[0] + 3.55, 0.4)
tS = S0[1] + wt(1, r"^shaquille", 0, 0.2); kit.place(L, R, 'riser-1s-soft', tS - 0.8, 0.4); kit.place(L, R, 'impact-heavy-hard', tS + 0.1, 0.7); kit.place(L, R, 'cinematic-drum-big', tS + 0.15, 0.4)
static(S0[2], 2.0, 0.12, 0.4); hum(S0[2], 2.2, 60, 0.35); kit.place(L, R, 'impact-deep-soft', S0[2] + 2.0, 0.6); crowd(S0[2] + 2.0, 1.2, 0.2)
kit.place(L, R, 'riser-1s-soft', tK - 1.0, 0.4); kit.place(L, R, 'impact-deep-soft', tK, 0.55)
a = S0[3]
while a < S0[5]:
    beep(a, 880, 0.18, 0.08); beep(a + 0.3, 660, 0.18, 0.08); a += 0.6
kit.place(L, R, 'impact-medium-firm', S0[4] + 0.15, 0.5); static(S0[4], 0.6, 0.15); crowd(S0[4] + 3.0, 3.0, 0.35); kit.place(L, R, 'impact-medium-firm', S0[4] + 6.8, 0.4); kit.place(L, R, 'riser-1s-soft', S0[4] + 8.3, 0.4); kit.place(L, R, 'impact-heavy-hard', S0[4] + 9.2, 0.85); kit.place(L, R, 'faller-2s-soft', S0[4] + 9.35, 0.4)
for i_ in range(6): kit.place(L, R, 'impact-heavy-hard' if i_ % 2 else 'impact-medium-firm', S0[5] + 0.8 + i_ * 1.0, 0.6)
static(S0[6], 0.8, 0.15); kit.place(L, R, 'impact-light-firm', S0[6] + 0.6, 0.4)
kit.place(L, R, 'riser-1s-soft', tW - 1.0, 0.45); hum(tW, 2.5, 38, 0.5); kit.place(L, R, 'impact-heavy-hard', tW, 0.8); kit.place(L, R, 'faller-2s-soft', tW + 0.2, 0.5)
tF = S0[7] + 1.0; kit.place(L, R, 'cinematic-drum-big', tF, 0.6); kit.place(L, R, 'impact-heavy-hard', tF + 0.5, 0.7); hum(S0[7], 4.0, 41, 0.3)
if voice_p:
    VV = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', voice_p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
    VL = np.zeros(N); VR = np.zeros(N); n_ = min(N, len(VV)); VL[:n_] = VV[:n_, 0]; VR[:n_] = VV[:n_, 1]
    env = np.convolve(np.abs(VL), np.ones(int(0.2 * SR)) / int(0.2 * SR), mode='same'); duck = 1 - 0.55 * np.clip(env / (env.max() * 0.25), 0, 1)
    L = L * duck + VL * 1.0; R = R * duck + VR * 1.0
fo = int(0.4 * SR); L[-fo:] *= np.linspace(1, 0, fo); R[-fo:] *= np.linspace(1, 0, fo)
X = np.stack([L, R], 1).astype(np.float32)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af',
                'acompressor=threshold=-20dB:ratio=3:attack=10:release=200,loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.7:level=false', '-t', '50', '-ar', str(SR), out_p], input=X.tobytes(), check=True)
print('mix', out_p, round(TOTAL, 2))
