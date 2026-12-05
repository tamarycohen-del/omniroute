// Derrick Rose head in the SAME flat style as the CJ McCollum head (clean flat skin, almond eyes, simple nose, filled beard,
// dotted hair cap) — but every feature sits on his real geometry: MediaPipe face-mesh landmarks from his photo, rotated to face
// front (rose_lm_front.json, already in head units: face width 92, eye line y -8).
const roseHead = (LK, o) => { if (window.ROSEFACE) { const F = (o.serious && window.ROSEFACE_SER) ? window.ROSEFACE_SER : window.ROSEFACE, M = window.ROSEFACE_M, k = 96 / M.faceW; g.drawImage(F, 4 - M.cx * k, -8 - M.eye * k - 6, M.w * k, M.h * k); return; }
  const R = window.ROSE_LM; if (!R) return; const sk = LK.skin, skL = '#c48c62', skS = 'rgba(70,36,18,', hairC = '#120b07', bd = '#170e09';
  const p = (i) => R[i], mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const smooth = (ids, closed = true, off = [0, 0]) => { const q = ids.map((i) => [R[i][0] + off[0], R[i][1] + off[1]]); const P2 = new Path2D(); const n = q.length; if (closed) { let m = mid(q[n - 1], q[0]); P2.moveTo(m[0], m[1]); for (let k = 0; k < n; k++) { const m2 = mid(q[k], q[(k + 1) % n]); P2.quadraticCurveTo(q[k][0], q[k][1], m2[0], m2[1]); } P2.closePath(); } else { P2.moveTo(q[0][0], q[0][1]); for (let k = 1; k < n - 1; k++) { const m2 = mid(q[k], q[k + 1]); P2.quadraticCurveTo(q[k][0], q[k][1], m2[0], m2[1]); } P2.lineTo(q[n - 1][0], q[n - 1][1]); } return P2; };
  const OVAL = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
  g.save(); g.translate(0, -6);
  // ears
  for (const [a, b, s] of [[234, 93, -1], [454, 323, 1]]) { const c = mid(p(a), p(b)); g.fillStyle = sk; g.beginPath(); g.ellipse(c[0] + s * 3, c[1] + 4, 6.5, 16, s * -0.12, 0, 7); g.fill(); g.fillStyle = skS + '0.45)'; g.beginPath(); g.ellipse(c[0] + s * 2.2, c[1] + 4, 3, 9.5, s * -0.12, 0, 7); g.fill(); }
  // face (head extended up under the hair)
  const face = smooth(OVAL); const top = p(10)[1];
  g.fillStyle = sk; g.fill(face); g.beginPath(); g.ellipse(p(10)[0], top + 6, 44, 30, 0, Math.PI, 0); g.fill();
  g.save(); g.clip(face); let q = g.createLinearGradient(-46, 0, 54, 0); q.addColorStop(0, skS + '0.24)'); q.addColorStop(0.32, 'rgba(0,0,0,0)'); q.addColorStop(0.7, 'rgba(0,0,0,0)'); q.addColorStop(1, skS + '0.24)'); g.fillStyle = q; g.fillRect(-60, -90, 120, 180);
  g.fillStyle = 'rgba(214,160,120,0.16)'; g.beginPath(); g.ellipse(p(10)[0] - 2, top + 10, 22, 9, 0, 0, 7); g.fill();
  q = g.createLinearGradient(0, p(17)[1], 0, p(152)[1] + 2); q.addColorStop(0, 'rgba(26,16,10,0)'); q.addColorStop(1, 'rgba(26,16,10,0.22)'); g.fillStyle = q; g.fillRect(-60, p(17)[1], 120, 40);
  g.restore();
  // hair: dotted cap, straight-ish line-up along the top of the forehead, short sideburns
  const L0 = p(127), R0 = p(356), crown = [p(10)[0] - 2, top - 34];
  const hp = new Path2D(); hp.moveTo(L0[0] - 3, L0[1] + 4); hp.bezierCurveTo(L0[0] - 8, L0[1] - 30, crown[0] - 46, crown[1], crown[0], crown[1]); hp.bezierCurveTo(crown[0] + 48, crown[1], R0[0] + 8, R0[1] - 30, R0[0] + 3, R0[1] + 4); hp.lineTo(R0[0] - 2, R0[1] + 2);
  const hl = [284, 332, 297, 338, 10, 109, 67, 103, 54].map((i) => [p(i)[0], p(i)[1] + 3]); hp.lineTo(hl[0][0] + 2, hl[0][1] + 6); for (let k = 0; k < hl.length - 1; k++) { const m = mid(hl[k], hl[k + 1]); hp.quadraticCurveTo(hl[k][0], hl[k][1], m[0], m[1]); } hp.lineTo(hl[hl.length - 1][0] - 2, hl[hl.length - 1][1] + 6); hp.lineTo(L0[0] + 2, L0[1] + 2); hp.closePath();
  g.fillStyle = hairC; g.fill(hp); g.save(); g.clip(hp); g.fillStyle = '#2a1a10'; for (let i = 0; i < 170; i++) { g.beginPath(); g.arc(-56 + hash(i * 7 + 2) * 120, top - 40 + hash(i * 11 + 5) * 70, 1 + hash(i) * 0.8, 0, 7); g.fill(); }
  q = g.createLinearGradient(0, top + 8, 0, L0[1] + 4); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(154,100,67,0.6)'); g.fillStyle = q; g.fillRect(-60, top + 8, 120, 40); g.restore();
  // brows
  g.fillStyle = bd; g.fill(smooth([70, 63, 105, 66, 107, 55, 65, 52, 53, 46])); g.fill(smooth([300, 293, 334, 296, 336, 285, 295, 282, 283, 276]));
  // eyes: almond white, iris, heavy upper lid, crease
  for (const [E, c, rr] of [[[33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7], 468, 469], [[362,398,384,385,386,387,388,466,263,249,390,373,374,380,381,382], 473, 474]]) {
    const e = smooth(E); g.fillStyle = '#f1e8db'; g.fill(e); g.save(); g.clip(e); const C = p(c), r = Math.hypot(p(rr)[0] - C[0], p(rr)[1] - C[1]) * 1.05; g.fillStyle = '#25110a'; g.beginPath(); g.arc(C[0], C[1], r, 0, 7); g.fill(); g.fillStyle = '#070302'; g.beginPath(); g.arc(C[0], C[1], r * 0.48, 0, 7); g.fill(); const ys = E.map((i) => R[i][1]), y0 = Math.min(...ys), y1 = Math.max(...ys); g.fillStyle = '#7a4b31'; g.fillRect(-60, y0 - 2, 120, (y1 - y0) * 0.14 + 1); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.arc(C[0] - r * 0.3, C[1] - r * 0.35, 0.9, 0, 7); g.fill();
    g.strokeStyle = '#120804'; g.lineWidth = 2.6; g.lineCap = 'round'; g.save(); g.translate(0, (Math.max(...E.map((i) => R[i][1])) - Math.min(...E.map((i) => R[i][1]))) * 0.1); g.stroke(smooth(E.slice(0, 9), false)); g.restore(); g.strokeStyle = skS + '0.42)'; g.lineWidth = 1.3; g.stroke(smooth(E.slice(1, 8), false, [0, -4]));
  }
  // nose: soft bridge sides, wings, tip, nostrils (CJ style, on his landmarks)
  g.strokeStyle = skS + '0.28)'; g.lineWidth = 2; g.beginPath(); g.moveTo(p(193)[0], p(193)[1] + 4); g.quadraticCurveTo(p(114)[0], p(114)[1], p(129)[0], p(129)[1]); g.moveTo(p(417)[0], p(417)[1] + 4); g.quadraticCurveTo(p(343)[0], p(343)[1], p(358)[0], p(358)[1]); g.stroke();
  g.fillStyle = skS + '0.5)'; for (const i of [98, 327]) { g.beginPath(); g.ellipse(p(i)[0], p(i)[1] - 0.5, 5.8, 4.6, 0, 0, 7); g.fill(); }
  
  g.fillStyle = '#2a140a'; for (const [a, b] of [[64, 98], [294, 327]]) { const c = mid(p(a), p(b)); g.beginPath(); g.ellipse(c[0] + (a === 64 ? 1.5 : -1.5), c[1] + 1.2, 3, 1.7, a === 64 ? 0.3 : -0.3, 0, 7); g.fill(); }
  g.strokeStyle = skS + '0.3)'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(p(98)[0] - 3, p(98)[1] + 2); g.quadraticCurveTo(p(98)[0] - 8, p(61)[1] - 6, p(61)[0] - 3, p(61)[1] + 1); g.moveTo(p(327)[0] + 3, p(327)[1] + 2); g.quadraticCurveTo(p(327)[0] + 8, p(291)[1] - 6, p(291)[0] + 3, p(291)[1] + 1); g.stroke();
  // thin moustache
  const UP = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291]; g.strokeStyle = 'rgba(23,14,9,0.88)'; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke(smooth(UP, false, [0, -2.8]));
  // lips
  g.fillStyle = '#8c513e'; g.fill(smooth([61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146])); g.fillStyle = '#6e3a2c'; g.fill(smooth([61,185,40,39,37,0,267,269,270,409,291,308,415,310,311,312,13,82,81,80,191,78]));
  const gap = p(14)[1] - p(13)[1];
  if (gap > 3) { const IN = smooth([78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95]); g.fillStyle = '#3a1410'; g.fill(IN); g.save(); g.clip(IN); g.fillStyle = '#fbf8f2'; g.fillRect(-60, p(13)[1] - 3, 120, gap * 0.62 + 3); g.strokeStyle = 'rgba(0,0,0,0.13)'; g.lineWidth = 0.8; for (let k = -3; k <= 3; k++) { const x = p(13)[0] + k * 4.6; g.beginPath(); g.moveTo(x, p(13)[1]); g.lineTo(x, p(13)[1] + gap * 0.6); g.stroke(); } g.restore(); }
  else { g.strokeStyle = '#3c1c12'; g.lineWidth = 1.5; g.stroke(smooth([78,191,80,81,82,13,312,311,310,415,308], false)); }
  // chin beard (filled, like CJ's goatee) + soul patch
  const gp = new Path2D(); const lb = [146,91,181,84,17,314,405,321,375].map((i) => [p(i)[0], p(i)[1] + 2.5]), ch = [150,149,176,148,152,377,400,378,379].map((i) => [p(i)[0], p(i)[1] - 1]).reverse();
  gp.moveTo(lb[0][0], lb[0][1]); for (const v of lb.slice(1)) gp.lineTo(v[0], v[1]); for (const v of ch) gp.lineTo(v[0], v[1]); gp.closePath(); g.fillStyle = 'rgba(23,14,9,0.55)'; g.fill(gp);
  g.restore();
};
