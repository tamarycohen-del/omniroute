"""Jordan: one ElevenLabs take (Clancy, owner said "תקליט" Dec 10 after seeing the exact text) -> ../assets/voice.wav, song.wav (silent),
lines.json, words.json. Word times from ElevenLabs (assets/el/g0_words.json); lines split by script_lines.json word counts."""
import json, os, re, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000
INTRO = 0.1
tok = lambda w: re.sub(r"^[^\w']+|[^\w'\-]+$", '', w).lower()
dec = lambda f: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(A, 'el', f), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                                 capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
# Dec 10: owner asked for an excited Duncan-style hook -> h0.mp3 ([excited] ... [dramatic pause], same words) replaces j0's first two lines
CUT_H, CUT_J = 8.0, 8.2   # end of the hook in h0 / start of "Michael" line in j0
h, j = dec('h0.mp3'), dec('j0.mp3')
rms = lambda a: np.sqrt(np.mean(a[np.abs(a) > 0.01] ** 2))
h = h[:int(CUT_H * SR)] * (rms(j) / rms(h[:int(CUT_H * SR)]))
fo = int(0.03 * SR); h[-fo:] *= np.linspace(1, 0, fo)[:, None]
x = np.concatenate([h, j[int(CUT_J * SR):]])
W = json.load(open(os.path.join(A, 'el', 'h0_words.json'))) + [[w, s - CUT_J + CUT_H, e - CUT_J + CUT_H] for w, s, e in json.load(open(os.path.join(A, 'el', 'j0_words.json'))) if s >= CUT_J]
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
