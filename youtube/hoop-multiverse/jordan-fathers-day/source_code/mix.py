"""Free sound: every effect is synthesised here (no downloads, no music). Usage: python3 mix.py <dir with voice.wav + cues.json> -> voice_sfx.wav"""
import json, sys, wave, numpy as np
from scipy.signal import butter, sosfilt
D = sys.argv[1] + '/'; SR = 48000; rng = np.random.default_rng(7)
w = wave.open(D + 'voice.wav'); V = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32767; w.close()
J = json.load(open(D + 'cues.json')); N = int(J['total'] * SR); V = np.pad(V, (0, max(0, N - len(V))))[:N]; X = np.zeros(N)
T = lambda d: np.arange(int(d * SR)) / SR
bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def nz(d): return rng.standard_normal(int(d * SR))
def whoosh(): t = T(.34); return bp(nz(.34), 350, 2600) * np.sin(np.pi * t / .34) ** 2 * 1.3
def boom(): t = T(.9); return np.sin(2 * np.pi * (62 * t - 14 * t * t)) * np.exp(-t * 4.5) + bp(nz(.9), 60, 400) * np.exp(-t * 18) * .8
def hit(): t = T(.3); return np.sin(2 * np.pi * (110 * t - 90 * t * t)) * np.exp(-t * 15) + bp(nz(.3), 900, 5000) * np.exp(-t * 55) * .6
def pop(): t = T(.08); return np.sin(2 * np.pi * (900 * t - 2500 * t * t)) * np.exp(-t * 50) * .6
def bounce(): t = T(.2); return np.sin(2 * np.pi * (135 * t - 120 * t * t)) * np.exp(-t * 24) * .9 + bp(nz(.2), 300, 1500) * np.exp(-t * 90) * .5
def clank(): t = T(.5); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, a, k in ((417, .5, 9), (1093, .35, 12), (1741, .25, 16), (2630, .15, 22))) + bp(nz(.5), 1500, 6000) * np.exp(-t * 80) * .5
def swish(): t = T(.28); return bp(nz(.28), 2200, 8000) * np.sin(np.pi * t / .28) ** 1.5 * .9
def paper(): t = T(.3); return bp(nz(.3), 1500, 9000) * (np.sin(np.pi * t / .3) ** 2) * (1 + .6 * np.sin(2 * np.pi * 45 * t)) * .8
def tick(): t = T(.04); return bp(nz(.04), 1800, 7000) * np.exp(-t * 140) * .8
def heart(): t = T(.75); b = lambda s, a: np.where(t > s, np.sin(2 * np.pi * 52 * (t - s)) * np.exp(-np.clip(t - s, 0, 9) * 17) * a, 0); return b(0, 1.) + b(.24, .75)
def bell(): t = T(2.2); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, a, k in ((523.25, .4, 2.2), (1046.5, .18, 3.4), (1568, .08, 5)))
F = dict(whoosh=whoosh, boom=boom, hit=hit, pop=pop, bounce=bounce, clank=clank, swish=swish, paper=paper, tick=tick, heart=heart, bell=bell)
for n, at, g in J['sfx']:
    s = F[n]() * g; p = max(0, int(at * SR)); s = s[:max(0, N - p)]; X[p:p + len(s)] += s
base = bp(rng.standard_normal(N), 250, 1800); wob = 1 + .25 * np.interp(np.arange(N), np.linspace(0, N, 90), rng.standard_normal(90)); C = np.zeros(N)   # crowd bed, only in the arena shots
for a, b, g in J['crowd']:
    i, j = int(a * SR), min(N, int(b * SR)); e = np.ones(j - i); f = min(int(.06 * SR), (j - i) // 2); e[:f] = np.linspace(0, 1, f); e[-f:] = np.linspace(1, 0, f); C[i:j] += e * g
X = X * .30 + base * wob * C * .10
vr = np.sqrt(np.mean(V[np.abs(V) > .01] ** 2)); V = V * (.16 / vr); M = V + X * .75; M = np.tanh(M * 1.05)
o = wave.open(D + 'voice_sfx.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(M, -1, 1) * 32000).astype(np.int16).tobytes()); o.close()
print('mix', round(N / SR, 2), 'voice rms', round(float(np.sqrt(np.mean(V[np.abs(V) > .01] ** 2))), 3), 'sfx rms', round(float(np.sqrt(np.mean((X * .75) ** 2))), 3), 'peak', round(float(np.abs(M).max()), 2))
