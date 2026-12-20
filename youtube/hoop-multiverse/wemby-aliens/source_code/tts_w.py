"""Free narration (edge-tts, en-US-GuyNeural) laid out line by line. Writes ../assets/voice.wav, lines.json, words.json.
Each line = one shot; the shot starts with its line. `post` = silent beat after the line (lets the action land)."""
import asyncio, json, os, re, subprocess, wave
import numpy as np, edge_tts, edge_tts.communicate as ec
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, '..', 'assets'); SR = 48000
if os.path.exists('/root/.ccr/ca-bundle.crt'): ec._SSL_CTX.load_verify_locations('/root/.ccr/ca-bundle.crt')
VOICE = 'en-US-GuyNeural'
LINES = [
 ("Game night in San Antonio. Wemby goes up for a dunk... and a UFO pulls him into the sky.", 0.35),
 ("The aliens land at center court. They want one thing. Give us back our player.", 0.3),
 ("Wemby is confused. He is from France. But the aliens point at his arms. Eight foot wingspan. Nobody on Earth is built like that.", 0.35),
 ("One game to eleven. If Wemby loses, he goes home. Their champion is thirty feet tall.", 0.4),
 ("The giant goes up for a dunk. Wemby jumps.", 1.7),
 ("Blocked. The ball flies out of the arena... and lands on Mars.", 0.5),
 ("The aliens give up. Earth can keep him.", 0.6),
 ("But security just found his real passport. Place of birth... Jupiter.", 0.0),
]
async def synth(text):
    c = edge_tts.Communicate(text, VOICE, rate='+4%', boundary='WordBoundary'); audio = bytearray(); wb = []
    async for ch in c.stream():
        if ch['type'] == 'audio': audio += ch['data']
        elif ch['type'] == 'WordBoundary': wb.append((ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7))
    return bytes(audio), wb
async def main():
    segs = []; words = []; lines = []; t = 0.05
    for text, post in LINES:
        audio, wb = await synth(text)
        pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], input=audio, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
        nz = np.where(np.abs(pcm[:, 0]) > 0.01)[0]; a0, a1 = nz[0], nz[-1] + 1; seg = pcm[a0:a1]; lead = a0 / SR; dur = len(seg) / SR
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
