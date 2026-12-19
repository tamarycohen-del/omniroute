"""Dennis Rodman 'The Janitor': two ElevenLabs takes (Clancy) -> ../assets/voice.wav, song.wav (silent; music = pad in mix.py), lines.json, words.json.
Word timings come from ElevenLabs (r0 = hook, r1 = story)."""
import json, os, re, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000
R0 = "He .151 .16|was .28 .4|five .52 .64|foot .72 .8|eleven... .88 1.64|cleaning 1.68 2|airport 2.2 2.4|floors 2.48 2.8|at 2.88 2.96|night... 3.04 3.76|and 3.84 3.92|he 3.96 4|became 4.08 4.24|a 4.48 4.52|five-time 4.56 5.2|NBA 5.28 5.76|champion. 5.84 6.56"
R1 = ("Dennis .151 .4|Rodman .52 .8|grew .88 .96|up 1.04 1.12|in 1.2 1.28|one 1.32 1.36|of 1.44 1.48|the 1.52 1.68|poorest 1.76 2.16|parts 2.28 2.4|of 2.48 2.56|Dallas. 2.8 3.44|His 3.56 3.68|dad 3.8 3.92|left 4.04 4.16|when 4.2 4.24|he 4.28 4.32|was 4.4 4.56|three. 5 5.493|"
      "In 5.547 5.6|high 5.64 5.68|school, 5.76 6.2|he 6.24 6.4|couldn't 6.44 6.56|even 6.68 6.8|hit 6.84 6.88|a 7.04 7.12|layup. 7.2 7.84|Benched. 7.92 8.64|Cut. 8.72 9.6|"
      "After 9.68 9.92|school, 10 10.48|he 10.52 10.56|worked 10.64 10.8|the 10.88 10.96|night 11.08 11.2|shift 11.32 11.44|as 11.48 11.52|a 11.68 11.76|janitor 11.84 12.08|at 12.16 12.24|the 12.28 12.32|Dallas 12.48 12.64|airport. 13.08 13.56|"
      "Then, 13.6 14.107|out 14.133 14.16|of 14.28 14.4|nowhere... 14.52 15.253|he 15.307 15.36|grew. 15.44 16.2|Five 16.24 16.4|eleven... 16.48 17.173|to 17.227 17.28|six 17.36 17.6|seven. 17.68 18.48|"
      "He 18.56 18.64|tried 18.68 18.88|basketball 19.04 19.36|again, 19.64 19.947|at 19.973 20|a 20.16 20.267|tiny 20.373 20.48|college 20.64 20.8|in 20.88 20.96|Oklahoma. 21 21.96|At 22 22.08|a 22.16 22.24|summer 22.32 22.4|camp, 22.6 22.84|he 22.88 22.96|helped 23.04 23.16|a 23.2 23.28|shy 23.36 23.68|thirteen-year-old 23.72 24.48|smile 24.56 24.8|again. 24.88 25.653|That 25.707 25.76|boy's 25.84 26|family 26.08 26.4|took 26.52 26.64|Dennis 26.72 26.88|in 26.96 27.12|like 27.2 27.28|their 27.36 27.44|own 27.52 27.76|son. 27.84 28.587|"
      "In 28.613 28.64|1986, 28.72 29.787|the 29.813 29.84|Bad 29.92 30.08|Boys 30.16 30.32|Pistons 30.4 30.88|drafted 31.04 31.28|him. 31.52 31.84|Pick 31.92 32|number 32.08 32.32|twenty 32.48 32.64|seven. 32.76 33.37|"
      "Everybody 33.44 33.92|wanted 34 34.16|to 34.24 34.32|score. 34.68 35.067|Dennis 35.093 35.36|wanted 35.44 35.6|the 35.64 35.68|ball 35.76 36|nobody 36.08 36.48|wanted. 36.8 37.2|Rebounds. 37.28 38.24|"
      "Seven 38.4 38.56|rebounding 38.64 39.04|titles 39.12 39.44|in 39.52 39.6|a 39.76 39.8|row. 39.84 40.44|Five 40.48 40.72|championships. 40.8 41.8|Hall 41.84 42|of 42.08 42.16|Fame. 42.24 42.971|"
      "Not 43.04 43.2|bad... 43.52 43.893|for 43.947 44|a 44.04 44.08|janitor 44.16 44.56|who 44.6 44.64|was 44.72 44.88|five 45 45.12|foot 45.16 45.2|eleven. 45.28 45.92")
P = lambda s: [(a, float(b), float(c)) for a, b, c in (x.split() for x in s.split('|'))]
N0, N1 = P(R0), P(R1)
CUTS = [0.0, 5.547, 9.68, 13.6, 18.56, 28.613, 33.44, 38.4, 43.04]  # row starts (in r1) for rows 1..9
INTRO, GAP = 0.1, 0.5
dec = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
def trim(x):
    nz = np.where(np.abs(x[:, 0]) > 0.02)[0]; lead = nz[0] / SR; x = x[nz[0]:nz[-1] + 1]
    return x * (0.17 / (np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)) + 1e-9)), lead
x0, l0 = trim(dec(os.path.join(A, 'el', 'r0.mp3'))); x1, l1 = trim(dec(os.path.join(A, 'el', 'r1.mp3')))
t1 = INTRO + len(x0) / SR + GAP
tok = lambda w: re.sub(r"^[^\w']+|[^\w']+$", '', w)
lines = [{'emotion': 'x', 'text': ' '.join(w for w, _, _ in N0), 's': INTRO, 'e': round(INTRO + len(x0) / SR, 3)}]
words = [{'w': tok(w), 's': round(INTRO + s - l0, 3), 'e': round(INTRO + e - l0, 3)} for w, s, e in N0 if tok(w)]
end1 = t1 + len(x1) / SR
for k, c in enumerate(CUTS):
    nxt = CUTS[k + 1] if k + 1 < len(CUTS) else 1e9
    ws = [w for w in N1 if c - 0.01 <= w[1] < nxt - 0.01]
    s = t1 + c - l1 if k else t1; e = min(end1, t1 + (ws[-1][2] if ws else c) - l1 + 0.15)
    lines.append({'emotion': 'x', 'text': ' '.join(w[0] for w in ws), 's': round(max(s, t1), 3), 'e': round(e, 3)})
words += [{'w': tok(w), 's': round(t1 + s - l1, 3), 'e': round(t1 + e - l1, 3)} for w, s, e in N1 if tok(w)]
TOTAL = lines[-1]['e'] + 0.6; N = int(TOTAL * SR)
V = np.zeros((N, 2), np.float32)
for st, x in [(INTRO, x0), (t1, x1)]: i0 = int(st * SR); V[i0:i0 + len(x)] += x[:N - i0]
def wr(p, X):
    w_ = wave.open(p, 'wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes((np.clip(X, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
wr(os.path.join(A, 'voice.wav'), V); wr(os.path.join(A, 'song.wav'), np.zeros((N, 2), np.float32))
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:40])
print('total', round(TOTAL, 2))
