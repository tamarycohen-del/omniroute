// ---------- What if Derrick Rose never got injured? — shots (each voice line = one shot; times come from lines.json / words.json) ----------
let LINES = [], SH = [], CLIPS = [];
const GY = 1500, SRO = 0.8 * 74 / 83;                       // Rose is 6'2" (rig is 6'11" at 0.8)
const RED = '#ff3b4a', GOLDL = '#fdb927', VIO = '#9b6bff', HEATC = '#d4143a';
const ss = (i) => (i === 0 ? 0 : LINES[i].s);
const wt = (i, re, nth = 0, dflt = 0) => { const a = LINES[i].s - 0.05, b = LINES[i + 1] ? LINES[i + 1].s : 1e9; const ri = new RegExp(re.source, 'i'); const m = WORDS.filter((w) => w.s >= a && w.s < b && ri.test(w.w)); const x = m[nth < 0 ? m.length + nth : nth]; return x ? x.s - ss(i) : dflt; };
const rose = (x, pose, o = {}) => player(x, GY, SRO * (o.k || 1), pose, { look: LOOK.rose, ...o });
const roseW = (x, pose, o = {}) => player(x, GY, SRO * (o.k || 1), pose, { look: LOOK.roseW, ...o });
const noah = (x, pose, o = {}) => player(x, GY, 0.8 * (o.k || 1), pose, { look: LOOK.noah, ...o });
const defp = (x, pose, o = {}) => player(x, GY, 0.8 * 84 / 83 * (o.k || 1), pose, { look: LOOK.def, ...o });
const arena = (k = 0, floorW = 1900) => { nebula(-k * 30, 0); glow(540, 900, 1000, '150,110,255', 0.2); glow(180, 1300, 600, '255,60,80', 0.16); glow(900, 1300, 600, '253,185,39', 0.08); court(540, GY + 60, floorW); };
const crowdBand = () => { g.fillStyle = '#0b0714'; g.fillRect(-1500, 840, 4200, 310); for (let i = 0; i < 420; i++) { const x = -1400 + hash(i * 3 + 1) * 3900, y = 860 + hash(i * 7 + 2) * 270, c = hash(i * 11 + 3); g.fillStyle = c < 0.35 ? 'rgba(196,18,47,0.55)' : c < 0.6 ? 'rgba(240,240,245,0.5)' : 'rgba(80,60,120,0.7)'; g.beginPath(); g.arc(x, y, 9 + hash(i + 5) * 9, 0, 7); g.fill(); } g.fillStyle = 'rgba(8,4,16,0.35)'; g.fillRect(-1500, 840, 4200, 310); };
const bigNum = (s, x, y, size, col, u, o = {}) => { if (u <= 0) return; const k = back(u / 0.3); g.save(); g.translate(x, y); g.scale(lerp(1.8, 1, clamp(k)), lerp(1.8, 1, clamp(k))); g.globalAlpha = clamp(u / 0.1); txt(s, 0, 0, size, col, { glow: col, ...o }); g.restore(); };
const rrect = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); };
const trophy = (x, y, s, a = 1, grey = 0) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); const q = g.createLinearGradient(-60, -130, 60, 60); if (grey) { q.addColorStop(0, '#9a9aa8'); q.addColorStop(1, '#4a4a58'); } else { q.addColorStop(0, '#fff3b0'); q.addColorStop(1, '#c4730c'); } g.fillStyle = q; g.strokeStyle = grey ? '#33333f' : '#7a5200'; g.lineWidth = 6;
  g.beginPath(); g.moveTo(-70, -130); g.lineTo(70, -130); g.quadraticCurveTo(70, -30, 14, -10); g.lineTo(14, 28); g.lineTo(48, 28); g.lineTo(48, 62); g.lineTo(-48, 62); g.lineTo(-48, 28); g.lineTo(-14, 28); g.lineTo(-14, -10); g.quadraticCurveTo(-70, -30, -70, -130); g.closePath(); g.fill(); g.stroke();
  g.lineWidth = 14; g.strokeStyle = grey ? '#6b6b78' : '#e0a21a'; g.beginPath(); g.arc(-80, -96, 30, Math.PI * 0.5, Math.PI * 1.5); g.stroke(); g.beginPath(); g.arc(80, -96, 30, -Math.PI * 0.5, Math.PI * 0.5); g.stroke(); g.restore(); };
const flash = (u, t0, a = 0.4, len = 0.1) => { if (u > t0 && u < t0 + len) { g.fillStyle = `rgba(255,255,255,${a * (1 - (u - t0) / len)})`; g.fillRect(0, 0, W, H); } };
const dark = () => { g.fillStyle = '#04030c'; g.fillRect(0, 0, W, H); };
const cross = (x, y0, y1) => { g.save(); g.strokeStyle = RED; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 80, y0); g.lineTo(x + 80, y1); g.moveTo(x + 80, y0); g.lineTo(x - 80, y1); g.stroke(); g.restore(); };
const HXL = 130, rimL = () => [HXL + 240 * 0.78, GY - 1300 * 0.78];
const hoopL = (net = 9) => { g.save(); g.translate(HXL, 0); g.scale(-1, 1); hoop(0, GY, 0.78, net); g.restore(); };
const POSE = { fade: { ...P.shoot, lean: -0.3, hip: [0.3, 0.0], kn: [-0.2, -0.35] }, guard: { lean: 0.05, sh: [-1.7, 1.7], el: [-1.0, 1.0], hip: [-0.3, 0.3], kn: [-0.5, -0.5], head: 0 }, slide: { lean: 0.1, sh: [-1.9, 1.9], el: [-0.8, 0.8], hip: [-0.45, 0.5], kn: [-0.6, -0.4], head: 0 },
  plant: { lean: 0.04, sh: [-0.7, 0.5], el: [-0.6, 0.4], hip: [0.4, -0.2], kn: [-0.4, -0.5], head: 0 }, buckle: { lean: 0.28, sh: [-0.5, 0.9], el: [-0.5, 0.4], hip: [0.2, -0.1], kn: [-0.2, -1.35], head: 0.15 } };
const POSE_LIE = { lean: 0.1, sh: [3.25, 3.15], el: [0, -0.05], hip: [0.3, 0.15], kn: [-1.0, -0.3], head: 0.25 };
const POSE_DOWN = { lean: 0.15, sh: [0.05, 0.12], el: [0.1, 0.2], hip: [0.3, 0.15], kn: [-1.1, -0.4], head: 0.1 }, POSE_HANDS = { lean: 0.1, sh: [2.5, 2.8], el: [-2.0, -2.2], hip: [0.3, 0.15], kn: [-1.1, -0.4], head: 0.1 };

const mvpTrophy = (x, y, s, a = 1) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#121216'; g.strokeStyle = '#000'; g.lineWidth = 5; g.fillRect(-85, -120, 170, 120); g.strokeRect(-85, -120, 170, 120); g.fillStyle = '#1b1b22'; g.fillRect(-100, -22, 200, 22); g.fillStyle = '#c9ccd3'; g.fillRect(-60, -70, 120, 30); g.fillStyle = '#7b7f8a'; g.fillRect(-48, -60, 96, 5); g.fillRect(-48, -50, 70, 5);
  const q = g.createLinearGradient(-60, -440, 60, -130); q.addColorStop(0, '#e0a56a'); q.addColorStop(0.5, '#a8662f'); q.addColorStop(1, '#5e3414'); g.fillStyle = q; g.strokeStyle = '#3a1f0a'; g.lineWidth = 5; g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.arc(14, -428, 22, 0, 7); g.fill(); g.stroke();
  const lim = (x0, y0, x1, y1, w) => { g.lineWidth = w + 7; g.strokeStyle = '#3a1f0a'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.lineWidth = w; g.strokeStyle = q; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  lim(-26, -216, -58, -132, 26); lim(18, -222, 38, -132, 26);
  lim(4, -384, -4, -250, 46);
  lim(2, -366, -34, -312, 16); lim(-34, -312, -6, -276, 14);
  lim(14, -366, 62, -338, 16); lim(62, -338, 66, -292, 14);
  g.fillStyle = '#c47a35'; g.strokeStyle = '#3a1f0a'; g.lineWidth = 4; g.beginPath(); g.arc(64, -270, 26, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(38, -270); g.lineTo(90, -270); g.moveTo(64, -296); g.lineTo(64, -244); g.stroke(); g.restore(); };
const sparks = (x, y, t, n = 18, col = '255,214,90') => { if (t < 0 || t > 1) return; g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const a = hash(i * 5 + 1) * 6.283, r = (60 + hash(i + 9) * 340) * ease(t); g.fillStyle = `rgba(${col},${1 - t})`; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r + 120 * t * t, 7 * (1 - t) + 2, 0, 7); g.fill(); } g.restore(); };
const buildShots = () => {
  const S = [];
  // 0 HOOK: the real play recreated 1:1 (dribble, crossover, drive, jump stop, rises with the ball overhead, lands, the knee gives out, he goes down and lies on his side, one arm stretched out); the REAL announcer starts as he hits the floor
  S.push((u, d) => { const tDr = 0.9, tJs = 1.7, tUp = 1.88, tLand = 2.5, tFall = 2.62, tFl = 3.3;
    const px = u < tDr ? 960 + 10 * Math.sin(u * 5) : u < tJs ? lerp(960, 720, ease((u - tDr) / (tJs - tDr))) : 720;
    const hop = u >= tJs && u < tJs + 0.18 ? Math.sin(((u - tJs) / 0.18) * Math.PI) * 0.5 : 0, jmp = u >= tUp && u < tLand ? Math.sin(clamp((u - tUp) / (tLand - tUp)) * Math.PI) : 0, buck = ease(clamp((u - tLand) / 0.14)), fall = ease(clamp((u - tFall) / 0.7));
    const lift = (u >= tUp && u < tLand ? 1 : 0);
    const dx = (u < tDr ? px - 170 + 14 * Math.sin(u * 4) : px - 230) - 430 * ease(clamp((u - tLand) / 0.9)); const nx = u < tLand ? 330 : lerp(330, 90, ease((u - tLand) / 0.9));
    const zoom = u < tFall ? lerp(1.0, 1.1, ease(u / tFall)) : lerp(1.1, 1.45, ease(clamp((u - tFall) / (d - tFall)))); const fxc = u < tFall ? lerp(640, 640, 0) : lerp(640, px - 120, ease(clamp((u - tFall) / 1.0)));
    g.save(); if (u >= tLand && u < tLand + 0.25) shake(9); cam(zoom, fxc, 1100); arena(u); crowdBand(); court(540, GY + 60, 1900); hoopL(9);
    noah(nx, u < tLand ? POSE.guard : P.stand, { k: 1 }); defp(dx, u < tDr ? POSE.slide : u < tLand ? mixP(POSE.slide, POSE.guard, ease((u - tDr) / 0.8)) : P.stand, { jump: u >= tUp && u < tLand ? 50 * jmp : 0 });
    let pose = u < tDr ? mixP(P.dribA, P.dribB, Math.abs(Math.sin(u * 5))) : u < tJs ? mixP(P.drive, P.dribA, 0.2) : u < tUp ? POSE.plant : u < tLand ? mixP(POSE.plant, { ...P.shoot, lean: -0.12 }, ease((u - tUp) / 0.22)) : mixP({ ...P.shoot, lean: -0.12 }, POSE.buckle, buck);
    const dr = (i) => roseW(px + i * 55, pose, { flip: true, k: 1.05, jump: 60 * hop + 170 * jmp, bspeed: 8, holdBall: u >= tJs && u < tLand + 0.12, noBall: u >= tLand + 0.12 });
    if (u < tFall) { if (u > tDr && u < tJs) ghost(dr, 3); else dr(0); }
    else { const pose2 = mixP(mixP(POSE.buckle, POSE_DOWN, ease(clamp((u - tFall) / 0.35))), POSE_LIE, ease(clamp((u - tFall - 0.25) / 0.5))); g.save(); g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(px - 20 * fall, GY + 8, 90 + 260 * fall, 16, 0, 0, 7); g.fill(); g.restore(); g.save(); g.translate(px + 300 * fall, GY); g.rotate(-fall * 1.45); g.translate(-px, -GY); roseW(px, pose2, { flip: true, k: 1.05, noBall: true, noShadow: true }); g.restore(); }
    if (u >= tLand + 0.12) { const k = u - tLand - 0.12; ball(px - 40 + 420 * ease(clamp(k / 1.2)), Math.min(GY - 36, GY - 700 + 640 * ease(clamp(k / 0.4)) - 90 * Math.abs(Math.sin(k * 7)) * clamp((k - 0.4) * 2) * (1 - clamp(k / 1.2))), 36, T * 8); }
    g.restore(); if (u >= tLand) { const vg = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(120,0,20,${0.5 * clamp((u - tLand) / 0.6)})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); }
    txt('APRIL 28, 2012 · GAME 1', 540, 150, 54, '#ffffff', { stroke: 10, maxW: 980 }); const a = wt(0, /^what/, 0, 0.05), b = wt(0, /^derrick/, 0, 0.5), c = wt(0, /^(never|got)/, 0, 1.3); bigNum('WHAT IF', 540, 300, 150, C.white, u - a + 0.2); bigNum('DERRICK ROSE', 540, 420, 100, RED, u - b, { maxW: 980 }); bigNum('NEVER GOT INJURED?', 540, 520, 84, GOLDL, u - c, { maxW: 980 }); });
  // 1 youngest MVP ever, 22
  S.push((u, d) => { const tY = wt(1, /^mvp/, 0, 1.6) - 0.2, tA = wt(1, /^(22|twenty)/, -1, 4.0); g.save(); cam(1.0, 540, 1100); arena(u); glow(540, 900, 600, '253,185,39', 0.2); rose(540, mixP(P.stand, P.flex, ease((u - 0.4) / 0.6)), { k: 1.0 }); mvpTrophy(190, 1500, 1.35, clamp((u - tY) / 0.3)); g.restore();
    bigNum('BEFORE THAT NIGHT…', 540, 240, 66, C.white, u - 0.2, { maxW: 980 }); bigNum('YOUNGEST MVP EVER', 540, 380, 96, GOLDL, u - tY, { maxW: 980 }); bigNum(String(Math.round(lerp(0, 22, ease((u - tA) / 0.7)))), 540, 560, 190, GOLDL, u - tA); bigNum('YEARS OLD', 540, 650, 56, C.white, u - tA - 0.2); sparks(190, 1150, (u - tY) / 0.8, 16); bigNum('MVP', 190, 700, 90, GOLDL, u - tY - 0.1); });
  // 2 resume cards
  S.push((u, d) => { const t = [wt(2, /^number/, 0, 0.1), wt(2, /^rookie/, 0, 1.2), wt(2, /^(62|sixty)/, 0, 2.4), wt(2, /^top/, 0, 3.4)]; g.save(); cam(1.0, 540, 1100); arena(u); rose(300, mixP(P.dribA, P.dribB, Math.abs(Math.sin(T * 5))), { k: 1.0, bspeed: 7 }); g.restore();
    const cards = [['2008', '#1 PICK'], ['2009', 'ROOKIE OF THE YEAR'], ['2011', '62 WINS'], ['2011–12', '#1 SEED IN THE EAST']]; cards.forEach(([a, b], i) => { const k = back((u - t[i]) / 0.3); if (u < t[i]) return; g.save(); g.translate(0, 230 + i * 170); g.globalAlpha = clamp((u - t[i]) / 0.12); g.translate(lerp(900, 0, clamp(k)), 0); g.fillStyle = 'rgba(8,8,26,0.88)'; rrect(110, 0, 860, 140, 22); g.fill(); g.strokeStyle = i === 3 ? '#7fe7ff' : GOLDL; g.lineWidth = 5; g.stroke(); txt(a, 270, 95, 56, GOLDL, { stroke: 8, maxW: 250 }); txt(b, 650, 95, 46, C.white, { stroke: 8, maxW: 520 }); g.restore(); }); });
  // 3 he went down; the Heat took the next two: LeBron's first two rings (slam hits)
  S.push((u, d) => { dark(); glow(540, 900, 800, '212,20,58', 0.16); const tD = wt(3, /^down/, 0, 0.3), tH = wt(3, /^miami/, 0, 1.4), tY = wt(3, /^(next|two)/, 0, 2.4), tL = wt(3, /^lebron/, 0, 3.4);
    g.save(); if (u > tH && u < tH + 0.25) shake(12); if (u > tY && u < tY + 0.2) shake(8); bigNum('HE WENT DOWN.', 540, 260, 100, RED, u - tD, { maxW: 980 }); bigNum('MIAMI HEAT', 540, 440, 150, HEATC, u - tH, { maxW: 980 }); trophy(300, 950, 2.0, clamp((u - tY) / 0.2)); trophy(780, 950, 2.0, clamp((u - tY - 0.45) / 0.2)); bigNum('2012', 300, 1260, 110, C.white, u - tY - 0.1); bigNum('2013', 780, 1260, 110, C.white, u - tY - 0.55); bigNum("LEBRON'S FIRST 2 RINGS", 540, 1500, 80, GOLDL, u - tL, { maxW: 980 }); g.restore(); sparks(300, 880, (u - tY) / 0.8); sparks(780, 880, (u - tY - 0.45) / 0.8); flash(u, tH, 0.3, 0.12); });
  // 4 rewind: what if Rose stays healthy
  S.push((u, d) => { const tR = wt(4, /^rewind/, 0, 0.1), tW = wt(4, /^what/, 0, 1.2), tC = wt(4, /^chicago/, 0, 3.4), tM = wt(4, /^miami/, 0, 4.4); g.save(); cam(lerp(1.0, 1.1, ease(u / d)), 540, 1150); arena(u); glow(540, 1000, 600, '253,185,39', 0.3); rose(540, mixP(P.dribA, P.dribB, Math.abs(Math.sin(T * 5))), { k: 1.0, bspeed: 7 }); g.restore(); speedLines(540, 1000, 0.12 * (u > tR && u < tR + 0.9 ? 1 : 0), 40);
    bigNum('⏪ REWIND', 540, 240, 100, C.white, u - tR, { maxW: 980 }); bigNum('WHAT IF', 540, 400, 170, C.white, u - tW); bigNum('ROSE STAYS HEALTHY?', 540, 540, 88, GOLDL, u - tW - 0.5, { maxW: 980 }); bigNum('BULLS  vs  HEAT · 2012', 540, 700, 62, RED, u - tC, { maxW: 980 }); });
  // 5 rings flip: 2012 then 2013 (LeBron 4 -> 3 -> 2)
  S.push((u, d) => { dark(); const tC = wt(5, /^chicago/, 0, 0.1), tG1 = wt(5, /^gone/, 0, 2.6), tT = wt(5, /^(20|2013|twenty)/, -1, 3.4), tB = wt(5, /^bulls/, 0, 4.2), tG2 = wt(5, /^gone/, 1, 5.8);
    glow(270, 900, 700, '255,59,74', 0.18); glow(810, 900, 700, '212,20,58', 0.14);
    const fly = (t0, t1, x0, x1, yy) => { if (u < t0) return null; const k = clamp((u - t0) / (t1 - t0)); return [lerp(x0, x1, ease(k)), yy - Math.sin(k * Math.PI) * 360, k]; };
    g.save(); if ((u > tG1 && u < tG1 + 0.3) || (u > tG2 && u < tG2 + 0.3)) shake(14);
    bigNum('2012', 540, 230, 150, GOLDL, u - tC); bigNum('CHICAGO WINS.', 540, 380, 90, RED, u - tC - 0.2, { maxW: 980 });
    bigNum('LEBRON RINGS', 540, 1480, 70, C.white, u - tC - 0.4, { maxW: 980 }); const n = u < tG1 ? 4 : u < tG2 ? 3 : 2; const pulse = u < tG1 ? 0 : u < tG2 ? clamp(1 - (u - tG1) / 0.5) : clamp(1 - (u - tG2) / 0.5); g.save(); g.translate(540, 1640); g.scale(1 + 0.5 * pulse, 1 + 0.5 * pulse); txt(String(n), 0, 0, 200, pulse > 0 ? RED : GOLDL, { glow: pulse > 0 ? RED : GOLDL }); g.restore();
    const a1 = fly(tG1 - 0.9, tG1, 810, 270, 900); if (a1 && u < tG1 + 0.01) trophy(a1[0], a1[1] + 220, 1.6, 1); else if (u >= tG1) { trophy(270, 1100, 1.6, 1); sparks(270, 1000, (u - tG1) / 0.9); }
    if (u >= tT) { bigNum('2013', 540, 230, 150, GOLDL, u - tT); g.save(); g.globalAlpha = clamp((u - tT) / 0.2); g.fillStyle = '#04030c'; g.fillRect(0, 150, W, 260); g.restore(); bigNum('2013', 540, 230, 150, GOLDL, u - tT); bigNum('BULLS AGAIN.', 540, 380, 90, RED, u - tB, { maxW: 980 }); const a2 = fly(tG2 - 0.9, tG2, 810, 270, 900); if (a2 && u < tG2 + 0.01) trophy(a2[0], a2[1] + 220, 1.6, 1); else if (u >= tG2) { trophy(150, 1100, 1.3, 1); trophy(400, 1100, 1.3, 1); sparks(400, 1020, (u - tG2) / 0.9); } }
    if (u < tG1) trophy(810, 1100, 1.6, 1); else trophy(810, 1100, 1.6, 0.3, 1); bigNum('HEAT', 810, 640, 80, HEATC, u - tC - 0.3); bigNum('BULLS', 270, 640, 80, RED, u - tC - 0.3);
    if (u > tG1) bigNum('GONE', 810, 1000, 100, RED, u - tG1 - 0.05); if (u > tG2) bigNum('GONE', 810, 1180, 100, RED, u - tG2 - 0.05); g.restore(); flash(u, tG1, 0.45, 0.14); flash(u, tG2, 0.45, 0.14); });
  // 6 the new history: LeBron 4 -> 2, Rose 0 -> 2, GOAT debate
  S.push((u, d) => { dark(); glow(270, 800, 600, '255,59,74', 0.16); glow(810, 800, 600, '253,185,39', 0.16); const tL = wt(6, /^lebron/, 0, 0.1), tR = wt(6, /^rose/, 0, 2.8), tG = wt(6, /^(greatest|great)/, 0, 5.6);
    g.save(); if (u > tR && u < tR + 0.2) shake(10); const lb = Math.round(lerp(4, 2, ease(clamp((u - tL - 0.5) / 0.6)))); bigNum('LEBRON', 810, 260, 96, GOLDL, u - tL, { maxW: 440 }); bigNum(String(lb), 810, 520, 280, lb === 2 ? GOLDL : C.white, u - tL); bigNum('TITLES', 810, 610, 60, C.white, u - tL - 0.2); bigNum('ROSE', 270, 260, 110, RED, u - tR); const rr = u < tR + 0.3 ? 0 : u < tR + 0.9 ? 1 : 2; bigNum(rr + '?', 270, 520, 280, RED, u - tR); bigNum('TITLES', 270, 610, 60, C.white, u - tR - 0.2);
    for (let i = 0; i < 2; i++) { trophy(110 + i * 250, 900 - 14 * Math.sin(T * 3 + i), 0.9, clamp((u - tR - 0.3 - i * 0.6) / 0.2)); sparks(110 + i * 250, 820, (u - tR - 0.3 - i * 0.6) / 0.8, 12); }
    for (let i = 0; i < 4; i++) { const keep = i < lb || (u - tL - 0.5 - (3 - i) * 0.1) < 0; if (i < 2 || u < tL + 1.1) trophy(580 + i * 150, 900 - 14 * Math.sin(T * 3 + i + 2), 0.7, i < lb ? 1 : clamp(1 - (u - tL - 0.5) / 0.3)); } g.restore();
    bigNum('THE GOAT DEBATE', 540, 1250, 90, C.white, u - tG, { maxW: 980 }); bigNum('CHANGES', 540, 1400, 150, GOLDL, u - tG - 0.4, { maxW: 980 }); flash(u, tG + 0.4, 0.3, 0.12); });
  // 7 one knee, one landing
  S.push((u, d) => { dark(); const tK = wt(7, /^knee/, 0, 0.2), tL = wt(7, /^landing/, 0, 1.0), tH = wt(7, /^history/, 0, 2.0); glow(540, 900, 600, '255,59,74', 0.1 + 0.05 * Math.sin(T * 3)); bigNum('ONE KNEE.', 540, 700, 150, RED, u - tK, { maxW: 980 }); bigNum('ONE LANDING.', 540, 900, 130, C.white, u - tL, { maxW: 980 }); bigNum('HISTORY CHANGED.', 540, 1130, 100, GOLDL, u - tH, { maxW: 980 }); });
  // 8 the question
  S.push((u, d) => { const tQ = wt(8, /^how/, 0, 0.1); g.save(); cam(1.0, 540, 1150); arena(u); glow(540, 1000, 600, '255,59,74', 0.2); rose(540, mixP(P.drive, P.dribA, 0.3), { k: 0.95, bspeed: 8 }); g.restore(); bigNum('HOW MANY', 540, 300, 120, C.white, u - tQ, { maxW: 980 }); bigNum('RINGS?', 540, 470, 170, GOLDL, u - tQ - 0.3, { maxW: 980 });
    ['0?', '1?', '2?'].forEach((s, i) => bigNum(s, 220 + i * 320, 650, 100, [C.white, GOLDL, RED][i], u - tQ - 1.2 - i * 0.3)); if (u > d - 0.35) { g.fillStyle = `rgba(4,3,12,${clamp((u - (d - 0.35)) / 0.3)})`; g.fillRect(0, 0, W, H); } });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++; return [(u) => SH[i][1](u, SH.dur(i)), t - SH[i][0], i]; };
