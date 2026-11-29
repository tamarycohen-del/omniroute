// Derrick Rose head in the channel's flat cartoon style, drawn from the cartoon version of his photo:
// buzz cut with a straight hairline, wide cheekbones tapering to a narrow chin, deep-set narrow eyes under low thick brows,
// broad nose with flared nostrils and deep smile folds, full slightly down-turned lips, thin moustache, sparse goatee.
const roseHead = (LK, o) => {
  const sk = LK.skin, skL = '#c48c62', skS = 'rgba(70,36,18,', hairC = '#120b07', bd = '#1a100a';
  g.save(); g.translate(0, -6);
  for (const [x, r] of [[-47, 0.18], [55, -0.18]]) { g.fillStyle = sk; g.beginPath(); g.ellipse(x, 0, 7, 15, r, 0, 7); g.fill(); g.fillStyle = skS + '0.45)'; g.beginPath(); g.ellipse(x + (x < 0 ? 1.8 : -1.8), 0, 3, 8.5, r, 0, 7); g.fill(); }
  const face = new Path2D('M -41 -42 C -44 -20 -45 0 -43 12 C -40 32 -30 52 -18 64 C -10 71 -2 74 4 74 C 10 74 18 71 26 64 C 38 52 48 32 51 12 C 53 0 52 -20 49 -42 C 44 -62 24 -70 4 -70 C -16 -70 -36 -62 -41 -42 Z');
  g.fillStyle = sk; g.fill(face); g.save(); g.clip(face);
  let q = g.createLinearGradient(-46, 0, 54, 0); q.addColorStop(0, skS + '0.3)'); q.addColorStop(0.3, 'rgba(0,0,0,0)'); q.addColorStop(0.72, 'rgba(0,0,0,0)'); q.addColorStop(1, skS + '0.3)'); g.fillStyle = q; g.fillRect(-52, -80, 108, 170);
  g.fillStyle = skL; g.globalAlpha = 0.45; g.beginPath(); g.ellipse(-25, 6, 11, 7, -0.3, 0, 7); g.ellipse(33, 6, 11, 7, 0.3, 0, 7); g.ellipse(6, -36, 22, 9, 0, 0, 7); g.fill(); g.globalAlpha = 1;   // cheekbones + forehead light
  g.fillStyle = skS + '0.35)'; g.beginPath(); g.ellipse(-15, -10, 14, 7, 0, 0, 7); g.ellipse(24, -10, 14, 7, 0, 0, 7); g.fill();                                                     // deep-set eye sockets
  g.fillStyle = skS + '0.22)'; g.beginPath(); g.moveTo(-30, 30); g.quadraticCurveTo(-24, 52, -8, 62); g.lineTo(-14, 66); g.quadraticCurveTo(-30, 54, -34, 30); g.fill(); g.beginPath(); g.moveTo(38, 30); g.quadraticCurveTo(32, 52, 16, 62); g.lineTo(22, 66); g.quadraticCurveTo(38, 54, 42, 30); g.fill();   // jaw shadow
  q = g.createLinearGradient(0, 46, 0, 76); q.addColorStop(0, 'rgba(26,16,10,0)'); q.addColorStop(1, 'rgba(26,16,10,0.28)'); g.fillStyle = q; g.fillRect(-50, 46, 104, 32);
  g.restore();
  // buzz cut, straight hairline, temples set back a little
  const hp = new Path2D('M -44 -14 C -47 -44 -42 -70 -18 -80 C -4 -85 14 -85 28 -80 C 50 -70 55 -44 52 -14 L 48 -16 C 49 -28 48 -36 45 -42 C 38 -46 30 -48 22 -48 L -14 -48 C -24 -48 -32 -46 -39 -42 C -42 -36 -43 -28 -42 -16 Z');
  g.fillStyle = hairC; g.fill(hp); g.save(); g.clip(hp); g.fillStyle = '#2a1a10'; for (let i = 0; i < 170; i++) { g.beginPath(); g.arc(-48 + hash(i * 7 + 2) * 104, -90 + hash(i * 11 + 5) * 80, 1 + hash(i) * 0.8, 0, 7); g.fill(); }
  q = g.createLinearGradient(0, -40, 0, -14); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(160,110,74,0.65)'); g.fillStyle = q; g.fillRect(-48, -40, 10, 28); g.fillRect(44, -40, 10, 28); g.restore();
  // low thick brows, close to the eyes
  g.fillStyle = bd; g.beginPath(); g.moveTo(-32, -18); g.quadraticCurveTo(-18, -24, -3, -19); g.lineTo(-3, -15); g.quadraticCurveTo(-18, -19, -31, -14.5); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(12, -19); g.quadraticCurveTo(27, -24, 41, -18); g.lineTo(40, -14.5); g.quadraticCurveTo(27, -19, 12, -15); g.closePath(); g.fill();
  // narrow deep-set eyes
  const eye = (cx) => { const p = new Path2D(`M ${cx - 9} -8 Q ${cx} -12.5 ${cx + 9} -8 Q ${cx} -4.5 ${cx - 9} -8 Z`); g.fillStyle = '#efe5d6'; g.fill(p); g.save(); g.clip(p); g.fillStyle = '#22100a'; g.beginPath(); g.arc(cx, -8.3, 3.7, 0, 7); g.fill(); g.fillStyle = '#060302'; g.beginPath(); g.arc(cx, -8.3, 1.7, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(cx - 11, -13.5, 22, 4); g.restore();
    g.strokeStyle = '#120804'; g.lineWidth = 2.8; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 9.5, -7.8); g.quadraticCurveTo(cx, -13, cx + 9.5, -7.8); g.stroke(); g.strokeStyle = skS + '0.45)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(cx - 7, -4); g.quadraticCurveTo(cx, -2.3, cx + 7, -4); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + 1.2, -9.4, 0.8, 0, 7); g.fill(); };
  eye(-15); eye(24);
  // broad nose, flared nostrils
  g.strokeStyle = skS + '0.35)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(0, -12); g.quadraticCurveTo(-2, 4, -6, 16); g.moveTo(12, -12); g.quadraticCurveTo(14, 4, 19, 16); g.stroke();
  g.fillStyle = skS + '0.55)'; g.beginPath(); g.ellipse(-8, 21, 7.5, 5.5, 0.2, 0, 7); g.ellipse(21, 21, 7.5, 5.5, -0.2, 0, 7); g.fill();
  g.fillStyle = skL; g.beginPath(); g.ellipse(6.5, 18.5, 9, 6.5, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(6.5, 19.8, 8, 5.2, 0, 0, 7); g.fill();
  g.fillStyle = '#2a140a'; g.beginPath(); g.ellipse(0, 24, 3.4, 2, 0.3, 0, 7); g.ellipse(13, 24, 3.4, 2, -0.3, 0, 7); g.fill();
  // smile folds
  g.strokeStyle = skS + '0.4)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-14, 22); g.quadraticCurveTo(-21, 32, -18, 42); g.moveTo(27, 22); g.quadraticCurveTo(34, 32, 31, 42); g.stroke();
  // thin moustache
  g.strokeStyle = 'rgba(26,16,10,0.85)'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(-12, 35); g.quadraticCurveTo(-4, 29.5, 6.5, 30); g.quadraticCurveTo(17, 29.5, 25, 35); g.stroke();
  // full, slightly down-turned lips (closed)
  g.fillStyle = '#7a4232'; g.beginPath(); g.moveTo(-11, 38.5); g.quadraticCurveTo(-2, 33.5, 6.5, 35); g.quadraticCurveTo(15, 33.5, 24, 38.5); g.quadraticCurveTo(6.5, 39.5, -11, 38.5); g.fill();
  g.fillStyle = '#93563f'; g.beginPath(); g.moveTo(-9, 39.5); g.quadraticCurveTo(6.5, 49, 22, 39.5); g.quadraticCurveTo(6.5, 41, -9, 39.5); g.fill(); g.fillStyle = 'rgba(255,220,195,0.2)'; g.beginPath(); g.ellipse(8, 43, 5, 1.4, 0, 0, 7); g.fill();
  g.strokeStyle = '#3e1d12'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-11, 38.8); g.quadraticCurveTo(6.5, 37.5, 24, 38.8); g.stroke();
  // sparse goatee
  g.fillStyle = 'rgba(26,16,10,0.55)'; g.beginPath(); g.ellipse(6.5, 52, 5, 2, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(26,16,10,0.6)'; g.beginPath(); g.moveTo(-7, 58); g.quadraticCurveTo(6.5, 61, 20, 58); g.quadraticCurveTo(19, 68, 11, 73); g.quadraticCurveTo(4.5, 74.5, -1, 72.5); g.quadraticCurveTo(-8, 67, -7, 58); g.fill();
  g.restore();
};
