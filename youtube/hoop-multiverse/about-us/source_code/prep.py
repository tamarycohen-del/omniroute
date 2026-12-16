"""About-us video: timing from the free edge-tts take (not used as audio) + clip frames cut from our own finished videos."""
import json, os, re, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); HM = os.path.join(HERE, '..', '..')
W = json.load(open('/tmp/claude-0/s/799467672445/scratchpad/about/edge_words.json'))
L = json.load(open(os.path.join(HERE, 'script_lines.json')))
sc = [[w for w in t.split() if re.search(r'\w', w)] for t in L]; assert sum(map(len, sc)) == len(W)
GAP = 0.25; words = []; lines = []; k = 0; sh = 0.3
for li, l in enumerate(sc):
    seg = W[k:k + len(l)]; k += len(l)
    if li: sh += GAP
    ws = [{'w': re.sub(r"^[^\w']+|[^\w'\-]+$", '', sw).lower(), 's': round(s + sh, 3), 'e': round(e + sh, 3)} for sw, (_, s, e) in zip(l, seg)]
    words += ws; lines.append({'text': L[li], 's': 0.0 if not lines else round(ws[0]['s'] - 0.05, 3), 'e': ws[-1]['e']})
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1, ensure_ascii=False); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:50])
CL = {  # name: (video, start, seconds)
 'jb': ('jaylen-brown/jaylen_voice_only.mp4', 0.3, 1.6), 'lin': ('lin-sanity/lin_voice_only.mp4', 21.95, 1.6), 'rose': ('rose-50/rose_draft_free_voice.mp4', 4.9, 2.0),
 'deni': ('deni-avdija/deni_voice_only.mp4', 50.0, 1.2), 'kd': ('durant-mvp/durant_ig_voice_only.mp4', 53.6, 1.2), 'r50': ('rose-50/rose_draft_free_voice.mp4', 29.6, 1.2), 'lwin': ('lin-sanity/lin_voice_only.mp4', 44.6, 1.2)}
D = os.path.join(HERE, 'clips'); os.makedirs(D, exist_ok=True); meta = {}
for n, (v, s, d) in CL.items():
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(s), '-t', str(d), '-i', os.path.join(HM, v), '-vf', 'fps=30,scale=1080:1920', '-q:v', '3', os.path.join(D, n + '_%03d.jpg')], check=True)
    meta[n] = len([f for f in os.listdir(D) if f.startswith(n + '_')])
STILLS = {'s_jb': ('jaylen-brown/jaylen_voice_only.mp4', 40), 's_lin': ('lin-sanity/lin_voice_only.mp4', 46), 's_rose': ('rose-50/rose_draft_free_voice.mp4', 31), 's_deni': ('deni-avdija/deni_voice_only.mp4', 51),
          's_kd': ('durant-mvp/durant_ig_voice_only.mp4', 20), 's_kaw': ('kawhi/kawhi_leonard.mp4', 10)}
for n, (v, t) in STILLS.items():
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', os.path.join(HM, v), '-frames:v', '1', '-vf', 'scale=540:960', '-q:v', '3', os.path.join(D, n + '.jpg')], check=True)
json.dump(meta, open(os.path.join(HERE, 'clips.json'), 'w')); print(meta)
