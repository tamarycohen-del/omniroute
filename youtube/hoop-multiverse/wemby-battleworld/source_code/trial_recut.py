"""Part 2, two new cuts for Trial Reels (owner, Dec 27: "a real change, not the opening"). No new recording: the same narration, another story.
usage: trial_recut.py <gold film> <ice film> <sound without music .wav> <dir with the re-rendered pieces> <outdir>     frames are frames of the posted reel
door  = straight to Steph (no prisoners), ends on WHO OPENED THE DOOR?        prisoners = the heroes Victor beat, Luka first, nobody says LeBron's name"""
import subprocess, sys, wave, numpy as np
gold, ice, snd, pc, out = sys.argv[1:]
CUT = {'door': (gold, [(0, 479), (559, 566, 'm1/gold_0566.mp4', 1), (566, 656), (720, 723, 'n1/gold_0728.mp4', 0), (723, 884), (1366, 1372, 'm2/gold_1373.mp4', 1), (1372, 1704), (1704, 1729, 'e2/gold_1712.mp4', 0), (1729, 1753, 'e2/gold_1737.mp4', 0)]),
       'prisoners': (ice, [(0, 441), (559, 566, 'm1/ice_0566.mp4', 1), (566, 656), (720, 723, 'n1/ice_0728.mp4', 0), (723, 898), (1032, 1035, 'n2/ice_1040.mp4', 0), (1035, 1277), (898, 1032), (1366, 1372, 'm2/ice_1373.mp4', 1), (1372, 1453), (1587, 1589, 'n3/ice_1595.mp4', 0), (1589, 1753)])}
w = wave.open(snd); R = w.getframerate(); A = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2) / 32768; w.close()
jobs = []
for name, (film, seg) in CUT.items():
    # sound: neighbours that already follow each other stay untouched, every real join gets a 25 ms crossfade
    runs = []
    for s in seg:
        if runs and runs[-1][1] == s[0]: runs[-1][1] = s[1]
        else: runs.append([s[0], s[1]])
    n = sum(b - a for a, b in runs); F = R // 30; X = int(.0125 * R); o = np.zeros((n * F, 2)); p = 0
    for a, b in runs:
        i, j = max(0, a * F - X), min(len(A), b * F + X); x = A[i:j].copy(); q = p * F - (a * F - i)
        if a: x[:2 * X] *= np.linspace(0, 1, 2 * X)[:, None]
        if b * F + X <= len(A): x[-2 * X:] *= np.linspace(1, 0, 2 * X)[:, None]
        m = min(len(x), len(o) - q); o[q:q + m] += x[:m]; p += b - a
    wv = f'{out}/{name}.wav'; w = wave.open(wv, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(o, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
    src, fc = ['-i', film], ''; plain = [s for s in seg if len(s) == 2]; fc += f'[0:v]split={len(plain)}' + ''.join(f'[s{k}]' for k in range(len(plain))) + ';'; k = 0; lab = ''; ni = 1
    for z, s in enumerate(seg):
        if len(s) == 2: fc += f'[s{k}]trim=start_frame={s[0]}:end_frame={s[1]},setpts=PTS-STARTPTS[v{z}];'; k += 1
        else: src += ['-i', f'{pc}/{s[2]}']; fc += f'[{ni}:v]trim=start_frame={s[3]}:end_frame={s[3] + s[1] - s[0]},setpts=PTS-STARTPTS[v{z}];'; ni += 1
        lab += f'[v{z}]'
    fc += f'{lab}concat=n={len(seg)}:v=1:a=0[v]'
    jobs.append(subprocess.Popen(['ffmpeg', '-v', 'error', '-y', *src, '-i', wv, '-filter_complex', fc, '-map', '[v]', '-map', f'{ni}:a', '-r', '30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-threads', '2', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', f'{out}/victor_part2_{name}.mp4'])); print(name, n, 'frames', round(n / 30, 2), 's', runs)
sys.exit(max(j.wait() for j in jobs))
