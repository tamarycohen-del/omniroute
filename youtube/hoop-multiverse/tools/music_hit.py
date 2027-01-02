"""Puts a licensed track under a finished voice+effects mix so its big moment lands on a WORD of the film.
usage: music_hit.py <track.mp3> <track hit s> <words.json> <voice.wav> <mix.wav> <out.wav> hit=<anchor> stop=<anchor> back=<anchor> [under=11]
anchor = word#n+offset, e.g. "Good.#2-0.06" (second "Good." in the words file) or plain seconds.
start..stop: the strong part of the track. stop..back: no music. back..end: the build-up, with the hit exactly on `hit`.
Music sits `under` dB below the voice while he talks and comes up in the gaps. New voice = new words.json = everything moves with it."""
import sys, json, re, subprocess, numpy as np
from scipy.io import wavfile
SR = 48000; TR, TH, WJ, VO, MX, OUT = sys.argv[1:7]; O = dict(a.split('=', 1) for a in sys.argv[7:]); TH = float(TH); under = float(O.get('under', 11)); W = json.load(open(WJ))
def at(a):
    if re.fullmatch(r'[\d.]+', a): return float(a)
    w, n, o = re.fullmatch(r'(.+)#(\d+)([+-][\d.]+)?', a).groups(); return [q['s'] for q in W if q['w'] == w][int(n) - 1] + float(o or 0)
dec = lambda f, ch: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, ch).astype(np.float64)
x, v, mix = dec(TR, 2), dec(VO, 1)[:, 0], dec(MX, 2); N = len(mix); v = np.pad(v, (0, max(0, N - len(v))))[:N]; t = np.arange(N) / SR
hit, stop, back = at(O['hit']), at(O['stop']), at(O['back']); back = max(back, hit - TH)
rms = lambda y: np.sqrt(np.mean(y ** 2) + 1e-12); db = lambda r: 20 * np.log10(r); g = lambda d: 10 ** (d / 20)
smooth = lambda e, s: np.convolve(np.pad(e, int(s * 50), 'edge'), np.ones(2 * int(s * 50) + 1) / (2 * int(s * 50) + 1), 'valid')
env = lambda y: np.sqrt(np.add.reduceat((y ** 2).reshape(len(y), -1).mean(1), np.arange(0, len(y), SR // 50)) / (SR // 50) + 1e-12)   # 50 values a second
up = lambda e: np.interp(t, np.arange(len(e)) / 50 + .01, e)
def part(a, b, src):   # film a..b, taken from second src of the track
    y = np.zeros((N, 2)); i, j, k = int(a * SR), int(b * SR), int(src * SR); s = x[k:k + j - i]; y[i:i + len(s)] = s; return y
A = part(0, stop, TH); B = part(back, N / SR, TH - (hit - back))
ref = db(rms(np.concatenate([x[int(TH * SR):int((TH + 12) * SR)]])))   # level of the strong part
lift = np.clip(ref - 7 - db(smooth(env(B), .8)), 0, 12); lift = np.where(np.arange(len(lift)) / 50 > hit - .45, 0, lift); B *= g(up(smooth(lift, .15)))[:, None]   # the quiet build-up must still be heard on a phone
fade = lambda y, a, b, fi, fo: y * (np.clip((t - a) / fi, 0, 1) * np.clip((b - t) / fo, 0, 1))[:, None]
m = fade(A, 0, stop, .01, .09) + fade(B, back, N / SR, .5, 1.2)
talk = smooth((env(v) > .02).astype(float), .12); voice = db(rms(v[np.abs(v) > .01]))
# his voice inside `mix` is louder than in voice.wav: find that gain on the talking parts
i = up(talk) > .9; gv = np.dot(mix[i].mean(1), v[i]) / np.dot(v[i], v[i])
m *= g(voice + db(abs(gv)) - ref) * g(-under + 6 * (1 - up(talk)))[:, None]
m *= g(4 * np.exp(-np.maximum(0, t - hit) / 1.2) * (t >= hit - .02))[:, None]   # the hit itself comes forward
y = mix + m; pk = np.abs(y).max(); y /= max(1, pk / .98); wavfile.write(OUT, SR, (y * 32767).astype(np.int16)); wavfile.write(OUT.replace('.wav', '_music.wav'), SR, (np.clip(m, -1, 1) * 32767).astype(np.int16))
L = lambda a, b, s: round(db(rms(s[int(a * SR):int(b * SR)])), 1); e = db(env(m)); n = int(hit * 50); on = e[n - 25:n + 25]
print(f'hit {hit:.2f} stop {stop:.2f} back {back:.2f} | music: start {L(.2, stop - .2, m)}  silence {L(stop + .1, back - .1, m)}  build {L(hit - 3, hit - .1, m)}  hit {L(hit, hit + 1, m)}  end {L(hit + 3, hit + 12, m)} dB | voice {voice + db(abs(gv)):.1f} | biggest jump at {hit - .5 + (np.argmax(on[3:] - on[:-3]) + 1.5) / 50:.2f} s')
