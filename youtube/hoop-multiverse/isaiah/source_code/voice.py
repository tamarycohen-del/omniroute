"""Isaiah Thomas: ElevenLabs narration (Clancy) + the source clip's song (intro, low bed, outro). Writes ../assets/voice.wav, ../assets/song.wav, lines.json, words.json."""
import json, os, re, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000
W = {  # ElevenLabs word timings (start,end) per line
 'n1': [("Five",0,.24),("foot",.32,.56),("nine.",.76,1.2),("The",1.44,1.6),("very",1.68,1.92),("last",2,2.24),("pick",2.32,2.56),("in",2.6,2.64),("the",2.72,2.8),("2011",2.92,3.36),("draft.",3.44,4.4),("Number",4.52,4.64),("sixty.",4.8,5.52)],
 'n2': [("Six",0,.32),("years",.44,.56),("later,",.64,1.12),("in",1.2,1.28),("Boston,",1.36,2.08),("he",2.12,2.16),("was",2.24,2.4),("one",2.44,2.48),("of",2.52,2.56),("the",2.64,2.8),("best",2.92,3.04),("scorers",3.12,3.52),("on",3.6,3.68),("the",3.76,3.84),("planet.",3.92,4.8),("Almost",5,5.2),("twenty",5.36,5.52),("nine",5.6,5.76),("points",5.92,6.08),("a",6.16,6.2),("game.",6.24,7.04),("They",7.12,7.2),("called",7.32,7.44),("him",7.6,7.76),("the",7.84,7.92),("King",8,8.16),("in",8.2,8.24),("the",8.28,8.32),("Fourth.",8.4,9.04)],
 'n3': [("Then,",.24,.88),("the",.92,.96),("night",1.04,1.2),("before",1.32,1.44),("the",1.52,1.6),("playoffs,",1.72,2.4),("his",2.48,2.56),("phone",2.64,2.88),("rang.",3.04,3.84),("His",3.92,4),("little",4.08,4.24),("sister",4.32,4.56),("Chyna",4.64,5.04),("had",5.16,5.28),("died",5.36,5.52),("in",5.56,5.6),("a",5.68,5.72),("car",5.76,5.92),("crash.",6,6.88),("She",6.96,7.04),("was",7.12,7.2),("twenty",7.28,7.52),("two.",7.64,8.08)],
 'n4': [("He",0,.16),("played",.28,.4),("the",.48,.52),("next",.56,.8),("day.",.88,1.2),("He",1.68,1.84),("cried",1.92,2.32),("during",2.44,2.56),("the",2.6,2.64),("anthem.",2.72,3.36)],
 'n5': [("Two",0,.16),("weeks",.24,.4),("later,",.48,1.04),("on",1.12,1.28),("what",1.36,1.44),("would",1.52,1.6),("have",1.68,1.76),("been",1.84,1.92),("her",2.04,2.16),("twenty",2.32,2.48),("third",2.56,2.8),("birthday...",3.08,3.84),("he",3.92,4),("scored",4.12,4.4),("fifty",4.44,4.72),("three.",4.8,5.28)],
 'n6': [("But",0,.16),("he",.2,.24),("was",.32,.4),("playing",.48,.72),("on",.76,.8),("a",.88,.92),("hurt",.96,1.2),("hip.",1.28,1.8),("He",2,2.16),("never",2.24,2.48),("stopped",2.56,2.88),("for",2.92,2.96),("Boston.",3.04,3.8),("That",4.08,4.24),("summer,",4.4,4.8),("Boston",4.88,5.2),("traded",5.28,5.6),("him",5.68,5.76),("for",5.84,5.92),("Kyrie",6,6.32),("Irving.",6.4,7.04)],
 'n7': [("The",0,.16),("hip",.24,.48),("never",.64,.88),("healed.",.96,1.44),("Team",1.92,2.32),("after",2.4,2.64),("team.",2.8,3.28),("The",3.76,3.84),("big",3.96,4.08),("contract",4.36,4.64),("never",4.8,5.04),("came.",5.12,5.76)],
 'n8': [("Everyone",0,.48),("gave",.52,.64),("up",.72,.88),("on",.96,1.04),("him.",1.16,1.76),("He",1.88,2),("never",2.08,2.32),("gave",2.4,2.56),("up",2.64,2.72),("on",2.76,2.8),("himself.",2.88,3.76)],
}
INTRO, OUTRO_SRC, OUTRO_LEN = 6.6, 5.0, 2.6
POST = {'n1': .45, 'n2': .45, 'n3': .9, 'n4': .7, 'n5': .9, 'n6': .5, 'n7': .6, 'n8': .35}
dec = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
song = dec(os.path.join(A, 'ref', 'src.mov'))
lines = [{'emotion': 'x', 'text': 'INTRO', 's': 0.0, 'e': INTRO - 0.3}]; words = [{'w': 'THEY', 's': 0.6, 'e': 1.4}]; segs = []; t = INTRO
for k in ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8']:
    x = dec(os.path.join(A, 'el', k + '.mp3')); nz = np.where(np.abs(x[:, 0]) > 0.02)[0]; lead = nz[0] / SR; x = x[nz[0]:nz[-1] + 1]
    x *= 0.17 / (np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)) + 1e-9); segs.append((t, x)); dur = len(x) / SR
    lines.append({'emotion': 'x', 'text': ' '.join(w for w, _, _ in W[k]), 's': round(t, 3), 'e': round(t + dur, 3)})
    for w, s, e in W[k]:
        tk = re.sub(r"^[^\w']+|[^\w']+$", '', w)
        if tk: words.append({'w': tk, 's': round(t + s - lead, 3), 'e': round(t + e - lead, 3)})
    t += dur + POST[k]
lines.append({'emotion': 'x', 'text': 'OUTRO', 's': round(t, 3), 'e': round(t + OUTRO_LEN, 3)}); TOTAL = t + OUTRO_LEN + 0.3
N = int(TOTAL * SR); V = np.zeros((N, 2), np.float32); S_ = np.zeros((N, 2), np.float32)
for st, x in segs: i0 = int(st * SR); V[i0:i0 + len(x)] += x[:N - i0]
# song: full intro, then a quiet loop of the rest under the narration, then the "stay warm for me" outro at full level
r = np.sqrt(np.mean(song[np.abs(song) > 0.01] ** 2)) + 1e-9; song *= 0.16 / r
n0 = int(INTRO * SR); S_[:n0] = song[:n0]; f = int(0.6 * SR); S_[n0 - f:n0] *= np.linspace(1, 0.18, f)[:, None]
pos = n0; src = n0
while pos < int(t * SR):
    seg = song[src:min(len(song), src + int(t * SR) - pos)]; S_[pos:pos + len(seg)] += seg * 0.18; pos += len(seg); src = int(1.0 * SR) if src + len(seg) >= len(song) else src + len(seg)
o = song[int(OUTRO_SRC * SR):int((OUTRO_SRC + OUTRO_LEN + 0.3) * SR)].copy(); fo = int(0.4 * SR); o[:fo] *= np.linspace(0.2, 1, fo)[:, None]; o[-fo:] *= np.linspace(1, 0, fo)[:, None]; i0 = int(t * SR); S_[i0:i0 + len(o)] += o[:N - i0]
def wr(p, X):
    w_ = wave.open(p, 'wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes((np.clip(X, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
wr(os.path.join(A, 'voice.wav'), V); wr(os.path.join(A, 'song.wav'), S_)
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:30])
print('total', round(TOTAL, 2))
