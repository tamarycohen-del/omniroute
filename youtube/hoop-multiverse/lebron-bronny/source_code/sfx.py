"""LeBron vs Bronny: narration + our own synthesised effects (functions from wemby-battleworld/sfx2.py), no music (the owner adds it). usage: sfx.py <voice.wav> <out.wav>"""
import os, sys, wave, json, numpy as np
from scipy.signal import resample_poly
H = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(H, '..', '..', 'wemby-battleworld', 'source_code', 'sfx2.py')).read(); src = src[:src.index('# Victor / the worlds')]
REAL, SHOT = zip(*json.load(open(os.path.join(H, 'lb_warp.json')))); a = src.index('WA='); b = src.index('\n', a); src = src[:a] + 'real=lambda t: float(np.interp(t, SHOT, REAL))' + src[b:]; src = src.replace('END=real(54.9)', 'END=REAL[-1]'); exec(src)
bell = lambda t, f, a: add(t, sum(np.sin(2 * np.pi * f * m * T(.9)) * np.exp(-T(.9) * (5 + 3 * m)) for m in (1, 2.76)), a)
crowd(0, 1.9, .2); whoosh(.35, .5, .7); boom(.68, 1.0); steps(.2, 5, .49, .4); boom(1.88, .7, 70); whoosh(2.74, .3, .6); boom(3.14, 1.5, 60, 1.3); boom(3.36, .9)
whoosh(4.2, .35, .7); crowd(4.2, 3.5, .3); [add(4.3 + k * .13, sum(np.sin(2 * np.pi * f * m * T(.5)) * np.exp(-T(.5) * (9 + 3 * m)) for m in (1, 2.76)), .06) for k, f in enumerate((2093, 2093, 2349, 2093, 2637))]; [bounce(4.3 + k * .45, .5) for k in range(3)]
[bell(4.95 + k * .07, 2637 * 1.06 ** k, .05) for k in range(6)]; whoosh(5.4, .5, .9); whoosh(5.95, .5, .5); swish(6.38, .8); boom(6.42, .8); crowd(6.4, 1.3, .5); [tick(6.64 + k * .045, .13, 900 + 40 * k) for k in range(12)]; boom(6.7, 1.0)
whoosh(7.85, .35, .5, 120, 1800); tone(7.9, 2.5, (48, 72), .12); boom(9.7, 1.0, 70); [tick(9.95 + k * .06, .2, 420 + 20 * k) for k in range(9)]; riser(9.95, .5, .5); [zap(10.48 + k * .07, .22, .12) for k in range(4)]; boom(10.5, 1.9, 60, 1.6); crowd(10.5, .9, .5)
whoosh(11.4, .3, .7); boom(11.46, .8); boom(11.68, 1.0)
swish(12.62, .3); boom(12.86, .8); clang(13.1, .12, 520, .4); crowd(13.05, .6, .3); whoosh(13.56, .3, .6); boom(13.6, .5); boom(13.74, .6); boom(14.05, .9)
whoosh(15.05, .35, .6); [tick(15.1 + k * .11, .16, 620 + 14 * k) for k in range(24)]; tone(15.1, 2.7, (55, 82), .1); riser(17.2, .65, .35); boom(17.9, 1.0, 60, 1.2); boom(18.4, 1.3); riser(18.55, .55, .3); boom(19.14, 1.4)
whoosh(20.32, .3, .6); whoosh(20.75, .3, .8); boom(20.82, .8); [boom(21.74 + d, .8) for d in (0, .44, .92)]; whoosh(22.96, .3, .6); zap(23.0, .15, .3); boom(23.35, .9)
crowd(24.0, 3.0, .45); steps(24.05, 5, .35, .5); boom(24.37, 1.0); whoosh(25.95, .6, 1.0, 200, 4000); boom(26.22, 1.0); clang(26.22, .06, 300, .2)
boom(27.04, 1.3, 60, 1.2); whoosh(28.05, .3, .6); [bounce(28.2 + k * .4, .3) for k in range(2)]
[bounce(29.35 + 1.3 * k / 40 + .02 * rng.random(), .34) for k in range(40)]; [bell(29.3 + k * .11, 1568 + 90 * k, .035) for k in range(12)]; boom(30.2, 1.6, 60, 1.4); tone(31.45, .8, (262, 330, 392), .07); whoosh(32.2, .4, .6); boom(32.22, 1.0)
crowd(33.1, 3.4, .16); tone(33.15, 3.3, (41, 61), .14); swish(33.4, .4); whoosh(33.65, .4, .9); steps(33.45, 2, .2, .4); boom(34.38, .6); whoosh(34.95, .5, .7, 200, 2600); tone(34.9, .55, (1046, 1318, 1568), .05); whoosh(35.55, .9, 1.0, 150, 3500); riser(35.45, 1.05, .45)
clang(36.54, .8, 310, 1.3); boom(36.54, 1.8, 70, 1.4); crowd(36.6, 1.3, .8); whoosh(36.98, .42, 1.1, 120, 3000); boom(37.08, .7)
[tick(37.8 + k * .05, .13, 900) for k in range(13)]; boom(37.98, 1.0); crowd(37.8, 1.7, .3); whoosh(39.62, .3, .5); [tick(39.75 + k * .43, .3, 2600) for k in range(4)]
boom(41.02, .5, 60); riser(42.55, .4, .3); boom(43.02, 1.4); crowd(43.0, 3.4, .45); [tick(43.0 + k * .045, .26, 1900) for k in range(9)]; boom(43.4, 1.1); whoosh(44.6, .7, .8, 200, 3000); [bell(44.6 + k * .12, f, .07) for k, f in enumerate((1318, 1568, 2093, 2637, 3136, 2637, 3136))]; boom(44.87, .6); boom(45.0, .7)
w = wave.open(sys.argv[1]); q = w.getframerate(); v = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.; v = resample_poly(v, R, q); v = v[:N]; v = np.pad(v, (0, N - len(v)))
env = np.convolve(np.abs(v), np.ones(4800) / 4800, 'same'); o = np.tanh(o * .62) * (1 - .45 * np.clip(env / .05, 0, 1)); k = .1 / np.sqrt(np.mean(v[np.abs(v) > .01] ** 2)); y = np.tanh(v * k * 1.9 + o * .55); y[-9600:] *= np.linspace(1, 0, 9600); y *= .86 / np.abs(y).max()
z = wave.open(sys.argv[2], 'wb'); z.setnchannels(2); z.setsampwidth(2); z.setframerate(R); z.writeframes((np.repeat(y[:, None], 2, 1) * 32767).astype(np.int16).tobytes()); print('ok', len(y) / R)
