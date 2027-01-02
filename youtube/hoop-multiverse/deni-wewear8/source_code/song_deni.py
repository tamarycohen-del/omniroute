# "Deni, Deni" - an original a cappella chant (own melody and words). Free voices (Kokoro-82M, Apache-2.0) sung with the WORLD vocoder.
# usage: MODEL=<dir with kokoro-v1.0.onnx + voices-v1.0.bin> python3 song_deni.py out.wav
import os, sys, numpy as np, pyworld as pw
from kokoro_onnx import Kokoro
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly, fftconvolve
M = os.environ['MODEL']; K = Kokoro(M + '/kokoro-v1.0.onnx', M + '/voices-v1.0.bin'); SR = 48000; VS = 24000; FP = 5.0; BEAT = .5  # 120 bpm, the same grid as the film
rng = np.random.default_rng(8); hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# words cut into syllables: (carrier word in phonemes, number of syllables)
WORDS = {'deni': ('dˈɛni', 2), 'avdija': ('ævdˈiːjɑ', 3), 'number': ('nˈʌmbɚ', 2), 'eight': ('ˈeɪt', 1), 'one': ('wˈʌn', 1), 'more': ('mˈɔːɹ', 1), 'vote': ('vˈoʊt', 1), 'to': ('tˈuː', 1), 'light': ('lˈaɪt', 1), 'it': ('ˈɪt', 1), 'up': ('ˈʌp', 1), 'all': ('ˈɔːl', 1), 'the': ('ðˈə', 1), 'world': ('wˈɜːld', 1), 'says': ('sˈɛz', 1), 'turbo': ('tˈɜːboʊ', 2), 'ooh': ('ˈuː', 1), 'dum': ('dˈʌm', 1)}
C = {}
def word(v, w):
    if (v, w) in C: return C[v, w]
    a, _ = K.create(WORDS[w][0], voice=v, speed=.72, lang='en-us', is_phonemes=True); a = a.astype(np.float64); e = np.where(np.abs(a) > .015)[0]; a = a[max(0, e[0] - 200):e[-1] + 600]
    f, t = pw.harvest(a, VS, f0_floor=60, f0_ceil=500, frame_period=FP); f = pw.stonemask(a, f, t, VS); sp = pw.cheaptrick(a, f, t, VS); ap = pw.d4c(a, f, t, VS); n = WORDS[w][1]
    en = np.array([np.sqrt((a[max(0, int(k * FP / 1000 * VS) - 240):int(k * FP / 1000 * VS) + 240] ** 2).mean()) for k in range(len(f))]); en = np.convolve(en, np.hanning(9) / np.hanning(9).sum(), 'same')
    # borders between syllables: the quietest frame near each equal division
    b = [0]
    for i in range(1, n): c = int(len(f) * i / n); r = max(6, len(f) // (4 * n)); b.append(c - r + int(en[c - r:c + r].argmin()))
    b.append(len(f)); C[v, w] = (f, sp, ap, en, b); return C[v, w]
def sing(v, w, notes, shift=0, vib=.25, form=1.0):
    """notes: [(midi, seconds)] one per syllable -> audio at VS"""
    f, sp, ap, en, b = word(v, w); F, S, A = [], [], []; last = None
    for i, (m, d) in enumerate(notes):
        s, e = b[i], b[i + 1]; L = max(8, int(d * 1000 / FP)); n = e - s; pk = s + int(en[s:e].argmax()); ons = min(pk - s, int(.11 * 1000 / FP), L // 3); tail = min(e - pk, int(.09 * 1000 / FP), L // 3)
        core = np.linspace(s + ons, max(s + ons + 1, e - tail - 1), L - ons - tail); lo, hi = s + ons, max(s + ons + 1, e - tail - 1); mid = lo + (hi - lo) * np.clip((core - lo) / (hi - lo), 0, 1) ** 1.0
        idx = np.concatenate([np.arange(s, s + ons), mid, np.arange(e - tail, e)]).clip(0, len(f) - 1); i0 = np.floor(idx).astype(int); i1 = np.minimum(i0 + 1, len(f) - 1); q = (idx - i0)[:, None]
        S.append(np.exp((1 - q) * np.log(sp[i0]) + q * np.log(sp[i1]))); A.append((1 - q) * ap[i0] + q * ap[i1]); voiced = f[i0] > 0; voiced[ons:len(idx) - tail] = True
        t = np.arange(len(idx)) * FP / 1000; y = m + shift - .5 * np.exp(-t / .035) + vib * np.sin(2 * np.pi * 5.4 * t) * np.clip((t - .22) / .25, 0, 1)
        if last is not None: y += (last - m) * np.exp(-t / .022)
        last = m; F.append(np.where(voiced, hz(y), 0))
    F, S, A = np.concatenate(F), np.concatenate(S), np.concatenate(A)
    if form != 1: x = np.arange(S.shape[1]); S = np.stack([np.interp(x / form, x, r) for r in S])
    y = pw.synthesize(F, np.ascontiguousarray(S), np.ascontiguousarray(A), VS, FP); g = int(.012 * VS); y[:g] *= np.linspace(0, 1, g); y[-3 * g:] *= np.linspace(1, 0, 3 * g); return y / (np.sqrt((y ** 2).mean()) + 1e-9) * .1
DUR = 18.6; N = int(DUR * SR); dry = np.zeros((N, 2)); wet = np.zeros((N, 2))
def put(y, t, g=1, pan=0, send=.35, sr=SR):
    if sr != SR: y = resample_poly(y, SR, sr)
    k = int(max(0, t) * SR); y = y[:N - k]; s = np.stack([y * np.cos((pan + 1) * np.pi / 4), y * np.sin((pan + 1) * np.pi / 4)], 1) * g * 1.41; dry[k:k + len(y)] += s; wet[k:k + len(y)] += s * send
def clap():
    t = np.arange(int(.3 * SR)) / SR; y = sum(np.roll(rng.normal(size=len(t)) * np.exp(-t * 60), int(d * SR)) for d in (0, .011, .023)); return sosfilt(butter(2, [900, 5200], 'band', fs=SR, output='sos'), y) * .5
def stomp(): t = np.arange(int(.5 * SR)) / SR; return np.tanh(2 * np.sin(2 * np.pi * np.cumsum(52 + 80 * np.exp(-t * 32)) / SR) * np.exp(-t * 9)) * .8
# melody: beats from the start, word, [(note, beats)]; G major
A1 = [(0, 'deni', [(62, .75), (67, .75)]), (1.5, 'deni', [(69, .75), (71, .75)]), (3, 'deni', [(74, .5), (71, .5)]), (4, 'avdija', [(69, 1), (74, 1.5), (71, 1.4)])]
B1 = [(8, 'number', [(76, .5), (74, .5)]), (9, 'eight', [(71, .95)]), (10, 'number', [(76, .5), (74, .5)]), (11, 'eight', [(69, .95)]), (12, 'light', [(67, .5)]), (12.5, 'it', [(69, .5)]), (13, 'up', [(71, 2.6)])]
C1 = [(24, 'one', [(76, .5)]), (24.5, 'more', [(74, .5)]), (25, 'vote', [(71, .95)]), (26, 'one', [(76, .5)]), (26.5, 'more', [(74, .5)]), (27, 'vote', [(78, .95)]), (28, 'turbo', [(79, 1), (79, 3)])]
MEL = A1 + B1 + [(b + 16, w, n) for b, w, n in A1] + C1
CH = [(0, (43, 55, 59, 62)), (4, (38, 54, 57, 62)), (8, (40, 55, 59, 64)), (12, (36, 55, 60, 64)), (16, (43, 55, 59, 62)), (20, (38, 54, 57, 62)), (24, (36, 55, 60, 64)), (26, (38, 57, 62, 66)), (28, (43, 59, 62, 67))]
chord = lambda b: [c for q, c in CH if q <= b][-1]
def third(m, b):  # the chord tone below the melody
    c = [n + 12 * k for n in chord(b)[1:] for k in (0, 1, 2)]; c = [n for n in c if m - 9 <= n <= m - 3]; return max(c) if c else m - 5
sec = lambda ns: [(m, d * BEAT) for m, d in ns]
for b, w, ns in MEL:
    t = b * BEAT; full = b >= 16
    put(sing('am_michael', w, sec([(m - 12, d) for m, d in ns])), t, 1.0, 0, .3, VS)
    put(sing('am_puck', w, sec([(m - 12, d) for m, d in ns]), vib=.15), t + .012, .5, -.45, .4, VS)
    if b >= 8: put(sing('am_fenrir', w, sec([(third(m, b) - 12, d) for m, d in ns])), t + .018, .55, .45, .4, VS)
    if full: put(sing('af_heart', w, sec(ns)), t + .01, .42, .25, .5, VS); put(sing('af_bella', w, sec([(third(m, b), d) for m, d in ns])), t + .02, .34, -.3, .5, VS); put(sing('bm_george', w, sec([(m - 12, d) for m, d in ns]), shift=.06), t + .025, .4, -.75, .5, VS)
# pads ("ooh") and a sung bass ("dum")
for i, (b, c) in enumerate(CH):
    e = CH[i + 1][0] if i + 1 < len(CH) else 34
    for j, m in enumerate(c[1:]): put(sing(['am_michael', 'am_fenrir', 'af_heart'][j], 'ooh', [(m, (e - b) * BEAT + .06)], vib=.18), b * BEAT, .17 if b < 16 else .24, (-.6, .6, 0)[j], .7, VS)
    q = b
    while q < min(e, 28.1): put(sing('am_fenrir', 'dum', [(c[0], .46 if (q - b) % 2 else .7)], vib=0, form=.94), q * BEAT, .75, 0, .12, VS); q += 1 if b >= 8 else 2
for q in range(32):
    if q < 28 and (q >= 4): put(clap(), (q + (0 if q % 2 else 99)) * BEAT, .55, .1, .5) if q % 2 else put(stomp(), q * BEAT, .7, 0, .2)
put(stomp(), 28 * BEAT, 1.1, 0, .5); [put(clap(), 28 * BEAT, .7, p, .8) for p in (-.5, .5)]
for v, p in (('am_fenrir', -.6), ('am_michael', 0), ('am_puck', .6)):  # the shout at the end
    a, sr = K.create('nˈʌmbɚ ˈeɪt!', voice=v, speed=.95, lang='en-us', is_phonemes=True); put(a / np.abs(a).max() * .3, 32.2 * BEAT, .8, p, .6, sr)
t = np.arange(int(1.8 * SR)) / SR; ir = rng.normal(size=(len(t), 2)) * np.exp(-t * 3.6)[:, None]; ir = np.stack([sosfilt(butter(2, [250, 6500], 'band', fs=SR, output='sos'), ir[:, c]) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0))
y = dry + .55 * np.stack([fftconvolve(wet[:, c], ir[:, c])[:N] for c in (0, 1)], 1); y /= np.abs(y).max(); y = np.tanh(y * 2.2) / np.tanh(2.2) * .84; y[-int(.6 * SR):] *= np.linspace(1, 0, int(.6 * SR))[:, None]; wavfile.write(sys.argv[1], SR, (y * 32767).astype(np.int16)); print('ok', DUR)
