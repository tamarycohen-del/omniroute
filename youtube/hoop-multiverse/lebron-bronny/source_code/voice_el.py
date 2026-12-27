"""ElevenLabs narration (owner approved, Dec 27; Clancy, eleven_v4, one take, 717 credits). One continuous take: only a few silences are made longer.
usage: voice_el.py <take.mp3> <api_words.json> <outdir>  -> nar.wav, lb_words.json (shot clock), lb_warp.json [[real time, shot clock]] (shots and effects stay timed on lb_words_draft.json)"""
import json, os, subprocess, sys, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000; TAKE, WORDS, OUT = sys.argv[1:4]; LEAD = .1; TAIL = 1.75
EXTRA = {('away.', 'And'): .55, ('score.', 'One-zero...'): .25, ('kid.', 'He'): .15}   # the ball is in the air; the turn
D = json.load(open(H + '/lb_words_draft.json')); W = [w for w in json.load(open(WORDS)) if w['text'][0] != '[']; cl = lambda s: s.strip('"').rstrip('!.,').lower()
assert [cl(w['w']) for w in D] == [cl(w['text']) for w in W]
X = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', TAKE, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
env = np.sqrt(np.convolve(X ** 2, np.ones(480) / 480, 'same')); ps = [0]
def onset(k):   # the end of the longest silence around the start of word k (never after the next word)
    t = W[k]['start']; a, b = int((t - .3) * SR), int((t + .2) * SR); q = env[a:b] < .012; best = None; i = 0
    while i < len(q):
        if not q[i]: i += 1; continue
        n = i
        while n < len(q) and q[n]: n += 1
        if best is None or n - i > best[1] - best[0]: best = (i, n)
        i = n
    if best is None or best[1] - best[0] < .05 * SR: return t, None
    e = (a + best[1]) / SR; return min(e, W[k + 1]['start'] - .06 if k + 1 < len(W) else e), ((a + best[0]) / SR, e)
st = np.where(env > .01)[0][0] / SR - .03; out = [np.zeros(int(LEAD * SR), np.float32)]; last = int(st * SR); shift = LEAD - st; N = []
for k, w in enumerate(W):
    s = w['start']
    if k == 0: s = st + .03
    elif W[k - 1]['text'].rstrip('"')[-1] in '.,?!':
        s, gap = onset(k); x = EXTRA.get((W[k - 1]['text'], w['text'].strip('"')))
        print(W[k - 1]['text'], round(gap[1] - gap[0], 2) if gap else None, end=' | ')
        if x:
            m = int((gap[0] + gap[1]) / 2 * SR) if gap else int((s - .03) * SR); g = X[last:m].copy(); g[-300:] *= np.linspace(1, 0, 300); out += [g, np.zeros(int(x * SR), np.float32)]; last = m; shift += x
    N.append(s + shift)
g = X[last:].copy(); g[:300] *= np.linspace(0, 1, 300) if len(out) > 1 else 1; out.append(g); y = np.concatenate(out); end = np.where(np.abs(y) > .012)[0][-1] / SR
TOT = round((end + TAIL) * 30) / 30; y = np.pad(y, (0, SR * 3))[:int(TOT * SR)]
A = [[0, 0]]
for k, d in enumerate(D):
    if k and D[k - 1]['w'][-1] in '.,?!' and N[k] - A[-1][0] > .45 and d['s'] - A[-1][1] > .45: A.append([N[k], d['s']])
A += [[TOT, 46.6]]; print(); print('  '.join(f'{p[0]:.2f}>{p[1]:.2f} x{(q[1]-p[1])/(q[0]-p[0]):.2f}' for p, q in zip(A, A[1:])))
assert all(q > p for p, q in zip(N, N[1:]))
f = lambda t: float(np.interp(t, *zip(*A)))
for k, d in enumerate(D): d['s'] = round(f(N[k]), 3); e = W[k]['end'] + N[k] - W[k]['start']; d['e'] = round(f(min(e, N[k + 1] - .02) if k + 1 < len(N) else end), 3)
json.dump(D, open(H + '/lb_words.json', 'w')); json.dump(A, open(H + '/lb_warp.json', 'w'))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', OUT + '/nar.wav'], input=y.astype(np.float32).tobytes(), check=True); print('total', TOT, 'frames', round(TOT * 30))
