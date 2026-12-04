"""Isaiah Thomas: ElevenLabs narration (Clancy) + the source clip's song (intro, low bed, outro). Writes ../assets/voice.wav, ../assets/song.wav, lines.json, words.json."""
import json, os, re, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, '..', 'assets'); SR = 48000
W = {  # ElevenLabs word timings (start,end) per line
 'n0': [("Did",0,.16),("you",.24,.32),("know",.4,.48),("Isaiah",.56,.96),("Thomas",1.04,1.44),("got",1.52,1.6),("his",1.68,1.76),("name",1.84,2.08),("from",2.16,2.24),("a",2.28,2.32),("lost",2.4,2.72),("bet?",2.8,3.12),("In",3.6,3.68),("1989,",3.76,4.88),("his",4.96,5.04),("dad",5.12,5.36),("bet",5.44,5.52),("the",5.56,5.6),("Lakers",5.68,6.08),("would",6.16,6.24),("beat",6.32,6.4),("the",6.44,6.48),("Pistons.",6.56,7.32),("They",7.52,7.68),("lost.",7.88,8.16),("So",8.56,8.8),("he",8.88,9.04),("named",9.12,9.2),("his",9.28,9.36),("son",9.44,9.68),("after",9.8,9.92),("the",9.96,10),("Pistons'",10.08,10.52),("star,",10.56,11.04),("Isiah",11.12,11.44),("Thomas.",11.68,12.16),("His",12.4,12.48),("mom",12.56,12.8),("only",12.88,13.12),("agreed",13.2,13.6),("if",13.64,13.68),("it",13.76,13.84),("was",13.92,14),("spelled",14.08,14.32),("from",14.4,14.48),("the",14.52,14.56),("Bible.",14.64,15.28)],
 'n1': [("Five",0,.24),("foot",.32,.56),("nine.",.76,1.2),("The",1.44,1.6),("very",1.68,1.92),("last",2,2.24),("pick",2.32,2.56),("in",2.6,2.64),("the",2.72,2.8),("2011",2.92,3.36),("draft.",3.44,4.4),("Number",4.52,4.64),("sixty.",4.8,5.52)],
 'n2': [("Six",0,.32),("years",.44,.56),("later,",.64,1.12),("in",1.2,1.28),("Boston,",1.36,2.08),("he",2.12,2.16),("was",2.24,2.4),("one",2.44,2.48),("of",2.52,2.56),("the",2.64,2.8),("best",2.92,3.04),("scorers",3.12,3.52),("on",3.6,3.68),("the",3.76,3.84),("planet.",3.92,4.8),("Almost",5,5.2),("twenty",5.36,5.52),("nine",5.6,5.76),("points",5.92,6.08),("a",6.16,6.2),("game.",6.24,7.04),("They",7.12,7.2),("called",7.32,7.44),("him",7.6,7.76),("the",7.84,7.92),("King",8,8.16),("in",8.2,8.24),("the",8.28,8.32),("Fourth.",8.4,9.04)],
 'n3': [("Then,",.24,.88),("the",.92,.96),("night",1.04,1.2),("before",1.32,1.44),("the",1.52,1.6),("playoffs,",1.72,2.4),("his",2.48,2.56),("phone",2.64,2.88),("rang.",3.04,3.84),("His",3.92,4),("little",4.08,4.24),("sister",4.32,4.56),("Chyna",4.64,5.04),("had",5.16,5.28),("died",5.36,5.52),("in",5.56,5.6),("a",5.68,5.72),("car",5.76,5.92),("crash.",6,6.88),("She",6.96,7.04),("was",7.12,7.2),("twenty",7.28,7.52),("two.",7.64,8.08)],
 'n4': [("He",0,.16),("played",.28,.4),("the",.48,.52),("next",.56,.8),("day.",.88,1.2),("He",1.68,1.84),("cried",1.92,2.32),("during",2.44,2.56),("the",2.6,2.64),("anthem.",2.72,3.36)],
 'n5': [("Two",0,.16),("weeks",.24,.4),("later,",.48,1.04),("on",1.12,1.28),("what",1.36,1.44),("would",1.52,1.6),("have",1.68,1.76),("been",1.84,1.92),("her",2.04,2.16),("twenty",2.32,2.48),("third",2.56,2.8),("birthday...",3.08,3.84),("he",3.92,4),("scored",4.12,4.4),("fifty",4.44,4.72),("three.",4.8,5.28)],
 'n6': [("But",0,.16),("he",.2,.24),("was",.32,.4),("playing",.48,.72),("on",.76,.8),("a",.88,.92),("hurt",.96,1.2),("hip.",1.28,1.8),("He",2,2.16),("never",2.24,2.48),("stopped",2.56,2.88),("for",2.92,2.96),("Boston.",3.04,3.8),("That",4.08,4.24),("summer,",4.4,4.8),("Boston",4.88,5.2),("traded",5.28,5.6),("him",5.68,5.76),("for",5.84,5.92),("Kyrie",6,6.32),("Irving.",6.4,7.04)],
 'n7': [("The",0,.16),("hip",.24,.48),("never",.64,.88),("healed.",.96,1.44),("Team",1.92,2.32),("after",2.4,2.64),("team.",2.8,3.28),("The",3.76,3.84),("big",3.96,4.08),("contract",4.36,4.64),("never",4.8,5.04),("came.",5.12,5.76)],
 'n8': [("Everyone",0,.48),("gave",.52,.64),("up",.72,.88),("on",.96,1.04),("him.",1.16,1.76),("He",1.88,2),("never",2.08,2.32),("gave",2.4,2.56),("up",2.64,2.72),("on",2.76,2.8),("himself.",2.88,3.76)],
}
INTRO, OUTRO_SRC, OUTRO_LEN = 0.1, 5.0, 2.6
CRY_SRC, CRY_LEN = 1.0, 5.6
CUT = {'n0': 12.3}
POST = {'n0': .5, 'n1': .45, 'n2': .45, 'n3': .9, 'n4': .7, 'n5': .9, 'n6': .5, 'n7': .6, 'n8': 0}
dec = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
song = dec(os.path.join(A, 'ref', 'src.mov'))
lines = []; words = []; segs = []; t = INTRO
for k in ['n0', 'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8']:
    x = dec(os.path.join(A, 'el', k + '.mp3'))
    if k in CUT: x = x[:int(CUT[k] * SR)]; x[-int(0.03 * SR):] *= np.linspace(1, 0, int(0.03 * SR))[:, None]; W[k] = [w for w in W[k] if w[1] < CUT[k]]
    nz = np.where(np.abs(x[:, 0]) > 0.02)[0]; lead = nz[0] / SR; x = x[nz[0]:nz[-1] + 1]
    x *= 0.17 / (np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)) + 1e-9); segs.append((t, x)); dur = len(x) / SR
    lines.append({'emotion': 'x', 'text': ' '.join(w for w, _, _ in W[k]), 's': round(t, 3), 'e': round(t + dur, 3)})
    for w, s, e in W[k]:
        tk = re.sub(r"^[^\w']+|[^\w']+$", '', w)
        if tk: words.append({'w': tk, 's': round(t + s - lead, 3), 'e': round(t + e - lead, 3)})
    t += dur + POST[k]
    if k == 'n0':
        CRY0 = t; lines.append({'emotion': 'x', 'text': 'CRY', 's': round(t, 3), 'e': round(t + CRY_LEN - 0.3, 3)}); words.append({'w': 'THEY', 's': round(t + 0.6, 3), 'e': round(t + 1.4, 3)}); t += CRY_LEN
TOTAL = lines[-1]['e'] + 0.6
N = int(TOTAL * SR); V = np.zeros((N, 2), np.float32); S_ = np.zeros((N, 2), np.float32)
for st, x in segs: i0 = int(st * SR); V[i0:i0 + len(x)] += x[:N - i0]
# song: full intro, then a quiet loop of the rest under the narration, then the "stay warm for me" outro at full level
r = np.sqrt(np.mean(song[np.abs(song) > 0.01] ** 2)) + 1e-9; song *= 0.16 / r
bed = np.zeros((N, 2), np.float32); pos = int(INTRO * SR); src = int(6.6 * SR)
while pos < N:
    seg = song[src:min(len(song), src + N - pos)]; bed[pos:pos + len(seg)] = seg * 0.18; pos += len(seg); src = int(6.6 * SR) if src + len(seg) >= len(song) else src + len(seg)
c0, c1 = int(CRY0 * SR), int((CRY0 + CRY_LEN) * SR); f = int(0.4 * SR)
duck = np.ones(N, np.float32); duck[c0 - f:c0] = np.linspace(1, 0, f); duck[c0:c1] = 0; duck[c1:c1 + f] = np.linspace(0, 1, f)
S_ = bed * duck[:, None]; cs = song[int(CRY_SRC * SR):int(CRY_SRC * SR) + (c1 - c0)].copy(); g_ = np.ones(len(cs), np.float32); g_[:f] = np.linspace(0, 1, f); g_[-f:] = np.linspace(1, 0, f); S_[c0:c0 + len(cs)] += cs * g_[:, None]

def wr(p, X):
    w_ = wave.open(p, 'wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes((np.clip(X, -1, 1) * 32767).astype(np.int16).tobytes()); w_.close()
wr(os.path.join(A, 'voice.wav'), V); wr(os.path.join(A, 'song.wav'), S_)
json.dump(lines, open(os.path.join(HERE, 'lines.json'), 'w'), indent=1); json.dump(words, open(os.path.join(HERE, 'words.json'), 'w'))
for i, l in enumerate(lines): print(i, l['s'], l['e'], l['text'][:30])
print('total', round(TOTAL, 2))
