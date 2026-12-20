"""Wemby Doomsday: builds the voice track + words.json + lines.json.
Opening = the owner's clips with the music removed (UVR-MDX vocals, kept in the scratchpad only, never committed):
  trailer question lines, then Wemby's real "Yeah." + "Absolutely." Gaps tightened so there is no dead air.
Then the story is narrated with a FREE generic voice (edge-tts en-US-GuyNeural, no voice cloning), one take per line.
usage: python voice.py <scratchpad_dir> [2]   -> <scratchpad>/wd/voice[2].wav, source_code/words[2].json, lines[2].json
Version 2 = the "always second" script (owner idea, Dec 20). Version 3 = the story rewrite (promise, Battleworld, throne)."""
import asyncio, json, os, re, subprocess, sys
import numpy as np, edge_tts, edge_tts.communicate as ec
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
if os.path.exists('/root/.ccr/ca-bundle.crt'): (getattr(ec, '_SSL_CTX', None) or ec.SSL_CTX).load_verify_locations('/root/.ccr/ca-bundle.crt')
SP = sys.argv[1]; SEP = os.path.join(SP, 'wemby_ref', 'up', 'sepout'); OUT = os.path.join(SP, 'wd'); os.makedirs(OUT, exist_ok=True)
TR, YE, AB = [os.path.join(SEP, f'{n}_(Vocals)_UVR-MDX-NET-Voc_FT.wav') for n in ('trailer', 'yeah', 'absolutely')]
# (file, from, to, words, gap after)
OPEN = [(TR, 3.55, 4.80, [('Victor,', 0.07, 0.45), ('did', 0.5, 0.67), ('you', 0.67, 0.81), ('do', 0.81, 0.97), ('this?', 0.97, 1.19)], 0.30),
        (TR, 6.70, 8.32, [('Answer', 0.04, 0.34), ('me,', 0.42, 0.62), ('Victor!', 0.9, 1.52)], 0.30),  # full 'Victor!' (ends 8.22 in the stem)
        (TR, 9.54, 10.64, [('Did', 0.06, 0.26), ('you', 0.26, 0.42), ('do', 0.42, 0.62), ('this?', 0.62, 1.04)], 0.45),
        (YE, 0.12, 0.76, [('Yeah.', 0.04, 0.6)], 0.28),
        (AB, 0.08, 1.32, [('Absolutely.', 0.04, 1.1)], 0.40)]
NAR = 'en-US-GuyNeural'
LINES = ["February 2025. Doctors find a blood clot in his shoulder.",
         "Season over. Just like that.",
         "People asked if the seven-foot-four kid would ever be the same.",
         "July. The doctors clear him.",
         "And he comes back angrier.",
         "He leads the league in blocks. Again.",
         "The first player ever voted Defensive Player of the Year by every single voter.",
         "He beats the champs in a Game 7, on their floor.",
         "All the way to the NBA Finals.",
         "He lost to the Knicks. Now he wants it back.",
         "So... who's stopping Victor now?"]
GAP = [0.22, 0.30, 0.22, 0.22, 0.30, 0.22, 0.28, 0.22, 0.30, 0.35, 0.0]
VER = sys.argv[2] if len(sys.argv) > 2 else ''
if VER == '2':  # owner (Dec 20): four finals, four times second -> Doom-style revenge on the NBA
    LINES = ["Victor Wembanyama has played four finals. He lost all four.",
             "Paris, 2024. The Olympic final, at home, against Team USA. Silver.",
             "Then, December 2025. The NBA Cup final. The Spurs led after three... and the Mighty New York Knicks scored 35 in the fourth.",
             "Six months later, the NBA Finals. The Mighty Knicks. Again.",
             "And nine days ago, another Cup final. 30 points, 14 rebounds... and the Incredible Boston Celtics win.",
             "Four finals. Four times second.",
             "So Victor did it.",
             "His worlds collided. He didn't save them. He rebuilt them, in his name.",
             "Now, he's doing it to the NBA.",
             "32 points a night. 12 rebounds.",
             "Second in the league in scoring... for now.",
             "The Knicks. The Celtics. He remembers every one.",
             "And this time... there is no second."]
    GAP = [0.30, 0.28, 0.28, 0.28, 0.30, 0.35, 0.25, 0.28, 0.22, 0.22, 0.30, 0.30, 0.0]
if VER == '3':  # owner (Dec 20, v3): story structure: promise -> 4 finals -> the decision -> Battleworld -> both ends -> twist (Luka first) -> throne
    LINES = ["Victor Wembanyama has played four finals in his career. And what happened made him decide to do something no one expected him to do.",
             "Paris. The Olympic final, at home. Silver.",
             "The NBA Cup. The Knicks score 35 in the fourth. Second.",
             "The NBA Finals. The Knicks. Again.",
             "Nine days ago, 30 points and 14 rebounds... and the Celtics win.",
             "Four finals. Four times second. So here's what no one expected:",
             "If he can't win their finals... he'll take their whole league.",
             "So he caused the incursions. Every NBA world, in every universe, crashing into each other... until only one was left. His.",
             "Now he blocks almost four shots a game.",
             "Grabs 13 rebounds. Scores 32. Both ends of the floor.",
             "Number one on the MVP ladder.",
             "But one list still says second. Scoring.",
             "And the man in first... is Luka Donchich. The one who asked.",
             "So Victor is coming for him. And this time... there is no second."]
    GAP = [0.30, 0.25, 0.25, 0.28, 0.30, 0.25, 0.28, 0.28, 0.22, 0.25, 0.25, 0.25, 0.30, 0.0]
def pcm_of(path, a=None, b=None):
    cut = ['-ss', str(a), '-t', str(b - a)] if a is not None else []
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *cut, '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
def squeeze(x, wb, keep=0.24, minsil=0.32):
    """v2: shorten the long pauses edge-tts puts between sentences (no dead air), and shift the word times to match"""
    env = np.convolve(np.abs(x) > 0.006, np.ones(int(0.01 * SR)), 'same') > 0; cuts = []; i = 0; n = len(x)
    while i < n:
        if not env[i]:
            j = i
            while j < n and not env[j]: j += 1
            if (j - i) / SR > minsil: cuts.append((i + int(keep * SR / 2), j - int(keep * SR / 2)))
            i = j
        else: i += 1
    out, last, shift = [], 0, []
    for a, b in cuts: out.append(x[last:a]); shift.append((b / SR, (b - a) / SR)); last = b
    out.append(x[last:]); f = lambda tt: tt - sum(d for at, d in shift if at <= tt + 1e-4)
    return np.concatenate(out), [(w, f(s), f(e)) for w, s, e in wb]
def norm(x, rms=0.12):
    r = np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)) + 1e-9; x = x * rms / r; f = int(0.015 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x
async def synth(text):
    c = edge_tts.Communicate(text, NAR, rate=('+14%' if VER in ('2', '3') else '+6%'), pitch='-4Hz', boundary='WordBoundary'); audio = bytearray(); wb = []
    async for ch in c.stream():
        if ch['type'] == 'audio': audio += ch['data']
        elif ch['type'] == 'WordBoundary': wb.append((ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7))
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], input=bytes(audio), capture_output=True, check=True).stdout, np.float32).copy()
    return x, wb
async def main():
    parts, words, lines, t = [], [], [], 0.0
    for i, (f, a, b, ws, gap) in enumerate(OPEN):
        x = norm(pcm_of(f, a, b), 0.13); parts.append(x)
        if i in (0, 3): lines.append({'text': '', 's': 0.0 if i == 0 else round(t - 0.05, 3), 'e': 0})
        for w, s, e in ws: words.append({'w': w, 's': round(t + s, 3), 'e': round(t + e, 3), 'br': w[-1] in '.,!?', 'open': True})
        t += len(x) / SR; lines[-1]['e'] = round(t, 3); parts.append(np.zeros(int(gap * SR), np.float32)); t += gap
    lines[0]['text'] = 'Victor, did you do this? Answer me, Victor! Did you do this?'; lines[1]['text'] = 'Yeah. Absolutely.'
    for k, (txt, gap) in enumerate(zip(LINES, GAP)):
        x, wb = await synth(txt); nz = np.where(np.abs(x) > 0.008)[0]; a0, a1 = nz[0], nz[-1] + 1; lead = a0 / SR
        x = x[a0:a1]; wb = [(w, s - lead, e - lead) for w, s, e in wb]
        if VER in ('2', '3'): x, wb = squeeze(x, wb)
        x = norm(x, 0.12); parts.append(x); s0 = t
        for w, s, e in wb: words.append({'w': w, 's': round(t + s, 3), 'e': round(t + e, 3), 'br': False})
        toks = txt.split(); ws_ = [w for w in words if w['s'] >= s0 - 0.01]
        for w in ws_:  # punctuation from the script for pauses / caption breaks
            m = next((tk for tk in toks if re.sub(r"[^\w'-]", '', tk).lower() == re.sub(r"[^\w'-]", '', w['w']).lower()), None)
            if m: w['br'] = m[-1] in '.,!?…'; toks.remove(m)
        t += len(x) / SR; lines.append({'text': txt, 's': round(s0 - 0.08, 3), 'e': round(t, 3)})
        parts.append(np.zeros(int(gap * SR), np.float32)); t += gap
    V = np.concatenate(parts + [np.zeros(int(0.5 * SR), np.float32)]); V = V / max(1, np.abs(V).max() / 0.9)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', os.path.join(OUT, f'voice{VER}.wav')], input=V.astype(np.float32).tobytes(), check=True)
    json.dump(words, open(os.path.join(HERE, f'words{VER}.json'), 'w')); json.dump(lines, open(os.path.join(HERE, f'lines{VER}.json'), 'w'), indent=1)
    for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:50])
    print('total', round(len(V) / SR, 2))
asyncio.run(main())
