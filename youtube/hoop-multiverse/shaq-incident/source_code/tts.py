"""Free narration with edge-tts (generic voices, no real-person voice cloning). Writes assets/voice.wav + words.json (word boundaries) + lines.json texts.
usage: python tts.py   (needs: pip install edge-tts; trusts the session CA bundle if present)"""
import asyncio, json, os, subprocess, re
import numpy as np, edge_tts, edge_tts.communicate as ec
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, '..', 'assets'); SR = 48000
if os.path.exists('/root/.ccr/ca-bundle.crt'): ec._SSL_CTX.load_verify_locations('/root/.ccr/ca-bundle.crt')
NAR, SCR, DEEP = 'en-US-GuyNeural', 'en-US-ChristopherNeural', 'en-US-GuyNeural'
# (shot, voice, text, start, window_end, opts)
SEG = [
 (0, NAR, "In 2011, the Jupiter mission had one extra crew member. Shaquille O'Neal.", 0.12, 5.15, {}),
 (11, DEEP, "Wait... where's Shaq?", 45.3, 46.9, {'rate': '-18%', 'pitch': '-45Hz', 'fx': 'aecho=0.8:0.6:70:0.35,lowpass=f=3800'}),
 (12, NAR, "Shaq was never supposed to be there.", 47.4, 49.6, {}),
]

import wave as _w
SND = os.path.join(D, 'sounds')
# (file, src_start, src_end, place_at, gain, words-file, keep words)  — original recovered-audio clips (no profanity)
CLIPS = [
 ('keys_voice.mp3', 0.0, 1.45, 46.3, 0.9, 'keys_voice_words.json'),
]
FIX = {'keys': 'Keis', 'key': 'Kei', 'case': 'CaseOh', 'oh': None}
async def synth(voice, text, rate, pitch):
    c = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, boundary='WordBoundary'); audio = bytearray(); wb = []
    async for ch in c.stream():
        if ch['type'] == 'audio': audio += ch['data']
        elif ch['type'] == 'WordBoundary': wb.append((ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7))
    return bytes(audio), wb
def decode(b, fx=None):
    af = ['-af', fx] if fx else []
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-ac', '2', '-ar', str(SR), *af, '-f', 'f32le', '-'], input=b, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
async def main():
    TOTAL = 50.0; V = np.zeros((int(TOTAL * SR), 2), np.float32); words = []
    for shot, voice, text, st, we, o in SEG:
        rate_pct = o.get('minrate', 0); base_rate = o.get('rate')
        for _ in range(4):
            rate = base_rate or ('%+d%%' % rate_pct); pitch = o.get('pitch', '+0Hz')
            audio, wb = await synth(voice, text, rate, pitch); pcm = decode(audio, o.get('fx')); dur = len(pcm) / SR
            # trim leading/trailing silence
            nz = np.where(np.abs(pcm[:, 0]) > 0.01)[0]; a0 = nz[0] if len(nz) else 0; a1 = nz[-1] + 1 if len(nz) else len(pcm)
            lead = a0 / SR; used = (a1 - a0) / SR
            if st + used <= we + 0.02 or base_rate: break
            rate_pct = max(rate_pct, int((used / (we - st) - 1) * 100) + 4)
        i0 = int(st * SR); seg = pcm[a0:a1]; V[i0:i0 + len(seg)] += seg[:len(V) - i0]
        print(shot, voice, rate, 'start', st, 'len', round(used, 2), 'end', round(st + used, 2), 'window_end', we)
        for w, s0, e0 in wb:
            t = re.sub(r"^[^\w']+|[^\w']+$", '', w); k = t.lower()
            if k == 'oh' and words and words[-1]['w'] == 'Case': words[-1]['w'] = 'CaseOh'; words[-1]['e'] = round(st + e0 - lead, 3); continue
            if k == 'case' and 'oh' in text.lower().replace(' ', '')[:0]: pass
            words.append({'w': {'keys': 'Keis'}.get(k, t), 's': round(st + s0 - lead, 3), 'e': round(st + e0 - lead, 3), 'shot': shot})
    for fn, a, b, at, gain, wf in CLIPS:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(b - a), '-i', os.path.join(SND, fn), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
        x = np.frombuffer(raw, np.float32).reshape(-1, 2).copy(); r = np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)) + 1e-9; x *= 0.16 / r * gain
        f_ = int(0.03 * SR); x[:f_] *= np.linspace(0, 1, f_)[:, None]; x[-f_:] *= np.linspace(1, 0, f_)[:, None]
        i0 = int(at * SR); V[i0:i0 + len(x)] += x[:len(V) - i0]
        for w in json.load(open(os.path.join(SND, wf))):
            if a - 0.05 <= w['s'] < b - 0.05:
                t = re.sub(r"^[^\w']+|[^\w']+$", '', w['w']); k = t.lower()
                if k in ('keys', 'quiz'): t = 'Keis'
                if k == 'algo' and words and words[-1]['w'].lower() == 'o': words[-1]['w'] = 'O ALGO'; words[-1]['e'] = round(at + (w['e'] - a), 3); continue
                if k == 'o' : t = 'O'
                words.append({'w': t, 's': round(at + (w['s'] - a), 3), 'e': round(at + min(w['e'], b) - a, 3), 'shot': 9})
    words.sort(key=lambda z: z['s'])
    ow = json.load(open(os.path.join(SND, 'long_words.json')))
    def mp(o):
        I_ = 5.2
        if o < 8.3: return o + I_
        if o < 11.2: return None
        if o < 14.3: return o - 11.2 + I_ + 8.3
        if o < 16.0: return None
        return o - 16.0 + 16.6
    for w in ow:
        if w['s'] > 44.0: continue
        ms = mp(w['s']); me = mp(w['e'])
        if ms is None or me is None: continue
        w = dict(w, s=ms, e=me)
        tkn = re.sub(r"^[^\w']+|[^\w']+$", '', w['w']); kk = tkn.lower()
        if kk in ('nigga', 'fuck'): tkn = 'BEEP'
        if kk == 'keys': tkn = 'Keis'
        if tkn: words.append({'w': tkn, 's': w['s'], 'e': w['e'], 'shot': 0})
    words.sort(key=lambda z: z['s'])
    mx = np.abs(V).max(); V = V / mx * 0.9 if mx > 0.9 else V
    pcm16 = (V * 32767).astype(np.int16); import wave
    w = wave.open(os.path.join(D, 'voice.wav'), 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm16.tobytes()); w.close()
    json.dump([{k: x[k] for k in ('w', 's', 'e')} for x in words], open(os.path.join(HERE, 'words.json'), 'w'))
    print('words', len(words))
asyncio.run(main())
