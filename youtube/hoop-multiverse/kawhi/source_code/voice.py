"""Kawhi Leonard 'The Next Night': two ElevenLabs takes (Clancy) -> ../assets/voice.wav, song.wav (silent; music = pad in mix.py), lines.json, words.json.
Word timings come from ElevenLabs (r0 = hook, r1 = story)."""
import json, os, re, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000
R0 = "The 0.08 0.16|night 0.24 0.4|after 0.48 0.64|his 0.72 0.88|dad 1 1.12|was 1.2 1.28|killed... 1.36 2|a 2.32 2.48|sixteen-year-old 2.6 3.2|kid 3.28 3.52|walked 3.6 3.84|onto 3.96 4.08|the 4.12 4.16|court. 4.24 4.84|And 5.12 5.28|played. 5.48 5.92"
R1 = "His 0 .16|dad .24 .48|owned .56 .64|a .68 .72|car .8 .96|wash 1.04 1.28|in 1.32 1.36|Compton. 1.44 2|In 2.4 2.48|January 2.56 2.96|2008, 3.04 4|he 4.04 4.08|was 4.2 4.32|shot 4.44 4.56|and 4.64 4.72|killed 4.8 5.04|there. 5.12 5.44|Kawhi 5.84 6.24|was 6.32 6.48|sixteen. 6.56 7.4|The 7.68 7.76|next 7.84 8|night, 8.08 8.56|Kawhi 8.6 8.88|played. 8.96 9.36|After 9.84 10.08|the 10.16 10.24|game, 10.4 10.8|he 10.88 10.96|broke 11 11.2|down 11.28 11.44|crying. 11.52 12.2|He 12.4 12.56|barely 12.64 12.96|talked. 13.04 13.64|He 13.84 13.92|just 14 14.16|worked. 14.24 14.64|Pick 15.2 15.36|fifteen 15.44 15.92|in 16 16.08|the 16.12 16.16|2011 16.24 16.4|draft. 16.48 17.48|Finals 17.68 18|MVP 18.08 18.56|at 18.64 18.8|twenty-two. 18.92 19.92|Then 20 20.24|2019, 20.48 21.52|Game 21.64 21.76|7. 21.84 22.64|The 22.68 22.72|ball 22.8 23.04|bounced 23.12 23.44|on 23.52 23.6|the 23.64 23.68|rim. 23.76 24.48|One. 24.64 25.2|Two. 25.36 25.84|Three. 26.04 26.56|Four... 26.72 27.2|in! 27.4 28|The 28.08 28.16|first 28.24 28.48|Game 28.64 28.8|7 28.96 29.2|buzzer-beater 29.28 29.84|ever. 30 30.8|Two 30.88 30.96|titles. 31.04 31.76|Two 31.84 32|Finals 32.16 32.48|MVPs. 32.56 33.52|For 33.84 33.92|the 33.96 34|dad 34.08 34.4|who 34.56 34.64|never 34.72 34.96|got 35.04 35.12|to 35.2 35.28|see 35.36 35.44|it. 35.56 35.92"
P = lambda s: [(a, float(b), float(c)) for a, b, c in (x.split() for x in s.split('|'))]
N0, N1 = P(R0), P(R1)
SPLIT, D = 33.7, 3.9 + 5.2  # +5.2 s for the sister line (k2); pause after 'Two Finals MVPs.' for Kawhi's own 'I'm a fun guy' + laugh (owner's clips)
N1 = [(w, s + D, e + D) if s >= SPLIT else (w, s, e) for w, s, e in N1]
CUTS = [0.0, 2.4, 7.68, 12.4, 15.2, 17.68, 20.0, 30.88, 33.84 + D]  # row starts (in r1) for rows 1..9
INTRO, GAP = 0.1, 0.5
dec = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
def trim(x):
    nz = np.where(np.abs(x[:, 0]) > 0.02)[0]; lead = nz[0] / SR; x = x[nz[0]:nz[-1] + 1]
    return x * (0.17 / (np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)) + 1e-9)), lead
x0, l0 = trim(dec(os.path.join(A, 'el', 'k0.mp3'))); x1, l1 = trim(dec(os.path.join(A, 'el', 'k1.mp3')))
t1 = INTRO + len(x0) / SR + GAP
tok = lambda w: re.sub(r"^[^\w']+|[^\w']+$", '', w)
lines = [{'emotion': 'x', 'text': ' '.join(w for w, _, _ in N0), 's': INTRO, 'e': round(INTRO + len(x0) / SR, 3)}]
words = [{'w': tok(w), 's': round(INTRO + s - l0, 3), 'e': round(INTRO + e - l0, 3)} for w, s, e in N0 if tok(w)]
end1 = t1 + len(x1) / SR + D
for k, c in enumerate(CUTS):
    nxt = CUTS[k + 1] if k + 1 < len(CUTS) else 1e9
    ws = [w for w in N1 if c - 0.01 <= w[1] < nxt - 0.01]
    s = t1 + c - l1 if k else t1; e = min(end1, t1 + (ws[-1][2] if ws else c) - l1 + 0.15)
    lines.append({'emotion': 'x', 'text': ' '.join(w[0] for w in ws), 's': round(max(s, t1), 3), 'e': round(e, 3)})
words += [{'w': tok(w), 's': round(t1 + s - l1, 3), 'e': round(t1 + e - l1, 3)} for w, s, e in N1 if tok(w)]
N2 = [('Years', .16, .4), ('later,', .48, 1.12), ('his', 1.2, 1.36), ('own', 1.44, 1.6), ('sister', 1.76, 2.08), ('got', 2.16, 2.32), ('life', 2.4, 2.64), ('in', 2.72, 2.8), ('prison.', 2.84, 3.68), ('He', 3.76, 3.84), ('kept', 3.96, 4.08), ('going...', 4.16, 4.8)]
x2, l2 = trim(dec(os.path.join(A, 'el', 'k2.mp3')))
_g0 = t1 + 33.52 - l1 + 0.3; _fl = 2.0 - 0.3; _ll = 2.062
t2 = round(_g0 + _fl + 0.05 + _ll + 0.15, 3)  # sister line starts right after the laugh
lines.insert(9, {'emotion': 'x', 'text': ' '.join(w for w, _, _ in N2), 's': t2, 'e': round(t2 + len(x2) / SR, 3)})
words += [{'w': tok(w), 's': round(t2 + a - l2, 3), 'e': round(t2 + b - l2, 3)} for w, a, b in N2]
words.sort(key=lambda w: w['s'])
TOTAL = lines[-1]['e'] + 0.6; N = int(TOTAL * SR)
V = np.zeros((N, 2), np.float32)
cut = int((SPLIT - l1) * SR)
fun = dec(os.path.join(A, 'sfx', 'fun_guy.wav'))[int(0.3 * SR):] * 2.6; lau = dec(os.path.join(A, 'sfx', 'laugh.wav')) * 2.4
g0 = t1 + 33.52 - l1 + 0.3
CLIPS = {'fun': round(g0, 3), 'laugh': round(g0 + len(fun) / SR + 0.05, 3)}
for st, x in [(INTRO, x0), (t1, x1[:cut]), (t1 + cut / SR + D, x1[cut:]), (CLIPS['fun'], fun), (CLIPS['laugh'], lau), (t2, x2)]: i0 = int(st * SR); V[i0:i0 + len(x)] += x[:N - i0]
json.dump(CLIPS, open(os.path.join(HERE, 'clips.json'), 'w'))
def wr(p, X):
    w_ = wave.open(p, 'wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes((np.clip(X, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
wr(os.path.join(A, 'voice.wav'), V); wr(os.path.join(A, 'song.wav'), np.zeros((N, 2), np.float32))
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:40])
print('total', round(TOTAL, 2))
