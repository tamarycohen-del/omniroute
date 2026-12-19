"""Lonnie Walker voice track from per-line FREE Edge TTS takes (en-US-AndrewMultilingualNeural, rate -4%) in
the scratchpad (d<i>.mp3; audio never goes in the repo). Silence trimmed per take, lines joined with short gaps ->
scratchpad lw_voice.wav + lines.json + words.json (real timings). Word times: faster-whisper; if its word count differs
from the script line, script words are spread over the take by letter count. "twenty twenty" -> one caption word "2020"."""
import json, os, re, subprocess, wave
import numpy as np
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.abspath(__file__)); S = '/tmp/claude-0/s/799467672445/scratchpad/'; A = S + os.environ.get('TAKES', 'lw_edge') + '/'; SR = 48000; INTRO = 0.1
TEXT = [l['text'] for l in json.load(open(S + 'lw_lines_est.json'))]
GAP = {2: 0.3, 8: 0.25, 11: 0.2}  # beat after "sexually abused.", before the 4th-quarter run, before the last post
m = WhisperModel('base.en', device='cpu', compute_type='int8')
tok = lambda w: re.sub(r"^[^\w']+|[^\w'\-]+$", '', w).lower()
pcm = lambda f, sr: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
out, t, lines, words = [np.zeros(int(INTRO * SR), np.float32)], INTRO, [], []
for i, txt in enumerate(TEXT):
    f = A + f'd{i}.mp3'; x = pcm(f, SR)
    nz = np.where(np.abs(x) > 0.01)[0]; a0, a1 = max(0, nz[0] - int(0.03 * SR)), min(len(x), nz[-1] + int(0.06 * SR)); x = x[a0:a1]
    sw = [w for w in txt.split() if re.search(r'\w', w)]
    segs, _ = m.transcribe(pcm(f, 16000)[int(a0 / 3):int(a1 / 3)], word_timestamps=True, language='en', initial_prompt='Lonnie Walker, Spurs, Lakers, Warriors, Steph Curry, LeBron.')
    ww = [(w.start, w.end) for s in segs for w in s.words]
    if len(ww) != len(sw):
        s0, s1 = (ww[0][0], ww[-1][1]) if ww else (0, len(x) / SR); n = [len(tok(w)) + 2 for w in sw]; c = np.cumsum([0] + n) / sum(n)
        ww = [(s0 + (s1 - s0) * c[k], s0 + (s1 - s0) * c[k + 1] - 0.03) for k in range(len(sw))]; print('spread', i, len(sw))
    lw = [{'w': tok(w), 'br': w.rstrip('"')[-1] in '.,!?:…', 's': round(t + s, 3), 'e': round(t + e, 3)} for w, (s, e) in zip(sw, ww)]
    for k in range(len(lw) - 1):
        if lw[k]['w'] == 'twenty' and lw[k + 1]['w'] == 'twenty': lw[k] = {'w': '2020', 'br': lw[k + 1]['br'], 's': lw[k]['s'], 'e': lw[k + 1]['e']}; lw.pop(k + 1); break
    words += lw
    lines.append({'text': txt, 's': 0.0 if not lines else round(t - 0.05, 3), 'e': round(t + len(x) / SR, 3)})
    out.append(x); t += len(x) / SR; g = 0.2 + GAP.get(i, 0); out.append(np.zeros(int(g * SR), np.float32)); t += g
TOTAL = lines[-1]['e'] + 1.2; V = np.concatenate(out); V = np.pad(V, (0, max(0, int(TOTAL * SR) - len(V))))[:int(TOTAL * SR)]
w_ = wave.open(S + 'lw_voice.wav', 'wb'); w_.setnchannels(1); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes((np.clip(V, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:44])
print('total', round(TOTAL, 2))
