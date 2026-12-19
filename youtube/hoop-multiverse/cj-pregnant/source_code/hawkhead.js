// Harry the Hawk (Atlanta's mascot) head: red fur, yellow feather tuft, big glossy black eyes with angry brows, huge open pale-yellow beak.
const hawkHead = (LK, o) => {
  g.save(); g.translate(0, -18); g.scale(1.25, 1.25);
  const red = '#e0262e', redD = '#a8161d', beak = '#f2e39a', beakD = '#d9c56c';
  // tuft
  g.fillStyle = '#f5d33a'; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * 7 - 6, -54); g.quadraticCurveTo(i * 9, -88 - 6 * Math.cos(i * 0.6), i * 7 + 6, -54); g.fill(); }
  // head (fur)
  g.fillStyle = red; g.beginPath(); g.ellipse(4, -6, 54, 58, 0, 0, 7); g.fill();
  const q = g.createRadialGradient(-10, -30, 6, 4, -6, 60); q.addColorStop(0, 'rgba(255,255,255,0.12)'); q.addColorStop(1, 'rgba(0,0,0,0.22)'); g.fillStyle = q; g.fill();
  g.strokeStyle = redD; g.lineWidth = 3; for (let i = 0; i < 18; i++) { const a = hash(i * 3) * 6.28, r = 30 + hash(i * 7) * 22; g.beginPath(); g.moveTo(4 + Math.cos(a) * r, -6 + Math.sin(a) * r); g.lineTo(4 + Math.cos(a) * (r + 6), -6 + Math.sin(a) * (r + 6) + 2); g.stroke(); }
  // eyes + angry brows
  for (const [x, s] of [[-16, 1], [30, -1]]) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, -22, 15, 0, 7); g.fill(); g.fillStyle = '#0b0b0e'; g.beginPath(); g.arc(x + 1, -21, 12.5, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(x - 3, -26, 4, 3, -0.5, 0, 7); g.fill();
    g.fillStyle = '#0b0b0e'; g.beginPath(); g.moveTo(x - 17 * s, -44); g.lineTo(x + 15 * s, -34); g.lineTo(x + 15 * s, -28); g.lineTo(x - 17 * s, -36); g.closePath(); g.fill(); }
  // huge open beak
  g.fillStyle = beak; g.beginPath(); g.moveTo(-26, -8); g.quadraticCurveTo(6, -18, 44, -8); g.quadraticCurveTo(52, 20, 30, 34); g.lineTo(-14, 34); g.quadraticCurveTo(-34, 18, -26, -8); g.fill();
  g.fillStyle = '#1a0a08'; g.beginPath(); g.ellipse(8, 22, 22, 17, 0, 0, 7); g.fill();
  g.fillStyle = beak; g.beginPath(); g.moveTo(-18, 30); g.quadraticCurveTo(8, 66, 36, 30); g.quadraticCurveTo(8, 44, -18, 30); g.fill(); g.strokeStyle = beakD; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-26, -8); g.quadraticCurveTo(6, -18, 44, -8); g.stroke();
  g.restore();
};
