"""Part 1 of the Victor film with the lettering of parts 2 and 3 (owner: one film, everything the same). usage: unify1.py <bw.html> <part1.html in> <out>"""
import re,sys
bw=open(sys.argv[1]).read(); s=open(sys.argv[2]).read(); L=bw.split('\n')
ix=lambda p: next(i for i,l in enumerate(L) if l.startswith(p))
eng='\n'.join(L[ix('const PALS = {'):ix('const E_HIT')]+L[ix('const headline = '):ix('const capWord = ')]); j=ix('const capWord = ')
while True:
    eng+='\n'+L[j]
    if L[j].rstrip().endswith('e.pw, e.ph); };'): break
    j+=1
if 'const mkC' not in s: eng='const mkC = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };\n'+eng
def sub(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:70]; s=s.replace(a,b,n)
# titles: same metal, same entrance
i=s.index('const gT = ('); k=s.index('const bolt = (')
s=s[:i]+eng+"""
const gT = (t, x, y, sz, col = '#ffffff', u = 0, glc = 0, a = 1) => { if (t && a > 0) headline(t, x, y, sz * (t === '2ND' && sz < 130 ? 0.7 : 0.94), Math.max(u, 0.001), { still: true, a }); };
const gPop = (t, x, y, sz, col, u) => headline(t, x, y, sz * 0.94, u);
// lines under a title: the caption letters, white / gold / green
function label(t, x, y, size, col, o = {}) { const k = size / 104, m = o.maxW || 860; g.save(); g.globalAlpha *= o.a ?? 1; g.translate(x, y); g.font = capF(104); const w = g.measureText(t).width * k, f = Math.min(1, m / w) * k; g.scale(f, f); capWord(t, 104, /39ff7a/i.test(col) ? 'g' : /ffd23f|ffc|ff3b30|fdb/i.test(col) ? 'y' : 'w'); g.restore(); }
"""+s[k:]
sub("const st1 = (s, x, y, size, col = '#ffffff', o = {}) => {","let TABLE = 0; const st1 = (s, x, y, size, col = '#ffffff', o = {}) => { if (s && !TABLE && !/^[123]$/.test(s)) { if (size >= 88) headline(s, x, y, size * 0.94, 9, { still: true, a: o.a ?? 1 }); else label(s, x, y, size, col, o); return; }")
# scoreboards and ladders keep their own plain letters, as in parts 2 and 3
s=re.sub(r"const board = \(([^)]*)\) => \{ if \(!NEON\) return board_base\(([^)]*)\);",r"const board = (\1) => { if (!NEON) { TABLE++; board_base(\2); TABLE--; return; }",s,1)
s=s.replace('const rankCard = (','const rankCard = (...a) => { TABLE++; rankCard0(...a); TABLE--; };\nconst rankCard0 = (',1)
# spoken captions: the caption of parts 2 and 3
i=s.index('let tot = 0; const gap = 40; all.forEach((w)'); k=s.index('const lineAt = ',i)
s=s[:i]+"""const KG = /^VICTOR/, size2 = (w) => (isK(w) || KG.test(w) ? 128 : 104), gp = 56; let tot = -gp, vis = -gp; all.forEach((w, q) => { g.font = capF(size2(w)); const a = g.measureText(w).width + gp; tot += a; if (!q || t >= WORDS[CH[c][q]].s - 0.05) vis += a; }); const fit = Math.min(1, 930 / tot);
  g.save(); g.translate(530, 1440); g.scale(fit, fit); let x = -vis / 2; all.forEach((w, q) => { g.font = capF(size2(w)); const ww = g.measureText(w).width, s0 = WORDS[CH[c][q]].s - 0.05; if (t >= s0) { const p = 1 + 0.12 * clamp(1 - (t - s0) / 0.12); g.save(); g.translate(x + ww / 2, 0); g.scale(p, p); capWord(w, size2(w), KG.test(w) ? 'g' : isK(w) ? 'y' : 'w'); g.restore(); } x += ww + gp; }); g.restore(); };
"""+s[k:]
s=re.sub(r"(new FontFace\('Anton', [^)]*\)'?\)\.load\(\)\.then\(\(f\) => )document\.fonts\.add\(f\)",r"\1{ document.fonts.add(f); return new FontFace('EndTitle', 'url(./EndTitle.woff2)').load().then((e) => document.fonts.add(e)); }",s,1)
assert 'EndTitle.woff2' in s
open(sys.argv[3],'w').write(s)
