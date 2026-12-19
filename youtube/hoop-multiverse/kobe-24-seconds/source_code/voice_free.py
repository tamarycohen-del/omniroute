"""Kobe 24 seconds: free Edge TTS take (AndrewMultilingual), whole and uncut, aligned with faster-whisper.
uncut (owner: splitting/trimming caused audible cuts). faster-whisper word times are matched to the script lines ->
lines.json + words.json; the take itself becomes k24_voice.wav (plus a short tail)."""
import json, re, subprocess, wave
import numpy as np
from faster_whisper import WhisperModel
S = '/tmp/claude-0/s/799467672445/scratchpad/'; SR = 48000; TAIL = 1.2
TEXT = [l['text'] for l in json.load(open(S + 'k24_lines_est.json'))]
tok = lambda w: re.sub(r"[^\w]", '', w).lower()
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', S + 'k24_edge.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
segs, _ = WhisperModel('base.en', device='cpu', compute_type='int8').transcribe(x[::3], word_timestamps=True, language='en', initial_prompt='Kobe Bryant, Gigi, NBA, Spurs, Raptors, San Antonio.')
W = [(tok(w.word), w.start, w.end) for s in segs for w in s.words if tok(w.word)]
lines, words, k = [], [], 0
for i, t in enumerate(TEXT):
    sw = [w for w in t.split() if tok(w)]; last = tok(sw[-1]); j = k + len(sw) - 1; c = None
    for q in range(max(k, j - 4), min(len(W), j + 6)):
        if W[q][0] == last or last in W[q][0] or W[q][0] in last: c = q; break
    if c is None: c = min(j, len(W) - 1); print('approx', i)
    ww = W[k:c + 1]
    if len(ww) == len(sw): tm = [(a, b) for _, a, b in ww]
    else:
        s0, s1 = ww[0][1], ww[-1][2]; n = [len(tok(w)) + 2 for w in sw]; cc = np.cumsum([0] + n) / sum(n)
        tm = [(s0 + (s1 - s0) * cc[q], s0 + (s1 - s0) * cc[q + 1] - 0.03) for q in range(len(sw))]; print('spread', i)
    lw = [{'w': tok(w).lower(), 'br': w.rstrip('"')[-1] in '.,!?:…', 's': round(a, 3), 'e': round(b, 3)} for w, (a, b) in zip(sw, tm)]
    for q in range(len(lw) - 1):
        if lw[q]['w'] == 'twenty' and lw[q + 1]['w'] == 'twenty': lw[q] = {'w': '2020', 'br': lw[q + 1]['br'], 's': lw[q]['s'], 'e': lw[q + 1]['e']}; lw.pop(q + 1); break
    words += lw; lines.append({'text': t, 's': 0.0 if not lines else round(ww[0][1] - 0.1, 3), 'e': round(ww[-1][2], 3)}); k = c + 1
V = np.pad(x, (0, int(TAIL * SR)))
w_ = wave.open(S + 'k24_voice.wav', 'wb'); w_.setnchannels(1); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes((np.clip(V, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
json.dump(lines, open('lines.json', 'w'), indent=1); json.dump(words, open('words.json', 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:40])
print('total', round(len(V) / SR, 2))
# whisper writes "Twenty-four" as "24": lines 7-9 fixed by hand from the raw word times (29.96 But .. 36.44 Kobe)
import re as _r
FIX = {7: (29.86, 30.9), 8: (31.5, 34.2), 9: (34.45, 36.95)}
words = [w for w in words if not any(a - 0.2 <= w['s'] <= b for a, b in [(29.8, 37.5)])]
for i, (a, b) in FIX.items():
    lines[i]['s'], lines[i]['e'] = a, b
    sw = [w for w in TEXT[i].split() if tok(w)]; n = [len(tok(w)) + 2 for w in sw]; cc = np.cumsum([0] + n) / sum(n)
    words += [{'w': tok(w), 'br': w[-1] in '.,!?:…', 's': round(a + (b - a) * cc[q], 3), 'e': round(a + (b - a) * cc[q + 1] - 0.03, 3)} for q, w in enumerate(sw)]
json.dump(lines, open('lines.json', 'w'), indent=1); json.dump(words, open('words.json', 'w'))
print('fixed 7-9')
