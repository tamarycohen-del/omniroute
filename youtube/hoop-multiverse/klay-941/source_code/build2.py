# Klay part 2: the same page and helpers as part 1 (film.js), with film2.js as the shot list -> kl2.html. Run after voice2.py / voice_el.py.
import os, re, json
H = os.path.dirname(os.path.abspath(__file__)); os.chdir(H); W = json.load(open('kl2_words.json')); L = {}
for w in W: L.setdefault(w['l'], []).append(w)
f = open('film.js').read(); n = re.sub(r'@(\d+):(\d+)([+-][\d.]+)?', lambda m: str(round(L[int(m[1])][int(m[2])]['s'] + float(m[3] or 0), 3)), open('film2.js').read())
i = f.index('const FSKL = ['); j = f.index('return (t) => { T = t; CMT = null'); f = f[:i] + n + f[j:]
f = f.replace("const RIG = {", """LOOK.k22 = Object.assign({}, LOOK.gsw2, { spriteKey: 'KT', headK: 1, skin: '#e09d72', skinD: '#ab6d4a', num: '11', hair: false });
LOOK.s22 = Object.assign({}, LOOK.k22, { spriteKey: 'SC', num: '30', skin: '#d88e5f', skinD: '#a5603c' });
LOOK.ja = Object.assign({}, LOOK.kt, { spriteKey: 'JA', jc: '#7a1f3a', jc2: '#531326', trim: '#f5b72e', side: '#f5b72e', name: 'CLEVELAND', num: '31', numc: '#ffffff', numo: '#3d0b1b', skin: SKIN2.ja_neu, sole: '#f5b72e' });
LOOK.ls = Object.assign({}, LOOK.ja, { spriteKey: 'LS', num: '8', skin: SKIN2.ls_neu });
const RIG = {""", 1)
sp = json.load(open('faces/sprites.json')); f = 'const SKIN2 = ' + json.dumps({k: sp[k].get('skin', '#8a5636') for k in ('ja_neu', 'ls_neu')}) + ';\n' + f
f = f.replace("'GAME 6', 40, 300", "'KLAY', 40, 300")
k = open('film.js').read(); s = open('kl.html').read(); assert s.count(k) == 1; s = s.replace(k, f)
def one(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:70]); s = s.replace(a, b)
one("KR_WR: 'kr_wor' }", "KR_WR: 'kr_wor', JA: 'ja_neu', JA_SD: 'ja_sur', JA_AN: 'ja_neu', JA_SM: 'ja_neu', LS: 'ls_neu', LS_SD: 'ls_sur', LS_AN: 'ls_neu', LS_SM: 'ls_neu' }"); one("SC_SM: 'sc_neu'", "SC_SM: 'sc_hap'")
one("fetch('./kl_words.json')", "fetch('./kl2_words.json')")
t = lambda l, w: L[l][w]['s']; i = s.index('const HIDE2 = '); j = s.index(';', i); s = s[:i] + f"const HIDE2 = [[{t(15,0)-.3}, {t(16,0)-.05}], [{t(5,1)-.02}, {t(6,0)-.05}], [{t(18,0)-.05}, {t(19,0)-.05}], [{t(20,0)-.05}, {t(21,0)-.05}], [{t(23,0)-.05}, {t(24,0)-.05}], [{t(24,3)-.05}, {t(25,0)-.05}], [{t(26,6)-.05}, 99]]" + s[j:]
i = s.index(' KEY2 = /^('); j = s.index(';\n', i); s = s[:i] + " KEY2 = /^(KLAY|THOMPSON|KNEE|DUNK|ANOTHER|MISSED|SEASON|MONTH|OTHER|LEG|ACHILLES|ZERO|TWO|SEASONS|NOT|ONE|MINUTES|GAME|JANUARY|NINTH|2022|WARRIORS|NAME|THREE|STRAIGHT|RIM|NINE|HUNDRED|FORTY-ONE|DAYS|GOOD|DONE|HALFTIME|OPEN|DEFENDERS|SAME|JUMP|UP|LANDS|CHAMPION|AGAIN)$/" + s[j:]
open('kl2.html', 'w').write(s); print('ok', len(re.findall(r'^ \[', n, re.M)), 'shots')
