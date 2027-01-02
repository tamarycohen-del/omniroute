"""YouTube cut (<=60 s, music limit): same Clancy takes, pauses squeezed to <=0.24 s, 0.18 s between lines,
and line 6 starts at "Almost" (drops "He slept on his brother's couch." - the hook already says it). -> assets/el/c0.mp3"""
import os, subprocess, numpy as np
EL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'el'); SR = 48000
def load(i): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(EL, 'clancy', f'l{i}.mp3'), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
def squeeze(x, mg=0.24):
    fr = int(0.01 * SR); a = np.abs(x).max(1); env = np.array([a[j:j + fr].max() for j in range(0, len(a), fr)]); loud = env > 0.012
    idx = np.where(loud)[0]; s0 = max(0, idx[0] - 3); x = x[s0 * fr:(idx[-1] + 8) * fr]; loud = loud[s0:idx[-1] + 8]
    out, j, n = [], 0, len(loud)
    while j < n:
        k = j
        while k < n and loud[k] == loud[j]: k += 1
        if loud[j]: out.append(x[j * fr:k * fr])
        else: keep = min(k - j, int(mg * 100)); out += [x[j * fr:(j + keep // 2) * fr], x[(k - (keep - keep // 2)) * fr:k * fr]]
        j = k
    return np.concatenate(out)
parts = []
for i in range(14):
    x = load(i)
    if i == 6: x = x[int(1.92 * SR):]  # "Almost" starts at 2.00 s in the take (ElevenLabs alignment)
    parts.append(squeeze(x))
    if i < 13: parts.append(np.zeros((int(0.18 * SR), 2), np.float32))
y = np.concatenate(parts); print('audio', round(len(y) / SR, 2))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '192k', os.path.join(EL, 'c0.mp3')], input=y.tobytes(), check=True)
