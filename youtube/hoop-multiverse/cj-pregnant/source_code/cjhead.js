// CJ McCollum head, front-on, from his headshot: tall textured curly top with faded sides and a straight line-up,
// fuller cheeks, prominent ears, thin arched brows, smiling almond eyes, broad nose, big smile,
// thin sparse moustache, small chin goatee, light jaw stubble.
const cjHead = (LK, o) => { if (window.CJFACE) { const F = window.CJFACE, M = window.CJFACE_M, sc = 118 / 575; g.drawImage(F, 4 - M.cx * sc, 68 - M.chin * sc, M.w * sc, M.h * sc); return; }
  g.save(); g.translate(0, -6); g.scale(1.12, 1.12);
  const sk = LK.skin, skD = LK.skinD, hairC = '#0f0906', bd = '#1a100a';
  const faceP = new Path2D('M -40 -22 C -42 -66 48 -66 48 -22 C 50 14 40 44 24 58 Q 4 70 -16 58 C -32 44 -42 14 -40 -22 Z');
  // ears (stick out a little)
  for (const [x, r] of [[-44, 0.15], [52, -0.15]]) { g.fillStyle = skD; g.beginPath(); g.ellipse(x, 6, 10, 17, r, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,0.18)'; g.beginPath(); g.ellipse(x + (x < 0 ? 2 : -2), 6, 5, 10, r, 0, 7); g.fill(); }
  g.fillStyle = sk; g.fill(faceP);
  g.save(); g.clip(faceP);
  let q = g.createLinearGradient(-42, 0, 50, 0); q.addColorStop(0, 'rgba(0,0,0,0.22)'); q.addColorStop(0.45, 'rgba(255,230,200,0.08)'); q.addColorStop(1, 'rgba(0,0,0,0.18)'); g.fillStyle = q; g.fillRect(-50, -80, 104, 160);
  q = g.createLinearGradient(0, 20, 0, 66); q.addColorStop(0, 'rgba(26,16,10,0)'); q.addColorStop(1, 'rgba(26,16,10,0.18)'); g.fillStyle = q; g.fillRect(-50, 20, 104, 50);   // light jaw stubble
  g.restore();
  // hair: straight line-up, faded sides, tall textured curly top
  const base = new Path2D('M -40 -8 L -40 -34 Q -44 -70 -32 -88 L 42 -88 Q 52 -70 48 -34 L 48 -8 L 43 -10 L 42 -30 Q 39 -38 30 -38 L -22 -38 Q -31 -38 -34 -30 L -35 -10 Z');
  g.fillStyle = hairC; g.fill(base);
  for (let i = 0; i < 16; i++) { const x = -32 + i * 5, y = -90 - 5 * hash(i * 3 + 1) - 3 * Math.sin((i / 15) * Math.PI), r = 8 + 3 * hash(i * 7 + 2); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.save(); const hc = new Path2D(); hc.addPath(base); for (let i = 0; i < 16; i++) { const x = -32 + i * 5, y = -90 - 5 * hash(i * 3 + 1) - 3 * Math.sin((i / 15) * Math.PI), r = 8 + 3 * hash(i * 7 + 2); hc.moveTo(x + r, y); hc.arc(x, y, r, 0, 7); }
  g.clip(hc); g.fillStyle = '#2a190e'; for (let i = 0; i < 150; i++) { const x = -42 + hash(i * 7 + 2) * 92, y = -104 + hash(i * 11 + 5) * 66; g.beginPath(); g.arc(x, y, 1.8 + hash(i) * 1.4, 0, 7); g.fill(); }
  q = g.createLinearGradient(0, -40, 0, -8); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(155,106,76,0.7)'); g.fillStyle = q; g.fillRect(-42, -40, 10, 34); g.fillRect(40, -40, 10, 34); g.restore();
  // thin arched brows
  g.strokeStyle = '#1a0e07'; g.lineWidth = 3.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-28, -20); g.quadraticCurveTo(-17, -28, -5, -23); g.moveTo(13, -23); g.quadraticCurveTo(25, -28, 37, -20); g.stroke();
  // smiling almond eyes (lower lid pushed up)
  const eye = (p, ix) => { g.fillStyle = '#f7efe4'; g.fill(p); g.save(); g.clip(p); g.fillStyle = '#2e1709'; g.beginPath(); g.arc(ix, -9, 4.6, 0, 7); g.fill(); g.fillStyle = '#0a0503'; g.beginPath(); g.arc(ix, -9, 2.2, 0, 7); g.fill(); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ix + 1.6, -10.4, 1.1, 0, 7); g.fill(); };
  const L = new Path2D('M -26 -8 Q -16 -15 -6 -9 Q -16 -5 -26 -8 Z'), R = new Path2D('M 14 -9 Q 24 -15 34 -8 Q 24 -5 14 -9 Z');
  eye(L, -16); eye(R, 24);
  g.strokeStyle = '#140a05'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-27, -7.5); g.quadraticCurveTo(-16, -16, -5.5, -9); g.moveTo(13.5, -9); g.quadraticCurveTo(24, -16, 35, -7.5); g.stroke();
  g.strokeStyle = 'rgba(70,35,18,0.35)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-24, -3); g.quadraticCurveTo(-16, 0, -8, -4); g.moveTo(16, -4); g.quadraticCurveTo(24, 0, 32, -3); g.stroke();
  // broad nose
  g.strokeStyle = 'rgba(255,225,195,0.2)'; g.lineWidth = 3; g.beginPath(); g.moveTo(4, -10); g.lineTo(4, 10); g.stroke();
  g.fillStyle = 'rgba(90,55,35,0.45)'; g.beginPath(); g.ellipse(-7, 19, 7, 6, 0, 0, 7); g.ellipse(15, 19, 7, 6, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(4, 17, 10, 7.5, 0, 0, 7); g.fill();
  g.fillStyle = '#2a140a'; g.beginPath(); g.ellipse(-3, 22, 3.6, 2.2, 0.2, 0, 7); g.ellipse(11, 22, 3.6, 2.2, -0.2, 0, 7); g.fill();
  // smile lines
  g.strokeStyle = 'rgba(70,35,18,0.3)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-14, 20); g.quadraticCurveTo(-20, 28, -17, 36); g.moveTo(22, 20); g.quadraticCurveTo(28, 28, 25, 36); g.stroke();
  // thin sparse moustache
  g.strokeStyle = 'rgba(26,16,10,0.85)'; g.lineWidth = 3.2; g.beginPath(); g.moveTo(-14, 30); g.quadraticCurveTo(4, 24, 22, 30); g.stroke();
  // big smile: open mouth, top teeth, lower lip
  const mouth = new Path2D('M -15 32 Q 4 29 23 32 Q 4 50 -15 32 Z'); g.fillStyle = '#3a1410'; g.fill(mouth); g.save(); g.clip(mouth); g.fillStyle = '#fbf8f2'; g.fillRect(-16, 29, 40, 8); g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 1; for (let i = -2; i <= 3; i++) { g.beginPath(); g.moveTo(4 + i * 5.5, 31); g.lineTo(4 + i * 5.5, 37); g.stroke(); } g.restore();
  g.strokeStyle = '#6a3a28'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-15, 32); g.quadraticCurveTo(4, 29, 23, 32); g.stroke(); g.fillStyle = '#8a5040'; g.beginPath(); g.moveTo(-12, 38); g.quadraticCurveTo(4, 50, 20, 38); g.quadraticCurveTo(4, 46, -12, 38); g.fill();
  // small chin goatee
  g.fillStyle = bd; g.beginPath(); g.moveTo(-8, 56); g.quadraticCurveTo(4, 50, 16, 56); g.quadraticCurveTo(14, 66, 4, 67); g.quadraticCurveTo(-6, 66, -8, 56); g.fill(); g.globalAlpha = 0.6; g.beginPath(); g.ellipse(4, 51, 4, 2.4, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  g.restore();
};
