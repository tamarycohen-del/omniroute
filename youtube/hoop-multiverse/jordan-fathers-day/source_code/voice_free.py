"""Free Edge TTS narration (en-US-AndrewMultilingualNeural). Each chunk is its own call joined with a designed pause.
Word times come from the service's WordBoundary events. Usage: python3 voice_free.py <outDir>  -> voice.wav there, words.json + lines.json here."""
import asyncio, edge_tts, hashlib, os, json, re, subprocess, sys, wave, numpy as np
S = sys.argv[1] + '/'; SR = 48000; V = 'en-US-AndrewMultilingualNeural'
STY = {'n': ('-2%', '+0Hz'), 'e': ('-7%', '+4Hz'), 'h': ('+4%', '+4Hz'), 's': ('-12%', '-3Hz')}   # normal, emphasis, hook, soft
L = [
 [("Michael Jordan just won the title.", .16, 'h'), ("So why is he crying on the floor?", .45, 'e')],
 [("The reason was hiding", .04, 'n'), ("on the calendar.", .4, 'e')],
 [("Five years earlier, he won his first title.", .15, 'n'), ("He cried that night too.", .25, 'n'), ("But his dad was right next to him.", .4, 'e')],
 [("They won again.", .15, 'n'), ("And again.", .3, 'n'), ("But one month after the third title,", .1, 'n'), ("his dad was gone.", .45, 's')],
 [("So Michael quit basketball.", .35, 'e')],
 [("When he finally came back,", .08, 'n'), ("he lost in the playoffs.", .3, 'n')],
 [("So the next season,", .08, 'n'), ("the Bulls won 72 games.", .2, 'e'), ("No team had ever done that.", .35, 'n')],
 [("In the Finals, they needed one more win.", .2, 'n'), ("But they lost two in a row.", .35, 'e')],
 [("So it came down to Game 6.", .2, 'n'), ("But he couldn't find his shot.", .22, 'n'), ("He missed fourteen.", .35, 'e')],
 [("The Bulls won anyway.", .25, 'n'), ("So Michael grabbed the ball,", .1, 'n'), ("lay down on the floor,", .1, 'n'), ("and cried.", .5, 's')],
 [("It was his first title without his dad.", .4, 's'), ("And it was Father's Day.", .0, 's')],
]
SEM = asyncio.Semaphore(4)
async def fetch(t, st):   # cached per chunk; the free service stalls at times, so: short timeout + retries
    f = S + 'c_' + hashlib.md5((V + st + str(STY[st]) + t).encode()).hexdigest()[:12]
    if os.path.exists(f + '.json'): return open(f + '.mp3', 'rb').read(), json.load(open(f + '.json'))
    r, p = STY[st]
    for k in range(9):
        async with SEM:
            try:
                b = b''; ws = []
                async with asyncio.timeout(8):
                    async for c in edge_tts.Communicate(t, V, rate=r, pitch=p, boundary='WordBoundary').stream():
                        if c['type'] == 'audio': b += c['data']
                        elif c['type'] == 'WordBoundary': ws.append((c['text'], c['offset'] / 1e7, (c['offset'] + c['duration']) / 1e7))
                if b and ws: open(f + '.mp3', 'wb').write(b); json.dump(ws, open(f + '.json', 'w')); return b, ws
            except Exception as e: print('retry', k, type(e).__name__, t[:30], flush=True)
        await asyncio.sleep(1)
    raise SystemExit('failed: ' + t)
async def tts(t, st):
    b, ws = await fetch(t, st)
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], input=b, capture_output=True, check=True).stdout, np.float32)
    return x, ws
async def main():
    flat = [(li, *c) for li, l in enumerate(L) for c in l]; R = await asyncio.gather(*[tts(t, s) for _, t, _, s in flat])
    out, words, lines, t = [], [], [], 0.0
    for (li, txt, pz, st), (x, ws) in zip(flat, R):
        e = np.convolve(np.abs(x), np.ones(480) / 480, 'same'); i = np.where(e > .008)[0]; a = max(0, i[0] - 900); b = min(len(x), i[-1] + 2400)
        for w, s, en in ws: words.append([w, round(t + max(0, s - a / SR), 3), round(t + en - a / SR, 3)])
        if len(lines) <= li: lines.append({'s': round(t, 3), 'text': ''})
        lines[li]['text'] = (lines[li]['text'] + ' ' + txt).strip()
        out += [x[a:b], np.zeros(int(pz * SR), np.float32)]; t += (b - a + int(pz * SR)) / SR; lines[li]['e'] = round(t - pz, 3)
    y = np.concatenate(out + [np.zeros(int(1.6 * SR), np.float32)]); w_ = wave.open(S + 'voice.wav', 'wb'); w_.setnchannels(1); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
    json.dump(words, open('words.json', 'w')); json.dump(lines, open('lines.json', 'w'), indent=1)
    for l in lines: print(l['s'], l['e'], l['text'])
    print('total', len(y) / SR); print(' '.join(f'{w}@{s}' for w, s, _ in words))
asyncio.run(main())
