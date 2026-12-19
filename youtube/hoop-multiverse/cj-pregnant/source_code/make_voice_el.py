"""Assemble the 12 ElevenLabs line takes (assets/el/l0..l11.mp3) into one narration with exact line timings (speech sped up 10%).
usage: make_voice_el.py -> assets/voice_el.wav + assets/voice_el.lines.json"""
import json, os, subprocess
import numpy as np, soundfile as sf
SR = 48000; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
TEXT = ['What if CJ McCollum was pregnant?', "Month one. Nobody can tell. He's still cooking defenders with that step back jumper.", 'Just one problem. Every time he smells the arena popcorn... he sprints to the bench.', 'Month four. The cravings hit. Pickles and ice cream. During the timeout.', 'The coach draws up a play. CJ draws up a snack list.', 'Month six. The baby starts kicking. Every free throw, a little kick. And somehow, he still makes them all.', "Month eight. He can't see his own shoes. But nobody can get around him either.", 'Then, game seven. Ten seconds left. CJ steps to the free throw line... and his water breaks.', 'The whole arena panics. The ref drops his whistle. The mascot faints.', "A nurse runs onto the court. Push, CJ! I'm trying!", "Ten minutes later... It's a boy! Seven pounds, three ounces.", 'And his very first word? Step back.']
GAP = [0.25] * 11
SPEED = 1.1
def dec(p, tempo=1.0):
    af = ['-af', f'atempo={tempo}'] if tempo != 1.0 else []
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, *af, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
out = []; lines = []; t = 0.0
for i in range(12):
    a = dec(os.path.join(D, 'el', f'l{i}.mp3'), SPEED); idx = np.where(np.abs(a).max(axis=1) > 0.012)[0]
    a = a[max(0, idx[0] - int(0.03 * SR)): idx[-1] + int(0.08 * SR)]
    s = t + 0.03; e = t + len(a) / SR - 0.08
    out.append(a); t += len(a) / SR
    lines.append({'emotion': 'x', 'text': TEXT[i], 's': round(s, 3), 'e': round(e, 3)})
    if i < 11: out.append(np.zeros((int(GAP[i] * SR), 2), np.float32)); t += GAP[i]
sf.write(os.path.join(D, 'voice_el.wav'), np.concatenate(out), SR)
json.dump(lines, open(os.path.join(D, 'voice_el.lines.json'), 'w'), indent=1)
print('voice_el.wav', round(t, 2), 's'); print([(l['s'], l['e']) for l in lines])
