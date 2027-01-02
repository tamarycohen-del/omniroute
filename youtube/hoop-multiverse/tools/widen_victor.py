"""16:9 stage for the Victor film pages: same drawing, same timing, but the canvas is 2560x1440 and shows the scene out to the sides. usage: widen.py <in.html> <out.html>"""
import re,sys
s=open(sys.argv[1]).read(); Y0,VH=62,1480; k=1440/VH; ox=(2560-1080*k)/2; oy=-Y0*k
s=s.replace('<canvas id="c" width="1440" height="2560">','<canvas id="c" width="2560" height="1440">',1)
PATCH="""const WSC=%r, WOX=%r, WOY=%r;
// whatever covered the full width of the vertical frame now covers the full width of the wide one; pictures go on as their mirror image
{ const P = CanvasRenderingContext2D.prototype, big = (c) => c.canvas.width === 2560 && c.canvas.height === 1440, idt = (c) => { const m = c.getTransform(); return m.a === 1 && m.b === 0 && m.e === 0 && m.f === 0; }, wide = (x, w) => x <= 40 && x + w >= 1040;
  for (const n of ['fillRect', 'rect', 'clearRect']) { const f = P[n]; P[n] = function (x, y, w, h) { if (big(this) && wide(x, w) && !idt(this)) { w = Math.max(x + w, 2400) - Math.min(x, -1320); x = Math.min(x, -1320); } return f.call(this, x, y, w, h); }; }
  const D = P.drawImage; P.drawImage = function (im, ...a) { D.call(this, im, ...a); if (!big(this) || idt(this) || (im.width === 2560 && im.height === 1440)) return; const i = a.length === 8 ? 4 : 0; const x = a[i], y = a[i + 1], w = a.length === 2 ? im.width : a[i + 2], h = a.length === 2 ? im.height : a[i + 3]; if (!wide(x, w)) return;
    for (const c of [x, x + w]) { this.save(); this.translate(2 * c, 0); this.scale(-1, 1); D.call(this, im, ...a); this.restore(); } }; }
"""%(k,ox,oy)
i=re.search(r"(const cv = |let g = |const g = )\S*document.getElementById\('c'\)",s).start(); s=s[:i]+PATCH+s[i:]
s=re.sub(r"setTransform\((SC|cv\.width / W), 0, 0, (SC|cv\.width / W), 0, 0\)","setTransform(WSC, 0, 0, WSC, WOX, WOY)",s)
s=s.replace("const SC = cv.width / W","const SC = WSC").replace("cv.width / W","WSC")
# ruined horizon, clouds, stones and the sideline run on past the old frame
for a,b in (("g.moveTo(-400, 1220); for (let k = 0; k <= 16; k++) { const x = -400 + k * 118;","g.moveTo(-1580, 1240); for (let k = -10; k <= 26; k++) { const x = -400 + k * 118;"),
    ("g.lineTo(W + 400, 1240); g.lineTo(-400, 1240); g.fill();","g.lineTo(2760, 1240); g.fill();"),
    ("% 1700) - 300, cy = 120 + hash(k * 3.9) * 820, r = 180 + hash(k * 2.3) * 260; const cg","% 1700) - 300, cy = 120 + hash(k * 3.9) * 820, r = 180 + hash(k * 2.3) * 260; for (const cx of [cx0 - 1700, cx0, cx0 + 1700]) { const cg"),
    ("g.fillStyle = cg; g.fillRect(cx - r, cy - r, 2 * r, 2 * r); }\n  // horizon","g.fillStyle = cg; g.fillRect(cx - r, cy - r, 2 * r, 2 * r); } }\n  // horizon"),
    ("for (let k = 0; k < 40; k++) { const x = hash(k * 2.9) * 1300 - 110, y = 1220","for (let k = 0; k < 120; k++) { const x = hash((k % 40) * 2.9) * 1300 - 110 + [0, -1300, 1300][Math.floor(k / 40)], y = 1220"),
    ("g.moveTo(-200, 1420); g.lineTo(1280, 1420)","g.moveTo(-900, 1420); g.lineTo(1980, 1420)")):
    if s.count(a)!=1: print('battle',s.count(a),a[:50])
    s=s.replace(a,b)
s=s.replace("{ const cx = ((hash(k * 1.7) * 1500 + u * (8 + hash(k) * 14)) % 1700) - 300, cy","{ const cx0 = ((hash(k * 1.7) * 1500 + u * (8 + hash(k) * 14)) % 1700) - 300, cy")
# sunset plain: hills, ground and the dark bank in front
for a,b,c in (("g.moveTo(-100, hz + 200); for (let i = 0; i <= 50; i++) g.lineTo(-100 + i * 26,","g.moveTo(-1400, hz + 200); for (let i = -50; i <= 100; i++) g.lineTo(-100 + i * 26,",1),
    ("g.lineTo(1220, hz + 200); g.fill();","g.lineTo(2500, hz + 200); g.fill();",1),
    ("g.moveTo(-100, 2300); for (let i = 0; i <= 50; i++) g.lineTo(-100 + i * 26, hz + 62","g.moveTo(-1400, 2300); for (let i = -50; i <= 100; i++) g.lineTo(-100 + i * 26, hz + 62",1),
    ("g.lineTo(1220, 2300); g.clip();","g.lineTo(2500, 2300); g.clip();",1),
    ("g.moveTo(-100, 2300); for (let i = 0; i <= 40; i++) g.lineTo(-100 + i * 32, hz + lerp(420","g.moveTo(-1380, 2300); for (let i = -40; i <= 80; i++) g.lineTo(-100 + i * 32, hz + lerp(420",1),
    ("(i > 14 ? (i - 14) * 9 : 0)); g.lineTo(1220, 2300)","(i > 14 ? (i - 14) * 9 : 0)); g.lineTo(2460, 2300)",1)):
    if s.count(a)!=c and 'landShot' in s: print('sunset',s.count(a),a[:60])
    s=s.replace(a,b)
# crowds, confetti, snow, flashes and sparks: the same again to the left and to the right
s=s.replace("const crowd = (","const rep3 = (per, f) => (...a) => { const p = typeof per === 'function' ? per(...a) : per; for (const d of [-p, p, 0]) { g.save(); g.translate(d, 0); f(...a); g.restore(); } };\nconst crowd = (",1)
for n,p in (('crowd','(y, n = 14) => (W * n) / (n - 1)'),('flashes','1080'),('confetti','1080'),('embers','1200'),('snowF','1500'),('xLights','1440')):
    m=re.search(r"^const "+n+r" = (\(.*\};)[ ]*$",s,re.M)
    if m: s=s[:m.start(1)]+"rep3("+p+", "+m.group(1)[:-1]+");"+s[m.end(1):]
    else: print('not found',n)
s=s.replace("hash(k * 7.7) * 1400 - 160","hash(k * 7.7) * 3000 - 960").replace("const starBg = (n = 110) => {","const starBg = (n = 110) => { n = Math.round(n * 2.1);"); open(sys.argv[2],'w').write(s); print(len(re.findall('WSC',s)))
