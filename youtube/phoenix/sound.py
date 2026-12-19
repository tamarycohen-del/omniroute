"""Free synthesized sound for phoenix2 (no downloads). Cues follow TREATMENT.md; the hero roar at 4.8 s is the loudest hit."""
import numpy as np, wave, sys
SR = 48000; D = 10.0; N = int(D * SR); rng = np.random.default_rng(5); X = np.zeros(N)
t = np.arange(N) / SR
def lp(x, a):  # one-pole low-pass, a can be array
    a = np.broadcast_to(a, x.shape); y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s += a[i] * (x[i] - s); y[i] = s
    return y
def put(sig, at, gain=1.0):
    p = int(at * SR); n = min(len(sig), N - p); X[p:p + n] += sig[:n] * gain
def seg(d): return np.arange(int(d * SR)) / SR
# 1 rumble rising 0-0.85, cut dead (silence before the burst)
u = seg(0.85); r = lp(rng.standard_normal(len(u)), 0.004) * 6 * (0.25 + 0.75 * (u / 0.85) ** 2) + np.sin(2 * np.pi * 42 * u) * 0.15 * (u / 0.85); put(r * np.minimum(1, (0.85 - u) / 0.02) * np.minimum(1, u / 0.05), 0, 0.28)
# 2 burst at 1.2
u = seg(1.4); b = np.sin(2 * np.pi * (70 - 30 * u) * u) * np.exp(-u * 4) + lp(rng.standard_normal(len(u)), 0.15) * np.exp(-u * 3) * 0.8; put(b, 1.2, 0.75)
# 3 wing whooshes (two of the beats; the rest stay silent)
def whoosh(d=0.45):
    u = seg(d); env = np.sin(np.pi * u / d) ** 2; return lp(rng.standard_normal(len(u)), 0.03 + 0.2 * env) * env * 3
put(whoosh(), 2.1, 0.35); put(whoosh(), 3.3, 0.35); put(whoosh(0.5), 5.6, 0.5)
# 4 fire crackle bed while the bird is alive (1.2-8.2), quiet
u = seg(7.0); c = lp(rng.standard_normal(len(u)), 0.06) * 0.6; pops = np.zeros(len(u)); idx = rng.integers(0, len(u) - 400, 90); 
for i in idx: pops[i:i + 300] += rng.standard_normal(300) * np.exp(-np.arange(300) / 40)
bed = (c + pops * 0.5) * np.minimum(1, u / 0.3) * np.minimum(1, (7.0 - u) / 0.1); tt = u + 1.2; bed *= np.clip((4.25 - tt) / 0.1, 0, 1) + np.clip((tt - 4.8) / 0.3, 0, 1) * (tt > 4.8); put(bed, 1.2, 0.12)
# 5 hero roar at 4.8: fire roar + one deep wing whoomp — loudest
u = seg(1.3); roar = lp(rng.standard_normal(len(u)), 0.08) * 2.2 * np.minimum(1, u / 0.06) * np.exp(-u * 2.2) + np.sin(2 * np.pi * (55 - 15 * u) * u) * np.exp(-u * 3) * 1.2; put(roar, 4.8, 1.0)
# 6 dive: rising whoosh 6.8-8.2 into the impact
u = seg(1.4); env = (u / 1.4) ** 2; d = lp(rng.standard_normal(len(u)), 0.02 + 0.35 * env) * env * 3.5; put(d * np.minimum(1, (1.4 - u) / 0.01), 6.8, 0.3)
# impact at 8.2: softer than the roar
u = seg(1.2); im = np.sin(2 * np.pi * (60 - 25 * u) * u) * np.exp(-u * 5) + lp(rng.standard_normal(len(u)), 0.12) * np.exp(-u * 4) * 0.7; put(im, 8.2, 0.6)
# 7 after the impact: soft ember tinkle + faint room tone
u = seg(0.9); put((np.sin(2 * np.pi * 1568 * u) + 0.5 * np.sin(2 * np.pi * 2349 * u)) * np.exp(-u * 5) * 0.25, 8.9, 0.6)
u = seg(1.0); u = seg(1.6); put(lp(rng.standard_normal(len(u)), 0.02) * 0.4 * np.minimum(1, u / 0.3), 8.4, 0.15)
X /= np.abs(X).max() / 0.9
o = wave.open(sys.argv[1], 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((X * 32767).astype(np.int16).tobytes()); o.close()
for a, b in [(2.3, 2.6), (6.3, 6.5), (3.4, 3.9), (8.5, 9.0)]: print(a, b, round(20 * np.log10(np.abs(X[int(a * SR):int(b * SR)]).max() + 1e-9), 1), 'dBFS peak')
