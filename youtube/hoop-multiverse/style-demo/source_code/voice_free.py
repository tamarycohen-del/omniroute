"""Kobe 81: free Edge TTS voice (en-US-AndrewMultilingualNeural), delivered like the owner's "learn how to speak" reel:
each short chunk is its own TTS call, joined with a designed pause; strong chunks get a small pitch lift and a slower rate,
the hook a slightly quicker grabbing read. Word times are spread inside each chunk's measured speech span."""
import json, re, subprocess, os
import numpy as np
S = '/tmp/claude-0/s/799467672445/scratchpad/k81/'; os.makedirs(S, exist_ok=True); SR = 24000; V = 'en-US-AndrewMultilingualNeural'
STY = {'n': ('-2%', '+0Hz'), 'e': ('-6%', '+6Hz'), 'h': ('+4%', '+4Hz')}
L = [
 [("Kobe's team was losing by 18.", .25, 'h'), ("So he decided…", .2, 'h'), ("to do it alone.", .55, 'e')],
 [("And what happened next", .12, 'n'), ("had only happened once", .1, 'e'), ("in NBA history.", .5, 'n')],
 [("Not Jordan.", .25, 'n'), ("Not LeBron.", .25, 'n'), ("Nobody…", .3, 'e'), ("except one man.", .5, 'n')],
 [("January 2006.", .3, 'n'), ("The Lakers, at home,", .1, 'n'), ("against the Raptors.", .4, 'n')],
 [("At halftime,", .1, 'n'), ("Kobe had 26 points…", .3, 'e'), ("and they were still losing.", .5, 'n')],
 [("So he kept shooting.", .4, 'e')],
 [("Thirty points.", .3, 'e'), ("Forty.", .3, 'e'), ("Fifty.", .5, 'e')],
 [("In the third quarter alone,", .1, 'n'), ("he scored 27.", .5, 'e')],
 [("But he didn't stop.", .55, 'e')],
 [("Sixty.", .3, 'e'), ("Seventy.", .35, 'e'), ("The whole arena was chanting MVP.", .5, 'n')],
 [("And his coach", .1, 'n'), ("still didn't take him out.", .5, 'n')],
 [("With 43 seconds left,", .15, 'n'), ("he walked to the free-throw line.", .55, 'n')],
 [("Two free throws.", .45, 'n'), ("Eighty-one points.", .5, 'e')],
 [("The Lakers won by 18…", .3, 'e'), ("the same 18 they were losing by.", .6, 'n')],
 [("Follow to help us get to 1,000 followers.", .0, 'n')],
]
def tts(t, st, f):
    r, p = STY[st]; subprocess.run(['edge-tts', '--voice', V, f'--rate={r}', f'--pitch={p}', '--text', t, '--write-media', f], check=True, capture_output=True)
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
def span(x):  # trim silence
    e = np.convolve(np.abs(x), np.ones(240) / 240, 'same'); i = np.where(e > 0.01)[0]; return (i[0], i[-1]) if len(i) else (0, len(x))
cw = lambda w: re.sub(r"[^\w,'-]", '', w).strip(',').lower()
out, lines, words, t = [np.zeros(int(.05 * SR), np.float32)], [], [], .05; n = 0
for li, ch in enumerate(L):
    ls = None
    for txt, pz, st in ch:
        x = tts(txt, st, S + f'c{n}.mp3'); n += 1; a, b = span(x); x = x[max(0, a - 480): b + 960]; a0 = t + min(a, 480) / SR; b0 = a0 + (b - a) / SR
        ws = [w for w in txt.split() if cw(w)]; wt = np.cumsum([0] + [len(cw(w)) + 2 for w in ws]); wt = wt / wt[-1]
        for q, w in enumerate(ws): words.append({'w': cw(w), 'br': w[-1] in '.,!?…', 's': round(a0 + (b0 - a0) * wt[q], 3), 'e': round(a0 + (b0 - a0) * wt[q + 1] - .03, 3)})
        ls = a0 if ls is None else ls; le = b0
        out += [x, np.zeros(int(pz * SR), np.float32)]; t += len(x) / SR + pz
    lines.append({'text': ' '.join(c[0] for c in ch), 's': 0.0 if li == 0 else round(ls - .05, 3), 'e': round(le, 3)})
y = np.concatenate(out + [np.zeros(int(1.0 * SR), np.float32)])
import wave; w_ = wave.open(S + 'k81_voice.wav', 'wb'); w_.setnchannels(1); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
json.dump(lines, open('lines.json', 'w'), indent=1); json.dump(words, open('words.json', 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:50])
print('total', round(len(y) / SR, 2))
