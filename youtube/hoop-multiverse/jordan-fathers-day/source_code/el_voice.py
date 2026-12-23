"""Clancy take (ElevenLabs eleven_v4, one take) -> voice.wav + words.json + lines.json. Words come from the script, times from whisper.
Pauses over 0.5 s are tightened to 0.5 s. Usage: python3 el_voice.py <dir with take.mp3>"""
import difflib, json, re, subprocess, sys, wave, numpy as np
from faster_whisper import WhisperModel
S = sys.argv[1] + '/'; SR = 48000; KEEP = .5
LINES = [l['text'] for l in json.load(open('lines.json'))]
pcm = lambda sr: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', S + 'take.mp3', '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
seg, _ = WhisperModel('small.en', device='cpu', compute_type='int8').transcribe(pcm(16000), word_timestamps=True, language='en')
WH = [(w.word.strip(), w.start, w.end) for s in seg for w in s.words]; print('HEARD:', ' '.join(w for w, _, _ in WH))
NUM = {'fourteen': '14', 'six': '6', 'seventytwo': '72'}; nk = lambda w: (lambda x: NUM.get(x, x))(re.sub(r'[^\w]', '', w.lower()))
tok = [(i, w) for i, l in enumerate(LINES) for w in l.split()]; tt = [None] * len(tok)
for a, b, n in difflib.SequenceMatcher(None, [nk(w) for _, w in tok], [nk(w) for w, _, _ in WH], autojunk=False).get_matching_blocks():
    for q in range(n): tt[a + q] = WH[b + q][1:]
miss = [tok[i][1] for i, v in enumerate(tt) if not v]; print('unmatched:', miss)
for i in range(len(tt)):
    if not tt[i]:
        q = next((k for k in range(i, len(tt)) if tt[k]), None); s = tt[i - 1][1] if i else 0.; e = tt[q][0] if q else s + .4; tt[i] = (s, s + (e - s) / ((q or i + 1) - i))
X = pcm(SR); env = np.convolve(np.abs(X), np.ones(960) / 960, 'same') > .006; on = np.where(env)[0]; a0, b0 = max(0, on[0] - 1200), min(len(X), on[-1] + 7200)
cut = []; i = a0
while i < b0:   # silent runs longer than KEEP
    if env[i]: i += 1; continue
    j = i
    while j < b0 and not env[j]: j += 1
    if (j - i) / SR > KEEP and j < b0: h = int(KEEP * SR / 2); cut.append((i + h, j - h))
    i = j
out, last = [], a0
for a, b in cut: out.append(X[last:a]); last = b
out.append(X[last:b0]); Y = np.concatenate(out + [np.zeros(int(1.6 * SR), np.float32)])
f = lambda t: round(max(0., t - a0 / SR - sum((min(b, t * SR) - a) / SR for a, b in cut if t * SR > a)), 3)
W = [[re.sub(r'[^\w\'-]', '', w), f(tt[k][0]), f(tt[k][1])] for k, (_, w) in enumerate(tok)]; W[0][1] = 0.
json.dump(W, open('words.json', 'w')); L = []
for i, l in enumerate(LINES): ix = [k for k, (q, _) in enumerate(tok) if q == i]; L.append({'s': W[ix[0]][1], 'text': l, 'e': W[ix[-1]][2]}); print(L[-1]['s'], L[-1]['e'], l)
json.dump(L, open('lines.json', 'w'), indent=1)
o = wave.open(S + 'voice.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(Y / max(1, np.abs(Y).max() / .9), -1, 1) * 32767).astype(np.int16).tobytes()); o.close()
print('raw', round(len(X) / SR, 2), 'cuts', [(round(a / SR, 1), round((b - a) / SR, 2)) for a, b in cut], 'total', round(len(Y) / SR, 2))
