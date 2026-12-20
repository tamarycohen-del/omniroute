"""Preview timing (no voice yet): estimated word times at a Clancy-like pace. Replaced by real word times after the ElevenLabs take."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
TEXT = json.load(open(os.path.join(HERE, 'script_lines.json')))
t, lines, words = 0.2, [], []
for txt in TEXT:
    s = t
    for w in txt.replace('—', ' ').replace('…', '… ').split():
        core = re.sub(r"[^\w'\-]", '', w)
        if not core: continue
        d = 0.13 + 0.047 * len(core)
        if re.search(r'[.,!?:…]$', w): d += 0.2
        words.append({'w': core, 's': round(t, 3), 'e': round(t + d - 0.04, 3)}); t += d
    lines.append({'text': txt, 's': round(s, 3), 'e': round(t, 3)}); t += 0.3
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:40])
print('total', round(lines[-1]['e'] + 2.4, 2))
