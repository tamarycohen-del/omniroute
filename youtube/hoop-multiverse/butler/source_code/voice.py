"""Jimmy Butler: three existing ElevenLabs takes (Clancy; b0 = owner-approved hook, b1/b2 = story) + the owner's
real draft-call clip -> ../assets/voice.wav, song.wav (silent), lines.json, words.json, clips.json.
Word timings: faster-whisper (assets/el/bN_words.json). No new recording."""
import json, os, re, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000
GAP, INTRO = 0.25, 0.1
# one row per shot. Parts: ('b0', from, to) = existing take; str = new line, not recorded yet (silent, estimated
# timing at 3 words/s); 'CLIP' = owner's real 2011 draft call. Script v2 (owner, Dec 7): opening like his reference video.
ROWS = [
    [('b0', 0.0, 9.09)],
    [('b3', 0.0, 6.2)],     # His father left ... alone.
    [('b3', 6.2, 10.7)],    # He slept on friends' couches ...
    [('b3', 10.7, 13.8)],   # Until one friend, Jordan Leslie, brought him home.
    [('b3', 13.8, 18.0)],   # His mom already had six kids... but she let Jimmy stay.
    [('b3', 18.0, 23.0)],   # No big college ... Marquette called.
    ['CLIP', ('b3', 23.0, 25.7)],  # draft call + The very last pick of the first round.
    [('b3', 25.7, 30.75)],  # As a rookie ... Every single night.
    [('b3', 30.75, 36.3)],  # Six-time All-Star ... eighth seed.
    [('b2', 14.6, 19.68)],  # The kid who heard ... you can stay.
]
CLIP = {'clip': 'owner_clip.wav', 'from': 1.1, 'to': 10.65}
FIX = {'tombaugh': 'tomball'}
dec = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                                             capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
tok = lambda w: re.sub(r"^[^\w']+|[^\w'\-]+$", '', w).lower()


def words_of(name):
    out = []
    for w, s, e in json.load(open(os.path.join(A, 'el', name + '_words.json'))):
        if w.startswith('-') and out:  # "All -Star" -> "all-star"
            out[-1] = [out[-1][0] + w, out[-1][1], e]
        else:
            out.append([w, s, e])
    return out


TAKES = {n: dec(os.path.join(A, 'el', n + '.mp3')) for n in ('b0', 'b2', 'b3')}
TW = {n: words_of(n) for n in TAKES}
for n in TAKES:  # same loudness for the three takes
    x = TAKES[n]; TAKES[n] = x * (0.17 / (np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)) + 1e-9))
parts, lines, words, clips = [], [], [], {}


def say(text, t):
    """Silent placeholder for a line not recorded yet: estimated word times."""
    for w in text.split():
        d = (0.18 + 0.06 * len(re.sub(r'\W', '', w))) * 0.52 + 0.12 + (0.22 if w[-1] in '.,!?' else 0)
        if tok(w): words.append({'w': tok(w), 's': round(t, 3), 'e': round(t + d - 0.04, 3)})
        t += d
    return t


t = INTRO
for row in ROWS:
    s, texts = t, []
    for part in row:
        if part == 'CLIP':
            CW = json.load(open(os.path.join(A, 'sfx', 'owner_clip_words.json')))
            for w, ca, cb in CW:
                if ca < CLIP['to']:
                    words.append({'w': tok(w), 's': round(t + ca - CLIP['from'], 3), 'e': round(t + min(cb, CLIP['to']) - CLIP['from'], 3)})
            clips['draft'] = round(t, 3); t += CLIP['to'] - CLIP['from'] + 0.25
        elif isinstance(part, str):
            t = say(part, t) + 0.15; texts.append(part)
        else:
            n, a, b = part
            seg = TAKES[n][int(a * SR):int(b * SR)]
            nz = np.where(np.abs(seg[:, 0]) > 0.01)[0]
            lead = nz[0] / SR
            seg = seg[nz[0]:nz[-1] + 1]
            parts.append((t, seg))
            ws = [w for w in TW[n] if a - 0.01 <= w[1] < b - 0.01]
            for w, ws_, we in ws:
                k = FIX.get(tok(w), tok(w))
                if k: words.append({'w': k, 's': round(t + ws_ - a - lead, 3), 'e': round(t + we - a - lead, 3)})
            t += len(seg) / SR; texts.append(' '.join(w[0] for w in ws))
    lines.append({'emotion': 'x', 'text': ' '.join(texts), 's': round(s, 3), 'e': round(t, 3)})
    t += GAP
TOTAL = lines[-1]['e'] + 0.6; N = int(TOTAL * SR)
V = np.zeros((N, 2), np.float32)
for st, seg in parts:
    i0 = int(st * SR); V[i0:i0 + len(seg)] += seg[:N - i0]
for f, data in (('voice.wav', V), ('song.wav', np.zeros_like(V))):
    w_ = wave.open(os.path.join(A, f), 'wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(SR)
    w_.writeframes((np.clip(data, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
json.dump(clips, open(os.path.join(HERE, 'clips.json'), 'w'))
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1)
json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:60])
print('total', round(TOTAL, 2))
