"""Part 2 narration with the FREE edge-tts voice (draft; the owner approves the ElevenLabs take later).
usage: python3 voice_free.py <outdir> [rate]  -> <outdir>/nar.wav (starts at 0) + p2_lines.json, p2_words.json here (times include OFF, the opening)"""
import asyncio, json, os, subprocess, sys
import numpy as np, edge_tts, edge_tts.communicate as ec
CA = '/root/.ccr/ca-bundle.crt'
if os.path.exists(CA): (getattr(ec, '_SSL_CTX', None) or ec.SSL_CTX).load_verify_locations(CA)
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000; PRE = 'p3' if os.environ.get('P3') else 'p2'; OFF = 8.4; OUT = sys.argv[1]; RATE = sys.argv[2] if len(sys.argv) > 2 else '+12%'
LINES = ["Victor Wembanyama destroyed every world in the NBA. But he missed one man.",
 "LeBron James. He was in the NBA before Victor was even born.",
 "But now there's only one world left. Battleworld. And nobody on it remembers LeBron.",
 "It has one rule. You play Victor one-on-one. You lose, you're his.",
 "Shai lost. Game 7, on his own floor. So now he's in Valhalla.",
 "Luka got traded. Again. Now he just announces Victor's name.",
 "Spida once scored seventy-one. So Victor keeps him frozen, like a trophy.",
 "And Ant? Knee surgery. He hasn't played since October.",
 "But one prisoner remembers everything. Steph.",
 "Because Paris was the first final Victor ever lost. And Steph took that gold.",
 "But tonight, his door opens. And Steph smiles.",
 "You're late."]
if os.environ.get('P3'):   # part 3 draft: P3=1 reads p3_script.txt (one line each, "| gap" at the end), story starts at 0
    OFF = .12; q = [l.rsplit('|', 1) for l in open(os.path.join(H, 'p3_script.txt')).read().strip().split('\n')]; LINES = [a.strip() for a, _ in q]
GAP = [float(b) for _, b in q] if os.environ.get('P3') else [.16, .16, .16, .16, .14, .14, .14, .16, .16, .14, .16, .4, 0]
async def one(t):
    c = edge_tts.Communicate(t, 'en-US-GuyNeural', rate=RATE, pitch='-4Hz', boundary='WordBoundary'); a = bytearray(); w = []
    async for ch in c.stream():
        if ch['type'] == 'audio': a += ch['data']
        elif ch['type'] == 'WordBoundary': w.append((ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7))
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], input=bytes(a), capture_output=True, check=True).stdout, np.float32).copy()
    return x, w
def tight(x, w, keep=.17, mn=.24):
    on = np.convolve(np.abs(x) > .006, np.ones(480), 'same') > 0; cut = []; i = 0; n = len(x)
    while i < n:
        if on[i]: i += 1; continue
        j = i
        while j < n and not on[j]: j += 1
        if i == 0: cut.append((0, max(0, j - 480)))
        elif j == n: cut.append((i + 960, n))
        elif (j - i) / SR > mn: cut.append((i + int(keep * SR / 2), j - int(keep * SR / 2)))
        i = j
    out = []; last = 0
    for a, b in cut: out.append(x[last:a]); last = b
    out.append(x[last:]); f = lambda t: t - sum((min(b, t * SR) - a) / SR for a, b in cut if t * SR > a)
    return np.concatenate(out), [(q, f(s), f(e)) for q, s, e in w]
async def main():
    takes = await asyncio.gather(*[one(t) for t in LINES]); buf = []; L = []; W = []; t = OFF
    for i, (x, w) in enumerate(takes):
        x, w = tight(x, w); x = x * .12 / (np.sqrt(np.mean(x[np.abs(x) > .01] ** 2)) + 1e-9); n = len(x) / SR
        toks = LINES[i].split()   # words with punctuation back
        W += [dict(w=(toks[k] if len(toks) == len(w) else q), s=round(t + s, 3), e=round(t + e, 3), l=i) for k, (q, s, e) in enumerate(w)]
        L.append(dict(i=i, s=round(t, 3), e=round(t + n, 3), t=LINES[i])); buf += [x, np.zeros(int(GAP[i] * SR), np.float32)]; t += n + GAP[i]
    y = np.concatenate(buf); y = np.tanh(y * 1.1); os.makedirs(OUT, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', 'pipe:0', os.path.join(OUT, 'nar.wav')], input=y.astype(np.float32).tobytes(), check=True)
    json.dump(L, open(os.path.join(H, PRE + '_lines.json'), 'w'), indent=0); json.dump(W, open(os.path.join(H, PRE + '_words.json'), 'w'))
    for l in L: print(l['i'], l['s'], l['e'], l['t'])
    print('end', round(t, 2))
asyncio.run(main())
