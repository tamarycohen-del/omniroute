"""ElevenLabs narration for part 2 (owner approved the text and said "תקליט", Dec 24; Clancy, eleven_v4, one take, 785 credits).
Cuts the take per line, tightens pauses, fits the film under 60 s, and writes: <out>/nar_el.wav (starts at story time 8.4), p2_words.json (captions, real story time)
and p2_warp.json = [[real story time, shot clock]]: the shots and effects were timed on the draft voice (p2_clock.json), the warp moves them onto this take's words.
usage: python3 voice_el.py <take.mp3> <outdir>"""
import difflib, json, os, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000; TAKE, OUT = sys.argv[1:3]; LATE_MAX = 54.75   # "You're" may start here at the latest: 3.1 s of ending after it, 59.3 s in all
CLK = json.load(open(H + '/p2_clock.json')); TX = [l['t'] for l in json.load(open(H + '/p2_lines.json'))]
def pcm(sr): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', TAKE, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
wp = OUT + '/take_words.json'
if not os.path.exists(wp):
    segs, _ = WhisperModel('small.en', device='cpu', compute_type='int8').transcribe(pcm(16000), word_timestamps=True, language='en'); json.dump([(w.word.strip(), w.start, w.end) for s in segs for w in s.words], open(wp, 'w'))
WH = json.load(open(wp)); print(' '.join(w[0] for w in WH)); nk = lambda w: re.sub(r'[^\w]', '', w.lower())
toks = [(i, w) for i, l in enumerate(TX) for w in l.split()]; assert len(toks) == len(CLK), (len(toks), len(CLK))
tt = [None] * len(toks)
for a, b, n in difflib.SequenceMatcher(None, [nk(w) for _, w in toks], [nk(w[0]) for w in WH], autojunk=False).get_matching_blocks():
    for q in range(n): tt[a + q] = tuple(WH[b + q][1:3])
print('unmatched', [toks[i][1] for i, v in enumerate(tt) if v is None])
i = 0
while i < len(tt):
    if tt[i] is None:
        j = i
        while j < len(tt) and tt[j] is None: j += 1
        s = tt[i - 1][1]; e = tt[j][0] if j < len(tt) else s + .4
        for k in range(i, j): tt[k] = (s + (e - s) * (k - i) / (j - i), s + (e - s) * (k - i + 1) / (j - i))
        i = j
    i += 1
X = pcm(SR); env = np.convolve(np.abs(X), np.ones(960) / 960, 'same'); on = env > .012
def edge(t, d):   # move a cut point to the nearest silence
    i = int(t * SR); 
    while 0 < i < len(X) - 1 and on[i] and abs(i - t * SR) < .25 * SR: i += d * 48
    return i
GAP = [.16, .16, .16, 2.05, .16, .16, .16, .16, .16, .16, .3, 0]; parts = []; W = []; t = 0
for li in range(len(TX)):
    ix = [k for k, x in enumerate(toks) if x[0] == li]; a = max(0, edge(tt[ix[0]][0], -1) - 480); b = min(len(X), edge(tt[ix[-1]][1], 1) + 960); x = X[a:b].copy(); o = on[a:b]; cut = []; i = 0
    while i < len(x):
        if o[i]: i += 1; continue
        j = i
        while j < len(x) and not o[j]: j += 1
        if i == 0: cut.append((0, max(0, j - 720)))
        elif j == len(x): cut.append((min(j, i + 1440), j))
        elif (j - i) / SR > .22: cut.append((i + int(.09 * SR), j - int(.07 * SR)))
        i = j
    keep = []; last = 0
    for p, q in cut: keep.append(x[last:p]); last = q
    keep.append(x[last:]); f = lambda s: (s * SR - a - sum(max(0, min(q, s * SR - a) - p) for p, q in cut if s * SR - a > p)) / SR
    y = np.concatenate(keep); y[:240] *= np.linspace(0, 1, 240); y[-480:] *= np.linspace(1, 0, 480); y = y * .12 / np.sqrt(np.mean(y[np.abs(y) > .01] ** 2))
    W += [dict(w=toks[k][1], s=t + max(0, f(tt[k][0])), e=t + f(tt[k][1]), l=li) for k in ix]; parts += [y, np.zeros(int(GAP[li] * SR), np.float32)]; t += len(y) / SR + GAP[li]
N = np.concatenate(parts); late = next(w['s'] for w in W if w['l'] == 11); K = max(1, late / (LATE_MAX - 8.4)); print('late at', round(8.4 + late, 2), 'tempo', round(K, 3))
if K > 1: N = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={K:.4f}', '-f', 'f32le', '-'], input=N.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32)
for w in W: w['s'] = round(8.4 + w['s'] / K, 3); w['e'] = round(8.4 + w['e'] / K, 3)
# whisper starts a phrase where the last one ended: move each phrase start to where the voice really begins
lv = np.convolve(np.abs(N), np.ones(480) / 480, 'same') > .02
for k, w in enumerate(W):
    if not k or W[k - 1]['w'][-1] not in '.,?!': continue
    i0 = int((w['s'] - 8.4 - .12) * SR); seg = lv[i0:i0 + int(.5 * SR)]; run = 0; best = None
    for j, v in enumerate(seg):
        if v:
            if run > .035 * SR: best = j; break
            run = 0
        else: run += 1
    if best is not None: w['s'] = round(8.4 + (i0 + best) / SR, 3); w['e'] = max(w['e'], w['s'] + .1); W[k - 1]['e'] = min(W[k - 1]['e'], w['s'])
    if k + 1 < len(W) and W[k + 1]['s'] < w['s'] + .08: W[k + 1]['s'] = round(w['s'] + .1, 3)
json.dump(W, open(H + '/p2_words.json', 'w')); L = [dict(i=i, s=min(w['s'] for w in W if w['l'] == i), e=max(w['e'] for w in W if w['l'] == i), t=TX[i]) for i in range(len(TX))]; json.dump(L, open(H + '/p2_lines.json', 'w'), indent=0)
A = [[8.4, 8.4]]
for k, w in enumerate(W):
    new = k and (W[k - 1]['w'][-1] in '.,?!' or CLK[k]['s'] - A[-1][1] > .9)
    if new and w['s'] - A[-1][0] > .25 and CLK[k]['s'] - A[-1][1] > .25: A.append([w['s'], CLK[k]['s']])
    if w['w'] == 'his.': A.append([w['e'], CLK[k]['e']])
A.append([A[-1][0] + 5, A[-1][1] + 5]); json.dump(A, open(H + '/p2_warp.json', 'w'))
for p, q in zip(A, A[1:]): print(f'{p[0]:.2f}->{p[1]:.2f} x{(q[1]-p[1])/(q[0]-p[0]):.2f}', end='  ')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', OUT + '/nar_el.wav'], input=np.tanh(N * 1.1).astype(np.float32).tobytes(), check=True); print('\nnarration', len(N) / SR)
