// Part 1 (YouTube cut) ends on this: the escape pod crash-lands while the voice says "now. Except one." and we get as far as the JAMES SOLUTIONS name, no cockpit, no LeBron.
// Same ship and field as part 2's opening; only the CAMERA is rough (hand-held shake, tilt, smoke across the lens, focus hunting). Open with bw.html?v=4&tease=1, time starts at 0. 2.55 s
const TEASE = new URLSearchParams(location.search).get('tease'), TZ = { hit: 0.36, push: 0.88, one: 1.28, end: 2.55 };
const teaseClock = (u) => (u < TZ.hit ? lerp(1.14, CUE.hit, u / TZ.hit) : u < TZ.push ? lerp(CUE.hit, 2.35, (u - TZ.hit) / (TZ.push - TZ.hit)) : u < 1.55 ? lerp(3.2, 4.08, (u - TZ.push) / 0.67) : lerp(4.08, 4.62, (u - 1.55) / 1.0));
const teaseShot = (u) => { const t = teaseClock(u), v = u - TZ.hit, n = (s, f) => Math.sin(u * f + s) * 0.6 + Math.sin(u * f * 1.73 + s * 2.1) * 0.4, hand = 1 + 2.2 * clamp(1 - Math.abs(v - 0.05) / 0.5);
  g.save(); g.translate(540 + 20 * hand * n(1, 19), 960 + 24 * hand * n(4, 23)); g.rotate(0.02 * hand * n(2, 11) - 0.045); const zz = t < CUE.smoke ? 1.13 : 1.02; g.scale(zz, zz); g.translate(-540, -960); if (t < CUE.smoke) landShot(t); else pushShot(t); g.restore();
  // smoke and dust between the lens and the ship
  for (let q = 0; q < 9; q++) puff((hash(q * 7) * 1500 + u * (420 + 260 * hash(q))) % 1700 - 300, 250 + hash(q * 3) * 1500, 250, 0.3 * (v > 0 ? 1 : 0.35), q % 2 ? '96,88,84' : '150,118,104');
  // focus hunting: soft on the hit and on the cut to the hull, sharp-ish on the name
  const b = 9 * Math.pow(clamp(1 - Math.abs(v - 0.1) / 0.3), 1.2) + 12 * clamp(1 - Math.abs(u - TZ.push - 0.08) / 0.34) + 5 * clamp(1 - Math.abs(u - 1.86) / 0.16) + 1.2;
  if (!window.TZC) { window.TZC = document.createElement('canvas'); TZC.width = cv.width; TZC.height = cv.height; } const x = TZC.getContext('2d'); x.drawImage(cv, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = `blur(${(b * cv.width / W).toFixed(1)}px)`; g.drawImage(TZC, 0, 0); g.filter = 'none'; g.restore();
  if (u > 0.8) { const p = clamp((u - 0.8) / 0.12); g.save(); g.globalAlpha = p; headline('EXCEPT ONE', 540, 300, 170, u, { still: true }); g.restore(); } };
