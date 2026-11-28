"""Rose what-if mix: voice + ORIGINAL numpy music (hype beat, bass, pad, arp) + synthesized swish/crowd/whistle/bounces + CC0 sfx-kit.
Everything is free. Timings come from lines.json / words.json, so swapping the voice (e.g. to ElevenLabs) only needs those two files regenerated.
usage: python mix.py <voice.(wav|mp3)> <lines.json> <words.json> <out.wav>
"""
import json, os, re, subprocess, sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', 'tools'))
from sfxkit import Kit

SR = 48000
voice_p, lines_p, words_p, out_p = sys.argv[1:5]
LINES = json.load(open(lines_p)); WORDS = json.load(open(words_p))
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', voice_p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
V = np.frombuffer(raw, np.float32).reshape(-1, 2)
TOTAL = LINES[-1]['e'] + 1.0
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
BPM = 100; beat = 60 / BPM
chords = [(73.42, [146.83, 174.61, 220.0]), (58.27, [116.54, 146.83, 174.61]), (87.31, [174.61, 220.0, 261.63]), (65.41, [130.81, 164.81, 196.0])]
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
tKnee = S0[4] + wt(4, r"^knee", 0, 2.6)
energy = np.interp(t, [0, S0[3], S0[4] + 0.2, tKnee - 0.3, tKnee - 0.03, S0[6] - 0.1, S0[6] + 0.5, S0[8] - 0.2, S0[8] + 1.5, S0[10], S0[11], TOTAL], [1.0, 0.8, 0.7, 0.7, 0.0, 0.0, 0.25, 0.3, 0.9, 1.0, 1.1, 0.0])
M *= energy; M /= np.max(np.abs(M)) + 1e-9
L = M * 0.15; R = M * 0.15


def put(x, at, g=1.0):
    i0 = int(at * SR)
    if i0 >= N or i0 < 0: return
    b = min(N, i0 + len(x)); L[i0:b] += x[:b - i0] * g; R[i0:b] += x[:b - i0] * g


def bounce(at, g=0.4):
    n = int(0.14 * SR); tt = np.arange(n) / SR; put(np.sin(2 * np.pi * (95 + 70 * np.exp(-tt * 45)) * tt) * np.exp(-tt * 32), at, g)


def heart(at, g=0.5):
    for o in (0.0, 0.22):
        n = int(0.16 * SR); tt = np.arange(n) / SR; put(np.sin(2 * np.pi * 58 * tt) * np.exp(-tt * 18), at + o, g * (1 if o == 0 else 0.7))


def squeak(at, g=0.14):
    n = int(0.12 * SR); tt = np.arange(n) / SR; put(np.sin(2 * np.pi * (1800 + 900 * tt / 0.12) * tt) * np.exp(-tt * 18), at, g)


def crowd(at, dur, g=0.4):
    n = int(dur * SR); tt = np.arange(n) / SR; x = rng.standard_normal(n); x = np.convolve(x, np.ones(40) / 40, mode='same') - np.convolve(x, np.ones(400) / 400, mode='same')
    put(x * np.minimum(1, tt / 0.25) * np.exp(-np.maximum(0, tt - dur * 0.35) * 2.2) * 2.2, at, g)


kit = Kit(SR)
for s in S0[1:]: kit.place(L, R, 'whoosh-fast-soft', s, 0.30)
for at in np.arange(0.2, S0[1] - 0.2, 0.34): bounce(at, 0.30)
for rx, off, g_ in ((r"^what", 0.1, 0.45), (r"^derrick", 0.9, 0.4), (r"^never", 1.6, 0.5)): kit.place(L, R, 'impact-medium-firm', S0[0] + wt(0, rx, 0, off), g_)
kit.place(L, R, 'impact-light-firm', S0[1] + wt(1, r"^youngest", 0, 1.0), 0.4); kit.place(L, R, 'impact-light-firm', S0[1] + wt(1, r"^(22|twenty)", -1, 3.8), 0.4); kit.place(L, R, 'impact-light-firm', S0[1] + wt(1, r"^(62|sixty)", 0, 5.4), 0.45)
kit.place(L, R, 'impact-light-firm', S0[2] + wt(2, r"^(25|twenty)", 0, 0.2), 0.4); kit.place(L, R, 'impact-light-firm', S0[2] + wt(2, r"^(eight|8)", 0, 1.6), 0.4)
kit.place(L, R, 'riser-1s-soft', S0[3] + wt(3, r"^minute", 0, 4.4) - 0.8, 0.35); kit.place(L, R, 'impact-medium-soft', S0[3] + wt(3, r"^minute", 0, 4.4), 0.4)
# THE PLAY: drive, jump stop, the knee, the crowd, then only a heartbeat
tDr = S0[4] + wt(4, r"^drive", 0, 0.3); tJs = S0[4] + wt(4, r"^jump", 0, 1.4)
kit.place(L, R, 'whoosh-fast-soft', tDr, 0.4)
for q in range(4): bounce(tDr + 0.1 + q * 0.2, 0.3); squeak(tDr + 0.05 + q * 0.2)
kit.place(L, R, 'impact-medium-firm', tJs + 0.1, 0.5); squeak(tJs + 0.05, 0.2)
kit.place(L, R, 'impact-heavy-hard', tKnee, 0.65); crowd(tKnee + 0.05, 1.6, 0.5)
for q in range(5): heart(S0[5] + 0.2 + q * 0.75, 0.55 - 0.05 * q)
kit.place(L, R, 'impact-deep-soft', S0[5] + wt(5, r"^torn", 0, 0.1), 0.5)
for q in range(14): bounce(S0[6] + wt(6, r"^missed", 0, 0.3) + 0.4 + q * 0.09, 0.14)             # games crossed out
kit.place(L, R, 'faller-2s-soft', S0[6] + wt(6, r"^never", 0, 3.4) - 0.2, 0.35)
kit.place(L, R, 'cinematic-drum-big', S0[7] + wt(7, r"^miami", 0, 0.2), 0.5)
kit.place(L, R, 'riser-2s-strong', S0[8] + wt(8, r"^same", 0, 2.0) - 1.5, 0.35)
for nm in ("rose", "noah", "deng", "lebron", "wade", "bos"): kit.place(L, R, 'impact-light-soft', S0[9] + wt(9, r"^" + nm, 0, 0.5), 0.3)
kit.place(L, R, 'cinematic-drum-big', S0[10] + wt(10, r"^team", 0, 4.0), 0.5); crowd(S0[10] + wt(10, r"^player", 0, 6.0), 2.0, 0.35)
kit.place(L, R, 'impact-medium-soft', S0[11] + wt(11, r"^how", 0, 0.1), 0.4)

VL = np.zeros(N); VR = np.zeros(N); n = min(N, len(V)); VL[:n] = V[:n, 0]; VR[:n] = V[:n, 1]
env = np.convolve(np.abs(VL), np.ones(int(0.25 * SR)) / int(0.25 * SR), mode='same'); duck = 1 - 0.45 * np.clip(env / (env.max() * 0.3), 0, 1)
L = L * duck + VL; R = R * duck + VR
fo = int(0.4 * SR); L[-fo:] *= np.linspace(1, 0, fo); R[-fo:] *= np.linspace(1, 0, fo)
X = np.stack([L, R], 1).astype(np.float32)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af',
                'acompressor=threshold=-20dB:ratio=3:attack=10:release=200,loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.7:level=false', '-ar', str(SR), out_p], input=X.tobytes(), check=True)
print('mix', out_p, round(TOTAL, 2))
