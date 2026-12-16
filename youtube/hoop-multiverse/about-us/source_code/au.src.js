// "About us" (owner, Dec 16): follow + share + goal. No voice yet; timing from a free edge-tts take. Design coords 1080x1920.
const W = 1080, H = 1920, cv = document.getElementById('c'), g = cv.getContext('2d'), SC = cv.width / W;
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
const card = (name, u, x = 120, y = 430, w = 840, rot = 0, a = 1) => { const n = CL[name]; const f = clamp(Math.floor(u * 30), 0, n - 1); const im = IM[name + '_' + String(f + 1).padStart(3, '0')]; const h = w * 16 / 9;
  g.save(); g.globalAlpha = a; g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.translate(-(x + w / 2), -(y + h / 2)); g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 40; g.shadowOffsetY = 18; g.fillStyle = '#ffffff'; rr(x - 10, y - 10, w + 20, h + 20, 34); g.fill(); g.shadowColor = 'transparent';
  rr(x, y, w, h, 26); g.clip(); if (im) g.drawImage(im, x, y, w, h); g.restore(); };
const still = (name, x, y, w, k, rot) => { if (k <= 0) return; const im = IM[name]; const h = w * 16 / 9, s = back(k); g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.scale(s, s); g.translate(-(x + w / 2), -(y + h / 2));
  g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 30; g.shadowOffsetY = 12; g.fillStyle = '#fff'; rr(x - 7, y - 7, w + 14, h + 14, 22); g.fill(); g.shadowColor = 'transparent'; rr(x, y, w, h, 16); g.clip(); if (im) g.drawImage(im, x, y, w, h); g.restore(); };
// our profile on a phone
const phone = (cx, cy, s, followers, hi = 0) => { g.save(); g.translate(cx, cy); g.scale(s, s); g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 50; g.fillStyle = '#0d0d10'; rr(-300, -520, 600, 1040, 70); g.fill(); g.shadowColor = 'transparent';
  g.fillStyle = '#ffffff'; rr(-276, -496, 552, 992, 52); g.fill(); g.fillStyle = '#0d0d10'; rr(-70, -486, 140, 30, 15); g.fill();
  g.save(); g.beginPath(); g.arc(-150, -330, 95, 0, 7); g.clip(); if (IM.prof) g.drawImage(IM.prof, -245, -425, 190, 190); g.restore(); g.strokeStyle = '#d62976'; g.lineWidth = 7; g.beginPath(); g.arc(-150, -330, 103, 0, 7); g.stroke();
  g.fillStyle = '#111'; g.textAlign = 'center'; g.textBaseline = 'middle'; const st = [['38', 'posts', -10], [followers, 'followers', 110], ['—', 'following', 225]];
  st.forEach(([n, l, x], i) => { const big = i === 1 ? 1 + hi * 0.5 : 1; g.save(); g.translate(x, -350); g.scale(big, big); g.font = '46px "Anton"'; g.fillStyle = i === 1 && hi > 0 ? '#e8253a' : '#111'; g.fillText(n, 0, 0); g.restore(); g.font = '21px "DejaVu Sans"'; g.fillStyle = '#444'; g.fillText(l, x, -300); });
  g.textAlign = 'left'; g.font = '34px "Anton"'; g.fillStyle = '#111'; g.fillText('Multiverse Hoops', -240, -190); g.font = '25px "DejaVu Sans"'; g.fillStyle = '#333'; g.fillText('NBA stories nobody believed in 🏀', -240, -145);
  g.fillStyle = '#0095f6'; rr(-240, -100, 480, 70, 16); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '32px "Anton"'; g.fillText('Follow', 0, -64);
  const st2 = ['s_jb', 's_lin', 's_rose', 's_deni', 's_kd', 's_kaw']; st2.forEach((n, i) => { const x = -240 + (i % 3) * 162, y = 0 + Math.floor(i / 3) * 285; if (IM[n]) g.drawImage(IM[n], x, y, 156, 277); }); g.restore(); };
const plane = (x, y, s, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = '#ffffff'; g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 20; g.beginPath(); g.moveTo(-60, 0); g.lineTo(70, -50); g.lineTo(20, 60); g.lineTo(5, 15); g.closePath(); g.fill(); g.fillStyle = '#c9d1e0'; g.beginPath(); g.moveTo(5, 15); g.lineTo(70, -50); g.lineTo(-10, 10); g.closePath(); g.fill(); g.restore(); };
const S = [
  // 0 "Jaylen got booed. Lin got cut. Rose got hurt."
  (u, d) => { bg(); const t1 = WT(/^lin$/, 0) ?? d * 0.33, t2 = WT(/^rose$/, 0) ?? d * 0.66; const P = u < t1 ? ['jb', 0, 'JAYLEN', 'BOOED.'] : u < t2 ? ['lin', t1, 'LIN', 'CUT.'] : ['rose', t2, 'ROSE', 'HURT.'];
    const v = u - P[1], sk = v < 0.25 ? (1 - v / 0.25) * 18 : 0; card(P[0], v, 150 + Math.sin(v * 40) * sk, 470, 780, [-0.03, 0.025, -0.02][[0, t1, t2].indexOf(P[1])]);
    pop(P[2] + ' GOT', 540, 190, 90, '#ffffff', v); stamp(540, 330, P[3], v - 0.15, 140, '#ff3b3b', -0.05); if (v < 0.07) { g.fillStyle = `rgba(255,255,255,${0.5 * (1 - v / 0.07)})`; g.fillRect(0, 0, W, H); } },
  // 1 "Every story on this page is about a player nobody believed in."
  (u, d) => { bg(); const tN = WT(/^nobody$/, 1) ?? d * 0.7; const L = ['s_jb', 's_lin', 's_rose', 's_deni', 's_kd', 's_kaw'];
    L.forEach((n, i) => still(n, 75 + (i % 3) * 320, 560 + Math.floor(i / 3) * 560, 290, (u - 0.1 - i * 0.22) / 0.3, (i % 2 ? 1 : -1) * 0.03));
    pop('EVERY STORY HERE', 540, 200, 96, '#ffffff', u - 0.05); if (u > tN - 0.1) pop('NOBODY BELIEVED IN THEM', 540, 340, 92, '#ffd23f', u - tN + 0.1); },
  // 2 "And honestly? This page is the same."
  (u, d) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const tP = WT(/^page$/, 2) ?? d * 0.5, tS = WT(/^same$/, 2) ?? d * 0.8;
    pop('HONESTLY?', 540, 200, 110, '#ffffff', u - 0.05); if (u > tP - 0.2) { const k = ease((u - tP + 0.2) / 0.5); phone(540, lerp(2300, 1080, k), 0.95, '125', 0); } if (u > tS) stamp(540, 360, 'THIS PAGE IS THE SAME', u - tS, 84, '#ffd23f', -0.04); },
  // 3 "Our videos get over a hundred thousand views… but almost nobody follows us." (Durant reel: 125,383 IG views; 125 followers)
  (u, d) => { const tB = WT(/^but$/, 3) ?? d * 0.55, tF = WT(/^follows$/, 3) ?? d * 0.85;
    if (u < tB) { bg(); card('kd', u * 0.6, 240, 520, 600, -0.02); const n = Math.round(125383 * ease((u - 0.2) / Math.max(tB - 0.5, 0.6)));
      g.save(); g.fillStyle = 'rgba(0,0,0,0.75)'; rr(190, 1420, 700, 150, 30); g.fill(); g.restore(); txt(n.toLocaleString('en-US') + ' VIEWS', 540, 1497, 96, '#ffd23f');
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
  (u, d) => { bg(); const tF = WT(/^follow$/, 6) ?? d * 0.4, tS = WT(/^send$/, 6) ?? d * 0.55;
    if (u < tS) { pop('EVER BEEN DOUBTED?', 540, 210, 110, '#ffffff', u - 0.05); } else { pop('SEND THIS', 540, 200, 110, '#ffffff', u - tS); pop('TO A FRIEND', 540, 340, 120, '#ffd23f', u - tS - 0.2); }
    g.save(); g.beginPath(); g.arc(540, 720, 170, 0, 7); g.clip(); if (IM.prof) g.drawImage(IM.prof, 370, 550, 340, 340); g.restore(); g.strokeStyle = '#d62976'; g.lineWidth = 12; g.beginPath(); g.arc(540, 720, 182, 0, 7); g.stroke(); txt('Multiverse Hoops', 540, 960, 64, '#ffffff');
    const on = u > tF + 0.2, press = clamp(1 - Math.abs(u - tF - 0.15) / 0.15) * 0.08; g.save(); g.translate(540, 1140); g.scale(1 - press, 1 - press); g.fillStyle = on ? '#3a3f4c' : '#0095f6'; rr(-280, -75, 560, 150, 36); g.fill(); g.restore(); txt(on ? 'FOLLOWING ✓' : 'FOLLOW', 540, 1142, 74, '#ffffff');
    const hx = lerp(820, 600, ease((u - tF + 0.5) / 0.5)), hy = lerp(1500, 1190, ease((u - tF + 0.5) / 0.5)); if (u > tF - 0.5 && u < tF + 0.9) { g.fillStyle = '#f2c9a0'; g.beginPath(); g.arc(hx, hy, 34, 0, 7); g.fill(); g.fillRect(hx - 20, hy, 40, 120); }
    if (u > tS) { const v = u - tS, k = ease(v / 1.1); plane(lerp(540, 1000, k), lerp(1140, 520, k) - Math.sin(k * 3.14) * 120, 1.3, -0.5); } },
];
const lineAt = (t) => { let i = 0; while (i + 1 < LINES.length && t >= LINES[i + 1].s - 0.15) i++; return i; };
window.renderFrame = (f) => { const t = f / 30; T = t; g.setTransform(SC, 0, 0, SC, 0, 0); g.clearRect(0, 0, W, H); const i = lineAt(t); const s0 = i === 0 ? 0 : LINES[i].s - 0.15; const d = (LINES[i + 1] ? LINES[i + 1].s - 0.15 : window.TOTAL) - s0;
  const uu = t - s0, pk = i > 0 ? 1 + 0.07 * Math.pow(clamp(1 - uu / 0.3), 2) : 1; g.save(); g.translate(W / 2, H / 2); g.scale(pk, pk); g.translate(-W / 2, -H / 2); S[i](uu, d); g.restore();
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.4)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); return true; };
const imgL = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
Promise.all([new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch('./words.json').then((r) => r.json()), fetch('./lines.json').then((r) => r.json()), fetch('./clips.json').then((r) => r.json())]).then(async ([_f, w, ln, cl]) => {
  WORDS = w; LINES = ln; CL = cl; window.TOTAL = ln[ln.length - 1].e + MONT; const jobs = [imgL('./profile_800.png').then((m) => (IM.prof = m))];
  for (const [n, c] of Object.entries(cl)) for (let k = 1; k <= c; k++) { const key = n + '_' + String(k).padStart(3, '0'); jobs.push(imgL('./clips/' + key + '.jpg').then((m) => (IM[key] = m))); }
  for (const n of ['s_jb', 's_lin', 's_rose', 's_deni', 's_kd', 's_kaw']) jobs.push(imgL('./clips/' + n + '.jpg').then((m) => (IM[n] = m)));
  await Promise.all(jobs); window.ready = true; });
