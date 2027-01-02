# LeBron vs Bronny: reuses the built rig page of wemby-battleworld (bw.html: figure, close-ups, titles, captions, camera cuts) + film.js -> lb.html
import os
H = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(H, '..', '..', 'wemby-battleworld', 'source_code'); s = open(os.path.join(B, 'bw.html')).read()
def one(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:70]); s = s.replace(a, b)
i = s.index('const KEY2 = ') if 'const KEY2 = ' in s else s.index(' KEY2 = PART3Q ?'); j = s.index(';\n', i); s = s[:i] + " KEY2 = /^(LEBRON|TWENTY-THREE|CHRISTMAS|SIXERS|LAKERS|BRONNY|SON|JERSEY|NO|FATHER|AGAINST|GUARD|BALL|FORTY|THOUSAND|KID|MISSED|TWENTY-TWO|DIFFERENT|ONE-ZERO)$/" + s[j:]
i = s.index('const HIDE2 = '); j = s.index(';', i); s = s[:i] + "const HIDE2 = [[10.4, 12.55], [21.7, 22.9], [36.4, 37.6], [42.9, 60]]" + s[j:]
one('film(t);', 'filmLB(t);')
k = 'if ((PART3 || t >= CUE.end) && !CLEAN) caption2('; i = s.index(k); j = s.index(' : t - SHIFT);', i); s = s[:i] + 'if (!CLEAN) caption2(t);' + s[j + len(' : t - SHIFT);'):]
one("fetch(P3Q ? './p3_words.json' : './p2_words.json')", "fetch('./lb_words.json')"); one("if (!P3Q) fetch('./p2_warp.json')", "if (false) fetch('./p2_warp.json')")
k = 'const spritesP = '; i = s.index(k); s = s[:i] + open(os.path.join(H, 'film.js')).read() + "\nfor (const k in SPRK) delete SPRK[k];\nObject.assign(SPRK, { LJ: 'lj_neu', LJ_AN: 'lj_ser', LJ_SD: 'lj_wow', LJ_SM: 'lj_hap', LJL: 'lj_lau', BRO: 'br_neu', BRO_AN: 'br_ser', BRO_SD: 'br_wow', BRO_SM: 'br_hap', ARV: 'ar_neu', ARV_SD: 'ar_sad', NUR: 'nn_neu', NUR_YL: 'nn_yel' });\n" + s[i:]
one("fetch('./sprites.json')", "fetch('./faces/sprites.json')"); one("imgL('./' + n + '.png')", "imgL('./faces/' + n + '.png')")
one("contrast(1.12) saturate(1.25)", "contrast(1.05) saturate(0.98)")   # owner: no red skin
one('rgba(255,240,220,0.22)', 'rgba(250,250,250,0.14)'); one('rgba(255,214,170,0.08)', 'rgba(230,230,230,0.05)')
one("const capF = (s) => `${Math.round(s * 1.06)}px ${EFONT}`;", "const capF = (s) => `${Math.round(s * 1.0)}px Anton`;")   # a true story: plain heavy captions, not the superhero metal ones
i = s.index('const capWord = '); j = s.index('g.drawImage(e.c', i); s = s[:i] + s[i:j].replace("#04100a", "#0b0d13") + s[j:]
open(os.path.join(H, 'lb.html'), 'w').write(s); print('ok')
