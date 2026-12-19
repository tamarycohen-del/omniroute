"""Curry 60s cut: one ElevenLabs take (Clancy, eleven_v4; owner approved Dec 13: "תעלה פשוט ביוטיוב מה שאתה צריך" after the preview + exact text)
-> ../assets/voice.wav, lines.json, words.json. Word times: faster-whisper on the take (assets/el/v0_words.json, whisper_words.py);
caption words keep the script spelling (TWENTY-THREE, not 23), split into lines by script_lines.json word counts."""
import json, os, re, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000; INTRO = 0.1
tok = lambda w: re.sub(r"^[^\w']+|[^\w'\-]+$", '', w).lower()
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(A, 'el', 'c0.mp3'), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
W = json.load(open(os.path.join(A, 'el', 'c0_words.json')))
ITEMS = json.load(open(os.path.join(HERE, 'script_lines_60.json'))); TEXT = [it['text'] for it in ITEMS]
script = [[w for w in t.split() if re.search(r'\w', w)] for t in TEXT]
flat = [w for l in script for w in l]
assert len(flat) == len(W), (len(flat), len(W))
words = [{'w': tok(sw), 'br': sw.rstrip('"')[-1] in '.,!?:…', 's': round(s + INTRO, 3), 'e': round(e + INTRO, 3)} for sw, (_, s, e) in zip(flat, W)]
lines, k = [], 0
for t, l in zip(TEXT, script):
    seg = words[k:k + len(l)]; k += len(l)
    lines.append({'emotion': 'x', 'shot': ITEMS[len(lines)]['shot'], 'text': t, 's': 0.0 if not lines else round(seg[0]['s'] - 0.05, 3), 'e': seg[-1]['e']})
TOTAL = lines[-1]['e'] + 2.4; N = int(TOTAL * SR)
V = np.zeros((N, 2), np.float32); i0 = int(INTRO * SR); V[i0:i0 + len(x)] = x[:N - i0]
w_ = wave.open(os.path.join(A, 'voice.wav'), 'wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(SR)
w_.writeframes((np.clip(V, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1)
json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:40])
print('total', round(TOTAL, 2)); 
