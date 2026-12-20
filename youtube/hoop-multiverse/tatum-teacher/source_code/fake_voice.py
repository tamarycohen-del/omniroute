"""Silent version (owner: no narration, Dec 9). Reading-pace timing: estimated word times at ~2.6 words/s.
Replace with voice.py once the ElevenLabs take exists (same LINES text)."""
import json, os, re, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000
TEXT = json.load(open(os.path.join(HERE, 'script_lines.json')))
WPS, GAP, t = 2.9, 0.4, 0.15
lines, words = [], []
CLIPS = {}
for txt in TEXT:
    s = t
    if isinstance(txt, dict):  # owner's real audio clip (draft call), then a short narration line
        c = txt; CW = json.load(open(os.path.join(A, 'sfx', c['clip'].replace('.wav', '_words.json'))))
        for w, a, b in CW:
            if a < c['to']: words.append({'w': re.sub(r"[^\w'\-#]", '', w).lower(), 's': round(t + a - c['from'], 3), 'e': round(t + min(b, c['to']) - c['from'], 3)})
        CLIPS['draft'] = round(t, 3); t += c['to'] - c['from'] + 0.25
        spoken = ' '.join(w for w, a, b in CW if a < c['to']) + ' ' + c['text']; txt = c['text']
    toks = txt.split()
    for w in toks:
        d = (0.18 + 0.06 * len(re.sub(r'\W', '', w))) * (2.6 / WPS) * 0.62 + 0.12
        if w[-1] in '.,!?:': d += 0.18
        words.append({'w': re.sub(r"[^\w'\-#.]", '', w).strip('.').lower() if not w.startswith('.') else w, 'br': w[-1] in '.,!?:', 's': round(t, 3), 'e': round(t + d - 0.04, 3)}); t += d
    lines.append({'emotion': 'x', 'text': spoken if s != t and isinstance(TEXT[len(lines)], dict) else txt, 's': round(s, 3), 'e': round(t, 3)}); t += GAP
TOTAL = lines[-1]['e'] + 0.6; N = int(TOTAL * SR)
for f in ('voice.wav', 'song.wav'):
    w_ = wave.open(os.path.join(A, f), 'wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes(np.zeros((N, 2), np.int16).tobytes()); w_.close()
json.dump(CLIPS, open(os.path.join(HERE, 'clips.json'), 'w')); json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:50])
print('total', round(TOTAL, 2))
