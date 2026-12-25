"""ElevenLabs narration for part 3 (owner: "תקליט באילבן לאבס", Dec 25; Clancy, eleven_v4, one take, 1,631 credits).
One continuous recording: only the silences between phrases change (long ones are pulled in), speech is never cut. Story starts at 0.
usage: python3 voice_p3.py <take.mp3> <words.json [[w,s,e],..]> <out_nar.wav> [tempo] [target_seconds]   writes p3_words.json + p3_lines.json"""
import json, os, subprocess, sys
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000; TAKE, WORDS, OUT = sys.argv[1:4]; TEMPO = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0; TARGET = float(sys.argv[5]) if len(sys.argv) > 5 else 0; OFF = .12
KEEP = {24: 1.1}   # silence AFTER this line, seconds (the Sentry's power-up, the song's peak)
TX = [l.rsplit('|', 1)[0].strip() for l in open(H + '/p3_script.txt').read().strip().split('\n')]; toks = [(i, w) for i, l in enumerate(TX) for w in l.split()]; WD = json.load(open(WORDS)); assert [w for _, w in toks] == [w[0] for w in WD]
ff = lambda x, *a: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *a, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], input=x, capture_output=True, check=True).stdout, np.float32).copy()
X = ff(None, '-i', TAKE); env = np.sqrt(np.convolve(X ** 2, np.ones(480) / 480, 'same')); quiet = env < .02 * np.sqrt(np.mean(X[np.abs(X) > .01] ** 2)) / .12
S = []; i = 0
while i < len(X):
    if not quiet[i]: i += 1; continue
    j = i
    while j < len(X) and quiet[j]: j += 1
    if (j - i) / SR > .13:
        k = min((k for k in range(1, len(WD)) if WD[k - 1][0][-1] in '.,?!'), key=lambda k: abs(WD[k][1] - j / SR))   # the recogniser's starts drift, the silence is exact
        if abs(WD[k][1] - j / SR) < .62 and j / SR < WD[k][2] and not (S and S[-1][2] >= k): S.append((i, j, k))
    i = j
start = max(0, int((WD[0][1] - .06) * SR)); endv = min(len(X), int((WD[-1][2] + .35) * SR)); after = lambda k: KEEP.get(toks[k - 1][0]) if toks[k][0] != toks[k - 1][0] else None
def gap(s, c): d = (s[1] - s[0]) / SR; q = after(s[2]); return q * TEMPO if q else min(d, .12 + c * d)
speech = (endv - start - sum(s[1] - s[0] for s in S)) / SR; c = 1.0
if TARGET:
    while c > .2 and (speech + sum(gap(s, c) for s in S)) / TEMPO > TARGET: c -= .01
print('silences', len(S), 'factor', round(c, 2)); out = []; M = []; last = start; pos = 0; fade = int(.01 * SR)
for a, b, k in S:
    new = int(gap((a, b, k), c) * SR); e = min(int(.05 * SR), new // 3, (b - a) // 3); seg = X[last:a + e].copy(); seg[-fade:] *= np.linspace(1, 0, fade)
    if out: seg[:fade] *= np.linspace(0, 1, fade)
    M.append((last, pos)); out += [seg, np.zeros(max(0, new - 2 * e), np.float32)]; pos += len(seg) + max(0, new - 2 * e); last = b - e
M.append((last, pos)); seg = X[last:endv].copy(); seg[:fade] *= np.linspace(0, 1, fade); seg[-4800:] *= np.linspace(1, 0, 4800); out.append(seg); N = np.concatenate(out)
f = lambda t: (lambda s, m: (m[1] + s - m[0]) / SR)(max(t * SR, start), [q for q in M if q[0] <= max(t * SR, start)][-1])
on = {k: b for a, b, k in S}; off = {k - 1: a for a, b, k in S}
W = [dict(w=w, s=round(OFF + f(on[k] / SR if k in on else WD[k][1]) / TEMPO, 3), e=0, l=li) for k, (li, w) in enumerate(toks)]
for k, w in enumerate(W): w['e'] = round(max(w['s'] + .06, min(OFF + f(off[k] / SR if k in off else WD[k][2]) / TEMPO, W[k + 1]['s'] - .02 if k + 1 < len(W) else 999)), 3)
if TEMPO != 1: N = ff(N.astype(np.float32).tobytes(), '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={TEMPO}')
gx, gy = [], []
L = [dict(i=i, s=min(w['s'] for w in W if w['l'] == i), e=max(w['e'] for w in W if w['l'] == i), t=TX[i]) for i in range(len(TX))]
for l in L:
    p, q = int((l['s'] - OFF) * SR), int((l['e'] - OFF) * SR); y = N[max(0, p):q]; gv = float(np.clip((.12 / np.sqrt(np.mean(y[np.abs(y) > .01] ** 2))) ** .8, .5, 3)); gx += [p - 1500, q + 1500]; gy += [gv, gv]
N = N * np.interp(np.arange(len(N)), gx, gy); N = np.tanh(N * .12 / np.sqrt(np.mean(N[np.abs(N) > .01] ** 2)) * 1.1)
json.dump(W, open(H + '/p3_words.json', 'w')); json.dump(L, open(H + '/p3_lines.json', 'w'), indent=0)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', OUT], input=N.astype(np.float32).tobytes(), check=True)
print('length', round(len(N) / SR, 2)); [print(l['i'] + 1, l['s'], l['e'], 'gap', round((L[i + 1]['s'] if i < 29 else l['e']) - l['e'], 2), l['t'][:50]) for i, l in enumerate(L)]
