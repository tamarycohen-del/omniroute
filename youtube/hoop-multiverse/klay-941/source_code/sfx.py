"""Klay 941: narration + our own synthesised effects (functions from wemby-battleworld/sfx2.py), no music (the owner adds it). usage: sfx.py <voice.wav> <out.wav>"""
import os, sys, wave, json, numpy as np
from scipy.signal import resample_poly
H = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(H, '..', '..', 'wemby-battleworld', 'source_code', 'sfx2.py')).read(); src = src[:src.index('# Victor / the worlds')]
REAL, SHOT = zip(*json.load(open(os.path.join(H, 'kl_warp.json')))); a = src.index('WA='); b = src.index('\n', a); src = src[:a] + 'real=lambda t: float(np.interp(t, SHOT, REAL))' + src[b:]; src = src.replace('END=real(54.9)', 'END=46.4'); exec(src)
bell = lambda t, f, a: add(t, sum(np.sin(2 * np.pi * f * m * T(.9)) * np.exp(-T(.9) * (5 + 3 * m)) for m in (1, 2.76)), a)
heart = lambda t, a=.8: (boom(t, a, 58), boom(t + .16, a * .7, 52))
buzz = lambda t, d=.5, a=.25: add(t, np.sign(np.sin(2 * np.pi * 220 * T(d))) * .5 * np.minimum(1, (d - T(d)) / .03), a)
crowd(0, 5.6, .22); boom(.02, 1.4, 60); steps(.25, 3, .42, .6); whoosh(1.3, .3, .7); clang(1.64, .3, 240, .5); boom(1.64, 1.8, 60, 1.4); boom(2.24, 1.3); boom(2.3, .8); whoosh(3.55, .3, .6); steps(3.75, 5, .42, .6); boom(5.08, 1.5, 60, 1.2)
boom(5.86, 1.6, 60, 1.3); crowd(5.7, 1.2, .5); whoosh(6.75, .3, .6); [boom(6.84 + .3 * k, .7, 70) for k in range(1, 6)]; tone(6.9, 2.1, (49, 73), .13); boom(8.32, 1.3)
whoosh(8.95, .3, .5); tone(9.1, 2, (55, 82), .1); boom(10.82, 1.7, 70, 1.1); clang(10.82, .12, 300, .3)
whoosh(11.1, .3, .7); crowd(11.2, 1.6, .5); swish(12.38, .9); boom(12.38, .8); riser(12.1, .6, .3); boom(12.77, 1.4); [tick(12.8 + k * .05, .16, 900 + 40 * k) for k in range(17)]; crowd(12.75, 1.4, .6); whoosh(14.05, .3, .5); [tick(14.2 + k * .077, .2, 1500) for k in range(18)]; boom(14.8, 1.0)
whoosh(15.9, .35, .7); steps(16.05, 3, .15, .6); crowd(16.0, 2.0, .6); riser(16.3, 1.5, .5); whoosh(16.5, .8, .8, 200, 3200); boom(18.28, 2.2, 55, 1.6); clang(18.28, .25, 180, .5); crowd(18.72, .8, .12); heart(19.0); heart(19.75)
steps(19.7, 4, .5, .4); heart(20.5, .6); tone(19.6, 1.7, (49, 58), .1); boom(21.3, .9); whoosh(21.4, .35, .5); tick(21.75, .3, 1200)
whoosh(22.5, .3, .5); [boom(23.55 + .25 * k, .6) for k in (0, 1)]; whoosh(24.45, .4, 1.0, 120, 1500); clang(24.83, .7, 130, 1.2); boom(24.83, 1.9, 55, 1.4); clang(25.0, .25, 700, .2); tone(24.9, 1.3, (46, 69), .12)
heart(26.25, .7); whoosh(26.5, .6, 1.0, 150, 3000); heart(26.95, .8); riser(27.1, .55, .55); boom(27.94, 2.0, 60, 1.6); crowd(27.94, 2.7, 1.1); steps(29.2, 3, .45, .5)
heart(30.55, .7); bounce(30.5, .35); swish(31.84, 1.0); boom(31.86, 1.0); crowd(31.86, .9, .9); heart(32.8, .8); whoosh(33.35, .8, .6, 200, 2600); riser(33.3, .85, .4); swish(34.22, 1.1); boom(34.24, 1.6, 60, 1.3); crowd(34.24, 2.1, 1.1)
boom(35.42, 1.4); whoosh(36.25, .3, .6); boom(36.78, .7); boom(37.08, .7); clang(37.6, .25, 240, .5); boom(37.6, 1.4)
whoosh(38.5, .3, .5); crowd(38.6, 3.2, .3); boom(39.4, .8); boom(41.88, 1.0); buzz(41.9, .18, .1); boom(42.36, 1.3); [tick(42.96 + k * .06, .2, 1700) for k in range(8)]
tone(43.75, 2.9, (41, 49, 62), .14); [tick(43.8 + k * .07, .2, 700 + 6 * k) for k in range(29)]; boom(45.84, 2.0, 55, 1.6); clang(45.84, .2, 200, .6)
riser(45.95, .4, .5); boom(46.76, 1.8, 60, 1.5); tone(46.75, 5.4, (98, 147, 196, 247), .07); steps(46.9, 11, .47, .45); crowd(46.8, 5.5, .4); boom(49.42, 1.6, 60, 1.3); boom(50.62, 1.1); boom(50.78, 1.0)
w = wave.open(sys.argv[1]); q = w.getframerate(); v = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.; v = resample_poly(v, R, q); v = v[:N]; v = np.pad(v, (0, N - len(v)))
env = np.convolve(np.abs(v), np.ones(4800) / 4800, 'same'); o = np.tanh(o * .62) * (1 - .45 * np.clip(env / .05, 0, 1)); k = .1 / np.sqrt(np.mean(v[np.abs(v) > .01] ** 2)); y = np.tanh(v * k * 1.9 + o * .55); y[-9600:] *= np.linspace(1, 0, 9600); y *= .86 / np.abs(y).max()
z = wave.open(sys.argv[2], 'wb'); z.setnchannels(2); z.setsampwidth(2); z.setframerate(R); z.writeframes((np.repeat(y[:, None], 2, 1) * 32767).astype(np.int16).tobytes()); print('ok', len(y) / R)
