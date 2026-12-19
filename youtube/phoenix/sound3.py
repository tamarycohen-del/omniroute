"""Free synthesized sound for phoenix3 (no downloads). Every big move is heard; the hero roar at 6.15 s is the loudest hit."""
import sys, wave
import numpy as np
SR = 48000; D = 10.0; N = int(D * SR); rng = np.random.default_rng(11); X = np.zeros(N)
def lp(x, a):
    y = np.zeros_like(x); s = 0.0; a = np.broadcast_to(a, x.shape)
    for i in range(len(x)): s += a[i] * (x[i] - s); y[i] = s
    return y
def put(sig, at, gain=1.0):
    i = int(at * SR); n = min(len(sig), N - i)
    if n > 0: X[i:i + n] += sig[:n] * gain
def seg(d): return np.arange(int(d * SR)) / SR
def thump(f0=55, d=0.5, k=9):
    u = seg(d); return np.sin(2 * np.pi * (f0 - 20 * u) * u) * np.exp(-u * k) * np.minimum(1, u / 0.004)
def whoomp(d=0.4):  # a wing downstroke: band-limited air push
    u = seg(d); env = np.sin(np.pi * u / d) ** 2; return lp(rng.standard_normal(len(u)), 0.03 + 0.05 * env) * env * 5 + thump(48, d, 10) * 0.4
# 1 heartbeat in the ash (lub-dub x2) + quiet ember crackle 0-1.0
for at, gn in [(0.0, 0.16), (0.22, 0.1), (0.75, 0.17), (0.97, 0.11)]: put(thump(52, 0.45, 9), at, gn)
u = seg(1.0); c = np.zeros(len(u))
for i in rng.integers(0, len(u) - 400, 40): c[i:i + 300] += rng.standard_normal(300) * np.exp(-np.arange(300) / 30)
put(c * 0.12, 0.0)
# 2 inhale swell 1.0-1.36, cut dead (anticipation)
u = seg(0.36); env = (u / 0.36) ** 2; put(lp(rng.standard_normal(len(u)), 0.01 + 0.2 * env) * env * 2.5 * np.minimum(1, (0.36 - u) / 0.01), 1.0, 0.5)
# 3 burst at 1.4
u = seg(1.6); b = np.sin(2 * np.pi * (70 - 30 * u) * u) * np.exp(-u * 4) + lp(rng.standard_normal(len(u)), 0.18) * np.exp(-u * 2.5) * 0.9; put(b, 1.4, 0.36)
# 4 four downstrokes
for D0 in [2.25, 3.05, 3.85, 4.65]: put(whoomp(0.4), D0 - 0.05, 0.3)
# 5 muffled wind inside the clouds 4.6-5.3, then near-silence until the punch
u = seg(0.7); put(lp(rng.standard_normal(len(u)), 0.01) * 3 * np.sin(np.pi * u / 0.7), 4.6, 0.25)
# 6 punch: rising whoosh 5.75-6.15 into the hero
u = seg(0.4); env = (u / 0.4) ** 2.5; put(lp(rng.standard_normal(len(u)), 0.02 + 0.4 * env) * env * 3, 5.75, 0.45)
# 7 HERO 6.15: fire roar + wing whoomp + shimmer chord (loudest)
u = seg(1.6); roar = lp(rng.standard_normal(len(u)), 0.09) * 2.4 * np.minimum(1, u / 0.03) * np.exp(-u * 2.0) + np.sin(2 * np.pi * (55 - 15 * u) * u) * np.exp(-u * 3) * 1.3
put(roar, 6.15, 1.0)
u = seg(3.8); chord = sum(a * np.sin(2 * np.pi * f * u) for f, a in [(220, 0.5), (329.6, 0.4), (440, 0.35), (554.4, 0.25), (659.3, 0.2), (880, 0.1)])
put(chord * np.minimum(1, u / 0.05) * np.exp(-u * 0.9) * (1 + 0.15 * np.sin(2 * np.pi * 5 * u)), 6.15, 0.36)
# 8 airy bed after the hero, slow last stroke, falling feather tinkle
u = seg(3.6); put(lp(rng.standard_normal(len(u)), 0.008) * 2.5 * np.minimum(1, u / 0.6), 6.4, 0.3)
put(whoomp(0.6), 8.25, 0.32)
u = seg(1.2); put((np.sin(2 * np.pi * 1568 * u) + 0.5 * np.sin(2 * np.pi * 2349 * u) + 0.3 * np.sin(2 * np.pi * 3136 * u)) * np.exp(-u * 3.5) * 0.25, 8.6, 0.6)
# fire bed while the bird is alive (silent 5.25-5.75 before the punch)
def bed(a, b, g):
    u = seg(b - a); c = lp(rng.standard_normal(len(u)), 0.05) * 0.8; p = np.zeros(len(u))
    for i in rng.integers(0, len(u) - 400, int(60 * (b - a))): p[i:i + 300] += rng.standard_normal(300) * np.exp(-np.arange(300) / 35)
    put((c + p * 0.35) * np.minimum(1, u / 0.15) * np.minimum(1, (b - a - u) / 0.15), a, g)
bed(1.5, 5.25, 0.4); bed(6.2, 10.0, 0.36)
X /= np.abs(X).max() / 0.9
o = wave.open(sys.argv[1], 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((X * 32767).astype(np.int16).tobytes()); o.close()
