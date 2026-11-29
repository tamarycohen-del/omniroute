// Derrick Rose head in the channel's flat cartoon style. Every landmark measured from his front-on photo (press-conference shot)
// (face width -> 92 units, eye line -> y -8): buzz cut with a rounded hairline and short sideburns, oval face with a long lower third,
// medium arched brows, narrow eyes, compact nose, thin moustache, chin beard. LK.smile (or o.smile) = open smile; otherwise closed mouth.
const roseHead = (LK, o) => {
  const sk = LK.skin, skL = '#c08a62', skS = 'rgba(70,36,18,', hairC = '#120b07', bd = '#1a100a', smile = o.smile ?? LK.smile;
  g.save(); g.translate(0, -10); g.scale(0.94, 0.94);
  for (const [x, y, r] of [[-45, 10.4, 0.12], [50, 6.9, -0.12]]) { g.fillStyle = sk; g.beginPath(); g.ellipse(x, y, 6, 16, r, 0, 7); g.fill(); g.fillStyle = skS + '0.45)'; g.beginPath(); g.ellipse(x + (x < 0 ? 1.6 : -1.6), y, 2.6, 9, r, 0, 7); g.fill(); }
  const face = new Path2D('M -42 -30 C -44 -10 -43 6 -42 18.7 C -40 30 -37 36 -33.8 42.3 C -28 52 -22 58 -14.9 63.5 C -7 69 0 71.8 6.4 71.8 C 13 71.8 20 69 27.6 63.5 C 34 58 40 52 44.1 42.3 C 47 36 49.5 28 50 18.7 C 51 6 51 -10 49 -30 C 44 -56 24 -62 4 -62 C -16 -62 -36 -56 -42 -30 Z');
  g.fillStyle = sk; g.fill(face); g.save(); g.clip(face);
  let q = g.createLinearGradient(-44, 0, 52, 0); q.addColorStop(0, skS + '0.26)'); q.addColorStop(0.3, 'rgba(0,0,0,0)'); q.addColorStop(0.72, 'rgba(0,0,0,0)'); q.addColorStop(1, skS + '0.26)'); g.fillStyle = q; g.fillRect(-52, -80, 108, 170);
  g.fillStyle = skL; g.globalAlpha = 0.35; g.beginPath(); g.ellipse(6, -40, 22, 9, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  q = g.createLinearGradient(0, 44, 0, 82); q.addColorStop(0, 'rgba(26,16,10,0)'); q.addColorStop(1, 'rgba(26,16,10,0.3)'); g.fillStyle = q; g.fillRect(-50, 44, 104, 40);   // jaw stubble
  // thin chin strap from the mouth corners round the chin + soul patch
  g.strokeStyle = 'rgba(22,13,8,0.85)'; g.lineWidth = 4.2; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-16.5, 37); g.quadraticCurveTo(-16, 50, -12.5, 56.4); g.quadraticCurveTo(-4, 68, 6.4, 68.7); g.quadraticCurveTo(18, 68, 28.8, 56.4); g.quadraticCurveTo(32.5, 50, 32.5, 36); g.stroke();
  g.fillStyle = 'rgba(22,13,8,0.75)'; g.beginPath(); g.ellipse(7, 64, 12, 5.5, 0, 0, 7); g.fill();
  g.restore();
  // buzz cut: rounded hairline, short sideburns
  const hp = new Path2D('M -44.4 -9.7 C -46 -20 -46.5 -28 -45.6 -33.2 C -44 -44 -42 -50 -38.5 -54.5 C -33 -61 -27 -64 -19.6 -66.3 C -10 -69.5 0 -70.5 5.9 -70.5 C 14 -70.5 23 -69 30 -66.3 C 37 -63 41 -59 44.1 -54.5 C 47 -48 48.5 -40 48.8 -33.2 C 49 -24 48.5 -16 47.7 -9.7 L 43.5 -10 L 43.5 -36.8 Q 43 -54 37 -55.7 L -26 -55.7 Q -36 -54 -36.1 -38 L -40.5 -10 Z');
  g.fillStyle = hairC; g.fill(hp); g.save(); g.clip(hp); g.fillStyle = '#2a1a10'; for (let i = 0; i < 170; i++) { g.beginPath(); g.arc(-48 + hash(i * 7 + 2) * 104, -76 + hash(i * 11 + 5) * 80, 1 + hash(i) * 0.8, 0, 7); g.fill(); }
  q = g.createLinearGradient(0, -34, 0, 2); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(160,110,74,0.6)'); g.fillStyle = q; g.fillRect(-48, -38, 9, 30); g.fillRect(43, -38, 9, 30); g.restore();
  // brows: slight arch, medium weight
  g.fillStyle = bd; g.beginPath(); g.moveTo(-29, -17); g.quadraticCurveTo(-15, -24.5, -0.7, -19.5); g.lineTo(-1, -16.5); g.quadraticCurveTo(-15, -20.5, -28.5, -14.5); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(12.3, -19.6); g.quadraticCurveTo(27.6, -25, 39.4, -17.8); g.lineTo(38.9, -15); g.quadraticCurveTo(27.6, -21, 12.6, -16.6); g.closePath(); g.fill();
  // narrow eyes (cheeks pushed up when smiling)
  const eye = (cx, hw) => { const lo = smile ? -3 : -2; const p = new Path2D(`M ${cx - hw} -7.5 Q ${cx} -14.5 ${cx + hw} -7.5 Q ${cx} ${lo} ${cx - hw} -7.5 Z`); g.fillStyle = '#efe5d6'; g.fill(p); g.save(); g.clip(p); g.fillStyle = '#22100a'; g.beginPath(); g.arc(cx, -8.3, 4.4, 0, 7); g.fill(); g.fillStyle = '#060302'; g.beginPath(); g.arc(cx, -8.5, 1.7, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(cx - 11, -14.5, 22, 3); g.restore();
    g.strokeStyle = '#120804'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - hw - 0.5, -7.3); g.quadraticCurveTo(cx, -15, cx + hw + 0.5, -7.3); g.stroke(); g.strokeStyle = skS + '0.45)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(cx - hw + 2, -2.5); g.quadraticCurveTo(cx, -0.5, cx + hw - 2, -2.5); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + 1.2, -9.6, 0.8, 0, 7); g.fill(); };
  eye(-14.4, 9.9); eye(26.4, 9.4);
  // long nose with a broad base
  g.strokeStyle = skS + '0.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(3, -10); g.quadraticCurveTo(1, 4, -1, 13); g.moveTo(14, -10); g.quadraticCurveTo(16, 4, 18, 13); g.stroke();
  g.fillStyle = skS + '0.5)'; g.beginPath(); g.ellipse(-1.5, 17, 6, 4.8, 0.2, 0, 7); g.ellipse(19, 17, 6, 4.8, -0.2, 0, 7); g.fill();
  g.fillStyle = skL; g.beginPath(); g.ellipse(8.7, 15, 8.5, 6, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(8.7, 16, 7.5, 5, 0, 0, 7); g.fill();
  g.fillStyle = '#2a140a'; g.beginPath(); g.ellipse(3.5, 19.8, 3, 1.7, 0.3, 0, 7); g.ellipse(14, 19.8, 3, 1.7, -0.3, 0, 7); g.fill();
  // smile folds
  g.strokeStyle = skS + '0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-6, 19); g.quadraticCurveTo(-17, 25, -18, 33); g.moveTo(24, 19); g.quadraticCurveTo(34, 25, 34, 33); g.stroke();
  // thin moustache
  g.strokeStyle = 'rgba(26,16,10,0.85)'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-17.2, 31); g.quadraticCurveTo(-6, 24.5, 8, 25.7); g.quadraticCurveTo(22, 24.5, 33.5, 31); g.stroke();
  if (smile) { const m = new Path2D('M -16 34 Q 8 29.3 32.3 33 Q 28 45 8 46.5 Q -12 45 -16 34 Z'); g.fillStyle = '#3a1410'; g.fill(m); g.save(); g.clip(m); g.fillStyle = '#fbf8f2'; g.fillRect(-18, 30, 52, 9.9); g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 0.8; for (let i = -3; i <= 4; i++) { g.beginPath(); g.moveTo(8 + i * 5, 31); g.lineTo(8 + i * 5, 39.5); g.stroke(); } g.restore();
    g.strokeStyle = '#6e3a2a'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-16, 34); g.quadraticCurveTo(8, 29.3, 32.3, 33); g.stroke(); g.fillStyle = '#9a5a46'; g.beginPath(); g.moveTo(-10, 41.5); g.quadraticCurveTo(8, 51, 27, 41.5); g.quadraticCurveTo(8, 47, -10, 41.5); g.fill(); }
  else { g.fillStyle = '#7a4232'; g.beginPath(); g.moveTo(-8, 35); g.quadraticCurveTo(8, 31, 24, 35); g.quadraticCurveTo(8, 36.5, -8, 35); g.fill(); g.fillStyle = '#93563f'; g.beginPath(); g.moveTo(-6, 36); g.quadraticCurveTo(8, 44, 22, 36); g.quadraticCurveTo(8, 37.5, -6, 36); g.fill(); g.strokeStyle = '#3e1d12'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-8, 35.3); g.quadraticCurveTo(8, 34, 24, 35.3); g.stroke(); }
  g.fillStyle = 'rgba(26,16,10,0.55)'; g.beginPath(); g.ellipse(8, smile ? 50 : 46, 4.5, 1.8, 0, 0, 7); g.fill();
  g.restore();
};
