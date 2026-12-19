# Free score + SFX for the Lonnie Walker short, synthesized here with numpy (no samples, no licences, no ElevenLabs).
# Cue times come from lines.json / words.json, so re-running after the real Clancy take retimes everything.
# usage: python3 sound.py out.wav [--voice voice.wav]   (with --voice the bed is ducked under the narration)
import json, sys, wave
import numpy as np

SR = 44100
HERE = __file__.rsplit('/', 1)[0] if '/' in __file__ else '.'
L = json.load(open(f'{HERE}/lines.json')); WD = json.load(open(f'{HERE}/words.json'))
TOTAL = L[-1]['e'] + 1.5
N = int(TOTAL * SR) + SR
rng = np.random.default_rng(7)
mus = np.zeros((N, 2)); sfx = np.zeros((N, 2))

def wt(word, line=None, default=None):
    for w in WD:
        if w['w'] == word and (line is None or L[line]['s'] - 0.05 <= w['s'] <= L[line]['e'] + 0.1):
            return w['s']
    return default

def add(buf, t, sig, gain=1.0, pan=0.0):
    i = int(t * SR); sig = np.asarray(sig)
    if sig.ndim == 1: sig = np.stack([sig * (1 - max(pan, 0)), sig * (1 + min(pan, 0))], 1)
    j = min(N, i + len(sig))
    if j > i: buf[i:j] += sig[: j - i] * gain

def lp(x, fc):  # one-pole low-pass
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); acc = 0.0
    for k in range(len(x)): acc = (1 - a) * x[k] + a * acc; y[k] = acc
    return y

def lpf(x, fc):  # fast FFT low-pass
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[f > fc] *= np.exp(-(f[f > fc] - fc) / (fc * 0.3)); return np.fft.irfft(X, len(x))

def hpf(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[f < fc] *= (f[f < fc] / fc) ** 2; return np.fft.irfft(X, len(x))

def env(n, a, r):
    e = np.ones(n); ka = int(a * SR); kr = int(r * SR)
    if ka: e[:ka] = np.linspace(0, 1, ka)
    if kr: e[-kr:] *= np.linspace(1, 0, kr)
    return e

hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def piano(m, dur, vel=1.0):
    n = int(dur * SR); t = np.arange(n) / SR; f = hz(m)
    s = sum((0.6 / h) * np.sin(2 * np.pi * f * h * t * (1 + 0.0004 * h)) * np.exp(-t * (1.2 + h * 0.9)) for h in range(1, 7))
    return s * np.minimum(1, t / 0.005) * env(n, 0, 0.08) * vel

def pad(ms, dur, vol=1.0):
    n = int(dur * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for m in ms:
        for d in (-0.06, 0.0, 0.07):
            ph = 2 * np.pi * hz(m) * (1 + d / 100) * t; s += (2 * ((ph / (2 * np.pi)) % 1) - 1) * 0.12
    return lpf(s, 900) * env(n, min(1.2, dur / 3), min(1.2, dur / 3)) * vol

def kick():
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 50 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)

def snare():
    n = int(0.25 * SR); t = np.arange(n) / SR
    return hpf(rng.standard_normal(n), 1500) * np.exp(-t * 18) * 0.5 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25) * 0.4

def hat():
    n = int(0.06 * SR); t = np.arange(n) / SR; return hpf(rng.standard_normal(n), 7000) * np.exp(-t * 70) * 0.25

def noise_band(dur, lo, hi):
    return hpf(lpf(rng.standard_normal(int(dur * SR)), hi), lo)

def crowd(dur, swell=0.4):
    n = int(dur * SR); t = np.arange(n) / SR; s = noise_band(dur, 300, 2500)
    mod = 0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * t + 1) * np.sin(2 * np.pi * 1.9 * t)
    return s * mod * env(n, swell, min(1.0, dur / 2))

def swish():
    n = int(0.28 * SR); t = np.arange(n) / SR; return hpf(rng.standard_normal(n), 3000) * np.sin(np.pi * t / t[-1]) ** 2 * 0.6

def whoosh(dur=0.45):
    n = int(dur * SR); t = np.arange(n) / SR; x = rng.standard_normal(n); out = np.zeros(n)
    for k in range(0, n, 2048):  # sweeping band
        seg = x[k:k + 2048]; fc = 300 + 4000 * (k / n); out[k:k + len(seg)] = lpf(seg, fc)
    return out * np.sin(np.pi * t / t[-1]) ** 1.5 * 1.4

def clippers(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sign(np.sin(2 * np.pi * 118 * t)) * 0.25 + np.sin(2 * np.pi * 236 * t) * 0.3 + hpf(rng.standard_normal(n), 2500) * 0.12
    return lpf(s, 3000) * (0.8 + 0.2 * np.sin(2 * np.pi * 9 * t)) * env(n, 0.04, 0.12)

def hit(big=1.0):  # cinematic boom
    n = int(2.2 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * (40 + 60 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2) + lpf(rng.standard_normal(n), 400) * np.exp(-t * 4) * 0.6) * big

def buzzer():
    n = int(0.8 * SR); t = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * 330 * t)) + np.sign(np.sin(2 * np.pi * 333 * t))
    return lpf(s, 2500) * 0.18 * env(n, 0.01, 0.1)

def bell(m, dur=3.0):
    n = int(dur * SR); t = np.arange(n) / SR; f = hz(m)
    return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, a, d in ((1, 0.6, 1.2), (2.76, 0.25, 2.5), (5.4, 0.12, 4), (8.9, 0.05, 6)))

def match_strike():
    n = int(0.6 * SR); t = np.arange(n) / SR; s = hpf(rng.standard_normal(n), 1200) * np.exp(-t * 6) * (rng.random(n) > 0.6)
    return lpf(s, 6000) * 0.8 + lpf(rng.standard_normal(n), 900) * np.exp(-((t - 0.25) / 0.15) ** 2) * 0.5

# ---------------- cue times ----------------
S = lambda i: L[i]['s']; E = lambda i: L[i]['e']
t_hair = wt('hair', 0, 2.0); t_stun = wt('stunned', 1, 7.4); t_off6 = wt('off', 6, 30.9); t_fourth = wt('fourth', 8, 38.7)
t_go = wt('go-ahead', 9, 42.5); t_lonnie = wt('lonnie', 10, 48.7); t_lit = wt('lit', 12, 56.0); t_candle = wt('candle', 12, 55.3)

# ---------------- score ----------------
BPM = 76; beat = 60 / BPM
prog = [(57, [57, 60, 64]), (53, [53, 57, 60]), (48, [48, 52, 55]), (55, [55, 59, 62])]  # Am F C G
def chords(t0, t1, vol, arp=True, padv=0.5, octv=0):
    t = t0; k = 0
    while t < t1 - 0.2:
        root, ch = prog[k % 4]; bar = 4 * beat; dur = min(bar, t1 - t)
        add(mus, t, pad([m + octv for m in ch] + [root - 12], dur + 0.6), vol * padv)
        if arp:
            for j in range(8):
                tt = t + j * beat / 2
                if tt < t1: add(mus, tt, piano(ch[[0, 1, 2, 1][j % 4]] + 12 + octv, 1.4, 0.8 if j % 4 == 0 else 0.55), vol * 0.5, pan=(-0.3 if j % 2 else 0.3))
        t += bar; k += 1

# hook: low pulse under the clippers, then the flash-forward lift
for k in range(int(S(1) / beat)): add(mus, k * beat, kick(), 0.35)
add(mus, 0, pad([45, 52], S(1) + 0.5), 0.35)
chords(S(1), S(2), 0.8, arp=True, padv=0.6)
# childhood: sparse piano, quiet
chords(S(2), S(4), 0.55, arp=True, padv=0.35)
# draft + potential: a little brighter, then sinks at "never"
chords(S(4), wt('never', 5, 26.0), 0.75, arp=True, padv=0.5, octv=0)
add(mus, wt('never', 5, 26.0), pad([45, 48, 52], E(5) - wt('never', 5, 26.0) + 0.6), 0.45)
# 2020: held chord, rises into the mask coming off
add(mus, S(6), pad([57, 60, 64, 69], E(6) - S(6) + 0.8), 0.55)
# Game 4: tension (low drone + ticking hats), drums from Q4
add(mus, S(7), pad([45, 52], t_fourth - S(7) + 0.3), 0.5)
for k in range(int((t_fourth - S(7)) / (beat / 2))): add(mus, S(7) + k * beat / 2, hat(), 0.7)
t = t_fourth; k = 0
while t < S(10) - 0.1:
    if k % 4 == 0: add(mus, t, kick(), 0.9)
    if k % 4 == 2: add(mus, t, snare(), 0.6)
    add(mus, t, hat(), 0.5); t += beat / 2; k += 1
chords(t_fourth, S(10), 0.8, arp=True, padv=0.7, octv=0)
# LeBron: the lift (major, open)
chords(S(10), S(12), 0.75, arp=True, padv=0.7, octv=12)
# candle: near silence, then one bell when it lights, then a soft resolve
add(mus, S(12), pad([57, 64], t_lit - S(12) + 0.2), 0.25)
add(mus, t_lit, bell(69, 3.5), 0.5); add(mus, t_lit + 0.05, pad([45, 57, 60, 64], TOTAL - t_lit), 0.45)

# ---------------- SFX ----------------
add(sfx, 0.0, clippers(t_hair + 0.3), 0.55)
add(sfx, t_hair, whoosh(0.4), 0.35)
add(sfx, S(1) - 0.2, whoosh(), 0.4); add(sfx, S(1), crowd(E(1) - S(1) + 0.3, 0.3), 0.18)
s0 = S(1) - 0.15; add(sfx, t_stun - 0.6 + 1.045, swish(), 0.9); add(sfx, t_stun, hit(0.9), 0.55); add(sfx, t_stun + 0.3, crowd(2.0, 0.05), 0.45)
add(sfx, S(4), crowd(1.2, 0.05), 0.1)  # draft camera flashes room tone
add(sfx, wt('picked', 4, 20.0), hit(0.4), 0.3)
add(sfx, t_off6 - 1.0, clippers(1.3), 0.5); add(sfx, t_off6, hit(0.6), 0.45)
add(sfx, S(7) - 0.2, whoosh(), 0.35); add(sfx, S(7), crowd(t_fourth - S(7), 0.5), 0.12)
add(sfx, t_fourth - 0.05, buzzer(), 0.7); add(sfx, t_fourth, hit(1.0), 0.6)
s9 = S(9) - 0.15
for k in range(3):
    tb = s9 + 0.71 + k * 0.75
    if tb < t_go: add(sfx, tb, swish(), 0.9); add(sfx, tb, crowd(0.9, 0.05), 0.3)
add(sfx, S(9), crowd(t_go - S(9) + 0.3, 0.2), 0.22)
tg = t_go + 1.235; add(sfx, tg, swish(), 1.0); add(sfx, t_go + 1.0, hit(1.2), 0.7); add(sfx, t_go + 1.0, crowd(3.2, 0.05), 0.6)
add(sfx, t_lonnie, hit(0.5), 0.35)
add(sfx, t_lit - 0.45, match_strike(), 0.9)

# ---------------- mix ----------------
def norm(x, peak): m = np.max(np.abs(x)); return x * (peak / m) if m > 0 else x
mus = norm(mus, 0.55); sfx = norm(sfx, 0.7)
bed = mus + sfx
if '--voice' in sys.argv:
    vw = wave.open(sys.argv[sys.argv.index('--voice') + 1]); v = np.frombuffer(vw.readframes(vw.getnframes()), np.int16).astype(float) / 32768
    if vw.getnchannels() == 2: v = v.reshape(-1, 2).mean(1)
    if vw.getframerate() != SR: v = np.interp(np.arange(int(len(v) * SR / vw.getframerate())) * vw.getframerate() / SR, np.arange(len(v)), v)
    v = np.pad(v, (0, max(0, N - len(v))))[:N]; ve = lpf(np.abs(v), 4); duck = 1 - 0.55 * np.clip(ve / (ve.max() * 0.15 + 1e-9), 0, 1)
    bed = bed * duck[:, None] * 0.5 + np.stack([v, v], 1)
out = np.tanh(bed * 1.1) * 0.9
out = (np.clip(out, -1, 1) * 32767).astype(np.int16)
w = wave.open(sys.argv[1], 'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out[: int(TOTAL * SR)].tobytes()); w.close()
print('ok', round(TOTAL, 2))
