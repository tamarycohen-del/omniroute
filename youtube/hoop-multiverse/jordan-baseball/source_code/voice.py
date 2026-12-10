"""Jordan: one ElevenLabs take (Clancy, owner said "תקליט" Dec 10 after seeing the exact text) -> ../assets/voice.wav, song.wav (silent),
lines.json, words.json. Word times from ElevenLabs (assets/el/g0_words.json); lines split by script_lines.json word counts."""
import json, os, re, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000
INTRO = 0.1
tok = lambda w: re.sub(r"^[^\w']+|[^\w'\-]+$", '', w).lower()
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(A, 'el', 'j0.mp3'), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                                 capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
W = json.load(open(os.path.join(A, 'el', 'j0_words.json')))
TEXT = json.load(open(os.path.join(HERE, 'script_lines.json')))
words = [{'w': '.202' if tok(w) == 'two-oh-two' else tok(w), 'br': w[-1] in '.,!?:', 's': round(s + INTRO, 3), 'e': round(e + INTRO, 3)} for w, s, e in W]
lines, k = [], 0
for txt in TEXT:
    n = len(txt.split()); seg = words[k:k + n]; k += n
    lines.append({'emotion': 'x', 'text': txt, 's': 0.0 if not lines else seg[0]['s'] - 0.05, 'e': seg[-1]['e']})
assert k == len(words)
TOTAL = lines[-1]['e'] + 0.6; N = int(TOTAL * SR)
V = np.zeros((N, 2), np.float32); i0 = int(INTRO * SR); V[i0:i0 + len(x)] = x[:N - i0]
for f, data in (('voice.wav', V), ('song.wav', np.zeros_like(V))):
    w_ = wave.open(os.path.join(A, f), 'wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(SR)
    w_.writeframes((np.clip(data, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
json.dump({}, open(os.path.join(HERE, 'clips.json'), 'w'))
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1)
json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, round(l['s'], 2), l['e'], l['text'][:50])
print('total', round(TOTAL, 2))
