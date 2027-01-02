"""Klay part 2: narration + our own synthesised effects, no music. usage: sfx2.py <voice.wav> <out.wav>   Times are words: w(line, word, offset)."""
import os, sys, wave, json, re, numpy as np
from scipy.signal import resample_poly
H = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(H, '..', '..', 'wemby-battleworld', 'source_code', 'sfx2.py')).read(); src = src[:src.index('# Victor / the worlds')]
LN = {}; [LN.setdefault(q['l'], []).append(q) for q in json.load(open(H + '/kl2_words.json'))]; w = lambda l, n=0, o=0.: LN[l][n]['s'] + o; LAST = LN[max(LN)][-1]['e'] + .9
a = src.index('WA='); b = src.index('\n', a); src = src[:a] + 'real=lambda t: float(t)' + src[b:]; src = src.replace('END=real(54.9)', f'END={LAST}'); exec(src)
bell = lambda t, f, a: add(t, sum(np.sin(2 * np.pi * f * m * T(.9)) * np.exp(-T(.9) * (5 + 3 * m)) for m in (1, 2.76)), a)
heart = lambda t, a=.8: (boom(t, a, 58), boom(t + .16, a * .7, 52))
crowd(0, 1.0, .5); whoosh(.3, .5, .8, 200, 2600); t = w(0, 3, .2); boom(t, 2.0, 55, 1.4); clang(t, .25, 180, .5); heart(t + .6)
t = w(1); crowd(t, 2.1, .8); whoosh(t + .1, 1.0, .9, 200, 3000); riser(t + .2, 1.1, .35); boom(w(1, 5), 1.5)
boom(w(2), 1.1, 60); tone(w(2), 2.6, (49, 58), .11); [tick(w(2, 3, k * .07), .16, 800 + 30 * k) for k in range(14)]; boom(w(2, 6), 1.0)
whoosh(w(3, 0, -.05), .3, .6); swish(w(3, 0, 1.0), .7); bell(w(3, 5), 660, .12); crowd(w(3), 2.4, .12)
steps(w(4), 3, .18, .5); t = w(4, 3); boom(t, 2.1, 55, 1.5); clang(t, .3, 170, .5); t = w(5, 1); clang(t, .7, 130, 1.2); boom(t, 1.9, 55, 1.4); heart(t + .75)
steps(w(6), 3, .5, .45); tone(w(6), 2.6, (41, 62), .1); [tick(w(7, 0, k * .05), .18, 1500 - 60 * k) for k in range(12)]; boom(w(7, 1), 1.5, 55, 1.2)
whoosh(w(8, 0, -.05), .3, .5); clang(w(8, 0, .1), .2, 220, .3); clang(w(8, 0, .42), .2, 200, .3); boom(w(8, 0, .42), .8); boom(w(9), 1.5, 55, 1.2)
steps(w(10), 3, .42, .5); riser(w(10), 2.6, .3); crowd(w(10), 3, .3); boom(w(10, 1), 1.3); heart(w(10, 2, .3)); heart(w(10, 2, 1.0))
t = w(11); boom(t, 1.8, 60, 1.5); crowd(t, 2.6, 1.2); steps(t + .1, 4, .28, .4); boom(w(11, 3), 1.2); clang(w(11, 3), .15, 300, .3)
crowd(w(12), 2.0, .5); bounce(w(12, 1), .4); boom(w(12, 5), 1.2); whoosh(w(13, 0, -.05), .35, .9); bounce(w(13, 0, .3), .5); bounce(w(13, 0, .7), .5); steps(w(13), 4, .25, .5); whoosh(w(13, 6), .6, .8, 200, 2400)
whoosh(w(14), .4, .6); riser(w(14, 4), 1.9, .35); [tick(w(14, 4, k * .06), .18, 800 + 30 * k) for k in range(16)]; boom(w(14, 7), 1.0); t = w(15, 0, -.08); swish(t, 1.1); boom(t + .02, 1.7, 60, 1.4); crowd(t, 1.9, 1.3)
boom(w(16, 2), .8); [bounce(w(17, 0, k * .45), .45) for k in range(3)]; crowd(w(17), 3, .25); riser(w(17, 5), 1.0, .4); [boom(w(l), 1.3, 60) for l in (18, 19, 20)]; clang(w(18), .2, 240, .4); heart(w(20, 0, .5))
t = w(21); whoosh(t, 1.0, 1.1, 180, 3400); crowd(t, 1.5, .8); riser(t, 1.3, .55); t = w(22, 0, .2); boom(t, 2.1, 55, 1.5); clang(t, .6, 200, .8); crowd(t, .5, 1.1); heart(w(22, 2, .45), .9)
t = w(23, 1); boom(t, 2.2, 55, 1.6); clang(t, .15, 300, .4); crowd(t, 1.6, 1.5)
whoosh(w(24, 0, -.08), .35, .6); crowd(w(24), 1.2, .12); boom(w(24, 3), 1.3, 55, 1.2); [tick(w(24, 3, .1 + k * .3), .2, 1000) for k in range(3)]
riser(w(25, 2), 1.5, .4); [tick(w(25, 2, k * .06), .18, 800 + 30 * k) for k in range(20)]; boom(w(25, 6), 1.7, 55, 1.4); clang(w(25, 6), .2, 200, .5)
t = w(26); boom(t, 1.5, 60, 1.3); crowd(t, 3.0, .9); [bell(t + .1 * k, f, .13) for k, f in enumerate((523, 659, 784, 1047))]; boom(w(26, 7), 1.3); boom(w(26, 8), 1.1)
whoosh(w(27, 0, -.08), .3, .5); boom(w(27), .9); boom(w(27, 5), .9); crowd(w(27), 3, .25)
q = wave.open(sys.argv[1]); r = q.getframerate(); v = np.frombuffer(q.readframes(q.getnframes()), np.int16) / 32768.; v = resample_poly(v, R, r); v = v[:N]; v = np.pad(v, (0, N - len(v)))
env = np.convolve(np.abs(v), np.ones(4800) / 4800, 'same'); o = np.tanh(o * .62) * (1 - .45 * np.clip(env / .05, 0, 1)); k = .1 / np.sqrt(np.mean(v[np.abs(v) > .01] ** 2)); y = np.tanh(v * k * 1.9 + o * .55); y[-9600:] *= np.linspace(1, 0, 9600); y *= .86 / np.abs(y).max()
z = wave.open(sys.argv[2], 'wb'); z.setnchannels(2); z.setsampwidth(2); z.setframerate(R); z.writeframes((np.repeat(y[:, None], 2, 1) * 32767).astype(np.int16).tobytes()); print('ok', len(y) / R)
