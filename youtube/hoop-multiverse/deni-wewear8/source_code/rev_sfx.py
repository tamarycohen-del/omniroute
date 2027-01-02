# two short engine revs under "Turbo!" (his throttle celebration), all synthesised. usage: rev_sfx.py <in.mp4|wav> <out.wav>
import sys, subprocess, numpy as np
SR = 48000; rng = np.random.default_rng(8)
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
def rev(d, top):
    t = np.arange(int(d * SR)) / SR; k = np.minimum(1, t / .13) * np.exp(-np.maximum(0, t - .15) * 5.5); f = 62 + top * k; ph = 2 * np.pi * np.cumsum(f) / SR
    y = sum(np.sin(ph * n + n * n) / n ** .9 for n in (1, 2, 3, 4, 6, 8)); y *= 1 + .5 * np.sin(ph / 2); y = np.tanh(1.4 * y); n = np.convolve(rng.normal(size=len(t)), np.ones(14) / 14, 'same') * (.4 + k)
    return (y + n) * (.35 + .65 * k) * np.minimum(1, t / .015) * np.minimum(1, (d - t) / .08)
for t0, top, g in ((50.36, 150, .10), (50.66, 205, .12)):
    y = rev(.42, top) * g; i = int(t0 * SR); x[i:i + len(y)] += y[:, None].astype(np.float32)
x *= min(1, .89 / np.abs(x).max()); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', sys.argv[2]], input=x.tobytes(), check=True)
