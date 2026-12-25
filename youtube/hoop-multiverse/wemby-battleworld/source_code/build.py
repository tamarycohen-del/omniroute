# Part 2 (Battleworld): reuses wemby-doom's rig + shots.js, adds world.js + open.js + heroes.js + vault.js + shai.js + endcard.js + p2.js -> bw.html
import os,re
H=os.path.dirname(os.path.abspath(__file__)); D=os.path.join(H,'..','..','wemby-doom','source_code')
s=open(os.path.join(D,'wd.html')).read(); k='const mark = ('; assert s.count(k)==1; s=s.replace(k,'const markG = (')   # p3.js wraps it: Shai's runes
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
one("const sk = back ? LK.skinD : LK.skin;\n    bone(sx, sy, ex, ey,","const sk = back ? LK.skinD : LK.skin; if (LK.armor) { armorArm(sx, sy, ex, ey, hx, hy, sd, back); const a = Math.atan2(hy - ey, hx - ex); return [hx + Math.cos(a) * 26, hy + Math.sin(a) * 26]; }\n    bone(sx, sy, ex, ey,")   # armor.js
one("const sk = back ? LK.skinD : LK.skin;\n    bone(hx, 0, kx, ky,","const sk = back ? LK.skinD : LK.skin; if (LK.armor) { armorLeg(hx, 0, kx, ky, fx, fy, back); return [kx, ky]; }\n    bone(hx, 0, kx, ky,")
one("  // shorts: one garment = convex hull of the waistband and both thigh openings (so no leg can ever poke out of it)\n  {","  if (LK.armor) armorHips(); else {")
one("  if (LK.thanos) thanosArmor(LK);","  if (LK.thanos) thanosArmor(LK); if (LK.armor) armorTorso();")
one("g.fillRect(-19, -345, 38, 55); g.translate(0, -395);","g.fillRect(-19, -345, 38, 55); if (LK.armor) { armorNeck(); g.save(); g.rotate(-p.lean); armorShoulder(...shp(-1), -1); g.restore(); } g.translate(0, -395);")
k='const spritesP = '; assert k in s
s=s.replace(k,open(os.path.join(H,'world.js')).read()+open(os.path.join(H,'open.js')).read()+open(os.path.join(H,'heroes.js')).read()+open(os.path.join(H,'wanda.js')).read()+open(os.path.join(H,'poses.js')).read()+open(os.path.join(H,'vault.js')).read()+open(os.path.join(H,'shai.js')).read()+open(os.path.join(H,'endcard.js')).read()+open(os.path.join(H,'p2.js')).read()+open(os.path.join(H,'armor.js')).read()+open(os.path.join(H,'tease.js')).read()+open(os.path.join(H,'p3.js')).read()+"\nObject.assign(SPRK, { WBX: 'wbx_neu', WBX_SM: 'wbx_hap', WBX_SD: 'wbx_sad', LBJ: 'lb_neu', LBJ_SM: 'lb_hap', LBJ_SD: 'lb_sad', LBJ_SLEEP: 'lb_sleep', LBJ_WOKE: 'lb_woke', C30: 'c30_neu', C30_SM: 'c30_hap', C30_SD: 'c30_neu', KDW: 'kdn_neu', KDW_SM: 'kdn_neu', KDW_SD: 'kdn_neu', JOK: 'jok_neu', JOK_SM: 'jok_neu', JOK_SD: 'jok_neu', JBW: 'jbw_neu', CLK: 'clk_neu', DGW: 'dgw_neu', DGW_SM: 'dgw_neu', DGW_SD: 'dgw_neu', JMW: 'jmw_neu', JMW_SM: 'jmw_neu', JMW_SD: 'jmw_neu', AJW: 'ajw_neu', SGR: 'sgr_neu', SGR_SM: 'sgr_hap', SGR_SD: 'sgr_sad', JBW_SM: 'jbw_neu', JBW_SD: 'jbw_neu', ANT: 'ant_neu', ANT_SM: 'ant_hap', ANT_SD: 'ant_sad' });\n"+k,1)
i=s.index('window.renderFrame = '); s=s[:i]+re.sub(r'S\[i\]\(t - s0, d\);','film(t);',s[i:],count=1).replace('const i = lineAt(t);','const i = 0;',1).replace('if (!NOCAP.has(i) && !CLEAN) caption(t);','if ((PART3 || t >= CUE.end) && !CLEAN) caption2(PART3 ? t : t - SHIFT);',1)
i=s.index('window.renderFrame = '); s=s[:i]+s[i:].replace('rgba(210,255,225,0.4)','rgba(255,240,220,0.22)').replace('rgba(160,230,190,0.18)','rgba(255,214,170,0.08)').replace('rgba(10,40,30,0.6)','rgba(40,18,8,0.45)').replace('rgba(0,0,0,0.6)','rgba(0,0,0,0.42)')   # warm grade instead of the green one
k='const spritesP = '; s=s.replace(k,"const P3Q = new URLSearchParams(location.search).get('part') === '3';\nfetch(P3Q ? './p3_words.json' : './p2_words.json').then((r) => r.json()).then((w) => { window.P2W = w; });\nif (!P3Q) fetch('./p2_warp.json').then((r) => r.json()).then((w) => { window.P2A = w; });\n"+k,1)
a="const cv = document.getElementById('c'), g = cv.getContext('2d'), W = 1080"; assert a in s; s=s.replace(a,"let g = document.getElementById('c').getContext('2d'); const cv = g.canvas, W = 1080")   # world.js paints into its own canvas once
k='spritesP]).then('; assert s.count(k)==1; s=s.replace(k,"spritesP, new FontFace('EndTitle', 'url(./EndTitle.woff2)').load().then((f) => document.fonts.add(f))]).then(")
k='const wemby = ('; i=s.index(k); s=s[:i]+'const wembyG = ('+s[i+len(k):]   # p2.js wraps it: white Victor on Battleworld
open(os.path.join(H,'bw.html'),'w').write(s); print('ok')
