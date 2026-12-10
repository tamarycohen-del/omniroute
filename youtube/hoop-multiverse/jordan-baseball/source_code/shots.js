// ---------- Jordan "He quit to play baseball" shots (silent version; timings from lines.json / words.json) ----------
const BUCKS = "#00471b",
  GREEN_OK = "#2ecc71",
  GRK = "#0d5eaf";
// rubber stamp that slams in (u = time since it started)
const stamp = (s, x, y, u, col = RED, o = {}) => {
  if (u <= 0) return;
  const size = o.size || 84,
    k = back(clamp(u / 0.18));
  g.save();
  g.translate(x, y);
  g.rotate(o.rot === undefined ? -0.16 : o.rot);
  g.scale(lerp(2.4, 1, clamp(k)), lerp(2.4, 1, clamp(k)));
  g.globalAlpha = clamp(u / 0.08);
  g.font = font(size, 900, "");
  const w = g.measureText(s).width + 60,
    h = size * 1.35;
  g.fillStyle = "rgba(255,255,255,0.12)";
  rrect(-w / 2, -h / 2, w, h, 16);
  g.fill();
  g.strokeStyle = col;
  g.lineWidth = 10;
  rrect(-w / 2, -h / 2, w, h, 16);
  g.stroke();
  g.fillStyle = col;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(s, 0, 4);
  g.restore();
};
const counter = (u, t0, dur, to) => Math.round(to * ease(clamp((u - t0) / dur)));
// MVP plaque (a gold shield with the year, not the real trophy)
const mvpPlaque = (x, y, s, year, u) => {
  if (u <= 0) return;
  const k = back(clamp(u / 0.3));
  g.save();
  g.translate(x, y);
  g.scale(s * k, s * k);
  glow(0, 0, 220, "255,210,90", 0.35);
  const q = g.createLinearGradient(-110, -150, 110, 150);
  q.addColorStop(0, "#fff0a8");
  q.addColorStop(0.5, "#e0aa28");
  q.addColorStop(1, "#a8650c");
  g.fillStyle = q;
  g.strokeStyle = "#6b4308";
  g.lineWidth = 8;
  g.beginPath();
  g.moveTo(-110, -150);
  g.lineTo(110, -150);
  g.lineTo(110, 30);
  g.lineTo(0, 170);
  g.lineTo(-110, 30);
  g.closePath();
  g.fill();
  g.stroke();
  g.font = font(84, 900, "");
  g.textAlign = "center";
  g.fillStyle = "#4a2a05";
  g.fillText("MVP", 0, -20);
  g.font = font(56, 900, "");
  g.fillText(year, 0, 70);
  g.restore();
};
const BULLRED = "#c8102e";
// baseball cap over the sprite head (head-local coords, drawn after the face)
const capOn = (col) => {
  g.save();
  g.fillStyle = col;
  g.beginPath();
  g.ellipse(4, -60, 66, 46, 0, Math.PI, 0);
  g.closePath();
  g.fill();
  g.fillStyle = "rgba(255,255,255,0.14)";
  g.beginPath();
  g.ellipse(-8, -82, 30, 12, -0.2, 0, 7);
  g.fill();
  g.fillStyle = col;
  g.beginPath();
  g.ellipse(66, -60, 48, 10, 0.06, 0, 7);
  g.fill();
  g.fillStyle = "rgba(0,0,0,0.25)";
  g.fillRect(-62, -64, 130, 6);
  g.fillStyle = "#ffffff";
  g.font = font(30, 900, "");
  g.textAlign = "center";
  g.fillText("B", 10, -70);
  g.restore();
};
const bat = (x, y, a, s = 1) => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.scale(s, s);
  const q = g.createLinearGradient(-20, 0, 20, 0);
  q.addColorStop(0, "#a8783f");
  q.addColorStop(0.5, "#e2b878");
  q.addColorStop(1, "#9a6a33");
  g.fillStyle = q;
  g.strokeStyle = "#5a3a14";
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(-8, 30);
  g.lineTo(8, 30);
  g.lineTo(20, -230);
  g.quadraticCurveTo(0, -270, -20, -230);
  g.closePath();
  g.fill();
  g.stroke();
  g.fillStyle = "#3a2510";
  g.beginPath();
  g.ellipse(0, 34, 14, 7, 0, 0, 7);
  g.fill();
  g.restore();
};
const baseball = (x, y, r, spin = 0) => {
  g.save();
  g.translate(x, y);
  g.rotate(spin);
  g.fillStyle = "#f8f6ee";
  g.strokeStyle = "#9a9a90";
  g.lineWidth = 3;
  g.beginPath();
  g.arc(0, 0, r, 0, 7);
  g.fill();
  g.stroke();
  g.strokeStyle = "#d22b2b";
  g.lineWidth = Math.max(2, r * 0.12);
  g.beginPath();
  g.arc(-r * 1.25, 0, r * 0.95, -0.75, 0.75);
  g.stroke();
  g.beginPath();
  g.arc(r * 1.25, 0, r * 0.95, Math.PI - 0.75, Math.PI + 0.75);
  g.stroke();
  g.restore();
};
// ballpark: stands, green wall, grass, infield dirt; night = stadium lights
const ballpark = (u, o = {}) => {
  if (o.night) {
    sky("#050818", "#1a2148");
    stars(70);
  } else sky("#5fb0ff", "#dff1ff");
  for (const lx of [140, 940]) {
    g.fillStyle = "#2b2f3a";
    g.fillRect(lx - 8, 260, 16, 460);
    g.fillStyle = "#3a3f4c";
    rrect(lx - 90, 200, 180, 90, 10);
    g.fill();
    for (let i = 0; i < 6; i++) {
      g.fillStyle = "#fffbe6";
      g.beginPath();
      g.arc(lx - 70 + i * 28, 245, 10, 0, 7);
      g.fill();
    }
    glow(lx, 245, 200, "255,250,220", o.night ? 0.5 : 0.15);
  }
  g.fillStyle = "#283043";
  g.fillRect(0, 700, W, 300);
  for (let i = 0; i < 260; i++) {
    const c = hash(i * 7);
    g.fillStyle = c < 0.3 ? "rgba(200,30,40,0.7)" : c < 0.6 ? "rgba(240,240,245,0.6)" : "rgba(40,80,160,0.7)";
    g.beginPath();
    g.arc(hash(i * 3) * W, 720 + hash(i * 5) * 250 + Math.sin(T * 6 + i) * (o.cheer ? 6 : 0), 9, 0, 7);
    g.fill();
  }
  g.fillStyle = "#1f6b3a";
  g.fillRect(0, 990, W, 80);
  g.fillStyle = "#ffd23f";
  g.fillRect(0, 990, W, 8);
  const f = g.createLinearGradient(0, 1070, 0, H);
  f.addColorStop(0, "#3f9a45");
  f.addColorStop(1, "#2a7032");
  g.fillStyle = f;
  g.fillRect(0, 1070, W, H - 1070);
  g.fillStyle = "rgba(255,255,255,0.06)";
  for (let i = 0; i < 6; i++) g.fillRect(0, 1090 + i * 70, W, 34);
  g.fillStyle = "#c98b55";
  g.beginPath();
  g.ellipse(540, GY + 60, 620, 210, 0, 0, 7);
  g.fill();
  g.fillStyle = "#ffffff";
  g.beginPath();
  g.moveTo(500, GY + 40);
  g.lineTo(580, GY + 40);
  g.lineTo(580, GY + 60);
  g.lineTo(540, GY + 80);
  g.lineTo(500, GY + 60);
  g.closePath();
  g.fill();
  if (o.night) darkOver(0.25);
};
const pressRoom = () => {
  sky("#14204a", "#0b1230");
  g.save();
  g.globalAlpha = 0.12;
  g.font = font(44, 900, "");
  g.textAlign = "center";
  g.fillStyle = "#ffffff";
  for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) g.fillText("BULLS", 140 + c * 270 + (r % 2) * 135, 220 + r * 130);
  g.restore();
  glow(540, 700, 600, "255,255,255", 0.12);
  g.fillStyle = "#1c1c22";
  g.fillRect(0, GY - 20, W, H - GY + 20);
};
const podium = () => {
  g.fillStyle = "#5a3a22";
  rrect(380, 1270, 320, 250, 16);
  g.fill();
  g.fillStyle = "#6e4a2c";
  rrect(360, 1250, 360, 50, 12);
  g.fill();
  g.fillStyle = BULLRED;
  g.beginPath();
  g.arc(540, 1395, 60, 0, 7);
  g.fill();
  g.fillStyle = "#ffffff";
  g.font = font(40, 900, "");
  g.textAlign = "center";
  g.fillText("23", 540, 1410);
  for (const mx of [490, 540, 590]) {
    g.strokeStyle = "#222";
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(mx, 1250);
    g.lineTo(540 + (mx - 540) * 0.4, 1180);
    g.stroke();
    g.fillStyle = "#333";
    g.beginPath();
    g.ellipse(540 + (mx - 540) * 0.4, 1170, 14, 20, 0, 0, 7);
    g.fill();
  }
};
// fax machine on a desk; paper slides out (q 0..1) and shows the message
const fax = (q, msg, ink) => {
  sky("#2a2f3c", "#1a1d26");
  glow(540, 800, 600, "255,240,210", 0.2);
  g.fillStyle = "#5a4330";
  g.fillRect(0, 1320, W, H - 1320);
  g.fillStyle = "#6e543d";
  g.fillRect(0, 1300, W, 30);
  g.fillStyle = "#d9dbe0";
  rrect(250, 1050, 580, 270, 30);
  g.fill();
  g.fillStyle = "#b7bac2";
  rrect(250, 1200, 580, 120, 30);
  g.fill();
  g.fillStyle = "#2a2d36";
  rrect(560, 1090, 220, 70, 10);
  g.fill();
  g.fillStyle = "#7cff9a";
  g.font = font(30, 700, "");
  g.textAlign = "center";
  g.fillText("SENDING...", 670, 1135);
  for (let i = 0; i < 9; i++) {
    g.fillStyle = "#8d9099";
    g.fillRect(300 + (i % 3) * 70, 1110 + Math.floor(i / 3) * 34, 50, 22);
  }
  g.fillStyle = "#111";
  g.fillRect(320, 1060, 440, 14);
  if (q > 0) {
    const ph = 760 * ease(clamp(q));
    g.save();
    g.translate(540, 1066);
    g.rotate(-0.04);
    g.fillStyle = "#fbfaf4";
    g.fillRect(-200, -ph, 400, ph);
    g.strokeStyle = "rgba(0,0,0,0.15)";
    g.lineWidth = 3;
    g.strokeRect(-200, -ph, 400, ph);
    g.beginPath();
    g.rect(-200, -ph, 400, ph);
    g.clip();
    g.fillStyle = "rgba(0,0,0,0.25)";
    for (let i = 0; i < 4; i++) g.fillRect(-160, -720 + i * 26, 220 - i * 30, 8);
    if (ink > 0) {
      g.globalAlpha = clamp(ink / 0.15);
      g.fillStyle = "#111111";
      g.font = font(78, 900, "");
      g.textAlign = "center";
      g.fillText(msg, 0, -430, 360);
    }
    g.restore();
  }
};
const crown = (x, y, s, a = 1) => {
  g.save();
  g.globalAlpha = a;
  g.translate(x, y);
  g.scale(s, s);
  g.fillStyle = "#ffd23f";
  g.strokeStyle = "#8a5a0a";
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(-90, 40);
  g.lineTo(-100, -40);
  g.lineTo(-50, 0);
  g.lineTo(0, -60);
  g.lineTo(50, 0);
  g.lineTo(100, -40);
  g.lineTo(90, 40);
  g.closePath();
  g.fill();
  g.stroke();
  for (const [cx, c] of [[-50, "#e23a3a"], [0, "#3a7ae2"], [50, "#2ecc71"]]) {
    g.fillStyle = c;
    g.beginPath();
    g.arc(cx, 20, 11, 0, 7);
    g.fill();
  }
  g.restore();
};
const hahas = (u) => {
  const W8 = ["HA HA", "LOL", "HA!", "HAHA", "BAG IT!", "HA HA"];
  for (let i = 0; i < 6; i++) {
    const t0 = i * 0.35;
    if (u > t0) bubble(W8[i], 140 + (i % 3) * 400, 640 + Math.floor(i / 3) * 200 + Math.sin(T * 5 + i) * 10, 46, u - t0);
  }
};
const dadShadow = (x, pose, o = {}) => {
  g.save();
  g.filter = "brightness(0.22)";
  ch("pop", x, pose, { h: 80, ...o });
  g.restore();
};
const sepia = () => {
  g.save();
  g.globalCompositeOperation = "multiply";
  g.fillStyle = "rgba(235,200,150,1)";
  g.fillRect(0, 0, W, H);
  g.restore();
  vign(0.6);
};
const POSE_STANCE = { lean: 0.05, sh: [0.9, 1.6], el: [-2.0, -1.9], hip: [-0.35, 0.35], kn: [-0.35, -0.3], head: 0.05, ball: 0 };
const POSE_SWING = { lean: -0.05, sh: [-0.4, 1.5], el: [-0.3, -0.2], hip: [-0.3, 0.4], kn: [-0.2, -0.45], head: 0.05, ball: 0 };
const POSE_BATDOWN = { lean: 0.08, sh: [0.1, 0.25], el: [-0.2, -0.3], hip: [-0.05, 0.05], kn: [-0.06, -0.04], head: 0.3, ball: 0 };
const POSE_LOOKUP = { lean: -0.04, sh: [-0.15, 0.2], el: [0.1, -0.3], hip: [-0.1, 0.1], kn: [-0.06, -0.04], head: -0.4, ball: 0 };
const withBat = (ang) => ({ item: (x, y) => bat(x, y - 40, ang, 1.0) });
const titles = (years, u, t0, y = 820) => {
  years.forEach((yr, i) => {
    const uu = u - t0 - i * 0.3;
    if (uu <= 0) return;
    const x = 220 + i * 320;
    trophy(x, y, 0.9, clamp(uu / 0.2));
    txt(String(yr), x, y + 110, 48, C.white, { stroke: 8 });
    shotFlash(uu, 0.08, 0.25);
  });
};

const buildShots = () => {
  const S = [];
  // 0 HOOK: mid-dunk at once; QUIT slams; he turns up with a bat
  S.push((u, d) => {
    const tQ = wt(0, /^quit/, 0, 2.6),
      tB = wt(0, /^baseball/, 0, 3.8);
    stage(u);
    g.save(); g.translate(540, 290); g.rotate(-0.05);
    txt("THE 2ND-BEST PLAYER", 0, -40, 120, C.white, { stroke: 14 });
    txt("IN HISTORY", 0, 120, 170, GOLDL, { stroke: 16 });
    g.restore();
    if (u < tB) {
      const jump = u < tQ ? Math.max(0, Math.sin(Math.min(Math.PI, u * 1.6 + 0.6))) * 150 : 60;
      ch("mj", 540, POSE_DUNK, { h: 84, bounce: jump, serious: u < tQ, sad: u >= tQ });
      if (u < tQ) ball(650, GY - 880 - jump, 30, T * 8);
    } else {
      ch("mjb", 540, POSE_STANCE, { h: 84, ...withBat(-0.5) });
      baseball(lerp(-60, 1140, clamp((u - tB) / 0.6)), 1150, 26, T * 20);
      bigNum("TO PLAY BASEBALL", 540, 560, 96, C.white, u - tB, {});
      shotFlash(u - tB, 0.12, 0.45);
    }
    if (u > tQ && u < tB) {
      stamp("QUIT", 540, 620, u - tQ, RED, { size: 150 });
      shotFlash(u - tQ, 0.12, 0.45);
    }
    vign(0.4);
  });
  // 1 the real reason: dark, close on his serious face, question marks
  S.push((u, d) => {
    const tR = wt(1, /^reason/, 0, 1.2),
      tC = wt(1, /^coming/, 0, 2.6);
    sky("#06060f", "#16122a");
    glow(540, 900, 600, "255,200,140", 0.15);
    g.save();
    cam(lerp(1.5, 1.7, u / d), 540, 1000);
    ch("mj", 540, P.stand, { h: 84, serious: true });
    g.restore();
    for (let i = 0; i < 5; i++) {
      const a = clamp((u - i * 0.25) / 0.3);
      txt("?", 120 + i * 210, 520 + Math.sin(T * 3 + i) * 30 + (i % 2) * 120, 120, GOLDL, { stroke: 10, maxW: 200 });
      if (a < 1) break;
    }
    if (u > tR) bigNum("THE REAL REASON", 540, 300, 100, C.white, u - tR, {});
    if (u > tC) bigNum("NOBODY SAW COMING", 540, 430, 80, GOLDL, u - tC, { glow: GOLDL });
    vign(0.5);
  });
  // 2 proof number: three titles in a row + three Finals MVPs
  S.push((u, d) => {
    const t3 = wt(2, /^three/, 0, 1.6),
      tR = wt(2, /^row/, 0, 2.6),
      tM = wt(2, /^mvps/, 0, 4.4);
    stage(u);
    ch("mj", 540, POSE_TROPHY, { h: 84, smile: true });
    if (u < tM) {
      titles([1991, 1992, 1993], u, t3, 760);
      if (u > t3) bigNum("3 TITLES", 540, 330, 150, GOLDL, u - t3, { glow: GOLDL });
      if (u > tR) bigNum("IN A ROW", 540, 480, 90, C.white, u - tR, {});
    } else {
      for (let i = 0; i < 3; i++) {
        g.save();
        g.translate(220 + i * 320, 800);
        mvpPlaque(0, 0, 0.7, String(1991 + i), u - tM - i * 0.2);
        g.restore();
      }
      bigNum("3 FINALS MVPs", 540, 380, 120, GOLDL, u - tM, { glow: GOLDL });
      shotFlash(u - tM, 0.12, 0.35);
    }
    vign(0.4);
  });
  // 3 October 1993: press room, he walks away from the podium
  S.push((u, d) => {
    const tO = wt(3, /^october/, 0, 0.5),
      tW = wt(3, /^walked/, 0, 1.8);
    pressRoom();
    const walkK = clamp((u - tW) / 2.4);
    if (u < tW) ch("mjs", 540, P.stand, { h: 100, serious: true });
    else ch("mjs", lerp(540, -160, ease(walkK)), walk(u, 6), { h: 100, flip: true, serious: true });
    podium();
    for (let i = 0; i < 8; i++)
      if (Math.sin(T * 9 + i * 2.3) > 0.85) {
        const fx = 80 + hash(i * 3) * 920, fy = 1500 + hash(i * 5) * 300;
        glow(fx, fy, 160, "255,255,255", 0.7);
        g.fillStyle = "#ffffff";
        g.beginPath();
        g.arc(fx, fy, 14, 0, 7);
        g.fill();
      }
    if (u > tO) bigNum("OCTOBER 1993", 540, 300, 110, C.white, u - tO, {});
    if (u > tW) {
      stamp("RETIRED", 540, 520, u - tW, RED, { size: 110 });
      shotFlash(u - tW, 0.12, 0.35);
    }
    vign(0.45);
  });
  // 4 the bat; he swings and misses; .202
  S.push((u, d) => {
    const tB = wt(4, /^bat/, 0, 0.8),
      tS = wt(4, /^struggled/, 0, 2.0),
      tA = wt(4, /^\.202/, 0, 3.6);
    ballpark(u);
    const sw = u > tS ? clamp(((u - tS) % 1.2) / 0.25) : 0;
    ch("mjb", 540, mixP(POSE_STANCE, POSE_SWING, sw), { h: 84, serious: u < tS, sad: u > tA, ...withBat(lerp(-0.5, 1.9, sw)) });
    if (u > tS) {
      const q = ((u - tS) % 1.2) / 0.45;
      if (q < 1) baseball(lerp(1150, 380, q), lerp(1000, 1260, q), 24, T * 20);
      if (u - tS < 1.0) stamp("STRIKE!", 540, 500, u - tS - 0.2, RED, { size: 100 });
    }
    if (u > tB && u < tS) bigNum("HE PICKED UP A BAT", 540, 330, 80, C.white, u - tB, {});
    if (u > tA) {
      txt("BATTING AVERAGE", 540, 280, 60, C.white, { stroke: 8 });
      bigNum("." + String(counter(u, tA, 0.6, 202)).padStart(3, "0"), 540, 420, 170, GOLDL, u - tA, { glow: GOLDL });
    }
    vign(0.35);
  });
  // 5 people laughed: the king of basketball couldn't hit a baseball
  S.push((u, d) => {
    const tK = wt(5, /^king/, 0, 1.6),
      tC = wt(5, /^couldn/, 0, 3.0);
    ballpark(u, { cheer: true });
    hahas(u);
    ch("mjb", 540, POSE_BATDOWN, { h: 84, sad: true, ...withBat(0.15) });
    if (u > tK && u < tC) {
      crown(540, 300 - 40 * back(clamp((u - tK) / 0.3)), 0.9, clamp((u - tK) / 0.2));
      bigNum("KING OF BASKETBALL", 540, 420, 84, GOLDL, u - tK, { glow: GOLDL });
    }
    if (u > tC) {
      crown(540 + (u - tC) * 120, 300 + (u - tC) * 900, 0.9, 1);
      bigNum("CAN'T HIT A BASEBALL", 540, 420, 84, RED, u - tC, { glow: RED });
      shotFlash(u - tC, 0.12, 0.3);
    }
    vign(0.35);
  });
  // 6 RE-HOOK: hard cut to black
  S.push((u, d) => {
    const tS = wt(6, /^strange/, 0, 1.2);
    g.fillStyle = "#000";
    g.fillRect(0, 0, W, H);
    const jx = u < 0.25 ? (hash(Math.floor(T * 30)) - 0.5) * 40 : 0;
    bigNum("BUT...", 540 + jx, 620, 200, C.white, u, {});
    if (u > tS) bigNum("THAT WASN'T THE STRANGE PART", 540, 860, 70, GOLDL, u - tS, { glow: GOLDL });
    shotFlash(u, 0.1, 0.6);
  });
  // 7 summer 1993: he lost his dad (night, sad) -> memory: dad pitching to young Michael
  S.push((u, d) => {
    const tL = wt(7, /^lost/, 0, 1.2),
      tA = wt(7, /^and$/, 0, 2.4),
      tD = wt(7, /^dreamed/, 0, 4.0),
      tB = wt(7, /^baseball/, 0, 6.0);
    if (u < tA) {
      sky("#070b22", "#1c1f3f");
      stars(90);
      g.save();
      cam(lerp(1.35, 1.5, u / tA), 540, 1050);
      ch("mj", 540, POSE_HEADDOWN, { h: 84, sad: true });
      g.restore();
      txt("SUMMER 1993", 540, 300, 80, C.white, { stroke: 10 });
      if (u > tL) bigNum("HE LOST HIS DAD", 540, 450, 96, C.white, u - tL, {});
      vign(0.55);
      return;
    }
    sky("#ffb36b", "#ffe3b0");
    glow(800, 600, 400, "255,230,170", 0.4);
    house(false, 1);
    g.fillStyle = "#5c9a46";
    g.fillRect(0, 1250, W, H - 1250);
    const tq = ((u - tA) % 1.6) / 1.6;
    dadShadow(820, POSE_FWD, { flip: true });
    ch("mjy", 300, POSE_STANCE, { h: 58, smile: true, ...withBat(-0.4) });
    baseball(lerp(760, 360, tq), lerp(1000, 1180, tq) - Math.sin(Math.PI * tq) * 120, 18, T * 12);
    if (u > tD) bubble("MICHAEL + BASEBALL", 540, 560, 54, u - tD, "#1f3a73");
    if (u > tD) bigNum("HIS DAD'S DREAM", 540, 330, 90, GOLDL, u - tD, { glow: GOLDL });
    sepia();
  });
  // 8 so he played it, for his dad: night ballpark, he looks up, one star shines
  S.push((u, d) => {
    const tF = wt(8, /^for$/, 0, 1.4);
    ballpark(u, { night: true });
    const s = clamp((u - 0.4) / 0.8);
    glow(820, 260, 200 * s + 40, "255,250,220", 0.5 * s);
    g.fillStyle = "#fffbe6";
    g.beginPath();
    g.arc(820, 260, 10 + 6 * s, 0, 7);
    g.fill();
    ch("mjb", 480, POSE_LOOKUP, { h: 84, smile: u > tF, ...withBat(0.15) });
    bigNum("SO HE PLAYED", 540, 480, 96, C.white, u, {});
    if (u > tF) bigNum("FOR HIS DAD", 540, 620, 120, GOLDL, u - tF, { glow: GOLDL });
    vign(0.4);
  });
  // 9 March 1995: the fax, two words
  S.push((u, d) => {
    const tM = wt(9, /^march/, 0, 0.6),
      tF = wt(9, /^fax/, 0, 2.0),
      tK = wt(9, /^back/, 0, 4.0);
    g.save();
    if (u > tK) cam(lerp(1, 1.25, ease(clamp((u - tK) / 0.4))), 540, 700);
    fax(u > tF ? (u - tF) / 1.6 : 0, "I'M BACK.", u - tK);
    g.restore();
    if (u > tM && u < tK) bigNum("MARCH 1995", 540, 230, 110, C.white, u - tM, {});
    if (u > tK) shotFlash(u - tK, 0.14, 0.55);
    vign(0.4);
  });
  // 10 three more titles in a row
  S.push((u, d) => {
    const tM = wt(10, /^more/, 0, 0.5);
    stage(u);
    const jump = Math.max(0, Math.sin(Math.min(Math.PI, u * 2.4))) * 120;
    if (u < 1.0) {
      ch("mj", 540, POSE_DUNK, { h: 84, bounce: jump, serious: true });
      ball(650, GY - 880 - jump, 30, T * 8);
    } else ch("mj", 540, POSE_TROPHY, { h: 84, smile: true });
    titles([1996, 1997, 1998], u, tM, 760);
    if (u > tM) bigNum("3 MORE", 540, 330, 150, GOLDL, u - tM, { glow: GOLDL });
    if (u > tM + 1.1) {
      bigNum("6 TITLES", 540, 490, 110, C.white, u - tM - 1.1, {});
      confetti(u - tM - 1.1);
    }
    vign(0.35);
  });
  // 11 loop: back on the court, smiling
  S.push((u, d) => {
    stage(u);
    ch("mj", 540, POSE_RAISE, { h: 84, smile: true });
    bigNum("NOT BAD...", 540, 300, 130, C.white, u, {});
    if (u > 0.7) bigNum("FOR THE #2 PLAYER", 540, 450, 84, C.white, u - 0.7, {});
    if (u > 1.2) bigNum("IN HISTORY?", 540, 570, 84, GOLDL, u - 1.2, { glow: GOLDL });
    vign(0.4);
  });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => {
  let i = 0;
  while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
  // a new picture every ~2 s: punch-in / punch-out inside long shots; last 2 s: the question on screen (no end card)
  const draw = (u) => {
    const seg = Math.floor(u / 2),
      k = clamp((u - seg * 2) / 0.12);
    const z = seg === 0 ? 1 : seg % 2 ? lerp(1, 1.07, k) : lerp(1.07, 1, k);
    g.translate(W / 2, H * 0.55);
    g.scale(z, z);
    g.translate(-W / 2, -H * 0.55);
    SH[i][1](u, SH.dur(i));
    const tq = Math.max(0.3, SH.dur(i) - 2.2);
    if (i === SH.length - 1 && u > tq) {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = "rgba(0,0,0,0.55)";
      g.fillRect(0, 1500, W, 420);
      bigNum("WHO'S #1: MJ OR LEBRON?", 540, 1750, 84, GOLDL, u - tq, { glow: GOLDL });
      txt("COMMENT ↓", 540, 1850, 56, C.white, { stroke: 7 });
    }
  };
  return [draw, t - SH[i][0], i];
};
