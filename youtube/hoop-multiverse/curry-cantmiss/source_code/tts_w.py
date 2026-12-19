"""Free narration (edge-tts, en-US-GuyNeural) laid out line by line. Writes ../assets/voice.wav, lines.json, words.json.
Each line = one shot; the shot starts with its line. `post` = silent beat after the line (lets the action land)."""
import asyncio, json, os, re, subprocess, wave
import numpy as np, edge_tts, edge_tts.communicate as ec
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, '..', 'assets'); SR = 48000
if os.path.exists('/root/.ccr/ca-bundle.crt'): ec._SSL_CTX.load_verify_locations('/root/.ccr/ca-bundle.crt')
VOICE = 'en-US-GuyNeural'
LINES = [
 ("Steph Curry woke up today... and he cannot miss. Not one shot.", 0.3),
 ("That night in Oklahoma City. Tied game. Three seconds left.", 0.15),
 ("CLIP", 0.2),
 ("And if he had never missed in his whole career? Fifty points a game. Over fifty three thousand points. Way more than LeBron's all time record.", 0.35),
 ("But never missing has one problem. One second left, down two, one free throw. If he makes it, they lose. He has to miss.", 0.3),
 ("He shoots it backwards. The ball turns around... and goes in. Warriors lose by one.", 0.6),
 ("At midnight, the curse moves on. To the worst free throw shooter in history.", 0.4),
 ("Shaq. Ten for ten.", 0.0),
]
CLIP = os.path.join(D, 'ref', 'curry_clip.mov')
CLIP_WORDS = [('They', 0.0), ('do', 0.54), ('have', 0.74), ('a', 0.92), ('timeout', 1.04), ('Curry', 2.68), ('way', 3.08), ('downtown', 3.38), ('BANG!', 3.82), ('BANG!', 4.56), ('Oh', 5.72), ('what', 6.24), ('a', 6.42), ('shot', 6.58), ('from', 6.88), ('Curry!', 7.18)]
async def synth(text):
    c = edge_tts.Communicate(text, VOICE, rate='+4%', boundary='WordBoundary'); audio = bytearray(); wb = []
    async for ch in c.stream():
        if ch['type'] == 'audio': audio += ch['data']
        elif ch['type'] == 'WordBoundary': wb.append((ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7))
    return bytes(audio), wb
async def main():
    segs = []; words = []; lines = []; t = 0.05
    for text, post in LINES:
        if text == 'CLIP':
            seg = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', CLIP, '-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
            r_ = np.sqrt(np.mean(seg[np.abs(seg) > 0.01] ** 2)) + 1e-9; seg *= 0.16 / r_; dur = len(seg) / SR
            segs.append((t, seg)); lines.append({'emotion': 'x', 'text': 'CLIP', 's': round(t, 3), 'e': round(t + dur, 3)})
            for w_, s_ in CLIP_WORDS: words.append({'w': w_, 's': round(t + s_, 3), 'e': round(t + s_ + 0.3, 3)})
            t += dur + post; continue
        li = len(lines); elp = os.path.join(D, 'el', f'c{li}.mp3')
        pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', elp, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
        pcm *= 0.17 / (np.sqrt(np.mean(pcm[np.abs(pcm) > 0.01] ** 2)) + 1e-9)
        wj = json.load(open(elp.replace('.mp3', '_words.json'))); toks = text.split()
        if len(wj) == len(toks): wj = [dict(w, w=tk) for w, tk in zip(wj, toks)]
        FIXW = {'50': 'Fifty', '53': 'Fifty-three', '000': 'thousand', 'Lebron\'s': "LeBron's"}
        wb = [(FIXW.get(w['w'], w['w']), w['s'], w['e']) for w in wj]
        nz = np.where(np.abs(pcm[:, 0]) > 0.02)[0]; a0, a1 = nz[0], nz[-1] + 1; seg = pcm[a0:a1]; lead = a0 / SR; dur = len(seg) / SR
        segs.append((t, seg)); lines.append({'emotion': 'x', 'text': text, 's': round(t, 3), 'e': round(t + dur, 3)})
        for w, s0, e0 in wb:
            tk = re.sub(r"^[^\w']+|[^\w']+$", '', w)
            if tk: words.append({'w': tk, 's': round(t + s0 - lead, 3), 'e': round(t + e0 - lead, 3)})
        t += dur + post
    total = lines[-1]['e'] + 0.45; V = np.zeros((int(total * SR) + 1, 2), np.float32)
    for st, seg in segs: i0 = int(st * SR); V[i0:i0 + len(seg)] += seg[:len(V) - i0]
    w = wave.open(os.path.join(D, 'voice.wav'), 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(V, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
    json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
    for i, l in enumerate(lines): print(i, l['s'], l['e'])
    print('total', round(total, 2))
asyncio.run(main())
