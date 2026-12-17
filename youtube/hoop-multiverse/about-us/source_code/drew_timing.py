"""Real ElevenLabs take (Drew, assets/el/drew_v1.mp3 + its word timings) -> lines.json, words.json and the voice wav in the scratchpad (no shifting: the take's own pauses)."""
import json, os, re, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); EL = os.path.join(HERE, '..', 'assets', 'el')
S = '/tmp/claude-0/s/799467672445/scratchpad/about/'
W = json.load(open(os.path.join(EL, 'drew_v1_words.json'))); L = json.load(open(os.path.join(HERE, 'script_lines.json')))
sc = [[w for w in t.split() if re.search(r'\w', w)] for t in L]; assert sum(map(len, sc)) == len(W), (sum(map(len, sc)), len(W))
words, lines, k = [], [], 0
for li, l in enumerate(sc):
    seg = W[k:k + len(l)]; k += len(l)
    ws = [{'w': re.sub(r"^[^\w']+|[^\w'\-]+$", '', t).lower(), 's': s, 'e': e} for t, s, e in seg]
    words += ws; lines.append({'text': L[li], 's': 0.0 if not lines else round(ws[0]['s'] - 0.05, 3), 'e': ws[-1]['e']})
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1, ensure_ascii=False); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(EL, 'drew_v1.mp3'), '-af', 'apad=pad_dur=1.5', '-ac', '1', '-ar', '48000', S + 'voice_free.wav'], check=True)
for l in lines: print(l['s'], l['e'], l['text'][:40])
