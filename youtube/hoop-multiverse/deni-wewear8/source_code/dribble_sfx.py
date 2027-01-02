# v25: soft ball bounces for the new dribbling shots, added on the finished mix. usage: dribble_sfx.py <in.mp4> <out.wav>
import sys, subprocess, numpy as np
SR = 48000; rng = np.random.default_rng(5)
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
SEG = ((0,3.15),(3.8,5.7),(6.1,8.95),(9.6,12.05),(16.1,19.5),(100,103.75),(20.1,21.85),(22.4,24.05),(24.8,26.6),(27.0,30.0),(30.85,32.95),(33.35,37.5),(38.5,40.9),(200,205.75),(300,301.9),(42.1,51.1),(53.1,54.2),(400,404.5),(54.3,55.6),(57.85,59.85))
def film(t):
    n = 0
    for a, b in SEG:
        if a <= t < b: return n + t - a
        n += b - a
def bounce():
    t = np.arange(int(.3 * SR)) / SR; n = rng.normal(size=len(t)); F = np.fft.rfft(n); f = np.fft.rfftfreq(len(t), 1 / SR); n = np.fft.irfft(F / (1 + (f / 2400) ** 4), len(t))
    return np.sin(2 * np.pi * np.cumsum(105 + 95 * np.exp(-t * 50)) / SR) * np.exp(-t * 17) + n * np.exp(-t * 95) * .7
H = [(k + .5) / 2.2 for k in range(130)]
hits = [(t, .16) for t in H if 24.8 <= t < 25.68 or 53.1 <= t < 54.18] + [(27 + .36 * (k + .5), .2) for k in range(4)] + [(54.3 + .76, .2)]
for t, g in hits:
    b = bounce() * g; i = int(film(t) * SR); b = b[:len(x) - i]; x[i:i + len(b)] += b[:, None].astype(np.float32); print(round(film(t), 2), end=' ')
pk = np.abs(x).max(); print('\npeak', pk); x *= min(1, .89 / pk); x.tofile(sys.argv[2] + '.raw')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', sys.argv[2] + '.raw', sys.argv[2]]); __import__('os').unlink(sys.argv[2] + '.raw')
