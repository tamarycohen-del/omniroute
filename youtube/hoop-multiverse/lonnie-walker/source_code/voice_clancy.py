"""Lonnie Walker: the approved Clancy take (ElevenLabs eleven_v4, one take of all 14 lines) in the scratchpad
(lw_clancy.mp3; audio never goes in the repo) -> split into lines by faster-whisper word times matched to the script ->
per-line clips d<i>.mp3 in lw_clancy/ -> voice_free.py-style layout via the same code path (A dir is an argument)."""
import json, os, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
S = '/tmp/claude-0/s/799467672445/scratchpad/'; SR = 48000; OUT = S + 'lw_clancy/'; os.makedirs(OUT, exist_ok=True)
TEXT = [l['text'] for l in json.load(open(S + 'lw_lines_est.json'))]
tok = lambda w: re.sub(r"[^\w]", '', w).lower()
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', S + 'lw_clancy.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
x16 = x[::3]
m = WhisperModel('base.en', device='cpu', compute_type='int8')
segs, _ = m.transcribe(x16, word_timestamps=True, language='en', initial_prompt='Lonnie Walker, Spurs, Lakers, Warriors, Steph Curry, LeBron.')
W = [(tok(w.word), w.start, w.end) for s in segs for w in s.words if tok(w.word)]
# last word of every script line, in order; find it in the transcript after the previous cut
cuts, k = [], 0
for i, t in enumerate(TEXT):
    last = tok(t.split()[-1]); n = len([w for w in t.split() if tok(w)])
    j = k + n - 1; best = None
    for q in range(max(k, j - 4), min(len(W), j + 6)):
        if W[q][0] == last or (last in W[q][0] or W[q][0] in last): best = q; break
    if best is None: best = min(j, len(W) - 1); print('approx', i, last, W[best][0])
    cuts.append(best); k = best + 1
st = 0.0
for i, c in enumerate(cuts):
    e = W[c][2] + 0.08 if i < len(cuts) - 1 else len(x) / SR
    nxt = W[c + 1][1] if c + 1 < len(W) else len(x) / SR
    e = min(e + 0.1, (W[c][2] + nxt) / 2)
    seg = x[int(st * SR):int(e * SR)]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', OUT + f'd{i}.mp3'], input=seg.tobytes(), check=True)
    print(i, round(st, 2), round(e, 2), TEXT[i][:40]); st = e
