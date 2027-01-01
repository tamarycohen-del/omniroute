# Klay 941: reuses the built rig page of wemby-battleworld (bw.html: figure, close-ups, titles, captions, camera cuts) + film.js -> kl.html
import os
H = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(H, '..', '..', 'wemby-battleworld', 'source_code'); s = open(os.path.join(B, 'bw.html')).read()
def one(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:70]); s = s.replace(a, b)
i = s.index('const KEY2 = ') if 'const KEY2 = ' in s else s.index(' KEY2 = PART3Q ?'); j = s.index(';\n', i); s = s[:i] + " KEY2 = /^(KLAY|THOMPSON|KNEE|NBA|FINALS|SIX|WARRIORS|OVER|DURANT|OUT|TWENTY-EIGHT|THIRD|DUNK|WRONG|RULE|FREE|THROWS|CAN'T|TURNS|AROUND|ARENA|GOOD|THIRTY|ACL|DONE|TWO|MINUTES|NINE|HUNDRED|FORTY-ONE|DAYS|FIRST|CAME|BACK|NEXT|SHOCK)$/" + s[j:]
i = s.index('const HIDE2 = '); j = s.index(';', i); s = s[:i] + "const HIDE2 = [[31.75, 32.7], [34.15, 35.1], [49.4, 60]]" + s[j:]
one('film(t);', 'filmKL(t);')
k = 'if ((PART3 || t >= CUE.end) && !CLEAN) caption2('; i = s.index(k); j = s.index(' : t - SHIFT);', i); s = s[:i] + 'if (!CLEAN) caption2(t);' + s[j + len(' : t - SHIFT);'):]
one("fetch(P3Q ? './p3_words.json' : './p2_words.json')", "fetch('./kl_words.json')"); one("if (!P3Q) fetch('./p2_warp.json')", "if (false) fetch('./p2_warp.json')")
k = 'const spritesP = '; i = s.index(k); s = s[:i] + open(os.path.join(H, 'film.js')).read() + "\nfor (const k in SPRK) delete SPRK[k];\nObject.assign(SPRK, { KT: 'kt_neu', KT_AN: 'kt_det', KT_SD: 'kt_pain', KT_SM: 'kt_hap', KT_TR: 'kt_sad', SC: 'sc_neu', SC_SD: 'sc_wor', SC_AN: 'sc_neu', SC_SM: 'sc_neu', DG: 'dg_neu', DG_AN: 'dg_ang', DG_SD: 'dg_sur', DG_SM: 'dg_neu', JB: 'jb_neu', JB_SD: 'jb_sad', JB_AN: 'jb_neu', JB_SM: 'jb_neu', JJ: 'jj_neu', JJ_SD: 'jj_sad', JJ_AN: 'jj_neu', JJ_SM: 'jj_neu', KR: 'kr_neu', KR_WR: 'kr_wor' });\n" + s[i:]
one("fetch('./sprites.json')", "fetch('./faces/sprites.json')"); one("imgL('./' + n + '.png')", "imgL('./faces/' + n + '.png')")
one("const capF = (s) => `${Math.round(s * 1.06)}px ${EFONT}`;", "const capF = (s) => `${Math.round(s * 1.0)}px Anton`;")   # a true story: plain heavy captions, not the superhero metal ones
i = s.index('const capWord = '); j = s.index('g.drawImage(e.c', i); s = s[:i] + s[i:j].replace("#04100a", "#0b0d13") + s[j:]
open(os.path.join(H, 'kl.html'), 'w').write(s); print('ok')
