// covers for parts 1, 2 and 3 (owner, Dec 24): one series look. Everything important sits between y 250 and 1670, the part Instagram's 3:4 grid keeps.
const grade = () => { const c = mkC(cv.width, cv.height); c.getContext('2d').drawImage(cv, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'contrast(1.05) saturate(1.06)'; g.drawImage(c, 0, 0); g.restore(); };
const fadeLow = (y, a) => { const q = g.createLinearGradient(0, y, 0, y + 420); q.addColorStop(0, 'rgba(0,8,4,0)'); q.addColorStop(1, `rgba(0,8,4,${a})`); g.fillStyle = q; g.fillRect(0, y, W, H - y); };
const globe = (x, y, r, sd) => { const tw = earthTex(sd).width * (2 * r) / earthTex(sd).height; earthBall(x, y, r, (((tw * 0.25 - sd * 97) % tw) + tw) % tw / 18, sd); };
const thumb = (n) => { T = 2.2; g.setTransform(SC, 0, 0, SC, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H); g.save(); starBg(170); g.translate(0, -60);
  if (n === 2) { glow(540, 640, 1200, '40,210,110', 0.4); rays(540, 640, '60,240,140', 0.34, 16, 0.1); embers(T, 40, 0.9); VW = 1; vicBust(540, 520, 400, 'WBS'); VW = 0; g.fillStyle = 'rgba(0,14,8,0.06)'; g.fillRect(0, 0, W, H); greenEyes(540, 520, 330, 0.5);
    const q = g.createRadialGradient(540, 1060, 120, 540, 1060, 620); q.addColorStop(0, 'rgba(0,10,6,0.85)'); q.addColorStop(1, 'rgba(0,10,6,0)'); g.fillStyle = q; g.fillRect(0, 400, W, 1300); g.save(); g.translate(540, 1010); g.scale(1.06, 1.06); g.translate(-540, -960); spaceSuit(); bust('LBJ', 540, 960, 330); suitCollar(); g.restore();
    }
  else if (n === 3) { glow(540, 640, 1200, '40,210,110', 0.45); rays(540, 640, '60,240,140', 0.36, 16, 0.1); embers(T, 40, 0.9);   // the team (owner: LeBron under Victor is already the cover of part 2)
    const A = (d) => ({ lean: 0, sh: [-0.3, 0.3], el: [-0.2, 0.2], hip: [-0.1, 0.1], kn: [0, 0], head: 0.03 * d }), o = { live: true, noShadow: true };
    MEN.shai(290, 1500, 1.2, A(1), o); MEN.tatum(790, 1500, 1.22, A(-1), o); MEN.kd(130, 1830, 1.3, A(1), o); MEN.spida(975, 1800, 1.3, A(-1), o); const q = g.createRadialGradient(540, 1100, 100, 540, 1100, 520); q.addColorStop(0, 'rgba(0,10,6,0.45)'); q.addColorStop(1, 'rgba(0,10,6,0)'); g.fillStyle = q; g.fillRect(0, 400, W, 1300); steph(815, 2010, 1.42, A(-1), 'neu', o); o5leb(495, 2230, 1.74, A(0), 'neu', o); }
  else { glow(540, 760, 1200, '40,210,110', 0.45); rays(540, 760, '60,240,140', 0.36, 16, 0.1); embers(T, 30, 0.9); vicBust(540, 800, 470, 'WBS'); greenEyes(540, 800, 400, 0.5); globe(150, 470, 130, 3); world(935, 420, 120, 11, 0.3); globe(120, 1130, 150, 11); globe(975, 1120, 150, 3); }
  g.restore(); fadeLow(n === 1 ? 1120 : n === 3 ? 1085 : 1170, 0.92); grade();
  if (n === 2) { headline('VICTOR', 540, 1330, 190, 0.6, { still: true, maxW: 900 }); headline('MISSED ONE', 540, 1475, 165, 0.6, { still: true, maxW: 940 }); }
  else if (n === 3) { headline('ALL-STARS', 540, 1325, 175, 0.6, { still: true, maxW: 950 }); headline('ASSEMBLE', 540, 1475, 185, 0.6, { still: true, maxW: 940 }); }
  else { headline('HE TOOK', 540, 1315, 190, 0.6, { still: true, maxW: 900 }); headline('THE NBA', 540, 1470, 190, 0.6, { still: true, maxW: 940 }); }
  headline('PART ' + n, 540, 1590, 92, 0.6, { still: true, maxW: 500 }); };

// wide cover (16:9) for the full film on YouTube: the top 1080 x 607.5 of the canvas. Bottom right stays empty, the length badge sits there.
const thumbWide = () => { T = 2.2; g.setTransform(SC, 0, 0, SC, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H); g.save(); starBg(170); glow(330, 250, 900, '40,210,110', 0.45); rays(540, 260, '60,240,140', 0.36, 18, 0.1); embers(T, 40, 0.9);
  const A = (d) => ({ lean: 0, sh: [-0.3, 0.3], el: [-0.2, 0.2], hip: [-0.1, 0.1], kn: [0, 0], head: 0.03 * d }), o = { live: true, noShadow: true };
  VW = 1; vicBust(300, 235, 250, 'WBS'); VW = 0; greenEyes(300, 235, 206, 0.5);
  o5leb(800, 1416, 1.5, A(0), 'neu', o); const q = g.createLinearGradient(0, 380, 0, 608); q.addColorStop(0, 'rgba(0,8,4,0)'); q.addColorStop(1, 'rgba(0,8,4,0.88)'); g.fillStyle = q; g.fillRect(0, 380, W, 230); g.restore(); grade();
  headline('VICTOR VS EVERYONE', 500, 490, 118, 0.6, { still: true, maxW: 930 }); headline('THE FULL STORY', 500, 569, 56, 0.6, { still: true, maxW: 560 }); };
