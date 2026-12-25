"""Adds Steph's huddle to the recorded part 3 (owner, Dec 25: "All-Stars... assemble."; Clancy, eleven_v4, 71 credits) between lines 12 and 13. Everything after it moves by D (whole frames).
The new words belong to line 12, so no shot changes its line number. Run once, after voice_p3.py.   usage: p3_insert.py <nar.wav> <take.mp3> <out.wav>"""
import json, os, subprocess, sys, wave
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000; OFF = .12; TEMPO = 1.08; D = 121 / 30
WD = json.load(open(H + '/p3_words.json')); assert not any('Stars' in w['w'] for w in WD), 'already inserted'
w = wave.open(sys.argv[1]); N = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.; k = next(i for i, x in enumerate(WD) if x['l'] == 13); e12 = WD[k - 1]['e']; cut = (e12 + WD[k]['s']) / 2
PH = [(.12, 1.72, e12 + .24, [('And', .14, .26), ('Steph', .32, .68), ('puts', .77, .9), ('his', .96, 1.06), ('hand', 1.12, 1.4), ('in.', 1.44, 1.69)]), (2.28, 3.17, None, [('All-Stars...', 2.30, 3.13)]), (3.39, 4.2, None, [('assemble.', 3.41, 4.16)])]; GAP = [0, .25, .42]
X = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[2], '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
new = np.zeros(int(round(D * SR))); words = []; end = 0
for (a, b, at, ws), gp in zip(PH, GAP):
    at = at or end + gp; y = X[int(a * SR):int(b * SR)].copy(); f = int(.012 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={TEMPO}', '-f', 'f32le', '-'], input=y.tobytes(), capture_output=True, check=True).stdout, np.float32)
    y = np.tanh(y * .12 / np.sqrt(np.mean(y[np.abs(y) > .01] ** 2)) * 1.1); i = int((at - cut) * SR); new[i:i + len(y)] += y[:len(new) - i]; end = at + (b - a) / TEMPO
    words += [dict(w=t, s=round(at + (p - a) / TEMPO, 3), e=round(at + (q - a) / TEMPO, 3), l=12) for t, p, q in ws]
c = int((cut - OFF) * SR); out = np.concatenate([N[:c], new, N[c:]])
WD = WD[:k] + words + [dict(x, s=round(x['s'] + D, 3), e=round(x['e'] + D, 3)) for x in WD[k:]]; json.dump(WD, open(H + '/p3_words.json', 'w'))
L = json.load(open(H + '/p3_lines.json')); L[12]['e'] = words[-1]['e']; L[12]['t'] += ' And Steph puts his hand in. All-Stars... assemble.'
for l in L[13:]: l['s'] = round(l['s'] + D, 3); l['e'] = round(l['e'] + D, 3)
json.dump(L, open(H + '/p3_lines.json', 'w'), indent=0)
z = wave.open(sys.argv[3], 'wb'); z.setnchannels(1); z.setsampwidth(2); z.setframerate(SR); z.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes()); print('cut', cut, 'len', len(out) / SR, words, 'next', WD[k + 8]['w'], WD[k + 8]['s'])
