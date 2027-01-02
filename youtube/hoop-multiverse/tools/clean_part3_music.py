"""Full Victor film for YouTube without any commercial song: linking scene + part 3 are built again from their own song-free mixes, with a CC BY track whose big hit lands on the Sentry's flash.
run from the scratchpad: clean_part3_music.py <track.mp3> <hit s in the track> <out.wav>
needs full/am.wav (film sound, parts 1-2 already clean), link/link_nosong.wav (link_sfx.py with a silent song folder), w2/p3/full/base.wav (part 3 without the song)"""
import sys, wave, subprocess as sp, numpy as np
from scipy.signal import butter, sosfiltfilt
from scipy.ndimage import uniform_filter1d as uf, minimum_filter1d as mf
gf = lambda v, s: uf(uf(v, int(2.4 * s) | 1), int(2.4 * s) | 1)
R = 48000; S = 1600; L0, P0, END = 3385, 3643, 6680; HIT = P0 / 30 + 83.182 + 121 / 30 + 285 / R
def rd(f): w = wave.open(f); c = w.getnchannels(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, c) / 32768.; return a if c == 2 else np.repeat(a, 2, 1)
trk, th, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]; y = rd('full/am.wav').copy(); i, j, n = L0 * S, P0 * S, END * S
b = rd('w2/p3/full/base.wav') * 1.19; b = np.concatenate([np.zeros((285, 2)), b])[:n - j]; l = rd('link/link_nosong.wav')[:j - i]
new = np.zeros((n - i, 2)); new[:len(l)] = l; new[j - i:j - i + len(b)] += b
x = np.frombuffer(sp.run(['ffmpeg', '-v', 'error', '-i', trk, '-ac', '2', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).astype(float)
k = int((th - (HIT - L0 / 30)) * R); m = x[k:k + n - i]; m = np.pad(m, ((0, n - i - len(m)), (0, 0))); m -= .5 * sosfiltfilt(butter(2, 160, 'low', fs=R, output='sos'), m, axis=0);   # its drums and basses would bury our own hits
t = np.arange(len(m)) / R; h = HIT - L0 / 30
ph = lambda v: sosfiltfilt(butter(2, [350, 7000], 'band', fs=R, output='sos'), v.mean(1)); rms = lambda v: np.sqrt((v ** 2).mean()); db = lambda v: 20 * np.log10(v + 1e-9)
V, M = ph(new), ph(m); e = np.sqrt(np.maximum(0, uf(V ** 2, int(.12 * R)))); talk = gf(uf((e > .03).astype(float), int(.5 * R)), .1 * R); voice = rms(V[e > .03]); loud = rms(M[:int(20 * R)])
quiet = np.sqrt(np.maximum(0, uf(M ** 2, 2 * R))); lift = np.clip(loud / (quiet + 1e-6), 1, 3.2) ** .7; lift = np.where(t > h - .25, 1, gf(np.where(t > h - .25, 1, lift), .15 * R))   # the quiet stretch before the hit must still be heard on a phone
g = voice / loud * 10 ** (np.interp(talk, [0, 1], [-5.5, -9.5]) / 20) * lift * 10 ** (np.interp(t, [h - .03, h, h + 2, h + 4], [0, 4, 4, 0]) / 20) * np.clip(t / .25, 0, 1) * np.clip((t[-1] - t) / 1.3, 0, 1)
m *= g[:, None]; new += m; y[i:n] = new; c = 240; y[i:i + c] *= np.linspace(0, 1, c)[:, None]; y[i - c:i] *= np.linspace(1, 0, c)[:, None]
need = np.minimum(1, .86 / np.maximum(np.abs(y[i:]).max(1), 1e-9)); y[i:] *= gf(mf(need, 481), 120)[:, None]
w = wave.open(out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(y, -1, 1) * 32768).clip(-32768, 32767).astype(np.int16).tobytes()); w.close()
B = ph(m); print('track from %.2f, hit at film %.2f' % (k / R, HIT))
for q in range(0, int(t[-1]) - 5, 6): z = slice(q * R, (q + 6) * R); print('%.0f' % (q + L0 / 30), 'voice+fx %.0f music %.0f' % (db(rms(V[z])), db(rms(B[z]))), end=' | ')
