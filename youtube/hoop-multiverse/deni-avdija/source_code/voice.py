"""Deni Avdija voice track from per-line takes assets/el/d<i>.mp3 (draft = free Edge TTS; swap in the approved Clancy takes later,
same file names). Silence trimmed per take, lines joined with short gaps -> ../assets/voice.wav, lines.json, words.json.
Word times: faster-whisper per take; if its word count differs from the script line, script words are spread over the take
by letter count (captions keep the script spelling)."""
import json, os, re, subprocess, wave
import numpy as np
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000; INTRO = 0.1
TEXT = json.load(open(os.path.join(HERE, 'script_lines.json')))
GAP = {6: 0.45, 9: 0.3}  # extra beat after "And then... it happened." and before LeBron
m = WhisperModel('small.en', device='cpu', compute_type='int8')
tok = lambda w: re.sub(r"^[^\w']+|[^\w'\-]+$", '', w).lower()
pcm = lambda f, sr, ch: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', str(ch), '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
out, t, lines, words = [np.zeros(int(INTRO * SR), np.float32)], INTRO, [], []
for i, txt in enumerate(TEXT):
    f = os.path.join(A, 'el', f'd{i}.mp3'); x = pcm(f, SR, 1)
    nz = np.where(np.abs(x) > 0.01)[0]; a0, a1 = max(0, nz[0] - int(0.03 * SR)), min(len(x), nz[-1] + int(0.06 * SR)); x = x[a0:a1]
    sw = [w for w in txt.split() if re.search(r'\w', w)]
    segs, _ = m.transcribe(pcm(f, 16000, 1)[int(a0 / 3):int(a1 / 3)], word_timestamps=True, language='en', initial_prompt='Deni Avdija, LeBron James, Portland, Washington, All-Star, MVP.')
    ww = [(w.start, w.end) for s in segs for w in s.words]
    if len(ww) != len(sw):
        s0, s1 = (ww[0][0], ww[-1][1]) if ww else (0, len(x) / SR); n = [len(tok(w)) + 2 for w in sw]; c = np.cumsum([0] + n) / sum(n)
        ww = [(s0 + (s1 - s0) * c[k], s0 + (s1 - s0) * c[k + 1] - 0.03) for k in range(len(sw))]
        print('spread', i, len(sw))
    for w, (s, e) in zip(sw, ww): words.append({'w': tok(w), 'br': w.rstrip('"')[-1] in '.,!?:…', 's': round(t + s, 3), 'e': round(t + e, 3)})
    lines.append({'text': txt, 's': 0.0 if not lines else round(t - 0.05, 3), 'e': round(t + len(x) / SR, 3)})
    out.append(x); t += len(x) / SR; g = 0.24 + GAP.get(i, 0); out.append(np.zeros(int(g * SR), np.float32)); t += g
TOTAL = lines[-1]['e'] + float(os.environ.get('TAIL', 2.0)); V = np.concatenate(out); V = np.pad(V, (0, max(0, int(TOTAL * SR) - len(V))))[:int(TOTAL * SR)]
V = np.repeat(V[:, None], 2, 1)
w_ = wave.open(os.path.join(A, 'voice.wav'), 'wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes((np.clip(V, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:44])
print('total', round(TOTAL, 2))
