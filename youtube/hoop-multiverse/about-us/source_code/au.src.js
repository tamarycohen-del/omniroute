// "About us" (owner, Dec 16): follow + share + goal. No voice yet; timing from a free edge-tts take. Design coords 1080x1920.
const W = 1080, H = 1920, cv = document.getElementById('c'), G0 = cv.getContext('2d'), SC = cv.width / W;
// scenes draw into an offscreen canvas; the main canvas adds camera moves, transition blur, grain
const off = document.createElement('canvas'); off.width = cv.width; off.height = cv.height; const GO = off.getContext('2d'); let g = GO;
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const GRAIN = [0, 1, 2, 3].map(() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256);
  for (let i = 0; i < d.data.length; i += 4) { const v = rnd() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); return c; });
let WORDS = [], LINES = [], CL = {}, IM = {}, T = 0; const MONT = 1.5;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
const back = (k) => { const c = 1.9; k = clamp(k) - 1; return 1 + (c + 1) * k * k * k + c * k * k; }, ease = (k) => 1 - Math.pow(1 - clamp(k), 3);
const WT = (re, li) => { const l = LINES[li]; if (!l) return null; const nx = LINES[li + 1] ? LINES[li + 1].s : 1e9; const w = WORDS.find((w) => w.s >= l.s - 0.06 && w.s < nx && re.test(w.w)); return w ? w.s - (li === 0 ? 0 : l.s - 0.15) : null; };
const txt = (s, x, y, size, col = '#ffffff', o = {}) => { g.save(); g.font = `${size}px "Anton"`; g.textAlign = 'center'; g.textBaseline = 'middle'; let sc = 1; const mw = o.maxW || 960, w = g.measureText(s).width; if (w > mw) sc = mw / w; g.translate(x, y); g.scale(sc, sc); g.globalAlpha = o.a == null ? 1 : o.a;
  g.shadowColor = 'rgba(0,0,0,0.85)'; g.shadowOffsetX = size * 0.05; g.shadowOffsetY = size * 0.06; g.shadowBlur = size * 0.12; g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); };
const pop = (s, x, y, size, col, u, o = {}) => { if (u < 0) return; const k = back(u / 0.28); g.save(); g.translate(x, y); g.scale(k, k); g.translate(-x, -y); txt(s, x, y, size, col, o); g.restore(); };
const stamp = (x, y, s, u, size, col = '#ff3b3b', rot = -0.08) => { if (u < 0) return; const k = u < 0.18 ? lerp(2.2, 1, ease(u / 0.18)) : 1; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px "Anton"`; const w = g.measureText(s).width + 50;
  g.globalAlpha = clamp(u / 0.1); g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.restore(); g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.translate(-x, -y); txt(s, x, y, size, col, { a: clamp(u / 0.1) }); g.restore(); };
const bg = (a = '#14203a', b = '#060a14') => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(-300, -300, W + 600, H + 600);
  const x = 540 + Math.sin(T * 0.7) * 260, r = g.createRadialGradient(x, 300, 0, x, 300, 900); r.addColorStop(0, 'rgba(255,214,150,0.16)'); r.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); };
const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
// a clip from one of our videos, in a rounded card
// z = crop zoom inside the card (slow push-in added); bottom = anchor the crop to the bottom of the frame
const card = (name, u, x = 120, y = 430, w = 840, rot = 0, a = 1, z0 = 1, bottom = false) => { const n = CL[name]; const f = clamp(Math.floor(u * 30), 0, n - 1); const im = IM[name + '_' + String(f + 1).padStart(3, '0')]; const h = w * 16 / 9;
  const z = z0 * (1 + 0.05 * clamp(u / 2)), sw = 1080 / z, sh = 1920 / z, sx = (1080 - sw) / 2, sy = bottom ? 1920 - sh : (1920 - sh) / 2;
  g.save(); g.globalAlpha = a; g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.translate(-(x + w / 2), -(y + h / 2)); g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 40; g.shadowOffsetY = 18; g.fillStyle = '#ffffff'; rr(x - 10, y - 10, w + 20, h + 20, 34); g.fill(); g.shadowColor = 'transparent';
  rr(x, y, w, h, 26); g.clip(); if (im) g.drawImage(im, sx, sy, sw, sh, x, y, w, h); g.restore(); };
const still = (name, x, y, w, k, rot) => { if (k <= 0) return; const im = IM[name]; const h = w * 16 / 9, s = back(k); g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.scale(s, s); g.translate(-(x + w / 2), -(y + h / 2));
  g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 30; g.shadowOffsetY = 12; g.fillStyle = '#fff'; rr(x - 7, y - 7, w + 14, h + 14, 22); g.fill(); g.shadowColor = 'transparent'; rr(x, y, w, h, 16); g.clip(); if (im) g.drawImage(im, x, y, w, h); g.restore(); };
// our profile on a phone
const phone = (cx, cy, s, followers, hi = 0) => { g.save(); g.translate(cx, cy); g.scale(s, s); g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 50; g.fillStyle = '#0d0d10'; rr(-300, -520, 600, 1040, 70); g.fill(); g.shadowColor = 'transparent';
  g.fillStyle = '#ffffff'; rr(-276, -496, 552, 992, 52); g.fill(); g.fillStyle = '#0d0d10'; rr(-70, -486, 140, 30, 15); g.fill();
  g.save(); g.beginPath(); g.arc(-150, -330, 95, 0, 7); g.clip(); if (IM.prof) g.drawImage(IM.prof, -245, -425, 190, 190); g.restore(); g.strokeStyle = '#d62976'; g.lineWidth = 7; g.beginPath(); g.arc(-150, -330, 103, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.textAlign = 'center'; g.textBaseline = 'middle'; const st = [['39', 'posts', -10], [followers, 'followers', 110], ['—', 'following', 225]];
  st.forEach(([n, l, x], i) => { const big = i === 1 ? 1 + hi * 0.5 : 1; g.save(); g.translate(x, -350); g.scale(big, big); g.font = '46px "Anton"'; g.fillStyle = i === 1 && hi > 0 ? '#e8253a' : '#111'; g.fillText(n, 0, 0); g.restore(); g.font = '21px "DejaVu Sans"'; g.fillStyle = '#444'; g.fillText(l, x, -300); });
  g.textAlign = 'left'; g.font = '34px "Anton"'; g.fillStyle = '#111'; g.fillText('Multiverse Hoops', -240, -190); g.font = '25px "DejaVu Sans"'; g.fillStyle = '#333'; g.fillText('NBA stories nobody believed in 🏀', -240, -145);
  g.fillStyle = '#0095f6'; rr(-240, -100, 480, 70, 16); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '32px "Anton"'; g.fillText('Follow', 0, -64);
  const st2 = ['s_jb', 's_lin', 's_rose', 's_deni', 's_kd', 's_kaw']; st2.forEach((n, i) => { const x = -240 + (i % 3) * 162, y = 0 + Math.floor(i / 3) * 285; if (IM[n]) g.drawImage(IM[n], x, y, 156, 277); }); g.restore(); };
const plane = (x, y, s, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = '#ffffff'; g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 20; g.beginPath(); g.moveTo(-60, 0); g.lineTo(70, -50); g.lineTo(20, 60); g.lineTo(5, 15); g.closePath(); g.fill(); g.fillStyle = '#c9d1e0'; g.beginPath(); g.moveTo(5, 15); g.lineTo(70, -50); g.lineTo(-10, 10); g.closePath(); g.fill(); g.restore(); };
const S = [
  // 0 "Jaylen got booed. Lin got cut. Rose got hurt."
  (u, d) => { bg(); const t1 = WT(/^lin$/, 0) ?? d * 0.33, t2 = WT(/^rose$/, 0) ?? d * 0.66; const P = u < t1 ? ['jb', 0, 'JAYLEN', 'BOOED.'] : u < t2 ? ['lin', t1, 'LIN', 'CUT.'] : ['rose', t2, 'ROSE', 'HURT.'];
    const v = u - P[1], sk = v < 0.25 ? (1 - v / 0.25) * 18 : 0; card(P[0], v, 150 + Math.sin(v * 40) * sk, 470, 780, [-0.03, 0.025, -0.02][[0, t1, t2].indexOf(P[1])], 1, P[0] === 'rose' ? 1.45 : 1, P[0] === 'rose');
    pop(P[2] + ' GOT', 540, 190, 90, '#ffffff', P[1] === 0 ? 1 : v); stamp(540, 330, P[3], P[1] === 0 ? Math.max(v - 0.15, 0.3) : v - 0.15, 140, '#ff3b3b', -0.05); if (P[1] > 0 && v < 0.07) { g.fillStyle = `rgba(255,255,255,${0.5 * (1 - v / 0.07)})`; g.fillRect(0, 0, W, H); } },
  // 1 "Every story on this page is about a player nobody believed in."
  (u, d) => { bg(); const tN = WT(/^nobody$/, 1) ?? d * 0.7; const L = ['s_jb', 's_lin', 's_rose', 's_deni', 's_kd', 's_kaw'];
    L.forEach((n, i) => still(n, 75 + (i % 3) * 320, 560 + Math.floor(i / 3) * 560, 290, (u - 0.1 - i * 0.22) / 0.3, (i % 2 ? 1 : -1) * 0.03));
    pop('EVERY STORY HERE', 540, 200, 96, '#ffffff', u - 0.05); if (u > tN - 0.1) pop('NOBODY BELIEVED IN THEM', 540, 340, 92, '#ffd23f', u - tN + 0.1); },
  // 2 "And honestly? This page is the same."
  (u, d) => { bg('#0c1222', '#000'); const tP = Math.min(WT(/^page$/, 2) ?? d * 0.5, 0.45), tS = WT(/^same$/, 2) ?? d * 0.8;
    pop('HONESTLY?', 540, 200, 110, '#ffffff', u - 0.05); if (u > tP - 0.2) { const k = ease((u - tP + 0.2) / 0.5); phone(540, lerp(2300, 1080, k), 0.95, '125', 0); } if (u > tS) stamp(540, 360, 'THIS PAGE IS THE SAME', u - tS, 84, '#ffd23f', -0.04); },
  // 3 "Our videos get over a hundred thousand views… but almost nobody follows us." (Durant reel: 125,383 IG views; 125 followers)
  (u, d) => { const tB = WT(/^but$/, 3) ?? d * 0.55, tF = WT(/^follows$/, 3) ?? d * 0.85;
    if (u < tB) { bg(); card('kd', u * 0.6, 240, 520, 600, -0.02); const n = Math.round(125383 * ease((u - 0.2) / Math.max(tB - 0.5, 0.6)));
      g.save(); g.fillStyle = 'rgba(0,0,0,0.75)'; rr(190, 1290, 700, 150, 30); g.fill(); g.restore(); txt(n.toLocaleString('en-US') + ' VIEWS', 540, 1367, 96, '#ffd23f');
      pop('OUR VIDEOS GET', 540, 200, 100, '#ffffff', u - 0.05); pop('100,000+ VIEWS', 540, 340, 120, '#3ddc84', u - 0.35); }
    else { const v = u - tB; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const z = lerp(0.95, 1.9, ease(v / Math.max(d - tB, 0.5))); const k = ease(v / Math.max(d - tB, 0.5));
      g.save(); g.translate(540, lerp(1080, 1000, k)); g.scale(z / 0.95, z / 0.95); g.translate(-lerp(540, 600, k), -lerp(1080, 747, k)); phone(540, 1080, 0.95, '125', clamp((u - tF) / 0.25)); g.restore();
      pop('BUT ALMOST NOBODY', 540, 200, 110, '#ffffff', v); if (u > tF) pop('FOLLOWS US', 540, 340, 120, '#ff3b3b', u - tF); } },
  // 4 "But every night, we post a new story about someone who proved them wrong."
  (u, d) => { bg('#1a1430', '#07060f'); const tW = WT(/^proved$/, 4) ?? d * 0.8; const L = ['deni', 'kd', 'gia', 'lwin'], n0 = 0.35, step = Math.max((d - n0) / 4, 0.6); const i = clamp(Math.floor((u - n0) / step), 0, 3);
    if (u > n0) { const v = u - n0 - i * step; card(L[i], v, 150, 470, 780, [0.02, -0.025, 0.02, -0.02][i]); if (v < 0.06) { g.fillStyle = `rgba(255,255,255,${0.4 * (1 - v / 0.06)})`; g.fillRect(0, 0, W, H); } }
    pop('EVERY NIGHT', 540, 190, 110, '#ffffff', u - 0.05); 
    if (u > tW) stamp(540, 335, 'PROVED THEM WRONG', u - tW, 88, '#3ddc84', -0.04); },
  // 5 "Our goal: one thousand followers."
  (u, d) => { bg(); const tT = WT(/^thousand$/, 5) ?? d * 0.5; pop('OUR GOAL', 540, 200, 120, '#ffffff', u - 0.05); if (u > tT - 0.15) pop('1,000 FOLLOWERS', 540, 345, 120, '#ffd23f', u - tT + 0.15);
    const bx = 110, by = 880, bw = 860, bh = 90; g.fillStyle = 'rgba(255,255,255,0.12)'; rr(bx, by, bw, bh, 45); g.fill(); const f = 0.125 * ease((u - 0.3) / 0.8); const q = g.createLinearGradient(bx, 0, bx + bw * 0.2, 0); q.addColorStop(0, '#3ddc84'); q.addColorStop(1, '#ffd23f'); g.fillStyle = q; rr(bx, by, Math.max(bw * f, bh), bh, 45); g.fill();
    txt('125', bx + Math.max(bw * f, bh) - 10, by - 70, 70, '#ffffff', { a: clamp((u - 0.5) / 0.3) }); g.save(); g.setLineDash([16, 14]); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 5; g.beginPath(); g.moveTo(bx + bw * 0.2, by + bh / 2); g.lineTo(bx + bw - 30, by + bh / 2); g.stroke(); g.restore();
    const pk = 1 + 0.08 * Math.sin(T * 7); g.save(); g.translate(bx + bw - 20, by - 40); g.scale(pk, pk); g.fillStyle = '#e8e8ec'; g.fillRect(-4, -110, 8, 170); g.fillStyle = '#ff3b3b'; g.beginPath(); g.moveTo(4, -110); g.lineTo(110, -80); g.lineTo(4, -50); g.fill(); g.restore(); txt('1,000', bx + bw - 30, by + bh + 80, 80, '#ffd23f');
    const bxp = bx + Math.max(bw * f, bh) - 45, by2 = by + bh / 2; g.save(); g.translate(bxp, by2); g.rotate(u * 6); g.fillStyle = '#f08a24'; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); g.strokeStyle = '#3a1a05'; g.lineWidth = 4; g.beginPath(); g.moveTo(-38, 0); g.lineTo(38, 0); g.moveTo(0, -38); g.lineTo(0, 38); g.stroke(); g.restore();
    for (let i = 0; i < 3; i++) still(['s_deni', 's_lin', 's_rose'][i], 115 + i * 300, 1130, 250, (u - 0.6 - i * 0.15) / 0.3, (i - 1) * 0.04); },
  // 6 "If you've ever been doubted… follow, and send this to a friend."
  (u, d) => { bg(); const tF = WT(/^follow$/, 6) ?? d * 0.4, tS = WT(/^send$/, 6) ?? d * 0.55, on = u > tF + 0.2;
    if (u < tS) { pop('EVER BEEN DOUBTED?', 540, 210, 110, '#ffffff', u - 0.05); } else { pop('SEND THIS', 540, 200, 110, '#ffffff', u - tS); pop('TO A FRIEND', 540, 340, 120, '#ffd23f', u - tS - 0.2); }
    g.save(); g.beginPath(); g.arc(540, 690, 170, 0, 7); g.clip(); if (IM.prof) g.drawImage(IM.prof, 370, 520, 340, 340); g.restore(); g.strokeStyle = '#d62976'; g.lineWidth = 12 + (on ? 5 * Math.abs(Math.sin(T * 4)) : 0); g.beginPath(); g.arc(540, 690, 182, 0, 7); g.stroke(); txt('Multiverse Hoops', 540, 920, 64, '#ffffff');
    const fk = on ? back((u - tF - 0.2) / 0.3) : 1; g.save(); g.translate(540, 990); g.scale(fk, fk); g.translate(-540, -990); txt((on ? '126' : '125') + ' followers', 540, 990, 44, on ? '#3ddc84' : '#aab3c5'); g.restore();
    const press = clamp(1 - Math.abs(u - tF - 0.15) / 0.15) * 0.08; g.save(); g.translate(540, 1140); g.scale(1 - press, 1 - press); g.fillStyle = on ? '#3a3f4c' : '#0095f6'; rr(-280, -75, 560, 150, 36); g.fill(); g.restore(); txt(on ? 'FOLLOWING ✓' : 'FOLLOW', 540, 1142, 74, '#ffffff');
    const hx = lerp(820, 600, ease((u - tF + 0.5) / 0.5)), hy = lerp(1500, 1190, ease((u - tF + 0.5) / 0.5)); if (u > tF - 0.5 && u < tF + 0.9) { g.fillStyle = '#f2c9a0'; g.beginPath(); g.arc(hx, hy, 34, 0, 7); g.fill(); g.fillRect(hx - 20, hy, 40, 120); }
    const cv0 = u - tF - 0.15; if (cv0 > 0 && cv0 < 1.3) for (let i = 0; i < 28; i++) { const a = i * 2.39996, sp = 380 + (i * 53) % 260, x = 540 + Math.cos(a) * sp * cv0, y = 1140 + Math.sin(a) * sp * cv0 + 520 * cv0 * cv0; g.save(); g.globalAlpha = clamp(1.3 - cv0); g.translate(x, y); g.rotate(a + cv0 * 8); g.fillStyle = ['#ffd23f', '#3ddc84', '#ff3b3b', '#0095f6', '#d62976'][i % 5]; g.fillRect(-9, -5, 18, 10); g.restore(); }
    if (u > tS) { const v = u - tS, FX = [330, 540, 750], FC = ['#e76f51', '#2a9d8f', '#8d6cff'], arrive = 1.0;
      FX.forEach((fx, i) => { const k = back((v - 0.1 - i * 0.08) / 0.3); if (k <= 0) return; g.save(); g.translate(fx, 1310); g.scale(k, k); g.beginPath(); g.arc(0, 0, 72, 0, 7); g.fillStyle = FC[i]; g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,0.92)'; g.beginPath(); g.arc(0, -14, 26, 0, 7); g.fill(); g.beginPath(); g.arc(0, 62, 46, Math.PI, 0); g.fill(); g.restore();
        if (i === 1 && v > arrive) { g.strokeStyle = '#3ddc84'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 80, 0, 7); g.stroke(); } g.restore(); });
      if (v < arrive) { const k = ease(v / arrive), k2 = ease(clamp(v / arrive + 0.03)); const px = (k) => lerp(250, 540, k), py = (k) => lerp(1120, 1270, k) - Math.sin(k * Math.PI) * 420; plane(px(k), py(k), 1.1, Math.atan2(py(k2) - py(k), px(k2) - px(k) + 0.001) + 0.35); }
      else { pop('SENT ✓', 540, 1458, 58, '#3ddc84', v - arrive); } } },
];
const lineAt = (t) => { let i = 0; while (i + 1 < LINES.length && t >= LINES[i + 1].s - 0.15) i++; return i; };
window.renderFrame = (f) => { const t = f / 30; T = t; const i = lineAt(t); const s0 = i === 0 ? 0 : LINES[i].s - 0.15; const d = (LINES[i + 1] ? LINES[i + 1].s - 0.15 : window.TOTAL) - s0, uu = t - s0;
  // 1) scene into the offscreen canvas, with a slow camera push-in across the whole shot
  g = GO; g.setTransform(SC, 0, 0, SC, 0, 0); g.clearRect(0, 0, W, H); const push = 1 + 0.035 * clamp(uu / Math.max(d, 1)); g.save(); g.translate(W / 2, H * 0.45); g.scale(push, push); g.translate(-W / 2, -H * 0.45); S[i](uu, d); g.restore();
  // 2) composite: zoom-blur transition in the first 0.22 s of every new line (snap from 112% + slide up)
  g = G0; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height); const tr = i > 0 ? clamp(1 - uu / 0.22) : 0, tk = tr * tr;
  g.save(); if (tk > 0.01) g.filter = `blur(${(tk * 14 * SC).toFixed(1)}px)`; const z = 1 + 0.12 * tk; g.translate(cv.width / 2, cv.height / 2 + tk * 90 * SC); g.scale(z, z); g.translate(-cv.width / 2, -cv.height / 2); g.drawImage(off, 0, 0); g.restore();
  if (tr > 0.75) { g.fillStyle = `rgba(255,255,255,${((tr - 0.75) / 0.25 * 0.35).toFixed(3)})`; g.fillRect(0, 0, cv.width, cv.height); }
  g.setTransform(SC, 0, 0, SC, 0, 0);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.4)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  // 3) light film grain
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.07; const gr = GRAIN[f % 4], ox = (f * 97) % 256, oy = (f * 61) % 256; g.translate(-ox, -oy); for (let y = 0; y < H + 256; y += 256) for (let x = 0; x < W + 256; x += 256) g.drawImage(gr, x, y); g.restore(); return true; };
// sound-effect cues (seconds) for the free synthesized SFX track
window.sfx = () => { const ev = [], s0 = (i) => (i === 0 ? 0 : LINES[i].s - 0.15); const at = (i, re, fb) => s0(i) + (WT(re, i) ?? fb);
  for (let i = 1; i < LINES.length; i++) ev.push(['whoosh', s0(i) - 0.08]);
  const t1 = at(0, /^lin$/, 1.2), t2 = at(0, /^rose$/, 2.4); ev.push(['hit', 0.3], ['whoosh', t1 - 0.08], ['hit', t1 + 0.15], ['whoosh', t2 - 0.08], ['hit', t2 + 0.15]);
  for (let k = 0; k < 6; k++) ev.push(['pop', s0(1) + 0.1 + k * 0.22]);
  ev.push(['hit', at(2, /^same$/, 1.8)], ['boom', at(3, /^but$/, 2)], ['hit', at(3, /^follows$/, 3)], ['hit', at(4, /^proved$/, 2.5)]);
  const n0 = s0(4) + 0.35, st = Math.max((LINES[5].s - 0.15 - n0) / 4, 0.6); for (let k = 1; k < 4; k++) ev.push(['whoosh', n0 + k * st - 0.08]);
  for (let k = 0; k < 3; k++) ev.push(['pop', s0(5) + 0.6 + k * 0.15]);
  const tF = at(6, /^follow$/, 1), tS = at(6, /^send$/, 1.5); ev.push(['click', tF + 0.15], ['ding', tF + 0.22], ['whoosh', tS + 0.05], ['ding', tS + 1.0]);
  return ev; };
const imgL = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
Promise.all([new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch('./words.json').then((r) => r.json()), fetch('./lines.json').then((r) => r.json()), fetch('./clips.json').then((r) => r.json())]).then(async ([_f, w, ln, cl]) => {
  WORDS = w; LINES = ln; CL = cl; window.TOTAL = ln[ln.length - 1].e + MONT; const jobs = [imgL('./profile_800.png').then((m) => (IM.prof = m))];
  for (const [n, c] of Object.entries(cl)) for (let k = 1; k <= c; k++) { const key = n + '_' + String(k).padStart(3, '0'); jobs.push(imgL('./clips/' + key + '.jpg').then((m) => (IM[key] = m))); }
  for (const n of ['s_jb', 's_lin', 's_rose', 's_deni', 's_kd', 's_kaw']) jobs.push(imgL('./clips/' + n + '.jpg').then((m) => (IM[n] = m)));
  await Promise.all(jobs); window.ready = true; });
