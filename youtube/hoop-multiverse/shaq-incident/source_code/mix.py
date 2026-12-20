"""Shaq Jupiter incident mix: the ORIGINAL recovered-audio track (profanity/slurs bleeped) + our narration + a few sfx.
usage: python mix.py <out.wav> <voice.wav>"""
import json, os, re, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', 'tools'))
from sfxkit import Kit
SR = 48000; out_p, voice_p = sys.argv[1], sys.argv[2]; TOTAL = 50.0; N = int(TOTAL * SR)
HERE = os.path.dirname(os.path.abspath(__file__)); SND = os.path.join(HERE, '..', 'assets', 'sounds')
dec = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
O = dec(os.path.join(SND, 'long.mp3')); V = dec(voice_p)
# bleep profanity / slurs using the word timings
W = json.load(open(os.path.join(SND, 'long_words.json'))); tt = np.arange(len(O)) / SR
for w in W:
    if re.search(r'fuck|nigg', w['w'], re.I):
        a = int((w['s'] - 0.04) * SR); b = int((w['s'] + 0.48) * SR); O[a:b] = 0; seg = np.arange(b - a) / SR; O[a:b, :] = (0.22 * np.sin(2 * np.pi * 1000 * seg) * np.minimum(1, seg / 0.01))[:, None]
# a few more slur-bearing stretches not caught as separate words (safety): cut 28.9-29.6 and 33.8-34.5
for a_, b_ in ((28.95, 29.45), (33.85, 34.45)):
    a = int(a_ * SR); b = int(b_ * SR); seg = np.arange(b - a) / SR; O[a:b, :] = (0.2 * np.sin(2 * np.pi * 1000 * seg))[:, None]
I_ = 5.2; XF = int(0.025 * SR)
def seg(a, b, at):
    x = O[int(a * SR):int(b * SR)].copy(); x[:XF] *= np.linspace(0, 1, XF)[:, None]; x[-XF:] *= np.linspace(1, 0, XF)[:, None]; return x, int(at * SR)
OT = np.zeros((N, 2), np.float32)
for a, b, at in ((0.0, 8.3, I_), (11.2, 14.3, I_ + 8.3), (16.0, 45.0, 16.6)):
    x, i0 = seg(a, b, at); e = min(N, i0 + len(x)); OT[i0:e] += x[:e - i0]
O = OT; L = np.zeros(N); R = np.zeros(N); n = N; L[:n] = O[:n, 0] * 0.9; R[:n] = O[:n, 1] * 0.9
kit = Kit(SR); rng = np.random.default_rng(3)
def put(x, at, g=1.0):
    i0 = int(at * SR)
    if i0 >= N or i0 < 0: return
    b = min(N, i0 + len(x)); L[i0:b] += x[:b - i0] * g; R[i0:b] += x[:b - i0] * g
def hum(at, dur, f=55, g=0.3):
    n_ = int(dur * SR); t_ = np.arange(n_) / SR; put((np.sin(2 * np.pi * f * t_) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t_)) * np.minimum(1, t_ / 0.3) * np.minimum(1, (dur - t_) / 0.3), at, g)
for at, nm, g_ in ((3.9, 'riser-1s-soft', 0.4), (4.3, 'impact-heavy-hard', 0.75), (9.1, 'impact-heavy-hard', 0.8), (9.2, 'faller-2s-soft', 0.4), (14.3, 'whoosh-fast-soft', 0.4), (34.0, 'impact-heavy-hard', 0.8), (42.7, 'faller-2s-soft', 0.5), (42.75, 'impact-heavy-hard', 0.6), (44.4, 'riser-1s-soft', 0.4), (45.3, 'impact-heavy-hard', 0.8), (47.4, 'cinematic-drum-big', 0.6)): kit.place(L, R, nm, at, g_)
hum(44.2, 3.0, 38, 0.45)
# duck the original under our narration, then add it
VL = np.zeros(N); VR = np.zeros(N); n2 = min(N, len(V)); VL[:n2] = V[:n2, 0]; VR[:n2] = V[:n2, 1]
env = np.convolve(np.abs(VL), np.ones(int(0.25 * SR)) / int(0.25 * SR), mode='same'); duck = 1 - 0.7 * np.clip(env / (env.max() * 0.2 + 1e-9), 0, 1)
# stop the original's tail: fade it out after 45.0 so the twist lands
fade = np.ones(N); a = int(44.3 * SR); fade[a:] = np.linspace(1, 0.1, N - a); duck = duck * fade
Lm = L.copy(); Rm = R.copy(); kitpart_L = Lm - np.pad(O[:n, 0] * 0.9, (0, N - n)); kitpart_R = Rm - np.pad(O[:n, 1] * 0.9, (0, N - n))
Lo = np.pad(O[:n, 0] * 0.9, (0, N - n)); Ro = np.pad(O[:n, 1] * 0.9, (0, N - n))
L = Lo * duck + kitpart_L + VL * 1.4; R = Ro * duck + kitpart_R + VR * 1.4
fo = int(0.4 * SR); L[-fo:] *= np.linspace(1, 0, fo); R[-fo:] *= np.linspace(1, 0, fo)
X = np.stack([L, R], 1).astype(np.float32)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'acompressor=threshold=-18dB:ratio=3:attack=10:release=200,loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.7:level=false', '-t', '50', '-ar', str(SR), out_p], input=X.tobytes(), check=True)
print('mix', out_p, round(TOTAL, 2))
