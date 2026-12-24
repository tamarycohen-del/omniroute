"""ElevenLabs narration for part 2 (owner approved the text and said "תקליט", Dec 24; Clancy, eleven_v4, one take, 785 credits).
The take stays ONE continuous recording (cutting it line by line repeated the seams: owner heard doubled sounds). Only the silences between phrases change,
all by the same ratio, so his own rhythm stays. Word times are the ones ElevenLabs returned with the take.
Writes <out>/nar_el.wav (starts at story time 8.4), p2_words.json, p2_lines.json (real story time) and p2_warp.json = [[real time, shot clock]] (shots and effects were timed on p2_clock.json).
usage: python3 voice_el.py <take.mp3> <api_words.json> <outdir>"""
import json, os, subprocess, sys
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000; TAKE, WORDS, OUT = sys.argv[1:4]; LATE = 54.85; TEMPO = 1.03   # "You're" starts at LATE: 59.4 s in all
VAULT = 1.95; FULL = {'But he': .50}   # the wide shot of the captives; the turn before LeBron keeps its pause
CLK = json.load(open(H + '/p2_clock.json')); TX = [l['t'] for l in json.load(open(H + '/p2_lines.json'))]; WD = [w for w in json.load(open(WORDS))]; toks = [(i, w) for i, l in enumerate(TX) for w in l.split()]
assert [w for _, w in toks] == [w[0] for w in WD] and len(CLK) == len(WD)
ff = lambda x, *a: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *a, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], input=x, capture_output=True, check=True).stdout, np.float32).copy()
X = ff(None, '-i', TAKE); env = np.sqrt(np.convolve(X ** 2, np.ones(480) / 480, 'same')); quiet = env < .008
S = []; i = 0   # silences that sit right before a phrase
while i < len(X):
    if not quiet[i]: i += 1; continue
    j = i
    while j < len(X) and quiet[j]: j += 1
    if (j - i) / SR > .15:
        k = min(range(len(WD)), key=lambda k: abs(WD[k][1] - j / SR))
        if k and WD[k - 1][0][-1] in '.,?!' and abs(WD[k][1] - j / SR) < .3: S.append([i, j, k])
    i = j
start = int(.09 * SR); late_i = next(s for s in S if WD[s[2]][0] == "You're")[1]; want = (LATE - 8.4) * TEMPO; fixed = lambda s: VAULT * TEMPO if WD[s[2]][0] == 'Shai' else FULL.get(' '.join(w[0] for w in WD[s[2]:s[2] + 2]))
free = sum(s[1] - s[0] for s in S if not fixed(s) and s[1] <= late_i) / SR; speech = (late_i - start - sum(s[1] - s[0] for s in S if s[1] <= late_i)) / SR; fx = sum(fixed(s) or 0 for s in S)
r = min(1, (want - speech - fx) / free); print('pauses kept at', round(r, 2))
out = []; M = []; last = start; pos = 0   # M: (take sample, output sample) for the time map
fade = int(.012 * SR)
for a, b, k in S:
    new = int((fixed((a, b, k)) or r * (b - a) / SR) * SR); a2 = a + min(int(.05 * SR), new // 3); b2 = b - min(int(.05 * SR), new // 3)   # keep the breath-out and the attack
    seg = X[last:a2].copy(); seg[-fade:] *= np.linspace(1, 0, fade); 
    if out: seg[:fade] *= np.linspace(0, 1, fade)
    M.append((last, pos)); out.append(seg); pos += len(seg); gap = new - (a2 - a) - (b - b2); out.append(np.zeros(gap, np.float32)); pos += gap; last = b2
M.append((last, pos)); seg = X[last:].copy(); seg[:fade] *= np.linspace(0, 1, fade); out.append(seg); N = np.concatenate(out)
def f(t):
    s = max(t * SR, start); m = [q for q in M if q[0] <= s][-1]; return (m[1] + s - m[0]) / SR
W = []; onset = {k: b for a, b, k in S}; off = {k - 1: a for a, b, k in S}
for k, (li, w) in enumerate(toks): W.append(dict(w=w, s=round(8.4 + f(onset[k] / SR + .001 if k in onset else WD[k][1]) / TEMPO, 3), e=0, l=li))
for k, w in enumerate(W): e = 8.4 + f(off[k] / SR if k in off else WD[k][2]) / TEMPO; w['e'] = round(max(w['s'] + .08, min(e, W[k + 1]['s'] - .02 if k + 1 < len(W) else 99)), 3)
if TEMPO != 1: N = ff(N.astype(np.float32).tobytes(), '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={TEMPO}')
# he gets quieter towards the end: level it line by line, the gain only moves inside the silences
gx, gy = [], []
for li in range(len(TX)):
    p, q = [int((v - 8.4) * SR) for v in (min(w['s'] for w in W if w['l'] == li), max(w['e'] for w in W if w['l'] == li))]; y = N[max(0, p):q]; gv = float(np.clip((.12 / np.sqrt(np.mean(y[np.abs(y) > .01] ** 2))) ** .8, .5, 3)); gx += [p - 1500, q + 1500]; gy += [gv, gv]
N = N * np.interp(np.arange(len(N)), gx, gy); print('line gains', [round(v, 2) for v in gy[::2]])
N = N * .12 / np.sqrt(np.mean(N[np.abs(N) > .01] ** 2)); N = np.tanh(N * 1.1)
json.dump(W, open(H + '/p2_words.json', 'w')); json.dump([dict(i=i, s=min(w['s'] for w in W if w['l'] == i), e=max(w['e'] for w in W if w['l'] == i), t=TX[i]) for i in range(len(TX))], open(H + '/p2_lines.json', 'w'), indent=0)
A = [[8.4, 8.4]]
for k, w in enumerate(W):
    if k and (W[k - 1]['w'][-1] in '.,?!' or CLK[k]['s'] - A[-1][1] > .9) and (w['w'] == 'Shai' or (w['s'] - A[-1][0] > .5 and CLK[k]['s'] - A[-1][1] > .5)): A.append([w['s'], CLK[k]['s']])
    if w['w'] == 'his.': A.append([w['e'], CLK[k]['e']])
A.append([A[-1][0] + 5, A[-1][1] + 5]); json.dump(A, open(H + '/p2_warp.json', 'w'))
print('  '.join(f'{p[0]:.2f}->{p[1]:.2f} x{(q[1]-p[1])/(q[0]-p[0]):.2f}' for p, q in zip(A, A[1:])))
for a, b, k in S: print(WD[k - 1][0], '|', WD[k][0], round((b - a) / SR, 2), '->', round((fixed((a, b, k)) or r * (b - a) / SR) / TEMPO, 2), end=';  ')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', OUT + '/nar_el.wav'], input=N.astype(np.float32).tobytes(), check=True); print('\nlate', W[-2]['s'], 'narration', len(N) / SR)
