"""Wemby v3 with the ElevenLabs narration (owner approved the exact text Dec 20: "כן תקליט"; Clancy, eleven_v4, ONE take, 873 credits).
Opening = the same clips as voice.py. Then the take, cut per script line at whisper word times, long pauses tightened,
and sped up just enough to keep the whole video under 60 s. Writes <scratchpad>/wd/voice3.wav, words3.json, lines3.json
usage: python el_voice.py <scratchpad_dir>   (the take is <scratchpad>/wd/el/clancy_v3.mp3, kept out of the repo)"""
import difflib, json, os, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000; SP = sys.argv[1]; OUT = os.path.join(SP, 'wd'); TAKE = os.path.join(OUT, 'el', 'clancy_v3.mp3')
SEP = os.path.join(SP, 'wemby_ref', 'up', 'sepout')
TR, YE, AB = [os.path.join(SEP, f'{n}_(Vocals)_UVR-MDX-NET-Voc_FT.wav') for n in ('trailer', 'yeah', 'absolutely')]
OPEN = [(TR, 3.55, 4.80, [('Victor,', 0.07, 0.45), ('did', 0.5, 0.67), ('you', 0.67, 0.81), ('do', 0.81, 0.97), ('this?', 0.97, 1.19)], 0.30),
        (TR, 6.70, 8.32, [('Answer', 0.04, 0.34), ('me,', 0.42, 0.62), ('Victor!', 0.9, 1.52)], 0.30),
        (TR, 9.54, 10.64, [('Did', 0.06, 0.26), ('you', 0.26, 0.42), ('do', 0.42, 0.62), ('this?', 0.62, 1.04)], 0.45),
        (YE, 0.12, 0.76, [('Yeah.', 0.04, 0.6)], 0.28),
        (AB, 0.08, 1.32, [('Absolutely.', 0.04, 1.1)], 0.40)]
LINES = [l['text'] for l in json.load(open(os.path.join(HERE, 'lines3.json')))[2:]] if os.path.exists(os.path.join(HERE, 'lines3.json')) else []
GAP = [0.22, 0.18, 0.18, 0.2, 0.22, 0.18, 0.2, 0.2, 0.16, 0.18, 0.18, 0.18, 0.75, 0.0]   # 0.75 after "The one who asked." so the callback can be read
MAXT = 59.4
def pcm_of(path, a=None, b=None, sr=SR):
    cut = ['-ss', str(a), '-t', str(b - a)] if a is not None else []
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *cut, '-i', path, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
def norm(x, rms=0.12):
    r = np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)) + 1e-9; x = x * rms / r; f = int(0.015 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x
def squeeze(x, wb, keep=0.2, minsil=0.28):
    env = np.convolve(np.abs(x) > 0.006, np.ones(int(0.01 * SR)), 'same') > 0; cuts = []; i = 0; n = len(x)
    while i < n:
        if not env[i]:
            j = i
            while j < n and not env[j]: j += 1
            if (j - i) / SR > minsil: cuts.append((i + int(keep * SR / 2), j - int(keep * SR / 2)))
            i = j
        else: i += 1
    out, last, shift = [], 0, []
    for a, b in cuts: out.append(x[last:a]); shift.append((b / SR, (b - a) / SR)); last = b
    out.append(x[last:]); f = lambda tt: tt - sum(d for at, d in shift if at <= tt + 1e-4)
    return np.concatenate(out), [(w, f(s), f(e)) for w, s, e in wb]
nk = lambda w: re.sub(r"[^\w]", '', w.lower())
# 1) whisper word times on the take
m = WhisperModel('small.en', device='cpu', compute_type='int8')
segs, _ = m.transcribe(pcm_of(TAKE, sr=16000), word_timestamps=True, language='en')
WH = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
json.dump(WH, open(os.path.join(OUT, 'el', 'clancy_v3_words.json'), 'w'))
# 2) script tokens -> whisper times (sequence alignment; unmatched tokens interpolated)
toks = [(li, tk) for li, l in enumerate(LINES) for tk in l.split()]
sm = difflib.SequenceMatcher(None, [nk(t) for _, t in toks], [nk(w) for w, _, _ in WH], autojunk=False)
tt = [None] * len(toks)
for a, b, n in sm.get_matching_blocks():
    for q in range(n): tt[a + q] = (WH[b + q][1], WH[b + q][2])
known = [i for i, v in enumerate(tt) if v]
for i in range(len(tt)):
    if tt[i] is None:
        p = max([k for k in known if k < i], default=None); q = min([k for k in known if k > i], default=None)
        s0 = tt[p][1] if p is not None else 0.0; e0 = tt[q][0] if q is not None else s0 + 0.4; np_ = (q if q is not None else i + 1) - (p if p is not None else i - 1) - 1
        k = i - (p if p is not None else i - 1); d = (e0 - s0) / max(1, np_ + 0); tt[i] = (s0 + d * (k - 1), s0 + d * k)
print('matched', len(known), 'of', len(toks))
X = pcm_of(TAKE)
parts, words, lines, t = [], [], [], 0.0
for i, (f, a, b, ws, gap) in enumerate(OPEN):
    x = norm(pcm_of(f, a, b), 0.13); parts.append(x)
    if i in (0, 3): lines.append({'text': '', 's': 0.0 if i == 0 else round(t - 0.05, 3), 'e': 0})
    for w, s, e in ws: words.append({'w': w, 's': round(t + s, 3), 'e': round(t + e, 3), 'br': w[-1] in '.,!?', 'open': True})
    t += len(x) / SR; lines[-1]['e'] = round(t, 3); parts.append(np.zeros(int(gap * SR), np.float32)); t += gap
lines[0]['text'] = 'Victor, did you do this? Answer me, Victor! Did you do this?'; lines[1]['text'] = 'Yeah. Absolutely.'
T0 = t; nparts = []; nwords = []; nlines = []; tn = 0.0
for li, (txt, gap) in enumerate(zip(LINES, GAP)):
    idx = [k for k, (l2, _) in enumerate(toks) if l2 == li]; a = max(0.0, tt[idx[0]][0] - 0.04); b = tt[idx[-1]][1] + 0.08
    x = X[int(a * SR):int(b * SR)].copy(); wb = [(toks[k][1], tt[k][0] - a, tt[k][1] - a) for k in idx]
    x, wb = squeeze(x, wb); x = norm(x, 0.12); nparts.append(x); s0 = tn
    for w, s, e in wb: nwords.append({'w': w, 's': tn + max(0, s), 'e': tn + e, 'br': w[-1] in '.,!?…:'})
    tn += len(x) / SR; nlines.append({'text': txt, 's': s0 - 0.08, 'e': tn}); nparts.append(np.zeros(int(gap * SR), np.float32)); tn += gap
N = np.concatenate(nparts); tempo = max(1.0, (T0 + len(N) / SR + 0.5) / MAXT * 0 + (len(N) / SR) / (MAXT - 0.5 - T0)); tempo = round(tempo, 3)
print('narration', round(len(N) / SR, 2), 'tempo', tempo)
if tempo > 1.0:
    N = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={tempo}', '-f', 'f32le', '-'], input=N.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32).copy()
for w in nwords: words.append({'w': w['w'], 's': round(T0 + w['s'] / tempo, 3), 'e': round(T0 + w['e'] / tempo, 3), 'br': w['br']})
for l in nlines: lines.append({'text': l['text'], 's': round(T0 + l['s'] / tempo, 3), 'e': round(T0 + l['e'] / tempo, 3)})
V = np.concatenate(parts + [N, np.zeros(int(0.5 * SR), np.float32)]); V = V / max(1, np.abs(V).max() / 0.9)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', os.path.join(OUT, 'voice3.wav')], input=V.astype(np.float32).tobytes(), check=True)
json.dump(words, open(os.path.join(HERE, 'words3.json'), 'w')); json.dump(lines, open(os.path.join(HERE, 'lines3.json'), 'w'), indent=1)
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:50])
print('total', round(len(V) / SR, 2))
