"""Tatum: ElevenLabs takes (Clancy, eleven_v4; owner said "תקליט ותתזמן" Dec 11 after the silent cut + text).
h0 = excited hook (lines 1-2), j0 = the rest. The real 2017 draft call (mix.py adds it at clips.json['draft'])
sits between "learned from it." and "Number three pick". Writes voice.wav, song.wav (silent), lines.json, words.json, clips.json."""
import json, os, re, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000
INTRO, GAP_H, PRE, POST = 0.1, 0.35, 0.35, 0.25
tok = lambda w: re.sub(r"^[^\w'#]+|[^\w'\-]+$", '', w).lower()
dec = lambda f: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(A, 'el', f), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                                 capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
h, j = dec('h0.mp3'), dec('j0.mp3')
HW = json.load(open(os.path.join(A, 'el', 'h0_words.json'))); JW = json.load(open(os.path.join(A, 'el', 'j0_words.json')))
TEXT = json.load(open(os.path.join(HERE, 'script_lines.json')))
ci = next(i for i, t in enumerate(TEXT) if isinstance(t, dict)); clip = TEXT[ci]
CW = [w for w in json.load(open(os.path.join(A, 'sfx', clip['clip'].replace('.wav', '_words.json')))) if w[1] < clip['to']]
CLIP_LEN = clip['to'] - clip['from']
n_before = sum(len(t.split()) for t in TEXT[2:ci])  # j0 words before "Number"
cut = (JW[n_before - 1][2] + JW[n_before][1]) / 2
h_len = HW[-1][2] + 0.15
t_j = INTRO + h_len + GAP_H                     # j0 starts here
t_clip = t_j + cut + PRE                        # draft call starts here
shift2 = CLIP_LEN + PRE + POST                  # time added to the j0 part after the cut
N = int((t_j + len(j) / SR + shift2 + 0.6) * SR); V = np.zeros((N, 2), np.float32)
def put(arr, t):
    i = int(t * SR); V[i:i + len(arr)] += arr[:N - i]
fo = int(0.02 * SR); hh = h[:int(h_len * SR)].copy(); hh[-fo:] *= np.linspace(1, 0, fo)[:, None]
put(hh, INTRO)
ic = int(cut * SR); a, b = j[:ic].copy(), j[ic:].copy(); a[-fo:] *= np.linspace(1, 0, fo)[:, None]; b[:fo] *= np.linspace(0, 1, fo)[:, None]
put(a, t_j); put(b, t_j + cut + shift2)
mk = lambda w, s, e: {'w': tok(w), 'br': w[-1] in '.,!?:', 's': round(s, 3), 'e': round(e, 3)}
groups = [[mk(w, s + INTRO, e + INTRO) for w, s, e in HW],
          [mk(w, s + t_j, e + t_j) for w, s, e in JW[:n_before]],
          [mk(w, s - clip['from'] + t_clip, min(e, clip['to']) - clip['from'] + t_clip) for w, s, e in CW],
          [mk(w, s + t_j + shift2, e + t_j + shift2) for w, s, e in JW[n_before:]]]
words = []
for g in groups:
    for w in g:
        if w['w'] == 'twenty-four' and words and words[-1]['w'] == 'twenty':  # "twenty twenty-four" -> 2024
            words[-1] = {**w, 'w': '2024', 's': words[-1]['s']}
        else:
            words.append(w)
lines, k = [], 0
for i, t in enumerate(TEXT):
    txt = t['text'] if isinstance(t, dict) else t
    n = len(txt.split()) + (len(CW) if isinstance(t, dict) else 0)
    seg = words[k:k + n]; k += n
    spoken = (' '.join(w for w, _, _ in CW) + ' ' + txt) if isinstance(t, dict) else txt
    lines.append({'emotion': 'x', 'text': spoken, 's': 0.0 if not lines else round(seg[0]['s'] - 0.05, 3), 'e': seg[-1]['e']})
assert k == len(words), (k, len(words))
for f, data in (('voice.wav', V), ('song.wav', np.zeros_like(V))):
    w_ = wave.open(os.path.join(A, f), 'wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(SR)
    w_.writeframes((np.clip(data, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
json.dump({'draft': round(t_clip, 3)}, open(os.path.join(HERE, 'clips.json'), 'w'))
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1)
json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:50])
print('total', round(lines[-1]['e'] + 0.6, 2), 'draft at', round(t_clip, 2))
