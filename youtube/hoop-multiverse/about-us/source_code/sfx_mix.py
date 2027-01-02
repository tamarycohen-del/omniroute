"""Synthesizes free SFX (whoosh/hit/pop/click/ding/boom; generated here, no downloads) at the cue times from au.html window.sfx(),
mixes them under voice_free.wav (scratchpad) -> voice_sfx.wav. Usage: python3 sfx_mix.py <sfx.json>"""
import json, sys, wave, numpy as np
S = '/tmp/claude-0/s/799467672445/scratchpad/about/'; SR = 48000; rng = np.random.default_rng(3)
w = wave.open(S + 'voice_free.wav'); V = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32767; w.close()
t = lambda d: np.arange(int(d * SR)) / SR
def lp(x, a):  # one-pole low-pass with per-sample coefficient
    y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s += a[i] * (x[i] - s); y[i] = s
    return y
def whoosh():
    tt = t(0.4); n = rng.standard_normal(len(tt)); env = np.sin(np.pi * tt / 0.4) ** 2; a = 0.02 + 0.25 * env
    return lp(n, a) * env * 0.9
def hit():
    tt = t(0.35); return (np.sin(2 * np.pi * (90 - 40 * tt) * tt) * np.exp(-tt * 14) + rng.standard_normal(len(tt)) * np.exp(-tt * 60) * 0.35) * 0.9
def boom():
    tt = t(0.8); return np.sin(2 * np.pi * (60 - 25 * tt) * tt) * np.exp(-tt * 5) * 1.0
def pop():
    tt = t(0.07); return np.sin(2 * np.pi * (1100 - 5000 * tt) * tt) * np.exp(-tt * 55) * 0.5
def click():
    tt = t(0.04); return (np.sin(2 * np.pi * 2200 * tt) * np.exp(-tt * 150) + rng.standard_normal(len(tt)) * np.exp(-tt * 300) * 0.4) * 0.6
def ding():
    tt = t(0.7); return (np.sin(2 * np.pi * 1318 * tt) + 0.5 * np.sin(2 * np.pi * 1976 * tt)) * np.exp(-tt * 6) * 0.35
def tap():
    return np.concatenate([hit() * 2.4, np.zeros(1)])
F = dict(tap=tap, whoosh=whoosh, hit=hit, boom=boom, pop=pop, click=click, ding=ding); X = np.zeros_like(V)
for name, at in json.load(open(sys.argv[1])):
    s = F[name](); p = int(max(at, 0) * SR); X[p:p + len(s)] += s[:max(len(X) - p, 0)]
vr = np.sqrt(np.mean(V[V != 0] ** 2)); xr = np.sqrt(np.mean(X[np.abs(X) > 1e-3] ** 2)); X *= (vr * 0.5) / xr   # SFX about half the voice level
M = V + X; M /= max(1.0, np.abs(M).max() / 0.95)
o = wave.open(S + 'voice_sfx.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((M * 32767).astype(np.int16).tobytes()); o.close(); print('ok', round(len(M) / SR, 2))
