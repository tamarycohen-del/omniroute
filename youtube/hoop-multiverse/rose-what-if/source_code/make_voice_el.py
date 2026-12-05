"""Assemble the 8 ElevenLabs line takes (assets/el/l0..l7.mp3) into one narration with exact line timings (speech slightly sped up 5%).
usage: make_voice_el.py -> assets/voice_el.wav + assets/voice_el.lines.json"""
import json, os, subprocess
import numpy as np, soundfile as sf
SR = 48000; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
TEXT = ["What if Derrick Rose never got injured?", "Before that night, he was the youngest MVP in NBA history. Twenty two years old.", "The number one pick. Rookie of the Year. Sixty two wins. And the top seed in the East.",
        "Then he went down. And Miami won the next two championships. LeBron's first two rings.", "Now rewind. What if Rose stays healthy, and Chicago meets Miami in twenty twelve?",
        "Chicago wins. LeBron's first ring? Gone. Twenty thirteen? Bulls again. His second ring? Gone.",
        "LeBron ends with two titles, not four. And Rose, the kid from Chicago, gets a ring in his own city. Maybe two. And the greatest of all time debate... changes.", "One knee. One landing. And history changed."]
GAP = [4.75, 0.3, 0.3, 0.35, 0.35, 0.35, 0.35]
SPEED = 1.05
def dec(p, tempo=1.0):
    af = ['-af', f'atempo={tempo}'] if tempo != 1.0 else []
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, *af, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
out = []; lines = []; t = 0.0
for i in range(8):
    a = dec(os.path.join(D, 'el', f'l{i}.mp3'), SPEED); idx = np.where(np.abs(a).max(axis=1) > 0.012)[0]
    a = a[max(0, idx[0] - int(0.03 * SR)): idx[-1] + int(0.08 * SR)]
    s = t + 0.03; e = t + len(a) / SR - 0.08
    out.append(a); t += len(a) / SR
    lines.append({'emotion': 'x', 'text': TEXT[i], 's': round(s, 3), 'e': round(e, 3)})
    if i < 7: out.append(np.zeros((int(GAP[i] * SR), 2), np.float32)); t += GAP[i]
sf.write(os.path.join(D, 'voice_el.wav'), np.concatenate(out), SR)
json.dump(lines, open(os.path.join(D, 'voice_el.lines.json'), 'w'), indent=1)
print('voice_el.wav', round(t, 2), 's'); print([(l['s'], l['e']) for l in lines])
