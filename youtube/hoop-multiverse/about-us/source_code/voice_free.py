"""Places each line of the free edge-tts take at its timeline spot (same shifts as prep.py) -> voice_free.wav in the scratchpad."""
import json, re, subprocess, wave, numpy as np
S = '/tmp/claude-0/s/799467672445/scratchpad/about/'
W = json.load(open(S + 'edge_words.json')); L = json.load(open('script_lines.json')); SR = 48000
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', S + 'edge.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
sc = [[w for w in t.split() if re.search(r'\w', w)] for t in L]
lines = json.load(open('lines.json')); tot = lines[-1]['e'] + 1.5; V = np.zeros(int(tot * SR), np.float32); k = 0; sh = 0.3
for li, l in enumerate(sc):
    seg = W[k:k + len(l)]; k += len(l)
    if li: sh += 0.25
    a = max(seg[0][1] - 0.05, 0); b = seg[-1][2] + 0.12; y = x[int(a * SR):int(b * SR)]; p = int((a + sh) * SR); V[p:p + len(y)] += y[:len(V) - p]
w = wave.open(S + 'voice_free.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(V, -1, 1) * 32767).astype(np.int16).tobytes()); w.close(); print('tot', round(tot, 2))
