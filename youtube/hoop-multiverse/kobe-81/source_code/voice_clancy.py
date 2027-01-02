"""Kobe 81: the approved Clancy take (ElevenLabs eleven_v4, one take, clancy_text in script.md), used whole and uncut.
Word times come straight from ElevenLabs (clancy_words.json, tags removed); lines = the 15 script lines by word count."""
import json, re, subprocess
S = '/tmp/claude-0/s/799467672445/scratchpad/k81/'
W = json.load(open('clancy_words.json')); N = [13, 11, 8, 9, 11, 4, 4, 8, 4, 8, 8, 10, 5, 12, 8]; assert sum(N) == len(W), (sum(N), len(W))
cw = lambda w: re.sub(r"[^\w,'-]", '', w).strip(',').lower()
words, lines, k = [], [], 0
for i, n in enumerate(N):
    ww = W[k:k + n]; k += n
    words += [{'w': cw(t), 'br': t[-1] in '.,!?…', 's': s, 'e': e} for t, s, e in ww]
    lines.append({'text': ' '.join(t for t, _, _ in ww), 's': 0.0 if i == 0 else round(ww[0][1] - 0.08, 3), 'e': ww[-1][2]})
json.dump(lines, open('lines.json', 'w'), indent=1); json.dump(words, open('words.json', 'w'))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', S + 'clancy.mp3', '-af', 'apad=pad_dur=0.6', '-ar', '48000', '-ac', '1', S + 'k81_clancy.wav'], check=True)
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:40])
